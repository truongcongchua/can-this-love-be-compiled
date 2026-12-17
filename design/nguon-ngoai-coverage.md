# Đối chiếu nguồn bài tập ngoài với 13 bài IT3323

Ngày: 17/12/2026. Cách làm: skill **coverage-audit** (Education Skills Library). Mỗi dạng bài của nguồn ngoài là một dòng; cột "Đã có ở" là chỗ blueprint `design/chNN.md` đã phủ dạng đó.

Mức phủ: **trực tiếp** (đã có câu cùng dạng), **một phần** (có chủ đề nhưng khác cách hỏi hoặc độ sâu), **gián tiếp** (chỉ chạm tới), **không** (chưa có). "Phạm vi" cho biết dạng bài có nằm trong slide IT3323 hay không. Phạm vi suy ra từ blueprint và bảng độ phủ, vì `pdftotext` không đọc được chữ trên slide (font cũ).

## Nguồn đã đọc
| Nguồn | File | Ghi chú |
|---|---|---|
| Stanford CS143 PS2 (lời giải) | `refs/170S Problem Set 2 Solutions.pdf` | LL(1), LR(0), SLR(1), LALR(1) |
| Cambridge, bài tập lexing/parsing | `refs/exercises.pdf` | Không có lời giải cho phần bài tập |
| USF Test 1 (2024) | `refs/test1.pdf` | Không có lời giải |
| Oslo INF5110, đề cũ 2005–2013 (có gợi ý) | `refs/Oslo INF5110/examcollection-older.pdf` | |
| Oslo INF5110, bài 4 (có gợi ý) | `refs/Oslo INF5110/ex04-hints.pdf` | Toàn bộ là LR. Bản `refs/ex04-hints.pdf` rỗng (0 byte) |

**Chưa đọc:** UMD pp1, Dragon Book (lời giải cộng đồng chưa kiểm chứng), bộ câu GATE. Ba nguồn này không có trong bảng.

## Bảng độ phủ
| ID | Dạng bài (nguồn) | Đã có ở | Mức phủ | Phạm vi | Ghi chú |
|---|---|---|---|---|---|
| R01 | FIRST/FOLLOW, bảng LL(1) (Stanford P1, Cambridge 3–4.1) | ch07 | trực tiếp | trong slide | |
| R02 | Chỉ ra xung đột LL(1) rồi viết lại văn phạm (Stanford P2) | ch07, ch08 | trực tiếp | trong slide | |
| R03 | LL(1) mà không LR(0) và ngược lại; SLR, LALR (Stanford P3–P6) | ch08 K1 (chỉ phân cấp lớp) | gián tiếp | ngoài slide | |
| R04 | Vì sao học chương trình dịch; so sánh front-end và back-end (USF 1–2) | ch01, ch02 | trực tiếp | trong slide | |
| R05 | Mô tả ngôn ngữ của một biểu thức chính quy (USF 3) | ch05 MT6 | trực tiếp | trong slide | |
| R06 | Ngôn ngữ nào được DFA đoán nhận (`0ᵐ1ⁿ`, `m < n`, có chặn…) (USF 4) | ch03 MT2 (Chomsky, mức nhớ), ch05 | một phần | biên | Cần trực giác "phải đếm" chứ không cần bổ đề bơm |
| R07 | Số trạng thái nhỏ nhất, lớn nhất khi đổi DFA, NFA, DFA tối thiểu (USF 5) | ch05 (chỉ thứ tự chuỗi biến đổi) | gián tiếp | biên | |
| R08 | Bảng LL(1) và LL(2), viết lại thành LL(1) (USF 6) | ch08 MT7 | trực tiếp | trong slide | |
| R09 | Lần vết GLR; văn phạm có bảng LR(0) = SLR = LALR = LR(1) (USF 7–8) | — | không | ngoài slide | |
| R10 | Dựng NFA theo Thompson, đổi sang DFA bằng tập con (Cambridge 1, Oslo 2005) | ch05 (câu order chuỗi biến đổi) | gián tiếp | biên | Slide nêu chuỗi biến đổi; chưa rõ có dạy thuật toán |
| R11 | Suy dẫn trái, suy dẫn phải, có nhập nhằng không (Cambridge 2.1) | ch03 | trực tiếp | trong slide | |
| R12 | Lần vết phân tích LL(1) trên xâu (Cambridge 4.2) | ch07 | trực tiếp | trong slide | |
| R13 | Đệ quy trái gián tiếp (Cambridge G1) | ch03 q23; ch03-nang-cao q50 (ẩn qua ký hiệu rỗng được) | trực tiếp | mở rộng | q50 đang chờ duyệt |
| R14 | Bảng SLR(1) cho ngoặc cân bằng (Cambridge 5) | — | không | ngoài slide | |
| R15 | Chứng minh nhập nhằng, viết lại theo ưu tiên và kết hợp cho trước (Oslo 2012 #14a–b) | ch03-nang-cao q44, tl6 | trực tiếp | mở rộng | |
| R16 | Ngôn ngữ của văn phạm có chính quy không; nếu có thì viết regex (Oslo 2005, 2006, 2011, 2012, 2013) | ch03 MT2 (chỉ nhớ 4 lớp Chomsky), ch03-nang-cao q51–q53 | trực tiếp | biên | **Lặp lại 5 năm**. Đã thêm q51–q53 vào blueprint nâng cao (đang chờ duyệt) |
| R17 | Mô tả bằng lời ngôn ngữ của văn phạm; chọn xâu đại diện (Oslo 2005a, 2006b, 2013b) | ch03 q33, ch03-nang-cao q43 | trực tiếp | trong slide | |
| R18 | LR(0)-DFA, bảng SLR(1), phân loại LR, gỡ xung đột bằng tay (Oslo, ex04) | — | không | ngoài slide | |
| R19 | Viết luật ngữ nghĩa (văn phạm thuộc tính) kiểm một ràng buộc (Oslo 2005 #3a, 2006 #4c, 2011 #12) | ch10 MT5 (SDD tính `E.val`, `L.in`) | một phần | trong slide | ch10 chỉ **tính** thuộc tính, chưa có bài **viết** luật |
| R20 | Chương trình in ra gì theo cách truyền tham số (Oslo 2006 #4a–b) | ch10 q35, ch13 (tham trị, tham biến KPL) | một phần | trong slide (trừ value-result) | |
| R21 | Bố cục đối tượng, bảng phương thức ảo, `instanceof` (Oslo 2005, 2006, 2011) | — | không | ngoài slide | |
| R22 | Vẽ stack bản hoạt động với access link và control link (Oslo 2012 #15) | ch13 MT (RV, DL, RA, SL), ch10 MT1 | một phần | trong slide | KPL dùng SL/DL; chỉ khác ngôn ngữ ví dụ |
| R23 | Tìm lệnh đầu khối cơ bản, vẽ đồ thị luồng (Oslo 2009 #8a–b) | ch11, ch12 MT3 | trực tiếp | trong slide | |
| R24 | Phân tích biến sống (in/out), lệnh vô ích, biến dùng trước khi gán (Oslo 2007 #7, 2009 #8c–e, 2013 #17a) | ch12 (mã chết cục bộ và liên khối) | một phần | cần đối chiếu slide 12 | Chưa có bài tính tập biến sống theo vòng lặp |
| R25 | Xác định vòng lặp trên CFG; điều kiện đưa lệnh bất biến ra ngoài vòng lặp (Oslo 2013 #17b–c) | ch12 MT5 (giảm chi phí vòng lặp, biến cảm ứng) | một phần | cần đối chiếu slide 12 | |
| R26 | Sinh mã thanh ghi với `getreg` (Oslo 2010 #9, 2013 #17d) | — (ch13 là máy ngăn xếp) | không | ngoài slide | |
| R27 | Bộ kiểm tra chương trình P-code; descriptor khi dịch P-code (Oslo 2011 #13) | ch13 (máy ngăn xếp gần P-code) | gián tiếp | ngoài slide | |

**Thống kê (27 dạng):** 12 trực tiếp, 6 một phần, 4 gián tiếp, 5 không (R16 chuyển từ "một phần" sang "trực tiếp" sau khi thêm q51–q53).

## Tóm tắt khoảng trống
Cả 5 dạng **không** có và 3 trong 4 dạng **gián tiếp** đều thuộc phân tích dưới lên (LR, SLR, LALR, GLR), hướng đối tượng (bảng phương thức ảo) và cấp phát thanh ghi. Slide IT3323 không dạy các phần này (bài 6–9 chỉ có phân tích trên xuống; bài 13 là máy ngăn xếp), nên **không bổ sung**. Đây là phần lớn nội dung của Stanford, Cambridge, USF và bài 4 Oslo.

Các dạng **một phần** đáng bổ sung đều nằm trong slide:

| Ưu tiên | Dạng | Bài | Đề xuất | Nguồn có lời giải |
|---|---|---|---|---|
| 1 | R19 Viết luật ngữ nghĩa kiểm ràng buộc | ch10 | Tự luận mức 4: viết luật tính `call.ok` sao cho đối số của tham biến phải là biến hoặc phần tử mảng. Khớp với `compileArgument` của KPL | Oslo 2006 #4c (có gợi ý) |
| 2 | R16 Ngôn ngữ có chính quy không | ch03 | 2–3 câu mức 3: nhận ra văn phạm sinh ngôn ngữ chính quy (vd `A → bA \| c`) và viết regex; với ngôn ngữ không chính quy chỉ yêu cầu giải thích trực giác "phải đếm", không đòi bổ đề bơm | Oslo 2011 #10c, 2012 #14c, 2013 #16a |
| 3 | R20 Truyền tham số | ch10 hoặc ch13 | Câu mức 3 "chương trình in ra gì" với tham trị và tham biến KPL; bỏ value-result | Oslo 2006 #4a |
| 4 | R24, R25 Biến sống, vòng lặp | ch12 | Chỉ làm nếu slide 12 có phân tích biến sống hoặc đưa lệnh bất biến ra ngoài vòng lặp; cần xem slide bằng mắt vì không trích được chữ | Oslo 2009 #8, 2013 #17 |
| 5 | R22 Stack bản hoạt động | ch13 | Đã có SL/DL; có thể thêm một chương trình lồng mới làm câu mức 4 | Oslo 2012 #15 |

Ngoài ra, các văn phạm trong Stanford P2, USF 6 và Cambridge G2 có thể dùng làm **ví dụ mới** (không có trong slide) cho câu mức 3–4 của ch07, ch08. Dạng bài đã có; chỉ cần thêm ví dụ, không cần thêm dạng.

## Giới hạn
- Bảng chỉ đo **có hay không có** dạng bài trong blueprint, không đo độ sâu hay độ khó.
- Phạm vi slide suy ra từ blueprint, chưa xem lại slide gốc. Các dòng ghi "biên" và "cần đối chiếu slide" phải kiểm bằng mắt trước khi viết câu.
- Lời giải của Oslo là gợi ý và tác giả ghi rõ không bảo đảm đúng hết. Mọi đáp án lấy từ đây vẫn phải chạy script kiểm.
