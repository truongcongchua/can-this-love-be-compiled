/* Kiểm tra lại đáp án tính toán của web/data/ch03.js:  node web/tools/check-ch03.js */
'use strict';
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); else console.log('  ok  ' + m); };

// Văn phạm: { start, rules: { NT: [[sym,...], ...] } }, ký hiệu dạng token; [] là ε.
function G(start, spec) {
  const rules = {};
  for (const [lhs, rhs] of Object.entries(spec)) rules[lhs] = rhs.split('|').map(s => s.trim() === 'ε' ? [] : s.trim().split(/\s+/));
  return { start, rules };
}
const isNT = (g, s) => s in g.rules;
function minLen(g) {
  const m = {}; for (const k in g.rules) m[k] = Infinity;
  let ch = true;
  while (ch) { ch = false;
    for (const k in g.rules) for (const r of g.rules[k]) {
      const v = r.reduce((a, s) => a + (isNT(g, s) ? m[s] : 1), 0);
      if (v < m[k]) { m[k] = v; ch = true; } } }
  return m;
}
function lang(g, n) { // mọi xâu có độ dài ≤ n (đơn vị = token)
  const ml = minLen(g), out = new Set(), seen = new Set();
  (function go(form) {
    const key = form.join(' '); if (seen.has(key)) return; seen.add(key);
    if (form.reduce((a, s) => a + (isNT(g, s) ? ml[s] : 1), 0) > n) return;
    const i = form.findIndex(s => isNT(g, s));
    if (i < 0) { out.add(form.join(' ')); return; }
    for (const r of g.rules[form[i]]) go([...form.slice(0, i), ...r, ...form.slice(i + 1)]);
  })([g.start]);
  return out;
}
function trees(g, w) { // số suy dẫn trái = số cây
  const W = w.split(/\s+/), ml = minLen(g), memo = new Map();
  function go(form) {
    const key = form.join(' '); if (memo.has(key)) return memo.get(key);
    let res = 0;
    const i = form.findIndex(s => isNT(g, s));
    const pre = i < 0 ? form : form.slice(0, i);
    const pm = pre.every((s, k) => W[k] === s);
    const need = form.reduce((a, s) => a + (isNT(g, s) ? ml[s] : 1), 0);
    if (pm && need <= W.length) {
      if (i < 0) res = form.length === W.length ? 1 : 0;
      else for (const r of g.rules[form[i]]) res += go([...form.slice(0, i), ...r, ...form.slice(i + 1)]);
    }
    memo.set(key, res); return res;
  }
  return go([g.start]);
}
function checkDeriv(g, steps) { // trả {valid, left, right}
  let valid = true, left = true, right = true;
  for (let k = 0; k + 1 < steps.length; k++) {
    const a = steps[k], b = steps[k + 1];
    const nts = a.map((s, i) => isNT(g, s) ? i : -1).filter(i => i >= 0);
    const okIdx = nts.filter(i => g.rules[a[i]].some(r => [...a.slice(0, i), ...r, ...a.slice(i + 1)].join(' ') === b.join(' ')));
    if (!okIdx.length) { valid = false; break; }
    if (!okIdx.includes(nts[0])) left = false;
    if (!okIdx.includes(nts[nts.length - 1])) right = false;
  }
  return { valid, left: valid && left, right: valid && right };
}
const tok = s => s.match(/id|num|[A-Z]'?|\S/g) || [];
const seq = (str) => str.split('⇒').map(s => tok(s.trim()));
const same = (g1, g2, n) => { const a = [...lang(g1, n)].sort().join('|'), b = [...lang(g2, n)].sort().join('|'); return a === b; };

const digits = '0|1|2|3|4|5|6|7|8|9';
const NUM = G('S', { S: '- A | A', A: 'B . B | B', B: 'C B | C', C: digits.split('|').join(' | ') });

console.log('Văn phạm số thực');
{ const d = checkDeriv(NUM, seq('S ⇒ A ⇒ B.B ⇒ B.C ⇒ C.C ⇒ 7.C ⇒ 7.5'));
  ok(d.valid && !d.left && !d.right, 'q11: hợp lệ, không trái, không phải'); }
{ const d = checkDeriv(NUM, seq('S ⇒ -A ⇒ -B.B ⇒ -CB.B ⇒ -1B.B ⇒ -1C.B ⇒ -12.B ⇒ -12.C ⇒ -12.5'));
  ok(d.left, 'q15: suy dẫn trái -12.5'); }
{ const L = lang(NUM, 6), has = s => L.has(tok(s).join(' '));
  ok(has('-3.14') && has('007') && !has('3.') && !has('.5') && !has('--1') && !has('1.2.3'), 'q16: thuộc L(G)'); }
{ const s = seq('S ⇒ -A ⇒ -B.B ⇒ -CB.B ⇒ -4B.B ⇒ -4C.B ⇒ -40.B ⇒ -40.CB ⇒ -40.2B ⇒ -40.2C ⇒ -40.25');
  ok(checkDeriv(NUM, s).left && s.length - 1 === 10, 'tl1: suy dẫn trái 10 bước');
  const r = seq('S ⇒ -A ⇒ -B.B ⇒ -B.CB ⇒ -B.CC ⇒ -B.C5 ⇒ -B.25 ⇒ -CB.25 ⇒ -CC.25 ⇒ -C0.25 ⇒ -40.25');
  ok(checkDeriv(NUM, r).right && r.length - 1 === 10, 'tl1: suy dẫn phải 10 bước'); }
{ ok(!checkDeriv(NUM, seq('S ⇒ -A ⇒ -B.B ⇒ -C.B ⇒ -3.B ⇒ -3.BC')).valid, 'slide tr.17 dùng B → BC: không hợp lệ');
  const d1 = checkDeriv(NUM, seq('S ⇒ -A ⇒ -B.B ⇒ -C.B ⇒ -3.B ⇒ -3.CB ⇒ -3.1B ⇒ -3.1C ⇒ -3.14'));
  const d2 = checkDeriv(NUM, seq('S ⇒ -A ⇒ -B.B ⇒ -B.CB ⇒ -B.CC ⇒ -B.C4 ⇒ -B.14 ⇒ -C.14 ⇒ -3.14'));
  ok(d1.left && d2.right, 'K4: ví dụ đã sửa');
  ok(['-3.14', '007', '12.5'].every(w => trees(NUM, tok(w).join(' ')) === 1), 'q13: văn phạm số thực không nhập nhằng (mẫu)'); }

console.log('Ngoặc S → SS | (S) | ε');
const PAR = G('S', { S: 'S S | ( S ) | ε' });
ok(checkDeriv(PAR, seq('S ⇒ SS ⇒ (S)S ⇒ ((S))S ⇒ (())S ⇒ (())(S) ⇒ (())()')).left, 'q17: suy dẫn trái (())()');
ok(checkDeriv(PAR, seq('S ⇒ SS ⇒ SSS ⇒ (S)SS ⇒ ()SS ⇒ ()(S)S ⇒ ()()S ⇒ ()()(S) ⇒ ()()()')).left, 'tl2: suy dẫn trái a');
ok(checkDeriv(PAR, seq('S ⇒ SS ⇒ (S)S ⇒ ()S ⇒ ()SS ⇒ ()(S)S ⇒ ()()S ⇒ ()()(S) ⇒ ()()()')).left, 'tl2: suy dẫn trái b');
ok(!checkDeriv(PAR, seq('S ⇒ SS ⇒ S(S)')).left, 'tl2: c không phải suy dẫn trái');

console.log('Biểu thức nhập nhằng');
const AMB = G('E', { E: 'E + E | E * E | ( E ) | id' });
ok(trees(AMB, 'id * id + id') === 2, 'q20: id*id+id có 2 cây');
const q20 = s => checkDeriv(AMB, seq(s));
ok(q20('E ⇒ E + E ⇒ E * E + E ⇒ id * E + E ⇒ id * id + E ⇒ id * id + id').left, 'q20 a trái');
ok(q20('E ⇒ E * E ⇒ id * E ⇒ id * E + E ⇒ id * id + E ⇒ id * id + id').left, 'q20 b trái');
{ const c = q20('E ⇒ E + E ⇒ E + id ⇒ E * E + id ⇒ id * E + id ⇒ id * id + id'); ok(c.valid && !c.left, 'q20 c hợp lệ nhưng không trái'); }
{ const d = q20('E ⇒ E * E ⇒ E * E + E ⇒ id * E + E ⇒ id * id + E ⇒ id * id + id'); ok(d.valid && !d.left, 'q20 d hợp lệ nhưng không trái'); }

const ETF = G('E', { E: 'E + T | T', T: 'T * F | F', F: '( E ) | id' });
const ETF2 = G('E', { E: "T E'", "E'": "+ T E' | ε", T: "F T'", "T'": "* F T' | ε", F: '( E ) | id' });
const ETFbad = G('E', { E: "T E'", "E'": "+ T E' | T", T: "F T'", "T'": "* F T' | F", F: '( E ) | id' });
ok(same(AMB, ETF, 7) && same(ETF, ETF2, 7), 'q22: E/T/F và bản khử đệ quy trái cùng ngôn ngữ');
ok(['id + id * id', 'id + id + id', 'id * id * id', '( id + id ) * id'].every(w => trees(ETF, w) === 1 && trees(ETF2, w) === 1), 'q22: E/T/F không nhập nhằng (mẫu)');
{ const L = [...lang(ETFbad, 4)]; ok(!L.includes('id') && L.length === 1 && L[0] === 'id id id id', 'q21: bản chép sai không sinh id; ngắn nhất id id id id'); }
{ const b = G('E', { E: 'E * T | T', T: 'T + F | F', F: '( E ) | id' });
  const c = G('E', { E: 'E + E | T', T: 'T * T | F', F: '( E ) | id' });
  const d = G('E', { E: 'T + E | T * E | T', T: '( E ) | id' });
  ok(same(AMB, b, 7) && same(AMB, c, 7) && same(AMB, d, 7), 'q22 p1: các phương án cùng ngôn ngữ');
  ok(trees(b, 'id + id * id') === 1 && trees(c, 'id + id + id') === 2 && trees(d, 'id + id * id') === 1, 'q22 p1: b, d không nhập nhằng; c nhập nhằng'); }

console.log('Khử đệ quy trái');
const eq = (name, g1, g2, n = 6) => ok(same(g1, g2, n), name);
const neq = (name, g1, g2, n = 6) => ok(!same(g1, g2, n), name);
const q18 = G('A', { A: 'A b | A c | d' });
eq('q18', q18, G('A', { A: "d A'", "A'": "b A' | c A' | ε" }));
const q19 = G('S', { S: 'S 0 | S 1 | 1' });
eq('q19 a', q19, G('S', { S: "1 S'", "S'": "0 S' | 1 S' | ε" }));
neq('q19 b sai', q19, G('S', { S: "1 S'", "S'": "0 S' | 1 S'" }));
neq('q19 c sai', q19, G('S', { S: "S' 1", "S'": "0 S' | 1 S' | ε" }));
neq('q19 d sai', q19, G('S', { S: "1 S' | S 0", "S'": "1 S' | ε" }));
const q31 = G('A', { A: 'A a | b | c' });
eq('q31 a', q31, G('A', { A: "b A' | c A'", "A'": "a A' | ε" }));
neq('q31 b sai', q31, G('A', { A: "b A' | c", "A'": "a A' | ε" }));
neq('q31 c sai', q31, G('A', { A: "b | c | A'", "A'": "a A' | ε" }));
neq('q31 d sai', q31, G('A', { A: "b A' | c A'", "A'": "a A'" }));
eq('q32', G('A', { A: 'A b | ε' }), G('A', { A: "A'", "A'": "b A' | ε" }));
ok(same(G('S', { S: 'a S b | ε' }), G('S', { S: 'a S b | ε' }), 6) && [...lang(G('S', { S: 'a S b | ε' }), 6)].sort().join('|') === ['', 'a b', 'a a b b', 'a a a b b b'].sort().join('|'), 'q33: aⁿbⁿ');
{ const g = G('S', { S: 'A a | b', A: 'S c | d' });
  eq('q23: thế rồi khử', g, G('S', { S: "d a S' | b S'", "S'": "c a S' | ε" }), 9); }
const tl3 = G('E', { E: 'E - T | T', T: 'T / F | F', F: '( E ) | num' });
eq('tl3 a', tl3, G('E', { E: "T E'", "E'": "- T E' | ε", T: "F T'", "T'": "/ F T' | ε", F: '( E ) | num' }), 7);
neq('tl3 c sai', tl3, G('E', { E: "T E'", "E'": "- T | ε", T: "F T'", "T'": "/ F | ε", F: '( E ) | num' }), 7);
const tl4A = G('A', { A: 'A x | A y | c | d' });
eq('tl4 A', tl4A, G('A', { A: "c A' | d A'", "A'": "x A' | y A' | ε" }));
neq('tl4 A c sai', tl4A, G('A', { A: "c A' | d A'", "A'": "x y A' | ε" }));
eq('tl4 B', G('B', { B: 'B z | ε' }), G('B', { B: "B'", "B'": "z B' | ε" }));
{ const L = lang(tl4A, 4); ok(L.has('c') && L.has('d x y') && L.has('c y y x') && !L.has('x c') && !L.has('c d'), 'tl4: xâu sinh từ A'); }

console.log('Nhập nhằng sau khử đệ quy trái');
const q24 = G('S', { S: 'a S | S a | a' }), q24n = G('S', { S: "a S S' | a S'", "S'": "a S' | ε" });
ok(trees(q24, 'a') === 1 && trees(q24, 'a a') === 2, 'q24 p1: aa ngắn nhất có 2 cây');
eq('q24 p2', q24, q24n);
ok(trees(q24n, 'a') === 1 && trees(q24n, 'a a') === 2, 'q24 p3: văn phạm mới vẫn 2 cây cho aa');
const tl5 = G('S', { S: 'S S | a' }), tl5n = G('S', { S: "a S'", "S'": "S S' | ε" });
ok(trees(tl5, 'a a') === 1 && trees(tl5, 'a a a') === 2, 'tl5 p1: aaa ngắn nhất có 2 cây');
eq('tl5 p2', tl5, tl5n);
ok(trees(tl5n, 'a a') === 1 && trees(tl5n, 'a a a') === 2, 'tl5 p3: văn phạm mới: aa 1 cây, aaa 2 cây');

console.log('Mở rộng - và /');
{ const base = G('E', { E: 'E + E | E - E | E * E | E / E | ( E ) | id' });
  const a = G('E', { E: 'E + T | E - T | T', T: 'T * F | T / F | F', F: '( E ) | id' });
  const b = G('E', { E: 'T + E | T - E | T', T: 'F * T | F / T | F', F: '( E ) | id' });
  const c = G('E', { E: 'E + E | E - E | T', T: 'T * T | T / T | F', F: '( E ) | id' });
  ok(same(base, a, 5) && same(base, b, 5) && same(base, c, 5), 'q34: a, b, c cùng ngôn ngữ');
  ok(trees(a, 'id - id - id') === 1 && trees(b, 'id - id - id') === 1 && trees(c, 'id - id - id') === 2, 'q34: a, b không nhập nhằng; c nhập nhằng'); }

/* ======================= ĐỀ NÂNG CAO (design/ch03-nang-cao.md) ======================= */
// Cây suy dẫn dựng theo khoảng (ký hiệu, i, j); văn phạm không được có vòng A ⇒+ A.
function parses(g, w) {
  const W = w.split(/\s+/), memo = new Map(), busy = new Set();
  function sym(A, i, j) {
    if (!isNT(g, A)) return (j === i + 1 && W[i] === A) ? [A] : [];
    const k = A + '@' + i + ',' + j; if (memo.has(k)) return memo.get(k);
    if (busy.has(k)) return []; busy.add(k);
    const out = [];
    g.rules[A].forEach((r, ri) => seqP(r, 0, i, j).forEach(kids => out.push({ A, r: ri, kids })));
    busy.delete(k); memo.set(k, out); return out;
  }
  function seqP(r, p, i, j) {
    if (p === r.length) return i === j ? [[]] : [];
    const out = [];
    for (let m = i; m <= j; m++) {
      const a = sym(r[p], i, m); if (!a.length) continue;
      const b = seqP(r, p + 1, m, j); for (const x of a) for (const y of b) out.push([x, ...y]);
    }
    return out;
  }
  return sym(g.start, 0, W.length);
}
// Viết cây dạng ngoặc đầy đủ, bỏ các nút chỉ có một con
const bracket = t => typeof t === 'string' ? t : (t.kids.length === 1 ? bracket(t.kids[0]) : '(' + t.kids.map(bracket).join(' ') + ')');
const unamb = (g, n) => [...lang(g, n)].every(w => trees(g, w) <= 1);
const shortestAmb = (g, n) => [...lang(g, n)].filter(w => trees(g, w) > 1)
  .sort((a, b) => a.split(' ').length - b.split(' ').length || (a < b ? -1 : 1))[0];
function allDerivs(g, form) { // đếm mọi suy dẫn (thay ký hiệu không kết thúc bất kỳ)
  const idx = form.map((s, i) => isNT(g, s) ? i : -1).filter(i => i >= 0);
  if (!idx.length) return 1;
  let t = 0;
  for (const i of idx) for (const r of g.rules[form[i]]) t += allDerivs(g, [...form.slice(0, i), ...r, ...form.slice(i + 1)]);
  return t;
}
function nullableSet(g) {
  const n = new Set(); let ch = true;
  while (ch) { ch = false; for (const A in g.rules) if (!n.has(A) && g.rules[A].some(r => r.every(s => n.has(s)))) { n.add(A); ch = true; } }
  return n;
}
function leftRec(g) { // ký hiệu A có A ⇒+ A… (kể cả gián tiếp, kể cả qua ký hiệu rỗng được)
  const n = nullableSet(g), e = {};
  for (const A in g.rules) { e[A] = new Set(); for (const r of g.rules[A]) for (const s of r) { if (isNT(g, s)) e[A].add(s); if (!n.has(s)) break; } }
  return Object.keys(g.rules).filter(A => {
    const seen = new Set(), st = [...e[A]];
    while (st.length) { const x = st.pop(); if (x === A) return true; if (!seen.has(x)) { seen.add(x); st.push(...e[x]); } }
    return false;
  }).sort();
}
// Biểu thức chính quy theo ký hiệu Bài 5 (+ là phép hợp), ký hiệu một chữ cái
const re = r => new RegExp('^(?:' + r.replace(/\+/g, '|') + ')$');
function allStr(alpha, n) {
  let res = [''], layer = [''];
  for (let i = 0; i < n; i++) { layer = layer.flatMap(x => alpha.map(a => x + a)); res = res.concat(layer); }
  return res;
}
const glang = (g, n) => new Set([...lang(g, n)].map(w => w.replace(/ /g, '')));
const sameRe = (g, r, alpha, n) => { const L = glang(g, n), R = re(r); return allStr(alpha, n).every(w => L.has(w) === R.test(w)); };
const sameSet = (g, pred, alpha, n) => { const L = glang(g, n); return allStr(alpha, n).every(w => L.has(w) === pred(w)); };

console.log('Nâng cao: kết hợp, nhập nhằng');
const POW = G('E', { E: 'E + E | E ** E | ( E ) | ID' });
{ const amb = G('S', { S: 'a B | a C', B: 'b', C: 'b' });
  ok(leftRec(amb).length === 0 && trees(amb, 'a b') === 2, 'q36 d: không đệ quy trái mà vẫn nhập nhằng'); }
{ const g = G('S', { S: 'A B C', A: 'a', B: 'b', C: 'c' });
  ok(allDerivs(g, ['S']) === 6 && trees(g, 'a b c') === 1, 'q38: 6 suy dẫn, 1 suy dẫn trái, 1 cây'); }
{ const g = G('A', { A: 'id = A | E', E: 'E + id | id' }), t = parses(g, 'id = id = id + id');
  ok(t.length === 1 && bracket(t[0]) === '(id = (id = (id + id)))', 'q39: id = (id = (id + id)), một cây'); }
ok(['ID + ID + ID', 'ID ** ID + ID', '( ID + ID ** ID )'].every(w => trees(POW, w) === 2) &&
   ['( ID + ID ) + ID', 'ID + ID'].every(w => trees(POW, w) === 1), 'q40: 3 xâu có 2 cây, 2 xâu 1 cây');
{ const L = G('E', { E: 'E - T | T', T: 'n' }), R = G('C', { C: 'B -> C | B', B: 'n' }), D = G('T', { T: 'T / F | F', F: 'n' });
  ok(bracket(parses(L, 'n - n - n')[0]) === '((n - n) - n)' && bracket(parses(D, 'n / n / n')[0]) === '((n / n) / n)' &&
     bracket(parses(R, 'n -> n -> n')[0]) === '(n -> (n -> n))', 'q37: đệ quy trái nhóm trái, đệ quy phải nhóm phải'); }
{ const g = G('E', { E: 'E + E | ID' });
  ok(trees(g, 'ID + ID + ID + ID') === 5 && trees(g, 'ID + ID + ID + ID + ID') === 14, 'q42: 4 toán hạng 5 cây, 5 toán hạng 14 cây'); }
{ const a = G('E', { E: 'E + T | T', T: 'F ** T | F', F: '( E ) | ID' });
  const b = G('E', { E: 'E + T | T', T: 'T ** F | F', F: '( E ) | ID' });
  const c = G('E', { E: 'T + E | T', T: 'F ** T | F', F: '( E ) | ID' });
  const d = G('E', { E: 'E + T | T', T: 'F ** F | F', F: '( E ) | ID' });
  const e = G('E', { E: 'E + T | T', T: 'T ** T | F', F: '( E ) | ID' });
  ok(same(POW, a, 7) && unamb(a, 7), 'q44 a: cùng ngôn ngữ, không nhập nhằng (≤ 7)');
  ok(bracket(parses(a, 'ID ** ID ** ID')[0]) === '(ID ** (ID ** ID))' && bracket(parses(a, 'ID + ID + ID')[0]) === '((ID + ID) + ID)', 'q44 a: ** kết hợp phải, + kết hợp trái');
  ok(same(POW, b, 7) && unamb(b, 7) && bracket(parses(b, 'ID ** ID ** ID')[0]) === '((ID ** ID) ** ID)', 'q44 b: không nhập nhằng nhưng ** kết hợp trái');
  ok(same(POW, c, 7) && bracket(parses(c, 'ID + ID + ID')[0]) === '(ID + (ID + ID))', 'q44 c: + kết hợp phải');
  ok(!lang(d, 5).has('ID ** ID ** ID'), 'q44 d: không sinh ID ** ID ** ID');
  ok(trees(e, 'ID ** ID ** ID') === 2, 'q44 e: vẫn nhập nhằng'); }
{ const base = { F: '( E ) | ID' };
  const g = G('E', { E: 'E & T | T', T: 'F # T | F', ...base });
  const k = (ep, t) => G('E', { E: "T E'", "E'": ep, T: t, ...base });
  ok(same(g, k("& T E' | ε", 'F # T | F'), 7) && leftRec(k("& T E' | ε", 'F # T | F')).length === 0, 'q45: khử xong cùng ngôn ngữ, hết đệ quy trái');
  ok(leftRec(k("& T E' | ε", 'T # F | F')).includes('T'), 'q45 b3 nhiễu T # F | F: lại có đệ quy trái');
  ok(!lang(k("& T E' | ε", 'F # F | F'), 5).has('ID # ID # ID'), 'q45 b3 nhiễu F # F | F: mất ID # ID # ID');
  ok(!same(g, k("& T E' | T E'", 'F # T | F'), 5), "q45 b2 nhiễu T E': sai ngôn ngữ");
  ok(!lang(k("& T E' | & T", 'F # T | F'), 5).has('ID'), 'q45 b2 nhiễu & T: mất ID'); }

console.log('Nâng cao: thiết kế văn phạm');
{ const tgt = w => /^\((a(,a)*)?\)$/.test(w), A = ['(', ')', 'a', ','], v = s => G('P', s);
  ok(sameSet(v({ P: '( ) | ( L )', L: 'a | L , a' }), tgt, A, 8), 'q41 a đúng (≤ 8)');
  ok(sameSet(v({ P: '( L )', L: 'ε | M', M: 'a | M , a' }), tgt, A, 8), 'q41 b đúng (≤ 8)');
  ok(sameSet(v({ P: '( L )', L: 'ε | a M', M: 'ε | , a M' }), tgt, A, 8), 'q41 c đúng (≤ 8)');
  ok(glang(v({ P: '( L )', L: 'ε | a | L , a' }), 6).has('(,a)'), 'q41 d sai: sinh ( , a )');
  ok(glang(v({ P: '( L )', L: 'ε | a L | , a L' }), 6).has('(aa)'), 'q41 e sai: sinh ( a a )');
  { const L = glang(v({ P: '( L )', L: 'ε | a , L' }), 6); ok(L.has('(a,)') && !L.has('(a)'), 'q41 f sai: sinh ( a , ), không sinh ( a )'); } }
{ const g = G('S', { S: 'a S b | a S | ε' }), cnt = (w, c) => w.split(c).length - 1;
  ok(sameSet(g, w => /^a*b*$/.test(w) && cnt(w, 'a') >= cnt(w, 'b'), ['a', 'b'], 9), 'q43: aⁿbᵐ, n ≥ m');
  ok(shortestAmb(g, 6) === 'a a b' && trees(g, 'a b') === 1 && trees(g, 'a a b b') === 1, 'q46 a: aab ngắn nhất có 2 cây; ab, aabb 1 cây');
  const s1 = G('S', { S: 'a S | T', T: 'a T b | ε' }), s2 = G('S', { S: 'a S b | T', T: 'a T | ε' });
  ok(same(g, s1, 9) && unamb(s1, 9) && same(g, s2, 9) && unamb(s2, 9), 'q46 b: hai bản đúng cùng ngôn ngữ, không nhập nhằng (≤ 9)');
  const s3 = G('S', { S: 'a S b | a S | a | ε' }), s4 = G('S', { S: 'a S b | T', T: 'a T | a' });
  ok(same(g, s3, 9) && !unamb(s3, 9), 'q46 b: bản thêm S → a cùng ngôn ngữ, vẫn nhập nhằng');
  ok(!lang(s4, 4).has('') && !lang(s4, 4).has('a b'), 'q46 b: bản T → a T | a mất ε và ab'); }

console.log('Nâng cao: ngoặc cân bằng, if-else');
{ const g1 = G('S', { S: '( S ) S | ε' }), g2 = G('S', { S: '( S ) S | S ( S ) | ε' }), g3 = G('S', { S: 'S ( S ) | ε' });
  ok(same(g1, g2, 12) && same(g1, g3, 12), 'q47: G1, G2, G3 cùng ngôn ngữ (≤ 12)');
  ok(unamb(g1, 12) && unamb(g3, 12), 'q47: G1, G3 không nhập nhằng (≤ 12)');
  ok(shortestAmb(g2, 12) === '( )' && trees(g2, '( )') === 2 && trees(g2, '( ) ( )') === 4, 'q47: G2: ( ) có 2 cây (ngắn nhất), ( ) ( ) có 4 cây'); }
{ const g = G('S', { S: 'if E then S | if E then S else S | other' });
  ok(shortestAmb(g, 9) === 'if E then if E then other else other', 'q48 a: câu ngắn nhất có 2 cây');
  ok(trees(g, 'if E then other else other') === 1 && trees(g, 'if E then if E then other') === 1, 'q48 a: hai nhiễu có 1 cây');
  const mk = u => G('S', { S: 'M | U', M: 'if E then M else M | other', U: u });
  const a = mk('if E then S | if E then M else U'), b = mk('if E then M | if E then U | if E then M else U');
  const c = mk('if E then S | if E then S else U'), d = mk('if E then M | if E then M else U');
  ok(same(g, a, 11) && unamb(a, 11) && same(g, b, 11) && unamb(b, 11), 'q48 c: hai bản đúng (≤ 11 token)');
  ok(trees(c, 'if E then if E then other else if E then other') === 2, 'q48 c: bản if E then S else U vẫn nhập nhằng');
  ok(!lang(d, 8).has('if E then if E then other'), 'q48 c: bản thiếu if E then if E then other');
  const t = parses(a, 'if E then if E then other else other');
  ok(t.length === 1 && t[0].kids[0].A === 'U' && t[0].kids[0].r === 0, 'q48 b: else gắn với if trong (if ngoài là U → if E then S)'); }

console.log('Nâng cao: khử đệ quy trái đổi cấu trúc');
{ const g = G('E', { E: 'E - T | T', T: 'num' }), k = G('E', { E: "T E'", "E'": "- T E' | ε", T: 'num' }), w = 'num - num - num';
  const ev = (t, v) => { let i = 0; const go = t => typeof t === 'string' ? (t === 'num' ? v[i++] : null)
    : t.kids.length === 1 ? go(t.kids[0]) : (() => { const l = go(t.kids[0]); go(t.kids[1]); return l - go(t.kids[2]); })(); return go(t); };
  ok(ev(parses(g, w)[0], [8, 3, 2]) === 3, 'q49 a: cây gốc cho 3');
  // Hàm bám cây mới: E'.val = T.val − E'₁.val; E' → ε cho 0; E.val = T.val − E'.val
  const f = (t, v) => { let i = 0; const T = () => v[i++];
    const Ep = n => n.kids.length === 0 ? 0 : (() => { const tv = T(); return tv - Ep(n.kids[2]); })();
    const tv = T(); return tv - Ep(t.kids[1]); };
  const tk = parses(k, w);
  ok(tk.length === 1 && f(tk[0], [8, 3, 2]) === 7, 'q49 c: hàm theo quy tắc đã cho trả về 7');
  ok(bracket(tk[0]) === '(num (- num (- num ())))', 'q49 b: cây mới nghiêng phải ("()" là nút E\' → ε)');
  ok(same(g, k, 7), 'q49: khử đệ quy trái giữ ngôn ngữ'); }
{ const g = G('S', { S: 'A S a | b', A: 'c | ε' });
  ok(leftRec(g).join() === 'S', 'q50 a: chỉ S đệ quy trái (A rỗng được)');
  const k = G('S', { S: "c S a S' | b S'", "S'": "a S' | ε" });
  ok(same(g, k, 10) && leftRec(k).length === 0, 'q50 b: bản đúng cùng ngôn ngữ, hết đệ quy trái');
  const n1 = G('S', { S: "A S a S' | b S'", "S'": "a S' | ε", A: 'c | ε' });
  ok(same(g, n1, 10) && leftRec(n1).includes('S'), 'q50 b: chưa thế A thì vẫn đệ quy trái');
  const n2 = G('S', { S: 'c S a | b' });
  ok(!lang(n2, 4).has('b a') && !lang(n2, 4).has('c b a a'), 'q50 b: bỏ A → ε mất ba, cbaa');
  ok(lang(G('S', { S: "c S a S' | b S'", "S'": "a S'" }), 10).size === 0, 'q50 b: quên ε thì ngôn ngữ rỗng');
  ok(trees(g, 'c b a a') === 2 && trees(k, 'c b a a') === 2 && shortestAmb(g, 8) === 'c b a a', 'q50 c: cbaa 2 cây ở cả hai văn phạm, là xâu ngắn nhất');
  ok(sameSet(g, w => { const m = /^(c*)b(a*)$/.exec(w); return !!m && m[1].length <= m[2].length; }, ['a', 'b', 'c'], 9), 'q50: ngôn ngữ {cᵏ b aⁿ | k ≤ n}'); }

console.log('Nâng cao: văn phạm và ngôn ngữ chính quy');
{ const ABC = ['a', 'b', 'c'], g = G('S', { S: 'S c B | B', B: 'a B | b' });
  ok(sameRe(g, 'a*b(ca*b)*', ABC, 9) && sameRe(g, '(a*bc)*a*b', ABC, 9), 'q51: hai biểu thức đúng (≤ 9)');
  ok(['(a*b+c)*', '(a*bc)*', 'a*(bc)*b'].every(r => !sameRe(g, r, ABC, 9)), 'q51: ba biểu thức nhiễu sai');
  ok(glang(g, 4).has('bcab') && !re('a*(bc)*b').test('bcab'), 'q51: a*(bc)*b thiếu bcab');
  const codes = { X: 'a*bc*', Y: 'a*ba*b', Z: '(a+b)*a', W: 'a(aa)*' };
  const rows = [[{ S: 'a S | S c | b' }, 'X'], [{ S: 'A A', A: 'a A | b' }, 'Y'], [{ S: 'a S | b S | a' }, 'Z'],
    [{ S: 'a S c | T', T: 'b T | ε' }, 'N'], [{ S: 'T a', T: 'a T | b T | ε' }, 'Z'], [{ S: 'a S a | a' }, 'W']];
  rows.forEach(([spec, want], i) => {
    const hit = Object.keys(codes).filter(c => sameRe(G('S', spec), codes[c], ABC, 9));
    ok(want === 'N' ? hit.length === 0 : hit.join() === want, 'q52 G' + (i + 1) + ' → ' + want);
  });
  { const L = glang(G('S', rows[3][0]), 8); ok(L.has('abc') && L.has('bb') && !L.has('aabc'), 'q52 G4: aⁿb*cⁿ'); }
  const b = G('B', { B: 'begin B end | x' }), L = lang(b, 9);
  ok(L.has('begin begin x end end') && !L.has('begin x end end') && !L.has('begin begin x end'), 'q53: beginⁿ x endⁿ, không phải begin* x end*');
  ok(unamb(b, 9), 'q53: văn phạm không nhập nhằng'); }

console.log('Nâng cao: tự luận');
{ const g = G('E', { E: 'E - E | E * E | E ^ E | ( E ) | num' });
  const g2 = G('E', { E: 'E - T | T', T: 'T * F | F', F: 'P ^ F | P', P: '( E ) | num' });
  const g4 = G('E', { E: "T E'", "E'": "- T E' | ε", T: "F T'", "T'": "* F T' | ε", F: 'P ^ F | P', P: '( E ) | num' });
  ok(trees(g, 'num - num - num') === 2 && trees(g, 'num - num') === 1 && trees(g, '( num - num ) * num') === 1, 'tl6 p1: num - num - num có 2 cây; nhiễu 1 cây');
  ok(same(g, g2, 7) && unamb(g2, 7), 'tl6 (2): cùng ngôn ngữ, không nhập nhằng (≤ 7)');
  ok(same(g, g4, 7) && unamb(g4, 7) && leftRec(g4).length === 0, 'tl6 (4): cùng ngôn ngữ, không nhập nhằng, hết đệ quy trái');
  ok(leftRec(g2).join() === 'E,T', 'tl6 p4: chỉ E và T đệ quy trái');
  const fp = G('F', { F: 'P ^ F | P', P: 'num' }), fl = G('F', { F: 'F ^ P | P', P: 'num' }), ff = G('F', { F: 'F ^ F | P', P: 'num' }), fpp = G('F', { F: 'P ^ P | P', P: 'num' });
  ok(bracket(parses(fp, 'num ^ num ^ num')[0]) === '(num ^ (num ^ num))' && bracket(parses(fl, 'num ^ num ^ num')[0]) === '((num ^ num) ^ num)' &&
     trees(ff, 'num ^ num ^ num') === 2 && !lang(fpp, 5).has('num ^ num ^ num'), 'tl6 p2: P ^ F đúng; F ^ P trái; F ^ F nhập nhằng; P ^ P thiếu');
  const w = 'num - num * num ^ num ^ num - num', t = parses(g2, w);
  const val = t => { const v = [600, 1, 2, 3, 2, 10]; let i = 0;
    const go = t => typeof t === 'string' ? (t === 'num' ? v[i++] : t) : t.kids.length === 1 ? go(t.kids[0])
      : t.kids[0] === '(' ? go(t.kids[1]) : (() => { const a = go(t.kids[0]), op = go(t.kids[1]), b = go(t.kids[2]);
        return op === '-' ? a - b : op === '*' ? a * b : a ** b; })();
    return go(t); };
  ok(t.length === 1 && val(t[0]) === 78, 'tl6 p3: một cây, giá trị 78');
  ok(600 - 1 * (2 ** 3) ** 2 - 10 === 526 && 600 - (1 * 2 ** 3 ** 2 - 10) === 98 && 600 - 2 ** 3 - 10 === 582, 'tl6: sai lầm 526, 98, 582');
  ok(same(fp, G('F', { F: "P F'", "F'": '^ F | ε', P: 'num' }), 7), "tl6: tách tiền tố chung F → P F' cũng đúng"); }
{ const g = G('S', { S: 'if E then S | if E then S else S | while E do S | other' });
  const mk = (m, u) => G('S', { S: 'M | U', M: m, U: u });
  const good = mk('if E then M else M | while E do M | other', 'if E then S | if E then M else U | while E do U');
  const alt = mk('if E then M else M | while E do M | other', 'if E then M | if E then U | if E then M else U | while E do U');
  const wM = mk('if E then M else M | while E do S | other', 'if E then S | if E then M else U');
  const wU = mk('if E then M else M | other', 'if E then S | if E then M else U | while E do S');
  const s1 = 'if E then while E do if E then other else other';
  ok(trees(g, s1) === 2 && trees(g, 'while E do if E then other else other') === 1 &&
     trees(g, 'if E then other else while E do other') === 1 && trees(g, 'while E do while E do other') === 1, 'tl7 p1: câu có while có 2 cây; nhiễu 1 cây');
  ok(same(g, good, 10) && unamb(good, 10) && same(g, alt, 10) && unamb(alt, 10), 'tl7 (2): văn phạm đúng và biến thể (≤ 10 token)');
  ok(same(g, wM, 10) && trees(wM, s1) === 2, 'tl7 p2: xếp while vào M (thân S): cùng ngôn ngữ nhưng vẫn nhập nhằng');
  ok(!lang(wU, 8).has('if E then while E do other else other'), 'tl7 p2: chỉ đặt while ở U thì mất câu if-then-while-else');
  const t = parses(good, s1);
  ok(t.length === 1 && t[0].kids[0].A === 'U' && t[0].kids[0].r === 0, 'tl7 p3: if ngoài dùng U → if E then S'); }

console.log(fails.length ? '\nSAI (' + fails.length + '):\n- ' + fails.join('\n- ') : '\nTất cả đúng.');
process.exit(fails.length ? 1 : 0);
