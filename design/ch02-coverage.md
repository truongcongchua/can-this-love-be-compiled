# Đo độ phủ bài tập Bài 2 (so với blueprint 20 câu trắc nghiệm + 1 bài tự luận)

Ngày: 17/12/2026. Đối tượng đo: danh sách câu ở mục 5 của [ch02.md](ch02.md). Phương pháp theo [docs/06-quy-trinh-thiet-ke-bai-tap.md](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 3. Việc tách ý và gán câu do AI thực hiện, **cần bạn soát lại**.

Đo độ phủ được thực hiện **song song khi soạn blueprint** nên bảng dưới phản ánh bản đề xuất đã rà soát đủ ý lõi, lớp tình huống, hiểu sai và đầy đủ các bậc Anderson–Krathwohl.

## 1. Đơn vị kiến thức (16 ý, tách từ 17 trang `Slides/unit2.pdf`)
Ý **lõi** ● (15 ý), ý **phụ** ○ (1 ý). *(Trang 1 là trang bìa Bài 2 — không phải đơn vị kiến thức kiểm tra.)*

| # | Ý | Tr. | Câu phủ |
|---|---|---|---|
| 1 ● | Mô hình tổng quan 3 khối của trình biên dịch và ranh giới dữ liệu: Chương trình nguồn (xem xét từng ký tự) → Bộ phân tích từ vựng (xem xét từng từ tố) → Bộ PTCP & PTNN → Bộ sinh mã → Mã đích | 2 | q01, q06, q20 |
| 2 ● | 6 pha của trình biên dịch và trình tự thực hiện (Từ vựng → Cú pháp → Ngữ nghĩa → Sinh mã trung gian → Tối ưu mã → Sinh mã đích) | 3–5 | q06, q07, q19, tl1 |
| 3 ● | Quá trình dịch đầy đủ câu lệnh `Position := Initial + Rate * 60` qua từng pha (dãy token → cây cú pháp → cây ngữ nghĩa có `inttoreal(60)` → 4 lệnh mã 3 địa chỉ → 2 lệnh tối ưu → 5 lệnh Assembly) | 5 | q07, q11, q12, q18, q19 |
| 4 ● | Pha 1 – Bộ từ vựng và 2 công việc: nhóm ký tự thành từ tố, nhóm từ tố theo loại; định nghĩa từ tố (token) là đơn vị cú pháp không thể chia nhỏ hơn nữa | 3, 6 | q01, q02, q13 |
| 5 ● | Phân biệt Loại từ tố (token) với Thể hiện (lexeme); 5 loại từ tố cơ bản: Định danh, Từ khóa, Số, Toán tử, Dấu phân cách | 7 | q02, q08, q13, tl1 |
| 6 ● | Pha 2 – Nhiệm vụ bộ phân tích cú pháp: kiểm tra dãy từ tố có kết hợp thành những câu lệnh đúng cú pháp không | 3, 8 | q01, q09, q15 |
| 7 ● | Đầu ra của bộ phân tích cú pháp: Cây phân tích cú pháp (nếu đúng) hoặc Thông báo lỗi (nếu sai); dựng được cây chứng tỏ đúng cú pháp | 9 | q09, q15 |
| 8 ● | Cấu trúc cây phân tích cú pháp (gốc là ký hiệu đầu, nút trong là KKT, lá là từ tố) qua ví dụ `Position := Initial + Rate * 60` | 5, 10 | q07, q09, q18, tl1 |
| 9 ● | Biểu diễn văn phạm bằng BNF: phân biệt Ký hiệu kết thúc (từ tố, không xuất hiện ở vế trái) và Ký hiệu không kết thúc (trung gian, bọc `<>`, xuất hiện ở vế trái ít nhất 1 luật) | 11 | q03, q10, q14 |
| 10 ● | Ký hiệu đầu (KKT mức cao nhất, xuất hiện ở gốc cây cú pháp) và xác định 3 tập (KT, KKT, ký hiệu đầu) từ tập luật BNF | 12 | q03, q10, q14 |
| 11 ● | Nguyên lý phân tích cú pháp: áp dụng liên tục luật văn phạm để chuyển giữa xâu vào và ký hiệu đầu nhằm kết luận câu đúng hay sai cú pháp | 13 | q09, q15 |
| 12 ○ | Yêu cầu đầy đủ & chặt chẽ khi xây dựng văn phạm (bao gồm đầy đủ các cấu trúc của chương trình, không sinh thừa luật/cấu trúc ngoài ngôn ngữ) | 14 | q18 |
| 13 ● | Yêu cầu văn phạm không nhập nhằng và đính chính lỗi lượng từ trên slide tr.14 ("mỗi câu" → "tồn tại ít nhất một câu" có > 1 cây) | 14 | q18 |
| 14 ● | Pha 3 – Phân tích ngữ nghĩa: duyệt cây cú pháp kiểm tra mọi cấu trúc ngữ nghĩa (kiểm tra kiểu, chèn `inttoreal(60)`); chương trình đúng cả cú pháp và ngữ nghĩa mới sinh mã được | 3, 5, 15 | q04, q11, q15, tl1 |
| 15 ● | Pha 4 & Tối ưu mã – Mã trung gian (thường là mã 3 địa chỉ, độc lập máy, dễ tối ưu) và Tối ưu mã (thực hiện với cả mã trung gian và mã đích để giảm thời gian thực thi; rút gọn 4 → 2 lệnh tr.5) | 4–5, 16 | q05, q07, q12, q16, q19, q20, tl1 |
| 16 ● | Pha 5 – Sinh mã đích: đầu vào là biểu diễn trung gian; đầu ra là **Mã Assembly** hoặc **Mã mô phỏng trên máy đích ảo** (minh họa 5 lệnh `MOVF/MULF/ADDF` tr.5) | 4–5, 17 | q05, q17, q19, q20, tl1 |

## 2. Kết quả đo

### 2.1 Các chỉ số
| Chỉ số | Kết quả | Nhận xét |
|---|---|---|
| Phủ mục tiêu (6 MT) | **6/6 = 100%** | Mỗi mục tiêu đều có 3–4 câu chính (và 1–2 câu liên kết ở mức 4) |
| Phủ đơn vị kiến thức lõi | **15/15 = 100%** | Không bỏ sót ý lõi nào trong toàn bộ 17 trang slide |
| Phủ toàn bộ ý | **16/16 = 100%** | Ý phụ duy nhất (ý 12) cũng được tích hợp vào `q18(a)` |
| Phủ hiểu sai (20 lỗi trong ngân hàng nhiễu) | **20/20 = 100%** | Bảng 2.3 |
| Lý thuyết (F+C) / Quy trình & ứng dụng (P) | **9 / 11** (45% / 55%) | Không rơi vào học vẹt; rèn theo vết 6 pha và phân biệt ranh giới pha |
| Câu quy trình ở mức Hiểu (một bước) | **3** (`q06`, `q08`, `q10`) | Đệm nhẹ trên ví dụ slide trước khi sang câu lệnh/văn phạm mới |
| Câu Phân tích / Đánh giá / Sáng tạo | `q18` / `q19` / `q20` | Đủ cả 3 bậc cao nhất của thang Bloom |

### 2.2 Độ phủ lớp tình huống của từng kỹ năng
| Kỹ năng | Lớp tình huống | Câu |
|---|---|---|
| Chuỗi 6 pha & ranh giới trách nhiệm | thứ tự 6 pha · nhận diện sản phẩm 5 pha tr.5 · lỗi từ vựng (ký tự lạ) · lỗi cú pháp (toán tử liền nhau, thiếu ngoặc) · lỗi ngữ nghĩa (sai kiểu, chưa khai báo) · vị trí tối ưu mã (IR vs mã đích) | q06 · q07 · q15 · q15 · q15 · q19 |
| Phân loại từ tố / lexeme | 5 loại chuẩn trên bảng tr.7 (`DD`/`TK`/`SO`/`TT`/`PC`) · toán tử nhiều ký tự (`==`, `>=`, `:=`) · tách toàn bộ câu lệnh mới (`while ...`, `Cost := ...`) | q08 · q08, q13 · q13, tl1 |
| Đọc cây cú pháp & BNF | cây biểu thức tr.10 · tập KT/KKT/ký hiệu đầu trên tr.12 · văn phạm `if-then` mới · câu 1 cây vs câu 2 cây trong văn phạm nhập nhằng · chọn sai cây làm sai nghĩa phép tính | q09 · q10 · q14 · q18 · q18 |
| Phân tích ngữ nghĩa & ép kiểu | kiểm tra & ép kiểu `inttoreal(60)` (slide) · ép kiểu mới `inttoreal(10)` / `inttoreal(20)` · phân biệt lỗi ngữ nghĩa với từ vựng/cú pháp | q11 · q16, tl1 · q15 |
| Mã 3 địa chỉ, tối ưu & sinh mã đích | phân tích tối ưu 4 → 2 lệnh (tr.5) · hoàn thiện IR trước & sau tối ưu mới (`Total := ...`) · chọn Assembly đúng cho `id2 * (id3 - 2.5)` · bắt lỗi `MULF #60.0, R` (tr.5) · đầu ra máy đích ảo & kiến trúc `M + N` · theo vết trọn 6 pha | q12 · q16 · q17 · q19 · q05, q20 · tl1 |

### 2.3 Độ phủ hiểu sai (20 lỗi, gom theo 5 chủ đề mục 7 blueprint)
| Lỗi | Câu bắt | Lỗi | Câu bắt |
|---|---|---|---|
| Đảo thứ tự 6 pha (vd đặt Sinh mã đích trước Tối ưu/IR) | q06, q19 | Nghĩ dựng được cây cú pháp là đủ đúng ngữ nghĩa để sinh mã | q04, q09, q18 |
| Nhầm đầu vào Bộ từ vựng (ký tự) với Bộ cú pháp (token) | q01 | Tin lỗi slide tr.14 rằng văn phạm nhập nhằng thì **mọi** câu có > 1 cây | q18 |
| Nhầm đầu ra giữa các pha (cây cú pháp vs ngữ nghĩa, IR vs tối ưu) | q07, q12 | Tưởng văn phạm tr.5/12 không nhập nhằng / chọn sai cây không ảnh hưởng mã | q18 |
| Nghĩ Tối ưu mã chỉ chạy sau sinh mã đích hoặc chỉ trên IR | q05, q19 | Nhầm lỗi ngữ nghĩa (sai kiểu, chưa khai báo) thành lỗi cú pháp | q15 |
| Đảo ngược khái niệm Từ tố (token) và Thể hiện (lexeme) | q02 | Nhầm lỗi cú pháp (`+ *`, thiếu `)`) hoặc từ vựng (`@`) thành ngữ nghĩa | q15 |
| Tưởng mỗi ký tự đơn lẻ là 1 token (tách `>=`, `==`, `:=`) | q02, q08, q13 | Hiểu sai vai trò `inttoreal(60)` (tưởng lỗi cú pháp hoặc do tối ưu sinh ra) | q07, q11, q16 |
| Nhầm Từ khóa với Định danh, hoặc Toán tử với Dấu phân cách | q08, q13 | Tưởng mã trung gian phụ thuộc CPU/thanh ghi đích (bỏ lỡ lợi thế `M + N`) | q05, q12, q20 |
| Tưởng Bộ từ vựng kiểm tra luôn lỗi cú pháp / chưa khai báo | q01, q15 | Nghĩ tối ưu mã đổi ưu tiên phép toán hoặc bắt buộc phải có mới sinh mã đúng | q12, q19 |
| Đảo ngược Ký hiệu kết thúc và Ký hiệu không kết thúc | q03, q10, q14 | Quên đầu ra "Mã mô phỏng trên máy đích ảo" của pha Sinh mã đích | q05, q20 |
| Tưởng Ký hiệu đầu là ký hiệu kết thúc hoặc toán tử gốc `:=` | q03, q09, q10, q14 | Bỏ sót lỗi `MULF #60.0, R`, đảo chiều `MOVF`, hoặc sinh sai thứ tự ngoặc | q17, q19 |

### 2.4 Bảng Anderson–Krathwohl (20 câu trắc nghiệm; chưa tính 1 bài tự luận `tl1`)
| Loại tri thức | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo | Tổng |
|---|---|---|---|---|---|---|---|
| F Sự kiện | q01–q05 | | | | | | 5 |
| C Khái niệm | | q07, q09, q11, q12 | | | | | 4 |
| P Quy trình & ứng dụng | | q06, q08, q10 | q13–q17 | q18 | q19 | q20 | 11 |
| Tổng | 5 | 7 | 5 | 1 | 1 | 1 | 20 |

*(Bài tự luận `tl1` nằm ở nhóm P – Vận dụng tổng hợp xuyên suốt cả 6 bước trên câu lệnh mới `Cost := Fixed + Price * 20`.)*

## 3. Trả lời ba câu hỏi
1. **Đã phủ toàn bộ kiến thức chưa?** Đã phủ **100% ý lõi (15/15)** và **100% toàn bộ ý (16/16)** tách từ 17 trang `Slides/unit2.pdf`, bao gồm cả các chi tiết dễ bị bỏ qua như sự khác biệt giữa liệt kê tr.4 / sơ đồ 6 pha tr.5 / đánh số 5 pha tr.6–17, hai dạng đầu ra của pha sinh mã đích (tr.17), và các lỗi thực chất trên slide (tr.5, tr.10, tr.14).
2. **Đủ lý thuyết và thực hành/ứng dụng chưa?** Tỉ lệ **45% lý thuyết (9 câu) / 55% quy trình & ứng dụng (11 câu)** cùng **1 bài tự luận theo vết 6 pha** giúp Bài 2 (dù là bài tổng quan Nhóm 3) vẫn gắn chặt với thao tác tách token, đọc BNF, phân loại lỗi, viết mã 3 địa chỉ/tối ưu và đọc Assembly.
3. **Có đi từ dễ đến khó chưa?** Có: từ định nghĩa/nhận diện Mức 1 (`q01–q05`) → hiểu sơ đồ và thao tác 1 bước trên ví dụ slide Mức 2 (`q06–q12`) → vận dụng trên câu lệnh, văn phạm và tập lỗi mới Mức 3 (`q13–q17`) → chuỗi suy luận nhiều bước Phân tích / Đánh giá / Sáng tạo Mức 4 (`q18–q20`) và tổng hợp tự luận (`tl1`).

## 4. Giới hạn
- Con số 100% phụ thuộc cách tách 16 đơn vị kiến thức ở mục 1 (bỏ qua tr.1 bìa), nên cần bạn soát lại danh sách ý.
- Câu `q20` (bài toán kiến trúc `M × N` vs `M + N` cho nhiều ngôn ngữ nguồn và nhiều máy đích) là suy luận ứng dụng trực tiếp từ tính chất *"mã trung gian độc lập máy"* (tr.4, 16) và hai dạng đầu ra (tr.17), không phải công thức ghi sẵn trong slide — đã ghi chú rõ trong mục 9 của blueprint.
