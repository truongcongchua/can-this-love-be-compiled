/* Kiểm tra đáp án và tính nhất quán của web/data/ch02.js:  node web/tools/check-ch02.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');

const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); else console.log('  ok  ' + m); };

/* Nạp trực tiếp dữ liệu _registry.js + ch02.js để đối chiếu */
const root = path.join(__dirname, '..');
global.window = global;
const load = f => vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
load('data/_registry.js');
load('data/ch02.js');

const ch2 = DATA.chapters[2];
const qById = Object.fromEntries(ch2.questions.map(q => [q.id, q]));

/* ---------- 1. Kiểm tra tập ký hiệu BNF (q10, q14) ---------- */
console.log('1. Tap ky hieu BNF (q10, q14)');
function analyzeBNF(ruleLines, start) {
  const nts = new Set();
  const rhsSyms = new Set();
  for (const line of ruleLines) {
    const [lhs, rhs] = line.split('→').map(s => s.trim());
    nts.add(lhs);
    for (const alt of rhs.split('|')) {
      for (const sym of alt.trim().split(/\s+/)) {
        if (sym && sym !== 'ε') rhsSyms.add(sym);
      }
    }
  }
  const ts = new Set([...rhsSyms].filter(s => !nts.has(s)));
  return { start, nts, ts };
}

const bnf12 = analyzeBNF([
  '<assignment> → id := <expression>',
  '<expression> → <expression> + <expression> | <expression> * <expression> | id | num'
], '<assignment>');
ok(bnf12.start === '<assignment>' && bnf12.nts.has('<expression>') && bnf12.nts.size === 2, 'tr.12: ky hieu dau va KKT');
ok(['id', ':=', '+', '*', 'num'].every(t => bnf12.ts.has(t)) && bnf12.ts.size === 5, 'tr.12: 5 ky hieu ket thuc');
{
  const q10 = qById['ch2-q10'];
  const expect = q10.rows.map(sym => sym === bnf12.start ? 'DAU' : (bnf12.nts.has(sym) ? 'KKT' : 'KT'));
  ok(expect.every((v, i) => q10.answer[i + '|0'] === v), 'ch2-q10: dap an khop phan tich BNF');
}

const bnf14 = analyzeBNF([
  '<stmt> → if <cond> then <assign>',
  '<cond> → id < num | id == num',
  '<assign> → id := num'
], '<stmt>');
ok(bnf14.start === '<stmt>' && bnf14.nts.has('<cond>') && bnf14.nts.has('<assign>'), 'q14: KKT cua van pham if-then');
ok(bnf14.ts.has(':=') && !bnf14.nts.has(':='), 'q14: := la ky hieu ket thuc');
{
  const bMap = Object.fromEntries(qById['ch2-q14'].blanks.map(b => [b.id, b.answer]));
  ok(bMap.b1 === bnf14.start && bMap.b2 === '<cond>' && bMap.b3 === ':=', 'ch2-q14: dap an cloze khop BNF');
}

/* ---------- 2. Dem so cay phan tich cu phap (q18) ---------- */
console.log('2. So cay & tinh nhap nhang van pham tr.5/12 (q18)');
const rules = {
  '<assignment>': [['id', ':=', '<expression>']],
  '<expression>': [
    ['<expression>', '+', '<expression>'],
    ['<expression>', '*', '<expression>'],
    ['id'],
    ['num']
  ]
};
const isNT = s => s in rules;
function countTrees(tokens) {
  const memo = new Map();
  function go(form) {
    const key = form.join(' ');
    if (memo.has(key)) return memo.get(key);
    const i = form.findIndex(isNT);
    const pre = i < 0 ? form : form.slice(0, i);
    if (!pre.every((s, k) => tokens[k] === s)) { memo.set(key, 0); return 0; }
    if (form.length > tokens.length) { memo.set(key, 0); return 0; }
    let res = 0;
    if (i < 0) res = form.length === tokens.length ? 1 : 0;
    else {
      for (const rhs of rules[form[i]]) {
        res += go([...form.slice(0, i), ...rhs, ...form.slice(i + 1)]);
      }
    }
    memo.set(key, res);
    return res;
  }
  return go(['<assignment>']);
}
ok(countTrees(['id', ':=', 'id']) === 1, 'q18(a): id := id chi co dung 1 cay');
ok(countTrees(['id', ':=', 'id', '+', 'num']) === 1, 'q18(a): id := id + num co 1 cay');
ok(countTrees(['id', ':=', 'id', '+', 'id', '*', 'num']) === 2, 'q18(a): id := id + id * num co 2 cay -> nhap nhang');
{
  const initial = 10.0, rate = 2.0, n = 60;
  const goodTreeVal = initial + (rate * n);
  const badTreeVal = (initial + rate) * n;
  ok(goodTreeVal === 130.0 && badTreeVal === 720.0 && goodTreeVal !== badTreeVal, 'q18(b): cay + duoi * cho 720.0 thay vi 130.0');
}

/* ---------- 3. Mo phong thuc thi IR & Assembly (q12, q16, q17, q19, tl1) ---------- */
console.log('3. Mo phong ma 3 dia chi, toi uu & Assembly (q12, q16, q17, q19, tl1)');
function runIR(lines, initEnv) {
  const env = Object.assign({}, initEnv);
  const val = tok => {
    if (/^-?\d+(\.\d+)?$/.test(tok)) return Number(tok);
    if (!(tok in env)) throw new Error('Bien chua khoi tao: ' + tok);
    return env[tok];
  };
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    const mCast = line.match(/^(\w+)\s*:=\s*inttoreal\((\w+)\)$/);
    if (mCast) { env[mCast[1]] = Number(val(mCast[2])); continue; }
    const mBin = line.match(/^(\w+)\s*:=\s*(\S+)\s*([+\-*])\s*(\S+)$/);
    if (mBin) {
      const a = val(mBin[2]), op = mBin[3], b = val(mBin[4]);
      env[mBin[1]] = op === '+' ? a + b : (op === '-' ? a - b : a * b);
      continue;
    }
    const mAssign = line.match(/^(\w+)\s*:=\s*(\S+)$/);
    if (mAssign) { env[mAssign[1]] = val(mAssign[2]); continue; }
    throw new Error('Khong hieu lenh IR: ' + line);
  }
  return env;
}

function runAsm(lines, initEnv) {
  const env = Object.assign({}, initEnv);
  const regs = {};
  const validRegs = new Set(['R1', 'R2']);
  const isReg = t => validRegs.has(t);
  const readOp = t => {
    if (t.startsWith('#')) return Number(t.slice(1));
    if (isReg(t)) {
      if (!(t in regs)) throw new Error('Thanh ghi chua khoi tao: ' + t);
      return regs[t];
    }
    if (/^id\d+$/.test(t)) {
      if (!(t in env)) throw new Error('Bien chua khoi tao: ' + t);
      return env[t];
    }
    throw new Error('Toan hang khong hop le: ' + t);
  };
  const writeOp = (t, v) => {
    if (isReg(t)) regs[t] = v;
    else if (/^id\d+$/.test(t)) env[t] = v;
    else throw new Error('Dich khong hop le: ' + t);
  };

  for (const raw of lines) {
    const line = raw.split(';')[0].trim();
    if (!line) continue;
    const m = line.match(/^(MOVF|ADDF|SUBF|MULF)\s+([^,]+),\s*(\S+)$/);
    if (!m) throw new Error('Cu phap Assembly loi: ' + line);
    const [, op, src, dst] = m;
    if (op === 'MOVF') writeOp(dst, readOp(src));
    else if (op === 'ADDF') writeOp(dst, readOp(dst) + readOp(src));
    else if (op === 'SUBF') writeOp(dst, readOp(dst) - readOp(src));
    else if (op === 'MULF') writeOp(dst, readOp(dst) * readOp(src));
  }
  return env;
}

const testCases = [
  { id2: 10.5, id3: 2.0 },
  { id2: -3.25, id3: 4.5 },
  { id2: 0.0, id3: 7.25 }
];

// q12 & q19: Position := Initial + Rate * 60
{
  const ir4 = ['temp1 := inttoreal(60)', 'temp2 := id3 * temp1', 'temp3 := id2 + temp2', 'id1 := temp3'];
  const ir2 = ['temp1 := id3 * 60.0', 'id1 := id2 + temp1'];
  const asmOk = ['MOVF id3, R2', 'MULF #60.0, R2', 'MOVF id2, R1', 'ADDF R2, R1', 'MOVF R1, id1'];
  const asmBadSlide = ['MOVF id3, R2', 'MULF #60.0, R', 'MOVF id2, R1', 'ADDF R2, R1', 'MOVF R1, id1'];

  let allMatch = true;
  for (const tc of testCases) {
    const expected = tc.id2 + tc.id3 * 60.0;
    if (runIR(ir4, tc).id1 !== expected || runIR(ir2, tc).id1 !== expected || runAsm(asmOk, tc).id1 !== expected) {
      allMatch = false;
    }
  }
  ok(allMatch, 'q12 & q19: IR 4 lenh == IR toi uu 2 lenh == Assembly R2 tren moi bo test');

  let slideFailed = false;
  try { runAsm(asmBadSlide, testCases[0]); } catch (e) { slideFailed = true; }
  ok(slideFailed, 'q19(a): MULF #60.0, R (loi slide) bi tu choi dung');
}

// q16: Total := Base + Count * 10
{
  const bMap = Object.fromEntries(qById['ch2-q16'].blanks.map(b => [b.id, b.answer]));
  const ir4 = [
    `temp1 := ${bMap.b1}(10)`,
    `temp2 := id3 * ${bMap.b2}`,
    'temp3 := id2 + temp2',
    'id1 := temp3'
  ];
  const ir2 = [
    `temp1 := id3 * ${bMap.b3}`,
    `${bMap.b4} := id2 + temp1`
  ];
  ok(testCases.every(tc => {
    const exp = tc.id2 + tc.id3 * 10.0;
    return runIR(ir4, tc).id1 === exp && runIR(ir2, tc).id1 === exp;
  }), 'q16: Total := Base + Count * 10 khop IR truoc & sau toi uu');
}

// q17: id1 := id2 * (id3 - 2.5)
{
  const q17 = qById['ch2-q17'];
  const extractCode = txt => txt.replace(/```/g, '').trim().split('\n');
  const ansId = q17.answer[0];
  for (const opt of q17.options) {
    const lines = extractCode(opt.text);
    if (opt.id === ansId) {
      const pass = testCases.every(tc => runAsm(lines, tc).id1 === tc.id2 * (tc.id3 - 2.5));
      ok(pass, 'q17: phuong an dung khop id2 * (id3 - 2.5)');
    } else {
      let allSame = true;
      for (const tc of testCases) {
        try {
          if (runAsm(lines, Object.assign({ id1: 999 }, tc)).id1 !== tc.id2 * (tc.id3 - 2.5)) {
            allSame = false; break;
          }
        } catch (e) { allSame = false; break; }
      }
      ok(!allSame, 'q17: phuong an nhieu "' + opt.id + '" that su sai');
    }
  }
}

// tl1: Cost := Fixed + Price * 20
{
  const tl1 = qById['ch2-tl1'];
  const ir4 = ['temp1 := inttoreal(20)', 'temp2 := id3 * temp1', 'temp3 := id2 + temp2', 'id1 := temp3'];
  const ir2 = ['temp1 := id3 * 20.0', 'id1 := id2 + temp1'];
  const extractCode = txt => txt.replace(/```/g, '').trim().split('\n');
  const p3 = tl1.parts[2];
  for (const opt of p3.options) {
    const lines = extractCode(opt.text);
    if (opt.id === p3.answer[0]) {
      const tc0 = { id2: 10.5, id3: 2.0 };
      const pass = testCases.every(tc => {
        const exp = tc.id2 + tc.id3 * 20.0;
        return runIR(ir4, tc).id1 === exp && runIR(ir2, tc).id1 === exp && runAsm(lines, tc).id1 === exp;
      }) && runAsm(lines, tc0).id1 === 50.5;
      ok(pass, 'tl1: Cost := Fixed + Price * 20 (10.5 + 2.0*20 == 50.5)');
    } else {
      let allSame = true;
      for (const tc of testCases) {
        try {
          if (runAsm(lines, Object.assign({ id1: 999 }, tc)).id1 !== tc.id2 + tc.id3 * 20.0) {
            allSame = false; break;
          }
        } catch (e) { allSame = false; break; }
      }
      ok(!allSame, 'tl1 p3: phuong an nhieu "' + opt.id + '" that su sai');
    }
  }
}

/* ---------- 4. Kiem tra cau truc & quy uoc markdown ch02.js ---------- */
console.log('4. Quy uoc noi dung ch02.js');
ok(ch2.notes.length === 5, 'Du 5 the kien thuc K1-K5');
ok(ch2.questions.filter(q => !q.essay).length === 38, 'Du 38 cau trac nghiem (20 goc + 12 nang cao + 6 co ban)');
ok(ch2.questions.filter(q => q.essay).length === 3, 'Du 3 bai tu luan (tl1-tl3)');

let boldWithStar = false, tableRowMd = false;
function scanStr(lbl, s) {
  if (typeof s !== 'string') return;
  const parts = s.split('```');
  parts.forEach((p, idx) => {
    if (idx % 2 === 0) {
      const rendered = p.replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
      if (rendered.includes('**')) {
        boldWithStar = true;
        console.error('  MD FAIL at ' + lbl + ': ' + rendered);
      }
    }
  });
}
ch2.notes.forEach((n, i) => {
  scanStr('note ' + i + ' title', n.title);
  scanStr('note ' + i + ' body', n.body);
  (n.pitfalls || []).forEach((x, j) => scanStr('note ' + i + ' pitfall ' + j, x));
});
ch2.questions.forEach(q => {
  scanStr(q.id + ' stem', q.stem);
  scanStr(q.id + ' explanation', q.explanation);
  if (q.solution) scanStr(q.id + ' solution', q.solution);
  (q.options || []).forEach(o => { scanStr(q.id + '.' + o.id + ' text', o.text); scanStr(q.id + '.' + o.id + ' why', o.why); });
  (q.parts || []).forEach((p, i) => {
    scanStr(q.id + '#' + i + ' stem', p.stem);
    scanStr(q.id + '#' + i + ' explanation', p.explanation);
    (p.options || []).forEach(o => { scanStr(q.id + '#' + i + '.' + o.id + ' text', o.text); scanStr(q.id + '#' + i + '.' + o.id + ' why', o.why); });
  });
  if (q.type === 'table') {
    q.rows.forEach(r => { if (/`|\*\*/.test(r)) tableRowMd = true; });
  }
});
ok(!boldWithStar, 'Khong co ky tu * nam trong **...**');
ok(!tableRowMd, 'Mang rows cua cau table la plain text (khong chua ` hay **)');

if (fails.length) {
  console.error('\nTHAT BAI (' + fails.length + '):\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log('\nOK – tat ca kiem tra Bai 2 deu dat.');
