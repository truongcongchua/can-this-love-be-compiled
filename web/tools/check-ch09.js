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
ok(regular.length === 64 && essays.length === 6, `Đủ 64 câu trắc nghiệm + 6 tự luận (${regular.length} + ${essays.length})`);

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
// Nhãn hàng, cột của bảng đã qua markdown (từ 8db7d42): dấu ` phải đóng đủ cặp
ok(ch9.questions.slice(30).filter(q => q.rows).every(q => [...q.rows, ...q.cols].every(s => s.split('`').length % 2)), 'q31+ Nhãn bảng đóng đủ cặp dấu `');
ok(badBold.length === 0, 'Không có **đậm** lỗi hoặc chứa dấu * ở ngoài code' + (badBold.length ? ': ' + badBold.join('; ') : ''));

// Kiểm tra độ dài code cloze <= 25 dòng
const longCloze = ch9.questions
  .filter(q => q.type === 'cloze')
  .filter(q => q.code.split('\n').length > 25)
  .map(q => `${q.id}(${q.code.split('\n').length})`);
ok(longCloze.length === 0, 'Mọi câu cloze đều có code ≤ 25 dòng' + (longCloze.length ? ': ' + longCloze.join(', ') : ''));

// =========================================================================
// 6. Đề nâng cao q31–q39, tl5, tl6 (design/ch09-nang-cao.md)
//    Chạy đúng văn bản code C trong đề (dịch cơ học sang JS), so tập xâu được nhận với văn phạm,
//    kiểm cả phương án nhiễu rồi đối chiếu code và đáp án với web/data/ch09.js.
// =========================================================================
{
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m+' = '+JSON.stringify(a)+(JSON.stringify(a)===JSON.stringify(b)?'':' (mong '+JSON.stringify(b)+')'));
class Stop extends Error{}
const allC=[];
function toJS(c){return c.replace(/\/\/.*$/gm,'').replace(/\b(?:void|int) (\w+)\(([^)]*)\) \{/g,(_,n,p)=>`function ${n}(${p.replace(/\b(int|void)\b/g,'').trim()}) { enter('${n}'); try {`)
 .replace(/^\}/gm,'} finally { leave(); } }').replace(/lookAhead->tokenType/g,'la()').replace(/\bint (\w+)/g,'let $1').replace(/(\w+) \/ (\w+(?:\((?:[^()]|\([^()]*\))*\))?)/g,'idiv($1, $2)');}
// mode: exit = báo lỗi thì dừng (2_Parser); 'A' = eat sai thì không đọc tiếp; 'B' = eat sai thì scan()
function run(code,start,toks,{mode='exit',map=x=>x,limit=5000}={}){
 let i=0,steps=0,depth=0,maxd=0;const errs=[],eats=[],stack=[];const T=[...toks,'EOF'];
 const la=()=>T[Math.min(i,T.length-1)];
 const rep=(k,a)=>{errs.push(`${k}(${a})@${i}:${la()}:${stack[stack.length-1]}`);if(mode==='exit')throw new Stop();};
 const env={la,idiv:(a,b)=>Math.trunc(a/b),enter:n=>{if(++steps>limit)throw new Error('LOOP');stack.push(n);depth=stack.length;maxd=Math.max(maxd,depth)},leave:()=>{stack.pop()},
  scan:()=>{i++},eat:t=>{if(++steps>limit)throw new Error('LOOP');if(la()===t){eats.push([t,stack.length,stack[stack.length-1]]);i++}else{rep('missing',t);if(mode==='B')i++}},
  error:e=>rep('error',e),skipTo:(...s)=>{while(!s.includes(la())&&la()!=='EOF')i++},value:()=>+vals[Math.min(i,T.length-1)]||0,
  ipow:(a,b)=>a**b};
 const vals=(toks.vals||T);
 const consts=[...new Set(code.match(/\b(?:TK|KW|SB|ERR)_\w+/g)||[])];
 consts.forEach(k=>env[k]=k);
 let res,loop=false;
 try{res=new Function(...Object.keys(env),toJS(code)+`\nreturn ${start}();`)(...Object.values(env));}
 catch(e){if(e.message==='LOOP')loop=true;else if(!(e instanceof Stop))throw e;}
 return {ok:!errs.length&&!loop&&i===toks.length,errs,maxd,res,loop,eats,pos:i};
}
const tk=(s,m)=>{const w=s.split(/\s+/).filter(Boolean);const r=w.map(x=>m[x]||(/^\d+$/.test(x)?'TK_NUM':/^".*"$/.test(x)?'TK_STR':'TK_ID'));r.vals=[...w,'EOF'];return r};
// mọi xâu ≤ n được code nhận: mở rộng tiền tố khi lỗi (nếu có) chỉ xảy ra ở cuối
function langCode(code,start,alpha,n){const out=new Set();let lv=[[]];for(let k=0;k<=n;k++){const nx=[];for(const p of lv){const r=run(code,start,p);if(r.ok)out.add(p.join(' '));if(r.loop)continue;
 if(r.ok||(r.errs.length&&r.pos===p.length))for(const a of alpha)nx.push([...p,a]);}lv=nx;}return out;}
function G(start,spec){const rules={};for(const[l,r]of Object.entries(spec))rules[l]=r.split('|').map(s=>s.trim()==='ε'?[]:s.trim().split(/\s+/));return{start,rules}}
const isN=(g,s)=>s in g.rules;
function minLen(g){const m={};for(const k in g.rules)m[k]=Infinity;for(let c=true;c;){c=false;for(const k in g.rules)for(const r of g.rules[k]){const v=r.reduce((a,s)=>a+(isN(g,s)?m[s]:1),0);if(v<m[k]){m[k]=v;c=true}}}return m}
function lang(g,n){const ml=minLen(g),out=new Set(),seen=new Set(),st=[[g.start]];while(st.length){const f=st.pop(),key=f.join(' ');if(seen.has(key))continue;seen.add(key);if(f.reduce((a,s)=>a+(isN(g,s)?ml[s]:1),0)>n)continue;const i=f.findIndex(s=>isN(g,s));if(i<0){out.add(key);continue}for(const r of g.rules[f[i]])st.push([...f.slice(0,i),...r,...f.slice(i+1)]);}return out}
function FF(g){const F={},W={};for(const A in g.rules){F[A]=new Set;W[A]=new Set}W[g.start].add('$');const fs_=q=>{const o=new Set;for(const X of q){if(!isN(g,X)){o.add(X);return o}for(const t of F[X])if(t!=='ε')o.add(t);if(!F[X].has('ε'))return o}o.add('ε');return o};
 for(let c=true;c;){c=false;const add=(S,t)=>{if(!S.has(t)){S.add(t);c=true}};for(const A in g.rules)for(const r of g.rules[A]){for(const t of fs_(r))add(F[A],t);r.forEach((B,i)=>{if(isN(g,B)){const f=fs_(r.slice(i+1));for(const t of f)if(t!=='ε')add(W[B],t);if(f.has('ε'))for(const t of W[A])add(W[B],t)}})}}
 const conf=[];for(const A in g.rules){const ps=g.rules[A].map(r=>{const f=fs_(r),o=new Set([...f].filter(t=>t!=='ε'));if(f.has('ε'))for(const t of W[A])o.add(t);return o});ps.forEach((p,i)=>ps.slice(i+1).forEach(q=>{for(const t of p)if(q.has(t))conf.push(A+':'+t)}))}return{F,W,conf}}
function trees(g,s){const memo={};const N=(A,i,j)=>{const k=A+i+'_'+j;if(k in memo)return memo[k];memo[k]=0;let t=0;for(const r of g.rules[A])t+=S(r,0,i,j);return memo[k]=t};const S=(r,p,i,j)=>{if(p===r.length)return i===j?1:0;if(!isN(g,r[p]))return s[i]===r[p]&&i<j?S(r,p+1,i+1,j):0;let t=0;const last=p===r.length-1;for(let m=last?j:i;m<=j;m++){const a=N(r[p],i,m);if(a)t+=a*S(r,p+1,m,j)}return t};return N(g.start,0,s.length)}
const same=(a,b)=>a.size===b.size&&[...a].every(x=>b.has(x));
const diff=(a,b)=>[...a].filter(x=>!b.has(x)).sort((x,y)=>x.length-y.length)[0];
const LA='lookAhead->tokenType';
const C=(name,s)=>{allC.push([name,s]);return s};
// Đối chiếu với dữ liệu thật: code và đáp án trong web/data/ch09.js phải đúng là thứ vừa chạy
const Q=id=>ch9.questions.find(q=>q.id==='ch9-'+id),nw=s=>s.replace(/\s+/g,'');
const text=v=>typeof v==='string'?v:v&&typeof v==='object'?Object.values(v).map(text).join('\n'):'';
const inData=(id,...cs)=>cs.forEach(c=>c.split(/(?<=^\})\n/m).filter(f=>f.trim()).forEach(f=>ok(nw(text(Q(id))).includes(nw(f)),`${id} code trong dữ liệu khớp bản đã chạy: ${f.trim().split('\n')[0]}`)));
const cell=(id,s)=>{const q=Q(id),i=q.rows.indexOf(s);return q.cols.map((_,j)=>+q.answer[i+'|'+j])};
const ans=(id,...w)=>eq(Q(id).parts?Q(id).parts.map(x=>x.answer.join('')):[Q(id).answer.join('')],w,id+' đáp án trong dữ liệu');

console.log('q31');{
 const cmd=`void compileCmd(void) {
  switch (${LA}) {
  case KW_GO: eat(KW_GO); eat(TK_NUM); eat(SB_SEMI); break;
  case KW_STOP: eat(KW_STOP); eat(SB_SEMI); break;
  default: error(ERR_CMD);
  }
}
`;const mk=c=>`void compileBlk(void) {
  eat(SB_LBRACE);
  while (${c}) compileCmd();
  eat(SB_RBRACE);
}
`+cmd;const A=C('q31A',mk(`${LA} == KW_GO || ${LA} == KW_STOP`)),B=C('q31B',mk(`${LA} != SB_RBRACE`));
 const al=['SB_LBRACE','SB_RBRACE','KW_GO','KW_STOP','TK_NUM','SB_SEMI'];const g=G('B',{B:'SB_LBRACE Cs SB_RBRACE',Cs:'Cmd Cs | ε',Cmd:'KW_GO TK_NUM SB_SEMI | KW_STOP SB_SEMI'});
 const L=lang(g,11);ok(same(L,langCode(A,'compileBlk',al,11))&&same(L,langCode(B,'compileBlk',al,11)),'(a) A, B cùng ngôn ngữ với văn phạm, '+L.size+' xâu ≤ 11');
 const m={'{':'SB_LBRACE','}':'SB_RBRACE',go:'KW_GO',stop:'KW_STOP',';':'SB_SEMI'};const x=tk('{ go 5 ; 7 }',m);
 eq(run(A,'compileBlk',x).errs,['missing(SB_RBRACE)@4:TK_NUM:compileBlk'],'(b) A');eq(run(B,'compileBlk',x).errs,['error(ERR_CMD)@4:TK_NUM:compileCmd'],'(b) B');
 const y=tk('{ stop ;',m);ok(!run(B,'compileBlk',y).loop&&run(B,'compileBlk',y).errs.length===1,'(c) thiếu } ở cuối tệp: B báo lỗi rồi dừng');
 const z=tk('{ 7 }',m);ok(run(B,'compileBlk',z,{mode:'A'}).loop,'(e) error không dừng: B lặp vô hạn');ok(!run(A,'compileBlk',z,{mode:'A'}).loop,'(e) A dừng');
 ans('q31','abe');inData('q31',`while (${LA} == KW_GO || ${LA} == KW_STOP) compileCmd();`,`while (${LA} != SB_RBRACE) compileCmd();`);
}
console.log('q32');{
 const nm=`void compileName(void) {
  switch (${LA}) {
  case TK_ID: eat(TK_ID); break;
  case SB_LT: eat(SB_LT); compileDir(); eat(SB_GT); break;
  default: error(ERR_NAME);
  }
}
`;const R=C('q32R',`void compileDir(void) {
  compileName(); compileSub();
}
void compileSub(void) {
  switch (${LA}) {
  case SB_SLASH: eat(SB_SLASH); compileName(); compileSub(); break;
  case SB_GT: case TK_EOF: break;
  default: error(ERR_DIR);
  }
}
`+nm).replace(/TK_EOF/g,'EOF_');const W=C('q32W',`void compileDir(void) {
  compileName();
  while (${LA} == SB_SLASH) { eat(SB_SLASH); compileName(); }
}
`+nm);const m={'<':'SB_LT','>':'SB_GT','/':'SB_SLASH'};const R2=R.replace('case EOF_','case "EOF"');
 for(const[s,a,b]of[['a / b / c / d',5,2],['< < a > >',6,6],['a / < b / c > / d',6,4]]){const r=run(R2,'compileDir',tk(s,m)),w=run(W,'compileDir',tk(s,m));ok(r.ok&&w.ok,s+' hợp lệ');eq([r.maxd,w.maxd],[a,b],s+' [BNF, while]');eq(cell('q32',s),[a,b],'q32 ô đáp án')}
 inData('q32',`while (${LA} == SB_SLASH) { eat(SB_SLASH); compileName(); }`);
}
console.log('q33');{
 const mk=(b1,b2,b3,b4)=>`void compileFormula(void) {
  do {
    compileGroup();
  } while (${b1});
}
void compileGroup(void) {
  compileUnit();
  if (${LA} == ${b2}) eat(TK_NUM);
}
void compileUnit(void) {
  switch (${LA}) {
  case TK_SYM: eat(TK_SYM); break;
  case SB_LPAR: eat(SB_LPAR); ${b3}; eat(SB_RPAR); break;
  default: ${b4};
  }
}
`;const E=`error(ERR_UNIT)`,b1=`${LA} == SB_LPAR || ${LA} == TK_SYM`;
 const g=G('F',{F:'Gr F2',F2:'Gr F2 | ε',Gr:'U N',N:'TK_NUM | ε',U:'TK_SYM | SB_LPAR F SB_RPAR'}),al=['TK_SYM','TK_NUM','SB_LPAR','SB_RPAR'];ok(!FF(g).conf.length,'LL(1)');
 const L=lang(g,7),t=(n,...a)=>{const K=langCode(C('q33'+n,mk(...a)),'compileFormula',al,7);return K};
 ok(same(L,t('ok',b1,'TK_NUM','compileFormula()',E)),'đáp án cùng ngôn ngữ ('+L.size+' xâu ≤ 7)');
 const q=Q('q33'),fill=o=>q.code.replace(/\{\{(\w+)\}\}/g,(_,k)=>o[k]||q.blanks.find(x=>x.id===k).answer).replace(/^#define.*\r?\n/,'').replace(/\bLA\b/g,LA).replace('TK_EOF','"EOF"')+'\n';
 ok(nw(fill({}))===nw(mk(b1,'TK_NUM','compileFormula()',E)),'q33 code trong dữ liệu khớp bản đã chạy');
 for(const x of q.blanks)for(const c of x.choices)if(c!==x.answer){const src=fill({[x.id]:c}),K=langCode(src,'compileFormula',al,6);ok(!same(lang(g,6),K)||run(src,'compileFormula',['TK_NUM']).loop,`q33 ${x.id} = ${c}: sai thật`)}
 const w={b1a:[`${LA} == TK_SYM`,'TK_NUM','compileFormula()',E],b1b:[`${LA} != TK_EOF`,'TK_NUM','compileFormula()',E],b1c:[`${LA} == TK_NUM`,'TK_NUM','compileFormula()',E],b2a:[b1,'SB_LPAR','compileFormula()',E],b2b:[b1,'TK_SYM','compileFormula()',E],b3a:[b1,'TK_NUM','compileUnit()',E],b3b:[b1,'TK_NUM','compileGroup()',E],b4a:[b1,'TK_NUM','compileFormula()','break'],b4b:[b1,'TK_NUM','compileFormula()','compileGroup()']};
 for(const k in w){const src=mk(...w[k]).replace('TK_EOF','"EOF"');C('q33'+k,mk(...w[k]));const K=langCode(src,'compileFormula',al,6),L6=lang(g,6);const lp=run(src,'compileFormula',['TK_NUM']).loop;ok(!same(L6,K)||lp,`nhiễu ${k}: thiếu "${diff(L6,K)}", thừa "${diff(K,L6)}"${lp?', lặp vô hạn ở num':''}`)}
}
console.log('q34');{
 const X=C('q34',`void compileTag(void) {
  eat(SB_LT); eat(TK_ID);
  while (${LA} == TK_ID) {
    eat(TK_ID);
    if (${LA} == SB_EQ) { eat(SB_EQ); eat(TK_STR); }
  }
  if (${LA} == SB_SLASH) eat(SB_SLASH);
  else {
    eat(SB_GT);
    while (${LA} == SB_LT) compileTag();
    eat(SB_LTSLASH); eat(TK_ID);
  }
  eat(SB_GT);
}
`);const al=['SB_LT','TK_ID','SB_EQ','TK_STR','SB_SLASH','SB_GT','SB_LTSLASH'];const K=langCode(X,'compileTag',al,13);
 const base={T:'SB_LT TK_ID As Z SB_GT',As:'At As | ε',At:'TK_ID V',V:'SB_EQ TK_STR | ε',Z:'SB_SLASH | SB_GT Ts SB_LTSLASH TK_ID',Ts:'T Ts | ε'};
 const v={a:base,b:{...base,V:'SB_EQ TK_STR'},c:{...base,Z:'O SB_GT Ts SB_LTSLASH TK_ID',O:'SB_SLASH | ε'},d:{...base,Ts:'T | ε'}};
 for(const k in v){const n=k==='d'?14:13;const L=lang(G('T',v[k]),n),K2=n===13?K:langCode(X,'compileTag',al,n);ok(same(L,K2)===(k==='a'),`(${k}) ${k==='a'?'cùng ngôn ngữ ('+L.size+' xâu ≤ 13)':'khác: code nhận mà EBNF không "'+diff(K2,L)+'"; ngược lại "'+diff(L,K2)+'"'}`)}
}
{const q=Q('q34'),m={'<':'SB_LT','>':'SB_GT','/':'SB_SLASH','</':'SB_LTSLASH','=':'SB_EQ'},a=s=>run(q.code+'\n','compileTag',tk(s,m)).ok;ans('q34','c');
 ok(a('< a b / >')&&a('< a / >')&&!a('< a / > </ a >')&&a('< a > < b / > < c / > </ a >'),'q34 các xâu nêu trong why')}
console.log('q35');{
 const mk=b=>`void compileEnum(void) {
  eat(KW_ENUM); eat(TK_ID); eat(SB_LBRACE);
${b}
  eat(SB_RBRACE);
}
void compileEnt(void) {
  eat(TK_ID);
  if (${LA} == SB_EQ) { eat(SB_EQ); eat(TK_NUM); }
}
`;const v={a:`  compileEnt();
  while (${LA} == SB_COMMA) { eat(SB_COMMA); compileEnt(); }
  if (${LA} == SB_COMMA) eat(SB_COMMA);`,b:`  compileEnt();
  while (${LA} == SB_COMMA) {
    eat(SB_COMMA);
    if (${LA} == SB_RBRACE) break;
    compileEnt();
  }`,c:`  compileEnt();
  while (${LA} == SB_COMMA) {
    eat(SB_COMMA);
    if (${LA} == TK_ID) compileEnt();
  }`,d:`  do {
    compileEnt();
    if (${LA} == SB_COMMA) eat(SB_COMMA);
  } while (${LA} == TK_ID);`};
 const g=G('E',{E:'KW_ENUM TK_ID SB_LBRACE N M O SB_RBRACE',M:'SB_COMMA N M | ε',O:'SB_COMMA | ε',N:'TK_ID V',V:'SB_EQ TK_NUM | ε'});const L=lang(g,11);ok(FF(g).conf.length>0,'văn phạm gốc không LL(1): '+FF(g).conf);
 for(const k in v){const K=langCode(C('q35'+k,mk(v[k])),'compileEnum',['KW_ENUM','TK_ID','SB_LBRACE','SB_RBRACE','SB_COMMA','SB_EQ','TK_NUM'],11);ok(same(L,K)===(k==='b'),`(${k}) thiếu "${diff(L,K)}" thừa "${diff(K,L)}"`);ok(nw(Q('q35').options.find(o=>o.id===k).text).includes(nw(v[k])),'q35 phương án '+k+' khớp bản đã chạy')}
 ans('q35','b');
}
console.log('q36');{
 const rest=`void compileEx(void) {
  compileOp(); compileExRest();
}
void compileExRest(void) {
  while (${LA} == SB_PLUS) { eat(SB_PLUS); compileOp(); }
}
void compileOp(void) {
  if (${LA} == TK_NUM) eat(TK_NUM); else eat(TK_ID);
}
`;const mk=b=>`void compileArg(void) {
${b}
}
`+rest;const v={a:`  compileEx();
  if (${LA} == SB_COLON) { eat(SB_COLON); compileEx(); }`,b:`  if (${LA} == TK_ID) { eat(TK_ID); eat(SB_COLON); compileEx(); }
  else compileEx();`,c:`  if (${LA} == TK_ID) {
    eat(TK_ID);
    if (${LA} == SB_COLON) { eat(SB_COLON); compileEx(); }
    else compileExRest();
  }
  else compileEx();`,d:`  if (${LA} == TK_ID) {
    eat(TK_ID);
    if (${LA} == SB_COLON) { eat(SB_COLON); compileEx(); }
    else compileEx();
  }
  else compileEx();`};const g=G('A',{A:'TK_ID SB_COLON X | X',X:'O R',R:'SB_PLUS O R | ε',O:'TK_ID | TK_NUM'});const L=lang(g,8);
 for(const k in v){const K=langCode(C('q36'+k,mk(v[k])),'compileArg',['TK_ID','TK_NUM','SB_COLON','SB_PLUS'],8);ok(same(L,K)===(k==='c'),`(${k}) thiếu "${diff(L,K)}" thừa "${diff(K,L)}"`);ok(nw(Q('q36').options.find(o=>o.id===k).text).includes(nw(v[k])),'q36 phương án '+k+' khớp bản đã chạy')}
 ans('q36','c');
}
console.log('q37');{
 const P={fn:`void compileFn(void) {
  eat(KW_FN); eat(SB_LPAR); compilePs(); eat(SB_RPAR); compileBody();
}
`,ps:`void compilePs(void) {
  switch (${LA}) {
  case TK_ID: compileP(); compilePs2(); break;
  case SB_RPAR: break;
  default: error(ERR_FN);
  }
}
`,ps2:`void compilePs2(void) {
  switch (${LA}) {
  case SB_COMMA: eat(SB_COMMA); compileP(); compilePs2(); break;
  case SB_RPAR: break;
  default: error(ERR_FN);
  }
}
`,p:`void compileP(void) {
  eat(TK_ID); compileDef();
}
`,def:`void compileDef(void) {
  switch (${LA}) {
  case SB_EQ: eat(SB_EQ); eat(TK_NUM); break;
  case SB_COMMA: case SB_RPAR: break;
  default: error(ERR_FN);
  }
}
`,body:`void compileBody(void) {
  switch (${LA}) {
  case TK_NUM: eat(TK_NUM); break;
  case TK_ID: eat(TK_ID); break;
  default: error(ERR_FN);
  }
}
`};const J=(o={})=>Object.values({...P,...o}).join('');
 const g=G('Fn',{Fn:'KW_FN SB_LPAR Ps SB_RPAR Bo',Ps:'P Q | ε',Q:'SB_COMMA P Q | ε',P:'TK_ID D',D:'SB_EQ TK_NUM | ε',Bo:'TK_NUM | TK_ID'});ok(!FF(g).conf.length,'LL(1)');
 const L=lang(g,12),al=['KW_FN','SB_LPAR','SB_RPAR','TK_ID','TK_NUM','SB_COMMA','SB_EQ'];const cls=(n,o)=>{const K=langCode(C('q37'+n,J(o)),'compileFn',al,12);const t=diff(L,K),h=diff(K,L);return[t&&h?'CA':t?'THIEU':h?'THUA':'BANG',t,h]};
 const E=[['goc',{},'BANG'],['1',{ps2:P.ps2.replace(/  case SB_RPAR: break;\n  default: error\(ERR_FN\);/,'  default: break;')},'BANG'],['2',{def:P.def.replace('case SB_COMMA: case SB_RPAR','case SB_RPAR')},'THIEU'],['3',{ps2:P.ps2.replace('compileP(); compilePs2()','compilePs()')},'THUA'],['4',{ps2:P.ps2.replace('case SB_COMMA: eat(SB_COMMA); compileP()','case TK_ID: compileP()')},'CA'],['5',{body:`void compileBody(void) {
  if (${LA} == TK_NUM) eat(TK_NUM);
  else eat(TK_ID);
}
`},'BANG']];
 for(const[n,o,w]of E){const r=cls(n,o);ok(r[0]===w,`sửa đổi ${n}: ${r[0]}; thiếu "${r[1]}" thừa "${r[2]}"`);if(n!=='goc')eq(Q('q37').answer[(n-1)+'|0'],r[0],'q37 ô '+n)}
 inData('q37',J());
 const m4={fn:'KW_FN','(':'SB_LPAR',')':'SB_RPAR',',':'SB_COMMA','=':'SB_EQ'},r4=s=>run(J(E[4][1]),'compileFn',tk(s,m4));
 ok(!r4('fn ( a , b ) c').ok&&r4('fn ( a = 1 b ) c').ok&&r4('fn ( a b ) c').errs[0].endsWith('compileDef'),'q37(4) các xâu nêu trong lời giải');
}
console.log('q38');{
 const F=`int compileF(void) {
  int v = value();
  eat(TK_NUM);
  return v;
}
`,T=`int compileT(void) {
  int b = compileF();
  if (${LA} == SB_POW) { eat(SB_POW); return ipow(b, compileT()); }
  return b;
}
`,Tw=`int compileT(void) {
  int b = compileF();
  while (${LA} == SB_POW) { eat(SB_POW); b = ipow(b, compileF()); }
  return b;
}
`,Eok=`int compileE(void) {
  int v = compileT();
  while (${LA} == KW_DIV) { eat(KW_DIV); v = v / compileT(); }
  return v;
}
`,EB=`int compileE(void) {
  int v = compileT();
  if (${LA} == KW_DIV) { eat(KW_DIV); return v / compileE(); }
  return v;
}
`;const E2=b=>`int compileE(void) {
  return compileE2(compileT());
}
int compileE2(int left) {
  if (${LA} == KW_DIV) {
    eat(KW_DIV);
    ${b}
  }
  return left;
}
`;const m={div:'KW_DIV','**':'SB_POW'};const R=(n,c,s)=>{const r=run(C('q38'+n,c),'compileE',tk(s,m));ok(r.ok,n+' nhận '+s);return r.res};
 const s='64 div 8 div 4',u='512 div 2 ** 2 ** 3';
 eq(R('A',Eok+T+F,s),2,'bản while');eq(R('B',EB+T+F,s),32,'(1) bản đệ quy phải');
 eq(R('2a',E2('return left / compileE2(compileT());')+T+F,s),32,'(2a)');eq(R('2b',E2('int r = compileE2(compileT()); return r / left;')+T+F,s),0,'(2b)');eq(R('2c',E2('return compileE2(left / compileT());')+T+F,s),2,'(2c) đúng');eq(R('2d',E2('compileE2(left / compileT());')+T+F,s),64,'(2d)');
 eq(R('A2',Eok+T+F,u),2,'bản đúng');eq(R('3',Eok+Tw+F,u),8,'(3) compileT dùng while');
 const al=['TK_NUM','KW_DIV','SB_POW'],q=x=>langCode(x,'compileE',al,7);ok(same(q(Eok+T+F),q(EB+T+F))&&same(q(Eok+T+F),q(Eok+Tw+F)),'mọi bản nhận cùng tập xâu ≤ 7');
 ans('q38','c','c','d');inData('q38',T,EB,Tw,'return left / compileE2(compileT());','int r = compileE2(compileT()); return r / left;','return compileE2(left / compileT());');
}
console.log('q39');{
 const X=C('q39',`void compileProg(void) {
  eat(KW_BEGIN); compileCmd();
  while (${LA} == SB_SEMI) { eat(SB_SEMI); compileCmd(); }
  eat(KW_END);
}
void compileCmd(void) {
  switch (${LA}) {
  case TK_ID: eat(TK_ID); eat(SB_ASSIGN); compileVal(); break;
  case KW_PRINT: eat(KW_PRINT); compileVal(); break;
  default: error(ERR_CMD); skipTo(SB_SEMI, KW_END);
  }
}
void compileVal(void) {
  switch (${LA}) {
  case TK_NUM: eat(TK_NUM); break;
  case TK_ID: eat(TK_ID); break;
  default: error(ERR_VAL); skipTo(SB_SEMI, KW_END);
  }
}
`);const m={begin:'KW_BEGIN',end:'KW_END',print:'KW_PRINT',';':'SB_SEMI',':=':'SB_ASSIGN','=':'SB_EQ',')':'SB_RPAR'};
 for(const[s,a,b]of[['begin x 5 ; print y end',1,2],['begin x = 5 ; print y end',2,1],['begin x 5 ; ) ) y := 3 ; print end',3,4]]){const A=run(X,'compileProg',tk(s,m),{mode:'A'}),B=run(X,'compileProg',tk(s,m),{mode:'B'});eq([A.errs.length,B.errs.length],[a,b],s);eq(cell('q39',s),[a,b],'q39 ô đáp án')}
 inData('q39',X);
 ok(run(X,'compileProg',tk('begin x := 5 ; print y end',m)).ok,'xâu đúng');
 const Y=X.replace(/skipTo\(SB_SEMI, KW_END\)/g,'skipTo(SB_SEMI)');const r=run(Y,'compileProg',tk('begin print end',m),{mode:'A'});eq(r.errs,['error(ERR_VAL)@2:KW_END:compileVal','missing(KW_END)@3:EOF:compileProg'],'bỏ KW_END khỏi tập đồng bộ');
}
console.log('tl5');{
 const X=C('tl5',`void compileSel(void) {
  eat(KW_SELECT); compileVal(); eat(SB_LBRACE);
  compileArm();
  while (${LA} == SB_COMMA) { eat(SB_COMMA); compileArm(); }
  eat(SB_RBRACE);
}
void compileArm(void) {
  if (${LA} == TK_NUM) {
    eat(TK_NUM);
    while (${LA} == SB_COMMA) { eat(SB_COMMA); eat(TK_NUM); }
  }
  eat(SB_ARROW); compileVal();
}
void compileVal(void) {
  switch (${LA}) {
  case TK_NUM: eat(TK_NUM); break;
  case TK_ID: eat(TK_ID); break;
  case KW_SELECT: compileSel(); break;
  default: error(ERR_VAL);
  }
}
`);const b={S:'KW_SELECT V SB_LBRACE A As SB_RBRACE',As:'SB_COMMA A As | ε',A:'L SB_ARROW V',L:'TK_NUM M | ε',M:'SB_COMMA TK_NUM M | ε',V:'TK_NUM | TK_ID | S'};const g=G('S',b),f=FF(g);ok(!f.conf.length,'LL(1)');
 eq(['As','L','M'].map(k=>[...f.W[k]].join()),['SB_RBRACE','SB_ARROW','SB_ARROW'],'FOLLOW của các phần rỗng được');
 const L=lang(g,12);ok(same(L,langCode(X,'compileSel',['KW_SELECT','SB_LBRACE','SB_RBRACE','SB_COMMA','SB_ARROW','TK_NUM','TK_ID'],12)),'code cùng ngôn ngữ ('+L.size+' xâu ≤ 12)');
 const m={select:'KW_SELECT','{':'SB_LBRACE','}':'SB_RBRACE',',':'SB_COMMA','=>':'SB_ARROW'};ok(run(X,'compileSel',tk('select x { 1 , 2 => a , 3 => 5 , => b }',m)).ok,'ví dụ hợp lệ trong đề');
 for(const[s,e]of[['select x { 1 , => a }','missing(TK_NUM)@5:SB_ARROW:compileArm'],['select x { 1 => a 2 => b }','missing(SB_RBRACE)@6:TK_NUM:compileSel'],['select x { }','missing(SB_ARROW)@3:SB_RBRACE:compileArm']])eq(run(X,'compileSel',tk(s,m)).errs,[e],s);
 const h=G('S',{...b,A:'TK_NUM M SB_ARROW V | V',L:'ε'});const w=tk('select x { 1 , 2 => a }',m);eq(trees(h,w),2,'(4) số cây của select x { 1 , 2 => a }');eq(trees(g,w),1,'văn phạm gốc: số cây');
 ans('tl5','b','d','a');inData('tl5',X);
}
console.log('tl6');{
 const g=G('C',{C:'KW_ACT | KW_WHEN TK_ID KW_DO C | C KW_UNTIL TK_ID | SB_LBRACE C SB_RBRACE'});const m={act:'KW_ACT',when:'KW_WHEN',do:'KW_DO',until:'KW_UNTIL','{':'SB_LBRACE','}':'SB_RBRACE'};
 const w=tk('when a do act until b',m);eq(trees(g,w),2,'(1) số cây');
 const near=C('tl6gan',`void compileC(void) {
  switch (${LA}) {
  case KW_ACT: eat(KW_ACT); break;
  case KW_WHEN: eat(KW_WHEN); eat(TK_ID); eat(KW_DO); compileC(); break;
  case SB_LBRACE: eat(SB_LBRACE); compileC(); eat(SB_RBRACE); break;
  default: error(ERR_C);
  }
  while (${LA} == KW_UNTIL) { eat(KW_UNTIL); eat(TK_ID); }
}
`),wide=C('tl6xa',`void compileC(void) {
  compileCore();
  while (${LA} == KW_UNTIL) { eat(KW_UNTIL); eat(TK_ID); }
}
void compileCore(void) {
  switch (${LA}) {
  case KW_ACT: eat(KW_ACT); break;
  case KW_WHEN: eat(KW_WHEN); eat(TK_ID); eat(KW_DO); compileCore(); break;
  case SB_LBRACE: eat(SB_LBRACE); compileC(); eat(SB_RBRACE); break;
  default: error(ERR_C);
  }
}
`);const al=Object.values(m).concat('TK_ID'),L=lang(g,10);ok(same(L,langCode(near,'compileC',al,10))&&same(L,langCode(wide,'compileC',al,10)),'hai bản cùng ngôn ngữ với G ('+L.size+' xâu ≤ 10)');
 const v=tk('when a do when b do act until c',m);const u=c=>run(c,'compileC',v).eats.filter(e=>e[0]==='KW_UNTIL').map(e=>e[1]);eq(u(near),[3],'(4) gần: until bị ăn ở khung thứ');eq(u(wide),[1],'(4) xa: until bị ăn ở khung thứ');
 const wg=G('C',{C:'K U',U:'KW_UNTIL TK_ID U | ε',K:'KW_ACT | KW_WHEN TK_ID KW_DO K | SB_LBRACE C SB_RBRACE'});ok(!FF(wg).conf.length&&same(L,lang(wg,10)),'văn phạm bản xa LL(1), cùng ngôn ngữ');
 const ng=G('C',{C:'KW_ACT U | KW_WHEN TK_ID KW_DO C | SB_LBRACE C SB_RBRACE U',U:'KW_UNTIL TK_ID U | ε'});ok(!FF(ng).conf.length&&same(L,lang(ng,10)),'văn phạm bản gần LL(1), cùng ngôn ngữ');
 ans('tl6','c','a','d');inData('tl6',near,wide);
 for(const o of Q('tl6').parts[0].options)eq(trees(g,tk(o.text.replace(/`/g,''),m)),o.id==='c'?2:1,'tl6 số cây của '+o.text);
 const yes=(c,s)=>run(c,'compileC',tk(s,m)).ok,loop=`  while (${LA} == KW_UNTIL) { eat(KW_UNTIL); eat(TK_ID); }\n`;
 ok(!yes(wide.replace('eat(SB_LBRACE); compileC()','eat(SB_LBRACE); compileCore()'),'{ act until a }'),'tl6 nhiễu 2b từ chối { act until a }');
 ok(!yes(near.replace('while','if'),'act until a until b'),'tl6 nhiễu 2c từ chối act until a until b');
 const pre=near.replace(loop,'').replace('(void) {\n','(void) {\n'+loop);ok(yes(pre,'until a act')&&!yes(pre,'act until a'),'tl6 nhiễu 2d nhận until a act, từ chối act until a');
}
}

if (fails.length) {
  console.error('\nTHẤT BẠI (' + fails.length + '):\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log('\nOK – tất cả kiểm chứng Bài 9 đều đạt.');
