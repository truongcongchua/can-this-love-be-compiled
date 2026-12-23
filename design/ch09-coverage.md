# Đo độ phủ bài tập Bài 9 (so với blueprint 30 câu + 4 tự luận)

Ngày: 16/12/2026. Đối tượng đo: danh sách câu ở mục 5 của [ch09.md](ch09.md). Phương pháp theo [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 3 (đo ngay khi soạn blueprint, tương tự Bài 7 và Bài 8). Việc tách ý và gán câu do AI thực hiện, **cần bạn soát lại** cùng blueprint.

## 1. Đơn vị kiến thức (20 ý, tách từ 20 trang + `2_Parser`)
Ý **lõi** ●, ý **phụ** ○.

| # | Ý | Tr. | Câu phủ |
|---|---|---|---|
| 1 ● | Đặc điểm & phạm vi: dùng cho văn phạm `LL(1)`, mở rộng được cho `LL(k)` nhưng tính toán phức tạp | 2 | q01 |
| 2 ● | Áp dụng cho văn phạm không `LL(1)` (đặc biệt đệ quy trái) có thể dẫn đến lặp vô hạn | 2 | q01, q06 |
| 3 ● | Cấu trúc bộ phân tích: tập thủ tục ứng với từng ký hiệu không kết thúc / sơ đồ; gọi lẫn nhau hoặc đệ quy trực tiếp/gián tiếp; call stack thay stack tường minh | 3–4, 9 | q01, q06, q21 |
| 4 ○ | Mô tả chức năng: mỗi thủ tục hướng tới một đích, tại mỗi thời điểm có một đích kiểm tra hết một đoạn nguồn | 4 | q01, q02, q21 |
| 5 ● | Nguyên lý triển khai một đích: đối chiếu nút tròn (kết thúc) và nút chữ nhật (không kết thúc `A`, kèm trường hợp `A ⇒* ε` dùng `FOLLOW(A)` — đính chính tr.5) | 5 | q09, q21, q25 |
| 6 ● | 6 quy tắc chuyển tập luật / sơ đồ sang thủ tục C: thủ tục, tuần tự, rẽ nhánh (`if`/`switch`), chu trình (`while`/`do–while`), nút tròn (`eat`), nút chữ nhật (gọi thủ tục) | 6 | q03, q17, q20 |
| 7 ● | Bất biến `lookAhead`: luôn đọc trước 1 từ tố để chọn nhánh; khi thoát thủ tục luôn có 1 từ tố đọc dôi ra | 7 | q02, q09, q24, q25, tl3 |
| 8 ● | Khung bộ phân tích KPL: `scan()`, `eat(TokenType)` (đối chiếu `lookAhead`, gọi `scan()`, sai thì `missingToken`) và phân biệt `missingToken` với `error(ErrorCode, ...)` | 8–9 | q04, q07, q08, q22, tl3 |
| 9 ● | Mẫu tuần tự thuần túy: `compileProgram` (`<Prog>`), hàm khởi đầu của parser | 10 | q08, q10 |
| 10 ● | Mẫu rẽ nhánh không có `ε`: `compileBasicType` (`KW_INTEGER \| KW_CHAR`) dùng `switch`, `FIRST` rời nhau, `default: error(...)` | 11 | q10, q17, q25 |
| 11 ● | Mẫu rẽ nhánh có `ε` bằng tập `FOLLOW`: bảng chọn sản xuất `Statement` và `compileStatement` (6 `case` `FIRST` + 3 `case` `FOLLOW` chỉ `break;`, `default: error`) | 12–13 | q05, q09, q11, q15, q18, q28, tl1 |
| 12 ● | Lỗi cài đặt nhánh `ε`: quên `break;` (fall-through xuống `default`) và tiêu thụ nhầm token thuộc `FOLLOW` (`eat`/`scan` trong nhánh `ε`) | 13, 16 | q05, q11, q24, q29 |
| 13 ● | Nhân tử trái trong code cho cấu trúc `LL(2)` (`switch`/`if` lồng sau `eat(TK_IDENT)`): `compileFactor` và `compileAssignSt`, vai trò `default: break;` cho định danh đơn | 14 | q13, q16, q19, q29, q30, tl2 |
| 14 ● | Phân tích `<Term>` / `<Term2>` theo BNF: đệ quy phải ở `compileTerm2` + 17 `case` `FOLLOW(Term2)` (và quan hệ `FOLLOW(Expression3)` ⊂ `FOLLOW(Term2)` ⊂ `FOLLOW(Arguments)`) | 15–16 | q11, q12, q14, q21, q26 |
| 15 ● | Phân tích `<Term>` theo chu trình sơ đồ bằng `while`: chuyển đệ quy sang lặp, bắt lỗi cú pháp C slide tr.17 và so sánh vị trí báo lỗi với bản BNF | 15, 17 | q14, q23, q26, tl2 |
| 16 ● | Mẫu tuần tự kết hợp rẽ nhánh: `compileCondition` (`expression` → `switch` 6 toán tử so sánh → `expression`, `ERR_INVALIDCOMPARATOR`) | 18 | q10, q22, tl3 |
| 17 ● | Sơ đồ cú pháp phức hợp `block`: chuỗi phần tùy chọn nối tiếp + chu trình lặp `≥ 1` vs `≥ 0` + thân `BEGIN...END` bắt buộc (kèm đính chính lỗi gõ nhãn `funcdol` tr.19) | 19 | q20, q27, tl4 |
| 18 ● | Cài đặt `compileBlock` theo sơ đồ vs BNF và bắt bộ 3 lỗi trên slide tr.20 (cú pháp C; `else if`/`else` cho phần nối tiếp; lặp `≥ 0` thay vì `≥ 1` cho `CONST`/`TYPE`/`VAR`) | 20 | q20, q27, tl4 |
| 19 ● | Tương tác nhánh rỗng `KW_ELSE ∈ FOLLOW(Statement)` với `compileIfSt` (quy tắc tham lam "else thuộc if gần nhất") | 13 | q28 |
| 20 ● | Tổng hợp trọn chuỗi: văn phạm thô (đệ quy trái + tiền tố chung) → biến đổi `LL(1)` → `FIRST`/`FOLLOW` → viết bộ thủ tục C và chẩn đoán lỗi trên đầu vào | 2–18 | q30, tl2, tl3 |

## 2. Kết quả đo

### 2.1 Các chỉ số
| Chỉ số | Kết quả | Nhận xét |
|---|---|---|
| Phủ mục tiêu (7 MT) | **7/7** | MT1 có 2 câu riêng (lý thuyết mỏng); trọng tâm dồn vào MT2, MT4, MT6, MT7 |
| Phủ đơn vị kiến thức lõi | **19/19 = 100%** | Không bỏ sót ý lõi nào trong 20 trang slide và `2_Parser` |
| Phủ toàn bộ ý | **20/20 = 100%** | Ý phụ 4 được lồng ghép tự nhiên trong q01, q02, q21 |
| Phủ hiểu sai (25 lỗi trong ngân hàng nhiễu) | **25/25 = 100%** | Bảng 2.3 |
| Lý thuyết / cài đặt & gỡ lỗi code | **10 / 20** (33% / 67%) | + 4 bài tự luận đều thuộc viết/lần vết/gỡ lỗi code |
| Câu quy trình mức Hiểu (1 bước) | **4** (q07, q08, q11, q12) | Có bước đệm 1 bước trên code slide trước mức 3 |
| Câu Phân tích / Đánh giá / Sáng tạo | q26, q27, q28 / q29 / q30, tl1, tl2, tl4 | Đủ cả 3 mức nhận thức cao |

### 2.2 Độ phủ lớp tình huống của từng kỹ năng / mẫu cài đặt
| Kỹ năng / Mẫu | Lớp tình huống | Câu |
|---|---|---|
| Cơ chế `lookAhead` & báo lỗi | Khớp bình thường · `missingToken` trong `eat` · `error` ở `default` của `switch` · gọi thừa `scan()` đầu hàm · thoát qua nhánh `ε` giữ nguyên token dôi ra | q07, q21 · q08, q22, q30, tl3 · q22, q25, tl3 · q25 · q02, q09, q24, tl3 |
| Tuần tự & rẽ nhánh không `ε` | 1 vế phải tuần tự · rẽ nhánh 2 vế phải đơn giản · tuần tự + rẽ nhánh nhiều toán tử · văn phạm mới nhiều tầng | q08, q10 · q10 · q10, q22 · q17, tl1 |
| Nhánh `ε` & `FOLLOW` | `FOLLOW` trong KPL (`Statement`, `Term2`, `Expression3`, `Params`/`Params2`) · `FOLLOW` văn phạm mới (bẫy token đứng xa không thuộc `FOLLOW`) · 2 ký hiệu rỗng nối tiếp `A B` · quên `break;` (fall-through) · `eat()` mất token `FOLLOW` · `KW_ELSE` trong `IfSt` lồng nhau | q11, q12, q15 · q18, q30, tl1, tl2 · q24 · q11, q29 · q05, q29, tl4 · q28 |
| Nhân tử trái `LL(2)` trong code | 2 nhánh chung `TK_IDENT` (`AssignSt`) · 3 nhánh chung `TK_IDENT` (`Factor`, `Primary`) · nhánh đơn `default: break;` không báo lỗi · sai thứ tự kiểm tra trước `eat` | q16, q30, tl2 · q13, q16, q19, q29 · q16, q19 · q13, q19 |
| Chu trình lặp & cấu trúc phức hợp | BNF đệ quy phải vs `while` (lặp `≥ 0` sau 1 phần tử đầu) · lặp `≥ 1` qua dấu phân cách (`,`, `.`) · lặp `≥ 1` vs lặp `≥ 0` sau từ khoá (`CONST` vs `FUNCTION`) · chuỗi phần tùy chọn nối tiếp (`if` độc lập vs lỗi `else if`) · dịch chuyển vị trí báo lỗi khi bỏ kiểm `FOLLOW` | q14, q23, q26, tl2 · q20, tl4 · q27, tl4 · q27, tl4 · q14, q26 |
| Lần vết & gỡ lỗi code | Thứ tự lời gọi hàm & `eat` · phát hiện lỗi cú pháp C trên slide (tr.17, tr.20) · phát hiện lỗi logic (quên đệ quy đuôi, `else if`, `eat` nhầm `FOLLOW`, quên `break`) · viết trọn bộ hàm từ văn phạm thô | q21, q24, tl3 · q26, q27 · q25, q27, q29, tl4 · q30, tl1, tl2 |

### 2.3 Độ phủ hiểu sai (25 lỗi, gom theo chủ đề của mục 7 blueprint)
| Lỗi | Câu bắt | Lỗi | Câu bắt |
|---|---|---|---|
| Đệ quy xuống chạy được mọi văn phạm đệ quy trái | q01, q06 | Quên `break;` cuối cụm `case` `FOLLOW` | q11, q18, q29 |
| Bắt buộc tự cấp phát stack & bảng `M` tường minh | q01 | Gọi `eat()` / `scan()` trong nhánh `FOLLOW` | q05, q18, q24, q29 |
| Nhầm nguyên nhân lặp vô hạn của `E → E + T` | q06 | Nhầm tập `FOLLOW` giữa các ký hiệu gần nhau / đoán bừa token | q12, q15, q18, q24, q30 |
| Gọi `scan()` đầu mỗi hàm `compileA()` (hiểu nhầm tr.5) | q02, q04, q25 | Tưởng nhánh `FOLLOW` để bỏ qua lỗi / chống lặp vô hạn | q05, q11 |
| Nghĩ thoát `compileA()` không đọc dôi / gán `NULL` | q02, q24 | Quên `KW_ELSE ∈ FOLLOW(Statement)` | q28 |
| `eat()` gọi `scan()` trước khi so / gọi đệ quy `eat()` | q04, q07 | Viết nhiều `case TK_IDENT:` trùng nhau | q19 |
| Nghĩ mọi `A` đều đòi `lookAhead ∈ FIRST(A)\{ε}` (tr.5) | q09 | Kiểm tra token thứ 2 trước `eat(TK_IDENT)` | q13, q19 |
| Nhầm `missingToken` với `error(ERR_INVALID...)` | q08, q22, q30, tl3 | Đặt `default: error(...)` trong `switch` lồng làm hỏng định danh đơn | q16, q19 |
| Đảo nút tròn (`eat`) với nút chữ nhật (gọi thủ tục) | q03, q17 | Nhầm `SB_ASSIGN` (`:=`) với `SB_EQ` (`=`) | q16 |
| Dùng `if` thay `while` cho chu trình | q03, q23 | Quên gọi đệ quy đuôi trong nhánh lặp BNF | q15, q18, q29 |
| Tưởng vế phải đơn tuần tự cũng cần `switch`/`default` | q10 | Tưởng `while` (tr.17) & BNF (tr.16) luôn báo cùng lỗi ở cùng hàm | q14, q26 |
| Bỏ sót lỗi cú pháp C trên slide tr.17 | q26 | Dùng `else if`/`else` cho chuỗi phần tùy chọn nối tiếp (tr.20) | q27, tl4 |
| Nhầm lặp `≥ 1` lần với lặp `≥ 0` lần | q20, q23, q27, tl4 | | |

### 2.4 Bảng Anderson–Krathwohl (30 câu trắc nghiệm)
| Loại tri thức | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo | Tổng |
|---|---|---|---|---|---|---|---|
| F Sự kiện | q02, q03, q04, q05 | | | | | | 4 |
| C Khái niệm | q01 | q06, q09, q10, q13, q14 | | | | | 6 |
| P Quy trình | | q07, q08, q11, q12 | q15–q25 | q26, q27, q28 | q29 | q30 | 20 |
| Tổng | 5 | 9 | 11 | 3 | 1 | 1 | 30 |

Ghi chú: cả 4 bài tự luận đều thuộc P (`tl1`, `tl2`: Vận dụng + Sáng tạo viết trọn bộ thủ tục; `tl3`: Vận dụng + Phân tích lần vết/chẩn đoán lỗi; `tl4`: Đánh giá gỡ lỗi + Sáng tạo viết lại hàm theo sơ đồ).

## 3. Trả lời ba câu hỏi
1. **Đã phủ toàn bộ kiến thức chưa?** Phủ 19/19 ý lõi (100%) và 20/20 tổng số ý của 20 trang slide + các hàm trọng yếu của `2_Parser`; mọi lỗi kỹ thuật trong slide (tr.5, tr.17, tr.19, tr.20) đều được xử lý triệt để.
2. **Đủ lý thuyết và thực hành code chưa?** 10 câu lý thuyết (33%) phủ gọn đặc điểm, `lookAhead` và 6 quy tắc ánh xạ mà không bôi thêm câu nhớ/hiểu; 20 câu quy trình (67%, gồm 6 câu `cloze` đục lỗ code C) + 4 bài tự luận phủ đủ viết hàm, lần vết call stack / `lookAhead`, chẩn đoán lỗi `missingToken` vs `error` và gỡ lỗi code.
3. **Có đi từ dễ đến khó chưa?** Có, theo bảng 4.3 của blueprint: mọi kỹ năng đều có câu đệm mức 2 (1 bước trên code slide) → mức 3 (đục lỗ/viết/lần vết trọn vẹn trên ví dụ mới và `2_Parser`) → mức 4 (phân tích lỗi tinh vi, code review, tự biến đổi và viết code) → tự luận.

## 4. Giới hạn
- Tỉ lệ % phụ thuộc cách tách 20 ý ở mục 1 nên danh sách ý cần bạn soát cùng blueprint.
- Việc phân bổ trọng tâm vào đục lỗ code, nhánh `FOLLOW`, nhân tử trái trong code và gỡ lỗi sơ đồ `block` là **suy luận** dựa trên cấu trúc slide Bài 9 và bài thực hành `2_Parser` (không phải thông tin chính thức về trọng số đề thi của môn học).
