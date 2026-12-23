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

---

## Đợt 2: nguồn LL(1) cho đề nâng cao Bài 7 (19/12/2026)
Cách làm như đợt 1 (skill **coverage-audit**). Nguồn: 10 nguồn trong `refs/ch07-nang-cao/` (danh mục ở [refs/ch07-nang-cao/README.md](../refs/ch07-nang-cao/README.md)). Đối chiếu với blueprint đã duyệt `ch03`, `ch07`, `ch08`, `ch09` và blueprint **đang chờ duyệt** [ch07-nang-cao.md](ch07-nang-cao.md). Dòng nào chỉ được phủ nhờ `ch07-nang-cao` thì cột "Mức phủ" ghi mức **khi chưa có** bản nâng cao, ghi chú mức sau khi duyệt.

| ID | Dạng bài (nguồn) | Đã có ở | Mức phủ | Phạm vi | Ghi chú |
|---|---|---|---|---|---|
| R28 | Nhân tử trái xong vẫn xung đột do FOLLOW; phải sửa luật **dùng** ký hiệu đó (Stanford 2012 #2) | ch07 q32 (xung đột không sửa được) | một phần | trong slide | Thành trực tiếp nhờ ch07-nang-cao q44 |
| R29 | Thứ tự sản xuất của LL(1) = suy dẫn trái (Stanford 2012 #4i) | ch07 q01 (nghĩa chữ L) | gián tiếp | trong slide | ch07-nang-cao q37 |
| R30 | Văn phạm nhập nhằng không thể LL(1), kể cả khi biết độ ưu tiên (Stanford 2012 #4ii) | ch07 q32 | gián tiếp | mở rộng | ch07-nang-cao q38, q45(d), đã ghi nhãn ngoài slide |
| R31 | Khử đệ quy trái khi các α có tiền tố chung, văn phạm có chu trình đơn vị `U → T`, `T → U` (Stanford WA2 #3b) | ch07 q30 (tiền tố chung ở β) | một phần | biên | ch07-nang-cao q45 phủ phần tiền tố chung ở α. Phần chu trình: slide tr.9 đòi văn phạm không chu trình, không làm |
| R32 | Nhân tử trái nhiều tầng, giữ đệ quy trái riêng (Stanford WA2 #3a) | ch07 q21, q30 | trực tiếp | trong slide | |
| R33 | FIRST, FOLLOW, bảng, vết cho văn phạm 3 ký hiệu gọi chéo, nhiều ε (Stanford WA2 #4) | ch07 tl1, tl3, tl4 | trực tiếp | trong slide | ch07-nang-cao tl7 thêm văn phạm lạ |
| R34 | Sửa thành LL(1) **không được thêm ký hiệu mới** (Stanford 2011 #2, văn phạm LISP) | ch07 tl5 (sửa nhưng có thêm `S'`) | một phần | trong slide | Chưa có câu có ràng buộc "không thêm ký hiệu"; ứng viên cho lần bổ sung sau |
| R35 | Nullable, FIRST, FOLLOW khi có ký hiệu không đến được từ ký hiệu đầu (UPC #3) | — | không | biên | Slide không nói ký hiệu vô ích; FOLLOW của ký hiệu không đến được là rỗng. Đề xuất bỏ |
| R36 | Văn phạm trông như có xung đột nhưng là LL(1) (UPC #4) | — | không | trong slide | Thành trực tiếp nhờ ch07-nang-cao q42(a) |
| R37 | Bảng LL(1), chỉ ra không LL(1), "sửa ít nhất có thể" (UPC #5) | ch07 tl5 | một phần | trong slide | ch07-nang-cao tl8 |
| R38 | Nhân tử trái văn phạm đệ quy phải `E → T + E \| T`, `T → num T \| num`, rồi dựng parser bảng (UPC #6) | ch07 q20, q35 | trực tiếp | trong slide | |
| R39 | FIRST/FOLLOW trên EBNF, viết parser đệ quy xuống kiểu ANTLR (UPC #9) | ch09 MT6, MT7 | một phần | trong slide | ch09 dùng sơ đồ cú pháp KPL, không dùng EBNF |
| R40 | FIRST/FOLLOW theo quy ước **không thêm `$`** (UW #1) | ch07 K5 (luôn có `$`) | gián tiếp | quy ước khác | Không làm câu; ghi chú trong thẻ K5 rằng một số tài liệu bỏ `$` |
| R41 | Kiểm LL(1) ba văn phạm, có tiền tố chung ẩn sau ký hiệu không kết thúc (UW #2) | ch08 q18, tl4 (`AssignSt` ẩn qua `Variable`, `FuncIdent`) | trực tiếp | trong slide | ch07-nang-cao q41 cùng dạng với ch08 tl4, xem mục kết quả rà soát của blueprint đó |
| R42 | Khử đệ quy trái và nhân tử trái, rồi viết và gộp các hàm đệ quy xuống (Portland State #3) | ch09 MT5, MT7 | trực tiếp | trong slide | |
| R43 | FIRST/FOLLOW, bảng, hai câu "có LL(1) không" (UC Davis #1) | ch07, ch08 | trực tiếp | trong slide | Văn phạm là ảnh, chưa xem bằng mắt |
| R44 | Điền ô bảng bị che, FOLLOW đi qua luật đơn vị (GATE 2012) | ch07 q25 (điền cả bảng) | một phần | trong slide | Thành trực tiếp nhờ ch07-nang-cao q40, q46 |
| R45 | FOLLOW qua ký hiệu rỗng được tự đệ quy; điền ô đánh số có lựa chọn "ô trống" (GATE 2021) | ch07 q23, tl1 | một phần | trong slide | Thành trực tiếp nhờ ch07-nang-cao q39, q40 |
| R46 | Câu chọn phát biểu đúng về FIRST/FOLLOW, ô bảng (Polito First & Follows) | ch07 q24, q33 | trực tiếp | trong slide | Đề Polito bài 3 ghi sai "LL(1)", đã dùng làm ý q42(b) |
| R47 | Câu chọn kết quả khử đệ quy trái, nhân tử trái (Polito Manipulating Grammars) | ch07 q20, q21, q30 | trực tiếp | trong slide | Kết quả bài 4 vẫn xung đột, dùng làm ý q43 |
| R48 | Viết văn phạm cho ngôn ngữ mô tả bằng lời (Stanford WA2 #1, UPC #1) | ch03-nang-cao MT9 | trực tiếp | mở rộng | Thuộc Bài 3 |
| R49 | Chứng minh văn phạm if-else nhập nhằng (Stanford WA2 #2) | ch03-nang-cao, ch07 q32 | trực tiếp | trong slide | |
| R50 | LR(0), LR(1), SLR, LALR, so sánh bộ nhớ stack (Stanford 2011 #3–4, 2012 #3–4b, WA2 #5; UC Davis #2) | — | không | ngoài slide | Như R03, R18: ghi lại rồi bỏ |
| R51 | Phân tích Earley (Stanford 2011 #5) | — | không | ngoài slide | Bỏ |
| R52 | Lược đồ dịch kiểm cây nhị phân có thứ tự (UC Davis #3) | ch10 MT5 | một phần | trong slide | Cùng loại với R19 (viết luật ngữ nghĩa) |

**Thống kê đợt 2 (25 dạng):** 10 trực tiếp, 8 một phần, 3 gián tiếp, 4 không (R50, R51 ngoài slide; R35 biên; R36 trong slide). Nếu duyệt ch07-nang-cao: 6 dòng lên trực tiếp (R28, R29, R36, R37, R44, R45), R30 lên trực tiếp ở mức mở rộng, R31 phủ được phần tiền tố chung.

**Khoảng trống còn lại trong slide** (sau khi tính ch07-nang-cao): R34 (sửa thành LL(1) không thêm ký hiệu mới) và R39 (FIRST/FOLLOW trên EBNF). Phần chu trình đơn vị của R31 nằm ngoài điều kiện của slide tr.9, không làm. R35 và R40 là chuyện quy ước, đề xuất chỉ ghi chú trong thẻ kiến thức. R50, R51 ngoài slide, bỏ.

**Giới hạn:** như đợt 1. Mức phủ đo **có hay không có** dạng bài, không đo độ khó. Cột "Đã có ở" dựa trên blueprint; riêng ch07 và ch08 đã đối chiếu thêm với văn phạm thật trong `web/data/ch07.js`, `web/data/ch08.js` (19/12/2026). Không xuất CSV vì bảng đợt 1 cũng chỉ có Markdown.

---

## Đợt 3: nguồn LL(k) cho đề nâng cao Bài 8 (19/12/2026)
Cách làm như đợt 1, 2 (skill **coverage-audit**). Nguồn: 8 nguồn trong `refs/ch08-nang-cao/` (danh mục ở [refs/ch08-nang-cao/README.md](../refs/ch08-nang-cao/README.md)) và bài 6 của USF (`refs/test1.pdf`, đã có từ đợt 1). Đối chiếu với blueprint đã duyệt `ch07`, `ch07-nang-cao`, `ch08`, `ch09` và văn phạm thật trong `web/data/ch08.js`. Cột "Mức phủ" ghi mức **khi chưa có** [ch08-nang-cao.md](ch08-nang-cao.md) (đang chờ duyệt); cột "Ghi chú" ghi câu nâng cao sẽ phủ.

| ID | Dạng bài (nguồn) | Đã có ở | Mức phủ | Phạm vi | Ghi chú |
|---|---|---|---|---|---|
| R53 | FIRST/FOLLOW và tập dự đoán `FIRST₂(α·FOLLOW₂(A))` cho văn phạm LL(2) (Toronto 2015 #1) | ch08 q16, q17 (`FIRST₂`, `FOLLOW₂` riêng lẻ) | một phần | biên | Slide chỉ có Định lý cho `k = 1`; ghép `FIRST₂` với `FOLLOW₂` là bước mở rộng. ch08-nang-cao q32 |
| R54 | Xác định `k` khi phải nhìn qua ký hiệu không kết thúc vào phần đứng sau nó (Toronto 2010 #2) | ch08 q24, tl3 (`k` quyết định ngay ở vế phải của `S`) | một phần | trong slide (định nghĩa tr.8) | ch08-nang-cao tl5 |
| R55 | Văn phạm nhập nhằng nên không LL(k) với mọi k (Toronto 2013 midterm #2) | ch08 tl4(1), ch07-nang-cao q38 | trực tiếp | trong slide | |
| R56 | LL(k) và strong LL(k); bảng LL(k) theo tập `LA_k` (METU CENG444) | ch08 K2 (chỉ `FIRST_k`, `FOLLOW_k`) | không | mở rộng | Chỉ làm phần phân biệt (q36). Dựng bảng LL(k) với `k ≥ 2`: ngoài slide, bỏ |
| R57 | Hai đặc trưng LL(k) (theo suy dẫn trái và theo `la_k`) không tương đương khi `k > 1` (RWTH 2018 bài 5) | — | không | mở rộng | Cùng ý với R56; ch08-nang-cao q36 |
| R58 | FIRST/FOLLOW, kiểm LL(1) văn phạm có đệ quy trái (RWTH 2018 bài 4) | ch07, ch08 q18 | trực tiếp | trong slide | Văn phạm có luật `B → B` (chu trình), slide tr.9 Bài 7 loại trừ; không dùng |
| R59 | `LL(1) ⊆ LL(2)`; văn phạm LL(0) khi mỗi ký hiệu chỉ một sản xuất (Stanford 2011 PS2 #2–3) | ch08 q01 (phân cấp, mức nhớ) | gián tiếp | trong slide (tr.2) | ch08-nang-cao q31 |
| R60 | Văn phạm nhân tử trái được mà vẫn LL(1) (Stanford 2011 PS2 #4ii: `A → X \| Xa`, `X → ε`) | — | không | biên | Chỉ xảy ra khi ký hiệu chung chỉ sinh `ε` (văn phạm không gọn). Đề xuất bỏ |
| R61 | Điều kiện tất định trên EBNF/sơ đồ: lựa chọn, dãy có phần rỗng, `[ ]`, `{ }` (Wirth ch.3–4) | ch08 q05, q14, q23, q30 | một phần | trong slide (tr.15) | Vòng lặp chỉ có câu "thỏa" (q30b); chưa có vòng lặp vi phạm hoặc cần nhìn trước vô hạn. ch08-nang-cao q34, tl6 |
| R62 | Phép gán bội `v1 := v2 := … e`: cần nhìn trước bao nhiêu, đề xuất cú pháp LL(1) (Wirth 4.1) | ch08 q27 (`a⁺b \| a⁺c`), tl4 (`AssignSt` LL(2)) | một phần | trong slide | Chưa có phần chung dài tùy ý **lồng nhau** trong cú pháp thật và cách sửa bằng đổi cấu trúc. ch08-nang-cao q37 |
| R63 | FIRST/FOLLOW của cấu trúc EBNF (Wirth 4.2, UPC #9) | R39 (ch09 dùng sơ đồ KPL) | một phần | trong slide (sơ đồ tr.15) | ch08-nang-cao q33; R39 lên trực tiếp nếu duyệt |
| R64 | Viết parser cho EBNF, sinh cấu trúc dữ liệu (Wirth 4.3) | ch09 | gián tiếp | ngoài phạm vi | Bài lập trình, bỏ |
| R65 | Bảng LL(1), LL(2) rồi viết lại LL(1) cho `A → BABA \| ε`, `B → o` (USF 6) | ch08 MT7 (R08 ghi trực tiếp ở đợt 1) | một phần | trong slide | **Nguồn có vấn đề:** script cho thấy văn phạm nhập nhằng (`oooo` có 2 cây) nên không có bảng LL(2) không xung đột. ch08-nang-cao q35 dùng dạng "nhập nhằng ẩn" |
| R66 | Xung đột `else` trên EBNF, chọn tham lam (UPC #9) | ch08 q30 | trực tiếp | trong slide | |

**Thống kê đợt 3 (14 dạng):** 3 trực tiếp, 6 một phần, 2 gián tiếp, 3 không (R56, R57 mở rộng; R60 biên). Nếu duyệt ch08-nang-cao: R53, R54, R59, R61, R62, R63, R65 lên trực tiếp; R56, R57 phủ phần phân biệt (mở rộng ngoài slide).

**Khoảng trống còn lại:** dựng bảng LL(k) với `k ≥ 2` (R56, ngoài slide), viết parser EBNF (R64, thuộc bài thực hành), R60 (chỉ có ví dụ không gọn).

**Giới hạn:** như đợt 1, 2. Mức phủ đo có hay không có dạng bài, không đo độ khó. Toronto không công bố lời giải đề final 2010 và 2015 (404); đáp án của các dạng R53, R54 lấy từ script kiểm (`k` nhỏ nhất theo định nghĩa: Toronto 2010 là LL(3), Toronto 2015 là LL(2)).

---

## Đợt 4: nguồn đệ quy trên xuống cho đề nâng cao Bài 9 (22/12/2026)
Cách làm như đợt 1–3 (skill **coverage-audit**). Đối chiếu với blueprint `ch03-nang-cao`, `ch06`–`ch10` và nội dung câu thật trong `web/data/ch09.js`. Cột "Mức phủ" ghi mức **khi chưa có** [ch09-nang-cao.md](ch09-nang-cao.md) (đã duyệt 22/12/2026). Danh mục nguồn, link và phần không đọc được: mục 0 của blueprint đó. Các nguồn mới đã tải vào [refs/ch09-nang-cao/](../refs/ch09-nang-cao/README.md).

| ID | Dạng bài (nguồn) | Đã có ở | Mức phủ | Phạm vi | Ghi chú |
|---|---|---|---|---|---|
| R67 | Viết parser đệ quy xuống cho văn phạm có `if-then-else` và đệ quy trái, nêu cách xử lý (Cambridge 2003 P4 Q1a) | ch09 q23, q28, q30, tl2 | trực tiếp | trong slide | |
| R68 | Cấu trúc hậu tố `C repeatwhile E` tranh nhau với `if`: chọn gắn gần nhất hoặc xa nhất bằng cách sửa parser (Cambridge 1997 P3 Q4) | ch09 q28 (chỉ `ELSE`, chỉ một cách gắn) | một phần | trong slide (chu trình tr.6, 17) | ch09-nang-cao tl6 |
| R69 | Parser cho `-` kết hợp trái, `**` kết hợp phải, dựng cây (Cambridge 1997 P3 Q4) | ch03-nang-cao q44, tl6 (chỉ ở mức văn phạm) | một phần | mở rộng | Chưa có phần code. ch09-nang-cao q38 |
| R70 | Parser tính một giá trị, chỉ dùng biến cục bộ và giá trị trả về (Berkeley CS164 1997 #4) | ch10 MT5 (SDD, không có code) | gián tiếp | mở rộng, giáp Bài 10 | ch09-nang-cao q38(2) |
| R71 | Parser cho EBNF, được bỏ bớt phép kiểm thừa (UPC #9; cùng nguồn với R39) | ch09 q14, q20, q26 | một phần | trong slide | ch09-nang-cao q31, q34, q37 |
| R72 | Parser cho biểu thức `switch`: danh sách nhãn và danh sách nhánh cùng dùng dấu phẩy, nhãn rỗng là mặc định (Toronto 2010 #8b) | ch09 q20, tl4 (một tầng danh sách) | một phần | trong slide | ch09-nang-cao tl5 |
| R73 | Phục hồi lỗi bằng điểm đồng bộ; thiếu ký hiệu so với sai ký hiệu (Wirth 2005, tr.34–35) | — | không | mở rộng | Slide chỉ báo lỗi, không phục hồi. ch09-nang-cao q39 |
| R74 | Lặp **không có** dấu phân cách, điều kiện lặp là tập FIRST; so với điều kiện "khác ký hiệu theo sau" (Rhodes, practical 10) | ch09 q20, q23 (vòng lặp luôn có dấu phân cách) | một phần | trong slide | ch09-nang-cao q31, q33 |
| R75 | Cài đặt thuật toán phục hồi lỗi của Wirth (Rochester CSC254, bài 2) | — | không | mở rộng | Cùng ý R73. FOLLOW theo ngữ cảnh: bỏ |
| R76 | Thứ tự thử vế phải làm parser quay lui từ chối xâu đúng, `A → a \| ab` (comp.compilers 94-10-151) | ch06 (giải thuật quay lui) | một phần | thuộc Bài 6 | Không đưa vào Bài 9; ứng viên nếu làm đề nâng cao Bài 6 |

**Thống kê đợt 4 (10 dạng):** 1 trực tiếp, 6 một phần, 1 gián tiếp, 2 không (R73, R75, đều mở rộng). Nếu duyệt ch09-nang-cao: R68, R71, R72, R74 lên trực tiếp; R69, R70, R73 được phủ ở mức mở rộng; R39 (đợt 2) lên trực tiếp.

**Khoảng trống còn lại:** R76 (thuộc Bài 6); phần cài đặt đầy đủ của R75 (bài lập trình, bỏ).

**Giới hạn:** như các đợt trước. Berkeley 1997 #4: văn phạm trong PDF bị mất hình nên chỉ biết yêu cầu, không biết văn phạm. Mức phủ của R76 dựa trên blueprint `ch06.md`, chưa đọc lại từng câu trong `web/data/ch06.js`.

---

## Đợt Bài 10: nguồn phân tích ngữ nghĩa cho đề nâng cao Bài 10 (22/12/2026)
Cách làm như các đợt trước (skill **coverage-audit**). Mã dòng dùng tiền tố `B10-` để không đụng số với đợt khác đang làm song song. Nguồn và link: mục 0 của [ch10-nang-cao.md](ch10-nang-cao.md) (đã tải vào `refs/ch10-nang-cao/`). Đối chiếu với `ch10`, `ch11`–`ch13` và nội dung câu trong `web/data/ch10.js`. "Mức phủ" là mức **khi chưa có** bản nâng cao.

| ID | Dạng bài (nguồn) | Đã có ở | Mức phủ | Phạm vi | Ghi chú |
|---|---|---|---|---|---|
| B10-01 | Phân loại thuộc tính kế thừa / tổng hợp (Berkeley 1a, IITM 1) | ch10 q06, q13, q32 | trực tiếp | trong slide | |
| B10-02 | Môi trường `In`/`Out`/`Whole`, khai báo trước hay sau khi dùng (Berkeley 1) | ch10 tl2 (chỉ `addtype`) | gián tiếp | trong slide (tr.8, 25) | ch10-nang-cao q44 |
| B10-03 | L-attributed, tính trong một lượt (Berkeley 1b–c, GATE 2020, 2025) | ch10 q32(a), một câu trong `why` | gián tiếp | mở rộng | q39, q44(c) |
| B10-04 | Đồ thị phụ thuộc, thứ tự tính, phụ thuộc vòng (Oslo s5 #3) | — | không | mở rộng | q38, q39 |
| B10-05 | SDD kiểu cho `decl → var-list : type` (Oslo s5 #2, GATE 2019) | ch10 q32 | trực tiếp | trong slide | |
| B10-06 | Đổi biểu thức sang hậu tố bằng thuộc tính (Oslo s5 #1) | ch11 (sinh mã trung gian) | một phần | thuộc Bài 11 | Không đưa vào Bài 10 |
| B10-07 | Viết luật kiểm ràng buộc theo ngữ cảnh bao ngoài (Oslo s5 #4; cùng loại R19) | ch10 MT5 | một phần | trong slide | tl7 |
| B10-08 | Viết luật `call.ok` cho tham biến (Oslo cũ #4c, R19) | ch10 q29, q35(c) | một phần | trong slide | tl6 |
| B10-09 | Chương trình in ra gì theo cách truyền tham số (Oslo cũ #4a, R20) | ch10 tl1, ch13 | một phần | trong slide (trừ value-result) | q42 |
| B10-10 | Tính giá trị số bằng SDD (GATE 2022, 2023) | ch10 q24 | một phần | trong slide | q37 thêm thuộc tính kế thừa |
| B10-11 | Luật kiểm kiểu có đủ cho mọi chương trình không (GATE 2021) | ch10 q25, q33 | một phần | trong slide | Chưa làm câu riêng |
| B10-12 | Lỗi thuộc pha nào; bảng ký hiệu dùng ở pha nào (GATE 2020, 2021) | ch10 q01, q10; ch01 | trực tiếp | trong slide | |
| B10-13 | Tương đương theo tên và theo cấu trúc (JKU 5.5) | ch10 q35(a) | một phần | mở rộng (slide chỉ có cấu trúc) | q41 |
| B10-14 | Viết hàm so cấu trúc (JKU 5.6) | ch10 q23, q35, q36 | trực tiếp | trong slide | |
| B10-15 | Bảng ký hiệu băm có `enterscope`, `exitscope` (Berkeley 4) | ch10 q03 | gián tiếp | biên (slide chỉ nêu tên) | q45 |
| B10-16 | Kiểu tĩnh / động với kế thừa lớp, kiểu của `if` (Berkeley 3) | — | không | ngoài slide | Bỏ |
| B10-17 | Lược đồ dịch in ra gì khi phân tích dưới lên (GATE 2016) | — | không | ngoài slide | Bỏ (LR) |

**Thống kê (17 dạng):** 4 trực tiếp, 7 một phần, 3 gián tiếp, 3 không. Sau khi có ch10-nang-cao (duyệt 22/12/2026): B10-02, 07, 08, 09, 10 lên trực tiếp (R19 và phần tham trị, tham biến của R20 cũng vậy); B10-03, 04, 13, 15 lên trực tiếp ở mức mở rộng.

**Khoảng trống còn lại trong slide:** B10-11. B10-06 để cho Bài 11.

**Giới hạn:** như các đợt trước. Berkeley không có lời giải; đáp án các câu soạn theo nguồn ngoài lấy từ script hoặc lập luận, không chép từ nguồn. GATE 2019, 2024 có luật nằm trong ảnh, chưa xem.

---

## Đợt Bài 11: nguồn sinh mã trung gian cho đề nâng cao Bài 11 (22/12/2026)
Cách làm như các đợt trước (skill **coverage-audit**). Nguồn, link và phần không đọc được: mục 0 của [ch11-nang-cao.md](ch11-nang-cao.md); file ở [refs/ch11-nang-cao/](../refs/ch11-nang-cao/README.md). Đối chiếu với `ch11`, `ch12`, `ch13` và nội dung câu trong `web/data/ch11.js`. "Mức phủ" là mức **khi chưa có** bản nâng cao.

| ID | Dạng bài (nguồn) | Đã có ở | Mức phủ | Phạm vi | Ghi chú |
|---|---|---|---|---|---|
| B11-01 | Mã rẽ nhánh cho biểu thức logic nhiều tầng (Toronto 2010 #6, 2012 #2) | ch11 q21, tl2 | một phần | trong slide | ch11-nang-cao q31, q32 |
| B11-02 | Đích nhảy của từng điều kiện con (Polito 1) | ch11 q22 | một phần | trong slide | q31 thêm `not` lồng nhau |
| B11-03 | Danh sách true/false và vá nhãn (backpatching) (Polito 1–3) | — | không | ngoài slide | Bỏ phần vá nhãn; chỉ lấy dạng hỏi đích nhảy |
| B11-04 | Chọn mã nhảy đúng cho `C1 and C2 or C3 and C4` (Polito 4) | ch11 q21 | trực tiếp | trong slide | |
| B11-05 | Đích nhảy trong `while` lồng `if` (Polito 3, 5) | ch11 q15, q29, tl3 | trực tiếp | trong slide | q36 hỏi chiều ngược lại |
| B11-06 | ĐNTCP cho `for (s1; e; s2) s3` (Western Ontario 2003 #6) | ch11 q30 (`repeat`) | gián tiếp | mở rộng | q38 |
| B11-07 | ĐNTCP cho `repeat … until` (Western Ontario 2004 #5) | ch11 q30 | trực tiếp | mở rộng | |
| B11-08 | `for` với danh sách giá trị hoặc nhiều dạng `forSpec` (Toronto 2010 #1b, 2012 #3) | — | không | mở rộng | Cần gọi thân như thủ tục con; không làm, q38 lấy ý chọn thứ tự khối mã |
| B11-09 | Kiểm tra ngữ nghĩa của `for` danh sách (Toronto 2010 #1a) | ch10 | một phần | thuộc Bài 10 | Không đưa vào Bài 11 |
| B11-10 | Bộ bốn cho lệnh gán biến logic, có mảng (Toronto 2015 #6) | ch11 q20 (chỉ cách dùng số) | một phần | mở rộng | q39 |
| B11-11 | Địa chỉ phần tử mảng nhiều chiều (Toronto 2012 #5) | ch13 (`compileIndexes`) | gián tiếp | mở rộng | q35, hai chiều |
| B11-12 | Tối ưu vòng lặp có mảng (Toronto 2010 #7, 2012 #5, 2015 #2) | ch12 q19, q24 | một phần | thuộc Bài 12 | Không đưa vào Bài 11 |
| B11-13 | Kiểm tra chỉ số mảng lúc chạy, tính chỉ số một lần (Toronto 2012 #6) | — | không | ngoài slide | Bỏ |
| B11-14 | Dựng cây cú pháp thu gọn cho đoạn chương trình (Toronto 2010 #3) | ch11 q02 (mức nhớ) | gián tiếp | trong slide (tr.4) | Chưa làm: web chưa có loại câu vẽ cây |
| B11-15 | Đổi biểu thức sang hậu tố (Oslo s5 #1; chính là B10-06) | ch11 q02 (mức nhớ) | gián tiếp | biên (slide chỉ nêu tên) | q37 |
| B11-16 | `break` cần nhãn thoát vòng lặp (EPFL, chỉ đọc đoạn trích của kết quả tìm kiếm) | — | không | mở rộng | tl5 |

**Thống kê (16 dạng):** 3 trực tiếp, 5 một phần, 4 gián tiếp, 4 không. Bản nâng cao đã duyệt 22/12/2026: B11-01, 02 lên trực tiếp; B11-06, 10, 11, 15, 16 lên trực tiếp ở mức mở rộng.

**Khoảng trống còn lại trong slide:** B11-14 (dựng cây cú pháp thu gọn).

**Giới hạn:** như các đợt trước. Chỉ Toronto 2012 có lời giải đọc được; đáp án mọi câu lấy từ script. Không đọc được trang GATE về mã trung gian (403), nên dạng "số biến tạm ít nhất" của GATE chưa được đối chiếu.

---

## Đợt Bài 5: nguồn phân tích từ vựng cho đề nâng cao Bài 5 (22/12/2026)
Cách làm như các đợt trước (skill **coverage-audit**). Mã dòng dùng tiền tố `B05-`. Nguồn và link: mục 0 của [ch05-nang-cao.md](ch05-nang-cao.md) (5 PDF lưu ở `refs/ch05-nang-cao/`). Đối chiếu với `ch03-nang-cao`, `ch05` và nội dung câu trong `web/data/ch05.js`. "Mức phủ" là mức **khi chưa có** bản nâng cao.

| ID | Dạng bài (nguồn) | Đã có ở | Mức phủ | Phạm vi | Ghi chú |
|---|---|---|---|---|---|
| B05-01 | FLEX in ra gì, luật chồng nhau (Stanford 2008 #1, 2012 #2, 2025 #2) | ch05 q23 | một phần | trong slide (tr.39, 43) | q33 |
| B05-02 | Ký tự không khớp được in lại (Stanford 2012 #2ii) | — | không | biên | q33 |
| B05-03 | Khớp dài nhất không tách được dù có cách tách (Stanford 2012 #3, Saarland 1.2.2) | — | không | trong slide (hệ quả tr.43) | q38 áp vào KPL |
| B05-04 | Bộ quét chạy bậc hai (Stanford 2012 #6, Saarland 1.2.1) | — | không | mở rộng | q37 |
| B05-05 | Viết ít luật FLEX nhất cho một cách tách cho trước (Stanford 2010 #5) | ch05 tl4 (viết luật theo mô tả) | một phần | mở rộng | Nhiều đáp án đúng, khó chấm tự động; không làm |
| B05-06 | Quét từ phải sang trái, đảo biểu thức (Stanford 2012 #5) | — | không | ngoài slide | Bỏ |
| B05-07 | Biểu thức chính quy cho ngôn ngữ mô tả bằng lời (Stanford 2010 #1) | ch05 q22, q28, tl1 | trực tiếp | trong slide | q35, tl5 thêm ví dụ |
| B05-08 | ÔHĐ có giới hạn số trạng thái (Stanford 2010 #2) | ch05 q28, tl1 | trực tiếp | trong slide | tl5 đòi lập luận tối thiểu |
| B05-09 | Mô tả ngôn ngữ của một ÔHK (Stanford 2010 #3) | — | không | biên | Chỉ có trong `explanation` q31 |
| B05-10 | Họ ngôn ngữ mà ÔHĐ lớn hơn ÔHK theo hàm mũ (Stanford 2010 #4, 2008 #4) | — | không | mở rộng | q30(a) chỉ chạm cận trên |
| B05-11 | Dựng tập con (Stanford 2012 #1, Saarland 1.1; cùng loại R10) | ch05 q05 | gián tiếp | mở rộng (tr.30 chỉ nêu tên) | q31 |
| B05-12 | Dựng ÔHK từ biểu thức chính quy (Saarland 1.1a, Stanford 2012 #4; cùng loại R10) | ch05 q05 | gián tiếp | mở rộng | Không làm |
| B05-13 | ÔHĐ tối thiểu (Saarland 1.1c) | ch05 q28 (đếm trạng thái) | một phần | mở rộng | q32 |
| B05-14 | Thuật toán tối thiểu hóa sai, tìm phản ví dụ (Saarland 1.3) | — | không | mở rộng | q32 |
| B05-15 | ÔHĐ một trạng thái kết thúc; gộp trạng thái kết thúc của ÔHK (Stanford 2025 #1) | ch05 q03(d) | gián tiếp | mở rộng | q30(c)(d) |
| B05-16 | Hai cách kiểm ÔHK nhận một xâu (Stanford 2008 #4) | — | không | mở rộng | Không làm |
| B05-17 | Số trạng thái ÔHK, ÔHĐ (USF 5, R07) | ch05 q05 | gián tiếp | biên | q30(a)(b) |
| B05-18 | Biểu thức chính quy cho số thực của C (Saarland 1.1.3) | — | không | trong slide (dạng) | q38 dùng số thực đơn giản |
| B05-19 | Tính `nullable`, `first` của biểu thức chính quy bằng luật ngữ nghĩa (Stanford 2025 #3) | ch10 MT5 | một phần | thuộc Bài 10 | Không đưa vào Bài 5 |

**Thống kê (19 dạng):** 2 trực tiếp, 4 một phần, 4 gián tiếp, 9 không. Sau khi có ch05-nang-cao (đã duyệt 22/12/2026): B05-01, 02, 03 lên trực tiếp; B05-04, 11, 13, 14, 15, 17 lên trực tiếp ở mức mở rộng; B05-10 và B05-18 lên một phần. R07 (đợt 1) lên trực tiếp; R10 lên một phần (chỉ tập con).

**Khoảng trống còn lại:** B05-09, B05-12 (Thompson), B05-16 đều ở biên hoặc ngoài slide. Không còn dạng nào chắc chắn trong slide mà chưa phủ, trừ số thực đầy đủ kiểu C (B05-18).

**Giới hạn:** như các đợt trước. WA1 2010 mất hình ôtômat; Saarland mất một phần ký hiệu và không có lời giải, nên phản ví dụ của q32 do script tìm. GATE 2018 không mở được trang nên không đưa vào bảng.

---

## Đợt Bài 13: nguồn máy ngăn xếp cho đề nâng cao Bài 13 (22/12/2026)
Cách làm như các đợt trước (skill **coverage-audit**). Mã dòng dùng tiền tố `B13-`. Nguồn, link và phần không đọc được: mục 0 của [ch13-nang-cao.md](ch13-nang-cao.md) (4 nguồn đã dùng lưu ở `refs/ch13-nang-cao/`). Đối chiếu với `ch10`–`ch13` và nội dung câu trong `web/data/ch13.js`. "Mức phủ" là mức **khi chưa có** bản nâng cao.

| ID | Dạng bài (nguồn) | Đã có ở | Mức phủ | Phạm vi | Ghi chú |
|---|---|---|---|---|---|
| B13-01 | Static link giải quyết vấn đề gì, truy cập biến của hàm bao ngoài (Cambridge 2006 6d, 2011 4a, 2014 4c) | ch13 q06, q15 | trực tiếp | trong slide | |
| B13-02 | Vẽ ngăn xếp có static link khi hàm lồng nhau gọi nhau (Cambridge 2014 4d, Oslo 2012 #15; cùng loại R22) | ch13 q06, tl4 | một phần | trong slide | Chưa có chương trình lồng mới. ch13-nang-cao q32, q38, tl5 |
| B13-03 | Static link có đủ cho hàm bậc nhất không (Cambridge 2011 4b) | — | không | ngoài slide | Bỏ |
| B13-04 | Cài đặt ngoại lệ trên máy ngăn xếp (Cambridge 2011 4c–d) | — | không | ngoài slide | Bỏ |
| B13-05 | Mã cho lời gọi lồng trong đối số và trong biểu thức (Cambridge 2006 6e) | ch13 q21, tl4 (một lời gọi mỗi lần) | một phần | trong slide | q34 |
| B13-06 | Tự nghĩ bộ lệnh; cặp giá trị trên ngăn xếp không có heap (Cambridge 2016 4b, 2018 4) | — | không | ngoài slide | Bỏ |
| B13-07 | Vai trò con trỏ đỉnh và con trỏ khung (Cambridge 2014 4b) | ch13 q02 | trực tiếp | trong slide | |
| B13-08 | Đệ quy qua thủ tục lồng, gọi ngược lên cấp ngoài nên thủ tục ngoài có nhiều bản hoạt động (UTA notes 10) | ch13 q24, tl4 (đệ quy trực tiếp, một cấp) | gián tiếp | trong slide (tr.8, 24, 29) | q32 |
| B13-09 | Bảng display thay cho chuỗi static link (UTA notes 10) | — | không | ngoài slide | Bỏ |
| B13-10 | Lần vết mã PL/0 có gọi thủ tục và đệ quy (UCF recitation 2, UTA notes 10) | ch13 q16, tl3, tl4 | trực tiếp | trong slide | |
| B13-11 | Từ mã đích suy ra cấu trúc nguồn (Stanford CS143 2025 2a) | — | không | trong slide (tr.21–23) | q27 |
| B13-12 | Khuôn sinh mã cho `for v := e1, e2, …, en` (Toronto 2010 #1b) | ch13 q26(a) (chỉ `downto`) | một phần | mở rộng | tl6 |
| B13-13 | Mã rẽ nhánh cho biểu thức `and`, `or`, `not` (Toronto 2010 #6) | ch11 (nhảy tắt trên mã ba địa chỉ) | một phần | mở rộng | Chưa có trên máy ngăn xếp chỉ có `FJ`. q35 |
| B13-14 | Bộ kiểm tra tính hợp lệ của đoạn P-code (Oslo 2011 #13a; thuộc R27) | ch13 q11, q19 (chỉ `DCT 1`) | gián tiếp | trong slide (bảng lệnh tr.11–15) | q31, q37 |
| B13-15 | Dịch P-code sang máy thanh ghi, bộ mô tả (Oslo 2011 #13b–d; như R26) | — | không | ngoài slide | Bỏ |
| B13-16 | `return from name` nhảy qua nhiều khung (Toronto 2010 #5) | — | không | ngoài slide | Bỏ |

**Thống kê (16 dạng):** 3 trực tiếp, 4 một phần, 2 gián tiếp, 7 không (6 ngoài slide, riêng B13-11 trong slide). Sau khi thêm ch13-nang-cao (đã duyệt 22/12/2026): B13-02, 05, 08, 11, 14 lên trực tiếp (R22 cũng vậy); B13-12, 13 lên trực tiếp ở mức mở rộng.

**Khoảng trống còn lại trong slide:** không còn dạng nào của các nguồn này.

**Giới hạn:** như các đợt trước. Không nguồn nào ở đợt này kèm lời giải (UTA, UCF chỉ có vết chạy mẫu), nên mọi đáp án lấy từ script.

---

## Đợt Bài 12: nguồn tối ưu mã cho đề nâng cao Bài 12 (22/12/2026)
Cách làm như các đợt trước (skill **coverage-audit**). Nguồn, link và phần không đọc được: mục 0 của [ch12-nang-cao.md](ch12-nang-cao.md) (đã tải vào `refs/ch12-nang-cao/`). Đối chiếu với `ch11`–`ch13` và nội dung câu trong `web/data/ch12.js`; phạm vi đã đối chiếu với ảnh slide 12. "Mức phủ" là mức **khi chưa có** bản nâng cao (duyệt 22/12/2026).

| ID | Dạng bài (nguồn) | Đã có ở | Mức phủ | Phạm vi | Ghi chú |
|---|---|---|---|---|---|
| B12-01 | Chia khối cơ bản, vẽ CFG (UPC 2, Purdue 1–2, Michigan 2a–b, Oslo 2009 #8a–b) | ch12 q13, tl1 | trực tiếp | trong slide | tl4 thêm CFG 7 khối |
| B12-02 | Đếm khối khi có mã không đến được (IITM câu 17) | ch12 q13 | một phần | trong slide | ch12-nang-cao q25 |
| B12-03 | Áp dụng từng phép theo thứ tự cho sẵn, rồi lặp (Stanford WA4 #3) | ch12 q15, tl2 | một phần | trong slide (tr.4) | q32 |
| B12-04 | DAG của khối cơ bản, số nút và cung ít nhất (UPC 1, GATE 2014 đợt 3) | ch12 q16 (CSE theo chữ) | gián tiếp | DAG ngoài slide | q28 lấy ý "cùng giá trị", không vẽ DAG |
| B12-05 | Sinh lại mã của khối khi biết tập biến sống (UPC 1) | ch12 tl2 | một phần | trong slide | q26, q32 |
| B12-06 | Cây bao trùm (dominator), cung lùi, vòng lặp tự nhiên (UPC 2, Purdue 3, IITM câu 1, Oslo 2013 #17b) | — | không | ngoài slide | Bỏ |
| B12-07 | Lệnh bất biến và điều kiện chuyển ra ngoài vòng lặp (UPC 2–3, Purdue 4–5, Oslo 2013 #17c) | — | không | mở rộng | q31, tl4; phủ phần còn lại của R25 |
| B12-08 | Giảm chi phí, đổi điều kiện thoát (UPC 2–3, Purdue 6–8) | ch12 q19, q20, tl3 | trực tiếp | trong slide | q30 thêm bước khác 1 và chiều ngược |
| B12-09 | Áp dụng mọi phép tối ưu có thể cho một vòng lặp (UPC 3) | ch12 q24, tl3 | trực tiếp | trong slide | tl4 |
| B12-10 | Tính tập biến sống `in`/`out` (Stanford WA4 #4, Michigan 2c, Oslo 2009 #8e, IITM câu 5) | ch12 (mã chết) | gián tiếp | ngoài slide | Slide không có thuật toán; q34 chỉ hỏi lệnh nào xóa được |
| B12-11 | Lệnh không ảnh hưởng kết quả trên CFG (Oslo 2009 #8e, 2013 #17a) | ch12 q10, q14 (trong một khối) | một phần | trong slide (tr.7, 15) | q34; phủ phần chính của R24 |
| B12-12 | Biến dùng trước khi gán (Oslo 2009 #8e, 2013 #17a) | — | không | biên | Chỉ nhắc trong nhiễu của q33(c) |
| B12-13 | Phép tối ưu nào không có tác dụng với đoạn mã (IITM câu 4) | ch12 q08, q14 | một phần | trong slide | Không làm câu riêng |
| B12-14 | Cặp lệnh nạp và ghi lại có bỏ được không (IITM câu 14) | ch12 q07, q14 (loại lệnh dư thừa kiểu khác) | gián tiếp | trong slide (loại lệnh dư thừa, tr.5) | q26 hàng 1 |
| B12-15 | Gọi tên phép tối ưu đã dùng (IITM câu 20, 23) | ch12 q08 | trực tiếp | trong slide | |
| B12-16 | Quy tắc truyền hằng dạng luồng dữ liệu, tính dừng (Michigan 1) | — | không | ngoài slide | Bỏ |
| B12-17 | Đồ thị xung đột thanh ghi, tô màu (Stanford WA4 #4, IITM câu 16) | — | không | ngoài slide | Bỏ |
| B12-18 | Suy ra khai báo mảng từ mã tính địa chỉ (GATE 2014 đợt 2) | ch11, ch13 (`compileIndexes`) | gián tiếp | thuộc Bài 11 | Không đưa vào Bài 12 |

**Thống kê (18 dạng):** 4 trực tiếp, 5 một phần, 4 gián tiếp, 5 không. Sau khi có ch12-nang-cao: B12-02, 03, 05, 11, 14 lên trực tiếp; B12-04 lên một phần; B12-07 lên trực tiếp ở mức mở rộng.

**Khoảng trống còn lại trong slide:** B12-13 (phủ một phần). B12-10 và B12-12 cần thuật toán biến sống, slide không dạy.

**Giới hạn:** như các đợt trước. IITM và Michigan không có lời giải. Hình trong UPC và Purdue trích ra bị xáo trộn nên chỉ dùng dạng đề, không chép đáp án.

## Đợt bổ sung cho Bài 6 nâng cao (22/12/2026)
Cách làm như các đợt trước (skill **coverage-audit**). Đối chiếu với `ch06.md`, nội dung câu trong `web/data/ch06.js` và [ch06-nang-cao.md](ch06-nang-cao.md) (đã duyệt 22/12/2026). Không tải file.

| Dạng | Nguồn | Trước nâng cao | Sau nâng cao | Phạm vi |
|---|---|---|---|---|
| Thứ tự vế phải làm quay lui từ chối xâu đúng (R76, `A → a \| ab`) | [comp.compilers 94-10-151](https://compilers.iecc.com/comparch/article/94-10-151) | một phần (q21, q23) | q25, q26: trực tiếp | giải thuật slide trong slide; quay lui cục bộ ngoài slide |
| `S → aSa \| aa` chỉ nhận `a` mũ lũy thừa của 2 khi quay lui cục bộ | bài tập Dragon Book (chỉ có đoạn trích tìm kiếm) | không | q26: trực tiếp | một phần ngoài slide |

Khoảng trống R76 đã có câu phủ.

---

## Đợt Bài 4: nguồn BNF, EBNF, sơ đồ cú pháp cho đề nâng cao Bài 4 (22/12/2026)
Cách làm như các đợt trước (skill **coverage-audit**). Mã dòng dùng tiền tố `B04-`. Nguồn, link và phần không đọc được: mục 0 của [ch04-nang-cao.md](ch04-nang-cao.md) (2 PDF lưu ở `refs/ch04-nang-cao/`). Đối chiếu với `ch03`, `ch04`, `ch08`, `ch09` và nội dung câu trong `web/data/ch04.js`. "Mức phủ" là mức **khi chưa có** bản nâng cao; bản nâng cao đã duyệt 22/12/2026.

| ID | Dạng bài (nguồn) | Đã có ở | Mức phủ | Phạm vi | Ghi chú |
|---|---|---|---|---|---|
| B04-01 | Viết BNF, EBNF, sơ đồ cho danh sách đơn giản (CSCI 305 bài 1–3) | ch04 q13, q14, q16, tl1 | trực tiếp | trong slide | |
| B04-02 | Tìm xâu ngắn nhất phân biệt hai biểu thức EBNF (Pattis 1) | ch04 q14 (chọn bản đúng) | một phần | trong slide (tr.6) | ch04-nang-cao q22, q23 |
| B04-03 | Rút gọn biểu thức EBNF, giữ ngôn ngữ (Pattis 2) | — | không | trong slide (tr.6) | q22 |
| B04-04 | Đổi `{ A [ B \| C ] }` sang BNF (Pattis, bài ôn 3) | ch04 q13 (lặp và tùy chọn không lồng nhau) | một phần | trong slide | q25, thêm cận lặp |
| B04-05 | EBNF cho số điện thoại, số khoa học (Pattis 3, 4) | ch04 q19 (số thực) | trực tiếp | trong slide | |
| B04-06 | Danh sách có từ nối trước phần tử cuối (Pattis 5) | — | không | trong slide | q28 |
| B04-07 | Số có dấu ngăn hàng nghìn (Pattis 6) | — | không | trong slide | q34 |
| B04-08 | Chuỗi có ràng buộc chẵn, tối đa, theo sau (Pattis 7) | ch04 q15 (một cận lặp) | gián tiếp | trong slide | q29 |
| B04-09 | Cú pháp đúng nhưng nghĩa xấu khi ghép hai cấu trúc (Pattis 8, 9) | — | không | biên | Bỏ: cần bàn ngữ nghĩa tập hợp |
| B04-10 | Luật đệ quy cho ngoặc khớp (Pattis 10) | ch03-nang-cao q47 | trực tiếp | trong slide | |
| B04-11 | EBNF mô tả chính EBNF, viết lại không dùng siêu ký hiệu (Rhodes 2004 A3a, Rhodes prac 9 bài 3, Terry 5.12–5.13) | — | không | trong slide (tr.2–4, 6) | q30 |
| B04-12 | Bộ dịch đổi ký pháp EBNF có thuộc tính (Rhodes 2004 A3b) | — | không | ngoài phạm vi (bài lập trình) | Bỏ |
| B04-13 | Phân loại văn phạm Chomsky (Rhodes 2004 A4) | ch03 MT2 | trực tiếp | Bài 3 | |
| B04-14 | Mở rộng văn phạm biểu thức, dấu và giai thừa (Rhodes prac 9 bài 2, Terry 5.10) | ch03-nang-cao q44, tl6 | một phần | Bài 3 | Không đưa vào Bài 4 |
| B04-15 | Thiết kế cú pháp từ mô tả đời thường (Terry 5.11, 5.17–5.21) | ch04 q21, tl1 | một phần | trong slide | tl3 |
| B04-16 | Vẽ lại lời giải bằng sơ đồ cú pháp (Terry 5.22) | ch04 q21, tl1 | trực tiếp | trong slide | tl3 |

**Thống kê (16 dạng):** 5 trực tiếp, 4 một phần, 1 gián tiếp, 6 không. Sau khi thêm ch04-nang-cao: B04-02, 03, 04, 06, 07, 08, 11, 15 lên trực tiếp.

**Khoảng trống còn lại trong slide:** không còn dạng nào của các nguồn này.

**Giới hạn:** như các đợt trước. Bài 5.11–5.22 của Terry chỉ đọc qua tóm tắt. Glasgow PL3 (bài giải 1) đọc được một phần, có dạng EBNF cho định danh Cobol, chưa lập dòng riêng.

---

## Đợt Bài 1: nguồn bootstrapping, liên kết cho đề nâng cao Bài 1 (22/12/2026)
Cách làm như các đợt trước (skill **coverage-audit**). Mã dòng dùng tiền tố `B01-`. Nguồn, link và phần không đọc được: mục 0 của [ch01-nang-cao.md](ch01-nang-cao.md). Chưa tải file nào. Đối chiếu với `ch01`, `ch02` và nội dung câu trong `web/data/ch01.js`. "Mức phủ" là mức **khi chưa có** bản nâng cao; bản nâng cao đã duyệt ngày 23/12/2026.

| ID | Dạng bài (nguồn) | Đã có ở | Mức phủ | Phạm vi | Ghi chú |
|---|---|---|---|---|---|
| B01-01 | Định nghĩa trình biên dịch tự dịch chính nó, half bootstrap (Rhodes 2001 câu 2a, 2004 A2a, test 2004 câu 2) | ch01 q05 (ngôn ngữ thực hiện) | gián tiếp | mở rộng từ tr.19 | q20, tl1 |
| B01-02 | Chuyển trình biên dịch sang máy mới bằng sơ đồ chữ T (Rhodes 2001 câu 2b, 2004 A2b, bài tập 2000 c, test 2004 câu 3) | ch01 q18 (một lần dịch chéo) | một phần | mở rộng từ tr.19 | q20, q21, tl1 |
| B01-03 | Kiểm tính tự nhất quán khi tự dịch (Rhodes 2004 A2c, test 2004 câu 4) | — | không | ngoài slide | q23 |
| B01-04 | Vẽ chuỗi dịch qua ngôn ngữ trung gian cấp cao (Rhodes bài tập 2000 d) | ch01 q14, q18 | gián tiếp | mở rộng từ tr.19 | q30 chỉ chạm tới (dịch sang ngôn ngữ cấp cao) |
| B01-05 | Phân biệt "viết công cụ bằng C++" với "viết trình biên dịch" (Rhodes bài tập 2000 b) | ch01 q14 | gián tiếp | trong slide (tr.15, 19) | q30 |
| B01-06 | Có trình biên dịch và máy ảo viết bằng chính ngôn ngữ đó, đưa lên máy mới (Bremen 2) | ch01 q16 (chỉ mô hình lai) | gián tiếp | mở rộng từ tr.18, 19 | q22 |
| B01-07 | Tham chiếu sang tệp khác được giải quyết ở khâu nào (GATE 2004) | ch01 q17b | trực tiếp | trong slide (tr.17) | q24 thêm lỗi ở khâu khác |
| B01-08 | Tệp đối tượng phải chứa gì (GATE 1995) | ch01 q08 | gián tiếp | mở rộng từ tr.17 | q29 |
| B01-09 | Viết assembler có nhãn, vá địa chỉ (Rhodes 2001 phần B) | — | không | ngoài slide (bài lập trình) | Bỏ |

**Thống kê (9 dạng):** 1 trực tiếp, 1 một phần, 5 gián tiếp, 2 không. Sau khi thêm ch01-nang-cao: B01-01, 02, 03, 05, 06, 08 lên trực tiếp.

**Khoảng trống còn lại trong slide:** không còn. B01-04 mới chạm tới, nằm ngoài slide.

**Giới hạn:** như các đợt trước. Trang Rhodes đọc qua bản tóm tắt của công cụ web, có đoạn cuối không đọc nguyên văn. Bài tập liên kết của CMU 15-213 không mở được nên không có dòng nào.

## Đợt Bài 2: nguồn về các pha cho đề nâng cao Bài 2 (22/12/2026)
Cách làm như các đợt trước (skill **coverage-audit**). Mã dòng dùng tiền tố `B02-`. Nguồn, link và phần không đọc được: mục 0 của [ch02-nang-cao.md](ch02-nang-cao.md) (đã duyệt 23/12/2026); 3 PDF lưu ở [refs/ch02-nang-cao/](../refs/ch02-nang-cao/README.md). Đối chiếu với `ch01`, `ch02`, `ch03`, `ch05`, `ch10` và nội dung câu trong `web/data/ch01.js`, `web/data/ch02.js`. "Mức phủ" là mức **khi chưa có** bản nâng cao.

| ID | Dạng bài (nguồn) | Đã có ở | Mức phủ | Phạm vi | Ghi chú |
|---|---|---|---|---|---|
| B02-01 | Lỗi thuộc loại nào, pha nào phát hiện (Princeton 2017 #5) | ch02 q15, ch01 q13 | một phần | trong slide | Thiếu lỗi dễ xếp nhầm (khoảng trắng giữa `>` và `=`, chữ số hệ 16 sai). ch02-nang-cao q22, tl3 |
| B02-02 | Liệt kê từ tố, chỉ ra ký tự lạ (UW 23sp #2) | ch02 q08, q13 (lexeme đã tách sẵn) | một phần | trong slide | q21 |
| B02-03 | Đếm từ tố của một câu lệnh (GATE 2000) | ch02 tl1 (câu con 1) | một phần | trong slide | q21 |
| B02-04 | Quy tắc tự chèn `;`: cài ở từ vựng hay cú pháp (Toronto 2015 #3) | — | không | mở rộng | q23 |
| B02-05 | Ngôn ngữ không dành riêng từ khóa (UW 23sp #4) | — | không | mở rộng | q24 lấy ý, bỏ phần bảng LR |
| B02-06 | Chứng minh văn phạm nhập nhằng (UW 23sp #3, Princeton 2017 #4) | ch02 q18, ch03 | trực tiếp | trong slide | |
| B02-07 | Vẽ AST và ghi phép kiểm ngữ nghĩa ở từng nút (UW 23sp #5) | ch10 (kiểm kiểu, khai báo) | một phần | thuộc Bài 10 | Bài 2 chỉ lấy phần chèn ép kiểu (q28); web chưa có loại câu vẽ cây |
| B02-08 | Khai báo trước hàm, bảng ký hiệu (Toronto 2015 #5) | ch10 | gián tiếp | thuộc Bài 10 | Không đưa vào Bài 2 |
| B02-09 | Chứng minh kiểu bằng luật suy diễn (Princeton 2017 #3) | — | không | ngoài slide | Bỏ |
| B02-10 | Bảng LR, SLR, LALR (Princeton 2017 #2, UW 23sp #4) | — | không | ngoài slide | Bỏ, như R03 |

**Thống kê (10 dạng):** 1 trực tiếp, 4 một phần, 1 gián tiếp, 4 không. Sau ch02-nang-cao: B02-01, 02, 03 lên trực tiếp; B02-04, 05 lên trực tiếp ở mức mở rộng.

**Khoảng trống còn lại trong slide của Bài 2:** không còn dạng nào của các nguồn này.

**Giới hạn:** như các đợt trước. Toronto 2015 chỉ có lời giải, đề được suy ra từ đó. Princeton 2017 không có lời giải.
