# Blueprint bổ sung Bài 11 – Câu khó về sinh mã trung gian

Trạng thái: **ĐÃ DUYỆT** (22/12/2026, bản 3). Nội dung viết tại `web/data/ch11.js` (q31–q40, tl5, tl6).
Bổ sung cho [ch11.md](ch11.md) (đã duyệt: q01–q30, tl1–tl4). Câu hỏi do Claude soạn theo dạng đề của nguồn; chỗ vượt slide ghi "mở rộng ngoài slide". Đây không phải thông tin chính thức của môn học.

---

## 0. Nguồn và mức độ tin cậy
Tìm và đọc ngày 22/12/2026. Đối chiếu toàn môn: dòng B11-01 đến B11-16 của [nguon-ngoai-coverage.md](nguon-ngoai-coverage.md).

| Nguồn | Đọc được | Dạng lấy | Dùng cho |
|---|---|---|---|
| [Toronto CSC488, lời giải final 2012](https://www.cs.toronto.edu/~pdm/csc488/winter2019/tests/csc488h1s2012.final.solution.pdf), bài 2, 3, 5 | toàn văn lời giải; đề nằm ở file riêng, đã tải kèm | Mã rẽ nhánh cho biểu thức logic; mẫu dịch `for`; công thức địa chỉ mảng nhiều chiều | q31, q32, q35, q38 |
| Toronto CSC488, final 2010 bài 1b, 6 (`refs/ch08-nang-cao/`) | toàn văn, **không có lời giải** | Thiết kế mẫu dịch `for v := e1, e2, …`; mã rẽ nhánh cho biểu thức logic | q32, q38 |
| Toronto CSC488, final 2015 bài 6 (`refs/ch08-nang-cao/`) | toàn văn, **không có lời giải** | Bộ bốn cho lệnh gán biến logic, có mảng | q39 |
| [Polito, Control Flow](https://staff.polito.it/silvano.rivoira/FormalLanguagesCompilers/Homeworks/IntermediateCodeGenerationControlFlow.htm), 5 câu | đề, **không có đáp án**; một hình trích bị vỡ | Nhãn của biểu thức logic lồng nhau; đích nhảy trong `while` lồng `if` | q31, q36 |
| Western Ontario CS447, [final 2003 bài 6](https://csd.uwo.ca/~mmorenom/CS447/Quizzes/Final-2003.html/node7.html), [final 2004 bài 5](https://csd.uwo.ca/~mmorenom/CS447/Quizzes/Final-13-04-2004.html/node6.html) | đề; **không có đáp án**: ảnh đáp án 2003 chỉ là khung trống, 2004 để trống | Viết ĐNTCP cho `for (s1; e; s2) s3` và `repeat … until` | q38, tl5 |
| Oslo INF5110 2022, series 5 bài 1 (dòng B10-06, đợt Bài 10) | như ghi ở đợt Bài 10 | Đổi biểu thức sang hậu tố | q37 |
| Không có nguồn | | Dạng bài thường gặp, do Claude soạn | q33, q34, q40, tl6 |

**Không đọc được:** GATE Overflow (403), UMD CMSC430 (403), IIT Kharagpur (hết giờ), EPFL "break statements" (đã chuyển trang). Không tìm thấy đề tiếng Việt có lời giải. Nguồn mới đã tải vào [refs/ch11-nang-cao/](../refs/ch11-nang-cao/README.md).

## 1. Vì sao quiz hiện tại còn dễ
Đã đọc nội dung câu thật trong `web/data/ch11.js`, danh sách câu của [ch12.md](ch12.md) và [ch13.md](ch13.md), và xem ảnh các trang 7–10, 15–26 của slide.

| Dạng đề ngoài | Bài 11 hiện có | Còn thiếu |
|---|---|---|
| Nhãn của biểu thức logic lồng nhau | q21, q22: một tầng `not` hoặc `or` | `not` lồng `not` qua `or`, `and`: nhãn đảo hai lần |
| Đếm lệnh thực sự chạy khi nhảy tắt | q27: chỉ một ca chia cho 0 | Đếm theo từng bộ dữ liệu |
| Lời gọi hàm lồng nhau | q17: một lời gọi | Thứ tự `param` khi đối số lại là lời gọi |
| Đổi chỗ lệnh trong ba cách lưu | q10, q11: hỏi vì sao khó | **Làm** phép đổi chỗ và sửa bảng |
| Địa chỉ mảng hai chiều | không | Toàn bộ |
| Đọc ngược mã ra câu lệnh nguồn | không | Toàn bộ |
| Hậu tố | q02: chỉ nhớ tên | Viết hậu tố, độ sâu ngăn xếp |
| Viết ĐNTCP cho cấu trúc mới | q30: `repeat`, tl4: `if-then` | `for` kiểu C; `break`, `continue` |
| Gán giá trị logic vào biến | q20: chỉ cách dùng số | So hai cách trên cùng một lệnh gán |
| Hậu quả của luật sai | q29: tìm lỗi trong **mã** | Đoán chương trình nào hỏng khi **luật** sai |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Trang |
|---|---|---|---|
| MT1b | Đổi biểu thức sang hậu tố và tính độ sâu ngăn xếp (**mở rộng**: slide chỉ nêu tên dạng này) | Vận dụng | 4 |
| MT2b | Dịch lời gọi hàm lồng nhau; tính địa chỉ mảng hai chiều (**phần mảng là mở rộng**) | Vận dụng | 7–8 |
| MT4b | Đổi thứ tự lệnh trên bộ ba và bộ ba gián tiếp | Vận dụng | 13–15 |
| MT6b | Truyền nhãn qua nhiều tầng `not`, `or`, `and`; đếm lệnh chạy | Vận dụng | 18, 24–25 |
| MT6c | So sánh hai cách dịch khi cần **giá trị** logic (**mở rộng**: kết hợp tr.19–20 với tr.22–25) | Phân tích | 19–25 |
| MT7b | Đọc ngược mã; dự đoán hậu quả của một luật sai | Phân tích | 22–25 |
| MT7c | Viết ĐNTCP cho `for`, `break`, `continue` (**mở rộng**) | Sáng tạo | 21–23 |

## 3. Phân bố
10 câu trắc nghiệm (q31–q40) + 2 tự luận (tl5, tl6).

| Mức | Số câu mới | Câu | Bài 11 sau bổ sung |
|---|---|---|---|
| 1 Nhớ | 0 | | 6 |
| 2 Hiểu | 0 | | 9 |
| 3 Vận dụng | 7 | q31–q37 | 17 |
| 4 Vận dụng cao | 3 | q38–q40 | 8 |
| Tự luận | 2 | tl5, tl6 | 6 |

Tổng sau bổ sung: 40 câu trắc nghiệm + 6 tự luận. Loại câu: 5 `table` (q31, q32, q34, q37, q40; đều `mode: text`), 1 `multi` (q33), 1 `cloze` (q35), 1 `single` (q36), 2 `scenario` (q38, q39).

**Quy ước dịch dùng chung, ghi trong đề khi cần:** mỗi phép so sánh sinh đúng hai lệnh `if … goto B.true` và `goto B.false` (tr.25), không bỏ lệnh `goto` thừa.

## 4. Danh sách câu

### Mức 3 – Vận dụng (7)

**q31 · MT6b · table · tr.24–25** — Theo dạng Polito câu 1, Toronto 2012 bài 2.
`B = not (x < y or not (p = q and r > s))`, `B.true = LT`, `B.false = LF`. `L1` là nhãn mới đặt trước vế phải của `or`, `L2` là nhãn mới đặt trước vế phải của `and`. Điền nhãn `.true`, `.false` của từng phép so sánh:

| Nút | `.true` | `.false` | Bẫy |
|---|---|---|---|
| `x < y` | `LF` | `L1` | `LT` (quên `not` ngoài cùng) |
| `p = q` | `L2` | `LF` | `.false = LT` (chỉ đảo một lần) |
| `r > s` | `LT` | `LF` | `LF`, `LT` (chỉ đảo một lần) |

`explanation`: `B` tương đương `x >= y and p = q and r > s`; hai lần `not` triệt tiêu ở nhánh trong.

**q32 · MT6b · table · tr.18, 24–25** — Theo dạng Toronto 2010 bài 6 và 2012 bài 2 (lời giải 2012 ghi nhiều sinh viên sai ngay ở bước ưu tiên toán tử).
`B = a < b and c < d or not (e < f) and g < h`, `B.true = LT`, `B.false = LF`, dịch bằng nhảy tắt. Với `b = d = f = h = 5`, điền **số lệnh `if` được thực hiện** và nhãn cuối cùng nhảy tới:

| `a, c, e, g` | Số lệnh `if` | Tới | Vết |
|---|---|---|---|
| `1, 2, 1, 1` | `2` | `LT` | `a<b` đúng, `c<d` đúng |
| `7, 1, 7, 1` | `3` | `LT` | `a<b` sai, sang `e<f` sai, `g<h` đúng |
| `1, 7, 1, 1` | `3` | `LF` | `c<d` sai, `e<f` đúng nên vế phải sai |
| `1, 7, 7, 9` | `4` | `LF` | chạy hết |

Bẫy: luôn điền `4` (tính hết như cách dùng số); cho `or` ưu tiên hơn `and` thì hàng 2 thành `1`, `LF`.

**q33 · MT2b · multi, `partial` · tr.8** — Do Claude soạn. Dịch `x := f(a[i], g(y)) - 1`. Đề nêu quy tắc: `call p, n` lấy đúng `n` lệnh `param` **gần nhất chưa dùng**, theo thứ tự đã đưa vào; `g` không làm đổi `a`, `i`. Chọn mọi dãy đúng (mỗi dãy kết thúc bằng `t4 := t3 - 1` · `x := t4`, trừ khi ghi khác):
- (a) ✓ `t1 := a[i]` · `param y` · `t2 := call g, 1` · `param t1` · `param t2` · `t3 := call f, 2`
- (b) ✓ `t1 := a[i]` · `param t1` · `param y` · `t2 := call g, 1` · `param t2` · `t3 := call f, 2`: `call g, 1` chỉ lấy `param y`, còn `param t1` chờ `f`.
- (c) ✗ `t1 := a[i]` · `param y` · `param t1` · `t2 := call g, 1` · `param t2` · `t3 := call f, 2`: `g` nhận `t1`, `f` nhận `y`.
- (d) ✗ `t1 := a[i]` · `param t1` · `param y` · `t2 := call g, 1` · `t3 := call f, 2`: thiếu `param t2`.
- (e) ✗ `param a[i]` · `param y` · `t1 := call g, 1` · `param t1` · `t2 := call f, 2` · `t3 := t2 - 1` · `x := t3`: `param` chỉ nhận một địa chỉ; `a[i]` phải lấy bằng lệnh `x := y[i]` riêng.

**q34 · MT4b · table · tr.13–15** — Do Claude soạn. Lệnh `x := (a + b) * c / (d - e)`:
```
(0) t1 := a + b    (1) t2 := t1 * c    (2) t3 := d - e    (3) t4 := t2 / t3    (4) x := t4
```
Bộ tối ưu đưa lệnh `(2)` lên **đầu**, các lệnh khác giữ thứ tự. Cột 1–2: bảng **bộ ba** được viết lại, đánh số lại từ `(0)`. Cột 3: bảng con trỏ của **bộ ba gián tiếp**, biết lúc đầu nó là `(10) … (14)` ứng với lệnh `(0) … (4)`.

| Dòng mới | op (cho sẵn) | arg1 | arg2 | Con trỏ |
|---|---|---|---|---|
| (0) | `-` | `d` (cho sẵn) | `e` (cho sẵn) | `(12)` |
| (1) | `+` | `a` (cho sẵn) | `b` (cho sẵn) | `(10)` |
| (2) | `*` | `(1)` | `c` (cho sẵn) | `(11)` |
| (3) | `/` | `(2)` | `(0)` | `(13)` |
| (4) | `:=` | `x` (cho sẵn) | `(3)` | `(14)` |

Bẫy: đổi chỗ dòng nhưng giữ số cũ trong ngoặc, nên `*` lấy `d - e` thay cho `a + b`. `explanation`: bộ ba phải sửa nội dung 2 dòng; bộ ba gián tiếp giữ nguyên cả 5 bộ ba, chỉ đổi thứ tự con trỏ; bộ bốn cũng chỉ đổi thứ tự dòng.

**q35 · MT2b · cloze · tr.8 (mở rộng ngoài slide)** — Theo công thức địa chỉ mảng ở Toronto 2012 bài 5, giảm còn hai chiều. `M : array[1..10, 1..20]`, lưu **theo hàng**, mỗi phần tử 4 byte; `M[t]` lấy phần tử cách đầu mảng `t` byte. Dịch `x := M[i, j]`:
```
t1 := i * {{b1}}
t2 := t1 + j
t3 := t2 * {{b2}}
t4 := t3 - {{b3}}
x := {{b4}}
```
`choices`: b1 = 10, **20**, 80; b2 = **4**, 20, 80; b3 = 4, 80, **84**; b4 = `M[t3]`, **`M[t4]`**, `t4`. Bẫy: nhân với số hàng (10); quên chỉ số bắt đầu từ 1 ở một chiều (80 hoặc 4). `explanation`: `((i-1)*20 + (j-1))*4 = (i*20 + j)*4 - 84`; `M[3, 5]` ở độ lệch 176.

**q36 · MT7b · single · tr.22–25** — Theo tinh thần Polito câu 3, 5 (đi từ mã về cấu trúc).
```
L1: if x > 0 goto L2
    goto L0
L2: if x >= y goto L3
    goto L4
L3: t1 := x - y
    x := t1
    goto L1
L4: if y > z goto L5
    goto L1
L5: t2 := y - 1
    y := t2
    goto L1
L0:
```
Mã trên sinh theo ĐNTCP tr.22–25 từ câu lệnh nào?
- ✓ `while x > 0 do if x >= y then x := x - y else if y > z then y := y - 1`
- ✗ `while x > 0 do begin if x >= y then x := x - y; if y > z then y := y - 1 end`: khi đó sau `L3` phải sang phép kiểm `y > z`, không về `L1`.
- ✗ `while x > 0 do if x >= y then x := x - y else y := y - 1`: thiếu phép kiểm `y > z`.
- ✗ `while x > 0 do if x >= y and y > z then begin x := x - y; y := y - 1 end`: khi `x >= y` sai phải về `L1`, không sang `L4`.

**q37 · MT1b · table · tr.4 (mở rộng ngoài slide)** — Theo dạng Oslo series 5 bài 1. Viết hậu tố (các ký hiệu cách nhau một dấu cách) và số ô ngăn xếp **nhiều nhất** cần khi tính: gặp tên thì đẩy vào, gặp phép toán thì lấy ra hai giá trị và đẩy kết quả.

| Biểu thức | Hậu tố | Số ô | Bẫy |
|---|---|---|---|
| `a - b - c` | `a b - c -` | `2` | `a b c - -` (kết hợp phải) |
| `a - (b - c)` | `a b c - -` | `3` | ghi cả dấu ngoặc |
| `a * (b + c) - d / e` | `a b c + * d e / -` | `3` | `5` (đếm số tên) |
| `a - (b - (c - d))` | `a b c d - - -` | `4` | `2` |

### Mức 4 – Vận dụng cao (3)

**q38 · MT7c · scenario, 4 ý · tr.21–23 (mở rộng ngoài slide)** — Theo Western Ontario 2003 bài 6 và Toronto 2010 bài 1b. `S → for (S₁; B; S₂) S₃` có nghĩa: chạy `S₁` một lần; chừng nào `B` đúng thì chạy `S₃` rồi `S₂`. Đặt `begin`, `B.true`, `S₃.next` là ba nhãn mới; `B.false = S.next`; `S₁.next = S₂.next = begin`.
- (a) `S.code` nào đúng? ✓ `S₁.code || label(begin) || B.code || label(B.true) || S₃.code || label(S₃.next) || S₂.code || gen('goto' begin)`. Nhiễu: đổi chỗ `S₂.code` và `S₃.code` (`i` tăng trước khi dùng); `gen('goto' S₃.next)` ở cuối (không kiểm lại `B`, lặp mãi); `label(begin)` đứng trước `S₁.code` (khởi tạo lại mỗi vòng).
- (b) Bạn A bỏ nhãn `S₃.next` và đặt `S₃.next = begin` như thân của `while`. Chạy `for (i := 0; i < 5; i := i + 1) if i <> 2 then s := s + i` với `s = 0` thì sao? ✓ Lặp mãi với `i = 2`, `s = 1`. Nhiễu: dừng, `s = 8` (không ảnh hưởng); dừng ngay khi `i = 2`, `s = 1`; dừng, `s = 10`.
- (c) Bộ dịch một lượt xuất mã theo đúng thứ tự đọc `S₁, B, S₂, S₃`:
  `S₁.code || L1: B.code || L2: S₂.code || goto L1 || L3: S₃.code || goto L2`. Chọn `(B.true, S₃.next)`. ✓ `(L3, L2)`. Nhiễu: `(L2, L3)`; `(L3, L1)` (bỏ qua `S₂`); `(L2, L1)`.
- (d) Khi `S₂`, `S₃` là lệnh gán, mỗi vòng lặp ở cách (c) chạy nhiều hơn cách (a) mấy lệnh? ✓ 1. Nhiễu: 0; 2; tùy số vòng lặp.

**q39 · MT6c · scenario, 3 ý · tr.19–25 (mở rộng ngoài slide)** — Theo dạng Toronto 2015 bài 6. Lệnh gán biến logic `S → id := B`, giá trị 1 hoặc 0.
- (a) Dịch bằng nhảy tắt, luật nào đúng? ✓ `B.true = newlabel(); B.false = newlabel(); S.code = B.code || label(B.true) || gen(id ':=' 1) || gen('goto' S.next) || label(B.false) || gen(id ':=' 0)`. Nhiễu: thiếu `gen('goto' S.next)` (luôn được 0); gán 0 ở `B.true` và 1 ở `B.false` (đảo giá trị); `B.true = B.false = S.next` (không lệnh gán nào chạy).
- (b) `table`, `mode: text`. `flag := p < q or r < s`. **Cách số**: theo tr.20, kết quả ở biến tạm rồi `flag := t3`. **Cách nhảy**: theo luật đúng ở (a).

| | Cách số | Cách nhảy |
|---|---|---|
| Số lệnh sinh ra | `10` | `7` |
| Số lệnh chạy khi `p < q` đúng, `r < s` sai | `7` | `3` |
| Số lệnh chạy khi cả hai sai | `8` | `5` |

- (c) `f := g or h` với `g`, `h` là biến logic. Cách số: `B → id` chỉ đặt `B.place = id.place`. Cách nhảy: `B → id` sinh `if id = 1 goto B.true` và `goto B.false`. Số lệnh sinh ra? ✓ cách số 2, cách nhảy 7. Nhiễu: 10 và 7; 7 và 2; 2 và 4.

`explanation`: cách nhảy lợi khi có phép so sánh, cách số lợi khi toán hạng đã là giá trị logic.

**q40 · MT7b · table · tr.23, 25** — Do Claude soạn. Ba bản sửa sai của ĐNTCP, mỗi bản sai **một** chỗ, các luật khác đúng:
- `M1`: ở `S → while B do S₁`, đặt `S₁.next = S.next`.
- `M2`: ở `S → S₁ S₂`, đặt `S₁.next = S.next`, không tạo nhãn giữa hai lệnh.
- `M3`: ở `B → B₁ or B₂`, đặt `B₁.false = B.false`.

Mỗi bản làm hỏng ít nhất một chương trình. Điền: `OK` (kết quả đúng), `SAI` (dừng nhưng kết quả sai), `LAP` (lặp mãi).

| Chương trình (giá trị đầu) | M1 | M2 | M3 |
|---|---|---|---|
| T1: `while i < 4 do begin i := i + 1; if i > 2 then s := s + i end` (`i = 0, s = 0`) | `SAI` | `OK` | `OK` |
| T2: `if a < b then x := 1; y := 2` (`a = 5, b = 3, x = 0, y = 0`) | `OK` | `SAI` | `OK` |
| T3: `if a < b or c < d then x := 1 else x := 2` (`a = 5, b = 3, c = 1, d = 4`) | `OK` | `OK` | `SAI` |
| T4: `while i < 3 or j < 3 do begin if i < 3 then i := i + 1; j := j + 1 end` (`i = 1, j = 0`) | `OK` | `LAP` | `SAI` |

Vết: T1 với M1 thoát ngay khi `i = 1` (`if` sai nhảy ra `S.next`), `s = 0` thay vì 7. T1 với M2 vẫn đúng vì lệnh đầu là phép gán, không nhảy. T4 với M2: khi `i = 3`, `if` sai nhảy về đầu vòng, `j` không tăng nữa. T4 với M3: khi `i = 3` thoát luôn, `j = 2` thay vì 3.
Bẫy: tưởng M1 hỏng mọi vòng `while` (T4 đúng, vì `goto begin` ở cuối thân vẫn còn); tưởng M2 hỏng mọi chuỗi lệnh. M3 là hậu quả của việc nhầm `B₁.false` với `B.false`, gần chỗ in sai ở tr.25.

### Tự luận (2)

**tl5 · MT7c · tr.21–25 (mở rộng ngoài slide)** — Phát triển từ Western Ontario 2004 bài 5. Thêm `break` và `continue` vào ngôn ngữ:
```
S → while B do S₁ | repeat S₁ until B | if B then S₁ | S₁ ; S₂ | break | continue | id := E
```
`break` thoát vòng lặp trong cùng bao quanh nó; `continue` bỏ phần còn lại của thân và chuyển tới lần **kiểm điều kiện** kế tiếp.
(1) Thêm thuộc tính cho `S`, ghi loại, và viết luật cho mọi sản xuất trên (trừ `id := E`). (2) Dịch đoạn dưới với `S.next = L0`. (3) Cho `i = 0, x = 1`, tính `i, x` khi kết thúc; nếu ở `repeat` đặt nhầm đích của `continue` là đầu thân thì được gì? (4) Phát hiện `break` nằm ngoài mọi vòng lặp bằng cách nào?
```
repeat
  i := i + 1;  if i = 5 then continue;  if x > 9 then break;  x := x + i
until i >= 5
```
Lời giải mẫu (viết `S.brk`, `S.cont`; `P → S` đặt cả hai là `nil`):
```
while B do S₁     begin = newlabel(); B.true = newlabel(); B.false = S.next; S₁.next = begin;
                  S₁.brk = S.next; S₁.cont = begin;
                  S.code = label(begin) || B.code || label(B.true) || S₁.code || gen('goto' begin)
repeat S₁ until B begin = newlabel(); S₁.next = newlabel(); B.true = S.next; B.false = begin;
                  S₁.brk = S.next; S₁.cont = S₁.next;
                  S.code = label(begin) || S₁.code || label(S₁.next) || B.code
if B then S₁      như tl4, thêm S₁.brk = S.brk; S₁.cont = S.cont
S₁ ; S₂           như tr.23, thêm S₁.brk = S₂.brk = S.brk; S₁.cont = S₂.cont = S.cont
break             S.code = gen('goto' S.brk)
continue          S.code = gen('goto' S.cont)
```
```
L1: t1 := i + 1
    i := t1
    if i = 5 goto L3
    goto L4
L3: goto L2
L4: if x > 9 goto L5
    goto L6
L5: goto L0
L6: t2 := x + i
    x := t2
L2: if i >= 5 goto L0
    goto L1
L0:
```

| Ý | Điểm | Cần có | Cũng chấp nhận | Sai hay gặp |
|---|---|---|---|---|
| (1) | 4 | Hai thuộc tính **kế thừa**; đổi ở hai vòng lặp (2 điểm), truyền nguyên qua `if` và chuỗi lệnh (1 điểm), luật `break`, `continue` (1 điểm) | Ngăn xếp nhãn toàn cục, đẩy khi vào vòng lặp và lấy ra khi hết thân | `break` dùng `S.next` của chính nó: nhãn đó chỉ là lệnh kế tiếp; quên truyền qua `if` |
| (2) | 3 | 12 lệnh, `continue` tới `L2`, `break` tới `L0` | Tên nhãn khác; bỏ bước nhảy trung gian `L3: goto L2` nếu nói rõ đã tối ưu | Thêm nhãn sau `until` khác `L0` |
| (3) | 2 | Đúng: `i = 5, x = 11`. Đặt nhầm: `i = 6, x = 11` | | Cho rằng hai cách như nhau |
| (4) | 1 | `S.brk = nil` tại `break` thì báo lỗi ngữ nghĩa | Đếm độ sâu vòng lặp; ngăn xếp nhãn rỗng | Để lúc chạy mới phát hiện |

**tl6 · MT6b, MT2b · tr.8, 22–26** — Do Claude soạn, kiểu đề cuối kỳ.
```
while i <= n and a[i] <> k do
  if a[i] < 0 or a[i] > m then i := i + 2
  else begin s := s + a[i]; i := i + 1 end
```
(1) Sinh mã ba địa chỉ theo ĐNTCP với `S.next = L0`; mỗi lần gặp `a[i]` sinh một biến tạm mới. (2) Mã có bao nhiêu lệnh, bao nhiêu biến tạm? (3) Cho `a[1..6] = 3, -1, 9, 5, 4, 7`; `n = 6, k = 7, m = 8, i = 1, s = 0`. Tính `s`, `i` khi dừng và số lệnh `if` đã thực hiện. (4) Vì sao `t1 := a[i]` phải đứng sau nhãn của vế phải `and`, không đưa lên đầu vòng lặp?

Lời giải mẫu:
```
L1: if i <= n goto L2          L4: t4 := i + 2
    goto L0                        i := t4
L2: t1 := a[i]                     goto L1
    if t1 <> k goto L3         L6: t5 := a[i]
    goto L0                        t6 := s + t5
L3: t2 := a[i]                     s := t6
    if t2 < 0 goto L4          L7: t7 := i + 1
    goto L5                        i := t7
L5: t3 := a[i]                     goto L1
    if t3 > m goto L4          L0:
    goto L6
```

| Ý | Điểm | Cần có | Cũng chấp nhận | Sai hay gặp |
|---|---|---|---|---|
| (1) | 5 | Điều kiện `while` (1,5), điều kiện `or` (1,5), hai nhánh và các `goto L1` (2) | Tên nhãn khác; bỏ `L7` vì không lệnh nào nhảy tới | `if a[i] < 0 goto …` (không phải lệnh ba địa chỉ); `t2 < 0` sai thì nhảy thẳng sang nhánh `else` |
| (2) | 1 | 20 lệnh, 7 biến tạm | Số khác nếu khớp với mã ở ý (1) và mã đó đúng | Đếm nhãn như lệnh |
| (3) | 3 | `s = 12`, `i = 6`, 17 lệnh `if` (mỗi số 1 điểm) | | Đếm cả lệnh `goto`; tính 5 lệnh `if` hoặc đủ 4 lệnh cho mọi vòng (bỏ qua nhảy tắt và lần kiểm cuối) |
| (4) | 1 | Khi `i = n + 1`, `a[i]` ra ngoài mảng; nhảy tắt bảo đảm chỉ đọc khi `i <= n` | Nêu ví dụ cụ thể | Chỉ nói "cho nhanh" |

Vết ý (3), số lệnh `if` theo từng `i`: `i = 1`: 4, `i = 2`: 3, `i = 4`: 4, `i = 5`: 4, `i = 6`: 2.

## 5. Ngân hàng nhiễu mới
| Chủ đề | Hiểu sai | Câu bắt |
|---|---|---|
| Nhảy tắt | Hai tầng `not` chỉ đảo nhãn một lần; mọi phép so sánh đều được chạy | q31, q32 |
| Lời gọi hàm | `param` của lời gọi trong lẫn với lời gọi ngoài, hoặc phải tính hết đối số rồi mới được phát `param` | q33 |
| Bộ ba | Đổi chỗ dòng mà không sửa số tham chiếu; bộ ba gián tiếp cũng phải sửa nội dung | q34 |
| Mảng hai chiều | Nhân với số hàng; quên cận dưới bằng 1 | q35 |
| Hậu tố | Độ sâu ngăn xếp bằng số toán hạng; bỏ ngoặc làm đổi kết hợp | q37 |
| Cấu trúc lặp | Thân của `for` dùng `next = begin` như `while`; `continue` luôn về đầu vòng lặp | q38, tl5 |
| Giá trị logic | Nhảy tắt luôn ngắn hơn cách dùng số | q39 |
| Luật sai | Một luật sai thì mọi chương trình dùng cấu trúc đó đều hỏng | q40 |

## 6. Kiểm đáp án
Script: mục 6 của [web/tools/check-ch11.js](../web/tools/check-ch11.js) (`node web/tools/check-ch11.js`). Script có bộ dịch theo ĐNTCP tr.16, 20, 22–25 và máy chạy mã ba địa chỉ. Bản nháp chạy 42/42 đúng, đã gộp vào `check-ch11.js` và thêm phần so đáp án, mã trong đề và mã trong lời giải của file dữ liệu với kết quả tính. Chạy ngày 22/12/2026: đạt toàn bộ.

| Câu | Đã kiểm |
|---|---|
| q31, q32 | Nhãn lấy từ bộ dịch; q31 đúng trên 8 tổ hợp chân trị; q32 đếm lệnh `if` khi chạy, và chạy cả cách hiểu sai độ ưu tiên |
| q33 | Mô phỏng ngăn xếp `param` cho cả 5 dãy |
| q34 | Đánh số lại tự động, tính `x` trước và sau; phương án giữ số cũ cho kết quả khác |
| q35 | Chỉ 1 trong 27 bộ lựa chọn b1–b3 đúng trên cả 200 phần tử |
| q36 | Dịch phương án đúng ra đúng mã trong đề; 3 nhiễu cho kết quả khác |
| q37 | Sinh hậu tố và đo độ sâu |
| q38, q39 | Chạy mọi phương án của q38(a), (c) và q39(a); đếm lệnh cho q38(d), q39(b) |
| q40 | 4 chương trình × (bản gốc + 3 bản sai) |
| tl5, tl6 | Dịch và chạy; tl6 khớp chương trình nguồn trên 42 bộ dữ liệu |

**Giới hạn:** q39(c) đếm bằng tay từ mẫu mã. `LAP` nghĩa là quá 3000 bước; T4 với M2 và q38(b) đã lập luận thêm là trạng thái lặp lại y nguyên. Các con số ở cột "Bẫy" tính tay, trừ hàng 2 của q32. tl5(4), tl6(4) là lập luận.

## 7. Cách hiển thị
- Giữ quy ước [ch11.md](ch11.md) mục 9. Ô gõ tay chỉ dùng số, nhãn, tham chiếu `(n)` hoặc mã ngắn. Hậu tố ở q37: `mode: text` bỏ qua khoảng trắng thừa nhưng **cần** dấu cách giữa các ký hiệu, đề phải nói rõ.
- `choices` của q35 có `M[t3]`, `M[t4]`; chỉ số dưới viết Unicode.
- Thẻ `tags` mới: `goi-ham-long-nhau` (q33), `mang-hai-chieu` (q35), `doc-nguoc-ma` (q36), `thiet-ke-dntcp` (q38, tl5), `gia-tri-logic` (q39). q37 dùng thẻ sẵn có `hau-to-ba-lan`.

## 8. Quyết định của bạn (22/12/2026: duyệt cả ba)
1. **Nội dung vượt slide:** q35 (mảng hai chiều), q37 (hậu tố), q38 (`for`), q39 (gán giá trị logic), tl5 (`break`, `continue`). Đề xuất: giữ, gắn nhãn "mở rộng ngoài slide"; dạng này đã có tiền lệ ở q30. **Duyệt: giữ cả năm.**
2. **Tải nguồn về `refs/ch11-nang-cao/`:** Toronto 2012 (lời giải), Polito, hai trang Western Ontario. **Duyệt: đã tải**, thêm đề Toronto 2012.
3. **q33 chấm `partial`** như các câu multi khác của bài. **Duyệt.**

## 9. Lịch sử sửa
| Bản | Ngày | Nội dung |
|---|---|---|
| 1 | 22/12/2026 | Bản đầu: 10 câu trắc nghiệm, 2 tự luận |
| 2 | 22/12/2026 | Tự rà soát (mục 10). Các lỗi nặng được sửa trước khi trình bạn lần đầu, nên không có đáp án nào bạn từng xem bị đổi |
| 3 | 22/12/2026 | Bạn duyệt. Viết nội dung, gộp script kiểm, tải nguồn. Đề q32, q39 và tl6 ghi quy ước hai lệnh cho mỗi phép so sánh (L2). Không đổi đáp án đúng nào |

## 10. Kết quả rà soát (bản 2)
Theo mục "Rà soát đề…" của [AGENTS.md](../AGENTS.md), dùng khung `assessment-validity-checker` và `coverage-audit`. Claude tự rà bài của mình, chưa có người thứ hai đọc.

**Độ hiệu lực:** mọi câu đòi dịch, chạy hoặc lập luận trên ví dụ mới, không trả lời được bằng nhớ slide. Nguy cơ đo lệch: q32, q40 và tl6(3) đòi chạy tay nhiều bước nên một phần đo tính cẩn thận; q33 và q37 phụ thuộc quy tắc nêu trong đề nên một phần đo khả năng đọc đề.

### Nặng
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| N1 | q36 | Bản nháp dùng `if x > y`: `x` không bao giờ về 0, nên mọi phương án đều lặp mãi và không phân biệt được bằng kết quả chạy | Đổi thành `x >= y`; script xác nhận 3 nhiễu khác đáp án | Đã sửa |
| N2 | q33 | Mơ hồ: (b) đúng hay sai tùy cách hiểu `call p, n` | Đề nêu quy tắc lấy `n` `param` gần nhất | Đã sửa |
| N3 | q38(c) | Ý hỏi cả `S₂.next`, nhưng khi `S₂` là lệnh gán thì nhãn này không ảnh hưởng, nên có hai đáp án chạy đúng | Chỉ hỏi cặp `(B.true, S₃.next)` | Đã sửa |
| N4 | tl5 | "`continue` về đầu vòng lặp" có hai nghĩa ở `repeat` | Đề định nghĩa: tới lần kiểm điều kiện kế tiếp | Đã sửa |

Không thấy trùng câu cũ. Gần nhất: q38 với q30 (cùng dạng thiết kế luật, khác cấu trúc và bẫy); tl6 với tl3 (cùng `while` chứa `if-else`, tl6 thêm mảng, `and` ở điều kiện lặp và phần chạy đếm lệnh); q40 với q29 (q29 tìm lỗi trong mã).

### Vừa
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| V1 | q40 | `OK` chiếm 7/12 ô, điền toàn `OK` được 58% | Đề nói mỗi bản làm hỏng ít nhất một chương trình | Đã sửa |
| V2 | q38 | Đề và (a) có nhãn `S₃.next` riêng, gợi ý rằng bạn A ở (b) sai | Giữ: (b) vẫn phải tính ra hậu quả cụ thể; có nhiễu "không ảnh hưởng" | Giữ, báo bạn biết |
| V3 | q38, tl5 | Nắm được bẫy `next` ở q38(b) giúp làm tl5(3) | Giữ: khác cấu trúc, chỉ chuyển được nguyên tắc | Giữ |
| V4 | q35, q37, q38, q39, tl5 | Nội dung ngoài slide | Đều ở mức 3–4, có nhãn | Bạn duyệt giữ |

### Nhẹ
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| L1 | q34 | Gần chủ đề tối ưu của Bài 12 | Chỉ hỏi cách biểu diễn, không hỏi vì sao được đổi chỗ | Giữ |
| L2 | q32, q39 | Số lệnh phụ thuộc việc có bỏ `goto` thừa hay không | Đề ghi quy ước ở mục 3 | Đã sửa |
