# Đo độ phủ bài tập Bài 10 (so với blueprint 36 câu + 5 tự luận)

Ngày: 16/12/2026. Đối tượng đo: danh sách câu ở mục 5 của [ch10.md](ch10.md). Phương pháp theo [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 3 (đo song song khi soạn blueprint, tương tự Bài 7 và Bài 8). Việc tách ý từ 51 trang slide + 3 bài thực hành Semantics và gán câu do AI thực hiện, **cần bạn soát lại** cùng blueprint.

## 1. Đơn vị kiến thức (38 ý, tách từ 51 trang slide & 3 bài thực hành Semantics)
Ý **lõi** ●, ý **phụ** ○. Chia theo 4 cụm nội dung A–D của Bài 10.

| # | Cụm | Ý | Tr. | Câu phủ |
|---|---|---|---|---|
| 1 ● | A | Nhiệm vụ phân tích ngữ nghĩa: kiểm tra tương ứng kiểu, khớp khai báo–sử dụng, xác định phạm vi; dùng cây cú pháp | 3 | q01 |
| 2 ● | A | Khái niệm phạm vi ảnh hưởng của định danh; cùng tên tham chiếu đối tượng khác nhau ở các phạm vi khác nhau | 5 | q01, q08, q20, q21 |
| 3 ● | A | Quản lý phạm vi tĩnh (chỉ phụ thuộc văn bản chương trình, luật phạm vi gần nhất) vs phạm vi động (tra stack bản hoạt động khi chạy) | 6–7 | q08, q19, tl1 |
| 4 ● | A | Hai bài toán quản lý phạm vi: khi khai báo (đã tồn tại trong phạm vi hiện hành chưa?) và khi sử dụng (đã khai báo theo phạm vi gần nhất chưa, có tương thích không?) | 8 | q21, q22, q27, q30, tl4 |
| 5 ● | A | Vai trò bảng ký hiệu (Symbol Table) và các thông tin cần lưu cho hằng/biến/kiểu/hàm/thủ tục | 9, 12 | q09, q11, tl1 |
| 6 ● | A | Ngôn ngữ có cấu trúc khối và luật lồng nhau gần nhất (che khuất khai báo khối ngoài) | 10 | q09, q20, q21, tl1 |
| 7 ● | A | Giải pháp nhiều bảng ký hiệu liên kết từ trong ra ngoài (ví dụ `sort`, `quicksort`, `partition` + bảng phạm vi toàn cục chứa định danh chuẩn) | 11–12 | q09, q11, q20, tl1 |
| 8 ● | A | 4 thao tác xây dựng bảng ký hiệu (`enter scope`, xử lý khai báo, xử lý sử dụng, `exit scope`) và thứ tự gọi khi dịch hàm/thủ tục KPL | 13, 45–46 | q22, q26, tl1 |
| 9 ● | A | 3 luật về phạm vi lồng nhau cho các toán tử `insert` (không ghi đè), `lookup` (phạm vi gần nhất), `delete` (chỉ xóa khai báo gần nhất) | 14 | q02, q22 |
| 10 ● | A | 4 cấu trúc dữ liệu cho bảng ký hiệu: DSLK không sắp thứ tự, DSLK sắp thứ tự, cây nhị phân tìm kiếm, bảng băm (thường dùng nhất) | 15 | q03 |
| 11 ● | A | Thời điểm xây dựng bảng ký hiệu: vì sao scanner không nhập thẳng bảng ký hiệu khi ngôn ngữ cho phép nhiều phạm vi | 16 | q10 |
| 12 ● | B | Khái niệm kiểm tra kiểu và bộ kiểm tra kiểu (type checker); các ví dụ kiểm tra toán tử, chỉ số mảng, số lượng & kiểu tham số hàm | 17–18 | q04, q15, q18, q28 |
| 13 ● | B | Kiểm tra kiểu tĩnh (thời gian dịch, giúp tính dung lượng bộ nhớ cho biến) vs động; hai thành phần của bộ kiểm tra kiểu | 19 | q04 |
| 14 ● | B | Định nghĩa biểu thức kiểu (kiểu cơ sở, tên kiểu, cấu tử kiểu) | 20 | q05, q12 |
| 15 ● | B | 5 cấu tử kiểu: mảng `array(I, T)`, tích Descartes `T₁ × T₂`, bản ghi `record`, con trỏ `pointer(T)`, hàm `D : R` (`D → R`) | 21–22 | q12, q23, q33, tl3 |
| 16 ● | B | Hệ thống kiểu (định nghĩa qua SDD) và khái niệm ngôn ngữ định kiểu mạnh | 23 | q04 |
| 17 ● | B | Hàm kiểm tra hai biểu thức kiểu tương đương cấu trúc `sequiv(s, t)` (và giới hạn với kiểu tự tham chiếu, đối chiếu `compareType` của KPL) | 49 | q23, q35, q36 |
| 18 ○ | C | Văn phạm thuộc tính đơn giản `P → D ; E` và thuộc tính `.type` ở cả ký hiệu kết thúc lẫn không kết thúc | 24 | q13, q25, tl3 |
| 19 ● | C | Khái niệm thuộc tính; phân biệt thuộc tính tổng hợp (từ các nút con) và thuộc tính kế thừa (từ nút cha và/hoặc nút anh em) | 25 | q06, q13, q32 |
| 20 ● | C | Định nghĩa tựa cú pháp (SDD): quy tắc ngữ nghĩa `b = f(c₁, …, cₙ)` cho thuộc tính tổng hợp và kế thừa (kèm hiệu đính thiếu sót ở tr.26) | 26 | q06, q13, q32 |
| 21 ● | C | SDD với thuộc tính tổng hợp (`E.val`, `num.lexval`) và khái niệm cây phân tích cú pháp có chú giải (PTCPCCG) | 27–29 | q13, q24 |
| 22 ● | C | SDD với thuộc tính kế thừa (`D → T L`, `L.in`, `addtype(id.entry, L.in)`) và cây chú giải truyền kiểu xuống danh sách biến | 30–31 | q13, q14, q32, tl2 |
| 23 ● | C | Mô hình thêm thuộc tính kiểu cho định danh trong khai báo (`D → id : T`, con trỏ `↑T₁`, mảng `array[num] of T₁`) | 32 | q25, q32, tl2, tl3 |
| 24 ● | D | Ứng dụng KPL – xác định và sao chép kiểu trong khai báo biến/kiểu (`compileType`: `makeIntType`, `makeCharType`, `checkDeclaredType` + `duplicateType`, `makeArrayType`) | 33 | q35, tl4 |
| 25 ● | D | Mô hình đánh giá `.type` cho biểu thức 1 biến `E`: `literal`, `num`, `id` (`lookup`), `E₁ mod E₂`, truy cập mảng `E₁[E₂]`, giải tham chiếu `E₁↑` | 34 | q15, q25, tl3 |
| 26 ○ | D | Mô hình xác định `.type` tổng hợp cho văn phạm 3 biến `E, T, F` và cây chú giải `5 + 3 * 4` | 35–36 | q17, q34 |
| 27 ● | D | Ứng dụng KPL – xác định kiểu của `<Factor>`: `TK_CHAR`, `TK_NUMBER`, `( <Expression> )`, và 4 nhánh `TK_IDENT` (`OBJ_CONSTANT`, `OBJ_VARIABLE`, `OBJ_PARAMETER`, `OBJ_FUNCTION`) | 37–39 | q28, q30, tl4 |
| 28 ● | D | Ứng dụng KPL – kiểm tra chỉ số mảng `compileIndexes` (kiểu chỉ số phải là `TP_INT`, đối tượng bị truy cập phải là `TP_ARRAY`, lấy `elementType` lặp nhiều chiều) | 18, 39 | q28, q30, tl4 |
| 29 ● | D | Ứng dụng KPL – xác định kiểu `<Expression>` và `<Term>`: lấy kiểu factor đầu nếu không có toán tử; nếu có ≥ 1 toán tử thì mọi factor (kể cả factor đầu!) phải là `INTEGER` và trả về `INTEGER` | 40 | q17, q34, tl5 |
| 30 ● | D | Mô hình kiểm tra kiểu của câu lệnh (`S.type = void` hoặc `type_error`): lệnh gán, `if`, `while` (điều kiện `boolean`), `for`, ghép lệnh `S₁ ; S₂` | 41 | q07, q33, tl3 |
| 31 ● | D | Ứng dụng KPL – kiểm tra lệnh gán (`compileAssignSt`: `compileLValue` + `checkTypeEquality`) và quy tắc L-value (`VARIABLE`, `PARAMETER`, tên `FUNCTION` hiện hành `owner`) | 42 | q27, q30, q31, q35, tl4 |
| 32 ● | D | Ứng dụng KPL – kiểm tra lệnh `IF`, `WHILE` (`compileCondition`: vế trái và phải phép so sánh phải cùng kiểu cơ sở `BasicType`) và `FOR` (biến đếm là biến đơn, 2 biểu thức cùng kiểu biến đếm) | 41, 43 | q17, q30, tl4 |
| 33 ● | D | Mô hình kiểm tra kiểu khai báo hàm (`D.type` tích Descartes, `addtype(id.entry, D.type : T.type)`) và lời gọi hàm (`EList.type` khớp `t₁`, trả về `t₂`) | 44 | q33, tl3 |
| 34 ● | D | Ứng dụng KPL – nhập thông tin tham số hình thức (`PARAM_VALUE` vs `PARAM_REFERENCE`, chỉ nhận `<BasicType>`) và kiểu trả về của hàm (`compileFuncDecl`) vào bảng ký hiệu | 45–46 | q26, q29, q35 |
| 35 ● | D | Ứng dụng KPL – kiểm tra tương ứng **số lượng** giữa tham số hình thức và tham số thực sự (`compileArguments`: `node == NULL`, `node != NULL`, cả khi có `(` lẫn nhánh `ε`) | 47 | q18, q30, tl4 |
| 36 ● | D | Ứng dụng KPL – kiểm tra tương ứng **kiểu và loại đối số** giữa tham số hình thức và thực sự (`compileArgument`: `PARAM_VALUE` nhận `Expression`, `PARAM_REFERENCE` bắt buộc `LValue`) | 48 | q29, q30, q35, tl4 |
| 37 ● | D | Lý do phải chuyển đổi kiểu trong biểu thức hỗn hợp (`x + i`, mã lệnh máy cộng `real` và `int` khác nhau) | 50 | q16 |
| 38 ● | D | Mô hình quy tắc ngữ nghĩa chuyển đổi kiểu `int` / `real` cho `E → E₁ op E₂` | 51 | q16, q25 |

## 2. Kết quả đo

### 2.1 Các chỉ số tổng hợp
| Chỉ số | Kết quả | Nhận xét |
|---|---|---|
| Phủ mục tiêu (7 MT) | **7/7 = 100%** | Mọi mục tiêu có ≥ 3 câu; MT3 (6 câu) và MT7 (8 câu) dày nhất đúng trọng tâm 3 bài thực hành |
| Phủ đơn vị kiến thức **lõi** | **36/36 = 100%** | Không bỏ sót ý lõi nào trên toàn bộ 51 trang slide |
| Phủ toàn bộ ý | **38/38 = 100%** | Hai ý phụ 18 và 26 cũng được khai thác làm nền trong các câu liên quan |
| Phủ hiểu sai (32 lỗi trong ngân hàng nhiễu) | **32/32 = 100%** | Bảng 2.3 |
| Lý thuyết / tính toán & code | **14 / 22** (39% / 61%) | + 5 bài tự luận đều thuộc quy trình tính toán / lần vết / sửa code |
| Câu tính toán mức Hiểu (một bước) | **7** (q08, q09, q12, q14, q15, q16, q17) | Mỗi kỹ năng đều có bước đệm mức 2 trên ví dụ slide trước khi sang mức 3 |
| Câu `cloze` từ bài thực hành C | **4** (q22, q27, q28, q29) | Bao phủ đủ cả `Semantics 2`, `Semantics 3`, `Semantics 4` (+ q34, tl5 gỡ lỗi code C) |
| Câu Phân tích / Đánh giá / Sáng tạo | q31, q33, q35, q36 / q34 / q32, tl5 | Đủ cả 3 bậc nhận thức cao nhất |

### 2.2 Độ phủ lớp tình huống (kiểu đầu vào) của từng kỹ năng / thuật toán
| Kỹ năng | Các lớp tình huống cần phủ | Câu phủ |
|---|---|---|
| Phạm vi tĩnh vs phạm vi động | Gọi trực tiếp từ `main` (2 cơ chế ra cùng kết quả) · gọi gián tiếp 1 cấp làm che biến toàn cục (`bar → foo`) · chuỗi gọi 2 cấp với 2 biến tự do bị che ở các khung stack khác nhau (`k → h → g`) · hàm lồng nhau kiểu Pascal/KPL | q08, q19 · q08 · q19 · tl1 |
| Quản lý phạm vi & `SymTab` KPL | Trùng tên cùng khối (cùng loại & khác loại `CONST`/`VAR`) · trùng tham số với biến cục bộ cùng hàm · che khuất hợp lệ ở khối con · tham số trùng tên chính hàm/thủ tục (khác scope!) · tìm ở scope hiện hành / scope bao ngoài / `globalObjectList` / không thấy | q21 · q21 · q20, q21 · q21, q31(b) · q11, q20, q22, tl1 |
| Kiểm tra L-value KPL | Biến đơn / phần tử mảng (`OBJ_VARIABLE`) · tham số (`OBJ_PARAMETER`) · tên hàm hiện hành (`obj == currentScope->owner`) · tên hàm bao ngoài hoặc hàm khác (`obj != owner` → lỗi!) · hằng / kiểu / thủ tục (lỗi) | q27, q35 · q27 · q27, q31 · q31(a), tl4 · q27, q30, tl4 |
| Biểu thức kiểu & `sequiv` | Kiểu cơ sở · mảng 1 chiều & nhiều chiều (cùng cỡ / khác cỡ / đảo chiều) · tích Descartes & bản ghi · con trỏ · hàm `D → R` · tương đương cấu trúc hai `TYPE` khác tên trong KPL · kiểu tự tham chiếu gây lặp vô hạn | q12 · q12, q23, q35 · q12 · q12, q23, q25 · q12, q23, q33 · q35(a) · q36 |
| Thuộc tính & SDD | Thuộc tính từ vựng `lexval` · tổng hợp thuần từ dưới lên (`val`, `type`) · kế thừa từ anh em trái (`D → T L`) · kế thừa từ anh em phải (`D → L : T`) · kế thừa truyền từ cha xuống con (`L → L₁ , id`) | q13 · q13, q24 · q13, q14, tl2 · q32 · q14, q32, tl2 |
| Đánh giá kiểu mô hình & ép kiểu | `num`/`literal`/`id` · `mod` đúng & sai kiểu · mảng `E₁[E₂]` đúng, sai kiểu chỉ số, `E₁` không phải mảng · con trỏ `E₁↑` lồng mảng `p[k]↑[2]` · ép kiểu `int + int`, `int + real`, `real + int`, lỗi `char + real` · lệnh `void` / `type_error` · lời gọi hàm sai đối số & sai kiểu điều kiện `if` | q25, tl3 · q25, q33 · q15, q25, tl3 · q25, tl3 · q16, q25 · q07, q33, tl3 · q33, tl3 |
| Kiểm tra kiểu KPL (`Semantics 4`) | Biểu thức 1 factor `CHAR` vs có toán tử `'A'+1`, `'A'*2` (bug factor đầu!) · mảng nhiều chiều `compileIndexes` · điều kiện so sánh 2 `BasicType` · thừa đối số (`node == NULL`), thiếu đối số có `(` và thiếu đối số nhánh `ε` (`node != NULL`) · `PARAM_VALUE` (nhận biểu thức) vs `PARAM_REFERENCE` (đòi L-value, cấm biểu thức/hằng) · giới hạn tham số chỉ nhận `<BasicType>` | q17, q34, tl5 · q28, tl4 · q17, q30, tl4 · q18, q30, tl4 · q29, q35(c), tl4 · q35(b) |

### 2.3 Độ phủ hiểu sai (32 lỗi, gom theo chủ đề mục 7 của blueprint)
| Lỗi hiểu sai | Câu bắt | Lỗi hiểu sai | Câu bắt |
|---|---|---|---|
| Tưởng parser (CFG) tự kiểm được khai báo/kiểu | q01, q10 | Viết ngược `array(T, I)` thay vì `array(I, T)` | q12, q23 |
| Nhầm phạm vi tĩnh với phạm vi động | q08, q19, tl1 | Bỏ qua kích thước mảng trong `sequiv` / `compareType` | q23, q35 |
| Phạm vi động: lấy biến toàn cục thay vì khung gần nhất | q19, tl1 | Tưởng KPL so sánh kiểu mảng theo tên (`Arr1 ≠ Arr2`) | q35(a) |
| Tưởng scanner nhập hết bảng ký hiệu khi có khối | q10 | Không nhận ra `sequiv` lặp vô hạn trên kiểu đệ quy | q36 |
| Tưởng `outer` của hàm lồng 2 cấp trỏ thẳng ra `sort` | q09, q20, tl1 | Nhầm thuộc tính tổng hợp với kế thừa (`L.in` vs `T.type`) | q06, q13, q32 |
| Tưởng `insert` khối trong ghi đè khai báo khối ngoài | q02 | Tưởng thuộc tính kế thừa không lấy được từ anh em phải | q32 |
| Nhầm đặc điểm DSLK sắp thứ tự / bảng băm | q03 | Nhầm thứ tự `addtype` trên cây `L → L₁ , id` | q14, tl2 |
| Dùng `lookupObject` trong `checkFreshIdent` (cấm shadowing) | q21, q22 | Chép định nghĩa thiếu vế trái `A` ở tr.26 | q32(c) |
| Quên tìm `globalObjectList` ở cuối `lookupObject` | q11, q20, q22 | Đảo vai trò `E₁`/`E₂` hoặc trả về `array(s,t)` ở `E₁[E₂]` | q15, q25 |
| Gọi `enterBlock` trước `declareObject(funcObj)` | q26 | Giải tham chiếu `↑` trên kiểu không phải `pointer` | q25, tl3 |
| Tưởng tham số hình thức khác scope với `VAR` cục bộ | q21 | Tưởng `int + real` báo lỗi hoặc ép về `int` | q16, q25 |
| Tưởng tham số trùng tên hàm bị `checkFreshIdent` bắt | q21, q31(b) | Tưởng mọi `<Expression>` KPL đều có kiểu `INTEGER` | q17, tl5 |
| Cho phép gán vào hằng hoặc tên thủ tục | q27, q30 | Quên kiểm `TP_INT` cho factor đầu trong `compileTerm` | q34, tl5 |
| Cho phép gán tên hàm bao ngoài (`Outer := 1` ở `Inner`) | q27, q31(a) | `compileIndexes`: quên `checkArrayType` hoặc quên bước `elementType` | q28 |
| Tưởng KPL có kiểu `BOOLEAN` hoặc so sánh được 2 mảng | q07, q17, q30 | Đảo điều kiện thừa/thiếu đối số (`node == NULL` / `!= NULL`) | q18 |
| Truyền biểu thức `a(.1.) + 1` vào tham biến `VAR` | q29, q35(c), tl4 | Tưởng KPL cho phép tham số hàm có kiểu mảng `Arr1` | q35(b) |

### 2.4 Bảng Anderson–Krathwohl (36 câu trắc nghiệm)
| Loại tri thức | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo | Tổng |
|---|---|---|---|---|---|---|---|
| F Sự kiện | q01, q03, q05, q07 | | | | | | 4 |
| C Khái niệm | q02, q04, q06 | q09, q10, q11, q13, q18 | q21 | q36 | | | 10 |
| P Quy trình (tính toán & code) | | q08, q12, q14, q15, q16, q17 | q19, q20, q22–q30 | q31, q33, q35 | q34 | q32 | 22 |
| Tổng | 7 | 11 | 12 | 4 | 1 | 1 | 36 |

Năm bài tự luận đều thuộc P (`tl1`, `tl2`, `tl3`: Vận dụng; `tl4`: Phân tích; `tl5`: Đánh giá + Sáng tạo).

## 3. Trả lời ba câu hỏi kiểm định
1. **Đã phủ toàn bộ kiến thức của 51 trang slide và 3 bài thực hành chưa?** Đã phủ **36/36 ý lõi (100%)** và **38/38 toàn bộ ý**, nối liền mạch lý thuyết trên slide (phạm vi, bảng ký hiệu, biểu thức kiểu, SDD, mô hình kiểm tra kiểu, chuyển đổi kiểu) với cài đặt thật trong `Semantics 2, 3, 4`.
2. **Đủ lý thuyết và tính toán/code chưa?** 14 câu lý thuyết (39%) giữ mức tinh gọn cho bài dài 51 trang; 22 câu quy trình (61%) + 5 bài tự luận tập trung vào các kỹ năng dễ ra thi tự luận và trắc nghiệm đọc code nhất (tính tĩnh/động, tra bảng ký hiệu, viết biểu thức kiểu & `sequiv`, dựng cây SDD, kiểm tra kiểu và đục lỗ/gỡ lỗi code KPL).
3. **Có đi từ dễ đến khó chưa?** Có: tất cả 6 mạch kỹ năng ở bảng 4.3 của blueprint đều có câu đệm 1 bước ở mức 2 (trên ví dụ slide) trước khi sang ví dụ mới/đục lỗ code ở mức 3 và câu ghép nhiều bước/gỡ lỗi ở mức 4 + tự luận.

## 4. Giới hạn
- Con số % phụ thuộc cách tách 38 ý ở mục 1; mời bạn soát lại danh sách ý cùng blueprint.
- Việc phân bổ nhiều câu cho phần gắn với KPL (`MT3`, `MT7`) và các bài tính tay (tĩnh/động, SDD, đánh giá biểu thức kiểu) là **suy luận** từ cấu trúc slide + 3 bài thực hành chiếm 50% điểm quá trình, không phải thông tin đề thi chính thức của môn học.
