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

console.log(fails.length ? '\nSAI (' + fails.length + '):\n- ' + fails.join('\n- ') : '\nTất cả đúng.');
process.exit(fails.length ? 1 : 0);
