/* Sổ đăng ký dữ liệu: mỗi file data/chXX.js gọi DATA.add({...}). */
window.DATA = {
  chapters: {},
  add(ch) {
    const cur = this.chapters[ch.id] || { id: ch.id, title: '', notes: [], questions: [] };
    if (ch.title) cur.title = ch.title;
    if (ch.summary) cur.summary = ch.summary;
    (ch.notes || []).forEach(n => cur.notes.push(n));
    (ch.questions || []).forEach(q => { q.chapter = ch.id; cur.questions.push(q); });
    this.chapters[ch.id] = cur;
  },
  list() { return Object.values(this.chapters).sort((a, b) => a.id - b.id); },
  allQuestions() { return this.list().flatMap(c => c.questions); },
  byId(id) { return this.allQuestions().find(q => q.id === id); }
};
