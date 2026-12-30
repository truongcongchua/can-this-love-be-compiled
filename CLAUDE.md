# Web ôn thi IT3323 – Xây dựng chương trình dịch

Web tĩnh (HTML/CSS/JS thuần, không build) ôn thi cuối kỳ. Slide ở `Slides/unitN.pdf` (mỗi slide là "Bài N"); code bài thực hành ở các thư mục `1_Scanner` … `5_Semantics_Part4`. Kế hoạch: [PLAN.md](PLAN.md); tài liệu thiết kế: [docs/](docs/README.md). Giao tiếp và nội dung bằng tiếng Việt.

## Quy tắc bắt buộc
- **Thiết kế trước, chờ duyệt rồi mới làm.** Mỗi slide có blueprint `design/chNN.md`; chỉ viết nội dung `web/data/chNN.js` khi blueprint ghi "ĐÃ DUYỆT". Quy trình đầy đủ: [docs/06-quy-trinh-thiet-ke-bai-tap.md](docs/06-quy-trinh-thiet-ke-bai-tap.md).
- Thứ tự làm các slide: [docs/05-design-order.md](docs/05-design-order.md).
- **Đề nâng cao** (bộ câu khó bổ sung cho bài đã duyệt, file `design/chNN-nang-cao.md`): theo [docs/07-quy-trinh-de-nang-cao.md](docs/07-quy-trinh-de-nang-cao.md).
- **Slide có thể sai.** Đối chiếu ví dụ với định nghĩa/công thức; mọi đáp án tính toán phải được script kiểm (mẫu `web/tools/check-ch03.js`).
- Câu mức 3–4 dùng ví dụ **không có trong slide**; mọi câu có `explanation`, mọi đáp án có `why`, `ref` ghi số trang.
- **Quy trình ra đề 10 giai đoạn** (thu thập → blueprint → độ phủ → script kiểm → rà soát → sửa → duyệt → nội dung → kiểm → commit): mục "Quy trình ra đề" trong [AGENTS.md](AGENTS.md). Áp dụng cho cả blueprint một bài và đề nâng cao.
- **Rà soát đề trước khi trình duyệt** bằng skill `education-agent-skills:assessment-validity-checker`; `coverage-audit` **bắt buộc** khi có nguồn ngoài mới hoặc làm đề nâng cao. Ghi "Kết quả rà soát" (nặng / vừa / nhẹ) vào blueprint. Thay câu, đổi văn phạm hay đáp án đúng thì chờ bạn đồng ý mới sửa. Chi tiết: mục "Rà soát đề…" trong [AGENTS.md](AGENTS.md).

## Kiểm tra trước khi báo xong
```bash
node web/tools/validate.js
node web/tools/check-chNN.js   # NN là bài vừa viết, vd check-ch03.js
```
Sau đó mở web (cấu hình `web-on-thi` trong `.claude/launch.json`, cổng 5173) và dựng thử mọi câu của bài vừa viết.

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
