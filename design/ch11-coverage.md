# Đo độ phủ bài tập Bài 11 (so với blueprint 30 câu + 4 tự luận)

Ngày: 16/12/2026. Đối tượng đo: danh sách câu ở mục 5 của [ch11.md](ch11.md). Phương pháp theo [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 3 (đo song song ngay khi thiết kế blueprint). Việc tách ý và gán câu do AI thực hiện, **cần bạn soát lại** cùng blueprint.

## 1. Đơn vị kiến thức (25 ý, tách từ 35 trang)
Ý **lõi** ●, ý **phụ** ○.

| # | Ý | Tr. | Câu phủ |
|---|---|---|---|
| 1 ● | Ba lợi ích của mã trung gian (độc lập máy, dễ sinh mã đích, dễ tối ưu) | 3 | q01 |
| 2 ● | Ba dạng ngôn ngữ trung gian: cây cú pháp thu gọn, ký pháp Ba Lan sau (hậu tố, hợp stack), mã ba địa chỉ (phổ biến nhất) | 4 | q02 |
| 3 ● | Bản chất mã ba địa chỉ: chương trình cho máy trừu tượng, mỗi lệnh tối đa 3 địa chỉ, nhiều nhất 1 toán tử ở vế phải + gán, biến trung gian | 5–6 | q03, q08 |
| 4 ● | Địa chỉ trong lệnh ba địa chỉ (tên, hằng, biến tạm) được cài đặt là con trỏ tới lối vào trong bảng ký hiệu | 5 | q07 |
| 5 ● | Tập lệnh ba địa chỉ nhóm tính toán & sao chép: 2 ngôi `x := y op z`, 1 ngôi `x := op y`, sao chép `x := y` | 7 | q08, q16, tl1 |
| 6 ● | Tập lệnh ba địa chỉ nhóm nhảy: không điều kiện `goto L`, có điều kiện `if x relop y goto L` | 7 | q08, q12, q21, q23 |
| 7 ● | Tập lệnh ba địa chỉ nhóm thủ tục/hàm (`param x`, `call p, n`, `return y`) và truy cập mảng có chỉ số (`x := y[i]`, `x[i] := y`) | 8 | q08, q17 |
| 8 ● | Thuộc tính tổng hợp `S.code`, `E.place`, `E.code` và hàm `newtemp()`, `gen()` trong ĐNTCP dịch biểu thức số học & lệnh gán | 6, 9–10 | q05, q09, q28 |
| 9 ● | ĐNTCP dịch lệnh gán & biểu thức số học trên cây cú pháp (thứ tự đánh giá dưới lên, không tạo biến tạm cho `id` hay `(E)`, lưu ý kết hợp trái/phải) | 10–11, 29–32 | q09, q16, q26, tl1 |
| 10 ● | Cài đặt bằng **Bộ bốn** (Quadruples: `op, arg1, arg2, result`): biến tạm thêm vào bảng ký hiệu, dễ đổi chỗ khi tối ưu, tốn không gian hơn | 12–13 | q04, q10, q18, tl1 |
| 11 ● | Cài đặt bằng **Bộ ba** (Triples: `op, arg1, arg2`, dùng con trỏ `(i)` tới lệnh trước): không thêm biến tạm vào bảng ký hiệu, khó tối ưu mã | 14 | q04, q10, q18, tl1 |
| 12 ● | Cài đặt bằng **Bộ ba gián tiếp** (Indirect Triples: bảng con trỏ thứ tự thực hiện + bảng bộ ba): tiết kiệm không gian và dễ sắp xếp lại khi tối ưu | 15 | q04, q11, tl1 |
| 13 ● | ĐNTCP lệnh gán dùng `lookup(id.name)` (theo luật phạm vi gần nhất, báo lỗi nếu `nil`) và `emit(...)` xuất trực tiếp ra tệp văn bản thay vì ghép chuỗi `code` | 9, 16–17 | q07, q19 |
| 14 ● | Văn phạm biểu thức logic: thứ tự ưu tiên `not > and > or`, `and` và `or` kết hợp trái | 18 | q06, q20, q21, tl2 |
| 15 ○ | Ghi chú thêm thông tin thứ bậc toán tử vào bộ phân tích cú pháp dưới lên | 18 | thẻ K5 (ý phụ liên hệ phân tích dưới lên, ngoài trọng tâm LL của môn) |
| 16 ● | Biểu diễn hằng logic bằng số (`true = 1` hoặc `≠ 0`, `false = 0`) và ước lượng `or`, `and`, `not` như biểu thức số học | 19–20 | q20, q27, tl2 |
| 17 ● | Dịch `B → id₁ relop id₂` sang giá trị số `0`/`1` dùng `nextstat` và `emit` (4 lệnh, sửa lỗi `nextstat + 4` → `nextstat + 2`) | 19–20 | q12, q20, tl2 |
| 18 ● | Các thuộc tính cho cấu trúc điều khiển: `B.true`, `B.false`, `S.next`, `S.begin`, `S.code` (phân biệt kế thừa và tổng hợp) | 21 | q15, q22, q28 |
| 19 ● | Sơ đồ dòng điều khiển và ĐNTCP cho `if B then S₁` và `if B then S₁ else S₂` (vai trò `goto S.next` ngăn rơi xuyên nhánh) | 22–23, 34 | q14, q24, q25, tl3, tl4 |
| 20 ● | Sơ đồ dòng điều khiển và ĐNTCP cho `while B do S₁` (`begin`, `B.false = S.next`, `S₁.next = begin`, `goto begin`) | 22–23, 35 | q15, q22, q23, q29, tl3, tl4 |
| 21 ● | ĐNTCP cho khởi đầu chương trình `P → S` (gắn `label(S.next)` cuối cùng) và ghép lệnh tuần tự `S → S₁ S₂` (`S₁.next = newlabel()`, `S₂.next = S.next`) | 23, 35 | q25, tl3 |
| 22 ● | Dịch biểu thức logic bằng dòng điều khiển / nhảy tắt: quy tắc cho `id₁ relop id₂`, `true`, `false`, và `not B₁` (chỉ đảo nhãn, không sinh lệnh) | 24–25, 33 | q13, q21, q27, tl2 |
| 23 ● | Quy tắc nhảy tắt cho `B₁ or B₂` (tạo nhãn mới cho `B₁.false`) và `B₁ and B₂` (tạo nhãn mới cho `B₁.true`) | 24–25 | q21, q22, q23, q29, tl2, tl3, tl4 |
| 24 ● | Biểu thức logic ở dạng hỗn hợp chứa biểu thức số học (tách hai ký hiệu không kết thúc `E` và `B`, vd `(a + b) < c`) | 26 | q24, tl3 |
| 25 ● | Ví dụ tổng hợp cây cú pháp có chú giải cho cấu trúc lồng nhau `while` – `if-else` – lệnh gán (truyền nhãn từ trên xuống, sinh mã từ dưới lên, bắt lỗi gán biến tạm tr.35) | 27–35 | q15, q28, q29, tl3 |

## 2. Kết quả đo

### 2.1 Các chỉ số
| Chỉ số | Kết quả | Nhận xét |
|---|---|---|
| Phủ mục tiêu (7 MT) | **7/7** | Mọi mục tiêu có ≥ 3 câu; MT6 + MT7 (nhảy tắt & cấu trúc điều khiển) chiếm nhiều câu nhất vì là trọng tâm tự luận |
| Phủ đơn vị kiến thức lõi | **24/24 = 100%** | Không bỏ sót ý lõi nào trong cả 35 trang |
| Phủ toàn bộ ý | **24/25 = 96%** | Ý phụ 15 (nhắc thoáng 1 dòng về phân tích dưới lên ở tr.18) chỉ ghi trong thẻ K5, không ra câu để không lệch phạm vi |
| Phủ hiểu sai (28 lỗi trong ngân hàng nhiễu) | **28/28 = 100%** | Bảng 2.3 |
| Lý thuyết / tính toán & dịch mã | **12 / 18** (40% / 60%) | + 4 bài tự luận đều là bài tính toán / dịch mã từng bước |
| Câu tính toán mức Hiểu (một bước) | **6** (q09, q10, q11, q12, q13, q15) | Mỗi kỹ năng đều có câu đệm làm một bước trên ví dụ slide trước khi sang mức 3 |
| Câu Phân tích / Đánh giá / Sáng tạo | q26, q27, q28 / q29 / q30, tl4 | Đủ cả 3 mức nhận thức bậc cao |

### 2.2 Độ phủ lớp đầu vào của từng kỹ năng / thuật toán
| Kỹ năng | Lớp tình huống | Câu |
|---|---|---|
| Dịch biểu thức số học & lệnh gán | Chỉ `+`, `*` và ngoặc · có toán tử 1 ngôi `uminus` · có phép `-`, `/` không kết hợp phải (kiểm tính kết hợp trái) · truy cập mảng `a[i]` + lời gọi hàm `param`/`call` · có kiểm tra bảng ký hiệu `lookup` | q09 · q16, q18, tl1 · q16, q26, tl1 · q17 · q19 |
| Lập bảng Bộ bốn / Bộ ba / Bộ ba gián tiếp | Chỉ phép toán 2 ngôi + gán · có phép toán 1 ngôi `uminus` (ô `arg2` trống) · có biểu thức con lặp để đối chiếu tối ưu trên Bộ ba gián tiếp | q10 · q18, tl1 · q11 |
| Dịch biểu thức logic bằng số (`1`/`0`) | Một phép so sánh `id₁ relop id₂` (`nextstat`) · kết hợp `not` + nhiều `relop` + `and`/`or` (theo dõi `nextstat` liên tục) · có phép chia ở vế hai để đối chiếu với nhảy tắt | q12 · q20, tl2 · q27 |
| Dịch biểu thức logic nhảy tắt (`B.true`, `B.false`) | Phép so sánh đơn · `not` bao ngoài phép so sánh hoặc biểu thức hợp · `and` đơn thuần · `or` đơn thuần · `or` lồng bên trong `and` (bẫy đích nhảy của nhánh đầu `or`) · hỗn hợp biểu thức số học `E relop E` | q15 · q13, q21, tl2 · q23, q27, tl4 · q22, tl3 · q21 · q24, tl3 |
| Dịch cấu trúc lập trình | `if-then` (không `else`) · `if-then-else` đơn · `while-do` đơn · chuỗi tuần tự `S₁ S₂` (nhãn nối giữa hai lệnh) · `while` lồng `if-else` và `S₁ S₂` · mở rộng cấu trúc kiểm tra điều kiện sau (`repeat-until`) | tl4 · q14, q24 · q22, q23 · q25, tl3 · q15, q29, tl3 · q30 |

### 2.3 Độ phủ hiểu sai (28 lỗi, gom theo chủ đề của mục 7 blueprint)
| Lỗi | Câu bắt | Lỗi | Câu bắt |
|---|---|---|---|
| Tưởng mã trung gian chạy thẳng trên CPU / bỏ pha cú pháp | q01 | Sinh biến tạm thừa cho nút lá `id` hoặc `(E)` | q09 |
| Nhầm hậu tố Ba Lan với tiền tố / tưởng phổ biến nhất | q02 | Quên kiểm `lookup(id.name) <> nil` | q19 |
| Hiểu "mã 3 địa chỉ" là chỉ có 3 biến / bắt buộc đủ 3 toán hạng | q03 | Áp dụng văn phạm đệ quy phải tr.10 cho phép `-` gây `a - (b - c)` | q26 |
| Viết ≥ 2 toán tử ở vế phải (`t1 := a + b * c`) | q03, q08 | Sai thứ tự ưu tiên `not > and > or` | q06, q20, q21, tl2 |
| Gộp hai mảng `a[i] := b[j]` trong 1 lệnh | q08 | Chép lỗi `nextstat + 4` trên tr.20 thay vì `nextstat + 2` | q12, q20, tl2 |
| Viết `call p(x, y+1)` / sai thứ tự hoặc số lượng `param` | q08, q17 | Quên `goto` vượt qua lệnh gán `1` trong logic bằng số | q12, q20 |
| Tưởng địa chỉ trong lệnh chỉ là chuỗi tên, tách rời bảng ký hiệu | q07 | Sinh lệnh `not` trong nhảy tắt thay vì chỉ đảo `true`/`false` | q13, q21 |
| Đảo đích gán giữa Bộ bốn và Bộ ba (`(:=, a, (1))`) | q10, q18, tl1 | Trong `(A or B) and C`, cho `A` đúng nhảy thẳng tới `B.true` | q21 |
| Viết tên biến tạm `t1` vào Bộ ba thay vì chỉ số `(0)` | q10, q18 | Lẫn quy tắc nhãn của `or` với `and` (`A` sai thoát luôn) | q22, q29 |
| Tưởng Bộ ba lưu biến tạm vào bảng ký hiệu / dễ tối ưu hơn Bộ bốn | q04, q10 | So sánh trực tiếp `if a + b < c` không tách biến tạm số học | q24, tl3 |
| Nhầm bảng con trỏ của Bộ ba gián tiếp với địa chỉ biến nguồn | q04, q11 | Tưởng logic bằng số và nhảy tắt có hành vi runtime y hệt khi chia 0 | q27 |
| Thiếu `goto S.next` cuối nhánh `then` (rơi xuyên sang `else`) | q14, q29 | Trong `S₁ S₂`, cho `S₁` nhảy vọt qua `S₂` tới `S.next` | q25 |
| Cuối thân `while` quên `goto begin` hoặc đặt `begin` sau `B.code` | q23, q29 | Lồng `if-else` trong `while`: tạo nhãn thừa thay vì về `begin` | q15, tl3 |
| Gán nhầm biến tạm nhánh `then` cho nhánh `else` (lỗi tr.35) | q29 | Nhầm `B.true`/`B.false`/`S.next` là thuộc tính tổng hợp | q28 |

### 2.4 Bảng Anderson–Krathwohl (30 câu trắc nghiệm)
| Loại tri thức | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo | Tổng |
|---|---|---|---|---|---|---|---|
| F Sự kiện | q01, q02, q03, q06 | | | | | | 4 |
| C Khái niệm | q04, q05 | q07, q08, q14 | | q28 | | | 6 |
| P Quy trình | | q09, q10, q11, q12, q13, q15 | q16–q25 | q26, q27 | q29 | q30 | 20 |
| Tổng | 6 | 9 | 10 | 3 | 1 | 1 | 30 |

Ghi chú: Về mặt lý thuyết/tính toán ở mục 4.1, 12 câu thiên về lý thuyết gồm 10 câu F+C (`q01`–`q08`, `q14`, `q28`) cộng với 2 câu đọc hiểu cơ chế một bước không tính nhiều bước (`q10`, `q13`); 18 câu còn lại cùng 4 bài tự luận (`tl1`–`tl4`) yêu cầu tính toán, lập bảng, truy vết địa chỉ/nhãn hoặc sinh mã hoàn chỉnh.

## 3. Trả lời ba câu hỏi
1. **Đã phủ toàn bộ kiến thức chưa?** Phủ 24/24 ý lõi (100%) của cả 35 trang slide; ý phụ duy nhất không ra câu riêng (ý 15 – nhắc 1 câu về bộ phân tích dưới lên ở tr.18) đã có lý do rõ ràng và vẫn được giải thích trong thẻ K5.
2. **Đủ lý thuyết và tính toán chưa?** 12 câu lý thuyết (40%) phủ gọn phần lợi ích, các dạng mã trung gian, tập lệnh, so sánh bộ bốn/bộ ba/bộ ba gián tiếp và bản chất thuộc tính tổng hợp/kế thừa; 18 câu tính toán & dịch mã (60%) + 4 bài tự luận phủ trọn mọi sơ đồ dịch của bài.
3. **Có đi từ dễ đến khó chưa?** Có, theo bảng 4.3 của blueprint: cả 5 nhóm kỹ năng đều đi từ mức 2 (một bước trên ví dụ slide) → mức 3 (làm trọn trên biểu thức/chương trình mới) → mức 4 (phân tích hệ quả kết hợp trái/phải, đối chiếu hành vi runtime khi chia 0, bắt lỗi tổng hợp, tự thiết kế ĐNTCP cho `repeat-until`) → tự luận từng bước.

## 4. Giới hạn
- Con số % phụ thuộc cách tách 25 ý ở mục 1 nên cần bạn soát lại cùng blueprint.
- Tỉ trọng ra thi cuối kỳ giữa các phần trong Bài 11 là **suy luận** dựa trên cấu trúc slide và đề thi truyền thống của môn (không phải thông tin chính thức của môn học): dịch biểu thức sang mã ba địa chỉ / bộ bốn / bộ ba và dịch cấu trúc `if-else` / `while` kèm điều kiện logic nhảy tắt là hai dạng bài tự luận điển hình nhất nên được phân bổ nhiều câu hỏi và bài tự luận nhất (MT3, MT4, MT6, MT7).
