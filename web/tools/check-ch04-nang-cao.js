/* Kiểm đáp án đề nâng cao Bài 4 (design/ch04-nang-cao.md):  node web/tools/check-ch04-nang-cao.js */
'use strict';
const fs = require('fs');
const path = require('path');

let pass = 0;
const fails = [];
const ok = (c, m) => { if (c) { pass++; console.log('  ok  ' + m); } else { fails.push(m); console.log('  SAI ' + m); } };

/* ---------------- 1. EBNF -> tập xâu có độ dài <= n (token cách nhau bởi dấu cách) ----------------
   Cú pháp vế phải: 'x' hoặc x = ký hiệu kết thúc; <N> = không kết thúc; [ ] { } ( ) |; {..}m,n = lặp có cận; ε */
function parseE(src) {
  const t = src.match(/'[^']*'|<[^>]*>|\}\d+,\d+|[[\]{}()|]|[^\s[\]{}()|<>']+/g) || [];
  let i = 0;
  function alt() {
    const a = [seq()];
    while (t[i] === '|') { i++; a.push(seq()); }
    return a.length > 1 ? { k: 'alt', a } : a[0];
  }
  function seq() {
    const a = [];
    while (i < t.length && !/^(\]|\}.*|\)|\|)$/.test(t[i])) {
      const x = t[i++];
      if (x === '[') { a.push({ k: 'alt', a: [{ k: 'seq', a: [] }, alt()] }); i++; }
      else if (x === '(') { a.push(alt()); i++; }
      else if (x === '{') {
        const b = alt(), m = /^\}(\d+),(\d+)$/.exec(t[i++]);
        a.push({ k: 'rep', b, lo: m ? +m[1] : 0, hi: m ? +m[2] : Infinity });
      } else if (x[0] === '<') a.push({ k: 'nt', n: x });
      else if (x !== 'ε') a.push({ k: 't', v: x.replace(/^'(.*)'$/, '$1') });
    }
    return { k: 'seq', a };
  }
  const r = alt();
  if (i !== t.length) throw new Error('EBNF sai: ' + src);
  return r;
}
const len = w => { if (!w) return 0; let c = 1; for (let i = w.indexOf(' '); i >= 0; i = w.indexOf(' ', i + 1)) c++; return c; };
const byLen = (S, n) => { const o = Array.from({ length: n + 1 }, () => []); S.forEach(w => { const l = len(w); if (l <= n) o[l].push(w); }); return o; };
const cat = (A, B, n) => {
  const o = new Set(), a = byLen(A, n), b = byLen(B, n);
  for (let i = 0; i <= n; i++) if (a[i].length) for (let j = 0; i + j <= n; j++) for (const x of a[i]) for (const y of b[j]) o.add(x && y ? x + ' ' + y : x + y);
  return o;
};
function lang(rules, start, n) {
  const R = {}, V = {};
  for (const k in rules) { R[k] = parseE(rules[k]); V[k] = new Set(); }
  function ev(e) {
    if (e.k === 't') return new Set([e.v]);
    if (e.k === 'nt') { if (!V[e.n]) throw new Error('thiếu ' + e.n); return V[e.n]; }
    if (e.k === 'seq') return e.a.reduce((s, x) => cat(s, ev(x), n), new Set(['']));
    if (e.k === 'alt') { const o = new Set(); e.a.forEach(x => ev(x).forEach(w => o.add(w))); return o; }
    const b = ev(e.b), o = new Set();
    let cur = new Set(['']);
    for (let c = 0; c <= Math.min(e.hi, n + e.lo); c++) {
      if (c >= e.lo) cur.forEach(w => o.add(w));
      if (c >= e.lo && !cur.size) break;
      cur = cat(cur, b, n);
      if (c >= e.lo && e.hi === Infinity) cur = new Set([...cur].filter(w => !o.has(w)));
    }
    return o;
  }
  for (let ch = true; ch;) {
    ch = false;
    for (const k in R) { const s = ev(R[k]); if (s.size > V[k].size) { V[k] = s; ch = true; } }
  }
  return V[start];
}
const L = (rhs, n, more = {}) => lang({ '<S>': rhs, ...more }, '<S>', n);
const same = (A, B) => A.size === B.size && [...A].every(w => B.has(w));
const sub = (A, B) => [...A].every(w => B.has(w));
const minus = (A, B) => [...A].filter(w => !B.has(w)).sort((a, b) => len(a) - len(b) || (a < b ? -1 : 1));

/* ---------------- 2. Đếm cây suy dẫn (BNF thuần, không chu trình) ---------------- */
function trees(rules, start, w) {
  const g = {};
  for (const k in rules) g[k] = rules[k].split(' || ').map(r => r === 'ε' ? [] : r.trim().split(/\s+/));
  const W = w.split(' '), memo = new Map();
  const sym = (s, i, j) => {
    if (!g[s]) return j === i + 1 && W[i] === s ? 1 : 0;
    const key = s + i + ',' + j;
    if (memo.has(key)) return memo.get(key);
    memo.set(key, 0);
    const v = g[s].reduce((a, r) => a + seq(r, i, j), 0);
    memo.set(key, v);
    return v;
  };
  const seq = (r, i, j) => {
    if (!r.length) return i === j ? 1 : 0;
    if (r.length === 1) return sym(r[0], i, j);
    let c = 0;
    for (let k = i; k <= j; k++) { const h = sym(r[0], i, k); if (h) c += h * seq(r.slice(1), k, j); }
    return c;
  };
  return sym(start, 0, W.length);
}

/* ---------------- 3. Sơ đồ cú pháp = đồ thị; duyệt mọi đường Entry -> Exit ---------------- */
function diagram(edges, n) {            // edges: [từ, nhãn | '', đến]; 'I' = vào, 'O' = ra
  const out = new Set(), seen = new Set(), q = [['I', '']];
  while (q.length) {
    const [s, w] = q.pop(), key = s + '#' + w;
    if (seen.has(key) || len(w) > n) continue;
    seen.add(key);
    if (s === 'O') out.add(w);
    for (const [a, l, b] of edges) if (a === s) q.push([b, l ? (w ? w + ' ' + l : l) : w]);
  }
  return out;
}

/* ---------------- q22 ---------------- */
console.log('q22');
{
  const n = 8, T = L('{ a | b }', n);
  ok(same(L('{ { a } { b } }', n), T), '(a) bằng');
  ok(same(L('{ a } { b { a } }', n), T), '(b) bằng');
  ok(same(L('{ [ a ] [ b ] }', n), T), '(c) bằng');
  ok(minus(T, L('{ a } { b }', n))[0] === 'b a', '(d) thiếu ba');
  ok(minus(T, L('[ { a | b } b ]', n))[0] === 'a', '(e) thiếu a');
  ok(minus(T, L('{ a | b b } [ b ]', n))[0] === 'b a', '(f) thiếu ba');
}

/* ---------------- q23 ---------------- */
console.log('q23');
{
  const n = 7, code = (x, y) => { const A = L(x, n), B = L(y, n); return same(A, B) ? 'BANG' : sub(A, B) ? 'CON' : sub(B, A) ? 'CHUA' : 'KHAC'; };
  ok(code('x { y x }', '{ x y } x') === 'BANG', 'hàng 1 BANG');
  ok(code('[ x ] [ y ]', '[ x | y ]') === 'CHUA', 'hàng 2 CHUA');
  ok(code('{ x } [ y ]', '{ x [ y ] }') === 'KHAC', 'hàng 3 KHAC');
  ok(code('[ x [ y ] ]', '[ x ] [ y ]') === 'CON', 'hàng 4 CON');
  ok(code('{ x | y x }', '{ [ y ] x }') === 'BANG', 'hàng 5 BANG');
}

/* ---------------- q24 ---------------- */
console.log('q24');
ok(L('{ a | b }1,2 [ - { c }2,3 ]', 9).size === 18, '18 xâu');
ok(L('{ a | b }1,2 - { c }2,3', 9).size === 12, 'nhiễu 12: quên trường hợp không có [ ]');
ok(L('{ a | b }1,2', 9).size + L('- { c }2,3', 9).size === 8, 'nhiễu 8: cộng thay vì nhân');
ok(L('{ a | b }0,2 [ - { c }2,3 ]', 9).size === 21, 'nhiễu 21: cận dưới 0');

/* ---------------- q25 ---------------- */
console.log('q25');
{
  const n = 7, E = L('di { b [ trai | phai ] } { ! }1,3', n);
  const mk = (b1, b2, b3, b4) => L('di <D> <N>', n, { '<D>': b1 + ' | ε', '<R>': 'trai | phai | ' + b2, '<N>': '! <N2>', '<N2>': b3 + ' | ε', '<N3>': b4 });
  const g = ['b <R> <D>', 'ε', '! <N3>', '! | ε'];
  ok(same(mk(...g), E), 'đáp án đúng');
  const bad = [['b <D> <R>', 'b <R>'], ['<R>', 'b'], ['! <N2>', '<N3>'], ['! <N3> | ε', '!']];
  bad.forEach((xs, i) => xs.forEach(x => { const h = g.slice(); h[i] = x; ok(!same(mk(...h), E), `b${i + 1} = ${x} sai`); }));
}

/* ---------------- q26 ---------------- */
console.log('q26');
{
  const n = 9, D = diagram([['I', 'loc', 1], [1, 'dk', 2], [2, '.', 'O'], [2, 'va', 3], [2, 'hoac', 3], [3, 'khong', 1], [3, '', 1]], n);
  ok(same(D, L('loc dk { va [ khong ] dk | hoac [ khong ] dk } .', n)), '(a) đúng');
  ok(same(D, L('loc { dk ( va | hoac ) [ khong ] } dk .', n)), '(b) đúng');
  ok(L('loc [ khong ] dk { ( va | hoac ) [ khong ] dk } .', n).has('loc khong dk .') && !D.has('loc khong dk .'), '(c) thừa loc khong dk .');
  ok(L('loc dk { ( va | hoac ) [ khong dk ] } .', n).has('loc dk va .') && !D.has('loc dk va .'), '(d) thừa loc dk va .');
  ok(L('loc dk { { va | hoac } [ khong ] dk } .', n).has('loc dk dk .') && !D.has('loc dk dk .'), '(e) thừa loc dk dk .');
}

/* ---------------- q27 ---------------- */
console.log('q27');
{
  const n = 8, C = { K1: 'a { b a }', K2: '{ a b }', K3: '{ b a }', K4: 'a { a } b', K5: '{ a } b', K6: 'a [ b ] { a [ b ] }' };
  const D = {
    D1: [['I', '', 1], [1, 'a', 2], [2, '', 'O'], [2, 'b', 1]],
    D2: [['I', '', 1], [1, '', 2], [2, '', 'O'], [2, 'a', 3], [3, 'b', 1]],
    D3: [['I', '', 1], [1, 'a', 2], [2, '', 1], [2, 'b', 'O']],
    D4: [['I', '', 1], [1, 'a', 2], [2, 'b', 3], [2, '', 3], [3, '', 1], [3, '', 'O']],
  };
  const want = { D1: 'K1', D2: 'K2', D3: 'K4', D4: 'K6' };
  for (const d in D) {
    const hit = Object.keys(C).filter(k => same(diagram(D[d], n), L(C[k], n)));
    ok(hit.length === 1 && hit[0] === want[d], `${d} chỉ khớp ${want[d]}`);
  }
}

/* ---------------- q28 ---------------- */
console.log('q28');
{
  const n = 11, T = new Set(['X']);
  for (let k = 2; k <= 6; k++) T.add(Array(k - 1).fill('X').join(' , ') + ' va X');
  const f = s => new Set([...L(s, n)]);
  ok(same(f('X [ { , X } va X ]'), T), '(a) đúng');
  ok(same(f('X | X { , X } va X'), T), '(b) đúng');
  ok(same(f('X [ va X | , X { , X } va X ]'), T), '(c) đúng');
  ok(f('X { , X } [ va X ]').has('X , X') && !T.has('X , X'), '(d) thừa X , X');
  ok(!f('X { , X } va X').has('X'), '(e) thiếu X');
  ok(f('X { , X } { va X }').has('X va X va X'), '(f) thừa X va X va X');
}

/* ---------------- q29 ---------------- */
console.log('q29');
{
  const n = 9, E = L('H { D D | { V }1,3 C } E', n), h = s => s.split('').join(' ');
  /* đối chiếu với mô tả bằng lời, viết độc lập dưới dạng regex */
  const all = L('H { D | V | C } E', n), re = /^H((DD)+|V{1,3}C)*E$/;
  ok([...all].every(w => re.test(w.replace(/ /g, '')) === E.has(w)), '(b) đúng với mô tả trên mọi xâu <= 9');
  ['HE', 'HDDVCE', 'HVVVCVCE'].forEach(s => ok(E.has(h(s)), s + ' hợp lệ'));
  ['HDVCDE', 'HVVVVCE', 'HDDCE'].forEach(s => ok(!E.has(h(s)), s + ' không hợp lệ'));
  ok(!L('H { D D } { { V }1,3 C } E', n).has(h('HVCDDE')) && E.has(h('HVCDDE')), 'nhiễu 1 thiếu HVCDDE');
  ok(L('H { { D } | { V }1,3 C } E', n).has(h('HDE')) && !E.has(h('HDE')), 'nhiễu 2 thừa HDE');
  ok(!L('H { D D | { V C }1,3 } E', n).has(h('HVVCE')) && E.has(h('HVVCE')), 'nhiễu 3 thiếu HVVCE');
}

/* ---------------- q30 ---------------- */
console.log('q30');
{
  const n = 6, P = "nt | ch | '[' <V> ']' | '{' <V> '}'";
  const E = lang({ '<V>': "<D> { '|' <D> }", '<D>': '<P> { <P> }', '<P>': P }, '<V>', n);
  ['{ [ nt ] ch }', 'nt | [ ch | nt ]'].forEach(w => ok(trees({ V: 'D | V || D', D: 'P D || P', P: 'nt || ch || [ V ] || { V }' }, 'V', w) === 1, w + ' hợp lệ'));
  ['nt |', '[ ]', '{ nt ]'].forEach(s => ok(!E.has(s), s + ' không hợp lệ'));
  const G = (v, d, p) => lang({ '<V>': v, '<D>': d, '<P>': p || P }, '<V>', n);
  ok(same(G("<D> '|' <V> | <D>", '<P> <D> | <P>'), E), '(c) đúng: cùng ngôn ngữ');
  ok(G("<D> '|' <V> | <D>", '<P> <D> | ε').has('nt |'), '(c) nhiễu ε: thừa "nt |"');
  ok(!G("<D> '|' <V> | <D>", '<P> <D> | <P>', "nt | ch | <V> | ε").has('[ nt ]'), '(c) nhiễu bỏ ngoặc: thiếu "[ nt ]"');
  ok(same(G("<V> '|' <V> | <D>", '<P> <D> | <P>'), E), '(c) nhiễu <V>|<V>: cùng ngôn ngữ');
  const p = 'nt || ch || [ V ] || { V }';
  const good = { V: 'D | V || D', D: 'P D || P', P: p }, amb = { V: 'V | V || D', D: 'P D || P', P: p };
  ok([...E].every(w => trees(good, 'V', w) === 1), '(c) đúng: mọi xâu <= 6 có 1 cây');
  ok(trees(amb, 'V', 'nt | nt | nt') === 2, '(c) nhiễu <V>|<V>: nt | nt | nt có 2 cây');
  /* (a) bỏ nháy: [ <V> ] thành siêu ký hiệu */
  const nq = lang({ '<V>': "<D> { '|' <D> }", '<D>': '<P> { <P> }', '<P>': 'nt | ch | [ <V> ] | { <V> }' }, '<V>', 4);
  ok(nq.has('') && ![...nq].some(w => /[[\]{}]/.test(w)), '(a) bỏ nháy: sinh ε, không xâu nào có ngoặc');
}

/* ---------------- KPL: dùng lại parser của check-ch04.js ---------------- */
const src = fs.readFileSync(path.join(__dirname, 'check-ch04.js'), 'utf8');
const s0 = src.indexOf('const KEYWORDS'), s1 = src.indexOf("console.log('q17, q18, tl2");
const parseKPL = new Function(src.slice(s0, s1).replace(/\/\*[^*]*\*\/\s*$/, '') + '\nreturn parseKPL;')();
const st = s => parseKPL(`PROGRAM T; BEGIN ${s} END.`).ok;

console.log('q31');
ok(st('WHILE n > 0 DO BEGIN n := n - 1; ; END'), '(a) hợp lệ');
ok(st('m(. i .)(. j + 1 .) := -k * 2'), '(b) hợp lệ');
ok(st('IF a = b THEN ELSE x := 2'), '(c) hợp lệ');
ok(!st('x := a * -1'), '(d) sai');
ok(!st('m(. 1, 2 .) := 0'), '(e) sai');
ok(!st('WHILE n DO n := n - 1'), '(f) sai');

/* ---------------- q32: đúng các luật tr.11-14 ---------------- */
console.log('q32');
{
  const K = {
    Assign: 'Var := Exp || id := Exp', Call: 'CALL id Args',
    Exp: '+ Exp2 || - Exp2 || Exp2', Exp2: 'Term Exp3', Exp3: '+ Term Exp3 || - Term Exp3 || ε',
    Term: 'Fac Term2', Term2: '* Fac Term2 || / Fac Term2 || ε',
    Fac: 'UC || Var || FA || ( Exp )', UC: 'num || id || char', Var: 'id Idx', FA: 'id Args',
    Idx: '(. Exp .) Idx || ε', Args: '( Exp Args2 ) || ε', Args2: ', Exp Args2 || ε',
  };
  ok(trees(K, 'Assign', 'id := id') === 6, 'x := y có 6 cây');
  ok(trees(K, 'Assign', 'id := num') === 2, 'x := 1 có 2 cây');
  const fix = { ...K, Assign: 'Var := Exp', UC: 'num || char', FA: 'id ( Exp Args2 )' };
  const toE = g => Object.fromEntries(Object.entries(g).map(([k, v]) => [`<${k}>`, v.split(' || ').map(r => r.split(' ').map(s => s === 'ε' ? s : g[s] ? `<${s}>` : `'${s}'`).join(' ')).join(' | ')]));
  /* bỏ '-', '/', char (cùng vai trò với '+', '*', num) để số xâu không bùng nổ */
  const slim = g => Object.fromEntries(Object.entries(g).map(([k, v]) => [k, v.split(' || ').filter(r => !/^(-|\/|char)( |$)/.test(r)).join(' || ')]));
  const S = g => lang({ '<Z>': '<Assign> | <Call>', ...toE(slim(g)) }, '<Z>', 6);
  const all = S(K);
  ok(same(S(fix), all), '(b) đúng: cùng ngôn ngữ (<= 6 token)');
  ok([...all].every(w => trees(fix, w.startsWith('CALL') ? 'Call' : 'Assign', w) === 1), '(b) đúng: mọi xâu <= 6 token có 1 cây');
  ok(trees({ ...K, Assign: 'Var := Exp', UC: 'num || char' }, 'Assign', 'id := id') === 2, '(b) nhiễu bỏ 57, 38: còn 2 cây');
  ok(!S({ ...K, Assign: 'Var := Exp', UC: 'num || char', Args: '( Exp Args2 )' }).has('CALL id'), '(b) nhiễu bỏ thêm 66: mất CALL id');
  ok(!S({ ...K, Assign: 'id := Exp', UC: 'num || char' }).has('id (. num .) := num'), '(b) nhiễu bỏ 56: mất gán phần tử mảng');
}

/* ---------------- q33 ---------------- */
console.log('q33');
{
  const n = 11, T = 'INTEGER';
  const E = L(`VAR id { , id } : ${T} ; { id { , id } : ${T} ; }`, n);
  const g = (vd, extra = {}, vds = '<VD> <VDS> | ε') => L('VAR <VD> <VDS>', n, { '<VD>': vd, '<VDS>': vds, ...extra });
  ok(same(g(`id <I> : ${T} ;`, { '<I>': ', id <I> | ε' }), E), '(a1) đúng');
  ok(same(g(`id , <VD> | id : ${T} ;`), E), '(a2) đúng');
  ok(g(`id <I> : ${T} ;`, { '<I>': ', <I> | ε' }).has(`VAR id , : ${T} ;`), '(a3) thừa VAR id , : INTEGER ;');
  ok(minus(E, g(`id <I> : ${T} ;`, { '<I>': ', id | ε' }))[0] === `VAR id , id , id : ${T} ;`, '(a4) chỉ tối đa 2 tên');
  ok(!g(`id : ${T} ;`, {}, '<VD> <VDS> | , <VD> <VDS> | ε').has(`VAR id , id : ${T} ;`), '(a5) thiếu VAR id , id : INTEGER ;');
  const e0 = [['I', 'VAR', 1], [1, 'id', 2], [2, ':', 3], [3, T, 4], [4, ';', 5], [5, '', 'O'], [5, '', 1]];
  ok(same(diagram([...e0, [2, ',', 1]], n), E), '(b) đúng');
  ok(!same(diagram([...e0, [4, ',', 1]], n), E), '(b) nhiễu: từ sau type');
  ok(!same(diagram([...e0, [5, ',', 1]], n), E), '(b) nhiễu: từ sau ;');
  ok(!same(diagram([...e0, [2, ',', 3]], n), E), '(b) nhiễu: vòng tới sau dấu :');
}

/* ---------------- q34 ---------------- */
console.log('q34');
{
  /* chữ số rút gọn {0, 1}; quy tắc chỉ phụ thuộc "bằng 0" hay "khác 0" */
  const n = 9, M = { '<N>': '1', '<D>': '0 | 1' };
  const all = L('{ 0 | 1 | . }', n), re = /^(0|1[01]{0,2}(\.[01]{3})*)$/;
  const E = L('0 | <N> [ <D> ] [ <D> ] { . <D> <D> <D> }', n, M);
  ok([...all].every(w => re.test(w.replace(/ /g, '')) === E.has(w)), '(a) đúng với mô tả trên mọi xâu <= 9');
  ok(L('0 | <N> { <D> } { . <D> <D> <D> }', n, M).has('1 0 0 0'), '(b) thừa 1000');
  ok(L('<D> [ <D> ] [ <D> ] { . <D> <D> <D> }', n, M).has('0 1'), '(c) thừa 01');
  ok(!L('0 | <N> [ <D> ] [ <D> ] { . <N> <D> <D> }', n, M).has('1 . 0 0 0'), '(d) thiếu 1.000');
}

/* ---------------- tl3 ---------------- */
console.log('tl3');
{
  const n = 10, M = { '<Ds>': '<M> { , <M> }', '<M>': 'id [ as id ]' };
  const E = L("[ from id ] import <Ds> | from id import '*'", n, M);
  ['import id as id , id', 'from id import id', 'from id import *'].forEach(s => ok(E.has(s), s + ' hợp lệ'));
  ['import *', 'from id import * , id', 'import id as', 'from id id'].forEach(s => ok(!E.has(s), s + ' không hợp lệ'));
  const B = lang({
    '<Imp>': "import <Ds> | from id import <Dich>", '<Dich>': "'*' | <Ds>",
    '<Ds>': '<M> <Duoi>', '<Duoi>': ', <M> <Duoi> | ε', '<M>': 'id <As>', '<As>': 'as id | ε',
  }, '<Imp>', n);
  ok(same(B, E), 'BNF lời giải cùng ngôn ngữ');
  ok(same(L("import <Ds> | from id import ( '*' | <Ds> )", n, M), E), 'cách viết khác được chấp nhận');
  const X = L("[ from id ] import ( '*' | <Ds> )", n, M);
  ok(minus(X, E).join() === 'import *' && sub(E, X), 'bản của bạn cùng lớp chỉ thừa đúng import *');
  ok(!same(L("[ from id ] import <Ds> [ '*' ]", n, M), E), 'nhiễu [ * ] ở cuối sai');
  ok(!same(L("from id import ( '*' | <Ds> )", n, M), E), 'nhiễu bắt buộc from sai');
  { const Y = L("[ from id import '*' ] | import <Ds>", n, M); ok(Y.has('') && !Y.has('from id import id'), 'nhiễu [ from id import * ] | …: thừa ε, thiếu from id import id'); }
  const ed = [['I', 'import', 1], [1, 'id', 2], [2, 'as', 3], [3, 'id', 4], [2, '', 4], [4, ',', 1], [4, '', 'O'],
    ['I', 'from', 5], [5, 'id', 6], [6, 'import', 7], [7, '*', 'O'], [7, '', 1]];
  ok(same(diagram(ed, n), E), 'sơ đồ lời giải cùng ngôn ngữ');
  ok(same(L('import <M> <T>', n, { ...M, '<T>': '<M> , <T> | ε' }), L('import <Ds>', n, M)) === false, 'nhiễu <Duoi> đặt dấu phẩy sau: sai');
  ok(L('import <T>', n, { ...M, '<T>': '<M> , <T> | ε' }).has('import'), 'nhiễu { <M> , }: thừa "import"');
}

/* ---------------- tl4 ---------------- */
console.log('tl4');
{
  const mk = o => {
    const { arr = '5', c = 'x < 0', e = '', s = ';', ix = 'a(. i .)' } = o;
    return `PROGRAM DemAm;
CONST N = 5;
TYPE Day = ARRAY (. ${arr} .) OF INTEGER;
VAR a: Day; i: INTEGER; d: INTEGER;
FUNCTION laAm(x: INTEGER): INTEGER;
BEGIN
  IF ${c} THEN laAm := 1${e} ELSE laAm := 0
END;
BEGIN
  FOR i := 1 TO N DO a(. i .) := READI;
  d := 0${s}
  FOR i := 1 TO N DO d := d + laAm(${ix});
  CALL WRITEI(d)
END.`;
  };
  ok(parseKPL(mk({})).ok, 'bản đã sửa hợp lệ');
  const bugs = { arr: 'N', c: '(x < 0)', e: ';', s: '', ix: 'a[i]' };
  ok(!parseKPL(mk(bugs)).ok, 'bản nháp bị từ chối');
  for (const k in bugs) ok(!parseKPL(mk({ [k]: bugs[k] })).ok, `chỉ còn lỗi ${k}: vẫn bị từ chối`);
  ok(parseKPL(mk({}).replace('CALL WRITEI(d)', 'CALL WRITEI(d);')).ok, 'thêm ; trước END cũng hợp lệ (nhiễu)');
  ok(parseKPL(mk({}).replace('x < 0', '(x) < 0')).ok, '(x) < 0 hợp lệ (cũng chấp nhận)');
  ok(parseKPL(mk({}).replace('IF x < 0 THEN laAm := 1', 'IF x < 0 THEN BEGIN laAm := 1; END')).ok, 'BEGIN … ; END trước ELSE hợp lệ');
  ok(!parseKPL(mk({}).replace('READI', 'CALL READI')).ok, 'nhiễu CALL READI sai');
}

/* ---------------- Dữ liệu thật trong web/data/ch04.js ---------------- */
console.log('web/data/ch04.js');
{
  let ch;
  new Function('DATA', fs.readFileSync(path.join(__dirname, '../data/ch04.js'), 'utf8'))({ add: x => { ch = x; } });
  const Q = id => ch.questions.find(q => q.id === 'ch4-' + id);
  const code = t => t.match(/`([^`]+)`/)[1].replace(/}₁³/g, '}1,3');
  /* phương án nào thỏa test thì phải đúng bằng answer */
  const agree = (q, test, m) => ok(q.options.filter(o => test(code(o.text))).map(o => o.id).join() === q.answer.join(), m);
  const T = L('{ a | b }', 8), li = L('X [ { , X } va X ]', 11), kh = L('H { D D | { V }1,3 C } E', 9);
  agree(Q('q22'), e => same(L(e, 8), T), 'q22: phương án đúng = các biểu thức bằng { a | b }');
  agree(Q('q28'), e => same(L(e, 11), li), 'q28: phương án đúng = các luật cùng ngôn ngữ');
  agree(Q('q29').parts[0], w => kh.has(w), 'q29(a)');
  agree(Q('q29').parts[1], e => same(L(e, 9), kh), 'q29(b)');
  agree(Q('q31'), st, 'q31: phương án đúng = các lệnh parser KPL nhận');
  const M = { '<K>': '1', '<C>': '0 | 1' }, tien = L("0 | <K> [ <C> ] [ <C> ] { '.' <C> <C> <C> }", 9, M);
  agree(Q('q34'), e => same(L(e, 9, M), tien), 'q34');
  const cmp = r => { const [x, y] = r.split(/\s+và\s+/).map(t => L(t.replace(/`/g, ''), 7)); return same(x, y) ? 'BANG' : sub(x, y) ? 'CON' : sub(y, x) ? 'CHUA' : 'KHAC'; };
  ok(Q('q23').rows.every((r, i) => cmp(r) === Q('q23').answer[i + '|0']), 'q23: cả 5 hàng');
  const loc = L('loc <Dk> { ( va | hoac ) [ khong ] <Dk> } .', 9, { '<Dk>': 'Dk' });
  agree(Q('q26'), e => same(L(e.replace('<Loc> ::= ', ''), 9, { '<Dk>': 'Dk' }), loc), 'q26');
  const D = { '<Ds>': '<Muc> { , <Muc> }', '<Muc>': 'id [ as id ]' }, nap = L("import <Ds> | from id import ( '*' | <Ds> )", 10, D);
  agree(Q('tl3').parts[1], e => same(L(e, 10, D), nap), 'tl3: EBNF');
  agree(Q('tl3').parts[0], w => nap.has(w.replace(/,/g, ' ,').replace(/\b(?!import|from|as\b)[a-z]+\b/g, 'id')), 'tl3: câu hợp lệ');
  const wrap = l => parseKPL('PROGRAM T; FUNCTION laAm(x: INTEGER): INTEGER; BEGIN ' + l + ' END; BEGIN END.').ok;
  agree(Q('tl4').parts[1], wrap, 'tl4: dòng IF');
  const prog = t => t.match(/```\n(PROGRAM[\s\S]*?)```/)[1];
  ok(!parseKPL(prog(Q('tl4').stem)).ok && parseKPL(prog(Q('tl4').explanation)).ok, 'tl4: bản nháp sai, lời giải đúng');
}

console.log(`\n${pass} đúng, ${fails.length} sai`);
if (fails.length) { console.log(fails.map(f => ' - ' + f).join('\n')); process.exit(1); }
