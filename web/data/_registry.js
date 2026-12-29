/* Sổ đăng ký dữ liệu:
   - Bài học tự thiết kế: data/chXX.js gọi DATA.add({...}) -> bank = 'designed'
   - Bộ đề ôn tập / đề cũ: data/exams/*.js gọi DATA.addExam({...}) -> bank = 'exam' */
window.DATA = {
  chapters: {},
  exams: {},
  add(ch) {
    const cur = this.chapters[ch.id] || { id: ch.id, title: '', notes: [], questions: [] };
    if (ch.title) cur.title = ch.title;
    if (ch.summary) cur.summary = ch.summary;
    (ch.notes || []).forEach(n => cur.notes.push(n));
    (ch.questions || []).forEach(q => {
      q.chapter = ch.id;
      q.bank = 'designed';
      cur.questions.push(q);
    });
    this.chapters[ch.id] = cur;
  },
  addExam(ex) {
    const cur = this.exams[ex.id] || { id: ex.id, title: '', sourceFile: '', description: '', questions: [] };
    if (ex.title) cur.title = ex.title;
    if (ex.sourceFile) cur.sourceFile = ex.sourceFile;
    if (ex.description) cur.description = ex.description;
    (ex.questions || []).forEach(q => {
      q.bank = 'exam';
      q.examSet = ex.id;
      cur.questions.push(q);
    });
    this.exams[ex.id] = cur;
  },
  list() { return Object.values(this.chapters).sort((a, b) => a.id - b.id); },
  examList() { return Object.values(this.exams); },
  designedQuestions() { return this.list().flatMap(c => c.questions); },
  examQuestions() { return this.examList().flatMap(e => e.questions); },
  allQuestions(bank) {
    if (bank === 'designed') return this.designedQuestions();
    if (bank === 'exam') return this.examQuestions();
    return this.designedQuestions().concat(this.examQuestions());
  },
  byId(id) { return this.allQuestions().find(q => q.id === id); }
};
