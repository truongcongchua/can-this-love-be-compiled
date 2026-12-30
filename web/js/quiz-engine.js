/* Chấm điểm + lọc/trộn đề phân tầng + quản lý phiên làm bài.
   grade(), filterPool(), mix() là hàm thuần để test được bằng Node. */
(function () {
  'use strict';

  /* ---- chuẩn hoá đáp án dạng tập hợp (First/Follow...) ---- */
  function normSet(s) {
    const t = String(s == null ? '' : s).replace(/[{}∅]/g, ' ');
    const items = t.split(/[,;\s]+/).map(x => x.trim()).filter(Boolean)
      .map(x => /^(eps|epsilon|ε)$/i.test(x) ? 'ε' : x);
    return Array.from(new Set(items)).sort().join(',');
  }
  const normText = s => String(s == null ? '' : s).trim().replace(/\s+/g, ' ').toLowerCase();
  const cellEq = (mode, a, b) => mode === 'text' ? normText(a) === normText(b) : normSet(a) === normSet(b);

  /* ---- chấm từng loại. Trả {score:0..1, correct:boolean, detail} ---- */
  const graders = {
    single(q, r) {
      const ok = r != null && r === q.answer[0];
      return { score: ok ? 1 : 0, correct: ok };
    },
    multi(q, r) {
      const sel = new Set(Array.isArray(r) ? r : []);
      const ans = new Set(q.answer);
      let right = 0, wrong = 0;
      sel.forEach(id => ans.has(id) ? right++ : wrong++);
      const exact = wrong === 0 && right === ans.size;
      const score = exact ? 1 : (q.partial ? Math.max(0, (right - wrong) / ans.size) : 0);
      return { score, correct: exact };
    },
    cloze(q, r) {
      r = r || {};
      const hit = q.blanks.filter(b => r[b.id] === b.answer).length;
      return { score: hit / q.blanks.length, correct: hit === q.blanks.length, detail: { hit } };
    },
    table(q, r) {
      r = r || {};
      const keys = Object.keys(q.answer);
      const mode = q.mode || 'set';
      const hit = keys.filter(k => cellEq(mode, r[k], q.answer[k])).length;
      return { score: hit / keys.length, correct: hit === keys.length, detail: { hit } };
    },
    order(q, r) {
      const ok = Array.isArray(r) && r.length === q.answerOrder.length && r.every((x, i) => x === q.answerOrder[i]);
      return { score: ok ? 1 : 0, correct: ok };
    },
    scenario(q, r) {
      r = r || {};
      const res = q.parts.map((p, i) => graders[p.type](p, r[i]));
      const score = res.reduce((s, x) => s + x.score, 0) / res.length;
      return { score, correct: res.every(x => x.correct), detail: { parts: res } };
    }
  };
  function grade(q, response) {
    const g = graders[q.type];
    if (!g) throw new Error('Loại câu chưa hỗ trợ: ' + q.type);
    return g(q, response);
  }

  /* ---- mẫu phân phối đề thi chuẩn & trọng số chương (theo docs/04) ---- */
  const PRESETS = {
    midterm: { id: 'midterm', label: 'Giữa kỳ (20 câu · 60 phút)', minutes: 60, quotas: { 1: 5, 2: 7, 3: 6, 4: 2 } },
    final40: { id: 'final40', label: 'Cuối kỳ chuẩn (40 câu · 90 phút)', minutes: 90, quotas: { 1: 8, 2: 14, 3: 12, 4: 6 } },
    final45: { id: 'final45', label: 'Cuối kỳ đầy đủ (45 câu · 90 phút)', minutes: 90, quotas: { 1: 9, 2: 16, 3: 14, 4: 6 } },
    quick15: { id: 'quick15', label: 'Ôn nhanh (15 câu)', minutes: 0, quotas: { 1: 3, 2: 6, 3: 4, 4: 2 } }
  };
  const PRIORITY_GROUPS = [
    { weight: 0.55, chapters: [3, 7, 8, 9, 10, 11] }, // Nhóm 1: trọng tâm
    { weight: 0.30, chapters: [5, 6, 12, 13] },       // Nhóm 2: quan trọng
    { weight: 0.15, chapters: [1, 2, 4] }             // Nhóm 3: nền tảng
  ];

  function shuf(arr) {
    if (typeof window !== 'undefined' && window.U && U.shuffle) return U.shuffle(arr);
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  /* ---- lọc kho câu hỏi (dùng chung cho select & mix) ---- */
  function filterPool(opts, all) {
    const o = Object.assign({
      bank: 'all', tier: 'all', chapters: [], examSets: [], levels: [], types: [], only: 'all', deduplicate: false
    }, opts);
    const wrong = new Set(typeof window !== 'undefined' && window.Store ? Store.wrongIds() : []);
    const marks = new Set(typeof window !== 'undefined' && window.Store ? Store.bookmarkIds() : []);
    let pool = all.filter(q => {
      if (o.bank !== 'all' && (q.bank || 'designed') !== o.bank) return false;
      if (o.tier === 'core' && q.adv) return false;   // phần cơ bản: mọi câu không gắn adv
      if (o.tier === 'adv' && !q.adv) return false;
      if (o.chapters.length && !o.chapters.includes(q.chapter)) return false;
      if (o.examSets.length && q.bank === 'exam' && !o.examSets.includes(q.examSet)) return false;
      if (o.levels.length && !o.levels.includes(q.level)) return false;
      if (o.types.length && !o.types.includes(q.type)) return false;
      if (o.only === 'new' && (typeof window !== 'undefined' && window.Store && Store.stat(q.id))) return false;
      if (o.only === 'wrong' && !wrong.has(q.id)) return false;
      if (o.only === 'marked' && !marks.has(q.id)) return false;
      return true;
    });
    if (o.deduplicate) {
      const seen = new Set();
      pool = shuf(pool).filter(q => {
        const k = q.dedupKey || q.id;
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
    }
    return pool;
  }

  /* ---- chọn câu hỏi đơn giản (giữ tương thích ngược) ---- */
  function select(opts, all) {
    const o = Object.assign({ count: 10, shuffle: true, sortByLevel: false }, opts);
    let pool = filterPool(o, all);
    if (o.shuffle) pool = shuf(pool);
    if (o.count > 0) pool = pool.slice(0, o.count);
    if (o.sortByLevel) pool.sort((a, b) => a.level - b.level);
    return pool;
  }

  /* ---- bốc n câu từ pool, ưu tiên trọng số chương nếu bật ---- */
  function pickWeighted(pool, n, useWeights, bankRatio) {
    if (n <= 0 || !pool.length) return [];
    if (pool.length <= n) return shuf(pool);

    // Nếu người dùng yêu cầu tỉ lệ giữa tự thiết kế / đề cũ
    if (bankRatio && bankRatio.designed != null && bankRatio.exam != null) {
      const totR = bankRatio.designed + bankRatio.exam;
      if (totR > 0) {
        const desPool = pool.filter(q => (q.bank || 'designed') === 'designed');
        const exPool = pool.filter(q => q.bank === 'exam');
        let nDes = Math.round(n * bankRatio.designed / totR);
        let nEx = n - nDes;
        if (nDes > desPool.length) { nEx += (nDes - desPool.length); nDes = desPool.length; }
        if (nEx > exPool.length) { nDes = Math.min(desPool.length, nDes + (nEx - exPool.length)); nEx = exPool.length; }
        return shuf(pickWeighted(desPool, nDes, useWeights, null).concat(pickWeighted(exPool, nEx, useWeights, null)));
      }
    }

    if (!useWeights) return shuf(pool).slice(0, n);

    const buckets = PRIORITY_GROUPS.map(g => shuf(pool.filter(q => g.chapters.includes(q.chapter))));
    const picked = [];
    const used = new Set();
    let remain = n;
    PRIORITY_GROUPS.forEach((g, idx) => {
      const want = idx === PRIORITY_GROUPS.length - 1 ? remain : Math.min(remain, Math.round(n * g.weight));
      const take = buckets[idx].slice(0, want);
      take.forEach(q => { picked.push(q); used.add(q.id); });
      remain -= take.length;
    });
    if (remain > 0) {
      shuf(pool.filter(q => !used.has(q.id))).slice(0, remain).forEach(q => picked.push(q));
    }
    return picked;
  }

  /* ---- bộ trộn đề phân tầng theo mức độ 1..4 ---- */
  function mix(opts, all) {
    const o = Object.assign({
      bank: 'all', tier: 'all', chapters: [], examSets: [], types: [], only: 'all',
      quotas: { 1: 5, 2: 7, 3: 6, 4: 2 },
      deduplicate: true, useChapterWeights: true, bankRatio: null, sortByLevel: true
    }, opts);
    const pool = filterPool({
      bank: o.bank, tier: o.tier, chapters: o.chapters, examSets: o.examSets,
      types: o.types, only: o.only, deduplicate: o.deduplicate
    }, all);

    const byLv = { 1: [], 2: [], 3: [], 4: [] };
    pool.forEach(q => { if (byLv[q.level]) byLv[q.level].push(q); });

    const picked = [];
    const usedIds = new Set();
    const warnings = [];
    const deficits = [];
    const actualByLv = { 1: 0, 2: 0, 3: 0, 4: 0 };

    // Bước 1: bốc đúng quota của từng mức
    [1, 2, 3, 4].forEach(lv => {
      const want = Math.max(0, Number((o.quotas || {})[lv]) || 0);
      if (!want) return;
      const got = pickWeighted(byLv[lv], want, o.useChapterWeights, o.bankRatio);
      got.forEach(q => { picked.push(q); usedIds.add(q.id); actualByLv[lv]++; });
      if (got.length < want) deficits.push({ lv, want, got: got.length, missing: want - got.length });
    });

    // Bước 2: bù câu từ mức liền kề nếu thiếu
    const fallbackOrder = { 1: [2, 3, 4], 2: [1, 3, 4], 3: [2, 4, 1], 4: [3, 2, 1] };
    deficits.forEach(d => {
      let need = d.missing;
      const filledFrom = [];
      for (const flv of fallbackOrder[d.lv]) {
        if (need <= 0) break;
        const avail = byLv[flv].filter(q => !usedIds.has(q.id));
        const take = pickWeighted(avail, need, o.useChapterWeights, o.bankRatio);
        if (take.length) {
          take.forEach(q => { picked.push(q); usedIds.add(q.id); actualByLv[flv]++; });
          filledFrom.push(take.length + ' câu Mức ' + flv);
          need -= take.length;
        }
      }
      if (filledFrom.length) {
        warnings.push('Mức ' + d.lv + ' chỉ có ' + d.got + '/' + d.want + ' câu khả dụng; đã bù ' + filledFrom.join(', ') + (need > 0 ? ' (vẫn thiếu ' + need + ' câu).' : '.'));
      } else {
        warnings.push('Mức ' + d.lv + ' chỉ có ' + d.got + '/' + d.want + ' câu và không còn câu ở mức khác để bù.');
      }
    });

    const result = o.sortByLevel
      ? shuf(picked).sort((a, b) => a.level - b.level)
      : shuf(picked);

    return { questions: result, warnings, actualByLv, poolSize: pool.length };
  }

  /* ---- phiên làm bài ---- */
  class Session {
    constructor(questions, mode, meta) {
      this.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8); // mã lượt làm
      this.questions = questions;
      this.mode = mode;               // 'practice' | 'test'
      this.idx = 0;
      this.responses = {};            // theo chỉ số câu
      this.results = {};              // kết quả đã chấm
      this.start = Date.now();
      this.end = null;
      if (meta) {
        if (meta.title) this.title = meta.title;
        if (meta.chapter) this.chapter = meta.chapter;
        if (meta.examSet) this.examSet = meta.examSet;
        if (meta.isMock) this.isMock = true;
        if (meta.timeLimit) this.timeLimit = meta.timeLimit; // ms
      }
    }
    /* Ảnh chụp để lưu/khôi phục bài làm dở. */
    snapshot() {
      return {
        id: this.id, answered: this.answeredCount(),
        ids: this.questions.map(q => q.id), mode: this.mode, idx: this.idx,
        chapter: this.chapter || null, examSet: this.examSet || null, isMock: !!this.isMock,
        title: this.title || null, timeLimit: this.timeLimit || 0,
        responses: this.responses, results: this.results,
        elapsed: Date.now() - this.start, savedAt: Date.now()
      };
    }
    static restore(snap, all) {
      const byId = {}; all.forEach(q => { byId[q.id] = q; });
      const keep = []; // chỉ số cũ còn câu trong dữ liệu
      snap.ids.forEach((id, i) => { if (byId[id]) keep.push(i); });
      if (!keep.length) return null;
      const s = new Session(keep.map(i => byId[snap.ids[i]]), snap.mode, {
        title: snap.title, chapter: snap.chapter, examSet: snap.examSet, isMock: snap.isMock, timeLimit: snap.timeLimit
      });
      keep.forEach((old, n) => {
        if (snap.responses[old] != null) s.responses[n] = snap.responses[old];
        if (snap.results[old]) s.results[n] = snap.results[old];
      });
      s.id = snap.id;
      const at = keep.indexOf(snap.idx);
      s.idx = at >= 0 ? at : 0;
      s.start = Date.now() - (snap.elapsed || 0);
      return s;
    }
    submit(i) {
      if (this.results[i]) return this.results[i];
      const q = this.questions[i];
      const res = grade(q, this.responses[i]);
      this.results[i] = res;
      if (window.Store) Store.record(q.id, res.score);
      return res;
    }
    answered(i) {
      const r = this.responses[i];
      if (r == null) return false;
      if (Array.isArray(r)) return r.length > 0;
      if (typeof r === 'object') return Object.keys(r).length > 0;
      return true;
    }
    answeredCount() { return this.questions.filter((_, i) => this.answered(i)).length; }
    finish() {
      this.questions.forEach((_, i) => this.submit(i));
      this.end = Date.now();
      if (window.Store) Store.removeDraft(this.id);
      const sum = { total: this.questions.length, score: 0, byLevel: {}, byChapter: {} };
      this.questions.forEach((q, i) => {
        const s = this.results[i].score;
        sum.score += s;
        [['byLevel', q.level], ['byChapter', q.chapter]].forEach(([k, key]) => {
          const b = sum[k][key] || (sum[k][key] = { n: 0, s: 0 });
          b.n++; b.s += s;
        });
      });
      if (window.Store) Store.addHistory({
        at: Date.now(), mode: this.mode, title: this.title || null,
        ms: this.end - this.start, total: sum.total, score: sum.score,
        ids: this.questions.map(q => q.id), responses: this.responses,
        byLevel: sum.byLevel, byChapter: sum.byChapter
      });
      return sum;
    }
  }

  window.Engine = { grade, select, filterPool, mix, PRESETS, PRIORITY_GROUPS, Session, normSet };
  if (typeof module !== 'undefined') module.exports = window.Engine;
})();
