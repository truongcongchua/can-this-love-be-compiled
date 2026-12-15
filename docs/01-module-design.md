# 01. Thiết kế module

## Vấn đề
13 slide có độ dài chênh lệch lớn (unit 5: 47 trang, unit 10: 51 trang, unit 2: 17 trang, unit 8–9: 20–21 trang). Các câu hỏi khó thường xuyên qua nhiều bài (loại đệ quy trái → tính First/Follow → viết hàm đệ quy), nên không thể mỗi slide một ngăn riêng.

## Nguyên tắc
- **Module = nhóm chủ đề để điều hướng và lọc quiz.**
- **Bài (lesson) = một slide**, vẫn là đơn vị học thật sự: 1 trang kiến thức + khoảng 15–25 câu.
- Giữ `chapter` = số unit (id câu hỏi như `ch8-q03` không đổi) để truy ngược về slide.
- Mỗi module có mục "Tổng hợp liên bài" cho câu tình huống nhiều bước.

## Số trang theo slide
| Unit | Trang | Unit | Trang |
|---|---|---|---|
| 1 | 25 | 8 | 21 |
| 2 | 17 | 9 | 20 |
| 3 | 25 | 10 | 51 |
| 4 | 25 | 11 | 35 |
| 5 | 47 | 12 | 34 |
| 6 | 29 | 13 | 34 |
| 7 | 30 | | |

## Phương án đã loại
1. Mỗi slide một module: kích thước lệch quá nhiều, không có chỗ cho câu liên bài.
2. 6 module (gộp unit 6–9 và unit 11–13): hai module có ~100 trang, gấp đôi các module khác.

## Phương án đề xuất: 8 module
| Module | Unit | Trang | Ghi chú |
|---|---|---|---|
| M1. Tổng quan | 1–2 | 42 | Các pha, thành phần chính. Nên có "bản đồ các pha" cố định hiện ở mọi module |
| M2. Văn phạm | 3–4 | 50 | Văn phạm sản sinh, BNF, sơ đồ cú pháp |
| M3. Phân tích từ vựng | 5 | 47 | Tách thành 2–3 mục nhỏ; gắn với bài thực hành Scanner |
| M4. Cú pháp I: quay lui và tiền định | 6–7 | 59 | Lý thuyết thuật toán |
| M5. Cú pháp II: LL(k) và đệ quy xuống | 8–9 | 41 | Gắn với bài thực hành Parser |
| M6. Phân tích ngữ nghĩa | 10 | 51 | Chia theo mục lục: vấn đề ngữ nghĩa, bảng ký hiệu, luật phạm vi, sơ đồ dịch |
| M7. Sinh mã trung gian | 11 | 35 | Mã ba địa chỉ, biểu thức logic, lệnh điều khiển |
| M8. Tối ưu mã và sinh mã đích | 12–13 | 68 | Hai bài **song song**, không bài nào là tiên quyết của bài kia |

## Trên giao diện
- Trang chủ hiển thị module, mở ra danh sách bài kèm tiến độ.
- Quiz lọc được theo module; thi thử lấy câu theo trọng số module.
- Triển khai: thêm bảng khai báo module vào `web/data/_registry.js` (chưa làm).

## Trạng thái
**Chưa chốt.** Cần kiểm chứng chỗ cắt M4|M5 và quan hệ trong M8 (xem [03](03-decisions-and-open-questions.md)).
