# Đo độ phủ bài tập Bài 4 (21 câu trắc nghiệm + 2 tự luận)

Ngày: 16/12/2026. Đối tượng đo: danh sách câu ở mục 5 của [ch04.md](ch04.md). Việc tách đơn vị kiến thức và gán câu do AI thực hiện, **cần bạn soát lại** cùng lúc duyệt blueprint.

## 1. Phương pháp
Áp dụng đủ 5 thước đo của [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md): ma trận đặc tả đề (mục tiêu × mức), độ phủ đơn vị kiến thức (lõi ● / phụ ○), độ phủ lớp đầu vào của các kỹ năng quy trình, độ phủ hiểu sai (ngân hàng nhiễu), và bảng Anderson–Krathwohl (F sự kiện, C khái niệm, P quy trình × 6 quá trình nhận thức).

## 2. Đơn vị kiến thức (22 ý, tách từ 25 trang `unit4.pdf`)
Ý **lõi** đánh dấu ● (19 ý), ý **phụ** (bài tập thực hành mở rộng hoặc tài liệu tham chiếu chi tiết đã kiểm sâu ở Bài 8–9) đánh dấu ○ (3 ý).

| # | Ý | Tr. | Câu phủ |
|---|---|---|---|
| 1 ● | Siêu ngữ (metalanguage): ngôn ngữ dùng mô tả ngôn ngữ khác | 2 | q01 |
| 2 ● | BNF (Backus–Naur Form) và ứng dụng (ngôn ngữ lập trình, tập lệnh, giao thức truyền thông) | 2 | q01 |
| 3 ● | Quy ước BNF: vế trái là tên cấu trúc cú pháp (không kết thúc, `<>`); kết thúc bọc `''`/`""` | 3 | q02 |
| 4 ● | Dạng luật `N ::= s`: `N` là 1 không kết thúc, `s` gồm `≥ 0` ký hiệu (`ε`), các luật chung vế trái phân cách bằng `\|` | 4 | q02 |
| 5 ● | Đọc và xét xâu trên văn phạm BNF `<số thực>` (cả hành vi biên `3.`, `.5`, `1e2e3`, `05`, `1e-5`) | 5 | q06, q19 |
| 6 ● | EBNF và ký hiệu `[ ]` (tuỳ chọn), `{ }` (lặp `≥ 0`), không bắt buộc `''` cho kết thúc | 6 | q03, q07, q13, q14 |
| 7 ● | Chỉ số lặp `m`/`n` (cận dưới/trên) trong EBNF | 6 | q15 |
| 8 ● | Chuyển đổi tương đương BNF ↔ EBNF (`<Lệnh if>`, cùng sức mạnh biểu đạt phi ngữ cảnh) | 6–7 | q07, q13, q14, q19, q21, tl1 |
| 9 ● | Biến thể EBNF Python (`:`, `'...'`, `()`, `*`, `+`, `[]`) và xét cấu trúc hợp lệ (`if_stmt`, `try_stmt`, `with_stmt`) | 8 | q03, q08, q21 |
| 10 ● | Quy ước BNF KPL: tiền tố token `KW_`/`TK_`/`SB_`, không kết thúc `<...>`, tách từng dòng, lặp bằng đệ quy phải | 9–14 | q09, q20 |
| 11 ● | Cấu trúc `<Prog>` và thứ tự cố định trong `<Block>` (`CONST` → `TYPE` → `VAR` → `<SubDecls>` → `BEGIN...END`) | 9–10 | q10, q17, tl2 |
| 12 ● | Khai báo hàm/thủ tục, `<Params>` (`;`, `<BasicType>`, không `()` khi 0 tham số) vs `<Arguments>` (`,`, không `()` khi 0 đối số) | 10, 13 | q11, q17, q18, tl2 |
| 13 ● | Kiểu mảng `ARRAY (. num .) OF <Type>`, chỉ số `(. e .)`, lệnh rỗng `<Statement> ::= ε`, lệnh `CALL` | 11–14 | q11, q17, q18 |
| 14 ● | Vào/ra chuẩn KPL: hàm `READI`/`READC` (0 tham số) vs thủ tục `WRITEI`/`WRITEC` (1 tham số), `WRITELN` (0 tham số) | 15 | q04, q17, q18, tl2 |
| 15 ● | Trả giá trị hàm trong KPL: không có `return`, gán vào tên hàm ở vế trái (`sum := x + y;`) | 12, 16 | q11, q18, tl2 |
| 16 ○ | Bài tập viết 2 chương trình KPL nhập hai số nguyên và in tổng (trực tiếp / dùng hàm) | 16 | q18 (mở rộng `max2`), tl2 |
| 17 ● | Định nghĩa sơ đồ cú pháp: đồ thị định hướng, lối vào (Entry) và lối ra (Exit) xác định, tên duy nhất | 17–18 | q05 |
| 18 ● | Quy ước hình học của sơ đồ cú pháp (nút tròn/oval = kết thúc, nút chữ nhật = không kết thúc) | 18–25 | q05, q16, q20 |
| 19 ● | Đọc và chuyển đổi qua lại Sơ đồ cú pháp ↔ EBNF ↔ BNF (`identifier` tr.18 và sơ đồ mới: tuần tự, rẽ nhánh, tuỳ chọn, lặp `≥ 0`, lặp `≥ 1`) | 18–25 | q12, q16, q21, tl1 |
| 20 ● | Đối chiếu Sơ đồ cú pháp KPL ↔ BNF KPL (gom đệ quy phải thành vòng lặp; phát hiện lỗi vẽ tr.20, 23 và lỗi/nhập nhằng BNF tr.9, 14) | 9–14, 19–25 | q20 |
| 21 ○ | Chi tiết từng luật số học `<Expression>`/`<Term>`/`<Factor>`/`<Condition>` của KPL (bảng tham chiếu) | 13–14, 24–25 | — *(để trống có chủ đích: đã kiểm sâu `LL(1)`/`LL(2)` & cài đặt ở Bài 8 và Bài 9; K5 tóm tắt cách gom vòng lặp)* |
| 22 ○ | Chi tiết luật `<Constant>` / `<UnsignedConstant>` của KPL (bảng tham chiếu) | 11, 21–22 | — *(để trống có chủ đích: đã kiểm `LL(1)` trên sơ đồ `constant` ở Bài 8)* |

## 3. Độ phủ lớp đầu vào của các kỹ năng quy trình (17/17 lớp = 100%)

### 3.1 Chuyển đổi & đọc BNF ↔ EBNF (6/6 lớp)
| Lớp đầu vào | Câu phủ |
|---|---|
| Tuỳ chọn `[X]` (0 hoặc 1 lần) | q03, q07, q13, q14, q15, q19, q21, tl1 |
| Lặp `≥ 0` lần `{X}` / `(X)*` | q03, q08, q12, q13, q14, tl1 |
| Lặp `≥ 1` lần `(X)+` / `X {X}` | q03, q08, q21 |
| Lặp có dấu phân cách `X { sep X }` | q08 (`with_stmt`), q13, q14, q16, tl1 |
| Giới hạn số lần lặp bằng chỉ số `m`/`n` | q15 |
| Tổ hợp lồng nhau / nhánh loại trừ (`try_stmt`, `[ X { , X } ]`) | q08, q21, tl1 |

### 3.2 Đọc & chuyển đổi Sơ đồ cú pháp (5/5 lớp)
| Lớp đầu vào | Câu phủ |
|---|---|
| Chuỗi tuần tự & rẽ nhánh đơn giản | q05, q20, q21 |
| Đường đi tắt (tuỳ chọn `[X]`) | q16, q20 (`proccall` thiếu đường tắt), tl1 |
| Vòng lặp `≥ 0` lần quay về nút hội tụ (`identifier`) | q12 |
| Vòng lặp `≥ 1` lần / có dấu phân cách (`SelectStmt`, `CASE`, `paramlist`) | q16, q21, tl1 |
| Đối chiếu phát hiện lỗi vẽ sơ đồ so với BNF | q20 |

### 3.3 Đọc & viết cú pháp KPL theo BNF (6/6 lớp)
| Lớp đầu vào | Câu phủ |
|---|---|
| Cấu trúc `<Prog>` và thứ tự bắt buộc `<Block>` | q10, q17, tl2 |
| Phân biệt `KW_`/`TK_`/`SB_`/`<NT>` và cú pháp mảng `(. .)` | q09, q17 |
| Khai báo tham số (`;`, `<BasicType>`, không `()` khi rỗng) vs gọi đối số (`,`, không `()` khi rỗng) | q11, q17, q18, tl2 |
| Lệnh rỗng `<Statement> ::= ε` (`BEGIN END`, `;` cuối) | q11, q17 |
| Vào/ra chuẩn (`READI`/`READC` hàm vs `WRITEI`/`WRITEC`/`WRITELN` thủ tục) | q04, q17, q18, tl2 |
| Cơ chế trả giá trị hàm (không có `return`, gán tên hàm) | q11, q18, tl2 |

## 4. Độ phủ hiểu sai (Ngân hàng nhiễu: 26/26 lỗi = 100%)
| # | Hiểu sai phổ biến | Câu bắt |
|---|---|---|
| 1 | Nhầm siêu ngữ với ngôn ngữ lập trình bậc cao | q01 |
| 2 | Nhầm BNF là trình biên dịch / công cụ đoán nhận | q01 |
| 3 | Tưởng BNF mô tả ngữ nghĩa (kiểm tra kiểu) | q01 |
| 4 | Nghĩ vế trái BNF chứa nhiều ký hiệu (cảm ngữ cảnh) | q02 |
| 5 | Nghĩ mỗi không kết thúc chỉ có đúng 1 luật hoặc vế phải không được rỗng `ε` | q02 |
| 6 | Đoán xâu `<số thực>` tr.5 theo trực giác (`3.`, `1e2e3` vs `05`, `1e-5`, `.`) | q06, q19 |
| 7 | Nhầm `+` (`≥ 1`) với `*` (`≥ 0`) trong biến thể Python EBNF | q03, q08, q21 |
| 8 | Cho phép `try ... else` không có `except` ở Python tr.8 | q08 |
| 9 | Tưởng EBNF mạnh hơn BNF (mô tả được cảm ngữ cảnh) | q07 |
| 10 | Nhầm `{X}` (lặp `≥ 0`) với `[X]` (tuỳ chọn 0..1) hoặc đổi `{X}` sang BNF không cần đệ quy | q03, q07, q12, q14, q16, q19 |
| 11 | Quên nhánh `ε` khi chuyển `{X}`/`[X]` sang BNF thuần | q13, q21 |
| 12 | Quên phần tử bắt buộc đầu tiên trong lặp có dấu phân cách (`{ , X }` thay `X { , X }`) | q14, q16 |
| 13 | Vi phạm cận dưới/trên của chỉ số lặp `m`/`n` | q15 |
| 14 | Dùng đệ quy trái khi yêu cầu chuyển sang BNF đệ quy phải | q21 |
| 15 | Dùng `CALL` cho hàm `READI`/`READC` hoặc bỏ `CALL` trước thủ tục `WRITEI`/`WRITEC`/`WRITELN` | q04, q18, tl2 |
| 16 | Viết ngoặc rỗng `()` cho hàm/thủ tục 0 tham số (`READI()`, `WRITELN()`, `FUNCTION F()`) | q11, q17, q18, tl2 |
| 17 | Nhầm dấu `,` (đối số gọi) với `;` (khai báo tham số) hoặc gộp `VAR x, y: INTEGER;` | q11, q17, q18, tl2 |
| 18 | Đặt sai thứ tự khai báo trong `<Block>` (vd `VAR` trước `CONST`) | q10, q17, tl2 |
| 19 | Dùng lệnh `return` trong hàm KPL thay vì gán vào tên hàm | q11, q18, tl2 |
| 20 | Tưởng `BEGIN END` rỗng là sai cú pháp (quên luật 55 `<Statement> ::= ε`) | q11, q17 |
| 21 | Nhầm tiền tố `KW_`/`TK_`/`SB_` hoặc dùng `[ ]` thay vì `(. .)` cho mảng KPL | q09, q17 |
| 22 | Đảo quy ước hình tròn/oval (kết thúc) với hình chữ nhật (không kết thúc) | q05 |
| 23 | Tưởng sơ đồ cú pháp là đồ thị vô hướng | q05 |
| 24 | Quên nhánh bắt buộc đầu hoặc tách sai 2 vòng lặp trong sơ đồ `identifier` | q12 |
| 25 | Nối sai điểm quay lui vòng lặp (vòng về sai nút khiến lặp thiếu từ khoá hoặc cho 0 lần) | q16, q21 |
| 26 | Bỏ sót lỗi vẽ tr.20/tr.23 hoặc nghĩ phải giữ luật dư `09) <Block4> ::= <Block5>` mới cho phép không có hàm/thủ tục | q20 |

## 5. Tổng hợp chỉ số và bảng Anderson–Krathwohl

### 5.1 Các chỉ số
| Chỉ số | Kết quả | Ngưỡng đạt ([docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md)) |
|---|---|---|
| Phủ mục tiêu (6 MT) | **6/6 = 100%** | mọi mục tiêu ≥ 1 câu ✓ |
| Phủ đơn vị kiến thức **lõi** ● | **19/19 = 100%** | 100% ý lõi ✓ |
| Phủ toàn bộ đơn vị kiến thức | **20/22 = 91%** | 2 ý phụ bỏ trống có lý do rõ ✓ |
| Phủ lớp đầu vào kỹ năng quy trình | **17/17 = 100%** | mọi lớp ≥ 1 câu ✓ |
| Phủ hiểu sai (ngân hàng nhiễu) | **26/26 = 100%** | 100% ✓ |
| Câu quy trình ở mức Hiểu (làm 1 bước) | **3 câu** (q06, q08, q12) | ≥ 1 câu ✓ |
| Câu mức Phân tích / Đánh giá / Sáng tạo | **3 câu** (q19, q20, q21) + 2 tự luận | ≥ 1 câu ✓ |

### 5.2 Bảng Anderson–Krathwohl (21 câu trắc nghiệm)
| Loại tri thức | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo | Tổng |
|---|---|---|---|---|---|---|---|
| F Sự kiện | q01, q03, q04 | | | | | | 3 |
| C Khái niệm | q02, q05 | q07, q09, q10, q11 | | | | | 6 |
| P Quy trình | | q06, q08, q12 | q13–q18 | q19 | q20 | q21 | 12 |
| **Tổng** | **5** | **7** | **6** | **1** | **1** | **1** | **21** |

- Lý thuyết (F + C): **9/21 (43%)**; Quy trình / Thực hành (P): **12/21 (57%)** + **2 bài tự luận** (`tl1`: Vận dụng / Sáng tạo, `tl2`: Phân tích / Vận dụng).
- Lưu ý: q19 xếp ở ô Phân tích (cũng có câu con b mức Sáng tạo); q20 xếp ở ô Đánh giá (đối chiếu bắt lỗi slide và nhập nhằng KPL); q21 xếp ở ô Sáng tạo (thiết kế mới đồng bộ EBNF + sơ đồ + BNF).

## 6. Giới hạn của cách đo
- Cách tách 22 ý là do AI đề xuất; tỷ lệ % sẽ thay đổi nếu gộp hoặc chẻ nhỏ hơn các luật trong bảng BNF KPL (tr.9–14) — cần bạn soát lại danh sách ở mục 2.
- Phủ 100% ý lõi chỉ xác nhận không bỏ sót khái niệm/quy tắc trên slide, không thay thế việc kiểm chứng từng đáp án cụ thể bằng script `web/tools/check-ch04.js` và xem trực tiếp trên trình duyệt ở bước cài đặt.
