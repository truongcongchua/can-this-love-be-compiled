/* Kiểm đáp án đề nâng cao Bài 2 (design/ch02-nang-cao.md):  node web/tools/check-ch02-nang-cao.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
global.window = global;
for (const f of ['_registry.js', 'ch02.js']) vm.runInThisContext(fs.readFileSync(path.join(__dirname, '../data', f), 'utf8'), { filename: f });
const Q = id => { const q = DATA.chapters[2].questions.find(q => q.id === 'ch2-' + id); if (!q) throw Error('thiếu ch2-' + id); return q; };
const tab = q => q.rows.map((r, i) => [r, q.answer[i + '|0']]);                  // [[hàng, đáp án]]
const fence = t => /```\n([\s\S]*?)\n```/.exec(t)[1].split('\n');            // các dòng của đoạn mã đầu tiên
const codes = q => q.options.map(o => fence(o.text));
const tick = t => /`([^`]+)`/.exec(t)[1];
const pick = (q, f) => q.options.filter(f).map(o => o.id);
let pass = 0; const fails = [];
const ok = (c, m) => { if (c) { pass++; console.log('  ok  ' + m); } else { fails.push(m); console.log('  SAI ' + m); } };
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), m + ' = ' + JSON.stringify(a));

/* ---------- 1. Bộ từ vựng khớp dài nhất ---------- */
const KW = new Set(['var', 'begin', 'end', 'if', 'then', 'else', 'while', 'do', 'integer', 'real']);
function lex(src) {
  const re = /(\s+|\/\*[\s\S]*?\*\/)|("[^"\n]*")|(0x[0-9A-F]+|\d+(?:\.\d+)?(?:E[+-]?\d+)?)|([A-Za-z]\w*)|(:=|\+\+|>>|>=|<=|<>|[+\-*\/=<>:;,()])/y;
  const out = []; let i = 0;
  while (i < src.length) {
    re.lastIndex = i; const m = re.exec(src);
    if (!m) throw { phase: 'TV', at: i };
    i = re.lastIndex;
    if (m[1]) continue;
    if (m[3] && /\w/.test(src[i] || '')) throw { phase: 'TV', at: i };   // số dính liền chữ
    out.push(m[2] ? { t: 'str', v: m[2] } : m[3] ? { t: 'num', v: m[3], ty: /^0x|^\d+$/.test(m[3]) ? 'int' : 'real' }
      : m[4] ? { t: KW.has(m[4]) ? m[4] : 'id', v: m[4] } : { t: m[5], v: m[5] });
  }
  return out;
}
/* ---------- 2. Bộ cú pháp + ngữ nghĩa nhỏ ---------- */
function parse(toks, startProgram) {
  let i = 0; const pk = () => (toks[i] || { t: 'EOF' }).t;
  const need = t => { if (pk() !== t) throw { phase: 'CP', at: i }; return toks[i++]; };
  const F = () => {
    if (pk() === '(') { i++; const e = E(); need(')'); return e; }
    if (pk() === 'num' || pk() === 'str') return { k: pk(), tok: toks[i++] };
    const id = need('id');
    if (pk() !== '(') return { k: 'id', n: id.v };
    i++; const a = [E()]; while (pk() === ',') { i++; a.push(E()); } need(')'); return { k: 'call', n: id.v, a };
  };
  const T = () => { let l = F(); while (pk() === '*' || pk() === '/') { const o = toks[i++].t; l = { k: 'bin', o, l, r: F() }; } return l; };
  const E = () => { let l = T(); while (pk() === '+' || pk() === '-') { const o = toks[i++].t; l = { k: 'bin', o, l, r: T() }; } return l; };
  const C = () => { const l = E(); if (!['=', '<', '>', '>=', '<=', '<>'].includes(pk())) throw { phase: 'CP', at: i }; i++; return { k: 'cmp', l, r: E() }; };
  const S = () => {
    if (pk() === 'begin') { i++; const b = [S()]; while (pk() === ';') { i++; b.push(S()); } need('end'); return { k: 'blk', b }; }
    if (pk() === 'if') { i++; const c = C(); need('then'); return { k: 'if', c, b: S() }; }
    if (pk() === 'while') { i++; need('('); const c = C(); need(')'); need('do'); return { k: 'while', c, b: S() }; }
    const n = need('id').v; need(':='); return { k: 'asg', n, e: E() };
  };
  const vars = {};
  if (startProgram) { need('var'); while (pk() === 'id') { const ns = [need('id').v]; while (pk() === ',') { i++; ns.push(need('id').v); } need(':'); const ty = pk(); if (ty !== 'integer' && ty !== 'real') throw { phase: 'CP', at: i }; i++; need(';'); ns.forEach(n => vars[n] = ty === 'integer' ? 'int' : 'real'); } }
  const s = S(); if (!startProgram) need(';'); if (pk() !== 'EOF') throw { phase: 'CP', at: i };
  return { s, vars };
}
/* Kiểm kiểu; trả số inttoreal đã chèn và mã 3 địa chỉ */
function sem(ast, vars, funcs = {}) {
  const errs = [], ir = []; let conv = 0, nt = 0; const unk = new Set();
  const tmp = () => 'temp' + (++nt);
  const toReal = x => { if (x.ty !== 'int') return x; conv++; const t = tmp(); ir.push(`${t} := inttoreal(${x.p})`); return { ty: 'real', p: t }; };
  const look = n => { if (!(n in vars)) { if (!unk.has(n)) { unk.add(n); errs.push('undeclared ' + n); } return 'err'; } return vars[n]; };
  const ex = e => {
    if (e.k === 'num') return { ty: e.tok.ty, p: e.tok.v }; if (e.k === 'str') return { ty: 'str', p: e.tok.v };
    if (e.k === 'id') return { ty: look(e.n), p: e.n };
    if (e.k === 'call') { e.a.forEach(ex); if (!(e.n in funcs) || funcs[e.n] !== e.a.length) errs.push('call ' + e.n); return { ty: 'int', p: 'call' }; }
    let l = ex(e.l), r = ex(e.r); if (l.ty === 'str' || r.ty === 'str') { errs.push('str'); return { ty: 'err' }; }
    if (e.o === '/' || l.ty !== r.ty) { l = toReal(l); r = toReal(r); }
    const t = tmp(); ir.push(`${t} := ${l.p} ${e.o} ${r.p}`); return { ty: l.ty, p: t };
  };
  const st = s => {
    if (s.k === 'blk') s.b.forEach(st); else if (s.k === 'if' || s.k === 'while') { ex(s.c.l); ex(s.c.r); st(s.b); }
    else { const L = look(s.n); let r = ex(s.e); if (L === 'real') r = toReal(r); else if (L === 'int' && r.ty !== 'int' && r.ty !== 'err') errs.push('assign ' + s.n); ir.push(`${s.n} := ${r.p}`); }
  };
  st(ast); return { errs, conv, ir };
}
function phase(src, vars, funcs, prog) {
  try { const p = parse(lex(src), prog); return sem(p.s, prog ? p.vars : vars, funcs).errs.length ? 'NN' : 'OK'; } catch (e) { if (!e.phase) throw e; return e.phase; }
}
/* ---------- 3. Chạy mã 3 địa chỉ và Assembly ---------- */
const ap = (o, a, b) => o === '+' ? a + b : o === '-' ? a - b : o === '*' ? a * b : a / b;
function runIR(lines, env) {
  env = { ...env }; const v = x => { if (/^-?[\d.]+$/.test(x)) return +x; if (!(x in env)) throw Error('chưa có ' + x); return env[x]; };
  for (const l of lines) { let m;
    if ((m = /^(\w+) := inttoreal\((\w+)\)$/.exec(l))) env[m[1]] = v(m[2]);
    else if ((m = /^(\w+) := (\S+) ([-+*\/]) (\S+)$/.exec(l))) env[m[1]] = ap(m[3], v(m[2]), v(m[4]));
    else if ((m = /^(\w+) := (\S+)$/.exec(l))) env[m[1]] = v(m[2]); else throw Error('không phải mã 3 địa chỉ: ' + l); }
  return env;
}
function runAsm(lines, env) {
  env = { ...env }; const v = x => { if (x[0] === '#') return +x.slice(1); if (!(x in env)) throw Error('chưa có ' + x); return env[x]; };
  for (const l of lines) { const [, op, s, d] = /^(\w+) (\S+), (\S+)$/.exec(l);
    if (op === 'MOVF' || op === 'ITOF') env[d] = v(s); else env[d] = ap({ ADDF: '+', SUBF: '-', MULF: '*' }[op], v(d), v(s)); }
  return env;
}
const envs = [{ id2: 20, id3: 8, id4: 2.5, id5: 3 }, { id2: -7.5, id3: 4, id4: 6, id5: -2 }, { id2: 1.25, id3: -16, id4: 0.5, id5: 9 }];
const same = (run, code, f) => envs.every(e => { try { return Math.abs(run(code, { id1: 999, ...e }).id1 - f(e)) < 1e-9; } catch (x) { return false; } });
const L = s => s.split(' / ');   // ' / ' ngăn các lệnh

console.log('q21');
tab(Q('q21')).forEach(([s, n]) => eq(String(lex(s).length), n, 'q21 ' + s));

console.log('q22');
{ const V = { n: 'int', m: 'int', x: 'real' }, G = { f: 1 };
  tab(Q('q22')).forEach(([s, p]) => eq(phase(s, V, G), p === 'CHAY' ? 'OK' : p, 'q22 ' + s));
  eq(phase('if n >= 3 then n := 0;', V, G), 'OK', 'q22 bỏ khoảng trắng thì đúng');
  eq(phase('n := 0x1F;', V, G), 'OK', 'q22 0x1F đúng'); }

console.log('q23');
{ const P = Q('q23').parts, src = fence(P[1].stem); let ins = 0; const out = [];
  src.forEach(l => { const t = lex(l); out.push(...t.map(x => x.v)); if (['id', 'num', ')'].includes(t[t.length - 1].t)) { ins++; out.push(';'); } });
  eq(out.join(' '), 'x := a ; + b ; y := f ( c ) ;', 'q23 dãy'); eq([ins, out.length].map(String), tab(P[1]).map(r => r[1]), 'q23(b)');
  const stmts = s => { const parts = s.split(';').map(x => x.trim()); if (parts.pop() !== '') return false; return parts.every(p => phase(p + ' ;', { x: 'int', a: 'int', b: 'int', y: 'int', c: 'int' }, { f: 1 }) === 'OK'); };
  ok(!stmts(out.join(' ')), 'q23(c) lỗi cú pháp'); ok(stmts('x := a + b ; y := f ( c ) ;'), 'q23(c) đưa + lên dòng 1 thì đúng');
  ok(stmts('x := a ;') && !stmts('+ b ;'), 'q23(c) lỗi ở dấu +'); }

console.log('q24');
{ const q = Q('q24'), p = q.parts[0], w = q.stem.split('```')[3].trim().split(' '); const pos = [0, 1, 3, 4, 5, 7]; const good = [];
  for (let m = 0; m < 64; m++) { const k = w.slice(); pos.forEach((p, i) => { if (!(m >> i & 1)) k[p] = 'id'; });
    const s = k.join(' '); if (s === 'if id = id then id := id' || s === 'id := id') good.push(pos.map(p => k[p] === 'id' ? 'DD' : 'TK').join(' ')); }
  eq(good.length, 1, 'q24(a) số cách'); eq(pick(p, o => tick(o.text) === good[0]), p.answer, 'q24(a) đáp án'); }

/* ---------- Văn phạm khối lệnh q25, q26 ---------- */
const G = { Khoi: [['begin', 'Ds', 'end']], Ds: [['Lenh'], ['Lenh', ';', 'Ds']], Lenh: [['id', ':=', 'B'], ['print', '(', 'B', ')'], ['Khoi']], B: [['B', '+', 'H'], ['H']], H: [['id'], ['num'], ['(', 'B', ')']] };
function trees(g, start, w) {   // mọi cây, dạng [nhãn, ...con]
  const memo = {};
  const nt = (A, i, j) => { const k = A + i + ',' + j; if (memo[k]) return memo[k]; memo[k] = []; return memo[k] = g[A].flatMap(r => seq(r, i, j).map(c => [A, ...c])); };
  const seq = (r, i, j) => { if (!r.length) return i === j ? [[]] : []; if (j - i < r.length) return []; const [h, ...t] = r;
    if (!g[h]) return w[i] === h ? seq(t, i + 1, j).map(c => [h, ...c]) : [];
    const o = []; for (let k = i + 1; k <= j - t.length; k++) { const R = seq(t, k, j); if (R.length) nt(h, i, k).forEach(a => R.forEach(b => o.push([a, ...b]))); } return o; };
  return nt(start, 0, w.length);
}
console.log('q25');
{ const q = Q('q25'); eq(pick(q, o => trees(G, 'Khoi', tick(o.text).split(' ')).length > 0), q.answer, 'q25 đáp án');
  const lenh = trees(G, 'Lenh', 'id := num'.split(' ')).length; eq(lenh, 1, 'q25f là một <Lenh> đúng'); }
{ const norm = s => s.replace(/[<>\s]/g, ''), gr = q => norm(fence(Q(q).stem).join('')); const want = norm(`Khoi→begin DsLenh end DsLenh→Lenh|Lenh;DsLenh Lenh→id:=Bthuc|print(Bthuc)|Khoi Bthuc→Bthuc+Hang|Hang Hang→id|num|(Bthuc)`);
  ok(gr('q25') === want && gr('q26') === want, 'q25, q26 cùng văn phạm với script'); }
console.log('q26');
{ const T = trees(G, 'Khoi', Q('q26').stem.split('```')[3].trim().split(' ')); eq(T.length, 1, 'q26 số cây');
  let leaf = 0, inner = 0, b = 0, dep = 0; const go = (t, d) => { if (typeof t === 'string') { leaf++; dep = Math.max(dep, d); return; } inner++; if (t[0] === 'B') b++; t.slice(1).forEach(c => go(c, d + 1)); };
  go(T[0], 0); eq([leaf, inner, b].map(String), tab(Q('q26')).map(r => r[1]), 'q26 lá, trong, <Bthuc>'); }

console.log('q27');
{ const g = { E: [['E', '-', 'E'], ['E', '*', 'E'], ['a'], ['b'], ['c'], ['d']] };
  const T = trees(g, 'E', 'a - b - c * d'.split(' ')); eq(T.length, 5, 'q27 số cây');
  const sh = t => t.length === 2 ? t[1] : `(${sh(t[1])}${t[2]}${sh(t[3])})`;
  const forms = T.map(sh); const symIR = c => { const e = {}; c.forEach(l => { const [, x, a, o, b] = /^(\w+) := (\w+) ([-*]) (\w+)$/.exec(l); e[x] = `(${e[a] || a}${o}${e[b] || b})`; }); return e.x; };
  const [pa, pb] = Q('q27').parts; eq(pick(pa, o => forms.includes(symIR(fence(o.text)))), pa.answer, 'q27(a) đáp án');
  const val = s => Function('a', 'b', 'c', 'd', 'return ' + s)(20, 8, 2, 3); const vs = forms.map(f => [f, val(f)]); console.log('     ', JSON.stringify(vs));
  eq(vs.filter(v => v[1] === 42).length, 1, 'q27(b) 42 duy nhất'); eq(pick(pb, o => val(tick(o.text)) === 42), pb.answer, 'q27(b) đáp án');
  ok(pb.options.every(o => forms.includes('(' + tick(o.text).replace(/ /g, '') + ')')), 'q27(b) mọi phương án là cây thật'); eq(new Set(vs.map(v => v[1])).size, 5, 'q27 năm giá trị khác nhau'); }

console.log('q28');
{ const V = { i: 'int', j: 'int', r: 'real', x: 'real' };
  tab(Q('q28')).forEach(([s, n]) => { const r = sem(parse(lex(s + ';')).s, V); eq(r.errs.length ? 'LOI' : String(r.conv), n, 'q28 ' + s); }); }

console.log('q29');
{ const f = e => (e.id2 + 3) * e.id3;
  /* đọc các đoạn có nhãn "IR-A:" xếp theo cột trong đề */
  const B = {}; Q('q29').stem.split('```').filter((_, i) => i % 2).forEach(t => { let cols = [];
    t.split('\n').forEach(l => { const m = [...l.matchAll(/(\w\w-\w): /g)]; if (m.length) cols = m.map(x => { B[x[1]] = []; return [x[1], x.index]; });
      cols.forEach(([k, p], i) => { const c = l.slice(p, (cols[i + 1] || [])[1]).replace(k + ':', '').trim(); if (c) B[k].push(c); }); }); });
  eq(Object.entries(B).map(([k, v]) => k + v.length).join(' '), 'IR-A4 IR-B4 TU-A2 TU-B2 TU-C2 MD-A5 MD-B5 MD-C5', 'q29 đọc đủ các đoạn');
  const first = (a, b, c) => !same(runIR, B[a], f) ? 'MG' : !same(runIR, B[b], f) ? 'TU' : !same(runAsm, B[c], f) ? 'MD' : 'DUNG';
  tab(Q('q29')).forEach(([r, p]) => eq(first(...r.split(' → ')), p, 'q29 ' + r));
  ok(same(runIR, B['TU-B'], e => e.id2 + e.id3 * 3) && same(runAsm, B['MD-C'], e => e.id2 + e.id3 * 3), 'q29 MD-C dịch trung thành TU-B'); }

console.log('q30');
{ const ty0 = { id1: 'real', id2: 'real', id3: 'int' };
  const chk = c => { const t = { ...ty0 }; const y = x => /^\d+$/.test(x) ? 'int' : /^\d+\.\d+$/.test(x) ? 'real' : t[x];
    for (const l of c) { let m; if ((m = /^(\w+) := inttoreal\((\w+)\)$/.exec(l))) { if (y(m[2]) !== 'int') return 'kieu'; t[m[1]] = 'real'; } else if ((m = /^(\w+) := (\S+) [-+*\/] (\S+)$/.exec(l))) { if (y(m[2]) !== y(m[3])) return 'kieu'; t[m[1]] = y(m[2]); } else return 'dang'; }
    return same(runIR, c, e => e.id2 / e.id3 + 1) ? c.length : 'sai'; };
  const q = Q('q30'); eq(codes(q).map(chk), [3, 'kieu', 'dang', 4, 'sai'], 'q30 a–e'); eq(q.answer, ['a'], 'q30 đáp án'); }

console.log('q31');
{ const f = e => e.id2 - e.id3 * e.id4;
  const q = Q('q31'), O = Object.fromEntries(q.options.map(o => [o.id, fence(o.text)]));
  eq(Object.keys(O).filter(k => same(runAsm, O[k], f)), q.answer, 'q31 đáp án');
  ok(same(runAsm, O.c, e => -f(e)), 'q31c ngược dấu'); ok(same(runAsm, O.d, e => (e.id2 - e.id3) * e.id4), 'q31d sai ưu tiên'); ok(same(runAsm, O.e, e => e.id3 * e.id4), 'q31e lưu nhầm R2'); }

console.log('tl2');
{ const src = 'Luong := (Cong - nghi) * Gia + 50;'; eq(lex(src).length - 1, 11, 'tl2 số từ tố (không kể ;)');
  const r = sem(parse(lex(src)).s, { Luong: 'real', Cong: 'real', nghi: 'int', Gia: 'real' }); eq([r.errs.length, r.conv, r.ir.length], [0, 2, 6], 'tl2 lỗi, inttoreal, số lệnh'); console.log('      ' + r.ir.join(' | '));
  const f = e => (e.id2 - e.id3) * e.id4 + 50, IR6 = L('temp1 := inttoreal(id3) / temp2 := id2 - temp1 / temp3 := temp2 * id4 / temp4 := inttoreal(50) / temp5 := temp3 + temp4 / id1 := temp5'), IR4 = L('temp1 := inttoreal(id3) / temp2 := id2 - temp1 / temp3 := temp2 * id4 / id1 := temp3 + 50.0'), AS = L('ITOF id3, R2 / MOVF id2, R1 / SUBF R2, R1 / MULF id4, R1 / ADDF #50.0, R1 / MOVF R1, id1');
  ok(same(runIR, IR6, f), 'tl2 IR 6 lệnh'); ok(same(runIR, IR4, f), 'tl2 IR 4 lệnh'); ok(same(runAsm, AS, f), 'tl2 Assembly');
  const z = { id2: 26, id3: 2, id4: 10.5 }; eq([runIR(IR6, z).id1, runIR(IR4, z).id1, runAsm(AS, z).id1], [302, 302, 302], 'tl2 kiểm số');
  const g = { A: [['id', ':=', 'E']], E: [['E', '+', 'T'], ['E', '-', 'T'], ['T']], T: [['T', '*', 'F'], ['F']], F: [['(', 'E', ')'], ['id'], ['num']] };
  eq(trees(g, 'A', 'id := ( id - id ) * id + num'.split(' ')).length, 1, 'tl2 một cây');
  const [, p2, p3] = Q('tl2').parts, C2 = codes(p2), C3 = codes(p3);
  eq(C2[0], IR4, 'tl2.2 đáp án là bản 4 lệnh'); eq(C3[0], AS, 'tl2.3 đáp án là bản ở bước 6'); eq([p2.answer, p3.answer], [['a'], ['a']], 'tl2.2, tl2.3 khóa');
  /* kiểu của mã 3 địa chỉ: hai toán hạng phải cùng kiểu */
  const typed = c => { const t = { id1: 'real', id2: 'real', id3: 'int', id4: 'real' }, y = x => /^\d+$/.test(x) ? 'int' : /^\d/.test(x) ? 'real' : t[x];
    return c.every(l => { const m = /^(\w+) := inttoreal\((\w+)\)$/.exec(l); if (m) { t[m[1]] = 'real'; return y(m[2]) === 'int'; } const [, d, a, b] = /^(\w+) := (\S+) [-+*] (\S+)$/.exec(l); t[d] = y(a); return y(a) === y(b); }); };
  eq(C2.map(typed), [true, false, false, true], 'tl2.2 đúng kiểu'); ok(!same(runIR, C2[3], f), 'tl2.2d sai giá trị');
  eq(C3.map(c => same(runAsm, c, f)), [true, false, false, false], 'tl2.3 chỉ a đúng'); eq(C3.slice(1, 3).map(c => runAsm(c, z).id1), [-202, 1452], 'tl2.3 giá trị của b, c');
  const sol = Q('tl2').explanation; ok([IR6, IR4, AS].every(c => sol.includes('\n' + c.join('\n') + '\n')), 'tl2 lời giải chứa đúng ba đoạn đã kiểm'); }

console.log('tl3');
{ const P = [['n := 12ab', 'n := 12', 'TV'], ['tong := 0', 'tong := 0', 'OK'], ['while (n > 0 do', 'while (n > 0) do', 'CP'], ['tong = tong + n', 'tong := tong + n', 'CP'], ['tb := tong / n', 'tb := tong / n', 'OK'], ['n := tb', 'tb := tb', 'NN'], ['dem := dem + 1', 'tong := tong + 1', 'NN']];
  const T3 = Q('tl3').parts; eq(P.map(p => p[2]), tab(T3[0]).map(r => r[1]), 'tl3.1 đáp án'); ok(tab(T3[0]).every(([r], i) => r.replace(/^\d+: |;$/g, '') === P[i][0]) && P.every(p => Q('tl3').stem.includes(p[0])), 'tl3 đề khớp script');
  const build = pick => { const l = P.map((p, i) => p[pick(i) ? 0 : 1]); return `var n, tong : integer; tb : real;\nbegin ${l[0]}; ${l[1]}; ${l[2]} ${l[3]}; ${l[4]}; ${l[5]}; ${l[6]} end`; };
  P.forEach((p, k) => eq(phase(build(i => i === k), null, {}, true), p[2], 'tl3 chỉ còn lỗi: ' + p[0]));
  let bad = P.map(p => p[2] !== 'OK'), runs = 0; const seq = [];
  for (;;) { runs++; const r = phase(build(i => bad[i]), null, {}, true); seq.push(r); if (r === 'OK') break; bad = bad.map((b, i) => b && P[i][2] !== r); }
  eq([runs, seq], [4, ['TV', 'CP', 'NN', 'OK']], 'tl3 số lần dịch'); ok(T3[1].options.find(o => o.id === T3[1].answer[0]).text === 'Lần ' + runs, 'tl3.2 đáp án');
  const r = parse(lex(build(i => i === 5 || i === 6)), true); eq(sem(r.s, r.vars).errs, ['assign n', 'undeclared dem'], 'tl3 hai lỗi ngữ nghĩa');
  let n = 12, t = 0, s = 0; while (n > 0 && s < 1e5) { t += n; s++; } ok(s === 1e5, 'tl3 lặp vô hạn'); n = 12; t = 0; while (n > 0) { t += n; n--; } ok(n === 0 && !isFinite(t / n), 'tl3 thêm n := n - 1 thì chia cho 0'); }

console.log(`\n${pass} đúng, ${fails.length} sai`); if (fails.length) { console.error(fails.join('\n')); process.exit(1); }
