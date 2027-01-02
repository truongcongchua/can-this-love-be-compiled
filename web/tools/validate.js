/* Kiểm tra dữ liệu + engine:  node web/tools/validate.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
global.window = global;
const load = f => vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
load('data/_registry.js');
load('data/_figures.js');
fs.readdirSync(path.join(root, 'data')).filter(f => /^(ch\d+|sample)\.js$/.test(f)).forEach(f => load('data/' + f));
const examDir = path.join(root, 'data', 'exams');
if (fs.existsSync(examDir)) {
  fs.readdirSync(examDir).filter(f => /\.js$/.test(f)).sort().forEach(f => load('data/exams/' + f));
}
const Engine = require(path.join(root, 'js/quiz-engine.js'));

const errs = [], ids = new Set();
const err = (id, m) => errs.push(id + ': ' + m);

const usedFigs = new Set();
function checkFigure(f, id) {
  if (!f.caption) err(id, 'mục ảnh/tra cứu thiếu caption');
  if (f.group) return f.group.forEach(k => { if (!FIGS[k]) err(id, 'group gọi khóa lạ ' + k); else usedFigs.add(k); });
  if (f.code) return;
  if (!f.src || !fs.existsSync(path.join(root, f.src))) err(id, 'không tìm thấy ảnh ' + f.src);
  if (!f.alt) err(id, 'ảnh ' + f.src + ' thiếu alt');
}
Object.keys(FIGS).forEach(k => checkFigure(FIGS[k], 'FIGS.' + k));

function check(q, id, nested) {
  if (!nested) {
    if (!q.id) err(id, 'thiếu id'); else if (ids.has(q.id)) err(id, 'id trùng'); else ids.add(q.id);
    if (![1, 2, 3, 4].includes(q.level)) err(id, 'level không hợp lệ');
  }
  if (!q.stem) err(id, 'thiếu stem');
  ['images', 'lookup', 'answerImages'].forEach(k => (q[k] || []).forEach(r => {
    if (typeof r !== 'string') return checkFigure(r, id);
    if (!FIGS[r]) err(id, k + ' gọi mục "' + r + '" không có trong data/_figures.js'); else usedFigs.add(r);
  }));
  if (/\(?mở slide/i.test(q.stem || '')) err(id, 'đề bắt người học mở slide: đưa nội dung vào images hoặc lookup');
  if (q.adv !== undefined && (q.adv !== true || !(q.level >= 3))) err(id, 'adv phải là true và chỉ dùng cho câu mức 3–4');
  if (q.ext !== undefined && q.ext !== true && q.ext !== 'part') err(id, "ext phải là true hoặc 'part'");
  if (/mở rộng (một phần )?ngoài slide/i.test(q.stem || '')) err(id, 'ghi "mở rộng ngoài slide" bằng trường ext (nhãn đầu câu), không viết trong stem');
  if (!q.explanation && !nested) err(id, 'thiếu explanation');
  if (q.essay && !q.solution) err(id, 'bài tự luận thiếu solution (bài làm mẫu)');
  if (q.solution) {
    if (q.solution.split('```').length % 2 === 0) err(id, 'solution có khối code chưa đóng');
    /* Bài làm mẫu phải tự đứng được trong bài thi: không trỏ tới slide, câu kiểm tra hay cách chấm. */
    const m = q.solution.match(/\btr\.\s?\d|trang \d|\bslide\b|câu kiểm tra|script|Thang điểm|Sai hay gặp|Lỗi hay gặp|Cũng chấp nhận|\d đ(iểm)?\)/i);
    if (m) err(id, 'solution chứa "' + m[0] + '", phải chuyển sang explanation');
  }
  if (q.type === 'single' || q.type === 'multi') {
    const oid = (q.options || []).map(o => o.id);
    if (oid.length < 2) err(id, 'ít hơn 2 đáp án');
    if (new Set(oid).size !== oid.length) err(id, 'id đáp án trùng');
    if (!q.answer || !q.answer.length) err(id, 'thiếu answer');
    else {
      if (q.answer.some(a => !oid.includes(a))) err(id, 'answer trỏ tới id không tồn tại');
      if (q.type === 'single' && q.answer.length !== 1) err(id, 'single phải có đúng 1 đáp án');
    }
    (q.options || []).forEach(o => { if (!nested && q.bank !== 'exam' && !o.why) err(id, 'đáp án ' + o.id + ' thiếu why'); });
  } else if (q.type === 'cloze') {
    const marks = [...q.code.matchAll(/\{\{(\w+)\}\}/g)].map(m => m[1]);
    const bid = q.blanks.map(b => b.id);
    if (marks.sort().join() !== bid.slice().sort().join()) err(id, 'lỗ trong code và blanks không khớp');
    q.blanks.forEach(b => { if (!b.choices.includes(b.answer)) err(id, 'blank ' + b.id + ' answer không nằm trong choices'); if (new Set(b.choices).size !== b.choices.length) err(id, 'blank ' + b.id + ' choices trùng'); });
  } else if (q.type === 'table') {
    Object.keys(q.answer).forEach(k => { const [r, c] = k.split('|').map(Number); if (!(r < q.rows.length && c < q.cols.length)) err(id, 'ô ' + k + ' ngoài bảng'); });
    Object.keys(q.placeholder || {}).forEach(k => { if (!(k in q.answer)) err(id, 'placeholder ' + k + ' không ứng với ô cần điền'); });
  } else if (q.type === 'order') {
    const iid = q.items.map(i => i.id);
    if (q.answerOrder.slice().sort().join() !== iid.slice().sort().join()) err(id, 'answerOrder không khớp items');
  } else if (q.type === 'scenario') {
    if (!q.parts || !q.parts.length) err(id, 'scenario không có parts');
    (q.parts || []).forEach((p, i) => check(p, id + '#' + (i + 1), true));
  } else err(id, 'loại câu không hợp lệ: ' + q.type);
}

DATA.allQuestions().forEach(q => check(q, q.id || '(không id)', false));

/* Đáp án bị xáo khi hiển thị (trừ fixedOrder) nên lời giải không được gọi đáp án bằng chữ cái.
   Trong scenario, "(b)" là tên ý nhỏ nên được phép. */
const LETTER_WORD = /(phương án|đáp án|gạch chân|đánh dấu)( nhầm)? \(?[a-g]\)?(?![\p{L}\p{N}_'])/iu;
const LETTER_PAREN = /\([a-g]\)/;
function checkLetters(q, id, nested) {
  (q.parts || []).forEach((p, i) => checkLetters(p, id + '#' + (i + 1), true));
  if (!q.options || q.fixedOrder) return;
  if (q.answerMismatch) err(id, 'có answerMismatch (hiện chữ cái của đề gốc) nên phải đặt fixedOrder');
  [q.explanation, q.note].concat(q.options.map(o => o.why)).forEach(s => {
    const t = (s || '').replace(/`[^`]*`/g, '');
    if (LETTER_WORD.test(t) || (!nested && q.bank !== 'exam' && LETTER_PAREN.test(t))) err(id, 'lời giải gọi đáp án bằng chữ cái nhưng đáp án bị xáo: ' + t.slice(0, 80));
  });
}
DATA.allQuestions().forEach(q => checkLetters(q, q.id, false));

/* Kiểm tra: đáp án chuẩn phải đạt điểm tối đa, đáp án trống phải 0. */
function perfect(q) {
  switch (q.type) {
    case 'single': return q.answer[0];
    case 'multi': return q.answer.slice();
    case 'cloze': return Object.fromEntries(q.blanks.map(b => [b.id, b.answer]));
    case 'table': return Object.assign({}, q.answer);
    case 'order': return q.answerOrder.slice();
    case 'scenario': return Object.fromEntries(q.parts.map((p, i) => [i, perfect(p)]));
  }
}
DATA.allQuestions().forEach(q => {
  const g = Engine.grade(q, perfect(q));
  if (!g.correct || g.score !== 1) err(q.id, 'đáp án chuẩn không đạt điểm tối đa');
  if (Engine.grade(q, null).score !== 0) err(q.id, 'không trả lời mà vẫn có điểm');
});

/* Đề cũ: mỗi câu phải thuộc một chương có thật; câu lặp giữa các đề phải cùng chương */
const keyChapter = {};
DATA.examQuestions().forEach(q => {
  if (!DATA.chapters[q.chapter]) err(q.id, 'chương không tồn tại: ' + q.chapter);
  const first = keyChapter[q.dedupKey] = keyChapter[q.dedupKey] || q;
  if (first.chapter !== q.chapter) err(q.id, 'khác chương với câu trùng ' + first.id);
});

/* Một vài test chấm điểm cụ thể */
const assert = (c, m) => { if (!c) errs.push('TEST: ' + m); };
assert(Engine.normSet('{+, eps}') === Engine.normSet('ε,+'), 'normSet ε');
assert(Engine.normSet('{ ), $, + }') === Engine.normSet('+ $ )'), 'normSet thứ tự');
const m = { type: 'multi', answer: ['a', 'b'], partial: true };
assert(Engine.grade(m, ['a']).score === 0.5, 'multi một phần');
assert(Engine.grade(m, ['a', 'c']).score === 0, 'multi chọn sai bị trừ');
assert(Engine.grade({ type: 'multi', answer: ['a', 'b'] }, ['a']).score === 0, 'multi không partial');
assert(Engine.grade({ type: 'order', answerOrder: ['x', 'y'] }, ['y', 'x']).score === 0, 'order sai');

/* Test bộ trộn đề (mix) */
const mixed = Engine.mix({ bank: 'all', quotas: { 1: 5, 2: 7, 3: 6, 4: 2 }, deduplicate: true }, DATA.allQuestions());
assert(mixed.questions.length === 20, 'mix 20 câu');
assert(mixed.warnings.length === 0, 'mix không thiếu câu');
const mixedExam = Engine.mix({ bank: 'exam', quotas: { 1: 5, 2: 5, 3: 5, 4: 5 }, deduplicate: true }, DATA.allQuestions());
assert(mixedExam.questions.length === 20 && mixedExam.questions.every(q => q.bank === 'exam'), 'mix chỉ đề cũ');
const mixedFallback = Engine.mix({ bank: 'designed', chapters: [1], quotas: { 1: 0, 2: 0, 3: 0, 4: 50 }, deduplicate: true }, DATA.allQuestions());
assert(mixedFallback.warnings.length > 0, 'mix cảnh báo khi thiếu mức 4');

Object.keys(FIGS).forEach(k => { if (!usedFigs.has(k)) err('FIGS.' + k, 'không câu nào dùng'); });

const n = DATA.allQuestions().length;
const byType = {};
DATA.allQuestions().forEach(q => byType[q.type] = (byType[q.type] || 0) + 1);
console.log('Chương:', DATA.list().length, '· Bộ đề cũ:', DATA.examList().length, '· Câu hỏi:', n,
  '(tự thiết kế:', DATA.designedQuestions().length, '+ đề cũ:', DATA.examQuestions().length + ')', JSON.stringify(byType));
if (errs.length) { console.error('\nLỖI (' + errs.length + '):\n- ' + errs.join('\n- ')); process.exit(1); }
console.log('OK – dữ liệu và engine hợp lệ.');
