# Đo độ phủ bài tập Bài 8 (so với blueprint 30 câu + 4 tự luận)

Ngày: 16/12/2026. Đối tượng đo: danh sách câu ở mục 5 của [ch08.md](ch08.md). Phương pháp theo [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 3 (đo ngay khi soạn blueprint, tương tự Bài 7). Việc tách ý và gán câu do AI thực hiện, **cần bạn soát lại** cùng blueprint.

## 1. Đơn vị kiến thức (23 ý, tách từ 21 trang)
Ý **lõi** ●, ý **phụ** ○.

| # | Ý | Tr. | Câu phủ |
|---|---|---|---|
| 1 ● | Phân cấp các lớp văn phạm phi ngữ cảnh (`LL(0) ⊂ LL(1) ⊂ LL(k)`, `LR(0) ⊂ SLR ⊂ LALR(1) ⊂ LR(1) ⊂ LR(k)`, `LL(1) ⊂ LR(1)`, `LL(k) ⊂ LR(k)`) | 2 | q01 |
| 2 ● | Khái niệm ngôn ngữ `LL(k)`: xem trước `k` ký hiệu trên xâu vào; phân biệt ngôn ngữ `LL(k)` với văn phạm `LL(k)` | 3 | q01, q08, q26, q27 |
| 3 ● | Định nghĩa `FIRST_k(α)`: `k` ký hiệu kết thúc trái nhất, kể cả xâu kết thúc ngắn hơn `k` và `ε` | 4–5 | q02, q06, q16, tl3 |
| 4 ● | Định nghĩa `FOLLOW_k(α)`: `k` ký hiệu kết thúc đầu tiên tiếp sau `α` (`S ⇒* β α δ`, `x ∈ FIRST_k(δ)`) | 6–7 | q07, q17, tl3 |
| 5 ● | Trường hợp đặc biệt `FOLLOW₁(A)` chứa `$` khi `S ⇒* β A` (và bắt lỗi tr.6 ghi `= {$}`) | 6–7 | q07, q29 |
| 6 ● | Định nghĩa hình thức văn phạm `LL(k)` bằng cặp suy dẫn trái (`FIRST_k(Z₁) = FIRST_k(Z₂) ⇒ β₁ = β₂`) | 8 | q08, q27 |
| 7 ● | Tính chất: mọi văn phạm `LL(k)` không nhập nhằng và không đệ quy trái (và chiều đảo sai) | 8 | q03, q27 |
| 8 ○ | Ví dụ văn phạm `S → a A S \| b`, `A → b S A \| a` là `LL(1)` | 9 | q06, q07, q09 |
| 9 ● | Văn phạm `LL(1)` đơn giản: `A → a₁α₁ \| … \| aₙαₙ` với `aᵢ ∈ Σ`, `aᵢ ≠ aⱼ` (`i ≠ j`) | 10 | q09, q21, tl1 |
| 10 ● | Định lý `LL(1)` – điều kiện 1: `FIRST₁(αᵢ) ∩ FIRST₁(αⱼ) = ∅` (`i ≠ j`), kể cả hai nhánh cùng `⇒* ε` | 11 | q04, q10, q18, q20, tl1, tl2 |
| 11 ● | Định lý `LL(1)` – điều kiện 2: nếu `αᵢ ⇒* ε` (trực tiếp hoặc gián tiếp) thì `FIRST₁(αⱼ) ∩ FOLLOW₁(A) = ∅` (`j ≠ i`) | 11 | q04, q18, q19, q20, q26, q29, tl1, tl2 |
| 12 ● | Liên hệ Định lý `LL(1)` với xung đột ô trên bảng phân tích `M` (Bài 7) | 11 | q26, tl2 |
| 13 ● | Kiểm tra `LL(1)` trên `<Block>` của KPL (VP02–03: không có `ε`, chỉ cần đk 1) | 12 | q11 |
| 14 ● | Kiểm tra `LL(1)` trên `<Statement>` của KPL (VP49–55: có `ε`, kiểm với `FOLLOW = {;, END, ELSE}`) | 13 | q12 |
| 15 ● | Sản xuất KPL vi phạm `LL(1)`: `<AssignSt>` (VP56–57) và `Factor` (VP86–89) trùng `TK_IDENT` | 14 | q13, q28, tl4 |
| 16 ● | Biến đổi thích hợp `<AssignSt>` và `Factor` đạt `LL(2)` (và nhân tử trái đạt `LL(1)`) | 14 | q15, q25, q28, tl4 |
| 17 ● | Điều kiện `LL(1)` trên sơ đồ cú pháp – ý 1: lối rẽ có các nhánh bắt đầu bằng tập kết thúc rời nhau (khai triển không kết thúc) | 15 | q05, q14, q30 |
| 18 ● | Điều kiện `LL(1)` trên sơ đồ cú pháp – ý 2: nếu có đường rỗng thì `FOLLOW` rời với ký hiệu đầu các nhánh | 15 | q05, q14, q23, q30 |
| 19 ● | Các sơ đồ KPL thỏa `LL(1)`: `constant` (đường rỗng nội bộ `+ / - / ε`), `type` (khai triển `basictype`), `basictype` | 16 | q14, q15 |
| 20 ● | Sơ đồ `statement` gốc vi phạm `LL(1)` ở `assignst` → gom `assignst` để lối rẽ ngoài thỏa `LL(1)` (kèm phân tích nhánh `ELSE` trong `ifst`) | 17–18 | q15, q30 |
| 21 ● | Sơ đồ `assignst` sau biến đổi tường minh thỏa `LL(2)` (`IDENT (.` vs `IDENT :=`) | 19 | q15, tl4 |
| 22 ● | Nguyên tắc tách biệt pha: phân biệt định danh là hằng / biến / hàm do bộ phân tích ngữ nghĩa đảm nhiệm | 20 | q28, tl4 |
| 23 ● | Sơ đồ `factor` sau biến đổi 6 nhánh thỏa `LL(2)` (`IDENT (.`, `IDENT (`, `IDENT` + `FOLLOW(factor)`) | 21 | q15, q28 |

## 2. Kết quả đo

### 2.1 Các chỉ số
| Chỉ số | Kết quả | Nhận xét |
|---|---|---|
| Phủ mục tiêu (7 MT) | **7/7** | MT1 có 2 câu riêng + q27; MT7 có 3 câu riêng + q26, q27, q30, tl3, tl4 |
| Phủ đơn vị kiến thức lõi | **22/22 = 100%** | Không bỏ sót ý lõi nào |
| Phủ toàn bộ ý | **23/23 = 100%** | Ý phụ 8 (`S → aAS \| b`) được dùng cho câu mức 2 |
| Phủ hiểu sai (30 lỗi trong ngân hàng nhiễu) | **30/30 = 100%** | Bảng 2.3 |
| Lý thuyết / tính toán & kiểm tra | **12 / 18** (40% / 60%) | + 4 bài tự luận đều thuộc tính toán / chứng minh |
| Câu tính toán mức Hiểu (một bước) | **3** (q06, q07, q14) | Mỗi nhánh kỹ năng có bước đệm mức 2 trước mức 3 |
| Câu Phân tích / Đánh giá / Sáng tạo | q26, q28, q30 / q29 / q27, q26(d), tl4 | Đủ cả 3 mức nhận thức cao |

### 2.2 Độ phủ lớp đầu vào của từng kỹ năng / thuật toán
| Kỹ năng | Lớp tình huống | Câu |
|---|---|---|
| Tính `FIRST_k` (`k = 2`) | Xâu kết thúc dài `< 2` · có `ε` · nối ghép xuyên qua ký hiệu rỗng được · trùng tiền tố dài 2 phải xét `k = 3` | q06, q16 · q16 · q16, tl3 · tl3 |
| Tính `FOLLOW_k` (`k = 1, 2`) | Không chứa `$` · có `$` · xâu dài `< 2` · phải ghép xuyên từ ký hiệu bao ngoài (`B` sau `C`) | q07, q22, q26 · tl1, tl2 · q17, tl3 · q17 |
| Kiểm tra Định lý `LL(1)` | Thỏa `LL(1)` đơn giản · thỏa `LL(1)` không đơn giản · không có `ε` (chỉ đk 1) · vi phạm đk 1 (tiền tố chung) · vi phạm đk 1 (đệ quy trái) · vi phạm đk 1 (hai nhánh cùng `⇒* ε`) · vi phạm đk 2 (rỗng trực tiếp) · vi phạm đk 2 (rỗng gián tiếp `BC ⇒* ε`) · nhiều vị trí vi phạm | q09 · q21, tl1 · q11, q20 · q13, q18, q20 · q18 · q10, q18 · q18, q20, q26, q29 · q19 · tl2 |
| Kiểm tra sơ đồ cú pháp | Lối rẽ thường khai triển không kết thúc · đường rỗng nội bộ thỏa (`constant`) · đường rỗng ngoài thỏa (`statement`) · đường rỗng vi phạm đk 2 (`OptInit`, `ifst` `ELSE`) · vòng lặp thỏa (`groupst`) | q14, q15 · q14 · q15, q30 · q23, q30 · q30 |
| Xác định `LL(k)` & biến đổi | `LL(1)` · `LL(2)` thuần `FIRST₂` · `LL(2)` cần xét `FOLLOW₁` (`factor`) · `LL(3)` · không `LL(k)` với mọi `k` · nhập nhằng gốc → `LL(2)` → nhân tử trái `LL(1)` | q21, tl1 · q08, q24, tl4 · q28 · tl3 · q27 · q25, q28, tl4 |

### 2.3 Độ phủ hiểu sai (30 lỗi, gom theo chủ đề của mục 7 blueprint)
| Lỗi | Câu bắt | Lỗi | Câu bắt |
|---|---|---|---|
| Đảo chiều `LR(1) ⊂ LL(1)` | q01 | Nhầm `LL(1)` tổng quát là `LL(1)` đơn giản | q09, q21, tl1 |
| Tưởng `LL(1) ⊂ SLR` | q01 | Bắt đầu bằng kết thúc trùng nhau tưởng đơn giản | q08, q09 |
| Mọi CFG đều là `LL(k)` | q01, q27 | Quên điều kiện 2 của Định lý `LL(1)` | q04, q18, q20, q26 |
| `FIRST₂`: quên xâu dài `< 2` | q02, q06, q16 | Nhầm chỉ số `FIRST₁(αᵢ) ∩ FOLLOW₁(A)` | q04 |
| `FIRST₂`: nhầm với `FIRST₁` | q06 | Áp dụng đk 2 khi không có nhánh rỗng | q04, q11 |
| `FIRST₂`: thêm `ε` khi không rỗng được | q06, q16 | Hai nhánh cùng `⇒* ε` tưởng hợp lệ / chỉ đk 2 | q10, q18 |
| `FIRST₂`: quên ghép xuyên ký hiệu rỗng | q16, tl3 | Chỉ kiểm đk 2 cho `A → ε` (sót rỗng gián tiếp) | q19 |
| `FOLLOW₁(A) = {$}` (lỗi tr.6) | q07, q29 | Tưởng cả văn phạm chỉ được 1 luật `ε` / lẫn FOLLOW | q22, q29 |
| Tự ý thêm `$` vào mọi `FOLLOW` | q07 | `<AssignSt>`/`Factor` tưởng vi phạm đk 2 | q13 |
| Đưa `ε` vào `FOLLOW₁` | q07 | Tưởng `AssignSt` gốc (chưa biến đổi) đã `LL(2)` | tl4 |
| `FOLLOW₂(C)` quên ghép phần sau `B` | q17 | Tưởng cú pháp tự phân biệt hằng/biến/hàm | q28, tl4 |
| Tưởng chiều đảo tr.8 đúng | q08, q27 | Quên kiểm `FOLLOW₁(factor)` cho `Factor` `LL(2)` | q28 |
| Nhầm văn phạm ≠ `LL(1)` với ngôn ngữ ≠ `LL(1)` | q26, q27 | Đếm độ dài vế phải để đoán `k` | q24 |
| Tưởng `LL(k)` cấm `ε` / cấm đệ quy phải | q03, q24 | Sơ đồ: không khai triển ký hiệu không kết thúc | q14, q15 |
| Sơ đồ: quên kiểm đường rỗng nội bộ / tùy chọn | q14, q23, q30 | Sơ đồ: tưởng cấm đường rỗng hoặc cấm vòng lặp | q05, q23, q30 |

### 2.4 Bảng Anderson–Krathwohl (30 câu trắc nghiệm)
| Loại tri thức | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo | Tổng |
|---|---|---|---|---|---|---|---|
| F Sự kiện | q01, q02, q04, q05 | | | | | | 4 |
| C Khái niệm | q03 | q08, q09, q10, q11, q12, q13, q15 | | | | | 8 |
| P Quy trình | | q06, q07, q14 | q16–q25 | q26, q28, q30 | q29 | q27 | 18 |
| Tổng | 5 | 10 | 10 | 3 | 1 | 1 | 30 |

Ghi chú: q26(d) cũng có bước sáng tạo văn phạm `LL(1)` tương đương; cả 4 bài tự luận đều thuộc P (`tl1`, `tl2`, `tl3`: Vận dụng / Phân tích; `tl4`: Phân tích + Sáng tạo).

## 3. Trả lời ba câu hỏi
1. **Đã phủ toàn bộ kiến thức chưa?** Phủ 22/22 ý lõi (100%) và 23/23 tổng số ý của 21 trang slide; không bỏ sót phần nào.
2. **Đủ lý thuyết và tính toán chưa?** 12 câu lý thuyết (40%) phủ gọn phần phân cấp, định nghĩa, tính chất và nguyên tắc sơ đồ; 18 câu tính toán/kiểm tra (60%) + 4 bài tự luận phủ đủ `FIRST₂`/`FOLLOW₂`, Định lý `LL(1)`, kiểm tra KPL, sơ đồ cú pháp, xác định `LL(k)` và biến đổi `LL(2) → LL(1)`.
3. **Có đi từ dễ đến khó chưa?** Có, theo bảng 4.3 của blueprint: mọi kỹ năng đều đi từ mức 2 (một bước, ví dụ slide) → mức 3 (làm trọn, ví dụ mới) → mức 4 (nhiều bước / phản ví dụ / bắt lỗi) → tự luận.

## 4. Giới hạn
- Tỉ lệ % phụ thuộc cách tách 23 ý ở mục 1 nên danh sách ý cần bạn soát cùng blueprint.
- Tỉ trọng ra thi cuối kỳ của từng phần trong Bài 8 là **suy luận** dựa trên cấu trúc slide và bài thực hành Parser (không phải thông tin chính thức của môn học): Định lý kiểm tra `LL(1)` và `FIRST_k`/`FOLLOW_k` là trọng tâm tự luận nên được phân bổ nhiều câu nhất (MT2 + MT4 + MT7).
