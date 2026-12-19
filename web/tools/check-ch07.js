/* Kiểm tra toàn bộ đáp án tính toán của Bài 7 (web/data/ch07.js):  node web/tools/check-ch07.js */
'use strict';

const fails = [];
const ok = (c, m) => {
  if (!c) fails.push(m);
  else console.log('  ok  ' + m);
};

// Văn phạm: { start, rules: { NT: [[sym,...], ...] }, terminals: Set }, [] là ε.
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
    for (const r of g.rules[form[i]]) {
      go([...form.slice(0, i), ...r, ...form.slice(i + 1)]);
    }
  })([g.start]);
  return out;
}

const same = (g1, g2, n) => {
  const a = [...lang(g1, n)].sort().join('|');
  const b = [...lang(g2, n)].sort().join('|');
  return a === b;
};

function computeFirst(g) {
  const FIRST = {};
  for (const nt of g.nts) FIRST[nt] = new Set();
  let ch = true;
  while (ch) {
    ch = false;
    for (const A of g.nts) {
      for (const rhs of g.rules[A]) {
        if (rhs.length === 0) {
          if (!FIRST[A].has('ε')) { FIRST[A].add('ε'); ch = true; }
          continue;
        }
        let allNull = true;
        for (const Y of rhs) {
          if (!isNT(g, Y)) {
            if (!FIRST[A].has(Y)) { FIRST[A].add(Y); ch = true; }
            allNull = false;
            break;
          }
          for (const t of FIRST[Y]) {
            if (t !== 'ε' && !FIRST[A].has(t)) { FIRST[A].add(t); ch = true; }
          }
          if (!FIRST[Y].has('ε')) { allNull = false; break; }
        }
        if (allNull && !FIRST[A].has('ε')) { FIRST[A].add('ε'); ch = true; }
      }
    }
  }
  return FIRST;
}

function firstOfSeq(g, seq, FIRST) {
  const out = new Set();
  if (!seq.length) { out.add('ε'); return out; }
  let allNull = true;
  for (const Y of seq) {
    if (!isNT(g, Y)) {
      out.add(Y);
      allNull = false;
      break;
    }
    for (const t of FIRST[Y]) {
      if (t !== 'ε') out.add(t);
    }
    if (!FIRST[Y].has('ε')) { allNull = false; break; }
  }
  if (allNull) out.add('ε');
  return out;
}

function computeFollow(g, FIRST) {
  const FOLLOW = {};
  for (const nt of g.nts) FOLLOW[nt] = new Set();
  FOLLOW[g.start].add('$');
  let ch = true;
  while (ch) {
    ch = false;
    for (const A of g.nts) {
      for (const rhs of g.rules[A]) {
        for (let i = 0; i < rhs.length; i++) {
          const B = rhs[i];
          if (!isNT(g, B)) continue;
          const beta = rhs.slice(i + 1);
          const fBeta = firstOfSeq(g, beta, FIRST);
          for (const t of fBeta) {
            if (t !== 'ε' && !FOLLOW[B].has(t)) { FOLLOW[B].add(t); ch = true; }
          }
          if (beta.length === 0 || fBeta.has('ε')) {
            for (const t of FOLLOW[A]) {
              if (!FOLLOW[B].has(t)) { FOLLOW[B].add(t); ch = true; }
            }
          }
        }
      }
    }
  }
  return FOLLOW;
}

function buildTable(g, FIRST, FOLLOW) {
  const cols = [...g.terms, '$'];
  const M = {};
  for (const A of g.nts) {
    M[A] = {};
    for (const c of cols) M[A][c] = [];
  }
  for (const A of g.nts) {
    for (const rhs of g.rules[A]) {
      const f = firstOfSeq(g, rhs, FIRST);
      for (const a of f) {
        if (a !== 'ε') M[A][a].push({ lhs: A, rhs });
      }
      if (f.has('ε')) {
        for (const b of FOLLOW[A]) {
          M[A][b].push({ lhs: A, rhs });
        }
      }
    }
  }
  return M;
}

function isLL1(M) {
  for (const A of Object.keys(M)) {
    for (const a of Object.keys(M[A])) {
      if (M[A][a].length > 1) return false;
    }
  }
  return true;
}

const fmtProd = p => p.lhs + ' → ' + (p.rhs.length ? p.rhs.join(' ') : 'ε');
const setEq = (s, arr) => s.size === arr.length && arr.every(x => s.has(x));

// Ghi vết với # là đáy stack, $ là cuối xâu vào, đỉnh stack bên trái.
function traceLL1(g, M, inputTokens, maxSteps = 100) {
  const stack = ['#'];
  stack.unshift(g.start);
  const input = [...inputTokens, '$'];
  let ip = 0;
  const rows = [];
  for (let step = 1; step <= maxSteps; step++) {
    const X = stack[0];
    const a = input[ip];
    const stackStr = stack.join(' ');
    const inputStr = input.slice(ip).join(' ');
    if (X === '#' && a === '$') {
      rows.push({ step, stack: stackStr, input: inputStr, action: 'nhận', status: 'accept' });
      return { status: 'accept', rows };
    }
    if (X === a) {
      rows.push({ step, stack: stackStr, input: inputStr, action: 'push', status: 'ok' });
      stack.shift();
      ip++;
      continue;
    }
    if (isNT(g, X)) {
      const cell = (M[X] && M[X][a]) || [];
      if (cell.length === 1) {
        const prod = cell[0];
        rows.push({ step, stack: stackStr, input: inputStr, action: fmtProd(prod), status: 'ok' });
        stack.shift();
        if (prod.rhs.length) stack.unshift(...prod.rhs);
        continue;
      }
      const errMsg = cell.length > 1 ? 'xung đột M[' + X + ', ' + a + ']' : 'lỗi M[' + X + ', ' + a + ']';
      rows.push({ step, stack: stackStr, input: inputStr, action: errMsg, status: 'error', errorCell: [X, a] });
      return { status: 'error', errorCell: [X, a], errorStep: step, rows };
    }
    rows.push({ step, stack: stackStr, input: inputStr, action: 'lỗi M[' + X + ', ' + a + ']', status: 'error', errorCell: [X, a] });
    return { status: 'error', errorCell: [X, a], errorStep: step, rows };
  }
  return { status: 'limit', rows };
}

/* ================= 1. VÍ DỤ SLIDE: S → a S b | c (tr.20–23, q14, q27) ================= */
console.log('1. Slide S → a S b | c');
{
  const g = G('S', { S: 'a S b | c' });
  const F = computeFirst(g), FL = computeFollow(g, F), M = buildTable(g, F, FL);
  ok(isLL1(M), 'S → aSb | c là LL(1)');
  ok(M.S.a.length === 1 && fmtProd(M.S.a[0]) === 'S → a S b', 'M[S, a] = S → a S b');
  ok(M.S.c.length === 1 && fmtProd(M.S.c[0]) === 'S → c', 'M[S, c] = S → c');
  ok(M.S.b.length === 0 && M.S.$.length === 0, 'q14: M[S, b] và M[S, $] là Error');
  const trOk = traceLL1(g, M, ['a', 'a', 'c', 'b', 'b']);
  ok(trOk.status === 'accept' && trOk.rows.length === 9, 'tr.23: vết aacbb dài 9 dòng, nhận');
  const trErr = traceLL1(g, M, ['a', 'a', 'c', 'b']);
  ok(trErr.status === 'error' && trErr.errorStep === 8 && trErr.errorCell[0] === 'b' && trErr.errorCell[1] === '$',
    'q27: vết aacb lỗi ở bước 8 tại M[b, $]');
}

/* ================= 2. VÍ DỤ SLIDE: E/T/F (tr.10, 28–30, q12, q13, q15, q16, q28, q33, tl3, tl6) ================= */
console.log('2. Slide E/T/F (tr.28–30)');
const ETF = G('E', {
  E: "T E'",
  "E'": "+ T E' | ε",
  T: "F T'",
  "T'": "* F T' | ε",
  F: '( E ) | id'
});
{
  const F = computeFirst(ETF), FL = computeFollow(ETF, F), M = buildTable(ETF, F, FL);
  ok(setEq(F.E, ['(', 'id']), 'FIRST(E) = {(, id}');
  ok(setEq(F["E'"], ['+', 'ε']), "FIRST(E') = {+, ε}");
  ok(setEq(F.T, ['(', 'id']), 'FIRST(T) = {(, id}');
  ok(setEq(F["T'"], ['*', 'ε']), "FIRST(T') = {*, ε}");
  ok(setEq(F.F, ['(', 'id']), 'FIRST(F) = {(, id}');
  ok(setEq(firstOfSeq(ETF, ['(', 'E', ')'], F), ['(']), 'q12/q33: FIRST((E)) = {(} (bắt lỗi slide tr.28 {(, id})');
  ok(setEq(firstOfSeq(ETF, ['+', 'T', "E'"], F), ['+']), "q12: FIRST(+TE') = {+}");
  ok(setEq(firstOfSeq(ETF, ['T', "E'"], F), ['(', 'id']), "q12: FIRST(TE') = {(, id}");

  ok(setEq(FL.E, [')', '$']), 'q33: FOLLOW(E) = {), $} (bắt lỗi slide tr.25 chứa ε)');
  ok(setEq(FL["E'"], [')', '$']), "q15: FOLLOW(E') = {), $}");
  ok(setEq(FL.T, ['+', ')', '$']), 'FOLLOW(T) = {+, ), $}');
  ok(setEq(FL["T'"], ['+', ')', '$']), "q33: FOLLOW(T') = {+, ), $}");
  ok(setEq(FL.F, ['*', '+', ')', '$']), 'q13/q33: FOLLOW(F) = {*, +, ), $}');

  ok(isLL1(M), 'E/T/F là LL(1)');
  ok(fmtProd(M.E.id[0]) === "E → T E'", "tr.29 đám mây: M[E, id] = E → T E'");
  ok(fmtProd(M.E['('][0]) === "E → T E'", "M[E, (] = E → T E'");
  ok(fmtProd(M["E'"]['+'][0]) === "E' → + T E'", "M[E', +] = E' → + T E'");
  ok(fmtProd(M["E'"][')'][0]) === "E' → ε" && fmtProd(M["E'"].$[0]) === "E' → ε", "q15: E' → ε vào cột ) và $");
  ok(fmtProd(M.T.id[0]) === "T → F T'" && fmtProd(M.T['('][0]) === "T → F T'", "M[T, id] & M[T, (]");
  ok(fmtProd(M["T'"]['*'][0]) === "T' → * F T'", "M[T', *] = T' → * F T'");
  ok(['+', ')', '$'].every(c => fmtProd(M["T'"][c][0]) === "T' → ε"), "M[T', +/)/$] = T' → ε");
  ok(fmtProd(M.F.id[0]) === 'F → id' && fmtProd(M.F['('][0]) === 'F → ( E )', 'M[F, id] & M[F, (]');

  const trSlide = traceLL1(ETF, M, ['id', '*', 'id']);
  ok(trSlide.status === 'accept' && trSlide.rows.length === 11, 'tr.30: vết id*id dài 11 dòng, nhận');
  ok(trSlide.rows[4].stack === "T' E' #" && trSlide.rows[4].input === '* id $' && trSlide.rows[4].action === "T' → * F T'"
    && trSlide.rows[5].stack === "* F T' E' #", 'q16: bước 5 → 6 ra stack * F T\' E\' #');

  ok(traceLL1(ETF, M, ['id', '+', 'id', '*', 'id']).status === 'accept', 'q28: id+id*id nhận');
  ok(traceLL1(ETF, M, ['(', 'id', ')']).status === 'accept', 'q28: (id) nhận');
  const e1 = traceLL1(ETF, M, ['id', '+']);
  ok(e1.status === 'error' && e1.errorCell[0] === 'T' && e1.errorCell[1] === '$', 'q28: id+ lỗi M[T, $]');
  const e2 = traceLL1(ETF, M, ['id', 'id']);
  ok(e2.status === 'error' && e2.errorCell[0] === "T'" && e2.errorCell[1] === 'id', "q28: id id lỗi M[T', id]");
  const e3 = traceLL1(ETF, M, ['(', ')']);
  ok(e3.status === 'error' && e3.errorCell[0] === 'E' && e3.errorCell[1] === ')', 'q28/tl6: () lỗi M[E, )] ở bước ' + e3.errorStep);
  ok(e3.errorStep === 5, 'tl6: () lỗi ở bước 5');

  const trTl3 = traceLL1(ETF, M, ['(', 'id', '+', 'id', ')', '*', 'id']);
  ok(trTl3.status === 'accept' && trTl3.rows.length === 24, 'tl3: (id+id)*id dài 24 bước, nhận');

  const trTl6a = traceLL1(ETF, M, ['id', '*', '+', 'id']);
  ok(trTl6a.status === 'error' && trTl6a.errorStep === 7 && trTl6a.errorCell[0] === 'F' && trTl6a.errorCell[1] === '+',
    'tl6: id*+id lỗi ở bước 7 tại M[F, +]');
}

/* ================= 3. KHỬ ĐỆ QUY TRÁI & NHÂN TỬ TRÁI ================= */
console.log('3. Khử đệ quy trái & nhân tử trái');
{
  const g19raw = G('B', { B: 'B or C | C', C: 'C and D | D', D: 'not D | ( B ) | true' });
  const g19 = G('B', { B: "C B'", "B'": "or C B' | ε", C: "D C'", "C'": "and D C' | ε", D: 'not D | ( B ) | true' });
  ok(same(g19raw, g19, 7), 'q19: biểu thức logic cùng ngôn ngữ trước/sau khử');
  const F = computeFirst(g19), FL = computeFollow(g19, F), M = buildTable(g19, F, FL);
  ok(isLL1(M), 'tl2: bảng M cho biểu thức logic là LL(1)');
  ok(setEq(F.B, ['not', '(', 'true']) && setEq(F["B'"], ['or', 'ε']) && setEq(F.C, ['not', '(', 'true']) && setEq(F["C'"], ['and', 'ε']) && setEq(F.D, ['not', '(', 'true']), 'tl2: FIRST');
  ok(setEq(FL.B, [')', '$']) && setEq(FL["B'"], [')', '$']) && setEq(FL.C, ['or', ')', '$']) && setEq(FL["C'"], ['or', ')', '$']) && setEq(FL.D, ['and', 'or', ')', '$']), 'tl2: FOLLOW');
}
{
  const g20raw = G('E', { E: 'T + E | T', T: 'int | int * T | ( E )' });
  const g20 = G('E', { E: "T E'", "E'": '+ E | ε', T: "int T' | ( E )", "T'": '* T | ε' });
  const g20noEps = G('E', { E: "T E'", "E'": '+ E', T: "int T' | ( E )", "T'": '* T' });
  const g20badT = G('E', { E: "T E'", "E'": '+ E | ε', T: "int T'", "T'": '* T | ( E ) | ε' });
  ok(same(g20raw, g20, 6), 'q20: văn phạm tr.11 nhân tử trái cùng ngôn ngữ');
  ok(!same(g20raw, g20noEps, 4), 'q20 nhiễu thiếu ε: khác ngôn ngữ');
  ok(!same(g20raw, g20badT, 4), 'q20 nhiễu đưa (E) vào T\': khác ngôn ngữ');
  const F = computeFirst(g20), FL = computeFollow(g20, F), M = buildTable(g20, F, FL);
  ok(isLL1(M), 'q20: bản nhân tử trái tr.11 là LL(1)');
}
{
  const g21raw = G('A', { A: 'a b B | a b C | a D | e', B: 'b', C: 'c', D: 'd' });
  const g21 = G('A', { A: "a A' | e", "A'": "b A'' | D", "A''": 'B | C', B: 'b', C: 'c', D: 'd' });
  ok(same(g21raw, g21, 5), 'q21: tiền tố chung lồng nhau cùng ngôn ngữ');
  ok(isLL1(buildTable(g21, computeFirst(g21), computeFollow(g21, computeFirst(g21)))), 'q21: là LL(1)');
}
{
  const g30raw = G('A', { A: 'A a | A b | c d | c e' });
  const g30 = G('A', { A: "c A''", "A''": "d A' | e A'", "A'": "a A' | b A' | ε" });
  const g30step1 = G('A', { A: "c d A' | c e A'", "A'": "a A' | b A' | ε" });
  ok(same(g30raw, g30, 6) && same(g30raw, g30step1, 6), 'q30: cùng ngôn ngữ');
  ok(!isLL1(buildTable(g30step1, computeFirst(g30step1), computeFollow(g30step1, computeFirst(g30step1)))), 'q30: chỉ khử đệ quy trái chưa LL(1)');
  ok(isLL1(buildTable(g30, computeFirst(g30), computeFollow(g30, computeFirst(g30)))), 'q30: cả hai biến đổi → LL(1)');
}

/* ================= 4. FIRST / FOLLOW / BẢNG M / VẾT MỨC 3–4 ================= */
console.log('4. FIRST/FOLLOW/M/Vết mức 3–4');
{
  const g22 = G('S', { S: 'A B C', A: 'a A | ε', B: 'b | ε', C: 'c' });
  const F = computeFirst(g22), FL = computeFollow(g22, F);
  ok(setEq(F.S, ['a', 'b', 'c']), 'q22: FIRST(S) = {a, b, c}');
  ok(setEq(F.A, ['a', 'ε']), 'q22: FIRST(A) = {a, ε}');
  ok(setEq(F.B, ['b', 'ε']), 'q22: FIRST(B) = {b, ε}');
  ok(setEq(F.C, ['c']), 'q22: FIRST(C) = {c}');
  ok(setEq(firstOfSeq(g22, ['A', 'B'], F), ['a', 'b', 'ε']), 'q22: FIRST(AB) = {a, b, ε}');
  ok(setEq(FL.S, ['$']) && setEq(FL.A, ['b', 'c']) && setEq(FL.B, ['c']) && setEq(FL.C, ['$']), 'q23/q24: FOLLOW(S, A, B, C)');
}
{
  const g25 = G('L', { L: "E L'", "L'": ", E L' | ε", E: 'id | num' });
  const F = computeFirst(g25), FL = computeFollow(g25, F), M = buildTable(g25, F, FL);
  ok(isLL1(M), 'q25: danh sách L là LL(1)');
  ok(setEq(FL.L, ['$']) && setEq(FL["L'"], ['$']) && setEq(FL.E, [',', '$']), 'q25: FOLLOW');
  ok(fmtProd(M.L.id[0]) === "L → E L'" && fmtProd(M.L.num[0]) === "L → E L'", 'q25: hàng L');
  ok(M["L'"].id.length === 0 && M["L'"].num.length === 0 && fmtProd(M["L'"][','][0]) === "L' → , E L'", "q25: M[L', ,]");
  ok(fmtProd(M["L'"].$[0]) === "L' → ε", "q25: M[L', $]");
  ok(fmtProd(M.E.id[0]) === 'E → id' && fmtProd(M.E.num[0]) === 'E → num' && M.E[','].length === 0 && M.E.$.length === 0, 'q25: hàng E');

  const tr26 = traceLL1(g25, M, ['id', ',', 'num']);
  ok(tr26.status === 'accept' && tr26.rows.length === 9, 'q26: vết id , num dài 9 dòng, nhận');
  const tr36 = traceLL1(g25, M, ['id', ',', ',', 'num']);
  ok(tr36.status === 'error' && tr36.errorStep === 6 && tr36.errorCell[0] === 'E' && tr36.errorCell[1] === ',',
    'q36: vết id , , num lỗi ở bước 6 tại M[E, ,]');
}
{
  const g31raw = G('E', { E: 'E - T | T', T: 'num | ( E )' });
  const g31 = G('E', { E: "T E'", "E'": '- T E\' | ε', T: 'num | ( E )' });
  ok(same(g31raw, g31, 6), 'q31: cùng ngôn ngữ');
  const F = computeFirst(g31), FL = computeFollow(g31, F), M = buildTable(g31, F, FL);
  ok(setEq(FL["E'"], [')', '$']), "q31(b): FOLLOW(E') = {), $}");
  ok(fmtProd(M["E'"][')'][0]) === "E' → ε", "q31(c): M[E', )] = E' → ε");
  const tr = traceLL1(g31, M, ['num', '-', '(', 'num', ')']);
  ok(tr.status === 'accept' && tr.rows[10].step === 11 && tr.rows[10].action === "E' → ε", 'q31(d): bước 11 là E\' → ε');
}
{
  const g32 = G('S', { S: "i E t S S' | a", "S'": 'e S | ε', E: 'b' });
  const F = computeFirst(g32), FL = computeFollow(g32, F), M = buildTable(g32, F, FL);
  ok(setEq(FL["S'"], ['e', '$']), "q32(a): FOLLOW(S') = {e, $}");
  ok(M["S'"].e.length === 2, "q32(b): M[S', e] có 2 sản xuất (S' → e S và S' → ε) → không LL(1)");
}
{
  const g34 = G('A', { A: 'B A a | b', B: 'c | ε' });
  const F = computeFirst(g34), FL = computeFollow(g34, F), M = buildTable(g34, F, FL);
  ok(M.A.b.length === 2, 'q34(c): M[A, b] chứa cả A → B A a và A → b');
}
{
  const g35raw = G('P', { P: 'begin L end', L: 'S | S ; L', S: 'x' });
  const g35 = G('P', { P: 'begin L end', L: "S L'", "L'": '; L | ε', S: 'x' });
  ok(same(g35raw, g35, 8), 'q35(a): nhân tử trái cùng ngôn ngữ');
  const F = computeFirst(g35), FL = computeFollow(g35, F), M = buildTable(g35, F, FL);
  ok(isLL1(M), 'q35: là LL(1)');
  ok(setEq(FL["L'"], ['end']), "q35(b): FOLLOW(L') = {end}");
  const tr = traceLL1(g35, M, ['begin', 'x', ';', 'end']);
  ok(tr.status === 'error' && tr.errorCell[0] === 'L' && tr.errorCell[1] === 'end', 'q35(c): begin x ; end lỗi ở M[L, end]');
  ok(fmtProd(M["L'"].end[0]) === "L' → ε", "q35(d): case KW_END ứng với M[L', end] = L' → ε");
}

/* ================= 5. SÁU BÀI TỰ LUẬN (tl1–tl6) ================= */
console.log('5. Tự luận tl1–tl6');
{
  const tl1 = G('S', { S: 'A C B | C b B | B a', A: 'd a | B C', B: 'g | ε', C: 'h | ε' });
  const F = computeFirst(tl1), FL = computeFollow(tl1, F), M = buildTable(tl1, F, FL);
  ok(setEq(F.S, ['a', 'b', 'd', 'g', 'h', 'ε']), 'tl1: FIRST(S)');
  ok(setEq(F.A, ['d', 'g', 'h', 'ε']), 'tl1: FIRST(A)');
  ok(setEq(F.B, ['g', 'ε']), 'tl1: FIRST(B)');
  ok(setEq(F.C, ['h', 'ε']), 'tl1: FIRST(C)');
  ok(setEq(FL.S, ['$']), 'tl1: FOLLOW(S)');
  ok(setEq(FL.A, ['g', 'h', '$']), 'tl1: FOLLOW(A)');
  ok(setEq(FL.B, ['a', 'g', 'h', '$']), 'tl1: FOLLOW(B)');
  ok(setEq(FL.C, ['b', 'g', 'h', '$']), 'tl1: FOLLOW(C)');
  ok(M.S.g.length === 2, 'tl1: M[S, g] chứa 2 sản xuất → không LL(1)');
}
{
  const tl4raw = G('S', { S: 'S , A | A', A: 'id = V | id', V: 'num | id' });
  const tl4 = G('S', { S: "A S'", "S'": ", A S' | ε", A: "id A'", "A'": '= V | ε', V: 'num | id' });
  ok(same(tl4raw, tl4, 7), 'tl4: cùng ngôn ngữ');
  const F = computeFirst(tl4), FL = computeFollow(tl4, F), M = buildTable(tl4, F, FL);
  ok(isLL1(M), 'tl4: là LL(1)');
  ok(setEq(FL.S, ['$']) && setEq(FL["S'"], ['$']) && setEq(FL.A, [',', '$']) && setEq(FL["A'"], [',', '$']) && setEq(FL.V, [',', '$']), 'tl4: FOLLOW');
  const tr = traceLL1(tl4, M, ['id', '=', 'num', ',', 'id']);
  ok(tr.status === 'accept' && tr.rows.length === 14, 'tl4: vết id = num , id dài 14 bước, nhận');
}
{
  const tl5raw = G('S', { S: 'A a | b', A: 'b A | ε' });
  const F1 = computeFirst(tl5raw), FL1 = computeFollow(tl5raw, F1), M1 = buildTable(tl5raw, F1, FL1);
  ok(M1.S.b.length === 2, 'tl5: M[S, b] chứa S → A a và S → b');
  const tl5fix = G('S', { S: "a | b S'", "S'": 'A a | ε', A: 'b A | ε' });
  ok(same(tl5raw, tl5fix, 6), 'tl5: văn phạm sửa giữ nguyên ngôn ngữ');
  const F2 = computeFirst(tl5fix), FL2 = computeFollow(tl5fix, F2), M2 = buildTable(tl5fix, F2, FL2);
  ok(isLL1(M2), 'tl5: văn phạm sửa là LL(1)');
}

/* ================= ĐỀ NÂNG CAO q37–q46, tl7, tl8 (design/ch07-nang-cao.md) =================
   Xung đột = ô có >= 2 sản xuất KHÁC NHAU (cùng một sản xuất điền hai lần không tính). */
{
const an = g => { const F = computeFirst(g), FL = computeFollow(g, F), M = buildTable(g, F, FL); return { F, FL, M }; };
// xung đột thật = ô có >= 2 sản xuất KHÁC NHAU
const cell = (M, A, a) => [...new Set((M[A][a] || []).map(fmtProd))];
const conflicts = M => {
  const o = [];
  for (const A of Object.keys(M)) for (const a of Object.keys(M[A])) if (cell(M, A, a).length > 1) o.push(A + ',' + a);
  return o;
};
const ll1 = M => conflicts(M).length === 0;
function trees(g, w) {
  const memo = new Map();
  const cnt = (s, i, j) => {
    if (!g.nts.has(s)) return (j === i + 1 && w[i] === s) ? 1 : 0;
    const k = s + ',' + i + ',' + j;
    if (memo.has(k)) return memo.get(k);
    memo.set(k, 0);
    let t = 0;
    for (const r of g.rules[s]) t += seq(r, i, j);
    memo.set(k, t);
    return t;
  };
  const seq = (r, i, j) => {
    if (!r.length) return i === j ? 1 : 0;
    let t = 0;
    for (let m = i; m <= j; m++) { const c = cnt(r[0], i, m); if (c) t += c * seq(r.slice(1), m, j); }
    return t;
  };
  return cnt(g.start, 0, w.length);
}

console.log('q37');
{
  const g = G('S', { S: 'x A B', A: 'y C', B: 'z', C: 'w' });
  const { M } = an(g);
  const acts = traceLL1(g, M, 'x y w z'.split(' ')).rows.map(r => r.action).filter(a => a.includes('→'));
  ok(acts.join(' ; ') === 'S → x A B ; A → y C ; C → w ; B → z', 'dãy sản xuất = suy dẫn trái: ' + acts.join(' ; '));
}

console.log('q38');
{
  const g = G('E', { E: 'id E1', E1: '+ E E1 | * E E1 | ε' });
  const { M } = an(g);
  ok(conflicts(M).includes('E1,+'), '(d) sai: M[E1, +] xung đột');
  ok(trees(g, 'id + id + id'.split(' ')) === 2, '(e) đúng: id+id+id có 2 cây sau khử');
  ok(same(g, G('E', { E: 'E + E | E * E | id' }), 7), 'khử giữ ngôn ngữ');
  const g2 = G('E', { E: 'E + T | T', T: 'id' });
  ok(trees(g2, 'id + id + id'.split(' ')) === 1 && !ll1(an(g2).M), '(c) phản ví dụ: không nhập nhằng mà không LL(1)');
}

console.log('q39, q40');
{
  const g = G('S', { S: 'c A | B d', A: 'a S | ε', B: 'b A C B | ε', C: 'e | ε' });
  const { F, FL, M } = an(g);
  ok(setEq(F.S, ['b', 'c', 'd']), 'FIRST(S) = {b, c, d}');
  ok(setEq(FL.S, ['b', 'd', 'e', '$']), 'FOLLOW(S) = {b, d, e, $} (dùng trong lời giải)');
  ok(setEq(firstOfSeq(g, ['A', 'C', 'B'], F), ['a', 'b', 'e', 'ε']), 'FIRST(A C B) = {a, b, e, ε}');
  ok(setEq(FL.A, ['b', 'd', 'e', '$']), 'FOLLOW(A) = {b, d, e, $}');
  ok(setEq(FL.B, ['d']), 'FOLLOW(B) = {d}');
  ok(setEq(FL.C, ['b', 'd']), 'FOLLOW(C) = {b, d}');
  ok(ll1(M), 'LL(1)');
  const want = { 'S,b': 'S → B d', 'A,e': 'A → ε', 'A,c': '-', 'B,d': 'B → ε', 'C,b': 'C → ε', 'B,e': '-' };
  for (const [k, v] of Object.entries(want)) {
    const [A, a] = k.split(',');
    const c = cell(M, A, a);
    ok(c.length <= 1 && (c[0] || '-') === v, 'M[' + k + '] = ' + v);
  }
}

console.log('q41');
{
  const g0 = G('St', { St: 'x := e | Call', Call: 'x ( ) | go x' });
  ok(conflicts(an(g0).M).includes('St,x'), 'gốc: xung đột M[St, x]');
  const A = G('St', { St: 'x St1 | go x', St1: ':= e | ( )' });
  ok(ll1(an(A).M) && same(A, g0, 5), '(A) LL(1), cùng ngôn ngữ');
  ok(!ll1(an(G('St', { St: 'x := e | Call', Call: 'x Call1 | go x', Call1: '( )' })).M), '(C) vẫn xung đột');
  ok(!ll1(an(G('St', { St: 'x St1 | Call', St1: ':= e | ( )', Call: 'x ( ) | go x' })).M), '(D) vẫn xung đột');
}

console.log('N1 đề xuất cho q42');
{
  ok(ll1(an(G('S', { S: 'A c B', A: 'a | ε', B: 'b | ε' })).M), '(d) mới không xung đột');
  ok(conflicts(an(G('S', { S: 'x T | y', T: 'U z | x', U: 'x U | ε' })).M).join() === 'T,x', '(e) mới xung đột M[T, x]');
}
console.log('q42');
{
  const c = (n, g, want) => ok(ll1(an(g).M) === want, n + (want ? ' không xung đột' : ' có xung đột') + ' [' + conflicts(an(g).M) + ']');
  c('(a)', G('S', { S: '[ A B ]', A: 'x A x | y', B: 'z B z | y' }), true);
  c('(b)', G('S', { S: 'a S b | b S a | ε' }), false);
  c('(c)', G('P', { P: '( P ) P | ε' }), true);
  c('(d)', G('S', { S: 'A B', A: 'a | ε', B: 'b | ε' }), true);
  c('(e)', G('S', { S: 'A b | c', A: 'c A | ε' }), false);
  const ga = an(G('S', { S: '[ A B ]', A: 'x A x | y', B: 'z B z | y' }));
  ok(ga.FL.A.has('y') && ga.F.A.has('y'), '(a) bẫy: y thuộc FIRST(A) và FOLLOW(A) mà không xung đột');
}

console.log('q43');
{
  const g0 = G('A', { A: 'x A A y | x A A z | x y | y' });
  const g = G('A', { A: 'x A1 | y', A1: 'A A A2 | y', A2: 'y | z' });
  ok(same(g0, g, 9), 'nhân tử giữ ngôn ngữ');
  const cs = conflicts(an(g).M);
  ok(cs.length === 1 && cs[0] === 'A1,y', 'xung đột duy nhất M[A1, y]: ' + cs);
}

console.log('q44');
{
  const g0 = G('F', { F: 'P / P . e', P: 'id | id / P' });
  const g1 = G('F', { F: 'P / P . e', P: 'id P1', P1: '/ P | ε' });
  const r1 = an(g1);
  ok(setEq(r1.FL.P1, ['/', '.']), '(a) FOLLOW(P1) = {/, .}');
  ok(conflicts(r1.M).join() === 'P1,/', '(b) xung đột duy nhất M[P1, /]');
  const fx = G('F', { F: 'id / P . e', P: 'id P1', P1: '/ P | ε' });
  ok(same(g0, fx, 11) && ll1(an(fx).M), '(d) F → id / P . e: cùng ngôn ngữ, LL(1)');
  const d2 = G('F', { F: 'P / id . e', P: 'id P1', P1: '/ P | ε' });
  ok(same(g0, d2, 11) && !ll1(an(d2).M), '(d) nhiễu F → P / id . e: cùng ngôn ngữ nhưng còn xung đột');
  const d3 = G('F', { F: 'P . e', P: 'id P1', P1: '/ P | ε' });
  ok(!same(g0, d3, 11) && lang(d3, 3).has('id . e'), '(d) nhiễu F → P . e: đổi ngôn ngữ (nhận id . e)');
  const d4 = G('F', { F: 'P / P . e', P: 'id | P / id' });
  ok(same(g0, d4, 11) && !ll1(an(d4).M), '(d) nhiễu P → id | P / id: cùng ngôn ngữ nhưng đệ quy trái');
}

console.log('q45');
{
  const g0 = G('A', { A: 'A b A | A b | c' });
  const g1 = G('A', { A: 'c A1', A1: 'b A A1 | b A1 | ε' });
  const g2 = G('A', { A: 'c A1', A1: 'b A2 | ε', A2: 'A A1 | A1' });
  ok(same(g0, g1, 9) && same(g0, g2, 9), '(a)(b) giữ ngôn ngữ');
  ok(!same(g0, G('A', { A: 'c A1', A1: 'b A1 | ε' }), 7), '(a) nhiễu A1 → b A1 | ε đổi ngôn ngữ');
  ok(!same(g0, G('A', { A: 'c A1 | ε', A1: 'b A A1 | b A1 | ε' }), 7), '(a) nhiễu A → c A1 | ε đổi ngôn ngữ (thêm xâu rỗng)');
  ok(same(g0, G('A', { A: 'c | c A1', A1: 'b A A1 | b A1 | ε' }), 9), 'N2: nhiễu cũ A → c | c A1 cùng ngôn ngữ (đã bỏ)');
  ok(conflicts(an(g2).M).join() === 'A1,b', '(c) xung đột duy nhất M[A1, b]');
  ok((an(g2).M.A2.b || []).length === 2 && cell(an(g2).M, 'A2', 'b').length === 1, '(c) M[A2, b] chứa cùng một sản xuất 2 lần');
  const short = [...lang(g0, 4)].filter(w => trees(g0, w.split(' ')) > 1);
  ok(short.length === 1 && short[0] === 'c b c b', '(d) xâu dài <= 4 duy nhất có 2 cây: ' + short);
  ok(trees(g0, 'c b c'.split(' ')) === 1, '(d) nhiễu cbc chỉ 1 cây');
  ok(trees(g0, 'c b c b c'.split(' ')) >= 2, '(d) nhiễu cbcbc có >= 2 cây nhưng không ngắn nhất');
}

console.log('q46');
{
  const g = G('S', { S: 'x A y S | y S | ε', A: 'S | z' });
  const { F, FL, M } = an(g);
  ok(setEq(F.A, ['x', 'y', 'z', 'ε']), '(a) đúng');
  ok(setEq(FL.S, ['$', 'y']), '(b) sai: FOLLOW(S) = {y, $}');
  ok(setEq(FL.A, ['y']), '(c) đúng');
  ok(M.A.y.length === 2 && cell(M, 'A', 'y').length === 1, '(d) sai: M[A, y] chỉ một sản xuất A → S');
  ok(conflicts(M).join() === 'S,y', '(e) đúng: xung đột duy nhất M[S, y]');
  ok(cell(M, 'S', 'x').length === 1, '(f) sai: M[S, x] chỉ có S → x A y S');
}

console.log('tl7');
{
  const g = G('S', { S: 'A x | y B S', A: 'a B | ε', B: 'b S c | A d' });
  const { F, FL, M } = an(g);
  ok(setEq(F.S, ['a', 'x', 'y']) && setEq(F.A, ['a', 'ε']) && setEq(F.B, ['a', 'b', 'd']), 'FIRST');
  ok(setEq(FL.S, ['c', '$']) && setEq(FL.A, ['x', 'd']) && setEq(FL.B, ['a', 'd', 'x', 'y']), 'FOLLOW');
  ok(ll1(M), 'LL(1)');
  const t1 = traceLL1(g, M, 'y b x c a d x'.split(' '));
  ok(t1.status === 'accept' && t1.rows.length === 16, 'vết y b x c a d x: 16 dòng, nhận');
  const t2 = traceLL1(g, M, 'y b a x c x'.split(' '));
  ok(t2.status === 'error' && t2.errorStep === 8 && t2.errorCell.join() === 'B,x', 'vết y b a x c x: lỗi bước 8 tại M[B, x]');
}

console.log('tl8');
{
  const g0 = G('P', { P: 'k L O e', L: 'i L1', L1: ', L | ε', O: 'Q R', Q: 'p | ε', R: 'p q | ε' });
  const r0 = an(g0);
  ok(setEq(r0.F.O, ['p', 'ε']) && setEq(r0.F.Q, ['p', 'ε']) && setEq(r0.F.R, ['p', 'ε']) && setEq(r0.F.L1, [',', 'ε']), 'FIRST gốc');
  ok(setEq(r0.FL.L, ['p', 'e']) && setEq(r0.FL.L1, ['p', 'e']) && setEq(r0.FL.Q, ['p', 'e']) && setEq(r0.FL.O, ['e']) && setEq(r0.FL.R, ['e']), 'FOLLOW gốc');
  ok(conflicts(r0.M).join() === 'Q,p', 'gốc: xung đột duy nhất M[Q, p]');
  const g1 = G('P', { P: 'k L O e', L: 'i L1', L1: ', L | ε', O: 'p O1 | ε', O1: 'p q | q | ε' });
  const r1 = an(g1);
  ok(same(g0, g1, 10) && ll1(r1.M), 'sửa: cùng ngôn ngữ, LL(1)');
  ok(setEq(r1.FL.O1, ['e']), 'FOLLOW(O1) = {e}');
  ok(!same(g0, G('P', { P: 'k L O e', L: 'i L1', L1: ', L | ε', O: 'Q R', Q: 'p | ε', R: 'q | ε' }), 10), 'sai: R → q | ε đổi ngôn ngữ');
  ok(!same(g0, G('P', { P: 'k L O e', L: 'i L1', L1: ', L | ε', O: 'p O1 | ε', O1: 'p q | ε' }), 10), 'sai: O1 → p q | ε đổi ngôn ngữ');
  ok(!ll1(an(G('P', { P: 'k L O e', L: 'i L1', L1: ', L | ε', O: 'Q R', Q: 'p Q1 | ε', Q1: 'ε', R: 'p q | ε' })).M), 'sai: chỉ nhân tử trái Q vẫn xung đột');
  const t1 = traceLL1(g1, r1.M, 'k i , i p q e'.split(' '));
  ok(t1.status === 'accept' && t1.rows.length === 15, 'vết k i , i p q e: 15 dòng, nhận');
  const t2 = traceLL1(g1, r1.M, 'k i p p e'.split(' '));
  ok(t2.status === 'error' && t2.errorStep === 10 && t2.errorCell.join() === 'q,e', 'vết k i p p e: lỗi bước 10 tại M[q, e]');
}

console.log('q45 lời giải: văn phạm LL(1) cùng ngôn ngữ');
{
  const g0 = G('A', { A: 'A b A | A b | c' });
  const g = G('A', { A: 'c A1', A1: 'b A2 | ε', A2: 'c A1 | A1' });
  ok(same(g0, g, 10) && ll1(an(g).M), 'A → c A1, A1 → b A2 | ε, A2 → c A1 | A1: cùng ngôn ngữ, LL(1)');
}
console.log('tl7 bảng M (số sản xuất)');
{
  const g = G('S', { S: 'A x | y B S', A: 'a B | ε', B: 'b S c | A d' });
  const { M } = an(g);
  const num = { 'S → A x': '1', 'S → y B S': '2', 'A → a B': '3', 'A → ε': '4', 'B → b S c': '5', 'B → A d': '6' };
  const want = { S: '1 - - - 1 2 -', A: '3 - - 4 4 - -', B: '6 5 - 6 - - -' };
  for (const A of ['S', 'A', 'B']) {
    const got = ['a', 'b', 'c', 'd', 'x', 'y', '$'].map(t => { const c = cell(M, A, t); return c.length ? num[c[0]] : '-'; }).join(' ');
    ok(got === want[A], 'tl7 hàng ' + A + ': ' + got);
  }
}
}

console.log(fails.length ? '\nSAI (' + fails.length + '):\n- ' + fails.join('\n- ') : '\nTất cả đúng.');
process.exit(fails.length ? 1 : 0);
