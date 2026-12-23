# Đề nâng cao Bài 2 – Các pha chính của chương trình dịch

Trạng thái: **ĐÃ DUYỆT** (23/12/2026, bản 1). Nội dung: `web/data/ch02.js`. Bổ sung cho [ch02.md](ch02.md) (đã duyệt).
Kiểm đáp án: `node web/tools/check-ch02-nang-cao.js`.

## 0. Nguồn và mức độ tin cậy
| Nguồn | Mức đọc được | Lời giải | Dùng cho |
|---|---|---|---|
| [Princeton COS 320, giữa kỳ 2017, câu 5](https://www.cs.princeton.edu/courses/archive/spring18/cos320/exams/midterm-2017.pdf) | toàn văn | không | q22 (phân loại lỗi theo pha) |
| [UW CSE 401, giữa kỳ 23sp](https://courses.cs.washington.edu/courses/cse401/23au/exams/cse401midtermsol23sp.pdf) | câu 1–5, hình hơi xáo trộn | có | q21 (câu 2), q24 (câu 4: không có từ khóa dành riêng) |
| [Toronto CSC488, giữa kỳ 2015, câu 3](https://www.cs.toronto.edu/~pdm/csc488/winter2019/tests/csc488h1s2015.midterm.solution.pdf) | chỉ có lời giải, không có đề | có | q23 (tự chèn dấu `;`) |
| [GATE CSE 2000, đếm từ tố](https://questions.examside.com/past-years/gate/question/the-number-of-tokens-in-the-following-c-statement-isprintfi-gate-cse-2000-marks-1-wj6lisrr2xbjudtk.htm) | toàn văn | có | q21 |
| Slide Bài 2, xem bằng ảnh | cả 17 trang | | mọi câu |

Không đọc được: UW 09wi và 11au (phải đăng nhập), GATE Overflow (403). Đề tiếng Việt: chỉ thấy bộ trắc nghiệm VietJack, lời giải bị khóa; không dùng. Các câu còn lại là dạng thường gặp, **do Claude soạn**. Mọi ví dụ đều viết mới. Ba PDF lưu ở [refs/ch02-nang-cao/](../refs/ch02-nang-cao/README.md).

## 1. Vì sao quiz hiện tại còn dễ
| Dạng | Đã có | Còn thiếu |
|---|---|---|
| Tách từ tố | q08, q13: lexeme đã tách sẵn, chỉ phân loại | Tự tách khi các ký tự dính nhau, có chuỗi và chú thích |
| Phân loại lỗi | q15: lỗi lộ rõ | Lỗi dễ xếp nhầm pha; lỗi không pha nào bắt được; chương trình có nhiều lỗi |
| Ranh giới giữa các pha | q01, q20 (kiến trúc) | Một quy tắc nên cài ở pha nào, vì sao |
| Đọc BNF, cây | q09, q10, q14: gọi tên ký hiệu | Xét câu có dựng được cây không; đếm nút |
| Ép kiểu | q11, q16: luôn đúng một `inttoreal` lên hằng | Ép kiểu lên biến, lên kết quả trung gian; gán không hợp lệ |
| Mã trung gian → mã đích | q16, q17, tl1: cùng khuôn `a + b * hằng` | Phép trừ, ngoặc; nhiều đoạn mã khác nhau cùng đúng; truy ngược pha gây lỗi |

## 2. Mục tiêu bổ sung
| ID | Mục tiêu | Mức |
|---|---|---|
| MT2b | Tách và đếm từ tố khi ký tự dính nhau, có chuỗi và chú thích | Vận dụng |
| MT3b | Xét một câu có cây cú pháp theo văn phạm mới không, đếm nút của cây | Vận dụng |
| MT4b | Tìm pha đầu tiên phát hiện lỗi, kể cả lỗi không pha nào phát hiện | Vận dụng |
| MT4c | Xác định vị trí và số phép `inttoreal` cần chèn | Vận dụng |
| MT5b | Xét tính đúng của mã trung gian, mã tối ưu, mã đích không theo khuôn tr.5 | Vận dụng |
| MT6b | Phân công quy tắc cho pha phù hợp; truy ngược pha gây lỗi | Vận dụng cao |

Phần **vượt slide**: tự chèn `;` (q23), từ khóa không dành riêng (q24).

## 3. Phân bố
| Mức | Câu mới | Số |
|---|---|---|
| 3 Vận dụng | q21, q22, q25, q26, q28, q30, q31, q32 | 8 |
| 4 Vận dụng cao | q23, q24, q27, q29, tl2, tl3 | 4 + 2 |

Loại: 6 table, 2 multi, 1 single, 3 scenario, 2 tự luận. Sau bổ sung: 32 câu trắc nghiệm + 3 tự luận.

## 4. Danh sách câu
✓ là đáp án đúng. Phần sau dấu hai chấm ở phương án là `why`, không hiển thị trong phương án.

### q21 · table · mức 3 · MT2b · tr.6–7
Mỗi dòng có bao nhiêu từ tố? Quy ước trong đề: bộ từ vựng luôn lấy từ tố **dài nhất** có thể; toán tử gồm `:= + ++ - * / > >= >>`; số viết không kèm dấu, có thể có phần mũ; cả chuỗi trong nháy kép là một từ tố; khoảng trắng và chú thích `/* */` bị bỏ.

| Dòng | Đáp án | Cách tách, bẫy |
|---|---|---|
| `a:=b+++c;` | 7 | `a` `:=` `b` `++` `+` `c` `;` |
| `if(x1>=10)y:=x1>>2;` | 12 | `>=`, `:=`, `>>` mỗi cái là một từ tố |
| `s := "a + b := 1"; /* x := 2; */` | 4 | không tách bên trong chuỗi, chú thích |
| `whilex := while1+while 1;` | 7 | `whilex`, `while1` là định danh |
| `x:=3.14E2-y3;` | 6 | `3.14E2` là một số |

### q22 · table · mức 3 · MT4b · tr.3, 6–15
Pha **đầu tiên** phát hiện lỗi? Mã: `TV`, `CP`, `NN`, `CHAY` = qua được cả ba pha phân tích, lỗi chỉ lộ khi chạy. Quy ước: `n`, `m` nguyên, `x` thực, hàm `f` có đúng một tham số nguyên; `var`, `if`, `then` là từ khóa; `>`, `=`, `>=` đều là toán tử; số hệ 16 viết `0x` rồi các chữ số `0`–`9`, `A`–`F`; số viết liền với chữ cái không hợp lệ là lỗi từ vựng; chuỗi phải đóng trên cùng dòng. Trình biên dịch không tính trước giá trị biểu thức.

| Đoạn mã | Đáp án | Vì sao |
|---|---|---|
| `n := 0x1G;` | TV | `G` không phải chữ số hệ 16 |
| `if n > = 3 then n := 0;` | CP | `>` và `=` đều hợp lệ, nhưng thành hai từ tố liền nhau |
| `n := f(1, m);` | NN | đúng dạng lời gọi, sai số tham số |
| `var := n + 1;` | CP | `var` là từ tố hợp lệ, nhưng lệnh gán phải bắt đầu bằng định danh |
| `x := 10 / (m - m);` | CHAY | đúng cú pháp và kiểu; mẫu số bằng 0 khi chạy |
| `n := "12;` | TV | chuỗi không đóng |

### q23 · scenario · mức 4 · MT6b · tr.2–3, 6, 8 · mở rộng ngoài slide
Bộ từ vựng bỏ mọi khoảng trắng và dấu xuống dòng, không gửi chúng sang pha sau. Người ta thêm hai quy tắc. **QT1:** nếu từ tố cuối dòng là định danh, số hoặc `)` thì tự chèn `;` vào cuối dòng. **QT2:** lệnh `if` không có `else` được coi như có nhánh `else` rỗng.
- (a) single: cài mỗi quy tắc ở pha nào?
  - ✓ QT1 ở từ vựng, QT2 ở cú pháp: chỉ bộ từ vựng thấy chỗ xuống dòng; muốn biết `if` có `else` hay không phải biết lệnh kết thúc ở đâu.
  - Cả hai ở từ vựng: bộ từ vựng không biết `else` nào thuộc `if` nào.
  - Cả hai ở cú pháp: dấu xuống dòng đã bị bỏ.
  - QT1 ở cú pháp, QT2 ở ngữ nghĩa: đảo trách nhiệm.
- (b) table: áp dụng QT1 cho đoạn dưới. Số dấu `;` được chèn: **3**. Tổng số từ tố sau khi chèn: **14**.
```
x := a
+ b
y := f(
c)
```
- (c) single: mọi lệnh ở đây phải có dạng `định danh := biểu thức ;`, biểu thức không bắt đầu bằng dấu. Chuyện gì xảy ra?
  - ✓ Lỗi cú pháp tại `+`; đưa `+` lên cuối dòng 1 thì hết lỗi: khi đó dòng 1 kết thúc bằng toán tử nên không bị chèn `;`.
  - Lỗi từ vựng tại `+`: `+` là từ tố hợp lệ.
  - Lỗi cú pháp tại `f(`: dòng 3 kết thúc bằng `(` nên không bị chèn.
  - Không lỗi, dịch thành `x := a + b`: `;` đã ngắt lệnh sau `a`.

### q24 · scenario · mức 4 · MT6b, MT2b · tr.6–8 · mở rộng ngoài slide
Một ngôn ngữ **không dành riêng** từ khóa: được đặt tên biến là `if`, `then`. Văn phạm:
```
<stmt>   → if <cond> then <assign> | <assign>
<cond>   → id = id
<assign> → id := id
```
Câu: `if if = then then then := if`
- (a) single: vai trò của sáu từ `if`/`then` theo thứ tự xuất hiện (TK = từ khóa, DD = định danh)?
  - ✓ TK DD DD TK DD DD
  - TK DD TK DD DD DD: coi `then` đầu tiên là từ khóa, `<cond>` mất vế phải.
  - TK DD DD DD TK DD: không còn `then` ngay sau `<cond>`.
  - TK TK TK TK TK TK: cách của bộ từ vựng chỉ so mặt chữ; câu sẽ sai cú pháp.
- (b) single: thành phần nào có đủ thông tin để phân biệt?
  - ✓ Bộ phân tích cú pháp, nhờ vị trí trong câu lệnh: hai lần xuất hiện có mặt chữ giống hệt nhau.
  - Bộ từ vựng, nhờ quy tắc lấy từ tố dài nhất: độ dài không giúp gì ở đây.
  - Bộ phân tích ngữ nghĩa, nhờ biết biến tên `if` đã khai báo: chỉ biết có biến đó, không biết chỗ nào là biến; vả lại phải có cây mới tới được pha này.
  - Không pha nào, vì câu có nhiều cây: chỉ có đúng một cách gán vai trò hợp văn phạm.

### q25 · multi (partial) · mức 3 · MT3b · tr.9, 11–13
```
<Khoi>   → begin <DsLenh> end
<DsLenh> → <Lenh> | <Lenh> ; <DsLenh>
<Lenh>   → id := <Bthuc> | print ( <Bthuc> ) | <Khoi>
<Bthuc>  → <Bthuc> + <Hang> | <Hang>
<Hang>   → id | num | ( <Bthuc> )
```
Dãy từ tố nào dựng được cây có gốc là ký hiệu đầu `<Khoi>`?
- ✓ `begin begin print ( num ) end ; id := ( num + id ) + num end`
- ✓ `begin print ( ( id ) ) end`
- ✓ `begin id := num + id end`
- `begin id := num ; end`: sau `;` phải có `<DsLenh>`, mà `<Lenh>` không rỗng.
- `begin print id end`: thiếu ngoặc.
- `id := num`: là `<Lenh>` đúng, nhưng gốc phải là `<Khoi>`.

### q26 · table · mức 3 · MT3b · tr.10–12
Cùng văn phạm q25 (in lại trong đề). Cây cú pháp của `begin print ( id + num ) ; id := num end` có bao nhiêu: nút lá **12**; nút trong (kể cả gốc) **11**; nút mang nhãn `<Bthuc>` **3**. Bẫy: bỏ các nút chỉ có một con; quên nút `<DsLenh>` thứ hai.

### q27 · scenario · mức 4 · MT6b, MT5b · tr.5, 12, 14
`<assignment> → id := <expression>`, `<expression> → <expression> - <expression> | <expression> * <expression> | id`. Câu: `x := a - b - c * d`. Thứ tự tính hai nhánh con của một nút không quan trọng.
- (a) multi (partial): đoạn mã nào có thể sinh ra từ **một** cây cú pháp nào đó của câu?
  - ✓ `temp1 := c * d; temp2 := a - b; x := temp2 - temp1`: cây `(a - b) - (c * d)`.
  - ✓ `temp1 := b - c; temp2 := temp1 * d; x := a - temp2`: cây `a - ((b - c) * d)`.
  - ✓ `temp1 := c * d; temp2 := b - temp1; x := a - temp2`: cây `a - (b - (c * d))`.
  - `temp1 := c * d; temp2 := a - b; x := temp1 - temp2`: đảo hai vế của phép trừ.
  - `temp1 := a - c; temp2 := temp1 * d; x := temp2 - b`: đổi thứ tự các lá.
  - `temp1 := a - b; temp2 := b - c; x := temp1 * temp2`: dùng `b` hai lần, mất `d`.
- (b) single: với `a = 20`, `b = 8`, `c = 2`, `d = 3`, chương trình in `x = 42`. Bộ cú pháp đã chọn cây nào?
  - ✓ `(a - (b - c)) * d`
  - `((a - b) - c) * d`: 30.
  - `a - ((b - c) * d)`: 2.
  - `a - (b - (c * d))`: 18.
  - `explanation`: câu có 5 cây cho 5 giá trị 2, 6, 18, 30, 42; chỉ 6 đúng theo quy ước thường. Không pha nào sau cú pháp báo lỗi.

### q28 · table · mức 3 · MT4c · tr.5, 15
`i`, `j` nguyên; `r`, `x` thực. Quy tắc trong đề: `*` trước `+`, cùng mức tính từ trái sang; hai toán hạng cùng nguyên thì tính nguyên; một nguyên một thực thì chèn `inttoreal` vào toán hạng nguyên (kể cả hằng); gán nguyên cho biến thực thì chèn `inttoreal`; gán thực cho biến nguyên là lỗi. Gõ **số** phép `inttoreal`, hoặc `LOI`.

| Lệnh | Đáp án | Chỗ chèn |
|---|---|---|
| `x := i * j + r` | 1 | lên tích `i * j`, không phải lên `i` và `j` |
| `x := r * i + j * 2` | 2 | `i`; tích `j * 2` |
| `x := i + j + r + 1` | 2 | tổng `i + j`; hằng `1` |
| `i := j * 2 + r` | LOI | vế phải là thực |
| `x := i + j * 2` | 1 | cả vế phải, lúc gán |
| `i := j + 1` | 0 | |

### q29 · table · mức 4 · MT6b, MT5b · tr.4–5, 16–17
Câu lệnh `P := (Q + 3) * S`; `P`, `Q`, `S` thực, ứng với `id1`, `id2`, `id3`. Ba pha đầu đã kiểm là đúng. Mỗi hàng là đầu ra ba pha sau của một trình biên dịch thử nghiệm. Tìm **pha đầu tiên mà đầu ra không còn đúng nghĩa của câu lệnh nguồn**: `MG`, `TU`, `MD`, hoặc `DUNG` nếu cả ba đều đúng. Quy ước `OP src, dst` như tr.5.
```
IR-A: temp1 := inttoreal(3)      IR-B: temp1 := inttoreal(3)
      temp2 := id2 + temp1             temp2 := temp1 * id3
      temp3 := temp2 * id3             temp3 := id2 + temp2
      id1 := temp3                     id1 := temp3

TU-A: temp1 := id2 + 3.0         TU-B: temp1 := id3 * 3.0      TU-C: id1 := id2 + 3.0
      id1 := temp1 * id3               id1 := id2 + temp1            id1 := id1 * id3

MD-A: MOVF id3, R1       MD-B: MOVF id2, R1       MD-C: MOVF id3, R2
      MOVF id2, R2             ADDF #3.0, R1            MULF #3.0, R2
      ADDF #3.0, R2            MOVF id3, R2             MOVF id2, R1
      MULF R2, R1              MULF R1, R2              ADDF R2, R1
      MOVF R1, id1             MOVF R1, id1             MOVF R1, id1
```
| Hàng | Đáp án | Vì sao |
|---|---|---|
| IR-A → TU-A → MD-B | MD | tích nằm ở `R2` nhưng lưu `R1` |
| IR-A → TU-C → MD-A | DUNG | TU-C dùng `id1` làm biến tạm; MD-A đổi vai hai thanh ghi; cả hai vẫn đúng |
| IR-A → TU-B → MD-C | TU | TU-B tính `Q + 3 * S`; MD-C dịch trung thành từ đó |
| IR-B → TU-B → MD-C | MG | cùng mã đích với hàng trên, nhưng sai từ IR-B |
| IR-B → TU-A → MD-A | MG | kết quả cuối đúng nhờ may; IR-B vẫn sai |

### q30 · single · mức 3 · MT5b · tr.4–5, 16
`Tb := Tong / SoSv + 1`; `Tb`, `Tong` thực (`id1`, `id2`), `SoSv` **biến nguyên** (`id3`). Mỗi lệnh có tối đa một phép toán, hai toán hạng phải cùng kiểu. Mã sau tối ưu nào **đúng và ngắn nhất**?
- ✓ `temp1 := inttoreal(id3); temp2 := id2 / temp1; id1 := temp2 + 1.0`: `SoSv` chỉ biết khi chạy nên không tính trước được.
- `temp1 := id2 / id3; id1 := temp1 + 1.0`: chia thực cho nguyên, thiếu ép kiểu.
- `temp1 := inttoreal(id3); id1 := id2 / temp1 + 1.0`: lệnh cuối có hai phép toán.
- `temp1 := inttoreal(id3); temp2 := inttoreal(1); temp3 := id2 / temp1; id1 := temp3 + temp2`: đúng nhưng chưa tính trước `inttoreal(1)`.
- `temp1 := inttoreal(id3); temp2 := temp1 + 1.0; id1 := id2 / temp2`: tính `Tong / (SoSv + 1)`.

### q31 · multi (partial) · mức 3 · MT5b · tr.5, 17
Đoạn nào tính đúng `id1 := id2 - id3 * id4`? (`SUBF src, dst` là `dst := dst - src`.)
- ✓ `MOVF id3, R1; MULF id4, R1; MOVF id2, R2; SUBF R1, R2; MOVF R2, id1`
- ✓ `MOVF id4, R1; MULF id3, R1; MULF #-1.0, R1; ADDF id2, R1; MOVF R1, id1`: đổi dấu rồi cộng.
- `MOVF id3, R1; MULF id4, R1; SUBF id2, R1; MOVF R1, id1`: ngược dấu.
- `MOVF id2, R1; SUBF id3, R1; MULF id4, R1; MOVF R1, id1`: tính `(id2 - id3) * id4`.
- `MOVF id2, R1; MOVF id3, R2; MULF id4, R2; SUBF R2, R1; MOVF R2, id1`: hiệu ở `R1` nhưng lưu `R2`.

### q32 · table · mức 3 · MT6b · tr.3–8, 15–17
Mỗi yêu cầu thay đổi chỉ cần sửa **một** pha. Mã: `TV`, `CP`, `NN`, `MG`, `TU`, `MD`.

| Yêu cầu | Đáp án |
|---|---|
| Đổi dấu chú thích từ `{ … }` sang `(* … *)` | TV |
| Cho phép bỏ ngoặc quanh điều kiện của `while` | CP |
| Không tự đổi nguyên sang thực nữa; trộn hai kiểu thì báo lỗi | NN |
| Cho phép dấu `_` trong tên biến | TV |
| Thay `x * 2.0` bằng `x + x` trên mã 3 địa chỉ đã sinh | TU |
| Máy đích mới không có lệnh nhân, phải gọi thủ tục thư viện; mã trung gian giữ nguyên | MD |

`MG` là mã thừa để tránh loại trừ.

### tl2 · tự luận · mức 4 · MT2b, MT4c, MT5b · tr.5–17
Dịch `Luong := (Cong - nghi) * Gia + 50` qua 6 pha. `Luong`, `Cong`, `Gia` thực (`id1`, `id2`, `id4`), `nghi` **nguyên** (`id3`), `50` nguyên. Máy đích có thêm lệnh `ITOF src, dst` (đổi nguyên sang thực rồi chép), hai thanh ghi `R1`, `R2`; mỗi lệnh số học có đích là thanh ghi. Văn phạm:
```
<assignment> → id := <expression>
<expression> → <expression> + <term> | <expression> - <term> | <term>
<term>       → <term> * <factor> | <factor>
<factor>     → ( <expression> ) | id | num
```
Lời giải:
1. 11 từ tố: `id1 := ( id2 - id3 ) * id4 + num`.
2. Cây (duy nhất): gốc của vế phải là `+`; nhánh trái là `*`; dưới `*` là ngoặc chứa `-`.
3. Hai phép ép kiểu: `inttoreal(id3)`, `inttoreal(50)`; mọi nút biểu thức còn lại kiểu thực.
4. `temp1 := inttoreal(id3)` · `temp2 := id2 - temp1` · `temp3 := temp2 * id4` · `temp4 := inttoreal(50)` · `temp5 := temp3 + temp4` · `id1 := temp5`.
5. `temp1 := inttoreal(id3)` · `temp2 := id2 - temp1` · `temp3 := temp2 * id4` · `id1 := temp3 + 50.0`. Không bỏ được `inttoreal(id3)` vì giá trị `nghi` chỉ biết khi chạy.
6. `ITOF id3, R2` · `MOVF id2, R1` · `SUBF R2, R1` · `MULF id4, R1` · `ADDF #50.0, R1` · `MOVF R1, id1`. Kiểm: `Cong = 26`, `nghi = 2`, `Gia = 10.5` cho `302`.

| Ý chấm (10đ) | Điểm |
|---|---|
| (1) đủ 11 từ tố, `:=` là một | 1 |
| (2) đúng thứ bậc `+`, `*`, ngoặc; có đủ nút trung gian | 2 |
| (3) mỗi phép ép kiểu 1đ | 2 |
| (4) 6 lệnh đúng thứ tự, mỗi lệnh tối đa một phép toán | 2 |
| (5) gấp hằng `50.0` và bỏ `temp5` (0,5đ); giữ `inttoreal(id3)` (0,5đ) | 1 |
| (6) trừ đúng chiều, lưu đúng thanh ghi (1,5đ); kiểm số (0,5đ) | 2 |

Cũng chấp nhận: đổi vai `R1`, `R2`; nạp `id2` trước `ITOF`; đánh số biến tạm khác; tính `inttoreal(50)` sớm hơn ở bước 4. Lỗi hay gặp: `ITOF id3, R2` rồi `SUBF id2, R2` (ngược dấu, ra −202); chỉ ép kiểu hằng `50`.

| Câu con | ✓ | Nhiễu |
|---|---|---|
| tl2.1 Pha ngữ nghĩa chèn `inttoreal` vào đâu? (single) | `id3` và `50` | chỉ `50` · chỉ `id3` · `id2 - id3` và `50` |
| tl2.2 Mã sau tối ưu ngắn nhất? (single) | bản 4 lệnh ở bước 5 | bản đó nhưng bỏ `inttoreal`, viết `id2 - id3` · bản đó nhưng `id1 := temp3 + 50` · `temp1 := inttoreal(id3); temp2 := id2 - temp1; temp3 := id4 + 50.0; id1 := temp2 * temp3` |
| tl2.3 Assembly đúng? (single) | bản ở bước 6 | trừ ngược `SUBF id2, R2` · cộng `50.0` vào `Gia` trước khi nhân · dòng cuối `MOVF id1, R1` |

### tl3 · tự luận · mức 4 · MT4b, MT6b · tr.3, 6–15
Trình biên dịch dừng ở pha đầu tiên có lỗi, sau khi báo **mọi** lỗi của pha đó. Mỗi tên chưa khai báo chỉ báo một lần. `/` luôn cho kết quả thực; nguyên tự đổi sang thực khi cần, chiều ngược lại là lỗi; số viết liền chữ cái là lỗi từ vựng; `while` có dạng `while ( điều kiện ) do lệnh`.
```
 1  var n, tong : integer; tb : real;
 2  begin
 3    n := 12ab;
 4    tong := 0;
 5    while (n > 0 do
 6      tong = tong + n;
 7    tb := tong / n;
 8    n := tb;
 9    dem := dem + 1
10  end
```
1. Liệt kê mọi lỗi, xếp theo pha. 2. Người viết sửa hết lỗi được báo rồi dịch lại; tới lần thứ mấy thì dịch xong, mỗi lần báo gì? 3. Giả sử đã sửa dòng 3 thành `n := 12`. Khi chạy, chương trình còn sai ở đâu, và vì sao không pha nào báo? 4. Bạn cùng lớp sửa bằng cách thêm `n := n - 1` vào thân vòng lặp. Đủ chưa?

Lời giải:
- (1) Từ vựng: dòng 3 (`12ab`). Cú pháp: dòng 5 (thiếu `)`), dòng 6 (`=` thay vì `:=`). Ngữ nghĩa: dòng 8 (gán thực cho nguyên), dòng 9 (`dem` chưa khai báo). Dòng 7 **không** lỗi: hai số nguyên chia nhau cho kết quả thực, gán vào biến thực.
- (2) Lần 4. Lần 1 báo dòng 3; lần 2 báo dòng 5, 6; lần 3 báo dòng 8, 9; lần 4 dịch xong.
- (3) Vòng lặp vô hạn: `n` không đổi trong thân. Câu lệnh đúng cú pháp và đúng kiểu; ba pha phân tích không xét chương trình có làm đúng ý định không.
- (4) Chưa. Vòng lặp dừng khi `n = 0`, rồi dòng 7 chia cho 0. Cần lưu số lượng ban đầu vào biến khác. Thân hai lệnh còn phải bọc `begin … end`.

| Ý chấm (10đ) | Điểm |
|---|---|
| (1) mỗi lỗi đúng dòng và đúng pha 1đ; kết tội oan dòng 7 trừ 1đ | 5 |
| (2) lần 4 (0,5đ), nội dung từng lần (1đ) | 1,5 |
| (3) lặp vô hạn (1đ), giải thích (0,5đ) | 1,5 |
| (4) chia cho 0 (1,5đ), cách sửa hợp lý (0,5đ) | 2 |

Cũng chấp nhận: (4) mọi cách sửa giữ được số lượng ban đầu, như dùng biến đếm riêng. Chỉ chuyển dòng 7 lên trước vòng lặp thì `tong` chưa được cộng, không có điểm cách sửa.

| Câu con | Loại | ✓ | Nhiễu |
|---|---|---|---|
| tl3.1 Điền `TV`, `CP`, `NN`, `OK` cho dòng 3–9 | table | TV, OK, CP, CP, OK, NN, NN | |
| tl3.2 Lần dịch thứ mấy thì thành công? | single | 4 | 2 (báo mọi lỗi một lần) · 3 (quên lần dịch thành công) · 6 (mỗi lần một lỗi) |
| tl3.3 Sau khi dịch xong và sửa như bạn cùng lớp? | single | Vòng lặp dừng nhưng dòng 7 chia cho 0 | Chạy đúng · Vẫn lặp vô hạn · Lỗi kiểu ở dòng 7 |

## 5. Ngân hàng nhiễu mới
Tách từ tố bên trong chuỗi; tên bắt đầu bằng từ khóa bị tách; dùng từ khóa làm tên biến là lỗi ngữ nghĩa; mọi lỗi đều bị trình biên dịch bắt; quy tắc nào cũng cài được ở mọi pha; ép kiểu lên từng toán hạng nguyên thay vì lên kết quả; `inttoreal` của biến tính trước được; mã khác khuôn là mã sai; mã đích sai thì lỗi ở pha sinh mã đích; kết quả cuối đúng thì mọi pha đúng; phép trừ đổi chỗ được.

## 6. Kiểm đáp án
Chạy ngày 23/12/2026: **79/79 đúng**. Script đọc đề và đáp án từ `web/data/ch02.js`.

| Câu | Cách kiểm |
|---|---|
| q21–q23, tl3 | bộ từ vựng, cú pháp, ngữ nghĩa nhỏ viết riêng; tl3 thử từng lỗi một và mô phỏng các lần dịch |
| q24 | thử cả 64 cách gán vai trò, chỉ một cách hợp văn phạm |
| q25–q27, tl2 | liệt kê mọi cây cú pháp; q27 so công thức của từng đoạn mã với cả 5 cây |
| q28 | bộ kiểm kiểu, đếm phép ép kiểu |
| q27, q29–q31, tl2 | chạy mã trung gian và Assembly trên 3 bộ giá trị; mỗi nhiễu sai đúng như `why` |

Giới hạn: tính đúng của mã chỉ thử trên 3 bộ giá trị. **Chỉ lập luận, không có script:** q23(a), q24(b), q32, nhiễu của tl2.1, tl3.3.

## 7. Cách hiển thị
Như Bài 2 gốc: `→`, mã `TV`, `CP`, `NN`, `MG`, `TU`, `MD`, `TK`, `DD`, quy ước `OP src, dst`. Mã mới: `CHAY`, `LOI`, `DUNG`, `OK`. Các đoạn mã trong phương án viết mỗi lệnh một dòng. Thẻ `tags` mới: `nang-cao`, `ranh-gioi-pha`, `ep-kieu`; còn lại dùng thẻ của Bài 2. Mọi `explanation` ghi "theo dạng …" hoặc "do Claude soạn".

## 8. Quyết định
Bạn đã duyệt cả 4 mục theo đề xuất ngày 23/12/2026.
1. **Duyệt 12 câu và 2 tự luận ở mục 4.**
2. **Giữ q23, q24** dù vượt slide? Đề xuất giữ, ghi nhãn "mở rộng ngoài slide": đề đã nêu đủ quy tắc, và đây là câu duy nhất hỏi *vì sao* việc nào thuộc pha nào.
3. **Lưu 3 PDF** (Princeton, UW 23sp, Toronto) vào `refs/ch02-nang-cao/` kèm `README.md`? Đề xuất lưu.
4. **`partial: true`** cho q25, q27(a), q31. Đề xuất bật.

## 9. Lịch sử sửa
Bản 1 (22/12/2026): bản đầu. Các lỗi ghi "đã sửa" ở mục 10 được sửa khi soạn, trước khi trình.
23/12/2026: duyệt, viết nội dung vào web; làm rõ ý "cũng chấp nhận" của tl3.

## 10. Kết quả rà soát
Theo skill `assessment-validity-checker`. Bộ câu đo việc **theo vết và phân định trách nhiệm** giữa các pha, không trả lời được chỉ bằng nhớ slide.

| Mức | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Nặng | q22 | Ý ban đầu dùng từ khóa gõ sai, trùng `ch1-q13` (`fro`) | Thay bằng `var := n + 1` | đã sửa |
| Nặng | q27 | Ý ban đầu hỏi số cây, trùng dạng Bài 3 | Hỏi mã nào sinh được từ một cây, và truy ngược cây từ kết quả | đã sửa |
| Nặng | q23(a) | QT2 ban đầu là "được bỏ `;` trước `}`": bộ từ vựng cũng tự làm được nên hai đáp án đều bảo vệ được | Đổi thành nhánh `else` rỗng | đã sửa |
| Nặng | q29 | Hàng 5 có kết quả cuối đúng, dễ cãi là `DUNG` | Đề định nghĩa rõ "pha đầu tiên mà đầu ra không còn đúng nghĩa" | đã sửa |
| Vừa | q29 | Đề dài, nhiều đoạn mã | Dùng chung 8 đoạn có nhãn thay vì 15 đoạn riêng | giảm nhẹ |
| Vừa | q32 | Mỗi mã dùng một lần thì đoán được bằng loại trừ | Lặp `TV`, để thừa `MG` | đã sửa |
| Vừa | q30 → tl2 | q30 cho thấy `inttoreal` của biến không tính trước được | Giữ: chỉ chuyển được nguyên tắc, khác biểu thức | không sửa |
| Vừa | tl3.1 → tl3.2 | Bảng cho thấy có ba pha báo lỗi nên suy ra được 4 | Giữ: đó là bước suy luận cần đo | không sửa |
| Nhẹ | q22 | Cùng dạng bảng với `ch2-q15`, `ch1-q13` | Giữ: khác lỗi, thêm mã `CHAY` | không sửa |
| Nhẹ | q25, q26 | Dùng chung một văn phạm | Giữ: 2 câu, dưới mức tối đa 3 | không sửa |

Rà soát do chính Claude làm trên đề do Claude soạn, **chưa có người khác soát**.
