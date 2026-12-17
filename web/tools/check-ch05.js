/* Kiểm tra lại đáp án tính toán, mô phỏng Scanner/FLEX và mini-markdown của web/data/ch05.js:
   node web/tools/check-ch05.js */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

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

const ch5 = DATA.chapters[5];
ok(!!ch5, 'tồn tại chương 5 trong DATA');
ok(ch5.notes.length === 7, 'đủ 7 thẻ kiến thức K1–K7');
const regularQs = ch5.questions.filter(q => !q.essay);
const essayQs = ch5.questions.filter(q => q.essay);
ok(regularQs.length === 28 && essayQs.length === 4, 'đúng 28 câu trắc nghiệm + 4 bài tự luận');

const byLevel = { 1: 0, 2: 0, 3: 0, 4: 0 };
regularQs.forEach(q => { byLevel[q.level]++; });
ok(byLevel[1] === 6 && byLevel[2] === 9 && byLevel[3] === 9 && byLevel[4] === 4,
   `phân bố mức 1/2/3/4 = ${byLevel[1]}/${byLevel[2]}/${byLevel[3]}/${byLevel[4]} (chuẩn 6/9/9/4)`);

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

console.log(fails.length ? '\nSAI (' + fails.length + '):\n- ' + fails.join('\n- ') : '\nTất cả đúng.');
process.exit(fails.length ? 1 : 0);
