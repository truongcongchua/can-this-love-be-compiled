# 04. Trọng tâm môn học (từ việc đọc 13 slide)

Cập nhật: 15/12/2026. Văn bản trích từ slide: mỗi slide ghi là **"Bài N"** (không phải "Chương"); web tạm gọi là chương/unit.

## Thông tin thi (unit 1, trang 6)
- Giữa kỳ **50%**: đánh giá bài thực hành.
- Cuối kỳ **50%**: **thi trắc nghiệm kết hợp tự luận.**
- → Web ôn thi cần thêm dạng **tự luận có lời giải từng bước** (tính tay), không chỉ trắc nghiệm.

## Slide không ghi trọng số từng chương
Phần xếp hạng dưới đây là **suy luận từ bằng chứng** (số bước tính tay/thuật toán, ví dụ làm mẫu, độ lặp lại, bài thực hành), **không phải thông tin chính thức**. Nên đối chiếu với đề cương, đề các năm trước hoặc giảng viên.

## Xếp hạng
### Nhóm 1 – trọng tâm (nhiều thuật toán, tính tay, và/hoặc có bài thực hành)
| Unit | Vì sao | Nội dung chính |
|---|---|---|
| **7** Phân tích tiền định | Nhiều thuật toán kinh điển cho tự luận | Khử đệ quy trái, nhân tử trái, bảng phân tích M, FIRST/FOLLOW, theo dõi stack |
| **3** Văn phạm | Khử đệ quy trái xuất hiện **ở cả unit 3 và unit 7** (được nhấn mạnh) | Suy dẫn, cây, nhập nhằng, khử nhập nhằng, khử đệ quy trái |
| **8** LL(k) | Định lý điều kiện LL(1) | FIRSTk/FOLLOWk, kiểm tra LL(1) trên KPL, biến đổi sơ đồ |
| **9** Đệ quy trên xuống | Gắn trực tiếp bài thực hành Parser | `eat`, `compileStatement`, `compileTerm`, FOLLOW trong nhánh ε |
| **10** Ngữ nghĩa | Dài nhất (51 trang); **3/5 bài thực hành là Semantics** | Bảng ký hiệu, phạm vi, kiểm tra kiểu, định nghĩa tựa cú pháp, tham số/hàm |
| **11** Mã trung gian | Quy tắc dịch có hệ thống | Mã ba địa chỉ, bộ bốn/ba, biểu thức logic, if/while |

### Nhóm 2 – quan trọng, hẹp hơn
| Unit | Ghi chú |
|---|---|
| **5** Từ vựng | Trang 1–26 (ôtômat, cài đặt scanner) liên quan bài thực hành Scanner; trang 27–47 là công cụ sinh scanner (regex, Flex) – nặng về công cụ |
| **13** Sinh mã đích | Máy ngăn xếp, sinh mã lệnh gán/if/while/for, gọi hàm; nhiều trang gắn KPL |
| **12** Tối ưu mã | Trông 34 trang nhưng ~13 trang lặp lại "loại biểu thức con chung"; thực chất 3 kỹ thuật: khối cơ bản, CSE, truyền hằng/copy |
| **6** Quay lui | Thuật toán và hình trạng là lý thuyết; nhận xét cuối (độ phức tạp mũ, khó báo lỗi) hợp trắc nghiệm |

### Nhóm 3 – nền tảng, chủ yếu trắc nghiệm lý thuyết
- **1** Giới thiệu, thế hệ ngôn ngữ, compiler/interpreter.
- **2** Các pha tổng quan.
- **4** BNF/EBNF; trang 9–14 và 17–25 là bảng văn phạm và sơ đồ cú pháp KPL (tài liệu tham chiếu, không phải khái niệm mới).

## Giải đáp các câu hỏi mở trước đó
1. **First/Follow dạy ở đâu?** Ở **unit 7** (trang 24–25, ví dụ có ε trang 28–30); unit 8 dùng chúng cho điều kiện LL(1). → Chỗ cắt **M4 (6–7) | M5 (8–9)** hợp lý: M4 chứa định nghĩa, M5 chứa ứng dụng.
2. **Unit 5 và unit 10 tách bài nhỏ được không?** Có.
   - Unit 5: (a) ôtômat và luật từ vựng, tr. 2–16; (b) cài đặt scanner, tr. 17–26; (c) bộ sinh scanner/regex/Flex, tr. 27–47.
   - Unit 10: (a) phạm vi và bảng ký hiệu, tr. 4–16; (b) kiểm tra kiểu và hệ thống kiểu, tr. 17–24; (c) định nghĩa tựa cú pháp và thuộc tính, tr. 25–33; (d) ứng dụng KPL: biểu thức, lệnh, hàm, tham số, chuyển đổi kiểu, tr. 34–51.
3. **Unit 12 và 13 có dùng lẫn nhau không?** Không phụ thuộc bắt buộc; unit 13 (tr. 34) nói sinh mã đích từ mã ba địa chỉ (đã tối ưu hoặc chưa). Giữ hai bài **song song** trong M8.

## Hệ quả cho thiết kế
- Dồn số câu và công sức B0/B1 cho **nhóm 1**; nhóm 3 làm gọn.
- Phân bổ gợi ý số câu: nhóm 1 ≈ 55%, nhóm 2 ≈ 30%, nhóm 3 ≈ 15%.
- Thêm **chế độ tự luận từng bước** (First/Follow, khử đệ quy trái, bảng LL(1), mã ba địa chỉ).
- Thi thử theo trọng số nhóm, không đều theo slide.
