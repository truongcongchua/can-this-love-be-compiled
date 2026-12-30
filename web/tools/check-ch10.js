/* Kiểm tra toàn bộ đáp án tính toán, quy tắc kiểu và dữ liệu Bài 10 (web/data/ch10.js):
   node web/tools/check-ch10.js */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const fails = [];
const ok = (c, m) => {
  if (!c) fails.push(m);
  else console.log('  ok  ' + m);
};

/* ---------- 1. Bộ mô phỏng phạm vi tĩnh vs động ---------- */
function evalScoping(mode, prog) {
  const frames = [];
  const push = (name, lexicalParent, bindings) => {
    const f = { name, lexicalParent, bindings };
    frames.push(f);
    return f;
  };
  const pop = () => frames.pop();
  const lookup = (varName, currentFrame) => {
    if (mode === 'static') {
      let f = currentFrame;
      while (f) {
        if (Object.prototype.hasOwnProperty.call(f.bindings, varName)) return f.bindings[varName];
        f = f.lexicalParent;
      }
      throw new Error('Undeclared (static): ' + varName);
    }
    for (let i = frames.length - 1; i >= 0; i--) {
      if (Object.prototype.hasOwnProperty.call(frames[i].bindings, varName)) return frames[i].bindings[varName];
    }
    throw new Error('Undeclared (dynamic): ' + varName);
  };
  return prog(lookup, push, pop);
}

/* ---------- 2. Bộ mô phỏng SymTab & Scope KPL ---------- */
class KPLSymTab {
  constructor() {
    this.globalObjects = [
      { name: 'READC', kind: 'OBJ_FUNCTION', returnType: 'CHAR', params: [], scope: 'GLOBAL' },
      { name: 'READI', kind: 'OBJ_FUNCTION', returnType: 'INT', params: [], scope: 'GLOBAL' },
      { name: 'WRITEI', kind: 'OBJ_PROCEDURE', params: [{ name: 'i', paramKind: 'PARAM_VALUE', type: 'INT' }], scope: 'GLOBAL' },
      { name: 'WRITEC', kind: 'OBJ_PROCEDURE', params: [{ name: 'ch', paramKind: 'PARAM_VALUE', type: 'CHAR' }], scope: 'GLOBAL' },
      { name: 'WRITELN', kind: 'OBJ_PROCEDURE', params: [], scope: 'GLOBAL' }
    ];
    this.currentScope = null;
  }
  enterBlock(name, ownerObj) {
    const s = { name, owner: ownerObj, outer: this.currentScope, objList: [] };
    this.currentScope = s;
    return s;
  }
  exitBlock() {
    this.currentScope = this.currentScope.outer;
  }
  checkFreshIdent(name) {
    if (this.currentScope.objList.some(o => o.name === name)) return 'ERR_DUPLICATE_IDENT';
    return 'OK';
  }
  declareObject(name, kind, extra = {}) {
    const chk = this.checkFreshIdent(name);
    if (chk !== 'OK') return { error: chk, name, scope: this.currentScope.name };
    const obj = { name, kind, scope: this.currentScope.name, ...extra };
    if (kind === 'OBJ_PARAMETER') {
      this.currentScope.owner.params = this.currentScope.owner.params || [];
      this.currentScope.owner.params.push(obj);
    }
    this.currentScope.objList.push(obj);
    return { ok: true, obj };
  }
  lookupObject(name) {
    let s = this.currentScope;
    while (s) {
      const found = s.objList.find(o => o.name === name);
      if (found) return found;
      s = s.outer;
    }
    return this.globalObjects.find(o => o.name === name) || null;
  }
  checkDeclaredLValueIdent(name) {
    const obj = this.lookupObject(name);
    if (!obj) return 'ERR_UNDECLARED_IDENT';
    if (obj.kind === 'OBJ_VARIABLE' || obj.kind === 'OBJ_PARAMETER') return 'OK';
    if (obj.kind === 'OBJ_FUNCTION') {
      return obj === this.currentScope.owner ? 'OK' : 'ERR_INVALID_IDENT';
    }
    return 'ERR_INVALID_IDENT';
  }
  checkDeclaredProcedure(name) {
    const obj = this.lookupObject(name);
    if (!obj) return 'ERR_UNDECLARED_PROCEDURE';
    if (obj.kind !== 'OBJ_PROCEDURE') return 'ERR_INVALID_PROCEDURE';
    return 'OK';
  }
}

/* ---------- 3. Biểu thức kiểu, sequiv (tr.49) & compareType KPL ---------- */
const T = {
  basic: name => ({ tag: 'basic', name }),
  array: (idx, elem) => ({ tag: 'array', idx, elem }),
  prod: (a, b) => ({ tag: 'prod', a, b }),
  pointer: t => ({ tag: 'pointer', t }),
  func: (d, r) => ({ tag: 'func', d, r })
};

function sequiv(s, t, depth = 0) {
  if (depth > 200) throw new Error('INFINITE_RECURSION');
  if (s.tag === 'basic' && t.tag === 'basic') return s.name === t.name;
  if (s.tag === 'array' && t.tag === 'array') return s.idx === t.idx && sequiv(s.elem, t.elem, depth + 1);
  if (s.tag === 'prod' && t.tag === 'prod') return sequiv(s.a, t.a, depth + 1) && sequiv(s.b, t.b, depth + 1);
  if (s.tag === 'pointer' && t.tag === 'pointer') return sequiv(s.t, t.t, depth + 1);
  if (s.tag === 'func' && t.tag === 'func') return sequiv(s.d, t.d, depth + 1) && sequiv(s.r, t.r, depth + 1);
  return false;
}

function kplCompareType(t1, t2) {
  if (t1.typeClass === t2.typeClass) {
    if (t1.typeClass === 'TP_ARRAY') {
      return t1.arraySize === t2.arraySize && kplCompareType(t1.elementType, t2.elementType);
    }
    return true;
  }
  return false;
}

/* ---------- 4. Bộ đánh giá mô hình kiểu (tr.32, 34, 41, 44, 51) ---------- */
function evalExprType(expr, env) {
  switch (expr.op) {
    case 'literal': return T.basic('char');
    case 'num': return T.basic('int');
    case 'realnum': return T.basic('real');
    case 'id': return env[expr.name] || T.basic('type_error');
    case 'mod': {
      const t1 = evalExprType(expr.e1, env), t2 = evalExprType(expr.e2, env);
      return sequiv(t1, T.basic('int')) && sequiv(t2, T.basic('int')) ? T.basic('int') : T.basic('type_error');
    }
    case 'index': {
      const t1 = evalExprType(expr.e1, env), t2 = evalExprType(expr.e2, env);
      return sequiv(t2, T.basic('int')) && t1.tag === 'array' ? t1.elem : T.basic('type_error');
    }
    case 'deref': {
      const t1 = evalExprType(expr.e1, env);
      return t1.tag === 'pointer' ? t1.t : T.basic('type_error');
    }
    case 'arith': {
      const t1 = evalExprType(expr.e1, env), t2 = evalExprType(expr.e2, env);
      if (sequiv(t1, T.basic('int')) && sequiv(t2, T.basic('int'))) return T.basic('int');
      if ((sequiv(t1, T.basic('int')) && sequiv(t2, T.basic('real'))) ||
          (sequiv(t1, T.basic('real')) && sequiv(t2, T.basic('int'))) ||
          (sequiv(t1, T.basic('real')) && sequiv(t2, T.basic('real')))) return T.basic('real');
      return T.basic('type_error');
    }
    case 'call': {
      const fn = env[expr.name];
      if (!fn || fn.tag !== 'func') return T.basic('type_error');
      const argTypes = expr.args.map(a => evalExprType(a, env));
      const argProd = argTypes.reduce((acc, cur) => T.prod(acc, cur));
      return sequiv(fn.d, argProd) ? fn.r : T.basic('type_error');
    }
  }
}

function evalStmtType(stmt, env) {
  switch (stmt.kind) {
    case 'assign': {
      const lt = env[stmt.id] || T.basic('type_error');
      const rt = evalExprType(stmt.expr, env);
      return sequiv(lt, rt) && !sequiv(lt, T.basic('type_error')) ? T.basic('void') : T.basic('type_error');
    }
    case 'if':
    case 'while': {
      const ct = evalExprType(stmt.cond, env);
      return sequiv(ct, T.basic('boolean')) ? evalStmtType(stmt.body, env) : T.basic('type_error');
    }
    case 'seq': {
      const s1 = evalStmtType(stmt.s1, env), s2 = evalStmtType(stmt.s2, env);
      return sequiv(s1, T.basic('void')) && sequiv(s2, T.basic('void')) ? T.basic('void') : T.basic('type_error');
    }
  }
}

/* ================= CHẠY KIỂM CHỨNG ================= */

console.log('1. Phạm vi tĩnh vs động (q08, q19, tl1)');
{
  const slide7 = (lookup, push, pop) => {
    const g = push('global', null, { b: 5 });
    const foo = () => { const f = push('foo', g, {}); const r = lookup('b', f) + 5; pop(); return r; };
    const bar = () => { const f = push('bar', g, { b: 2 }); const r = foo(); pop(); return r; };
    const out = [foo(), bar()];
    pop();
    return out;
  };
  ok(JSON.stringify(evalScoping('static', slide7)) === '[10,10]', 'q08: static [foo, bar] = [10, 10]');
  ok(JSON.stringify(evalScoping('dynamic', slide7)) === '[10,7]', 'q08: dynamic [foo, bar] = [10, 7]');

  const q19 = (lookup, push, pop) => {
    const glob = push('global', null, { x: 10, y: 3 });
    const g = z => { const f = push('g', glob, { z }); const r = lookup('x', f) * lookup('z', f) + lookup('y', f); pop(); return r; };
    const h = () => { const f = push('h', glob, { x: 2 }); const r = g(4); pop(); return r; };
    const k = () => { const f = push('k', glob, { y: 10 }); const r = h(); pop(); return r; };
    const out = [g(2), h(), k()];
    pop();
    return out;
  };
  ok(JSON.stringify(evalScoping('static', q19)) === '[23,43,43]', 'q19: static = [23, 43, 43]');
  ok(JSON.stringify(evalScoping('dynamic', q19)) === '[23,11,18]', 'q19: dynamic = [23, 11, 18]');

  const tl1 = (lookup, push, pop) => {
    const calc = push('Calc', null, { base: 10, a: 5, b: 1 });
    const Add = x => { const f = push('Add', calc, { x }); const r = lookup('x', f) + lookup('a', f) + lookup('base', f); pop(); return r; };
    const Compute = aArg => {
      const comp = push('Compute', calc, { a: aArg, tmp: 0 });
      const Step = y => {
        const st = push('Step', comp, { y, b: 2 });
        const r = Add(lookup('y', st)) + lookup('a', st) + lookup('b', st);
        pop();
        return r;
      };
      const res = Step(3);
      pop();
      return res;
    };
    const out = Compute(20);
    pop();
    return out;
  };
  ok(evalScoping('static', tl1) === 40, 'tl1: static = 40');
  ok(evalScoping('dynamic', tl1) === 55, 'tl1: dynamic = 55');
}

console.log('2. Bảng ký hiệu & phạm vi KPL (slide tr.11, q09, q20, q21, q31)');
{
  const st = new KPLSymTab();
  const sortProg = { name: 'sort' };
  st.enterBlock('sort', sortProg);
  st.declareObject('a', 'OBJ_VARIABLE');
  st.declareObject('x', 'OBJ_VARIABLE');
  const qs = st.declareObject('quicksort', 'OBJ_PROCEDURE').obj;
  st.enterBlock('quicksort', qs);
  st.declareObject('m', 'OBJ_PARAMETER');
  st.declareObject('n', 'OBJ_PARAMETER');
  st.declareObject('k', 'OBJ_VARIABLE');
  st.declareObject('v', 'OBJ_VARIABLE');
  const part = st.declareObject('partition', 'OBJ_FUNCTION').obj;
  const partScope = st.enterBlock('partition', part);
  st.declareObject('y', 'OBJ_PARAMETER');
  st.declareObject('z', 'OBJ_PARAMETER');
  st.declareObject('i', 'OBJ_VARIABLE');
  st.declareObject('j', 'OBJ_VARIABLE');
  ok(partScope.outer.owner.name === 'quicksort', 'q09: outer của partition là quicksort');
  st.exitBlock();
  ok(st.lookupObject('i') === null, 'slide tr.11 bug: biến i trong thân quicksort chưa hề được khai báo');
  st.exitBlock();
  st.exitBlock();
}
{
  const st = new KPLSymTab();
  st.enterBlock('Matrix', { name: 'Matrix' });
  st.declareObject('N', 'OBJ_CONSTANT');
  st.declareObject('Row', 'OBJ_TYPE');
  st.declareObject('a', 'OBJ_VARIABLE');
  st.declareObject('k', 'OBJ_VARIABLE');
  const init = st.declareObject('Init', 'OBJ_PROCEDURE').obj;
  st.enterBlock('Init', init);
  st.declareObject('a', 'OBJ_PARAMETER');
  st.declareObject('v', 'OBJ_PARAMETER');
  st.declareObject('i', 'OBJ_VARIABLE');
  const clamp = st.declareObject('Clamp', 'OBJ_FUNCTION').obj;
  st.enterBlock('Clamp', clamp);
  st.declareObject('v', 'OBJ_PARAMETER');
  st.declareObject('k', 'OBJ_VARIABLE');
  ok(st.lookupObject('k').scope === 'Clamp', 'q20: k -> Clamp');
  ok(st.lookupObject('v').scope === 'Clamp', 'q20: v -> Clamp');
  ok(st.lookupObject('a').scope === 'Init', 'q20: a -> Init');
  ok(st.lookupObject('N').scope === 'Matrix', 'q20: N -> Matrix');
  ok(st.lookupObject('WRITEI').scope === 'GLOBAL', 'q20: WRITEI -> GLOBAL');
  st.exitBlock(); st.exitBlock(); st.exitBlock();
}
{
  const st = new KPLSymTab();
  st.enterBlock('P0', { name: 'P0' });
  ok(st.declareObject('m', 'OBJ_CONSTANT').ok && st.declareObject('m', 'OBJ_VARIABLE').error === 'ERR_DUPLICATE_IDENT', 'q21(a): CONST m + VAR m trùng');
  const f = st.declareObject('F', 'OBJ_FUNCTION').obj;
  st.enterBlock('F', f);
  ok(st.declareObject('x', 'OBJ_PARAMETER').ok && st.declareObject('x', 'OBJ_VARIABLE').error === 'ERR_DUPLICATE_IDENT', 'q21(b): param x + VAR x trùng');
  st.exitBlock();
  ok(st.declareObject('x', 'OBJ_VARIABLE').ok, 'q21(c): VAR x ở P0');
  const p = st.declareObject('P', 'OBJ_PROCEDURE').obj;
  st.enterBlock('P', p);
  ok(st.declareObject('x', 'OBJ_VARIABLE').ok, 'q21(c): VAR x ở P che khuất hợp lệ');
  st.exitBlock();
  ok(st.declareObject('P', 'OBJ_PROCEDURE').error === 'ERR_DUPLICATE_IDENT', 'q21(d): hai PROCEDURE P cùng khối trùng');
  const g = st.declareObject('G', 'OBJ_FUNCTION').obj;
  st.enterBlock('G', g);
  ok(st.declareObject('G', 'OBJ_PARAMETER').ok, 'q21(e): tham số trùng tên hàm G không bị checkFreshIdent bắt');
  st.exitBlock(); st.exitBlock();
}
{
  const st = new KPLSymTab();
  st.enterBlock('ScopeTrap', { name: 'ScopeTrap' });
  const outer = st.declareObject('Outer', 'OBJ_FUNCTION').obj;
  st.enterBlock('Outer', outer);
  const inner = st.declareObject('Inner', 'OBJ_FUNCTION').obj;
  st.enterBlock('Inner', inner);
  st.declareObject('k', 'OBJ_PARAMETER');
  ok(st.checkDeclaredLValueIdent('Outer') === 'ERR_INVALID_IDENT', 'q31(a): Outer := ... bên trong Inner -> ERR_INVALID_IDENT');
  ok(st.checkDeclaredLValueIdent('Inner') === 'OK', 'q31(a): Inner := ... bên trong Inner -> OK');
  st.exitBlock();
  const helper = st.declareObject('Helper', 'OBJ_PROCEDURE').obj;
  st.enterBlock('Helper', helper);
  st.declareObject('Helper', 'OBJ_PARAMETER');
  ok(st.checkDeclaredProcedure('Helper') === 'ERR_INVALID_PROCEDURE', 'q31(b): CALL Helper khi tham số tên Helper -> ERR_INVALID_PROCEDURE');
  st.exitBlock(); st.exitBlock(); st.exitBlock();
}

console.log('3. sequiv & compareType KPL (q23, q35, q36)');
{
  ok(sequiv(T.array('1..10', T.pointer(T.basic('int'))), T.array('1..10', T.pointer(T.basic('int')))), 'q23(a): true');
  ok(sequiv(T.func(T.prod(T.basic('int'), T.basic('char')), T.pointer(T.basic('int'))),
            T.func(T.prod(T.basic('int'), T.basic('char')), T.pointer(T.basic('int')))), 'q23(b): true');
  ok(!sequiv(T.array('1..5', T.basic('int')), T.array('1..10', T.basic('int'))), 'q23(c): false');
  ok(!sequiv(T.array('1..5', T.array('1..10', T.basic('char'))),
             T.array('1..10', T.array('1..5', T.basic('char')))), 'q23(d): false');
  ok(!sequiv(T.func(T.prod(T.basic('int'), T.basic('char')), T.basic('int')),
             T.func(T.prod(T.basic('char'), T.basic('int')), T.basic('int'))), 'q23(e): false');

  const arr10 = { typeClass: 'TP_ARRAY', arraySize: 10, elementType: { typeClass: 'TP_INT' } };
  const arr10b = { typeClass: 'TP_ARRAY', arraySize: 10, elementType: { typeClass: 'TP_INT' } };
  const arr20 = { typeClass: 'TP_ARRAY', arraySize: 20, elementType: { typeClass: 'TP_INT' } };
  ok(kplCompareType(arr10, arr10b) && !kplCompareType(arr10, arr20), 'q35(a): KPL compareType tương đương cấu trúc');

  const node1 = { tag: 'prod', a: T.basic('int'), b: null };
  node1.b = T.pointer(node1);
  const node2 = { tag: 'prod', a: T.basic('int'), b: null };
  node2.b = T.pointer(node2);
  let looped = false;
  try { sequiv(node1, node2); } catch (e) { looped = (e.message === 'INFINITE_RECURSION'); }
  ok(looped, 'q36: sequiv đệ quy trên kiểu tự tham chiếu gây đệ quy vô hạn');
}

console.log('4. SDD & mô hình kiểm tra kiểu (q24, q25, q33, tl2, tl3)');
{
  const eVal = 20 - Math.trunc(14 / (5 - 2));
  ok(eVal === 16, 'q24: 20 - 14 div (5 - 2) = 16');

  // tl2: array [4] of array [8] of char
  const tl2Type = T.array('1..4', T.array('1..8', T.basic('char')));
  ok(sequiv(tl2Type, T.array('1..4', T.array('1..8', T.basic('char')))), 'tl2: T.type = array(1..4, array(1..8, char))');

  const env25 = {
    p: T.array('1..10', T.pointer(T.array('1..5', T.basic('int')))),
    k: T.basic('int'),
    c: T.basic('char')
  };
  ok(sequiv(evalExprType({ op: 'index', e1: { op: 'id', name: 'p' }, e2: { op: 'id', name: 'k' } }, env25),
            T.pointer(T.array('1..5', T.basic('int')))), 'q25: p[k] -> pointer(array(1..5, int))');
  ok(sequiv(evalExprType({
    op: 'mod',
    e1: { op: 'index', e1: { op: 'deref', e1: { op: 'index', e1: { op: 'id', name: 'p' }, e2: { op: 'id', name: 'k' } } }, e2: { op: 'num' } },
    e2: { op: 'id', name: 'k' }
  }, env25), T.basic('int')), 'q25: p[k]↑[2] mod k -> int');
  ok(sequiv(evalExprType({
    op: 'index', e1: { op: 'deref', e1: { op: 'index', e1: { op: 'id', name: 'p' }, e2: { op: 'id', name: 'c' } } }, e2: { op: 'num' }
  }, env25), T.basic('type_error')), 'q25: p[c]↑[2] -> type_error');
  ok(sequiv(evalExprType({
    op: 'arith',
    e1: { op: 'index', e1: { op: 'deref', e1: { op: 'index', e1: { op: 'id', name: 'p' }, e2: { op: 'id', name: 'k' } } }, e2: { op: 'num' } },
    e2: { op: 'realnum' }
  }, env25), T.basic('real')), 'q25: p[k]↑[2] + 3.5 -> real');

  const env33 = {
    apply: T.func(T.prod(T.basic('int'), T.basic('char')), T.basic('int')),
    x: T.basic('int'),
    c: T.basic('char'),
    p: T.array('1..10', T.basic('char'))
  };
  const s33b = evalStmtType({
    kind: 'assign', id: 'x',
    expr: { op: 'call', name: 'apply', args: [
      { op: 'mod', e1: { op: 'id', name: 'x' }, e2: { op: 'num' } },
      { op: 'index', e1: { op: 'id', name: 'p' }, e2: { op: 'id', name: 'x' } }
    ] }
  }, env33);
  ok(sequiv(s33b, T.basic('void')), 'q33(b): x := apply(x mod 2, p[x]) -> void');
  const s33c = evalStmtType({
    kind: 'if',
    cond: { op: 'call', name: 'apply', args: [
      { op: 'id', name: 'c' },
      { op: 'index', e1: { op: 'id', name: 'p' }, e2: { op: 'num' } }
    ] },
    body: { kind: 'assign', id: 'x', expr: { op: 'num' } }
  }, env33);
  ok(sequiv(s33c, T.basic('type_error')), 'q33(c): if apply(c, p[1]) then x := 1 -> type_error');

  const envTl3 = {
    a: T.array('1..10', T.pointer(T.basic('int'))),
    i: T.basic('int'),
    c: T.basic('char'),
    get: T.func(T.prod(T.pointer(T.basic('int')), T.basic('int')), T.basic('int'))
  };
  const l4 = evalStmtType({
    kind: 'assign', id: 'i',
    expr: { op: 'call', name: 'get', args: [
      { op: 'index', e1: { op: 'id', name: 'a' }, e2: { op: 'id', name: 'i' } },
      { op: 'mod', e1: { op: 'id', name: 'i' }, e2: { op: 'num' } }
    ] }
  }, envTl3);
  const l5 = evalStmtType({
    kind: 'assign', id: 'i',
    expr: { op: 'arith',
      e1: { op: 'deref', e1: { op: 'index', e1: { op: 'id', name: 'a' }, e2: { op: 'id', name: 'i' } } },
      e2: { op: 'call', name: 'get', args: [{ op: 'id', name: 'a' }, { op: 'id', name: 'i' }] }
    }
  }, envTl3);
  const l6 = evalStmtType({
    kind: 'if',
    cond: { op: 'deref', e1: { op: 'index', e1: { op: 'id', name: 'a' }, e2: { op: 'id', name: 'i' } } },
    body: { kind: 'assign', id: 'i', expr: { op: 'num' } }
  }, envTl3);
  ok(sequiv(l4, T.basic('void')) && sequiv(l5, T.basic('type_error')) && sequiv(l6, T.basic('type_error')), 'tl3: dòng 4 void, dòng 5 & 6 type_error');
}

console.log('5. Kiểm tra bug compileTerm (q34, tl5)');
{
  // Tái hiện bug compileTerm của semantics4_39509b_100pts.c vs bản sửa chuẩn
  const runTermBuggy = factors => {
    const t1 = factors[0];
    for (let i = 1; i < factors.length; i++) {
      if (factors[i] !== 'TP_INT') return 'ERR_TYPE_INCONSISTENCY';
    }
    return t1; // bug: quên kiểm tra factors[0] khi factors.length > 1!
  };
  const runTermFixed = factors => {
    const t1 = factors[0];
    if (factors.length > 1) {
      if (t1 !== 'TP_INT') return 'ERR_TYPE_INCONSISTENCY';
      for (let i = 1; i < factors.length; i++) {
        if (factors[i] !== 'TP_INT') return 'ERR_TYPE_INCONSISTENCY';
      }
      return 'TP_INT';
    }
    return t1;
  };
  ok(runTermBuggy(['TP_CHAR', 'TP_INT']) === 'TP_CHAR', "q34: bản buggy cho 'A' * 2 lọt qua với TP_CHAR");
  ok(runTermBuggy(['TP_INT', 'TP_CHAR']) === 'ERR_TYPE_INCONSISTENCY', "q34: bản buggy vẫn bắt được 2 * 'A'");
  ok(runTermFixed(['TP_CHAR']) === 'TP_CHAR', "tl5: bản sửa chuẩn giữ 'A' = TP_CHAR");
  ok(runTermFixed(['TP_CHAR', 'TP_INT']) === 'ERR_TYPE_INCONSISTENCY', "tl5: bản sửa chuẩn bắt được 'A' * 2");
  ok(runTermFixed(['TP_INT', 'TP_INT']) === 'TP_INT', 'tl5: bản sửa chuẩn trả TP_INT cho 6 / 2');
}

console.log('6. Kiểm tra tĩnh & đối chiếu cấu trúc web/data/ch10.js');
{
  const root = path.join(__dirname, '..');
  global.window = global;
  const load = f => vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
  load('js/util.js');
  load('data/_registry.js');
  load('data/ch10.js');
  const ch10 = DATA.chapters[10];
  ok(!!ch10, 'DATA.chapters[10] tồn tại');
  ok(ch10.notes.length === 8, 'đủ 8 thẻ kiến thức K1–K8');
  const regular = ch10.questions.filter(q => !q.essay);
  const essays = ch10.questions.filter(q => q.essay);
  ok(regular.length === 73 && essays.length === 7, 'đủ 73 câu trắc nghiệm + 7 bài tự luận');

  const mdLeaks = [];
  const checkMd = (label, s) => {
    if (!s) return;
    const html = window.U.md(s).replace(/<pre>[\s\S]*?<\/pre>/g, '').replace(/<code>[\s\S]*?<\/code>/g, '');
    if (html.includes('**') || html.includes('`') || /\*[^*\n<>]+\*/.test(html)) mdLeaks.push(label);
  };
  ch10.notes.forEach((n, i) => {
    checkMd('note ' + (i + 1), n.body);
    (n.pitfalls || []).forEach((p, j) => checkMd('note ' + (i + 1) + ' pitfall ' + j, p));
  });
  ch10.questions.forEach(q => {
    checkMd(q.id + ' stem', q.stem);
    checkMd(q.id + ' explanation', q.explanation);
    if (q.solution) checkMd(q.id + ' solution', q.solution);
    if (q.type === 'table') {
      [q.corner, ...(q.cols || []), ...(q.rows || [])].forEach((cell, idx) => {
        checkMd(q.id + ' table cell ' + idx, String(cell || ''));   // nhãn bảng đã qua md() từ 8db7d42
      });
    }
    (q.options || []).forEach(o => { checkMd(q.id + '.' + o.id, o.text); checkMd(q.id + '.' + o.id + '.why', o.why); });
    (q.parts || []).forEach((p, pi) => {
      checkMd(q.id + '#' + pi, p.stem);
      (p.options || []).forEach(o => { checkMd(q.id + '#' + pi + '.' + o.id, o.text); checkMd(q.id + '#' + pi + '.' + o.id + '.why', o.why); });
    });
  });
  ok(mdLeaks.length === 0, 'không có **đậm**/*nghiêng*/backtick bị rò trong md() hoặc table' + (mdLeaks.length ? ' (' + mdLeaks.join(', ') + ')' : ''));

  const qById = Object.fromEntries(ch10.questions.map(q => [q.id, q]));
  ok(JSON.stringify(qById['ch10-q19'].answer) === JSON.stringify({
    '0|0': '23', '0|1': '23', '1|0': '43', '1|1': '11', '2|0': '43', '2|1': '18'
  }), 'đáp án ch10-q19 trong file khớp mô phỏng');
  ok(JSON.stringify(qById['ch10-q20'].answer) === JSON.stringify({
    '0|0': 'CLAMP', '1|0': 'CLAMP', '2|0': 'INIT', '3|0': 'MATRIX', '4|0': 'GLOBAL'
  }), 'đáp án ch10-q20 trong file khớp mô phỏng');
  ok(JSON.stringify(qById['ch10-q25'].answer) === JSON.stringify({
    '0|0': 'ptr_arr', '1|0': 'int', '2|0': 'err', '3|0': 'real'
  }), 'đáp án ch10-q25 trong file khớp mô phỏng');
}

console.log('7. Đề nâng cao q37–q46, tl6, tl7 (design/ch10-nang-cao.md)');
// Phần KPL dịch bài nộp Semantics 4 (và 3 bản sửa sai) bằng gcc trong thư mục tạm rồi chạy thật; không có gcc thì BỎ QUA.
{
  const os = require('os'), { execFileSync, spawnSync } = require('child_process');
  const Q = Object.fromEntries(DATA.chapters[10].questions.map(q => [q.id, q]));
  const eq = (got, want, m) => {
    const g = JSON.stringify(got), w = JSON.stringify(want);
    ok(g === w, m + ' = ' + g + (g === w ? '' : ' (cần ' + w + ')'));
  };
  const col0 = id => Object.values(Q['ch10-' + id].answer);
  eq(col0('q37'), ['71', '13', 'err', '17'], 'q37 trong file'); eq(Q['ch10-q38'].answerOrder, ['zi', 'zs', 'xi', 'xs', 'yi', 'ys', 'ss'], 'q38 trong file');
  eq(col0('q39'), ['MOT', 'TH', 'NHIEU', 'VONG', 'NHIEU'], 'q39 trong file'); eq(col0('q40'), ['1', '3', '2', 'err'], 'q40 trong file');
  eq(col0('q41'), ['CA', 'CT', 'CT', 'KO', 'CT'], 'q41 trong file'); eq(col0('q42'), ['19', '4', '26', '13'], 'q42 trong file');
  ['q38', 'q39', 'q41', 'q45'].forEach(id => ok(Q['ch10-' + id].ext === true && /mở rộng ngoài slide/.test(Q['ch10-' + id].ref), id + ': có nhãn "mở rộng ngoài slide" (trường ext) và ref'));

/* ---------- Văn phạm thuộc tính ----------
   Nút: {p: tên sản xuất, k: [con], ...thuộc tính lá}. Luật: ['0.val', ['1.val','2.val'], fn], 0 = vế trái. */
function evalAG(G, root, init = {}) {
  const inst = []; let id = 0;
  (function walk(n) { n.id = id++; n.v = {}; (n.k || []).forEach(walk); })(root);
  Object.assign(root.v, init);
  (function walk(n) {
    if (n.lex) Object.assign(n.v, n.lex);
    for (const [t, deps, f] of (G[n.p] || [])) {
      const at = r => { const [i, a] = r.split('.'); return [+i ? n.k[i - 1] : n, a]; };
      inst.push({ t: at(t), d: deps.map(at), f });
    }
    (n.k || []).forEach(walk);
  })(root);
  const order = []; let unique = true, todo = inst;
  while (todo.length) {
    const ready = todo.filter(r => r.d.every(([n, a]) => a in n.v));
    if (!ready.length) return { cyclic: true };
    if (ready.length > 1) unique = false;
    const r = ready[0];
    r.t[0].v[r.t[1]] = r.f(...r.d.map(([n, a]) => n.v[a]));
    order.push((r.t[0].name || r.t[0].p) + '.' + r.t[1]);
    todo = todo.filter(x => x !== r);
  }
  return { root, order, unique };
}

console.log('q37: số có cơ số đứng cuối');
{
  const digit = (v, b, d) => v === 'err' || d >= b ? 'err' : v * b + d;
  const G = {
    N: [['1.base', ['2.base'], x => x], ['0.val', ['1.val'], x => x]],
    LL: [['1.base', ['0.base'], x => x], ['0.val', ['1.val', '0.base', '2.lexval'], digit]],
    L: [['0.val', ['0.base', '1.lexval'], (b, d) => digit(0, b, d)]]
  };
  const tree = s => {
    const ds = [...s.slice(0, -1)].map(c => ({ p: 'd', lex: { lexval: +c } }));
    let L = { p: 'L', k: [ds[0]] };
    for (const d of ds.slice(1)) L = { p: 'LL', k: [L, d] };
    return { p: 'N', k: [L, { p: 'K', lex: { base: { b: 2, o: 8 }[s.slice(-1)] } }] };
  };
  const val = s => evalAG(G, tree(s)).root.v.val;
  eq(val('107o'), 71, '107o'); eq(val('1101b'), 13, '1101b'); eq(val('192o'), 'err', '192o');
  eq(evalAG(G, tree('2104o')).root.k[0].k[0].k[0].v.val, 17, '2104o: L phủ "21"');
}

console.log('q38: thứ tự tính duy nhất');
const G38 = {
  S: [['3.i', ['0.n'], n => n], ['1.i', ['3.s'], z => z + 1], ['2.i', ['1.s'], x => x * 2], ['0.s', ['2.s', '3.s'], (y, z) => y - z]],
  X: [['0.s', ['0.i'], i => i + 3]], Y: [['0.s', ['0.i'], i => i - 1]], Z: [['0.s', ['0.i'], i => 2 * i]]
};
{
  const r = evalAG(G38, { p: 'S', k: [{ p: 'X' }, { p: 'Y' }, { p: 'Z' }] }, { n: 5 });
  eq(r.order, ['Z.i', 'Z.s', 'X.i', 'X.s', 'Y.i', 'Y.s', 'S.s'], 'thứ tự'); eq(r.unique, true, 'chỉ có một thứ tự');
  eq(r.root.v.s, 17, 'S.s khi S.n = 5');
}

console.log('q39: phân loại bộ luật cho A → B C');
{
  // luật: [đích, nguồn[]]; con có .i thì .s của nó phụ thuộc .i
  const sets = {
    P1: [['B.i', ['A.i']], ['C.i', ['A.i', 'B.s']], ['A.s', ['C.s']]],
    P2: [['A.s', ['B.s', 'C.s']]],
    P3: [['C.i', ['A.i']], ['B.i', ['C.s']], ['A.s', ['B.s']]],
    P4: [['B.i', ['C.s']], ['C.i', ['B.s']], ['A.s', ['B.s']]],
    P5: [['C.i', ['A.i']], ['A.s', ['C.s']], ['B.i', ['A.s']]]
  };
  const cls = R => {
    if (R.every(([t]) => t === 'A.s')) return 'TH';
    const all = R.concat(R.filter(([t]) => /^[BC]\.i/.test(t)).map(([t]) => [t[0] + '.s', [t]]));
    const seen = {}; const cyc = t => { if (seen[t] === 1) return true; if (seen[t]) return false; seen[t] = 1; const c = all.filter(r => r[0] === t).some(r => r[1].some(cyc)); seen[t] = 2; return c; };
    if (all.some(r => cyc(r[0]))) return 'VONG';
    const okL = R.every(([t, d]) => t === 'A.s' || d.every(x => x === 'A.i' || (t === 'C.i' && x[0] === 'B')));
    return okL ? 'MOT' : 'NHIEU';
  };
  eq(Object.values(sets).map(cls), ['MOT', 'TH', 'NHIEU', 'VONG', 'NHIEU'], 'P1..P5');
}

console.log('q40: số phép đổi int → real');
{
  const env = { i: 'int', j: 'int', k: 'int', x: 'real', y: 'real', c: 'char' };
  const run = e => {
    if (typeof e === 'string') return [env[e], 0];
    const [a, n] = run(e[0]), [b, m] = run(e[2]);
    if (![a, b].every(t => t === 'int' || t === 'real')) return ['err', 'err'];
    return a === b ? [a, n + m] : ['real', n + m + 1];
  };
  const n = e => run(e)[1];
  eq(n([['i', '*', 'j'], '+', 'x']), 1, 'i * j + x');
  eq(n([['i', '+', ['x', '*', 'j']], '-', 'k']), 3, 'i + x * j - k');
  eq(n([['i', '+', 'k'], '*', ['j', '+', 'y']]), 2, '(i + k) * (j + y)');
  eq(n([['x', '+', 'i'], '*', 'c']), 'err', '(x + i) * c');
}

console.log('q41: tương đương cấu trúc / theo tên');
{
  const T = { T1: ['arr', 10, 'int'], T2: ['arr', 10, 'int'], T3: 'T1', R1: ['rec', 'x', 'int', 'y', 'int'], R2: ['rec', 'u', 'int', 'v', 'int'], N1: ['arr', 5, 'T1'], N2: ['arr', 5, 'T2'] };
  const exp = t => typeof t === 'string' ? (T[t] ? exp(T[t]) : t) : Array.isArray(t) ? t.map((x, i) => i ? exp(x) : x) : t;
  const code = (a, b) => a === b ? 'CA' : JSON.stringify(exp(a)) === JSON.stringify(exp(b)) ? 'CT' : 'KO';
  eq([['T1', 'T1'], ['T1', 'T2'], ['T1', 'T3'], ['R1', 'R2'], ['N1', 'N2']].map(p => code(...p)), ['CA', 'CT', 'CT', 'KO', 'CT'], '5 cặp');
}

console.log('q42: tham trị / tham biến có bí danh');
{
  const run = (ra, rb) => {
    const G = { v: 3 }, a = ra ? G : { v: G.v }, b = rb ? G : { v: G.v };
    a.v = a.v + b.v; b.v = a.v * 2; G.v = G.v + 1; a.v = a.v + b.v; return G.v;
  };
  eq([run(1, 0), run(0, 0), run(1, 1), run(0, 1)], [19, 4, 26, 13], '(VAR A; B), (A; B), (VAR A; VAR B), (A; VAR B)');
}

console.log('q44: môi trường in / out / all');
{
  const prog = [['p', ['q']], ['q', ['p', 'r']]];
  const errs = pick => {
    let inn = []; const all = prog.map(d => d[0]), bad = [];
    for (const [id, calls] of prog) { const see = pick({ all, inn, id }); calls.forEach(c => see.includes(c) || bad.push(id + '→' + c)); inn = inn.concat(id); }
    return bad;
  };
  eq(errs(o => o.all), ['q→r'], 'C.all = D.all');
  eq(errs(o => o.inn.concat(o.id)), ['p→q', 'q→r'], 'C.all = add(D.in, id)');
  const self = (pick) => pick({ all: ['p'], inn: [], id: 'p' }).includes('p');
  eq([self(o => o.inn.concat(o.id)), self(o => o.inn)], [true, false], 'đệ quy được: add(D.in, id) / D.in');
}

console.log('q45: bảng băm có mức phạm vi');
{
  const h = c => (c.charCodeAt(0) - 97) % 3;
  const build = tail => {
    const B = [[], [], []]; let lv = 0;
    const enter = s => { lv++; for (const c of s) tail ? B[h(c)].push(c + lv) : B[h(c)].unshift(c + lv); };
    const exit = () => { for (const b of B) while (b.length && +b[0][1] === lv) b.shift(); lv--; };
    return { B, enter, exit, look: c => { const i = B[h(c)].findIndex(x => x[0] === c); return [i + 1, B[h(c)][i]]; } };
  };
  const t = build(false); t.enter('abd'); t.enter('aeg'); t.enter('db');
  eq(t.B[0], ['d3', 'g2', 'a2', 'd1', 'a1'], 'dây 0 tại (1)'); eq(t.look('a'), [3, 'a2'], 'lookup(a) tại (1)');
  t.exit(); t.exit(); eq(t.B, [['d1', 'a1'], ['b1'], []], 'sau khi ra khỏi H và F');
  const u = build(true); u.enter('abd'); u.enter('aeg'); u.enter('db'); eq(u.look('a')[1], 'a1', 'chèn cuối dây: lookup(a)');
}

console.log('tl6: đối số của tham biến phải là L-value');
{
  const at = (ds, n, lv) => n <= ds.length && (ds[n - 1] === 'tri' || lv);
  const G = {
    call: [['1.ds', ['0.kinds'], x => x], ['0.ok', ['1.ok', '1.n', '0.kinds'], (ok, n, ds) => ok && n === ds.length]],
    AA: [['1.ds', ['0.ds'], x => x], ['0.n', ['1.n'], n => n + 1], ['0.ok', ['1.ok', '0.ds', '0.n', '2.lv'], (o, ds, n, lv) => o && at(ds, n, lv)]],
    A: [['0.n', [], () => 1], ['0.ok', ['0.ds', '1.lv'], (ds, lv) => at(ds, 1, lv)]],
    id: [['0.lv', [], () => true]], idx: [['0.lv', [], () => true]], add: [['0.lv', [], () => false]], num: [['0.lv', [], () => false]], par: [['0.lv', [], () => false]]
  };
  const id = () => ({ p: 'id' }), num = () => ({ p: 'num' }), add = (a, b) => ({ p: 'add', k: [a, b] }), idx = e => ({ p: 'idx', k: [e] }), par = e => ({ p: 'par', k: [e] });
  const ok = (...as) => { let A = { p: 'A', k: [as[0]] }; for (const e of as.slice(1)) A = { p: 'AA', k: [A, e] }; return evalAG(G, { p: 'call', k: [A] }, { kinds: ['bien', 'tri'] }).root.v.ok; };
  eq([ok(idx(add(id(), num())), id()), ok(add(id(), num()), idx(id())), ok(id()), ok(par(id()), num()), ok(id(), num(), num())],
    [true, false, false, false, false], 'p(a[x+1],y) p(x+1,a[i]) p(x) p((x),1) p(x,1,2)');
}

console.log('tl7: break n');
{
  const mx = Math.max, G = {
    P: [['1.sau', [], () => 0], ['0.ok', ['1.ok'], x => x], ['0.cao', ['1.cao'], x => x]],
    wh: [['1.sau', ['0.sau'], x => x + 1], ['0.ok', ['1.ok'], x => x], ['0.cao', ['1.cao'], x => x + 1], ['0.can', ['1.can'], x => mx(0, x - 1)]],
    blk: [['1.sau', ['0.sau'], x => x], ['0.ok', ['1.ok'], x => x], ['0.cao', ['1.cao'], x => x], ['0.can', ['1.can'], x => x]],
    LL: [['1.sau', ['0.sau'], x => x], ['2.sau', ['0.sau'], x => x], ['0.ok', ['1.ok', '2.ok'], (a, b) => a && b], ['0.cao', ['1.cao', '2.cao'], mx], ['0.can', ['1.can', '2.can'], mx]],
    br: [['0.ok', ['0.sau', '0.n'], (s, n) => 1 <= n && n <= s], ['0.cao', [], () => 0], ['0.can', ['0.n'], n => n]],
    as: [['0.ok', [], () => true], ['0.cao', [], () => 0], ['0.can', [], () => 0]]
  };
  const br = n => ({ p: 'br', lex: { n } }), seq = (...s) => s.reduce((a, b) => ({ p: 'LL', k: [a, b] })), wh = (...s) => ({ p: 'wh', k: [{ p: 'blk', k: [seq(...s)] }] });
  const b = [br(1), br(2), br(2), br(1)];
  const r = evalAG(G, { p: 'P', k: [{ p: 'blk', k: [seq(wh(b[0], wh(b[1], { p: 'as' }), b[2]), b[3])] }] });
  eq(b.map(x => [x.v.sau, x.v.ok]), [[1, true], [2, true], [1, false], [0, false]], '4 lệnh break [sau, ok]');
  eq([r.root.v.ok, r.root.v.cao], [false, 2], 'P.ok, P.cao');
  // cách chỉ dùng thuộc tính tổng hợp (cột "Cũng chấp nhận"): đúng khi can = 0; so trên cây ngẫu nhiên
  let same = true, cnt = 0, seed = 7; const rnd = m => (seed = (seed * 1103515245 + 12345) % 2147483648) % m;
  const gen = d => { const c = rnd(d ? 5 : 2); return c === 0 ? { p: 'as' } : c === 1 ? br(1 + rnd(3)) : c < 4 ? wh(gen(d - 1)) : { p: 'blk', k: [seq(gen(d - 1), gen(d - 1))] }; };
  for (; cnt < 3000; cnt++) { const v = evalAG(G, { p: 'P', k: [gen(4)] }).root; if (v.v.ok !== (v.k[0].v.can === 0)) same = false; }
  eq(same, true, 'cách tổng hợp S.can tương đương trên ' + cnt + ' cây (n ≥ 1)');
}

console.log('KPL: chạy trình biên dịch Semantics 4 thật');
if (spawnSync('gcc', ['--version']).status !== 0) console.log('  BỎ QUA: không có gcc');
else {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kpl-')), srcs = path.join(__dirname, '../../5_Semantics_Part4');
  const src = fs.readFileSync(path.join(srcs, fs.readdirSync(srcs).find(f => /^semantics4.*\.c$/.test(f))), 'utf8').replace(/\r/g, '');
  const once = (s, a, b) => { if (s.split(a).length !== 2) throw new Error('không thấy đúng 1 chỗ: ' + a); return s.replace(a, () => b); };
  // bỏ in/giải phóng bảng: bản M1 để thủ tục nằm trong chính phạm vi của nó nên in ra sẽ lặp vô hạn
  const base = once(once(src, '    printObject(symtab->program, 0);\n', ''), 'compileProgram();\n    cleanSymTab();', 'compileProgram();');
  const decl = '    declareObject(procObj);\n', enter = '    enterBlock(procObj->procAttrs->scope);\n';
  const i0 = base.indexOf('void compileProcDecl(void) {'), i1 = base.indexOf('\n}', i0), body = base.slice(i0, i1);
  const withBody = b => base.slice(0, i0) + b + base.slice(i1);
  const build = (n, s) => { const c = path.join(dir, n + '.c'), x = path.join(dir, n + '.exe'); fs.writeFileSync(c, s); jobs.push([c, x]); return x; };
  const jobs = [];
  const exe = {
    goc: build('goc', base),
    M1: build('m1', withBody(once(body, decl + enter, enter + decl))),
    M2: build('m2', once(base, 'if (findObject(symtab->currentScope->objList, name) != NULL)', 'if (lookupObject(name) != NULL)')),
    M3: build('m3', withBody(once(body, decl, '') + '\n' + decl))
  };
  // dịch 4 bản cùng lúc cho nhanh; gcc lỗi thì tiến trình con trả mã khác 0 và execFileSync ném lỗi
  execFileSync(process.execPath, ['-e', "JSON.parse(process.argv[1]).forEach(([c, x]) => require('child_process').spawn('gcc', ['-w', '-o', x, c], { stdio: 'inherit' }).on('close', s => { if (s) process.exitCode = 1; }))", JSON.stringify(jobs)]);
  let k = 0;
  const kpl = (prog, x = exe.goc) => {
    const f = path.join(dir, 'p' + k++ + '.kpl'); fs.writeFileSync(f, prog + '\n');
    const r = spawnSync(x, [f], { encoding: 'utf8', timeout: 30000 }); const o = (r.stdout + r.stderr).trim();
    return r.error || r.signal || (r.status !== 0 && !o) ? 'HONG ' + r.status : o.replace(/^\d+-\d+:/, '').trim() || 'OK';
  };
  const p43 = (main, scan = '') => `PROGRAM CHECKS;
CONST LIM = 4;
VAR I : INTEGER; C : CHAR; ROW : ARRAY (. 5 .) OF INTEGER; MAT : ARRAY (. 3 .) OF ARRAY (. 5 .) OF INTEGER;
FUNCTION CODE(X : CHAR) : INTEGER; BEGIN CODE := 1 END;
PROCEDURE INC(VAR U : INTEGER; D : INTEGER); BEGIN U := U + D END;
PROCEDURE SCAN(N : INTEGER); BEGIN ${scan} END;
BEGIN ${main} END.`;
  const TI = 'Type inconsistency', DUP = 'Duplicate identifier.', UND = 'Undeclared procedure.';
  eq(kpl(p43("FOR C := 'a' TO 'f' DO I := I + 1")), 'OK', 'q43a'); eq(kpl(p43('MAT(. 2 .) := ROW')), 'OK', 'q43b');
  eq(kpl(p43('CALL INC(ROW(. LIM .), CODE(C))')), 'OK', 'q43c'); eq(kpl(p43('', 'FOR N := 1 TO LIM DO I := I + N')), 'A variable expected.', 'q43d');
  eq(kpl(p43('CALL INC(LIM, 1)')), 'An identifier expected.', 'q43e'); eq(kpl(p43('WHILE MAT(. 1 .) = ROW DO I := I + 1')), TI, 'q43f');
  const V = { T1: 'PROGRAM A; PROCEDURE P(N : INTEGER); BEGIN IF N > 0 THEN CALL P(N - 1) END; BEGIN END.', T2: 'PROGRAM A; PROCEDURE P; BEGIN END; BEGIN CALL P END.',
    T3: 'PROGRAM A; PROCEDURE P(P : INTEGER); BEGIN END; BEGIN END.', T4: "PROGRAM A; VAR X : INTEGER; PROCEDURE P; VAR X : CHAR; BEGIN X := 'a' END; BEGIN END." };
  const col = x => Object.values(V).map(p => kpl(p, x));
  eq(col(exe.goc), ['OK', 'OK', 'OK', 'OK'], 'q46 bản gốc'); eq(col(exe.M1), ['OK', UND, DUP, 'OK'], 'q46 M1');
  eq(col(exe.M2), ['OK', 'OK', DUP, DUP], 'q46 M2'); eq(col(exe.M3), [UND, 'OK', 'OK', 'OK'], 'q46 M3');
  for (const [a, b] of [['VAR ', ''], ['', ''], ['VAR ', 'VAR '], ['', 'VAR ']])
    eq(kpl(`PROGRAM ALIAS; VAR G : INTEGER; PROCEDURE MIX(${a}A : INTEGER; ${b}B : INTEGER); BEGIN A := A + B; B := A * 2; G := G + 1; A := A + B END; BEGIN G := 3; CALL MIX(G, G); CALL WRITEI(G) END.`), 'OK', `q42 hợp lệ (${a}A; ${b}B)`);
  eq(kpl('PROGRAM A; PROCEDURE P; BEGIN CALL Q END; PROCEDURE Q; BEGIN END; BEGIN END.'), UND, 'q44: KPL gọi thủ tục khai báo sau');
  console.log('  ghi nhận: CALL P(X + 1) với VAR →', kpl('PROGRAM A; VAR X : INTEGER; PROCEDURE P(VAR U : INTEGER); BEGIN END; BEGIN CALL P(X + 1) END.'));
  // chương trình lấy thẳng từ đề trong ch10.js
  const prog = id => Q[id].stem.match(/```pascal\n([\s\S]*?)```/)[1];
  eq(kpl(prog('ch10-q20').replace('(* điểm (1) *)', 'Clamp := v')), 'OK', 'q20: chương trình trong đề dịch được');
  Q['ch10-q42'].rows.forEach(r => eq(kpl(prog('ch10-q42').replace('MIX( ... )', 'MIX(' + r + ')')), 'OK', 'q42 đề, hàng ' + r));
  const four = prog('ch10-q46').split(/\(\* T\d \*\)/).slice(1), ma = { OK: 'OK', [DUP]: 'DUP', [UND]: 'UND' };
  eq(four.map(p => kpl(p)), ['OK', 'OK', 'OK', 'OK'], 'q46 đề: bản gốc nhận cả 4');
  const got46 = {}; four.forEach((p, r) => ['M1', 'M2', 'M3'].forEach((x, c) => { got46[r + '|' + c] = ma[kpl(p, exe[x])]; }));
  eq(got46, Q['ch10-q46'].answer, 'q46: bảng đáp án trong file');
  const decl43 = prog('ch10-q43'), code = o => o.text.match(/`([^`]+)`/)[1];
  const full43 = (main, scan) => 'PROGRAM X; ' + decl43.replace(/(FUNCTION CODE.*;)/, '$1 BEGIN CODE := 1 END;').replace(/(PROCEDURE INC.*;)/, '$1 BEGIN END;').replace(/(PROCEDURE SCAN.*;)/, '$1 BEGIN ' + scan + ' END;') + ' BEGIN ' + main + ' END.';
  eq(Q['ch10-q43'].options.filter(o => kpl(/thân `SCAN`/.test(o.text) ? full43('', code(o)) : full43(code(o), '')) === 'OK').map(o => o.id), Q['ch10-q43'].answer, 'q43: đáp án trong file');
  fs.rmSync(dir, { recursive: true, force: true });
}
}

console.log(fails.length ? '\nSAI (' + fails.length + '):\n- ' + fails.join('\n- ') : '\nTất cả đúng.');
process.exit(fails.length ? 1 : 0);
