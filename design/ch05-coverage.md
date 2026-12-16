# Đo độ phủ bài tập Bài 5 (so với blueprint 28 câu + 4 tự luận)

Ngày: 16/12/2026. Đối tượng đo: danh sách câu ở mục 5 của [ch05.md](ch05.md). Phương pháp theo [docs/06](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 3 (đo song song khi soạn blueprint). Việc tách ý từ 47 trang slide + bài thực hành `1_Scanner` và gán câu do AI thực hiện, **cần bạn soát lại** cùng blueprint.

## 1. Đơn vị kiến thức (29 ý, tách từ 47 trang slide & `1_Scanner`)
Ý **lõi** đánh dấu ●, ý **phụ** (ví dụ minh họa phụ / ứng dụng ngoài môn) đánh dấu ○. Chia theo 3 cụm nội dung A–C của Bài 5.

| # | Cụm | Ý | Tr. | Câu phủ |
|---|---|---|---|---|
| 1 ● | A | Nhiệm vụ chính của bộ phân tích từ vựng: phát hiện các từ tố (kết thúc bằng `eof`) | 2 | q01 |
| 2 ● | A | Các thành phần bị bỏ qua: khoảng trống, dấu tab, ký tự xuống dòng (CR, LF), chú thích | 2 | q02, q17 |
| 3 ● | A | Từ tố có thể mô tả bằng luật cú pháp, và 2 lý do không gộp vào bộ PTCP (phân biệt định danh/từ khóa; luật xử lý ký tự không cần thiết quá phức tạp) | 3–4 | q07 |
| 4 ● | A | Các nhóm từ tố của KPL: 20 từ khóa, định danh, số nguyên, hằng ký tự, toán tử số học/so sánh, dấu phân cách (kể cả `,`), phép gán `:=` | 5, 19 | q12, q17, tl2 |
| 5 ● | A | Khái niệm ôtômat hữu hạn, nguyên tắc thay đổi trạng thái (theo trạng thái hiện hành + tín hiệu điều khiển), vai trò mô hình cho scanner | 6 | q03, q08 |
| 6 ○ | A | Ví dụ minh họa cửa một chiều (`CLOSED`/`OPEN`, 4 tín hiệu `NEITHER`/`FRONT`/`REAR`/`BOTH`) | 7–8 | q09 |
| 7 ● | A | Hai cách biểu diễn ôtômat hữu hạn: phi hình thức (sơ đồ trạng thái — cho người viết code) vs hình thức (mô hình toán học — máy đọc được, sinh code tự động) | 9 | q08 |
| 8 ● | A | Biểu diễn phi hình thức (sơ đồ trạng thái: đỉnh, cung nhãn, mũi tên `Start`, vòng tròn kép) và điều kiện đơn định (nhiều nhất 1 cung ứng với mỗi `a ∈ Σ`) | 10 | q03, q08 |
| 9 ● | A | Ngôn ngữ từ tố là ngôn ngữ chính quy; các loại ÔH (ÔHĐ, ÔHK, `ε`-ÔHK); chọn **ÔHĐ** để code bộ phân tích từ vựng | 11 | q08 |
| 10 ● | A | Định nghĩa hình thức của ÔHĐ: bộ 5 `M = (Q, Σ, δ, q₀, F)` và bảng hàm chuyển `δ` | 12–13 | q03, q16, q28, tl1 |
| 11 ● | A | Ví dụ ÔHĐ đoán nhận xâu trên `{a, b}` chứa 3 ký hiệu `a` liên tiếp (ý nghĩa từng trạng thái, trạng thái hút `q₃`) | 13 | q10 |
| 12 ● | A | Đầu vào / đầu ra của scanner KPL dạng `dòng-cột:LOẠI_TOKEN` | 14 | q17, tl2 |
| 13 ● | A | 7 luật từ vựng của KPL: số nguyên không dấu ≤ `INT_MAX`, định danh ≤ 15 phân biệt hoa/thường, từ khóa không phân biệt hoa/thường, hằng ký tự 1 ký tự in được, không hằng xâu, `-` chỉ là phép trừ, so sánh khác `!=` | 15 | q11, q17, q18, q26, tl2 |
| 14 ● | A–B | ÔHĐ của scanner KPL (44 trạng thái): quay về 0 sau mỗi token, 4 lỗi từ vựng (màu đỏ), và quy tắc **trạng thái màu vàng** (lookahead 1 ký tự — không gọi thêm `readChar()`) | 16 | q13, q17, q25, q26, tl2 |
| 15 ● | B | 3 bước cài đặt scanner; phân loại ký tự bằng `CharCode` (19 loại) và mảng tra bảng `charCodes[256]` | 17–18 | q18, q19 |
| 16 ● | B | Cấu trúc dữ liệu cho từ tố: 44 hằng `TokenType` (`TK_`, `KW_`, `SB_`) và cấu trúc `Token` (`string`, `lineNo`, `colNo`, `tokenType`, `value`) | 19; `1_Scanner` | q12, q19 |
| 17 ● | B | Vòng lặp thực thi trên ÔHĐ (`state = 0`, `getToken()`) và phân nhánh `getToken()` cho toán tử 1–2 ký tự (`+`, `<=`/`<`, `:=`/`:`, `!=`, `(`/`(.`/`(*`) | 20–23; `1_Scanner` | q13, q21, q26, tl2 |
| 18 ● | B | Xử lý bỏ khoảng trắng (`skipBlank`) và bỏ chú thích (`skipComment`: kiểm `EOF`, đóng `*)`, xử lý `(**)`/`(*a*b*)`, phân tích lỗi tr.24) | 23–24; `1_Scanner` | q20, q25, tl3 |
| 19 ● | B | Xử lý định danh / từ khóa (`readIdentKeyword`, `checkKeyword`, đọc trọn dãy rồi mới tra bảng từ khóa, tìm kiếm nhị phân vs tuyến tính, đối chiếu `install_ident()` với Bài 10) | 25–26; `1_Scanner` | q11, q19 |
| 20 ● | B | Đọc hằng ký tự (`readConstChar`: 1 ký tự in được, quy ước `''''` của `1_Scanner`, lỗi `EOF`/`\n`/thiếu nháy đóng) | 15–16; `1_Scanner` | q18, q26, tl3 |
| 21 ● | C | Bộ sinh phân tích từ vựng: công cụ (`Lex`, `Flex`, `ANTLR Lexer`, phân biệt `Yacc`/`Bison`), đầu vào (đặc tả từ vựng / regex) → đầu ra (chương trình C) | 27–29 | q06, q15 |
| 22 ● | C | Chuỗi biến đổi bên trong bộ sinh PTTV: `Biểu thức chính quy → ε-ÔHK → ÔHK → ÔHĐ → (Tối thiểu hóa) → ÔHĐ tối thiểu` | 30 | q05 |
| 23 ○ | C | Ví dụ thực tế ứng dụng biểu thức chính quy (địa chỉ email tr.31, chuẩn hóa số điện thoại bằng JavaScript tr.32) | 31–32 | — *(ý phụ minh họa ngoài môn; nhắc và đính chính lỗi tiêu đề tr.31 ở thẻ K6)* |
| 24 ● | C | Định nghĩa hình thức của biểu thức chính quy trên `Σ` (`∅`, `ε`, `a`, `r+s`, `rs`, `r*`) và tính tương đương với ôtômat hữu hạn | 33 | q04, q22, q28 |
| 25 ● | C | Viết biểu thức chính quy và khái niệm **định nghĩa chính quy** (đặt tên tập chữ cái, chữ số cho KPL) | 34 | q14, q22, q28, tl1 |
| 26 ● | C | Quy trình & 3 bước làm việc của FLEX (`*.l → flex → lex.yy.c` chứa `yylex()` → C compiler → `scanner.exe` → chạy trên CT nguồn ra `tokens`) | 35–37 | q15 |
| 27 ● | C | Cấu trúc tệp đặc tả LEX/FLEX (`*.l`): 3 phần ngăn cách bởi dòng `%%` (khai báo `%{...%}` + định nghĩa chính quy; luật dịch `p_i {hành động}`; thủ tục bổ trợ) | 38–39 | q06, tl4 |
| 28 ● | C | Nguyên tắc khớp của FLEX: khớp dài nhất (longest match) trước, bằng độ dài mới ưu tiên luật đứng trên (vị trí từ khóa vs `{IDENT}`) | 43, 46 | q23, q27, tl4 |
| 29 ● | C | Phân tích đặc tả `scanner.l` cho KPL: 6 định nghĩa chính quy (đặc biệt `CHAR`, `COMMENT`), hàm `yyloc`, `main`, và các lỗi trong bản mẫu tr.41–47 | 40–47 | q24, q27, tl4 |

## 2. Kết quả đo

### 2.1 Các chỉ số tổng hợp
| Chỉ số | Kết quả | Nhận xét |
|---|---|---|
| Phủ mục tiêu (7 MT) | **7/7 = 100%** | Mọi mục tiêu có ≥ 3 câu chính; MT3 (6 câu) và MT6 (5 câu) vững lý thuyết–tính toán, MT4–MT5 gắn chặt `1_Scanner` |
| Phủ đơn vị kiến thức **lõi** | **27/27 = 100%** | Không bỏ sót ý lõi nào trên toàn bộ 47 trang slide và `1_Scanner` |
| Phủ toàn bộ ý | **28/29 = 97%** | Duy nhất ý phụ 23 (ảnh minh họa email/JS tr.31–32) chỉ đưa vào thẻ K6, có lý do rõ |
| Phủ hiểu sai (31 lỗi trong ngân hàng nhiễu) | **31/31 = 100%** | Bảng 2.3 |
| Lý thuyết / tính toán & code | **12 / 16** (43% / 57%) | + 4 bài tự luận đều thuộc quy trình tính toán / mô phỏng / viết & sửa code |
| Câu tính toán mức Hiểu (một bước) | **4** (q09, q10, q12, q14) | Mọi mạch kỹ năng đều có câu đệm 1 bước trên ví dụ slide trước khi sang mức 3 |
| Câu `cloze` từ bài thực hành `1_Scanner` | **3** (q19, q20, q21) | Phủ 3 hàm trọng yếu nhất (`readIdentKeyword`, `skipComment`, `getToken`), kèm `q25`, `q26`, `tl3` gỡ lỗi |
| Câu Phân tích / Đánh giá / Sáng tạo | q26, q27 / q25 / q28, tl4 | Đủ cả 3 bậc nhận thức cao nhất |

### 2.2 Độ phủ lớp tình huống (kiểu đầu vào) của từng kỹ năng / thuật toán
| Kỹ năng | Các lớp tình huống cần phủ | Câu phủ |
|---|---|---|
| Ôtômat hữu hạn đơn định (ÔHĐ) | Lần vết trên máy trạng thái điều khiển (cửa một chiều) · trạng thái đứt chuỗi về `q₀` vs trạng thái hút `q₃` · hậu tố trùng lắp (`δ(q₁, 0) = q₁` cho kết thúc `01` / `ab`) · hàm chuyển toàn phần cần trạng thái bẫy (`q₂` cho cấm `00`) | q09 · q10 · q16, tl1 · q28 |
| Luật từ vựng & lần vết KPL | Từ khóa lẫn hoa/thường (`Program`, `IF`) · định danh biên độ dài 15 vs 16 · ký tự lạ (`_`, `!` lẻ) · hằng ký tự hợp lệ (`'A'`, `''''`) vs lỗi (`''`, `'ab'`, `'''`) · dấu `-` tách khỏi số (`-5`) · toán tử 2 ký tự (`:=`, `<=`, `!=`, `(.`, `.)`) · chú thích 1 dòng & nhiều dòng tính cột | q12, q17, tl2 · q18 · q18, q21 · q18, q26 · q17, tl2 · q12, q17, q21 · q17, tl2 |
| Cơ chế lookahead & code C `1_Scanner` | Trạng thái màu vàng (không gọi `readChar`) vs không màu vàng (phải gọi `readChar`) · gọi thừa `readChar` (nuốt ký tự) vs gọi thiếu (đọc lặp) · `skipComment`: gặp `EOF`, gặp `*` giữa chú thích (`* `), gặp nhiều `*` trước `)` (`(**)`, `(***)`) · `readIdentKeyword`: chặn tràn bộ đệm `MAX_IDENT_LEN`, báo `ERR_IDENTTOOLONG`, tra `checkKeyword` | q13, q21 · q26 · q20, q25, tl3 · q19 |
| Biểu thức chính quy & FLEX | Định nghĩa cơ sở (`∅` vs `ε`) · chính xác `k` lần xuất hiện (`b*ab*ab*`) vs ≥ `k` lần · cấm xâu con (`(1+01)*(ε+0)`) · regex chú thích nhiều `*` không ăn gộp 2 chú thích · longest match thắng thứ tự dòng (`format` vs `"for"`) · cùng độ dài thì dòng trên thắng (`BEGIN` vs `{IDENT}`) · lỗi hoa/thường & chú thích không đóng trong `scanner.l` | q04 · q22 · q28 · q24 · q23 · q23, q27 · q27, tl4 |

### 2.3 Độ phủ hiểu sai (31 lỗi, gom theo chủ đề mục 7 của blueprint)
| Lỗi hiểu sai | Câu bắt | Lỗi hiểu sai | Câu bắt |
|---|---|---|---|
| Tưởng scanner kiểm tra kiểu hoặc dựng cây cú pháp | q01 | Quên kiểm `currentChar != EOF` trong `skipComment` | q20, q25 |
| Tưởng `;`, `BEGIN`, `:=` bị loại bỏ như khoảng trắng | q02 | Nhầm dấu đóng chú thích `*(` hoặc báo lỗi tại `* ` | q25 |
| Tưởng CFG không mô tả được từ tố nên tách scanner | q07 | Thêm `else readChar()` trong `skipComment` làm hỏng `(**)` | q25, tl3 |
| Tưởng KPL cho phép `_` trong định danh (`count_1`) | q18 | Quên `readChar()` trong vòng lặp `readIdentKeyword` | q19 |
| Nhầm biên `>= 15` với `> 15` (tưởng 15 ký tự đã lỗi) | q18, q19 | Dùng `keywordEq` thay cho `checkKeyword` | q19 |
| Tưởng `-5` là một token số nguyên âm duy nhất | q17, tl2 | Dùng tìm kiếm nhị phân trên bảng từ khóa chưa sắp xếp | q11 |
| Nhầm quy tắc hoa/thường giữa từ khóa và định danh KPL | q11, q18, q27 | Nhầm `∅` biểu diễn tập `{ε}` | q04 |
| Tưởng KPL có hằng xâu `'ab'` hoặc toán tử `!` đứng lẻ | q18, q21 | Đảo thứ tự `ε`-ÔHK/ÔHK hoặc tối thiểu hóa trước ÔHĐ | q05 |
| Đổi `Q` và `Σ` hoặc cho phép `ε`/nhiều cung cùng nhãn trong ÔHĐ | q03, q08 | Viết `(a+b)*a(a+b)*a(a+b)*` hoặc `b*aab*` cho "đúng 2 `a`" | q22 |
| Quên hậu tố trùng lắp `δ(q₁, 0) = q₁` khi nhận kết thúc `01` | q16, tl1 | Viết `(1+01)*` bỏ sót xâu kết thúc bằng `0` | q28 |
| Quên trạng thái bẫy khi đếm trạng thái tối thiểu ÔHĐ toàn phần | q28 | Tưởng regex `COMMENT` ăn gộp 2 chú thích liên tiếp | q24 |
| Tưởng trạng thái hút `q₃` (tr.13) quay lại `q₀` khi gặp `b` | q10 | Tưởng FLEX sinh thẳng `.exe` bỏ qua `lex.yy.c` | q15 |
| Gọi thừa `readChar()` tại trạng thái màu vàng (nuốt ký tự) | q13, q26 | Nhầm `Lex/Flex` với `Yacc/Bison` | q06 |
| Quên gọi `readChar()` tại trạng thái không màu vàng (đọc lặp) | q13, q21, q26 | Hiểu sai tr.43 tưởng luật đứng trên luôn thắng độ dài | q23 |
| Quên `continue` sau `skipComment()` trong `getToken()` | q21 | Đặt `{IDENT}` trước từ khóa; dùng `"PROGRAM"` cho `Program` | q27, tl4 |
| Tưởng `{COMMENT}` trong FLEX tự báo `ERR_ENDOFCOMMENT` (và hiểu nhầm `[:print:]` tr.42) | q27, tl4 | | |

### 2.4 Bảng Anderson–Krathwohl (28 câu trắc nghiệm)
| Loại tri thức | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo | Tổng |
|---|---|---|---|---|---|---|---|
| F Sự kiện | q01, q02, q03, q04, q06 | | | | | | 5 |
| C Khái niệm | q05 | q07, q08, q11, q13, q15 | q18 | | | | 7 |
| P Quy trình (tính toán & code) | | q09, q10, q12, q14 | q16, q17, q19–q24 | q26, q27 | q25 | q28 | 16 |
| Tổng | 6 | 9 | 9 | 2 | 1 | 1 | 28 |

Bốn bài tự luận đều thuộc P (`tl1`, `tl2`: Vận dụng; `tl3`: Phân tích + Đánh giá; `tl4`: Sáng tạo).

## 3. Trả lời ba câu hỏi kiểm định
1. **Đã phủ toàn bộ kiến thức của 47 trang slide và bài thực hành `1_Scanner` chưa?** Đã phủ **27/27 ý lõi (100%)** và **28/29 toàn bộ ý (97%)**, liên kết trọn vẹn cả 3 cụm (vai trò & ÔHĐ, cài đặt code C Scanner KPL, biểu thức chính quy & FLEX). Ý phụ duy nhất không tạo câu riêng là ảnh minh họa regex email/JavaScript (tr.31–32), nhưng vẫn được giải thích và đính chính lỗi tiêu đề trong thẻ K6.
2. **Đủ lý thuyết và tính toán/code chưa?** 12 câu lý thuyết (43%) và 16 câu quy trình (57%) + 4 bài tự luận — cân đối cho bài thuộc Nhóm 2 có bài thực hành, không nhồi câu nhớ máy móc mà tập trung vào dựng/lần vết ÔHĐ, mô phỏng scanner KPL, đục lỗ/gỡ lỗi code C và viết/gỡ lỗi regex–FLEX.
3. **Có đi từ dễ đến khó chưa?** Có: cả 4 mạch kỹ năng ở bảng 4.3 của blueprint (ÔHĐ, tách token KPL, code C Scanner, Regex & FLEX) đều có câu đệm 1 bước ở mức 2 (trên ví dụ slide) trước khi sang ví dụ mới / đục lỗ code ở mức 3 và câu gỡ lỗi / thiết kế ở mức 4 + tự luận.

## 4. Giới hạn
- Con số % phụ thuộc cách tách 29 ý ở mục 1; mời bạn soát lại danh sách ý cùng blueprint.
- Phân bổ trọng số (dành tỉ trọng lớn cho ÔHĐ, cơ chế trạng thái màu vàng, code `1_Scanner` và nguyên tắc khớp FLEX) là **suy luận** từ cấu trúc 47 trang slide và bài thực hành 1, không phải trọng số đề thi chính thức của môn học.
