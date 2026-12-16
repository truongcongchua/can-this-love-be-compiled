/* Kiểm tra toàn bộ đáp án tính toán, mô phỏng đệ quy xuống và cấu trúc Bài 9 (web/data/ch09.js):
   node web/tools/check-ch09.js */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const fails = [];
const ok = (c, m) => {
  if (!c) fails.push(m);
  else console.log('  ok  ' + m);
};

// =========================================================================
// 1. Bộ tính FIRST / FOLLOW, kiểm LL(1) và so sánh ngôn ngữ
// =========================================================================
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
      for (const s of rhs) if (!nts.has(s)) terms.add(s);
    }
  }
  return { start, rules, nts, terms };
}

const isNT = (g, s) => g.nts.has(s);

function firstFollow(g) {
  const FIRST = {}, FOLLOW = {};
  for (const A of g.nts) { FIRST[A] = new Set(); FOLLOW[A] = new Set(); }
  FOLLOW[g.start].add('$');

  const firstSeq = seq => {
    const out = new Set();
    let allNull = true;
    for (const X of seq) {
      if (!isNT(g, X)) { out.add(X); allNull = false; break; }
      for (const t of FIRST[X]) if (t !== 'ε') out.add(t);
      if (!FIRST[X].has('ε')) { allNull = false; break; }
    }
    if (allNull) out.add('ε');
    return out;
  };

  let ch = true;
  while (ch) {
    ch = false;
    for (const A of g.nts) {
      for (const rhs of g.rules[A]) {
        for (const t of firstSeq(rhs)) {
          if (!FIRST[A].has(t)) { FIRST[A].add(t); ch = true; }
        }
      }
    }
  }

  ch = true;
  while (ch) {
    ch = false;
    for (const A of g.nts) {
      for (const rhs of g.rules[A]) {
        for (let i = 0; i < rhs.length; i++) {
          const B = rhs[i];
          if (!isNT(g, B)) continue;
          const f = firstSeq(rhs.slice(i + 1));
          for (const t of f) {
            if (t !== 'ε' && !FOLLOW[B].has(t)) { FOLLOW[B].add(t); ch = true; }
          }
          if (f.has('ε')) {
            for (const t of FOLLOW[A]) {
              if (!FOLLOW[B].has(t)) { FOLLOW[B].add(t); ch = true; }
            }
          }
        }
      }
    }
  }
  return { FIRST, FOLLOW, firstSeq };
}

function isLL1(g) {
  const { FIRST, FOLLOW, firstSeq } = firstFollow(g);
  const conflicts = [];
  for (const A of g.nts) {
    const prods = g.rules[A];
    for (let i = 0; i < prods.length; i++) {
      const fi = firstSeq(prods[i]);
      for (let j = i + 1; j < prods.length; j++) {
        const fj = firstSeq(prods[j]);
        for (const t of fi) if (fj.has(t)) conflicts.push(`${A} đk1 (${i},${j}) tại ${t}`);
      }
      if (fi.has('ε')) {
        for (let j = 0; j < prods.length; j++) {
          if (i === j) continue;
          const fj = firstSeq(prods[j]);
          for (const t of fj) if (FOLLOW[A].has(t)) conflicts.push(`${A} đk2 (${i},${j}) tại ${t}`);
        }
      }
    }
  }
  return { ok: conflicts.length === 0, conflicts, FIRST, FOLLOW };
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

const same = (g1, g2, n) => [...lang(g1, n)].sort().join('|') === [...lang(g2, n)].sort().join('|');
const setEq = (set, arr) => set.size === arr.length && arr.every(x => set.has(x));

// =========================================================================
// 2. Kiểm tra tập FIRST/FOLLOW của văn phạm KPL (93 luật BNF)
// =========================================================================
console.log('1) Kiểm tra FIRST/FOLLOW của KPL:');
const kpl = G('Prog', {
  Prog: 'KW_PROGRAM TK_IDENT SB_SEMICOLON Block SB_PERIOD',
  Block: 'KW_CONST ConstDecl ConstDecls Block2 | Block2',
  Block2: 'KW_TYPE TypeDecl TypeDecls Block3 | Block3',
  Block3: 'KW_VAR VarDecl VarDecls Block4 | Block4',
  Block4: 'SubDecls Block5',
  Block5: 'KW_BEGIN Statements KW_END',
  ConstDecls: 'ConstDecl ConstDecls | ε',
  ConstDecl: 'TK_IDENT SB_EQ Constant SB_SEMICOLON',
  TypeDecls: 'TypeDecl TypeDecls | ε',
  TypeDecl: 'TK_IDENT SB_EQ Type SB_SEMICOLON',
  VarDecls: 'VarDecl VarDecls | ε',
  VarDecl: 'TK_IDENT SB_COLON Type SB_SEMICOLON',
  SubDecls: 'FunDecl SubDecls | ProcDecl SubDecls | ε',
  FunDecl: 'KW_FUNCTION TK_IDENT Params SB_COLON BasicType SB_SEMICOLON Block SB_SEMICOLON',
  ProcDecl: 'KW_PROCEDURE TK_IDENT Params SB_SEMICOLON Block SB_SEMICOLON',
  Params: 'SB_LPAR Param Params2 SB_RPAR | ε',
  Params2: 'SB_SEMICOLON Param Params2 | ε',
  Param: 'TK_IDENT SB_COLON BasicType | KW_VAR TK_IDENT SB_COLON BasicType',
  Type: 'KW_INTEGER | KW_CHAR | TK_IDENT | KW_ARRAY SB_LSEL TK_NUMBER SB_RSEL KW_OF Type',
  BasicType: 'KW_INTEGER | KW_CHAR',
  UnsignedConstant: 'TK_NUMBER | TK_IDENT | TK_CHAR',
  Constant: 'SB_PLUS Constant2 | SB_MINUS Constant2 | Constant2 | TK_CHAR',
  Constant2: 'TK_IDENT | TK_NUMBER',
  Statements: 'Statement Statements2',
  Statements2: 'SB_SEMICOLON Statement Statements2 | ε',
  Statement: 'AssignSt | CallSt | GroupSt | IfSt | WhileSt | ForSt | ε',
  AssignSt: 'TK_IDENT Indexes SB_ASSIGN Expression',
  CallSt: 'KW_CALL TK_IDENT Arguments',
  GroupSt: 'KW_BEGIN Statements KW_END',
  IfSt: 'KW_IF Condition KW_THEN Statement ElseSt',
  ElseSt: 'KW_ELSE Statement | ε',
  WhileSt: 'KW_WHILE Condition KW_DO Statement',
  ForSt: 'KW_FOR TK_IDENT SB_ASSIGN Expression KW_TO Expression KW_DO Statement',
  Arguments: 'SB_LPAR Expression Arguments2 SB_RPAR | ε',
  Arguments2: 'SB_COMMA Expression Arguments2 | ε',
  Condition: 'Expression Condition2',
  Condition2: 'SB_EQ Expression | SB_NEQ Expression | SB_LE Expression | SB_LT Expression | SB_GE Expression | SB_GT Expression',
  Expression: 'SB_PLUS Expression2 | SB_MINUS Expression2 | Expression2',
  Expression2: 'Term Expression3',
  Expression3: 'SB_PLUS Term Expression3 | SB_MINUS Term Expression3 | ε',
  Term: 'Factor Term2',
  Term2: 'SB_TIMES Factor Term2 | SB_SLASH Factor Term2 | ε',
  Factor: 'TK_NUMBER | TK_CHAR | TK_IDENT FactorTail | SB_LPAR Expression SB_RPAR',
  FactorTail: 'Indexes | Arguments',
  Indexes: 'SB_LSEL Expression SB_RSEL Indexes | ε'
});

const kplFF = firstFollow(kpl);
ok(setEq(kplFF.FOLLOW.Statement, ['KW_ELSE', 'KW_END', 'SB_SEMICOLON']), 'FOLLOW(Statement) = {;, END, ELSE}');
ok(setEq(kplFF.FOLLOW.Params, ['SB_COLON', 'SB_SEMICOLON']), 'FOLLOW(Params) = {:, ;}');
ok(setEq(kplFF.FOLLOW.Params2, ['SB_RPAR']), 'FOLLOW(Params2) = {)}');
ok(setEq(kplFF.FOLLOW.Statements2, ['KW_END']), 'FOLLOW(Statements2) = {END}');
ok(kplFF.FOLLOW.Expression3.size === 15, 'FOLLOW(Expression3) có 15 token');
ok(kplFF.FOLLOW.Term2.size === 17 && kplFF.FOLLOW.Term2.has('SB_PLUS') && kplFF.FOLLOW.Term2.has('SB_MINUS'),
  'FOLLOW(Term2) = FOLLOW(Expression3) ∪ {+, -} (17 token)');
ok(kplFF.FOLLOW.Arguments.size === 19 && kplFF.FOLLOW.Arguments.has('SB_TIMES') && kplFF.FOLLOW.Arguments.has('SB_SLASH'),
  'FOLLOW(Arguments) = FOLLOW(Term2) ∪ {*, /} (19 token)');

// =========================================================================
// 3. Kiểm tra toàn bộ văn phạm mới trong Bài 9
// =========================================================================
console.log('\n2) Kiểm tra LL(1), FIRST/FOLLOW và tương đương ngôn ngữ của các văn phạm mới:');
const r17 = isLL1(G('Rule', {
  Rule: 'TK_IDENT SB_LBRACE Prop SB_RBRACE',
  Prop: 'KW_COLOR SB_COLON Val | KW_WIDTH SB_COLON TK_NUM',
  Val: 'TK_IDENT | TK_HEX'
}));
ok(r17.ok, 'q17 CSS văn phạm là LL(1)');

const r18 = isLL1(G('Decl', {
  Decl: 'KW_LET TK_IDENT SB_COLON Type SB_SEMI',
  Type: 'Base Suffix | KW_FN SB_LPAR Type SB_RPAR SB_ARROW Type',
  Base: 'KW_INT | KW_BOOL',
  Suffix: 'SB_LBRACK TK_NUM SB_RBRACK Suffix | ε'
}));
ok(r18.ok && setEq(r18.FOLLOW.Suffix, ['SB_SEMI', 'SB_RPAR']) && !r18.FOLLOW.Suffix.has('SB_ARROW'),
  'q18 TypeSuffix là LL(1), FOLLOW(Suffix) = {SB_SEMI, SB_RPAR}');

const r19 = isLL1(G('Primary', {
  Primary: 'TK_STR | TK_IDENT PrimaryTail',
  PrimaryTail: 'SB_DOT TK_IDENT | SB_LPAR ArgList SB_RPAR | ε',
  ArgList: 'TK_NUM'
}));
ok(r19.ok, 'q19 Primary sau nhân tử trái là LL(1)');

const r24 = isLL1(G('S', {
  S: 'KW_DO A B KW_END',
  A: 'TK_ID A | ε',
  B: 'SB_COMMA TK_NUM | ε'
}));
ok(r24.ok && setEq(r24.FOLLOW.A, ['SB_COMMA', 'KW_END']),
  'q24 S → DO A B END là LL(1), FOLLOW(A) = {SB_COMMA, KW_END}');

const r29 = isLL1(G('List', {
  List: 'TK_LBRACK Items TK_RBRACK',
  Items: 'Elem More | ε',
  More: 'TK_COMMA Elem More | ε',
  Elem: 'TK_NUM | TK_ID ElemTail',
  ElemTail: 'TK_COLON TK_NUM | ε'
}));
ok(r29.ok && setEq(r29.FOLLOW.Items, ['TK_RBRACK']) && setEq(r29.FOLLOW.More, ['TK_RBRACK']),
  'q29 List là LL(1), FOLLOW(Items) = FOLLOW(More) = {]}');

const g30Raw = G('Query', {
  Query: 'KW_SELECT SelList KW_FROM TK_ID',
  SelList: 'SB_STAR | Fields',
  Fields: 'Fields SB_COMMA Field | Field',
  Field: 'TK_ID | TK_ID KW_AS TK_ID'
});
const g30LL1 = G('Query', {
  Query: 'KW_SELECT SelList KW_FROM TK_ID',
  SelList: 'SB_STAR | Fields',
  Fields: 'Field Fields2',
  Fields2: 'SB_COMMA Field Fields2 | ε',
  Field: 'TK_ID Field2',
  Field2: 'KW_AS TK_ID | ε'
});
const r30 = isLL1(g30LL1);
ok(r30.ok && same(g30Raw, g30LL1, 10), 'q30 Query sau biến đổi là LL(1) và giữ nguyên ngôn ngữ (≤ 10)');
ok(setEq(r30.FOLLOW.Fields2, ['KW_FROM']) && setEq(r30.FOLLOW.Field2, ['SB_COMMA', 'KW_FROM']),
  'q30 FOLLOW(Fields2) = {KW_FROM}, FOLLOW(Field2) = {SB_COMMA, KW_FROM}');

const rtl1 = isLL1(G('RecDecl', {
  RecDecl: 'KW_RECORD TK_ID SB_LBRACE FieldList SB_RBRACE OptSemi',
  FieldList: 'Field MoreFields',
  MoreFields: 'SB_SEMI Field MoreFields | ε',
  Field: 'TK_ID SB_COLON BaseType',
  BaseType: 'KW_INT | KW_REAL',
  OptSemi: 'SB_SEMI | ε'
}));
ok(rtl1.ok && setEq(rtl1.FOLLOW.MoreFields, ['SB_RBRACE']) && setEq(rtl1.FOLLOW.OptSemi, ['$']),
  'tl1 RecDecl là LL(1), FOLLOW(MoreFields) = {SB_RBRACE}, FOLLOW(OptSemi) = {$}');

const gTl2Raw = G('Stmt', {
  Stmt: 'Chain SB_SEMI',
  Chain: 'Chain SB_ARROW Step | Step',
  Step: 'TK_ID | TK_ID SB_LPAR OptArg SB_RPAR',
  OptArg: 'TK_NUM | TK_ID | ε'
});
const gTl2LL1 = G('Stmt', {
  Stmt: 'Chain SB_SEMI',
  Chain: 'Step Chain2',
  Chain2: 'SB_ARROW Step Chain2 | ε',
  Step: 'TK_ID Step2',
  Step2: 'SB_LPAR OptArg SB_RPAR | ε',
  OptArg: 'TK_NUM | TK_ID | ε'
});
const rtl2 = isLL1(gTl2LL1);
ok(rtl2.ok && same(gTl2Raw, gTl2LL1, 10), 'tl2 Stmt sau biến đổi là LL(1) và giữ nguyên ngôn ngữ (≤ 10)');
ok(setEq(rtl2.FOLLOW.Chain2, ['SB_SEMI']) &&
   setEq(rtl2.FOLLOW.Step2, ['SB_ARROW', 'SB_SEMI']) &&
   setEq(rtl2.FOLLOW.OptArg, ['SB_RPAR']),
  'tl2 FOLLOW(Chain2), FOLLOW(Step2), FOLLOW(OptArg) chính xác');

// =========================================================================
// 4. Bộ mô phỏng thực thi đệ quy xuống (lookAhead, eat, missingToken, error)
// =========================================================================
class ParseError extends Error {
  constructor(kind, code, at) {
    super(`${kind}:${code}@${at}`);
    this.kind = kind; // 'MISSING' | 'ERR'
    this.code = code;
    this.at = at;
  }
}

function makeRunner(tokens) {
  let idx = 0;
  let lookAhead = tokens[0] || { type: 'TK_EOF', lex: '$' };
  const log = [];
  let consumed = 0;
  function scan() {
    idx++;
    lookAhead = tokens[idx] || { type: 'TK_EOF', lex: '$' };
  }
  function eat(expected) {
    if (lookAhead.type === expected) {
      log.push(`eat(${expected}:${lookAhead.lex})`);
      consumed++;
      scan();
    } else {
      throw new ParseError('MISSING', expected, `${lookAhead.type}(${lookAhead.lex})`);
    }
  }
  function err(code) {
    throw new ParseError('ERR', code, `${lookAhead.type}(${lookAhead.lex})`);
  }
  return {
    get la() { return lookAhead; },
    get consumed() { return consumed; },
    log, scan, eat, err
  };
}

function runExpectError(fn) {
  try { fn(); return null; }
  catch (e) { if (e instanceof ParseError) return e; throw e; }
}

// Bộ phân tích KPL chuẩn (kèm tùy chọn mô phỏng lỗi trong câu hỏi)
function parseKPL(tokens, opts = {}) {
  const r = makeRunner(tokens);
  const FOL_EXPR3 = new Set(['KW_TO', 'KW_DO', 'SB_RPAR', 'SB_COMMA', 'SB_EQ', 'SB_NEQ', 'SB_LE', 'SB_LT', 'SB_GE', 'SB_GT', 'SB_RSEL', 'SB_SEMICOLON', 'KW_END', 'KW_ELSE', 'KW_THEN']);
  const FOL_TERM2 = new Set([...FOL_EXPR3, 'SB_PLUS', 'SB_MINUS']);
  const FOL_ARGS = new Set([...FOL_TERM2, 'SB_TIMES', 'SB_SLASH']);

  function compileProgram() {
    r.eat('KW_PROGRAM'); r.eat('TK_IDENT'); r.eat('SB_SEMICOLON');
    compileBlock(); r.eat('SB_PERIOD');
  }
  function compileBlock() {
    if (opts.bugBlockElse) {
      // Giả lập bản sửa dấu } nhưng giữ nguyên else if / else (q27.2)
      if (r.la.type === 'KW_CONST') {
        r.eat('KW_CONST');
        while (r.la.type === 'TK_IDENT') { r.eat('TK_IDENT'); r.eat('SB_EQ'); compileConstant(); r.eat('SB_SEMICOLON'); }
      } else if (r.la.type === 'KW_TYPE') {
        r.eat('KW_TYPE');
        while (r.la.type === 'TK_IDENT') { r.eat('TK_IDENT'); r.eat('SB_EQ'); compileType(); r.eat('SB_SEMICOLON'); }
      } else if (r.la.type === 'KW_VAR') {
        r.eat('KW_VAR');
        while (r.la.type === 'TK_IDENT') { r.eat('TK_IDENT'); r.eat('SB_COLON'); compileType(); r.eat('SB_SEMICOLON'); }
      } else {
        r.eat('KW_BEGIN'); compileStatements(); r.eat('KW_END');
      }
      return;
    }
    if (r.la.type === 'KW_CONST') {
      r.eat('KW_CONST');
      if (!opts.bugBlockZeroDecl) compileConstDecl();
      while (r.la.type === 'TK_IDENT') compileConstDecl();
    }
    compileBlock2();
  }
  function compileBlock2() {
    if (r.la.type === 'KW_TYPE') { r.eat('KW_TYPE'); compileTypeDecl(); while (r.la.type === 'TK_IDENT') compileTypeDecl(); }
    compileBlock3();
  }
  function compileBlock3() {
    if (r.la.type === 'KW_VAR') { r.eat('KW_VAR'); compileVarDecl(); while (r.la.type === 'TK_IDENT') compileVarDecl(); }
    compileBlock4();
  }
  function compileBlock4() {
    while (r.la.type === 'KW_FUNCTION' || r.la.type === 'KW_PROCEDURE') r.err('NOT_TESTED');
    compileBlock5();
  }
  function compileBlock5() { r.eat('KW_BEGIN'); compileStatements(); r.eat('KW_END'); }
  function compileConstDecl() { r.eat('TK_IDENT'); r.eat('SB_EQ'); compileConstant(); r.eat('SB_SEMICOLON'); }
  function compileTypeDecl() { r.eat('TK_IDENT'); r.eat('SB_EQ'); compileType(); r.eat('SB_SEMICOLON'); }
  function compileVarDecl() { r.eat('TK_IDENT'); r.eat('SB_COLON'); compileType(); r.eat('SB_SEMICOLON'); }
  function compileConstant() { r.eat('TK_NUMBER'); }
  function compileType() { compileBasicType(); }
  function compileBasicType() {
    if (opts.extraScanBasicType) r.scan();
    if (r.la.type === 'KW_INTEGER') r.eat('KW_INTEGER');
    else if (r.la.type === 'KW_CHAR') r.eat('KW_CHAR');
    else r.err('ERR_INVALIDBASICTYPE');
  }
  function compileStatements() {
    compileStatement();
    while (r.la.type === 'SB_SEMICOLON') { r.eat('SB_SEMICOLON'); compileStatement(); }
  }
  function compileStatement() {
    switch (r.la.type) {
      case 'TK_IDENT': compileAssignSt(); break;
      case 'KW_BEGIN': r.eat('KW_BEGIN'); compileStatements(); r.eat('KW_END'); break;
      case 'KW_IF': compileIfSt(); break;
      case 'SB_SEMICOLON':
      case 'KW_END':
        break;
      case 'KW_ELSE':
        if (opts.noElseFollow) r.err('ERR_INVALIDSTATEMENT');
        break;
      default: r.err('ERR_INVALIDSTATEMENT');
    }
  }
  function compileAssignSt() {
    r.eat('TK_IDENT');
    if (r.la.type === 'SB_LSEL') compileIndexes();
    r.eat('SB_ASSIGN');
    compileExpression();
  }
  function compileIfSt() {
    r.eat('KW_IF'); compileCondition(); r.eat('KW_THEN'); compileStatement();
    if (r.la.type === 'KW_ELSE') { r.eat('KW_ELSE'); compileStatement(); }
  }
  function compileCondition() {
    compileExpression();
    if (['SB_EQ', 'SB_NEQ', 'SB_LE', 'SB_LT', 'SB_GE', 'SB_GT'].includes(r.la.type)) {
      r.eat(r.la.type); compileExpression();
    } else r.err('ERR_INVALIDCOMPARATOR');
  }
  function compileExpression() {
    if (r.la.type === 'SB_PLUS' || r.la.type === 'SB_MINUS') r.eat(r.la.type);
    compileTerm(); compileExpression3();
  }
  function compileExpression3() {
    if (opts.whileExpr3) {
      while (r.la.type === 'SB_PLUS' || r.la.type === 'SB_MINUS') {
        r.eat(r.la.type); compileTerm();
      }
      return;
    }
    if (r.la.type === 'SB_PLUS' || r.la.type === 'SB_MINUS') {
      r.eat(r.la.type); compileTerm(); compileExpression3();
    } else if (!FOL_EXPR3.has(r.la.type)) r.err('ERR_INVALIDEXPRESSION');
  }
  function compileTerm() {
    r.log.push(`enter:compileTerm@${r.la.lex}`);
    compileFactor();
    if (opts.whileTerm) {
      while (r.la.type === 'SB_TIMES' || r.la.type === 'SB_SLASH') {
        r.eat(r.la.type); compileFactor();
      }
    } else compileTerm2();
  }
  function compileTerm2() {
    r.log.push(`enter:compileTerm2@${r.la.lex}`);
    if (r.la.type === 'SB_TIMES' || r.la.type === 'SB_SLASH') {
      r.eat(r.la.type); compileFactor(); compileTerm2();
    } else if (FOL_TERM2.has(r.la.type)) {
      r.log.push(`follow:compileTerm2@${r.la.type}`);
    } else r.err('ERR_INVALIDTERM');
  }
  function compileFactor() {
    r.log.push(`enter:compileFactor@${r.la.lex}`);
    switch (r.la.type) {
      case 'TK_NUMBER': r.eat('TK_NUMBER'); break;
      case 'TK_CHAR': r.eat('TK_CHAR'); break;
      case 'TK_IDENT':
        r.eat('TK_IDENT');
        if (r.la.type === 'SB_LSEL') compileIndexes();
        else if (r.la.type === 'SB_LPAR') {
          r.eat('SB_LPAR'); compileExpression(); r.eat('SB_RPAR');
        }
        break;
      case 'SB_LPAR': r.eat('SB_LPAR'); compileExpression(); r.eat('SB_RPAR'); break;
      default: r.err('ERR_INVALIDFACTOR');
    }
  }
  function compileIndexes() {
    while (r.la.type === 'SB_LSEL') { r.eat('SB_LSEL'); compileExpression(); r.eat('SB_RSEL'); }
  }
  return { r, compileProgram, compileVarDecl, compileStatement, compileStatements, compileTerm };
}

const tok = (type, lex = type) => ({ type, lex });

console.log('\n3) Mô phỏng thực thi bộ phân tích đệ quy xuống:');

// q08
const e08 = runExpectError(() => parseKPL([
  tok('KW_PROGRAM', 'PROGRAM'), tok('TK_IDENT', 'Demo'), tok('KW_BEGIN', 'BEGIN'), tok('KW_END', 'END'), tok('SB_PERIOD', '.')
]).compileProgram());
ok(e08 && e08.kind === 'MISSING' && e08.code === 'SB_SEMICOLON' && e08.at.startsWith('KW_BEGIN'),
  'q08 PROGRAM Demo BEGIN END. -> missingToken(SB_SEMICOLON) tại KW_BEGIN');

// q21
const p21 = parseKPL([tok('TK_IDENT', 'a'), tok('SB_TIMES', '*'), tok('TK_NUMBER', '5'), tok('SB_SEMICOLON', ';')]);
p21.compileTerm();
const expLog21 = [
  'enter:compileTerm@a', 'enter:compileFactor@a', 'eat(TK_IDENT:a)',
  'enter:compileTerm2@*', 'eat(SB_TIMES:*)', 'enter:compileFactor@5', 'eat(TK_NUMBER:5)',
  'enter:compileTerm2@;', 'follow:compileTerm2@SB_SEMICOLON'
];
ok(JSON.stringify(p21.r.log) === JSON.stringify(expLog21) && p21.r.la.type === 'SB_SEMICOLON',
  'q21 Lần vết compileTerm trên "a * 5 ;" khớp 8 bước và lookAhead = ;');

// q22
const e22a = runExpectError(() => parseKPL([
  tok('TK_IDENT', 'x'), tok('SB_ASSIGN', ':='), tok('SB_LPAR', '('), tok('TK_IDENT', 'a'), tok('SB_PLUS', '+'), tok('TK_NUMBER', '1'), tok('SB_SEMICOLON', ';')
]).compileStatement());
ok(e22a && e22a.kind === 'MISSING' && e22a.code === 'SB_RPAR', 'q22.0 "x := (a + 1 ;" -> MISS_RPAR');

const e22b = runExpectError(() => parseKPL([
  tok('TK_IDENT', 'x'), tok('SB_ASSIGN', ':='), tok('SB_TIMES', '*'), tok('TK_IDENT', 'a'), tok('SB_SEMICOLON', ';')
]).compileStatement());
ok(e22b && e22b.kind === 'ERR' && e22b.code === 'ERR_INVALIDFACTOR', 'q22.1 "x := * a;" -> INV_FACTOR');

const e22c = runExpectError(() => parseKPL([
  tok('KW_IF', 'IF'), tok('TK_IDENT', 'a'), tok('SB_PLUS', '+'), tok('TK_NUMBER', '1'), tok('KW_THEN', 'THEN'), tok('TK_IDENT', 'x'), tok('SB_ASSIGN', ':='), tok('TK_NUMBER', '2'), tok('SB_SEMICOLON', ';')
]).compileStatement());
ok(e22c && e22c.kind === 'ERR' && e22c.code === 'ERR_INVALIDCOMPARATOR', 'q22.2 "IF a + 1 THEN x := 2;" -> INV_COMP');

const e22d = runExpectError(() => parseKPL([
  tok('KW_BEGIN', 'BEGIN'), tok('SB_PLUS', '+'), tok('TK_IDENT', 'x'), tok('SB_ASSIGN', ':='), tok('TK_NUMBER', '1'), tok('KW_END', 'END'), tok('SB_PERIOD', '.')
]).compileStatement());
ok(e22d && e22d.kind === 'ERR' && e22d.code === 'ERR_INVALIDSTATEMENT', 'q22.3 "BEGIN + x := 1 END." -> INV_STMT');

// q24
const r24sim = makeRunner([tok('KW_DO', 'DO'), tok('SB_COMMA', ','), tok('TK_NUMBER', '7'), tok('KW_END', 'END')]);
let consumedInA = 0, laAfterA = null;
(function simS() {
  r24sim.eat('KW_DO');
  const before = r24sim.consumed;
  (function simA() {
    if (r24sim.la.type === 'TK_ID') { r24sim.eat('TK_ID'); simA(); }
    else if (r24sim.la.type === 'SB_COMMA' || r24sim.la.type === 'KW_END') { /* break */ }
    else r24sim.err('ERR');
  })();
  consumedInA = r24sim.consumed - before;
  laAfterA = r24sim.la.type;
  if (r24sim.la.type === 'SB_COMMA') { r24sim.eat('SB_COMMA'); r24sim.eat('TK_NUMBER'); }
  r24sim.eat('KW_END');
})();
ok(consumedInA === 0 && laAfterA === 'SB_COMMA', 'q24 DO , 7 END -> compileA tiêu thụ 0 token, lookAhead = SB_COMMA');

// q25
const e25 = runExpectError(() => parseKPL([
  tok('TK_IDENT', 'x'), tok('SB_COLON', ':'), tok('KW_INTEGER', 'INTEGER'), tok('SB_SEMICOLON', ';')
], { extraScanBasicType: true }).compileVarDecl());
ok(e25 && e25.kind === 'ERR' && e25.code === 'ERR_INVALIDBASICTYPE' && e25.at.startsWith('SB_SEMICOLON'),
  'q25 Thêm scan() đầu compileBasicType -> ERR_INVALIDBASICTYPE tại ;');

// q26
const xEqAB = [tok('TK_IDENT', 'x'), tok('SB_ASSIGN', ':='), tok('TK_IDENT', 'a'), tok('TK_IDENT', 'b'), tok('SB_SEMICOLON', ';')];
const e26bnf = runExpectError(() => parseKPL(xEqAB).compileStatements());
const e26while = runExpectError(() => parseKPL(xEqAB, { whileTerm: true }).compileStatements());
// Mô phỏng compileStatements2 chính xác của 2_Parser dòng 921-934
function runStatements2Parser(toks) {
  const rr = parseKPL(toks, { whileTerm: true, whileExpr3: true });
  rr.compileStatements();
  if (rr.r.la.type !== 'KW_END' && rr.r.la.type !== 'SB_SEMICOLON') rr.r.eat('SB_SEMICOLON');
}
const e26bothExact = runExpectError(() => runStatements2Parser(xEqAB));
ok(e26bnf.code === 'ERR_INVALIDTERM' && e26while.code === 'ERR_INVALIDEXPRESSION' &&
   e26bothExact.kind === 'MISSING' && e26bothExact.code === 'SB_SEMICOLON' && e26bothExact.at.startsWith('TK_IDENT'),
  'q26 Dịch chuyển lỗi trên "x := a b ;": ERR_INVALIDTERM -> ERR_INVALIDEXPRESSION -> Missing \';\'');

// q27 (bổ sung kiểm tra bugBlockZeroDecl chấp nhận nhầm CONST rỗng)
const p27zero = parseKPL([
  tok('KW_PROGRAM', 'PROGRAM'), tok('TK_IDENT', 'P'), tok('SB_SEMICOLON', ';'),
  tok('KW_CONST', 'CONST'), tok('KW_BEGIN', 'BEGIN'), tok('KW_END', 'END'), tok('SB_PERIOD', '.')
], { bugBlockZeroDecl: true });
p27zero.compileProgram();
ok(p27zero.r.la.type === 'TK_EOF', 'q27.1 Lỗi while(TK_IDENT) chấp nhận nhầm CONST rỗng');
const e27zeroFixed = runExpectError(() => parseKPL([
  tok('KW_PROGRAM', 'PROGRAM'), tok('TK_IDENT', 'P'), tok('SB_SEMICOLON', ';'),
  tok('KW_CONST', 'CONST'), tok('KW_BEGIN', 'BEGIN'), tok('KW_END', 'END'), tok('SB_PERIOD', '.')
]).compileProgram());
ok(e27zeroFixed && e27zeroFixed.kind === 'MISSING' && e27zeroFixed.code === 'TK_IDENT',
  'q27.3 Bản sửa (gọi compileConstDecl() trước while) chặn đúng CONST rỗng');

// q27
const e27 = runExpectError(() => parseKPL([
  tok('KW_PROGRAM', 'PROGRAM'), tok('TK_IDENT', 'P'), tok('SB_SEMICOLON', ';'),
  tok('KW_CONST', 'CONST'), tok('TK_IDENT', 'c'), tok('SB_EQ', '='), tok('TK_NUMBER', '1'), tok('SB_SEMICOLON', ';'),
  tok('KW_BEGIN', 'BEGIN'), tok('KW_END', 'END'), tok('SB_PERIOD', '.')
], { bugBlockElse: true }).compileProgram());
ok(e27 && e27.kind === 'MISSING' && e27.code === 'SB_PERIOD' && e27.at.startsWith('KW_BEGIN'),
  'q27.2 Giữ else trong compileBlock -> Missing \'.\' tại KW_BEGIN');

// q28
const p28toks = [
  tok('KW_IF', 'IF'), tok('TK_IDENT', 'c1'), tok('SB_EQ', '='), tok('TK_NUMBER', '1'), tok('KW_THEN', 'THEN'),
  tok('KW_IF', 'IF'), tok('TK_IDENT', 'c2'), tok('SB_EQ', '='), tok('TK_NUMBER', '2'), tok('KW_THEN', 'THEN'),
  tok('KW_ELSE', 'ELSE'), tok('TK_IDENT', 'x'), tok('SB_ASSIGN', ':='), tok('TK_NUMBER', '1'), tok('SB_SEMICOLON', ';')
];
const p28 = parseKPL(p28toks);
p28.compileStatement();
ok(p28.r.la.type === 'SB_SEMICOLON', 'q28 Dangling-else với nhánh THEN rỗng hợp lệ với compileStatement chuẩn');
const e28noElse = runExpectError(() => parseKPL([
  tok('KW_IF', 'IF'), tok('TK_IDENT', 'c1'), tok('SB_EQ', '='), tok('TK_NUMBER', '1'), tok('KW_THEN', 'THEN'),
  tok('KW_ELSE', 'ELSE'), tok('TK_IDENT', 'x'), tok('SB_ASSIGN', ':='), tok('TK_NUMBER', '1')
], { noElseFollow: true }).compileStatement());
ok(e28noElse && e28noElse.code === 'ERR_INVALIDSTATEMENT', 'q28.3 Xóa case KW_ELSE -> lỗi ERR_INVALIDSTATEMENT');

// q29
function runQ29(tokens, bug = '') {
  const r = makeRunner(tokens);
  function compileList() { r.eat('TK_LBRACK'); compileItems(); r.eat('TK_RBRACK'); }
  function compileItems() {
    if (r.la.type === 'TK_NUM' || r.la.type === 'TK_ID') { compileElem(); compileMore(); }
    else if (r.la.type === 'TK_RBRACK') {
      if (bug === 'noBreak5') r.err('ERR_INVALIDLIST');
    } else r.err('ERR_INVALIDLIST');
  }
  function compileMore() {
    if (r.la.type === 'TK_COMMA') {
      r.eat('TK_COMMA'); compileElem();
      if (bug !== 'noRec2') compileMore();
    } else if (r.la.type === 'TK_RBRACK') {
      if (bug === 'eat3') r.eat('TK_RBRACK');
    } else r.err('ERR_INVALIDLIST');
  }
  function compileElem() {
    if (r.la.type === 'TK_NUM') r.eat('TK_NUM');
    else if (r.la.type === 'TK_ID') {
      r.eat('TK_ID');
      if (r.la.type === 'TK_COLON') { r.eat('TK_COLON'); r.eat('TK_NUM'); }
    } else r.err('ERR_INVALIDLIST');
  }
  compileList();
  return r;
}
const tEmpty = [tok('TK_LBRACK', '['), tok('TK_RBRACK', ']')];
const tOne = [tok('TK_LBRACK', '['), tok('TK_NUM', '1'), tok('TK_RBRACK', ']')];
const tThree = [tok('TK_LBRACK', '['), tok('TK_NUM', '1'), tok('TK_COMMA', ','), tok('TK_NUM', '2'), tok('TK_COMMA', ','), tok('TK_NUM', '3'), tok('TK_RBRACK', ']')];
ok(runQ29(tEmpty).la.type === 'TK_EOF' && runQ29(tThree).la.type === 'TK_EOF', 'q29 Bản sửa chuẩn nhận [] và [1, 2, 3]');
ok(runExpectError(() => runQ29(tThree, 'noRec2')).code === 'TK_RBRACK', 'q29 Lỗi (2) thiếu compileMore() làm hỏng [1, 2, 3]');
ok(runExpectError(() => runQ29(tOne, 'eat3')).code === 'TK_RBRACK', 'q29 Lỗi (3) eat(]) ở FOLLOW làm hỏng [1]');
ok(runExpectError(() => runQ29(tEmpty, 'noBreak5')).code === 'ERR_INVALIDLIST', 'q29 Lỗi (5) thiếu break ở compileItems làm hỏng []');

// q30
const e30 = runExpectError(() => {
  const r = makeRunner([
    tok('KW_SELECT', 'SELECT'), tok('TK_ID', 'a'), tok('KW_AS', 'AS'), tok('SB_COMMA', ','), tok('TK_ID', 'b'), tok('KW_FROM', 'FROM'), tok('TK_ID', 't')
  ]);
  function compileField() { r.eat('TK_ID'); if (r.la.type === 'KW_AS') { r.eat('KW_AS'); r.eat('TK_ID'); } }
  function compileFields2() { if (r.la.type === 'SB_COMMA') { r.eat('SB_COMMA'); compileField(); compileFields2(); } else if (r.la.type !== 'KW_FROM') r.err('ERR_INVALIDQUERY'); }
  r.eat('KW_SELECT');
  if (r.la.type === 'SB_STAR') r.eat('SB_STAR'); else { compileField(); compileFields2(); }
  r.eat('KW_FROM'); r.eat('TK_ID');
});
ok(e30 && e30.kind === 'MISSING' && e30.code === 'TK_ID' && e30.at.startsWith('SB_COMMA'),
  'q30.4 "SELECT a AS , b FROM t" -> missingToken(TK_ID) tại dấu ,');

// tl3
const pTl3Ok = parseKPL([
  tok('KW_IF', 'IF'), tok('TK_IDENT', 'a'), tok('SB_EQ', '='), tok('TK_NUMBER', '1'), tok('KW_THEN', 'THEN'),
  tok('TK_IDENT', 'x'), tok('SB_ASSIGN', ':='), tok('TK_IDENT', 'b'), tok('SB_TIMES', '*'), tok('TK_NUMBER', '2'), tok('SB_SEMICOLON', ';')
]);
pTl3Ok.compileStatement();
ok(pTl3Ok.r.la.type === 'SB_SEMICOLON', 'tl3 "IF a = 1 THEN x := b * 2;" thoát với lookAhead = ;');

const eTl3i = runExpectError(() => parseKPL([
  tok('KW_IF', 'IF'), tok('TK_IDENT', 'a'), tok('SB_EQ', '='), tok('KW_THEN', 'THEN'),
  tok('TK_IDENT', 'x'), tok('SB_ASSIGN', ':='), tok('TK_NUMBER', '1'), tok('SB_SEMICOLON', ';')
]).compileStatement());
ok(eTl3i && eTl3i.code === 'ERR_INVALIDFACTOR' && eTl3i.at.startsWith('KW_THEN'),
  'tl3 (i) "IF a = THEN x := 1;" -> ERR_INVALIDFACTOR tại KW_THEN');

const eTl3ii = runExpectError(() => parseKPL([
  tok('KW_IF', 'IF'), tok('TK_IDENT', 'a'), tok('SB_EQ', '='), tok('TK_NUMBER', '1'),
  tok('TK_IDENT', 'x'), tok('SB_ASSIGN', ':='), tok('TK_NUMBER', '1'), tok('SB_SEMICOLON', ';')
]).compileStatement());
ok(eTl3ii && eTl3ii.code === 'ERR_INVALIDTERM' && eTl3ii.at.startsWith('TK_IDENT'),
  'tl3 (ii) "IF a = 1 x := 1;" -> ERR_INVALIDTERM tại TK_IDENT(x) theo bản BNF');

// tl4: mô phỏng compileModuleDef (bản sửa chuẩn vs bản lỗi sinh viên)
function runModuleDef(tokens, fixed = true) {
  const r = makeRunner(tokens);
  const compileIdList = () => {
    r.eat('TK_ID');
    while (r.la.type === 'SB_COMMA') { r.eat('SB_COMMA'); r.eat('TK_ID'); }
  };
  r.eat('KW_MODULE'); r.eat('TK_ID'); r.eat('SB_SEMI');
  if (fixed) {
    if (r.la.type === 'KW_USE') { r.eat('KW_USE'); compileIdList(); r.eat('SB_SEMI'); }
    if (r.la.type === 'KW_EXPORT') { r.eat('KW_EXPORT'); compileIdList(); r.eat('SB_SEMI'); }
  } else {
    if (r.la.type === 'KW_USE') {
      r.eat('KW_USE');
      while (r.la.type === 'TK_ID') { r.eat('TK_ID'); if (r.la.type === 'SB_COMMA') r.eat('SB_COMMA'); }
      r.eat('SB_SEMI');
    } else if (r.la.type === 'KW_EXPORT') {
      r.eat('KW_EXPORT');
      while (r.la.type === 'TK_ID') { r.eat('TK_ID'); if (r.la.type === 'SB_COMMA') r.eat('SB_COMMA'); }
      r.eat('SB_SEMI');
    }
  }
  while (r.la.type === 'KW_DEF') { r.eat('KW_DEF'); r.eat('TK_ID'); r.eat('SB_EQ'); r.eat('TK_NUM'); r.eat('SB_SEMI'); }
  r.eat('KW_BODY'); r.eat('TK_ID'); // stmt rút gọn
  while (r.la.type === 'SB_SEMI') { r.eat('SB_SEMI'); r.eat('TK_ID'); }
  r.eat('KW_END'); r.eat('SB_DOT');
  return r;
}
const tl4ValidBoth = [
  tok('KW_MODULE'), tok('TK_ID', 'M'), tok('SB_SEMI'),
  tok('KW_USE'), tok('TK_ID', 'a'), tok('SB_SEMI'),
  tok('KW_EXPORT'), tok('TK_ID', 'b'), tok('SB_SEMI'),
  tok('KW_BODY'), tok('TK_ID', 'x'), tok('KW_END'), tok('SB_DOT')
];
const tl4BadEmptyUse = [
  tok('KW_MODULE'), tok('TK_ID', 'M'), tok('SB_SEMI'),
  tok('KW_USE'), tok('SB_SEMI'),
  tok('KW_BODY'), tok('TK_ID', 'x'), tok('KW_END'), tok('SB_DOT')
];
const tl4BadTrailingComma = [
  tok('KW_MODULE'), tok('TK_ID', 'M'), tok('SB_SEMI'),
  tok('KW_USE'), tok('TK_ID', 'a'), tok('SB_COMMA'), tok('SB_SEMI'),
  tok('KW_BODY'), tok('TK_ID', 'x'), tok('KW_END'), tok('SB_DOT')
];
ok(runModuleDef(tl4ValidBoth, true).la.type === 'TK_EOF', 'tl4 Bản sửa chuẩn nhận MODULE có cả USE và EXPORT');
ok(runExpectError(() => runModuleDef(tl4ValidBoth, false)).code === 'KW_BODY', 'tl4 Bản lỗi else if từ chối MODULE có cả USE và EXPORT');
ok(runModuleDef(tl4BadEmptyUse, false).la.type === 'TK_EOF' && runExpectError(() => runModuleDef(tl4BadEmptyUse, true)).code === 'TK_ID',
  'tl4 Bản sửa chặn được USE rỗng (bản lỗi không chặn)');
ok(runModuleDef(tl4BadTrailingComma, false).la.type === 'TK_EOF' && runExpectError(() => runModuleDef(tl4BadTrailingComma, true)).code === 'TK_ID',
  'tl4 Bản sửa chặn được USE a, ; (bản lỗi không chặn)');

// =========================================================================
// 5. Kiểm tra cấu trúc và markdown của web/data/ch09.js
// =========================================================================
console.log('\n4) Kiểm tra cấu trúc file web/data/ch09.js:');
const root = path.join(__dirname, '..');
const sandbox = { window: {} };
sandbox.window = sandbox;
vm.runInNewContext(fs.readFileSync(path.join(root, 'data/_registry.js'), 'utf8'), sandbox);
vm.runInNewContext(fs.readFileSync(path.join(root, 'data/ch09.js'), 'utf8'), sandbox);
const ch9 = sandbox.DATA.chapters[9];
ok(Boolean(ch9), 'Nạp được chương 9 từ ch09.js');
ok(ch9.notes.length === 6, `Đủ 6 thẻ kiến thức (hiện có ${ch9.notes.length})`);
const regular = ch9.questions.filter(q => !q.essay);
const essays = ch9.questions.filter(q => q.essay);
ok(regular.length === 30 && essays.length === 4, `Đủ 30 câu trắc nghiệm + 4 tự luận (${regular.length} + ${essays.length})`);

// Kiểm tra không có ** bị sót (vd chứa dấu * bên trong **...**) theo đúng thứ tự xử lý của util.js
const badBold = [];
(function walk(v, p) {
  if (typeof v === 'string') {
    const parts = v.split(/```/);
    for (let i = 0; i < parts.length; i += 2) {
      const rendered = parts[i]
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
      if (rendered.includes('**')) badBold.push(`${p}: ${rendered.slice(0, 80)}`);
    }
  } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${p}[${i}]`));
  else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, `${p}.${k}`));
})(ch9, 'ch09');
ok(badBold.length === 0, 'Không có **đậm** lỗi hoặc chứa dấu * ở ngoài code' + (badBold.length ? ': ' + badBold.join('; ') : ''));

// Kiểm tra độ dài code cloze <= 25 dòng
const longCloze = ch9.questions
  .filter(q => q.type === 'cloze')
  .filter(q => q.code.split('\n').length > 25)
  .map(q => `${q.id}(${q.code.split('\n').length})`);
ok(longCloze.length === 0, 'Mọi câu cloze đều có code ≤ 25 dòng' + (longCloze.length ? ': ' + longCloze.join(', ') : ''));

if (fails.length) {
  console.error('\nTHẤT BẠI (' + fails.length + '):\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log('\nOK – tất cả kiểm chứng Bài 9 đều đạt.');
