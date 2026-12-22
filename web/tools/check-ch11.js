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
ok(nonEssay.length === 40 && essays.length === 6, 'ch11 có đúng 40 câu trắc nghiệm + 6 tự luận');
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

/* ---------- 6. Đề nâng cao q31–q40, tl5, tl6 (design/ch11-nang-cao.md) ----------
   Bộ dịch câu lệnh -> mã ba địa chỉ theo ĐNTCP tr.16, 20, 22-25 (có công tắc để tạo bản sai) và máy chạy, đếm lệnh. */
{
const eq = (got, want, m) => {
  const g = JSON.stringify(got), w = JSON.stringify(want);
  ok(g === w, m + ' = ' + g + (g === w ? '' : ' (cần ' + w + ')'));
};
const ne = (a, b, m) => {
  ok(JSON.stringify(a) !== JSON.stringify(b), m + ': nhiễu cho kết quả khác đáp án đúng');
};

/* ---------- Phân tích cú pháp ngôn ngữ nhỏ ---------- */
function parse(src, start = 'stmts') {
  const tk = src.match(/:=|<=|>=|<>|[A-Za-z_]\w*|\d+|[-+*\/()<>=;,\[\]]/g); let p = 0;
  const is = t => tk[p] === t, eat = t => { if (tk[p++] !== t) throw Error('cần ' + t + ' gặp ' + tk[p - 1] + ' trong: ' + src); };
  const opt = t => is(t) && (p++, true);
  const bin = (sub, ops) => () => { let l = sub(); while (ops.includes(tk[p])) { const o = tk[p++]; l = { k: 'bin', o, l, r: sub() }; } return l; };
  const F = () => {
    if (opt('(')) { const e = E(); eat(')'); return e; }
    if (opt('-')) return { k: 'neg', e: F() };
    const n = tk[p++];
    if (opt('[')) { const i = E(); eat(']'); return { k: 'idx', n, i }; }
    return { k: 'id', n };
  };
  const T = bin(F, ['*', '/']), E = bin(T, ['+', '-']);
  const rel = () => {
    if (opt('not')) return { k: 'not', b: rel() };
    if (is('true') || is('false')) return { k: tk[p++] };
    if (is('(')) { const s = p; try { p++; const b = B(); eat(')'); if (!/^([-+*\/<>=]|<=|>=|<>)$/.test(tk[p] || '')) return b; } catch (e) { /* là ngoặc số học */ } p = s; }
    const l = E(), o = tk[p++]; if (!/^(<|>|=|<=|>=|<>)$/.test(o)) throw Error('relop?'); return { k: 'rel', o, l, r: E() };
  };
  const lg = (sub, o) => () => { let l = sub(); while (opt(o)) l = { k: o, l, r: sub() }; return l; };
  const B = lg(lg(rel, 'and'), 'or');
  const S = () => {
    if (opt('while')) { const b = B(); eat('do'); return { k: 'while', b, s: S() }; }
    if (opt('if')) { const b = B(); eat('then'); const s = S(); return opt('else') ? { k: 'ifelse', b, s, e: S() } : { k: 'if', b, s }; }
    if (opt('begin')) { const s = L(); eat('end'); return s; }
    if (opt('repeat')) { const s = L(); eat('until'); return { k: 'repeat', s, b: B() }; }
    if (opt('for')) { eat('('); const a = S(); eat(';'); const b = B(); eat(';'); const c = S(); eat(')'); return { k: 'for', a, b, c, s: S() }; }
    if (opt('break')) return { k: 'break' };
    if (opt('continue')) return { k: 'continue' };
    const n = tk[p++]; eat(':='); return { k: 'asg', n, e: E() };
  };
  const L = () => { let l = S(); while (opt(';')) l = { k: 'seq', l, r: S() }; return l; };
  const r = { stmts: L, bool: B, expr: E }[start]();
  if (p !== tk.length) throw Error('thừa: ' + tk.slice(p).join(' ')); return r;
}

/* ---------- Dịch theo ĐNTCP. opt: các công tắc tạo bản sai ---------- */
function compile(ast, o = {}) {
  let nt = 0, nl = 0; const tmp = () => 't' + ++nt, lab = () => 'L' + ++nl;
  const I = s => [{ s }], lb = l => [{ l }];
  const E = e => {
    if (e.k === 'id') return { p: e.n, c: [] };
    if (e.k === 'neg') { const x = E(e.e), t = tmp(); return { p: t, c: [...x.c, ...I(`${t} := uminus ${x.p}`)] }; }
    if (e.k === 'idx') { const x = E(e.i), t = tmp(); return { p: t, c: [...x.c, ...I(`${t} := ${e.n} [ ${x.p} ]`)] }; }
    const l = E(e.l), r = E(e.r), t = tmp(); return { p: t, c: [...l.c, ...r.c, ...I(`${t} := ${l.p} ${e.o} ${r.p}`)] };
  };
  const B = (b, t, f) => {
    if (b.k === 'rel') { const l = E(b.l), r = E(b.r); b.lab = [t, f]; return [...l.c, ...r.c, ...I(`if ${l.p} ${b.o} ${r.p} goto ${t}`), ...I('goto ' + f)]; }
    if (b.k === 'not') return B(b.b, f, t);
    if (b.k === 'or') { const m = lab(); return [...B(b.l, t, o.orBug ? f : m), ...lb(m), ...B(b.r, t, f)]; }
    if (b.k === 'and') { const m = lab(); return [...B(b.l, m, f), ...lb(m), ...B(b.r, t, f)]; }
    return I('goto ' + (b.k === 'true' ? t : f));
  };
  const S = (s, next, brk, cont) => {
    switch (s.k) {
      case 'asg': { const x = E(s.e); return [...x.c, ...I(`${s.n} := ${x.p}`)]; }
      case 'if': { const t = lab(); return [...B(s.b, t, next), ...lb(t), ...S(s.s, next, brk, cont)]; }
      case 'ifelse': { const t = lab(), f = lab(); return [...B(s.b, t, f), ...lb(t), ...S(s.s, next, brk, cont), ...I('goto ' + next), ...lb(f), ...S(s.e, next, brk, cont)]; }
      case 'while': { const g = lab(), t = lab(); return [...lb(g), ...B(s.b, t, next), ...lb(t), ...S(s.s, o.whileBug ? next : g, next, g), ...I('goto ' + g)]; }
      case 'seq': { if (o.seqBug) return [...S(s.l, next, brk, cont), ...S(s.r, next, brk, cont)]; const m = lab(); return [...S(s.l, m, brk, cont), ...lb(m), ...S(s.r, next, brk, cont)]; }
      case 'repeat': { const g = lab(), m = lab(); return [...lb(g), ...S(s.s, m, next, o.contBug ? g : m), ...lb(m), ...B(s.b, next, g)]; }
      case 'break': return I('goto ' + brk);
      case 'continue': return I('goto ' + cont);
      case 'for': return o.forRule(s, next, { S, B, lab, lb, I });
    }
  };
  return { code: [...S(ast, 'L0', 'nil', 'nil'), ...lb('L0')], temps: () => nt, B, E };
}
const show = c => { let out = [], pre = ''; for (const x of c) { if (x.l) pre += x.l + ': '; else { out.push(pre + x.s); pre = ''; } } if (pre) out.push(pre.trim()); return out; };

/* ---------- Máy chạy ---------- */
function run(code, env0, max = 3000) {
  const env = JSON.parse(JSON.stringify(env0)), at = {}, ins = [];
  for (const x of code) if (x.l) at[x.l] = ins.length; else ins.push(x.s);
  const v = t => /^-?\d+$/.test(t) ? +t : (t in env ? env[t] : (() => { throw Error('chưa có ' + t); })());
  const cmp = { '<': (a, b) => a < b, '>': (a, b) => a > b, '=': (a, b) => a === b, '<=': (a, b) => a <= b, '>=': (a, b) => a >= b, '<>': (a, b) => a !== b };
  const ar = { '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b, '/': (a, b) => Math.trunc(a / b), or: (a, b) => +(a || b), and: (a, b) => +(a && b) };
  let pc = 0, n = 0, ifs = 0;
  while (pc < ins.length) {
    if (++n > max) return { loop: true, env };
    const t = ins[pc].split(' '); let to = null;
    if (t[0] === 'goto') to = t[1];
    else if (t[0] === 'if') { ifs++; if (cmp[t[2]](v(t[1]), v(t[3]))) to = t[5]; }
    else if (t[3] === '[') env[t[0]] = env[t[2]][v(t[4])];
    else if (t[2] === 'uminus') env[t[0]] = -v(t[3]);
    else if (t.length === 5) env[t[0]] = ar[t[3]](v(t[2]), v(t[4]));
    else env[t[0]] = v(t[2]);
    if (to !== null) { if (!(to in at)) throw Error('không có nhãn ' + to); pc = at[to]; } else pc++;
  }
  return { env, n, ifs };
}
const pick = (r, ks) => r.loop ? 'LAP' : ks.map(k => r.env[k]);
const evalB = (src, env) => { const b = parse(src, 'bool'); const c = compile({ k: 'asg', n: 'z', e: { k: 'id', n: '0' } });
  const code = [...c.B(b, 'LT', 'LF'), { l: 'LT' }, { s: 'res := 1' }, { s: 'goto LX' }, { l: 'LF' }, { s: 'res := 0' }, { l: 'LX' }];
  const r = run(code, env); return { ifs: r.ifs, to: r.env.res ? 'LT' : 'LF', b, code }; };

console.log('q31: nhãn khi not lồng nhau');
{
  const src = 'not (x < y or not (p = q and r > s))';
  const { b } = evalB(src, { x: 1, y: 1, p: 1, q: 1, r: 2, s: 1 });
  const A = b.b.l, M = b.b.r.b;
  eq([A.lab, M.l.lab, M.r.lab], [['LF', 'L1'], ['L2', 'LF'], ['LT', 'LF']], 'nhãn (x<y), (p=q), (r>s)');
  let same = true;
  for (let m = 0; m < 8; m++) { const e = { x: m & 1 ? 0 : 1, y: 1, p: m & 2 ? 1 : 0, q: 1, r: m & 4 ? 2 : 0, s: 1 };
    if ((evalB(src, e).to === 'LT') !== (!(e.x < e.y) && e.p === e.q && e.r > e.s)) same = false; }
  eq(same, true, 'tương đương x >= y and p = q and r > s trên 8 tổ hợp');
}

console.log('q32: số lệnh if đã chạy');
{
  const src = 'a < b and c < d or not (e < f) and g < h', wrong = 'a < b and (c < d or not (e < f) and g < h)';
  const rows = [[1, 2, 1, 1], [7, 1, 7, 1], [1, 7, 1, 1], [1, 7, 7, 9]].map(([a, c, e, g]) => ({ a, c, e, g, b: 5, d: 5, f: 5, h: 5 }));
  eq(rows.map(r => { const x = evalB(src, r); return [x.ifs, x.to]; }), [[2, 'LT'], [3, 'LT'], [3, 'LF'], [4, 'LF']], '4 bộ dữ liệu');
  eq([evalB(wrong, rows[1]).ifs, evalB(wrong, rows[1]).to], [1, 'LF'], 'bẫy hàng 2 khi cho or ưu tiên hơn and');
}

console.log('q33: param lồng nhau, call p, n lấy n param gần nhất');
{
  const f = (a, b) => 100 * a + b, g = x => x + 7, env0 = { a: { 3: 5 }, i: 3, y: 1 };
  const sim = lines => { const e = { ...env0 }, st = []; const v = t => /^\d+$/.test(t) ? +t : (t in e ? e[t] : (() => { throw 0; })());
    try { for (const l of lines) { let m;
      if ((m = l.match(/^param (\w+)$/))) st.push(v(m[1]));
      else if ((m = l.match(/^(\w+) := call (\w), (\d)$/))) { if (st.length < +m[3]) return 'thiếu param'; const as = st.splice(-m[3]); e[m[1]] = m[2] === 'f' ? f(...as) : g(...as); }
      else if ((m = l.match(/^(\w+) := (\w+) - (\w+)$/))) e[m[1]] = v(m[2]) - v(m[3]);
      else if ((m = l.match(/^(\w+) := a\[i\]$/))) e[m[1]] = e.a[e.i];
      else if ((m = l.match(/^(\w+) := (\w+)$/))) e[m[1]] = v(m[2]); else return 'không hợp lệ'; } } catch (_) { return 'chưa có giá trị'; }
    return st.length ? 'thừa param' : e.x; };
  const want = f(5, g(1)) - 1;
  const O = { a: ['t1 := a[i]', 'param y', 't2 := call g, 1', 'param t1', 'param t2', 't3 := call f, 2', 't4 := t3 - 1', 'x := t4'],
    b: ['t1 := a[i]', 'param t1', 'param y', 't2 := call g, 1', 'param t2', 't3 := call f, 2', 't4 := t3 - 1', 'x := t4'],
    c: ['t1 := a[i]', 'param y', 'param t1', 't2 := call g, 1', 'param t2', 't3 := call f, 2', 't4 := t3 - 1', 'x := t4'],
    d: ['t1 := a[i]', 'param t1', 'param y', 't2 := call g, 1', 't3 := call f, 2', 't4 := t3 - 1', 'x := t4'],
    e: ['param a[i]', 'param y', 't1 := call g, 1', 'param t1', 't2 := call f, 2', 't3 := t2 - 1', 'x := t3'] };
  eq([sim(O.a), sim(O.b)], [want, want], '(a), (b) đúng');
  for (const k of 'cde') ne(sim(O[k]), want, '(' + k + ') → ' + sim(O[k]));
}

console.log('q34: đưa lệnh (2) lên đầu');
{
  const src = [['+', 'a', 'b'], ['*', '(0)', 'c'], ['-', 'd', 'e'], ['/', '(1)', '(2)'], [':=', 'x', '(3)']];
  const ord = [2, 0, 1, 3, 4], pos = ord.reduce((m, o, i) => (m[o] = i, m), {});
  const nw = ord.map(o => src[o].map(s => s.replace(/^\((\d)\)$/, (_, d) => `(${pos[d]})`)));
  eq(nw, [['-', 'd', 'e'], ['+', 'a', 'b'], ['*', '(1)', 'c'], ['/', '(2)', '(0)'], [':=', 'x', '(3)']], 'bảng bộ ba mới');
  eq(ord.map(o => `(${10 + o})`), ['(12)', '(10)', '(11)', '(13)', '(14)'], 'bảng con trỏ bộ ba gián tiếp');
  eq(ord.filter((o, i) => JSON.stringify(nw[i]) !== JSON.stringify(src[o])).length, 2, 'số bộ ba phải sửa nội dung');
  const ev = T => { const e = { a: 7, b: 5, c: 3, d: 9, e: 5 }, r = []; const v = s => /^\(/.test(s) ? r[+s[1]] : e[s];
    T.forEach(([o, a, b], i) => { if (o === ':=') e[a] = v(b); else r[i] = { '+': v(a) + v(b), '-': v(a) - v(b), '*': v(a) * v(b), '/': v(a) / v(b) }[o]; }); return e.x; };
  eq([ev(src), ev(nw)], [9, 9], 'x trước và sau');
  ne(ev(ord.map(o => src[o])), 9, 'nhiễu: đổi chỗ mà giữ nguyên số trong ngoặc');
}

console.log('q35: mảng hai chiều');
{
  const off = (i, j) => ((i - 1) * 20 + (j - 1)) * 4, gen = (b1, b2, b3) => (i, j) => (i * b1 + j) * b2 - b3;
  const same = g => { for (let i = 1; i <= 10; i++) for (let j = 1; j <= 20; j++) if (g(i, j) !== off(i, j)) return false; return true; };
  const good = []; for (const a of [10, 20, 80]) for (const b of [4, 20, 80]) for (const c of [4, 80, 84]) if (same(gen(a, b, c))) good.push([a, b, c]);
  eq(good, [[20, 4, 84]], 'chỉ một bộ lựa chọn đúng trong 27'); eq(off(3, 5), 176, 'độ lệch M[3, 5]');
}

console.log('q36: đọc ngược mã');
{
  const S = { a: 'while x > 0 do if x >= y then x := x - y else if y > z then y := y - 1',
    b: 'while x > 0 do begin if x >= y then x := x - y ; if y > z then y := y - 1 end',
    c: 'while x > 0 do if x >= y then x := x - y else y := y - 1',
    d: 'while x > 0 do if x >= y and y > z then begin x := x - y ; y := y - 1 end' };
  console.log('      ' + show(compile(parse(S.a)).code).join('\n      '));
  const obs = s => { const c = compile(parse(s)).code, o = []; for (let x = 0; x < 7; x++) for (let y = 1; y < 6; y++) for (let z = 0; z < 4; z++) o.push(pick(run(c, { x, y, z }), ['x', 'y'])); return o; };
  const A = obs(S.a); for (const k of 'bcd') ne(obs(S[k]), A, '(' + k + ')');
}

console.log('q37: hậu tố và độ sâu ngăn xếp');
{
  const post = e => e.k === 'id' ? [e.n] : [...post(e.l), ...post(e.r), e.o];
  const depth = p => { let d = 0, m = 0; for (const t of p) { d += /\w/.test(t) ? 1 : -1; m = Math.max(m, d); } return m; };
  eq(['a - b - c', 'a - (b - c)', 'a * (b + c) - d / e', 'a - (b - (c - d))'].map(s => { const p = post(parse(s, 'expr')); return [p.join(' '), depth(p)]; }),
    [['a b - c -', 2], ['a b c - -', 3], ['a b c + * d e / -', 3], ['a b c d - - -', 4]], '4 biểu thức');
}

console.log('q38: for (S1; B; S2) S3');
{
  const src = 'for (i := 0; i < 5; i := i + 1) if i <> 2 then s := s + i', sim = 'for (i := 0; i < 5; i := i + 1) s := s + i';
  const A = (x, next, { S, B, lab, lb, I }) => { const g = lab(), t = lab(), m = lab(); return [...S(x.a, g), ...lb(g), ...B(x.b, t, next), ...lb(t), ...S(x.s, m), ...lb(m), ...S(x.c, g), ...I('goto ' + g)]; };
  const order2 = (x, next, { S, B, lab, lb, I }) => { const g = lab(), t = lab(), m = lab(); return [...S(x.a, g), ...lb(g), ...B(x.b, t, next), ...lb(t), ...S(x.c, m), ...lb(m), ...S(x.s, g), ...I('goto ' + g)]; };
  const toM = (x, next, { S, B, lab, lb, I }) => { const g = lab(), t = lab(), m = lab(); return [...S(x.a, g), ...lb(g), ...B(x.b, t, next), ...lb(t), ...S(x.s, m), ...lb(m), ...S(x.c, g), ...I('goto ' + m)]; };
  const init = (x, next, { S, B, lab, lb, I }) => { const g = lab(), t = lab(), m = lab(); return [...lb(g), ...S(x.a, g), ...B(x.b, t, next), ...lb(t), ...S(x.s, m), ...lb(m), ...S(x.c, g), ...I('goto ' + g)]; };
  const bad = (x, next, { S, B, lab, lb, I }) => { const g = lab(), t = lab(); return [...S(x.a, g), ...lb(g), ...B(x.b, t, next), ...lb(t), ...S(x.s, g), ...S(x.c, g), ...I('goto ' + g)]; };
  const one = (bt, sn) => (x, next, { S, B, lb, I }) => [...S(x.a, 'K1'), ...lb('K1'), ...B(x.b, bt, next), ...lb('K2'), ...S(x.c, 'K1'), ...I('goto K1'), ...lb('K3'), ...S(x.s, sn), ...I('goto K2')];
  const go = (r, p = src) => run(compile(parse(p), { forRule: r }).code, { s: 0 });
  const R = r => pick(go(r), ['i', 's']);
  eq(R(A), [5, 8], '(a) đúng'); ne(R(order2), [5, 8], '(a) S2 trước S3'); ne(R(toM), [5, 8], '(a) goto S3.next'); ne(R(init), [5, 8], '(a) S1 trong vòng lặp');
  const b = go(bad); eq([b.loop, b.env.i, b.env.s], [true, 2, 1], '(b) S3.next = begin: lặp mãi ở i = 2, s = 1');
  eq(R(one('K3', 'K2')), [5, 8], '(c) đúng'); ne(R(one('K2', 'K3')), [5, 8], '(c) L2,L3'); ne(R(one('K3', 'K1')), [5, 8], '(c) L3,L1'); ne(R(one('K2', 'K1')), [5, 8], '(c) L2,L1');
  eq(go(one('K3', 'K2'), sim).n - go(A, sim).n, 5, '(d) 5 vòng chạy thêm 5 lệnh, tức 1 lệnh mỗi vòng');
}

console.log('q39: flag := p < q or r < s');
{
  const num = [['if p < q goto A3'], ['t1 := 0'], ['goto A4'], ['t1 := 1', 'A3'], ['if r < s goto A7', 'A4'], ['t2 := 0'], ['goto A8'], ['t2 := 1', 'A7'], ['t3 := t1 or t2', 'A8'], ['flag := t3']].flatMap(([s, l]) => l ? [{ l }, { s }] : [{ s }]);
  const J = (bt, bf, tail) => { const c = compile({ k: 'asg', n: 'z', e: { k: 'id', n: '0' } }); return [...c.B(parse('p < q or r < s', 'bool'), bt, bf), ...tail, { l: 'LN' }]; };
  const T = [{ l: 'BT' }, { s: 'flag := 1' }, { s: 'goto LN' }, { l: 'BF' }, { s: 'flag := 0' }], jmp = J('BT', 'BF', T);
  const cnt = c => c.filter(x => x.s).length, X = [{ p: 1, q: 2, r: 2, s: 1 }, { p: 2, q: 1, r: 2, s: 1 }];
  eq([[cnt(num), cnt(jmp)], ...X.map(e => [run(num, e).n, run(jmp, e).n])], [[10, 7], [7, 3], [8, 5]], '(b) số lệnh sinh ra; chạy khi đúng/sai; sai/sai');
  const all = c => [0, 1, 2, 3].map(m => run(c, { p: m & 1 ? 0 : 2, q: 1, r: m & 2 ? 0 : 2, s: 1, flag: 9 }).env.flag);
  eq([all(num), all(jmp)], [[0, 1, 1, 1], [0, 1, 1, 1]], 'hai cách cùng giá trị');
  ne(all(J('BT', 'BF', T.filter(x => x.s !== 'goto LN'))), [0, 1, 1, 1], '(a) thiếu goto S.next');
  ne(all(J('BF', 'BT', T)), [0, 1, 1, 1], '(a) đảo nhãn'); ne(all(J('LN', 'LN', T)), [0, 1, 1, 1], '(a) cả hai nhãn = S.next');
  eq([['t1 := g or h', 'f := t1'].length, 4 + 3], [2, 7], '(c) f := g or h: số / nhảy tắt');
}

console.log('q40: ba bản ĐNTCP sai');
{
  const P = [['while i < 4 do begin i := i + 1 ; if i > 2 then s := s + i end', { i: 0, s: 0 }, ['i', 's']],
    ['begin if a < b then x := 1 ; y := 2 end', { a: 5, b: 3, x: 0, y: 0 }, ['x', 'y']],
    ['if a < b or c < d then x := 1 else x := 2', { a: 5, b: 3, c: 1, d: 4, x: 0 }, ['x']],
    ['while i < 3 or j < 3 do begin if i < 3 then i := i + 1 ; j := j + 1 end', { i: 1, j: 0 }, ['i', 'j']]];
  const res = P.map(([s, e, k]) => { const f = o => pick(run(compile(parse(s), o).code, e), k), ok = f({}); console.log('      gốc: ' + ok);
    return [{ whileBug: 1 }, { seqBug: 1 }, { orBug: 1 }].map(o => { const r = f(o); return r === 'LAP' ? r : JSON.stringify(r) === JSON.stringify(ok) ? 'OK' : 'SAI'; }); });
  eq(res, [['SAI', 'OK', 'OK'], ['OK', 'SAI', 'OK'], ['OK', 'OK', 'SAI'], ['OK', 'LAP', 'SAI']], 'T1..T4 × M1..M3');
}

console.log('tl5: break, continue');
{
  const src = 'repeat i := i + 1 ; if i = 5 then continue ; if x > 9 then break ; x := x + i until i >= 5', a = parse(src);
  const c = compile(a); console.log('      ' + show(c.code).join('\n      '));
  eq([c.code.filter(x => x.s).length, c.temps()], [12, 2], 'số lệnh, số biến tạm');
  eq(pick(run(c.code, { i: 0, x: 1 }), ['i', 'x']), [5, 11], 'kết quả đúng');
  eq(pick(run(compile(a, { contBug: 1 }).code, { i: 0, x: 1 }), ['i', 'x']), [6, 11], 'khi S1.cont = begin');
}

console.log('tl6: while + and + mảng + if-else + ghép lệnh');
{
  const src = 'while i <= n and a[i] <> k do if a[i] < 0 or a[i] > m then i := i + 2 else begin s := s + a[i] ; i := i + 1 end';
  const c = compile(parse(src)); console.log('      ' + show(c.code).join('\n      '));
  eq([c.code.filter(x => x.s).length, c.temps()], [20, 7], 'số lệnh, số biến tạm');
  const arr = { 1: 3, 2: -1, 3: 9, 4: 5, 5: 4, 6: 7 }, r = run(c.code, { i: 1, n: 6, k: 7, m: 8, s: 0, a: arr });
  eq([r.env.s, r.env.i, r.ifs], [12, 6, 17], 's, i, số lệnh if đã chạy');
  let ok = true;
  for (let n = 0; n <= 6; n++) for (const k of [7, 4, 99]) for (const m of [2, 8]) { let i = 1, s = 0; while (i <= n && arr[i] !== k) { if (arr[i] < 0 || arr[i] > m) i += 2; else { s += arr[i]; i++; } }
    const q = run(c.code, { i: 1, n, k, m, s: 0, a: arr }); if (q.env.s !== s || q.env.i !== i) ok = false; }
  eq(ok, true, 'khớp chương trình nguồn trên 42 bộ dữ liệu');
}

console.log('Đối chiếu đáp án trong web/data/ch11.js');
{
  const Q = id => byId['ch11-' + id];
  const grid = q => q.rows.map((_, r) => q.cols.map((_, c) => q.answer[r + '|' + c]));
  // Mã trong đề / lời giải -> dạng máy chạy; đổi tên nhãn theo thứ tự xuất hiện để so hai bản mã
  const toCode = txt => txt.split('\n').flatMap(l => {
    const m = l.trim().match(/^(L\d+):\s*(.*)$/), out = m ? [{ l: m[1] }] : [], s = m ? m[2] : l.trim();
    if (s) out.push({ s: s.replace(/(\w+)\[(\w+)\]/, '$1 [ $2 ]') });
    return out;
  });
  const canon = c => { const n = {}; const r = x => n[x] || (n[x] = 'N' + Object.keys(n).length); return c.map(x => x.l ? { l: r(x.l) } : { s: x.s.replace(/\bL\d+\b/g, r) }); };
  const block = (s, k) => s.split('```')[2 * k + 1].trim();
  const dich = src => compile(parse(src)).code;

  eq(grid(Q('q31')), [['LF', 'L1'], ['L2', 'LF'], ['LT', 'LF']], 'q31 trong file');
  eq(Q('q32').rows.map((row, i) => {
    const [a, c, e, g] = row.split(', ').map(Number), x = evalB(block(Q('q32').stem, 0).replace('B = ', ''), { a, c, e, g, b: 5, d: 5, f: 5, h: 5 });
    return [String(x.ifs), x.to].join() === grid(Q('q32'))[i].join();
  }), [true, true, true, true], 'q32: đề và đáp án trong file khớp bộ dịch');
  eq(Q('q33').answer, ['a', 'b'], 'q33 trong file');
  eq(grid(Q('q34')).map((r, i) => r.map((v, c) => v || Q('q34').given[i + '|' + c].replace(/`/g, ''))),
    [['-', 'd', 'e', '(12)'], ['+', 'a', 'b', '(10)'], ['*', '(1)', 'c', '(11)'], ['/', '(2)', '(0)', '(13)'], [':=', 'x', '(3)', '(14)']], 'q34 trong file (cả ô cho sẵn)');
  eq(Q('q35').blanks.map(b => b.answer), ['20', '4', '84', 'M[t4]'], 'q35 trong file');
  const bt = s => s.replace(/^`|`$/g, '');
  eq(Q('q36').options.map(o => JSON.stringify(canon(toCode(block(Q('q36').stem, 0)))) === JSON.stringify(canon(dich(bt(o.text))))), [true, false, false, false], 'q36: chỉ phương án (a) dịch ra đúng mã trong đề');
  const post = e => e.k === 'id' ? [e.n] : [...post(e.l), ...post(e.r), e.o];
  eq(Q('q37').rows.map((s, i) => post(parse(s, 'expr')).join(' ') === Q('q37').answer[i + '|0']), [true, true, true, true], 'q37 trong file');
  eq(Q('q37').rows.map((_, i) => Q('q37').answer[i + '|1']), ['2', '3', '3', '4'], 'q37: số ô trong file');
  eq(Q('q38').parts.map(p => p.answer[0]), ['a', 'a', 'a', 'a'], 'q38 trong file');
  eq(grid(Q('q39').parts[1]), [['10', '7'], ['7', '3'], ['8', '5']], 'q39(b) trong file');
  eq(grid(Q('q40')), [['SAI', 'OK', 'OK'], ['OK', 'SAI', 'OK'], ['OK', 'OK', 'SAI'], ['OK', 'LAP', 'SAI']], 'q40 trong file');
  for (const [id, sk, ek] of [['tl5', 1, 1], ['tl6', 0, 0]]) {
    const src = block(Q(id).stem, sk).replace(/\s+/g, ' '), code = toCode(block(Q(id).explanation, ek));
    const strip = c => { const used = c.filter(x => x.s).map(x => x.s).join(' '); return c.filter(x => x.s || new RegExp('\\b' + x.l + '\\b').test(used)); };
    eq(canon(strip(code)), canon(strip(dich(src))), id + ': mã trong lời giải trùng mã do bộ dịch sinh từ đề');
  }
  ['q35', 'q37', 'q38', 'q39', 'tl5'].forEach(id => ok(/mở rộng ngoài slide/i.test(Q(id).stem) && /mở rộng ngoài slide/.test(Q(id).ref), id + ': có nhãn "mở rộng ngoài slide" ở đề và ref'));
}
}

if (fails.length) {
  console.error('\nCÓ ' + fails.length + ' KIỂM TRA THẤT BẠI:\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log('\nOK – toàn bộ kiểm tra Bài 11 đều đạt.');
