# Blueprint bổ sung Bài 6 – Câu cơ bản (mức 1–2)

Trạng thái: **ĐÃ DUYỆT** (30/12/2026, bản 1). Đã viết vào `web/data/ch06.js` (q35–q51).
Bổ sung cho [ch06.md](ch06.md) và [ch06-nang-cao.md](ch06-nang-cao.md). Làm tiếp đợt Bài 3 và Bài 7–13 theo yêu cầu của bạn, để phần cơ bản có tỉ lệ Nhớ và Hiểu gần đề cuối kỳ.

Câu hỏi do Claude soạn từ `Slides/unit6.pdf`; không phải câu chính thức của môn học.

## 1. Cách chia hai phần
- **Cơ bản:** câu của blueprint gốc và các câu mới dưới đây.
- **Nâng cao:** 12 câu mức 3–4 của đề nâng cao, giữ nguyên nội dung, gắn `adv: true`.

| Phần cơ bản | Mức 1 | Mức 2 | Mức 3 | Mức 4 | Tổng | Nhớ + Hiểu |
|---|---|---|---|---|---|---|
| Hiện có | 5 | 7 | 10 | 5 | 27 | 44% |
| Thêm 17 câu | 13 | 16 | 10 | 5 | 44 | **66%** |

Mốc so sánh: đề cuối kỳ 20241 có 66% câu mức 1–2 (mức do dự án gán). Loại câu mới: 16 chọn 1, 1 chọn nhiều.

## 2. Danh sách câu
Phương án đúng có dấu ✔; chữ nghiêng là lời giải thích của phương án đó. Web tự xáo thứ tự phương án.

**q35 · mức 1 · chọn 1 · tr.3** — Dấu hiệu nào khẳng định xâu `w` **đúng cú pháp** theo văn phạm `G`?

- ✔ Có cây phân tích cú pháp cho `w` — *Đúng như trang 3.*
- Mọi ký hiệu của `w` đều có trong `G` — *Đúng ký hiệu nhưng sai thứ tự thì vẫn sai cú pháp.*
- `w` ngắn hơn số sản xuất của `G` — *Độ dài xâu không liên quan tới số sản xuất.*
- Đầu đọc đi hết `w` ít nhất một lần — *Đọc hết xâu mà không dựng được cây thì vẫn sai.*
- Giải thích chung: Cây có gốc là ký hiệu đầu, các lá ghép từ trái sang phải thành `w`.

**q36 · mức 1 · chọn 1 · tr.6** — Giải thuật đánh số thứ tự các sản xuất **cùng vế trái** để làm gì?

- ✔ Xếp thứ tự các lựa chọn sẽ thử — *Đúng: thử lựa chọn đầu tiên trước, sai thì thử lựa chọn kế tiếp.*
- Loại bớt các sản xuất trùng nhau — *Đánh số không bỏ sản xuất nào.*
- Khử đệ quy trái cho văn phạm — *Khử đệ quy trái phải biến đổi văn phạm.*
- Tính độ dài của xâu vào — *Số thứ tự không liên quan tới xâu vào.*
- Giải thích chung: Vì vậy đổi thứ tự sản xuất có thể làm số bước chạy thay đổi.

**q37 · mức 1 · chọn 1 · tr.7** — Khi bắt đầu dựng cây, **nút hoạt động** đầu tiên là nút nào?

- ✔ Nút gốc `S` — *Đúng như trang 7.*
- Nút lá trái nhất — *Lúc đầu cây chưa có lá nào.*
- Nút ứng với ký hiệu đầu tiên của xâu vào — *Đó là cách nghĩ của phân tích dưới lên.*
- Nút nhãn `ε` — *Nút này chỉ liên quan khi dùng sản xuất rỗng.*
- Giải thích chung: Phân tích trên xuống đi từ gốc xuống lá.

**q38 · mức 1 · chọn 1 · tr.8** — Nút hoạt động là `A`, vừa chọn sản xuất `A → X₁X₂X₃`. Nút hoạt động **tiếp theo** là nút nào?

- ✔ `X₁` — *Đúng: xét con trái nhất trước.*
- `X₃` — *Con phải nhất được xét sau cùng.*
- Vẫn là `A` — *`A` đã được thay bằng vế phải.*
- Nút đứng ngay sau `A` — *Chỉ đúng khi vế phải là `ε`, tức không tạo nút con.*
- Giải thích chung: Thứ tự này ứng với suy dẫn **trái**.

**q39 · mức 1 · chọn 1 · tr.9** — Nút hoạt động là ký hiệu kết thúc và **trùng** với ký hiệu đang xét. Giải thuật làm gì?

- ✔ Chuyển đầu đọc sang phải 1 ô và xét nút tiếp theo — *Đúng như trang 9.*
- Chuyển đầu đọc sang trái 1 ô và quay lui nút trước — *Đó là khi không trùng.*
- Giữ nguyên đầu đọc và tạo nút con — *Ký hiệu kết thúc không có nút con.*
- Kết luận xâu vào đúng cú pháp — *Mới khớp một ký hiệu, còn phải khớp hết xâu.*
- Giải thích chung: Đầu đọc chỉ tiến khi khớp được một ký hiệu kết thúc.

**q40 · mức 1 · chọn 1 · tr.9** — Khi nào giải thuật kết luận xâu vào **sai cú pháp**?

- ✔ Đã quay lui tới `S` và `S` không còn lựa chọn khác — *Đúng như trang 9.*
- Có một ký hiệu kết thúc không khớp với xâu vào — *Không khớp thì quay lui để thử lựa chọn khác.*
- Ngay lần đầu tiên phải quay lui — *Xâu đúng vẫn có thể phải quay lui, như `aacbb` ở trang 21.*
- Khi đầu đọc gặp dấu `$` — *Gặp `$` có thể là lúc đã khớp hết xâu.*
- Giải thích chung: Phải thử hết mọi khả năng mới kết luận sai, nên thời gian chạy có thể rất lớn.

**q41 · mức 1 · chọn nhiều · tr.14** — Trang 14 nêu những gì ở phần **Vào** của giải thuật quay lui?

- ✔ Văn phạm phi ngữ cảnh không đệ quy trái — *Có trên trang 14.*
- ✔ Xâu `w` cần phân tích — *Có trên trang 14.*
- ✔ Các sản xuất đã đánh số — *Có trên trang 14.*
- Một phân tích trái của `w` — *Đây là phần Ra.*
- Cây phân tích cú pháp của `w` — *Cây là thứ cần tìm, chưa biết trước.*
- Giải thích chung: Phần Ra là một phân tích trái cho `w` nếu có, ngược lại là thông báo lỗi.

**q42 · mức 1 · chọn 1 · tr.22** — Khi tính phân tích trái bằng hàm `h`, giá trị `h(a)` với `a` là **ký hiệu kết thúc** bằng gì?

- ✔ `ε` — *Đúng: ký hiệu kết thúc không đóng góp số nào.*
- `1` — *Chỉ ký hiệu dạng `Aᵢ` mới cho ra số hiệu sản xuất.*
- Chính ký hiệu `a` — *Phân tích trái là dãy số, không chứa ký hiệu của xâu.*
- Vị trí của `a` trong xâu — *Hàm `h` không dùng tới vị trí.*
- Giải thích chung: Nhờ vậy `h` bỏ các ký hiệu vào khỏi `D₁`, chỉ giữ số hiệu các sản xuất đã dùng.

**q43 · mức 2 · chọn 1 · tr.22** — Cho văn phạm `1. S₁ → A B`, `2. A₁ → a`, `3. A₂ → c`, `4. B₁ → b`. Kết thúc, `D₁` chứa `S₁A₂cB₁b`. Phân tích trái là dãy nào?

- ✔ `134` — *Đúng: S₁ là 1, A₂ là 3, B₁ là 4.*
- `121` — *Lấy chỉ số dưới của từng ký hiệu thay cho số hiệu sản xuất.*
- `124` — *Lấy nhầm A₁ thay cho A₂.*
- `431` — *Đọc ngược; `h` đọc từ trái sang phải.*
- Giải thích chung: Bỏ các ký hiệu kết thúc `c`, `b`, thay mỗi ký hiệu còn lại bằng số hiệu sản xuất.

**q44 · mức 2 · chọn 1 · tr.16** — Cho các sản xuất `A → bA | c | ε`, giữ nguyên thứ tự. Ký hiệu `A₃` chỉ sản xuất nào?

- ✔ `A → ε` — *Đúng: lựa chọn thứ ba của `A`.*
- `A → c` — *Đây là `A₂`.*
- `A → bA` — *Đây là `A₁`.*
- Sản xuất dùng `A` ba lần liên tiếp — *Chỉ số là thứ tự lựa chọn, không phải số lần dùng.*
- Giải thích chung: Sản xuất rỗng cũng được đánh số như mọi sản xuất khác.

**q45 · mức 2 · chọn 1 · tr.17–18** — Xâu vào dài 7 ký hiệu. Khi phân tích **thành công**, hình trạng cuối có `i` bằng bao nhiêu?

- ✔ 8 — *Đúng: `i = n + 1`, đầu đọc đang ở dấu `$`.*
- 7 — *Đầu đọc mới ở ký hiệu cuối, chưa khớp nó.*
- 1 — *Đây là giá trị lúc bắt đầu.*
- 0 — *Vị trí được đánh số từ 1.*
- Giải thích chung: Hình trạng thành công có dạng `(t, n+1, α, ε)`.

**q46 · mức 2 · chọn 1 · tr.15, 21** — Ở hình trạng `(q, 2, S₁a, Bc#)`, ký hiệu ở **đỉnh** `D₁` và `D₂` lần lượt là gì?

- ✔ `a` và `B` — *Đúng: đỉnh `D₁` ở bên phải, đỉnh `D₂` ở bên trái.*
- `S₁` và `#` — *Đây là hai ký hiệu ở đáy.*
- `a` và `#` — *`#` là đáy của `D₂`.*
- `S₁` và `B` — *`S₁` được đẩy vào `D₁` trước `a` nên nằm dưới.*
- Giải thích chung: Đỉnh hai stack quay vào nhau, nên bước sau chỉ động tới phần giữa hai dãy.

**q47 · mức 2 · chọn 1 · tr.21** — Đang ở hình trạng `(q, 2, S₁a, bc#)` và ký hiệu thứ 2 của xâu vào là `b`. Hình trạng tiếp theo là gì?

- ✔ `(q, 3, S₁ab, c#)` — *Đúng: `b` chuyển từ `D₂` sang `D₁`, đầu đọc tiến 1.*
- `(q, 2, S₁ab, c#)` — *Quên tăng vị trí đầu đọc.*
- `(q, 3, S₁a, c#)` — *Quên ghi `b` vào `D₁`.*
- `(b, 2, S₁a, bc#)` — *Chỉ chuyển sang quay lui khi không khớp.*
- Giải thích chung: `D₁` phải nhớ cả ký hiệu đã khớp để khi quay lui còn trả lại được.

**q48 · mức 2 · chọn 1 · tr.21** — Văn phạm `S₁ → bA`, `S₂ → a`, `A₁ → a`. Từ hình trạng đầu `(q, 1, ε, S#)`, hình trạng tiếp theo là gì?

- ✔ `(q, 1, S₁, bA#)` — *Đúng: luôn thử lựa chọn thứ nhất, đầu đọc đứng yên.*
- `(q, 2, S₁, bA#)` — *Thay thế một ký hiệu không kết thúc không làm đầu đọc tiến.*
- `(q, 1, S₂, a#)` — *Lựa chọn thứ hai chỉ được thử sau khi lựa chọn thứ nhất hỏng.*
- `(q, 1, S₁b, A#)` — *Gộp hai bước: `b` phải được so với xâu vào trước.*
- Giải thích chung: Bước này không cần nhìn ký hiệu vào.

**q49 · mức 2 · chọn 1 · tr.9** — Trong lúc quay lui, giải thuật lùi qua **hai** ký hiệu vào đã khớp. Trước đó `i = 5`. Sau đó `i` bằng bao nhiêu?

- ✔ 3 — *Đúng: mỗi ký hiệu trả lại làm đầu đọc lùi 1 ô.*
- 5 — *Đầu đọc phải lùi, nếu không sẽ bỏ sót ký hiệu.*
- 7 — *Đi ngược chiều: quay lui là sang trái.*
- 1 — *Không về đầu xâu, chỉ lùi đúng số ký hiệu đã trả.*
- Giải thích chung: Lùi đầu đọc để lựa chọn sau được so với đúng vị trí cũ.

**q50 · mức 2 · chọn 1 · tr.4–5** — Cây phân tích cú pháp của `w` có đúng 6 nút mang nhãn ký hiệu **không kết thúc**. Phân tích trái tương ứng gồm bao nhiêu số?

- ✔ 6 — *Đúng: mỗi nút không kết thúc được thay bằng một sản xuất.*
- 5 — *Nút gốc cũng được thay bằng một sản xuất.*
- Bằng số ký hiệu của `w` — *Số lá không quyết định số sản xuất đã dùng.*
- 12 — *Mỗi nút chỉ dùng một sản xuất.*
- Giải thích chung: Phân tích phải ứng với cùng cây cũng gồm 6 số, chỉ khác thứ tự.

**q51 · mức 2 · chọn 1 · tr.10** — Văn phạm nào **không** dùng được cho giải thuật quay lui?

- ✔ `S → Sb | a` — *Đúng: `S` lại sinh ra `S` ở đầu vế phải, giải thuật lặp mãi.*
- `S → bS | a` — *`S` đứng cuối vế phải, đầu đọc đã tiến qua `b`.*
- `S → aSb | c` — *Phải khớp `a` trước khi gặp lại `S`.*
- `S → ab | ac` — *Chung phần đầu `a` thì chỉ phải quay lui.*
- Giải thích chung: Điều kiện ở trang 10 là không đệ quy **trái**; các dạng đệ quy khác vẫn dùng được.

## 3. Rà trùng
Đã so đề và phương án của từng câu với **1110 câu** đang có trên web (13 bài và 5 bộ đề) và với các câu mới khác, theo độ giống về từ ngữ, rồi đọc tay các cặp giống nhất. Độ giống cao nhất của đợt này là 0,35. Không có cặp nào hỏi cùng một ý với cùng dữ kiện. Các câu gần nhau nhất:

| Câu mới | Câu cũ gần nhất | Khác ở chỗ |
|---|---|---|
| q38 | q06 | q06 xét vế phải là `ε`; câu mới xét vế phải có ba ký hiệu |
| q43 | q07, tl2 | q07 điền `h` của từng ký hiệu; câu mới đọc `D₁` có sẵn trên văn phạm khác |
| q46–q48 | q10, q11 | Câu cũ dùng vết của slide; câu mới dùng hình trạng khác, mỗi câu một thao tác |
| q51 | q05, q31 | q05 hỏi tên điều kiện, q31 tìm vòng lặp ẩn; câu mới nhận ra đệ quy trái trực tiếp |

Giới hạn: so từ ngữ không bắt được hai câu cùng ý nhưng diễn đạt khác hẳn; phần đó dựa vào đọc tay.

## 4. Kiểm đáp án
`node web/tools/check-co-ban.js`: 96 kiểm tra đúng, 0 sai, trong đó 23 kiểm tra mới cho Bài 2, 4, 5, 6. Script tính lại các câu có tính toán; câu định nghĩa thì đối chiếu với slide.

## 5. Kết quả rà soát (`assessment-validity-checker`)
| Mức | Câu | Vấn đề | Xử lý |
|---|---|---|---|
| Nhẹ | q39, q40 | Phương án đúng dài hơn các phương án khác | Đã viết dài thêm phương án sai |
| Nhẹ | q36, q38, q39 | Ba câu đều về cách dựng cây | Giữ: mỗi câu hỏi một thao tác khác nhau |

Không có lỗi nặng. Không dùng `coverage-audit` vì không có nguồn ngoài mới.

## 6. Quyết định đã chốt (30/12/2026)
1. Bạn duyệt cả 17 câu, không bỏ câu nào.
2. Phần cơ bản hướng tới khoảng 66% câu mức 1–2, là ngoại lệ của quy tắc "đừng thêm câu nhớ/hiểu chỉ để đủ số" ở `docs/06`.
