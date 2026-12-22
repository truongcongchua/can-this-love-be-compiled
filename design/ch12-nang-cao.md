# Blueprint bổ sung Bài 12 – Câu khó về tối ưu mã

Trạng thái: **ĐÃ DUYỆT** (22/12/2026, bản 2). Nội dung đã viết vào `web/data/ch12.js`.
Bổ sung cho [ch12.md](ch12.md) (đã duyệt: q01–q24, tl1–tl3). Câu hỏi do Claude soạn theo dạng đề của nguồn; chỗ vượt slide ghi "mở rộng ngoài slide". Đây không phải thông tin chính thức của môn học.

---

## 0. Nguồn và mức độ tin cậy
Tìm và đọc ngày 22/12/2026. Đối chiếu toàn môn: dòng B12-01 đến B12-18 của [nguon-ngoai-coverage.md](nguon-ngoai-coverage.md).

| Nguồn | Đọc được | Dạng lấy | Dùng cho |
|---|---|---|---|
| [UPC, Cortadella, bài tập tối ưu mã 2022](https://www.cs.upc.edu/%7Erivero/Teaching/CL/_downloads/48ee6fa527e1c8b53801acac0ff953fe/optimization_ProblemsAndSolutions.pdf) | toàn văn, có lời giải (hình trích lộn xộn) | Tìm giá trị trùng trong một khối; tối ưu vòng lặp có bất biến và biến cảm ứng | q28, q30, q31, tl4 |
| [Purdue ECE573, PS7 2009](https://engineering.purdue.edu/~milind/ece573/2009fall/ps7-sol.pdf) | toàn văn, có lời giải | Lệnh nào bất biến, lệnh nào chuyển ra ngoài được; đổi điều kiện thoát | q30, q31 |
| [Stanford CS143, WA4 2010](https://web.stanford.edu/class/archive/cs/cs143/cs143.1112/materials/handouts/wa4-sol.pdf), bài 3–4 | toàn văn, có lời giải | Áp dụng từng phép theo thứ tự cho sẵn rồi lặp lại; biến sống qua vòng lặp | q32, q34 |
| [IIT Madras CS3300, final 2019](https://www.cse.iitm.ac.in/~krishna/courses/2019/odd-cs3300/final.pdf), câu 4, 14, 17 | toàn văn, **không có lời giải** | Đếm khối cơ bản; cặp lệnh nạp/ghi có bỏ được không; phép tối ưu nào không có tác dụng | q25, q26 |
| [Michigan, WA6 2014](https://web.eecs.umich.edu/~weimerw/2015-4610/reading/wa6.pdf), bài 2 | toàn văn, **không có lời giải** | Chia khối, vẽ CFG, biến sống | q25, q34 |
| Oslo INF5110, đề cũ (`refs/Oslo INF5110/examcollection-older.pdf`), 2009 #8, 2013 #17 | toàn văn, không thấy lời giải cho hai bài này | Lệnh vô ích trên CFG; điều kiện đưa lệnh ra ngoài vòng lặp | q31, q34 |
| [GATE CSE 2014, đợt 3](https://questions.examside.com/past-years/gate/question/consider-the-basic-block-given-belowa-b-c-c-a-d-d-b-c-e-d-b-gate-cse-2014-set-3-marks-2-ch2d5jyy8sri732d.htm) | qua công cụ đọc web, có đáp án của trang | Biểu thức khác tên nhưng cùng giá trị | q28 |
| Không có nguồn | | Do Claude soạn | q27, q29, q33, tl5 |

**Không đọc được:** Sharif, bài tập tối ưu cục bộ (hết thời gian chờ); CMU 15-411 (404); UMD CMSC430 2015 (403). Không tìm thấy đề tiếng Việt có lời giải.

Năm PDF đã lưu ở [refs/ch12-nang-cao/](../refs/ch12-nang-cao/README.md).

## 1. Vì sao quiz hiện tại còn dễ
Đã đọc nội dung câu thật trong `web/data/ch12.js` và xem slide 12 bằng ảnh (tr.2–16, 18, 24, 30, 32–34).

| Dạng đề ngoài | Bài 12 hiện có | Còn thiếu |
|---|---|---|
| Đếm khối, đếm cung | q13, tl1: vòng lặp đơn giản, mọi khối đều đến được | Khối không đến được, cung tự lặp, CFG đổi sau khi tối ưu |
| Phép thay có tương đương không | q14, q22: bẫy lộ ngay ở phép toán | Phép thay chỉ đúng **có điều kiện**; bẫy ở trường hợp biên |
| Dòng điều khiển | q07, q24: rút gọn `goto` | Hằng làm một nhánh không bao giờ chạy |
| Biểu thức con chung | q16: so hình thức `a + b` | Khác hình thức mà cùng giá trị; cùng hình thức mà khác giá trị |
| Mảng | q21(a): nêu lý do trên Quick Sort | Lần vết khi hai chỉ số có thể trùng, chắc chắn trùng, chắc chắn khác |
| Lặp nhiều lượt | q15: xếp thứ tự một chuỗi | Tính kết quả sau **từng** lượt |
| CSE toàn cục | q18, q21(c), q23: rẽ nhánh rồi hội tụ | CFG có **vòng lặp**, đường quay lui sửa toán hạng |
| Biến cảm ứng | q19, tl3: tăng từ 0, bước 1 | Giá trị đầu khác 0, bước khác 1, đi ngược chiều |
| Bất biến vòng lặp | — | Toàn bộ dạng này (**mở rộng**) |
| Mã chết trên CFG | q10, q14: trong một khối | Giá trị được đọc ở **vòng lặp sau**; biến chỉ tự nuôi chính nó |
| Phản ví dụ | q20(a) cho sẵn đầu vào | Tự tìm đầu vào làm lộ lỗi |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Trang |
|---|---|---|---|
| MT2b | Phán đoán một phép thay cục bộ luôn đúng, đúng có điều kiện hay sai; xếp chuỗi tối ưu dòng điều khiển | Vận dụng | 4–7 |
| MT3b | Dựng CFG có khối không đến được và cung tự lặp; tính lại CFG sau tối ưu | Vận dụng | 6, 8–9, 18 |
| MT4b | Nhận ra biểu thức cùng giá trị qua lệnh sao chép; xử lý đọc/ghi mảng; tính kết quả sau từng lượt | Vận dụng / Phân tích | 4, 10, 12–14 |
| MT5b | CSE toàn cục, loại mã chết và giảm chi phí khi CFG có vòng lặp | Vận dụng / Phân tích | 15, 25–34 |
| MT5c | Quyết định một lệnh có đưa ra ngoài vòng lặp được không (**mở rộng**) | Vận dụng | 15, 33 |
| MT6b | Tự tìm phản ví dụ cho một phép tối ưu sai và sửa lại | Đánh giá | 2, 25–34 |

## 3. Phân bố
10 câu trắc nghiệm (q25–q34) + 2 tự luận (tl4, tl5).

| Mức | Số câu mới | Câu | Bài 12 sau bổ sung |
|---|---|---|---|
| 1 Nhớ | 0 | | 5 |
| 2 Hiểu | 0 | | 7 |
| 3 Vận dụng | 7 | q25–q31 | 14 |
| 4 Vận dụng cao | 3 | q32–q34 | 8 |
| Tự luận | 2 | tl4, tl5 | 5 |

Tổng sau bổ sung: 34 câu trắc nghiệm + 5 tự luận. Loại câu: 6 `table` (q25, q26, q28, q29, q31, q32; đều `mode: text`), 1 `order` (q27), 1 `cloze` (q30), 1 `scenario` (q33), 1 `multi` (q34).

## 4. Danh sách câu
Quy ước chung ghi trong mọi đề: biến là số nguyên, không tràn số; các biến khác tên là các ô nhớ khác nhau.

### Mức 3 – Vận dụng (7)

**q25 · MT3b · table · tr.6, 8–9, 18** — Theo dạng IITM 2019 câu 17, Michigan bài 2.
```
(1)  i := n
(2)  if i <= 0 goto (10)
(3)  i := i - 2
(4)  if i > 5 goto (3)
(5)  goto (8)
(6)  i := i + 1
(7)  goto (2)
(8)  if i > 0 goto (2)
(9)  goto (10)
(10) m := i
```
Đề: "Chia khối cơ bản và dựng CFG. Cung từ một khối về chính nó cũng tính là một cung. Rồi tối ưu hai bước: **bước 1** xóa mọi khối không đến được; **bước 2** xóa mọi lệnh `goto` không điều kiện nhảy tới đúng lệnh đứng ngay sau nó. Sau mỗi bước, chia khối lại từ đầu. Điền số khối và số cung."

| | Số khối | Số cung | Bẫy |
|---|---|---|---|
| Ban đầu | `8` | `10` | `9` (quên cung `B3 → B3`); `11` (nối thừa `(5)` xuống `(6)`) |
| Sau bước 1 | `7` | `9` | Tưởng `(6)` đến được vì `(7)` có nhảy về `(2)`; quên mất cung `B5 → B2` |
| Sau bước 2 | `5` | `7` | Chỉ xóa `(9)`, quên rằng sau bước 1 thì `(5) goto (8)` cũng nhảy tới lệnh kế |

`explanation`: khối đầu là `B1(1) B2(2) B3(3–4) B4(5) B5(6–7) B6(8) B7(9) B8(10)`; cuối cùng còn các dòng 1, 2, 3, 4, 8, 10.

**q26 · MT2b · table · tr.4–7** — Theo dạng IITM câu 14, phần lớn do Claude soạn. Thay đoạn trái bằng đoạn phải. Mã: `LUON` (luôn tương đương với mọi biến), `TAM` (chỉ tương đương khi `t` **không** được dùng sau đoạn mã), `SAI` (sai kể cả khi không dùng `t`).

| Trước → sau | Đáp án | Vì sao / bẫy |
|---|---|---|
| `x := y; y := x` → `x := y` | `LUON` | Lệnh hai ghi lại đúng giá trị đang có |
| `t := a + b; x := t` → `x := a + b` | `TAM` | Bẫy `LUON`: `t` mất giá trị |
| `t := x; x := y; y := t` → `x := y; y := x` | `SAI` | Hoán đổi: sau `x := y` thì giá trị cũ của `x` đã mất |
| `x := x + 1; x := x + 2` → `x := x + 3` | `LUON` | Bẫy `SAI`: "`x` bị gán lại ở giữa" |
| `if a < b goto L1; goto L2; L1: …` → `if a > b goto L2; L1: …` | `SAI` | Phủ định của `<` là `>=`; khác nhau khi `a = b` |
| `t := x * 2; y := t + t` → `y := x << 2` | `TAM` | Giá trị `y` đúng (`4x`), nhưng `t` mất |

**q27 · MT2b · order · tr.6–7** — Do Claude soạn. Sau đoạn này `flag`, `n`, `r` đều còn dùng; không chỗ nào khác nhảy tới `L1`.
```
    flag := 3 - 3
    n := a
    if flag <> 0 goto L1
    goto L2
L1: n := n + b
L2: r := n * 2
```
Đề: "Mỗi bước chỉ làm được khi bước trước đã tạo ra điều kiện cho nó. Xếp 5 bước." Đáp án duy nhất:
1. Gấp hằng: `flag := 0`.
2. Truyền hằng vào điều kiện: `if 0 <> 0 goto L1`.
3. Xóa lệnh `if` vì điều kiện luôn sai.
4. Xóa `L1: n := n + b` vì không còn lệnh nào nhảy tới `L1` và nó đứng sau `goto L2`.
5. Xóa `goto L2` vì nó nhảy tới đúng lệnh kế tiếp.

Bẫy: làm bước 4 trước bước 3 (thấy đứng sau `goto` là xóa); làm bước 5 trước bước 4. `explanation`: còn `flag := 0; n := a; r := n * 2`, không còn nhánh nào.

**q28 · MT4b · table · tr.12, 14** — Theo dạng UPC bài 1, GATE 2014.
```
(1) d := b            (6)  t4 := d * c
(2) t1 := b * c       (7)  e := b
(3) t2 := d * c       (8)  t5 := c * e
(4) b := t1 - a       (9)  b := d
(5) t3 := b * c       (10) t6 := b * c
```
Đề: "Kết hợp CSE, truyền bản sao và tính giao hoán của phép nhân. Với mỗi lệnh, ghi biến tạm **sớm nhất** phía trên luôn có cùng giá trị với nó với mọi `a, b, c` (`T1`, `T3`…), hoặc `MOI` nếu không có."

| Lệnh | Đáp án | Vì sao / bẫy |
|---|---|---|
| `(3) t2` | `T1` | `d` là bản sao của `b` |
| `(5) t3` | `MOI` | Giống hệt chữ `b * c` ở `(2)` nhưng `b` đã đổi. Bẫy `T1` |
| `(6) t4` | `T1` | `d` vẫn giữ `b` cũ. Bẫy `T3`, `MOI` |
| `(8) t5` | `T3` | `e` là `b` mới, đổi chỗ hai toán hạng. Bẫy `MOI` |
| `(10) t6` | `T1` | `(9)` trả `b` về giá trị ban đầu. Bẫy `T3` |

**q29 · MT4b · table · tr.12, 25–31** — Do Claude soạn. Hai mảng `a`, `b` không chồng nhau; `i`, `j` **không biết** có bằng nhau không.
```
(1) t1 := a[i]        (6) k := j + 1
(2) b[j] := t1        (7) a[k] := y
(3) t2 := a[i]        (8) t4 := a[j]
(4) a[j] := x         (9) t5 := a[k]
(5) t3 := a[i]
```
Đề: "Có thể thay lệnh đọc mảng bằng biến nào mà đúng với **mọi** giá trị đầu vào? Ghi `T1`, `X`, `Y`, hoặc `DOC` nếu buộc phải đọc lại."

| Lệnh | Đáp án | Vì sao / bẫy |
|---|---|---|
| `(3)` | `T1` | `(2)` ghi vào mảng **khác**. Bẫy `DOC` |
| `(5)` | `DOC` | `i = j` thì là `x`, `i ≠ j` thì là `t1`. Bẫy `T1` |
| `(8)` | `X` | `k = j + 1` nên chắc chắn khác `j`. Bẫy `DOC` ("vừa ghi vào `a`") |
| `(9)` | `Y` | Đọc lại đúng ô vừa ghi |

`explanation`: trình biên dịch đơn giản chỉ biết "có ghi vào `a`" nên sẽ đọc lại cả ở `(8)`; như vậy vẫn đúng, chỉ kém tối ưu.

**q30 · MT5b · cloze · tr.33–34** — Theo dạng Purdue câu 7–8. Chỉ `s` còn dùng sau vòng lặp.
```
B1: i := 2                    Sau tối ưu:
    s := 0                    B1: s := 0
B2: t1 := 4 * i                   t2 := {{b1}}
    t2 := 60 - t1             B2: t3 := a[t2]
    t3 := a[t2]                   s := s + t3
    s := s + t3                   t2 := {{b2}}
    i := i + 3                    if {{b3}} goto B2
    if i < 14 goto B2
```
- `b1`: `52` ✓ · `60` (tưởng `i` bắt đầu từ 0) · `8` (nhầm với `t1`).
- `b2`: `t2 - 12` ✓ · `t2 + 12` (quên đi ngược chiều) · `t2 - 4` (tưởng `i` tăng 1) · `t2 - 3` (quên nhân 4).
- `b3`: `t2 > 4` ✓ · `t2 < 4` (quên đảo chiều) · `t2 >= 4` (thừa một vòng khi `t2 = 4`) · `t2 < 56` (dùng cận của `t1`).

`explanation`: `i < 14` tương đương `60 - 4i > 4`; `t2` lần lượt 52, 40, 28, 16.

**q31 · MT5c · table · tr.15, 33 (mở rộng ngoài slide)** — Theo dạng Purdue câu 4–5, Oslo 2013 #17c. Chỉ `res` còn dùng sau `B6`.
```
B1: i := 0
    s := 0
    k := 7
B2: if i >= n goto B6
B3: t1 := x * y
    t2 := t1 + i
    t3 := t1 - 2
    s := s + k
    k := x + 1
    d := 0
    if t2 > 20 goto B5
B4: d := y - 1
B5: s := s + d
    s := s + t3
    i := i + 1
    goto B2
B6: res := s
```
Đề: "Muốn chuyển từng lệnh lên cuối `B1` để chỉ tính một lần (khi xét `t3`, coi như `t1` đã chuyển). Điền: `DOI` nếu vế phải thay đổi giữa các vòng; `CAM` nếu vế phải không đổi nhưng chuyển đi làm sai kết quả; `DUOC` nếu chuyển được."

| Lệnh | Đáp án | Vì sao / bẫy |
|---|---|---|
| `t1 := x * y` | `DUOC` | |
| `t2 := t1 + i` | `DOI` | `i` tăng mỗi vòng |
| `t3 := t1 - 2` | `DUOC` | Bẫy `DOI`: `t1` được gán trong vòng, nhưng luôn cùng một giá trị |
| `k := x + 1` | `CAM` | Vòng đầu `s := s + k` cần `k = 7` |
| `d := y - 1` | `CAM` | `d` còn được gán `0` trong vòng, nên giá trị chuyển lên bị ghi đè |

### Mức 4 – Vận dụng cao (3)

**q32 · MT4b · table · tr.4, 7, 10, 12–14** — Theo dạng Stanford WA4 bài 3. Chỉ `p` còn dùng sau khối.
```
a := m - n
k := 1 + 1
b := m - n
c := b * k
d := a * 2
e := c - d
p := e + a
```
Đề nêu đủ quy tắc. **Một lượt** gồm 5 phép, mỗi phép quét cả khối một lần, đúng thứ tự:
1. Giản lược đại số: `x + 0`, `0 + x`, `x - 0`, `x * 1` thành `x`; `x - x` thành `0`.
2. Gấp hằng: vế phải gồm hai hằng thì tính luôn.
3. CSE: vế phải **giống hệt về mặt chữ** với một lệnh phía trên (toán hạng chưa đổi) thì thay bằng biến của lệnh đó.
4. Truyền hằng và truyền bản sao, từ trên xuống.
5. Loại mã chết, từ dưới lên.

Điền số lệnh và số phép nhân còn lại:

| Sau | Số lệnh | Số phép `*` | Khối lúc đó |
|---|---|---|---|
| lượt 1 | `5` | `2` | `a := m - n; c := a * 2; d := a * 2; e := c - d; p := e + a` |
| lượt 2 | `4` | `1` | `a := m - n; c := a * 2; e := c - c; p := e + a` |
| lượt 3 | `2` | `0` | `a := m - n; p := 0 + a` |

Bẫy: gộp `c` và `d` ngay ở lượt 1 (lúc CSE chạy, chữ vẫn là `b * k` và `a * 2`); thấy `c - c` là cho bằng 0 ngay ở lượt 2 (phép đại số đã chạy trước đó). `explanation`: lượt 4 chỉ đổi `p := 0 + a` thành `p := a`.

**q33 · MT5b · scenario, 4 ý · tr.25–31** — Do Claude soạn. Chỉ `res` còn dùng sau `B5`; `[X]` thay đổi theo từng ý.
```
B1: i := 0
    s := 0
    t := a * b
B2: if i >= n goto B5
B3: u := a * b
    s := s + u
    i := i + 1
    if u > 20 goto B2
B4: [X]
    goto B2
B5: v := a * b
    res := s + v
```
- (a) `[X]` là `a := a + 1; t := a * b`. Phép `a * b` nào thay được bằng `t`? ✓ Cả ở `B3` lẫn `B5`: trên mọi đường tới đó, `t` được tính lại sau lần sửa `a` cuối cùng. Nhiễu: không phép nào, vì `a` bị sửa trong vòng lặp; chỉ `B3`; chỉ `B5`.
- (b) `[X]` là `t := a * b; a := a + 1`, và một bạn vẫn thay cả hai bằng `t`. Với `a = 1, b = 2, n = 2`, `res` của bản gốc và bản thay là bao nhiêu? ✓ `12` và `8`. Nhiễu: `12` và `12`; `8` và `12`; `12` và `6` (coi `t` không bao giờ được tính lại).
- (c) `[X]` là `a := a + 1; w := a * b`. Muốn bỏ phép nhân ở `B3` và `B5` thì làm gì? ✓ Thêm `t := w` vào cuối `B4`, rồi thay `u`, `v` bằng `t`. Nhiễu: thay thẳng bằng `t` (đường qua `B4` cho `t` cũ); thay thẳng bằng `w` (vòng đầu `w` chưa có giá trị); thêm `w := 0` vào `B1` rồi dùng `w` ở `B5` (sai khi chưa lần nào qua `B4`).
- (d) Với bản đã sửa đúng ở (c), `a = 1, b = 2, n = 3`: số phép nhân thực hiện trước và sau? ✓ `8` và `4`. Nhiễu: `8` và `1` (quên phép nhân trong `B4`); `4` và `2` (đếm lệnh trong mã, không đếm lần chạy); `7` và `4` (quên `B5`).

**q34 · MT5b · multi, `partial` · tr.7, 15** — Theo dạng Oslo 2009 #8e, Stanford WA4 bài 4. Chỉ `res` còn dùng sau `B6`.
```
B1: i := 0                 B4: w := cur * 2
    prev := 0                  r := r + w
    cnt := 0               B5: prev := cur
    r := 0                     i := i + 1
B2: if i >= n goto B6          goto B2
B3: w := x - i             B6: res := r
    cur := x + i
    r := r + prev
    cnt := cnt + 1
    if cur > 8 goto B5
```
Đề: "Xét từng phương án riêng rẽ. Xóa lệnh nào mà `res` vẫn đúng với mọi `x`, `n`?"
- (a) ✓ `w := x - i` ở `B3`: đi `B4` thì bị ghi đè trước khi đọc; đi thẳng `B5` thì không ai đọc.
- (b) ✓ Cả hai lệnh `cnt := 0` và `cnt := cnt + 1`: `cnt` chỉ được đọc để tính chính nó.
- (c) ✗ `prev := cur` ở `B5`: bên dưới không ai đọc, nhưng `B3` đọc ở **vòng sau**.
- (d) ✗ `prev := 0` ở `B1`: vòng đầu đọc nó trước khi `B5` gán.
- (e) ✗ `w := cur * 2` ở `B4`: được đọc ngay lệnh sau.

`explanation` (mở rộng): cách loại mã chết đơn giản theo biến sống coi `cnt` là sống, vì `cnt := cnt + 1` có đọc nó ở vòng sau; phải nhận ra vòng tự nuôi mới xóa được.

### Tự luận (2)

**tl4 · MT3b, MT5b, MT5c · tr.8–9, 12–15, 18, 25–34** — Dạng đề cuối kỳ, theo UPC bài 2–3. Mảng `a` có phần tử 8 byte; sau lệnh (18) chỉ `a` và `res` còn dùng.
```
(1)  i := 0                     (10) s := s + t4
(2)  s := 0                     (11) goto (15)
(3)  w := 2 * 4                 (12) t5 := w * i
(4)  if i >= n goto (18)        (13) t6 := x * y
(5)  t1 := w * i                (14) a[t5] := t6
(6)  t2 := a[t1]                (15) t7 := i + 1
(7)  t3 := x * y                (16) i := t7
(8)  t4 := t2 - t3              (17) goto (4)
(9)  if t4 < 0 goto (12)        (18) res := s
```
(1) Tìm các lệnh đầu, ghi quy tắc. (2) Liệt kê khối và cung. (3) Tối ưu trong khối và toàn cục (hằng, CSE, bản sao, mã chết), chưa đụng tới vòng lặp. (4) Đưa lệnh bất biến ra ngoài và khử phép nhân theo `i` (đề nêu: lệnh có vế phải không đổi suốt vòng lặp và biến đích chỉ được gán một chỗ thì tính một lần ở `B1`). (5) Với `n = 3`, `x = 2`, `y = 3`, ba phần tử của `a` là `9, 2, 7`: tính `res`, mảng `a` cuối, và số phép nhân đã thực hiện trước và sau.

Lời giải mẫu:
```
B1: s := 0
    t3 := x * y
    t1 := 0
    lim := n << 3
B2: if t1 >= lim goto B7
B3: t2 := a[t1]
    t4 := t2 - t3
    if t4 < 0 goto B5
B4: s := s + t4
    goto B6
B5: a[t1] := t3
B6: t1 := t1 + 8
    goto B2
B7: res := s
```

| Ý | Điểm | Cần có | Cũng chấp nhận | Sai hay gặp |
|---|---|---|---|---|
| (1) | 2 | `(1)` i; `(4)` ii; `(5)` iii; `(10)` iii; `(12)` ii + iii; `(15)` ii; `(18)` ii + iii | Chỉ ghi một trong hai quy tắc ở `(12)`, `(18)`: trừ 0,25 mỗi lệnh | Coi `(9)` là lệnh đầu; quên `(15)` |
| (2) | 2 | 7 khối: 1–3, 4, 5–9, 10–11, 12–14, 15–17, 18. 8 cung: `B1→B2, B2→B3, B2→B7, B3→B4, B3→B5, B4→B6, B5→B6, B6→B2` | Vẽ hình thay cho liệt kê | Thêm `B4→B5` hoặc `B6→B7` |
| (3) | 2 | `w = 8` truyền vào rồi xóa; `B5` dùng lại `t1`, `t3`; `t7` bị loại: `i := i + 1` | Để `i := i + 1` chung với (4) | Cho rằng `B5` không dùng lại được vì "khác nhánh" |
| (4) | 2,5 | `x * y` ra `B1`; `t1 := 0`, tăng `8`; điều kiện đổi theo cận `8n`; xóa `i` | `lim := 8 * n`; giữ `t6` bằng `t3` | Cận `4 * n` (mảng 8 byte); xóa `i` mà giữ `i >= n` |
| (5) | 1,5 | `res = 4`; `a = 9, 6, 7`; nhân: `9` trước, `1` sau | `2` sau nếu dùng `lim := 8 * n` | `res = 0` (quên rằng phần tử nhỏ hơn không cộng số âm) |

Đếm bản gốc: `2 * 4` một lần; mỗi vòng 2 phép, 3 vòng là 6; vòng qua `(12)` thêm 2; tổng 9. Ghi chú: khi `n = 0`, bản tối ưu vẫn nhân `x * y` một lần trong khi bản gốc thì không; kết quả không đổi, và slide tr.2 chỉ đòi nhanh hơn ở mức **trung bình**.

**tl5 · MT6b · tr.2, 7, 12, 25–34** — Do Claude soạn. Phần tử 4 byte, `n ≥ 1`, hai mảng không chồng nhau; sau `B6` thì `a`, `b`, `c`, `res` đều còn dùng.
```
B1: c := 0                  B4: m := t2
    m := a[0]                   t3 := 4 * i
    i := 1                      a[t3] := c
B2: if i >= n goto B6           c := c + 1
B3: t1 := 4 * i             B5: t4 := 4 * i
    t2 := a[t1]                 t5 := a[t4]
    if t2 <= m goto B5          b[t4] := t5
                                i := i + 1
                                goto B2
                            B6: res := m
```
Một bạn đề xuất 5 sửa đổi, **mỗi cái áp dụng riêng lên bản gốc**. (1) Với từng cái, nói đúng hay sai. Nếu sai, đưa **một đầu vào cụ thể** (`n` và mảng `a`, ban đầu `b` toàn 0) cùng kết quả của hai bản, và cách sửa.
- **A.** Ở `B4`, xóa `t3 := 4 * i`, ghi `a[t1] := c`.
- **B.** Ở `B5`, xóa `t4 := 4 * i`, dùng `t1`.
- **C.** Ở `B5`, thay `t5 := a[t4]` bằng `t5 := t2`.
- **D.** Bỏ `i`: `B1` có `t1 := 0; lim := 4 * n`, `B2` thành `if t1 >= lim goto B6`, cuối `B5` là `t1 := t1 + 4`, mọi `4 * i` thay bằng `t1`.
- **E.** Ở `B4`, xóa `m := t2` vì từ đó tới hết `B5` không có lệnh nào đọc `m`.

(2) Viết bản cuối gồm A, B và D đã sửa.

| Ý | Điểm | Cần có | Cũng chấp nhận | Sai hay gặp |
|---|---|---|---|---|
| A | 1 | Đúng: `i` không đổi từ `B3` tới `B4` | | |
| B | 1 | Đúng: cả hai đường vào `B5` đều qua `B3`, `i` chưa đổi | | Sai "vì `B4` không tính `t1`" |
| C | 2 | Sai: `B4` ghi vào `a[t3]`. `n = 2`, `a = [1, 5]`: gốc `b = [0, 0]`, bản sửa `b = [0, 5]`. Sửa: giữ lệnh đọc | Mọi đầu vào có đi qua `B4` với `t2 ≠ c`; sửa bằng cách thêm `t2 := c` vào `B4`, trước `c := c + 1` | Đưa đầu vào không đi qua `B4`, vd `a = [5, 1]`: hai bản giống nhau |
| D | 2 | Sai: `i` bắt đầu từ 1. `n = 1`, `a = [3]`: gốc `b = [0]`, bản sửa `b = [3]`. Sửa: `t1 := 4` | Mọi `n ≥ 1` với `a[0] ≠ 0` | Bảo sai ở điều kiện `lim` |
| E | 2 | Sai: `m` được đọc ở `B3` vòng sau và ở `B6`. `n = 2`, `a = [1, 5]`: `res` là `5` và `1` | Mọi đầu vào có phần tử lớn hơn `a[0]` | Chỉ nêu lý do, không có đầu vào: 1 điểm |
| (2) | 2 | Mã bên dưới | Giữ `t5` hoặc đặt tên khác; `lim := n << 2` | Đọc `a[t1]` trước khi `B4` ghi |

```
B1: c := 0; m := a[0]; t1 := 4; lim := 4 * n
B2: if t1 >= lim goto B6
B3: t2 := a[t1]; if t2 <= m goto B5
B4: m := t2; a[t1] := c; c := c + 1
B5: t5 := a[t1]; b[t1] := t5; t1 := t1 + 4; goto B2
B6: res := m
```

Trên web, tl4 và tl5 theo khuôn `scenario` có `essay: true` như tl1–tl3: thêm 3 ý chọn để tự kiểm, lời giải và thang điểm nằm ở `explanation`.

| Bài | Ý tự kiểm | Đáp án · nhiễu |
|---|---|---|
| tl4 | Số khối và số cung | 7 và 8 · 7 và 9 (thêm `B4→B5`) · 6 và 7 (quên lệnh đầu `(15)`) · 8 và 8 (tách `(9)` thành khối riêng) |
| tl4 | Điều kiện thoát sau khi bỏ `i` | `t1 >= lim` với `lim = 8n` · `lim = 4n` · `t1 >= n` · giữ `i >= n` |
| tl4 | `res` và mảng `a` cuối | `4`; `9, 6, 7` · `0`; `9, 6, 7` · `4`; `9, 2, 7` · `4`; `6, 6, 6` |
| tl5 | Những sửa đổi nào sai? | C, D, E · chỉ C, D · chỉ D, E · B, C, D |
| tl5 | Đầu vào nào làm lộ lỗi của C? | `n = 2, a = [1, 5]` · `n = 2, a = [5, 1]` · `n = 1, a = [3]` · không có |
| tl5 | Sửa D thế nào? | `t1 := 4` ở `B1` · `lim := 4 * n - 4` · tăng `t1` ở đầu `B3` · đổi `>=` thành `>` |

## 5. Ngân hàng nhiễu mới
| Chủ đề | Hiểu sai | Câu bắt |
|---|---|---|
| CFG | Khối có lệnh nhảy **đi** thì đến được; quên cung tự lặp; không chia khối lại sau khi xóa mã | q25 |
| Peephole | Phủ định `<` là `>`; bỏ biến tạm mà không xét nó còn dùng không; hoán đổi không cần biến tạm | q26 |
| Dòng điều khiển | Xóa lệnh có nhãn khi vẫn còn lệnh `if` nhảy tới, dù điều kiện luôn sai | q27 |
| CSE | Giống chữ là cùng giá trị, khác chữ là khác giá trị | q28 |
| Mảng | Mọi lệnh ghi mảng đều làm mất mọi giá trị đã đọc; hoặc ghi `a[j]` không ảnh hưởng `a[i]` | q29, tl5(C) |
| Biến cảm ứng | Luôn bắt đầu từ 0; giữ chiều so sánh khi hệ số âm | q30, tl5(D) |
| Bất biến | Vế phải không đổi là đủ để chuyển ra ngoài | q31 |
| Nhiều lượt | Trong một lượt, phép đã chạy vẫn thấy kết quả của phép sau | q32 |
| CSE toàn cục | Toán hạng bị sửa trong vòng lặp thì không dùng lại được; tính ở mọi đường nhưng khác tên biến vẫn thay thẳng được | q33 |
| Mã chết | Không ai đọc ở **bên dưới** là chết; có lệnh đọc là sống | q34, tl5(E) |

## 6. Kiểm đáp án
Mục 6 của [web/tools/check-ch12.js](../web/tools/check-ch12.js) (`node web/tools/check-ch12.js`, khoảng 7 giây). Chạy ngày 22/12/2026: 61 kiểm tra của bản nháp và 20 phép đối chiếu với nội dung trong `ch12.js` **đều đúng**.

| Câu | Đã kiểm |
|---|---|
| q25 | Chia khối, dựng cung, dò khối không đến được, chia lại sau từng bước |
| q26 | Chạy hai đoạn trên 1500 đầu vào ngẫu nhiên, so mọi biến rồi so trừ `t` |
| q27 | Dò cả 120 thứ tự theo điều kiện của từng bước: chỉ một thứ tự đi được; mã cuối tương đương |
| q28, q29 | Chạy 500 và 800 đầu vào, tìm biến luôn bằng nhau |
| q30 | Thử 64 tổ hợp `b1`, `b2`, `b3` (thêm một giá trị `b1 = 58` ngoài `choices`): chỉ một tổ hợp đúng |
| q31 | Chuyển từng lệnh rồi so `res` |
| q32 | Bộ tối ưu chạy đúng 5 phép theo đề; thử lại trên bài Stanford WA4 #3 ra 3 lệnh như lời giải của họ |
| q33 | (a), (c) và các nhiễu của (c) bằng đầu vào ngẫu nhiên; (b), (d) chạy trực tiếp |
| q34 | Xóa từng nhóm lệnh rồi so `res` |
| tl4, tl5 | Lệnh đầu, cung, bản mẫu tương đương, số phép nhân; mọi phản ví dụ và cách sửa, kể cả `t2 := c` |

**Giới hạn:** "tương đương" nghĩa là không thấy khác biệt trên các đầu vào ngẫu nhiên, kèm lập luận trong lời giải; không phải chứng minh. Các số ở cột "Bẫy" và nhiễu của q33(b), (d), ý tự kiểm của tl4 tính tay, chưa kiểm bằng script.

## 7. Cách hiển thị
- Giữ quy ước [ch12.md](ch12.md) mục 9 (dùng `:=`, tên khối `B1`, `B2`). Mã ngắn của mỗi bảng giải nghĩa ngay trong đề.
- Các đoạn mã in hai cột ở trên chỉ để blueprint gọn; trên web viết một cột.
- Thẻ `tags` mới: `gia-tri-trung` (q28), `mang-trung-o` (q29), `bat-bien-vong-lap` (q31, tl4), `phan-vi-du` (tl5).

## 8. Quyết định đã chốt (22/12/2026)
Bạn duyệt blueprint cùng mục 1 và 2 theo đề xuất; mục 3 làm theo cách của các câu multi cũ.
1. **Nội dung vượt slide:** q31 và ý (4) của tl4 (đưa lệnh bất biến ra ngoài vòng lặp). Slide 12 chỉ đưa phép tính ra trước vòng lặp khi giảm chi phí (tr.34), không nêu bất biến. Đề xuất: giữ, gắn nhãn "mở rộng ngoài slide". Nếu bỏ: xóa q31 và phần `x * y` trong tl4.
2. **Tải nguồn về `refs/ch12-nang-cao/`:** 5 PDF công khai (UPC, Purdue, Stanford WA4, IITM final 2019, Michigan WA6; IITM khoảng 147 KB, Purdue khoảng 37 KB, ba file kia chưa ghi cỡ). Đề xuất: tải, kèm `README.md`.
3. **q34 chấm `partial`** như các câu multi khác của bài.

## 9. Lịch sử sửa
| Bản | Ngày | Nội dung |
|---|---|---|
| 1 | 22/12/2026 | Bản đầu: 10 câu trắc nghiệm, 2 tự luận |
| 2 | 22/12/2026 | Tự rà soát (mục 10): bổ sung quy tắc vào đề, sửa nhiễu và thang điểm; không đổi đáp án đúng |
| 2 (duyệt) | 22/12/2026 | Bạn duyệt; viết nội dung, gộp script, lưu nguồn |

## 10. Kết quả rà soát (bản 2)
Theo mục "Rà soát đề…" của [AGENTS.md](../AGENTS.md), dùng `assessment-validity-checker` và `coverage-audit`. Claude tự rà bài của mình, chưa có người thứ hai đọc.

**Độ hiệu lực:** mọi câu đòi lần vết hoặc lập luận trên mã mới, không trả lời được bằng nhớ slide. **Nguy cơ đo lệch:** q32 có đề dài nên một phần đo khả năng làm đúng quy trình; q25 sai số khối thì dễ kéo theo sai số cung. **Độ tin cậy:** trắc nghiệm chấm máy; tự luận có điểm từng ý và cột "Cũng chấp nhận", riêng phản ví dụ của tl5 phải chạy tay khi sinh viên đưa đầu vào khác.

### Nặng
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| N1 | q32 | Mơ hồ: thứ tự các phép trong một lượt quyết định đáp án | Đề ghi đủ 5 phép, thứ tự, chiều quét, và CSE so theo chữ | Đã sửa |
| N2 | q28 | Mơ hồ: `t4` trùng cả `t1` lẫn `t2` | Đề hỏi biến tạm **sớm nhất** | Đã sửa |
| N3 | q31 | Mơ hồ: `t3` phụ thuộc `t1` đang nằm trong vòng | Đề ghi "khi xét `t3`, coi như `t1` đã chuyển" | Đã sửa |
| N4 | q34(b) | Xóa riêng một trong hai lệnh `cnt` thì cách hiểu khác nhau | Phương án ghi rõ xóa **cả hai** | Đã sửa |

Không thấy trùng câu cũ. Gần nhất: tl4 với tl1 và tl3 (cùng kỹ năng chia khối và biến cảm ứng, nhưng tl4 có rẽ nhánh hai phía, mảng 8 byte và lệnh bất biến); q33 với q21(c), q23 (câu cũ chỉ rẽ nhánh, q33 có vòng lặp).

### Vừa
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| V1 | q28 | `T1` chiếm 3/5 ô, điền toàn `T1` được 60% | Giữ: ba ô bắt ba hiểu sai khác nhau, chấm từng ô | Giữ, báo bạn biết |
| V2 | q30 | Nhiễu `t2 > 14` (bản nháp) thực ra cũng đúng, vì `t2` nhảy từ 16 xuống 4 | Thay bằng `t2 < 56` | Đã sửa |
| V3 | q31, tl4(4) | Nội dung ngoài slide | Mức 3 trở lên, có nhãn, đề nêu quy tắc | Đã duyệt, giữ (mục 8.1) |
| V4 | tl5 | C trùng nguyên tắc với q29 (ghi mảng rồi đọc lại) | Giữ: mã khác, tl5 đòi tự tìm phản ví dụ | Giữ |

### Nhẹ
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| L1 | q25 | Có đếm cung tự lặp không | Đề ghi rõ có đếm | Đã sửa |
| L2 | q26 | "Tương đương" xét trên biến nào | Định nghĩa ba mã theo `t` | Đã sửa |
| L3 | tl4 | Lời giải UPC có chỗ in `u+v` thay cho `u-v` ở bài 1 | Không dùng lại đáp án của nguồn | Không cần sửa |
