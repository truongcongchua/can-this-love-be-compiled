/* Kiểm phần tính toán trong "bài làm mẫu" (solution) của các bài tự luận:  node web/tools/check-loi-giai.js
   Đọc thẳng chữ trong solution: suy dẫn trái (Bài 3), bảng M và vết LL(1) (Bài 7), vòng lặp (Bài 11), mã tối ưu (Bài 12), khung gọi (Bài 13). */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
global.window = global;
const load = f => vm.runInThisContext(fs.readFileSync(path.join(__dirname, '..', 'data', f), 'utf8'), { filename: f });
load('_registry.js');
[3, 7, 11, 12, 13].forEach(n => load('ch' + String(n).padStart(2, '0') + '.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('  SAI', m); } };
const sol = id => DATA.allQuestions().find(q => q.id === id).solution;
const blocks = s => [...s.matchAll(/```\w*\n([\s\S]*?)\n```/g)].map(m => m[1]);

/* ---- suy dẫn: mỗi bước thay đúng ký hiệu không kết thúc trái nhất (hoặc phải nhất) ---- */
const gram = t => { const g = {}; t.trim().split('\n').forEach(l => { const [a, r] = l.split('→'); g[a.trim()] = r.split(' | ').map(x => x.trim() === 'ε' ? [] : x.trim().split(/\s+/)); }); return g; };
const kytu = s => s.replace(/\s/g, '').match(/[A-Z]'?|[^A-Z]/g) || [];
const cach = s => s.trim().split(/\s+/);
function suyDan(g, s, tach, dich, trai, ten) {
  const f = s.split('⇒').map(tach);
  let dung = f[f.length - 1].join('') === tach(dich).join('');
  for (let i = 1; i < f.length; i++) {
    const a = f[i - 1], idx = a.map((x, k) => g[x] ? k : -1).filter(k => k >= 0), k = trai ? idx[0] : idx[idx.length - 1];
    if (k == null || !g[a[k]].some(r => [...a.slice(0, k), ...r, ...a.slice(k + 1)].join(' ') === f[i].join(' '))) dung = false;
  }
  ok(dung, ten);
  return f.map(x => x.join(' ')).join('|');
}
const haiCay = (g, id, tach, dich, ds) => { const r = ds.map((d, i) => suyDan(g, d, tach, dich, true, id + ' suy dẫn ' + (i + 1))); ok(new Set(r).size === r.length, id + ': các suy dẫn khác nhau'); };
{
  const so = gram('S → - A | A\nA → B . B | B\nB → C B | C\nC → ' + [...'0123456789'].join(' | ')), b = blocks(sol('ch3-tl1'));
  suyDan(so, b[0], kytu, '-40.25', true, 'ch3-tl1 trái'); suyDan(so, b[1], kytu, '-40.25', false, 'ch3-tl1 phải');
  const dong = (id, k) => blocks(sol(id))[k].split('\n').map(l => l.replace(/^\(\d\)\s*/, '').replace(/\s{3,}\(nhóm.*$/, ''));
  haiCay(gram('S → S S | ( S ) | ε'), 'ch3-tl2', kytu, '()()()', dong('ch3-tl2', 0));
  haiCay(gram('S → S S | a'), 'ch3-tl5(1)', kytu, 'aaa', dong('ch3-tl5', 0));
  haiCay(gram("S → a S'\nS' → S S' | ε"), 'ch3-tl5(3)', kytu, 'aaa', dong('ch3-tl5', 2));
  haiCay(gram('E → E - E | E * E | E ^ E | ( E ) | num'), 'ch3-tl6', cach, 'num - num - num', dong('ch3-tl6', 0));
  haiCay({ S: [cach('if E then S'), cach('if E then S else S'), cach('while E do S'), ['other']] }, 'ch3-tl7', cach, 'if E then while E do if E then other else other', [0, 1].map(k => blocks(sol('ch3-tl7'))[k].replace(/\n/g, ' ')));
  ok(((600 - (1 * (2 ** (3 ** 2)))) - 10) === 78, 'ch3-tl6 giá trị');
}

/* ---- LL(1): tính bảng rồi so với vết và bảng viết trong bài ---- */
function LL(t, S) {
  const g = gram(t), N = Object.keys(g), F = {}, W = {};
  N.forEach(n => { F[n] = new Set(); W[n] = new Set(); }); W[S].add('$');
  const first = a => { const r = new Set(); for (const x of a) { const fx = g[x] ? F[x] : new Set([x]); fx.forEach(y => y !== 'ε' && r.add(y)); if (!fx.has('ε')) return r; } r.add('ε'); return r; };
  for (let c = 1; c;) { c = 0; const add = (s, x) => { if (!s.has(x)) { s.add(x); c = 1; } };
    N.forEach(n => g[n].forEach(r => { first(r).forEach(x => add(F[n], x)); r.forEach((x, i) => { if (g[x]) { const f = first(r.slice(i + 1)); f.forEach(y => y !== 'ε' && add(W[x], y)); if (f.has('ε')) W[n].forEach(y => add(W[x], y)); } }); })); }
  const M = {}; N.forEach(n => g[n].forEach(r => { const f = first(r), put = x => (M[n + '|' + x] = M[n + '|' + x] || []).push(n + ' → ' + (r.join(' ') || 'ε')); f.forEach(x => x !== 'ε' && put(x)); if (f.has('ε')) W[n].forEach(put); }));
  const vet = w => { const st = [S, '#'], q = [...cach(w), '$'], out = [];
    for (let i = 0; i < 200; i++) { const x = st[0], a = q[0]; let h; const row = st.join(' ') + '|' + q.join(' ');
      if (x === '#' && a === '$') { out.push(row + '|nhận'); break; }
      if (g[x]) { const m = M[x + '|' + a]; if (!m) { out.push(row + '|lỗi ' + x + ' ' + a); break; } h = m[0]; st.shift(); const r = h.split(' → ')[1]; if (r !== 'ε') st.unshift(...r.split(' ')); }
      else if (x === a) { h = 'push'; st.shift(); q.shift(); } else { out.push(row + '|lỗi ' + x + ' ' + a); break; }
      out.push(row + '|' + h); }
    return out; };
  return { M, vet };
}
const docVet = b => b.split('\n').filter(l => /^\s*\d+\s*\|/.test(l)).map(l => { const c = l.split('|').map(x => x.trim().replace(/\s+/g, ' ')); return c[1] + '|' + c[2] + '|' + c[3].replace(/^lỗi:? M\[(.+), (.+?)\].*$/, 'lỗi $1 $2'); });
const vetDung = (L, w, b, ten) => { const x = docVet(b), y = L.vet(w); ok(x.length === y.length && x.every((r, i) => r === y[i]), ten + ' ' + (x.findIndex((r, i) => r !== y[i]) + 1)); };
/* Bảng: vị trí cột lấy theo dòng tiêu đề; mỗi ô thuộc cột bắt đầu gần nhất bên trái. */
function docBang(b, so) {
  const [h, ...rows] = b.split('\n'), cot = [...h.matchAll(/\S+/g)].map(m => [m[0], m.index]), M = {};
  rows.forEach(l => { const n = l.match(/^\S+/)[0]; for (const m of l.slice(n.length).matchAll(so ? /\((\d+)\)/g : /\S+ → (?:[^\s,]+ ?)+/g)) { const at = m.index + n.length, c = cot.filter(x => x[1] <= at + 1).pop()[0]; (M[n + '|' + c] = M[n + '|' + c] || []).push(so ? so[m[1] - 1] : m[0].trim()); } });
  return M;
}
const chuan = M => JSON.stringify(Object.keys(M).sort().map(k => [k, M[k].slice().sort()]));
const bangDung = (L, b, ten, so) => ok(chuan(docBang(b, so)) === chuan(L.M), ten + '\n' + chuan(docBang(b, so)) + '\n' + chuan(L.M));
{
  const E = LL("E → T E'\nE' → + T E' | ε\nT → F T'\nT' → * F T' | ε\nF → ( E ) | id", 'E');
  vetDung(E, '( id + id ) * id', blocks(sol('ch7-tl3'))[0], 'ch7-tl3 vết');
  const v = blocks(sol('ch7-tl6')); vetDung(E, 'id * + id', v[0], 'ch7-tl6(1)'); vetDung(E, '( )', v[1], 'ch7-tl6(2)');
  vetDung(LL("S → A S'\nS' → , A S' | ε\nA → id A'\nA' → = V | ε\nV → num | id", 'S'), 'id = num , id', blocks(sol('ch7-tl4')).pop(), 'ch7-tl4 vết');
  const b5 = blocks(sol('ch7-tl5')); bangDung(LL('S → A a | b\nA → b A | ε', 'S'), b5[0], 'ch7-tl5 bảng G'); bangDung(LL("S → a | b S'\nS' → A a | ε\nA → b A | ε", 'S'), b5[2], "ch7-tl5 bảng G'");
  const T7 = LL('S → A x | y B S\nA → a B | ε\nB → b S c | A d', 'S'), b7 = blocks(sol('ch7-tl7'));
  bangDung(T7, b7[0], 'ch7-tl7 bảng', ['S → A x', 'S → y B S', 'A → a B', 'A → ε', 'B → b S c', 'B → A d']);
  vetDung(T7, 'y b x c a d x', b7[1], 'ch7-tl7(3)'); vetDung(T7, 'y b a x c x', b7[2], 'ch7-tl7(4)');
  const b8 = blocks(sol('ch7-tl8')), dau = "P → k L O e\nL → i L'\nL' → , L | ε\n";
  bangDung(LL(dau + 'O → Q R\nQ → p | ε\nR → p q | ε', 'P'), b8[0], 'ch7-tl8 bảng', ['P → k L O e', "L → i L'", "L' → , L", "L' → ε", 'O → Q R', 'Q → p', 'Q → ε', 'R → p q', 'R → ε']);
  const T8 = LL(dau + "O → p O' | ε\nO' → p q | q | ε", 'P'); vetDung(T8, 'k i , i p q e', b8[1], 'ch7-tl8 vết 1'); vetDung(T8, 'k i p p e', b8[2], 'ch7-tl8 vết 2');
  ok(Object.values(T8.M).every(x => x.length === 1), 'ch7-tl8 văn phạm sửa là LL(1)');
}

/* ---- Bài 11 tl5 (3): bảng giá trị từng vòng, đích đúng và đích nhầm của continue ---- */
{
  const chay = nham => { let i = 0, x = 1; const v = []; for (;;) { i++; if (i === 5) { if (nham) continue; } else { if (x > 9) break; x += i; v.push([v.length + 1, i, x].join(' ')); } if (i >= 5) break; } return { i, x, v }; };
  const s = sol('ch11-tl5'), d = chay(false), n = chay(true);
  ok(blocks(s)[2].split('\n').slice(1).map(l => l.trim().split(/\s+/).join(' ')).join() === d.v.join(), 'ch11-tl5 bảng vòng');
  ok(s.includes('Kết quả `i = ' + d.i + '`, `x = ' + d.x + '`') && s.includes('Kết quả `i = ' + n.i + '`, `x = ' + n.x + '`'), 'ch11-tl5 kết quả');
}

/* ---- Bài 12 tl1: mã trong đề và mã sau tối ưu cho cùng res và mảng b ---- */
{
  const chay = (dong, nhan, n, a) => { const m = { n, a, b: {} }, val = t => { let x; if (/^-?\d+$/.test(t)) return +t; if ((x = t.match(/^(\w+)\[(\w+)\]$/))) return m[x[1]][val(x[2])]; return m[t]; };
    const tinh = e => { const p = e.split(/\s+/); return p.length === 1 ? val(p[0]) : p[1] === '+' ? val(p[0]) + val(p[2]) : val(p[0]) * val(p[2]); };
    for (let pc = 0, c = 0; pc < dong.length && c < 1000; c++) { let x; const l = dong[pc++];
      if ((x = l.match(/^if (\w+) >= (\w+) goto (\S+)$/))) { if (val(x[1]) >= val(x[2])) pc = nhan[x[3]]; } else if ((x = l.match(/^goto (\S+)$/))) pc = nhan[x[1]];
      else { x = l.match(/^(.+?) := (.+)$/); const v = tinh(x[2]), y = x[1].match(/^(\w+)\[(\w+)\]$/); if (y) m[y[1]][val(y[2])] = v; else m[x[1]] = v; } }
    return JSON.stringify([m.res, m.b]); };
  const doc = t => { const nhan = {}, d = t.split('\n').map((l, i) => { const x = l.match(/^(\(\d+\)|B\d+:)\s*(.*)$/); if (x) nhan[x[1].replace(':', '')] = i; return (x ? x[2] : l).trim(); }); return [d, nhan]; };
  const q = DATA.allQuestions().find(x => x.id === 'ch12-tl1'), g = doc(blocks(q.stem)[0]), t = doc(blocks(q.solution).pop());
  for (const a of [[], [5], [3, -1, 7], [0, 2, 4, 6]]) { const o = {}; a.forEach((x, i) => { o[4 * i] = x; }); ok(chay(...g, a.length, o) === chay(...t, a.length, o), 'ch12-tl1 mã tối ưu, n = ' + a.length); }
}

/* ---- Bài 13 tl3 (3): thanh ghi và khung ở các mốc ---- */
{
  const s = sol('ch13-tl3'), code = []; for (const m of blocks(s)[0].matchAll(/^\s*(\d+): (\w+)(?: (\d+)(?:,(\d+))?)?/gm)) code[m[1]] = [m[2], +m[3], +m[4]];
  const M = Array(60).fill(0); let b = 0, t = -1, pc = 0; const ra = [], base = p => { let x = b; while (p--) x = M[x + 3]; return x; }, moc = {};
  for (let i = 0; i < 500; i++) { const at = pc, [o, p, q] = code[pc++]; if (o === 'EP') moc.truoc = [b, t, M[4], M[11]];
    if (o === 'HL') break;
    ({ J() { pc = p; }, INT() { t += p; }, DCT() { t -= p; }, LA() { M[++t] = base(p) + q; }, LV() { M[++t] = M[base(p) + q]; }, LC() { M[++t] = p; }, LI() { M[t] = M[M[t]]; }, AD() { t--; M[t] += M[t + 1]; }, ML() { t--; M[t] *= M[t + 1]; }, ST() { M[M[t - 1]] = M[t]; t -= 2; },
      CALL() { M[t + 2] = b; M[t + 3] = pc; M[t + 4] = base(p); b = t + 1; pc = q; }, EP() { t = b - 1; pc = M[b + 2]; b = M[b + 1]; }, WRI() { ra.push(M[t--]); } })[o]();
    if (o === 'CALL') moc.call = [b, t, pc, ...M.slice(6, 11)]; if (at === 2) moc.int = [b, t, pc]; if (o === 'EP') moc.sau = [t, pc, b]; }
  const so = (re, n) => (s.match(re) || []).slice(1, n + 1).map(Number).join();
  ok(so(/CALL 0,1`:\*\* `B = (\d+)`, `T = (\d+)`, `PC = (\d+)`.*?DL = (\d+)`.*?RA = (\d+)`.*?SL = (\d+)`.*?`s\[9\] = (\d+)`.*?`s\[10\] = (\d+)`/, 8) === moc.call.join(), 'ch13-tl3 ngay sau CALL ' + moc.call);
  ok(so(/INT 7`:\*\* `B = (\d+)`, `T = (\d+)`, `PC = (\d+)`/, 3) === moc.int.join(), 'ch13-tl3 sau INT');
  ok(moc.truoc.join() === '5,11,13,12' && moc.sau.join() === '4,24,0' && ra.join() === '13', 'ch13-tl3 trước và sau EP');
}
console.log(`${pass} đúng, ${fail} sai`);
process.exit(fail ? 1 : 0);
