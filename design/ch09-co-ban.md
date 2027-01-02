# Blueprint bổ sung Bài 9 – Câu cơ bản (mức 1–2)

Trạng thái: **ĐÃ DUYỆT** (30/12/2026, bản 1). Đã viết vào `web/data/ch09.js` (q40–q64).
Bổ sung cho [ch09.md](ch09.md) và [ch09-nang-cao.md](ch09-nang-cao.md). Lý do: bạn thấy các bài ít câu Nhớ và Hiểu so với đề cuối kỳ.

Câu hỏi do Claude soạn từ `Slides/unit9.pdf` và code bài thực hành `2_Parser`; không phải câu chính thức của môn học.

## 1. Cách chia hai phần
- **Cơ bản:** câu của blueprint gốc, câu mức 1–2 của đề nâng cao, và các câu mới dưới đây.
- **Nâng cao:** 11 câu mức 3–4 của đề nâng cao, giữ nguyên nội dung, gắn `adv: true`.

| Phần cơ bản | Mức 1 | Mức 2 | Mức 3 | Mức 4 | Tổng | Nhớ + Hiểu |
|---|---|---|---|---|---|---|
| Hiện có | 5 | 9 | 13 | 7 | 34 | 41% |
| Thêm 25 câu | 16 | 23 | 13 | 7 | 59 | **66%** |

Mốc so sánh: đề cuối kỳ 20241 có 66% câu mức 1–2 (mức do dự án gán). Loại câu mới: 20 chọn 1, 2 điền bảng, 2 sắp xếp, 1 chọn nhiều.

## 2. Danh sách câu
Phương án đúng có dấu ✔. Web tự xáo thứ tự phương án. Phần `why` của từng phương án viết ở bước nội dung.

**q40 · mức 1 · chọn 1 · tr.4** — Theo slide, tại mỗi thời điểm bộ phân tích đệ quy trên xuống làm gì?

- ✔ Triển khai một đích, kiểm tra cú pháp hết một đoạn văn bản nguồn
- Triển khai song song mọi đích rồi chọn đích đúng
- Đọc toàn bộ văn bản nguồn rồi mới chọn đích
- Thu gọn một đoạn văn bản nguồn về ký hiệu không kết thúc từ dưới lên
- *Giải thích:* Mỗi đích ứng với một ký hiệu không kết thúc hoặc một sơ đồ.

**q41 · mức 1 · chọn 1 · tr.5** — Thủ tục triển khai một đích đối chiếu văn bản nguồn với cái gì?

- ✔ Một vế phải, hoặc một đường trên sơ đồ cú pháp
- Bảng ký hiệu
- Toàn bộ các vế phải cùng lúc
- Danh sách từ khóa của ngôn ngữ
- *Giải thích:* Đường đi được chọn nhờ từ tố xem trước.

**q42 · mức 1 · chọn 1 · tr.5** — Khi từ tố đang xét không phù hợp với vế phải hay nút tiếp theo, thủ tục làm gì?

- ✔ Thông báo một lỗi cú pháp tại điểm đang xét
- Quay lui và thử vế phải khác
- Bỏ qua từ tố đó mà không báo gì
- Chuyển việc kiểm tra cho bộ phân tích ngữ nghĩa
- *Giải thích:* Phương pháp này không quay lui.

**q43 · mức 1 · chọn 1 · tr.7** — Bộ phân tích luôn **đọc trước một từ tố** để làm gì?

- ✔ Chọn đúng đường đi khi có nhiều lựa chọn
- Giảm số lần đọc tệp nguồn
- Kiểm tra định danh đã khai báo chưa
- Biết trước độ dài của chương trình
- *Giải thích:* Ở điểm rẽ nhánh, từ tố xem trước quyết định vế phải.

**q44 · mức 1 · điền bảng · tr.8** — Mỗi hàm phân tích thành phần nào? Gõ `NT` = nhân tử, `SH` = số hạng, `BT` = biểu thức, `DK` = điều kiện.

- compileTerm → `SH`
- compileCondition → `DK`
- compileFactor → `NT`
- compileExpression → `BT`
- *Giải thích:* Biểu thức gồm các số hạng, số hạng gồm các nhân tử.

**q45 · mức 1 · chọn 1 · tr.10** — Hàm nào được gọi khi bộ phân tích cú pháp KPL khởi động?

- ✔ `compileProgram`
- `compileBlock`
- `compileStatement`
- `eat`
- *Giải thích:* Hàm này ứng với ký hiệu đầu của văn phạm.

**q46 · mức 1 · chọn 1 · tr.11** — Một vế trái có nhiều vế phải. Để viết được thủ tục rẽ nhánh bằng một từ tố xem trước, các vế phải trước hết phải thế nào?

- ✔ Thỏa điều kiện LL(1), có các tập FIRST không giao nhau
- Có cùng số ký hiệu
- Đều chứa ít nhất một ký hiệu không kết thúc
- Đều kết thúc bằng cùng một ký hiệu
- *Giải thích:* Nếu FIRST giao nhau thì một từ tố ứng với hai nhánh.

**q47 · mức 1 · chọn 1 · tr.18** — Mã lỗi `ERR_INVALIDCOMPARATOR` được báo trong hàm nào?

- ✔ `compileCondition`
- `compileFactor`
- `compileTerm`
- `compileBasicType`
- *Giải thích:* Ở nhánh `default`, khi sau biểu thức thứ nhất không có phép so sánh.

**q48 · mức 2 · chọn 1 · tr.9** — Đang phân tích đoạn `x ; y`, `lookAhead` là `;`. Sau khi gọi `eat(SB_SEMICOLON)`, `lookAhead` là gì?

- ✔ `y`
- `;`
- `x`
- `NULL`
- *Giải thích:* Khớp nên `eat` gọi `scan()`, chuyển sang từ tố kế tiếp.

**q49 · mức 2 · chọn 1 · tr.6, 10** — Luật `<Prog> ::= KW_PROGRAM Ident SB_SEMICOLON Block SB_PERIOD` được chuyển thành 5 lệnh trong `compileProgram`. Ở đây `Ident` là từ tố `TK_IDENT` do bộ phân tích từ vựng trả về. Lệnh nào **không** phải lời gọi `eat`?

- ✔ Lệnh thứ tư, ứng với `Block`
- Lệnh thứ nhất, ứng với `KW_PROGRAM`
- Lệnh thứ hai, ứng với `Ident`
- Lệnh thứ năm, ứng với `SB_PERIOD`
- *Giải thích:* `Block` là ký hiệu không kết thúc (còn phải phân tích tiếp bằng luật khác) nên thành lời gọi `compileBlock()`. `Ident` tuy viết giống `Block` nhưng là ký hiệu kết thúc: bộ phân tích từ vựng đã gom cả tên thành một từ tố `TK_IDENT`, nên chỉ cần đối chiếu bằng `eat(TK_IDENT)`.

**q50 · mức 2 · chọn 1 · tr.11** — Gọi `compileBasicType()` khi `lookAhead` là `KW_ARRAY`. Điều gì xảy ra?

- ✔ Báo lỗi `ERR_INVALIDBASICTYPE`
- Gọi `compileType()` để phân tích kiểu mảng
- Thoát hàm bình thường, không báo lỗi
- Báo thiếu từ tố `KW_INTEGER`
- *Giải thích:* Chỉ `KW_INTEGER` và `KW_CHAR` được chấp nhận; từ tố khác rơi vào `default`.

**q51 · mức 2 · chọn 1 · tr.12–13, 20** — Gọi `compileGroupSt()` để phân tích đoạn `BEGIN ; END`. Trong lúc đó, `compileStatement` được gọi bao nhiêu lần?

- ✔ 2
- 0
- 1
- 3
- *Giải thích:* Một lần trước `;` và một lần sau `;`. Cả hai lần đều là lệnh rỗng.

**q52 · mức 2 · chọn 1 · tr.13** — Trong thân `compileStatement` không có lời gọi `eat` nào. Vì sao?

- ✔ Vì hàm chỉ chọn nhánh, còn đọc từ tố là việc của thủ tục được gọi
- Vì lệnh không chứa ký hiệu kết thúc nào
- Vì các từ tố đã được `compileBlock` đọc hết từ trước
- Vì `switch` tự động đọc từ tố kế tiếp
- *Giải thích:* Mọi vế phải khác rỗng của `<Statement>` là một ký hiệu không kết thúc. Từ tố đầu của lệnh được `eat` trong thủ tục con, vd `eat(KW_WHILE)` trong `compileWhileSt`.

**q53 · mức 2 · chọn 1 · tr.3, 14** — Khi phân tích `( a )`, `compileFactor` gọi `compileExpression`; việc phân tích biểu thức dẫn tới gọi `compileTerm`, rồi `compileTerm` lại gọi `compileFactor`. Đây là ví dụ của điều gì?

- ✔ Thủ tục gọi **gián tiếp** đến chính nó
- Thủ tục gọi **trực tiếp** đến chính nó
- Lặp vô hạn do đệ quy trái
- Quay lui
- *Giải thích:* Không lặp vô hạn, vì `(` đã được đọc trước khi gọi `compileExpression`.

**q54 · mức 2 · điền bảng · tr.14–16** — Trong `compileFactor`, sau khi `eat(TK_IDENT)`, hàm làm gì tiếp với mỗi từ tố xem trước? Đề cho luật `<Term>`, `<Term2>`, `<Factor>`, `<Indexes>`, `<Arguments>` và quy ước: chỉ gọi thủ tục con khi `lookAhead` mở đầu được vế khác rỗng, không gọi để chọn `ε` (thiếu quy ước này thì ô `*` không xác định duy nhất). Gõ `CS` = gọi `compileIndexes`, `TS` = gọi `compileArguments`, `K` = không gọi gì.

- `(.` → `CS`
- `(` → `TS`
- `*` → `K`
- *Giải thích:* `*` rơi vào `default: break`; định danh đứng một mình là hợp lệ.

**q55 · mức 1 · chọn 1 · tr.15** — Các luật `<Term> ::= <Factor> <Term2>`, `<Term2> ::= * <Factor> <Term2> | / <Factor> <Term2> | ε` sinh ra gì?

- ✔ Dãy không rỗng các `<Factor>` nối nhau bằng `*` và `/`
- Dãy có thể rỗng các `<Factor>` nối nhau bằng `*` và `/`
- Đúng hai `<Factor>` nối nhau bằng `*` hoặc `/`
- Dãy các `<Factor>` nối nhau bằng `+` và `-`
- *Giải thích:* `<Term>` luôn có `<Factor>` đầu tiên; `<Term2>` lặp phần còn lại.

**q56 · mức 2 · chọn 1 · tr.16** — Phân tích số hạng `a * b / c` (sau đó là `;`) bằng bản BNF của `compileTerm`. `compileTerm2` được gọi bao nhiêu lần?

- ✔ 3
- 1
- 2
- 4
- *Giải thích:* Một lần sau mỗi nhân tử `a`, `b`, `c`; lần cuối gặp `;` nên chọn nhánh `ε`.

**q57 · mức 2 · chọn 1 · tr.17** — Bản `compileTerm` dùng `while (gặp * hoặc /)` phân tích số hạng `a` trong biểu thức `a + b`. Thân vòng lặp chạy bao nhiêu lần?

- ✔ 0
- 1
- 2
- Lặp vô hạn
- *Giải thích:* Sau `a`, từ tố xem trước là `+`, điều kiện sai ngay. Dấu `+` do hàm phân tích biểu thức xử lý.

**q58 · mức 2 · sắp xếp · tr.18** — Sắp xếp các bước của `compileCondition` khi phân tích `a < b`.

- Thứ tự đúng: Gọi `compileExpression()` cho `a` → Chọn nhánh `case SB_LT` → Gọi `eat(SB_LT)` → Gọi `compileExpression()` cho `b`
- *Giải thích:* Biểu thức, phép so sánh, biểu thức.

**q59 · mức 2 · chọn nhiều · tr.18** — Đoạn nào đặt được giữa `IF` và `THEN` theo `compileCondition`?

- ✔ `a = b`
- ✔ `a + 1 >= 2`
- `a`
- `a < b < c`
- *Giải thích:* Cần đúng **một** phép so sánh. Với `a < b < c`, hàm trả về khi gặp `<` thứ hai và `eat(KW_THEN)` báo lỗi.

**q60 · mức 1 · chọn 1 · tr.19** — Theo sơ đồ `block`, phần nào **bắt buộc** phải có trong mọi khối?

- ✔ `BEGIN … END`
- Khai báo hằng `CONST`
- Khai báo biến `VAR`
- Khai báo thủ tục hoặc hàm
- *Giải thích:* Mọi phần khai báo đều có đường đi vòng qua.

**q61 · mức 1 · sắp xếp · tr.19** — Sắp xếp các phần của một khối KPL theo đúng thứ tự trên sơ đồ `block`.

- Thứ tự đúng: `CONST` → `TYPE` → `VAR` → `PROCEDURE` / `FUNCTION` → `BEGIN … END`
- *Giải thích:* Các phần khai báo có thể vắng, nhưng không được đổi thứ tự.

**q62 · mức 2 · chọn 1 · tr.19–20** — Dãy lệnh nào phân tích một khai báo biến dạng `x : INTEGER ;` (sau từ khóa `VAR`)?

- ✔ `eat(TK_IDENT); eat(SB_COLON); compileType(); eat(SB_SEMICOLON);`
- `eat(TK_IDENT); eat(SB_EQ); compileType(); eat(SB_SEMICOLON);`
- `eat(TK_IDENT); eat(SB_COLON); compileConstant(); eat(SB_SEMICOLON);`
- `compileType(); eat(SB_COLON); eat(TK_IDENT); eat(SB_SEMICOLON);`
- *Giải thích:* Phương án 2 là khai báo kiểu; phương án 3 lẫn với khai báo hằng; phương án 4 đảo thứ tự tên và kiểu.

**q63 · mức 2 · chọn 1 · tr.3; Bài 7 tr.16** — Bộ phân tích đệ quy trên xuống không có stack tường minh như bộ phân tích dùng bảng LL(1). Cái gì đóng vai trò của stack đó?

- ✔ Ngăn xếp lời gọi của các thủ tục
- Biến `lookAhead`
- Hàm `scan()`
- Bảng ký hiệu
- *Giải thích:* Khi thủ tục con trả về, chương trình chạy tiếp phần còn lại của vế phải, giống phần còn nằm dưới đỉnh stack. Ý này là suy luận khi so hai bài, slide không viết thành câu.

**q64 · mức 2 · chọn 1 · tr.6; 2_Parser** — Cho luật `<WhileSt> ::= KW_WHILE <Condition> KW_DO <Statement>`. Thân của `compileWhileSt` là gì?

- ✔ `eat(KW_WHILE); compileCondition(); eat(KW_DO); compileStatement();`
- `while (lookAhead->tokenType == KW_WHILE) { compileCondition(); compileStatement(); }`
- `eat(KW_WHILE); eat(TK_IDENT); eat(KW_DO); compileStatement();`
- `eat(KW_WHILE); compileCondition(); compileStatement();`
- *Giải thích:* Phân tích lệnh `WHILE` là chuỗi tuần tự: hàm kiểm cú pháp chứ không thực hiện vòng lặp.

## 3. Rà trùng
Đã so đề và phương án của từng câu với **939 câu** đang có trên web (13 bài và 5 bộ đề) và với các câu mới khác, theo độ giống về từ ngữ, rồi đọc tay các cặp giống nhất. Không có cặp nào hỏi cùng một ý với cùng dữ kiện. Các câu gần nhau nhất:

| Câu mới | Câu cũ gần nhất | Khác ở chỗ |
|---|---|---|
| q48 | q04, q07 | Câu cũ hỏi code của `eat`; câu mới hỏi `lookAhead` sau khi gọi |
| q56 | q21, q32 | Câu cũ sắp thứ tự sự kiện, đếm khung stack; câu mới đếm số lần gọi `compileTerm2` |
| q57 | q14, q26 | Câu cũ so sánh hai bản hoặc tìm lỗi code; câu mới xét vòng lặp không chạy lần nào |
| q59 | q22 | q22 đoán mã lỗi; câu mới nhận ra điều kiện hợp lệ |
| q63 | q01 | q01 chỉ có một phương án sai nhắc tới stack tự cấp phát |

Giới hạn: so từ ngữ không bắt được hai câu cùng ý nhưng diễn đạt khác hẳn; phần đó dựa vào đọc tay.

## 4. Kiểm đáp án
`node web/tools/check-co-ban.js`: 42 kiểm tra đúng, 0 sai (chung cho Bài 3, 7, 8, 9). Script tính lại các câu có tính toán; câu định nghĩa thì đối chiếu với ảnh slide.

## 5. Kết quả rà soát (`assessment-validity-checker`)
| Mức | Câu | Vấn đề | Xử lý |
|---|---|---|---|
| Nặng | q51 | Đề không rõ có tính lần gọi cho chính nhóm lệnh hay không (2 hay 3) | Đã ghi rõ bắt đầu từ `compileGroupSt()` |
| Vừa | q52 | Phương án đúng dài hơn hẳn | Đã rút gọn |
| Nhẹ | q53 | Đề bỏ qua các hàm trung gian giữa `compileExpression` và `compileTerm` | Đã sửa lời văn |

Không còn lỗi nặng. Không dùng `coverage-audit` vì không có nguồn ngoài mới.

## 6. Quyết định đã chốt (30/12/2026)
1. Bạn duyệt cả 25 câu, không bỏ câu nào.
2. Phần cơ bản hướng tới khoảng 66% câu mức 1–2, là ngoại lệ của quy tắc "đừng thêm câu nhớ/hiểu chỉ để đủ số" ở `docs/06`.
3. Khi viết nội dung, lời giải của vài câu được viết lại để không gọi phương án theo số thứ tự, vì web xáo phương án. Đề và đáp án giữ nguyên.
