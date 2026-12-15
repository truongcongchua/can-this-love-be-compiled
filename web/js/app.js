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

  function show(...nodes) {
    if (teardown) { teardown(); teardown = null; }
    app.replaceChildren(...nodes.flat().filter(Boolean));
    app.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  /* ---------- Trang chủ ---------- */
  function home() {
    const cards = DATA.list().map(c => {
      const qs = c.questions;
      const done = qs.filter(q => Store.stat(q.id)).length;
      const stats = qs.map(q => Store.stat(q.id)).filter(Boolean);
      const acc = stats.length ? pct(stats.filter(s => !s.wrong).length, stats.length) : null;
      return h('a', { class: 'card chcard', href: '#/notes/' + c.id },
        h('div', { class: 'num' }, 'Chương ' + c.id),
        h('h3', null, c.title),
        h('div', { class: 'bar' }, h('i', { style: 'width:' + pct(done, qs.length) + '%' })),
        h('div', { class: 'meta' }, done + '/' + qs.length + ' câu đã làm' + (acc != null ? ' · đúng ' + acc + '%' : '')),
        h('div', { class: 'row', style: 'margin-top:8px' },
          h('span', { class: 'tag' }, c.notes.length + ' mục kiến thức')));
    });
    const wrong = Store.wrongIds().length;
    show(
      h('h1', null, 'Ôn thi cuối kì IT3323'),
      h('div', { class: 'row', style: 'margin-bottom:16px' },
        h('a', { class: 'btn primary', href: '#/config' }, 'Làm quiz'),
        h('a', { class: 'btn', href: '#/quick/mock' }, 'Thi thử (20 câu, dễ → khó)'),
        h('a', { class: 'btn' + (wrong ? '' : ' ghost'), href: '#/quick/wrong' }, 'Ôn câu sai (' + wrong + ')')),
      h('div', { class: 'grid' }, cards));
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
    show(
      h('a', { href: '#/' }, '← Tất cả chương'),
      h('h1', null, 'Chương ' + c.id + ': ' + c.title),
      c.summary ? h('p', { class: 'meta' }, c.summary) : null,
      h('a', { class: 'btn primary', href: '#/config/' + id }, 'Làm quiz chương này (' + c.questions.length + ' câu)'),
      h('div', { class: 'layout', style: 'margin-top:16px' }, toc, h('div', null, body)));
    U.highlight(app);
  }

  /* ---------- Cấu hình quiz ---------- */
  function config(preChapter) {
    const checks = (name, items, picked) => items.map(([v, label]) =>
      h('label', { class: 'chk' }, h('input', { type: 'checkbox', name, value: v, checked: picked.includes(String(v)) }), label));
    const pre = preChapter ? [String(preChapter)] : [];
    const form = h('form', null,
      h('fieldset', null, h('legend', null, 'Chương'),
        checks('ch', DATA.list().map(c => [c.id, c.id + '. ' + c.title + ' (' + c.questions.length + ')']), pre)),
      h('fieldset', null, h('legend', null, 'Mức độ'), checks('lv', Object.entries(LEVELS), [])),
      h('fieldset', null, h('legend', null, 'Loại câu'), checks('ty', Object.entries(TYPES), [])),
      h('fieldset', null, h('legend', null, 'Tuỳ chọn'),
        h('label', { class: 'chk' }, 'Số câu ', h('input', { type: 'number', name: 'count', value: 10, min: 1, max: 100, style: 'width:70px;margin-left:6px' })),
        h('label', { class: 'chk' }, 'Nguồn ', h('select', { name: 'only' },
          h('option', { value: 'all' }, 'Tất cả câu'), h('option', { value: 'wrong' }, 'Chỉ câu đã làm sai'), h('option', { value: 'marked' }, 'Chỉ câu đã đánh dấu'))),
        h('label', { class: 'chk' }, 'Chế độ ', h('select', { name: 'mode' },
          h('option', { value: 'practice' }, 'Luyện tập (đáp án ngay)'), h('option', { value: 'test' }, 'Kiểm tra (chấm cuối bài)'))),
        h('label', { class: 'chk' }, h('input', { type: 'checkbox', name: 'sort' }), 'Xếp từ dễ → khó')),
      h('button', { class: 'primary', type: 'submit' }, 'Bắt đầu'));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(form);
      const opts = {
        chapters: fd.getAll('ch').map(Number), levels: fd.getAll('lv').map(Number), types: fd.getAll('ty'),
        count: Math.max(1, +fd.get('count') || 10), only: fd.get('only'), sortByLevel: fd.get('sort') === 'on'
      };
      start(Engine.select(opts, DATA.allQuestions()), fd.get('mode'));
    });
    show(h('h1', null, 'Cấu hình quiz'), form);
  }

  function quick(kind) {
    const all = DATA.allQuestions();
    if (kind === 'wrong') return start(Engine.select({ only: 'wrong', count: 0 }, all), 'practice');
    start(Engine.select({ count: 20, sortByLevel: true }, all), 'test');
  }

  function start(questions, mode) {
    if (!questions.length) {
      return show(h('h1', null, 'Không có câu hỏi phù hợp'), h('p', { class: 'empty' }, 'Thử bỏ bớt bộ lọc hoặc chọn nguồn khác.'), h('a', { class: 'btn', href: '#/config' }, 'Quay lại'));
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
      actions.replaceChildren(
        h('button', { type: 'button', disabled: s.idx === 0, onclick: () => go(s.idx - 1) }, '← Trước'),
        s.mode === 'practice' && !graded
          ? h('button', { type: 'button', class: 'primary', disabled: !s.answered(s.idx), onclick: check }, 'Kiểm tra (Enter)') : null,
        h('button', { type: 'button', onclick: () => { Store.toggleBookmark(q.id); paintActions(); } }, Store.isBookmarked(q.id) ? '★ Đã đánh dấu' : '☆ Đánh dấu (B)'),
        last
          ? h('button', { type: 'button', class: 'primary', onclick: finish }, 'Nộp bài')
          : h('button', { type: 'button', class: s.mode === 'practice' && graded ? 'primary' : '', onclick: () => go(s.idx + 1) }, 'Câu tiếp →'));
    }
    function go(i) {
      s.idx = i;
      const q = s.questions[i];
      ctrl = R.build(q, { resp: s.responses[i], onChange() {
        const v = ctrl.get(); if (v == null) delete s.responses[i]; else s.responses[i] = v;
        paintNav(); paintActions();
      } });
      holder.replaceChildren(h('div', { class: 'meta' }, 'Câu ' + (i + 1) + '/' + s.questions.length), ctrl.el);
      if (s.results[i]) ctrl.reveal(s.results[i]);
      paintNav(); paintActions();
    }
    function check() {
      if (!s.answered(s.idx) || s.results[s.idx]) return;
      ctrl.reveal(s.submit(s.idx)); paintNav(); paintActions();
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
    show(
      h('div', { class: 'row', style: 'justify-content:space-between' },
        h('b', null, s.mode === 'practice' ? 'Luyện tập' : 'Kiểm tra'), timer),
      progress, nav, h('div', { class: 'card' }, holder), actions);
    teardown = () => { clearInterval(tick); document.removeEventListener('keydown', onKey); };
    go(Math.min(s.idx, s.questions.length - 1));
  }

  /* ---------- Kết quả ---------- */
  function result() {
    if (!session || !session.summary) return home();
    const s = session, sum = s.summary;
    const rows = (obj, label) => Object.keys(obj).sort().map(k =>
      h('tr', null, h('td', null, label(k)), h('td', null, obj[k].s.toFixed(1) + ' / ' + obj[k].n), h('td', null, pct(obj[k].s, obj[k].n) + '%')));
    const review = s.questions.map((q, i) => {
      const c = R.build(q, { resp: s.responses[i] });
      c.reveal(s.results[i]);
      return h('details', { class: 'card' },
        h('summary', null, (s.results[i].correct ? '✓ ' : '✗ ') + 'Câu ' + (i + 1) + ' · ' + TYPES[q.type] + ' · ' + LEVELS[q.level]),
        c.el);
    });
    show(
      h('h1', null, 'Kết quả'),
      h('div', { class: 'card' },
        h('div', { class: 'score' }, sum.score.toFixed(1) + ' / ' + sum.total + ' (' + pct(sum.score, sum.total) + '%)'),
        h('div', { class: 'meta' }, 'Thời gian: ' + fmtTime(s.end - s.start) + ' · ' + (s.mode === 'practice' ? 'Luyện tập' : 'Kiểm tra'))),
      h('div', { class: 'row', style: 'margin-bottom:12px' },
        h('a', { class: 'btn primary', href: '#/config' }, 'Làm bài khác'),
        h('a', { class: 'btn', href: '#/quick/wrong' }, 'Làm lại câu sai'),
        h('a', { class: 'btn', href: '#/' }, 'Trang chủ')),
      h('div', { class: 'grid' },
        h('table', { class: 'tb' }, h('thead', null, h('tr', null, h('th', null, 'Mức độ'), h('th', null, 'Điểm'), h('th', null, '%'))), h('tbody', null, rows(sum.byLevel, k => LEVELS[k]))),
        h('table', { class: 'tb' }, h('thead', null, h('tr', null, h('th', null, 'Chương'), h('th', null, 'Điểm'), h('th', null, '%'))), h('tbody', null, rows(sum.byChapter, k => 'Ch. ' + k)))),
      h('h2', null, 'Xem lại từng câu'), review);
  }

  /* ---------- Thống kê (bản gọn, hoàn thiện ở giai đoạn D) ---------- */
  function stats() {
    const hist = Store.history();
    show(h('h1', null, 'Thống kê'),
      hist.length ? h('table', { class: 'tb' },
        h('thead', null, h('tr', null, ['Thời điểm', 'Chế độ', 'Điểm', 'Thời gian'].map(t => h('th', null, t)))),
        h('tbody', null, hist.slice(0, 20).map(x => h('tr', null,
          h('td', null, new Date(x.at).toLocaleString('vi-VN')), h('td', null, x.mode === 'practice' ? 'Luyện tập' : 'Kiểm tra'),
          h('td', null, x.score.toFixed(1) + '/' + x.total + ' (' + pct(x.score, x.total) + '%)'), h('td', null, fmtTime(x.ms))))))
        : h('p', { class: 'empty' }, 'Chưa có lần làm bài nào.'),
      h('button', { onclick: () => { if (confirm('Xoá toàn bộ tiến độ?')) { Store.reset(); stats(); } } }, 'Xoá tiến độ'));
  }

  function notFound() { show(h('h1', null, 'Không tìm thấy trang'), h('a', { href: '#/' }, '← Về trang chủ')); }

  function route() {
    const [, name, arg] = location.hash.split('/');
    switch (name || '') {
      case '': return home();
      case 'notes': return notes(+arg);
      case 'config': return config(arg ? +arg : null);
      case 'quick': return quick(arg);
      case 'quiz': return quiz();
      case 'result': return result();
      case 'stats': return stats();
      default: return notFound();
    }
  }
  window.addEventListener('hashchange', route);
  route();
})();
