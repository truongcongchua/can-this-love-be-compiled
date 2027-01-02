/* Bài 9 – Phương pháp đệ quy trên xuống (Slides/unit9.pdf, 20 trang).
   Thiết kế: design/ch09.md (đã duyệt 16/12/2026), độ phủ: design/ch09-coverage.md.
   Câu cơ bản bổ sung từ q40: design/ch09-co-ban.md (đã duyệt 30/12/2026), kiểm: web/tools/check-co-ban.js.
   adv: true là câu thuộc phần nâng cao, không nằm trong phần luyện mặc định.
   Đề nâng cao q31–q39, tl5, tl6: design/ch09-nang-cao.md (đã duyệt 22/12/2026).
   Kiểm chứng tính toán & mô phỏng parser: web/tools/check-ch09.js.
   Ghi chú: Nội dung và câu hỏi do AI biên soạn dựa trên slide và code bài thực hành
   2_Parser/parser_a1bbf2_80pts.c, cần đối chiếu với slide môn học khi ôn thi.
   Quy ước: "→" luật sinh, "⇒" suy dẫn một bước, "⇒*" nhiều bước, "ε" xâu rỗng.
   Câu essay: true là bài tự luận từng bước (lời giải đầy đủ ở explanation). */

DATA.add({
  id: 9,
  title: "Phương pháp đệ quy trên xuống",
  summary: "Từ văn phạm LL(1) / sơ đồ cú pháp sang tập thủ tục đệ quy C; bất biến lookAhead; hàm scan(), eat(); xử lý nhánh ε bằng FOLLOW; nhân tử trái LL(2); đệ quy BNF vs vòng lặp while.",
  notes: [{
    title: "K1. Đặc điểm và cấu trúc bộ phân tích đệ quy trên xuống",
    body: "**Định nghĩa (tr.2–4).** Phương pháp phân tích cú pháp **đệ quy trên xuống** (recursive descent) xây dựng bộ phân tích gồm một tập thủ tục (hàm C), trong đó **mỗi thủ tục ứng với một ký hiệu không kết thúc** (hoặc một sơ đồ cú pháp) và hướng tới một đích kiểm tra cú pháp hết một đoạn tương ứng trong văn bản nguồn.\n\n**Đặc điểm phạm vi:**\n- Dùng để phân tích cú pháp cho các văn phạm **`LL(1)`**.\n- Có thể mở rộng cho văn phạm **`LL(k)`**, nhưng việc tính toán phức tạp.\n- Dùng để phân tích các văn phạm khác (đặc biệt văn phạm **đệ quy trái**) có thể dẫn đến **lặp vô hạn**.\n- Không cần cấp phát stack ký hiệu và bảng phân tích `M` tường minh như Bài 7: **ngăn xếp lời gọi hàm** của ngôn ngữ lập trình đóng vai trò stack, còn các lệnh `if`/`switch` đóng vai trò tra bảng.\n\n**Ví dụ (tr.3).** Khi triển khai `<Expression>` có thể gặp `<Term>`, rồi gặp `<Factor>`, rồi trong `( <Expression> )` lại gọi quay về `<Expression>`: các thủ tục gọi lẫn nhau hoặc gọi trực tiếp/gián tiếp tới chính nó. Nhưng nếu áp dụng trực tiếp cho `E → E + T | T`, `compileE()` chưa đọc token nào đã gọi lại `compileE()` ⇒ tràn call stack.\n\n**Tóm tắt.** Đệ quy trên xuống biến mỗi ký hiệu không kết thúc thành một thủ tục, thích hợp cho `LL(1)`, dùng ngăn xếp lời gọi hàm để kiểm tra đệ quy trực tiếp/gián tiếp và bị lặp vô hạn nếu văn phạm còn đệ quy trái.\n\n**Tự kiểm tra:** `ch9-q01`, `ch9-q06`.",
    pitfalls: [
      "Tưởng đệ quy trên xuống chạy được trực tiếp trên văn phạm đệ quy trái — thực chất phải khử đệ quy trái (hoặc chuyển sang vòng lặp theo sơ đồ) trước.",
      "Tưởng phương pháp đệ quy xuống bắt buộc phải tự cài đặt mảng stack `#` và bảng hai chiều `M` như Bài 7."
    ],
    ref: "Bài 9 tr.2–4"
  }, {
    title: "K2. Triển khai một đích, bất biến lookAhead, scan() và eat()",
    body: "**Bất biến xem trước (tr.7).** Bộ phân tích cú pháp **luôn đọc trước một từ tố** vào biến `lookAhead` để quyết định đường đi khi gặp nhiều lựa chọn. Do đó, **khi thoát khỏi thủ tục triển khai một đích, luôn có một từ tố đã được đọc dôi ra** (từ tố đứng ngay sau đoạn vừa phân tích, nằm sẵn trong `lookAhead`).\n\n**Khung thực thi trong KPL (tr.8–9, `2_Parser` dòng 666–678):**\n```c\nvoid scan(void) {\n  Token *tmp = currentToken;\n  currentToken = lookAhead;\n  lookAhead = getValidToken();\n  free(tmp);\n}\nvoid eat(TokenType tokenType) {\n  if (lookAhead->tokenType == tokenType) {\n    printToken(lookAhead);\n    scan();\n  } else missingToken(tokenType, lookAhead->lineNo, lookAhead->colNo);\n}\n```\n- `eat(t)`: kiểm tra `lookAhead` có đúng là token kết thúc mong đợi `t` hay không; nếu đúng thì tiêu thụ bằng `scan()`, ngược lại gọi **`missingToken(...)`**.\n- `error(ErrorCode err, lineNo, colNo)`: dùng trong nhánh `default:` của `switch` khi không khớp nhánh nào ở điểm rẽ nhánh.\n\n**Ví dụ (tr.10).** Với `PROGRAM Demo BEGIN END.` (thiếu `;` sau `Demo`): `compileProgram()` gọi `eat(KW_PROGRAM)` (khớp `PROGRAM`), `eat(TK_IDENT)` (khớp `Demo`, `lookAhead` thành `KW_BEGIN`), rồi `eat(SB_SEMICOLON)` thấy `KW_BEGIN ≠ SB_SEMICOLON` ⇒ gọi `missingToken(SB_SEMICOLON, ...)`.\n\n**Tóm tắt.** `lookAhead` luôn giữ token tiếp theo chưa tiêu thụ; chỉ `eat()` mới gọi `scan()` khi khớp token kết thúc; sai trong `eat()` gọi `missingToken`, sai ở `default:` gọi `error`.\n\n**Tự kiểm tra:** `ch9-q02`, `ch9-q04`, `ch9-q07`, `ch9-q08`.",
    pitfalls: [
      "**Slide tr.5 viết thiếu trường hợp `ε`:** câu \"Nếu là ký hiệu không kết thúc `A`, từ tố vừa đọc phải thuộc `FIRST(A)`\" chỉ đúng khi `A` không rỗng được. Nếu `A ⇒* ε` (như `<Statement>`, `<Term2>`), `lookAhead` có thể thuộc `FOLLOW(A)` và thủ tục `compileA()` vẫn hợp lệ (chọn nhánh `ε`, không tiêu thụ token).",
      "**Slide tr.5 dễ gây hiểu nhầm gọi thừa `scan()`:** dòng \"Đọc từ tố tiếp\" ở đầu mục dễ làm sinh viên đặt `scan();` ở đầu hàm `compileA()`. Làm vậy sẽ nuốt mất token đầu tiên mà `lookAhead` đang giữ hộ hàm gọi trước!",
      "Nhầm thứ tự trong `eat()`: `scan()` chỉ được gọi **sau** khi `lookAhead->tokenType == tokenType` đúng, không gọi trước khi so sánh."
    ],
    ref: "Bài 9 tr.5, 7–10; bài thực hành Parser"
  }, {
    title: "K3. 6 quy tắc chuyển BNF / sơ đồ cú pháp sang thủ tục C",
    body: "**6 quy tắc ánh xạ cơ bản (tr.6):**\n1. Mỗi ký hiệu không kết thúc (tập luật cùng vế trái) hoặc mỗi sơ đồ cú pháp → **một thủ tục** (`compileXxx()`).\n2. Các nút xuất hiện tuần tự → các câu lệnh **kế tiếp nhau**.\n3. Các điểm rẽ nhánh (nhiều vế phải) → câu lệnh **lựa chọn** (`if`, `switch` trên `lookAhead->tokenType`, kèm `default: error(...)`).\n4. Chu trình trên sơ đồ → câu lệnh **lặp** (`while`, `do–while`).\n5. Ký hiệu kết thúc (nút tròn) → đoạn **đối chiếu từ tố** (`eat(tokenType)`).\n6. Ký hiệu không kết thúc (nút chữ nhật) → **lời gọi tới thủ tục** ứng với nút đó.\n\n**Hai mẫu cơ bản không có `ε` (tr.10–11, 18):**\n- **Tuần tự thuần túy (`compileProgram`, tr.10):** 1 vế phải `KW_PROGRAM TK_IDENT ; Block .` → gọi tuần tự `eat(KW_PROGRAM); eat(TK_IDENT); eat(SB_SEMICOLON); compileBlock(); eat(SB_PERIOD);` (không cần `switch`).\n- **Rẽ nhánh không `ε` (`compileBasicType`, tr.11):** `<BasicType> ::= KW_INTEGER | KW_CHAR` → `switch (lookAhead->tokenType)` với `case KW_INTEGER: eat(KW_INTEGER); break;`, `case KW_CHAR: eat(KW_CHAR); break;`, `default: error(ERR_INVALIDBASICTYPE, ...);`.\n- **Kết hợp tuần tự và rẽ nhánh (`compileCondition`, tr.18):** gọi `compileExpression();`, rồi `switch` 6 toán tử so sánh (`SB_EQ`, `SB_NEQ`, `SB_LE`, `SB_LT`, `SB_GE`, `SB_GT`) để `eat` toán tử và gọi `compileExpression()`, `default: error(ERR_INVALIDCOMPARATOR, ...);`.\n\n**Tóm tắt.** Nút tròn dùng `eat()`, nút chữ nhật gọi `compileXxx()`, tuần tự ghép nối tiếp, rẽ nhánh dùng `switch` có `default: error(...)`, chu trình dùng vòng lặp.\n\n**Tự kiểm tra:** `ch9-q03`, `ch9-q10`.",
    pitfalls: [
      "**Slide tr.8** viết hoa/thường tên hàm không nhất quán (`CompileCondition`, `CompileStatement`, `compileBasictype`); code chuẩn ở các trang sau và `2_Parser` là `compileCondition`, `compileStatement`, `compileBasicType`.",
      "**Slide tr.10** gõ nhầm `<Progr>` ở đầu trang nhưng luật ghi `<Prog>`, dùng `Ident`/`Block`, và hình vẽ sơ đồ `program` vẽ `identifier` trong **hình chữ nhật** (nút không kết thúc) thay vì hình oval như Bài 4 tr.19, dù code bên dưới vẫn gọi `eat(TK_IDENT);`.",
      "Đừng thêm `switch`/`default` thừa cho thủ tục chỉ có 1 vế phải tuần tự như `compileProgram`."
    ],
    ref: "Bài 9 tr.6, 8, 10–11, 18"
  }, {
    title: "K4. Xử lý nhánh rỗng ε bằng tập FOLLOW",
    body: "**Nguyên tắc (tr.12–13, 15–16).** Khi một ký hiệu không kết thúc `A` có sản xuất rỗng `A → ε` (nhánh tùy chọn / dừng đệ quy phải):\n- Các nhánh `A → αⱼ` (`αⱼ ≠ ε`) đặt trong `case` theo `FIRST(αⱼ)`.\n- Nhánh `A → ε` được chọn khi `lookAhead` thuộc **`FOLLOW(A)`**: liệt kê toàn bộ token của `FOLLOW(A)` thành cụm `case t1: case t2: ... break;` (không gọi `eat`, không gọi `scan`, chỉ thoát hàm mà giữ nguyên token dôi ra).\n- Mọi token khác rơi vào `default: error(...)`.\n\n**Ví dụ 1 (`compileStatement`, tr.12–13):**\n- 6 nhánh `FIRST`: `TK_IDENT`, `KW_CALL`, `KW_BEGIN`, `KW_IF`, `KW_WHILE`, `KW_FOR`.\n- 3 nhãn `FOLLOW(Statement)` cho `<Statement> ::= ε`: `case SB_SEMICOLON: case KW_END: case KW_ELSE: break;`.\n\n**Ví dụ 2 — Chuỗi mở rộng FOLLOW trong KPL (`2_Parser` & tr.15–16):**\n- `FOLLOW(Expression3)` có **15 token**: `KW_TO`, `KW_DO`, `SB_RPAR`, `SB_COMMA`, `SB_EQ`, `SB_NEQ`, `SB_LE`, `SB_LT`, `SB_GE`, `SB_GT`, `SB_RSEL`, `SB_SEMICOLON`, `KW_END`, `KW_ELSE`, `KW_THEN`.\n- `FOLLOW(Term2)` có **17 token**: gồm toàn bộ 15 token của `FOLLOW(Expression3)` **cộng thêm `SB_PLUS` (`+`) và `SB_MINUS` (`-`)** (vì `<Term>` đứng trước `<Expression3>` trong `<Expression2> → <Term> <Expression3>`).\n- `FOLLOW(Arguments)` có **19 token**: gồm 17 token của `FOLLOW(Term2)` **cộng thêm** `SB_TIMES` (`*`) và `SB_SLASH` (`/`) (vì `<Arguments>` nằm trong `<Factor>`).\n\n**Tóm tắt.** Nhánh `ε` dùng `case` của `FOLLOW(A): break;` ngay trước `default: error(...)`; không tiêu thụ token trong nhánh `FOLLOW`.\n\n**Tự kiểm tra:** `ch9-q05`, `ch9-q11`, `ch9-q12`.",
    pitfalls: [
      "**Quên `break;`** ở cuối cụm `case` của `FOLLOW` ngay phía trên `default:` ⇒ fall-through xuống `default`, khiến mọi trường hợp rỗng hợp lệ (vd kết thúc lệnh trước `;` hay `END`) đều bị báo lỗi cú pháp oan.",
      "**Gọi `eat()` hoặc `scan()` trong nhánh `FOLLOW`:** sẽ nuốt mất token phân cách/kết thúc (như `;`, `)`, `END`) mà hàm cha đang chờ để khớp!",
      "**Slide tr.12** gõ nhầm `<Whilst>` thay cho `<WhileSt>` ở luật 53."
    ],
    ref: "Bài 9 tr.12–13, 15–16; bài thực hành Parser"
  }, {
    title: "K5. Nhân tử trái trong code C cho cấu trúc LL(2)",
    body: "**Vấn đề (tr.14 & Bài 8).** Trong KPL, `<Factor>` (luật 86–89) và `<AssignSt>` đều có nhiều vế phải cùng bắt đầu bằng `TK_IDENT` (nên chưa phải `LL(1)` thuần túy mà là `LL(2)` sau khi gộp vai trò định danh). Ngôn ngữ C không cho phép viết nhiều `case TK_IDENT:` trùng nhau trong cùng một `switch`.\n\n**Giải pháp — Nhân tử trái trực tiếp trong thủ tục C (`compileFactor`, tr.14):**\n1. Gom toàn bộ các nhánh mở đầu bằng `TK_IDENT` vào **một** `case TK_IDENT:`.\n2. Gọi **`eat(TK_IDENT);` trước** để tiêu thụ định danh và đẩy `lookAhead` sang token thứ hai.\n3. Kiểm tra `lookAhead->tokenType` bằng `switch`/`if` lồng bên trong:\n```c\ncase TK_IDENT:\n  eat(TK_IDENT);\n  switch (lookAhead->tokenType) {\n  case SB_LSEL: compileIndexes(); break;    // biến mảng a(.i.)\n  case SB_LPAR: compileArguments(); break;  // lời gọi hàm f(x)\n  default: break;                           // hằng/biến/hàm 0 tham số\n  }\n  break;\n```\nTương tự, `compileAssignSt` (`2_Parser` dòng 967–975) gọi `eat(TK_IDENT);`, kiểm tra `if (lookAhead->tokenType == SB_LSEL) compileIndexes();`, rồi `eat(SB_ASSIGN); compileExpression();`.\n\n**Tóm tắt.** Với cấu trúc `LL(2)` có tiền tố chung `t`, gọi `eat(t)` trước rồi rẽ nhánh trên token kế tiếp; nhánh định danh đơn dùng `default: break;` (không báo lỗi).\n\n**Tự kiểm tra:** `ch9-q13`, `ch9-q16`.",
    pitfalls: [
      "Kiểm tra `SB_LSEL` / `SB_LPAR` **trước** khi gọi `eat(TK_IDENT)` — lúc đó `lookAhead` vẫn đang là `TK_IDENT` nên nhánh lồng không bao giờ khớp!",
      "Đặt `error(...)` vào `default:` của `switch` lồng bên trong `case TK_IDENT:` — làm hỏng mọi định danh đơn (như `x + 1`, `READI`).",
      "**Slide tr.14** vẽ sơ đồ `factor` với nhánh mảng chỉ có 1 cặp `(. expression .)`, trong khi KPL cho phép mảng nhiều chiều và `compileIndexes()` trong `2_Parser` dùng vòng lặp `while (lookAhead->tokenType == SB_LSEL)`."
    ],
    ref: "Bài 9 tr.14; bài thực hành Parser"
  }, {
    title: "K6. Đệ quy BNF vs vòng lặp while và giải phẫu lỗi compileBlock",
    body: "**1. Đệ quy phải theo BNF (tr.16) vs vòng lặp `while` theo sơ đồ (tr.17):**\nVới `<Term> ::= <Factor> <Term2>`, `<Term2> ::= * <Factor> <Term2> | / <Factor> <Term2> | ε`:\n- Bản **BNF** tách `compileTerm()` + `compileTerm2()`, liệt kê 17 nhãn `FOLLOW(Term2)` và báo `ERR_INVALIDTERM` ngay trong `compileTerm2()` nếu gặp token lạ.\n- Bản **sơ đồ cú pháp** gom thành một vòng lặp `while` (đã sửa lỗi cú pháp C của slide tr.17):\n```c\nvoid compileTerm(void) {\n  compileFactor();\n  while (lookAhead->tokenType == SB_TIMES || lookAhead->tokenType == SB_SLASH) {\n    if (lookAhead->tokenType == SB_TIMES) { eat(SB_TIMES); compileFactor(); }\n    else { eat(SB_SLASH); compileFactor(); }\n  }\n}\n```\nHai bản đoán nhận cùng một tập `<Term>` hợp lệ; bản `while` gọn và không tốn khung stack đệ quy nhưng **không tự kiểm tra `FOLLOW(Term2)`**, nên khi gặp token lạ (vd `x := a b ;`), lỗi bị đẩy sang hàm gọi phía ngoài (`ERR_INVALIDEXPRESSION` ở `compileExpression3`).\n\n**2. Cài đặt đúng cấu trúc phức hợp `block` (tr.19–20, `2_Parser` dòng 690–731):**\nSơ đồ `block` gồm chuỗi phần tùy chọn **nối tiếp** (`CONST`, `TYPE`, `VAR` — mỗi phần khi có từ khóa phải có **ít nhất 1** khai báo), nối tiếp vòng lặp `FUNCTION`/`PROCEDURE` (`≥ 0` lần), và kết thúc bắt buộc bằng `BEGIN statement {; statement} END`:\n- Các phần `CONST`, `TYPE`, `VAR` phải là chuỗi khối **`if` độc lập nối tiếp** (hoặc đệ quy nối tiếp `compileBlock` → `compileBlock2` → `compileBlock3` → `compileBlock4` → `compileBlock5` như `2_Parser`), tuyệt đối **không** dùng `else if` / `else` nối lẫn nhau.\n- Các khai báo lặp `≥ 1` lần dùng `do ... while` hoặc gọi `compileConstDecl()` một lần trước `while (lookAhead->tokenType == TK_IDENT)`.\n\n**Tóm tắt.** Vòng `while` thay thế được đệ quy phải ở nút lặp nhưng làm dịch chuyển vị trí báo lỗi ra hàm bao ngoài; cấu trúc tuần tự tùy chọn phải viết nối tiếp độc lập, không dùng `else if` loại trừ nhau.\n\n**Tự kiểm tra:** `ch9-q14`, `ch9-q26`, `ch9-q27`.",
    pitfalls: [
      "**Slide tr.17 LỖI CODE C (không biên dịch được):** dư dấu `)` ở cuối dòng `while (... == SB_SLASH) )` và bỏ dở dòng `switch (lookAhead->tokenType) {` ngay trước `if ... else`.",
      "**Slide tr.19, sơ đồ `block`:** nhãn `funcdcl` bị gõ nhầm thành `funcdol`. Khi đọc nhánh hàm, đừng dừng ở `basictype`: đường đi từ đó nối lên đoạn `; block ;` dùng chung với nhánh thủ tục, nên khai báo hàm vẫn có đủ `; block ;`.",
      "**Slide tr.20 LỖI NGHIÊM TRỌNG trong `compileBlock` (3 lỗi):** (1) thiếu dấu `}` đóng 3 khối `if` (`CONST`, `TYPE`, `VAR`) và đặt `else` ngay sau `while (FUNCTION || PROCEDURE)`; (2) dùng `else if` / `else` cho các phần tùy chọn nối tiếp nhau, khiến chương trình có `CONST` bỏ qua toàn bộ phần sau kể cả `BEGIN...END`; (3) dùng `while (TK_IDENT)` ngay sau `eat(KW_CONST)`/`KW_TYPE`/`KW_VAR` cho phép `0` khai báo, trái với sơ đồ tr.19 và BNF yêu cầu `≥ 1` khai báo.",
      "**Cùng ngôn ngữ không có nghĩa là cùng cây.** Bản đệ quy phải và bản `while` nhận cùng tập xâu nhưng nhóm toán hạng khác nhau. Khi parser chỉ đoán nhận thì không sao; khi tính giá trị hoặc dựng cây (mở rộng ngoài slide) thì phải chọn đúng theo tính kết hợp. Xem `ch9-q38`, `ch9-tl6`."
    ],
    ref: "Bài 9 tr.15–20; bài thực hành Parser"
  }],

  questions: [
  /* ======================= MỨC 1 – NHỚ (5) ======================= */
  {
    id: "ch9-q01", type: "multi", level: 1, partial: true,
    tags: ["de-quy-xuong", "ll-k", "de-quy"],
    stem: "Chọn **tất cả** các đặc điểm đúng của phương pháp phân tích cú pháp đệ quy trên xuống (trang 2–3).",
    options: [
      { id: "a", text: "Sử dụng để phân tích cú pháp cho các văn phạm `LL(1)`", why: "Đúng theo trang 2: đây là phạm vi chuẩn của phương pháp." },
      { id: "b", text: "Mỗi ký hiệu không kết thúc (một sơ đồ cú pháp) ứng với một thủ tục, các thủ tục có thể gọi lẫn nhau hoặc gọi đệ quy trực tiếp/gián tiếp tới chính nó", why: "Đúng theo trang 3." },
      { id: "c", text: "Có thể mở rộng cho văn phạm `LL(k)`, nhưng việc tính toán phức tạp", why: "Đúng theo trang 2." },
      { id: "d", text: "Chạy trực tiếp được trên mọi văn phạm đệ quy trái mà không cần biến đổi", why: "Sai: áp dụng cho văn phạm không phải `LL(1)` (như đệ quy trái) có thể dẫn đến lặp vô hạn." },
      { id: "e", text: "Bắt buộc chương trình phân tích phải tự cấp phát mảng stack ký hiệu `#` và bảng hai chiều `M` như Bài 7", why: "Sai: đệ quy trên xuống dùng chính ngăn xếp lời gọi hàm (call stack) và câu lệnh `if`/`switch` thay cho stack tường minh và bảng `M`." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Theo trang 2–3: đệ quy trên xuống áp dụng cho `LL(1)` (mở rộng `LL(k)` phức tạp, văn phạm khác có thể lặp vô hạn), gồm tập thủ tục ứng với từng ký hiệu không kết thúc và gọi đệ quy trực tiếp/gián tiếp.",
    ref: "Bài 9 tr.2–3"
  }, {
    id: "ch9-q02", type: "single", level: 1,
    tags: ["lookahead", "de-quy-xuong"],
    stem: "Theo nguyên tắc hoạt động của bộ phân tích đệ quy trên xuống (slide Bài 9, trang 7), khi một thủ tục triển khai đích `A` thoát ra bình thường (không có lỗi), trạng thái của biến xem trước `lookAhead` như thế nào?",
    options: [
      { id: "a", text: "Đã có **một từ tố được đọc dôi ra** nằm trong `lookAhead` (là token ngay sau đoạn nguồn thuộc `A`)", why: "Đúng theo trang 7: bộ phân tích luôn đọc trước một từ tố, nên khi thoát khỏi thủ tục luôn có một từ tố đã được đọc dôi ra." },
      { id: "b", text: "Đầu đọc dừng đúng ở từ tố cuối cùng của đoạn `A`, hàm gọi phía ngoài phải tự gọi `scan()` trước khi đọc tiếp", why: "Sai: mỗi lần `eat()` khớp token kết thúc thì tự gọi `scan()` dịch sẵn sang token kế tiếp; hàm phía ngoài không gọi thêm `scan()`." },
      { id: "c", text: "Thủ tục phải đẩy trả lại token dôi ra cho scanner rồi mới thoát", why: "Sai: đệ quy xuống giữ nguyên token đó trong `lookAhead` cho thủ tục cha kiểm tra, không đẩy ngược vào luồng đọc." },
      { id: "d", text: "Biến `lookAhead` được gán về `NULL` sau khi kết thúc mỗi đích", why: "Sai: nếu gán `NULL`, hàm gọi tiếp theo sẽ mất token đang chờ và sập chương trình." }
    ],
    answer: ["a"],
    explanation: "Slide Bài 9, trang 7 ghi: “Khi thoát khỏi thủ tục triển khai một đích, có một từ tố đã được đọc dôi ra”. Đây là bất biến quan trọng: bộ phân tích luôn đọc trước 1 từ tố vào `lookAhead`, vì vậy khi thoát khỏi thủ tục triển khai một đích luôn có 1 từ tố đã được đọc dôi ra sẵn sàng cho bước kế tiếp.",
    ref: "Bài 9 tr.7"
  }, {
    id: "ch9-q03", type: "table", level: 1, mode: "text",
    tags: ["so-do-cu-phap", "de-quy-xuong"],
    stem: "Ghép 6 thành phần trong tập luật BNF / sơ đồ cú pháp (trang 6) với cấu trúc lệnh C tương ứng. Gõ đúng mã ngắn:\n`PROC` = một thủ tục (`compileXxx`); `SEQ` = các câu lệnh tuần tự kế tiếp; `BRANCH` = câu lệnh lựa chọn (`if`, `switch`); `LOOP` = câu lệnh lặp (`while`, `do–while`); `EAT` = đoạn đối chiếu từ tố (`eat`); `CALL` = lời gọi tới thủ tục tương ứng.",
    corner: "Thành phần sơ đồ / BNF", cols: ["Cấu trúc C"],
    rows: [
      "Ký hiệu không kết thúc ở vế trái của luật (cả một sơ đồ cú pháp)",
      "Các nút xuất hiện tuần tự trên một đường",
      "Các điểm rẽ nhánh (nhiều lựa chọn)",
      "Chu trình lặp trên sơ đồ",
      "Ký hiệu kết thúc (nút tròn)",
      "Ký hiệu không kết thúc nằm trong vế phải (nút chữ nhật bên trong sơ đồ)"
    ],
    answer: { "0|0": "PROC", "1|0": "SEQ", "2|0": "BRANCH", "3|0": "LOOP", "4|0": "EAT", "5|0": "CALL" },
    explanation: "Đúng 6 quy tắc chuyển đổi ở trang 6: sơ đồ/ký hiệu không kết thúc → thủ tục (`PROC`); nút tuần tự → lệnh kế tiếp (`SEQ`); rẽ nhánh → `if`/`switch` (`BRANCH`); chu trình → vòng lặp (`LOOP`); nút tròn kết thúc → đối chiếu từ tố (`EAT`); nút chữ nhật không kết thúc → gọi thủ tục (`CALL`).\n\n**Phân biệt `PROC` và `CALL`:** vế trái là chỗ **định nghĩa** hàm, trong vế phải là chỗ **gọi** hàm. Ví dụ `<WhileSt> ::= KW_WHILE <Condition> KW_DO <Statement>`:\n```c\nvoid compileWhileSt(void) {  // <WhileSt> ở vế trái: PROC\n  eat(KW_WHILE);             // EAT\n  compileCondition();        // <Condition> trong vế phải: CALL\n  eat(KW_DO);                // EAT\n  compileStatement();        // <Statement> trong vế phải: CALL\n}\n```",
    ref: "Bài 9 tr.6"
  }, {
    id: "ch9-q04", type: "single", level: 1,
    tags: ["eat-scan", "bao-loi-cu-phap"],
    stem: "Trong bộ phân tích cú pháp KPL (trang 8–9), hàm `eat(TokenType tokenType)` thực hiện công việc gì?",
    options: [
      { id: "a", text: "Kiểm tra `lookAhead->tokenType == tokenType`; nếu đúng thì in/xử lý token và gọi `scan()` đọc token kế tiếp, ngược lại gọi `missingToken(...)`", why: "Đúng theo mã nguồn `eat` ở trang 9." },
      { id: "b", text: "Gọi `scan()` để đọc token mới trước, sau đó mới so sánh `currentToken->tokenType` với `tokenType`", why: "Sai: `lookAhead` đã đọc trước sẵn từ tố; gọi `scan()` trước sẽ làm mất token hiện tại." },
      { id: "c", text: "Kiểm tra `lookAhead` có thuộc `FIRST` của một ký hiệu không kết thúc hay không để chọn nhánh `switch`", why: "Sai: chọn nhánh dựa vào `FIRST` do các lệnh `switch`/`if` trong `compileXxx` làm; `eat()` chỉ đối chiếu với **một** loại token kết thúc xác định." },
      { id: "d", text: "Liên tục bỏ qua các token không khớp cho tới khi gặp `tokenType`", why: "Sai: `eat()` là kiểm tra nghiêm ngặt (không tự động nhảy cóc phục hồi lỗi); khi không khớp thì báo lỗi `missingToken` ngay." }
    ],
    answer: ["a"],
    explanation: "`eat(tokenType)` thực thi đối chiếu ký hiệu kết thúc: khớp `lookAhead` với `tokenType` thì tiêu thụ qua `scan()`, sai thì báo thiếu token bằng `missingToken(...)`.",
    ref: "Bài 9 tr.8–9"
  }, {
    id: "ch9-q05", type: "single", level: 1,
    tags: ["nhanh-follow", "epsilon"],
    stem: "Khi cài đặt thủ tục `compileA()` cho ký hiệu không kết thúc `A` có luật `A → ε`, các nhánh `case` ứng với các token thuộc tập `FOLLOW(A)` (như `SB_SEMICOLON`, `KW_END`, `KW_ELSE` trong `compileStatement`) cần làm gì?",
    options: [
      { id: "a", text: "Không gọi hàm hay tiêu thụ token nào, chỉ thực hiện `break;` để thoát khỏi `compileA()`", why: "Đúng: vì `A → ε` không sinh ra token nào nên token thuộc `FOLLOW(A)` phải được giữ nguyên trong `lookAhead` cho hàm gọi phía ngoài xử lý." },
      { id: "b", text: "Gọi `eat(lookAhead->tokenType);` để tiêu thụ token thuộc `FOLLOW(A)` trước khi thoát", why: "Sai: tiêu thụ mất token của `FOLLOW(A)` sẽ làm hàm cha báo `missingToken` ngay sau đó." },
      { id: "c", text: "Gọi `scan();` mà không in token rồi mới `break;`", why: "Sai: gọi `scan()` cũng bỏ mất token đọc dôi ra trong `lookAhead`." },
      { id: "d", text: "Gọi `error(...)` vì ký hiệu đó không thuộc `FIRST(A)`", why: "Sai: khi `A ⇒* ε`, `lookAhead ∈ FOLLOW(A)` là trường hợp hợp lệ, chỉ token ngoài `FIRST(A) ∪ FOLLOW(A)` mới rơi vào `default: error(...)`." }
    ],
    answer: ["a"],
    explanation: "Nhánh `case` thuộc `FOLLOW(A)` ứng với sản xuất `A → ε`: hàm kết thúc êm bằng `break;` và giữ nguyên `lookAhead` cho thủ tục bên trên.",
    ref: "Bài 9 tr.12–13"
  },

  /* ======================= MỨC 2 – HIỂU (9) ======================= */
  {
    id: "ch9-q06", type: "single", level: 2,
    tags: ["de-quy-xuong", "de-quy"],
    stem: "Vì sao áp dụng trực tiếp phương pháp đệ quy trên xuống cho luật đệ quy trái `E → E + T | T` (không biến đổi) lại gây ra **lặp vô hạn**?",
    options: [
      { id: "a", text: "Vì trong nhánh ứng với `E → E + T`, `compileE()` gọi lại ngay chính `compileE()` trước khi gọi `eat(...)` nào, nên `lookAhead` không đổi và ngăn xếp lời gọi tràn vô hạn", why: "Đúng: mỗi lần gọi không tiêu thụ bất kỳ token nào trên đầu vào, tạo vòng đệ quy vô tận." },
      { id: "b", text: "Vì tập `FOLLOW(E)` chứa dấu `+` nên `switch` rơi vào nhánh `ε`", why: "Sai: `E → E + T | T` không có nhánh `ε` và lỗi xảy ra do đệ quy trái không tiêu thụ token." },
      { id: "c", text: "Vì ngôn ngữ C không cho phép một hàm tự gọi lại chính nó", why: "Sai: C hỗ trợ đầy đủ hàm đệ quy; ví dụ `compileExpression3()` vẫn gọi lại chính nó hợp lệ vì đã gọi `eat(SB_PLUS)` và `compileTerm()` trước đó." },
      { id: "d", text: "Vì `eat()` báo lỗi `missingToken(SB_PLUS)` ngay ở lần gọi đầu tiên", why: "Sai: hàm còn chưa kịp chạy tới `eat(SB_PLUS)` vì bị kẹt ở lời gọi `compileE()` đầu vế phải." }
    ],
    answer: ["a"],
    explanation: "Khi thay `E` bằng `E + T`, thao tác đầu tiên của `compileE()` là gọi lại `compileE()` với cùng giá trị `lookAhead`, dẫn đến đệ quy vô hạn (tràn stack).",
    ref: "Bài 9 tr.2–3"
  }, {
    id: "ch9-q07", type: "cloze", level: 2,
    tags: ["eat-scan", "lookahead", "kpl-parser"],
    stem: "Hoàn thành cặp hàm nền tảng `scan` và `eat` trích từ bài thực hành Parser (`2_Parser/parser_a1bbf2_80pts.c`, dòng 666–678; slide trang 9).",
    code: `void scan(void) {
  Token *tmp = currentToken;
  currentToken = {{b1}};
  lookAhead = getValidToken();
  free(tmp);
}
void eat(TokenType tokenType) {
  if (lookAhead->tokenType == {{b2}}) {
    printToken(lookAhead);
    {{b3}};
  } else missingToken(tokenType, lookAhead->lineNo, lookAhead->colNo);
}`,
    blanks: [
      { id: "b1", choices: ["lookAhead", "getValidToken()", "NULL"], answer: "lookAhead" },
      { id: "b2", choices: ["tokenType", "currentToken->tokenType", "TK_NONE"], answer: "tokenType" },
      { id: "b3", choices: ["scan()", "free(lookAhead)", "eat(tokenType)"], answer: "scan()" }
    ],
    explanation: "- `scan()` dịch cửa sổ đọc 1 bước: token đang xem trước (`lookAhead`) trở thành `currentToken`, rồi đọc token hợp lệ tiếp theo vào `lookAhead`.\n- `eat(tokenType)` so `lookAhead->tokenType` với tham số `tokenType` (ký hiệu kết thúc mong đợi); nếu khớp thì tiêu thụ bằng `scan()`.",
    ref: "Bài 9 tr.9; bài thực hành Parser"
  }, {
    id: "ch9-q08", type: "single", level: 2,
    tags: ["bao-loi-cu-phap", "eat-scan", "kpl-parser"],
    stem: "Xét hàm `compileProgram` trên slide trang 10:\n```c\nvoid compileProgram(void) {\n  eat(KW_PROGRAM);\n  eat(TK_IDENT);\n  eat(SB_SEMICOLON);\n  compileBlock();\n  eat(SB_PERIOD);\n}\n```\nKhi chạy trên chương trình nguồn lỗi `PROGRAM Demo BEGIN END.` (thiếu dấu `;` sau `Demo`), bộ phân tích sẽ báo lỗi nào đầu tiên?",
    options: [
      { id: "a", text: "Gọi `missingToken(SB_SEMICOLON, ...)` trong `eat(SB_SEMICOLON)` khi `lookAhead` là `KW_BEGIN`", why: "Đúng: `eat(KW_PROGRAM)` khớp `PROGRAM`, `eat(TK_IDENT)` khớp `Demo` và `scan()` đưa `lookAhead` tới `KW_BEGIN`, sau đó `eat(SB_SEMICOLON)` thấy `KW_BEGIN ≠ SB_SEMICOLON` nên gọi `missingToken(SB_SEMICOLON, ...)`." },
      { id: "b", text: "Gọi `error(ERR_INVALIDSTATEMENT, ...)` bên trong `compileBlock()`", why: "Sai: chương trình dừng ngay ở `eat(SB_SEMICOLON)` trước khi kịp gọi `compileBlock()`." },
      { id: "c", text: "Gọi `missingToken(KW_BEGIN, ...)` vì mong đợi từ khóa `BEGIN`", why: "Sai: tham số truyền vào `eat` lúc đó là `SB_SEMICOLON`, không phải `KW_BEGIN`." },
      { id: "d", text: "Gọi `error(ERR_INVALIDPROGRAM, ...)` vì sai cú pháp tổng thể chương trình", why: "Sai: `compileProgram` không có `switch`/`error`; lỗi thiếu token kết thúc cụ thể luôn do `eat` báo qua `missingToken`." }
    ],
    answer: ["a"],
    explanation: "Đây là khác biệt giữa `missingToken` (thiếu 1 ký hiệu kết thúc cụ thể trong `eat`) và `error` (không khớp nhánh nào ở `switch`). Tại `eat(SB_SEMICOLON)`, `lookAhead` là `KW_BEGIN` nên báo thiếu `;`.",
    ref: "Bài 9 tr.9–10"
  }, {
    id: "ch9-q09", type: "single", level: 2,
    tags: ["lookahead", "nhanh-follow", "epsilon"],
    stem: "Slide trang 5 phát biểu: \"Nếu là ký hiệu không kết thúc hoặc nút chữ nhật nhãn `A`, từ tố vừa đọc phải thuộc `FIRST(A)` ⇒ tiếp tục triển khai đích `A`\". Đối chiếu với `compileStatement` (trang 13) trên đoạn `BEGIN END` trong KPL, nhận xét nào sau đây **đúng**?",
    lookup: ["ch09-statement"],
    options: [
      { id: "a", text: "Phát biểu trang 5 **viết thiếu trường hợp** `A ⇒* ε`: khi gặp `BEGIN END`, `lookAhead` là `KW_END` không thuộc `FIRST(Statement) \\ {ε}` mà thuộc `FOLLOW(Statement)`, nhưng gọi `compileStatement()` vẫn hoàn toàn hợp lệ", why: "Đúng: vì `<Statement> ::= ε`, khi `lookAhead` là `KW_END ∈ FOLLOW(Statement)`, `compileStatement()` khớp `case KW_END: break;`." },
      { id: "b", text: "Phát biểu trang 5 hoàn toàn đầy đủ vì `KW_END` nằm trong `FIRST(Statement)`", why: "Sai: `FIRST(Statement) = {TK_IDENT, KW_CALL, KW_BEGIN, KW_IF, KW_WHILE, KW_FOR, ε}`, không chứa `KW_END`." },
      { id: "c", text: "Trong `BEGIN END`, `compileGroupSt()` không gọi `compileStatement()` mà kiểm tra trực tiếp `KW_END` trước", why: "Sai: `compileGroupSt()` gọi `compileStatements()`, hàm này gọi ngay `compileStatement()` trước khi `compileStatements2()` kiểm `KW_END`." },
      { id: "d", text: "Khi gặp `BEGIN END`, bộ phân tích báo lỗi `ERR_INVALIDSTATEMENT` vì `BEGIN ... END` không được rỗng", why: "Sai: luật 55 `<Statement> ::= ε` cho phép khối `BEGIN END` hoặc lệnh rỗng trước `;`, `ELSE`." }
    ],
    answer: ["a"],
    explanation: "Khi một ký hiệu không kết thúc `A` có khả năng suy dẫn ra `ε` (`ε ∈ FIRST(A)`), hàm `compileA()` chấp nhận cả `FIRST(A) \\ {ε}` lẫn `FOLLOW(A)`.",
    ref: "Bài 9 tr.5, 12–13"
  }, {
    id: "ch9-q10", type: "single", level: 2,
    tags: ["so-do-cu-phap", "de-quy-xuong", "kpl-parser"],
    stem: "So sánh 3 thủ tục trên slide: `compileProgram` (trang 10), `compileBasicType` (trang 11) và `compileCondition` (trang 18). Các luật BNF KPL tương ứng (trên slide, `<Condition2>` được viết gộp ngay trong `compileCondition`):\n```\n01) <Prog>       ::= KW_PROGRAM TK_IDENT SB_SEMICOLON <Block> SB_PERIOD\n35) <BasicType>  ::= KW_INTEGER\n36) <BasicType>  ::= KW_CHAR\n68) <Condition>  ::= <Expression> <Condition2>\n69) <Condition2> ::= SB_EQ <Expression>\n70) <Condition2> ::= SB_NEQ <Expression>\n71) <Condition2> ::= SB_LE <Expression>\n72) <Condition2> ::= SB_LT <Expression>\n73) <Condition2> ::= SB_GE <Expression>\n74) <Condition2> ::= SB_GT <Expression>\n```\nVì sao `compileProgram` không cần `switch`/`default`, còn `compileBasicType` và phần giữa của `compileCondition` đều phải dùng `switch` có `default: error(...)`?",
    lookup: ["ch09-program", "ch09-basictype", "ch09-condition"],
    options: [
      { id: "a", text: "`<Prog>` chỉ có **1 vế phải tuần tự**, còn `<BasicType>` (2 vế) và `<Condition2>` (6 toán tử so sánh) là các **điểm rẽ nhánh** nhiều vế phải không có `ε` nên cần `switch` kiểm `FIRST` và báo lỗi ở `default:`", why: "Đúng theo quy tắc ánh xạ trang 6: nút tuần tự viết nối tiếp (lỗi thiếu token do từng lệnh `eat` lo), còn điểm rẽ nhánh phải dùng `if`/`switch` dựa trên `lookAhead` và báo lỗi ở `default:`." },
      { id: "b", text: "Vì `compileProgram` là hàm đầu tiên nên không bao giờ gặp lỗi cú pháp", why: "Sai: `compileProgram` vẫn báo lỗi qua `eat(KW_PROGRAM)`, `eat(TK_IDENT)`, `eat(SB_SEMICOLON)`, `eat(SB_PERIOD)`." },
      { id: "c", text: "Vì `<Prog>` không chứa ký hiệu không kết thúc nào", why: "Sai: `<Prog>` gọi `compileBlock()` (ký hiệu không kết thúc `<Block>`)." },
      { id: "d", text: "Vì `compileCondition` có sản xuất `ε` ở phép so sánh nên phải dùng `switch`", why: "Sai: điều kiện trong KPL bắt buộc có đúng 1 toán tử so sánh (`=`, `!=`, `<=`, `<`, `>=`, `>`), không có nhánh `ε`." }
    ],
    answer: ["a"],
    explanation: "Một vế phải duy nhất chỉ gồm chuỗi `eat(...)` và `compileXxx()` tuần tự; từ 2 lựa chọn trở lên phải có lệnh rẽ nhánh (`switch`/`if`) trên `lookAhead`.",
    ref: "Bài 9 tr.6, 10–11, 18"
  }, {
    id: "ch9-q11", type: "single", level: 2,
    tags: ["nhanh-follow", "bao-loi-cu-phap", "epsilon"],
    stem: "Trong `compileStatement` (trang 13) hoặc `compileTerm2` (trang 16), điều gì xảy ra nếu lập trình viên **quên câu lệnh `break;`** ở cuối cụm các `case` thuộc tập `FOLLOW` ngay phía trên nhãn `default:`?",
    lookup: ["ch09-statement", "ch09-term"],
    options: [
      { id: "a", text: "Trong C, luồng thực thi bị rơi thẳng xuống `default:` (fall-through), khiến mọi nhánh `ε` hợp lệ đều bị báo lỗi cú pháp oan", why: "Đúng: không có `break;`, các `case` của `FOLLOW` chạy nối tiếp vào `error(...)` trong `default:`." },
      { id: "b", text: "Các token trong tập `FOLLOW` bị `eat()` tiêu thụ mất một lần thừa", why: "Sai: cụm `case` `FOLLOW` không có `eat()`, nó rơi xuống `default:` và gọi `error(...)` thoát chương trình." },
      { id: "c", text: "Bộ phân tích sẽ lặp vô hạn vì không thoát được khỏi `switch`", why: "Sai: `error(...)` trong `2_Parser` kết thúc hoặc báo lỗi ngay, không lặp." },
      { id: "d", text: "Không ảnh hưởng gì vì ngôn ngữ C tự thoát `switch` khi hết danh sách `case`", why: "Sai hoàn toàn về ngữ nghĩa `switch` trong C." }
    ],
    answer: ["a"],
    explanation: "Một lỗi kinh điển khi cài đặt nhánh `ε` bằng `switch`: quên `break;` ở cụm `case` `FOLLOW` làm chương trình rơi xuống `default: error(...)` và từ chối mọi xâu hợp lệ dùng nhánh `ε`.",
    ref: "Bài 9 tr.13, 16"
  }, {
    id: "ch9-q12", type: "single", level: 2,
    tags: ["nhanh-follow", "follow", "kpl-parser"],
    stem: "Đối chiếu `compileTerm2` (trang 16, gồm 17 nhãn `case` trong tập `FOLLOW(Term2)`) với `compileExpression3` (luật `Expression3 → + Term Expression3 | - Term Expression3 | ε`, có 15 nhãn `FOLLOW`). **Hai token** nào có mặt trong `FOLLOW(Term2)` nhưng **không** có mặt trong `FOLLOW(Expression3)`? (Không cần xem code của `compileExpression3`: hãy suy từ luật đã cho, kết hợp với `Expression2 → Term Expression3` và `Term → Factor Term2`.)",
    lookup: ["ch09-term"],
    options: [
      { id: "a", text: "`SB_PLUS` (`+`) và `SB_MINUS` (`-`)", why: "Đúng: trong `<Expression2> ::= <Term> <Expression3>`, sau `<Term>` là `<Expression3>` có `FIRST(Expression3) = {SB_PLUS, SB_MINUS, ε}`, nên `+` và `-` đi vào `FOLLOW(Term)` và `FOLLOW(Term2)`. Còn trong `Expression3`, `+` và `-` là hai nhánh `FIRST` chứ không thuộc `FOLLOW(Expression3)`." },
      { id: "b", text: "`SB_TIMES` (`*`) và `SB_SLASH` (`/`)", why: "Sai: `*` và `/` thuộc `FIRST(Term2)` và đi vào `FOLLOW(Factor)` / `FOLLOW(Arguments)` (19 token), không nằm trong `FOLLOW(Term2)`." },
      { id: "c", text: "`KW_TO` và `KW_DO`", why: "Sai: cả hai xuất hiện ngay sau `<Expression>` trong `ForSt` / `WhileSt` nên thuộc cả `FOLLOW(Expression3)` lẫn `FOLLOW(Term2)`." },
      { id: "d", text: "`SB_RPAR` và `SB_RSEL`", why: "Sai: `)` và `.)` đứng sau `<Expression>` nên thuộc cả `FOLLOW(Expression3)` lẫn `FOLLOW(Term2)`." }
    ],
    answer: ["a"],
    explanation: "Từ `<Expression2> ::= <Term> <Expression3>` và `<Term> ::= <Factor> <Term2>`, suy ra `FOLLOW(Term2) = FOLLOW(Term) = (FIRST(Expression3) \\ {ε}) ∪ FOLLOW(Expression3) = {SB_PLUS, SB_MINUS} ∪ FOLLOW(Expression3)` (15 + 2 = 17 token).",
    ref: "Bài 9 tr.15–16; bài thực hành Parser"
  }, {
    id: "ch9-q13", type: "single", level: 2,
    tags: ["nhan-tu-trai-code", "lookahead", "kpl-parser"],
    stem: "Trong `compileFactor` (trang 14), vì sao ở nhánh `case TK_IDENT:`, hàm phải gọi `eat(TK_IDENT);` **trước** khi thực hiện lệnh `switch (lookAhead->tokenType)` kiểm tra `SB_LSEL` / `SB_LPAR`?",
    lookup: ["ch09-factor"],
    options: [
      { id: "a", text: "Vì 3 nhánh bắt đầu bằng `TK_IDENT` là dạng `LL(2)`: phải tiêu thụ `TK_IDENT` trước để `lookAhead` chuyển sang token thứ 2 (`(.`, `(`, hoặc token theo sau) rồi mới phân biệt được bằng 1 lần `switch`", why: "Đúng: trước khi gọi `eat(TK_IDENT)`, `lookAhead` đang là `TK_IDENT`, chưa thể nhìn thấy `(.` hay `(`." },
      { id: "b", text: "Vì trong C không thể gọi `compileIndexes()` trước hàm `eat()`", why: "Sai: về mặt C hoàn toàn gọi được, nhưng nếu chưa `eat(TK_IDENT)` thì `lookAhead` vẫn là `TK_IDENT` nên không khớp `SB_LSEL`." },
      { id: "c", text: "Vì `eat(TK_IDENT)` trả về địa chỉ của biến trong bảng ký hiệu cho `switch`", why: "Sai: `eat` có kiểu trả về `void`, chưa tra bảng ký hiệu ở pha cú pháp." },
      { id: "d", text: "Vì `compileIndexes()` sẽ tự động gọi `eat(TK_IDENT)` nếu không gọi trước", why: "Sai: `compileIndexes()` chỉ xử lý các cặp `(. expression .)`." }
    ],
    answer: ["a"],
    explanation: "Gọi `eat(TK_IDENT);` trước tương ứng đúng với bước nhân tử trái tách tiền tố chung `TK_IDENT` ra ngoài để chuyển bài toán chọn nhánh từ `LL(2)` về `LL(1)` trên `lookAhead` kế tiếp.",
    ref: "Bài 9 tr.14"
  }, {
    id: "ch9-q14", type: "multi", level: 2, partial: true,
    tags: ["vong-lap-so-do", "de-quy-xuong", "nhanh-follow"],
    stem: "So sánh `compileTerm` viết theo **BNF đệ quy** (trang 16) với bản viết theo **chu trình sơ đồ dùng `while`** đã sửa đúng cú pháp C (trang 17). Chọn **tất cả** các nhận định đúng.",
    lookup: ["ch09-term", "ch09-term-while"],
    options: [
      { id: "a", text: "Cả hai phiên bản đều đoán nhận đúng cùng một tập các biểu thức `<Term>` hợp lệ", why: "Đúng: vòng lặp `while (lookAhead == * || /)` khớp đúng chuỗi `Factor ( (* | /) Factor )*` như đệ quy phải `Term2`." },
      { id: "b", text: "Phiên bản `while` tránh được việc tạo thêm nhiều khung stack đệ quy khi biểu thức có nhiều phép nhân/chia liên tiếp", why: "Đúng: thay đệ quy đuôi `compileTerm2()` bằng vòng lặp tại chỗ." },
      { id: "c", text: "Phiên bản `while` không cần liệt kê 17 nhãn `case` của tập `FOLLOW(Term2)` bên trong `compileTerm`", why: "Đúng: khi `lookAhead` khác `*` và `/`, vòng `while` tự thoát về hàm gọi (vd `compileExpression3`)." },
      { id: "d", text: "Cả hai phiên bản luôn báo cùng mã lỗi `ERR_INVALIDTERM` ngay bên trong hàm xử lý `Term` khi gặp token lạ sau một `Factor`", why: "Sai: bản BNF báo `ERR_INVALIDTERM` trong `compileTerm2()`, còn bản `while` thoát khỏi `compileTerm()` và để hàm bao ngoài (như `compileExpression3`) báo lỗi." },
      { id: "e", text: "Vòng lặp `while` chỉ viết được khi sơ đồ có duy nhất 1 toán tử (không thể xử lý cả `*` lẫn `/`)", why: "Sai: điều kiện `while (lookAhead == SB_TIMES || lookAhead == SB_SLASH)` xử lý được nhiều nhánh trong chu trình." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Bản `while` (sau khi sửa lỗi cú pháp tr.17) tương đương về tập xâu hợp lệ, tiết kiệm stack và gọn hơn vì không viết `FOLLOW`, nhưng nhường việc kiểm tra token theo sau cho hàm gọi phía ngoài.",
    ref: "Bài 9 tr.16–17"
  },

  /* ======================= MỨC 3 – VẬN DỤNG (11) ======================= */
  {
    id: "ch9-q15", type: "cloze", level: 3,
    tags: ["nhanh-follow", "kpl-parser", "follow"],
    stem: "Cho các luật BNF KPL (không có trên slide Bài 9):\n```\n23) <FunDecl>  ::= KW_FUNCTION TK_IDENT <Params> SB_COLON <BasicType> SB_SEMICOLON <Block> SB_SEMICOLON\n24) <ProcDecl> ::= KW_PROCEDURE TK_IDENT <Params> SB_SEMICOLON <Block> SB_SEMICOLON\n25) <Params>   ::= SB_LPAR <Param> <Params2> SB_RPAR\n26) <Params>   ::= ε\n27) <Params2>  ::= SB_SEMICOLON <Param> <Params2>\n28) <Params2>  ::= ε\n```\nĐiền 4 chỗ trống để hoàn thiện `compileParams` và `compileParams2` (trích từ `2_Parser/parser_a1bbf2_80pts.c`, dòng 867–896).",
    code: `void compileParams(void) {
  switch (lookAhead->tokenType) {
  case {{b1}}:
    eat(SB_LPAR); compileParam(); compileParams2(); eat(SB_RPAR);
    break;
  case SB_COLON:
  case {{b2}}:
    break;
  default: error(ERR_INVALIDPARAM, lookAhead->lineNo, lookAhead->colNo);
  }
}
void compileParams2(void) {
  switch (lookAhead->tokenType) {
  case SB_SEMICOLON:
    eat(SB_SEMICOLON); compileParam(); {{b3}};
    break;
  case {{b4}}:
    break;
  default: error(ERR_INVALIDPARAM, lookAhead->lineNo, lookAhead->colNo);
  }
}`,
    blanks: [
      { id: "b1", choices: ["SB_LPAR", "TK_IDENT", "KW_VAR"], answer: "SB_LPAR" },
      { id: "b2", choices: ["SB_SEMICOLON", "SB_RPAR", "KW_BEGIN"], answer: "SB_SEMICOLON" },
      { id: "b3", choices: ["compileParams2()", "compileParams()", "compileParam()"], answer: "compileParams2()" },
      { id: "b4", choices: ["SB_RPAR", "SB_COLON", "SB_SEMICOLON"], answer: "SB_RPAR" }
    ],
    explanation: "- `Params` bắt đầu bằng `(` (`SB_LPAR`) khi có tham số; nhánh `ε` dùng `FOLLOW(Params) = {SB_COLON, SB_SEMICOLON}` (đứng trước `:` ở `FunDecl` và `;` ở `ProcDecl`).\n- `Params2` lặp lại phần `; <Param> <Params2>` nên sau `compileParam()` phải gọi đệ quy `compileParams2()`; nhánh `ε` của `Params2` dừng trước dấu đóng ngoặc `)` ⇒ `FOLLOW(Params2) = {SB_RPAR}`.",
    ref: "Bài 9 tr.12–13; bài thực hành Parser"
  }, {
    id: "ch9-q16", type: "cloze", level: 3,
    tags: ["nhan-tu-trai-code", "kpl-parser"],
    stem: "Văn phạm KPL của lệnh gán và nhân tử (rút gọn; `SB_LSEL` là `(.`, `SB_RSEL` là `.)`, `SB_LPAR` là `(`, `SB_RPAR` là `)`, `SB_ASSIGN` là `:=`):\n```\n<AssignSt>  ::= TK_IDENT <Indexes> SB_ASSIGN <Expression>\n<Factor>    ::= TK_IDENT                (tên hằng)\n              | TK_IDENT <Indexes>      (biến, phần tử mảng)\n              | TK_IDENT <Arguments>    (lời gọi hàm)\n              | ...                     (các vế không mở đầu bằng định danh)\n<Indexes>   ::= SB_LSEL <Expression> SB_RSEL <Indexes> | ε\n<Arguments> ::= SB_LPAR <Expression> <Arguments2> SB_RPAR | ε\n```\n`compileIndexes` phân tích `<Indexes>`, `compileArguments` phân tích `<Arguments>`, `compileExpression` phân tích `<Expression>`.\n\nDựa vào văn phạm, hãy hoàn thành hàm `compileAssignSt` (trích `2_Parser` dòng 967–975, chưa có trên slide Bài 9) và nhánh `case TK_IDENT:` trong `compileFactor` (dòng 1221–1232).",
    code: `void compileAssignSt(void) {
  eat(TK_IDENT);
  if (lookAhead->tokenType == {{b1}})
    {{b3}};
  eat({{b2}});
  compileExpression();
}
// Trong compileFactor():
  case TK_IDENT:
    eat(TK_IDENT);
    switch (lookAhead->tokenType) {
    case SB_LSEL: compileIndexes(); break;
    case SB_LPAR: compileArguments(); break;
    default: {{b4}};
    }
    break;`,
    blanks: [
      { id: "b1", choices: ["SB_LSEL", "SB_LPAR", "SB_ASSIGN"], answer: "SB_LSEL" },
      { id: "b2", choices: ["SB_ASSIGN", "SB_EQ", "SB_COLON"], answer: "SB_ASSIGN" },
      { id: "b3", choices: ["compileIndexes()", "compileArguments()", "compileExpression()"], answer: "compileIndexes()" },
      { id: "b4", choices: ["break", "error(ERR_INVALIDFACTOR, ...)", "eat(TK_IDENT)"], answer: "break" }
    ],
    explanation: "- Trong lệnh gán, chỉ có thể là biến đơn hoặc phần tử mảng (dùng `(.` tức `SB_LSEL`), nên kiểm tra `SB_LSEL` để gọi `compileIndexes()`, sau đó bắt buộc khớp dấu gán `:=` (`SB_ASSIGN`, phân biệt với `SB_EQ` là `=`).\n- Trong `compileFactor()`, `TK_IDENT` đứng một mình (biến/hằng/hàm không tham số) là hợp lệ nên `default:` của `switch` lồng phải là `break;` chứ không báo lỗi.",
    ref: "Bài 9 tr.14; bài thực hành Parser"
  }, {
    id: "ch9-q17", type: "cloze", level: 3,
    tags: ["de-quy-xuong", "so-do-cu-phap"],
    stem: "Cho văn phạm `LL(1)` **mới** mô tả một luật CSS rút gọn (không có nhánh `ε`):\n```\nRule → TK_IDENT SB_LBRACE Prop SB_RBRACE\nProp → KW_COLOR SB_COLON Val | KW_WIDTH SB_COLON TK_NUM\nVal  → TK_IDENT | TK_HEX\n```\nĐiền 4 chỗ trống để hoàn thiện `compileRule` và `compileProp`.",
    code: `void compileRule(void) {
  eat(TK_IDENT);
  eat(SB_LBRACE);
  {{b1}};
  eat(SB_RBRACE);
}
void compileProp(void) {
  switch (lookAhead->tokenType) {
  case {{b2}}:
    eat(KW_COLOR); eat(SB_COLON); {{b3}};
    break;
  case KW_WIDTH:
    eat(KW_WIDTH); eat(SB_COLON); eat(TK_NUM);
    break;
  default:
    {{b4}};
  }
}`,
    blanks: [
      { id: "b1", choices: ["compileProp()", "compileVal()", "eat(KW_COLOR)"], answer: "compileProp()" },
      { id: "b2", choices: ["KW_COLOR", "TK_IDENT", "TK_HEX"], answer: "KW_COLOR" },
      { id: "b3", choices: ["compileVal()", "eat(TK_IDENT)", "compileProp()"], answer: "compileVal()" },
      { id: "b4", choices: ["error(ERR_INVALIDPROP, lookAhead->lineNo, lookAhead->colNo)", "break", "scan()"], answer: "error(ERR_INVALIDPROP, lookAhead->lineNo, lookAhead->colNo)" }
    ],
    explanation: "- Theo luật `Rule`, giữa `{` (`SB_LBRACE`) và `}` (`SB_RBRACE`) là ký hiệu không kết thúc `Prop` ⇒ gọi `compileProp()`.\n- Trong `Prop`, nhánh thứ nhất mở đầu bằng token kết thúc `KW_COLOR` và kết thúc bằng ký hiệu không kết thúc `Val` ⇒ `case KW_COLOR:` và gọi `compileVal()`.\n- Vì `Prop` không có sản xuất `ε`, mọi token ngoài `KW_COLOR` và `KW_WIDTH` đều là lỗi ⇒ `default: error(...)`.",
    ref: "Bài 9 tr.6, 11, 18"
  }, {
    id: "ch9-q18", type: "cloze", level: 3,
    tags: ["nhanh-follow", "follow", "epsilon"],
    stem: "Cho văn phạm `LL(1)` **mới** mô tả khai báo kiểu có hậu tố mảng:\n```\nDecl   → KW_LET TK_IDENT SB_COLON Type SB_SEMI\nType   → Base Suffix | KW_FN SB_LPAR Type SB_RPAR SB_ARROW Type\nBase   → KW_INT | KW_BOOL\nSuffix → SB_LBRACK TK_NUM SB_RBRACK Suffix | ε\n```\nHãy tự tính `FOLLOW(Suffix)` rồi điền 4 chỗ trống trong `compileSuffix` (chú ý `SB_ARROW` đứng sau `Type`, không đứng trực tiếp sau `Suffix`).",
    code: `void compileSuffix(void) {
  switch (lookAhead->tokenType) {
  case {{b1}}:
    eat(SB_LBRACK); eat(TK_NUM); eat(SB_RBRACK);
    {{b2}};
    break;
  case SB_SEMI:
  case {{b3}}:
    {{b4}};
  default:
    error(ERR_INVALIDSUFFIX, lookAhead->lineNo, lookAhead->colNo);
  }
}`,
    blanks: [
      { id: "b1", choices: ["SB_LBRACK", "KW_INT", "SB_SEMI"], answer: "SB_LBRACK" },
      { id: "b2", choices: ["compileSuffix()", "compileType()", "compileBase()"], answer: "compileSuffix()" },
      { id: "b3", choices: ["SB_RPAR", "SB_ARROW", "SB_LBRACK"], answer: "SB_RPAR" },
      { id: "b4", choices: ["break", "eat(lookAhead->tokenType)", "compileSuffix()"], answer: "break" }
    ],
    explanation: "- Nhánh lặp của `Suffix` bắt đầu bằng `[` (`SB_LBRACK`) và kết thúc bằng lời gọi đệ quy `compileSuffix()`.\n- Tính `FOLLOW(Suffix)`: `Suffix` chỉ nằm ở cuối `Type → Base Suffix` ⇒ `FOLLOW(Suffix) = FOLLOW(Type)`. Trong `Decl` và `Type`, sau `Type` chỉ có `;` (`SB_SEMI`), `)` (`SB_RPAR`), và cuối cùng lại là `Type` (truyền chính `FOLLOW(Type)`). Vì `->` (`SB_ARROW`) chỉ đứng sau `)` chứ không đứng sau `Type`, `FOLLOW(Suffix) = {SB_SEMI, SB_RPAR}`.\n- Nhánh `FOLLOW` kết thúc bằng `break;`.",
    ref: "Bài 9 tr.12–13, 16"
  }, {
    id: "ch9-q19", type: "single", level: 3,
    tags: ["nhan-tu-trai-code", "lookahead"],
    stem: "Cho văn phạm `LL(2)` **mới** (đã gộp vai trò định danh):\n```\nPrimary → TK_STR | TK_IDENT | TK_IDENT SB_DOT TK_IDENT | TK_IDENT SB_LPAR ArgList SB_RPAR\n```\nĐoạn code C nào sau đây cài đặt đúng `compilePrimary()` bằng nhân tử trái trực tiếp trong thủ tục?",
    options: [
      {
        id: "a",
        text: "```c\nswitch (lookAhead->tokenType) {\ncase TK_STR: eat(TK_STR); break;\ncase TK_IDENT:\n  eat(TK_IDENT);\n  if (lookAhead->tokenType == SB_DOT) { eat(SB_DOT); eat(TK_IDENT); }\n  else if (lookAhead->tokenType == SB_LPAR) { eat(SB_LPAR); compileArgList(); eat(SB_RPAR); }\n  break;\ndefault: error(ERR_INVALIDPRIMARY, lookAhead->lineNo, lookAhead->colNo);\n}\n```",
        why: "Đúng: sau `eat(TK_IDENT);`, nếu gặp `.` thì đọc `. id`, nếu gặp `(` thì đọc `( ArgList )`, còn nếu là token khác (FOLLOW) thì không vào nhánh nào và thoát `case TK_IDENT:` hợp lệ."
      },
      {
        id: "b",
        text: "```c\nswitch (lookAhead->tokenType) {\ncase TK_STR: eat(TK_STR); break;\ncase TK_IDENT:\n  if (lookAhead->tokenType == SB_DOT) { eat(TK_IDENT); eat(SB_DOT); eat(TK_IDENT); }\n  else if (lookAhead->tokenType == SB_LPAR) { eat(TK_IDENT); eat(SB_LPAR); compileArgList(); eat(SB_RPAR); }\n  else eat(TK_IDENT);\n  break;\ndefault: error(ERR_INVALIDPRIMARY, lookAhead->lineNo, lookAhead->colNo);\n}\n```",
        why: "Sai: kiểm tra `SB_DOT` / `SB_LPAR` **trước** khi gọi `eat(TK_IDENT)` — khi đó `lookAhead` đang là `TK_IDENT`, nên luôn rơi vào `else eat(TK_IDENT);` và hỏng mọi trường hợp `id.x` hay `id(1)`."
      },
      {
        id: "c",
        text: "```c\nswitch (lookAhead->tokenType) {\ncase TK_STR: eat(TK_STR); break;\ncase TK_IDENT: eat(TK_IDENT); break;\ncase TK_IDENT: eat(TK_IDENT); eat(SB_DOT); eat(TK_IDENT); break;\ndefault: error(ERR_INVALIDPRIMARY, lookAhead->lineNo, lookAhead->colNo);\n}\n```",
        why: "Sai cú pháp C: không thể có nhiều nhãn `case TK_IDENT:` trùng nhau trong cùng một `switch`."
      },
      {
        id: "d",
        text: "```c\nswitch (lookAhead->tokenType) {\ncase TK_STR: eat(TK_STR); break;\ncase TK_IDENT:\n  eat(TK_IDENT);\n  if (lookAhead->tokenType == SB_DOT) { eat(SB_DOT); eat(TK_IDENT); }\n  else if (lookAhead->tokenType == SB_LPAR) { eat(SB_LPAR); compileArgList(); eat(SB_RPAR); }\n  else error(ERR_INVALIDPRIMARY, lookAhead->lineNo, lookAhead->colNo);\n  break;\ndefault: error(ERR_INVALIDPRIMARY, lookAhead->lineNo, lookAhead->colNo);\n}\n```",
        why: "Sai: nhánh `else error(...)` lồng bên trong đã chặn luôn trường hợp hợp lệ `Primary → TK_IDENT` đứng một mình."
      }
    ],
    answer: ["a"],
    explanation: "Áp dụng đúng mẫu `compileFactor` (tr.14): tiêu thụ tiền tố chung `eat(TK_IDENT)` trước, rồi kiểm tra token kế tiếp bằng `if / else if` và cho phép không khớp cả hai (ứng với `TK_IDENT` đơn).",
    ref: "Bài 9 tr.14"
  }, {
    id: "ch9-q20", type: "cloze", level: 3,
    tags: ["vong-lap-so-do", "so-do-cu-phap"],
    stem: "Cho sơ đồ cú pháp **mới** `import_stmt` mô tả câu lệnh import (lặp `≥ 1` định danh phân cách bởi `.`, tùy chọn `AS id`, kết thúc bằng `;`):\n```\nIMPORT ──► IDENT ──┬────────────────────┬──► [ AS ──► IDENT ] ──► ';'\n                   ▲                    │\n                   └── IDENT ◄── '.' ◄──┘\n```\nĐiền 4 chỗ trống để hoàn thiện hàm `compileImportStmt` theo sơ đồ trên.",
    code: `void compileImportStmt(void) {
  eat(KW_IMPORT);
  eat(TK_IDENT);
  while (lookAhead->tokenType == {{b1}}) {
    {{b2}};
    eat(TK_IDENT);
  }
  if (lookAhead->tokenType == {{b3}}) {
    eat(KW_AS);
    {{b4}};
  }
  eat(SB_SEMI);
}`,
    blanks: [
      { id: "b1", choices: ["SB_DOT", "TK_IDENT", "KW_AS"], answer: "SB_DOT" },
      { id: "b2", choices: ["eat(SB_DOT)", "scan()", "eat(TK_IDENT)"], answer: "eat(SB_DOT)" },
      { id: "b3", choices: ["KW_AS", "SB_SEMI", "SB_DOT"], answer: "KW_AS" },
      { id: "b4", choices: ["eat(TK_IDENT)", "eat(KW_AS)", "break"], answer: "eat(TK_IDENT)" }
    ],
    explanation: "- `eat(TK_IDENT)` đầu tiên bảo đảm có ít nhất 1 định danh; chu trình quay lại qua dấu `.` chuyển thành `while (lookAhead->tokenType == SB_DOT) { eat(SB_DOT); eat(TK_IDENT); }`.\n- Nhánh tùy chọn `[ AS IDENT ]` chuyển thành `if (lookAhead->tokenType == KW_AS) { eat(KW_AS); eat(TK_IDENT); }` trước khi `eat(SB_SEMI);`.",
    ref: "Bài 9 tr.6, 17, 19–20"
  }, {
    id: "ch9-q21", type: "order", level: 3,
    tags: ["vet-goi-ham", "lookahead", "kpl-parser"],
    stem: "Sắp xếp **8 sự kiện** dưới đây theo đúng thứ tự thực thi khi gọi `compileTerm()` (phiên bản BNF trang 14–16) trên dòng token **mới** `a * 5 ;` (lúc bắt đầu, `lookAhead` đang trỏ vào `TK_IDENT(a)`).",
    lookup: ["ch09-term", "ch09-factor"],
    items: [
      { id: "e1", text: "`compileTerm()` gọi `compileFactor()` (khi `lookAhead = a`)" },
      { id: "e2", text: "`compileFactor()` khớp `case TK_IDENT:` và gọi `eat(TK_IDENT)` (`lookAhead` sang `*`)" },
      { id: "e3", text: "`compileTerm()` gọi `compileTerm2()` (khi `lookAhead = *`)" },
      { id: "e4", text: "`compileTerm2()` khớp `case SB_TIMES:` và gọi `eat(SB_TIMES)` (`lookAhead` sang `5`)" },
      { id: "e5", text: "`compileTerm2()` gọi `compileFactor()` (khi `lookAhead = 5`)" },
      { id: "e6", text: "`compileFactor()` khớp `case TK_NUMBER:` và gọi `eat(TK_NUMBER)` (`lookAhead` sang `;`)" },
      { id: "e7", text: "`compileTerm2()` gọi đệ quy `compileTerm2()` (khi `lookAhead = ;`)" },
      { id: "e8", text: "`compileTerm2()` khớp `case SB_SEMICOLON: break;` (không tiêu thụ `;`)" }
    ],
    answerOrder: ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8"],
    explanation: "Lần vết tuần tự: `compileTerm` → `compileFactor(a)` ăn `a` → về `compileTerm` gọi `compileTerm2(*)` → ăn `*` → `compileFactor(5)` ăn `5` → `compileTerm2(;)` → khớp nhãn `FOLLOW` `SB_SEMICOLON: break;` và trả về với `lookAhead = ;`.",
    ref: "Bài 9 tr.5, 14–16"
  }, {
    id: "ch9-q22", type: "table", level: 3, mode: "text",
    tags: ["bao-loi-cu-phap", "vet-goi-ham", "kpl-parser"],
    stem: "Cho 4 đoạn lệnh KPL lỗi (đặt trong thân `BEGIN ... END.` của một chương trình hợp lệ). Dự đoán **mã lỗi đầu tiên** mà bộ phân tích đệ quy xuống chuẩn (`2_Parser`) phát ra. Gõ đúng mã ngắn:\n`MISS_RPAR` = `missingToken(SB_RPAR)` (thiếu `)`);\n`INV_FACTOR` = `error(ERR_INVALIDFACTOR)`;\n`INV_COMP` = `error(ERR_INVALIDCOMPARATOR)`;\n`INV_STMT` = `error(ERR_INVALIDSTATEMENT)`.\n\nVăn phạm KPL (rút gọn phần liên quan; văn phạm đầy đủ ở mục tra cứu):\n```\n<Statements>  ::= <Statement> <Statements2>\n<Statements2> ::= SB_SEMICOLON <Statement> <Statements2> | ε\n<Statement>   ::= <AssignSt> | <CallSt> | <GroupSt> | <IfSt> | <WhileSt> | <ForSt> | ε\n<AssignSt>    ::= TK_IDENT <Indexes> SB_ASSIGN <Expression>\n<GroupSt>     ::= KW_BEGIN <Statements> KW_END\n<IfSt>        ::= KW_IF <Condition> KW_THEN <Statement> <ElseSt>\n<ElseSt>      ::= KW_ELSE <Statement> | ε\n<Condition>   ::= <Expression> <Condition2>\n<Condition2>  ::= SB_EQ <Expression> | SB_NEQ <Expression> | SB_LE <Expression>\n                | SB_LT <Expression> | SB_GE <Expression> | SB_GT <Expression>\n<Expression>  ::= SB_PLUS <Expression2> | SB_MINUS <Expression2> | <Expression2>\n<Expression2> ::= <Term> <Expression3>\n<Expression3> ::= SB_PLUS <Term> <Expression3> | SB_MINUS <Term> <Expression3> | ε\n<Term>        ::= <Factor> <Term2>\n<Term2>       ::= SB_TIMES <Factor> <Term2> | SB_SLASH <Factor> <Term2> | ε\n<Factor>      ::= TK_NUMBER | TK_CHAR | TK_IDENT | TK_IDENT <Indexes>\n                | TK_IDENT <Arguments> | SB_LPAR <Expression> SB_RPAR\n```\nQuy ước báo lỗi:\n- Mỗi ký hiệu không kết thúc là một hàm; `eat(T)` gặp token khác `T` thì gọi `missingToken(T)`.\n- Hàm có vế `ε` thoát êm khi `lookAhead` thuộc `FOLLOW` của ký hiệu đó.\n- Không chọn được vế nào thì hàm gọi `error` với mã của riêng nó: `<Statement>` là `ERR_INVALIDSTATEMENT`, `<Condition2>` là `ERR_INVALIDCOMPARATOR`, `<Factor>` là `ERR_INVALIDFACTOR`.\n\n**Không cần mở code:** hãy lần theo văn phạm trên và xem hàm nào gặp token không hợp lệ đầu tiên.",
    lookup: ["kpl-bnf"],
    corner: "Đoạn lệnh KPL lỗi", cols: ["Mã lỗi đầu tiên"],
    rows: [
      "`x := (a + 1 ;`",
      "`x := * a;`",
      "`IF a + 1 THEN x := 2;`",
      "`BEGIN + x := 1 END.`"
    ],
    answer: { "0|0": "MISS_RPAR", "1|0": "INV_FACTOR", "2|0": "INV_COMP", "3|0": "INV_STMT" },
    explanation: "- `x := (a + 1 ;`: sau `(` ăn `a + 1`, `Expression3` gặp `;` ∈ `FOLLOW` nên `break`, quay lại `compileFactor` gọi `eat(SB_RPAR)` thấy `;` ⇒ `missingToken(SB_RPAR)` (`MISS_RPAR`).\n- `x := * a;`: sau `:=`, `compileFactor` gặp `*` (`SB_TIMES`) rơi vào `default:` ⇒ `ERR_INVALIDFACTOR` (`INV_FACTOR`).\n- `IF a + 1 THEN x := 2;`: `compileCondition` phân tích xong biểu thức `a + 1`, sang `compileCondition2` gặp `THEN` (không phải toán tử so sánh `=`, `!=`, `<`, `<=`, `>`, `>=`) ⇒ `ERR_INVALIDCOMPARATOR` (`INV_COMP`).\n- `BEGIN + x := 1 END.`: sau `BEGIN`, `compileStatement` gặp `+` (không thuộc `FIRST` hay `FOLLOW(Statement)`) ⇒ `ERR_INVALIDSTATEMENT` (`INV_STMT`).",
    ref: "Bài 9 tr.9, 13–14, 18; bài thực hành Parser"
  }, {
    id: "ch9-q23", type: "single", level: 3,
    tags: ["vong-lap-so-do", "de-quy"],
    stem: "Cho văn phạm đệ quy trái **mới**: `OrExpr → OrExpr KW_OR AndExpr | AndExpr`. Đoạn code C nào cài đặt đúng `compileOrExpr()` bằng vòng lặp `while`?",
    options: [
      {
        id: "a",
        text: "```c\nvoid compileOrExpr(void) {\n  compileAndExpr();\n  while (lookAhead->tokenType == KW_OR) {\n    eat(KW_OR);\n    compileAndExpr();\n  }\n}\n```",
        why: "Đúng: `OrExpr` sinh ra `AndExpr (OR AndExpr)*` — gọi `compileAndExpr()` một lần cho toán hạng đầu, rồi lặp `≥ 0` lần cặp `OR AndExpr`."
      },
      {
        id: "b",
        text: "```c\nvoid compileOrExpr(void) {\n  while (lookAhead->tokenType == KW_OR) {\n    eat(KW_OR);\n    compileAndExpr();\n  }\n  compileAndExpr();\n}\n```",
        why: "Sai: đặt vòng `while` trước `compileAndExpr()` không khớp luật nào và khi gặp `a OR b` sẽ gọi `compileAndExpr()` đọc `a` rồi thoát luôn, bỏ sót `OR b`."
      },
      {
        id: "c",
        text: "```c\nvoid compileOrExpr(void) {\n  compileAndExpr();\n  if (lookAhead->tokenType == KW_OR) {\n    eat(KW_OR);\n    compileAndExpr();\n  }\n}\n```",
        why: "Sai: dùng `if` thay `while` chỉ nhận tối đa 1 phép `OR` (sẽ bỏ sót `a OR b OR c`)."
      },
      {
        id: "d",
        text: "```c\nvoid compileOrExpr(void) {\n  compileAndExpr();\n  do {\n    eat(KW_OR);\n    compileAndExpr();\n  } while (lookAhead->tokenType == KW_OR);\n}\n```",
        why: "Sai: `do ... while` bắt buộc phải có **ít nhất 1** từ khóa `OR`, làm lỗi biểu thức chỉ có 1 toán hạng `AndExpr`."
      }
    ],
    answer: ["a"],
    explanation: "Khử đệ quy trái biến `OrExpr → OrExpr OR AndExpr | AndExpr` thành `AndExpr (OR AndExpr)*`, ứng với gọi `compileAndExpr()` một lần rồi lặp `while (KW_OR)` (`≥ 0` lần).",
    ref: "Bài 9 tr.6, 15, 17"
  }, {
    id: "ch9-q24", type: "single", level: 3,
    tags: ["lookahead", "nhanh-follow", "vet-goi-ham"],
    stem: "Cho văn phạm `LL(1)` **mới** và các hàm đệ quy xuống chuẩn:\n```\nS → KW_DO A B KW_END\nA → TK_ID A | ε\nB → SB_COMMA TK_NUM | ε\n```\nChạy `compileS()` trên dòng token `DO , 7 END` (tức `KW_DO SB_COMMA TK_NUM KW_END`). Ngay tại thời điểm hàm `compileA()` **vừa kết thúc và trả về** cho `compileS()`, biến `lookAhead` đang giữ token nào và `compileA()` đã tiêu thụ bao nhiêu token?",
    options: [
      { id: "a", text: "`lookAhead` là `SB_COMMA` (`,`); `compileA()` tiêu thụ **0** token", why: "Đúng: `FOLLOW(A) = (FIRST(B) \\ {ε}) ∪ {KW_END} = {SB_COMMA, KW_END}`. Khi `compileA()` vào với `lookAhead = SB_COMMA`, nó khớp nhánh `ε` (`case SB_COMMA: break;`) nên không gọi `eat`/`scan` và trả về ngay với `lookAhead = SB_COMMA`." },
      { id: "b", text: "`lookAhead` là `TK_NUM` (`7`); `compileA()` tiêu thụ 1 token là `,`", why: "Sai: `,` thuộc `FOLLOW(A)` chứ không thuộc `FIRST(A) \\ {ε}`, nên `compileA()` tuyệt đối không ăn dấu `,`." },
      { id: "c", text: "`compileA()` báo lỗi cú pháp tại `,` vì `A` chỉ chấp nhận `TK_ID` hoặc `KW_END`", why: "Sai: vì `B → SB_COMMA TK_NUM | ε`, `SB_COMMA` nằm trong `FIRST(B)` nên nằm trong `FOLLOW(A)`." },
      { id: "d", text: "`lookAhead` là `KW_END`; `compileA()` bỏ qua `, 7`", why: "Sai: `compileB()` mới là hàm tiêu thụ `,` và `7` sau khi `compileA()` trả về." }
    ],
    answer: ["a"],
    explanation: "Đây là minh họa trực quan cho bất biến thoát thủ tục (tr.7) khi nhánh `ε` khớp theo `FOLLOW`: `compileA()` kiểm tra `SB_COMMA ∈ FOLLOW(A)`, không tiêu thụ gì và trả `lookAhead = SB_COMMA` cho `compileB()` xử lý.",
    ref: "Bài 9 tr.7, 13, 16"
  }, {
    id: "ch9-q25", type: "single", level: 3,
    tags: ["eat-scan", "lookahead", "bao-loi-cu-phap"],
    stem: "Do hiểu nhầm dòng \"Đọc từ tố tiếp\" ở slide trang 5, một sinh viên viết thêm `scan();` ở **dòng đầu tiên** của hàm `compileBasicType()` (trong khi `compileVarDecl()` vẫn giữ nguyên chuẩn `eat(TK_IDENT); eat(SB_COLON); compileBasicType(); eat(SB_SEMICOLON);`):\n```c\nvoid compileBasicType(void) {\n  scan(); // <--- sinh viên thêm nhầm!\n  switch (lookAhead->tokenType) {\n  case KW_INTEGER: eat(KW_INTEGER); break;\n  case KW_CHAR: eat(KW_CHAR); break;\n  default: error(ERR_INVALIDBASICTYPE, lookAhead->lineNo, lookAhead->colNo);\n  }\n}\n```\nKhi phân tích khai báo hợp lệ `VAR x : INTEGER ;`, hàm `compileBasicType()` sẽ hành xử ra sao?",
    options: [
      { id: "a", text: "`scan()` thừa nuốt mất `KW_INTEGER` khiến `lookAhead` nhảy sang `SB_SEMICOLON` (`;`), và `switch` báo lỗi `ERR_INVALIDBASICTYPE` tại `;`", why: "Đúng: `eat(SB_COLON)` trước đó đã gọi `scan()` đưa sẵn `KW_INTEGER` vào `lookAhead`. Lệnh `scan()` thừa đẩy `KW_INTEGER` sang `currentToken` và đọc `;` vào `lookAhead`, khiến `switch` rơi vào `default:`." },
      { id: "b", text: "Chạy bình thường vì `compileBasicType()` vốn cần đọc token đầu của kiểu từ luồng vào", why: "Sai: `lookAhead` luôn đọc trước sẵn từ tố từ bước `eat(SB_COLON)` của `compileVarDecl()`." },
      { id: "c", text: "`compileBasicType()` vẫn khớp `KW_INTEGER`, nhưng `compileVarDecl()` báo `missingToken(SB_SEMICOLON)`", why: "Sai: `scan()` chạy **trước** `switch` trong `compileBasicType()`, nên `KW_INTEGER` bị mất ngay trước khi kiểm `switch`." },
      { id: "d", text: "Gọi `missingToken(KW_INTEGER)` bên trong `eat(KW_INTEGER)`", why: "Sai: `lookAhead` là `SB_SEMICOLON` nên `switch` rơi vào `default: error(ERR_INVALIDBASICTYPE, ...)`, không vào `case KW_INTEGER:`." }
    ],
    answer: ["a"],
    explanation: "Bất biến của đệ quy xuống (tr.7): mọi hàm `compileXxx()` khi được gọi đều đã có sẵn token đầu tiên nằm trong `lookAhead`. Thêm `scan()` ở đầu hàm luôn làm mất 1 token.",
    ref: "Bài 9 tr.5, 7, 9, 11"
  },

  /* ======================= MỨC 4 – VẬN DỤNG CAO (5) ======================= */
  {
    id: "ch9-q26", type: "scenario", level: 4,
    stem: "Xét hàm `compileTerm` dùng vòng lặp trên **slide trang 17**:\n```c\nvoid compileTerm(void) {\n  compileFactor();\n  while (lookAhead->tokenType == SB_TIMES || lookAhead->tokenType == SB_SLASH) )\n    switch (lookAhead->tokenType) {\n  if (lookAhead->tokenType == SB_TIMES)\n    { eat(SB_TIMES); compileFactor(); }\n  else\n    { eat(SB_SLASH); compileFactor(); }\n}\n```\nSo sánh đoạn code này với bản BNF đệ quy chuẩn (`compileTerm` + `compileTerm2`) trên **slide trang 16** (code ở mục tra cứu). Các luật liên quan:\n```\n<Statements>  ::= <Statement> <Statements2>\n<Statements2> ::= SB_SEMICOLON <Statement> <Statements2> | ε\n<AssignSt>    ::= TK_IDENT <Indexes> SB_ASSIGN <Expression>\n<Expression>  ::= SB_PLUS <Expression2> | SB_MINUS <Expression2> | <Expression2>\n<Expression2> ::= <Term> <Expression3>\n<Expression3> ::= SB_PLUS <Term> <Expression3> | SB_MINUS <Term> <Expression3> | ε\n<Term>        ::= <Factor> <Term2>\n<Term2>       ::= SB_TIMES <Factor> <Term2> | SB_SLASH <Factor> <Term2> | ε\n```\nTrong bản BNF của bài thực hành, `compileExpression3` viết cùng kiểu với `compileTerm2`: nhánh `+`, nhánh `-`, các `case` thuộc `FOLLOW(Expression3)` chỉ `break;`, còn `default` gọi `error(ERR_INVALIDEXPRESSION, ...)`. Hàm `compileStatements2`:\n```c\nvoid compileStatements2(void) {\n  switch (lookAhead->tokenType) {\n  case SB_SEMICOLON:\n    eat(SB_SEMICOLON); compileStatement(); compileStatements2();\n    break;\n  case KW_END: break;\n  default: eat(SB_SEMICOLON);\n  }\n}\n```",
    lookup: ["ch09-term"],
    parts: [{
      type: "single",
      stem: "(1) Đoạn code trên slide trang 17 mắc những lỗi cú pháp C nào khiến nó **không biên dịch được**?",
      options: [
        { id: "a", text: "Dư một dấu `)` ở cuối điều kiện `while (...) )` và sót một dòng `switch (lookAhead->tokenType) {` bỏ dở (không có `case` và thiếu `}` đóng khớp)", why: "Đúng: trình biên dịch C báo lỗi cú pháp ngay tại hai vị trí này." },
        { id: "b", text: "Thiếu dấu `{` mở thân `while` nhưng không dư dấu `)` nào", why: "Sai: dòng `while` rõ ràng dư một dấu `)` ở cuối (`== SB_SLASH) )`), và có dòng `switch (...) {` thừa lọt vào thân." },
        { id: "c", text: "Không thể gọi `compileFactor()` hai lần bên trong cùng một hàm", why: "Sai: hàm `compileFactor()` có thể được gọi bao nhiêu lần tùy theo cấu trúc luật." },
        { id: "d", text: "Không có lỗi cú pháp C nào; đoạn code trên slide trang 17 biên dịch và chạy bình thường", why: "Sai: slide trang 17 bị lỗi gõ khi chuyển từ mẫu `switch` sang `if ... else`." }
      ],
      answer: ["a"],
      explanation: "Đoạn `compileTerm` trên slide trang 17 bị lỗi cú pháp C ở dấu `)` thừa cuối `while` và dòng `switch (lookAhead->tokenType) {` thừa."
    }, {
      type: "single",
      stem: "(2) Sau khi sửa sạch lỗi cú pháp C ở bản `while` (bỏ dấu `)` thừa và bỏ dòng `switch`, bọc thân `while` bằng `{ ... }`), cho chạy trên lệnh gán lỗi `x := a b ;` (thiếu toán tử giữa `a` và `b`). Vị trí và mã lỗi của bản BNF (tr.16) khác bản `while` (tr.17) thế nào?",
      options: [
        { id: "a", text: "Bản BNF báo `ERR_INVALIDTERM` ngay trong `compileTerm2()`; bản `while` thoát khỏi `compileTerm()` với `lookAhead = b`, để `compileExpression3()` báo `ERR_INVALIDEXPRESSION`", why: "Đúng: trong bản BNF, `compileTerm2()` kiểm `FOLLOW(Term2)` nên bắt lỗi `b` ngay. Trong bản `while`, `b` khác `*` và `/` nên vòng lặp kết thúc bình thường và đẩy token `b` lên `compileExpression3()`." },
        { id: "b", text: "Cả hai bản đều báo `ERR_INVALIDTERM` tại `b` ngay trong `compileTerm()`", why: "Sai: bản `while` không hề có lệnh `error(ERR_INVALIDTERM, ...)` bên trong `compileTerm()`." },
        { id: "c", text: "Bản `while` báo `ERR_INVALIDFACTOR` ở lần gọi `compileFactor()` thứ hai", why: "Sai: vì `b` không phải `*` hay `/` nên `while` không lặp lần thứ hai." },
        { id: "d", text: "Bản `while` chấp nhận luôn `x := a b ;` là lệnh hợp lệ", why: "Sai: `compileExpression3()` ở ngoài chỉ chấp nhận `+`, `-` và `FOLLOW(Expression3)` (không chứa `TK_IDENT`) nên vẫn báo lỗi." }
      ],
      answer: ["a"],
      explanation: "Loại bỏ phần kiểm `FOLLOW` trong `compileTerm` không làm sai tập xâu được chấp nhận, nhưng **làm dịch chuyển hàm bắt lỗi và mã lỗi** sang thủ tục cha kiểm `FOLLOW` gần nhất."
    }, {
      type: "single",
      stem: "(3) Nếu tiếp tục thay cả `compileExpression3()` (BNF) bằng vòng lặp `while (lookAhead == SB_PLUS || lookAhead == SB_MINUS)` (không kiểm `FOLLOW(Expression3)`), thì trên cùng lệnh lỗi `x := a b ;`, lỗi bị đẩy tới đâu?",
      options: [
        { id: "a", text: "Thoát `compileExpression()` và `compileAssignSt()`, bị `compileStatements2()` (vẫn dùng kiểm `FOLLOW`) chặn tại `b` bằng `eat(SB_SEMICOLON)` → báo `Missing ';'`", why: "Đúng: trong `2_Parser`, `compileStatements2()` sau khi hết `compileStatement()` thấy `b` không phải `;` hay `END` nên nhảy vào nhánh `default: eat(SB_SEMICOLON);` báo `Missing ';'` (hoặc `ERR_INVALIDSTATEMENT` nếu sửa thành báo lỗi ở `Statements2`)." },
        { id: "b", text: "Vẫn dừng tại `compileExpression2()` và báo `ERR_INVALIDEXPRESSION`", why: "Sai: nếu bỏ `compileExpression3()` kiểm `FOLLOW` thì trong biểu thức không còn chỗ nào giữ `ERR_INVALIDEXPRESSION`." },
        { id: "c", text: "Báo `ERR_INVALIDFACTOR` ở `b`", why: "Sai: `compileFactor` không bao giờ được gọi với `lookAhead = b` vì thiếu dấu `+`/`-`/`*`/`/`." },
        { id: "d", text: "Thoát cả `compileProgram()` mà không phát hiện lỗi", why: "Sai: `compileStatements2()` vẫn đòi `;` hoặc `END` tiếp theo nên phát hiện ra `b` lạc chỗ." }
      ],
      answer: ["a"],
      explanation: "Chuỗi dịch chuyển lỗi: `compileTerm2` (`ERR_INVALIDTERM`) → `compileExpression3` (`ERR_INVALIDEXPRESSION`) → `compileStatements2` (`Missing ';'`).",
      ref: "Bài 9 tr.16–17; bài thực hành Parser"
    }],
    explanation: "Qua lỗi slide tr.17 thấy rõ hai khía cạnh: (1) kiểm cú pháp C cẩn thận khi chuyển sơ đồ thành vòng lặp; (2) sự đánh đổi giữa bản BNF kiểm `FOLLOW` (bắt lỗi sát ngữ cảnh biểu thức/số hạng) và bản `while` (gọn stack, đẩy lỗi ra ngoài).",
    ref: "Bài 9 tr.16–17"
  }, {
    id: "ch9-q27", type: "scenario", level: 4,
    stem: "Quan sát sơ đồ `block` (trang 19) và đoạn code `compileBlock` rút gọn từ **slide trang 20**:\n```c\nvoid compileBlock(void) {\n  if (lookAhead->tokenType == KW_CONST) {\n    eat(KW_CONST);\n    while (lookAhead->tokenType == TK_IDENT) { eat(TK_IDENT); eat(SB_EQ); compileConstant(); eat(SB_SEMICOLON); }\n  else if (lookAhead->tokenType == KW_TYPE) {\n    eat(KW_TYPE);\n    while (lookAhead->tokenType == TK_IDENT) { eat(TK_IDENT); eat(SB_EQ); compileType(); eat(SB_SEMICOLON); }\n  else if (lookAhead->tokenType == KW_VAR) {\n    eat(KW_VAR);\n    while (lookAhead->tokenType == TK_IDENT) { eat(TK_IDENT); eat(SB_COLON); compileType(); eat(SB_SEMICOLON); }\n  while ((lookAhead->tokenType == KW_FUNCTION) || (lookAhead->tokenType == KW_PROCEDURE)) { ... }\n  else {\n    eat(KW_BEGIN);\n    compileStatement();\n    while (lookAhead->tokenType == SB_SEMICOLON) { eat(SB_SEMICOLON); compileStatement(); }\n    eat(KW_END);\n  }\n}\n```",
    images: ["ch09-block"],
    parts: [{
      type: "multi",
      stem: "(1) Chọn **tất cả** các lỗi thật của đoạn code `compileBlock` trên slide trang 20 (bỏ qua phần `...` trong `FUNCTION`/`PROCEDURE`).",
      options: [
        { id: "a", text: "**Lỗi cú pháp C:** thiếu dấu `}` đóng 3 khối `if` (`CONST`, `TYPE`, `VAR`) và đặt từ khóa `else` ngay sau vòng lặp `while (KW_FUNCTION || KW_PROCEDURE)`", why: "Đúng: đoạn code trên slide trang 20 không biên dịch được vì thiếu 3 dấu `}` và `else` mồ côi sau `while`." },
        { id: "b", text: "**Lỗi logic cấu trúc:** nối các phần `CONST`, `TYPE`, `VAR` và `BEGIN...END` bằng `else if` / `else` làm chúng loại trừ nhau thay vì đi **nối tiếp tuần tự**", why: "Đúng: một `block` có thể vừa có `CONST`, vừa có `TYPE`, vừa có `VAR`, và luôn bắt buộc có `BEGIN...END` ở cuối." },
        { id: "c", text: "**Lỗi số lần lặp:** sau `eat(KW_CONST)`, `eat(KW_TYPE)`, `eat(KW_VAR)` dùng ngay `while (TK_IDENT)` cho phép `0` khai báo, trái với sơ đồ tr.19 và BNF yêu cầu `≥ 1` khai báo", why: "Đúng: trong KPL (luật 02, 04, 06), nếu đã viết từ khóa `CONST` thì phải có ít nhất 1 `TK_IDENT = Constant ;` (phải dùng `do...while` hoặc gọi 1 lần trước `while`)." },
        { id: "d", text: "Vòng `while` cho `FUNCTION`/`PROCEDURE` sai vì bắt buộc mỗi khối phải có ít nhất 1 hàm hoặc thủ tục", why: "Sai: trên sơ đồ tr.19 và BNF (luật 22 `<SubDecls> ::= ε`), chương trình con là tùy chọn (`≥ 0` lần), nên `while` là hoàn toàn đúng." },
        { id: "e", text: "Vòng lặp `while (lookAhead == SB_SEMICOLON)` bên trong `BEGIN...END` sai vì cho phép có 0 lệnh", why: "Sai: trước `while` đã gọi `compileStatement();` một lần (nhận `≥ 1` statement phân cách bởi `;`, trong đó bản thân statement có thể rỗng)." }
      ],
      answer: ["a", "b", "c"],
      explanation: "Slide tr.20 mắc cả 3 lỗi: lỗi cú pháp C (thiếu `}`, `else` sau `while`), lỗi `else if`/`else` loại trừ các phần nối tiếp, và lỗi `while` cho phép 0 khai báo sau `CONST`/`TYPE`/`VAR`."
    }, {
      type: "single",
      stem: "(2) Giả sử đã thêm đủ 3 dấu `}` đóng nhưng **vẫn giữ nguyên** `else if` và `else` như slide tr.20. Chạy hàm trên chương trình hợp lệ `PROGRAM P; CONST c = 1; BEGIN END.`, kết quả lỗi gì xảy ra?",
      options: [
        { id: "a", text: "`compileBlock()` xử lý xong `CONST c = 1;`, bỏ qua `else if (KW_TYPE)` và `else if (KW_VAR)` lẫn `else { eat(KW_BEGIN)... }` rồi thoát về `compileProgram()`, khiến `eat(SB_PERIOD)` báo `Missing '.'` tại `BEGIN`", why: "Đúng: vì nhánh `if (KW_CONST)` đã chạy (kèm giả sử cấu trúc `else` không báo lỗi C hoặc `else` gắn vào đâu), phần `BEGIN END` bị nhảy qua nên `compileProgram` chờ `.` ngay tại `BEGIN`." },
        { id: "b", text: "Báo `ERR_INVALIDSTATEMENT` ngay sau `CONST`", why: "Sai: hàm không hề đi vào nhánh `BEGIN...END` để gọi `compileStatement()`." },
        { id: "c", text: "Báo `missingToken(KW_TYPE)` tại `BEGIN`", why: "Sai: `TYPE` là phần tùy chọn, không có lệnh `eat(KW_TYPE)` khi `lookAhead` không phải `KW_TYPE`." },
        { id: "d", text: "Phân tích thành công bình thường vì `CONST` đã là phần tử đầu tiên của block", why: "Sai: phần `BEGIN END` vẫn chưa được đọc, nên `eat(SB_PERIOD)` đụng ngay `KW_BEGIN`." }
      ],
      answer: ["a"],
      explanation: "Do `else if` và `else` biến các khối nối tiếp thành các nhánh loại trừ, hễ có `CONST` (hoặc `TYPE`, `VAR`) là phần thân `BEGIN...END` bị bỏ qua.",
      ref: "Bài 9 tr.19–20"
    }, {
      type: "single",
      stem: "(3) Đối chiếu với `compileBlock()` của bài thực hành `2_Parser` (đã lược các lệnh `assert`):\n```c\nvoid compileBlock(void) {\n  if (lookAhead->tokenType == KW_CONST) {\n    eat(KW_CONST);\n    compileConstDecl();\n    compileConstDecls();\n    compileBlock2();\n  }\n  else compileBlock2();\n}\nvoid compileConstDecls(void) {\n  while (lookAhead->tokenType == TK_IDENT)\n    compileConstDecl();\n}\n```\n`compileBlock2()` phân tích phần còn lại của khối, bắt đầu từ `TYPE`. Vì sao hàm này dù có `if (KW_CONST) ... else compileBlock2();` vẫn **đúng**?",
      options: [
        { id: "a", text: "Vì cả hai nhánh (cuối thân `if (KW_CONST)` **và** nhánh `else`) đều gọi tiếp `compileBlock2()`, kèm bên trong `if (KW_CONST)` gọi `compileConstDecl();` một lần trước `compileConstDecls()` (`while`)", why: "Đúng: `if (KW_CONST) { eat(KW_CONST); compileConstDecl(); compileConstDecls(); compileBlock2(); } else compileBlock2();` bảo đảm 2 điều: `CONST` có `≥ 1` khai báo, và dù có `CONST` hay không thì luôn đi tiếp sang `compileBlock2()` (`TYPE`), rồi `compileBlock3()` (`VAR`), `compileBlock4()` (`SubDecls`), `compileBlock5()` (`BEGIN...END`)." },
        { id: "b", text: "Vì trong `2_Parser`, `compileBlock()` gọi lại chính `compileBlock()` ở cuối mỗi nhánh", why: "Sai: gọi `compileBlock()` sẽ lặp vô hạn hoặc cho phép `CONST` xuất hiện lại sau `VAR`; thực tế nó gọi `compileBlock2()` → `compileBlock3()` → `compileBlock4()` → `compileBlock5()`." },
        { id: "c", text: "Vì `2_Parser` bắt buộc mọi block phải có đủ cả `CONST`, `TYPE` và `VAR`", why: "Sai: cả 3 phần khai báo đều là tùy chọn." },
        { id: "d", text: "Vì `2_Parser` bỏ hoàn toàn từ khóa `else` và chỉ dùng 1 hàm duy nhất", why: "Sai: `2_Parser` tách thành 5 hàm `compileBlock`..`compileBlock5` tương ứng đúng 1-1 với các luật BNF 02–10 của KPL." }
      ],
      answer: ["a"],
      explanation: "`2_Parser` cài đặt trực tiếp các luật BNF 02–10: `compileConstDecl()` đứng trước `compileConstDecls()` bảo đảm `≥ 1`, và cả hai nhánh `if`/`else` đều chuyển tiếp sang `compileBlock2()`.",
      ref: "Bài 9 tr.19–20; bài thực hành Parser"
    }],
    explanation: "Bộ 3 lỗi ở `compileBlock` tr.20 là ví dụ đắt giá: chuyển từ sơ đồ phức hợp sang code C đòi hỏi phân biệt rõ **nối tiếp tùy chọn** (chuỗi `if` độc lập hoặc `compileBlock2()` ở cả hai nhánh) với **rẽ nhánh loại trừ** (`else if`), và phân biệt chu trình **lặp `≥ 1`** với **lặp `≥ 0`**.",
    ref: "Bài 9 tr.19–20; bài thực hành Parser"
  }, {
    id: "ch9-q28", type: "scenario", level: 4,
    stem: "Xét tương tác giữa `compileStatement` (trang 13) và `compileIfSt` (trong `2_Parser`, dòng 993–1007):\n```c\nvoid compileIfSt(void) {\n  eat(KW_IF); compileCondition(); eat(KW_THEN); compileStatement();\n  if (lookAhead->tokenType == KW_ELSE) compileElseSt();\n}\nvoid compileElseSt(void) { eat(KW_ELSE); compileStatement(); }\n```\nCho dòng lệnh KPL lồng nhau (đặt trong `BEGIN ... END`, có lệnh rỗng ngay sau `THEN` thứ hai):\n`IF c1 = 1 THEN IF c2 = 2 THEN ELSE x := 1;`",
    lookup: ["ch09-statement"],
    parts: [{
      type: "single",
      stem: "(1) Khi `compileIfSt()` của lệnh `IF` **bên trong** (`IF c2 = 2 THEN ...`) gọi `compileStatement()` sau khi ăn `KW_THEN`, biến `lookAhead` đang là `KW_ELSE`. Điều gì xảy ra ngay trong `compileStatement()` đó?",
      options: [
        { id: "a", text: "Khớp `case KW_ELSE: break;` (vì `KW_ELSE ∈ FOLLOW(Statement)`), không tiêu thụ `KW_ELSE` và trả về ngay cho `compileIfSt()` bên trong", why: "Đúng: lệnh giữa `THEN` trong và `ELSE` là `<Statement> ::= ε`, nên `compileStatement()` thoát mà giữ nguyên `lookAhead = KW_ELSE`." },
        { id: "b", text: "`compileStatement()` tiêu thụ luôn `KW_ELSE` rồi mới trả về", why: "Sai: cụm `case` của `FOLLOW` chỉ `break;`, không gọi `eat(KW_ELSE)`." },
        { id: "c", text: "`compileStatement()` gọi đệ quy `compileElseSt()`", why: "Sai: `compileStatement()` không có nhánh cho `KW_ELSE` gọi hàm nào cả; `compileIfSt()` mới là hàm gọi `compileElseSt()`." },
        { id: "d", text: "Báo lỗi `ERR_INVALIDSTATEMENT` vì trước `ELSE` không được để trống lệnh", why: "Sai: `<Statement> ::= ε` và `KW_ELSE ∈ FOLLOW(Statement)`." }
      ],
      answer: ["a"],
      explanation: "`compileStatement()` nhận ra `KW_ELSE` là một trong 3 token `FOLLOW(Statement)` nên kết thúc bằng `break;`, để nguyên `lookAhead = KW_ELSE`.",
    }, {
      type: "single",
      stem: "(2) Ngay sau khi `compileStatement()` đó trả về, lệnh `if (lookAhead->tokenType == KW_ELSE) compileElseSt();` thực thi ở `compileIfSt` nào? Điều này phản ánh quy tắc nào của dangling-else?",
      options: [
        { id: "a", text: "Thực thi ở `compileIfSt` **bên trong** (gần `ELSE` nhất) → `KW_ELSE` được ghép cho `IF c2 = 2`, phản ánh quy tắc tham lam \"`ELSE` thuộc về `IF` gần nó nhất\"", why: "Đúng: lời gọi `compileIfSt` trong chưa trả về nên chính nó kiểm tra `if (KW_ELSE)` và ăn `ELSE x := 1`, còn `compileIfSt` ngoài nhận lại `lookAhead` đã qua `x := 1` (không còn `KW_ELSE`)." },
        { id: "b", text: "Thực thi ở `compileIfSt` **bên ngoài** (`IF c1 = 1`) vì `IF` trong không có lệnh giữa `THEN` và `ELSE`", why: "Sai: `compileIfSt` trong hoàn toàn nắm quyền kiểm tra `lookAhead == KW_ELSE` ngay sau khi `compileStatement()` của nó kết thúc." },
        { id: "c", text: "Cả hai `compileIfSt` cùng vào `compileElseSt()`", why: "Sai: `compileElseSt()` trong đã tiêu thụ hết `ELSE x := 1`." },
        { id: "d", text: "Báo lỗi nhập nhằng không biên dịch được", why: "Sai: đệ quy trên xuống giải quyết nhập nhằng `IfSt` một cách tất định bằng cách ưu tiên tiêu thụ `KW_ELSE` ngay khi có thể." }
      ],
      answer: ["a"],
      explanation: "Do `compileIfSt` trong đang nằm ở đỉnh call stack, nó kiểm tra `if (lookAhead == KW_ELSE)` trước `compileIfSt` ngoài — tự động cài đặt quy ước \"else thuộc if gần nhất\".",
    }, {
      type: "single",
      stem: "(3) Nếu lập trình viên xóa mất dòng `case KW_ELSE:` khỏi tập `FOLLOW` trong `compileStatement` (chỉ giữ lại `case SB_SEMICOLON:` và `case KW_END:`), hậu quả là gì?",
      options: [
        { id: "a", text: "Các lệnh rỗng đứng ngay trước `ELSE` (như `IF c1 = 1 THEN ELSE x := 1`) bị `compileStatement` báo lỗi `ERR_INVALIDSTATEMENT` thay vì cho phép `EmptySt`", why: "Đúng: khi thân nhánh `THEN` rỗng và gặp ngay `KW_ELSE`, `compileStatement` rơi xuống `default:`." },
        { id: "b", text: "Mọi câu lệnh `IF ... THEN x := 1 ELSE y := 2` (có lệnh khác rỗng sau `THEN`) cũng đều bị báo lỗi", why: "Sai: với `x := 1`, `compileStatement` đi vào `compileAssignSt`, trong đó `Expression3` có `KW_ELSE` trong `FOLLOW(Expression3)` nên vẫn chạy bình thường; chỉ trường hợp thân `THEN` là lệnh rỗng (`ε`) mới lỗi." },
        { id: "c", text: "`ELSE` sẽ tự động ghép cho `IF` bên ngoài thay vì `IF` bên trong", why: "Sai: `compileStatement` báo lỗi và thoát luôn, không ghép `ELSE` cho ai cả." },
        { id: "d", text: "Không có hậu quả gì vì `KW_ELSE` vốn không nằm trong `FOLLOW(Statement)`", why: "Sai: từ luật 60 `<IfSt> ::= KW_IF <Condition> KW_THEN <Statement> <ElseSt>` và luật 61 `<ElseSt> ::= KW_ELSE <Statement>`, `KW_ELSE` thuộc `FIRST(ElseSt)` nên chắc chắn thuộc `FOLLOW(Statement)`." }
      ],
      answer: ["a"],
      explanation: "Vì `KW_ELSE ∈ FOLLOW(Statement)`, thiếu `case KW_ELSE:` trong `compileStatement` sẽ làm hỏng tất cả các câu lệnh `IF` có nhánh `THEN` rỗng ngay trước `ELSE`.",
      ref: "Bài 9 tr.13; bài thực hành Parser"
    }],
    explanation: "Câu hỏi nối liền lý thuyết `FOLLOW` (Bài 7–8) với cài đặt `compileStatement`/`compileIfSt` (Bài 9): `KW_ELSE ∈ FOLLOW(Statement)` cho phép nhánh `THEN` rỗng, và vị trí đỉnh call stack tự nhiên giải quyết dangling-else cho `IF` gần nhất.",
    ref: "Bài 9 tr.13; bài thực hành Parser"
  }, {
    id: "ch9-q29", type: "multi", level: 4, partial: true,
    tags: ["go-loi-parser", "nhanh-follow", "nhan-tu-trai-code", "lookahead"],
    stem: "Cho văn phạm `LL(1)` **mới** (một phần sau nhân tử trái `TK_ID`):\n```\nList     → TK_LBRACK Items TK_RBRACK\nItems    → Elem More | ε\nMore     → TK_COMMA Elem More | ε\nElem     → TK_NUM | TK_ID ElemTail\nElemTail → TK_COLON TK_NUM | ε\n```\nĐoạn code C cài đặt bên dưới có **5 vị trí đánh số `(1)`–`(5)`**. Hãy soát lỗi và chọn **tất cả** các vị trí **SAI**.",
    code: `void compileList(void) {
  /* (1) */ eat(TK_LBRACK); compileItems(); eat(TK_RBRACK);
}
void compileMore(void) {
  switch (lookAhead->tokenType) {
  case TK_COMMA:
    eat(TK_COMMA); compileElem();
    /* (2) */ break;
  case TK_RBRACK:
    /* (3) */ eat(TK_RBRACK); break;
  default: error(ERR_INVALIDLIST, lookAhead->lineNo, lookAhead->colNo);
  }
}
void compileElem(void) {
  switch (lookAhead->tokenType) {
  case TK_NUM: eat(TK_NUM); break;
  case TK_ID:
    /* (4) */ eat(TK_ID);
    if (lookAhead->tokenType == TK_COLON) { eat(TK_COLON); eat(TK_NUM); }
    break;
  default: error(ERR_INVALIDLIST, lookAhead->lineNo, lookAhead->colNo);
  }
}
void compileItems(void) {
  switch (lookAhead->tokenType) {
  case TK_NUM: case TK_ID: compileElem(); compileMore(); break;
  case TK_RBRACK:
    /* (5) */
  default: error(ERR_INVALIDLIST, lookAhead->lineNo, lookAhead->colNo);
  }
}`,
    options: [
      { id: "a", text: "Vị trí `(2)`: thiếu lời gọi đệ quy `compileMore();` trước `break;` trong `case TK_COMMA:`", why: "Đúng là lỗi: theo luật `More → TK_COMMA Elem More`, thiếu `compileMore()` khiến danh sách chỉ nhận tối đa 2 phần tử `[1, 2]` và lỗi ở `[1, 2, 3]`." },
      { id: "b", text: "Vị trí `(3)`: gọi `eat(TK_RBRACK)` trong nhánh `FOLLOW(More)` làm mất dấu `]` của `compileList()`", why: "Đúng là lỗi: `TK_RBRACK ∈ FOLLOW(More)` là nhánh `ε`, không được tiêu thụ `]`; khi về `compileList()`, lệnh `eat(TK_RBRACK)` sẽ báo `Missing ']'`." },
      { id: "c", text: "Vị trí `(5)`: thiếu `break;` ở `case TK_RBRACK:` trong `compileItems()` khiến danh sách rỗng `[]` rơi xuống `default: error(...)`", why: "Đúng là lỗi: `TK_RBRACK ∈ FOLLOW(Items)` nhưng không có `break;` nên rơi thẳng vào `default:`." },
      { id: "d", text: "Vị trí `(1)`: `compileList()` thiếu lệnh `scan();` ở đầu hàm trước `eat(TK_LBRACK)`", why: "Sai: `(1)` hoàn toàn đúng; `lookAhead` đã đọc trước `[` rồi." },
      { id: "e", text: "Vị trí `(4)`: đáng lẽ phải kiểm tra `if (lookAhead == TK_COLON)` trước rồi mới `eat(TK_ID)`", why: "Sai: `(4)` hoàn toàn đúng; phải `eat(TK_ID)` trước thì `lookAhead` mới chuyển sang `TK_COLON` (hoặc token theo sau)." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Ba lỗi thật: `(2)` thiếu đệ quy đuôi `compileMore()`, `(3)` `eat` nhầm token thuộc `FOLLOW(More)`, và `(5)` thiếu `break;` ở nhánh `FOLLOW(Items)` làm hỏng `[]`. Hai vị trí `(1)` và `(4)` là đúng chuẩn.",
    ref: "Bài 9 tr.5–16"
  }, {
    id: "ch9-q30", type: "scenario", level: 4,
    stem: "Cho văn phạm SQL rút gọn **mới** (chưa `LL(1)`):\n```\nQuery   → KW_SELECT SelList KW_FROM TK_ID\nSelList → SB_STAR | Fields\nFields  → Fields SB_COMMA Field | Field\nField   → TK_ID | TK_ID KW_AS TK_ID\n```",
    parts: [{
      type: "single",
      stem: "(1) Để chuyển văn phạm trên sang `LL(1)` trước khi viết các thủ tục đệ quy xuống, cần thực hiện những phép biến đổi nào?",
      options: [
        { id: "a", text: "Khử đệ quy trái cho `Fields` (`Fields → Field Fields2`, `Fields2 → , Field Fields2 | ε`) và nhân tử trái cho `Field` (`Field → TK_ID Field2`, `Field2 → KW_AS TK_ID | ε`)", why: "Đúng: `Fields` bị đệ quy trái trực tiếp, còn `Field` có tiền tố chung `TK_ID`." },
        { id: "b", text: "Chỉ cần khử đệ quy trái cho `Fields`, vì `Field` có độ dài khác nhau nên đã là `LL(1)`", why: "Sai: `TK_ID` và `TK_ID KW_AS TK_ID` cùng bắt đầu bằng `TK_ID` nên chưa `LL(1)` (cần nhân tử trái hoặc kiểm tra lồng sau `eat(TK_ID)`)." },
        { id: "c", text: "Nhân tử trái cho `SelList` vì `*` và `Fields` trùng nhau", why: "Sai: `FIRST(SB_STAR) = {*}` và `FIRST(Fields) = {TK_ID}` hoàn toàn rời nhau." },
        { id: "d", text: "Khử đệ quy trái cho `Query` và thêm nhánh `ε` cho `Field`", why: "Sai: `Query` không đệ quy trái và danh sách cột sau `SELECT` không được rỗng." }
      ],
      answer: ["a"],
      explanation: "Sau khi khử đệ quy trái `Fields` và nhân tử trái `Field`, toàn bộ văn phạm trở thành `LL(1)` (cùng ngôn ngữ)."
    }, {
      type: "single",
      stem: "(2) Trong văn phạm `LL(1)` sau biến đổi, tập `FOLLOW(Fields2)` và `FOLLOW(Field2)` lần lượt là bao nhiêu?",
      options: [
        { id: "a", text: "`FOLLOW(Fields2) = {KW_FROM}` và `FOLLOW(Field2) = {SB_COMMA, KW_FROM}`", why: "Đúng: `Fields2` ở cuối `Fields` và `Fields` ở cuối `SelList` đứng trước `KW_FROM`; `Field2` ở cuối `Field` đứng trước `Fields2` (`FIRST = {SB_COMMA, ε}`) nên nhận thêm `KW_FROM`." },
        { id: "b", text: "`FOLLOW(Fields2) = {TK_ID}` và `FOLLOW(Field2) = {SB_COMMA}`", why: "Sai: đứng ngay sau `SelList` là `KW_FROM` chứ không phải `TK_ID`, và `Field` cuối cùng đứng ngay trước `KW_FROM`." },
        { id: "c", text: "`FOLLOW(Fields2) = {SB_COMMA, KW_FROM}` và `FOLLOW(Field2) = {KW_FROM}`", why: "Sai: đã đảo ngược hai tập `FOLLOW` — `SB_COMMA` thuộc `FIRST(Fields2)`, không thuộc `FOLLOW(Fields2)`." },
        { id: "d", text: "`FOLLOW(Fields2) = {$}` và `FOLLOW(Field2) = {SB_COMMA, $}`", why: "Sai: sau `SelList` vẫn còn `KW_FROM TK_ID` nên không có `$`." }
      ],
      answer: ["a"],
      explanation: "`FOLLOW(Fields2) = FOLLOW(Fields) = FOLLOW(SelList) = {KW_FROM}`; từ `Fields → Field Fields2` và `Fields2 → , Field Fields2`, `FOLLOW(Field2) = FOLLOW(Field) = (FIRST(Fields2)\\{ε}) ∪ FOLLOW(Fields2) = {SB_COMMA, KW_FROM}`."
    }, {
      type: "single",
      stem: "(3) Luật `Fields2 → SB_COMMA Field Fields2 | ε` được cài đặt bằng hàm `compileFields2()`. Đoạn code C nào đúng, nếu viết theo kiểu `compileTerm2()` ở slide trang 16 (dùng `switch`; gặp token thuộc `FOLLOW(Fields2)` thì chọn vế `ε`)?",
      options: [
        {
          id: "a",
          text: "```c\nvoid compileFields2(void) {\n  switch (lookAhead->tokenType) {\n  case SB_COMMA: eat(SB_COMMA); compileField(); compileFields2(); break;\n  case KW_FROM: break;\n  default: error(ERR_INVALIDQUERY, lookAhead->lineNo, lookAhead->colNo);\n  }\n}\n```",
          why: "Đúng: xử lý `, Field Fields2`, kiểm `case KW_FROM: break;` cho nhánh `ε`, và báo lỗi ở `default:`."
        },
        {
          id: "b",
          text: "```c\nvoid compileFields2(void) {\n  switch (lookAhead->tokenType) {\n  case SB_COMMA: eat(SB_COMMA); compileField(); compileFields2(); break;\n  case KW_FROM: eat(KW_FROM); break;\n  default: error(ERR_INVALIDQUERY, lookAhead->lineNo, lookAhead->colNo);\n  }\n}\n```",
          why: "Sai: `eat(KW_FROM)` trong `compileFields2` sẽ tiêu thụ mất `FROM` mà `compileQuery` đang chờ."
        },
        {
          id: "c",
          text: "```c\nvoid compileFields2(void) {\n  switch (lookAhead->tokenType) {\n  case SB_COMMA: eat(SB_COMMA); compileField(); break;\n  case KW_FROM: break;\n  default: error(ERR_INVALIDQUERY, lookAhead->lineNo, lookAhead->colNo);\n  }\n}\n```",
          why: "Sai: thiếu lời gọi đệ quy `compileFields2();` nên không đọc được 3 cột trở lên."
        },
        {
          id: "d",
          text: "```c\nvoid compileFields2(void) {\n  switch (lookAhead->tokenType) {\n  case SB_COMMA: eat(SB_COMMA); compileField(); compileFields2(); break;\n  case KW_FROM:\n  default: error(ERR_INVALIDQUERY, lookAhead->lineNo, lookAhead->colNo);\n  }\n}\n```",
          why: "Sai: thiếu `break;` ở `case KW_FROM:` làm rơi xuống `default: error(...)`."
        }
      ],
      answer: ["a"],
      explanation: "Áp dụng đúng mẫu BNF: nhánh `,` gọi đệ quy `compileFields2()`, nhánh `FOLLOW` (`KW_FROM`) chỉ `break;`."
    }, {
      type: "single",
      stem: "(4) Khi cài đặt `compileField()` (gọi `eat(TK_ID);`, nếu `lookAhead == KW_AS` thì `eat(KW_AS); eat(TK_ID);`) và chạy bộ phân tích trên câu truy vấn lỗi `SELECT a AS , b FROM t`, lỗi đầu tiên phát ra là gì?",
      options: [
        { id: "a", text: "Hàm `compileField()` gọi `missingToken(TK_ID, ...)` tại dấu `,` (sau `AS`)", why: "Đúng: `eat(TK_ID)` ăn `a`, thấy `KW_AS` nên `eat(KW_AS)` ăn `AS` (đưa `lookAhead` tới `,`), rồi `eat(TK_ID)` gặp `, ≠ TK_ID` nên gọi `missingToken(TK_ID, ...)`." },
        { id: "b", text: "`compileFields2()` gọi `error(ERR_INVALIDQUERY, ...)` tại `AS`", why: "Sai: `AS` được xử lý ngay bên trong `compileField()`, trước khi trả về `compileFields2()`." },
        { id: "c", text: "`compileQuery()` gọi `missingToken(KW_FROM, ...)` tại `,`", why: "Sai: bộ phân tích bị chặn ngay trong `compileField()` ở lệnh `eat(TK_ID)` sau `eat(KW_AS)`." },
        { id: "d", text: "Chấp nhận câu truy vấn bằng cách bỏ qua `AS`", why: "Sai: đã bước vào nhánh `if (lookAhead == KW_AS)` thì bắt buộc phải có `TK_ID` theo sau." }
      ],
      answer: ["a"],
      explanation: "Sau `eat(KW_AS)`, dòng `eat(TK_ID)` thấy dấu `,` nên báo `missingToken(TK_ID)` tại `,`.",
      ref: "Bài 9 tr.2–16"
    }],
    explanation: "Quy trình tổng hợp: (1) khử đệ quy trái & nhân tử trái về `LL(1)`; (2) tính `FOLLOW`; (3) ánh xạ từng luật thành hàm C chuẩn (đệ quy đuôi + `case FOLLOW: break;`); (4) lần vết để dự đoán đúng lỗi `missingToken`.",
    ref: "Bài 9 tr.2–16"
  },

  /* ============ ĐỀ NÂNG CAO (design/ch09-nang-cao.md, duyệt 22/12/2026) ============ */
  {
    id: "ch9-q31", type: "multi", level: 3, adv: true, partial: true,
    tags: ["vong-lap-so-do", "bao-loi-cu-phap", "lookahead"],
    stem: "Khối lệnh gồm 0 hay nhiều `Cmd` đặt trong ngoặc nhọn (`'{'`, `'}'` là token):\n```\nBlk → '{' Cmds '}'\nCmds → Cmd Cmds | ε\nCmd → go num ; | stop ;\n```\n`compileCmd()` dùng `switch` với `case KW_GO`, `case KW_STOP` và `default: error(ERR_CMD);`. Hai bạn viết hai vòng lặp khác nhau đặt giữa `eat(SB_LBRACE);` và `eat(SB_RBRACE);`:\n```c\n/* Bản A */ while (lookAhead->tokenType == KW_GO || lookAhead->tokenType == KW_STOP) compileCmd();\n/* Bản B */ while (lookAhead->tokenType != SB_RBRACE) compileCmd();\n```\n`error(MÃ)` viết gọn cho `error(MÃ, lineNo, colNo)`; `eat` và `error` báo lỗi xong thì dừng chương trình như `2_Parser`. Hết tệp thì `lookAhead` là `TK_EOF`. Chọn **tất cả** phát biểu đúng.",
    options: [
      { id: "a", text: "A và B chấp nhận cùng một tập xâu", why: "Đúng: gặp token lạ, A thoát vòng lặp rồi `eat(SB_RBRACE)` báo lỗi, còn B vào `compileCmd()` rồi báo lỗi. Không bản nào nhận xâu sai." },
      { id: "b", text: "Với `{ go 5 ; 7 }`, A báo thiếu `}` còn B báo `ERR_CMD`, cùng tại token `7`", why: "Đúng: A thoát vòng lặp ở `7` và gọi `eat(SB_RBRACE)`; B gọi `compileCmd()` với `lookAhead = 7` nên rơi vào `default:`." },
      { id: "c", text: "Với `{ stop ;` (thiếu `}` ở cuối tệp), B lặp vô hạn", why: "Sai: ở `TK_EOF`, B gọi `compileCmd()`, rơi vào `default:`, báo lỗi và dừng chương trình." },
      { id: "d", text: "A sai vì vòng lặp thoát ra mà không kiểm `lookAhead` có thuộc `FOLLOW(Cmds)` hay không", why: "Sai: `eat(SB_RBRACE)` ngay sau vòng lặp chính là phép kiểm đó, vì `FOLLOW(Cmds)` chỉ có `}`." },
      { id: "e", text: "Nếu `error` và `eat` chỉ in thông báo rồi chạy tiếp (không đọc thêm token), thì với `{ 7 }` bản B lặp vô hạn còn bản A thì không", why: "Đúng: `compileCmd()` không tiêu thụ `7` nên điều kiện `!= SB_RBRACE` của B luôn đúng; A không vào vòng lặp." }
    ],
    answer: ["a", "b", "e"],
    explanation: "Điều kiện \"thuộc `FIRST(Cmd)`\" và \"khác ký hiệu theo sau\" cho cùng ngôn ngữ khi lỗi làm dừng chương trình, nhưng khác **chỗ báo lỗi**. Khi parser chạy tiếp sau lỗi thì điều kiện theo `FIRST` an toàn hơn: chỉ lặp khi chắc chắn đọc được ít nhất một token.\n\nDạng đề: theo Rhodes (practical 10, 2002) và UPC bài 9; ví dụ do Claude soạn.",
    ref: "Bài 9 tr.6, 9, 17"
  }, {
    id: "ch9-q32", type: "table", level: 3, adv: true, mode: "text",
    tags: ["do-sau-ngan-xep", "de-quy-xuong", "vong-lap-so-do"],
    stem: "Cho văn phạm:\n```\nDir  → Name Sub\nSub  → / Name Sub | ε\nName → id | < Dir >\n```\n**Bản BNF** có `compileDir` (gọi `compileName(); compileSub();`), `compileSub` (nhánh `/` gọi `eat(SB_SLASH); compileName(); compileSub();`, nhánh `ε` chỉ `break;`) và `compileName` (nhánh `<` gọi `compileDir`). **Bản while** bỏ `compileSub`, viết `compileDir` là:\n```c\ncompileName();\nwhile (lookAhead->tokenType == SB_SLASH) { eat(SB_SLASH); compileName(); }\n```\nGọi `compileDir()` trên từng đầu vào. Điền **số khung lời gọi `compileXxx` lớn nhất cùng nằm trên ngăn xếp**. Cách đếm: tính cả `compileDir` đầu tiên; không tính `main`, `eat`, `scan`, `error`; mỗi lời gọi một khung (không tối ưu lời gọi đuôi).",
    corner: "Đầu vào",
    cols: ["Bản BNF", "Bản while"],
    rows: [
      "a / b / c / d",
      "< < a > >",
      "a / < b / c > / d"
    ],
    answer: {"0|0": "5", "0|1": "2", "1|0": "6", "1|1": "6", "2|0": "6", "2|1": "4"},
    explanation: "- `a / b / c / d`: bản BNF có `compileDir` và 4 `compileSub` lồng nhau (lần cuối đi nhánh `ε` vẫn là một lời gọi) ⇒ **5**. Bản while chỉ có `compileDir` → `compileName` ⇒ **2**.\n- `< < a > >`: `Dir → Name → Dir → Name → Dir → Name` ⇒ **6** ở cả hai bản.\n- `a / < b / c > / d`: BNF: `Dir → Sub → Name → Dir → Sub`, rồi `compileName` cho `c` (hoặc `compileSub` nhánh `ε`) ⇒ **6**. Bản while: `Dir → Name → Dir → Name` ⇒ **4**.\n\n**Ý rút ra:** vòng lặp bỏ được phần sâu do **chuỗi dài**, không bỏ được phần sâu do **lồng nhau**; phần lồng nhau vẫn cần ngăn xếp lời gọi.\n\nDạng đề: do Claude soạn.",
    ref: "Bài 9 tr.3, 9, 15–17"
  }, {
    id: "ch9-q33", type: "cloze", level: 3, adv: true,
    tags: ["vong-lap-so-do", "first", "de-quy-xuong"],
    stem: "Công thức hóa học như `Ca(OH)2` được mô tả bằng EBNF (`{ x }`: lặp 0 hay nhiều lần, `[ x ]`: có hoặc không; `(` và `)` là token):\n```\nFormula = Group { Group }\nGroup   = Unit [ num ]\nUnit    = sym | ( Formula )\n```\nGiữa hai `Group` liền nhau **không có dấu phân cách**. Điền 4 chỗ trống. `error(MÃ)` viết gọn cho `error(MÃ, lineNo, colNo)`; `eat` và `error` báo lỗi xong thì dừng chương trình như `2_Parser`.",
    code: `#define LA lookAhead->tokenType
void compileFormula(void) {
  do {
    compileGroup();
  } while ({{b1}});
}
void compileGroup(void) {
  compileUnit();
  if (LA == {{b2}}) eat(TK_NUM);
}
void compileUnit(void) {
  switch (LA) {
  case TK_SYM: eat(TK_SYM); break;
  case SB_LPAR: eat(SB_LPAR); {{b3}}; eat(SB_RPAR); break;
  default: {{b4}};
  }
}`,
    blanks: [
      { id: "b1", choices: ["LA == TK_SYM", "LA == SB_LPAR || LA == TK_SYM", "LA != TK_EOF", "LA == TK_NUM"], answer: "LA == SB_LPAR || LA == TK_SYM" },
      { id: "b2", choices: ["SB_LPAR", "TK_SYM", "TK_NUM"], answer: "TK_NUM" },
      { id: "b3", choices: ["compileGroup()", "compileFormula()", "compileUnit()"], answer: "compileFormula()" },
      { id: "b4", choices: ["break", "compileGroup()", "error(ERR_UNIT)"], answer: "error(ERR_UNIT)" }
    ],
    explanation: "- **b1:** không có dấu phân cách nên lặp khi token kế tiếp thuộc `FIRST(Group) = {sym, (}`, phải đủ **cả hai**. Chỉ `TK_SYM` thì từ chối `Ca(OH)`; `!= TK_EOF` thì từ chối `(OH)` vì gặp `)` vẫn lặp; `TK_NUM` thì từ chối `NaCl`.\n- **b2:** phần tùy chọn `[ num ]` kiểm đúng `TK_NUM`.\n- **b3:** trong ngoặc là cả một `Formula`; gọi `compileGroup()` hay `compileUnit()` thì từ chối `(OH)`.\n- **b4:** `Unit` không rỗng được nên phải báo lỗi. `break` làm parser nhận cả công thức rỗng và `()`; `compileGroup()` đệ quy vô hạn khi đầu vào là `2`.\n\nDạng đề: theo Rhodes (practical 10, 2002); ví dụ do Claude soạn.",
    ref: "Bài 9 tr.6, 11, 17"
  }, {
    id: "ch9-q34", type: "single", level: 3, adv: true,
    tags: ["doc-code-parser", "vong-lap-so-do", "so-do-cu-phap"],
    stem: "Đọc thủ tục dưới đây và chọn EBNF mô tả **đúng** tập xâu mà nó chấp nhận. Token: `SB_LT` là `<`, `SB_GT` là `>`, `SB_SLASH` là `/`, `SB_LTSLASH` là `</`, `SB_EQ` là `=`. Trong EBNF, `{ x }` là lặp 0 hay nhiều lần, `[ x ]` là có hoặc không, `( x | y )` là chọn một.",
    code: `void compileTag(void) {
  eat(SB_LT); eat(TK_ID);
  while (lookAhead->tokenType == TK_ID) {
    eat(TK_ID);
    if (lookAhead->tokenType == SB_EQ) { eat(SB_EQ); eat(TK_STR); }
  }
  if (lookAhead->tokenType == SB_SLASH) eat(SB_SLASH);
  else {
    eat(SB_GT);
    while (lookAhead->tokenType == SB_LT) compileTag();
    eat(SB_LTSLASH); eat(TK_ID);
  }
  eat(SB_GT);
}`,
    options: [
      { id: "a", text: "`Tag = < id { id = str } ( / | > { Tag } </ id ) >`", why: "Sai: `if (= )` bên trong vòng lặp cho phép thuộc tính không có giá trị. Code nhận `< a b / >`, EBNF này không sinh." },
      { id: "b", text: "`Tag = < id { id [ = str ] } [ / ] > { Tag } </ id >`", why: "Sai: `if … else` là hai nhánh **loại trừ nhau**, không phải phần tùy chọn nối tiếp. Code nhận `< a / >` nhưng từ chối `< a / > </ a >`; EBNF này thì ngược lại." },
      { id: "c", text: "`Tag = < id { id [ = str ] } ( / | > { Tag } </ id ) >`", why: "Đúng: vòng lặp thuộc tính có giá trị tùy chọn; `if … else` thành `( / | … )`; `while (SB_LT)` thành `{ Tag }`; dấu `>` cuối dùng chung cho cả hai nhánh." },
      { id: "d", text: "`Tag = < id { id [ = str ] } ( / | > [ Tag ] </ id ) >`", why: "Sai: `while` cho phép nhiều thẻ con, `[ Tag ]` chỉ cho tối đa một. Code nhận thẻ có hai thẻ con." }
    ],
    answer: ["c"],
    explanation: "Dùng ngược 6 quy tắc trang 6: `eat` là ký hiệu kết thúc, `while` là `{ }`, `if` không có `else` là `[ ]`, `if … else` là `( | )`, lời gọi `compileTag()` là ký hiệu không kết thúc. Lưu ý: parser này không kiểm tên thẻ đóng có trùng tên thẻ mở không; đó không phải việc của văn phạm phi ngữ cảnh ở đây.\n\nDạng đề: theo UPC bài 9, làm theo chiều ngược; ví dụ do Claude soạn.",
    ref: "Bài 9 tr.6, 17"
  }, {
    id: "ch9-q35", type: "single", level: 3, adv: true,
    tags: ["vong-lap-so-do", "go-loi-parser", "lookahead"],
    stem: "Khai báo liệt kê cho phép **một** dấu `,` thừa ở cuối danh sách (như `enum` của C). `'{'`, `'}'` là token; `{ x }`, `[ x ]` là ký hiệu lặp và tùy chọn của EBNF:\n```\nEnum = enum id '{' Ent { , Ent } [ , ] '}'\nEnt  = id [ = num ]\n```\nVí dụ hợp lệ: `enum c { r , g = 2 }` và `enum c { r , g , }`. Đoạn code nào đặt giữa `eat(SB_LBRACE);` và `eat(SB_RBRACE);` nhận **đúng** ngôn ngữ này? (`compileEnt()` đã viết đúng.)",
    options: [
      { id: "a", text: "```c\ncompileEnt();\nwhile (lookAhead->tokenType == SB_COMMA) { eat(SB_COMMA); compileEnt(); }\nif (lookAhead->tokenType == SB_COMMA) eat(SB_COMMA);\n```", why: "Sai: vòng lặp đã ăn dấu `,` cuối rồi đòi `Ent`, nên từ chối `{ r , }`. Câu `if` cuối không bao giờ đúng, vì vòng lặp chỉ thoát khi token không phải `,`." },
      { id: "b", text: "```c\ncompileEnt();\nwhile (lookAhead->tokenType == SB_COMMA) {\n  eat(SB_COMMA);\n  if (lookAhead->tokenType == SB_RBRACE) break;\n  compileEnt();\n}\n```", why: "Đúng: ăn `,` trước, rồi token kế tiếp cho biết đó là dấu `,` cuối (gặp `}`) hay còn phần tử nữa." },
      { id: "c", text: "```c\ncompileEnt();\nwhile (lookAhead->tokenType == SB_COMMA) {\n  eat(SB_COMMA);\n  if (lookAhead->tokenType == TK_ID) compileEnt();\n}\n```", why: "Sai: sau `,` mà không có `Ent` thì vẫn quay lại vòng lặp, nên nhận cả `{ r , , }`." },
      { id: "d", text: "```c\ndo {\n  compileEnt();\n  if (lookAhead->tokenType == SB_COMMA) eat(SB_COMMA);\n} while (lookAhead->tokenType == TK_ID);\n```", why: "Sai: dấu `,` thành tùy chọn ở mọi chỗ, nên nhận cả `{ r g }`." }
    ],
    answer: ["b"],
    explanation: "Tại dấu `,`, một token xem trước chưa đủ biết đó là dấu ngăn hay dấu thừa. Cách làm giống nhân tử trái ở trang 14: `eat` phần chung (`,`) trước, rồi mới quyết định bằng token tiếp theo.\n\nDạng đề: do Claude soạn.",
    ref: "Bài 9 tr.6, 14, 17"
  }, {
    id: "ch9-q36", type: "single", level: 3, adv: true,
    tags: ["nhan-tu-trai-code", "lookahead"],
    stem: "Đối số của lời gọi hàm có thể có tên:\n```\nArg → id : Ex | Ex\nEx  → Op { + Op }        ({ x }: lặp 0 hay nhiều lần)\nOp  → id | num\n```\nĐã có `compileOp()`, `compileExRest()` (vòng lặp `+ Op`) và `compileEx()` (gọi `compileOp(); compileExRest();`). Chỉ được nhìn trước **một** token. Thân nào của `compileArg()` nhận đúng ngôn ngữ?",
    options: [
      { id: "a", text: "```c\ncompileEx();\nif (lookAhead->tokenType == SB_COLON) { eat(SB_COLON); compileEx(); }\n```", why: "Sai: nhận cả `5 : x` và `a + b : c`. Cách này chỉ dùng được nếu kiểm thêm rằng phần trước `:` đúng là một `id`." },
      { id: "b", text: "```c\nif (lookAhead->tokenType == TK_ID) { eat(TK_ID); eat(SB_COLON); compileEx(); }\nelse compileEx();\n```", why: "Sai: hễ gặp `id` là đòi `:`, nên từ chối đối số `x` hay `x + 1`." },
      { id: "c", text: "```c\nif (lookAhead->tokenType == TK_ID) {\n  eat(TK_ID);\n  if (lookAhead->tokenType == SB_COLON) { eat(SB_COLON); compileEx(); }\n  else compileExRest();\n}\nelse compileEx();\n```", why: "Đúng: sau khi đọc `id`, gặp `:` thì đó là tên; ngược lại `id` chính là `Op` đầu tiên của `Ex`, chỉ cần đọc nốt phần `+ Op`." },
      { id: "d", text: "```c\nif (lookAhead->tokenType == TK_ID) {\n  eat(TK_ID);\n  if (lookAhead->tokenType == SB_COLON) { eat(SB_COLON); compileEx(); }\n  else compileEx();\n}\nelse compileEx();\n```", why: "Sai: `id` đã bị đọc mà `compileEx()` lại đòi thêm một `Op`, nên từ chối `x` và nhận `x y`." }
    ],
    answer: ["c"],
    explanation: "Tiền tố chung `id` không lộ ngay ở vế phải mà nằm **bên trong** `Ex` (qua `Op`). Nhân tử trái sau khi thay `Ex` vào: `Arg → id ArgRest | num ExRest`, `ArgRest → : Ex | ExRest`. Phần đuôi phải gọi `compileExRest()`, không phải `compileEx()`.\n\nDạng đề: do Claude soạn.",
    ref: "Bài 9 tr.6, 14"
  }, {
    id: "ch9-q37", type: "table", level: 4, adv: true, mode: "text",
    tags: ["go-loi-parser", "nhanh-follow", "bao-loi-cu-phap"],
    stem: "Bộ hàm chuẩn bên dưới cài đặt đúng văn phạm:\n```\nFn   → fn ( Ps ) Body\nPs   → P Ps2 | ε\nPs2  → , P Ps2 | ε\nP    → id Def\nDef  → = num | ε\nBody → num | id\n```\nMỗi dòng của bảng là **một sửa đổi độc lập** trên bản chuẩn. Sau sửa đổi, bộ phân tích nhận tập xâu thế nào? Điền mã:\n`BANG` = vẫn đúng ngôn ngữ; `THUA` = nhận thêm xâu sai; `THIEU` = từ chối xâu đúng; `CA` = vừa nhận thêm xâu sai vừa từ chối xâu đúng.\nChỉ xét **nhận hay từ chối**, không xét nội dung thông báo lỗi. `error(MÃ)` viết gọn cho `error(MÃ, lineNo, colNo)`; `eat` và `error` báo lỗi xong thì dừng chương trình như `2_Parser`.",
    code: `void compileFn(void) {
  eat(KW_FN); eat(SB_LPAR); compilePs(); eat(SB_RPAR); compileBody();
}
void compilePs(void) {
  switch (lookAhead->tokenType) {
  case TK_ID: compileP(); compilePs2(); break;
  case SB_RPAR: break;
  default: error(ERR_FN);
  }
}
void compilePs2(void) {
  switch (lookAhead->tokenType) {
  case SB_COMMA: eat(SB_COMMA); compileP(); compilePs2(); break;
  case SB_RPAR: break;
  default: error(ERR_FN);
  }
}
void compileP(void) {
  eat(TK_ID); compileDef();
}
void compileDef(void) {
  switch (lookAhead->tokenType) {
  case SB_EQ: eat(SB_EQ); eat(TK_NUM); break;
  case SB_COMMA: case SB_RPAR: break;
  default: error(ERR_FN);
  }
}
void compileBody(void) {
  switch (lookAhead->tokenType) {
  case TK_NUM: eat(TK_NUM); break;
  case TK_ID: eat(TK_ID); break;
  default: error(ERR_FN);
  }
}`,
    corner: "Sửa đổi",
    cols: ["Mã"],
    rows: [
      "(1) compilePs2: bỏ dòng case SB_RPAR, đổi default thành default: break;",
      "(2) compileDef: bỏ nhãn case SB_COMMA: (vẫn còn case SB_RPAR: break;)",
      "(3) compilePs2: nhánh dấu phẩy thành eat(SB_COMMA); compilePs(); break;",
      "(4) compilePs2: thay cả nhánh dấu phẩy bằng case TK_ID: compileP(); compilePs2(); break;",
      "(5) compileBody: thay switch bằng if (lookAhead->tokenType == TK_NUM) eat(TK_NUM); else eat(TK_ID);"
    ],
    answer: {"0|0": "BANG", "1|0": "THIEU", "2|0": "THUA", "3|0": "CA", "4|0": "BANG"},
    explanation: "- **(1) `BANG`:** token lạ được bỏ qua ở `compilePs2`, nhưng `eat(SB_RPAR)` trong `compileFn` vẫn chặn. Chỉ khác chỗ báo lỗi.\n- **(2) `THIEU`:** `,` rơi vào `default: error`, nên `fn ( a , b ) c` bị từ chối. Bỏ **cả** phép kiểm thì được như (1); bỏ **một nhãn** mà giữ `default: error` thì sai.\n- **(3) `THUA`:** `compilePs` rỗng được, nên nhận dấu phẩy cuối: `fn ( a , ) b`. Xâu đúng vẫn được nhận.\n- **(4) `CA`:** từ chối `fn ( a , b ) c`; lại nhận `fn ( a = 1 b ) c`. Với `fn ( a b ) c` thì `compileDef` chặn trước vì `id` không thuộc `FOLLOW(Def)`.\n- **(5) `BANG`:** token khác `num`, `id` bị `eat(TK_ID)` chặn; chỉ đổi thông báo lỗi.\n\nDạng đề: theo UPC bài 9 (bỏ phép kiểm thừa); ví dụ do Claude soạn.",
    ref: "Bài 9 tr.7–16"
  }, {
    id: "ch9-q38", type: "scenario", level: 4, adv: true, ext: true,
    tags: ["tinh-gia-tri", "vong-lap-so-do", "de-quy"],
    stem: "Máy tính bỏ túi có hai phép toán: `div` (chia nguyên) kết hợp **trái** và `^` (lũy thừa) kết hợp **phải**, `^` ưu tiên cao hơn. Mỗi thủ tục trả về giá trị của đoạn nó vừa phân tích. `compileF()` đọc một số và trả về giá trị của số đó; `ipow(a, b)` tính `a` lũy thừa `b`. Hàm sau viết đúng:\n```c\nint compileT(void) {\n  int b = compileF();\n  if (lookAhead->tokenType == SB_POW) { eat(SB_POW); return ipow(b, compileT()); }\n  return b;\n}\n```",
    parts: [{
      type: "single",
      stem: "(1) Một bạn viết:\n```c\nint compileE(void) {\n  int v = compileT();\n  if (lookAhead->tokenType == KW_DIV) { eat(KW_DIV); return v / compileE(); }\n  return v;\n}\n```\nVới `64 div 8 div 4`, `compileE()` trả về giá trị nào?",
      options: [
        { id: "a", text: "`2`", why: "Sai: đây là giá trị đúng theo kết hợp trái, nhưng hàm này gọi đệ quy ở vế phải." },
        { id: "b", text: "`8`", why: "Sai: `if` chỉ xử lý một phép chia trong mỗi lời gọi, nhưng lời gọi `compileE()` bên trong xử lý tiếp phép thứ hai." },
        { id: "c", text: "`32`", why: "Đúng: `v = 64`, còn `compileE()` bên trong trả về `8 / 4 = 2`, nên kết quả là `64 / 2 = 32`." },
        { id: "d", text: "`0`", why: "Sai: vế trái là `v`, không bị đảo; `(8 / 4) / 64` mới ra `0`." }
      ],
      answer: ["c"],
      explanation: "Đệ quy phải nhóm thành `64 div (8 div 4)`."
    }, {
      type: "single",
      stem: "(2) Bạn khác theo văn phạm đã khử đệ quy trái, truyền vế trái làm tham số:\n```c\nint compileE(void) {\n  return compileE2(compileT());\n}\nint compileE2(int left) {\n  if (lookAhead->tokenType == KW_DIV) {\n    eat(KW_DIV);\n    /* ... */\n  }\n  return left;\n}\n```\nĐoạn nào thay cho `/* ... */` tính đúng theo kết hợp trái?",
      options: [
        { id: "a", text: "`return left / compileE2(compileT());`", why: "Sai: phần còn lại được tính trước rồi mới chia, tức vẫn kết hợp phải; `64 div 8 div 4` ra `32`." },
        { id: "b", text: "`int r = compileE2(compileT()); return r / left;`", why: "Sai: vừa kết hợp phải vừa đảo hai vế; ra `0`." },
        { id: "c", text: "`return compileE2(left / compileT());`", why: "Đúng: chia ngay với toán hạng kế tiếp rồi mang kết quả đi tiếp; ra `2`." },
        { id: "d", text: "`compileE2(left / compileT());`", why: "Sai: bỏ mất giá trị trả về của lời gọi đệ quy, cuối cùng `return left;` trả về `64`." }
      ],
      answer: ["c"],
      explanation: "Tham số `left` mang giá trị đã tính của phần bên trái. Bài 10 gọi loại thông tin truyền xuống này là thuộc tính kế thừa."
    }, {
      type: "single",
      stem: "(3) Với `compileE` đã đúng, một bạn đổi `compileT` sang vòng lặp cho \"gọn\":\n```c\nint compileT(void) {\n  int b = compileF();\n  while (lookAhead->tokenType == SB_POW) { eat(SB_POW); b = ipow(b, compileF()); }\n  return b;\n}\n```\nĐiều gì xảy ra với `512 div 2 ^ 2 ^ 3`?",
      options: [
        { id: "a", text: "Báo lỗi cú pháp ở dấu `^` thứ hai", why: "Sai: vòng lặp nhận bao nhiêu dấu `^` cũng được." },
        { id: "b", text: "Lặp vô hạn", why: "Sai: mỗi vòng đều đọc ít nhất hai token." },
        { id: "c", text: "Vẫn trả về `2`, vì hai cách viết nhận cùng ngôn ngữ", why: "Sai: cùng ngôn ngữ nhưng khác cách nhóm nên khác giá trị." },
        { id: "d", text: "Vẫn nhận xâu, nhưng trả về `8` thay vì `2`", why: "Đúng: vòng lặp tính `(2 ^ 2) ^ 3 = 64`, `512 / 64 = 8`; đúng ra `2 ^ (2 ^ 3) = 256`, `512 / 256 = 2`." }
      ],
      answer: ["d"],
      explanation: "Vòng lặp gom từ trái sang nên hợp với toán tử kết hợp trái; đệ quy phải hợp với toán tử kết hợp phải."
    }],
    explanation: "Mọi phiên bản nhận **cùng một tập xâu**; chỉ giá trị tính ra khác nhau. Vì vậy chuyển đổi giữa đệ quy phải và vòng lặp (tr.15–17) an toàn khi parser chỉ đoán nhận, nhưng phải để ý tính kết hợp khi có tính giá trị hoặc dựng cây.\n\nDạng đề: theo Cambridge 1997 (Paper 3, câu 4) và Berkeley CS164 1997 (bài 4); ví dụ do Claude soạn.",
    ref: "Bài 9 tr.15–17 (mở rộng)"
  }, {
    id: "ch9-q39", type: "table", level: 4, adv: true, ext: true, mode: "text",
    tags: ["phuc-hoi-loi", "bao-loi-cu-phap", "eat-scan"],
    stem: "Trong slide và `2_Parser`, gặp lỗi là dừng. Ở đây bộ phân tích **chạy tiếp** sau lỗi để báo được nhiều lỗi trong một lần:\n```\nProg → begin Cmd { ; Cmd } end        ({ x }: lặp 0 hay nhiều lần)\nCmd  → id := Val | print Val\nVal  → num | id\n```\nQuy ước:\n- `error(MÃ)` in một lỗi rồi trả về. `skipTo(SB_SEMI, KW_END)` bỏ qua token cho tới khi `lookAhead` là `;` hoặc `end`; nếu đang là sẵn thì không bỏ gì.\n- **Kiểu A:** `eat` không khớp thì in một lỗi và **không** đọc tiếp (coi như đã chèn token còn thiếu).\n- **Kiểu B:** `eat` không khớp thì in một lỗi rồi gọi `scan()` (coi token hiện tại là token gõ nhầm).\n\nĐiền **tổng số lỗi được in** với từng kiểu.",
    code: `void compileProg(void) {
  eat(KW_BEGIN); compileCmd();
  while (lookAhead->tokenType == SB_SEMI) { eat(SB_SEMI); compileCmd(); }
  eat(KW_END);
}
void compileCmd(void) {
  switch (lookAhead->tokenType) {
  case TK_ID: eat(TK_ID); eat(SB_ASSIGN); compileVal(); break;
  case KW_PRINT: eat(KW_PRINT); compileVal(); break;
  default: error(ERR_CMD); skipTo(SB_SEMI, KW_END);
  }
}
void compileVal(void) {
  switch (lookAhead->tokenType) {
  case TK_NUM: eat(TK_NUM); break;
  case TK_ID: eat(TK_ID); break;
  default: error(ERR_VAL); skipTo(SB_SEMI, KW_END);
  }
}`,
    corner: "Đầu vào",
    cols: ["Kiểu A", "Kiểu B"],
    rows: [
      "begin x 5 ; print y end",
      "begin x = 5 ; print y end",
      "begin x 5 ; ) ) y := 3 ; print end"
    ],
    answer: {"0|0": "1", "0|1": "2", "1|0": "2", "1|1": "1", "2|0": "3", "2|1": "4"},
    explanation: "- **Dòng 1 (thiếu `:=`):** A báo thiếu `:=`, giữ nguyên `5`, `compileVal` đọc được ⇒ **1**. B nuốt mất `5`, `compileVal` gặp `;` báo thêm ⇒ **2**.\n- **Dòng 2 (gõ `=` thay `:=`):** A để `=` lại, `compileVal` báo thêm ⇒ **2**. B bỏ `=`, `compileVal` đọc `5` ⇒ **1**.\n- **Dòng 3:** lệnh đầu như dòng 1 (1 / 2); `) ) y := 3` chỉ một lỗi `ERR_CMD` vì `skipTo` nhảy tới `;`; `print end` thêm một lỗi `ERR_VAL` ⇒ **3** và **4**.\n\nKhông kiểu nào luôn tốt hơn: chèn hợp với lỗi **thiếu** token, bỏ hợp với lỗi **sai** token. Tập đồng bộ cũng quan trọng: nếu bỏ `KW_END` khỏi `skipTo` thì `begin print end` báo 2 lỗi, vì `skipTo` nuốt luôn `end`.\n\nDạng đề: theo Wirth, Compiler Construction (2005), tr.34–35, và bài tập Rochester CSC254; ví dụ do Claude soạn.",
    ref: "Bài 9 tr.9 (mở rộng)"
  },

  /* ======================= 6 BÀI TỰ LUẬN TỪNG BƯỚC ======================= */
  {
    id: "ch9-tl1", type: "scenario", level: 3, essay: true,
    tags: ["de-quy-xuong", "nhanh-follow", "first", "follow"],
    stem: "**[Tự luận 1]** Cho văn phạm **mới** mô tả khai báo bản ghi (hệ token `KW_RECORD`, `KW_INT`, `KW_REAL`, `TK_ID`, `SB_LBRACE`, `SB_RBRACE`, `SB_COLON`, `SB_SEMI`):\n```\nRecDecl    → KW_RECORD TK_ID SB_LBRACE FieldList SB_RBRACE OptSemi\nFieldList  → Field MoreFields\nMoreFields → SB_SEMI Field MoreFields | ε\nField      → TK_ID SB_COLON BaseType\nBaseType   → KW_INT | KW_REAL\nOptSemi    → SB_SEMI | ε\n```\n**Yêu cầu:**\n1. Tính `FIRST` và `FOLLOW` cần thiết để kiểm tra văn phạm trên là `LL(1)`.\n2. Viết trọn bộ 6 thủ tục C đệ quy trên xuống (`compileRecDecl`, `compileFieldList`, `compileMoreFields`, `compileField`, `compileBaseType`, `compileOptSemi`), dùng `error(ERR_INVALID, ...)` cho các nhánh `default:`.",
    parts: [{
      type: "single",
      stem: "Điểm kiểm tra 1: Tập `FOLLOW(MoreFields)` và `FOLLOW(OptSemi)` lần lượt bằng bao nhiêu?",
      options: [
        { id: "a", text: "`FOLLOW(MoreFields) = {SB_RBRACE}` và `FOLLOW(OptSemi) = {$}` (`TK_EOF`)", why: "Đúng: `MoreFields` nằm cuối `FieldList` đứng ngay trước `}` (`SB_RBRACE`); `OptSemi` nằm cuối ký hiệu đầu `RecDecl` nên chỉ có `$` (`TK_EOF`)." },
        { id: "b", text: "`FOLLOW(MoreFields) = {SB_SEMI, SB_RBRACE}` và `FOLLOW(OptSemi) = {SB_RBRACE, $}`", why: "Sai: `SB_SEMI` là `FIRST(MoreFields)` chứ không thuộc `FOLLOW(MoreFields)`, và `OptSemi` đứng sau `}`." },
        { id: "c", text: "`FOLLOW(MoreFields) = {$}` và `FOLLOW(OptSemi) = {SB_SEMI}`", why: "Sai: không ký hiệu nào trong `MoreFields` đứng cuối `RecDecl`." },
        { id: "d", text: "`FOLLOW(MoreFields) = {SB_RBRACE, $}` và `FOLLOW(OptSemi) = {ε}`", why: "Sai: `MoreFields` luôn có `SB_RBRACE` đứng sau và `FOLLOW` không bao giờ chứa `ε`." }
      ],
      answer: ["a"],
      explanation: "`MoreFields` ở cuối `FieldList` trước `SB_RBRACE`, còn `OptSemi` ở cuối ký hiệu đầu `RecDecl`."
    }, {
      type: "single",
      stem: "Điểm kiểm tra 2: Trong `compileMoreFields()`, khi gặp `lookAhead == SB_RBRACE`, hàm cần thực hiện lệnh gì?",
      options: [
        { id: "a", text: "`case SB_RBRACE: break;` (không gọi `eat(SB_RBRACE)` vì `compileRecDecl` sẽ khớp dấu `}`)", why: "Đúng." },
        { id: "b", text: "`case SB_RBRACE: eat(SB_RBRACE); break;`", why: "Sai: ăn mất dấu `}` sẽ làm `eat(SB_RBRACE)` ở `compileRecDecl` báo lỗi." },
        { id: "c", text: "`case SB_SEMI: break;`", why: "Sai: `SB_SEMI` là nhánh đệ quy đọc trường tiếp theo (`; Field MoreFields`)." },
        { id: "d", text: "Không cần kiểm `SB_RBRACE` vì `Field` không rỗng", why: "Sai: nếu bỏ `case SB_RBRACE: break;` thì mọi input kết thúc danh sách trường sẽ rơi vào `default: error(...)`." }
      ],
      answer: ["a"],
      explanation: "`SB_RBRACE` thuộc `FOLLOW(MoreFields)` nên chỉ `break;`."
    }, {
      type: "single",
      stem: "Điểm kiểm tra 3: Với đầu vào không có dấu `;` kết thúc ở cuối (`record Point { x : int; y : real }`, theo sau là `EOF`), hàm `compileOptSemi()` xử lý thế nào?",
      options: [
        { id: "a", text: "Khớp `case TK_EOF: break;` (ứng với `$ ∈ FOLLOW(OptSemi)`) và kết thúc không báo lỗi", why: "Đúng: `OptSemi → ε` chấp nhận `TK_EOF` (`$`)." },
        { id: "b", text: "Báo `missingToken(SB_SEMI)` vì thiếu `;` ở cuối", why: "Sai: `OptSemi` có sản xuất `ε`." },
        { id: "c", text: "Báo `error(ERR_INVALID)` ở `default:` vì không phải `SB_SEMI`", why: "Sai: phải có nhánh `case TK_EOF: break;` ứng với `$` trong `FOLLOW(OptSemi)`." },
        { id: "d", text: "Gọi `eat(TK_EOF)` bên trong `compileOptSemi()`", why: "Sai: nhánh `ε` không tiêu thụ `TK_EOF`." }
      ],
      answer: ["a"],
      explanation: "Vì `$ ∈ FOLLOW(OptSemi)`, trong KPL ký hiệu `$` tương ứng với token `TK_EOF` nên đặt `case TK_EOF: break;`."
    }],
    solution: "**1. `FIRST`, `FOLLOW` và kiểm tra `LL(1)`:**\n- `FIRST(BaseType) = {KW_INT, KW_REAL}` (rời nhau).\n- `FIRST(MoreFields) = {SB_SEMI, ε}`, `FOLLOW(MoreFields) = FOLLOW(FieldList) = {SB_RBRACE}` (rời `{SB_SEMI}` ⇒ `MoreFields` thỏa `LL(1)`).\n- `FIRST(OptSemi) = {SB_SEMI, ε}`, `FOLLOW(OptSemi) = FOLLOW(RecDecl) = {$}` (ứng với `TK_EOF`, rời `{SB_SEMI}` ⇒ `OptSemi` thỏa `LL(1)`).\n⇒ Toàn bộ văn phạm là `LL(1)`.\n\n**2. Bộ 6 hàm C đệ quy trên xuống:**\n```c\nvoid compileRecDecl(void) {\n  eat(KW_RECORD); eat(TK_ID); eat(SB_LBRACE);\n  compileFieldList();\n  eat(SB_RBRACE);\n  compileOptSemi();\n}\nvoid compileFieldList(void) {\n  compileField();\n  compileMoreFields();\n}\nvoid compileMoreFields(void) {\n  switch (lookAhead->tokenType) {\n  case SB_SEMI:\n    eat(SB_SEMI); compileField(); compileMoreFields(); break;\n  case SB_RBRACE:\n    break;\n  default:\n    error(ERR_INVALID, lookAhead->lineNo, lookAhead->colNo);\n  }\n}\nvoid compileField(void) {\n  eat(TK_ID); eat(SB_COLON); compileBaseType();\n}\nvoid compileBaseType(void) {\n  switch (lookAhead->tokenType) {\n  case KW_INT:  eat(KW_INT);  break;\n  case KW_REAL: eat(KW_REAL); break;\n  default: error(ERR_INVALID, lookAhead->lineNo, lookAhead->colNo);\n  }\n}\nvoid compileOptSemi(void) {\n  switch (lookAhead->tokenType) {\n  case SB_SEMI: eat(SB_SEMI); break;\n  case TK_EOF:  break;\n  default: error(ERR_INVALID, lookAhead->lineNo, lookAhead->colNo);\n  }\n}\n```",
    explanation: "**Dễ mất điểm:** ở `compileMoreFields` và `compileOptSemi` bỏ `case` của nhánh `ε` (khi đó xâu đúng bị báo lỗi); lấy `FOLLOW(OptSemi)` là `SB_SEMI`.",
    ref: "Bài 9 tr.6, 10–16"
  }, {
    id: "ch9-tl2", type: "scenario", level: 4, essay: true,
    tags: ["de-quy-xuong", "vong-lap-so-do", "nhan-tu-trai-code", "nhanh-follow"],
    stem: "**[Tự luận 2]** Cho văn phạm thô **mới** (mô tả chuỗi lời gọi nối tiếp bằng toán tử `->`):\n```\nStmt   → Chain SB_SEMI\nChain  → Chain SB_ARROW Step | Step\nStep   → TK_ID | TK_ID SB_LPAR OptArg SB_RPAR\nOptArg → TK_NUM | TK_ID | ε\n```\n**Yêu cầu:**\n1. Biến đổi văn phạm sang `LL(1)` và tính `FOLLOW` của các ký hiệu có nhánh `ε`.\n2. Viết bộ hàm C cài đặt theo **cách 1 (BNF đệ quy dùng `FOLLOW`)**.\n3. Viết lại hàm xử lý `Chain` theo **cách 2 (vòng lặp `while` theo sơ đồ cú pháp)**.",
    parts: [{
      type: "single",
      stem: "Điểm kiểm tra 1: Văn phạm `LL(1)` sau khi biến đổi đúng cho `Chain` và `Step` là gì?",
      options: [
        { id: "a", text: "`Chain → Step Chain2`, `Chain2 → SB_ARROW Step Chain2 | ε`; `Step → TK_ID Step2`, `Step2 → SB_LPAR OptArg SB_RPAR | ε`", why: "Đúng: khử đệ quy trái `Chain` và nhân tử trái `Step`." },
        { id: "b", text: "`Chain → Step Chain2`, `Chain2 → SB_ARROW Chain | ε`; `Step → TK_ID Step2`, `Step2 → SB_LPAR OptArg SB_RPAR`", why: "Sai: `Step2` bị thiếu nhánh `ε` nên mất trường hợp `Step → TK_ID`." },
        { id: "c", text: "`Chain → SB_ARROW Step Chain2 | ε`; `Step → TK_ID | OptArg`", why: "Sai hoàn toàn ngôn ngữ." },
        { id: "d", text: "Chỉ cần nhân tử trái `Step`, giữ nguyên `Chain → Chain SB_ARROW Step | Step`", why: "Sai: giữ đệ quy trái ở `Chain` sẽ gây lặp vô hạn." }
      ],
      answer: ["a"],
      explanation: "Khử đệ quy trái `Chain` tạo `Chain2`, nhân tử trái `TK_ID` của `Step` tạo `Step2` (với nhánh `ε`)."
    }, {
      type: "single",
      stem: "Điểm kiểm tra 2: Tập `FOLLOW(Chain2)`, `FOLLOW(Step2)` và `FOLLOW(OptArg)` lần lượt là gì?",
      options: [
        { id: "a", text: "`FOLLOW(Chain2) = {SB_SEMI}`, `FOLLOW(Step2) = {SB_ARROW, SB_SEMI}`, `FOLLOW(OptArg) = {SB_RPAR}`", why: "Đúng: `Chain2` đứng cuối `Chain` trước `;`; `Step2` đứng cuối `Step` trước `Chain2` (`FIRST = {->, ε}`) nên nhận `{->, ;}`; `OptArg` đứng ngay trước `)`." },
        { id: "b", text: "`FOLLOW(Chain2) = {SB_ARROW, SB_SEMI}`, `FOLLOW(Step2) = {SB_SEMI}`, `FOLLOW(OptArg) = {SB_RPAR, SB_SEMI}`", why: "Sai: `SB_ARROW` là `FIRST(Chain2)` chứ không thuộc `FOLLOW(Chain2)`." },
        { id: "c", text: "`FOLLOW(Chain2) = {$}`, `FOLLOW(Step2) = {SB_ARROW}`, `FOLLOW(OptArg) = {SB_RPAR}`", why: "Sai: sau `Chain` là `;` và bước cuối cùng đứng ngay trước `;` nên `SB_SEMI ∈ FOLLOW(Step2)`." },
        { id: "d", text: "`FOLLOW(Chain2) = {SB_SEMI}`, `FOLLOW(Step2) = {SB_RPAR}`, `FOLLOW(OptArg) = {SB_ARROW, SB_SEMI}`", why: "Sai: `OptArg` nằm trong cặp `(...)` nên sau nó luôn là `)`." }
      ],
      answer: ["a"],
      explanation: "Dựa vào vị trí của từng ký hiệu: `Chain2` trước `;`, `Step2` trước `Chain2`, `OptArg` trước `)`."
    }, {
      type: "single",
      stem: "Điểm kiểm tra 3: Khi viết `compileChain()` bằng vòng lặp `while` (cách 2), cấu trúc nào đúng?",
      options: [
        { id: "a", text: "`compileStep(); while (lookAhead->tokenType == SB_ARROW) { eat(SB_ARROW); compileStep(); }`", why: "Đúng: đọc `Step` đầu tiên rồi lặp `≥ 0` lần cặp `-> Step`." },
        { id: "b", text: "`while (lookAhead->tokenType == SB_ARROW) { compileStep(); eat(SB_ARROW); } compileStep();`", why: "Sai: không bao giờ khớp vì `Step` bắt đầu bằng `TK_ID`, không phải `SB_ARROW`." },
        { id: "c", text: "`do { compileStep(); eat(SB_ARROW); } while (lookAhead->tokenType == SB_ARROW);`", why: "Sai: bắt buộc ít nhất 1 `->` và đọc thừa `->` sau bước cuối." },
        { id: "d", text: "`compileStep(); if (lookAhead->tokenType == SB_ARROW) { eat(SB_ARROW); compileStep(); }`", why: "Sai: `if` chỉ cho phép tối đa 1 dấu `->`." }
      ],
      answer: ["a"],
      explanation: "Chuỗi `Step ( -> Step )*` tương ứng đúng với gọi `compileStep()` một lần rồi `while (SB_ARROW) { eat(SB_ARROW); compileStep(); }`."
    }],
    solution: "**1. Biến đổi sang `LL(1)` & tập `FOLLOW`:**\n```\nStmt   → Chain SB_SEMI\nChain  → Step Chain2\nChain2 → SB_ARROW Step Chain2 | ε\nStep   → TK_ID Step2\nStep2  → SB_LPAR OptArg SB_RPAR | ε\nOptArg → TK_NUM | TK_ID | ε\n```\n- `FOLLOW(Chain2) = {SB_SEMI}` (rời `FIRST(Chain2) = {SB_ARROW, ε}`).\n- `FOLLOW(Step2) = FOLLOW(Step) = {SB_ARROW, SB_SEMI}` (rời `FIRST(Step2) = {SB_LPAR, ε}`).\n- `FOLLOW(OptArg) = {SB_RPAR}` (rời `FIRST(OptArg) = {TK_NUM, TK_ID, ε}`).\n⇒ Văn phạm sau biến đổi là `LL(1)`.\n\n**2. Cách 1 — Cài đặt theo BNF (dùng `FOLLOW`):**\n```c\nvoid compileStmt(void)  { compileChain(); eat(SB_SEMI); }\nvoid compileChain(void) { compileStep(); compileChain2(); }\nvoid compileChain2(void) {\n  switch (lookAhead->tokenType) {\n  case SB_ARROW: eat(SB_ARROW); compileStep(); compileChain2(); break;\n  case SB_SEMI:  break;\n  default: error(ERR_INVALID, lookAhead->lineNo, lookAhead->colNo);\n  }\n}\nvoid compileStep(void) { eat(TK_ID); compileStep2(); }\nvoid compileStep2(void) {\n  switch (lookAhead->tokenType) {\n  case SB_LPAR: eat(SB_LPAR); compileOptArg(); eat(SB_RPAR); break;\n  case SB_ARROW:\n  case SB_SEMI: break;\n  default: error(ERR_INVALID, lookAhead->lineNo, lookAhead->colNo);\n  }\n}\nvoid compileOptArg(void) {\n  switch (lookAhead->tokenType) {\n  case TK_NUM:  eat(TK_NUM); break;\n  case TK_ID:   eat(TK_ID);  break;\n  case SB_RPAR: break;\n  default: error(ERR_INVALID, lookAhead->lineNo, lookAhead->colNo);\n  }\n}\n```\n\n**3. Cách 2 — Viết lại `compileChain` bằng vòng lặp `while`:**\n```c\nvoid compileChain(void) {\n  compileStep();\n  while (lookAhead->tokenType == SB_ARROW) {\n    eat(SB_ARROW);\n    compileStep();\n  }\n}\n```\n\nVòng `while` thay cho `Chain2`: còn gặp `->` thì đọc tiếp một `Step`, gặp token khác thì thoát (ứng với `Chain2 → ε`); token đó được `eat(SB_SEMI)` trong `compileStmt` kiểm tra.",
    explanation: "**Cũng chấp nhận:** trong `compileStep()` gộp thẳng `if (lookAhead->tokenType == SB_LPAR)` sau `eat(TK_ID);`. Cách dùng `compileStep2()` bắt lỗi sớm hơn khi sau `Step` không phải `->` hay `;`.\n\n**Dễ mất điểm:** giữ `Chain → Chain …` nên hàm gọi chính nó vô hạn; quên `SB_ARROW` trong `FOLLOW(Step2)`.",
    ref: "Bài 9 tr.6, 12–17"
  }, {
    id: "ch9-tl3", type: "scenario", level: 3, essay: true,
    tags: ["vet-goi-ham", "bao-loi-cu-phap", "lookahead", "kpl-parser"],
    stem: "**[Tự luận 3]** Dùng bộ phân tích KPL chuẩn (`2_Parser`: `compileStatement`, `compileIfSt`, `compileCondition`, `compileExpression`, `compileTerm`, `compileFactor`, mỗi hàm BNF dùng `FOLLOW`):\n1. Lần vết chi tiết quá trình `compileStatement()` phân tích lệnh hợp lệ `IF a = 1 THEN x := b * 2;` (ghi rõ hàm thực thi, hành động `eat` / `case FOLLOW`, và `lookAhead` sau khi thoát).\n2. Chẩn đoán chính xác lỗi đầu tiên (gọi `missingToken(...)` hay `error(...)`, trong hàm nào, tại `lookAhead` nào) của 2 lệnh sai:\n   - (i) `IF a = THEN x := 1;`\n   - (ii) `IF a = 1 x := 1;`\n\nVăn phạm KPL (rút gọn phần liên quan; văn phạm đầy đủ ở mục tra cứu):\n```\n<Statements>  ::= <Statement> <Statements2>\n<Statements2> ::= SB_SEMICOLON <Statement> <Statements2> | ε\n<Statement>   ::= <AssignSt> | <CallSt> | <GroupSt> | <IfSt> | <WhileSt> | <ForSt> | ε\n<AssignSt>    ::= TK_IDENT <Indexes> SB_ASSIGN <Expression>\n<GroupSt>     ::= KW_BEGIN <Statements> KW_END\n<IfSt>        ::= KW_IF <Condition> KW_THEN <Statement> <ElseSt>\n<ElseSt>      ::= KW_ELSE <Statement> | ε\n<Condition>   ::= <Expression> <Condition2>\n<Condition2>  ::= SB_EQ <Expression> | SB_NEQ <Expression> | SB_LE <Expression>\n                | SB_LT <Expression> | SB_GE <Expression> | SB_GT <Expression>\n<Expression>  ::= SB_PLUS <Expression2> | SB_MINUS <Expression2> | <Expression2>\n<Expression2> ::= <Term> <Expression3>\n<Expression3> ::= SB_PLUS <Term> <Expression3> | SB_MINUS <Term> <Expression3> | ε\n<Term>        ::= <Factor> <Term2>\n<Term2>       ::= SB_TIMES <Factor> <Term2> | SB_SLASH <Factor> <Term2> | ε\n<Factor>      ::= TK_NUMBER | TK_CHAR | TK_IDENT | TK_IDENT <Indexes>\n                | TK_IDENT <Arguments> | SB_LPAR <Expression> SB_RPAR\n```\n\n**Không cần mở code.** Quy ước báo lỗi của `2_Parser`:\n- `eat(T)` gặp token khác `T` thì gọi `missingToken(T)`.\n- Hàm BNF có nhánh `ε` chỉ thoát êm khi `lookAhead` thuộc `FOLLOW` của ký hiệu đó. Token không khớp nhánh nào thì vào `default: error(...)`.\n- Mã lỗi ở `default`: `compileFactor` là `ERR_INVALIDFACTOR`, `compileTerm2` là `ERR_INVALIDTERM`, `compileExpression3` là `ERR_INVALIDEXPRESSION`, `compileCondition2` là `ERR_INVALIDCOMPARATOR`.",
    lookup: ["kpl-bnf"],
    parts: [{
      type: "single",
      stem: "Điểm kiểm tra 1: Khi `compileStatement()` phân tích xong `IF a = 1 THEN x := b * 2;` và trả về, biến `lookAhead` đang giữ token nào?",
      options: [
        { id: "a", text: "`SB_SEMICOLON` (`;`)", why: "Đúng: trong `x := b * 2;`, nhánh `Term2` và `Expression3` đều khớp `case SB_SEMICOLON: break;` mà không ăn `;`; `compileIfSt` thấy `lookAhead` là `; ≠ KW_ELSE` nên không vào `compileElseSt()` và thoát ra với `lookAhead = ;`." },
        { id: "b", text: "`TK_NUMBER` (`2`)", why: "Sai: `2` đã bị `eat(TK_NUMBER)` tiêu thụ bên trong `compileFactor()`." },
        { id: "c", text: "`TK_EOF` (`$`)", why: "Sai: dấu `;` nằm ngoài `<IfSt>` (thuộc `<Statements2>`), nên `compileStatement()` không ăn dấu `;`." },
        { id: "d", text: "`KW_ELSE`", why: "Sai: không có `ELSE` trong dòng lệnh." }
      ],
      answer: ["a"],
      explanation: "Dấu `;` ngăn cách các lệnh và thuộc `<Statements2>`, nên `compileStatement()` không ăn nó: ở ví dụ này hàm thoát với `lookAhead = ;`. Tổng quát, `lookAhead` lúc thoát là token đứng ngay sau lệnh, thuộc `FOLLOW(Statement)` = {`;`, `END`, `ELSE`}; vd lệnh cuối ngay trước `END` thì thoát với `lookAhead = KW_END`."
    }, {
      type: "single",
      stem: "Điểm kiểm tra 2: Lệnh sai (i) `IF a = THEN x := 1;` phát sinh lỗi gì đầu tiên?",
      options: [
        { id: "a", text: "`error(ERR_INVALIDFACTOR)` trong `compileFactor()` khi `lookAhead = KW_THEN`", why: "Đúng: `eat(SB_EQ)` tiêu thụ `=` đưa `lookAhead` tới `KW_THEN`, rồi `compileExpression` → `compileExpression2` → `compileTerm` → `compileFactor` gặp `KW_THEN` rơi vào `default:`." },
        { id: "b", text: "`missingToken(TK_NUMBER)` sau dấu `=`", why: "Sai: sau `=` là một `<Expression>` (có thể bắt đầu bằng `TK_NUMBER`, `TK_IDENT`, `TK_CHAR`, `(`, `+`, `-`), không phải duy nhất `TK_NUMBER` nên dùng `compileFactor` báo `ERR_INVALIDFACTOR`." },
        { id: "c", text: "`error(ERR_INVALIDCOMPARATOR)` ở `KW_THEN`", why: "Sai: dấu `=` đã khớp `case SB_EQ:` trong `compileCondition2` rồi." },
        { id: "d", text: "`missingToken(KW_THEN)` trong `compileIfSt()`", why: "Sai: còn chưa thoát khỏi `compileCondition()` để tới `eat(KW_THEN)`." }
      ],
      answer: ["a"],
      explanation: "Thiếu biểu thức vế phải của phép so sánh `=` dẫn đến `compileFactor()` gặp `KW_THEN` và báo `ERR_INVALIDFACTOR`."
    }, {
      type: "single",
      stem: "Điểm kiểm tra 3: Lệnh sai (ii) `IF a = 1 x := 1;` phát sinh lỗi gì đầu tiên?",
      options: [
        { id: "a", text: "`missingToken(KW_THEN)` trong `compileIfSt()` khi `lookAhead = TK_IDENT(x)`", why: "Sai với bản BNF có kiểm `FOLLOW`: trước khi quay về `compileIfSt()` để gọi `eat(KW_THEN)`, hàm `compileTerm2()` đã chặn `TK_IDENT(x)` ngay bằng `error(ERR_INVALIDTERM)` (chỉ khi bỏ kiểm `FOLLOW` như bản `while` thì lỗi mới trôi tới `missingToken(KW_THEN)`)." },
        { id: "b", text: "`error(ERR_INVALIDTERM)` trong `compileTerm2()` khi `lookAhead = TK_IDENT(x)`", why: "Đúng nếu dùng bản BNF chuẩn có kiểm `FOLLOW(Term2)`: sau `1` (`eat(TK_NUMBER)`), `compileTerm2()` thấy `lookAhead = TK_IDENT(x)` không thuộc `{*, /}` và cũng không thuộc 17 token `FOLLOW(Term2)` (vì `TK_IDENT` không có trong `FOLLOW`) nên báo `ERR_INVALIDTERM` ngay trong `compileTerm2()`!" },
        { id: "c", text: "`error(ERR_INVALIDEXPRESSION)` trong `compileExpression3()`", why: "Sai: bản BNF chặn ngay ở `compileTerm2()` trước khi quay lại `compileExpression3()`." },
        { id: "d", text: "`missingToken(SB_ASSIGN)` trong `compileAssignSt()`", why: "Sai: chưa thoát `compileCondition()` để tới `eat(KW_THEN)` hay `compileStatement()`." }
      ],
      answer: ["b"],
      explanation: "Cạm bẫy tinh tế! Theo đề bài, bộ phân tích dùng chuẩn BNF kiểm `FOLLOW`: sau khi ăn `1` trong `a = 1`, `compileTerm2()` chạy với `lookAhead = TK_IDENT(x)`. Vì `TK_IDENT` không phải `*`, `/` và **không** nằm trong 17 token `FOLLOW(Term2)`, `compileTerm2()` báo ngay `error(ERR_INVALIDTERM)` tại `x` (chưa kịp quay ra `compileIfSt` để gọi `eat(KW_THEN)`!)."
    }],
    solution: "**1. Lần vết** `IF a = 1 THEN x := b * 2;`:\n- `compileStatement()` (`IF`) → `compileIfSt()`: `eat(KW_IF)` (`a`) → `compileCondition()`.\n- Trong `compileCondition()`: `compileExpression()` → `compileExpression2()` → `compileTerm()` → `compileFactor()` → `eat(TK_IDENT)` (`=`); `Term2(=)` khớp `FOLLOW` → `break`; `Expression3(=)` khớp `FOLLOW` → `break`.\n- `compileCondition2(=)`: `eat(SB_EQ)` (`1`) → `compileExpression()` ăn `1` → `Term2(THEN)` khớp `FOLLOW` → `break`; `Expression3(THEN)` khớp `FOLLOW` → `break`.\n- Về `compileIfSt(THEN)`: `eat(KW_THEN)` (`x`) → `compileStatement(x)` → `compileAssignSt(x)`: `eat(TK_IDENT)` (`:=`), `lookAhead != SB_LSEL`, `eat(SB_ASSIGN)` (`b`), `compileExpression(b)` → `compileFactor(b)` ăn `b` → `compileTerm2(*)` ăn `*` → `compileFactor(2)` ăn `2` → `compileTerm2(;)` khớp `FOLLOW` → `break`; `compileExpression3(;)` khớp `FOLLOW` → `break`.\n- Về `compileIfSt(;)`: `if (lookAhead == KW_ELSE)` sai (`; ≠ KW_ELSE`) ⇒ thoát `compileStatement()` với **`lookAhead = SB_SEMICOLON`**.\n\n**2. Chẩn đoán lỗi:**\n- **(i) `IF a = THEN x := 1;`:** `compileCondition2` ăn `=` đưa `lookAhead` tới `KW_THEN` → gọi `compileExpression()` → `compileTerm()` → `compileFactor()` gặp `KW_THEN` ở `default:` ⇒ **`error(ERR_INVALIDFACTOR)`** tại `THEN`.\n- **(ii) `IF a = 1 x := 1;`:** Sau khi `compileFactor` ăn `1`, `lookAhead` là `TK_IDENT(x)`. Theo bản BNF kiểm `FOLLOW`, `compileTerm2()` chạy ngay sau `compileFactor()` và thấy `TK_IDENT` không thuộc `{*, /} ∪ FOLLOW(Term2)` ⇒ **`error(ERR_INVALIDTERM)`** ngay trong `compileTerm2()` tại `x` (nếu dùng bản `while` bỏ kiểm `FOLLOW` thì lỗi mới trôi ra `missingToken(KW_THEN)` ở `compileIfSt`).",
    explanation: "**Dễ mất điểm:** ghi lỗi (i) ở `compileCondition2` (hàm này đã đọc xong `=`); ghi lỗi (ii) là thiếu `THEN` trong khi bản có kiểm `FOLLOW` báo lỗi sớm hơn, ngay ở `compileTerm2`.",
    ref: "Bài 9 tr.9, 13–18; bài thực hành Parser"
  }, {
    id: "ch9-tl4", type: "scenario", level: 4, essay: true,
    tags: ["go-loi-parser", "vong-lap-so-do", "so-do-cu-phap"],
    stem: "**[Tự luận 4]** Cho sơ đồ cú pháp phức hợp **mới** `module_def`:\n`MODULE id ; [USE id {, id} ;] [EXPORT id {, id} ;] {DEF id = num ;} BODY stmt {; stmt} END .`\n(nghĩa là: bắt đầu bằng `MODULE id ;`, tiếp theo tùy chọn `USE` gồm `≥ 1` định danh cách bởi `,` kết thúc `;`, tiếp theo tùy chọn `EXPORT` tương tự, rồi `≥ 0` khai báo `DEF id = num ;`, rồi phần thân bắt buộc `BODY stmt {; stmt} END`, cuối cùng dấu `.`).\nMột sinh viên viết hàm `compileModuleDef` mắc các lỗi giống hệt slide trang 20:\n```c\nvoid compileModuleDef(void) {\n  eat(KW_MODULE); eat(TK_ID); eat(SB_SEMI);\n  if (lookAhead->tokenType == KW_USE) {\n    eat(KW_USE);\n    while (lookAhead->tokenType == TK_ID) { eat(TK_ID); if (lookAhead->tokenType == SB_COMMA) eat(SB_COMMA); }\n    eat(SB_SEMI);\n  } else if (lookAhead->tokenType == KW_EXPORT) {\n    eat(KW_EXPORT);\n    while (lookAhead->tokenType == TK_ID) { eat(TK_ID); if (lookAhead->tokenType == SB_COMMA) eat(SB_COMMA); }\n    eat(SB_SEMI);\n  }\n  while (lookAhead->tokenType == KW_DEF) {\n    eat(KW_DEF); eat(TK_ID); eat(SB_EQ); eat(TK_NUM); eat(SB_SEMI);\n  } else {\n    eat(KW_BODY); compileStmt();\n    while (lookAhead->tokenType == SB_SEMI) { eat(SB_SEMI); compileStmt(); }\n    eat(KW_END);\n  }\n  eat(SB_DOT);\n}\n```\n**Yêu cầu:** Chỉ ra tất cả lỗi cú pháp C và lỗi logic cấu trúc trong hàm trên, nêu xâu ví dụ minh họa từng lỗi logic, và viết lại hàm `compileModuleDef` chuẩn xác.",
    parts: [{
      type: "single",
      stem: "Điểm kiểm tra 1: Đoạn code của sinh viên mắc bao nhiêu nhóm lỗi nghiêm trọng (tương ứng kiểu lỗi của `compileBlock` trang 20)?",
      options: [
        { id: "a", text: "3 nhóm lỗi: (1) `else` đứng ngay sau `while (KW_DEF)` sai cú pháp C và loại trừ phần `BODY...END`; (2) `else if` làm `USE` và `EXPORT` loại trừ nhau; (3) vòng `while (TK_ID)` cho phép `USE ;` (0 định danh) và cho phép `USE a, ;` (dấu `,` thừa cuối)", why: "Đúng: lỗi (3) vừa vi phạm `≥ 1` định danh, vừa ăn dấu `,` cuối mà không bắt buộc có `TK_ID` sau `,`." },
        { id: "b", text: "Chỉ có 1 lỗi là đặt `else` sau `while (KW_DEF)`, còn phần `USE` / `EXPORT` đúng", why: "Sai: cả `else if` giữa `USE`/`EXPORT` lẫn vòng `while (TK_ID)` đều sai logic sơ đồ." },
        { id: "c", text: "Vòng `while (lookAhead->tokenType == KW_DEF)` sai vì bắt buộc có ít nhất 1 `DEF`", why: "Sai: `{DEF id = num ;}` lặp `≥ 0` lần nên `while` là đúng." },
        { id: "d", text: "Vòng `while (SB_SEMI)` trong `BODY` sai vì cho phép 0 `stmt`", why: "Sai: đã có `compileStmt();` phía trước nên có `≥ 1` `stmt` phân cách bởi `;`." }
      ],
      answer: ["a"],
      explanation: "Tất cả 3 nhóm lỗi từ `compileBlock` (tr.20) cộng thêm bẫy dấu phẩy thừa ở cuối danh sách `id {, id}` đều xuất hiện ở đây."
    }, {
      type: "single",
      stem: "Điểm kiểm tra 2: Cách viết chuẩn C cho phần `USE id {, id} ;` (đảm bảo `≥ 1` định danh và **không** cho phép dấu `,` thừa ở cuối) là gì?",
      options: [
        { id: "a", text: "`eat(KW_USE); eat(TK_ID); while (lookAhead->tokenType == SB_COMMA) { eat(SB_COMMA); eat(TK_ID); } eat(SB_SEMI);`", why: "Đúng: bắt buộc `TK_ID` đầu tiên, và hễ có `,` thì bắt buộc phải có `TK_ID` tiếp theo." },
        { id: "b", text: "`eat(KW_USE); do { eat(TK_ID); if (lookAhead->tokenType == SB_COMMA) eat(SB_COMMA); } while (lookAhead->tokenType == TK_ID); eat(SB_SEMI);`", why: "Sai: vẫn chấp nhận xâu sai `USE a, ;` vì sau `eat(SB_COMMA)` nếu gặp `;` thì thoát `do...while` êm đẹp." },
        { id: "c", text: "`eat(KW_USE); while (lookAhead->tokenType == TK_ID) { eat(TK_ID); eat(SB_COMMA); } eat(SB_SEMI);`", why: "Sai: đòi dấu `,` ngay cả khi chỉ có 1 định danh `USE a ;`." },
        { id: "d", text: "`else if (lookAhead->tokenType == KW_USE) { eat(KW_USE); eat(TK_ID); eat(SB_SEMI); }`", why: "Sai: dùng `else if` và chỉ nhận đúng 1 định danh." }
      ],
      answer: ["a"],
      explanation: "Mẫu chuẩn cho `X {, X}` (lặp `≥ 1` qua dấu phân cách): đọc 1 phần tử `X` trước, rồi `while (dấu phân cách) { ăn dấu; đọc X; }`."
    }, {
      type: "single",
      stem: "Điểm kiểm tra 3: Chương trình phản ví dụ nào vạch rõ lỗi `else if` giữa `USE` và `EXPORT`?",
      options: [
        { id: "a", text: "`MODULE M; USE a; EXPORT b; BODY x := 1 END.` (hợp lệ theo sơ đồ nhưng bị hàm lỗi từ chối vì sau `USE a;` hàm nhảy qua `else if (KW_EXPORT)` và đụng `EXPORT` ngay tại `while(DEF)` / `eat(KW_BODY)`)", why: "Đúng." },
        { id: "b", text: "`MODULE M; EXPORT b; BODY x := 1 END.`", why: "Sai: không có `USE`, nên nhánh `else if (KW_EXPORT)` vẫn chạy được." },
        { id: "c", text: "`MODULE M; BODY x := 1 END.`", why: "Sai: không có cả `USE` lẫn `EXPORT` nên không chạm tới nhánh `else if`." },
        { id: "d", text: "`MODULE M; USE a; DEF k = 1; BODY x := 1 END.`", why: "Sai: ví dụ này không có `EXPORT`, dùng để minh họa lỗi `else` sau `while` hơn là lỗi giữa `USE` và `EXPORT`." }
      ],
      answer: ["a"],
      explanation: "Phải có mặt đồng thời cả `USE` và `EXPORT` mới kích hoạt lỗi loại trừ của `else if`."
    }],
    solution: "**1. Phân tích lỗi và đầu vào phản ví dụ:**\n- **Lỗi 1 (cú pháp C & logic):** Đặt `else` ngay sau `while (lookAhead->tokenType == KW_DEF) { ... }` vừa sai cú pháp C (không biên dịch được), vừa biến khối bắt buộc `BODY...END` thành nhánh loại trừ với `DEF` (nếu bỏ `else` đi và viết nối tiếp thì mới đúng).\n- **Lỗi 2 (`else if` loại trừ nhau):** `USE` và `EXPORT` là hai phần tùy chọn **nối tiếp nhau**, không phải loại trừ nhau. Phản ví dụ hợp lệ bị từ chối: `MODULE M; USE a; EXPORT b; BODY x := 1 END.`.\n- **Lỗi 3 (`while (TK_ID)` cho `USE`/`EXPORT`):** Cho phép 0 định danh (chấp nhận nhầm `MODULE M; USE ; BODY x := 1 END.`) và cho phép dấu `,` thừa cuối (chấp nhận nhầm `MODULE M; USE a, ; BODY x := 1 END.`).\n\n**2. Hàm `compileModuleDef` chuẩn C:**\n```c\nvoid compileIdList(void) {\n  eat(TK_ID);\n  while (lookAhead->tokenType == SB_COMMA) {\n    eat(SB_COMMA);\n    eat(TK_ID);\n  }\n}\nvoid compileModuleDef(void) {\n  eat(KW_MODULE); eat(TK_ID); eat(SB_SEMI);\n  if (lookAhead->tokenType == KW_USE) {\n    eat(KW_USE); compileIdList(); eat(SB_SEMI);\n  }\n  if (lookAhead->tokenType == KW_EXPORT) {\n    eat(KW_EXPORT); compileIdList(); eat(SB_SEMI);\n  }\n  while (lookAhead->tokenType == KW_DEF) {\n    eat(KW_DEF); eat(TK_ID); eat(SB_EQ); eat(TK_NUM); eat(SB_SEMI);\n  }\n  eat(KW_BODY);\n  compileStmt();\n  while (lookAhead->tokenType == SB_SEMI) {\n    eat(SB_SEMI);\n    compileStmt();\n  }\n  eat(KW_END);\n  eat(SB_DOT);\n}\n```",
    explanation: "**Dễ mất điểm:** chỉ nêu lỗi cú pháp C mà bỏ các lỗi logic; nêu lỗi mà không có xâu ví dụ; dùng `do … while` nhưng quên kiểm định danh sau dấu `,`.",
    ref: "Bài 9 tr.6, 17, 19–20"
  }, {
    id: "ch9-tl5", type: "scenario", level: 4, adv: true, essay: true,
    tags: ["de-quy-xuong", "vong-lap-so-do", "bao-loi-cu-phap", "ll-k"],
    stem: "**[Tự luận 5]** Biểu thức chọn theo giá trị (`'{'`, `'}'` là token; `{ x }`, `[ x ]` là lặp và tùy chọn của EBNF):\n```\nSel = select Val '{' Arm { , Arm } '}'\nArm = [ num { , num } ] => Val\nVal = num | id | Sel\n```\nNhánh không có nhãn là nhánh mặc định. Ví dụ: `select x { 1 , 2 => a , 3 => 5 , => b }`.\n\n**Yêu cầu:**\n1. Dấu `,` vừa ngăn các nhãn vừa ngăn các nhánh. Viết BNF, tính `FIRST`/`FOLLOW` của các ký hiệu rỗng được và cho biết văn phạm có `LL(1)` không.\n2. Viết `compileSel`, `compileArm`, `compileVal`, dùng vòng lặp cho danh sách.\n3. Nêu lỗi đầu tiên (lời gọi nào, trong hàm nào, tại token nào) của: (i) `select x { 1 , => a }`; (ii) `select x { 1 => a 2 => b }`; (iii) `select x { }`.\n4. Có người đề nghị cho nhánh mặc định bỏ luôn `=>`: `Arm = num { , num } => Val | Val`. Đệ quy xuống nhìn trước một token còn dùng được không? Nhìn trước nhiều token hơn có cứu được không?\n\n**Thang điểm (10):** (1) 2,5; (2) 3; (3) 1,5; (4) 3.",
    parts: [{
      type: "single",
      stem: "Điểm kiểm tra 1 (ý 1): Văn phạm có `LL(1)` không?",
      options: [
        { id: "a", text: "Không, vì `,` thuộc cả `FIRST` lẫn `FOLLOW` của phần đuôi danh sách nhãn", why: "Sai: sau danh sách nhãn luôn là `=>`, nên `,` không thuộc `FOLLOW` của phần đuôi nhãn." },
        { id: "b", text: "Có: sau phần đuôi danh sách nhãn chỉ có `=>`, sau phần đuôi danh sách nhánh chỉ có `}`", why: "Đúng: hai tập `FOLLOW` này đều rời `{,}`." },
        { id: "c", text: "Không, vì `Arm` và `Val` cùng có thể bắt đầu bằng `num`", why: "Sai: `Arm` và `Val` không phải hai lựa chọn tại cùng một chỗ rẽ." },
        { id: "d", text: "Không, nhưng là `LL(2)` vì phải nhìn qua dấu `,`", why: "Sai: mỗi vị trí gặp `,` chỉ có một cách hiểu, một token là đủ." }
      ],
      answer: ["b"],
      explanation: "Dấu `,` gặp ngay sau nhãn luôn mở nhãn mới; gặp sau `Val` luôn mở nhánh mới."
    }, {
      type: "single",
      stem: "Điểm kiểm tra 2 (ý 3): Với `select x { }`, bản dùng vòng lặp báo lỗi đầu tiên ở đâu?",
      options: [
        { id: "a", text: "Không có lỗi: danh sách nhánh rỗng là hợp lệ", why: "Sai: `Arm { , Arm }` đòi ít nhất một nhánh." },
        { id: "b", text: "`eat(SB_RBRACE)` trong `compileSel`", why: "Sai: `compileArm()` được gọi trước và gặp lỗi trước." },
        { id: "c", text: "`error(ERR_VAL)` trong `compileVal`", why: "Sai: chưa tới `compileVal`, vì `eat(SB_ARROW)` đứng trước." },
        { id: "d", text: "`eat(SB_ARROW)` trong `compileArm`, tại `}`", why: "Đúng: `}` không phải `num` nên bỏ qua phần nhãn, rồi `eat(SB_ARROW)` không khớp." }
      ],
      answer: ["d"],
      explanation: "Parser hiểu `}` là đầu của một nhánh mặc định bị thiếu `=>`."
    }, {
      type: "single",
      stem: "Điểm kiểm tra 3 (ý 4): Nhận xét nào đúng về `Arm = num { , num } => Val | Val`?",
      options: [
        { id: "a", text: "Văn phạm nhập nhằng nên không `LL(k)` với mọi `k`", why: "Đúng: `select x { 1 , 2 => a }` có hai cây." },
        { id: "b", text: "Không `LL(1)` nhưng `LL(2)` là đủ, vì chỉ cần xem sau `num` là `,` hay `=>`", why: "Sai: sau `num` là `,` thì vẫn chưa biết `num` là nhãn hay là một nhánh mặc định." },
        { id: "c", text: "Không `LL(1)`, nhưng luôn chọn được `k` bằng số nhãn cộng một", why: "Sai: `k` phải cố định cho cả văn phạm, mà số nhãn tùy ý; ngoài ra văn phạm còn nhập nhằng." },
        { id: "d", text: "Vẫn `LL(1)`", why: "Sai: `num` thuộc `FIRST` của cả hai vế phải." }
      ],
      answer: ["a"],
      explanation: "Nhánh nhãn `1 , 2`, hoặc nhánh mặc định `1` rồi tới nhánh `2 => a`."
    }],
    solution: "**1.**\n```\nSel  → select Val '{' Arm Arms '}'\nArms → , Arm Arms | ε\nArm  → Labs => Val\nLabs → num Nums | ε\nNums → , num Nums | ε\nVal  → num | id | Sel\n```\n`FIRST(Arms)` gồm `,` và `ε`, `FOLLOW(Arms)` chỉ có `}`. `FIRST(Labs) = {num, ε}` và `FOLLOW(Labs)` chỉ có `=>`. `FIRST(Nums)` gồm `,` và `ε`, `FOLLOW(Nums)` chỉ có `=>`. Không có giao nào ⇒ **`LL(1)`**.\n\n**2.**\n```c\nvoid compileSel(void) {\n  eat(KW_SELECT); compileVal(); eat(SB_LBRACE);\n  compileArm();\n  while (lookAhead->tokenType == SB_COMMA) { eat(SB_COMMA); compileArm(); }\n  eat(SB_RBRACE);\n}\nvoid compileArm(void) {\n  if (lookAhead->tokenType == TK_NUM) {\n    eat(TK_NUM);\n    while (lookAhead->tokenType == SB_COMMA) { eat(SB_COMMA); eat(TK_NUM); }\n  }\n  eat(SB_ARROW); compileVal();\n}\nvoid compileVal(void) {\n  switch (lookAhead->tokenType) {\n  case TK_NUM: eat(TK_NUM); break;\n  case TK_ID: eat(TK_ID); break;\n  case KW_SELECT: compileSel(); break;\n  default: error(ERR_VAL);\n  }\n}\n```\n\n**3.**\n- (i) `eat(TK_NUM)` trong `compileArm`, tại `=>`: sau `,` trong danh sách nhãn phải là một số.\n- (ii) `eat(SB_RBRACE)` trong `compileSel`, tại `2`: hết nhánh thứ nhất mà không có `,`.\n- (iii) `eat(SB_ARROW)` trong `compileArm`, tại `}`.\n\n**4.** Không dùng được, và nhìn trước nhiều token hơn cũng không cứu được.\n- Nhìn trước một token: cả `num { , num } => Val` lẫn `Val` đều có thể bắt đầu bằng `num`, nên gặp `num` không biết đó là nhãn hay giá trị.\n- Văn phạm mới còn **nhập nhằng**. Xâu `select x { 1 , 2 => a }` có hai cách hiểu: một nhánh có hai nhãn `1`, `2`; hoặc nhánh mặc định có giá trị `1`, rồi nhánh `2 => a`.\n- Văn phạm nhập nhằng thì không `LL(k)` với mọi `k`, nên tăng số token nhìn trước không giúp được.",
    explanation: "**Chấm từng ý:**\n- Ý 1: Cũng chấp nhận: lập luận theo vị trí trên sơ đồ. Sai hay gặp: kết luận xung đột chỉ vì hai danh sách dùng cùng dấu `,`.\n- Ý 2: Cũng chấp nhận: đệ quy BNF có `case` theo `FOLLOW`. Sai hay gặp: đặt `eat(SB_ARROW)` bên trong `if (TK_NUM)`, làm mất nhánh mặc định.\n- Ý 3: Nếu ý 2 viết theo BNF có kiểm `FOLLOW` thì chấp nhận lỗi `error(...)` tương ứng với code đó.\n\nDạng đề: theo Toronto CSC488 (final 2010, bài 8b); đề và lời giải do Claude soạn.",
    ref: "Bài 9 tr.6–17"
  }, {
    id: "ch9-tl6", type: "scenario", level: 4, adv: true, essay: true,
    tags: ["de-quy-xuong", "vong-lap-so-do", "de-quy", "vet-goi-ham"],
    stem: "**[Tự luận 6]** Ngôn ngữ lệnh có cấu trúc lặp viết **sau** lệnh (`'{'`, `'}'` là token):\n```\nC → act | when id do C | C until id | '{' C '}'\n```\n**Yêu cầu:**\n1. Chỉ ra một xâu có hai cây và nêu hai cách hiểu.\n2. Viết `compileC` sao cho `until` gắn với lệnh **ngắn nhất** đứng ngay trước nó (bản gần).\n3. Sửa lại để `until` gắn với lệnh **dài nhất**, tức cả lệnh `when … do …` (bản xa).\n4. Với `when a do when b do act until c`, ở mỗi bản, `until` được đọc trong lời gọi `compileC` thứ mấy, tính từ ngoài vào?\n5. Chỉ chạy thử xem xâu được nhận hay bị từ chối thì có phân biệt được hai bản không?\n\n**Thang điểm (10):** (1) 1,5; (2) 3; (3) 3; (4) 1,5; (5) 1.",
    parts: [{
      type: "single",
      stem: "Điểm kiểm tra 1 (ý 1): Xâu nào có hai cây phân tích?",
      options: [
        { id: "a", text: "`act until a until b`", why: "Sai: chỉ có một cây, `(act until a) until b`." },
        { id: "b", text: "`when a do when b do act`", why: "Sai: không có `until` nên chỉ một cách hiểu." },
        { id: "c", text: "`when a do act until b`", why: "Đúng: `when a do (act until b)` hoặc `(when a do act) until b`." },
        { id: "d", text: "`{ when a do act } until b`", why: "Sai: ngoặc nhọn đã khép lệnh `when`, chỉ còn một cây." }
      ],
      answer: ["c"],
      explanation: "Nhập nhằng khi `until` đứng sau thân của `when … do …`."
    }, {
      type: "single",
      stem: "Điểm kiểm tra 2 (ý 3): Sửa bản gần thế nào để được bản xa mà vẫn nhận đúng ngôn ngữ?",
      options: [
        { id: "a", text: "Tách phần `switch` thành `compileCore`; `compileC` gọi `compileCore` rồi lặp `until`; sau `do` gọi `compileCore`, trong ngoặc nhọn gọi `compileC`", why: "Đúng: thân của `when` không được phép tự đọc `until`, để dành cho lời gọi `compileC` bên ngoài." },
        { id: "b", text: "Tách phần `switch` thành `compileCore`; `compileC` gọi `compileCore` rồi lặp `until`; sau `do` và trong ngoặc nhọn đều gọi `compileCore`", why: "Sai: khi đó `{ act until a }` bị từ chối." },
        { id: "c", text: "Giữ nguyên bản gần, đổi `while` thành `if`", why: "Sai: `until` vẫn gắn gần nhất, lại từ chối `act until a until b`." },
        { id: "d", text: "Chuyển vòng lặp `until` lên trước `switch`", why: "Sai: `until` không đứng đầu lệnh, nên vòng lặp nhận nhầm `until a act` và từ chối `act until a`." }
      ],
      answer: ["a"],
      explanation: "Ai gọi vòng lặp `until` thì `until` gắn với lệnh của người đó."
    }, {
      type: "single",
      stem: "Điểm kiểm tra 3 (ý 4, 5): Với `when a do when b do act until c`, phát biểu nào đúng?",
      options: [
        { id: "a", text: "Bản gần đọc `until` ở lời gọi `compileC` thứ 2; bản xa ở lời gọi thứ 1; hai bản nhận cùng tập xâu", why: "Sai: lời gọi thứ 2 ứng với `when b`; lệnh gần nhất là `act`, ứng với lời gọi thứ 3." },
        { id: "b", text: "Bản gần đọc `until` ở lời gọi thứ 3, bản xa từ chối xâu này", why: "Sai: bản xa vẫn nhận, `compileC` ngoài cùng đọc `until`." },
        { id: "c", text: "Cả hai bản đọc `until` ở lời gọi thứ 3", why: "Sai: ở bản xa, thân của `when` do `compileCore` xử lý và không đọc `until`." },
        { id: "d", text: "Bản gần đọc `until` ở lời gọi thứ 3; bản xa ở lời gọi thứ 1; hai bản nhận cùng tập xâu", why: "Đúng: khác cây nhưng cùng ngôn ngữ." }
      ],
      answer: ["d"],
      explanation: "Phải in vết hoặc dựng cây mới thấy khác biệt; kiểm nhận hay từ chối thì không."
    }],
    solution: "**1.** Xâu `when a do act until b` có hai cây:\n- `when a do (act until b)`: dùng `C → when id do C` trước, `until` thuộc thân của `when`.\n- `(when a do act) until b`: dùng `C → C until id` trước, `until` áp cho cả lệnh `when`.\nVậy văn phạm nhập nhằng.\n\n**2.** Luật `C → C until id` đệ quy trái nên chuyển thành vòng lặp `while` ở cuối hàm. Thân của `when` được đọc bằng lời gọi `compileC` bên trong; lời gọi này đọc hết các `until` đứng sau trước khi trả về, nên `until` gắn với lệnh ngắn nhất.\n```c\nvoid compileC(void) {\n  switch (lookAhead->tokenType) {\n  case KW_ACT: eat(KW_ACT); break;\n  case KW_WHEN: eat(KW_WHEN); eat(TK_ID); eat(KW_DO); compileC(); break;\n  case SB_LBRACE: eat(SB_LBRACE); compileC(); eat(SB_RBRACE); break;\n  default: error(ERR_C);\n  }\n  while (lookAhead->tokenType == KW_UNTIL) { eat(KW_UNTIL); eat(TK_ID); }\n}\n```\nBNF tương ứng: `C → act U | when id do C | '{' C '}' U`, `U → until id U | ε`.\n\n**3.** Tách hàm `compileCore` đọc một lệnh mà **không** đọc `until`. Thân của `when` gọi `compileCore`, nên `until` chỉ được đọc ở `compileC` bên ngoài, sau khi đã đọc xong cả lệnh `when`. Trong ngoặc nhọn vẫn gọi `compileC` vì ở đó có thể có `until` riêng.\n```c\nvoid compileC(void) {\n  compileCore();\n  while (lookAhead->tokenType == KW_UNTIL) { eat(KW_UNTIL); eat(TK_ID); }\n}\nvoid compileCore(void) {\n  switch (lookAhead->tokenType) {\n  case KW_ACT: eat(KW_ACT); break;\n  case KW_WHEN: eat(KW_WHEN); eat(TK_ID); eat(KW_DO); compileCore(); break;\n  case SB_LBRACE: eat(SB_LBRACE); compileC(); eat(SB_RBRACE); break;\n  default: error(ERR_C);\n  }\n}\n```\nBNF tương ứng: `C → K U`, `K → act | when id do K | '{' C '}'`.\n\n**4.** Bản gần: lời gọi thứ **3** (lời gọi xử lý `act`), tức `when a do when b do (act until c)`. Bản xa: lời gọi thứ **1**, tức `(when a do when b do act) until c`.\n\n**5.** Không. Hai bản nhận cùng một tập xâu, chỉ khác cây phân tích. Muốn phân biệt phải in cây (hoặc in vết lời gọi hàm) và xem `until` được đọc trong lời gọi nào.",
    explanation: "**Chấm từng ý:**\n- Ý 1: Sai hay gặp: chọn `act until a until b`, xâu này chỉ có một cây.\n- Ý 2: Sai hay gặp: gọi `compileC` ngay đầu hàm (đệ quy vô hạn); dùng `if` thay `while`.\n- Ý 3: Cũng chấp nhận: truyền cờ `int allowUntil` có cùng tác dụng. Sai hay gặp: trong ngoặc nhọn cũng gọi `compileCore`, làm mất `{ act until a }`.\n\nDạng đề: theo Cambridge 1997 (Paper 3, câu 4); đề và lời giải do Claude soạn.",
    ref: "Bài 9 tr.6, 13, 17"
  },

  /* ---- Câu cơ bản bổ sung (mức 1–2), thiết kế: design/ch09-co-ban.md ---- */
  {
    id: "ch9-q40", type: "single", level: 1, tags: ["de-quy-xuong"],
    stem: "Theo slide, tại mỗi thời điểm bộ phân tích đệ quy trên xuống làm gì?",
    options: [
      { id: "a", text: "Triển khai một đích, kiểm tra cú pháp hết một đoạn văn bản nguồn", why: "Đúng như trang 4." },
      { id: "b", text: "Triển khai song song mọi đích rồi chọn đích đúng", why: "Mỗi lúc chỉ có **một** đích được triển khai." },
      { id: "c", text: "Đọc toàn bộ văn bản nguồn rồi mới chọn đích", why: "Bộ phân tích đọc từng từ tố, chỉ xem trước một từ tố." },
      { id: "d", text: "Thu gọn một đoạn văn bản nguồn về ký hiệu không kết thúc từ dưới lên", why: "Đó là phân tích **dưới lên**." }
    ],
    answer: ["a"],
    explanation: "Mỗi đích ứng với một ký hiệu không kết thúc hoặc một sơ đồ.",
    ref: "Bài 9 tr.4"
  }, {
    id: "ch9-q41", type: "single", level: 1, tags: ["de-quy-xuong", "so-do-cu-phap"],
    stem: "Thủ tục triển khai một đích đối chiếu văn bản nguồn với cái gì?",
    options: [
      { id: "a", text: "Một vế phải, hoặc một đường trên sơ đồ cú pháp", why: "Đúng như trang 5." },
      { id: "b", text: "Bảng ký hiệu", why: "Bảng ký hiệu dùng cho phân tích ngữ nghĩa." },
      { id: "c", text: "Toàn bộ các vế phải cùng lúc", why: "Chỉ đi theo một vế phải đã chọn." },
      { id: "d", text: "Danh sách từ khóa của ngôn ngữ", why: "Nhận ra từ khóa là việc của bộ phân tích từ vựng." }
    ],
    answer: ["a"],
    explanation: "Đường đi được chọn nhờ từ tố xem trước.",
    ref: "Bài 9 tr.5"
  }, {
    id: "ch9-q42", type: "single", level: 1, tags: ["bao-loi-cu-phap"],
    stem: "Khi từ tố đang xét không phù hợp với vế phải hay nút tiếp theo, thủ tục làm gì?",
    options: [
      { id: "a", text: "Thông báo một lỗi cú pháp tại điểm đang xét", why: "Đúng như trang 5." },
      { id: "b", text: "Quay lui và thử vế phải khác", why: "Phương pháp này chọn nhánh bằng từ tố xem trước và không quay lui." },
      { id: "c", text: "Bỏ qua từ tố đó mà không báo gì", why: "Bỏ qua mà không báo thì chương trình sai vẫn được chấp nhận." },
      { id: "d", text: "Chuyển việc kiểm tra cho bộ phân tích ngữ nghĩa", why: "Lỗi cú pháp do chính bộ phân tích cú pháp báo." }
    ],
    answer: ["a"],
    explanation: "Phương pháp này không quay lui.",
    ref: "Bài 9 tr.5"
  }, {
    id: "ch9-q43", type: "single", level: 1, tags: ["look-ahead"],
    stem: "Bộ phân tích luôn **đọc trước một từ tố** để làm gì?",
    options: [
      { id: "a", text: "Chọn đúng đường đi khi có nhiều lựa chọn", why: "Đúng như trang 7." },
      { id: "b", text: "Giảm số lần đọc tệp nguồn", why: "Số lần đọc tệp không phải lý do." },
      { id: "c", text: "Kiểm tra định danh đã khai báo chưa", why: "Đó là việc của phân tích ngữ nghĩa." },
      { id: "d", text: "Biết trước độ dài của chương trình", why: "Một từ tố không cho biết độ dài chương trình." }
    ],
    answer: ["a"],
    explanation: "Ở điểm rẽ nhánh, từ tố xem trước quyết định vế phải.",
    ref: "Bài 9 tr.7"
  }, {
    id: "ch9-q44", type: "table", level: 1, mode: "text", tags: ["de-quy-xuong", "kpl"],
    stem: "Mỗi hàm phân tích thành phần nào? Gõ `NT` = nhân tử, `SH` = số hạng, `BT` = biểu thức, `DK` = điều kiện.",
    corner: "Hàm", cols: ["Thành phần"],
    rows: ["`compileTerm`", "`compileCondition`", "`compileFactor`", "`compileExpression`"],
    answer: { "0|0": "SH", "1|0": "DK", "2|0": "NT", "3|0": "BT" },
    explanation: "Biểu thức gồm các số hạng, số hạng gồm các nhân tử.",
    ref: "Bài 9 tr.8"
  }, {
    id: "ch9-q45", type: "single", level: 1, tags: ["de-quy-xuong", "kpl"],
    stem: "Hàm nào được gọi khi bộ phân tích cú pháp KPL khởi động?",
    options: [
      { id: "a", text: "`compileProgram`", why: "Đúng như trang 10." },
      { id: "b", text: "`compileBlock`", why: "Được gọi từ `compileProgram`, sau dấu `;`." },
      { id: "c", text: "`compileStatement`", why: "Được gọi khi phân tích thân khối." },
      { id: "d", text: "`eat`", why: "`eat` chỉ đối chiếu một từ tố, do các thủ tục khác gọi." }
    ],
    answer: ["a"],
    explanation: "Hàm này ứng với ký hiệu đầu của văn phạm.",
    ref: "Bài 9 tr.10"
  }, {
    id: "ch9-q46", type: "single", level: 1, tags: ["first", "re-nhanh"],
    stem: "Một vế trái có nhiều vế phải. Để viết được thủ tục rẽ nhánh bằng một từ tố xem trước, các vế phải trước hết phải thế nào?",
    options: [
      { id: "a", text: "Thỏa điều kiện LL(1), có các tập FIRST không giao nhau", why: "Đúng như trang 11." },
      { id: "b", text: "Có cùng số ký hiệu", why: "Độ dài vế phải không quan trọng." },
      { id: "c", text: "Đều chứa ít nhất một ký hiệu không kết thúc", why: "Vế phải chỉ gồm ký hiệu kết thúc vẫn được, vd `KW_INTEGER`." },
      { id: "d", text: "Đều kết thúc bằng cùng một ký hiệu", why: "Phần cuối không giúp chọn nhánh." }
    ],
    answer: ["a"],
    explanation: "Nếu FIRST giao nhau thì một từ tố ứng với hai nhánh.",
    ref: "Bài 9 tr.11"
  }, {
    id: "ch9-q47", type: "single", level: 1, tags: ["bao-loi-cu-phap", "kpl"],
    stem: "Mã lỗi `ERR_INVALIDCOMPARATOR` được báo trong hàm nào?",
    options: [
      { id: "a", text: "`compileCondition`", why: "Đúng: hàm này đòi một phép so sánh giữa hai biểu thức." },
      { id: "b", text: "`compileFactor`", why: "Hàm này báo `ERR_INVALIDFACTOR`." },
      { id: "c", text: "`compileTerm`", why: "Lỗi liên quan số hạng là `ERR_INVALIDTERM`." },
      { id: "d", text: "`compileBasicType`", why: "Hàm này báo `ERR_INVALIDBASICTYPE`." }
    ],
    answer: ["a"],
    explanation: "Ở nhánh `default`, khi sau biểu thức thứ nhất không có phép so sánh.",
    ref: "Bài 9 tr.18"
  }, {
    id: "ch9-q48", type: "single", level: 2, tags: ["eat-scan", "look-ahead"],
    stem: "Đang phân tích đoạn `x ; y`, `lookAhead` là `;`. Sau khi gọi `eat(SB_SEMICOLON)`, `lookAhead` là gì?",
    options: [
      { id: "a", text: "`y`", why: "Đúng: đã đọc qua `;`." },
      { id: "b", text: "`;`", why: "`;` đã khớp nên bị đọc qua." },
      { id: "c", text: "`x`", why: "`x` đứng trước `;`, đã đọc từ trước." },
      { id: "d", text: "`NULL`", why: "`scan()` luôn nạp từ tố kế tiếp vào `lookAhead`." }
    ],
    answer: ["a"],
    explanation: "Khớp nên `eat` gọi `scan()`, chuyển sang từ tố kế tiếp.",
    ref: "Bài 9 tr.9"
  }, {
    id: "ch9-q49", type: "single", level: 2, tags: ["de-quy-xuong", "eat-scan"],
    stem: "Luật `<Prog> ::= KW_PROGRAM Ident SB_SEMICOLON Block SB_PERIOD` được chuyển thành 5 lệnh trong `compileProgram`. Ở đây `Ident` là từ tố `TK_IDENT` do bộ phân tích từ vựng trả về. Lệnh nào **không** phải lời gọi `eat`?",
    options: [
      { id: "a", text: "Lệnh thứ tư, ứng với `Block`", why: "Đúng: thành `compileBlock()`." },
      { id: "b", text: "Lệnh thứ nhất, ứng với `KW_PROGRAM`", why: "Ký hiệu kết thúc: `eat(KW_PROGRAM)`." },
      { id: "c", text: "Lệnh thứ hai, ứng với `Ident`", why: "Ký hiệu kết thúc (từ tố `TK_IDENT`): `eat(TK_IDENT)`." },
      { id: "d", text: "Lệnh thứ năm, ứng với `SB_PERIOD`", why: "Ký hiệu kết thúc: `eat(SB_PERIOD)`." }
    ],
    answer: ["a"],
    explanation: "`Block` là ký hiệu không kết thúc (còn phải phân tích tiếp bằng luật khác) nên thành lời gọi `compileBlock()`. `Ident` tuy viết giống `Block` nhưng là ký hiệu kết thúc: bộ phân tích từ vựng đã gom cả tên thành một từ tố `TK_IDENT`, nên chỉ cần đối chiếu bằng `eat(TK_IDENT)`.",
    ref: "Bài 9 tr.6, 10"
  }, {
    id: "ch9-q50", type: "single", level: 2, tags: ["bao-loi-cu-phap", "re-nhanh"],
    stem: "Các luật KPL liên quan:\n```\n<Type>      ::= KW_INTEGER | KW_CHAR | TK_IDENT\n              | KW_ARRAY SB_LSEL TK_NUMBER SB_RSEL KW_OF <Type>\n<BasicType> ::= KW_INTEGER | KW_CHAR\n```\n`compileType` phân tích `<Type>`, `compileBasicType` phân tích `<BasicType>`. Trong `compileBasicType`, mỗi vế phải là một `case` của `switch (lookAhead->tokenType)`; chọn được vế rồi mới gọi `eat`. Hàm `eat(T)` báo thiếu từ tố `T` nếu `lookAhead` khác `T`.\n\nGọi `compileBasicType()` khi `lookAhead` là `KW_ARRAY`. Điều gì xảy ra?",
    options: [
      { id: "a", text: "Báo lỗi `ERR_INVALIDBASICTYPE`", why: "Đúng: rơi vào nhánh `default`." },
      { id: "b", text: "Gọi `compileType()` để phân tích kiểu mảng", why: "Kiểu mảng do `compileType` xử lý; `compileBasicType` không gọi ngược lại." },
      { id: "c", text: "Thoát hàm bình thường, không báo lỗi", why: "Hàm này không có nhánh `ε` nên không được thoát im lặng." },
      { id: "d", text: "Báo thiếu từ tố `KW_INTEGER`", why: "Báo thiếu từ tố là của `eat`; ở đây lỗi do `switch` phát hiện." }
    ],
    answer: ["a"],
    explanation: "Chỉ `KW_INTEGER` và `KW_CHAR` được chấp nhận; từ tố khác rơi vào `default`.",
    ref: "Bài 9 tr.11"
  }, {
    id: "ch9-q51", type: "single", level: 2, tags: ["nhanh-rong", "kpl"],
    stem: "Các luật KPL liên quan:\n```\n<GroupSt>     ::= KW_BEGIN <Statements> KW_END\n<Statements>  ::= <Statement> <Statements2>\n<Statements2> ::= SB_SEMICOLON <Statement> <Statements2> | ε\n<Statement>   ::= <AssignSt> | <CallSt> | <GroupSt> | <IfSt> | <WhileSt> | <ForSt> | ε\n```\nMỗi ký hiệu không kết thúc được cài đặt bằng một hàm, vd `compileStatement` phân tích `<Statement>`. Lời gọi chọn vế `ε` vẫn tính là một lần gọi.\n\nGọi `compileGroupSt()` để phân tích đoạn `BEGIN ; END`. Trong lúc đó, `compileStatement` được gọi bao nhiêu lần?",
    options: [
      { id: "a", text: "2", why: "Đúng: trước và sau `;`." },
      { id: "b", text: "0", why: "Lệnh rỗng vẫn cần một lần gọi `compileStatement`." },
      { id: "c", text: "1", why: "Sau `;` luôn phải phân tích thêm một lệnh, dù rỗng." },
      { id: "d", text: "3", why: "Chỉ có một dấu `;` nên chỉ có hai vị trí lệnh." }
    ],
    answer: ["a"],
    explanation: "Một lần trước `;` và một lần sau `;`. Cả hai lần đều là lệnh rỗng.",
    ref: "Bài 9 tr.12–13, 20"
  }, {
    id: "ch9-q52", type: "single", level: 2, tags: ["de-quy-xuong", "eat-scan"],
    stem: "Hàm `compileStatement` (trang 13) phân tích `<Statement>`. Các luật KPL liên quan (chỉ ghi luật chi tiết của hai loại lệnh làm ví dụ):\n```\n<Statement> ::= <AssignSt> | <CallSt> | <GroupSt> | <IfSt> | <WhileSt> | <ForSt> | ε\n<CallSt>    ::= KW_CALL TK_IDENT <Arguments>\n<WhileSt>   ::= KW_WHILE <Condition> KW_DO <Statement>\n```\nMỗi ký hiệu không kết thúc được cài đặt bằng một hàm.\n\nTrong thân `compileStatement` không có lời gọi `eat` nào. Vì sao?",
    lookup: ["ch09-statement"],
    options: [
      { id: "a", text: "Vì hàm chỉ chọn nhánh, còn đọc từ tố là việc của thủ tục được gọi", why: "Đúng: vd `compileWhileSt` tự gọi `eat(KW_WHILE)`." },
      { id: "b", text: "Vì lệnh không chứa ký hiệu kết thúc nào", why: "Lệnh có ký hiệu kết thúc, nhưng nằm trong luật của từng loại lệnh." },
      { id: "c", text: "Vì các từ tố đã được `compileBlock` đọc hết từ trước", why: "`compileBlock` không đọc trước nội dung lệnh." },
      { id: "d", text: "Vì `switch` tự động đọc từ tố kế tiếp", why: "`switch` chỉ so giá trị, không đọc từ tố." }
    ],
    answer: ["a"],
    explanation: "Mọi vế phải khác rỗng của `<Statement>` là một ký hiệu không kết thúc. Từ tố đầu của lệnh được `eat` trong thủ tục con, vd `eat(KW_WHILE)` trong `compileWhileSt`.",
    ref: "Bài 9 tr.13"
  }, {
    id: "ch9-q53", type: "single", level: 2, tags: ["de-quy-xuong"],
    stem: "Khi phân tích `( a )`, `compileFactor` gọi `compileExpression`; việc phân tích biểu thức dẫn tới gọi `compileTerm`, rồi `compileTerm` lại gọi `compileFactor`. Đây là ví dụ của điều gì?",
    options: [
      { id: "a", text: "Thủ tục gọi **gián tiếp** đến chính nó", why: "Đúng: quay lại chính nó qua các thủ tục khác." },
      { id: "b", text: "Thủ tục gọi **trực tiếp** đến chính nó", why: "Trực tiếp là `compileFactor` tự gọi `compileFactor` ngay trong thân." },
      { id: "c", text: "Lặp vô hạn do đệ quy trái", why: "Mỗi vòng đã đọc một `(` nên sẽ kết thúc." },
      { id: "d", text: "Quay lui", why: "Không có việc thử lại nhánh khác." }
    ],
    answer: ["a"],
    explanation: "Không lặp vô hạn, vì `(` đã được đọc trước khi gọi `compileExpression`.",
    ref: "Bài 9 tr.3, 14"
  }, {
    id: "ch9-q54", type: "table", level: 2, mode: "text", tags: ["nhan-tu-trai-code", "kpl"],
    stem: "Hàm `compileFactor` (trang 14) phân tích một nhân tử. Các luật KPL liên quan (rút gọn, chỉ ghi các vế `<Factor>` mở đầu bằng định danh; `SB_LSEL` là `(.`, `SB_LPAR` là `(`, `SB_TIMES` là `*`, `SB_SLASH` là `/`):\n```\n<Term>      ::= <Factor> <Term2>\n<Term2>     ::= SB_TIMES <Factor> <Term2> | SB_SLASH <Factor> <Term2> | ε\n<Factor>    ::= TK_IDENT                (tên hằng)\n              | TK_IDENT <Indexes>      (biến, phần tử mảng)\n              | TK_IDENT <Arguments>    (lời gọi hàm)\n<Indexes>   ::= SB_LSEL <Expression> SB_RSEL <Indexes> | ε\n<Arguments> ::= SB_LPAR <Expression> <Arguments2> SB_RPAR | ε\n```\n`compileIndexes` phân tích `<Indexes>`, `compileArguments` phân tích `<Arguments>`. Hàm đã gọi `eat(TK_IDENT)` xong, nên `lookAhead` đang là từ tố **ngay sau** định danh.\n\nQuy ước của hàm: chỉ gọi `compileIndexes` hoặc `compileArguments` khi `lookAhead` **mở đầu được vế khác rỗng** của ký hiệu tương ứng. Nếu không, hàm kết thúc mà không gọi thủ tục nào để chọn vế `ε`, cũng không báo lỗi.\n\nVới mỗi từ tố xem trước dưới đây, hàm làm gì tiếp? Gõ `CS` = gọi `compileIndexes`, `TS` = gọi `compileArguments`, `K` = không gọi gì.",
    corner: "Từ tố xem trước", cols: ["Việc làm tiếp"],
    rows: ["`(.`", "`(`", "`*`"],
    answer: { "0|0": "CS", "1|0": "TS", "2|0": "K" },
    explanation: "- `(.` mở đầu `<Indexes>`, như `a(.1.)` ⇒ gọi `compileIndexes`.\n- `(` mở đầu `<Arguments>`, như `f(1)` ⇒ gọi `compileArguments`.\n- `*` không mở đầu vế khác rỗng của `<Indexes>` hay `<Arguments>` ⇒ theo quy ước, không gọi gì (trong code là `default: break`). Như `a * b`: nhân tử chỉ gồm `a`, còn `*` mở đầu `<Term2>` nên để `compileTerm2` xử lý.",
    ref: "Bài 9 tr.14–16"
  }, {
    id: "ch9-q55", type: "single", level: 1, tags: ["bieu-thuc", "kpl"],
    stem: "Các luật `<Term> ::= <Factor> <Term2>`, `<Term2> ::= * <Factor> <Term2> | / <Factor> <Term2> | ε` sinh ra gì?",
    options: [
      { id: "a", text: "Dãy không rỗng các `<Factor>` nối nhau bằng `*` và `/`", why: "Đúng như trang 15." },
      { id: "b", text: "Dãy có thể rỗng các `<Factor>` nối nhau bằng `*` và `/`", why: "`<Term>` luôn mở đầu bằng một `<Factor>` nên không rỗng." },
      { id: "c", text: "Đúng hai `<Factor>` nối nhau bằng `*` hoặc `/`", why: "`<Term2>` lặp được, nên có thể có một, hai hay nhiều hơn." },
      { id: "d", text: "Dãy các `<Factor>` nối nhau bằng `+` và `-`", why: "`+` và `-` thuộc luật của biểu thức, không thuộc số hạng." }
    ],
    answer: ["a"],
    explanation: "`<Term>` luôn có `<Factor>` đầu tiên; `<Term2>` lặp phần còn lại.",
    ref: "Bài 9 tr.15"
  }, {
    id: "ch9-q56", type: "single", level: 2, tags: ["bieu-thuc", "nhanh-rong"],
    stem: "Số hạng (`Term`) được viết bằng BNF như sau:\n```\nTerm  → Factor Term2\nTerm2 → * Factor Term2 | / Factor Term2 | ε\n```\nMỗi ký hiệu không kết thúc được cài đặt bằng một hàm: `compileTerm`, `compileTerm2`, `compileFactor`. Khi phân tích số hạng `a * b / c` (ngay sau đó là dấu `;`), hàm `compileTerm2` được gọi tất cả bao nhiêu lần, **tính cả lần chọn vế `ε`**?",
    lookup: ["ch09-term"],
    options: [
      { id: "a", text: "3", why: "Đúng: sau `a`, sau `b`, sau `c`." },
      { id: "b", text: "1", why: "`compileTerm2` tự gọi lại mỗi khi gặp `*` hoặc `/`." },
      { id: "c", text: "2", why: "Đó là số phép toán; còn thiếu lần gọi cuối chọn nhánh `ε`." },
      { id: "d", text: "4", why: "Chỉ có ba nhân tử, mỗi nhân tử ứng với một lần gọi." }
    ],
    answer: ["a"],
    explanation: "Một lần sau mỗi nhân tử `a`, `b`, `c`; lần cuối gặp `;` nên chọn nhánh `ε`.",
    ref: "Bài 9 tr.16"
  }, {
    id: "ch9-q57", type: "single", level: 2, tags: ["bieu-thuc", "chu-trinh"],
    stem: "Slide Bài 9 có hai cách viết `compileTerm`: đệ quy qua `compileTerm2` (trang 16) và vòng lặp `while` (trang 17). Xét bản `while` (đã sửa lỗi cú pháp C của slide):\n```c\nvoid compileTerm(void) {\n  compileFactor();\n  while (lookAhead->tokenType == SB_TIMES || lookAhead->tokenType == SB_SLASH) {\n    if (lookAhead->tokenType == SB_TIMES) { eat(SB_TIMES); compileFactor(); }\n    else { eat(SB_SLASH); compileFactor(); }\n  }\n}\n```\nKhi hàm này phân tích số hạng `a` trong biểu thức `a + b`, thân vòng lặp chạy bao nhiêu lần?",
    options: [
      { id: "a", text: "0", why: "Đúng: điều kiện sai ngay lần kiểm đầu tiên." },
      { id: "b", text: "1", why: "`+` không phải `*` hay `/`." },
      { id: "c", text: "2", why: "`b` không thuộc số hạng này." },
      { id: "d", text: "Lặp vô hạn", why: "Điều kiện sai nên vòng lặp kết thúc ngay." }
    ],
    answer: ["a"],
    explanation: "Sau `a`, từ tố xem trước là `+`, điều kiện sai ngay. Dấu `+` do hàm phân tích biểu thức xử lý.",
    ref: "Bài 9 tr.17"
  }, {
    id: "ch9-q58", type: "order", level: 2, tags: ["dieu-kien", "kpl"],
    stem: "Hàm `compileCondition` (trang 18) phân tích điều kiện theo các luật:\n```\n<Condition>  ::= <Expression> <Condition2>\n<Condition2> ::= SB_EQ  <Expression> | SB_NEQ <Expression>\n               | SB_LE  <Expression> | SB_LT  <Expression>\n               | SB_GE  <Expression> | SB_GT  <Expression>\n```\n`compileExpression` phân tích `<Expression>`; `SB_LT` là `<`. Phần `<Condition2>` được viết gộp ngay trong `compileCondition` bằng một `switch (lookAhead->tokenType)`.\n\nSắp xếp các bước của `compileCondition` khi phân tích `a < b`.",
    items: [
      { id: "s1", text: "Gọi `compileExpression()` cho `a`" },
      { id: "s2", text: "Chọn nhánh `case SB_LT`" },
      { id: "s3", text: "Gọi `eat(SB_LT)`" },
      { id: "s4", text: "Gọi `compileExpression()` cho `b`" }
    ],
    answerOrder: ["s1", "s2", "s3", "s4"],
    explanation: "Biểu thức, phép so sánh, biểu thức.",
    ref: "Bài 9 tr.18"
  }, {
    id: "ch9-q59", type: "multi", level: 2, partial: true, tags: ["dieu-kien", "kpl"],
    stem: "Hàm `compileCondition` (trang 18) phân tích điều kiện của lệnh `IF` theo các luật sau:\n```\n<IfSt>       ::= KW_IF <Condition> KW_THEN <Statement> <ElseSt>\n<Condition>  ::= <Expression> <Condition2>\n<Condition2> ::= SB_EQ  <Expression> | SB_NEQ <Expression>\n               | SB_LE  <Expression> | SB_LT  <Expression>\n               | SB_GE  <Expression> | SB_GT  <Expression>\n```\n`<Expression>` là biểu thức số học, không chứa phép so sánh; `a`, `b`, `c` là các biến.\n\nĐoạn nào đặt được giữa `IF` và `THEN`?",
    lookup: ["ch09-condition"],
    options: [
      { id: "a", text: "`a = b`", why: "Đúng: hai biểu thức và một phép so sánh." },
      { id: "b", text: "`a + 1 >= 2`", why: "Đúng: vế trái là biểu thức `a + 1`." },
      { id: "c", text: "`a`", why: "Thiếu phép so sánh: báo `ERR_INVALIDCOMPARATOR`." },
      { id: "d", text: "`a < b < c`", why: "Thừa một phép so sánh: sau `a < b` phải là `THEN`." }
    ],
    answer: ["a", "b"],
    explanation: "Cần đúng **một** phép so sánh. Với `a < b < c`, hàm trả về khi gặp `<` thứ hai và `eat(KW_THEN)` báo lỗi.",
    ref: "Bài 9 tr.18"
  }, {
    id: "ch9-q60", type: "single", level: 1, tags: ["khoi", "kpl"],
    stem: "Theo sơ đồ `block`, phần nào **bắt buộc** phải có trong mọi khối?",
    images: ["ch09-block"],
    options: [
      { id: "a", text: "`BEGIN … END`", why: "Đúng: mọi đường đi trên sơ đồ đều qua phần này." },
      { id: "b", text: "Khai báo hằng `CONST`", why: "Có đường đi vòng qua." },
      { id: "c", text: "Khai báo biến `VAR`", why: "Có đường đi vòng qua." },
      { id: "d", text: "Khai báo thủ tục hoặc hàm", why: "Có đường đi vòng qua." }
    ],
    answer: ["a"],
    explanation: "Mọi phần khai báo đều có đường đi vòng qua.",
    ref: "Bài 9 tr.19"
  }, {
    id: "ch9-q61", type: "order", level: 1, tags: ["khoi", "kpl"],
    stem: "Sắp xếp các phần của một khối KPL theo đúng thứ tự trên sơ đồ `block`.",
    answerImages: ["ch09-block"],
    items: [
      { id: "s1", text: "`CONST`" },
      { id: "s2", text: "`TYPE`" },
      { id: "s3", text: "`VAR`" },
      { id: "s4", text: "`PROCEDURE` / `FUNCTION`" },
      { id: "s5", text: "`BEGIN … END`" }
    ],
    answerOrder: ["s1", "s2", "s3", "s4", "s5"],
    explanation: "Các phần khai báo có thể vắng, nhưng không được đổi thứ tự.",
    ref: "Bài 9 tr.19"
  }, {
    id: "ch9-q62", type: "single", level: 2, tags: ["khoi", "kpl"],
    stem: "Dãy lệnh nào phân tích một khai báo biến dạng `x : INTEGER ;` (sau từ khóa `VAR`)?",
    options: [
      { id: "a", text: "`eat(TK_IDENT); eat(SB_COLON); compileType(); eat(SB_SEMICOLON);`", why: "Đúng: tên, `:`, kiểu, `;`." },
      { id: "b", text: "`eat(TK_IDENT); eat(SB_EQ); compileType(); eat(SB_SEMICOLON);`", why: "`=` dùng cho khai báo **kiểu**, không dùng cho khai báo biến." },
      { id: "c", text: "`eat(TK_IDENT); eat(SB_COLON); compileConstant(); eat(SB_SEMICOLON);`", why: "Sau `:` phải là kiểu, không phải hằng." },
      { id: "d", text: "`compileType(); eat(SB_COLON); eat(TK_IDENT); eat(SB_SEMICOLON);`", why: "Tên biến đứng trước kiểu." }
    ],
    answer: ["a"],
    explanation: "Dịch lần lượt từng ký hiệu: định danh, `:`, kiểu, `;`. Khai báo hằng và khai báo kiểu dùng `=` ở vị trí của `:`.",
    ref: "Bài 9 tr.19–20"
  }, {
    id: "ch9-q63", type: "single", level: 2, tags: ["de-quy-xuong", "stack"],
    stem: "Bộ phân tích đệ quy trên xuống không có stack tường minh như bộ phân tích dùng bảng LL(1). Cái gì đóng vai trò của stack đó?",
    options: [
      { id: "a", text: "Ngăn xếp lời gọi của các thủ tục", why: "Đúng: mỗi lời gọi chưa xong giữ phần còn lại của một vế phải." },
      { id: "b", text: "Biến `lookAhead`", why: "`lookAhead` chỉ giữ một từ tố xem trước." },
      { id: "c", text: "Hàm `scan()`", why: "`scan()` chỉ đọc từ tố kế tiếp." },
      { id: "d", text: "Bảng ký hiệu", why: "Bảng ký hiệu lưu thông tin về định danh." }
    ],
    answer: ["a"],
    explanation: "Khi thủ tục con trả về, chương trình chạy tiếp phần còn lại của vế phải, giống phần còn nằm dưới đỉnh stack. Ý này là suy luận khi so hai bài, slide không viết thành câu.",
    ref: "Bài 9 tr.3; Bài 7 tr.16"
  }, {
    id: "ch9-q64", type: "single", level: 2, tags: ["de-quy-xuong", "kpl"],
    stem: "Cho luật `<WhileSt> ::= KW_WHILE <Condition> KW_DO <Statement>`. Thân của `compileWhileSt` là gì?",
    options: [
      { id: "a", text: "`eat(KW_WHILE); compileCondition(); eat(KW_DO); compileStatement();`", why: "Đúng: bốn ký hiệu của vế phải thành bốn lệnh liên tiếp." },
      { id: "b", text: "`while (lookAhead->tokenType == KW_WHILE) { compileCondition(); compileStatement(); }`", why: "Nhầm lệnh `WHILE` của chương trình nguồn với chu trình trên sơ đồ." },
      { id: "c", text: "`eat(KW_WHILE); eat(TK_IDENT); eat(KW_DO); compileStatement();`", why: "Điều kiện là `<Condition>`, không chỉ là một định danh." },
      { id: "d", text: "`eat(KW_WHILE); compileCondition(); compileStatement();`", why: "Thiếu `eat(KW_DO)`." }
    ],
    answer: ["a"],
    explanation: "Phân tích lệnh `WHILE` là chuỗi tuần tự: hàm kiểm cú pháp chứ không thực hiện vòng lặp.",
    ref: "Bài 9 tr.6; bài thực hành Parser"
  }]
});
