# Can this love be compiled?

Web ôn thi cuối kỳ môn **IT3323, Xây dựng chương trình dịch** (Đại học Bách khoa Hà Nội). Bạn đọc tóm tắt kiến thức theo từng bài, làm quiz từ dễ đến khó, xem lời giải rồi quay lại đúng những câu mình từng sai.

Nội dung hiện có đủ cả 13 bài: **83 thẻ kiến thức** và **575 câu hỏi**, trong đó 71 câu luyện tự luận từng bước.

> Câu hỏi và ghi chú do AI soạn từ slide, bài thực hành và một số đề thi của các trường khác. Đây không phải tài liệu chính thức của môn học, nên hãy đối chiếu với slide khi học.

## Bắt đầu

Tải repo về rồi mở file `web/index.html` bằng trình duyệt. Không cần cài đặt hay build gì thêm.

Nếu thích chạy qua server cục bộ và máy có Python:

```bash
git clone https://github.com/truongcongchua/can-this-love-be-compiled.git
cd can-this-love-be-compiled
python -m http.server 5173 --directory web
```

Sau đó mở <http://localhost:5173>.

Web vẫn dùng được khi không có mạng, chỉ mất phần tô màu code và chuyển sang font có sẵn trên máy.

## Nên học thế nào

1. Chọn một bài ở trang chủ, đọc các thẻ kiến thức và mục "Lỗi hay nhầm".
2. Làm quiz của bài đó ở chế độ luyện tập để xem lời giải ngay sau mỗi câu.
3. Vào **Ôn câu sai** để làm lại những câu chưa đúng.
4. Gần ngày thi thì dùng **Thi thử**: 20 câu xếp từ dễ đến khó, chấm điểm khi nộp bài.

Với câu tự luận, hãy làm ra giấy trước, trả lời các câu kiểm tra từng bước, rồi mới so với lời giải.

## Tính năng

- **Lọc câu hỏi** theo bài, mức độ, loại câu, số câu, hoặc chỉ lấy câu chưa làm, câu sai, câu đã đánh dấu.
- **Bốn mức độ:** Nhớ, Hiểu, Vận dụng, Vận dụng cao.
- **Sáu loại câu:** chọn một đáp án, chọn nhiều đáp án, điền chỗ trống trong code, điền bảng (First/Follow, bảng phân tích...), sắp xếp thứ tự và tình huống nhiều bước.
- **Làm tiếp bài dở** nếu bạn lỡ đóng trang giữa chừng.
- **Thống kê và lịch sử** làm bài, có thể mở lại các lần làm gần đây để xem mình đã trả lời gì.
- **Giao diện sáng và tối**, tự theo cài đặt của máy cho đến khi bạn chọn.

| Phím | Tác dụng |
|---|---|
| `1` đến `9` | Chọn đáp án |
| `Enter` | Kiểm tra, hoặc sang câu tiếp theo |
| `B` | Đánh dấu câu |

Tiến độ được lưu trong `localStorage` của trình duyệt. Dữ liệu không được gửi đi đâu, nhưng cũng không đồng bộ giữa các máy và sẽ mất nếu bạn xoá dữ liệu trình duyệt.

## Nội dung các bài

| Bài | Chủ đề | Thẻ kiến thức | Câu hỏi |
|---:|---|---:|---:|
| 1 | Bộ xử lý ngôn ngữ và trình biên dịch | 5 | 34 |
| 2 | Các pha chính của chương trình dịch | 5 | 35 |
| 3 | Văn phạm sản sinh | 8 | 60 |
| 4 | BNF và sơ đồ cú pháp | 5 | 38 |
| 5 | Bộ phân tích từ vựng | 7 | 45 |
| 6 | Phân tích cú pháp trên xuống có quay lui | 7 | 39 |
| 7 | Phân tích cú pháp tiền định | 7 | 54 |
| 8 | Văn phạm LL(k) | 6 | 43 |
| 9 | Phương pháp đệ quy trên xuống | 6 | 45 |
| 10 | Phân tích ngữ nghĩa | 8 | 53 |
| 11 | Sinh mã trung gian | 7 | 46 |
| 12 | Tối ưu mã | 6 | 39 |
| 13 | Sinh mã đích | 6 | 44 |

Số bài trùng với số slide, ví dụ Bài 7 ứng với `Slides/unit7.pdf`. Slide đôi khi cũng có lỗi, chẳng hạn ở trang 25 của Bài 3. Những chỗ đã phát hiện được ghi chú trong phần kiến thức.

## Cấu trúc repo

| Đường dẫn | Nội dung |
|---|---|
| [`web/`](web/) | Mã nguồn web, dữ liệu câu hỏi và script kiểm tra |
| [`Slides/`](Slides/) | Slide môn học, từ `unit1.pdf` đến `unit13.pdf` |
| [`design/`](design/) | Bản thiết kế và bảng đo độ phủ của từng bài |
| [`refs/`](refs/) | Đề thi và bài tập tham khảo từ các trường khác |
| [`docs/`](docs/README.md) | Tài liệu thiết kế và quy trình ra đề |
| `1_Scanner/` đến `5_Semantics_Part4/` | Bài nộp thực hành |
| [`PLAN.md`](PLAN.md) | Kế hoạch triển khai |

Web viết bằng HTML, CSS và JavaScript thuần. Giao diện dùng [Tabler](https://tabler.io) với bảng màu [Orbit](https://orbit.kiwi) và icon [Phosphor](https://phosphoricons.com), phần tô màu code dùng [Prism.js](https://prismjs.com).

## Đóng góp

Thấy đáp án sai hoặc giải thích khó hiểu? Hãy [mở một issue](https://github.com/truongcongchua/can-this-love-be-compiled/issues), ghi rõ số bài và chép lại đề của câu đó.

Nếu muốn sửa trực tiếp:

1. Tách nhánh mới từ `develop`.
2. Sửa dữ liệu của bài trong `web/data/`, ví dụ `ch07.js` cho Bài 7. Cách viết từng loại câu có trong [web/README.md](web/README.md).
3. Chạy các lệnh kiểm tra bên dưới (cần Node.js).
4. Tạo pull request vào `develop`.

```bash
node web/tools/validate.js
node web/tools/check-ch07.js
```

`validate.js` kiểm tra cấu trúc của toàn bộ câu hỏi và cách chấm điểm. Mỗi script `check-chNN.js` tính lại các đáp án cần tính toán của bài tương ứng. Một số bài có thêm script `check-chNN-nang-cao.js` cho bộ câu nâng cao.

Khi thêm câu hỏi mới, đề cần được thiết kế và duyệt trước khi viết vào dữ liệu. Quy trình đầy đủ nằm trong [AGENTS.md](AGENTS.md).

## Bài thực hành

Đây là các bài nộp có điểm cao nhất trong [contest thực hành kỳ 20261 trên HUSTack](https://hustack.soict.ai/programming-contest/student-view-contest-detail/phucta-thuc-hanh-ctd-20261). Nếu nhiều lần nộp bằng điểm nhau thì lấy lần mới nhất.

| Bài | Mã nguồn | Điểm | Test đạt |
|---|---|---:|---:|
| Scanner | [`1_Scanner/`](1_Scanner/) | 100 | 7/7 |
| Parser | [`2_Parser/`](2_Parser/) | 80 | 6/7 |
| Semantics Analysis, Part 2 V2 | [`3_Semantics_Part2_V2/`](3_Semantics_Part2_V2/) | 100 | 6/6 |
| Semantics Analysis, Part 3 | [`4_Semantics_Part3/`](4_Semantics_Part3/) | 50 | 5/5 |
| Semantics Analysis, Part 4 | [`5_Semantics_Part4/`](5_Semantics_Part4/) | 100 | 6/6 |

Mỗi bài là một file C độc lập, biên dịch được bằng `gcc`. Thụt lề đã được dựng lại vì công cụ lấy code từ HUSTack làm mất khoảng trắng đầu dòng. Code khung thuộc về các tác giả ghi ở đầu mỗi file.

Nếu bạn đang học môn này, hãy dùng code để tham khảo và tự viết bài của mình.

## Bản quyền

Slide, đề thi và tài liệu tham khảo thuộc về tác giả và các trường tương ứng, được lưu ở đây cho mục đích học tập. Tabler, Orbit và Phosphor dùng giấy phép MIT ([Tabler](web/vendor/tabler/LICENSE), [Orbit](web/vendor/orbit/LICENSE), [Phosphor](web/vendor/phosphor/LICENSE)). Phần còn lại của repo hiện chưa có giấy phép riêng.
