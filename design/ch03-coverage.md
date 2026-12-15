# Đo độ phủ bài tập Bài 3 (so với blueprint 24 câu + 3 tự luận)

Ngày: 15/12/2026. Đối tượng đo: danh sách câu ở mục 5 của [ch03.md](ch03.md). Việc gán câu vào đơn vị kiến thức do Claude làm, **cần bạn soát lại**.

## 1. Phương pháp: mượn các khái niệm đo độ phủ trong kiểm thử
| Trong kiểm thử | Bản tương ứng trong giáo dục | Câu hỏi trả lời |
|---|---|---|
| Ma trận truy vết yêu cầu (RTM) | **Ma trận đặc tả đề** (table of specifications) | Mỗi mục tiêu có câu kiểm tra chưa? |
| Statement coverage | **Độ phủ đơn vị kiến thức**: tách slide thành các ý nhỏ, đếm % ý có ≥ 1 câu | Có ý nào trên slide bị bỏ sót? |
| Phân lớp tương đương, giá trị biên | **Độ phủ lớp tình huống** của mỗi thuật toán (vd khử đệ quy trái có nhiều β, β = ε) | Đã luyện đủ các kiểu đầu vào chưa? |
| Mutation score | **Độ phủ hiểu sai**: % lỗi hiểu sai trong ngân hàng nhiễu có câu "bắt" được | Câu hỏi có phát hiện được người hiểu sai? |
| Ma trận chức năng × mức kiểm thử | **Bảng phân loại Anderson–Krathwohl** (Bloom chỉnh sửa): loại tri thức × quá trình nhận thức | Đủ lý thuyết lẫn tính toán, từ dễ đến khó chưa? |

Loại tri thức theo Anderson–Krathwohl: **F** sự kiện (định nghĩa, tên gọi), **C** khái niệm (quan hệ, phân loại, giải thích), **P** quy trình (thuật toán, tính tay). "Lý thuyết" = F + C, "tính toán" = P.

## 2. Đơn vị kiến thức (31 ý, tách từ 25 trang)
Ý **lõi** đánh dấu ●, ý **phụ** (ví dụ minh hoạ, nội dung bài khác dạy kỹ hơn) đánh dấu ○.

| # | Ý | Tr. | Câu phủ |
|---|---|---|---|
| 1 ○ | Phân tích cú pháp = kiểm tra xâu có sinh từ văn phạm không | 2 | — |
| 2 ○ | Ký hiệu: đối tượng cơ bản, không định nghĩa hình thức | 3 | — |
| 3 ● | Bảng chữ: tập hữu hạn, không rỗng | 3–4 | q01 |
| 4 ● | Xâu: dãy **hữu hạn** ký hiệu trên Σ | 5 | — |
| 5 ● | Xâu rỗng ε | 5 | q02, q07 |
| 6 ● | Ngôn ngữ: tập các xâu (có thể vô hạn) | 6 | q07 |
| 7 ● | Bốn lớp Chomsky | 7 | q08 |
| 8 ● | Quan hệ bao hàm | 7 | q08 |
| 9 ○ | Ví dụ ứng dụng của từng lớp | 7 | q03 |
| 10 ● | Biểu diễn phải hữu hạn; sản sinh (văn phạm) khác đoán nhận (ôtômat) | 8 | — |
| 11 ● | Bảng lớp ↔ công cụ sản sinh ↔ công cụ đoán nhận | 9 | q03, q04 |
| 12 ○ | Ký pháp BNF `::=` (bài 4 dạy kỹ) | 10–11 | — |
| 13 ● | G = (Σ, Δ, P, S) | 12 | q05, q09 |
| 14 ● | Luật α → β: α có ≥ 1 ký hiệu không kết thúc, β có thể rỗng | 12 | q10 |
| 15 ● | Phi ngữ cảnh: vế trái đúng 1 ký hiệu không kết thúc | 12 | q10 |
| 16 ● | Quy ước viết (hoa/thường, gộp `\|`) | 13 | q09 |
| 17 ● | Thuật toán sinh xâu (lặp đến khi chỉ còn ký hiệu kết thúc) | 14 | — |
| 18 ● | Một bước suy dẫn; được thay ký hiệu không kết thúc bất kỳ | 16 | q11, q15 |
| 19 ● | Xâu thuộc L(G) khi suy dẫn được từ S | 14 | q16 |
| 20 ● | Suy dẫn trái / phải | 17 | q11, q15, q17, q20, tl1 |
| 21 ● | 5 tính chất cây suy dẫn | 18 | q06 |
| 22 ● | Dựng cây cho một xâu (có ε) | 19 | q17, tl1, tl2 |
| 23 ● | Định nghĩa nhập nhằng | 20 | q13, q20, q24 |
| 24 ● | Chứng minh nhập nhằng bằng 2 cây | 20 | q20, q22, q24, tl2 |
| 25 ● | Khử nhập nhằng bằng phân tầng để bảo đảm ưu tiên | 21 | q14, q22 |
| 26 ● | Định nghĩa đệ quy X ⇒* ω₁Xω₂ | 22 | — |
| 27 ○ | Đệ quy dùng để biểu diễn lặp / lồng nhau | 22 | — |
| 28 ● | Đệ quy trái / phải / giữa | 22 | q12 |
| 29 ● | Đệ quy trực tiếp / gián tiếp | 22 | q23 |
| 30 ● | Công thức khử đệ quy trái | 23–24 | q18, q19, q21, q22, q23, q24, tl3 |
| 31 ● | Khử cho văn phạm nhiều ký hiệu (E/T/F) | 25 | q21, q22, tl3 |

## 3. Kết quả đo

### 3.1 Các chỉ số
| Chỉ số | Kết quả | Nhận xét |
|---|---|---|
| Phủ mục tiêu (8 MT) | **8/8 = 100%** | Nhưng MT5 (cây) chỉ có 1 câu riêng |
| Phủ đơn vị kiến thức (tất cả) | **23/31 = 74%** | |
| Phủ đơn vị kiến thức **lõi** | **22/26 = 85%** | Thiếu ý 4, 10, 17, 26 |
| Phủ hiểu sai (23 lỗi trong ngân hàng nhiễu) | **21/23 = 91%** | Thiếu: "vế phải không được rỗng"; "chỉ nối A' sau β₁" |
| Phủ lớp tình huống khử đệ quy trái (6 lớp) | **4/6** | Thiếu: nhiều β; β = ε |

Lớp tình huống khử đệ quy trái: nhiều α ✓ (q18, q19) · nhiều β ✗ · β = ε ✗ · nhiều ký hiệu cùng đệ quy ✓ (q22, tl3) · gián tiếp ✓ (q23) · phát hiện lời giải sai ✓ (q21).

### 3.2 Bảng Anderson–Krathwohl (24 câu trắc nghiệm)
| Loại tri thức | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo | Tổng |
|---|---|---|---|---|---|---|---|
| F Sự kiện | q01–q05 | | | | | | 5 |
| C Khái niệm | q06 | q07–q14 | | q23 | | | 10 |
| P Quy trình (tính toán) | **—** | **—** | q15–q20 | q22, q24 | q21 | **—** | 9 |
| Tổng | 6 | 8 | 6 | 3 | 1 | 0 | 24 |

Ba bài tự luận đều thuộc P (tl1, tl3: Vận dụng; tl2: Phân tích).

### 3.3 Trả lời ba câu hỏi
1. **Đã phủ toàn bộ kiến thức chưa?** Chưa. Phủ 85% ý lõi; còn thiếu 4 ý: xâu là dãy hữu hạn, sản sinh khác đoán nhận, thuật toán sinh xâu, định nghĩa đệ quy ⇒*.
2. **Đủ lý thuyết và tính toán chưa?** Lý thuyết 15 câu (62%), tính toán 9 câu (38%) + 3 tự luận. Với bài có ba thuật toán tính tay, phần tính toán hơi ít.
3. **Có đi từ dễ đến khó chưa?** Tổng thể thì có, nhưng **trong mạch tính toán thì không**: câu tính toán nhảy thẳng vào mức Vận dụng, không có câu tính toán mức dễ (làm 1 bước suy dẫn, đọc cây ra xâu, xác định α và β). Ngoài ra không có câu mức **Sáng tạo** (tự viết văn phạm).

## 4. Đề xuất bổ sung 10 câu + 2 tự luận (lấp đúng các lỗ hổng trên)
**Đã gộp vào [ch03.md](ch03.md)** (15/12/2026) với mã mới: n1 → q25, n2 → q26, n3 → q27, n4 → q28, n5 → q29, n6 → q30, n7 → q31, n8 → q32, n9 → q33, n10 → q34. Khi gộp, n1 và n6 đổi từ single sang multi để bớt câu single (17 → 15).
| ID | Mức | Loại | Tri thức | Ý tưởng | Lấp lỗ hổng |
|---|---|---|---|---|---|
| n1 | 1 | single | F | Xâu là dãy hữu hạn; ngôn ngữ có thể là tập vô hạn | ý 4 |
| n2 | 1 | single | C | Văn phạm là công cụ sản sinh, ôtômat là công cụ đoán nhận; biểu diễn phải hữu hạn | ý 10 |
| n3 | 2 | single | **P** | Cho dạng câu và một luật: kết quả sau 1 bước suy dẫn? Khi nào thuật toán sinh xâu dừng? | ý 17, câu tính toán mức dễ |
| n4 | 2 | single | **P** | Đọc một cây suy dẫn: xâu sinh ra là gì, đã dùng những luật nào | ý 21–22, câu tính toán mức dễ |
| n5 | 2 | table | **P** | Với A → Aa \| Ab \| c \| d: chỉ ra các α và β | bước đệm cho khử đệ quy trái |
| n6 | 2 | single | C | Định nghĩa đệ quy ⇒*: nhận ra luật đệ quy qua 2 bước suy dẫn; công dụng biểu diễn lặp/lồng nhau | ý 26, 27 |
| n7 | 3 | single | P | Khử đệ quy trái khi có **nhiều β**: A → Aa \| b \| c | lớp "nhiều β", lỗi "chỉ nối A' sau β₁" |
| n8 | 3 | cloze | P | Khử đệ quy trái khi **β = ε**: A → Ab \| ε | lớp biên "β = ε" |
| n9 | 3 | single | P | S → aSb \| ε sinh ngôn ngữ nào? | ý 19 (thêm độ sâu) |
| n10 | 4 | scenario | P | Mở rộng văn phạm E/T/F thêm `-` và `/` sao cho không nhập nhằng, đúng ưu tiên | mức **Sáng tạo** |
| tl4 | — | tự luận | P | Khử đệ quy trái có nhiều β và β = ε | luyện tay hai lớp mới |
| tl5 | — | tự luận | P | Chứng minh S → aS \| Sa \| a nhập nhằng; sau khi khử đệ quy trái thì kiểm tra lại | nhập nhằng trên văn phạm khác slide |

Kèm theo: thêm nhiễu "vế phải không được rỗng" vào q10, nhờ đó độ phủ hiểu sai lên 23/23.

### Sau khi bổ sung (34 câu + 5 tự luận)
| Chỉ số | Trước | Sau |
|---|---|---|
| Phủ ý lõi | 22/26 (85%) | **26/26 (100%)** |
| Phủ toàn bộ ý | 23/31 (74%) | **28/31 (90%)**. Còn thiếu ý 1, 2, 12: đều là ý phụ, ý 12 để bài 4 |
| Phủ hiểu sai | 21/23 | **23/23** |
| Lớp tình huống khử đệ quy trái | 4/6 | **6/6** |
| Lý thuyết / tính toán | 15 / 9 | **18 / 16** (53% / 47%) |
| Câu tính toán ở mức Nhớ/Hiểu | 0 | **3** |
| Câu mức Sáng tạo | 0 | **1** |
| Theo mức 1 / 2 / 3 / 4 | 6 / 8 / 6 / 4 | **8 / 12 / 9 / 5** |

**Điều chỉnh so với đề xuất trước:** trước đó mình đề xuất 34 câu, dồn phần thêm vào mức 3–4 để luyện tay. Kết quả đo cho thấy lỗ hổng thật nằm ở **câu tính toán mức dễ** và một số ý lý thuyết, nên phần thêm được chia lại như bảng trên. Tổng vẫn là 34 câu + 5 tự luận.

## 5. Giới hạn của cách đo
- Con số % phụ thuộc vào cách tách ý: tách nhỏ hay to thì % thay đổi, giống line coverage khác branch coverage. Danh sách 31 ý ở mục 2 nên được bạn soát.
- Phủ 100% không có nghĩa là học xong, cũng như test phủ 100% vẫn có thể còn bug. Chỉ số chỉ cho biết **không còn chỗ trống**, không đo được chất lượng từng câu.
- Các ý được tính ngang nhau; chưa có trọng số theo khả năng ra thi, vì slide không ghi trọng số.
- Chưa đo được phần tự luận theo từng bước của lời giải, chỉ đo theo cả bài.
