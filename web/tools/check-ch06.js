/* Kiểm tra toàn bộ đáp án tính toán của Bài 6 (web/data/ch06.js):  node web/tools/check-ch06.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');

const fails = [];
const ok = (c, m) => {
  if (!c) fails.push(m);
  else console.log('  ok  ' + m);
};

// G: mảng [lhs, rhsStr] theo đúng thứ tự đánh số toàn cục 1..q; '' là ε.
function mk(rules) {
  const G = rules.map(([l, r]) => [l, r === '' ? [] : r.split(' ')]);
  const N = new Set(G.map(r => r[0]));
  const alts = {};
  G.forEach((r, i) => (alts[r[0]] = alts[r[0]] || []).push(i));
  return { G, N, alts };
}

// Mô phỏng giải thuật quay lui (Aho–Ullman, Algorithm 4.1).
// D1: đỉnh bên phải; D2: đỉnh bên trái, đáy '#'.
const sub = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);

function backtrack(g, start, w, limit = 100000) {
  const n = w.length;
  let s = 'q', i = 1, D1 = [], D2 = [start, '#'];
  const fmt = (unicode = false) => {
    const d1 = D1.length
      ? D1.map(x => x.t !== undefined ? x.t : x.A + (unicode ? sub(x.j) : x.j)).join('')
      : 'ε';
    const d2 = D2.length ? D2.join('') : 'ε';
    return `(${s}, ${i}, ${d1}, ${d2})`;
  };
  const trace = [fmt(false)];
  const traceU = [fmt(true)];
  const rules = [];
  let backs = 0, rewinds = 0;

  for (let step = 0; step < limit; step++) {
    let rule;
    if (s === 'q') {
      const X = D2[0];
      if (g.N.has(X)) {
        const p = g.alts[X][0];
        D2 = [...g.G[p][1], ...D2.slice(1)];
        D1.push({ A: X, j: 1 });
        rule = 'MR';
      } else if (X === '#') {
        if (i === n + 1) {
          s = 't';
          D2 = [];
          rule = 'NHAN';
          rules.push(rule);
          trace.push(fmt(false));
          traceU.push(fmt(true));
          return {
            ok: true, trace, traceU, rules, D1,
            h: D1.filter(x => x.A).map(x => g.alts[x.A][x.j - 1] + 1).join(''),
            backs, rewinds
          };
        }
        s = 'b'; backs++; rule = 'SAI';
      } else if (i <= n && X === w[i - 1]) {
        D2 = D2.slice(1);
        D1.push({ t: X });
        i++;
        rule = 'KHOP';
      } else {
        s = 'b'; backs++; rule = 'SAI';
      }
    } else {
      const top = D1[D1.length - 1];
      if (top === undefined) {
        rule = 'LOI';
        rules.push(rule);
        trace.push(`(e, ${i}, ε, #)`);
        traceU.push(`(e, ${i}, ε, #)`);
        return { ok: false, trace, traceU, rules, backs, rewinds, failAt: i };
      }
      if (top.t !== undefined) {
        D1.pop();
        D2 = [top.t, ...D2];
        i--;
        rewinds++;
        rule = 'LUI';
      } else {
        const list = g.alts[top.A];
        const oldLen = g.G[list[top.j - 1]][1].length;
        if (top.j < list.length) {
          top.j++;
          const p = list[top.j - 1];
          D2 = [...g.G[p][1], ...D2.slice(oldLen)];
          s = 'q';
          rule = 'THU';
        } else if (D1.length === 1 && top.A === start) {
          rule = 'LOI';
          rules.push(rule);
          trace.push(`(e, ${i}, …)`);
          traceU.push(`(e, ${i}, …)`);
          return { ok: false, trace, traceU, rules, backs, rewinds, failAt: i };
        } else {
          D1.pop();
          D2 = [top.A, ...D2.slice(oldLen)];
          rule = 'LEN';
        }
      }
    }
    rules.push(rule);
    trace.push(fmt(false));
    traceU.push(fmt(true));
  }
  return { ok: null, loop: true, trace: trace.slice(0, 12), traceU: traceU.slice(0, 12), rules };
}

// Thực hiện suy dẫn trái (leftmost=true) hoặc phải (leftmost=false) theo dãy số hiệu 1-based.
function derive(g, start, seqStr, leftmost) {
  const seq = String(seqStr).split('').map(Number);
  let f = [start];
  for (const p of seq) {
    if (!g.G[p - 1]) return null;
    const [A, rhs] = g.G[p - 1];
    let k = -1;
    if (leftmost) k = f.findIndex(x => g.N.has(x));
    else { for (let t = f.length - 1; t >= 0; t--) if (g.N.has(f[t])) { k = t; break; } }
    if (k < 0 || f[k] !== A) return null;
    f = [...f.slice(0, k), ...rhs, ...f.slice(k + 1)];
  }
  return f.join('');
}

// Tìm mọi phân tích trái cho xâu w (văn phạm không đệ quy trái, xâu ngắn).
function allLeftParses(g, start, w, maxLen = 40) {
  const res = [];
  (function go(f, seq) {
    if (seq.length > maxLen) return;
    const k = f.findIndex(x => g.N.has(x));
    if (k < 0) { if (f.join('') === w) res.push(seq.join('')); return; }
    const pref = f.slice(0, k).join('');
    if (!w.startsWith(pref)) return;
    if (f.filter(x => !g.N.has(x)).length > w.length) return;
    for (const p of g.alts[f[k]]) {
      go([...f.slice(0, k), ...g.G[p][1], ...f.slice(k + 1)], [...seq, p + 1]);
    }
  })([start], []);
  return res;
}

// Từ phân tích trái duy nhất dựng cây và trích dãy suy dẫn phải + phân tích phải.
function rightFromLeft(g, leftStr) {
  const seq = leftStr.split('').map(Number);
  let pos = 0;
  function build() {
    const p = seq[pos++];
    const [, rhs] = g.G[p - 1];
    return { p, kids: rhs.map(x => g.N.has(x) ? build() : null) };
  }
  const tree = build();
  const rm = [];
  (function walk(t) {
    rm.push(t.p);
    for (let k = t.kids.length - 1; k >= 0; k--) if (t.kids[k]) walk(t.kids[k]);
  })(tree);
  return { rmSeq: rm.join(''), rightParse: rm.slice().reverse().join('') };
}

const rev = s => s.split('').reverse().join('');

/* ==================== 1. Nạp dữ liệu ch06.js ==================== */
console.log('1. Nạp web/data/ch06.js và kiểm cấu trúc');
const root = path.join(__dirname, '..');
global.window = global;
const load = f => vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
load('data/_registry.js');
load('data/ch06.js');
const ch6 = DATA.chapters[6];
ok(!!ch6, 'ch06 nạp thành công');
ok(ch6.notes.length === 7, 'đủ 7 thẻ kiến thức (K1–K7)');
// Chỉ đếm bộ gốc; bộ nâng cao (q25+, tl4+) do check-ch06-nang-cao.js kiểm.
const isBase = q => /-(q(0\d|1\d|2[0-4])|tl[1-3])$/.test(q.id);
const nonEssay = ch6.questions.filter(q => isBase(q) && !q.essay);
const essays = ch6.questions.filter(q => isBase(q) && q.essay);
ok(nonEssay.length === 24, 'đủ 24 câu trắc nghiệm (q01–q24)');
ok(essays.length === 3, 'đủ 3 bài tự luận (tl1–tl3)');
const qById = id => ch6.questions.find(q => q.id === id);

// Kiểm không có chữ **đậm** chứa ký tự '*' (do mini-markdown util.js không khớp được).
function checkBold(text, where) {
  if (!text) return;
  const parts = String(text).split(/```/);
  parts.forEach((p, i) => {
    if (i % 2 === 1) return; // bỏ qua khối code
    const rendered = p
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    if (rendered.includes('**')) {
      fails.push(`${where}: chuỗi **...** không render được (có thể chứa '*') -> ${p.slice(0, 80)}`);
    }
  });
}
ch6.notes.forEach((n, i) => {
  checkBold(n.body, `note K${i + 1}`);
  (n.pitfalls || []).forEach((pf, j) => checkBold(pf, `note K${i + 1} pitfall ${j + 1}`));
});
ch6.questions.forEach(q => {
  checkBold(q.stem, q.id + '.stem');
  checkBold(q.explanation, q.id + '.explanation');
  if (q.solution) checkBold(q.solution, q.id + '.solution');
  (q.options || []).forEach(o => { checkBold(o.text, `${q.id}.${o.id}.text`); checkBold(o.why, `${q.id}.${o.id}.why`); });
  (q.parts || []).forEach((pt, idx) => {
    checkBold(pt.stem, `${q.id}#${idx + 1}.stem`);
    checkBold(pt.explanation, `${q.id}#${idx + 1}.explanation`);
    (pt.options || []).forEach(o => { checkBold(o.text, `${q.id}#${idx + 1}.${o.id}.text`); checkBold(o.why, `${q.id}#${idx + 1}.${o.id}.why`); });
  });
});
ok(fails.length === 0, 'không có **đậm** nào chứa ký tự * hoặc không khớp');

/* ==================== 2. Kiểm ví dụ slide ==================== */
console.log('\n2. Ví dụ trong slide (tr.3, 5, 20–22)');
const G5 = mk([['E', 'T + E'], ['E', 'T'], ['T', 'F * T'], ['T', 'F'], ['F', '( E )'], ['F', 'a']]);
const w5 = 'a*(a+a)';
const L5 = allLeftParses(G5, 'E', w5);
ok(L5.length === 1 && L5[0] === '23645146246', 'tr.5: phân tích trái a*(a+a) = 23645146246');
const R5 = rightFromLeft(G5, L5[0]);
ok(derive(G5, 'E', R5.rmSeq, false) === w5 && R5.rightParse === '66464215432', 'tr.5: phân tích phải a*(a+a) = 66464215432');
ok(rev(L5[0]) !== R5.rightParse, 'tr.5: đảo ngược phân tích trái ≠ phân tích phải');
const bt5 = backtrack(G5, 'E', w5.split(''));
ok(bt5.ok && bt5.h === '23645146246' && bt5.trace.length === 332, 'tr.5: quay lui a*(a+a) ra 23645146246 sau 332 hình trạng');

const G5rev = mk([['E', 'T'], ['E', 'T + E'], ['T', 'F'], ['T', 'F * T'], ['F', 'a'], ['F', '( E )']]);
const bt5r = backtrack(G5rev, 'E', w5.split(''));
ok(bt5r.ok && bt5r.trace.length === 48, 'q23/K7: đảo thứ tự G5 vẫn nhận a*(a+a), chỉ còn 48 hình trạng');

const G21 = mk([['S', 'a S b'], ['S', 'c']]);
const bt21 = backtrack(G21, 'S', 'aacbb'.split(''));
const expected21 = [
  '(q, 1, ε, S#)', '(q, 1, S₁, aSb#)', '(q, 2, S₁a, Sb#)', '(q, 2, S₁aS₁, aSbb#)',
  '(q, 3, S₁aS₁a, Sbb#)', '(q, 3, S₁aS₁aS₁, aSbbb#)', '(b, 3, S₁aS₁aS₁, aSbbb#)',
  '(q, 3, S₁aS₁aS₂, cbb#)', '(q, 4, S₁aS₁aS₂c, bb#)', '(q, 5, S₁aS₁aS₂cb, b#)',
  '(q, 6, S₁aS₁aS₂cbb, #)', '(t, 6, S₁aS₁aS₂cbb, ε)'
];
ok(JSON.stringify(bt21.traceU) === JSON.stringify(expected21), 'tr.21 & q10–q11: vết aacbb khớp đúng 12 hình trạng');
ok(bt21.h === '112', 'tr.22: h(S₁aS₁aS₂cbb) = 112');
// Kiểm ch6-q11 khớp đúng 12 hình trạng
const q11 = qById('ch6-q11');
const q11Seq = q11.answerOrder.map(id => q11.items.find(x => x.id === id).text.replace(/`/g, ''));
ok(JSON.stringify(q11Seq) === JSON.stringify(expected21), 'ch6-q11: đáp án order khớp 100% vết tr.21');

/* ==================== 3. Kiểm q07, q08, q09 ==================== */
console.log('\n3. Kiểm q07, q08, q09');
const q07 = qById('ch6-q07');
const hExpected = { '0|0': '1', '1|0': '2', '2|0': '3', '3|0': '4', '4|0': '5', '5|0': '6' };
ok(JSON.stringify(q07.answer) === JSON.stringify(hExpected), 'ch6-q07: bảng h(Aᵢ) của G5 = 1..6');

ok(derive(G5, 'E', '23646', true) === 'a*a', 'ch6-q08: phân tích trái 23646 → a*a');
ok(derive(G5, 'E', '146246', true) === 'a+a', 'ch6-q08 (nhiễu): a+a có phân tích trái 146246');
ok(derive(G5, 'E', '2363646', true) === 'a*a*a', 'ch6-q08 (nhiễu): a*a*a có phân tích trái 2363646');

const G3 = mk([['E', 'E + T'], ['E', 'T'], ['T', 'T * F'], ['T', 'F'], ['F', '( E )'], ['F', 'a']]);
const bt3 = backtrack(G3, 'E', ['a'], 20);
ok(bt3.loop && bt3.traceU[0] === '(q, 1, ε, E#)' && bt3.traceU[1] === '(q, 1, E₁, E+T#)' && bt3.traceU[2] === '(q, 1, E₁E₁, E+T+T#)', 'ch6-q09: văn phạm tr.3 lặp vô hạn');

/* ==================== 4. Kiểm q13–q19 ==================== */
console.log('\n4. Kiểm q13–q19 (Mức 3)');
const GL = mk([['L', 'E , L'], ['L', 'E'], ['E', 'i'], ['E', '( L )']]);
const Lgl = allLeftParses(GL, 'L', '(i),i');
const Rgl = rightFromLeft(GL, Lgl[0]);
ok(Lgl.length === 1 && Lgl[0] === '142323', 'ch6-q13: GL (i),i phân tích trái = 142323');
ok(derive(GL, 'L', Rgl.rmSeq, false) === '(i),i' && Rgl.rightParse === '324321', 'ch6-q13: GL (i),i phân tích phải = 324321');
ok(rev(Lgl[0]) === '323241' && rev(Lgl[0]) !== Rgl.rightParse, 'ch6-q14: đảo ngược 142323 = 323241 ≠ 324321');
const q13 = qById('ch6-q13');
ok(q13.answer['0|0'] === Lgl[0] && q13.answer['1|0'] === Rgl.rightParse, 'ch6-q13: đáp án khớp');

const GA = mk([['S', 'A B'], ['A', 'a b'], ['A', 'a'], ['B', 'b c']]);
const btA = backtrack(GA, 'S', 'abc'.split(''));
ok(btA.ok && btA.h === '134' && btA.trace.length === 16 && btA.backs === 1 && btA.rewinds === 2, 'ch6-q15, q16, tl2: GA abc 16 hình trạng, 2 LUI, h = 134');
ok(btA.traceU[7] === '(b, 3, S₁A₁ab, B#)' && btA.traceU[10] === '(q, 1, S₁A₂, aB#)', 'ch6-q15: từ (b,3,S₁A₁ab,B#) sau 2 LUI + THU → (q,1,S₁A₂,aB#)');
const q16 = qById('ch6-q16');
const expectedRules5to11 = btA.rules.slice(4, 11); // bước chuyển 5..11 (0-based 4..10)
ok(JSON.stringify(expectedRules5to11) === JSON.stringify(['MR', 'SAI', 'LEN', 'LUI', 'LUI', 'THU', 'KHOP']), 'ch6-q16: 7 quy tắc bước 5..11 = MR, SAI, LEN, LUI, LUI, THU, KHOP');
ok(expectedRules5to11.every((r, idx) => q16.answer[idx + '|0'] === r), 'ch6-q16: đáp án bảng khớp');

const GB = mk([['S', 'a'], ['S', 'a b']]);
const btB = backtrack(GB, 'S', 'ab'.split(''));
ok(btB.ok && btB.h === '2' && btB.trace.length === 9 && btB.traceU[2] === '(q, 2, S₁a, #)' && btB.traceU[3] === '(b, 2, S₁a, #)', 'ch6-q17: GB ab hết D2 chưa hết xâu → SAI → h = 2 (9 hình trạng)');

const GC = mk([['S', 'a S b'], ['S', '']]);
const btC = backtrack(GC, 'S', 'aabb'.split(''));
ok(btC.ok && btC.h === '112' && btC.trace.length === 11 && btC.traceU[10] === '(t, 5, S₁aS₁aS₂bb, ε)', 'ch6-q18: GC aabb 11 hình trạng, cuối (t, 5, S₁aS₁aS₂bb, ε), h = 112');

// Kiểm bảng mã KPL cho q19 (slide tr.25–26)
const KPL = { '<statement-list>': '16', '<statement>': '17', '<expression>': '20', '<term>': '22', '<factor>': '24', 'lparen': '35', 'rparen': '36', 'comma': '37', 'semicolon': '38' };
const q19 = qById('ch6-q19');
const ans19 = Object.fromEntries(q19.blanks.map(b => [b.id, b.answer]));
ok(ans19.b1 === KPL.lparen && ans19.b2 === KPL['<expression>'] && ans19.b3 === KPL.rparen, 'ch6-q19: <factor> ::= ( <expression> ) = "35 20 36"');
ok(ans19.b4 === KPL['<statement>'] && ans19.b5 === KPL.semicolon && ans19.b6 === KPL['<statement-list>'], 'ch6-q19: <statement-list> ::= <statement> ; <statement-list> = "17 38 16"');

/* ==================== 5. Kiểm q20–q24 (Mức 4) ==================== */
console.log('\n5. Kiểm q20–q24 (Mức 4)');
const bt20 = backtrack(G21, 'S', 'aacb'.split(''));
ok(bt20.ok === false && bt20.trace.length === 22 && bt20.backs === 4 && bt20.rewinds === 4 && bt20.failAt === 1, 'ch6-q20: G21 với aacb sai sau 22 hình trạng, 4 SAI, 4 LUI, dừng ở i=1');
ok(bt20.rules[5] === 'SAI' && bt20.traceU[6] === '(b, 3, S₁aS₁aS₁, aSbbb#)', 'ch6-q20: SAI đầu tiên ở bước 6, i=3');
ok(bt20.rules[9] === 'SAI' && bt20.traceU[10] === '(b, 5, S₁aS₁aS₂cb, b#)', 'ch6-q20: SAI thứ hai ở bước 10, i=5');

const GF1 = mk([['S', 'i S e S'], ['S', 'i S'], ['S', 'x']]);
const GF2 = mk([['S', 'i S'], ['S', 'i S e S'], ['S', 'x']]);
const Lf1 = allLeftParses(GF1, 'S', 'iixex');
const Lf2 = allLeftParses(GF2, 'S', 'iixex');
const btF1 = backtrack(GF1, 'S', 'iixex'.split(''));
const btF2 = backtrack(GF2, 'S', 'iixex'.split(''));
ok(Lf1.length === 2 && Lf2.length === 2, 'ch6-q21: văn phạm if–else nhập nhằng (2 phân tích trái)');
ok(btF1.ok && btF1.h === '1233' && btF1.trace.length === 41, 'ch6-q21: F1 (iSeS trước) → h=1233 (else thuộc if ngoài), 41 hình trạng');
ok(btF2.ok && btF2.h === '1233' && btF2.trace.length === 31, 'ch6-q21: F2 (iS trước) → h=1233 (else thuộc if trong), 31 hình trạng');
ok(derive(GF1, 'S', '1233', true) === 'iixex' && derive(GF2, 'S', '1233', true) === 'iixex', 'ch6-q21: 1233 hợp lệ cho cả F1 và F2 với hai cây khác nhau');

const GI = mk([['S', 'A a'], ['S', 'b'], ['A', 'S c'], ['A', 'd']]);
ok(derive(GI, 'S', '14', true) === 'da' && backtrack(GI, 'S', 'da'.split(''), 100).loop, 'ch6-q22: G_I đệ quy trái gián tiếp không dừng dù da ∈ L(G_I)');
const GIIa = mk([['S', 'A S b'], ['S', 'c'], ['A', ''], ['A', 'a']]);
const GIIb = mk([['S', 'A S b'], ['S', 'c'], ['A', 'a'], ['A', '']]);
ok(derive(GIIa, 'S', '132', true) === 'cb' && backtrack(GIIa, 'S', 'cb'.split(''), 500).loop, 'ch6-q22: G_II (A → ε | a) ẩn qua ε không dừng');
ok(derive(GIIb, 'S', '142', true) === 'cb' && backtrack(GIIb, 'S', 'cb'.split(''), 500).loop, 'ch6-q22: G_II đổi thứ tự (A → a | ε) vẫn không dừng');

// q23: kiểm tính dừng của G5 với loạt xâu sai
for (const bad of ['a+', 'a*', '()', '(a', 'a+*a', 'aa', '((a)', 'a+a)']) {
  const r = backtrack(G5, 'E', bad.split(''));
  ok(r.ok === false, `ch6-q23: G5 dừng và bác bỏ xâu sai "${bad}" (${r.trace.length} hình trạng)`);
}

// q24: tăng trưởng hàm mũ Fibonacci
const GH2 = mk([['S', 'A S'], ['S', 'A'], ['A', 'a'], ['A', 'a a']]);
const expectedCounts = [34, 70, 126, 218, 366, 606, 994, 1622];
const gotCounts = [];
for (let n = 1; n <= 8; n++) {
  const r = backtrack(GH2, 'S', ('a'.repeat(n) + 'b').split(''));
  ok(r.ok === false, `ch6-q24: n=${n} dừng và bác bỏ a^${n}b`);
  gotCounts.push(r.trace.length);
}
ok(JSON.stringify(gotCounts) === JSON.stringify(expectedCounts), 'ch6-q24: số hình trạng n=1..8 khớp [34, 70, 126, 218, 366, 606, 994, 1622]');

/* ==================== 6. Kiểm 3 bài tự luận (tl1–tl3) ==================== */
console.log('\n6. Kiểm tự luận tl1–tl3');
const wTl1 = '(a+a)*a';
const Ltl1 = allLeftParses(G5, 'E', wTl1);
const Rtl1 = rightFromLeft(G5, Ltl1[0]);
ok(Ltl1.length === 1 && Ltl1[0] === '23514624646', 'ch6-tl1: phân tích trái (a+a)*a = 23514624646');
ok(Rtl1.rmSeq === '23465124646' && derive(G5, 'E', Rtl1.rmSeq, false) === wTl1, 'ch6-tl1: suy dẫn phải = 23465124646');
ok(Rtl1.rightParse === '64642156432', 'ch6-tl1: phân tích phải = 64642156432');
ok(rev(Ltl1[0]) === '64642641532' && rev(Ltl1[0]) !== Rtl1.rightParse, 'ch6-tl1: đảo ngược trái ≠ phải');
const btTl1 = backtrack(G5, 'E', wTl1.split(''));
ok(btTl1.ok && btTl1.h === '23514624646', 'ch6-tl1: quay lui khớp 23514624646');

// tl2 đã kiểm ở GA (btA): xác nhận thêm hình trạng cuối và dẫn xuất trái
ok(btA.traceU[15] === '(t, 4, S₁A₂aB₁bc, ε)' && derive(GA, 'S', '134', true) === 'abc', 'ch6-tl2: cuối (t, 4, S₁A₂aB₁bc, ε), suy dẫn trái 134 → abc');

// tl3: GL với i,i
const btTl3 = backtrack(GL, 'L', 'i,i'.split(''));
ok(btTl3.ok && btTl3.trace.length === 17 && btTl3.h === '1323', 'ch6-tl3: GL i,i 17 hình trạng, h = 1323');
ok(btTl3.traceU[16] === '(t, 4, L₁E₁i,L₂E₁i, ε)', 'ch6-tl3: hình trạng cuối (t, 4, L₁E₁i,L₂E₁i, ε)');
ok(JSON.stringify(btTl3.rules.slice(7, 13)) === JSON.stringify(['SAI', 'LUI', 'THU', 'SAI', 'LEN', 'THU']), 'ch6-tl3: bước 8..13 là SAI, LUI, THU, SAI, LEN, THU');
ok(derive(GL, 'L', '1323', true) === 'i,i', 'ch6-tl3: suy dẫn trái 1323 → i,i');

console.log('\nTổng kết:');
if (fails.length) {
  console.error('THẤT BẠI (' + fails.length + '):\n- ' + fails.join('\n- '));
  process.exit(1);
}
console.log('OK – toàn bộ kiểm chứng tính toán Bài 6 đều đạt.');
