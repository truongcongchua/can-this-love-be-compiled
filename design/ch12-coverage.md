# Đo độ phủ bài tập Bài 12 (so với blueprint 24 câu + 3 tự luận)

Ngày: 17/12/2026. Đối tượng đo: danh sách câu ở mục 5 của [ch12.md](ch12.md). Phương pháp theo [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 3 (đo ngay khi soạn blueprint). Việc tách ý và gán câu do AI thực hiện, **cần bạn soát lại** cùng blueprint.

## 1. Đơn vị kiến thức (22 ý, tách từ 34 trang)
Ý **lõi** ●, ý **phụ** ○. (Lưu ý: các trang 19–30 lặp lại từng bước minh họa cùng một kỹ thuật CSE trên Quick Sort nên được gom theo bản chất kỹ thuật.)

| # | Ý | Tr. | Câu phủ |
|---|---|---|---|
| 1 ● | Ba yêu cầu của tối ưu mã (tương đương, tốc độ trung bình tăng, hiệu quả tương xứng công sức) | 2 | q01, q20, q22 |
| 2 ● | Ba thời điểm tối ưu (mã nguồn do lập trình viên, mã trung gian dễ nhất, mã đích khó & phụ thuộc Assembly) | 2 | q02, q06 |
| 3 ● | Ba mức độ tối ưu mã trung gian (cục bộ/peephole, khối cơ bản, đồ thị CFG) | 3 | q02, q06 |
| 4 ● | Tối ưu cục bộ (peephole): cửa sổ nhỏ trượt theo code, lặp nhiều lần, áp dụng được cho cả mã đích | 3–4 | q02, q03, q06 |
| 5 ○ | Bốn xu hướng tối ưu cục bộ (loại lệnh dư, dòng điều khiển, giản lược đại số, đặc trưng ngôn ngữ/máy) | 5 | q08, q14 |
| 6 ● | Tính toán lúc dịch: Gấp hằng (Constant folding) và Truyền hằng (Constant propagation) + bắt lỗi biến đích tr.6 | 6 | q08, q14, q22 |
| 7 ● | Mã không đến được (lệnh không nhãn sau `goto`) | 6 | q07, q14 |
| 8 ● | Tối ưu dòng điều khiển (`goto L1 → goto L2`) và điều kiện xóa `L1: goto L2` (bắt lỗi chú thích tr.6) | 6 | q07, q08, q22, q24 |
| 9 ● | Giản lược biểu thức đại số (`x+0, x*1, x-0, x/1`; phân biệt với `u := a*1` và `x := x*0`) | 7 | q07, q08, q14, q15, q23, tl1, tl2 |
| 10 ● | Loại mã chết (kết quả không được dùng sau đó; phân biệt với mã không đến được; kích hoạt sau truyền hằng/copy) | 7, 10, 13–14 | q07, q10, q14, q15, q24, tl2 |
| 11 ● | Giảm chi phí tính toán cục bộ (`x * 2 → x + x` / `x << 1`, lũy thừa 2) | 7 | q08, q14, q23, q24, tl2 |
| 12 ● | Định nghĩa khối cơ bản (vào lệnh đầu, ra lệnh cuối, không dừng hay rẽ nhánh giữa khối) | 8 | q04 |
| 13 ● | Giải thuật chia khối cơ bản: 3 quy tắc xác định lệnh đầu (i, ii, iii) và gom lệnh tới trước leader kế tiếp | 9, 11, 17 | q04, q09, q13, tl1 |
| 14 ● | Bốn kỹ thuật tối ưu trong khối cơ bản (CSE, tính hằng lúc dịch, Copy propagation, loại mã chết) | 10 | q05, q15, tl2 |
| 15 ● | CSE cục bộ trong khối cơ bản và điều kiện không gán lại toán hạng giữa hai lần tính | 12, 19–24 | q05, q16, q23, q24, tl1, tl2 |
| 16 ● | Truyền hằng trong khối cơ bản (gấp + truyền nhiều bước; giữ biến nguồn có thể sống, xóa biến tạm chết) | 13 | q10, q15, tl2 |
| 17 ● | Copy propagation trong khối cơ bản và điều kiện cả hai vế không bị gán lại | 14 | q05, q11, q17, tl2 |
| 18 ● | Đồ thị dòng điều khiển (CFG): đỉnh là khối cơ bản, cung có hướng biểu diễn nhảy có/không điều kiện và rơi tuần tự | 3, 15, 18 | q12, tl1 |
| 19 ● | Tính phối hợp dây chuyền trên CFG: một phép tối ưu tạo ra cơ hội cho phép tối ưu khác | 15, 25–32 | q15, q18, q24, tl3 |
| 20 ● | CSE toàn cục trên CFG (Quick Sort `B1..B6`): sẵn có trên mọi đường đi, ảnh hưởng của ghi mảng `a[t] = ...` | 25–30 | q18, q21, q23, tl3 |
| 21 ● | Copy propagation & loại mã chết liên khối trên CFG (Quick Sort `B5, B6`) | 31–32 | q18, q23, tl3 |
| 22 ● | Giảm chi phí phép nhân trong vòng lặp & loại biến cảm ứng (Quick Sort `B1–B4`, bắt & sửa lỗi `B4` tr.34) | 33–34 | q19, q20, q24, tl3 |

## 2. Kết quả đo

### 2.1 Các chỉ số
| Chỉ số | Kết quả | Nhận xét |
|---|---|---|
| Phủ mục tiêu (6 MT) | **6/6 = 100%** | Mỗi MT có 3–6 câu chính (xem bảng 4.2 blueprint) |
| Phủ đơn vị kiến thức **lõi** | **21/21 = 100%** | Không bỏ sót ý lõi nào |
| Phủ toàn bộ ý | **22/22 = 100%** | Ý phụ 5 (4 xu hướng peephole) cũng được phủ qua q08, q14 |
| Phủ hiểu sai (28 lỗi trong ngân hàng nhiễu) | **28/28 = 100%** | Bảng 2.3 |
| Lý thuyết / tính toán & lần vết | **8 / 16** (33% / 67%) | + 3 bài tự luận đều thuộc tính toán & tối ưu mã |
| Câu tính toán mức Hiểu (một bước) | **4** (q09, q10, q11, q12) | Có bước đệm mức 2 trước khi sang mức 3 trên ví dụ mới |
| Câu Phân tích / Đánh giá / Sáng tạo | q20, q21 / q22, q23 / q24 | Đủ cả 3 mức nhận thức bậc cao |

### 2.2 Độ phủ lớp đầu vào của từng kỹ năng / thuật toán
| Kỹ năng | Lớp tình huống | Câu |
|---|---|---|
| Tối ưu cục bộ (peephole) | Gấp hằng + truyền hằng · mã không đến được (không nhãn vs có nhãn) · rút gọn `goto` (còn vs hết đường tới `L1`) · giản lược đại số (`x*1` vs `u := a*1` vs `x*0`) · giảm chi phí lũy thừa 2 (`*2`, `*4`) · mã chết sau truyền hằng | q08, q14, q22 · q07, q14 · q07, q22, q24 · q07, q08, q14, q23, tl2 · q08, q14, q23, tl2 · q07, q10, q14, q15 |
| Chia khối cơ bản & CFG | Leader quy tắc (i) · chỉ (ii) · chỉ (iii) · đồng thời (ii)+(iii) · lệnh `if ... goto` KHÔNG phải leader · khối chỉ gồm 1 lệnh (`B4`) · khối kết thúc `goto` không điều kiện (không có cung rơi xuống) | q04, q13, tl1 · q13, tl1 · q09, q13, tl1 · q13, tl1 · q04, q13 · q09, q13, tl1 · q12, tl1 |
| CSE cục bộ & toàn cục | CSE hợp lệ trong khối · CSE bị chặn do gán lại toán hạng ở giữa (nhưng trước đó vẫn hợp lệ) · CSE toàn cục hội tụ cả 2 nhánh đều có · CSE toàn cục bị chặn do 1 nhánh không tính hoặc có sửa biến · CSE toàn cục bị chặn do ghi mảng `a[...]` trên đường đi | q16, q24, tl1, tl2 · q16, q23, tl2 · q18, tl3 · q21(c), q23 · q21(a) |
| Truyền hằng & Copy propagation | Truyền hằng dây chuyền + chỉ xóa biến tạm chết · Copy hợp lệ trong khối & liên khối · Copy bị chặn do vế phải bị gán lại · lệnh sao chép chưa xóa được vì còn lần dùng sau | q10, q15, tl2 · q11, q17, q18, q23, tl2, tl3 · q11, q17 · q17 |
| Giảm chi phí vòng lặp & Biến cảm ứng | Đổi nhân bước hằng (`4*i`, `8*k`) thành cộng + đổi cận điều kiện (`t1 < 80`, `t1 < 4*n`, `t2 >= t4`) · lỗi quên sửa điều kiện nhảy (tr.34) · lỗi quên nhân cận · lỗi đảo thứ tự tăng bước trước đọc mảng | q19, q20(b,c), q24, tl3 · q19, q20(a) · q19 · q19 |

### 2.3 Độ phủ hiểu sai (28 lỗi, gom theo chủ đề mục 7 blueprint)
| Lỗi | Câu bắt | Lỗi | Câu bắt |
|---|---|---|---|
| Cho phép tối ưu sai kết quả ở trường hợp biên | q01, q20 | Xóa hẳn `u := a * 1` hoặc `w := p - 0` khi khác biến | q14 |
| Đòi nhanh hơn mọi trường hợp xấu nhất (không phải TB) | q01 | Nhầm nhân `4` với dịch trái `<< 4` thay vì `<< 2` | q14, q23 |
| Tưởng tối ưu mã đích dễ hơn mã trung gian | q02 | Cho phép dòng điều khiển nhảy vào giữa khối cơ bản | q04 |
| Tưởng trình biên dịch tự đổi giải thuật ở mã nguồn | q02 | Tưởng chính lệnh `if ... goto` luôn là leader | q04, q09, q13 |
| Tưởng peephole không dùng được cho mã đích | q02 | Quên quy tắc (iii) sau `if ... goto` (gộp nhầm khối) | q09, q13 |
| Tưởng khối cơ bản là mức tổng quát nhất / đỉnh CFG là lệnh | q02, q06 | Nối cung `Bi → Bi+1` sau `goto` không điều kiện (`B5→B6`) | q12, tl1 |
| Tưởng peephole chỉ duyệt 1 lượt là xong hết | q03, q15, q24 | Vẫn CSE dù toán hạng đã bị gán lại ở giữa | q16, q23 |
| Gán nhầm biến đích (lỗi tr.6 `x := 64`) | q22 | Tưởng sửa biến ở sau vô hiệu hóa luôn CSE ở trước | q16 |
| Xóa luôn biến nguồn `i = 4` khi chưa biết còn sống không | q10 | CSE ở khối hội tụ khi chỉ 1 nhánh tính biểu thức | q21, q23 |
| Đánh đồng mã không đến được với mã chết | q07 | Thay `a[t1]` bằng `v` ở `B6` bỏ qua ghi mảng ở `B5` | q21 |
| Xóa lệnh sau `goto` dù có nhãn nhảy tới | q07, q14 | Copy prop sau khi vế phải `y` đã bị gán lại | q11, q17 |
| Chép điều kiện sai tr.6 ("không còn lệnh sau `L2`") | q07, q22 | Nhầm Copy propagation với CSE / Constant propagation | q05 |
| Xóa `L1: goto L2` khi vẫn còn lệnh nhảy khác tới `L1` | q07, q22 | Xóa `i=i+1`/`k=k+1` quên sửa điều kiện nhảy (lỗi tr.34) | q19, q20 |
| Xóa hẳn `x := x * 0` / `w := v * 0` như `x := x * 1` | q07, q23 | Quên nhân cận (`t1 < 10`) / tăng trước đọc / gộp 3AC | q19, q24 |

### 2.4 Bảng Anderson–Krathwohl (24 câu trắc nghiệm)
| Loại tri thức | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo | Tổng |
|---|---|---|---|---|---|---|---|
| F Sự kiện | q01, q02, q04 | | | | | | 3 |
| C Khái niệm | q03, q05 | q06, q07, q08 | | | | | 5 |
| P Quy trình | | q09, q10, q11, q12 | q13–q19 | q20, q21 | q22, q23 | q24 | 16 |
| Tổng | 5 | 7 | 7 | 2 | 2 | 1 | 24 |

Ghi chú: Cả 3 bài tự luận đều thuộc P (`tl1`, `tl2`: Vận dụng; `tl3`: Vận dụng + Phân tích).

## 3. Trả lời ba câu hỏi
1. **Đã phủ toàn bộ kiến thức chưa?** Phủ 21/21 ý lõi (100%) và 22/22 tổng số ý của 34 trang slide; không bỏ sót kỹ thuật hay ví dụ cốt lõi nào.
2. **Đủ lý thuyết và tính toán chưa?** 8 câu lý thuyết (33%) bao gọn phần mở đầu, 3 mức độ, phân biệt tên kỹ thuật và khái niệm khối cơ bản; 16 câu tính toán/lần vết (67%) + 3 bài tự luận dồn trọng tâm vào thực hành chia khối, dựng CFG, CSE, truyền hằng, copy propagation, giảm chi phí và kiểm tra bảo toàn ngữ nghĩa.
3. **Có đi từ dễ đến khó chưa?** Có, theo bảng 4.3 của blueprint: mọi mạch kỹ năng đều đi từ mức 2 (1 bước trên ví dụ slide: `q09–q12`) → mức 3 (làm trọn trên ví dụ mới: `q13–q19`) → mức 4 (bắt lỗi slide tr.6/tr.34, phân tích an toàn ghi mảng, thiết kế chuỗi tối ưu: `q20–q24`) → tự luận (`tl1–tl3`).

## 4. Giới hạn
- Tỉ lệ % phụ thuộc cách tách 22 ý ở mục 1 nên danh sách ý cần bạn soát cùng blueprint.
- Phân bổ câu hỏi theo trọng số thi cuối kỳ (dồn vào chia khối cơ bản, CSE, copy propagation và kiểm tra tính tương đương) là **suy luận từ cấu trúc slide** (không phải thông tin chính thức của môn học).
- Phủ 100% chỉ bảo đảm không bỏ sót kiến thức hay lỗi hiểu sai, chưa thay thế việc rà chất lượng diễn đạt và chạy kiểm đáp án bằng `web/tools/check-ch12.js` ở bước viết nội dung.
