# Blueprint bổ sung Bài 13 – Câu cơ bản (mức 1–2)

Trạng thái: **ĐÃ DUYỆT** (30/12/2026, bản 1). Đã viết vào `web/data/ch13.js` (q39–q56).
Bổ sung cho [ch13.md](ch13.md) và [ch13-nang-cao.md](ch13-nang-cao.md). Làm tiếp đợt Bài 3, 7, 8, 9 theo yêu cầu của bạn, để phần cơ bản có tỉ lệ Nhớ và Hiểu gần đề cuối kỳ.

Câu hỏi do Claude soạn từ `Slides/unit13.pdf`; không phải câu chính thức của môn học.

## 1. Cách chia hai phần
- **Cơ bản:** câu của blueprint gốc và các câu mới dưới đây.
- **Nâng cao:** 14 câu mức 3–4 của đề nâng cao, giữ nguyên nội dung, gắn `adv: true`.

| Phần cơ bản | Mức 1 | Mức 2 | Mức 3 | Mức 4 | Tổng | Nhớ + Hiểu |
|---|---|---|---|---|---|---|
| Hiện có | 5 | 9 | 11 | 5 | 30 | 47% |
| Thêm 18 câu | 12 | 20 | 11 | 5 | 48 | **67%** |

Mốc so sánh: đề cuối kỳ 20241 có 66% câu mức 1–2 (mức do dự án gán). Loại câu mới: 15 chọn 1, 2 điền bảng, 1 sắp xếp.

## 2. Danh sách câu
Phương án đúng có dấu ✔; chữ nghiêng là lời giải thích của phương án đó. Web tự xáo thứ tự phương án.

**q39 · mức 1 · chọn 1 · tr.8** — **Bản hoạt động** (activation record) là gì?

- ✔ Vùng nhớ cấp cho một chương trình con mỗi khi nó được gọi — *Đúng ý trang 8.*
- Đoạn mã của một chương trình con, nằm trong khối lệnh — *Mã nằm trong khối lệnh, không nằm trong stack.*
- Bảng ghi tên và kiểu của các biến khi biên dịch — *Đó là bảng ký hiệu, dùng khi biên dịch.*
- Danh sách các lệnh đã thực hiện — *Máy ngăn xếp không lưu danh sách này.*
- Giải thích chung: Bản hoạt động chứa tham số, biến cục bộ và các thông tin `RV`, `DL`, `RA`, `SL`.

**q40 · mức 2 · chọn 1 · tr.8** — Chương trình chính gọi hàm đệ quy `F`. Đang có **ba** lời gọi `F` chưa kết thúc. Trên stack có bao nhiêu bản hoạt động của `F`?

- ✔ 3 — *Đúng: mỗi lời gọi chưa xong có một bản hoạt động riêng.*
- 1 — *Nếu dùng chung một bản thì tham số của các lần gọi sẽ ghi đè nhau.*
- 2 — *Lần gọi đầu tiên cũng có bản hoạt động.*
- 4 — *Bản thứ tư là của chương trình chính, không phải của `F`.*
- Giải thích chung: Một chương trình con có thể có nhiều bản hoạt động cùng lúc.

**q41 · mức 2 · chọn 1 · tr.11** — Thanh ghi `T` đang bằng 6. Sau khi thực hiện `INT 4` rồi `DCT 1`, `T` bằng bao nhiêu?

- ✔ 9 — *Đúng: 6 + 4 − 1.*
- 3 — *Đảo tác dụng của hai lệnh.*
- 10 — *Quên lệnh `DCT 1`.*
- 7 — *Coi `INT 4` là đẩy một ô có giá trị 4.*
- Giải thích chung: `INT q` tăng `T` thêm `q`, `DCT q` giảm `T` đi `q`; không lệnh nào ghi giá trị vào stack.

**q42 · mức 1 · điền bảng · tr.12** — Gõ tên lệnh ứng với mỗi mô tả: `J`, `FJ`, `HL`, `ST`.

- Nhảy tới địa chỉ `q` trong mọi trường hợp → **J**
- Nhảy tới địa chỉ `q` khi ô đỉnh stack bằng 0 → **FJ**
- Dừng chương trình → **HL**
- Ghi giá trị ở đỉnh vào địa chỉ nằm ở ô ngay dưới → **ST**
- Giải thích chung: `FJ` là False Jump: 0 nghĩa là sai.

**q43 · mức 1 · điền bảng · tr.13** — Gõ tên lệnh vào ra ứng với mỗi việc: `RC`, `RI`, `WRC`, `WRI`, `WLN`.

- Đọc một ký tự → **RC**
- Đọc một số nguyên → **RI**
- In một ký tự → **WRC**
- In một số nguyên → **WRI**
- Xuống dòng → **WLN**
- Giải thích chung: `R` là đọc, `WR` là in; chữ cuối `C` là ký tự, `I` là số nguyên.

**q44 · mức 2 · chọn 1 · tr.14** — Trước lệnh `CV`: `T = 5`, `s[5] = 9`. Sau lệnh `CV` thì sao?

- ✔ `T = 6`, `s[6] = 9` — *Đúng: chép ô đỉnh lên một ô mới.*
- `T = 5`, `s[5] = 18` — *`CV` chép giá trị, không nhân đôi giá trị.*
- `T = 6`, `s[6] = 5` — *Đẩy nhầm giá trị của `T`.*
- `T = 5`, `s[5] = -9` — *Đó là lệnh `NEG`.*
- Giải thích chung: `s[t+1] := s[t]; t := t + 1`. Ô cũ vẫn giữ giá trị 9.

**q45 · mức 2 · chọn 1 · tr.11, 14** — Lệnh nào **không** làm thay đổi thanh ghi `T`?

- ✔ `NEG` — *Đúng: đổi dấu ngay tại ô đỉnh.*
- `AD` — *Lấy hai ô, để lại một ô: `T` giảm 1.*
- `CV` — *Đẩy thêm một ô: `T` tăng 1.*
- `LC` — *Đẩy một hằng: `T` tăng 1.*
- Giải thích chung: Phép toán một ngôi lấy một ô và trả lại một ô.

**q46 · mức 2 · chọn 1 · tr.15** — Trước lệnh `GT`: `T = 5`, `s[4] = 3`, `s[5] = 8`. Sau lệnh `GT` thì sao?

- ✔ `T = 4`, `s[4] = 0` — *Đúng: 3 > 8 là sai nên kết quả là 0.*
- `T = 4`, `s[4] = 1` — *So sánh ngược, lấy 8 > 3.*
- `T = 5`, `s[5] = 0` — *Lệnh so sánh giảm `T` đi 1.*
- `T = 4`, `s[4] = 8` — *Kết quả là 0 hoặc 1, không phải số lớn hơn.*
- Giải thích chung: Toán hạng trái nằm dưới, toán hạng phải nằm ở đỉnh.

**q47 · mức 2 · chọn 1 · tr.11, 16** — Biến cục bộ `a` ở offset 4, `b` ở offset 5. Mã nào dịch đúng lệnh `b := a`?

- ✔ `LA 0,5; LV 0,4; ST` — *Đúng: địa chỉ của `b`, giá trị của `a`, rồi ghi.*
- `LV 0,5; LV 0,4; ST` — *Đẩy giá trị của `b` thay vì địa chỉ.*
- `LA 0,5; LA 0,4; ST` — *Ghi vào `b` địa chỉ của `a`.*
- `LV 0,4; LA 0,5; ST` — *Sai thứ tự: địa chỉ phải nằm dưới giá trị.*
- Giải thích chung: Vế trái cần địa chỉ (`LA`), vế phải cần giá trị (`LV`).

**q48 · mức 2 · sắp xếp · tr.14, 17** — Biến cục bộ `x` ở offset 4, `y` ở offset 5. Sắp xếp các lệnh tính giá trị `x - y * 2`, dịch lần lượt từ trái sang phải.

- Thứ tự đúng: `LV 0,4` → `LV 0,5` → `LC 2` → `ML` → `SB`
- Giải thích chung: Nạp `x`, nạp `y`, nạp 2, nhân, rồi trừ.

**q49 · mức 1 · chọn 1 · tr.20** — Trong `compileTerm2`, sau khi xử lý xong factor đứng sau dấu `/`, hàm nào được gọi để sinh lệnh?

- ✔ `genDV` — *Đúng như trang 20.*
- `genML` — *Dùng cho dấu `*`.*
- `genSB` — *Dùng cho dấu `-`, trong `compileExpression3`.*
- `genLV` — *Sinh lệnh nạp giá trị, không phải phép chia.*
- Giải thích chung: Lệnh tính toán được sinh **sau** khi mã của cả hai toán hạng đã có.

**q50 · mức 2 · chọn 1 · tr.21** — Trong mã của `If condition Then statement` (không có `Else`), nhãn `L` của lệnh `FJ L` đặt ở đâu?

- ✔ Ngay sau mã của `statement` — *Đúng: điều kiện sai thì bỏ qua `statement`.*
- Ngay trước mã của `statement` — *Khi đó điều kiện sai vẫn chạy `statement`.*
- Ngay trước mã của `condition` — *Khi đó điều kiện sai sẽ lặp lại việc tính điều kiện.*
- Ở lệnh `HL` cuối chương trình — *Điều kiện sai không làm dừng chương trình.*
- Giải thích chung: `FJ` nhảy khi điều kiện sai, tức là nhảy qua phần `Then`.

**q51 · mức 1 · chọn 1 · tr.23** — Khuôn sinh mã của `For v := exp1 to exp2` dùng lệnh so sánh nào để quyết định có lặp tiếp không?

- ✔ `LE` — *Đúng: còn lặp khi `v <= exp2`.*
- `LT` — *Khi đó vòng ứng với `v = exp2` bị bỏ qua.*
- `GE` — *Điều kiện này dành cho vòng lặp đếm lùi.*
- `EQ` — *Khi đó chỉ lặp nếu `v` bằng đúng `exp2`.*
- Giải thích chung: Vòng lặp chạy cả lần `v = exp2`.

**q52 · mức 2 · chọn 1 · tr.11, 24** — Biến `g` khai báo ở chương trình chính, offset 5. Thủ tục `P` khai báo **trực tiếp** trong chương trình chính. Trong thân `P`, lệnh nào nạp **giá trị** của `g`?

- ✔ `LV 1,5` — *Đúng: đi ra ngoài một mức.*
- `LV 0,5` — *`p = 0` là bản hoạt động của chính `P`.*
- `LA 1,5` — *Lệnh này nạp địa chỉ.*
- `LV 5,1` — *Đảo độ sâu và offset.*
- Giải thích chung: `p` là số mức từ chỗ dùng ra tới chỗ khai báo; `q` là offset.

**q53 · mức 1 · chọn 1 · tr.10, 24** — Bộ sinh mã truy nhập biến **phi cục bộ** bằng cách đi theo liên kết nào?

- ✔ Static link (`SL`) — *Đúng như trang 10 và 24.*
- Dynamic link (`DL`) — *`DL` dùng để khôi phục ngữ cảnh của chương trình gọi.*
- Return address (`RA`) — *`RA` là địa chỉ lệnh quay về.*
- Return value (`RV`) — *`RV` chứa giá trị trả về của hàm.*
- Giải thích chung: `SL` trỏ tới bản hoạt động của chương trình con **bao ngoài** theo văn bản.

**q54 · mức 2 · chọn 1 · tr.28** — Một hàm có **2** tham số. Sau khi nạp xong các tham số thực sự, lệnh nào đứng ngay trước `CALL`?

- ✔ `DCT 6` — *Đúng: giảm `T` đi 4 + 2.*
- `DCT 2` — *Mới trả lại phần tham số, quên 4 ô `RV`, `DL`, `RA`, `SL`.*
- `DCT 4` — *Quên phần tham số.*
- `INT 6` — *Phải giảm `T`, không phải tăng.*
- Giải thích chung: `T` trở về chỗ cũ để `CALL` đặt bản hoạt động mới đúng vị trí; giá trị các tham số vẫn còn trong bộ nhớ.

**q55 · mức 1 · chọn 1 · tr.12, 29** — Khi thực hiện `CALL`, thanh ghi `B` nhận giá trị nào?

- ✔ `t + 1` — *Đúng: ô đầu của bản hoạt động mới.*
- `t + 4` — *Đó là vị trí của ô `SL` trong bản hoạt động mới.*
- `pc` — *`pc` được lưu vào ô `RA`.*
- `base(p)` — *Giá trị này được lưu vào ô `SL`.*
- Giải thích chung: `B` cũ được cất vào ô `DL` trước khi gán giá trị mới.

**q56 · mức 2 · chọn 1 · tr.30, 33** — Một thủ tục có 2 tham số và 1 biến cục bộ kiểu số nguyên. Lệnh `INT` ở đầu thân thủ tục là gì?

- ✔ `INT 7` — *Đúng: 4 ô quản lý, 2 tham số, 1 biến.*
- `INT 3` — *Quên 4 ô `RV`, `DL`, `RA`, `SL`.*
- `INT 5` — *Chỉ tính biến cục bộ, quên hai tham số.*
- `INT 6` — *Quên biến cục bộ.*
- Giải thích chung: `INT` tăng `T` đúng bằng kích thước bản hoạt động.

## 3. Rà trùng
Đã so đề và phương án của từng câu với **1025 câu** đang có trên web (13 bài và 5 bộ đề) và với các câu mới khác, theo độ giống về từ ngữ, rồi đọc tay các cặp giống nhất. Độ giống cao nhất của đợt này là 0,35 (đợt trước 0,48). Không có cặp nào hỏi cùng một ý với cùng dữ kiện. Các câu gần nhau nhất:

| Câu mới | Câu cũ gần nhất | Khác ở chỗ |
|---|---|---|
| q39 | 20241-q07 (đề cũ) | Đề cũ hỏi giá trị nào không nằm trong bản hoạt động; câu mới hỏi định nghĩa |
| q46 | q07 | q07 hỏi `SB`; câu mới hỏi lệnh so sánh, kết quả 0 hoặc 1 |
| q47 | q09, q20 | q09 hỏi lý do của thứ tự; câu mới chọn mã đúng |
| q50 | q10 | q10 có nhận xét về lệnh `J` thừa; câu mới hỏi vị trí nhãn |
| q54 | q13 | q13 sắp thứ tự các bước; câu mới tính số ô cần giảm |
| q55 | 20241-q47 và bốn bộ đề khác | Đề cũ cho mô tả rồi hỏi tên lệnh; câu mới hỏi giá trị của `B` |

Giới hạn: so từ ngữ không bắt được hai câu cùng ý nhưng diễn đạt khác hẳn; phần đó dựa vào đọc tay.

## 4. Kiểm đáp án
`node web/tools/check-co-ban.js`: 73 kiểm tra đúng, 0 sai, trong đó 31 kiểm tra mới cho Bài 10–13. Script tính lại các câu có tính toán; câu định nghĩa thì đối chiếu với slide.

## 5. Kết quả rà soát (`assessment-validity-checker`)
| Mức | Câu | Vấn đề | Xử lý |
|---|---|---|---|
| Vừa | q39 | Phương án đúng dài hơn hẳn các phương án khác | Đã viết dài thêm phương án sai |
| Nhẹ | q54 | Slide tr.33 gộp hai lần giảm `T` | Đáp án theo quy tắc 4 + k ở tr.28, khớp ví dụ tr.33 (`DCT 5` với 1 tham số) |

Không có lỗi nặng. Không dùng `coverage-audit` vì không có nguồn ngoài mới.

## 6. Quyết định đã chốt (30/12/2026)
1. Bạn duyệt cả 18 câu, không bỏ câu nào.
2. Phần cơ bản hướng tới khoảng 66% câu mức 1–2, là ngoại lệ của quy tắc "đừng thêm câu nhớ/hiểu chỉ để đủ số" ở `docs/06`.
