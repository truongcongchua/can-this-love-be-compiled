/* Chấm điểm + quản lý phiên làm bài. grade() là hàm thuần để test được bằng Node. */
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

  /* ---- chọn câu hỏi ---- */
  function select(opts, all) {
    const o = Object.assign({ chapters: [], levels: [], types: [], count: 10, only: 'all', shuffle: true, sortByLevel: false }, opts);
    const wrong = new Set(window.Store ? Store.wrongIds() : []);
    const marks = new Set(window.Store ? Store.bookmarkIds() : []);
    let pool = all.filter(q =>
      (!o.chapters.length || o.chapters.includes(q.chapter)) &&
      (!o.levels.length || o.levels.includes(q.level)) &&
      (!o.types.length || o.types.includes(q.type)) &&
      (o.only === 'all' || (o.only === 'new' && !(window.Store && Store.stat(q.id))) || (o.only === 'wrong' && wrong.has(q.id)) || (o.only === 'marked' && marks.has(q.id))));
    if (o.shuffle) pool = window.U ? U.shuffle(pool) : pool;
    if (o.count > 0) pool = pool.slice(0, o.count);
    if (o.sortByLevel) pool.sort((a, b) => a.level - b.level);
    return pool;
  }

  /* ---- phiên làm bài ---- */
  class Session {
    constructor(questions, mode) {
      this.questions = questions;
      this.mode = mode;               // 'practice' | 'test'
      this.idx = 0;
      this.responses = {};            // theo chỉ số câu
      this.results = {};              // kết quả đã chấm
      this.start = Date.now();
      this.end = null;
    }
    /* Ảnh chụp để lưu/khôi phục bài làm dở. */
    snapshot() {
      return { ids: this.questions.map(q => q.id), mode: this.mode, idx: this.idx, chapter: this.chapter || null,
        responses: this.responses, results: this.results, elapsed: Date.now() - this.start, savedAt: Date.now() };
    }
    static restore(snap, all) {
      const byId = {}; all.forEach(q => { byId[q.id] = q; });
      const keep = []; // chỉ số cũ còn câu trong dữ liệu
      snap.ids.forEach((id, i) => { if (byId[id]) keep.push(i); });
      if (!keep.length) return null;
      const s = new Session(keep.map(i => byId[snap.ids[i]]), snap.mode);
      keep.forEach((old, n) => {
        if (snap.responses[old] != null) s.responses[n] = snap.responses[old];
        if (snap.results[old]) s.results[n] = snap.results[old];
      });
      const at = keep.indexOf(snap.idx);
      s.idx = at >= 0 ? at : 0;
      s.start = Date.now() - (snap.elapsed || 0);
      if (snap.chapter) s.chapter = snap.chapter;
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
    finish() {
      this.questions.forEach((_, i) => this.submit(i));
      this.end = Date.now();
      if (window.Store) Store.clearActive();
      const sum = { total: this.questions.length, score: 0, byLevel: {}, byChapter: {} };
      this.questions.forEach((q, i) => {
        const s = this.results[i].score;
        sum.score += s;
        [['byLevel', q.level], ['byChapter', q.chapter]].forEach(([k, key]) => {
          const b = sum[k][key] || (sum[k][key] = { n: 0, s: 0 });
          b.n++; b.s += s;
        });
      });
      if (window.Store) Store.addHistory({ at: Date.now(), mode: this.mode, ms: this.end - this.start, total: sum.total, score: sum.score, ids: this.questions.map(q => q.id), responses: this.responses, byLevel: sum.byLevel, byChapter: sum.byChapter });
      return sum;
    }
  }

  window.Engine = { grade, select, Session, normSet };
  if (typeof module !== 'undefined') module.exports = window.Engine;
})();
