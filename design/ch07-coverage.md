# Đo độ phủ bài tập Bài 7 (so với blueprint 36 câu + 6 tự luận)

Ngày: 16/12/2026. Đối tượng đo: danh sách câu ở mục 5 của [ch07.md](ch07.md). Phương pháp như [ch03-coverage.md](ch03-coverage.md) mục 1. Việc tách ý và gán câu do Claude làm, **cần bạn soát lại**.

Khác với Bài 3, lần này đo **ngay khi soạn** (không soạn bản 24 câu rồi mới bổ sung), nên bảng dưới là kết quả của bản blueprint đã duyệt.

## 1. Đơn vị kiến thức (33 ý, tách từ 30 trang)
Ý **lõi** ●, ý **phụ** ○.

| # | Ý | Tr. | Câu phủ |
|---|---|---|---|
| 1 ○ | Quay lui: chọn sản xuất, thử, quay lui khi không khớp | 2–3 | q07 |
| 2 ● | Câu hỏi then chốt: với A và ký hiệu xem trước t, chọn sản xuất nào | 3 | q07, q10 |
| 3 ● | Tiền định: đoán trước bằng xem trước token, không quay lui | 4, 17 | q07, q18 |
| 4 ● | Nghĩa của LL(k) | 4 | q01 |
| 5 ○ | Thực tế dùng LL(1); KPL, PL/0, Pascal-S là LL(1) | 4, 17 | q35 (gián tiếp) |
| 6 ● | Thành phần: stack, bảng M, băng vào, chương trình phân tích | 5, 16, 26 | q02 |
| 7 ● | Hai điều kiện văn phạm: không đệ quy trái, không tiền tố chung | 5 | q03, q08, q10 |
| 8 ● | Định nghĩa đệ quy trái A ⇒⁺ Aα; trực tiếp / gián tiếp | 6 | q09, q34 |
| 9 ● | Công thức khử đệ quy trái trực tiếp tổng quát | 7 | q19, q30, q31, tl4 |
| 10 ● | Chỉ khử trực tiếp là chưa đủ (gián tiếp) | 8 | q09, q34 |
| 11 ○ | Giải thuật khử đệ quy trái tổng quát (tr.8 nói ngoài phạm vi) | 9 | thẻ K2 (không ra câu, đã chốt) |
| 12 ● | Ví dụ E/T/F sau khử đệ quy trái | 10 | q12, q28, tl3 |
| 13 ● | Vì sao cần nhân tử trái | 11–13 | q10 |
| 14 ● | Giải thuật nhân tử trái tổng quát (α, βᵢ, γⱼ) | 12, 14 | q11, q20, q21, q30 |
| 15 ● | Ví dụ if–then–else → S' → else S \| ε | 15 | q32 |
| 16 ○ | IfSt/ElseSt của KPL; else thuộc if gần nhất | 15 | q32 |
| 17 ● | Hành động quyết định bởi (đỉnh stack, ký hiệu đang xét); 4 loại hành động | 18 | q06 |
| 18 ● | M[X, a]: thay X bằng vế phải | 19 | q04, q16 |
| 19 ● | `$` = EOF, `#` = đáy stack; M[a, a] = push; M[#, $] = accept | 19 | q04, q06, q17 |
| 20 ● | Ô lỗi và thông báo lỗi | 20–21 | q14, q36, tl6 |
| 21 ● | 6 bước dựng bảng | 22 | q25, tl2 |
| 22 ● | Bước 3: ε ∈ FIRST(α) → điền theo FOLLOW(A) | 22 | q15, q31, q32 |
| 23 ● | Ghi vết: thay vế phải, ký hiệu đầu lên đỉnh | 23, 30 | q16, q26, tl3 |
| 24 ● | Hoạt động 3 trường hợp (nhận, khớp, tra bảng/lỗi) | 27 | q06, q27, q28 |
| 25 ● | FIRST của ký hiệu kết thúc; X → ε | 24 | q05, q12 |
| 26 ● | FIRST(Y₁…Yₙ): lan qua ký hiệu rỗng được | 24 | q22, q29, tl1 |
| 27 ● | FIRST của xâu α | 24 | q12, q22, q29 |
| 28 ● | FOLLOW(S) chứa `$` | 25 | q23, q24, q33 |
| 29 ● | FOLLOW quy tắc 2: FIRST(β)\{ε} | 25 | q13, q23 |
| 30 ● | FOLLOW quy tắc 3: B cuối hoặc β rỗng được | 25 | q13, q23, q24 |
| 31 ● | Ví dụ E/T/F: FIRST, FOLLOW, bảng | 28–29 | q12, q15, q28, q33 |
| 32 ● | Vết `id*id` có sản xuất ε | 30 | q16, tl3 |
| 33 ○ | Ô ≥ 2 sản xuất ⇒ không LL(1) (điều kiện hình thức ở Bài 8) | 20, 22 | q18, q32, q34, tl5 |

## 2. Kết quả đo

### 2.1 Các chỉ số
| Chỉ số | Kết quả | Nhận xét |
|---|---|---|
| Phủ mục tiêu (8 MT) | **8/8** | MT5 (FOLLOW) ít câu riêng nhất (3) nhưng có thêm q24, q33, tl1 |
| Phủ đơn vị kiến thức lõi | **28/28 = 100%** | |
| Phủ toàn bộ ý | **32/33 = 97%** | Ý 11 chỉ nêu trong thẻ, không ra câu (đã chốt) |
| Phủ hiểu sai (28 lỗi trong ngân hàng nhiễu) | **28/28** | bảng 2.3 |
| Lý thuyết / tính toán | **12 / 24** (33% / 67%) | Bài chủ yếu là thuật toán |
| Câu tính toán mức Nhớ/Hiểu | **7** (q11–q16, q06) | mỗi kỹ năng có câu một bước |
| Câu Phân tích / Đánh giá / Sáng tạo | q32, q34 / q33 / q35, tl5 | |

### 2.2 Độ phủ lớp tình huống của từng thuật toán
| Thuật toán | Lớp tình huống | Câu |
|---|---|---|
| Khử đệ quy trái | nhiều α · nhiều ký hiệu cùng lúc · kết hợp nhân tử trái · ẩn qua ε · gián tiếp (nhận biết) | q19, q30, q31, tl4 · q19 · q30 · q34 · q09 |
| Nhân tử trái | có γ · tiền tố nhiều ký hiệu · lồng nhau (lặp cho A') · có nhánh β = ε · sau khi nhân tử vẫn xung đột | q11, q21 · q11 · q21 · q20, q35, tl4 · q32 |
| FIRST | ký hiệu kết thúc · vế phải bắt đầu bằng kết thúc · ε lan qua 1 ký hiệu · ε lan qua nhiều ký hiệu · cả vế phải rỗng được | q12 · q12 · q13, q22 · q29, tl1 · q22 (FIRST(AB)), tl1 |
| FOLLOW | ký hiệu đầu (`$`) · quy tắc 2 · quy tắc 3 do B cuối · quy tắc 3 do β rỗng được · dây chuyền nhiều tầng | q23 · q13, q23 · q23 · q23, q24 · tl1, q33 |
| Bảng M | không có ε · có ε · xung đột do tiền tố/ε (if–else) · xung đột do đệ quy trái ẩn · xung đột rồi sửa | q14 · q15, q25 · q32 · q34 · tl5 |
| Vết | đoán nhận không ε · đoán nhận có ε · lỗi ở ô bảng · lỗi do thiếu ký hiệu kết thúc (M[b, $]) · ngoặc lồng | q26 (slide tr.23) · q31, tl3, tl4 · q28, q36, tl6 · q27 · tl3 |

### 2.3 Độ phủ hiểu sai (28 lỗi, gom theo chủ đề của mục 7 blueprint)
| Lỗi | Câu bắt | Lỗi | Câu bắt |
|---|---|---|---|
| L2 = left recursion / LR | q01 | FIRST: dừng ở Y₁ rỗng được | q29 |
| k = số lần quay lui | q01 | FIRST: quên bỏ ε | q12, q22 |
| LL(1) cấm ε | q03 | FIRST: thêm ε sai | q24, q29 |
| Chỉ cần không đệ quy trái | q10, q32 | FIRST((E)) = FIRST(E) | q12, q33 |
| Biến đổi xong luôn LL(1) | q32, q34 | FOLLOW chứa ε | q05, q33 |
| Chỉ A → Aα mới đệ quy trái | q09, q34 | Quên `$` ∈ FOLLOW(S) | q23 |
| ⇒* thay cho ⇒⁺ | q09 | Giữ ε của FIRST(β) | q13 |
| Tiền tố không dài nhất | q20, q21 | Quên quy tắc 3 | q23, q33 |
| Đưa γ vào A' | q11, q20 | Luôn thêm `$` | q24 |
| Quên ε khi vế phải = α | q20 | Đảo hàng/cột bảng | q04 |
| Không lặp cho A' | q21 | Cột ε / mọi ô trống | q15 |
| Nhầm với khử đệ quy trái | q30 | Ô 2 sản xuất: chọn cái đầu / quay lui | q18 |
| push = đẩy thêm | q17 | Đẩy ngược / mất phần dưới stack | q16 |
| Nhận khi chỉ hết xâu | q06, q27 | Gặp lỗi thì thử sản xuất khác / chỉ báo lỗi ở cuối | q18, q36 |

### 2.4 Bảng Anderson–Krathwohl (36 câu trắc nghiệm)
| Loại tri thức | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo | Tổng |
|---|---|---|---|---|---|---|---|
| F Sự kiện | q01, q02, q04, q05 | | | | | | 4 |
| C Khái niệm | q03 | q07, q08, q09, q10, q17, q18 | | q34 (a, b) | | | 8 |
| P Quy trình | q06 | q11–q16 | q19–q30 | q31, q32, q36 | q33 | q35 | 24 |
| Tổng | 6 | 12 | 12 | 4 | 1 | 1 | 36 |

Sáu bài tự luận đều thuộc P (tl1–tl4, tl6: Vận dụng; tl5: Phân tích + Sáng tạo).

## 3. Trả lời ba câu hỏi
1. **Đã phủ toàn bộ kiến thức chưa?** Phủ 100% ý lõi; ý phụ 11 (giải thuật tr.9) chỉ nêu trong thẻ K2, không ra câu (đã chốt).
2. **Đủ lý thuyết và tính toán chưa?** Lý thuyết 12 câu là đủ cho phần ý tưởng ít ỏi của slide (tr.2–5, 16–19); tính toán 24 câu + 6 tự luận, mỗi kỹ năng có câu một bước, câu làm trọn và câu nhiều bước.
3. **Có đi từ dễ đến khó chưa?** Có, theo bảng 4.3 của blueprint: mọi kỹ năng đều đi mức 2 → 3 → 4 → tự luận.

## 4. Giới hạn
- Như Bài 3: % phụ thuộc cách tách ý; 33 ý ở mục 1 cần bạn soát.
- Chưa có trọng số theo khả năng ra thi; theo [docs/04](../docs/04-content-priorities.md), đề tự luận nhiều khả năng rơi vào FIRST/FOLLOW, bảng M và vết (suy luận, không phải thông tin chính thức), nên phần này được nhiều câu nhất.
