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
  ok(regular.length === 36 && essays.length === 5, 'đủ 36 câu trắc nghiệm + 5 bài tự luận');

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
    if (q.type === 'table') {
      [q.corner, ...(q.cols || []), ...(q.rows || [])].forEach((cell, idx) => {
        if (String(cell || '').includes('`')) mdLeaks.push(q.id + ' table cell ' + idx);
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

console.log(fails.length ? '\nSAI (' + fails.length + '):\n- ' + fails.join('\n- ') : '\nTất cả đúng.');
process.exit(fails.length ? 1 : 0);
