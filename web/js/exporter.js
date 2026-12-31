/* Xuất đề thi đã trộn: In/PDF (đề trắng + phiếu tô hoặc kèm đáp án), tải Markdown & JSON. */
(function () {
  'use strict';
  const { h, md, LEVELS, TYPES } = U;
  const L = i => String.fromCharCode(65 + i);

  function answerLabel(q) {
    if (q.type === 'single' || q.type === 'multi') {
      return (q.answer || []).map(id => {
        const idx = (q.options || []).findIndex(o => o.id === id);
        return idx >= 0 ? L(idx) : id.toUpperCase();
      }).join(', ');
    }
    if (q.type === 'cloze') return (q.blanks || []).map((b, i) => '[' + (i + 1) + '] ' + b.answer).join('; ');
    if (q.type === 'table') return Object.entries(q.answer || {}).map(([k, v]) => k + ': ' + v).join('; ');
    if (q.type === 'order') return (q.answerOrder || []).join(' → ');
    if (q.type === 'scenario') return (q.parts || []).map((p, i) => 'Phần ' + (i + 1) + ': ' + answerLabel(p)).join(' | ');
    return '';
  }

  function download(filename, content, mime) {
    const blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* Bản in và Markdown không có khối gập nên mục tra cứu được in ngay dưới đề; gom cả mục của các ý con */
  const collect = (q, ...keys) => [...new Set([q, ...(q.parts || [])].flatMap(x => keys.flatMap(k => x[k] || [])))];
  const figLines = (list, pre) => U.refs(list).flatMap(f => f.src
    ? ['', '![' + f.alt + '](' + new URL(f.src, document.baseURI).href + ')', '', '*' + (f.caption || '') + '*']
    : ['', '**' + (f.caption || '') + '**', '```', ...f.code.split('\n'), '```'].concat(f.note ? ['*' + f.note + '*'] : [])).map(l => pre + l);

  function toMarkdown(questions, meta, withAnswers) {
    const lines = [
      '# ' + (meta.title || 'Đề ôn tập IT3323 – Xây dựng chương trình dịch'),
      '',
      '- **Số câu:** ' + questions.length + (meta.minutes ? ' · **Thời gian:** ' + meta.minutes + ' phút' : ''),
      '- **Ngày tạo:** ' + new Date().toLocaleString('vi-VN'),
      '',
      '---',
      ''
    ];
    questions.forEach((q, i) => {
      lines.push('### Câu ' + (i + 1) + ' *(Mức ' + q.level + ' – ' + LEVELS[q.level] + ' · Ch.' + q.chapter + (q.bank === 'exam' ? ' · Đề cũ' : '') + (q.adv ? ' · Nâng cao' : '') + (q.ext ? ' · ' + U.extLabel(q) : '') + ')*');
      lines.push('');
      lines.push(q.stem);
      lines.push(...figLines(collect(q, 'images', 'lookup'), ''));
      if (q.code && q.type !== 'cloze') { lines.push('```c', q.code, '```'); }
      if (q.type === 'cloze') {
        lines.push('```c', q.code, '```');
        (q.blanks || []).forEach((b, bi) => lines.push('- Chỗ trống [' + (bi + 1) + '] (`' + b.id + '`): ' + b.choices.join(' | ')));
      }
      if (q.type === 'single' || q.type === 'multi') {
        lines.push('');
        (q.options || []).forEach((o, oi) => lines.push(L(oi) + ') ' + o.text));
      } else if (q.type === 'order') {
        lines.push('');
        (q.items || []).forEach((it, oi) => lines.push((oi + 1) + '. ' + it.text));
      }
      if (withAnswers) {
        lines.push('', '> **Đáp án:** ' + answerLabel(q));
        if (q.solution) lines.push('> **Bài làm mẫu:**', '> ' + q.solution.replace(/\n/g, '\n> '), '>');
        if (q.explanation) lines.push('> **Giải thích:** ' + q.explanation.replace(/\n/g, '\n> '));
        lines.push(...figLines(collect(q, 'answerImages'), '> '));
        if (q.ref) lines.push('> *Nguồn: ' + q.ref + '*');
      }
      lines.push('');
    });
    return lines.join('\n');
  }

  function toJSON(questions, meta) {
    return JSON.stringify({
      title: meta.title || 'Đề ôn tập IT3323',
      createdAt: new Date().toISOString(),
      minutes: meta.minutes || 0,
      totalQuestions: questions.length,
      questions: questions
    }, null, 2);
  }

  /* Dựng khung xem trước + in trực tiếp bằng window.print() */
  function buildPrintSheet(questions, meta, withAnswers) {
    const header = h('div', { class: 'print-header mb-4' },
      h('div', { class: 'd-flex justify-content-between align-items-baseline flex-wrap gap-2' },
        h('h2', { class: 'mb-1' }, meta.title || 'Đề ôn tập IT3323 – Xây dựng chương trình dịch'),
        h('span', { class: 'text-secondary' }, questions.length + ' câu' + (meta.minutes ? ' · ' + meta.minutes + ' phút' : ''))),
      h('div', { class: 'text-secondary small' }, 'Họ tên: ........................................   MSSV: ......................   Ngày: ' + new Date().toLocaleDateString('vi-VN')));

    const items = questions.map((q, i) => {
      const box = h('div', { class: 'print-q mb-3 pb-2 border-bottom' },
        h('div', { class: 'fw-bold mb-1' }, 'Câu ' + (i + 1) + '. ', U.extBadge(q, 'ms-1'),
          h('span', { class: 'badge ' + U.LEVEL_BADGE[q.level] + ' ms-1' }, 'Mức ' + q.level),
          h('span', { class: 'badge ms-1' }, 'Ch.' + q.chapter),
          q.bank === 'exam' ? h('span', { class: 'badge bg-purple-lt ms-1' }, 'Đề cũ') : null),
        h('div', { class: 'mb-2', html: md(q.stem) }));
      const figs = collect(q, 'images', 'lookup'), ansFigs = collect(q, 'answerImages');
      if (figs.length) box.append(U.figures(figs));
      if (q.code) box.append(h('div', { html: md('```\n' + q.code + '\n```') }));
      if (q.type === 'single' || q.type === 'multi') {
        const list = h('div', { class: 'ps-3' }, (q.options || []).map((o, oi) =>
          h('div', { class: 'mb-1' }, h('b', null, L(oi) + ') '), h('span', { html: md(o.text) }))));
        box.append(list);
      } else if (q.type === 'table') {
        box.append(h('table', { class: 'table table-bordered table-sm w-auto mt-1' },
          h('thead', null, h('tr', null, h('th', { html: md(q.corner) }), (q.cols || []).map(c => h('th', { html: md(c) })))),
          h('tbody', null, (q.rows || []).map((r, ri) => h('tr', null, h('th', { html: md(r) }),
            (q.cols || []).map((_, ci) => h('td', { html: md((q.given || {})[ri + '|' + ci] || '..........') })))))));
      } else if (q.type === 'order') {
        box.append(h('ol', { class: 'ps-4' }, (q.items || []).map(it => h('li', { html: md(it.text) }))));
      } else if (q.type === 'cloze') {
        box.append(h('ul', { class: 'small ps-4' }, (q.blanks || []).map((b, bi) =>
          h('li', null, '[' + (bi + 1) + '] ' + b.choices.join(' / ')))));
      }
      if (withAnswers) {
        box.append(h('div', { class: 'alert alert-success py-2 px-3 mt-2 mb-0 small' },
          h('div', null, h('b', null, 'Đáp án: '), answerLabel(q)),
          q.solution ? h('div', { class: 'mt-1' }, h('b', null, 'Bài làm mẫu:'), h('div', { html: md(q.solution) })) : null,
          q.explanation ? h('div', { class: 'mt-1', html: md(q.explanation) }) : null,
          ansFigs.length ? U.figures(ansFigs) : null,
          q.ref ? h('div', { class: 'text-secondary mt-1' }, 'Nguồn: ' + q.ref) : null));
      }
      return box;
    });

    // Phiếu trả lời ở cuối bản đề thi (khi chưa kèm đáp án)
    let answerGrid = null;
    if (!withAnswers) {
      const cols = 4;
      const perCol = Math.ceil(questions.length / cols);
      const colEls = [];
      for (let c = 0; c < cols; c++) {
        const rows = [];
        for (let r = 0; r < perCol; r++) {
          const idx = c * perCol + r;
          if (idx >= questions.length) break;
          rows.push(h('tr', null, h('td', { class: 'text-center fw-bold', style: 'width:48px' }, String(idx + 1)), h('td', null, '')));
        }
        if (rows.length) {
          colEls.push(h('div', { class: 'col-3' },
            h('table', { class: 'table table-bordered table-sm mb-0' },
              h('thead', null, h('tr', null, h('th', { class: 'text-center' }, 'Câu'), h('th', null, 'Trả lời'))),
              h('tbody', null, rows))));
        }
      }
      answerGrid = h('div', { class: 'print-sheet-grid mt-4 pt-3 border-top' },
        h('h3', { class: 'mb-2' }, 'Phiếu trả lời'),
        h('div', { class: 'row g-2' }, colEls));
    }

    return h('div', { class: 'print-sheet card' }, h('div', { class: 'card-body' }, header, items, answerGrid));
  }

  window.Exporter = { download, toMarkdown, toJSON, buildPrintSheet, answerLabel };
})();
