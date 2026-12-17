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
    ok(ch8.questions.length === 34 && normalQs.length === 30 && essayQs.length === 4, 'đúng 34 câu (30 trắc nghiệm + 4 tự luận)');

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

console.log(fails.length ? '\nSAI (' + fails.length + '):\n- ' + fails.join('\n- ') : '\nTất cả đúng.');
process.exit(fails.length ? 1 : 0);
