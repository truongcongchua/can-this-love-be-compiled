/* Hiển thị câu hỏi. build(q, ctx) -> {el, get(), reveal(result), press(n)}.
   ctx: {resp, onChange, nested} */
(function () {
  'use strict';
  const { h, ico, icoHtml, withIco, md, esc, shuffle, highlight, LEVELS, TYPES } = U;
  const L = i => String.fromCharCode(65 + i);

  /* Nghĩa các hàm phân tích lệnh của 2_Parser. Câu nào nhắc tên hàm thì tự hiện chú thích, không phải ghi tay vào từng đề. */
  const FN_NOTES = {
    compileStatement: 'một lệnh bất kỳ, kể cả lệnh rỗng',
    compileStatements: 'dãy lệnh ngăn cách bởi `;`',
    compileGroupSt: 'nhóm lệnh `BEGIN ... END`',
    compileIfSt: 'lệnh `IF ... THEN ...`',
    compileElseSt: 'phần `ELSE ...`',
    compileWhileSt: 'lệnh `WHILE ... DO ...`',
    compileForSt: 'lệnh `FOR ... TO ... DO ...`',
    compileAssignSt: 'lệnh gán, vd `x := 1`',
    compileCallSt: 'lệnh `CALL ...`'
  };
  const fnNames = v => new Set((JSON.stringify(v) || '').match(/compile\w+/g) || []);
  /* Phần thấy được trước khi chấm; tên chỉ có trong lời giải thì chú thích sau khi chấm. */
  const askedFns = q => fnNames([q.stem, q.code, (q.options || []).map(o => o.text), (q.blanks || []).map(b => b.choices),
    (q.items || []).map(i => i.text), q.corner, q.rows, q.cols, q.given]);
  const solvedFns = q => fnNames([q.solution, q.explanation, q.note, (q.options || []).map(o => o.why)]);
  function fnNotes(names, skip) {
    const list = Object.keys(FN_NOTES).filter(n => names.has(n) && !(skip && skip.has(n)));
    return list.length ? h('div', { class: 'fn-notes' }, h('b', null, 'Hàm phân tích cái gì:'),
      h('ul', null, list.map(n => h('li', { html: md('`' + n + '`: ' + FN_NOTES[n]) })))) : null;
  }

  function feedback(q, res) {
    const cls = res.correct ? 'alert-success' : (res.score > 0 ? 'alert-warning' : 'alert-danger');
    const title = res.correct ? withIco('check-circle', 'Chính xác') : (res.score > 0 ? withIco('circle-half', 'Đúng một phần (' + Math.round(res.score * 100) + '%)') : withIco('x-circle', 'Chưa đúng'));
    const box = h('div', { class: 'fb alert ' + cls, role: 'status' }, h('h4', { class: 'alert-heading' }, title));
    /* Bài tự luận: bài làm mẫu (chép được vào bài thi) đứng riêng, trước ghi chú đối chiếu. */
    if (q.solution) box.append(h('section', { class: 'solution' },
      h('h5', null, withIco('note-pencil', 'Bài làm mẫu')),
      h('div', { html: md(q.solution) })));
    if (q.solution && q.explanation) box.append(h('h5', null, 'Đối chiếu và chấm điểm'));
    if (q.explanation) box.append(h('div', { html: md(q.explanation) }));
    if (q.answerMismatch) {
      box.append(h('div', { class: 'mt-2 small text-warning-emphasis fw-medium' },
        ico('warning'), ' Lưu ý đề gốc: file gốc đánh dấu ' + (q.sourceAnswer || []).map(x => x.toUpperCase()).join(', ') +
        ' (không chính xác theo lý thuyết). ' + (q.note || '')));
    } else if (q.note) {
      box.append(h('div', { class: 'mt-2 small text-secondary' }, 'Ghi chú: ' + q.note));
    }
    const notes = fnNotes(solvedFns(q), askedFns(q));
    if (notes) box.append(notes);
    if (q.answerImages) box.append(U.figures(q.answerImages));
    if (q.ref) box.append(h('div', { class: 'meta text-secondary' }, 'Nguồn: ' + q.ref));
    return box;
  }

  /* ---------- single / multi ---------- */
  function buildChoice(q, ctx, multi) {
    const opts = q.fixedOrder ? q.options : shuffle(q.options);
    const sel = new Set();
    if (ctx.resp != null) (multi ? ctx.resp : [ctx.resp]).forEach(x => sel.add(x));
    let locked = false;
    const name = 'q' + Math.random().toString(36).slice(2);
    const rows = opts.map((o, i) => {
      const input = h('input', { class: 'form-check-input', type: multi ? 'checkbox' : 'radio', name, value: o.id });
      input.checked = sel.has(o.id);
      const why = h('span', { class: 'why', hidden: true });
      const row = h('label', { class: 'opt' + (input.checked ? ' sel' : '') },
        input, h('span', { class: 'k' }, L(i)), h('span', null, h('span', { html: md(o.text) }), why));
      input.addEventListener('change', () => {
        if (locked) return;
        if (multi) { input.checked ? sel.add(o.id) : sel.delete(o.id); }
        else { sel.clear(); sel.add(o.id); rows.forEach(r => r.row.classList.remove('sel')); }
        row.classList.toggle('sel', input.checked);
        ctx.onChange && ctx.onChange();
      });
      return { o, input, row, why };
    });
    const el = h('div', { class: 'opts' }, rows.map(r => r.row));
    return {
      el,
      get: () => multi ? (sel.size ? Array.from(sel) : null) : (sel.size ? Array.from(sel)[0] : null),
      press(n) { const r = rows[n]; if (r && !locked) { r.input.checked = multi ? !r.input.checked : true; r.input.dispatchEvent(new Event('change')); } },
      reveal() {
        locked = true; el.classList.add('locked');
        const ans = new Set(q.answer);
        rows.forEach(r => {
          r.input.disabled = true;
          const isAns = ans.has(r.o.id), picked = sel.has(r.o.id);
          r.row.classList.remove('sel');
          if (isAns) r.row.classList.add('right'); else if (picked) r.row.classList.add('wrong');
          if (r.o.why) { r.why.hidden = false; r.why.innerHTML = (isAns ? icoHtml('check', 'Đúng') : icoHtml('x', 'Sai')) + ' ' + md(r.o.why); }
        });
      }
    };
  }

  /* ---------- cloze (đục lỗ code) ---------- */
  function buildCloze(q, ctx) {
    const resp = Object.assign({}, ctx.resp || {});
    const selects = {};
    const wrap = h('div', { class: 'codewrap', role: 'group', 'aria-label': 'Đoạn code có chỗ trống' });
    let n = 0;
    q.code.split(/(\{\{\w+\}\})/).forEach(part => {
      const m = part.match(/^\{\{(\w+)\}\}$/);
      if (!m) { wrap.append(part); return; }
      const b = q.blanks.find(x => x.id === m[1]);
      n++;
      const s = h('select', { class: 'form-select form-select-sm', 'aria-label': 'Chỗ trống ' + n }, h('option', { value: '' }, '[' + n + '] chọn…'),
        shuffle(b.choices).map(c => h('option', { value: c }, c)));
      if (resp[b.id]) s.value = resp[b.id];
      s.addEventListener('change', () => {
        if (s.value) resp[b.id] = s.value; else delete resp[b.id];
        ctx.onChange && ctx.onChange();
      });
      selects[b.id] = s; wrap.append(s);
    });
    const note = h('div', { class: 'meta text-secondary', hidden: true });
    return {
      el: h('div', null, wrap, note),
      get: () => Object.keys(resp).length ? resp : null,
      press() {},
      reveal() {
        const wrongs = [];
        q.blanks.forEach((b, i) => {
          const s = selects[b.id]; s.disabled = true;
          const ok = resp[b.id] === b.answer;
          s.classList.add(ok ? 'right' : 'wrong');
          if (!ok) wrongs.push('Chỗ [' + (i + 1) + '] đúng là: ' + b.answer);
        });
        if (wrongs.length) { note.hidden = false; note.innerHTML = wrongs.map(esc).join('<br>'); }
      }
    };
  }

  /* ---------- table ---------- */
  function buildTable(q, ctx) {
    const resp = Object.assign({}, ctx.resp || {});
    const inputs = {};
    const given = q.given || {}, hints = q.placeholder || {};
    const mode = q.mode || 'set';
    const tbl = h('table', { class: 'table table-bordered table-vcenter tb' },
      h('thead', null, h('tr', null, h('th', { html: md(q.corner) }), q.cols.map(c => h('th', { html: md(c) })))),
      h('tbody', null, q.rows.map((rl, r) => h('tr', null, h('th', { html: md(rl) }), q.cols.map((c, ci) => {
        const key = r + '|' + ci;
        if (!(key in q.answer)) return h('td', { html: md(given[key] || '') });
        const inp = h('input', { class: 'form-control', type: 'text', autocomplete: 'off', spellcheck: 'false', 'aria-label': (rl + ' – ' + c).replace(/`/g, ''),
          placeholder: key in hints ? hints[key] : mode === 'set' ? '{a, b, ε}' : '' });
        if (resp[key] != null) inp.value = resp[key];
        inp.addEventListener('input', () => {
          if (inp.value.trim()) resp[key] = inp.value; else delete resp[key];
          ctx.onChange && ctx.onChange();
        });
        inputs[key] = inp;
        return h('td', null, inp, h('div', { class: 'ans', hidden: true }));
      })))));
    return {
      el: h('div', { class: 'table-responsive' }, tbl),
      get: () => Object.keys(resp).length ? resp : null,
      press() {},
      reveal() {
        Object.keys(q.answer).forEach(k => {
          const inp = inputs[k]; inp.disabled = true;
          const ok = mode === 'text'
            ? String(resp[k] || '').trim().toLowerCase() === String(q.answer[k]).trim().toLowerCase()
            : Engine.normSet(resp[k]) === Engine.normSet(q.answer[k]);
          inp.classList.add(ok ? 'right' : 'wrong');
          if (!ok) { const a = inp.parentNode.querySelector('.ans'); a.hidden = false; a.textContent = 'Đúng: ' + q.answer[k]; }
        });
      }
    };
  }

  /* ---------- order ---------- */
  function buildOrder(q, ctx) {
    const byId = Object.fromEntries(q.items.map(i => [i.id, i]));
    let order = Array.isArray(ctx.resp) ? ctx.resp.slice() : shuffle(q.items.map(i => i.id));
    let touched = Array.isArray(ctx.resp);
    let locked = false, dragging = false;
    const list = h('ol', { class: 'ordlist' });
    const extra = h('div', { class: 'meta text-secondary', hidden: true });
    function paint() {
      list.classList.toggle('sortable', !locked);
      list.replaceChildren(...order.map((id, i) => {
        const li = h('li', { 'data-id': id, tabindex: locked ? null : '0' },
          locked ? null : h('span', { class: 'grip' }, ico('dots-six-vertical')),
          h('span', { class: 'k' }, (i + 1) + '.'),
          h('span', { class: 'txt', html: md(byId[id].text) }));
        if (!locked) {
          li.addEventListener('pointerdown', e => startDrag(e, li));
          li.addEventListener('keydown', e => {
            const d = { ArrowUp: -1, ArrowDown: 1 }[e.key];
            if (!d) return;
            e.preventDefault();
            const other = d < 0 ? li.previousElementSibling : li.nextElementSibling;
            if (!other) return;
            if (d < 0) li.after(other); else li.before(other);
            commit();
          });
        }
        return li;
      }));
    }
    function renumber() {
      Array.from(list.children).forEach((li, i) => { li.querySelector('.k').textContent = (i + 1) + '.'; });
    }
    function commit() {
      order = Array.from(list.children).map(li => li.dataset.id);
      renumber();
      touched = true; ctx.onChange && ctx.onChange();
    }
    /* Chuột: nắm chỗ nào của dòng cũng được. Cảm ứng: chỉ nắm ở tay cầm, để vuốt trên chữ vẫn cuộn trang.
       Chỉ dời các dòng xung quanh, không dời dòng đang kéo, vì gỡ nó khỏi DOM là mất luồng sự kiện con trỏ. */
    function startDrag(e, li) {
      if (locked || dragging || e.button !== 0 || (e.pointerType !== 'mouse' && !e.target.closest('.grip'))) return;
      const grab = e.clientY - li.getBoundingClientRect().top, y0 = e.clientY;
      let y = y0, ty = 0, moved = false, raf = 0;
      dragging = true;
      function place() {
        const mid = el => { const r = el.getBoundingClientRect(); return r.top + r.height / 2; };
        const top = y - grab, bottom = top + li.offsetHeight;
        let o;
        while ((o = li.nextElementSibling) && bottom > mid(o)) li.before(o);
        while ((o = li.previousElementSibling) && top < mid(o)) li.after(o);
        ty += top - li.getBoundingClientRect().top;
        li.style.transform = 'translateY(' + ty + 'px)';
        renumber();
      }
      function tick() {   // giữ con trỏ sát mép màn hình thì trang tự cuộn
        const edge = 60, d = y < edge ? y - edge : Math.max(0, y - (innerHeight - edge));
        if (d) { window.scrollBy({ top: Math.max(-15, Math.min(15, d / 3)), behavior: 'instant' }); place(); }
        raf = requestAnimationFrame(tick);
      }
      function onMove(ev) {
        if (ev.pointerId !== e.pointerId) return;
        y = ev.clientY;
        if (!moved) {
          if (Math.abs(y - y0) < 4) return;
          moved = true; li.classList.add('dragging'); raf = requestAnimationFrame(tick);
        }
        place();
      }
      function end(ev) {
        if (ev.pointerId !== e.pointerId) return;
        cancelAnimationFrame(raf);
        document.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerup', end);
        document.removeEventListener('pointercancel', end);
        dragging = false;
        li.classList.remove('dragging'); li.style.transform = '';
        if (moved && !locked) commit();
      }
      document.addEventListener('pointermove', onMove);
      document.addEventListener('pointerup', end);
      document.addEventListener('pointercancel', end);
    }
    paint();
    return {
      el: h('div', null, h('div', { class: 'meta text-secondary' }, 'Kéo thả các dòng để sắp xếp đúng thứ tự (trên điện thoại: nắm ở ', ico('dots-six-vertical', 'tay cầm'), ').'), list, extra),
      get: () => touched ? order.slice() : null,
      press() {},
      reveal() {
        locked = true; paint();
        Array.from(list.children).forEach((li, i) => li.classList.add(order[i] === q.answerOrder[i] ? 'right' : 'wrong'));
        extra.hidden = false;
        extra.innerHTML = '<b>Thứ tự đúng:</b><br>' + q.answerOrder.map((id, i) => (i + 1) + '. ' + md(byId[id].text)).join('<br>');
      }
    };
  }

  /* ---------- scenario ---------- */
  function buildScenario(q, ctx) {
    const resp = Object.assign({}, ctx.resp || {});
    const kids = q.parts.map((p, i) => {
      const part = Object.assign({ id: q.id + '#' + (i + 1) }, p);
      const c = build(part, { nested: true, resp: resp[i], onChange() {
        const v = c.get(); if (v == null) delete resp[i]; else resp[i] = v;
        ctx.onChange && ctx.onChange();
      } });
      return c;
    });
    const el = h('div', null, kids.map((c, i) => h('div', { class: 'sub' }, h('b', null, 'Câu ' + (i + 1) + '/' + kids.length), c.el)));
    return {
      el,
      get: () => Object.keys(resp).length ? resp : null,
      press(n) { const f = kids.find(k => !k.done); f && f.press(n); },
      reveal(res) { kids.forEach((c, i) => c.reveal(res.detail.parts[i])); }
    };
  }

  const builders = {
    single: (q, c) => buildChoice(q, c, false),
    multi: (q, c) => buildChoice(q, c, true),
    cloze: buildCloze, table: buildTable, order: buildOrder, scenario: buildScenario
  };

  function build(q, ctx) {
    ctx = ctx || {};
    const body = builders[q.type](q, ctx);
    const el = h('div', { class: 'question' });
    if (!ctx.nested) {
      el.append(h('div', { class: 'badges-list' },
        U.extBadge(q), U.advBadge(q),
        h('span', { class: 'badge ' + U.LEVEL_BADGE[q.level] }, LEVELS[q.level]),
        h('span', { class: 'badge' }, TYPES[q.type]),
        h('span', { class: 'badge' }, 'Chương ' + q.chapter),
        q.bank === 'exam' ? h('span', { class: 'badge bg-purple-lt' }, 'Đề cũ') : null));
    } else if (q.ext) {
      el.append(h('div', { class: 'badges-list' }, U.extBadge(q)));
    }
    el.append(h('div', { class: 'stem', html: md(q.stem) }));
    if (q.images) el.append(U.figures(q.images));
    if (q.lookup) el.append(U.lookup(q.lookup));
    if (q.code && q.type !== 'cloze') el.append(h('div', { html: md('```\n' + q.code + '\n```') }));
    const notes = fnNotes(askedFns(q));
    if (notes) el.append(notes);
    if (q.type === 'multi') el.append(h('div', { class: 'meta text-secondary' }, 'Chọn tất cả đáp án đúng.'));
    el.append(body.el);
    const fb = h('div');
    el.append(fb);
    let revealed = false;
    const api = {
      el, get: body.get, press: n => body.press(n),
      get done() { return revealed; },
      reveal(res) {
        if (revealed) return; revealed = true;
        body.reveal(res);
        fb.replaceChildren(feedback(q, res));
        highlight(el);
      }
    };
    highlight(el);
    return api;
  }

  window.R = { build };
})();
