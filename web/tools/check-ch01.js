/* Kiểm đáp án đề nâng cao Bài 1 (design/ch01-nang-cao.md):  node web/tools/check-ch01.js
   Câu về C (q24, q25, q32, tl2) biên dịch thật bằng gcc trong thư mục tạm; thiếu gcc thì bỏ qua và báo rõ. */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path');
const { spawnSync } = require('child_process');
let pass = 0, fail = 0, skip = 0;
function check(name, got, want) {
  const g = JSON.stringify(got), w = JSON.stringify(want);
  if (g === w) pass++; else { fail++; console.error(`SAI  ${name}\n     được ${g}\n     cần  ${w}`); }
}

/* ---- Mô hình ba ngôn ngữ ----
   Trình biên dịch "N>D[T]": dịch N sang D, bản thân đang ở dạng T.
   Trình thông dịch "I:N[T]": chạy chương trình viết bằng N, bản thân ở dạng T.
   Chương trình thường "P:tên[T]". */
const form = x => x.match(/\[(.+)\]$/)[1];
const withForm = (x, t) => x.replace(/\[.+\]$/, `[${t}]`);
const comp = x => { const m = x.match(/^(\w+)>(\w+)\[/); return m && { from: m[1], to: m[2] }; };
const interp = x => { const m = x.match(/^I:(\w+)\[/); return m && m[1]; };
/* x chạy được trên máy m không (trực tiếp, hoặc qua chuỗi trình thông dịch có trong kho) */
function runs(x, m, kho, seen = []) {
  if (form(x) === m) return true;
  if (seen.includes(x)) return false;
  return kho.some(i => interp(i) === form(x) && runs(i, m, kho, seen.concat(x)));
}
/* một lần dịch: trả về mọi sản phẩm mới có thể tạo từ kho */
function step(kho, may) {
  const out = new Set();
  for (const c of kho) {
    const k = comp(c);
    if (!k || !may.some(m => runs(c, m, kho))) continue;
    for (const s of kho) if (form(s) === k.from) out.add(withForm(s, k.to));
  }
  return [...out].filter(x => !kho.includes(x));
}
function closure(kho, may) { for (let n; (n = step(kho, may)).length;) kho = kho.concat(n); return kho; }
/* số lần dịch ít nhất để có đích, tìm theo chiều rộng */
function minRuns(kho, may, goal) {
  let layer = [kho];
  for (let d = 0; d < 6; d++) {
    if (layer.some(k => k.includes(goal))) return d;
    layer = layer.flatMap(k => step(k, may).map(n => k.concat(n)));
  }
  return null;
}
const dich = (c, s) => { if (form(s) !== comp(c).from) throw new Error(`${c} không dịch được ${s}`); return withForm(s, comp(c).to); };

/* q20 */
const E = 'MUN>P[P]', S1 = 'MUN>P[MUN]', S2 = 'MUN>R[MUN]';
const r1 = dich(E, S2), r2 = dich(r1, S2), r3 = dich(r2, S1), r4 = dich(r1, S1);
check('q20', [r1, r2, r3, r4], ['MUN>R[P]', 'MUN>R[R]', 'MUN>P[R]', 'MUN>P[R]']);
check('q20 đủ E, S2 để tới R sau 2 lần', minRuns([E, S1, S2], ['P', 'R'], 'MUN>R[R]'), 2);

/* q21 */
const k21 = ['C>X[X]', 'L>X[C]', 'L>Y[L]'];
check('q21 số lần dịch', minRuns(k21, ['X', 'Y'], 'L>Y[Y]'), 3);
check('q21 nhiễu 2 = mới có bản chạy trên X', minRuns(k21, ['X', 'Y'], 'L>Y[X]'), 2);

/* q22 */
const k22 = ['C>A[A]', 'K>B[C]', 'K>VM[K]', 'I:VM[A]', 'P:k[K]', 'P:c[C]'];
const all22 = closure(k22, ['A', 'B']);
const can = (x, m) => all22.some(y => y.startsWith(x + '[') && runs(y, m, all22));
check('q22 đúng', [all22.includes('P:k[B]'), all22.includes('K>VM[B]'), can('P:k', 'A')], [true, true, true]);
check('q22 nhiễu', [can('P:c', 'B'), all22.some(y => interp(y) === 'VM' && runs(y, 'B', all22)), all22.includes('P:k[A]')], [false, false, false]);

/* q23: bản chạy = {sinh: kiểu mã nó sinh ra, than: kiểu mã của chính nó} */
const S = { sinh: 'moi' }, C0 = { sinh: 'cu', than: 'cu' };
const b = c => ({ sinh: S.sinh, than: c.sinh });
const C1 = b(C0), C2 = b(C1), C3 = b(C2);
check('q23 C1', C1, { sinh: 'moi', than: 'cu' });
check('q23 C2 = C3, C1 ≠ C2', [JSON.stringify(C2) === JSON.stringify(C3), JSON.stringify(C1) === JSON.stringify(C2)], [true, false]);

/* q25: phụ thuộc #include bắc cầu */
const inc = { 'main.c': ['ve.h'], 've.c': ['ve.h', 'mau.h'], 'diem.c': ['diem.h'], 'mau.c': ['mau.h'], 've.h': ['diem.h'], 'diem.h': [], 'mau.h': [] };
const uses = (f, h) => inc[f].some(x => x === h || uses(x, h));
const rebuild = h => Object.keys(inc).filter(f => f.endsWith('.c') && uses(f, h)).sort();
check('q25', rebuild('diem.h'), ['diem.c', 'main.c', 've.c']);

/* q26 */
const N = 200;
const cost = (e, lan = 1) => ({ BD: 40 * N + lan * e, TD: lan * 11 * e, LAI: 10 * N + lan * 4 * e });
const best = c => Object.keys(c).sort((x, y) => c[x] - c[y])[0];
check('q26a', [best(cost(1000)), cost(1000)], ['LAI', { BD: 9000, TD: 11000, LAI: 6000 }]);
const first = (p, q) => { for (let e = 1; ; e++) if (cost(e)[p] < cost(e)[q]) return e; };
check('q26b', [first('BD', 'LAI'), first('BD', 'TD'), first('LAI', 'TD')], [2001, 801, 286]);
check('q26c', [best(cost(1000, 5)), cost(1000, 5)], ['BD', { BD: 13000, TD: 55000, LAI: 22000 }]);

/* q27: máy chạy ngôn ngữ dòng lệnh nhỏ */
function run27(n, dichTruoc) {
  const loi4 = true, out = [];
  if (dichTruoc && loi4) return { out, loi: true };
  for (let pc = 1; pc <= 5; pc++) {
    if (pc === 2) out.push('bat dau');
    if (pc === 3 && n < 0) pc = 4;          // vòng lặp tăng thành 5
    else if (pc === 4) return { out, loi: true };
    if (pc === 5) out.push('xong');
  }
  return { out, loi: false };
}
check('q27 thông dịch thuần', [run27(-1, false), run27(7, false)], [{ out: ['bat dau', 'xong'], loi: false }, { out: ['bat dau'], loi: true }]);
check('q27 dịch trước', [run27(-1, true), run27(7, true)], [{ out: [], loi: true }, { out: [], loi: true }]);

/* q28 */
const dat = (goc, dai) => { const o = {}; let p = goc; for (const [m, d] of dai) { o[m] = p; p += d; } return o; };
const d1 = dat(1000, [['A', 120], ['B', 80], ['T', 50]]), d2 = dat(1000, [['A', 136], ['B', 80], ['T', 50]]);
check('q28', [d1.A + 40, d1.B + 24, d1.B + 60, d1.T + 10, d2.B + 24], [1040, 1144, 1180, 1210, 1160]);

/* tl1 */
const kt = ['C>M[M]', 'SEN0>M[C]', 'SEN>M[SEN0]', 'SEN>M[SEN]', 'SEN>N[SEN]'];
const sen = [dich('C>M[M]', 'SEN0>M[C]')];
sen.push(dich(sen[0], 'SEN>M[SEN0]'));
check('tl1 hai bước đầu', sen, ['SEN0>M[M]', 'SEN>M[M]']);
check('tl1 chỉ có S viết bằng SEN thì không dịch được', step(['C>M[M]', 'SEN>M[SEN]'], ['M']), []);
check('tl1 chuyển sang N', minRuns(['SEN>M[M]', 'SEN>N[SEN]'], ['M', 'N'], 'SEN>N[N]'), 2);
check('tl1 tổng số lần từ đầu tới N', minRuns(kt, ['M', 'N'], 'SEN>N[N]'), 4);

/* ---- Phần dùng gcc ---- */
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ch01-'));
const sh = (...a) => { const r = spawnSync(a[0], a.slice(1), { cwd: dir, encoding: 'utf8' }); return { ok: r.status === 0, out: (r.stdout || '').replace(/\r/g, ''), err: r.stderr || '' }; };
const w = files => Object.entries(files).forEach(([f, s]) => fs.writeFileSync(path.join(dir, f), s));
/* khâu đầu tiên thất bại: TXL, BD, LK; không khâu nào thì CHAY */
function khau(files) {
  w(files);
  const cs = Object.keys(files).filter(f => f.endsWith('.c'));
  for (const f of cs) if (!sh('gcc', '-E', f, '-o', f + '.i').ok) return ['TXL'];
  for (const f of cs) if (!sh('gcc', '-c', f, '-o', f + '.o').ok) return ['BD'];
  if (!sh('gcc', ...cs.map(f => f + '.o'), '-o', 'a.exe').ok) return ['LK'];
  return ['CHAY', sh(path.join(dir, 'a.exe')).out.trim()];
}
if (!sh('gcc', '--version').ok) { skip++; console.log('BỎ QUA: không có gcc, chưa kiểm q24, q32 (phần C), tl2'); }
else {
  const io = '#include <stdio.h>\n';
  check('q24-1 thiếu tệp header', khau({ 'm.c': '#include "cauhinh.h"\nint main(void){return 0;}\n' }), ['TXL']);
  check('q24-2 #define có ;', khau({ 'm.c': '#define N 5;\nint a[N];\nint main(void){return 0;}\n' }), ['BD']);
  check('q24-3 hai định nghĩa', khau({ 'm.c': 'int dem = 0;\nint main(void){return dem;}\n', 'n.c': 'int dem = 0;\n' }), ['LK']);
  check('q24-4 hàm static', khau({ 'm.c': 'int doi(int);\nint main(void){return doi(1);}\n', 'n.c': 'static int doi(int x){return -x;}\n' }), ['LK']);
  const t5 = khau({ 'm.c': io + 'double nua(double);\nint main(void){printf("%.1f\\n", nua(9.0));return 0;}\n', 'n.c': 'int nua(int x){return x/2;}\n' });
  check('q24-5 lệch kiểu giữa hai tệp', [t5[0], t5[1] !== '4.5' && t5[1] !== '4.0'], ['CHAY', true]);
  check('q24-6 macro thiếu ngoặc', khau({ 'm.c': io + '#define BP(x) x*x\nint main(void){printf("%d\\n", BP(1+2));return 0;}\n' }), ['CHAY', '5']);
  check('q32 C', khau({ 'm.c': io + 'int main(void){printf("%d %d %d %d %d %d", 7/2, -7%3, 3>2>1, 2+3*4, 10-4-3, 2^3);return 0;}\n' }), ['CHAY', '3 -1 0 14 3 1']);
  const py = sh('python', '-c', 'print(7/2, -7%3, 3>2>1, 2+3*4, 10-4-3, 2**3)');
  if (py.out) check('q32 Python', py.out.trim(), '3.5 2 True 14 3 8'); else { skip++; console.log('BỎ QUA: không có python'); }

  /* tl2 */
  const kho = {
    'kho.h': '#define GIOI_HAN 3\nint them(int x);\nint tong(void);\n',
    'kho.c': '#include "kho.h"\nstatic int o[GIOI_HAN];\nstatic int n = 0;\nint them(int x) {\n  if (n == GIOI_HAN) return 0;\n  o[n++] = x;\n  return 1;\n}\nint tong(void) {\n  int s = 0;\n  for (int i = 0; i < n; i++) s += o[i];\n  return s;\n}\n',
    'main.c': io + '#include "kho.h"\nint main(void) {\n  for (int i = 1; i <= 5; i++) them(i * i);\n  printf("%d\\n", tong());\n  return 0;\n}\n'
  };
  const cc = f => check('tl2 biên dịch ' + f, sh('gcc', '-c', f).ok, true);
  const chay = () => { check('tl2 liên kết', sh('gcc', 'main.o', 'kho.o', '-o', 'k.exe').ok, true); return sh(path.join(dir, 'k.exe')).out.trim(); };
  w(kho); cc('main.c'); cc('kho.c');
  check('tl2 kết quả đầu', chay(), '14');
  const ten = o => sh('nm', o).out.split('\n').map(l => l.trim().split(/\s+/).slice(-2)).filter(x => x.length === 2);
  const loc = (o, loai) => ten(o).filter(([t]) => loai.test(t)).map(x => x[1].replace(/^_/, '')).filter(x => /^(main|them|tong|printf|n|o)$/.test(x)).sort();
  check('tl2 main.o', [loc('main.o', /^[TDB]$/), loc('main.o', /^U$/).filter(x => x !== 'printf')], [['main'], ['them', 'tong']]);
  check('tl2 kho.o', [loc('kho.o', /^[TDB]$/), loc('kho.o', /^[db]$/), loc('kho.o', /^U$/)], [['them', 'tong'], ['n', 'o'], []]);
  check('tl2 sau tiền xử lý hết GIOI_HAN', /GIOI_HAN/.test(sh('gcc', '-E', 'kho.c').out), false);
  w({ 'kho.h': kho['kho.h'].replace('3', '5') }); cc('main.c');
  check('tl2 chỉ dịch lại main.c', chay(), '14');
  cc('kho.c');
  check('tl2 dịch lại cả hai', chay(), '55');
  const trung = { 'kho.h': kho['kho.h'], 'main.c': kho['main.c'].replace('int main', 'int n = 0;\nint main') };
  w(trung); cc('main.c'); cc('kho.c');
  check('tl2 main.c có n riêng, kho.c còn static', chay(), '14');
  w({ 'kho.c': kho['kho.c'].replace('static int n', 'int n') }); cc('kho.c');
  check('tl2 bỏ static thì trùng tên', sh('gcc', 'main.o', 'kho.o', '-o', 'k.exe').ok, false);
}
fs.rmSync(dir, { recursive: true, force: true });

/* ---- Đối chiếu file dữ liệu với kết quả tính ---- */
global.window = {};
require('../data/_registry.js'); global.DATA = window.DATA; require('../data/ch01.js');
const qs = DATA.chapters[1].questions, Q = id => qs.find(q => q.id === 'ch1-' + id);
const picked = q => q.options.filter(o => q.answer.includes(o.id)).map(o => o.text);
const cells = id => Object.values(Q(id).answer);
check('dữ liệu: 32 câu + 2 tự luận', [qs.filter(q => !q.essay).length, qs.filter(q => q.essay).length], [32, 2]);
check('dữ liệu q20', cells('q20'), [r1, r2, r3, r4].flatMap(x => [comp(x).to, form(x)]));
check('dữ liệu q21', picked(Q('q21')), [String(minRuns(k21, ['X', 'Y'], 'L>Y[Y]'))]);
check('dữ liệu q22', ['a', 'b', 'c', 'd', 'e', 'f'].map(o => Q('q22').answer.includes(o)),
  [all22.includes('P:k[B]'), all22.includes('K>VM[B]'), can('P:k', 'A'), can('P:c', 'B'),
    all22.some(y => interp(y) === 'VM' && runs(y, 'B', all22)), all22.includes('P:k[A]')]);
check('dữ liệu q24', cells('q24'), ['TXL', 'BD', 'LK', 'LK', 'CHAY', 'CHAY']);
check('dữ liệu q25', picked(Q('q25'))[0].match(/\w+\.c/g).sort(), rebuild('diem.h'));
const p26 = Q('q26').parts.map(picked);
check('dữ liệu q26', [p26[0][0], p26[1][0], p26[2][0].startsWith('Compiler nhanh nhất')], ['Lai', String(first('BD', 'LAI')), true]);
check('dữ liệu q27', Q('q27').answer, ['a', 'b', 'c']);
check('dữ liệu q28', cells('q28'), [d1.A + 40, d1.B + 24, d1.B + 60, d1.T + 10, d2.B + 24].map(String));
check('dữ liệu q32', Q('q32').answer, ['a', 'b', 'c']);
/* các bước dịch viết trong lời giải: "X  dịch  Y  được  Z" */
const ma = s => s.replace(/\s*→\s*/, '>').replace(/\s+\[/, '[');
for (const id of ['q21', 'tl1']) {
  const b = [...(Q(id).solution || Q(id).explanation).matchAll(/Lần \d: (.+?\])\s+dịch\s+(.+?\])\s+được\s+(.+?\])/g)].map(m => m.slice(1).map(ma));
  check('dữ liệu lời giải ' + id + ' số bước', b.length, id === 'q21' ? 3 : 4);
  for (const [c, s, r] of b) check('dữ liệu lời giải ' + id + ' ' + r, dich(c, s), r);
}
check('dữ liệu tl2 in ra', picked(Q('tl2').parts[1]), ['14, rồi 14']);

console.log(`\n${pass} đúng, ${fail} sai, ${skip} bỏ qua`);
process.exit(fail ? 1 : 0);
