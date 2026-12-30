# Blueprint bổ sung Bài 11 – Câu cơ bản (mức 1–2)

Trạng thái: **ĐÃ DUYỆT** (30/12/2026, bản 1). Đã viết vào `web/data/ch11.js` (q41–q62).
Bổ sung cho [ch11.md](ch11.md) và [ch11-nang-cao.md](ch11-nang-cao.md). Làm tiếp đợt Bài 3, 7, 8, 9 theo yêu cầu của bạn, để phần cơ bản có tỉ lệ Nhớ và Hiểu gần đề cuối kỳ.

Câu hỏi do Claude soạn từ `Slides/unit11.pdf`; không phải câu chính thức của môn học.

## 1. Cách chia hai phần
- **Cơ bản:** câu của blueprint gốc và các câu mới dưới đây.
- **Nâng cao:** 12 câu mức 3–4 của đề nâng cao, giữ nguyên nội dung, gắn `adv: true`.

| Phần cơ bản | Mức 1 | Mức 2 | Mức 3 | Mức 4 | Tổng | Nhớ + Hiểu |
|---|---|---|---|---|---|---|
| Hiện có | 6 | 9 | 12 | 7 | 34 | 44% |
| Thêm 22 câu | 16 | 21 | 12 | 7 | 56 | **66%** |

Mốc so sánh: đề cuối kỳ 20241 có 66% câu mức 1–2 (mức do dự án gán). Loại câu mới: 19 chọn 1, 2 điền bảng, 1 chọn nhiều.

## 2. Danh sách câu
Phương án đúng có dấu ✔; chữ nghiêng là lời giải thích của phương án đó. Web tự xáo thứ tự phương án.

**q41 · mức 1 · chọn 1 · tr.5** — Mã trung gian được sinh dưới dạng chương trình cho loại máy nào?

- ✔ Một máy trừu tượng, không cần biết kiến trúc máy thật — *Đúng như trang 5.*
- Đúng loại bộ xử lý đang chạy trình biên dịch — *Khi đó mã không còn độc lập với máy.*
- Một máy chỉ có ngăn xếp, không có biến — *Mã ba địa chỉ dùng tên biến và tên trung gian.*
- Một ôtômat hữu hạn — *Ôtômat dùng để đoán nhận từ tố, không thực hiện chương trình.*
- Giải thích chung: Nhờ vậy mã trung gian dùng lại được cho nhiều loại máy đích.

**q42 · mức 1 · chọn 1 · tr.4** — Ngôn ngữ trung gian của một trình biên dịch do ai quyết định?

- ✔ Người thiết kế trình biên dịch — *Đúng như trang 4.*
- Người viết chương trình nguồn — *Người viết chương trình không thấy mã trung gian.*
- Nhà sản xuất bộ xử lý — *Nhà sản xuất quy định mã máy, không quy định mã trung gian.*
- Tổ chức định nghĩa ngôn ngữ nguồn — *Định nghĩa ngôn ngữ nguồn không nói tới mã trung gian.*
- Giải thích chung: Vì thế có nhiều lựa chọn: cây cú pháp, ký pháp hậu tố, mã ba địa chỉ.

**q43 · mức 1 · điền bảng · tr.7–8** — Gõ mã của loại lệnh ba địa chỉ: `SC` = sao chép, `MN` = gán với phép toán một ngôi, `NK` = nhảy không điều kiện, `CD` = nhảy có điều kiện, `CS` = gán có chỉ số.

- `x := y` → **SC**
- `x := uminus y` → **MN**
- `goto L` → **NK**
- `if x < y goto L` → **CD**
- `x := y[i]` → **CS**
- Giải thích chung: Nhìn vế phải và từ `goto` là phân biệt được.

**q44 · mức 2 · chọn 1 · tr.8** — Lời gọi thủ tục `p(a, b, c)` với ba biến `a`, `b`, `c` được dịch thành bao nhiêu lệnh ba địa chỉ?

- ✔ 4 lệnh — *Đúng: ba lệnh `param` và một lệnh `call p, 3`.*
- 1 lệnh — *`call` chỉ ghi tên và số tham số; các tham số phải đưa vào bằng `param`.*
- 3 lệnh — *Quên lệnh `call`.*
- 6 lệnh — *Tham số là biến có sẵn, không cần tính ra tên trung gian.*
- Giải thích chung: Mã là `param a`, `param b`, `param c`, `call p, 3`.

**q45 · mức 1 · chọn 1 · tr.26** — Khi dịch biểu thức hỗn hợp như `(a + b) < c`, slide dùng hai ký hiệu không kết thúc `E` và `B` để chỉ gì?

- ✔ `E` cho biểu thức số học, `B` cho biểu thức logic — *Đúng như trang 26.*
- `E` cho biểu thức logic, `B` cho biểu thức số học — *Đảo vai trò của hai ký hiệu.*
- `E` cho vế trái, `B` cho vế phải của phép so sánh — *Cả hai vế của phép so sánh đều là biểu thức số học.*
- `E` cho biểu thức, `B` cho khối lệnh — *Ở đây `B` là biểu thức logic, không phải khối.*
- Giải thích chung: Hai loại biểu thức cần hai cách sinh mã nên được tách riêng.

**q46 · mức 1 · chọn 1 · tr.9** — Trong các định nghĩa tựa cú pháp của Bài 11, hàm `gen` làm việc gì?

- ✔ Sinh ra một lệnh ba địa chỉ — *Đúng như trang 9.*
- Sinh ra một tên trung gian mới — *Đó là `newtemp`.*
- Sinh ra một nhãn mới — *Đó là `newlabel`.*
- Tìm một tên trong bảng ký hiệu — *Đó là `lookup`.*
- Giải thích chung: Bốn hàm hay bị nhầm: `gen`, `newtemp`, `newlabel`, `lookup`.

**q47 · mức 2 · chọn 1 · tr.6** — Lệnh gán `m := p - q / r` được dịch sang mã ba địa chỉ. Lệnh **đầu tiên** là gì?

- ✔ `t1 := q / r` — *Đúng: phép chia được tính trước.*
- `t1 := p - q` — *Phép trừ có độ ưu tiên thấp hơn phép chia.*
- `m := p - q / r` — *Vế phải có hai toán tử, không phải lệnh ba địa chỉ.*
- `t1 := p` — *Không cần chép biến ra tên trung gian.*
- Giải thích chung: Mã đủ: `t1 := q / r`, `t2 := p - t1`, `m := t2`.

**q48 · mức 2 · chọn 1 · tr.10** — Theo định nghĩa tựa cú pháp ở trang 10, dịch `x := a * b + c` gọi `newtemp` bao nhiêu lần?

- ✔ 2 lần — *Đúng: một cho phép nhân, một cho phép cộng.*
- 1 lần — *Mỗi phép toán cần một tên trung gian riêng.*
- 3 lần — *Phép gán không gọi `newtemp`.*
- 5 lần — *Biến dùng luôn tên của nó, không cần tên trung gian.*
- Giải thích chung: Số lần gọi bằng số phép toán hai ngôi.

**q49 · mức 2 · chọn 1 · tr.10** — Với sản xuất `F → ( E )`, định nghĩa tựa cú pháp ở trang 10 làm gì?

- ✔ Chép `E.place` và `E.code` sang `F` — *Đúng: `F.place = E.place`, `F.code = E.code`.*
- Gọi `newtemp` rồi sinh lệnh chép giá trị của `E` — *Dấu ngoặc không làm thay đổi giá trị nên không cần lệnh mới.*
- Sinh hai lệnh ứng với `(` và `)` — *Dấu ngoặc chỉ quyết định hình dạng cây, không sinh mã.*
- Đặt `F.code` rỗng — *Như vậy sẽ mất mã tính `E`.*
- Giải thích chung: Dấu ngoặc đã làm xong việc khi cây cú pháp được dựng.

**q50 · mức 2 · chọn 1 · tr.13** — Bộ bốn `(op, arg1, arg2, result)` của lệnh `t3 := a * t1` là gì?

- ✔ `(*, a, t1, t3)` — *Đúng: kết quả nằm ở trường cuối.*
- `(*, t3, a, t1)` — *Đặt kết quả vào `arg1`.*
- `(:=, a, t1, t3)` — *`op` là phép toán ở vế phải, ở đây là `*`.*
- `(*, a, t1)` — *Thiếu trường `result`; đây là dạng bộ ba.*
- Giải thích chung: Bộ bốn ghi rõ tên nhận kết quả.

**q51 · mức 2 · chọn 1 · tr.14** — Cho hai bộ ba:
```
(0)  +  a    b
(1)  *  (0)  c
```
Bộ ba `(1)` tính biểu thức nào?

- ✔ `(a + b) * c` — *Đúng: `(0)` là kết quả của `a + b`.*
- `a + b * c` — *Đọc như thể phép nhân làm trước.*
- `0 * c` — *`(0)` là chỉ số của bộ ba, không phải số 0.*
- `(a * b) + c` — *Đổi chỗ hai phép toán.*
- Giải thích chung: Số trong ngoặc trỏ tới kết quả của bộ ba có số đó.

**q52 · mức 2 · chọn 1 · tr.16–17** — Trong định nghĩa tựa cú pháp ở trang 16, với `E → id`, nếu `lookup(id.name)` trả về `nil` thì điều gì xảy ra?

- ✔ Báo lỗi, vì tên không có trong bảng ký hiệu — *Đúng: nhánh `else error`.*
- Thêm tên đó vào bảng ký hiệu rồi dịch tiếp — *Quy tắc không tự khai báo hộ.*
- Sinh một tên trung gian thay cho nó — *Tên trung gian dùng cho kết quả phép toán.*
- Đặt `E.place = 0` — *Không có quy tắc nào như vậy.*
- Giải thích chung: `p <> nil` thì `E.place = p`, ngược lại là lỗi.

**q53 · mức 1 · chọn 1 · tr.17** — Thủ tục `emit` khác với việc ghép thuộc tính `code` ở điểm nào?

- ✔ `emit` đưa mã thẳng vào tệp, không giữ trong thuộc tính `code` — *Đúng như trang 17.*
- `emit` sinh mã máy, còn `code` chứa mã ba địa chỉ — *Cả hai đều cho mã ba địa chỉ.*
- `emit` chỉ dùng cho biểu thức logic — *Trang 16 dùng `emit` cho lệnh gán.*
- `emit` chạy sau khi đã dựng xong toàn bộ mã — *`emit` ghi từng lệnh ngay trong lúc dịch.*
- Giải thích chung: Ghi thẳng ra tệp thì không phải chép đi chép lại những xâu mã dài.

**q54 · mức 1 · chọn nhiều · tr.19** — Slide nêu những cách nào để biểu diễn giá trị logic bằng **số**?

- ✔ `true` là 1, `false` là 0 — *Có trên trang 19.*
- ✔ Số khác 0 là `true`, 0 là `false` — *Có trên trang 19.*
- `true` là 0, `false` là 1 — *Ngược với quy ước trên slide.*
- Số dương là `true`, số âm là `false` — *Slide không nêu; quy ước này cũng không nói số 0 là gì.*
- Giải thích chung: Cả hai cách đều coi 0 là sai.

**q55 · mức 2 · chọn 1 · tr.18–19** — Dịch `not a and b or c` theo cách biểu diễn bằng số. Lệnh **cuối cùng** là gì?

- ✔ `t3 := t2 or c` — *Đúng: `or` có độ ưu tiên thấp nhất nên làm sau cùng.*
- `t3 := not t2` — *`not` có độ ưu tiên cao nhất, chỉ áp dụng cho `a` và làm đầu tiên.*
- `t3 := t1 and t2` — *Coi `b or c` được tính trước `and`.*
- `t3 := b or c` — *`b` đã được dùng trong phép `and`.*
- Giải thích chung: Thứ tự: `t1 := not a`, `t2 := t1 and b`, `t3 := t2 or c`.

**q56 · mức 1 · điền bảng · tr.21** — Ghép mỗi mô tả với nhãn. Gõ `BT` = `B.true`, `BF` = `B.false`, `SN` = `S.next`, `SB` = `S.begin`.

- Nơi nhảy tới khi điều kiện đúng → **BT**
- Nơi nhảy tới khi điều kiện sai → **BF**
- Lệnh đầu tiên thực hiện sau mã của `S` → **SN**
- Lệnh đầu tiên sinh ra cho lệnh `while` → **SB**
- Giải thích chung: `B.true` và `B.false` gắn với điều kiện; `S.next` và `S.begin` gắn với lệnh.

**q57 · mức 2 · chọn 1 · tr.22** — Với lệnh `if B then S₁` (**không** có `else`), khi `B` sai thì điều khiển đi tới đâu?

- ✔ Tới vị trí ngay sau mã của `S₁` — *Đúng: nhãn `B.false` đặt ở đó.*
- Tới đầu mã của `S₁` — *Đó là `B.true`.*
- Quay lại đầu mã của `B` để tính lại — *Chỉ lệnh `while` mới quay lại.*
- Dừng chương trình — *Điều kiện sai chỉ có nghĩa là bỏ qua `S₁`.*
- Giải thích chung: Không có `else` nên `B.false` trùng với chỗ tiếp theo của lệnh `if`.

**q58 · mức 1 · chọn 1 · tr.22–23** — Mã của `while B do S₁` kết thúc bằng lệnh nào?

- ✔ `goto S.begin` — *Đúng: quay lại tính điều kiện.*
- `goto B.true` — *Nhảy thẳng vào thân, bỏ qua việc kiểm tra điều kiện.*
- `goto S.next` — *Lệnh này làm vòng lặp chỉ chạy một lần.*
- `goto B.false` — *`B.false` là lối ra khỏi vòng lặp.*
- Giải thích chung: Sau mỗi lần chạy thân phải tính lại `B`.

**q59 · mức 2 · chọn 1 · tr.24** — Dịch `B₁ or B₂` theo cách nhảy tắt. Khi chạy mà `B₁` đúng thì sao?

- ✔ Nhảy tới `B.true`, không tính `B₂` — *Đúng: kết quả đã chắc chắn là đúng.*
- Tính tiếp `B₂` rồi mới nhảy — *Đó là cách biểu diễn bằng số.*
- Nhảy tới `B.false` — *`B₁` đúng thì cả biểu thức đúng.*
- Tính tiếp `B₂`, bỏ qua kết quả của `B₁` — *Đây là việc xảy ra khi `B₁` sai.*
- Giải thích chung: Với `or`, chỉ cần `B₂` khi `B₁` sai.

**q60 · mức 1 · chọn 1 · tr.25** — Theo trang 25, với sản xuất `B → true`, `B.code` là gì?

- ✔ `goto B.true` — *Đúng: hằng đúng thì luôn nhảy tới nhãn đúng.*
- `goto B.false` — *Đó là mã của `B → false`.*
- `t1 := 1` — *Đó là cách biểu diễn bằng số.*
- Mã rỗng — *Không có lệnh nhảy thì điều khiển rơi vào đoạn mã kế tiếp, chưa chắc là `B.true`.*
- Giải thích chung: Trong cách nhảy tắt, giá trị logic thể hiện bằng **nơi nhảy tới**.

**q61 · mức 2 · chọn 1 · tr.25, 33** — Biểu thức `x > y` có `B.true = L5`, `B.false = L6`. Mã sinh ra theo cách nhảy tắt là gì?

- ✔ `if x > y goto L5` rồi `goto L6` — *Đúng quy tắc của `B → id₁ relop id₂`.*
- `if x > y goto L6` rồi `goto L5` — *Đảo hai nhãn.*
- `if x > y goto L5` rồi `if x > y goto L6` — *Đã sai thì chỉ cần nhảy không điều kiện.*
- `t1 := x > y` rồi `goto L5` — *Nhảy tới `L5` mà không xét kết quả so sánh.*
- Giải thích chung: Một lệnh nhảy có điều kiện cho trường hợp đúng, một lệnh nhảy cho trường hợp sai.

**q62 · mức 2 · chọn 1 · tr.23** — Với `S → S₁ S₂`, nhãn `S₁.next` được đặt ở đâu trong mã của `S`?

- ✔ Giữa mã của `S₁` và mã của `S₂` — *Đúng: `S₁.code || label(S₁.next) || S₂.code`.*
- Trước mã của `S₁` — *Nhảy tới đó là làm lại `S₁`.*
- Sau mã của `S₂` — *Đó là `S.next`; nhảy tới đó sẽ bỏ qua `S₂`.*
- Không cần đặt nhãn này — *Các lệnh nhảy trong `S₁` cần biết chỗ đi tiếp.*
- Giải thích chung: Xong `S₁` thì phải làm `S₂`, nên `S₁.next` là đầu của `S₂`.

## 3. Rà trùng
Đã so đề và phương án của từng câu với **1025 câu** đang có trên web (13 bài và 5 bộ đề) và với các câu mới khác, theo độ giống về từ ngữ, rồi đọc tay các cặp giống nhất. Độ giống cao nhất của đợt này là 0,35 (đợt trước 0,48). Không có cặp nào hỏi cùng một ý với cùng dữ kiện. Các câu gần nhau nhất:

| Câu mới | Câu cũ gần nhất | Khác ở chỗ |
|---|---|---|
| q48, q49 | q09 | q09 xét nút lá `F → id`; hai câu mới xét số lần gọi `newtemp` và dấu ngoặc |
| q50, q51 | q10, q18 | Lệnh mới, mỗi câu chỉ đọc hoặc viết một dòng |
| q57 | tl4 | tl4 bắt viết luật cho `if-then`; câu mới chỉ hỏi nơi nhảy tới |
| q61 | q21 | q21 dịch biểu thức ghép; câu mới chỉ có một phép so sánh |
| q62 | q25 | q25 dịch cả đoạn lệnh; câu mới hỏi vị trí một nhãn |

Giới hạn: so từ ngữ không bắt được hai câu cùng ý nhưng diễn đạt khác hẳn; phần đó dựa vào đọc tay.

## 4. Kiểm đáp án
`node web/tools/check-co-ban.js`: 73 kiểm tra đúng, 0 sai, trong đó 31 kiểm tra mới cho Bài 10–13. Script tính lại các câu có tính toán; câu định nghĩa thì đối chiếu với slide.

## 5. Kết quả rà soát (`assessment-validity-checker`)
| Mức | Câu | Vấn đề | Xử lý |
|---|---|---|---|
| Nhẹ | q41, q42, q52, q57 | Phương án đúng dài hơn các phương án khác | Đã viết dài thêm phương án sai ở q41, q52, q57; q42 giữ |
| Nhẹ | q43 | Slide viết lệnh nhảy có điều kiện là `x relop y goto L`, thiếu `if` | Đề dùng dạng có `if` như các trang 19, 33 |

Không có lỗi nặng. Không dùng `coverage-audit` vì không có nguồn ngoài mới.

## 6. Quyết định đã chốt (30/12/2026)
1. Bạn duyệt cả 22 câu, không bỏ câu nào.
2. Phần cơ bản hướng tới khoảng 66% câu mức 1–2, là ngoại lệ của quy tắc "đừng thêm câu nhớ/hiểu chỉ để đủ số" ở `docs/06`.
