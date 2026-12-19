/* Kiểm tra toàn bộ đáp án tính toán và ràng buộc văn bản của Bài 8 (web/data/ch08.js):  node web/tools/check-ch08.js */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const fails = [];
const ok = (c, m) => {
  if (!c) { fails.push(m); console.error('  FAIL ' + m); }
  else console.log('  ok   ' + m);
};

// Văn phạm: { start, rules: { NT: [[sym,...], ...] }, nts, terms }, [] là ε.
function G(start, spec) {
  const rules = {};
  for (const [lhs, rhs] of Object.entries(spec)) {
    rules[lhs] = rhs.split('|').map(s => {
      const t = s.trim();
      return t === 'ε' ? [] : t.split(/\s+/);
    });
  }
  const nts = new Set(Object.keys(rules));
  const terms = new Set();
  for (const prods of Object.values(rules)) {
    for (const rhs of prods) {
      for (const s of rhs) {
        if (!nts.has(s)) terms.add(s);
      }
    }
  }
  return { start, rules, nts, terms };
}

const isNT = (g, s) => g.nts.has(s);

// Ghép bậc k: u ⊕_k v = tiền tố độ dài min(k, |uv|)
function kConcat(setA, setB, k) {
  const out = new Set();
  for (const a of setA) {
    const aa = a === 'ε' ? [] : a.split(' ');
    if (aa.length >= k) {
      out.add(aa.slice(0, k).join(' '));
      continue;
    }
    for (const b of setB) {
      const bb = b === 'ε' ? [] : b.split(' ');
      const c = [...aa, ...bb].slice(0, k);
      out.add(c.length ? c.join(' ') : 'ε');
    }
  }
  return out;
}

function firstKOfSeq(g, seq, F, k) {
  let acc = new Set(['ε']);
  for (const sym of seq) {
    const symSet = isNT(g, sym) ? F[sym] : new Set([sym]);
    acc = kConcat(acc, symSet, k);
    if (acc.size === 0) break;
  }
  return acc;
}

function computeFirstK(g, k) {
  const F = {};
  for (const nt of g.nts) F[nt] = new Set();
  let ch = true;
  while (ch) {
    ch = false;
    for (const A of g.nts) {
      for (const rhs of g.rules[A]) {
        const res = firstKOfSeq(g, rhs, F, k);
        for (const x of res) {
          if (!F[A].has(x)) { F[A].add(x); ch = true; }
        }
      }
    }
  }
  return F;
}

function computeFollowK(g, F, k, useDollarForK1 = false) {
  const FL = {};
  for (const nt of g.nts) FL[nt] = new Set();
  FL[g.start].add(useDollarForK1 && k === 1 ? '$' : 'ε');
  let ch = true;
  while (ch) {
    ch = false;
    for (const A of g.nts) {
      for (const rhs of g.rules[A]) {
        for (let i = 0; i < rhs.length; i++) {
          const B = rhs[i];
          if (!isNT(g, B)) continue;
          const beta = rhs.slice(i + 1);
          const fBeta = firstKOfSeq(g, beta, F, k);
          const combined = kConcat(fBeta, FL[A], k);
          for (const x of combined) {
            if (!FL[B].has(x)) { FL[B].add(x); ch = true; }
          }
        }
      }
    }
  }
  return FL;
}

// Kiểm tra Định lý LL(1) tr.11 cho từng ký hiệu không kết thúc
function checkLL1Theorem(g) {
  const F1 = computeFirstK(g, 1);
  const FL1 = computeFollowK(g, F1, 1, true);
  const byNT = {};
  for (const A of g.nts) {
    const prods = g.rules[A];
    const vp1 = [], vp2 = [];
    for (let i = 0; i < prods.length; i++) {
      const fi = firstKOfSeq(g, prods[i], F1, 1);
      for (let j = i + 1; j < prods.length; j++) {
        const fj = firstKOfSeq(g, prods[j], F1, 1);
        for (const x of fi) {
          if (fj.has(x)) vp1.push({ i, j, tok: x });
        }
      }
      if (fi.has('ε')) {
        for (let j = 0; j < prods.length; j++) {
          if (i === j) continue;
          const fj = firstKOfSeq(g, prods[j], F1, 1);
          for (const x of fj) {
            if (x !== 'ε' && FL1[A].has(x)) vp2.push({ epsIdx: i, otherIdx: j, tok: x });
          }
        }
      }
    }
    byNT[A] = { ll1: vp1.length === 0 && vp2.length === 0, vp1, vp2 };
  }
  return { allLL1: Object.values(byNT).every(r => r.ll1), byNT, F1, FL1 };
}

function isStrongLLk(g, k) {
  const Fk = computeFirstK(g, k);
  const FLk = computeFollowK(g, Fk, k, false);
  for (const A of g.nts) {
    const sets = g.rules[A].map(rhs => kConcat(firstKOfSeq(g, rhs, Fk, k), FLk[A], k));
    for (let i = 0; i < sets.length; i++) {
      for (let j = i + 1; j < sets.length; j++) {
        for (const x of sets[i]) {
          if (sets[j].has(x)) return false;
        }
      }
    }
  }
  return true;
}

function isSimpleLL1(g) {
  for (const A of g.nts) {
    const firsts = new Set();
    for (const rhs of g.rules[A]) {
      if (rhs.length === 0 || isNT(g, rhs[0]) || firsts.has(rhs[0])) return false;
      firsts.add(rhs[0]);
    }
  }
  return true;
}

function minLen(g) {
  const m = {};
  for (const k of g.nts) m[k] = Infinity;
  let ch = true;
  while (ch) {
    ch = false;
    for (const k of g.nts) {
      for (const r of g.rules[k]) {
        const v = r.reduce((a, s) => a + (isNT(g, s) ? m[s] : 1), 0);
        if (v < m[k]) { m[k] = v; ch = true; }
      }
    }
  }
  return m;
}

function lang(g, n) {
  const ml = minLen(g), out = new Set(), seen = new Set();
  (function go(form) {
    const key = form.join(' ');
    if (seen.has(key)) return;
    seen.add(key);
    if (form.reduce((a, s) => a + (isNT(g, s) ? ml[s] : 1), 0) > n) return;
    const i = form.findIndex(s => isNT(g, s));
    if (i < 0) { out.add(form.join(' ')); return; }
    for (const r of g.rules[form[i]]) go([...form.slice(0, i), ...r, ...form.slice(i + 1)]);
  })([g.start]);
  return out;
}

const sameLang = (g1, g2, n) => [...lang(g1, n)].sort().join('|') === [...lang(g2, n)].sort().join('|');
const setEq = (s, arr) => s.size === arr.length && arr.every(x => s.has(x));

/* ================= 1. SLIDE & MỨC 2 (q06–q09, q14) ================= */
console.log('1. Slide & mức 2 (q06–q09, q14)');
{
  const g = G('S', { S: 'a A S | b', A: 'b S A | a' });
  const F2 = computeFirstK(g, 2);
  ok(setEq(F2.S, ['a a', 'a b', 'b']), 'q06: FIRST_2(S) = {aa, ab, b}');
  ok(!setEq(F2.S, ['a a', 'a b']), 'q06 nhiễu quên b: sai');
  const r = checkLL1Theorem(g);
  ok(r.allLL1 && isSimpleLL1(g), 'q09(a): S -> aAS | b, A -> bSA | a là LL(1) đơn giản');
  ok(setEq(r.FL1.A, ['a', 'b']), 'q07: FOLLOW_1(A) = {a, b} (không chứa $)');
  ok(!r.FL1.A.has('$'), 'q07 nhiễu thêm $: sai');
}
{
  const g = G('S', { S: 'a b | a c' });
  ok(!isStrongLLk(g, 1) && isStrongLLk(g, 2), 'q08: S -> ab | ac không LL(1), là LL(2)');
  ok(!isSimpleLL1(g), 'q09(d): S -> ab | ac không là LL(1) đơn giản');
  ok(isSimpleLL1(G('S', { S: 'a S b | c' })), 'q09(b): S -> aSb | c là LL(1) đơn giản');
  ok(!isSimpleLL1(G('E', { E: "T E'", "E'": "+ T E' | ε", T: "F T'", "T'": "* F T' | ε", F: '( E ) | id' })), 'q09(c): E/T/F không đơn giản');
  ok(isSimpleLL1(G('BasicType', { BasicType: 'INTEGER | CHAR' })), 'q09(e): BasicType là LL(1) đơn giản');
}
{
  const gConst = G('Constant', { Constant: 'Sign ConstVal | CHARCONST', Sign: '+ | - | ε', ConstVal: 'id | num' });
  const rC = checkLL1Theorem(gConst);
  ok(rC.allLL1 && setEq(rC.FL1.Sign, ['id', 'num']), 'q14: constant thỏa LL(1), FOLLOW(Sign)={id, num}');
  const gType = G('Type', { Type: 'id | BasicType | ARRAY (. num .) OF Type', BasicType: 'INTEGER | CHAR' });
  ok(checkLL1Theorem(gType).allLL1, 'q14: type và basictype thỏa LL(1)');
}

/* ================= 2. MỨC 3 (q16–q25) ================= */
console.log('2. Mức 3 (q16–q25)');
{
  const g16 = G('S', { S: 'A B', A: 'a A | ε', B: 'b c | d' });
  const F2 = computeFirstK(g16, 2);
  ok(setEq(F2.A, ['ε', 'a', 'a a']), 'q16: FIRST_2(A) = {ε, a, aa}');
  ok(setEq(F2.B, ['b c', 'd']), 'q16: FIRST_2(B) = {bc, d}');
  ok(setEq(F2.S, ['a a', 'a b', 'a d', 'b c', 'd']), 'q16: FIRST_2(S) = {aa, ab, ad, bc, d}');
}
{
  const g17 = G('S', { S: 'A B e | A c d', A: 'a | ε', B: 'b C g | ε', C: 'f | ε' });
  const F2 = computeFirstK(g17, 2);
  const FL2 = computeFollowK(g17, F2, 2, false);
  ok(setEq(FL2.A, ['b f', 'b g', 'c d', 'e']), 'q17: FOLLOW_2(A) = {bf, bg, cd, e}');
  ok(setEq(FL2.B, ['e']), 'q17: FOLLOW_2(B) = {e}');
  ok(setEq(FL2.C, ['g e']), 'q17: FOLLOW_2(C) = {ge}');
}
{
  ok(!checkLL1Theorem(G('S', { S: 'a b S | a c' })).allLL1, 'q18(a) không LL(1)');
  ok(!checkLL1Theorem(G('S', { S: 'S + a | a' })).allLL1, 'q18(b) không LL(1)');
  ok(checkLL1Theorem(G('S', { S: 'A b | c', A: 'a A | ε' })).allLL1, 'q18(c) là LL(1)');
  ok(!checkLL1Theorem(G('S', { S: 'A a', A: 'a | ε' })).allLL1, 'q18(d) không LL(1)');
  ok(!checkLL1Theorem(G('S', { S: 'A | B', A: 'a | ε', B: 'b | ε' })).allLL1, 'q18(e) không LL(1)');
}
{
  const g19 = G('S', { S: 'A b', A: 'B C | b', B: 'a | ε', C: 'c | ε' });
  const r = checkLL1Theorem(g19);
  ok(!r.allLL1 && r.byNT.A.vp1.length === 0 && r.byNT.A.vp2.length === 1 && r.byNT.A.vp2[0].tok === 'b',
    'q19: A thỏa đk 1, vi phạm đk 2 tại b do BC =>* ε');
  ok(r.byNT.B.ll1 && r.byNT.C.ll1, 'q19: B và C thỏa LL(1)');
}
{
  const g20 = G('S', { S: 'A B | c D', A: 'a A | ε', B: 'b B | a | ε', D: 'd B | d' });
  const r = checkLL1Theorem(g20);
  ok(r.byNT.S.ll1, 'q20: S -> LL1');
  ok(!r.byNT.A.ll1 && r.byNT.A.vp1.length === 0 && r.byNT.A.vp2.length > 0, 'q20: A -> VP2');
  ok(r.byNT.B.ll1, 'q20: B -> LL1');
  ok(!r.byNT.D.ll1 && r.byNT.D.vp1.length > 0 && r.byNT.D.vp2.length === 0, 'q20: D -> VP1');
}
{
  const g21a = G('S', { S: 'a A | b', A: 'c A | ε' });
  const g21b = G('S', { S: 'a S b | c' });
  const g21c = G('S', { S: 'a A | a B', A: 'b', B: 'c' });
  const g21d = G('S', { S: 'S a | b' });
  ok(checkLL1Theorem(g21a).allLL1 && !isSimpleLL1(g21a), 'q21(a): LL(1) nhưng không đơn giản');
  ok(checkLL1Theorem(g21b).allLL1 && isSimpleLL1(g21b), 'q21(b): LL(1) đơn giản');
  ok(!checkLL1Theorem(g21c).allLL1 && !checkLL1Theorem(g21d).allLL1, 'q21(c,d): không LL(1)');
}
{
  const g22 = G('Decl', {
    Decl: 'FUNC id Params : BasicType | PROC id Params ;',
    Params: '( Param Params2 ) | ε',
    Params2: '; Param Params2 | ε',
    Param: 'id : BasicType | VAR id : BasicType',
    BasicType: 'INTEGER | CHAR'
  });
  const r = checkLL1Theorem(g22);
  ok(r.allLL1 && setEq(r.FL1.Params, [':', ';']) && setEq(r.FL1.Params2, [')']), 'q22: Params KPL thỏa LL(1)');
}
{
  const g23 = G('Item', { Item: 'id OptInit = num', OptInit: '= Expr | : Type | ε', Expr: 'num', Type: 'INT' });
  const r = checkLL1Theorem(g23);
  ok(!r.allLL1 && r.byNT.OptInit.vp1.length === 0 && r.byNT.OptInit.vp2[0].tok === '=', 'q23: OptInit vi phạm đk 2 tại =');
}
{
  const g24 = G('S', { S: 'a b A | a c B | d', A: 'a A | ε', B: 'b B | ε' });
  ok(!isStrongLLk(g24, 1) && isStrongLLk(g24, 2), 'q24: không LL(1), là LL(2)');
}
{
  const g25raw = G('Stmt', { Stmt: 'Ref := num ; | ( Ref )', Ref: 'id | id [ num ] | id . id' });
  const g25 = G('Stmt', { Stmt: 'Ref := num ; | ( Ref )', Ref: "id Ref'", "Ref'": '[ num ] | . id | ε' });
  ok(!isStrongLLk(g25raw, 1) && isStrongLLk(g25raw, 2), 'q25: Ref gốc LL(2)');
  const r = checkLL1Theorem(g25);
  ok(r.allLL1 && sameLang(g25raw, g25, 7) && setEq(r.FL1["Ref'"], [':=', ')']), 'q25: Ref sau nhân tử trái là LL(1), cùng ngôn ngữ');
}

/* ================= 3. MỨC 4 (q26–q29) & TỰ LUẬN (tl1–tl4) ================= */
console.log('3. Mức 4 & tự luận');
{
  const g26 = G('S', { S: 'A B', A: 'a A | ε', B: 'a b | b' });
  const r = checkLL1Theorem(g26);
  ok(setEq(r.FL1.A, ['a', 'b']) && !r.allLL1 && r.byNT.A.vp2[0].tok === 'a', 'q26: FOLLOW(A)={a,b}, vi phạm đk 2 tại a');
  const g26fix = G('S', { S: 'a S | b' });
  ok(sameLang(g26, g26fix, 7) && checkLL1Theorem(g26fix).allLL1 && isSimpleLL1(g26fix), 'q26(d): S -> aS | b tương đương và LL(1) đơn giản');
}
{
  const g27 = G('S', { S: 'A b | B c', A: 'a A | a', B: 'a B | a' });
  ok(!isStrongLLk(g27, 1) && !isStrongLLk(g27, 2) && !isStrongLLk(g27, 3) && !isStrongLLk(g27, 4), 'q27: không LL(k) với k=1..4');
  const g27fix = G('S', { S: "a S'", "S'": "a S' | b | c" });
  const g27bad1 = G('S', { S: "a S'", "S'": "a S' | b | c | ε" });
  const g27bad2 = G('S', { S: 'a A b | a B c', A: 'a A | ε', B: 'a B | ε' });
  ok(sameLang(g27, g27fix, 7) && checkLL1Theorem(g27fix).allLL1 && isSimpleLL1(g27fix), 'q27(d): sửa sang LL(1) đơn giản');
  ok(!sameLang(g27, g27bad1, 5), 'q27(d) nhiễu thêm ε: khác ngôn ngữ');
  ok(!isStrongLLk(g27bad2, 2), 'q27(d) nhiễu đẩy 1 chữ a: vẫn không LL(2)');
}
{
  const gFacLL2 = G('Expr', { Expr: 'Factor ExprTail', ExprTail: '+ Factor ExprTail | ε', Factor: 'CHAR | id (. Expr .) | NUM | id | id ( Expr ) | ( Expr )' });
  const gFacLL1 = G('Expr', { Expr: 'Factor ExprTail', ExprTail: '+ Factor ExprTail | ε', Factor: 'CHAR | NUM | ( Expr ) | id FactorTail', FactorTail: '(. Expr .) | ( Expr ) | ε' });
  ok(!isStrongLLk(gFacLL2, 1) && isStrongLLk(gFacLL2, 2), 'q28: Factor 6 nhánh là LL(2)');
  ok(checkLL1Theorem(gFacLL1).allLL1 && sameLang(gFacLL2, gFacLL1, 5), 'q28: Factor nhân tử trái là LL(1), cùng ngôn ngữ');
}
{
  const g29 = G('S', { S: 'A b | c', A: 'B a | ε', B: 'b | ε' });
  const r = checkLL1Theorem(g29);
  ok(setEq(r.FL1.A, ['b']) && setEq(r.FL1.B, ['a']), 'q29: FOLLOW(A)={b}, FOLLOW(B)={a}');
  ok(r.byNT.S.ll1 && r.byNT.B.ll1 && !r.byNT.A.ll1 && r.byNT.A.vp2[0].tok === 'b', 'q29: S, B thỏa LL(1); A vi phạm đk 2 tại b');
}
{
  const tl1 = G('S', { S: 'a A B | b C', A: 'c A | ε', B: 'd | e', C: 'c C | ε' });
  const r = checkLL1Theorem(tl1);
  ok(r.allLL1 && !isSimpleLL1(tl1) && setEq(r.FL1.S, ['$']) && setEq(r.FL1.A, ['d', 'e']) && setEq(r.FL1.B, ['$']) && setEq(r.FL1.C, ['$']), 'tl1: chứng minh LL(1)');
}
{
  const tl2 = G('S', { S: 'A B C', A: 'a A | ε', B: 'b B | ε', C: 'a | b | c' });
  const r = checkLL1Theorem(tl2);
  ok(!r.allLL1 && setEq(r.FL1.A, ['a', 'b', 'c']) && setEq(r.FL1.B, ['a', 'b', 'c']) && setEq(r.FL1.C, ['$']), 'tl2: FOLLOW');
  ok(r.byNT.S.ll1 && r.byNT.C.ll1 && r.byNT.A.vp2[0].tok === 'a' && r.byNT.B.vp2[0].tok === 'b', 'tl2: vi phạm đk 2 tại A(a) và B(b)');
}
{
  const tl3 = G('S', { S: 'a A c | a B d', A: 'b | ε', B: 'b e | f' });
  const F2 = computeFirstK(tl3, 2);
  const FL2 = computeFollowK(tl3, F2, 2, false);
  ok(setEq(firstKOfSeq(tl3, ['a', 'A', 'c'], F2, 2), ['a b', 'a c']), 'tl3: FIRST_2(aAc)={ab, ac}');
  ok(setEq(firstKOfSeq(tl3, ['a', 'B', 'd'], F2, 2), ['a b', 'a f']), 'tl3: FIRST_2(aBd)={ab, af}');
  ok(setEq(FL2.A, ['c']) && setEq(FL2.B, ['d']), 'tl3: FOLLOW_2(A)={c}, FOLLOW_2(B)={d}');
  ok(!isStrongLLk(tl3, 1) && !isStrongLLk(tl3, 2) && isStrongLLk(tl3, 3), 'tl3: không LL(1), không LL(2), là LL(3)');
}
{
  const tl4raw = G('AssignSt', { AssignSt: 'Variable := Expr | FuncIdent := Expr', Variable: 'id | id (. Expr .)', FuncIdent: 'id', Expr: 'num' });
  const tl4LL2 = G('AssignSt', { AssignSt: 'id (. Expr .) := Expr | id := Expr', Expr: 'num' });
  const tl4LL1 = G('AssignSt', { AssignSt: 'id AssignTail', AssignTail: '(. Expr .) := Expr | := Expr', Expr: 'num' });
  ok(!isStrongLLk(tl4raw, 1) && !isStrongLLk(tl4raw, 2) && !isStrongLLk(tl4raw, 3), 'tl4: gốc nhập nhằng, không LL(k)');
  ok(sameLang(tl4raw, tl4LL2, 7) && !isStrongLLk(tl4LL2, 1) && isStrongLLk(tl4LL2, 2), 'tl4: dạng tường minh là LL(2), cùng ngôn ngữ');
  ok(sameLang(tl4raw, tl4LL1, 7) && checkLL1Theorem(tl4LL1).allLL1, 'tl4: nhân tử trái là LL(1), cùng ngôn ngữ');
}

/* ================= 4. KIỂM TRA CẤU TRÚC & MARKDOWN TRONG web/data/ch08.js ================= */
console.log('4. Cấu trúc & mini-markdown web/data/ch08.js');
{
  const root = path.join(__dirname, '..');
  const ctx = {};
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(root, 'data/_registry.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(root, 'data/ch08.js'), 'utf8'), ctx);
  const ch8 = ctx.DATA.chapters[8];
  ok(!!ch8, 'nạp được DATA Bài 8');
  if (ch8) {
    ok(ch8.notes.length === 6, 'đúng 6 thẻ kiến thức K1–K6');
    const normalQs = ch8.questions.filter(q => !q.essay);
    const essayQs = ch8.questions.filter(q => q.essay);
    ok(ch8.questions.length === 43 && normalQs.length === 37 && essayQs.length === 6, 'đúng 43 câu (37 trắc nghiệm + 6 tự luận)');

    // Regex của util.js là /\*\*([^*]+)\*\*/g nên không được có * lẻ bên trong **...**
    const hasBrokenBold = s => {
      if (typeof s !== 'string') return false;
      const stripped = s.replace(/\*\*[^*]+\*\*/g, '');
      return stripped.includes('**');
    };
    let brokenCount = 0;
    function scanVal(v, where) {
      if (typeof v === 'string') {
        if (hasBrokenBold(v)) {
          brokenCount++;
          console.error('  BROKEN BOLD tại ' + where + ': ' + v.slice(0, 80));
        }
      } else if (Array.isArray(v)) {
        v.forEach((x, i) => scanVal(x, where + '[' + i + ']'));
      } else if (v && typeof v === 'object') {
        Object.entries(v).forEach(([k, val]) => scanVal(val, where + '.' + k));
      }
    }
    scanVal(ch8.notes, 'notes');
    scanVal(ch8.questions, 'questions');
    ok(brokenCount === 0, 'không có **đậm** chứa ký tự * gây hỏng mini-markdown');
  }
}

/* ================= 5. ĐỀ NÂNG CAO q31–q37, tl5, tl6 (design/ch08-nang-cao.md) =================
   Thư viện LL(k) riêng của khối này: FIRST_k, FOLLOW_k (cuối xâu là ε theo tr.7), tập dự đoán LA_k,
   strong LL(k) (theo FOLLOW_k), LL(k) THEO ĐỊNH NGHĨA tr.8 (duyệt mọi cặp (A, FIRST_k của phần đứng sau)
   đến được từ S), k nhỏ nhất, đếm cây, so ngôn ngữ. Văn phạm viết "S -> a B | eps ; B -> b". */
console.log('5. Đề nâng cao q31–q37, tl5, tl6');
const NC = (() => {
// Thư viện kiểm LL(k) cho đề nâng cao Bài 8 (nháp).
// Văn phạm: { S: [['a','A','b'], []], ... } ; ký hiệu không kết thúc = khóa của object.
function G(text) { // "S -> a A b | eps ; A -> x | eps"
  const g = {}; let start = null;
  for (const rule of text.split(';').map(s => s.trim()).filter(Boolean)) {
    const [lhs, rhs] = rule.split('->').map(s => s.trim());
    if (!start) start = lhs;
    g[lhs] = g[lhs] || [];
    for (const alt of rhs.split('|')) {
      const syms = alt.trim().split(/\s+/).filter(s => s && s !== 'eps' && s !== 'ε');
      g[lhs].push(syms);
    }
  }
  g.__start = start; return g;
}
const NT = g => Object.keys(g).filter(k => k !== '__start');
const isNT = (g, s) => Object.prototype.hasOwnProperty.call(g, s) && s !== '__start';
const SEP = ' ';
// xâu = mảng ký hiệu, mã hóa bằng join(' ')
const enc = a => a.join(SEP); const dec = s => s === '' ? [] : s.split(SEP);
function concatK(A, B, k) { const r = new Set(); for (const x of A) { const xa = dec(x); if (xa.length >= k) { r.add(x); continue; } for (const y of B) r.add(enc(xa.concat(dec(y)).slice(0, k))); } return r; }
function firstK(g, k) {
  const F = {}; for (const n of NT(g)) F[n] = new Set();
  let ch = true;
  while (ch) { ch = false;
    for (const n of NT(g)) for (const alt of g[n]) for (const x of seqFirst(g, F, alt, k)) if (!F[n].has(x)) { F[n].add(x); ch = true; } }
  return F;
}
function seqFirst(g, F, seq, k) { let cur = new Set(['']); for (const s of seq) { const S = isNT(g, s) ? F[s] : new Set([s]); cur = concatK(cur, S, k); } return cur; }
function followK(g, k, F) { // kết thúc xâu = ε (theo công thức tr.7); dùng '$' nếu muốn thì thêm S' -> S $
  F = F || firstK(g, k); const FO = {}; for (const n of NT(g)) FO[n] = new Set(); FO[g.__start].add('');
  let ch = true;
  while (ch) { ch = false;
    for (const n of NT(g)) for (const alt of g[n]) alt.forEach((s, i) => { if (!isNT(g, s)) return;
      const add = concatK(seqFirst(g, F, alt.slice(i + 1), k), FO[n], k);
      for (const x of add) if (!FO[s].has(x)) { FO[s].add(x); ch = true; } }); }
  return FO;
}
const inter = (A, B) => [...A].filter(x => B.has(x));
// Strong LL(k): LA_k(A->α) = FIRST_k(α FOLLOW_k(A)) rời nhau
function strongLL(g, k) {
  const F = firstK(g, k), FO = followK(g, k, F); const bad = [];
  for (const n of NT(g)) { const las = g[n].map(a => concatK(seqFirst(g, F, a, k), FO[n], k));
    for (let i = 0; i < las.length; i++) for (let j = i + 1; j < las.length; j++) { const c = inter(las[i], las[j]); if (c.length) bad.push({ n, i, j, c }); } }
  return { ok: bad.length === 0, bad };
}
function laSets(g, k) { const F = firstK(g, k), FO = followK(g, k, F); const r = {}; for (const n of NT(g)) r[n] = g[n].map(a => [...concatK(seqFirst(g, F, a, k), FO[n], k)].sort()); return r; }
// LL(k) theo định nghĩa (tr.8): xét mọi cặp (A, L) với L = FIRST_k(α) của dạng câu trái w A α
function fullLL(g, k) {
  const F = firstK(g, k); const seen = new Map(); const key = (n, L) => n + '|' + [...L].sort().join(',');
  const q = [[g.__start, new Set([''])]]; seen.set(key(g.__start, q[0][1]), q[0]);
  const bad = [];
  while (q.length) { const [n, L] = q.shift();
    const las = g[n].map(a => concatK(seqFirst(g, F, a, k), L, k));
    for (let i = 0; i < las.length; i++) for (let j = i + 1; j < las.length; j++) { const c = inter(las[i], las[j]); if (c.length) bad.push({ n, L: [...L], i, j, c }); }
    for (const alt of g[n]) alt.forEach((s, i) => { if (!isNT(g, s)) return; const L2 = concatK(seqFirst(g, F, alt.slice(i + 1), k), L, k); const kk = key(s, L2); if (!seen.has(kk)) { seen.set(kk, 1); q.push([s, L2]); } }); }
  return { ok: bad.length === 0, bad, contexts: [...seen.keys()] };
}
function minK(g, test, max = 8) { for (let k = 1; k <= max; k++) if (test(g, k).ok) return k; return null; }
// đếm cây suy dẫn của xâu w (mảng) — văn phạm không chu trình ε
function countTrees(g, w) {
  const memo = new Map();
  function sym(s, i, j) { if (!isNT(g, s)) return (j === i + 1 && w[i] === s) ? 1 : 0;
    const kk = s + ',' + i + ',' + j; if (memo.has(kk)) return memo.get(kk); memo.set(kk, 0);
    let t = 0; for (const alt of g[s]) t += seq(alt, 0, i, j); memo.set(kk, t); return t; }
  function seq(alt, p, i, j) { if (p === alt.length) return i === j ? 1 : 0; let t = 0;
    for (let m = i; m <= j; m++) { const a = sym(alt[p], i, m); if (a) t += a * seq(alt, p + 1, m, j); } return t; }
  return sym(g.__start, 0, w.length);
}
function terminals(g) { const t = new Set(); for (const n of NT(g)) for (const a of g[n]) for (const s of a) if (!isNT(g, s)) t.add(s); return [...t].sort(); }
function* allStrings(alpha, n) { for (let len = 0; len <= n; len++) { const idx = Array(len).fill(0); while (true) { yield idx.map(i => alpha[i]); let p = len - 1; while (p >= 0 && ++idx[p] === alpha.length) { idx[p] = 0; p--; } if (p < 0) break; } } }
function language(g, n, alpha) { alpha = alpha || terminals(g); const L = []; for (const w of allStrings(alpha, n)) if (countTrees(g, w) > 0) L.push(enc(w)); return L; }
function sameLang(g1, g2, n) { const alpha = [...new Set(terminals(g1).concat(terminals(g2)))].sort(); const a = language(g1, n, alpha), b = new Set(language(g2, n, alpha)); const diff = a.filter(x => !b.has(x)).concat([...b].filter(x => !a.includes(x))); return { ok: diff.length === 0, diff: diff.slice(0, 5), count: a.length }; }
function ambiguous(g, n) { for (const w of allStrings(terminals(g), n)) { const c = countTrees(g, w); if (c > 1) return { amb: true, w: enc(w), c }; } return { amb: false }; }
const show = S => '{' + [...S].map(x => x === '' ? 'ε' : x.replace(/ /g, '')).sort().join(', ') + '}';

return { G, firstK, followK, strongLL, fullLL, laSets, minK, countTrees, language, sameLang, ambiguous, show, seqFirst };
})();
{
const L = NC, set = L.show;
const kFull = (g, max = 7) => L.minK(g, L.fullLL, max), kStrong = (g, max = 7) => L.minK(g, L.strongLL, max);
const okN = (id, c, m) => ok(c, id + ': ' + m);
const flat = arr => arr.map(x => x.replace(/ /g, '')).join();
// công cụ thử trên đáp án đã biết của nguồn
const metu = L.G('S -> A a b d | c A b c d ; A -> a | b | eps');
okN('công cụ', kFull(metu) === 2 && !L.strongLL(metu, 2).ok, 'METU 3b: LL(2), không strong LL(2)');
okN('công cụ', kFull(L.G('A -> a B a a | b C b a ; B -> b | eps ; C -> b | eps')) === 2, 'Toronto 2015: LL(2)');
okN('công cụ', kFull(L.G('Z -> X ; X -> Y | b Y a ; Y -> c | c a')) === 3, 'Toronto 2010: LL(3)');
const usf = L.G('A -> B A B A | eps ; B -> o');
okN('công cụ', L.ambiguous(usf, 6).amb && kFull(usf) === null, 'USF 6: nhập nhằng, không LL(k)');
okN('công cụ', kFull(L.G('S -> a A c | a B d ; A -> b | eps ; B -> b e | f')) === 3, 'tl3 vẫn LL(3)');

// q31
okN('q31', kFull(L.G('S -> a A ; A -> b | b c')) === 2, '(c) S → aA, A → b | bc là LL(2), không LL(1)');
for (const t of ['S -> a A ; A -> b | b c', 'S -> a A c | a B d ; A -> b | eps ; B -> b e | f', 'S -> p A q r | q A r q ; A -> q | eps'])
  for (let k = 1; k <= 4; k++) { const g = L.G(t); if (L.fullLL(g, k).ok) okN('q31', L.fullLL(g, k + 1).ok, '(a)(b) LL(' + k + ') ⇒ LL(' + (k + 1) + '): ' + t); }
{ const g = L.G('S -> X a a ; X -> a | eps'), F2 = L.firstK(g, 2);
  okN('q31', kFull(g) === 3 && set(L.seqFirst(g, F2, ['a'], 2)) === '{a}' && set(L.seqFirst(g, F2, [], 2)) === '{ε}', '(d) FIRST₂ vế phải rời nhau nhưng là LL(3)'); }

// q32
const g32 = L.G('S -> a B b c | c C a ; B -> b | eps ; C -> a C | eps');
const FO32 = L.followK(g32, 2), LA32 = L.laSets(g32, 2), F132 = L.followK(g32, 1);
okN('q32', set(FO32.B) === '{bc}' && set(FO32.C) === '{a}', 'FOLLOW₂(B) = {bc}, FOLLOW₂(C) = {a}');
okN('q32', LA32.B.map(flat).join('|') === 'bb|bc' && LA32.C.map(flat).join('|') === 'aa|a', 'LA₂(B→b)={bb}, LA₂(B→ε)={bc}, LA₂(C→aC)={aa}, LA₂(C→ε)={a}');
okN('q32', kFull(g32) === 2 && kStrong(g32) === 2 && set(F132.B) === '{b}' && set(F132.C) === '{a}', 'LL(2), không LL(1) (b ∈ FOLLOW₁(B), a ∈ FOLLOW₁(C))');

// q33 (EBNF → BNF; dấu chấm viết là "dot")
const g33 = L.G('S -> begin L end ; L -> T M | eps ; M -> dot T M | eps ; T -> id P | if E then T ; P -> ( E ) | eps ; E -> id N ; N -> + id N | eps');
const F33 = L.firstK(g33, 1), FO33 = L.followK(g33, 1, F33);
okN('q33', set(F33.L) === '{id, if, ε}' && set(FO33.L) === '{end}' && set(FO33.T) === '{dot, end}' && set(FO33.E) === '{), then}', '4 ô FIRST/FOLLOW');
okN('q33', kFull(g33) === 1, 'văn phạm EBNF thỏa LL(1)');

// q34
const D34 = [['C -> f ( A ) ; A -> E R | eps ; R -> , E R | eps ; E -> id | num', 1],
  ['P -> f ( Ps ) ; Ps -> id R ; R -> , id R | O ; O -> , dots | eps', 2],
  ['C -> f ( A ) ; A -> Lp It ; Lp -> It , Lp | eps ; It -> id | ( It )', null],
  ['B -> begin L end ; L -> St sc L | eps ; St -> id | eps', 1]];
D34.forEach(([t, k], i) => okN('q34', kFull(L.G(t), 8) === k, 'D' + (i + 1) + ' bậc ' + (k || 'không LL(k), kiểm tới k = 8')));

// q35
const g35 = L.G('S -> A A ; A -> a A | eps');
okN('q35', [[], ['a'], ['a', 'a']].map(w => L.countTrees(g35, w)).join() === '1,2,3', 'ε, a, aa có 1, 2, 3 cây');
okN('q35', kFull(g35, 8) === null && L.sameLang(g35, L.G('S -> a S | eps'), 10).ok, 'không LL(k) tới k = 8; L(G) = L(S → aS | ε)');

// q36
const g36 = L.G('S -> p A q r | q A r q ; A -> q | eps');
okN('q36', set(L.followK(g36, 2).A) === '{qr, rq}', '(a) FOLLOW₂(A)');
okN('q36', L.laSets(g36, 2).A.map(x => x.join()).join('|') === 'q q,q r|q r,r q' && !L.strongLL(g36, 2).ok, '(b) LA₂ giao tại qr');
okN('q36', L.fullLL(g36, 2).ok && !L.fullLL(g36, 1).ok, '(c) LL(2) theo định nghĩa, không LL(1)');
const g36d = L.G('S -> p A q r | q B r q ; A -> q | eps ; B -> q | eps');
okN('q36', L.strongLL(g36d, 2).ok && L.sameLang(g36, g36d, 6).ok && !L.sameLang(g36, L.G('S -> p q q r | q q r q'), 6).ok, '(d) tách A, B: LA₂ rời nhau, cùng ngôn ngữ; bỏ A → ε đổi ngôn ngữ');

// q37
const V37 = 'V -> id | id [ Ex ] ; Ex -> T X ; X -> + T X | eps ; T -> V | num';
const g37 = L.G('As -> Ls Ex ; Ls -> Lf | Ls Lf ; Lf -> V := ; ' + V37), g37b = L.G('As -> Lf M ; M -> Lf M | Ex ; Lf -> V := ; ' + V37);
const tail37 = ' ; V -> id I ; I -> [ Ex ] | eps ; Ex -> T X ; X -> + T X | eps ; T -> V | num';
const g37c = L.G('As -> V := R ; R -> V Tl | num X ; Tl -> := R | X' + tail37);
okN('q37', L.sameLang(g37, g37b, 6).ok && kFull(g37b) === null, '(b) khử đệ quy trái: cùng ngôn ngữ, không LL(k) tới k = 7');
okN('q37', kFull(g37c) === 1 && L.sameLang(g37, g37c, 6).ok, '(c) đáp án: LL(1), cùng ngôn ngữ');
okN('q37', kFull(L.G('As -> Lf M ; M -> Lf M | Ex ; Lf -> id I := ; I -> [ Ex ] | eps ; Ex -> T X ; X -> + T X | eps ; T -> id I | num')) === null, '(c) nhiễu b vẫn không LL(k)');
okN('q37', kFull(L.G('As -> V := R ; R -> V Tl | Ex ; Tl -> := R | X' + tail37)) === null, '(c) nhiễu c vẫn không LL(k)');
{ const w = L.G('As -> V := R ; R -> V Tl | num ; Tl -> := R | X' + tail37);
  okN('q37', kFull(w) === 1 && L.countTrees(w, 'id := num + id'.split(' ')) === 0 && L.countTrees(g37, 'id := num + id'.split(' ')) === 1, '(c) nhiễu d LL(1) nhưng mất id := num + id'); }
{ const a = 'id := id [ id ] := num'.split(' '), b = 'id := id [ id ] + num'.split(' ');
  okN('q37', L.countTrees(g37b, a) === 1 && L.countTrees(g37b, b) === 1, '(b) x := a[i] := 1 và x := a[i] + 1 chung 6 ký hiệu đầu'); }

// tl5
const g5 = L.G('S -> a X | X c ; X -> b | b c');
okN('tl5', kFull(g5) === 3 && L.fullLL(g5, 2).bad[0].c.join() === 'b c' && kStrong(g5) === null, 'LL(3); xung đột LL(2) tại bc; strong không qua với mọi k');
const g5a = L.G('S -> a b T | b c T ; T -> c | eps');
okN('tl5', L.sameLang(g5, g5a, 6).ok && kFull(g5a) === 1, '(4) đáp án LL(1), cùng 4 xâu');
okN('tl5', !L.sameLang(g5, L.G('S -> a b T | b c ; T -> c | eps'), 6).ok && kFull(L.G('S -> a X | b c T ; X -> b | b c ; T -> c | eps')) !== 1, '(4) nhiễu c đổi ngôn ngữ, nhiễu b chưa LL(1)');
{ const d = L.G('S -> a X | X c ; X -> b T ; T -> c | eps'); okN('tl5', L.sameLang(g5, d, 6).ok && !L.fullLL(d, 1).ok, '(4) nhiễu d cùng ngôn ngữ nhưng không LL(1)'); }

// tl6
const t6 = L.G('D -> rec Fs end ; Fs -> F R O ; R -> sc F R | eps ; O -> sc | eps ; F -> id : id');
const t6a = L.G('D -> rec Fs end ; Fs -> F T ; T -> sc U | eps ; U -> Fs | eps ; F -> id : id');
okN('tl6', kFull(t6) === 2 && kFull(t6a) === 1 && L.sameLang(t6, t6a, 9).ok, 'gốc LL(2); F [ ; [Fs] ] LL(1), cùng ngôn ngữ');
okN('tl6', L.countTrees(L.G('D -> rec Fs end ; Fs -> F R ; R -> sc Q R | eps ; Q -> F | eps ; F -> id : id'), 'rec id : id sc sc end'.split(' ')) > 0, 'F {; [F]} nhận ;;');
{ const w2 = L.G('D -> rec Fs end ; Fs -> F sc Fs | eps ; F -> id : id');
  okN('tl6', L.countTrees(w2, ['rec', 'end']) > 0 && L.countTrees(w2, 'rec id : id end'.split(' ')) === 0, '{F ;} nhận bản ghi rỗng, từ chối record x : t end'); }
{ const w3 = L.G('D -> rec F O R end ; R -> sc F R | eps ; O -> sc | eps ; F -> id : id');
  okN('tl6', L.countTrees(w3, 'rec id : id sc sc id : id end'.split(' ')) > 0 && kFull(w3) !== 1, 'đổi thứ tự [;] {;F}: sinh ;; và vẫn xung đột'); }

// đối chiếu đáp án ghi trong web/data/ch08.js (chấm qua Engine.normSet như trên web)
{
  const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
  const root = path.join(__dirname, '..');
  vm.runInContext(fs.readFileSync(path.join(root, 'data/_registry.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(root, 'data/ch08.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(root, 'js/quiz-engine.js'), 'utf8'), ctx);
  const ns = ctx.Engine.normSet;
  const Q = id => ctx.DATA.chapters[8].questions.find(q => q.id === id);
  const fromSet = S => '{' + [...S].map(x => x === '' ? 'ε' : x.replace(/ /g, '').replace(/^dot$/, '.')).join(', ') + '}';
  const fromArr = a => '{' + a.map(x => x === '' ? 'ε' : x.replace(/ /g, '')).join(', ') + '}';
  const a32 = Q('ch8-q32').answer;
  const exp32 = [fromSet(FO32.B), fromArr(LA32.B[0]), fromArr(LA32.B[1]), fromSet(FO32.C), fromArr(LA32.C[0]), fromArr(LA32.C[1])];
  okN('data q32', exp32.every((e, i) => ns(a32[i + '|0']) === ns(e)), 'đáp án trong ch08.js khớp script');
  const a33 = Q('ch8-q33').answer, exp33 = [fromSet(F33.L), fromSet(FO33.L), fromSet(FO33.T), fromSet(FO33.E)];
  okN('data q33', exp33.every((e, i) => ns(a33[i + '|0']) === ns(e)), 'đáp án trong ch08.js khớp script');
  okN('data q33', ns(a33['2|0']) === '.,end' && ns('{end}') !== ns(a33['2|0']), 'ô FOLLOW(T) giữ được dấu chấm, gõ thiếu "." bị chấm sai');
  okN('data q32', ns('{b}') !== ns(a32['1|0']) && ns('{a$}') !== ns(a32['3|0']), 'nhiễu {b}, {a$} bị chấm sai');
  const code = k => k === 1 ? 'LL1' : k === 2 ? 'LL2' : 'KLLK', a34 = Q('ch8-q34').answer;
  okN('data q34', D34.every(([, k], i) => a34[i + '|0'] === code(k)), 'mã D1–D4 khớp script');
  okN('data', Q('ch8-q31').answer.join() === 'a,c' && Q('ch8-q35').answer.join() === 'a,b,e', 'đáp án multi q31, q35');
}
}

console.log(fails.length ? '\nSAI (' + fails.length + '):\n- ' + fails.join('\n- ') : '\nTất cả đúng.');
process.exit(fails.length ? 1 : 0);
