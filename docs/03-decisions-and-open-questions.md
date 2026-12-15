# 03. Quyết định, việc còn mở, trạng thái

## Đã chốt
- Web tĩnh (HTML/CSS/JS thuần), dữ liệu trong file `.js` để chạy được bằng `file://`; tiến độ lưu `localStorage`.
- 6 loại câu: chọn 1, chọn nhiều, đục lỗ code, điền bảng, sắp xếp, tình huống (vận dụng cao). Mỗi câu có giải thích và lý do từng đáp án sai.
- 4 mức độ: nhớ, hiểu, vận dụng, vận dụng cao.
- Code bài thực hành được phép dùng làm nguyên liệu (đã công khai trong thư mục lớp).
- Phải có bước **B0 – thiết kế bài học và quiz** (mục tiêu, ma trận câu hỏi, đáp án nhiễu, ánh xạ code) trước khi viết nội dung; xem [../PLAN.md](../PLAN.md).

- **Thiết kế bài học theo từng slide (unit); module chỉ có tầng tổng hợp liên bài** (đường học, tiên quyết, câu tình huống liên bài, bài ôn cuối module). Chốt 15/12/2026; đã cập nhật mục B0 trong PLAN.md.

## Đề xuất, chờ xác nhận
- Chia **8 module** ([01](01-module-design.md)).
- Thứ tự học là **đồ thị tiên quyết**, không khoá cứng.
- Thêm trường `requires` vào schema câu hỏi.
- Mẫu bài theo sóng ngữ nghĩa.

## Các câu hỏi mở đã được giải đáp (xem [04](04-content-priorities.md))
1. First/Follow dạy ở **unit 7** → chỗ cắt M4|M5 giữ nguyên.
2. Unit 5 và 10 tách được thành 3 và 4 mục nhỏ theo trang.
3. Unit 12 và 13 không phụ thuộc nhau → giữ song song trong M8.

## Việc còn mở
- Trọng số từng chương trong đề thi (slide không nêu): hỏi giảng viên hoặc xem đề cũ.
- Phần **tự luận** của đề cuối kỳ: cần chế độ làm bài tự luận từng bước trên web (chưa thiết kế).

## Trạng thái triển khai (15/12/2026)
| Hạng mục | Trạng thái |
|---|---|
| Giai đoạn A: khung web + engine + 6 loại câu | **Xong**, đã kiểm thử trên trình duyệt |
| Dữ liệu | 18 câu mẫu (ch 3, 5, 8, 9, 11) trong `web/data/sample.js`; các chương còn lại chưa có |
| Validator | `node web/tools/validate.js` – pass |
| B0: blueprint thiết kế từng chương | Chưa làm (dự kiến làm M5 trước vì đã có câu mẫu và liên quan code Parser) |
| Bảng khai báo module trong `_registry.js` | Chưa làm |
| Trường `requires` và gợi ý ôn lại | Chưa làm |
| Thống kê (biểu đồ), thi thử theo trọng số module | Chưa làm (giai đoạn D) |

## Ghi chú
- Nội dung 18 câu mẫu do Claude soạn từ slide và code, **cần đối chiếu lại với slide** trước khi dùng thật.
- Chưa thử trên điện thoại thật.
- Skill `curriculum-knowledge-architecture-designer` được dùng để kiểm tra cấu trúc module; không có skill nào phù hợp cho việc viết câu hỏi/đáp án nhiễu, phần này tự làm theo blueprint B0.
