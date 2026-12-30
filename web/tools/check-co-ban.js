/* Kiểm đáp án tính toán của các câu mức 1–2 bổ sung (design/chNN-co-ban.md):  node web/tools/check-co-ban.js */
'use strict';
let ok = 0, bad = 0;
const S = a => [...a].sort().join(' ');
const eq = (id, got, want) => {
  const g = Array.isArray(got) || got instanceof Set ? S(got) : String(got), w = Array.isArray(want) ? S(want) : String(want);
  if (g === w) ok++; else { bad++; console.log('SAI', id, 'tính được [' + g + '], đáp án [' + w + ']'); }
};
/* Văn phạm: { A: ['x B', ''] }, ký hiệu cách nhau bởi dấu cách, '' là ε */
const G = o => Object.fromEntries(Object.entries(o).map(([A, r]) => [A, r.map(x => x.split(' ').filter(Boolean))]));
/* FIRST_k của xâu ký hiệu, tính lặp tới điểm bất động; phần tử là chuỗi các ký hiệu nối bằng dấu cách */
function firstK(g, k) {
  const F = {}; Object.keys(g).forEach(A => F[A] = new Set());
  const seq = a => a.reduce((acc, X) => {
    const n = new Set();
    acc.forEach(p => {
      const pl = p ? p.split(' ') : [];
      if (pl.length >= k) return n.add(p);
      (g[X] ? F[X] : [X]).forEach(q => n.add(pl.concat(q ? q.split(' ') : []).slice(0, k).join(' ')));
    });
    return n;
  }, new Set(['']));
  for (let ch = true; ch;) { ch = false; for (const A in g) g[A].forEach(r => seq(r).forEach(x => { if (!F[A].has(x)) { F[A].add(x); ch = true; } })); }
  return seq;
}
function followK(g, s, k) {
  const seq = firstK(g, k), W = {}; Object.keys(g).forEach(A => W[A] = new Set()); W[s].add('$');
  for (let ch = true; ch;) {
    ch = false;
    for (const A in g) g[A].forEach(r => r.forEach((X, i) => {
      if (!g[X]) return;
      seq(r.slice(i + 1)).forEach(p => W[A].forEach(f => {
        const x = (p ? p.split(' ') : []).concat(f.split(' ')).slice(0, k).join(' ');
        if (!W[X].has(x)) { W[X].add(x); ch = true; }
      }));
    }));
  }
  return W;
}
function table(g, s) {
  const seq = firstK(g, 1), W = followK(g, s, 1), M = {};
  for (const A in g) g[A].forEach(r => seq(r).forEach(a => (a ? [a] : [...W[A]]).forEach(t => (M[A + ',' + t] = M[A + ',' + t] || new Set()).add(r.join(' ')))));
  return M;
}
const isLL1 = (g, s) => Object.values(table(g, s)).every(c => c.size === 1);
function trace(g, s, w) {
  const M = table(g, s), st = [s, '#'], inp = [...w, '$'], log = [];
  for (;;) {
    const X = st[0], a = inp[0], c = st.join(' ') + ' | ' + inp.join(' ');
    if (X === '#' && a === '$') { log.push([c, 'accept']); return log; }
    if (g[X]) { const m = M[X + ',' + a]; if (!m) { log.push([c, 'error']); return log; } const r = [...m][0]; log.push([c, X + '→' + r]); st.splice(0, 1, ...r.split(' ').filter(Boolean)); }
    else if (X === a) { log.push([c, 'push']); st.shift(); inp.shift(); }
    else { log.push([c, 'error']); return log; }
  }
}
/* Mọi xâu kết thúc dài ≤ n */
function lang(g, s, n) {
  const out = new Set(), seen = new Set(), q = [[s]];
  while (q.length) {
    const f = q.shift(), i = f.findIndex(X => g[X]);
    if (i < 0) { if (f.length <= n) out.add(f.join(' ')); continue; }
    g[f[i]].forEach(r => { const x = [...f.slice(0, i), ...r, ...f.slice(i + 1)]; const key = x.join(' '); if (x.filter(X => !g[X]).length <= n && x.length <= n + 3 && !seen.has(key)) { seen.add(key); q.push(x); } });
  }
  return out;
}
const expr = G({ E: ["T E'"], "E'": ["+ T E'", ''], T: ["F T'"], "T'": ["* F T'", ''], F: ['( E )', 'id'] });

/* ---- Bài 3 ---- */
eq('ch3-q58', 'x = y + 10;'.match(/\w+|[^\s\w]/g).length, 6);
const prime = n => n > 1 && ![...Array(n).keys()].slice(2).some(d => n % d === 0);
eq('ch3-q59', [5, 4, 1, 0].map(prime), [true, false, false, false]);
const cat = lang(G({ C: ['N V'], N: ['D T'], V: ['bắt N'], D: ['mèo', 'chuột'], T: ['nhỏ'] }), 'C', 5);
eq('ch3-q60', ['chuột nhỏ bắt mèo nhỏ', 'mèo bắt chuột', 'mèo nhỏ bắt', 'bắt mèo nhỏ chuột nhỏ'].filter(x => cat.has(x)).join(), 'chuột nhỏ bắt mèo nhỏ');
eq('ch3-q64', Object.values({ S: ['- A', 'A'], A: ['B . B', 'B'], B: ['C B', 'C'], C: [...'0123456789'] }).flat().length, 16);

/* ---- Bài 7 ---- */
const lf = (a, b) => S(lang(G(a), 'S', 3)) === S(lang(G(b), 'S', 3));
const g56 = { S: ['a B', 'a C'], B: ['b'], C: ['c'] };
eq('ch7-q56 đúng', lf(g56, { ...g56, S: ["a S'"], "S'": ['B', 'C'] }) && isLL1(G({ ...g56, S: ["a S'"], "S'": ['B', 'C'] }), 'S'), true);
eq('ch7-q56 nhiễu 2', lf(g56, { ...g56, S: ["a S'"], "S'": ['B', 'C', ''] }), false);
eq('ch7-q56 nhiễu 3', isLL1(G({ ...g56, S: ["S' B", "S' C"], "S'": ['a'] }), 'S'), false);
eq('ch7-q56 nhiễu 4', lf(g56, { ...g56, S: ['a B C'] }), false);
const pre = rs => new Set(rs.map(r => r.split(' ')[0])).size < rs.length;
eq('ch7-q57', [['x y', 'x z'], ['id', 'id ( L )'], ['x y', 'z y'], ['+ T', '- T']].map(pre).join(), 'true,true,false,false');
const g20 = G({ S: ['a S b', 'c'] }), t20 = table(g20, 'S');
eq('ch7-q60', 5 * 4 - Object.keys(t20).length - 3 - 1, 14);
const v = trace(g20, 'S', [...'aacbb']);
eq('ch7-q61', v.find(x => x[0] === 'S b # | a c b b $')[1], 'S→a S b');
eq('ch7-q62', [v.filter(x => x[1] === 'push').length, v.filter(x => x[1].startsWith('S')).length].join(), '5,3');
eq('ch7-q64', firstK(G({ A: ['x B', ''], B: ['b'] }), 1)(['A']), ['x', '']);
eq('ch7-q65', firstK(G({ S: ['A y'], A: ['x', ''] }), 1)(['S']), ['x', 'y']);
eq('ch7-q66', followK(G({ S: ['( S )', 'x'] }), 'S', 1).S, ['$', ')']);
const t69 = table(G({ A: ['x', 'B'], B: ['y', 'z'] }), 'A');
eq('ch7-q69', Object.keys(t69).filter(k => k.startsWith('A,') && t69[k].has('B')), ['A,y', 'A,z']);
const te = table(expr, 'E');
eq('ch7-q70', Object.keys(te).filter(k => k.startsWith('T,') && te[k].has("F T'")), ['T,(', 'T,id']);
eq('ch7-q71', [...te["T',+"]].join('|'), '');
const ve = trace(expr, 'E', ['id', '*', 'id']), i72 = ve.findIndex(x => x[0] === "T' E' # | $");
eq('ch7-q72', ve[i72 + 1][0], "E' # | $");
eq('ch7-q73', [ve[i72 + 1][1], ve[i72 + 2][1]].join(), "E'→,accept");

/* ---- Bài 8 ---- */
const f2 = firstK({}, 2), f3 = firstK({}, 3);
eq('ch8-q43', f2(['a', 'b', 'c']), ['a b']);
eq('ch8-q44', f3(['a', 'b']), ['a b']);
eq('ch8-q45', firstK(G({ S: ['x S', 'y'] }), 2)(['S']), ['x x', 'x y', 'y']);
eq('ch8-q46', followK(G({ S: ['A x y'], A: ['z'] }), 'S', 2).A, ['x y']);
eq('ch8-q47', [1, 2, 3].find(k => 'abc'.slice(0, k) !== 'abd'.slice(0, k)), 3);
[1, 2, 3, 4].forEach(k => { const q = firstK(G({ L: ['L , id', 'id'] }), k); eq('ch8-q48 k=' + k, [...q(['L', ',', 'id'])].some(x => q(['id']).has(x) || k > 1 && x.startsWith('id')), true); });
eq('ch8-q50', isLL1(G({ A: ['x B', 'y C', 'z'], B: ['x', ''], C: ['y', ''] }), 'A'), true);
[['$'], ['y', '$'], ['x', '$'], ['x', 'y']].forEach((F, i) => eq('ch8-q51.' + i, !F.includes('x'), i < 2));
const F14 = { 86: ['NUM', 'CHAR', 'ID'], 87: ['ID'], 88: ['ID'], 89: ['('] };
eq('ch8-q54', Object.keys(F14).filter(a => Object.keys(F14).every(b => a === b || !F14[a].some(x => F14[b].includes(x)))), ['89']);

/* ---- Bài 9: mô phỏng rút gọn 2_Parser ---- */
function kpl(src, startFn) {
  const tk = src.split(' ').concat('EOF'); let i = 0; const n = {}, la = () => tk[i], calls = [];
  const REL = ['=', '!=', '<', '<=', '>', '>='], KW = ['BEGIN', 'END', 'IF', 'THEN', ';', 'EOF'];
  const F2 = ['+', '-', 'TO', 'DO', ')', ',', ...REL, '.)', ';', 'END', 'ELSE', 'THEN'];
  const die = m => { throw Error(m); }, isId = t => /^[a-z]\w*$/.test(t), isNum = t => /^\d+$/.test(t);
  const eat = t => (t === 'ID' ? isId(la()) : la() === t) ? i++ : die('missing ' + t);
  const f = {
    factor() { if (isNum(la())) i++; else if (isId(la())) i++; else if (la() === '(') { eat('('); r('expr'); eat(')'); } else die('ERR_INVALIDFACTOR'); },
    term() { r('factor'); r('term2'); },
    term2() { if (la() === '*' || la() === '/') { i++; r('factor'); r('term2'); } else if (!F2.includes(la())) die('ERR_INVALIDTERM'); },
    termW() { r('factor'); while (la() === '*' || la() === '/') { n.body = (n.body || 0) + 1; i++; r('factor'); } },
    expr() { r('term'); while (la() === '+' || la() === '-') { i++; r('term'); } },
    cond() { r('expr'); if (!REL.includes(la())) die('ERR_INVALIDCOMPARATOR'); i++; r('expr'); },
    ifHead() { eat('IF'); r('cond'); eat('THEN'); },
    group() { eat('BEGIN'); r('stmt'); while (la() === ';') { i++; r('stmt'); } eat('END'); },
    stmt() { if (la() === 'BEGIN') r('group'); else if (isId(la())) { i++; eat(':='); r('expr'); } else if (![';', 'END', 'ELSE'].includes(la())) die('ERR_INVALIDSTATEMENT'); },
    basic() { if (la() === 'INTEGER' || la() === 'CHAR') i++; else die('ERR_INVALIDBASICTYPE'); }
  };
  const r = k => { n[k] = (n[k] || 0) + 1; calls.push(k); f[k](); };
  let e = ''; try { r(startFn); } catch (x) { e = x.message; }
  return { n, e, calls, la: la() };
}
eq('ch9-q50', kpl('ARRAY', 'basic').e, 'ERR_INVALIDBASICTYPE');
eq('ch9-q51', kpl('BEGIN ; END', 'group').n.stmt, 2);
eq('ch9-q53', kpl('( a )', 'factor').calls.slice(0, 4).join('>'), 'factor>expr>term>factor');
eq('ch9-q56', kpl('a * b / c ;', 'term').n.term2, 3);
eq('ch9-q57', kpl('a + b', 'termW').n.body || 0, 0);
eq('ch9-q59', ['a = b', 'a + 1 >= 2', 'a', 'a < b < c'].map(c => !kpl('IF ' + c + ' THEN', 'ifHead').e).join(), 'true,true,false,false');
eq('ch9-q59 lỗi', kpl('IF a < b < c THEN', 'ifHead').e, 'missing THEN');

/* ===== Bài 10: mô hình kiểu (tr.32, 34, 41, 49, 51) ===== */
const kieu = s => { // chuỗi khai báo kiểu của mô hình → biểu thức kiểu
  let m; if ((m = /^array\[(\d+)\] of (.+)$/.exec(s))) return `array(1..${m[1]}, ${kieu(m[2])})`;
  return s[0] === '↑' ? `pointer(${kieu(s.slice(1))})` : s;
};
eq('ch10-q57', kieu('array[4] of ↑char'), 'array(1..4, pointer(char))');
const mod = (a, b) => a === 'int' && b === 'int' ? 'int' : 'type_error';
eq('ch10-q59', mod('int', 'char'), 'type_error');
const deref = t => (/^pointer\((.+)\)$/.exec(t) || [0, 'type_error'])[1];
eq('ch10-q61', [deref('pointer(t)'), deref('int')].join(), 't,type_error');
const lenhIf = (e, s1) => e === 'boolean' ? s1 : 'type_error';
eq('ch10-q62', lenhIf('boolean', 'type_error'), 'type_error');
{ // tr.27: val của T là con trực tiếp của nút E → E1 + T
  const t = '2 + 3 * 4'.split(' '); let i = 0, tVal;
  const T = () => { let v = +t[i++]; while (t[i] === '*') { i++; v *= +t[i++]; } return v; };
  let e = T(); while (t[i] === '+') { i++; tVal = T(); e += tVal; }
  eq('ch10-q64', tVal + ' ' + e, '12 14');
}
{ // phạm vi lồng nhau: mỗi khai báo vào phạm vi hiện hành, chương trình con mở phạm vi mới
  const st = [{ ten: 'T', o: {} }], all = {}, add = (n, k) => { st[st.length - 1].o[n] = k; };
  const look = n => { for (let i = st.length - 1; i >= 0; i--) if (n in st[i].o) return st[i].o[n]; return null; };
  const vao = n => { add(n, 'proc'); st.push({ ten: n, o: {} }); }, ra = () => { const s = st.pop(); all[s.ten] = Object.keys(s.o); };
  add('TONG', 'INTEGER'); vao('XULY'); add('SO', 'INTEGER'); add('KT', 'CHAR'); vao('TINH'); add('N', 'INTEGER'); ra(); ra();
  eq('ch10-q54', all.XULY, ['SO', 'KT', 'TINH']);
  add('X', 'INTEGER'); vao('Q'); add('X', 'CHAR'); const trong = look('X'); ra();
  eq('ch10-q52', trong + '>' + look('X'), 'CHAR>INTEGER');
}

/* ===== Bài 11: sinh mã ba địa chỉ theo thứ tự ưu tiên ===== */
function ba(expr, dich) {
  const t = expr.split(' '), code = []; let i = 0, n = 0;
  const LV = [['or'], ['and'], ['+', '-'], ['*', '/']];
  const tmp = r => { const v = 't' + (++n); code.push(v + ' := ' + r); return v; };
  const go = k => {
    if (k === LV.length) { const x = t[i++]; if (x === 'not') return tmp('not ' + go(k)); if (x === '(') { const v = go(0); i++; return v; } return x; }
    let a = go(k + 1); while (LV[k].includes(t[i])) { const op = t[i++]; a = tmp(a + ' ' + op + ' ' + go(k + 1)); } return a;
  };
  const v = go(0); if (dich) code.push(dich + ' := ' + v); return { code, n, v };
}
eq('ch11-q47', ba('p - q / r', 'm').code.join('; '), 't1 := q / r; t2 := p - t1; m := t2');
eq('ch11-q48', ba('a * b + c', 'x').n, 2);
eq('ch11-q49', ba('( a )').n + ba('( a )').v, '0a');
eq('ch11-q55', ba('not a and b or c').code.join('; '), 't1 := not a; t2 := t1 and b; t3 := t2 or c');
{ const b3 = [['+', 'a', 'b'], ['*', 0, 'c']], xem = k => typeof k === 'number' ? '(' + b3[k].slice(1).map(xem).join(' ' + b3[k][0] + ' ') + ')' : k;
  eq('ch11-q51', xem(1), '((a + b) * c)'); }
eq('ch11-q44', [...'abc'].map(x => 'param ' + x).concat('call p, 3').length, 4);

/* ===== Bài 12 ===== */
const mau = [-7, -1, 0, 1, 3, 10], giu = f => mau.every(y => f(y) === y);
eq('ch12-q38', [y => y + 0, y => y * 1, y => y / 1, y => y * 0, y => 0 - y, y => y + 1].map(giu).join(), 'true,true,true,false,false,false');
eq('ch12-q39', [3, 8, 4, -3].map(k => mau.every(y => (k > 0 ? y << k : y >> -k) === y * 8)).join(), 'true,false,false,false');
/* lệnh: chuỗi; "goto (n)" là nhảy. Trả về các lệnh đầu */
const dau = L => { const s = new Set([1]); L.forEach((x, i) => { const m = /goto \((\d+)\)/.exec(x); if (m) { s.add(+m[1]); if (i + 2 <= L.length) s.add(i + 2); } }); return [...s].sort((a, b) => a - b); };
{ const L = Array(12).fill('x := 1'); L[6] = 'goto (3)'; eq('ch12-q43', dau(L).filter(x => x !== 1).join(), '3,8'); }
eq('ch12-q44', dau(['i := 1', 'x := x * i', 'i := i + 1', 'if i <= 5 goto (2)', 'y := x']).join(), '1,2,5');
{ const L = Array(30).fill('x := 1'); [[8, 5], [12, 9], [13, 23], [22, 5]].forEach(([a, b]) => { L[a - 1] = `if goto (${b})`; }); eq('ch12-q49', dau(L).join(), '1,5,9,13,14,23'); }
{ let i = 3, t = 4 * i, dung = true; for (let k = 0; k < 5; k++) { i += 2; t += 8; dung = dung && t === 4 * i; } eq('ch12-q50', dung, true); }
{ const chay = L => { const e = { j: 3, p: { 12: 'v' }, q: {} }; L(e); return JSON.stringify(e.q); };
  const goc = chay(e => { const t1 = e.j * 4, t2 = e.p[t1], t3 = e.j * 4; e.q[t3] = t2; });
  eq('ch12-q45', chay(e => { const t1 = e.j * 4, t2 = e.p[t1]; e.q[t1] = t2; }) === goc && chay(e => { const t1 = e.j * 4, t2 = e.p[t1]; e.q[e.j] = t2; }) !== goc, true); }

/* ===== Bài 13: máy ngăn xếp (tr.11–15, 29) ===== */
function vm(code, m) {
  const s = m.s || {}; let t = m.t, b = m.b || 0; const base = p => { let x = b; while (p-- > 0) x = s[x + 3]; return x; };
  const hai = f => { t--; s[t] = f(s[t], s[t + 1]); };
  code.split(';').map(x => x.trim()).forEach(x => {
    const [op, a] = x.split(' '), [p, q] = (a || '').includes(',') ? a.split(',').map(Number) : [0, +a];
    ({ LA() { s[++t] = base(p) + q; }, LV() { const v = s[base(p) + q]; s[++t] = v; }, LC() { s[++t] = q; }, INT() { t += q; }, DCT() { t -= q; },
      ST() { s[s[t - 1]] = s[t]; t -= 2; }, CV() { s[t + 1] = s[t]; t++; }, NEG() { s[t] = -s[t]; }, AD() { hai((u, v) => u + v); }, SB() { hai((u, v) => u - v); },
      ML() { hai((u, v) => u * v); }, GT() { hai((u, v) => +(u > v)); }, CALL() { s[t + 2] = b; s[t + 4] = base(p); b = t + 1; } })[op]();
  });
  return { s, t, b };
}
eq('ch13-q41', vm('INT 4; DCT 1', { t: 6 }).t, 9);
{ const r = vm('CV', { t: 5, s: { 5: 9 } }); eq('ch13-q44', [r.t, r.s[6], r.s[5]].join(), '6,9,9'); }
eq('ch13-q45', ['NEG', 'AD', 'CV', 'LC 1'].map(x => vm(x, { t: 5, s: { 4: 1, 5: 2 } }).t - 5).join(), '0,-1,1,1');
{ const r = vm('GT', { t: 5, s: { 4: 3, 5: 8 } }); eq('ch13-q46', r.t + ',' + r.s[4], '4,0'); }
{ const thu = c => { const r = vm(c, { t: 5, s: { 4: 4711, 5: 6 } }); return r.s[5] === 4711 && r.s[4] === 4711 && r.t === 5; };
  eq('ch13-q47', ['LA 0,5; LV 0,4; ST', 'LV 0,5; LV 0,4; ST', 'LA 0,5; LA 0,4; ST', 'LV 0,4; LA 0,5; ST'].map(thu).join(), 'true,false,false,false'); }
eq('ch13-q48', (r => r.t + ',' + r.s[6])(vm('LV 0,4; LV 0,5; LC 2; ML; SB', { t: 5, s: { 4: 20, 5: 3 } })), '6,14');
{ // P (bản hoạt động ở 10) nằm trực tiếp trong chương trình chính (bản hoạt động ở 0), g ở offset 5
  const s = { 5: 77, 13: 0, 15: 1 }, dinh = c => { const r = vm(c, { t: 16, b: 10, s: { ...s } }); return r.s[17]; };
  eq('ch13-q52', [dinh('LV 1,5'), dinh('LV 0,5'), dinh('LA 1,5')].join(), '77,1,5'); }
{ const r = vm('INT 4; LC 1; LC 2; DCT 6', { t: 5 }); eq('ch13-q54', r.t, 5); const c = vm('CALL 0,1', { t: r.t, s: r.s }); eq('ch13-q55', c.b, 6); eq('ch13-q54 tham số ở offset 4, 5', [r.s[c.b + 4], r.s[c.b + 5]].join(), '1,2'); }
eq('ch13-q56', 4 + 2 + 1, 7);

/* ===== Bài 2: tập luật tr.5 ===== */
eq('ch2-q36', 'dem := dem + so'.split(' ').filter(t => /^[a-z]\w*$/i.test(t)).length, 3);
{ // mỗi bước phải thay đúng một vế phải bằng vế trái
  const L = [['A', 'id := E'], ['E', 'E + E'], ['E', 'E * E'], ['E', 'id'], ['E', 'num']];
  const rut = x => { const r = new Set(), t = x.split(' '); L.forEach(([v, p]) => { const k = p.split(' ').length; for (let i = 0; i + k <= t.length; i++) if (t.slice(i, i + k).join(' ') === p) r.add([...t.slice(0, i), v, ...t.slice(i + k)].join(' ')); }); return r; };
  const B = ['id := id + num', 'id := E + num', 'id := E + E', 'id := E', 'A'], hv = [];
  const di = (d, con) => { if (!con.length) return hv.push(d.join('>')); con.forEach(x => { if (rut(d[d.length - 1]).has(x)) di([...d, x], con.filter(y => y !== x)); }); };
  B.forEach(x => di([x], B.filter(y => y !== x)));
  eq('ch2-q37 chỉ có một thứ tự đúng', hv.join('|'), B.join('>'));
  const demE = t => t.length === 1 ? 1 : 1 + demE(t.slice(0, 1)) + demE(t.slice(2)); // E của vế phải, một toán tử
  eq('ch2-q38', demE(['id', '*', 'num']), 3);
}

/* ===== Bài 4: luật KPL chép từ slide tr.10–13 ===== */
{ const ve = { Params: ['( Param Params2 )', ''], ElseSt: ['ELSE Statement', ''], Statement: ['AssignSt', 'CallSt', 'GroupSt', 'IfSt', 'WhileSt', 'ForSt', ''], Condition: ['Expression Condition2'], VarDecl: ['ID : Type ;'] };
  eq('ch4-q38', Object.values(ve).map(r => r.includes('') ? 'CO' : 'KHONG').join(), 'CO,CO,CO,KHONG,KHONG'); }
eq('ch4-q40', ['x', 'xzz', 'xyz', 'xyyz', 'yz'].map(w => /^xy?z*$/.test(w)).join(), 'true,true,true,false,false');
{ const th = /^PROCEDURE \w+\((VAR )?\w+ : (INTEGER|CHAR)(; (VAR )?\w+ : (INTEGER|CHAR))*\);$/;
  eq('ch4-q43', ['PROCEDURE P(VAR X : INTEGER; Y : CHAR);', 'PROCEDURE P(X : INTEGER, Y : CHAR);', 'PROCEDURE P(X, Y : INTEGER);', 'PROCEDURE P(X : INTEGER; Y : CHAR) : INTEGER;'].map(x => th.test(x)).join(), 'true,false,false,false'); }

/* ===== Bài 5 ===== */
eq('ch5-q44', [...'abaa'].reduce((q, c) => q === 3 ? 3 : c === 'a' ? q + 1 : 0, 0), 2);
eq('ch5-q45', 'End.'.indexOf('.') + 1, 4);
{ const tk = 'begin end if then while do call const var procedure program type function of integer char else for to array'.split(' ');
  const nhu = (a, b) => tk.includes(a.toLowerCase()) ? a.toLowerCase() === b.toLowerCase() : a === b;
  eq('ch5-q46', [['Begin', 'BEGIN'], ['Tong', 'TONG'], ['while', 'WhiLe'], ['a1', 'A1']].map(x => nhu(...x)).join(), 'true,false,true,false');
  eq('ch5-q47', ['x9', 'Tong2So', '9x', 'tong_2', 'SoLuongSinhVienK66'].map(x => /^[a-z][a-z0-9]*$/i.test(x) && x.length <= 15).join(), 'true,true,false,false,false');
  eq('ch5-q47 độ dài', 'SoLuongSinhVienK66'.length, 18); }
eq('ch5-q54', ['007', '-7', '3.5', ''].map(x => /^[0-9]+$/.test(x)).join(), 'true,false,false,false');
eq('ch5-q55', /^[a-zA-Z][a-zA-Z0-9]*$/.test('a'.repeat(16)), true);
eq('ch5-q56', ['ac', 'bc', 'a', 'abc'].map(x => /^(a|b)c$/.test(x)).join(), 'true,true,false,false');
eq('ch5-q57', ['', 'ab', 'abab', 'aabb', 'aba'].map(x => /^(ab)*$/.test(x)).join(), 'true,true,true,false,false');

/* ===== Bài 6: giải thuật quay lui (tr.15–22) ===== */
function lui(g, s, w) { // g: { S: ['aSb', 'c'] }; chữ hoa là ký hiệu không kết thúc
  const so = {}; let p = 0; for (const A in g) g[A].forEach((r, i) => { so[A + (i + 1)] = ++p; });
  let st = 'q', i = 1, d1 = [], d2 = [s]; const vet = [], ghi = () => vet.push(`(${st}, ${i}, ${d1.join('') || 'ε'}, ${st === 't' ? 'ε' : d2.join('') + '#'})`);
  ghi();
  for (let k = 0; k < 5000 && st !== 't'; k++) {
    if (st === 'q') {
      if (!d2.length) st = i === w.length + 1 ? 't' : 'b';
      else if (g[d2[0]]) { const A = d2.shift(); d1.push(A + 1); d2.unshift(...g[A][0]); }
      else if (d2[0] === w[i - 1]) { d1.push(d2.shift()); i++; } else st = 'b';
    } else {
      const x = d1.pop(); if (x === undefined) return { ok: false, vet };
      if (x.length === 1) { d2.unshift(x); i--; }
      else { const A = x[0], j = +x.slice(1); d2.splice(0, g[A][j - 1].length); if (g[A][j] !== undefined) { d1.push(A + (j + 1)); d2.unshift(...g[A][j]); st = 'q'; } else d2.unshift(A); }
    }
    ghi();
  }
  return { ok: st === 't', i, vet, h: d1.map(x => so[x] || '').join('') };
}
eq('ch6 đối chứng tr.21–22', (r => r.vet.length + ' ' + r.h)(lui({ S: ['aSb', 'c'] }, 'S', 'aacbb')), '12 112');
eq('ch6-q43', (r => r.vet[r.vet.length - 1] + ' ' + r.h)(lui({ S: ['AB'], A: ['a', 'c'], B: ['b'] }, 'S', 'cb')), '(t, 3, S1A2cB1b, ε) 134');
eq('ch6-q45', lui({ S: ['aSb', 'c'] }, 'S', 'aaacbbb').i, 8);
{ const v = lui({ S: ['aBc'], B: ['b'] }, 'S', 'abc').vet; eq('ch6-q46', v.includes('(q, 2, S1a, Bc#)'), true); }
{ const v = lui({ S: ['abc'] }, 'S', 'abc').vet; eq('ch6-q47', v[v.indexOf('(q, 2, S1a, bc#)') + 1], '(q, 3, S1ab, c#)'); }
eq('ch6-q48', lui({ S: ['bA', 'a'], A: ['a'] }, 'S', 'a').vet[1], '(q, 1, S1, bA#)');
eq('ch6-q50', lui({ S: ['aSb', 'c'] }, 'S', 'aaaaacbbbbb').h.length, 6);
eq('ch6-q51', [['Sb', 'a'], ['bS', 'a'], ['aSb', 'c'], ['ab', 'ac']].map(r => lui({ S: r }, 'S', 'zz').vet.length > 5000).join(), 'true,false,false,false');

console.log(ok + ' kiểm tra đúng, ' + bad + ' sai');
process.exit(bad ? 1 : 0);
