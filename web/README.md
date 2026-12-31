# Web ôn thi cuối kì IT3323 – Xây dựng chương trình dịch

Web ôn thi trắc nghiệm cho môn **IT3323 – Xây dựng chương trình dịch**: tổng hợp kiến thức theo bài, quiz nhiều dạng từ dễ đến vận dụng cao, có đáp án và giải thích.

> **Trạng thái:** đang phát triển. Khung web và engine quiz đã chạy được; **Bài 3** đã đủ nội dung (7 thẻ kiến thức, 34 câu, 5 bài tự luận); bài 5, 8, 9, 11 mới có 17 câu mẫu. Các bài còn lại chưa có dữ liệu nên chưa hiện trên trang chủ.

## Chạy thử
Không cần cài đặt hay build.

- **Cách nhanh nhất:** mở `web/index.html` trong trình duyệt.
- **Hoặc chạy server cục bộ** (khuyến nghị):
  ```bash
  python -m http.server 5173 --directory web
  ```
  rồi mở <http://localhost:5173>.

Giao diện dùng [Tabler](https://tabler.io) 1.8.5 (MIT), lưu sẵn trong `web/vendor/tabler/` nên không cần mạng. Màu, bo góc và bóng đổ lấy từ token của [Orbit](https://orbit.kiwi) 11.0.0 (MIT), phủ lên biến của Tabler trong `css/orbit.css`; icon là [Phosphor](https://phosphoricons.com) 2.1.2 (MIT), nét regular. Cả hai cũng lưu sẵn trong `web/vendor/`. Prism.js (tô màu code) và font Be Vietnam Pro lấy từ CDN: khi offline, web vẫn chạy, chỉ mất phần tô màu và dùng font của máy.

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
  css/style.css      # phần bổ sung cho Tabler (ô đáp án, code, danh sách câu)
  css/orbit.css      # phủ token Orbit lên biến Tabler, cỡ icon
  vendor/            # tabler, orbit (token), phosphor (icon): không sửa trực tiếp
  js/
    util.js          # tiện ích, mini-markdown an toàn
    store.js         # lưu tiến độ (localStorage)
    quiz-engine.js   # chấm điểm, chọn câu, phiên làm bài
    renderers.js     # hiển thị 6 loại câu hỏi
    app.js           # router và các màn hình
  data/
    _registry.js     # sổ đăng ký dữ liệu
    ch03.js          # Bài 3 – Văn phạm sản sinh
    sample.js        # câu hỏi mẫu (bài 5, 8, 9, 11)
  tools/
    validate.js      # kiểm tra dữ liệu và engine
    check-ch03.js    # kiểm lại đáp án tính toán của Bài 3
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
Mỗi loại câu cần các trường riêng: `blanks` và `{{id}}` trong `code` cho `cloze`; `rows`, `cols`, `answer` dạng `"hàng|cột"` cho `table` (thêm `placeholder` cùng dạng khoá nếu muốn gợi ý mờ riêng cho từng ô); `items`, `answerOrder` cho `order`; `parts` cho `scenario`. Câu nào (và ý con nào của `scenario`) cũng có thể gọi ảnh, bảng luật, mã của slide bằng khóa khai báo trong `web/data/_figures.js`: `images` hiện ngay dưới đề, `lookup` là khối tra cứu gập lại, `answerImages` hiện sau khi chấm. Ví dụ: `images: ["ch08-factor"]`. Xem `web/data/sample.js` để có ví dụ của cả 6 loại.

## Kiểm tra dữ liệu
```bash
node web/tools/validate.js
```
Với bài có tính toán, chạy thêm script kiểm đáp án của bài đó, vd `node web/tools/check-ch03.js`.

Validator kiểm tra: id không trùng, mỗi câu có giải thích, đáp án hợp lệ, lỗ code khớp, đáp án chuẩn đạt điểm tối đa, một số test chấm điểm.

## Tài liệu thiết kế
- [Kế hoạch triển khai](../PLAN.md)
- [Tài liệu thiết kế trong `docs/`](../docs/README.md): chia module, kiến trúc tri thức, trọng tâm môn học, thứ tự thiết kế bài tập.

## Lưu ý
- Câu hỏi mẫu do AI soạn từ slide và code bài thực hành; **cần đối chiếu với slide** trước khi dùng để học.
- Đề cuối kỳ gồm trắc nghiệm và tự luận. Bài tự luận từng bước dùng loại `scenario` với `essay: true`: làm ra giấy, trả lời các câu kiểm tra, rồi đối chiếu lời giải đầy đủ.
- Nguồn nguyên liệu: slide môn học và các bài thực hành (Scanner, Parser, Semantics) của tác giả.
