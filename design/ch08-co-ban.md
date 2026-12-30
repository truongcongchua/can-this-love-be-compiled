# Blueprint bổ sung Bài 8 – Câu cơ bản (mức 1–2)

Trạng thái: **ĐÃ DUYỆT** (30/12/2026, bản 1). Đã viết vào `web/data/ch08.js` (q38–q58).
Bổ sung cho [ch08.md](ch08.md) và [ch08-nang-cao.md](ch08-nang-cao.md). Lý do: bạn thấy các bài ít câu Nhớ và Hiểu so với đề cuối kỳ.

Câu hỏi do Claude soạn từ `Slides/unit8.pdf`; không phải câu chính thức của môn học.

## 1. Cách chia hai phần
- **Cơ bản:** câu của blueprint gốc, câu mức 1–2 của đề nâng cao, và các câu mới dưới đây.
- **Nâng cao:** 8 câu mức 3–4 của đề nâng cao, giữ nguyên nội dung, gắn `adv: true`.

| Phần cơ bản | Mức 1 | Mức 2 | Mức 3 | Mức 4 | Tổng | Nhớ + Hiểu |
|---|---|---|---|---|---|---|
| Hiện có | 5 | 11 | 12 | 7 | 35 | 46% |
| Thêm 21 câu | 13 | 24 | 12 | 7 | 56 | **66%** |

Mốc so sánh: đề cuối kỳ 20241 có 66% câu mức 1–2 (mức do dự án gán). Loại câu mới: 18 chọn 1, 1 sắp xếp, 1 chọn nhiều, 1 điền bảng.

## 2. Danh sách câu
Phương án đúng có dấu ✔. Web tự xáo thứ tự phương án. Phần `why` của từng phương án viết ở bước nội dung.

**q38 · mức 1 · chọn 1 · tr.3** — Một ngôn ngữ được gọi là **ngôn ngữ LL(k)** khi nào?

- ✔ Khi có một văn phạm LL(k) sinh ra nó
- Khi mọi văn phạm sinh ra nó đều là LL(k)
- Khi mọi xâu của nó dài không quá `k`
- Khi văn phạm sinh ra nó có đúng `k` sản xuất
- *Giải thích:* Một ngôn ngữ LL(k) vẫn có thể có văn phạm khác không phải LL(k).

**q39 · mức 1 · sắp xếp · tr.2** — Theo hình ở tr.2, sắp xếp các lớp văn phạm sau từ **hẹp nhất** đến **rộng nhất**.

- Thứ tự đúng: LR(0) → SLR → LALR(1) → LR(1) → LR(k)
- *Giải thích:* Các vòng lồng nhau trên hình.

**q40 · mức 1 · chọn 1 · tr.6–7** — `FOLLOW_k(α)` gồm những xâu nào?

- ✔ `k` ký hiệu kết thúc đầu tiên có thể đứng ngay **sau** xâu suy dẫn từ `α`
- `k` ký hiệu kết thúc đầu tiên **của** xâu suy dẫn từ `α`
- `k` ký hiệu kết thúc cuối cùng của xâu suy dẫn từ `α`
- `k` ký hiệu kết thúc đứng ngay trước `α`
- *Giải thích:* Phương án 2 là `FIRST_k(α)`.

**q41 · mức 1 · chọn 1 · tr.7** — Nếu `S ⇒* β A` (tức `A` đứng cuối một dạng câu) thì kết luận nào luôn đúng?

- ✔ `FOLLOW₁(A)` chứa `$`
- `FOLLOW₁(A)` chỉ gồm `$`
- `FOLLOW₁(A)` chứa `ε`
- `FOLLOW₁(A)` rỗng
- *Giải thích:* `A` còn có thể đứng trước ký hiệu khác nên không kết luận "chỉ gồm". Tr.6 ghi `= {$}` là chưa chính xác, tr.7 đã viết đúng.

**q42 · mức 1 · chọn 1 · tr.5** — Trong định nghĩa `FIRST_k(α)` với `α ∈ V*`, tập `V` là gì?

- ✔ `Σ ∪ Δ`: mọi ký hiệu kết thúc và không kết thúc
- Chỉ tập ký hiệu kết thúc `Σ`
- Chỉ tập ký hiệu không kết thúc `Δ`
- Tập các sản xuất `P`
- *Giải thích:* `α` là xâu lẫn cả hai loại ký hiệu, còn `x ∈ FIRST_k(α)` chỉ gồm ký hiệu kết thúc.

**q43 · mức 2 · chọn 1 · tr.4–5** — Với `a, b, c` là ký hiệu kết thúc, `FIRST₂(abc)` bằng gì?

- ✔ `{ab}`
- `{a, ab}`
- `{abc}`
- `{a, b}`
- *Giải thích:* Chỉ có một xâu suy dẫn được là chính `abc`; lấy 2 ký hiệu đầu.

**q44 · mức 2 · chọn 1 · tr.4–5** — Với `a, b` là ký hiệu kết thúc, `FIRST₃(ab)` bằng gì?

- ✔ `{ab}`
- `∅`, vì xâu ngắn hơn 3
- `{a, b, ab}`
- `{ab, ε}`
- *Giải thích:* Xâu ngắn hơn `k` mà không còn ký hiệu nào phía sau thì được lấy nguyên.

**q45 · mức 2 · chọn 1 · tr.4–5** — Cho `S → x S | y`. `FIRST₂(S)` bằng gì?

- ✔ `{xx, xy, y}`
- `{xx, xy}`
- `{x, y}`
- `{xx, xy, yx, y}`
- *Giải thích:* `y` là xâu hoàn chỉnh dài 1. Sau `y` không còn gì nên không có `yx`.

**q46 · mức 2 · chọn 1 · tr.6–7** — Cho văn phạm `S → A x y`, `A → z` (`S` là ký hiệu đầu). `FOLLOW₂(A)` bằng gì?

- ✔ `{xy}`
- `{x}`
- `{zx}`
- `{x, y}`
- *Giải thích:* Phần đứng sau `A` là `xy`; lấy 2 ký hiệu đầu.

**q47 · mức 2 · chọn 1 · tr.8** — Hai xâu còn lại `Z₁ = abc` và `Z₂ = abd` ứng với hai vế phải khác nhau của cùng một ký hiệu. Cần `k` **nhỏ nhất** bằng bao nhiêu để `FIRST_k(Z₁) ≠ FIRST_k(Z₂)`?

- ✔ 3
- 1
- 2
- Không có `k` nào
- *Giải thích:* Hai ký hiệu đầu giống nhau, ký hiệu thứ ba mới khác.

**q48 · mức 2 · chọn 1 · tr.8** — Văn phạm danh sách `L → L , id | id` là LL(k) với `k` nào?

- ✔ Không LL(k) với mọi `k`
- LL(1)
- LL(2)
- LL(3)
- *Giải thích:* Văn phạm đệ quy trái, mà mọi văn phạm LL(k) đều không đệ quy trái.

**q49 · mức 2 · chọn 1 · tr.11** — Khi kiểm điều kiện LL(1) theo định lý tr.11, ký hiệu `E` chỉ có **một** sản xuất `E → T E'`. Cần kiểm gì cho riêng `E`?

- ✔ Không cần kiểm, vì không có hai vế phải để phải chọn
- Kiểm `FIRST₁(T) ∩ FIRST₁(E') = ∅`
- Kiểm `FIRST₁(T E') ∩ FOLLOW₁(E) = ∅`
- Kiểm `FIRST₁(E)` không chứa `ε`
- *Giải thích:* Định lý chỉ xét tập có `n ≥ 2` vế phải.

**q50 · mức 2 · chọn 1 · tr.11** — Cho `A → x B | y C | z` với `x, y, z` là ba ký hiệu kết thúc khác nhau. Tập sản xuất của `A` có thỏa điều kiện LL(1) không?

- ✔ Có, vì ba tập FIRST₁ rời nhau và không vế phải nào sinh `ε`
- Không, vì có nhiều hơn hai vế phải
- Chưa kết luận được khi chưa biết `FOLLOW₁(A)`
- Chưa kết luận được khi chưa biết `FIRST₁(B)` và `FIRST₁(C)`
- *Giải thích:* Vế phải nào cũng mở đầu bằng ký hiệu kết thúc nên `B`, `C`, `FOLLOW₁(A)` không ảnh hưởng.

**q51 · mức 2 · chọn nhiều · tr.11** — Cho `A → x A | ε`. Với những tập `FOLLOW₁(A)` nào thì tập sản xuất của `A` **thỏa** điều kiện LL(1)?

- ✔ `{$}`
- ✔ `{y, $}`
- `{x, $}`
- `{x, y}`
- *Giải thích:* Vì có nhánh `ε` nên cần `{x} ∩ FOLLOW₁(A) = ∅`.

**q52 · mức 2 · chọn 1 · tr.12** — Vì sao `KW_BEGIN` thuộc FIRST của vế phải `<Block2>`, dù `<Block2>` có thể mở đầu bằng khai báo kiểu, biến, thủ tục hoặc hàm?

- ✔ Vì các phần khai báo đó đều có thể vắng mặt
- Vì `KW_BEGIN` thuộc `FOLLOW(<Block>)`
- Vì mỗi khai báo đều bắt đầu bằng `KW_BEGIN`
- Vì `<Block2>` sinh được xâu rỗng
- *Giải thích:* Khi không có khai báo nào, khối bắt đầu ngay bằng `BEGIN`.

**q53 · mức 1 · điền bảng · tr.13** — FIRST của vế phải ứng với mỗi loại lệnh KPL gồm ký hiệu nào? Gõ `ID` = định danh, `CALL`, `BEGIN`, `IF`, `WHILE`, `FOR`, hoặc `EPS` = xâu rỗng.

- Lệnh gán → `ID`
- Nhóm lệnh → `BEGIN`
- Lời gọi thủ tục → `CALL`
- Lệnh rỗng → `EPS`
- *Giải thích:* Đây là các tập FIRST một phần tử của tr.13.

**q54 · mức 2 · chọn 1 · tr.14** — Trong bốn sản xuất của `Factor` (86: `UnsignedConstant`, 87: `Variable`, 88: `FunctionApplication`, 89: `SB_LPAR Expression SB_RPAR`), vế phải nào có FIRST **rời** với cả ba vế còn lại?

- ✔ 89
- 86
- 87
- 88
- *Giải thích:* Ba vế 86, 87, 88 đều có thể bắt đầu bằng `TK_IDENT`; vế 89 bắt đầu bằng `SB_LPAR`.

**q55 · mức 1 · chọn 1 · tr.15** — **Đường rỗng** trên sơ đồ cú pháp tương ứng với gì trong văn phạm?

- ✔ Một vế phải sinh ra `ε`
- Một sản xuất đệ quy trái
- Một ký hiệu kết thúc bất kỳ
- Một ô Error của bảng phân tích
- *Giải thích:* Vì vậy điều kiện thứ hai của tr.15 tương ứng với điều kiện dùng FOLLOW ở tr.11.

**q56 · mức 2 · chọn 1 · tr.16** — Đang ở lối rẽ của sơ đồ `type` (ba nhánh: `IDENTIFIER`, `basictype`, `ARRAY (. … .) OF type`) và gặp từ tố `CHAR`. Đi theo nhánh nào?

- ✔ `basictype`
- `IDENTIFIER`
- `ARRAY`
- Không nhánh nào, báo lỗi
- *Giải thích:* `CHAR` là từ khóa, và là một ký hiệu đầu của `basictype`.

**q57 · mức 2 · chọn 1 · tr.19** — Sơ đồ `assignst` có hai nhánh cùng bắt đầu bằng `IDENTIFIER`. Với lệnh `a(.1.) := 5`, từ tố nào cho biết phải đi nhánh có chỉ số?

- ✔ Từ tố thứ hai: `(.`
- Từ tố thứ nhất: `a`
- Từ tố `:=`
- Từ tố cuối cùng: `5`
- *Giải thích:* Phải xem trước 2 ký hiệu nên sơ đồ thỏa LL(2), không thỏa LL(1).

**q58 · mức 1 · chọn 1 · tr.21** — Sơ đồ `factor` đã biến đổi có 6 nhánh. Có bao nhiêu nhánh bắt đầu bằng `IDENTIFIER`?

- ✔ 3
- 1
- 2
- 6
- *Giải thích:* Biến có chỉ số, định danh đứng một mình, và lời gọi hàm có tham số. Vì thế một ký hiệu xem trước là chưa đủ.

## 3. Rà trùng
Đã so đề và phương án của từng câu với **939 câu** đang có trên web (13 bài và 5 bộ đề) và với các câu mới khác, theo độ giống về từ ngữ, rồi đọc tay các cặp giống nhất. Không có cặp nào hỏi cùng một ý với cùng dữ kiện. Các câu gần nhau nhất:

| Câu mới | Câu cũ gần nhất | Khác ở chỗ |
|---|---|---|
| q41 | q07, q29 | Câu cũ tính FOLLOW hoặc tìm nhận xét sai; câu mới hỏi quy tắc về `$` |
| q43–q45 | q06, q16 | Xâu và văn phạm mới; q43, q44 kiểm riêng trường hợp xâu dài hơn và ngắn hơn `k` |
| q48 | q03, q18 | Câu cũ hỏi tính chất; câu mới áp dụng vào văn phạm danh sách |
| q54 | q13 | q13 hỏi **vì sao** vi phạm; câu mới hỏi vế phải nào không gây xung đột |

Giới hạn: so từ ngữ không bắt được hai câu cùng ý nhưng diễn đạt khác hẳn; phần đó dựa vào đọc tay.

## 4. Kiểm đáp án
`node web/tools/check-co-ban.js`: 42 kiểm tra đúng, 0 sai (chung cho Bài 3, 7, 8, 9). Script tính lại các câu có tính toán; câu định nghĩa thì đối chiếu với ảnh slide.

## 5. Kết quả rà soát (`assessment-validity-checker`)
| Mức | Câu | Vấn đề | Xử lý |
|---|---|---|---|
| Vừa | q53 | Tên lệnh lộ đáp án (`WhileSt` → `WHILE`) | Đã gọi bằng tiếng Việt, thêm lệnh rỗng |
| Nhẹ | q41 | Tr.6 của slide ghi `FOLLOW₁(A) = {$}`, khác tr.7 | Đáp án theo tr.7, có ghi chú trong giải thích |

Không còn lỗi nặng. Không dùng `coverage-audit` vì không có nguồn ngoài mới.

## 6. Quyết định đã chốt (30/12/2026)
1. Bạn duyệt cả 21 câu, không bỏ câu nào.
2. Phần cơ bản hướng tới khoảng 66% câu mức 1–2, là ngoại lệ của quy tắc "đừng thêm câu nhớ/hiểu chỉ để đủ số" ở `docs/06`.
3. Khi viết nội dung, lời giải của vài câu được viết lại để không gọi phương án theo số thứ tự, vì web xáo phương án. Đề và đáp án giữ nguyên.
