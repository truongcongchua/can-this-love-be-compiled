/* Router (hash) + các màn hình. */
(function () {
  'use strict';
  const { h, md, fmtTime, LEVELS, TYPES } = U;
  const app = document.getElementById('app');
  let session = null;
  let teardown = null;            // dọn listener của màn hình hiện tại

  /* ---------- giao diện sáng/tối ---------- */
  function applyTheme(t) { if (t) document.documentElement.setAttribute('data-theme', t); }
  applyTheme(Store.theme.get());
  document.getElementById('themeBtn').addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = cur === 'dark' ? 'light' : 'dark';
    applyTheme(next); Store.theme.set(next);
  });

  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  const chTitle = id => { const c = DATA.chapters[id]; return c ? c.title : 'Chương ' + id; };

  /* ---------- icon + khung trang con theo template ---------- */
  const ICONS = {
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    redo: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    pencil: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
  };
  const ico = (n, size) => h('span', { style: 'display:inline-flex', html:
    '<svg width="' + (size || 22) + '" height="' + (size || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICONS[n] + '</svg>' });
  // Khung trang con: banner nhạt có breadcrumb + vùng nội dung
  function page(title, crumb, ...body) {
    return [
      h('section', { class: 'pagehead' }, h('div', { class: 'container narrow' },
        h('h1', null, title),
        h('div', { class: 'crumb' }, h('a', { href: '#/' }, 'Trang chủ'), crumb ? ' / ' : '', crumb || ''))),
      h('div', { class: 'container narrow pagebody' }, body)
    ];
  }

  /* ---------- header: đổ bóng khi cuộn, menu di động, mục đang chọn ---------- */
  const topEl = document.getElementById('top');
  const menuBtn = document.getElementById('menuBtn');
  addEventListener('scroll', () => topEl.classList.toggle('sticky', scrollY >= 80), { passive: true });
  menuBtn.addEventListener('click', () => {
    const open = topEl.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  function markNav(name, arg) {
    topEl.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false');
    // Quiz mở từ một chương thì không sáng tab "Làm quiz" (người dùng đang ở ngữ cảnh bài học)
    const fromChapter = session && session.chapter && (name === 'quiz' || name === 'result');
    const key = fromChapter || (name === 'config' && arg) ? '-' : name === 'notes' ? '' : (name === 'quiz' || name === 'result' ? 'config' : name);
    topEl.querySelectorAll('nav a').forEach(a => a.classList.toggle('active', a.dataset.r === key));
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
      return h('a', { class: 'chcard', href: '#/notes/' + c.id, 'data-t': (c.id + ' ' + c.title).toLowerCase() },
        h('div', { class: 'cover' },
          h('span', { class: 'lbl' }, 'Chương'), h('span', { class: 'big' }, String(c.id)),
          h('span', { class: 'badge2', html: qs.length + '<br>câu' })),
        h('div', { class: 'body' },
          h('h3', null, c.title),
          h('div', { class: 'bar' }, h('i', { style: 'width:' + pct(done, qs.length) + '%' })),
          h('div', { class: 'meta', style: 'margin:0' }, done + '/' + qs.length + ' câu đã làm' + (acc != null ? ' · đúng ' + acc + '%' : '')),
          h('div', { class: 'stats-row' },
            h('span', null, ico('book', 18), c.notes.length + ' mục kiến thức'),
            h('span', null, ico('list', 18), qs.length + ' câu hỏi'))));
    });
    const grid = h('div', { class: 'courses' }, cards);
    const none = h('p', { class: 'empty', hidden: true }, 'Không có chương nào khớp.');

    const input = h('input', { type: 'search', placeholder: 'Tìm chương, ví dụ: parser, FIRST/FOLLOW…', autocomplete: 'off', 'aria-label': 'Tìm chương' });
    const filter = () => {
      const k = input.value.trim().toLowerCase(); let n = 0;
      cards.forEach(c => { const ok = !k || c.dataset.t.includes(k); c.hidden = !ok; if (ok) n++; });
      none.hidden = n > 0;
    };
    input.addEventListener('input', filter);
    const searchBtn = h('button', { type: 'button', 'aria-label': 'Tìm', onclick: () => { filter(); document.getElementById('courses').scrollIntoView({ behavior: 'smooth' }); } }, ico('search', 24));
    input.addEventListener('keydown', e => { if (e.key === 'Enter') searchBtn.click(); });

    const tick = t => h('span', null, h('img', { src: 'images/check-circle.svg', alt: '' }), t);
    const stat = (icon, v, label) => h('div', { class: 'stat' }, h('div', { class: 'ic' }, ico(icon, 26)), h('div', null, h('b', null, String(v)), h('span', null, label)));
    const qcard = (href, icon, title, desc) => h('a', { class: 'qcard', href }, h('div', { class: 'ic' }, ico(icon, 28)), h('div', null, h('h3', null, title), h('p', null, desc)));

    show(
      h('section', { class: 'hero' }, h('div', { class: 'container' },
        h('div', { class: 'in' },
          h('div', null,
            h('div', { class: 'badge' }, h('img', { src: 'images/check-circle.svg', alt: '' }), 'Ôn thi cuối kì · IT3323'),
            h('h1', { html: 'Chinh phục môn <em>Xây dựng chương trình dịch</em>.' }),
            h('p', { class: 'lead' }, 'Tổng hợp kiến thức theo bài, quiz từ dễ đến vận dụng cao, có đáp án và giải thích cho từng lựa chọn.'),
            h('div', { class: 'searchpill' }, input, searchBtn),
            h('div', { class: 'ticks' }, tick('6 loại câu hỏi'), tick('4 mức độ'), tick('Giải thích đáp án'))),
          h('div', { class: 'art' },
            h('img', { src: 'images/mahila.png', alt: 'Minh hoạ sinh viên ôn thi' }),
            h('div', { class: 'fcard fc-top' },
              h('span', null, '4 mức độ'),
              h('div', { class: 'bars' },
                ...['lv1', 'lv2', 'lv3', 'lv4'].map((k, i) => {
                  const n = allQs.filter(q => q.level === i + 1).length;
                  return h('i', { style: 'background:var(--' + k + ');height:' + Math.max(18, Math.round(n / Math.max(1, allQs.length) * 260)) + '%' });
                }))),
            h('div', { class: 'fcard fc-left' },
              h('div', { class: 'ic' }, h('img', { src: 'images/check-circle.svg', alt: '' })),
              h('div', null, h('b', null, 'Làm quiz'), h('span', null, 'Có giải thích'))))),
        h('div', { class: 'statwrap' }, h('div', { class: 'stats' },
          stat('book', chapters.length, 'Chương có dữ liệu'),
          stat('list', allQs.length, 'Câu hỏi'),
          stat('check', seen.length, 'Câu đã làm'),
          stat('target', accAll == null ? '–' : accAll + '%', 'Tỉ lệ đúng'))))),
      resumeCard() ? h('section', { class: 'sec', style: 'padding-bottom:0' }, h('div', { class: 'container' }, resumeCard())) : null,
      h('section', { class: 'sec', id: 'courses' }, h('div', { class: 'container' },
        h('div', { class: 'sec-head' }, h('h2', null, 'Các chương.'), h('a', { href: '#/config' }, 'Làm quiz tuỳ chọn >')),
        grid, none)),
      h('section', { class: 'sec soft' }, h('div', { class: 'container' },
        h('div', { class: 'sec-head' }, h('h2', null, 'Luyện tập nhanh.')),
        h('div', { class: 'quick' },
          qcard('#/quick/mock', 'clock', 'Thi thử', '20 câu xếp từ dễ đến khó, chấm cuối bài.'),
          qcard('#/quick/wrong', 'redo', 'Ôn câu sai', wrong ? wrong + ' câu bạn đã làm sai.' : 'Chưa có câu sai nào.'),
          qcard('#/config', 'pencil', 'Quiz tuỳ chọn', 'Chọn bài, mức độ, loại câu, số câu.')))),
      h('section', { class: 'sec' }, h('div', { class: 'container' },
        h('div', { class: 'cta' },
          h('h3', null, 'Sẵn sàng thi thử?'),
          h('p', null, 'Làm một đề 20 câu để biết mình đang ở đâu.'),
          h('a', { class: 'pill', href: '#/quick/mock' }, 'Bắt đầu thi thử')))));
  }

  /* ---------- Kiến thức chương ---------- */
  function notes(id) {
    const c = DATA.chapters[id];
    if (!c) return notFound();
    const toc = h('nav', { class: 'toc' }, c.notes.map((n, i) => h('a', { href: '#n' + i, onclick: e => {
      e.preventDefault(); document.getElementById('n' + i).scrollIntoView({ behavior: 'smooth' });
    } }, n.title)));
    const body = c.notes.map((n, i) => {
      const box = h('section', { class: 'card note', id: 'n' + i }, h('h3', null, n.title), h('div', { html: md(n.body) }));
      if (n.pitfalls && n.pitfalls.length) {
        box.append(h('div', { class: 'pit' }, h('b', null, 'Lỗi hay nhầm'), h('ul', { html: n.pitfalls.map(p => '<li>' + md(p) + '</li>').join('') })));
      }
      return box;
    });
    show(page('Chương ' + c.id + ': ' + c.title, 'Kiến thức',
      c.summary ? h('p', { class: 'meta', style: 'margin:0 0 14px' }, c.summary) : null,
      h('div', { class: 'row', style: 'gap:10px' },
        h('a', { class: 'pill solid', href: '#/chapter/' + id }, 'Làm quiz chương này (' + c.questions.length + ' câu)'),
        h('a', { class: 'pill', href: '#/config/' + id, title: 'Chọn mức độ, loại câu, số câu, chế độ…' }, '⚙ Tuỳ chỉnh bộ lọc')),
      h('div', { class: 'layout', style: 'margin-top:24px' }, toc, h('div', null, body))));
    U.highlight(app);
  }

  /* ---------- Cấu hình quiz ---------- */
  function config(preChapter) {
    const checks = (name, items, picked) => items.map(([v, label]) =>
      h('label', { class: 'chk' }, h('input', { type: 'checkbox', name, value: v, checked: picked.includes(String(v)) }), label));
    const pre = preChapter ? [String(preChapter)] : [];
    // Nút "Bỏ chọn" nằm cạnh tiêu đề bộ lọc; chỉ bật khi có ô đang chọn
    const group = (title, name, items, picked) => {
      const boxes = () => [...fs.querySelectorAll('input[name="' + name + '"]')];
      const clear = h('button', { type: 'button', class: 'clr', title: 'Bỏ chọn tất cả: ' + title, onclick: () => { boxes().forEach(b => { b.checked = false; }); sync(); } }, '↺ Bỏ chọn');
      const sync = () => { clear.disabled = !boxes().some(b => b.checked); };
      const fs = h('fieldset', null, h('legend', null, title, clear), checks(name, items, picked));
      fs.addEventListener('change', sync);
      queueMicrotask(sync);
      return fs;
    };
    const form = h('form', null,
      group('Chương', 'ch', DATA.list().map(c => [c.id, c.id + '. ' + c.title + ' (' + c.questions.length + ')']), pre),
      group('Mức độ', 'lv', Object.entries(LEVELS), []),
      group('Loại câu', 'ty', Object.entries(TYPES), []),
      h('fieldset', null, h('legend', null, 'Tuỳ chọn'),
        h('label', { class: 'chk' }, 'Số câu ', h('input', { type: 'number', name: 'count', value: 10, min: 1, max: 100, style: 'width:70px;margin-left:6px' })),
        h('label', { class: 'chk' }, 'Nguồn ', h('select', { name: 'only' },
          h('option', { value: 'all' }, 'Tất cả câu'), h('option', { value: 'new' }, 'Chỉ câu chưa làm'), h('option', { value: 'wrong' }, 'Chỉ câu đã làm sai'), h('option', { value: 'marked' }, 'Chỉ câu đã đánh dấu'))),
        h('label', { class: 'chk' }, 'Chế độ ', h('select', { name: 'mode' },
          h('option', { value: 'practice' }, 'Luyện tập (đáp án ngay)'), h('option', { value: 'test' }, 'Kiểm tra (chấm cuối bài)'))),
        h('label', { class: 'chk' }, h('input', { type: 'checkbox', name: 'sort' }), 'Xếp từ dễ → khó')),
      h('button', { class: 'pill solid', type: 'submit' }, 'Bắt đầu'));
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
      const back = h('div', { class: 'row', style: 'gap:10px;margin-bottom:12px' },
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
    return h('div', { class: 'row', style: 'gap:10px;margin-bottom:12px' },
      h('a', { class: 'btn', href: '#/notes/' + s.chapter }, '← Về bài học'),
      h('a', { class: 'btn', href: '#/config/' + s.chapter }, '⚙ Tuỳ chỉnh bộ lọc'));
  }

  /* ---------- bài làm dở ---------- */
  function resumeCard() {
    const snap = Store.active();
    if (!snap) return null;
    const total = snap.ids.length, done = Object.keys(snap.results || {}).length;
    return h('div', { class: 'card', style: 'display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap' },
      h('div', null, h('b', null, 'Bài đang làm dở'),
        h('div', { class: 'meta', style: 'margin:4px 0 0' },
          (snap.mode === 'practice' ? 'Luyện tập' : 'Kiểm tra') + ' · câu ' + (snap.idx + 1) + '/' + total + ' · đã chấm ' + done +
          ' · ' + fmtTime(snap.elapsed || 0) + ' · lưu lúc ' + new Date(snap.savedAt).toLocaleString('vi-VN'))),
      h('div', { class: 'row' },
        h('button', { type: 'button', class: 'primary', onclick: () => {
          const s = Engine.Session.restore(snap, DATA.allQuestions());
          if (!s) { Store.clearActive(); return route(); }
          session = s; location.hash = '#/quiz'; if (location.hash === '#/quiz') route();
        } }, 'Tiếp tục'),
        h('button', { type: 'button', onclick: () => { if (confirm('Bỏ bài đang làm dở?')) { Store.clearActive(); route(); } } }, 'Bỏ bài này')));
  }

  function start(questions, mode) {
    if (!questions.length) {
      return show(page('Không có câu hỏi phù hợp', 'Làm quiz', h('p', { class: 'empty' }, 'Thử bỏ bớt bộ lọc hoặc chọn nguồn khác.'), h('a', { class: 'btn', href: '#/config' }, 'Quay lại')));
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
    const nav = h('div', { class: 'nav' });
    const progress = h('div', { class: 'bar' });
    const actions = h('div', { class: 'row', style: 'margin-top:14px' });
    const timer = h('span', { class: 'meta' });
    const tick = setInterval(() => { timer.textContent = '⏱ ' + fmtTime(Date.now() - s.start); }, 1000);

    function paintNav() {
      nav.replaceChildren(...s.questions.map((q, i) => {
        const r = s.results[i];
        const cls = [i === s.idx ? 'cur' : '', r ? (r.correct ? 'ok' : 'bad') : (s.answered(i) ? 'done' : '')].join(' ');
        return h('button', { type: 'button', class: cls, 'aria-label': 'Câu ' + (i + 1), onclick: () => go(i) }, String(i + 1));
      }));
      progress.replaceChildren(h('i', { style: 'width:' + pct(Object.keys(s.results).length, s.questions.length) + '%' }));
    }
    function paintActions() {
      const last = s.idx === s.questions.length - 1;
      const graded = !!s.results[s.idx];
      const q = s.questions[s.idx];
      actions.replaceChildren(...[
        h('button', { type: 'button', disabled: s.idx === 0, onclick: () => go(s.idx - 1) }, '← Trước'),
        s.mode === 'practice' && !graded
          ? h('button', { type: 'button', class: 'primary', disabled: !s.answered(s.idx), onclick: check }, 'Kiểm tra (Enter)') : null,
        h('button', { type: 'button', onclick: () => { Store.toggleBookmark(q.id); paintActions(); } }, Store.isBookmarked(q.id) ? '★ Đã đánh dấu' : '☆ Đánh dấu (B)'),
        last
          ? h('button', { type: 'button', class: 'primary', onclick: finish }, 'Nộp bài')
          : h('button', { type: 'button', class: s.mode === 'practice' && graded ? 'primary' : '', onclick: () => go(s.idx + 1) }, 'Câu tiếp →')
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
      holder.replaceChildren(h('div', { class: 'meta' }, 'Câu ' + (i + 1) + '/' + s.questions.length), ctrl.el);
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
      h('div', { class: 'row', style: 'justify-content:flex-end' }, timer),
      progress, nav, h('div', { class: 'card' }, holder), actions));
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
    const rows = (obj, label) => Object.keys(obj).sort().map(k =>
      h('tr', null, h('td', null, label(k)), h('td', null, obj[k].s.toFixed(1) + ' / ' + obj[k].n), h('td', null, pct(obj[k].s, obj[k].n) + '%')));
    const review = s.questions.map((q, i) => {
      const c = R.build(q, { resp: s.responses[i] });
      c.reveal(s.results[i]);
      return h('details', { class: 'card' },
        h('summary', null, (s.results[i].correct ? '✓ ' : '✗ ') + 'Câu ' + (i + 1) + ' · ' + TYPES[q.type] + ' · ' + LEVELS[q.level]),
        c.el);
    });
    const crumb = hist ? h('span', null, h('a', { href: '#/stats/history' }, 'Lịch sử'), ' / Xem lại') : (s.chapter ? chapterCrumb(s, 'Kết quả') : 'Làm quiz');
    show(page(hist ? 'Xem lại bài đã làm' : 'Kết quả', crumb,
      h('div', { class: 'card' },
        h('div', { class: 'score' }, sum.score.toFixed(1) + ' / ' + sum.total + ' (' + pct(sum.score, sum.total) + '%)'),
        h('div', { class: 'meta' }, (hist ? new Date(hist.at).toLocaleString('vi-VN') + ' · ' : '') + 'Thời gian: ' + fmtTime(s.end - s.start) + ' · ' + (s.mode === 'practice' ? 'Luyện tập' : 'Kiểm tra'))),
      hist ? h('div', { class: 'row', style: 'margin-bottom:12px' },
        h('a', { class: 'pill solid', href: '#/stats/history' }, '← Về lịch sử'),
        h('a', { class: 'btn', href: '#/stats/wrong' }, 'Ôn câu sai')) :
      h('div', { class: 'row', style: 'margin-bottom:12px' },
        s.chapter ? h('a', { class: 'pill solid', href: '#/chapter/' + s.chapter }, 'Làm lại chương ' + s.chapter) : null,
        h('a', { class: s.chapter ? 'btn' : 'pill solid', href: s.chapter ? '#/config/' + s.chapter : '#/config' }, s.chapter ? 'Tuỳ chỉnh bộ lọc' : 'Làm bài khác'),
        h('a', { class: 'btn', href: '#/stats/wrong' }, 'Làm lại câu sai'),
        h('a', { class: 'btn', href: '#/' }, 'Trang chủ')),
      h('div', { class: 'grid' },
        h('table', { class: 'tb' }, h('thead', null, h('tr', null, h('th', null, 'Mức độ'), h('th', null, 'Điểm'), h('th', null, '%'))), h('tbody', null, rows(sum.byLevel, k => LEVELS[k]))),
        h('table', { class: 'tb' }, h('thead', null, h('tr', null, h('th', null, 'Chương'), h('th', null, 'Điểm'), h('th', null, '%'))), h('tbody', null, rows(sum.byChapter, k => 'Ch. ' + k)))),
      h('h2', null, 'Xem lại từng câu'), ...review));
  }

  /* ---------- Thống kê (tab: Tổng quan / Câu sai / Đã đánh dấu / Lịch sử) ---------- */
  function stats(arg) {
    const [tab0, qstr] = (arg || '').split('?');
    if (tab0 === 'history' && qstr) { const at = new URLSearchParams(qstr).get('at'); if (at) return historyReview(at); }
    const tab = ['wrong', 'marked', 'history'].includes(tab0) ? tab0 : 'overview';
    const nWrong = Store.wrongIds().length, nMarked = Store.bookmarkIds().length;
    const tabs = [['overview', 'Tổng quan', ''], ['wrong', 'Câu sai (' + nWrong + ')', 'wrong'], ['marked', 'Đã đánh dấu (' + nMarked + ')', 'marked'], ['history', 'Lịch sử', 'history']];
    const tabBar = h('nav', { class: 'tabs', 'aria-label': 'Mục thống kê' }, tabs.map(([k, label, seg]) =>
      h('a', { href: '#/stats' + (seg ? '/' + seg : ''), class: k === tab ? 'on' : '', 'aria-current': k === tab ? 'page' : null }, label)));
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
    const card = (icon, val, label) => h('div', { class: 'stat' }, h('div', { class: 'ic' }, ico(icon)), h('div', null, h('b', null, val), h('span', null, label)));
    const bar = a => h('div', { class: 'bar', style: 'min-width:90px' }, h('i', { style: 'width:' + pct(a.done, a.total) + '%' }));
    const table = (title, keys, label, m, param) => h('div', null, h('h2', null, title),
      h('table', { class: 'tb' },
        h('thead', null, h('tr', null, ['', 'Đã làm', 'Tiến độ', 'Tỉ lệ đúng', 'Đang sai'].map(t => h('th', null, t)))),
        h('tbody', null, keys.map(k => { const a = m[k] || agg(); return h('tr', null,
          h('td', null, label(k)), h('td', null, a.done + '/' + a.total), h('td', null, bar(a)), h('td', null, acc(a)),
          h('td', null, a.wrong ? h('a', { href: '#/stats/wrong?' + param + '=' + k, style: 'color:var(--bad);font-weight:600', title: 'Xem và làm lại các câu sai này' }, a.wrong) : '0')); }))));
    return h('div', null,
      h('div', { class: 'stats', style: 'margin-bottom:24px' },
        card('check', tot.done + '/' + tot.total, 'Câu đã làm (' + pct(tot.done, tot.total) + '%)'),
        card('target', tot.n ? pct(tot.ok, tot.n) + '%' : '–', 'Tỉ lệ đúng ' + tot.n + ' lượt làm'),
        card('redo', String(tot.wrong), 'Câu đang sai'),
        card('list', String(tot.total - tot.done), 'Câu chưa làm')),
      h('p', null,
        h('a', { class: 'btn', href: '#/stats/wrong' }, 'Ôn câu sai (' + tot.wrong + ')'), ' ',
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
      hist.length ? h('table', { class: 'tb' },
        h('thead', null, h('tr', null, ['Thời điểm', 'Chế độ', 'Điểm', 'Thời gian', ''].map(t => h('th', null, t)))),
        h('tbody', null, hist.slice(0, 30).map(x => h('tr', null,
          h('td', null, new Date(x.at).toLocaleString('vi-VN')), h('td', null, x.mode === 'practice' ? 'Luyện tập' : 'Kiểm tra'),
          h('td', null, x.score.toFixed(1) + '/' + x.total + ' (' + pct(x.score, x.total) + '%)'), h('td', null, fmtTime(x.ms)),
          h('td', null, x.ids ? h('a', { href: '#/stats/history?at=' + x.at }, 'Xem lại') : h('span', { class: 'meta', title: 'Bài này làm trước khi có tính năng xem lại' }, '–'))))))
        : h('p', { class: 'empty' }, 'Chưa có lần làm bài nào.'),
      h('button', { onclick: () => { if (confirm('Xoá toàn bộ tiến độ?')) { Store.reset(); stats('history'); } } }, 'Xoá tiến độ'));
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
    const sel = (key, label, opts) => h('label', { class: 'chk' }, label + ' ', h('select', { onchange: e => { f[key] = e.target.value; sync(); render(); } },
      opts.map(([v, t]) => h('option', Object.assign({ value: v }, String(v) === String(f[key]) ? { selected: true } : {}), t))));
    const filters = h('div', { class: 'row', style: 'margin:6px 0 14px' },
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
      const body = h('div');
      const det = h('details', { class: 'card' },
        h('summary', null, 'Ch. ' + q.chapter + ' · ' + TYPES[q.type] + ' · ' + LEVELS[q.level] +
          (isWrong && st ? ' · sai ' + (st.n - st.ok) + '/' + st.n + ' lượt' : '') + ' — ' +
          String(q.stem || q.id).replace(/[`*#]/g, '').split('\n')[0].slice(0, 90)), body);
      det.addEventListener('toggle', () => {
        if (!det.open || body.firstChild) return;
        const c = R.build(q, {});
        c.reveal(Engine.grade(q, undefined));
        c.el.querySelectorAll('.fb').forEach(fb => { fb.className = 'fb'; const t = fb.querySelector('h4'); if (t) t.textContent = 'Đáp án và giải thích'; });
        const mark = h('button', { type: 'button' }, Store.isBookmarked(q.id) ? '★ Bỏ đánh dấu' : '☆ Đánh dấu');
        mark.onclick = () => {
          const on = Store.toggleBookmark(q.id);
          mark.textContent = on ? '★ Bỏ đánh dấu' : '☆ Đánh dấu';
          const a = document.querySelector('.tabs a[href$="/marked"]'); if (a) a.textContent = 'Đã đánh dấu (' + Store.bookmarkIds().length + ')';
        };
        body.append(c.el, h('div', { class: 'row', style: 'margin-top:12px' }, mark));
      });
      return det;
    }
    function render() {
      const qs = pool();
      let shown = 0;
      const list = h('div'), more = h('button', { type: 'button' }, 'Hiện thêm');
      const next = () => {
        qs.slice(shown, shown + PAGE).forEach(q => list.append(item(q)));
        shown = Math.min(qs.length, shown + PAGE);
        more.hidden = shown >= qs.length; more.textContent = 'Hiện thêm (' + (qs.length - shown) + ')';
      };
      more.onclick = next;
      const empty = qs.length ? null : h('p', { class: 'empty' },
        isWrong ? 'Không có câu sai nào khớp bộ lọc.' : 'Không có câu đánh dấu nào khớp bộ lọc. Bấm ☆ Đánh dấu (hoặc phím B) khi đang làm bài.');
      out.replaceChildren(
        h('div', { class: 'row', style: 'margin-bottom:12px' },
          qs.length ? h('button', { type: 'button', class: 'primary', onclick: () => start(U.shuffle(qs.slice()), 'practice') }, 'Làm ngay ' + qs.length + ' câu') : null,
          h('span', { class: 'meta' }, qs.length + ' câu · bấm vào từng câu để xem đáp án và giải thích.')),
        ...[empty, list, more].filter(Boolean));
      next();
    }
    render();
    return h('div', null, filters, out);
  }

  function notFound() {
    show(h('div', { class: 'container' }, h('div', { class: 'nf' },
      h('img', { src: 'images/404.svg', alt: '' }),
      h('div', null, h('h2', null, 'Không tìm thấy trang bạn cần.'),
        h('p', { class: 'meta', style: 'margin:0 0 24px' }, 'Trang không tồn tại hoặc đã được di chuyển.'),
        h('a', { class: 'pill solid', href: '#/' }, 'Về trang chủ')))));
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
