# Đề nâng cao Bài 1 – Bộ xử lý ngôn ngữ và trình biên dịch

Trạng thái: **ĐÃ DUYỆT** (23/12/2026, bản 2, cả bốn đề xuất ở mục 8). Nội dung: `web/data/ch01.js`. Bổ sung cho [ch01.md](ch01.md) (đã duyệt).
Kiểm đáp án: `node web/tools/check-ch01.js` (66/66, có biên dịch thật bằng gcc 14.2 và đối chiếu `web/data/ch01.js`).

## 0. Nguồn và mức độ tin cậy
| Nguồn | Mức đọc được | Dùng cho |
|---|---|---|
| Rhodes University, đề và lời giải: [2004](https://www.cs.ru.ac.za/compilerbook/Courseware/courses/exam/exam04s.htm) câu A2, [2001](https://www.cs.ru.ac.za/compilerbook/Courseware/courses/exam/exam01s.htm) câu 2, [bài tập 2000](https://www.cs.ru.ac.za/compilerbook/Courseware/courses/00/tut20s.htm), [test 2004](https://www.cs.ru.ac.za/compilerbook/Courseware/courses/04/test1.htm) câu 2–4 | đọc qua bản tóm tắt của công cụ web | q20, q21, q23 (dạng đề); tl1 (d) |
| Bremen, [lời giải bootstrapping](https://www.informatik.uni-bremen.de/agbkb/lehre/ccfl/Material/sol.pdf) (bài 2, Java/JVM) | trích được chữ, hình bị xáo trộn | q22 (dạng "có máy ảo và trình biên dịch tự viết") |
| GATE CSE [1995](https://questions.examside.com/past-years/gate/question/a-linker-is-given-object-modules-for-a-set-of-programs-that-gate-cse-1995-marks-1-rvcrao0rbishimm5.htm) (nội dung tệp đối tượng) | đọc được | q29 |
| GATE CS [2004](https://www.geeksforgeeks.org/compiler-design/compilers-set-2) (tham chiếu giữa hai tệp được giải quyết lúc nào) | đọc được | q24 |
| CMU 15-213, bài tập liên kết | **không đọc được** (đòi đăng nhập; máy chủ không trả lời) | không dùng |
| Còn lại | dạng bài thường gặp, **do Claude soạn** | q25–q28, q30–q32, tl2 |

Chưa tải file nào về `refs/`. Không tìm thấy đề tiếng Việt nào về các dạng này (chỉ có bộ trắc nghiệm VietJack phần lớn khóa sau VIP).

## 1. Vì sao quiz hiện tại còn dễ
| Dạng | Đã có | Còn thiếu |
|---|---|---|
| Ba ngôn ngữ của trình biên dịch | q05, q14 (đọc ba ngôn ngữ), q18 (một lần dịch) | **Chuỗi** nhiều lần dịch: chuyển sang máy mới, trình biên dịch tự dịch chính nó |
| Chuỗi nhiều tệp | q07, q08, q15 (nhớ thứ tự), q17b (thiếu `b.o`) | Lỗi nằm ở khâu này nhưng lộ ở khâu khác; dịch lại tệp nào; địa chỉ logic đổi sang tuyệt đối ra sao |
| Ba mô hình dịch | q10, q11, q16, q19a (nhận dạng, ưu nhược điểm) | Tính chi phí; thời điểm báo lỗi; suy ra mô hình từ quan sát |
| Bộ xử lý ngôn ngữ | q04 (ghép tên) | Áp đúng định nghĩa tr.15 và tr.19 cho công cụ lạ |
| Cú pháp và ngữ nghĩa | q03, q13 (phân loại lỗi) | Cùng cách viết nhưng khác nghĩa giữa hai ngôn ngữ |
| Tự luận | không có | tl1, tl2 |

Trong 19 câu cũ chỉ có 3 câu mức 4.

## 2. Mục tiêu bổ sung
| ID | Mục tiêu | Mức | Phạm vi |
|---|---|---|---|
| MT3b | Lập và kiểm chuỗi dịch để có trình biên dịch chạy trên máy mong muốn | Phân tích, Sáng tạo | khái niệm ở tr.19; bootstrapping là **mở rộng ngoài slide** |
| MT3c | Áp hai định nghĩa tr.15, tr.19 để xếp loại công cụ mới | Vận dụng | trong slide |
| MT4b | Chẩn đoán khâu lộ lỗi, tính địa chỉ khi ghép tệp, xác định tệp phải dịch lại | Vận dụng, Phân tích | tr.17; nội dung tệp đối tượng là **mở rộng** |
| MT5b | So chi phí và thời điểm báo lỗi của ba mô hình; suy ra mô hình từ quan sát | Phân tích, Đánh giá | tr.18, 21 |
| MT2b | So cú pháp và ngữ nghĩa của cùng một cách viết ở hai ngôn ngữ | Vận dụng | tr.14 |

## 3. Phân bố
| Mức | Câu mới | Số |
|---|---|---|
| 3 Vận dụng | q20, q24, q25, q28, q29, q30, q32, tl2 | 7 + 1 |
| 4 Vận dụng cao | q21, q22, q23, q26, q27, q31, tl1 | 6 + 1 |

Loại: 5 table, 2 single, 4 multi, 2 scenario, 2 tự luận. Sau bổ sung: 32 câu trắc nghiệm + 2 tự luận.

## 4. Danh sách câu
✓ là đáp án đúng. Chữ trong ngoặc hoặc sau dấu hai chấm ở phương án sai là phần `why`, **không** hiển thị trong phương án.

**Ký pháp dùng trong q20–q23, tl1 (ghi lại trong từng đề):** `N → Đ [T]` là trình biên dịch dịch ngôn ngữ `N` sang `Đ`, bản thân đang ở dạng `T` (`T` là ngôn ngữ thực hiện nếu còn là mã nguồn, là mã máy nếu đã dịch). Bản ở dạng mã máy `M` chạy được trên máy `M`. Dịch một chương trình thì chức năng giữ nguyên, chỉ **dạng** của nó đổi.

### q20 · table · mức 3 · MT3b · tr.19
Ngôn ngữ `MUN`, hai máy `P` và `R`. Có bản chạy `E = MUN → P [P]` và mã nguồn của nó `S1 = MUN → P [MUN]`. Nhóm sửa phần sinh mã trong `S1`, được `S2 = MUN → R [MUN]`. Điền **ngôn ngữ đích** và **dạng** của sản phẩm. Mã: `MUN`, `P`, `R`.

| Lần dịch | Đích | Dạng |
|---|---|---|
| (1) Dùng `E` dịch `S2` | R | P |
| (2) Dùng sản phẩm (1) dịch `S2` | R | R |
| (3) Dùng sản phẩm (2) dịch `S1` | P | R |
| (4) Dùng sản phẩm (1) dịch `S1` | P | R |

Lời giải: đích lấy từ tệp **được dịch**, dạng lấy từ đích của trình biên dịch **đang chạy**. (3) và (4) giống nhau dù chạy trên hai máy khác nhau.

### q21 · single · mức 4 · MT3b · tr.19
Có bản chạy `C → X [X]`, mã nguồn `L → X [C]`, mã nguồn `L → Y [L]`. Không viết thêm mã, được chép tệp giữa hai máy. Mỗi lần chạy một trình biên dịch trên một mã nguồn tính là một lần dịch. Cần ít nhất mấy lần để có `L → Y [Y]`?
- ✓ 3
- 2 (mới có `L → Y [X]`: sinh mã cho `Y` nhưng vẫn phải chạy trên `X`)
- 1 (`L → Y` viết bằng `L`, trình biên dịch `C` không đọc được)
- Không thể, vì máy `Y` chưa có trình biên dịch nào (các lần dịch làm trên `X` rồi chép sang)

### q22 · multi (partial) · mức 4 · MT3b, MT5 · tr.18, 19
Máy `A` và `B` khác loại CPU. Có: bản chạy `C → A [A]`; mã nguồn `K → B [C]`; mã nguồn `K → VM [K]`; máy ảo thực thi mã `VM`, chỉ có bản chạy trên `A`. Không viết thêm mã, được chép tệp. Những việc nào làm được?
- ✓ Dịch một chương trình viết bằng `K` để nó chạy trực tiếp trên `B`.
- ✓ Có bản `K → VM` chạy trực tiếp trên `B`.
- ✓ Chạy một chương trình viết bằng `K` trên `A`. (Qua mã `VM` và máy ảo.)
- Chạy một chương trình viết bằng `C` trên `B`. (Không có gì dịch `C` sang `B`.)
- Chạy một tệp mã `VM` trên `B`. (Máy ảo chỉ ở dạng mã máy `A`, không có mã nguồn.)
- Dịch một chương trình viết bằng `K` sang mã máy `A`. (Không trình biên dịch nào nhận `K` và có đích `A`.)

### q23 · scenario · mức 4 · MT3b · tr.19 · **mở rộng ngoài slide**
`S` là mã nguồn `L → M [L]` với bộ sinh mã mới, cho mã chạy nhanh. `C₀` là một `L → M [M]` cũ, dịch **đúng** nhưng sinh mã chạy chậm. `C₁` = `C₀` dịch `S`; `C₂` = `C₁` dịch `S`; `C₃` = `C₂` dịch `S`. Cùng một mã nguồn thì `S` luôn sinh cùng một kết quả.
- (a) single: `C₁` thế nào? ✓ Bản thân chạy chậm, nhưng mã nó sinh ra chạy nhanh · Bản thân chạy nhanh, mã nó sinh ra chạy chậm · Bản thân và mã nó sinh ra đều chạy nhanh · Bản thân và mã nó sinh ra đều chạy chậm.
- (b) single: nếu `S` đúng, cặp nào phải giống nhau từng byte? ✓ `C₂` và `C₃` · `C₁` và `C₂` · `C₀` và `C₁` · Không cặp nào.
- (c) multi: kết luận nào đúng? ✓ `C₂` khác `C₃` thì `S` có lỗi · ✓ `C₂` giống `C₃` vẫn chưa chứng minh `S` không có lỗi · `C₁` khác `C₂` thì `S` có lỗi (hai bản do hai bộ sinh mã khác nhau tạo ra) · `C₂` giống `C₃` thì `C₁` cũng giống `C₂` · Muốn thử thì phải có thêm một máy khác loại `M`.

### q24 · table · mức 3 · MT4b · tr.17
Dự án C, mỗi tệp `.c` được dịch riêng rồi ghép. Lỗi **lộ ra đầu tiên** ở đâu? Mã: `TXL` tiền xử lý, `BD` biên dịch, `LK` liên kết, `CHAY` không khâu nào báo lỗi, chỉ sai khi chạy. Ngôn ngữ C, trình biên dịch thông thường, chỉ tính lỗi, không tính cảnh báo.

| Tình huống | Mã |
|---|---|
| `#include "cauhinh.h"` nhưng không có tệp này | TXL |
| `#define N 5;` rồi `int a[N];` | BD |
| `m.c` và `n.c` cùng có `int dem = 0;` ở ngoài mọi hàm | LK |
| `n.c` có `static int doi(int x)`; `m.c` khai báo `int doi(int);` và gọi `doi(1)` | LK |
| `n.c` định nghĩa `int nua(int)`; `m.c` khai báo `double nua(double);` và gọi `nua(9.0)` | CHAY |
| `#define BP(x) x*x`, chương trình in `BP(1+2)` với ý định được 9 | CHAY |

Lời giải: hàng 2, bộ tiền xử lý chỉ thay chữ nên cho `int a[5;];`, tới biên dịch mới sai. Hàng 5, bộ liên kết của C chỉ so tên, không so kiểu. Hàng 6 in ra 5.

### q25 · single · mức 3 · MT4b · tr.17
`main.c` gồm `ve.h`; `ve.c` gồm `ve.h`, `mau.h`; `diem.c` gồm `diem.h`; `mau.c` gồm `mau.h`; trong `ve.h` có `#include "diem.h"`. Sau khi đã dịch xong cả dự án, bạn thêm một trường vào `struct` trong `diem.h`. Ít nhất phải làm gì để chương trình chắc chắn đúng?
- ✓ Dịch lại `main.c`, `ve.c`, `diem.c`, rồi liên kết
- Dịch lại `diem.c`, rồi liên kết (chỉ xét tệp cùng tên)
- Dịch lại `ve.c` và `diem.c`, rồi liên kết (`main.c` cũng nhận `diem.h` qua `ve.h`)
- Chỉ liên kết lại (các `.o` cũ vẫn theo `struct` cũ)

### q26 · scenario · mức 4 · MT5b · tr.13, 18
Chương trình 200 lệnh nguồn; `E` là tổng số lượt lệnh được thực hiện trong một lần chạy (tính cả lặp). Số liệu giả định:

| Mô hình | Dịch trước (mỗi lệnh nguồn) | Chạy (mỗi lượt lệnh) |
|---|---|---|
| Compiler | 40 µs | 1 µs |
| Interpreter thuần | 0 | 11 µs (phân tích lại rồi thực hiện) |
| Lai | 10 µs | 4 µs |

- (a) single: `E = 1000`, dịch và chạy một lần, mô hình nào xong sớm nhất? ✓ Lai (6000 µs) · Compiler (9000) · Interpreter thuần (11000) · Compiler và lai bằng nhau. *(Số trong ngoặc chỉ ở `why`.)*
- (b) single: dịch và chạy một lần, `E` nhỏ nhất để compiler nhanh **hơn hẳn** mô hình lai? ✓ 2001 · 2000 (hai bên bằng nhau) · 801 (so với interpreter) · 286 (lai so với interpreter).
- (c) single: `E = 1000`, dịch một lần, giữ bản dịch và chạy 5 lần. ✓ Compiler nhanh nhất vì chi phí dịch chỉ trả một lần (13000) · Lai vẫn nhanh nhất vì mỗi lần chạy `E` không đổi (22000) · Interpreter nhanh nhất vì không phải dịch trước (55000) · Thứ tự như câu (a) vì cả ba cùng nhân 5.

### q27 · multi (partial) · mức 4 · MT5b · tr.18, 21
```
1  nhap n
2  in "bat dau"
3  neu n < 0 thi nhay toi 5
4  in n +
5  in "xong"
```
Dòng 4 sai cú pháp. Interpreter thuần đọc, phân tích và thực hiện **từng dòng**; dòng bị nhảy qua thì không phân tích. Compiler và mô hình lai dịch **cả tệp** trước, gặp lỗi thì không tạo bản dịch. Chọn phát biểu đúng.
- ✓ Với `n = -1`, interpreter thuần in cả hai dòng chữ và không báo lỗi.
- ✓ Với `n = 7`, interpreter thuần in `bat dau` rồi mới báo lỗi.
- ✓ Với mô hình lai, không giá trị `n` nào làm chương trình in ra chữ.
- Với `n = -1`, compiler tạo được bản chạy vì dòng 4 không được thực hiện.
- Với `n = 7`, mô hình lai in `bat dau` rồi mới báo lỗi, vì máy ảo thực hiện từng lệnh.
- Interpreter thuần chạy xong với một giá trị `n` thì chương trình đúng cú pháp.

### q28 · table (số) · mức 3 · MT4b · tr.17
Ba tệp mã máy với phân phối bộ nhớ logic, mỗi tệp tính địa chỉ từ 0: `A` dài 120, `B` dài 80, thư viện `T` dài 50 ô nhớ. Chúng được đặt liền nhau theo thứ tự `A`, `B`, `T`, bắt đầu tại địa chỉ 1000. Điền địa chỉ tuyệt đối.

| Vị trí | Địa chỉ |
|---|---|
| Ô 40 của `A` | 1040 |
| Hàm `g` ở ô 24 của `B` | 1144 |
| Nhãn lặp ở ô 60 của `B` | 1180 |
| Hàm `h` ở ô 10 của `T` | 1210 |
| Hàm `g`, sau khi `A` dài thêm 16 ô và ghép lại | 1160 |

### q29 · multi (partial) · mức 3 · MT4b · tr.17 · **mở rộng một phần**
`main.c` được dịch riêng thành `main.o` (mã máy với phân phối bộ nhớ logic), chưa ghép với tệp nào. Bộ liên kết **cần** `main.o` cho biết những gì?
- ✓ Mã máy, với địa chỉ tính từ đầu phần của tệp.
- ✓ Tên các hàm `main.o` gọi mà không tự định nghĩa.
- ✓ Những chỗ trong mã phải sửa địa chỉ khi biết vị trí đặt thật.
- Địa chỉ tuyệt đối của các nhãn trong `main.c`. (Chưa ai biết tệp sẽ đặt ở đâu.)
- Nội dung các tệp `.h` mà `main.c` đã gồm. (Đã dùng xong ở khâu tiền xử lý và biên dịch.)
- Địa chỉ của `printf` trong thư viện. (Bộ liên kết mới tìm ra.)

### q30 · table · mức 3 · MT3c · tr.15, 19
Xét **đúng câu chữ** hai định nghĩa. Tr.15, bộ xử lý ngôn ngữ: đọc chương trình ở một ngôn ngữ, dịch sang chương trình tương đương ở **ngôn ngữ khác**. Tr.19, compiler: dịch từ ngôn ngữ **cấp cao** sang ngôn ngữ **cấp thấp**. Mã: `19` thỏa cả hai, `15` chỉ thỏa tr.15, `0` không thỏa định nghĩa nào.

| Công cụ | Mã |
|---|---|
| Dịch TypeScript sang JavaScript | 15 |
| Dịch Fortran sang hợp ngữ ARM | 19 |
| Dịch ngược mã máy sang hợp ngữ | 15 |
| Căn lề lại một tệp C, kết quả vẫn là C | 0 |
| Dịch Go sang mã máy RISC-V | 19 |
| Đếm số câu lệnh trong một tệp C | 0 |

Lời giải ghi thêm: tr.16 mô tả compiler là "sang mã máy", hẹp hơn tr.17 và tr.19 (đích có thể là Assembly); ngoài thực tế người ta vẫn gọi công cụ dịch TypeScript là compiler.

### q31 · table · mức 4 · MT5b · tr.18
Mỗi hàng là **toàn bộ** điều biết được về một công cụ. Chỉ xét ba mô hình tr.18. Mã: `BD` compiler, `TD` interpreter thuần, `LAI` mô hình lai, `KXD` hợp với từ hai mô hình trở lên.

| Quan sát | Mã |
|---|---|
| Tạo tệp chỉ gồm lệnh của CPU; chép sang máy cùng loại chưa cài gì thêm vẫn chạy | BD |
| Không tạo tệp nào; một dòng nằm trong vòng lặp bị phân tích cú pháp lại ở mỗi lượt lặp | TD |
| Tạo tệp `.kb`; cùng tệp đó chạy được trên hai loại CPU, miễn là máy có chương trình `kbrun` | LAI |
| Lỗi cú pháp được báo trước khi lệnh đầu tiên chạy | KXD |
| Chương trình chạy chậm hơn bản viết thẳng bằng mã máy | KXD |

### q32 · multi (partial) · mức 3 · MT2b · tr.14
Trong đề cho sẵn quy tắc. **C:** `/` giữa hai số nguyên bỏ phần lẻ; `%` mang dấu của số bị chia; `x > y` cho 1 hoặc 0, tính từ trái sang; `^` là XOR từng bit. **Python 3:** `/` cho số thực; `%` mang dấu của số chia; `x > y > z` nghĩa là `x > y` **và** `y > z`; `**` là lũy thừa. Các phép còn lại như toán học. Cặp nào **viết giống hệt nhau nhưng khác nghĩa**?
- ✓ `7 / 2` ở C và Python (3 và 3.5)
- ✓ `-7 % 3` ở C và Python (−1 và 2)
- ✓ `3 > 2 > 1` ở C và Python (sai và đúng)
- `2 + 3 * 4` ở C và Python (cùng 14)
- `10 - 4 - 3` ở C và Python (cùng 3)
- `2 ^ 3` ở C và `2 ** 3` ở Python (1 và 8: khác nghĩa, nhưng cũng khác cách viết)

### tl1 · tự luận · mức 4 · MT3b · tr.19 · **mở rộng ngoài slide**
Nhóm bạn thiết kế ngôn ngữ mới `SEN` và muốn trình biên dịch của nó viết bằng chính `SEN`. Máy `M` chỉ có `C → M [M]`. (a) Vì sao chỉ viết `SEN → M [SEN]` thì chưa dùng được? (b) `SEN0` là tập con nhỏ của `SEN`. Hãy lập kế hoạch: viết những mã nguồn nào, dịch theo thứ tự nào để có `SEN → M [M]`. (c) Từ nay nhóm muốn sửa trình biên dịch bằng `SEN` đầy đủ và bỏ hẳn phần viết bằng `C`. Có được không? (d) Máy `N` chưa có trình biên dịch nào. Cần viết gì và dịch mấy lần để có `SEN → N [N]`?

Lời giải: (a) cần một `SEN → …` đang chạy được để dịch nó, mà chưa có; `C → M` không đọc `SEN`. (b) Viết `SEN0 → M [C]` và `SEN → M [SEN0]`. Lần 1: `C → M` dịch bản đầu, được `SEN0 → M [M]`. Lần 2: bản này dịch bản sau, được `SEN → M [M]`. (c) Được: `SEN0` là tập con nên mã viết bằng `SEN0` cũng là mã `SEN`; `SEN → M [M]` tự dịch được mã nguồn của nó. Phải giữ một bản chạy cũ. (d) Sửa phần sinh mã để có `SEN → N [SEN]`, rồi dịch **2 lần** trên `M`: được `SEN → N [M]`, rồi `SEN → N [N]`; chép sang `N`.

| Ý chấm (10đ) | Điểm |
|---|---|
| (a) vòng luẩn quẩn, và `C → M` không đọc được `SEN` | 2 |
| (b) hai mã nguồn đúng (1,5) và hai lần dịch kèm đủ ba ngôn ngữ (1,5) | 3 |
| (c) được, lý do tập con (1), giữ bản chạy cũ (1) | 2 |
| (d) chỉ sửa phần sinh mã (1), hai lần dịch đúng (2) | 3 |

Cũng chấp nhận: viết thẳng `SEN → M [C]` rồi dịch `SEN → M [SEN]` bằng nó (cũng 2 lần, nhưng phải viết cả ngôn ngữ bằng `C`); viết trình **thông dịch** `SEN` bằng `C`; thêm nhiều tập con trung gian; vẽ sơ đồ chữ T. Lỗi hay gặp: coi `SEN → N [M]` là đã xong; đòi máy `N` phải có sẵn trình biên dịch `C`.

| Câu con | Hỏi | ✓ | Nhiễu |
|---|---|---|---|
| tl1.1 | Mã nguồn nào dịch được **ngay** trên `M`? | Bộ dịch `SEN0` viết bằng `C` | Bộ dịch `SEN` viết bằng `SEN` · Bộ dịch `SEN` viết bằng `SEN0` · Cả ba, vì đều có đích `M` |
| tl1.2 | Vì sao sau khi có `SEN → M [M]` thì bỏ được phần viết bằng `C`? | Mã viết bằng tập con vẫn là mã `SEN`, nên bản này dịch được mã nguồn của chính nó | Vì `M` hiểu trực tiếp `SEN` · Vì bản chạy không bao giờ cần dịch lại · Không bỏ được, mỗi lần sửa vẫn phải dịch lại từ `C` |
| tl1.3 | Sau lần dịch **đầu tiên** ở (d), sản phẩm là gì? | Sinh mã cho `N`, còn phải chạy trên `M` | Sinh mã cho `N`, chạy trên `N` · Sinh mã cho `M`, chạy trên `N` · Mã nguồn `SEN` đã đổi sang `C` |

### tl2 · tự luận · mức 3 · MT4b · tr.17
```
/* kho.h */                 /* kho.c */
#define GIOI_HAN 3          #include "kho.h"
int them(int x);            static int o[GIOI_HAN];
int tong(void);             static int n = 0;
                            int them(int x) {
/* main.c */                  if (n == GIOI_HAN) return 0;
#include <stdio.h>            o[n++] = x;
#include "kho.h"              return 1;
int main(void) {            }
  for (int i=1; i<=5; i++)  int tong(void) {
    them(i * i);              int s = 0;
  printf("%d\n", tong());     for (int i=0; i<n; i++) s += o[i];
  return 0;                   return s;
}                           }
```
*(Trên web ba tệp xếp nối tiếp, không xếp hai cột.)*

(a) Sau tiền xử lý, hai dòng của `kho.c` có `GIOI_HAN` thành gì? (b) Với `main.o` và `kho.o`: tên nào được định nghĩa cho tệp khác dùng, tên nào còn thiếu, tên nào chỉ dùng trong tệp? (c) Chương trình in gì? Đổi `GIOI_HAN` thành 5, chỉ dịch lại `main.c` rồi liên kết thì in gì? Muốn đúng phải làm gì? (d) Bỏ `static` trước `n` trong `kho.c`, đồng thời thêm `int n = 0;` ngoài mọi hàm trong `main.c`, dịch lại cả hai. Lỗi ở khâu nào, vì sao?

Lời giải: (a) `static int o[3];` và `if (n == 3) return 0;`. (b) `main.o`: định nghĩa `main`; thiếu `them`, `tong`, `printf`. `kho.o`: định nghĩa `them`, `tong`; không thiếu; riêng `o`, `n`. (c) 14 (1 + 4 + 9). Vẫn **14**, vì số 3 đã nằm trong `kho.o` cũ. Dịch lại `kho.c` rồi liên kết, được **55**. (d) Liên kết: mỗi tệp tự nó hợp lệ, nhưng tên `n` có hai định nghĩa.

| Ý chấm (10đ) | Điểm |
|---|---|
| (a) hai dòng đúng | 1,5 |
| (b) mỗi tệp 1,5 | 3 |
| (c) 14 (1), vẫn 14 kèm lý do (1,5), dịch lại `kho.c` và 55 (1) | 3,5 |
| (d) khâu liên kết (1), lý do (1) | 2 |

Cũng chấp nhận: ở (b) bỏ sót `printf` nhưng ghi "và hàm thư viện"; ở (c) "dịch lại cả hai tệp". Lỗi hay gặp: trả lời 55 ngay sau khi sửa `kho.h`; cho rằng lỗi ở (d) là do trình biên dịch.

| Câu con | Hỏi | ✓ | Nhiễu |
|---|---|---|---|
| tl2.1 | `main.o` còn thiếu tên nào? | `them`, `tong`, `printf` | `them`, `tong` · `GIOI_HAN`, `them`, `tong` · `n`, `o`, `them`, `tong` |
| tl2.2 | Kết quả in lúc đầu, rồi sau khi đổi 5 và chỉ dịch lại `main.c` | 14, rồi 14 | 14, rồi 55 · 55, rồi 55 · 14, rồi lỗi liên kết |
| tl2.3 | Vì sao ở (d) từng tệp vẫn dịch được? | Mỗi lần dịch chỉ thấy một định nghĩa của `n` | C cho phép hai biến chung cùng tên · Bộ tiền xử lý đã xóa một định nghĩa · Hai biến cùng giá trị 0 nên được gộp |

## 5. Ngân hàng nhiễu mới
Máy đích phải có sẵn trình biên dịch; dạng của trình biên dịch lấy theo đích của chính nó; trình biên dịch dịch chính nó thì bản nào cũng giống nhau; hai bản giống nhau là hết lỗi; mọi lỗi giữa hai tệp đều bị bộ liên kết bắt; lỗi do macro thì bộ tiền xử lý báo; chỉ dịch lại tệp cùng tên với header; `.o` đã có địa chỉ tuyệt đối; compiler luôn nhanh nhất; mô hình lai báo lỗi cú pháp giữa chừng như interpreter; mọi bộ xử lý ngôn ngữ đều là compiler; viết giống nhau thì nghĩa giống nhau.

## 6. Kiểm đáp án
| Câu | Cách kiểm | Kết quả |
|---|---|---|
| q20, q21, tl1 | mô phỏng phép dịch trên bộ ba ngôn ngữ; tìm số lần ít nhất theo chiều rộng | đúng |
| q22 | tính mọi sản phẩm tạo được; kiểm đủ 6 phương án | đúng |
| q23 a, b | mô hình (kiểu mã sinh ra, kiểu mã của bản thân) | đúng |
| q24 | biên dịch thật từng khâu bằng gcc 14.2 | đúng |
| q25 | phụ thuộc `#include` bắc cầu | đúng |
| q26 | tính ba chi phí, dò ngưỡng | đúng |
| q27, q28 | mô phỏng | đúng |
| q32 | chạy thật C và Python 3 | đúng |
| tl2 | gcc, `nm`, chạy thật từng kịch bản của (c), (d) | đúng |

Giới hạn: q23c, q29, q30, q31 và phần giải thích của tl1 là lập luận, script không kiểm. Hàng 5 của q24 là hành vi không xác định trong C: không khâu nào báo lỗi khi thử với gcc, nhưng trình biên dịch tối ưu lúc liên kết có thể cảnh báo; đề vì vậy ghi "trình biên dịch thông thường, không tính cảnh báo".

## 7. Cách hiển thị
Ô `table` gõ tay theo mã ghi trong đề. Thẻ `tags` mới: `bootstrapping`, `tep-doi-tuong`, `dich-lai`, `chi-phi-dich`. Tự luận dùng `essay: true` như các bài khác. Thêm script kiểm `web/tools/check-ch01.js` (ch01.md mục 12 từng quyết định không cần, vì khi đó chưa có câu tính toán).

## 8. Quyết định
Bạn duyệt cả bốn đề xuất ngày 23/12/2026.

1. **Bootstrapping (q20–q23, tl1):** slide chỉ có "ngôn ngữ thực hiện" (tr.19). Đề xuất: giữ, ghi nhãn "mở rộng ngoài slide". Nếu chỉ muốn ôn sát slide thì bỏ q23 và tl1.
2. **Tự luận:** ch01.md từng chốt 0 bài. Đề xuất: thêm tl1 và tl2.
3. **Chấm từng phần:** bật `partial` cho q22, q27, q29, q32.
4. **Nguồn:** đề xuất chỉ ghi link. Nếu muốn lưu lâu dài, tôi tải 4 trang Rhodes và 1 PDF Bremen vào `refs/ch01-nang-cao/`.

## 9. Lịch sử sửa
Bản 1 (22/12/2026): bản đầu.

Bản 2 (22/12/2026), sau rà soát, Claude tự sửa, đều trước khi trình duyệt: các dòng "đã sửa" ở mục 10.

## 10. Kết quả rà soát
Theo skill `assessment-validity-checker` và danh sách lỗi của AGENTS.md; so với nội dung câu trong `web/data/ch01.js`.

| Mức | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Nặng | q31 → q27 | Hàng `TD` tả "lỗi dòng sau chỉ hiện khi các dòng trước đã in", tức là đáp án của q27 | Đổi sang quan sát "phân tích lại ở mỗi lượt lặp" | đã sửa |
| Nặng | q23c | Không nói `C₀` dịch đúng thì "`C₂` khác `C₃`" có thể do `C₀` | Đề ghi `C₀` dịch đúng, `S` luôn cho cùng kết quả | đã sửa |
| Vừa | q32 | Đo việc nhớ quy tắc C và Python thay vì cú pháp/ngữ nghĩa | Cho sẵn quy tắc trong đề | đã sửa |
| Vừa | q32 | Mẹo "viết giống nhau thì chọn" làm đúng hết | Thêm hai cặp viết giống nhau và cùng nghĩa | đã sửa |
| Vừa | q24 | Hàng 5 tùy trình biên dịch | Ghi điều kiện trong đề | đã sửa |
| Vừa | q30 | Theo cách gọi thực tế, dịch TypeScript cũng là "compiler" | Trích hai định nghĩa vào đề, yêu cầu xét đúng câu chữ | đã sửa |
| Vừa | q20 → tl1(d) | Cùng nguyên tắc chuyển sang máy mới | Giữ: ngôn ngữ và máy khác, (d) chỉ 3/10 điểm | không sửa |
| Vừa | tl1, tl2 | Web hiện câu con cùng lúc với đề nên có gợi ý | Nhắc làm ra giấy trước, như các bài trước | không sửa |
| Nhẹ | q25 → tl2(c) | Cùng ý "đổi header phải dịch lại" | Giữ: tl2 hỏi kết quả chạy thật | không sửa |
| Nhẹ | q28 | Chỉ là phép cộng khi đã hiểu cách đặt | Giữ ở mức 3; hàng cuối buộc hiểu tác động dây chuyền | không sửa |

Trùng câu cũ: không thấy. Gần nhất là q24 với q17b (thiếu `b.o`), nên q24 không dùng tình huống đó. Rà soát do chính Claude làm trên đề do Claude soạn, **chưa có người khác soát**.
