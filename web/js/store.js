/* Lưu tiến độ trong localStorage (có try/catch, rơi về bộ nhớ nếu bị chặn). */
(function () {
  'use strict';
  const KEY = 'it3323.v1';
  const MAX_DRAFTS = 10;
  let mem = null;
  const blank = () => ({ q: {}, bookmarks: [], history: [], drafts: [] });

  function load() {
    if (mem) return mem;
    try { const raw = localStorage.getItem(KEY); mem = raw ? JSON.parse(raw) : blank(); }
    catch (e) { mem = blank(); }
    if (!mem.q) mem = blank();
    if (!mem.drafts) mem.drafts = [];
    if (mem.active) { // bản cũ chỉ lưu một bài: chuyển sang danh sách
      mem.drafts.unshift(Object.assign({ id: 'd' + mem.active.savedAt }, mem.active));
      delete mem.active; save();
    }
    return mem;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { /* bỏ qua */ } }

  /* Tab khác vừa ghi: bỏ bản trong bộ nhớ để lần sau đọc lại, tránh ghi đè bài của tab đó. */
  if (window.addEventListener) window.addEventListener('storage', e => { if (e.key === KEY || e.key === null) mem = null; });

  const Store = {
    /* Ghi kết quả 1 lần trả lời: score trong [0,1]. */
    record(qid, score) {
      const d = load();
      const r = d.q[qid] || { n: 0, ok: 0, last: 0, wrong: false };
      r.n++; r.last = score; r.wrong = score < 1;
      if (score >= 1) r.ok++;
      d.q[qid] = r; save();
    },
    stat(qid) { return load().q[qid] || null; },
    isWrong(qid) { const r = load().q[qid]; return !!(r && r.wrong); },
    wrongIds() { const q = load().q; return Object.keys(q).filter(k => q[k].wrong); },
    toggleBookmark(qid) {
      const d = load(), i = d.bookmarks.indexOf(qid);
      if (i >= 0) d.bookmarks.splice(i, 1); else d.bookmarks.push(qid);
      save(); return i < 0;
    },
    isBookmarked(qid) { return load().bookmarks.includes(qid); },
    bookmarkIds() { return load().bookmarks.slice(); },
    addHistory(entry) { const d = load(); d.history.unshift(entry); d.history = d.history.slice(0, 100);
      d.history.forEach((e, i) => { if (i >= 30) { delete e.ids; delete e.responses; } });  // chỉ giữ chi tiết 30 lần gần nhất
      save(); },
    history() { return load().history; },
    /* Các bài đang làm dở, mới lưu nhất đứng đầu; quá MAX_DRAFTS thì bỏ bài cũ nhất. */
    saveDraft(snap) { const d = load(); d.drafts = [snap].concat(d.drafts.filter(x => x.id !== snap.id)).slice(0, MAX_DRAFTS); save(); },
    drafts() { return load().drafts.slice(); },
    removeDraft(id) { const d = load(), n = d.drafts.length; d.drafts = d.drafts.filter(x => x.id !== id); if (d.drafts.length !== n) save(); },
    all() { return load(); },
    reset() { mem = blank(); save(); },
    theme: {
      get() { try { return localStorage.getItem('it3323.theme'); } catch (e) { return null; } },
      set(v) { try { localStorage.setItem('it3323.theme', v); } catch (e) { /* bỏ qua */ } }
    }
  };
  window.Store = Store;
})();
