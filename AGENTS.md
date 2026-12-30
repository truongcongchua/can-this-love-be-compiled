# Web ôn thi IT3323 – Xây dựng chương trình dịch

Web tĩnh (HTML/CSS/JS thuần, không build) ôn thi cuối kỳ. Slide ở `Slides/unitN.pdf` (mỗi slide là "Bài N"); code bài thực hành ở các thư mục `1_Scanner` … `5_Semantics_Part4`. Kế hoạch: [PLAN.md](PLAN.md); tài liệu thiết kế: [docs/](docs/README.md). Giao tiếp và nội dung bằng tiếng Việt.

## Quy tắc bắt buộc
- **Thiết kế trước, chờ duyệt rồi mới làm.** Mỗi slide có blueprint `design/chNN.md`; chỉ viết nội dung `web/data/chNN.js` khi blueprint ghi "ĐÃ DUYỆT". Quy trình đầy đủ: [docs/06-quy-trinh-thiet-ke-bai-tap.md](docs/06-quy-trinh-thiet-ke-bai-tap.md).
- Thứ tự làm các slide: [docs/05-design-order.md](docs/05-design-order.md).
- **Đề nâng cao** (bộ câu khó bổ sung cho bài đã duyệt, file `design/chNN-nang-cao.md`): theo [docs/07-quy-trinh-de-nang-cao.md](docs/07-quy-trinh-de-nang-cao.md).
- **Slide có thể sai.** Đối chiếu ví dụ với định nghĩa/công thức; mọi đáp án tính toán phải được script kiểm (mẫu `web/tools/check-ch03.js`).
- Câu mức 3–4 dùng ví dụ **không có trong slide**; mọi câu có `explanation`, mọi đáp án có `why`, `ref` ghi số trang.
- **Rà soát đề trước khi trình duyệt** bằng skill `education-agent-skills:assessment-validity-checker` (và `coverage-audit` khi có nguồn ngoài). Đây là giai đoạn 5 của quy trình dưới đây.

## Quy trình ra đề (từ đầu đến cuối)
Áp dụng cho cả blueprint một bài (`design/chNN.md`) và đề nâng cao (`design/chNN-nang-cao.md`). Bảng này là khung chung; hai cột giữa chỉ chỗ viết đầy đủ cho từng loại. Không bỏ giai đoạn nào; giai đoạn không áp dụng thì ghi lý do trong blueprint.

| # | Giai đoạn | Blueprint một bài | Đề nâng cao | Đầu ra | Ai |
|---|---|---|---|---|---|
| 1 | Thu thập đầu vào | Đọc **toàn bộ** slide ([06](docs/06-quy-trinh-thiet-ke-bai-tap.md) bước 1); nếu lấy ví dụ từ nguồn ngoài thì tìm và lưu theo [07](docs/07-quy-trinh-de-nang-cao.md) mục 7 | Tìm nguồn, tải file dùng lâu dài vào `refs/<tên>/`, kiểm file, ghi `README.md`, ghi mức tin cậy: làm theo [07](docs/07-quy-trinh-de-nang-cao.md) mục 7 "Tìm và lưu nguồn bài tập" | ghi chú slide; mục 0 của blueprint nâng cao; `refs/…/README.md` nếu tải file | Claude |
| 2 | Viết blueprint | [06](docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 2 | [07](docs/07-quy-trinh-de-nang-cao.md) bước 3–4, mục 3–4; đọc cả nội dung câu đã có trong `web/data/chNN.js` | `design/chNN.md` hoặc `design/chNN-nang-cao.md`, trạng thái **CHỜ DUYỆT** | Claude |
| 3 | Đo độ phủ | `design/chNN-coverage.md` ([06](docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 3) | **Bắt buộc** chạy `coverage-audit` với nguồn mới, thêm dòng vào `design/nguon-ngoai-coverage.md`; làm ngay sau giai đoạn 1, **trước** khi viết ([07](docs/07-quy-trinh-de-nang-cao.md) bước 2) | file độ phủ | Claude |
| 4 | Kiểm đáp án bằng script nháp | mọi đáp án tính toán **và** mọi phương án nhiễu ([06](docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 5) | như cột bên ([07](docs/07-quy-trinh-de-nang-cao.md) mục 5) | mục "Kiểm đáp án" của blueprint, kèm số kiểm tra đúng | Claude |
| 5 | **Rà soát** | mục "Rà soát đề…" bên dưới | như cột bên | mục "Kết quả rà soát" của blueprint (nặng / vừa / nhẹ) | Claude |
| 6 | Sửa sau rà soát | theo quy tắc sửa ở mục "Rà soát đề…" bước 4–5 | như cột bên | mục "Lịch sử sửa"; chạy lại giai đoạn 4 cho câu đã sửa | Claude, bạn |
| 7 | **Duyệt** | các điểm ở mục "Cần bạn quyết định" | như cột bên | trạng thái **ĐÃ DUYỆT** | **Bạn** |
| 8 | Viết nội dung | `web/data/chNN.js`, thêm `<script>` vào `web/index.html` | ghi tiếp vào cùng `web/data/chNN.js` | file dữ liệu | Claude |
| 9 | Kiểm trước khi báo xong | script nháp gộp vào `web/tools/check-chNN.js`; chạy mục "Kiểm tra trước khi báo xong" | như cột bên | script và validator pass; đã dựng thử mọi câu trên web | Claude |
| 10 | Commit, push | mục "Git" bên dưới | như cột bên | | **Bạn** quyết |

**Không làm giai đoạn 8 khi blueprint chưa ĐÃ DUYỆT. Không trình duyệt (giai đoạn 7) khi chưa có mục "Kết quả rà soát".**

## Kiểm tra trước khi báo xong
```bash
node web/tools/validate.js
node web/tools/check-chNN.js   # NN là bài vừa viết, vd check-ch03.js
```
Sau đó mở web (cấu hình `web-on-thi` trong `.claude/launch.json`, cổng 5173) và dựng thử mọi câu của bài vừa viết.

## Rà soát đề của một bài bằng Claude Education Skills Library
Giai đoạn 5–6 của quy trình trên: làm sau khi blueprint đã có đủ câu và đã chạy script kiểm (giai đoạn 4), **trước khi** trình duyệt. Áp dụng như nhau cho `design/chNN.md` và `design/chNN-nang-cao.md`. Trong Claude Code, gọi skill qua công cụ Skill với tên `education-agent-skills:<tên>`; `args` ghi file cần soát, môn IT3323, đối tượng sinh viên đại học, trả lời tiếng Việt. Agent khác không có skill thì làm theo cùng các tiêu chí dưới đây.

| Việc | Skill | Dùng khi |
|---|---|---|
| Soát độ hiệu lực của bộ câu | `assessment-validity-checker` | Luôn làm cho mọi blueprint |
| Đối chiếu nguồn bài tập ngoài hoặc slide với blueprint | `coverage-audit` | **Bắt buộc** khi có nguồn mới trong `refs/` hoặc làm đề nâng cao; tùy chọn khi chỉ muốn biết dạng bài nào còn thiếu |
| Phương án nhiễu cho câu chọn | `hinge-question-designer`, `erroneous-example-designer` | Phương án nhiễu yếu, đoán bừa dễ đúng |
| Thang điểm tự luận | `criterion-referenced-rubric-generator` | Tự luận mới chỉ có lời giải mẫu |
| Lời giải từng bước | `worked-example-fading-designer` | Tự luận dài, nhiều bước |
| Câu scenario dài | `cognitive-load-analyser` | Đề dài, nhiều ký hiệu, khó đọc |

**Quy trình**
1. Đọc blueprint, `design/chNN-coverage.md` và `web/data/chNN.js` (nếu đã có câu) để biết bộ câu hiện tại. Với đề nâng cao, đọc thêm `design/chNN.md` và nội dung câu (không chỉ ID) trong `web/data/chNN.js`; nếu dạng bài giáp bài khác (vd Bài 7 và Bài 8) thì đọc cả blueprint bài đó. Kiểm "trùng câu cũ" phải so với câu đã viết thật, không chỉ với blueprint.
2. Chạy `assessment-validity-checker`. Với từng câu, kiểm các lỗi sau, mỗi lỗi kèm ID câu và cách sửa:
   - **Đáp án mơ hồ:** có hai đáp án đều bảo vệ được, thường do đề chưa nêu rõ quy tắc tính.
   - **Trùng câu cũ:** cùng định nghĩa, cùng văn phạm, cùng phương án nhiễu với câu đã có trong bài.
   - **Lộ đáp án:** đáp án câu này nằm sẵn trong đề hoặc phương án của câu khác, nhất là giữa trắc nghiệm và tự luận.
   - **Sai mức Bloom:** câu dạy nội dung ngoài slide mà xếp mức 1–2.
   - **Đoán bừa dễ đúng:** ô `table` chỉ có hai mã; câu multi mà một mẹo đơn giản cũng làm đúng.
   - **Thiếu chi tiết:** cloze chưa có `choices`; scenario mới ghi "2 đúng, 2 sai" mà chưa có phương án.
   - **Tự luận thiếu thang điểm** và thiếu danh sách các đáp án khác cũng được chấp nhận.
   - **Chấm điểm:** câu multi có cần `partial` không (xem `web/js/quiz-engine.js`).
3. Chạy `coverage-audit` khi bảng trên ghi "bắt buộc" (nếu đã chạy ở giai đoạn 3 thì chỉ cần kiểm bảng đã có dòng cho mọi nguồn mới). Mỗi dạng bài của nguồn ngoài là một dòng, phân loại trực tiếp / một phần / gián tiếp / không, kèm cột "Phạm vi" (trong slide hay ngoài slide). Lưu kết quả ở `design/` (mẫu: [design/nguon-ngoai-coverage.md](design/nguon-ngoai-coverage.md)). Chỉ đề xuất bổ sung dạng **trong slide**; dạng ngoài slide (vd LR, bảng phương thức ảo, cấp phát thanh ghi) thì ghi lại rồi bỏ.
4. Ghi mục **"Kết quả rà soát"** vào blueprint, chia ba mức, mỗi lỗi kèm ID câu, lý do và cách sửa đề xuất:
   - **Nặng:** đáp án sai hoặc mơ hồ, lộ đáp án, trùng câu cũ.
   - **Vừa:** sai mức Bloom, đoán bừa dễ đúng, phương án nhiễu yếu, tự luận thiếu thang điểm.
   - **Nhẹ:** lời văn, ký hiệu, trình bày, thiếu `ref`.
   Báo bảng này cho bạn kể cả khi không có lỗi.
5. Quy tắc sửa:
   - **Claude tự sửa** khi chỉ đổi lời văn, phương án nhiễu, mức Bloom, thang điểm, mà **không** đổi văn phạm, dạng câu hay đáp án đúng.
   - **Chờ bạn đồng ý** trước khi sửa nếu phải thay câu, đổi văn phạm hoặc ví dụ, đổi đáp án đúng, hay bỏ câu. Trong lúc chờ, có thể ghi cách sửa đề xuất (đã chạy script) vào "Kết quả rà soát", nhưng chưa thay trong danh sách câu.
   - Mọi câu sửa phải chạy lại script kiểm (cùng ngôn ngữ, nhập nhằng, số cây, giá trị…) trước khi ghi vào blueprint, rồi soát lại riêng các câu đó theo bước 2.
   - Ghi mục "Lịch sử sửa": bản mấy, lỗi gì, sửa thế nào, ai đồng ý. Giữ trạng thái **CHỜ DUYỆT**; không đụng `web/data/chNN.js`. Mẫu: [design/ch03-nang-cao.md](design/ch03-nang-cao.md) mục 6 và 9.

**Lưu ý**
- Skill là khung kiểm, không phải trọng tài. Mỗi nhận xét phải tự kiểm lại trên đề cụ thể. Ví dụ: ở `ch03-nang-cao` q40, cái tưởng là "mẹo" hóa ra lại là tiêu chí đúng.
- `pdftotext` không đọc được chữ trên `Slides/unitN.pdf` (font cũ). Muốn biết slide có dạy gì thì tra `design/chNN-coverage.md`, hoặc xem trang slide bằng ảnh.
- Lời giải của nguồn ngoài (Oslo, lời giải cộng đồng của Dragon Book) có thể sai. Đáp án lấy từ đó vẫn phải chạy script kiểm và ghi nguồn trong `explanation`.

## Git: commit, push
- **Chỉ commit / push khi bạn đồng ý.** Commit và push **thẳng lên `master`**, không tách nhánh, không tạo PR (trừ khi bạn yêu cầu).
- **Trước khi làm:** ở nhánh `master`, chạy `git pull --ff-only`. Push bị từ chối vì remote có commit mới thì `git pull --rebase` rồi push lại; **không force-push**.
- **Push lên `master` là web tự deploy** (GitHub Pages, `.github/workflows/pages.yml`), nên phải làm xong mục "Kiểm tra trước khi báo xong" rồi mới push.
- **Conventional Commits, tiếng Anh:** `<type>(<scope>): <mô tả>`.
  - type: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.
  - scope thường gặp: `web`, `data`, `design`, `docs`, `tools`; vd `feat(data): add lesson 3 questions`.
- **Chia commit nhỏ, mỗi commit một thay đổi có nghĩa** và tự đứng được (vd blueprint, đo độ phủ, nội dung, script kiểm, sửa CSS là các commit riêng). Chỉ stage đúng file của việc đó; không gộp thay đổi không liên quan đang nằm trong working tree.
- Chạy `node web/tools/validate.js` (và script kiểm của bài, nếu có) trước khi commit file dữ liệu.
- Nội dung commit ghi rõ làm gì và vì sao (thay cho mô tả PR).

## Quy ước
- Ký hiệu: `→` luật sinh, `⇒` một bước suy dẫn, `⇒*` nhiều bước, `ε` xâu rỗng, `A'` ký hiệu mới khi khử đệ quy trái, `id` cho định danh.
- Dữ liệu là script thường gọi `DATA.add({...})` (để chạy được bằng `file://`); file mới phải thêm `<script>` vào `web/index.html`.
- Ô câu `table` chỉ nhận chữ gõ tay → dùng mã ngắn và ghi nghĩa trong đề. Chữ `**đậm**` không được chứa ký tự `*`.
- Câu hỏi và nội dung do AI soạn: ghi rõ chỗ nào là suy luận, không phải thông tin chính thức của môn học.
