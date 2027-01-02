/* Router (hash) + các màn hình. */
(function () {
  'use strict';
  const { h, ico, withIco, md, fmtTime, LEVELS, TYPES } = U;
  const app = document.getElementById('app');
  let session = null;
  let exportPayload = null;       // { questions, meta, warnings } cho màn hình Xem trước & Xuất đề
  let teardown = null;            // dọn listener của màn hình hiện tại

  /* ---------- giao diện sáng/tối ---------- */
  // Tabler đọc data-bs-theme; chưa chọn thì theo hệ điều hành
  const sysDark = matchMedia('(prefers-color-scheme: dark)');
  function applyTheme(t) { document.documentElement.setAttribute('data-bs-theme', t || (sysDark.matches ? 'dark' : 'light')); }
  applyTheme(Store.theme.get());
  sysDark.addEventListener('change', () => applyTheme(Store.theme.get()));
  document.getElementById('themeBtn').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next); Store.theme.set(next);
  });

  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  const chTitle = id => { const c = DATA.chapters[id]; return c ? c.title : 'Chương ' + id; };

  /* ---------- khung trang con ---------- */
  // Nút đánh dấu: sao vàng khi đã đánh dấu
  const starLabel = (on, yes, no) => [h('i', { class: 'ph ph-star' + (on ? ' text-warning' : ''), 'aria-hidden': 'true' }), ' ' + (on ? yes : no)];
  const bar = (p, label) => h('div', { class: 'progress progress-sm', role: 'progressbar', 'aria-label': label || 'Tiến độ', 'aria-valuenow': p, 'aria-valuemin': 0, 'aria-valuemax': 100 },
    h('div', { class: 'progress-bar', style: 'width:' + p + '%' }));
  const card = (...kids) => h('div', { class: 'card mb-3' }, h('div', { class: 'card-body' }, kids));
  const statCard = (icon, val, label) => h('div', { class: 'card card-sm' }, h('div', { class: 'card-body d-flex align-items-center gap-3' },
    h('span', { class: 'avatar bg-primary-lt' }, ico(icon)),
    h('div', null, h('div', { class: 'h2 mb-0' }, String(val)), h('div', { class: 'text-secondary' }, label))));
  // Bảng số liệu trong thẻ
  const tableCard = (title, heads, rows) => h('div', { class: 'card mb-3' },
    title ? h('div', { class: 'card-header' }, h('h3', { class: 'card-title' }, title)) : null,
    h('div', { class: 'table-responsive' }, h('table', { class: 'table table-vcenter card-table' },
      h('thead', null, h('tr', null, heads.map(t => h('th', null, t)))), h('tbody', null, rows))));
  const emptyBox = text => h('div', { class: 'empty' }, h('p', { class: 'empty-title' }, text));
  // Khung trang con: tiêu đề có breadcrumb + vùng nội dung
  function page(title, crumb, ...body) {
    return [
      h('div', { class: 'page-header' }, h('div', { class: 'container-xl' },
        h('div', { class: 'page-pretitle crumb' }, h('a', { href: '#/' }, 'Trang chủ'), crumb ? ' / ' : '', crumb || ''),
        h('h1', { class: 'page-title' }, title))),
      h('div', { class: 'page-body' }, h('div', { class: 'container-xl' }, body))
    ];
  }

  // Minh hoạ trang chủ: cây cú pháp trừu tượng của x = a + b * 2
  function treeArt() {
    const N = { eq: [76, 58, '='], x: [30, 106, 'x', 1], add: [122, 106, '+'], a: [76, 154, 'a', 1], mul: [168, 154, '*'], b: [122, 202, 'b', 1], two: [208, 202, '2', 1] };
    const E = [['eq', 'x'], ['eq', 'add'], ['add', 'a'], ['add', 'mul'], ['mul', 'b'], ['mul', 'two']];
    return h('div', { class: 'tree-art', html: '<svg viewBox="0 0 232 224" role="img" aria-label="Cây cú pháp của câu lệnh x = a + b * 2"><text class="src" x="116" y="14">x = a + b * 2</text>' +
      E.map(([p, c]) => '<line x1="' + N[p][0] + '" y1="' + N[p][1] + '" x2="' + N[c][0] + '" y2="' + N[c][1] + '"/>').join('') +
      Object.values(N).map(([x, y, t, leaf]) => '<rect' + (leaf ? ' class="leaf"' : '') + ' x="' + (x - 17) + '" y="' + (y - 16) + '" width="34" height="32" rx="6"/><text x="' + x + '" y="' + (y + 1) + '">' + t + '</text>').join('') + '</svg>' });
  }
  // Nhóm chương theo pha: tự xếp để dễ nhìn, không phải phân loại chính thức của môn học
  const PHASES = [[[1, 2], 'Tổng quan'], [[3, 4], 'Văn phạm'], [[5], 'Từ vựng'], [[6, 7, 8, 9], 'Cú pháp'], [[10], 'Ngữ nghĩa'], [[11, 12, 13], 'Sinh mã']];
  const phase = id => (PHASES.find(p => p[0].includes(id)) || [])[1];

  // Tiến độ một chương: số câu đã làm và tỉ lệ đúng (null nếu chưa làm câu nào)
  function chProgress(c) {
    const stats = c.questions.map(q => Store.stat(q.id)).filter(Boolean);
    return { done: stats.length, total: c.questions.length, acc: stats.length ? pct(stats.filter(s => !s.wrong).length, stats.length) : null };
  }
  const advCount = c => c.questions.filter(q => q.adv).length;
  const chHead = c => h('div', { class: 'd-flex align-items-center gap-2 text-secondary' },
    h('span', { class: 'avatar avatar-sm bg-primary-lt' }, String(c.id)), 'Chương ' + c.id + (phase(c.id) ? ' · ' + phase(c.id) : ''));
  const chBar = (c, p) => [bar(pct(p.done, p.total), 'Tiến độ chương ' + c.id),
    h('div', { class: 'text-secondary small' }, p.done + '/' + p.total + ' câu đã làm' + (p.acc != null ? ' · đúng ' + p.acc + '%' : ''))];

  /* ---------- header: menu di động, mục đang chọn ---------- */
  const topEl = document.getElementById('top');
  const menuBtn = document.getElementById('menuBtn');
  const navBox = document.getElementById('mainNav');
  menuBtn.addEventListener('click', () => {
    const open = navBox.classList.toggle('show');
    menuBtn.setAttribute('aria-expanded', open);
  });
  function markNav(name, arg) {
    navBox.classList.remove('show'); menuBtn.setAttribute('aria-expanded', 'false');
    // Giữ đúng tab sáng theo ngữ cảnh phiên làm bài / xuất đề
    const fromChapter = session && session.chapter && (name === 'quiz' || name === 'result');
    const fromExam = session && session.examSet && (name === 'quiz' || name === 'result');
    const fromMock = session && session.isMock && (name === 'quiz' || name === 'result');
    const exportFrom = name === 'export' && exportPayload && exportPayload.from === 'exams' ? 'exams' : 'config';
    const key = fromChapter || name === 'chapter' || (name === 'config' && arg) ? 'chapters' : fromExam ? 'exams' : fromMock ? 'quick'
      : name === 'export' ? exportFrom : name === 'notes' ? '' : (name === 'quiz' || name === 'result' ? 'config' : name);
    topEl.querySelectorAll('nav a').forEach(a => {
      const on = a.dataset.r === key;
      a.classList.toggle('active', on); a.parentNode.classList.toggle('active', on);
      on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    });
  }

  function show(...nodes) {
    if (teardown) { teardown(); teardown = null; }
    app.replaceChildren(...nodes.flat().filter(Boolean));
    app.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  /* ---------- Trang chủ ---------- */
  function home() {
    const chapters = DATA.list();
    const allQs = DATA.allQuestions();
    const seen = allQs.map(q => Store.stat(q.id)).filter(Boolean);
    const accAll = seen.length ? pct(seen.filter(s => !s.wrong).length, seen.length) : null;
    const wrong = Store.wrongIds().length;

    const cards = chapters.map(c => {
      const qs = c.questions;
      return h('div', { class: 'col-sm-6 col-lg-4 col-xl-3', 'data-t': (c.id + ' ' + c.title).toLowerCase() },
        h('a', { class: 'card card-link h-100', href: '#/notes/' + c.id }, h('div', { class: 'card-body d-flex flex-column gap-2' },
          chHead(c),
          h('h3', { class: 'card-title mb-auto' }, c.title),
          chBar(c, chProgress(c))),
          h('div', { class: 'card-footer d-flex justify-content-between text-secondary small py-2' },
            h('span', { class: 'd-flex align-items-center gap-1' }, ico('book-open'), c.notes.length + ' mục kiến thức'),
            h('span', { class: 'd-flex align-items-center gap-1' }, ico('list-checks'), qs.length + ' câu hỏi'))));
    });
    const grid = h('div', { class: 'row row-cards' }, cards);
    const none = h('div', { hidden: true }, emptyBox('Không có chương nào khớp.'));

    const input = h('input', { class: 'form-control', type: 'search', placeholder: 'Tìm chương (vd: LL(k), KPL…)', autocomplete: 'off', 'aria-label': 'Tìm chương' });
    const filter = () => {
      const k = input.value.trim().toLowerCase(); let n = 0;
      cards.forEach(c => { const ok = !k || c.dataset.t.includes(k); c.hidden = !ok; if (ok) n++; });
      none.hidden = n > 0;
    };
    input.addEventListener('input', filter);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { filter(); document.getElementById('courses').scrollIntoView({ behavior: 'smooth' }); } });

    const secHead = (title, extra) => h('div', { class: 'd-flex align-items-center justify-content-between mt-4 mb-3' }, h('h2', { class: 'mb-0' }, title), extra || null);
    const qcard = (href, icon, title, desc) => h('div', { class: 'col-sm-6 col-lg-3' }, h('a', { class: 'card card-sm card-link h-100', href }, h('div', { class: 'card-body d-flex align-items-center gap-3' },
      h('span', { class: 'avatar bg-primary-lt' }, ico(icon)), h('div', null, h('h3', { class: 'card-title mb-0' }, title), h('div', { class: 'text-secondary' }, desc)))));
    const col = (cls, x) => h('div', { class: cls }, x);

    show(h('div', { class: 'page-body' }, h('div', { class: 'container-xl' },
      h('div', { class: 'row row-deck row-cards mb-3' },
        col('col-lg-7', h('div', { class: 'card' }, h('div', { class: 'card-body welcome' },
          h('div', null,
            h('h1', { class: 'mb-2' }, 'Chinh phục môn Xây dựng chương trình dịch'),
            h('p', { class: 'text-secondary' }, 'Tổng hợp kiến thức theo chương, quiz từ dễ đến vận dụng cao, có đáp án và giải thích cho từng lựa chọn.'),
            h('div', { class: 'input-icon mb-3' }, h('span', { class: 'input-icon-addon' }, ico('magnifying-glass')), input),
            h('a', { class: 'btn btn-primary', href: '#/quick/mock' }, 'Bắt đầu thi thử')),
          treeArt()))),
        col('col-lg-5', h('div', { class: 'row row-cards row-deck' },
          col('col-6', statCard('book-open', chapters.length, 'Chương')),
          col('col-6', statCard('list-checks', allQs.length, 'Câu (' + DATA.designedQuestions().length + ' luyện theo chương · ' + DATA.examQuestions().length + ' đề cũ)')),
          col('col-6', statCard('check', seen.length, 'Câu đã làm')),
          col('col-6', statCard('target', accAll == null ? '–' : accAll + '%', 'Tỉ lệ đúng'))))),
      resumeCard(),
      h('section', { id: 'courses' },
        secHead('Các chương', h('a', { href: '#/config' }, 'Làm quiz tuỳ chọn')), grid, none),
      h('section', null, secHead('Luyện tập nhanh'),
        h('div', { class: 'row row-cards' },
          qcard('#/exams', 'exam', 'Đề cũ & Quiz ôn tập', DATA.examList().length + ' bộ đề (' + DATA.examQuestions().length + ' câu) · làm trọn đề hoặc theo chương.'),
          qcard('#/config', 'shuffle', 'Bộ trộn & Xuất đề', 'Chọn nguồn, phân phối mức độ, xuất PDF/MD/JSON.'),
          qcard('#/quick/mock', 'clock', 'Thi thử nhanh', '40 câu chuẩn phân phối mức độ, chấm cuối bài.'),
          qcard('#/quick/wrong', 'arrow-counter-clockwise', 'Ôn câu sai', wrong ? wrong + ' câu bạn đã làm sai.' : 'Chưa có câu sai nào.'))))));
  }

  /* ---------- Luyện theo chương ---------- */
  function chaptersPage() {
    const cards = DATA.list().map(c => h('div', { class: 'col-sm-6 col-lg-4' },
      h('div', { class: 'card h-100' }, h('div', { class: 'card-body d-flex flex-column gap-2' },
        chHead(c),
        h('h2', { class: 'card-title mb-auto' }, c.title),
        chBar(c, chProgress(c)),
        h('div', { class: 'btn-list mt-2' },
          h('a', { class: 'btn btn-primary', href: '#/chapter/' + c.id, 'aria-label': 'Làm quiz chương ' + c.id }, 'Làm quiz'),
          advCount(c) ? h('a', { class: 'btn', href: '#/chapter/' + c.id + '/adv', 'aria-label': 'Làm phần nâng cao chương ' + c.id }, 'Nâng cao (' + advCount(c) + ')') : null,
          h('a', { class: 'btn', href: '#/config/' + c.id, 'aria-label': 'Tuỳ chỉnh quiz chương ' + c.id, title: 'Chọn mức độ, loại câu, số câu, chế độ…' }, withIco('sliders-horizontal', 'Tuỳ chỉnh')))))));
    show(page('Luyện theo chương', 'Luyện theo chương',
      h('p', { class: 'text-secondary' }, '"Làm quiz" mở phần cơ bản của chương (chương chưa chia phần thì mở toàn bộ câu), xem đáp án ngay sau mỗi câu. "Tuỳ chỉnh" để chọn mức độ, loại câu và số câu.'),
      h('div', { class: 'row row-cards' }, cards)));
  }

  /* ---------- Kiến thức chương ---------- */
  function notes(id) {
    const c = DATA.chapters[id];
    if (!c) return notFound();
    const toc = h('nav', { class: 'toc list-group list-group-transparent', 'aria-label': 'Mục kiến thức' }, c.notes.map((n, i) => h('a', { class: 'list-group-item list-group-item-action', href: '#n' + i, onclick: e => {
      e.preventDefault(); document.getElementById('n' + i).scrollIntoView({ behavior: 'smooth' });
    } }, n.title)));
    const body = c.notes.map((n, i) => {
      const inner = h('div', { class: 'card-body' }, h('div', { html: md(n.body) }));
      const box = h('section', { class: 'card note mb-3', id: 'n' + i }, h('div', { class: 'card-header' }, h('h2', { class: 'card-title' }, n.title)), inner);
      if (n.pitfalls && n.pitfalls.length) {
        inner.append(h('div', { class: 'pit alert alert-warning mt-3 mb-0' }, h('h4', { class: 'alert-heading' }, 'Lỗi hay nhầm'), h('ul', { class: 'mb-0', html: n.pitfalls.map(p => '<li>' + md(p) + '</li>').join('') })));
      }
      return box;
    });
    show(page('Chương ' + c.id + ': ' + c.title, 'Kiến thức',
      c.summary ? h('p', { class: 'text-secondary' }, c.summary) : null,
      h('div', { class: 'btn-list mb-3' },
        h('a', { class: 'btn btn-primary', href: '#/chapter/' + id }, (advCount(c) ? 'Làm phần cơ bản (' : 'Làm quiz chương này (') + (c.questions.length - advCount(c)) + ' câu)'),
        advCount(c) ? h('a', { class: 'btn btn-outline-primary', href: '#/chapter/' + id + '/adv' }, 'Phần nâng cao (' + advCount(c) + ' câu)') : null,
        h('a', { class: 'btn', href: '#/config/' + id, title: 'Chọn mức độ, loại câu, số câu, chế độ…' }, withIco('sliders-horizontal', 'Tuỳ chỉnh bộ lọc'))),
      h('div', { class: 'row g-3' }, h('div', { class: 'col-lg-3' }, toc), h('div', { class: 'col-lg-9' }, body))));
    U.highlight(app);
  }

  /* ---------- Đề cũ & Quiz ôn tập (luyện trọn vẹn từng bộ đề) ---------- */
  const examMinutes = list => Math.max(20, Math.round(list.length * 1.5));
  function startExam(list, mode, title, examSet) {
    start(list.slice(), mode, { title, examSet, timeLimit: mode === 'test' ? examMinutes(list) * 60000 : 0 });
  }
  function exportExam(list, title, back) {
    exportPayload = { questions: list.slice(), meta: { title, minutes: examMinutes(list) }, warnings: [], from: 'exams', back };
    location.hash = '#/export';
  }
  const examTabs = tab => h('nav', { class: 'tabs nav nav-tabs mb-3', 'aria-label': 'Cách luyện đề cũ' },
    [['sets', 'Theo bộ đề', '#/exams'], ['chapters', 'Theo chương', '#/exams/chapters']].map(([k, label, href]) =>
      h('a', { href, class: 'nav-link' + (k === tab ? ' active' : ''), 'aria-current': k === tab ? 'page' : null }, label)));

  /* Đề cũ theo chương: gom câu của mọi bộ đề; câu lặp giữa các đề (cùng dedupKey) chỉ giữ một bản */
  function examChaptersPage() {
    const cards = DATA.list().map(c => {
      const all = DATA.examQuestions().filter(q => q.chapter === c.id);
      if (!all.length) return null;
      const groups = new Map();
      all.forEach(q => { const k = q.dedupKey || q.id; groups.has(k) ? groups.get(k).push(q) : groups.set(k, [q]); });
      const qs = [...groups.values()].map(g => g[0]);
      // Đã làm bản nào của câu lặp cũng tính là đã làm; bản nào còn sai thì tính là sai
      const stats = [...groups.values()].map(g => g.map(q => Store.stat(q.id)).filter(Boolean)).filter(a => a.length);
      const p = { done: stats.length, total: qs.length, acc: stats.length ? pct(stats.filter(a => !a.some(s => s.wrong)).length, stats.length) : null };
      const title = 'Đề cũ · Chương ' + c.id + ': ' + c.title;
      return h('div', { class: 'col-sm-6 col-lg-4' }, h('div', { class: 'card h-100' }, h('div', { class: 'card-body d-flex flex-column gap-2' },
        chHead(c),
        h('h2', { class: 'card-title mb-auto' }, c.title),
        h('div', { class: 'text-secondary small' }, qs.length + ' câu khác nhau' + (all.length > qs.length ? ' (gộp từ ' + all.length + ' câu trong các đề)' : '')),
        chBar(c, p),
        h('div', { class: 'btn-list mt-2' },
          h('button', { type: 'button', class: 'btn btn-primary', 'aria-label': 'Luyện tập đề cũ chương ' + c.id, onclick: () => startExam(qs, 'practice', title, 'chapters') }, 'Luyện tập'),
          h('button', { type: 'button', class: 'btn', 'aria-label': 'Thi thử đề cũ chương ' + c.id, onclick: () => startExam(qs, 'test', title, 'chapters') }, 'Thi thử'),
          h('button', { type: 'button', class: 'btn', 'aria-label': 'Xuất đề cũ chương ' + c.id, onclick: () => exportExam(qs, title, '#/exams/chapters') }, 'Xuất đề')))));
    }).filter(Boolean);
    show(page('Đề cũ & Quiz ôn tập', 'Đề cũ', examTabs('chapters'),
      h('p', { class: 'text-secondary' }, 'Câu hỏi của ' + DATA.examList().length + ' bộ đề cũ, xếp lại theo 13 chương. Đề gốc không ghi chương; việc xếp chương do AI đối chiếu với nội dung slide, không phải phân loại chính thức của môn học.'),
      h('div', { class: 'row row-cards' }, cards)));
  }

  function examsPage() {
    const exams = DATA.examList();
    const cards = exams.map(ex => {
      const qs = ex.questions;
      const done = qs.filter(q => Store.stat(q.id)).length;
      const stats = qs.map(q => Store.stat(q.id)).filter(Boolean);
      const acc = stats.length ? pct(stats.filter(s => !s.wrong).length, stats.length) : null;
      const mismatches = qs.filter(q => q.answerMismatch).length;
      // Gom các phần con nếu bộ đề có nhiều section (vd Bộ 1 / Bộ 2, Đề 1 / Đề 2 / Đề 3)
      const sections = [];
      const seenSec = new Map();
      qs.forEach(q => {
        if (!q.section) return;
        if (!seenSec.has(q.section)) { const arr = []; seenSec.set(q.section, arr); sections.push([q.section, arr]); }
        seenSec.get(q.section).push(q);
      });

      const runExam = (list, mode, title) => startExam(list, mode, title, ex.id);
      const expExam = (list, title) => exportExam(list, title, '#/exams');

      const secBox = sections.length > 1 ? h('div', { class: 'mt-3 pt-2 border-top' },
        h('div', { class: 'text-secondary small fw-medium mb-2' }, 'Hoặc làm riêng từng đề con:'),
        h('div', { class: 'd-flex flex-column gap-2' }, sections.map(([secName, sqs]) =>
          h('div', { class: 'p-2 rounded bg-body-tertiary' },
            h('div', { class: 'small fw-medium mb-1' }, secName + ' (' + sqs.length + ' câu)'),
            h('div', { class: 'btn-list' },
              h('button', { type: 'button', class: 'btn btn-sm', onclick: () => runExam(sqs, 'practice', ex.title + ' · ' + secName) }, 'Luyện tập'),
              h('button', { type: 'button', class: 'btn btn-sm', onclick: () => runExam(sqs, 'test', ex.title + ' · ' + secName) }, 'Thi thử'),
              h('button', { type: 'button', class: 'btn btn-sm', onclick: () => expExam(sqs, ex.title + ' · ' + secName) }, 'Xuất đề')))))) : null;

      return h('div', { class: 'col-lg-6' }, h('div', { class: 'card' },
        h('div', { class: 'card-body d-flex flex-column' },
          h('div', { class: 'd-flex justify-content-between align-items-start gap-2 mb-1' },
            h('h3', { class: 'card-title mb-0' }, ex.title),
            h('span', { class: 'badge bg-purple-lt' }, qs.length + ' câu')),
          h('p', { class: 'text-secondary small mb-2' }, ex.description),
          mismatches ? h('div', { class: 'small text-warning-emphasis mb-2' }, withIco('warning', 'Đã sửa ' + mismatches + ' câu bị đánh dấu đáp án sai trong file gốc.')) : null,
          bar(pct(done, qs.length), 'Tiến độ ' + ex.title),
          h('div', { class: 'text-secondary small mt-1 mb-3' }, done + '/' + qs.length + ' câu đã làm' + (acc != null ? ' · đúng ' + acc + '%' : '')),
          h('div', { class: 'btn-list mt-auto' },
            h('button', { type: 'button', class: 'btn btn-primary', onclick: () => runExam(qs, 'practice', ex.title) }, 'Luyện trọn đề'),
            h('button', { type: 'button', class: 'btn', onclick: () => runExam(qs, 'test', ex.title) }, 'Thi thử trọn đề'),
            h('button', { type: 'button', class: 'btn', onclick: () => expExam(qs, ex.title) }, 'Xuất đề')),
          secBox)));
    });

    show(page('Đề cũ & Quiz ôn tập', 'Đề cũ', examTabs('sets'),
      card(h('div', { class: 'd-flex flex-wrap align-items-center justify-content-between gap-3' },
        h('div', null,
          h('h3', { class: 'mb-1' }, 'Kho đề cũ: ' + exams.length + ' bộ đề · ' + DATA.examQuestions().length + ' câu'),
          h('div', { class: 'text-secondary' }, 'Luyện trọn vẹn từng đề theo đúng thứ tự gốc, hoặc chuyển sang Bộ trộn đề để gộp với ' + DATA.designedQuestions().length + ' câu Luyện theo chương.')),
        h('div', { class: 'btn-list' },
          h('a', { class: 'btn btn-primary', href: '#/config' }, 'Mở bộ trộn đề'),
          h('button', { type: 'button', class: 'btn', onclick: () => start(DATA.designedQuestions().slice(), 'practice', { title: 'Luyện theo chương (cả 13 chương)' }) }, 'Luyện theo chương (cả 13 chương)')))),
      h('div', { class: 'row row-cards align-items-start' }, cards)));
  }

  /* ---------- Bộ trộn đề & Cấu hình quiz ---------- */
  function config(preChapter) {
    const allQs = DATA.allQuestions();
    const checks = (name, items, picked) => (name === 'ch' || name === 'ex')
      ? h('div', { class: 'row g-2' }, items.map(([v, label]) => h('div', { class: 'col-md-6' }, h('label', { class: 'form-check mb-0' },
        h('input', { class: 'form-check-input', type: 'checkbox', name, value: v, checked: picked.includes(String(v)) }), h('span', { class: 'form-check-label' }, label)))))
      : h('div', { class: 'form-selectgroup' }, items.map(([v, label]) => h('label', { class: 'form-selectgroup-item' },
        h('input', { class: 'form-selectgroup-input', type: 'checkbox', name, value: v, checked: picked.includes(String(v)) }), h('span', { class: 'form-selectgroup-label' }, label))));
    const pre = preChapter ? [String(preChapter)] : [];

    const group = (title, name, items, picked) => {
      const boxes = () => [...fs.querySelectorAll('input[name="' + name + '"]')];
      const clear = h('button', { type: 'button', class: 'btn btn-sm', title: 'Bỏ chọn tất cả: ' + title, onclick: () => { boxes().forEach(b => { b.checked = false; }); sync(); updateAvail(); } }, withIco('arrow-counter-clockwise', 'Bỏ chọn'));
      const sync = () => { clear.disabled = !boxes().some(b => b.checked); };
      const fs = h('div', { class: 'card mb-3', role: 'group', 'aria-label': title }, h('div', { class: 'card-header' }, h('h3', { class: 'card-title' }, title), h('div', { class: 'card-actions' }, clear)),
        h('div', { class: 'card-body' }, checks(name, items, picked)));
      fs.addEventListener('change', sync);
      queueMicrotask(sync);
      return fs;
    };

    const initBank = preChapter ? 'designed' : 'all';
    const bankItems = [
      ['all', 'Cả hai (luyện theo chương + đề cũ · ' + allQs.length + ')'],
      ['designed', 'Chỉ luyện theo chương (' + DATA.designedQuestions().length + ')'],
      ['exam', 'Chỉ đề cũ / quiz ôn tập (' + DATA.examQuestions().length + ')']
    ];
    const ratioSelect = h('select', { class: 'form-select', name: 'ratio' },
      h('option', { value: 'free' }, 'Trộn tự do theo kho lọc'),
      h('option', { value: '50-50' }, '50% luyện theo chương · 50% đề cũ'),
      h('option', { value: '70-30' }, '70% luyện theo chương · 30% đề cũ'),
      h('option', { value: '30-70' }, '30% luyện theo chương · 70% đề cũ'));
    const ratioWrap = h('label', { class: 'col-md-5 mt-3' }, h('span', { class: 'form-label' }, 'Tỉ lệ kết hợp nguồn'), ratioSelect);

    const tierSelect = h('select', { class: 'form-select', name: 'tier' },
      h('option', { value: 'all' }, 'Cơ bản và nâng cao'), h('option', { value: 'core' }, 'Chỉ cơ bản'), h('option', { value: 'adv' }, 'Chỉ nâng cao'));
    if (preChapter) tierSelect.value = 'core';
    const tierWrap = h('label', { class: 'col-md-5 mt-3' }, h('span', { class: 'form-label' }, 'Phần câu hỏi (luyện theo chương)'), tierSelect);

    const bankCard = h('div', { class: 'card mb-3' },
      h('div', { class: 'card-header' }, h('h3', { class: 'card-title' }, '1. Nguồn câu hỏi')),
      h('div', { class: 'card-body' },
        h('div', { class: 'form-selectgroup' }, bankItems.map(([v, label]) =>
          h('label', { class: 'form-selectgroup-item' },
            h('input', { class: 'form-selectgroup-input', type: 'radio', name: 'bank', value: v, checked: v === initBank }),
            h('span', { class: 'form-selectgroup-label' }, label)))),
        h('div', { class: 'row' }, tierWrap, ratioWrap)));

    const chGroup = group('2a. Chương (để trống = tất cả 13 chương)', 'ch',
      DATA.list().map(c => [c.id, c.id + '. ' + c.title + ' (' + c.questions.length + ')']), pre);
    const exGroup = group('2b. Bộ đề cũ (để trống = tất cả 5 bộ)', 'ex',
      DATA.examList().map(e => [e.id, e.title + ' (' + e.questions.length + ' câu)']), []);
    const tyGroup = group('4b. Lọc theo loại câu (tuỳ chọn)', 'ty', Object.entries(TYPES), []);

    // Phân phối mức độ 1..4 + Preset
    const defaultQuotas = preChapter ? { 1: 3, 2: 3, 3: 3, 4: 1 } : Engine.PRESETS.midterm.quotas;
    const qInputs = {};
    const availLabels = {};
    const totalBadge = h('span', { class: 'badge bg-primary-lt' }, 'Tổng: 0 câu');
    const minutesInput = h('input', { class: 'form-control', type: 'number', name: 'minutes', value: preChapter ? 0 : 60, min: 0, max: 240 });
    const titleInput = h('input', { class: 'form-control', type: 'text', name: 'title', placeholder: 'vd: Đề ôn tập giữa kỳ IT3323', value: preChapter ? 'Quiz Chương ' + preChapter : 'Đề trộn IT3323' });

    const presetBtns = Object.values(Engine.PRESETS).map(pr =>
      h('button', { type: 'button', class: 'btn btn-sm', onclick: () => {
        [1, 2, 3, 4].forEach(lv => { qInputs[lv].value = pr.quotas[lv]; });
        minutesInput.value = pr.minutes;
        titleInput.value = pr.label;
        updateAvail();
      } }, pr.label));

    const levelCols = [1, 2, 3, 4].map(lv => {
      qInputs[lv] = h('input', { class: 'form-control', type: 'number', name: 'q' + lv, value: defaultQuotas[lv], min: 0, max: 200 });
      availLabels[lv] = h('div', { class: 'form-hint' }, 'Khả dụng: …');
      return h('div', { class: 'col-6 col-md-3' },
        h('label', { class: 'w-100' },
          h('span', { class: 'form-label' }, 'Mức ' + lv + ' · ' + LEVELS[lv]),
          qInputs[lv], availLabels[lv]));
    });

    const distCard = h('div', { class: 'card mb-3' },
      h('div', { class: 'card-header' }, h('h3', { class: 'card-title' }, '3. Số câu & Phân phối mức độ'), h('div', { class: 'card-actions' }, totalBadge)),
      h('div', { class: 'card-body' },
        h('div', { class: 'mb-3' },
          h('div', { class: 'form-label' }, 'Mẫu đề chuẩn (chọn nhanh):'),
          h('div', { class: 'btn-list' }, presetBtns)),
        h('div', { class: 'row g-3' }, levelCols)));

    const optsCard = h('div', { class: 'card mb-3' },
      h('div', { class: 'card-header' }, h('h3', { class: 'card-title' }, '4a. Tuỳ chọn trộn & chế độ')),
      h('div', { class: 'card-body' },
        h('div', { class: 'row g-3' },
          h('label', { class: 'col-md-4' }, h('span', { class: 'form-label' }, 'Tên đề / phiên làm'), titleInput),
          h('label', { class: 'col-md-2' }, h('span', { class: 'form-label' }, 'Thời gian (phút)'), minutesInput),
          h('label', { class: 'col-md-3' }, h('span', { class: 'form-label' }, 'Lọc trạng thái'), h('select', { class: 'form-select', name: 'only' },
            h('option', { value: 'all' }, 'Tất cả câu'), h('option', { value: 'new' }, 'Chỉ câu chưa làm'), h('option', { value: 'wrong' }, 'Chỉ câu đã làm sai'), h('option', { value: 'marked' }, 'Chỉ câu đã đánh dấu'))),
          h('label', { class: 'col-md-3' }, h('span', { class: 'form-label' }, 'Chế độ làm bài'), h('select', { class: 'form-select', name: 'mode' },
            h('option', { value: 'practice' }, 'Luyện tập (đáp án ngay)'), h('option', { value: 'test' }, 'Kiểm tra (chấm cuối bài)')))),
        h('div', { class: 'd-flex flex-wrap gap-4 mt-3' },
          h('label', { class: 'form-check form-switch mb-0' }, h('input', { class: 'form-check-input', type: 'checkbox', name: 'dedup', checked: true }), h('span', { class: 'form-check-label' }, 'Khử câu trùng giữa các đề cũ')),
          h('label', { class: 'form-check form-switch mb-0' }, h('input', { class: 'form-check-input', type: 'checkbox', name: 'weights', checked: !preChapter }), h('span', { class: 'form-check-label' }, 'Ưu tiên trọng số chương (55/30/15)')),
          h('label', { class: 'form-check form-switch mb-0' }, h('input', { class: 'form-check-input', type: 'checkbox', name: 'sort', checked: true }), h('span', { class: 'form-check-label' }, 'Xếp từ dễ → khó')))));

    const warnBox = h('div', { class: 'alert alert-warning mb-3', hidden: true });

    function readForm() {
      const fd = new FormData(form);
      const bank = fd.get('bank') || 'all';
      const ratioVal = fd.get('ratio') || 'free';
      let bankRatio = null;
      if (bank === 'all' && ratioVal !== 'free') {
        const [d, e] = ratioVal.split('-').map(Number);
        bankRatio = { designed: d, exam: e };
      }
      return {
        bank, bankRatio,
        tier: fd.get('tier') || 'all',
        chapters: fd.getAll('ch').map(Number),
        examSets: fd.getAll('ex'),
        types: fd.getAll('ty'),
        only: fd.get('only') || 'all',
        mode: fd.get('mode') || 'practice',
        minutes: Math.max(0, Number(fd.get('minutes')) || 0),
        title: (fd.get('title') || '').trim() || 'Đề trộn IT3323',
        deduplicate: fd.get('dedup') === 'on',
        useChapterWeights: fd.get('weights') === 'on',
        sortByLevel: fd.get('sort') === 'on',
        quotas: {
          1: Math.max(0, Number(fd.get('q1')) || 0),
          2: Math.max(0, Number(fd.get('q2')) || 0),
          3: Math.max(0, Number(fd.get('q3')) || 0),
          4: Math.max(0, Number(fd.get('q4')) || 0)
        }
      };
    }

    function updateAvail() {
      const o = readForm();
      exGroup.hidden = o.bank === 'designed';
      ratioWrap.hidden = o.bank !== 'all';
      const pool = Engine.filterPool(o, allQs);
      const cnt = { 1: 0, 2: 0, 3: 0, 4: 0 };
      pool.forEach(q => { if (cnt[q.level] != null) cnt[q.level]++; });
      let tot = 0;
      const warns = [];
      [1, 2, 3, 4].forEach(lv => {
        const w = o.quotas[lv];
        tot += w;
        availLabels[lv].textContent = 'Khả dụng: ' + cnt[lv] + ' câu';
        availLabels[lv].className = 'form-hint' + (w > cnt[lv] ? ' text-warning fw-medium' : '');
        if (w > cnt[lv]) warns.push('Mức ' + lv + ' yêu cầu ' + w + ' nhưng kho hiện chỉ có ' + cnt[lv] + ' (sẽ tự bù từ mức liền kề).');
      });
      totalBadge.textContent = 'Tổng yêu cầu: ' + tot + ' câu · Kho lọc: ' + pool.length + ' câu';
      warnBox.hidden = !warns.length;
      if (warns.length) warnBox.replaceChildren(h('div', null, withIco('warning', warns.join(' '))));
    }

    function runMix(action) {
      const o = readForm();
      const tot = o.quotas[1] + o.quotas[2] + o.quotas[3] + o.quotas[4];
      if (!tot) { alert('Vui lòng nhập ít nhất 1 câu ở một mức độ.'); return; }
      const res = Engine.mix(o, allQs);
      if (!res.questions.length) {
        return show(page('Không có câu hỏi phù hợp', 'Trộn đề', emptyBox('Thử bỏ bớt bộ lọc hoặc chọn nguồn khác.'), h('a', { class: 'btn', href: '#/config' }, 'Quay lại')));
      }
      if (action === 'export') {
        exportPayload = { questions: res.questions, meta: { title: o.title, minutes: o.minutes }, warnings: res.warnings, from: 'config' };
        location.hash = '#/export';
        return;
      }
      if (res.warnings.length && !confirm(res.warnings.join('\n') + '\n\nVẫn bắt đầu làm ' + res.questions.length + ' câu?')) return;
      start(res.questions, o.mode, { title: o.title, timeLimit: o.mode === 'test' && o.minutes ? o.minutes * 60000 : 0 });
    }

    const actionBar = () => h('div', { class: 'btn-list mb-3' },
      h('button', { class: 'btn btn-primary', type: 'submit' }, withIco('play', 'Bắt đầu làm bài')),
      h('button', { class: 'btn btn-outline-primary', type: 'button', onclick: () => runMix('export') }, withIco('printer', 'Xem trước & Xuất đề')));

    const advWrap = h('details', { class: 'mb-3', open: !!preChapter },
      h('summary', { class: 'btn mb-2' }, withIco('sliders-horizontal', 'Bộ lọc nâng cao (chọn chương, bộ đề cũ, loại câu)')),
      chGroup, exGroup, tyGroup);

    const form = h('form', null,
      bankCard, distCard, warnBox, actionBar(), optsCard, advWrap, actionBar());

    form.addEventListener('change', updateAvail);
    form.addEventListener('input', updateAvail);
    form.addEventListener('submit', e => { e.preventDefault(); runMix('start'); });
    queueMicrotask(updateAvail);

    if (preChapter && DATA.chapters[preChapter]) {
      const back = h('div', { class: 'btn-list mb-3' },
        h('a', { class: 'btn', href: '#/notes/' + preChapter }, withIco('arrow-left', 'Về bài học')));
      return show(page('Tuỳ chỉnh quiz · Chương ' + preChapter,
        h('span', null, h('a', { href: '#/notes/' + preChapter }, 'Chương ' + preChapter), ' / Tuỳ chỉnh quiz'), back, form));
    }
    show(page('Bộ trộn & Xuất đề thi', 'Trộn đề', resumeCard(), form));
  }

  /* ---------- Xem trước & Xuất đề (In/PDF, Markdown, JSON) ---------- */
  function exportPage() {
    if (!exportPayload || !exportPayload.questions.length) return config();
    const { questions, meta, warnings } = exportPayload;
    let withAnswers = false;
    const sheetHolder = h('div');
    const btnBlank = h('button', { type: 'button', class: 'btn' }, 'Bản đề thi');
    const btnKey = h('button', { type: 'button', class: 'btn' }, 'Bản đáp án');

    function paint() {
      btnBlank.className = 'btn' + (!withAnswers ? ' btn-primary' : '');
      btnKey.className = 'btn' + (withAnswers ? ' btn-primary' : '');
      sheetHolder.replaceChildren(Exporter.buildPrintSheet(questions, meta, withAnswers));
      U.highlight(sheetHolder);
    }
    btnBlank.onclick = () => { if (withAnswers) { withAnswers = false; paint(); } };
    btnKey.onclick = () => { if (!withAnswers) { withAnswers = true; paint(); } };
    const slug = (meta.title || 'de-it3323').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'de-it3323';
    const backHref = exportPayload.from === 'exams' ? exportPayload.back || '#/exams' : '#/config';
    const backLabel = exportPayload.from === 'exams' ? 'Về Đề cũ' : 'Trộn đề khác';

    const toolbar = h('div', { class: 'card mb-3 d-print-none' }, h('div', { class: 'card-body' },
      warnings && warnings.length ? h('div', { class: 'alert alert-warning mb-3' }, warnings.join(' ')) : null,
      h('div', { class: 'd-flex flex-wrap align-items-center justify-content-between gap-2' },
        h('div', { class: 'btn-group', role: 'group', 'aria-label': 'Chế độ xem' }, btnBlank, btnKey),
        h('div', { class: 'btn-list' },
          h('button', { type: 'button', class: 'btn btn-primary', onclick: () => window.print() }, withIco('printer', 'In / PDF')),
          h('button', { type: 'button', class: 'btn', onclick: () => Exporter.download(slug + (withAnswers ? '-dap-an' : '-de-thi') + '.md', Exporter.toMarkdown(questions, meta, withAnswers), 'text/markdown;charset=utf-8') }, withIco('download-simple', '.MD')),
          h('button', { type: 'button', class: 'btn', onclick: () => Exporter.download(slug + '.json', Exporter.toJSON(questions, meta), 'application/json;charset=utf-8') }, withIco('download-simple', '.JSON')),
          h('button', { type: 'button', class: 'btn btn-success', onclick: () => start(questions.slice(), 'test', { title: meta.title, timeLimit: (meta.minutes || 0) * 60000 }) }, withIco('play', 'Làm ngay')),
          h('a', { class: 'btn', href: backHref }, withIco('arrow-left', backLabel))))));

    show(page('Xem trước & Xuất đề', 'Xuất đề', toolbar, sheetHolder));
    paint();
  }

  function quick(kind) {
    const all = DATA.allQuestions();
    if (kind === 'wrong') return void location.replace('#/stats/wrong');
    if (kind === 'marked') return start(Engine.select({ only: 'marked', count: 0 }, all), 'practice', { title: 'Ôn câu đánh dấu' });
    if (kind === 'new') return start(Engine.select({ only: 'new', count: 20 }, all), 'practice', { title: '20 câu chưa làm' });
    const res = Engine.mix({ bank: 'all', quotas: Engine.PRESETS.final40.quotas, deduplicate: true, useChapterWeights: true, sortByLevel: true }, all);
    start(res.questions, 'test', { title: 'Thi thử chuẩn (40 câu)', timeLimit: 90 * 60000, isMock: true });
  }

  /* Vào thẳng quiz của một chương, chế độ luyện tập: phần cơ bản (mặc định) hoặc phần nâng cao */
  function chapterQuiz(id, tier) {
    start(Engine.select({ bank: 'designed', tier: tier === 'adv' ? 'adv' : 'core', chapters: [id], count: 0 }, DATA.allQuestions()), 'practice', tier === 'adv' ? { chapter: id, title: 'Nâng cao' } : { chapter: id });
  }

  // Breadcrumb + thanh lối tắt cho quiz mở từ một chương
  function chapterCrumb(s, last) {
    return h('span', null, h('a', { href: '#/notes/' + s.chapter }, 'Chương ' + s.chapter), ' / ' + last);
  }
  function chapterBar(s) {
    return h('div', { class: 'btn-list mb-3' },
      h('a', { class: 'btn', href: '#/notes/' + s.chapter }, withIco('arrow-left', 'Về bài học')),
      h('a', { class: 'btn', href: '#/config/' + s.chapter }, withIco('sliders-horizontal', 'Tuỳ chỉnh bộ lọc')));
  }

  /* ---------- bài làm dở ---------- */
  const quizTitle = s => {
    const t = s.title || (s.mode === 'practice' ? 'Luyện tập' : 'Kiểm tra');
    return s.chapter ? 'Chương ' + s.chapter + ': ' + t : t;
  };
  function resumeCard() {
    const drafts = Store.drafts();
    if (!drafts.length) return null;
    return h('div', { class: 'card mb-3' },
      h('div', { class: 'card-header' }, h('h3', { class: 'card-title' }, 'Bài đang làm dở (' + drafts.length + ')')),
      h('div', { class: 'list-group list-group-flush' }, drafts.map(draftRow)));
  }
  function draftRow(snap) {
    const name = quizTitle(snap), total = snap.ids.length;
    const done = snap.answered != null ? snap.answered : Object.keys(snap.responses || {}).length;
    const drop = () => { Store.removeDraft(snap.id); if (session && session.id === snap.id) session = null; route(); };
    return h('div', { class: 'list-group-item d-flex flex-wrap gap-3 align-items-center justify-content-between' },
      h('div', null, h('b', null, name),
        h('div', { class: 'text-secondary' },
          (snap.mode === 'practice' ? 'Luyện tập' : 'Kiểm tra') + ' · đã trả lời ' + done + '/' + total +
          ' · đang ở câu ' + (snap.idx + 1) + ' · ' + fmtTime(snap.elapsed || 0) + ' · lưu lúc ' + new Date(snap.savedAt).toLocaleString('vi-VN'))),
      h('div', { class: 'btn-list' },
        h('button', { type: 'button', class: 'btn btn-primary', 'aria-label': 'Tiếp tục ' + name, onclick: () => {
          const s = Engine.Session.restore(snap, DATA.allQuestions());
          if (!s) return drop();
          session = s; location.hash = '#/quiz'; if (location.hash === '#/quiz') route();
        } }, 'Tiếp tục'),
        h('button', { type: 'button', class: 'btn', 'aria-label': 'Bỏ bài ' + name, onclick: () => { if (confirm('Bỏ bài đang làm dở "' + name + '"?')) drop(); } }, 'Bỏ bài này')));
  }

  function start(questions, mode, meta) {
    if (!questions.length) {
      return show(page('Không có câu hỏi phù hợp', 'Làm quiz', emptyBox('Thử bỏ bớt bộ lọc hoặc chọn nguồn khác.'), h('a', { class: 'btn', href: '#/config' }, 'Quay lại')));
    }
    session = new Engine.Session(questions, mode, meta);
    if (location.hash === '#/quiz') route(); else location.hash = '#/quiz';
  }

  /* ---------- Làm bài ---------- */
  function quiz() {
    if (!session) return config();
    const s = session;
    let ctrl = null;
    const holder = h('div');
    const nav = h('div', { class: 'qnav' });
    const progress = h('div', { class: 'mb-3' });
    const actions = h('div', { class: 'btn-list' });
    const timer = h('span', { class: 'text-secondary' });
    const updateTimer = () => {
      const elapsed = Date.now() - s.start;
      if (s.timeLimit > 0) {
        const left = Math.max(0, s.timeLimit - elapsed);
        timer.replaceChildren(...withIco('timer', 'Còn ' + fmtTime(left)));
        timer.className = left < 300000 ? 'text-danger fw-bold' : 'text-secondary';
        if (left === 0 && !s.end) { s.summary = s.finish(); location.hash = '#/result'; }
      } else {
        timer.replaceChildren(...withIco('timer', fmtTime(elapsed)));
      }
    };
    updateTimer();
    const tick = setInterval(updateTimer, 1000);

    function paintNav() {
      nav.replaceChildren(...s.questions.map((q, i) => {
        const r = s.results[i];
        const cls = [i === s.idx ? 'cur' : '', r ? (r.correct ? 'ok' : 'bad') : (s.answered(i) ? 'done' : '')].join(' ');
        return h('button', { type: 'button', class: 'btn btn-sm ' + cls, 'aria-label': 'Câu ' + (i + 1), onclick: () => go(i) }, String(i + 1));
      }));
      const ansCount = s.questions.filter((_, i) => s.answered(i)).length;
      const doneCount = s.mode === 'practice' ? Object.keys(s.results).length : ansCount;
      const progLabel = s.mode === 'practice'
        ? doneCount + '/' + s.questions.length + ' câu đã chấm'
        : ansCount + '/' + s.questions.length + ' câu đã trả lời';
      progress.replaceChildren(
        h('div', { class: 'd-flex justify-content-between small text-secondary mb-1' }, h('span', null, progLabel), h('span', null, pct(doneCount, s.questions.length) + '%')),
        bar(pct(doneCount, s.questions.length), progLabel));
    }
    function paintActions() {
      const last = s.idx === s.questions.length - 1;
      const graded = !!s.results[s.idx];
      const q = s.questions[s.idx];
      actions.replaceChildren(...[
        h('button', { type: 'button', class: 'btn', disabled: s.idx === 0, onclick: () => go(s.idx - 1) }, withIco('arrow-left', 'Trước')),
        s.mode === 'practice' && !graded
          ? h('button', { type: 'button', class: 'btn btn-primary', disabled: !s.answered(s.idx), onclick: check }, 'Kiểm tra (Enter)') : null,
        h('button', { type: 'button', class: 'btn', onclick: () => { Store.toggleBookmark(q.id); paintActions(); } }, starLabel(Store.isBookmarked(q.id), 'Đã đánh dấu', 'Đánh dấu (B)')),
        last
          ? h('button', { type: 'button', class: 'btn btn-primary', onclick: finish }, 'Nộp bài')
          : h('button', { type: 'button', class: s.mode === 'practice' && graded ? 'btn btn-primary' : 'btn', onclick: () => go(s.idx + 1) }, ['Câu tiếp ', ico('arrow-right')])
      ].filter(Boolean));
    }
    const persist = () => { // chỉ lưu khi đã trả lời ít nhất một câu
      if (s.end) return;
      if (s.answeredCount()) Store.saveDraft(s.snapshot()); else Store.removeDraft(s.id);
    };
    function go(i) {
      s.idx = i;
      const q = s.questions[i];
      ctrl = R.build(q, { resp: s.responses[i], onChange() {
        const v = ctrl.get(); if (v == null) delete s.responses[i]; else s.responses[i] = v;
        paintNav(); paintActions(); persist();
      } });
      holder.replaceChildren(h('div', { class: 'text-secondary mb-2' }, 'Câu ' + (i + 1) + '/' + s.questions.length), ctrl.el);
      if (s.results[i]) ctrl.reveal(s.results[i]);
      paintNav(); paintActions(); persist();
    }
    function check() {
      if (!s.answered(s.idx) || s.results[s.idx]) return;
      ctrl.reveal(s.submit(s.idx)); paintNav(); paintActions(); persist();
    }
    function finish() {
      const unanswered = s.questions.filter((_, i) => !s.answered(i)).length;
      if (unanswered && !confirm('Còn ' + unanswered + ' câu chưa trả lời. Vẫn nộp bài?')) return;
      s.summary = s.finish();
      location.hash = '#/result';
    }
    function onKey(e) {
      if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) && e.target.type !== 'radio' && e.target.type !== 'checkbox') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^[1-9]$/.test(e.key)) { ctrl.press(+e.key - 1); }
      else if (e.key === 'Enter') {
        if (e.target.tagName === 'BUTTON') return;
        e.preventDefault();
        if (s.mode === 'practice' && !s.results[s.idx]) check();
        else if (s.idx < s.questions.length - 1) go(s.idx + 1);
      }
      else if (e.key === 'b' || e.key === 'B') { Store.toggleBookmark(s.questions[s.idx].id); paintActions(); }
    }
    document.addEventListener('keydown', onKey);
    const examBar = s.examSet ? h('div', { class: 'btn-list mb-3' }, h('a', { class: 'btn', href: s.examSet === 'chapters' ? '#/exams/chapters' : '#/exams' }, withIco('arrow-left', 'Về danh sách đề cũ'))) : null;
    const quizCrumb = s.chapter ? chapterCrumb(s, 'Quiz')
      : s.examSet ? h('span', null, h('a', { href: '#/exams' }, 'Đề cũ'), ' / Làm bài')
      : s.isMock ? 'Thi thử' : 'Trộn đề';
    show(page(quizTitle(s),
      quizCrumb,
      s.chapter ? chapterBar(s) : examBar,
      h('div', { class: 'row g-3' },
        h('div', { class: 'col-lg-8' }, h('div', { class: 'card' }, h('div', { class: 'card-body' }, holder), h('div', { class: 'card-footer' }, actions))),
        h('div', { class: 'col-lg-4' }, h('div', { class: 'card quiz-side' },
          h('div', { class: 'card-header' }, h('h3', { class: 'card-title' }, 'Danh sách câu'), h('div', { class: 'card-actions' }, timer)),
          h('div', { class: 'card-body' }, progress, nav),
          h('div', { class: 'card-footer' },
            h('button', { type: 'button', class: 'btn btn-primary w-100', onclick: finish }, 'Nộp bài')))))));
    teardown = () => { clearInterval(tick); document.removeEventListener('keydown', onKey); };
    go(Math.min(s.idx, s.questions.length - 1));
  }

  /* ---------- Kết quả ---------- */
  function result() {
    if (!session || !session.summary) return home();
    renderResult(session, null);
  }

  /* Dùng chung cho kết quả vừa nộp và xem lại từ lịch sử (hist = bản ghi lịch sử). */
  function renderResult(s, hist) {
    const sum = s.summary;
    const wrongQs = s.questions.filter((_, i) => !s.results[i].correct); // chỉ câu sai của chính bài này
    const rows = (obj, label) => Object.keys(obj).sort().map(k =>
      h('tr', null, h('td', null, label(k)), h('td', null, obj[k].s.toFixed(1) + ' / ' + obj[k].n), h('td', null, pct(obj[k].s, obj[k].n) + '%')));
    const review = s.questions.map((q, i) => {
      const c = R.build(q, { resp: s.responses[i] });
      c.reveal(s.results[i]);
      return h('details', { class: 'card mb-2' },
        h('summary', { class: 'card-header' }, s.results[i].correct ? ico('check', 'Đúng') : ico('x', 'Sai'), ' Câu ' + (i + 1) + ' · ' + TYPES[q.type] + ' · ' + LEVELS[q.level]),
        h('div', { class: 'card-body' }, c.el));
    });
    const crumb = hist ? h('span', null, h('a', { href: '#/stats/history' }, 'Lịch sử'), ' / Xem lại') : (s.chapter ? chapterCrumb(s, 'Kết quả') : 'Làm quiz');
    show(page(hist ? 'Xem lại bài đã làm' : 'Kết quả', crumb,
      card(
        h('div', { class: 'display-6 fw-bold mb-1' }, sum.score.toFixed(1) + ' / ' + sum.total + ' (' + pct(sum.score, sum.total) + '%)'),
        h('div', { class: 'text-secondary' }, (hist ? new Date(hist.at).toLocaleString('vi-VN') + ' · ' : '') + 'Thời gian: ' + fmtTime(s.end - s.start) + ' · ' + (s.mode === 'practice' ? 'Luyện tập' : 'Kiểm tra'))),
      hist ? h('div', { class: 'btn-list mb-3' },
        h('a', { class: 'btn btn-primary', href: '#/stats/history' }, withIco('arrow-left', 'Về lịch sử')),
        h('a', { class: 'btn', href: '#/stats/wrong' }, 'Ôn câu sai')) :
      h('div', { class: 'btn-list mb-3' },
        s.chapter ? h('a', { class: 'btn btn-primary', href: '#/chapter/' + s.chapter }, 'Làm lại chương ' + s.chapter) : null,
        h('a', { class: s.chapter ? 'btn' : 'btn btn-primary', href: s.chapter ? '#/config/' + s.chapter : '#/config' }, s.chapter ? 'Tuỳ chỉnh bộ lọc' : 'Làm bài khác'),
        wrongQs.length ? h('button', { type: 'button', class: 'btn', onclick: () => { start(U.shuffle(wrongQs.slice()), 'practice'); session.chapter = s.chapter; } }, 'Làm lại ' + wrongQs.length + ' câu sai') : null,
        h('a', { class: 'btn', href: '#/' }, 'Trang chủ')),
      h('div', { class: 'row row-cards' },
        h('div', { class: 'col-md-6' }, tableCard(null, ['Mức độ', 'Điểm', '%'], rows(sum.byLevel, k => LEVELS[k]))),
        h('div', { class: 'col-md-6' }, tableCard(null, ['Chương', 'Điểm', '%'], rows(sum.byChapter, k => 'Ch. ' + k)))),
      h('h2', { class: 'mt-3' }, 'Xem lại từng câu'), ...review));
  }

  /* ---------- Thống kê (tab: Tổng quan / Câu sai / Đã đánh dấu / Lịch sử) ---------- */
  function stats(arg) {
    const [tab0, qstr] = (arg || '').split('?');
    if (tab0 === 'history' && qstr) { const at = new URLSearchParams(qstr).get('at'); if (at) return historyReview(at); }
    const tab = ['wrong', 'marked', 'history'].includes(tab0) ? tab0 : 'overview';
    const nWrong = Store.wrongIds().length, nMarked = Store.bookmarkIds().length;
    const tabs = [['overview', 'Tổng quan', ''], ['wrong', 'Câu sai (' + nWrong + ')', 'wrong'], ['marked', 'Đã đánh dấu (' + nMarked + ')', 'marked'], ['history', 'Lịch sử', 'history']];
    const tabBar = h('nav', { class: 'tabs nav nav-tabs mb-3', 'aria-label': 'Mục thống kê' }, tabs.map(([k, label, seg]) =>
      h('a', { href: '#/stats' + (seg ? '/' + seg : ''), class: 'nav-link' + (k === tab ? ' active' : ''), 'aria-current': k === tab ? 'page' : null }, label)));
    const body = tab === 'wrong' ? reviewTab('wrong', qstr) : tab === 'marked' ? reviewTab('marked', qstr)
      : tab === 'history' ? historyTab() : overviewTab();
    show(page('Thống kê', 'Thống kê', tabBar, body));
  }

  function overviewTab() {
    const all = DATA.allQuestions();
    const agg = () => ({ total: 0, done: 0, n: 0, ok: 0, wrong: 0 });
    const add = (m, k, q) => {
      const a = m[k] || (m[k] = agg()), st = Store.stat(q.id);
      a.total++;
      if (st) { a.done++; a.n += st.n; a.ok += st.ok; if (st.wrong) a.wrong++; }
    };
    const tot = agg(), byBank = {}, byCh = {}, byLv = {}, byTy = {};
    all.forEach(q => { add({ t: tot }, 't', q); add(byBank, q.bank || 'designed', q); add(byCh, q.chapter, q); add(byLv, q.level, q); add(byTy, q.type, q); });
    const bankLabel = { designed: 'Luyện theo chương (13 chương)', exam: 'Đề cũ & Quiz ôn tập (5 bộ)' };
    const acc = a => a.n ? pct(a.ok, a.n) + '%' : '–';
    const table = (title, keys, label, m, param) => tableCard(title, ['', 'Đã làm', 'Tiến độ', 'Tỉ lệ đúng', 'Đang sai'],
      keys.map(k => { const a = m[k] || agg(); return h('tr', null,
        h('td', null, label(k)), h('td', null, a.done + '/' + a.total), h('td', { class: 'w-25' }, bar(pct(a.done, a.total))), h('td', null, acc(a)),
        h('td', null, a.wrong ? (param ? h('a', { class: 'text-danger fw-bold', href: '#/stats/wrong?' + param + '=' + k, title: 'Xem và làm lại các câu sai này' }, a.wrong) : h('span', { class: 'text-danger fw-bold' }, String(a.wrong))) : '0')); }));
    const col = x => h('div', { class: 'col-6 col-lg-3' }, x);
    return h('div', null,
      h('div', { class: 'row row-deck row-cards mb-3' },
        col(statCard('check', tot.done + '/' + tot.total, 'Câu đã làm (' + pct(tot.done, tot.total) + '%)')),
        col(statCard('target', tot.n ? pct(tot.ok, tot.n) + '%' : '–', 'Tỉ lệ đúng ' + tot.n + ' lượt làm')),
        col(statCard('arrow-counter-clockwise', String(tot.wrong), 'Câu đang sai')),
        col(statCard('list-checks', String(tot.total - tot.done), 'Câu chưa làm'))),
      h('div', { class: 'btn-list mb-3' },
        h('a', { class: 'btn', href: '#/stats/wrong' }, 'Ôn câu sai (' + tot.wrong + ')'),
        h('a', { class: 'btn', href: '#/quick/new' }, 'Làm 20 câu chưa làm')),
      table('Theo nguồn', ['designed', 'exam'], k => bankLabel[k], byBank, null),
      table('Theo chương (gồm cả đề cũ gắn chương)', DATA.list().map(c => c.id), k => k + '. ' + chTitle(k), byCh, 'ch'),
      table('Theo mức độ', Object.keys(LEVELS).map(Number), k => LEVELS[k], byLv, 'lv'),
      table('Theo loại câu', Object.keys(TYPES), k => TYPES[k], byTy, 'ty'));
  }

  /* Dựng lại bài đã làm từ lịch sử: chấm lại từ đáp án đã lưu (không ghi vào tiến độ). */
  function historyReview(at) {
    const x = Store.history().find(e => String(e.at) === at);
    if (!x || !x.ids) return stats('history');
    const byId = {}; DATA.allQuestions().forEach(q => { byId[q.id] = q; });
    const s = { questions: [], responses: {}, results: {}, mode: x.mode, start: 0, end: x.ms, chapter: null,
      summary: { total: x.total, score: x.score, byLevel: x.byLevel, byChapter: x.byChapter } };
    x.ids.forEach((id, old) => {
      const q = byId[id]; if (!q) return;
      const n = s.questions.push(q) - 1, resp = (x.responses || {})[old];
      if (resp != null) s.responses[n] = resp;
      s.results[n] = Engine.grade(q, resp);
    });
    if (!s.questions.length) return stats('history');
    renderResult(s, x);
  }

  function historyTab() {
    const hist = Store.history();
    return h('div', null,
      hist.length ? tableCard(null, ['Thời điểm', 'Chế độ', 'Điểm', 'Thời gian', ''], hist.slice(0, 30).map(x => h('tr', null,
          h('td', null, new Date(x.at).toLocaleString('vi-VN')), h('td', null, x.mode === 'practice' ? 'Luyện tập' : 'Kiểm tra'),
          h('td', null, x.score.toFixed(1) + '/' + x.total + ' (' + pct(x.score, x.total) + '%)'), h('td', null, fmtTime(x.ms)),
          h('td', null, x.ids ? h('a', { href: '#/stats/history?at=' + x.at }, 'Xem lại') : h('span', { class: 'text-secondary', title: 'Bài này làm trước khi có tính năng xem lại' }, '–')))))
        : emptyBox('Chưa có lần làm bài nào.'),
      h('button', { type: 'button', class: 'btn btn-outline-danger', onclick: () => { if (confirm('Xoá toàn bộ tiến độ?')) { Store.reset(); stats('history'); } } }, 'Xoá tiến độ'));
  }

  /* Tab xem lại câu sai / câu đã đánh dấu: lọc theo chương, mức độ, loại; nội dung từng câu dựng khi mở. */
  function reviewTab(kind, qstr) {
    const isWrong = kind === 'wrong';
    const f = Object.assign({ ch: '', lv: '', ty: '', sort: 'order' }, Object.fromEntries(new URLSearchParams(qstr || '')));
    const PAGE = 30;
    const pool = () => {
      const ids = new Set(isWrong ? Store.wrongIds() : Store.bookmarkIds());
      const miss = q => { const st = Store.stat(q.id); return st ? st.n - st.ok : 0; };
      let qs = DATA.allQuestions().filter(q => ids.has(q.id) &&
        (!f.ch || String(q.chapter) === f.ch) && (!f.lv || String(q.level) === f.lv) && (!f.ty || q.type === f.ty));
      if (isWrong && f.sort === 'most') qs = qs.map((q, i) => [q, i]).sort((x, y) => miss(y[0]) - miss(x[0]) || x[1] - y[1]).map(x => x[0]);
      return qs;
    };
    const sel = (key, label, opts) => h('label', { class: 'col-sm-6 col-lg-3' }, h('span', { class: 'form-label' }, label), h('select', { class: 'form-select', onchange: e => { f[key] = e.target.value; sync(); render(); } },
      opts.map(([v, t]) => h('option', Object.assign({ value: v }, String(v) === String(f[key]) ? { selected: true } : {}), t))));
    const filters = h('div', { class: 'row g-3 mb-3' },
      sel('ch', 'Chương', [['', 'Tất cả']].concat(DATA.list().map(c => [String(c.id), c.id + '. ' + c.title]))),
      sel('lv', 'Mức độ', [['', 'Tất cả']].concat(Object.entries(LEVELS))),
      sel('ty', 'Loại câu', [['', 'Tất cả']].concat(Object.entries(TYPES))),
      isWrong ? sel('sort', 'Sắp xếp', [['order', 'Theo thứ tự bài'], ['most', 'Sai nhiều nhất']]) : null);
    const out = h('div');
    const query = () => {
      const p = new URLSearchParams();
      ['ch', 'lv', 'ty'].forEach(k => { if (f[k]) p.set(k, f[k]); });
      if (isWrong && f.sort !== 'order') p.set('sort', f.sort);
      return p.toString() ? '?' + p : '';
    };
    const sync = () => history.replaceState(null, '', '#/stats/' + kind + query());
    function item(q) {
      const st = Store.stat(q.id);
      const body = h('div', { class: 'card-body' });
      const det = h('details', { class: 'card mb-2' },
        h('summary', { class: 'card-header' }, 'Ch. ' + q.chapter + ' · ' + TYPES[q.type] + ' · ' + LEVELS[q.level] +
          (isWrong && st ? ' · sai ' + (st.n - st.ok) + '/' + st.n + ' lượt' : '') + ' — ' +
          String(q.stem || q.id).replace(/[`*#]/g, '').split('\n')[0].slice(0, 90)), body);
      det.addEventListener('toggle', () => {
        if (!det.open || body.firstChild) return;
        const c = R.build(q, {});
        c.reveal(Engine.grade(q, undefined));
        c.el.querySelectorAll('.fb').forEach(fb => { fb.className = 'fb alert alert-info'; const t = fb.querySelector('h4'); if (t) t.textContent = 'Đáp án và giải thích'; });
        const mark = h('button', { type: 'button', class: 'btn' }, starLabel(Store.isBookmarked(q.id), 'Bỏ đánh dấu', 'Đánh dấu'));
        mark.onclick = () => {
          const on = Store.toggleBookmark(q.id);
          mark.replaceChildren(...starLabel(on, 'Bỏ đánh dấu', 'Đánh dấu'));
          const a = document.querySelector('.tabs a[href$="/marked"]'); if (a) a.textContent = 'Đã đánh dấu (' + Store.bookmarkIds().length + ')';
        };
        body.append(c.el, h('div', { class: 'mt-3' }, mark));
      });
      return det;
    }
    function render() {
      const qs = pool();
      let shown = 0;
      const list = h('div'), more = h('button', { type: 'button', class: 'btn' }, 'Hiện thêm');
      const next = () => {
        qs.slice(shown, shown + PAGE).forEach(q => list.append(item(q)));
        shown = Math.min(qs.length, shown + PAGE);
        more.hidden = shown >= qs.length; more.textContent = 'Hiện thêm (' + (qs.length - shown) + ')';
      };
      more.onclick = next;
      const empty = qs.length ? null : emptyBox(
        isWrong ? 'Không có câu sai nào khớp bộ lọc.' : 'Không có câu đánh dấu nào khớp bộ lọc. Bấm Đánh dấu (hoặc phím B) khi đang làm bài.');
      out.replaceChildren(
        h('div', { class: 'btn-list mb-3' },
          qs.length ? h('button', { type: 'button', class: 'btn btn-primary', onclick: () => start(U.shuffle(qs.slice()), 'practice') }, 'Làm ngay ' + qs.length + ' câu') : null,
          h('span', { class: 'text-secondary align-self-center' }, qs.length + ' câu · bấm vào từng câu để xem đáp án và giải thích.')),
        ...[empty, list, more].filter(Boolean));
      next();
    }
    render();
    return h('div', null, filters, out);
  }

  function notFound() {
    show(h('div', { class: 'page-body' }, h('div', { class: 'container-xl' }, h('div', { class: 'empty' },
      h('div', { class: 'empty-img' }, h('img', { src: 'images/404.svg', alt: '', height: 220 })),
      h('p', { class: 'empty-title' }, 'Không tìm thấy trang bạn cần.'),
      h('p', { class: 'empty-subtitle text-secondary' }, 'Trang không tồn tại hoặc đã được di chuyển.'),
      h('div', { class: 'empty-action' }, h('a', { class: 'btn btn-primary', href: '#/' }, 'Về trang chủ'))))));
  }

  function route() {
    const [, name, arg, sub] = location.hash.split('/');
    markNav(name || '', arg);
    switch (name || '') {
      case '': return home();
      case 'notes': return notes(+arg);
      case 'exams': return arg === 'chapters' ? examChaptersPage() : examsPage();
      case 'config': return config(arg ? +arg : null);
      case 'export': return exportPage();
      case 'quick': return quick(arg);
      case 'chapters': return chaptersPage();
      case 'chapter': return chapterQuiz(+arg, sub);
      case 'quiz': return quiz();
      case 'result': return result();
      case 'stats': return stats(arg);
      case 'marked': return location.replace('#/stats/marked');
      default: return notFound();
    }
  }
  window.addEventListener('hashchange', route);
  route();
})();
