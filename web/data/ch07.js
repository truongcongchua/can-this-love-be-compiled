/* Bài 7 – Phân tích cú pháp tiền định (Slides/unit7.pdf, 30 trang).
   Thiết kế: design/ch07.md (đã duyệt 16/12/2026), độ phủ: design/ch07-coverage.md;
   đề nâng cao q37–q46, tl7, tl8: design/ch07-nang-cao.md (đã duyệt 19/12/2026).
   Câu cơ bản bổ sung từ q47: design/ch07-co-ban.md (đã duyệt 30/12/2026), kiểm: web/tools/check-co-ban.js.
   adv: true là câu thuộc phần nâng cao, không nằm trong phần luyện mặc định.
   Kiểm chứng tính toán: web/tools/check-ch07.js.
   Quy ước: "#" đáy stack, "$" cuối xâu vào (EOF), đỉnh stack bên trái;
   "push" giữ theo slide với nghĩa khớp ký hiệu kết thúc ở đỉnh stack rồi lấy ra;
   "→" luật sinh, "⇒" suy dẫn một bước, "⇒⁺" nhiều bước (≥ 1), "ε" xâu rỗng, A' ký hiệu mới.
   Câu essay: true là bài tự luận từng bước (lời giải đầy đủ ở explanation). */

DATA.add({
  id: 7,
  title: "Phân tích cú pháp tiền định",
  summary: "Từ quay lui đến tiền định LL(k); hai điều kiện văn phạm (khử đệ quy trái, nhân tử trái); tập FIRST, FOLLOW; dựng bảng phân tích M và ghi vết stack/xâu vào.",
  notes: [{
    title: "K1. Từ quay lui đến tiền định, LL(k) và hai điều kiện văn phạm",
    body: "**Định nghĩa.** Phân tích trên xuống quay lui (Bài 6) thử từng sản xuất rồi quay lui nếu không khớp. **Bộ phân tích tiền định** tránh quay lui bằng cách **xem trước k token** trên xâu vào để đoán duy nhất một sản xuất khi đỉnh stack là ký hiệu không kết thúc.\n\n**LL(k):**\n- **L** thứ nhất (left-to-right): đọc xâu vào từ trái sang phải.\n- **L** thứ hai (leftmost derivation): phân tích trên xuống, cho suy dẫn **trái**.\n- **k**: số token cần xem trước. Thực tế dùng **LL(1)** (KPL, PL/0, Pascal-S đều dùng phương pháp này).\n\n**Thành phần bộ phân tích tiền định** (đầu vào: văn phạm LL(1) G và xâu w):\n- **Stack**: chứa các ký hiệu văn phạm, đáy là `#`.\n- **Bảng phân tích M**: tra hành động theo (đỉnh stack, ký hiệu đang xét).\n- **Băng vào**: chứa xâu w kết thúc bằng `$` (EOF).\n- **Chương trình phân tích**: đọc đỉnh stack và token hiện tại, thực hiện hành động.\n\n**Ví dụ (tr.2–3).** Với `S → aSb | c`, hai vế phải bắt đầu bằng `a` và `c` khác nhau; chỉ cần xem trước 1 ký hiệu là chọn được ngay sản xuất cho S mà không cần thử rồi quay lui.\n\n**Hai điều kiện văn phạm cần thiết** (tr.5):\n1. **Không đệ quy trái** (tránh lặp vô hạn trên xuống).\n2. **Không có tiền tố chung** giữa hai vế phải cùng một vế trái (nhìn trước token chọn được ngay).\n\n**Tóm tắt.** LL(1) đọc trái sang phải, tạo suy dẫn trái, nhìn trước 1 token, gồm 4 thành phần (stack, bảng M, băng vào, chương trình phân tích) và đòi hỏi văn phạm không đệ quy trái, không tiền tố chung.\n\n**Tự kiểm tra:** `ch7-q01`, `ch7-q03`, `ch7-q07`.",
    pitfalls: [
      "L thứ hai trong LL(k) là leftmost derivation (suy dẫn trái), **không** phải \"left recursion\" hay LR.",
      "Slide tr.5 phát biểu lỏng điều kiện thứ hai (\"không có 2 vế phải sinh ra các xâu có tiền tố giống nhau\"); điều kiện LL(1) hình thức bằng FIRST và FOLLOW học ở Bài 8.",
      "Slide tr.16 vẽ đáy stack là `$`, còn các trang 19–20, 23, 27, 29–30 dùng `#` cho đáy stack và `$` cho cuối xâu vào (EOF). Web thống nhất dùng `#` là đáy stack."
    ],
    ref: "Bài 7 tr.2–5, 16–17, 26"
  }, {
    title: "K2. Đệ quy trái và khử đệ quy trái",
    body: "**Định nghĩa.** Văn phạm có **đệ quy trái** nếu tồn tại ký hiệu không kết thúc A sao cho `A ⇒⁺ Aα` (suy dẫn ít nhất 1 bước). Phân loại:\n- **Trực tiếp:** có sản xuất dạng `A → Aα`.\n- **Gián tiếp:** cần ≥ 2 bước mới quay lại A ở đầu, ví dụ `A → Bx`, `B → Ay | z` (hoặc ẩn qua ε như `A → BAa | b`, `B → c | ε` vì `A ⇒ BAa ⇒ Aa`).\n\nNếu giữ `E → E + T`, bộ phân tích trên xuống thay `E` bằng `E + T`, đỉnh stack vẫn là `E` mà chưa đọc ký hiệu nào trên xâu vào → **lặp vô hạn**.\n\n**Khử đệ quy trái trực tiếp** (nhắc Bài 3, tr.7):\nTách các sản xuất của A thành `A → Aα₁ | … | Aαₙ | β₁ | … | βₘ` (không βⱼ nào bắt đầu bằng A), thay bằng:\n```\nA  → β₁A' | … | βₘA'\nA' → α₁A' | … | αₙA' | ε\n```\n**Ví dụ (tr.10).** `E → E + T | T`, `T → T * F | F`, `F → ( E ) | id` trở thành:\n```\nE  → T E'          E' → + T E' | ε\nT  → F T'          T' → * F T' | ε\nF  → ( E ) | id\n```\n**Giải thuật khử đệ quy trái tổng quát (tr.9, tham khảo):** sắp thứ tự `A₁, …, Aₙ`; với `i = 1..n`, duyệt `j = 1..i-1` thay mọi `Aᵢ → Aⱼγ` bằng `Aᵢ → δ₁γ | … | δₖγ` (với `Aⱼ → δ₁ | … | δₖ` là các sản xuất hiện tại của `Aⱼ`), sau đó khử đệ quy trái trực tiếp cho `Aᵢ`. Slide tr.8 nêu giải thuật gián tiếp không thuộc phạm vi thi (chỉ cần nhận biết).\n\n**Tóm tắt.** Nhận biết đệ quy trái qua `A ⇒⁺ Aα` (cả trực tiếp, gián tiếp, ẩn qua ε); khử trực tiếp bằng A' nối sau mọi βⱼ và thêm `A' → ε`.\n\n**Tự kiểm tra:** `ch7-q08`, `ch7-q09`.",
    pitfalls: [
      "**Slide tr.6** viết `A ⇒* Aα`: dùng `⇒*` (0 bước) thì mọi ký hiệu đều thoả `A ⇒* A`! Định nghĩa đúng phải là `⇒⁺` (≥ 1 bước).",
      "**Slide tr.9** viết \"`Aⱼ → α₁ | … | αₖ` là các sản xuất không đệ quy trái của **Aᵢ**\" — đúng phải là **các sản xuất hiện tại của Aⱼ**. Giải thuật này cũng đòi văn phạm không có chu trình (`A ⇒⁺ A`) và không có sản xuất ε (slide không nêu).",
      "Khử đệ quy trái chỉ loại bỏ đệ quy trái, **chưa bảo đảm** văn phạm không còn tiền tố chung (có thể phải nhân tử trái thêm)."
    ],
    ref: "Bài 7 tr.6–10"
  }, {
    title: "K3. Nhân tử trái (Left Factoring)",
    body: "**Định nghĩa.** Khi một ký hiệu không kết thúc có từ hai vế phải trở lên cùng bắt đầu bởi một tiền tố chung α ≠ ε, bộ phân tích LL(1) chỉ nhìn 1 token đầu nên không biết chọn vế nào.\n\n**Ví dụ cần nhân tử trái (tr.11):**\n- `E → T + E | T`: gặp ký hiệu đầu của `T`, không biết mở rộng theo `T + E` hay `T`.\n- `T → int | int * T | ( E )`: gặp `int`, không biết có dấu nhân phía sau hay không.\n\n**Giải thuật nhân tử trái (tr.14).** Với mỗi A có nhiều vế phải chung tiền tố **dài nhất** α ≠ ε:\n```\nA → αβ₁ | … | αβₙ | γ₁ | … | γₘ\n```\nchuyển thành (A' là ký hiệu mới):\n```\nA  → αA' | γ₁ | … | γₘ\nA' → β₁ | … | βₙ\n```\nLưu ý: nếu một vế phải đúng bằng α thì β tương ứng là `ε`; lặp lại giải thuật nếu A' vẫn còn tiền tố chung.\n\n**Ví dụ if–then–else và KPL (tr.15):**\n```\nS  → if E then S | if E then S else S\n⇒ S  → if E then S S'\n  S' → else S | ε\n```\nTrong bài thực hành KPL: `IfSt ::= KW_IF Condition KW_THEN Statement ElseSt`, `ElseSt ::= KW_ELSE Statement | ε`. Với if lồng nhau, xung đột được xử lý theo quy ước **else thuộc vào if gần nó nhất**.\n\n**Tóm tắt.** Tách tiền tố chung dài nhất α ra trước A', giữ nguyên các nhánh γ không chung tiền tố, thêm `ε` vào A' nếu có nhánh đúng bằng α, và lặp lại cho A' nếu cần.\n\n**Tự kiểm tra:** `ch7-q10`, `ch7-q11`, `ch7-q20`.",
    pitfalls: [
      "**Slide tr.12** có lỗi gõ \"còn Á cũng có thể xử lý tương tự\" — đúng là `A'`.",
      "Nhân tử trái có thể phải **lặp lại nhiều lần**: nếu chọn tiền tố quá ngắn (hoặc bên trong βᵢ vẫn còn tiền tố chung), phải nhân tử tiếp cho `A'` tạo `A''`.",
      "Nhầm `γ` với `β`: các vế phải **không** bắt đầu bằng α (`γ₁, …, γₘ`) phải giữ lại ở vế phải của `A`, **không** đưa vào `A'`.",
      "Quên `ε` trong `A'` khi một vế phải ban đầu đúng bằng `α` (vd `S → if E then S`).",
      "Khử đệ quy trái + nhân tử trái xong **vẫn có thể chưa phải LL(1)** (ví dụ `if–then–else` lồng nhau vẫn xung đột ở cột `else`)."
    ],
    ref: "Bài 7 tr.11–15"
  }, {
    title: "K4. Tập FIRST và sự lan truyền ε",
    body: "**Định nghĩa.** `FIRST(α)` là tập các ký hiệu **kết thúc** có thể đứng ở đầu một xâu suy dẫn từ α; nếu `α ⇒* ε` thì `ε ∈ FIRST(α)`.\n\n**Ba quy tắc tính FIRST(X)** (tính lặp đến khi không thêm được phần tử mới):\n1. Nếu X là ký hiệu **kết thúc**: `FIRST(X) = { X }`.\n2. Nếu có sản xuất `X → ε`: thêm `ε` vào `FIRST(X)`.\n3. Nếu `X → Y₁Y₂…Yₙ` là một sản xuất:\n   - Thêm `FIRST(Y₁) \\ {ε}` vào `FIRST(X)`.\n   - Với từng `i`: nếu `Y₁, …, Yᵢ` **đều** có `ε ∈ FIRST(Yₖ)`, thêm `FIRST(Yᵢ₊₁) \\ {ε}` vào `FIRST(X)`.\n   - Nếu **tất cả** `Y₁, …, Yₙ` đều có `ε` trong FIRST thì thêm `ε` vào `FIRST(X)`.\n\n**FIRST của xâu α = Y₁…Yₙ:** áp dụng đúng quy tắc 3 ở trên cho dãy `Y₁…Yₙ`.\n\n**Ví dụ (tr.28).** Văn phạm biểu thức đã khử đệ quy trái (`E → TE'`, `E' → +TE' | ε`, `T → FT'`, `T' → *FT' | ε`, `F → (E) | id`):\n- `FIRST(F) = {(, id}` vì hai vế phải bắt đầu bằng `(` và `id`.\n- `FIRST(T') = {*, ε}`, `FIRST(E') = {+, ε}`.\n- `FIRST(T) = FIRST(F) \\ {ε} = {(, id}` (F không rỗng được nên dừng ở F).\n- `FIRST(E) = FIRST(T) \\ {ε} = {(, id}`.\n\n**Tóm tắt.** Lấy ký hiệu kết thúc đầu tiên, trừ `ε` khi nối tiếp `FIRST(Yᵢ)`; chỉ đi tiếp sang `Yᵢ₊₁` khi mọi `Y₁…Yᵢ` trước đó đều rỗng được; chỉ thêm `ε` vào `FIRST(Y₁…Yₙ)` khi cả n ký hiệu đều rỗng được.\n\n**Tự kiểm tra:** `ch7-q05`, `ch7-q12`, `ch7-q29`.",
    pitfalls: [
      "**Slide tr.28 sai:** viết `FIRST((T)) = {(, id}` — vế phải đúng trong văn phạm là `(E)`, bắt đầu bằng ký hiệu kết thúc `(`, nên `FIRST((E)) = {(}` (không có `id`).",
      "**Slide tr.24 thiếu/nhầm 3 chỗ:** (a) ghi \"thêm `FIRST(Y₁)`\" mà quên trừ `ε`; (b) ghi lẫn chỉ số `Yᵢ₊₁` với `FIRST(Y₁)…FIRST(Yⱼ)` chứa `ε`; (c) quên quy tắc thêm `ε` khi **mọi** `Y₁…Yₙ` đều rỗng được.",
      "Gặp `Y₁` chứa `ε` nhưng `Y₂` không rỗng được: chỉ được truyền tiếp tới `Y₂`, không được lấy tiếp `FIRST(Y₃)`."
    ],
    ref: "Bài 7 tr.24, 28"
  }, {
    title: "K5. Tập FOLLOW",
    body: "**Định nghĩa.** Với ký hiệu **không kết thúc** A, `FOLLOW(A)` là tập các ký hiệu **kết thúc** (có thể gồm `$`) xuất hiện **ngay bên phải** A trong một dạng câu suy dẫn từ ký hiệu đầu S: `S ⇒* α A a β`.\n\n**Ba quy tắc tính FOLLOW** (lặp đến khi cố định):\n1. Đưa `$` (ký hiệu kết thúc xâu vào EOF) vào `FOLLOW(S)` với S là ký hiệu đầu.\n2. Nếu có sản xuất `A → α B β`: mọi ký hiệu trong `FIRST(β) \\ {ε}` thuộc `FOLLOW(B)`.\n3. Nếu có sản xuất `A → α B`, **hoặc** `A → α B β` với `ε ∈ FIRST(β)`: mọi ký hiệu trong `FOLLOW(A)` đều thuộc `FOLLOW(B)`.\n\n**Ví dụ (tr.28).** Tiếp tục văn phạm biểu thức:\n- `FOLLOW(E) = {$, )}` (`$` do E là ký hiệu đầu; `)` do `F → ( E )`).\n- Từ `E → T E'` (`E'` ở cuối): `FOLLOW(E) ⊆ FOLLOW(E')` ⇒ `FOLLOW(E') = {$, )}`.\n- Từ `E → T E'` và `E' → + T E'`: trước `E'` là `T`, `FIRST(E') = {+, ε}` có `ε`, nên `FOLLOW(T) = (FIRST(E')\\{ε}) ∪ FOLLOW(E) ∪ FOLLOW(E') = {+, $, )}`.\n- Từ `T → F T'`: `FOLLOW(T') = FOLLOW(T) = {+, $, )}`; `FOLLOW(F) = (FIRST(T')\\{ε}) ∪ FOLLOW(T) = {*, +, $, )}`.\n\n**Tóm tắt.** FOLLOW chỉ tính cho ký hiệu không kết thúc, **không bao giờ chứa `ε`**, luôn có `$` trong `FOLLOW(S)`, và dùng quy tắc 3 lan từ vế trái sang B khi B ở cuối hoặc phần β sau B rỗng được.\n\n**Tự kiểm tra:** `ch7-q13`, `ch7-q23`.",
    pitfalls: [
      "**Slide tr.25 sai 2 chỗ:** (1) viết `FOLLOW(S)` chứa `ε (EOF)` — phải là `$` (EOF), `FOLLOW` **không bao giờ** chứa `ε`; (2) quy tắc 3 viết \"`FOLLOW(B)` chứa mọi ký hiệu của `FOLLOW(A)` và `$` (hoặc `ε`)\" — `$` chỉ vào `FOLLOW(B)` nếu `$ ∈ FOLLOW(A)` (không tự động thêm `$` vào mọi ký hiệu), và tuyệt đối không thêm `ε`.",
      "Quên trừ `ε` khỏi `FIRST(β)` ở quy tắc 2.",
      "Quên áp dụng quy tắc 3 khi `β` không rỗng hẳn nhưng **rỗng được** (`ε ∈ FIRST(β)`)."
    ],
    ref: "Bài 7 tr.25, 28"
  }, {
    title: "K6. Bảng phân tích cú pháp M (6 bước)",
    body: "**Cấu trúc bảng M[X, a] (tr.18–19):**\n- **Hàng**: ký hiệu ở đỉnh stack `X` (các ký hiệu không kết thúc, các ký hiệu kết thúc, và `#`).\n- **Cột**: ký hiệu đang xét `a` trên xâu vào (các ký hiệu kết thúc và `$`).\n- **Ý nghĩa ô**: `M[X, a]` chỉ ra hành động duy nhất khi đỉnh stack là `X` và token xem trước là `a`.\n\n**Giải thuật 6 bước dựng bảng M (tr.22):**\n1. Với mỗi sản xuất `A → α`, thực hiện bước 2 và 3.\n2. Với mỗi ký hiệu kết thúc `a ∈ FIRST(α)`, thêm `A → α` vào `M[A, a]`.\n3. Nếu `ε ∈ FIRST(α)`, thêm `A → α` vào `M[A, b]` với mọi `b ∈ FOLLOW(A)` (kể cả `$` nếu `$ ∈ FOLLOW(A)`).\n4. Với mỗi ký hiệu kết thúc `a`, đặt `M[a, a] = Push` (khớp và lấy khỏi stack).\n5. Đặt `M[#, $] = Accept` (nhận).\n6. Các ô còn lại đánh dấu `Error` (lỗi).\n\n**Ví dụ đầy đủ bảng M biểu thức (tr.29, đã bổ sung ô bị đám mây che):**\n```\n      +          *          (          )          id         $\nE                           E → TE'               E → TE'\nE'    E' → +TE'                        E' → ε                E' → ε\nT                           T → FT'               T → FT'\nT'    T' → ε     T' → *FT'             T' → ε                T' → ε\nF                           F → (E)               F → id\n```\n(Thêm hàng kết thúc `M[a, a] = Push`, `M[#, $] = Accept`, còn lại `Error`.)\n\n**Ô lỗi và ô xung đột:** Ô `Error` cho biết thông báo lỗi theo mẫu tr.21: ví dụ gặp `M[S, b] = Error` nghĩa là \"không thể suy dẫn ra xâu bắt đầu bởi `b` từ `S`\". Nếu có ô chứa **≥ 2 sản xuất**, văn phạm **không phải LL(1)**.\n\n**Tóm tắt.** Hàng là đỉnh stack, cột là token đang xét; `A → α` điền theo `FIRST(α)`, nếu `α ⇒* ε` thì điền thêm theo `FOLLOW(A)`; ô có ≥ 2 sản xuất là xung đột (không LL(1)).\n\n**Tự kiểm tra:** `ch7-q04`, `ch7-q14`, `ch7-q15`.",
    pitfalls: [
      "**Slide tr.29** có đám mây che mất tên cột và ô `M[E, id]`; bằng `FIRST(TE') = {(, id}`, ô `M[E, id]` chính là `E → TE'` (bảng trên đã điền đầy đủ).",
      "Hay nhầm đảo hàng và cột của bảng `M[đỉnh_stack, token_vào]`.",
      "Với sản xuất `A → ε` (hoặc `α ⇒* ε`): điền vào các cột thuộc `FOLLOW(A)` (gồm cả `$` nếu có), **không** tạo \"cột ε\" và không điền vào mọi ô trống.",
      "Khi một ô có 2 sản xuất: **không** tự ý chọn sản xuất đầu hay quay lui — theo mô hình LL(1), bảng không đơn trị nghĩa là văn phạm **không LL(1)**.",
      "Một ô chứa **cùng một** sản xuất được điền hai lần (vd `A → S` vào cột `y` vì `y ∈ FIRST(S)` và vì `y ∈ FOLLOW(A)`) **không** phải xung đột; xung đột là ô có ≥ 2 sản xuất **khác nhau**.",
      "`FIRST(A) ∩ FOLLOW(A) ≠ ∅` chỉ gây xung đột khi `A` rỗng được; nếu `A` không có đường suy dẫn ra ε thì `FOLLOW(A)` không dùng khi điền hàng `A`."
    ],
    ref: "Bài 7 tr.18–22, 29"
  }, {
    title: "K7. Hoạt động của bộ phân tích và cách ghi vết",
    body: "**Cấu hình ban đầu:** Stack chứa `S #` (đỉnh `S` ở **bên trái**, đáy `#` ở **bên phải**); băng vào chứa `w $`.\n\n**Ba trường hợp hoạt động tại mỗi bước (tr.27):**\n1. **Đỉnh stack là `#` và đầu đọc là `$`**: dừng và **đoán nhận** (`nhận` / `Accept`).\n2. **Đỉnh stack là ký hiệu kết thúc `X` và `X = a`** (với `a ≠ $`): **lấy `X` ra** khỏi đỉnh stack và dịch đầu đọc sang ký hiệu kế tiếp. Slide gọi thao tác này là **`push`**.\n3. **Đỉnh stack là ký hiệu không kết thúc `X`**: tra `M[X, a]`: nếu có sản xuất `X → Y₁…Yₖ`, bỏ `X` khỏi đỉnh và đẩy `Y₁…Yₖ` vào sao cho **`Y₁` nằm ở đỉnh** (bên trái); nếu `X → ε` thì chỉ bỏ `X` khỏi stack. Nếu ô là `Error` (hoặc ở trường hợp 2 mà `X ≠ a`): báo lỗi tại ô `M[X, a]`.\n\n**Ví dụ vết** `id * id` **(tr.30, 11 bước):**\n```\nBước | Stack        | Xâu vào   | Hành động kế tiếp\n  1  | E #          | id * id $ | E → T E'\n  2  | T E' #       | id * id $ | T → F T'\n  3  | F T' E' #    | id * id $ | F → id\n  4  | id T' E' #   | id * id $ | push (lấy id)\n  5  | T' E' #      | * id $    | T' → * F T'\n  6  | * F T' E' #  | * id $    | push (lấy *)\n  7  | F T' E' #    | id $      | F → id\n  8  | id T' E' #   | id $      | push (lấy id)\n  9  | T' E' #      | $         | T' → ε\n 10  | E' #         | $         | E' → ε\n 11  | #            | $         | nhận\n```\n\n**Tóm tắt.** Đỉnh stack bên trái; thay `X` bằng vế phải giữ nguyên thứ tự trái-sang-phải; `push` trong slide nghĩa là khớp ký hiệu kết thúc và **lấy ra**; chỉ `nhận` khi stack còn `#` và xâu vào còn `$`.\n\n**Tự kiểm tra:** `ch7-q06`, `ch7-q16`, `ch7-q17`.",
    pitfalls: [
      "Chữ **`push`** trong slide (tr.19, 22, 23, 27, 30) ngược với nghĩa thông thường của cấu trúc dữ liệu stack: ở đây nó có nghĩa là **khớp rồi lấy ra (pop)** và dịch đầu đọc trên xâu vào.",
      "Đẩy vế phải **ngược thứ tự** (vd thay `T'` bằng `* F T'` lại viết `T' F * E' #`): sai thứ tự khớp! Ký hiệu đầu tiên của vế phải phải nằm ở **đỉnh stack** (bên trái).",
      "Quên phần stack bên dưới khi thay thế (vd thay `T'` trong `T' E' #` lại làm mất `E'`).",
      "Chỉ mới đọc hết xâu (`$`) mà stack vẫn còn ký hiệu khác `#` (vd còn `b #`): **chưa** nhận mà báo lỗi tại `M[b, $]`."
    ],
    ref: "Bài 7 tr.19, 23, 26–27, 30"
  }],

  questions: [
  /* ======================= MỨC 1 – NHỚ (6) ======================= */
  {
    id: "ch7-q01", type: "single", level: 1, tags: ["tien-dinh", "ll-k"],
    stem: "Trong tên gọi **LL(1)**, hai chữ `L` và số `1` lần lượt có nghĩa là gì?",
    options: [
      { id: "a", text: "`L` thứ nhất: đọc xâu vào từ trái sang phải; `L` thứ hai: cho suy dẫn trái; `1`: số token xem trước", why: "Đúng theo trang 4: left-to-right, leftmost derivation, và k = 1 token xem trước." },
      { id: "b", text: "`L` thứ nhất: đọc trái sang phải; `L` thứ hai: đệ quy trái (left recursion); `1`: số token xem trước", why: "Sai ở `L` thứ hai: LL(1) thực chất **cấm** đệ quy trái, `L` thứ hai là suy dẫn trái." },
      { id: "c", text: "`L` thứ nhất: đọc trái sang phải; `L` thứ hai: suy dẫn trái; `1`: số lần được phép quay lui", why: "Phân tích tiền định **không quay lui**; số k là số token xem trước để chọn sản xuất." },
      { id: "d", text: "`L` thứ nhất: phân tích từ dưới lên (LR); `L` thứ hai: suy dẫn trái; `1`: số sản xuất tối đa của mỗi vế trái", why: "LL là phân tích **trên xuống**, không phải LR; `1` cũng không phải số sản xuất." }
    ],
    answer: ["a"],
    explanation: "LL(k): đọc từ trái sang phải (left-to-right), trả ra suy dẫn trái (leftmost derivation), xem trước k token để chọn vế phải. Thực tế thường dùng LL(1).",
    ref: "Bài 7 tr.4"
  }, {
    id: "ch7-q02", type: "multi", level: 1, partial: true, tags: ["tien-dinh"],
    stem: "Chọn **tất cả** các thành phần cơ bản của một bộ phân tích cú pháp tiền định.",
    options: [
      { id: "a", text: "Stack (chứa các ký hiệu văn phạm, đáy `#`)", why: "Đúng: thay thế cho stack D2 của bộ phân tích quay lui." },
      { id: "b", text: "Bảng phân tích cú pháp `M`", why: "Đúng: lưu quyết định ứng với (đỉnh stack, ký hiệu đang xét)." },
      { id: "c", text: "Băng vào (chứa xâu vào kết thúc bởi `$`)", why: "Đúng: cung cấp dòng ký hiệu/token đầu vào." },
      { id: "d", text: "Chương trình phân tích", why: "Đúng: điều khiển vòng lặp tra bảng, khớp ký hiệu, báo nhận/lỗi." },
      { id: "e", text: "Cây lưu lịch sử lựa chọn để quay lui khi gặp lỗi", why: "Sai: bộ phân tích tiền định **không quay lui** nên không lưu trạng thái để thử lại." },
      { id: "f", text: "Ôtômat hữu hạn đơn định (DFA)", why: "Sai: DFA dùng cho bộ phân tích từ vựng (scanner), không phải thành phần của bộ phân tích cú pháp LL(1)." }
    ],
    answer: ["a", "b", "c", "d"],
    explanation: "Theo trang 16 và 26, bộ phân tích tiền định gồm 4 thành phần cơ bản: **Stack**, **Bảng phân tích**, **Băng vào**, và **Chương trình phân tích**.",
    ref: "Bài 7 tr.16, 26"
  }, {
    id: "ch7-q03", type: "multi", level: 1, partial: true, tags: ["tien-dinh", "khu-de-quy-trai", "nhan-tu-trai"],
    stem: "Để xây dựng được bộ phân tích cú pháp tiền định LL(1), văn phạm cần thỏa mãn những điều kiện nào (theo slide trang 5)?",
    options: [
      { id: "a", text: "Không có đệ quy trái (tránh lặp vô hạn)", why: "Đúng: đệ quy trái làm bộ phân tích trên xuống thay thế mãi mà không đọc token nào." },
      { id: "b", text: "Không có hai vế phải của cùng một vế trái có tiền tố chung", why: "Đúng: nhìn trước 1 token không thể phân biệt hai vế có cùng tiền tố đầu." },
      { id: "c", text: "Không được chứa sản xuất `ε`", why: "Sai: LL(1) **vẫn cho phép** sản xuất `ε` (ví dụ văn phạm biểu thức trang 28 có `E' → ε`, `T' → ε`)." },
      { id: "d", text: "Phải là văn phạm chính quy (loại 3)", why: "Sai: LL(1) là lớp con của văn phạm **phi ngữ cảnh**, biểu diễn được ngoặc lồng nhau." }
    ],
    answer: ["a", "b"],
    explanation: "Hai điều kiện bắt buộc nêu ở trang 5 là **không đệ quy trái** và **không có tiền tố chung**. Tuy nhiên đó mới là điều kiện cần; điều kiện đầy đủ dùng FIRST/FOLLOW học ở Bài 8.",
    ref: "Bài 7 tr.5"
  }, {
    id: "ch7-q04", type: "single", level: 1, tags: ["bang-phan-tich"],
    stem: "Trong bảng phân tích `M[X, a]` và quy ước ghi vết của slide, phát biểu nào **đúng**?",
    options: [
      { id: "a", text: "Hàng là ký hiệu ở đỉnh stack `X`, cột là ký hiệu đang xét `a` trên xâu vào; `#` là đáy stack, `$` là EOF", why: "Đúng theo trang 18–20, 29." },
      { id: "b", text: "Hàng là ký hiệu đang xét `a`, cột là ký hiệu đỉnh stack `X`; `#` là đáy stack, `$` là EOF", why: "Sai: đã đảo ngược hàng và cột của bảng `M[X, a]`." },
      { id: "c", text: "Hàng là đỉnh stack `X`, cột là ký hiệu đang xét `a`; `$` là đáy stack, `#` là EOF", why: "Sai: đảo ngược vai trò `#` và `$` (chỉ hình minh hoạ tr.16 vẽ `$` làm đáy, còn toàn bộ bảng và vết đều dùng `#` là đáy, `$` là EOF)." },
      { id: "d", text: "Hàng chỉ gồm ký hiệu kết thúc, cột chỉ gồm ký hiệu không kết thúc", why: "Sai hoàn toàn: cột luôn là ký hiệu kết thúc (và `$`) trên xâu vào." }
    ],
    answer: ["a"],
    explanation: "Theo trang 18–19: đầu dòng là ký hiệu đỉnh stack `X`, cột là ký hiệu đang xét `a` trên xâu vào; `#` đánh dấu đáy stack và `$` biểu diễn EOF.",
    ref: "Bài 7 tr.18–20"
  }, {
    id: "ch7-q05", type: "single", level: 1, tags: ["first", "follow", "epsilon"],
    stem: "So sánh định nghĩa và tính chất của **FIRST** và **FOLLOW**, phát biểu nào **đúng**?",
    options: [
      { id: "a", text: "`FIRST(X)` là tập ký hiệu kết thúc đầu tiên sinh được từ `X` (có thể chứa `ε`); `FOLLOW(A)` là tập ký hiệu kết thúc đứng ngay sau `A` trong một dạng câu (không bao giờ chứa `ε`)", why: "Đúng: `ε` có thể thuộc `FIRST` nếu `X ⇒* ε`, nhưng `FOLLOW` chỉ chứa ký hiệu kết thúc thật hoặc `$`." },
      { id: "b", text: "`FIRST(X)` là tập ký hiệu đứng ngay sau `X`; `FOLLOW(A)` là tập ký hiệu đầu tiên sinh từ `A`", why: "Sai: đảo ngược hai định nghĩa." },
      { id: "c", text: "Cả `FIRST(X)` và `FOLLOW(A)` đều có thể chứa `ε` (ví dụ `FOLLOW(S)` chứa `ε` làm EOF)", why: "Sai: đây là lỗi nhầm của slide tr.25; `FOLLOW(S)` chứa `$` (EOF), **không** chứa `ε`." },
      { id: "d", text: "`FIRST` chỉ định nghĩa cho ký hiệu không kết thúc, `FOLLOW` định nghĩa cho cả hai", why: "Ngược lại: `FIRST(X)` tính cho cả ký hiệu kết thúc và không kết thúc; `FOLLOW(A)` chỉ định nghĩa cho ký hiệu không kết thúc." }
    ],
    answer: ["a"],
    explanation: "`FIRST(X)` gồm ký hiệu kết thúc đứng đầu xâu sinh từ `X` (thêm `ε` nếu `X ⇒* ε`). `FOLLOW(A)` gồm ký hiệu kết thúc (và `$`) có thể đứng ngay sau `A`, không bao giờ chứa `ε`.",
    ref: "Bài 7 tr.24–25"
  }, {
    id: "ch7-q06", type: "table", level: 1, mode: "text", tags: ["vet-phan-tich"],
    stem: "Ghép mỗi tình huống `(đỉnh stack X, ký hiệu vào a)` với hành động tương ứng của bộ phân tích tiền định. Gõ mã:\n`THAY` = thay `X` bằng vế phải trong `M[X, a]`; `PUSH` = khớp và lấy `X` ra, dịch đầu đọc; `NHAN` = dừng và đoán nhận xâu; `LOI` = báo lỗi cú pháp.",
    corner: "(X, a)", cols: ["Hành động"],
    rows: [
      "(A, a) với A không kết thúc, M[A, a] có sản xuất",
      "(a, a) với a kết thúc (a ≠ $)",
      "(#, $) (đáy stack và cuối xâu)",
      "(A, a) với M[A, a] trống (Error)",
      "(a, b) với a, b kết thúc và a ≠ b"
    ],
    answer: { "0|0": "THAY", "1|0": "PUSH", "2|0": "NHAN", "3|0": "LOI", "4|0": "LOI" },
    explanation: "Ba trường hợp (tr.18–19, 27): `(#, $)` → nhận; `(a, a)` → `push` (lấy `a` ra và dịch đầu đọc); `(A, a)` tra `M[A, a]` → thay hoặc báo lỗi; `(a, b)` với `a ≠ b` → báo lỗi vì không khớp.",
    ref: "Bài 7 tr.18–19, 27"
  },

  /* ======================= MỨC 2 – HIỂU (12) ======================= */
  {
    id: "ch7-q07", type: "single", level: 2, tags: ["tien-dinh"],
    stem: "Với văn phạm `S → aSb | c` (trang 2–3), vì sao bộ phân tích tiền định **không cần quay lui** khi đứng ở nút `S`?",
    options: [
      { id: "a", text: "Vì hai vế phải `aSb` và `c` bắt đầu bằng hai ký hiệu kết thúc khác nhau (`a` và `c`), nhìn trước 1 ký hiệu là chọn được ngay", why: "Đúng: thấy `a` chắc chắn chọn `S → aSb`, thấy `c` chắc chắn chọn `S → c`, thấy ký hiệu khác thì báo lỗi ngay." },
      { id: "b", text: "Vì văn phạm chỉ có một ký hiệu không kết thúc `S`", why: "Số ký hiệu không kết thúc ít không giúp tránh quay lui; ví dụ `S → aSb | aSc` chỉ có `S` nhưng vẫn không chọn được ngay." },
      { id: "c", text: "Vì văn phạm không có sản xuất `ε`", why: "Không có `ε` chưa đủ (vd `S → ab | ac` không có `ε` vẫn đụng tiền tố chung), và văn phạm có `ε` vẫn có thể LL(1)." },
      { id: "d", text: "Vì bộ phân tích thử cả hai vế phải song song", why: "Bộ phân tích tiền định chỉ chọn **duy nhất một** nhánh nhờ bảng `M` và ký hiệu xem trước." }
    ],
    answer: ["a"],
    explanation: "Câu hỏi then chốt ở trang 3: \"Cho ký hiệu không kết thúc A và ký hiệu xem trước t, sản xuất nào của A chắc chắn sinh ra một xâu bắt đầu bởi t?\" Với `S → aSb | c`, tập ký hiệu đầu là `{a}` và `{c}` rời nhau nên nhìn 1 ký hiệu là đủ.",
    ref: "Bài 7 tr.2–3"
  }, {
    id: "ch7-q08", type: "single", level: 2, tags: ["de-quy", "khu-de-quy-trai"],
    stem: "Nếu dùng bộ phân tích trên xuống trên văn phạm có luật `E → E + T`, điều gì xảy ra khi gặp đỉnh stack là `E`?",
    options: [
      { id: "a", text: "Bộ phân tích thay `E` bằng `E + T`, đỉnh stack lại là `E` trong khi chưa đọc thêm ký hiệu nào trên xâu vào → **lặp vô hạn**", why: "Đúng: con trỏ băng vào đứng yên, stack cứ phình ra `E + T + T + ...`." },
      { id: "b", text: "Bộ phân tích tự động chuyển sang áp dụng quy tắc cho `T` sau khi thử 1 lần", why: "Bộ phân tích tiền định không quay lui và không tự đổi luật." },
      { id: "c", text: "Bộ phân tích vẫn hoạt động bình thường nhưng sinh cây lệch phải", why: "Chỉ phân tích từ dưới lên mới xử lý tự nhiên được đệ quy trái; phân tích trên xuống bị lặp vô hạn." },
      { id: "d", text: "Bộ phân tích đọc tiếp token `+` trước rồi mới thay `E`", why: "Chỉ khớp và dịch đầu đọc khi đỉnh stack là ký hiệu kết thúc." }
    ],
    answer: ["a"],
    explanation: "Trang 5–6: văn phạm đệ quy trái làm bộ phân tích trên xuống cứ thay `E` bằng `E + T` mãi mà không tiêu thụ token nào, dẫn đến lặp vô hạn.",
    ref: "Bài 7 tr.5–6"
  }, {
    id: "ch7-q09", type: "multi", level: 2, partial: true, tags: ["de-quy"],
    stem: "Chọn **tất cả** các phát biểu và ví dụ **đúng** về văn phạm đệ quy trái (theo định nghĩa trang 6, 8).",
    options: [
      { id: "a", text: "Văn phạm `A → A a | b` là đệ quy trái trực tiếp", why: "Đúng: chỉ cần 1 bước `A ⇒ A a`." },
      { id: "b", text: "Văn phạm `A → B x | m`, `B → A y | z` là đệ quy trái gián tiếp", why: "Đúng: `A ⇒ B x ⇒ A y x` (2 bước, không có luật trực tiếp `A → Aα`)." },
      { id: "c", text: "Định nghĩa chính xác của đệ quy trái là tồn tại `A` sao cho `A ⇒⁺ Aα` (ít nhất 1 bước suy dẫn)", why: "Đúng: bắt lỗi slide tr.6 viết `⇒*` (0 bước thì ký hiệu nào cũng thoả `A ⇒* A`)." },
      { id: "d", text: "Văn phạm `A → x A | y` là đệ quy trái vì có `A` ở vế phải", why: "Sai: `A` nằm ở **cuối** vế phải (đệ quy **phải**), không gây lặp vô hạn cho phân tích trên xuống." },
      { id: "e", text: "Chỉ cần kiểm tra không có luật dạng `A → Aα` là kết luận được văn phạm không đệ quy trái", why: "Sai: bỏ sót đệ quy trái **gián tiếp** (như `A → Bx, B → Ay`) và đệ quy trái **ẩn qua ε**." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Đệ quy trái nghĩa là `A ⇒⁺ Aα` (≥ 1 bước), gồm trực tiếp (1 bước) và gián tiếp (≥ 2 bước). `A → xA` là đệ quy phải.",
    ref: "Bài 7 tr.6, 8"
  }, {
    id: "ch7-q10", type: "single", level: 2, tags: ["nhan-tu-trai"],
    stem: "Cho hai sản xuất ở trang 11: `E → T + E | T` và `T → int | int * T | ( E )`. Vì sao bộ phân tích LL(1) không chọn được sản xuất ngay dù văn phạm **không đệ quy trái**?",
    options: [
      { id: "a", text: "Vì mỗi ký hiệu không kết thúc có hai vế phải chung tiền tố đầu (`T` ở `E`; `int` ở `T`), nhìn 1 token đầu chưa phân biệt được", why: "Đúng: thấy `int` không biết là `int` đứng một mình hay `int * T`, nên cũng không biết `E` là `T` hay `T + E`." },
      { id: "b", text: "Vì `T → int * T` là đệ quy trái", why: "Sai: `T` nằm ở cuối (`int * T`), đó là đệ quy phải." },
      { id: "c", text: "Vì văn phạm thiếu sản xuất `ε`", why: "Thiếu `ε` không phải nguyên nhân; ngược lại, nhân tử trái sẽ sinh ra `ε` ở `E'` và `T'`." },
      { id: "d", text: "Vì `( E )` tạo ra đệ quy giữa", why: "Đệ quy giữa `(` ... `)` không gây xung đột tiền tố vì `(` khác hẳn `int`." }
    ],
    answer: ["a"],
    explanation: "Không đệ quy trái mới đáp ứng điều kiện 1; văn phạm trang 11 vi phạm điều kiện 2 (**tiền tố chung**) ở cả `E` (chung `T`) và `T` (chung `int`), nên cần **nhân tử trái**.",
    ref: "Bài 7 tr.11"
  }, {
    id: "ch7-q11", type: "table", level: 2, mode: "set", tags: ["nhan-tu-trai"],
    stem: "Theo mẫu giải thuật nhân tử trái trang 14: `A → αβ₁ | … | αβₙ | γ₁ | … | γₘ`, áp dụng cho `A → abC | abd | e` (1 bước).\nĐiền các thành phần tương ứng: α là **một xâu**, viết liền các ký hiệu, ví dụ `xyz`. Với β và γ, liệt kê các xâu cách nhau bởi dấu phẩy, ví dụ `{xy, z}`. Dùng `ε` nếu là xâu rỗng.",
    lookup: ["ch07-nhan-tu"],
    corner: "Thành phần", cols: ["Giá trị"],
    rows: ["Tiền tố chung dài nhất α", "Các phần đuôi βᵢ", "Các nhánh không chung tiền tố γⱼ"],
    answer: { "0|0": "ab", "1|0": "{C, d}", "2|0": "{e}" },
    placeholder: { "0|0": "xyz", "1|0": "{xy, z}", "2|0": "{xy, z}" },
    explanation: "Hai nhánh `abC` và `abd` có tiền tố chung dài nhất là `α = ab` (chọn `a` thôi thì chưa dài nhất), phần còn lại là `β₁ = C`, `β₂ = d`. Nhánh `e` không bắt đầu bằng `ab` nên `γ₁ = e` (giữ ở `A → abA' | e`, không đưa vào `A'`).",
    ref: "Bài 7 tr.14"
  }, {
    id: "ch7-q12", type: "table", level: 2, mode: "set", tags: ["first", "epsilon"],
    stem: "Cho văn phạm trang 28:\n```\nE  → T E'\nE' → + T E' | ε\nT  → F T'\nT' → * F T' | ε\nF  → ( E ) | id\n```\nBiết `FIRST(F) = {(, id}`, `FIRST(T) = {(, id}`, `FIRST(E') = {+, ε}`, `FIRST(T') = {*, ε}`. Hãy tính `FIRST` cho 4 vế phải / ký hiệu dưới đây (dạng `{a, b}`, dùng `ε` nếu có).",
    corner: "Biểu thức", cols: ["FIRST"],
    rows: ["+ T E'", "( E )", "T E'", "T'"],
    answer: { "0|0": "{+}", "1|0": "{(}", "2|0": "{(, id}", "3|0": "{*, ε}" },
    explanation: "- `FIRST(+ T E') = {+}` (bắt đầu bằng kết thúc `+`).\n- `FIRST(( E )) = {(}` (bắt đầu bằng kết thúc `(`; **chú ý lỗi slide tr.28** viết nhầm `FIRST((T)) = {(, id}`).\n- `FIRST(T E')`: `T` không chứa `ε` nên chỉ lấy `FIRST(T) = {(, id}` (không lấy `+` hay `ε` của `E'`).\n- `FIRST(T') = {*, ε}`.",
    ref: "Bài 7 tr.24, 28"
  }, {
    id: "ch7-q13", type: "single", level: 2, tags: ["follow"],
    stem: "Cho văn phạm biểu thức trang 28 (ký hiệu bắt đầu `E`):\n```\nE  → T E'\nE' → + T E' | ε\nT  → F T'\nT' → * F T' | ε\nF  → ( E ) | id\n```\nBiết `FIRST(T') = {*, ε}` và `FOLLOW(T) = FOLLOW(T') = {+, ), $}`. Tính `FOLLOW(F)`?",
    options: [
      { id: "a", text: "`{*, +, ), $}`", why: "Đúng: từ `T → F T'`, quy tắc 2 thêm `FIRST(T')\\{ε} = {*}`; vì `ε ∈ FIRST(T')`, quy tắc 3 thêm `FOLLOW(T) = {+, ), $}`." },
      { id: "b", text: "`{*, ε, +, ), $}`", why: "Sai: quên loại `ε` khỏi `FIRST(T')`; `FOLLOW` không bao giờ chứa `ε`." },
      { id: "c", text: "`{*}`", why: "Sai: quên quy tắc 3 khi `T'` rỗng được (`ε ∈ FIRST(T')`), bỏ sót `FOLLOW(T)`." },
      { id: "d", text: "`{*, $}`", why: "Sai: thiếu `+` và `)` từ `FOLLOW(T)` (lỗi lấy `$` theo thói quen thay vì chép đủ `FOLLOW(T)`)." }
    ],
    answer: ["a"],
    explanation: "Áp dụng cho `T → F T'` (dạng `A → α B β` với `B = F`, `β = T'`):\n- Quy tắc 2: thêm `FIRST(T') \\ {ε} = {*}`.\n- Quy tắc 3: vì `ε ∈ FIRST(T')`, thêm toàn bộ `FOLLOW(T) = {+, ), $}`.\nKết quả: `{*, +, ), $}`.",
    ref: "Bài 7 tr.25, 28"
  }, {
    id: "ch7-q14", type: "single", level: 2, tags: ["bang-phan-tich"],
    stem: "Tra bảng phân tích của văn phạm `S → aSb | c` (trang 20–21): khi đỉnh stack là `S` và ký hiệu đang xét trên xâu vào là `b`, bộ phân tích làm gì?",
    images: ["ch07-bang-asb"],
    options: [
      { id: "a", text: "Gặp ô `Error`, gọi thủ tục thông báo lỗi: \"Không thể suy dẫn ra xâu bắt đầu bởi `b` từ `S`\"", why: "Đúng theo trang 20–21: ô `M[S, b]` trống (`Error`)." },
      { id: "b", text: "Áp dụng `S → aSb` vì đó là sản xuất đầu tiên", why: "Sai: `b ∉ FIRST(aSb)` và không có bảng nào cho chọn bừa sản xuất." },
      { id: "c", text: "Thực hiện `push` để bỏ `b` khỏi xâu vào rồi xét ký hiệu tiếp theo", why: "Sai: `push` chỉ xảy ra tại `M[b, b]` khi đỉnh stack cũng là `b`." },
      { id: "d", text: "Thử áp dụng `S → c`, nếu không khớp thì quay lui", why: "Sai: bộ phân tích tiền định không quay lui." }
    ],
    answer: ["a"],
    explanation: "Mọi xâu sinh từ `S` chỉ có thể bắt đầu bằng `a` hoặc `c`, nên `M[S, b]` là ô `Error` và báo đúng nguyên nhân tại `(S, b)`.",
    ref: "Bài 7 tr.20–21"
  }, {
    id: "ch7-q15", type: "multi", level: 2, partial: true, tags: ["bang-phan-tich", "epsilon", "follow"],
    stem: "Theo bước 3 của giải thuật dựng bảng trang 22, với văn phạm biểu thức trang 28–29 (`FOLLOW(E') = {), $}`), sản xuất `E' → ε` được điền vào những cột nào của hàng `E'`?",
    lookup: ["ch07-dung-bang"],
    answerImages: ["ch07-bang-bt"],
    options: [
      { id: "a", text: "Cột `)`", why: "Đúng: `) ∈ FOLLOW(E')`." },
      { id: "b", text: "Cột `$`", why: "Đúng: `$ ∈ FOLLOW(E')` (slide tr.22 nêu riêng cả `$`)." },
      { id: "c", text: "Cột `ε`", why: "Sai: bảng `M` không có cột `ε` (cột chỉ gồm ký hiệu kết thúc và `$`)." },
      { id: "d", text: "Cột `+`", why: "Sai: `+` là cột của `E' → + T E'`, không thuộc `FOLLOW(E')`." },
      { id: "e", text: "Mọi ô còn trống trên hàng `E'`", why: "Sai: các ô không thuộc `FIRST(+TE')` và không thuộc `FOLLOW(E')` (như `*`, `(`, `id`) phải là `Error`." }
    ],
    answer: ["a", "b"],
    explanation: "Bước 3 (tr.22): khi `ε ∈ FIRST(α)`, chỉ điền `A → α` vào `M[A, b]` với từng `b ∈ FOLLOW(A)` (kể cả `$`). Vì `FOLLOW(E') = {), $}`, `E' → ε` chỉ điền vào hai cột `)` và `$`.",
    ref: "Bài 7 tr.22, 29"
  }, {
    id: "ch7-q16", type: "single", level: 2, tags: ["vet-phan-tich"],
    stem: "Trong vết phân tích `id * id` ở trang 30, bước 5 có trạng thái: Stack `T' E' #`, Xâu vào `* id $`, tra bảng được `M[T', *] = T' → * F T'`. Trạng thái **Stack** ở bước 6 ngay sau đó là gì?",
    answerImages: ["ch07-vet-id-id"],
    options: [
      { id: "a", text: "`* F T' E' #`", why: "Đúng: thay `T'` ở đỉnh bằng `* F T'` giữ nguyên thứ tự (`*` lên đỉnh bên trái), và giữ nguyên `E' #` bên dưới." },
      { id: "b", text: "`T' F * E' #`", why: "Sai: đã đẩy vế phải ngược thứ tự (`T'` lên đỉnh thay vì `*`)." },
      { id: "c", text: "`* F T' #`", why: "Sai: làm mất `E'` đang chờ ở bên dưới stack." },
      { id: "d", text: "`F T' E' #`", why: "Sai: đã tự động bỏ mất `*` ngay ở bước thay sản xuất; việc lấy `*` là bước `push` tiếp theo (bước 6 → 7)." }
    ],
    answer: ["a"],
    explanation: "Quy tắc thay trên stack (tr.23, 30): lấy `T'` ở đỉnh ra, đẩy `* F T'` vào sao cho ký hiệu đầu tiên `*` nằm ở đỉnh (bên trái), phần còn lại `E' #` không đổi.",
    ref: "Bài 7 tr.23, 30"
  }, {
    id: "ch7-q17", type: "single", level: 2, tags: ["vet-phan-tich"],
    stem: "Trong bảng và vết phân tích của slide (trang 19, 23, 27, 30), hành động ghi chữ **`push`** (ví dụ `M[id, id] = Push`) có nghĩa là gì?",
    options: [
      { id: "a", text: "Khớp ký hiệu kết thúc ở đỉnh stack với ký hiệu đang xét trên xâu vào, **lấy ký hiệu đó ra khỏi stack** và dịch đầu đọc sang ký hiệu kế tiếp", why: "Đúng: trang 19, 27 nói rõ \"lấy đi ký hiệu đỉnh stack và đầu đọc chuyển sang ký hiệu tiếp theo\"." },
      { id: "b", text: "Đẩy thêm ký hiệu đang xét từ xâu vào lên đỉnh stack", why: "Sai: ngược nghĩa với mô tả của slide! Từ `push` ở đây dễ gây hiểu nhầm với thao tác đẩy vào stack." },
      { id: "c", text: "Đẩy cả vế phải sản xuất vào stack", why: "Sai: việc thay vế phải ghi tên sản xuất (vd `E → TE'`), không ghi `push`." },
      { id: "d", text: "Lưu trạng thái hiện tại vào stack để chuẩn bị quay lui", why: "Sai: bộ phân tích tiền định không quay lui." }
    ],
    answer: ["a"],
    explanation: "Đây là điểm ký hiệu đặc trưng của slide: `push` trong bảng M và cột hành động của vết thực chất nghĩa là **khớp và pop** ký hiệu kết thúc ở đỉnh stack, đồng thời dịch con trỏ băng vào.",
    ref: "Bài 7 tr.19, 27, 30"
  }, {
    id: "ch7-q18", type: "single", level: 2, tags: ["bang-phan-tich", "xung-dot-ll1"],
    stem: "Khi dựng bảng phân tích `M` cho một văn phạm, nếu có một ô `M[A, a]` chứa **từ 2 sản xuất trở lên**, ta kết luận gì?",
    options: [
      { id: "a", text: "Văn phạm **không phải LL(1)** vì bộ phân tích tiền định 1 token không chọn được duy nhất một sản xuất", why: "Đúng theo trang 18, 20: mỗi ô chỉ được quyết định **duy nhất một** hành động." },
      { id: "b", text: "Văn phạm vẫn là LL(1); khi chạy chỉ cần chọn sản xuất viết trước", why: "Sai: chọn tuỳ ý có thể làm từ chối xâu hợp lệ (trừ khi có quy ước giải quyết nhập nhằng riêng ở mức thiết kế ngôn ngữ)." },
      { id: "c", text: "Văn phạm vẫn là LL(1); nếu chọn sản xuất đầu thất bại thì quay lui sang sản xuất thứ hai", why: "Sai: quay lui không còn là phân tích tiền định LL(1)." },
      { id: "d", text: "Chỉ cần xoá bớt một sản xuất trong ô đó đi thì văn phạm trở thành LL(1)", why: "Sai: xoá sản xuất trong bảng mà không sửa văn phạm làm thay đổi ngôn ngữ đoán nhận hoặc gây sai cú pháp." }
    ],
    answer: ["a"],
    explanation: "Điều kiện để dựng được bảng phân tích LL(1) là mỗi ô `M[A, a]` chứa tối đa một sản xuất. Ô có ≥ 2 sản xuất gọi là **ô xung đột** ⇒ văn phạm không LL(1).",
    ref: "Bài 7 tr.18, 20, 22"
  },

  /* ======================= MỨC 3 – VẬN DỤNG (12) ======================= */
  {
    id: "ch7-q19", type: "cloze", level: 3, tags: ["khu-de-quy-trai", "epsilon"],
    stem: "Khử đệ quy trái cho văn phạm biểu thức logic:\n```\nB → B or C | C\nC → C and D | D\nD → not D | ( B ) | true\n```\nHoàn thành văn phạm kết quả bằng cách chọn phần điền vào các chỗ trống.",
    code: `B  → {{b1}}
B' → {{b2}}
C  → {{b3}}
C' → {{b4}}
D  → not D | ( B ) | true`,
    blanks: [
      { id: "b1", choices: ["C B'", "B' C", "C | B'", "or C B'"], answer: "C B'" },
      { id: "b2", choices: ["or C B' | ε", "or C B' | C", "or C | ε", "C B' | ε"], answer: "or C B' | ε" },
      { id: "b3", choices: ["D C'", "C' D", "and D C'", "D | C'"], answer: "D C'" },
      { id: "b4", choices: ["and D C' | ε", "and D C' | D", "and D | ε", "D C' | ε"], answer: "and D C' | ε" }
    ],
    explanation: "- Với `B → B or C | C`: `α = or C`, `β = C` ⇒ `B → C B'`, `B' → or C B' | ε`.\n- Với `C → C and D | D`: `α = and D`, `β = D` ⇒ `C → D C'`, `C' → and D C' | ε`.\n- `D` không có đệ quy trái nên giữ nguyên.",
    ref: "Bài 7 tr.7, 10"
  }, {
    id: "ch7-q20", type: "single", level: 3, tags: ["nhan-tu-trai", "epsilon"],
    stem: "Áp dụng giải thuật **nhân tử trái** (trang 14) cho văn phạm trang 11:\n```\nE → T + E | T\nT → int | int * T | ( E )\n```\nKết quả đúng là văn phạm nào?",
    lookup: ["ch07-nhan-tu"],
    options: [
      { id: "a", text: "`E → T E'`, `E' → + E | ε`, `T → int T' | ( E )`, `T' → * T | ε`", why: "Đúng: ở `E`, `α = T`, `β₁ = + E`, `β₂ = ε`; ở `T`, `α = int`, `β₁ = ε`, `β₂ = * T`, `γ = ( E )`." },
      { id: "b", text: "`E → T E'`, `E' → + E`, `T → int T' | ( E )`, `T' → * T`", why: "Sai: quên `ε` khi một vế phải đúng bằng tiền tố `α` (`T` và `int`), nên không sinh được `int` hay `int + int`." },
      { id: "c", text: "`E → T E'`, `E' → + E | ε`, `T → int T'`, `T' → * T | ( E ) | ε`", why: "Sai: đưa nhánh `γ = ( E )` (không bắt đầu bằng `int`) vào `T'`, khiến `( E )` chỉ xuất hiện sau `int`!" },
      { id: "d", text: "`E → T E'`, `E' → + E | ε`, `T → int * T' | ( E )`, `T' → T | ε`", why: "Sai: tách cả `*` vào tiền tố chung dù nhánh `int` không có `*`, làm không sinh được `int` đứng một mình." }
    ],
    answer: ["a"],
    explanation: "- `E → T + E | T` có tiền tố chung `T` (`T` viết gọn là `T · ε`) ⇒ `E → T E'`, `E' → + E | ε`.\n- `T → int | int * T | ( E )` có hai nhánh chung `int` (`int · ε` và `int * T`), nhánh `( E )` không chung tiền tố ⇒ `T → int T' | ( E )`, `T' → * T | ε`.",
    ref: "Bài 7 tr.11–14"
  }, {
    id: "ch7-q21", type: "cloze", level: 3, tags: ["nhan-tu-trai"],
    stem: "Nhân tử trái hoàn toàn văn phạm có tiền tố chung lồng nhau:\n```\nA → a b B | a b C | a D | e\n```\n(trong đó `B, C, D` là các ký hiệu không kết thúc khác nhau). Điền kết quả vào chỗ trống.",
    code: `A   → {{b1}}
A'  → {{b2}}
A'' → {{b3}}`,
    blanks: [
      { id: "b1", choices: ["a A' | e", "a b A' | a D | e", "a A'", "a b A' | e"], answer: "a A' | e" },
      { id: "b2", choices: ["b A'' | D", "b B | b C | D", "b A'' | D | e", "b A''"], answer: "b A'' | D" },
      { id: "b3", choices: ["B | C", "B | C | D", "b B | b C", "B | C | ε"], answer: "B | C" }
    ],
    explanation: "Bước 1: Ba vế `a b B`, `a b C`, `a D` có tiền tố chung dài nhất cho cả nhóm là `a`; nhánh `e` không chung nên giữ lại: `A → a A' | e`, `A' → b B | b C | D`.\nBước 2: `A'` vẫn còn hai vế chung tiền tố `b`, nên lặp lại giải thuật cho `A'`: `A' → b A'' | D`, `A'' → B | C`.",
    ref: "Bài 7 tr.14"
  }, {
    id: "ch7-q22", type: "table", level: 3, mode: "set", tags: ["first", "epsilon"],
    stem: "Cho văn phạm:\n```\nS → A B C\nA → a A | ε\nB → b | ε\nC → c\n```\nTính các tập `FIRST` dưới đây (dạng `{x, y}`, dùng `ε` hoặc `eps` cho xâu rỗng).",
    corner: "Mục", cols: ["FIRST"],
    rows: ["A", "B", "A B", "S"],
    answer: { "0|0": "{a, ε}", "1|0": "{b, ε}", "2|0": "{a, b, ε}", "3|0": "{a, b, c}" },
    explanation: "- `FIRST(A) = {a, ε}`, `FIRST(B) = {b, ε}`, `FIRST(C) = {c}`.\n- `FIRST(AB)`: vì `A` rỗng được, lấy `FIRST(A)\\{ε} ∪ FIRST(B)\\{ε} = {a, b}`; và vì cả `A` lẫn `B` đều rỗng được nên thêm `ε` ⇒ `{a, b, ε}`.\n- `FIRST(S) = FIRST(ABC)`: `A` và `B` rỗng được nên đi qua tới `C`; vì `C` **không** rỗng được (`ε ∉ FIRST(C)`), kết quả là `{a, b, c}` (không có `ε`).",
    ref: "Bài 7 tr.24"
  }, {
    id: "ch7-q23", type: "table", level: 3, mode: "set", tags: ["follow"],
    stem: "Cho văn phạm (ký hiệu bắt đầu `S`):\n```\nS → A B C\nA → a A | ε\nB → b | ε\nC → c\n```\nTính `FOLLOW` của từng ký hiệu không kết thúc (dạng `{x, y}`, dùng `$` cho EOF).",
    corner: "Ký hiệu", cols: ["FOLLOW"],
    rows: ["S", "A", "B", "C"],
    placeholder: { "0|0": "{x, y, $}", "1|0": "{x, y, $}", "2|0": "{x, y, $}", "3|0": "{x, y, $}" },
    answer: { "0|0": "{$}", "1|0": "{b, c}", "2|0": "{c}", "3|0": "{$}" },
    explanation: "- `FOLLOW(S) = {$}` (S là ký hiệu đầu, không xuất hiện ở vế phải nào).\n- `S → A B C`: sau `A` là `B C`. `FIRST(BC) = {b, c}` (vì `B` rỗng được nên có `c`, `C` không rỗng được nên dừng ở `C`) ⇒ `FOLLOW(A) = {b, c}`. Luật `A → a A` chỉ thêm `FOLLOW(A)` vào chính nó.\n- `S → A B C`: sau `B` là `C`, `FIRST(C) = {c}` ⇒ `FOLLOW(B) = {c}`.\n- `S → A B C`: `C` đứng cuối vế phải nên `FOLLOW(S) ⊆ FOLLOW(C)` ⇒ `FOLLOW(C) = {$}`.",
    ref: "Bài 7 tr.25"
  }, {
    id: "ch7-q24", type: "multi", level: 3, partial: true, tags: ["first", "follow", "epsilon"],
    stem: "Xét lại văn phạm `S → A B C`, `A → a A | ε`, `B → b | ε`, `C → c`. Chọn **tất cả** các phát biểu **đúng**.",
    options: [
      { id: "a", text: "`$ ∈ FOLLOW(S)` và `$ ∈ FOLLOW(C)`", why: "Đúng: `$ ∈ FOLLOW(S)` theo quy tắc 1, và `C` đứng cuối `S → ABC` nên `$` truyền sang `FOLLOW(C)`." },
      { id: "b", text: "`ε ∉ FOLLOW(A)` dù `A → ε` là một sản xuất", why: "Đúng: `FOLLOW` **không bao giờ** chứa `ε`." },
      { id: "c", text: "`c ∈ FOLLOW(A)` vì `B` đứng sau `A` có thể suy dẫn ra `ε`", why: "Đúng: khi `B ⇒ ε`, ký hiệu kết thúc đứng ngay sau `A` là `c` (từ `C`)." },
      { id: "d", text: "`ε ∈ FIRST(S)` vì `A` và `B` đều có sản xuất `ε`", why: "Sai: `S → A B C` chỉ sinh được `ε` nếu **cả** `A`, `B`, `C` đều rỗng được; nhưng `C → c` không rỗng được." },
      { id: "e", text: "`$ ∈ FOLLOW(A)` vì `S` là vế trái của luật `S → A B C`", why: "Sai: quy tắc 3 chỉ truyền `FOLLOW(S)` vào `FOLLOW(A)` khi phần đứng sau `A` (`BC`) rỗng được; ở đây `BC` không rỗng được." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Kiểm tra điều kiện rỗng được (`ε ∈ FIRST(...)`): `FIRST(BC)` không chứa `ε` nên `FOLLOW(S)` chỉ truyền tới `C`, không truyền tới `A` hay `B`; tương tự `FIRST(S)` không chứa `ε`.",
    ref: "Bài 7 tr.24–25"
  }, {
    id: "ch7-q25", type: "table", level: 3, mode: "text", tags: ["bang-phan-tich", "first", "follow"],
    stem: "Cho văn phạm danh sách phân cách bằng dấu phẩy (ký hiệu bắt đầu `L`, các sản xuất được đánh số 1–5):\n```\n(1) L  → E L'\n(2) L' → , E L'\n(3) L' → ε\n(4) E  → id\n(5) E  → num\n```\nĐiền bảng phân tích `M` cho 3 ký hiệu không kết thúc: gõ **số thứ tự sản xuất** (`1`, `2`, `3`, `4`, `5`) hoặc `-` nếu là ô lỗi (`Error`).",
    corner: "Đỉnh \\ Vào", cols: ["id", "num", ",", "$"],
    rows: ["L", "L'", "E"],
    answer: {
      "0|0": "1", "0|1": "1", "0|2": "-", "0|3": "-",
      "1|0": "-", "1|1": "-", "1|2": "2", "1|3": "3",
      "2|0": "4", "2|1": "5", "2|2": "-", "2|3": "-"
    },
    explanation: "- `FIRST(L) = FIRST(E) = {id, num}` ⇒ `M[L, id] = (1)`, `M[L, num] = (1)`; `M[E, id] = (4)`, `M[E, num] = (5)`.\n- `FIRST(L') = {,, ε}`, `FOLLOW(L') = FOLLOW(L) = {$}` ⇒ `M[L', ,] = (2)` và `M[L', $] = (3)`.\n- Mọi ô còn lại là `-` (`Error`). Không ô nào có ≥ 2 sản xuất nên văn phạm là LL(1).",
    ref: "Bài 7 tr.22, 29"
  }, {
    id: "ch7-q26", type: "order", level: 3, tags: ["vet-phan-tich"],
    stem: "Dùng bảng phân tích LL(1) của văn phạm `L → E L'`, `L' → , E L' | ε`, `E → id | num` (ký hiệu bắt đầu `L`), sắp xếp **9 dòng vết** khi phân tích xâu `id , num` theo đúng thứ tự thực hiện.",
    items: [
      { id: "s1", text: "`L #` | `id , num $` | `L → E L'`" },
      { id: "s2", text: "`E L' #` | `id , num $` | `E → id`" },
      { id: "s3", text: "`id L' #` | `id , num $` | `push`" },
      { id: "s4", text: "`L' #` | `, num $` | `L' → , E L'`" },
      { id: "s5", text: "`, E L' #` | `, num $` | `push`" },
      { id: "s6", text: "`E L' #` | `num $` | `E → num`" },
      { id: "s7", text: "`num L' #` | `num $` | `push`" },
      { id: "s8", text: "`L' #` | `$` | `L' → ε`" },
      { id: "s9", text: "`#` | `$` | `nhận`" }
    ],
    answerOrder: ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9"],
    explanation: "Bắt đầu từ `L #` và `id , num $`; mỗi lần đỉnh là kết thúc khớp với đầu đọc thì `push` (lấy khỏi stack và dịch đầu đọc); đến bước 8 còn `L' #` với `$` dùng `L' → ε`; bước 9 còn `(#, $)` thì `nhận`.",
    ref: "Bài 7 tr.23, 30"
  }, {
    id: "ch7-q27", type: "single", level: 3, tags: ["vet-phan-tich"],
    stem: "Dùng bảng phân tích của văn phạm `S → a S b | c` (trang 20) để chạy xâu lỗi `a a c b`. Bộ phân tích dừng và báo lỗi ở **bước nào** và **ô nào**? (Tính bước 1 là cấu hình ban đầu; mỗi lần thay sản xuất hoặc `push` là một bước.)",
    images: ["ch07-bang-asb"],
    options: [
      { id: "a", text: "Bước 8, tại ô `M[b, $]` (đã đọc hết xâu vào nhưng stack vẫn còn `b #`)", why: "Đúng: 7 bước đầu khớp được `a`, `a`, `c`, `b`; sang bước 8 đỉnh stack là `b`, đầu đọc ở `$` ⇒ `M[b, $] = Error`." },
      { id: "b", text: "Bước 9, tại ô `M[#, $]`", why: "Sai: `M[#, $]` là `Accept`, không thể đạt tới vì vẫn còn một chữ `b` trên stack." },
      { id: "c", text: "Bước 5, tại ô `M[S, c]`", why: "`M[S, c] = S → c` là hợp lệ, chưa có lỗi ở đây." },
      { id: "d", text: "Bước 7, tại ô `M[b, b]`", why: "`M[b, b] = Push` khớp được chữ `b` đầu tiên của xâu." }
    ],
    answer: ["a"],
    explanation: "Vết của `a a c b`:\n1: `S #` | `aacb$` | `S → aSb`\n2: `aSb #` | `aacb$` | `push`\n3: `Sb #` | `acb$` | `S → aSb`\n4: `aSbb #` | `acb$` | `push`\n5: `Sbb #` | `cb$` | `S → c`\n6: `cbb #` | `cb$` | `push`\n7: `bb #` | `b$` | `push`\n8: `b #` | `$` | **lỗi `M[b, $]`** (thiếu một `b`).",
    ref: "Bài 7 tr.20, 27"
  }, {
    id: "ch7-q28", type: "multi", level: 3, partial: true, tags: ["vet-phan-tich", "bang-phan-tich"],
    stem: "Dùng bảng phân tích LL(1) (trang 29) của văn phạm (ký hiệu bắt đầu `E`):\n```\nE  → T E'\nE' → + T E' | ε\nT  → F T'\nT' → * F T' | ε\nF  → ( E ) | id\n```\nChọn **tất cả** các xâu được bộ phân tích **đoán nhận**.",
    images: ["ch07-bang-bt"],
    options: [
      { id: "a", text: "`id + id * id`", why: "Đoán nhận: biểu thức hợp lệ." },
      { id: "b", text: "`( id )`", why: "Đoán nhận: `E → TE' → FT'E' → (E)T'E' → ...`, sau `)` thì `T' → ε`, `E' → ε`." },
      { id: "c", text: "`id +`", why: "Báo lỗi ở `M[T, $]` (sau `+`, cần một `T` nhưng gặp hết xâu `$`)." },
      { id: "d", text: "`id id`", why: "Báo lỗi ở `M[T', id]` (sau `id` đầu, gặp `id` thứ hai mà không có toán tử)." },
      { id: "e", text: "`( )`", why: "Báo lỗi ở `M[E, )]` (sau `(`, cần `E` nhưng gặp ngay `)`)." }
    ],
    answer: ["a", "b"],
    explanation: "Các xâu lỗi đều bị chặn ngay khi tra bảng: `id +` tại `M[T, $]`; `id id` tại `M[T', id]`; `( )` tại `M[E, )]`. Hai xâu `id + id * id` và `( id )` đều về `(#, $)`.",
    ref: "Bài 7 tr.29–30"
  }, {
    id: "ch7-q29", type: "single", level: 3, tags: ["first", "epsilon"],
    stem: "Cho sản xuất `X → A B C d`, biết `FIRST(A) = {a, ε}`, `FIRST(B) = {b, ε}`, `FIRST(C) = {c, ε}` và `d` là ký hiệu kết thúc. Tập `FIRST(A B C d)` bằng gì?",
    options: [
      { id: "a", text: "`{a, b, c, d}`", why: "Đúng: `A`, `B`, `C` đều rỗng được nên lan qua cả ba tới `d`; vì `d` kết thúc không rỗng được nên bỏ hết `ε` của `A, B, C` và không thêm `ε`." },
      { id: "b", text: "`{a, b, c, d, ε}`", why: "Sai: dù `A, B, C` rỗng được, ký hiệu cuối `d` là ký hiệu kết thúc nên `ABCd` **không** sinh ra `ε`." },
      { id: "c", text: "`{a}`", why: "Sai: dừng ngay ở `Y₁ = A` dù `A` rỗng được (và còn giữ hay bỏ `ε` sai)." },
      { id: "d", text: "`{a, b, ε}`", why: "Sai: không lan tiếp qua `B` và `C` tới `d`, đồng thời giữ nhầm `ε`." }
    ],
    answer: ["a"],
    explanation: "Quy tắc đúng (khắc phục lỗi thiếu ở slide tr.24): cộng `FIRST(Yᵢ)\\{ε}` từ trái sang phải cho đến khi gặp ký hiệu **không** rỗng được (ở đây là `d`). Vì `d` không chứa `ε`, kết quả là `{a, b, c, d}` không có `ε`.",
    ref: "Bài 7 tr.24"
  }, {
    id: "ch7-q30", type: "single", level: 3, tags: ["khu-de-quy-trai", "nhan-tu-trai"],
    stem: "Biến đổi văn phạm `A → A a | A b | c d | c e` để **không còn đệ quy trái** và **không còn tiền tố chung**. Kết quả nào đúng?",
    options: [
      { id: "a", text: "`A → c A''`, `A'' → d A' | e A'`, `A' → a A' | b A' | ε`", why: "Đúng: sau khi khử đệ quy trái được `A → c d A' | c e A'`, tiếp tục nhân tử trái tiền tố chung `c` ra `A → c A''`, `A'' → d A' | e A'`." },
      { id: "b", text: "`A → c d A' | c e A'`, `A' → a A' | b A' | ε`", why: "Chưa đủ: mới khử đệ quy trái, hai vế phải của `A` vẫn còn tiền tố chung `c` nên chưa thể chọn ngay bằng 1 token." },
      { id: "c", text: "`A → c A'`, `A' → d | e | a | b`", why: "Sai hoàn toàn: nhầm lẫn biến đổi khiến không lặp được `a, b` ở cuối (mất `cda`, `cdab`, ...)." },
      { id: "d", text: "`A → c A'' | A''`, `A'' → d A' | e A'`, `A' → a A' | b A' | ε`", why: "Sai ngôn ngữ: thêm thừa nhánh `A''` khiến văn phạm sinh được `d`, `e` không có `c` đứng đầu." }
    ],
    answer: ["a"],
    explanation: "Văn phạm cần **cả hai** biến đổi:\n1. Khử đệ quy trái: `A → c d A' | c e A'`, `A' → a A' | b A' | ε`.\n2. Nhân tử trái cho `A` (chung `c`): `A → c A''`, `A'' → d A' | e A'`.\nVăn phạm thu được vừa giữ đúng ngôn ngữ `(cd|ce)(a|b)*`, vừa là LL(1).",
    ref: "Bài 7 tr.7, 14"
  },

  /* ======================= MỨC 4 – VẬN DỤNG CAO (6) ======================= */
  {
    id: "ch7-q31", type: "scenario", level: 4, tags: ["khu-de-quy-trai", "follow", "bang-phan-tich", "vet-phan-tich"],
    stem: "Cho văn phạm biểu thức phép trừ (ký hiệu bắt đầu `E`):\n```\nE → E - T | T\nT → num | ( E )\n```\nThực hiện trọn chuỗi từ khử đệ quy trái đến phân tích xâu `num - ( num )`.",
    parts: [{
      type: "single",
      stem: "(a) Kết quả sau khi khử đệ quy trái cho `E` là?",
      options: [
        { id: "a", text: "`E → T E'`, `E' → - T E' | ε`", why: "Đúng." },
        { id: "b", text: "`E → T E'`, `E' → - T E' | T`", why: "Lỗi thiếu `ε` như slide tr.25." },
        { id: "c", text: "`E → T E'`, `E' → - T | ε`", why: "Thiếu đệ quy phải `E'`, chỉ trừ được một lần." },
        { id: "d", text: "`E → E' T`, `E' → - T E' | ε`", why: "Đặt `E'` sai vị trí." }
      ],
      answer: ["a"], explanation: "`α = - T`, `β = T` ⇒ `E → T E'`, `E' → - T E' | ε`."
    }, {
      type: "single",
      stem: "(b) `FOLLOW(E')` bằng bao nhiêu?",
      options: [
        { id: "a", text: "`{), $}`", why: "Đúng: `E' → ε` đứng cuối `E`, mà `FOLLOW(E) = {), $}` (vì `T → ( E )`)." },
        { id: "b", text: "`{$}`", why: "Thiếu `)` từ `T → ( E )`." },
        { id: "c", text: "`{-, ), $}`", why: "`-` thuộc `FIRST(E')`, không thuộc `FOLLOW(E')`." },
        { id: "d", text: "`{ε, ), $}`", why: "`FOLLOW` không chứa `ε`." }
      ],
      answer: ["a"], explanation: "`FOLLOW(E) = {), $}` ⇒ `FOLLOW(E') = FOLLOW(E) = {), $}`."
    }, {
      type: "single",
      stem: "(c) Trong bảng `M`, ô `M[E', )]` chứa sản xuất nào?",
      options: [
        { id: "a", text: "`E' → ε`", why: "Đúng: `) ∈ FOLLOW(E')` nên bước 3 điền `E' → ε`." },
        { id: "b", text: "`E' → - T E'`", why: "Chỉ điền vào cột `-`." },
        { id: "c", text: "`Error`", why: "Sai: `)` thuộc `FOLLOW(E')`." },
        { id: "d", text: "`Push`", why: "`Push` chỉ nằm ở hàng kết thúc `M[), )]`, không ở hàng `E'`." }
      ],
      answer: ["a"], explanation: "`E' → ε` được điền vào các cột thuộc `FOLLOW(E')` là `)` và `$`."
    }, {
      type: "single",
      stem: "(d) Chạy bộ phân tích cho `num - ( num )`: tại bước 11, stack còn `E' ) E' #` và phần xâu vào còn `) $`. Hành động ở bước 11 là gì?",
      options: [
        { id: "a", text: "`E' → ε` (bỏ `E'` ở đỉnh stack để lộ `)` khớp với `)` đang xét)", why: "Đúng: tra `M[E', )] = E' → ε`; sang bước 12 sẽ là `) E' #` khớp `)` bằng `push`." },
        { id: "b", text: "`push`", why: "Đỉnh stack đang là `E'` (không kết thúc), chưa phải `)`." },
        { id: "c", text: "Báo lỗi `M[E', )]`", why: "`) ∈ FOLLOW(E')` nên không lỗi." },
        { id: "d", text: "`nhận`", why: "Vẫn còn `) $` chưa đọc hết." }
      ],
      answer: ["a"], explanation: "Bước 11 dùng `M[E', )] = E' → ε`, đưa stack về `) E' #`, sau đó bước 12 mới `push` dấu `)`, bước 13 `E' → ε` ở `$`, bước 14 `nhận`."
    }],
    explanation: "Chuỗi khử đệ quy trái → `FOLLOW(E') = {), $}` → `M[E', )] = E' → ε` → ở bước 11 của `num - ( num )`, `E'` rút về `ε` khi gặp `)` đóng ngoặc.",
    ref: "Bài 7 tr.7, 22, 27"
  }, {
    id: "ch7-q32", type: "scenario", level: 4, tags: ["nhan-tu-trai", "bang-phan-tich", "xung-dot-ll1", "follow"],
    stem: "Xét văn phạm `if–then–else` sau khi đã nhân tử trái (trang 15, viết tắt `i` = `if`, `t` = `then`, `e` = `else`, `a` = câu lệnh đơn, `b` = điều kiện; ký hiệu bắt đầu `S`):\n```\nS  → i E t S S' | a\nS' → e S | ε\nE  → b\n```\nĐối chiếu thêm đoạn code thực hành `2_Parser/parser_a1bbf2_80pts.c`:\n```c\nvoid compileIfSt(void) {\n  eat(KW_IF); compileCondition(); eat(KW_THEN);\n  compileStatement();\n  if (lookAhead->tokenType == KW_ELSE) compileElseSt();\n}\n```",
    parts: [{
      type: "single",
      stem: "(a) `FOLLOW(S')` bằng bao nhiêu?",
      options: [
        { id: "a", text: "`{e, $}`", why: "Đúng: `S' → ε` nằm cuối `S`, nên `FOLLOW(S') = FOLLOW(S)`. Trong `S' → e S`, `S` cuối ⇒ `FOLLOW(S') ⊆ FOLLOW(S)`; trong `S → i E t S S'`, sau `S` là `S'` nên `FIRST(S')\\{ε} = {e} ⊆ FOLLOW(S)`. Kết hợp `$ ∈ FOLLOW(S)` được `{e, $}`." },
        { id: "b", text: "`{$}`", why: "Thiếu `e`: trong `S → i E t S S'`, `S` đứng trước `S'` mà `e ∈ FIRST(S')`, nên `e ∈ FOLLOW(S) = FOLLOW(S')`." },
        { id: "c", text: "`{e}`", why: "Thiếu `$` từ ký hiệu đầu `S`." },
        { id: "d", text: "`{t, e, $}`", why: "`t` đứng trước `S`, không bao giờ đứng sau `S` hay `S'`." }
      ],
      answer: ["a"], explanation: "`FOLLOW(S) = FOLLOW(S') = {e, $}`."
    }, {
      type: "single",
      stem: "(b) Ô `M[S', e]` của bảng phân tích chứa gì?",
      options: [
        { id: "a", text: "Chứa **cả hai** sản xuất: `S' → e S` và `S' → ε`", why: "Đúng: `e ∈ FIRST(e S)` nên thêm `S' → e S`; đồng thời `e ∈ FOLLOW(S')` nên bước 3 thêm cả `S' → ε`." },
        { id: "b", text: "Chỉ chứa `S' → e S`", why: "Bỏ sót bước 3 của giải thuật dựng bảng khi `ε ∈ FIRST(ε)`." },
        { id: "c", text: "Chỉ chứa `S' → ε`", why: "Bỏ sót `e ∈ FIRST(e S)`." },
        { id: "d", text: "Là ô `Error`", why: "`e` thuộc cả `FIRST` lẫn `FOLLOW` của `S'`." }
      ],
      answer: ["a"], explanation: "`M[S', e]` chứa hai sản xuất ⇒ xung đột LL(1)."
    }, {
      type: "single",
      stem: "(c) Kết luận và cách bài thực hành (`compileIfSt`) giải quyết xung đột này là gì?",
      options: [
        { id: "a", text: "Văn phạm dù đã nhân tử trái vẫn **không LL(1)**; quy ước \"`else` thuộc `if` gần nhất\" chọn `S' → e S` khi gặp `else` (như `if (lookAhead->tokenType == KW_ELSE) compileElseSt();`)", why: "Đúng: vì lời gọi đệ quy đang ở `if` trong cùng, tiêu thụ `KW_ELSE` ngay chính là chọn `S' → e S`." },
        { id: "b", text: "Văn phạm là LL(1) vì nhân tử trái luôn cho ra LL(1); `compileIfSt` chỉ chọn ngẫu nhiên", why: "Sai: `M[S', e]` có 2 sản xuất nên **không** LL(1), và `compileIfSt` có chủ đích gắn `else` vào `if` gần nhất." },
        { id: "c", text: "Quy ước chọn `S' → ε` khi gặp `else` để gắn `else` cho `if` ngoài cùng", why: "Ngược với quy ước của ngôn ngữ (tr.15) và ngược với `compileIfSt`." },
        { id: "d", text: "Văn phạm sai do còn đệ quy trái ở `S`", why: "Không có đệ quy trái; xung đột sinh ra do **nhập nhằng** của `if–then–else` lồng nhau." }
      ],
      answer: ["a"], explanation: "Đây là ví dụ kinh điển chứng tỏ **nhân tử trái xong chưa chắc ra LL(1)**. Cách giải quyết ở trang 15 và trong `compileIfSt` là ưu tiên `S' → e S` khi `lookAhead == KW_ELSE` (else thuộc if gần nhất).",
      ref: "Bài 7 tr.15, 22; parser_a1bbf2_80pts.c"
    }],
    explanation: "Tóm tắt: `FOLLOW(S') = {e, $}` ⇒ `M[S', e]` chứa cả `S' → e S` và `S' → ε` ⇒ văn phạm `if–then–else` **không phải LL(1)** dù đã nhân tử trái. Thực tế giải quyết bằng quy ước \"else thuộc if gần nhất\" (chọn `S' → e S`), tương ứng `if (lookAhead->tokenType == KW_ELSE) compileElseSt();` trong `compileIfSt`.",
    ref: "Bài 7 tr.15, 22; bài thực hành Parser"
  }, {
    id: "ch7-q33", type: "multi", level: 4, partial: true, tags: ["first", "follow", "epsilon"],
    stem: "**Đánh giá lời giải.** Một sinh viên chép tay kết quả cho văn phạm biểu thức trang 28 (`E → TE'`, `E' → +TE' | ε`, `T → FT'`, `T' → *FT' | ε`, `F → (E) | id`) thành 5 dòng dưới đây. Hãy chọn **tất cả các dòng SAI**.",
    options: [
      { id: "a", text: "`FOLLOW(E) = {ε, )}`", why: "SAI (lỗi giống slide tr.25): `FOLLOW` không bao giờ chứa `ε`; phải là `{$, )}`." },
      { id: "b", text: "`FIRST((E)) = {(, id}`", why: "SAI (lỗi giống slide tr.28 viết `FIRST((T)) = {(, id}`): `(E)` bắt đầu bằng ký hiệu kết thúc `(`, nên `FIRST((E)) = {(}`." },
      { id: "c", text: "`FOLLOW(F) = {*, $}`", why: "SAI: từ `T → FT'`, vì `T'` rỗng được nên `FOLLOW(F)` còn phải chứa toàn bộ `FOLLOW(T) = {+, ), $}`, tức `{*, +, ), $}`." },
      { id: "d", text: "`FOLLOW(T') = {+, ), $}`", why: "ĐÚNG: `T'` ở cuối `T`, nên `FOLLOW(T') = FOLLOW(T) = {+, ), $}`." },
      { id: "e", text: "`FIRST(F) = {(, id}`", why: "ĐÚNG: hai vế phải của `F` bắt đầu bằng `(` và `id`." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Ba dòng sai đều xuất phát từ các lỗi phổ biến / lỗi chép slide: đưa `ε` vào `FOLLOW(E)` thay cho `$`; nhầm `FIRST((E))` thành `FIRST(E)`; quên `+` và `)` từ `FOLLOW(T)` khi tính `FOLLOW(F)`.",
    ref: "Bài 7 tr.24–25, 28"
  }, {
    id: "ch7-q34", type: "scenario", level: 4, tags: ["de-quy", "bang-phan-tich", "xung-dot-ll1", "epsilon"],
    stem: "Xét văn phạm (ký hiệu bắt đầu `A`):\n```\nA → B A a | b\nB → c | ε\n```",
    parts: [{
      type: "single",
      stem: "(a) Văn phạm trên có sản xuất nào dạng `X → Xα` (đệ quy trái trực tiếp) không?",
      options: [
        { id: "a", text: "Không: mọi vế phải đều bắt đầu bằng ký hiệu khác vế trái (`B`, `b`, `c`, `ε`)", why: "Đúng: nhìn bề mặt không có luật dạng `A → Aα` hay `B → Bα`." },
        { id: "b", text: "Có, ở sản xuất `A → B A a`", why: "Vế phải bắt đầu bằng `B`, không phải `A`." },
        { id: "c", text: "Có, ở sản xuất `B → c | ε`", why: "Không có `B` ở vế phải." },
        { id: "d", text: "Có, ở sản xuất `A → b`", why: "`b` là ký hiệu kết thúc." }
      ],
      answer: ["a"], explanation: "Không có luật nào có vế trái xuất hiện ngay ở vị trí đầu tiên của vế phải."
    }, {
      type: "single",
      stem: "(b) Văn phạm này **có đệ quy trái không**?",
      options: [
        { id: "a", text: "Có (đệ quy trái ẩn qua `ε`): vì `B ⇒ ε` nên `A ⇒ B A a ⇒ A a` (thoả `A ⇒⁺ Aα`)", why: "Đúng: đây là trường hợp đệ quy trái ẩn qua ký hiệu rỗng được." },
        { id: "b", text: "Không, vì không có đệ quy trái trực tiếp và `B` không phụ thuộc `A`", why: "Sai: do `B → ε`, `B` biến mất ở bước suy dẫn thứ nhất để lộ `A` ra đầu." },
        { id: "c", text: "Không, vì `A` chỉ sinh được xâu bắt đầu bằng `c` hoặc `b`", why: "Thử sinh `A ⇒ B A a ⇒ A a ⇒ b a`: bắt đầu bằng `b` nhưng cây vẫn có thể lặp `A ⇒⁺ A a` vô hạn nếu mở rộng từ trên xuống!" },
        { id: "d", text: "Có, ở ký hiệu `B`", why: "`B` không đệ quy; `A` mới là ký hiệu đệ quy trái." }
      ],
      answer: ["a"], explanation: "Theo định nghĩa `A ⇒⁺ Aα`: `A ⇒ B A a ⇒ A a` là suy dẫn 2 bước đưa `A` lên đầu."
    }, {
      type: "single",
      stem: "(c) Khi dựng bảng phân tích `M`, ô `M[A, b]` chứa những sản xuất nào?",
      options: [
        { id: "a", text: "Cả hai sản xuất `A → B A a` và `A → b` (xung đột → không LL(1))", why: "Đúng: vì `B ⇒* ε`, `FIRST(B A a)` chứa `FIRST(A)\\{ε} = {b, c}`, nên `b ∈ FIRST(B A a)` và `b ∈ FIRST(b)`." },
        { id: "b", text: "Chỉ chứa `A → b`", why: "Sai: quên `b ∈ FIRST(B A a)` do `B` rỗng được làm `FIRST(A)` chảy vào `FIRST(B A a)`." },
        { id: "c", text: "Chỉ chứa `A → B A a`", why: "Sai: quên `b ∈ FIRST(b)`." },
        { id: "d", text: "Trống (`Error`)", why: "`b` thuộc `FIRST` của cả hai vế phải của `A`." }
      ],
      answer: ["a"], explanation: "Đệ quy trái ẩn qua `ε` làm `FIRST(B A a) = {b, c}` trùng với `FIRST(b) = {b}` tại cột `b` ⇒ `M[A, b]` xung đột. Nhìn thấy đệ quy trái trực tiếp không đủ; phải kiểm tra cả ký hiệu rỗng được đứng đầu vế phải.",
      ref: "Bài 7 tr.6, 22, 24"
    }],
    explanation: "Ví dụ cho thấy một văn phạm có thể **không có luật `A → Aα`** nhưng vẫn đệ quy trái ẩn qua `ε` (`A ⇒ B A a ⇒ A a`), kéo theo xung đột `M[A, b] = {A → B A a, A → b}`.",
    ref: "Bài 7 tr.6, 22"
  }, {
    id: "ch7-q35", type: "scenario", level: 4, tags: ["nhan-tu-trai", "follow", "bang-phan-tich", "vet-phan-tich"],
    stem: "**Thiết kế & đối chiếu code.** Cho văn phạm dãy lệnh (mô hình hoá `Statements` của KPL; ký hiệu bắt đầu `P`):\n```\nP → begin L end\nL → S | S ; L\nS → x\n```\nĐối chiếu với `compileStatements2` trong `2_Parser/parser_a1bbf2_80pts.c`:\n```c\nvoid compileStatements2(void) {\n  switch (lookAhead->tokenType) {\n  case SB_SEMICOLON:\n    eat(SB_SEMICOLON); compileStatement(); compileStatements2(); break;\n  // FOLLOW(Statements2) = { END }\n  case KW_END:\n    break;\n  ...\n  }\n}\n```",
    parts: [{
      type: "single",
      stem: "(a) Sau khi nhân tử trái cho `L`, văn phạm mới là?",
      options: [
        { id: "a", text: "`L → S L'`, `L' → ; L | ε`", why: "Đúng: tiền tố chung là `S`; nhánh `S` ứng với `ε`, nhánh `S ; L` ứng với `; L`." },
        { id: "b", text: "`L → S L'`, `L' → ; S | ε`", why: "Sai: chỉ cho tối đa hai lệnh `x ; x`, không lặp được `x ; x ; x`." },
        { id: "c", text: "`L → S ; L'`, `L' → L | ε`", why: "Sai: bắt buộc phải có `;` ngay sau `S` đầu tiên, không sinh được `begin x end`." },
        { id: "d", text: "`L → S L'`, `L' → ; L`", why: "Sai: thiếu `ε`, nên `L'` không bao giờ kết thúc." }
      ],
      answer: ["a"], explanation: "`L → S | S ; L` có tiền tố chung `S` ⇒ `L → S L'`, `L' → ; L | ε`."
    }, {
      type: "single",
      stem: "(b) `FOLLOW(L')` của văn phạm đã nhân tử trái là?",
      options: [
        { id: "a", text: "`{end}`", why: "Đúng: `L'` ở cuối `L`, mà `P → begin L end` đặt `end` ngay sau `L` ⇒ `FOLLOW(L') = FOLLOW(L) = {end}`." },
        { id: "b", text: "`{end, $}`", why: "Sai: `L` không phải ký hiệu đầu (`P` mới là ký hiệu đầu); `$` thuộc `FOLLOW(P)`, không truyền vào `L` vì sau `L` còn `end`." },
        { id: "c", text: "`{;, end}`", why: "`;` thuộc `FIRST(L')`, không thuộc `FOLLOW(L')`." },
        { id: "d", text: "`{ε, end}`", why: "`FOLLOW` không chứa `ε`." }
      ],
      answer: ["a"], explanation: "`FOLLOW(P) = {$}`, `FOLLOW(L) = {end}`, `FOLLOW(L') = FOLLOW(L) = {end}`."
    }, {
      type: "single",
      stem: "(c) Dùng **văn phạm đúng ở câu (a)** (không suy từ code C), ký hiệu bắt đầu `P`, stack ban đầu `P#`. Khi chạy bộ phân tích LL(1) cho xâu lỗi `begin x ; end` (dấu `;` thừa trước `end`), **ô trống đầu tiên** mà bộ phân tích tra phải là ô nào?",
      options: [
        { id: "a", text: "`M[L, end]`", why: "Đúng: khớp `begin`, `x`, `;` xong, đỉnh stack còn `L` (từ `L' → ; L`), đầu đọc ở `end`, mà `M[L, end]` là ô lỗi." },
        { id: "b", text: "`M[L', end]`", why: "`M[L', end] = L' → ε` là hợp lệ, dùng khi kết thúc danh sách không có `;` thừa." },
        { id: "c", text: "`M[S, end]`", why: "Trước khi đến `S`, đỉnh stack đang là `L` và đã bị chặn tại `M[L, end]`." },
        { id: "d", text: "`M[end, $]`", why: "Không bao giờ tới được `end` trên stack khi `L` chưa mở rộng." }
      ],
      answer: ["a"], explanation: "Vết tóm tắt: `P#` → `begin L end #` → khớp `begin` → `L end #` → `S L' end #` → `x L' end #` → khớp `x` → `L' end #` → gặp `;` chọn `L' → ; L` → `; L end #` → khớp `;` → `L end #` gặp `end` ⇒ **lỗi `M[L, end]`**."
    }, {
      type: "single",
      stem: "(d) Trong `compileStatements2`, nhánh `case KW_END: break;` (có chú thích `FOLLOW(Statements2) = { END }`) ứng với ô nào trong bảng `M`?",
      options: [
        { id: "a", text: "Ô `M[L', end] = L' → ε`", why: "Đúng: `Statements2` ứng với `L'`; gặp `END` là token trong `FOLLOW(L')`, chọn sản xuất `ε` và thoát hàm (`break`)." },
        { id: "b", text: "Ô `M[L', ;] = L' → ; L`", why: "Ô này ứng với `case SB_SEMICOLON:`." },
        { id: "c", text: "Ô `M[L, end] = Error`", why: "Ô lỗi ứng với nhánh `default:` trong C." },
        { id: "d", text: "Ô `M[P, $] = Error`", why: "Không liên quan tới `Statements2`." }
      ],
      answer: ["a"], explanation: "Trong phân tích đệ quy xuống (Bài 9), nhánh `case` theo tập `FOLLOW` không tiêu thụ token chính là hiện thực hoá của ô `M[L', end] = L' → ε` trong bảng phân tích.",
      ref: "Bài 7 tr.14, 22, 25; parser_a1bbf2_80pts.c"
    }],
    explanation: "Nhân tử trái `L → S L'`, `L' → ; L | ε` cho `FOLLOW(L') = {end}` (LL(1)). Xâu `begin x ; end` lỗi ở `M[L, end]`, còn `case KW_END: break;` chính là `M[L', end] = L' → ε`.",
    ref: "Bài 7 tr.14, 22, 25; bài thực hành Parser"
  }, {
    id: "ch7-q36", type: "scenario", level: 4, tags: ["vet-phan-tich", "bang-phan-tich"],
    stem: "Dùng bảng phân tích LL(1) của văn phạm `L → E L'`, `L' → , E L' | ε`, `E → id | num` (ký hiệu bắt đầu `L`) để phân tích xâu lỗi `id , , num`.",
    lookup: ["ch07-bao-loi"],
    parts: [{
      type: "single",
      stem: "(a) Bộ phân tích gặp lỗi ở **bước thứ mấy** (tính bước 1 là cấu hình ban đầu `L #` | `id , , num $`)?",
      options: [
        { id: "a", text: "Bước 6", why: "Đúng: 1 `L→EL'`, 2 `E→id`, 3 `push(id)`, 4 `L'→,EL'`, 5 `push(,)`, 6 đỉnh `E` gặp `,`." },
        { id: "b", text: "Bước 4", why: "Bước 4 là `L' #` gặp `,` đầu tiên, dùng `L' → , E L'`." },
        { id: "c", text: "Bước 5", why: "Bước 5 là `, E L' #` gặp `,` đầu tiên, dùng `push`." },
        { id: "d", text: "Bước 8", why: "Bộ phân tích LL(1) phát hiện lỗi ngay tại dấu `,` thứ hai (bước 6), không đợi đến cuối xâu." }
      ],
      answer: ["a"], explanation: "Bắt đầu bước 1 (`L #`), bước 3 `push` xong `id`, bước 5 `push` xong dấu `,` đầu tiên, sang bước 6 thì đỉnh stack là `E` và đầu đọc chỉ dấu `,` thứ hai."
    }, {
      type: "single",
      stem: "(b) Lỗi xảy ra tại **ô nào** của bảng phân tích `M`?",
      options: [
        { id: "a", text: "`M[E, ,]`", why: "Đúng: đỉnh stack là `E`, ký hiệu đang xét là `,`." },
        { id: "b", text: "`M[L', ,]`", why: "Ô `M[L', ,]` không lỗi (chứa `L' → , E L'`)." },
        { id: "c", text: "`M[,, ,]`", why: "Ô `M[,, ,]` là `Push`, hợp lệ ở bước 5." },
        { id: "d", text: "`M[E, num]`", why: "Chưa đọc tới `num`." }
      ],
      answer: ["a"], explanation: "Tại bước 6, cấu hình là Stack `E L' #`, Xâu vào `, num $` ⇒ tra ô `M[E, ,]` (trống/Error)."
    }, {
      type: "single",
      stem: "(c) Theo mẫu thông báo lỗi ở trang 21, ý nghĩa lỗi tại ô này là gì?",
      options: [
        { id: "a", text: "Không thể suy dẫn ra xâu bắt đầu bởi `,` từ ký hiệu không kết thúc `E`", why: "Đúng theo mẫu trang 21: \"Không thể suy dẫn ra xâu bắt đầu bởi `<token>` từ `<ký hiệu không kết thúc>`\"." },
        { id: "b", text: "Không thể suy dẫn ra xâu bắt đầu bởi `num` từ `E`", why: "`E → num` hoàn toàn suy dẫn được xâu bắt đầu bởi `num`." },
        { id: "c", text: "Không thể suy dẫn ra xâu bắt đầu bởi `,` từ `L'`", why: "`L'` sinh được xâu bắt đầu bởi `,` qua `L' → , E L'`." },
        { id: "d", text: "Thiếu dấu `$` ở cuối xâu vào", why: "Lỗi nằm giữa xâu tại dấu `,` thứ hai, không liên quan `$`." }
      ],
      answer: ["a"], explanation: "`E` chỉ suy dẫn ra `id` hoặc `num`, không bao giờ bắt đầu bằng `,`.",
      ref: "Bài 7 tr.21, 27"
    }],
    explanation: "Vết đầy đủ:\n1: `L #` | `id , , num $` | `L → E L'`\n2: `E L' #` | `id , , num $` | `E → id`\n3: `id L' #` | `id , , num $` | `push`\n4: `L' #` | `, , num $` | `L' → , E L'`\n5: `, E L' #` | `, , num $` | `push`\n6: `E L' #` | `, num $` | **lỗi `M[E, ,]`** (\"Không thể suy dẫn ra xâu bắt đầu bởi `,` từ `E`\").",
    ref: "Bài 7 tr.21, 27"
  },

  /* ======================= 6 BÀI TỰ LUẬN TỪNG BƯỚC ======================= */
  {
    id: "ch7-tl1", type: "scenario", level: 3, essay: true, tags: ["first", "follow", "bang-phan-tich", "xung-dot-ll1", "epsilon"],
    stem: "**Tự luận 1.** Cho văn phạm (ký hiệu bắt đầu `S`):\n```\nS → A C B | C b B | B a\nA → d a | B C\nB → g | ε\nC → h | ε\n```\n(1) Tính `FIRST` của `S, A, B, C`. (2) Tính `FOLLOW` của `S, A, B, C`. (3) Ô `M[S, g]` chứa bao nhiêu sản xuất? Văn phạm có LL(1) không?\nHãy giải ra giấy trước, rồi trả lời các câu kiểm tra và đối chiếu lời giải.",
    parts: [{
      type: "table",
      stem: "Điền `FIRST` của 4 ký hiệu không kết thúc (dùng `ε` hoặc `eps` cho rỗng):",
      corner: "Ký hiệu", cols: ["FIRST"],
      rows: ["S", "A", "B", "C"],
      answer: { "0|0": "{a, b, d, g, h, ε}", "1|0": "{d, g, h, ε}", "2|0": "{g, ε}", "3|0": "{h, ε}" },
      explanation: "`B, C` rỗng được ⇒ `A → B C` cho `FIRST(A) = {d, g, h, ε}`. Trong `S`: `ACB` cho `{d, g, h, ε}` (vì `A, C, B` đều rỗng được!); `CbB` cho `{h, b}`; `Ba` cho `{g, a}` ⇒ `FIRST(S) = {a, b, d, g, h, ε}`."
    }, {
      type: "table",
      stem: "Điền `FOLLOW` của 4 ký hiệu không kết thúc (dùng `$` cho EOF):",
      corner: "Ký hiệu", cols: ["FOLLOW"],
      rows: ["S", "A", "B", "C"],
      placeholder: { "0|0": "{x, y, $}", "1|0": "{x, y, $}", "2|0": "{x, y, $}", "3|0": "{x, y, $}" },
      answer: { "0|0": "{$}", "1|0": "{g, h, $}", "2|0": "{a, g, h, $}", "3|0": "{b, g, h, $}" },
      explanation: "`FOLLOW(S) = {$}`. Từ `S → ACB`: `FOLLOW(A) = FIRST(CB)\\{ε} ∪ FOLLOW(S) = {g, h, $}`. Từ `S → ACB`, `S → CbB`, `S → Ba`, `A → BC`: `FOLLOW(B) = {a, g, h, $}` (`a` từ `Ba`, `h, g, $` từ `A → BC` vì `C` rỗng được và `FOLLOW(A) = {g, h, $}`). `FOLLOW(C) = {b, g, h, $}` (`b` từ `CbB`, `g, $` từ `ACB`, `h` từ `A → BC` lan qua `FOLLOW(A)`)."
    }, {
      type: "single",
      stem: "Ô `M[S, g]` chứa mấy sản xuất, và văn phạm có LL(1) không?",
      options: [
        { id: "a", text: "2 sản xuất (`S → A C B` và `S → B a`) ⇒ **không** LL(1)", why: "Đúng: `g ∈ FIRST(ACB)` (qua `A → BC`, `B → g`) và `g ∈ FIRST(Ba)` (qua `B → g`)." },
        { id: "b", text: "1 sản xuất (`S → B a`) ⇒ LL(1)", why: "Quên `g` cũng nằm trong `FIRST(A)` qua `A → BC`." },
        { id: "c", text: "3 sản xuất (cả ba nhánh của `S`) ⇒ không LL(1)", why: "`FIRST(CbB) = {h, b}`, không chứa `g`." },
        { id: "d", text: "0 sản xuất (`Error`)", why: "`g` bắt đầu được từ `S`." }
      ],
      answer: ["a"], explanation: "`M[S, g]` chứa `S → A C B` và `S → B a` nên không LL(1)."
    }],
    solution: "**(1) FIRST:**\n- `FIRST(B) = {g, ε}`, `FIRST(C) = {h, ε}`.\n- `FIRST(A)`: từ `d a` có `d`; từ `B C` có `FIRST(B)\\{ε} ∪ FIRST(C)\\{ε} = {g, h}`, và vì cả `B, C` đều rỗng được nên thêm `ε` ⇒ `{d, g, h, ε}`.\n- `FIRST(S)`: từ `A C B` (cả 3 đều rỗng được) có `{d, g, h, ε}`; từ `C b B` (`C` rỗng được, gặp `b` dừng) có `{h, b}`; từ `B a` (`B` rỗng được, gặp `a` dừng) có `{g, a}` ⇒ `{a, b, d, g, h, ε}`.\n\n**(2) FOLLOW:**\n- `FOLLOW(S) = {$}`.\n- `FOLLOW(A)`: từ `S → A C B`, `FIRST(CB) = {g, h, ε}` nên nhận `{g, h}` và nhận `FOLLOW(S) = {$}` ⇒ `{g, h, $}`.\n- `FOLLOW(B)`: từ `S → B a` có `a`; từ `A → B C` có `FIRST(C)\\{ε} = {h}` và vì `C` rỗng được nên nhận `FOLLOW(A) = {g, h, $}` (từ `S → ACB` và `CbB` chỉ truyền `FOLLOW(S) = {$}`) ⇒ `{a, g, h, $}`.\n- `FOLLOW(C)`: từ `S → A C B` có `FIRST(B)\\{ε} = {g}` và `FOLLOW(S) = {$}`; từ `S → C b B` có `b`; từ `A → B C` có `FOLLOW(A) = {g, h, $}` ⇒ `{b, g, h, $}`.\n\n**(3) Kiểm tra `M[S, g]`:**\n`FIRST(ACB) = {d, g, h, ε}` chứa `g`, `FIRST(Ba) = {a, g}` cũng chứa `g` ⇒ `M[S, g]` chứa **2 sản xuất** (`S → A C B` và `S → B a`). Văn phạm **không LL(1)** (cũng xung đột ở nhiều ô khác như `M[S, h]`, `M[A, g]`, ...).",
    explanation: "**Dễ mất điểm:** quên thêm `ε` vào `FIRST(A)` và `FIRST(S)`; đưa `ε` vào `FOLLOW`; quên `FOLLOW(A)` khi tính `FOLLOW(B)` từ `A → B C` với `C` rỗng được.",
    ref: "Bài 7 tr.22, 24–25"
  }, {
    id: "ch7-tl2", type: "scenario", level: 3, essay: true, tags: ["first", "follow", "bang-phan-tich", "epsilon"],
    stem: "**Tự luận 2.** Cho văn phạm biểu thức logic đã khử đệ quy trái (ký hiệu bắt đầu `B`):\n```\n(1) B  → C B'\n(2) B' → or C B'\n(3) B' → ε\n(4) C  → D C'\n(5) C' → and D C'\n(6) C' → ε\n(7) D  → not D\n(8) D  → ( B )\n(9) D  → true\n```\nTính `FIRST`, `FOLLOW` cho tất cả ký hiệu không kết thúc rồi dựng bảng phân tích `M` đầy đủ (6 cột kết thúc + `$`).",
    parts: [{
      type: "table",
      stem: "Kiểm tra `FOLLOW` của `B', C', D` (gõ dạng `{x, y}`, dùng `$` cho EOF):",
      corner: "Ký hiệu", cols: ["FOLLOW"],
      rows: ["B'", "C'", "D"],
      placeholder: { "0|0": "{x, y, $}", "1|0": "{x, y, $}", "2|0": "{x, y, $}" },
      answer: { "0|0": "{), $}", "1|0": "{or, ), $}", "2|0": "{and, or, ), $}" },
      explanation: "`FOLLOW(B) = {), $}` ⇒ `FOLLOW(B') = {), $}`; `FOLLOW(C) = {or, ), $}` ⇒ `FOLLOW(C') = {or, ), $}`; `FOLLOW(D) = {and, or, ), $}`."
    }, {
      type: "single",
      stem: "Trong bảng `M`, sản xuất `(6) C' → ε` được điền vào những cột nào?",
      options: [
        { id: "a", text: "`or`, `)`, `$`", why: "Đúng: đó chính là `FOLLOW(C')`." },
        { id: "b", text: "`and`, `)`, `$`", why: "`and` là cột của `C' → and D C'`." },
        { id: "c", text: "Chỉ cột `$`", why: "Thiếu `or` và `)`." },
        { id: "d", text: "`)` và `$`", why: "Thiếu `or` (từ `B' → or C B'` đứng ngay sau `C`)." }
      ],
      answer: ["a"], explanation: "`FOLLOW(C') = {or, ), $}`."
    }, {
      type: "single",
      stem: "Bảng `M` thu được có ô nào chứa ≥ 2 sản xuất không?",
      options: [
        { id: "a", text: "Không: mọi ô đều chứa tối đa 1 sản xuất ⇒ văn phạm là **LL(1)**", why: "Đúng." },
        { id: "b", text: "Có xung đột ở `M[D, (]`", why: "Chỉ có `(8) D → ( B )` bắt đầu bằng `(`." },
        { id: "c", text: "Có xung đột ở `M[C', and]`", why: "`and ∉ FOLLOW(C')`, nên ô đó chỉ có `(5) C' → and D C'`." },
        { id: "d", text: "Có xung đột ở `M[B', )]`", why: "`M[B', )]` chỉ có `(3) B' → ε`." }
      ],
      answer: ["a"], explanation: "Mọi tập `FIRST` và `FOLLOW` của các nhánh đều rời nhau ⇒ văn phạm biểu thức logic này là LL(1)."
    }],
    solution: "**1. FIRST & FOLLOW:**\n```\nKý hiệu | FIRST            | FOLLOW\nB       | {not, (, true}   | {), $}\nB'      | {or, ε}          | {), $}\nC       | {not, (, true}   | {or, ), $}\nC'      | {and, ε}         | {or, ), $}\nD       | {not, (, true}   | {and, or, ), $}\n```\nCách tính `FOLLOW`:\n- `FOLLOW(B)`: `$` vì `B` là ký hiệu bắt đầu, `)` từ `D → ( B )`.\n- `FOLLOW(B') = FOLLOW(B)` từ `B → C B'`.\n- `FOLLOW(C)`: `FIRST(B')\\{ε} = {or}` và, vì `B'` rỗng được, thêm `FOLLOW(B)`.\n- `FOLLOW(C') = FOLLOW(C)` từ `C → D C'`.\n- `FOLLOW(D)`: `FIRST(C')\\{ε} = {and}` và, vì `C'` rỗng được, thêm `FOLLOW(C)`.\n\n**2. Bảng phân tích M (hàng không kết thúc; các hàng kết thúc `M[a, a] = Push`, `M[#, $] = Accept`, còn lại `Error`):**\n```\n    or          and         not         (           true        )        $\nB                           B → C B'    B → C B'    B → C B'\nB'  B' → or C B'                                                B' → ε   B' → ε\nC                           C → D C'    C → D C'    C → D C'\nC'  C' → ε      C' → and D C'                                   C' → ε   C' → ε\nD                           D → not D   D → ( B )   D → true\n```\nKhông có ô nào chứa từ 2 sản xuất trở lên ⇒ văn phạm biểu thức logic là **LL(1)**.",
    explanation: "**Dễ mất điểm:** điền `B' → ε`, `C' → ε` vào mọi ô trống; đúng ra chỉ điền ở các cột thuộc `FOLLOW`. Cột `not`, `(`, `true` của hàng `B'`, `C'` là ô lỗi.",
    ref: "Bài 7 tr.22, 24–25, 29"
  }, {
    id: "ch7-tl3", type: "scenario", level: 3, essay: true, tags: ["vet-phan-tich", "epsilon"],
    stem: "**Tự luận 3.** Dùng bảng phân tích biểu thức trang 29 (`E → TE'`, `E' → +TE' | ε`, `T → FT'`, `T' → *FT' | ε`, `F → (E) | id`), ghi đầy đủ bảng vết (Bước | Stack | Xâu vào | Hành động kế tiếp) cho xâu `( id + id ) * id`.",
    images: ["ch07-bang-bt"],
    parts: [{
      type: "single",
      stem: "Toàn bộ vết cho `( id + id ) * id` có bao nhiêu bước (tính từ bước 1 `E #` đến bước `nhận`)?",
      options: [
        { id: "a", text: "24 bước", why: "Đúng: đếm đủ các bước thay sản xuất, `push`, 4 lần rút `ε`, và bước `nhận`." },
        { id: "b", text: "18 bước", why: "Thiếu các bước rút `T' → ε` và `E' → ε`." },
        { id: "c", text: "20 bước", why: "Thiếu số bước `push` hoặc bước xử lý dấu ngoặc." },
        { id: "d", text: "26 bước", why: "Thừa bước." }
      ],
      answer: ["a"], explanation: "Xem bảng vết 24 bước ở lời giải."
    }, {
      type: "single",
      stem: "Ở bước 9, stack là `T' E' ) T' E' #` và phần xâu vào còn `+ id ) * id $`. Hành động kế tiếp là gì?",
      options: [
        { id: "a", text: "`T' → ε` (vì `M[T', +] = T' → ε`)", why: "Đúng: `+ ∈ FOLLOW(T')`, bỏ `T'` đi để bước 10 `E'` xử lý dấu `+`." },
        { id: "b", text: "`T' → * F T'`", why: "Chỉ dùng khi đầu đọc là `*`." },
        { id: "c", text: "`E' → + T E'`", why: "Đỉnh stack đang là `T'`, chưa phải `E'`." },
        { id: "d", text: "`push`", why: "Đỉnh stack là ký hiệu không kết thúc `T'`." }
      ],
      answer: ["a"], explanation: "`M[T', +] = T' → ε` cho phép kết thúc tầng `T'` để trở lại tầng `E'` xử lý phép cộng."
    }, {
      type: "single",
      stem: "Khi gặp dấu `)` (ở bước 15, stack `T' E' ) T' E' #`, xâu `) * id $`), thứ tự hành động nào đúng để khớp `)`?",
      options: [
        { id: "a", text: "Bước 15: `T' → ε`; bước 16: `E' → ε`; bước 17: `push` (khớp `)`)", why: "Đúng: cả `T'` và `E'` bên trong ngoặc phải rút về `ε` tại cột `)` thì mới lộ `)` ở đỉnh stack." },
        { id: "b", text: "Bước 15: `push` ngay dấu `)`", why: "Không được bỏ qua `T'` và `E'` đang nằm trên `)`." },
        { id: "c", text: "Bước 15: `E' → ε`; bước 16: `T' → ε`", why: "`T'` đang nằm trên `E'` nên phải xử lý `T'` trước." },
        { id: "d", text: "Báo lỗi ở `M[T', )]`", why: "`) ∈ FOLLOW(T')` và `) ∈ FOLLOW(E')`, không lỗi." }
      ],
      answer: ["a"], explanation: "Cả `T'` và `E'` đều dùng quy tắc `ε` tại cột `)`."
    }],
    solution: "Mỗi bước xét đỉnh stack và ký hiệu vào hiện tại. Đỉnh là ký hiệu không kết thúc `X` thì thay bằng vế phải của sản xuất ở ô `M[X, a]`; đỉnh là ký hiệu kết thúc trùng ký hiệu vào thì `push` (đọc qua); đỉnh `#` và ký hiệu vào `$` thì nhận.\n\n```\nBước | Stack               | Xâu vào             | Hành động\n  1  | E #                 | ( id + id ) * id $  | E → T E'\n  2  | T E' #              | ( id + id ) * id $  | T → F T'\n  3  | F T' E' #           | ( id + id ) * id $  | F → ( E )\n  4  | ( E ) T' E' #       | ( id + id ) * id $  | push\n  5  | E ) T' E' #         | id + id ) * id $    | E → T E'\n  6  | T E' ) T' E' #      | id + id ) * id $    | T → F T'\n  7  | F T' E' ) T' E' #   | id + id ) * id $    | F → id\n  8  | id T' E' ) T' E' #  | id + id ) * id $    | push\n  9  | T' E' ) T' E' #     | + id ) * id $       | T' → ε\n 10  | E' ) T' E' #        | + id ) * id $       | E' → + T E'\n 11  | + T E' ) T' E' #    | + id ) * id $       | push\n 12  | T E' ) T' E' #      | id ) * id $         | T → F T'\n 13  | F T' E' ) T' E' #   | id ) * id $         | F → id\n 14  | id T' E' ) T' E' #  | id ) * id $         | push\n 15  | T' E' ) T' E' #     | ) * id $            | T' → ε\n 16  | E' ) T' E' #        | ) * id $            | E' → ε\n 17  | ) T' E' #           | ) * id $            | push\n 18  | T' E' #             | * id $              | T' → * F T'\n 19  | * F T' E' #         | * id $              | push\n 20  | F T' E' #           | id $                | F → id\n 21  | id T' E' #          | id $                | push\n 22  | T' E' #             | $                   | T' → ε\n 23  | E' #                | $                   | E' → ε\n 24  | #                   | $                   | nhận\n```\nXâu `( id + id ) * id` được đoán nhận.",
    explanation: "**Dễ mất điểm:** quên phần `) T' E'` nằm dưới khi phân tích biểu thức trong ngoặc; ở bước 15–16 không dùng `T' → ε`, `E' → ε` trước khi đọc `)`.",
    ref: "Bài 7 tr.29–30"
  }, {
    id: "ch7-tl4", type: "scenario", level: 3, essay: true, tags: ["khu-de-quy-trai", "nhan-tu-trai", "first", "follow", "bang-phan-tich", "vet-phan-tich"],
    stem: "**Tự luận 4 (Chuỗi đầy đủ).** Cho văn phạm danh sách gán/biến (ký hiệu bắt đầu `S`):\n```\nS → S , A | A\nA → id = V | id\nV → num | id\n```\n(1) Khử đệ quy trái và nhân tử trái. (2) Tính FIRST, FOLLOW. (3) Dựng bảng `M` và kết luận LL(1). (4) Ghi vết phân tích `id = num , id` (bước 1 là cấu hình ban đầu; mỗi lần thay sản xuất hoặc `push` là một bước; bước nhận cũng được tính).",
    parts: [{
      type: "single",
      stem: "(1) Kết quả biến đổi văn phạm là?",
      options: [
        { id: "a", text: "`S → A S'`, `S' → , A S' | ε`, `A → id A'`, `A' → = V | ε`, `V → num | id`", why: "Đúng: khử đệ quy trái cho `S` và nhân tử trái `id` cho `A`." },
        { id: "b", text: "`S → A S'`, `S' → , A S' | ε`, `A → id = V | id`, `V → num | id`", why: "Quên nhân tử trái cho `A` (chung tiền tố `id`)." },
        { id: "c", text: "`S → A S'`, `S' → , A S' | ε`, `A → id A'`, `A' → = V`, `V → num | id`", why: "Thiếu `A' → ε`, không sinh được phần tử chỉ có `id`." },
        { id: "d", text: "`S → S' A`, `S' → , A S' | ε`, `A → id A'`, `A' → = V | ε`, `V → num | id`", why: "Đặt `S'` sai vị trí (sẽ sinh `,` ở đầu thay vì giữa các `A`)." }
      ],
      answer: ["a"], explanation: "Khử đệ quy trái cho `S` và nhân tử trái cho `A`."
    }, {
      type: "single",
      stem: "(2) Bộ tập `FOLLOW` nào dưới đây đúng cho `S'`, `A'`, `V`?",
      options: [
        { id: "a", text: "`FOLLOW(S') = {$}`, `FOLLOW(A') = {,, $}`, `FOLLOW(V) = {,, $}`", why: "Đúng: `FOLLOW(A) = {,, $}` truyền xuống `A'` và `V` vì đều đứng ở cuối vế phải." },
        { id: "b", text: "`FOLLOW(S') = {$}`, `FOLLOW(A') = {$}`, `FOLLOW(V) = {$}`", why: "Thiếu dấu `,`: từ `S → A S'` và `S' → , A S'`, `FIRST(S')\\{ε} = {,}` phải vào `FOLLOW(A)`, rồi sang `A'` và `V`." },
        { id: "c", text: "`FOLLOW(S') = {,, $}`, `FOLLOW(A') = {=, ,, $}`, `FOLLOW(V) = {,, $}`", why: "Nhầm `FIRST` vào `FOLLOW`: `,` thuộc `FIRST(S')`, `=` thuộc `FIRST(A')`." },
        { id: "d", text: "`FOLLOW(S') = {ε, $}`, `FOLLOW(A') = {,, $}`, `FOLLOW(V) = {,, $}`", why: "`FOLLOW` không bao giờ chứa `ε`." }
      ],
      answer: ["a"],
      explanation: "`FOLLOW(S') = FOLLOW(S) = {$}`; trong `S → A S'` và `S' → , A S'`, `FOLLOW(A) = FIRST(S')\\{ε} ∪ FOLLOW(S) ∪ FOLLOW(S') = {,, $}`; và `A'` cuối `A`, `V` cuối `A'` nên `FOLLOW(A') = FOLLOW(V) = FOLLOW(A) = {,, $}`."
    }, {
      type: "single",
      stem: "(3)–(4) Vết của `id = num , id` có bao nhiêu bước, và bước 8 (khi stack còn `S' #`, xâu `, id $`) làm gì?",
      options: [
        { id: "a", text: "14 bước; bước 8 dùng `S' → , A S'`", why: "Đúng: đến bước 14 đạt `(#, $)` ⇒ `nhận`." },
        { id: "b", text: "14 bước; bước 8 dùng `S' → ε`", why: "Đầu đọc đang là `,`, nên phải chọn `S' → , A S'`." },
        { id: "c", text: "12 bước; bước 8 dùng `push`", why: "`S'` là ký hiệu không kết thúc." },
        { id: "d", text: "Gặp lỗi ở bước 8", why: "Xâu `id = num , id` hợp lệ." }
      ],
      answer: ["a"], explanation: "Tổng 14 bước, bước 8 tra `M[S', ,] = S' → , A S'`."
    }],
    solution: "**(1) Biến đổi:**\n- Khử đệ quy trái cho `S`: `S → A S'`, `S' → , A S' | ε`.\n- Nhân tử trái cho `A` (chung `id`): `A → id A'`, `A' → = V | ε`.\n- `V → num | id` giữ nguyên.\n\n**(2) FIRST & FOLLOW:**\n```\nKý hiệu | FIRST     | FOLLOW\nS       | {id}      | {$}\nS'      | {,, ε}    | {$}\nA       | {id}      | {,, $}\nA'      | {=, ε}    | {,, $}\nV       | {num, id} | {,, $}\n```\n- `FOLLOW(S) = {$}`, `FOLLOW(S') = FOLLOW(S) = {$}`.\n- `FOLLOW(A)`: từ `S → A S'` có `FIRST(S')\\{ε}` là dấu `,` và, vì `S'` rỗng được, thêm `$`.\n- `FOLLOW(A') = FOLLOW(A)`; `FOLLOW(V) = FOLLOW(A')`.\n\n**(3) Bảng M** (ô trống là lỗi):\n```\n    id        num       ,           =         $\nS   S → A S'\nS'                      S' → , A S'           S' → ε\nA   A → id A'\nA'                      A' → ε      A' → = V  A' → ε\nV   V → id    V → num\n```\nMỗi ô có nhiều nhất một sản xuất, vậy văn phạm là **LL(1)**.\n\n**(4) Vết `id = num , id` (14 bước):**\n```\n 1 | S #        | id = num , id $ | S → A S'\n 2 | A S' #     | id = num , id $ | A → id A'\n 3 | id A' S' # | id = num , id $ | push\n 4 | A' S' #    | = num , id $    | A' → = V\n 5 | = V S' #   | = num , id $    | push\n 6 | V S' #     | num , id $      | V → num\n 7 | num S' #   | num , id $      | push\n 8 | S' #       | , id $          | S' → , A S'\n 9 | , A S' #   | , id $          | push\n10 | A S' #     | id $            | A → id A'\n11 | id A' S' # | id $            | push\n12 | A' S' #    | $               | A' → ε\n13 | S' #       | $               | S' → ε\n14 | #          | $               | nhận\n```\n\nXâu `id = num , id` được đoán nhận.",
    explanation: "**Dễ mất điểm:** chỉ khử đệ quy trái mà quên nhân tử trái cho `A`; điền `A' → ε` ở cột `$` mà quên cột `,`.",
    ref: "Bài 7 tr.7, 14, 22–30"
  }, {
    id: "ch7-tl5", type: "scenario", level: 4, essay: true, tags: ["bang-phan-tich", "xung-dot-ll1", "nhan-tu-trai", "epsilon"],
    stem: "**Tự luận 5 (Phân tích & Sáng tạo).** Cho văn phạm `G` (ký hiệu bắt đầu `S`):\n```\nS → A a | b\nA → b A | ε\n```\n(1) Tính FIRST/FOLLOW và dựng bảng `M`. (2) Chỉ ra ô xung đột. (3) Sửa `G` thành văn phạm `G'` giữ nguyên ngôn ngữ nhưng là LL(1), rồi kiểm tra lại bảng `M` của `G'`.",
    parts: [{
      type: "single",
      stem: "(1)–(2) Trong bảng `M` của `G`, ô nào bị xung đột và chứa những sản xuất nào?",
      options: [
        { id: "a", text: "`M[S, b]` chứa cả `S → A a` và `S → b`", why: "Đúng: `FIRST(A) = {b, ε}` nên `FIRST(A a) = {b, a}`, trùng với `FIRST(b) = {b}` ở cột `b`." },
        { id: "b", text: "`M[A, b]` chứa cả `A → b A` và `A → ε`", why: "`FOLLOW(A) = {a}`, không chứa `b`, nên `M[A, b]` chỉ có `A → b A`." },
        { id: "c", text: "`M[S, a]` chứa cả `S → A a` và `S → b`", why: "`a ∉ FIRST(b)`." },
        { id: "d", text: "Không có ô nào xung đột; `G` đã là LL(1)", why: "Do `A ⇒ b A` nên cả hai nhánh của `S` đều sinh được xâu bắt đầu bằng `b`." }
      ],
      answer: ["a"], explanation: "`FIRST(Aa) = {a, b}` giao `FIRST(b) = {b}` tại `b` ⇒ `M[S, b]` xung đột."
    }, {
      type: "single",
      stem: "(3) Nếu thế `A` vào `S → A a` một bước (`S → b A a | a | b`) rồi nhân tử trái `b`, văn phạm `G'` nào dưới đây giữ nguyên ngôn ngữ và là LL(1)?",
      options: [
        { id: "a", text: "`S → a | b S'`, `S' → A a | ε`, `A → b A | ε`", why: "Đúng: `L(G) = b⁺a ∪ {a, b}`; trong `G'`, `S → a` cho `a`, `S → b S'` kết hợp `S' → ε` cho `b` và `S' → A a` cho `b⁺a`." },
        { id: "b", text: "`S → a | b S'`, `S' → A a`, `A → b A | ε`", why: "Thiếu `S' → ε` nên mất xâu `b`." },
        { id: "c", text: "`S → b S'`, `S' → A a | ε`, `A → b A | ε`", why: "Thiếu `S → a` nên mất xâu `a` (từ `S ⇒ Aa ⇒ a`)." },
        { id: "d", text: "`S → A a | b S'`, `S' → ε`, `A → b A | ε`", why: "Chưa khử nhánh `A a` khỏi `S`, vẫn xung đột tại `M[S, b]`." }
      ],
      answer: ["a"], explanation: "Thế `A → b A | ε` vào `S → A a | b` cho `S → b A a | a | b`, rồi nhân tử trái tiền tố `b` cho `S → a | b S'`, `S' → A a | ε`."
    }, {
      type: "single",
      stem: "Trong bảng `M` của `G'`, hàng `S'` có bị xung đột giữa `S' → A a` và `S' → ε` không?",
      options: [
        { id: "a", text: "Không: `FIRST(A a) = {a, b}`, còn `FOLLOW(S') = {$}`, rời nhau hoàn toàn", why: "Đúng: `S' → A a` vào cột `a, b` còn `S' → ε` vào cột `$`, nên `G'` là LL(1)." },
        { id: "b", text: "Có xung đột ở cột `a`", why: "`a` không nằm trong `FOLLOW(S') = {$}`." },
        { id: "c", text: "Có xung đột ở cột `b`", why: "`b` không nằm trong `FOLLOW(S') = {$}`." },
        { id: "d", text: "Có xung đột ở cột `$`", why: "`$` không nằm trong `FIRST(A a)`." }
      ],
      answer: ["a"], explanation: "Mọi ô trong bảng `M` của `G'` đều có tối đa 1 sản xuất."
    }],
    solution: "**(1) FIRST/FOLLOW và bảng `M` của `G`:**\n- `FIRST(A) = {b, ε}`, `FIRST(S) = {a, b}`.\n- `FOLLOW(S) = {$}`, `FOLLOW(A) = {a}`.\n- Bảng `M` (ô trống là lỗi):\n```\n     a            b                   $\nS    S → A a      S → A a, S → b\nA    A → ε        A → b A\n```\n\n**(2) Kết luận:** `G` không LL(1) vì ô `M[S, b]` có 2 sản xuất (trùng tiền tố `b` gián tiếp qua `A`).\n\n**(3) Sửa văn phạm thành `G'`:**\nThế `A → b A | ε` một bước vào `S → A a`: `S → b A a | a | b`.\nNhân tử trái tiền tố chung `b`:\n```\nS  → a | b S'\nS' → A a | ε\nA  → b A | ε\n```\nKiểm tra lại `G'`:\n- `FIRST(S) = {a, b}`, `FIRST(S') = {a, b, ε}`, `FIRST(A) = {b, ε}`.\n- `FOLLOW(S) = {$}`, `FOLLOW(S') = {$}`, `FOLLOW(A) = {a}`.\n- Bảng `M` mới:\n```\n     a            b            $\nS    S → a        S → b S'\nS'   S' → A a     S' → A a     S' → ε\nA    A → ε        A → b A\n```\nKhông còn ô nào xung đột ⇒ `G'` là **LL(1)** và `L(G') = L(G) = b*a ∪ {b}`.",
    explanation: "**Cũng chấp nhận:** mọi văn phạm LL(1) khác sinh đúng `b*a ∪ {b}`, nếu có kiểm lại bảng.\n\n**Dễ mất điểm:** sửa xong mất xâu `b` hoặc xâu `a`; không kiểm lại bảng của `G'`.",
    ref: "Bài 7 tr.14, 22, 24–25"
  }, {
    id: "ch7-tl6", type: "scenario", level: 3, essay: true, tags: ["vet-phan-tich", "bang-phan-tich"],
    stem: "**Tự luận 6 (Ghi vết phát hiện lỗi).** Dùng bảng phân tích LL(1) (trang 29) của văn phạm (ký hiệu bắt đầu `E`):\n```\nE  → T E'\nE' → + T E' | ε\nT  → F T'\nT' → * F T' | ε\nF  → ( E ) | id\n```\nGhi vết để phát hiện lỗi cho hai xâu:\n(1) `id * + id`\n(2) `( )`\nChỉ rõ bước lỗi, ô gây lỗi và viết thông báo lỗi theo mẫu trang 21. Tính bước 1 là cấu hình ban đầu; mỗi lần thay sản xuất hoặc `push` là một bước.",
    images: ["ch07-bang-bt"],
    lookup: ["ch07-bao-loi"],
    parts: [{
      type: "single",
      stem: "(1) Xâu `id * + id` gặp lỗi ở bước nào, ô nào?",
      options: [
        { id: "a", text: "Bước 7, ô `M[F, +]`", why: "Đúng: sau khi `push` dấu `*` ở bước 6, đỉnh stack là `F` còn đầu đọc chỉ `+` ⇒ `M[F, +] = Error`." },
        { id: "b", text: "Bước 5, ô `M[T', *]`", why: "`M[T', *] = T' → * F T'` hợp lệ." },
        { id: "c", text: "Bước 7, ô `M[T, +]`", why: "Ở bước 5 dùng `T' → * F T'`, nên sau `push(*)` ở bước 6 đỉnh stack là `F`, không phải `T`." },
        { id: "d", text: "Bước 9, ô `M[E', $]`", why: "Lỗi xảy ra ngay ở bước 7 khi gặp `+` sau `*`." }
      ],
      answer: ["a"], explanation: "Vết dừng ở bước 7 tại `M[F, +]`."
    }, {
      type: "single",
      stem: "(2) Xâu `( )` gặp lỗi ở bước nào, ô nào?",
      options: [
        { id: "a", text: "Bước 5, ô `M[E, )]`", why: "Đúng: bước 4 `push` dấu `(` xong, bước 5 đỉnh stack là `E` và đầu đọc chỉ `)` ⇒ `M[E, )] = Error`." },
        { id: "b", text: "Bước 4, ô `M[(, (]`", why: "Khớp `(` là hợp lệ (`push`)." },
        { id: "c", text: "Bước 5, ô `M[E', )]`", why: "Đỉnh stack sau `F → ( E )` và `push(` là `E`, chưa phải `E'`." },
        { id: "d", text: "Bước 6, ô `M[), )]`", why: "Chưa đi qua được `E` ở bước 5." }
      ],
      answer: ["a"], explanation: "Vết dừng ở bước 5 tại `M[E, )]`."
    }],
    solution: "**(1) Vết** `id * + id`**:**\n```\nBước | Stack        | Xâu vào     | Hành động\n  1  | E #          | id * + id $ | E → T E'\n  2  | T E' #       | id * + id $ | T → F T'\n  3  | F T' E' #    | id * + id $ | F → id\n  4  | id T' E' #   | id * + id $ | push\n  5  | T' E' #      | * + id $    | T' → * F T'\n  6  | * F T' E' #  | * + id $    | push\n  7  | F T' E' #    | + id $      | lỗi M[F, +]\n```\n- Lỗi ở **bước 7**, ô **`M[F, +]`**.\n- Thông báo lỗi: \"Không thể suy dẫn ra xâu bắt đầu bởi `+` từ ký hiệu không kết thúc `F`.\" (thiếu toán hạng sau `*`).\n\n**(2) Vết `( )`:**\n```\nBước | Stack         | Xâu vào | Hành động\n  1  | E #           | ( ) $   | E → T E'\n  2  | T E' #        | ( ) $   | T → F T'\n  3  | F T' E' #     | ( ) $   | F → ( E )\n  4  | ( E ) T' E' # | ( ) $   | push\n  5  | E ) T' E' #   | ) $     | lỗi M[E, )]\n```\n- Lỗi ở **bước 5**, ô **`M[E, )]`**.\n- Thông báo lỗi: \"Không thể suy dẫn ra xâu bắt đầu bởi `)` từ ký hiệu không kết thúc `E`.\" (biểu thức trong ngoặc bị rỗng).",
    explanation: "**Dễ mất điểm:** báo lỗi sớm ở dấu `*` hoặc `(` (hai ký hiệu này đọc qua bình thường); ghi ô lỗi theo ký hiệu đã đọc thay vì ký hiệu vào hiện tại.",
    ref: "Bài 7 tr.21, 27, 29–30"
  },

  /* ============ ĐỀ NÂNG CAO (design/ch07-nang-cao.md, duyệt 19/12/2026) ============
     Theo dạng đề Stanford CS143, UW CSE 401, UPC, GATE CS, Polito (nguồn: refs/ch07-nang-cao/).
     Văn phạm do Claude soạn theo dạng đề, không chép nguyên văn; đáp án kiểm bằng web/tools/check-ch07.js. */
  {
    id: "ch7-q37", type: "single", level: 2, tags: ["vet-phan-tich", "tien-dinh"],
    stem: "Cho văn phạm LL(1):\n```\nS → x A B\nA → y C\nB → z\nC → w\n```\nKhi phân tích xâu `x y w z`, bộ phân tích tiền định dùng (thay đỉnh stack bằng vế phải) các sản xuất theo **thứ tự** nào?",
    options: [
      { id: "a", text: "`S → x A B`, `A → y C`, `C → w`, `B → z`", why: "Đúng: luôn thay ký hiệu không kết thúc ở **đỉnh** stack, tức ký hiệu không kết thúc **trái nhất** chưa khai triển; dãy sản xuất chính là suy dẫn trái `S ⇒ xAB ⇒ xyCB ⇒ xywB ⇒ xywz`." },
      { id: "b", text: "`S → x A B`, `B → z`, `A → y C`, `C → w`", why: "Đây là thứ tự của suy dẫn **phải** (khai triển ký hiệu phải nhất trước). LL(1) cho suy dẫn trái." },
      { id: "c", text: "`C → w`, `A → y C`, `B → z`, `S → x A B`", why: "Đây là thứ tự thu gọn của phân tích **dưới lên** (đọc ngược suy dẫn phải), không phải trên xuống." },
      { id: "d", text: "`S → x A B`, `A → y C`, `B → z`, `C → w`", why: "Đây là thứ tự duyệt cây theo tầng. Sau `A → y C` và khớp `y`, đỉnh stack là `C` (nằm trên `B`), nên phải dùng `C → w` trước `B → z`." }
    ],
    answer: ["a"],
    explanation: "Vết: `S #` → `S → xAB` → `x A B #` push → `A B #` → `A → yC` → `y C B #` push → `C B #` → `C → w` → `w B #` push → `B #` → `B → z` → `z #` push → `#` nhận. Các sản xuất xuất hiện theo đúng thứ tự suy dẫn trái: đó là nghĩa của chữ L thứ hai trong LL(1). Theo dạng đề Stanford CS143 giữa kỳ 2012 bài 4(i); văn phạm do Claude soạn.",
    ref: "Bài 7 tr.4, 23"
  }, {
    id: "ch7-q38", type: "multi", level: 3, adv: true, ext: "part", partial: true, tags: ["nhap-nhang-ll1", "xung-dot-ll1", "khu-de-quy-trai"],
    stem: "Chọn **tất cả** các phát biểu **đúng** về quan hệ giữa văn phạm nhập nhằng và bảng phân tích LL(1).",
    options: [
      { id: "a", text: "Nếu văn phạm nhập nhằng thì bảng `M` chắc chắn có ít nhất một ô chứa ≥ 2 sản xuất", why: "Đúng: hai suy dẫn trái khác nhau của cùng một xâu phải rẽ nhánh ở cùng một ký hiệu `A` khi đang xét cùng một token; cả hai sản xuất khi đó đều nằm trong một ô `M[A, a]`." },
      { id: "b", text: "Với `E → E + E | E * E | ( E ) | id`, nếu bộ phân tích biết `*` ưu tiên hơn `+` thì nhìn 1 token vẫn chọn được sản xuất cho `E`", why: "Sai: khi chọn sản xuất cho `E`, token đang xét là `id` hoặc `(` của toán hạng đầu; toán tử chưa đọc tới nên độ ưu tiên không giúp được gì. Văn phạm còn đệ quy trái." },
      { id: "c", text: "Văn phạm không nhập nhằng thì là LL(1)", why: "Sai: `E → E + T | T`, `T → id` không nhập nhằng nhưng đệ quy trái nên ô `M[E, id]` có hai sản xuất." },
      { id: "d", text: "Khử đệ quy trái `E → E + E | E * E | id` được `E → id E'`, `E' → + E E' | * E E' | ε`; văn phạm mới là LL(1)", why: "Sai: `+ ∈ FOLLOW(E')` (vì `E` đứng trước `E'` trong `E' → + E E'`), nên ô `M[E', +]` chứa cả `E' → + E E'` và `E' → ε`." },
      { id: "e", text: "Văn phạm `E → id E'`, `E' → + E E' | * E E' | ε` vẫn cho xâu `id + id + id` hai cây suy dẫn", why: "Đúng: khử đệ quy trái giữ ngôn ngữ nhưng không khử được nhập nhằng; đây là lý do ô `M[E', +]` xung đột." }
    ],
    answer: ["a", "e"],
    explanation: "Văn phạm nhập nhằng không bao giờ là LL(1); khử đệ quy trái hay nhân tử trái không làm hết nhập nhằng. Muốn LL(1) phải viết lại văn phạm theo độ ưu tiên (như `E/T/F` trang 10). **Mở rộng ngoài slide:** slide không phát biểu trực tiếp \"nhập nhằng thì không LL(1)\". Theo dạng đề Stanford CS143 giữa kỳ 2012 bài 4(ii); các văn phạm do Claude soạn.",
    ref: "Bài 7 tr.5, 10, 22"
  }, {
    id: "ch7-q39", type: "table", level: 3, adv: true, mode: "set", tags: ["first", "follow", "epsilon"],
    stem: "Cho văn phạm (ký hiệu đầu `S`):\n```\nS → c A | B d\nA → a S | ε\nB → b A C B | ε\nC → e | ε\n```\nĐiền các tập dưới đây (dạng `{x, y}`, dùng `ε` hoặc `eps` cho xâu rỗng, `$` cho EOF).",
    corner: "Tập", cols: ["Kết quả"],
    rows: ["FIRST(S)", "FIRST(A C B)", "FOLLOW(A)", "FOLLOW(B)", "FOLLOW(C)"],
    answer: { "0|0": "{b, c, d}", "1|0": "{a, b, e, ε}", "2|0": "{b, d, e, $}", "3|0": "{d}", "4|0": "{b, d}" },
    explanation: "- `FIRST(S)`: từ `c A` có `c`; từ `B d`, `B` rỗng được nên có `FIRST(B)\\{ε} = {b}` và `d` ⇒ `{b, c, d}`.\n- `FIRST(A C B)`: cả ba đều rỗng được ⇒ `{a} ∪ {e} ∪ {b} ∪ {ε} = {a, b, e, ε}`.\n- `FOLLOW(B) = {d}`: từ `S → B d`; trong `B → b A C B`, `B` đứng cuối nên chỉ thêm chính `FOLLOW(B)`.\n- `FOLLOW(C)`: sau `C` là `B` ⇒ `FIRST(B)\\{ε} = {b}`, và `B` rỗng được ⇒ thêm `FOLLOW(B) = {d}` ⇒ `{b, d}`.\n- `FOLLOW(A)` và `FOLLOW(S)` phụ thuộc vòng: `S → c A` cho `FOLLOW(S) ⊆ FOLLOW(A)`, `A → a S` cho `FOLLOW(A) ⊆ FOLLOW(S)`, nên hai tập bằng nhau. Từ `B → b A C B`: `FIRST(C B)\\{ε} = {e, b}` và `C B` rỗng được ⇒ thêm `FOLLOW(B) = {d}`. Cộng `$ ∈ FOLLOW(S)` ⇒ `FOLLOW(A) = {b, d, e, $}`.\n\nLỗi hay gặp: quên `d` trong `FIRST(S)`; dừng `FIRST(A C B)` ở `A`; lấy `FOLLOW(A) = {e}` (quên `C`, rồi `B` rỗng được); dừng tính khi gặp vòng phụ thuộc. Theo dạng đề GATE CS 2021; văn phạm do Claude soạn.",
    ref: "Bài 7 tr.24–25"
  }, {
    id: "ch7-q40", type: "table", level: 3, adv: true, mode: "text", tags: ["bang-phan-tich", "follow", "epsilon"],
    stem: "Cho văn phạm LL(1) sau (ký hiệu bắt đầu `S`, các sản xuất đã đánh số):\n```\n(1) S → c A      (2) S → B d\n(3) A → a S      (4) A → ε\n(5) B → b A C B  (6) B → ε\n(7) C → e        (8) C → ε\n```\nĐiền 6 ô của bảng `M`: gõ **số sản xuất** hoặc `-` nếu là ô lỗi.",
    corner: "Ô", cols: ["Nội dung"],
    rows: ["M[S, b]", "M[A, e]", "M[A, c]", "M[B, d]", "M[C, b]", "M[B, e]"],
    answer: { "0|0": "2", "1|0": "4", "2|0": "-", "3|0": "6", "4|0": "8", "5|0": "-" },
    explanation: "- `M[S, b] = (2)`: `FIRST(B d) = {b, d}` chứa `b` (dễ nhầm là lỗi vì `S` không có vế phải nào bắt đầu bằng `b`).\n- `M[A, e] = (4)`: `A → ε` điền vào các cột của `FOLLOW(A) = {b, d, e, $}`.\n- `M[A, c] = -`: `c ∉ FIRST(a S)` và `c ∉ FOLLOW(A)`; không điền `A → ε` vào mọi ô trống.\n- `M[B, d] = (6)`: `FOLLOW(B) = {d}`.\n- `M[C, b] = (8)`: `FOLLOW(C) = {b, d}`.\n- `M[B, e] = -`: `e ∉ FOLLOW(B)`.\nTheo dạng đề GATE CS 2021 (điền các ô đánh số, có lựa chọn ô trống); văn phạm do Claude soạn.",
    ref: "Bài 7 tr.22"
  }, {
    id: "ch7-q41", type: "single", level: 3, adv: true, tags: ["nhan-tu-trai", "tien-to-an"],
    stem: "Cho văn phạm lệnh (ký hiệu kết thúc: `x`, `:=`, `e`, `(`, `)`, `go`):\n```\nSt   → x := e | Call\nCall → x ( ) | go x\n```\nCách viết lại nào **vừa là LL(1) vừa giữ nguyên ngôn ngữ**?",
    options: [
      { id: "a", text: "`St → x St' | go x`, `St' → := e | ( )`", why: "Đúng: thế `Call` vào `St` để lộ tiền tố chung `x`, rồi nhân tử trái. Bảng mới không ô nào có 2 sản xuất." },
      { id: "b", text: "Không cần sửa: hai vế phải của `St` bắt đầu bằng `x` và `Call`, khác nhau", why: "Sai: `FIRST(Call) = {x, go}` chứa `x`, nên ô `M[St, x]` có cả `St → x := e` và `St → Call`. Tiền tố chung bị ẩn sau ký hiệu không kết thúc." },
      { id: "c", text: "Giữ `St → x := e | Call`, chỉ nhân tử trái `Call → x Call' | go x`, `Call' → ( )`", why: "Sai: `Call` vốn không có tiền tố chung; xung đột nằm ở `St`, và `M[St, x]` vẫn còn hai sản xuất." },
      { id: "d", text: "`St → x St' | Call`, `St' → := e | ( )`, giữ nguyên `Call → x ( ) | go x`", why: "Sai: vẫn còn `St → Call` với `x ∈ FIRST(Call)`, nên `M[St, x]` vẫn xung đột." }
    ],
    answer: ["a"],
    explanation: "Tiền tố chung không phải lúc nào cũng nhìn thấy ngay: phải xét `FIRST` của từng vế phải. Ở đây `FIRST(Call) = {x, go}` trùng `x` với `x := e`. Cách sửa: thế `Call` vào (`St → x := e | x ( ) | go x`), rồi nhân tử trái theo giải thuật trang 14. Bài 8 (tự luận `AssignSt`) có dạng này ở mức khó hơn. Theo dạng đề UW CSE 401 (2022) bài 2b; văn phạm do Claude soạn.",
    ref: "Bài 7 tr.11–14, 22"
  }, {
    id: "ch7-q42", type: "multi", level: 3, adv: true, partial: true, tags: ["bang-phan-tich", "xung-dot-ll1", "follow", "epsilon"],
    stem: "Chọn **tất cả** các văn phạm mà bảng `M` **không** có ô nào chứa ≥ 2 sản xuất khác nhau (ký hiệu đầu là ký hiệu bên trái của luật đầu tiên).",
    options: [
      { id: "a", text: "`S → [ A B ]`, `A → x A x | y`, `B → z B z | y`", why: "Đúng: không có sản xuất ε nên `FOLLOW` không dùng khi điền bảng; mỗi ký hiệu có các vế phải bắt đầu bằng ký hiệu kết thúc khác nhau. Bẫy: `y` vừa thuộc `FIRST(A)` vừa thuộc `FOLLOW(A)`, nhưng điều đó chỉ gây xung đột khi `A` rỗng được." },
      { id: "b", text: "`S → a S b | b S a | ε`", why: "Có xung đột: `FOLLOW(S) = {a, b, $}` (vì `S` đứng trước `b` và trước `a`), nên `S → ε` rơi vào cột `a` và `b`, trùng với `S → a S b` và `S → b S a`." },
      { id: "c", text: "`P → ( P ) P | ε`", why: "Đúng: `FOLLOW(P) = {), $}` rời với `FIRST(( P ) P) = {(}`; có ε và `P` đứng cuối vẫn LL(1)." },
      { id: "d", text: "`S → A c B`, `A → a | ε`, `B → b | ε`", why: "Đúng: `FOLLOW(A) = {c}` khác `a`; `FOLLOW(B) = {$}` khác `b`. Có hai ký hiệu rỗng được mà vẫn không xung đột." },
      { id: "e", text: "`S → x T | y`, `T → U z | x`, `U → x U | ε`", why: "Có xung đột: `FIRST(U z) = {x, z}` chứa `x`, nên ô `M[T, x]` có cả `T → U z` và `T → x`. Tiền tố chung `x` lộ ra qua `FIRST`." }
    ],
    answer: ["a", "c", "d"],
    explanation: "Hai mẹo bị phá: \"có ε là đáng ngờ\" (`P → ( P ) P | ε` và `S → A c B` không xung đột) và \"`FIRST(A) ∩ FOLLOW(A) ≠ ∅` là xung đột\" (`S → [ A B ]` cho thấy điều này chỉ đúng khi `A` rỗng được). Cách chắc chắn là điền các ô liên quan. Văn phạm `S → a S b | b S a | ε` theo dạng một bài tập Polito, trong đó nguồn ghi nhầm văn phạm cùng kiểu là LL(1); văn phạm `S → [ A B ]` theo dạng đề UPC (2022) bài 4. Các văn phạm do Claude soạn.",
    ref: "Bài 7 tr.22, 24–25"
  }, {
    id: "ch7-q43", type: "single", level: 4, adv: true, tags: ["nhan-tu-trai", "tien-to-an", "xung-dot-ll1"],
    stem: "Cho `A → x A A y | x A A z | x y | y`. Nhân tử trái đúng giải thuật trang 14 (tiền tố chung dài nhất `x`, rồi lặp lại cho `A'`) được:\n```\nA   → x A' | y\nA'  → A A A'' | y\nA'' → y | z\n```\nKết luận nào **đúng**?",
    lookup: ["ch07-nhan-tu"],
    options: [
      { id: "a", text: "Chưa LL(1): ô `M[A', y]` chứa `A' → A A A''` và `A' → y`, vì `y ∈ FIRST(A)`", why: "Đúng: `FIRST(A A A'') = FIRST(A) = {x, y}` chứa `y`, trùng với vế phải `y`. Tiền tố chung giờ ẩn sau ký hiệu `A`." },
      { id: "b", text: "Đã LL(1), vì không còn hai vế phải nào có tiền tố chung", why: "Sai: chỉ hết tiền tố chung **nhìn thấy được**; phải tính `FIRST` của từng vế phải mới biết." },
      { id: "c", text: "Chưa LL(1), do ô `M[A, x]`", why: "Sai: hàng `A` có `x A'` ở cột `x` và `y` ở cột `y`, không trùng." },
      { id: "d", text: "Chưa LL(1), do ô `M[A'', y]` vì `y ∈ FOLLOW(A'')`", why: "Sai: `A''` không có sản xuất ε nên `FOLLOW(A'')` không dùng khi điền bảng; `M[A'', y]` chỉ có `A'' → y`." }
    ],
    answer: ["a"],
    explanation: "Sau nhân tử trái vẫn phải dựng (ít nhất các ô nghi ngờ của) bảng. Ở đây `FIRST(A) = {x, y}` nên `A' → A A A''` và `A' → y` cùng bắt đầu được bằng `y`. Theo dạng một bài tập Polito (biến đổi văn phạm); văn phạm do Claude soạn. Script kiểm: văn phạm sau nhân tử trái giữ nguyên ngôn ngữ và xung đột duy nhất ở `M[A', y]`.",
    ref: "Bài 7 tr.14, 22"
  }, {
    id: "ch7-q44", type: "scenario", level: 4, adv: true, tags: ["nhan-tu-trai", "follow", "bang-phan-tich", "xung-dot-ll1"],
    stem: "Văn phạm đường dẫn tệp (ký hiệu kết thúc: `id`, `/`, `.`, `e`; ví dụ xâu `id / id . e`, `id / id / id . e`):\n```\nF → P / P . e\nP → id | id / P\n```\nĐã nhân tử trái `P` thành `P → id P'`, `P' → / P | ε` (giữ nguyên luật của `F`).",
    parts: [{
      type: "single",
      stem: "(a) `FOLLOW(P')` bằng bao nhiêu?",
      options: [
        { id: "a", text: "`{/, .}`", why: "Đúng: `FOLLOW(P') = FOLLOW(P)`; `P` thứ nhất trong `F → P / P . e` đứng trước `/`, `P` thứ hai đứng trước `.`." },
        { id: "b", text: "`{.}`", why: "Quên `P` thứ nhất của luật `F`, đứng trước `/`." },
        { id: "c", text: "`{/, ., $}`", why: "`P` không đứng cuối vế phải nào của `F`, nên `$` không vào `FOLLOW(P)`." },
        { id: "d", text: "`{$}`", why: "Nhầm `P'` đứng cuối thì chỉ có `$`; phải lấy `FOLLOW(P)`." }
      ],
      answer: ["a"], explanation: "`P' → ε` đứng cuối `P → id P'` nên `FOLLOW(P') = FOLLOW(P) = {/, .}`."
    }, {
      type: "single",
      stem: "(b) Ô nào của bảng `M` chứa 2 sản xuất?",
      options: [
        { id: "a", text: "`M[P', /]`: `P' → / P` và `P' → ε`", why: "Đúng: `/ ∈ FIRST(/ P)` và `/ ∈ FOLLOW(P')`." },
        { id: "b", text: "`M[P, id]`", why: "Sau nhân tử trái, hàng `P` chỉ còn `P → id P'`." },
        { id: "c", text: "`M[P', .]`", why: "Ô này chỉ có `P' → ε`." },
        { id: "d", text: "Không có ô nào, văn phạm đã LL(1)", why: "Nhân tử trái xong vẫn có thể xung đột qua `FOLLOW`." }
      ],
      answer: ["a"], explanation: "Xung đột duy nhất là `M[P', /]`."
    }, {
      type: "single",
      stem: "(c) Vì sao `/` nằm trong `FOLLOW(P')`?",
      options: [
        { id: "a", text: "Vì `/` đứng ngay sau `P` thứ nhất trong luật `F → P / P . e`", why: "Đúng: gốc của xung đột nằm ở luật **dùng** `P`, không nằm ở luật của `P`." },
        { id: "b", text: "Vì `P' → / P` tự sinh ra `/`", why: "Đó là lý do `/ ∈ FIRST(/ P)`, không phải lý do `/ ∈ FOLLOW(P')`." },
        { id: "c", text: "Vì `$ ∈ FOLLOW(F)`", why: "`FOLLOW(F)` không chảy vào `FOLLOW(P)` vì `P` không đứng cuối luật của `F`." },
        { id: "d", text: "Vì nhân tử trái làm sai", why: "Nhân tử trái `P → id P'`, `P' → / P | ε` là đúng giải thuật trang 14." }
      ],
      answer: ["a"], explanation: "Khi bộ phân tích đang ở `P'` và gặp `/`, nó không biết `/` này còn thuộc tên thư mục (dùng `P' → / P`) hay là dấu `/` của luật `F` (dùng `P' → ε`)."
    }, {
      type: "single",
      stem: "(d) Thay luật của `F` bằng luật nào để **vừa giữ ngôn ngữ vừa** được LL(1) (giữ `P → id P'`, `P' → / P | ε`)?",
      options: [
        { id: "a", text: "`F → id / P . e`", why: "Đúng: `id / P` sinh đúng `id (/ id)⁺` như `P / P`; giờ `P` chỉ đứng trước `.` nên `FOLLOW(P') = {.}`, hết xung đột." },
        { id: "b", text: "`F → P / id . e`", why: "Giữ ngôn ngữ nhưng `P` vẫn đứng trước `/`, nên `M[P', /]` vẫn xung đột." },
        { id: "c", text: "`F → P . e`", why: "Đổi ngôn ngữ: nhận cả `id . e` (không có `/` nào)." },
        { id: "d", text: "Giữ `F`, đổi thành `P → id | P / id`", why: "Giữ ngôn ngữ nhưng đệ quy trái, không LL(1)." }
      ],
      answer: ["a"], explanation: "Muốn hết xung đột phải bỏ `/` khỏi `FOLLOW(P)`: đưa dấu `/` đầu tiên vào luật của `F` trước `P`."
    }],
    explanation: "Nhân tử trái chỉ xử lý xung đột kiểu `FIRST`/`FIRST`; xung đột kiểu `FIRST`/`FOLLOW` phải sửa ở luật **dùng** ký hiệu đó. Script kiểm: `F → id / P . e` cùng ngôn ngữ với văn phạm gốc (mọi xâu tới 11 ký hiệu) và LL(1); `F → P / id . e` cùng ngôn ngữ nhưng vẫn xung đột. Theo dạng đề Stanford CS143 giữa kỳ 2012 bài 2 (văn phạm địa chỉ email); văn phạm do Claude soạn.",
    ref: "Bài 7 tr.14, 22, 25"
  }, {
    id: "ch7-q45", type: "scenario", level: 4, adv: true, ext: "part", tags: ["khu-de-quy-trai", "nhan-tu-trai", "xung-dot-ll1", "nhap-nhang-ll1"],
    stem: "Cho văn phạm (ký hiệu bắt đầu `A`):\n```\nA → A b A | A b | c\n```\nThực hiện các biến đổi để thử đưa về LL(1).",
    lookup: ["ch03-khu-de-quy-trai", "ch07-nhan-tu"],
    parts: [{
      type: "single",
      stem: "(a) Khử đệ quy trái theo công thức trang 7 được gì?",
      options: [
        { id: "a", text: "`A → c A'`, `A' → b A A' | b A' | ε`", why: "Đúng: `α₁ = b A`, `α₂ = b`, `β = c`." },
        { id: "b", text: "`A → c A'`, `A' → b A' | ε`", why: "Mất `α₁ = b A`: đổi ngôn ngữ (không sinh được `c b c`)." },
        { id: "c", text: "`A → c A' | ε`, `A' → b A A' | b A' | ε`", why: "Thêm xâu rỗng vào ngôn ngữ: nhầm có `β = ε`." },
        { id: "d", text: "`A → c A'`, `A' → A b A' | b A' | ε`", why: "Chép nhầm `α₁` thành `A b`: đổi ngôn ngữ." }
      ],
      answer: ["a"], explanation: "`A → Aα₁ | Aα₂ | β` với `α₁ = b A`, `α₂ = b`, `β = c` ⇒ `A → c A'`, `A' → b A A' | b A' | ε`."
    }, {
      type: "single",
      stem: "(b) `A'` còn tiền tố chung `b`. Nhân tử trái được gì?",
      options: [
        { id: "a", text: "`A' → b A'' | ε`, `A'' → A A' | A'`", why: "Đúng: `α = b`, `β₁ = A A'`, `β₂ = A'`, giữ `γ = ε`." },
        { id: "b", text: "`A' → b A'' | ε`, `A'' → A A' | ε`", why: "Thay `A'` bằng `ε`: đổi ngôn ngữ (mất các xâu có hai `b` liền nhau như `c b b`)." },
        { id: "c", text: "`A' → b A A'' | ε`, `A'' → A' | ε`", why: "Lấy tiền tố `b A` không phải tiền tố chung của cả hai vế phải." },
        { id: "d", text: "Không cần nhân tử trái, `A'` đã LL(1)", why: "Hai vế phải `b A A'` và `b A'` cùng bắt đầu bằng `b`." }
      ],
      answer: ["a"], explanation: "Theo giải thuật trang 14 với `α = b`."
    }, {
      type: "single",
      stem: "(c) Với văn phạm ở (b) (`A → c A'`, `A' → b A'' | ε`, `A'' → A A' | A'`), ô nào chứa 2 sản xuất khác nhau?",
      options: [
        { id: "a", text: "Chỉ `M[A', b]`: `A' → b A''` và `A' → ε`", why: "Đúng: `A` đứng trước `A'` trong `A'' → A A'`, và `FIRST(A') ∋ b`, nên `b ∈ FOLLOW(A) ⊆ FOLLOW(A')`." },
        { id: "b", text: "`M[A'', b]`, vì `A'' → A'` được điền hai lần (qua `FIRST(A')` và qua `FOLLOW(A'')`)", why: "Sai: ô này chứa **một** sản xuất `A'' → A'` được điền hai lần; đó không phải xung đột." },
        { id: "c", text: "`M[A, c]`", why: "Hàng `A` chỉ có `A → c A'`." },
        { id: "d", text: "Không ô nào", why: "Còn xung đột ở `M[A', b]`." }
      ],
      answer: ["a"], explanation: "Xung đột là hai sản xuất **khác nhau** trong một ô. Script kiểm: xung đột duy nhất là `M[A', b]`."
    }, {
      type: "single",
      ext: true, stem: "(d) Vì sao không cách khử đệ quy trái hay nhân tử trái nào làm văn phạm này thành LL(1)?",
      options: [
        { id: "a", text: "Văn phạm gốc nhập nhằng; xâu ngắn nhất có hai cây là `c b c b`", why: "Đúng: `c b c b` = `(c b c) b` theo `A → A b`, hoặc `c b (c b)` theo `A → A b A`. Văn phạm nhập nhằng thì luôn có ô xung đột." },
        { id: "b", text: "Văn phạm gốc nhập nhằng; xâu ngắn nhất có hai cây là `c b c`", why: "`c b c` chỉ có một cây (`A → A b A`)." },
        { id: "c", text: "Văn phạm gốc nhập nhằng; xâu ngắn nhất có hai cây là `c b c b c`", why: "Xâu này có hai cây nhưng không ngắn nhất." },
        { id: "d", text: "Văn phạm không nhập nhằng, chỉ cần đổi sang đệ quy phải", why: "Văn phạm nhập nhằng; đổi chiều đệ quy không làm hết nhập nhằng." }
      ],
      answer: ["a"], explanation: "**Mở rộng ngoài slide:** liên hệ nhập nhằng với ô xung đột. Script kiểm: trong các xâu dài tới 4 ký hiệu, chỉ `c b c b` có hai cây."
    }],
    explanation: "Chuỗi: khử đệ quy trái (α có tiền tố chung) → nhân tử trái cho `A'` → vẫn xung đột ở `M[A', b]` → nguyên nhân sâu là văn phạm gốc nhập nhằng. Muốn LL(1) phải viết lại từ ngôn ngữ: ngôn ngữ ở đây là `c (b | b c)*`, có văn phạm LL(1) `A → c A'`, `A' → b A'' | ε`, `A'' → c A' | A'` (script kiểm: cùng ngôn ngữ, LL(1)). Theo dạng đề Stanford CS143 bài viết số 2 (bài 3b); văn phạm do Claude soạn.",
    ref: "Bài 7 tr.7, 14, 22"
  }, {
    id: "ch7-q46", type: "multi", level: 4, adv: true, partial: true, tags: ["follow", "bang-phan-tich", "xung-dot-ll1", "epsilon"],
    stem: "Cho văn phạm (ký hiệu bắt đầu `S`):\n```\nS → x A y S | y S | ε\nA → S | z\n```\nMột lời giải chép tay có 6 dòng dưới đây. Chọn **tất cả** các dòng **sai**.",
    options: [
      { id: "a", text: "`FIRST(A) = {x, y, z, ε}`", why: "Dòng này đúng: `A → S` cho `FIRST(S) = {x, y, ε}`, cộng `z`." },
      { id: "b", text: "`FOLLOW(S) = {$}`", why: "Sai: `FOLLOW(A) = {y}` chảy vào `FOLLOW(S)` qua `A → S` (S đứng cuối), nên `FOLLOW(S) = {y, $}`." },
      { id: "c", text: "`FOLLOW(A) = {y}`", why: "Dòng này đúng: `A` chỉ xuất hiện trong `S → x A y S`, đứng trước `y`." },
      { id: "d", text: "Ô `M[A, y]` chứa `A → S` hai lần (do `y ∈ FIRST(S)` và do `y ∈ FOLLOW(A)`) nên là ô xung đột", why: "Sai: cùng **một** sản xuất điền hai lần không phải xung đột." },
      { id: "e", text: "Ô `M[S, y]` chứa `S → y S` và `S → ε` nên văn phạm không LL(1)", why: "Dòng này đúng: `y ∈ FOLLOW(S)` nên `S → ε` vào cột `y`, trùng `S → y S`." },
      { id: "f", text: "Ô `M[S, x]` chứa `S → x A y S` và `S → ε`", why: "Sai: `x ∉ FOLLOW(S)`, nên `S → ε` không vào cột `x`." }
    ],
    answer: ["b", "d", "f"],
    explanation: "Kết luận đúng: văn phạm **không** LL(1), xung đột duy nhất ở `M[S, y]`. Điểm dễ sai: `FOLLOW` đi qua luật đơn vị `A → S` theo chiều `FOLLOW(A) ⊆ FOLLOW(S)`; và ô chứa cùng một sản xuất hai lần vẫn chỉ là một lựa chọn. Theo dạng đề GATE CS 2012 (`S → aAbB | bAaB | ε`, `A → S`, `B → S`); văn phạm do Claude soạn.",
    ref: "Bài 7 tr.22, 25"
  }, {
    id: "ch7-tl7", type: "scenario", level: 3, adv: true, essay: true, tags: ["first", "follow", "bang-phan-tich", "vet-phan-tich", "epsilon"],
    stem: "**Tự luận 7.** Cho văn phạm (đánh số sản xuất, ký hiệu bắt đầu `S`):\n```\n(1) S → A x     (2) S → y B S\n(3) A → a B     (4) A → ε\n(5) B → b S c   (6) B → A d\n```\n(1) Tính `FIRST`, `FOLLOW` của `S, A, B`. (2) Dựng bảng `M`, kết luận có LL(1) không. (3) Ghi vết xâu `y b x c a d x`. (4) Ghi vết xâu `y b a x c x`, chỉ ô lỗi và viết thông báo lỗi theo mẫu trang 21. Khi ghi vết, bước 1 là cấu hình ban đầu; mỗi lần thay sản xuất hoặc `push` là một bước.\nHãy giải ra giấy trước, rồi trả lời các câu kiểm tra và đối chiếu lời giải.",
    lookup: ["ch07-bao-loi"],
    parts: [{
      type: "table",
      stem: "Điền `FIRST` và `FOLLOW` (dùng `ε` hoặc `eps`, `$` cho EOF):",
      corner: "Ký hiệu", cols: ["FIRST", "FOLLOW"],
      rows: ["S", "A", "B"],
      answer: { "0|0": "{a, x, y}", "0|1": "{c, $}", "1|0": "{a, ε}", "1|1": "{d, x}", "2|0": "{a, b, d}", "2|1": "{a, d, x, y}" }
    }, {
      type: "table",
      mode: "text",
      stem: "Điền bảng `M` (số sản xuất hoặc `-`):",
      corner: "Đỉnh \\ Vào", cols: ["a", "b", "c", "d", "x", "y", "$"],
      rows: ["S", "A", "B"],
      answer: {
        "0|0": "1", "0|1": "-", "0|2": "-", "0|3": "-", "0|4": "1", "0|5": "2", "0|6": "-",
        "1|0": "3", "1|1": "-", "1|2": "-", "1|3": "4", "1|4": "4", "1|5": "-", "1|6": "-",
        "2|0": "6", "2|1": "5", "2|2": "-", "2|3": "6", "2|4": "-", "2|5": "-", "2|6": "-"
      }
    }, {
      type: "single",
      stem: "Vết của `y b a x c x` dừng ở đâu?",
      options: [
        { id: "a", text: "Bước 8, ô `M[B, x]`", why: "Đúng: bước 6 dùng `A → a B`, bước 7 `push` `a`, bước 8 đỉnh stack là `B` còn đầu đọc là `x`." },
        { id: "b", text: "Bước 9, ô `M[c, x]`", why: "Không tới được bước 9: `M[B, x]` đã là lỗi." },
        { id: "c", text: "Bước 6, ô `M[A, a]`", why: "`M[A, a] = A → a B` hợp lệ." },
        { id: "d", text: "Không lỗi, xâu được nhận", why: "`x ∉ FIRST(B)`, mà `B` không rỗng được." }
      ],
      answer: ["a"], explanation: "Thông báo: \"Không thể suy dẫn ra xâu bắt đầu bởi `x` từ ký hiệu không kết thúc `B`\"."
    }],
    solution: "**(1) FIRST:** `FIRST(A) = {a, ε}`. `FIRST(B)`: từ `b S c` có `b`; từ `A d`, `A` rỗng được ⇒ `{a, d}` ⇒ `{a, b, d}`. `FIRST(S)`: từ `A x` ⇒ `{a, x}`; từ `y B S` ⇒ `y` ⇒ `{a, x, y}`.\n**FOLLOW:** `FOLLOW(S) = {$}` ∪ `{c}` (từ `B → b S c`); trong `S → y B S`, `S` đứng cuối nên chỉ thêm chính nó ⇒ `{c, $}`. `FOLLOW(A)`: từ `S → A x` có `x`, từ `B → A d` có `d` ⇒ `{d, x}`. `FOLLOW(B)`: từ `S → y B S` có `FIRST(S) = {a, x, y}`; từ `A → a B`, `B` đứng cuối ⇒ thêm `FOLLOW(A) = {d, x}` ⇒ `{a, d, x, y}`.\n\n**(2) Bảng M** (ghi số sản xuất, ô trống là lỗi):\n```\n     a     b     c     d     x     y     $\nS    (1)                     (1)   (2)\nA    (3)               (4)   (4)\nB    (6)   (5)         (6)\n```\n`A → ε` điền ở các cột thuộc `FOLLOW(A) = {d, x}`. Không ô nào\n có 2 sản xuất ⇒ **LL(1)**.\n\n**(3) Vết** `y b x c a d x` (16 dòng):\n```\nBước | Stack        | Xâu vào          | Hành động\n  1  | S #          | y b x c a d x $  | S → y B S\n  2  | y B S #      | y b x c a d x $  | push\n  3  | B S #        | b x c a d x $    | B → b S c\n  4  | b S c S #    | b x c a d x $    | push\n  5  | S c S #      | x c a d x $      | S → A x\n  6  | A x c S #    | x c a d x $      | A → ε\n  7  | x c S #      | x c a d x $      | push\n  8  | c S #        | c a d x $        | push\n  9  | S #          | a d x $          | S → A x\n 10  | A x #        | a d x $          | A → a B\n 11  | a B x #      | a d x $          | push\n 12  | B x #        | d x $            | B → A d\n 13  | A d x #      | d x $            | A → ε\n 14  | d x #        | d x $            | push\n 15  | x #          | x $              | push\n 16  | #            | $                | nhận\n```\n**(4) Vết** `y b a x c x` (xâu khác với ý (3); hành động bắt đầu khác từ bước 6):\n```\nBước | Stack        | Xâu vào          | Hành động\n  1  | S #          | y b a x c x $    | S → y B S\n  2  | y B S #      | y b a x c x $    | push\n  3  | B S #        | b a x c x $      | B → b S c\n  4  | b S c S #    | b a x c x $      | push\n  5  | S c S #      | a x c x $        | S → A x\n  6  | A x c S #    | a x c x $        | A → a B\n  7  | a B x c S #  | a x c x $        | push\n  8  | B x c S #    | x c x $          | lỗi: M[B, x] trống\n```\nÔ `M[B, x]` là lỗi. Thông báo: \"Không thể suy dẫn ra xâu bắt đầu bởi `x` từ `B`\".",
    explanation: "**Thang điểm (10):** FIRST 1,5 · FOLLOW 2 · bảng 2,5 · kết luận 0,5 · vết (3) 2,5 · lỗi (4) 1. Sai hay gặp: `FIRST(B) = {b}` (quên `B → A d` với `A` rỗng được); `FOLLOW(B)` thiếu `a`, `x`; điền `A → ε` vào mọi ô trống của hàng `A`; quên phần `c S` dưới đỉnh stack ở bước 5–8. Theo dạng đề Stanford CS143 bài viết số 2 (bài 4); văn phạm do Claude soạn.",
    ref: "Bài 7 tr.21–25, 27"
  }, {
    id: "ch7-tl8", type: "scenario", level: 4, adv: true, essay: true, tags: ["follow", "bang-phan-tich", "xung-dot-ll1", "nhan-tu-trai", "epsilon"],
    stem: "**Tự luận 8 (Sửa ít nhất có thể).** Cho văn phạm khai báo (ký hiệu đầu `P`):\n```\n(1) P  → k L O e\n(2) L  → i L'      (3) L' → , L      (4) L' → ε\n(5) O  → Q R\n(6) Q  → p         (7) Q  → ε\n(8) R  → p q       (9) R  → ε\n```\n(1) Tính `FIRST`, `FOLLOW`. (2) Dựng bảng, chỉ **mọi** ô xung đột. (3) Chỉ sửa các luật của `O`, `Q`, `R` (giữ nguyên `P`, `L`, `L'`) để được LL(1); giải thích vì sao ngôn ngữ của `O` không đổi. (4) Dựng lại các hàng mới của bảng, ghi vết `k i , i p q e` và `k i p p e`.\nHãy giải ra giấy trước, rồi trả lời các câu kiểm tra và đối chiếu lời giải.",
    parts: [{
      type: "table",
      stem: "Điền `FOLLOW` của văn phạm **gốc** (dùng `$` cho EOF):",
      corner: "Ký hiệu", cols: ["FOLLOW"],
      rows: ["L", "O", "Q", "R"],
      placeholder: { "0|0": "{x, y, $}", "1|0": "{x, y, $}", "2|0": "{x, y, $}", "3|0": "{x, y, $}" },
      answer: { "0|0": "{e, p}", "1|0": "{e}", "2|0": "{e, p}", "3|0": "{e}" }
    }, {
      type: "single",
      stem: "Bảng của văn phạm gốc có những ô xung đột nào?",
      options: [
        { id: "a", text: "Chỉ `M[Q, p]`: `Q → p` và `Q → ε`", why: "Đúng: `p ∈ FOLLOW(Q)` vì `R` đứng sau `Q` bắt đầu bằng `p`." },
        { id: "b", text: "`M[Q, p]` và `M[R, p]`", why: "`M[R, p]` chỉ có `R → p q` (`FOLLOW(R) = {e}`)." },
        { id: "c", text: "`M[Q, p]` và `M[L', p]`", why: "`M[L', p]` chỉ có `L' → ε`; `FIRST(, L) = {,}`." },
        { id: "d", text: "Không có, văn phạm đã LL(1)", why: "Có xung đột ở `M[Q, p]`." }
      ],
      answer: ["a"], explanation: "Ô `M[O, p]` chỉ có `O → Q R` (một sản xuất), không xung đột."
    }, {
      type: "single",
      stem: "Cách sửa nào đúng (giữ ngôn ngữ, LL(1))?",
      options: [
        { id: "a", text: "`O → p O' | ε`, `O' → p q | q | ε`", why: "Đúng: `O` sinh đúng 4 xâu `ε`, `p`, `p q`, `p p q`; `FOLLOW(O') = {e}` rời với `{p, q}`." },
        { id: "b", text: "Đổi `R → q | ε`", why: "Đổi ngôn ngữ: mất `p p q`, thêm `q`." },
        { id: "c", text: "`O → p O' | ε`, `O' → p q | ε`", why: "Đổi ngôn ngữ: mất `p q` (khi `Q = ε`, `R = p q`)." },
        { id: "d", text: "Nhân tử trái `Q → p Q' | ε`, `Q' → ε`", why: "Không đổi gì: `M[Q, p]` vẫn có hai sản xuất." }
      ],
      answer: ["a"], explanation: "Gộp `Q R` thành một ký hiệu rồi nhân tử trái theo `p`."
    }],
    solution: "**(1)** `FIRST(P) = {k}`, `FIRST(L) = {i}`, `FIRST(L') = {,, ε}`, `FIRST(O) = FIRST(Q) = FIRST(R) = {p, ε}`. `FOLLOW(P) = {$}`; `FOLLOW(L) = FOLLOW(L') = FIRST(O e)\\{ε} = {p, e}`; `FOLLOW(O) = {e}`; `FOLLOW(Q) = FIRST(R)\\{ε} ∪ FOLLOW(O) = {p, e}`; `FOLLOW(R) = {e}`.\n\n**(2)** Bảng `M` (ghi số sản xuất, ô trống là lỗi):\n```\n     k     i     ,     p          q     e     $\nP    (1)\nL          (2)\nL'               (3)   (4)              (4)\nO                      (5)              (5)\nQ                      (6), (7)         (7)\nR                      (8)              (9)\n```\n`M[Q, p]` chứa `(6) Q → p` và `(7) Q → ε` ⇒ **không LL(1)**. Các ô khác (kể cả `M[L', p] = (4)`, `M[O, p] = (5)`, `M[R, p] = (8)`) chỉ có một sản xuất.\n\n**(3)** Ngôn ngữ của `O`: `Q` chọn `p` hoặc `ε`, `R` chọn `p q` hoặc `ε` ⇒ đúng 4 xâu `ε`, `p`, `p q`, `p p q`. Viết lại: `O → p O' | ε`, `O' → p q | q | ε` (`p O'` sinh `p`, `p p q`, `p q`). `FOLLOW(O') = FOLLOW(O) = {e}`; ba vế phải của `O'` bắt đầu bằng `p`, `q`, rỗng ⇒ không xung đột.\n\n**(4)** Hàng mới: `M[O, p] = O → p O'`, `M[O, e] = O → ε`; `M[O', p] = O' → p q`, `M[O', q] = O' → q`, `M[O', e] = O' → ε`.\n```\nBước | Stack       | Xâu vào          | Hành động\n  1  | P #         | k i , i p q e $  | P → k L O e\n  2  | k L O e #   | k i , i p q e $  | push\n  3  | L O e #     | i , i p q e $    | L → i L'\n  4  | i L' O e #  | i , i p q e $    | push\n  5  | L' O e #    | , i p q e $      | L' → , L\n  6  | , L O e #   | , i p q e $      | push\n  7  | L O e #     | i p q e $        | L → i L'\n  8  | i L' O e #  | i p q e $        | push\n  9  | L' O e #    | p q e $          | L' → ε\n 10  | O e #       | p q e $          | O → p O'\n 11  | p O' e #    | p q e $          | push\n 12  | O' e #      | q e $            | O' → q\n 13  | q e #       | q e $            | push\n 14  | e #         | e $              | push\n 15  | #           | $                | nhận\n```\nVết `k i p p e`:\n```\nBước | Stack       | Xâu vào      | Hành động\n  1  | P #         | k i p p e $  | P → k L O e\n  2  | k L O e #   | k i p p e $  | push\n  3  | L O e #     | i p p e $    | L → i L'\n  4  | i L' O e #  | i p p e $    | push\n  5  | L' O e #    | p p e $      | L' → ε\n  6  | O e #       | p p e $      | O → p O'\n  7  | p O' e #    | p p e $      | push\n  8  | O' e #      | p e $        | O' → p q\n  9  | p q e #     | p e $        | push\n 10  | q e #       | e $          | lỗi M[q, e]\n```\nLỗi ở bước 10: đỉnh stack là `q` nhưng ký hiệu vào là `e`, tức thiếu `q` trước `e`.",
    explanation: "**Thang điểm (10):** (1) 2 · (2) 2 · (3) sửa 2,5, giải thích 1 · (4) bảng 1, vết 1,5. **Cũng chấp nhận:** mọi văn phạm LL(1) cho `O` đúng 4 xâu trên (vd đổi thứ tự `O' → q | p q | ε`). Sai hay gặp: `FOLLOW(Q) = {e}` (quên `R` bắt đầu bằng `p`); báo thêm xung đột ở `M[L', p]` (tưởng có ε là đáng ngờ); sửa `R → q | ε` (đổi ngôn ngữ); báo lỗi ở `M[O', e]` (`O'` đã được thay ở bước 8). Theo dạng đề UPC (2022) bài 5; văn phạm do Claude soạn.",
    ref: "Bài 7 tr.11–14, 22, 25, 27"
  },

  /* ---- Câu cơ bản bổ sung (mức 1–2), thiết kế: design/ch07-co-ban.md ---- */
  {
    id: "ch7-q47", type: "single", level: 1, tags: ["quay-lui"],
    stem: "Bộ phân tích trên xuống **quay lui** phải quay lui khi nào?",
    options: [
      { id: "a", text: "Khi lựa chọn dẫn đến ký hiệu không phù hợp với ký hiệu đang xét", why: "Đúng ý trang 3." },
      { id: "b", text: "Khi gặp một ký hiệu không kết thúc", why: "Gặp ký hiệu không kết thúc thì chọn một sản xuất để thử, chưa phải quay lui." },
      { id: "c", text: "Khi gặp một sản xuất có vế phải là `ε`", why: "`ε` là một vế phải bình thường." },
      { id: "d", text: "Khi đã đọc hết xâu vào và cây đã hoàn chỉnh", why: "Khi đó phân tích đã thành công." }
    ],
    answer: ["a"],
    explanation: "Thử một sản xuất, thấy không khớp thì quay lại thử sản xuất khác.",
    ref: "Bài 7 tr.3"
  }, {
    id: "ch7-q48", type: "single", level: 1, tags: ["tien-dinh", "first"],
    stem: "Để tránh quay lui, với ký hiệu không kết thúc `A` và ký hiệu xem trước `t`, bộ phân tích cần trả lời câu hỏi nào?",
    options: [
      { id: "a", text: "Sản xuất nào của `A` sinh ra được xâu bắt đầu bởi `t`?", why: "Đúng câu hỏi ở trang 3." },
      { id: "b", text: "`t` có xuất hiện ở đâu đó trong vế phải của `A` không?", why: "`t` nằm giữa hay cuối vế phải không giúp chọn; cần biết `t` có đứng **đầu** xâu sinh ra không." },
      { id: "c", text: "Sản xuất nào của `A` có vế phải ngắn nhất?", why: "Độ dài vế phải không liên quan đến ký hiệu đang xét." },
      { id: "d", text: "Sản xuất nào của `A` được viết trước?", why: "Thứ tự viết chỉ dùng khi thử lần lượt, tức là quay lui." }
    ],
    answer: ["a"],
    explanation: "Đây là câu hỏi dẫn tới khái niệm FIRST.",
    ref: "Bài 7 tr.3"
  }, {
    id: "ch7-q49", type: "single", level: 1, tags: ["stack", "tien-dinh"],
    stem: "Stack của bộ phân tích LL(1) có nguyên mẫu là gì trong bộ phân tích trên xuống quay lui?",
    options: [
      { id: "a", text: "Stack D2", why: "Đúng như trang 5: cả hai chứa phần còn phải khớp với xâu vào." },
      { id: "b", text: "Stack D1", why: "D1 lưu lịch sử để quay lui, mà bộ phân tích tiền định không quay lui." },
      { id: "c", text: "Băng vào", why: "Băng vào có ở cả hai loại và không phải stack." },
      { id: "d", text: "Bảng phân tích M", why: "Bảng M là phần mới, bộ phân tích quay lui không có." }
    ],
    answer: ["a"],
    explanation: "Slide tr.5 nêu rõ. D1 lưu vết để quay lui, bộ phân tích tiền định không cần.",
    ref: "Bài 7 tr.5"
  }, {
    id: "ch7-q50", type: "single", level: 1, tags: ["bang-phan-tich", "tien-dinh"],
    stem: "Theo slide, thành phần **quan trọng nhất** của bộ phân tích cú pháp tiền định là gì?",
    options: [
      { id: "a", text: "Bảng phân tích cú pháp", why: "Đúng: câu được tô vàng ở trang 17." },
      { id: "b", text: "Stack", why: "Stack cần thiết nhưng không chứa thông tin chọn sản xuất." },
      { id: "c", text: "Băng vào", why: "Băng vào chỉ chứa xâu cần phân tích." },
      { id: "d", text: "Dòng ra (output)", why: "Dòng ra chỉ ghi kết quả." }
    ],
    answer: ["a"],
    explanation: "Câu được tô vàng ở tr.17.",
    ref: "Bài 7 tr.17"
  }, {
    id: "ch7-q51", type: "multi", level: 1, partial: true, tags: ["ll1"],
    stem: "Slide nêu những ngôn ngữ nào làm ví dụ cho loại văn phạm LL(1)?",
    options: [
      { id: "a", text: "KPL", why: "Có trên trang 17." },
      { id: "b", text: "PL/0", why: "Có trên trang 17." },
      { id: "c", text: "Pascal-S", why: "Có trên trang 17." },
      { id: "d", text: "C++", why: "Slide không nêu; cú pháp C++ phức tạp hơn nhiều so với nhóm \"đơn giản\" này." },
      { id: "e", text: "Java", why: "Slide không nêu ngôn ngữ này." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Slide gọi đây là \"một số ngôn ngữ lập trình đơn giản\".",
    ref: "Bài 7 tr.17"
  }, {
    id: "ch7-q52", type: "single", level: 1, tags: ["de-quy-trai"],
    stem: "Đệ quy trái **trực tiếp** và **gián tiếp** khác nhau ở điểm nào?",
    options: [
      { id: "a", text: "Số bước suy dẫn để `A` xuất hiện lại ở đầu: một bước hay nhiều bước", why: "Đúng: trực tiếp là một bước, gián tiếp là nhiều bước." },
      { id: "b", text: "Vị trí của `A` trong vế phải: ở đầu hay ở cuối", why: "`A` ở cuối vế phải là đệ quy **phải**." },
      { id: "c", text: "Văn phạm có hay không có sản xuất `ε`", why: "Có `ε` hay không không phải tiêu chí phân loại." },
      { id: "d", text: "Số sản xuất có cùng vế trái `A`", why: "Số sản xuất của `A` không liên quan." }
    ],
    answer: ["a"],
    explanation: "`A` ở cuối vế phải là đệ quy phải.",
    ref: "Bài 7 tr.6"
  }, {
    id: "ch7-q53", type: "single", level: 2, tags: ["khu-de-quy-trai", "epsilon"],
    stem: "Sau khi khử đệ quy trái `A → A α | β` ta có `A → β A'`, `A' → α A' | ε`. Sản xuất `A' → ε` có tác dụng gì?",
    options: [
      { id: "a", text: "Cho phép kết thúc việc lặp `α`", why: "Đúng: không có nó thì `A'` luôn sinh thêm `A'` và không bao giờ dừng." },
      { id: "b", text: "Cho phép `A` sinh ra xâu rỗng", why: "`A` luôn mở đầu bằng `β`, nên `A' → ε` không tự làm `A` rỗng." },
      { id: "c", text: "Loại bỏ tiền tố chung giữa `α` và `β`", why: "Đó là việc của nhân tử trái." },
      { id: "d", text: "Bảo đảm `α` xuất hiện ít nhất một lần", why: "Ngược lại: nhờ `ε`, `α` có thể không xuất hiện lần nào." }
    ],
    answer: ["a"],
    explanation: "`A` luôn bắt đầu bằng `β`; `A'` sinh 0 hay nhiều `α` rồi dừng nhờ `ε`.",
    ref: "Bài 7 tr.7"
  }, {
    id: "ch7-q54", type: "single", level: 1, tags: ["nhan-tu-trai"],
    stem: "Hai vế phải của cùng một ký hiệu có tiền tố chung. Kỹ thuật nào được dùng để phân tích tiền định được?",
    options: [
      { id: "a", text: "Nhân tử trái (left factoring)", why: "Đúng tên kỹ thuật ở trang 11." },
      { id: "b", text: "Khử đệ quy trái", why: "Kỹ thuật này xử lý luật dạng `A → A α`, không xử lý tiền tố chung." },
      { id: "c", text: "Quay lui", why: "Quay lui chính là điều phân tích tiền định muốn tránh." },
      { id: "d", text: "Khử sản xuất `ε`", why: "Không liên quan; nhân tử trái còn có thể thêm sản xuất `ε`." }
    ],
    answer: ["a"],
    explanation: "Khử đệ quy trái xử lý vấn đề khác: lặp vô hạn.",
    ref: "Bài 7 tr.11–13"
  }, {
    id: "ch7-q55", type: "single", level: 1, tags: ["nhan-tu-trai"],
    stem: "Trong dạng tổng quát `A → α β₁ | α β₂` của phép nhân tử trái, `α` phải thỏa điều kiện gì?",
    options: [
      { id: "a", text: "Không rỗng", why: "Đúng: nếu `α` rỗng thì không có tiền tố chung để tách." },
      { id: "b", text: "Là đúng một ký hiệu kết thúc", why: "`α` có thể gồm nhiều ký hiệu." },
      { id: "c", text: "Không chứa ký hiệu không kết thúc", why: "`α` có thể chứa ký hiệu không kết thúc, vd `if E then S`." },
      { id: "d", text: "Rỗng được", why: "Tiền tố chung rỗng thì không cần nhân tử trái." }
    ],
    answer: ["a"],
    explanation: "`α` có thể dài nhiều ký hiệu và chứa ký hiệu không kết thúc, vd `if E then S`.",
    ref: "Bài 7 tr.12"
  }, {
    id: "ch7-q56", type: "single", level: 2, tags: ["nhan-tu-trai"],
    stem: "Nhân tử trái cho `S → a B | a C` được kết quả nào?",
    options: [
      { id: "a", text: "`S → a S'`, `S' → B | C`", why: "Đúng: tách `a`, đưa hai phần còn lại vào `S'`." },
      { id: "b", text: "`S → a S'`, `S' → B | C | ε`", why: "Thừa `ε`: văn phạm sinh thêm xâu `a` mà văn phạm gốc không có." },
      { id: "c", text: "`S → S' B | S' C`, `S' → a`", why: "Hai vế phải của `S` vẫn cùng bắt đầu bằng `S'`, chưa giải quyết được gì." },
      { id: "d", text: "`S → a B C`", why: "Đổi ngôn ngữ: buộc có cả `B` lẫn `C`." }
    ],
    answer: ["a"],
    explanation: "Tiền tố chung là `a`; phần còn lại `B` và `C` trở thành hai vế phải của `S'`. Chỉ thêm `ε` khi có một vế phải đúng bằng tiền tố chung.",
    ref: "Bài 7 tr.14"
  }, {
    id: "ch7-q57", type: "multi", level: 2, partial: true, tags: ["nhan-tu-trai"],
    stem: "Chọn **tất cả** các tập sản xuất cần nhân tử trái (chữ in hoa là ký hiệu không kết thúc).",
    options: [
      { id: "a", text: "`A → x y | x z`", why: "Đúng: chung tiền tố `x`." },
      { id: "b", text: "`C → id | id ( L )`", why: "Đúng: chung tiền tố `id`; vế phải thứ nhất chính là tiền tố." },
      { id: "c", text: "`B → x y | z y`", why: "Chỉ chung phần cuối `y`; `x` và `z` ở đầu đã khác nhau." },
      { id: "d", text: "`D → + T | - T`", why: "Chỉ chung phần cuối `T`; `+` và `-` ở đầu đã khác nhau." }
    ],
    answer: ["a", "b"],
    explanation: "`B` và `D` chỉ có phần **cuối** giống nhau; phần đầu khác nhau nên chọn được ngay.",
    ref: "Bài 7 tr.12–14"
  }, {
    id: "ch7-q58", type: "single", level: 2, tags: ["if-else", "epsilon"],
    stem: "Văn phạm KPL có `ElseSt ::= KW_ELSE Statement | ε`. Phân tích lệnh `IF a = b THEN x := 1` nằm ngay trước `END`, bộ phân tích dùng sản xuất nào cho `ElseSt`?",
    options: [
      { id: "a", text: "`ElseSt ::= ε`", why: "Đúng: từ tố tiếp theo là `END`, không phải `ELSE`." },
      { id: "b", text: "`ElseSt ::= KW_ELSE Statement`", why: "Chỉ dùng khi từ tố tiếp theo là `ELSE`." },
      { id: "c", text: "Không dùng sản xuất nào vì `ElseSt` không có trong cây", why: "`IfSt` luôn có `ElseSt` ở cuối vế phải, nên vẫn phải chọn một sản xuất cho nó." },
      { id: "d", text: "Báo lỗi vì thiếu `ELSE`", why: "Phần `ELSE` không bắt buộc." }
    ],
    answer: ["a"],
    explanation: "`ElseSt` luôn có trong vế phải của `IfSt`, chỉ là sinh ra rỗng.",
    ref: "Bài 7 tr.15"
  }, {
    id: "ch7-q59", type: "single", level: 1, tags: ["bang-phan-tich", "first"],
    stem: "Bước 2 của giải thuật dựng bảng: với sản xuất `A → α` và mỗi ký hiệu kết thúc `a ∈ FIRST(α)`, thêm `A → α` vào ô nào?",
    options: [
      { id: "a", text: "`M[A, a]`", why: "Đúng: hàng là vế trái, cột là ký hiệu xem trước." },
      { id: "b", text: "`M[a, A]`", why: "Đảo hàng và cột." },
      { id: "c", text: "`M[α, a]`", why: "Hàng là một ký hiệu ở đỉnh stack, không phải cả vế phải." },
      { id: "d", text: "`M[A, b]` với mọi `b ∈ FOLLOW(A)`", why: "Đó là bước 3, chỉ dùng khi `ε ∈ FIRST(α)`." }
    ],
    answer: ["a"],
    explanation: "Ô theo FOLLOW là bước 3, chỉ dùng khi `ε ∈ FIRST(α)`.",
    ref: "Bài 7 tr.22"
  }, {
    id: "ch7-q60", type: "single", level: 2, tags: ["bang-phan-tich", "bao-loi"],
    stem: "Bảng phân tích của `S → aSb | c` có 5 hàng (`S, a, b, c, #`) và 4 cột (`a, b, c, $`). Có bao nhiêu ô **Error**?",
    answerImages: ["ch07-bang-asb"],
    options: [
      { id: "a", text: "14", why: "Đúng: 20 − 2 − 3 − 1 = 14." },
      { id: "b", text: "15", why: "Quên trừ ô Accept `M[#, $]`." },
      { id: "c", text: "12", why: "Trừ quá tay: chỉ có 6 ô không phải lỗi." },
      { id: "d", text: "6", why: "Đó là số ô **không** phải lỗi." }
    ],
    answer: ["a"],
    explanation: "20 ô, trừ 2 ô sản xuất, 3 ô Push và 1 ô Accept.",
    ref: "Bài 7 tr.20"
  }, {
    id: "ch7-q61", type: "single", level: 2, tags: ["vet-phan-tich", "bang-phan-tich"],
    stem: "Phân tích `aacbb` bằng văn phạm `S → aSb | c`. Khi stack là `Sb#` và phần xâu vào còn lại là `acbb$`, hành động là gì?",
    options: [
      { id: "a", text: "Thay `S` bằng `aSb`", why: "Đúng: `M[S, a] = S → aSb`." },
      { id: "b", text: "Thay `S` bằng `c`", why: "`S → c` nằm ở ô `M[S, c]`, mà đang xét `a`." },
      { id: "c", text: "Push ký hiệu `a`", why: "`a` chưa ở đỉnh stack; phải thay `S` trước rồi mới push." },
      { id: "d", text: "Báo lỗi", why: "Ô `M[S, a]` có sản xuất, không phải lỗi." }
    ],
    answer: ["a"],
    explanation: "Đỉnh là `S`, đang xét `a`: tra `M[S, a]`. Push chỉ xảy ra khi `a` đã ở đỉnh stack.",
    ref: "Bài 7 tr.23"
  }, {
    id: "ch7-q62", type: "single", level: 2, tags: ["vet-phan-tich"],
    stem: "Khi phân tích thành công xâu `aacbb` bằng văn phạm `S → aSb | c`, hành động **Push** được thực hiện bao nhiêu lần?",
    options: [
      { id: "a", text: "5", why: "Đúng: xâu có 5 ký hiệu, mỗi ký hiệu khớp một lần." },
      { id: "b", text: "3", why: "Đó là số lần thay `S`: hai lần `aSb` và một lần `c`." },
      { id: "c", text: "8", why: "Đó là tổng số lần thay và số lần push." },
      { id: "d", text: "9", why: "Đó là tổng số dòng vết, kể cả dòng ACCEPT." }
    ],
    answer: ["a"],
    explanation: "Mỗi ký hiệu của xâu vào được khớp đúng một lần. 3 là số lần thay `S`; 8 là cả thay lẫn push; 9 là thêm Accept.",
    ref: "Bài 7 tr.23"
  }, {
    id: "ch7-q63", type: "single", level: 1, tags: ["first"],
    stem: "Với ký hiệu **kết thúc** `+`, `FIRST(+)` bằng gì?",
    options: [
      { id: "a", text: "`{+}`", why: "Đúng: FIRST của ký hiệu kết thúc là chính nó." },
      { id: "b", text: "`{+, ε}`", why: "Ký hiệu kết thúc không sinh ra xâu rỗng." },
      { id: "c", text: "`∅`", why: "FIRST được định nghĩa cho cả ký hiệu kết thúc." },
      { id: "d", text: "`{ε}`", why: "`+` không sinh ra `ε`." }
    ],
    answer: ["a"],
    explanation: "Quy tắc thứ nhất của tr.24.",
    ref: "Bài 7 tr.24"
  }, {
    id: "ch7-q64", type: "single", level: 2, tags: ["first", "epsilon"],
    stem: "Cho `A → x B | ε`. `FIRST(A)` bằng gì?",
    options: [
      { id: "a", text: "`{x, ε}`", why: "Đúng: `x` từ vế phải thứ nhất, `ε` từ vế phải thứ hai." },
      { id: "b", text: "`{x}`", why: "Thiếu `ε` do sản xuất `A → ε`." },
      { id: "c", text: "`{ε}`", why: "Thiếu `x` do sản xuất `A → x B`." },
      { id: "d", text: "`{x, ε}` cùng mọi ký hiệu trong `FIRST(B)`", why: "`x` không rỗng được, nên không bao giờ xét tới `B`." }
    ],
    answer: ["a"],
    explanation: "`x` là ký hiệu kết thúc nên dừng ở `x`, không xét `B`.",
    ref: "Bài 7 tr.24"
  }, {
    id: "ch7-q65", type: "single", level: 2, tags: ["first", "epsilon"],
    stem: "Cho `S → A y`, `A → x | ε`. `FIRST(S)` bằng gì?",
    options: [
      { id: "a", text: "`{x, y}`", why: "Đúng: `x` từ `A`; khi `A` rỗng thì `y` đứng đầu." },
      { id: "b", text: "`{x, y, ε}`", why: "`S` luôn có `y` ở cuối nên không rỗng được." },
      { id: "c", text: "`{x, ε}`", why: "Khi `A` rỗng, ký hiệu đứng đầu là `y`, không phải `ε`." },
      { id: "d", text: "`{x}`", why: "Quên trường hợp `A` rỗng." }
    ],
    answer: ["a"],
    explanation: "`A` rỗng được nên xét tiếp `y`; `S` luôn chứa `y` nên không có `ε`.",
    ref: "Bài 7 tr.24"
  }, {
    id: "ch7-q66", type: "single", level: 2, tags: ["follow"],
    stem: "Cho văn phạm `S → ( S ) | x` với `S` là ký hiệu đầu. `FOLLOW(S)` bằng gì?",
    options: [
      { id: "a", text: "`{$, )}`", why: "Đúng: `$` do là ký hiệu đầu, `)` do sản xuất `S → ( S )`." },
      { id: "b", text: "`{$}`", why: "Quên `)` đứng ngay sau `S` trong vế phải." },
      { id: "c", text: "`{)}`", why: "Quên `$` của ký hiệu đầu." },
      { id: "d", text: "`{$, ), ε}`", why: "FOLLOW không bao giờ chứa `ε`." }
    ],
    answer: ["a"],
    explanation: "`$` vì `S` là ký hiệu đầu, `)` vì `)` đứng ngay sau `S`.",
    ref: "Bài 7 tr.25"
  }, {
    id: "ch7-q67", type: "single", level: 1, tags: ["follow"],
    stem: "Văn phạm có sản xuất `A → α B` (`B` đứng cuối). Quy tắc tính FOLLOW cho kết luận nào?",
    options: [
      { id: "a", text: "Mọi ký hiệu của `FOLLOW(A)` thuộc `FOLLOW(B)`", why: "Đúng quy tắc 3 ở trang 25." },
      { id: "b", text: "Mọi ký hiệu của `FOLLOW(B)` thuộc `FOLLOW(A)`", why: "Ngược chiều truyền." },
      { id: "c", text: "Mọi ký hiệu của `FIRST(A)` thuộc `FOLLOW(B)`", why: "FIRST của `A` nói về phần **đầu** của `A`, không nói về phần theo sau `B`." },
      { id: "d", text: "Mọi ký hiệu của `FIRST(B)` thuộc `FOLLOW(A)`", why: "Hai tập này không có quan hệ như vậy." }
    ],
    answer: ["a"],
    explanation: "Cái gì theo sau `A` thì cũng theo sau `B`, vì `B` ở cuối `A`.",
    ref: "Bài 7 tr.25"
  }, {
    id: "ch7-q68", type: "single", level: 1, tags: ["follow"],
    stem: "Theo quy tắc khởi tạo, `$` được đưa ngay vào FOLLOW của ký hiệu nào?",
    options: [
      { id: "a", text: "Ký hiệu đầu của văn phạm", why: "Đúng quy tắc 1: sau cả xâu là hết đầu vào." },
      { id: "b", text: "Mọi ký hiệu không kết thúc", why: "`$` chỉ tới ký hiệu khác qua quy tắc 3, không tự động." },
      { id: "c", text: "Mọi ký hiệu rỗng được", why: "Rỗng được không phải lý do có `$` trong FOLLOW." },
      { id: "d", text: "Ký hiệu đứng cuối mỗi vế phải", why: "Ký hiệu cuối vế phải nhận FOLLOW của vế trái, có `$` hay không tùy vế trái." }
    ],
    answer: ["a"],
    explanation: "Các ký hiệu khác chỉ có `$` khi được truyền từ quy tắc 3. Slide tr.25 ghi `ε (EOF)`, đúng phải là `$`.",
    ref: "Bài 7 tr.25"
  }, {
    id: "ch7-q69", type: "single", level: 2, tags: ["bang-phan-tich", "first"],
    stem: "Cho `A → x | B`, biết `FIRST(B) = {y, z}`. Trên hàng `A`, sản xuất `A → B` được điền vào những cột nào?",
    options: [
      { id: "a", text: "`y` và `z`", why: "Đúng: hai cột trong `FIRST(B)`." },
      { id: "b", text: "`x`, `y` và `z`", why: "Cột `x` dành cho `A → x`." },
      { id: "c", text: "Chỉ cột `y`", why: "Phải điền vào **mọi** ký hiệu của `FIRST(B)`." },
      { id: "d", text: "Các cột thuộc `FOLLOW(A)`", why: "Chỉ dùng FOLLOW khi vế phải sinh được `ε`." }
    ],
    answer: ["a"],
    explanation: "Điền theo FIRST của vế phải `B`; `B` không rỗng được nên không dùng FOLLOW.",
    ref: "Bài 7 tr.22"
  }, {
    id: "ch7-q70", type: "single", level: 2, tags: ["bang-phan-tich", "bieu-thuc"],
    stem: "Văn phạm biểu thức `E → T E'`, `E' → + T E' | ε`, `T → F T'`, `T' → * F T' | ε`, `F → ( E ) | id`. Sản xuất `T → F T'` nằm ở những ô nào của bảng?",
    options: [
      { id: "a", text: "`M[T, (]` và `M[T, id]`", why: "Đúng: hàng `T`, các cột của `FIRST(F T')`." },
      { id: "b", text: "`M[T, *]` và `M[T, id]`", why: "`*` thuộc `FIRST(T')`, nhưng `F` không rỗng nên không xét tới `T'`." },
      { id: "c", text: "`M[T, +]`, `M[T, )]` và `M[T, $]`", why: "Đó là các cột của `T' → ε`, và thuộc hàng `T'`." },
      { id: "d", text: "`M[F, (]` và `M[F, id]`", why: "Hàng phải là vế trái `T`, không phải `F`." }
    ],
    answer: ["a"],
    explanation: "`FIRST(F T') = FIRST(F) = {(, id}`.",
    ref: "Bài 7 tr.28–29"
  }, {
    id: "ch7-q71", type: "single", level: 2, tags: ["bang-phan-tich", "follow", "bieu-thuc"],
    stem: "Văn phạm biểu thức `E → T E'`, `E' → + T E' | ε`, `T → F T'`, `T' → * F T' | ε`, `F → ( E ) | id`. Khi đỉnh stack là `T'` và đang xét `+`, bảng cho hành động nào?",
    options: [
      { id: "a", text: "`T' → ε`, vì `+ ∈ FOLLOW(T')`", why: "Đúng: `+` theo sau một số hạng." },
      { id: "b", text: "Báo lỗi, vì `+ ∉ FIRST(T')`", why: "Không thuộc FIRST nhưng `T'` có vế phải `ε`, nên phải xét cả FOLLOW." },
      { id: "c", text: "`T' → * F T'`", why: "Sản xuất này nằm ở cột `*`." },
      { id: "d", text: "`E' → + T E'`", why: "Sản xuất này thuộc hàng `E'`; đỉnh stack đang là `T'`." }
    ],
    answer: ["a"],
    explanation: "Số hạng đã hết; bỏ `T'` để `E'` xử lý dấu `+`.",
    ref: "Bài 7 tr.29"
  }, {
    id: "ch7-q72", type: "single", level: 2, tags: ["vet-phan-tich", "epsilon"],
    stem: "Stack là `T' E' #`, xâu vào còn `$`. Sau khi áp dụng `T' → ε`, cấu hình mới là gì?",
    options: [
      { id: "a", text: "Stack `E' #`, xâu vào `$`", why: "Đúng: chỉ bỏ `T'`." },
      { id: "b", text: "Stack `ε E' #`, xâu vào `$`", why: "`ε` không phải ký hiệu nên không được ghi vào stack." },
      { id: "c", text: "Stack `#`, xâu vào `$`", why: "Chỉ bỏ `T'`; `E'` cần thêm một bước nữa." },
      { id: "d", text: "Stack `T' E' #`, xâu vào rỗng", why: "Stack phải thay đổi, còn đầu đọc giữ nguyên." }
    ],
    answer: ["a"],
    explanation: "Thay bằng `ε` là chỉ bỏ `T'`; đầu đọc không dịch.",
    ref: "Bài 7 tr.30"
  }, {
    id: "ch7-q73", type: "single", level: 2, tags: ["vet-phan-tich", "epsilon", "bieu-thuc"],
    stem: "Văn phạm biểu thức `E → T E'`, `E' → + T E' | ε`, `T → F T'`, `T' → * F T' | ε`, `F → ( E ) | id`. Đã đọc hết xâu (đang xét `$`) nhưng stack còn `E' #`. Kết luận nào đúng?",
    options: [
      { id: "a", text: "Chưa chấp nhận; phải áp dụng `E' → ε` rồi mới chấp nhận", why: "Đúng: `$ ∈ FOLLOW(E')` nên `M[E', $] = E' → ε`." },
      { id: "b", text: "Chấp nhận ngay vì đã đọc hết xâu", why: "Đọc hết xâu chưa đủ; stack phải chỉ còn `#`." },
      { id: "c", text: "Báo lỗi vì stack chưa rỗng", why: "`E'` rỗng được nên chưa phải lỗi." },
      { id: "d", text: "Quay lui để chọn sản xuất khác cho `E`", why: "Bộ phân tích tiền định không quay lui." }
    ],
    answer: ["a"],
    explanation: "Chỉ chấp nhận khi đỉnh stack là `#` và đang xét `$`.",
    ref: "Bài 7 tr.27, 30"
  }, {
    id: "ch7-q74", type: "single", level: 1, tags: ["vet-phan-tich", "stack"],
    stem: "Khi bắt đầu phân tích xâu `w` với ký hiệu đầu `S`, stack và xâu vào là gì (đỉnh stack viết bên trái)?",
    options: [
      { id: "a", text: "Stack `S #`, xâu vào `w $`", why: "Đúng: đỉnh là `S`, đáy là `#`." },
      { id: "b", text: "Stack `#`, xâu vào `w $`", why: "Thiếu ký hiệu đầu: không có gì để suy dẫn." },
      { id: "c", text: "Stack `w #`, xâu vào `S $`", why: "Đảo vai trò của stack và xâu vào." },
      { id: "d", text: "Stack `S $`, xâu vào `w #`", why: "Đảo chỗ `#` và `$`." }
    ],
    answer: ["a"],
    explanation: "`#` là đáy stack, `$` là cuối xâu vào.",
    ref: "Bài 7 tr.19, 23"
  }]
});
