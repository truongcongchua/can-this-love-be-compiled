/* Kiểm đáp án cho design/ch06-nang-cao.md. Chạy: node web/tools/check-ch06-nang-cao.js
   Mô phỏng đúng 8 quy tắc của thẻ K5 (design/ch06.md mục 3). Mỗi ký hiệu là 1 ký tự,
   chữ HOA là không kết thúc. */
let pass = 0, fail = 0;
function check(name, got, want) {
  const a = JSON.stringify(got), b = JSON.stringify(want);
  if (a === b) pass++;
  else { fail++; console.log('SAI  ' + name + '\n     được ' + a + '\n     cần  ' + b); }
}
const isNT = c => /[A-Z]/.test(c);
const grammar = rules => rules.map((r, i) => { const [l, rhs] = r.split('>'); return { l, rhs, p: i + 1 }; });

function run(G, w, limit = 100000) {
  const n = w.length, S = G[0].l, alts = A => G.filter(r => r.l === A);
  let s = 'q', i = 1, a = [], b = [S, '#'];
  const trace = [], codes = [];
  const txt = () => `(${s},${i},${a.map(x => x.t || x.l + (x.j + 1)).join('') || 'ε'},${b.join('') || 'ε'})`;
  trace.push(txt());
  const left = () => a.filter(x => !x.t).map(x => alts(x.l)[x.j].p).join('');
  while (trace.length <= limit) {
    let code;
    if (s === 'q') {
      const X = b[0];
      if (X === '#') {
        if (i === n + 1) { s = 't'; b = []; code = 'NHAN'; } else { s = 'b'; code = 'SAI'; }
      } else if (isNT(X)) { a.push({ l: X, j: 0 }); b.splice(0, 1, ...alts(X)[0].rhs); code = 'MR'; }
      else if (w[i - 1] === X) { a.push({ t: X }); b.shift(); i++; code = 'KHOP'; }
      else { s = 'b'; code = 'SAI'; }
    } else {
      const top = a[a.length - 1];
      if (top.t) { a.pop(); b.unshift(top.t); i--; code = 'LUI'; }
      else {
        const list = alts(top.l), len = list[top.j].rhs.length;
        if (top.j + 1 < list.length) { top.j++; b.splice(0, len, ...list[top.j].rhs); s = 'q'; code = 'THU'; }
        else if (a.length === 1 && i === 1) return { ok: false, trace, codes: codes.concat('LOI'), h: null };
        else { a.pop(); b.splice(0, len, top.l); code = 'LEN'; }
      }
    }
    codes.push(code); trace.push(txt());
    if (s === 't') return { ok: true, trace, codes, h: left() };
  }
  return { ok: null, trace, codes, h: null }; // không dừng trong giới hạn
}
const count = (r, c) => r.codes.filter(x => x === c).length;
const maxSaiPos = r => Math.max(...r.trace.filter(t => t.startsWith('(b')).map(t => +t.split(',')[1]));

/* Mọi phân tích trái của w (văn phạm không đệ quy trái). */
function parses(G, w) {
  const out = [];
  (function go(form, pos, h) {
    if (!form.length) { if (pos === w.length) out.push(h); return; }
    if (form.length > w.length * 3 + 6) return;
    const X = form[0];
    if (isNT(X)) G.filter(r => r.l === X).forEach(r => go([...r.rhs, ...form.slice(1)], pos, h + r.p));
    else if (w[pos] === X) go(form.slice(1), pos + 1, h);
  })([G[0].l], 0, '');
  return out;
}

/* Đệ quy xuống quay lui CỤC BỘ: mỗi lời gọi trả về ngay ở vế phải đầu tiên khớp (ngoài slide). */
function local(G, w) {
  function call(A, pos) {
    for (const r of G.filter(x => x.l === A)) {
      let p = pos, ok = true;
      for (const X of r.rhs) {
        if (isNT(X)) { p = call(X, p); if (p < 0) { ok = false; break; } }
        else if (w[p] === X) p++; else { ok = false; break; }
      }
      if (ok) return p;
    }
    return -1;
  }
  return call(G[0].l, 0) === w.length;
}

/* ---- q25: thứ tự vế phải ---- */
const M = grammar(['S>cAd', 'A>a', 'A>ab']);
const m = run(M, 'cabd');
check('q25 nhận', m.ok, true);
check('q25 h', m.h, '13');
check('q25 bản cục bộ từ chối', local(M, 'cabd'), false);
check('q25 đổi thứ tự, cục bộ nhận', local(grammar(['S>cAd', 'A>ab', 'A>a']), 'cabd'), true);
check('q25 có LUI và THU', [count(m, 'LUI'), count(m, 'THU')], [1, 1]);

/* ---- q26: S → aSa | aa ---- */
const D = grammar(['S>aSa', 'S>aa']);
const lens = f => [1, 2, 3, 4, 5, 6, 7, 8].filter(n => f('a'.repeat(n)));
check('q26 đầy đủ', lens(w => run(D, w).ok), [2, 4, 6, 8]);
check('q26 cục bộ', lens(w => local(D, w)), [2, 4, 8]);
check('q26 n=3, n=10', [run(D, 'aaa').ok, local(D, 'aaa'), local(D, 'a'.repeat(10))], [false, false, false]);
check('q26 h(a^6)', run(D, 'aaaaaa').h, '112');

/* ---- q27–q29: H ---- */
const H = grammar(['S>aTb', 'S>aTc', 'T>bT', 'T>d']);
const h1 = run(H, 'abbdc');
check('q28 nhận', [h1.ok, h1.h], [true, '2334']);
console.log('H/abbdc:\n' + h1.trace.map((t, k) => `${k + 1} ${t} ${h1.codes[k] || ''}`).join('\n'));

/* ---- q30: văn phạm nhập nhằng ---- */
const A = grammar(['S>aSbS', 'S>bSaS', 'S>']);
check('q30 hai phân tích', parses(A, 'abab').sort(), ['12333', '13133']);
check('q30 h trả về đầu tiên', run(A, 'abab').h, '12333');

/* ---- q31: tính dừng ---- */
const inputs = ['', 'a', 'b', 'c', 'aa', 'ab', 'ba', 'bb', 'cb', '()', '(', ')(', 'abb', 'aab', 'bab'];
const loops = G => inputs.some(w => run(G, w, 3000).ok === null);
check('q31 (a) S→aSb|aS|ε', loops(grammar(['S>aSb', 'S>aS', 'S>'])), false);
check('q31 (b) vòng đơn', loops(grammar(['S>A', 'S>a', 'A>S', 'A>b'])), true);
check('q31 (c) ngoặc', loops(grammar(['S>(S)S', 'S>'])), false);
check('q31 (d) ẩn sau A→ε', loops(grammar(['S>AB', 'A>', 'B>Sb', 'B>c'])), true);
check('q31 (e) aSS|b', loops(grammar(['S>aSS', 'S>b'])), false);

/* ---- q32: vị trí lỗi ---- */
const E = grammar(['S>i=E;', 'E>v+E', 'E>v']);
const e = run(E, 'i=v+;');
check('q32 từ chối', e.ok, false);
check('q32 i xa nhất ở b', maxSaiPos(e), 5);
check('q32 i cuối', e.trace.at(-1).split(',')[1], '1');
check('q32 số hình trạng', e.trace.length, 21);

/* ---- q33: thứ tự của vế ε ---- */
const P = grammar(['S>Ab', 'A>', 'A>aA']), Q = grammar(['S>Ab', 'A>aA', 'A>']);
const sum = (G, w) => { const r = run(G, w); return [r.ok, r.trace.length, r.h]; };
check('q33 aab', [sum(P, 'aab'), sum(Q, 'aab')], [[true, 13, '1332'], [true, 11, '1223']]);
check('q33 b', [sum(P, 'b'), sum(Q, 'b')], [[true, 5, '12'], [true, 7, '13']]);
check('q33 aa', [sum(P, 'aa'), sum(Q, 'aa')], [[false, 19, null], [false, 19, null]]);

/* ---- q34: nhân tử trái ---- */
const N = grammar(['S>abcd', 'S>abce']), F = grammar(['S>abcT', 'T>d', 'T>e']);
const st = (G, w) => { const r = run(G, w); return [r.trace.length, count(r, 'KHOP'), count(r, 'LUI')]; };
check('q34 abce', [st(N, 'abce'), st(F, 'abce')], [[15, 7, 3], [10, 4, 0]]);
check('q34 abcd', [st(N, 'abcd'), st(F, 'abcd')], [[7, 4, 0], [8, 4, 0]]);
check('q34 abcx', [st(N, 'abcx'), st(F, 'abcx')], [[17, 6, 6], [13, 3, 3]]);
check('q34 h(abce)', [run(N, 'abce').h, run(F, 'abce').h], ['2', '13']);

/* ---- q27: từ D1 suy ra i, D2, h ---- */
const at = h1.trace.find(t => t.includes(',S2aT1bT2,'));
check('q27 S2aT1bT2 không xuất hiện khi w=abbdc', at, undefined);
const h2 = run(H, 'abdc');
check('q27 hình trạng', h2.trace.includes('(q,3,S2aT1bT2,dc#)'), true);
check('q27 h', h2.h, '234');

/* ---- q28: hình trạng có / không có trong vết abbdc ---- */
for (const c of ['(b,5,S1aT1bT1bT2d,b#)', '(b,2,S1a,Tb#)', '(q,4,S2aT1bT1b,Tc#)'])
  check('q28 đúng ' + c, h1.trace.includes(c), true);
for (const c of ['(q,2,S2aT2,dc#)', '(q,4,S1aT1bT1bT2,bTb#)', '(q,1,S2,aTb#)'])
  check('q28 nhiễu ' + c, h1.trace.includes(c), false);

/* ---- q29: bất biến, kiểm trên mọi hình trạng của nhiều vết ---- */
const runs = [[H, 'abbdc'], [H, 'abb'], [M, 'cabd'], [D, 'aaaaaa'], [P, 'aab'], [A, 'abab'], [E, 'i=v+;']];
let inv1 = true, invLen = true, invNT = true;
for (const [G, w] of runs) for (const t of run(G, w).trace.slice(0, -1)) {
  const [, i, d1, d2] = t.slice(1, -1).match(/^(\w),(\d+),([^,]+),(.*)$/).slice(1);
  const tokens = d1 === 'ε' ? [] : d1.match(/[A-Z]\d|./g);
  const terms = tokens.filter(x => x.length === 1).join('');
  if (terms.length !== +i - 1 || terms !== w.slice(0, +i - 1)) inv1 = false;
  if (tokens.length !== +i - 1) invLen = false;
  if (!/^[A-Z#]/.test(d2)) invNT = false;
}
check('q29 ký hiệu kết thúc trong D1 = w[1..i-1]', inv1, true);
check('q29 nhiễu |D1| = i-1 sai', invLen, false);
check('q29 nhiễu D2 luôn mở đầu bằng không kết thúc sai', invNT, false);

/* ---- tl4 ---- */
const T = grammar(['S>Ac', 'A>aAb', 'A>a', 'A>']);
const t4 = run(T, 'aabc');
check('tl4', [t4.ok, t4.h, t4.trace.length], [true, '123', 21]);
check('tl4 số SAI THU LEN LUI', ['SAI', 'THU', 'LEN', 'LUI'].map(c => count(t4, c)), [3, 3, 1, 2]);
console.log(t4.trace.map((t, k) => (k + 1) + ' ' + t + ' ' + (t4.codes[k] || '')).join('\n'));

/* ---- tl5: khử đệ quy trái ---- */
const R = grammar(['E>nF', 'F>-nF', 'F>']);
const r5 = run(R, 'n-n');
console.log('tl5', r5.ok, r5.h, r5.trace.length);
console.log(r5.trace.map((t, k) => `${k + 1} ${t} ${r5.codes[k] || ''}`).join('\n'));
check('tl5 nhận', [r5.ok, r5.h, r5.trace.length], [true, '123', 10]);
check('tl5 gốc đệ quy trái lặp', run(grammar(['E>E-n', 'E>n']), 'n-n', 3000).ok, null);

/* ---- Đối chiếu file dữ liệu với mô phỏng ---- */
global.window = {};
require('../data/_registry.js'); global.DATA = window.DATA; require('../data/ch06.js');
const Q_ = id => DATA.chapters[6].questions.find(q => q.id === 'ch6-' + id);
const picked = q => q.options.filter(o => q.answer.includes(o.id)).map(o => o.text);
const bare = t => t.replace(/[`\s]/g, '').replace(/[₁₂₃]/g, c => ({ '₁': '1', '₂': '2', '₃': '3' }[c])).replace(/E'/g, 'F').replace(/−/g, '-');
check('dữ liệu: đủ 34 câu + 5 tự luận', [DATA.chapters[6].questions.filter(q => !q.essay).length, DATA.chapters[6].questions.filter(q => q.essay).length], [34, 5]);
for (const o of Q_('q28').options)
  check('dữ liệu q28 ' + o.id, h1.trace.includes(bare(o.text)), Q_('q28').answer.includes(o.id));
check('dữ liệu q27', Q_('q27').blanks.map(b => b.answer), ['3', 'dc#', '234']);
check('dữ liệu q30', picked(Q_('q30')), ['`' + run(A, 'abab').h + '`']);
check('dữ liệu q34', Object.values(Q_('q34').answer), [st(N, 'abce'), st(F, 'abce'), st(N, 'abcd'), st(F, 'abcd')].map(x => String(x[0])));
for (const [id, r] of [['tl4', t4], ['tl5', r5]]) {
  const rows = [...Q_(id).explanation.matchAll(/\((?:q|b|t),\d+,[^\n]*\)/g)].map(m => bare(m[0])).filter(x => x.split(',').length === 4);
  check('dữ liệu vết ' + id, rows.slice(-r.trace.length), r.trace);
}

console.log(`\n${pass} đúng, ${fail} sai`);
process.exit(fail ? 1 : 0);
