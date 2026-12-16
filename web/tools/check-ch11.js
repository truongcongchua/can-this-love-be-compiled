/* Kiểm tra toàn bộ đáp án tính toán, bảng, nhảy tắt, cấu trúc điều khiển và định dạng của Bài 11 (web/data/ch11.js):
   node web/tools/check-ch11.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');

const fails = [];
const ok = (c, m) => {
  if (!c) { fails.push(m); console.error('  FAIL ' + m); }
  else console.log('  ok  ' + m);
};

/* ---------- 1. Trình thông dịch mã ba địa chỉ (TAC) ---------- */
function runTAC(lines, env0, maxSteps = 5000) {
  const env = Object.assign({}, env0);
  const labels = {};
  const instrs = [];
  for (const raw of lines) {
    let s = raw.trim();
    if (!s) continue;
    while (/^[A-Za-z0-9_.]+\s*:([^=]|$)/.test(s)) {
      const idx = s.indexOf(':');
      const lbl = s.slice(0, idx).trim();
      labels[lbl] = instrs.length;
      s = s.slice(idx + 1).trim();
    }
    if (s) instrs.push(s);
  }
  const val = tok => {
    tok = tok.trim();
    if (/^-?\d+$/.test(tok)) return parseInt(tok, 10);
    if (tok === 'true') return 1;
    if (tok === 'false') return 0;
    if (!(tok in env)) throw new Error('Undefined var: ' + tok);
    return env[tok];
  };
  let pc = 0, steps = 0;
  while (pc < instrs.length) {
    if (++steps > maxSteps) throw new Error('Infinite loop at pc=' + pc + ': ' + instrs[pc]);
    const ins = instrs[pc];
    let m;
    if ((m = ins.match(/^goto\s+([A-Za-z0-9_.]+)$/i))) {
      if (!(m[1] in labels)) throw new Error('Missing label: ' + m[1]);
      pc = labels[m[1]];
      continue;
    }
    if ((m = ins.match(/^if\s+(.+?)\s*(<=|>=|<>|!=|<|>|=|==)\s*(.+?)\s+goto\s+([A-Za-z0-9_.]+)$/i))) {
      const a = val(m[1]), op = m[2], b = val(m[3]), lbl = m[4];
      let cond = false;
      if (op === '<') cond = a < b;
      else if (op === '>') cond = a > b;
      else if (op === '<=') cond = a <= b;
      else if (op === '>=') cond = a >= b;
      else if (op === '=' || op === '==') cond = a === b;
      else if (op === '<>' || op === '!=') cond = a !== b;
      if (cond) {
        if (!(lbl in labels)) throw new Error('Missing label: ' + lbl);
        pc = labels[lbl];
        continue;
      }
      pc++;
      continue;
    }
    if ((m = ins.match(/^([A-Za-z0-9_]+)\s*\[\s*([A-Za-z0-9_]+)\s*\]\s*:=\s*(.+)$/))) {
      const arr = m[1], idx = val(m[2]), v = val(m[3]);
      env[arr] = Object.assign({}, env[arr]);
      env[arr][idx] = v;
      pc++;
      continue;
    }
    if ((m = ins.match(/^([A-Za-z0-9_]+)\s*:=\s*([A-Za-z0-9_]+)\s*\[\s*([A-Za-z0-9_]+)\s*\]$/))) {
      const dst = m[1], arr = m[2], idx = val(m[3]);
      env[dst] = env[arr][idx];
      pc++;
      continue;
    }
    if ((m = ins.match(/^([A-Za-z0-9_]+)\s*:=\s*(?:uminus|-)\s+([A-Za-z0-9_]+)$/i))) {
      env[m[1]] = -val(m[2]);
      pc++;
      continue;
    }
    if ((m = ins.match(/^([A-Za-z0-9_]+)\s*:=\s*not\s+([A-Za-z0-9_]+)$/i))) {
      env[m[1]] = val(m[2]) ? 0 : 1;
      pc++;
      continue;
    }
    if ((m = ins.match(/^([A-Za-z0-9_]+)\s*:=\s*(.+?)\s*(\+|-|\*|\/|and|or)\s*(.+)$/i))) {
      const dst = m[1], a = val(m[2]), op = m[3].toLowerCase(), b = val(m[4]);
      if (op === '+') env[dst] = a + b;
      else if (op === '-') env[dst] = a - b;
      else if (op === '*') env[dst] = a * b;
      else if (op === '/') {
        if (b === 0) throw new Error('Division by zero');
        env[dst] = Math.trunc(a / b);
      } else if (op === 'and') env[dst] = (a && b) ? 1 : 0;
      else if (op === 'or') env[dst] = (a || b) ? 1 : 0;
      pc++;
      continue;
    }
    if ((m = ins.match(/^([A-Za-z0-9_]+)\s*:=\s*(.+)$/))) {
      env[m[1]] = val(m[2]);
      pc++;
      continue;
    }
    throw new Error('Cannot parse TAC: ' + ins);
  }
  return { env, steps };
}

/* ---------- 2. Trình mô phỏng Bộ bốn / Bộ ba / Bộ ba gián tiếp ---------- */
function evalQuads(quads, env0) {
  const env = Object.assign({}, env0);
  const v = x => (/^-?\d+$/.test(x) ? parseInt(x, 10) : env[x]);
  for (const [op, a1, a2, res] of quads) {
    if (op === 'uminus') env[res] = -v(a1);
    else if (op === ':=') env[res] = v(a1);
    else if (op === '+') env[res] = v(a1) + v(a2);
    else if (op === '-') env[res] = v(a1) - v(a2);
    else if (op === '*') env[res] = v(a1) * v(a2);
    else if (op === '/') env[res] = Math.trunc(v(a1) / v(a2));
    else throw new Error('Bad quad op: ' + op);
  }
  return env;
}

function evalTriples(triples, env0, ptrOrder) {
  const env = Object.assign({}, env0);
  const res = {};
  const v = x => {
    const m = String(x).match(/^\((\d+)\)$/);
    if (m) return res[parseInt(m[1], 10)];
    return /^-?\d+$/.test(x) ? parseInt(x, 10) : env[x];
  };
  const order = ptrOrder || triples.map((_, i) => i);
  for (const idx of order) {
    const [op, a1, a2] = triples[idx];
    if (op === 'uminus') res[idx] = -v(a1);
    else if (op === ':=') { env[a1] = v(a2); res[idx] = env[a1]; }
    else if (op === '+') res[idx] = v(a1) + v(a2);
    else if (op === '-') res[idx] = v(a1) - v(a2);
    else if (op === '*') res[idx] = v(a1) * v(a2);
    else if (op === '/') res[idx] = Math.trunc(v(a1) / v(a2));
    else throw new Error('Bad triple op: ' + op);
  }
  return env;
}

/* ---------- 3. Nạp web/data/ch11.js để kiểm trực tiếp dữ liệu ---------- */
global.window = global;
const webRoot = path.join(__dirname, '..');
vm.runInThisContext(fs.readFileSync(path.join(webRoot, 'data/_registry.js'), 'utf8'), { filename: '_registry.js' });
vm.runInThisContext(fs.readFileSync(path.join(webRoot, 'data/ch11.js'), 'utf8'), { filename: 'ch11.js' });
const ch11 = DATA.chapters[11];
ok(ch11 && ch11.notes.length === 7, 'ch11 có đúng 7 thẻ kiến thức K1–K7');
const qs = ch11.questions;
const nonEssay = qs.filter(q => !q.essay);
const essays = qs.filter(q => q.essay);
ok(nonEssay.length === 30 && essays.length === 4, 'ch11 có đúng 30 câu trắc nghiệm + 4 tự luận');
const byId = Object.fromEntries(qs.map(q => [q.id, q]));

/* ---------- 4. Kiểm tra mini-markdown (không có * bên trong **...**) ---------- */
{
  const strings = [];
  const walk = (v, loc) => {
    if (typeof v === 'string') strings.push([loc, v]);
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, loc + '[' + i + ']'));
    else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, loc + '.' + k));
  };
  walk(ch11, 'ch11');
  let mdErr = 0;
  for (const [loc, text] of strings) {
    const parts = text.split(/```/);
    if (parts.length % 2 === 0) { mdErr++; console.error('  Unclosed ``` at ' + loc); }
    for (let i = 0; i < parts.length; i += 2) {
      const seg = parts[i];
      // Mô phỏng đúng thứ tự xử lý của web/js/util.js: code span trước, rồi **bold**
      const withCode = seg.replace(/`([^`]+)`/g, '<code>$1</code>');
      if (/`/.test(withCode)) { mdErr++; console.error('  Unclosed ` at ' + loc + ': ' + seg); }
      const rendered = withCode.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
      if (/\*\*/.test(rendered)) {
        mdErr++;
        console.error('  Broken **bold** (chứa * hoặc không đóng) at ' + loc + ': ' + seg);
      }
    }
  }
  ok(mdErr === 0, 'Tất cả chuỗi mini-markdown hợp lệ (không có * trong **đậm**, cân bằng ` và ```)');
}

/* ---------- 5. Kiểm tra từng câu tính toán & phương án nhiễu ---------- */

// K1 & q10: ví dụ slide tr.6, 13–14 (a := x + y * z)
{
  const env0 = { x: 2, y: 3, z: 4 };
  const tac = ['t1 := y * z', 't2 := x + t1', 'a := t2'];
  const quads = [['*', 'y', 'z', 't1'], ['+', 'x', 't1', 't2'], [':=', 't2', '', 'a']];
  const triples = [['*', 'y', 'z'], ['+', 'x', '(0)'], [':=', 'a', '(1)']];
  ok(runTAC(tac, env0).env.a === 14 && evalQuads(quads, env0).a === 14 && evalTriples(triples, env0).a === 14,
    'q10: TAC, Bộ bốn và Bộ ba tr.13–14 cùng cho a = 14');
}

// q11: Bộ ba gián tiếp tr.15: a := b * (-c) + b * (-c)
{
  const pool = {
    14: ['uminus', 'c', ''],
    15: ['*', 'b', '(14)'],
    16: ['uminus', 'c', ''],
    17: ['*', 'b', '(16)'],
    18: ['+', '(15)', '(17)'],
    19: [':=', 'a', '(18)']
  };
  const order = [14, 15, 16, 17, 18, 19];
  const env0 = { b: 5, c: 3 };
  ok(evalTriples(pool, env0, order).a === -30, 'q11: Bộ ba gián tiếp tr.15 tính đúng a = b*(-c) + b*(-c) = -30');
  // Tối ưu loại biểu thức con chung trên cùng bảng bộ ba chỉ sửa (18) và bảng con trỏ
  const optPool = Object.assign({}, pool, { 18: ['+', '(15)', '(15)'] });
  ok(evalTriples(optPool, env0, [14, 15, 18, 19]).a === -30, 'q11: Tối ưu trên Bộ ba gián tiếp giữ nguyên a = -30');
}

// q12: Lỗi nextstat + 4 trên tr.20 vs công thức chuẩn nextstat + 2
{
  const genRel = (offset3) => {
    let nextstat = 100;
    const out = [];
    const emit = s => { out.push(nextstat + ': ' + s); nextstat++; };
    emit('if a < b goto ' + (nextstat + 3));
    emit('t := 0');
    emit('goto ' + (nextstat + offset3));
    emit('t := 1');
    out.push(nextstat + ':');
    return out;
  };
  const good = genRel(2);
  ok(good[2] === '102: goto 104', 'q12: nextstat + 2 sinh đúng 102: goto 104');
  ok(runTAC(good, { a: 2, b: 5 }).env.t === 1 && runTAC(good, { a: 5, b: 2 }).env.t === 0,
    'q12: Mã chuẩn cho t=1 khi a<b và t=0 khi a>=b');
  const buggySlide = genRel(4);
  ok(buggySlide[2] === '102: goto 106', 'q12 nhiễu (b): lỗi tr.20 nextstat + 4 sinh 102: goto 106 (nhảy ngoài đích 104)');
  const buggyPlus1 = genRel(1);
  ok(runTAC(buggyPlus1, { a: 5, b: 2 }).env.t === 1, 'q12 nhiễu (d): nextstat + 1 làm t luôn bị ghi đè thành 1');
}

// q16: order `x := -a * (b + c) - d`
{
  const q16 = byId['ch11-q16'];
  const map = Object.fromEntries(q16.items.map(i => [i.id, i.text.replace(/`/g, '')]));
  const lines = q16.answerOrder.map(id => map[id]);
  const env0 = { a: 3, b: 4, c: 2, d: 5 };
  ok(runTAC(lines, env0).env.x === -3 * (4 + 2) - 5, 'q16: Dãy lệnh sắp xếp tính đúng x = -23');
}

// q18: table Bộ bốn & Bộ ba cho `x := (a - b) * -c`
{
  const a = byId['ch11-q18'].answer;
  const quads = [
    ['-', 'a', 'b', a['0|0']],
    ['uminus', 'c', '', 't2'],
    ['*', 't1', 't2', 't3'],
    [':=', 't3', '', a['3|0']]
  ];
  const triples = [
    ['-', 'a', 'b'],
    ['uminus', 'c', ''],
    ['*', a['2|1'], a['2|2']],
    [':=', a['3|1'], a['3|2']]
  ];
  const env0 = { a: 9, b: 4, c: 3 };
  ok(evalQuads(quads, env0).x === -15 && evalTriples(triples, env0).x === -15,
    'q18: Ô đáp án Bộ bốn & Bộ ba cho x = (9-4)*(-3) = -15');
}

// q20: Biểu diễn logic bằng số cho `not (x >= y) and z < w` từ 100
{
  const tac = [
    '100: if x >= y goto 103',
    '101: t1 := 0',
    '102: goto 104',
    '103: t1 := 1',
    '104: t2 := not t1',
    '105: if z < w goto 108',
    '106: t3 := 0',
    '107: goto 109',
    '108: t3 := 1',
    '109: t4 := t2 and t3',
    '110:'
  ];
  let allMatch = true;
  for (const [x, y] of [[1, 2], [2, 2], [3, 2]]) {
    for (const [z, w] of [[1, 5], [5, 1]]) {
      const got = runTAC(tac, { x, y, z, w }).env.t4;
      const exp = (!(x >= y) && (z < w)) ? 1 : 0;
      if (got !== exp) allMatch = false;
    }
  }
  ok(allMatch && tac.length - 1 === 10, 'q20: 10 lệnh (100..109) khớp mọi tổ hợp giá trị cho not(x>=y) and z<w');
}

// q21: Nhảy tắt cho `(p = q or r < s) and not (u > v)` + kiểm tra 3 nhiễu đều sai
{
  const wrap = core => [...core, 'L_T: res := 1', 'goto L_END', 'L_F: res := 0', 'L_END:'];
  const good = wrap(['if p = q goto L1', 'goto L2', 'L2: if r < s goto L1', 'goto L_F', 'L1: if u > v goto L_F', 'goto L_T']);
  const badB = wrap(['if p = q goto L_T', 'goto L2', 'L2: if r < s goto L1', 'goto L_F', 'L1: if u > v goto L_F', 'goto L_T']);
  const badC = wrap(['if p = q goto L1', 'goto L_F', 'L2: if r < s goto L1', 'goto L_F', 'L1: if u > v goto L_F', 'goto L_T']);
  const badD = wrap(['if p = q goto L1', 'goto L2', 'L2: if r < s goto L1', 'goto L_F', 'L1: if u > v goto L_T', 'goto L_F']);
  let goodOk = true;
  for (const p of [1, 2]) for (const r of [1, 5]) for (const u of [1, 9]) {
    const exp = ((p === 1 || r < 3) && !(u > 4)) ? 1 : 0;
    if (runTAC(good, { p, q: 1, r, s: 3, u, v: 4 }).env.res !== exp) goodOk = false;
  }
  ok(goodOk, 'q21: Mã nhảy tắt đúng trên cả 8 tổ hợp chân trị');
  // Kiểm chứng các nhiễu thực sự sai trên phản ví dụ cụ thể
  ok(runTAC(badB, { p: 1, q: 1, r: 5, s: 3, u: 9, v: 4 }).env.res === 1, 'q21 nhiễu (b): sai khi p=q đúng nhưng u>v cũng đúng (ra 1 thay vì 0)');
  ok(runTAC(badC, { p: 2, q: 1, r: 1, s: 3, u: 1, v: 4 }).env.res === 0, 'q21 nhiễu (c): sai khi p=q sai nhưng r<s đúng và u<=v (ra 0 thay vì 1)');
  ok(runTAC(badD, { p: 1, q: 1, r: 5, s: 3, u: 1, v: 4 }).env.res === 0, 'q21 nhiễu (d): sai khi u<=v (quên đảo nhãn not, ra 0 thay vì 1)');
}

// q22: Nhãn kế thừa của `while (a < b or c < d) do x := x + 1`
{
  const a = byId['ch11-q22'].answer;
  const tac = [
    'L1: if a < b goto ' + a['0|0'],
    'goto ' + a['0|1'],
    'L3: if c < d goto ' + a['1|0'],
    'goto ' + a['1|1'],
    'L2: t1 := x + 1',
    'x := t1',
    'a := a + 1', // biến tăng để kiểm dừng (chạy nhánh a<b)
    'goto ' + a['2|2'],
    'L_next:'
  ];
  ok(runTAC(tac, { a: 1, b: 4, c: 5, d: 2, x: 0 }).env.x === 3, 'q22: Bảng nhãn kế thừa chạy đúng 3 vòng khi a=1..3 < b=4');
  // Kiểm nhánh hai (a>=b, c<d): c tăng
  const tac2 = [
    'L1: if a < b goto ' + a['0|0'],
    'goto ' + a['0|1'],
    'L3: if c < d goto ' + a['1|0'],
    'goto ' + a['1|1'],
    'L2: c := c + 1',
    'goto ' + a['2|2'],
    'L_next:'
  ];
  ok(runTAC(tac2, { a: 5, b: 4, c: 1, d: 4 }).env.c === 4, 'q22: Nhánh thứ 2 của or chạy đúng khi a>=b và c<d');
}

// q23: cloze `while (x < n and a > 0) do x := x + 1`
{
  const q23 = byId['ch11-q23'];
  let code = q23.code;
  q23.blanks.forEach(b => { code = code.replace('{{' + b.id + '}}', b.answer); });
  const lines = code.split('\n');
  ok(runTAC(lines, { x: 1, n: 5, a: 2 }).env.x === 5 && runTAC(lines, { x: 1, n: 5, a: 0 }).env.x === 1,
    'q23: Mã cloze while-and chạy đúng cả khi a>0 và a=0');
}

// q24: order `if a + b * 2 <= c - 1 then m := a else m := c`
{
  const tac = [
    't1 := b * 2',
    't2 := a + t1',
    't3 := c - 1',
    'if t2 <= t3 goto L1',
    'goto L2',
    'L1: m := a',
    'goto L3',
    'L2: m := c',
    'L3:'
  ];
  ok(runTAC(tac, { a: 2, b: 3, c: 9 }).env.m === 2 && runTAC(tac, { a: 2, b: 3, c: 8 }).env.m === 8,
    'q24: Biểu thức hỗn hợp if-else chạy đúng biên 8<=8 và 8<=7');
}

// q25: `S -> S1 S2`: `if a < b then x := 1 else x := 2 ; y := x + 3`
{
  const good = [
    'if a < b goto L2', 'goto L3',
    'L2: x := 1', 'goto L1',
    'L3: x := 2',
    'L1: t1 := x + 3', 'y := t1',
    'L0:'
  ];
  const badJumpL0 = [
    'if a < b goto L2', 'goto L3',
    'L2: x := 1', 'goto L0',
    'L3: x := 2',
    'L1: t1 := x + 3', 'y := t1',
    'L0:'
  ];
  ok(runTAC(good, { a: 1, b: 5, y: 0 }).env.y === 4 && runTAC(good, { a: 7, b: 5, y: 0 }).env.y === 5,
    'q25: Ghép tuần tự S1 S2 chạy đúng cả 2 nhánh');
  ok(runTAC(badJumpL0, { a: 1, b: 5, y: 0 }).env.y === 0,
    'q25 nhiễu (b): goto L0 ở nhánh then bỏ qua hoàn toàn S2 (y vẫn bằng 0)');
}

// q26: Đệ quy phải vs đệ quy trái cho `x := a - b - c` với (10, 4, 1)
{
  const rRec = ['t1 := b - c', 't2 := a - t1', 'x := t2'];
  const lRec = ['t1 := a - b', 't2 := t1 - c', 'x := t2'];
  ok(runTAC(rRec, { a: 10, b: 4, c: 1 }).env.x === 7 && runTAC(lRec, { a: 10, b: 4, c: 1 }).env.x === 5,
    'q26: Đệ quy phải cho 7 = 10-(4-1), đệ quy trái cho 5 = (10-4)-1');
}

// q27: Nhảy tắt vs tính số trên `if (d <> 0 and a / d > 1) then ok := 1 else ok := 0`
{
  const sc = [
    'if d <> 0 goto L1', 'goto LF',
    'L1: t1 := a / d', 'if t1 > 1 goto LT', 'goto LF',
    'LT: ok := 1', 'goto LEND',
    'LF: ok := 0', 'LEND:'
  ];
  const eager = [
    '100: if d <> 0 goto 103', '101: t1 := 0', '102: goto 104', '103: t1 := 1',
    '104: t2 := a / d',
    '105: if t2 > 1 goto 108', '106: t3 := 0', '107: goto 109', '108: t3 := 1',
    '109: t4 := t1 and t3',
    '110: if t4 = 1 goto LT', '111: goto LF',
    'LT: ok := 1', 'goto LEND', 'LF: ok := 0', 'LEND:'
  ];
  ok(runTAC(sc, { d: 0, a: 10 }).env.ok === 0 && runTAC(sc, { d: 2, a: 10 }).env.ok === 1,
    'q27: Nhảy tắt an toàn khi d=0 (ok=0) và đúng khi d=2 (ok=1)');
  let divZero = false;
  try { runTAC(eager, { d: 0, a: 10 }); } catch (e) { divZero = /Division by zero/.test(e.message); }
  ok(divZero, 'q27: Cách mã hóa bằng số thực sự gây lỗi Division by zero khi d=0');
}

// q29: Kiểm chứng slide tr.35 bug & bài làm lỗi có 4 lỗi thực tế
{
  const buggyStudent = [
    'if a < b goto L2', 'goto L0',
    'L1: if c < d goto L2', 'goto L0',
    'L2: if e = f goto L3', 'goto L4',
    'L3: t1 := u + v', 'x := t1',
    'L4: t2 := u - v', 'x := t1', 'goto L1',
    'L0:'
  ];
  // Khi a>=b nhưng c<d: thoát ngay L0 không chạy (lỗi 1)
  ok(runTAC(buggyStudent, { a: 5, b: 2, c: 1, d: 3, e: 1, f: 1, u: 10, v: 4, x: 99 }).env.x === 99,
    'q29 lỗi (a): a>=b thoát ngay L0 dù c<d đúng');
  // Khi a<b và e!=f: vào L4, x := t1 chưa khởi tạo -> lỗi Undefined var t1 (lỗi 4)
  let undefT1 = false;
  try { runTAC(buggyStudent, { a: 1, b: 2, c: 5, d: 3, e: 1, f: 2, u: 10, v: 4 }); }
  catch (e) { undefT1 = /Undefined var: t1/.test(e.message); }
  ok(undefT1, 'q29 lỗi (d): nhánh else dùng x := t1 chưa khởi tạo (giống lỗi tr.35)');
}

// q30: `repeat S1 until B` với `repeat x := x + 1 until x >= 3`
{
  const tac = [
    'L_begin: t1 := x + 1',
    'x := t1',
    'L_cond: if x >= 3 goto L_next',
    'goto L_begin',
    'L_next:'
  ];
  ok(runTAC(tac, { x: 5 }).env.x === 6 && runTAC(tac, { x: 1 }).env.x === 3,
    'q30: repeat-until chạy đúng với x=5 (->6 sau 1 vòng) và x=1 (->3 sau 2 vòng)');
}

// tl1: `w := (a + b) * (-c) - d / e`
{
  const env0 = { a: 3, b: 5, c: 2, d: 12, e: 4 };
  const tac = ['t1 := a + b', 't2 := uminus c', 't3 := t1 * t2', 't4 := d / e', 't5 := t3 - t4', 'w := t5'];
  const quads = [
    ['+', 'a', 'b', 't1'], ['uminus', 'c', '', 't2'], ['*', 't1', 't2', 't3'],
    ['/', 'd', 'e', 't4'], ['-', 't3', 't4', 't5'], [':=', 't5', '', 'w']
  ];
  const triples = [
    ['+', 'a', 'b'], ['uminus', 'c', ''], ['*', '(0)', '(1)'],
    ['/', 'd', 'e'], ['-', '(2)', '(3)'], [':=', 'w', '(4)']
  ];
  const indPool = {
    10: ['+', 'a', 'b'], 11: ['uminus', 'c', ''], 12: ['*', '(10)', '(11)'],
    13: ['/', 'd', 'e'], 14: ['-', '(12)', '(13)'], 15: [':=', 'w', '(14)']
  };
  ok(runTAC(tac, env0).env.w === -19 && evalQuads(quads, env0).w === -19 &&
     evalTriples(triples, env0).w === -19 && evalTriples(indPool, env0, [10, 11, 12, 13, 14, 15]).w === -19,
    'tl1: TAC, Bộ bốn, Bộ ba và Bộ ba gián tiếp đều cho w = -19');
}

// tl2: `not (a < b) or (c >= d and e = f)` (cách 1 số vs cách 2 nhảy tắt)
{
  const numTac = [
    '100: if a < b goto 103', '101: t1 := 0', '102: goto 104', '103: t1 := 1',
    '104: t2 := not t1',
    '105: if c >= d goto 108', '106: t3 := 0', '107: goto 109', '108: t3 := 1',
    '109: if e = f goto 112', '110: t4 := 0', '111: goto 113', '112: t4 := 1',
    '113: t5 := t3 and t4',
    '114: t6 := t2 or t5', '115:'
  ];
  const scTac = [
    'if a < b goto L1', 'goto L_T',
    'L1: if c >= d goto L2', 'goto L_F',
    'L2: if e = f goto L_T', 'goto L_F',
    'L_T: res := 1', 'goto L_END', 'L_F: res := 0', 'L_END:'
  ];
  let allEq = true;
  for (const a of [1, 3]) for (const c of [1, 4]) for (const e of [5, 6]) {
    const env0 = { a, b: 2, c, d: 3, e, f: 5 };
    const exp = (!(a < 2) || (c >= 3 && e === 5)) ? 1 : 0;
    if (runTAC(numTac, env0).env.t6 !== exp || runTAC(scTac, env0).env.res !== exp) allEq = false;
  }
  ok(allEq && numTac.length - 1 === 15, 'tl2: Cách 1 (15 lệnh) và Cách 2 (6 lệnh) khớp cả 8 tổ hợp chân trị');
}

// tl3: `while i + 1 <= n do begin if a < b or c = 0 then s := s + i else s := s - 1; i := i + 1 end`
{
  const tac = [
    'L1: t1 := i + 1', 'if t1 <= n goto L2', 'goto L0',
    'L2: if a < b goto L4', 'goto L3',
    'L3: if c = 0 goto L4', 'goto L5',
    'L4: t2 := s + i', 's := t2', 'goto L6',
    'L5: t3 := s - 1', 's := t3',
    'L6: t4 := i + 1', 'i := t4', 'goto L1',
    'L0:'
  ];
  const r1 = runTAC(tac, { i: 1, n: 4, a: 5, b: 2, c: 0, s: 0 }).env;
  const r2 = runTAC(tac, { i: 1, n: 4, a: 5, b: 2, c: 1, s: 0 }).env;
  const r3 = runTAC(tac, { i: 5, n: 4, a: 1, b: 2, c: 0, s: 7 }).env;
  ok(r1.s === 6 && r1.i === 4 && r2.s === -3 && r2.i === 4 && r3.s === 7 && r3.i === 5,
    'tl3: Cấu trúc lồng nhau 15 lệnh chạy đúng cả 3 kịch bản (nhánh or-2, nhánh else, không vào vòng)');
}

// tl4: `if x > 0 and y > 0 then while x < y do x := x + 2`
{
  const tac = [
    'if x > 0 goto L1', 'goto L0',
    'L1: if y > 0 goto L2', 'goto L0',
    'L2:',
    'L3: if x < y goto L4', 'goto L0',
    'L4: t1 := x + 2', 'x := t1', 'goto L3',
    'L0:'
  ];
  ok(runTAC(tac, { x: 1, y: 6 }).env.x === 7 &&
     runTAC(tac, { x: -1, y: 6 }).env.x === -1 &&
     runTAC(tac, { x: 2, y: -3 }).env.x === 2 &&
     runTAC(tac, { x: 8, y: 6 }).env.x === 8,
    'tl4: if-then lồng while (9 lệnh) chạy đúng cả 4 nhánh thoát');
}

if (fails.length) {
  console.error('\nCÓ ' + fails.length + ' KIỂM TRA THẤT BẠI:\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log('\nOK – toàn bộ kiểm tra Bài 11 đều đạt.');
