/* Tiện ích chung. Dùng script thường (không ES module) để mở được bằng file://. */
(function () {
  'use strict';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  /* Mini-markdown an toàn: escape trước, rồi hỗ trợ ```code```, `code`, **bold**, xuống dòng. */
  /* `code` được tách riêng trước, để `**` bên trong code (vd toán tử lũy thừa) không bị coi là chữ đậm. */
  function inline(s) {
    const codes = [];
    return esc(s)
      .replace(/`([^`]+)`/g, (_, c) => '\u0000' + (codes.push(c) - 1) + '\u0000')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/\u0000(\d+)\u0000/g, (_, i) => '<code>' + codes[i] + '</code>')
      .replace(/\n/g, '<br>');
  }
  function md(text) {
    if (text == null) return '';
    const parts = String(text).split(/```/);
    return parts.map((p, i) => i % 2
      ? codeBlock(p.replace(/^\w*\n/, '').replace(/\n$/, ''))
      : inline(p.replace(/^\n+|\n+$/g, ''))).join('');
  }
  function codeBlock(code) {
    return '<pre><code class="language-c">' + esc(code) + '</code></pre>';
  }
  function highlight(root) {
    if (window.Prism) { try { Prism.highlightAllUnder(root); } catch (e) { /* bỏ qua */ } }
  }
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const k in (attrs || {})) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    kids.flat(Infinity).forEach(c => { if (c != null) el.append(c.nodeType ? c : document.createTextNode(c)); });
    return el;
  }
  /* Icon Phosphor (vendor/phosphor). Có label thì trình đọc màn hình đọc label, không thì bỏ qua icon. */
  const icoHtml = (name, label) => '<i class="ph ph-' + name + '" ' + (label ? 'role="img" aria-label="' + esc(label) + '"' : 'aria-hidden="true"') + '></i>';
  const ico = (name, label) => h('i', { class: 'ph ph-' + name, role: label ? 'img' : null, 'aria-label': label, 'aria-hidden': label ? null : 'true' });
  const withIco = (name, text) => [ico(name), ' ' + text];
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const LEVELS = { 1: 'Nhớ', 2: 'Hiểu', 3: 'Vận dụng', 4: 'Vận dụng cao' };
  const LEVEL_BADGE = { 1: 'bg-green-lt', 2: 'bg-azure-lt', 3: 'bg-orange-lt', 4: 'bg-red-lt' };   // màu nhãn mức độ (lớp của Tabler)
  const TYPES = { single: 'Chọn 1', multi: 'Chọn nhiều', cloze: 'Đục lỗ code', table: 'Điền bảng', order: 'Sắp xếp', scenario: 'Tình huống' };
  const fmtTime = ms => { const s = Math.round(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  /* Nhãn cho câu (hoặc ý) dạy nội dung không có trong slide: ext = true (cả câu) hoặc 'part' (một phần). */
  const extLabel = q => !q.ext ? '' : q.ext === 'part' ? 'Một phần ngoài slide' : 'Ngoài slide';
  const extBadge = (q, cls) => q.ext ? h('span', { class: 'badge bg-yellow-lt' + (cls ? ' ' + cls : ''), title: 'Nội dung mở rộng, slide môn học không dạy' }, extLabel(q)) : null;
  /* Câu thuộc phần nâng cao của bài (adv: true); câu không gắn là phần cơ bản. */
  const advBadge = (q, cls) => q.adv ? h('span', { class: 'badge bg-purple-lt' + (cls ? ' ' + cls : ''), title: 'Câu khó bổ sung, không nằm trong phần luyện mặc định của bài' }, 'Nâng cao') : null;
  /* Ảnh trong đề: images = [{ src, alt, caption }], src tính từ thư mục web/. Bấm vào ảnh để phóng to. */
  function zoom(im) {
    const dlg = h('dialog', { class: 'fig-zoom', 'aria-label': im.caption || im.alt, onclick: () => dlg.close(), onclose: () => dlg.remove(), onkeydown: e => e.stopPropagation() },
      h('button', { type: 'button', class: 'btn' }, withIco('x', 'Đóng')),
      h('img', { src: im.src, alt: im.alt }));
    document.body.append(dlg);
    dlg.showModal();
  }
  /* Mục trong images / lookup / answerImages: khóa của data/_figures.js hoặc object cùng dạng.
     Mục có group được trải ra thành các mục con. */
  const refs = list => (list || []).flatMap(r => {
    const f = typeof r === 'string' ? (window.FIGS || {})[r] : r;
    return !f ? [] : f.group ? refs(f.group) : [f];
  });
  const figure = f => h('figure', { class: f.src ? null : 'fig-text' },
    f.src ? h('button', { type: 'button', class: 'fig-btn', title: 'Bấm để phóng to', onclick: () => zoom(f), onkeydown: e => e.stopPropagation() },
      h('img', { src: f.src, alt: f.alt })) : h('div', { html: md('```\n' + f.code + '\n```') }),
    f.caption || f.note ? h('figcaption', null, h('span', { html: inline(f.caption || '') }), f.note ? h('div', { html: inline(f.note) }) : null) : null);
  const figures = list => h('div', { class: 'figs' }, refs(list).map(figure));
  /* Khối tra cứu gập lại; chỉ dựng nội dung khi mở để trang không tải ảnh thừa */
  const lookup = list => {
    const names = list.map(r => (typeof r === 'string' ? (window.FIGS || {})[r] || {} : r).caption).filter(Boolean);
    const body = h('div');
    const d = h('details', { class: 'lookup', ontoggle: () => { if (d.open && !body.firstChild) { body.append(figures(list)); highlight(body); } } },
      h('summary', null, h('b', null, 'Tra cứu: '), h('span', { html: names.map(inline).join('; ') })), body);
    return d;
  };
  window.U = { refs, figures, lookup, advBadge, extLabel, extBadge, esc, md, h, ico, icoHtml, withIco, shuffle, highlight, LEVELS, LEVEL_BADGE, TYPES, fmtTime };
})();
