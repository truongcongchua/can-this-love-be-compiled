# Blueprint bổ sung Bài 5 – Câu khó về phân tích từ vựng

Trạng thái: **ĐÃ DUYỆT** (22/12/2026, bản 2). Nội dung đã viết vào `web/data/ch05.js` (q29–q39, tl5, tl6).
Bổ sung cho [ch05.md](ch05.md) (đã duyệt: q01–q28, tl1–tl4). Câu hỏi do Claude soạn theo dạng đề của nguồn; chỗ vượt slide ghi "mở rộng ngoài slide". Đây không phải thông tin chính thức của môn học.

---

## 0. Nguồn và mức độ tin cậy
Tìm và đọc ngày 22/12/2026. Đối chiếu: dòng B05-01 đến B05-19 của [nguon-ngoai-coverage.md](nguon-ngoai-coverage.md).

| Nguồn | Đọc được | Dạng lấy | Dùng cho |
|---|---|---|---|
| [Stanford CS143, giữa kỳ 2008](https://web.stanford.edu/class/archive/cs/cs143/cs143.1112/materials/handouts/midtermsol08.pdf), bài 1 và 4 | toàn văn, có lời giải | FLEX in ra gì; ÔHĐ có thể lớn hơn ÔHK theo hàm mũ | q30, q33 |
| [Stanford CS143, WA1 2010](https://web.stanford.edu/class/archive/cs/cs143/cs143.1112/materials/handouts/WA1-sols.pdf) | chữ đọc được, **hình ôtômat không trích được** | Biểu thức chính quy và ÔHĐ ít trạng thái cho ngôn ngữ mô tả bằng lời | q35, tl5 |
| [Stanford CS143, PS1 2012](https://web.stanford.edu/class/archive/cs/cs143/cs143.1128/handouts/070S%20Problem%20Set%201%20Solutions.pdf) | gần đủ, có lời giải | Tập con; khớp dài nhất, ký tự không khớp thì in lại; giới hạn của khớp dài nhất; FLEX chạy bậc hai | q31, q33, q37, q38 |
| [Stanford CS143, giữa kỳ 2025](https://web.stanford.edu/class/cs143/midterms/midterm-2025sol.pdf), bài 1–2 | toàn văn, có lời giải | ÔHĐ một trạng thái kết thúc; FLEX in ra gì | q30, q33 |
| [Saarland, Compiler Construction 2017, tờ 1](https://www.compilers.cs.uni-saarland.de/teaching/cc/2017/exercises/ex01.pdf) | phần lớn, ký hiệu bị vỡ, **không có lời giải** | Thuật toán tối thiểu hóa sai (chỉ gộp khi cùng đích); khớp dài nhất thất bại | q32, q38 |
| USF Test 1 (2024), `refs/test1.pdf`, câu 5 | toàn văn, không có lời giải | Số trạng thái ÔHK so với ÔHĐ | q30 |
| `1_Scanner/scanner_bfb303_100pts.c` | toàn bộ, **đã biên dịch và chạy** | Hành vi thật của scanner KPL | q36, q38, q39, tl6 |
| Không có nguồn | | Dạng thường gặp, do Claude soạn | q29, q34, q36, q39, tl6 |

GATE CS 2018 (câu tiền tố dài nhất) chỉ biết qua đoạn trích tìm kiếm, trang GeeksforGeeks trả 404; không dùng. Không tìm thấy đề tiếng Việt có lời giải.

Năm PDF trên đã lưu ở [refs/ch05-nang-cao/](../refs/ch05-nang-cao/README.md) (bạn đồng ý ngày 22/12/2026).

## 1. Vì sao quiz hiện tại còn dễ
Đã đọc nội dung câu thật trong `web/data/ch05.js` và phần biểu thức chính quy của [ch03-nang-cao.md](ch03-nang-cao.md) (q51–q53).

| Dạng đề ngoài | Bài 5 hiện có | Còn thiếu |
|---|---|---|
| FLEX in ra gì với các luật chồng nhau | q23: 4 luật, một đầu vào, luật gần như rời nhau | Luật chồng nhau nhiều, có ký tự không khớp |
| Luật nào không bao giờ được dùng | q27(a): một cặp `{IDENT}`, `"BEGIN"` | Phân biệt "bị che" với "vẫn dùng được" trong cả tệp |
| Khớp dài nhất thất bại hoặc tốn kém | — | Toàn bộ dạng này |
| Dựng tập con, tối thiểu hóa | q05: chỉ xếp thứ tự chuỗi biến đổi | Làm thật một bước của chuỗi |
| ÔHK so với ÔHĐ | q03, q08: định nghĩa | Hệ quả về số trạng thái, trạng thái kết thúc |
| ÔHĐ theo ý nghĩa trạng thái | q16, q28, tl1: hậu tố hoặc xâu con | Trạng thái mang phần dư, tính chẵn lẻ |
| Biểu thức chính quy cho định danh | q22, q28: ngôn ngữ trên `{a,b}`, `{0,1}` | Nhiều cách viết tương đương, bẫy bỏ sót xâu ngắn |
| Đầu vào KPL lạ | q17, q18 | Ký tự dính nhau: `(.)`, `(*)`, `12ab` |
| Mở rộng scanner KPL | — (chỉ gỡ lỗi code sẵn có) | Thêm số thực, chú thích lồng, hằng xâu |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Trang |
|---|---|---|---|
| MT3b | Thiết kế ÔHĐ từ **ý nghĩa của trạng thái** (phần dư, tính chẵn lẻ) và lập luận số trạng thái là ít nhất | Vận dụng / Sáng tạo | 12–13 |
| MT4b | Dự đoán đầu ra của scanner KPL trên các dãy ký tự dính nhau | Vận dụng | 15–16, 21–23 |
| MT5b | Mở rộng scanner KPL và phân tích hậu quả lên token cũ | Phân tích / Sáng tạo | 16, 22–24 |
| MT6b | Thực hiện dựng tập con, xét trạng thái tương đương, so ÔHK với ÔHĐ (**mở rộng**: tr.30 chỉ nêu tên các bước) | Vận dụng / Phân tích | 11, 30 |
| MT6c | Nhận ra các biểu thức chính quy tương đương cho một luật định danh | Vận dụng | 32–34 |
| MT7b | Lần vết khớp dài nhất với luật chồng nhau, tìm luật bị che, chỉ ra giới hạn và chi phí (**phần chi phí là mở rộng**) | Vận dụng / Phân tích | 39, 43, 46 |

## 3. Phân bố
11 câu trắc nghiệm (q29–q39) + 2 tự luận (tl5, tl6).

| Mức | Số câu mới | Câu | Bài 5 sau bổ sung |
|---|---|---|---|
| 1 Nhớ | 0 | | 6 |
| 2 Hiểu | 0 | | 9 |
| 3 Vận dụng | 8 | q29–q31, q33–q37 | 17 |
| 4 Vận dụng cao | 3 | q32, q38, q39 | 7 |
| Tự luận | 2 | tl5, tl6 | 6 |

Tổng sau bổ sung: 39 câu trắc nghiệm + 6 tự luận. Loại câu: 6 `table` (q29, q31–q33, q36, q37; đều `mode: text`), 3 `multi` (q30, q34, q35), 2 `scenario` (q38, q39).

## 4. Danh sách câu

### Mức 3 – Vận dụng

**q29 · MT3b · table · tr.12–13** — Do Claude soạn. ÔHĐ đọc một số nhị phân **từ trái sang phải** và nhận khi số đó chia 5 dư 2. Trạng thái `r0`…`r4`: `ri` nghĩa là phần đã đọc có giá trị chia 5 dư `i` (chưa đọc gì thì coi là 0). `F = {r2}`. Điền `δ`:

| `δ` | 0 | 1 |
|---|---|---|
| `r0` | `r0` | `r1` |
| `r1` | `r2` | `r3` |
| `r2` | `r4` | `r0` |
| `r3` | `r1` | `r2` |
| `r4` | `r3` | `r4` |

Chìa khóa: đọc thêm bit `b` thì giá trị `v` thành `2v + b`. Bẫy: cộng chữ số (`δ(r1,0) = r1`), sai ngay với `10` = 2.

**q30 · MT6b · multi · tr.11, 30 (mở rộng ngoài slide)** — Theo dạng Stanford 2008 #4, 2025 #1, USF #5. Chọn **mọi** phát biểu đúng.

| | Phương án | `why` |
|---|---|---|
| a ✓ | Dựng tập con từ ÔHK có `n` trạng thái cho ÔHĐ có nhiều nhất `2ⁿ` trạng thái (kể cả tập rỗng) | Mỗi trạng thái ÔHĐ là một tập con của `n` trạng thái |
| b ✗ | Dựng tập con luôn cho **nhiều hơn** `n` trạng thái | ÔHK `0 –a→ {0, 1}`, `F = {1}` cho đúng 2 trạng thái: `{0}`, `{0,1}` |
| c ✓ | Mọi ÔHK có nhiều trạng thái kết thúc đều đổi được thành `ε`-ÔHK tương đương có đúng một trạng thái kết thúc | Thêm trạng thái mới, nối cung `ε` từ mọi trạng thái kết thúc cũ |
| d ✗ | Mọi ngôn ngữ chính quy khác rỗng đều có ÔHĐ với đúng một trạng thái kết thúc | `{ε, a}`: trạng thái đầu phải kết thúc, `δ(q₀, a)` cũng vậy nên trùng `q₀`, thành ra nhận cả `aa` |
| e ✗ | Đổi trạng thái kết thúc thành không kết thúc và ngược lại trong một ÔHK luôn cho ôtômat nhận ngôn ngữ bù | Chỉ đúng với ÔHĐ đầy đủ. ÔHK ở (b): `a` được nhận cả trước lẫn sau khi đổi |

**q31 · MT6b · table · tr.30 (mở rộng ngoài slide)** — Theo dạng Stanford 2012 #1. `ε`-ÔHK có trạng thái đầu `0`, `F = {4}`:
```
0 –ε→ 1     0 –ε→ 2     1 –a→ 1     1 –b→ 3
2 –b→ 2     2 –a→ 4     3 –ε→ 0
```
Đề nhắc: `ε`-bao đóng của `T` là mọi trạng thái đến được từ `T` chỉ bằng cung `ε` (kể cả `T`); `δ(T, x)` = đi một cung `x` rồi lấy `ε`-bao đóng. Ghi mỗi tập bằng các chữ số tăng dần, viết liền (vd `{0, 3}` ghi `03`).

| Hàng | Đáp án | Bẫy |
|---|---|---|
| `A` = `ε`-bao đóng của `{0}` | `012` | `0`; `12` (quên chính nó) |
| `B = δ(A, a)` | `14` | `1` (chỉ theo một nhánh) |
| `C = δ(A, b)` | `0123` | `23` (quên bao đóng); `023` (bao đóng một bước) |
| `D = δ(B, a)` | `1` | `14` (tưởng `4` có cung `a`) |
| `δ(C, a)` | `14` | `014` |

`explanation`: ÔHĐ có 4 trạng thái, chỉ `14` là kết thúc; ngôn ngữ là `(ε + (a + b)*b)a`.

**q33 · MT7b · table · tr.39, 43** — Theo dạng Stanford 2008 #1, 2012 #2, 2025 #2.
```
a*b     { printf("1"); }
(ba)+   { printf("2"); }
[ab]    { printf("3"); }
ab*a    { printf("4"); }
```
Đề nhắc (ký hiệu FLEX): `*` lặp từ 0 lần, `+` lặp từ 1 lần. Ký tự không khớp luật nào thì FLEX in lại chính nó. Ghi toàn bộ chuỗi in ra, viết liền.

| Đầu vào | Đáp án | Tách | Bẫy |
|---|---|---|---|
| `babab` | `21` | `baba`, `b` | `23` (quên luật 1 đứng trước luật 3); `221` |
| `abbaab` | `41` | `abba`, `ab` | `1141` (thấy luật 1 khớp `ab` là dừng) |
| `aabaa` | `14` | `aab`, `aa` | `133` (quên `b*` có thể rỗng) |
| `bbaac` | `123c` | `b`, `ba`, `a`, `c` | `123` (quên in lại `c`) |

**q34 · MT7b · multi · tr.39, 43, 46** — Do Claude soạn.
```
[0-9]+          /* L1 */        "<="             /* L5 */
"<"             /* L2 */        [a-z][a-z0-9]*   /* L6 */
[a-z]+          /* L3 */        [a-z0-9]         /* L7 */
"while"         /* L4 */        .                /* L8 */
```
Thứ tự trong tệp là L1 đến L8 (trên web viết một cột). Chọn **mọi** luật không bao giờ được thực hiện, với bất kỳ đầu vào nào.

| | Phương án | `why` |
|---|---|---|
| a ✗ | L2 | Dùng khi `<` không có `=` theo sau |
| b ✓ | L4 | `while` luôn khớp L3 cùng độ dài, L3 đứng trước |
| c ✗ | L5 | Dài hơn L2 nên thắng dù đứng sau |
| d ✗ | L6 | Thắng ở `x1` vì dài hơn L3 |
| e ✓ | L7 | Một chữ số thì L1 thắng, một chữ cái thì L3 thắng: bị **hai** luật cùng che |
| f ✗ | L8 | Bắt ký tự lạ như `+` |

FLEX thật cảnh báo "rule cannot be matched" đúng ở L4 và L7.

**q35 · MT6c · multi · tr.32–34** — Theo dạng Stanford 2010 #1. `l` là một chữ cái, `d` là một chữ số, `_` là gạch dưới; `+` là phép hợp. Định danh bắt đầu bằng chữ cái, chỉ gồm chữ cái, chữ số, gạch dưới; **không** kết thúc bằng `_` và **không** có hai `_` liền nhau. Chọn **mọi** biểu thức biểu diễn đúng bằng tập này.

| | Phương án | `why` |
|---|---|---|
| a ✓ | `l(l + d + _(l + d))*` | Mỗi `_` đi kèm một chữ ngay sau |
| b ✓ | `l(l + d)*(_(l + d)(l + d)*)*` | Các nhóm khác rỗng ngăn bởi một `_` |
| c ✗ | `l(l + d + _)*(l + d)` | Thiếu `l`; thừa `l__d` |
| d ✗ | `l(l + d)*(_(l + d))*` | Thiếu `l_ld`: sau `_` chỉ được một chữ |
| e ✗ | `l((l + d)*_(l + d))*` | Thiếu `ll`: có thêm ký tự thì phải có `_` |

`explanation` ghi rõ đây không phải luật KPL (KPL không cho `_`).

**q36 · MT4b · table · tr.15–16, 21–23** — Do Claude soạn. Theo `1_Scanner`, ghi dãy token bằng mã viết liền; gặp lỗi thì ghi `X` và dừng (đầu vào chỉ có đúng các ký tự đã cho).
Mã: `D` định danh, `N` số, `A` `:=`, `E` `=`, `L` `<`, `G` `>`, `S` `(.`, `T` `.)`, `P` `(`, `Q` `)`, `C` `.`, `M` `*`, `X` lỗi.

| Đầu vào | Đáp án | Bẫy |
|---|---|---|
| `12ab` | `ND` | `X` (tưởng là lỗi từ vựng) |
| `x:==1` | `DAEN` | `X` |
| `a<>b` | `DLGD` | Tưởng `<>` là một token (KPL dùng `!=`) |
| `(.)` | `SQ` | `PT` (ghép từ phải) |
| `(..)` | `ST` | `SCQ` |
| `(*)` | `X` | `PMQ`; hoặc coi là chú thích đã đóng: `*` của `(*` không dùng lại cho `*)` |

**q37 · MT7b · table · tr.43 (mở rộng ngoài slide)** — Theo dạng Stanford 2012 #6. Luật: `a*b`, `a`, `c`. Quy ước trong đề: với mỗi token, bộ quét đọc từng ký tự từ đầu token và dừng khi (i) không luật nào còn có thể khớp dài hơn, hoặc (ii) ký tự vừa đọc làm mọi luật thất bại, hoặc (iii) hết đầu vào. Ký tự ở (ii) **có tính** một lần đọc. Sau đó quay lại ngay sau token dài nhất đã khớp; ký tự đọc lại thì tính lại. Không tính lần gặp hết đầu vào. Điền tổng số lần đọc.

| Đầu vào | Đáp án | Cách tính | Bẫy |
|---|---|---|---|
| `aaaaab` | `6` | một token | |
| `aaaaaa` | `21` | 6+5+4+3+2+1 | `6` |
| `aaac` | `10` | 4+3+2+1 | `4`; `7` (không tính `c` khi thất bại) |
| `aabaa` | `6` | 3+2+1 | `5` |

`explanation`: với `aⁿ` là `n(n+1)/2`, nên khớp dài nhất có thể chạy bậc hai.

### Mức 4 – Vận dụng cao

**q32 · MT6b · table · tr.30 (mở rộng ngoài slide)** — Lấy ý từ Saarland 1.3. ÔHĐ có trạng thái đầu `A`, `F = {E}`:

| | a | b |
|---|---|---|
| `A` | B | F |
| `B` | D | B |
| `C` | D | C |
| `D` | E | C |
| `E` | C | B |
| `F` | C | A |

Xâu `w` **phân biệt** `p` và `q` nếu đọc `w` từ hai trạng thái đó thì đúng một bên tới trạng thái kết thúc. Với mỗi cặp, ghi **độ dài xâu phân biệt ngắn nhất** (`ε` dài 0), hoặc `TD` nếu tương đương.

| Hàng | Đáp án | Bẫy |
|---|---|---|
| `D`, `E` | `0` | `1` |
| `B`, `D` | `1` (`a`) | |
| `A`, `B` | `2` (`aa`) | `TD` (cả hai đều không kết thúc) |
| `B`, `C` | `TD` | Tưởng khác nhau vì `b` dẫn về hai trạng thái khác nhau |
| `A`, `F` | `TD` | Chỉ thấy được sau khi biết `B`, `C` tương đương |
| Số trạng thái của ÔHĐ tối thiểu | `4` | `6`: cách "chỉ gộp hai trạng thái có cùng đích đến" không gộp được cặp nào |

**q38 · MT5b, MT7b · scenario · tr.16, 22, 43, 46** — Theo ý Stanford 2012 #3, áp vào KPL. Bối cảnh: thêm số thực vào KPL. Tệp FLEX đã có luật cho định danh, `"(."`, `".)"`, `"("`, `")"`, `"."` và số nguyên `NUMBER [0-9]+`; thêm `REAL [0-9]+"."[0-9]*`.

(a) single — `a(.12.)` được tách thành gì?
- ✓ `a`, `(.`, `REAL(12.)`, `)`. *Từ chữ số `1`, REAL khớp 3 ký tự, dài hơn NUMBER.*
- ✗ `a`, `(.`, `NUMBER(12)`, `.)`. *Đó là kết quả trước khi thêm REAL.*
- ✗ `a`, `(.`, `NUMBER(12)`, `.`, `)`. *`.)` dài hơn `.`; và REAL đã thắng NUMBER.*
- ✗ FLEX thử lại cách khác vì thiếu `.)`. *FLEX không biết cú pháp, không quay lại token đã trả.*

(b) single — Sửa nào làm `a(.12.)` tách đúng mà `1.5` vẫn là một số thực?
- ✓ Đổi REAL thành `[0-9]+"."[0-9]+`.
- ✗ Đặt NUMBER trước REAL. *Thứ tự chỉ xét khi khớp dài bằng nhau.*
- ✗ Đặt `".)"` lên đầu tệp. *Lúc chọn luật, bộ quét đang ở chữ số `1`; `.)` không khớp tại đó.*
- ✗ Bỏ luật `"."`. *Không liên quan: `.` đã nằm trong REAL.*

(c) single — Sửa tay `readNumber()`: đọc hết chữ số; nếu `currentChar` là `.` thì `readChar()`, rồi nếu gặp chữ số thì đọc tiếp phần thập phân, nếu không thì trả `TK_NUMBER`. Với `a(.12.)`, kết quả là gì?
- ✓ `a`, `(.`, `TK_NUMBER(12)`, `)`: dấu `.` đã bị đọc qua, `)` thành `SB_RPAR`. *Cần nhìn trước **hai** ký tự, hoặc trả lại được ký tự.*
- ✗ Đúng như trước khi sửa, vì đây là trạng thái màu vàng. *Trạng thái vàng chỉ giữ lại **một** ký tự (`)`), không giữ `.`.*
- ✗ `ERR_INVALIDSYMBOL` tại `.`. *`.` đã bị bỏ qua, không còn để báo lỗi.*
- ✗ `a`, `(.`, `TK_NUMBER(12)`, `.`, `)`. *Không còn token nào cho `.`.*

`explanation` (c): FLEX làm đúng ở (b) vì nó nhớ vị trí khớp cuối và trả lại các ký tự đọc thừa.

**q39 · MT5b · scenario · tr.16, 24, 45** — Do Claude soạn. Cho phép chú thích lồng nhau.

(a) single — Với `1_Scanner` gốc, `(* a (* b *) c *)` cho ra gì?
- ✓ `TK_IDENT(c)`, `SB_TIMES`, `SB_RPAR`. *Chú thích đóng ở `*)` đầu tiên.*
- ✗ Không token nào. *Chỉ đúng nếu có đếm độ sâu.*
- ✗ `ERR_ENDOFCOMMENT`. *Đã gặp `*)` nên không thiếu dấu đóng.*
- ✗ `TK_IDENT(c)` rồi `ERR_INVALIDSYMBOL`. *`*` và `)` đều hợp lệ.*

(b) single — Bản mới:
```c
int depth = 1;
readChar();
while (currentChar != EOF) {
  if (currentChar == '*') {
    readChar();
    if (currentChar == ')') { readChar(); depth--; if (depth == 0) return; }
  } else if (currentChar == '(') {
    readChar();
    if (currentChar == '*') { depth++; readChar(); }   /* dòng X */
  } else readChar();
}
scannerError(ERR_ENDOFCOMMENT, lineNo, colNo);
```
Nếu ở dòng X quên `readChar()` sau `depth++` thì đầu vào nào cho kết quả **khác**?
- ✓ `(* (*) *)`. *Bản đúng: `(*` mở tầng 2, `)` là chữ thường, `*)` chỉ đóng tầng 2 → lỗi. Bản quên: `*` được dùng lại, `(*)` bị coi là một chú thích đủ → không lỗi.*
- ✗ `(* (* a *) *)`. *`*` được đọc lại nhưng sau nó là dấu cách.*
- ✗ `(* a ( b *)`. *Sau `(` không phải `*`, không tới dòng X.*
- ✗ `(* (** a *) *)`. *Hai bản đều đóng đúng hai lần.*

(c) single — Chú thích nào **hợp lệ trong KPL gốc** nhưng báo lỗi ở bản mới (đã viết đúng)?
- ✓ `(* xem (* o tren *)`. *Hai lần mở, một lần đóng.*
- ✗ `(* a * b *)`. ✗ `(* (a) *)`. ✗ `(***)`. *Không có `(*` bên trong; `(` đi với `a` không mở tầng mới.*

(d) single — Có viết được **một** biểu thức chính quy khớp đúng mọi chú thích lồng nhau (độ sâu tùy ý) không?
- ✓ Không: phải nhớ số tầng đang mở, số này không bị chặn. Trong FLEX phải dùng thêm biến đếm trong phần hành động.
- ✗ Có, chỉ cần dùng khớp dài nhất. *Khớp dài nhất chọn giữa các xâu khớp, không thêm khả năng đếm.*
- ✗ Có, cho định nghĩa `COMMENT` gọi lại chính nó. *Định nghĩa chính quy không được đệ quy.*
- ✗ Không, và FLEX cũng không thể xử lý. *Hành động là code C nên đếm được.*

### Tự luận

**tl5 · MT3b · mức 3 · tr.12–13, 33–34 · 10 điểm** — `L` gồm các xâu trên `{a, b}` có **số chữ `a` chẵn** (kể cả 0) và **kết thúc bằng `b`**.

| Ý | Điểm | Lời giải mẫu | Cũng chấp nhận |
|---|---|---|---|
| (1) ÔHĐ đầy đủ, ghi ý nghĩa từng trạng thái | 4 (ý nghĩa 1, bảng 2, `q₀` và `F` 1) | `q0`: chẵn, chưa kết thúc bằng `b`; `q1`: chẵn, kết thúc bằng `b`; `q2`: lẻ. `δ(q0,a)=q2, δ(q0,b)=q1; δ(q1,a)=q2, δ(q1,b)=q1; δ(q2,a)=q0, δ(q2,b)=q2`. `F = {q1}` | ÔHĐ 4 trạng thái (tách "lẻ" theo ký tự cuối): đủ điểm ý (1), ý (3) phải nói gộp được |
| (2) Biểu thức chính quy | 3 | `(b + ab*a)*b` | `b*(ab*ab*)*b`; mọi biểu thức tương đương |
| (3) Vì sao không thể ít hơn 3 trạng thái | 2 | `ε` phân biệt `q1` với `q0`, `q2`; `b` phân biệt `q0` với `q2` | Xâu phân biệt khác |
| (4) ÔHĐ cho phần bù của `L` | 1 | Giữ `δ`, đổi `F = {q0, q2}` | |

Sai lầm hay gặp: 2 trạng thái chỉ theo chẵn lẻ (nhận nhầm `ε`, `aa`); `(b + aa)*b` (thiếu `abab`); `(b*ab*a)*b` (thiếu `bb`); `(b + ab*a)*` (thừa `ε`).

Câu kiểm tra kèm: chọn biểu thức đúng (4 biểu thức ở trên); chọn `δ(q2, a)` và `δ(q2, b)`; chọn xâu phân biệt `q0` và `q2`.

**tl6 · MT5b, MT7b · mức 4 · tr.15–16, 22, 39–46 · 10 điểm** — Thêm **hằng xâu** vào KPL: nằm giữa hai dấu `"`, có thể rỗng, không được xuống dòng; muốn có `"` trong nội dung thì viết `""`. Ví dụ `"a""b"` là **một** hằng, nội dung `a"b`.

| Ý | Điểm | Lời giải mẫu | Cũng chấp nhận |
|---|---|---|---|
| (1) Luật FLEX cho hằng xâu và cho hằng chưa đóng | 3 (2 + 1) | `\"([^"\n]\|\"\")*\"` và `\"([^"\n]\|\"\")*` (báo lỗi) | Luật lỗi viết trước hay sau đều được, vì hai luật không bao giờ khớp dài bằng nhau; start condition |
| (2) ÔHĐ, chỉ ra trạng thái màu vàng | 2 | `0 –"→ 1`; `1 –khác→ 1`; `1 –"→ 2`; `2 –"→ 1`; `2 –khác→ 3` (vàng, trả token); `1 –xuống dòng, EOF→ 4` (lỗi) | Gộp 2 và 3 nếu nói rõ không gọi `readChar()` khi trả token |
| (3) Hàm `readString()` theo kiểu `1_Scanner` (không cần lưu nội dung, chỉ đếm độ dài) | 3 | Mã bên dưới | Vòng lặp khác, miễn đúng các ca ở (4) |
| (4) Kết quả của `""`, `"a""b"`, `"a" "b"`, `"a""` | 2 (mỗi ca 0,5) | độ dài 0; độ dài 3; hai hằng độ dài 1; lỗi chưa đóng | |

```c
readChar();                                  /* bỏ dấu " mở */
for (;;) {
  if (currentChar == EOF || currentChar == '\n') { /* báo lỗi */ return token; }
  if (currentChar == '"') {
    readChar();
    if (currentChar != '"') break;           /* hết hằng: currentChar đã là ký tự kế tiếp */
  }
  n++; readChar();
}
```
Sai lầm hay gặp: `\".*\"` (nuốt `"a" "b"` thành một hằng 7 ký tự); gọi thừa `readChar()` trước khi trả token (`"a";` mất dấu `;`); thấy `"` thứ hai là trả ngay (`"a""b"` thành hai hằng).

Câu kiểm tra kèm: chọn luật FLEX đúng; chọn kết quả của `"a""`; chọn hậu quả của `readChar()` thừa.

## 5. Ngân hàng nhiễu mới
| Chủ đề | Hiểu sai | Câu bắt |
|---|---|---|
| ÔHĐ số nhị phân | Cộng chữ số thay vì `2v + b` | q29 |
| ÔHK, ÔHĐ | Tập con luôn to hơn; đổi `F` của ÔHK cho phần bù; luôn đủ một trạng thái kết thúc | q30 |
| Tập con | Quên `ε`-bao đóng sau khi đi cung, hoặc chỉ lấy một bước | q31 |
| Tối thiểu hóa | Khác đích đến thì không tương đương; cùng không kết thúc thì tương đương | q32 |
| FLEX | Dừng ở khớp đầu tiên; luật đứng sau thì vô dụng; ký tự không khớp thì biến mất | q33, q34 |
| Khớp dài nhất | FLEX tự chọn cách tách hợp cú pháp; đổi thứ tự luật sửa được mọi lỗi tách; mỗi ký tự chỉ đọc một lần | q37, q38 |
| Định danh | Biểu thức bỏ sót định danh một chữ | q35 |
| KPL | `12ab` là lỗi; `<>` là một token; `(*)` là chú thích đủ | q36 |
| Nhìn trước | Trạng thái vàng giữ được nhiều hơn một ký tự | q38(c), tl6 |
| Chú thích lồng | Dùng lại `*` của `(*`; biểu thức chính quy đếm được | q39 |

## 6. Kiểm đáp án
Script: mục 6 của [web/tools/check-ch05.js](../web/tools/check-ch05.js), so thẳng đáp án trong `web/data/ch05.js` với kết quả tính. Chạy riêng từng phần bằng `node web/tools/check-ch05.js flex1` (hoặc `flex2`, `flex3`, `kpl1`, `kpl2`, `kpl3`).

| Câu | Đã kiểm |
|---|---|
| q29 | So với phép chia trên mọi xâu tới 12 bit; bẫy sai thật |
| q30 | (b), (e) chạy phản ví dụ; (d) duyệt mọi ÔHĐ tới 5 trạng thái |
| q31, q32 | Dựng tập con, tìm xâu phân biệt tới độ dài 7; cách gộp "cùng đích" không gộp được cặp nào |
| q33, q34, q38(a)(b), tl6(1) | **FLEX 2.6.4 thật**, kể cả cảnh báo luật bị che và từng cách sửa sai của q38(b) trừ "bỏ luật `.`" |
| q35, tl5 | Duyệt mọi xâu tới 8 và 12 ký hiệu, cả phương án sai và biến thể được chấp nhận |
| q36, q38(c), q39(a)–(c), tl6(3)(4) | **`1_Scanner` thật**, biên dịch bản gốc và các bản đã sửa hàm |
| q37 | Mô phỏng đúng quy ước trong đề |

**Giới hạn:** q30(a), (c), q38(b) phương án "bỏ luật `.`", q39(d) và ÔHĐ ở tl6(2) kiểm bằng lập luận. q36, q39 đúng với bản nộp trong repo. q37 đếm theo quy ước của đề; FLEX thật đọc theo khối nên số lần đọc tệp khác. Cột "Bẫy" phần lớn tính tay.

## 7. Cách hiển thị
- Giữ quy ước [ch05.md](ch05.md) mục 9. Câu lý thuyết dùng `+` là phép hợp; câu FLEX dùng `|`, và `+` là lặp. Đề luôn nhắc nghĩa đang dùng.
- Ô gõ tay không phân biệt hoa/thường (`normText`), nên mã ở q36 không dùng hai chữ chỉ khác hoa/thường.
- Dấu `*` trong biểu thức luôn đặt trong `code`, không đặt trong chữ đậm.
- Thẻ `tags` mới: `tap-con` (q30, q31), `toi-thieu-hoa` (q32, tl5), `khop-dai-nhat` (q33, q34, q37, q38), `mo-rong-scanner` (q38, q39, tl6), và `nang-cao` cho mọi câu.

## 8. Quyết định của bạn
Ngày 22/12/2026 bạn duyệt cả ba đề xuất dưới đây.
1. **Nội dung vượt slide:** q30, q31 (ÔHK, tập con), q32 (tối thiểu hóa), q37 (chi phí). Slide tr.30 chỉ nêu tên các bước. Đề xuất: giữ, gắn nhãn "mở rộng ngoài slide". Bỏ cả bốn thì còn 7 câu + 2 tự luận.
2. **Tải nguồn về `refs/ch05-nang-cao/`:** 4 PDF Stanford và 1 PDF Saarland. Đề xuất: tải.
3. **Chấm `partial`** cho q30, q34, q35 như các câu multi khác của bài.

## 9. Lịch sử sửa
| Bản | Ngày | Nội dung |
|---|---|---|
| 1 | 22/12/2026 | Bản nháp: 11 câu trắc nghiệm, 2 tự luận |
| 2 | 22/12/2026 | Tự rà soát (mục 10) trước khi trình; chưa có bản nào được duyệt nên không cần xin đổi câu |
| 2 (duyệt) | 22/12/2026 | Bạn duyệt cả ba đề xuất ở mục 8. Viết nội dung, tải 5 PDF, gộp script kiểm vào `check-ch05.js`. Đề và đáp án không đổi so với bản 2 |

## 10. Kết quả rà soát (bản 2)
Theo mục "Rà soát đề…" của [AGENTS.md](../AGENTS.md), dùng `assessment-validity-checker` và `coverage-audit`. Claude tự rà bài của mình, chưa có người thứ hai đọc.

**Độ hiệu lực:** mọi câu đòi tính hoặc lập luận trên ví dụ mới, không trả lời được bằng nhớ slide. Nguy cơ đo lệch: q36 cần nhớ bảng mã, q37 đo một phần khả năng đọc quy ước dài. **Phủ thiếu:** không có câu dựng `ε`-ÔHK từ biểu thức chính quy (Thompson), vì khó hỏi bằng dạng câu hiện có và slide không dạy.

### Nặng
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| N1 | q31 | Nháp hỏi "ÔHĐ có mấy trạng thái" ngay dưới bốn hàng `A`–`D`: nhìn tên hàng là đoán ra 4 | Thay bằng `δ(C, a)`; số trạng thái chuyển vào `explanation` | Đã sửa |
| N2 | q37 | Mơ hồ: có tính ký tự làm thất bại không, có tính lúc hết đầu vào không | Đề ghi đủ quy ước dừng và đếm | Đã sửa |
| N3 | q38(b) | Phương án nháp `[0-9]*"."[0-9]+` thực ra **cũng đúng** với đầu vào này | Không dùng làm nhiễu | Đã sửa |
| N4 | q36 | `(*)` có hai cách hiểu nếu phía sau còn ký tự | Đề ghi đầu vào chỉ có đúng các ký tự đã cho | Đã sửa |

Không thấy trùng câu cũ. Gần nhất: q34 với q27(a) (một cặp luật; q34 có luật bị hai luật cùng che); q39(d) với Bài 3 q53 (cùng lý do "phải đếm", khác ngữ cảnh); tl6 với q26(c) (cùng kiểu nhân đôi dấu nháy, nhưng xâu dài tùy ý nên cần nhìn trước).

### Vừa
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| V1 | q32 | Hai trong năm cặp là `TD`; sai cặp `B`, `C` kéo theo sai `A`, `F` | Giữ: phụ thuộc đó là ý chính của câu | Giữ |
| V2 | q30, q31, q32, q37 | Ngoài slide | Đều ở mức 3–4, có nhãn | Giữ, bạn đã duyệt (mục 8.1) |
| V3 | q39 | Bốn ý, đề dài | Mã 12 dòng chỉ cần cho (b); (a), (d) làm được độc lập | Giữ |
| V4 | tl5 | ÔHĐ 4 trạng thái cũng đúng | Thêm vào "Cũng chấp nhận" | Đã sửa |

### Nhẹ
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| L1 | q33, q35 | `+` có hai nghĩa (FLEX và lý thuyết) | Đề nhắc nghĩa | Đã sửa |
| L2 | q35 | Dễ tưởng KPL cho `_` | `explanation` nói rõ | Làm khi viết nội dung |
