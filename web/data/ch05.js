/* Bài 5 – Bộ phân tích từ vựng (Slides/unit5.pdf, 47 trang) và bài thực hành 1_Scanner.
   Thiết kế: design/ch05.md (đã duyệt 17/12/2026), độ phủ: design/ch05-coverage.md.
   Quy ước: "→" luật sinh, "⇒" suy dẫn, "ε" xâu rỗng, δ(q, a) theo hàng Q cột Σ.
   Câu essay: true là bài tự luận từng bước (lời giải đầy đủ ở explanation).
   Câu cơ bản bổ sung từ q40: design/ch05-co-ban.md (đã duyệt 30/12/2026), kiểm: web/tools/check-co-ban.js.
   adv: true là câu thuộc phần nâng cao, không nằm trong phần luyện mặc định. */

DATA.add({
  id: 5,
  title: "Bộ phân tích từ vựng",
  summary: "Vai trò scanner, luật từ vựng KPL, ôtômat hữu hạn đơn định (ÔHĐ), cài đặt Scanner KPL bằng C, biểu thức chính quy và bộ sinh FLEX.",
  notes: [{
    title: "K1. (A) Nhiệm vụ của scanner và lý do tách khỏi bộ phân tích cú pháp",
    body: "- **Nhiệm vụ chính** (tr.2): đọc dòng ký tự của chương trình nguồn, phát hiện và xuất ra dãy **từ tố (token)** (kết thúc bằng `eof`) cho bộ phân tích cú pháp.\n- **Thành phần bị loại bỏ** (không đưa vào dãy token): khoảng trống, dấu tab, ký tự xuống dòng (`CR`, `LF`) và **chú thích**.\n- **Ví dụ** (tr.2): dãy ký tự `if (x == 3)` đi qua scanner cho ra chuỗi từ tố `if, lpar, ident, eql, number, rpar, ..., eof`.\n\n**Tại sao không xử lý các luật từ vựng ngay trong bộ phân tích cú pháp?** (tr.3–4)\nDù có thể viết luật cú pháp để mô tả từ tố (như `ident = letter {letter | digit}.`), làm vậy sẽ khiến bộ phân tích cú pháp quá phức tạp vì:\n1. Khó phân biệt giữa **định danh** và **từ khóa**.\n2. Phải chèn những luật phức tạp ở khắp mọi nơi để xử lý chuỗi ký tự không cần thiết (khoảng trống, tab, chú thích…).\n\n**Tóm tắt**: Scanner đóng vai trò tiền xử lý dòng ký tự thành dãy từ tố sạch và báo lỗi từ vựng.\n\nTự kiểm tra: `ch5-q01`, `ch5-q02`, `ch5-q07`.",
    pitfalls: [
      "Dấu câu (`;`, `(`, `)`) và từ khóa (`BEGIN`, `IF`) **không** bị loại bỏ như khoảng trắng hay chú thích; chúng là các token mà parser bắt buộc phải nhận.",
      "Lý do tách pha từ vựng là để giảm độ phức tạp cho parser (tách bạch định danh/từ khóa và bỏ ký tự trắng/chú thích), không phải vì văn phạm phi ngữ cảnh không mô tả được tập từ tố."
    ],
    ref: "Bài 5 tr.2–4"
  }, {
    title: "K2. (A) Các từ tố và 7 luật từ vựng của ngôn ngữ KPL",
    body: "**Các nhóm từ tố của KPL** (tr.5, 19 — 44 `TokenType` gồm 5 `TK_`, 20 `KW_`, 19 `SB_`):\n- **20 từ khóa (`KW_`)**: `begin`, `end`, `if`, `then`, `while`, `do`, `call`, `const`, `var`, `procedure`, `program`, `type`, `function`, `of`, `integer`, `char`, `else`, `for`, `to`, `array`.\n- **Định danh (`TK_IDENT`)**, **Số nguyên (`TK_NUMBER`)**, **Hằng ký tự (`TK_CHAR`)**, **Kết thúc tệp (`TK_EOF`)**.\n- **Toán tử & phân cách (`SB_`)**: `+ - * /` (`SB_PLUS`, `SB_MINUS`, `SB_TIMES`, `SB_SLASH`), `= != < > <= >=` (`SB_EQ`, `SB_NEQ`, `SB_LT`, `SB_GT`, `SB_LE`, `SB_GE`), `( ) , . : ; (. .)` (`SB_LPAR`, `SB_RPAR`, `SB_COMMA`, `SB_PERIOD`, `SB_COLON`, `SB_SEMICOLON`, `SB_LSEL`, `SB_RSEL`), phép gán `:=` (`SB_ASSIGN`).\n\n**7 luật từ vựng của KPL** (tr.15):\n1. Chỉ cho phép **số nguyên không dấu**, giá trị không vượt quá `INT_MAX` (`limits.h`).\n2. **Định danh**: gồm chữ cái (hoa + thường) và chữ số, bắt đầu bằng chữ cái, độ dài **không vượt quá 15** (`<= 15`), **phân biệt** chữ hoa/thường.\n3. **Từ khóa**: **không phân biệt** chữ hoa/thường (`Program`, `PROGRAM`, `program` đều là `KW_PROGRAM`).\n4. **Hằng ký tự**: một ký tự in được, đặt trong cặp nháy đơn (vd `'A'`).\n5. **Không** có hằng xâu ký tự (nên `'ab'` là lỗi).\n6. Dấu `-` chỉ dùng cho **phép trừ**, không phải phép đổi dấu (nên `-5` tách thành 2 token: `SB_MINUS` và `TK_NUMBER(5)`).\n7. Phép so sánh khác viết là `!=`.\n\n**Đầu ra chuẩn** (tr.14): mỗi token ghi kèm `dòng-cột:LOẠI_TOKEN`, ví dụ `1-9:TK_IDENT(Example1)`, `1-17:SB_SEMICOLON`.\n\nTự kiểm tra: `ch5-q11`, `ch5-q12`, `ch5-q18`.",
    pitfalls: [
      "**Slide tr.5 liệt kê thiếu dấu phẩy `,`** trong mục dấu phân cách, dù ở ÔHĐ tr.16 (trạng thái 23), bảng `CharCode` tr.18, danh sách `TokenType` tr.19 (`SB_COMMA`) và `1_Scanner` đều có đầy đủ.",
      "Định danh KPL không chấp nhận dấu gạch dưới `_` (`count_1` báo `ERR_INVALIDSYMBOL` ngay tại `_`); độ dài tối đa là **15** (15 ký tự hợp lệ, từ ký tự thứ 16 mới báo `ERR_IDENTTOOLONG`).",
      "Trong `1_Scanner`, hai nhóm `TK_CHAR` hỗ trợ biểu diễn dấu nháy đơn bằng bốn dấu nháy liên tiếp `''''`, và các biến `lineNo`, `colNo` vẫn tiếp tục đếm bình thường khi đi qua chú thích."
    ],
    ref: "Bài 5 tr.5, 14–15, 19; 1_Scanner"
  }, {
    title: "K3. (A) Ôtômat hữu hạn đơn định (ÔHĐ)",
    body: "**Nguyên lý** (tr.6–11): Ôtômat hữu hạn thay đổi trạng thái dựa vào trạng thái hiện hành và tín hiệu đầu vào. Ngôn ngữ chứa các từ tố là **ngôn ngữ chính quy**, và mô hình dùng để **code** scanner là **Ôtômat hữu hạn đơn định (ÔHĐ)**.\n\n**Hai cách biểu diễn** (tr.9–10):\n- **Phi hình thức (sơ đồ trạng thái)**: đồ thị có hướng (đỉnh là trạng thái, cung mang nhãn ký hiệu vào, trạng thái đầu có mũi tên `Start`, trạng thái kết thúc là vòng tròn kép). Trực quan, phù hợp cho con người viết code.\n  - Ví dụ cửa một chiều (tr.7–8): 2 trạng thái `CLOSED` / `OPEN`, 4 tín hiệu `NEITHER`, `FRONT`, `REAR`, `BOTH`. Ở `CLOSED`, chỉ `FRONT` mới mở sang `OPEN` (các tín hiệu khác giữ `CLOSED`, tránh đập cửa vào người ở vùng sau); ở `OPEN`, chỉ `NEITHER` mới đóng về `CLOSED`.\n- **Hình thức**: dạng toán học máy đọc được, phù hợp cho bộ sinh code tự động.\n\n**Định nghĩa hình thức của ÔHĐ** (tr.12):\n`M = (Q, Σ, δ, q₀, F)`, trong đó:\n- `Σ`: bảng chữ hữu hạn của xâu vào;\n- `Q`: tập hữu hạn trạng thái;\n- `q₀ ∈ Q`: trạng thái đầu;\n- `F ⊆ Q`: tập trạng thái kết thúc;\n- `δ : Q × Σ → Q`: hàm chuyển trạng thái (tại mỗi trạng thái, ứng với mỗi `a ∈ Σ` có **nhiều nhất 1 cung** nhãn `a`).\n\n**Ví dụ** (tr.13): đoán nhận xâu trên `{a, b}` chứa 3 chữ `a` liên tiếp (`Q = {q₀, q₁, q₂, q₃}`, `F = {q₃}`):\n```\nδ    |  a  |  b\n-----+-----+-----\nq0   | q1  | q0\nq1   | q2  | q0\nq2   | q3  | q0\nq3   | q3  | q3   (trạng thái hút / kết thúc)\n```\n\nTự kiểm tra: `ch5-q03`, `ch5-q08`, `ch5-q09`, `ch5-q10`.",
    pitfalls: [
      "**Slide tr.12 viết ngược miền hàm chuyển là `δ : Σ × Q → Q`**, trong khi chính bảng ở tr.13 lại đặt hàng là trạng thái `Q` và cột là ký hiệu `Σ` (tức `Q × Σ → Q`). Tài liệu này viết thống nhất `δ(q, a)`.",
      "Đừng nhầm ÔHĐ (tối đa 1 cung cho mỗi ký hiệu `a ∈ Σ`, không có `ε`-chuyển) với ÔHK / `ε`-ÔHK.",
      "Ở ÔHĐ toàn phần (hàm `δ` xác định cho mọi cặp `(q, a)`), nhiều bài toán cần thêm **trạng thái bẫy** (trap state) không thoát ra được khi xâu đã vi phạm điều kiện (vd gặp `00` khi cấm `00`)."
    ],
    ref: "Bài 5 tr.6–13"
  }, {
    title: "K4. (A–B) ÔHĐ của Scanner KPL và quy tắc trạng thái màu vàng",
    body: "ÔHĐ của bộ phân tích từ vựng KPL (tr.16) có **44 trạng thái** (từ `0` đến `43`) hoạt động theo vòng lặp:\n1. Bắt đầu tại trạng thái `0` (trạng thái đầu). Nếu gặp khoảng trắng (`char_space`, trạng thái `2`) hoặc chú thích `(* ... *)` (trạng thái `35 → 37 → 38 → 39`), scanner tiêu thụ hết rồi **quay lại trạng thái `0`** mà không xuất token.\n2. Mỗi khi đoán nhận xong một từ tố hợp lệ, scanner xuất token và **quay về trạng thái `0`** để quét từ tố kế tiếp.\n3. Gặp ký tự/dạng không hợp lệ, chuyển tới **4 trạng thái lỗi màu đỏ**:\n   - `ERR_ENDOFCOMMENT` (trạng thái `40`): gặp `EOF` khi chưa đóng `*)`.\n   - `ERR_INVALIDCHARCONSTANT` (trạng thái `34`): hằng ký tự sai (rỗng, quá 1 ký tự, gặp `EOF`/`\\n`).\n   - `ERR_INVALIDSYMBOL` (trạng thái `22`, `43`): `!` không có `=` theo sau, hoặc ký tự thuộc `CHAR_UNKNOWN` (như `_`, `@`, `$`).\n   - (Ngoài ra trong code có `ERR_IDENTTOOLONG` khi định danh dài hơn `15` ký tự.)\n\n**Quy tắc trạng thái màu vàng (tr.16, 22)** — điểm mấu chốt của cơ chế nhìn trước 1 ký tự (`lookahead`):\n- Ở các trạng thái **không tô vàng** (vd `case 9: SB_PLUS`, `case 14: SB_LE`, `case 29: SB_ASSIGN`), ký tự hiện hành `currentChar` chính là ký tự cuối cùng thuộc về token vừa khớp ⇒ phải gọi **`readChar()`** để đưa `currentChar` sang ký tự kế tiếp trước khi trả token.\n- Khi ÔHĐ đi vào **trạng thái màu vàng** (như `5: TK_IDENT`, `6: KEYWORD`, `8: TK_NUMBER`, `15: SB_LT`, `18: SB_GT`, `26: SB_PERIOD`, `30: SB_COLON`, `41: SB_LPAR`), scanner đã phải đọc thêm 1 ký tự (`other`) mới biết token trước kết thúc ⇒ **`currentChar` đã là ký tự đầu của từ tố tiếp theo**, do đó **không được gọi `readChar()`** nữa!\n```\ncase 13:\n  readChar();\n  if (currentChar == EQ) state = 14; else state = 15;\ncase 14: readChar(); return SB_LE;  // không vàng: đọc qua dấu '='\ncase 15: return SB_LT;              // màu vàng: currentChar đã là ký tự sau '<'\n```\n\nTự kiểm tra: `ch5-q13`, `ch5-q17`, `ch5-q26`.",
    pitfalls: [
      "Gọi **thừa** `readChar()` ở trạng thái màu vàng (như `case 15`) sẽ làm **nuốt mất** ký tự đầu tiên của từ tố ngay sau `<`.",
      "Ngược lại, **quên** gọi `readChar()` ở trạng thái không màu vàng (như `case 14` hay `SB_ASSIGN`) sẽ làm vòng lặp `getToken()` sau đó đọc lại chính ký tự `=`, sinh ra token `SB_EQ` dư thừa!",
      "Một token ở đầu vào có thể bị tách bất ngờ nếu vi phạm lookahead: ví dụ `x<y` hay `x:=1` kiểm chứng trực tiếp hai lỗi trên."
    ],
    ref: "Bài 5 tr.16, 20–24; 1_Scanner"
  }, {
    title: "K5. (B) Cài đặt Scanner KPL bằng C (1_Scanner)",
    body: "Cài đặt thực tế gồm 3 phần (tr.17–26 và `1_Scanner/scanner_bfb303_100pts.c`):\n\n1. **Phân loại ký tự (tr.18)**: `enum CharCode` (19 giá trị, gồm `CHAR_SPACE`, `CHAR_LETTER`, `CHAR_DIGIT`, các ký tự phép toán/dấu câu, và `CHAR_UNKNOWN`) kết hợp mảng tra nhanh O(1) `CharCode charCodes[256]`.\n2. **Cấu trúc token (tr.19)**: `enum TokenType` (44 loại) và `struct Token` (`string[16]`, `lineNo`, `colNo`, `tokenType`, `value`).\n3. **Các hàm xử lý chính**:\n   - `readChar()`: đọc ký tự qua `getchar()`, tăng `colNo`; gặp `'\\n'` thì tăng `lineNo` và đặt `colNo = 0`.\n   - `readIdentKeyword()` (tr.25–26): đọc trọn dãy `CHAR_LETTER | CHAR_DIGIT` (để không nhầm `WHILE1` là từ khóa `WHILE`), lưu tối đa `MAX_IDENT_LEN = 15` ký tự (vượt quá báo `ERR_IDENTTOOLONG`), sau đó gọi `checkKeyword(token->string)` (so không phân biệt hoa/thường bằng `toupper`).\n   - `skipComment()` (tr.24): dùng vòng lặp kiểm `currentChar != EOF`; khi gặp `'*'` thì đọc tiếp nếu là `')'` mới thoát chú thích, nếu hết file chưa thấy `*)` thì báo `ERR_ENDOFCOMMENT`.\n   - `readConstChar()`: kiểm `EOF`/`'\\n'`/`'\\r'`, đọc 1 ký tự (hoặc xử lý `''''` thành ký tự `'`), rồi kiểm dấu `'` đóng.\n   - `getToken()` (tr.20–23): lặp vô hạn bỏ `skipBlank()`, gặp `(*` thì gọi `skipComment()` rồi `continue;` để tìm token thực kế tiếp.\n\nTự kiểm tra: `ch5-q19`, `ch5-q20`, `ch5-q21`, `ch5-q25`.",
    pitfalls: [
      "**Slide tr.18** ghi nhầm chú thích `CHAR_GT // '<'` (đúng phải là `'>'`); lưu ý tên hằng trong bài lab thực hành giữ chính tả `CHAR_EXCLAIMATION`.",
      "**Slide tr.21** gán sai `case lpar: state = 38;` (đúng theo ÔHĐ tr.16 và tr.23 phải là **`state = 35`**; `38` là trạng thái bên trong chú thích!). Slide tr.22–23 còn nhiều chỗ dùng nhầm `=` thay cho `==` và thiếu `break;`.",
      "**Slide tr.24** (`case 37/38` bỏ chú thích) mắc **3 lỗi logic**: (1) `while (currentChar != times)` thiếu kiểm `EOF` gây lặp vô hạn; (2) kiểm nhầm `currentChar == lpar` thay vì `rpar`; (3) nhánh `else state = 40` báo lỗi ngay khi sau `*` là ký tự thường thay vì quay lại `state = 37`.",
      "**Slide tr.25–26**: tìm kiếm nhị phân (tr.25) chỉ dùng được khi bảng từ khóa đã sắp theo từ điển (`1_Scanner` dùng tìm kiếm tuyến tính); lệnh `install_ident()` ở tr.26 chỉ là mô hình đơn giản, thực tế KPL không ghi bảng ký hiệu ở pha từ vựng (xem Bài 10 tr.16)."
    ],
    ref: "Bài 5 tr.17–26; 1_Scanner"
  }, {
    title: "K6. (C) Biểu thức chính quy và chuỗi biến đổi của bộ sinh PTTV",
    body: "**Định nghĩa hình thức của biểu thức chính quy** trên bảng chữ `Σ` (tr.33):\n- `∅` là biểu thức chính quy biểu diễn tập `∅`.\n- `ε` là biểu thức chính quy biểu diễn tập `{ε}`.\n- `∀a ∈ Σ`, `a` là biểu thức chính quy biểu diễn tập `{a}`.\n- Nếu `r, s` biểu diễn tập `R, S` thì `(r + s)` biểu diễn `R ∪ S` (hợp), `(rs)` biểu diễn `RS` (ghép nối), `(r*)` biểu diễn `R*` (bao đóng Kleene: lặp ≥ 0 lần).\n\nBiểu thức chính quy là công cụ mô tả ngôn ngữ chính quy **tương đương với ôtômat hữu hạn**.\n\n**Ví dụ và định nghĩa chính quy** (tr.34):\n- Tập xâu trên `{0, 1}` bắt đầu bằng `1`: `1(0 + 1)*`.\n- Tập xâu trên `{a, b}` chứa 3 `a` liên tiếp: `(a + b)*aaa(a + b)*`.\n- Với tập từ tố dài (như định danh KPL), cần dùng **định nghĩa chính quy** để đặt tên tắt (`letter`, `digit`, rồi `ident = letter(letter + digit)*`).\n\n**Chuỗi biến đổi bên trong bộ sinh phân tích từ vựng** (tr.6, 30):\n```\nBiểu thức chính quy ──▶ ε-ÔHK ──▶ ÔHK ──▶ ÔHĐ ──(Tối thiểu hóa)──▶ ÔHĐ tối thiểu\n```\nTừ bảng chuyển của ÔHĐ tối thiểu, bộ sinh mới sinh ra mã nguồn C của scanner.\n\nTự kiểm tra: `ch5-q04`, `ch5-q05`, `ch5-q14`, `ch5-q22`.",
    pitfalls: [
      "`∅` biểu diễn ngôn ngữ rỗng (0 xâu), còn `ε` biểu diễn ngôn ngữ `{ε}` (có đúng 1 xâu rỗng độ dài 0) — hai khái niệm hoàn toàn khác nhau.",
      "Đừng nhầm dấu `+` trong **biểu thức chính quy lý thuyết** (phép hợp `r + s`, tr.33–34) với ký hiệu `+` trong **cú pháp FLEX/POSIX** (lặp ≥ 1 lần như `[0-9]+`, nơi phép hợp viết bằng `|`).",
      "**Slide tr.31** ghi tiêu đề \"Biểu thúc chính quy mô tả tên miền\", nhưng biểu thức trong hình thực tế khớp **địa chỉ email** (`username@domain.TLD`)."
    ],
    ref: "Bài 5 tr.6, 27–34"
  }, {
    title: "K7. (C) Bộ sinh phân tích từ vựng FLEX và tệp đặc tả scanner.l",
    body: "**Bộ sinh PTTV** nhận đầu vào là đặc tả từ vựng (biểu thức chính quy) và sinh ra code C của scanner (tr.27–29): tiêu biểu là **Lex** (AT&T), **Flex** (Berkeley), và **Lexer trong ANTLR** (còn `Yacc`/`Bison` dùng để sinh bộ phân tích **cú pháp**).\n\n**Quy trình làm việc của FLEX** (tr.35–37):\n1. Tạo tệp đặc tả luật `*.l`.\n2. Chạy `flex` trên `*.l` để sinh tệp C `lex.yy.c` chứa hàm **`yylex()`**.\n3. Biên dịch `lex.yy.c` bằng trình biên dịch C (liên kết thư viện FLEX) tạo `scanner.exe`.\n4. Chạy `scanner.exe` trên tệp CT nguồn để thu dãy token.\n\n**Cấu trúc 3 phần của tệp đặc tả** `*.l` (ngăn cách bởi dòng `%%`, tr.38–39):\n```\n%{ khai báo bổ trợ (C) %}\nđịnh nghĩa chính quy (tên viết tắt)\n%%\nluật dịch:   mẫu p_i   { hành động C }\n%%\nthủ tục bổ trợ (main, hàm phụ)\n```\n\n**Nguyên tắc khớp của FLEX** (tr.43, 46):\n1. **Khớp dài nhất (longest match)**: luôn ưu tiên luật khớp được tiền tố **dài nhất** của đầu vào.\n2. **Ưu tiên thứ tự luật (tie-breaker)**: chỉ khi có nhiều luật khớp cùng độ dài dài nhất, FLEX mới chọn **luật đứng trên** (vì thế các từ khóa cố định phải đặt **trước** `{IDENT}`).\n\n**Định nghĩa regex `COMMENT` mẫu** (tr.42, 45) nhận chú thích KPL có thể chứa nhiều dấu `*` bên trong mà không ăn gộp hai chú thích liên tiếp:\n```\nCOMMENT   \\(\\*([^*]|(\\*+[^*)]))*\\*+\\)\n```\n\nTự kiểm tra: `ch5-q06`, `ch5-q15`, `ch5-q23`, `ch5-q24`, `ch5-q27`.",
    pitfalls: [
      "**Slide tr.43** chỉ nói \"flex dịch từ trên xuống\" khiến dễ hiểu nhầm luật đứng trên luôn thắng bất kể độ dài — thực tế quy tắc **khớp dài nhất** luôn được xét trước (nên `format` khớp `{IDENT}` dài 6 chứ không bị cắt thành `\"for\"` dài 3).",
      "**Slide tr.42** chú thích nhầm `[:print:]` là \"tương đương với hành động in ra\" — thực chất `[[:print:]]` là lớp ký tự POSIX chỉ các ký tự **in được**.",
      "**Slide tr.41, 44–47** trong `scanner.l` mẫu còn 4 lỗi thực tế: (1) mô tả tr.41 đảo ngược `x` (dòng) và `y` (cột) so với code tr.45–46 (`y` là dòng, `x` là cột); (2) từ khóa viết `\"PROGRAM\"` in hoa thuần nên không khớp `Program`/`Begin` của ví dụ tr.14; (3) không có luật bắt chú thích không đóng `(* abc`; (4) tr.44 ghi `output_file` tùy chọn nhưng `main` tr.47 ép `argc == 3`."
    ],
    ref: "Bài 5 tr.27–29, 35–47"
  }],

  questions: [
  /* ======================= MỨC 1 – NHỚ (6) ======================= */
  {
    id: "ch5-q01", type: "single", level: 1, tags: ["tu-vung", "scanner"],
    stem: "Nhiệm vụ chính của bộ phân tích từ vựng (scanner) là gì?",
    options: [
      { id: "a", text: "Phát hiện các từ tố (token) trong chương trình nguồn và bỏ qua các ký tự không cần thiết", why: "Đúng theo sơ đồ và nội dung trang 2." },
      { id: "b", text: "Kiểm tra tính tương thích kiểu của biểu thức và câu lệnh", why: "Đó là nhiệm vụ của pha phân tích ngữ nghĩa (Bài 10)." },
      { id: "c", text: "Xây dựng cây phân tích cú pháp từ dãy từ tố", why: "Đó là nhiệm vụ của bộ phân tích cú pháp (parser)." },
      { id: "d", text: "Sinh mã máy hoặc mã hợp ngữ cho chương trình", why: "Đó là nhiệm vụ của pha sinh mã đích (Bài 13)." }
    ],
    answer: ["a"],
    explanation: "Scanner là pha đầu tiên của trình biên dịch: biến chuỗi ký tự nguồn thành chuỗi từ tố (kết thúc bằng `eof`) và loại bỏ khoảng trắng, tab, xuống dòng, chú thích.",
    ref: "Bài 5 tr.2"
  }, {
    id: "ch5-q02", type: "multi", level: 1, partial: true, tags: ["tu-vung", "scanner"],
    stem: "Theo Bài 5, bộ phân tích từ vựng **bỏ qua** (không đưa vào chuỗi từ tố đầu ra) những thành phần nào?",
    options: [
      { id: "a", text: "Khoảng trống (dấu cách)", why: "Chỉ dùng để phân tách từ tố, bị bỏ qua." },
      { id: "b", text: "Dấu tab và ký tự xuống dòng (CR, LF)", why: "Thuộc nhóm ký tự trắng bị loại bỏ." },
      { id: "c", text: "Chú thích (`(* ... *)`)", why: "Chú thích không mang ý nghĩa cú pháp nên bị bỏ qua hoàn toàn." },
      { id: "d", text: "Dấu chấm phẩy `;`", why: "Sai: `;` là token (`SB_SEMICOLON`) cần thiết cho parser." },
      { id: "e", text: "Từ khóa `BEGIN` và phép gán `:=`", why: "Sai: từ khóa và toán tử là các token quan trọng của chương trình." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Trang 2 liệt kê 4 loại ký tự không cần thiết mà scanner bỏ qua: khoảng trống, dấu tab, ký tự xuống dòng (CR, LF) và chú thích.",
    ref: "Bài 5 tr.2"
  }, {
    id: "ch5-q03", type: "single", level: 1, tags: ["otomat-huu-han", "ohd"],
    stem: "Trong định nghĩa hình thức Ôtômat hữu hạn đơn định (ÔHĐ) `M = (Q, Σ, δ, q₀, F)`, phát biểu nào sau đây **đúng**?",
    options: [
      { id: "a", text: "`Σ` là bảng chữ hữu hạn của xâu vào, `Q` là tập hữu hạn trạng thái, `q₀ ∈ Q`, `F ⊆ Q`, và từ mỗi trạng thái có tối đa 1 cung ứng với mỗi ký hiệu `a ∈ Σ`", why: "Đúng hoàn toàn định nghĩa ở trang 10 và 12." },
      { id: "b", text: "`Q` là bảng chữ vào, `Σ` là tập trạng thái, và một trạng thái có thể có nhiều cung ra mang cùng nhãn `a`", why: "Đảo ngược `Q` với `Σ`, đồng thời vi phạm tính đơn định." },
      { id: "c", text: "ÔHĐ bắt buộc cho phép các cung dịch chuyển rỗng `ε` từ một trạng thái sang trạng thái khác", why: "Dịch chuyển `ε` thuộc mô hình `ε`-ÔHK (không đơn định), không có trong ÔHĐ." },
      { id: "d", text: "`F` luôn chỉ chứa đúng một trạng thái duy nhất và `q₀` không được phép nằm trong `F`", why: "`F ⊆ Q` có thể chứa nhiều trạng thái kết thúc và `q₀` hoàn toàn có thể thuộc `F` (vd để nhận xâu rỗng `ε`)." }
    ],
    answer: ["a"],
    explanation: "ÔHĐ `M = (Q, Σ, δ, q₀, F)` gồm tập trạng thái `Q`, bảng chữ `Σ`, hàm chuyển `δ` (mỗi `(q, a)` tối đa 1 trạng thái đích), trạng thái đầu `q₀ ∈ Q` và tập kết thúc `F ⊆ Q`.",
    ref: "Bài 5 tr.10, 12"
  }, {
    id: "ch5-q04", type: "single", level: 1, tags: ["bieu-thuc-chinh-quy"],
    stem: "Theo định nghĩa hình thức của biểu thức chính quy trên bảng chữ `Σ` (tr.33), phát biểu nào **đúng**?",
    options: [
      { id: "a", text: "`∅` biểu diễn tập `∅`, `ε` biểu diễn tập `{ε}`, `a ∈ Σ` biểu diễn tập `{a}`, và `(r + s)`, `(rs)`, `(r*)` lần lượt biểu diễn `R ∪ S`, `RS`, `R*`", why: "Đúng nguyên văn định nghĩa hình thức ở trang 33." },
      { id: "b", text: "`∅` biểu diễn tập `{ε}`, còn `ε` biểu diễn tập không chứa phần tử nào", why: "Nhầm ngược giữa ngôn ngữ rỗng `∅` và ngôn ngữ chứa một xâu rỗng `{ε}`." },
      { id: "c", text: "Biểu thức chính quy tương đương với ôtômat đẩy xuống (PDA) nên biểu diễn được mọi ngôn ngữ phi ngữ cảnh", why: "Biểu thức chính quy chỉ tương đương với **ôtômat hữu hạn** (lớp ngôn ngữ chính quy)." },
      { id: "d", text: "Ký hiệu `r*` biểu diễn tập xâu lặp `r` từ 1 lần trở lên (không chứa `ε`)", why: "`r*` là bao đóng Kleene (lặp từ **0** lần trở lên, luôn chứa `ε`)." }
    ],
    answer: ["a"],
    explanation: "Ba thành phần cơ sở (`∅`, `ε`, `a ∈ Σ`) cùng ba phép toán hợp `+`, ghép nối và bao đóng `*` xác định đúng lớp ngôn ngữ chính quy tương đương với ôtômat hữu hạn.",
    ref: "Bài 5 tr.33"
  }, {
    id: "ch5-q05", type: "order", level: 1, tags: ["bo-sinh-pttv", "bieu-thuc-chinh-quy", "ohd"],
    stem: "Sắp xếp **5 giai đoạn** trong quá trình biến đổi của bộ sinh phân tích từ vựng theo đúng thứ tự trên slide (tr.30).",
    items: [
      { id: "s1", text: "Biểu thức chính quy" },
      { id: "s2", text: "ε-ÔHK (Ôtômat hữu hạn không đơn định có dịch chuyển ε)" },
      { id: "s3", text: "ÔHK (Ôtômat hữu hạn không đơn định)" },
      { id: "s4", text: "ÔHĐ (Ôtômat hữu hạn đơn định)" },
      { id: "s5", text: "ÔHĐ tối thiểu" }
    ],
    answerOrder: ["s1", "s2", "s3", "s4", "s5"],
    explanation: "Từ đặc tả bằng biểu thức chính quy, bộ sinh biến đổi qua `ε`-ÔHK → khử `ε` thành ÔHK → đơn định hóa thành ÔHĐ → tối thiểu hóa thành ÔHĐ tối thiểu rồi mới sinh code C.",
    ref: "Bài 5 tr.30"
  }, {
    id: "ch5-q06", type: "single", level: 1, tags: ["bo-sinh-pttv", "flex"],
    stem: "Về cấu trúc tệp đặc tả LEX/FLEX (`*.l`) và các công cụ sinh trình biên dịch, phát biểu nào **đúng**?",
    options: [
      { id: "a", text: "Tệp `*.l` gồm **3 phần** ngăn cách bởi dòng `%%` (khai báo & định nghĩa chính quy; các luật dịch; thủ tục bổ trợ), và `Lex`/`Flex` sinh bộ phân tích **từ vựng**", why: "Đúng theo sơ đồ trang 28, 38–39." },
      { id: "b", text: "Tệp `*.l` gồm 2 phần ngăn cách bởi dòng `%{ ... %}`, và `Yacc`/`Bison` là công cụ sinh bộ phân tích từ vựng", why: "Sai số phần, sai dấu phân cách (`%%`), và `Yacc`/`Bison` sinh bộ phân tích **cú pháp**." },
      { id: "c", text: "Phần 1 của tệp `*.l` chứa các luật dịch `p_i {hành động}`, phần 2 chứa khai báo thư viện C", why: "Đảo vị trí phần 1 và phần 2: luật dịch luôn nằm ở **phần giữa** (giữa hai dòng `%%`)." },
      { id: "d", text: "Trong hệ sinh trình biên dịch, `Flex` nhận đầu vào là văn phạm phi ngữ cảnh BNF", why: "`Flex` nhận đặc tả từ vựng bằng **biểu thức chính quy**." }
    ],
    answer: ["a"],
    explanation: "Tệp đặc tả `*.l` có 3 phần ngăn bởi `%%`: (1) khai báo bổ trợ `%{ ... %}` + định nghĩa chính quy, (2) các luật dịch `p_i {hành động}`, (3) thủ tục bổ trợ. `Lex`/`Flex`/`ANTLR Lexer` sinh scanner; `Yacc`/`Bison` sinh parser.",
    ref: "Bài 5 tr.27–29, 38–39"
  },

  /* ======================= MỨC 2 – HIỂU (9) ======================= */
  {
    id: "ch5-q07", type: "multi", level: 2, partial: true, tags: ["tu-vung", "scanner"],
    stem: "Trang 3 cho thấy có thể dùng luật cú pháp để mô tả từ tố (như `ident = letter {letter | digit}.`). Theo trang 4, vì sao **không** xử lý các luật này ngay trong giai đoạn phân tích cú pháp?",
    options: [
      { id: "a", text: "Làm cho bộ phân tích cú pháp trở nên quá phức tạp khi phải phân biệt định danh và từ khóa", why: "Đúng: đây là lý do thứ nhất trên trang 4." },
      { id: "b", text: "Phải viết những luật phức tạp để xử lý chuỗi ký tự không cần thiết (khoảng trống, tab, chú thích…) ở khắp nơi", why: "Đúng: đây là lý do thứ hai trên trang 4." },
      { id: "c", text: "Vì văn phạm phi ngữ cảnh không đủ khả năng sinh ra ngôn ngữ của định danh hay số nguyên", why: "Sai: mọi ngôn ngữ chính quy đều là ngôn ngữ phi ngữ cảnh (tr.3 cũng vừa minh họa viết được bằng luật cú pháp)." },
      { id: "d", text: "Vì bộ phân tích cú pháp không đọc được các ký tự ASCII", why: "Không phải lý do: tách pha là quyết định thiết kế nhằm đơn giản hóa kiến trúc trình biên dịch." }
    ],
    answer: ["a", "b"],
    explanation: "Cú pháp vẫn mô tả được từ tố (mọi tập chính quy đều là phi ngữ cảnh), nhưng gộp vào parser sẽ làm văn phạm phình to vì xử lý khoảng trắng/chú thích rải khắp luật và làm phức tạp việc phân biệt định danh với từ khóa.",
    ref: "Bài 5 tr.3–4"
  }, {
    id: "ch5-q08", type: "single", level: 2, tags: ["otomat-huu-han", "ohd"],
    stem: "Khi so sánh biểu diễn **phi hình thức** và **hình thức** của ôtômat hữu hạn, cùng việc lựa chọn mô hình để cài đặt scanner KPL, phát biểu nào **đúng**?",
    options: [
      { id: "a", text: "Biểu diễn phi hình thức (sơ đồ trạng thái) trực quan cho người viết code; biểu diễn hình thức máy đọc được để tự động sinh code; và mô hình dùng để code scanner KPL là **ÔHĐ**", why: "Đúng theo trang 9 và trang 11." },
      { id: "b", text: "Biểu diễn phi hình thức dùng cho máy tính chạy tự động sinh code, còn biểu diễn hình thức chỉ dùng để minh họa trên giấy", why: "Đảo ngược mục đích hai cách biểu diễn ở trang 9." },
      { id: "c", text: "Scanner KPL được cài đặt trực tiếp bằng mô hình ÔHK có dịch chuyển `ε` để giảm số trạng thái", why: "Trang 11 nêu rõ: mô hình để code bộ phân tích từ vựng là **ÔHĐ** (đơn định)." },
      { id: "d", text: "Ngôn ngữ chứa các từ tố là ngôn ngữ cảm ngữ cảnh nên phải dùng ôtômat đẩy xuống để nhận biết", why: "Ngôn ngữ từ tố là ngôn ngữ **chính quy**, đoán nhận bởi ôtômat hữu hạn." }
    ],
    answer: ["a"],
    explanation: "Sơ đồ trạng thái trực quan giúp con người tự viết code; mô tả hình thức (bộ 5 / bảng chuyển) giúp máy tự động sinh code; và vì mỗi bước chỉ có tối đa 1 hướng đi nên **ÔHĐ** được dùng để code scanner.",
    ref: "Bài 5 tr.9–11"
  }, {
    id: "ch5-q09", type: "single", level: 2, tags: ["otomat-huu-han", "ohd"],
    stem: "Xét ÔHĐ cửa một chiều ở trang 8 bắt đầu tại trạng thái `CLOSED`:\n- Từ `CLOSED`: gặp `FRONT` sang `OPEN`; gặp `REAR`, `BOTH`, `NEITHER` giữ `CLOSED`.\n- Từ `OPEN`: gặp `NEITHER` về `CLOSED`; gặp `FRONT`, `REAR`, `BOTH` giữ `OPEN`.\n\nNếu nhận lần lượt dãy tín hiệu `REAR → BOTH → FRONT → REAR → NEITHER`, chuỗi trạng thái sau mỗi tín hiệu (tính từ `CLOSED` ban đầu) là gì?",
    images: ["ch05-cua"],
    options: [
      { id: "a", text: "`CLOSED → CLOSED → CLOSED → OPEN → OPEN → CLOSED`", why: "Đúng: `REAR` và `BOTH` không mở cửa; `FRONT` mở; khi đang `OPEN` gặp `REAR` vẫn giữ `OPEN` để không kẹp người đang đi qua; chỉ `NEITHER` mới đóng." },
      { id: "b", text: "`CLOSED → OPEN → OPEN → OPEN → CLOSED → CLOSED`", why: "Sai: khi đang đóng mà có người ở vùng sau (`REAR`), cửa tuyệt đối không mở vì sẽ đập vào họ." },
      { id: "c", text: "`CLOSED → CLOSED → CLOSED → OPEN → CLOSED → CLOSED`", why: "Sai ở bước `OPEN` gặp `REAR`: nếu đóng ngay khi người vừa bước qua vùng sau sẽ làm kẹp cửa." },
      { id: "d", text: "`CLOSED → CLOSED → OPEN → OPEN → OPEN → CLOSED`", why: "Sai ở bước `BOTH` khi đang `CLOSED`: có người ở vùng sau nên cửa không được mở." }
    ],
    answer: ["a"],
    explanation: "Lần vết từng bước: `CLOSED --REAR--> CLOSED --BOTH--> CLOSED --FRONT--> OPEN --REAR--> OPEN --NEITHER--> CLOSED`. Quy tắc bảo vệ người ở vùng sau: không mở khi đang `CLOSED`, không đóng sập khi đang `OPEN`.",
    ref: "Bài 5 tr.7–8"
  }, {
    id: "ch5-q10", type: "single", level: 2, tags: ["otomat-huu-han", "ohd"],
    stem: "Cho ÔHĐ ở trang 13 đoán nhận tập xâu trên `{a, b}` chứa 3 ký hiệu `a` liên tiếp (`Q = {q₀, q₁, q₂, q₃}`, `F = {q₃}`, mỗi `qᵢ` đếm số chữ `a` liên tiếp vừa gặp và `q₃` là trạng thái đã đạt đủ `aaa`). Khi đang ở **`q₂`** gặp `b`, và khi đang ở **`q₃`** gặp `b`, ÔHĐ lần lượt chuyển sang trạng thái nào?",
    answerImages: ["ch05-aaa"],
    options: [
      { id: "a", text: "Từ `q₂` gặp `b` về `q₀`; từ `q₃` gặp `b` giữ nguyên `q₃`", why: "Đúng theo bảng chuyển `δ` trang 13: gặp `b` ở `q₂` làm đứt chuỗi 2 chữ `a` nên phải đếm lại từ `q₀`; còn ở `q₃` đã chứa đủ `aaa` rồi nên bất kể `a` hay `b` vẫn giữ `q₃`." },
      { id: "b", text: "Từ `q₂` gặp `b` về `q₀`; từ `q₃` gặp `b` cũng quay về `q₀`", why: "Sai ở `q₃`: xâu chỉ cần **chứa** 3 `a` liên tiếp chứ không phải kết thúc bằng 3 `a`, nên `q₃` là trạng thái hút." },
      { id: "c", text: "Từ `q₂` gặp `b` lùi về `q₁`; từ `q₃` gặp `b` giữ nguyên `q₃`", why: "Sai ở `q₂`: gặp `b` khiến chuỗi hậu tố toàn `a` chỉ còn độ dài 0 (`q₀`), không còn chữ `a` nào sát cuối." },
      { id: "d", text: "Từ `q₂` gặp `b` giữ nguyên `q₂`; từ `q₃` gặp `b` giữ nguyên `q₃`", why: "Nếu giữ `q₂` khi gặp `b` thì xâu `aabaa` bị nhận nhầm là có 3 `a` liên tiếp." }
    ],
    answer: ["a"],
    explanation: "Bảng `δ` trang 13: `δ(q₀, b)=q₀`, `δ(q₁, b)=q₀`, `δ(q₂, b)=q₀`, nhưng `δ(q₃, a)=q₃` và `δ(q₃, b)=q₃`. Một khi đã thấy `aaa`, phần đuôi phía sau không làm mất điều kiện.",
    ref: "Bài 5 tr.13"
  }, {
    id: "ch5-q11", type: "single", level: 2, tags: ["luat-tu-vung-kpl", "scanner"],
    stem: "Theo trang 15 và 25, vì sao khi nhận diện định danh và từ khóa trong KPL, scanner phải đọc **trọn** cả dãy chữ cái và chữ số rồi mới tra bảng từ khóa?",
    options: [
      { id: "a", text: "Vì từ khóa và định danh có cùng dạng bắt đầu bằng chữ cái theo sau bởi chữ cái/chữ số; chỉ sau khi đọc hết dãy mới biết `WHILE` là từ khóa còn `WHILE1` là định danh", why: "Đúng: đọc trọn từ vị trước khi phân loại bằng `checkKeyword`." },
      { id: "b", text: "Vì trong KPL định danh không phân biệt chữ hoa/thường còn từ khóa thì phân biệt chữ hoa/thường", why: "Ngược hoàn toàn với luật trang 15: định danh phân biệt hoa/thường, từ khóa **không** phân biệt hoa/thường." },
      { id: "c", text: "Vì bảng từ khóa chỉ tra được sau khi đã đọc hết toàn bộ tệp nguồn", why: "Sai: scanner tra bảng từ khóa ngay sau khi đọc xong **từng** từ vị chữ–số." },
      { id: "d", text: "Vì thuật toán tìm kiếm nhị phân bắt buộc chỉ dùng cho các dãy dài từ 15 ký tự trở lên", why: "Tìm kiếm nhị phân (được gợi ý ở tr.25) không phụ thuộc độ dài 15 ký tự, chỉ yêu cầu bảng từ khóa được sắp thứ tự trước." }
    ],
    answer: ["a"],
    explanation: "Cả từ khóa và định danh đều khớp mẫu `letter(letter | digit)*`. Scanner phải đọc hết dãy chữ–số đến khi gặp ký tự không thuộc chữ–số (trạng thái màu vàng) rồi mới tra bảng từ khóa (nếu không trùng mới là `TK_IDENT`).",
    ref: "Bài 5 tr.15, 25"
  }, {
    id: "ch5-q12", type: "table", level: 2, mode: "text", tags: ["token-kpl"],
    stem: "Điền **loại token** chuẩn trong KPL (theo danh sách `TokenType` ở trang 19, viết đầy đủ tên hằng như `KW_...`, `TK_...`, `SB_...`) cho từng từ tố sau.",
    lookup: ["ch05-token"],
    corner: "Từ tố",
    cols: ["Loại token"],
    rows: ["Begin", "x1", ":=", "(.", "!=", "'A'"],
    answer: {
      "0|0": "KW_BEGIN",
      "1|0": "TK_IDENT",
      "2|0": "SB_ASSIGN",
      "3|0": "SB_LSEL",
      "4|0": "SB_NEQ",
      "5|0": "TK_CHAR"
    },
    explanation: "`Begin` là từ khóa (không phân biệt hoa/thường) → `KW_BEGIN`; `x1` là định danh → `TK_IDENT`; `:=` là phép gán → `SB_ASSIGN`; `(.` là dấu mở chỉ số mảng → `SB_LSEL`; `!=` là so sánh khác → `SB_NEQ`; `'A'` là hằng ký tự → `TK_CHAR`.",
    ref: "Bài 5 tr.5, 14–15, 19"
  }, {
    id: "ch5-q13", type: "single", level: 2, tags: ["trang-thai-vang", "ohd"],
    stem: "Trên ÔHĐ scanner KPL (tr.16) và đoạn mã giả ở trang 22:\n```\ncase 13:\n  readChar();\n  if (currentChar == EQ) state = 14; else state = 15;\ncase 14:\n  readChar(); return SB_LE;\ncase 15:\n  return SB_LT;\n```\nVì sao ở `case 14` (`SB_LE`, không tô vàng) phải gọi `readChar()` trước khi `return`, còn ở `case 15` (`SB_LT`, **trạng thái màu vàng**) lại **không** gọi `readChar()`?",
    images: ["ch05-scanner"],
    options: [
      { id: "a", text: "Vì khi đến trạng thái màu vàng `15`, ký tự hiện hành `currentChar` đã đọc lố sang ký tự đầu của từ tố tiếp theo rồi; còn ở `14`, `currentChar` vẫn đang là dấu `=` của `<=`", why: "Đúng nguyên văn quy tắc trang 16 và cài đặt trang 22." },
      { id: "b", text: "Vì toán tử `<` dài 2 ký tự nên cần đọc thêm, còn `<=` dài 1 ký tự", why: "Ngược: `<=` dài 2 ký tự (`<` rồi `=`), `<` dài 1 ký tự." },
      { id: "c", text: "Vì các trạng thái màu vàng chỉ xuất hiện khi gặp lỗi từ vựng và tự động bỏ qua ký tự tiếp theo", why: "Các trạng thái lỗi được tô **màu đỏ**, không phải màu vàng." },
      { id: "d", text: "Vì hàm `getToken()` sau khi nhận `SB_LT` sẽ tự gọi `readChar()` ở đầu vòng lặp tiếp theo", why: "`getToken()` không gọi `readChar()` ở đầu hàm; nó tin rằng `currentChar` luôn đã trỏ tới ký tự đầu của token kế tiếp." }
    ],
    answer: ["a"],
    explanation: "Quy tắc trạng thái màu vàng (tr.16): muốn nhận biết `<` (một ký tự) mà không phải `<=`, scanner buộc phải đọc trước ký tự sau `<`. Khi ký tự đó không phải `=` (`other`), nó thuộc về token kế tiếp rồi nên tuyệt đối không gọi thêm `readChar()`.",
    ref: "Bài 5 tr.16, 22"
  }, {
    id: "ch5-q14", type: "single", level: 2, tags: ["bieu-thuc-chinh-quy"],
    stem: "Xét các ví dụ biểu thức chính quy ở trang 34: `(1((0+1)*))` và `((((((a+b)*)a)a)a)((a+b)*))`. Nhận xét nào sau đây **đúng**?",
    options: [
      { id: "a", text: "Biểu thức thứ nhất mô tả mọi xâu nhị phân bắt đầu bằng `1`, biểu thức thứ hai mô tả mọi xâu trên `{a, b}` chứa `aaa`; với tập từ tố nhiều trường hợp như định danh KPL cần dùng **định nghĩa chính quy** để đặt tên trung gian", why: "Đúng theo trang 34." },
      { id: "b", text: "Biểu thức thứ hai chỉ khớp các xâu có **đúng** 3 ký tự `a` trên `{a, b}`", why: "Hai phần `(a+b)*` ở hai đầu có thể chứa thêm nhiều chữ `a` nữa (vd `aaaa`, `abaaab`)." },
      { id: "c", text: "Biểu thức thứ nhất không khớp được xâu `1` có độ dài 1", why: "Vì `(0+1)*` chứa `ε` (lặp 0 lần), nên `1 · ε = 1` hoàn toàn được khớp." },
      { id: "d", text: "Định nghĩa chính quy mở rộng sức mạnh biểu diễn vượt quá ngôn ngữ chính quy sang lớp phi ngữ cảnh", why: "Định nghĩa chính quy không đệ quy (chỉ là đặt tên viết tắt cho các tập hữu hạn trước) nên vẫn hoàn toàn tương đương ngôn ngữ chính quy." }
    ],
    answer: ["a"],
    explanation: "`1(0+1)*` khớp mọi xâu bắt đầu bằng `1` (kể cả `1`); `(a+b)*aaa(a+b)*` khớp mọi xâu chứa ít nhất một cụm `aaa`. Định nghĩa chính quy giúp viết gọn biểu thức lớn như `letter`, `digit`.",
    ref: "Bài 5 tr.33–34"
  }, {
    id: "ch5-q15", type: "order", level: 2, tags: ["flex", "bo-sinh-pttv"],
    stem: "Sắp xếp **4 bước** quy trình sinh và thực thi bộ phân tích từ vựng bằng công cụ FLEX (tr.35–37).",
    items: [
      { id: "f1", text: "Tạo tệp đặc tả từ vựng (*.l)" },
      { id: "f2", text: "Chạy FLEX với tệp luật để sinh mã nguồn C (lex.yy.c chứa hàm yylex())" },
      { id: "f3", text: "Chạy trình biên dịch C (kết nối thư viện FLEX) để tạo tệp thực thi scanner.exe" },
      { id: "f4", text: "Chạy scanner.exe trên tệp chương trình nguồn để thu dãy từ tố" }
    ],
    answerOrder: ["f1", "f2", "f3", "f4"],
    explanation: "FLEX không chạy trực tiếp trên CT nguồn: ta viết `*.l` → FLEX sinh `lex.yy.c` (`yylex()`) → C compiler dịch ra `scanner.exe` → chạy `scanner.exe` đọc CT nguồn để xuất tokens.",
    ref: "Bài 5 tr.35–37"
  },

  /* ======================= MỨC 3 – VẬN DỤNG (9) ======================= */
  {
    id: "ch5-q16", type: "table", level: 3, mode: "text", tags: ["otomat-huu-han", "ohd"],
    stem: "Cho ÔHĐ `M = ({q0, q1, q2}, {0, 1}, δ, q0, {q2})` đoán nhận tất cả các xâu nhị phân **kết thúc bằng `01`** (trong đó `q0` là trạng thái đầu / chưa có hậu tố `0`, `q1` là trạng thái ký tự cuối vừa đọc là `0`, `q2` là trạng thái kết thúc vừa đọc `01`). Điền bảng hàm chuyển `δ(q, a)` bằng các mã `q0`, `q1`, `q2`.",
    corner: "δ(q, a)",
    cols: ["0", "1"],
    rows: ["q0", "q1", "q2"],
    answer: {
      "0|0": "q1", "0|1": "q0",
      "1|0": "q1", "1|1": "q2",
      "2|0": "q1", "2|1": "q0"
    },
    explanation: "- Tại `q0`: gặp `0` sang `q1` (có đuôi `0`), gặp `1` giữ `q0`.\n- Tại `q1` (đuôi `0`): gặp `1` sang `q2` (đủ `01`); gặp `0` vẫn **giữ `q1`** (vì ký tự cuối vẫn là `0`, vd `001`!).\n- Tại `q2` (đuôi `01`): gặp `0` sang **`q1`** (lại bắt đầu đuôi `0` mới cho `0101`), gặp `1` về `q0` (đuôi `1`, không còn `0`).",
    ref: "Bài 5 tr.12–13"
  }, {
    id: "ch5-q17", type: "table", level: 3, mode: "text", tags: ["token-kpl", "luat-tu-vung-kpl", "trang-thai-vang"],
    stem: "Scanner KPL quét đoạn mã nguồn 2 dòng sau (đánh số dòng và cột bắt đầu từ `1`, giữ nguyên khoảng trắng đầu/giữa):\n```\na(.1.) := (* ok *) -5;\nIF a != 0 THEN\n```\nĐiền vị trí `dòng-cột` (ví dụ `1-1`) và tên hằng `Loại token` chuẩn (ví dụ `TK_IDENT`, `KW_IF`, `SB_...`, `TK_NUMBER`) cho **5 từ tố** sau đây.",
    corner: "Từ tố",
    cols: ["Vị trí (dòng-cột)", "Loại token"],
    rows: ["(.", ":=", "-", "5", "!="],
    answer: {
      "0|0": "1-2", "0|1": "SB_LSEL",
      "1|0": "1-8", "1|1": "SB_ASSIGN",
      "2|0": "1-20", "2|1": "SB_MINUS",
      "3|0": "1-21", "3|1": "TK_NUMBER",
      "4|0": "2-6", "4|1": "SB_NEQ"
    },
    explanation: "- Dòng 1: `a` (cột 1), `(.` (`1-2:SB_LSEL`), `1` (cột 4), `.)` (cột 5), `:=` (`1-8:SB_ASSIGN`), chú thích `(* ok *)` chiếm cột 11–18 và bị bỏ qua (nhưng `colNo` vẫn tăng), `-` là toán tử trừ (`1-20:SB_MINUS`, vì KPL không có hằng số âm), `5` (`1-21:TK_NUMBER`), `;` (cột 22).\n- Dòng 2: `IF` (cột 1), `a` (cột 4), `!=` (`2-6:SB_NEQ`), `0` (cột 9), `THEN` (cột 11).",
    ref: "Bài 5 tr.5, 14–16; 1_Scanner"
  }, {
    id: "ch5-q18", type: "multi", level: 3, partial: true, tags: ["luat-tu-vung-kpl", "scanner"],
    stem: "Theo 7 luật từ vựng KPL (tr.15), chọn **tất cả** các đoạn đầu vào dưới đây bị scanner KPL báo **lỗi từ vựng**. **Không cần mở code:** 7 luật này là đủ để trả lời.",
    lookup: ["ch05-luat"],
    options: [
      { id: "a", text: "`count_1`", why: "Báo `ERR_INVALIDSYMBOL` tại ký tự `_`: KPL chỉ cho phép chữ cái và chữ số trong định danh (`_` là `CHAR_UNKNOWN`)." },
      { id: "b", text: "`abcdefghijklmno` (15 ký tự)", why: "Hợp lệ (`TK_IDENT`): độ dài đúng bằng `MAX_IDENT_LEN = 15`, luật cho phép *không vượt quá 15*." },
      { id: "c", text: "`abcdefghijklmnop` (16 ký tự)", why: "Báo `ERR_IDENTTOOLONG`: độ dài 16 vượt quá giới hạn 15 ký tự." },
      { id: "d", text: "`'ab'`", why: "Báo `ERR_INVALIDCHARCONSTANT`: KPL chỉ cho phép hằng **1 ký tự**, không có hằng xâu." },
      { id: "e", text: "`Program1`", why: "Hợp lệ (`TK_IDENT(Program1)`): không trùng từ khóa `PROGRAM`, dài 8 ký tự." },
      { id: "f", text: "`!x`", why: "Báo `ERR_INVALIDSYMBOL` tại `!`: ký tự `!` chỉ hợp lệ khi đi kèm `=` thành `!=`." }
    ],
    answer: ["a", "c", "d", "f"],
    explanation: "4 mẫu sai: `count_1` (dấu `_` không hợp lệ), `abcdefghijklmnop` (16 > 15 ký tự), `'ab'` (2 ký tự trong nháy đơn), `!x` (`!` đứng lẻ không có `=`). Còn `abcdefghijklmno` (15 ký tự) và `Program1` đều là `TK_IDENT` hợp lệ.",
    ref: "Bài 5 tr.15–16, 18; 1_Scanner"
  }, {
    id: "ch5-q19", type: "cloze", level: 3, tags: ["code-scanner", "luat-tu-vung-kpl"],
    stem: "Hoàn thành hàm đọc định danh / từ khóa `readIdentKeyword()` trích từ bài thực hành `1_Scanner` (`scanner_bfb303_100pts.c`). Biết `MAX_IDENT_LEN` bằng 15 và mảng `token->string` có `MAX_IDENT_LEN + 1` ô.",
    code: `Token *readIdentKeyword(void) {
  Token *token = makeToken(TK_IDENT, lineNo, colNo);
  int len = 0, tooLong = 0;

  while (currentChar != EOF &&
         (charCodes[(unsigned char)currentChar] == {{b1}} ||
          charCodes[(unsigned char)currentChar] == CHAR_DIGIT)) {
    if ({{b2}}) token->string[len++] = (char)currentChar;
    else tooLong = 1;
    {{b3}};
  }
  token->string[len] = '\\0';

  if (tooLong) {
    scannerError(ERR_IDENTTOOLONG, token->lineNo, token->colNo);
    return token;
  }
  TokenType type = {{b4}}(token->string);
  if (type != TK_NONE) token->tokenType = type;
  return token;
}`,
    blanks: [
      { id: "b1", choices: ["CHAR_LETTER", "CHAR_SPACE", "CHAR_UNKNOWN"], answer: "CHAR_LETTER" },
      { id: "b2", choices: ["len < MAX_IDENT_LEN", "len <= MAX_IDENT_LEN", "len < 16"], answer: "len < MAX_IDENT_LEN" },
      { id: "b3", choices: ["readChar()", "skipBlank()", "makeToken(TK_IDENT, lineNo, colNo)"], answer: "readChar()" },
      { id: "b4", choices: ["checkKeyword", "keywordEq", "makeToken"], answer: "checkKeyword" }
    ],
    explanation: "- Định danh gồm chữ cái (`CHAR_LETTER`) và chữ số (`CHAR_DIGIT`).\n- Mảng `token->string` có cỡ `MAX_IDENT_LEN + 1 = 16` nên chỉ ghi tối đa khi `len < MAX_IDENT_LEN` (15 ký tự) để chừa chỗ cho `'\\0'`; `len <= MAX_IDENT_LEN` sẽ ghi lố sang `len = 15` và chấp nhận định danh 16 ký tự!\n- Mỗi vòng lặp phải gọi `readChar()`, nếu không sẽ lặp vô hạn (và vẫn đọc hết phần dư quá 15 ký tự trước khi báo lỗi).\n- Tra từ khóa bằng `checkKeyword(token->string)` (nhận 1 chuỗi); `keywordEq` nhận 2 tham số.",
    ref: "Bài 5 tr.15, 25; 1_Scanner dòng 236–267"
  }, {
    id: "ch5-q20", type: "cloze", level: 3, tags: ["code-scanner", "ohd"],
    stem: "Hoàn thành hàm bỏ qua chú thích `skipComment()` (được gọi khi `currentChar` đang là dấu `*` trong cặp `(*`) trích từ `1_Scanner`.",
    code: `void skipComment(void) {
  readChar();

  while ({{b1}}) {
    if (currentChar == '*') {
      readChar();
      if ({{b2}}) {
        readChar();
        return;
      }
    } else {
      readChar();
    }
  }
  scannerError({{b3}}, lineNo, colNo);
}`,
    blanks: [
      { id: "b1", choices: ["currentChar != EOF", "currentChar != '*'", "currentChar != '\\n'"], answer: "currentChar != EOF" },
      { id: "b2", choices: ["currentChar == ')'", "currentChar == '('", "currentChar == '*'"], answer: "currentChar == ')'" },
      { id: "b3", choices: ["ERR_ENDOFCOMMENT", "ERR_INVALIDSYMBOL", "ERR_INVALIDCHARCONSTANT"], answer: "ERR_ENDOFCOMMENT" }
    ],
    explanation: "- Vòng lặp phải chạy với điều kiện `currentChar != EOF` để dừng ngay nếu hết tệp (nếu viết `currentChar != '*'` như mã giả tr.24 sẽ lặp vô hạn khi gặp chú thích không đóng).\n- Khi đã gặp `*`, đọc ký tự tiếp: nếu là `')'` thì gọi `readChar()` (để đưa `currentChar` ra khỏi dấu `)`) rồi `return`; ngược lại không đọc thêm ở nhánh này để vòng lặp kiểm lại ký tự hiện tại (nhờ đó xử lý đúng chú thích nhiều dấu sao trước ngoặc đóng).\n```\n(**)   (***)\n```\n- Thoát vòng lặp tức là gặp `EOF` chưa đóng → báo `ERR_ENDOFCOMMENT`.",
    ref: "Bài 5 tr.16, 24; 1_Scanner dòng 217–234"
  }, {
    id: "ch5-q21", type: "cloze", level: 3, tags: ["code-scanner", "trang-thai-vang"],
    stem: "Hoàn thành 3 nhánh xử lý `:`, `!` và `(` trong hàm `getToken()` trích từ `1_Scanner` (biết `ch = currentChar;` và đã gọi `readChar()` ngay trước `switch (ch)`).",
    code: `    case ':':
      token->tokenType = SB_COLON;
      if (currentChar == '=') {
        token->tokenType = SB_ASSIGN;
        readChar();
      }
      break;
    case '!':
      if (currentChar == '=') {
        token->tokenType = SB_NEQ;
        readChar();
      } else {
        scannerError({{b1}}, token->lineNo, token->colNo);
      }
      break;
    case '(':
      if (currentChar == '*') {
        free(token);
        skipComment();
        {{b2}};
      }
      token->tokenType = SB_LPAR;
      if (currentChar == '.') {
        token->tokenType = SB_LSEL;
        {{b3}};
      }
      break;`,
    blanks: [
      { id: "b1", choices: ["ERR_INVALIDSYMBOL", "ERR_INVALIDCHARCONSTANT", "ERR_ENDOFCOMMENT"], answer: "ERR_INVALIDSYMBOL" },
      { id: "b2", choices: ["continue", "break", "return token"], answer: "continue" },
      { id: "b3", choices: ["readChar()", "skipBlank()", "free(token)"], answer: "readChar()" }
    ],
    explanation: "- Gặp `!` mà ký tự sau không phải `=` thì báo `ERR_INVALIDSYMBOL` (trạng thái 22 trên ÔHĐ tr.16).\n- Gặp `(*` thì bỏ qua chú thích bằng `skipComment()`, sau đó dùng **`continue;`** để quay lại đầu vòng lặp `for (;;)` trong `getToken()` lấy token thật tiếp theo (nếu dùng `break;` sẽ trả về `token` đã bị `free` mang `TK_NONE`!).\n- Nếu `(` đi với `.` thành `(.` (`SB_LSEL`, không màu vàng) thì phải tiêu thụ dấu `.` bằng `readChar()`; còn chỉ có `(` đơn lẻ thì đã ở trạng thái màu vàng `41`, không gọi thêm `readChar()`.",
    ref: "Bài 5 tr.16, 21–23; 1_Scanner dòng 391–441"
  }, {
    id: "ch5-q22", type: "single", level: 3, tags: ["bieu-thuc-chinh-quy"],
    stem: "Biểu thức chính quy nào sau đây mô tả đúng tập hợp tất cả các xâu trên bảng chữ `Σ = {a, b}` chứa **đúng hai** ký hiệu `a`?",
    options: [
      { id: "a", text: "`b*ab*ab*`", why: "Đúng: có thể chèn số lượng `b` tùy ý (kể cả 0) trước `a` thứ nhất, giữa hai chữ `a`, và sau `a` thứ hai; tổng số `a` luôn bằng đúng 2." },
      { id: "b", text: "`(a + b)*a(a + b)*a(a + b)*`", why: "Sai: mô tả tập xâu có **ít nhất** 2 chữ `a` (chẳng hạn cũng khớp xâu `aaa` gồm 3 chữ `a`)." },
      { id: "c", text: "`b*aab*`", why: "Sai: bắt buộc hai chữ `a` phải đứng cạnh nhau nên bỏ sót các xâu hợp lệ như `aba` hay `babab`." },
      { id: "d", text: "`(b*a)*`", why: "Sai: cho phép số lượng chữ `a` bất kỳ (0, 1, 2, 3...) và không khớp được xâu kết thúc bằng `b` như `aab`." }
    ],
    answer: ["a"],
    explanation: "Mỗi `b*` khớp `0` hoặc nhiều chữ `b`, ở giữa có đúng 2 chữ `a` cố định ⇒ mọi xâu thuộc `b*ab*ab*` có chính xác 2 chữ `a` ở vị trí bất kỳ.",
    ref: "Bài 5 tr.33–34"
  }, {
    id: "ch5-q23", type: "single", level: 3, tags: ["flex", "bo-sinh-pttv"],
    stem: "Trong phần luật dịch của tệp FLEX có 4 luật theo đúng thứ tự sau (từ trên xuống):\n```\n\"for\"       { return KW_FOR; }\n[a-z]+      { return TK_IDENT; }\n\":=\"        { return SB_ASSIGN; }\n\":\"         { return SB_COLON; }\n```\nKhi chạy `yylex()` liên tiếp trên đầu vào **`format:=:for`**, dãy token trả về là gì?",
    options: [
      { id: "a", text: "`TK_IDENT(format)`, `SB_ASSIGN`, `SB_COLON`, `KW_FOR`", why: "Đúng: `format` dài 6 thắng `\"for\"` dài 3 (khớp dài nhất); `:=` dài 2 thắng `:` dài 1; `for` cuối cùng khớp cả `\"for\"` và `[a-z]+` cùng độ dài 3 nên luật đứng trên `\"for\"` thắng." },
      { id: "b", text: "`KW_FOR`, `TK_IDENT(mat)`, `SB_ASSIGN`, `SB_COLON`, `KW_FOR`", why: "Hiểu nhầm câu tr.43: thứ tự dòng chỉ dùng khi hòa độ dài; `format` dài 6 luôn thắng `\"for\"` dài 3." },
      { id: "c", text: "`TK_IDENT(format)`, `SB_COLON`, `SB_EQ`, `SB_COLON`, `KW_FOR`", why: "Sai ở `:=`: `\":=\"` khớp độ dài 2 dài hơn `\":\"` độ dài 1." },
      { id: "d", text: "`TK_IDENT(format)`, `SB_ASSIGN`, `SB_COLON`, `TK_IDENT(for)`", why: "Sai ở `for` cuối: cả hai luật khớp cùng độ dài 3 thì luật đặt **trước** (`\"for\"`) được chọn." }
    ],
    answer: ["a"],
    explanation: "FLEX luôn áp dụng 2 quy tắc theo thứ tự: (1) **khớp dài nhất** (longest match) → `format` (6) > `for` (3), `:=` (2) > `:` (1); (2) **ưu tiên luật đứng trên** khi bằng độ dài → `for` (3) chọn `KW_FOR`.",
    ref: "Bài 5 tr.39, 43, 46"
  }, {
    id: "ch5-q24", type: "table", level: 3, mode: "text", tags: ["bieu-thuc-chinh-quy", "flex"],
    stem: "Trang 42 và 45 định nghĩa biểu thức chính quy FLEX cho chú thích KPL là:\n```\nCOMMENT   \\(\\*([^*]|(\\*+[^*)]))*\\*+\\)\n```\nKiểm tra xem `COMMENT` có khớp **trọn vẹn cả xâu** (trong 1 lần khớp duy nhất từ đầu tới cuối) với từng mẫu sau hay không. Điền mã `KHOP` hoặc `KHONG`.",
    corner: "Mẫu đầu vào",
    cols: ["Kết quả"],
    rows: ["(* abc *)", "(***)", "(* a * b ** c *)", "(* a *) b (* c *)", "(* a *"],
    answer: {
      "0|0": "KHOP",
      "1|0": "KHOP",
      "2|0": "KHOP",
      "3|0": "KHONG",
      "4|0": "KHONG"
    },
    explanation: "- `(* abc *)`: `a`, `b`, `c` thuộc `[^*]`, kết thúc `*)` khớp `\\*+\\)` → `KHOP`.\n- `(***)`: `\\(\\*` ăn `(*`, phần giữa lặp 0 lần, `\\*+\\)` ăn `**)` → `KHOP`.\n- `(* a * b ** c *)`: `* b` và `** c` khớp `\\*+[^*)]` (chú ý sau dấu `*` không phải `*` hay `)`) → `KHOP`.\n- `(* a *) b (* c *)`: gặp `)` ngay sau `*` ở giữa làm `\\*+[^*)]` dừng lại, chỉ khớp hết chú thích thứ nhất chứ **không ăn gộp** sang chú thích thứ hai → `KHONG`.\n- `(* a *`: thiếu `)` ở cuối → `KHONG`.",
    ref: "Bài 5 tr.42, 45"
  },

  /* ======================= MỨC 4 – VẬN DỤNG CAO (4) ======================= */
  {
    id: "ch5-q25", type: "scenario", level: 4, tags: ["code-scanner", "ohd"],
    stem: "Xét đoạn mã giả bỏ qua chú thích `case 37` và `case 38` trên **slide trang 24** (dưới đây) và đối chiếu với `skipComment()` của `1_Scanner`:\n```c\ncase 37:\n  readChar();\n  while (currentChar != times) { state = 37; readChar(); }\n  state = 38;\ncase 38:\n  readChar();\n  while (currentChar == times) { state = 38; currentChar = readChar(); }\n  If (currentChar == lpar) state = 39; else state = 40;\n```",
    images: ["ch05-scanner"],
    parts: [{
      type: "multi",
      stem: "Chọn **tất cả** các lỗi logic có trong đoạn mã giả trang 24 ở trên (so với sơ đồ ÔHĐ trang 16/24).",
      options: [
        { id: "a", text: "Vòng lặp ở `case 37` chỉ kiểm `currentChar != times` mà quên kiểm `currentChar != EOF` → lặp vô hạn nếu gặp chú thích không đóng", why: "Đúng: thiếu cạnh chuyển sang trạng thái lỗi `40` khi gặp `EOF`." },
        { id: "b", text: "Dòng cuối kiểm tra `currentChar == lpar` (`(`) thay vì `rpar` (`)`)", why: "Đúng: dấu đóng chú thích là `*)`, không phải `*(`." },
        { id: "c", text: "Nhánh `else state = 40` báo lỗi ngay khi sau `*` là ký tự thường (chưa gặp `EOF`), trái với mũi tên từ `38` quay lại `37` trên sơ đồ", why: "Đúng: chỉ gặp `EOF` mới sang `40`, gặp ký tự khác `)` và `*` phải quay về `37`." },
        { id: "d", text: "Vòng lặp `while (currentChar == times)` ở `case 38` sai vì không cho phép nhiều dấu `*` liên tiếp trước `)`", why: "Sai: `while (currentChar == times)` dùng để nuốt nhiều `*` liên tiếp (như `(***)`) là hợp lý về ý tưởng." }
      ],
      answer: ["a", "b", "c"],
      explanation: "Trang 24 chứa trọn 3 lỗi logic: thiếu kiểm `EOF` ở `case 37`, nhầm `lpar` với `rpar`, và nhầm `else state = 40` thay vì quay lại `37` (chỉ khi `EOF` mới sang `40`)."
    }, {
      type: "single",
      stem: "Giả sử chỉ sửa `lpar` thành `rpar` ở đoạn mã giả trên mà **quên** sửa nhánh `else state = 40` (vẫn kiểm đúng `EOF` ở `case 37`). Khi quét chú thích hợp lệ `(* a * b *)`, scanner sẽ làm gì?",
      options: [
        { id: "a", text: "Báo lỗi oan `ERR_ENDOFCOMMENT` ngay tại khoảng trắng sau dấu `*` đầu tiên bên trong chú thích", why: "Đúng: đang ở `37` gặp `*` sang `38`, đọc tiếp ra dấu cách (`!= '*'` và `!= ')'`), rơi vào `else state = 40`." },
        { id: "b", text: "Bỏ qua bình thường toàn bộ chú thích vì vòng lặp `case 37` chạy lại", why: "Không quay lại `37` được vì nhánh `else` đã đẩy thẳng sang `40` (lỗi)." },
        { id: "c", text: "Chạy lặp vô hạn không dừng", why: "Đề giả sử đã kiểm `EOF` nên không lặp vô hạn tại `case 37`." },
        { id: "d", text: "Nhận nhầm `b` thành `TK_IDENT(b)` bên ngoài chú thích", why: "Trạng thái `40` báo lỗi chứ không thoát về `0`." }
      ],
      answer: ["a"],
      explanation: "Dấu `*` ở giữa `(* a * b *)` chỉ là nội dung chú thích, không phải kết thúc. Phải quay lại `state = 37` nếu sau `*` là ký tự thường (chỉ sang `40` khi là `EOF`)."
    }, {
      type: "single",
      stem: "Trong hàm `skipComment()` của `1_Scanner`, nếu một lập trình viên thêm nhầm dòng `else readChar();` vào bên trong nhánh `if (currentChar == '*')` (tức `if (currentChar == ')') { readChar(); return; } else readChar();`), xâu chú thích **hợp lệ** nào sau đây sẽ bị hỏng?",
      options: [
        { id: "a", text: "Mọi chú thích kết thúc bằng hai dấu `*` trước `)` như `(* a **)`", why: "Đúng: gặp `*` đầu đọc sang `*` thứ hai (`!= ')'`), nhánh `else readChar()` lại nuốt luôn `*` thứ hai sang `)`! Vòng lặp sau thấy `)` (không phải `*`) nên bỏ qua mất dấu đóng chú thích và chạy tới `EOF` báo lỗi." },
        { id: "b", text: "Chỉ các chú thích rỗng `(* *)` có khoảng trắng ở giữa", why: "`(* *)` chỉ có 1 dấu `*` ở cuối nên `if (currentChar == ')')` đúng ngay." },
        { id: "c", text: "Chú thích chỉ chứa các chữ cái `(* abc *)`", why: "`(* abc *)` không có dấu `*` dư trước `*)` nên vẫn thoát đúng." },
        { id: "d", text: "Không ảnh hưởng xâu hợp lệ nào, chỉ tăng tốc độ quét", why: "Sai: làm hỏng mọi chú thích có số lượng chẵn dấu `*` liền trước `)` (như `(**)`, `(* a **)`)." }
      ],
      answer: ["a"],
      explanation: "Đây là lỗi kinh điển khi viết `skipComment()`: khi sau `*` không phải `)`, không được tiêu thụ ký tự hiện tại vì chính nó có thể là một dấu `*` khác mở đầu cho `*)`.",
      ref: "Bài 5 tr.16, 24; 1_Scanner dòng 217–234"
    }],
    explanation: "Cài đặt `skipComment()` đúng phải đồng thời: (1) thoát khi `EOF` để báo `ERR_ENDOFCOMMENT`, (2) kiểm dấu `')'` sau `'*'`, và (3) giữ nguyên `currentChar` (không `readChar()` thêm) khi sau `'*'` không phải `')'` để nhận đúng các chú thích có nhiều dấu `*` liền trước `)`:\n```\n(**)   (***)\n```",
    ref: "Bài 5 tr.16, 24; 1_Scanner"
  }, {
    id: "ch5-q26", type: "scenario", level: 4, tags: ["trang-thai-vang", "code-scanner", "luat-tu-vung-kpl"],
    stem: "Phân tích tương tác giữa cơ chế nhìn trước 1 ký tự (`currentChar` / trạng thái màu vàng) và các hàm đọc token trong `1_Scanner`.\n\n**Không cần mở code.** Quy ước: `currentChar` là ký tự đang xét, chưa thuộc token nào; `readChar()` chuyển `currentChar` sang ký tự kế tiếp. Đọc xong một token thì `currentChar` phải là ký tự ngay sau token đó.",
    parts: [{
      type: "single",
      stem: "Nếu trong `getToken()` (hoặc `case 15` tr.22), ta gọi **thừa** `readChar()` tại trạng thái màu vàng `SB_LT` (`<`), thì khi quét biểu thức **`x<y`** (không có khoảng trắng), dãy token trả về sẽ bị sai như thế nào?",
      options: [
        { id: "a", text: "Trả về `TK_IDENT(x)`, `SB_LT` rồi hết — ký tự `y` bị nuốt mất", why: "Đúng: khi nhận ra `<` không phải `<=`, `currentChar` đang là `'y'`; gọi thừa `readChar()` đẩy `currentChar` thành `EOF` nên mất luôn `TK_IDENT(y)`." },
        { id: "b", text: "Trả về `TK_IDENT(x)`, `SB_LT`, `SB_LT`, `TK_IDENT(y)`", why: "Dư token là hậu quả của việc **quên** `readChar()`, không phải gọi thừa." },
        { id: "c", text: "Trả về `TK_IDENT(x)`, `SB_LE`, `TK_IDENT(y)`", why: "Vì sau `<` là `'y'` (không phải `'='`), nhánh vẫn đi sang `SB_LT`." },
        { id: "d", text: "Không bị ảnh hưởng gì vì `skipBlank()` sẽ bỏ qua `y`", why: "`'y'` là chữ cái, không phải khoảng trắng." }
      ],
      answer: ["a"],
      explanation: "Ở trạng thái màu vàng (`SB_LT`), `currentChar` đã đứng ở `'y'`. Gọi thừa `readChar()` sẽ nhảy qua `'y'`."
    }, {
      type: "single",
      stem: "Ngược lại, nếu trong nhánh `case ':'` của `getToken()` ta **quên** gọi `readChar()` bên trong `if (currentChar == '=') { token->tokenType = SB_ASSIGN; }`, thì khi quét **`x:=1`**, dãy token đầu ra là gì?",
      options: [
        { id: "a", text: "`TK_IDENT(x)`, `SB_ASSIGN`, `SB_EQ`, `TK_NUMBER(1)` (bị **dư** token `SB_EQ`)", why: "Đúng: đã ghép `:=` thành `SB_ASSIGN`, nhưng `currentChar` vẫn kẹt ở `'='` nên vòng lặp `getToken()` sau đó lại đọc `'='` thêm một lần nữa thành `SB_EQ`!" },
        { id: "b", text: "`TK_IDENT(x)`, `SB_COLON`, `SB_EQ`, `TK_NUMBER(1)`", why: "`tokenType` đã đổi sang `SB_ASSIGN`, chỉ thiếu bước tiêu thụ ký tự `'='`." },
        { id: "c", text: "`TK_IDENT(x)`, `SB_ASSIGN`, `TK_NUMBER(1)` (vẫn chạy đúng)", why: "Không đúng: thiếu `readChar()` khiến ký tự `'='` được đọc hai lần." },
        { id: "d", text: "`TK_IDENT(x)`, `SB_ASSIGN` rồi báo `ERR_INVALIDSYMBOL`", why: "`'='` là ký tự hợp lệ (`SB_EQ`) nên không báo lỗi `ERR_INVALIDSYMBOL`." }
      ],
      answer: ["a"],
      explanation: "Các trạng thái **không tô vàng** (`SB_ASSIGN`, `SB_LE`, `SB_GE`, `SB_NEQ`, `SB_LSEL`, `SB_RSEL`) kết thúc đúng tại ký tự thứ 2, nên bắt buộc phải `readChar()` để vượt qua ký tự thứ 2 đó."
    }, {
      type: "single",
      stem: "Hàm `readConstChar()` của `1_Scanner` (dòng 288–329, rút gọn) được gọi khi `currentChar` là dấu nháy mở. `LOI` là báo `ERR_INVALIDCHARCONSTANT` rồi thoát hàm:\n```c\nToken *readConstChar(void) {\n  Token *token = makeToken(TK_CHAR, lineNo, colNo);\n  readChar();\n  if (currentChar == EOF || currentChar == '\\n' || currentChar == '\\r') LOI;\n  if (currentChar == '\\'') {\n    readChar();\n    if (currentChar != '\\'') LOI;\n    token->string[0] = '\\'';\n    readChar();\n  } else {\n    token->string[0] = (char)currentChar;\n    readChar();\n  }\n  token->string[1] = '\\0';\n  if (currentChar != '\\'') LOI;\n  readChar();\n  return token;\n}\n```\nMỗi đầu vào dưới đây chỉ có đúng các ký tự đã cho, sau đó hết tệp. Kết quả lần lượt cho 3 đầu vào **`''`**, **`''''`**, và **`'''`** là gì?",
      options: [
        { id: "a", text: "`''` → `ERR_INVALIDCHARCONSTANT`; `''''` → `TK_CHAR(''')`; `'''` → `ERR_INVALIDCHARCONSTANT`", why: "Đúng: `''` (2 nháy) sau nháy thứ 2 gặp `EOF`; `''''` (4 nháy) khớp 2 nháy giữa thành ký tự `'` rồi nháy thứ 4 đóng lại; `'''` (3 nháy) thiếu nháy đóng ở cuối." },
        { id: "b", text: "`''` → `TK_CHAR('')`; `''''` → `TK_CHAR(''')`; `'''` → `ERR_INVALIDCHARCONSTANT`", why: "KPL không có hằng ký tự rỗng (`''`)." },
        { id: "c", text: "Cả ba đều báo `ERR_INVALIDCHARCONSTANT` vì không cho phép ký tự nháy đơn bên trong", why: "`1_Scanner` có nhánh riêng `if (currentChar == '\\'')` để nhận `''''` thành `TK_CHAR(''')`." },
        { id: "d", text: "`''` → `ERR_INVALIDCHARCONSTANT`; `''''` → hai token `TK_CHAR` rỗng; `'''` → `TK_CHAR(''')`", why: "Ngược quy ước escape nháy đơn trong Pascal/KPL." }
      ],
      answer: ["a"],
      explanation: "Kiểm vết `readConstChar()`: sau nháy mở `'`, nếu gặp tiếp `'` thì phải có thêm một `'` nữa (nhân đôi) làm nội dung, rồi mới đến `'` đóng ở vị trí thứ 4."
    }],
    explanation: "Bất biến cốt lõi của scanner KPL là: sau khi `getToken()` trả về (hay sau `skipComment()`), `currentChar` **luôn** phải đứng đúng tại ký tự đầu tiên chưa xử lý của từ tố tiếp theo. Trạng thái màu vàng đã thỏa mãn bất biến này sẵn; trạng thái không màu vàng thì phải gọi `readChar()` để khôi phục bất biến.",
    ref: "Bài 5 tr.15–16, 22; 1_Scanner dòng 288–459"
  }, {
    id: "ch5-q27", type: "scenario", level: 4, tags: ["flex", "bo-sinh-pttv"],
    stem: "Xét bản đặc tả FLEX `scanner.l` cho KPL trình bày trên **slide trang 45–46**:\n```c\nIDENT     [a-zA-Z][a-zA-Z0-9]*\nCOMMENT   \\(\\*([^*]|(\\*+[^*)]))*\\*+\\)\n%%\n{COMMENT}   { yyloc(yytext, &x, &y); }\n...\n\"PROGRAM\"   { fprintf(yyout, \"%d-%d:%s\\n\", y, x, \"KW_PROGRAM\"); yyloc(...); }\n...\n```",
    lookup: ["ch05-flex-1", "ch05-flex-2"],
    parts: [{
      type: "single",
      stem: "Nếu trong phần luật dịch có cả `{IDENT}` và `\"BEGIN\"` (cùng ở dưới `%%`), nhưng lập trình viên đặt luật `{IDENT}` **đứng trước** `\"BEGIN\"`, thì khi gặp từ khóa `BEGIN`, `yylex()` xuất ra loại token nào?",
      options: [
        { id: "a", text: "`TK_IDENT(BEGIN)` — vì cả hai mẫu đều khớp độ dài 5, FLEX chọn luật đứng trước", why: "Đúng: hai luật khớp cùng độ dài 5 ký tự, quy tắc tie-breaker ưu tiên luật viết trước." },
        { id: "b", text: "`KW_BEGIN` — vì từ khóa là hằng chuỗi cố định nên luôn thắng biểu thức chính quy tổng quát", why: "FLEX không ưu tiên hằng chuỗi so với biểu thức chính quy; nó chỉ xét độ dài khớp rồi thứ tự dòng." },
        { id: "c", text: "FLEX báo lỗi xung đột ngữ nghĩa khi biên dịch `scanner.l`", why: "FLEX không báo lỗi compile cho trường hợp che khuất này (chỉ có thể cảnh báo rule cannot be matched)." },
        { id: "d", text: "Xuất đồng thời cả hai token `KW_BEGIN` và `TK_IDENT`", why: "Mỗi lần gọi `yylex()` chỉ thực thi hành động của đúng 1 luật thắng." }
      ],
      answer: ["a"],
      explanation: "Do `\"BEGIN\"` và `{IDENT}` khớp cùng độ dài 5, luật nào viết ở trên sẽ thắng. Luôn phải đặt toàn bộ từ khóa trước `{IDENT}`."
    }, {
      type: "single",
      stem: "Với nguyên bản các luật từ khóa viết in hoa thuần trên trang 46 (`\"PROGRAM\"`, `\"BEGIN\"`, `\"END\"`… và không bật tùy chọn `case-insensitive`), khi chạy trên ví dụ trang 14 (`Program Example1; Begin End.`), chương trình sinh ra sẽ xuất `Program`, `Begin`, `End` thành gì?",
      options: [
        { id: "a", text: "Nhận nhầm cả ba thành `TK_IDENT` (nếu `{IDENT}` nằm phía dưới các luật in hoa), vi phạm luật KPL tr.15", why: "Đúng: `\"PROGRAM\"` chỉ khớp chữ in hoa tuyệt đối nên không khớp `Program`; nó rơi xuống `{IDENT}` (`[a-zA-Z][a-zA-Z0-9]*`)." },
        { id: "b", text: "Vẫn nhận đúng là `KW_PROGRAM`, `KW_BEGIN`, `KW_END` vì FLEX mặc định không phân biệt hoa/thường", why: "Mặc định FLEX **có** phân biệt chữ hoa/thường (trừ khi dùng `%option caseless` hoặc `[Pp][Rr][Oo]...`)." },
        { id: "c", text: "Báo lỗi `ERR_INVALIDSYMBOL` tại chữ `r` trong `Program`", why: "`Program` vẫn khớp hoàn toàn mẫu `{IDENT}`." },
        { id: "d", text: "Tự động chuyển sang `KW_PROGRAM` khi hàm `yyloc` chạy", why: "`yyloc` chỉ đếm dòng/cột." }
      ],
      answer: ["a"],
      explanation: "Đây là lỗi thật của bản `scanner.l` trên tr.46: viết `\"PROGRAM\"` thay vì `%option caseless` / `(?i:program)` làm ví dụ chính thống ở tr.14 (`Program`, `Begin`, `End`) bị nhận sai thành `TK_IDENT`."
    }, {
      type: "single",
      stem: "Nếu đầu vào kết thúc bằng chú thích không đóng `(* abc` (thiếu `*)`), bản `scanner.l` ở trang 46 có phát hiện và báo lỗi `ERR_ENDOFCOMMENT` không?",
      options: [
        { id: "a", text: "Không: `{COMMENT}` không khớp toàn bộ `(* abc`, nên FLEX tách `(` thành `SB_LPAR`, `*` thành `SB_TIMES`, `abc` thành `TK_IDENT`", why: "Đúng: `\\(\\* ... \\*+\\)` đòi phải có `*)` mới khớp, nên gặp `(* abc` nó trượt xuống luật `\"(\"` (1 ký tự) và `\"*\"` (1 ký tự)!" },
        { id: "b", text: "Có: `{COMMENT}` tự động khớp tới hết tệp và in `ERR_ENDOFCOMMENT`", why: "Sai: biểu thức regex thiếu `*)` ở cuối sẽ **thất bại** hoàn toàn chứ không khớp một nửa." },
        { id: "c", text: "Có: quy tắc `{ERROR}` ở tr.42 bắt được toàn bộ `(* abc`", why: "`{ERROR}` chỉ khớp từng ký tự đơn ngoài bảng chữ KPL; `(`, `*`, `a`, `b`, `c` đều là ký tự hợp lệ của KPL." },
        { id: "d", text: "Chương trình sẽ rơi vào vòng lặp vô hạn tại `<<EOF>>`", why: "`<<EOF>>` thực thi `return 0;` nên vẫn kết thúc." }
      ],
      answer: ["a"],
      explanation: "Muốn bắt lỗi chú thích không đóng trong FLEX phải thêm luật riêng như `\\(\\*` (đặt **sau** `{COMMENT}`, hoặc dùng start condition `%x COMMENT`) để xử lý trường hợp mở `(*` nhưng không có `*)` đóng.",
      ref: "Bài 5 tr.14–16, 42–46"
    }],
    explanation: "Tệp `scanner.l` ở trang 45–46 minh họa cú pháp FLEX nhưng còn 3 điểm cần sửa để đạt đúng đặc tả KPL: bật không phân biệt hoa/thường cho từ khóa (và đặt trước `{IDENT}`), kiểm tra độ dài `yyleng > 15` trong `{IDENT}`, và thêm luật bắt chú thích không đóng `ERR_ENDOFCOMMENT`.",
    ref: "Bài 5 tr.14–16, 42–46"
  }, {
    id: "ch5-q28", type: "single", level: 4, tags: ["otomat-huu-han", "ohd", "bieu-thuc-chinh-quy"],
    stem: "Cho ngôn ngữ `L` gồm tất cả các xâu trên bảng chữ `Σ = {0, 1}` **không chứa hai ký hiệu `0` liên tiếp** (không có xâu con `00`, kể cả `ε`, `0`, `101`). Số trạng thái **tối thiểu** của ÔHĐ đầy đủ (hàm chuyển `δ` xác định cho mọi cặp `(q, a)`) đoán nhận `L` và biểu thức chính quy tương ứng là?",
    options: [
      { id: "a", text: "**3 trạng thái** (`q₀`, `q₁` thuộc `F`; `q₂` là trạng thái bẫy) và biểu thức `(1 + 01)*(ε + 0)`", why: "Đúng: cần `q₀` (vừa gặp `1` hoặc đầu xâu), `q₁` (vừa gặp đúng một `0`, vẫn chấp nhận), và `q₂` (đã gặp `00` → bẫy vĩnh viễn); mọi xâu hợp lệ gồm các khối `1` hoặc `01` lặp lại và có thể kết thúc thêm một số `0` lẻ." },
      { id: "b", text: "2 trạng thái (`q₀`, `q₁`) và biểu thức `(1 + 01)*`", why: "Sai cả hai: nếu chỉ có 2 trạng thái thì không có trạng thái bẫy khi gặp `00` ở `δ(q₁, 0)` (hoặc mất phân biệt `q₀`/`q₁`); và `(1 + 01)*` bỏ sót các xâu kết thúc bằng `0` như `\"0\"`, `\"10\"`!" },
      { id: "c", text: "3 trạng thái và biểu thức `(1 + 01)*`", why: "Đúng số trạng thái nhưng sai biểu thức chính quy: `(1 + 01)*` không sinh được xâu `0` hay `10`." },
      { id: "d", text: "4 trạng thái và biểu thức `(0 + 1)*1(0 + 1)*`", why: "Biểu thức này cho phép `001` (có `00`) và loại mất xâu `\"0\"` hay `ε`." }
    ],
    answer: ["a"],
    explanation: "Thiết kế ÔHĐ tối thiểu cho `L`: `q₀ ∈ F` (hợp lệ, không kết thúc bằng `0`), `q₁ ∈ F` (hợp lệ, kết thúc bằng `0`), `q₂ ∉ F` (đã gặp `00`, mọi cung đi ra đều về `q₂`). Với `δ(q₀, 0)=q₁, δ(q₀, 1)=q₀, δ(q₁, 0)=q₂, δ(q₁, 1)=q₀, δ(q₂, 0)=q₂, δ(q₂, 1)=q₂`, ta có đủ 3 trạng thái không tương đương. Biểu thức `(1 + 01)*(ε + 0)` sinh đúng mọi xâu không chứa `00`.",
    ref: "Bài 5 tr.12–13, 33–34"
  },

  /* ======================= CÂU NÂNG CAO q29–q39 =======================
     Thiết kế: design/ch05-nang-cao.md (đã duyệt 22/12/2026). Câu do Claude soạn, một phần theo dạng đề các trường;
     chỗ vượt slide ghi "mở rộng ngoài slide". Kiểm đáp án: web/tools/check-ch05.js mục 6. */
  {
    id: "ch5-q29", type: "table", level: 3, adv: true, mode: "text", tags: ["nang-cao", "otomat-huu-han", "ohd"],
    stem: "Một ÔHĐ đọc số nhị phân **từ trái sang phải** và chấp nhận khi số đó chia 5 dư 2. Trạng thái `ri` (`r0` đến `r4`) nghĩa là: phần đã đọc có giá trị chia 5 dư `i`; chưa đọc gì thì coi giá trị là 0. Trạng thái đầu là `r0`, `F = {r2}`.\n\nĐiền hàm chuyển `δ(q, a)` bằng các mã `r0` … `r4`.",
    corner: "δ(q, a)", cols: ["0", "1"],
    rows: ["r0", "r1", "r2", "r3", "r4"],
    answer: { "0|0": "r0", "0|1": "r1", "1|0": "r2", "1|1": "r3", "2|0": "r4", "2|1": "r0", "3|0": "r1", "3|1": "r2", "4|0": "r3", "4|1": "r4" },
    explanation: "Đọc thêm bit `b` thì giá trị `v` thành `2v + b`, nên từ `ri` sang trạng thái ứng với `(2i + b) mod 5`. Ví dụ `δ(r3, 1)`: `2*3 + 1 = 7`, dư 2, nên là `r2`.\n\nThử `111` (= 7): `r0 → r1 → r3 → r2`, chấp nhận.\n\n**Sai hay gặp:** cộng chữ số (`δ(r1, 0) = r1`). Cách đó sai ngay với `10`, tức số 2.\n\nMẹo thiết kế: viết **ý nghĩa của từng trạng thái** trước, rồi mới suy ra các cung. Câu do Claude soạn.",
    ref: "Bài 5 tr.12–13"
  }, {
    id: "ch5-q30", type: "multi", level: 3, adv: true, ext: true, partial: true, tags: ["nang-cao", "otomat-huu-han", "ohd", "tap-con"],
    stem: "**So sánh ÔHK và ÔHĐ.** Chọn **tất cả** phát biểu đúng.",
    options: [
      { id: "a", text: "Dựng tập con từ một ÔHK có `n` trạng thái cho ÔHĐ có nhiều nhất `2ⁿ` trạng thái (kể cả tập rỗng)", why: "Đúng: mỗi trạng thái của ÔHĐ là một tập con của `n` trạng thái." },
      { id: "b", text: "Dựng tập con từ một ÔHK có `n` trạng thái luôn cho ÔHĐ có **nhiều hơn** `n` trạng thái", why: "Sai: ÔHK có hai trạng thái `0`, `1` với `δ(0, a) = {0, 1}`, `F = {1}` chỉ cho hai tập đến được là `{0}` và `{0, 1}`." },
      { id: "c", text: "Mọi ÔHK có nhiều trạng thái kết thúc đều đổi được thành ε-ÔHK tương đương có đúng **một** trạng thái kết thúc", why: "Đúng: thêm một trạng thái kết thúc mới và nối cung `ε` từ mọi trạng thái kết thúc cũ tới nó." },
      { id: "d", text: "Mọi ngôn ngữ chính quy khác rỗng đều có ÔHĐ với đúng **một** trạng thái kết thúc", why: "Sai: xét `{ε, a}`. Trạng thái đầu phải kết thúc (nhận `ε`), `δ(q₀, a)` cũng phải kết thúc; nếu chỉ có một thì `δ(q₀, a) = q₀` và ôtômat nhận cả `aa`." },
      { id: "e", text: "Đổi mọi trạng thái kết thúc thành không kết thúc và ngược lại trong một ÔHK luôn cho ôtômat nhận **ngôn ngữ bù**", why: "Sai: chỉ đúng với ÔHĐ đầy đủ. Với ÔHK có `δ(0, a) = {0, 1}`, `F = {1}`, xâu `a` được nhận cả trước lẫn sau khi đổi." }
    ],
    answer: ["a", "c"],
    explanation: "ÔHĐ và ÔHK nhận cùng một lớp ngôn ngữ, nhưng ÔHĐ có thể cần nhiều trạng thái hơn (tối đa `2ⁿ`) và có những phép biến đổi chỉ đúng cho một loại.\n\n**Mở rộng ngoài slide:** tr.11 và tr.30 chỉ nêu tên các loại ôtômat và các bước biến đổi. Theo dạng Stanford CS143 (giữa kỳ 2008 câu 4, giữa kỳ 2025 câu 1) và USF 2024 câu 5.",
    ref: "Bài 5 tr.11, 30 (mở rộng ngoài slide)"
  }, {
    id: "ch5-q31", type: "table", level: 3, adv: true, ext: true, mode: "text", tags: ["nang-cao", "otomat-huu-han", "bo-sinh-pttv", "tap-con"],
    stem: "**Bước ε-ÔHK → ÔHĐ.** Cho ε-ÔHK có trạng thái đầu `0`, `F = {4}` và các cung:\n```\n0 --ε--> 1      0 --ε--> 2\n1 --a--> 1      1 --b--> 3\n2 --b--> 2      2 --a--> 4\n3 --ε--> 0\n```\nVới tập trạng thái `T`: **ε-bao đóng** của `T` gồm `T` và mọi trạng thái đến được từ `T` chỉ bằng cung `ε`; `δ(T, x)` là tập đến được khi đi **một** cung `x` từ `T`, rồi lấy ε-bao đóng.\n\nGhi mỗi tập bằng các chữ số tăng dần, viết liền (ví dụ `{0, 3}` ghi `03`).",
    corner: "Tập", cols: ["Các trạng thái"],
    rows: ["A = ε-bao đóng của {0}", "B = δ(A, a)", "C = δ(A, b)", "D = δ(B, a)", "δ(C, a)"],
    answer: { "0|0": "012", "1|0": "14", "2|0": "0123", "3|0": "1", "4|0": "14" },
    explanation: "- `A`: từ `0` theo `ε` tới `1` và `2`, kể cả chính `0`: `012`.\n- `B`: từ `1` theo `a` về `1`, từ `2` theo `a` tới `4`: `14`.\n- `C`: từ `1` theo `b` tới `3`, từ `2` theo `b` về `2`; rồi `3 → 0 → 1, 2` bằng `ε`: `0123`. Quên bao đóng sẽ ra `23`; chỉ lấy một bước `ε` sẽ ra `023`.\n- `D`: chỉ `1` có cung `a` (trạng thái `4` không có cung ra): `1`.\n- `δ(C, a)`: giống `B`, là `14`.\n\nÔHĐ thu được có 4 trạng thái, chỉ `14` là kết thúc. Ngôn ngữ là `(ε + (a + b)*b)a`: xâu `a`, hoặc xâu kết thúc bằng `ba`.\n\n**Mở rộng ngoài slide:** tr.30 chỉ nêu tên bước này. Theo dạng Stanford CS143 (2012, PS1 bài 1).",
    ref: "Bài 5 tr.30 (mở rộng ngoài slide)"
  }, {
    id: "ch5-q32", type: "table", level: 4, adv: true, ext: true, mode: "text", tags: ["nang-cao", "otomat-huu-han", "ohd", "toi-thieu-hoa"],
    stem: "**Tối thiểu hóa ÔHĐ.** Cho ÔHĐ có trạng thái đầu `A`, `F = {E}` và hàm chuyển:\n```\n     a   b\nA    B   F\nB    D   B\nC    D   C\nD    E   C\nE    C   B\nF    C   A\n```\nXâu `w` **phân biệt** hai trạng thái nếu đọc `w` từ hai trạng thái đó thì đúng **một** bên dừng ở trạng thái kết thúc. Hai trạng thái **tương đương** nếu không có xâu nào phân biệt chúng; ÔHĐ tối thiểu gộp các trạng thái tương đương.\n\nVới mỗi cặp, ghi **độ dài** xâu phân biệt ngắn nhất (`ε` có độ dài 0), hoặc `TD` nếu tương đương. Hàng cuối ghi một số.",
    corner: "Cặp", cols: ["Kết quả"],
    rows: ["D, E", "B, D", "A, B", "B, C", "A, F", "Số trạng thái của ÔHĐ tối thiểu"],
    answer: { "0|0": "0", "1|0": "1", "2|0": "2", "3|0": "TD", "4|0": "TD", "5|0": "4" },
    explanation: "- `D, E`: `E` kết thúc, `D` không, nên `ε` đã phân biệt: `0`.\n- `B, D`: đọc `a` được `D` và `E`: `1`.\n- `A, B`: đọc `a` được `B` và `D`, chưa bên nào kết thúc; đọc `aa` được `D` và `E`: `2`.\n- `B, C`: đọc `a` cùng tới `D`; đọc `b` thì mỗi trạng thái về chính nó, tức lại là cặp `B, C`. Không bao giờ phân biệt được: `TD`.\n- `A, F`: đọc `a` tới cặp `B, C` (đã tương đương); đọc `b` tới cặp `F, A`, vẫn là cặp này: `TD`.\n\nCác lớp: `{A, F}`, `{B, C}`, `{D}`, `{E}`, nên tối thiểu có `4` trạng thái.\n\n**Sai hay gặp:** chỉ gộp hai trạng thái khi chúng có cùng đích đến với mọi ký hiệu. Ở đây không cặp nào thỏa điều đó, nên cách này dừng ở 6 trạng thái.\n\n**Mở rộng ngoài slide:** tr.30 chỉ nêu tên bước tối thiểu hóa. Lấy ý từ Saarland (Compiler Construction 2017, bài 1.3).",
    ref: "Bài 5 tr.30 (mở rộng ngoài slide)"
  }, {
    id: "ch5-q33", type: "table", level: 3, adv: true, mode: "text", tags: ["nang-cao", "flex", "khop-dai-nhat"],
    stem: "Tệp FLEX có 4 luật theo đúng thứ tự sau:\n```\na*b     { printf(\"1\"); }\n(ba)+   { printf(\"2\"); }\n[ab]    { printf(\"3\"); }\nab*a    { printf(\"4\"); }\n```\nTrong FLEX, `*` là lặp từ 0 lần, `+` là lặp từ 1 lần. Ký tự không khớp luật nào thì FLEX in lại chính ký tự đó.\n\nVới mỗi đầu vào, ghi toàn bộ chuỗi được in ra (viết liền).",
    corner: "Đầu vào", cols: ["In ra"],
    rows: ["babab", "abbaab", "aabaa", "bbaac"],
    answer: { "0|0": "21", "1|0": "41", "2|0": "14", "3|0": "123c" },
    explanation: "Mỗi lần chọn luật khớp **dài nhất**; bằng nhau thì chọn luật đứng **trước**.\n- `babab`: `baba` (luật 2, dài 4), rồi `b`: luật 1 và luật 3 cùng dài 1, luật 1 đứng trước. In `21`.\n- `abbaab`: luật 1 khớp `ab` nhưng luật 4 khớp `abba` dài hơn; còn `ab` (luật 1). In `41`.\n- `aabaa`: `aab` (luật 1), rồi `aa` (luật 4, vì `b*` có thể rỗng). In `14`.\n- `bbaac`: `b` (luật 1), `ba` (luật 2), `a` (luật 3), `c` không khớp nên in lại. In `123c`.\n\nTheo dạng Stanford CS143 (giữa kỳ 2008 câu 1, PS1 2012 bài 2, giữa kỳ 2025 câu 2); bộ luật mới. Đáp án đã chạy bằng FLEX 2.6.4.",
    ref: "Bài 5 tr.39, 43"
  }, {
    id: "ch5-q34", type: "multi", level: 3, adv: true, partial: true, tags: ["nang-cao", "flex", "khop-dai-nhat"],
    stem: "Tệp FLEX có 8 luật theo đúng thứ tự từ L1 đến L8 (cột trái chỉ là tên để gọi, không nằm trong tệp):\n```\nL1:  [0-9]+\nL2:  \"<\"\nL3:  [a-z]+\nL4:  \"while\"\nL5:  \"<=\"\nL6:  [a-z][a-z0-9]*\nL7:  [a-z0-9]\nL8:  .\n```\nChọn **tất cả** các luật **không bao giờ** được thực hiện, với bất kỳ đầu vào nào.",
    options: [
      { id: "a", text: "L2", why: "Vẫn dùng: khi `<` không có `=` theo ngay sau." },
      { id: "b", text: "L4", why: "Đúng, bị che: `while` luôn khớp cả L3 với cùng độ dài, mà L3 đứng trước." },
      { id: "c", text: "L5", why: "Vẫn dùng: `<=` dài hơn `<` nên L5 thắng dù đứng sau L2." },
      { id: "d", text: "L6", why: "Vẫn dùng: ở `x1`, L3 chỉ khớp `x` còn L6 khớp cả hai ký tự." },
      { id: "e", text: "L7", why: "Đúng, bị che bởi **hai** luật: một chữ số thì L1 khớp được và đứng trước, một chữ cái thì L3 khớp được và đứng trước." },
      { id: "f", text: "L8", why: "Vẫn dùng: bắt các ký tự lạ như `+`." }
    ],
    answer: ["b", "e"],
    explanation: "Một luật bị che khi **mọi** xâu nó khớp đều được các luật đứng trước khớp với độ dài ít nhất bằng nó. Chỉ đứng sau thì chưa đủ để bị che (L5, L6).\n\nSửa L4: đưa `\"while\"` lên trước L3. FLEX 2.6.4 cảnh báo `rule cannot be matched` đúng ở L4 và L7. Câu do Claude soạn.",
    ref: "Bài 5 tr.39, 43, 46"
  }, {
    id: "ch5-q35", type: "multi", level: 3, adv: true, partial: true, tags: ["nang-cao", "bieu-thuc-chinh-quy"],
    stem: "Trong một ngôn ngữ (không phải KPL), định danh bắt đầu bằng chữ cái, chỉ gồm chữ cái, chữ số và gạch dưới; **không** kết thúc bằng gạch dưới và **không** có hai gạch dưới liền nhau.\n\nDùng `l` cho một chữ cái, `d` cho một chữ số, `_` cho gạch dưới; `+` là phép **hợp** như tr.33. Chọn **tất cả** biểu thức chính quy biểu diễn **đúng bằng** tập định danh này.",
    options: [
      { id: "a", text: "`l(l + d + _(l + d))*`", why: "Đúng: mỗi gạch dưới luôn đi kèm một chữ cái hoặc chữ số ngay sau nó." },
      { id: "b", text: "`l(l + d)*(_(l + d)(l + d)*)*`", why: "Đúng: các nhóm chữ khác rỗng, ngăn cách bởi đúng một gạch dưới." },
      { id: "c", text: "`l(l + d + _)*(l + d)`", why: "Sai hai phía: thiếu định danh một chữ `l`, lại nhận `l__d`." },
      { id: "d", text: "`l(l + d)*(_(l + d))*`", why: "Sai: sau gạch dưới chỉ được đúng một chữ, nên thiếu `l_ld`." },
      { id: "e", text: "`l((l + d)*_(l + d))*`", why: "Sai: muốn dài hơn một ký tự thì phải có gạch dưới, nên thiếu `ll`." }
    ],
    answer: ["a", "b"],
    explanation: "Cách kiểm một biểu thức: thử xâu **ngắn nhất** (`l`), xâu không có gạch dưới (`ll`), xâu có nhiều chữ sau gạch dưới (`l_ld`) và xâu cấm (`l_`, `l__d`). Một ngôn ngữ có nhiều biểu thức chính quy khác nhau cùng biểu diễn đúng.\n\n**Lưu ý:** KPL không cho gạch dưới trong định danh (tr.15). Theo dạng Stanford CS143 (WA1 2010, bài 1); ngôn ngữ mới.",
    ref: "Bài 5 tr.32–34"
  }, {
    id: "ch5-q36", type: "table", level: 3, adv: true, mode: "text", tags: ["nang-cao", "token-kpl", "scanner", "trang-thai-vang"],
    stem: "Scanner KPL (`1_Scanner`) đọc từng đầu vào dưới đây. Mỗi đầu vào chỉ có đúng các ký tự đã cho, sau đó hết tệp. Ghi dãy từ tố bằng các mã sau, viết liền; gặp lỗi từ vựng thì ghi `X` và dừng.\n- `D` định danh, `N` số nguyên\n- `A` là `:=`, `E` là `=`, `L` là `<`, `G` là `>`\n- `S` là `(.`, `T` là `.)`, `P` là `(`, `Q` là `)`\n- `C` là `.`, `M` là `*`, `X` là lỗi",
    corner: "Đầu vào", cols: ["Dãy mã"],
    rows: ["12ab", "x:==1", "a<>b", "(.)", "(..)", "(*)"],
    answer: { "0|0": "ND", "1|0": "DAEN", "2|0": "DLGD", "3|0": "SQ", "4|0": "ST", "5|0": "X" },
    explanation: "- `12ab`: hết chữ số thì kết thúc số `12`, rồi `ab` là định danh. Scanner không báo lỗi; hai từ tố đứng cạnh nhau là chuyện của bộ phân tích cú pháp.\n- `x:==1`: `:=` rồi `=`.\n- `a<>b`: KPL viết khác là `!=`, nên `<>` là hai từ tố `<` và `>`.\n- `(.)`: ghép từ **trái**: `(.` rồi `)`. Không phải `(` rồi `.)`.\n- `(..)`: `(.` rồi `.)`.\n- `(*)`: `(*` mở chú thích; dấu `*` đó đã dùng rồi, không ghép với `)` để đóng. Hết tệp nên báo `ERR_ENDOFCOMMENT`.\n\nCâu do Claude soạn; đáp án chạy bằng chính `1_Scanner`.",
    ref: "Bài 5 tr.15–16, 21–23; 1_Scanner"
  }, {
    id: "ch5-q37", type: "table", level: 3, adv: true, ext: true, mode: "text", tags: ["nang-cao", "flex", "khop-dai-nhat"],
    stem: "**Chi phí của khớp dài nhất.** Bộ quét có 3 luật: `a*b`, `a`, `c`. Với mỗi từ tố, nó đọc từng ký tự kể từ đầu từ tố và dừng khi:\n- không luật nào còn có thể khớp dài hơn; hoặc\n- ký tự vừa đọc làm mọi luật thất bại (ký tự này **có tính** một lần đọc); hoặc\n- hết đầu vào (**không tính** là một lần đọc).\n\nSau đó nó quay lại ngay sau từ tố dài nhất đã khớp. Ký tự phải đọc lại thì tính thêm lần nữa. Điền **tổng số lần đọc ký tự**.",
    corner: "Đầu vào", cols: ["Số lần đọc"],
    rows: ["aaaaab", "aaaaaa", "aaac", "aabaa"],
    answer: { "0|0": "6", "1|0": "21", "2|0": "10", "3|0": "6" },
    explanation: "- `aaaaab`: một từ tố, đọc 6 ký tự.\n- `aaaaaa`: lần nào cũng đọc tới hết để tìm `b`, không thấy, đành trả một chữ `a`: `6+5+4+3+2+1 = 21`.\n- `aaac`: ba lần đầu đều đọc tới `c` rồi thất bại: `4+3+2`, cộng `1` cho chính `c`: `10`.\n- `aabaa`: `aab` mất 3, sau đó `2 + 1`: `6`.\n\nVới `n` chữ `a` liền nhau, số lần đọc là `n(n+1)/2`: khớp dài nhất có thể chạy trong thời gian bậc hai.\n\n**Mở rộng ngoài slide:** tr.43 chỉ nêu cách FLEX chọn luật. Theo dạng Stanford CS143 (2012, PS1 bài 6). Đây là cách đếm theo quy ước của đề; FLEX thật nạp tệp theo từng khối.",
    ref: "Bài 5 tr.43 (mở rộng ngoài slide)"
  }, {
    id: "ch5-q38", type: "scenario", level: 4, adv: true, tags: ["nang-cao", "flex", "trang-thai-vang", "khop-dai-nhat", "mo-rong-scanner"],
    stem: "Ta muốn thêm **số thực** vào KPL. Tệp FLEX đã có luật cho định danh, `\"(.\"`, `\".)\"`, `\"(\"`, `\")\"`, `\".\"` và số nguyên. Hai luật số (cú pháp FLEX: `+` là lặp từ 1 lần, `*` là lặp từ 0 lần):\n```\nREAL     [0-9]+\".\"[0-9]*\nNUMBER   [0-9]+\n```",
    parts: [{
      type: "single",
      stem: "(a) Với hai luật trên, `a(.12.)` được tách thành gì?",
      options: [
        { id: "a", text: "`a`, `(.`, `REAL(12.)`, `)`", why: "Đúng: từ chữ số `1`, REAL khớp `12.` (3 ký tự), dài hơn NUMBER (2 ký tự)." },
        { id: "b", text: "`a`, `(.`, `NUMBER(12)`, `.)`", why: "Sai: đó là kết quả **trước** khi thêm REAL." },
        { id: "c", text: "`a`, `(.`, `NUMBER(12)`, `.`, `)`", why: "Sai: REAL đã thắng NUMBER vì dài hơn." },
        { id: "d", text: "FLEX thấy thiếu `.)` nên quay lại và tách `12` với `.)`", why: "Sai: FLEX không biết cú pháp và không xét lại từ tố đã trả." }
      ],
      answer: ["a"],
      explanation: "Truy cập mảng đang viết đúng bỗng bị tách sai: thêm một luật có thể làm hỏng từ tố cũ."
    }, {
      type: "single",
      stem: "(b) Cách sửa nào làm `a(.12.)` được tách đúng mà `1.5` vẫn là một số thực?",
      options: [
        { id: "a", text: "Đổi REAL thành `[0-9]+\".\"[0-9]+`", why: "Đúng: sau dấu chấm phải có chữ số, nên `12.` không còn là số thực." },
        { id: "b", text: "Đặt luật NUMBER trước luật REAL", why: "Sai: thứ tự chỉ được xét khi hai luật khớp **dài bằng nhau**." },
        { id: "c", text: "Đưa luật `\".)\"` lên đầu tệp", why: "Sai: lúc chọn luật, bộ quét đang đứng ở chữ số `1`; `.)` không khớp tại đó." },
        { id: "d", text: "Bỏ luật `\".\"`", why: "Sai: dấu chấm đang nằm trong từ tố REAL, không liên quan tới luật `\".\"`." }
      ],
      answer: ["a"],
      explanation: "Với luật mới, FLEX đọc `12.` rồi gặp `)`, REAL thất bại; nó lùi về lần khớp cuối cùng là `12`, và dấu chấm được đọc lại thành phần đầu của `.)`."
    }, {
      type: "single",
      stem: "(c) Bạn A sửa tay hàm `readNumber()` của `1_Scanner`: đọc hết chữ số; nếu `currentChar` là `.` thì gọi `readChar()`, rồi nếu gặp chữ số thì đọc tiếp phần thập phân, nếu không thì trả `TK_NUMBER`. Với `a(.12.)`, scanner trả về gì?",
      options: [
        { id: "a", text: "`a`, `(.`, `TK_NUMBER(12)`, `SB_RPAR`", why: "Đúng: dấu chấm đã bị đọc qua và mất, nên `)` đứng một mình." },
        { id: "b", text: "`a`, `(.`, `TK_NUMBER(12)`, `SB_RSEL`, vì đây là trạng thái màu vàng", why: "Sai: quy tắc màu vàng chỉ giữ lại **một** ký tự (`)`), không giữ được dấu chấm trước nó." },
        { id: "c", text: "`a`, `(.`, `TK_NUMBER(12)`, rồi `ERR_INVALIDSYMBOL`", why: "Sai: dấu chấm đã bị bỏ qua nên không còn gì để báo lỗi; `)` hợp lệ." },
        { id: "d", text: "`a`, `(.`, `TK_NUMBER(12)`, `SB_PERIOD`, `SB_RPAR`", why: "Sai: không còn lần gọi `getToken()` nào thấy dấu chấm." }
      ],
      answer: ["a"],
      explanation: "Muốn sửa tay cho đúng thì phải nhìn trước **hai** ký tự, hoặc có cách trả lại ký tự đã đọc. `1_Scanner` chỉ nhìn trước một ký tự."
    }],
    explanation: "Khớp dài nhất chỉ xét từng từ tố, không xét cả câu, nên phải kiểm luật mới với mọi từ tố cũ có chung ký tự. FLEX nhớ vị trí khớp cuối cùng nên lùi được; scanner viết tay chỉ có một ký tự nhìn trước.\n\nLấy ý từ Stanford CS143 (2012, PS1 bài 3: giới hạn của khớp dài nhất), áp vào KPL. Phần (a), (b) chạy bằng FLEX 2.6.4, phần (c) chạy bằng `1_Scanner` đã sửa.",
    ref: "Bài 5 tr.16, 22, 43, 46; 1_Scanner"
  }, {
    id: "ch5-q39", type: "scenario", level: 4, adv: true, tags: ["nang-cao", "code-scanner", "luat-tu-vung-kpl", "mo-rong-scanner"],
    stem: "Xét chú thích **lồng nhau** kiểu `(* a (* b *) c *)`. KPL gốc không hỗ trợ; ta viết lại `skipComment()` để hỗ trợ (hàm được gọi khi `currentChar` là dấu `*` của `(*`):\n```c\nint depth = 1;\nreadChar();\nwhile (currentChar != EOF) {\n  if (currentChar == '*') {\n    readChar();\n    if (currentChar == ')') {\n      readChar();\n      depth--;\n      if (depth == 0) return;\n    }\n  } else if (currentChar == '(') {\n    readChar();\n    if (currentChar == '*') {\n      depth++;\n      readChar();          /* dòng X */\n    }\n  } else readChar();\n}\nscannerError(ERR_ENDOFCOMMENT, lineNo, colNo);\n```",
    parts: [{
      type: "single",
      stem: "(a) Với `1_Scanner` **gốc** (chưa sửa), `(* a (* b *) c *)` cho ra gì?",
      options: [
        { id: "a", text: "`TK_IDENT(c)`, `SB_TIMES`, `SB_RPAR`", why: "Đúng: chú thích đóng ngay ở `*)` đầu tiên, phần còn lại là chương trình." },
        { id: "b", text: "Không có từ tố nào", why: "Sai: chỉ đúng nếu có đếm độ sâu." },
        { id: "c", text: "`ERR_ENDOFCOMMENT`", why: "Sai: đã gặp `*)` nên không thiếu dấu đóng." },
        { id: "d", text: "`TK_IDENT(c)`, rồi `ERR_INVALIDSYMBOL`", why: "Sai: `*` và `)` đều là từ tố hợp lệ." }
      ],
      answer: ["a"],
      explanation: "Scanner không báo lỗi nào; lỗi chỉ lộ ra ở bộ phân tích cú pháp."
    }, {
      type: "single",
      stem: "(b) Nếu quên `readChar()` ở **dòng X**, đầu vào nào cho kết quả **khác** với bản đúng?",
      options: [
        { id: "a", text: "`(* (*) *)`", why: "Đúng. Bản đúng: `(*` mở tầng 2, `)` là chữ thường, `*)` chỉ đóng tầng 2 nên báo lỗi. Bản quên: dấu `*` được dùng lại, `(*)` bị coi là một chú thích đủ, nên không báo lỗi." },
        { id: "b", text: "`(* (* a *) *)`", why: "Giống nhau: dấu `*` được đọc lại nhưng sau nó là dấu cách, không phải `)`." },
        { id: "c", text: "`(* a ( b *)`", why: "Giống nhau: sau `(` không phải `*` nên không tới dòng X." },
        { id: "d", text: "`(* (** a *) *)`", why: "Giống nhau: sau dấu `*` được đọc lại là một dấu `*` khác, không phải `)`." }
      ],
      answer: ["a"],
      explanation: "Một ký tự chỉ được thuộc về một dấu: `*` của `(*` không được dùng lại cho `*)`."
    }, {
      type: "single",
      stem: "(c) Chú thích nào **hợp lệ trong KPL gốc** nhưng bị báo lỗi ở bản mới (đã viết đúng)?",
      options: [
        { id: "a", text: "`(* xem (* o tren *)`", why: "Đúng: hai lần mở, một lần đóng; bản mới còn ở tầng 1 khi hết tệp." },
        { id: "b", text: "`(* a * b *)`", why: "Sai: dấu `*` đứng riêng không mở, không đóng." },
        { id: "c", text: "`(* (a) *)`", why: "Sai: `(` đi với `a` không mở tầng mới." },
        { id: "d", text: "`(***)`", why: "Sai: vẫn mở một lần, đóng một lần." }
      ],
      answer: ["a"],
      explanation: "Cho phép lồng nhau làm một số chương trình cũ không còn hợp lệ, nên đây là thay đổi ngôn ngữ chứ không chỉ là thêm tính năng."
    }, {
      type: "single",
      stem: "(d) Có viết được **một** biểu thức chính quy khớp đúng mọi chú thích lồng nhau, với độ sâu tùy ý, không?",
      options: [
        { id: "a", text: "Không: phải nhớ số tầng đang mở, mà số này không bị chặn. Trong FLEX phải dùng thêm biến đếm ở phần hành động", why: "Đúng: ôtômat hữu hạn chỉ có hữu hạn trạng thái nên không đếm được số tầng tùy ý." },
        { id: "b", text: "Có, nhờ quy tắc khớp dài nhất", why: "Sai: quy tắc đó chỉ chọn giữa các xâu đã khớp, không thêm khả năng đếm." },
        { id: "c", text: "Có, cho định nghĩa `COMMENT` gọi lại chính nó", why: "Sai: định nghĩa chính quy không được đệ quy." },
        { id: "d", text: "Không, và FLEX cũng không có cách nào xử lý", why: "Sai: phần hành động là code C, có thể giữ biến đếm." }
      ],
      answer: ["a"],
      explanation: "Biến `depth` ở hàm trên chính là phần mà ôtômat hữu hạn không có."
    }],
    explanation: "Thêm một biến đếm là đủ để nhận chú thích lồng nhau, nhưng scanner khi đó không còn là ôtômat hữu hạn thuần túy. Câu do Claude soạn; (a), (b), (c) chạy bằng `1_Scanner` gốc và hai bản đã sửa.",
    ref: "Bài 5 tr.16, 24, 45; 1_Scanner"
  },

  /* ======================= CÁC BÀI TỰ LUẬN TỪNG BƯỚC ======================= */
  {
    id: "ch5-tl1", type: "scenario", level: 3, essay: true, tags: ["otomat-huu-han", "ohd", "bieu-thuc-chinh-quy"],
    stem: "**Tự luận.** Cho ngôn ngữ `L` gồm các xâu trên bảng chữ `Σ = {a, b}` **kết thúc bằng `ab`**.\n(1) Viết biểu thức chính quy biểu diễn `L`.\n(2) Xây dựng ÔHĐ đầy đủ `M = (Q, Σ, δ, q₀, F)` tối thiểu nhận `L` (nêu rõ `Q`, `q₀`, `F` và bảng chuyển `δ`).\n(3) Lần vết hoạt động của `M` trên hai xâu `baab` và `aaba`.\nHãy tự làm ra giấy trước, rồi trả lời các câu kiểm tra và đối chiếu lời giải.",
    parts: [{
      type: "single",
      stem: "Biểu thức chính quy nào biểu diễn đúng `L`?",
      options: [
        { id: "a", text: "`(a + b)*ab`", why: "Đúng: phần đầu là xâu bất kỳ trên `{a, b}`, phần cuối bắt buộc là `ab`." },
        { id: "b", text: "`(a + b)*ab(a + b)*`", why: "Đây là ngôn ngữ **chứa** `ab`, không phải kết thúc bằng `ab` (nhận cả `aba`)." },
        { id: "c", text: "`a*b*ab`", why: "Bỏ sót các xâu có `b` đứng trước `a` ở tiền tố như `baab`." },
        { id: "d", text: "`(ab)*`", why: "Chỉ nhận lặp của `ab`, bỏ sót `aab`, `bab`." }
      ],
      answer: ["a"],
      explanation: "Tiền tố tự do là `(a + b)*`, nối với hậu tố cố định `ab`."
    }, {
      type: "single",
      stem: "Với `M` gồm 3 trạng thái `q₀` (khởi đầu / chưa có hậu tố `a`), `q₁` (đã có hậu tố `a`), `q₂ ∈ F` (đã có hậu tố `ab`), giá trị của `δ(q₁, a)` và `δ(q₂, a)` lần lượt là gì?",
      options: [
        { id: "a", text: "`δ(q₁, a) = q₁` và `δ(q₂, a) = q₁`", why: "Đúng: ở `q₁` gặp `a` thì ký tự cuối vẫn là `a` (giữ `q₁`, khớp `aab`); ở `q₂` gặp `a` thì bắt đầu lại hậu tố `a` (sang `q₁`, khớp `abab`)." },
        { id: "b", text: "`δ(q₁, a) = q₀` và `δ(q₂, a) = q₀`", why: "Sai: làm mất ký tự `a` vừa đọc nên xâu `aab` hay `abab` bị từ chối oan." },
        { id: "c", text: "`δ(q₁, a) = q₁` và `δ(q₂, a) = q₂`", why: "Nếu `δ(q₂, a) = q₂` thì xâu `aba` (không kết thúc bằng `ab`) bị nhận nhầm." },
        { id: "d", text: "`δ(q₁, a) = q₂` và `δ(q₂, a) = q₀`", why: "Đuôi `aa` không phải `ab`, không thể sang `q₂`." }
      ],
      answer: ["a"],
      explanation: "Bất biến trạng thái: `q₁` khi xâu đang xét kết thúc bởi `a`; `q₂` khi kết thúc bởi `ab`; `q₀` trong các trường hợp còn lại."
    }, {
      type: "single",
      stem: "Dãy trạng thái khi lần vết `baab` và `aaba` lần lượt là gì?",
      options: [
        { id: "a", text: "`baab`: `q₀ → q₀ → q₁ → q₁ → q₂` (chấp nhận); `aaba`: `q₀ → q₁ → q₁ → q₂ → q₁` (từ chối)", why: "Đúng." },
        { id: "b", text: "`baab`: `q₀ → q₀ → q₁ → q₀ → q₀` (từ chối); `aaba`: `q₀ → q₁ → q₁ → q₂ → q₂` (chấp nhận)", why: "Sai chuyển `δ(q₁, a)` và `δ(q₂, a)`." },
        { id: "c", text: "`baab`: `q₀ → q₁ → q₁ → q₁ → q₂` (chấp nhận); `aaba`: `q₀ → q₁ → q₁ → q₂ → q₀` (từ chối)", why: "Bước đầu `b` từ `q₀` phải giữ `q₀`, không sang `q₁`." },
        { id: "d", text: "`baab`: `q₀ → q₀ → q₁ → q₁ → q₂` (chấp nhận); `aaba`: `q₀ → q₁ → q₂ → q₂ → q₀` (từ chối)", why: "Tại `q₁` gặp `a` giữ `q₁`, không sang `q₂`." }
      ],
      answer: ["a"],
      explanation: "`baab` kết thúc ở `q₂ ∈ F` nên được chấp nhận; `aaba` kết thúc ở `q₁ ∉ F` nên bị từ chối."
    }],
    solution: "1. **Biểu thức chính quy:** `(a + b)*ab`.\n2. **ÔHĐ `M = (Q, Σ, δ, q₀, F)`:** `Q = {q₀, q₁, q₂}`, `Σ = {a, b}`, `q₀` là trạng thái đầu, `F = {q₂}`.\n   - `q₀`: chưa có hậu tố `a` (khởi đầu hoặc vừa đọc `b` không đứng sau `a`).\n   - `q₁`: ký tự cuối vừa đọc là `a`.\n   - `q₂`: hai ký tự cuối vừa đọc là `ab`.\n```\nδ    |  a  |  b\n-----+-----+-----\nq0   | q1  | q0\nq1   | q1  | q2\nq2   | q1  | q0\n```\n3. **Lần vết:**\n   - `baab`: `q₀ --b--> q₀ --a--> q₁ --a--> q₁ --b--> q₂ ∈ F` ⇒ **Chấp nhận**.\n   - `aaba`: `q₀ --a--> q₁ --a--> q₁ --b--> q₂ --a--> q₁ ∉ F` ⇒ **Từ chối**.\n\n**ÔHĐ trên là tối thiểu:** `q₂` là trạng thái kết thúc nên khác `q₀`, `q₁`; đọc thêm `b` thì `q₁` tới `q₂ ∈ F` còn `q₀` tới `q₀ ∉ F`, nên `q₀` khác `q₁`. Ba trạng thái đôi một phân biệt được, không gộp được nữa.",
    explanation: "**Dễ mất điểm:** từ `q₁` đọc `a` lại quay về `q₀` (sai với `aab`); từ `q₂` đọc `a` về `q₀` thay vì `q₁`; thiếu ô trong bảng chuyển.",
    ref: "Bài 5 tr.12–13, 33–34"
  }, {
    id: "ch5-tl2", type: "scenario", level: 3, essay: true, tags: ["token-kpl", "luat-tu-vung-kpl", "trang-thai-vang"],
    stem: "**Tự luận.** Cho đoạn chương trình KPL 4 dòng sau (ký tự đầu mỗi dòng ở cột 1):\n```\nProgram Demo;\nBegin (* note *\n  ok *) If a(.1.) <= -5 Then\n  c := 'Z'; If a < 0 Then End.\n```\n(1) Liệt kê đầy đủ dãy đầu ra theo định dạng `dòng-cột:LOẠI_TOKEN`.\n(2) So sánh đường đi trên ÔHĐ (tr.16) và thao tác `readChar()` khi scanner nhận ra `<=` (dòng 3) so với `<` (dòng 4).\nHãy tự làm ra giấy trước, rồi trả lời các câu kiểm tra và đối chiếu lời giải.",
    images: ["ch05-scanner"],
    parts: [{
      type: "single",
      stem: "Tổng số từ tố (token) xuất ra cho cả 4 dòng trên là bao nhiêu (không tính `TK_EOF`)?",
      options: [
        { id: "a", text: "24 token", why: "Đúng: dòng 1 có 3 (`Program`, `Demo`, `;`), dòng 2 có 1 (`Begin`), dòng 3 có 9 (`If`, `a`, `(.`, `1`, `.)`, `<=`, `-`, `5`, `Then`), dòng 4 có 11 (`c`, `:=`, `'Z'`, `;`, `If`, `a`, `<`, `0`, `Then`, `End`, `.`)." },
        { id: "b", text: "23 token", why: "Thường do gộp nhầm `-5` thành 1 token thay vì tách `SB_MINUS` và `TK_NUMBER(5)`." },
        { id: "c", text: "26 token", why: "Thường do tách nhầm `(.` hoặc `.)` hoặc đếm nhầm chữ trong chú thích." },
        { id: "d", text: "20 token", why: "Bị sót các token ở một dòng hoặc bỏ sót dấu câu." }
      ],
      answer: ["a"],
      explanation: "3 + 1 + 9 + 11 = 24 token; chú thích 2 dòng `(* note *\\n  ok *)` bị bỏ qua hoàn toàn nhưng vẫn làm tăng `lineNo` và `colNo`."
    }, {
      type: "single",
      stem: "Vị trí và loại token của `-5` trên dòng 3 là gì?",
      options: [
        { id: "a", text: "`3-22:SB_MINUS` và `3-23:TK_NUMBER(5)`", why: "Đúng: dấu `-` chỉ là phép trừ (cột 22), tiếp theo là số `5` (cột 23)." },
        { id: "b", text: "`3-22:TK_NUMBER(-5)`", why: "Sai: KPL chỉ cho phép số nguyên **không dấu** (tr.15)." },
        { id: "c", text: "`3-15:SB_MINUS` và `3-16:TK_NUMBER(5)`", why: "Sai cột: bạn đã bỏ quên không đếm các cột của phần chú thích `  ok *) ` ở đầu dòng 3." },
        { id: "d", text: "`3-22:SB_MINUS` và `3-24:TK_NUMBER(5)`", why: "`-` và `5` đứng liền nhau nên cột của `5` là `23`." }
      ],
      answer: ["a"],
      explanation: "Trên dòng 3: `  ok *) ` chiếm cột 1–8, `If` ở cột 9, `a` cột 12, `(.` cột 13, `1` cột 15, `.)` cột 16, `<=` cột 19, `-` cột 22, `5` cột 23, `Then` cột 25."
    }, {
      type: "single",
      stem: "Điểm khác nhau giữa xử lý `<=` (dòng 3) và `<` (dòng 4) trên ÔHĐ tr.16 là gì?",
      options: [
        { id: "a", text: "`<=` đi `0 → 13 → 14` (không màu vàng, gọi `readChar()` qua `=`); `<` đi `0 → 13 → 15` (màu vàng, `currentChar` đã là khoảng trắng sau `<` nên không gọi thêm `readChar()`)", why: "Đúng." },
        { id: "b", text: "`<=` đi `0 → 13 → 15` (màu vàng), còn `<` đi `0 → 13 → 14`", why: "Ngược trạng thái 14 và 15." },
        { id: "c", text: "Cả hai đều là trạng thái màu vàng nên đều không gọi `readChar()`", why: "Chỉ trạng thái `15` (`SB_LT`) mới tô màu vàng." },
        { id: "d", text: "Cả hai đều không tô vàng nên đều gọi `readChar()` ở trạng thái đích", why: "Gọi `readChar()` ở `15` sẽ nuốt mất ký tự ngay sau `<`." }
      ],
      answer: ["a"],
      explanation: "Trạng thái 14 (`SB_LE`) tiêu thụ vừa đủ 2 ký tự `<` và `=`; trạng thái 15 (`SB_LT`) đã đọc trước 1 ký tự khác `=` nên là trạng thái màu vàng.",
      ref: "Bài 5 tr.14–16, 22"
    }],
    solution: "**(1) Dãy 24 token đầy đủ:**\n```\n1-1:KW_PROGRAM        1-9:TK_IDENT(Demo)    1-13:SB_SEMICOLON\n2-1:KW_BEGIN          (bắt đầu chú thích ở 2-7)\n3-9:KW_IF             3-12:TK_IDENT(a)      3-13:SB_LSEL\n3-15:TK_NUMBER(1)     3-16:SB_RSEL          3-19:SB_LE\n3-22:SB_MINUS         3-23:TK_NUMBER(5)     3-25:KW_THEN\n4-3:TK_IDENT(c)       4-5:SB_ASSIGN         4-8:TK_CHAR('Z')\n4-11:SB_SEMICOLON     4-13:KW_IF            4-16:TK_IDENT(a)\n4-18:SB_LT            4-20:TK_NUMBER(0)     4-22:KW_THEN\n4-27:KW_END           4-30:SB_PERIOD\n```\n**(2) So sánh `<=` và `<`:**\n- Với `<=` (`3-19`): tại `0` đọc `<` (gọi `readChar()`) sang `13`, thấy `currentChar == '='` sang `14` (`SB_LE`, không tô vàng) ⇒ phải gọi `readChar()` để vượt qua `'='` rồi mới trả `SB_LE`.\n- Với `<` (`4-18`): tại `0` đọc `<` (gọi `readChar()`) sang `13`, thấy `currentChar == ' '` (`!= '='`) sang `15` (`SB_LT`, **trạng thái màu vàng**) ⇒ `currentChar` đã là khoảng trắng đứng sau `<`, **không** gọi thêm `readChar()`.",
    explanation: "**Dễ mất điểm:** ghi `<=` thành hai token; tính cột của token theo ký tự cuối thay vì ký tự đầu; ghi `-5` thành một số âm (KPL tách thành `SB_MINUS` và `TK_NUMBER`). Số trạng thái `13`, `14`, `15` lấy theo ÔHĐ trong slide.",
    ref: "Bài 5 tr.14–16, 22; 1_Scanner"
  }, {
    id: "ch5-tl3", type: "scenario", level: 4, essay: true, tags: ["code-scanner", "luat-tu-vung-kpl"],
    stem: "**Tự luận.** Một sinh viên cài đặt hai hàm `skipComment()` và `readConstChar()` như sau (trong đó chứa **3 lỗi logic** so với `1_Scanner`):\n```c\nvoid skipComment(void) {\n  readChar();\n  while (currentChar != EOF) {\n    if (currentChar == '*') {\n      readChar();\n      if (currentChar == ')') { readChar(); return; }\n      else readChar();                                 // Lỗi 1\n    } else readChar();\n  }\n  scannerError(ERR_ENDOFCOMMENT, lineNo, colNo);\n}\n\nToken *readConstChar(void) {\n  Token *token = makeToken(TK_CHAR, lineNo, colNo);\n  readChar();\n  token->string[0] = (char)currentChar;                // Lỗi 2\n  token->string[1] = '\\0';\n  readChar();\n  if (currentChar != '\\'') {\n    scannerError(ERR_INVALIDCHARCONSTANT, token->lineNo, token->colNo);\n    return token;\n  }\n  return token;                                        // Lỗi 3\n}\n```\nHãy: (1) Chỉ rõ 3 lỗi và viết một test case kích hoạt từng lỗi; (2) Viết lại bản sửa đúng hoàn chỉnh.\nTự làm ra giấy trước, rồi trả lời các câu kiểm tra và đối chiếu lời giải.",
    parts: [{
      type: "single",
      stem: "Test case nào kích hoạt **Lỗi 1** (`else readChar();` trong `skipComment`)?",
      options: [
        { id: "a", text: "`(* a **)` (chú thích đóng bằng chẵn dấu `*` trước `)`) → báo oan `ERR_ENDOFCOMMENT`", why: "Đúng: `*` đầu đọc tới `*` thứ hai, `else readChar()` nuốt luôn `*` thứ hai sang `)` và trượt qua mất dấu đóng." },
        { id: "b", text: "`(* a *)` → lặp vô hạn", why: "`(* a *)` chỉ có một `*` trước `)` nên thoát bình thường." },
        { id: "c", text: "`(* a` → không báo lỗi", why: "Vòng lặp vẫn dừng khi gặp `EOF` và vẫn gọi `ERR_ENDOFCOMMENT`." },
        { id: "d", text: "`(* *)` → báo lỗi `ERR_INVALIDSYMBOL`", why: "`(* *)` chỉ có một `*` ở cuối nên thoát bình thường." }
      ],
      answer: ["a"],
      explanation: "Bỏ dòng `else readChar();` để khi gặp `*` mà ký tự sau không phải `)`, vòng lặp kiểm tra lại chính ký tự đó (xử lý được `(**)`, `(*a**)`)."
    }, {
      type: "single",
      stem: "Test case nào phơi bày **Lỗi 2** ở `readConstChar()` (chưa kiểm `EOF`/`\\n`/`\\r` trước khi đọc)?",
      options: [
        { id: "a", text: "Cuối tệp nguồn chỉ có `'a` không đóng nháy hoặc `'` đứng ngay trước `EOF`", why: "Nếu `'` đứng ngay trước `EOF`, `readChar()` trả `EOF` (ép kiểu thành `(char)-1`), và khi có `''` hoặc `'\\n'` cũng không báo lỗi ngay trước khi đọc tiếp." },
        { id: "b", text: "`'A'` trên một dòng bình thường", why: "`'A'` hợp lệ vẫn chạy qua Lỗi 2 (nhưng lại vướng Lỗi 3!)." },
        { id: "c", text: "`'1'` trong phép gán", why: "Tương tự `'A'`, không kích hoạt Lỗi 2." },
        { id: "d", text: "`123`", why: "Số nguyên gọi `readNumber()`, không gọi `readConstChar()`." }
      ],
      answer: ["a"],
      explanation: "Phải kiểm `if (currentChar == EOF || currentChar == '\\n' || currentChar == '\\r')` ngay sau `readChar()` đầu tiên (và nếu muốn hỗ trợ `''''` như `1_Scanner` thì kiểm thêm `currentChar == '\\''`)."
    }, {
      type: "single",
      stem: "Hậu quả của **Lỗi 3** (thiếu `readChar();` trước `return token;` ở cuối `readConstChar()`) trên đầu vào `'A' + 1` là gì?",
      options: [
        { id: "a", text: "`currentChar` vẫn đang là dấu `'` đóng của `'A'`, nên lần gọi `getToken()` tiếp theo lại mở `readConstChar()` lần nữa tại chính dấu `'` đó và báo lỗi `ERR_INVALIDCHARCONSTANT`", why: "Đúng: ký tự sau `'A'` là khoảng trắng hoặc `+`, nhưng vì quên tiêu thụ dấu `'` đóng nên scanner bị trượt pha." },
        { id: "b", text: "Hàm `readConstChar()` trả về `TK_NONE` thay vì `TK_CHAR`", why: "`token->tokenType` đã đặt là `TK_CHAR` ngay từ `makeToken`." },
        { id: "c", text: "Nuốt mất dấu `+` kế tiếp", why: "Quên `readChar()` gây **đọc lặp** dấu `'`, không phải nuốt ký tự tiếp theo." },
        { id: "d", text: "Không có lỗi nào vì `getToken()` tự tiêu thụ dấu `'` đóng", why: "`getToken()` chỉ tiêu thụ 1 ký tự khi rơi vào nhánh `switch (ch)`, còn `CHAR_SINGLEQUOTE` giao hoàn toàn việc tiêu thụ cho `readConstChar()`." }
      ],
      answer: ["a"],
      explanation: "`readConstChar()` kết thúc ở trạng thái **không tô vàng** (trạng thái 33 trên ÔHĐ tr.16), nên bắt buộc phải gọi `readChar()` để vượt qua dấu `'` đóng trước khi trả `token`."
    }],
    solution: "**(1) Ba lỗi và test case kích hoạt:**\n1. **Lỗi 1 (`skipComment` dòng `else readChar();`)**: khi gặp `*` mà ký tự kế tiếp là `*` (không phải `)`), `else readChar();` nuốt luôn dấu `*` thứ hai khiến vòng lặp bỏ qua cặp đóng `*)`. **Test case:**\n```\n(* a **)\n```\n→ báo oan `ERR_ENDOFCOMMENT`.\n2. **Lỗi 2 (`readConstChar` lưu `currentChar` mà không kiểm tra)**: ký tự vừa đọc có thể là `EOF`, ký tự xuống dòng hoặc chính dấu `'`, nhưng hàm vẫn lưu làm nội dung hằng. **Test case:** dấu `'`, xuống dòng, rồi dấu `'` → bị nhận nhầm là hằng ký tự; đúng ra phải báo `ERR_INVALIDCHARCONSTANT`.\n3. **Lỗi 3 (`readConstChar` thiếu `readChar();` trước `return token;`)**: hàm trả về khi `currentChar` vẫn là dấu nháy đóng `'`, chưa đọc qua nó. **Test case:** `'A' + 1` → `getToken()` kế tiếp đọc lại dấu `'` đóng của `'A'` và báo lỗi `ERR_INVALIDCHARCONSTANT`.\n\n**(2) Bản sửa đúng:**\n```c\nvoid skipComment(void) {\n  readChar();\n  while (currentChar != EOF) {\n    if (currentChar == '*') {\n      readChar();\n      if (currentChar == ')') { readChar(); return; }\n    } else {\n      readChar();\n    }\n  }\n  scannerError(ERR_ENDOFCOMMENT, lineNo, colNo);\n}\n\nToken *readConstChar(void) {\n  Token *token = makeToken(TK_CHAR, lineNo, colNo);\n  readChar();\n  if (currentChar == EOF || currentChar == '\\n' || currentChar == '\\r') {\n    scannerError(ERR_INVALIDCHARCONSTANT, token->lineNo, token->colNo);\n    return token;\n  }\n  if (currentChar == '\\'') {\n    readChar();\n    if (currentChar != '\\'') {\n      scannerError(ERR_INVALIDCHARCONSTANT, token->lineNo, token->colNo);\n      return token;\n    }\n    token->string[0] = '\\'';\n    readChar();\n  } else {\n    token->string[0] = (char)currentChar;\n    readChar();\n  }\n  token->string[1] = '\\0';\n  if (currentChar != '\\'') {\n    scannerError(ERR_INVALIDCHARCONSTANT, token->lineNo, token->colNo);\n    return token;\n  }\n  readChar(); // vượt qua dấu nháy đóng\n  return token;\n}\n```",
    explanation: "**Cũng chấp nhận:** với Lỗi 2, test case là dấu `'` ở cuối tệp (giá trị `EOF` bị ép kiểu và lưu vào token) hoặc `''''` (`1_Scanner` đọc là hằng một dấu nháy).\n\n**Dễ mất điểm:** chỉ nêu tên lỗi mà không có test case; sửa Lỗi 1 bằng cách thêm một `readChar()` khác thay vì để vòng lặp xét lại dấu `*`.",
    ref: "Bài 5 tr.15–16, 24; 1_Scanner dòng 217–329"
  }, {
    id: "ch5-tl4", type: "scenario", level: 4, essay: true, tags: ["flex", "bieu-thuc-chinh-quy", "luat-tu-vung-kpl"],
    stem: "**Tự luận.** Viết tệp đặc tả FLEX hoàn chỉnh (đủ 3 phần ngăn cách bởi `%%`) cho một tập con của KPL gồm:\n- Từ khóa `IF`, `THEN`, `ELSE` (**không** phân biệt chữ hoa/thường);\n- Định danh (chữ cái đầu, theo sau chữ cái/chữ số, độ dài `<= 15`, dài hơn báo `ERR_IDENTTOOLONG`);\n- Số nguyên không dấu;\n- Toán tử `:=`, `:`, `<=`, `<`;\n- Chú thích `(* ... *)` (bỏ qua; nếu mở `(*` mà thiếu `*)` đến hết tệp phải báo `ERR_ENDOFCOMMENT`);\n- Bỏ khoảng trắng, tab, xuống dòng; ký tự lạ khác báo `ERR_INVALIDSYMBOL`.\nGiải thích thứ tự đặt các luật dịch.\nHãy tự làm ra giấy trước, rồi trả lời các câu kiểm tra và đối chiếu lời giải.",
    parts: [{
      type: "single",
      stem: "Trong phần luật dịch, thứ tự đặt nào sau đây là **bắt buộc** để nhận đúng từ khóa, định danh, toán tử và chú thích không đóng?",
      options: [
        { id: "a", text: "`{COMMENT}` đặt trước `\\(\\*` (báo lỗi); các từ khóa `(?i:if)`/`(?i:then)`/`(?i:else)` đặt trước `{IDENT}`; `\":=\"` trước `\":\"`; `\"<=\"` trước `\"<\"`", why: "Đúng: chú thích đóng được phải khớp trước trường hợp thiếu đóng; từ khóa phải đứng trên `{IDENT}` khi bằng độ dài; chuỗi 2 ký tự đặt trên chuỗi 1 ký tự cho rõ ràng (dù longest match đã chọn dài hơn)." },
        { id: "b", text: "`{IDENT}` đặt trước các từ khóa; `\\(\\*` đặt trước `{COMMENT}`", why: "Nếu làm vậy thì `IF` bị nhận thành `TK_IDENT`, còn mọi chú thích đều bị chặn ở `\\(\\*` báo lỗi ngay từ đầu!" },
        { id: "c", text: "Chỉ cần đặt `\"IF\"`, `\"THEN\"`, `\"ELSE\"` bình thường ở cuối tệp vì FLEX ưu tiên từ khóa", why: "FLEX không phân biệt từ khóa và định danh; thứ tự đứng sau `{IDENT}` khiến từ khóa bị che khuất, và `\"IF\"` chỉ khớp chữ hoa." },
        { id: "d", text: "Đặt `{ERROR}` (`.`) lên đầu tiên để bắt ký tự lạ trước", why: "Luật `.` ở đầu sẽ không thắng chuỗi dài hơn, nhưng với ký tự đơn như `<` hay `:` nó sẽ **che khuất** toàn bộ các luật toán tử 1 ký tự ở dưới!" }
      ],
      answer: ["a"],
      explanation: "Quy tắc chung khi viết `*.l`: (1) luật cụ thể/đặc biệt (`{COMMENT}`, từ khóa) đặt trên luật tổng quát cùng độ dài (`\\(\\*`, `{IDENT}`); (2) luật bắt lỗi ký tự bất kỳ `.` luôn đặt **cuối cùng**."
    }, {
      type: "single",
      stem: "Trong hành động của `{IDENT}`, dùng biến sẵn nào của FLEX để kiểm tra định danh dài hơn 15 ký tự?",
      options: [
        { id: "a", text: "`if (yyleng > 15) { printf(\"ERR_IDENTTOOLONG\\n\"); } else { printf(\"TK_IDENT(%s)\\n\", yytext); }`", why: "Đúng: `yyleng` giữ độ dài chuỗi vừa khớp trong `yytext`." },
        { id: "b", text: "`if (yyleng >= 15)`", why: "Sai biên: KPL cho phép độ dài **không vượt quá 15** (`15` vẫn hợp lệ)." },
        { id: "c", text: "`if (yyloc > 15)`", why: "`yyloc` là hàm tự viết cập nhật dòng/cột (tr.45), không phải biến độ dài." },
        { id: "d", text: "Đặt giới hạn `[a-zA-Z0-9]{0,14}` ngay trong regex mà không thêm hành động lỗi", why: "Nếu giới hạn regex 15 ký tự, xâu 16 ký tự sẽ bị tách thành **2 token** (`15` ký tự đầu + `1` ký tự cuối) thay vì báo `ERR_IDENTTOOLONG`!" }
      ],
      answer: ["a"],
      explanation: "Regex `{IDENT}` phải khớp **trọn** dãy chữ/số dài bất kỳ (longest match) rồi dùng `yyleng > 15` trong hành động C để báo lỗi; nếu cắt regex ở 15 ký tự sẽ làm tách sai từ tố dài thành hai token."
    }],
    solution: "```c\n%option noyywrap\n%{\n#include <stdio.h>\nint lineNo = 1, colNo = 1;\nvoid yyloc(const char *s) {\n  for (; *s; s++) { if (*s == '\\n') { lineNo++; colNo = 1; } else colNo++; }\n}\n%}\n\nDIGIT     [0-9]\nLETTER    [a-zA-Z]\nIDENT     {LETTER}({LETTER}|{DIGIT})*\nNUMBER    {DIGIT}+\nDELIM     [ \\t\\r\\n]+\nCOMMENT   \\(\\*([^*]|(\\*+[^*)]))*\\*+\\)\n\n%%\n<<EOF>>     { return 0; }\n{DELIM}     { yyloc(yytext); }\n{COMMENT}   { yyloc(yytext); }\n\\(\\*        { printf(\"%d-%d:ERR_ENDOFCOMMENT\\n\", lineNo, colNo); return 1; }\n\n(?i:if)     { printf(\"%d-%d:KW_IF\\n\", lineNo, colNo); yyloc(yytext); }\n(?i:then)   { printf(\"%d-%d:KW_THEN\\n\", lineNo, colNo); yyloc(yytext); }\n(?i:else)   { printf(\"%d-%d:KW_ELSE\\n\", lineNo, colNo); yyloc(yytext); }\n\n{IDENT}     {\n              if (yyleng > 15) printf(\"%d-%d:ERR_IDENTTOOLONG\\n\", lineNo, colNo);\n              else printf(\"%d-%d:TK_IDENT(%s)\\n\", lineNo, colNo, yytext);\n              yyloc(yytext);\n            }\n{NUMBER}    { printf(\"%d-%d:TK_NUMBER(%s)\\n\", lineNo, colNo, yytext); yyloc(yytext); }\n\":=\"        { printf(\"%d-%d:SB_ASSIGN\\n\", lineNo, colNo); yyloc(yytext); }\n\":\"         { printf(\"%d-%d:SB_COLON\\n\", lineNo, colNo); yyloc(yytext); }\n\"<=\"        { printf(\"%d-%d:SB_LE\\n\", lineNo, colNo); yyloc(yytext); }\n\"<\"         { printf(\"%d-%d:SB_LT\\n\", lineNo, colNo); yyloc(yytext); }\n.           { printf(\"%d-%d:ERR_INVALIDSYMBOL\\n\", lineNo, colNo); yyloc(yytext); }\n%%\n\nint main(void) {\n  yylex();\n  return 0;\n}\n```\n**Giải thích thứ tự luật:**\nFLEX chọn luật khớp được xâu **dài nhất**; nếu hai luật khớp dài bằng nhau thì chọn luật viết **trước**.\n1. `{COMMENT}` và `\\(\\*`: chú thích đóng đủ luôn dài hơn 2 ký tự nên `{COMMENT}` thắng. Chỉ khi thiếu `*)` đến hết tệp thì `{COMMENT}` không khớp, khi đó `\\(\\*` khớp và báo `ERR_ENDOFCOMMENT`. Tương tự, `:=` thắng `:` và `<=` thắng `<` nhờ dài hơn.\n2. `(?i:if)`, `(?i:then)`, `(?i:else)` đặt **trước** `{IDENT}`: vì với `if`, cả hai luật khớp cùng độ dài 2 nên luật đứng trên thắng; còn với `if1` (độ dài 3), `{IDENT}` dài hơn vẫn thắng nhờ **longest match**.\n3. Luật `.` đặt **cuối cùng** để chỉ bắt những ký tự không khớp bất kỳ token hợp lệ nào phía trên.",
    explanation: "**Dễ mất điểm:** đặt `{IDENT}` trước các từ khóa (khi đó `IF` thành định danh); viết chú thích là `\"(*\".*\"*)\"` (nuốt từ chú thích đầu tới chú thích cuối trên dòng và không qua được xuống dòng); thiếu một trong hai dấu `%%`.",
    ref: "Bài 5 tr.15, 38–47"
  }, {
    id: "ch5-tl5", type: "scenario", level: 3, adv: true, ext: "part", essay: true, tags: ["nang-cao", "otomat-huu-han", "ohd", "bieu-thuc-chinh-quy", "toi-thieu-hoa"],
    stem: "**Tự luận 5 (ÔHĐ theo ý nghĩa trạng thái).** Cho `L` gồm các xâu trên `Σ = {a, b}` có **số chữ `a` chẵn** (kể cả 0) và **kết thúc bằng `b`**.\n(1) Dựng ÔHĐ đầy đủ nhận `L`; ghi ý nghĩa của từng trạng thái.\n(2) Viết biểu thức chính quy cho `L`.\n(3) Giải thích vì sao không có ÔHĐ đầy đủ nào ít trạng thái hơn.\n(4) Từ ÔHĐ ở (1), suy ra ÔHĐ nhận phần bù của `L`.\nHãy tự làm ra giấy trước, rồi trả lời các câu kiểm tra và đối chiếu lời giải.\n\n**Thang điểm (10):** (1) 4; (2) 3; (3) 2; (4) 1.",
    parts: [{
      type: "single",
      stem: "(1) Gọi `q₂` là trạng thái \"đã đọc số lẻ chữ `a`\", `q₀` là \"số `a` chẵn, chưa kết thúc bằng `b`\", `q₁` là \"số `a` chẵn, kết thúc bằng `b`\". `δ(q₂, a)` và `δ(q₂, b)` là gì?",
      options: [
        { id: "a", text: "`q₀` và `q₂`", why: "Đúng: thêm `a` thì số `a` thành chẵn và xâu kết thúc bằng `a`; thêm `b` thì số `a` vẫn lẻ." },
        { id: "b", text: "`q₁` và `q₂`", why: "Sai: sau khi đọc `a`, xâu kết thúc bằng `a`, không phải `b`." },
        { id: "c", text: "`q₀` và `q₁`", why: "Sai: đọc `b` không làm số `a` thành chẵn." },
        { id: "d", text: "`q₂` và `q₀`", why: "Sai: đọc `a` phải đổi tính chẵn lẻ, đọc `b` thì không." }
      ],
      answer: ["a"],
      explanation: "Khi số `a` còn lẻ thì chưa cần nhớ ký tự cuối: kiểu gì cũng phải đọc thêm một `a` nữa."
    }, {
      type: "single",
      stem: "(2) Biểu thức chính quy nào biểu diễn đúng `L`?",
      options: [
        { id: "a", text: "`(b + ab*a)*b`", why: "Đúng: mỗi khối là một `b` hoặc một cặp `a` (giữa có thể có `b`), cuối cùng là `b`." },
        { id: "b", text: "`(b + aa)*b`", why: "Sai: hai chữ `a` phải đứng liền nhau, thiếu `abab`." },
        { id: "c", text: "`(b*ab*a)*b`", why: "Sai: khi không có `a` thì chỉ nhận đúng `b`, thiếu `bb`." },
        { id: "d", text: "`(b + ab*a)*`", why: "Sai: nhận cả `ε` và `aa`, không kết thúc bằng `b`." }
      ],
      answer: ["a"],
      explanation: "`b*(ab*ab*)*b` cũng đúng."
    }, {
      type: "single",
      stem: "(3) Xâu nào phân biệt `q₀` với `q₂` (đọc từ hai trạng thái đó thì đúng một bên tới trạng thái kết thúc)?",
      options: [
        { id: "a", text: "`b`", why: "Đúng: `δ(q₀, b) = q₁ ∈ F`, còn `δ(q₂, b) = q₂ ∉ F`." },
        { id: "b", text: "`ε`", why: "Sai: cả hai đều không phải trạng thái kết thúc." },
        { id: "c", text: "`a`", why: "Sai: tới `q₂` và `q₀`, cả hai đều không kết thúc." },
        { id: "d", text: "Không có xâu nào", why: "Sai: nếu vậy thì gộp được hai trạng thái, nhưng `b` đã phân biệt chúng." }
      ],
      answer: ["a"],
      explanation: "Ba trạng thái đôi một phân biệt được nên không gộp được cặp nào."
    }],
    solution: "**(1)**\n```\n                                  a    b\nq0  số a chẵn, chưa kết thúc b    q2   q1\nq1  số a chẵn, kết thúc b         q2   q1\nq2  số a lẻ                       q0   q2\n```\nTrạng thái đầu `q0`, `F = {q1}`.\n\n**(2)** `(b + ab*a)*b`. Phần trong ngoặc là các đoạn đưa ÔHĐ từ số `a` chẵn về số `a` chẵn: một chữ `b`, hoặc hai chữ `a` với các chữ `b` ở giữa. Chữ `b` cuối bảo đảm xâu kết thúc bằng `b`.\n\n**(3)** Hai trạng thái phân biệt được nếu có một xâu đưa trạng thái này tới `F` còn trạng thái kia thì không.\n- `ε` phân biệt `q1` với `q0` và `q2`, vì chỉ `q1 ∈ F`.\n- `b` phân biệt `q0` với `q2`, vì `δ(q0, b) = q1 ∈ F` còn `δ(q2, b) = q2 ∉ F`.\nBa xâu `ε`, `b`, `a` đưa ôtômat tới ba trạng thái đôi một phân biệt được, nên ÔHĐ đầy đủ nào nhận `L` cũng cần ít nhất 3 trạng thái.\n\n**(4)** Giữ nguyên `δ`, đổi `F` thành `{q0, q2}`. Làm được vì ÔHĐ **đầy đủ**: mỗi xâu dừng ở đúng một trạng thái.",
    explanation: "**Cũng chấp nhận:** (1) ÔHĐ 4 trạng thái (tách trạng thái lẻ theo ký tự cuối), miễn ở (3) nói rằng hai trạng thái lẻ gộp được; (2) `b*(ab*ab*)*b` hoặc biểu thức tương đương khác; (3) xâu phân biệt khác.\n\n**Sai hay gặp:** chỉ dùng 2 trạng thái chẵn/lẻ (nhận nhầm `ε`, `aa`); viết `(b + aa)*b` (thiếu `abab`).\n\n**Mở rộng ngoài slide:** lập luận tối thiểu ở (3) và phần bù ở (4). Theo dạng Stanford CS143 (WA1 2010, bài 1–2); ngôn ngữ mới.",
    ref: "Bài 5 tr.12–13, 33–34"
  }, {
    id: "ch5-tl6", type: "scenario", level: 4, adv: true, essay: true, tags: ["nang-cao", "flex", "code-scanner", "trang-thai-vang", "mo-rong-scanner"],
    stem: "**Tự luận 6 (Thêm hằng xâu vào KPL).** Hằng xâu nằm giữa hai dấu `\"`, có thể rỗng, không được xuống dòng. Muốn có dấu `\"` trong nội dung thì viết hai dấu liền nhau `\"\"`. Ví dụ `\"a\"\"b\"` là **một** hằng có nội dung `a\"b` (dài 3).\n(1) Viết hai luật FLEX: một cho hằng xâu đúng, một để báo lỗi hằng xâu chưa đóng.\n(2) Vẽ ÔHĐ nhận hằng xâu và chỉ ra trạng thái màu vàng.\n(3) Viết phần thân hàm `readString()` theo kiểu `1_Scanner`; không cần lưu nội dung, chỉ đếm độ dài vào `n`.\n(4) Cho biết kết quả với `\"\"`, `\"a\"\"b\"`, `\"a\" \"b\"`, và `\"a\"\"` (sau đó hết tệp).\nHãy tự làm ra giấy trước, rồi trả lời các câu kiểm tra và đối chiếu lời giải.\n\n**Thang điểm (10):** (1) 3; (2) 2; (3) 3; (4) 2.",
    parts: [{
      type: "single",
      stem: "(1) Mẫu FLEX nào khớp đúng một hằng xâu?",
      options: [
        { id: "a", text: "`\\\"([^\"\\n]|\\\"\\\")*\\\"`", why: "Đúng: nội dung gồm ký tự thường hoặc cặp `\"\"`." },
        { id: "b", text: "`\\\".*\\\"`", why: "Sai: khớp dài nhất sẽ nuốt `\"a\" \"b\"` thành một hằng." },
        { id: "c", text: "`\\\"[^\"\\n]*\\\"`", why: "Sai: tách `\"a\"\"b\"` thành hai hằng `\"a\"` và `\"b\"`." },
        { id: "d", text: "`\\\"([^\"]|\\\"\\\")*\\\"`", why: "Sai: `[^\"]` khớp cả ký tự xuống dòng." }
      ],
      answer: ["a"],
      explanation: "Luật báo lỗi là chính mẫu đó bỏ dấu `\"` đóng: `\\\"([^\"\\n]|\\\"\\\")*`."
    }, {
      type: "single",
      stem: "(3) Sau khi gặp dấu `\"` trong nội dung, hàm gọi `readChar()` và thấy ký tự kế tiếp **không phải** `\"`. Phải làm gì?",
      options: [
        { id: "a", text: "Trả từ tố ngay, không gọi thêm `readChar()`", why: "Đúng: đây là trạng thái màu vàng, `currentChar` đã là ký tự đầu của từ tố sau." },
        { id: "b", text: "Gọi `readChar()` rồi trả từ tố", why: "Sai: với `\"a\";` sẽ mất dấu `;`." },
        { id: "c", text: "Báo lỗi hằng xâu chưa đóng", why: "Sai: dấu `\"` vừa đọc chính là dấu đóng." },
        { id: "d", text: "Tăng `n` rồi đọc tiếp nội dung", why: "Sai: đó là việc khi ký tự kế tiếp **là** `\"`." }
      ],
      answer: ["a"],
      explanation: "Chỉ biết một dấu `\"` là dấu đóng sau khi nhìn thêm một ký tự."
    }, {
      type: "single",
      stem: "(4) Kết quả với `\"a\"\"` (sau đó hết tệp)?",
      options: [
        { id: "a", text: "Lỗi hằng xâu chưa đóng", why: "Đúng: `\"\"` là một dấu nháy trong nội dung, sau đó hết tệp mà chưa có dấu đóng." },
        { id: "b", text: "Hằng `\"a\"`, rồi lỗi ở dấu `\"` cuối", why: "Sai: hai dấu liền nhau luôn được ghép thành một dấu trong nội dung." },
        { id: "c", text: "Một hằng dài 1", why: "Sai: còn dư một dấu nháy, không thể bỏ qua." },
        { id: "d", text: "Một hằng dài 2", why: "Sai: nội dung `a\"` dài 2 nhưng thiếu dấu đóng." }
      ],
      answer: ["a"],
      explanation: "Với FLEX: luật đúng khớp 3 ký tự `\"a\"`, luật báo lỗi khớp cả 4 ký tự nên thắng."
    }],
    solution: "**(1)**\n```\n\\\"([^\"\\n]|\\\"\\\")*\\\"    { /* hằng xâu */ }\n\\\"([^\"\\n]|\\\"\\\")*      { /* lỗi: chưa đóng */ }\n```\nThứ tự hai luật không quan trọng: luật đầu khớp xâu có số dấu `\"` chẵn, luật sau khớp xâu có số dấu `\"` lẻ, nên không bao giờ dài bằng nhau.\n\n**(2)**\n```\n0 --\"--> 1\n1 --ký tự khác--> 1\n1 --\"--> 2\n1 --xuống dòng, EOF--> 4   (lỗi)\n2 --\"--> 1                 (cặp \"\" trong nội dung)\n2 --ký tự khác, EOF--> 3   (màu vàng: trả hằng xâu)\n```\n**(3)**\n```c\nint n = 0;\nreadChar();                          /* bỏ dấu \" mở */\nfor (;;) {\n  if (currentChar == EOF || currentChar == '\\n') {\n    /* báo lỗi chưa đóng */\n    return token;\n  }\n  if (currentChar == '\"') {\n    readChar();\n    if (currentChar != '\"') break;   /* hết hằng, không readChar() nữa */\n  }\n  n++;\n  readChar();\n}\n```\n**(4)**\n- `\"\"`: một hằng xâu rỗng, độ dài 0.\n- `\"a\"\"b\"`: **một** hằng xâu, nội dung `a\"b`, độ dài 3.\n- `\"a\" \"b\"`: **hai** hằng xâu, mỗi hằng dài 1, vì khoảng trắng tách chúng ra.\n- `\"a\"\"` rồi hết tệp: hai dấu `\"\"` được hiểu là một dấu `\"` trong nội dung, sau đó gặp `EOF` nên báo lỗi hằng xâu chưa đóng.",
    explanation: "**Cũng chấp nhận:** dùng start condition trong FLEX; gộp trạng thái 2 và 3 nếu nói rõ không gọi `readChar()` khi trả từ tố; vòng lặp viết khác nhưng đúng cả bốn ca.\n\n**Sai hay gặp:** `\\\".*\\\"` nuốt hai hằng thành một; gọi thừa `readChar()` trước khi trả; thấy dấu `\"` thứ hai là trả ngay.\n\nCâu do Claude soạn; mẫu FLEX chạy bằng FLEX 2.6.4, hàm chạy trong `1_Scanner` đã sửa.",
    ref: "Bài 5 tr.15–16, 22, 39–46; 1_Scanner"
  },

  /* ---- Câu cơ bản bổ sung (mức 1–2), thiết kế: design/ch05-co-ban.md ---- */
  {
    id: "ch5-q40", type: "single", level: 1, tags: ["otomat-huu-han"],
    stem: "Ôtômat hữu hạn thay đổi trạng thái căn cứ vào những gì?",
    options: [
      { id: "a", text: "Trạng thái hiện hành và tín hiệu điều khiển", why: "Đúng như trang 6." },
      { id: "b", text: "Trạng thái hiện hành và nội dung của một stack", why: "Ôtômat hữu hạn không có stack." },
      { id: "c", text: "Toàn bộ xâu vào đã đọc từ đầu", why: "Ôtômat chỉ nhớ trạng thái, không nhớ lại cả xâu." },
      { id: "d", text: "Số lượng trạng thái kết thúc", why: "Trạng thái kết thúc chỉ dùng để quyết định đoán nhận." }
    ],
    answer: ["a"],
    explanation: "Với bộ phân tích từ vựng, tín hiệu điều khiển là ký tự vừa đọc.",
    ref: "Bài 5 tr.6"
  }, {
    id: "ch5-q41", type: "single", level: 1, tags: ["otomat-huu-han"],
    stem: "Trong sơ đồ trạng thái, **trạng thái kết thúc** được vẽ thế nào?",
    options: [
      { id: "a", text: "Vòng tròn kép", why: "Đúng như trang 10." },
      { id: "b", text: "Mũi tên có nhãn “đầu”", why: "Đó là dấu hiệu của trạng thái đầu." },
      { id: "c", text: "Cung quay về chính nó", why: "Cung này chỉ nói ôtômat giữ nguyên trạng thái." },
      { id: "d", text: "Nút không có cung nào đi ra", why: "Trạng thái kết thúc vẫn có thể có cung đi ra, như `q3` ở trang 13." }
    ],
    answer: ["a"],
    explanation: "Đọc hết xâu vào và dừng ở vòng tròn kép thì xâu được đoán nhận.",
    ref: "Bài 5 tr.10"
  }, {
    id: "ch5-q42", type: "single", level: 1, tags: ["ohd"],
    stem: "Hàm chuyển trạng thái `δ` của ÔHĐ cho biết điều gì?",
    options: [
      { id: "a", text: "Trạng thái mới, khi biết trạng thái hiện tại và ký hiệu vào", why: "Đúng: `δ : Σ × Q → Q`." },
      { id: "b", text: "Ký hiệu vào tiếp theo, khi biết trạng thái hiện tại", why: "Ký hiệu vào do xâu quyết định, không do ôtômat." },
      { id: "c", text: "Tập trạng thái kết thúc, khi biết trạng thái đầu", why: "Tập này là thành phần `F`, được cho sẵn." },
      { id: "d", text: "Số ký hiệu còn lại trên xâu vào", why: "Ôtômat không đếm số ký hiệu còn lại." }
    ],
    answer: ["a"],
    explanation: "Mỗi ô trong bảng chuyển là một giá trị của `δ`.",
    ref: "Bài 5 tr.12"
  }, {
    id: "ch5-q43", type: "single", level: 2, tags: ["ohd"],
    stem: "Trong một sơ đồ trạng thái, từ trạng thái `p` có **hai** cung cùng nhãn `a` tới hai trạng thái khác nhau. Kết luận nào đúng?",
    options: [
      { id: "a", text: "Đây không phải ÔHĐ", why: "Đúng: mỗi ký hiệu chỉ được có tối đa một cung đi ra từ mỗi trạng thái." },
      { id: "b", text: "Đây là ÔHĐ có hai trạng thái kết thúc", why: "Số cung không cho biết trạng thái nào là kết thúc." },
      { id: "c", text: "Đây là ÔHĐ chưa tối thiểu", why: "Đã vi phạm điều kiện đơn định thì chưa phải ÔHĐ." },
      { id: "d", text: "Đây không phải ôtômat hữu hạn", why: "Vẫn là ôtômat hữu hạn, loại không đơn định." }
    ],
    answer: ["a"],
    explanation: "Đơn định nghĩa là biết trạng thái và ký hiệu thì biết ngay bước đi tiếp.",
    ref: "Bài 5 tr.10–12"
  }, {
    id: "ch5-q44", type: "single", level: 2, tags: ["ohd"],
    stem: "ÔHĐ ở trang 13 có `F = {q3}` và hàm chuyển:\n```\n     a    b\nq0   q1   q0\nq1   q2   q0\nq2   q3   q0\nq3   q3   q3\n```\nĐọc hết xâu `abaa`, ôtômat ở đâu và xâu có được đoán nhận không?",
    images: ["ch05-aaa"],
    options: [
      { id: "a", text: "Ở `q2`, không được đoán nhận", why: "Đúng: q0 → q1 → q0 → q1 → q2." },
      { id: "b", text: "Ở `q3`, được đoán nhận", why: "Xâu có ba chữ `a` nhưng không liên tiếp." },
      { id: "c", text: "Ở `q1`, không được đoán nhận", why: "Đọc thiếu chữ `a` cuối." },
      { id: "d", text: "Ở `q2`, được đoán nhận", why: "`q2` không thuộc `F`." }
    ],
    answer: ["a"],
    explanation: "Gặp `b` khi chưa tới `q3` thì ôtômat phải đếm lại từ đầu.",
    ref: "Bài 5 tr.13"
  }, {
    id: "ch5-q45", type: "single", level: 1, tags: ["token-kpl"],
    stem: "Bộ phân tích từ vựng in ra `3-4:SB_PERIOD`. Dòng này nghĩa là gì?",
    options: [
      { id: "a", text: "Dấu chấm ở dòng 3, cột 4", why: "Đúng: `End.` ở dòng 3 có dấu chấm tại cột 4." },
      { id: "b", text: "Dấu chấm ở dòng 4, cột 3", why: "Đảo thứ tự: số dòng đứng trước." },
      { id: "c", text: "Dấu chấm phẩy ở dòng 3, cột 4", why: "Dấu chấm phẩy là `SB_SEMICOLON`." },
      { id: "d", text: "Từ tố thứ 3, dài 4 ký tự", why: "Hai số là vị trí, không phải số thứ tự và độ dài." }
    ],
    answer: ["a"],
    explanation: "Dạng chung ở trang 14 là `dòng-cột:LOẠI`, định danh thì ghi thêm tên trong ngoặc.",
    ref: "Bài 5 tr.14"
  }, {
    id: "ch5-q46", type: "table", level: 2, mode: "text", tags: ["luat-tu-vung-kpl"],
    stem: "Theo luật từ vựng KPL ở trang 15, hai cách viết sau có được coi là **như nhau** không? Gõ `CUNG` = như nhau, `KHAC` = khác nhau.",
    lookup: ["ch05-luat"],
    corner: "Hai cách viết", cols: ["Kết quả"],
    rows: ["Begin và BEGIN", "Tong và TONG", "while và WhiLe", "a1 và A1"],
    answer: { "0|0": "CUNG", "1|0": "KHAC", "2|0": "CUNG", "3|0": "KHAC" },
    explanation: "Từ khóa không phân biệt chữ hoa, chữ thường; định danh thì có phân biệt.",
    ref: "Bài 5 tr.15"
  }, {
    id: "ch5-q47", type: "multi", level: 2, partial: true, tags: ["luat-tu-vung-kpl"],
    stem: "Những tên nào là **định danh hợp lệ** của KPL?",
    options: [
      { id: "a", text: "`x9`", why: "Bắt đầu bằng chữ cái, sau đó là chữ số." },
      { id: "b", text: "`Tong2So`", why: "Chỉ gồm chữ cái và chữ số, dài 7." },
      { id: "c", text: "`9x`", why: "Bắt đầu bằng chữ số." },
      { id: "d", text: "`tong_2`", why: "Dấu gạch dưới không thuộc chữ cái hay chữ số." },
      { id: "e", text: "`SoLuongSinhVienK66`", why: "Dài 18 ký tự, vượt quá 15." }
    ],
    answer: ["a", "b"],
    explanation: "Ba điều kiện: bắt đầu bằng chữ cái, chỉ có chữ cái và chữ số, dài không quá 15.",
    ref: "Bài 5 tr.15"
  }, {
    id: "ch5-q48", type: "single", level: 1, tags: ["code-scanner", "otomat-huu-han"],
    stem: "Mỗi khi đoán nhận xong **một** từ tố, ôtômat của bộ phân tích từ vựng KPL làm gì?",
    options: [
      { id: "a", text: "Quay về trạng thái 0", why: "Đúng như trang 16." },
      { id: "b", text: "Dừng hẳn và trả về cả dãy từ tố", why: "Chương trình còn từ tố khác nên phải làm tiếp." },
      { id: "c", text: "Đọc lại xâu vào từ đầu", why: "Đầu đọc chỉ đi tiếp." },
      { id: "d", text: "Giữ nguyên trạng thái vừa kết thúc", why: "Từ tố mới phải bắt đầu từ trạng thái đầu." }
    ],
    answer: ["a"],
    explanation: "Trong mã ở trang 20, đó là lệnh `state = 0` ở đầu mỗi vòng lặp.",
    ref: "Bài 5 tr.16"
  }, {
    id: "ch5-q49", type: "multi", level: 1, partial: true, tags: ["code-scanner"],
    stem: "Trang 17 nêu những việc nào khi **cài đặt** bộ phân tích từ vựng?",
    options: [
      { id: "a", text: "Phân loại ký tự", why: "Có trên trang 17." },
      { id: "b", text: "Chọn cấu trúc dữ liệu phù hợp cho token", why: "Có trên trang 17." },
      { id: "c", text: "Nhận biết các từ tố bằng mô hình ÔHĐ", why: "Có trên trang 17." },
      { id: "d", text: "Dựng cây phân tích cú pháp", why: "Việc của bộ phân tích cú pháp." },
      { id: "e", text: "Kiểm tra định danh đã khai báo chưa", why: "Việc của pha phân tích ngữ nghĩa." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Ba việc này ứng với `CharCode` (tr.18), kiểu từ tố (tr.19) và `getToken` (tr.20–24).",
    ref: "Bài 5 tr.17"
  }, {
    id: "ch5-q50", type: "table", level: 1, mode: "text", tags: ["code-scanner"],
    stem: "Mỗi ký tự sau được xếp vào mã nào của `CharCode`? Gõ `LETTER`, `DIGIT`, `SPACE` hoặc `UNKNOWN` (bỏ phần `CHAR_`).",
    corner: "Ký tự", cols: ["Mã"],
    rows: ["Ký tự k", "Ký tự 7", "Dấu cách", "Ký tự @"],
    answer: { "0|0": "LETTER", "1|0": "DIGIT", "2|0": "SPACE", "3|0": "UNKNOWN" },
    explanation: "`CHAR_UNKNOWN` dành cho ký tự không được phép có mặt trong chương trình.",
    ref: "Bài 5 tr.18"
  }, {
    id: "ch5-q51", type: "single", level: 2, tags: ["code-scanner"],
    stem: "Slide dùng **tìm kiếm nhị phân** để tra từ khóa. Muốn vậy, bảng từ khóa phải thế nào?",
    options: [
      { id: "a", text: "Được sắp xếp theo thứ tự", why: "Đúng: tìm kiếm nhị phân dựa vào thứ tự để bỏ một nửa bảng." },
      { id: "b", text: "Có số từ khóa là lũy thừa của 2", why: "Tìm kiếm nhị phân dùng được với số phần tử bất kỳ." },
      { id: "c", text: "Chỉ chứa từ khóa dài bằng nhau", why: "Vẫn so sánh được các từ dài ngắn khác nhau." },
      { id: "d", text: "Chứa cả các định danh đã gặp", why: "Định danh được nhận ra khi **không** tìm thấy trong bảng." }
    ],
    answer: ["a"],
    explanation: "Tìm thấy thì từ tố là từ khóa đó; không thấy thì là định danh.",
    ref: "Bài 5 tr.25"
  }, {
    id: "ch5-q52", type: "table", level: 1, mode: "text", tags: ["flex"],
    stem: "Ghép mỗi mô tả với tên trong quy trình dùng FLEX. Gõ `LUAT` = tệp `*.l`, `MAC` = tệp `lex.yy.c`, `HAM` = `yylex()`, `EXE` = `scanner.exe`.",
    corner: "Mô tả", cols: ["Tên"],
    rows: ["Tệp người dùng viết để mô tả từ vựng", "Tệp mã C do FLEX sinh ra", "Hàm phân tích nằm trong tệp mã C đó", "Chương trình đọc tệp nguồn và đưa ra dãy từ tố"],
    answer: { "0|0": "LUAT", "1|0": "MAC", "2|0": "HAM", "3|0": "EXE" },
    explanation: "FLEX chỉ sinh mã C; phải dịch tiếp bằng trình biên dịch C mới có chương trình chạy được.",
    ref: "Bài 5 tr.35–38"
  }, {
    id: "ch5-q53", type: "single", level: 1, tags: ["flex"],
    stem: "Mỗi **luật dịch** trong tệp FLEX gồm hai phần nào?",
    options: [
      { id: "a", text: "Một biểu thức chính quy và một đoạn mã C", why: "Đúng: khớp biểu thức thì chạy đoạn mã." },
      { id: "b", text: "Một trạng thái và một ký hiệu vào", why: "Đó là đầu vào của hàm chuyển trong ôtômat." },
      { id: "c", text: "Một ký hiệu không kết thúc và một vế phải", why: "Đó là luật của văn phạm." },
      { id: "d", text: "Một từ khóa và số thứ tự của nó", why: "Đó là một dòng của bảng từ khóa." }
    ],
    answer: ["a"],
    explanation: "Viết dưới dạng `p {hành động}`.",
    ref: "Bài 5 tr.35, 39"
  }, {
    id: "ch5-q54", type: "single", level: 2, tags: ["bieu-thuc-chinh-quy", "flex"],
    stem: "Biểu thức `[0-9]+` khớp **trọn vẹn** xâu nào?",
    options: [
      { id: "a", text: "`007`", why: "Đúng: ba chữ số, biểu thức không cấm số 0 ở đầu." },
      { id: "b", text: "`-7`", why: "Dấu trừ không thuộc `[0-9]`." },
      { id: "c", text: "`3.5`", why: "Dấu chấm không thuộc `[0-9]`." },
      { id: "d", text: "Xâu rỗng", why: "Dấu `+` yêu cầu ít nhất một chữ số." }
    ],
    answer: ["a"],
    explanation: "`[0-9]` là một chữ số, `+` trong FLEX là lặp từ một lần trở lên.",
    ref: "Bài 5 tr.42"
  }, {
    id: "ch5-q55", type: "single", level: 2, tags: ["luat-tu-vung-kpl", "flex"],
    stem: "Định nghĩa `IDENT` ở trang 42 là `[a-zA-Z][a-zA-Z0-9]*`. Luật nào về định danh KPL **chưa** được biểu thức này thể hiện?",
    options: [
      { id: "a", text: "Độ dài không vượt quá 15", why: "Đúng: dấu `*` cho phép dài tùy ý." },
      { id: "b", text: "Bắt đầu bằng chữ cái", why: "Phần `[a-zA-Z]` đầu tiên đã thể hiện." },
      { id: "c", text: "Có thể chứa chữ số", why: "Phần `0-9` trong cặp ngoặc thứ hai đã thể hiện." },
      { id: "d", text: "Dùng được cả chữ hoa và chữ thường", why: "Hai khoảng `a-z` và `A-Z` đã thể hiện." }
    ],
    answer: ["a"],
    explanation: "Độ dài phải được kiểm tra thêm, chẳng hạn trong đoạn mã C của luật.",
    ref: "Bài 5 tr.15, 42"
  }, {
    id: "ch5-q56", type: "single", level: 2, tags: ["bieu-thuc-chinh-quy"],
    stem: "Biểu thức chính quy `(a + b)c` biểu diễn tập nào?",
    options: [
      { id: "a", text: "`{ac, bc}`", why: "Đúng: chọn `a` hoặc `b`, rồi ghép với `c`." },
      { id: "b", text: "`{a, bc}`", why: "Đó là tập của `a + (bc)`." },
      { id: "c", text: "`{abc}`", why: "Coi `+` là phép ghép." },
      { id: "d", text: "`{ac, bc, abc}`", why: "Dấu `+` chỉ chọn **một** trong hai, không lấy cả hai." }
    ],
    answer: ["a"],
    explanation: "Trong định nghĩa ở trang 33, `+` là phép hợp, viết liền là phép ghép.",
    ref: "Bài 5 tr.33"
  }, {
    id: "ch5-q57", type: "multi", level: 2, partial: true, tags: ["bieu-thuc-chinh-quy"],
    stem: "Những xâu nào thuộc tập biểu diễn bởi `(ab)*`?",
    options: [
      { id: "a", text: "`ε`", why: "Lặp 0 lần." },
      { id: "b", text: "`ab`", why: "Lặp một lần." },
      { id: "c", text: "`abab`", why: "Lặp hai lần." },
      { id: "d", text: "`aabb`", why: "Đây là lặp riêng `a` rồi lặp riêng `b`." },
      { id: "e", text: "`aba`", why: "Phần cuối `a` chưa đủ một lần `ab`." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Dấu `*` áp dụng cho cả nhóm `ab`, không phải cho từng ký hiệu.",
    ref: "Bài 5 tr.33"
  }]
});
