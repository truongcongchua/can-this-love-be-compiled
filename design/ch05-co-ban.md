# Blueprint bổ sung Bài 5 – Câu cơ bản (mức 1–2)

Trạng thái: **ĐÃ DUYỆT** (30/12/2026, bản 1). Đã viết vào `web/data/ch05.js` (q40–q57).
Bổ sung cho [ch05.md](ch05.md) và [ch05-nang-cao.md](ch05-nang-cao.md). Làm tiếp đợt Bài 3 và Bài 7–13 theo yêu cầu của bạn, để phần cơ bản có tỉ lệ Nhớ và Hiểu gần đề cuối kỳ.

Câu hỏi do Claude soạn từ `Slides/unit5.pdf`; không phải câu chính thức của môn học.

## 1. Cách chia hai phần
- **Cơ bản:** câu của blueprint gốc và các câu mới dưới đây.
- **Nâng cao:** 13 câu mức 3–4 của đề nâng cao, giữ nguyên nội dung, gắn `adv: true`.

| Phần cơ bản | Mức 1 | Mức 2 | Mức 3 | Mức 4 | Tổng | Nhớ + Hiểu |
|---|---|---|---|---|---|---|
| Hiện có | 6 | 9 | 11 | 6 | 32 | 47% |
| Thêm 18 câu | 15 | 18 | 11 | 6 | 50 | **66%** |

Mốc so sánh: đề cuối kỳ 20241 có 66% câu mức 1–2 (mức do dự án gán). Loại câu mới: 12 chọn 1, 3 điền bảng, 3 chọn nhiều.

## 2. Danh sách câu
Phương án đúng có dấu ✔; chữ nghiêng là lời giải thích của phương án đó. Web tự xáo thứ tự phương án.

**q40 · mức 1 · chọn 1 · tr.6** — Ôtômat hữu hạn thay đổi trạng thái căn cứ vào những gì?

- ✔ Trạng thái hiện hành và tín hiệu điều khiển — *Đúng như trang 6.*
- Trạng thái hiện hành và nội dung của một stack — *Ôtômat hữu hạn không có stack.*
- Toàn bộ xâu vào đã đọc từ đầu — *Ôtômat chỉ nhớ trạng thái, không nhớ lại cả xâu.*
- Số lượng trạng thái kết thúc — *Trạng thái kết thúc chỉ dùng để quyết định đoán nhận.*
- Giải thích chung: Với bộ phân tích từ vựng, tín hiệu điều khiển là ký tự vừa đọc.

**q41 · mức 1 · chọn 1 · tr.10** — Trong sơ đồ trạng thái, **trạng thái kết thúc** được vẽ thế nào?

- ✔ Vòng tròn kép — *Đúng như trang 10.*
- Mũi tên có nhãn “đầu” — *Đó là dấu hiệu của trạng thái đầu.*
- Cung quay về chính nó — *Cung này chỉ nói ôtômat giữ nguyên trạng thái.*
- Nút không có cung nào đi ra — *Trạng thái kết thúc vẫn có thể có cung đi ra, như `q3` ở trang 13.*
- Giải thích chung: Đọc hết xâu vào và dừng ở vòng tròn kép thì xâu được đoán nhận.

**q42 · mức 1 · chọn 1 · tr.12** — Hàm chuyển trạng thái `δ` của ÔHĐ cho biết điều gì?

- ✔ Trạng thái mới, khi biết trạng thái hiện tại và ký hiệu vào — *Đúng: `δ : Σ × Q → Q`.*
- Ký hiệu vào tiếp theo, khi biết trạng thái hiện tại — *Ký hiệu vào do xâu quyết định, không do ôtômat.*
- Tập trạng thái kết thúc, khi biết trạng thái đầu — *Tập này là thành phần `F`, được cho sẵn.*
- Số ký hiệu còn lại trên xâu vào — *Ôtômat không đếm số ký hiệu còn lại.*
- Giải thích chung: Mỗi ô trong bảng chuyển là một giá trị của `δ`.

**q43 · mức 2 · chọn 1 · tr.10–12** — Trong một sơ đồ trạng thái, từ trạng thái `p` có **hai** cung cùng nhãn `a` tới hai trạng thái khác nhau. Kết luận nào đúng?

- ✔ Đây không phải ÔHĐ — *Đúng: mỗi ký hiệu chỉ được có tối đa một cung đi ra từ mỗi trạng thái.*
- Đây là ÔHĐ có hai trạng thái kết thúc — *Số cung không cho biết trạng thái nào là kết thúc.*
- Đây là ÔHĐ chưa tối thiểu — *Đã vi phạm điều kiện đơn định thì chưa phải ÔHĐ.*
- Đây không phải ôtômat hữu hạn — *Vẫn là ôtômat hữu hạn, loại không đơn định.*
- Giải thích chung: Đơn định nghĩa là biết trạng thái và ký hiệu thì biết ngay bước đi tiếp.

**q44 · mức 2 · chọn 1 · tr.13** — ÔHĐ ở trang 13 có `F = {q3}` và hàm chuyển:
```
     a    b
q0   q1   q0
q1   q2   q0
q2   q3   q0
q3   q3   q3
```
Đọc hết xâu `abaa`, ôtômat ở đâu và xâu có được đoán nhận không?

- ✔ Ở `q2`, không được đoán nhận — *Đúng: q0 → q1 → q0 → q1 → q2.*
- Ở `q3`, được đoán nhận — *Xâu có ba chữ `a` nhưng không liên tiếp.*
- Ở `q1`, không được đoán nhận — *Đọc thiếu chữ `a` cuối.*
- Ở `q2`, được đoán nhận — *`q2` không thuộc `F`.*
- Giải thích chung: Gặp `b` khi chưa tới `q3` thì ôtômat phải đếm lại từ đầu.

**q45 · mức 1 · chọn 1 · tr.14** — Bộ phân tích từ vựng in ra `3-4:SB_PERIOD`. Dòng này nghĩa là gì?

- ✔ Dấu chấm ở dòng 3, cột 4 — *Đúng: `End.` ở dòng 3 có dấu chấm tại cột 4.*
- Dấu chấm ở dòng 4, cột 3 — *Đảo thứ tự: số dòng đứng trước.*
- Dấu chấm phẩy ở dòng 3, cột 4 — *Dấu chấm phẩy là `SB_SEMICOLON`.*
- Từ tố thứ 3, dài 4 ký tự — *Hai số là vị trí, không phải số thứ tự và độ dài.*
- Giải thích chung: Dạng chung ở trang 14 là `dòng-cột:LOẠI`, định danh thì ghi thêm tên trong ngoặc.

**q46 · mức 2 · điền bảng · tr.15** — Theo luật từ vựng KPL ở trang 15, hai cách viết sau có được coi là **như nhau** không? Gõ `CUNG` = như nhau, `KHAC` = khác nhau.

- Begin và BEGIN → **CUNG**
- Tong và TONG → **KHAC**
- while và WhiLe → **CUNG**
- a1 và A1 → **KHAC**
- Giải thích chung: Từ khóa không phân biệt chữ hoa, chữ thường; định danh thì có phân biệt.

**q47 · mức 2 · chọn nhiều · tr.15** — Những tên nào là **định danh hợp lệ** của KPL?

- ✔ `x9` — *Bắt đầu bằng chữ cái, sau đó là chữ số.*
- ✔ `Tong2So` — *Chỉ gồm chữ cái và chữ số, dài 7.*
- `9x` — *Bắt đầu bằng chữ số.*
- `tong_2` — *Dấu gạch dưới không thuộc chữ cái hay chữ số.*
- `SoLuongSinhVienK66` — *Dài 18 ký tự, vượt quá 15.*
- Giải thích chung: Ba điều kiện: bắt đầu bằng chữ cái, chỉ có chữ cái và chữ số, dài không quá 15.

**q48 · mức 1 · chọn 1 · tr.16** — Mỗi khi đoán nhận xong **một** từ tố, ôtômat của bộ phân tích từ vựng KPL làm gì?

- ✔ Quay về trạng thái 0 — *Đúng như trang 16.*
- Dừng hẳn và trả về cả dãy từ tố — *Chương trình còn từ tố khác nên phải làm tiếp.*
- Đọc lại xâu vào từ đầu — *Đầu đọc chỉ đi tiếp.*
- Giữ nguyên trạng thái vừa kết thúc — *Từ tố mới phải bắt đầu từ trạng thái đầu.*
- Giải thích chung: Trong mã ở trang 20, đó là lệnh `state = 0` ở đầu mỗi vòng lặp.

**q49 · mức 1 · chọn nhiều · tr.17** — Trang 17 nêu những việc nào khi **cài đặt** bộ phân tích từ vựng?

- ✔ Phân loại ký tự — *Có trên trang 17.*
- ✔ Chọn cấu trúc dữ liệu phù hợp cho token — *Có trên trang 17.*
- ✔ Nhận biết các từ tố bằng mô hình ÔHĐ — *Có trên trang 17.*
- Dựng cây phân tích cú pháp — *Việc của bộ phân tích cú pháp.*
- Kiểm tra định danh đã khai báo chưa — *Việc của pha phân tích ngữ nghĩa.*
- Giải thích chung: Ba việc này ứng với `CharCode` (tr.18), kiểu từ tố (tr.19) và `getToken` (tr.20–24).

**q50 · mức 1 · điền bảng · tr.18** — Mỗi ký tự sau được xếp vào mã nào của `CharCode`? Gõ `LETTER`, `DIGIT`, `SPACE` hoặc `UNKNOWN` (bỏ phần `CHAR_`).

- Ký tự k → **LETTER**
- Ký tự 7 → **DIGIT**
- Dấu cách → **SPACE**
- Ký tự @ → **UNKNOWN**
- Giải thích chung: `CHAR_UNKNOWN` dành cho ký tự không được phép có mặt trong chương trình.

**q51 · mức 2 · chọn 1 · tr.25** — Slide dùng **tìm kiếm nhị phân** để tra từ khóa. Muốn vậy, bảng từ khóa phải thế nào?

- ✔ Được sắp xếp theo thứ tự — *Đúng: tìm kiếm nhị phân dựa vào thứ tự để bỏ một nửa bảng.*
- Có số từ khóa là lũy thừa của 2 — *Tìm kiếm nhị phân dùng được với số phần tử bất kỳ.*
- Chỉ chứa từ khóa dài bằng nhau — *Vẫn so sánh được các từ dài ngắn khác nhau.*
- Chứa cả các định danh đã gặp — *Định danh được nhận ra khi không tìm thấy trong bảng.*
- Giải thích chung: Tìm thấy thì từ tố là từ khóa đó; không thấy thì là định danh.

**q52 · mức 1 · điền bảng · tr.35–38** — Ghép mỗi mô tả với tên trong quy trình dùng FLEX. Gõ `LUAT` = tệp `*.l`, `MAC` = tệp `lex.yy.c`, `HAM` = `yylex()`, `EXE` = `scanner.exe`.

- Tệp người dùng viết để mô tả từ vựng → **LUAT**
- Tệp mã C do FLEX sinh ra → **MAC**
- Hàm phân tích nằm trong tệp mã C đó → **HAM**
- Chương trình đọc tệp nguồn và đưa ra dãy từ tố → **EXE**
- Giải thích chung: FLEX chỉ sinh mã C; phải dịch tiếp bằng trình biên dịch C mới có chương trình chạy được.

**q53 · mức 1 · chọn 1 · tr.35, 39** — Mỗi **luật dịch** trong tệp FLEX gồm hai phần nào?

- ✔ Một biểu thức chính quy và một đoạn mã C — *Đúng: khớp biểu thức thì chạy đoạn mã.*
- Một trạng thái và một ký hiệu vào — *Đó là đầu vào của hàm chuyển trong ôtômat.*
- Một ký hiệu không kết thúc và một vế phải — *Đó là luật của văn phạm.*
- Một từ khóa và số thứ tự của nó — *Đó là một dòng của bảng từ khóa.*
- Giải thích chung: Viết dưới dạng `p {hành động}`.

**q54 · mức 2 · chọn 1 · tr.42** — Biểu thức `[0-9]+` khớp **trọn vẹn** xâu nào?

- ✔ `007` — *Đúng: ba chữ số, biểu thức không cấm số 0 ở đầu.*
- `-7` — *Dấu trừ không thuộc `[0-9]`.*
- `3.5` — *Dấu chấm không thuộc `[0-9]`.*
- Xâu rỗng — *Dấu `+` yêu cầu ít nhất một chữ số.*
- Giải thích chung: `[0-9]` là một chữ số, `+` trong FLEX là lặp từ một lần trở lên.

**q55 · mức 2 · chọn 1 · tr.15, 42** — Định nghĩa `IDENT` ở trang 42 là `[a-zA-Z][a-zA-Z0-9]*`. Luật nào về định danh KPL **chưa** được biểu thức này thể hiện?

- ✔ Độ dài không vượt quá 15 — *Đúng: dấu `*` cho phép dài tùy ý.*
- Bắt đầu bằng chữ cái — *Phần `[a-zA-Z]` đầu tiên đã thể hiện.*
- Có thể chứa chữ số — *Phần `0-9` trong cặp ngoặc thứ hai đã thể hiện.*
- Dùng được cả chữ hoa và chữ thường — *Hai khoảng `a-z` và `A-Z` đã thể hiện.*
- Giải thích chung: Độ dài phải được kiểm tra thêm, chẳng hạn trong đoạn mã C của luật.

**q56 · mức 2 · chọn 1 · tr.33** — Biểu thức chính quy `(a + b)c` biểu diễn tập nào?

- ✔ `{ac, bc}` — *Đúng: chọn `a` hoặc `b`, rồi ghép với `c`.*
- `{a, bc}` — *Đó là tập của `a + (bc)`.*
- `{abc}` — *Coi `+` là phép ghép.*
- `{ac, bc, abc}` — *Dấu `+` chỉ chọn một trong hai, không lấy cả hai.*
- Giải thích chung: Trong định nghĩa ở trang 33, `+` là phép hợp, viết liền là phép ghép.

**q57 · mức 2 · chọn nhiều · tr.33** — Những xâu nào thuộc tập biểu diễn bởi `(ab)*`?

- ✔ `ε` — *Lặp 0 lần.*
- ✔ `ab` — *Lặp một lần.*
- ✔ `abab` — *Lặp hai lần.*
- `aabb` — *Đây là lặp riêng `a` rồi lặp riêng `b`.*
- `aba` — *Phần cuối `a` chưa đủ một lần `ab`.*
- Giải thích chung: Dấu `*` áp dụng cho cả nhóm `ab`, không phải cho từng ký hiệu.

## 3. Rà trùng
Đã so đề và phương án của từng câu với **1110 câu** đang có trên web (13 bài và 5 bộ đề) và với các câu mới khác, theo độ giống về từ ngữ, rồi đọc tay các cặp giống nhất. Độ giống cao nhất của đợt này là 0,35. Không có cặp nào hỏi cùng một ý với cùng dữ kiện. Các câu gần nhau nhất:

| Câu mới | Câu cũ gần nhất | Khác ở chỗ |
|---|---|---|
| q43, q44 | q03, q10 | q03 hỏi định nghĩa, q10 hỏi từng bước chuyển; câu mới xét sơ đồ vi phạm và chạy trọn một xâu |
| q46, q47 | q18 | q18 tìm lỗi từ vựng trên nhiều luật; câu mới tách riêng chữ hoa/thường và định danh |
| q51 | q11 | q11 hỏi vì sao phải đọc trọn dãy; câu mới hỏi điều kiện của bảng từ khóa |
| q52 | q15 | q15 sắp các bước; câu mới ghép tên tệp, tên hàm |
| q55 | q27 | q27 xét lỗi của tệp `scanner.l`; câu mới hỏi luật mà biểu thức chưa thể hiện |

Giới hạn: so từ ngữ không bắt được hai câu cùng ý nhưng diễn đạt khác hẳn; phần đó dựa vào đọc tay.

## 4. Kiểm đáp án
`node web/tools/check-co-ban.js`: 96 kiểm tra đúng, 0 sai, trong đó 23 kiểm tra mới cho Bài 2, 4, 5, 6. Script tính lại các câu có tính toán; câu định nghĩa thì đối chiếu với slide.

## 5. Kết quả rà soát (`assessment-validity-checker`)
| Mức | Câu | Vấn đề | Xử lý |
|---|---|---|---|
| Nhẹ | q51 | Slide không nói bảng từ khóa phải sắp thứ tự | Giữ: suy ra được từ thuật toán tìm kiếm nhị phân |
| Nhẹ | q49 | Chỉ kiểm nhớ danh sách | Giữ: đây là ba bước cài đặt chính của bài |

Không có lỗi nặng. Không dùng `coverage-audit` vì không có nguồn ngoài mới.

## 6. Quyết định đã chốt (30/12/2026)
1. Bạn duyệt cả 18 câu, không bỏ câu nào.
2. Phần cơ bản hướng tới khoảng 66% câu mức 1–2, là ngoại lệ của quy tắc "đừng thêm câu nhớ/hiểu chỉ để đủ số" ở `docs/06`.
