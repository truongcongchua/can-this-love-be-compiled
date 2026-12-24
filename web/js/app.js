/* Router (hash) + các màn hình. */
(function () {
  'use strict';
  const { h, md, fmtTime, LEVELS, TYPES } = U;
  const app = document.getElementById('app');
  let session = null;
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

  /* ---------- icon (Tabler Icons, MIT) + khung trang con ---------- */
  const ICONS = {
    book: '<path d="M19 4v16h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12"/><path d="M19 16h-12a2 2 0 0 0 -2 2"/><path d="M9 8h6"/>',
    list: '<path d="M13 5h8"/><path d="M13 9h5"/><path d="M13 15h8"/><path d="M13 19h5"/><path d="M3 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4"/><path d="M3 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4"/>',
    check: '<path d="M5 12l5 5l10 -10"/>',
    target: '<path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M12 7a5 5 0 1 0 5 5"/><path d="M13 3.055a9 9 0 1 0 7.941 7.945"/><path d="M15 6v3h3l3 -3h-3v-3l-3 3"/><path d="M15 9l-3 3"/>',
    clock: '<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M12 7v5l3 3"/>',
    redo: '<path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/>',
    search: '<path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/>',
    pencil: '<path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M13.5 6.5l4 4"/>'
  };
  const ico = n => h('span', { class: 'd-inline-flex', html:
    '<svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[n] + '</svg>' });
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
    // Quiz mở từ một chương thì không sáng tab "Làm quiz" (người dùng đang ở ngữ cảnh bài học)
    const fromChapter = session && session.chapter && (name === 'quiz' || name === 'result');
    const key = fromChapter || (name === 'config' && arg) ? '-' : name === 'notes' ? '' : (name === 'quiz' || name === 'result' ? 'config' : name);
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
      const done = qs.filter(q => Store.stat(q.id)).length;
      const stats = qs.map(q => Store.stat(q.id)).filter(Boolean);
      const acc = stats.length ? pct(stats.filter(s => !s.wrong).length, stats.length) : null;
      return h('div', { class: 'col-sm-6 col-lg-4 col-xl-3', 'data-t': (c.id + ' ' + c.title).toLowerCase() },
        h('a', { class: 'card card-link h-100', href: '#/notes/' + c.id }, h('div', { class: 'card-body d-flex flex-column gap-2' },
          h('div', { class: 'd-flex align-items-center gap-2 text-secondary' },
            h('span', { class: 'avatar avatar-sm bg-primary-lt' }, String(c.id)), 'Chương ' + c.id + (phase(c.id) ? ' · ' + phase(c.id) : '')),
          h('h3', { class: 'card-title mb-auto' }, c.title),
          bar(pct(done, qs.length), 'Tiến độ chương ' + c.id),
          h('div', { class: 'text-secondary small' }, done + '/' + qs.length + ' câu đã làm' + (acc != null ? ' · đúng ' + acc + '%' : ''))),
          h('div', { class: 'card-footer d-flex justify-content-between text-secondary small py-2' },
            h('span', { class: 'd-flex align-items-center gap-1' }, ico('book'), c.notes.length + ' mục kiến thức'),
            h('span', { class: 'd-flex align-items-center gap-1' }, ico('list'), qs.length + ' câu hỏi'))));
    });
    const grid = h('div', { class: 'row row-cards' }, cards);
    const none = h('div', { hidden: true }, emptyBox('Không có chương nào khớp.'));

    const input = h('input', { class: 'form-control', type: 'search', placeholder: 'Tìm chương, ví dụ: LL(k), cú pháp…', autocomplete: 'off', 'aria-label': 'Tìm chương' });
    const filter = () => {
      const k = input.value.trim().toLowerCase(); let n = 0;
      cards.forEach(c => { const ok = !k || c.dataset.t.includes(k); c.hidden = !ok; if (ok) n++; });
      none.hidden = n > 0;
    };
    input.addEventListener('input', filter);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { filter(); document.getElementById('courses').scrollIntoView({ behavior: 'smooth' }); } });

    const secHead = (title, extra) => h('div', { class: 'd-flex align-items-center justify-content-between mt-4 mb-3' }, h('h2', { class: 'mb-0' }, title), extra || null);
    const qcard = (href, icon, title, desc) => h('div', { class: 'col-md-4' }, h('a', { class: 'card card-sm card-link h-100', href }, h('div', { class: 'card-body d-flex align-items-center gap-3' },
      h('span', { class: 'avatar bg-primary-lt' }, ico(icon)), h('div', null, h('h3', { class: 'card-title mb-0' }, title), h('div', { class: 'text-secondary' }, desc)))));
    const col = (cls, x) => h('div', { class: cls }, x);

    show(h('div', { class: 'page-body' }, h('div', { class: 'container-xl' },
      h('div', { class: 'row row-deck row-cards mb-3' },
        col('col-lg-7', h('div', { class: 'card' }, h('div', { class: 'card-body welcome' },
          h('div', null,
            h('h1', { class: 'mb-2' }, 'Chinh phục môn Xây dựng chương trình dịch'),
            h('p', { class: 'text-secondary' }, 'Tổng hợp kiến thức theo bài, quiz từ dễ đến vận dụng cao, có đáp án và giải thích cho từng lựa chọn.'),
            h('div', { class: 'input-icon mb-3' }, h('span', { class: 'input-icon-addon' }, ico('search')), input),
            h('a', { class: 'btn btn-primary', href: '#/quick/mock' }, 'Bắt đầu thi thử')),
          treeArt()))),
        col('col-lg-5', h('div', { class: 'row row-cards row-deck' },
          col('col-6', statCard('book', chapters.length, 'Chương')),
          col('col-6', statCard('list', allQs.length, 'Câu hỏi')),
          col('col-6', statCard('check', seen.length, 'Câu đã làm')),
          col('col-6', statCard('target', accAll == null ? '–' : accAll + '%', 'Tỉ lệ đúng'))))),
      resumeCard(),
      h('section', { id: 'courses' },
        secHead('Các chương', h('a', { href: '#/config' }, 'Làm quiz tuỳ chọn')), grid, none),
      h('section', null, secHead('Luyện tập nhanh'),
        h('div', { class: 'row row-cards' },
          qcard('#/quick/mock', 'clock', 'Thi thử', '20 câu từ dễ đến khó, chấm cuối bài.'),
          qcard('#/quick/wrong', 'redo', 'Ôn câu sai', wrong ? wrong + ' câu bạn đã làm sai.' : 'Chưa có câu sai nào.'),
          qcard('#/config', 'pencil', 'Quiz tuỳ chọn', 'Chọn bài, mức độ, loại câu, số câu.'))))));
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
        h('a', { class: 'btn btn-primary', href: '#/chapter/' + id }, 'Làm quiz chương này (' + c.questions.length + ' câu)'),
        h('a', { class: 'btn', href: '#/config/' + id, title: 'Chọn mức độ, loại câu, số câu, chế độ…' }, '⚙ Tuỳ chỉnh bộ lọc')),
      h('div', { class: 'row g-3' }, h('div', { class: 'col-lg-3' }, toc), h('div', { class: 'col-lg-9' }, body))));
    U.highlight(app);
  }

  /* ---------- Cấu hình quiz ---------- */
  function config(preChapter) {
    const checks = (name, items, picked) => name === 'ch'
      ? h('div', { class: 'row g-2' }, items.map(([v, label]) => h('div', { class: 'col-md-6' }, h('label', { class: 'form-check mb-0' },
        h('input', { class: 'form-check-input', type: 'checkbox', name, value: v, checked: picked.includes(String(v)) }), h('span', { class: 'form-check-label' }, label)))))
      : h('div', { class: 'form-selectgroup' }, items.map(([v, label]) => h('label', { class: 'form-selectgroup-item' },
        h('input', { class: 'form-selectgroup-input', type: 'checkbox', name, value: v, checked: picked.includes(String(v)) }), h('span', { class: 'form-selectgroup-label' }, label))));
    const pre = preChapter ? [String(preChapter)] : [];
    // Nút "Bỏ chọn" nằm cạnh tiêu đề bộ lọc; chỉ bật khi có ô đang chọn
    const group = (title, name, items, picked) => {
      const boxes = () => [...fs.querySelectorAll('input[name="' + name + '"]')];
      const clear = h('button', { type: 'button', class: 'btn btn-sm', title: 'Bỏ chọn tất cả: ' + title, onclick: () => { boxes().forEach(b => { b.checked = false; }); sync(); } }, '↺ Bỏ chọn');
      const sync = () => { clear.disabled = !boxes().some(b => b.checked); };
      const fs = h('div', { class: 'card mb-3', role: 'group', 'aria-label': title }, h('div', { class: 'card-header' }, h('h3', { class: 'card-title' }, title), h('div', { class: 'card-actions' }, clear)),
        h('div', { class: 'card-body' }, checks(name, items, picked)));
      fs.addEventListener('change', sync);
      queueMicrotask(sync);
      return fs;
    };
    const form = h('form', null,
      group('Chương', 'ch', DATA.list().map(c => [c.id, c.id + '. ' + c.title + ' (' + c.questions.length + ')']), pre),
      group('Mức độ', 'lv', Object.entries(LEVELS), []),
      group('Loại câu', 'ty', Object.entries(TYPES), []),
      h('div', { class: 'card mb-3' }, h('div', { class: 'card-header' }, h('h3', { class: 'card-title' }, 'Tuỳ chọn')), h('div', { class: 'card-body' },
        h('div', { class: 'row g-3' },
          h('label', { class: 'col-md-2' }, h('span', { class: 'form-label' }, 'Số câu'), h('input', { class: 'form-control', type: 'number', name: 'count', value: 10, min: 1, max: 100 })),
          h('label', { class: 'col-md-5' }, h('span', { class: 'form-label' }, 'Nguồn'), h('select', { class: 'form-select', name: 'only' },
            h('option', { value: 'all' }, 'Tất cả câu'), h('option', { value: 'new' }, 'Chỉ câu chưa làm'), h('option', { value: 'wrong' }, 'Chỉ câu đã làm sai'), h('option', { value: 'marked' }, 'Chỉ câu đã đánh dấu'))),
          h('label', { class: 'col-md-5' }, h('span', { class: 'form-label' }, 'Chế độ'), h('select', { class: 'form-select', name: 'mode' },
            h('option', { value: 'practice' }, 'Luyện tập (đáp án ngay)'), h('option', { value: 'test' }, 'Kiểm tra (chấm cuối bài)')))),
        h('label', { class: 'form-check form-switch mt-3 mb-0' }, h('input', { class: 'form-check-input', type: 'checkbox', name: 'sort' }), h('span', { class: 'form-check-label' }, 'Xếp từ dễ → khó')))),
      h('button', { class: 'btn btn-primary', type: 'submit' }, 'Bắt đầu'));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(form);
      const opts = {
        chapters: fd.getAll('ch').map(Number), levels: fd.getAll('lv').map(Number), types: fd.getAll('ty'),
        count: Math.max(1, +fd.get('count') || 10), only: fd.get('only'), sortByLevel: fd.get('sort') === 'on'
      };
      start(Engine.select(opts, DATA.allQuestions()), fd.get('mode'));
    });
    // Mở từ một chương: giữ ngữ cảnh chương (breadcrumb + nút quay lại), không coi là tab "Làm quiz"
    if (preChapter && DATA.chapters[preChapter]) {
      const back = h('div', { class: 'btn-list mb-3' },
        h('a', { class: 'btn', href: '#/notes/' + preChapter }, '← Về bài học'));
      return show(page('Tuỳ chỉnh quiz · Chương ' + preChapter,
        h('span', null, h('a', { href: '#/notes/' + preChapter }, 'Chương ' + preChapter), ' / Tuỳ chỉnh quiz'), back, form));
    }
    show(page('Cấu hình quiz', 'Làm quiz', resumeCard(), form));
  }

  function quick(kind) {
    const all = DATA.allQuestions();
    if (kind === 'wrong') return void location.replace('#/stats/wrong');
    if (kind === 'marked') return start(Engine.select({ only: 'marked', count: 0 }, all), 'practice');
    if (kind === 'new') return start(Engine.select({ only: 'new', count: 20 }, all), 'practice');
    start(Engine.select({ count: 20, sortByLevel: true }, all), 'test');
  }

  /* Vào thẳng quiz của một chương: toàn bộ câu, chế độ luyện tập */
  function chapterQuiz(id) {
    start(Engine.select({ chapters: [id], count: 0 }, DATA.allQuestions()), 'practice');
    if (session) session.chapter = id;   // nhớ nguồn để giữ breadcrumb và nút quay lại
  }

  // Breadcrumb + thanh lối tắt cho quiz mở từ một chương
  function chapterCrumb(s, last) {
    return h('span', null, h('a', { href: '#/notes/' + s.chapter }, 'Chương ' + s.chapter), ' / ' + last);
  }
  function chapterBar(s) {
    return h('div', { class: 'btn-list mb-3' },
      h('a', { class: 'btn', href: '#/notes/' + s.chapter }, '← Về bài học'),
      h('a', { class: 'btn', href: '#/config/' + s.chapter }, '⚙ Tuỳ chỉnh bộ lọc'));
  }

  /* ---------- bài làm dở ---------- */
  function resumeCard() {
    const snap = Store.active();
    if (!snap) return null;
    const total = snap.ids.length, done = Object.keys(snap.results || {}).length;
    return h('div', { class: 'card mb-3' }, h('div', { class: 'card-body d-flex flex-wrap gap-3 align-items-center justify-content-between' },
      h('div', null, h('b', null, 'Bài đang làm dở'),
        h('div', { class: 'text-secondary' },
          (snap.mode === 'practice' ? 'Luyện tập' : 'Kiểm tra') + ' · câu ' + (snap.idx + 1) + '/' + total + ' · đã chấm ' + done +
          ' · ' + fmtTime(snap.elapsed || 0) + ' · lưu lúc ' + new Date(snap.savedAt).toLocaleString('vi-VN'))),
      h('div', { class: 'btn-list' },
        h('button', { type: 'button', class: 'btn btn-primary', onclick: () => {
          const s = Engine.Session.restore(snap, DATA.allQuestions());
          if (!s) { Store.clearActive(); return route(); }
          session = s; location.hash = '#/quiz'; if (location.hash === '#/quiz') route();
        } }, 'Tiếp tục'),
        h('button', { type: 'button', class: 'btn', onclick: () => { if (confirm('Bỏ bài đang làm dở?')) { Store.clearActive(); route(); } } }, 'Bỏ bài này'))));
  }

  function start(questions, mode) {
    if (!questions.length) {
      return show(page('Không có câu hỏi phù hợp', 'Làm quiz', emptyBox('Thử bỏ bớt bộ lọc hoặc chọn nguồn khác.'), h('a', { class: 'btn', href: '#/config' }, 'Quay lại')));
    }
    session = new Engine.Session(questions, mode);
    location.hash = '#/quiz';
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
    const tick = setInterval(() => { timer.textContent = '⏱ ' + fmtTime(Date.now() - s.start); }, 1000);

    function paintNav() {
      nav.replaceChildren(...s.questions.map((q, i) => {
        const r = s.results[i];
        const cls = [i === s.idx ? 'cur' : '', r ? (r.correct ? 'ok' : 'bad') : (s.answered(i) ? 'done' : '')].join(' ');
        return h('button', { type: 'button', class: 'btn btn-sm ' + cls, 'aria-label': 'Câu ' + (i + 1), onclick: () => go(i) }, String(i + 1));
      }));
      progress.replaceChildren(bar(pct(Object.keys(s.results).length, s.questions.length), 'Số câu đã chấm'));
    }
    function paintActions() {
      const last = s.idx === s.questions.length - 1;
      const graded = !!s.results[s.idx];
      const q = s.questions[s.idx];
      actions.replaceChildren(...[
        h('button', { type: 'button', class: 'btn', disabled: s.idx === 0, onclick: () => go(s.idx - 1) }, '← Trước'),
        s.mode === 'practice' && !graded
          ? h('button', { type: 'button', class: 'btn btn-primary', disabled: !s.answered(s.idx), onclick: check }, 'Kiểm tra (Enter)') : null,
        h('button', { type: 'button', class: 'btn', onclick: () => { Store.toggleBookmark(q.id); paintActions(); } }, Store.isBookmarked(q.id) ? '★ Đã đánh dấu' : '☆ Đánh dấu (B)'),
        last
          ? h('button', { type: 'button', class: 'btn btn-primary', onclick: finish }, 'Nộp bài')
          : h('button', { type: 'button', class: s.mode === 'practice' && graded ? 'btn btn-primary' : 'btn', onclick: () => go(s.idx + 1) }, 'Câu tiếp →')
      ].filter(Boolean));
    }
    const persist = () => { if (!s.end) Store.saveActive(s.snapshot()); };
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
    const qTitle = s.mode === 'practice' ? 'Luyện tập' : 'Kiểm tra';
    show(page(s.chapter ? 'Chương ' + s.chapter + ': ' + qTitle : qTitle,
      s.chapter ? chapterCrumb(s, 'Quiz') : 'Làm quiz',
      s.chapter ? chapterBar(s) : null,
      h('div', { class: 'row g-3' },
        h('div', { class: 'col-lg-8' }, h('div', { class: 'card' }, h('div', { class: 'card-body' }, holder), h('div', { class: 'card-footer' }, actions))),
        h('div', { class: 'col-lg-4' }, h('div', { class: 'card quiz-side' },
          h('div', { class: 'card-header' }, h('h3', { class: 'card-title' }, 'Danh sách câu'), h('div', { class: 'card-actions' }, timer)),
          h('div', { class: 'card-body' }, progress, nav))))));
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
        h('summary', { class: 'card-header' }, (s.results[i].correct ? '✓ ' : '✗ ') + 'Câu ' + (i + 1) + ' · ' + TYPES[q.type] + ' · ' + LEVELS[q.level]),
        h('div', { class: 'card-body' }, c.el));
    });
    const crumb = hist ? h('span', null, h('a', { href: '#/stats/history' }, 'Lịch sử'), ' / Xem lại') : (s.chapter ? chapterCrumb(s, 'Kết quả') : 'Làm quiz');
    show(page(hist ? 'Xem lại bài đã làm' : 'Kết quả', crumb,
      card(
        h('div', { class: 'display-6 fw-bold mb-1' }, sum.score.toFixed(1) + ' / ' + sum.total + ' (' + pct(sum.score, sum.total) + '%)'),
        h('div', { class: 'text-secondary' }, (hist ? new Date(hist.at).toLocaleString('vi-VN') + ' · ' : '') + 'Thời gian: ' + fmtTime(s.end - s.start) + ' · ' + (s.mode === 'practice' ? 'Luyện tập' : 'Kiểm tra'))),
      hist ? h('div', { class: 'btn-list mb-3' },
        h('a', { class: 'btn btn-primary', href: '#/stats/history' }, '← Về lịch sử'),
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
    const tot = agg(), byCh = {}, byLv = {}, byTy = {};
    all.forEach(q => { add({ t: tot }, 't', q); add(byCh, q.chapter, q); add(byLv, q.level, q); add(byTy, q.type, q); });
    const acc = a => a.n ? pct(a.ok, a.n) + '%' : '–';
    const table = (title, keys, label, m, param) => tableCard(title, ['', 'Đã làm', 'Tiến độ', 'Tỉ lệ đúng', 'Đang sai'],
      keys.map(k => { const a = m[k] || agg(); return h('tr', null,
        h('td', null, label(k)), h('td', null, a.done + '/' + a.total), h('td', { class: 'w-25' }, bar(pct(a.done, a.total))), h('td', null, acc(a)),
        h('td', null, a.wrong ? h('a', { class: 'text-danger fw-bold', href: '#/stats/wrong?' + param + '=' + k, title: 'Xem và làm lại các câu sai này' }, a.wrong) : '0')); }));
    const col = x => h('div', { class: 'col-6 col-lg-3' }, x);
    return h('div', null,
      h('div', { class: 'row row-deck row-cards mb-3' },
        col(statCard('check', tot.done + '/' + tot.total, 'Câu đã làm (' + pct(tot.done, tot.total) + '%)')),
        col(statCard('target', tot.n ? pct(tot.ok, tot.n) + '%' : '–', 'Tỉ lệ đúng ' + tot.n + ' lượt làm')),
        col(statCard('redo', String(tot.wrong), 'Câu đang sai')),
        col(statCard('list', String(tot.total - tot.done), 'Câu chưa làm'))),
      h('div', { class: 'btn-list mb-3' },
        h('a', { class: 'btn', href: '#/stats/wrong' }, 'Ôn câu sai (' + tot.wrong + ')'),
        h('a', { class: 'btn', href: '#/quick/new' }, 'Làm 20 câu chưa làm')),
      table('Theo chương', DATA.list().map(c => c.id), k => k + '. ' + chTitle(k), byCh, 'ch'),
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
        const mark = h('button', { type: 'button', class: 'btn' }, Store.isBookmarked(q.id) ? '★ Bỏ đánh dấu' : '☆ Đánh dấu');
        mark.onclick = () => {
          const on = Store.toggleBookmark(q.id);
          mark.textContent = on ? '★ Bỏ đánh dấu' : '☆ Đánh dấu';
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
        isWrong ? 'Không có câu sai nào khớp bộ lọc.' : 'Không có câu đánh dấu nào khớp bộ lọc. Bấm ☆ Đánh dấu (hoặc phím B) khi đang làm bài.');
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
    const [, name, arg] = location.hash.split('/');
    markNav(name || '', arg);
    switch (name || '') {
      case '': return home();
      case 'notes': return notes(+arg);
      case 'config': return config(arg ? +arg : null);
      case 'quick': return quick(arg);
      case 'chapter': return chapterQuiz(+arg);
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
