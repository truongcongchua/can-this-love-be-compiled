/* Kiểm tra đáp án tính toán, văn phạm và cú pháp KPL của web/data/ch04.js:  node web/tools/check-ch04.js */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); else console.log('  ok  ' + m); };

/* ---------------- 1. Tiện ích BNF / ngôn ngữ / cây suy dẫn ---------------- */
function G(start, spec) {
  const rules = {};
  for (const [lhs, rhs] of Object.entries(spec)) {
    rules[lhs] = rhs.split('|').map(s => s.trim() === 'ε' ? [] : s.trim().split(/\s+/));
  }
  return { start, rules };
}
const isNT = (g, s) => s in g.rules;

function minLen(g) {
  const m = {};
  for (const k in g.rules) m[k] = Infinity;
  let ch = true;
  while (ch) {
    ch = false;
    for (const k in g.rules) {
      for (const r of g.rules[k]) {
        const v = r.reduce((a, s) => a + (isNT(g, s) ? m[s] : 1), 0);
        if (v < m[k]) { m[k] = v; ch = true; }
      }
    }
  }
  return m;
}

function lang(g, n, sep = ' ') {
  const ml = minLen(g), out = new Set(), seen = new Set();
  (function go(form) {
    const key = form.join('\u0001');
    if (seen.has(key)) return;
    seen.add(key);
    if (form.reduce((a, s) => a + (isNT(g, s) ? ml[s] : 1), 0) > n) return;
    const i = form.findIndex(s => isNT(g, s));
    if (i < 0) { out.add(form.join(sep)); return; }
    for (const r of g.rules[form[i]]) {
      go([...form.slice(0, i), ...r, ...form.slice(i + 1)]);
    }
  })([g.start]);
  return out;
}

function sameLang(g1, g2, n, sep = ' ') {
  const a = [...lang(g1, n, sep)].sort().join('\n');
  const b = [...lang(g2, n, sep)].sort().join('\n');
  return a === b;
}

function trees(g, w) {
  const W = w ? w.split(/\s+/) : [], ml = minLen(g), memo = new Map();
  function go(form) {
    const key = form.join('\u0001');
    if (memo.has(key)) return memo.get(key);
    let res = 0;
    const i = form.findIndex(s => isNT(g, s));
    const pre = i < 0 ? form : form.slice(0, i);
    const pm = pre.every((s, k) => W[k] === s);
    const need = form.reduce((a, s) => a + (isNT(g, s) ? ml[s] : 1), 0);
    if (pm && need <= W.length) {
      if (i < 0) res = form.length === W.length ? 1 : 0;
      else for (const r of g.rules[form[i]]) res += go([...form.slice(0, i), ...r, ...form.slice(i + 1)]);
    }
    memo.set(key, res);
    return res;
  }
  return go([g.start]);
}

function hasLeftRecursion(g, nt) {
  for (const r of g.rules[nt] || []) {
    if (r[0] === nt) return true;
  }
  return false;
}

/* ---------------- 2. q06 & q19: Văn phạm <số thực> tr.5 và bản sửa ---------------- */
console.log('q06 & q19: <số thực> tr.5');
{
  const REAL_TR5 = G('R', {
    R: 'S N | S N . DS | S . D DS | R e N',
    S: 'ε | + | -',
    N: '0 | NZ DS',
    NZ: '1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9',
    DS: 'ε | D DS',
    D: '0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9'
  });
  const L = lang(REAL_TR5, 6, '');
  ok(L.has('3.') && L.has('-.5') && L.has('1e2e3') && L.has('-5') && L.has('0'), 'q06: 3., -.5, 1e2e3, -5, 0 thuộc L(tr.5)');
  ok(!L.has('05') && !L.has('1e-5') && !L.has('.'), 'q06: 05, 1e-5, . không thuộc L(tr.5)');

  const REAL_EBNF_OK = G('R', {
    R: 'M | M e S N',
    M: 'S N | S N . DS | S . D DS',
    S: 'ε | + | -',
    N: '0 | NZ DS',
    NZ: '1 | 2',
    DS: 'ε | D DS',
    D: '0 | 1 | 2'
  });
  const REAL_BNF_OK = G('R', {
    R: 'M E',
    E: 'e S N | ε',
    M: 'S N | S N . DS | S . D DS',
    S: 'ε | + | -',
    N: '0 | NZ DS',
    NZ: '1 | 2',
    DS: 'ε | D DS',
    D: '0 | 1 | 2'
  });
  ok(sameLang(REAL_EBNF_OK, REAL_BNF_OK, 7, ''), 'q19(b,c): EBNF sửa và BNF thuần tương đương');
  const Lfix = lang(REAL_BNF_OK, 7, '');
  ok(Lfix.has('1.2') && Lfix.has('1.2e-1') && Lfix.has('2e+1') && Lfix.has('2e0') && Lfix.has('-.2') && !Lfix.has('1e2e1'),
    'q19: bản sửa nhận 1.2e-1, 2e+1, 2e0, -.2 và chặn 1e2e1');

  // Nhiễu q19(b) & (c)
  const b2 = G('R', { R: 'M E', E: 'e S N E | ε', M: 'S N', S: 'ε | + | -', N: '1 | 2' });
  const b3 = G('R', { R: 'M e S N', M: 'S N | S N . DS', S: 'ε | + | -', N: '1 | 2', DS: 'ε | D DS', D: '1 | 2' });
  const b4 = G('R', { R: 'M | M e S2 N', M: 'S N', S: 'ε | + | -', S2: '+ | -', N: '0 | 1' });
  ok(lang(b2, 5, '').has('1e2e1'), 'q19(b) nhiễu b: vẫn sinh 1e2e1');
  ok(!lang(b3, 5, '').has('1.2'), 'q19(b) nhiễu c: mất 1.2 không có e');
  ok(!lang(b4, 5, '').has('1e0'), 'q19(b) nhiễu d: mất 1e0 không dấu sau e');

  const c2 = G('R', { R: 'M E', E: 'e S N E | ε', M: '1', S: 'ε', N: '2' });
  const c3 = G('R', { R: 'M E', E: 'e S N', M: '1', S: 'ε', N: '2' });
  const c4 = G('R', { R: 'M | E', E: 'e S N', M: '1', S: 'ε', N: '2' });
  ok(lang(c2, 5, '').has('1e2e2') && !lang(c3, 5, '').has('1') && lang(c4, 5, '').has('e2'), 'q19(c) tất cả nhiễu sai');
}

/* ---------------- 3. q08: Python EBNF tr.8 ---------------- */
console.log('q08: Python EBNF tr.8');
{
  const PY = G('S', {
    S: 'IF | TRY | WITH',
    IF: 'if test : suite ELIFS OPT_ELSE',
    ELIFS: 'ε | elif test : suite ELIFS',
    OPT_ELSE: 'ε | else : suite',
    TRY: 'try : suite TRY_BODY',
    TRY_BODY: 'EXCS OPT_ELSE OPT_FIN | finally : suite',
    EXCS: 'except_clause : suite | except_clause : suite EXCS',
    OPT_FIN: 'ε | finally : suite',
    WITH: 'with with_item WITH_TAIL : suite',
    WITH_TAIL: 'ε | , with_item WITH_TAIL'
  });
  const L = lang(PY, 20);
  ok(L.has('try : suite finally : suite'), 'q08(a) hợp lệ');
  ok(L.has('try : suite except_clause : suite else : suite finally : suite'), 'q08(b) hợp lệ');
  ok(L.has('if test : suite else : suite'), 'q08(c) hợp lệ');
  ok(!L.has('try : suite else : suite'), 'q08(d) sai');
  ok(!L.has('try : suite'), 'q08(e) sai');
  ok(!L.has('with : suite'), 'q08(f) sai');
}

/* ---------------- 4. q12: Sơ đồ identifier tr.18 ---------------- */
console.log('q12: identifier tr.18');
{
  const DIAG = G('ID', { ID: 'L TAIL', TAIL: 'ε | L TAIL | D TAIL', L: 'a | b', D: '0 | 1' });
  const OPT_A = G('ID', { ID: 'L TAIL', TAIL: 'ε | L TAIL | D TAIL', L: 'a | b', D: '0 | 1' });
  const OPT_B = G('ID', { ID: 'TAIL', TAIL: 'ε | L TAIL | D TAIL', L: 'a | b', D: '0 | 1' });
  const OPT_C = G('ID', { ID: 'L | L L | L D', L: 'a | b', D: '0 | 1' });
  const OPT_D = G('ID', { ID: 'L DS LS', DS: 'ε | D DS', LS: 'ε | L LS', L: 'a | b', D: '0 | 1' });
  ok(sameLang(DIAG, OPT_A, 4, ''), 'q12(a) khớp sơ đồ tr.18');
  ok(!sameLang(DIAG, OPT_B, 4, '') && lang(OPT_B, 4, '').has('0a'), 'q12(b) sai: nhận 0a');
  ok(!sameLang(DIAG, OPT_C, 4, '') && !lang(OPT_C, 4, '').has('a0b'), 'q12(c) sai: thiếu a0b');
  ok(!sameLang(DIAG, OPT_D, 4, '') && !lang(OPT_D, 4, '').has('a0b1'), 'q12(d) sai: thiếu a0b1');
}

/* ---------------- 5. q13: Cloze EBNF -> BNF <Decl> ---------------- */
console.log('q13: <Decl> EBNF -> BNF');
{
  const DECL_EBNF = G('D', { D: 'LET id IDS INIT ;', IDS: 'ε | , id IDS', INIT: 'ε | = expr' });
  const DECL_OK = G('D', { D: 'LET id IdTail OptInit ;', IdTail: ', id IdTail | ε', OptInit: '= expr | ε' });
  ok(sameLang(DECL_EBNF, DECL_OK, 9), 'q13: BNF đáp án khớp EBNF');
  ok(!hasLeftRecursion(DECL_OK, 'IdTail'), 'q13: IdTail đệ quy phải');
  // Kiểm các nhiễu
  const bad1 = G('D', { D: 'LET id id OptInit ;', OptInit: '= expr | ε' });
  const bad2 = G('D', { D: 'LET id IdTail = expr ;', IdTail: ', id IdTail | ε' });
  const bad3_lr = G('D', { D: 'LET id IdTail OptInit ;', IdTail: 'IdTail , id | ε', OptInit: '= expr | ε' });
  const bad3_short = G('D', { D: 'LET id IdTail OptInit ;', IdTail: ', id | ε', OptInit: '= expr | ε' });
  const bad4_noeps = G('D', { D: 'LET id IdTail OptInit ;', IdTail: ', id IdTail | ε', OptInit: '= expr | ;' });
  ok(!sameLang(DECL_EBNF, bad1, 7), 'q13 nhiễu b1 sai');
  ok(!sameLang(DECL_EBNF, bad2, 7), 'q13 nhiễu b2 sai');
  ok(hasLeftRecursion(bad3_lr, 'IdTail'), 'q13 nhiễu b3 đệ quy trái');
  ok(!sameLang(DECL_EBNF, bad3_short, 9), 'q13 nhiễu b3 cụt');
  ok(!sameLang(DECL_EBNF, bad4_noeps, 7), 'q13 nhiễu b4 mất ε');
}

/* ---------------- 6. q14: <Path> BNF -> EBNF ---------------- */
console.log('q14: <Path> BNF -> EBNF');
{
  const PATH_BNF = G('P', { P: '/ seg R | seg R', R: '/ seg R | ε' });
  const OPT_A = G('P', { P: 'OPT seg REP', OPT: '/ | ε', REP: '/ seg REP | ε' });
  const OPT_B = G('P', { P: 'SL seg REP', SL: '/ SL | ε', REP: '/ seg REP | ε' });
  const OPT_C = G('P', { P: 'OPT REP', OPT: '/ | ε', REP: '/ seg REP | ε' });
  const OPT_D = G('P', { P: 'OPT seg OPT2', OPT: '/ | ε', OPT2: '/ seg | ε' });
  ok(sameLang(PATH_BNF, OPT_A, 7, ''), 'q14(a) khớp BNF');
  ok(!sameLang(PATH_BNF, OPT_B, 7, '') && lang(OPT_B, 7, '').has('//seg'), 'q14(b) sai');
  ok(!sameLang(PATH_BNF, OPT_C, 7, '') && lang(OPT_C, 7, '').has('/'), 'q14(c) sai');
  ok(!sameLang(PATH_BNF, OPT_D, 7, '') && !lang(OPT_D, 7, '').has('seg/seg/seg'), 'q14(d) sai');
}

/* ---------------- 7. q15: Chỉ số lặp { <Digit> }₁³ ---------------- */
console.log('q15: cận lặp m/n');
{
  const re = /^[A-Z][0-9]{1,3}(-[A-Z])?$/;
  ok(re.test('K07-M') && !re.test('K-M') && !re.test('K1234') && !re.test('K12-MN'), 'q15: chỉ K07-M khớp');
}

/* ---------------- 8. q16: Sơ đồ SelectStmt -> EBNF ---------------- */
console.log('q16: SelectStmt sơ đồ -> EBNF');
{
  const DIAG = G('S', { S: 'OPT col COLS from tbl', OPT: 'DISTINCT | ε', COLS: ', col COLS | ε' });
  const OPT_B = G('S', { S: 'OPT COLS from tbl', OPT: 'DISTINCT | ε', COLS: 'col , COLS | ε' });
  const OPT_C = G('S', { S: 'DISTS col OPTC from tbl', DISTS: 'DISTINCT DISTS | ε', OPTC: ', col | ε' });
  const OPT_D = G('S', { S: 'DISTINCT col COLS from tbl', COLS: ', col COLS | ε' });
  ok(!sameLang(DIAG, OPT_B, 7) && lang(OPT_B, 7).has('col , from tbl'), 'q16(b) sai');
  ok(!sameLang(DIAG, OPT_C, 7) && lang(OPT_C, 7).has('DISTINCT DISTINCT col from tbl'), 'q16(c) sai');
  ok(!sameLang(DIAG, OPT_D, 7) && !lang(OPT_D, 7).has('col from tbl'), 'q16(d) sai');
}

/* ---------------- 9. Lexer & Parser chuẩn BNF KPL tr.9–14 (cho q17, q18, tl2) ---------------- */
const KEYWORDS = new Set([
  'PROGRAM', 'CONST', 'TYPE', 'VAR', 'INTEGER', 'CHAR', 'ARRAY', 'OF',
  'FUNCTION', 'PROCEDURE', 'BEGIN', 'END', 'CALL', 'IF', 'THEN', 'ELSE',
  'WHILE', 'DO', 'FOR', 'TO'
]);

function tokenizeKPL(src) {
  const tokens = [];
  let i = 0;
  while (i < src.length) {
    if (/\s/.test(src[i])) { i++; continue; }
    if (src.slice(i, i + 2) === '(.') { tokens.push({ t: 'SB_LSEL', v: '(.' }); i += 2; continue; }
    if (src.slice(i, i + 2) === '.)') { tokens.push({ t: 'SB_RSEL', v: '.)' }); i += 2; continue; }
    if (src.slice(i, i + 2) === ':=') { tokens.push({ t: 'SB_ASSIGN', v: ':=' }); i += 2; continue; }
    if (src.slice(i, i + 2) === '!=') { tokens.push({ t: 'SB_NEQ', v: '!=' }); i += 2; continue; }
    if (src.slice(i, i + 2) === '<=') { tokens.push({ t: 'SB_LE', v: '<=' }); i += 2; continue; }
    if (src.slice(i, i + 2) === '>=') { tokens.push({ t: 'SB_GE', v: '>=' }); i += 2; continue; }
    const one = {
      ';': 'SB_SEMICOLON', ':': 'SB_COLON', '.': 'SB_PERIOD', ',': 'SB_COMMA',
      '=': 'SB_EQ', '<': 'SB_LT', '>': 'SB_GT', '+': 'SB_PLUS', '-': 'SB_MINUS',
      '*': 'SB_TIMES', '/': 'SB_SLASH', '(': 'SB_LPAR', ')': 'SB_RPAR'
    };
    if (one[src[i]]) { tokens.push({ t: one[src[i]], v: src[i] }); i++; continue; }
    if (/[A-Za-z]/.test(src[i])) {
      let j = i;
      while (j < src.length && /[A-Za-z0-9]/.test(src[j])) j++;
      const w = src.slice(i, j);
      const up = w.toUpperCase();
      tokens.push({ t: KEYWORDS.has(up) ? 'KW_' + up : 'TK_IDENT', v: w });
      i = j;
      continue;
    }
    if (/[0-9]/.test(src[i])) {
      let j = i;
      while (j < src.length && /[0-9]/.test(src[j])) j++;
      tokens.push({ t: 'TK_NUMBER', v: src.slice(i, j) });
      i = j;
      continue;
    }
    if (src[i] === "'" && i + 2 < src.length && src[i + 2] === "'") {
      tokens.push({ t: 'TK_CHAR', v: src.slice(i, i + 3) });
      i += 3;
      continue;
    }
    throw new Error('Lex error at: ' + src.slice(i, i + 10));
  }
  tokens.push({ t: 'TK_EOF', v: '' });
  return tokens;
}

function parseKPL(src) {
  let toks;
  try { toks = tokenizeKPL(src); } catch (e) { return { ok: false, err: e.message }; }
  let pos = 0;
  const la = () => toks[pos];
  const eat = (type) => {
    if (la().t !== type) throw new Error('Expected ' + type + ', got ' + la().t + ' (' + la().v + ')');
    const cur = la();
    pos++;
    return cur;
  };
  function compileProgram() {
    eat('KW_PROGRAM'); eat('TK_IDENT'); eat('SB_SEMICOLON'); compileBlock(); eat('SB_PERIOD'); eat('TK_EOF');
  }
  function compileBlock() {
    if (la().t === 'KW_CONST') { eat('KW_CONST'); compileConstDecl(); compileConstDecls(); }
    compileBlock2();
  }
  function compileBlock2() {
    if (la().t === 'KW_TYPE') { eat('KW_TYPE'); compileTypeDecl(); compileTypeDecls(); }
    compileBlock3();
  }
  function compileBlock3() {
    if (la().t === 'KW_VAR') { eat('KW_VAR'); compileVarDecl(); compileVarDecls(); }
    compileBlock4();
  }
  function compileBlock4() {
    compileSubDecls();
    compileBlock5();
  }
  function compileBlock5() {
    eat('KW_BEGIN'); compileStatements(); eat('KW_END');
  }
  function compileConstDecls() {
    if (la().t === 'TK_IDENT') { compileConstDecl(); compileConstDecls(); }
  }
  function compileConstDecl() {
    eat('TK_IDENT'); eat('SB_EQ'); compileConstant(); eat('SB_SEMICOLON');
  }
  function compileTypeDecls() {
    if (la().t === 'TK_IDENT') { compileTypeDecl(); compileTypeDecls(); }
  }
  function compileTypeDecl() {
    eat('TK_IDENT'); eat('SB_EQ'); compileType(); eat('SB_SEMICOLON');
  }
  function compileVarDecls() {
    if (la().t === 'TK_IDENT') { compileVarDecl(); compileVarDecls(); }
  }
  function compileVarDecl() {
    eat('TK_IDENT'); eat('SB_COLON'); compileType(); eat('SB_SEMICOLON');
  }
  function compileSubDecls() {
    while (la().t === 'KW_FUNCTION' || la().t === 'KW_PROCEDURE') {
      if (la().t === 'KW_FUNCTION') compileFuncDecl(); else compileProcDecl();
    }
  }
  function compileFuncDecl() {
    eat('KW_FUNCTION'); eat('TK_IDENT'); compileParams(); eat('SB_COLON'); compileBasicType(); eat('SB_SEMICOLON');
    compileBlock(); eat('SB_SEMICOLON');
  }
  function compileProcDecl() {
    eat('KW_PROCEDURE'); eat('TK_IDENT'); compileParams(); eat('SB_SEMICOLON'); compileBlock(); eat('SB_SEMICOLON');
  }
  function compileParams() {
    if (la().t === 'SB_LPAR') {
      eat('SB_LPAR'); compileParam(); compileParams2(); eat('SB_RPAR');
    }
  }
  function compileParams2() {
    if (la().t === 'SB_SEMICOLON') { eat('SB_SEMICOLON'); compileParam(); compileParams2(); }
  }
  function compileParam() {
    if (la().t === 'KW_VAR') eat('KW_VAR');
    eat('TK_IDENT'); eat('SB_COLON'); compileBasicType();
  }
  function compileType() {
    if (la().t === 'KW_INTEGER' || la().t === 'KW_CHAR') compileBasicType();
    else if (la().t === 'TK_IDENT') eat('TK_IDENT');
    else if (la().t === 'KW_ARRAY') { eat('KW_ARRAY'); eat('SB_LSEL'); eat('TK_NUMBER'); eat('SB_RSEL'); eat('KW_OF'); compileType(); }
    else throw new Error('Invalid type: ' + la().t);
  }
  function compileBasicType() {
    if (la().t === 'KW_INTEGER') eat('KW_INTEGER');
    else if (la().t === 'KW_CHAR') eat('KW_CHAR');
    else throw new Error('Invalid basic type: ' + la().t);
  }
  function compileConstant() {
    if (la().t === 'SB_PLUS' || la().t === 'SB_MINUS') { eat(la().t); compileConstant2(); }
    else if (la().t === 'TK_CHAR') eat('TK_CHAR');
    else compileConstant2();
  }
  function compileConstant2() {
    if (la().t === 'TK_IDENT') eat('TK_IDENT');
    else if (la().t === 'TK_NUMBER') eat('TK_NUMBER');
    else throw new Error('Invalid constant: ' + la().t);
  }
  function compileStatements() {
    compileStatement(); compileStatements2();
  }
  function compileStatements2() {
    if (la().t === 'SB_SEMICOLON') { eat('SB_SEMICOLON'); compileStatement(); compileStatements2(); }
  }
  function compileStatement() {
    const t = la().t;
    if (t === 'TK_IDENT') compileAssignSt();
    else if (t === 'KW_CALL') compileCallSt();
    else if (t === 'KW_BEGIN') compileGroupSt();
    else if (t === 'KW_IF') compileIfSt();
    else if (t === 'KW_WHILE') compileWhileSt();
    else if (t === 'KW_FOR') compileForSt();
    else if (t === 'SB_SEMICOLON' || t === 'KW_END' || t === 'KW_ELSE') { /* ε */ }
    else throw new Error('Invalid statement: ' + t + ' (' + la().v + ')');
  }
  function compileAssignSt() {
    eat('TK_IDENT');
    if (la().t === 'SB_LSEL') compileIndexes();
    eat('SB_ASSIGN'); compileExpression();
  }
  function compileCallSt() {
    eat('KW_CALL'); eat('TK_IDENT'); compileArguments();
  }
  function compileGroupSt() {
    eat('KW_BEGIN'); compileStatements(); eat('KW_END');
  }
  function compileIfSt() {
    eat('KW_IF'); compileCondition(); eat('KW_THEN'); compileStatement();
    if (la().t === 'KW_ELSE') { eat('KW_ELSE'); compileStatement(); }
  }
  function compileWhileSt() {
    eat('KW_WHILE'); compileCondition(); eat('KW_DO'); compileStatement();
  }
  function compileForSt() {
    eat('KW_FOR'); eat('TK_IDENT'); eat('SB_ASSIGN'); compileExpression(); eat('KW_TO'); compileExpression(); eat('KW_DO'); compileStatement();
  }
  function compileArguments() {
    if (la().t === 'SB_LPAR') {
      eat('SB_LPAR'); compileExpression(); compileArguments2(); eat('SB_RPAR');
    }
  }
  function compileArguments2() {
    if (la().t === 'SB_COMMA') { eat('SB_COMMA'); compileExpression(); compileArguments2(); }
  }
  function compileCondition() {
    compileExpression();
    if (['SB_EQ', 'SB_NEQ', 'SB_LE', 'SB_LT', 'SB_GE', 'SB_GT'].includes(la().t)) eat(la().t);
    else throw new Error('Invalid comparator: ' + la().t);
    compileExpression();
  }
  function compileExpression() {
    if (la().t === 'SB_PLUS' || la().t === 'SB_MINUS') eat(la().t);
    compileExpression2();
  }
  function compileExpression2() {
    compileTerm();
    while (la().t === 'SB_PLUS' || la().t === 'SB_MINUS') { eat(la().t); compileTerm(); }
  }
  function compileTerm() {
    compileFactor();
    while (la().t === 'SB_TIMES' || la().t === 'SB_SLASH') { eat(la().t); compileFactor(); }
  }
  function compileFactor() {
    const t = la().t;
    if (t === 'TK_NUMBER' || t === 'TK_CHAR') eat(t);
    else if (t === 'TK_IDENT') {
      eat('TK_IDENT');
      if (la().t === 'SB_LSEL') compileIndexes();
      else if (la().t === 'SB_LPAR') compileArguments();
    } else if (t === 'SB_LPAR') {
      eat('SB_LPAR'); compileExpression(); eat('SB_RPAR');
    } else throw new Error('Invalid factor: ' + t);
  }
  function compileIndexes() {
    while (la().t === 'SB_LSEL') { eat('SB_LSEL'); compileExpression(); eat('SB_RSEL'); }
  }
  try {
    compileProgram();
    return { ok: true };
  } catch (e) {
    return { ok: false, err: e.message };
  }
}

console.log('q17, q18, tl2: Parser KPL');
{
  const P1 = `PROGRAM P1;\nVAR n: INTEGER;\nBEGIN\n  n := READI;\n  CALL WRITEI(n)\nEND.`;
  const P2 = `PROGRAM P2;\nBEGIN\nEND.`;
  const P3 = `PROGRAM P3;\nVAR a: INTEGER;\nCONST MAX = 10;\nBEGIN\n  a := MAX\nEND.`;
  const P4 = `PROGRAM P4;\nVAR x, y: INTEGER;\nBEGIN\n  x := 1\nEND.`;
  const P5 = `PROGRAM P5;\nCONST N = 10;\nVAR a: ARRAY (. 10 .) OF INTEGER;\nBEGIN\n  a(. 1 .) := N;\n  CALL WRITELN\nEND.`;
  const P6 = `PROGRAM P6;\nFUNCTION F(): INTEGER;\nBEGIN\n  F := 1\nEND;\nBEGIN\nEND.`;
  ok(parseKPL(P1).ok && parseKPL(P2).ok && parseKPL(P5).ok, 'q17: P1, P2, P5 hợp lệ');
  ok(!parseKPL(P3).ok && !parseKPL(P4).ok && !parseKPL(P6).ok, 'q17: P3, P4, P6 lỗi cú pháp');

  const demoSrc = (b1, b2, b3, b4, b5) => `PROGRAM DemoMax;
VAR a: INTEGER; b: INTEGER;
FUNCTION max2(x: INTEGER${b1} y: ${b2}): INTEGER;
BEGIN
  IF x > y THEN ${b3} ELSE max2 := y
END;
BEGIN
  a := ${b4};
  b := READI;
  ${b5} WRITEI(max2(a, b));
  CALL WRITELN
END.`;
  ok(parseKPL(demoSrc(';', 'INTEGER', 'max2 := x', 'READI', 'CALL')).ok, 'q18: DemoMax chuẩn KPL');
  ok(!parseKPL(demoSrc(',', 'INTEGER', 'max2 := x', 'READI', 'CALL')).ok, 'q18 nhiễu b1 (,) lỗi');
  ok(!parseKPL(demoSrc(':', 'INTEGER', 'max2 := x', 'READI', 'CALL')).ok, 'q18 nhiễu b1 (:) lỗi');
  ok(!parseKPL(demoSrc(';', 'ARRAY (. 5 .) OF INTEGER', 'max2 := x', 'READI', 'CALL')).ok, 'q18 nhiễu b2 (ARRAY) lỗi');
  ok(!parseKPL(demoSrc(';', 'REAL', 'max2 := x', 'READI', 'CALL')).ok, 'q18 nhiễu b2 (REAL) lỗi');
  ok(!parseKPL(demoSrc(';', 'INTEGER', 'return x', 'READI', 'CALL')).ok, 'q18 nhiễu b3 (return x) lỗi cú pháp');
  ok(!parseKPL(demoSrc(';', 'INTEGER', 'max2 := x', 'READI()', 'CALL')).ok, 'q18 nhiễu b4 (READI()) lỗi');
  ok(!parseKPL(demoSrc(';', 'INTEGER', 'max2 := x', 'CALL READI', 'CALL')).ok, 'q18 nhiễu b4 (CALL READI) lỗi');
  ok(!parseKPL(demoSrc(';', 'INTEGER', 'max2 := x', 'READI', 'EXEC')).ok, 'q18 nhiễu b5 (EXEC) lỗi');
  ok(!parseKPL(demoSrc(';', 'INTEGER', 'max2 := x', 'READI', 'RETURN')).ok, 'q18 nhiễu b5 (RETURN) lỗi');

  const tl2Buggy = `PROGRAM AddTwo;\nVAR a, b: INTEGER;\nCONST ZERO = 0;\nFUNCTION sum(x: INTEGER, y: INTEGER): INTEGER;\nBEGIN\n  return x + y\nEND;\nBEGIN\n  a := READI();\n  b := READI();\n  WRITEI(sum(a, b));\n  WRITELN\nEND.`;
  const tl2Direct = `PROGRAM AddDirect;\nVAR a: INTEGER;\n    b: INTEGER;\nBEGIN\n  a := READI;\n  b := READI;\n  CALL WRITEI(a + b);\n  CALL WRITELN\nEND.`;
  const tl2Func = `PROGRAM AddWithSum;\nCONST ZERO = 0;\nVAR a: INTEGER;\n    b: INTEGER;\nFUNCTION sum(x: INTEGER; y: INTEGER): INTEGER;\nBEGIN\n  sum := x + y\nEND;\nBEGIN\n  a := READI;\n  b := READI;\n  CALL WRITEI(sum(a, b) + ZERO);\n  CALL WRITELN\nEND.`;
  ok(!parseKPL(tl2Buggy).ok, 'tl2: bản nháp sai bị từ chối');
  ok(parseKPL(tl2Direct).ok && parseKPL(tl2Func).ok, 'tl2: cả 2 chương trình lời giải chuẩn đều hợp lệ');
}

/* ---------------- 10. q20: Nhập nhằng <Block4> ---------------- */
console.log('q20: <Block4> nhập nhằng');
{
  const B4_AMB = G('B4', { B4: 'SUB B5 | B5', SUB: 'fn SUB | ε', B5: 'begin end' });
  const B4_CLEAN = G('B4', { B4: 'SUB B5', SUB: 'fn SUB | ε', B5: 'begin end' });
  ok(trees(B4_AMB, 'begin end') === 2, 'q20(b): bản gốc tr.9 có 2 cây khi không có hàm');
  ok(trees(B4_AMB, 'fn begin end') === 1, 'q20(b): có 1 hàm thì chỉ có 1 cây');
  ok(trees(B4_CLEAN, 'begin end') === 1, 'q20(b): bỏ luật 09 còn 1 cây');
  ok(sameLang(B4_AMB, B4_CLEAN, 5), 'q20(b): bỏ luật 09 giữ nguyên ngôn ngữ');
}

/* ---------------- 11. q21: Thiết kế switch ---------------- */
console.log('q21: switch EBNF / Sơ đồ / BNF');
{
  const SW_EBNF = G('S', {
    S: 'SWITCH ( expr ) { CL OPT }',
    CL: 'CASE num : stmt | CASE num : stmt CL',
    OPT: 'ε | DEFAULT : stmt'
  });
  const SW_BNF_OK = G('S', {
    S: 'SWITCH ( expr ) { CL OPT }',
    CL: 'CI CT',
    CT: 'CI CT | ε',
    CI: 'CASE num : stmt',
    OPT: 'DEFAULT : stmt | ε'
  });
  ok(sameLang(SW_EBNF, SW_BNF_OK, 18), 'q21(a,c): EBNF và BNF đệ quy phải tương đương');
  ok(!hasLeftRecursion(SW_BNF_OK, 'CT'), 'q21(c): không đệ quy trái');
  // Kiểm các nhiễu q21(a), (b), (c)
  const a2 = G('S', { S: 'SWITCH ( expr ) { CL OPT }', CL: 'ε | CASE num : stmt CL', OPT: 'ε | DEFAULT : stmt' });
  const a3 = G('S', { S: 'SWITCH ( expr ) { CL OPT }', CL: 'CASE num : stmt | CASE num : stmt CL', OPT: 'ε | DEFAULT : stmt OPT' });
  const a4 = G('S', { S: 'SWITCH ( expr ) { CL }', CL: 'CASE num : stmt | DEFAULT : stmt | CASE num : stmt CL | DEFAULT : stmt CL' });
  ok(lang(a2, 8).has('SWITCH ( expr ) { }'), 'q21(a) nhiễu b: cho 0 CASE');
  ok(lang(a3, 18).has('SWITCH ( expr ) { CASE num : stmt DEFAULT : stmt DEFAULT : stmt }'), 'q21(a) nhiễu c: cho 2 DEFAULT');
  ok(lang(a4, 10).has('SWITCH ( expr ) { DEFAULT : stmt }'), 'q21(a) nhiễu d: cho DEFAULT không CASE');

  const b3 = G('S', { S: 'CASE TAIL', TAIL: 'num : stmt | num : stmt TAIL' });
  ok(!lang(b3, 10).has('CASE num : stmt CASE num : stmt') && lang(b3, 10).has('CASE num : stmt num : stmt'), 'q21(b) nhiễu c: lặp thiếu CASE');

  const c2 = G('S', { S: 'SWITCH ( expr ) { CL OPT }', CL: 'CI CL | ε', CI: 'CASE num : stmt', OPT: 'DEFAULT : stmt | ε' });
  const c3 = G('S', { S: 'SWITCH ( expr ) { CL OPT }', CL: 'CL CI | CI', CI: 'CASE num : stmt', OPT: 'DEFAULT : stmt | ε' });
  const c4 = G('S', { S: 'SWITCH ( expr ) { CL OPT }', CL: 'CI CT', CT: 'CI CT', CI: 'CASE num : stmt', OPT: 'DEFAULT : stmt | ε' });
  ok(lang(c2, 8).has('SWITCH ( expr ) { }'), 'q21(c) nhiễu b: cho 0 CASE');
  ok(hasLeftRecursion(c3, 'CL'), 'q21(c) nhiễu c: đệ quy trái');
  ok(minLen(c4).CT === Infinity, 'q21(c) nhiễu d: CT không dừng');
}

/* ---------------- 12. tl1: FUNC EBNF / BNF / Sơ đồ ---------------- */
console.log('tl1: FUNC đa biểu diễn');
{
  const FUNC_EBNF = G('F', { F: 'FUNC id ( OPTP ) OPTT ;', OPTP: 'ε | param PT', PT: 'ε | , param PT', OPTT: 'ε | : type' });
  const FUNC_BNF = G('F', { F: 'FUNC id ( OPTP ) OPTT ;', OPTP: 'param PT | ε', PT: ', param PT | ε', OPTT: ': type | ε' });
  ok(sameLang(FUNC_EBNF, FUNC_BNF, 12), 'tl1: EBNF và BNF khớp hoàn toàn');
  const L = lang(FUNC_BNF, 12);
  ok(L.has('FUNC id ( ) ;') && L.has('FUNC id ( param , param ) : type ;'), 'tl1: nhận FUNC f(); và FUNC f(a, b): int;');
  ok(!L.has('FUNC id ( , param ) ;') && !L.has('FUNC id ( param , ) ;'), 'tl1: chặn dấu phẩy đầu/cuối');
}

/* ---------------- 13. Kiểm tĩnh ch04.js & lỗi **...*...** ---------------- */
console.log('Kiểm tĩnh web/data/ch04.js');
{
  const ch4Path = path.join(__dirname, '..', 'data', 'ch04.js');
  const src = fs.readFileSync(ch4Path, 'utf8');
  const captured = [];
  const ctx = { window: {}, DATA: { add: x => captured.push(x) } };
  vm.runInNewContext(src, ctx, { filename: 'ch04.js' });
  ok(captured.length === 1 && captured[0].id === 4, 'ch04.js gọi DATA.add với id=4');
  const ch = captured[0];
  ok(ch.notes.length === 5, 'đủ 5 thẻ kiến thức K1–K5');
  ok(ch.questions.length === 23, 'đủ 23 câu (21 trắc nghiệm + 2 tự luận)');
  const essays = ch.questions.filter(q => q.essay);
  ok(essays.length === 2 && essays.map(q => q.id).join(',') === 'ch4-tl1,ch4-tl2', 'đúng 2 tự luận ch4-tl1, ch4-tl2');

  // Kiểm mọi chuỗi text không chứa **...*...** (lỗi mini-markdown util.js)
  let badBold = 0;
  function scanStrings(val) {
    if (typeof val === 'string') {
      const noCode = val.replace(/```[\s\S]*?```/g, '').replace(/`[^`]*`/g, '');
      const m = noCode.match(/\*\*[^*]*?\*[^*]*?\*\*/g);
      if (m) badBold++;
    } else if (Array.isArray(val)) val.forEach(scanStrings);
    else if (val && typeof val === 'object') Object.values(val).forEach(scanStrings);
  }
  scanStrings(ch);
  ok(badBold === 0, 'không có **đậm** chứa ký tự * ngoài code');
}

console.log('\nTổng kết kiểm tra Bài 4:');
if (fails.length) {
  console.error('CÓ LỖI (' + fails.length + '):\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log('TẤT CẢ PASS.');
