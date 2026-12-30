# Blueprint bổ sung Bài 1 – Câu cơ bản (mức 1–2)

Trạng thái: **ĐÃ DUYỆT** (30/12/2026, bản 1). Đã viết vào `web/data/ch01.js` (q33–q37).
Bổ sung cho [ch01.md](ch01.md) và [ch01-nang-cao.md](ch01-nang-cao.md). Làm tiếp đợt Bài 3 và Bài 7–13 theo yêu cầu của bạn, để phần cơ bản có tỉ lệ Nhớ và Hiểu gần đề cuối kỳ.

Câu hỏi do Claude soạn từ `Slides/unit1.pdf`; không phải câu chính thức của môn học.

## 1. Cách chia hai phần
- **Cơ bản:** câu của blueprint gốc và các câu mới dưới đây.
- **Nâng cao:** 15 câu mức 3–4 của đề nâng cao, giữ nguyên nội dung, gắn `adv: true`.

| Phần cơ bản | Mức 1 | Mức 2 | Mức 3 | Mức 4 | Tổng | Nhớ + Hiểu |
|---|---|---|---|---|---|---|
| Hiện có | 5 | 6 | 5 | 3 | 19 | 58% |
| Thêm 5 câu | 7 | 9 | 5 | 3 | 24 | **67%** |

Mốc so sánh: đề cuối kỳ 20241 có 66% câu mức 1–2 (mức do dự án gán). Loại câu mới: 4 chọn 1, 1 điền bảng.

## 2. Danh sách câu
Phương án đúng có dấu ✔; chữ nghiêng là lời giải thích của phương án đó. Web tự xáo thứ tự phương án.

**q33 · mức 1 · chọn 1 · tr.15** — Theo slide, khi nào người dùng có thể ra lệnh thực hiện **chương trình đích**?

- ✔ Khi chương trình đích viết trên mã máy — *Đúng như trang 15.*
- Khi chương trình đích viết bằng Assembly — *Assembly còn phải qua Assembler mới thành mã máy.*
- Khi chương trình nguồn đã đúng cú pháp — *Đúng cú pháp mới chỉ là điều kiện để dịch tiếp.*
- Khi chương trình nguồn viết bằng ngôn ngữ cấp cao — *Chương trình cấp cao phải được dịch trước.*
- Giải thích chung: Bộ xử lý ngôn ngữ chỉ bảo đảm chương trình đích **tương đương** với chương trình nguồn. Muốn chạy ngay thì đích phải là mã máy.

**q34 · mức 1 · chọn 1 · tr.21** — Theo trang 21, trình thông dịch biến mỗi lệnh nguồn thành gì?

- ✔ Một đoạn chương trình trong ngôn ngữ trung gian — *Đúng như trang 21.*
- Một tệp `.exe` riêng để chạy về sau — *Tạo tệp thực thi là cách của trình biên dịch.*
- Một nút trong cây phân tích cú pháp của cả chương trình — *Trình thông dịch xử lý từng lệnh, không chờ cả chương trình.*
- Một dòng trong bảng ký hiệu — *Bảng ký hiệu lưu thông tin định danh, không lưu lệnh.*
- Giải thích chung: Lệnh được dịch và chạy trực tiếp từng lệnh một.

**q35 · mức 2 · chọn 1 · tr.13** — Chương trình Assembly viết cho máy `M1` không dùng được trên máy `M2` có tập lệnh khác. Chương trình C chỉ dùng thư viện chuẩn thì chỉ cần dịch lại. Điều này minh họa đặc trưng nào của ngôn ngữ cấp cao?

- ✔ Độc lập với máy tính — *Đúng: mã nguồn không gắn với tập lệnh của một máy.*
- Gần với ngôn ngữ tự nhiên — *Nói về cách diễn đạt, không nói về việc chuyển máy.*
- Chương trình thực hiện chậm hơn — *Nói về tốc độ, tình huống không so tốc độ.*
- Chương trình dễ đọc và dễ bảo trì — *Tình huống không nói tới việc đọc hay sửa chương trình.*
- Giải thích chung: Phần phụ thuộc máy do trình biên dịch của từng máy lo.

**q36 · mức 2 · điền bảng · tr.14** — Mỗi quy định sau của ngôn ngữ C nói về **cú pháp** hay **ngữ nghĩa**? Gõ `CP` = cú pháp, `NN` = ngữ nghĩa.

- Điều kiện của lệnh if phải đặt trong cặp ngoặc tròn → **CP**
- Lệnh while lặp chừng nào điều kiện còn đúng → **NN**
- Lệnh gán phải kết thúc bằng dấu chấm phẩy → **CP**
- Phép % giữa hai số nguyên cho phần dư → **NN**
- Giải thích chung: Cú pháp quy định **cách viết**; ngữ nghĩa quy định **ý nghĩa** của cái đã viết.

**q37 · mức 2 · chọn 1 · tr.18** — Một chương trình C đã được dịch thành tệp `.exe` chứa đủ mọi thư viện cần dùng. Chép tệp sang máy khác cùng loại CPU và hệ điều hành, nhưng máy này **không có** trình biên dịch C. Chương trình có chạy được không?

- ✔ Có, vì tệp đã là mã máy — *Đúng: việc dịch đã xong từ trước.*
- Không, vì mỗi lần chạy phải dịch lại mã nguồn — *Đó là cách của trình thông dịch.*
- Không, vì máy mới thiếu tệp mã nguồn `.c` — *Chạy tệp `.exe` không cần mã nguồn.*
- Có, nhưng chỉ chạy được từng lệnh trên cửa sổ console — *Đó là cách chạy của ngôn ngữ thông dịch ở trang 22.*
- Giải thích chung: Compiler chỉ cần lúc dịch; interpreter thì phải có mặt mỗi lần chạy.

## 3. Rà trùng
Đã so đề và phương án của từng câu với **1110 câu** đang có trên web (13 bài và 5 bộ đề) và với các câu mới khác, theo độ giống về từ ngữ, rồi đọc tay các cặp giống nhất. Độ giống cao nhất của đợt này là 0,35. Không có cặp nào hỏi cùng một ý với cùng dữ kiện. Các câu gần nhau nhất:

| Câu mới | Câu cũ gần nhất | Khác ở chỗ |
|---|---|---|
| q35 | q02 | q02 hỏi danh sách đặc trưng; câu mới cho tình huống, hỏi đặc trưng nào |
| q36 | q13 | q13 phân loại **lỗi** trong đoạn mã; câu mới phân loại **quy định** của ngôn ngữ |
| q37 | q10, q31 | q10 so ba sơ đồ, q31 suy ra loại công cụ; câu mới hỏi chạy tệp `.exe` khi không có compiler |

Giới hạn: so từ ngữ không bắt được hai câu cùng ý nhưng diễn đạt khác hẳn; phần đó dựa vào đọc tay.

## 4. Kiểm đáp án
`node web/tools/check-co-ban.js`: 96 kiểm tra đúng, 0 sai. Bài 1 không có câu tính toán; cả 5 câu được đối chiếu với slide.

## 5. Kết quả rà soát (`assessment-validity-checker`)
| Mức | Câu | Vấn đề | Xử lý |
|---|---|---|---|
| Nhẹ | q35 | Tên máy `A`, `B` trùng chữ cái đánh số phương án | Đã đổi thành `M1`, `M2` |
| Nhẹ | q37 | Tệp `.exe` có thể thiếu thư viện động | Đề ghi rõ tệp đã chứa đủ thư viện |

Không có lỗi nặng. Không dùng `coverage-audit` vì không có nguồn ngoài mới.

## 6. Quyết định đã chốt (30/12/2026)
1. Bạn duyệt cả 5 câu, không bỏ câu nào.
2. Phần cơ bản hướng tới khoảng 66% câu mức 1–2, là ngoại lệ của quy tắc "đừng thêm câu nhớ/hiểu chỉ để đủ số" ở `docs/06`.
