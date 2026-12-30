/* Kiểm tra toàn bộ đáp án tính toán, chia khối cơ bản, CFG, tối ưu mã và định dạng của Bài 12 (web/data/ch12.js):
   node web/tools/check-ch12.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');

const fails = [];
const ok = (c, m) => {
  if (!c) { fails.push(m); console.error('  FAIL ' + m); }
  else console.log('  ok  ' + m);
};

/* ---------- 1. Bộ phân tích Leader / Khối cơ bản / CFG ---------- */
function analyzeBlocks(lines) {
  // lines: mảng 1..N (chỉ số 0 ứng với dòng 1)
  const n = lines.length;
  const reasons = Array.from({ length: n + 1 }, () => new Set());
  const jumpTarget = new Array(n + 1).fill(null);
  const isJump = new Array(n + 1).fill(false);
  const isUncond = new Array(n + 1).fill(false);

  if (n >= 1) reasons[1].add('I');
  for (let i = 1; i <= n; i++) {
    const s = lines[i - 1].trim();
    const mUn = s.match(/^goto\s*\((\d+)\)$/i);
    const mCond = s.match(/^if\s+.+?\s+goto\s*\((\d+)\)$/i);
    if (mUn || mCond) {
      isJump[i] = true;
      isUncond[i] = !!mUn;
      const target = parseInt((mUn || mCond)[1], 10);
      jumpTarget[i] = target;
      if (target >= 1 && target <= n) reasons[target].add('II');
      if (i + 1 <= n) reasons[i + 1].add('III');
    }
  }

  const leaders = [];
  for (let i = 1; i <= n; i++) {
    if (reasons[i].size > 0) leaders.push(i);
  }
  const blocks = [];
  const lineToBlock = {};
  for (let b = 0; b < leaders.length; b++) {
    const start = leaders[b];
    const end = (b + 1 < leaders.length) ? leaders[b + 1] - 1 : n;
    const id = 'B' + (b + 1);
    blocks.push({ id, start, end });
    for (let k = start; k <= end; k++) lineToBlock[k] = id;
  }

  const edges = [];
  for (let b = 0; b < blocks.length; b++) {
    const blk = blocks[b];
    const last = blk.end;
    if (isJump[last]) {
      const dst = lineToBlock[jumpTarget[last]];
      if (dst) edges.push(blk.id + '->' + dst);
    }
    if (!isUncond[last] && b + 1 < blocks.length) {
      const fall = blocks[b + 1].id;
      const e = blk.id + '->' + fall;
      if (!edges.includes(e)) edges.push(e);
    }
  }

  const ruleCode = idx => {
    const r = reasons[idx];
    if (r.size === 0) return 'KHONG';
    const arr = [];
    if (r.has('I')) arr.push('I');
    if (r.has('II')) arr.push('II');
    if (r.has('III')) arr.push('III');
    return arr.join('+');
  };

  return { leaders, blocks, edges, ruleCode };
}

/* ---------- 2. Trình thông dịch mã ba địa chỉ (hỗ trợ :=, =, <<, mảng, if/goto) ---------- */
function runTAC(lines, env0, maxSteps = 5000) {
  const env = {};
  for (const k of Object.keys(env0)) {
    env[k] = (env0[k] && typeof env0[k] === 'object') ? Object.assign({}, env0[k]) : env0[k];
  }
  const labels = {};
  const instrs = [];
  for (const raw of lines) {
    let s = raw.trim();
    if (!s || s === '...') continue;
    while (/^(?:\(\d+\)|[A-Za-z0-9_.]+:)/.test(s)) {
      let m = s.match(/^\((\d+)\)\s*(.*)$/);
      if (m) {
        labels['(' + m[1] + ')'] = instrs.length;
        labels[m[1]] = instrs.length;
        s = m[2].trim();
        continue;
      }
      m = s.match(/^([A-Za-z0-9_.]+):([^=]|$)(.*)$/);
      if (m) {
        labels[m[1]] = instrs.length;
        s = (m[2] + m[3]).trim();
        continue;
      }
      break;
    }
    if (s && s !== '...') instrs.push(s);
  }
  const val = tok => {
    tok = tok.trim();
    if (/^-?\d+$/.test(tok)) return parseInt(tok, 10);
    if (!(tok in env)) throw new Error('Undefined var: ' + tok);
    return env[tok];
  };
  const resolveLabel = lbl => {
    lbl = lbl.trim();
    if (lbl in labels) return labels[lbl];
    const clean = lbl.replace(/^\(|\)$/g, '');
    if (clean in labels) return labels[clean];
    throw new Error('Missing label: ' + lbl);
  };

  let pc = 0, steps = 0;
  while (pc < instrs.length) {
    if (++steps > maxSteps) throw new Error('Infinite loop at pc=' + pc + ': ' + instrs[pc]);
    const ins = instrs[pc];
    let m;
    if ((m = ins.match(/^goto\s+(\(?[A-Za-z0-9_.]+\)?)$/i))) {
      pc = resolveLabel(m[1]);
      continue;
    }
    if ((m = ins.match(/^if\s+(.+?)\s*(<=|>=|<>|!=|<|>|=|==)\s*(.+?)\s+goto\s+(\(?[A-Za-z0-9_.]+\)?)$/i))) {
      const a = val(m[1]), op = m[2], b = val(m[3]), lbl = m[4];
      let cond = false;
      if (op === '<') cond = a < b;
      else if (op === '>') cond = a > b;
      else if (op === '<=') cond = a <= b;
      else if (op === '>=') cond = a >= b;
      else if (op === '=' || op === '==') cond = a === b;
      else if (op === '<>' || op === '!=') cond = a !== b;
      if (cond) { pc = resolveLabel(lbl); continue; }
      pc++;
      continue;
    }
    if ((m = ins.match(/^([A-Za-z0-9_]+)\s*\[\s*([^\]]+)\s*\]\s*:?=\s*(.+)$/))) {
      const arr = m[1], idx = val(m[2]), v = val(m[3]);
      if (!env[arr]) env[arr] = {};
      env[arr][idx] = v;
      pc++;
      continue;
    }
    if ((m = ins.match(/^([A-Za-z0-9_]+)\s*:?=\s*([A-Za-z0-9_]+)\s*\[\s*([^\]]+)\s*\]$/))) {
      const dst = m[1], arr = m[2], idx = val(m[3]);
      if (!(idx in (env[arr] || {}))) throw new Error('Missing array element ' + arr + '[' + idx + ']');
      env[dst] = env[arr][idx];
      pc++;
      continue;
    }
    if ((m = ins.match(/^([A-Za-z0-9_]+)\s*:?=\s*(.+?)\s*(<<|\+|-|\*|\/)\s*(.+)$/))) {
      const dst = m[1], a = val(m[2]), op = m[3], b = val(m[4]);
      if (op === '+') env[dst] = a + b;
      else if (op === '-') env[dst] = a - b;
      else if (op === '*') env[dst] = a * b;
      else if (op === '/') env[dst] = Math.trunc(a / b);
      else if (op === '<<') env[dst] = a << b;
      pc++;
      continue;
    }
    if ((m = ins.match(/^([A-Za-z0-9_]+)\s*:?=\s*(.+)$/))) {
      env[m[1]] = val(m[2]);
      pc++;
      continue;
    }
    throw new Error('Cannot parse TAC: ' + ins);
  }
  return { env, steps };
}

/* ---------- 3. Nạp web/data/ch12.js & kiểm cấu trúc + định dạng ---------- */
console.log('=== KIỂM TRA CẤU TRÚC & ĐỊNH DẠNG ch12.js ===');
const root = path.join(__dirname, '..');
global.window = global;
vm.runInThisContext(fs.readFileSync(path.join(root, 'data/_registry.js'), 'utf8'), { filename: '_registry.js' });
vm.runInThisContext(fs.readFileSync(path.join(root, 'data/ch12.js'), 'utf8'), { filename: 'ch12.js' });

const ch12 = DATA.chapters[12];
ok(!!ch12, 'Nạp được chương 12');
ok(ch12.notes.length === 6, 'Có đúng 6 thẻ kiến thức (K1..K6)');

const allQs = ch12.questions;
const nonEssay = allQs.filter(q => !q.essay);
const essays = allQs.filter(q => q.essay);
ok(nonEssay.length === 34, 'Có đúng 34 câu trắc nghiệm');
ok(essays.length === 5, 'Có đúng 5 bài tự luận');

const byLevel = { 1: 0, 2: 0, 3: 0, 4: 0 };
const byType = {};
for (const q of nonEssay) {
  byLevel[q.level]++;
  byType[q.type] = (byType[q.type] || 0) + 1;
}
ok(byLevel[1] === 5 && byLevel[2] === 7 && byLevel[3] === 14 && byLevel[4] === 8,
  'Phân bố mức 1/2/3/4 = 5/7/14/8 (hiện: ' + JSON.stringify(byLevel) + ')');
ok(byType.single === 10 && byType.multi === 5 && byType.table === 10 && byType.order === 2 && byType.cloze === 3 && byType.scenario === 4,
  'Phân bố loại = 10 single, 5 multi, 10 table, 2 order, 3 cloze, 4 scenario');

// Kiểm tra ID tự kiểm tra và lỗi **...*...** bằng đúng hàm U.md của web/js/util.js
vm.runInThisContext(fs.readFileSync(path.join(root, 'js/util.js'), 'utf8'), { filename: 'util.js' });
const qIds = new Set(allQs.map(q => q.id));
function checkBrokenBold(str, ctx) {
  if (typeof str !== 'string') return;
  const html = U.md(str);
  const outsideCode = html.replace(/<pre>[\s\S]*?<\/pre>|<code>[\s\S]*?<\/code>/g, '');
  if (outsideCode.includes('**')) {
    ok(false, 'Chữ **đậm** bị vỡ (có thể chứa * bên trong) tại ' + ctx + ': ' + outsideCode.match(/.{0,25}\*\*.{0,25}/g));
  }
  if (outsideCode.includes('*')) {
    ok(false, 'Còn dấu * đơn chưa render ngoài code tại ' + ctx + ': ' + outsideCode.match(/.{0,20}\*.{0,20}/g));
  }
}

ch12.notes.forEach((n, idx) => {
  checkBrokenBold(n.body, 'note K' + (idx + 1));
  (n.pitfalls || []).forEach((p, pi) => checkBrokenBold(p, 'pitfall K' + (idx + 1) + '#' + pi));
  const refs = [...n.body.matchAll(/ch12-q\d+/g)].map(m => m[0]);
  ok(refs.length >= 2 && refs.every(id => qIds.has(id)), 'Tự kiểm tra K' + (idx + 1) + ' hợp lệ: ' + refs.join(', '));
});

allQs.forEach(q => {
  ok(!!q.ref && /Bài 12 tr\./.test(q.ref), q.id + ' có ref trang slide');
  checkBrokenBold(q.stem, q.id + '.stem');
  checkBrokenBold(q.explanation, q.id + '.explanation');
  if (q.solution) checkBrokenBold(q.solution, q.id + '.solution');
  if (q.rows) q.rows.forEach((r, ri) => ok(!/`/.test(r), q.id + '.rows[' + ri + '] không chứa backtick'));
  if (q.options) q.options.forEach(o => checkBrokenBold(o.text + ' ' + o.why, q.id + '.' + o.id));
  if (q.parts) q.parts.forEach((p, pi) => {
    checkBrokenBold(p.stem, q.id + '#p' + pi);
    if (p.options) p.options.forEach(o => {
      ok(!!o.why, q.id + '#p' + pi + '.' + o.id + ' có why');
      checkBrokenBold(o.text + ' ' + o.why, q.id + '#p' + pi + '.' + o.id);
    });
  });
});

/* ---------- 4. Kiểm chứng phân chia khối cơ bản & CFG ---------- */
console.log('\n=== KIỂM CHỨNG KHỐI CƠ BẢN & CFG ===');
// Slide tr.11: tích vô hướng
const s11 = analyzeBlocks([
  'prod := 0', 'i := 1', 't1 := 4 * i', 't2 := a[t1]', 't3 := 4 * i', 't4 := b[t3]',
  't5 := t2 * t4', 't6 := prod + t5', 'prod := t6', 't7 := i + 1', 'i := t7', 'if i <= 20 goto (3)'
]);
ok(JSON.stringify(s11.blocks) === JSON.stringify([{ id: 'B1', start: 1, end: 2 }, { id: 'B2', start: 3, end: 12 }]),
  'Slide tr.11 chia 2 khối (1-2), (3-12)');

// Slide tr.16-18: Quick Sort 30 lệnh
const qsLines = [
  'i = m - 1', 'j = n', 't1 = 4 * n', 'v = a[t1]',
  'i = i + 1', 't2 = 4 * i', 't3 = a[t2]', 'if t3 < v goto (5)',
  'j = j - 1', 't4 = 4 * j', 't5 = a[t4]', 'if t5 > v goto (9)',
  'if i >= j goto (23)',
  't6 = 4 * i', 'x = a[t6]', 't7 = 4 * i', 't8 = 4 * j', 't9 = a[t8]', 'a[t7] = t9', 't10 = 4 * j', 'a[t10] = x', 'goto (5)',
  't11 = 4 * i', 'x = a[t11]', 't12 = 4 * i', 't13 = 4 * n', 't14 = a[t13]', 'a[t12] = t14', 't15 = 4 * n', 'a[t15] = x'
];
const qs = analyzeBlocks(qsLines);
ok(qs.blocks.length === 6 && qs.blocks[3].start === 13 && qs.blocks[3].end === 13,
  'ch12-q09: Quick Sort chia 6 khối, B4 chỉ gồm lệnh (13)');
ok(qs.edges.includes('B4->B6') && qs.edges.includes('B4->B5') &&
   qs.edges.filter(e => e.startsWith('B5->')).join(',') === 'B5->B2',
  'ch12-q12: B4 ra {B5, B6}, B5 chỉ có 1 cung B5->B2');

// ch12-q13: đoạn 11 lệnh mới
const q13Cfg = analyzeBlocks([
  's := 0', 'i := 0', 'if i >= n goto (11)', 't1 := 4 * i', 't2 := a[t1]',
  'if t2 <= 0 goto (8)', 's := s + t2', 't3 := i + 1', 'i := t3', 'goto (3)', 'res := s'
]);
const q13Obj = ch12.questions.find(q => q.id === 'ch12-q13');
const q13Check = [1, 3, 4, 6, 8, 11].map(idx => q13Cfg.ruleCode(idx));
const q13Ans = [0, 1, 2, 3, 4, 5].map(r => q13Obj.answer[r + '|0']);
ok(JSON.stringify(q13Check) === JSON.stringify(q13Ans) && q13Cfg.blocks.length === 6,
  'ch12-q13: khớp từng ô rule leader [' + q13Check.join(', ') + '] và 6 khối');

// ch12-tl1: đoạn 14 lệnh
const tl1Cfg = analyzeBlocks([
  'sum := 0', 'i := 0', 'zero := 0', 'goto (5)', 'if i >= n goto (14)',
  't1 := 4 * i', 't2 := a[t1]', 't3 := t2 * 2', 't4 := 4 * i', 'b[t4] := t3',
  'sum := sum + t3', 'i := i + 1', 'goto (5)', 'res := sum + zero'
]);
ok(JSON.stringify(tl1Cfg.blocks) === JSON.stringify([
    { id: 'B1', start: 1, end: 4 }, { id: 'B2', start: 5, end: 5 },
    { id: 'B3', start: 6, end: 13 }, { id: 'B4', start: 14, end: 14 }
  ]) && tl1Cfg.edges.sort().join(',') === ['B1->B2', 'B2->B3', 'B2->B4', 'B3->B2'].sort().join(','),
  'ch12-tl1: khớp 4 khối B1..B4 và 4 cung CFG');

// ch12-tl3: xác nhận 15 lệnh gốc chia đúng 5 khối cơ bản B1..B5 hợp lệ
const tl3Cfg = analyzeBlocks([
  's := 0', 'i := 0',
  't1 := 4 * i', 't2 := a[t1]', 't3 := b[t1]', 'if t2 <= t3 goto (13)',
  't4 := 4 * i', 't5 := a[t4]', 't6 := t5 - t3', 't7 := t6', 'c[t4] := t7', 's := s + t7',
  'i := i + 1', 'if i < n goto (3)',
  'res := s'
]);
ok(JSON.stringify(tl3Cfg.blocks) === JSON.stringify([
    { id: 'B1', start: 1, end: 2 }, { id: 'B2', start: 3, end: 6 },
    { id: 'B3', start: 7, end: 12 }, { id: 'B4', start: 13, end: 14 },
    { id: 'B5', start: 15, end: 15 }
  ]),
  'ch12-tl3: 15 lệnh gốc chia đúng 5 khối cơ bản hợp lệ B1..B5');

/* ---------- 5. Kiểm chứng chạy mã ba địa chỉ (gốc vs tối ưu vs nhiễu) ---------- */
console.log('\n=== KIỂM CHỨNG MÔ PHỎNG TỐI ƯU MÃ ===');

// ch12-q10 (tr.13)
{
  const bInit = { 5: 99, 4: 44 };
  const aInit = {};
  const orig = runTAC(['i = 4', 't1 = i + 1', 't2 = b[t1]', 'a[t1] = t2'], { a: aInit, b: bInit });
  const opt = runTAC(['i = 4', 't2 = b[5]', 'a[5] = t2'], { a: {}, b: bInit });
  ok(orig.env.a[5] === opt.env.a[5] && orig.env.i === opt.env.i && opt.env.a[5] === 99,
    'ch12-q10: truyền hằng tr.13 bảo toàn a[5]=99 và i=4');
}

// ch12-q11 (tr.14 có chèn t1 = t1 + 1)
{
  const orig = runTAC(['t2 = t1', 't3 = t2 * t1', 't4 = t3', 't1 = t1 + 1', 't5 = t3 * t2', 'c = t5 + t4'], { t1: 3 });
  const wrong = runTAC(['t3 = t1 * t1', 't1 = t1 + 1', 't5 = t3 * t1', 'c = t5 + t3'], { t1: 3 });
  ok(orig.env.c === 36 && wrong.env.c === 45 && orig.env.c !== wrong.env.c,
    'ch12-q11: giữ t2 ở dòng 5 ra c=36, thay nhầm t1 ra 45');
}

// ch12-q14 (peephole 7 lệnh)
{
  const orig = runTAC(['k := 4 * 2', 'u := a * 1', 'v := u + k', 'goto L2', 'a := a + 10', 'L2: p := v * 4', 'w := p - 0'], { a: 5 });
  const opt = runTAC(['u := a', 'v := u + 8', 'L2: p := v << 2', 'w := p'], { a: 5 });
  const wrongShift = runTAC(['u := a', 'v := u + 8', 'L2: p := v << 4', 'w := p'], { a: 5 });
  ok(orig.env.u === opt.env.u && orig.env.v === opt.env.v && orig.env.w === opt.env.w &&
     opt.env.w === 52 && wrongShift.env.w === 208,
    'ch12-q14: peephole 7 lệnh giữ (u=5,v=13,w=52); nhiễu <<4 ra 208');
}

// ch12-q15 (order 4 bước khối mới)
{
  const orig = runTAC(['n := 3', 't1 := n + 5', 't2 := t1', 't3 := t2 * 2', 'y := t3 + 0'], {});
  const opt = runTAC(['n := 3', 'y := 16'], {});
  ok(orig.env.y === opt.env.y && orig.env.n === opt.env.n && opt.env.y === 16,
    'ch12-q15: chuỗi tối ưu khối cơ bản ra y=16');
}

// ch12-q16 (CSE có bẫy sửa a dòng 4)
{
  const orig = runTAC(['t1 := a + b', 'c := t1 * 2', 't2 := a + b', 'a := c - 1', 't3 := a + b', 'd := t2 + t3'], { a: 2, b: 3 });
  const opt = runTAC(['t1 := a + b', 'c := t1 * 2', 'a := c - 1', 't3 := a + b', 'd := t1 + t3'], { a: 2, b: 3 });
  const wrong = runTAC(['t1 := a + b', 'c := t1 * 2', 'a := c - 1', 'd := t1 + t1'], { a: 2, b: 3 });
  ok(orig.env.d === 17 && opt.env.d === 17 && wrong.env.d === 10,
    'ch12-q16: CSE hợp lệ ra d=17; bỏ luôn dòng 5 ra d=10');
}

// ch12-q17 (Copy propagation 8 lệnh)
{
  const orig = runTAC([
    'p := x', 'q := p + 1', 'r := q', 'x := x + 2',
    'out1 := p + r', 'q := 10', 'out2 := r * 2', 'out3 := q + x'
  ], { x: 5 });
  const opt = runTAC([
    'p := x', 'q := x + 1', 'r := q', 'x := x + 2',
    'out1 := p + q', 'q := 10', 'out2 := r * 2', 'out3 := q + x'
  ], { x: 5 });
  const wrong1 = runTAC([
    'p := x', 'q := x + 1', 'r := q', 'x := x + 2',
    'out1 := x + q', 'q := 10', 'out2 := r * 2', 'out3 := q + x'
  ], { x: 5 });
  const wrong2 = runTAC([
    'p := x', 'q := x + 1', 'r := q', 'x := x + 2',
    'out1 := p + q', 'q := 10', 'out2 := q * 2', 'out3 := q + x'
  ], { x: 5 });
  ok(orig.env.out1 === 11 && orig.env.out2 === 12 && orig.env.out3 === 17 &&
     opt.env.out1 === 11 && opt.env.out2 === 12 && opt.env.out3 === 17 &&
     wrong1.env.out1 === 13 && wrong2.env.out2 === 20,
    'ch12-q17: Copy propagation đúng (11,12,17), 2 nhiễu ra 13 và 20');
}

// ch12-q18 (CFG 4 khối if-else)
{
  const origCode = [
    'B1: t1 := 4 * k', 'u := a[t1]', 'if u > 0 goto B3',
    'B2: t2 := 4 * k', 'v := a[t2]', 'x := v + 1', 'goto B4',
    'B3: t3 := 4 * k', 'y := t3 + 2',
    'B4: t4 := 4 * k', 'a[t4] := z'
  ];
  const optCode = [
    'B1: t1 := 4 * k', 'u := a[t1]', 'if u > 0 goto B3',
    'B2: x := u + 1', 'goto B4',
    'B3: y := t1 + 2',
    'B4: a[t1] := z'
  ];
  for (const valA of [-3, 7]) {
    const env0 = { k: 2, z: 99, x: 0, y: 0, a: { 8: valA } };
    const r1 = runTAC(origCode, env0), r2 = runTAC(optCode, env0);
    ok(r1.env.x === r2.env.x && r1.env.y === r2.env.y && r1.env.a[8] === r2.env.a[8],
      'ch12-q18: CFG 4 khối tương đương với a[8]=' + valA);
  }
}

// ch12-q19 (vòng lặp 8*k)
{
  const d = {};
  for (let i = 0; i < 11; i++) d[8 * i] = (i + 1) * 3;
  const orig = runTAC(['s := 0', 'k := 0', 'B2: t1 := 8 * k', 't2 := d[t1]', 's := s + t2', 'k := k + 1', 'if k < 10 goto B2'], { d });
  const opt = runTAC(['s := 0', 't1 := 0', 'B2: t2 := d[t1]', 's := s + t2', 't1 := t1 + 8', 'if t1 < 80 goto B2'], { d });
  let threwInf = false;
  try { runTAC(['s := 0', 'k := 0', 't1 := 0', 'B2: t2 := d[t1]', 's := s + t2', 't1 := t1 + 8', 'if k < 10 goto B2'], { d }, 200); }
  catch (e) { threwInf = /Infinite loop|Missing array element/.test(e.message); }
  const wrongBound = runTAC(['s := 0', 't1 := 0', 'B2: t2 := d[t1]', 's := s + t2', 't1 := t1 + 8', 'if t1 < 10 goto B2'], { d });
  const wrongOrder = runTAC(['s := 0', 't1 := 0', 'B2: t1 := t1 + 8', 't2 := d[t1]', 's := s + t2', 'if t1 < 80 goto B2'], { d });
  ok(orig.env.s === opt.env.s && opt.env.s === 165 && threwInf && wrongBound.env.s === 9 && wrongOrder.env.s === 195,
    'ch12-q19: vòng 8*k ra s=165; 3 nhiễu sai (lặp vô hạn/tràn biên, 9, 195)');
}

// ch12-q20 (lỗi slide tr.34 vs bản sửa)
{
  const arr0 = { '-4': -999, 0: 30, 4: 10, 8: 20 };
  const qsSlide34 = [
    'B1: i = m - 1', 'j = n', 't1 = 4 * n', 'v = a[t1]', 't2 = 4 * i', 't4 = 4 * j',
    'B2: t2 = t2 + 4', 't3 = a[t2]', 'if t3 < v goto B2',
    'B3: t4 = t4 - 4', 't5 = a[t4]', 'if t5 > v goto B3',
    'B4: if i >= j goto B6',
    'B5: a[t2] = t5', 'a[t4] = t3', 'goto B2',
    'B6: t14 = a[t2]', 'a[t2] = t14', 'a[t1] = t3'
  ];
  let threwInf = false;
  try { runTAC(qsSlide34, { m: 0, n: 2, a: arr0 }, 200); }
  catch (e) { threwInf = /Infinite loop|Missing array element/.test(e.message); }

  const qsFixed = [
    'B1: i = m - 1', 'j = n', 't1 = 4 * n', 'v = a[t1]', 't2 = 4 * i', 't4 = 4 * j',
    'B2: t2 = t2 + 4', 't3 = a[t2]', 'if t3 < v goto B2',
    'B3: t4 = t4 - 4', 't5 = a[t4]', 'if t5 > v goto B3',
    'B4: if t2 >= t4 goto B6',
    'B5: a[t2] = t5', 'a[t4] = t3', 'goto B2',
    'B6: t14 = a[t1]', 'a[t2] = t14', 'a[t1] = t3'
  ];
  const rFixed = runTAC(qsFixed, { m: 0, n: 2, a: arr0 });
  const rOrig = runTAC(qsLines.map((l, idx) => '(' + (idx + 1) + ') ' + l), { m: 0, n: 2, a: arr0 });
  ok(threwInf && rFixed.env.a[0] === 10 && rFixed.env.a[4] === 20 && rFixed.env.a[8] === 30 &&
     rOrig.env.a[0] === 10 && rOrig.env.a[4] === 20 && rOrig.env.a[8] === 30,
    'ch12-q20: bản tr.34 lặp vô hạn; bản sửa cho [10, 20, 30] khớp bản gốc');
}

// ch12-q22 (lỗi tr.6 x := 64)
{
  const orig = runTAC(['x := 32', 'y := x + x'], { x: 0, y: 0 });
  const slideErr = runTAC(['x := 64'], { x: 0, y: 0 });
  const fixed = runTAC(['x := 32', 'y := 64'], { x: 0, y: 0 });
  ok(orig.env.x === fixed.env.x && orig.env.y === fixed.env.y &&
     (slideErr.env.x !== orig.env.x || slideErr.env.y !== orig.env.y),
    'ch12-q22: bản sửa tr.6 bảo toàn (x=32, y=64); bản tr.6 ra (x=64, y=0)');
}

// ch12-q23 (CFG 4 khối)
{
  const base = [
    'B1: p := 4 * i', 'q := a[p]', 'r := p', 'if q > 0 goto B3',
    'B2: i := i + 1', 's := 4 * i', 'a[s] := 0', 'goto B4',
    'B3: t := 4 * i', 'a[t] := 1',
    'B4: u := 4 * i', 'v := r + u', 'w := v * 0'
  ];
  const validOpt = [
    'B1: p := 4 * i', 'q := a[p]', 'if q > 0 goto B3',
    'B2: i := i + 1', 's := 4 * i', 'a[s] := 0', 'goto B4',
    'B3: a[p] := 1',
    'B4: u := 4 * i', 'v := p + u', 'w := 0'
  ];
  for (const qVal of [-1, 5]) {
    const e0 = { i: 1, a: { 4: qVal, 8: 77 } };
    const r1 = runTAC(base, e0), r2 = runTAC(validOpt, e0);
    ok(r1.env.v === r2.env.v && r1.env.w === r2.env.w && r1.env.a[4] === r2.env.a[4] && r1.env.a[8] === r2.env.a[8],
      'ch12-q23: bước đúng (e),(f) và w:=0 bảo toàn kết quả với q=' + qVal);
  }
}

// ch12-q24 (vòng lặp 10 phần tử -> 8 lệnh)
{
  const a0 = {}, b0 = {}, c0 = {};
  for (let i = 0; i < 10; i++) { a0[4 * i] = i + 2; b0[4 * i] = 10 * i; }
  const orig = runTAC([
    'step := 2 + 2', 'i := 0',
    'L1: if i >= 10 goto L3',
    't1 := step * i', 't2 := a[t1]', 't3 := t2 * 2',
    't4 := step * i', 't5 := b[t4]', 't6 := t3 + t5', 'c[t4] := t6',
    'i := i + 1', 'goto L2', 'L2: goto L1', 'L3: ...'
  ], { a: a0, b: b0, c: c0 });
  const opt = runTAC([
    't1 := 0',
    'L1: if t1 >= 40 goto L3',
    't2 := a[t1]', 't3 := t2 + t2', 't5 := b[t1]', 't6 := t3 + t5', 'c[t1] := t6',
    't1 := t1 + 4', 'goto L1', 'L3: ...'
  ], { a: a0, b: b0, c: {} });
  ok(JSON.stringify(orig.env.c) === JSON.stringify(opt.env.c),
    'ch12-q24: vòng lặp 8 lệnh tối ưu khớp 100% mảng c với bản gốc');
}

// ch12-tl1, ch12-tl2, ch12-tl3
{
  const tl1Orig = runTAC([
    '(1) sum := 0', '(2) i := 0', '(3) zero := 0', '(4) goto (5)',
    '(5) if i >= n goto (14)', '(6) t1 := 4 * i', '(7) t2 := a[t1]', '(8) t3 := t2 * 2',
    '(9) t4 := 4 * i', '(10) b[t4] := t3', '(11) sum := sum + t3', '(12) i := i + 1',
    '(13) goto (5)', '(14) res := sum + zero'
  ], { n: 3, a: { 0: 2, 4: 5, 8: 1 }, b: {} });
  const tl1Opt = runTAC([
    '(1) sum := 0', '(2) i := 0', '(4) goto (5)',
    '(5) if i >= n goto (14)', '(6) t1 := 4 * i', '(7) t2 := a[t1]', '(8) t3 := t2 + t2',
    '(10) b[t1] := t3', '(11) sum := sum + t3', '(12) i := i + 1',
    '(13) goto (5)', '(14) res := sum'
  ], { n: 3, a: { 0: 2, 4: 5, 8: 1 }, b: {} });
  ok(tl1Orig.env.res === 16 && tl1Opt.env.res === 16 &&
     JSON.stringify(tl1Orig.env.b) === JSON.stringify(tl1Opt.env.b),
    'ch12-tl1: bản gốc và bản tối ưu đều ra b=[4,10,2], res=16');

  const tl2Orig = runTAC([
    'c := 3 + 1', 't1 := x + y', 't2 := t1 * c', 't3 := t2', 't4 := x + y',
    'ans1 := t3 + t4', 'x := x * 1', 'y := y + 2', 't5 := x + y', 't6 := t5 * 2', 'ans2 := t6 + 0'
  ], { x: 5, y: 3 });
  const tl2Opt = runTAC([
    't1 := x + y', 't2 := t1 << 2', 'ans1 := t2 + t1',
    'y := y + 2', 't5 := x + y', 't6 := t5 + t5', 'ans2 := t6'
  ], { x: 5, y: 3 });
  ok(tl2Orig.env.ans1 === 40 && tl2Orig.env.ans2 === 20 &&
     tl2Opt.env.ans1 === 40 && tl2Opt.env.ans2 === 20,
    'ch12-tl2: (ans1, ans2) = (40, 20)');

  const tl3Env = { n: 2, a: { 0: 5, 4: 2 }, b: { 0: 1, 4: 4 }, c: { 0: 0, 4: 0 } };
  const tl3Orig = runTAC([
    'B1: s := 0', 'i := 0',
    'B2: t1 := 4 * i', 't2 := a[t1]', 't3 := b[t1]', 'if t2 <= t3 goto B4',
    'B3: t4 := 4 * i', 't5 := a[t4]', 't6 := t5 - t3', 't7 := t6', 'c[t4] := t7', 's := s + t7',
    'B4: i := i + 1', 'if i < n goto B2',
    'B5: res := s'
  ], tl3Env);
  const tl3Opt = runTAC([
    'B1: s := 0', 't1 := 0', 't_lim := 4 * n',
    'B2: t2 := a[t1]', 't3 := b[t1]', 'if t2 <= t3 goto B4',
    'B3: t6 := t2 - t3', 'c[t1] := t6', 's := s + t6',
    'B4: t1 := t1 + 4', 'if t1 < t_lim goto B2',
    'B5: res := s'
  ], tl3Env);
  let tl3Inf = false;
  try {
    runTAC([
      'B1: s := 0', 'i := 0', 't1 := 0',
      'B2: t2 := a[t1]', 't3 := b[t1]', 'if t2 <= t3 goto B4',
      'B3: t6 := t2 - t3', 'c[t1] := t6', 's := s + t6',
      'B4: t1 := t1 + 4', 'if i < n goto B2',
      'B5: res := s'
    ], tl3Env, 200);
  } catch (e) { tl3Inf = /Infinite loop|Missing array element/.test(e.message); }
  ok(tl3Orig.env.c[0] === 4 && tl3Orig.env.c[4] === 0 && tl3Orig.env.res === 4 &&
     tl3Opt.env.c[0] === 4 && tl3Opt.env.c[4] === 0 && tl3Opt.env.res === 4 && tl3Inf,
    'ch12-tl3: CFG 5 khối (c[0]=4, c[4]=0, res=4) và bản quên sửa if i<n lặp vô hạn');
}

/* ---------- 6. Đề nâng cao q25–q34, tl4, tl5 (design/ch12-nang-cao.md) ---------- */
console.log('\n=== ĐỀ NÂNG CAO q25–q34, tl4, tl5 ===');
{
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m}: ${JSON.stringify(a)}`);

/* ---------- Máy chạy mã ba địa chỉ ---------- */
let seed = 12;
const rnd = (lo, hi) => { seed = (seed * 1103515245 + 12345) % 2147483648; return lo + Math.floor(seed / 2147483648 * (hi - lo + 1)); };
const lines = src => src.trim().split(/\n|;/).map(s => s.trim()).filter(Boolean);
const cache = new Map();
function compile(src) {
  if (cache.has(src)) return cache.get(src);
  const label = {}, code = [];
  for (let s of lines(src)) {
    let m;
    while ((m = s.match(/^(\w+):(?!=)\s*/))) { label[m[1]] = code.length; s = s.slice(m[0].length); }
    if (s) code.push(s);
  }
  cache.set(src, { label, code });
  return cache.get(src);
}
const val = (e, x) => /^-?\d+$/.test(x) ? +x : (x in e ? e[x] : (() => { throw Error('chưa có giá trị: ' + x); })());
const OPS = { '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b, '<<': (a, b) => a << b,
  '<': (a, b) => a < b, '>': (a, b) => a > b, '<=': (a, b) => a <= b, '>=': (a, b) => a >= b, '=': (a, b) => a === b, '<>': (a, b) => a !== b };
function run(src, env0, arr0 = {}, max = 4000) {
  const { label, code } = compile(src), e = { ...env0 }, A = {};
  for (const k in arr0) A[k] = { ...arr0[k] };
  let pc = 0, steps = 0, mul = 0;
  while (pc < code.length) {
    if (++steps > max) return { loop: true, e, A, steps, mul };
    const s = code[pc++]; let m;
    if ((m = s.match(/^goto (\w+)$/))) pc = label[m[1]];
    else if ((m = s.match(/^if (\S+) (\S+) (\S+) goto (\w+)$/))) { if (OPS[m[2]](val(e, m[1]), val(e, m[3]))) pc = label[m[4]]; }
    else if ((m = s.match(/^(\w+)\[(\w+)\] := (\S+)$/))) A[m[1]][val(e, m[2])] = val(e, m[3]);
    else if ((m = s.match(/^(\w+) := (\w+)\[(\w+)\]$/))) { const i = val(e, m[3]); if (!(i in A[m[2]])) return { bad: `${m[2]}[${i}]`, e, A, steps, mul }; e[m[1]] = A[m[2]][i]; }
    else if ((m = s.match(/^(\w+) := (\S+) (\S+) (\S+)$/))) { if (m[3] === '*') mul++; e[m[1]] = OPS[m[3]](val(e, m[2]), val(e, m[4])); }
    else if ((m = s.match(/^(\w+) := (\S+)$/))) e[m[1]] = val(e, m[2]);
    else throw Error('không hiểu lệnh: ' + s);
    if (pc === undefined) throw Error('nhãn lạ: ' + s);
  }
  return { e, A, steps, mul };
}
const view = (r, vars, arrs = []) => JSON.stringify([r.loop || 0, r.bad || 0, vars.map(v => r.e[v]), arrs.map(a => r.A[a])]);
/* Trả về null nếu không thấy khác biệt sau N lần thử, ngược lại trả về đầu vào làm sai */
function differs(p, q, gen, vars, arrs, N = 1500) {
  for (let i = 0; i < N; i++) { const [e, a] = gen(); if (view(run(p, e, a), vars, arrs) !== view(run(q, e, a), vars, arrs)) return [e, a]; }
  return null;
}
const ints = (names, lo = -6, hi = 6) => () => [Object.fromEntries(names.split(' ').map(n => [n, rnd(lo, hi)])), {}];

/* ---------- Khối cơ bản và CFG (nhảy theo số dòng) ---------- */
function cfg(rows) { // rows: [số dòng, lệnh]
  const nums = rows.map(r => r[0]), why = {}, add = (n, k) => (why[n] = why[n] || new Set()).add(k);
  const tgt = s => { const m = s.match(/goto \((\d+)\)$/); return m && +m[1]; };
  add(nums[0], 'I');
  rows.forEach(([, s], i) => { const t = tgt(s); if (t) { add(t, 'II'); if (i + 1 < rows.length) add(nums[i + 1], 'III'); } });
  const lead = nums.filter(n => why[n]), of = n => lead.filter(l => l <= n).pop(), edges = new Set();
  lead.forEach((l, k) => {
    const last = rows.filter(r => of(r[0]) === l).pop()[1], t = tgt(last);
    if (t) edges.add(l + '>' + t);
    if (!/^goto/.test(last) && k + 1 < lead.length) edges.add(l + '>' + lead[k + 1]);
  });
  const seen = new Set([lead[0]]), st = [lead[0]];
  while (st.length) { const x = st.pop(); for (const ed of edges) { const [a, b] = ed.split('>').map(Number); if (a === x && !seen.has(b)) { seen.add(b); st.push(b); } } }
  return { lead, why, edges: [...edges], dead: lead.filter(l => !seen.has(l)), of };
}

console.log('q25');
{
  const P = ['i := n', 'if i <= 0 goto (10)', 'i := i - 2', 'if i > 5 goto (3)', 'goto (8)', 'i := i + 1', 'goto (2)', 'if i > 0 goto (2)', 'goto (10)', 'm := i'].map((s, i) => [i + 1, s]);
  const g1 = cfg(P); eq([g1.lead.length, g1.edges.length], [8, 10], 'gốc: khối, cung'); eq(g1.dead, [6], 'khối không đến được bắt đầu ở dòng');
  const P2 = P.filter(r => g1.of(r[0]) !== 6), g2 = cfg(P2); eq([g2.lead.length, g2.edges.length], [7, 9], 'sau khi bỏ mã không đến được');
  let P3 = P2, ch = true;
  while (ch) { ch = false; P3.forEach((r, i) => { const m = r[1].match(/^goto \((\d+)\)$/); if (!ch && m && P3[i + 1] && P3[i + 1][0] === +m[1]) { P3 = P3.filter(x => x !== r); ch = true; } }); }
  eq(P3.map(r => r[0]), [1, 2, 3, 4, 8, 10], 'còn các dòng'); const g3 = cfg(P3); eq([g3.lead.length, g3.edges.length], [5, 7], 'sau khi bỏ goto tới lệnh kế');
}

console.log('q26');
{
  const T = [
    ['LUON', 'x := y; y := x', 'x := y', 'x y'],
    ['TAM', 't := a + b; x := t', 'x := a + b', 'a b x t'],
    ['SAI', 't := x; x := y; y := t', 'x := y; y := x', 'x y t'],
    ['LUON', 'x := x + 1; x := x + 2', 'x := x + 3', 'x'],
    ['SAI', 'if a < b goto L1; goto L2; L1: r := 1; goto E; L2: r := 2; E: z := 0', 'if a > b goto L2; L1: r := 1; goto E; L2: r := 2; E: z := 0', 'a b r'],
    ['TAM', 't := x * 2; y := t + t', 'y := x << 2', 'x y t']];
  for (const [k, p, q, vs] of T) {
    const all = vs.split(' '), noT = all.filter(v => v !== 't'), d = differs(p, q, ints(vs), all, []), d2 = differs(p, q, ints(vs), noT, []);
    eq(!d ? 'LUON' : !d2 ? 'TAM' : 'SAI', k, `${p.slice(0, 34)} => ${q.slice(0, 22)}`);
  }
}

console.log('q27');
{
  const step = { // [điều kiện, tác dụng] trên trạng thái chương trình
    s1: [s => !s.fold, s => ({ ...s, fold: 1 })],
    s2: [s => s.fold && !s.prop, s => ({ ...s, prop: 1 })],
    s3: [s => s.prop && s.iff, s => ({ ...s, iff: 0 })],
    s4: [s => !s.iff && s.L1, s => ({ ...s, L1: 0 })],
    s5: [s => !s.L1 && s.go, s => ({ ...s, go: 0 })] };
  const found = [], go = (s, path) => { if (path.length === 5) found.push(path.join(' ')); for (const k in step) if (!path.includes(k) && step[k][0](s)) go(step[k][1](s), [...path, k]); };
  go({ iff: 1, L1: 1, go: 1 }, []); eq(found, ['s1 s2 s3 s4 s5'], 'thứ tự duy nhất');
  const p = 'flag := 3 - 3; n := a; if flag <> 0 goto L1; goto L2; L1: n := n + b; L2: r := n * 2';
  ok(!differs(p, 'flag := 0; n := a; L2: r := n * 2', ints('a b'), ['flag', 'n', 'r'], []), 'mã cuối tương đương');
}

console.log('q28');
{
  const p = 'd := b; t1 := b * c; t2 := d * c; b := t1 - a; t3 := b * c; t4 := d * c; e := b; t5 := c * e; b := d; t6 := b * c';
  const want = { t2: 'T1', t3: 'MOI', t4: 'T1', t5: 'T3', t6: 'T1' }, order = ['t1', 't2', 't3', 't4', 't5', 't6'];
  const R = Array.from({ length: 500 }, () => run(p, ints('a b c')()[0]).e);
  for (const t in want) {
    const same = order.slice(0, order.indexOf(t)).filter(u => R.every(e => e[u] === e[t])); // các biến tạm trước đó luôn bằng t
    eq(same.length ? same[0].toUpperCase() : 'MOI', want[t], t);
  }
}

console.log('q29');
{
  const p = 't1 := a[i]; b[j] := t1; t2 := a[i]; a[j] := x; t3 := a[i]; k := j + 1; a[k] := y; t4 := a[j]; t5 := a[k]';
  const want = { t2: 'T1', t3: 'DOC', t4: 'X', t5: 'Y' }, R = [];
  for (let n = 0; n < 800; n++) { const a = {}, b = {}; for (let i = 0; i < 6; i++) { a[i] = rnd(0, 9); b[i] = rnd(0, 9); } R.push(run(p, { i: rnd(0, 4), j: rnd(0, 4), x: rnd(0, 9), y: rnd(0, 9) }, { a, b }).e); }
  for (const t in want) eq((['t1', 'x', 'y'].filter(u => R.every(e => e[u] === e[t]))[0] || 'DOC').toUpperCase(), want[t], t);
}

console.log('q30');
{
  const gen = () => { const a = {}; for (let i = -400; i <= 400; i += 4) a[i] = rnd(-9, 9); return [{}, { a }]; };
  const p = 'i := 2; s := 0; B2: t1 := 4 * i; t2 := 60 - t1; t3 := a[t2]; s := s + t3; i := i + 3; if i < 14 goto B2';
  const good = [];
  for (const b1 of ['52', '60', '8', '58']) for (const b2 of ['t2 - 12', 't2 + 12', 't2 - 4', 't2 - 3']) for (const b3 of ['t2 > 4', 't2 >= 4', 't2 < 4', 't2 < 56'])
    if (!differs(p, `s := 0; t2 := ${b1}; B2: t3 := a[t2]; s := s + t3; t2 := ${b2}; if ${b3} goto B2`, gen, ['s'], [], 40)) good.push([b1, b2, b3].join(' | '));
  eq(good, ['52 | t2 - 12 | t2 > 4'], 'tổ hợp đúng duy nhất trong 64');
}

console.log('q31');
{
  const L = { t1: 't1 := x * y', t2: 't2 := t1 + i', t3: 't3 := t1 - 2', k: 'k := x + 1', d: 'd := y - 1' };
  const make = mv => { const has = k => mv.includes(k), at = k => has(k) ? '' : L[k];
    return `i := 0; s := 0; k := 7; ${mv.map(k => L[k]).join(';')}; B2: if i >= n goto B6; ${at('t1')}; ${at('t2')}; ${at('t3')}; s := s + k; ${at('k')}; d := 0; if t2 > 20 goto B5; ${at('d')}; B5: s := s + d; s := s + t3; i := i + 1; goto B2; B6: res := s`; };
  const gen = () => [{ x: rnd(-6, 6), y: rnd(-6, 6), n: rnd(0, 6) }, {}], bad = mv => differs(make([]), make(mv), gen, ['res'], []);
  ok(!bad(['t1']), 't1 DUOC'); ok(!bad(['t1', 't3']), 't3 DUOC (sau t1)'); ok(bad(['k']), 'k CAM'); ok(bad(['d']), 'd CAM'); ok(bad(['t1', 't2']), 't2 DOI (chuyển lên thì sai)');
}

/* ---------- Bộ tối ưu theo lượt cho q32 ---------- */
function optimize(src, live, rounds) {
  let P = lines(src).map(s => { const [d, r] = s.split(' := '), t = r.split(' '); return { d, a: t[0], op: t[1], b: t[2] }; });
  const num = x => /^-?\d+$/.test(x), copy = (d, a) => ({ d, a }), log = [];
  const uses = (s, v) => s.a === v || s.b === v;
  for (let r = 1; r <= rounds; r++) {
    P = P.map(s => s.op === '-' && s.a === s.b ? copy(s.d, '0') : s.op === '+' && s.a === '0' ? copy(s.d, s.b) : (s.op === '+' || s.op === '-') && s.b === '0' ? copy(s.d, s.a) : s.op === '*' && s.b === '1' ? copy(s.d, s.a) : s);
    P = P.map(s => s.op && num(s.a) && num(s.b) ? copy(s.d, String(OPS[s.op](+s.a, +s.b))) : s);
    P = P.map((s, i) => { if (!s.op) return s; for (let j = i - 1; j >= 0; j--) { const q = P[j]; if (q.op === s.op && q.a === s.a && q.b === s.b && q.d !== s.a && q.d !== s.b && !P.slice(j + 1, i).some(z => z.d === q.d)) return copy(s.d, q.d); if (q.d === s.a || q.d === s.b) break; } return s; });
    const env = {}; P = P.map(s => { const f = x => x in env ? env[x] : x, n = { ...s, a: f(s.a) }; if (s.op) n.b = f(s.b); for (const k in env) if (k === s.d || env[k] === s.d) delete env[k]; if (!n.op) env[n.d] = n.a; return n; });
    for (let i = P.length - 1; i >= 0; i--) { const d = P[i].d, rest = P.slice(i + 1), kill = rest.findIndex(z => z.d === d), use = rest.findIndex(z => uses(z, d)); if (!(use >= 0 && (kill < 0 || use <= kill)) && !(kill < 0 && live.includes(d))) P.splice(i, 1); }
    log.push([P.length, P.filter(s => s.op === '*').length, P.map(s => `${s.d} := ${s.a}${s.op ? ` ${s.op} ${s.b}` : ''}`).join('; ')]);
  }
  return log;
}
console.log('q32');
{
  const p = 'a := m - n; k := 1 + 1; b := m - n; c := b * k; d := a * 2; e := c - d; p := e + a', L = optimize(p, ['p'], 4);
  L.forEach((x, i) => console.log(`       lượt ${i + 1}: ${x[2]}`));
  eq(L.map(x => x.slice(0, 2)), [[5, 2], [4, 1], [2, 0], [2, 0]], 'số lệnh, số phép nhân');
  L.forEach((x, i) => ok(!differs(p, x[2], ints('m n'), ['p'], []), `lượt ${i + 1} tương đương`));
  const w = optimize('a := b + c; z := a * a; x := 0; y := b + c; w := y * y; u := x + 3; v := u + w', ['v', 'z'], 3);
  eq(w[2][0], 3, 'thử bộ tối ưu trên bài Stanford WA4 #3 (lời giải: còn 3 lệnh)');
}

console.log('q33');
{
  const mk = (X, u = 'a * b', v = u) => `i := 0; s := 0; t := a * b; B2: if i >= n goto B5; u := ${u}; s := s + u; i := i + 1; if u > 20 goto B2; ${X}; goto B2; B5: v := ${v}; res := s + v`;
  const gen = () => [{ a: rnd(-4, 5), b: rnd(-4, 5), n: rnd(0, 6) }, {}], D = (p, q) => differs(p, q, gen, ['res'], []);
  const A = 'a := a + 1; t := a * b', B = 't := a * b; a := a + 1', C = 'a := a + 1; w := a * b';
  ok(!D(mk(A), mk(A, 't')), '(a) thay cả hai bằng t: đúng');
  const e = { a: 1, b: 2, n: 2 }; eq([run(mk(B), e).e.res, run(mk(B, 't'), e).e.res], [12, 8], '(b) gốc, bản thay');
  ok(!D(mk(C), mk(C + '; t := w', 't')), '(c) thêm t := w: đúng'); ok(D(mk(C), mk(C, 't')), '(c) nhiễu: chỉ thay bằng t: sai');
  ok((() => { try { run(mk(C, 'w'), e); return false; } catch (x) { return true; } })(), '(c) nhiễu: thay bằng w, w chưa có giá trị ở vòng đầu');
  ok(D(mk(C), mk(C, 't', 'w').replace('i := 0;', 'i := 0; w := 0;')), '(c) nhiễu: w := 0 ở B1: sai');
  const f = { a: 1, b: 2, n: 3 }; eq([run(mk(C), f).mul, run(mk(C + '; t := w', 't'), f).mul], [8, 4], '(d) số phép nhân');
}

console.log('q34');
{
  const S = { w1: 'w := x - i', c0: 'cnt := 0', c1: 'cnt := cnt + 1', p0: 'prev := 0', p1: 'prev := cur', w2: 'w := cur * 2' };
  const mk = (del = []) => { const g = k => del.includes(k) ? '' : S[k]; return `i := 0; ${g('p0')}; ${g('c0')}; r := 0; B2: if i >= n goto B6; ${g('w1')}; cur := x + i; r := r + prev; ${g('c1')}; if cur > 8 goto B5; ${g('w2')}; r := r + w; B5: ${g('p1')}; i := i + 1; goto B2; B6: res := r`; };
  const gen = () => [{ x: rnd(-3, 9), n: rnd(0, 6), prev: 77, w: 55, cnt: 33 }, {}], D = d => differs(mk(), mk(d), gen, ['res'], []);
  ok(!D(['w1']), '(a) xóa w := x - i: được'); ok(!D(['c0', 'c1']), '(b) xóa cả hai lệnh cnt: được');
  ok(D(['p1']), '(c) xóa prev := cur: sai'); ok(D(['p0']), '(d) xóa prev := 0: sai'); ok(D(['w2']), '(e) xóa w := cur * 2: sai');
}

const mem = (k, w) => { const a = {}; for (let i = 0; i < k; i++) a[i * w] = rnd(-9, 9); return a; };
console.log('tl4');
{
  const P = ['i := 0', 's := 0', 'w := 2 * 4', 'if i >= n goto (18)', 't1 := w * i', 't2 := a[t1]', 't3 := x * y', 't4 := t2 - t3', 'if t4 < 0 goto (12)', 's := s + t4', 'goto (15)', 't5 := w * i', 't6 := x * y', 'a[t5] := t6', 't7 := i + 1', 'i := t7', 'goto (4)', 'res := s'];
  const g = cfg(P.map((s, i) => [i + 1, s])); eq(g.lead.map(l => l + ':' + [...g.why[l]].join('+')), ['1:I', '4:II', '5:III', '10:III', '12:II+III', '15:II', '18:II+III'], 'leader');
  const nm = l => 'B' + (g.lead.indexOf(+l) + 1); eq(g.edges.map(x => x.split('>').map(nm).join('→')), ['B1→B2', 'B2→B7', 'B2→B3', 'B3→B5', 'B3→B4', 'B4→B6', 'B5→B6', 'B6→B2'], 'cung');
  const src = P.map((s, i) => `L${i + 1}: ` + s.replace(/goto \((\d+)\)/, 'goto L$1')).join('\n');
  const opt = 's := 0; t3 := x * y; t1 := 0; lim := n << 3; B2: if t1 >= lim goto B7; t2 := a[t1]; t4 := t2 - t3; if t4 < 0 goto B5; s := s + t4; goto B6; B5: a[t1] := t3; B6: t1 := t1 + 8; goto B2; B7: res := s';
  const gen = () => { const n = rnd(0, 6); return [{ n, x: rnd(-3, 3), y: rnd(-3, 3) }, { a: mem(n, 8) }]; };
  ok(!differs(src, opt, gen, ['res'], ['a']), 'bản mẫu tương đương');
  const e = { n: 3, x: 2, y: 3 }, a = { 0: 9, 8: 2, 16: 7 }, r = run(src, e, { a }), q = run(opt, e, { a });
  eq([r.e.res, r.A.a, r.mul, q.mul], [4, { 0: 9, 8: 6, 16: 7 }, 9, 1], 'res, mảng, số phép nhân gốc và tối ưu (dùng n << 3)');
  ok(differs(src, opt.replace('lim := n << 3', 'lim := n << 2'), gen, ['res'], ['a']), 'sai lầm: cận 4 * n');
}
console.log('tl5');
{
  const mk = o => { o = { b1: 'i := 1', c2: 'if i >= n goto B6', t1: 't1 := 4 * i', m: 'm := t2', t3: 't3 := 4 * i; a[t3] := c', add: '', t4: 't4 := 4 * i', ld: 't5 := a[t4]; b[t4] := t5', inc: 'i := i + 1', ...o };
    return `c := 0; z := 0; m := a[z]; ${o.b1}; B2: ${o.c2}; ${o.t1}; t2 := a[t1]; if t2 <= m goto B5; ${o.m}; ${o.t3}; ${o.add}; c := c + 1; B5: ${o.t4}; ${o.ld}; ${o.inc}; goto B2; B6: res := m`; };
  const gen = () => { const n = rnd(1, 6); return [{ n }, { a: mem(n, 4), b: mem(n, 4) }]; }, O = mk({}), D = q => differs(O, q, gen, ['res', 'c'], ['a', 'b']);
  const see = (q, n, a) => { const e = { n }, f = Object.fromEntries(a.map((x, i) => [i * 4, x])), z = Object.fromEntries(a.map((_, i) => [i * 4, 0])); return [O, q].map(p => { const r = run(p, e, { a: f, b: z }); return { res: r.e.res, b: Object.values(r.A.b) }; }); };
  ok(!D(mk({ t3: 'a[t1] := c' })), 'A đúng'); ok(!D(mk({ t4: '', ld: 't5 := a[t1]; b[t1] := t5' })), 'B đúng');
  const C = mk({ ld: 't5 := t2; b[t4] := t5' }); ok(D(C), 'C sai'); eq(see(C, 2, [1, 5]), [{ res: 5, b: [0, 0] }, { res: 5, b: [0, 5] }], 'C phản ví dụ n=2, a=[1,5]');
  ok(!D(mk({ ld: 't5 := t2; b[t4] := t5', add: 't2 := c' })), 'C sửa bằng t2 := c trong B4: đúng');
  const ind = s => mk({ b1: `t1 := ${s}; lim := 4 * n`, c2: 'if t1 >= lim goto B6', t1: '', t3: 'a[t1] := c', t4: '', ld: 't5 := a[t1]; b[t1] := t5', inc: 't1 := t1 + 4' });
  ok(D(ind(0)), 'D sai'); eq(see(ind(0), 1, [3]), [{ res: 3, b: [0] }, { res: 3, b: [3] }], 'D phản ví dụ n=1, a=[3]'); ok(!D(ind(4)), 'D sửa t1 := 4 = bản cuối: đúng');
  const E = mk({ m: '' }); ok(D(E), 'E sai'); eq(see(E, 2, [1, 5]).map(x => x.res), [5, 1], 'E phản ví dụ n=2, a=[1,5]');
}
/* Đáp án ghi trong web/data/ch12.js phải khớp với các giá trị vừa kiểm ở trên */
console.log('Đáp án trong ch12.js');
{
  const Q = Object.fromEntries(allQs.map(q => [q.id.slice(5), q]));
  const cells = id => Object.keys(Q[id].answer).sort().map(k => Q[id].answer[k]);
  eq(cells('q25'), ['8', '10', '7', '9', '5', '7'], 'q25 trong file'); eq(cells('q26'), ['LUON', 'TAM', 'SAI', 'LUON', 'SAI', 'TAM'], 'q26 trong file');
  eq(Q.q27.answerOrder, ['s1', 's2', 's3', 's4', 's5'], 'q27 trong file'); eq(cells('q28'), ['T1', 'MOI', 'T1', 'T3', 'T1'], 'q28 trong file');
  eq(cells('q29'), ['T1', 'DOC', 'X', 'Y'], 'q29 trong file'); eq(Q.q30.blanks.map(b => b.answer), ['52', 't2 - 12', 't2 > 4'], 'q30 trong file');
  eq(cells('q31'), ['DUOC', 'DOI', 'DUOC', 'CAM', 'CAM'], 'q31 trong file'); eq(cells('q32'), ['5', '2', '4', '1', '2', '0'], 'q32 trong file');
  eq(Q.q34.answer, ['a', 'b'], 'q34 trong file');
  const right = p => p.options.find(o => o.id === p.answer[0]).text;
  eq([1, 3].map(i => right(Q.q33.parts[i])), ['`12` và `8`', '`8` và `4`'], 'q33 (b), (d) trong file');
  eq([Q.tl4.parts[0], Q.tl4.parts[2], Q.tl5.parts[0]].map(right), ['7 khối, 8 cung', '`res = 4`; `a` là `9, 6, 7`', 'C, D, E'], 'tl4, tl5 trong file');
  /* Mã chép vào đề phải đúng là mã đã kiểm: chạy lại trực tiếp từ các khối ``` trong đề và lời giải */
  const blk = (t, i = 0) => [...t.matchAll(/```\n([\s\S]*?)\n```/g)][i][1];
  const num = t => t.split('\n').map(l => l.replace(/^\((\d+)\)\s*/, 'L$1: ').replace(/goto \((\d+)\)/, 'goto L$1')).join('\n');
  const g4 = () => { const n = rnd(0, 6); return [{ n, x: rnd(-3, 3), y: rnd(-3, 3) }, { a: mem(n, 8) }]; };
  ok(!differs(num(blk(Q.tl4.stem)), blk(Q.tl4.solution), g4, ['res'], ['a']), 'tl4: mã trong đề và lời giải tương đương');
  const z = s => s.replace('m := a[0]', 'z := 0\nm := a[z]'), g5 = () => { const n = rnd(1, 6); return [{ n }, { a: mem(n, 4), b: mem(n, 4) }]; };
  ok(!differs(z(blk(Q.tl5.stem)), z(blk(Q.tl5.solution)), g5, ['res', 'c'], ['a', 'b']), 'tl5: mã trong đề và lời giải tương đương');
  const g30 = () => { const a = {}; for (let i = -400; i <= 400; i += 4) a[i] = rnd(-9, 9); return [{}, { a }]; };
  ok(!differs(blk(Q.q30.stem), Q.q30.blanks.reduce((s, b) => s.replace(`{{${b.id}}}`, b.answer), Q.q30.code), g30, ['s'], [], 40), 'q30: mã trong đề và mã đã điền tương đương');
  const s32 = blk(Q.q32.stem); eq(optimize(s32, ['p'], 3).map(x => x[2]), [0, 1, 2].map(i => blk(Q.q32.explanation, i).replace(/\n/g, '; ')), 'q32: ba khối trong lời giải');
  ok(!differs(blk(Q.q34.stem), blk(Q.q34.stem).replace('w := x - i\n', '').replace(/ *cnt := .*\n/g, ''), () => [{ x: rnd(-3, 9), n: rnd(0, 6), w: 5 }, {}], ['res'], []), 'q34: xóa (a) và (b) trên mã trong đề');
  const x33 = X => blk(Q.q33.stem).replace('[X]', X); eq([run(x33('t := a * b; a := a + 1'), { a: 1, b: 2, n: 2 }).e.res, run(x33('a := a + 1; w := a * b'), { a: 1, b: 2, n: 3 }).mul], [12, 8], 'q33: chạy mã trong đề');
  const p25 = blk(Q.q25.stem).split('\n').map(l => { const m = l.match(/^\((\d+)\)\s*(.*)$/); return [+m[1], m[2]]; }), g25 = cfg(p25); eq([g25.lead.length, g25.edges.length], [8, 10], 'q25: mã trong đề');
  ['q31', 'tl4'].forEach(id => ok(/mở rộng ngoài slide/i.test(Q[id].stem) && /mở rộng ngoài slide/.test(Q[id].ref), id + ': có nhãn mở rộng ngoài slide'));
}
}

console.log('\nTổng kết:', fails.length ? ('CÓ ' + fails.length + ' LỖI') : 'ALL CHECKS PASSED.');
if (fails.length) process.exit(1);
