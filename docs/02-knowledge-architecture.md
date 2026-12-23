# 02. Phân tích kiến trúc tri thức

Công cụ: skill `curriculum-knowledge-architecture-designer` (garethmanning/education-agent-skills, dựa trên Bernstein, Muller, Maton).

**Cơ sở phân tích:** tên bài, số trang và mục lục các slide đã đọc (rõ nhất unit 10, 11, 13); **chưa đọc hết nội dung từng slide**. Tỉ lệ bên dưới là ước chừng, không phải số đo chính xác.

## 1. Chẩn đoán
Chủ yếu **phân cấp (hierarchical)**: khoảng 75% phân cấp, 10% ngang (horizontal), 15% năng lực (dispositional).

- **Phân cấp:** văn phạm → First/Follow → LL(1) → đệ quy xuống; bảng ký hiệu; mã ba địa chỉ. Lỗi tầng dưới lan lên tầng trên (sai First → sai Follow → sai bảng LL(1) → sai hàm `compileXxx`).
- **Ngang:** unit 1–2 (bức tranh các pha), danh mục kỹ thuật tối ưu (unit 12), các cách tổ chức bộ nhớ.
- **Năng lực:** tính tay từng bước, theo dõi (trace) thuật toán, đọc code người khác, gỡ lỗi. Chỉ thể hiện qua việc làm.

## 2. Bản đồ tiên quyết
```
U1-2 (bức tranh các pha, không chặn ai)
   │
U3 Văn phạm ══▶ U4 BNF ══▶ U6 Quay lui ══▶ U7 Tiền định ══▶ U8 LL(k) ══▶ U9 Đệ quy xuống
   │ (mềm)                                     (First/Follow)                  ║
U5 Scanner (nhánh gần độc lập; chỉ cần giao diện token cho parser)             ║
                                                                               ▼
                                        U10 Ngữ nghĩa ══▶ U11 Mã trung gian ──┬──▶ U12 Tối ưu mã
                                                                               └──▶ U13 Sinh mã đích
```
`══▶` tiên quyết cứng · `──▶` / `(mềm)` tiên quyết mềm. U12 và U13 song song.

## 3. Đối chiếu với 8 module
| Module | Nhận xét |
|---|---|
| M1 | Hợp lý; nên có bản đồ các pha cố định xuyên suốt |
| M2 | Hợp lý; nền tảng cứng của chuỗi chính |
| M3 | Hợp lý; nhánh gần độc lập, không cần khoá |
| M4 / M5 | Chuỗi 6→7→8→9 cứng; **chỗ cắt giữa 7 và 8 cần kiểm chứng** theo vị trí dạy First/Follow |
| M6 | Hợp lý; phụ thuộc cứng vào M5 |
| M7 | Hợp lý |
| M8 | Gộp được nhưng 12 và 13 không phụ thuộc nhau |

## 4. Hệ quả thiết kế
1. **Thứ tự học là đồ thị tiên quyết**, chỉ gắn nhãn "nên học trước", **không khoá cứng** (vì là ôn thi, người học có thể nhảy cóc).
2. **Thêm trường `requires: ["first", "follow", "epsilon", ...]` cho mỗi câu hỏi.** Sai một câu thì web gợi ý đúng bài/mục kiến thức cần ôn lại.
3. **Mỗi bài theo "sóng ngữ nghĩa":** quy tắc trừu tượng → ví dụ số cụ thể → code (trích từ bài thực hành) → khái quát lại. Câu hỏi phủ đủ các tầng: định nghĩa (mức 1–2), tính tay (mức 3), đục lỗ code (mức 3), chuyển giao sang văn phạm khác (mức 4).
4. **Phần năng lực không chấm tự động hết được:** câu điền bảng và sắp xếp chấm được đúng/sai, nhưng lập luận thì không. Câu mức 4 hiển thị lời giải từng bước để tự đối chiếu.
5. Các câu thuộc phần ngang (unit 1–2, 12) làm được ở thứ tự bất kỳ.

## 5. Hạn chế
- Ba kiểu tri thức là công cụ thiết kế, không phải lý thuyết chặt chẽ; "dispositional" là mở rộng thực dụng, không phải của Bernstein.
- Tỉ lệ phần trăm mang tính diễn giải.
- Phân tích dựa trên mục tiêu học tập đã nêu, chưa phản ánh việc dạy thực tế.
