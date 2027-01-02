/* Bài 8 – Văn phạm LL(k) (Slides/unit8.pdf, 21 trang).
   Thiết kế: design/ch08.md (đã duyệt 16/12/2026), độ phủ: design/ch08-coverage.md;
   đề nâng cao q31–q37, tl5, tl6: design/ch08-nang-cao.md (đã duyệt 19/12/2026).
   Câu cơ bản bổ sung từ q38: design/ch08-co-ban.md (đã duyệt 30/12/2026), kiểm: web/tools/check-co-ban.js.
   adv: true là câu thuộc phần nâng cao, không nằm trong phần luyện mặc định.
   Kiểm chứng tính toán: web/tools/check-ch08.js.
   Ghi chú: Nội dung và câu hỏi do AI biên soạn dựa trên slide và code bài thực hành,
   cần đối chiếu với slide môn học khi ôn thi. Các chỗ mở rộng nối sang bài thực hành
   Parser (2_Parser) được ghi chú rõ.
   Quy ước: "→" luật sinh, "⇒" suy dẫn một bước, "⇒*" nhiều bước, "ε" xâu rỗng,
   FIRST₁ = FIRST, FOLLOW₁ = FOLLOW của Bài 7.
   Câu essay: true là bài tự luận từng bước (lời giải đầy đủ ở explanation). */

DATA.add({
  id: 8,
  title: "Văn phạm LL(k)",
  summary: "Phân cấp LL/LR; định nghĩa FIRST_k, FOLLOW_k; văn phạm LL(k) và LL(1) đơn giản; Định lý điều kiện LL(1); kiểm tra sản xuất và sơ đồ cú pháp KPL.",
  notes: [{
    title: "K1. Phân cấp lớp văn phạm phi ngữ cảnh và ngôn ngữ LL(k)",
    body: "**Phân cấp các lớp văn phạm phi ngữ cảnh (tr.2):**\n```\nNgôn ngữ / văn phạm phi ngữ cảnh (CFG)\n├─ LR(k) ⊃ LR(1) ⊃ LALR(1) ⊃ SLR ⊃ LR(0)\n└─ LL(k) ⊃ LL(1) ⊃ LL(0)\nQuan hệ: LL(0) ⊂ LR(0), LL(1) ⊂ LR(1), LL(k) ⊂ LR(k)\n```\nTrong đó `LL(1)` là lớp con thực sự của `LR(1)` (mọi văn phạm `LL(1)` đều là `LR(1)`, nhưng nhiều văn phạm `LR(1)` — kể cả văn phạm có đệ quy trái — không phải `LL(1)`). Còn `SLR` và `LL(1)` cắt nhau (không cái nào chứa trọn cái nào).\n\n**Ngôn ngữ LL(k) (tr.3):**\n- Bộ phân tích chỉ cần **xem trước k ký hiệu** trên xâu vào để quyết định sản xuất được sử dụng.\n- Một ngôn ngữ được gọi là ngôn ngữ `LL(k)` nếu nó được sinh ra bởi **ít nhất một** văn phạm `LL(k)`.\n\n**Ví dụ.** Tập ngôn ngữ `a*b` vừa có văn phạm không phải `LL(1)` (như `S → A B`, `A → a A | ε`, `B → a b | b`), vừa có văn phạm `LL(1)` đơn giản `S → a S | b`. Vì tồn tại văn phạm `LL(1)` sinh ra nó, `a*b` là **ngôn ngữ LL(1)**.\n\n**Tóm tắt.** `LL(0) ⊂ LL(1) ⊂ LL(k)` và `LL(k) ⊂ LR(k)`; phân biệt **văn phạm LL(k)** (tính chất của bộ luật sinh) với **ngôn ngữ LL(k)** (tồn tại ít nhất một văn phạm `LL(k)` sinh ra nó).\n\n**Tự kiểm tra:** `ch8-q01`, `ch8-q08`.",
    pitfalls: [
      "**Slide tr.2** đặt tiêu đề là \"Phân cấp các **ngôn ngữ** phi ngữ cảnh\", nhưng hình vẽ thực chất biểu diễn phân cấp các **lớp văn phạm** (nếu xét theo ngôn ngữ tất định thì `LR(0) ⊂ SLR = LALR(1) = LR(1) = LR(k) = DCFL`, không tách rộng thành các vòng `LR(1) ⊂ LR(k)`).",
      "Đừng đảo chiều thành `LR(1) ⊂ LL(1)` hay tưởng `LL(1) ⊂ SLR`."
    ],
    ref: "Bài 8 tr.2–3"
  }, {
    title: "K2. FIRST_k(α) và FOLLOW_k(α)",
    body: "**Định nghĩa FIRST_k(α) (tr.4–5):** Cho văn phạm phi ngữ cảnh `G = (Σ, Δ, P, S)`, số nguyên dương `k` và xâu `α ∈ V*` (`V = Σ ∪ Δ`):\n```\nFIRST_k(α) = { x ∈ Σ* | (α ⇒* xβ và |x| = k, β ∈ Σ*) hoặc (α ⇒* x và |x| < k) }\n```\nNghĩa là `FIRST_k(α)` gồm mọi tiền tố kết thúc dài đúng `k` của các xâu kết thúc suy dẫn từ `α`, **cộng thêm** mọi xâu kết thúc hoàn chỉnh ngắn hơn `k` (kể cả `ε`) suy dẫn trực tiếp từ `α`.\n\n**Định nghĩa FOLLOW_k(α) (tr.6–7):** Tập `k` ký hiệu kết thúc đầu tiên có thể đứng ngay sau xâu suy dẫn từ `α`:\n```\nFOLLOW_k(α) = { x ∈ Σ* | S ⇒* β α δ và x ∈ FIRST_k(δ) }\n```\nKhi `k = 1` và `A ∈ Δ` là ký hiệu không kết thúc, nếu `S ⇒* β A` (tức `A` đứng cuối một dạng câu) thì **`$` thuộc `FOLLOW₁(A)`** (theo quy ước ký hiệu kết thúc băng vào `$` của Bài 7).\n\n**Ví dụ (tr.9 và mở rộng k = 2).** Với `S → a A S | b`, `A → b S A | a`:\n- `FIRST₂(S)`: từ `S → b` có `b` (dài 1 `< 2`), từ `S ⇒ a A S ⇒ a a S ⇒* a a ...` có `aa`, từ `S ⇒ a A S ⇒ a b S A S ⇒* a b ...` có `ab` ⇒ `FIRST₂(S) = {aa, ab, b}`.\n- `FOLLOW₁(A)`: `A` luôn đi trước `S` (`S → a A S`) hoặc đi sau `S` trong `A → b S A` (`FOLLOW₁(S)` truyền vào `FOLLOW₁(A)`), không có suy dẫn nào từ `S` kết thúc bằng `A` ở tận cùng ⇒ `FOLLOW₁(A) = {a, b}` (không có `$`).\n\n**Tóm tắt.** `FIRST_k` lấy tiền tố kết thúc dài `k` và **mọi xâu kết thúc hoàn chỉnh dài `< k`**; `FOLLOW_k(α)` là `FIRST_k(δ)` của phần `δ` đứng sau `α` trong `S ⇒* β α δ`.\n\n**Tự kiểm tra:** `ch8-q02`, `ch8-q06`, `ch8-q07`.",
    pitfalls: [
      "**Slide tr.4** viết nhầm `α` thành \"a là một xâu...\".",
      "**Slide tr.5** lỗi phông viết `x ∈ S*` trong phần giải thích (đúng phải là `x ∈ Σ*`) và bỏ qua điều kiện `β ∈ Σ*` (tương đương khi văn phạm đã rút gọn).",
      "**Slide tr.6 sai:** viết `S` suy dẫn ra `bA` (lỗi phông của `βA`) và kết luận **`FOLLOW₁(A) = {$}`** — sai! Đúng phải là **`$ ∈ FOLLOW₁(A)`** (`FOLLOW₁(A)` **chứa** `$`, như tr.7 đã viết lại).",
      "**Slide tr.7** viết `α = A ∈ Δ*` (đúng phải là `A ∈ Δ`). Ngoài ra, công thức `FOLLOW_k` tổng quát cho `ε ∈ FOLLOW_k(A)` khi `δ = ε`, còn trường hợp `k = 1` dùng `$ ∈ FOLLOW₁(A)` (tương ứng đặt `S' → S$` để thống nhất với Bài 7)."
    ],
    ref: "Bài 8 tr.4–7, 9"
  }, {
    title: "K3. Văn phạm LL(k), tính chất và văn phạm LL(1) đơn giản",
    body: "**Định nghĩa văn phạm LL(k) (tr.8):** Văn phạm phi ngữ cảnh `G = (Σ, Δ, P, S)` là `LL(k)` với `k` cho trước nếu với mọi cặp **suy dẫn trái** (`x, Z₁, Z₂ ∈ Σ*`):\n```\nS ⇒* x A α ⇒ x β₁ α ⇒* x Z₁\nS ⇒* x A α ⇒ x β₂ α ⇒* x Z₂\n```\nnếu `FIRST_k(Z₁) = FIRST_k(Z₂)` thì bắt buộc `β₁ = β₂` (chỉ có một vế phải duy nhất cho `A` ứng với `k` ký hiệu xem trước).\n\n**Tính chất quan trọng (tr.8):** Mọi văn phạm `LL(k)` (đã rút gọn) đều **không nhập nhằng** và **không đệ quy trái**.\nLưu ý **chiều đảo là SAI**: một văn phạm vừa không nhập nhằng vừa không đệ quy trái **vẫn có thể không phải `LL(k)` với mọi `k`** (nếu có hai nhánh phân biệt ở vị trí xa tuỳ ý).\n\n**Văn phạm LL(1) đơn giản (tr.10):** Là văn phạm mà mọi tập sản xuất đều có dạng:\n```\nA → a₁α₁ | a₂α₂ | … | aₙαₙ,   aᵢ ∈ Σ (1 ≤ i ≤ n),   aᵢ ≠ aⱼ với i ≠ j\n```\nTức mọi vế phải **bắt đầu trực tiếp bằng một ký hiệu kết thúc khác nhau** (không có sản xuất `ε` và không bắt đầu bằng ký hiệu không kết thúc).\n\n**Ví dụ (tr.9–10).** `S → a A S | b`, `A → b S A | a` có các vế phải bắt đầu bằng `{a, b}` và `{b, a}` (đều là kết thúc khác nhau từng đôi) ⇒ là **`LL(1)` đơn giản** (nên chắc chắn là `LL(1)`). Ngược lại, `E → T E'`, `E' → + T E' | ε` của Bài 7 là `LL(1)` nhưng **không** `LL(1)` đơn giản.\n\n**Tóm tắt.** `LL(k)` ⇒ không nhập nhằng & không đệ quy trái (chiều đảo sai); `LL(1)` đơn giản là trường hợp riêng không có `ε` và mọi vế phải đều mở đầu bởi ký hiệu kết thúc phân biệt.\n\n**Tự kiểm tra:** `ch8-q03`, `ch8-q09`, `ch8-q21`.",
    pitfalls: [
      "**Slide tr.8** không ghi rõ miền `x, Z₁, Z₂ ∈ Σ*` và nhấn mạnh suy dẫn trái; câu màu đỏ \"Mọi văn phạm LL(k) không nhập nhằng và không đệ quy trái\" dễ bị hiểu nhầm theo chiều đảo.",
      "Nhầm `LL(1)` tổng quát (như `S → a A | b, A → c A | ε`) là `LL(1)` đơn giản — có `ε` hoặc có vế phải bắt đầu bằng ký hiệu không kết thúc thì **không** phải `LL(1)` đơn giản.",
      "Tưởng cứ bắt đầu bằng ký hiệu kết thúc (như `S → a b | a c`) là `LL(1)` đơn giản — vi phạm điều kiện `aᵢ ≠ aⱼ`."
    ],
    ref: "Bài 8 tr.8–10"
  }, {
    title: "K4. Định lý điều kiện nhận biết văn phạm LL(1)",
    body: "**Định lý (tr.11):** Văn phạm `G = (Σ, Δ, P, S)` là **`LL(1)` khi và chỉ khi** mọi tập `A`-sản xuất `A → α₁ | α₂ | … | αₙ` (`n ≥ 2`) đều thỏa mãn đồng thời hai điều kiện:\n1. **Điều kiện 1 (rời FIRST):** `FIRST₁(αᵢ) ∩ FIRST₁(αⱼ) = ∅` với mọi `i ≠ j`.\n2. **Điều kiện 2 (rời FOLLOW khi có nhánh rỗng):** Nếu tồn tại `αᵢ ⇒* ε` thì:\n```\nFIRST₁(αⱼ) ∩ FOLLOW₁(A) = ∅   với mọi j ≠ i\n```\n\n**Hệ quả và liên hệ với bảng phân tích M (Bài 7):**\n- Nếu `A` có từ hai vế phải trở lên cùng `⇒* ε` thì `ε ∈ FIRST₁(αᵢ) ∩ FIRST₁(αⱼ) ≠ ∅` ⇒ **vi phạm ngay điều kiện 1**.\n- Điều kiện `αᵢ ⇒* ε` bao gồm cả **rỗng gián tiếp** (ví dụ `A → B C | b` với `B → a | ε`, `C → c | ε` thì `B C ⇒* ε`, nên phải kiểm `FIRST₁(b) ∩ FOLLOW₁(A)`).\n- Điều kiện 1 bảo đảm mỗi cột trong `FIRST₁` chứa tối đa 1 sản xuất; điều kiện 2 bảo đảm nhánh rỗng điền vào `FOLLOW₁(A)` không đụng các nhánh còn lại.\n\n**Ví dụ.** Với `S → A B`, `A → a A | ε`, `B → a b | b`: `FOLLOW₁(A) = FIRST₁(B) = {a, b}`. Xét `A → a A | ε`: `FIRST₁(a A) ∩ FIRST₁(ε) = {a} ∩ {ε} = ∅` (đk 1 thỏa), nhưng vì `ε ⇒* ε` nên xét đk 2: `FIRST₁(a A) ∩ FOLLOW₁(A) = {a} ∩ {a, b} = {a} ≠ ∅` ⇒ vi phạm đk 2 (ô `M[A, a]` có 2 sản xuất) ⇒ không `LL(1)`.\n\n**Tóm tắt.** Kiểm tra `LL(1)` từng vế trái một: đk 1 kiểm giao từng cặp `FIRST₁(αᵢ)` (cấm 2 nhánh cùng rỗng); đk 2 chỉ kiểm khi có `αᵢ ⇒* ε` (trực tiếp hoặc gián tiếp) bằng cách lấy `FIRST₁(αⱼ) ∩ FOLLOW₁(A)`.\n\n**Tự kiểm tra:** `ch8-q04`, `ch8-q10`, `ch8-q19`.",
    pitfalls: [
      "Quên điều kiện 2 hoặc chỉ kiểm đk 2 khi thấy luật viết tường minh `A → ε`, bỏ sót trường hợp rỗng gián tiếp (`B C ⇒* ε`).",
      "Nhầm chỉ số trong đk 2 thành `FIRST₁(αᵢ) ∩ FOLLOW₁(A)` (lấy `αᵢ` thay vì `αⱼ` với `j ≠ i`).",
      "Áp dụng điều kiện 2 cả khi **không** có nhánh nào `⇒* ε` (vd kiểm `<Block>` của KPL là không cần `FOLLOW`).",
      "Định lý tr.11 chỉ phát biểu cho `k = 1`. Với `k ≥ 2` **không** thay nguyên văn `FIRST₁`, `FOLLOW₁` bằng `FIRST_k`, `FOLLOW_k` được: `FOLLOW_k(A)` gộp phần đứng sau `A` của mọi dạng câu, nên điều kiện đó chỉ là điều kiện đủ (văn phạm *strong* `LL(k)`; mở rộng ngoài slide, xem câu q36). Khi cần kết luận chắc chắn, xét từng dạng câu theo định nghĩa tr.8."
    ],
    ref: "Bài 8 tr.11"
  }, {
    title: "K5. Kiểm tra điều kiện LL(1) trên văn phạm KPL",
    body: "Áp dụng Định lý tr.11 cho các cụm sản xuất trích từ KPL (tr.12–14):\n\n**1. `<Block>` (tr.12 — thỏa LL(1)):**\n```\n02) <Block> ::= KW_CONST <ConstDecl> <ConstDecls> <Block2>\n03) <Block> ::= <Block2>\n```\n- `FIRST(VP02) = {KW_CONST}`\n- `FIRST(VP03) = {KW_TYPE, KW_VAR, KW_PROCEDURE, KW_FUNCTION, KW_BEGIN}`\n- Hai tập rời nhau và cả hai vế phải đều không `⇒* ε` (mọi `<Block2>` đều dẫn tới `KW_BEGIN`) ⇒ chỉ cần đk 1 ⇒ **`<Block>` thỏa `LL(1)`**.\n\n**2. `<Statement>` (tr.13 — thỏa LL(1)):**\n- VP49–54 có `FIRST` lần lượt là `{TK_IDENT}`, `{KW_CALL}`, `{KW_BEGIN}`, `{KW_IF}`, `{KW_WHILE}`, `{KW_FOR}` — đôi một rời nhau.\n- VP55 là `<Statement> ::= ε` nên phải kiểm đk 2 với `FOLLOW(<Statement>) = {SB_SEMICOLON, KW_END, KW_ELSE}`.\n- Vì `FOLLOW` rời với cả 6 tập `FIRST` trên ⇒ **`<Statement>` thỏa `LL(1)`**.\n\n**3. Các sản xuất vi phạm `LL(1)` (tr.14):**\n- `<AssignSt>` (VP56–57): `Variable SB_ASSIGN Expression` và `FunctionIdent SB_ASSIGN Expression` đều có `FIRST = {TK_IDENT}` ⇒ **vi phạm đk 1**.\n- `Factor` (VP86–89): `UnsignedConstant` (`{TK_NUMBER, TK_CHAR, TK_IDENT}`), `Variable` (`{TK_IDENT}`), `FunctionApplication` (`{TK_IDENT}`) trùng `TK_IDENT` ⇒ **vi phạm đk 1**. Sau khi biến đổi thích hợp (gộp vai trò định danh) thì thỏa **`LL(2)`**.\n\n**Tóm tắt.** `<Block>` không có nhánh `ε` nên chỉ kiểm đk 1; `<Statement>` có nhánh `ε` nên phải kiểm thêm `FOLLOW`; `<AssignSt>` và `Factor` vi phạm đk 1 tại `TK_IDENT` và cần chuyển đổi (lên `LL(2)`, hoặc nhân tử trái về `LL(1)` trong `2_Parser`).\n\n**Tự kiểm tra:** `ch8-q11`, `ch8-q12`, `ch8-q13`.",
    pitfalls: [
      "**Slide tr.13** viết nhầm `<Whilst>` thay cho `<WhileSt>`, và mới liệt kê `FIRST`/`FOLLOW` mà chưa ghi dòng kết luận thỏa `LL(1)` (đã đối chiếu khớp `compileStatement` trong bài thực hành Parser).",
      "**Slide tr.14** có lỗi gõ `Expession` (VP56) và `FunctionApptication` (VP88). Ngoài ra, hai luật VP56–57 gốc thực chất **nhập nhằng** (cả `Variable` và `FunctionIdent` đều sinh được một `TK_IDENT`), nên phải gộp trước rồi mới đạt `LL(2)`.",
      "Nhầm `<AssignSt>`/`Factor` là vi phạm đk 2 — thực ra chúng không có nhánh `ε`, mà trùng ngay ở `FIRST₁` (đk 1)."
    ],
    ref: "Bài 8 tr.12–14"
  }, {
    title: "K6. Điều kiện LL(1) trên sơ đồ cú pháp & biến đổi KPL",
    body: "**Hai điều kiện LL(1) trên sơ đồ cú pháp (tr.15):**\n1. Ở mỗi lối rẽ, các nhánh phải bắt đầu bằng các **ký hiệu kết thúc khác nhau** (nếu nhánh bắt đầu bằng ký hiệu không kết thúc thì phải khai triển ra tập ký hiệu kết thúc đầu tiên của nó).\n2. Nếu biểu đồ (hoặc một cấu trúc rẽ nhánh tùy chọn bên trong) có chứa một **đường rỗng**, thì mọi ký hiệu có thể đứng ngay sau nó (`FOLLOW`) phải **khác** các ký hiệu đứng đầu các nhánh rẽ.\n\n**Áp dụng trên các sơ đồ KPL (tr.16–21):**\n- **`constant`, `type`, `basictype` (tr.16) thỏa `LL(1)`:** trong `constant`, nhánh rẽ dấu `+ / - / đường rỗng` có sau nó là `{IDENTIFIER, NUMBER}` rời với `{+, -}`; trong `type`, khai triển `basictype` cho `{INTEGER, CHAR}`, rời với `{IDENTIFIER}` và `{ARRAY}`.\n- **`statement` (tr.17–18):** Sơ đồ gốc tách `variable := ...` và `IDENTIFIER := ...` ở đầu nên vi phạm `LL(1)`; khi gom thành một nhánh `assignst` bắt đầu bằng `IDENTIFIER` và đối chiếu `FOLLOW(statement) = {;, ELSE, END}` cho đường rỗng `emptyst`, **lối rẽ ngoài 7 nhánh** thỏa `LL(1)`.\n- **`assignst` (tr.19) và `factor` (tr.20–21):** Sau khi biểu diễn tường minh bằng `IDENTIFIER` (không phân biệt tên hằng/biến/hàm ở pha cú pháp — **việc phân biệt giao cho bộ phân tích ngữ nghĩa**, tr.20), `assignst` phân biệt bởi `IDENT (.` vs `IDENT :=`, còn `factor` 6 nhánh phân biệt bởi `CHARCONST`, `NUMBER`, `(`, `IDENT (.`, `IDENT (`, và `IDENT` theo sau bởi `FOLLOW₁(factor)` ⇒ cả hai **thỏa `LL(2)`**.\n- **Liên hệ bài thực hành `2_Parser`:** Để cài đặt bằng phương pháp đệ quy xuống **`LL(1)`**, code Parser giữ `LL(1)` bằng cách **nhân tử trái `TK_IDENT`** trong `compileAssignSt` (`eat(TK_IDENT)` rồi kiểm `SB_LSEL`) và `compileFactor` (`eat(TK_IDENT)` rồi `switch` `SB_LSEL` / `SB_LPAR` / `default`).\n\n**Tóm tắt.** Kiểm tra sơ đồ `LL(1)` = khai triển hết nút không kết thúc ở lối rẽ + kiểm đường rỗng với `FOLLOW`; phân biệt hằng/biến/hàm là việc của ngữ nghĩa; `assignst` và `factor` tường minh là `LL(2)` trên slide và được nhân tử trái thành `LL(1)` trong `2_Parser`.\n\n**Tự kiểm tra:** `ch8-q05`, `ch8-q14`, `ch8-q15`.",
    pitfalls: [
      "**Xung đột ẩn ở tr.18 (`statement`):** Slide kết luận `statement` là `LL(1)` là đúng cho lối rẽ ngoài 7 nhánh, nhưng **bên trong nhánh `ifst`** vẫn có lối rẽ tùy chọn `ELSE statement | đường rỗng` **vi phạm điều kiện 2** vì `ELSE ∈ FOLLOW(ifst)` (cùng vấn đề dangling-else ở Bài 7 q32). Trong `compileIfSt` của `2_Parser`, xung đột này được giải quyết bằng quy ước tham lam (gặp `KW_ELSE` thì vào ngay `compileElseSt`).",
      "Quên khai triển ký hiệu không kết thúc (vd dừng ở `basictype` hay `assignst`) hoặc quên kiểm `FOLLOW₁(factor)` cho nhánh `IDENTIFIER` đơn độc trong `factor` `LL(2)`.",
      "Tưởng sơ đồ `LL(1)` không được có đường rỗng hay vòng lặp (như vòng `; statement` trong `groupst`)."
    ],
    ref: "Bài 8 tr.15–21"
  }],

  questions: [
  /* ======================= MỨC 1 – NHỚ (5) ======================= */
  {
    id: "ch8-q01", type: "single", level: 1, tags: ["phan-cap-ll-lr", "ll-k"],
    stem: "Theo sơ đồ phân cấp các lớp văn phạm phi ngữ cảnh (trang 2), quan hệ bao hàm nào sau đây **đúng**?",
    images: ["ch08-phan-cap"],
    options: [
      { id: "a", text: "`LL(0) ⊂ LL(1) ⊂ LL(k)` và `LL(1) ⊂ LR(1)` (mọi văn phạm `LL(1)` đều là `LR(1)`)", why: "Đúng theo sơ đồ trang 2: `LL(0)` nằm trong `LL(1)`, `LL(1)` nằm trong `LL(k)`, và các vòng `LL` đều nằm bên trong vòng `LR` tương ứng." },
      { id: "b", text: "`LR(1) ⊂ LL(1)` (mọi văn phạm `LR(1)` đều là `LL(1)`)", why: "Ngược chiều bao hàm: `LR(1)` rộng hơn `LL(1)` (ví dụ văn phạm đệ quy trái có thể là `LR(1)` nhưng không bao giờ là `LL(1)`)." },
      { id: "c", text: "`LL(1) ⊂ SLR` (mọi văn phạm `LL(1)` đều là `SLR`)", why: "Sai: trên hình trang 2, vòng `LL(1)` và vòng `SLR` giao nhau chứ `SLR` không chứa trọn `LL(1)`." },
      { id: "d", text: "Mọi văn phạm phi ngữ cảnh đều là `LL(k)` nếu chọn `k` đủ lớn", why: "Sai: vòng `LL(k)` chỉ là tập con thực sự của văn phạm phi ngữ cảnh (chẳng hạn văn phạm nhập nhằng hoặc đệ quy trái không thuộc `LL(k)` với mọi `k`)." }
    ],
    answer: ["a"],
    explanation: "Trên sơ đồ trang 2: `LL(0) ⊂ LL(1) ⊂ LL(k)`, `LR(0) ⊂ SLR ⊂ LALR(1) ⊂ LR(1) ⊂ LR(k)`, và `LL(0) ⊂ LR(0)`, `LL(1) ⊂ LR(1)`, `LL(k) ⊂ LR(k)`. Lưu ý tiêu đề slide ghi \"ngôn ngữ\" nhưng hình vẽ phân cấp các lớp văn phạm.",
    ref: "Bài 8 tr.2"
  }, {
    id: "ch8-q02", type: "single", level: 1, tags: ["first-k", "epsilon"],
    stem: "Trong định nghĩa `FIRST_k(α) = { x ∈ Σ* | α ⇒* xβ và |x| = k, hoặc α ⇒* x và |x| < k }`, điều kiện thứ hai (`α ⇒* x và |x| < k`) có ý nghĩa gì?",
    options: [
      { id: "a", text: "Đưa vào cả các xâu kết thúc hoàn chỉnh suy dẫn từ `α` có độ dài nhỏ hơn `k` (kể cả `ε` khi `|x| = 0`)", why: "Đúng: vì `α` có thể suy dẫn ra toàn bộ một xâu kết thúc ngắn hơn `k` không còn ký hiệu nào phía sau (`β = ε`)." },
      { id: "b", text: "Cho phép `x` chứa ký hiệu không kết thúc nếu chưa đủ `k` ký hiệu", why: "Sai: `x ∈ Σ*` bắt buộc chỉ gồm ký hiệu kết thúc." },
      { id: "c", text: "Loại bỏ xâu rỗng `ε` khỏi `FIRST_k(α)` khi `k ≥ 2`", why: "Sai: khi `α ⇒* ε` thì `x = ε` có `|x| = 0 < k` nên `ε` **vẫn thuộc** `FIRST_k(α)`." },
      { id: "d", text: "Chỉ áp dụng khi `k = 1`, còn với `k ≥ 2` mọi phần tử của `FIRST_k(α)` đều phải dài đúng `k`", why: "Sai: ví dụ với `S → a A S | b`, `b ∈ FIRST₂(S)` dù `|b| = 1 < 2`." }
    ],
    answer: ["a"],
    explanation: "Theo trang 4–5, `FIRST_k(α)` gồm `k` ký hiệu kết thúc trái nhất của xâu suy dẫn từ `α`, kể cả trường hợp `α ⇒* x` mà `x` không đủ `k` ký hiệu và không còn ký hiệu nào sau `x`.",
    ref: "Bài 8 tr.4–5"
  }, {
    id: "ch8-q03", type: "multi", level: 1, partial: true, tags: ["dinh-nghia-llk", "de-quy", "nhap-nhang"],
    stem: "Chọn **tất cả** các tính chất luôn đúng với mọi văn phạm `LL(k)` (đã rút gọn).",
    options: [
      { id: "a", text: "Không nhập nhằng", why: "Đúng theo trang 8: mỗi bước suy dẫn trái chỉ chọn được một vế phải duy nhất nên không thể có hai cây suy dẫn trái khác nhau." },
      { id: "b", text: "Không đệ quy trái", why: "Đúng theo trang 8: đệ quy trái `A ⇒⁺ Aα` cho phép mở rộng `A` số lần bất kỳ trước cùng một tiền tố dài `k`, phá vỡ điều kiện `LL(k)`." },
      { id: "c", text: "Không được chứa sản xuất `ε`", why: "Sai: văn phạm `LL(k)` (và `LL(1)`) hoàn toàn có thể chứa sản xuất `ε` (ví dụ `E' → + T E' | ε`)." },
      { id: "d", text: "Mọi vế phải đều phải bắt đầu bằng một ký hiệu kết thúc", why: "Sai: đó là điều kiện chặt hơn của văn phạm `LL(1)` **đơn giản**, không bắt buộc cho mọi `LL(k)`." },
      { id: "e", text: "Không được có đệ quy phải", why: "Sai: văn phạm `LL(k)` thường xuyên dùng đệ quy phải (ví dụ `E' → + T E' | ε`, `S → a A S | b`)." }
    ],
    answer: ["a", "b"],
    explanation: "Trang 8 khẳng định hai tính chất nền tảng của mọi văn phạm `LL(k)`: **không nhập nhằng** và **không đệ quy trái** (nhưng chiều đảo không đúng).",
    ref: "Bài 8 tr.8"
  }, {
    id: "ch8-q04", type: "single", level: 1, tags: ["dinh-ly-ll1", "first", "follow"],
    stem: "Theo Định lý nhận biết văn phạm `LL(1)` (trang 11), với mỗi tập sản xuất `A → α₁ | α₂ | … | αₙ` (`n ≥ 2`), điều kiện cần và đủ để `G` là `LL(1)` là gì?",
    options: [
      { id: "a", text: "`FIRST₁(αᵢ) ∩ FIRST₁(αⱼ) = ∅` (`i ≠ j`), và nếu `αᵢ ⇒* ε` thì `FIRST₁(αⱼ) ∩ FOLLOW₁(A) = ∅` (`j ≠ i`)", why: "Đúng theo Định lý trang 11." },
      { id: "b", text: "Chỉ cần `FIRST₁(αᵢ) ∩ FIRST₁(αⱼ) = ∅` với mọi `i ≠ j`", why: "Thiếu điều kiện 2: nếu `αᵢ ⇒* ε` mà `FIRST₁(αⱼ)` trùng `FOLLOW₁(A)`, bộ phân tích không biết chọn `αⱼ` hay chọn nhánh rỗng `αᵢ`." },
      { id: "c", text: "`FIRST₁(αᵢ) ∩ FIRST₁(αⱼ) = ∅` (`i ≠ j`), và nếu `αᵢ ⇒* ε` thì `FIRST₁(αᵢ) ∩ FOLLOW₁(A) = ∅`", why: "Sai chỉ số ở điều kiện 2: phải lấy `FIRST₁(αⱼ)` của **các vế còn lại** (`j ≠ i`) giao với `FOLLOW₁(A)`, không phải `FIRST₁(αᵢ)`." },
      { id: "d", text: "`FIRST₁(αᵢ) ∩ FIRST₁(αⱼ) = ∅` và `FIRST₁(αᵢ) ∩ FOLLOW₁(A) = ∅` với mọi `i, j` bất kể có nhánh `ε` hay không", why: "Sai: điều kiện giao với `FOLLOW₁(A)` chỉ áp dụng khi có nhánh `αᵢ ⇒* ε` (chẳng hạn ở `A → a | b` trong `S → A a`, `a` nằm trong cả `FIRST₁(a)` và `FOLLOW₁(A)` nhưng vẫn là `LL(1)`)." }
    ],
    answer: ["a"],
    explanation: "Định lý trang 11 gồm hai điều kiện: (1) Các `FIRST₁(αᵢ)` rời nhau từng đôi; (2) Nếu `αᵢ ⇒* ε` thì `FIRST₁(αⱼ)` (`j ≠ i`) phải rời với `FOLLOW₁(A)`.",
    ref: "Bài 8 tr.11"
  }, {
    id: "ch8-q05", type: "multi", level: 1, partial: true, tags: ["so-do-cu-phap"],
    stem: "Theo trang 15, một **sơ đồ cú pháp** thỏa điều kiện `LL(1)` khi đáp ứng những điều kiện nào?",
    options: [
      { id: "a", text: "Ở mỗi lối rẽ, các nhánh phải bắt đầu bằng các ký hiệu khác nhau (sau khi khai triển ký hiệu không kết thúc thành tập ký hiệu đầu)", why: "Đúng: tương ứng điều kiện 1 của Định lý `LL(1)`." },
      { id: "b", text: "Nếu biểu đồ có chứa một đường rỗng thì mọi ký hiệu đứng sau ký hiệu được biểu diễn bởi biểu đồ (`FOLLOW`) phải khác các ký hiệu đứng đầu các nhánh", why: "Đúng: tương ứng điều kiện 2 của Định lý `LL(1)`." },
      { id: "c", text: "Sơ đồ không được chứa bất kỳ vòng lặp nào", why: "Sai: vòng lặp được phép miễn là lối rẽ thoát/tiếp tục thỏa hai điều kiện trên (ví dụ vòng `; statement` trong `groupst`)." },
      { id: "d", text: "Sơ đồ không được có đường rỗng", why: "Sai: đường rỗng vẫn hợp lệ nếu `FOLLOW` rời với các ký hiệu đầu nhánh (ví dụ `statement`, `constant`)." },
      { id: "e", text: "Mỗi nhánh chỉ được chứa tối đa một ký hiệu kết thúc", why: "Sai: một nhánh có thể là cả dãy dài ký hiệu kết thúc và không kết thúc." }
    ],
    answer: ["a", "b"],
    explanation: "Hai điều kiện `LL(1)` trên sơ đồ cú pháp (tr.15) chính là bản dịch trực quan của hai điều kiện trong Định lý `LL(1)` (tr.11).",
    ref: "Bài 8 tr.15"
  },

  /* ======================= MỨC 2 – HIỂU (10) ======================= */
  {
    id: "ch8-q06", type: "single", level: 2, tags: ["first-k"],
    stem: "Cho văn phạm trong ví dụ trang 9:\n```\nS → a A S | b\nA → b S A | a\n```\nTập `FIRST₂(S)` bằng bao nhiêu?",
    options: [
      { id: "a", text: "`{aa, ab, b}`", why: "Đúng: từ `S → b` được `b` (dài `< 2`); từ `S → a A S` có `A ⇒ a` cho `aa` và `A ⇒ b S A` cho `ab`." },
      { id: "b", text: "`{aa, ab}`", why: "Sai: bỏ quên xâu `b` từ `S → b` (vì `|b| = 1 < 2` và không còn ký hiệu nào sau `b`, nên `b` vẫn thuộc `FIRST₂(S)`)." },
      { id: "c", text: "`{a, b}`", why: "Sai: đây là `FIRST₁(S)`, chưa nhìn tới ký hiệu thứ hai." },
      { id: "d", text: "`{aa, ab, b, ε}`", why: "Sai: `S` không thể suy dẫn ra `ε`." }
    ],
    answer: ["a"],
    explanation: "`FIRST₂(S)` lấy tất cả tiền tố kết thúc dài 2 (`aa`, `ab`) cùng mọi xâu kết thúc hoàn chỉnh ngắn hơn 2 sinh từ `S` (`b`).",
    ref: "Bài 8 tr.5, 9"
  }, {
    id: "ch8-q07", type: "single", level: 2, tags: ["follow-k", "follow"],
    stem: "Vẫn với văn phạm ở trang 9 (`S` là ký hiệu đầu):\n```\nS → a A S | b\nA → b S A | a\n```\nTập `FOLLOW₁(A)` là tập nào?",
    options: [
      { id: "a", text: "`{a, b}`", why: "Đúng: `A` đứng trước `S` trong `S → a A S` nên `FIRST₁(S) = {a, b} ⊆ FOLLOW₁(A)`; ở `A → b S A` không có suy dẫn nào từ `S` để `A` đứng cuối cùng (`S` luôn sinh thêm `S` hoặc kết thúc bằng `b`), nên không có `$`." },
      { id: "b", text: "`{a, b, $}`", why: "Sai: `$` chỉ vào `FOLLOW₁(A)` khi `S ⇒* β A` (tức `A` ở tận cùng xâu); nhưng từ `S → a A S | b`, muốn sinh `A` phải qua `S → a A S` khiến sau `A` luôn còn `S` không rỗng." },
      { id: "c", text: "`{$}`", why: "Sai: bẫy theo lỗi slide trang 6 viết `FOLLOW₁(A) = {$}`." },
      { id: "d", text: "`{a, b, ε}`", why: "Sai: `FOLLOW₁` không chứa `ε`." }
    ],
    answer: ["a"],
    explanation: "`FOLLOW₁(S) = {$, a, b}` vì `S` là ký hiệu đầu (`$`) và xuất hiện trước `A` trong `A → b S A`. Tuy nhiên `A` không xuất hiện ở cuối dạng câu nào suy từ `S` (luật `A → b S A` chỉ truyền `FOLLOW₁(A)` vào chính `FOLLOW₁(A)`), nên `FOLLOW₁(A) = FIRST₁(S) = {a, b}`.",
    ref: "Bài 8 tr.6–7, 9"
  }, {
    id: "ch8-q08", type: "single", level: 2, tags: ["dinh-nghia-llk", "ll2"],
    stem: "Xét văn phạm `S → a b | a c` và cặp suy dẫn trái `S ⇒ a b` (`β₁ = a b`, `Z₁ = a b`) và `S ⇒ a c` (`β₂ = a c`, `Z₂ = a c`). Đối chiếu với định nghĩa `LL(k)` trang 8, kết luận nào **đúng**?",
    lookup: ["ch08-llk"],
    options: [
      { id: "a", text: "Không phải `LL(1)` vì `FIRST₁(ab) = FIRST₁(ac) = {a}` trong khi `ab ≠ ac`; nhưng **là `LL(2)`** vì `FIRST₂(ab) = {ab} ≠ {ac} = FIRST₂(ac)`", why: "Đúng theo định nghĩa trang 8." },
      { id: "b", text: "Là `LL(1)` vì hai vế phải khác nhau (`ab ≠ ac`)", why: "Sai: hai vế phải khác nhau nhưng `FIRST₁` trùng nhau tại `a` nên vi phạm định nghĩa `LL(1)`." },
      { id: "c", text: "Không phải `LL(k)` với mọi `k` vì văn phạm có tiền tố chung `a`", why: "Sai: tiền tố chung chỉ có độ dài 1 (`a`), nên chỉ cần tăng `k = 2` là phân biệt được `ab` và `ac`." },
      { id: "d", text: "Là `LL(1)` đơn giản vì cả hai vế phải đều bắt đầu bằng ký hiệu kết thúc `a`", why: "Sai: `LL(1)` đơn giản đòi `aᵢ ≠ aⱼ` với `i ≠ j`." }
    ],
    answer: ["a"],
    explanation: "Với `k = 1`, tại `S` (`x = ε, α = ε`), `FIRST₁(ab) = FIRST₁(ac) = {a}` mà `β₁ ≠ β₂` ⇒ không `LL(1)`. Với `k = 2`, `{ab} ≠ {ac}` ⇒ thỏa điều kiện `LL(2)`.",
    ref: "Bài 8 tr.8"
  }, {
    id: "ch8-q09", type: "multi", level: 2, partial: true, tags: ["ll1-don-gian"],
    stem: "Theo định nghĩa trang 10 (`A → a₁α₁ | … | aₙαₙ` với `aᵢ ∈ Σ`, `aᵢ ≠ aⱼ`), những văn phạm nào dưới đây là **văn phạm `LL(1)` đơn giản**?",
    options: [
      { id: "a", text: "`S → a A S | b`, `A → b S A | a` (ví dụ tr.9–10)", why: "Đúng: mọi vế phải đều bắt đầu bằng một ký hiệu kết thúc và đôi một khác nhau trong cùng vế trái." },
      { id: "b", text: "`S → a S b | c` (ví dụ Bài 7 tr.2)", why: "Đúng: hai vế phải bắt đầu bằng `a` và `c` đều là ký hiệu kết thúc và `a ≠ c`." },
      { id: "c", text: "`E → T E'`, `E' → + T E' | ε`, `T → F T'`, `T' → * F T' | ε`, `F → ( E ) | id` (Bài 7 tr.28)", why: "Sai: `E → T E'` bắt đầu bằng ký hiệu **không kết thúc** `T`, và `E'`, `T'` có sản xuất `ε` — nó là `LL(1)` nhưng không phải `LL(1)` đơn giản." },
      { id: "d", text: "`S → a b | a c`", why: "Sai: cả hai vế phải đều bắt đầu bằng `a` (vi phạm `a₁ ≠ a₂`)." },
      { id: "e", text: "`BasicType → INTEGER | CHAR` (tr.16)", why: "Đúng: `INTEGER` và `CHAR` là hai token (ký hiệu kết thúc) phân biệt." }
    ],
    answer: ["a", "b", "e"],
    explanation: "Văn phạm `LL(1)` đơn giản đòi hỏi **mọi** sản xuất đều có dạng `A → aᵢαᵢ` với `aᵢ` là ký hiệu kết thúc khác nhau từng đôi (nên không thể có `ε` hay vế phải bắt đầu bằng ký hiệu không kết thúc).",
    ref: "Bài 8 tr.9–10, 16"
  }, {
    id: "ch8-q10", type: "single", level: 2, tags: ["dinh-ly-ll1", "epsilon"],
    stem: "Nếu một ký hiệu không kết thúc `A` có **hai** vế phải `α₁` và `α₂` cùng suy dẫn ra `ε` (`α₁ ⇒* ε` và `α₂ ⇒* ε`), Định lý `LL(1)` trang 11 bị vi phạm như thế nào?",
    options: [
      { id: "a", text: "Vi phạm ngay **điều kiện 1**, vì `ε ∈ FIRST₁(α₁) ∩ FIRST₁(α₂)` nên giao của hai tập `FIRST₁` khác rỗng", why: "Đúng: khi gặp ký hiệu thuộc `FOLLOW₁(A)`, bộ phân tích không biết rút `α₁` hay rút `α₂` về `ε`." },
      { id: "b", text: "Điều kiện 1 vẫn thỏa, chỉ vi phạm điều kiện 2", why: "Sai: `ε` là một phần tử của `FIRST₁(α₁)` và `FIRST₁(α₂)`, nên `FIRST₁(α₁) ∩ FIRST₁(α₂)` chứa `ε` (khác `∅`)." },
      { id: "c", text: "Vẫn là `LL(1)` nếu `FIRST₁(α₁) \\ {ε}` và `FIRST₁(α₂) \\ {ε}` rời nhau", why: "Sai: như vậy vẫn tạo ra hai nhánh dẫn tới `ε` trên các cột của `FOLLOW₁(A)`." },
      { id: "d", text: "Chỉ vi phạm nếu `α₁` và `α₂` cùng có dạng viết trực tiếp là `A → ε`", why: "Sai: dù viết gián tiếp (vd `α₁ = B`, `α₂ = C` với `B → ε`, `C → ε`), cả hai `FIRST₁` đều chứa `ε`." }
    ],
    answer: ["a"],
    explanation: "Theo định nghĩa chuẩn, `ε ∈ FIRST₁(α)` khi `α ⇒* ε`. Do đó nếu hai nhánh của `A` cùng suy dẫn ra `ε`, giao `FIRST₁(α₁) ∩ FIRST₁(α₂)` chứa ít nhất `ε` ⇒ vi phạm điều kiện 1.",
    ref: "Bài 8 tr.11"
  }, {
    id: "ch8-q11", type: "single", level: 2, tags: ["kpl-ll1", "dinh-ly-ll1"],
    stem: "Khi kiểm tra nhóm sản xuất `<Block>` của KPL ở trang 12:\n```\n02) <Block> ::= KW_CONST <ConstDecl><ConstDecls> <Block2>\n03) <Block> ::= <Block2>\n```\nvì sao chỉ cần kiểm tra `FIRST(VP02) ∩ FIRST(VP03) = ∅` mà **không cần** xét `FOLLOW(<Block>)`?",
    options: [
      { id: "a", text: "Vì cả `VP02` lẫn `VP03` đều **không** suy dẫn ra `ε` (`<Block2>` luôn dẫn tới `KW_BEGIN`)", why: "Đúng: điều kiện 2 của Định lý tr.11 chỉ đặt ra khi có ít nhất một vế phải `αᵢ ⇒* ε`." },
      { id: "b", text: "Vì `<Block>` là ký hiệu khởi đầu nên `FOLLOW(<Block>)` rỗng", why: "Sai: ký hiệu đầu KPL là `<Program>`, còn `<Block>` đứng trước dấu chấm `.` hoặc `;`, hơn nữa `FOLLOW` không bao giờ rỗng." },
      { id: "c", text: "Vì `VP02` bắt đầu bằng từ khóa `KW_CONST`", why: "Chỉ riêng `VP02` bắt đầu bằng `KW_CONST` chưa đủ; phải vì cả `VP03` (`<Block2>`) cũng không rỗng được." },
      { id: "d", text: "Vì `VP03` chỉ gồm một ký hiệu không kết thúc `<Block2>`", why: "Nếu `<Block2>` rỗng được thì vẫn phải xét `FOLLOW(<Block>)`; lý do thật sự là `<Block2>` không `⇒* ε`." }
    ],
    answer: ["a"],
    explanation: "Trong KPL, `<Block2>` mở rộng qua `<Block3> → <Block4> → <Block5>` luôn có `KW_BEGIN ... KW_END`, nên không rỗng được. Vì không có nhánh `ε`, chỉ cần điều kiện 1 (`{KW_CONST} ∩ {KW_TYPE, KW_VAR, KW_PROCEDURE, KW_FUNCTION, KW_BEGIN} = ∅`) là đủ kết luận `<Block>` thỏa `LL(1)`.",
    ref: "Bài 8 tr.11–12"
  }, {
    id: "ch8-q12", type: "single", level: 2, tags: ["kpl-ll1", "follow"],
    stem: "Các sản xuất của `<Statement>` trong KPL (trang 13; `VPn` là vế phải của sản xuất số `n`):\n```\n49) <Statement> ::= <AssignSt>    53) <Statement> ::= <WhileSt>\n50) <Statement> ::= <CallSt>      54) <Statement> ::= <ForSt>\n51) <Statement> ::= <GroupSt>     55) <Statement> ::= ε\n52) <Statement> ::= <IfSt>\n```\nKhi kiểm tra điều kiện `LL(1)`, vì sao phải xét thêm `FOLLOW(<Statement>) = {SB_SEMICOLON, KW_END, KW_ELSE}` và kết luận là gì?",
    options: [
      { id: "a", text: "Vì VP55 là `<Statement> ::= ε`; các tập `FIRST(VP49..54)` đôi một rời nhau và đều rời với `FOLLOW(<Statement>)` nên `<Statement>` **thỏa `LL(1)`**", why: "Đúng: ứng trực tiếp với 6 nhánh `FIRST` và 3 `case` `FOLLOW` trong `compileStatement` của `2_Parser`." },
      { id: "b", text: "Vì VP55 là `<Statement> ::= ε`, nhưng `KW_ELSE` nằm trong `FIRST(VP52)` nên `<Statement>` vi phạm `LL(1)`", why: "Sai: `FIRST(VP52)` (`<IfSt>`) là `{KW_IF}`, không phải `KW_ELSE`." },
      { id: "c", text: "Vì có 7 sản xuất nên bắt buộc phải tính `FOLLOW` cho mọi ký hiệu không kết thúc", why: "Sai: số lượng sản xuất không quyết định việc dùng `FOLLOW`; chỉ dùng `FOLLOW` khi có nhánh rỗng VP55." },
      { id: "d", text: "Vì `TK_IDENT` nằm trong `FOLLOW(<Statement>)`", why: "Sai: `TK_IDENT` là `FIRST(VP49)`, không thuộc `FOLLOW(<Statement>)`." }
    ],
    answer: ["a"],
    explanation: "VP49–54 có `FIRST` lần lượt là `{TK_IDENT}`, `{KW_CALL}`, `{KW_BEGIN}`, `{KW_IF}`, `{KW_WHILE}`, `{KW_FOR}` (đều rời nhau) và đều không giao với `FOLLOW(<Statement>) = {SB_SEMICOLON, KW_END, KW_ELSE}` của nhánh `ε` (VP55) ⇒ thỏa `LL(1)`.",
    ref: "Bài 8 tr.13"
  }, {
    id: "ch8-q13", type: "single", level: 2, tags: ["kpl-ll1", "dinh-ly-ll1"],
    stem: "Xét hai nhóm sản xuất KPL ở trang 14:\n```\n56) <AssignSt> ::= <Variable> SB_ASSIGN <Expression>\n57) <AssignSt> ::= <FunctionIdent> SB_ASSIGN <Expression>\n86) <Factor>   ::= <UnsignedConstant>\n87) <Factor>   ::= <Variable>\n88) <Factor>   ::= <FunctionApplication>\n89) <Factor>   ::= SB_LPAR <Expression> SB_RPAR\n```\nBiết `<UnsignedConstant>` là số, hằng ký tự hoặc tên hằng; `<Variable>`, `<FunctionIdent>` và `<FunctionApplication>` đều mở đầu bằng tên. Mọi loại tên (biến, hàm, hằng) đều là từ tố `TK_IDENT`. Hai nhóm này vi phạm **điều kiện nào** của Định lý `LL(1)`?",
    options: [
      { id: "a", text: "Vi phạm **điều kiện 1**: các tập `FIRST` không rời nhau vì cùng chứa `TK_IDENT`", why: "Đúng: `FIRST(VP56) = FIRST(VP57) = {TK_IDENT}` và `TK_IDENT ∈ FIRST(VP86) ∩ FIRST(VP87) ∩ FIRST(VP88)`." },
      { id: "b", text: "Vi phạm **điều kiện 2**: trùng giữa `FIRST` và `FOLLOW` ở nhánh `ε`", why: "Sai: cả `<AssignSt>` lẫn `Factor` đều không có sản xuất `ε`." },
      { id: "c", text: "Vi phạm vì chứa đệ quy trái trực tiếp", why: "Sai: không có luật dạng `A → Aα` ở hai nhóm sản xuất này." },
      { id: "d", text: "Vi phạm vì không có ký hiệu kết thúc nào trong vế phải", why: "Sai: VP56, VP57 có `SB_ASSIGN`, VP89 có `SB_LPAR`, `SB_RPAR`, và không phải là tiêu chí `LL(1)`." }
    ],
    answer: ["a"],
    explanation: "Ở trang 14, `TK_IDENT` xuất hiện trong `FIRST` của cả 2 sản xuất thuộc `<AssignSt>` và 3 sản xuất (`VP86, VP87, VP88`) thuộc `Factor` ⇒ vi phạm điều kiện 1 (`FIRST₁(αᵢ) ∩ FIRST₁(αⱼ) = ∅`).",
    ref: "Bài 8 tr.14"
  }, {
    id: "ch8-q14", type: "single", level: 2, tags: ["so-do-cu-phap", "kpl-ll1"],
    stem: "Xét các sơ đồ cú pháp KPL dưới đây (ô chữ nhật nền nhạt là ký hiệu không kết thúc, các ô còn lại là token). Nhận xét nào sau đây **đúng**?",
    images: ["ch08-constant"],
    options: [
      { id: "a", text: "Ở `constant`, đường rỗng bỏ qua `+`/`-` vẫn thỏa `LL(1)` vì phần đứng ngay sau lối rẽ là `{IDENTIFIER, NUMBER}` rời `{+, -}`; ở `type`, phải khai triển `basictype` thành `{INTEGER, CHAR}` mới kiểm được có rời với `{IDENTIFIER}` và `{ARRAY}` không", why: "Đúng theo hai điều kiện trang 15." },
      { id: "b", text: "`constant` không phải `LL(1)` vì có đường rỗng ở lối rẽ `+ / -`", why: "Sai: đường rỗng vẫn thỏa `LL(1)` vì tập ký hiệu theo sau `{IDENTIFIER, NUMBER}` rời với `{+, -}`." },
      { id: "c", text: "Khi kiểm tra `type`, chỉ cần thấy `IDENTIFIER`, `basictype`, `ARRAY` khác tên nhau là đủ kết luận `LL(1)`", why: "Sai: `basictype` là ký hiệu **không kết thúc** (hình chữ nhật); phải khai triển `FIRST(basictype) = {INTEGER, CHAR}` để bảo đảm không trùng `IDENTIFIER` hay `ARRAY`." },
      { id: "d", text: "`type` vi phạm `LL(1)` vì ở cuối có gọi đệ quy lại `type`", why: "Sai: `OF type` nằm ở cuối nhánh (đệ quy phải), không gây xung đột ở lối rẽ đầu." }
    ],
    answer: ["a"],
    explanation: "Cả ba sơ đồ `constant`, `type`, `basictype` ở trang 16 đều thỏa `LL(1)`: lối rẽ đều phân biệt ở token đầu và đường rỗng `+ / - / ε` trong `constant` có tập theo sau rời `{+, -}`.\n\nCác sơ đồ viết lại bằng EBNF (`[x]`: có hoặc không; `{x}`: lặp 0 hay nhiều lần; `( x | y )` là nhóm chọn một; `(.` và `.)` là token):\n```\nconstant  = [ + | - ] ( IDENTIFIER | NUMBER ) | CHARCONST\ntype      = IDENTIFIER | basictype | ARRAY (. unsignedinteger .) OF type\nbasictype = INTEGER | CHAR\n```",
    ref: "Bài 8 tr.15–16"
  }, {
    id: "ch8-q15", type: "table", level: 2, mode: "text", tags: ["so-do-cu-phap", "kpl-ll1", "ll2"],
    stem: "Cho các sơ đồ cú pháp KPL dưới đây (ô chữ nhật nền nhạt là ký hiệu không kết thúc, các ô bo tròn là token). Biết `variable` mở đầu bằng `IDENTIFIER`.\n\nPhân loại các sơ đồ bằng mã ngắn:\n`LL1` = thỏa `LL(1)` (ở lối rẽ chính được slide xét); `LL2` = không `LL(1)` nhưng thỏa `LL(2)`; `KLL1` = không `LL(1)` (cần biến đổi thêm mới kiểm được).",
    images: ["ch08-constant", "ch08-statement-goc", "ch08-assignst", "ch08-factor"],
    corner: "Sơ đồ trong slide", cols: ["Phân loại"],
    rows: [
      "constant (tr.16)",
      "type và basictype (tr.16)",
      "statement bản gốc tách variable / IDENTIFIER (tr.17)",
      "assignst sau khi biểu diễn tường minh (tr.19)",
      "factor sau khi chuyển 6 nhánh tường minh (tr.21)"
    ],
    answer: { "0|0": "LL1", "1|0": "LL1", "2|0": "KLL1", "3|0": "LL2", "4|0": "LL2" },
    explanation: "- `constant`, `type`, `basictype` (tr.16): thỏa `LL(1)`.\n- `statement` gốc (tr.17): `variable` cũng bắt đầu bằng `IDENTIFIER` nên đụng nhánh `IDENTIFIER` thứ 2 (`KLL1`).\n- `assignst` (tr.19): phân biệt bằng 2 token đầu `IDENTIFIER (.` vs `IDENTIFIER :=` (`LL2`).\n- `factor` 6 nhánh (tr.21): phân biệt bằng 2 token đầu (`LL2`).\n\n**Viết lại các sơ đồ bằng EBNF để đối chiếu** (`[x]`: có hoặc không; `{x}`: lặp 0 hay nhiều lần; `( x | y )`: nhóm chọn một; `(.`, `.)`, `'('`, `')'` là token):\n```\nconstant  = [ + | - ] ( IDENTIFIER | NUMBER ) | CHARCONST\ntype      = IDENTIFIER | basictype | ARRAY (. unsignedinteger .) OF type\nbasictype = INTEGER | CHAR\nstatement (bản gốc, tr.17)\n          = ( variable | IDENTIFIER ) := expression\n          | CALL … | BEGIN … | IF … | WHILE … | FOR … | (rỗng)\nassignst (tr.19)\n          = IDENTIFIER (. expression .) { (. expression .) } := expression\n          | IDENTIFIER := expression\nfactor (tr.21)\n          = CHARCONST | IDENTIFIER (. expression .) { (. expression .) }\n          | NUMBER | IDENTIFIER\n          | IDENTIFIER '(' expression { , expression } ')' | '(' expression ')'\n```",
    ref: "Bài 8 tr.16–21"
  },

  /* ======================= MỨC 3 – VẬN DỤNG (10) ======================= */
  {
    id: "ch8-q16", type: "table", level: 3, mode: "set", tags: ["first-k", "epsilon"],
    stem: "Cho văn phạm:\n```\nS → A B\nA → a A | ε\nB → b c | d\n```\nĐiền tập `FIRST₂` cho `A`, `B`, `S` (viết dạng `{aa, ab, d}`; viết liền hai ký hiệu không dấu cách như `bc`; dùng `ε` hoặc `eps` cho xâu rỗng).",
    corner: "Ký hiệu", cols: ["FIRST₂"],
    rows: ["A", "B", "S"],
    answer: {
      "0|0": "{ε, a, aa}",
      "1|0": "{bc, d}",
      "2|0": "{aa, ab, ad, bc, d}"
    },
    explanation: "- `A ⇒* ε`, `A ⇒ a`, `A ⇒ a a A`: nên `FIRST₂(A) = {ε, a, aa}` (nhớ giữ `a` có độ dài 1 `< 2` và `ε`).\n- `B → b c | d`: nên `FIRST₂(B) = {bc, d}` (`d` dài 1 `< 2`).\n- `S → A B` ghép `FIRST₂(A)` với `FIRST₂(B)` cắt tối đa 2 ký hiệu:\n  - `ε` ghép `{bc, d}` → `bc`, `d`\n  - `a` ghép `{bc, d}` → `ab`, `ad`\n  - `aa` đã đủ dài 2 → `aa`\n  ⇒ `FIRST₂(S) = {aa, ab, ad, bc, d}`.",
    ref: "Bài 8 tr.4–5"
  }, {
    id: "ch8-q17", type: "table", level: 3, mode: "set", tags: ["follow-k", "epsilon"],
    stem: "Cho văn phạm (ký hiệu khởi đầu `S`):\n```\nS → A B e | A c d\nA → a | ε\nB → b C g | ε\nC → f | ε\n```\nĐiền tập `FOLLOW₂` cho `A`, `B`, `C` (viết dạng `{xy, z}`; phần tử dài 2 viết liền hai ký hiệu, không dấu cách, như `xy`). Quy ước: không dùng `$`; nếu phần đứng sau chỉ còn 1 ký hiệu tới cuối xâu thì ghi xâu 1 ký hiệu đó.",
    placeholder: { "0|0": "{xy, z}", "1|0": "{xy, z}", "2|0": "{xy, z}" },
    corner: "Ký hiệu", cols: ["FOLLOW₂"],
    rows: ["A", "B", "C"],
    answer: {
      "0|0": "{bf, bg, cd, e}",
      "1|0": "{e}",
      "2|0": "{ge}"
    },
    explanation: "- Sau `C` trong `B → b C g` là `g`, nhưng `|g| = 1 < 2` nên phải ghép tiếp với `FOLLOW₂(B)`! Trong `S → A B e`, sau `B` là `e` ⇒ `FOLLOW₂(B) = {e}` ⇒ `FOLLOW₂(C) = {ge}`.\n- Sau `A` ở `S → A c d` là `cd` (`FIRST₂(cd) = {cd}`); ở `S → A B e` là `B e`, với `FIRST₂(B e) = {bf, bg, e}` (vì `B ⇒ b f g`, `B ⇒ b g`, hoặc `B ⇒ ε`).\n- Vậy `FOLLOW₂(A) = {bf, bg, cd, e}`.",
    ref: "Bài 8 tr.6–7"
  }, {
    id: "ch8-q18", type: "multi", level: 3, partial: true, tags: ["dinh-ly-ll1", "xung-dot-ll1"],
    stem: "Áp dụng Định lý `LL(1)` (trang 11), những văn phạm nào sau đây **không** phải `LL(1)`?",
    lookup: ["ch08-dinh-ly"],
    options: [
      { id: "a", text: "`S → a b S | a c`", why: "Không `LL(1)`: vi phạm đk 1 vì `FIRST₁(abS) ∩ FIRST₁(ac) = {a}` (tiền tố chung)." },
      { id: "b", text: "`S → S + a | a`", why: "Không `LL(1)`: đệ quy trái trực tiếp làm `a ∈ FIRST₁(S+a) ∩ FIRST₁(a)` (vi phạm đk 1)." },
      { id: "c", text: "`S → A b | c`, `A → a A | ε`", why: "Là `LL(1)`: ở `S`, `FIRST₁(Ab) = {a, b}` rời `{c}`; ở `A`, `FOLLOW₁(A) = {b}` rời `FIRST₁(aA) = {a}`." },
      { id: "d", text: "`S → A a`, `A → a | ε`", why: "Không `LL(1)`: `FOLLOW₁(A) = {a}` giao `FIRST₁(a) = {a}` tại `a` (vi phạm đk 2 ở `A`)." },
      { id: "e", text: "`S → A | B`, `A → a | ε`, `B → b | ε`", why: "Không `LL(1)`: ở `S`, cả `A` và `B` đều `⇒* ε` nên `ε ∈ FIRST₁(A) ∩ FIRST₁(B)` (vi phạm đk 1)." }
    ],
    answer: ["a", "b", "d", "e"],
    explanation: "Chỉ văn phạm `S → A b | c`, `A → a A | ε` thỏa cả hai điều kiện Định lý `LL(1)`. Bốn văn phạm còn lại rơi vào đủ 4 mẫu vi phạm kinh điển: tiền tố chung (`S → a b S | a c`), đệ quy trái (`S → S + a | a`), đụng `FOLLOW` tại nhánh rỗng (`S → A a`, `A → a | ε`), và hai nhánh cùng suy dẫn ra `ε` (`S → A | B`).",
    ref: "Bài 8 tr.11"
  }, {
    id: "ch8-q19", type: "single", level: 3, tags: ["dinh-ly-ll1", "epsilon", "xung-dot-ll1"],
    stem: "Xét văn phạm sau (không có luật viết trực tiếp `A → ε`):\n```\nS → A b\nA → B C | b\nB → a | ε\nC → c | ε\n```\nÁp dụng Định lý `LL(1)` cho ký hiệu `A`, kết luận nào **đúng**?",
    lookup: ["ch08-dinh-ly"],
    options: [
      { id: "a", text: "`A` thỏa điều kiện 1, nhưng **vi phạm điều kiện 2** vì `B C ⇒* ε` và `FIRST₁(b) ∩ FOLLOW₁(A) = {b} ≠ ∅`", why: "Đúng: `FIRST₁(BC) = {a, c, ε}` rời `FIRST₁(b) = {b}` (nên đk 1 thỏa), nhưng vì `BC ⇒* ε` nên phải kiểm đk 2 với `FOLLOW₁(A) = {b}`." },
      { id: "b", text: "`A` là `LL(1)` vì không có luật nào viết `A → ε` và `FIRST₁(BC) \\ {ε} = {a, c}` rời `{b}`", why: "Sai: điều kiện 2 xét `αᵢ ⇒* ε` (suy dẫn ra `ε` sau 0 hoặc nhiều bước), không đòi hỏi phải viết trực tiếp `A → ε`." },
      { id: "c", text: "`A` vi phạm điều kiện 1 vì `b ∈ FIRST₁(BC)`", why: "Sai: `FIRST₁(BC) = {a, c, ε}`, không chứa `b`." },
      { id: "d", text: "`B` và `C` cũng vi phạm điều kiện 2 của `A`", why: "Sai: `FOLLOW₁(B) = {c, b}` rời `{a}` (`B` thỏa `LL(1)`); `FOLLOW₁(C) = {b}` rời `{c}` (`C` thỏa `LL(1)`)." }
    ],
    answer: ["a"],
    explanation: "`B ⇒ ε` và `C ⇒ ε` nên `B C ⇒* ε` (nhánh rỗng gián tiếp). Vì `FOLLOW₁(A) = {b}` trùng với `FIRST₁(b) = {b}`, `A` vi phạm điều kiện 2 (cả `A → B C` và `A → b` đều vào ô `M[A, b]`).",
    ref: "Bài 8 tr.11"
  }, {
    id: "ch8-q20", type: "table", level: 3, mode: "text", tags: ["dinh-ly-ll1", "xung-dot-ll1"],
    stem: "Cho văn phạm (ký hiệu đầu `S`):\n```\nS → A B | c D\nA → a A | ε\nB → b B | a | ε\nD → d B | d\n```\nKiểm tra từng tập sản xuất theo Định lý `LL(1)` và điền mã ngắn: `LL1` = thỏa `LL(1)`; `VP1` = chỉ vi phạm điều kiện 1; `VP2` = thỏa đk 1, vi phạm điều kiện 2.",
    lookup: ["ch08-dinh-ly"],
    corner: "Vế trái", cols: ["Kết quả"],
    rows: ["S", "A", "B", "D"],
    answer: { "0|0": "LL1", "1|0": "VP2", "2|0": "LL1", "3|0": "VP1" },
    explanation: "- `S`: `FIRST₁(AB) = {a, b, ε}` (do `A` và `B` đều rỗng được) rời `FIRST₁(cD) = {c}`; `FOLLOW₁(S) = {$}` rời `{c}` ⇒ **`LL1`**.\n- `A`: `FOLLOW₁(A) = FIRST₁(B)\\{ε} ∪ FOLLOW₁(S) = {a, b, $}` (chứa `a`!), trùng với `FIRST₁(aA) = {a}` ⇒ **`VP2`**.\n- `B`: `{b}`, `{a}`, `{ε}` rời nhau; `FOLLOW₁(B) = {$}` rời `{a, b}` ⇒ **`LL1`**.\n- `D`: `FIRST₁(dB) ∩ FIRST₁(d) = {d}` ⇒ **`VP1`**.",
    ref: "Bài 8 tr.11"
  }, {
    id: "ch8-q21", type: "single", level: 3, tags: ["ll1-don-gian", "dinh-ly-ll1"],
    stem: "Văn phạm nào dưới đây **là `LL(1)` nhưng không phải `LL(1)` đơn giản**?",
    options: [
      { id: "a", text: "`S → a A | b`, `A → c A | ε`", why: "Đúng: ở `S` các `FIRST` là `{a}` và `{b}`; ở `A` có `FIRST(cA) = {c}` rời `FOLLOW(A) = {$}` nên là `LL(1)`; nhưng có sản xuất `ε` nên không là `LL(1)` đơn giản." },
      { id: "b", text: "`S → a S b | c`", why: "Là `LL(1)` **và** là `LL(1)` đơn giản (mọi vế phải bắt đầu bằng kết thúc khác nhau `a ≠ c`)." },
      { id: "c", text: "`S → a A | a B`, `A → b`, `B → c`", why: "Không phải `LL(1)` (vi phạm đk 1 tại `a`)." },
      { id: "d", text: "`S → S a | b`", why: "Đệ quy trái nên không phải `LL(1)`." }
    ],
    answer: ["a"],
    explanation: "`LL(1)` đơn giản là tập con thực sự của `LL(1)`: không được chứa sản xuất `ε` và không được mở đầu vế phải bằng ký hiệu không kết thúc.",
    ref: "Bài 8 tr.10–11"
  }, {
    id: "ch8-q22", type: "single", level: 3, tags: ["kpl-ll1", "dinh-ly-ll1"],
    stem: "Mở rộng kiểm tra `LL(1)` trên cụm khai báo tham số KPL (chưa kiểm trên slide; biết `FOLLOW(<Params>) = {SB_COLON, SB_SEMICOLON}`):\n```\n<Params>  → SB_LPAR <Param> <Params2> SB_RPAR | ε\n<Params2> → SB_SEMICOLON <Param> <Params2> | ε\n<Param>   → TK_IDENT SB_COLON <BasicType> | KW_VAR TK_IDENT SB_COLON <BasicType>\n```\nKết luận nào **đúng**?",
    options: [
      { id: "a", text: "Cả ba ký hiệu `<Params>`, `<Params2>`, `<Param>` đều **thỏa `LL(1)`**", why: "Đúng: `<Params>` có `FIRST = {SB_LPAR}` rời `FOLLOW = {:, ;}`; `<Params2>` có `FIRST = {;}` rời `FOLLOW(<Params2>) = {)}`; `<Param>` có `{TK_IDENT}` rời `{KW_VAR}`." },
      { id: "b", text: "`<Params2>` vi phạm điều kiện 2 vì `;` có thể đứng ngay sau `<Params>`", why: "Sai: `<Params2>` đứng ngay trước `SB_RPAR` trong `<Params>`, nên `FOLLOW(<Params2>) = {SB_RPAR}`, không chứa `;`." },
      { id: "c", text: "Vi phạm `LL(1)` vì cả `<Params>` và `<Params2>` đều có sản xuất `ε`", why: "Sai: nhiều ký hiệu không kết thúc khác nhau đều có thể có luật `ε`, miễn là trong cùng một vế trái chỉ có tối đa một nhánh `⇒* ε` và rời `FOLLOW`." },
      { id: "d", text: "`<Param>` vi phạm điều kiện 1 vì cả hai nhánh đều có `TK_IDENT`", why: "Sai: nhánh 2 bắt đầu bằng `KW_VAR`, `TK_IDENT` đứng ở vị trí thứ hai." }
    ],
    answer: ["a"],
    explanation: "Từng cặp `FIRST` và `FOLLOW` của nhánh `ε` đều rời nhau hoàn toàn (`{SB_LPAR} ∩ {:, ;} = ∅`, `{;} ∩ {)} = ∅`, `{TK_IDENT} ∩ {KW_VAR} = ∅`) ⇒ cả 3 đều thỏa `LL(1)`, khớp đúng `compileParams`, `compileParams2`, `compileParam` trong `2_Parser`.",
    ref: "Bài 8 tr.11–13"
  }, {
    id: "ch8-q23", type: "single", level: 3, tags: ["so-do-cu-phap", "dinh-ly-ll1"],
    stem: "Xét sơ đồ cú pháp mới cho một khai báo biến có khởi tạo tùy chọn (`Item → id OptInit = num`), trong đó sơ đồ `OptInit` có 3 nhánh:\n```\nOptInit ──┬──► = ──► Expr ──┬──►\n          ├──► : ──► Type ──┤\n          └──► (đường rỗng) ┘\n```\nÁp dụng hai điều kiện trang 15 cho `OptInit`, kết luận nào **đúng**?",
    options: [
      { id: "a", text: "Điều kiện 1 thỏa (`=` và `:` khác nhau), nhưng **vi phạm điều kiện 2** vì `OptInit` có đường rỗng và `= ∈ FOLLOW(OptInit)`", why: "Đúng: khi đọc `=` sau `id`, bộ phân tích không biết đó là `=` của `OptInit` hay `=` bắt buộc đứng sau `OptInit` trong `Item`." },
      { id: "b", text: "`OptInit` thỏa `LL(1)` vì nhánh `=` và nhánh `:` bắt đầu bằng hai ký hiệu kết thúc khác nhau", why: "Sai: quên kiểm tra điều kiện 2 cho đường rỗng." },
      { id: "c", text: "Vi phạm điều kiện 1 ngay tại lối rẽ của `OptInit`", why: "Sai: nhánh 1 mở đầu bằng `=`, nhánh 2 mở đầu bằng `:` — rời nhau." },
      { id: "d", text: "`OptInit` không phải `LL(1)` chỉ vì trong sơ đồ có đường rỗng", why: "Sai: đường rỗng không tự động làm hỏng `LL(1)`; nó chỉ hỏng khi có ký hiệu trong `FOLLOW` trùng với đầu nhánh." }
    ],
    answer: ["a"],
    explanation: "Ở lối rẽ, `=` và `:` khác nhau (đk 1 thỏa). Tuy nhiên vì `OptInit` nằm ngay trước `=` trong `Item → id OptInit = num`, nên `= ∈ FOLLOW(OptInit)` và trùng với nhánh `= Expr` (vi phạm đk 2).",
    ref: "Bài 8 tr.15"
  }, {
    id: "ch8-q24", type: "single", level: 3, tags: ["dinh-nghia-llk", "ll2"],
    stem: "Xác định bậc `LL(k)` nhỏ nhất của văn phạm sau:\n```\nS → a b A | a c B | d\nA → a A | ε\nB → b B | ε\n```",
    options: [
      { id: "a", text: "`LL(2)`", why: "Đúng: ở `S`, `FIRST₁(abA) = FIRST₁(acB) = {a}` nên không phải `LL(1)`; xét `k = 2` thì `FIRST₂(abA) = {ab}`, `FIRST₂(acB) = {ac}`, `FIRST₂(d) = {d}` rời nhau hoàn toàn; `A` và `B` đã là `LL(1)` (`FOLLOW₁(A) = FOLLOW₁(B) = {$}`)." },
      { id: "b", text: "`LL(1)`", why: "Sai: `S → a b A` và `S → a c B` cùng bắt đầu bằng `a`." },
      { id: "c", text: "`LL(3)`", why: "Sai: `FIRST₂` của các nhánh `S` đã phân biệt (`ab` vs `ac` vs `d`), không cần tới `k = 3` (tránh nhầm độ dài vế phải `3` với bậc `k`)." },
      { id: "d", text: "Không phải `LL(k)` với mọi `k`", why: "Sai: chỉ cần xem trước 2 ký hiệu là phân biệt được mọi nhánh." }
    ],
    answer: ["a"],
    explanation: "`FIRST₂(a b A) = {ab}`, `FIRST₂(a c B) = {ac}`, `FIRST₂(d) = {d}` rời nhau từng đôi; tại `A`, `FIRST₁(aA) = {a}` rời `FOLLOW₁(A) = {$}`; tại `B`, `FIRST₁(bB) = {b}` rời `FOLLOW₁(B) = {$}`. Vậy bậc nhỏ nhất là `LL(2)`.",
    ref: "Bài 8 tr.8"
  }, {
    id: "ch8-q25", type: "cloze", level: 3, tags: ["nhan-tu-trai", "kpl-ll1", "ll2"],
    stem: "Cho văn phạm `LL(2)` sau (chưa phải `LL(1)` do `Ref` chung tiền tố `id`):\n```\nStmt → Ref := num ; | ( Ref )\nRef  → id | id [ num ] | id . id\n```\nĐiền vào chỗ trống để nhân tử trái đưa `Ref` về `LL(1)` và xác nhận điều kiện 2 bằng `FOLLOW₁(Ref')`.",
    code: `Stmt → Ref := num ; | ( Ref )
Ref  → id {{b1}}
Ref' → [ num ] | . id | {{b2}}
// Để kiểm tra đk 2 cho Ref': FOLLOW₁(Ref') = {{b3}}`,
    blanks: [
      { id: "b1", choices: ["Ref'", "Ref", "ε"], answer: "Ref'" },
      { id: "b2", choices: ["ε", "id", "Ref"], answer: "ε" },
      { id: "b3", choices: ["{:=, )}", "{:=}", "{[, ., :=, )}"], answer: "{:=, )}" }
    ],
    explanation: "- Tách tiền tố chung `id` ở `Ref`: `Ref → id Ref'`, phần đuôi của ba nhánh là `[ num ]`, `. id`, và `ε` (ứng với nhánh chỉ có `id`).\n- Trong `Stmt`, `Ref` đứng trước `:=` ở nhánh 1 và trước `)` ở nhánh 2, nên `FOLLOW₁(Ref') = FOLLOW₁(Ref) = {:=, )}`.\n- Vì `{[, .}` rời `{:=, )}` ⇒ văn phạm sau biến đổi là **`LL(1)`** và giữ nguyên ngôn ngữ.",
    ref: "Bài 8 tr.14, 19–21"
  },

  /* ======================= MỨC 4 – VẬN DỤNG CAO (5) ======================= */
  {
    id: "ch8-q26", type: "scenario", level: 4, tags: ["dinh-ly-ll1", "follow", "xung-dot-ll1", "ll1-don-gian"],
    stem: "Xét văn phạm `G` với ký hiệu khởi đầu `S`:\n```\nS → A B\nA → a A | ε\nB → a b | b\n```",
    lookup: ["ch08-dinh-ly"],
    parts: [{
      type: "single",
      stem: "`FOLLOW₁(A)` bằng bao nhiêu?",
      options: [
        { id: "a", text: "`{a, b}`", why: "Đúng: `A` đứng trước `B` trong `S → A B`; `B` không suy dẫn ra `ε` nên `FOLLOW₁(A) = FIRST₁(B) = {a, b}`." },
        { id: "b", text: "`{$}`", why: "Sai: `A` không đứng ở cuối `S`." },
        { id: "c", text: "`{a}`", why: "Sai: thiếu `b ∈ FIRST₁(B)`." },
        { id: "d", text: "`{b, $}`", why: "Sai: `a ∈ FIRST₁(B)` và `$` không thuộc `FOLLOW₁(A)`." }
      ],
      answer: ["a"],
      explanation: "`FOLLOW₁(A) = FIRST₁(B) = {a, b}`. Luật `A → a A` chỉ đưa `FOLLOW₁(A)` vào chính `FOLLOW₁(A)` nên không thêm ký hiệu mới."
    }, {
      type: "single",
      stem: "Theo Định lý `LL(1)` trang 11, văn phạm `G` có phải `LL(1)` không và vì sao?",
      options: [
        { id: "a", text: "Không: với `A → a A | ε`, điều kiện 2 bị vi phạm vì `FIRST₁(a A) ∩ FOLLOW₁(A) = {a} ≠ ∅`", why: "Đúng." },
        { id: "b", text: "Có: vì `FIRST₁(a A) = {a}` rời `FIRST₁(ε) = {ε}`", why: "Sai: mới thỏa điều kiện 1, bỏ sót điều kiện 2 cho nhánh `ε`." },
        { id: "c", text: "Không: vì `G` có đệ quy trái", why: "Sai: `A → a A` là đệ quy phải, không phải đệ quy trái." },
        { id: "d", text: "Không: vì `B → a b | b` có tiền tố chung", why: "Sai: `B → a b | b` bắt đầu bằng `a` và `b` khác nhau." }
      ],
      answer: ["a"],
      explanation: "Do `A → ε`, điều kiện 2 đòi `FIRST₁(a A) ∩ FOLLOW₁(A) = ∅`; nhưng phần tử `a` nằm trong cả hai tập."
    }, {
      type: "multi",
      stem: "Liên hệ với bảng phân tích `M` (Bài 7): ô `M[A, a]` chứa những sản xuất nào?",
      options: [
        { id: "a", text: "`A → a A`", why: "Đúng: vì `a ∈ FIRST₁(a A)`." },
        { id: "b", text: "`A → ε`", why: "Đúng: vì `a ∈ FOLLOW₁(A)` nên nhánh `ε` cũng được điền vào cột `a`." },
        { id: "c", text: "`B → a b`", why: "Sai: sản xuất của `B` nằm ở hàng `B`, không phải hàng `A`." }
      ],
      answer: ["a", "b"],
      explanation: "Vi phạm điều kiện 2 tại `a` tương ứng đúng với việc ô `M[A, a]` chứa 2 sản xuất ⇒ xung đột."
    }, {
      type: "single",
      stem: "Văn phạm `G` không là `LL(1)`, vậy **ngôn ngữ `L(G)`** có phải là ngôn ngữ `LL(1)` không?",
      options: [
        { id: "a", text: "**Có**, vì `L(G) = a*b` và có thể viết lại bằng văn phạm `LL(1)` đơn giản `S → a S | b`", why: "Đúng: phân biệt `G` (văn phạm không `LL(1)`) với `L(G)` (ngôn ngữ `LL(1)` theo định nghĩa tr.3)." },
        { id: "b", text: "Không, vì mọi văn phạm sinh ra `L(G)` đều không phải `LL(1)`", why: "Sai: tính `LL(1)` phụ thuộc cách viết văn phạm, không chỉ ngôn ngữ." },
        { id: "c", text: "Có, và chỉ cần thêm `S' → S $` vào `G` thì `G` tự trở thành `LL(1)`", why: "Sai: xung đột ở `A` vẫn giữ nguyên." },
        { id: "d", text: "Không, vì `L(G)` có độ dài xâu tùy ý nên cần `k` vô hạn", why: "Sai: `S → a S | b` chỉ cần `k = 1`." }
      ],
      answer: ["a"],
      explanation: "`A` sinh `a*`, `B` sinh `{ab, b}` nên `L(G) = a* · {ab, b} = a*b`, sinh được bởi văn phạm `LL(1)` đơn giản `S → a S | b`.",
      ref: "Bài 8 tr.3"
    }],
    explanation: "Tình huống nối liền Bài 7 và Bài 8: tính `FOLLOW₁` → kiểm tra Định lý `LL(1)` → thấy ô xung đột `M[A, a]` → phân biệt **văn phạm** không `LL(1)` với **ngôn ngữ** vẫn là `LL(1)`.",
    ref: "Bài 8 tr.3, 11"
  }, {
    id: "ch8-q27", type: "scenario", level: 4, tags: ["dinh-nghia-llk", "nhap-nhang", "de-quy"],
    stem: "Trang 8 khẳng định: \"Mọi văn phạm `LL(k)` không nhập nhằng và không đệ quy trái\". Để kiểm tra chiều đảo, xét văn phạm `G`:\n```\nS → A b | B c\nA → a A | a\nB → a B | a\n```",
    lookup: ["ch08-llk"],
    parts: [{
      type: "single",
      stem: "`G` có nhập nhằng hay có đệ quy trái không?",
      options: [
        { id: "a", text: "`G` **không nhập nhằng** và **không đệ quy trái** (`L(G) = a⁺b ∪ a⁺c`, mọi xâu kết thúc bằng `b` chỉ có duy nhất 1 cây qua `A`, kết thúc bằng `c` qua `B`)", why: "Đúng: mọi luật đều dạng đệ quy phải hoặc kết thúc, không có hai cây cho cùng một xâu." },
        { id: "b", text: "`G` có đệ quy trái gián tiếp", why: "Sai: `A` và `B` chỉ gọi lại chính mình ở bên phải (`a A`, `a B`)." },
        { id: "c", text: "`G` nhập nhằng vì `A` và `B` cùng sinh dãy `a⁺`", why: "Sai: `A` luôn đi kèm `b` ở cuối (`A b`), `B` luôn đi kèm `c` (`B c`), nên tập xâu sinh từ hai nhánh rời nhau hoàn toàn." },
        { id: "d", text: "`G` vừa nhập nhằng vừa đệ quy trái", why: "Sai hoàn toàn." }
      ],
      answer: ["a"],
      explanation: "Mọi xâu dạng `aⁿb` (`n ≥ 1`) chỉ có đúng 1 cây suy dẫn qua `S → A b`, và `aⁿc` qua `S → B c`."
    }, {
      type: "single",
      stem: "Với số nguyên dương `k` bất kỳ, hai tập `FIRST_k(A b)` và `FIRST_k(B c)` chứa chung tiền tố nào?",
      options: [
        { id: "a", text: "Cùng chứa xâu `aᵏ` (gồm `k` chữ `a` liên tiếp), vì `A ⇒ᵏ aᵏ A ⇒ aᵏ⁺¹` và `B ⇒ᵏ aᵏ B ⇒ aᵏ⁺¹`", why: "Đúng: muốn biết nhánh `A b` hay `B c`, phải đọc hết cả dãy `a` dài tùy ý mới gặp `b` hoặc `c`." },
        { id: "b", text: "Chỉ giao nhau với `k = 1`, còn với `k = 2` thì rời nhau", why: "Sai: với `k = 2`, cả `A b` và `B c` đều sinh được xâu bắt đầu bằng `a a` (như `aab` và `aac`)." },
        { id: "c", text: "Chỉ giao nhau khi `k` chẵn", why: "Sai: giao tại `aᵏ` với mọi `k ≥ 1`." },
        { id: "d", text: "Không chứa chung phần tử nào với mọi `k ≥ 1`", why: "Sai: `aᵏ⁺¹ b` và `aᵏ⁺¹ c` có cùng tiền tố dài `k` là `aᵏ`." }
      ],
      answer: ["a"],
      explanation: "Với bất kỳ `k ≥ 1`, chọn `x = aᵏ` thì `A b ⇒* aᵏ a b` và `B c ⇒* aᵏ a c`, nên `aᵏ ∈ FIRST_k(A b) ∩ FIRST_k(B c)`."
    }, {
      type: "single",
      stem: "Từ kết quả trên, rút ra kết luận gì về văn phạm `G` và chiều đảo của tính chất trang 8?",
      options: [
        { id: "a", text: "`G` **không là `LL(k)` với mọi `k`** ⇒ chiều đảo của phát biểu trang 8 là **SAI**", why: "Đúng: không nhập nhằng và không đệ quy trái chỉ là điều kiện cần, không đủ để kết luận là `LL(k)`." },
        { id: "b", text: "`G` là `LL(2)` nhưng không phải `LL(1)`", why: "Sai: `aa ∈ FIRST₂(Ab) ∩ FIRST₂(Bc)`." },
        { id: "c", text: "Chiều đảo vẫn đúng, `G` là `LL(k)` với `k = 3`", why: "Sai: `aaa ∈ FIRST₃(Ab) ∩ FIRST₃(Bc)`." },
        { id: "d", text: "`L(G)` không phải là ngôn ngữ phi ngữ cảnh", why: "Sai: `G` chính là văn phạm phi ngữ cảnh." }
      ],
      answer: ["a"],
      explanation: "`G` là phản ví dụ kinh điển chứng tỏ chiều đảo \"không nhập nhằng + không đệ quy trái ⇒ `LL(k)`\" là sai."
    }, {
      type: "single",
      stem: "**Sáng tạo:** Có thể viết lại `G` thành văn phạm **`LL(1)`** giữ nguyên ngôn ngữ `L(G) = a⁺b ∪ a⁺c` không?",
      options: [
        { id: "a", text: "Có: `S → a S'`, `S' → a S' | b | c`", why: "Đúng: đệ quy phải gom tiền tố `a⁺` rồi rẽ sang `b` hoặc `c` ở cuối; các `FIRST₁` ở `S'` là `{a}`, `{b}`, `{c}` đôi một rời nhau (`LL(1)` đơn giản)." },
        { id: "b", text: "Có: `S → a S'`, `S' → a S' | b | c | ε`", why: "Sai: thêm `ε` sẽ sinh thêm xâu `a⁺` không có `b` hay `c` ở cuối." },
        { id: "c", text: "Có: `S → a A b | a B c`, `A → a A | ε`, `B → a B | ε`", why: "Sai: mới đẩy chậm 1 chữ `a`, vẫn còn `a` chung giữa `A` và `B` (không `LL(k)` với mọi `k`)." },
        { id: "d", text: "Không thể viết lại thành `LL(1)` với bất kỳ văn phạm nào", why: "Sai: ngôn ngữ chính quy `a⁺(b | c)` luôn có văn phạm `LL(1)` đơn giản." }
      ],
      answer: ["a"],
      explanation: "Nhân tử trái liên tục phần đầu vô hạn `a⁺` thành `S → a S'`, `S' → a S' | b | c` (đều thỏa `LL(1)` đơn giản và sinh đúng `a⁺b ∪ a⁺c`)."
    }],
    explanation: "Phản ví dụ chiều đảo trang 8 và cách thiết kế lại văn phạm `LL(1)` tương đương.",
    ref: "Bài 8 tr.3, 8, 10"
  }, {
    id: "ch8-q28", type: "scenario", level: 4, tags: ["so-do-cu-phap", "kpl-ll1", "ll2", "nhan-tu-trai"],
    stem: "Xét sơ đồ `factor` KPL sau biến đổi ở trang 21 (6 nhánh: `CHARCONST`, `IDENT (. expr .)`, `NUMBER`, `IDENT`, `IDENT ( expr , ... )`, `( expr )`). Trả lời 4 câu nhỏ sau. **Không cần mở code:** câu 3/4 hỏi về ý tưởng cài đặt hàm `compileFactor` trong bài thực hành Parser, có thể suy ra từ lý thuyết.\n\nTrong KPL, `(.` và `.)` là hai token bao kích thước hoặc chỉ số mảng, như `[` và `]` trong C. Còn `(` và `)` là hai token khác, dùng cho lời gọi hàm và nhóm biểu thức.",
    images: ["ch08-factor"],
    parts: [{
      type: "single",
      stem: "Vì sao sơ đồ `factor` 6 nhánh ở trang 21 **không phải `LL(1)`**, nhưng **là `LL(2)`**?",
      options: [
        { id: "a", text: "Ba nhánh cùng bắt đầu bằng `IDENT` (không `LL(1)`), nhưng ở vị trí token thứ 2 chúng phân biệt bằng `(.`, `(`, hoặc token thuộc `FOLLOW₁(factor)` (`LL(2)`)", why: "Đúng: biến mảng có `(.`, gọi hàm có `(`, hằng/biến đơn đi thẳng sang `FOLLOW₁(factor)`." },
        { id: "b", text: "Vì 6 nhánh bắt đầu bằng 6 ký hiệu khác nhau nên thực ra đã là `LL(1)`", why: "Sai: có tới 3 nhánh bắt đầu bằng `IDENT`." },
        { id: "c", text: "Vì `CHARCONST` và `NUMBER` trùng nhau ở token đầu nên cần `k = 2`", why: "Sai: `CHARCONST`, `NUMBER`, `(` và `IDENT` là 4 token đầu khác nhau hoàn toàn." },
        { id: "d", text: "Vì nhánh `(. expr .)` có độ dài dài hơn 2 nên không thể là `LL(2)`", why: "Sai: `LL(2)` chỉ cần xem trước 2 token đầu (`IDENT` và `(.`), không phụ thuộc độ dài phần sau." }
      ],
      answer: ["a"],
      explanation: "Xung đột `LL(1)` chỉ xảy ra giữa 3 nhánh mở đầu bởi `IDENT`; xem thêm token thứ 2 (`(.`, `(`, hoặc `FOLLOW₁(factor)`) sẽ tách rời 3 nhánh này.",
      ref: "Bài 8 tr.21"
    }, {
      type: "single",
      stem: "Để nhánh 4 (`IDENT` đơn độc — hằng hoặc biến đơn) không xung đột ở bậc `LL(2)` với nhánh 2 (`IDENT (. ...`) và nhánh 5 (`IDENT ( ...`), `FOLLOW₁(factor)` trong KPL phải thỏa điều kiện gì?",
      options: [
        { id: "a", text: "`(.` (`SB_LSEL`) và `(` (`SB_LPAR`) **không** được thuộc `FOLLOW₁(factor)`", why: "Đúng: trong KPL, `FOLLOW₁(factor)` gồm toán tử `* / + -`, so sánh, `,`, `)`, `.)`, `;`, `THEN`, `TO`, `DO`, `END`, `ELSE` — không chứa `(.` hay `(`." },
        { id: "b", text: "`(.` và `(` bắt buộc phải thuộc `FOLLOW₁(factor)`", why: "Sai: nếu thuộc `FOLLOW₁(factor)` thì khi thấy `IDENT (.` sẽ xung đột giữa biến mảng và `factor` đứng trước `(.`." },
        { id: "c", text: "`FOLLOW₁(factor)` phải rỗng", why: "Sai: `factor` nằm trong biểu thức nên `FOLLOW₁(factor)` chứa nhiều ký hiệu toán tử và dấu kết thúc." },
        { id: "d", text: "Không cần quan tâm đến `FOLLOW₁(factor)` khi kiểm tra `LL(2)`", why: "Sai: nhánh 4 chỉ gồm đúng 1 token `IDENT` (độ dài `< 2`), nên ký hiệu thứ 2 nhìn thấy trên xâu vào đến từ `FOLLOW₁(factor)`." }
      ],
      answer: ["a"],
      explanation: "Vì nhánh `IDENT` chỉ dài 1 token (`< 2`), phần `k = 2` của nó là `IDENT` ghép với `FOLLOW₁(factor)`. Do `SB_LSEL` và `SB_LPAR` không nằm trong `FOLLOW₁(factor)`, không có xung đột `LL(2)`."
    }, {
      type: "single",
      stem: "(Nối bài thực hành `2_Parser`) Hàm `compileFactor()` trong bài thực hành dùng đệ quy xuống **`LL(1)`** thay vì `LL(2)` bằng cách nào?\n\nNghĩa các tên trong code:\n- `lookAhead`: token đang nhìn trước, chưa đọc qua (`lookAhead->tokenType` là loại của nó).\n- `eat(X)`: kiểm tra token đang nhìn trước đúng là `X` rồi đi tiếp, sai thì báo lỗi.\n- `TK_IDENT` là định danh, `SB_LSEL` là `(.`, `SB_LPAR` là `(`.\n- `compileIndexes()` phân tích phần chỉ số `(. expr .)`, `compileArguments()` phân tích phần đối số `( expr , ... )`.",
      options: [
        { id: "a", text: "Nhân tử trái `TK_IDENT`: gọi `eat(TK_IDENT)` trước, rồi mới `switch` theo `lookAhead` tiếp theo (`SB_LSEL` → `compileIndexes()`, `SB_LPAR` → `compileArguments()`, `default` → xong)", why: "Đúng: tách tiền tố `TK_IDENT` ra trước biến `LL(2)` thành `LL(1)` (`Factor → ... | id FactorTail`, `FactorTail → Indexes | Arguments | ε`)." },
        { id: "b", text: "Quay lui 2 lần nếu `compileIndexes()` thất bại", why: "Sai: Parser KPL là tiền định, không quay lui." },
        { id: "c", text: "Gộp chung mọi `Factor` thành một hàm đọc tới `;`", why: "Sai." },
        { id: "d", text: "Bỏ qua trường hợp gọi hàm trong `Factor`", why: "Sai: nhánh `case SB_LPAR: compileArguments();` xử lý lời gọi hàm." }
      ],
      answer: ["a"],
      explanation: "Slide Bài 8 dừng ở kết luận `factor` là `LL(2)`; trong code thực hành `2_Parser`, `compileFactor` thực hiện nhân tử trái `TK_IDENT` để chỉ nhìn trước 1 token (`lookAhead`) tại mỗi bước."
    }, {
      type: "single",
      stem: "Khi bỏ hai nút `unsignedconstant` (tên hằng) và `variable` để viết tường minh bằng `IDENTIFIER`, pha nào của chương trình dịch sẽ đảm nhiệm việc phân biệt định danh đó là **hằng, biến hay hàm** (trang 20)?",
      options: [
        { id: "a", text: "Bộ phân tích **ngữ nghĩa** (tra bảng ký hiệu để kiểm tra loại đối tượng)", why: "Đúng theo trang 20: cú pháp chỉ thấy đều là `TK_IDENT`, phân biệt vai trò ngữ nghĩa thuộc pha sau." },
        { id: "b", text: "Bộ phân tích **từ vựng** (Scanner phân biệt `TK_CONST_IDENT` và `TK_VAR_IDENT`)", why: "Sai: Scanner chỉ trả về chung một loại token `TK_IDENT`." },
        { id: "c", text: "Bộ sinh mã trung gian", why: "Sai: việc kiểm tra khai báo và loại đối tượng làm ở pha ngữ nghĩa trước đó." },
        { id: "d", text: "Bộ tối ưu mã", why: "Sai." }
      ],
      answer: ["a"],
      explanation: "Trang 20 nêu rõ nguyên tắc thiết kế KPL: \"Việc phân biệt định danh đóng vai trò gì (hằng, biến, hàm) do bộ phân tích ngữ nghĩa đảm nhiệm\".",
      ref: "Bài 8 tr.20"
    }],
    explanation: "Tích hợp kiến thức Bài 8 (tr.20–21) với cài đặt `compileFactor` trong `2_Parser`: tách pha ngữ nghĩa cho `TK_IDENT`, điều kiện `FOLLOW` cho `LL(2)` và nhân tử trái về `LL(1)`.",
    ref: "Bài 8 tr.14, 20–21; bài thực hành Parser"
  }, {
    id: "ch8-q29", type: "multi", level: 4, partial: true, tags: ["dinh-ly-ll1", "follow", "xung-dot-ll1"],
    stem: "**Đánh giá bài làm:** Một bạn kiểm tra điều kiện `LL(1)` cho văn phạm `S → A b | c`, `A → B a | ε`, `B → b | ε` và ghi 5 nhận xét sau. Chọn **tất cả** các nhận xét **SAI**.",
    options: [
      { id: "a", text: "`FOLLOW₁(A) = {b}`", why: "Nhận xét này **đúng**: `A` đứng ngay trước `b` trong `S → A b`, nên `FOLLOW₁(A) = {b}`." },
      { id: "b", text: "Ký hiệu `S` thỏa điều kiện `LL(1)` vì `FIRST₁(A b) = {a, b}` rời với `FIRST₁(c) = {c}`", why: "Nhận xét này **đúng**: `B ⇒ ε` và `A ⇒ ε` nên `FIRST₁(A b) = {b, a}`, rời với `{c}` và `S` không có nhánh `ε`." },
      { id: "c", text: "Ký hiệu `B` vi phạm điều kiện 2 vì `b ∈ FIRST₁(b) ∩ FOLLOW₁(A)`", why: "Nhận xét **SAI**: điều kiện 2 cho `B` phải xét `FOLLOW₁(B)` (tức `{a}` vì `A → B a`), **không** phải `FOLLOW₁(A)`. Ở `B`, `{b} ∩ {a} = ∅` nên `B` thỏa `LL(1)`." },
      { id: "d", text: "Ký hiệu `A` thỏa điều kiện 2 vì `FIRST₁(B a) = {a}` rời với `FOLLOW₁(A) = {b}`", why: "Nhận xét **SAI**: vì `B ⇒ ε` nên `FIRST₁(B a) = {a, b}`, giao với `FOLLOW₁(A) = {b}` bằng `{b} ≠ ∅` ⇒ `A` vi phạm điều kiện 2!" },
      { id: "e", text: "Theo slide trang 6, vì `B` có luật `B → ε` nên `FOLLOW₁(B) = {$}`", why: "Nhận xét **SAI**: lặp lại lỗi nhầm trang 6; ở đây `B` không đứng cuối dạng câu suy từ `S` và `$` chỉ vào `FOLLOW₁(S)`." }
    ],
    answer: ["c", "d", "e"],
    explanation: "Tập đúng: `FIRST₁(B) = {b, ε}`, `FIRST₁(Ba) = {a, b}`, `FOLLOW₁(B) = {a}`, `FOLLOW₁(A) = {b}`, `FOLLOW₁(S) = {$}`. Vậy `S` và `B` thỏa `LL(1)`, còn `A` vi phạm điều kiện 2 tại `b`. Ba nhận xét còn lại (`B` vi phạm điều kiện 2, `A` thỏa điều kiện 2, `FOLLOW₁(B) = {$}`) đều sai.",
    ref: "Bài 8 tr.6–7, 11"
  }, {
    id: "ch8-q30", type: "scenario", level: 4, tags: ["so-do-cu-phap", "kpl-ll1", "xung-dot-ll1"],
    stem: "Phân tích kỹ sơ đồ `statement` sau biến đổi ở trang 18 (nhánh 1 gom thành `assignst`, cộng `proccall`, `groupst`, `ifst`, `whilest`, `forst`, `emptyst`) và đối chiếu với `2_Parser`. **Không cần mở code:** câu 4/4 hỏi về cách xử lý `ELSE` trong hàm phân tích lệnh `IF`, có thể suy ra từ lý thuyết.",
    images: ["ch08-statement"],
    parts: [{
      type: "single",
      stem: "Tại **lối rẽ ngoài gồm 7 nhánh** của sơ đồ `statement`, vì sao trang 18 kết luận là `LL(1)`?",
      options: [
        { id: "a", text: "Sáu nhánh đầu mở đầu bằng 6 token khác nhau (`IDENTIFIER`, `CALL`, `BEGIN`, `IF`, `WHILE`, `FOR`), và đường rỗng `emptyst` có `FOLLOW₁(statement) = {;, ELSE, END}` rời với cả 6 token đó", why: "Đúng: cả điều kiện 1 và điều kiện 2 đều thỏa tại lối rẽ ngoài." },
        { id: "b", text: "Vì chỉ còn 1 nhánh `assignst` nên không còn vòng lặp nào trong sơ đồ", why: "Sai: `groupst` vẫn có vòng lặp `; statement`." },
        { id: "c", text: "Vì `emptyst` không tham gia vào đường rẽ của `statement`", why: "Sai: `emptyst` là đường rỗng thứ 7 bắt buộc phải kiểm theo `FOLLOW₁(statement)`." },
        { id: "d", text: "Vì mọi ký hiệu bên trong các nhánh con đều không có lối rẽ nào khác", why: "Sai: bên trong `groupst`, `ifst`, `forst` vẫn có lối rẽ/vòng lặp riêng." }
      ],
      answer: ["a"],
      explanation: "Khi gom hai nhánh `IDENTIFIER` thành một khối `assignst` duy nhất, 6 nhánh không rỗng của `statement` bắt đầu bằng 6 token phân biệt và rời với `FOLLOW₁(statement) = {;, ELSE, END}`.",
      ref: "Bài 8 tr.18"
    }, {
      type: "single",
      stem: "Xét **vòng lặp** `statement` lặp qua `;` trước khi gặp `END` trong nhánh `groupst` (`BEGIN statement (; statement)* END`). Vòng lặp này có thỏa điều kiện `LL(1)` không?",
      options: [
        { id: "a", text: "Có: khi kết thúc một `statement`, nhánh quay lại bắt đầu bằng `;` khác với nhánh đi tiếp là `END`", why: "Đúng: `;` ≠ `END`, nên nhìn 1 token quyết định ngay có lặp tiếp hay thoát ra `END`." },
        { id: "b", text: "Không: vì `statement` có đường rỗng nên không thể đứng trong vòng lặp", why: "Sai: trong `groupst`, `; ∈ FOLLOW₁(statement)` và `END ∈ FOLLOW₁(statement)` vẫn hợp lệ miễn `;` ở vòng lặp không xung đột với `END`." },
        { id: "c", text: "Không: vì vòng lặp trong sơ đồ làm mất tính `LL(1)`", why: "Sai: vòng lặp kiểu EBNF tương ứng đệ quy phải `LL(1)`." },
        { id: "d", text: "Không: vì `statement` có thể bắt đầu bằng `END`", why: "Sai: `END` không nằm trong `FIRST₁(statement)`." }
      ],
      answer: ["a"],
      explanation: "Lối rẽ sau `statement` trong `groupst` chỉ có hai hướng: gặp `;` thì lặp lại `statement`, gặp `END` thì thoát khối — hoàn toàn `LL(1)` (`compileStatements2`)."
    }, {
      type: "single",
      stem: "Xét **nhánh tùy chọn `ELSE statement`** nằm bên trong `ifst` (`IF condition THEN statement [ELSE statement]`). Nếu kiểm tra điều kiện `LL(1)` trên sơ đồ `ifst` một cách chặt chẽ, điều gì xảy ra?",
      options: [
        { id: "a", text: "**Vi phạm điều kiện 2** trên sơ đồ: `ifst` có đường rỗng bỏ qua `ELSE statement`, nhưng `ELSE` lại thuộc `FOLLOW₁(ifst)` (trường hợp `if` lồng nhau)", why: "Đúng: tương ứng xung đột tại ô `M[ElseSt, ELSE]` (dangling-else đã gặp ở Bài 7 q32), mà kết luận tổng quát tr.18 chưa nêu." },
        { id: "b", text: "Thỏa `LL(1)` hoàn toàn vì `ELSE` là từ khóa riêng", why: "Sai: khi viết `IF c1 THEN IF c2 THEN s1 ELSE s2`, sau `s1` gặp `ELSE` không biết đóng `if` trong (đường rỗng) hay đi nhánh `ELSE` của `if` trong." },
        { id: "c", text: "Vi phạm điều kiện 1 vì `IF` và `ELSE` trùng ký hiệu đầu", why: "Sai: `IF ≠ ELSE`, xung đột xảy ra ở đường rỗng bỏ qua `ELSE` (đk 2)." },
        { id: "d", text: "Chỉ vi phạm khi `statement` trong `ifst` là `groupst`", why: "Sai: xung đột xảy ra khi `statement` sau `THEN` tự nó lại là một `ifst`." }
      ],
      answer: ["a"],
      explanation: "Trang 18 chỉ mới xét lối rẽ ngoài 7 nhánh của `statement`; đi sâu vào đường rỗng của `ifst` thì vẫn có xung đột `ELSE ∈ FOLLOW₁(ifst)`."
    }, {
      type: "single",
      stem: "Trong `compileIfSt` của bài thực hành Parser (`2_Parser`), xung đột `ELSE` vừa nêu được xử lý như thế nào?\n\nNghĩa các tên trong code:\n- `lookAhead`: token đang nhìn trước, chưa đọc qua (`lookAhead->tokenType` là loại của nó).\n- `KW_ELSE`: từ khóa `ELSE`.\n- `compileIfSt()` phân tích lệnh `IF`, `compileElseSt()` phân tích phần `ELSE statement`.",
      options: [
        { id: "a", text: "Chọn nhánh `ELSE` ngay nếu `lookAhead == KW_ELSE` (`if (lookAhead->tokenType == KW_ELSE) compileElseSt();`) — tức quy ước tham lam **else thuộc if gần nhất**", why: "Đúng: thay vì báo xung đột, bộ phân tích đệ quy xuống ưu tiên tiêu thụ `KW_ELSE` cho `ifst` đang mở (cùng ý Bài 7 tr.15)." },
        { id: "b", text: "Luôn chọn đường rỗng để gắn `else` cho `if` ngoài cùng", why: "Ngược lại: gắn cho `if` gần nhất (trong cùng)." },
        { id: "c", text: "Báo lỗi cú pháp mỗi khi gặp `ELSE`", why: "Sai." },
        { id: "d", text: "Dùng xem trước `LL(2)` để chọn", why: "Sai: dù xem trước `k` token cố định bao nhiêu cũng không giải quyết được `if` lồng nhau độ sâu tùy ý nếu không quy ước." }
      ],
      answer: ["a"],
      explanation: "Cài đặt `if (lookAhead->tokenType == KW_ELSE) compileElseSt();` giải quyết xung đột dangling-else bằng quy ước else gắn vào if gần nhất."
    }],
    explanation: "Phân tích toàn diện sơ đồ `statement` (tr.17–18): đạt `LL(1)` ở lối rẽ ngoài và vòng lặp `groupst`, đồng thời phát hiện xung đột ẩn `ELSE` trong `ifst` và cách `2_Parser` xử lý.",
    ref: "Bài 8 tr.15, 17–18; bài thực hành Parser"
  },

  /* ======================= 4 BÀI TỰ LUẬN TỪNG BƯỚC ======================= */
  {
    id: "ch8-tl1", type: "scenario", level: 3, essay: true, tags: ["first", "follow", "dinh-ly-ll1", "ll1-don-gian"],
    stem: "**Tự luận 1 (Chứng minh LL(1)).** Cho văn phạm `G` (ký hiệu đầu `S`):\n```\nS → a A B | b C\nA → c A | ε\nB → d | e\nC → c C | ε\n```\n(1) Tính `FIRST₁` và `FOLLOW₁` cho mọi ký hiệu không kết thúc. (2) Áp dụng Định lý trang 11 chứng minh `G` có phải văn phạm `LL(1)` không. (3) `G` có phải `LL(1)` đơn giản không? Vì sao?",
    lookup: ["ch08-dinh-ly"],
    parts: [{
      type: "single",
      stem: "(1) Bộ tập `FOLLOW₁` nào sau đây **đúng** cho cả 4 ký hiệu `S`, `A`, `B`, `C`?",
      options: [
        { id: "a", text: "`FOLLOW₁(S) = {$}`, `FOLLOW₁(A) = {d, e}`, `FOLLOW₁(B) = {$}`, `FOLLOW₁(C) = {$}`", why: "Đúng: `A` đứng trước `B` (`FIRST₁(B) = {d, e}`), `B` và `C` đứng ở cuối `S`." },
        { id: "b", text: "`FOLLOW₁(S) = {$}`, `FOLLOW₁(A) = {d, e, $}`, `FOLLOW₁(B) = {$}`, `FOLLOW₁(C) = {$}`", why: "Sai: `B` không suy dẫn ra `ε`, nên `$ ∈ FOLLOW₁(S)` không truyền sang `A`." },
        { id: "c", text: "`FOLLOW₁(S) = {$}`, `FOLLOW₁(A) = {d, e}`, `FOLLOW₁(B) = {d, e, $}`, `FOLLOW₁(C) = {c, $}`", why: "Sai: nhầm `FIRST` của `B` và `C` vào `FOLLOW`." },
        { id: "d", text: "`FOLLOW₁(S) = {ε}`, `FOLLOW₁(A) = {d, e}`, `FOLLOW₁(B) = {ε}`, `FOLLOW₁(C) = {ε}`", why: "Sai: `FOLLOW₁` dùng `$` cho cuối xâu, không chứa `ε`." }
      ],
      answer: ["a"],
      explanation: "`FOLLOW₁(S) = {$}` → `FOLLOW₁(B) = FOLLOW₁(C) = {$}`, còn `FOLLOW₁(A) = FIRST₁(B) = {d, e}`."
    }, {
      type: "single",
      stem: "(2) Theo Định lý trang 11, kết luận về tính `LL(1)` của `G` là gì?",
      options: [
        { id: "a", text: "`G` **là `LL(1)`**: mọi cặp vế phải có `FIRST₁` rời nhau, và với hai ký hiệu có `ε` là `A`, `C` thì `FIRST₁(cA) ∩ FOLLOW₁(A) = {c} ∩ {d, e} = ∅` và `FIRST₁(cC) ∩ FOLLOW₁(C) = {c} ∩ {$} = ∅`", why: "Đúng." },
        { id: "b", text: "`G` không `LL(1)` vì cả `A` và `C` đều chứa sản xuất `ε`", why: "Sai: `A` và `C` là hai vế trái khác nhau." },
        { id: "c", text: "`G` không `LL(1)` vì `FIRST₁(cA)` và `FIRST₁(cC)` đều chứa `c`", why: "Sai: chỉ so sánh các vế phải **của cùng một vế trái**." },
        { id: "d", text: "`G` không `LL(1)` vì `A` và `C` đều có đệ quy phải", why: "Sai: đệ quy phải hoàn toàn hợp lệ trong `LL(1)`." }
      ],
      answer: ["a"],
      explanation: "Kiểm đủ cả 4 vế trái `S`, `A`, `B`, `C` đều thỏa điều kiện 1 và điều kiện 2 của Định lý trang 11."
    }, {
      type: "single",
      stem: "(3) `G` có phải văn phạm **`LL(1)` đơn giản** (trang 10) không?",
      options: [
        { id: "a", text: "**Không**, vì `A` và `C` có sản xuất `ε`", why: "Đúng: văn phạm `LL(1)` đơn giản đòi hỏi mọi sản xuất đều có dạng `A → aᵢαᵢ` (`aᵢ ∈ Σ`), không được có `ε`." },
        { id: "b", text: "Có, vì `S` và `B` bắt đầu bằng ký hiệu kết thúc khác nhau", why: "Sai: định nghĩa trang 10 đòi **mọi** sản xuất trong `P` đều thỏa, không chỉ `S` và `B`." },
        { id: "c", text: "Có, vì mọi văn phạm `LL(1)` đều là `LL(1)` đơn giản", why: "Sai." },
        { id: "d", text: "Không, vì `B → d | e` không có đệ quy", why: "Sai: lý do không đơn giản là do có luật `ε`, không phải vì thiếu đệ quy." }
      ],
      answer: ["a"],
      explanation: "Mọi sản xuất của `S`, `B` và nhánh `cA`, `cC` đều mở đầu bằng ký hiệu kết thúc, nhưng sự xuất hiện của `A → ε` và `C → ε` khiến `G` không phải `LL(1)` đơn giản."
    }],
    solution: "**(1) Tính `FIRST₁` và `FOLLOW₁`:**\n```\nKý hiệu | FIRST₁  | FOLLOW₁\nS       | {a, b}  | {$}\nA       | {c, ε}  | {d, e}\nB       | {d, e}  | {$}\nC       | {c, ε}  | {$}\n```\n- `FOLLOW₁(S) = {$}`.\n- Từ `S → a A B`: `FOLLOW₁(A) = FIRST₁(B) = {d, e}`; `FOLLOW₁(B) = FOLLOW₁(S) = {$}`.\n- Từ `S → b C`: `FOLLOW₁(C) = FOLLOW₁(S) = {$}`.\n\n**(2) Chứng minh.** Định lý: `G` là `LL(1)` khi và chỉ khi với mọi cặp sản xuất khác nhau `A → α | β`:\n- đk 1: `FIRST₁(α) ∩ FIRST₁(β) = ∅`;\n- đk 2: nếu `β ⇒* ε` thì `FIRST₁(α) ∩ FOLLOW₁(A) = ∅`.\nKiểm từng vế trái:\n- `S → a A B | b C`: `FIRST₁(aAB) ∩ FIRST₁(bC) = {a} ∩ {b} = ∅`, không có nhánh `ε` ⇒ thỏa.\n- `A → c A | ε`: `{c} ∩ {ε} = ∅` (đk 1); `FIRST₁(cA) ∩ FOLLOW₁(A) = {c} ∩ {d, e} = ∅` (đk 2) ⇒ thỏa.\n- `B → d | e`: `{d} ∩ {e} = ∅`, không có nhánh `ε` ⇒ thỏa.\n- `C → c C | ε`: `{c} ∩ {ε} = ∅` (đk 1); `FIRST₁(cC) ∩ FOLLOW₁(C) = {c} ∩ {$} = ∅` (đk 2) ⇒ thỏa.\n⇒ Kết luận: **`G` là văn phạm `LL(1)`**.\n\n**(3) Kiểm tra `LL(1)` đơn giản:** Không, vì tồn tại sản xuất `A → ε` và `C → ε` không bắt đầu bằng ký hiệu kết thúc. Văn phạm `LL(1)` đơn giản đòi mọi vế phải bắt đầu bằng một ký hiệu kết thúc, và các vế phải của cùng một ký hiệu bắt đầu bằng các ký hiệu kết thúc khác nhau.",
    explanation: "**Dễ mất điểm:** chỉ kiểm đk 1 mà bỏ đk 2 ở `A`, `C`; tính `FOLLOW₁(A)` thành `{$}`.",
    ref: "Bài 8 tr.10–11"
  }, {
    id: "ch8-tl2", type: "scenario", level: 3, essay: true, tags: ["dinh-ly-ll1", "follow", "xung-dot-ll1"],
    stem: "**Tự luận 2 (Tìm mọi chỗ vi phạm LL(1)).** Cho văn phạm `G` (ký hiệu đầu `S`):\n```\nS → A B C\nA → a A | ε\nB → b B | ε\nC → a | b | c\n```\n(1) Tính `FIRST₁`, `FOLLOW₁`. (2) Kiểm tra từng tập sản xuất theo Định lý `LL(1)` trang 11. (3) Chỉ ra tất cả vị trí vi phạm và các ô bị xung đột nếu dựng bảng `M`.",
    lookup: ["ch08-dinh-ly"],
    parts: [{
      type: "single",
      stem: "(1) `FOLLOW₁(A)` và `FOLLOW₁(B)` lần lượt bằng bao nhiêu?",
      options: [
        { id: "a", text: "`FOLLOW₁(A) = {a, b, c}` và `FOLLOW₁(B) = {a, b, c}`", why: "Đúng: vì `B` có `ε`, `FOLLOW₁(A)` nhận `FIRST₁(B)\\{ε} = {b}` **và** lan sang `FIRST₁(C) = {a, b, c}`." },
        { id: "b", text: "`FOLLOW₁(A) = {b}` và `FOLLOW₁(B) = {a, b, c}`", why: "Sai: quên trường hợp `B ⇒ ε` khi tính `FOLLOW₁(A)`." },
        { id: "c", text: "`FOLLOW₁(A) = {a, b, c, $}` và `FOLLOW₁(B) = {a, b, c, $}`", why: "Sai: `C` không suy dẫn ra `ε` nên `$` không lan ngược sang `B` và `A`." },
        { id: "d", text: "`FOLLOW₁(A) = {b, ε}` và `FOLLOW₁(B) = {a, b, c}`", why: "Sai: `FOLLOW₁` không chứa `ε`." }
      ],
      answer: ["a"],
      explanation: "Do `B ⇒* ε` nhưng `C` không rỗng được (`FIRST₁(C) = {a, b, c}`), cả `A` và `B` đều có tập `FOLLOW₁` là `{a, b, c}`."
    }, {
      type: "multi",
      stem: "(2) Những ký hiệu không kết thúc nào **vi phạm** Định lý `LL(1)`?",
      options: [
        { id: "a", text: "`A` (vi phạm điều kiện 2 tại `a`)", why: "Đúng: `FIRST₁(a A) = {a}` giao `FOLLOW₁(A) = {a, b, c}` bằng `{a} ≠ ∅`." },
        { id: "b", text: "`B` (vi phạm điều kiện 2 tại `b`)", why: "Đúng: `FIRST₁(b B) = {b}` giao `FOLLOW₁(B) = {a, b, c}` bằng `{b} ≠ ∅`." },
        { id: "c", text: "`S`", why: "Sai: `S` chỉ có một sản xuất `S → A B C`, tự động thỏa." },
        { id: "d", text: "`C`", why: "Sai: `C → a | b | c` có `FIRST₁` rời nhau hoàn toàn và không có `ε`." }
      ],
      answer: ["a", "b"],
      explanation: "Điều kiện 1 thỏa trên mọi vế trái; điều kiện 2 bị vi phạm ở cả `A` (tại `a`) và `B` (tại `b`)."
    }, {
      type: "single",
      stem: "(3) Trên bảng phân tích `M` của `G`, có đúng những ô xung đột nào?",
      options: [
        { id: "a", text: "`M[A, a]` (`A → a A`, `A → ε`) và `M[B, b]` (`B → b B`, `B → ε`)", why: "Đúng: ứng 1–1 với hai giao khác rỗng ở bước (2)." },
        { id: "b", text: "Chỉ có `M[B, b]` xung đột", why: "Thiếu `M[A, a]` (do quên `B ⇒ ε` khi tính `FOLLOW₁(A)`)." },
        { id: "c", text: "`M[A, a]`, `M[A, b]`, `M[B, b]`", why: "Sai: `b ∉ FIRST₁(a A)`, nên `M[A, b]` chỉ chứa duy nhất `A → ε`." },
        { id: "d", text: "Không có ô nào xung đột", why: "Sai." }
      ],
      answer: ["a"],
      explanation: "`M[A, a]` có 2 sản xuất và `M[B, b]` có 2 sản xuất; mọi ô còn lại tối đa 1 sản xuất."
    }],
    solution: "**(1) FIRST₁ & FOLLOW₁:**\n```\nKý hiệu | FIRST₁     | FOLLOW₁\nS       | {a, b, c}  | {$}\nA       | {a, ε}     | {a, b, c}\nB       | {b, ε}     | {a, b, c}\nC       | {a, b, c}  | {$}\n```\n- `FOLLOW₁(C) = FOLLOW₁(S) = {$}`.\n- `FOLLOW₁(B) = FIRST₁(C) = {a, b, c}`.\n- Vì `B ⇒* ε`, `FOLLOW₁(A) = (FIRST₁(B)\\{ε}) ∪ FIRST₁(C) = {b} ∪ {a, b, c} = {a, b, c}`.\n\n**(2) Kiểm tra.** Định lý: `G` là `LL(1)` khi và chỉ khi với mọi cặp sản xuất khác nhau `A → α | β`:\n- đk 1: `FIRST₁(α) ∩ FIRST₁(β) = ∅`;\n- đk 2: nếu `β ⇒* ε` thì `FIRST₁(α) ∩ FOLLOW₁(A) = ∅`.\nKiểm từng vế trái:\n- `S` (1 sản xuất) và `C → a | b | c` (`{a}`, `{b}`, `{c}` rời nhau, không `ε`): **thỏa**.\n- `A → a A | ε`: đk 1 thỏa (`{a} ∩ {ε} = ∅`); đk 2: `FIRST₁(aA) ∩ FOLLOW₁(A) = {a} ∩ {a, b, c} = {a} ≠ ∅` ⇒ **vi phạm đk 2 tại `a`**.\n- `B → b B | ε`: đk 1 thỏa (`{b} ∩ {ε} = ∅`); đk 2: `FIRST₁(bB) ∩ FOLLOW₁(B) = {b} ∩ {a, b, c} = {b} ≠ ∅` ⇒ **vi phạm đk 2 tại `b`**.\n\n**(3) Xung đột trên bảng `M`:**\n- `M[A, a] = {A → a A, A → ε}`\n- `M[B, b] = {B → b B, B → ε}`\n⇒ `G` **không phải `LL(1)`**.",
    explanation: "**Dễ mất điểm:** dừng ở chỗ vi phạm đầu tiên trong khi đề hỏi tất cả; tính `FOLLOW₁(A)` thiếu `FIRST₁(C)`; báo thêm xung đột ở `C`.",
    ref: "Bài 8 tr.11"
  }, {
    id: "ch8-tl3", type: "scenario", level: 4, essay: true, tags: ["first-k", "follow-k", "dinh-nghia-llk", "ll2"],
    stem: "**Tự luận 3 (Tính `FIRST₂`, `FOLLOW₂` và xác định bậc `LL(k)`).** Cho văn phạm `G`:\n```\nS → a A c | a B d\nA → b | ε\nB → b e | f\n```\n(1) Tính `FIRST₂(a A c)`, `FIRST₂(a B d)`, `FOLLOW₂(A)`, `FOLLOW₂(B)`. (2) Giải thích vì sao `G` không là `LL(1)` và không là `LL(2)`. (3) Xác định bậc `LL(k)` nhỏ nhất của `G`.",
    parts: [{
      type: "single",
      stem: "(1) Giá trị đúng của `FIRST₂(a A c)` và `FIRST₂(a B d)` là?",
      options: [
        { id: "a", text: "`FIRST₂(a A c) = {ab, ac}`, `FIRST₂(a B d) = {ab, af}`", why: "Đúng: từ `a A c` với `A → b | ε` cho `abc, ac` ⇒ cắt 2 ký hiệu đầu là `{ab, ac}`; từ `a B d` với `B → b e | f` cho `abed, afd` ⇒ cắt 2 ký hiệu đầu là `{ab, af}`." },
        { id: "b", text: "`FIRST₂(a A c) = {ab}`, `FIRST₂(a B d) = {ab, af}`", why: "Sai: bỏ quên nhánh `A → ε` cho xâu `ac`." },
        { id: "c", text: "`FIRST₂(a A c) = {ab, ac}`, `FIRST₂(a B d) = {ae, af}`", why: "Sai: trong `B → b e`, đứng đầu của `B` là `b`, không phải `e`." },
        { id: "d", text: "`FIRST₂(a A c) = {abc, ac}`, `FIRST₂(a B d) = {abe, afd}`", why: "Sai: đó là `FIRST₃`, không phải `FIRST₂` (độ dài tối đa 2)." }
      ],
      answer: ["a"],
      explanation: "`FIRST₂(a A c) = {ab, ac}` và `FIRST₂(a B d) = {ab, af}`."
    }, {
      type: "single",
      stem: "(1b–2) `FOLLOW₂(A)` và `FOLLOW₂(B)` bằng bao nhiêu, và vì sao `G` **không phải `LL(2)`**?",
      options: [
        { id: "a", text: "`FOLLOW₂(A) = {c}`, `FOLLOW₂(B) = {d}`; `G` không `LL(2)` vì `FIRST₂(a A c) ∩ FIRST₂(a B d) = {ab} ≠ ∅`", why: "Đúng: đứng sau `A` chỉ có `c` (dài 1 `< 2`), sau `B` chỉ có `d`; còn tại `S`, thấy 2 ký hiệu đầu `ab` vẫn chưa biết là `a b c` (`a A c`) hay `a b e d` (`a B d`)." },
        { id: "b", text: "`FOLLOW₂(A) = {c}`, `FOLLOW₂(B) = {d}`; nhưng `G` vẫn là `LL(2)` vì `FOLLOW₂(A) ≠ FOLLOW₂(B)`", why: "Sai: sự khác nhau của `c` và `d` nằm ở ký hiệu **thứ 3**, vượt quá tầm nhìn `k = 2` từ đầu `S`." },
        { id: "c", text: "`FOLLOW₂(A) = {c, ε}`, `FOLLOW₂(B) = {d, ε}`", why: "Sai: `c` và `d` luôn xuất hiện ngay sau `A` và `B`, không có dạng câu nào rỗng sau `A`/`B`." },
        { id: "d", text: "`G` không `LL(2)` vì `A` có sản xuất `ε`", why: "Sai: tại `A`, `FIRST₂(b) = {b}` rời với `FOLLOW₂(A) = {c}`." }
      ],
      answer: ["a"],
      explanation: "Tại `S`, với xâu `abc` và `abed`, `FIRST₂` trùng nhau tại `ab` nên không phân biệt được hai nhánh của `S` khi `k = 2`."
    }, {
      type: "single",
      stem: "(3) Bậc `LL(k)` nhỏ nhất của `G` là bao nhiêu?",
      options: [
        { id: "a", text: "`LL(3)`, vì `FIRST₃(a A c) = {abc, ac}` rời hoàn toàn `FIRST₃(a B d) = {abe, afd}`", why: "Đúng: chỉ cần xem trước 3 ký hiệu là phân biệt được `abc` vs `abe` (và `A`, `B` đã là `LL(1)` nên cũng `LL(3)`)." },
        { id: "b", text: "`LL(4)`, vì xâu dài nhất `abed` có 4 ký hiệu", why: "Sai: ngay ở ký hiệu thứ 3 đã khác nhau (`c` vs `e`)." },
        { id: "c", text: "`LL(2)`", why: "Sai: trùng `ab` ở bậc 2." },
        { id: "d", text: "Không phải `LL(k)` với mọi `k`", why: "Sai: bậc `k = 3` đủ tách rời hai nhánh." }
      ],
      answer: ["a"],
      explanation: "Nhánh 1 chỉ sinh `{abc, ac}`, nhánh 2 chỉ sinh `{abe, afd}` — nhìn trước 3 ký hiệu là phân biệt tuyệt đối."
    }],
    solution: "**Tính chất dùng:** hai sản xuất của cùng một ký hiệu chọn được bằng `k` ký hiệu nhìn trước khi các tập `FIRSTₖ` của phần xâu còn lại (vế phải cùng phần đứng sau) rời nhau.\n\n**(1) Tính `FIRST₂` và `FOLLOW₂`:**\n- `a A c` sinh ra hai xâu `{abc, ac}` ⇒ `FIRST₂(a A c) = {ab, ac}`.\n- `a B d` sinh ra hai xâu `{abed, afd}` ⇒ `FIRST₂(a B d) = {ab, af}`.\n- Sau `A` trong `S → a A c` là `c` (hết dạng câu) ⇒ `FOLLOW₂(A) = {c}`.\n- Sau `B` trong `S → a B d` là `d` (hết dạng câu) ⇒ `FOLLOW₂(B) = {d}`.\n\n**(2) Không `LL(1)` và không `LL(2)`:**\n- Với `k = 1`: `FIRST₁(a A c) = FIRST₁(a B d) = {a}` ⇒ không `LL(1)`.\n- Với `k = 2`: `FIRST₂(a A c) ∩ FIRST₂(a B d) = {ab} ≠ ∅` (ứng với hai suy dẫn `S ⇒ a A c ⇒* a b c` và `S ⇒ a B d ⇒* a b e d` có cùng 2 ký hiệu đầu `ab`) ⇒ **không `LL(2)`**.\n\n**(3) Bậc `LL(k)` nhỏ nhất:**\n- Với `k = 3`: `FIRST₃(a A c) = {abc, ac}` và `FIRST₃(a B d) = {abe, afd}`, giao bằng `∅`.\n- Tại `A`: `FIRST₁(b) = {b}` rời `FOLLOW₁(A) = {c}` (đã là `LL(1)` ⇒ cũng `LL(3)`).\n- Tại `B`: `FIRST₁(b e) = {b}` rời `FIRST₁(f) = {f}` (đã là `LL(1)` ⇒ cũng `LL(3)`).\n⇒ `G` là **`LL(3)`** (bậc nhỏ nhất).",
    explanation: "**Dễ mất điểm:** kết luận `LL(2)` vì thấy `ac` khác `af` mà bỏ sót phần tử chung `ab`; quên trường hợp `A → ε`; ở (3) chỉ kiểm `S` mà không kiểm `A`, `B`.",
    ref: "Bài 8 tr.4–8"
  }, {
    id: "ch8-tl4", type: "scenario", level: 4, essay: true, tags: ["kpl-ll1", "ll2", "nhan-tu-trai", "nhap-nhang"],
    stem: "**Tự luận 4 (Chuỗi biến đổi `AssignSt` từ gốc → `LL(2)` → `LL(1)` trong `2_Parser`).** Xét văn phạm gốc của lệnh gán trong KPL (rút gọn biểu thức thành `Expr → num`, dựa theo trang 14 và 19):\n```\nAssignSt  → Variable := Expr | FuncIdent := Expr\nVariable  → id | id (. Expr .)\nFuncIdent → id\n```\n(1) Chứng minh văn phạm gốc không `LL(1)` và thậm chí **nhập nhằng** (không `LL(k)` với mọi `k`). (2) Biến đổi thành dạng tường minh `AssignSt → id (. Expr .) := Expr | id := Expr` (tr.19) và chứng minh là `LL(2)`. (3) (Mở rộng đối chiếu `2_Parser`) Nhân tử trái đưa về `LL(1)` và liên hệ với hàm `compileAssignSt`.\n\nTrong KPL, `(.` và `.)` là hai token bao kích thước hoặc chỉ số mảng, như `[` và `]` trong C.\n\n**Không cần mở code:** `compileAssignSt` là hàm phân tích lệnh gán; ý (3) suy ra được từ văn phạm sau khi nhân tử trái.",
    images: ["ch08-assignst"],
    parts: [{
      type: "single",
      stem: "(1) Vì sao văn phạm gốc `Variable := Expr | FuncIdent := Expr` thậm chí **không `LL(k)` với mọi `k`**?",
      options: [
        { id: "a", text: "Vì cả hai nhánh đều sinh được cùng một xâu `id := num` nên văn phạm **nhập nhằng** (có 2 cây suy dẫn trái khác nhau), mà mọi văn phạm `LL(k)` đều không nhập nhằng", why: "Đúng: với cặp `AssignSt ⇒ Variable := Expr ⇒ id := num` và `AssignSt ⇒ FuncIdent := Expr ⇒ id := num`, dù xem trước `k` lớn thế nào vẫn có `Z₁ = Z₂ = id := num`." },
        { id: "b", text: "Vì văn phạm gốc có đệ quy trái", why: "Sai: không có luật đệ quy trái nào ở đây." },
        { id: "c", text: "Vì `FuncIdent` có tiền tố dài hơn `Variable`", why: "Sai." },
        { id: "d", text: "Nó thực ra là `LL(2)`, không phải nhập nhằng", why: "Sai: khi chưa gộp `Variable → id` với `FuncIdent → id`, cả hai cùng sinh `id := num` nên bị nhập nhằng." }
      ],
      answer: ["a"],
      explanation: "Ở pha cú pháp thuần túy, `Variable` và `FuncIdent` chưa phân biệt được ngữ nghĩa nên cùng sinh `id := Expr` → nhập nhằng → không `LL(k)` với mọi `k`."
    }, {
      type: "single",
      stem: "(2) Khi gộp hai nhánh tường minh như trang 19 (`AssignSt → id (. Expr .) := Expr | id := Expr`), vì sao dạng mới đạt **`LL(2)`**?",
      options: [
        { id: "a", text: "`FIRST₂(id (. Expr .) := Expr) = {id (.}` rời hoàn toàn với `FIRST₂(id := Expr) = {id :=}`", why: "Đúng: giữ nguyên ngôn ngữ (vì nhánh biến đơn và tên hàm đều là `id := Expr`), bỏ nhập nhằng, và 2 token đầu phân biệt hoàn toàn." },
        { id: "b", text: "Vì nhánh `id := Expr` đã chuyển thành `LL(1)` đơn giản", why: "Sai: cả hai nhánh vẫn bắt đầu bằng `id`, nên không phải `LL(1)`." },
        { id: "c", text: "Vì chỉ cần 1 token `(.` ở đầu để phân biệt", why: "Sai: token đầu là `id`, `(.` hoặc `:=` là token thứ 2." },
        { id: "d", text: "Vì đã thêm dấu `;` vào cuối", why: "Sai." }
      ],
      answer: ["a"],
      explanation: "`FIRST₂` của hai nhánh là `{id (.}` và `{id :=}` rời nhau ⇒ `LL(2)`."
    }, {
      type: "single",
      stem: "(3) Sau khi nhân tử trái `id` (`AssignSt → id AssignTail`, `AssignTail → (. Expr .) := Expr | := Expr`), hai nhánh của `AssignTail` thỏa `LL(1)` như thế nào và ứng với dòng code nào trong `compileAssignSt`?\n\nNghĩa các tên trong code:\n- `lookAhead`: token đang nhìn trước, chưa đọc qua (`lookAhead->tokenType` là loại của nó).\n- `eat(X)`: kiểm tra token đang nhìn trước đúng là `X` rồi đi tiếp, sai thì báo lỗi.\n- `TK_IDENT` là định danh, `SB_LSEL` là `(.`, `SB_ASSIGN` là `:=`.\n- `compileAssignSt()` phân tích lệnh gán, `compileFactor()` phân tích một `factor`.\n- `compileIndexes()` phân tích phần chỉ số `(. Expr .)`, `compileExpression()` phân tích biểu thức.",
      options: [
        { id: "a", text: "`FIRST₁` của `AssignTail` là `{(.}` và `{:=}` rời nhau (`LL(1)`); ứng với `eat(TK_IDENT); if (lookAhead->tokenType == SB_LSEL) compileIndexes(); eat(SB_ASSIGN);`", why: "Đúng: `compileAssignSt` khớp `TK_IDENT` trước, nếu gặp `(.` (`SB_LSEL`) thì gọi `compileIndexes()`, sau đó mới khớp `:=`." },
        { id: "b", text: "`AssignTail` phải có thêm nhánh `ε`", why: "Sai: lệnh gán bắt buộc phải có `:= Expr`." },
        { id: "c", text: "Ứng với `compileFactor`", why: "Sai: `compileAssignSt` xử lý lệnh gán, `compileFactor` xử lý toán hạng trong biểu thức." },
        { id: "d", text: "Sau khi nhân tử trái vẫn chỉ là `LL(2)`", why: "Sai: tách `id` ra khỏi `AssignTail` đưa tập `FIRST₁` của hai nhánh về `{(.}` và `{:=}` nên đã thành `LL(1)`." }
      ],
      answer: ["a"],
      explanation: "Nhân tử trái tiền tố chung `id` chuyển `LL(2)` trên slide tr.19 thành văn phạm `LL(1)` được cài trực tiếp trong `compileAssignSt` của `2_Parser`."
    }],
    solution: "**(1) Văn phạm gốc không `LL(1)`, nhập nhằng và không `LL(k)` với mọi `k`.**\n\n**Không `LL(1)`:** hai vế phải của `AssignSt` có `FIRST₁(Variable := Expr) = FIRST₁(FuncIdent := Expr) = {id}`, giao khác rỗng.\n\n**Nhập nhằng:** xâu `id := num` có hai suy dẫn trái khác nhau:\n```\nAssignSt ⇒ Variable := Expr  ⇒ id := Expr ⇒ id := num\nAssignSt ⇒ FuncIdent := Expr ⇒ id := Expr ⇒ id := num\n```\nHai suy dẫn ứng với hai cây khác nhau, vậy văn phạm nhập nhằng.\n\n**Không `LL(k)` với mọi `k`:** hai suy dẫn trên cùng sinh một xâu, nên dù nhìn trước bao nhiêu ký hiệu thì phần nhìn thấy vẫn giống nhau, trong khi sản xuất phải chọn ở bước đầu lại khác nhau (`Variable := Expr` và `FuncIdent := Expr`). Vì vậy không có `k` nào đủ. Tổng quát, văn phạm nhập nhằng thì không là `LL(k)` với mọi `k`.\n\n**(2) Biến đổi thành `LL(2)`.** Thay `Variable` và `FuncIdent` bằng vế phải của chúng:\n```\nAssignSt → id := Expr | id (. Expr .) := Expr | id := Expr\n```\nHai vế `id := Expr` trùng nhau nên giữ một:\n```\nAssignSt → id (. Expr .) := Expr | id := Expr\nExpr     → num\n```\nPhép thế và bỏ vế trùng không đổi ngôn ngữ. Việc `id` là biến hay tên hàm để pha phân tích ngữ nghĩa quyết định.\n\n**Chứng minh `LL(2)`:** chỉ `AssignSt` có hai sản xuất nên chỉ cần xét nó.\n- `k = 1`: `FIRST₁` của cả hai vế là `{id}` ⇒ không `LL(1)`.\n- `k = 2`: `FIRST₂(id (. Expr .) := Expr) = {id (.}` và `FIRST₂(id := Expr) = {id :=}`, giao bằng `∅` ⇒ văn phạm là **`LL(2)`**.\n\n**(3) Nhân tử trái đưa về `LL(1)`.** Tách tiền tố chung `id`:\n```\nAssignSt   → id AssignTail\nAssignTail → (. Expr .) := Expr | := Expr\nExpr       → num\n```\n`FIRST₁` của hai vế của `AssignTail` là `{(.}` và `{:=}`, rời nhau và không vế nào rỗng được; `AssignSt` và `Expr` chỉ có một sản xuất. Vậy văn phạm là **`LL(1)`**.\n\n**Liên hệ với `compileAssignSt`:** hàm đọc `id` trước, sau đó chỉ nhìn một token để chọn nhánh của `AssignTail`. Phần `:= Expr` có ở cả hai nhánh nên viết chung một lần ở cuối:\n```c\nvoid compileAssignSt(void) {\n  eat(TK_IDENT);                          /* id */\n  if (lookAhead->tokenType == SB_LSEL)    /* gặp (. */\n    compileIndexes();                     /* (. Expr .) */\n  eat(SB_ASSIGN);                         /* := */\n  compileExpression();                    /* Expr */\n}\n```",
    explanation: "**Cũng chấp nhận:** ở (1) vẽ hai cây thay cho hai suy dẫn trái; ở (3) tách tiếp thành `AssignSt → id Index := Expr`, `Index → (. Expr .) | ε` (vẫn `LL(1)` vì `FOLLOW₁(Index) = {:=}` rời `{(.}`).\n\n**Sai hay gặp:** chỉ chứng minh không `LL(1)` rồi kết luận không `LL(k)`; ở (2) quên nói ngôn ngữ không đổi; coi `(.` là hai ký hiệu.\n\nĐối chiếu code: `2_Parser/parser_a1bbf2_80pts.c`, hàm `compileAssignSt`. Trong KPL thật, `compileIndexes` đọc được nhiều chỉ số liên tiếp.",
    ref: "Bài 8 tr.8, 14, 19–20; bài thực hành Parser"
  },

  /* ============ ĐỀ NÂNG CAO (design/ch08-nang-cao.md, duyệt 19/12/2026) ============
     Câu và văn phạm do Claude soạn theo dạng đề của các trường (nguồn ở refs/ch08-nang-cao/);
     chỗ vượt slide ghi "mở rộng ngoài slide". Kiểm đáp án: web/tools/check-ch08.js mục 5. */
  {
    id: "ch8-q31", type: "multi", level: 2, partial: true, tags: ["dinh-nghia-llk", "ll-k", "ll2"],
    stem: "Theo định nghĩa văn phạm `LL(k)` ở trang 8 (so `FIRST_k` của phần còn lại sau mỗi cặp suy dẫn trái), chọn **tất cả** các phát biểu đúng.",
    lookup: ["ch08-llk"],
    options: [
      { id: "a", text: "Mọi văn phạm `LL(1)` đều là `LL(2)`", why: "Đúng: nếu `FIRST₂(Z₁) = FIRST₂(Z₂)` thì ký hiệu đầu của `Z₁`, `Z₂` cũng trùng nhau, tức `FIRST₁(Z₁) = FIRST₁(Z₂)`; văn phạm `LL(1)` khi đó đã buộc `β₁ = β₂`. Nhìn thêm ký hiệu không làm mất thông tin." },
      { id: "b", text: "Có văn phạm là `LL(2)` nhưng không là `LL(3)`", why: "Sai: nhìn thêm ký hiệu không làm mất thông tin (như khi so `LL(1)` với `LL(2)`), nên `LL(k) ⊆ LL(k+1)` với mọi `k`." },
      { id: "c", text: "`S → a A`, `A → b | b c` là `LL(2)` nhưng không là `LL(1)`", why: "Đúng: sau `a`, nhìn 1 ký hiệu chỉ thấy `b` cho cả hai sản xuất của `A`; nhìn 2 ký hiệu thì thấy xâu `b` (đã hết) hoặc `bc`." },
      { id: "d", text: "Nếu ở mọi tập sản xuất, `FIRST₂` của các vế phải rời nhau từng đôi thì văn phạm là `LL(2)`", why: "Sai: phải xét cả phần đứng sau ký hiệu. Ví dụ `S → X a a`, `X → a | ε`: `FIRST₂(a) = {a}` rời `FIRST₂(ε) = {ε}`, nhưng trong dạng câu `X a a` cả hai sản xuất đều cho `aa` (`a·aa` và `aa`). Văn phạm này là `LL(3)`." }
    ],
    answer: ["a", "c"],
    explanation: "Theo dạng đề Stanford CS143 (2011, Problem Set 2, bài 2). `LL(0) ⊂ LL(1) ⊂ LL(k)` ở hình trang 2 có lý do từ chính định nghĩa trang 8: nhìn trước nhiều hơn không bao giờ làm mất khả năng chọn sản xuất. Ngược lại, khi kiểm `LL(k)` với `k ≥ 2` không chỉ so các vế phải mà phải tính cả phần đứng sau ký hiệu trong dạng câu.",
    ref: "Bài 8 tr.2, 8"
  }, {
    id: "ch8-q32", type: "table", level: 3, adv: true, ext: true, mode: "set", tags: ["follow-k", "first-k", "ll2", "strong-llk"],
    stem: "Cho văn phạm (ký hiệu đầu `S`):\n```\nS → a B b c | c C a\nB → b | ε\nC → a C | ε\n```\n**Tập dự đoán** của một sản xuất: `LA₂(A → α) = FIRST₂(α · FOLLOW₂(A))`, trong đó `·` ghép từng cặp xâu rồi giữ tối đa 2 ký hiệu đầu. Theo quy ước trang 7: không dùng `$`; nếu phần đứng sau chỉ còn 1 ký hiệu tới cuối xâu thì ghi xâu 1 ký hiệu đó.\nĐiền các tập (viết dạng `{ab, c}`, mỗi xâu viết liền; dùng `ε` hoặc `eps` cho xâu rỗng).",
    corner: "Tập", cols: ["Giá trị"],
    rows: ["FOLLOW₂(B)", "LA₂(B → b)", "LA₂(B → ε)", "FOLLOW₂(C)", "LA₂(C → a C)", "LA₂(C → ε)"],
    answer: { "0|0": "{bc}", "1|0": "{bb}", "2|0": "{bc}", "3|0": "{a}", "4|0": "{aa}", "5|0": "{a}" },
    explanation: "Theo dạng đề Toronto CSC488 (final 2015, bài 1). Phần dùng `LA₂` là **mở rộng ngoài slide** (slide chỉ dùng `FIRST₁`, `FOLLOW₁` trong Định lý trang 11).\n- `B` chỉ đứng trong `a B b c` nên `FOLLOW₂(B) = {bc}`. Ghép: `LA₂(B → b) = FIRST₂(b·bc) = {bb}`, `LA₂(B → ε) = {bc}`. Lỗi hay gặp: ghi `{b}` (quên ghép `FOLLOW₂`).\n- `C` đứng trong `c C a`, sau nó chỉ còn `a` tới cuối xâu nên `FOLLOW₂(C) = {a}` (xâu ngắn hơn 2, **không** viết `a$` hay `aε`). Ghép: `LA₂(C → a C) = {aa}` (`a·a` hoặc `a·a…`), `LA₂(C → ε) = {a}`.\n- Kết luận: cả `B` và `C` vi phạm điều kiện 2 của Định lý `LL(1)` (`b ∈ FOLLOW₁(B)`, `a ∈ FOLLOW₁(C)`), nhưng từng cặp `LA₂` rời nhau nên văn phạm là `LL(2)`.",
    ref: "Bài 8 tr.4–7, 11"
  }, {
    id: "ch8-q33", type: "table", level: 3, adv: true, ext: "part", mode: "set", tags: ["first", "follow", "ebnf", "so-do-cu-phap"],
    stem: "Văn phạm viết bằng **EBNF**: `[x]` nghĩa là có hoặc không có `x` (nhánh có đường rỗng trên sơ đồ trang 15); `{x}` nghĩa là lặp `x` 0 hay nhiều lần (vòng lặp trên sơ đồ). Ký hiệu kết thúc: `begin`, `end`, `.`, `id`, `(`, `)`, `if`, `then`, `+` (dấu chấm `.` là dấu phân cách lệnh).\n```\nS = begin L end\nL = [ T { . T } ]\nT = id [ ( E ) ] | if E then T\nE = id { + id }\n```\nĐiền các tập (viết dạng `{id, end}`; dùng `ε` hoặc `eps` cho xâu rỗng).",
    corner: "Tập", cols: ["Giá trị"],
    rows: ["FIRST(L)", "FOLLOW(L)", "FOLLOW(T)", "FOLLOW(E)"],
    answer: { "0|0": "{id, if, ε}", "1|0": "{end}", "2|0": "{., end}", "3|0": "{), then}" },
    explanation: "Theo dạng Wirth, *Compiler Construction* bài 4.2 và UPC bài 9. Đổi EBNF sang BNF để tính như Bài 7: `L → T M | ε`, `M → . T M | ε`, `T → id P | if E then T`, `P → ( E ) | ε`, `E → id N`, `N → + id N | ε`.\n- `FIRST(L) = {id, if, ε}`: `[ ]` cho phép rỗng.\n- `FOLLOW(L) = {end}`.\n- `FOLLOW(T)`: sau `T` có thể vào vòng lặp (gặp `.`) hoặc ra khỏi vòng rồi tới `end`; `T → if E then T` chỉ đưa `FOLLOW(T)` vào chính nó. Vậy `{., end}`. Lỗi hay gặp: chỉ ghi `{.}`.\n- `FOLLOW(E) = {), then}`. Dấu `+` nằm **trong** vòng lặp của chính `E`, không đứng sau `E`, nên không thuộc `FOLLOW(E)`.\n- Kiểm thêm: mọi lối rẽ đều thỏa hai điều kiện trang 15 (vd `[ ( E ) ]`: `{(}` rời `FOLLOW(T) = {., end}`), nên văn phạm là `LL(1)`. Ký hiệu EBNF là cách viết khác của sơ đồ cú pháp (mở rộng ngoài slide).",
    ref: "Bài 8 tr.6–7, 15"
  }, {
    id: "ch8-q34", type: "table", level: 3, adv: true, mode: "text", tags: ["so-do-cu-phap", "ll2", "nhin-truoc-vo-han"],
    stem: "Bốn sơ đồ cú pháp viết bằng EBNF (`[x]`: có hoặc không; `{x}`: lặp 0 hay nhiều lần; ký hiệu in thường như `f`, `id`, `num`, `begin` và các dấu `(`, `)`, `,`, `;`, `...` là ký hiệu kết thúc):\n```\nD1: Call  = f ( [ E { , E } ] )         E  = id | num\nD2: Proto = f ( id { , id } [ , ... ] )\nD3: Call  = f ( { It , } It )            It = id | ( It )\nD4: Blk   = begin { St ; } end          St = id | (rỗng)\n```\nĐiền mã: `LL1` = thỏa hai điều kiện trang 15; `LL2` = không `LL(1)` nhưng nhìn trước 2 ký hiệu là đủ; `KLLK` = không `LL(k)` với mọi `k`.",
    corner: "Sơ đồ", cols: ["Mã"],
    rows: ["D1", "D2", "D3", "D4"],
    answer: { "0|0": "LL1", "1|0": "LL2", "2|0": "KLLK", "3|0": "LL1" },
    explanation: "Theo dạng Wirth, *Compiler Construction* mục 3–4 (điều kiện tất định trên `[ ]`, `{ }`).\n- **D1 `LL1`:** `[ … ]` bắt đầu bằng `{id, num}`, rời `)`; vòng `{ , E }` bắt đầu bằng `,`, rời `)`.\n- **D2 `LL2`:** sau mỗi `id`, nhánh vào vòng bắt đầu bằng `,`, còn đường ra khỏi vòng gặp ngay nhánh tùy chọn `, ...` cũng bắt đầu bằng `,` (vi phạm điều kiện 2). Nhìn 2 ký hiệu thì phân biệt được `, id` với `, ...`.\n- **D3 `KLLK`:** muốn biết `It` sắp đọc thuộc vòng `{ It , }` hay là `It` cuối, phải thấy dấu `,` **sau** nó; mà `It` dài tùy ý (`( ( ( id ) ) )`), nên không `k` nào đủ.\n- **D4 `LL1`** dù có đường rỗng trong vòng: vào vòng khi gặp `id` hoặc `;` (`St` rỗng được), ra khi gặp `end`; trong `St`, nhánh `id` rời `FOLLOW(St) = {;}`. Đường rỗng không phải lỗi, chỉ cần `FOLLOW` rời các nhánh.",
    ref: "Bài 8 tr.15–21"
  }, {
    id: "ch8-q35", type: "multi", level: 3, adv: true, partial: true, tags: ["nhap-nhang", "ll-k", "dinh-nghia-llk"],
    stem: "Cho văn phạm `G` (ký hiệu đầu `S`):\n```\nS → A A\nA → a A | ε\n```\nChọn **tất cả** các phát biểu đúng.",
    options: [
      { id: "a", text: "`G` nhập nhằng", why: "Đúng: xâu `a` có 2 cây (`a` thuộc `A` thứ nhất, hoặc thuộc `A` thứ hai)." },
      { id: "b", text: "`G` không là `LL(k)` với bất kỳ `k` nào", why: "Đúng: văn phạm nhập nhằng không thể là `LL(k)` (trang 8). Cụ thể, với xâu `aᵏ`, ở `A` thứ nhất nhìn `k` ký hiệu vẫn không biết nên dừng hay đọc tiếp." },
      { id: "c", text: "`G` không đệ quy trái và không có hai vế phải chung tiền tố nên `G` là `LL(1)`", why: "Sai: đây là chiều đảo của nhận xét trang 8. Ở `A`, `a ∈ FIRST₁(a A) ∩ FOLLOW₁(A)` (vi phạm điều kiện 2)." },
      { id: "d", text: "Mọi xâu khác rỗng của `L(G)` đều có đúng hai cây", why: "Sai: xâu `aa` có 3 cây (`aa`/`ε`, `a`/`a`, `ε`/`aa`); tổng quát `aⁿ` có `n + 1` cây." },
      { id: "e", text: "`L(G)` là ngôn ngữ `LL(1)`", why: "Đúng: `L(G) = a*` (gồm cả xâu rỗng), sinh được bởi `S → a S | ε` là văn phạm `LL(1)`." }
    ],
    answer: ["a", "b", "e"],
    explanation: "Theo dạng đề Toronto CSC488 (midterm 2013, bài 2: \"văn phạm nhập nhằng nên không LL với mọi k\") và USF Test 1 bài 6 (đề yêu cầu vẽ bảng LL(2) cho `A → B A B A | ε`, `B → o`, nhưng văn phạm đó cũng nhập nhằng nên bảng nào cũng có ô xung đột). Hai ký hiệu rỗng được, cùng sinh `a`, đứng cạnh nhau là nguồn nhập nhằng ẩn. Tăng `k` không cứu được; phải viết lại văn phạm.",
    ref: "Bài 8 tr.3, 8"
  }, {
    id: "ch8-q36", type: "scenario", level: 4, adv: true, ext: true, tags: ["strong-llk", "follow-k", "dinh-nghia-llk", "ll2"],
    stem: "Xét văn phạm `G` (ký hiệu đầu `S`):\n```\nS → p A q r | q A r q\nA → q | ε\n```\nKý hiệu `LA₂(A → α) = FIRST₂(α · FOLLOW₂(A))` (ghép từng cặp xâu, giữ tối đa 2 ký hiệu đầu).",
    lookup: ["ch08-llk", "ch08-dinh-ly"],
    parts: [{
      type: "single",
      stem: "(a) `FOLLOW₂(A)` bằng bao nhiêu?",
      options: [
        { id: "a", text: "`{qr, rq}`", why: "Đúng: `A` đứng trước `q r` trong luật thứ nhất và trước `r q` trong luật thứ hai." },
        { id: "b", text: "`{qr}`", why: "Sai: chỉ xét luật thứ nhất của `S`." },
        { id: "c", text: "`{q, r}`", why: "Sai: đây là `FOLLOW₁(A)`." },
        { id: "d", text: "`{qr, rq, ε}`", why: "Sai: `A` không đứng cuối dạng câu nào." }
      ],
      answer: ["a"],
      explanation: "`FOLLOW₂(A) = FIRST₂(q r) ∪ FIRST₂(r q) = {qr, rq}`."
    }, {
      type: "single",
      stem: "(b) Một bạn \"tổng quát hóa\" Định lý trang 11 lên `k = 2`: thay `FIRST₁`, `FOLLOW₁` bằng `FIRST₂`, `FOLLOW₂`, tức là đòi `LA₂(A → q)` và `LA₂(A → ε)` rời nhau. Bạn ấy được kết quả gì ở `A`?",
      options: [
        { id: "a", text: "Hai tập giao nhau tại `qr`, nên bạn ấy kết luận `G` không là `LL(2)`", why: "Đúng: `LA₂(A → q) = {qq, qr}`, `LA₂(A → ε) = {qr, rq}`." },
        { id: "b", text: "Hai tập rời nhau, nên bạn ấy kết luận `G` là `LL(2)`", why: "Sai: cả hai tập đều chứa `qr`." },
        { id: "c", text: "Hai tập giao nhau tại `q`", why: "Sai: các phần tử đều dài 2." },
        { id: "d", text: "Hai tập giao nhau tại `rq`", why: "Sai: `rq ∉ LA₂(A → q)`." }
      ],
      answer: ["a"],
      explanation: "`qr` lọt vào `LA₂(A → ε)` từ luật thứ nhất (`A` rỗng, sau đó là `q r`) và vào `LA₂(A → q)` từ luật thứ hai (`q` rồi `r`)."
    }, {
      type: "single",
      stem: "(c) Kiểm lại theo **định nghĩa** trang 8: xét từng dạng câu trái chứa `A`, là `p A q r` và `q A r q`. Kết luận nào đúng?",
      options: [
        { id: "a", text: "`G` là `LL(2)`: trong `p A q r`, hai sản xuất của `A` cho `qq` và `qr`; trong `q A r q`, cho `qr` và `rq`. Mỗi dạng câu đều phân biệt được", why: "Đúng: định nghĩa so `FIRST₂` trong từng dạng câu, không gộp các dạng câu lại." },
        { id: "b", text: "`G` không là `LL(2)` vì kết quả (b) có giao", why: "Sai: `qr` của hai sản xuất đến từ hai dạng câu **khác nhau**; trong cùng một dạng câu không bao giờ trùng." },
        { id: "c", text: "`G` là `LL(1)`", why: "Sai: `q ∈ FIRST₁(q) ∩ FOLLOW₁(A)`, vi phạm điều kiện 2." },
        { id: "d", text: "`G` không là `LL(k)` với mọi `k`", why: "Sai: `G` không nhập nhằng và với `k = 2` đã phân biệt được." }
      ],
      answer: ["a"],
      explanation: "`LL(2)` theo định nghĩa trang 8, dù phép kiểm ở (b) báo xung đột."
    }, {
      type: "single",
      stem: "(d) Văn phạm nào **cùng ngôn ngữ** với `G` và ở mọi tập sản xuất các `LA₂` rời nhau?",
      options: [
        { id: "a", text: "`S → p A q r | q B r q`, `A → q | ε`, `B → q | ε`", why: "Đúng: tách `A` thành hai ký hiệu, mỗi ký hiệu chỉ có một ngữ cảnh: `FOLLOW₂(A) = {qr}`, `FOLLOW₂(B) = {rq}`; `{qq}` rời `{qr}`, `{qr}` rời `{rq}`." },
        { id: "b", text: "`S → p q q r | q q r q`", why: "Sai: bỏ `A → ε` làm mất hai xâu `p q r` và `q r q`." },
        { id: "c", text: "Nhân tử trái `S`", why: "Sai: hai vế phải của `S` bắt đầu bằng `p` và `q`, không có tiền tố chung; giao ở `A` vẫn còn." },
        { id: "d", text: "Thêm `S' → S $`", why: "Sai: `FOLLOW₂(A)` vẫn là `{qr, rq}`, giao vẫn còn." }
      ],
      answer: ["a"],
      explanation: "Đây đúng là dạng văn phạm của đề Toronto 2015 (`A → a B a a | b C b a`, hai ký hiệu `B`, `C` riêng)."
    }],
    explanation: "Theo dạng METU CENG444 (bài giảng 3b) và RWTH Compiler Construction 2018/19 (phiếu 3, bài 5). **Mở rộng ngoài slide.** Định lý trang 11 chỉ phát biểu cho `k = 1`. Với `k ≥ 2`, điều kiện \"`LA_k` của các sản xuất rời nhau\" chỉ là điều kiện **đủ**: `FOLLOW_k(A)` gộp phần đứng sau `A` của **mọi** dạng câu, nên một xâu có thể lọt vào từ dạng câu khác và tạo xung đột giả. Văn phạm qua được điều kiện này gọi là *strong* `LL(k)`; `G` là `LL(2)` nhưng không strong `LL(2)`.",
    ref: "Bài 8 tr.4–8, 11"
  }, {
    id: "ch8-q37", type: "scenario", level: 4, adv: true, tags: ["nhin-truoc-vo-han", "ll-k", "nhan-tu-trai", "de-quy"],
    stem: "Algol 60 có **phép gán bội** `v1 := v2 := … := e` (KPL không có lệnh này). Cú pháp rút gọn (ký hiệu kết thúc: `id`, `num`, `:=`, `[`, `]`, `+`):\n```\nAs → Ls Ex\nLs → Lf | Ls Lf\nLf → V :=\nV  → id | id [ Ex ]\nEx → T X\nX  → + T X | ε\nT  → V | num\n```\nVí dụ: `x := a[i] := y + 1`.",
    parts: [{
      type: "single",
      stem: "(a) Lý do thấy ngay để nói `G` không là `LL(1)`?",
      options: [
        { id: "a", text: "`Ls` đệ quy trái trực tiếp (`Ls → Ls Lf`)", why: "Đúng: văn phạm `LL(k)` không đệ quy trái (trang 8)." },
        { id: "b", text: "`Ex` đệ quy trái", why: "Sai: `X → + T X` là đệ quy phải." },
        { id: "c", text: "`V` nhập nhằng", why: "Sai: `id` và `id [ Ex ]` là hai xâu khác nhau." },
        { id: "d", text: "Không có lý do: `G` là `LL(1)`", why: "Sai." }
      ],
      answer: ["a"],
      explanation: "Đệ quy trái là lý do thấy ngay; phần (b) cho thấy khử xong vẫn chưa đủ."
    }, {
      type: "single",
      stem: "(b) Khử đệ quy trái được `As → Lf M`, `M → Lf M | Ex` (cùng ngôn ngữ). Văn phạm mới là `LL(k)` với `k` nhỏ nhất bằng bao nhiêu?",
      options: [
        { id: "a", text: "Không là `LL(k)` với mọi `k`", why: "Đúng: tại `M`, cả `Lf` và `Ex` đều có thể bắt đầu bằng `V`, mà `V` dài tùy ý (`a[a[a[…]]]`). Chỉ khi đọc hết `V` mới biết sau nó là `:=` (chọn `Lf`) hay không (chọn `Ex`)." },
        { id: "b", text: "`LL(2)`, vì `id :=` khác `id +`", why: "Sai: đúng với `V = id`, nhưng `V` có thể là `id [ … ]` dài bao nhiêu cũng được." },
        { id: "c", text: "`LL(3)`", why: "Sai: cặp `x := a[i] := 1` và `x := a[i] + 1` chung 6 ký hiệu đầu; lồng thêm `[ ]` thì phần chung dài thêm." },
        { id: "d", text: "`LL(1)`, vì đã hết đệ quy trái", why: "Sai: không đệ quy trái chưa đủ để là `LL(1)` (chiều đảo của trang 8)." }
      ],
      answer: ["a"],
      explanation: "Wirth (bài 4.1) hỏi đúng câu này: cú pháp gốc cần nhìn trước không giới hạn."
    }, {
      type: "single",
      stem: "(c) Văn phạm nào **cùng ngôn ngữ** và là `LL(1)`? (`Ex`, `X`, `T` giữ như trên.)",
      options: [
        { id: "a", text: "`As → V := R`, `R → V Tl | num X`, `Tl → := R | X`, `V → id I`, `I → [ Ex ] | ε`", why: "Đúng: đọc hết `V` trước, rồi mới quyết định: gặp `:=` thì `V` là vế trái và gán tiếp, ngược lại `V` là đầu biểu thức. Mọi lối rẽ đều thỏa Định lý trang 11." },
        { id: "b", text: "`As → Lf M`, `M → Lf M | Ex`, `Lf → id I :=`, `I → [ Ex ] | ε`, `T → id I | num`", why: "Sai: chỉ nhân tử `id` bên trong `V`; ở `M` vẫn phải đoán `Lf` hay `Ex` trước khi đọc hết `id I`, vẫn không `LL(k)`." },
        { id: "c", text: "`As → V := R`, `R → V Tl | Ex`, `Tl → := R | X`, `V → id I`, `I → [ Ex ] | ε`", why: "Sai: `Ex` cũng bắt đầu bằng `V`, nên ở `R` vẫn là lựa chọn cũ, vẫn không `LL(k)`." },
        { id: "d", text: "`As → V := R`, `R → V Tl | num`, `Tl → := R | X`, `V → id I`, `I → [ Ex ] | ε`", why: "Sai: là `LL(1)` nhưng **đổi ngôn ngữ**: sau `num` không còn `X`, mất xâu `x := 1 + y`." }
      ],
      answer: ["a"],
      explanation: "Sửa bằng cách đổi cấu trúc: đưa phần chung `V` lên trước điểm rẽ. Nhân tử trái một token (`id`) là chưa đủ vì phần chung thật là cả `V`."
    }, {
      type: "single",
      stem: "(d) Cách sửa ở (c) giống cách làm nào trong bài thực hành Parser KPL?",
      options: [
        { id: "a", text: "`compileAssignSt`, `compileFactor`: đọc phần chung (`eat(TK_IDENT)`) trước, rồi mới `switch` theo token kế tiếp", why: "Đúng: cùng ý \"đọc phần chung rồi mới rẽ\"." },
        { id: "b", text: "Thử một nhánh, sai thì quay lui đọc lại", why: "Sai: bộ phân tích đệ quy trên xuống của KPL không quay lui." },
        { id: "c", text: "Giao cho bộ phân tích ngữ nghĩa phân biệt vế trái và biểu thức", why: "Sai: khác với `Factor` (hằng / biến / hàm cùng là `TK_IDENT`), ở đây hai nhánh phân biệt được bằng **cú pháp** (có `:=` sau `V` hay không), không cần biết loại định danh." },
        { id: "d", text: "Nhìn trước đủ nhiều token bằng bộ đệm cố định", why: "Sai: phần chung dài tùy ý nên không bộ đệm cố định nào đủ." }
      ],
      answer: ["a"],
      explanation: "Mở rộng nối sang bài thực hành Parser (2_Parser)."
    }],
    explanation: "Theo dạng Wirth, *Compiler Construction* bài 4.1. Khác `a⁺b | a⁺c` của câu q27: ở đây phần chung dài tùy ý là một cấu trúc **lồng nhau** của ngôn ngữ thật, và cách sửa là đổi thứ tự quyết định (đọc `V` trước), không chỉ nhân tử trái một token.",
    ref: "Bài 8 tr.8, 14, 19–21; bài thực hành Parser"
  }, {
    id: "ch8-tl5", type: "scenario", level: 4, adv: true, essay: true, tags: ["dinh-nghia-llk", "ll-k", "first-k", "nhan-tu-trai"],
    stem: "**Tự luận 5 (Bậc `k` phụ thuộc phần đứng sau).** Cho văn phạm `G` (ký hiệu đầu `S`):\n```\nS → a X | X c\nX → b | b c\n```\n(1) Chứng minh `G` không là `LL(1)`. (2) Bạn A viết: \"`FIRST₂(b) = {b}` khác `FIRST₂(bc) = {bc}` nên `G` là `LL(2)`\". Chỉ ra chỗ sai bằng một cặp suy dẫn trái theo định nghĩa trang 8. (3) Chứng minh `G` là `LL(3)`. (4) Viết văn phạm `LL(1)` cùng ngôn ngữ và kiểm bằng Định lý trang 11.\n\n**Thang điểm (10):** (1) 1,5; (2) 3; (3) 3; (4) 2,5.",
    lookup: ["ch08-llk", "ch08-dinh-ly"],
    parts: [{
      type: "single",
      stem: "(2) Cặp suy dẫn trái nào chứng minh `G` không là `LL(2)`?",
      options: [
        { id: "a", text: "`S ⇒ X c ⇒ b c` và `S ⇒ X c ⇒ b c c`", why: "Đúng: `x = ε`, `Z₁ = bc`, `Z₂ = bcc`, `FIRST₂(Z₁) = FIRST₂(Z₂) = {bc}` nhưng `β₁ = b ≠ β₂ = bc`." },
        { id: "b", text: "`S ⇒ a X ⇒ a b` và `S ⇒ a X ⇒ a b c`", why: "Sai: ở đây `Z₁ = b`, `Z₂ = bc`, `FIRST₂` khác nhau; cặp này không chứng minh được gì." },
        { id: "c", text: "`S ⇒ a X` và `S ⇒ X c`", why: "Sai: hai vế phải của `S` bắt đầu bằng `a` và `b`, phân biệt được ngay." },
        { id: "d", text: "Không có cặp nào: bạn A đúng", why: "Sai: bạn A chỉ so vế phải của `X`, quên phần `c` đứng sau `X`." }
      ],
      answer: ["a"],
      explanation: "Trong ngữ cảnh `X c`, `b·c = bc` và `bc·c` bắt đầu bằng `bc`."
    }, {
      type: "single",
      stem: "(3) Một bạn khác tính `FOLLOW₃(X) = {c, ε}` rồi thấy `FIRST₃(b · {c, ε}) = {bc, b}` giao `FIRST₃(bc · {c, ε}) = {bcc, bc}` tại `bc`, và kết luận \"không `LL(k)` với mọi `k`\". Nhận xét nào đúng?",
      options: [
        { id: "a", text: "Sai: `FOLLOW₃(X)` gộp hai ngữ cảnh (`a X` ở cuối và `X c`). Xét riêng từng ngữ cảnh: sau `a`, hai sản xuất cho `b` và `bc`; trước `c`, cho `bc` và `bcc`. Với `k = 3` mọi ngữ cảnh đều phân biệt được, nên `G` là `LL(3)`", why: "Đúng: định nghĩa trang 8 xét từng dạng câu." },
        { id: "b", text: "Đúng: giao vẫn còn với mọi `k` nên `G` không là `LL(k)`", why: "Sai: giao đến từ hai ngữ cảnh khác nhau." },
        { id: "c", text: "Sai: `G` là `LL(2)`", why: "Sai: ý (2) đã chỉ ra không `LL(2)`." },
        { id: "d", text: "Sai: `G` là `LL(1)` vì `S` phân biệt được bằng `a`, `b`", why: "Sai: ở `X` vẫn trùng `b`." }
      ],
      answer: ["a"],
      explanation: "Theo dạng Toronto CSC488 (final 2010, bài 2). Kiểm theo `FOLLOW_k` (mở rộng ngoài slide) không bao giờ qua với văn phạm này, nhưng theo định nghĩa trang 8 thì `G` là `LL(3)`."
    }, {
      type: "single",
      stem: "(4) Văn phạm nào là `LL(1)` và cùng ngôn ngữ với `G`?",
      options: [
        { id: "a", text: "`S → a b T | b c T`, `T → c | ε`", why: "Đúng: `L(G) = {ab, abc, bc, bcc}`; ở `T`, `FIRST₁(c) = {c}` rời `FOLLOW₁(T) = {$}`." },
        { id: "b", text: "`S → a X | b c T`, `X → b | b c`, `T → c | ε`", why: "Sai: vẫn giữ `X → b | b c`, còn trùng `b`." },
        { id: "c", text: "`S → a b T | b c`, `T → c | ε`", why: "Sai: mất xâu `bcc`." },
        { id: "d", text: "`S → a X | X c`, `X → b T`, `T → c | ε`", why: "Sai: cùng ngôn ngữ nhưng `c ∈ FIRST₁(c) ∩ FOLLOW₁(T)` (trong ngữ cảnh `X c`), vi phạm điều kiện 2." }
      ],
      answer: ["a"],
      explanation: "Ngôn ngữ hữu hạn 4 xâu; nhân tử trái theo từng nhánh của `S` rồi gom phần đuôi `c` tùy chọn."
    }],
    solution: "**(1)** Ở `X → b | b c`: `FIRST₁(b) = FIRST₁(bc) = {b}`, vi phạm điều kiện 1 ⇒ không `LL(1)`. (Ở `S`: `{a}` rời `{b}`.)\n\n**(2)** `S ⇒ X c ⇒ b c` và `S ⇒ X c ⇒ b c c` (suy dẫn trái): `x = ε`, `Z₁ = bc`, `Z₂ = bcc`, `FIRST₂(Z₁) = FIRST₂(Z₂) = {bc}` mà `β₁ = b ≠ β₂ = bc` ⇒ không `LL(2)`. Bạn A chỉ so vế phải của `X`, quên phần `c` đứng sau `X`.\n\n**(3)** Xét mọi dạng câu trái còn phải chọn sản xuất, với `k = 3`:\n- `S`: chọn `a X` thì xâu bắt đầu bằng `a`, chọn `X c` thì bắt đầu bằng `b` ⇒ phân biệt được.\n- `a X`: phần còn lại là `b` nếu chọn `X → b`, là `bc` nếu chọn `X → b c` ⇒ phân biệt được.\n- `X c`: phần còn lại là `bc` nếu chọn `X → b`, là `bcc` nếu chọn `X → b c` ⇒ `FIRST₃` là `{bc}` và `{bcc}`, rời nhau.\nMọi lối rẽ đều phân biệt được bằng 3 ký hiệu ⇒ `G` là **`LL(3)`**.\n\n**(4)** `L(G) = {ab, abc, bc, bcc}`. Văn phạm `LL(1)`: `S → a b T | b c T`, `T → c | ε`. Kiểm điều kiện `LL(1)`: `S` có `{a}` rời `{b}`; `T` có `FIRST₁(c) = {c}` rời `FOLLOW₁(T) = {$}`.",
    explanation: "**Cũng chấp nhận:** mọi văn phạm `LL(1)` sinh đúng 4 xâu trên (đổi tên `T`, viết `S → a b C | b c C`…); ở (2) viết bằng lời \"trong ngữ cảnh `X c`, `FIRST₂(bc) = FIRST₂(bcc)`\"; ở (3) dùng `FIRST₃` theo từng ngữ cảnh.\n\n**Sai hay gặp:** đồng ý với bạn A; dùng cặp `S ⇒ a X ⇒ ab` / `abc` (cặp này phân biệt được ở `k = 2`); kết luận \"không `LL(k)`\" do dùng `FOLLOW₃(X)` gộp ngữ cảnh; ở (4) thiếu `abc` hoặc `bcc`, hoặc vẫn giữ `X → b | b c`.\n\nTheo dạng đề Toronto CSC488 (final 2010, bài 2; đề gốc không công bố lời giải, đáp án kiểm bằng script).",
    ref: "Bài 8 tr.8, 11"
  }, {
    id: "ch8-tl6", type: "scenario", level: 4, adv: true, essay: true, tags: ["so-do-cu-phap", "ebnf", "ll2"],
    stem: "**Tự luận 6 (Danh sách cho phép dấu phân cách thừa ở cuối).** Sơ đồ khai báo bản ghi viết bằng EBNF (`[x]`: có hoặc không; `{x}`: lặp 0 hay nhiều lần):\n```\nRec = record F { ; F } [ ; ] end\nF   = id : id\n```\nVí dụ hợp lệ: `record x : t ; y : u end` và `record x : t ; y : u ; end`.\n(1) Chỉ ra lối rẽ vi phạm và điều kiện nào ở trang 15. (2) Sơ đồ là `LL(k)` với `k` nhỏ nhất bằng bao nhiêu, vì sao? (3) Viết lại (EBNF hoặc BNF) thành `LL(1)` cùng ngôn ngữ và kiểm lại hai điều kiện. (4) Hai bạn đề xuất `F { ; [ F ] }` và `{ F ; }` thay cho `F { ; F } [ ; ]`. Mỗi đề xuất sai ở đâu (chỉ một xâu cụ thể)?\n\n**Thang điểm (10):** (1) 2,5; (2) 2; (3) 3,5; (4) 2.",
    parts: [{
      type: "single",
      stem: "(1)–(2) Sau mỗi `F`, sơ đồ gặp lối rẽ nào và cần nhìn trước bao nhiêu ký hiệu?",
      options: [
        { id: "a", text: "Lối rẽ đầu vòng lặp: nhánh vào vòng bắt đầu bằng `;`, đường ra khỏi vòng gặp ngay `[ ; ]` cũng bắt đầu bằng `;` (vi phạm điều kiện 2). Nhìn 2 ký hiệu: `; id` (vào vòng) khác `; end`", why: "Đúng." },
        { id: "b", text: "Không lối rẽ nào vi phạm vì vòng lặp và nhánh tùy chọn được phép có đường rỗng", why: "Sai: đường rỗng được phép, nhưng phần đi sau nó phải rời các nhánh; ở đây cùng là `;`." },
        { id: "c", text: "Chỉ nhánh tùy chọn `[ ; ]` vi phạm, cần `k = 1`", why: "Sai: `[ ; ]` một mình rời `end`; xung đột là giữa vòng lặp và nhánh tùy chọn, và cần `k = 2`." },
        { id: "d", text: "Vi phạm và không `LL(k)` với mọi `k`", why: "Sai: ký hiệu thứ hai sau `;` luôn là `id` hoặc `end`." }
      ],
      answer: ["a"],
      explanation: "Điểm rẽ là ngay sau `F`, trong vòng lặp."
    }, {
      type: "single",
      stem: "(3) Viết lại nào là `LL(1)` và **cùng ngôn ngữ**?",
      options: [
        { id: "a", text: "`Rec = record Fs end`, `Fs = F [ ; [ Fs ] ]`", why: "Đúng: sau `;`, nhánh `Fs` bắt đầu bằng `id`, rời `FOLLOW = {end}`; nhánh `[ ; … ]` bắt đầu bằng `;`, rời `{end}`." },
        { id: "b", text: "`Rec = record F { ; [ F ] } end`", why: "Sai: nhận `record x : t ; ; end` (hai dấu `;` liền)." },
        { id: "c", text: "`Rec = record { F ; } end`", why: "Sai: nhận `record end` và từ chối `record x : t end` (bắt buộc `;` cuối)." },
        { id: "d", text: "Giữ nguyên, chỉ cần đổi thứ tự `[ ; ]` lên trước `{ ; F }`", why: "Sai: `[ ; ] { ; F }` sinh `x : t ; ; y : u` và vẫn xung đột." }
      ],
      answer: ["a"],
      explanation: "BNF tương đương: `Fs → F T`, `T → ; U | ε`, `U → Fs | ε`."
    }],
    solution: "**(1)** Sau mỗi `F` là lối rẽ của vòng lặp `{ ; F }`: nhánh vào vòng bắt đầu bằng `;`; đường rỗng (ra khỏi vòng) đi tiếp tới `[ ; ]`, cũng bắt đầu bằng `;`. Ký hiệu đầu của nhánh vào vòng trùng với ký hiệu đi sau đường rỗng ⇒ vi phạm **điều kiện 2** (chỗ rẽ có đường rỗng thì ký hiệu đầu của nhánh kia không được trùng ký hiệu có thể đi sau chỗ rẽ).\n\n**(2)** `k = 2`: sau `;` là `id` nếu vào vòng, là `end` nếu đó là `;` thừa ở cuối.\n\n**(3)** `Rec = record Fs end`, `Fs = F [ ; [ Fs ] ]` (BNF: `Fs → F T`, `T → ; U | ε`, `U → Fs | ε`). Kiểm: lối rẽ `[ ; … ]`: `{;}` rời `FOLLOW(Fs) = {end}`; lối rẽ `[ Fs ]`: `{id}` rời `{end}` ⇒ `LL(1)`.\n\n**(4)**\n- `F { ; [ F ] }`: mỗi vòng lặp có thể chỉ gồm `;`, nên nhận `record x : t ; ; end`. Sơ đồ gốc không cho hai dấu `;` liền nhau ⇒ đề xuất nhận thừa.\n- `{ F ; }`: lặp 0 lần nên nhận `record end`, trong khi gốc đòi ít nhất một `F`; lại bắt mọi `F` có `;` theo sau nên từ chối `record x : t end`, vốn hợp lệ ⇒ đề xuất vừa thừa vừa thiếu.",
    explanation: "**Cũng chấp nhận:** ở (1) gọi là \"vi phạm điều kiện 1\" nếu giải thích đúng hai đường cùng bắt đầu bằng `;`; ở (3) vẽ sơ đồ vòng lặp tương đương (sau `;` rẽ `F` quay lại hoặc ra `end`); ở (4) bất kỳ xâu nào đúng tính chất (vd `record x : t ; ; ; end`).\n\n**Sai hay gặp:** chỉ nói nhánh `[ ; ]` mà không nói vòng lặp; kết luận vi phạm chỉ vì \"có đường rỗng\"; `k = 1`; quên kiểm lối rẽ trong `[ Fs ]`.\n\nLiên hệ KPL: KPL cho phép lệnh rỗng (VP55, trang 13), nên `begin s ; end` đọc được như một danh sách có lệnh rỗng ở cuối. Đó là cách khác để cho phép dấu phân cách thừa.\n\nTheo dạng Wirth, *Compiler Construction* mục 3–4.",
    ref: "Bài 8 tr.13, 15"
  },

  /* ---- Câu cơ bản bổ sung (mức 1–2), thiết kế: design/ch08-co-ban.md ---- */
  {
    id: "ch8-q38", type: "single", level: 1, tags: ["ll-k", "ngon-ngu"],
    stem: "Một ngôn ngữ được gọi là **ngôn ngữ LL(k)** khi nào?",
    options: [
      { id: "a", text: "Khi có một văn phạm LL(k) sinh ra nó", why: "Đúng: chỉ cần **tồn tại** một văn phạm LL(k)." },
      { id: "b", text: "Khi mọi văn phạm sinh ra nó đều là LL(k)", why: "Đòi hỏi quá mạnh: ngôn ngữ nào cũng có văn phạm không LL(k), vd văn phạm nhập nhằng." },
      { id: "c", text: "Khi mọi xâu của nó dài không quá `k`", why: "`k` là số ký hiệu xem trước, không giới hạn độ dài xâu." },
      { id: "d", text: "Khi văn phạm sinh ra nó có đúng `k` sản xuất", why: "`k` không phải số sản xuất." }
    ],
    answer: ["a"],
    explanation: "Một ngôn ngữ LL(k) vẫn có thể có văn phạm khác không phải LL(k).",
    ref: "Bài 8 tr.3"
  }, {
    id: "ch8-q39", type: "order", level: 1, tags: ["phan-cap-lop"],
    stem: "Theo hình ở tr.2, sắp xếp các lớp văn phạm sau từ **hẹp nhất** đến **rộng nhất**.",
    answerImages: ["ch08-phan-cap"],
    items: [
      { id: "s1", text: "LR(0)" },
      { id: "s2", text: "SLR" },
      { id: "s3", text: "LALR(1)" },
      { id: "s4", text: "LR(1)" },
      { id: "s5", text: "LR(k)" }
    ],
    answerOrder: ["s1", "s2", "s3", "s4", "s5"],
    explanation: "Các vòng lồng nhau trên hình.",
    ref: "Bài 8 tr.2"
  }, {
    id: "ch8-q40", type: "single", level: 1, tags: ["follow-k"],
    stem: "`FOLLOW_k(α)` gồm những xâu nào?",
    options: [
      { id: "a", text: "`k` ký hiệu kết thúc đầu tiên có thể đứng ngay **sau** xâu suy dẫn từ `α`", why: "Đúng định nghĩa ở trang 6." },
      { id: "b", text: "`k` ký hiệu kết thúc đầu tiên **của** xâu suy dẫn từ `α`", why: "Đó là `FIRST_k(α)`." },
      { id: "c", text: "`k` ký hiệu kết thúc cuối cùng của xâu suy dẫn từ `α`", why: "Phần cuối của xâu không dùng trong định nghĩa này." },
      { id: "d", text: "`k` ký hiệu kết thúc đứng ngay trước `α`", why: "FOLLOW nói về phần đứng **sau**, không phải trước." }
    ],
    answer: ["a"],
    explanation: "`S ⇒* β α δ` và lấy `FIRST_k(δ)`: FOLLOW nhìn vào phần `δ` đứng sau `α`.",
    ref: "Bài 8 tr.6–7"
  }, {
    id: "ch8-q41", type: "single", level: 1, tags: ["follow-k"],
    stem: "Nếu `S ⇒* β A` (tức `A` đứng cuối một dạng câu) thì kết luận nào luôn đúng?",
    options: [
      { id: "a", text: "`FOLLOW₁(A)` chứa `$`", why: "Đúng như trang 7: sau `A` là hết xâu vào." },
      { id: "b", text: "`FOLLOW₁(A)` chỉ gồm `$`", why: "`A` còn có thể đứng trước ký hiệu khác trong dạng câu khác. Trang 6 viết `= {$}` là chưa chính xác." },
      { id: "c", text: "`FOLLOW₁(A)` chứa `ε`", why: "FOLLOW dùng `$` để chỉ hết xâu, không dùng `ε`." },
      { id: "d", text: "`FOLLOW₁(A)` rỗng", why: "Có ít nhất `$`." }
    ],
    answer: ["a"],
    explanation: "`A` còn có thể đứng trước ký hiệu khác nên không kết luận \"chỉ gồm\". Tr.6 ghi `= {$}` là chưa chính xác, tr.7 đã viết đúng.",
    ref: "Bài 8 tr.7"
  }, {
    id: "ch8-q42", type: "single", level: 1, tags: ["first-k"],
    stem: "Trong định nghĩa `FIRST_k(α)` với `α ∈ V*`, tập `V` là gì?",
    options: [
      { id: "a", text: "`Σ ∪ Δ`: mọi ký hiệu kết thúc và không kết thúc", why: "Đúng: `V = Σ ∪ Δ`." },
      { id: "b", text: "Chỉ tập ký hiệu kết thúc `Σ`", why: "Nếu vậy thì không áp dụng được cho vế phải có ký hiệu không kết thúc." },
      { id: "c", text: "Chỉ tập ký hiệu không kết thúc `Δ`", why: "Nếu vậy thì không áp dụng được cho vế phải có ký hiệu kết thúc." },
      { id: "d", text: "Tập các sản xuất `P`", why: "`P` là tập sản xuất, không phải tập ký hiệu." }
    ],
    answer: ["a"],
    explanation: "`α` là xâu lẫn cả hai loại ký hiệu, còn `x ∈ FIRST_k(α)` chỉ gồm ký hiệu kết thúc.",
    ref: "Bài 8 tr.5"
  }, {
    id: "ch8-q43", type: "single", level: 2, tags: ["first-k"],
    stem: "Với `a, b, c` là ký hiệu kết thúc, `FIRST₂(abc)` bằng gì?",
    options: [
      { id: "a", text: "`{ab}`", why: "Đúng: 2 ký hiệu đầu." },
      { id: "b", text: "`{a, ab}`", why: "`a` ngắn hơn 2 nhưng không phải xâu hoàn chỉnh suy dẫn từ `abc`." },
      { id: "c", text: "`{abc}`", why: "Dài 3, vượt quá `k = 2`." },
      { id: "d", text: "`{a, b}`", why: "Phần tử là xâu dài 2, không phải từng ký hiệu rời." }
    ],
    answer: ["a"],
    explanation: "Chỉ có một xâu suy dẫn được là chính `abc`; lấy 2 ký hiệu đầu.",
    ref: "Bài 8 tr.4–5"
  }, {
    id: "ch8-q44", type: "single", level: 2, tags: ["first-k"],
    stem: "Với `a, b` là ký hiệu kết thúc, `FIRST₃(ab)` bằng gì?",
    options: [
      { id: "a", text: "`{ab}`", why: "Đúng: xâu hoàn chỉnh ngắn hơn `k` được lấy nguyên." },
      { id: "b", text: "`∅`, vì xâu ngắn hơn 3", why: "Định nghĩa có trường hợp riêng cho xâu ngắn hơn `k`." },
      { id: "c", text: "`{a, b, ab}`", why: "`a` và `b` không phải xâu hoàn chỉnh suy dẫn từ `ab`." },
      { id: "d", text: "`{ab, ε}`", why: "`ab` không sinh ra `ε`." }
    ],
    answer: ["a"],
    explanation: "Xâu ngắn hơn `k` mà không còn ký hiệu nào phía sau thì được lấy nguyên.",
    ref: "Bài 8 tr.4–5"
  }, {
    id: "ch8-q45", type: "single", level: 2, tags: ["first-k"],
    stem: "Cho `S → x S | y`. `FIRST₂(S)` bằng gì?",
    options: [
      { id: "a", text: "`{xx, xy, y}`", why: "Đúng: `xx…`, `xy`, và xâu `y`." },
      { id: "b", text: "`{xx, xy}`", why: "Thiếu `y`: xâu hoàn chỉnh dài 1." },
      { id: "c", text: "`{x, y}`", why: "Đó là `FIRST₁(S)`." },
      { id: "d", text: "`{xx, xy, yx, y}`", why: "Không có xâu nào bắt đầu bằng `yx`." }
    ],
    answer: ["a"],
    explanation: "`y` là xâu hoàn chỉnh dài 1. Sau `y` không còn gì nên không có `yx`.",
    ref: "Bài 8 tr.4–5"
  }, {
    id: "ch8-q46", type: "single", level: 2, tags: ["follow-k"],
    stem: "Cho văn phạm `S → A x y`, `A → z` (`S` là ký hiệu đầu). `FOLLOW₂(A)` bằng gì?",
    options: [
      { id: "a", text: "`{xy}`", why: "Đúng: hai ký hiệu ngay sau `A`." },
      { id: "b", text: "`{x}`", why: "Đó là `FOLLOW₁(A)`." },
      { id: "c", text: "`{zx}`", why: "`z` do chính `A` sinh ra, không đứng sau `A`." },
      { id: "d", text: "`{x, y}`", why: "Phần tử là xâu dài 2, không phải từng ký hiệu rời." }
    ],
    answer: ["a"],
    explanation: "Phần đứng sau `A` là `xy`; lấy 2 ký hiệu đầu.",
    ref: "Bài 8 tr.6–7"
  }, {
    id: "ch8-q47", type: "single", level: 2, tags: ["dinh-nghia-llk", "ll-k"],
    stem: "Hai xâu còn lại `Z₁ = abc` và `Z₂ = abd` ứng với hai vế phải khác nhau của cùng một ký hiệu. Cần `k` **nhỏ nhất** bằng bao nhiêu để `FIRST_k(Z₁) ≠ FIRST_k(Z₂)`?",
    options: [
      { id: "a", text: "3", why: "Đúng: `abc` khác `abd`." },
      { id: "b", text: "1", why: "Cả hai đều cho `a`." },
      { id: "c", text: "2", why: "Cả hai đều cho `ab`." },
      { id: "d", text: "Không có `k` nào", why: "Hai xâu khác nhau ở vị trí thứ ba nên có `k` phân biệt được." }
    ],
    answer: ["a"],
    explanation: "Hai ký hiệu đầu giống nhau, ký hiệu thứ ba mới khác.",
    ref: "Bài 8 tr.8"
  }, {
    id: "ch8-q48", type: "single", level: 2, tags: ["ll-k", "de-quy-trai"],
    stem: "Văn phạm danh sách `L → L , id | id` là LL(k) với `k` nào?",
    options: [
      { id: "a", text: "Không LL(k) với mọi `k`", why: "Đúng: tăng `k` không cứu được đệ quy trái." },
      { id: "b", text: "LL(1)", why: "Cả hai vế phải đều có thể bắt đầu bằng `id`." },
      { id: "c", text: "LL(2)", why: "`L → L , id` và `L → id` đều có thể ứng với xâu bắt đầu bằng `id ,` khi `L` nằm trong danh sách dài hơn." },
      { id: "d", text: "LL(3)", why: "Danh sách dài tùy ý nên `k` nào cũng không đủ." }
    ],
    answer: ["a"],
    explanation: "Văn phạm đệ quy trái, mà mọi văn phạm LL(k) đều không đệ quy trái.",
    ref: "Bài 8 tr.8"
  }, {
    id: "ch8-q49", type: "single", level: 2, tags: ["dinh-ly-ll1"],
    stem: "Khi kiểm điều kiện LL(1) theo định lý tr.11, ký hiệu `E` chỉ có **một** sản xuất `E → T E'`. Cần kiểm gì cho riêng `E`?",
    options: [
      { id: "a", text: "Không cần kiểm, vì không có hai vế phải để phải chọn", why: "Đúng: chỉ có một lựa chọn nên không thể xung đột." },
      { id: "b", text: "Kiểm `FIRST₁(T) ∩ FIRST₁(E') = ∅`", why: "Định lý so các **vế phải** với nhau, không so hai ký hiệu trong cùng một vế phải." },
      { id: "c", text: "Kiểm `FIRST₁(T E') ∩ FOLLOW₁(E) = ∅`", why: "Điều kiện FOLLOW cần có nhánh `ε` và ít nhất một vế phải khác." },
      { id: "d", text: "Kiểm `FIRST₁(E)` không chứa `ε`", why: "Định lý không cấm `ε` trong FIRST." }
    ],
    answer: ["a"],
    explanation: "Định lý chỉ xét tập có `n ≥ 2` vế phải.",
    ref: "Bài 8 tr.11"
  }, {
    id: "ch8-q50", type: "single", level: 2, tags: ["dinh-ly-ll1"],
    stem: "Cho `A → x B | y C | z` với `x, y, z` là ba ký hiệu kết thúc khác nhau. Tập sản xuất của `A` có thỏa điều kiện LL(1) không?",
    options: [
      { id: "a", text: "Có, vì ba tập FIRST₁ rời nhau và không vế phải nào sinh `ε`", why: "Đúng: `{x}`, `{y}`, `{z}` rời nhau, và không có nhánh rỗng." },
      { id: "b", text: "Không, vì có nhiều hơn hai vế phải", why: "Số vế phải không bị giới hạn." },
      { id: "c", text: "Chưa kết luận được khi chưa biết `FOLLOW₁(A)`", why: "Chỉ cần FOLLOW khi có nhánh sinh `ε`." },
      { id: "d", text: "Chưa kết luận được khi chưa biết `FIRST₁(B)` và `FIRST₁(C)`", why: "`B` và `C` đứng sau ký hiệu kết thúc nên không ảnh hưởng tới FIRST₁ của vế phải." }
    ],
    answer: ["a"],
    explanation: "Vế phải nào cũng mở đầu bằng ký hiệu kết thúc nên `B`, `C`, `FOLLOW₁(A)` không ảnh hưởng.",
    ref: "Bài 8 tr.11"
  }, {
    id: "ch8-q51", type: "multi", level: 2, partial: true, tags: ["dinh-ly-ll1", "follow"],
    stem: "Cho `A → x A | ε`. Với những tập `FOLLOW₁(A)` nào thì tập sản xuất của `A` **thỏa** điều kiện LL(1)?",
    options: [
      { id: "a", text: "`{$}`", why: "Đúng: không chứa `x`." },
      { id: "b", text: "`{y, $}`", why: "Đúng: không chứa `x`." },
      { id: "c", text: "`{x, $}`", why: "Gặp `x` thì không biết chọn `x A` hay `ε`." },
      { id: "d", text: "`{x, y}`", why: "Có `x` nên vẫn xung đột." }
    ],
    answer: ["a", "b"],
    explanation: "Vì có nhánh `ε` nên cần `{x} ∩ FOLLOW₁(A) = ∅`.",
    ref: "Bài 8 tr.11"
  }, {
    id: "ch8-q52", type: "single", level: 2, tags: ["kpl", "dinh-ly-ll1"],
    stem: "Vì sao `KW_BEGIN` thuộc FIRST của vế phải `<Block2>`, dù `<Block2>` có thể mở đầu bằng khai báo kiểu, biến, thủ tục hoặc hàm?",
    options: [
      { id: "a", text: "Vì các phần khai báo đó đều có thể vắng mặt", why: "Đúng: khối ngắn nhất chỉ có `BEGIN … END`." },
      { id: "b", text: "Vì `KW_BEGIN` thuộc `FOLLOW(<Block>)`", why: "FOLLOW không quyết định FIRST." },
      { id: "c", text: "Vì mỗi khai báo đều bắt đầu bằng `KW_BEGIN`", why: "Khai báo bắt đầu bằng từ khóa riêng: `TYPE`, `VAR`, `PROCEDURE`, `FUNCTION`." },
      { id: "d", text: "Vì `<Block2>` sinh được xâu rỗng", why: "`<Block2>` luôn có `BEGIN` nên không rỗng được." }
    ],
    answer: ["a"],
    explanation: "Khi không có khai báo nào, khối bắt đầu ngay bằng `BEGIN`.",
    ref: "Bài 8 tr.12"
  }, {
    id: "ch8-q53", type: "table", level: 1, mode: "text", tags: ["kpl", "first"],
    stem: "FIRST của vế phải ứng với mỗi loại lệnh KPL gồm ký hiệu nào? Gõ `ID` = định danh, `CALL`, `BEGIN`, `IF`, `WHILE`, `FOR`, hoặc `EPS` = xâu rỗng.",
    corner: "Loại lệnh", cols: ["FIRST"],
    rows: ["Lệnh gán", "Nhóm lệnh", "Lời gọi thủ tục", "Lệnh rỗng"],
    answer: { "0|0": "ID", "1|0": "BEGIN", "2|0": "CALL", "3|0": "EPS" },
    explanation: "Đây là các tập FIRST một phần tử của tr.13.",
    ref: "Bài 8 tr.13"
  }, {
    id: "ch8-q54", type: "single", level: 2, tags: ["kpl", "dinh-ly-ll1"],
    stem: "Các luật KPL liên quan:\n```\n<UnsignedConstant>    ::= TK_NUMBER | TK_IDENT | TK_CHAR\n<Variable>            ::= TK_IDENT <Indexes>\n<FunctionApplication> ::= TK_IDENT <Arguments>\n```\nTrong bốn sản xuất của `Factor` (86: `UnsignedConstant`, 87: `Variable`, 88: `FunctionApplication`, 89: `SB_LPAR Expression SB_RPAR`), vế phải nào có FIRST **rời** với cả ba vế còn lại?",
    options: [
      { id: "a", text: "89", why: "Đúng: chỉ vế này bắt đầu bằng `SB_LPAR`." },
      { id: "b", text: "86", why: "Có `TK_IDENT` (tên hằng), trùng với 87 và 88." },
      { id: "c", text: "87", why: "Bắt đầu bằng `TK_IDENT`, trùng với 86 và 88." },
      { id: "d", text: "88", why: "Bắt đầu bằng `TK_IDENT`, trùng với 86 và 87." }
    ],
    answer: ["a"],
    explanation: "Ba vế 86, 87, 88 đều có thể bắt đầu bằng `TK_IDENT`; vế 89 bắt đầu bằng `SB_LPAR`.",
    ref: "Bài 8 tr.14"
  }, {
    id: "ch8-q55", type: "single", level: 1, tags: ["so-do-cu-phap", "epsilon"],
    stem: "**Đường rỗng** trên sơ đồ cú pháp tương ứng với gì trong văn phạm?",
    options: [
      { id: "a", text: "Một vế phải sinh ra `ε`", why: "Đúng: đi qua đường rỗng là không đọc ký hiệu nào." },
      { id: "b", text: "Một sản xuất đệ quy trái", why: "Đệ quy trái là sơ đồ gọi lại chính nó ngay ở đầu." },
      { id: "c", text: "Một ký hiệu kết thúc bất kỳ", why: "Ký hiệu kết thúc là một nút trên sơ đồ, phải đọc." },
      { id: "d", text: "Một ô Error của bảng phân tích", why: "Ô Error là chỗ báo lỗi, còn đường rỗng là hợp lệ." }
    ],
    answer: ["a"],
    explanation: "Vì vậy điều kiện thứ hai của tr.15 tương ứng với điều kiện dùng FOLLOW ở tr.11.",
    ref: "Bài 8 tr.15"
  }, {
    id: "ch8-q56", type: "single", level: 2, tags: ["so-do-cu-phap", "kpl"],
    stem: "Đang ở lối rẽ của sơ đồ `type` (ba nhánh: `IDENTIFIER`, `basictype`, `ARRAY (. … .) OF type`) và gặp từ tố `CHAR`. Đi theo nhánh nào?",
    images: ["ch08-constant"],
    options: [
      { id: "a", text: "`basictype`", why: "Đúng: `basictype` gồm `INTEGER` và `CHAR`." },
      { id: "b", text: "`IDENTIFIER`", why: "`CHAR` là từ khóa, không phải định danh." },
      { id: "c", text: "`ARRAY`", why: "Nhánh này chỉ bắt đầu bằng từ khóa `ARRAY`." },
      { id: "d", text: "Không nhánh nào, báo lỗi", why: "Phải khai triển `basictype` ra các ký hiệu đầu rồi mới kết luận." }
    ],
    answer: ["a"],
    explanation: "`CHAR` là từ khóa, và là một ký hiệu đầu của `basictype`.",
    ref: "Bài 8 tr.16"
  }, {
    id: "ch8-q57", type: "single", level: 2, tags: ["so-do-cu-phap", "ll2"],
    stem: "Sơ đồ `assignst` có hai nhánh cùng bắt đầu bằng `IDENTIFIER`. Với lệnh `a(.1.) := 5`, từ tố nào cho biết phải đi nhánh có chỉ số?",
    images: ["ch08-assignst"],
    options: [
      { id: "a", text: "Từ tố thứ hai: `(.`", why: "Đúng: `(.` cho biết có chỉ số, `:=` thì không." },
      { id: "b", text: "Từ tố thứ nhất: `a`", why: "Cả hai nhánh đều bắt đầu bằng định danh." },
      { id: "c", text: "Từ tố `:=`", why: "`:=` có ở cả hai nhánh, sau phần chỉ số." },
      { id: "d", text: "Từ tố cuối cùng: `5`", why: "Lúc đó đã đi qua lối rẽ từ lâu." }
    ],
    answer: ["a"],
    explanation: "Phải xem trước 2 ký hiệu nên sơ đồ thỏa LL(2), không thỏa LL(1).",
    ref: "Bài 8 tr.19"
  }, {
    id: "ch8-q58", type: "single", level: 1, tags: ["so-do-cu-phap", "ll2"],
    stem: "Sơ đồ `factor` đã biến đổi có 6 nhánh. Có bao nhiêu nhánh bắt đầu bằng `IDENTIFIER`?",
    images: ["ch08-factor"],
    options: [
      { id: "a", text: "3", why: "Đúng: `IDENTIFIER (. … .)`, `IDENTIFIER`, `IDENTIFIER ( … )`." },
      { id: "b", text: "1", why: "Bỏ sót hai nhánh có phần theo sau định danh." },
      { id: "c", text: "2", why: "Thường do quên nhánh định danh đứng một mình." },
      { id: "d", text: "6", why: "Ba nhánh còn lại bắt đầu bằng `CHARCONST`, `NUMBER` và `(`." }
    ],
    answer: ["a"],
    explanation: "Biến có chỉ số, định danh đứng một mình, và lời gọi hàm có tham số. Vì thế một ký hiệu xem trước là chưa đủ.",
    ref: "Bài 8 tr.21"
  }]
});
