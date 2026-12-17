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
ok(nonEssay.length === 24, 'Có đúng 24 câu trắc nghiệm');
ok(essays.length === 3, 'Có đúng 3 bài tự luận');

const byLevel = { 1: 0, 2: 0, 3: 0, 4: 0 };
const byType = {};
for (const q of nonEssay) {
  byLevel[q.level]++;
  byType[q.type] = (byType[q.type] || 0) + 1;
}
ok(byLevel[1] === 5 && byLevel[2] === 7 && byLevel[3] === 7 && byLevel[4] === 5,
  'Phân bố mức 1/2/3/4 = 5/7/7/5 (hiện: ' + JSON.stringify(byLevel) + ')');
ok(byType.single === 10 && byType.multi === 4 && byType.table === 4 && byType.order === 1 && byType.cloze === 2 && byType.scenario === 3,
  'Phân bố loại = 10 single, 4 multi, 4 table, 1 order, 2 cloze, 3 scenario');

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

console.log('\nTổng kết:', fails.length ? ('CÓ ' + fails.length + ' LỖI') : 'ALL CHECKS PASSED.');
if (fails.length) process.exit(1);
