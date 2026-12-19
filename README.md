# IT3323 – Ôn thi Xây dựng chương trình dịch

Web ôn thi cuối kỳ môn **IT3323 – Xây dựng chương trình dịch**: kiến thức theo từng bài, quiz nhiều dạng từ dễ đến vận dụng cao, mỗi câu đều có đáp án và lời giải thích. Repo cũng chứa slide môn học, tài liệu thiết kế và bài nộp thực hành.

> **Trạng thái:** đang phát triển. **Bài 3** (Văn phạm sản sinh) đã đủ nội dung; bài 5, 8, 9, 11 mới có câu hỏi mẫu; các bài còn lại chưa có dữ liệu nên chưa hiện trên trang chủ. Xem tiến độ chi tiết ở [PLAN.md](PLAN.md).

## Chạy thử

Không cần cài đặt hay build, chỉ cần một trình duyệt.

- **Nhanh nhất:** mở file `web/index.html`.
- **Hoặc chạy server cục bộ** (cần Python):

  ```bash
  python -m http.server 5173 --directory web
  ```

  rồi mở <http://localhost:5173>.

Trang tải Prism.js (tô màu code) và font từ CDN. Khi offline web vẫn chạy, chỉ mất phần tô màu và font.

## Web có gì

- **Kiến thức theo bài**, có mục "Lỗi hay nhầm" cho từng chủ đề.
- **Quiz tuỳ chọn:** chọn bài, mức độ, loại câu, số câu, nguồn (tất cả / câu đã sai / câu đã đánh dấu).
- **6 loại câu:** chọn một, chọn nhiều, đục lỗ code, điền bảng, sắp xếp thứ tự, tình huống nhiều bước.
- **4 mức độ:** Nhớ, Hiểu, Vận dụng, Vận dụng cao.
- **Thi thử** 20 câu xếp từ dễ đến khó, chấm cuối bài; **ôn câu sai**; **đánh dấu câu**.
- **Giải thích đầy đủ:** mỗi câu có lời giải, mỗi đáp án sai có lý do, kèm số trang slide.
- Tiến độ lưu trong `localStorage` của trình duyệt; giao diện sáng/tối.
- Phím tắt: `1`–`9` chọn đáp án, `Enter` kiểm tra / câu tiếp, `B` đánh dấu.

## Cấu trúc repo

| Thư mục / file | Nội dung |
|---|---|
| [web/](web/README.md) | Mã nguồn web (HTML/CSS/JS thuần, không build), dữ liệu câu hỏi và script kiểm tra |
| `Slides/` | Slide môn học `unit1.pdf` … `unit13.pdf` (mỗi slide là một "Bài") |
| [design/](design/) | Blueprint và bảng đo độ phủ cho từng bài, viết và duyệt trước khi soạn câu hỏi |
| [docs/](docs/README.md) | Tài liệu thiết kế: chia module, kiến trúc tri thức, thứ tự làm, quy trình ra đề |
| [PLAN.md](PLAN.md) | Kế hoạch triển khai và các mốc |
| `1_Scanner` … `5_Semantics_Part4` | Bài nộp thực hành tốt nhất (xem bên dưới) |

## Thêm nội dung và kiểm tra

Mỗi bài là một file `web/data/chNN.js` gọi `DATA.add({...})`, rồi thêm `<script>` vào `web/index.html`. Cách viết từng loại câu có trong [web/README.md](web/README.md).

Quy trình làm một bài: **blueprint** (`design/chNN.md`) → đo độ phủ → script kiểm đáp án → **rà soát** bằng skill → bạn duyệt → soạn nội dung → kiểm và xem trên web. Khung đầy đủ 10 giai đoạn: mục "Quy trình ra đề" của [AGENTS.md](AGENTS.md). Chỉ viết nội dung khi blueprint ghi "ĐÃ DUYỆT". Chi tiết: [docs/06-quy-trinh-thiet-ke-bai-tap.md](docs/06-quy-trinh-thiet-ke-bai-tap.md).

Trước khi báo xong, chạy:

```bash
node web/tools/validate.js
node web/tools/check-ch03.js
```

`validate.js` kiểm tra id không trùng, mỗi câu có giải thích, đáp án hợp lệ, lỗ code khớp, đáp án chuẩn đạt điểm tối đa. `check-ch03.js` tính lại các đáp án tính toán của Bài 3 bằng code.

## Lưu ý về nội dung

- Câu hỏi và ghi chú do AI soạn từ slide và code bài thực hành, **cần đối chiếu với slide** trước khi dùng để học. Slide cũng có thể sai: Bài 3 đã phát hiện lỗi ở tr.17 và tr.25.
- Đề cuối kỳ gồm trắc nghiệm và tự luận. Tự luận từng bước dùng loại `scenario` với `essay: true`: làm ra giấy, trả lời các câu kiểm tra, rồi đối chiếu lời giải.

---

# Bài nộp thực hành IT3323 (20261) – bài nộp tốt nhất

Contest: https://hustack.soict.ai/programming-contest/student-view-contest-detail/phucta-thuc-hanh-ctd-20261
Tổng 12 submission, 5 bài. Chọn submission điểm cao nhất của mỗi bài (nếu hòa điểm thì lấy bản nộp mới nhất).

| Thư mục | Bài | Submission chọn | Điểm | Test | Thời gian nộp |
|---|---|---|---|---|---|
| 1_Scanner | IT3323 - Scanner | bfb303 | 100 | 7/7 | 17/10/2026 21:49 |
| 2_Parser | IT3323 - Parser | a1bbf2 (hòa 80 với 97d1dc, c98d04) | 80 | 6/7 | 09/11/2026 20:52 |
| 3_Semantics_Part2_V2 | Semantics Analysis - Part 2 - V2 | a8d0b8 | 100 | 6/6 | 28/11/2026 08:54 |
| 4_Semantics_Part3 | Semantics Analysis - Part 3 | d85a99 (chỉ 1 lần nộp) | 50 | 5/5 | 12/12/2026 23:38 |
| 5_Semantics_Part4 | Semantics Analysis - Part 4 | 39509b (chỉ 1 lần nộp) | 100 | 6/6 | 12/12/2026 23:41 |

## Ghi chú
- Trang đề trên HUSTack không có mô tả bằng chữ, chỉ có "Sample Test Case" và code khung (block code).
- Thụt lề/xuống dòng trong các file đã được dựng lại (công cụ lấy code mất khoảng trắng đầu dòng).
  Nội dung code khớp bản gốc (đã đối chiếu checksum bỏ qua khoảng trắng với Part 2, 3, 4) và cả 5 file biên dịch được bằng gcc.
- Part 3 và Part 4 có kiểu xuống dòng dấu ngoặc lẫn (K&R / Allman) vì được ghép từ bản gốc.
- Part 2/3/4 là chương trình đầy đủ; khi chạy trên đầu vào mẫu (Factorial) in bảng ký hiệu bình thường.
