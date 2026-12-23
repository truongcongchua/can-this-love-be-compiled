# Đo độ phủ bài tập Bài 6 (so với blueprint 24 câu + 3 tự luận)

Ngày: 16/12/2026. Đối tượng đo: danh sách câu ở mục 5 của [ch06.md](ch06.md). Phương pháp như [ch03-coverage.md](ch03-coverage.md) mục 1. Việc tách ý và gán câu do AI làm, **cần bạn soát lại**. Đo ngay khi soạn, như Bài 7.

## 1. Đơn vị kiến thức (24 ý, tách từ 29 trang)
Ý **lõi** ●, ý **phụ** ○.

| # | Ý | Tr. | Câu phủ |
|---|---|---|---|
| 1 ● | Bài toán phân tích cú pháp: w ∈ L(G)? | 2 | q01 |
| 2 ● | Trên xuống = tìm S ⇒* w, dựng cây từ gốc | 2–3, 6 | q01 |
| 3 ○ | Cây phân tích của `ident + ident * ident` (văn phạm đệ quy trái) | 3 | q09 |
| 4 ● | Định nghĩa phân tích trái | 4 | q02, q08, q13 |
| 5 ● | Định nghĩa phân tích phải (nghịch đảo suy dẫn phải) | 4 | q02, q13, q14 |
| 6 ● | Ví dụ `a*(a+a)` | 5 | q08, tl1 |
| 7 ● | Đánh số sản xuất cùng vế trái, chọn vế phải theo thứ tự | 6, 8, 16 | q07, q21 |
| 8 ● | Nút hoạt động là không kết thúc: mở rộng bằng vế phải đầu tiên | 7–8 | q06, q10 |
| 9 ● | Sản xuất ε: nút hoạt động là nút ngay sau A | 8 | q06, q18 |
| 10 ● | Nút hoạt động là kết thúc: khớp thì dịch phải, không khớp thì quay lui | 9 | q10, q15 |
| 11 ● | Quay lui: lùi đầu đọc, thử lựa chọn kế, hết lựa chọn thì lùi tiếp | 9 | q15, q16, q20 |
| 12 ● | Quay lui tới S hết lựa chọn → sai cú pháp | 9 | q20 |
| 13 ● | Điều kiện không đệ quy trái để tránh lặp vô hạn | 10, 14 | q05, q09, q22 |
| 14 ○ | Ví dụ dựng cây `aacbb` (hình a–d) | 11–13 | q10, q11 |
| 15 ● | Vào/ra của giải thuật: phân tích trái hoặc báo lỗi | 14 | q20, tl2 |
| 16 ● | Hai stack D1 (lịch sử), D2 (dạng câu trái) | 15 | q03 |
| 17 ● | Hình trạng (s, i, α, β), s ∈ {q, b, t} | 17 | q03, q16 |
| 18 ● | Hình trạng cuối (t, n+1, γ, ε), đưa ra h(γ) | 18 | q17, q18 |
| 19 ● | Vết hình trạng `aacbb` | 19–21 | q10, q11 |
| 20 ● | Hàm h: h(a) = ε, h(Aᵢ) = số hiệu sản xuất | 22 | q07, q18, q23 |
| 21 ○ | Mã hóa ký hiệu và từ tố KPL | 23–27 | q19 |
| 22 ○ | Mã hóa sản xuất `setlaw` | 24, 28 | q12, q19 |
| 23 ● | Nhận xét: cài đặt phức tạp, mũ, không báo lỗi chi tiết | 29 | q04, q20, q24 |
| 24 ○ | Quy tắc chuyển hình trạng (bổ sung, slide không có) | — | q15, q16, q17, tl2, tl3 |

## 2. Kết quả đo

### 2.1 Các chỉ số
| Chỉ số | Kết quả | Nhận xét |
|---|---|---|
| Phủ mục tiêu (7 MT) | **7/7** | MT1, MT4, MT6 ít câu nhất (2) vì slide ít nội dung ở đó |
| Phủ đơn vị kiến thức lõi | **19/19 = 100%** | |
| Phủ toàn bộ ý | **24/24 = 100%** | ý 24 phụ thuộc quyết định 1 |
| Phủ hiểu sai (27 lỗi trong ngân hàng nhiễu) | **27/27** | bảng 2.3 |
| Lý thuyết / tính toán | **8 / 16** (33% / 67%) | theo bảng 2.4 |
| Câu tính toán mức Hiểu (một bước) | **5** (q07, q08, q10, q11, q12) | mỗi kỹ năng có câu một bước |
| Câu Phân tích / Đánh giá / Sáng tạo | q20, q21, q22, q24 / q23 / — | không có câu Sáng tạo: slide không có thao tác thiết kế (khử đệ quy trái để Bài 3, 7) |

### 2.2 Độ phủ lớp tình huống của giải thuật
| Thuật toán | Lớp tình huống | Câu |
|---|---|---|
| Phân tích trái/phải | ví dụ slide · văn phạm mới · đổi từ phân tích ra xâu · trái ≠ phải đảo ngược | q08, tl1 · q13 · q08 · q14, q23 |
| Vết quay lui | chỉ quay lui tại chỗ (`THU`) · lùi đầu đọc nhiều ô (`LUI`) · hết lựa chọn lùi lên (`LEN`) · hết D2 chưa hết xâu · sản xuất ε · xâu sai về tới S · văn phạm nhập nhằng | q10, q11 · q15, tl2 · q16, tl3 · q17 · q18 · q20 · q21 |
| Tính dừng | đệ quy trái trực tiếp · gián tiếp · ẩn qua ε · đổi thứ tự không cứu được | q09 · q22 · q22 · q22 |
| Hàm h | số cục bộ trùng toàn cục (tr.22) · không trùng | q11 · q07, q18 |
| Độ phức tạp | thứ tự sản xuất đổi số bước · tăng trưởng mũ với xâu sai | q23 · q24 |

### 2.3 Độ phủ hiểu sai (27 lỗi, theo mục 7 blueprint)
| Lỗi | Câu bắt | Lỗi | Câu bắt |
|---|---|---|---|
| Dựng cây từ lá lên | q01 | Bỏ qua hình trạng b | q10 |
| Sinh hết L(G) rồi so | q01 | Quên lùi đầu đọc khi thử lựa chọn kế | q15 |
| Phân tích phải không đảo | q02 | Nhận khi D2 = `#` dù chưa hết xâu | q17 |
| Phải = trái viết ngược | q02, q14, q23 | B hết lựa chọn thì báo lỗi ngay | q15 |
| Nhầm số hiệu khi đọc ngược | q08 | h(Aᵢ) = i | q07, q23 |
| Cấm ε | q05, q04 | Ghi ký hiệu kết thúc / ε vào h | q18 |
| Cấm nhập nhằng | q05 | `setlaw` chỉ số 2 = số hiệu toàn cục | q12 |
| Đòi LL(1) | q05, q04 | Nhầm `comma` / `semicolon` | q19 |
| Chỉ A → Aα là đệ quy trái | q22 | Nhầm mã ký hiệu với mã sản xuất | q12, q19 |
| Đổi thứ tự là hết lặp | q22 | Quay lui tuyến tính | q04, q24 |
| Sau A → ε nút hoạt động là con / quay lui ngay | q06 | Báo lỗi đúng vị trí | q20 |
| b = "bắt đầu"; i = số lần quay lui | q03 | Xâu sai có thể lặp dù không đệ quy trái | q23 |
| α chứa phần xâu còn lại | q03 | Thứ tự sản xuất không ảnh hưởng gì | q21, q23 |
| Văn phạm tr.3 vẫn chạy được (quay lui sang E → T) | q09 | | |

### 2.4 Bảng Anderson–Krathwohl (24 câu trắc nghiệm)
| Loại tri thức | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo | Tổng |
|---|---|---|---|---|---|---|---|
| F Sự kiện | q03, q04 | | | | | | 2 |
| C Khái niệm | q01, q02, q05 | q06, q09 | | q22 | | | 6 |
| P Quy trình | | q07, q08, q10, q11, q12 | q13–q19 | q20, q21, q24 | q23 | | 16 |
| Tổng | 5 | 7 | 7 | 4 | 1 | 0 | 24 |

Ba bài tự luận thuộc P / Vận dụng.

## 3. Trả lời ba câu hỏi
1. **Đã phủ toàn bộ kiến thức chưa?** 100% ý lõi và ý phụ. Ý 24 (bảng quy tắc) là phần bổ sung, cần bạn chốt (quyết định 1).
2. **Đủ lý thuyết và tính toán chưa?** Lý thuyết của slide mỏng (tr.2, 4, 6–10, 14–18, 29), 8 câu là đủ; tính toán dồn vào vết hình trạng (7 câu + 2 tự luận) và phân tích trái/phải (4 câu + 1 tự luận).
3. **Có đi từ dễ đến khó chưa?** Có, theo bảng 4.3: mọi kỹ năng tính toán đi mức 2 → 3 → 4; riêng mã hóa KPL dừng ở mức 3 (không có gì để suy luận sâu hơn).

## 4. Giới hạn
- % phụ thuộc cách tách ý; 24 ý ở mục 1 cần bạn soát.
- Bài 6 thuộc nhóm 2: khả năng ra tự luận thấp hơn Bài 7 (suy luận, không phải thông tin chính thức); nếu ra, nhiều khả năng là phân tích trái/phải hoặc vết hình trạng ngắn.
