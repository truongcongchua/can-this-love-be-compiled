# Blueprint bổ sung Bài 13 – Câu khó về sinh mã đích

Trạng thái: **ĐÃ DUYỆT** (22/12/2026, bản 3). Nội dung viết tại `web/data/ch13.js` (q27–q38, tl5, tl6).
Bổ sung cho [ch13.md](ch13.md) (đã duyệt: q01–q26, tl1–tl4). Câu hỏi do Claude soạn theo dạng đề của nguồn; chỗ vượt slide ghi "mở rộng ngoài slide". Đây không phải thông tin chính thức của môn học.

---

## 0. Nguồn và mức độ tin cậy
Tìm và đọc ngày 22/12/2026. Đối chiếu toàn môn: dòng B13-01 đến B13-16 của [nguon-ngoai-coverage.md](nguon-ngoai-coverage.md). **Không đề nào trong bảng có lời giải**, nên mọi đáp án lấy từ script (mục 6).

| Nguồn | Đọc được | Dạng lấy | Dùng cho |
|---|---|---|---|
| Cambridge Tripos, [2006 P6 Q6](https://www.cl.cam.ac.uk/teaching/exams/pastpapers/y2006p6q6.pdf) | toàn văn | Mã cho `f(1,2) * f(3, f(4,5))` | q34 |
| Cambridge Tripos, [2014 P3 Q4](https://www.cl.cam.ac.uk/teaching/exams/pastpapers/y2014p3q4.pdf) | toàn văn | Vẽ ngăn xếp có static link khi hàm lồng gọi nhau | q38, tl5 |
| [UTA CSE 3302, notes 10](https://ranger.uta.edu/~weems/NOTES3302/NEWNOTES/notes10.pdf) | toàn văn, có vết chạy mẫu | Thủ tục lồng gọi ngược lên cấp ngoài | q32 |
| [Stanford CS143, final 2025](https://web.stanford.edu/class/cs143/finals/final-2025.pdf), bài 2a | toàn văn | Từ mã đích suy ra cấu trúc nguồn | q27 |
| Toronto CSC488, final 2010 (`refs/ch08-nang-cao/`), bài 1b và 6 | toàn văn | Khuôn mã `for` theo danh sách; mã cho `and`, `or` | q35, tl6 |
| Oslo INF5110, đề cũ (`refs/Oslo INF5110/examcollection-older.pdf`), 2011 bài 13a; 2012 bài 15 | toàn văn | Kiểm tra tính hợp lệ của P-code; ngăn xếp có access link | q31, q37, tl5 |
| Không có nguồn | | Do Claude soạn từ slide | q28, q29, q30, q33, q36 |

Đọc nhưng không dùng: Cambridge 2011 P3 Q4, 2016 P3 Q4, 2018 P4 Q4 (phần lớn ngoài slide), UCF COP3402 recitation 2 (dạng đã có ở tl3, tl4). **Không đọc được:** UCF COP3402 final 2023 (403). Không tìm thấy đề IT3323 hay đề tiếng Việt cùng dạng.

Bốn nguồn mới đã dùng (Cambridge 2006, 2014; UTA; Stanford) lưu ở [refs/ch13-nang-cao/](../refs/ch13-nang-cao/README.md).

## 1. Vì sao quiz hiện tại còn dễ
Đã đọc nội dung câu thật trong `web/data/ch13.js`.

| Dạng đề | Bài 13 hiện có | Còn thiếu |
|---|---|---|
| Đọc mã đích, suy ra lệnh nguồn | Chỉ chiều xuôi (q17, q18, tl1) | Chiều ngược |
| Truyền tham số | q21: biến cục bộ của `Main`; q20: dùng tham số trong thân | **Chuyển tiếp** tham số cho chương trình con khác, từ cấp sâu hơn |
| `For` | q11, q19: thân không đụng tới `v` và cận | `<code of exp2>` nằm trong vòng lặp nên cận được tính lại |
| Thứ tự tính | q23: thứ tự phép trừ | Hàm có tác dụng phụ lên biến toàn cục |
| Cân bằng ngăn xếp | q19: một phương án nhiễu | Kiểm một đoạn mã theo mọi đường đi; hậu quả khi mất cân bằng |
| `SL`, `DL` | q24, tl4: đệ quy trực tiếp nên mọi `SL` bằng nhau | Thủ tục ngoài có **hai** bản hoạt động; suy ngược cấu trúc từ ngăn xếp |
| Lời gọi lồng nhau | Mỗi lúc chỉ chuẩn bị một lời gọi | Lời gọi trong đối số của lời gọi khác |
| Mảng | q09: chỉ hỏi vì sao sinh địa chỉ trước | Mã tính địa chỉ phần tử |
| Dịch từ mã ba địa chỉ | q26(c): một lệnh nhảy | Bỏ biến tạm khi dịch (tr.34) |
| Khuôn mã mới | q26(a): sửa hai lệnh của khuôn có sẵn | Tự thiết kế khuôn |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Trang |
|---|---|---|---|
| MT1b | Dịch từ mã ba địa chỉ và quyết định khi nào bỏ được biến tạm | Phân tích | 16, 34 |
| MT2b | Xác định `B`, `DL`, `SL` khi một chương trình con có nhiều bản hoạt động; suy ngược quan hệ gọi và lồng nhau từ ngăn xếp | Vận dụng / Phân tích | 8–10, 24, 29 |
| MT3b | Kiểm tra cân bằng ngăn xếp của đoạn mã theo mọi đường đi và dự đoán hậu quả khi mất cân bằng | Vận dụng / Phân tích | 11–15, 23, 31 |
| MT4b | Dịch ngược mã đích; dự đoán kết quả khi cận `For` hoặc biến toàn cục thay đổi giữa chừng | Vận dụng | 19–23 |
| MT4c | Thiết kế khuôn sinh mã cho cấu trúc mới (**mở rộng**) | Sáng tạo | 21–23 |
| MT5b | Chuyển tiếp tham số qua nhiều cấp; tính địa chỉ phần tử mảng (**phần mảng là mở rộng**) | Vận dụng | 18, 24–26, 28 |
| MT6b | Lần vết lời gọi hàm lồng trong đối số | Phân tích | 28–31 |

## 3. Phân bố
12 câu trắc nghiệm (q27–q38) + 2 tự luận (tl5, tl6).

| Mức | Số câu mới | Câu | Bài 13 sau bổ sung |
|---|---|---|---|
| 1 Nhớ | 0 | | 5 |
| 2 Hiểu | 0 | | 9 |
| 3 Vận dụng | 7 | q27–q33 | 15 |
| 4 Vận dụng cao | 5 | q34–q38 | 9 |
| Tự luận | 2 | tl5, tl6 | 6 |

Tổng sau bổ sung: 38 câu trắc nghiệm + 6 tự luận. Loại câu: 1 `single` (q27), 6 `table` (q28–q32, q38; đều `mode: text`), 1 `cloze` (q33), 4 `scenario` (q34–q37).

## 4. Danh sách câu
Quy ước chung ghi trong đề: `CALL p,q` nhảy thẳng tới `q` như ví dụ tr.33; mọi chương trình KPL dưới đây viết mỗi biến một khai báo vì KPL không nhận `Var a, b : Integer`.

### Mức 3 – Vận dụng (7)

**q27 · MT4b · single · tr.16, 21–22** — Theo dạng Stanford 2025 bài 2a. `a` ở offset 4, `b` ở offset 5.
```
10: LV 0,4    15: LV 0,5    20: LV 0,5    25: LV 0,5
11: LV 0,5    16: GT        21: SB        26: LV 0,4
12: NE        17: FJ 24     22: ST        27: SB
13: FJ 30     18: LA 0,4    23: J 29      28: ST
14: LV 0,4    19: LV 0,4    24: LA 0,5    29: J 10
```
Đoạn mã trên được sinh từ lệnh nào?
- (a) ✓ `While a != b Do If a > b Then a := a - b Else b := b - a`
- (b) ✗ `While a != b Do Begin If a > b Then a := a - b; b := b - a End`: không có `Else` thì không có `23: J 29`.
- (c) ✗ `If a != b Then If a > b Then a := a - b Else b := b - a`: không có lệnh nhảy lùi `29: J 10`.
- (d) ✗ `While a = b Do If a > b Then a := a - b Else b := b - a`: tưởng `FJ` nhảy khi điều kiện **đúng** nên đảo `NE`.

`explanation`: đây là thuật toán tìm ước chung lớn nhất; với `a = 18, b = 12` kết thúc ở `a = b = 6`.

**q28 · MT5b · table · tr.24–26, 28–29** — Do Claude soạn.
```
Program Relay;
  Var g : Integer;
  Procedure Show(v : Integer);      Begin Call WriteI(v) End;
  Procedure Reset(Var r : Integer); Begin r := 0 End;
  Procedure Outer(Var x : Integer; y : Integer);
    Var w : Integer;
    Procedure Inner(z : Integer);
      Begin ... End;
    Begin Call Inner(1) End;
  Begin Call Outer(g, 2) End.
```
Các lời gọi dưới đây nằm trong thân `Inner`. Điền dãy lệnh sinh cho **đối số** (giữa `INT 4` và `DCT 5`), viết như `LA 0,4` hoặc `LV 0,4;LI`.

| Hàng | Đáp án | Bẫy |
|---|---|---|
| Đối số của `Call Reset(x)` | `LV 1,4` | `LA 1,4` (đưa địa chỉ của ô tham biến, không phải của `g`) |
| Đối số của `Call Show(x)` | `LV 1,4;LI` | `LV 1,4` (in ra địa chỉ) |
| Đối số của `Call Reset(y)` | `LA 1,5` | `LV 1,5` (tưởng cứ là tham số thì dùng `LV`) |
| Đối số của `Call Show(z)` | `LV 0,4` | `LV 1,4` |
| Đối số của `Call Reset(g)` | `LA 2,4` | `LA 1,4` |
| `p` trong `CALL p,q` khi gọi `Show` | `2` | `1` (tính tới `Outer`), `0` |

**q29 · MT4b · table (2 cột) · tr.23** — Do Claude soạn. Dịch đúng khuôn tr.23, trong đó `<code of exp2>` nằm sau nhãn `L1`. `d` ban đầu bằng 0. Điền số lần thân được thực hiện (`d`) và giá trị `i` ngay sau vòng lặp.

| Đoạn lệnh | `d` | `i` | Bẫy |
|---|---|---|---|
| `n := 6; For i := 1 To n Do Begin d := d + 1; n := n - 1 End` | `3` | `4` | `6`, `7` (cận chỉ tính một lần) |
| `n := 5; For i := 1 To n Do Begin d := d + 1; i := i + 1 End` | `3` | `7` | `5`, `6` (tưởng `i` không đổi được trong thân) |
| `n := 1; For i := 1 To n Do Begin d := d + 1; If n < 4 Then n := n + 2 End` | `5` | `6` | `1`, `2` (cận chỉ tính một lần) |

`explanation`: Pascal chuẩn tính cận một lần trước vòng lặp; khuôn tr.23 thì không.

**q30 · MT4b · table · tr.16, 19, 28** — Do Claude soạn.
```
Program Side;
  Var g : Integer;
  Function F(x : Integer) : Integer;
    Begin g := g + x; F := g * 2 End;
Begin g := 5; ... End.
```
Mỗi hàng thay `...` bằng một lệnh, chạy riêng từ `g = 5`. Điền số in ra theo mã sinh đúng quy tắc tr.16 và tr.19.

| Lệnh | Đáp án | Bẫy |
|---|---|---|
| `Call WriteI(g + F(1))` | `17` | `18` (dùng `g` sau khi gọi) |
| `Call WriteI(F(1) + g)` | `18` | `17` (coi phép cộng giao hoán nên như hàng trên) |
| `g := g - F(2); Call WriteI(g)` | `-9` | `-7` (lấy `g` mới là 7) |
| `Call WriteI(F(1) - F(1))` | `-2` | `0` |

**q31 · MT3b · table · tr.11–15, 31** — Theo dạng Oslo 2011 bài 13a. Mỗi đoạn mã dưới đây được cho là mã của **một câu lệnh**. Một câu lệnh hợp lệ phải trả `T` về đúng giá trị trước nó. Nhãn đếm từ đầu đoạn; đoạn kết thúc ở địa chỉ ngay sau lệnh cuối. `CALL 0,1` gọi một **hàm** một tham trị. Mã: `OK`; `DU` (mọi đường đi đều thừa ô); `THIEU` (mọi đường đi đều lấy quá số ô đã đẩy); `LECH` (hai đường đi tới cuối đoạn với `T` khác nhau).

| Đoạn mã | Đáp án | Vì sao |
|---|---|---|
| `LA 0,4; LV 0,5; CV; ML; ST` | `OK` | `a := b * b` |
| `LV 0,4; LC 1; AD; ST` | `THIEU` | Quên `LA`: `ST` lấy hai ô, chỉ còn một |
| `0: LV 0,4; 1: CV; 2: FJ 4; 3: WRI` | `LECH` | Khác 0 thì `WRI` lấy nốt ô còn lại; bằng 0 thì ô đó còn trên đỉnh |
| `INT 4; LV 0,4; DCT 5; CALL 0,1` | `DU` | `EF` để lại giá trị trả về, không ai lấy |
| `0: LV 0,4; 1: FJ 5; 2: LA 0,5; 3: LC 1; 4: ST` | `OK` | Bẫy `LECH`: `FJ` lấy một ô ở cả hai nhánh |

**q32 · MT2b · table (3 cột) · tr.8–10, 24, 29** — Theo dạng UTA notes 10.
```
Program Tree;
  Var g : Integer;
  Procedure P(n : Integer);
    Var u : Integer;
    Procedure Q(k : Integer);
      Begin u := u + k; If k > 1 Then Call P(k - 1) End;
    Begin u := n; Call Q(n); Call WriteI(u) End;
Begin Call P(2) End.
```
Khung của `Main` bắt đầu ở `s[0]`. Tại thời điểm `Q(1)` đang chạy, điền địa chỉ đầu khung (`B` khi nó chạy), `DL` và `SL`.

| Bản hoạt động | Đầu khung | `DL` | `SL` | Bẫy |
|---|---|---|---|---|
| `P(2)` | `5` | `0` | `0` | |
| `Q(2)` | `11` | `5` | `5` | Quên biến `u` trong khung `P`: đầu khung `10` |
| `P(1)` | `16` | `11` | `0` | `SL = 11` hoặc `5` (lấy theo nơi gọi) |
| `Q(1)` | `22` | `16` | `16` | `SL = 5` (trỏ về `P` đầu tiên) |

`explanation`: `Q(1)` cộng vào `u` của `P(1)`, không phải của `P(2)`; chương trình in `2` rồi `4`.

**q33 · MT5b · cloze · tr.18 (mở rộng ngoài slide)** — Do Claude soạn. Slide chỉ gọi `compileIndexes`, không ghi mã. Đề cho quy tắc: *địa chỉ phần tử = địa chỉ đầu + (chỉ số − 1) × cỡ phần tử, áp dụng lần lượt từng chiều; cỡ phần tử của một chiều là số ô của những gì một chỉ số ở chiều đó chọn ra.*
`m : Array (. 3 .) Of Array (. 4 .) Of Integer` ở offset 4, `i` ở 16, `j` ở 17, `x` ở 18. Hoàn thành mã của `x := m(. i .)(. j .)`:
```
LA 0,18
{{b1}}
LV 0,16
LC 1
SB
{{b2}}
ML
{{b3}}
LV 0,17
LC 1
SB
LC 1
ML
AD
{{b4}}
ST
```
| Ô | `choices` | Đáp án | Vì sao nhiễu sai |
|---|---|---|---|
| b1 | `LA 0,4` · `LV 0,4` · `LA 0,16` | `LA 0,4` | `LV` lấy giá trị phần tử đầu; `16` là ô của `i` |
| b2 | `LC 4` · `LC 3` · `LC 12` | `LC 4` | `3` là số hàng; `12` là cỡ cả mảng |
| b3 | `AD` · `ST` · `LI` | `AD` | Còn phải cộng vào địa chỉ đầu |
| b4 | `LI` · `CV` · `AD` | `LI` | Đang có địa chỉ, cần giá trị |

`explanation`: `m(.2.)(.3.)` nằm ở `s[10]`. Quy tắc trừ 1 là giả thiết của đề, trình biên dịch khác có thể đánh số từ 0.

### Mức 4 – Vận dụng cao (5)

**q34 · MT6b · scenario, 4 ý · tr.28–31** — Theo dạng Cambridge 2006.
```
Program Nest;
  Function F(a : Integer; b : Integer) : Integer;
    Var z : Integer;
    Begin z := a * b; F := a + z End;
Begin Call WriteI(F(1, 2) * F(3, F(4, 5))) End.
```
`Main` không có biến nên trước lệnh có `T = 3`.
- (a) Khung của `F(4, 5)` bắt đầu ở ô nào? ✓ `10`. Nhiễu: `4` (tưởng dùng lại chỗ của `F(1, 2)`); `9` (quên kết quả `F(1, 2)` đang chờ nhân); `12` (tưởng khung của `F(3, …)` đã cấp phát đủ 7 ô).
- (b) `DL` của khung `F(4, 5)` trỏ tới đâu? ✓ Khung `Main`. Nhiễu: khung `F(3, …)` (lời gọi đó chưa thực hiện `CALL`); khung `F(1, 2)`; chính nó, vì là hàm đệ quy.
- (c) Ngay sau `EF` của `F(4, 5)`, kết quả của nó đi tới tham số `b` của lời gọi ngoài bằng cách nào? ✓ Không cần lệnh nào: ô `RV` của nó chính là ô `b` của khung sắp tạo. Nhiễu: phải có `LV` để chép từ `RV`; phải có `ST` vào offset 5; `DCT 6` chép giá trị xuống.
- (d) Chương trình in ra gì? ✓ `225`. Nhiễu: `120` (hàm chỉ trả `z`); `78` (cộng thay vì nhân); `75` (mất kết quả `F(1, 2)`).

**q35 · MT4c · scenario, 3 ý · tr.12, 21 (mở rộng ngoài slide)** — Theo dạng Toronto 2010 bài 6. KPL không có `And`, `Or`; giả sử thêm vào với quy tắc **nhảy tắt**: chỉ tính `E2` khi `E1` chưa quyết định kết quả. `<E1>`, `<E2>` là mã để lại 0 hoặc 1 trên đỉnh.
- (a) Khuôn của `If E1 And E2 Then S`? ✓ `<E1>; FJ L; <E2>; FJ L; <S>; L:`. Nhiễu: `<E1>; <E2>; ML; FJ L; <S>; L:` (luôn tính `E2`; `b != 0 And a / b > 2` chia cho 0 khi `b = 0`); `<E1>; FJ L1; <E2>; L1: FJ L; <S>; L:` (`FJ` thứ nhất đã lấy mất giá trị nên `FJ` thứ hai xét nhầm ô); `<E1>; FJ L1; J L; L1: <E2>; FJ L; <S>; L:` (tính `E2` khi `E1` sai).
- (b) Khuôn của `If E1 Or E2 Then S`? ✓ `<E1>; FJ L1; J L2; L1: <E2>; FJ L3; L2: <S>; L3:`. Nhiễu: `<E1>; FJ L1; <E2>; FJ L3; L1: <S>; L3:` (chạy `S` khi `E1` sai); `<E1>; FJ L3; J L2; <E2>; FJ L3; L2: <S>; L3:` (không bao giờ tới `E2`); `<E1>; FJ L1; <S>; L1: <E2>; FJ L3; <S>; L3:` (hai điều kiện đều đúng thì chạy `S` hai lần).
- (c) Muốn `E1 And E2` để lại **đúng một** ô 0 hoặc 1 trên đỉnh? ✓ `<E1>; FJ L1; <E2>; J L2; L1: LC 0; L2:`. Nhiễu: `<E1>; CV; FJ L; <E2>; L:` (`E1` đúng thì thừa một ô); `<E1>; FJ L; <E2>; L:` (`E1` sai thì không để lại gì); `<E1>; FJ L1; <E2>; L1: LC 0` (luôn ra 0).

`explanation` của (c): chèn `DCT 1` ngay sau `FJ L` vào phương án có `CV` thì khuôn đó cũng đúng.

**q36 · MT1b · scenario, 3 ý · tr.16, 34** — Do Claude soạn. `s` ở 4, `i` ở 5, `t1` ở 6; ban đầu `s = 20`, `i = 3`. Dịch thẳng `t1 := i * i; s := t1 - s` cần 10 lệnh.
- (a) Biết `t1` không dùng về sau. Dãy nào cho cùng `s` mà không cần `t1`? ✓ `LA 0,4; LV 0,5; LV 0,5; ML; LV 0,4; SB; ST`. Nhiễu: `LA 0,4; LV 0,4; LV 0,5; LV 0,5; ML; SB; ST` (tính `s - i * i`, ra 11); `LV 0,5; LV 0,5; ML; LV 0,4; SB; LA 0,4; ST` (địa chỉ nằm trên giá trị); `LA 0,4; LV 0,5; LV 0,5; ML; ST; LV 0,4; SB; ST` (`ST` sớm nên mất địa chỉ của `s`).
- (b) Với `t1 := i * i; i := i + 1; s := s + t1`, thay `t1` ở lệnh cuối bằng mã tính lại `i * i` thì `s` bằng bao nhiêu, và giá trị đúng là bao nhiêu? ✓ `36`, đúng là `29`. Nhiễu: `29` và `29`; `29`, đúng là `36`; `36` và `36`.
- (c) Điều kiện đủ để thay mỗi lần dùng `t` bằng mã tính vế phải của nó rồi bỏ lệnh gán `t`? ✓ Mọi lần dùng `t` đều được thay, và giữa lệnh gán với các lần dùng đó không toán hạng nào của vế phải bị gán lại. Nhiễu: chỉ cần `t` là biến tạm; chỉ cần `t` dùng đúng một lần; chỉ cần hai lệnh cùng một khối cơ bản.

**q37 · MT3b · scenario, 3 ý · tr.23, 31** — Theo tinh thần Oslo 2011 bài 13a. Bộ sinh mã bị lỗi: **quên `DCT 1`** ở cuối khuôn `For`. Mọi thứ khác đúng.
- (a) `Main` có `While k < 5 Do Begin For i := 1 To 3 Do s := s + i; k := k + 1 End`. Sau `While`? ✓ `s` đúng, nhưng `T` cao hơn mức đúng 5 ô. Nhiễu: `s` đúng, thừa 1 ô; `s` sai ngay từ lần `For` thứ hai; `s` đúng và `T` đúng.
- (b) Chuyển `For` đó vào thủ tục `P` (biến `i` cục bộ), `Main` gọi `P` 5 lần. Sau vòng `While`? ✓ `T` đúng, vì `EP` đặt `T := b - 1` bất kể trên khung còn gì. Nhiễu: thừa 5 ô; thừa 1 ô; `EP` trả về sai địa chỉ vì đỉnh ngăn xếp là địa chỉ của `i`.
- (c) `s := 0; For i := 1 To 2 Do For j := 1 To 3 Do s := s + 1`. Khi kết thúc, `(s, i, j)` bằng bao nhiêu (bản đúng cho `(6, 3, 4)`)? ✓ `(3, 1, 5)`. Nhiễu: `(6, 3, 4)`; `(3, 2, 4)`; lặp vô hạn.

`explanation` của (c): đỉnh ngăn xếp còn địa chỉ của `j`, nên `For` ngoài tăng `j` và so `j` với 2.

**q38 · MT2b · table · tr.8–10, 24, 29** — Theo dạng Cambridge 2014, làm ngược. Chương trình `M` có bốn thủ tục `A`, `B`, `C`, `D`, không tham số, chưa rõ lồng nhau thế nào. Mỗi thủ tục được gọi đúng một lần và cả bốn đang có khung trên ngăn xếp:

| Khung | Ô đầu | `DL` | `SL` | Các ô từ offset 4 |
|---|---|---|---|---|
| `M` | 0 | | | `s[4]` |
| `A` | 5 | 0 | 0 | `s[9]`, `s[10]`, `s[11]` |
| `C` | 12 | 5 | 5 | `s[16]`, `s[17]` |
| `D` | 18 | 12 | 5 | `s[22]`, `s[23]` |
| `B` | 24 | 18 | 0 | `s[28]` |

| Câu hỏi | Đáp án | Bẫy |
|---|---|---|
| `D` khai báo trực tiếp trong (`M`, `A`, `B`, `C`, `D`) | `A` | `C` (nhầm với nơi gọi) |
| `B` khai báo trực tiếp trong | `M` | `D` |
| `p` của lệnh `CALL` đã gọi `C` | `0` | `1` |
| `p` của lệnh `CALL` đã gọi `D` | `1` | `0` |
| `p` của lệnh `CALL` đã gọi `B` | `2` | `1`, `3` (đếm theo `DL`) |
| Lệnh trong `D` đọc `s[10]` (dạng `LV p,q`) | `LV 1,5` | `LV 2,5` (đi theo `DL`), `LV 1,10` |
| Trong `B` có lệnh `LV p,q` nào của trình biên dịch đúng đọc biến ở `s[10]` không (`CO` / `KHONG`) | `KHONG` | `CO` (`A` còn trên ngăn xếp nhưng không bao ngoài `B`) |

### Tự luận (2)

**tl5 · MT2b, MT4b, MT6b · tr.8–10, 23–33** — Theo dạng Cambridge 2014 và Oslo 2012 bài 15.
```
Program Report;
  Var t : Integer;
  Procedure Add(n : Integer);
    Var i : Integer;
    Function Tam(k : Integer) : Integer;
      Begin If k = 0 Then Tam := 0 Else Tam := n + Tam(k - 1) End;
    Begin For i := 1 To 2 Do t := t + Tam(i) End;
Begin t := 0; Call Add(3); Call WriteI(t) End.
```
(1) Sinh mã đầy đủ, đánh số từ 0. (2) Vẽ ngăn xếp ngay trước `EF` của `Tam(0)` **lần đầu**, ghi rõ `B`, `T`, mọi ô `DL`, `RA`, `SL` và các ô tạm. (3) Giải thích từng ô tạm nằm giữa khung `Add` và khung `Tam(1)`. (4) Thay cận `2` bằng `m ≥ 1`. Tính giá trị lớn nhất của `T` theo `m`.

Lời giải mẫu (1):
```
 0: J 50      13: LV 1,4    26: LC 1      39: AD        52: LC 0
 1: J 23      14: INT 4     27: ST        40: ST        53: ST
 2: J 3       15: LV 0,4    28: CV        41: CV        54: INT 4
 3: INT 5     16: LC 1      29: LI        42: CV        55: LC 3
 4: LV 0,4    17: SB        30: LC 2      43: LI        56: DCT 5
 5: LC 0      18: DCT 5     31: LE        44: LC 1      57: CALL 0,1
 6: EQ        19: CALL 1,2  32: FJ 48     45: AD        58: LV 0,4
 7: FJ 12     20: AD        33: LA 1,4    46: ST        59: WRI
 8: LA 0,0    21: ST        34: LV 1,4    47: J 28      60: HL
 9: LC 0      22: EF        35: INT 4     48: DCT 1
10: ST        23: INT 6     36: LV 0,5    49: EP
11: J 22      24: LA 0,5    37: DCT 5     50: INT 5
12: LA 0,0    25: CV        38: CALL 0,2  51: LA 0,4
```
(2) `B = 21`, `T = 25` (`?` là ô chưa gán):

| Vùng | Nội dung |
|---|---|
| `Main` 0–4 | `?, ?, ?, ?`, `t = 0` |
| `Add(3)` 5–10 | `RV ?`, `DL 0`, `RA 58`, `SL 0`, `n = 3`, `i = 1` |
| Tạm 11–13 | `10` (địa chỉ `i`), `4` (địa chỉ `t`), `0` (giá trị `t`) |
| `Tam(1)` 14–18 | `RV ?`, `DL 5`, `RA 39`, `SL 5`, `k = 1` |
| Tạm 19–20 | `14` (địa chỉ `RV`), `3` (giá trị `n`) |
| `Tam(0)` 21–25 | `RV 0`, `DL 14`, `RA 20`, `SL 5`, `k = 0` |

(4) Mỗi tầng `Tam` chiếm 5 ô khung và 2 ô tạm. Khung `Tam(0)` bắt đầu ở `14 + 7m`; nó dùng tới offset 4 rồi đẩy thêm 2 ô: `T` lớn nhất `= 14 + 7m + 4 + 2 = 20 + 7m` (với `m = 2` là 34). Chương trình gốc in `9`.

| Ý | Điểm | Cần có | Cũng chấp nhận | Sai hay gặp |
|---|---|---|---|---|
| (1) | 4 | Cấu trúc nhảy `J`, ba `INT` đúng cỡ (1); khuôn `For` đủ `CV`, `DCT 1` (1); `p` của biến và `CALL` (1); `EF`, `EP`, `HL` đúng chỗ (1) | Đánh số khác nếu nhất quán; bỏ `2: J 3` vì `Tam` không có chương trình con; `Main` đặt `INT` ở 0 nếu có cách khác nhảy qua thủ tục | `CALL 0,2` cho lời gọi đệ quy; `LV 0,4` khi đọc `n`; `LA 0,4` khi gán `t` |
| (2) | 3 | `B`, `T` (0,5); `DL` (0,75); `SL` (0,75); `RA` (0,5); các ô tạm (0,5) | `RA` theo cách đánh số của bài làm | Mọi `SL = 0`; `SL` của `Tam(0)` bằng 14; bỏ quên ô tạm nên khung `Tam(1)` bắt đầu ở 11 |
| (3) | 1 | Địa chỉ `i` do `CV` giữ cho cả vòng lặp; địa chỉ `t` chờ `ST`; giá trị `t` chờ `AD` | | Coi là tham số của `Tam` |
| (4) | 2 | Biểu thức `20 + 7m` và lý do | Đúng cách tính nhưng lệch hằng số do quên 2 ô tạm cuối: 1 điểm | `7m` nhân với số vòng `For` (ngăn xếp được trả lại sau mỗi vòng) |

**tl6 · MT4c · tr.21–23 (mở rộng ngoài slide)** — Theo dạng Toronto 2010 bài 1b. Thêm vào KPL lệnh `For v := e1, e2, …, en Do S`: thân `S` chạy `n` lần, lần thứ `k` với `v = ek`; **`ek` được tính ngay trước lần thứ `k`**. `v` là biến; `S` không gán `v`.
(1) Viết khuôn sinh mã đơn giản nhất, cho phép chép mã của `S` nhiều lần; nêu `T` trước và sau. (2) Viết khuôn mà mã của `S` chỉ xuất hiện **một lần**. Máy không có lệnh nhảy tới địa chỉ lấy từ ngăn xếp. (3) Áp dụng cho `s := 0; For p := 2, n + 1, p * 3 Do s := s + p` với `n = 4`: ghi `p`, `s` sau mỗi lần. (4) Gọi `m` là số lệnh của `S`, và ba biểu thức như ý (3). Khi nào cách (2) ngắn hơn cách (1)?

Lời giải mẫu:
```
(1) với k = 1..n:   <địa chỉ v>; <ek>; ST; <S>            T không đổi

(2)       LC 1                    số thứ tự lần lặp, nằm trên đỉnh
    L0:   CV; LC 1; EQ; FJ N1;  <địa chỉ v>; <e1>; ST; J BODY
    N1:   CV; LC 2; EQ; FJ N2;  <địa chỉ v>; <e2>; ST; J BODY
    N2:   <địa chỉ v>; <e3>; ST                           (lần cuối không cần so)
    BODY: <S>
          LC 1; AD; CV; LC 3; LE; FJ END; J L0
    END:  DCT 1
```
(3) `(2, 2)`, `(5, 7)`, `(15, 22)`. (4) Ba biểu thức dài 1, 3, 3 lệnh. Cách (1): `13 + 3m`. Cách (2): `32 + m`. Cách (2) ngắn hơn khi `m ≥ 10`.

| Ý | Điểm | Cần có | Cũng chấp nhận | Sai hay gặp |
|---|---|---|---|---|
| (1) | 2 | Địa chỉ trước giá trị; `T` cân bằng | Giữ địa chỉ `v` bằng `CV` như tr.23 rồi `DCT 1` | Tính hết `e1…en` trước vòng lặp: lần 3 dùng `p` cũ |
| (2) | 4 | Cách nhớ đang ở lần mấy (1); chọn đúng `ek` (1); quay lại và dừng (1); `T` cân bằng (1) | **Thủ tục ẩn**: `S` thành thủ tục không tham số, mỗi lần `<địa chỉ v>; <ek>; ST; CALL 0,q`, và mọi `p` trong `S` tăng 1; bộ đếm để trong một biến ẩn của khung | Dùng `CALL` mà quên tăng `p`; quên `CV` nên `EQ` làm mất bộ đếm; quên `DCT 1` |
| (3) | 2 | Đủ ba cặp | | `(12, 19)` ở lần 3 (tính `p * 3` từ `n`), `(6, 13)` (từ `p` đầu tiên) |
| (4) | 2 | Hai biểu thức và ngưỡng, khớp với khuôn đã viết | Ngưỡng khác nếu khuôn khác và đếm đúng | Kết luận "luôn ngắn hơn" vì chỉ chép một lần |

## 5. Ngân hàng nhiễu mới
| Chủ đề | Hiểu sai | Câu bắt |
|---|---|---|
| Tham số | Chuyển tiếp tham biến bằng `LA`; tham trị cũng dùng `LV` để lấy địa chỉ | q28 |
| `For` | Cận trên chỉ tính một lần; biến đếm không đổi được trong thân | q29 |
| Thứ tự tính | Phép cộng giao hoán nên thứ tự lời gọi không quan trọng | q30 |
| Cân bằng | Nhánh không nhảy của `FJ` giữ lại điều kiện; gọi hàm như câu lệnh là vô hại; quên `DCT 1` luôn (hoặc không bao giờ) làm sai kết quả | q31, q37 |
| `SL` | `SL` trỏ về bản hoạt động **đầu tiên** của thủ tục ngoài; thủ tục nào còn trên ngăn xếp cũng truy cập được | q32, q38 |
| Lời gọi lồng | Lời gọi ngoài đã có khung trong lúc tính đối số | q34 |
| Mảng | Cỡ phần tử là số phần tử của chính chiều đó | q33 |
| Nhảy tắt | `ML` thay được `And` | q35 |
| Biến tạm | Biến tạm luôn bỏ được | q36 |
| Ô tạm | Khung mới nằm sát khung của nơi gọi | tl5 |

## 6. Kiểm đáp án
Script: [web/tools/check-ch13.js](../web/tools/check-ch13.js) (`node web/tools/check-ch13.js`, khoảng 35 giây, cần gcc cho phần `Semantics 4`; script nháp đã gộp vào đây). Chạy ngày 22/12/2026: **đúng hết**. Ngoài các mục dưới, script so ô đáp án và mã trong `web/data/ch13.js` với kết quả tính được.

Script có máy ảo theo tr.11–15 và một **bộ dịch KPL rút gọn** sinh mã theo khuôn tr.16–33. Bộ dịch cho ra đúng 30 dòng của tr.33 khi dịch hàm giai thừa.

| Câu | Đã kiểm |
|---|---|
| q27 | Dịch cả 4 phương án: chỉ (a) ra đúng đoạn mã; chạy với `(18, 12)` |
| q28 | Mã đối số và `p` của 5 lời gọi, lấy từ bộ dịch |
| q29, q30 | Chạy từng hàng; q29 tính thêm số "bẫy" của cách tính cận một lần |
| q31 | Chạy mỗi đoạn với 4 bộ giá trị, so `T` ở mọi đường đi |
| q32, q34, q38 | Ghi `B`, `DL`, `SL` tại mỗi `CALL`; q34 cả `T` sau mỗi `EF` |
| q33 | Mã sinh ra trùng mã trong đề; giá trị đọc đúng `s[10]` |
| q35 | Chạy cả 12 phương án trên các tổ hợp điều kiện |
| q36 | Chạy đủ 4 phương án của (a) và hai cách của (b) |
| q37 | Bộ dịch có tùy chọn bỏ `DCT 1`, so với bản đúng |
| tl5 | Mã, ngăn xếp; công thức `20 + 7m` với `m` = 1, 2, 3, 4, 7 |
| tl6 | Hai khuôn và cách thủ tục ẩn; đếm lệnh thật với `m` = 5, 7, 9, 11, 13 |
| Chương trình KPL | 28 chương trình (20 của script, 8 chép thẳng từ đề trên web, gồm q15, q25 sau khi sửa) đều được `Semantics 4` thật chấp nhận; có một chương trình sai làm đối chứng |

**Giới hạn:** q36(c) và ô `KHONG` của q38 kiểm bằng lập luận. Các số trong cột "Bẫy" (trừ q29), các nhiễu bằng số của q34, q36(b), q37 và các nhiễu của q33 tính tay. Ngưỡng `m ≥ 10` của tl6 suy từ công thức khớp 5 lần đếm. Bộ dịch rút gọn do Claude viết theo slide, không phải trình biên dịch KPL chính thức.

## 7. Cách hiển thị
- Giữ quy ước [ch13.md](ch13.md) mục 9. Ô gõ tay dùng số, mã ngắn hoặc lệnh dạng `LV 1,4;LI` (như q12, q20).
- Bộ chấm `table` bỏ qua hoa thường và khoảng trắng thừa, nhưng `LV 1,4; LI` (có dấu cách) khác `LV 1,4;LI`. Đề q28 phải ghi "không có dấu cách sau `;`".
- Mã trong q27 hiển thị một cột trong khối code.
- Thẻ `tags` mới: `can-bang-ngan-xep` (q31, q37), `dich-nguoc` (q27), `loi-goi-long` (q34), `nhay-tat` (q35), `dia-chi-mang` (q33), `thiet-ke-khuon-ma` (q35, tl6).

## 8. Quyết định đã chốt (22/12/2026)
Bạn duyệt cả ba đề xuất.
1. **Nội dung vượt slide:** q33 (mã địa chỉ mảng), q35 (`And`, `Or`), tl6 (`For` theo danh sách). Giữ cả ba, gắn nhãn "mở rộng ngoài slide".
2. **Tải nguồn về `refs/ch13-nang-cao/`:** Cambridge 2006, 2014; UTA notes 10; Stanford final 2025. Đã lưu.
3. **Lỗi ở câu cũ q15 và q25** (đã duyệt, đang chạy trên web): đề viết `Var g1, g2 : Integer`, `Var b1, b2 : Integer`, `Var a, b : Integer`, nhưng KPL chỉ nhận mỗi khai báo một biến (`Semantics 4` báo "Missing ':'"). Đã tách thành từng khai báo; đáp án không đổi.

## 9. Lịch sử sửa
| Bản | Ngày | Nội dung |
|---|---|---|
| 1 | 22/12/2026 | Bản nháp: 12 câu trắc nghiệm, 2 tự luận |
| 2 | 22/12/2026 | Tự rà soát (mục 10) trước khi trình |
| 3 | 22/12/2026 | Duyệt. Viết vào web, lưu nguồn, sửa q15 và q25, gộp script |

## 10. Kết quả rà soát (bản 2)
Theo mục "Rà soát đề…" của [AGENTS.md](../AGENTS.md), dùng khung `assessment-validity-checker` và `coverage-audit`. Claude tự rà bài của mình, chưa có người thứ hai đọc.

**Độ hiệu lực:** mọi câu đòi lần vết hoặc lập luận trên chương trình mới, không trả lời được bằng nhớ slide. Nguy cơ đo lệch: q32, q38, tl5 có nhiều số nên một phần đo sự cẩn thận khi cộng địa chỉ.

### Nặng
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| N1 | q35 | Bản 1 có một ý hỏi "vì sao khuôn dùng `ML` sai", làm lộ một phương án nhiễu của (a) | Bỏ ý đó, chuyển lý do vào `why` | Đã sửa |
| N2 | q35(c) | Khuôn có `CV` chỉ sai vì thiếu `DCT 1`; thêm vào là đúng | Đề đòi "đúng một ô"; `explanation` nêu cách sửa | Đã sửa |
| N3 | q34(c) | Bản 1 hỏi `T` sau `EF`, bằng đúng đáp án (a) | Hỏi cách kết quả thành tham số | Đã sửa |
| N4 | q33 | Slide không ghi quy tắc tính chỉ số; đánh số từ 0 hay 1 cho mã khác nhau | Ghi quy tắc trong đề | Đã sửa |
| N5 | tl6 | Không nói `ek` tính lúc nào thì `p * 3` có hai kết quả | Ghi rõ "ngay trước lần thứ `k`" | Đã sửa |
| N6 | q15, q25 (câu cũ) | Khai báo không hợp lệ trong KPL | Mục 8.3 | Đã sửa |

Không trùng câu cũ. Gần nhất: q37 với q11, q19 (hai câu cũ hỏi vai trò của `DCT 1`, q37 hỏi khi nào thiếu nó mới lộ lỗi); q28 với q12, q20, q21 (câu cũ không có chuyển tiếp tham số); tl5 với tl4 (tl4 mọi `SL` bằng 0, không có ô tạm giữa hai khung đầu).

### Vừa
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| V1 | q37(a) | Bản 1 chỉ có một `For`, thừa 1 ô: đoán được từ tên lỗi | Đặt `For` trong `While` 5 vòng | Đã sửa |
| V2 | q38 | Ô cuối chỉ có hai mã `CO`, `KHONG` | Giữ: 1 trong 7 ô | Giữ, báo bạn biết |
| V3 | q32 | Sai một địa chỉ đầu khung thì các hàng dưới sai theo | Giữ: chấm từng ô; cột `SL` hàng `P(1)` độc lập | Giữ |
| V4 | tl5(1) | 61 dòng mã, dài so với tl4 (32 dòng) | Giữ 4 điểm cho phần này; có thể cho sẵn mã nếu thi 30 phút | Giữ, báo bạn biết |

### Nhẹ
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| L1 | q28 | Dấu cách sau `;` làm sai ô | Ghi cách gõ trong đề (mục 7) | Đã sửa |
| L2 | q29 | Sinh viên biết Pascal chuẩn sẽ trả lời theo cận tính một lần | Đề ghi "dịch đúng khuôn tr.23" | Đã sửa |
