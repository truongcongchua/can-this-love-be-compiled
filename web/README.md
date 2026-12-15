# Web ôn thi cuối kì IT3323 – Xây dựng chương trình dịch

Web ôn thi trắc nghiệm cho môn **IT3323 – Xây dựng chương trình dịch**: tổng hợp kiến thức theo bài, quiz nhiều dạng từ dễ đến vận dụng cao, có đáp án và giải thích.

> **Trạng thái:** đang phát triển. Khung web và engine quiz đã chạy được; nội dung mới có **18 câu mẫu** cho bài 3, 5, 8, 9, 11. Các bài còn lại chưa có dữ liệu nên chưa hiện trên trang chủ.

## Chạy thử
Không cần cài đặt hay build.

- **Cách nhanh nhất:** mở `web/index.html` trong trình duyệt.
- **Hoặc chạy server cục bộ** (khuyến nghị):
  ```bash
  python -m http.server 5173 --directory web
  ```
  rồi mở <http://localhost:5173>.

Trang dùng CDN cho Prism.js (tô màu code). Khi offline, web vẫn chạy, chỉ mất phần tô màu.

## Chức năng
- **Tổng hợp kiến thức** theo từng bài (slide), kèm mục "Lỗi hay nhầm".
- **Quiz theo bài**, chọn theo bài, mức độ, loại câu, số câu, nguồn (tất cả / câu đã sai / câu đã đánh dấu).
- **6 loại câu hỏi:**
  | Loại | Mô tả |
  |---|---|
  | `single` | Chọn 1 đáp án |
  | `multi` | Chọn nhiều đáp án (có thể chấm điểm một phần) |
  | `cloze` | Đục lỗ code, chọn đoạn code đúng cho từng chỗ trống |
  | `table` | Điền bảng (First/Follow, loại token…) |
  | `order` | Sắp xếp đúng thứ tự |
  | `scenario` | Tình huống nhiều bước (vận dụng cao) |
- **4 mức độ:** Nhớ, Hiểu, Vận dụng, Vận dụng cao.
- **Giải thích đáp án:** mỗi câu có lời giải, mỗi đáp án sai có lý do.
- **Hai chế độ:** luyện tập (xem đáp án ngay) và kiểm tra (chấm cuối bài).
- **Thi thử** 20 câu xếp từ dễ đến khó, **ôn câu sai**, **đánh dấu câu**.
- Tiến độ lưu trong `localStorage` của trình duyệt; giao diện sáng/tối; phím tắt: `1`–`9` chọn đáp án, `Enter` kiểm tra / câu tiếp, `B` đánh dấu.

## Cấu trúc thư mục
```
web/
  index.html
  css/style.css
  js/
    util.js          # tiện ích, mini-markdown an toàn
    store.js         # lưu tiến độ (localStorage)
    quiz-engine.js   # chấm điểm, chọn câu, phiên làm bài
    renderers.js     # hiển thị 6 loại câu hỏi
    app.js           # router và các màn hình
  data/
    _registry.js     # sổ đăng ký dữ liệu
    sample.js        # câu hỏi mẫu
  tools/validate.js  # kiểm tra dữ liệu và engine
```
Dùng script thường (không ES module) để mở được bằng `file://`.

## Thêm nội dung
Dữ liệu mỗi bài nằm trong một file `data/*.js`, gọi `DATA.add({...})` rồi thêm `<script>` tương ứng vào `index.html` (sau `_registry.js`).

```js
DATA.add({
  id: 7, title: 'Phân tích cú pháp tiền định',
  notes: [{ title: '...', body: 'Văn bản, hỗ trợ `code`, **đậm**, ```khối code```', pitfalls: ['...'] }],
  questions: [{
    id: 'ch7-q01', type: 'single', level: 2,
    stem: 'Câu hỏi...',
    options: [{ id: 'a', text: '...', why: 'Vì sao đúng/sai' }, /* ... */],
    answer: ['a'],
    explanation: 'Giải thích tổng thể',
    ref: 'Bài 7'
  }]
});
```
Mỗi loại câu cần các trường riêng: `blanks` và `{{id}}` trong `code` cho `cloze`; `rows`, `cols`, `answer` dạng `"hàng|cột"` cho `table`; `items`, `answerOrder` cho `order`; `parts` cho `scenario`. Xem `web/data/sample.js` để có ví dụ của cả 6 loại.

## Kiểm tra dữ liệu
```bash
node web/tools/validate.js
```
Kiểm tra: id không trùng, mỗi câu có giải thích, đáp án hợp lệ, lỗ code khớp, đáp án chuẩn đạt điểm tối đa, một số test chấm điểm.

## Tài liệu thiết kế
- [Kế hoạch triển khai](../PLAN.md)
- [Tài liệu thiết kế trong `docs/`](../docs/README.md): chia module, kiến trúc tri thức, trọng tâm môn học, thứ tự thiết kế bài tập.

## Lưu ý
- Câu hỏi mẫu do AI soạn từ slide và code bài thực hành; **cần đối chiếu với slide** trước khi dùng để học.
- Đề cuối kỳ gồm trắc nghiệm và tự luận; chế độ tự luận từng bước chưa có trên web.
- Nguồn nguyên liệu: slide môn học và các bài thực hành (Scanner, Parser, Semantics) của tác giả.
