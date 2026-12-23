# 05. Thứ tự thiết kế bài tập theo slide

Cập nhật: 15/12/2026. Thay thế gợi ý trước đó "làm bài 8–9 trước": sau khi đọc slide, bài 7 mới là tâm của nhóm cú pháp ([04](04-content-priorities.md)).

## Nguyên tắc
1. **Bài nền làm trước bài dùng nó**, để thống nhất ký hiệu và bộ thẻ khái niệm (`requires`).
2. **Nhóm trọng tâm làm trước**, để dùng được sớm nhất.
3. **Giao từng slide xong là dùng được ngay**, không dồn đến cuối.

## Thứ tự
| # | Slide | Nhóm | Lý do đặt ở đây | Loại bài tập nổi bật |
|---|---|---|---|---|
| 1 | **Bài 3** Văn phạm | 1 | Ngắn (25 tr), nền cho chuỗi cú pháp; khử đệ quy trái xuất hiện lại ở bài 7; chốt ký hiệu và bộ thẻ dùng chung | Suy dẫn, nhập nhằng, khử đệ quy trái (điền bảng, tự luận từng bước) |
| 2 | **Bài 7** Tiền định | 1 | Trọng tâm số 1, nhiều thuật toán tính tay, nơi định nghĩa First/Follow | First/Follow, bảng LL(1), theo dõi stack, nhân tử trái |
| 3 | **Bài 8** LL(k) | 1 | Dùng First/Follow vừa làm | Kiểm tra điều kiện LL(1), tình huống vận dụng cao (đã có câu mẫu) |
| 4 | **Bài 9** Đệ quy xuống | 1 | Hoàn tất chuỗi cú pháp, dùng code Parser | Đục lỗ code, sửa lỗi code |
| 5 | **Bài 10** Ngữ nghĩa | 1 | Dài nhất, 3/5 bài thực hành; chia 4 mục nhỏ theo trang | Bảng ký hiệu, kiểm tra kiểu, đục lỗ từ ba bài Semantics |
| 6 | **Bài 11** Mã ba địa chỉ | 1 | Dùng kết quả bài 10 | Sắp xếp lệnh, đục lỗ, dịch if/while/logic |
| 7 | **Bài 5** Từ vựng | 2 | Đã có câu mẫu và code Scanner | Ôtômat, đục lỗ `readIdentKeyword`, bảng loại token |
| 8 | **Bài 13** Sinh mã đích | 2 | Dùng mã ba địa chỉ của bài 11 | Theo dõi máy ngăn xếp, sinh mã lệnh gán/if/while |
| 9 | **Bài 12** Tối ưu mã | 2 | Song song với bài 13; hẹp hơn vẻ ngoài | Khối cơ bản, loại biểu thức con chung, copy propagation |
| 10 | **Bài 6** Quay lui | 2 | Chủ yếu lý thuyết thuật toán | Hình trạng giải thuật, nhận xét độ phức tạp |
| 11 | **Bài 4, 2, 1** | 3 | Nền tảng, chủ yếu lý thuyết | Chọn 1, chọn nhiều |

## Các chuỗi
- **Chuỗi 1: bài 3 → 7 → 8 → 9** (~96 trang). Làm xong là phần cú pháp học được trọn vẹn.
- **Chuỗi 2: bài 10 → 11.**
- Hai chuỗi chứa phần lớn nội dung trọng tâm và các dạng tự luận.

## Quy trình cho mỗi slide
1. Blueprint `design/chNN.md` (mục tiêu, ma trận câu hỏi, đáp án nhiễu, ánh xạ code)
2. Bạn duyệt blueprint
3. Viết trang kiến thức
4. Viết câu hỏi (kèm lời giải từng bước cho dạng tự luận)
5. Chạy `node web/tools/validate.js` và xem thử trên web
6. Giao dùng ngay, rồi sang slide kế

Sau khi xong chuỗi cú pháp (bài 3, 7, 8, 9) thì viết `design/module-M5.md` cho phần câu liên bài.

## Việc kế tiếp
- **Bài 3: xong** (15/12/2026). Quy trình rút ra ghi ở [06](06-quy-trinh-thiet-ke-bai-tap.md).
- **Bài 7: xong** (16/12/2026).
- **Bài 8: xong** (16/12/2026); tiếp theo: blueprint **Bài 9**.
- **Bài 6: xong** (16/12/2026).
- [PLAN.md](../PLAN.md) đã cập nhật theo thứ tự này và cách làm tự luận từng bước.
