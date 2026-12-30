# Blueprint bổ sung Bài 4 – Câu cơ bản (mức 1–2)

Trạng thái: **ĐÃ DUYỆT** (30/12/2026, bản 1). Đã viết vào `web/data/ch04.js` (q35–q43).
Bổ sung cho [ch04.md](ch04.md) và [ch04-nang-cao.md](ch04-nang-cao.md). Làm tiếp đợt Bài 3 và Bài 7–13 theo yêu cầu của bạn, để phần cơ bản có tỉ lệ Nhớ và Hiểu gần đề cuối kỳ.

Câu hỏi do Claude soạn từ `Slides/unit4.pdf`; không phải câu chính thức của môn học.

## 1. Cách chia hai phần
- **Cơ bản:** câu của blueprint gốc và các câu mới dưới đây.
- **Nâng cao:** 15 câu mức 3–4 của đề nâng cao, giữ nguyên nội dung, gắn `adv: true`.

| Phần cơ bản | Mức 1 | Mức 2 | Mức 3 | Mức 4 | Tổng | Nhớ + Hiểu |
|---|---|---|---|---|---|---|
| Hiện có | 5 | 7 | 8 | 3 | 23 | 52% |
| Thêm 9 câu | 8 | 13 | 8 | 3 | 32 | **66%** |

Mốc so sánh: đề cuối kỳ 20241 có 66% câu mức 1–2 (mức do dự án gán). Loại câu mới: 5 chọn 1, 1 sắp xếp, 2 điền bảng, 1 chọn nhiều.

## 2. Danh sách câu
Phương án đúng có dấu ✔; chữ nghiêng là lời giải thích của phương án đó. Web tự xáo thứ tự phương án.

**q35 · mức 1 · chọn 1 · tr.11** — Theo văn phạm KPL, `<BasicType>` gồm những kiểu nào?

- ✔ `INTEGER` và `CHAR` — *Đúng: luật 35 và 36.*
- `INTEGER`, `CHAR` và `ARRAY` — *Kiểu mảng thuộc `<Type>`, không thuộc `<BasicType>`.*
- `INTEGER` và `REAL` — *KPL không có kiểu số thực.*
- `INTEGER`, `CHAR` và tên kiểu tự đặt — *Tên kiểu (`TK_IDENT`) thuộc `<Type>`.*
- Giải thích chung: `<BasicType>` dùng cho tham số và kiểu trả về của hàm.

**q36 · mức 1 · chọn 1 · tr.12** — Lệnh `WHILE` của KPL có dạng nào?

- ✔ `WHILE <Condition> DO <Statement>` — *Đúng: luật 63.*
- `WHILE <Condition> THEN <Statement>` — *`THEN` thuộc lệnh `IF`.*
- `WHILE ( <Condition> ) <Statement>` — *Đây là dạng của ngôn ngữ C.*
- `DO <Statement> WHILE <Condition>` — *KPL không có lệnh lặp kiểm tra điều kiện ở cuối.*
- Giải thích chung: Muốn lặp nhiều lệnh thì đặt chúng trong `BEGIN … END`.

**q37 · mức 1 · sắp xếp · tr.12** — Sắp xếp các phần của lệnh `FOR` trong KPL theo đúng thứ tự.

- Thứ tự đúng: `KW_FOR TK_IDENT` → `SB_ASSIGN <Expression>` → `KW_TO <Expression>` → `KW_DO <Statement>`
- Giải thích chung: Luật 64, ví dụ `FOR i := 1 TO 10 DO s := s + i`.

**q38 · mức 2 · điền bảng · tr.9–13** — Ký hiệu nào của văn phạm KPL có một luật với vế phải là `ε`? Gõ `CO` hoặc `KHONG`.

- <Params> → **CO**
- <ElseSt> → **CO**
- <Statement> → **CO**
- <Condition> → **KHONG**
- <VarDecl> → **KHONG**
- Giải thích chung: Có luật `ε` nghĩa là phần đó được để trống: chương trình con không tham số, `IF` không có `ELSE`, lệnh rỗng.

**q39 · mức 2 · chọn 1 · tr.15** — Dòng nào in ký tự `K` ra màn hình đúng theo KPL?

- ✔ `CALL WRITEC('K')` — *Đúng: `WRITEC` là thủ tục, có một tham số ký tự.*
- `WRITEC('K')` — *Thiếu `CALL`; KPL gọi thủ tục phải có từ khóa này.*
- `CALL WRITEI('K')` — *`WRITEI` in số nguyên.*
- `c := WRITEC('K')` — *`WRITEC` là thủ tục nên không trả giá trị.*
- Giải thích chung: Đọc vào dùng **hàm**, in ra dùng **thủ tục** gọi bằng `CALL`.

**q40 · mức 2 · chọn nhiều · tr.6** — Cho luật EBNF `<A> ::= x [ y ] { z }`, với `x`, `y`, `z` là ký hiệu kết thúc. Những xâu nào được sinh ra?

- ✔ `x` — *Bỏ cả hai phần `[ ]` và `{ }`.*
- ✔ `xzz` — *Bỏ `y`, lặp `z` hai lần.*
- ✔ `xyz` — *Có `y`, lặp `z` một lần.*
- `xyyz` — *`[ y ]` cho nhiều nhất một `y`.*
- `yz` — *Thiếu `x`, phần bắt buộc.*
- Giải thích chung: `[ ]` là có hoặc không; `{ }` là lặp số lần tùy ý, kể cả 0.

**q41 · mức 2 · chọn 1 · tr.4** — Hai luật BNF `<Dau> ::= '+'` và `<Dau> ::= '-'` được viết gộp thành luật nào?

- ✔ `<Dau> ::= '+' | '-'` — *Đúng: các luật chung vế trái phân cách bằng `|`.*
- `<Dau> ::= '+' '-'` — *Luật này sinh hai dấu đứng liền nhau.*
- `<Dau> ::= [ '+' ] [ '-' ]` — *Luật này sinh thêm xâu rỗng và `+-`.*
- `<Dau> ::= { '+' | '-' }` — *Luật này cho lặp dấu nhiều lần hoặc không có dấu.*
- Giải thích chung: Dấu `|` nghĩa là **chọn một** trong các vế phải.

**q42 · mức 2 · điền bảng · tr.6, 17** — Mỗi hình dạng trong sơ đồ cú pháp ứng với ký hiệu EBNF nào? Gõ `VUONG` = `[ X ]`, `NHON` = `{ X }`, `GACH` = `X | Y`.

- Có một đường đi thẳng, bỏ qua nút X; qua X nhiều nhất một lần → **VUONG**
- Qua X xong có cung quay lại trước X; cũng có thể không qua X lần nào → **NHON**
- Đường đi tách thành hai nhánh, một nhánh qua X, một nhánh qua Y → **GACH**
- Giải thích chung: Slide không ghi bảng này; đây là suy luận từ nghĩa của ký hiệu EBNF (tr.6) và cách đọc sơ đồ (tr.17–18).

**q43 · mức 2 · chọn 1 · tr.10** — Dòng đầu thủ tục nào đúng cú pháp KPL?

- ✔ `PROCEDURE P(VAR X : INTEGER; Y : CHAR);` — *Đúng: hai tham số cách nhau bởi `;`, tham số đầu là tham biến.*
- `PROCEDURE P(X : INTEGER, Y : CHAR);` — *Tham số hình thức cách nhau bởi `;`; dấu `,` dùng khi gọi.*
- `PROCEDURE P(X, Y : INTEGER);` — *Mỗi tham số phải có kiểu riêng.*
- `PROCEDURE P(X : INTEGER; Y : CHAR) : INTEGER;` — *Chỉ hàm mới có kiểu trả về.*
- Giải thích chung: Luật 24, 25, 27, 29, 30.

## 3. Rà trùng
Đã so đề và phương án của từng câu với **1110 câu** đang có trên web (13 bài và 5 bộ đề) và với các câu mới khác, theo độ giống về từ ngữ, rồi đọc tay các cặp giống nhất. Độ giống cao nhất của đợt này là 0,35. Không có cặp nào hỏi cùng một ý với cùng dữ kiện. Các câu gần nhau nhất:

| Câu mới | Câu cũ gần nhất | Khác ở chỗ |
|---|---|---|
| q37 | ch9-q61 | Câu kia sắp các phần của một khối; câu mới là lệnh `FOR` |
| q36 | ch9-q64 | Câu kia hỏi mã của `compileWhileSt`; câu mới hỏi dạng của lệnh |
| q39 | q04 | q04 hỏi hàm hay thủ tục, số tham số; câu mới chọn dòng viết đúng |
| q42 | q12, q16 | Câu cũ đọc cả sơ đồ; câu mới ghép từng hình dạng với ký hiệu |
| q43 | tl2, gk20261-q02 | tl2 sửa cả chương trình; câu mới chỉ hỏi dòng đầu thủ tục |

Giới hạn: so từ ngữ không bắt được hai câu cùng ý nhưng diễn đạt khác hẳn; phần đó dựa vào đọc tay.

## 4. Kiểm đáp án
`node web/tools/check-co-ban.js`: 96 kiểm tra đúng, 0 sai, trong đó 23 kiểm tra mới cho Bài 2, 4, 5, 6. Script tính lại các câu có tính toán; câu định nghĩa thì đối chiếu với slide.

## 5. Kết quả rà soát (`assessment-validity-checker`)
| Mức | Câu | Vấn đề | Xử lý |
|---|---|---|---|
| Nhẹ | q39 | Ký tự `A` trùng chữ cái đánh số phương án | Đã đổi thành `K` |
| Nhẹ | q42 | Slide không có bảng đối chiếu sơ đồ với EBNF | Lời giải ghi rõ là suy luận |

Không có lỗi nặng. Không dùng `coverage-audit` vì không có nguồn ngoài mới.

## 6. Quyết định đã chốt (30/12/2026)
1. Bạn duyệt cả 9 câu, không bỏ câu nào.
2. Phần cơ bản hướng tới khoảng 66% câu mức 1–2, là ngoại lệ của quy tắc "đừng thêm câu nhớ/hiểu chỉ để đủ số" ở `docs/06`.
