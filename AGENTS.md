# Web ôn thi IT3323 – Xây dựng chương trình dịch

Web tĩnh (HTML/CSS/JS thuần, không build) ôn thi cuối kỳ. Slide ở `Slides/unitN.pdf` (mỗi slide là "Bài N"); code bài thực hành ở các thư mục `1_Scanner` … `5_Semantics_Part4`. Kế hoạch: [PLAN.md](PLAN.md); tài liệu thiết kế: [docs/](docs/README.md). Giao tiếp và nội dung bằng tiếng Việt.

## Quy tắc bắt buộc
- **Thiết kế trước, chờ duyệt rồi mới làm.** Mỗi slide có blueprint `design/chNN.md`; chỉ viết nội dung `web/data/chNN.js` khi blueprint ghi "ĐÃ DUYỆT". Quy trình đầy đủ: [docs/06-quy-trinh-thiet-ke-bai-tap.md](docs/06-quy-trinh-thiet-ke-bai-tap.md).
- Thứ tự làm các slide: [docs/05-design-order.md](docs/05-design-order.md).
- **Đề nâng cao** (bộ câu khó bổ sung cho bài đã duyệt, file `design/chNN-nang-cao.md`): theo [docs/07-quy-trinh-de-nang-cao.md](docs/07-quy-trinh-de-nang-cao.md).
- **Slide có thể sai.** Đối chiếu ví dụ với định nghĩa/công thức; mọi đáp án tính toán phải được script kiểm (mẫu `web/tools/check-ch03.js`).
- Câu mức 3–4 dùng ví dụ **không có trong slide**; mọi câu có `explanation`, mọi đáp án có `why`, `ref` ghi số trang.

## Kiểm tra trước khi báo xong
```bash
node web/tools/validate.js
node web/tools/check-ch03.js
```
Sau đó mở web (cấu hình `web-on-thi` trong `.claude/launch.json`, cổng 5173) và dựng thử mọi câu của bài vừa viết.

## Rà soát đề của một bài bằng Claude Education Skills Library
Dùng sau khi có blueprint `design/chNN.md` và **trước khi** đổi trạng thái sang "ĐÃ DUYỆT". Trong Claude Code, gọi skill qua công cụ Skill với tên `education-agent-skills:<tên>`; `args` ghi file cần soát, môn IT3323, đối tượng sinh viên đại học, trả lời tiếng Việt. Agent khác không có skill thì làm theo cùng các tiêu chí dưới đây.

| Việc | Skill | Dùng khi |
|---|---|---|
| Soát độ hiệu lực của bộ câu | `assessment-validity-checker` | Luôn làm cho mọi blueprint |
| Đối chiếu nguồn bài tập ngoài hoặc slide với blueprint | `coverage-audit` | Có nguồn mới trong `refs/`, hoặc muốn biết dạng bài nào còn thiếu |
| Phương án nhiễu cho câu chọn | `hinge-question-designer`, `erroneous-example-designer` | Phương án nhiễu yếu, đoán bừa dễ đúng |
| Thang điểm tự luận | `criterion-referenced-rubric-generator` | Tự luận mới chỉ có lời giải mẫu |
| Lời giải từng bước | `worked-example-fading-designer` | Tự luận dài, nhiều bước |
| Câu scenario dài | `cognitive-load-analyser` | Đề dài, nhiều ký hiệu, khó đọc |

**Quy trình**
1. Đọc blueprint, `design/chNN-coverage.md` và `web/data/chNN.js` (nếu đã có câu) để biết bộ câu hiện tại.
2. Chạy `assessment-validity-checker`. Với từng câu, kiểm các lỗi sau, mỗi lỗi kèm ID câu và cách sửa:
   - **Đáp án mơ hồ:** có hai đáp án đều bảo vệ được, thường do đề chưa nêu rõ quy tắc tính.
   - **Trùng câu cũ:** cùng định nghĩa, cùng văn phạm, cùng phương án nhiễu với câu đã có trong bài.
   - **Lộ đáp án:** đáp án câu này nằm sẵn trong đề hoặc phương án của câu khác, nhất là giữa trắc nghiệm và tự luận.
   - **Sai mức Bloom:** câu dạy nội dung ngoài slide mà xếp mức 1–2.
   - **Đoán bừa dễ đúng:** ô `table` chỉ có hai mã; câu multi mà một mẹo đơn giản cũng làm đúng.
   - **Thiếu chi tiết:** cloze chưa có `choices`; scenario mới ghi "2 đúng, 2 sai" mà chưa có phương án.
   - **Tự luận thiếu thang điểm** và thiếu danh sách các đáp án khác cũng được chấp nhận.
   - **Chấm điểm:** câu multi có cần `partial` không (xem `web/js/quiz-engine.js`).
3. Khi cần, chạy `coverage-audit`. Mỗi dạng bài của nguồn ngoài là một dòng, phân loại trực tiếp / một phần / gián tiếp / không, kèm cột "Phạm vi" (trong slide hay ngoài slide). Lưu kết quả ở `design/` (mẫu: [design/nguon-ngoai-coverage.md](design/nguon-ngoai-coverage.md)). Chỉ đề xuất bổ sung dạng **trong slide**; dạng ngoài slide (vd LR, bảng phương thức ảo, cấp phát thanh ghi) thì ghi lại rồi bỏ.
4. Báo kết quả theo mức nặng / vừa / nhẹ, rồi **chờ bạn đồng ý** mới sửa blueprint.
5. Khi sửa: mọi câu thay mới phải chạy qua script kiểm (cùng ngôn ngữ, nhập nhằng, số cây, giá trị…) trước khi ghi vào blueprint. Thêm mục "Lịch sử sửa" ghi lỗi nào đã sửa ra sao. Giữ trạng thái **CHỜ DUYỆT**; không đụng `web/data/chNN.js`. Mẫu: [design/ch03-nang-cao.md](design/ch03-nang-cao.md) mục 6 và 9.

**Lưu ý**
- Skill là khung kiểm, không phải trọng tài. Mỗi nhận xét phải tự kiểm lại trên đề cụ thể. Ví dụ: ở `ch03-nang-cao` q40, cái tưởng là "mẹo" hóa ra lại là tiêu chí đúng.
- `pdftotext` không đọc được chữ trên `Slides/unitN.pdf` (font cũ). Muốn biết slide có dạy gì thì tra `design/chNN-coverage.md`, hoặc xem trang slide bằng ảnh.
- Lời giải của nguồn ngoài (Oslo, lời giải cộng đồng của Dragon Book) có thể sai. Đáp án lấy từ đó vẫn phải chạy script kiểm và ghi nguồn trong `explanation`.

## Git: commit, push, PR
- **Chỉ commit / push / tạo PR khi bạn đồng ý.** Không commit thẳng lên `develop` hay `master`.
- **Nhánh:** tách từ `develop` mới nhất, mỗi nhánh một việc, tên `<type>/<mô-tả-ngắn>` (vd `feat/lesson-03`, `docs/design-process`, `fix/pitfall-css`).
- **Conventional Commits, tiếng Anh:** `<type>(<scope>): <mô tả>`.
  - type: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.
  - scope thường gặp: `web`, `data`, `design`, `docs`, `tools`; vd `feat(data): add lesson 3 questions`.
- **Chia commit nhỏ, mỗi commit một thay đổi có nghĩa** và tự đứng được (vd blueprint, đo độ phủ, nội dung, script kiểm, sửa CSS là các commit riêng). Chỉ stage đúng file của việc đó; không gộp thay đổi không liên quan đang nằm trong working tree.
- Chạy `node web/tools/validate.js` (và script kiểm của bài, nếu có) trước khi commit file dữ liệu.
- **PR vào `develop`** (không vào `master`), mô tả gồm: làm gì, vì sao, đã kiểm tra thế nào, việc còn lại.

## Quy ước
- Ký hiệu: `→` luật sinh, `⇒` một bước suy dẫn, `⇒*` nhiều bước, `ε` xâu rỗng, `A'` ký hiệu mới khi khử đệ quy trái, `id` cho định danh.
- Dữ liệu là script thường gọi `DATA.add({...})` (để chạy được bằng `file://`); file mới phải thêm `<script>` vào `web/index.html`.
- Ô câu `table` chỉ nhận chữ gõ tay → dùng mã ngắn và ghi nghĩa trong đề. Chữ `**đậm**` không được chứa ký tự `*`.
- Câu hỏi và nội dung do AI soạn: ghi rõ chỗ nào là suy luận, không phải thông tin chính thức của môn học.
