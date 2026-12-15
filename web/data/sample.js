/* Bộ câu hỏi mẫu giai đoạn A: đủ 6 loại câu để kiểm thử engine.
   Sẽ được thay bằng ch01.js … ch13.js ở giai đoạn B/C. */

DATA.add({
  id: 3, title: 'Văn phạm sản sinh',
  summary: 'Văn phạm, dẫn xuất, phân loại Chomsky.',
  notes: [{
    title: 'Văn phạm phi ngữ cảnh (CFG)',
    body: 'Văn phạm G = (N, T, P, S). Với văn phạm **phi ngữ cảnh**, mọi sản xuất có dạng `A → α` với `A` là **một** ký hiệu không kết thúc, `α` là xâu bất kỳ các ký hiệu.\n\nCFG là lớp văn phạm dùng để mô tả cú pháp của hầu hết ngôn ngữ lập trình.',
    pitfalls: ['Văn phạm chính quy (loại 3) là trường hợp riêng của CFG, không phải ngược lại.']
  }],
  questions: [{
    id: 'ch3-q01', type: 'single', level: 1,
    stem: 'Sản xuất của văn phạm **phi ngữ cảnh** có dạng nào?',
    options: [
      { id: 'a', text: '`A → α` với `A` là một ký hiệu không kết thúc', why: 'Đúng định nghĩa văn phạm loại 2: vế trái chỉ có một ký hiệu không kết thúc.' },
      { id: 'b', text: '`αAβ → αγβ` với `γ` khác rỗng', why: 'Đây là dạng văn phạm cảm ngữ cảnh (loại 1): sản xuất phụ thuộc ngữ cảnh α, β.' },
      { id: 'c', text: '`A → aB` hoặc `A → a`', why: 'Đây là văn phạm chính quy (loại 3), hẹp hơn phi ngữ cảnh.' },
      { id: 'd', text: '`α → β` với α, β là xâu bất kỳ', why: 'Đây là văn phạm tổng quát (loại 0).' }
    ],
    answer: ['a'],
    explanation: 'Phân cấp Chomsky: loại 0 (tổng quát) ⊃ loại 1 (cảm ngữ cảnh) ⊃ loại 2 (phi ngữ cảnh) ⊃ loại 3 (chính quy).',
    ref: 'Bài 3'
  }]
});

DATA.add({
  id: 5, title: 'Bộ phân tích từ vựng',
  summary: 'Nhiệm vụ của scanner, token, từ khoá, chú thích.',
  notes: [{
    title: 'Nhiệm vụ của scanner',
    body: '- Phát hiện các **từ tố (token)** trong chương trình nguồn.\n- Bỏ qua ký tự không cần thiết: khoảng trắng, tab, xuống dòng, **chú thích**.\n- Báo lỗi từ vựng (ký tự lạ, chú thích không đóng, định danh quá dài…).\n\nScanner đọc từng ký tự, đoán loại token từ ký tự đầu, rồi đọc tiếp cho đến khi gặp ký tự không thuộc token đó.',
    pitfalls: ['Từ khoá có hình dạng giống định danh: đọc xong cả dãy chữ/số rồi mới tra bảng từ khoá.', 'Scanner không kiểm tra cú pháp hay ngữ nghĩa.']
  }, {
    title: 'Định danh và từ khoá',
    body: 'Định danh: chữ cái, theo sau là chữ cái hoặc chữ số. Sau khi đọc xong, dùng hàm tra bảng từ khoá (`checkKeyword`): nếu trùng thì đổi loại token thành từ khoá, ngược lại giữ `TK_IDENT`.'
  }],
  questions: [{
    id: 'ch5-q01', type: 'single', level: 1,
    stem: 'Nhiệm vụ chính của bộ phân tích từ vựng là gì?',
    options: [
      { id: 'a', text: 'Chia chương trình nguồn thành các token, bỏ qua khoảng trắng và chú thích', why: 'Đúng: đây là nhiệm vụ của scanner.' },
      { id: 'b', text: 'Kiểm tra kiểu của các biểu thức', why: 'Đó là việc của phân tích ngữ nghĩa.' },
      { id: 'c', text: 'Xây dựng cây cú pháp từ dãy token', why: 'Đó là việc của bộ phân tích cú pháp (parser).' },
      { id: 'd', text: 'Sinh mã máy cho chương trình', why: 'Đó là việc của pha sinh mã đích.' }
    ],
    answer: ['a'],
    explanation: 'Scanner là pha đầu tiên: biến dòng ký tự thành dòng token để parser dùng.',
    ref: 'Bài 5'
  }, {
    id: 'ch5-q02', type: 'multi', level: 2, partial: true,
    stem: 'Scanner thường **loại bỏ** (không đưa vào dòng token) những thành phần nào?',
    options: [
      { id: 'a', text: 'Ký tự khoảng trắng', why: 'Chỉ dùng để phân tách token, không mang ý nghĩa cú pháp.' },
      { id: 'b', text: 'Ký tự tab và xuống dòng', why: 'Cũng là ký tự trắng.' },
      { id: 'c', text: 'Chú thích', why: 'Chú thích bị bỏ qua hoàn toàn.' },
      { id: 'd', text: 'Dấu chấm phẩy `;`', why: '`;` là token (ví dụ `SB_SEMICOLON`) và parser cần nó.' },
      { id: 'e', text: 'Từ khoá `BEGIN`', why: 'Từ khoá là token quan trọng của cú pháp.' }
    ],
    answer: ['a', 'b', 'c'],
    explanation: 'Ký tự trắng và chú thích không có vai trò cú pháp nên bị scanner loại bỏ; dấu câu và từ khoá thì phải giữ lại thành token.',
    ref: 'Bài 5'
  }, {
    id: 'ch5-q03', type: 'single', level: 2,
    stem: 'Vì sao scanner đọc **trọn** một dãy chữ/số rồi mới tra bảng từ khoá, thay vì nhận diện từ khoá ngay từ ký tự đầu?',
    options: [
      { id: 'a', text: 'Vì từ khoá và định danh có cùng dạng từ vựng; chỉ biết một dãy là từ khoá hay định danh sau khi đọc hết dãy', why: 'Đúng. Ví dụ `WHILE` là từ khoá nhưng `WHILE1` là định danh.' },
      { id: 'b', text: 'Vì bảng từ khoá chỉ tra được khi đã đọc hết file', why: 'Không liên quan: bảng tra theo từng dãy ký tự.' },
      { id: 'c', text: 'Vì từ khoá luôn dài hơn định danh', why: 'Sai: `TO`, `DO` rất ngắn.' },
      { id: 'd', text: 'Vì ngôn ngữ phân biệt chữ hoa/chữ thường', why: 'Không phải lý do; KPL thậm chí không phân biệt hoa thường khi so từ khoá.' }
    ],
    answer: ['a'],
    explanation: 'Quy tắc "khớp dài nhất": đọc hết dãy hợp lệ rồi mới quyết định loại token.',
    ref: 'Bài 5'
  }, {
    id: 'ch5-q04', type: 'table', level: 2, mode: 'text',
    stem: 'Điền **loại token** (theo tên hằng trong bài thực hành) cho từng từ tố sau.',
    corner: 'Từ tố', cols: ['Loại token'],
    rows: ['`BEGIN`', '`x1`', '`:=`', '`123`'],
    answer: { '0|0': 'KW_BEGIN', '1|0': 'TK_IDENT', '2|0': 'SB_ASSIGN', '3|0': 'TK_NUMBER' },
    explanation: '`BEGIN` là từ khoá (`KW_`), `x1` là định danh (`TK_IDENT`), `:=` là ký hiệu đặc biệt (`SB_ASSIGN`), `123` là hằng số (`TK_NUMBER`).',
    ref: 'Bài 5; bài thực hành Scanner'
  }, {
    id: 'ch5-q05', type: 'cloze', level: 3,
    stem: 'Điền vào chỗ trống để hàm đọc định danh/từ khoá hoạt động đúng (trích từ bài thực hành Scanner).',
    code: `Token *readIdentKeyword(void) {
  Token *token = makeToken(TK_IDENT, lineNo, colNo);
  int len = 0;

  while (currentChar != EOF &&
         (charCodes[(unsigned char)currentChar] == {{b1}} ||
          charCodes[(unsigned char)currentChar] == CHAR_DIGIT)) {
    token->string[len++] = (char)currentChar;
    {{b2}};
  }
  token->string[len] = '\\0';

  TokenType type = {{b3}}(token->string);
  if (type != TK_NONE) token->tokenType = type;
  return token;
}`,
    blanks: [
      { id: 'b1', choices: ['CHAR_LETTER', 'CHAR_SPACE', 'CHAR_PLUS'], answer: 'CHAR_LETTER' },
      { id: 'b2', choices: ['readChar()', 'skipBlank()', 'skipComment()'], answer: 'readChar()' },
      { id: 'b3', choices: ['checkKeyword', 'keywordEq', 'makeToken'], answer: 'checkKeyword' }
    ],
    explanation: '- Định danh gồm **chữ cái** hoặc chữ số → `CHAR_LETTER`.\n- Mỗi vòng lặp phải **đọc ký tự kế tiếp** bằng `readChar()`, nếu không sẽ lặp vô hạn.\n- Sau vòng lặp tra bảng từ khoá bằng `checkKeyword` (nhận 1 chuỗi). `keywordEq` cần 2 tham số, còn `makeToken` tạo token mới.',
    ref: 'Bài thực hành Scanner'
  }, {
    id: 'ch5-q06', type: 'order', level: 2,
    stem: 'Sắp xếp các **pha của chương trình dịch** theo đúng thứ tự thực hiện.',
    items: [
      { id: 'p1', text: 'Phân tích từ vựng' }, { id: 'p2', text: 'Phân tích cú pháp' },
      { id: 'p3', text: 'Phân tích ngữ nghĩa' }, { id: 'p4', text: 'Sinh mã trung gian' },
      { id: 'p5', text: 'Tối ưu mã' }, { id: 'p6', text: 'Sinh mã đích' }
    ],
    answerOrder: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'],
    explanation: 'Từ vựng → cú pháp → ngữ nghĩa → mã trung gian → tối ưu → mã đích. Ba pha đầu gọi là phần *front-end*.',
    ref: 'Bài 2'
  }, {
    id: 'ch5-q07', type: 'scenario', level: 3,
    stem: 'Scanner KPL xử lý đoạn nguồn sau, trong đó chú thích có dạng `(* ... *)`:\n```\nx := (* ghi chú *) y1 + 25;\n```',
    parts: [{
      type: 'single',
      stem: 'Có bao nhiêu token được đưa cho parser (không tính chú thích và khoảng trắng)?',
      options: [
        { id: 'a', text: '4' }, { id: 'b', text: '6', why: '`x`, `:=`, `y1`, `+`, `25`, `;`.' },
        { id: 'c', text: '7' }, { id: 'd', text: '9', why: 'Nhầm: đã đếm cả các thành phần của chú thích.' }
      ],
      answer: ['b'], explanation: 'Chú thích bị bỏ qua nên còn 6 token.'
    }, {
      type: 'single',
      stem: 'Nếu file kết thúc ngay sau `a (* b` (thiếu `*)`), scanner làm gì?',
      options: [
        { id: 'a', text: 'Báo lỗi chú thích không được đóng (`ERR_ENDOFCOMMENT`)', why: 'Đúng: gặp EOF khi vẫn đang trong chú thích.' },
        { id: 'b', text: 'Trả về token `a` rồi token `b`', why: 'Nội dung trong chú thích không thành token.' },
        { id: 'c', text: 'Coi `(` và `*` là hai token `SB_LPAR`, `SB_TIMES`', why: 'Cặp `(*` đã được nhận là mở chú thích.' },
        { id: 'd', text: 'Lặng lẽ bỏ qua và kết thúc bình thường', why: 'Phải báo lỗi để người dùng biết.' }
      ],
      answer: ['a'], explanation: 'Trong `skipComment`, vòng lặp chạy đến `EOF` mà chưa thấy `*)` thì gọi `scannerError(ERR_ENDOFCOMMENT, ...)`.'
    }],
    explanation: 'Tình huống tổng hợp: loại bỏ chú thích và lỗi từ vựng.',
    ref: 'Bài 5; bài thực hành Scanner'
  }]
});

DATA.add({
  id: 8, title: 'Văn phạm LL(k)',
  summary: 'First, Follow, điều kiện LL(1), bảng phân tích.',
  notes: [{
    title: 'First và Follow',
    body: '**First(α)**: tập các ký hiệu kết thúc có thể đứng đầu một xâu dẫn xuất từ α (thêm `ε` nếu α ⇒* ε).\n\n**Follow(A)**: tập các ký hiệu kết thúc có thể đứng ngay sau A trong một dạng câu. `$` ∈ Follow(S) với S là ký hiệu khởi đầu.\n\nQuy tắc Follow cho `B → α A β`: First(β)\\{ε} ⊆ Follow(A); nếu β ⇒* ε thì Follow(B) ⊆ Follow(A).',
    pitfalls: ['First có thể chứa `ε`, Follow thì **không** bao giờ chứa `ε`.']
  }, {
    title: 'Điều kiện LL(1)',
    body: 'Với mọi cặp sản xuất `A → α | β`:\n1. First(α) ∩ First(β) = ∅\n2. Nếu β ⇒* ε thì First(α) ∩ Follow(A) = ∅\n\nVăn phạm đệ quy trái hoặc có tiền tố chung **không** là LL(1).'
  }],
  questions: [{
    id: 'ch8-q01', type: 'single', level: 2,
    stem: 'Điều kiện nào sau đây là điều kiện LL(1) cho hai sản xuất `A → α | β` (với `β ⇒* ε`)?',
    options: [
      { id: 'a', text: 'First(α) ∩ First(β) = ∅ và First(α) ∩ Follow(A) = ∅', why: 'Đúng: hai nhánh phân biệt được bằng 1 ký hiệu đọc trước, kể cả khi chọn nhánh ε.' },
      { id: 'b', text: 'First(α) = First(β)', why: 'Ngược lại: nếu hai tập First trùng nhau thì không chọn được nhánh.' },
      { id: 'c', text: 'First(α) ∩ Follow(A) ≠ ∅', why: 'Sẽ gây xung đột với nhánh ε.' },
      { id: 'd', text: 'Văn phạm không được chứa sản xuất ε', why: 'LL(1) vẫn cho phép sản xuất ε.' }
    ],
    answer: ['a'],
    explanation: 'Mục tiêu LL(1): chỉ cần nhìn trước **1** token là chọn được đúng sản xuất.',
    ref: 'Bài 8'
  }, {
    id: 'ch8-q02', type: 'table', level: 3, mode: 'set',
    stem: 'Cho văn phạm\n```\nE  → T E\'\nE\' → + T E\' | ε\nT  → F T\'\nT\' → * F T\' | ε\nF  → ( E ) | id\n```\nĐiền First và Follow (viết dạng `{a, b}`; dùng `ε` hoặc `eps` cho rỗng, `$` cho kết thúc).',
    corner: 'Ký hiệu', cols: ['First', 'Follow'],
    rows: ['E\'', 'T\'', 'F'],
    answer: {
      '0|0': '{+, ε}', '0|1': '{$, )}',
      '1|0': '{*, ε}', '1|1': '{+, $, )}',
      '2|0': '{(, id}', '2|1': '{*, +, $, )}'
    },
    explanation: '- First(E\') = {+, ε}, First(T\') = {*, ε}, First(F) = {(, id}.\n- Follow(E) = {$, )} nên Follow(E\') = {$, )} (E\' ở cuối E → T E\').\n- Follow(T) = First(E\')\\{ε} ∪ Follow(E) = {+, $, )}, do đó Follow(T\') = {+, $, )}.\n- Follow(F) = First(T\')\\{ε} ∪ Follow(T) = {*, +, $, )}.',
    ref: 'Bài 8'
  }, {
    id: 'ch8-q03', type: 'multi', level: 3, partial: true,
    stem: 'Những văn phạm nào sau đây **không** phải LL(1)?',
    options: [
      { id: 'a', text: '`A → a b | a c`', why: 'Hai nhánh có tiền tố chung `a`: First trùng nhau → không LL(1) (cần đề xuất nhân tử trái).' },
      { id: 'b', text: '`A → A a | b`', why: 'Đệ quy trái trực tiếp → không LL(1).' },
      { id: 'c', text: '`A → a A | b`', why: 'First(aA) = {a}, First(b) = {b}: rời nhau → LL(1).' },
      { id: 'd', text: '`S → a S | ε`', why: 'First(aS) = {a}, Follow(S) = {$}: không giao nhau → LL(1).' },
      { id: 'e', text: '`E → E + E | id`', why: 'Vừa đệ quy trái vừa nhập nhằng → không LL(1).' }
    ],
    answer: ['a', 'b', 'e'],
    explanation: 'Hai nguyên nhân kinh điển làm hỏng LL(1): **đệ quy trái** và **tiền tố chung**.',
    ref: 'Bài 7–8'
  }, {
    id: 'ch8-q04', type: 'scenario', level: 4,
    stem: 'Xét văn phạm G với ký hiệu khởi đầu S:\n```\nS → A B\nA → a A | ε\nB → a b | b\n```',
    parts: [{
      type: 'single',
      stem: 'Follow(A) bằng bao nhiêu?',
      options: [
        { id: 'a', text: '{a, b}', why: 'A đứng trước B trong S → A B; B không rỗng nên Follow(A) = First(B) = {a, b}.' },
        { id: 'b', text: '{$}', why: 'A không đứng cuối S.' },
        { id: 'c', text: '{a}', why: 'Thiếu `b` ∈ First(B).' },
        { id: 'd', text: '{b, $}', why: 'Sai: `a` ∈ First(B) và `$` không thuộc Follow(A).' }
      ],
      answer: ['a'], explanation: 'Follow(A) = First(B) = {a, b}. Sản xuất A → aA cho Follow(A) ⊆ Follow(A) nên không thêm gì.'
    }, {
      type: 'single',
      stem: 'G có phải văn phạm LL(1) không?',
      options: [
        { id: 'a', text: 'Có', why: 'Sai, có xung đột ở A.' },
        { id: 'b', text: 'Không: First(aA) = {a} giao Follow(A) = {a, b} tại `a` (nhánh ε của A)', why: 'Đúng.' },
        { id: 'c', text: 'Không: G đệ quy trái', why: 'G không có đệ quy trái.' },
        { id: 'd', text: 'Không: `B → a b | b` có tiền tố chung', why: 'Hai nhánh bắt đầu bằng `a` và `b` khác nhau nên không có tiền tố chung.' }
      ],
      answer: ['b'], explanation: 'Với A → aA | ε, vì A ⇒ ε nên cần First(aA) ∩ Follow(A) = ∅; nhưng `a` thuộc cả hai.'
    }, {
      type: 'multi',
      stem: 'Ô `M[A, a]` của bảng phân tích LL(1) chứa những sản xuất nào?',
      options: [
        { id: 'a', text: 'A → a A', why: '`a` ∈ First(aA).' },
        { id: 'b', text: 'A → ε', why: '`a` ∈ Follow(A) nên nhánh ε cũng được điền vào ô này.' },
        { id: 'c', text: 'B → a b', why: 'Hàng của B, không phải hàng của A.' }
      ],
      answer: ['a', 'b'], explanation: 'Ô chứa hai sản xuất → xung đột → G không LL(1).'
    }],
    explanation: 'Quy trình: tính Follow → kiểm tra điều kiện LL(1) → xác nhận bằng bảng phân tích.',
    ref: 'Bài 8'
  }]
});

DATA.add({
  id: 9, title: 'Phương pháp đệ quy trên xuống',
  summary: 'Mỗi ký hiệu không kết thúc là một hàm; eat, lookAhead, nhánh FOLLOW.',
  notes: [{
    title: 'Nguyên tắc',
    body: '- Mỗi **ký hiệu không kết thúc** → một hàm `compileXxx()`.\n- `lookAhead` là token đang chờ; chọn nhánh dựa vào `lookAhead`.\n- `eat(t)`: nếu `lookAhead` là `t` thì tiêu thụ và đọc token tiếp, ngược lại báo lỗi thiếu token.\n- Sản xuất `ε`: nếu `lookAhead` ∈ **Follow** thì không làm gì, ngược lại báo lỗi.',
    pitfalls: ['Quên `break` trong nhánh ε khiến chương trình rơi xuống `default` và báo lỗi sai.']
  }],
  questions: [{
    id: 'ch9-q01', type: 'cloze', level: 2,
    stem: 'Hoàn thành hàm `eat` (trích từ bài thực hành Parser).',
    code: `void eat(TokenType tokenType) {
  if (lookAhead->tokenType == {{b1}}) {
    printToken(lookAhead);
    {{b2}};
  } else missingToken(tokenType, lookAhead->lineNo, lookAhead->colNo);
}`,
    blanks: [
      { id: 'b1', choices: ['tokenType', 'currentToken->tokenType', 'TK_NONE'], answer: 'tokenType' },
      { id: 'b2', choices: ['scan()', 'free(lookAhead)', 'eat(tokenType)'], answer: 'scan()' }
    ],
    explanation: '- `eat` so khớp `lookAhead` với token **mong đợi** truyền vào (`tokenType`).\n- Khớp thì tiêu thụ bằng `scan()`: `currentToken = lookAhead` rồi đọc token mới vào `lookAhead`.\n- `eat(tokenType)` sẽ đệ quy vô hạn; `free(lookAhead)` làm mất token chưa được dịch chuyển.',
    ref: 'Bài 9; bài thực hành Parser'
  }, {
    id: 'ch9-q02', type: 'cloze', level: 3,
    stem: 'Văn phạm: `Expression3 → + Term Expression3 | - Term Expression3 | ε`. Hoàn thành hàm tương ứng.',
    code: `void compileExpression3(void) {
  switch (lookAhead->tokenType) {
  case SB_PLUS:
    eat(SB_PLUS);
    compileTerm();
    {{b1}};
    break;
  case SB_MINUS:
    eat(SB_MINUS);
    compileTerm();
    compileExpression3();
    break;
  // check the FOLLOW set
  case KW_TO:
  case KW_DO:
  case SB_RPAR:
  case SB_SEMICOLON:
    {{b2}};
  default:
    error(ERR_INVALIDEXPRESSION, lookAhead->lineNo, lookAhead->colNo);
  }
}`,
    blanks: [
      { id: 'b1', choices: ['compileExpression3()', 'compileExpression2()', 'compileTerm2()'], answer: 'compileExpression3()' },
      { id: 'b2', choices: ['break', 'compileExpression3()', 'eat(lookAhead->tokenType)'], answer: 'break' }
    ],
    explanation: '- Vế phải `+ Term Expression3` kết thúc bằng chính `Expression3` → gọi lại `compileExpression3()`.\n- Các `case` thuộc **Follow(Expression3)** ứng với sản xuất ε: không làm gì, chỉ `break`. Thiếu `break` thì rơi xuống `default` và báo lỗi sai.',
    ref: 'Bài 9; bài thực hành Parser'
  }, {
    id: 'ch9-q03', type: 'single', level: 3,
    stem: 'Vì sao `compileTerm2` có các `case` cho `SB_PLUS`, `SB_MINUS`, `SB_RPAR`, `SB_SEMICOLON`… mà không gọi hàm nào?',
    options: [
      { id: 'a', text: 'Đó là Follow(Term2): sản xuất ε được chọn khi `lookAhead` thuộc tập này', why: 'Đúng.' },
      { id: 'b', text: 'Để bỏ qua các token sai', why: 'Token sai thuộc nhánh `default` và phải báo lỗi.' },
      { id: 'c', text: 'Để tránh đệ quy vô hạn', why: 'Việc tránh đệ quy vô hạn do loại bỏ đệ quy trái, không phải do các `case` này.' },
      { id: 'd', text: 'Vì các token đó thuộc First(Term2)', why: 'First(Term2) = {*, /, ε}.' }
    ],
    answer: ['a'],
    explanation: 'Khi `lookAhead` nằm trong Follow thì Term2 dẫn ra ε — hàm kết thúc mà không tiêu thụ token.',
    ref: 'Bài 9'
  }]
});

DATA.add({
  id: 11, title: 'Sinh mã trung gian',
  summary: 'Mã ba địa chỉ cho biểu thức và lệnh điều khiển.',
  notes: [{
    title: 'Mã ba địa chỉ',
    body: 'Mỗi lệnh có **tối đa 3 địa chỉ**: `x = y op z` (hai toán hạng nguồn, một đích). Biểu thức phức tạp được tách bằng các biến tạm `t1, t2, …`.\n\nVí dụ `a = b + c * d` → `t1 = c * d`, `t2 = b + t1`, `a = t2`.',
    pitfalls: ['Phép toán có độ ưu tiên cao hơn phải được sinh mã trước.']
  }],
  questions: [{
    id: 'ch11-q01', type: 'single', level: 1,
    stem: 'Mã ba địa chỉ có đặc điểm nào?',
    options: [
      { id: 'a', text: 'Mỗi lệnh có tối đa ba địa chỉ (hai toán hạng nguồn và một đích)', why: 'Đúng.' },
      { id: 'b', text: 'Mỗi chương trình chỉ dùng đúng ba biến', why: 'Không liên quan.' },
      { id: 'c', text: 'Mỗi lệnh có thể chứa biểu thức lồng nhau tuỳ ý', why: 'Biểu thức lồng được tách bằng biến tạm.' },
      { id: 'd', text: 'Mã chạy trực tiếp trên mọi CPU', why: 'Đây là mã trung gian, độc lập máy đích.' }
    ],
    answer: ['a'],
    explanation: 'Tên gọi xuất phát từ việc mỗi lệnh dùng tối đa ba địa chỉ.',
    ref: 'Bài 11'
  }, {
    id: 'ch11-q02', type: 'order', level: 3,
    stem: 'Sắp xếp các lệnh ba địa chỉ sinh ra cho `a = b + c * d` (theo thứ tự thực hiện).',
    items: [
      { id: 'i1', text: '`t1 = c * d`' }, { id: 'i2', text: '`t2 = b + t1`' }, { id: 'i3', text: '`a = t2`' }
    ],
    answerOrder: ['i1', 'i2', 'i3'],
    explanation: '`*` ưu tiên cao hơn `+` nên `c * d` tính trước, sau đó cộng với `b`, cuối cùng gán cho `a`.',
    ref: 'Bài 11'
  }, {
    id: 'ch11-q03', type: 'cloze', level: 3,
    stem: 'Mã ba địa chỉ cho `while (x < 10) x = x + 1;`. Điền vào chỗ trống.',
    code: `L1: if {{b1}} goto L2
    goto L3
L2: x = x + 1
    {{b2}}
L3: ...`,
    blanks: [
      { id: 'b1', choices: ['x < 10', 'x >= 10', 'x == 10'], answer: 'x < 10' },
      { id: 'b2', choices: ['goto L1', 'goto L3', 'goto L2'], answer: 'goto L1' }
    ],
    explanation: '- Điều kiện thoả (`x < 10`) thì vào thân vòng lặp `L2`, ngược lại nhảy ra `L3`.\n- Sau thân vòng lặp phải **quay về kiểm tra điều kiện** → `goto L1`. `goto L3` sẽ thoát ngay sau 1 lần lặp; `goto L2` lặp vô hạn bỏ qua điều kiện.',
    ref: 'Bài 11'
  }]
});
