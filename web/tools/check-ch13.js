/* Kiểm tra lại toàn bộ đáp án tính toán & mô phỏng máy ngăn xếp của web/data/ch13.js:
   node web/tools/check-ch13.js */
'use strict';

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

if (fails.length) {
  console.error('\nLỖI (' + fails.length + '):\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log('\nOK – mọi đáp án tính toán Bài 13 đều khớp máy ảo ngăn xếp.');
