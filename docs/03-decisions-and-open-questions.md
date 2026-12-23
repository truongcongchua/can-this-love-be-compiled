# 03. Quyết định, việc còn mở, trạng thái

## Đã chốt
- Web tĩnh (HTML/CSS/JS thuần), dữ liệu trong file `.js` để chạy được bằng `file://`; tiến độ lưu `localStorage`.
- 6 loại câu: chọn 1, chọn nhiều, đục lỗ code, điền bảng, sắp xếp, tình huống (vận dụng cao). Mỗi câu có giải thích và lý do từng đáp án sai.
- 4 mức độ: nhớ, hiểu, vận dụng, vận dụng cao.
- Code bài thực hành được phép dùng làm nguyên liệu (đã công khai trong thư mục lớp).
- Phải có bước **B0 – thiết kế bài học và quiz** (mục tiêu, ma trận câu hỏi, đáp án nhiễu, ánh xạ code) trước khi viết nội dung; xem [../PLAN.md](../PLAN.md).

- **Thiết kế bài học theo từng slide (unit); module chỉ có tầng tổng hợp liên bài** (đường học, tiên quyết, câu tình huống liên bài, bài ôn cuối module). Chốt 15/12/2026; đã cập nhật mục B0 trong PLAN.md.

- **Tự luận từng bước** dùng loại `scenario` có sẵn với `essay: true`, lời giải đầy đủ trong `explanation`; không đổi engine. Chốt 15/12/2026.
- **Quy trình thiết kế mỗi slide** gồm bước đo độ phủ; ghi ở [06](06-quy-trinh-thiet-ke-bai-tap.md). Slide nhóm 1 được vượt khung 18–25 câu khi cần.
- Khi slide sai (vd Bài 3 tr.17, tr.25): nội dung theo công thức tổng quát, ghi chú lỗi slide trong "Lỗi hay nhầm".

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
- ~~Phần tự luận~~: đã chốt cách làm (xem mục Đã chốt). Có thể làm renderer riêng (mở từng bước) sau nếu cần.

## Trạng thái triển khai (15/12/2026)
| Hạng mục | Trạng thái |
|---|---|
| Giai đoạn A: khung web + engine + 6 loại câu | **Xong**, đã kiểm thử trên trình duyệt |
| Dữ liệu | **Bài 3 xong**: 39 câu (34 + 5 tự luận) trong `web/data/ch03.js`, đáp án kiểm bằng `web/tools/check-ch03.js`. Còn 17 câu mẫu (bài 5, 8, 9, 11) trong `sample.js` |
| Validator | `node web/tools/validate.js` – pass |
| B0: blueprint thiết kế từng slide | Bài 3 đã duyệt và viết xong; tiếp theo **Bài 7** (thứ tự ở [05](05-design-order.md)) |
| Bảng khai báo module trong `_registry.js` | Chưa làm |
| Trường `requires` và gợi ý ôn lại | Chưa làm |
| Thống kê (biểu đồ), thi thử theo trọng số module | Chưa làm (giai đoạn D) |

## Ghi chú
- Nội dung 17 câu mẫu và 39 câu Bài 3 do Claude soạn từ slide và code, **cần đối chiếu lại với slide** trước khi dùng thật.
- Chưa thử trên điện thoại thật.
- Skill `curriculum-knowledge-architecture-designer` được dùng để kiểm tra cấu trúc module; không có skill nào phù hợp cho việc viết câu hỏi/đáp án nhiễu, phần này làm theo quy trình [06](06-quy-trinh-thiet-ke-bai-tap.md).
