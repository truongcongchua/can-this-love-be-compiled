# Blueprint bổ sung Bài 7 – Câu cơ bản (mức 1–2)

Trạng thái: **ĐÃ DUYỆT** (30/12/2026, bản 1). Đã viết vào `web/data/ch07.js` (q47–q74).
Bổ sung cho [ch07.md](ch07.md) và [ch07-nang-cao.md](ch07-nang-cao.md). Lý do: bạn thấy các bài ít câu Nhớ và Hiểu so với đề cuối kỳ.

Câu hỏi do Claude soạn từ `Slides/unit7.pdf`; không phải câu chính thức của môn học.

## 1. Cách chia hai phần
- **Cơ bản:** câu của blueprint gốc, câu mức 1–2 của đề nâng cao, và các câu mới dưới đây.
- **Nâng cao:** 11 câu mức 3–4 của đề nâng cao, giữ nguyên nội dung, gắn `adv: true`.

| Phần cơ bản | Mức 1 | Mức 2 | Mức 3 | Mức 4 | Tổng | Nhớ + Hiểu |
|---|---|---|---|---|---|---|
| Hiện có | 6 | 13 | 17 | 7 | 43 | 44% |
| Thêm 28 câu | 19 | 28 | 17 | 7 | 71 | **66%** |

Mốc so sánh: đề cuối kỳ 20241 có 66% câu mức 1–2 (mức do dự án gán). Loại câu mới: 26 chọn 1, 2 chọn nhiều.

## 2. Danh sách câu
Phương án đúng có dấu ✔. Web tự xáo thứ tự phương án. Phần `why` của từng phương án viết ở bước nội dung.

**q47 · mức 1 · chọn 1 · tr.3** — Bộ phân tích trên xuống **quay lui** phải quay lui khi nào?

- ✔ Khi lựa chọn dẫn đến ký hiệu không phù hợp với ký hiệu đang xét
- Khi gặp một ký hiệu không kết thúc
- Khi gặp một sản xuất có vế phải là `ε`
- Khi đã đọc hết xâu vào và cây đã hoàn chỉnh
- *Giải thích:* Thử một sản xuất, thấy không khớp thì quay lại thử sản xuất khác.

**q48 · mức 1 · chọn 1 · tr.3** — Để tránh quay lui, với ký hiệu không kết thúc `A` và ký hiệu xem trước `t`, bộ phân tích cần trả lời câu hỏi nào?

- ✔ Sản xuất nào của `A` sinh ra được xâu bắt đầu bởi `t`?
- `t` có xuất hiện ở đâu đó trong vế phải của `A` không?
- Sản xuất nào của `A` có vế phải ngắn nhất?
- Sản xuất nào của `A` được viết trước?
- *Giải thích:* Đây là câu hỏi dẫn tới khái niệm FIRST.

**q49 · mức 1 · chọn 1 · tr.5** — Stack của bộ phân tích LL(1) có nguyên mẫu là gì trong bộ phân tích trên xuống quay lui?

- ✔ Stack D2
- Stack D1
- Băng vào
- Bảng phân tích M
- *Giải thích:* Slide tr.5 nêu rõ. D1 lưu vết để quay lui, bộ phân tích tiền định không cần.

**q50 · mức 1 · chọn 1 · tr.17** — Theo slide, thành phần **quan trọng nhất** của bộ phân tích cú pháp tiền định là gì?

- ✔ Bảng phân tích cú pháp
- Stack
- Băng vào
- Dòng ra (output)
- *Giải thích:* Câu được tô vàng ở tr.17.

**q51 · mức 1 · chọn nhiều · tr.17** — Slide nêu những ngôn ngữ nào làm ví dụ cho loại văn phạm LL(1)?

- ✔ KPL
- ✔ PL/0
- ✔ Pascal-S
- C++
- Java
- *Giải thích:* Slide gọi đây là "một số ngôn ngữ lập trình đơn giản".

**q52 · mức 1 · chọn 1 · tr.6** — Đệ quy trái **trực tiếp** và **gián tiếp** khác nhau ở điểm nào?

- ✔ Số bước suy dẫn để `A` xuất hiện lại ở đầu: một bước hay nhiều bước
- Vị trí của `A` trong vế phải: ở đầu hay ở cuối
- Văn phạm có hay không có sản xuất `ε`
- Số sản xuất có cùng vế trái `A`
- *Giải thích:* `A` ở cuối vế phải là đệ quy phải.

**q53 · mức 2 · chọn 1 · tr.7** — Sau khi khử đệ quy trái `A → A α | β` ta có `A → β A'`, `A' → α A' | ε`. Sản xuất `A' → ε` có tác dụng gì?

- ✔ Cho phép kết thúc việc lặp `α`
- Cho phép `A` sinh ra xâu rỗng
- Loại bỏ tiền tố chung giữa `α` và `β`
- Bảo đảm `α` xuất hiện ít nhất một lần
- *Giải thích:* `A` luôn bắt đầu bằng `β`; `A'` sinh 0 hay nhiều `α` rồi dừng nhờ `ε`.

**q54 · mức 1 · chọn 1 · tr.11–13** — Hai vế phải của cùng một ký hiệu có tiền tố chung. Kỹ thuật nào được dùng để phân tích tiền định được?

- ✔ Nhân tử trái (left factoring)
- Khử đệ quy trái
- Quay lui
- Khử sản xuất `ε`
- *Giải thích:* Khử đệ quy trái xử lý vấn đề khác: lặp vô hạn.

**q55 · mức 1 · chọn 1 · tr.12** — Trong dạng tổng quát `A → α β₁ | α β₂` của phép nhân tử trái, `α` phải thỏa điều kiện gì?

- ✔ Không rỗng
- Là đúng một ký hiệu kết thúc
- Không chứa ký hiệu không kết thúc
- Rỗng được
- *Giải thích:* `α` có thể dài nhiều ký hiệu và chứa ký hiệu không kết thúc, vd `if E then S`.

**q56 · mức 2 · chọn 1 · tr.14** — Nhân tử trái cho `S → a B | a C` được kết quả nào?

- ✔ `S → a S'`, `S' → B | C`
- `S → a S'`, `S' → B | C | ε`
- `S → S' B | S' C`, `S' → a`
- `S → a B C`
- *Giải thích:* Phương án 2 thêm xâu `a`; phương án 3 vẫn còn tiền tố chung `S'`; phương án 4 đổi ngôn ngữ.

**q57 · mức 2 · chọn nhiều · tr.12–14** — Chọn **tất cả** các tập sản xuất cần nhân tử trái (chữ in hoa là ký hiệu không kết thúc).

- ✔ `A → x y | x z`
- ✔ `C → id | id ( L )`
- `B → x y | z y`
- `D → + T | - T`
- *Giải thích:* `B` và `D` chỉ có phần **cuối** giống nhau; phần đầu khác nhau nên chọn được ngay.

**q58 · mức 2 · chọn 1 · tr.15** — Văn phạm KPL có `ElseSt ::= KW_ELSE Statement | ε`. Phân tích lệnh `IF a = b THEN x := 1` nằm ngay trước `END`, bộ phân tích dùng sản xuất nào cho `ElseSt`?

- ✔ `ElseSt ::= ε`
- `ElseSt ::= KW_ELSE Statement`
- Không dùng sản xuất nào vì `ElseSt` không có trong cây
- Báo lỗi vì thiếu `ELSE`
- *Giải thích:* `ElseSt` luôn có trong vế phải của `IfSt`, chỉ là sinh ra rỗng.

**q59 · mức 1 · chọn 1 · tr.22** — Bước 2 của giải thuật dựng bảng: với sản xuất `A → α` và mỗi ký hiệu kết thúc `a ∈ FIRST(α)`, thêm `A → α` vào ô nào?

- ✔ `M[A, a]`
- `M[a, A]`
- `M[α, a]`
- `M[A, b]` với mọi `b ∈ FOLLOW(A)`
- *Giải thích:* Ô theo FOLLOW là bước 3, chỉ dùng khi `ε ∈ FIRST(α)`.

**q60 · mức 2 · chọn 1 · tr.20** — Bảng phân tích của `S → aSb | c` có 5 hàng (`S, a, b, c, #`) và 4 cột (`a, b, c, $`). Có bao nhiêu ô **Error**?

- ✔ 14
- 15
- 12
- 6
- *Giải thích:* 20 ô, trừ 2 ô sản xuất, 3 ô Push và 1 ô Accept.

**q61 · mức 2 · chọn 1 · tr.23** — Phân tích `aacbb` bằng văn phạm `S → aSb | c`. Khi stack là `Sb#` và phần xâu vào còn lại là `acbb$`, hành động là gì?

- ✔ Thay `S` bằng `aSb`
- Thay `S` bằng `c`
- Push ký hiệu `a`
- Báo lỗi
- *Giải thích:* Đỉnh là `S`, đang xét `a`: tra `M[S, a]`. Push chỉ xảy ra khi `a` đã ở đỉnh stack.

**q62 · mức 2 · chọn 1 · tr.23** — Khi phân tích thành công xâu `aacbb` bằng văn phạm `S → aSb | c`, hành động **Push** được thực hiện bao nhiêu lần?

- ✔ 5
- 3
- 8
- 9
- *Giải thích:* Mỗi ký hiệu của xâu vào được khớp đúng một lần. 3 là số lần thay `S`; 8 là cả thay lẫn push; 9 là thêm Accept.

**q63 · mức 1 · chọn 1 · tr.24** — Với ký hiệu **kết thúc** `+`, `FIRST(+)` bằng gì?

- ✔ `{+}`
- `{+, ε}`
- `∅`
- `{ε}`
- *Giải thích:* Quy tắc thứ nhất của tr.24.

**q64 · mức 2 · chọn 1 · tr.24** — Cho `A → x B | ε`. `FIRST(A)` bằng gì?

- ✔ `{x, ε}`
- `{x}`
- `{ε}`
- `{x, ε}` cùng mọi ký hiệu trong `FIRST(B)`
- *Giải thích:* `x` là ký hiệu kết thúc nên dừng ở `x`, không xét `B`.

**q65 · mức 2 · chọn 1 · tr.24** — Cho `S → A y`, `A → x | ε`. `FIRST(S)` bằng gì?

- ✔ `{x, y}`
- `{x, y, ε}`
- `{x, ε}`
- `{x}`
- *Giải thích:* `A` rỗng được nên xét tiếp `y`; `S` luôn chứa `y` nên không có `ε`.

**q66 · mức 2 · chọn 1 · tr.25** — Cho văn phạm `S → ( S ) | x` với `S` là ký hiệu đầu. `FOLLOW(S)` bằng gì?

- ✔ `{$, )}`
- `{$}`
- `{)}`
- `{$, ), ε}`
- *Giải thích:* `$` vì `S` là ký hiệu đầu, `)` vì `)` đứng ngay sau `S`.

**q67 · mức 1 · chọn 1 · tr.25** — Văn phạm có sản xuất `A → α B` (`B` đứng cuối). Quy tắc tính FOLLOW cho kết luận nào?

- ✔ Mọi ký hiệu của `FOLLOW(A)` thuộc `FOLLOW(B)`
- Mọi ký hiệu của `FOLLOW(B)` thuộc `FOLLOW(A)`
- Mọi ký hiệu của `FIRST(A)` thuộc `FOLLOW(B)`
- Mọi ký hiệu của `FIRST(B)` thuộc `FOLLOW(A)`
- *Giải thích:* Cái gì theo sau `A` thì cũng theo sau `B`, vì `B` ở cuối `A`.

**q68 · mức 1 · chọn 1 · tr.25** — Theo quy tắc khởi tạo, `$` được đưa ngay vào FOLLOW của ký hiệu nào?

- ✔ Ký hiệu đầu của văn phạm
- Mọi ký hiệu không kết thúc
- Mọi ký hiệu rỗng được
- Ký hiệu đứng cuối mỗi vế phải
- *Giải thích:* Các ký hiệu khác chỉ có `$` khi được truyền từ quy tắc 3. Slide tr.25 ghi `ε (EOF)`, đúng phải là `$`.

**q69 · mức 2 · chọn 1 · tr.22** — Cho `A → x | B`, biết `FIRST(B) = {y, z}`. Trên hàng `A`, sản xuất `A → B` được điền vào những cột nào?

- ✔ `y` và `z`
- `x`, `y` và `z`
- Chỉ cột `y`
- Các cột thuộc `FOLLOW(A)`
- *Giải thích:* Điền theo FIRST của vế phải `B`; `B` không rỗng được nên không dùng FOLLOW.

**q70 · mức 2 · chọn 1 · tr.28–29** — Văn phạm biểu thức `E → T E'`, `E' → + T E' | ε`, `T → F T'`, `T' → * F T' | ε`, `F → ( E ) | id`. Sản xuất `T → F T'` nằm ở những ô nào của bảng?

- ✔ `M[T, (]` và `M[T, id]`
- `M[T, *]` và `M[T, id]`
- `M[T, +]`, `M[T, )]` và `M[T, $]`
- `M[F, (]` và `M[F, id]`
- *Giải thích:* `FIRST(F T') = FIRST(F) = {(, id}`.

**q71 · mức 2 · chọn 1 · tr.29** — Văn phạm biểu thức `E → T E'`, `E' → + T E' | ε`, `T → F T'`, `T' → * F T' | ε`, `F → ( E ) | id`. Khi đỉnh stack là `T'` và đang xét `+`, bảng cho hành động nào?

- ✔ `T' → ε`, vì `+ ∈ FOLLOW(T')`
- Báo lỗi, vì `+ ∉ FIRST(T')`
- `T' → * F T'`
- `E' → + T E'`
- *Giải thích:* Số hạng đã hết; bỏ `T'` để `E'` xử lý dấu `+`.

**q72 · mức 2 · chọn 1 · tr.30** — Stack là `T' E' #`, xâu vào còn `$`. Sau khi áp dụng `T' → ε`, cấu hình mới là gì?

- ✔ Stack `E' #`, xâu vào `$`
- Stack `ε E' #`, xâu vào `$`
- Stack `#`, xâu vào `$`
- Stack `T' E' #`, xâu vào rỗng
- *Giải thích:* Thay bằng `ε` là chỉ bỏ `T'`; đầu đọc không dịch.

**q73 · mức 2 · chọn 1 · tr.27, 30** — Văn phạm biểu thức `E → T E'`, `E' → + T E' | ε`, `T → F T'`, `T' → * F T' | ε`, `F → ( E ) | id`. Đã đọc hết xâu (đang xét `$`) nhưng stack còn `E' #`. Kết luận nào đúng?

- ✔ Chưa chấp nhận; phải áp dụng `E' → ε` rồi mới chấp nhận
- Chấp nhận ngay vì đã đọc hết xâu
- Báo lỗi vì stack chưa rỗng
- Quay lui để chọn sản xuất khác cho `E`
- *Giải thích:* Chỉ chấp nhận khi đỉnh stack là `#` và đang xét `$`.

**q74 · mức 1 · chọn 1 · tr.19, 23** — Khi bắt đầu phân tích xâu `w` với ký hiệu đầu `S`, stack và xâu vào là gì (đỉnh stack viết bên trái)?

- ✔ Stack `S #`, xâu vào `w $`
- Stack `#`, xâu vào `w $`
- Stack `w #`, xâu vào `S $`
- Stack `S $`, xâu vào `w #`
- *Giải thích:* `#` là đáy stack, `$` là cuối xâu vào.

## 3. Rà trùng
Đã so đề và phương án của từng câu với **939 câu** đang có trên web (13 bài và 5 bộ đề) và với các câu mới khác, theo độ giống về từ ngữ, rồi đọc tay các cặp giống nhất. Không có cặp nào hỏi cùng một ý với cùng dữ kiện. Các câu gần nhau nhất:

| Câu mới | Câu cũ gần nhất | Khác ở chỗ |
|---|---|---|
| q64–q66 | q12, q13, q22, q23, q29 | Văn phạm mới, mỗi câu chỉ dùng một quy tắc |
| q70, q71, q73 | q12, q13, q15, q28 | Dùng chung văn phạm biểu thức; hỏi các ô `T`, `T'` và điều kiện chấp nhận, chưa câu cũ nào hỏi riêng |
| q61, q62 | q14, q27 | Dùng chung `S → aSb \| c`; câu cũ hỏi ô lỗi và xâu lỗi |
| q72 | q16 | q16 thay bằng vế phải dài; câu mới thay bằng `ε` |

Giới hạn: so từ ngữ không bắt được hai câu cùng ý nhưng diễn đạt khác hẳn; phần đó dựa vào đọc tay.

## 4. Kiểm đáp án
`node web/tools/check-co-ban.js`: 42 kiểm tra đúng, 0 sai (chung cho Bài 3, 7, 8, 9). Script tính lại các câu có tính toán; câu định nghĩa thì đối chiếu với ảnh slide.

## 5. Kết quả rà soát (`assessment-validity-checker`)
| Mức | Câu | Vấn đề | Xử lý |
|---|---|---|---|
| Nhẹ | q51 | Một phương án sai không phải ngôn ngữ lập trình, loại được ngay | Đã đổi thành Java |
| Nhẹ | q66, q68 | q68 nhắc quy tắc dùng ở q66 | Giữ: q66 còn cần thêm `)` |

Không còn lỗi nặng. Không dùng `coverage-audit` vì không có nguồn ngoài mới.

## 6. Quyết định đã chốt (30/12/2026)
1. Bạn duyệt cả 28 câu, không bỏ câu nào.
2. Phần cơ bản hướng tới khoảng 66% câu mức 1–2, là ngoại lệ của quy tắc "đừng thêm câu nhớ/hiểu chỉ để đủ số" ở `docs/06`.
3. Khi viết nội dung, lời giải của vài câu được viết lại để không gọi phương án theo số thứ tự, vì web xáo phương án. Đề và đáp án giữ nguyên.
