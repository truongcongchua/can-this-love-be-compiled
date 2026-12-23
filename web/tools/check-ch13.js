/* Kiểm tra lại toàn bộ đáp án tính toán & mô phỏng máy ngăn xếp của web/data/ch13.js:
   node web/tools/check-ch13.js */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path');
const { execFile, execFileSync, spawnSync } = require('child_process');

const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); else console.log('  ok  ' + m); };
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m} (got ${JSON.stringify(a)}, expected ${JSON.stringify(b)})`);

// Máy ảo ngăn xếp KPL theo Slides/unit13.pdf tr.11-15, 29-31 (ngữ nghĩa PC khớp Ví dụ 2 tr.33)
function runVM(program, inputs = [], maxSteps = 50000) {
  const s = new Array(2000).fill(0);
  let t = -1, b = 0, pc = 0, inIdx = 0, steps = 0;
  const output = [];
  const trace = [];
  const base = p => { let c = b; while (p-- > 0) c = s[c + 3]; return c; };

  while (steps < maxSteps) {
    if (pc < 0 || pc >= program.length) throw new Error('PC ngoài phạm vi: ' + pc);
    const [op, p = 0, q = 0] = program[pc];
    const curPC = pc++;
    steps++;
    switch (op) {
      case 'LA': t++; s[t] = base(p) + q; break;
      case 'LV': t++; s[t] = s[base(p) + q]; break;
      case 'LC': t++; s[t] = p; break;
      case 'LI': s[t] = s[s[t]]; break;
      case 'INT': t += p; break;
      case 'DCT': t -= p; break;
      case 'J': pc = p; break;
      case 'FJ': if (s[t] === 0) pc = p; t--; break;
      case 'HL':
        trace.push({ pc: curPC, op, b, t, stack: s.slice(0, t + 1) });
        return { s, b, t, pc: curPC, output, steps, trace };
      case 'ST': s[s[t - 1]] = s[t]; t -= 2; break;
      case 'CALL':
        s[t + 2] = b; s[t + 3] = pc; s[t + 4] = base(p);
        b = t + 1; pc = q;
        break;
      case 'EP': t = b - 1; pc = s[b + 2]; b = s[b + 1]; break;
      case 'EF': t = b; pc = s[b + 2]; b = s[b + 1]; break;
      case 'RC': case 'RI': s[s[t]] = inputs[inIdx++]; t--; break;
      case 'WRC': output.push(String.fromCharCode(s[t])); t--; break;
      case 'WRI': output.push(s[t]); t--; break;
      case 'WLN': output.push('\n'); break;
      case 'AD': t--; s[t] = s[t] + s[t + 1]; break;
      case 'SB': t--; s[t] = s[t] - s[t + 1]; break;
      case 'ML': t--; s[t] = s[t] * s[t + 1]; break;
      case 'DV': t--; s[t] = Math.trunc(s[t] / s[t + 1]); break;
      case 'NEG': s[t] = -s[t]; break;
      case 'CV': s[t + 1] = s[t]; t++; break;
      case 'EQ': t--; s[t] = s[t] === s[t + 1] ? 1 : 0; break;
      case 'NE': t--; s[t] = s[t] !== s[t + 1] ? 1 : 0; break;
      case 'GT': t--; s[t] = s[t] > s[t + 1] ? 1 : 0; break;
      case 'LT': t--; s[t] = s[t] < s[t + 1] ? 1 : 0; break;
      case 'GE': t--; s[t] = s[t] >= s[t + 1] ? 1 : 0; break;
      case 'LE': t--; s[t] = s[t] <= s[t + 1] ? 1 : 0; break;
      default: throw new Error('Lệnh không hợp lệ: ' + op);
    }
    trace.push({ pc: curPC, op, p, q, b, t, stack: s.slice(0, t + 1) });
  }
  throw new Error('Vượt quá số bước tối đa (lặp vô hạn)');
}

console.log('Kiểm tra Bài 13 – Sinh mã đích:');

// 1. Ví dụ 2 trên slide tr.32-33 (Factorial)
const ex2 = [
  ['J', 22], ['J', 2], ['INT', 5], ['LV', 0, 4], ['LC', 0], ['EQ'], ['FJ', 11],
  ['LA', 0, 0], ['LC', 1], ['ST'], ['J', 21],
  ['LA', 0, 0], ['LV', 0, 4], ['INT', 4], ['LV', 0, 4], ['LC', 1], ['SB'],
  ['DCT', 5], ['CALL', 1, 1], ['ML'], ['ST'], ['EF'],
  ['INT', 4], ['WLN'], ['INT', 4], ['LC', 5], ['DCT', 5], ['CALL', 0, 1], ['WRI'], ['HL']
];
const rEx2 = runVM(ex2);
eq(rEx2.output, ['\n', 120], 'Slide tr.33: Factorial(5) = 120');
eq(rEx2.t, 3, 'Slide tr.33: T cuối = 3');

// 2. q07: s[4]=10, s[5]=3, SB -> T=4, s[4]=7
const rQ07 = runVM([['INT', 4], ['LC', 10], ['LC', 3], ['SB'], ['HL']]);
eq([rQ07.t, rQ07.s[4]], [4, 7], 'q07: SB trên [10, 3] ra T=4, s[4]=7');

// 3. q08: RI (địa chỉ) và WRI (giá trị)
const rQ08 = runVM([['INT', 5], ['LA', 0, 4], ['RI'], ['LV', 0, 4], ['WRI'], ['HL']], [42]);
eq(rQ08.output, [42], 'q08: LA+RI rồi LV+WRI đọc và in đúng 42');

// 4. q16: a=8, b=3, c=2 -> LA 0,6; LV 0,4; LV 0,5; LC 2; ML; SB; NEG; ST -> c=-2, T=6
const rQ16 = runVM([
  ['INT', 7],
  ['LA', 0, 4], ['LC', 8], ['ST'],
  ['LA', 0, 5], ['LC', 3], ['ST'],
  ['LA', 0, 6], ['LC', 2], ['ST'],
  ['LA', 0, 6], ['LV', 0, 4], ['LV', 0, 5], ['LC', 2], ['ML'], ['SB'], ['NEG'], ['ST'],
  ['HL']
]);
eq([rQ16.s[6], rQ16.t], [-2, 6], 'q16: c = -(8 - 3*2) = -2, T = 6');

// 5. q17: z := -x + (y - 4) * 3 với x=5, y=10 -> 13
const rQ17 = runVM([
  ['INT', 7],
  ['LA', 0, 4], ['LC', 5], ['ST'],
  ['LA', 0, 5], ['LC', 10], ['ST'],
  ['LA', 0, 6], ['LV', 0, 4], ['NEG'], ['LV', 0, 5], ['LC', 4], ['SB'], ['LC', 3], ['ML'], ['AD'], ['ST'],
  ['LV', 0, 6], ['WRI'], ['HL']
]);
eq(rQ17.output, [13], 'q17: z = -5 + (10 - 4)*3 = 13');

// 6. q18: While x > 0 Do Begin s := s + x; x := x - 2 End (bắt đầu ở 10, L2 = 25)
const rQ18 = runVM([
  ['INT', 6], ['LA', 0, 4], ['LC', 7], ['ST'], ['LA', 0, 5], ['LC', 0], ['ST'],
  ['J', 10], ['INT', 0], ['INT', 0],
  ['LV', 0, 4], ['LC', 0], ['GT'], ['FJ', 25],
  ['LA', 0, 5], ['LV', 0, 5], ['LV', 0, 4], ['AD'], ['ST'],
  ['LA', 0, 4], ['LV', 0, 4], ['LC', 2], ['SB'], ['ST'],
  ['J', 10],
  ['LV', 0, 5], ['WRI'], ['LV', 0, 4], ['WRI'], ['HL']
]);
eq(rQ18.output, [16, -1], 'q18: While x=7 ra s=16, x=-1 (L2=25)');

// 7. q19: For i := 5 to 3 do s := s + i (i=0, s=10, T=5) -> (5, 10, 5)
const rQ19 = runVM([
  ['INT', 6], ['LA', 0, 4], ['LC', 0], ['ST'], ['LA', 0, 5], ['LC', 10], ['ST'],
  ['LA', 0, 4], ['CV'], ['LC', 5], ['ST'],
  ['CV'], ['LI'], ['LC', 3], ['LE'], ['FJ', 28],
  ['LA', 0, 5], ['LV', 0, 5], ['LV', 0, 4], ['AD'], ['ST'],
  ['CV'], ['CV'], ['LI'], ['LC', 1], ['AD'], ['ST'], ['J', 11],
  ['DCT', 1], ['HL']
]);
eq([rQ19.s[4], rQ19.s[5], rQ19.t], [5, 10, 5], 'q19: For 5 to 3 ra i=5, s=10, T=5');

// 8. q20: Update(a, VAR b) với k=3, b := a + b + k (a=10, b=5 -> 18)
const rQ20 = runVM([
  ['J', 14], ['J', 2], ['INT', 7],
  ['LA', 0, 6], ['LC', 3], ['ST'], // k := 3
  ['LV', 0, 5], ['LV', 0, 4], ['LV', 0, 5], ['LI'], ['AD'], ['LV', 0, 6], ['AD'], ['ST'], // 6..13? Wait: index check!
  ['EP']
].slice(0, 0).concat([
  ['J', 15], ['J', 2], ['INT', 7],
  ['LA', 0, 6], ['LC', 3], ['ST'],
  ['LV', 0, 5], ['LV', 0, 4], ['LV', 0, 5], ['LI'], ['AD'], ['LV', 0, 6], ['AD'], ['ST'],
  ['EP'],
  ['INT', 5], ['LA', 0, 4], ['LC', 5], ['ST'],
  ['INT', 4], ['LC', 10], ['LA', 0, 4], ['DCT', 6], ['CALL', 0, 1],
  ['LV', 0, 4], ['WRI'], ['HL']
]));
eq(rQ20.output, [18], 'q20: Update(10, VAR b=5) với k=3 ra b=18');

// 9. q21: IncBy(VAR x, d) -> n=10, Call IncBy(n, n+1) -> 21
const rQ21 = runVM([
  ['J', 10], ['J', 2], ['INT', 6],
  ['LV', 0, 4], ['LV', 0, 4], ['LI'], ['LV', 0, 5], ['AD'], ['ST'], ['EP'],
  ['INT', 5], ['LA', 0, 4], ['LC', 10], ['ST'],
  ['INT', 4], ['LA', 0, 4], ['LV', 0, 4], ['LC', 1], ['AD'], ['DCT', 6], ['CALL', 0, 1],
  ['LV', 0, 4], ['WRI'], ['HL']
]);
eq(rQ21.output, [21], 'q21: Call IncBy(10, 11) ra n=21');

// 10. q23: a - b - c đúng (5) vs đảo genSB (7)
const rQ23Ok = runVM([
  ['INT', 7], ['LA', 0, 4], ['LC', 10], ['ST'], ['LA', 0, 5], ['LC', 4], ['ST'], ['LA', 0, 6], ['LC', 1], ['ST'],
  ['LV', 0, 4], ['LV', 0, 5], ['SB'], ['LV', 0, 6], ['SB'], ['WRI'], ['HL']
]);
const rQ23Bug = runVM([
  ['INT', 7], ['LA', 0, 4], ['LC', 10], ['ST'], ['LA', 0, 5], ['LC', 4], ['ST'], ['LA', 0, 6], ['LC', 1], ['ST'],
  ['LV', 0, 4], ['LV', 0, 5], ['LV', 0, 6], ['SB'], ['SB'], ['WRI'], ['HL']
]);
eq([rQ23Ok.output[0], rQ23Bug.output[0]], [5, 7], 'q23: a-b-c đúng=5, đảo genSB=7');

// 11. q24: SumTo(2) với s=10 (CALL 1,1 -> 13; CALL 0,1 -> 4)
const makeSumTo = recP => [
  ['J', 22], ['J', 2], ['INT', 5], ['LV', 0, 4], ['LC', 0], ['EQ'], ['FJ', 11],
  ['LA', 0, 0], ['LV', 1, 4], ['ST'], ['J', 21],
  ['LA', 0, 0], ['LV', 0, 4], ['INT', 4], ['LV', 0, 4], ['LC', 1], ['SB'],
  ['DCT', 5], ['CALL', recP, 1], ['AD'], ['ST'], ['EF'],
  ['INT', 5], ['LA', 0, 4], ['LC', 10], ['ST'],
  ['INT', 4], ['LC', 2], ['DCT', 5], ['CALL', 0, 1], ['WRI'], ['HL']
];
eq(runVM(makeSumTo(1)).output, [13], 'q24: SumTo(2) với CALL 1,1 = 13');
eq(runVM(makeSumTo(0)).output, [4], 'q24: SumTo(2) với lỗi CALL 0,1 = 4');

// 12. q25: Swap(VAR u, VAR v) đúng (a=3, b=9 -> 9, 3, T=5)
const rQ25 = runVM([
  ['J', 17], ['J', 2], ['INT', 7],
  ['LA', 0, 6], ['LV', 0, 4], ['LI'], ['ST'],             // t := u
  ['LV', 0, 4], ['LV', 0, 5], ['LI'], ['ST'],             // u := v
  ['LV', 0, 5], ['LV', 0, 6], ['ST'],                     // v := t
  ['EP'], ['HL'], ['HL'],
  ['INT', 6], ['LA', 0, 4], ['LC', 3], ['ST'], ['LA', 0, 5], ['LC', 9], ['ST'],
  ['INT', 4], ['LA', 0, 4], ['LA', 0, 5], ['DCT', 6], ['CALL', 0, 1],
  ['HL']
]);
eq([rQ25.s[4], rQ25.s[5], rQ25.t], [9, 3, 5], 'q25: Swap(3, 9) chuẩn ra a=9, b=3, T=5');

// 13. q26: For 4 downto 1 -> s=10, v=0; và dịch 3AC (t1 := a + b; if t1 < c goto L1)
const rQ26a = runVM([
  ['INT', 6], ['LA', 0, 5], ['LC', 0], ['ST'],
  ['LA', 0, 4], ['CV'], ['LC', 4], ['ST'],
  ['CV'], ['LI'], ['LC', 1], ['GE'], ['FJ', 25],
  ['LA', 0, 5], ['LV', 0, 5], ['LV', 0, 4], ['AD'], ['ST'],
  ['CV'], ['CV'], ['LI'], ['LC', 1], ['SB'], ['ST'], ['J', 8],
  ['DCT', 1], ['LV', 0, 5], ['WRI'], ['LV', 0, 4], ['WRI'], ['HL']
]);
eq(rQ26a.output, [10, 0], 'q26(a): For 4 downto 1 ra s=10, v=0');

const makeQ26c = (a, b, c, cmpOp, swapOperands = false) => [
  ['INT', 8], ['LA', 0, 4], ['LC', a], ['ST'], ['LA', 0, 5], ['LC', b], ['ST'], ['LA', 0, 6], ['LC', c], ['ST'],
  ['LA', 0, 7], ['LV', 0, 4], ['LV', 0, 5], ['AD'], ['ST'],
  swapOperands ? ['LV', 0, 6] : ['LV', 0, 7],
  swapOperands ? ['LV', 0, 7] : ['LV', 0, 6],
  [cmpOp], ['FJ', 22],
  ['LC', 0], ['WRI'], ['J', 24],
  ['LC', 99], ['WRI'], ['HL']
];
eq(runVM(makeQ26c(3, 4, 10, 'GE')).output, [99], 'q26(c) đúng: 7 < 10 nhảy L1');
eq(runVM(makeQ26c(6, 4, 10, 'GE')).output, [0], 'q26(c) đúng: 10 < 10 sai, không nhảy');
eq(runVM(makeQ26c(6, 4, 10, 'LT', true)).output, [99], 'q26(c) nhiễu d (c < t1; FJ): sai biên khi t1 = c vẫn nhảy L1');

// 14. tl1: While + If-Else chia trừ lặp
const makeTl1 = (a, b) => [
  ['INT', 7], ['LA', 0, 4], ['LC', a], ['ST'], ['LA', 0, 5], ['LC', b], ['ST'],
  ['LA', 0, 6], ['LC', 0], ['ST'],
  ['LV', 0, 4], ['LV', 0, 5], ['GE'], ['FJ', 25],
  ['LA', 0, 4], ['LV', 0, 4], ['LV', 0, 5], ['SB'], ['ST'],
  ['LA', 0, 6], ['LV', 0, 6], ['LC', 1], ['AD'], ['ST'], ['J', 10],
  ['LV', 0, 4], ['LC', 0], ['EQ'], ['FJ', 32],
  ['LV', 0, 6], ['WRI'], ['J', 35],
  ['LC', 1], ['NEG'], ['WRI'], ['HL']
];
eq(runVM(makeTl1(13, 4)).output, [-1], 'tl1: (13, 4) -> -1');
eq(runVM(makeTl1(12, 4)).output, [3], 'tl1: (12, 4) -> 3');

// 15. tl2: For i := 1 to n do s := s + i * 2 (n=2 -> 6, n=4 -> 20)
const makeTl2 = nVal => [
  ['INT', 7], ['LA', 0, 4], ['LC', nVal], ['ST'], ['LA', 0, 6], ['LC', 0], ['ST'],
  ['LA', 0, 5], ['CV'], ['LC', 1], ['ST'],
  ['CV'], ['LI'], ['LV', 0, 4], ['LE'], ['FJ', 30],
  ['LA', 0, 6], ['LV', 0, 6], ['LV', 0, 5], ['LC', 2], ['ML'], ['AD'], ['ST'],
  ['CV'], ['CV'], ['LI'], ['LC', 1], ['AD'], ['ST'], ['J', 11],
  ['DCT', 1], ['LV', 0, 6], ['WRI'], ['HL']
];
const rTl2 = runVM(makeTl2(2));
eq([rTl2.output[0], rTl2.t], [6, 6], 'tl2: n=2 ra s=6, T=6');
eq(runVM(makeTl2(4)).output, [20], 'tl2: n=4 ra s=20');
const snap10 = rTl2.trace.find(x => x.pc === 10);
eq([snap10.t, snap10.stack[7]], [7, 5], 'tl2: sau 10: ST có T=7, s[7]=5 (addr i)');

// 16. tl3: Demo AddMul(VAR a, k) -> x=4, AddMul(x, 3) -> 13
const rTl3 = runVM([
  ['J', 15], ['J', 2], ['INT', 7],
  ['LA', 0, 6], ['LV', 0, 4], ['LI'], ['LV', 0, 5], ['ML'], ['ST'],
  ['LV', 0, 4], ['LV', 0, 6], ['LC', 1], ['AD'], ['ST'], ['EP'],
  ['INT', 5], ['LA', 0, 4], ['LC', 4], ['ST'],
  ['INT', 4], ['LA', 0, 4], ['LC', 3], ['DCT', 6], ['CALL', 0, 1],
  ['LV', 0, 4], ['WRI'], ['HL']
]);
eq([rTl3.output[0], rTl3.t], [13, 4], 'tl3: AddMul(4, 3) in 13, T=4');
const snapInt7 = rTl3.trace.find(x => x.pc === 2);
eq([snapInt7.b, snapInt7.t, snapInt7.stack[6], snapInt7.stack[7], snapInt7.stack[8], snapInt7.stack[9], snapInt7.stack[10]],
   [5, 11, 0, 24, 0, 4, 3], 'tl3: sau INT 7 có B=5, T=11, DL=0, RA=24, SL=0, a=4, k=3');

// 17. tl4: Pow(3) với b=2 (CALL 1,1 -> 8; CALL 0,1 -> 12; snapshot Pow(0) B=26, T=30)
const makeTl4 = recP => [
  ['J', 22], ['J', 2], ['INT', 5], ['LV', 0, 4], ['LC', 0], ['EQ'], ['FJ', 11],
  ['LA', 0, 0], ['LC', 1], ['ST'], ['J', 21],
  ['LA', 0, 0], ['LV', 1, 4], ['INT', 4], ['LV', 0, 4], ['LC', 1], ['SB'],
  ['DCT', 5], ['CALL', recP, 1], ['ML'], ['ST'], ['EF'],
  ['INT', 5], ['LA', 0, 4], ['LC', 2], ['ST'],
  ['INT', 4], ['LC', 3], ['DCT', 5], ['CALL', 0, 1], ['WRI'], ['HL']
];
const rTl4Ok = runVM(makeTl4(1));
eq(rTl4Ok.output, [8], 'tl4: Pow(3) với CALL 1,1 = 8');
eq(runVM(makeTl4(0)).output, [12], 'tl4: Pow(3) với lỗi CALL 0,1 = 12');
const snapPow0 = rTl4Ok.trace.find(x => x.pc === 9);
eq([snapPow0.b, snapPow0.t, snapPow0.stack[26], snapPow0.stack[8], snapPow0.stack[15], snapPow0.stack[22], snapPow0.stack[29]],
   [26, 30, 1, 0, 0, 0, 0], 'tl4: trước EF của Pow(0) có B=26, T=30, RV=1 và mọi SL=0');

/* ======================= Đề nâng cao: q27–q38, tl5, tl6 (design/ch13-nang-cao.md) ======================= */
/* ---------- Dữ liệu thật trong web/data/ch13.js ---------- */
global.window = global;
for (const f of ['_registry.js', 'ch13.js']) require('vm').runInThisContext(fs.readFileSync(path.join(__dirname, '../data', f), 'utf8'), { filename: f });
const Q = Object.fromEntries(DATA.allQuestions().map(q => [q.id.replace('ch13-', ''), q]));
const cells = id => Object.keys(Q[id].answer).map(k => k.split('|').map(Number)).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(([r, c]) => Q[id].answer[r + '|' + c]);
const strs = a => a.flat(9).map(String);
const blocks = t => t.split('```').filter((_, i) => i % 2).map(x => x.trim());

/* ---------- Máy ảo cho đoạn mã rời ---------- */
const A = txt => txt.trim().split(/\s*[;\n]\s*/).map(l => { const [o, r] = l.replace(/^\d+:\s*/, '').split(/\s+/); return [o, ...(r ? r.split(',').map(Number) : [])]; });
function run(code, { init = [], T = -1, start = 0, watch, max = 20000 } = {}) {
  const s = init.slice(); let t = T, b = 0, pc = start, n = 0, maxT = t; const out = [];
  const base = p => { let c = b; while (p-- > 0) c = s[c + 3]; return c; };
  const bin = f => { t--; s[t] = +f(s[t], s[t + 1]); };
  const F = { AD: (x, y) => x + y, SB: (x, y) => x - y, ML: (x, y) => x * y, DV: (x, y) => { if (!y) throw new Error('chia 0'); return Math.trunc(x / y); },
    EQ: (x, y) => x === y, NE: (x, y) => x !== y, GT: (x, y) => x > y, LT: (x, y) => x < y, GE: (x, y) => x >= y, LE: (x, y) => x <= y };
  while (pc < code.length) {
    if (++n > max) return { loop: true, out };
    const [op, p, q] = code[pc], at = pc++;
    if (F[op]) bin(F[op]);
    else switch (op) {
      case 'LA': s[++t] = base(p) + q; break; case 'LV': s[++t] = s[base(p) + q]; break;
      case 'LC': s[++t] = p; break; case 'LI': s[t] = s[s[t]]; break;
      case 'INT': t += p; break; case 'DCT': t -= p; break; case 'J': pc = p; break;
      case 'FJ': if (s[t] === 0) pc = p; t--; break; case 'HL': pc = Infinity; break;
      case 'ST': s[s[t - 1]] = s[t]; t -= 2; break;
      case 'CALL': s[t + 2] = b; s[t + 3] = pc; s[t + 4] = base(p); b = t + 1; pc = q; break;
      case 'EP': t = b - 1; pc = s[b + 2]; b = s[b + 1]; break; case 'EF': t = b; pc = s[b + 2]; b = s[b + 1]; break;
      case 'WRI': out.push(s[t--]); break; case 'WLN': break;
      case 'NEG': s[t] = -s[t]; break; case 'CV': s[t + 1] = s[t]; t++; break;
      default: throw new Error('lệnh lạ ' + op);
    }
    maxT = Math.max(maxT, t);
    if (watch) watch({ at, op, p, q, b, t, s });
  }
  return { s, t, b, out, maxT, n };
}
const show = c => c.map(([o, ...a]) => o + (a.length ? ' ' + a.join(',') : ''));

/* ---------- Bộ dịch KPL rút gọn (chỉ INTEGER, mảng) ---------- */
function compile(src, { noDCT = false, at = 0, vars } = {}) {
  const tk = src.replace(/\(\*.*?\*\)/gs, ' ').match(/\(\.|\.\)|:=|<=|>=|!=|[A-Za-z]\w*|\d+|[-+*\/=<>():;,.]/g); let i = 0;
  const pk = () => (tk[i] || '').toUpperCase(), eat = x => { if (pk() !== x) throw new Error(`cần ${x}, gặp ${tk[i]} (${i})`); i++; }, is = x => pk() === x && (i++, true);
  const code = [], e = (...a) => code.push(a) - 1, here = () => at + code.length;
  const J = op => { const k = e(op, -1); return () => { code[k][1] = here(); }; };
  let sc = { up: null, sym: {}, size: 4 };
  const find = n => { let p = 0; for (let c = sc; c; c = c.up, p++) if (c.sym[n]) return [c.sym[n], p]; throw new Error('chưa khai báo ' + n); };
  const name = () => tk[i++].toUpperCase();
  const type = () => { if (is('ARRAY')) { eat('(.'); const n = +tk[i++]; eat('.)'); eat('OF'); const el = type(); return { n, el, size: n * el.size }; } eat('INTEGER'); return { size: 1 }; };
  function lval() {
    const n = name(), [o, p] = find(n);
    if (o.k === 'func') { e('LA', p - 1, 0); if (p !== 1) throw new Error('gán tên hàm ngoài thân'); return; }
    e(o.k === 'ref' ? 'LV' : 'LA', p, o.off); let ty = o.ty;
    while (ty && ty.el && pk() === '(.') { eat('(.'); expr(); eat('.)'); e('LC', 1); e('SB'); e('LC', ty.el.size); e('ML'); e('AD'); ty = ty.el; }
  }
  function args(o) {
    e('INT', 4); const k = o.ps.length;
    if (k) { eat('('); o.ps.forEach((r, j) => { if (j) eat(','); r ? lval() : expr(); }); eat(')'); }
    e('DCT', 4 + k);
  }
  function factor() {
    if (is('(')) { expr(); eat(')'); return; }
    if (/^\d/.test(pk())) { e('LC', +tk[i++]); return; }
    const [o, p] = find(pk());
    if (o.k === 'func') { i++; args(o); e('CALL', p, o.at); return; }
    if (o.ty && o.ty.el) { lval(); e('LI'); return; }
    i++; e('LV', p, o.off); if (o.k === 'ref') e('LI');
  }
  const term = () => { factor(); while (pk() === '*' || pk() === '/') { const o = tk[i++]; factor(); e(o === '*' ? 'ML' : 'DV'); } };
  const expr = () => { const neg = is('-'); if (!neg) is('+'); term(); if (neg) e('NEG'); while (pk() === '+' || pk() === '-') { const o = tk[i++]; term(); e(o === '+' ? 'AD' : 'SB'); } };
  const cond = () => { expr(); const o = tk[i++]; expr(); e({ '=': 'EQ', '!=': 'NE', '<': 'LT', '>': 'GT', '<=': 'LE', '>=': 'GE' }[o]); };
  function st() {
    if (is('BEGIN')) { do st(); while (is(';')); eat('END'); }
    else if (is('IF')) { cond(); const f = J('FJ'); eat('THEN'); st(); if (is('ELSE')) { const g = J('J'); f(); st(); g(); } else f(); }
    else if (is('WHILE')) { const l = here(); cond(); const f = J('FJ'); eat('DO'); st(); e('J', l); f(); }
    else if (is('FOR')) { lval(); e('CV'); eat(':='); expr(); e('ST'); const l = here(); e('CV'); e('LI'); eat('TO'); expr(); e('LE'); const f = J('FJ'); eat('DO'); st();
      e('CV'); e('CV'); e('LI'); e('LC', 1); e('AD'); e('ST'); e('J', l); f(); if (!noDCT) e('DCT', 1); }
    else if (is('CALL')) { const n = name(); if (n === 'WRITEI') { eat('('); expr(); eat(')'); e('WRI'); } else if (n === 'WRITELN') e('WLN'); else { const [o, p] = find(n); args(o); e('CALL', p, o.at); } }
    else if (/^[A-Z]/.test(pk()) && !['END', 'ELSE'].includes(pk())) { lval(); eat(':='); expr(); e('ST'); }
  }
  function block(end) {
    if (is('VAR')) while (/^[A-Z]/.test(pk()) && !['PROCEDURE', 'FUNCTION', 'BEGIN'].includes(pk())) { const n = [name()]; while (is(',')) n.push(name()); eat(':'); const ty = type(); eat(';'); n.forEach(x => { sc.sym[x] = { k: 'var', off: sc.size, ty }; sc.size += ty.size; }); }
    const j = J('J');
    while (pk() === 'PROCEDURE' || pk() === 'FUNCTION') {
      const fn = tk[i++].toUpperCase() === 'FUNCTION', o = { k: fn ? 'func' : 'proc', ps: [], at: here() }; sc.sym[name()] = o; sc = { up: sc, sym: {}, size: 4 };
      if (is('(')) { do { const r = is('VAR'); const n = name(); eat(':'); type(); o.ps.push(r); sc.sym[n] = { k: r ? 'ref' : 'val', off: sc.size++ }; } while (is(';')); eat(')'); }
      if (fn) { eat(':'); type(); } eat(';'); block(fn ? 'EF' : 'EP'); eat(';'); sc = sc.up;
    }
    j(); e('INT', sc.size); st(); e(end);
  }
  if (vars) { Object.entries(vars).forEach(([n, off]) => { sc.sym[n] = typeof off === 'number' ? { k: 'var', off, ty: { size: 1 } } : off; }); st(); return code; }
  eat('PROGRAM'); name(); eat(';'); block('HL'); return code;
}
const progs = [];                                       // chương trình đầy đủ, để kiểm bằng Semantics 4
// KPL không cho khai báo gộp "A, B : INTEGER" nên tách ra trước khi dịch
const split = src => src.replace(/(\w+(?:, \w+)+) : ([^;]*);/g, (_, n, ty) => n.split(', ').map(x => `${x} : ${ty};`).join(' '));
const go = (src, o = {}) => { src = split(src); progs.push(src); return run(compile(src, o), o); };

console.log('Kiểm bộ dịch bằng Ví dụ 2 trên slide (tr.32-33)');
const slide = 'PROGRAM FACT; FUNCTION F(N : INTEGER) : INTEGER; BEGIN IF N = 0 THEN F := 1 ELSE F := N * F(N - 1) END; BEGIN CALL WRITELN; CALL WRITEI(F(5)) END.';
eq(show(compile(slide)), 'J 22;J 2;INT 5;LV 0,4;LC 0;EQ;FJ 11;LA 0,0;LC 1;ST;J 21;LA 0,0;LV 0,4;INT 4;LV 0,4;LC 1;SB;DCT 5;CALL 1,1;ML;ST;EF;INT 4;WLN;INT 4;LC 5;DCT 5;CALL 0,1;WRI;HL'.split(';'), 'mã sinh ra trùng 30 dòng tr.33');

console.log('q27: dịch ngược');
{
  const v = { A: 4, B: 5 }, L = s => show(compile(s, { at: 10, vars: v }));
  const goal = 'LV 0,4;LV 0,5;NE;FJ 30;LV 0,4;LV 0,5;GT;FJ 24;LA 0,4;LV 0,4;LV 0,5;SB;ST;J 29;LA 0,5;LV 0,5;LV 0,4;SB;ST;J 10'.split(';');
  const o = { a: 'WHILE A != B DO IF A > B THEN A := A - B ELSE B := B - A', b: 'WHILE A != B DO BEGIN IF A > B THEN A := A - B; B := B - A END',
    c: 'IF A != B THEN IF A > B THEN A := A - B ELSE B := B - A', d: 'WHILE A = B DO IF A > B THEN A := A - B ELSE B := B - A' };
  eq(Object.keys(o).map(k => JSON.stringify(L(o[k])) === JSON.stringify(goal)), [true, false, false, false], 'chỉ (a) sinh đúng đoạn mã');
  const r = run([...Array(10).fill(['HL']), ...compile(o.a, { at: 10, vars: v })], { init: [0, 0, 0, 0, 18, 12], T: 5, start: 10 });
  eq([r.s[4], r.s[5], r.t], [6, 6, 5], 'chạy với a=18, b=12');
}

console.log('q28: chuyển tiếp tham số');
{
  const P = b => `PROGRAM RELAY; VAR G : INTEGER; PROCEDURE SHOW(V : INTEGER); BEGIN CALL WRITEI(V) END; PROCEDURE RESET(VAR R : INTEGER); BEGIN R := 0 END;
    PROCEDURE OUTER(VAR X : INTEGER; Y : INTEGER); VAR W : INTEGER; PROCEDURE INNER(Z : INTEGER); BEGIN ${b} END; BEGIN CALL INNER(1) END; BEGIN CALL OUTER(G, 2) END.`;
  const arg = b => { const src = P(b); progs.push(src); const c = compile(src), i = c.findIndex((x, k) => x[0] === 'INT' && x[1] === 4 && k > 0), j = c.findIndex((x, k) => k > i && x[0] === 'DCT'); return show(c.slice(i + 1, j)).join(';') + ' | ' + show([c[j + 1]])[0].split(',')[0]; };
  eq(['CALL RESET(X)', 'CALL SHOW(X)', 'CALL RESET(Y)', 'CALL SHOW(Z)', 'CALL RESET(G)'].map(arg),
    ['LV 1,4 | CALL 2', 'LV 1,4;LI | CALL 2', 'LA 1,5 | CALL 2', 'LV 0,4 | CALL 2', 'LA 2,4 | CALL 2'], '5 lời gọi trong INNER');
}

console.log('q29: FOR tính lại cận mỗi vòng');
{
  const f = (n, b) => go(`PROGRAM LOOPS; VAR I, N, D : INTEGER; BEGIN N := ${n}; D := 0; ${b}; CALL WRITEI(D); CALL WRITEI(I) END.`).out;
  eq(f(6, 'FOR I := 1 TO N DO BEGIN D := D + 1; N := N - 1 END'), [3, 4], 'hàng 1');
  eq(f(5, 'FOR I := 1 TO N DO BEGIN D := D + 1; I := I + 1 END'), [3, 7], 'hàng 2');
  eq(f(1, 'FOR I := 1 TO N DO BEGIN D := D + 1; IF N < 4 THEN N := N + 2 END'), [5, 6], 'hàng 3');
  const frozen = (n, body) => { let d = 0, i, N = n; const lim = n; for (i = 1; i <= lim; i++) { d++; [i, N] = body(i, N); } return [d, i]; };
  eq([frozen(6, (i, n) => [i, n - 1]), frozen(5, (i, n) => [i + 1, n]), frozen(1, (i, n) => [i, n + 2])], [[6, 7], [3, 7], [1, 2]], 'bẫy: cận chỉ tính một lần');
}

console.log('q30: thứ tự tính khi hàm có tác dụng phụ');
{
  const f = b => go(`PROGRAM SIDE; VAR G : INTEGER; FUNCTION F(X : INTEGER) : INTEGER; BEGIN G := G + X; F := G * 2 END; BEGIN G := 5; ${b} END.`).out[0];
  eq([f('CALL WRITEI(G + F(1))'), f('CALL WRITEI(F(1) + G)'), f('BEGIN G := G - F(2); CALL WRITEI(G) END'), f('CALL WRITEI(F(1) - F(1))')], [17, 18, -9, -2], '4 lệnh');
}

console.log('q31: cân bằng ngăn xếp');
{
  // hàm ở 1: J 2; INT 5; LA 0,0; LV 0,4; ST; EF. Đoạn cần xét nằm sau hàm.
  const pre = A('J 7;J 2;INT 5;LA 0,0;LV 0,4;ST;EF');
  const cls = txt => {
    const seg = A(txt).map(x => (x[0] === 'J' || x[0] === 'FJ') ? [x[0], x[1] + 7] : x), d = new Set(); let low = 99;
    for (const v of [0, 1, 2, 5]) { const r = run([...pre, ...seg], { init: [0, 0, 0, 0, v, v + 1], T: 5, watch: w => { if (w.b === 0 && w.at >= 7) low = Math.min(low, w.t); } }); d.add(r.t - 5); }
    if (d.size > 1) return 'LECH'; const x = [...d][0]; return x > 0 ? 'DU' : x < 0 ? 'THIEU' : 'OK';
  };
  eq(['LA 0,4;LV 0,5;CV;ML;ST', 'LV 0,4;LC 1;AD;ST', 'LV 0,4;CV;FJ 4;WRI', 'INT 4;LV 0,4;DCT 5;CALL 0,1', 'LV 0,4;FJ 5;LA 0,5;LC 1;ST'].map(cls), ['OK', 'THIEU', 'LECH', 'DU', 'OK'], '5 đoạn');
}

console.log('q32: SL, DL khi gọi ngược lên');
{
  const src = `PROGRAM TREE; PROCEDURE P(N : INTEGER); VAR U : INTEGER; PROCEDURE Q(K : INTEGER); BEGIN U := U + K; IF K > 1 THEN CALL P(K - 1) END; BEGIN U := N; CALL Q(N); CALL WRITEI(U) END; VAR0 BEGIN CALL P(2) END.`
    .replace('VAR0', '').replace('PROGRAM TREE;', 'PROGRAM TREE; VAR G : INTEGER;');
  const fr = []; const r = go(src, { watch: w => { if (w.op === 'CALL') fr.push([w.b, w.s[w.b + 1], w.s[w.b + 3], 'p=' + w.p]); } });
  eq(fr, [[5, 0, 0, 'p=0'], [11, 5, 5, 'p=0'], [16, 11, 0, 'p=2'], [22, 16, 16, 'p=0']], '[B, DL, SL] của P(2), Q(2), P(1), Q(1)');
  eq(r.out, [2, 4], 'in U của P(1) rồi P(2)');
}

console.log('q33: phần tử mảng hai chiều');
{
  const src = 'PROGRAM MATRIX; VAR M : ARRAY (. 3 .) OF ARRAY (. 4 .) OF INTEGER; I, J, X : INTEGER; BEGIN I := 2; J := 3; M(. 2 .)(. 3 .) := 77; X := M(. I .)(. J .); CALL WRITEI(X) END.';
  const c = compile(src), k = show(c).lastIndexOf('LA 0,18');
  eq(show(c.slice(k, k + 16)), 'LA 0,18;LA 0,4;LV 0,16;LC 1;SB;LC 4;ML;AD;LV 0,17;LC 1;SB;LC 1;ML;AD;LI;ST'.split(';'), 'mã của x := m(.i.)(.j.)');
  const r = go(src); eq([r.out[0], r.s[10]], [77, 77], 'm(.2.)(.3.) nằm ở s[10]');
}

console.log('q34: lời gọi lồng trong đối số');
{
  const src = 'PROGRAM NEST; FUNCTION F(A : INTEGER; B : INTEGER) : INTEGER; VAR Z : INTEGER; BEGIN Z := A * B; F := A + Z END; BEGIN CALL WRITEI(F(1, 2) * F(3, F(4, 5))) END.';
  const c = [], x = []; const r = go(src, { watch: w => { if (w.op === 'CALL') c.push([w.b, w.s[w.b + 1], w.s[w.b + 3]]); if (w.op === 'EF') x.push([w.t, w.s[w.t]]); } });
  eq(c, [[4, 0, 0], [10, 0, 0], [5, 0, 0]], '[B, DL, SL] theo thứ tự gọi F(1,2), F(4,5), F(3,24)');
  eq(x, [[4, 3], [10, 24], [5, 75]], '[T, s[T]] sau mỗi EF'); eq(r.out, [225], 'in ra');
}

console.log('q35: AND, OR đoản mạch');
{
  // a@4, b@5; E1: b != 0; E2: a / b > 2; S: in 1. Ngoài S không in gì.
  const E1 = 'LV 0,5;LC 0;NE', E2 = 'LV 0,4;LV 0,5;DV;LC 2;GT', S = 'LC 1;WRI';
  const asm = parts => { const lab = {}, c = []; for (const p of parts.join(';').split(';')) { if (/^\w+:$/.test(p)) lab[p.slice(0, -1)] = c.length; else c.push(p); } return A(c.map(x => x.replace(/^(FJ|J) (L\d*)$/, (_, o, l) => o + ' ' + lab[l])).join(';')); };
  const T = (parts, vals) => vals.map(([a, b]) => { try { const r = run(asm(parts), { init: [0, 0, 0, 0, a, b], T: 5 }); return r.out.join('') + (r.t !== 5 ? `T${r.t - 5}` : ''); } catch (e) { return e.message; } });
  const vals = [[9, 3], [4, 3], [9, 0]], AND = ['1', '', ''];
  eq(T([E1, 'FJ L', E2, 'FJ L', S, 'L:'], vals), AND, 'AND (a) đúng');
  eq(T([E1, E2, 'ML', 'FJ L', S, 'L:'], vals), ['1', '', 'chia 0'], 'AND nhân: không đoản mạch');
  eq(T([E1, 'FJ L1', E2, 'L1:', 'FJ L', S, 'L:'], vals).join('|') !== AND.join('|'), true, 'AND nhiễu: FJ L1 đã lấy mất giá trị');
  eq(T([E1, 'FJ L1', 'J L', 'L1:', E2, 'FJ L', S, 'L:'], vals).join('|') !== AND.join('|'), true, 'AND nhiễu: đảo nhánh');
  // OR với E1: a = 0, E2: b = 0
  const O1 = 'LV 0,4;LC 0;EQ', O2 = 'LV 0,5;LC 0;EQ', ov = [[0, 0], [0, 1], [1, 0], [1, 1]], OR = ['1', '1', '1', ''], good = p => T(p, ov).join('|') === OR.join('|');
  eq([[O1, 'FJ L1', 'J L2', 'L1:', O2, 'FJ L3', 'L2:', S, 'L3:'], [O1, 'FJ L1', O2, 'FJ L3', 'L1:', S, 'L3:'], [O1, 'FJ L3', 'J L2', O2, 'FJ L3', 'L2:', S, 'L3:'], [O1, 'FJ L1', S, 'L1:', O2, 'FJ L3', S, 'L3:']].map(good), [true, false, false, false], 'OR: chỉ (a) đúng');
  console.log('  ghi nhận OR nhiễu cuối:', T([O1, 'FJ L1', S, 'L1:', O2, 'FJ L3', S, 'L3:'], ov));
  // dạng để lại giá trị trên đỉnh
  const V = (p, vs = [[1, 1], [1, 0], [0, 1], [0, 0]]) => vs.map(([a, b]) => { const r = run(asm(p), { init: [0, 0, 0, 0, a, b], T: 5 }); return [r.t - 5, r.s[r.t]]; });
  const v1 = 'LV 0,4', v2 = 'LV 0,5';
  eq(V([v1, 'FJ L1', v2, 'J L2', 'L1:', 'LC 0', 'L2:']), [[1, 1], [1, 0], [1, 0], [1, 0]], 'giá trị AND: đúng');
  eq(V([v1, 'CV', 'FJ L', v2, 'L:']), [[2, 1], [2, 0], [1, 0], [1, 0]], 'nhiễu CV: lệch ngăn xếp');
  eq(V([v1, 'CV', 'FJ L', 'DCT 1', v2, 'L:']), [[1, 1], [1, 0], [1, 0], [1, 0]], 'CV có DCT 1 cũng đúng (không đưa vào phương án)');
  eq(V([v1, 'FJ L', v2, 'L:']), [[1, 1], [1, 0], [0, 1], [0, 0]], 'nhiễu thiếu LC 0');
  eq(V([v1, 'FJ L1', v2, 'L1:', 'LC 0']), [[2, 0], [2, 0], [1, 0], [1, 0]], 'nhiễu thiếu J L2');
}

console.log('q36: bỏ biến tạm khi dịch từ mã ba địa chỉ (s@4, i@5, t1@6)');
{
  const st = [0, 0, 0, 0, 20, 3, 0], f = c => { const r = run(A(c), { init: st, T: 6 }); return [r.s[4], r.t]; };
  eq(f('LA 0,6;LV 0,5;LV 0,5;ML;ST;LA 0,4;LV 0,6;LV 0,4;SB;ST'), [-11, 6], 'dịch thẳng t1 := i*i; s := t1 - s');
  eq(f('LA 0,4;LV 0,5;LV 0,5;ML;LV 0,4;SB;ST'), [-11, 6], 'bỏ t1 (đúng)');
  eq(f('LA 0,4;LV 0,4;LV 0,5;LV 0,5;ML;SB;ST'), [11, 6], 'nhiễu: s - i*i');
  eq(f('LV 0,5;LV 0,5;ML;LV 0,4;SB;LA 0,4;ST')[0], 20, 'nhiễu: địa chỉ sau giá trị, s không đổi');
  eq([f('LA 0,4;LV 0,5;LV 0,5;ML;ST;LV 0,4;SB;ST')[0] !== -11], [true], 'nhiễu: ST giữa chừng');
  eq([A('LA 0,6;LV 0,5;LV 0,5;ML;ST;LA 0,4;LV 0,6;LV 0,4;SB;ST').length, A('LA 0,4;LV 0,5;LV 0,5;ML;LV 0,4;SB;ST').length], [10, 7], 'số lệnh');
  // t1 := i*i; i := i+1; s := s + t1
  const g = c => { const r = run(A(c), { init: st, T: 6 }); return [r.s[4], r.s[5]]; };
  eq(g('LA 0,6;LV 0,5;LV 0,5;ML;ST;LA 0,5;LV 0,5;LC 1;AD;ST;LA 0,4;LV 0,4;LV 0,6;AD;ST'), [29, 4], 'giữ t1');
  eq(g('LA 0,5;LV 0,5;LC 1;AD;ST;LA 0,4;LV 0,4;LV 0,5;LV 0,5;ML;AD;ST'), [36, 4], 'thay t1 sau khi i đổi: sai');
}

console.log('q37: bộ sinh mã quên DCT 1 sau FOR');
{
  const V = 'VAR I, J, S : INTEGER;';
  const one = `PROGRAM ONE; VAR I, K, S : INTEGER; BEGIN S := 0; K := 0; WHILE K < 5 DO BEGIN FOR I := 1 TO 3 DO S := S + I; K := K + 1 END; CALL WRITEI(S) END.`;
  let a = go(one), b = go(one, { noDCT: true }); eq([a.out, b.out, b.t - a.t], [[30], [30], 5], '(a) FOR nằm trong WHILE 5 vòng ở Main: đúng, lỗi, số ô thừa');
  const proc = `PROGRAM TWO; VAR S, K : INTEGER; PROCEDURE P; VAR I : INTEGER; BEGIN FOR I := 1 TO 3 DO S := S + I END; BEGIN S := 0; K := 0; WHILE K < 5 DO BEGIN CALL P; K := K + 1 END; CALL WRITEI(S) END.`;
  a = go(proc); b = go(proc, { noDCT: true }); eq([a.out, b.out, a.t, b.t], [[30], [30], 5, 5], '(b) FOR trong thủ tục gọi 5 lần');
  const two = `PROGRAM THREE; ${V} BEGIN S := 0; FOR I := 1 TO 2 DO FOR J := 1 TO 3 DO S := S + 1; CALL WRITEI(S); CALL WRITEI(I); CALL WRITEI(J) END.`;
  a = go(two); b = go(two, { noDCT: true }); eq([a.out, b.out], [[6, 3, 4], [3, 1, 5]], '(c) [S, I, J] của hai FOR lồng nhau: đúng, lỗi');
}

console.log('q38: đọc ngăn xếp để suy ra cấu trúc');
{
  const src = `PROGRAM M; VAR G : INTEGER; PROCEDURE B; VAR T : INTEGER; BEGIN T := G END;
    PROCEDURE A; VAR X, Y, Z : INTEGER; PROCEDURE D; VAR V, W : INTEGER; BEGIN V := 8; W := Y; CALL B END; PROCEDURE C; VAR R, Q : INTEGER; BEGIN R := 6; Q := 7; CALL D END; BEGIN X := 1; Y := 2; Z := 3; CALL C END;
    BEGIN G := 9; CALL A END.`;
  const fr = []; let dump; go(src, { watch: w => { if (w.op === 'CALL') fr.push([w.b, w.s[w.b + 1], w.s[w.b + 3], w.p]); if (w.op === 'ST') dump = [w.b, w.t, w.s.slice(0, w.t + 1).map(x => x === undefined ? '?' : x)]; if (w.op === 'EP') dump = dump; } });
  eq(fr, [[5, 0, 0, 0], [12, 5, 5, 0], [18, 12, 5, 1], [24, 18, 0, 2]], '[B, DL, SL, p] của A, C, D, B');
  const c = compile(src); eq([show(c).includes('LV 1,5'), show(c).includes('LV 1,4')], [true, true], 'D đọc s[10] bằng LV 1,5; B đọc s[4] bằng LV 1,4');
  let snap; run(c, { watch: w => { if (w.op === 'ST' && w.b === 24) snap = [w.b, w.t, Array.from({ length: w.t + 1 }, (_, i) => w.s[i] === undefined ? '?' : w.s[i])]; } });
  console.log('  ngăn xếp:', JSON.stringify(snap));
}

console.log('tl5: FOR + hàm lồng đệ quy');
const TL5 = m => `PROGRAM REPORT; VAR T : INTEGER; PROCEDURE ADD(N : INTEGER); VAR I : INTEGER; FUNCTION TAM(K : INTEGER) : INTEGER; BEGIN IF K = 0 THEN TAM := 0 ELSE TAM := N + TAM(K - 1) END; BEGIN FOR I := 1 TO ${m} DO T := T + TAM(I) END; BEGIN T := 0; CALL ADD(3); CALL WRITEI(T) END.`;
{
  const c = compile(TL5(2)); show(c).forEach((x, i) => console.log('    ' + i + ': ' + x));
  let snap; const r = go(TL5(2), { watch: w => { if (w.op === 'ST' && w.b === 21 && !snap) snap = [w.at, w.b, w.t, w.s.slice(0, w.t + 1)]; } });
  eq([r.out, r.maxT], [[9], 34], 'in ra, T lớn nhất'); console.log('  TAM(0) lần đầu trước EF:', JSON.stringify(snap));
  eq([1, 2, 3, 4, 7].map(m => run(compile(TL5(m))).maxT), [1, 2, 3, 4, 7].map(m => 20 + 7 * m), 'T lớn nhất = 20 + 7m');
}

console.log('tl6: FOR theo danh sách giá trị (n@4, p@5, s@6)');
{
  const init = [0, 0, 0, 0, 4, 0, 0], S0 = 'LA 0,6;LV 0,6;LV 0,5;AD;ST', e = ['LC 2', 'LV 0,4;LC 1;AD', 'LV 0,5;LC 3;ML'], n = 3;
  const copy = S => A(e.map(x => `LA 0,5;${x};ST;${S}`).join(';'));
  const counter = S => {
    const lines = ['LC 1', 'L0:'], lab = {}, c = [];
    e.forEach((x, k) => { if (k < n - 1) lines.push('CV', 'LC ' + (k + 1), 'EQ', 'FJ N' + (k + 1)); lines.push('LA 0,5', ...x.split(';'), 'ST'); if (k < n - 1) lines.push('J BODY', `N${k + 1}:`); });
    lines.push('BODY:', ...S.split(';'), 'LC 1', 'AD', 'CV', 'LC ' + n, 'LE', 'FJ END', 'J L0', 'END:', 'DCT 1');
    lines.forEach(l => { if (/:$/.test(l)) lab[l.slice(0, -1)] = c.length; else c.push(l); });
    return A(c.map(x => x.replace(/^(FJ|J) (\w+)$/, (_, o, l) => o + ' ' + lab[l])).join(';'));
  };
  let r = run(copy(S0), { init, T: 6 }); eq([r.s[5], r.s[6], r.t], [15, 22, 6], '(1) chép thân: p, s, T');
  const code = counter(S0), tr = [];
  r = run(code, { init, T: 6, watch: w => { if (w.op === 'ST' && w.at === 28) tr.push([w.s[5], w.s[6]]); } });
  eq([r.s[5], r.s[6], r.t, tr], [15, 22, 6, [[2, 2], [5, 7], [15, 22]]], '(2) bộ đếm trên ngăn xếp');
  // thân thành thủ tục ẩn: biến của chương trình bao quanh tăng p thêm 1
  const hid = A('J 9;J 2;INT 4;LA 1,6;LV 1,6;LV 1,5;AD;ST;EP;' + e.map(x => `LA 0,5;${x};ST;CALL 0,1`).join(';'));
  r = run(hid, { init, T: 6 }); eq([r.s[5], r.s[6], r.t], [15, 22, 6], '(2) cách thủ tục ẩn');
  // chèn "LV 0,4;DCT 1" (2 lệnh, vô hại) để thân dài m = 5, 7, 9, 11, 13 rồi đếm lệnh thật
  const ms = [0, 1, 2, 3, 4].map(k => 'LV 0,4;DCT 1;'.repeat(k) + S0);
  eq(ms.map(S => [copy(S).length, counter(S).length]), [[28, 37], [34, 39], [40, 41], [46, 43], [52, 45]], '(4) số lệnh [chép, bộ đếm] khi m = 5, 7, 9, 11, 13');
  eq(ms.map(S => [run(copy(S), { init, T: 6 }).s[6], run(counter(S), { init, T: 6 }).s[6]]).every(([a, b]) => a === 22 && b === 22), true, 'mọi độ dài thân vẫn ra s = 22');
}

console.log('Đối chiếu nội dung câu với kết quả đã tính');
{
  const v = { A: 4, B: 5 };
  eq(show(compile('WHILE A != B DO IF A > B THEN A := A - B ELSE B := B - A', { at: 10, vars: v })), blocks(Q.q27.stem)[0].split('\n').map(x => x.replace(/^\d+: /, '')), 'q27: đoạn mã trong đề');
  eq(cells('q28'), ['LV 1,4', 'LV 1,4;LI', 'LA 1,5', 'LV 0,4', 'LA 2,4', '2'], 'q28: ô đáp án');
  eq(cells('q29'), strs([[3, 4], [3, 7], [5, 6]]), 'q29: ô đáp án');
  eq(cells('q30'), strs([17, 18, -9, -2]), 'q30: ô đáp án');
  eq(cells('q31'), ['OK', 'THIEU', 'LECH', 'DU', 'OK'], 'q31: ô đáp án');
  eq(cells('q32'), strs([[5, 0, 0], [11, 5, 5], [16, 11, 0], [22, 16, 16]]), 'q32: ô đáp án');
  const q33 = Q.q33.code.replace(/\{\{(\w+)\}\}/g, (_, b) => Q.q33.blanks.find(x => x.id === b).answer).trim().split('\n');
  eq(q33, 'LA 0,18;LA 0,4;LV 0,16;LC 1;SB;LC 4;ML;AD;LV 0,17;LC 1;SB;LC 1;ML;AD;LI;ST'.split(';'), 'q33: mã sau khi điền');
  eq(cells('q38'), ['A', 'M', '0', '1', '2', 'LV 1,5', 'KHONG'], 'q38: ô đáp án');
  const t5 = []; for (const x of blocks(Q.tl5.explanation)[0].matchAll(/(\d+): ([A-Z]+(?: [\d,]+)?)/g)) t5[x[1]] = x[2];
  eq(t5, show(compile(TL5(2))), 'tl5: mã trong lời giải');
  // mọi chương trình KPL viết đầy đủ trong đề Bài 13 đều đưa qua Semantics 4
  const full = Object.values(Q).flatMap(q => blocks(q.stem)).filter(x => /^Program /.test(x) && /\bEnd\.$/.test(x) && !x.includes('...'));
  full.forEach(x => progs.push(x.toUpperCase()));
  // q15 có thân "...": thay bằng thân rỗng
  progs.push(blocks(Q.q15.stem)[0].toUpperCase().replace(/\.\.\./g, ''));
  console.log('  ' + (full.length + 1) + ' chương trình lấy từ đề');
}

const done = () => {
    if (fails.length) {
    console.error('\nLỖI (' + fails.length + '):\n- ' + fails.join('\n- '));
    process.exitCode = 1;
    return;
  }
  console.log('\nOK – mọi đáp án tính toán Bài 13 đều khớp máy ảo ngăn xếp.');
};
(async () => {
  console.log('Chương trình hợp lệ theo Semantics 4');
  if (spawnSync('gcc', ['--version']).status !== 0) { console.log('  BỎ QUA: không có gcc'); return done(); }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kpl13-')), d = path.join(__dirname, '../../5_Semantics_Part4'), x = path.join(dir, 'k.exe');
  execFileSync('gcc', ['-w', '-o', x, path.join(d, fs.readdirSync(d).find(f => /^semantics4.*\.c$/.test(f)))]);
  // chạy song song tối đa 4 tiến trình; quá 20 giây tính là lỗi, không bỏ qua
  const list = [...new Set(progs)], bad = []; let k = 0;
  const one = i => new Promise(res => {
    const f = path.join(dir, i + '.kpl'); fs.writeFileSync(f, list[i] + '\n');
    execFile(x, [f], { timeout: 20000 }, (er, so, se) => { if (er || /^\d+-\d+:/m.test(so + se)) { bad.push(i); console.log('  ', list[i].slice(0, 40), '→', er && er.killed ? 'QUÁ GIỜ' : (so + se).slice(0, 120)); } res(); });
  });
  await Promise.all([0, 1, 2, 3].map(async () => { while (k < list.length) await one(k++); }));
  // đối chứng: chương trình sai phải bị từ chối, để chắc chắn phép kiểm có tác dụng
  const ctl = await new Promise(res => { const f = path.join(dir, 'c.kpl'); fs.writeFileSync(f, 'PROGRAM C; VAR A, B : INTEGER; BEGIN END.\n'); execFile(x, [f], { timeout: 20000 }, (er, so, se) => res(/Missing ':'/.test(so + se))); });
  eq([list.length, bad.length, ctl], [list.length, 0, true], '[số chương trình, số bị từ chối, "VAR A, B" bị từ chối]');
  try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) { /* Windows còn giữ file .exe */ }
  done();
})();
