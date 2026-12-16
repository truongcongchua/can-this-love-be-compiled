/* Bộ câu hỏi mẫu giai đoạn A: giữ lại Bài 5 chờ thay bằng ch05.js ở giai đoạn B/C.
   Bài 3, 7, 8, 9, 11 đã chuyển sang ch03.js, ch07.js, ch08.js, ch09.js, ch11.js. */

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
