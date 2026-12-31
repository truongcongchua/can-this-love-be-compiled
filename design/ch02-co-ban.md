# Blueprint bổ sung Bài 2 – Câu cơ bản (mức 1–2)

Trạng thái: **ĐÃ DUYỆT** (30/12/2026, bản 1). Đã viết vào `web/data/ch02.js` (q33–q38).
Bổ sung cho [ch02.md](ch02.md) và [ch02-nang-cao.md](ch02-nang-cao.md). Làm tiếp đợt Bài 3 và Bài 7–13 theo yêu cầu của bạn, để phần cơ bản có tỉ lệ Nhớ và Hiểu gần đề cuối kỳ.

Câu hỏi do Claude soạn từ `Slides/unit2.pdf`; không phải câu chính thức của môn học.

## 1. Cách chia hai phần
- **Cơ bản:** câu của blueprint gốc và các câu mới dưới đây.
- **Nâng cao:** 14 câu mức 3–4 của đề nâng cao, giữ nguyên nội dung, gắn `adv: true`.

| Phần cơ bản | Mức 1 | Mức 2 | Mức 3 | Mức 4 | Tổng | Nhớ + Hiểu |
|---|---|---|---|---|---|---|
| Hiện có | 5 | 7 | 6 | 3 | 21 | 57% |
| Thêm 6 câu | 8 | 10 | 6 | 3 | 27 | **67%** |

Mốc so sánh: đề cuối kỳ 20241 có 66% câu mức 1–2 (mức do dự án gán). Loại câu mới: 3 chọn 1, 2 chọn nhiều, 1 sắp xếp.

## 2. Danh sách câu
Phương án đúng có dấu ✔; chữ nghiêng là lời giải thích của phương án đó. Web tự xáo thứ tự phương án.

**q33 · mức 1 · chọn 1 · tr.9** — Khi dãy từ tố **không** đúng cú pháp, bộ phân tích cú pháp đưa ra gì?

- ✔ Thông báo lỗi — *Đúng như trang 9.*
- Một cây phân tích cú pháp chỉ gồm nút gốc — *Slide chỉ nêu cây cho trường hợp đúng cú pháp.*
- Dãy từ tố đã được sửa cho đúng — *Slide không giao việc sửa chương trình cho pha này.*
- Mã ba địa chỉ của phần đúng — *Sinh mã là việc của pha sau.*
- Giải thích chung: Hai khả năng: có cây phân tích cú pháp, hoặc có thông báo lỗi.

**q34 · mức 1 · chọn nhiều · tr.14** — Theo slide, văn phạm dùng để xây dựng trình biên dịch cần thỏa những yêu cầu nào?

- ✔ Bao gồm đầy đủ các cấu trúc của một chương trình — *Có trên trang 14.*
- ✔ Không nhập nhằng — *Có trên trang 14.*
- Mỗi ký hiệu không kết thúc chỉ có đúng một luật — *`<expression>` ở trang 5 có bốn luật.*
- Có luật riêng cho khoảng trống và chú thích — *Bộ phân tích từ vựng đã bỏ qua chúng.*
- Không dùng ký hiệu trung gian — *Ký hiệu không kết thúc chính là ký hiệu trung gian.*
- Giải thích chung: Slide coi việc xây dựng văn phạm là vấn đề quan trọng nhất khi xây dựng trình biên dịch.

**q35 · mức 1 · chọn nhiều · tr.6** — Trang 6 nêu những công việc nào của **bộ từ vựng**?

- ✔ Nhóm các ký tự thành từ tố — *Có trên trang 6.*
- ✔ Nhóm các từ tố theo loại — *Có trên trang 6.*
- Kiểm tra các từ tố có ghép thành câu lệnh đúng không — *Việc của bộ phân tích cú pháp.*
- Kiểm tra kiểu của hai toán hạng — *Việc của pha phân tích ngữ nghĩa.*
- Chuyển chương trình sang mã ba địa chỉ — *Việc của pha sinh mã trung gian.*
- Giải thích chung: Bộ từ vựng làm việc với ký tự và từ tố, chưa xét tới câu lệnh.

**q36 · mức 2 · chọn 1 · tr.7** — Dòng `dem := dem + so` có bao nhiêu từ tố thuộc loại **định danh**?

- ✔ 3 — *Đúng: `dem`, `dem`, `so`.*
- 2 — *Đây là số tên khác nhau; mỗi lần xuất hiện là một từ tố.*
- 5 — *Đây là tổng số từ tố, gồm cả `:=` và `+`.*
- 1 — *Bỏ sót các định danh ở vế phải.*
- Giải thích chung: Bộ từ vựng đưa ra một từ tố cho **mỗi lần** gặp một thể hiện.

**q37 · mức 2 · sắp xếp · tr.5, 13** — (Đề chép đủ tập luật trang 5.) Dùng tập luật này để đưa câu `id := id + num` về ký hiệu đầu. Sắp xếp các dạng thu được theo đúng thứ tự.

- Thứ tự đúng: `id := id + num` → `id := <expression> + num` → `id := <expression> + <expression>` → `id := <expression>` → `<assignment>`
- Giải thích chung: Mỗi bước thay một vế phải bằng vế trái của luật. Về được `<assignment>` nên câu đúng cú pháp.

**q38 · mức 2 · chọn 1 · tr.5, 10** — (Đề chép đủ tập luật trang 5.) Theo tập luật này, cây phân tích cú pháp của `id := id * num` có bao nhiêu nút nhãn `<expression>`?

- ✔ 3 — *Đúng: một nút cho cả phép nhân, hai nút cho hai toán hạng.*
- 1 — *Mới đếm nút của cả phép nhân.*
- 2 — *Mới đếm hai toán hạng.*
- 4 — *Tính cả nút gốc `<assignment>`; `id` ở vế trái không nằm dưới `<expression>`.*
- Giải thích chung: `<expression>` → `<expression> * <expression>`, rồi mỗi toán hạng thành `id` hoặc `num`.

## 3. Rà trùng
Đã so đề và phương án của từng câu với **1110 câu** đang có trên web (13 bài và 5 bộ đề) và với các câu mới khác, theo độ giống về từ ngữ, rồi đọc tay các cặp giống nhất. Độ giống cao nhất của đợt này là 0,35. Không có cặp nào hỏi cùng một ý với cùng dữ kiện. Các câu gần nhau nhất:

| Câu mới | Câu cũ gần nhất | Khác ở chỗ |
|---|---|---|
| q35 | q01, q02 | q01 hỏi đầu vào, q02 hỏi token và lexeme; câu mới hỏi các công việc ở tr.6 |
| q36 | q13, q21 | q13 xếp loại, q21 đếm mọi từ tố; câu mới đếm số lần xuất hiện của định danh |
| q37 | q18 | q18 xét tính nhập nhằng; câu mới sắp thứ tự các bước rút gọn |
| q38 | q09, q10 | q09 hỏi ý nghĩa của cây; câu mới đếm nút |

Giới hạn: so từ ngữ không bắt được hai câu cùng ý nhưng diễn đạt khác hẳn; phần đó dựa vào đọc tay.

## 4. Kiểm đáp án
`node web/tools/check-co-ban.js`: 96 kiểm tra đúng, 0 sai, trong đó 23 kiểm tra mới cho Bài 2, 4, 5, 6. Script tính lại các câu có tính toán; câu định nghĩa thì đối chiếu với slide.

## 5. Kết quả rà soát (`assessment-validity-checker`)
| Mức | Câu | Vấn đề | Xử lý |
|---|---|---|---|
| Nhẹ | q34 | Slide còn có ý "không thể tạo nên một luật nào khác", nghĩa không rõ | Không đưa ý này vào phương án |

Không có lỗi nặng. Không dùng `coverage-audit` vì không có nguồn ngoài mới.

## 6. Quyết định đã chốt (30/12/2026)
1. Bạn duyệt cả 6 câu, không bỏ câu nào.
2. Phần cơ bản hướng tới khoảng 66% câu mức 1–2, là ngoại lệ của quy tắc "đừng thêm câu nhớ/hiểu chỉ để đủ số" ở `docs/06`.
