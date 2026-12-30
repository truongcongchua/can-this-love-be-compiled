/* Kiểm tra lại đáp án tính toán, mô phỏng Scanner/FLEX và mini-markdown của web/data/ch05.js:
   node web/tools/check-ch05.js
   Mục 6 (câu nâng cao q29–q39, tl5, tl6) chạy FLEX thật và 1_Scanner thật ở tiến trình con, 6 phần, tối đa 3 phần cùng lúc
   (gọi riêng: node web/tools/check-ch05.js flex1 | flex2 | flex3 | kpl1 | kpl2 | kpl3). Bản biên dịch được lưu ở
   <thư mục tạm>/it3323-check-ch05 theo mã băm của mã nguồn, nên lần chạy sau nhanh hơn. Cần gcc và flex
   (tìm trong PATH, rồi C:/msys64/usr/bin/flex.exe); thiếu thì bỏ qua phần đó và báo rõ. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const os = require('os');
const crypto = require('crypto');
const { spawn, spawnSync } = require('child_process');

const root = path.join(__dirname, '..');
global.window = global;
const load = f => vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
load('js/util.js');
load('data/_registry.js');
load('data/ch05.js');

const fails = [];
const ok = (c, m) => {
  if (!c) fails.push(m);
  else console.log('  ok  ' + m);
};

const part = process.argv[2] || 'all';
const ch5 = DATA.chapters[5];
if (part === 'all') {
ok(!!ch5, 'tồn tại chương 5 trong DATA');
ok(ch5.notes.length === 7, 'đủ 7 thẻ kiến thức K1–K7');
const regularQs = ch5.questions.filter(q => !q.essay);
const essayQs = ch5.questions.filter(q => q.essay);
ok(regularQs.length === 57 && essayQs.length === 6, 'đúng 57 câu trắc nghiệm + 6 bài tự luận');

const byLevel = { 1: 0, 2: 0, 3: 0, 4: 0 };
regularQs.forEach(q => { byLevel[q.level]++; });
ok(byLevel[1] === 15 && byLevel[2] === 18 && byLevel[3] === 17 && byLevel[4] === 7,
   `phân bố mức 1/2/3/4 = ${byLevel[1]}/${byLevel[2]}/${byLevel[3]}/${byLevel[4]} (chuẩn 15/18/17/7)`);

ch5.questions.forEach(q => {
  ok(/tr\.\d+/.test(q.ref || ''), `${q.id}: ref có số trang (${q.ref})`);
  if (q.type === 'table') {
    const hasTick = [...q.rows, ...q.cols].some(s => String(s).includes('`'));
    ok(!hasTick, `${q.id}: table rows/cols không chứa backtick`);
  }
});

// Tiện ích sinh mọi xâu trên bảng chữ độ dài <= maxLen
function allStrings(alpha, maxLen) {
  const res = [''];
  let layer = [''];
  for (let l = 1; l <= maxLen; l++) {
    const next = [];
    for (const s of layer) for (const c of alpha) next.push(s + c);
    res.push(...next);
    layer = next;
  }
  return res;
}

console.log('1. Kiểm tra các ÔHĐ (q09, q10, q16, q28, tl1)');
{
  // q09: cửa một chiều tr.8
  let st = 'CLOSED';
  const trace = [st];
  for (const sig of ['REAR', 'BOTH', 'FRONT', 'REAR', 'NEITHER']) {
    if (st === 'CLOSED') st = (sig === 'FRONT') ? 'OPEN' : 'CLOSED';
    else st = (sig === 'NEITHER') ? 'CLOSED' : 'OPEN';
    trace.push(st);
  }
  ok(trace.join(' -> ') === 'CLOSED -> CLOSED -> CLOSED -> OPEN -> OPEN -> CLOSED', 'q09: vết cửa một chiều');

  // q10: ÔHĐ 3 chữ 'a' liên tiếp tr.13
  const d10 = {
    q0: { a: 'q1', b: 'q0' },
    q1: { a: 'q2', b: 'q0' },
    q2: { a: 'q3', b: 'q0' },
    q3: { a: 'q3', b: 'q3' }
  };
  ok(d10.q2.b === 'q0' && d10.q3.b === 'q3', 'q10: δ(q2, b)=q0 và δ(q3, b)=q3');

  // q16: đối chiếu từng ô bảng ch5-q16 với kiểm tra vét cạn trên 2047 xâu
  const q16 = DATA.byId('ch5-q16');
  const d16 = {};
  q16.rows.forEach((r, ri) => {
    d16[r] = {};
    q16.cols.forEach((c, ci) => { d16[r][c] = q16.answer[`${ri}|${ci}`]; });
  });
  const binStrings = allStrings(['0', '1'], 10);
  const runDFA = (delta, start, acc, s) => {
    let q = start;
    for (const ch of s) q = delta[q][ch];
    return acc.has(q);
  };
  ok(binStrings.every(s => runDFA(d16, 'q0', new Set(['q2']), s) === s.endsWith('01')),
     'q16: bảng đáp án ch5-q16 khớp 2047/2047 xâu nhị phân kết thúc bằng 01');

  // q28: không chứa 00, tối thiểu 3 trạng thái
  const d28 = {
    q0: { '0': 'q1', '1': 'q0' },
    q1: { '0': 'q2', '1': 'q0' },
    q2: { '0': 'q2', '1': 'q2' }
  };
  const re28 = /^(1|01)*(0)?$/;
  const re28Wrong = /^(1|01)*$/;
  ok(binStrings.every(s => runDFA(d28, 'q0', new Set(['q0', 'q1']), s) === !s.includes('00')),
     'q28: ÔHĐ 3 trạng thái khớp 2047/2047 xâu không chứa 00');
  ok(binStrings.every(s => re28.test(s) === !s.includes('00')),
     'q28: regex (1+01)*(ε+0) khớp 2047/2047 xâu không chứa 00');
  ok(!re28Wrong.test('0') && !re28Wrong.test('10'), 'q28: phản ví dụ (1+01)* bỏ sót "0", "10"');

  // tl1: kết thúc bằng ab trên {a, b}
  const dTL1 = {
    q0: { a: 'q1', b: 'q0' },
    q1: { a: 'q1', b: 'q2' },
    q2: { a: 'q1', b: 'q0' }
  };
  const abStrings = allStrings(['a', 'b'], 10);
  const reTL1 = /^(a|b)*ab$/;
  ok(abStrings.every(s => runDFA(dTL1, 'q0', new Set(['q2']), s) === s.endsWith('ab') && reTL1.test(s) === s.endsWith('ab')),
     'tl1: ÔHĐ và regex (a+b)*ab khớp 2047/2047 xâu');
  const traceStr = (delta, s) => {
    let q = 'q0';
    const out = [q];
    for (const c of s) { q = delta[q][c]; out.push(q); }
    return out;
  };
  ok(traceStr(dTL1, 'baab').join('->') === 'q0->q0->q1->q1->q2', 'tl1: vết baab chấp nhận tại q2');
  ok(traceStr(dTL1, 'aaba').join('->') === 'q0->q1->q1->q2->q1', 'tl1: vết aaba từ chối tại q1');
}

console.log('2. Kiểm tra biểu thức chính quy (q14, q22, q24)');
{
  const ab8 = allStrings(['a', 'b'], 8);
  const re14a = /^1(0|1)*$/;
  const re14b = /^(a|b)*aaa(a|b)*$/;
  ok(re14a.test('1') && re14a.test('1010') && !re14a.test('01'), 'q14: 1(0+1)* nhận cả "1"');
  ok(re14b.test('aaaa') && re14b.test('abaaab'), 'q14: (a+b)*aaa(a+b)* nhận > 3 chữ a');

  const re22 = /^b*ab*ab*$/;
  const re22b = /^(a|b)*a(a|b)*a(a|b)*$/;
  const re22c = /^b*aab*$/;
  const re22d = /^(b*a)*$/;
  ok(ab8.every(s => re22.test(s) === ([...s].filter(c => c === 'a').length === 2)),
     'q22: b*ab*ab* khớp đúng tập có 2 chữ a');
  ok(re22b.test('aaa') && !re22c.test('aba') && !re22d.test('aab'),
     'q22: 3 phương án nhiễu đều có phản ví dụ cụ thể');

  const q24 = DATA.byId('ch5-q24');
  const reComment = /^\(\*([^*]|(\*+[^*)]))*\*+\)$/;
  q24.rows.forEach((sample, idx) => {
    const expected = reComment.test(sample) ? 'KHOP' : 'KHONG';
    ok(q24.answer[`${idx}|0`] === expected, `q24: mẫu "${sample}" -> ${expected}`);
  });
}

console.log('3. Kiểm tra mô phỏng Scanner KPL theo 1_Scanner (tr.14, q17, q18, q25, q26, tl2)');
const KEYWORDS = new Set([
  'PROGRAM', 'CONST', 'TYPE', 'VAR', 'INTEGER', 'CHAR', 'ARRAY', 'OF',
  'FUNCTION', 'PROCEDURE', 'BEGIN', 'END', 'CALL', 'IF', 'THEN', 'ELSE',
  'WHILE', 'DO', 'FOR', 'TO'
]);

function scanKPL(input, opts = {}) {
  let pos = 0, lineNo = 1, colNo = 0, currentChar = null;
  const out = [];
  let errOccurred = false;

  function readChar() {
    if (pos >= input.length) {
      currentChar = null;
      colNo++;
      return null;
    }
    currentChar = input[pos++];
    colNo++;
    if (currentChar === '\n') {
      lineNo++;
      colNo = 0;
    }
    return currentChar;
  }

  const isSpace = c => c !== null && [' ', '\t', '\n', '\r', '\v', '\f'].includes(c);
  const isLetter = c => c !== null && /^[a-zA-Z]$/.test(c);
  const isDigit = c => c !== null && /^[0-9]$/.test(c);

  function err(code, ln, cn) {
    errOccurred = true;
    out.push({ pos: `${ln}-${cn}`, code, full: `${ln}-${cn}:${code}`, error: true });
  }
  function pushTok(ln, cn, type, extra) {
    out.push({ pos: `${ln}-${cn}`, type, full: extra ? `${ln}-${cn}:${type}(${extra})` : `${ln}-${cn}:${type}`, error: false });
  }

  readChar();
  while (!errOccurred) {
    while (isSpace(currentChar)) readChar();
    if (currentChar === null) break;

    const ln = lineNo, cn = colNo;
    if (isLetter(currentChar)) {
      let s = '', tooLong = false;
      while (isLetter(currentChar) || isDigit(currentChar)) {
        if (s.length < 15) s += currentChar;
        else tooLong = true;
        readChar();
      }
      if (tooLong) { err('ERR_IDENTTOOLONG', ln, cn); break; }
      const up = s.toUpperCase();
      if (KEYWORDS.has(up)) pushTok(ln, cn, `KW_${up}`);
      else pushTok(ln, cn, 'TK_IDENT', s);
      continue;
    }
    if (isDigit(currentChar)) {
      let s = '';
      while (isDigit(currentChar)) {
        if (s.length < 15) s += currentChar;
        readChar();
      }
      pushTok(ln, cn, 'TK_NUMBER', s);
      continue;
    }
    if (currentChar === "'") {
      readChar();
      if (currentChar === null || currentChar === '\n' || currentChar === '\r') {
        err('ERR_INVALIDCHARCONSTANT', ln, cn); break;
      }
      let val = '';
      if (currentChar === "'") {
        readChar();
        if (currentChar !== "'") { err('ERR_INVALIDCHARCONSTANT', ln, cn); break; }
        val = "'";
        readChar();
      } else {
        val = currentChar;
        readChar();
      }
      if (currentChar !== "'") { err('ERR_INVALIDCHARCONSTANT', ln, cn); break; }
      if (!opts.bugMissingReadAfterQuote) readChar();
      pushTok(ln, cn, 'TK_CHAR', `'${val}'`);
      continue;
    }
    const ch = currentChar;
    readChar();
    if (ch === '+') pushTok(ln, cn, 'SB_PLUS');
    else if (ch === '-') pushTok(ln, cn, 'SB_MINUS');
    else if (ch === '*') pushTok(ln, cn, 'SB_TIMES');
    else if (ch === '/') pushTok(ln, cn, 'SB_SLASH');
    else if (ch === '=') pushTok(ln, cn, 'SB_EQ');
    else if (ch === ',') pushTok(ln, cn, 'SB_COMMA');
    else if (ch === ';') pushTok(ln, cn, 'SB_SEMICOLON');
    else if (ch === ')') pushTok(ln, cn, 'SB_RPAR');
    else if (ch === ':') {
      if (currentChar === '=') {
        if (!opts.bugAssignNoRead) readChar();
        pushTok(ln, cn, 'SB_ASSIGN');
      } else pushTok(ln, cn, 'SB_COLON');
    } else if (ch === '<') {
      if (currentChar === '=') { readChar(); pushTok(ln, cn, 'SB_LE'); }
      else {
        if (opts.bugLtExtraRead) readChar();
        pushTok(ln, cn, 'SB_LT');
      }
    } else if (ch === '>') {
      if (currentChar === '=') { readChar(); pushTok(ln, cn, 'SB_GE'); }
      else pushTok(ln, cn, 'SB_GT');
    } else if (ch === '!') {
      if (currentChar === '=') { readChar(); pushTok(ln, cn, 'SB_NEQ'); }
      else { err('ERR_INVALIDSYMBOL', ln, cn); break; }
    } else if (ch === '(') {
      if (currentChar === '*') {
        readChar();
        let closed = false;
        while (currentChar !== null) {
          if (currentChar === '*') {
            readChar();
            if (currentChar === ')') { readChar(); closed = true; break; }
            else if (opts.bugCommentElseRead) readChar();
          } else {
            readChar();
          }
        }
        if (!closed) { err('ERR_ENDOFCOMMENT', lineNo, colNo); break; }
      } else if (currentChar === '.') {
        readChar(); pushTok(ln, cn, 'SB_LSEL');
      } else {
        pushTok(ln, cn, 'SB_LPAR');
      }
    } else if (ch === '.') {
      if (currentChar === ')') { readChar(); pushTok(ln, cn, 'SB_RSEL'); }
      else pushTok(ln, cn, 'SB_PERIOD');
    } else {
      err('ERR_INVALIDSYMBOL', ln, cn); break;
    }
  }
  return out;
}

{
  // Ví dụ slide tr.14
  const res14 = scanKPL('Program Example1; (* Example 1*)\nBegin\nEnd. (* Example1*)').map(t => t.full);
  ok(res14.join('|') === '1-1:KW_PROGRAM|1-9:TK_IDENT(Example1)|1-17:SB_SEMICOLON|2-1:KW_BEGIN|3-1:KW_END|3-4:SB_PERIOD',
     'slide tr.14 khớp chuẩn');

  // q17: kiểm tra từng ô của bảng ch5-q17
  const q17 = DATA.byId('ch5-q17');
  const res17 = scanKPL('a(.1.) := (* ok *) -5;\nIF a != 0 THEN');
  const expected17 = [
    res17.find(t => t.type === 'SB_LSEL'),
    res17.find(t => t.type === 'SB_ASSIGN'),
    res17.find(t => t.type === 'SB_MINUS'),
    res17.find(t => t.full === '1-21:TK_NUMBER(5)'),
    res17.find(t => t.type === 'SB_NEQ')
  ];
  expected17.forEach((tok, idx) => {
    ok(tok && q17.answer[`${idx}|0`] === tok.pos && q17.answer[`${idx}|1`] === tok.type,
       `q17 hàng ${idx}: ${tok && tok.pos}:${tok && tok.type}`);
  });

  // q18: 6 mẫu lỗi / hợp lệ
  ok(scanKPL('count_1').some(t => t.code === 'ERR_INVALIDSYMBOL'), 'q18 a: count_1 -> ERR_INVALIDSYMBOL');
  ok(scanKPL('abcdefghijklmno').every(t => !t.error && t.type === 'TK_IDENT'), 'q18 b: 15 ký tự hợp lệ');
  ok(scanKPL('abcdefghijklmnop').some(t => t.code === 'ERR_IDENTTOOLONG'), 'q18 c: 16 ký tự -> ERR_IDENTTOOLONG');
  ok(scanKPL("'ab'").some(t => t.code === 'ERR_INVALIDCHARCONSTANT'), "q18 d: 'ab' -> ERR_INVALIDCHARCONSTANT");
  ok(scanKPL('Program1').every(t => !t.error && t.type === 'TK_IDENT'), 'q18 e: Program1 hợp lệ TK_IDENT');
  ok(scanKPL('!x').some(t => t.code === 'ERR_INVALIDSYMBOL'), 'q18 f: !x -> ERR_INVALIDSYMBOL');

  // q25(c): lỗi else readChar() trong skipComment
  ok(scanKPL('(* a **)', { bugCommentElseRead: true }).some(t => t.code === 'ERR_ENDOFCOMMENT') &&
     scanKPL('(* a **)').length === 0,
     'q25(c) & tl3(1): (* a **) hỏng khi thêm else readChar(), đúng ở bản chuẩn');

  // q26: lỗi lookahead và readConstChar
  ok(scanKPL('x<y', { bugLtExtraRead: true }).map(t => t.type).join(',') === 'TK_IDENT,SB_LT',
     'q26(a): gọi thừa readChar() tại SB_LT nuốt y');
  ok(scanKPL('x:=1', { bugAssignNoRead: true }).map(t => t.type).join(',') === 'TK_IDENT,SB_ASSIGN,SB_EQ,TK_NUMBER',
     'q26(b): quên readChar() tại SB_ASSIGN sinh dư SB_EQ');
  ok(scanKPL("''").some(t => t.code === 'ERR_INVALIDCHARCONSTANT') &&
     scanKPL("''''").map(t => t.full).join(',') === "1-1:TK_CHAR(''')",
     "q26(c): '' lỗi và '''' thành TK_CHAR(''')");
  ok(scanKPL("'''").some(t => t.code === 'ERR_INVALIDCHARCONSTANT'),
     "q26(c): ''' lỗi");

  // tl3(3): quên readChar() sau dấu nháy đóng
  ok(scanKPL("'A' + 1", { bugMissingReadAfterQuote: true }).some(t => t.code === 'ERR_INVALIDCHARCONSTANT'),
     "tl3(3): quên readChar() sau nháy đóng gây lỗi ở lần đọc kế tiếp");

  // tl2: mô phỏng đầy đủ 4 dòng
  const tl2Src =
    'Program Demo;\n' +
    'Begin (* note *\n' +
    '  ok *) If a(.1.) <= -5 Then\n' +
    "  c := 'Z'; If a < 0 Then End.";
  const resTL2 = scanKPL(tl2Src);
  const expectedTL2 = [
    '1-1:KW_PROGRAM', '1-9:TK_IDENT(Demo)', '1-13:SB_SEMICOLON',
    '2-1:KW_BEGIN',
    '3-9:KW_IF', '3-12:TK_IDENT(a)', '3-13:SB_LSEL', '3-15:TK_NUMBER(1)', '3-16:SB_RSEL',
    '3-19:SB_LE', '3-22:SB_MINUS', '3-23:TK_NUMBER(5)', '3-25:KW_THEN',
    '4-3:TK_IDENT(c)', '4-5:SB_ASSIGN', "4-8:TK_CHAR('Z')", '4-11:SB_SEMICOLON',
    '4-13:KW_IF', '4-16:TK_IDENT(a)', '4-18:SB_LT', '4-20:TK_NUMBER(0)', '4-22:KW_THEN',
    '4-27:KW_END', '4-30:SB_PERIOD'
  ];
  ok(resTL2.length === 24 && resTL2.map(t => t.full).join('|') === expectedTL2.join('|'),
     'tl2: đủ 24 token và khớp chính xác từng dòng-cột');
}

console.log('4. Kiểm tra nguyên tắc khớp FLEX (q23, q27)');
{
  function runFlex(rules, input) {
    let pos = 0;
    const out = [];
    while (pos < input.length) {
      const sub = input.slice(pos);
      let bestLen = 0, bestRule = null;
      for (const r of rules) {
        const m = sub.match(r.re);
        if (m && m[0].length > bestLen) {
          bestLen = m[0].length;
          bestRule = r;
        }
      }
      if (!bestRule || bestLen === 0) throw new Error('Unmatched at ' + sub);
      out.push(bestRule.action(sub.slice(0, bestLen)));
      pos += bestLen;
    }
    return out;
  }

  const rules23 = [
    { re: /^for/, action: () => 'KW_FOR' },
    { re: /^[a-z]+/, action: t => `TK_IDENT(${t})` },
    { re: /^:=/, action: () => 'SB_ASSIGN' },
    { re: /^:/, action: () => 'SB_COLON' }
  ];
  ok(runFlex(rules23, 'format:=:for').join(',') === 'TK_IDENT(format),SB_ASSIGN,SB_COLON,KW_FOR',
     'q23: longest match + ưu tiên trên với format:=:for');

  const rules27a = [
    { re: /^[a-zA-Z][a-zA-Z0-9]*/, action: t => `TK_IDENT(${t})` },
    { re: /^BEGIN/, action: () => 'KW_BEGIN' }
  ];
  ok(runFlex(rules27a, 'BEGIN')[0] === 'TK_IDENT(BEGIN)', 'q27(a): {IDENT} đặt trên BEGIN nuốt BEGIN');

  const rules27b = [
    { re: /^PROGRAM/, action: () => 'KW_PROGRAM' },
    { re: /^[a-zA-Z][a-zA-Z0-9]*/, action: t => `TK_IDENT(${t})` }
  ];
  ok(runFlex(rules27b, 'Program')[0] === 'TK_IDENT(Program)', 'q27(b): "PROGRAM" in hoa nhận Program thành TK_IDENT');

  const rules27c = [
    { re: /^\(\*([^*]|(\*+[^*)]))*\*+\)/, action: () => 'COMMENT' },
    { re: /^[a-zA-Z][a-zA-Z0-9]*/, action: t => `TK_IDENT(${t})` },
    { re: /^\(/, action: () => 'SB_LPAR' },
    { re: /^\*/, action: () => 'SB_TIMES' },
    { re: /^ /, action: () => 'SPACE' }
  ];
  ok(runFlex(rules27c, '(* abc').join(',') === 'SB_LPAR,SB_TIMES,SPACE,TK_IDENT(abc)',
     'q27(c): chú thích không đóng tách thành SB_LPAR, SB_TIMES, ...');
}

console.log('5. Kiểm tra render mini-markdown U.md() không vỡ thẻ <b>/<code>');
{
  const texts = [];
  ch5.notes.forEach((n, i) => {
    texts.push([`note[${i}].body`, n.body]);
    (n.pitfalls || []).forEach((p, j) => texts.push([`note[${i}].pitfall[${j}]`, p]));
  });
  ch5.questions.forEach(q => {
    texts.push([`${q.id}.stem`, q.stem]);
    texts.push([`${q.id}.explanation`, q.explanation]);
    if (q.solution) texts.push([`${q.id}.solution`, q.solution]);
    (q.options || []).forEach(o => {
      texts.push([`${q.id}.opt(${o.id}).text`, o.text]);
      texts.push([`${q.id}.opt(${o.id}).why`, o.why]);
    });
    (q.parts || []).forEach((p, pi) => {
      texts.push([`${q.id}#${pi + 1}.stem`, p.stem]);
      if (p.explanation) texts.push([`${q.id}#${pi + 1}.explanation`, p.explanation]);
      (p.options || []).forEach(o => {
        texts.push([`${q.id}#${pi + 1}.opt(${o.id}).text`, o.text]);
        if (o.why) texts.push([`${q.id}#${pi + 1}.opt(${o.id}).why`, o.why]);
      });
    });
  });

  // Kiểm tra không có thẻ <b> cắt chéo <code> hoặc sót dấu ** ngoài <code>
  for (const [label, txt] of texts) {
    const html = U.md(txt);
    const nonPre = html.replace(/<pre><code[\s\S]*?<\/code><\/pre>/g, '');
    const badCross = /<code>[^<]*<\/?b>/.test(nonPre) || /<b>(?:(?!<\/b>).)*<code>(?:(?!<\/code>).)*<\/b>/.test(nonPre);
    const outsideCode = nonPre.replace(/<code>[\s\S]*?<\/code>/g, '');
    const openB = (nonPre.match(/<b>/g) || []).length;
    const closeB = (nonPre.match(/<\/b>/g) || []).length;
    const openC = (nonPre.match(/<code>/g) || []).length;
    const closeC = (nonPre.match(/<\/code>/g) || []).length;
    ok(!badCross && !outsideCode.includes('**') && openB === closeB && openC === closeC,
       `md() an toàn: ${label}`);
  }
}

}

if (part === 'all') console.log('6. Câu nâng cao (q29–q39, tl5, tl6)');
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m} = ${JSON.stringify(a)}` + (JSON.stringify(a) === JSON.stringify(b) ? '' : ` (chờ ${JSON.stringify(b)})`));
const A = id => DATA.byId('ch5-' + id).answer;
const rows = id => DATA.byId('ch5-' + id).rows;
const col = id => rows(id).map((_, i) => A(id)[`${i}|0`]);
function strings(alpha, n) {
  let all = [''], cur = [''];
  for (let i = 0; i < n; i++) { cur = cur.flatMap(s => alpha.map(c => s + c)); all = all.concat(cur); }
  return all;
}
const diff = (words, f, g) => words.filter(w => f(w) !== g(w));
const run = (d, q, w) => { for (const c of w) q = d[q][c]; return q; };

/* ---------- q29: ÔHĐ số nhị phân chia 5 dư 2 ---------- */
if (part === 'all') {
  const d = [0, 1, 2, 3, 4].map(i => ({ 0: (2 * i) % 5, 1: (2 * i + 1) % 5 }));
  eq(d.map(r => `r${r[0]} r${r[1]}`), [0, 1, 2, 3, 4].map(i => A('q29')[`${i}|0`] + ' ' + A('q29')[`${i}|1`]), 'q29 bảng δ');
  ok(strings(['0', '1'], 12).slice(1).every(w => (run(d, 0, w) === 2) === (parseInt(w, 2) % 5 === 2)), 'q29 đúng với mọi xâu tới 12 bit');
  const bad = [0, 1, 2, 3, 4].map(i => ({ 0: i, 1: (i + 1) % 5 }));
  ok(run(bad, 0, '10') !== 2, 'q29 bẫy "cộng chữ số" sai ngay với 10 (= 2)');
}

/* ---------- q30: phát biểu về ÔHK / ÔHĐ ---------- */
if (part === 'all') {
  // d: ÔHĐ có đúng một trạng thái kết thúc không nhận được {ε, a}
  let found = false;
  for (let n = 1; n <= 5; n++) {
    const tot = n ** n;
    for (let k = 0; k < tot; k++) {
      const t = []; let x = k; for (let i = 0; i < n; i++) { t.push(x % n); x = Math.floor(x / n); }
      for (let f = 0; f < n; f++) {
        let q = 0, good = true;
        for (let len = 0; len <= n + 2; len++) { if ((q === f) !== (len <= 1)) { good = false; break; } q = t[q]; }
        if (good) found = true;
      }
    }
  }
  ok(!found, 'q30 không ÔHĐ nào ≤ 5 trạng thái, một trạng thái kết thúc, nhận đúng {ε, a}');
}

/* ---------- ÔHK chung ---------- */
function nfa(edges, start, F) {
  const eps = s => { const o = new Set(s); for (const q of o) (edges[q]?.[''] || []).forEach(t => o.add(t)); return [...o].sort(); };
  const step = (s, c) => eps(s.flatMap(q => edges[q]?.[c] || []));
  const acc = s => s.some(q => F.includes(q));
  return { eps, step, acc, start: eps([start]), accepts: w => { let s = eps([start]); for (const c of w) s = step(s, c); return acc(s); } };
}
function subset(m, alpha) {
  const key = s => s.join(''), seen = new Map([[key(m.start), m.start]]), d = {};
  for (const [k, s] of seen) { d[k] = {}; for (const c of alpha) { const t = m.step(s, c); d[k][c] = key(t); if (!seen.has(key(t))) seen.set(key(t), t); } }
  return { d, states: [...seen.keys()], F: [...seen].filter(([, s]) => m.acc(s)).map(([k]) => k) };
}
if (part === 'all') {
  // q30: tập con không nhất thiết cho nhiều trạng thái hơn; đổi F của ÔHK không cho phần bù
  const m = nfa({ 0: { a: [0, 1] }, 1: {} }, 0, [1]);
  ok(subset(m, ['a']).states.length === 2, 'q30 ÔHK 2 trạng thái → tập con 2 trạng thái (không nhiều hơn)');
  const sw = nfa({ 0: { a: [0, 1] }, 1: {} }, 0, [0]);
  ok(m.accepts('a') && sw.accepts('a'), 'q30 đổi F của ÔHK: xâu a vẫn được cả hai nhận');
}

/* ---------- q31: phép dựng tập con ---------- */
if (part === 'all') {
  const m = nfa({ 0: { '': [1, 2] }, 1: { a: [1], b: [3] }, 2: { b: [2], a: [4] }, 3: { '': [0] }, 4: {} }, 0, [4]);
  const s = subset(m, ['a', 'b']);
  const T0 = m.start, B = m.step(T0, 'a'), C = m.step(T0, 'b'), D = m.step(B, 'a');
  eq([T0, B, C, D, m.step(C, 'a')].map(x => x.join('')), col('q31'), 'q31 cả 5 hàng');
  eq(s.states.length, 4, 'q31 số trạng thái ÔHĐ');
  eq(s.F, ['14'], 'q31 trạng thái kết thúc');
  ok(strings(['a', 'b'], 10).every(w => m.accepts(w) === /^((a|b)*b)?a$/.test(w)), 'q31 ngôn ngữ = (ε + (a+b)*b)a, tới 10 ký hiệu');
  eq(m.eps([3]).join(''), '0123', 'q31 ε-bao đóng {3}');
}

/* ---------- q32: cặp trạng thái tương đương ---------- */
if (part === 'all') {
  const d = { A: { a: 'B', b: 'F' }, B: { a: 'D', b: 'B' }, C: { a: 'D', b: 'C' }, D: { a: 'E', b: 'C' }, E: { a: 'C', b: 'B' }, F: { a: 'C', b: 'A' } };
  const W = strings(['a', 'b'], 7);
  const dist = (p, q) => { const w = W.find(x => (run(d, p, x) === 'E') !== (run(d, q, x) === 'E')); return w === undefined ? 'TD' : String(w.length); };
  eq(['AF', 'BC', 'AB', 'BD', 'DE'].map(p => dist(p[0], p[1])), [4, 3, 2, 1, 0].map(i => col('q32')[i]), 'q32 độ dài xâu phân biệt ngắn nhất');
  const cls = new Set('ABCDEF'.split('').map(p => W.map(x => run(d, p, x) === 'E' ? 1 : 0).join('')));
  eq(String(cls.size), col('q32')[5], 'q32 số trạng thái tối thiểu');
  const reach = new Set(['A']); for (const q of reach) { reach.add(d[q].a); reach.add(d[q].b); }
  eq(reach.size, 6, 'q32 mọi trạng thái đều đến được');
  ok(!'ABCDEF'.split('').some((p, i, z) => z.slice(i + 1).some(q => d[p].a === d[q].a && d[p].b === d[q].b)), 'q32 bẫy "chỉ gộp khi cùng đích": không gộp được cặp nào');
}

/* ---------- q35: định danh có gạch dưới ---------- */
if (part === 'all') {
  const W = strings(['l', 'd', '_'], 8);
  const L = w => /^l/.test(w) && !/__/.test(w) && !/_$/.test(w);
  const R = {
    a: /^l(l|d|_(l|d))*$/, b: /^l(l|d)*(_(l|d)(l|d)*)*$/, c: /^l(l|d|_)*(l|d)$/, d: /^l(l|d)*(_(l|d))*$/, e: /^l((l|d)*_(l|d))*$/
  };
  for (const k in R) {
    const df = diff(W, L, w => R[k].test(w));
    ok((df.length === 0) === DATA.byId('ch5-q35').answer.includes(k), `q35(${k}) ${df.length ? 'sai, khác ở ' + df.slice(0, 3).join(', ') : 'đúng tới 8 ký hiệu'}`);
  }
  ok(L('l') && !R.c.test('l') && !L('l__d') && R.c.test('l__d'), 'q35(c) thiếu l, thừa l__d');
  ok(L('l_ld') && !R.d.test('l_ld'), 'q35(d) thiếu l_ld');
  ok(L('ll') && !R.e.test('ll'), 'q35(e) thiếu ll');
}

/* ---------- q37: số ký tự phải đọc khi khớp dài nhất ---------- */
if (part === 'all') {
  // luật: a*b, a, c. live(w): w còn là tiền tố của một xâu khớp; extend(w): còn đọc tiếp được không
  const acc = w => /^(a*b|a|c)$/.test(w), live = w => /^(a*b?|c)$/.test(w), ext = w => /^a*$/.test(w);
  const cost = s => { let i = 0, n = 0; while (i < s.length) { let j = i, last = i; while (j < s.length && ext(s.slice(i, j))) { n++; j++; if (!live(s.slice(i, j))) break; if (acc(s.slice(i, j))) last = j; } i = last; } return n; };
  eq(rows('q37').map(s => String(cost(s))), col('q37'), 'q37 số lần đọc');
}

/* ---------- tl5 ---------- */
if (part === 'all') {
  const W = strings(['a', 'b'], 12);
  const L = w => (w.split('a').length - 1) % 2 === 0 && w.endsWith('b');
  const d = { q0: { a: 'q2', b: 'q1' }, q1: { a: 'q2', b: 'q1' }, q2: { a: 'q0', b: 'q2' } };
  ok(W.every(w => (run(d, 'q0', w) === 'q1') === L(w)), 'tl5 ÔHĐ 3 trạng thái đúng tới 12 ký hiệu');
  const res = { '(b + ab*a)*b': /^(b|ab*a)*b$/, 'b*(ab*ab*)*b': /^b*(ab*ab*)*b$/ };
  for (const k in res) ok(diff(W, L, w => res[k].test(w)).length === 0, `tl5 ${k} đúng`);
  const bad = { '(b*ab*a)*b': /^(b*ab*a)*b$/, '(b + aa)*b': /^(b|aa)*b$/, '(b + ab*a)*': /^(b|ab*a)*$/ };
  for (const k in bad) { const x = diff(W, L, w => bad[k].test(w)); ok(x.length > 0, `tl5 ${k} sai ở ${JSON.stringify(x[0])}`); }
  const sig = q => ['', 'b', 'ab'].map(w => run(d, q, w) === 'q1');
  eq([sig('q0'), sig('q1'), sig('q2')], [[false, true, false], [true, true, false], [false, false, true]], 'tl5 ba trạng thái phân biệt bằng ε, b, ab');
}

/* ================= FLEX thật và scanner KPL thật ================= */
const tmp = part === 'all' ? null : fs.mkdtempSync(path.join(os.tmpdir(), 'ch05nc-'));
const sh = (cmd, args, input) => spawnSync(cmd, args, { cwd: tmp, input, encoding: 'latin1' });
const FLEX = /^flex/.test(part) && ['flex', 'C:/msys64/usr/bin/flex.exe'].find(f => sh(f, ['--version']).status === 0);
const GCC = part !== 'all' && sh('gcc', ['--version']).status === 0;
let id = 0;
const CACHE = path.join(os.tmpdir(), 'it3323-check-ch05');
/* Trả về { exe, log }. make(tên) phải tạo <tên>.exe trong tmp và trả về chuỗi log. */
function cached(kind, src, make) {
  const key = kind + '-' + crypto.createHash('sha256').update(src).digest('hex').slice(0, 24);
  const exe = path.join(CACHE, key + '.exe'), log = path.join(CACHE, key + '.log');
  if (!fs.existsSync(exe) || !fs.existsSync(log)) {
    const n = 'x' + (++id), text = make(n);
    fs.mkdirSync(CACHE, { recursive: true });
    fs.writeFileSync(log, text);
    const part1 = exe + '.' + process.pid;            // chép rồi đổi tên để tiến trình khác không thấy file dở dang
    fs.copyFileSync(path.join(tmp, n + '.exe'), part1);
    try { fs.renameSync(part1, exe); } catch (e) { fs.rmSync(part1, { force: true }); if (!fs.existsSync(exe)) throw e; }
  }
  return { exe, log: fs.readFileSync(log, 'utf8') };
}
const runExe = (exe, s) => {
  const r = spawnSync(exe, [], { input: s, encoding: 'latin1', timeout: 60000 });
  if (r.error || r.status !== 0) throw new Error('chạy lỗi: ' + (r.error || 'mã thoát ' + r.status));
  return r.stdout.replace(/\r/g, '');
};
function flex(rules, defs = '') {
  const src = `%option noyywrap\n${defs}\n%%\n${rules}\n%%\nint main(void){ yylex(); return 0; }\n`;
  const { exe, log } = cached('flex', src, n => {
    fs.writeFileSync(path.join(tmp, n + '.l'), src);
    const a = sh(FLEX, ['-o', n + '.c', n + '.l']);
    if (a.status) throw new Error(a.stderr);
    const b = sh('gcc', ['-w', '-o', n + '.exe', n + '.c']);
    if (b.status) throw new Error(b.stderr);
    return a.stderr;
  });
  const f = s => runExe(exe, s);
  f.warn = log; return f;
}
const KPL = fs.readFileSync(path.join(__dirname, '../../1_Scanner/scanner_bfb303_100pts.c'), 'latin1').replace(/\r\n/g, '\n');
function kpl(patches = []) {
  let src = KPL;
  for (const [x, y] of patches) { if (src.split(x).length !== 2) throw new Error('không tìm thấy đúng 1 chỗ: ' + x.slice(0, 50)); src = src.replace(x, () => y); }
  const { exe } = cached('kpl', src, n => {
    fs.writeFileSync(path.join(tmp, n + '.c'), src, 'latin1');
    const b = sh('gcc', ['-w', '-o', n + '.exe', n + '.c']);
    if (b.status) throw new Error(b.stderr);
    return '';
  });
  return s => runExe(exe, s).trim().split('\n').filter(Boolean).map(l => l.replace(/^\d+-\d+:/, ''));
}

if (/^flex/.test(part)) { if (FLEX && GCC) {
  if (part === 'flex1') {
  /* q33 */
  const f = flex('a*b  printf("1");\n(ba)+  printf("2");\n[ab]  printf("3");\nab*a  printf("4");');
  eq(rows('q33').map(s => f(s)), col('q33'), 'q33 FLEX thật in ra');
  /* q34 */
  const g = flex('[0-9]+  printf("1");\n"<"  printf("2");\n[a-z]+  printf("3");\n"while"  printf("4");\n"<="  printf("5");\n[a-z][a-z0-9]*  printf("6");\n[a-z0-9]  printf("7");\n.  printf("8");');
  const dead = [...g.warn.matchAll(/:(\d+): warning, rule cannot be matched/g)].map(m => +m[1] - 3);
  const q34 = DATA.byId('ch5-q34');
  eq(dead.map(x => 'L' + x), q34.answer.map(a => q34.options.find(o => o.id === a).text), 'q34 FLEX cảnh báo "rule cannot be matched" ở luật');
  eq(['7', '<', 'while', '<=', 'x1', '+'].map(s => g(s)), ['1', '2', '3', '5', '6', '8'], 'q34 các luật còn lại đều có xâu dùng tới');
  }
  if (part === 'flex2') {
  /* q38 a, b */
  const rules = r => `[a-z]+  printf("D ");\n"(."  printf("S ");\n".)"  printf("T ");\n"("  printf("P ");\n")"  printf("Q ");\n"."  printf("C ");\n${r}`;
  const NUM = '[0-9]+  printf("N ");', R1 = '[0-9]+"."[0-9]*  printf("R ");', R2 = '[0-9]+"."[0-9]+  printf("R ");';
  eq(flex(rules(R1 + '\n' + NUM))('a(.12.)'), 'D S R Q ', 'q38(a) số thực [0-9]+"."[0-9]*');
  eq(flex(rules(NUM + '\n' + R1))('a(.12.)'), 'D S R Q ', 'q38(b) đảo NUMBER lên trước: không sửa được');
  const RP = '".)"  printf("T ");\n';
  eq(flex(RP + rules(R1 + '\n' + NUM).replace(RP, ''))('a(.12.)'), 'D S R Q ', 'q38(b) đưa luật ".)" lên đầu: không sửa được');
  const good = flex(rules(R2 + '\n' + NUM));
  eq([good('a(.12.)'), good('a(.1.5.)')], ['D S N T ', 'D S R T '], 'q38(b) [0-9]+"."[0-9]+ đúng');
  }
  if (part === 'flex3') {
  /* tl6 regex */
  const st = flex('\\"([^"\\n]|\\"\\")*\\"  printf("<S%d>", yyleng);\n\\"([^"\\n]|\\"\\")*  printf("<E%d>", yyleng);\n[ \\n]  ;\n.  printf("%s", yytext);');
  eq(['"ab"', '""', '"a""b"', '"a" "b"', '"ab\nc', '"a""', '""""'].map(s => st(s)), ['<S4>', '<S2>', '<S6>', '<S3><S3>', '<E3>c', '<E4>', '<S4>'], 'tl6 FLEX thật');
  const naive = flex('\\".*\\"  printf("<S%d>", yyleng);\n[ \\n]  ;\n.  printf("%s", yytext);');
  eq(naive('"a" "b"'), '<S7>', 'tl6 sai lầm \\".*\\" nuốt hai xâu');
  const optC = flex('\\"[^"\\n]*\\"  printf("<S%d>", yyleng);\n.|\\n  ;'), optD = flex('\\"([^"]|\\"\\")*\\"  printf("<S%d>", yyleng);\n.|\\n  ;');
  eq([optC('"a""b"'), optD('"a\nb"')], ['<S3><S3>', '<S5>'], 'tl6 hai mẫu nhiễu còn lại sai đúng như why');
  }
} else console.log('  BỎ QUA ' + part + ' (q33, q34, q38ab, tl6): thiếu flex hoặc gcc'); }

if (/^kpl/.test(part)) { if (GCC) {
  const code = { SB_LSEL: 'S', SB_RSEL: 'T', SB_LPAR: 'P', SB_RPAR: 'Q', SB_PERIOD: 'C', SB_ASSIGN: 'A', SB_EQ: 'E', SB_LT: 'L', SB_GT: 'G', SB_TIMES: 'M', SB_SEMICOLON: ';' };
  const sm = a => a.map(t => /^TK_IDENT/.test(t) ? 'D' : /^TK_NUMBER/.test(t) ? 'N' : /^TK_CHAR/.test(t) ? 'H' : code[t] || (/^KW_/.test(t) ? 'K' : 'X')).join('');
  if (part === 'kpl1') {
  const k0 = kpl();
  /* q36 */
  eq(rows('q36').map(s => sm(k0(s))), col('q36'), 'q36 scanner KPL thật');
  /* q38 c: đọc luôn dấu chấm */
  const NUMEND = "  token->string[len] = '\\0';\n  token->value";
  const kn = kpl([[NUMEND, "  if (currentChar == '.') { readChar(); while (currentChar >= '0' && currentChar <= '9') readChar(); }\n" + NUMEND]]);
  eq([sm(k0('a(.12.)')), sm(kn('a(.12.)'))], ['DSNT', 'DSNQ'], 'q38(c) bản gốc và bản nuốt dấu chấm');
  }
  if (part === 'kpl3') {
  const k0 = kpl();
  /* q39 */
  eq(k0('(* a (* b *) c *)'), ['TK_IDENT(c)', 'SB_TIMES', 'SB_RPAR'], 'q39(a) KPL gốc với chú thích lồng');
  const i0 = KPL.indexOf('void skipComment(void) {'), i1 = KPL.indexOf('Token *readIdentKeyword');
  const old = KPL.slice(i0, i1);
  const nest = eat => `void skipComment(void) {
  int depth = 1;
  readChar();
  while (currentChar != EOF) {
    if (currentChar == '*') {
      readChar();
      if (currentChar == ')') { readChar(); depth--; if (depth == 0) return; }
    } else if (currentChar == '(') {
      readChar();
      if (currentChar == '*') { depth++; ${eat ? 'readChar();' : ''} }
    } else readChar();
  }
  scannerError(ERR_ENDOFCOMMENT, lineNo, colNo);
}
`;
  const v1 = kpl([[old, nest(true)]]), v2 = kpl([[old, nest(false)]]);
  const O = pi => DATA.byId('ch5-q39').parts[pi].options.map(o => o.text.replace(/`/g, ''));
  const T = ['(* a (* b *) c *)', ...O(1)].map(s => s + 'x');
  eq(T.map(s => sm(v1(s))), ['D', 'X', 'D', 'D', 'D'], 'q39(b) bản đúng');
  eq(T.map(s => sm(v2(s))), ['D', 'D', 'D', 'D', 'D'], 'q39(b) bản quên readChar: chỉ khác ở (* (*) *)');
  const U = O(2).map(s => s + ' y');
  eq(U.map(s => sm(k0(s))), ['D', 'D', 'D', 'D'], 'q39(c) KPL gốc nhận cả 4');
  eq(U.map(s => sm(v1(s))), ['X', 'D', 'D', 'D'], 'q39(c) bản lồng nhau chỉ hỏng ở phương án đúng');
  }
  if (part === 'kpl2') {
  /* tl6 hàm C */
  const readString = tail => `Token *readString(void) {
  Token *token = makeToken(TK_NUMBER, lineNo, colNo); int n = 0;
  readChar();
  for (;;) {
    if (currentChar == EOF || currentChar == '\\n') { scannerError(ERR_INVALIDCHARCONSTANT, token->lineNo, token->colNo); return token; }
    if (currentChar == '"') { readChar(); if (currentChar != '"') { ${tail} break; } }
    n++; readChar();
  }
  sprintf(token->string, "%d", n); return token;
}
Token *getToken(void) {`;
  const hook = ["    if (code == CHAR_SINGLEQUOTE) {", "    if (currentChar == '\"') return readString();\n    if (code == CHAR_SINGLEQUOTE) {"];
  const s1 = kpl([['Token *getToken(void) {', readString('')], hook]), s2 = kpl([['Token *getToken(void) {', readString('readChar();')], hook]);
  eq(['"ab"', '""', '"a""b"', '"a" "b"', '"ab\nc', '"a""', '""""', '"a";'].map(s => s1(s).join(' ')),
    ['TK_NUMBER(2)', 'TK_NUMBER(0)', 'TK_NUMBER(3)', 'TK_NUMBER(1) TK_NUMBER(1)', 'Invalid const char!', 'Invalid const char!', 'TK_NUMBER(1)', 'TK_NUMBER(1) SB_SEMICOLON'], 'tl6 hàm readString (số trong ngoặc là độ dài nội dung)');
  eq(s2('"a";'), ['TK_NUMBER(1)'], 'tl6 sai lầm gọi thừa readChar: nuốt dấu ;');
  }
} else console.log('  BỎ QUA ' + part + ' (q36, q38c, q39, tl6): thiếu gcc'); }
if (tmp) fs.rmSync(tmp, { recursive: true, force: true });

function finish() {
  console.log(fails.length ? '\nSAI (' + fails.length + '):\n- ' + fails.join('\n- ') : '\nTất cả đúng.');
  process.exit(fails.length ? 1 : 0);
}
if (part !== 'all') {
  fails.forEach(m => console.log('  SAI ' + m));
  process.exit(fails.length ? 1 : 0);
} else {
  const queue = ['kpl2', 'flex3', 'flex1', 'flex2', 'kpl1', 'kpl3'];
  const next = () => {
    const p = queue.shift();
    if (!p) return Promise.resolve();
    return new Promise(res => {
      const c = spawn(process.execPath, [__filename, p]);
      let out = '';
      c.stdout.on('data', x => { out += x; });
      c.stderr.on('data', x => { out += x; });
      c.on('close', code => { process.stdout.write(out); if (code) fails.push('phần ' + p + ' có lỗi (xem dòng SAI ở trên)'); res(); });
    }).then(next);
  };
  Promise.all([next(), next(), next()]).then(finish);
}
