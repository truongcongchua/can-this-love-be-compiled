# Đo độ phủ bài tập Bài 1 (so với blueprint 19 câu trắc nghiệm)

Ngày: 16/12/2026. Đối tượng đo: danh sách câu ở mục 5 của [ch01.md](ch01.md). Phương pháp theo [docs/06-quy-trinh-thiet-ke-bai-tap.md](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 3. Việc tách ý và gán câu do AI thực hiện, **cần bạn soát lại**.

Đo độ phủ được thực hiện **song song khi soạn blueprint** nên bảng dưới phản ánh bản đề xuất đã rà soát đủ ý lõi, lớp tình huống và hiểu sai.

## 1. Đơn vị kiến thức (17 ý, tách từ 25 trang `Slides/unit1.pdf`)
Ý **lõi** ●, ý **phụ** ○. *(Các trang 1, 4–6, 7 là bìa môn học, đề cương, sách tham khảo, tỷ lệ điểm và bìa Bài 1 — không phải đơn vị kiến thức kiểm tra.)*

| # | Ý | Tr. | Câu phủ |
|---|---|---|---|
| 1 ○ | Phạm vi và lý do cần nghiên cứu chương trình dịch (hiểu máy tính, đặc trưng NNLT, ứng dụng lớn, xây dựng ngôn ngữ miền riêng DSL, tích hợp công cụ, tiếp cận hình thức) | 2–3 | q19 |
| 2 ● | Phân chia ngôn ngữ lập trình thành 5 thế hệ; tiêu chí cấp thấp (gần máy) vs cấp cao (gần ngôn ngữ tự nhiên) dựa vào **mức độ trừu tượng** | 8 | q01, q06 |
| 3 ● | Thế hệ 1 (ngôn ngữ máy) và thế hệ 2 (Assembly) đều thuộc nhóm ngôn ngữ lập trình cấp thấp | 9 | q01, q06 |
| 4 ● | Thế hệ 3 (3GL): dễ hiểu hơn, cho phép khai báo (biến…), phần lớn hỗ trợ lập trình cấu trúc (Fortran, Cobol, C, C++, Basic) | 10 | q06, q12 |
| 5 ● | Thế hệ 4 (4GL): dùng trong lĩnh vực cụ thể (như thương mại), dễ xây dựng phần mềm, kèm công cụ tạo form/báo cáo (SQL, Visual Basic, Oracle) | 11 | q06, q12 |
| 6 ● | Thế hệ 5 (5GL): giải bài toán theo các ràng buộc thay vì giải thuật của người lập trình; máy tính thực hiện việc giải; lập trình logic, ứng dụng AI | 12 | q06, q12 |
| 7 ● | 5 đặc trưng của ngôn ngữ lập trình cấp cao: độc lập máy tính, gần ngôn ngữ tự nhiên, dễ đọc/viết/bảo trì, phải dịch sang ngôn ngữ máy, thực hiện chậm hơn | 13 | q02, q16, q18, q19 |
| 8 ● | Cú pháp (chính tả và văn phạm của các cấu trúc ngôn ngữ) vs Ngữ nghĩa (ý nghĩa và hiệu quả của các cấu trúc ngôn ngữ) | 14 | q03, q13 |
| 9 ● | Định nghĩa bộ xử lý ngôn ngữ: đọc chương trình trên ngôn ngữ nguồn, dịch sang chương trình tương đương trên ngôn ngữ đích; đích là mã máy thì người dùng ra lệnh thực hiện được | 15 | q04, q14, q18 |
| 10 ● | 4 ví dụ bộ xử lý ngôn ngữ: Compiler, Assembler, Interpreter, Compiler–Compiler | 16 | q04, q19 |
| 11 ● | Chuỗi xử lý chương trình nhiều tệp: Nguồn khung → Bộ tiền xử lý → Nguồn → Trình biên dịch → Assembly → Assembler → Mã máy phân phối bộ nhớ logic → Linker/Loader (+ thư viện) → Mã máy tuyệt đối | 17 | q07, q08, q15, q17 |
| 12 ● | 3 mô hình kiến trúc thực thi: Compiler (→ mã máy → loader), Interpreter thuần (scanner → parser → thông dịch từng lệnh), Biến thể lai (compiler → mã trung gian → VM) | 18 | q10, q16, q17, q19 |
| 13 ● | 3 ngôn ngữ của trình biên dịch: ngôn ngữ nguồn (cấp cao), ngôn ngữ đích (cấp thấp), và **ngôn ngữ thực hiện** (viết bản thân compiler) | 19 | q05, q14, q18 |
| 14 ● | Ngôn ngữ biên dịch (minh họa C): biên dịch tạo tệp thực thi độc lập (`.exe`) rồi mới chạy | 20 | q11, q19 |
| 15 ● | Phân loại ngôn ngữ theo slide: thuần thông dịch (Foxpro tr.21; JavaScript chạy từng lệnh trên console tr.22) và kết hợp thông dịch + biên dịch / lai (Visual Basic, Python tr.21, 24) | 21–22, 24 | q11, q16 |
| 16 ○ | Minh họa công cụ soạn thảo (Editor) KDevelop cho tệp mã nguồn `.js` | 23 | q09 |
| 17 ● | 8 công cụ liên quan đến trình biên dịch: Interpreter, Assembler, Linker, Loader, Preprocessor, Editor, Debugger, Profiler | 25 | q04, q07, q09, q15 |

## 2. Kết quả đo

### 2.1 Các chỉ số
| Chỉ số | Kết quả | Nhận xét |
|---|---|---|
| Phủ mục tiêu (5 MT) | **5/5 = 100%** | MT2 (1 trang slide) có 2 câu chính (`q03`, `q13`); các MT còn lại đều có 4–5 câu chính |
| Phủ đơn vị kiến thức lõi | **15/15 = 100%** | Không bỏ sót ý lõi nào trong toàn bộ 25 trang slide |
| Phủ toàn bộ ý | **17/17 = 100%** | Cả 2 ý phụ (ý 1 và ý 16) đều được lồng ghép tự nhiên vào câu hỏi |
| Phủ hiểu sai (20 lỗi trong ngân hàng nhiễu) | **20/20 = 100%** | Bảng 2.3 |
| Lý thuyết (F+C) / Quy trình & ứng dụng (P) | **10 / 9** (53% / 47%) | Cân bằng giữa kiến thức nền và vận dụng tình huống thực tế |
| Câu quy trình ở mức Hiểu (một bước) | **2** (`q07`, `q08`) | Có bước đệm trước khi lắp trọn sơ đồ và chẩn đoán lỗi |
| Câu Phân tích / Đánh giá / Sáng tạo | `q17` / `q18` / `q19` | Đủ cả 3 bậc cao nhất của Bloom |

### 2.2 Độ phủ lớp tình huống của từng kỹ năng
| Kỹ năng | Lớp tình huống | Câu |
|---|---|---|
| Phân loại 5 thế hệ NNLT | 1GL · 2GL · 3GL · 4GL · 5GL (gồm ví dụ mới theo ràng buộc) | q01, q06 · q01, q06 · q06, q12 · q06, q12 · q06, q12 |
| Phân biệt cú pháp / ngữ nghĩa | thiếu dấu câu/ngoặc · sai chính tả từ khóa · sai kiểu biểu thức · dùng hàm chưa khai báo | q13 (đủ cả 4 lớp) |
| Ba ngôn ngữ của compiler | phân biệt Nguồn/Đích/Thực hiện trên 2 compiler mới · compiler cấp cao cần được dịch trước · biên dịch chéo (máy chạy ≠ máy đích) | q05, q14 · q18 · q18 |
| Chuỗi xử lý chương trình nhiều tệp | thứ tự 4 khâu · đầu vào/ra khâu Linker/Loader · dự án C 2 tệp + thư viện · lỗi nhãn `Assembler \| Interpreter` · chẩn đoán lỗi thiếu `.o` ở Linker | q07 · q08 · q15 · q17 · q17 |
| 3 mô hình dịch & thực thi | Compiler thuần · Interpreter thuần · Mô hình lai (IR + VM) · ví dụ ngoài slide (Java/JVM) · chọn kiến trúc theo ràng buộc hiệu năng vs đa nền tảng | q10, q11, q19 · q10, q11, q19 · q10, q11, q16, q17 · q16 · q19 |

### 2.3 Độ phủ hiểu sai (20 lỗi, gom theo 5 chủ đề mục 7 blueprint)
| Lỗi | Câu bắt | Lỗi | Câu bắt |
|---|---|---|---|
| Phân chia cấp thấp/cao theo tốc độ hoặc năm ra đời | q01 | Nhầm "ngôn ngữ thực hiện" với nguồn hoặc đích | q05, q14, q18 |
| Xếp Assembly (2GL) vào ngôn ngữ cấp cao | q01, q06 | Tưởng compiler trên x86-64 chỉ sinh mã cho x86-64 | q14, q18 |
| Nhầm 4GL (thương mại/form) với 5GL (ràng buộc/AI) | q06, q12 | Đảo thứ tự khâu trong chuỗi xử lý tr.17 | q07, q15 |
| Tưởng NN cấp cao chạy thẳng trên CPU không cần dịch | q02, q18 | Nhầm đầu ra Compiler/Assembler với mã máy tuyệt đối | q08, q15 |
| Tưởng NN cấp cao luôn chạy nhanh hơn mã máy | q02, q19 | Tin nhãn lỗi tr.17 rằng Interpreter dịch Assembly → mã máy logic | q17 |
| Đảo ngược định nghĩa cú pháp và ngữ nghĩa | q03 | Nhầm Linker với Preprocessor/Compiler hoặc Debugger với Profiler | q09, q17 |
| Tưởng sai kiểu dữ liệu / biến chưa khai báo là lỗi cú pháp | q13 | Tưởng Interpreter không có scanner và parser | q10 |
| Tưởng sai chính tả từ khóa là lỗi ngữ nghĩa | q13 | Tưởng NN biên dịch không sinh `.exe` hoặc thuần thông dịch sinh `.exe` | q10, q11 |
| Nhầm Assembler với Compiler hoặc Compiler–Compiler | q04, q17 | Hiểu sai tr.21 rằng mã trung gian cần dịch ngược bằng compiler | q10, q16, q17 |
| Nghĩ Compiler–Compiler là trình biên dịch chạy 2 pha | q04, q19 | Nhầm ngôn ngữ lai (Python/VB/Java) thành thuần biên dịch/thông dịch | q11, q16, q19 |

### 2.4 Bảng Anderson–Krathwohl (19 câu trắc nghiệm)
| Loại tri thức | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo | Tổng |
|---|---|---|---|---|---|---|---|
| F Sự kiện | q01–q05 | | | | | | 5 |
| C Khái niệm | | q06, q09, q10, q11 | q12 | | | | 5 |
| P Quy trình & ứng dụng | | q07, q08 | q13, q14, q15, q16 | q17 | q18 | q19 | 9 |
| Tổng | 5 | 6 | 5 | 1 | 1 | 1 | 19 |

## 3. Trả lời ba câu hỏi
1. **Đã phủ toàn bộ kiến thức chưa?** Đã phủ **100% ý lõi (15/15)** và **100% toàn bộ ý (17/17)** tách từ 25 trang `Slides/unit1.pdf`, kể cả các chi tiết dễ bị lướt qua như khái niệm "ngôn ngữ thực hiện" (tr.19), 8 công cụ liên quan (tr.25), và hai điểm lỗi/tối nghĩa trên slide (tr.17, tr.21).
2. **Đủ lý thuyết và thực hành/ứng dụng chưa?** Tỉ lệ **53% lý thuyết (10 câu) / 47% quy trình & ứng dụng (9 câu)** giúp Bài 1 (dù thuộc Nhóm 3 lý thuyết) không bị nặng học vẹt, vẫn rèn được kỹ năng phân tích chuỗi dịch, phân biệt lỗi cú pháp/ngữ nghĩa và tư duy 3 ngôn ngữ của trình biên dịch.
3. **Có đi từ dễ đến khó chưa?** Có: từ định nghĩa/nhận diện Mức 1 (`q01–q05`) → hiểu ví dụ slide và thao tác 1 bước trên pipeline Mức 2 (`q06–q11`) → vận dụng trên ví dụ mới ngoài slide Mức 3 (`q12–q16`) → chuỗi suy luận nhiều bước Phân tích / Đánh giá / Sáng tạo Mức 4 (`q17–q19`).

## 4. Giới hạn
- Con số 100% phụ thuộc cách tách 17 đơn vị kiến thức ở mục 1 (bỏ qua tr.1, 4–6 hành chính), nên cần bạn soát lại danh sách ý.
- Hai công cụ `Debugger` và `Profiler` chỉ được liệt kê tên ở tr.25; mô tả vai trò ở `q09` và thẻ K4 là phần bổ trợ từ kiến thức chuẩn ngành (đã ghi rõ trong blueprint mục 9 và 11).
