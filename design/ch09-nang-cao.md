# Blueprint bổ sung Bài 9 – Câu khó về bộ phân tích đệ quy trên xuống

Trạng thái: **ĐÃ DUYỆT** (22/12/2026, bản 1). Bạn duyệt cả ba đề xuất ở mục 8: tải nguồn, giữ q38 và q39, q31 chấm từng phần. Đã viết vào `web/data/ch09.js`.
Bổ sung cho [ch09.md](ch09.md) (đã duyệt: q01–q30, tl1–tl4), theo cách đã làm cho Bài 3, 7, 8.

Câu hỏi, văn phạm và code do Claude soạn theo dạng đề của nguồn; chỗ nào vượt slide đều ghi "mở rộng ngoài slide". Đây không phải thông tin chính thức của môn học.

---

## 0. Nguồn và mức độ tin cậy
Tìm ngày 22/12/2026. Đã tải 5 nguồn mới vào [refs/ch09-nang-cao/](../refs/ch09-nang-cao/README.md) sau khi được duyệt. Đối chiếu với toàn môn: dòng R67–R76 của [nguon-ngoai-coverage.md](nguon-ngoai-coverage.md) (đợt 4).

| Nguồn | Đọc được | Dạng lấy | Dùng cho |
|---|---|---|---|
| [Cambridge 1997, Paper 3 Q4](https://www.cl.cam.ac.uk/teaching/exams/pastpapers/y1997p3q4.pdf) | toàn văn đề, không có lời giải | Lệnh hậu tố `C repeatwhile E` tranh với `if`, gắn gần nhất hoặc xa nhất; `-` kết hợp trái, `**` kết hợp phải | q38, tl6 |
| [Cambridge 2003, Paper 4 Q1](https://www.cl.cam.ac.uk/teaching/exams/pastpapers/y2003p4q1.pdf) | toàn văn đề, không có lời giải | Viết parser cho văn phạm có `else` treo và đệ quy trái | không (đã có q23, q28, q30) |
| [Berkeley CS164, midterm 1 1997](https://hkn.eecs.berkeley.edu/examfiles/cs164_fa97_mt1.pdf), bài 4 | yêu cầu đọc được, **văn phạm mất hình** | Parser trả về giá trị, chỉ dùng biến cục bộ | q38(2) |
| Toronto CSC488, final 2010, bài 8b (`refs/ch08-nang-cao/`) | toàn văn đề, không có lời giải | Biểu thức `switch`: nhãn và nhánh cùng ngăn bằng dấu phẩy | tl5 |
| UPC, *Parsing Problems*, bài 9 (`refs/ch08-nang-cao/`) | toàn văn, có lời giải | Parser cho EBNF, bỏ bớt phép kiểm thừa | q31, q34, q37 |
| Wirth, *Compiler Construction* 2005, tr.34–35 (`refs/ch08-nang-cao/`) | toàn văn | Phục hồi lỗi: thiếu ký hiệu và sai ký hiệu, điểm đồng bộ | q39 |
| [Rhodes, practical 10 có lời giải](https://www.cs.ru.ac.za/compilerbook/Courseware/courses/02/prac10s.htm) | toàn văn (đã tải) | Lặp không có dấu phân cách; điều kiện lặp theo FIRST | q31, q33 |
| [Rochester CSC254, bài 2](https://www.cs.rochester.edu/courses/254/fall2022/assignments/syntax_error_recovery.shtml) | toàn văn (đã tải) | `match` coi như chèn ký hiệu; bỏ qua token tới ký hiệu đồng bộ | q39 |

**Không đọc được:** UW CSE401 midterm 2015 (đòi đăng nhập), Arizona CS453 2010 và 2011 (403), IIT Kharagpur (hết thời gian chờ). **Đọc được nhưng không có bài đệ quy xuống:** Toronto CSC488 midterm 2012. Không tìm thấy đề tiếng Việt nào có lời giải công khai.

**Do Claude soạn, không theo nguồn nào:** q32 (đếm khung lời gọi), q35 (dấu phẩy cuối danh sách), q36 (tiền tố chung nằm sau một ký hiệu không kết thúc). Đây là tình huống thường gặp khi viết parser. Vì hầu hết nguồn không có lời giải, mọi đáp án đều lấy từ script (mục 6).

## 1. Vì sao quiz hiện tại còn dễ
Đã đọc nội dung câu thật trong `web/data/ch09.js` và [ch08-nang-cao.md](ch08-nang-cao.md) (giáp ranh).

| Dạng | Bài 9 hiện có | Còn thiếu |
|---|---|---|
| Đọc ngược từ code ra ngôn ngữ | q17, q18, q20: từ văn phạm hoặc sơ đồ sang code | Cho code, tìm EBNF tương ứng |
| Ảnh hưởng của một sửa đổi | q29, tl4: tìm chỗ sai | Phân loại: sửa xong vẫn đúng, nhận thừa hay từ chối nhầm. Bộ câu cũ chưa có sửa đổi nào **vô hại** |
| Điều kiện vòng lặp | q20, q23: lặp qua dấu phân cách (`.`, `OR`) | Lặp không có dấu phân cách; "thuộc FIRST" so với "khác ký hiệu theo sau" |
| Dấu phân cách cuối danh sách | tl4 cấm dấu `,` cuối | Cho phép dấu `,` cuối mà vẫn chỉ nhìn trước một token |
| Tiền tố chung | q13, q16, q19: các vế phải cùng bắt đầu bằng `TK_IDENT` lộ rõ | Tiền tố chung nằm **bên trong** một ký hiệu không kết thúc khác |
| Ngăn xếp lời gọi | q21: thứ tự gọi; q14(b): chỉ nói `while` ít khung hơn | Tính số khung; phân biệt chuỗi dài với lồng sâu |
| Hai cách gắn của cấu trúc hậu tố | q28: `ELSE` gắn gần nhất | Sửa parser để đổi cách gắn; cách gắn không đổi tập xâu nhận được |
| Giá trị tính trong parser | không có (Bài 9 chỉ đoán nhận) | Đệ quy phải cho kết quả sai với toán tử kết hợp trái |
| Đi tiếp sau lỗi | mọi câu dừng ở lỗi đầu tiên | Chèn, bỏ token, đồng bộ; lỗi kéo theo |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Trang |
|---|---|---|---|
| MT3b | Từ code của một thủ tục, xác định đúng cấu trúc cú pháp mà nó nhận | Phân tích | 6, 17 |
| MT5b | Cài đặt bằng một token xem trước khi tiền tố chung nằm sau một ký hiệu không kết thúc hoặc sau dấu phân cách | Vận dụng | 6, 14 |
| MT6b | Chọn điều kiện lặp đúng khi không có dấu phân cách; so sánh hai kiểu điều kiện; tính độ sâu ngăn xếp của bản BNF và bản `while` | Vận dụng / Phân tích | 3, 6, 9, 15–17 |
| MT7b | Đánh giá một sửa đổi có làm thay đổi ngôn ngữ không, theo hướng nào | Đánh giá | 7–16 |
| MT8 | Tính giá trị trong thủ tục đúng tính kết hợp của toán tử (**mở rộng ngoài slide**) | Phân tích | 15–17 |
| MT9 | Dự đoán các lỗi được báo khi bộ phân tích đi tiếp sau lỗi (**mở rộng ngoài slide**) | Phân tích | 9 |

## 3. Phân bố
9 câu trắc nghiệm (q31–q39) và 2 tự luận (tl5, tl6).

| Mức | Số câu mới | Câu | Bài 9 sau bổ sung |
|---|---|---|---|
| 1 Nhớ | 0 | | 5 |
| 2 Hiểu | 0 | | 9 |
| 3 Vận dụng | 6 | q31–q36 | 17 |
| 4 Vận dụng cao | 3 | q37, q38, q39 | 8 |
| Tự luận | 2 | tl5, tl6 | 6 |

Tổng sau bổ sung: 39 câu trắc nghiệm và 6 tự luận.

| Loại câu | Câu |
|---|---|
| single | q34, q35, q36 |
| multi | q31 |
| cloze | q33 |
| table (`mode: text`) | q32, q37, q39 |
| scenario | q38 |

Mỗi câu một văn phạm riêng, không văn phạm nào có trong `web/data/ch09.js`.

## 4. Danh sách câu
Quy ước chung, ghi trong đề khi cần: `lookAhead` luôn giữ một token xem trước; `eat` và `error` như tr.9, báo lỗi xong thì **dừng** chương trình (như `2_Parser`), trừ khi đề nói khác. Hết tệp thì `lookAhead` là `TK_EOF`. Để gọn, dưới đây viết `la` thay cho `lookAhead->tokenType`; nội dung trên web viết đầy đủ.

### Mức 3 – Vận dụng

**q31** · MT6b · multi, `partial` · tr.6, 9, 17 · theo dạng Rhodes, UPC 9
Khối lệnh `Blk → { Cmd … Cmd }` (0 hay nhiều `Cmd`), `Cmd → go num ; | stop ;`. `compileCmd` dùng `switch` với `case KW_GO`, `case KW_STOP`, `default: error(ERR_CMD)`. Hai bạn viết vòng lặp giữa `eat(SB_LBRACE);` và `eat(SB_RBRACE);`:
- Bản A: `while (la == KW_GO || la == KW_STOP) compileCmd();`
- Bản B: `while (la != SB_RBRACE) compileCmd();`

| | Phát biểu | Đúng? | Vì sao |
|---|---|---|---|
| a | A và B chấp nhận cùng một tập xâu | ✓ | Token lạ làm A dừng lặp rồi `eat(SB_RBRACE)` báo lỗi; B vào `compileCmd` rồi báo lỗi. Không bản nào nhận xâu sai |
| b | Với `{ go 5 ; 7 }`, A báo thiếu `}` còn B báo `ERR_CMD`, cùng tại `7` | ✓ | A thoát vòng lặp ở `7`; B gọi `compileCmd` với `7` |
| c | Với `{ stop ;` (thiếu `}` ở cuối tệp), B lặp vô hạn | ✗ | B gọi `compileCmd` tại `TK_EOF`, rơi vào `default`, báo lỗi và dừng |
| d | A sai vì không kiểm `}` thuộc `FOLLOW` trước khi thoát vòng lặp | ✗ | `eat(SB_RBRACE)` ngay sau vòng lặp chính là phép kiểm đó |
| e | Nếu `error` và `eat` chỉ in thông báo rồi chạy tiếp, không đọc thêm token, thì với `{ 7 }` bản B lặp vô hạn còn A thì không | ✓ | `compileCmd` không tiêu thụ `7` nên điều kiện của B luôn đúng |

**q32** · MT6b · table · tr.3, 9, 15–17 · do Claude soạn
`Dir → Name Sub`, `Sub → / Name Sub | ε`, `Name → id | < Dir >`. Bản BNF có `compileDir`, `compileSub`, `compileName`; bản `while` bỏ `compileSub`, dùng `compileName(); while (la == SB_SLASH) { eat(SB_SLASH); compileName(); }` trong `compileDir`. Hỏi **số khung `compileXxx` lớn nhất cùng nằm trên ngăn xếp** khi gọi `compileDir()`. Đề ghi: tính cả `compileDir` đầu tiên, không tính `main`, `eat`, `scan`, `error`; mỗi lời gọi một khung (không tối ưu lời gọi đuôi).

| Đầu vào | BNF | `while` |
|---|---|---|
| `a / b / c / d` | 5 | 2 |
| `< < a > >` | 6 | 6 |
| `a / < b / c > / d` | 6 | 4 |

Bẫy: quên lời gọi `compileSub` cuối cùng đi nhánh `ε` (ghi 4 ở ô đầu); tưởng bản `while` luôn chỉ cần 2 khung. Ý rút ra: `while` bỏ được phần sâu do **chuỗi dài**, không bỏ được phần sâu do **lồng nhau**.

**q33** · MT6b · cloze · tr.6, 11, 17 · theo dạng Rhodes
Công thức hóa học như `Ca(OH)2`: `Formula = Group { Group }`, `Group = Unit [ num ]`, `Unit = sym | ( Formula )`. Giữa hai `Group` không có dấu phân cách.
```c
void compileFormula(void) {
  do {
    compileGroup();
  } while ({{b1}});
}
void compileGroup(void) {
  compileUnit();
  if (lookAhead->tokenType == {{b2}}) eat(TK_NUM);
}
void compileUnit(void) {
  switch (lookAhead->tokenType) {
  case TK_SYM: eat(TK_SYM); break;
  case SB_LPAR: eat(SB_LPAR); {{b3}}; eat(SB_RPAR); break;
  default: {{b4}};
  }
}
```
| Lỗ | `choices` (đáp án đầu tiên) | Nhiễu sai vì |
|---|---|---|
| b1 | `la == TK_SYM \|\| la == SB_LPAR` · `la == TK_SYM` · `la != TK_EOF` · `la == TK_NUM` | Từ chối `Ca(OH)`; từ chối `(OH)` vì gặp `)` vẫn lặp; từ chối `NaCl` |
| b2 | `TK_NUM` · `SB_LPAR` · `TK_SYM` | Từ chối `H2`; từ chối `NaCl` |
| b3 | `compileFormula()` · `compileGroup()` · `compileUnit()` | Hai nhiễu đều từ chối `(OH)` |
| b4 | `error(ERR_UNIT)` · `break` · `compileGroup()` | `break` nhận cả công thức rỗng và `()`; `compileGroup()` đệ quy vô hạn khi đầu vào là `2` |

**q34** · MT3b · single · tr.6, 17 · theo dạng UPC 9, làm ngược
Cho code, chọn EBNF mô tả đúng tập xâu được nhận. Token: `<` `>` `/` `</` `=` `id` `str`; đề kèm bảng tên hằng (`SB_LTSLASH` là token `</`).
```c
void compileTag(void) {
  eat(SB_LT); eat(TK_ID);
  while (lookAhead->tokenType == TK_ID) {
    eat(TK_ID);
    if (lookAhead->tokenType == SB_EQ) { eat(SB_EQ); eat(TK_STR); }
  }
  if (lookAhead->tokenType == SB_SLASH) eat(SB_SLASH);
  else {
    eat(SB_GT);
    while (lookAhead->tokenType == SB_LT) compileTag();
    eat(SB_LTSLASH); eat(TK_ID);
  }
  eat(SB_GT);
}
```
| | EBNF của `Tag` | Phân biệt bằng |
|---|---|---|
| a | `< id { id = str } ( / \| > { Tag } </ id ) >` | Không sinh `< a b / >`, code nhận |
| b | `< id { id [ = str ] } [ / ] > { Tag } </ id >` | Không sinh `< a / >`; lại sinh `< a / > </ a >`, code từ chối |
| **c ✓** | `< id { id [ = str ] } ( / \| > { Tag } </ id ) >` | |
| d | `< id { id [ = str ] } ( / \| > [ Tag ] </ id ) >` | Không sinh thẻ có hai thẻ con, code nhận |

**q35** · MT5b · single · tr.6, 14, 17 · do Claude soạn
`Enum = enum id { Ent { , Ent } [ , ] }`, `Ent = id [ = num ]`: danh sách ít nhất một phần tử, cho phép **một** dấu `,` thừa ở cuối (như `enum` của C). Dấu `{ }` in đậm trong đề là token. Chọn đoạn code đặt giữa `eat(SB_LBRACE);` và `eat(SB_RBRACE);`.

| | Code | Sai ở |
|---|---|---|
| a | `compileEnt(); while (la == SB_COMMA) { eat(SB_COMMA); compileEnt(); } if (la == SB_COMMA) eat(SB_COMMA);` | Từ chối `{ r , }`: vòng lặp đã ăn dấu `,` cuối rồi đòi `Ent`; câu `if` không bao giờ đúng |
| **b ✓** | `compileEnt(); while (la == SB_COMMA) { eat(SB_COMMA); if (la == SB_RBRACE) break; compileEnt(); }` | |
| c | `compileEnt(); while (la == SB_COMMA) { eat(SB_COMMA); if (la == TK_ID) compileEnt(); }` | Nhận `{ r , , }` |
| d | `do { compileEnt(); if (la == SB_COMMA) eat(SB_COMMA); } while (la == TK_ID);` | Nhận `{ r g }` thiếu dấu `,` |

**q36** · MT5b · single · tr.6, 14 · do Claude soạn
Đối số có thể có tên: `Arg → id : Ex | Ex`, `Ex → Op { + Op }`, `Op → id | num`. Đã có `compileEx()` (gọi `compileOp(); compileExRest();`), `compileExRest()` (vòng lặp `+ Op`), `compileOp()`. Chọn thân đúng của `compileArg()`.

| | Code | Sai ở |
|---|---|---|
| a | `compileEx(); if (la == SB_COLON) { eat(SB_COLON); compileEx(); }` | Nhận `5 : x`, `a + b : c`. Chỉ dùng được nếu sau đó kiểm thêm vế trái có phải đúng một `id` |
| b | `if (la == TK_ID) { eat(TK_ID); eat(SB_COLON); compileEx(); } else compileEx();` | Từ chối đối số `x` |
| **c ✓** | `if (la == TK_ID) { eat(TK_ID); if (la == SB_COLON) { eat(SB_COLON); compileEx(); } else compileExRest(); } else compileEx();` | |
| d | như c nhưng nhánh `else` trong gọi `compileEx()` | `id` đã bị đọc mà vẫn đòi thêm một `Op`: từ chối `x`, nhận `x y` |

### Mức 4 – Vận dụng cao

**q37** · MT7b · table · tr.7–16 · theo dạng UPC 9 (bỏ phép kiểm thừa)
`Fn → fn ( Ps ) Body`, `Ps → P Ps2 | ε`, `Ps2 → , P Ps2 | ε`, `P → id Def`, `Def → = num | ε`, `Body → num | id`. Đề cho bộ hàm chuẩn: mọi `switch` liệt kê đủ `FIRST`, `FOLLOW` và có `default: error(ERR_FN)`. Mỗi dòng là **một** sửa đổi độc lập trên bản chuẩn. Điền mã: `BANG` (vẫn nhận đúng ngôn ngữ), `THUA` (nhận thêm xâu sai), `THIEU` (từ chối xâu đúng), `CA` (vừa thừa vừa thiếu). Đề ghi: chỉ xét nhận hay từ chối, không xét nội dung thông báo lỗi.

| # | Sửa đổi | Mã | Xâu chứng tỏ |
|---|---|---|---|
| 1 | `compilePs2`: bỏ `case SB_RPAR`, đổi `default` thành `break;` | `BANG` | `eat(SB_RPAR)` trong `compileFn` vẫn chặn mọi token lạ |
| 2 | `compileDef`: bỏ nhãn `case SB_COMMA` (còn `case SB_RPAR`) | `THIEU` | Từ chối `fn ( a , b ) c` |
| 3 | `compilePs2`: nhánh `,` viết `eat(SB_COMMA); compilePs(); break;` | `THUA` | Nhận `fn ( a , ) b` |
| 4 | `compilePs2`: thay nhánh `,` bằng `case TK_ID: compileP(); compilePs2(); break;` | `CA` | Từ chối `fn ( a , b ) c`; nhận `fn ( a = 1 b ) c` (với `a b` thì `compileDef` chặn trước) |
| 5 | `compileBody`: thay `switch` bằng `if (la == TK_NUM) eat(TK_NUM); else eat(TK_ID);` | `BANG` | Chỉ khác thông báo lỗi |

**q38** · MT8 · scenario · tr.15–17 · theo dạng Cambridge 1997 và Berkeley 1997 · **mở rộng ngoài slide**
Máy tính bỏ túi: `div` (chia nguyên) kết hợp **trái**, `**` (lũy thừa) kết hợp **phải** và ưu tiên cao hơn. Các hàm trả về giá trị `int`. Đề cho `compileT` đúng: `int b = compileF(); if (la == SB_POW) { eat(SB_POW); return ipow(b, compileT()); } return b;`.
1. Một bạn viết `compileE` là `int v = compileT(); if (la == KW_DIV) { eat(KW_DIV); return v / compileE(); } return v;`. Với `64 div 8 div 4`, hàm trả về?
   ✓ (c) 32, vì tính `64 / (8 / 4)`. Nhiễu: (a) 2 (tưởng vẫn kết hợp trái); (b) 8 (tưởng `if` chỉ xử lý một phép); (d) 0 (tưởng tính `(8 / 4) / 64`).
2. Bạn khác theo BNF đã khử đệ quy trái: `compileE() { return compileE2(compileT()); }`, `compileE2(int left)` mở đầu bằng `if (la == KW_DIV) { eat(KW_DIV); … }` và kết thúc bằng `return left;`. Phần `…` nào cho đúng kết hợp trái?
   (a) `return left / compileE2(compileT());` (ra 32) · (b) `int r = compileE2(compileT()); return r / left;` (ra 0) · ✓ (c) `return compileE2(left / compileT());` (ra 2) · (d) `compileE2(left / compileT());` không có `return` (ra 64). Phương án chỉ ghi code, kết quả để ở `why`.
3. Với `compileE` đúng, đổi `compileT` sang vòng lặp `while (la == SB_POW) { eat(SB_POW); b = ipow(b, compileF()); }`. Với `512 div 2 ** 2 ** 3`?
   ✓ (d) vẫn nhận xâu nhưng trả về 8 thay vì 2 (`(2 ** 2) ** 3 = 64`). Nhiễu: (a) báo lỗi ở `**` thứ hai; (b) lặp vô hạn; (c) vẫn trả về 2 vì hai cách nhận cùng ngôn ngữ.

`explanation`: mọi phiên bản nhận **cùng** tập xâu; chỉ giá trị khác. Tham số `left` là cách "mang" vế trái đi theo đệ quy phải; Bài 10 gọi là thuộc tính kế thừa.

**q39** · MT9 · table · tr.9 · theo dạng Wirth tr.34–35 và Rochester · **mở rộng ngoài slide**
`Prog → begin Cmd { ; Cmd } end`, `Cmd → id := Val | print Val`, `Val → num | id`. Lỗi không làm dừng chương trình nữa. Đề cho code đầy đủ và quy ước:
- `default` của `compileCmd` và `compileVal`: `error(…); skipTo(SB_SEMI, KW_END);`, trong đó `skipTo` bỏ qua token cho tới khi `lookAhead` là một trong hai ký hiệu đó (đang là sẵn thì không bỏ gì).
- Kiểu A: `eat` không khớp thì in lỗi và **không** đọc tiếp (coi như đã chèn token thiếu).
- Kiểu B: `eat` không khớp thì in lỗi rồi gọi `scan()` (coi token sai là token gõ nhầm).

Điền tổng số lỗi được báo:

| Đầu vào | A | B | Diễn giải |
|---|---|---|---|
| `begin x 5 ; print y end` | 1 | 2 | Thiếu `:=`. B nuốt mất `5` nên `compileVal` báo thêm một lỗi |
| `begin x = 5 ; print y end` | 2 | 1 | Gõ nhầm `=`. A để `=` lại cho `compileVal` báo lần nữa |
| `begin x 5 ; ) ) y := 3 ; print end` | 3 | 4 | Lệnh đầu 1 / 2; `) ) y := 3` chỉ một lỗi vì bỏ qua tới `;`; `print end` một lỗi |

`explanation`: không kiểu nào luôn tốt hơn. Thêm nhận xét: nếu bỏ `KW_END` khỏi tập đồng bộ thì `begin print end` báo 2 lỗi, vì `skipTo` nuốt cả `end`. `2_Parser` không phục hồi lỗi mà dừng ngay.

### Tự luận

**tl5** · MT5b, MT7b · mức 4 · tr.6–17 · theo dạng Toronto 2010 bài 8b
```
Sel  = select Val { Arm { , Arm } }      (hai dấu ngoặc nhọn ngoài cùng là token)
Arm  = [ num { , num } ] => Val          (không có nhãn: nhánh mặc định)
Val  = num | id | Sel
```
Vd `select x { 1 , 2 => a , 3 => 5 , => b }`.
1. Dấu `,` vừa ngăn các nhãn vừa ngăn các nhánh. Viết BNF, tính `FIRST`/`FOLLOW` của các ký hiệu rỗng được và cho biết văn phạm có `LL(1)` không.
2. Viết `compileSel`, `compileArm`, `compileVal`, dùng vòng lặp cho danh sách.
3. Nêu lỗi đầu tiên (lời gọi nào, tại token nào) của: (i) `select x { 1 , => a }`; (ii) `select x { 1 => a 2 => b }`; (iii) `select x { }`.
4. Có người đề nghị cho nhánh mặc định bỏ luôn `=>`: `Arm = num { , num } => Val | Val`. Đệ quy xuống nhìn trước một token còn dùng được không? Nhìn trước nhiều token hơn có cứu được không?

| Ý | Điểm | Lời giải mẫu | Cũng chấp nhận | Sai hay gặp |
|---|---|---|---|---|
| 1 | 2,5 | `Sel → select Val { Arm Arms }`, `Arms → , Arm Arms \| ε`, `Arm → Labs => Val`, `Labs → num Nums \| ε`, `Nums → , num Nums \| ε`. `FOLLOW(Arms)` chỉ có `}`, `FOLLOW(Labs)` và `FOLLOW(Nums)` chỉ có `=>`: đều rời `FIRST`, văn phạm `LL(1)`. Dấu `,` gặp trong `Nums` luôn là nhãn, gặp sau `Val` luôn là nhánh mới | Lập luận bằng vị trí đang đứng trong sơ đồ; tên ký hiệu khác | Kết luận xung đột chỉ vì hai danh sách dùng cùng dấu `,`; ghi `, ∈ FOLLOW(Nums)` |
| 2 | 3 | Code dưới bảng. Mỗi hàm 1 điểm | Đệ quy BNF có `case FOLLOW`; `do … while` cho nhãn; gộp `eat(SB_ARROW)` vào hai nhánh | Đặt `eat(SB_ARROW)` bên trong `if (la == TK_NUM)`: mất nhánh mặc định |
| 3 | 1,5 | (i) `eat(TK_NUM)` trong `compileArm` tại `=>`; (ii) `eat(SB_RBRACE)` trong `compileSel` tại `2`; (iii) `eat(SB_ARROW)` trong `compileArm` tại `}`. Mỗi ý 0,5 | Lỗi khác nếu khớp đúng code sinh viên viết ở ý 2 (vd bản BNF kiểm `FOLLOW` báo `error` ở (ii), (iii)) | (iii) coi là hợp lệ; (i) báo thiếu `=>` |
| 4 | 3 | Không. Gặp `num` không biết là nhãn hay `Val` (1 đ). Văn phạm mới còn **nhập nhằng**: `select x { 1 , 2 => a }` là một nhánh nhãn 1, 2, hoặc nhánh mặc định `1` rồi nhánh `2 => a` (1 đ). Nhập nhằng thì không `LL(k)` với mọi `k` (1 đ) | Lập luận danh sách nhãn dài tùy ý nên không `k` nào đủ: được 1 đ của ý cuối, vẫn cần xâu hai cây để đủ điểm | "Dùng `LL(2)` là đủ" |

```c
void compileSel(void) {
  eat(KW_SELECT); compileVal(); eat(SB_LBRACE);
  compileArm();
  while (lookAhead->tokenType == SB_COMMA) { eat(SB_COMMA); compileArm(); }
  eat(SB_RBRACE);
}
void compileArm(void) {
  if (lookAhead->tokenType == TK_NUM) {
    eat(TK_NUM);
    while (lookAhead->tokenType == SB_COMMA) { eat(SB_COMMA); eat(TK_NUM); }
  }
  eat(SB_ARROW); compileVal();
}
void compileVal(void) {
  switch (lookAhead->tokenType) {
  case TK_NUM: eat(TK_NUM); break;
  case TK_ID: eat(TK_ID); break;
  case KW_SELECT: compileSel(); break;
  default: error(ERR_VAL);
  }
}
```

**tl6** · MT6b, MT7b · mức 4 · tr.6, 13, 17 · theo dạng Cambridge 1997
```
C → act | when id do C | C until id | { C }        (hai dấu ngoặc nhọn là token)
```
1. Chỉ ra xâu có hai cây và nêu hai cách hiểu.
2. Viết `compileC` sao cho `until` gắn với lệnh **ngắn nhất** đứng ngay trước nó.
3. Sửa lại để `until` gắn với lệnh **dài nhất** (cả lệnh `when … do …`).
4. Với `when a do when b do act until c`, ở mỗi bản, `until` được đọc trong lời gọi `compileC` thứ mấy tính từ ngoài vào?
5. Chỉ chạy thử xem xâu được nhận hay bị từ chối thì có phân biệt được hai bản không?

| Ý | Điểm | Lời giải mẫu | Cũng chấp nhận | Sai hay gặp |
|---|---|---|---|---|
| 1 | 1,5 | `when a do act until b`: `when a do (act until b)` hoặc `(when a do act) until b` | Hai suy dẫn trái; xâu dài hơn cùng dạng | `act until a until b` (chỉ có một cây) |
| 2 | 3 | Bản "gần" dưới bảng: 1 đ bỏ đệ quy trái bằng vòng lặp, 1 đ các nhánh, 1 đ gọi `compileC` sau `do` | BNF `C → act U \| when id do C \| { C } U`, `U → until id U \| ε` và hàm tương ứng | Giữ nhánh gọi `compileC` đầu tiên (đệ quy vô hạn); dùng `if` thay `while` |
| 3 | 3 | Tách `compileCore`; sau `do` gọi `compileCore`, vòng lặp `until` chỉ ở `compileC`; trong `{ }` vẫn gọi `compileC` | Tham số cờ `int allowUntil` có cùng tác dụng | Trong `{ }` cũng gọi `compileCore`: từ chối `{ act until a }` |
| 4 | 1,5 | Bản gần: lời gọi thứ 3 (gọi cho `act`). Bản xa: lời gọi thứ 1 | Trả lời theo nghĩa "trong cùng" và "ngoài cùng" | Bản gần: thứ 2 |
| 5 | 1 | Không: hai bản nhận cùng tập xâu, chỉ khác cây; phải in vết hoặc dựng cây mới thấy | | "Có, bản xa từ chối `until` sau `do`" |

```c
// Bản gần (ý 2)
void compileC(void) {
  switch (lookAhead->tokenType) {
  case KW_ACT: eat(KW_ACT); break;
  case KW_WHEN: eat(KW_WHEN); eat(TK_ID); eat(KW_DO); compileC(); break;
  case SB_LBRACE: eat(SB_LBRACE); compileC(); eat(SB_RBRACE); break;
  default: error(ERR_C);
  }
  while (lookAhead->tokenType == KW_UNTIL) { eat(KW_UNTIL); eat(TK_ID); }
}
// Bản xa (ý 3)
void compileC(void) {
  compileCore();
  while (lookAhead->tokenType == KW_UNTIL) { eat(KW_UNTIL); eat(TK_ID); }
}
void compileCore(void) {
  switch (lookAhead->tokenType) {
  case KW_ACT: eat(KW_ACT); break;
  case KW_WHEN: eat(KW_WHEN); eat(TK_ID); eat(KW_DO); compileCore(); break;
  case SB_LBRACE: eat(SB_LBRACE); compileC(); eat(SB_RBRACE); break;
  default: error(ERR_C);
  }
}
```

## 5. Ngân hàng nhiễu mới (chưa có trong [ch09.md](ch09.md) mục 7)
| Chủ đề | Hiểu sai | Câu bắt |
|---|---|---|
| Vòng lặp | Vòng `while` theo `FIRST` bắt buộc phải tự kiểm `FOLLOW`; `!= ký hiệu theo sau` luôn lặp vô hạn khi thiếu ký hiệu đó | q31 |
| Vòng lặp | Quên một phần tử của `FIRST` khi không có dấu phân cách; dùng `!= TK_EOF` làm điều kiện trong cấu trúc lồng nhau | q33 |
| Ngăn xếp | Bản `while` luôn chỉ tốn số khung cố định | q32 |
| Đọc code | `if … else` hiểu thành phần tùy chọn nối tiếp; `while` hiểu thành tùy chọn một lần | q34 |
| Danh sách | Đặt `if (,)` sau vòng `while (,)` để nhận dấu phẩy cuối | q35 |
| Tiền tố chung | Đã `eat(id)` rồi vẫn gọi lại thủ tục đòi `id` | q36 |
| Sửa code | Bỏ nhãn `FOLLOW` nào cũng làm sai ngôn ngữ (thật ra bỏ cả phép kiểm thì được, bỏ một nhãn mà giữ `default: error` thì sai) | q37 |
| Giá trị | Cùng ngôn ngữ thì cùng kết quả tính; đệ quy phải vẫn cho kết hợp trái | q38 |
| Phục hồi lỗi | Bỏ qua token sai luôn tốt hơn chèn token thiếu | q39 |
| Hai cách gắn | Chạy thử nhận / từ chối là đủ để kiểm parser của văn phạm nhập nhằng | tl6 |

## 6. Kiểm đáp án
Script: mục 6 của [web/tools/check-ch09.js](../web/tools/check-ch09.js), chạy `node web/tools/check-ch09.js`. Script chạy **đúng văn bản code C** của từng phương án (dịch cơ học sang JavaScript), rồi so tập xâu được nhận với ngôn ngữ của văn phạm. Chạy ngày 22/12/2026: **79/79 kiểm tra đúng**. 41 đoạn code (cả nhiễu) xuất ra C đều qua `gcc 14.2 -std=c99 -Wall -fsyntax-only`, không có cảnh báo. Script nháp đã gộp vào `check-ch09.js`, thêm phần đối chiếu code và đáp án với dữ liệu thật và kiểm phương án nhiễu của tl6.

Khi viết nội dung, toán tử lũy thừa ở q38 đổi từ `**` sang `^` để không lẫn với dấu in đậm; đáp án không đổi. Ở q33 thêm `#define LA lookAhead->tokenType` để ô chọn không bị cắt chữ.

| Câu | Đã kiểm |
|---|---|
| q31 | A, B và văn phạm cùng ngôn ngữ (xâu ≤ 11); vị trí, loại lỗi của (b); (c) dừng; (e) B lặp vô hạn, A dừng |
| q32 | 6 ô, đếm bằng ngăn xếp mô phỏng; hai bản đều nhận 3 đầu vào |
| q33 | Đáp án cùng ngôn ngữ (xâu ≤ 7); từng nhiễu trong 9 nhiễu sai, có xâu chứng tỏ |
| q34 | (c) cùng ngôn ngữ với code (xâu ≤ 13); (a), (b) khác (xâu ≤ 13), (d) khác (xâu ≤ 14) |
| q35, q36 | Chỉ đáp án đúng cùng ngôn ngữ (xâu ≤ 11 và ≤ 8); xâu chứng tỏ của từng nhiễu |
| q37 | Bản chuẩn đúng; 5 sửa đổi được phân loại tự động (xâu ≤ 12) |
| q38 | Mọi giá trị nêu trong câu; ba bản chính nhận cùng tập xâu (≤ 7) |
| q39 | 6 ô kèm danh sách lỗi; nhận xét về tập đồng bộ |
| tl5 | Văn phạm `LL(1)`; `FIRST`, `FOLLOW`; code cùng ngôn ngữ (xâu ≤ 12); 3 lỗi của ý 3; ý 4: xâu có 2 cây, ở văn phạm gốc chỉ 1 cây |
| tl6 | Xâu của ý 1 có 2 cây; hai bản code và hai BNF tương ứng cùng ngôn ngữ với `C` (xâu ≤ 10); ý 4: khung 3 và khung 1 |

**Giới hạn:** "cùng ngôn ngữ" chỉ kiểm tới độ dài đã ghi; lời giải phải nêu lập luận tổng quát. Script không kiểm cột "Cũng chấp nhận" của tự luận, trừ hai BNF của tl6. Thứ tự phương án a–d của q34–q36 trong bảng trên khác tên biến thể trong script; nội dung thì giống nhau.

## 7. Cách hiển thị
- Token `{`, `}` trùng ký hiệu lặp của EBNF (q31, q33–q35, tl5, tl6): trong đề viết token là `'{'`, `'}'` và ghi rõ quy ước.
- q32, q39: ô nhập một số. q37: bốn mã, nghĩa ghi trong đề.
- Đoạn code của q33 dài 20 dòng, trong giới hạn 25 dòng của [PLAN.md](../PLAN.md). q37 có 6 hàm nên đặt trong khối code của đề, không đục lỗ.
- Thẻ `tags` mới: `doc-code-parser` (q34), `do-sau-ngan-xep` (q32), `tinh-gia-tri` (q38), `phuc-hoi-loi` (q39). Dùng lại: `vong-lap-so-do`, `nhan-tu-trai-code`, `nhanh-follow`, `go-loi-parser`, `lookahead`, `ebnf`.
- Thêm vào thẻ K6 một hộp "Lỗi hay nhầm": hai parser nhận cùng ngôn ngữ vẫn có thể dựng cây khác nhau.

## 8. Cần bạn quyết định
1. **Tải nguồn mới** vào `refs/ch09-nang-cao/`: đề Cambridge 1997 và 2003 (PDF, 1 trang mỗi đề), Berkeley 1997 (PDF, 6 trang), trang Rhodes và Rochester (`.htm`). Đề xuất: tải, vì trang khóa học hay bị đổi chỗ.
2. **q38** (tính giá trị, mở rộng, giáp Bài 10). Đề xuất: giữ, ghi nhãn.
3. **q39** (phục hồi lỗi, mở rộng; slide không dạy). Đề xuất: giữ vì đề tự nêu đủ quy ước. Nếu chỉ muốn bám slide thì bỏ câu này trước tiên.
4. **q31** chấm `partial`, giống các câu multi khác. Đề xuất: có.

## 9. Lịch sử sửa
| Bản | Ngày | Nội dung |
|---|---|---|
| 1 | 22/12/2026 | Bản đầu: 9 câu trắc nghiệm, 2 tự luận; đối chiếu nguồn R67–R76. Các lỗi ở mục 10 được phát hiện và sửa ngay trong lúc soạn, trước khi trình bạn; không đổi văn phạm hay đáp án đúng sau khi chạy script |

## 10. Kết quả rà soát
Theo mục "Rà soát đề…" của [AGENTS.md](../AGENTS.md), bằng `coverage-audit` và `assessment-validity-checker`. Đã so với câu thật q01–q30, tl1–tl4 và với `ch08-nang-cao`.

Bộ câu đo đúng việc viết, đọc và đánh giá code parser; không câu nào trả lời được bằng nhớ slide. Hai chỗ đo thêm thứ khác: đọc EBNF (q34, q35, tl5) và đọc C có giá trị trả về (q38). Do cùng một người soạn và soát, bạn nên xem kỹ q37 và q39.

### Nặng
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| N1 | q32 | Đáp án mơ hồ: không rõ có tính `main`, `eat` hay lời gọi đuôi | Đề ghi rõ cách đếm | Đã sửa (lời văn) |
| N2 | q37 | Dòng 1 và 5 có thể bị cho là "không bằng" vì thông báo lỗi khác bản chuẩn | Đề ghi chỉ xét nhận hay từ chối | Đã sửa (lời văn) |
| N3 | q38(2) | Ghi kết quả 32, 0, 2, 64 trong phương án thì lộ đáp án | Phương án chỉ ghi code; kết quả chuyển vào `why` | Đã sửa (lời văn) |

Không thấy câu nào trùng văn phạm với câu cũ. Các chỗ gần nhau, đề xuất giữ:
- q35 và `ch08-nang-cao` tl6 cùng nói về dấu phân cách cuối; câu kia hỏi điều kiện trên sơ đồ, câu này hỏi code.
- q36 và q19 cùng mẫu "`eat(id)` rồi mới rẽ nhánh"; q36 thêm việc phải phân tích nốt phần còn lại của `Ex`.
- tl6 và q28 cùng nói về cách gắn; q28 chỉ có `ELSE` gắn gần nhất, tl6 đòi đổi cách gắn.

### Vừa
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| V1 | q34 | Đáp án đúng ở phương án đầu, dễ đoán theo thói quen | Chuyển sang c | Đã sửa |
| V2 | q38(1) | Nhiễu 8 và 0 chưa gắn với hiểu sai nào | Ghi rõ hiểu sai của từng số | Đã sửa |
| V3 | tl5 ý 3 | Đáp án phụ thuộc cách viết ở ý 2 (vòng lặp hay BNF) | Thêm vào cột "Cũng chấp nhận" | Đã sửa |
| V4 | q38, q39 | Nội dung ngoài slide | Đã ở mức 4, có nhãn | Đã duyệt: giữ, ghi nhãn trong đề |

### Nhẹ
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| L1 | q31, q34, q35, tl5, tl6 | Token `{ }` lẫn với ký hiệu lặp EBNF | Viết token trong nháy đơn (mục 7) | Đã làm |
| L2 | q37 | Đề dài (6 hàm và 5 sửa đổi) | Giữ; mỗi dòng độc lập nên đọc được từng phần | Giữ |

**Các mục còn lại của danh sách kiểm:** không câu ngoài slide nào ở mức 1–2; bảng q37 có 4 mã, q32 và q39 nhập số nên khó đoán bừa; cloze q33 đã đủ `choices`; hai tự luận có điểm từng ý, lời giải mẫu, "Cũng chấp nhận", sai hay gặp.
