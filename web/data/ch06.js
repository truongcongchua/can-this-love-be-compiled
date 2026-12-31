/* Bài 6 – Phân tích cú pháp trên xuống có quay lui (Slides/unit6.pdf, 29 trang).
   Thiết kế: design/ch06.md (đã duyệt 16/12/2026), độ phủ: design/ch06-coverage.md.
   Kiểm chứng tính toán: web/tools/check-ch06.js.
   Quy ước: hình trạng (s, i, α, β) với D1 đỉnh bên phải, D2 đỉnh bên trái, "#" đáy D2, "$" cuối xâu vào;
   "→" luật sinh, "⇒" suy dẫn một bước, "⇒*" nhiều bước, "⇒⁺" nhiều bước (≥ 1), "ε" xâu rỗng.
   Câu essay: true là bài tự luận từng bước (lời giải đầy đủ ở explanation).
   Câu cơ bản bổ sung từ q35: design/ch06-co-ban.md (đã duyệt 30/12/2026), kiểm: web/tools/check-co-ban.js.
   adv: true là câu thuộc phần nâng cao, không nằm trong phần luyện mặc định. */

DATA.add({
  id: 6,
  title: "Phân tích cú pháp trên xuống có quay lui",
  summary: "Bài toán phân tích cú pháp, phân tích trái/phải, giải thuật trên xuống quay lui (dựng cây, hình trạng hai stack D1/D2, hàm h), điều kiện không đệ quy trái, mã hóa văn phạm KPL và đánh giá độ phức tạp.",
  notes: [{
    title: "K1. Bài toán phân tích cú pháp, phân tích trên xuống và cây cú pháp",
    body: "**Định nghĩa.** Cho văn phạm phi ngữ cảnh `G` và xâu vào `w`. **Bài toán phân tích cú pháp** đặt ra câu hỏi: `w ∈ L(G)` đúng hay sai? Nếu đúng, bộ phân tích dựng ra **cây phân tích cú pháp** (cây suy dẫn) tương ứng với `w`.\n\n**Phân tích trên xuống (top-down):** xuất phát từ ký hiệu đầu `S`, tìm dãy các bước suy dẫn sao cho `S ⇒* w` — tương đương dựng cây phân tích từ **gốc `S` đi xuống các lá** khớp với `w`.\n\n**Ví dụ (tr.3).** Văn phạm biểu thức `E → E + T | T`, `T → T * F | F`, `F → ( E ) | id` sinh xâu `id + id * id` với cây cú pháp gốc `E`, rẽ nhánh `E`, `+`, `T`, trong đó `T` tiếp tục mở rộng thành `T`, `*`, `F`.\n\n**Câu hỏi trung tâm (tr.3):** \"Biểu diễn cây phân tích cú pháp bằng cách nào\" để bộ phân tích trả ra gọn gàng? Câu trả lời nằm ở **phân tích trái / phân tích phải** (thẻ K2).\n\n**Tóm tắt.** Phân tích cú pháp kiểm tra `w ∈ L(G)` và biểu diễn cây cú pháp; hướng trên xuống tìm `S ⇒* w` bằng cách mở rộng từ gốc `S` xuống lá.\n\n**Tự kiểm tra:** `ch6-q01`, `ch6-q09`.",
    pitfalls: [
      "Đừng nhầm hướng phân tích: **trên xuống** đi từ gốc `S` xuống xâu lá `w`; đi từ lá `w` rút gọn lên `S` là phân tích **dưới lên** (bottom-up).",
      "**Slide tr.3** dùng văn phạm đệ quy trái (`E → E + T`, `T → T * F`) để minh hoạ cây cú pháp, ngay trước khi trình bày giải thuật quay lui vốn **không chạy được** với văn phạm đệ quy trái (tr.5 tự đổi sang `E → T + E`, `T → F * T` mà không giải thích)."
    ],
    ref: "Bài 6 tr.2–3"
  }, {
    title: "K2. Phân tích trái và phân tích phải",
    body: "**Định nghĩa (tr.4).** Đánh số toàn bộ các sản xuất của văn phạm từ `1` đến `p`.\n- **Phân tích trái** của `α` là dãy số hiệu các sản xuất được sử dụng theo đúng thứ tự trong **suy dẫn trái** ra `α` từ `S`.\n- **Phân tích phải** của `α` là **nghịch đảo** của dãy số hiệu các sản xuất được sử dụng trong **suy dẫn phải** ra `α` từ `S`.\n\n**Ví dụ (tr.5).** Văn phạm `G5`:\n```\n1. E → T + E     3. T → F * T     5. F → ( E )\n2. E → T         4. T → F         6. F → a\n```\nXét xâu `a*(a+a)`:\n- **Suy dẫn trái:** `E ⇒ T ⇒ F*T ⇒ a*T ⇒ a*F ⇒ a*(E) ⇒ a*(T+E) ⇒ a*(F+E) ⇒ a*(a+E) ⇒ a*(a+T) ⇒ a*(a+F) ⇒ a*(a+a)`.\n  → **Phân tích trái:** `23645146246` (11 bước).\n- **Suy dẫn phải:** `E ⇒ T ⇒ F*T ⇒ F*F ⇒ F*(E) ⇒ F*(T+E) ⇒ F*(T+T) ⇒ F*(T+F) ⇒ F*(T+a) ⇒ F*(F+a) ⇒ F*(a+a) ⇒ a*(a+a)` (dãy sản xuất `2 3 4 5 1 2 4 6 4 6 6`).\n  Đảo ngược dãy đó → **Phân tích phải:** `66464215432` (11 bước).\n\n**Liên hệ với cây cú pháp:** phân tích trái duyệt các nút trong theo thứ tự tiền tố trái→phải; phân tích phải (nghịch đảo suy dẫn phải) chính là thứ tự rút gọn trong phân tích dưới lên. Cả hai có cùng độ dài bằng số nút trong của cây.\n\n**Tóm tắt.** Phân tích trái = dãy số hiệu của suy dẫn trái; phân tích phải = nghịch đảo dãy số hiệu của suy dẫn phải. Với cùng một cây, hai dãy dài bằng nhau nhưng **không** phải đảo ngược của nhau.\n\n**Tự kiểm tra:** `ch6-q02`, `ch6-q08`.",
    pitfalls: [
      "Lỗi rất hay gặp: tưởng **phân tích phải là phân tích trái viết ngược**. Thực tế với `a*(a+a)` ở tr.5: đảo ngược phân tích trái `23645146246` là `64264154632`, khác hoàn toàn phân tích phải `66464215432`!",
      "Quên bước **đảo ngược** khi tính phân tích phải: nếu lấy nguyên dãy suy dẫn phải thì chưa phải phân tích phải (phân tích phải luôn **kết thúc** bằng sản xuất ở nút gốc `S`)."
    ],
    ref: "Bài 6 tr.4–5"
  }, {
    title: "K3. Tư tưởng giải thuật quay lui trên cây",
    body: "**Tư tưởng (tr.6–7).** Xếp thứ tự các sản xuất có cùng vế trái: `A → α₁ | α₂ | … | αₙ`. Giải thuật xây dựng cây cú pháp từ nút gốc `S` (ban đầu `S` là **nút hoạt động**) và tạo các nút con một cách đệ quy.\n\n**Hai trường hợp của nút hoạt động:**\n1. **Nút hoạt động là ký hiệu không kết thúc `A` (tr.8):**\n   - Chọn vế phải **đầu tiên** của `A`: `X₁X₂…Xₖ`.\n   - Tạo `k` nút con trực tiếp của `A` với nhãn `X₁, …, Xₖ`; chuyển nút hoạt động sang `X₁`.\n   - Nếu `k = 0` (sản xuất `A → ε`): nút hoạt động mới là **nút ngay sau `A`** khi duyệt cây theo thứ tự trái.\n2. **Nút hoạt động là ký hiệu kết thúc `a` (tr.9):**\n   - So sánh `a` với ký hiệu đang xét trên xâu vào.\n   - Nếu **trùng**: dịch đầu đọc sang phải 1 ô, chuyển nút hoạt động sang nút tiếp theo.\n   - Nếu **không trùng**: **quay lui** tới nút không kết thúc gần nhất đã mở rộng trước đó (chẳng hạn `A`), chuyển đầu đọc sang trái (nếu đã tiêu thụ ký hiệu kết thúc sau nút đó) và thử lựa chọn tiếp theo của `A`. Nếu `A` không còn lựa chọn nào khác thì tiếp tục quay lui về bước mở rộng trước nữa.\n   - Nếu đã quay lui về tới nút gốc `S` mà không còn lựa chọn nào khác → kết luận **câu sai cú pháp**.\n\n**Ví dụ `aacbb` với `1. S → aSb`, `2. S → c` (tr.11–13):**\n- Mở rộng `S → aSb`, khớp `a` thứ nhất; mở rộng `S` giữa bằng `aSb`, khớp `a` thứ hai; mở rộng `S` trong cùng bằng `aSb` → gặp `a` ở nút hoạt động nhưng đầu đọc đang chỉ `c` (không khớp).\n- Quay lui về `S` trong cùng, bỏ `aSb`, thử lựa chọn thứ hai `S → c` → khớp `c`, rồi khớp hai dấu `b` của hai tầng ngoài → gặp `EOF` và hoàn tất cây.\n\n**Tóm tắt.** Mở rộng trái nhất bằng vế đầu tiên; khớp thì tiến đầu đọc; lệch thì quay lui về quyết định gần nhất còn nhánh chưa thử và lùi đầu đọc nếu cần.\n\n**Tự kiểm tra:** `ch6-q06`, `ch6-q10`.",
    pitfalls: [
      "**Slide tr.9** diễn đạt hơi lỏng: \"quay lui tới nút mà tại đó đã sử dụng sản xuất trước\" — chính xác là nút mở rộng **gần nhất** còn lựa chọn chưa thử; nếu nút đó đã hết lựa chọn thì phải lùi lên tiếp (tr.9 có bổ sung câu sau, nhưng dễ đọc sót).",
      "Khi gặp sản xuất `A → ε` (`k = 0`), **không** quay lui và cũng không có con nào: nút hoạt động nhảy ngay sang nút tiếp theo bên phải khi duyệt thứ tự trái."
    ],
    ref: "Bài 6 tr.6–9, 11–13"
  }, {
    title: "K4. Điều kiện không đệ quy trái",
    body: "**Điều kiện bắt buộc (tr.10, 14).** Văn phạm phi ngữ cảnh `G` phải thỏa mãn điều kiện **không đệ quy trái** để giải thuật quay lui không rơi vào chu trình vô hạn.\n\n**Vì sao đệ quy trái gây lặp vô hạn?** Giải thuật luôn chọn vế phải đầu tiên và mở rộng nút không kết thúc trái nhất trước khi kiểm tra bất kỳ ký hiệu kết thúc nào. Nếu tồn tại `A ⇒⁺ Aα`, cây cứ sinh thêm nút `A` ở rìa trái mãi mà đầu đọc không hề dịch chuyển (`i` đứng yên ở `1`).\n\n**Ví dụ (tr.3 vs tr.5).** Nếu đưa văn phạm tr.3 (`E → E + T | T`) vào giải thuật với bất kỳ xâu vào nào:\n```\n(q, 1, ε, E#) ⊢ (q, 1, E₁, E+T#) ⊢ (q, 1, E₁E₁, E+T+T#) ⊢ …\n```\nGiải thuật mở rộng `E` vô hạn lần mà không bao giờ thử tới `E → T`.\n\n**Các dạng đệ quy trái cần nhận biết:**\n- **Trực tiếp:** có luật `A → Aα` (vd `E → E + T`).\n- **Gián tiếp:** qua nhiều bước `A ⇒⁺ Aα` (vd `S → Aa | b`, `A → Sc | d` vì `S ⇒ Aa ⇒ Sca`).\n- **Ẩn qua `ε`:** vd `S → ASb | c`, `A → ε | a` (vì `S ⇒ ASb ⇒ Sb`). Kể cả đổi thứ tự thành `A → a | ε`, với xâu `cb`, sau khi thử `a` thất bại giải thuật vẫn quay sang `A → ε` rồi mở rộng `S` vô hạn lần!\n\n**Điều kiện đủ:** với văn phạm **không đệ quy trái**, giải thuật quay lui **luôn dừng** (dù `w ∈ L(G)` hay `w ∉ L(G)`). Lưu ý giải thuật vẫn xử lý được sản xuất `ε` và văn phạm nhập nhằng (không đòi hỏi LL(1)).\n\n**Tóm tắt.** Chỉ cần loại bỏ đệ quy trái (cả trực tiếp, gián tiếp và ẩn qua `ε`) là bảo đảm giải thuật dừng; muốn khắc phục phải khử đệ quy trái như Bài 3 và Bài 7.\n\n**Tự kiểm tra:** `ch6-q05`, `ch6-q09`.",
    pitfalls: [
      "**Slide tr.10 và tr.14** chỉ nêu ngắn gọn \"không đệ quy trái\", không cảnh báo dạng **gián tiếp** và **ẩn qua `ε`** cũng làm giải thuật lặp vô hạn.",
      "Nhầm sang điều kiện của Bài 7–8: quay lui **không** cấm sản xuất `ε`, **không** cấm tiền tố chung và **không** đòi văn phạm là LL(1).",
      "Tưởng chỉ cần đổi thứ tự vế phải (đặt vế không đệ quy lên trước) là tránh được lặp: nếu xâu vào buộc phải quay lui sang nhánh đệ quy trái (hoặc nhánh `ε` làm lộ đệ quy trái), giải thuật **vẫn** lặp vô hạn."
    ],
    ref: "Bài 6 tr.3, 10, 14"
  }, {
    title: "K5. Hình trạng, hai stack D1/D2, hàm h và quy tắc chuyển",
    body: "**Vào / Ra (tr.14):** Vào là văn phạm `G` không đệ quy trái (các sản xuất đánh số `1..q`) và xâu `w = a₁…aₙ` (`n ≥ 0`, kết thúc bằng `$`). Ra là một **phân tích trái** cho `w`, hoặc thông báo lỗi.\n\n**Hai stack và đánh số cục bộ (tr.15–16):**\n- Đánh số các lựa chọn của cùng vế trái `A`: `A₁ → α₁, …, Aₙ → αₙ`.\n- **Stack `D₁`** (ghi lịch sử, viết **đỉnh bên phải**): lưu các lựa chọn `Aⱼ` đã dùng và các ký hiệu kết thúc đã khớp.\n- **Stack `D₂`** (dạng câu trái chưa khớp, viết **đỉnh bên trái**, đáy `#`): biểu diễn phần còn phải sinh và khớp.\n\n**Hình trạng bộ bốn `(s, i, α, β)` (tr.17–18):**\n- `s ∈ {q, b, t}`: `q` bình thường, `b` quay lui, `t` kết thúc thành công.\n- `i`: vị trí đầu đọc hiện tại trên băng vào (`1..n+1`, tại `n+1` đầu đọc chỉ `$`).\n- `α`: nội dung `D₁`; `β`: nội dung `D₂`.\n- Bắt đầu từ `(q, 1, ε, S#)`. Nếu dừng ở **`(t, n+1, γ, ε)`** thì đưa ra **`h(γ)`**; ngược lại báo sai.\n\n**Hàm `h` (tr.22):** `h(a) = ε` với mọi ký hiệu kết thúc `a`; `h(Aᵢ) = p` với `p` là **số hiệu toàn cục** (`1..q`) của lựa chọn thứ `i` của `A`.\n\n**Bảng 8 quy tắc chuyển hình trạng** (bổ sung ngoài slide, theo Aho–Ullman 1972, Algorithm 4.1):\n```\nMã   | Quy tắc chuyển                              | Điều kiện\nMR   | (q, i, α, Aβ)     ⊢ (q, i, αA₁, γ₁β)        | A₁ → γ₁ (lựa chọn đầu của A)\nKHOP | (q, i, α, aβ)     ⊢ (q, i+1, αa, β)         | a = aᵢ (i ≤ n)\nNHAN | (q, n+1, α, #)    ⊢ (t, n+1, α, ε)          | đã đọc hết xâu và D2 chỉ còn #\nSAI  | (q, i, α, Xβ)     ⊢ (b, i, α, Xβ)           | X kết thúc ≠ aᵢ, hoặc X=# mà i≤n\nLUI  | (b, i, αa, β)     ⊢ (b, i−1, α, aβ)         | đỉnh D1 là kết thúc a (lùi đầu đọc)\nTHU  | (b, i, αAⱼ, γⱼβ)  ⊢ (q, i, αAⱼ₊₁, γⱼ₊₁β)    | A còn lựa chọn kế j+1\nLEN  | (b, i, αAⱼ, γⱼβ)  ⊢ (b, i, α, Aβ)           | Aⱼ là lựa chọn cuối (chưa tới S ở i=1)\nLOI  | (b, 1, Sₘ, γₘ#)   → báo sai                 | S hết lựa chọn ở vị trí đầu\n```\n\n**Ví dụ vết `aacbb` (tr.20–22, `1. S₁ → aSb`, `2. S₂ → c`):**\n```\n(q,1,ε,S#) ⊢ (q,1,S₁,aSb#) ⊢ (q,2,S₁a,Sb#) ⊢ (q,2,S₁aS₁,aSbb#)\n⊢ (q,3,S₁aS₁a,Sbb#) ⊢ (q,3,S₁aS₁aS₁,aSbbb#) ⊢ (b,3,S₁aS₁aS₁,aSbbb#)\n⊢ (q,3,S₁aS₁aS₂,cbb#) ⊢ (q,4,S₁aS₁aS₂c,bb#) ⊢ (q,5,S₁aS₁aS₂cb,b#)\n⊢ (q,6,S₁aS₁aS₂cbb,#) ⊢ (t,6,S₁aS₁aS₂cbb,ε)\n```\nTính `h(S₁aS₁aS₂cbb) = 112`.\n\n**Tóm tắt.** `D₁` lưu lịch sử để quay lui và trích `h(γ)`, `D₂` lưu phần còn lại cần khớp; thành công khi `(t, n+1, γ, ε)`; gặp `b` phải lùi đầu đọc qua mọi ký hiệu kết thúc trên đỉnh `D₁` trước khi thử nhánh kế.\n\n**Tự kiểm tra:** `ch6-q03`, `ch6-q07`, `ch6-q11`.",
    pitfalls: [
      "**Slide tr.15–21 thiếu bảng quy tắc chuyển hình trạng:** vết mẫu tr.21 chỉ quay lui tại chỗ (`SAI` → `THU`), không có ví dụ **lùi đầu đọc (`LUI`)**, **lùi lên cha (`LEN`)** hay **hết `D₂` mà chưa hết xâu**. Cần thuộc bảng 8 quy tắc bổ sung ở trên để xử lý đủ trường hợp.",
      "**Hai cách đánh số dễ nhầm (tr.14, 16, 22):** `Aᵢ` có chỉ số **cục bộ** `i` trong nhóm `A`-sản xuất, còn `h(Aᵢ) = p` trả về **số hiệu toàn cục** `p ∈ {1..q}`. Ví dụ tr.22 chỉ có một vế trái `S` nên `S₁ → 1, S₂ → 2` tình cờ trùng nhau — đừng nhầm `h(Aᵢ) = i`!",
      "Chỉ được `NHAN` khi **vừa** `D₂ = #` **vừa** `i = n + 1` (đã đọc hết xâu). Nếu `D₂ = #` mà `i ≤ n`, vẫn còn ký hiệu chưa đọc → chuyển sang `b` (`SAI`) để quay lui."
    ],
    ref: "Bài 6 tr.14–22"
  }, {
    title: "K6. Mã hóa văn phạm KPL cho cài đặt quay lui",
    body: "**Ý tưởng (tr.23–28).** Để chương trình máy tính chạy giải thuật quay lui trên văn phạm KPL, cần:\n1. Chuyển sơ đồ cú pháp thành tập luật sản xuất.\n2. **Mã hóa mọi ký hiệu** thành số nguyên dương: ký hiệu không kết thúc (`1..24`, vd `<program>` = `1`, `<block>` = `2`, `<statement-list>` = `16`, `<statement>` = `17`, `<expression>` = `20`, `<term>` = `22`, `<factor>` = `24`), định danh/hằng/toán tử/dấu câu (`25..44`, vd `ident` = `25`, `lparen` = `35`, `rparen` = `36`, `comma` = `37`, `semicolon` = `38`, `period` = `39`), từ khóa (`45..`) và phép toán quan hệ (`61..66`).\n3. **Mã hóa sản xuất bằng mảng `setlaw[i, j]`:** chỉ số thứ nhất `i` là **mã ký hiệu không kết thúc ở vế trái**, chỉ số thứ hai `j` là **số thứ tự lựa chọn** (`1, 2, …`) của vế trái đó; giá trị là chuỗi các mã ký hiệu của vế phải cách nhau bằng dấu cách.\n\n**Ví dụ (tr.28):**\n```\n<program> ::= program ident ; <block> .\nsetlaw[1, 1] = \"54 25 38 2 39 \";\n```\nTrong đó `1` = `<program>`, lựa chọn `1`; vế phải gồm `54` (`program`), `25` (`ident`), `38` (`;`), `2` (`<block>`), `39` (`.`).\n\n**Tóm tắt.** `setlaw[mã_vế_trái, thứ_tự_lựa_chọn]` chứa dãy mã nguyên của các ký hiệu (cả kết thúc lẫn không kết thúc) ở vế phải.\n\n**Tự kiểm tra:** `ch6-q12`, `ch6-q19`.",
    pitfalls: [
      "**Slide tr.28 có lỗi lệch thứ tự:** dòng luật ghi `<const-decl><type-decl><var-decl><proc-decl><func-decl>` nhưng `setlaw[2,1] = \" 3 6 12 15 10 45 16 46 \"` lại mã hóa là `const (3), type (6), proc (12), func (15), var (10)` (khớp tr.24 chứ không khớp chữ tr.28; văn phạm KPL chuẩn ở bài thực hành cũng đặt `var` trước `proc/func`).",
      "**Slide tr.26–27 có mã trùng/mơ hồ:** `leq` được gán tới hai mã (`34` ở tr.26 và `62` ở tr.27); `assign` (`33`) và `becomes` (`40`) cùng có thể chỉ `:=`; mã từ khóa (`45 begin`, `46 end`, `54 program`) xuất hiện ở tr.28 nhưng không có trang liệt kê. Trang 25 cũng thiếu dấu `;` sau `return 22`.",
      "Chỉ số thứ hai `j` trong `setlaw[i, j]` là **thứ tự lựa chọn cục bộ** của vế trái `i`, không phải số hiệu toàn cục của sản xuất."
    ],
    ref: "Bài 6 tr.23–28"
  }, {
    title: "K7. Nhận xét về giải thuật quay lui và so sánh với tiền định",
    body: "**Ba hạn chế chính của phân tích quay lui (tr.29):**\n1. **Cài đặt phức tạp:** phải duy trì hai stack `D₁`, `D₂`, cơ chế đánh số lựa chọn và hoàn tác đầu đọc/trạng thái.\n2. **Độ phức tạp tính toán hàm mũ** theo độ dài xâu vào: khi chương trình có nhiều token, việc thử–sai và lặp lại các phân tích con khiến thời gian chạy tăng bùng nổ.\n3. **Không thể thông báo lỗi chi tiết:** khi xâu sai cú pháp, bộ phân tích buộc phải quay lui ngược hết về nút gốc `S` (vị trí `i = 1`) mới kết luận lỗi, nên không còn biết chính xác lỗi xảy ra ở token nào trong chương trình.\n\n**Ảnh hưởng của thứ tự sản xuất:**\n- Với văn phạm không nhập nhằng và không đệ quy trái: đổi thứ tự sản xuất **không** đổi tính đúng/sai của phép đoán nhận, nhưng có thể làm thay đổi rất mạnh **số bước** (vd với `G5` và `a*(a+a)`, thứ tự tr.5 cần `332` hình trạng; đảo thứ tự các lựa chọn chỉ còn `48` hình trạng).\n- Với văn phạm **nhập nhằng**: giải thuật dừng ngay khi tìm được cây đầu tiên, nên kết quả phân tích **phụ thuộc thứ tự viết sản xuất**.\n\n**Đối chiếu với bài thực hành `2_Parser` (phân tích tiền định, Bài 7 & 9):** các hàm như `compileStatement`, `compileFactor` xem trước 1 token (`lookAhead`) để chọn ngay một nhánh duy nhất → không cần stack `D₁`, không bao giờ lùi đầu đọc, độ phức tạp tuyến tính `O(n)` và gọi `error(...)` chỉ rõ dòng/cột ngay tại token gây lỗi.\n\n**Tóm tắt.** Quay lui tổng quát hơn LL(1) nhưng cài phức tạp, chạy hàm mũ và không báo lỗi chi tiết — đó là động lực trực tiếp dẫn sang **phân tích tiền định** ở Bài 7.\n\n**Tự kiểm tra:** `ch6-q04`, `ch6-q24`.",
    pitfalls: [
      "Quay lui **chậm (hàm mũ)** nhưng **không** bị lặp vô hạn với xâu sai nếu văn phạm đã không đệ quy trái — phân biệt rõ \"chậm\" với \"không dừng\".",
      "Vì bộ phân tích quay lui quay hết về `S` mới báo lỗi, nó **không** thể báo chính xác vị trí và nguyên nhân lỗi như bộ phân tích tiền định (Bài 7, tr.21)."
    ],
    ref: "Bài 6 tr.29"
  }],

  questions: [
  /* ======================= MỨC 1 – NHỚ (5) ======================= */
  {
    id: "ch6-q01", type: "single", level: 1, tags: ["quay-lui", "cay-suy-dan"],
    stem: "Ý tưởng cơ bản của **phân tích cú pháp trên xuống** (top-down) cho văn phạm phi ngữ cảnh `G` và xâu `w` là gì?",
    options: [
      { id: "a", text: "Xuất phát từ ký hiệu đầu `S`, tìm dãy suy dẫn `S ⇒* w` (dựng cây phân tích từ gốc xuống lá)", why: "Đúng theo trang 2 và trang 6: trên xuống kiểm tra `S ⇒* w` bằng cách mở rộng từ nút gốc `S`." },
      { id: "b", text: "Xuất phát từ xâu lá `w`, rút gọn dần về ký hiệu đầu `S` (dựng cây từ lá lên gốc)", why: "Sai: đó là phân tích cú pháp **dưới lên** (bottom-up)." },
      { id: "c", text: "Liệt kê toàn bộ các xâu trong ngôn ngữ `L(G)` rồi so sánh với `w`", why: "Sai: `L(G)` thường vô hạn nên không thể sinh hết rồi so sánh." },
      { id: "d", text: "Chia xâu ký tự thành các từ tố và loại bỏ khoảng trắng, chú thích", why: "Sai: đó là nhiệm vụ của bộ phân tích **từ vựng** (scanner, Bài 5)." }
    ],
    answer: ["a"],
    explanation: "Phân tích cú pháp kiểm tra `w ∈ L(G)`; hướng **trên xuống** đi từ ký hiệu đầu `S` tìm suy dẫn `S ⇒* w`, tương ứng xây dựng cây cú pháp từ gốc `S` xuống các lá.",
    ref: "Bài 6 tr.2, 6"
  }, {
    id: "ch6-q02", type: "single", level: 1, tags: ["phan-tich-trai-phai", "suy-dan-trai-phai"],
    stem: "Theo định nghĩa ở trang 4, **phân tích phải** của dạng câu `α` là gì?",
    options: [
      { id: "a", text: "**Nghịch đảo** của dãy số hiệu các sản xuất được dùng trong **suy dẫn phải** ra `α` từ `S`", why: "Đúng theo trang 4: lấy dãy sản xuất của suy dẫn phải rồi đảo ngược thứ tự." },
      { id: "b", text: "Dãy số hiệu các sản xuất được dùng trong **suy dẫn phải** ra `α` từ `S` (giữ nguyên thứ tự)", why: "Sai: thiếu bước **nghịch đảo**; giữ nguyên thứ tự thì mới là dãy suy dẫn phải chứ chưa phải phân tích phải." },
      { id: "c", text: "Nghịch đảo của **phân tích trái** của `α`", why: "Sai: suy dẫn trái và suy dẫn phải mở rộng các nhánh theo thứ tự khác nhau, nên đảo ngược phân tích trái nhìn chung **không** trùng với phân tích phải." },
      { id: "d", text: "Dãy số hiệu các sản xuất của suy dẫn trái nhưng bỏ đi các sản xuất `ε`", why: "Sai hoàn toàn định nghĩa: sản xuất `ε` vẫn có số hiệu và vẫn xuất hiện trong phân tích." }
    ],
    answer: ["a"],
    explanation: "Trang 4 định nghĩa: **phân tích trái** là dãy sản xuất của suy dẫn trái; **phân tích phải** là **nghịch đảo** của dãy sản xuất trong suy dẫn phải ra `α` từ `S`.",
    ref: "Bài 6 tr.4"
  }, {
    id: "ch6-q03", type: "multi", level: 1, partial: true, tags: ["hinh-trang", "quay-lui"],
    stem: "Trong hình trạng bộ bốn `(s, i, α, β)` của giải thuật quay lui (tr.15, 17), chọn **tất cả** các phát biểu **đúng**.",
    options: [
      { id: "a", text: "`s ∈ {q, b, t}` là trạng thái hiện thời: `q` bình thường, `b` quay lui, `t` kết thúc", why: "Đúng theo trang 17." },
      { id: "b", text: "`i` là vị trí hiện tại của đầu đọc trên băng vào (có dấu kết thúc `$`)", why: "Đúng theo trang 17: `i` chạy từ `1` đến `n + 1`." },
      { id: "c", text: "`α` là nội dung stack `D₁`, ghi lịch sử các lựa chọn đã dùng và ký hiệu vào đã khớp", why: "Đúng theo trang 15 và 17." },
      { id: "d", text: "`β` là nội dung stack `D₂`, biểu diễn phần dạng câu trái hiện tại chưa khớp (đáy `#`)", why: "Đúng theo trang 15, 17 và 21." },
      { id: "e", text: "`b` là viết tắt của \"bắt đầu\", còn `i` đếm số lần đã quay lui", why: "Sai: `b` là quay lui (backtrack), trạng thái bắt đầu là `q`; `i` là vị trí đầu đọc." },
      { id: "f", text: "`α` chứa phần xâu vào còn lại chưa được đọc", why: "Sai: băng vào được truy cập qua chỉ số `i`, còn `α` (stack `D₁`) lưu lịch sử lựa chọn và ký hiệu **đã** khớp." }
    ],
    answer: ["a", "b", "c", "d"],
    explanation: "Hình trạng `(s, i, α, β)` gồm: trạng thái `s ∈ {q, b, t}`, vị trí đầu đọc `i`, lịch sử `α` trong `D₁` và phần dạng câu trái chưa khớp `β` trong `D₂`.",
    ref: "Bài 6 tr.15, 17"
  }, {
    id: "ch6-q04", type: "multi", level: 1, partial: true, tags: ["do-phuc-tap", "quay-lui"],
    stem: "Theo phần **Nhận xét** ở trang 29, giải thuật phân tích cú pháp trên xuống có quay lui có những nhược điểm nào?",
    options: [
      { id: "a", text: "Cài đặt phức tạp", why: "Đúng theo trang 29 (cần quản lý hai stack, lưu lịch sử lựa chọn và hoàn tác)." },
      { id: "b", text: "Độ phức tạp tính toán hàm mũ theo độ dài xâu vào", why: "Đúng theo trang 29: chi phí thời gian quá lớn khi chương trình nhiều từ tố." },
      { id: "c", text: "Không thể thông báo lỗi chi tiết", why: "Đúng theo trang 29: khi sai phải quay lui hết về `S` nên mất vị trí lỗi thật." },
      { id: "d", text: "Không xử lý được văn phạm có sản xuất `ε`", why: "Sai: trang 8 chỉ rõ cách xử lý `A → ε` (`k = 0`)." },
      { id: "e", text: "Chỉ áp dụng được cho văn phạm LL(1)", why: "Sai: quay lui áp dụng cho mọi văn phạm phi ngữ cảnh không đệ quy trái (kể cả có tiền tố chung hoặc không LL(1))." },
      { id: "f", text: "Độ phức tạp tuyến tính `O(n)` nhờ cơ chế quay lui", why: "Sai: tuyến tính là ưu điểm của phân tích tiền định LL(1), còn quay lui có độ phức tạp hàm mũ." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Trang 29 nêu đúng 3 nhược điểm: (1) cài đặt phức tạp, (2) độ phức tạp hàm mũ theo độ dài xâu vào, (3) không thể thông báo lỗi chi tiết.",
    ref: "Bài 6 tr.29"
  }, {
    id: "ch6-q05", type: "single", level: 1, tags: ["de-quy", "quay-lui"],
    stem: "Điều kiện bắt buộc đối với văn phạm phi ngữ cảnh `G` để thực hiện được giải thuật phân tích trên xuống có quay lui là gì?",
    options: [
      { id: "a", text: "`G` không có đệ quy trái", why: "Đúng theo trang 10 và 14: để tránh rơi vào chu trình vô hạn." },
      { id: "b", text: "`G` không có sản xuất `ε`", why: "Sai: giải thuật vẫn xử lý được sản xuất `ε` (tr.8)." },
      { id: "c", text: "`G` không được nhập nhằng", why: "Sai: văn phạm nhập nhằng (không đệ quy trái) vẫn chạy dừng và trả về phân tích trái đầu tiên tìm thấy." },
      { id: "d", text: "`G` phải là văn phạm LL(1) (không tiền tố chung)", why: "Sai: đó là điều kiện của phân tích tiền định (Bài 7); quay lui xử lý được tiền tố chung bằng cách thử lần lượt." }
    ],
    answer: ["a"],
    explanation: "Trang 10 và 14 yêu cầu văn phạm `G` phi ngữ cảnh **không đệ quy trái** để tránh rơi vào chu trình vô hạn.",
    ref: "Bài 6 tr.10, 14"
  },

  /* ======================= MỨC 2 – HIỂU (7) ======================= */
  {
    id: "ch6-q06", type: "single", level: 2, tags: ["quay-lui", "epsilon", "cay-suy-dan"],
    stem: "Trong mô tả giải thuật dựng cây (tr.8), khi nút hoạt động là ký hiệu không kết thúc `A` và lựa chọn đang thử là sản xuất rỗng `A → ε` (`k = 0`), nút hoạt động tiếp theo sẽ là nút nào?",
    options: [
      { id: "a", text: "Nút đứng **ngay sau `A`** khi duyệt cây theo thứ tự trái", why: "Đúng theo trang 8: vì `A` không sinh ra nút con thực sự nào (`k = 0`), giải thuật chuyển sang nút kế tiếp bên phải trong phép duyệt trái." },
      { id: "b", text: "Nút con đầu tiên có nhãn `ε` của `A`, rồi so sánh `ε` với ký hiệu trên băng vào", why: "Sai: không khớp `ε` với ký hiệu kết thúc trên băng vào." },
      { id: "c", text: "Nút cha của `A` để chọn lại sản xuất cho nút cha", why: "Sai: `A → ε` là một mở rộng hợp lệ, không phải thất bại." },
      { id: "d", text: "Chuyển ngay sang trạng thái quay lui vì `A` không tạo được nút con", why: "Sai: `A → ε` không gây lỗi; chỉ khi gặp ký hiệu kết thúc không khớp phía sau mới quay lui." }
    ],
    answer: ["a"],
    explanation: "Theo trang 8: khi `k = 0` (sản xuất `A → ε`), nút hoạt động chuyển sang nút ngay sau `A` theo thứ tự duyệt trái (tương ứng trong stack `D₂`, bỏ `A` đi và để lộ ký hiệu ngay bên dưới).",
    ref: "Bài 6 tr.8"
  }, {
    id: "ch6-q07", type: "table", level: 2, mode: "text", tags: ["hinh-trang", "phan-tich-trai-phai"],
    stem: "Xét văn phạm `G5` (tr.5) đã đánh số toàn cục `1..6` và đánh số cục bộ theo từng vế trái (`E₁, E₂, T₁, T₂, F₁, F₂`):\n```\n1. E₁ → T + E     3. T₁ → F * T     5. F₁ → ( E )\n2. E₂ → T         4. T₂ → F         6. F₂ → a\n```\nĐiền giá trị số nguyên `h(X)` vào mỗi ô. Theo trang 22, `h(Aᵢ)` là số hiệu, trong danh sách sản xuất, của sản xuất ứng với lựa chọn thứ `i` của `A`.",
    corner: "Ký hiệu", cols: ["h(X)"],
    rows: ["E1", "E2", "T1", "T2", "F1", "F2"],
    answer: { "0|0": "1", "1|0": "2", "2|0": "3", "3|0": "4", "4|0": "5", "5|0": "6" },
    explanation: "Theo trang 22, `h(Aᵢ) = p` là **số hiệu toàn cục** (`1..q`) của sản xuất ứng với lựa chọn thứ `i` của `A`, **không** phải bản thân chỉ số `i`:\n- `h(E₁) = 1`, `h(E₂) = 2`\n- `h(T₁) = 3`, `h(T₂) = 4` (không phải `1, 2`!)\n- `h(F₁) = 5`, `h(F₂) = 6` (không phải `1, 2`!)\nVí dụ trang 22 chỉ có một vế trái `S` nên `h(S₁) = 1`, `h(S₂) = 2` tình cờ trùng chỉ số cục bộ.",
    ref: "Bài 6 tr.5, 16, 22"
  }, {
    id: "ch6-q08", type: "single", level: 2, tags: ["phan-tich-trai-phai", "suy-dan-trai-phai"],
    stem: "Cho văn phạm `G5` (tr.5):\n```\n1. E → T + E     3. T → F * T     5. F → ( E )\n2. E → T         4. T → F         6. F → a\n```\nPhân tích trái `23646` tương ứng với xâu kết thúc nào?",
    options: [
      { id: "a", text: "`a*a`", why: "Đúng: `E ⇒(2) T ⇒(3) F*T ⇒(6) a*T ⇒(4) a*F ⇒(6) a*a`." },
      { id: "b", text: "`a+a`", why: "Sai: `a+a` phải bắt đầu bằng luật `1` (`E → T+E`), phân tích trái là `146246`." },
      { id: "c", text: "`a*a*a`", why: "Sai: `a*a*a` cần dùng luật `3` hai lần (`2363646`)." },
      { id: "d", text: "Dãy `23646` không phải là phân tích trái hợp lệ của `G5`", why: "Sai: ở mỗi bước, ký hiệu không kết thúc trái nhất đều khớp đúng vế trái của luật tương ứng." }
    ],
    answer: ["a"],
    explanation: "Thực hiện suy dẫn trái lần lượt theo `2, 3, 6, 4, 6`:\n`E ⇒(2) T ⇒(3) F*T ⇒(6) a*T ⇒(4) a*F ⇒(6) a*a`.\nVậy xâu tương ứng là `a*a`.",
    ref: "Bài 6 tr.5"
  }, {
    id: "ch6-q09", type: "single", level: 2, tags: ["de-quy", "quay-lui"],
    stem: "Điều gì xảy ra nếu đưa thẳng văn phạm ở trang 3 (`1. E → E + T`, `2. E → T`, `3. T → T * F`, `4. T → F`, `5. F → ( E )`, `6. F → a`) vào giải thuật quay lui với xâu vào `a`?",
    options: [
      { id: "a", text: "Rơi vào chu trình vô hạn: `(q,1,ε,E#) ⊢ (q,1,E₁,E+T#) ⊢ (q,1,E₁E₁,E+T+T#) ⊢ …`, đầu đọc không hề dịch chuyển", why: "Đúng: `E → E + T` là đệ quy trái trực tiếp, giải thuật cứ mở rộng `E` mãi và không bao giờ dừng." },
      { id: "b", text: "Mở rộng `E → E + T` một lần, thấy không khớp `a` thì quay lui sang `E → T` rồi đoán nhận `a`", why: "Sai: đỉnh stack `D₂` vẫn là ký hiệu không kết thúc `E` nên giải thuật không hề so sánh với băng vào và không bao giờ chuyển sang trạng thái `b`." },
      { id: "c", text: "Phát hiện đệ quy trái và dừng báo lỗi ngay sau bước 2", why: "Sai: giải thuật quay lui cơ bản không có cơ chế tự phát hiện chu trình; đó là lý do trang 10 đặt điều kiện đầu vào không đệ quy trái." },
      { id: "d", text: "Vẫn đoán nhận đúng `a` nhưng chạy chậm theo hàm mũ", why: "Sai: với văn phạm đệ quy trái, giải thuật **không dừng** chứ không chỉ chậm." }
    ],
    answer: ["a"],
    explanation: "Vì `E → E + T` là đệ quy trái, mỗi lần áp dụng `MR` đỉnh `D₂` lại là `E` và chiều dài `D₂` tăng thêm `+T`: `(q,1,ε,E#) ⊢ (q,1,E₁,E+T#) ⊢ (q,1,E₁E₁,E+T+T#) ⊢ …`. Chính vì thế ở trang 5, slide phải viết lại thành `E → T + E` và `T → F * T` (đệ quy phải).",
    ref: "Bài 6 tr.3, 5, 10"
  }, {
    id: "ch6-q10", type: "single", level: 2, tags: ["hinh-trang", "quay-lui"],
    stem: "Xét vết phân tích xâu `aacbb` (tr.21) với văn phạm `1. S₁ → aSb`, `2. S₂ → c`. Tại hình trạng `(q, 3, S₁aS₁aS₁, aSbbb#)` (đầu đọc `i = 3` đang chỉ ký hiệu `c`), hình trạng **kế tiếp ngay sau đó** là gì?",
    options: [
      { id: "a", text: "`(b, 3, S₁aS₁aS₁, aSbbb#)`", why: "Đúng theo trang 21: đỉnh `D₂` là `a ≠ c` nên áp dụng quy tắc `SAI`, chỉ đổi trạng thái `q → b`, giữ nguyên `i`, `D₁`, `D₂`." },
      { id: "b", text: "`(q, 3, S₁aS₁aS₂, cbb#)`", why: "Sai: đây là hình trạng **sau thêm một bước nữa** (`THU`); đã bỏ qua hình trạng trạng thái `b`." },
      { id: "c", text: "`(b, 2, S₁aS₁a, Sbb#)`", why: "Sai: không lùi đầu đọc `i` ngay tại bước phát hiện không khớp, và `S₁` vừa mở rộng chưa tiêu thụ ký hiệu nào ở vị trí 3." },
      { id: "d", text: "Dừng và báo lỗi cú pháp", why: "Sai: `S` vẫn còn lựa chọn thứ hai `S₂ → c` chưa thử." }
    ],
    answer: ["a"],
    explanation: "Ở hình trạng `(q, 3, S₁aS₁aS₁, aSbbb#)`, đỉnh `D₂` là `a` nhưng ký hiệu thứ 3 của `aacbb` là `c`. Bước tiếp theo chỉ chuyển sang trạng thái quay lui `b`: `(b, 3, S₁aS₁aS₁, aSbbb#)` (`SAI`), rồi ở bước kế tiếp mới đổi `S₁` thành `S₂` (`THU`).",
    ref: "Bài 6 tr.21"
  }, {
    id: "ch6-q11", type: "order", level: 2, tags: ["hinh-trang", "quay-lui"],
    stem: "Sắp xếp **12 hình trạng** của quá trình phân tích quay lui xâu `aacbb` với văn phạm `1. S₁ → aSb`, `2. S₂ → c` (tr.21) theo đúng thứ tự từ đầu đến cuối.",
    lookup: ["ch06-8-quy-tac"],
    items: [
      { id: "c01", text: "`(q, 1, ε, S#)`" },
      { id: "c02", text: "`(q, 1, S₁, aSb#)`" },
      { id: "c03", text: "`(q, 2, S₁a, Sb#)`" },
      { id: "c04", text: "`(q, 2, S₁aS₁, aSbb#)`" },
      { id: "c05", text: "`(q, 3, S₁aS₁a, Sbb#)`" },
      { id: "c06", text: "`(q, 3, S₁aS₁aS₁, aSbbb#)`" },
      { id: "c07", text: "`(b, 3, S₁aS₁aS₁, aSbbb#)`" },
      { id: "c08", text: "`(q, 3, S₁aS₁aS₂, cbb#)`" },
      { id: "c09", text: "`(q, 4, S₁aS₁aS₂c, bb#)`" },
      { id: "c10", text: "`(q, 5, S₁aS₁aS₂cb, b#)`" },
      { id: "c11", text: "`(q, 6, S₁aS₁aS₂cbb, #)`" },
      { id: "c12", text: "`(t, 6, S₁aS₁aS₂cbb, ε)`" }
    ],
    answerOrder: ["c01", "c02", "c03", "c04", "c05", "c06", "c07", "c08", "c09", "c10", "c11", "c12"],
    explanation: "Thứ tự các bước theo quy tắc chuyển: `MR` → `KHOP(a)` → `MR` → `KHOP(a)` → `MR` → `SAI` (gặp `c ≠ a` tại `i=3`) → `THU` (`S₁→S₂`) → `KHOP(c)` → `KHOP(b)` → `KHOP(b)` → `NHAN` (`i=6=n+1`, `D₂=#`).",
    ref: "Bài 6 tr.21"
  }, {
    id: "ch6-q12", type: "single", level: 2, tags: ["ma-hoa-van-pham"],
    stem: "Trong phần mã hóa văn phạm KPL (tr.25–28), dòng lệnh:\n```\nsetlaw[1, 1] = \"54 25 38 2 39 \";\n```\nmã hóa cho luật `<program> ::= program ident ; <block> .`. Cách giải thích nào sau đây **đúng**?",
    lookup: ["ch06-ma-1", "ch06-ma-2"],
    options: [
      { id: "a", text: "Chỉ số `1` thứ nhất là mã của vế trái `<program>`, chỉ số `1` thứ hai là lựa chọn thứ nhất của `<program>`; chuỗi `\"54 25 38 2 39 \"` là dãy mã các ký hiệu vế phải (`program`, `ident`, `;`, `<block>`, `.`)", why: "Đúng theo trang 25–28: `<program>=1`, `ident=25`, `semicolon=38`, `<block>=2`, `period=39`, `program=54`." },
      { id: "b", text: "Số `2` trong chuỗi là số hiệu toàn cục của sản xuất thứ 2, còn `1, 1` là tọa độ dòng và cột của luật trong file nguồn", why: "Sai: `2` là mã ký hiệu không kết thúc `<block>` (tr.25); hai chỉ số của `setlaw` là `[mã_vế_trái, thứ_tự_lựa_chọn]`." },
      { id: "c", text: "Chuỗi `\"54 25 38 2 39 \"` là phân tích trái của một chương trình KPL mẫu", why: "Sai: đây là mã hóa **vế phải của một luật sản xuất**, không phải phân tích trái của một chương trình." },
      { id: "d", text: "Chỉ số thứ hai trong `setlaw[i, j]` luôn là số hiệu toàn cục `1..q` của sản xuất trong toàn văn phạm", why: "Sai: `j` là số thứ tự lựa chọn **cục bộ** của vế trái `i` (vd cả `<program>` và `<block>` đều có `setlaw[1, 1]` và `setlaw[2, 1]`)." }
    ],
    answer: ["a"],
    explanation: "`setlaw[i, j]` lưu vế phải cho lựa chọn thứ `j` của ký hiệu không kết thúc có mã `i`; mỗi số trong chuỗi là mã nguyên của một ký hiệu kết thúc hoặc không kết thúc trên vế phải.",
    ref: "Bài 6 tr.25–28"
  },

  /* ======================= MỨC 3 – VẬN DỤNG (7) ======================= */
  {
    id: "ch6-q13", type: "table", level: 3, mode: "text", tags: ["phan-tich-trai-phai", "suy-dan-trai-phai"],
    stem: "Cho văn phạm danh sách `GL`:\n```\n1. L → E , L     3. E → i\n2. L → E         4. E → ( L )\n```\nĐiền **phân tích trái** và **phân tích phải** của xâu `(i),i` (gõ liền các chữ số, không dấu cách).",
    corner: "Loại", cols: ["Dãy số hiệu"],
    rows: ["Phân tích trái", "Phân tích phải"],
    answer: { "0|0": "142323", "1|0": "324321" },
    explanation: "- **Suy dẫn trái:** `L ⇒(1) E,L ⇒(4) (L),L ⇒(2) (E),L ⇒(3) (i),L ⇒(2) (i),E ⇒(3) (i),i` → **phân tích trái:** `142323`.\n- **Suy dẫn phải:** `L ⇒(1) E,L ⇒(2) E,E ⇒(3) E,i ⇒(4) (L),i ⇒(2) (E),i ⇒(3) (i),i` (dãy `1 2 3 4 2 3`). Đảo ngược → **phân tích phải:** `324321`.",
    ref: "Bài 6 tr.4–5"
  }, {
    id: "ch6-q14", type: "multi", level: 3, partial: true, tags: ["phan-tich-trai-phai", "suy-dan-trai-phai"],
    stem: "Với văn phạm `GL` (`1. L → E , L`, `2. L → E`, `3. E → i`, `4. E → ( L )`) và xâu `(i),i` (phân tích trái `142323`, phân tích phải `324321`), chọn **tất cả** các nhận xét **đúng**.",
    options: [
      { id: "a", text: "Phân tích trái luôn bắt đầu bằng một sản xuất có vế trái là ký hiệu đầu `L`", why: "Đúng: bước đầu tiên của suy dẫn trái luôn mở rộng ký hiệu đầu `L` (ở đây là luật `1`)." },
      { id: "b", text: "Phân tích phải luôn kết thúc bằng một sản xuất có vế trái là ký hiệu đầu `L`", why: "Đúng: bước đầu của suy dẫn phải mở rộng `L`, sau khi đảo ngược thì nằm ở vị trí cuối cùng (luật `1`)." },
      { id: "c", text: "Phân tích trái và phân tích phải của cùng một cây cú pháp luôn có cùng độ dài", why: "Đúng: cả hai đều có độ dài bằng số nút trong của cây (ở đây là `6`)." },
      { id: "d", text: "Phân tích phải chính là phân tích trái viết ngược lại", why: "Sai: viết ngược `142323` được `323241`, khác với phân tích phải đúng là `324321`." },
      { id: "e", text: "Phân tích phải bắt đầu bằng luật `1` và kết thúc bằng luật `3`", why: "Sai: đó là dãy **suy dẫn phải** chưa đảo ngược (`123423`), không phải phân tích phải." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Cùng một cây cú pháp cho phân tích trái và phân tích phải có độ dài bằng nhau; luật ở nút gốc `L` đứng **đầu** phân tích trái và đứng **cuối** phân tích phải. Hai dãy nói chung không phải là đảo ngược của nhau (`323241 ≠ 324321`).",
    ref: "Bài 6 tr.4–5"
  }, {
    id: "ch6-q15", type: "single", level: 3, tags: ["hinh-trang", "quay-lui"],
    stem: "Xét văn phạm `GA`:\n```\n1. S₁ → A B     2. A₁ → a b     3. A₂ → a     4. B₁ → b c\n```\nvà xâu vào `abc`. Giải thuật đã đi tới hình trạng `(b, 3, S₁A₁ab, B#)` (vừa hết lựa chọn của `B` sau khi `B₁ → bc` không khớp `c` ở vị trí 3). Sau khi lùi đầu đọc và thử nhánh tiếp theo, **hình trạng trạng thái `q` kế tiếp** là gì?",
    options: [
      { id: "a", text: "`(q, 1, S₁A₂, aB#)`", why: "Đúng: lùi đầu đọc 2 lần (`LUI` trả `b` rồi `a` từ `D₁` về `D₂`, giảm `i` từ `3 → 2 → 1`), sau đó `THU` đổi `A₁ → ab` thành `A₂ → a`." },
      { id: "b", text: "`(q, 3, S₁A₂, aB#)`", why: "Sai: quên lùi đầu đọc (`i` vẫn ở `3` sẽ làm mất hai ký hiệu `a`, `b` đã đọc của nhánh sai)." },
      { id: "c", text: "`(q, 2, S₁A₂, aB#)`", why: "Sai: mới lùi 1 ký hiệu (`b`), quên lùi nốt `a` trước khi thay thế `A₁` bằng `A₂`." },
      { id: "d", text: "Dừng và báo lỗi cú pháp vì `B` không còn lựa chọn nào khác", why: "Sai: `B` hết lựa chọn chỉ lùi lên (`LEN`), còn `A` ở dưới vẫn còn lựa chọn `A₂ → a`." }
    ],
    answer: ["a"],
    explanation: "Từ `(b, 3, S₁A₁ab, B#)`:\n- `LUI`: `(b, 2, S₁A₁a, bB#)`\n- `LUI`: `(b, 1, S₁A₁, abB#)`\n- `THU`: `(q, 1, S₁A₂, aB#)`.\nĐầu đọc phải lùi trọn 2 ô về `i = 1` để khớp lại từ đầu nhánh `A₂`.",
    ref: "Bài 6 tr.9, 17–21"
  }, {
    id: "ch6-q16", type: "table", level: 3, mode: "text", tags: ["hinh-trang", "quay-lui"],
    stem: "Tiếp tục văn phạm `GA` (`1. S₁ → AB`, `2. A₁ → ab`, `3. A₂ → a`, `4. B₁ → bc`) và xâu `abc`. Ghép **mã quy tắc** (bảng 8 quy tắc ở khối Tra cứu) cho 7 bước chuyển liên tiếp từ bước 5 đến bước 11. Gõ mã:\n- `MR` = mở rộng ký hiệu không kết thúc ở đỉnh `D₂` bằng lựa chọn đầu tiên\n- `KHOP` = khớp một ký hiệu kết thúc, tiến đầu đọc\n- `SAI` = không khớp, chuyển sang trạng thái quay lui `b`\n- `LUI` = trả một ký hiệu kết thúc từ `D₁` về `D₂`, lùi đầu đọc\n- `THU` = thử lựa chọn kế tiếp, trở lại trạng thái `q`\n- `LEN` = hết lựa chọn, trả ký hiệu không kết thúc về `D₂` và quay lui tiếp\n- `NHAN` = đoán nhận xâu",
    lookup: ["ch06-8-quy-tac"],
    corner: "Bước chuyển", cols: ["Mã quy tắc"],
    rows: [
      "(q, 3, S1A1ab, B#) ⊢ (q, 3, S1A1abB1, bc#)",
      "(q, 3, S1A1abB1, bc#) ⊢ (b, 3, S1A1abB1, bc#)",
      "(b, 3, S1A1abB1, bc#) ⊢ (b, 3, S1A1ab, B#)",
      "(b, 3, S1A1ab, B#) ⊢ (b, 2, S1A1a, bB#)",
      "(b, 2, S1A1a, bB#) ⊢ (b, 1, S1A1, abB#)",
      "(b, 1, S1A1, abB#) ⊢ (q, 1, S1A2, aB#)",
      "(q, 1, S1A2, aB#) ⊢ (q, 2, S1A2a, B#)"
    ],
    answer: {
      "0|0": "MR",
      "1|0": "SAI",
      "2|0": "LEN",
      "3|0": "LUI",
      "4|0": "LUI",
      "5|0": "THU",
      "6|0": "KHOP"
    },
    explanation: "- Bước 5 (`MR`): mở rộng `B` bằng lựa chọn đầu `B₁ → bc`.\n- Bước 6 (`SAI`): đỉnh `D₂` là `b ≠ c` (ký hiệu thứ 3 của `abc`), chuyển `q → b`.\n- Bước 7 (`LEN`): `B₁` là lựa chọn cuối của `B`, rút `B₁` khỏi `D₁` và phục hồi `B` trên `D₂`.\n- Bước 8, 9 (`LUI`, `LUI`): đẩy lần lượt `b`, `a` từ `D₁` về lại `D₂`, giảm `i: 3 → 2 → 1`.\n- Bước 10 (`THU`): đổi `A₁` sang `A₂ → a`, quay về trạng thái `q`.\n- Bước 11 (`KHOP`): khớp `a` tại `i = 1`, tăng `i` lên `2`.",
    ref: "Bài 6 tr.17–21 (bảng quy tắc K5)"
  }, {
    id: "ch6-q17", type: "single", level: 3, tags: ["hinh-trang", "quay-lui"],
    stem: "Xét văn phạm `GB`: `1. S₁ → a`, `2. S₂ → a b` và xâu vào `ab` (`n = 2`). Sau hai bước đầu, giải thuật đạt hình trạng `(q, 2, S₁a, #)`. Điều gì xảy ra tiếp theo và hàm `h` cuối cùng trả về gì? (`h` là dãy số hiệu các sản xuất của phân tích trái, theo thứ tự áp dụng.)",
    options: [
      { id: "a", text: "Chưa nhận vì `i = 2 ≠ n + 1 = 3` → chuyển `(b, 2, S₁a, #)` (`SAI`), lùi `a`, thử `S₂ → ab` và đoán nhận với `h = 2`", why: "Đúng: điều kiện nhận ở trang 18 yêu cầu đồng thời `i = n + 1` (`3`) và `D₂ = #`." },
      { id: "b", text: "Đoán nhận ngay tại `(t, 2, S₁a, ε)` với `h = 1` vì stack `D₂` chỉ còn đáy `#`", why: "Sai: ký hiệu `b` ở vị trí 2 vẫn chưa được đọc (`i = 2 ≤ n`)." },
      { id: "c", text: "Báo lỗi cú pháp vì `D₂` đã rỗng mà băng vào vẫn còn ký hiệu `b`", why: "Sai: `S` vẫn còn lựa chọn `S₂ → ab` nên phải quay lui, chưa báo lỗi." },
      { id: "d", text: "Đoán nhận `a` với `h = 1` và bỏ qua ký hiệu `b` còn thừa", why: "Sai: bài toán phân tích cú pháp kiểm tra trọn vẹn xâu `w`, không chấp nhận tiền tố." }
    ],
    answer: ["a"],
    explanation: "Vết đầy đủ 9 hình trạng:\n`(q,1,ε,S#) ⊢ (q,1,S₁,a#) ⊢ (q,2,S₁a,#) ⊢ (b,2,S₁a,#) ⊢ (b,1,S₁,a#) ⊢ (q,1,S₂,ab#) ⊢ (q,2,S₂a,b#) ⊢ (q,3,S₂ab,#) ⊢ (t,3,S₂ab,ε)`.\nKết quả: `h(S₂ab) = 2`.",
    ref: "Bài 6 tr.18"
  }, {
    id: "ch6-q18", type: "single", level: 3, tags: ["hinh-trang", "epsilon", "quay-lui"],
    stem: "Xét văn phạm có sản xuất rỗng `GC`: `1. S₁ → a S b`, `2. S₂ → ε` và xâu vào `aabb` (`n = 4`). Khi giải thuật kết thúc, hình trạng cuối và kết quả `h` là gì?",
    options: [
      { id: "a", text: "Hình trạng cuối `(t, 5, S₁aS₁aS₂bb, ε)`, tổng 11 hình trạng, `h = 112`", why: "Đúng: ở vị trí `i = 3` gặp `b ≠ a`, `S₁` chuyển sang `S₂ → ε` (bỏ `aSb` thay bằng rỗng, `D₂` còn `bb#`), khớp nốt hai dấu `b` và đạt `i = 5 = n + 1`." },
      { id: "b", text: "Hình trạng cuối `(t, 5, S₁aS₁aS₂εbb, ε)`, `h = 112`", why: "Sai: sản xuất `S₂ → ε` chỉ đẩy `S₂` vào `D₁`, **không** ghi ký hiệu `ε` vào `D₁`." },
      { id: "c", text: "Hình trạng cuối `(t, 4, S₁aS₁aS₂bb, ε)`, `h = 112`", why: "Sai ở chỉ số `i`: với `n = 4`, hình trạng kết thúc có `i = n + 1 = 5` (đầu đọc chỉ `$`)." },
      { id: "d", text: "Hình trạng cuối `(t, 5, S₁aS₁aS₂bS₂b, ε)`, `h = 1122`", why: "Sai: hai ký hiệu `b` là của hai lần mở rộng `S₁` trước đó, chỉ có đúng một lần dùng `S₂ → ε`." }
    ],
    answer: ["a"],
    explanation: "Vết 11 hình trạng:\n`(q,1,ε,S#) ⊢ (q,1,S₁,aSb#) ⊢ (q,2,S₁a,Sb#) ⊢ (q,2,S₁aS₁,aSbb#) ⊢ (q,3,S₁aS₁a,Sbb#) ⊢ (q,3,S₁aS₁aS₁,aSbbb#) ⊢ (b,3,S₁aS₁aS₁,aSbbb#) ⊢ (q,3,S₁aS₁aS₂,bb#) ⊢ (q,4,S₁aS₁aS₂b,b#) ⊢ (q,5,S₁aS₁aS₂bb,#) ⊢ (t,5,S₁aS₁aS₂bb,ε)`.\nVậy `h(S₁aS₁aS₂bb) = 112`.",
    ref: "Bài 6 tr.8, 18, 22"
  }, {
    id: "ch6-q19", type: "cloze", level: 3, tags: ["ma-hoa-van-pham"],
    stem: "Dùng bảng mã KPL trích từ slide trang 25–26:\n- Không kết thúc: `<block>` = `2`, `<statement-list>` = `16`, `<statement>` = `17`, `<condition>` = `18`, `<expression>` = `20`, `<term>` = `22`, `<factor>` = `24`.\n- Từ tố: `lparen` `(` = `35`, `rparen` `)` = `36`, `comma` `,` = `37`, `semicolon` `;` = `38`, `period` `.` = `39`, `lbrack` `[` = `43`, `rbrack` `]` = `44`.\n\nHoàn thành mã hóa `setlaw` cho hai sản xuất sau:",
    code: `// <factor> ::= ( <expression> )
setlaw[24, 1] = "{{b1}} {{b2}} {{b3}}";

// <statement-list> ::= <statement> ; <statement-list>
setlaw[16, 1] = "{{b4}} {{b5}} {{b6}}";`,
    blanks: [
      { id: "b1", choices: ["35", "36", "43"], answer: "35" },
      { id: "b2", choices: ["20", "22", "24"], answer: "20" },
      { id: "b3", choices: ["36", "35", "44"], answer: "36" },
      { id: "b4", choices: ["17", "16", "18"], answer: "17" },
      { id: "b5", choices: ["38", "37", "39"], answer: "38" },
      { id: "b6", choices: ["16", "17", "2"], answer: "16" }
    ],
    explanation: "- `<factor> ::= ( <expression> )` → `lparen` (`35`), `<expression>` (`20`, không nhầm với `<term>` `22`), `rparen` (`36`) ⇒ `\"35 20 36\"`.\n- `<statement-list> ::= <statement> ; <statement-list>` → `<statement>` (`17`), `semicolon` (`38`, không nhầm với `comma` `37`), `<statement-list>` (`16`) ⇒ `\"17 38 16\"`.",
    ref: "Bài 6 tr.25–28"
  },

  /* ======================= MỨC 4 – VẬN DỤNG CAO (5) ======================= */
  {
    id: "ch6-q20", type: "scenario", level: 4, tags: ["hinh-trang", "quay-lui", "do-phuc-tap"],
    stem: "Chạy giải thuật quay lui trên văn phạm `G21` (`1. S₁ → aSb`, `2. S₂ → c`) với **xâu sai** `w = aacb` (`n = 4`, thiếu một chữ `b` ở cuối).",
    parts: [{
      type: "single",
      stem: "Bước `SAI` (chuyển `q → b`) **đầu tiên** xảy ra ở bước chuyển nào, vị trí đầu đọc `i` bằng bao nhiêu?",
      options: [
        { id: "a", text: "Bước 6, tại `i = 3`: `(q, 3, S₁aS₁aS₁, aSbbb#) ⊢ (b, 3, S₁aS₁aS₁, aSbbb#)`", why: "Đúng: 6 bước đầu giống hệt vết `aacbb` ở tr.21; tại `i = 3` gặp `c ≠ a`." },
        { id: "b", text: "Bước 10, tại `i = 5` (khi thiếu `b` cuối)", why: "Sai: đó là lần `SAI` thứ hai; trước đó ở bước 6 đã có `SAI` tại `i = 3` để chuyển từ `S₁` sang `S₂ → c`." },
        { id: "c", text: "Bước 1, tại `i = 1`", why: "Sai: ký hiệu `a` đầu tiên khớp bình thường." },
        { id: "d", text: "Không có bước `SAI` nào vì xâu dừng ngay khi hết `b`", why: "Sai: bất kỳ lần lệch nào đều đi qua `SAI` (`q → b`)." }
      ],
      answer: ["a"],
      explanation: "Tiền tố `aac` giống `aacbb`, nên bước 6 gặp `c ≠ a` tại `i = 3` là bước `SAI` đầu tiên; tới bước 10 (`i = 5`) mới gặp `SAI` thứ hai do hết xâu mà `D₂` vẫn còn `b#`."
    }, {
      type: "single",
      stem: "Khi không tìm thấy chữ `b` thứ hai ở vị trí `i = 5` (bước 10), giải thuật làm gì và dừng báo lỗi ở đâu?",
      options: [
        { id: "a", text: "Quay lui hết các nhánh (`LUI`, `LEN`, `THU`), thử tới `S₂ → c` ở `i = 1`, gặp `SAI` và dừng báo lỗi tại `i = 1` sau tổng cộng 22 hình trạng", why: "Đúng: giải thuật thử mọi phương án thay thế của cả hai tầng `S` trước đó rồi mới kết luận sai cú pháp khi `S` ở gốc hết lựa chọn." },
        { id: "b", text: "Dừng ngay ở bước 10 tại `i = 5` và báo \"thiếu ký hiệu `b`\"", why: "Sai: đó là cách báo lỗi của bộ phân tích tiền định (Bài 7), không phải quay lui." },
        { id: "c", text: "Lặp vô hạn vì `aacb ∉ L(G)`", why: "Sai: `G21` không đệ quy trái nên giải thuật luôn dừng sau hữu hạn bước." },
        { id: "d", text: "Đoán nhận tiền tố `acb` và bỏ qua ký hiệu `a` thừa ở đầu", why: "Sai: giải thuật phải khớp toàn bộ xâu từ `i = 1` đến `n + 1`." }
      ],
      answer: ["a"],
      explanation: "Sau bước 10 `(b, 5, S₁aS₁aS₂cb, b#)`, giải thuật lùi `b`, `c`, bỏ `S₂` (tầng 3), lùi `a`, thử `S₂` (tầng 2, sai ở `i=2`), lùi `a`, thử `S₂` (tầng 1, sai ở `i=1`), cuối cùng báo `LOI` ở `i = 1` (hình trạng thứ 22).",
      ref: "Bài 6 tr.9, 18"
    }, {
      type: "single",
      stem: "Hành vi trên minh họa trực tiếp cho nhận xét nào ở trang 29?",
      options: [
        { id: "a", text: "**Không thể thông báo lỗi chi tiết**: giải thuật chỉ dừng khi đã quay lui về `S` tại `i = 1`, không biết lỗi thật nằm ở vị trí thiếu `b` cuối xâu (`i = 5`)", why: "Đúng: mọi xâu sai đều kết thúc tại cùng một điểm thất bại ở gốc `S`." },
        { id: "b", text: "Văn phạm `G21` không dùng được cho giải thuật quay lui", why: "Sai: `G21` chính là ví dụ dùng trong slide tr.19–21." },
        { id: "c", text: "Giải thuật không cần stack `D₁` khi gặp xâu sai", why: "Sai: chính `D₁` mới giúp lùi ngược hết về gốc `S`." },
        { id: "d", text: "Độ phức tạp của `G21` là tuyến tính trên mọi xâu sai", why: "Sai: đây không phải nhận xét ở trang 29." }
      ],
      answer: ["a"],
      explanation: "Dù lỗi thật nằm ở cuối xâu (`i = 5`, thiếu `b`), giải thuật phải hoàn tác hết về `(b, 1, S₂, c#)` rồi mới báo lỗi chung chung, nên không thể chỉ ra vị trí và nguyên nhân lỗi chi tiết.",
      ref: "Bài 6 tr.29"
    }],
    explanation: "**Tổng kết tình huống:** Vết cho `aacb` dài 22 hình trạng (4 lần `SAI`, 4 lần `LUI`): sau khi thất bại ở `i = 5`, bộ phân tích lùi sạch về `i = 1` để thử hết các lựa chọn của `S` tầng 2 và tầng 1 rồi mới báo lỗi. Do mọi xâu sai đều kết thúc ở gốc `S` (`i = 1`), giải thuật quay lui **không thể thông báo lỗi chi tiết** (tr.29).",
    ref: "Bài 6 tr.9, 18, 29"
  }, {
    id: "ch6-q21", type: "scenario", level: 4, tags: ["quay-lui", "nhap-nhang", "phan-tich-trai-phai"],
    stem: "Xét hai cách đánh số thứ tự sản xuất cho cùng văn phạm `if–else` (viết tắt `i` = `if`, `e` = `else`, `x` = lệnh đơn) với xâu vào `iixex`:\n```\nF1:  1. S → i S e S   |   2. S → i S      |   3. S → x\nF2:  1. S → i S       |   2. S → i S e S  |   3. S → x\n```",
    parts: [{
      type: "single",
      stem: "Văn phạm trên có nhập nhằng không, và xâu `iixex` có mấy phân tích trái?",
      options: [
        { id: "a", text: "Có nhập nhằng; `iixex` có **2** phân tích trái tương ứng 2 cây cú pháp khác nhau (`else` gắn với `if` ngoài hoặc `if` trong)", why: "Đúng: cả `F1` và `F2` đều sinh `iixex` theo 2 cây (`1233` và `2133`)." },
        { id: "b", text: "Không nhập nhằng; chỉ có 1 phân tích trái duy nhất", why: "Sai: `iixex` là ví dụ kinh điển của bài toán dangling-else." },
        { id: "c", text: "Không chạy được bằng quay lui vì văn phạm có đệ quy trái", why: "Sai: mọi vế phải đều bắt đầu bằng ký hiệu kết thúc `i` hoặc `x`, không hề đệ quy trái." },
        { id: "d", text: "Có 3 phân tích trái", why: "Sai: chỉ có đúng 2 cách gắn `e` với 1 trong 2 `i`." }
      ],
      answer: ["a"],
      explanation: "Văn phạm không đệ quy trái nhưng **nhập nhằng**: với `iixex` có 2 cây cú pháp ứng với hai cách gắn `else`."
    }, {
      type: "single",
      stem: "Chạy giải thuật quay lui trên `F1` (ưu tiên `iSeS` trước) và `F2` (ưu tiên `iS` trước) với xâu `iixex`, mỗi văn phạm cho cây cú pháp nào?",
      options: [
        { id: "a", text: "`F1` gắn `else` với **`if` ngoài** (`S ⇒ i S e S ⇒ i (i S) e S ⇒ iixex`); `F2` gắn `else` với **`if` trong** (`S ⇒ i S ⇒ i (i S e S) ⇒ iixex`)", why: "Đúng: `F1` thử `S → iSeS` ngay ở gốc nên `e` khớp với `if` ngoài (41 hình trạng); `F2` thử `S → iS` ở gốc trước, rồi tầng trong chuyển sang `S → iSeS` nên `e` khớp với `if` trong (31 hình trạng)." },
        { id: "b", text: "Cả `F1` và `F2` đều gắn `else` với `if` trong (theo quy ước ngôn ngữ lập trình)", why: "Sai: giải thuật quay lui không biết quy ước ngữ nghĩa, nó chỉ trả về cây đầu tiên tìm được theo thứ tự sản xuất." },
        { id: "c", text: "`F1` gắn `else` với `if` trong; `F2` gắn `else` với `if` ngoài", why: "Sai: đã đảo ngược kết quả của `F1` và `F2`." },
        { id: "d", text: "Cả hai đều báo lỗi vì văn phạm nhập nhằng", why: "Sai: quay lui vẫn dừng và trả về một phân tích trái hợp lệ." }
      ],
      answer: ["a"],
      explanation: "Kiểm tra bằng mô phỏng: `F1` kết thúc ở hình trạng 41 với cây `i(ix)ex` (`else` thuộc `if` ngoài); `F2` kết thúc ở hình trạng 31 với cây `i(ixex)` (`else` thuộc `if` trong — trùng quy ước thực tế ở Bài 7 q32)."
    }, {
      type: "single",
      stem: "Điều thú vị là kết quả `h` trả ra của `F1` và `F2` đều là dãy số `1233`. Kết luận nào **đúng**?",
      options: [
        { id: "a", text: "Tuy cùng chuỗi `1233`, chúng biểu diễn **hai cây cú pháp khác nhau** vì ý nghĩa luật `1` và luật `2` đã đổi chỗ giữa `F1` và `F2`; quay lui trả về cây đầu tiên tìm được, phụ thuộc thứ tự sản xuất", why: "Đúng: ở `F1`, `1233` là `(iSeS)(iS)(x)(x)`; ở `F2`, `1233` là `(iS)(iSeS)(x)(x)`." },
        { id: "b", text: "Cùng `h = 1233` chứng tỏ hai cây cú pháp giống hệt nhau", why: "Sai: số hiệu sản xuất chỉ có nghĩa gắn liền với bảng đánh số của từng văn phạm." },
        { id: "c", text: "Đổi thứ tự sản xuất không bao giờ ảnh hưởng đến cây cú pháp kết quả", why: "Sai: với văn phạm nhập nhằng, thứ tự sản xuất quyết định cây nào được tìm thấy trước." },
        { id: "d", text: "Hàm `h` bị tính sai ở một trong hai trường hợp", why: "Sai: cả hai đều tính `h` đúng theo định nghĩa trang 22." }
      ],
      answer: ["a"],
      explanation: "Ở `F1` luật `1` là `iSeS`, luật `2` là `iS`; ở `F2` thì ngược lại. Vì vậy cùng dãy `1233` đại diện cho hai cây khác nhau. Với văn phạm nhập nhằng, kết quả của quay lui phụ thuộc trực tiếp vào thứ tự viết các vế phải.",
      ref: "Bài 6 tr.6, 8, 22"
    }],
    explanation: "**Tổng kết:** Giải thuật quay lui trả về cây **đầu tiên tìm được** theo thứ tự đánh số sản xuất:\n- `F1` (`iSeS` trước): 41 hình trạng, `h = 1233` = `else` thuộc `if` **ngoài**.\n- `F2` (`iS` trước): 31 hình trạng, `h = 1233` = `else` thuộc `if` **trong** (như quy ước trong Bài 7).\nDo đó với văn phạm nhập nhằng, đổi thứ tự sản xuất làm đổi cây cú pháp nhận được.",
    ref: "Bài 6 tr.6, 8, 22"
  }, {
    id: "ch6-q22", type: "scenario", level: 4, tags: ["de-quy", "epsilon", "quay-lui"],
    stem: "Hai văn phạm sau đều **không có** sản xuất nào dạng `X → Xα`, nhưng vẫn gặp sự cố khi chạy giải thuật quay lui:\n```\nG_I:   1. S → A a   |   2. S → b   |   3. A → S c   |   4. A → d     (xâu vào: da)\nG_II:  1. S → A S b |   2. S → c   |   3. A → ε     |   4. A → a     (xâu vào: cb)\n```",
    parts: [{
      type: "single",
      stem: "Với `G_I` và xâu `da` (`da ∈ L(G_I)` vì `S ⇒ Aa ⇒ da`), giải thuật quay lui chạy thế nào?",
      options: [
        { id: "a", text: "Lặp vô hạn: `(q,1,ε,S#) ⊢ (q,1,S₁,Aa#) ⊢ (q,1,S₁A₁,Sca#) ⊢ (q,1,S₁A₁S₁,Aaca#) ⊢ …` do **đệ quy trái gián tiếp** (`S ⇒ Aa ⇒ Sca`)", why: "Đúng: dù không có luật `S → Sα` trực tiếp, chu trình `S → A… → S…` vẫn làm `D₂` phình vô hạn mà không đọc ký hiệu nào." },
        { id: "b", text: "Đoán nhận `da` với `h = 14` vì không có đệ quy trái trực tiếp", why: "Sai: giải thuật thử `A₁ → Sc` trước `A₂ → d`, nên không bao giờ tới được `A₂`." },
        { id: "c", text: "Dừng và báo lỗi vì `da` không thuộc `L(G_I)`", why: "Sai: `da ∈ L(G_I)` và giải thuật không dừng." },
        { id: "d", text: "Chạy chậm nhưng cuối cùng vẫn dừng", why: "Sai: đệ quy trái gián tiếp gây lặp vô hạn thật sự." }
      ],
      answer: ["a"],
      explanation: "`G_I` có đệ quy trái gián tiếp `S ⇒⁺ Sca`, khiến bộ phân tích xen kẽ `S₁` và `A₁` vô hạn lần tại `i = 1`."
    }, {
      type: "single",
      stem: "Với `G_II` (`S → ASb | c`, `A → ε | a`) và xâu `cb`, điều gì xảy ra nếu ta **đổi thứ tự** luật của `A` thành `3. A → a`, `4. A → ε`?",
      options: [
        { id: "a", text: "**Vẫn lặp vô hạn**: `A₁ → a` không khớp `c` nên quay lui sang `A₂ → ε`, lộ ra `S` ở đầu `D₂` và chu trình `S ⇒ ASb ⇒ Sb` lại lặp vô hạn", why: "Đúng: `G_II` bị **đệ quy trái ẩn qua `ε`**; đổi thứ tự lựa chọn không khử được đệ quy trái." },
        { id: "b", text: "Hết lặp và đoán nhận `cb` vì `A → a` được thử trước `A → ε`", why: "Sai: vì ký hiệu đầu của `cb` là `c ≠ a`, giải thuật sẽ quay lui sang `A → ε`, rồi tiếp tục mở rộng `S₁ → ASb` vô hạn lần." },
        { id: "c", text: "Hết lặp và báo lỗi `cb ∉ L(G_II)`", why: "Sai: `cb ∈ L(G_II)` (`S ⇒ ASb ⇒ Sb ⇒ cb`), nhưng giải thuật vẫn không dừng." },
        { id: "d", text: "Chỉ lặp với `A → ε | a`, còn mọi thứ tự khác đều dừng", why: "Sai: script kiểm chứng xác nhận `A → a | ε` cũng không dừng với `cb`." }
      ],
      answer: ["a"],
      explanation: "Trong `G_II`, `S ⇒ ASb ⇒ Sb` là đệ quy trái ẩn qua `ε`. Với `cb`, ngay cả khi đặt `A → a` trước, nhánh `a` thất bại tại `c`, giải thuật chuyển sang `A → ε` làm lộ `S` tại cùng vị trí `i = 1`, lặp vô hạn."
    }, {
      type: "single",
      stem: "Cách khắc phục triệt để cho cả `G_I` và `G_II` trước khi phân tích trên xuống là gì?",
      options: [
        { id: "a", text: "Biến đổi văn phạm để **khử đệ quy trái** (bao gồm gián tiếp và ẩn qua `ε`, như học ở Bài 3 và Bài 7)", why: "Đúng: chỉ khi không còn `X ⇒⁺ Xα` thì phân tích trên xuống mới bảo đảm dừng." },
        { id: "b", text: "Chỉ cần đảo thứ tự các sản xuất có cùng vế trái", why: "Sai: như vừa thấy ở câu trên, đảo thứ tự không loại bỏ được đệ quy trái." },
        { id: "c", text: "Thêm ký hiệu `$` vào cuối băng vào", why: "Sai: băng vào đã có `$` sẵn và đầu đọc còn chưa dịch khỏi vị trí `1`." },
        { id: "d", text: "Tăng kích thước stack `D₁` và `D₂`", why: "Sai: chu trình vô hạn làm cạn bất kỳ bộ nhớ hữu hạn nào." }
      ],
      answer: ["a"],
      explanation: "Điều kiện trang 10 và 14 (\"không đệ quy trái\") hiểu theo nghĩa tổng quát `X ⇒⁺ Xα` (trực tiếp, gián tiếp và ẩn qua `ε`); phải khử đệ quy trái trong văn phạm trước khi áp dụng.",
      ref: "Bài 6 tr.10, 14"
    }],
    explanation: "**Tổng kết:** Không chỉ `A → Aα`, mà cả **đệ quy trái gián tiếp** (`G_I`) và **đệ quy trái ẩn qua `ε`** (`G_II`, dù viết `A → ε | a` hay `A → a | ε`) đều khiến giải thuật quay lui lặp vô hạn. Cách khắc phục duy nhất là khử đệ quy trái trong văn phạm.",
    ref: "Bài 6 tr.10, 14"
  }, {
    id: "ch6-q23", type: "multi", level: 4, partial: true, tags: ["phan-tich-trai-phai", "hinh-trang", "do-phuc-tap"],
    stem: "Đánh giá 5 phát biểu sau về phân tích trái/phải và giải thuật quay lui. Chọn **tất cả** các phát biểu **SAI**.",
    options: [
      { id: "a", text: "\"Nếu `G` không đệ quy trái nhưng `w ∉ L(G)`, giải thuật quay lui có thể chạy lặp vô hạn không dừng.\"", why: "Phát biểu **SAI** (cần chọn): khi `G` không đệ quy trái, không gian tìm kiếm hữu hạn nên giải thuật **luôn dừng** và báo lỗi nếu `w ∉ L(G)`." },
      { id: "b", text: "\"Với mọi văn phạm, hàm `h(Aᵢ)` ở trang 22 luôn trả về đúng chỉ số `i`.\"", why: "Phát biểu **SAI** (cần chọn): `h(Aᵢ)` trả về **số hiệu toàn cục** `p ∈ {1..q}` của sản xuất, không phải chỉ số cục bộ `i` (vd trong `G5`, `h(T₁) = 3 ≠ 1`)." },
      { id: "c", text: "\"Phân tích phải của một xâu luôn thu được bằng cách viết ngược phân tích trái của xâu đó.\"", why: "Phát biểu **SAI** (cần chọn): phân tích phải là nghịch đảo của **suy dẫn phải**, không phải nghịch đảo của phân tích trái." },
      { id: "d", text: "\"Với văn phạm không đệ quy trái, giải thuật quay lui luôn dừng với mọi xâu vào `w`.\"", why: "Phát biểu **ĐÚNG** (không chọn): không đệ quy trái bảo đảm tính dừng cho cả `w ∈ L(G)` lẫn `w ∉ L(G)`." },
      { id: "e", text: "\"Với văn phạm không đệ quy trái và không nhập nhằng, đổi thứ tự các sản xuất có thể làm thay đổi số bước chạy nhưng không đổi việc xâu có được đoán nhận hay không.\"", why: "Phát biểu **ĐÚNG** (không chọn): ví dụ trên `G5` với `a*(a+a)`, thứ tự tr.5 cần `332` hình trạng, còn đảo thứ tự các lựa chọn chỉ cần `48` hình trạng nhưng đều đoán nhận đúng." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Ba phát biểu **sai**:\n- \"Có thể chạy lặp vô hạn\" sai vì không đệ quy trái bảo đảm luôn dừng (chỉ có thể chậm, không lặp vô hạn).\n- \"`h(Aᵢ)` trả về chỉ số `i`\" sai vì `h(Aᵢ)` là số hiệu toàn cục `1..q`, không phải chỉ số cục bộ `i`.\n- \"Viết ngược phân tích trái\" sai vì phân tích phải là đảo ngược của suy dẫn phải (tr.4–5).\nHai phát biểu còn lại (luôn dừng với mọi `w`; đổi thứ tự sản xuất không đổi kết quả đoán nhận) đều đúng (kiểm chứng trên `G5`: `a*(a+a)` tốn 332 hình trạng theo tr.5, đảo thứ tự tốn 48 hình trạng và vẫn đoán nhận đúng).",
    ref: "Bài 6 tr.4–5, 10, 22, 29"
  }, {
    id: "ch6-q24", type: "single", level: 4, tags: ["do-phuc-tap", "quay-lui"],
    stem: "Chạy mô phỏng giải thuật quay lui cho văn phạm không đệ quy trái:\n```\n1. S → A S     2. S → A     3. A → a     4. A → a a\n```\nvới các xâu sai `wₙ = aⁿb` (`n = 1..8`), số hình trạng lần lượt là:\n```\nn   |  1  |  2  |   3 |   4 |   5 |   6 |   7 |    8\nSố  | 34  | 70  | 126 | 218 | 366 | 606 | 994 | 1622\n```\nMỗi khi `n` tăng thêm `1`, số hình trạng tăng gấp khoảng `1,6` lần. Cách giải thích nào **đúng** cho hiện tượng này?",
    options: [
      { id: "a", text: "Số cách tách `aⁿ` thành các khúc `a` và `aa` tăng theo dãy Fibonacci (`1, 2, 3, 5, 8, 13, 21, 34, …`, tỉ số ≈ `1,618`); gặp `b` sai ở cuối, giải thuật phải quay lui thử hết mọi cách tách nên độ phức tạp tăng theo **hàm mũ**", why: "Đúng: mỗi cách tách `aⁿ` thành tổng các số `1` và `2` tương ứng một cây thử sai khác nhau, nên số bước tăng cỡ `O(φⁿ)` (hàm mũ)." },
      { id: "b", text: "Độ phức tạp thực chất là tuyến tính `O(n)` vì mỗi ký hiệu trên băng vào chỉ đọc một lần", why: "Sai: khi quay lui (`LUI`), đầu đọc lùi sang trái và đọc đi đọc lại cùng các ký hiệu `a` theo hàm mũ lần." },
      { id: "c", text: "Độ phức tạp là bậc hai `O(n²)` do có hai stack `D₁` và `D₂`", why: "Sai: tỉ số giữa hai số liên tiếp hội tụ về `≈ 1,618` (hằng số `> 1`), đó là tăng trưởng hàm mũ chứ không phải đa thức `n²`." },
      { id: "d", text: "Văn phạm trên có đệ quy trái nên số bước tăng vô hạn", why: "Sai: mọi vế phải của `A` bắt đầu bằng `a`, nên `S ⇒ AS ⇒ aS` không đệ quy trái; giải thuật vẫn dừng nhưng với chi phí hàm mũ." }
    ],
    answer: ["a"],
    explanation: "Để phân tích `aⁿb` (luôn sai do ký hiệu `b` không thuộc bảng chữ cái của `L(G)`), giải thuật thử mọi cách phân hoạch `n` ký hiệu `a` thành các đoạn dài `1` (`A → a`) hoặc `2` (`A → aa`). Số phân hoạch chính là số Fibonacci `F(n+1) ≈ φⁿ / √5` (`φ ≈ 1,618`), giải thích trực tiếp nhận xét \"độ phức tạp tính toán hàm mũ theo độ dài xâu vào\" ở trang 29.",
    ref: "Bài 6 tr.29"
  },

  /* ======================= 3 BÀI TỰ LUẬN TỪNG BƯỚC (essay: true) ======================= */
  {
    id: "ch6-tl1", type: "scenario", level: 3, essay: true, tags: ["phan-tich-trai-phai", "suy-dan-trai-phai"],
    stem: "**Tự luận 1.** Cho văn phạm `G5` (tr.5):\n```\n1. E → T + E     3. T → F * T     5. F → ( E )\n2. E → T         4. T → F         6. F → a\n```\nVới xâu mới `w = (a+a)*a`: viết đầy đủ **suy dẫn trái**, **suy dẫn phải**, rồi suy ra **phân tích trái** và **phân tích phải**.",
    parts: [{
      type: "single",
      stem: "Phân tích trái của `(a+a)*a` là dãy nào?",
      options: [
        { id: "a", text: "`23514624646`", why: "Đúng: 11 bước suy dẫn trái từ `E` ra `(a+a)*a`." },
        { id: "b", text: "`13524624646`", why: "Sai: phép toán ngoài cùng là `*` chứ không phải `+`, nên bước 1 phải dùng luật `2` (`E → T`), không phải `1`." },
        { id: "c", text: "`2351462466`", why: "Sai: thiếu bước `4` (`T → F`) trước chữ `a` cuối cùng." },
        { id: "d", text: "`64642156432`", why: "Sai: đó là phân tích **phải**, không phải phân tích trái." }
      ],
      answer: ["a"],
      explanation: "Suy dẫn trái dùng các luật lần lượt: `2, 3, 5, 1, 4, 6, 2, 4, 6, 4, 6` ⇒ `23514624646`."
    }, {
      type: "single",
      stem: "Dãy sản xuất của **suy dẫn phải** (chưa đảo ngược) cho `(a+a)*a` bắt đầu bằng 4 luật nào?",
      options: [
        { id: "a", text: "`2 3 4 6 …` (`E ⇒ T ⇒ F*T ⇒ F*F ⇒ F*a ⇒ …`)", why: "Đúng: suy dẫn phải mở rộng `T` bên phải dấu `*` thành `F` rồi `a` trước khi mở rộng `F` bên trái." },
        { id: "b", text: "`2 3 5 1 …`", why: "Sai: đó là 4 bước đầu của **suy dẫn trái** (mở rộng `F` bên trái trước)." },
        { id: "c", text: "`6 4 6 4 …`", why: "Sai: đó là đầu của **phân tích phải** (đã đảo ngược)." },
        { id: "d", text: "`1 2 4 6 …`", why: "Sai: nút gốc là `E → T` (luật `2`), không phải `E → T+E` (luật `1`)." }
      ],
      answer: ["a"],
      explanation: "Trong `F*T`, ký hiệu không kết thúc phải nhất là `T`, nên suy dẫn phải dùng `4` (`T → F`) rồi `6` (`F → a`) trước."
    }, {
      type: "single",
      stem: "Phân tích phải của `(a+a)*a` là dãy nào?",
      options: [
        { id: "a", text: "`64642156432`", why: "Đúng: nghịch đảo của dãy suy dẫn phải `2 3 4 6 5 1 2 4 6 4 6`." },
        { id: "b", text: "`64642641532`", why: "Sai: đây là đảo ngược của phân tích **trái** (`23514624646`), không phải phân tích phải." },
        { id: "c", text: "`23465124646`", why: "Sai: chưa đảo ngược dãy suy dẫn phải." },
        { id: "d", text: "`64641256432`", why: "Sai vị trí luật `1` và `2`: trong ngoặc `(T+E)`, mở rộng `E → T` (luật `2`) sau `E → T+E` (luật `1`), nên khi đảo ngược `2` đứng trước `1`." }
      ],
      answer: ["a"],
      explanation: "Suy dẫn phải là `2 3 4 6 5 1 2 4 6 4 6`; đảo ngược lại được phân tích phải `64642156432`."
    }],
    solution: "**1. Suy dẫn trái** (mỗi bước thay ký hiệu không kết thúc **trái nhất**):\n```\nE ⇒(2) T ⇒(3) F*T ⇒(5) (E)*T ⇒(1) (T+E)*T ⇒(4) (F+E)*T\n  ⇒(6) (a+E)*T ⇒(2) (a+T)*T ⇒(4) (a+F)*T ⇒(6) (a+a)*T\n  ⇒(4) (a+a)*F ⇒(6) (a+a)*a\n```\n→ **Phân tích trái:** `23514624646` (11 bước).\n\n**2. Suy dẫn phải** (mỗi bước thay ký hiệu không kết thúc **phải nhất**):\n```\nE ⇒(2) T ⇒(3) F*T ⇒(4) F*F ⇒(6) F*a ⇒(5) (E)*a\n  ⇒(1) (T+E)*a ⇒(2) (T+T)*a ⇒(4) (T+F)*a ⇒(6) (T+a)*a\n  ⇒(4) (F+a)*a ⇒(6) (a+a)*a\n```\nDãy suy dẫn phải: `2 3 4 6 5 1 2 4 6 4 6`.\nĐảo ngược → **Phân tích phải:** `64642156432` (11 bước).",
    explanation: "**Dễ mất điểm:** lấy phân tích trái đảo ngược làm phân tích phải. Đảo ngược phân tích trái được `64642641532`, khác phân tích phải `64642156432`. Phân tích phải là đảo ngược của dãy luật trong **suy dẫn phải**.",
    ref: "Bài 6 tr.4–5"
  }, {
    id: "ch6-tl2", type: "scenario", level: 3, essay: true, tags: ["hinh-trang", "quay-lui", "phan-tich-trai-phai"],
    stem: "**Tự luận 2 (Vết có lùi đầu đọc).** Cho văn phạm `GA`:\n```\n1. S₁ → A B     2. A₁ → a b     3. A₂ → a     4. B₁ → b c\n```\nGhi đầy đủ vết hình trạng `(s, i, α, β)` của giải thuật quay lui cho xâu `w = abc` (`n = 3`), ghi mã quy tắc ở từng bước chuyển và tính phân tích trái `h(γ)`.",
    lookup: ["ch06-8-quy-tac"],
    parts: [{
      type: "single",
      stem: "Toàn bộ vết cho `abc` gồm bao nhiêu hình trạng (tính cả hình trạng đầu và hình trạng cuối `t`), và có mấy bước lùi đầu đọc (`LUI`)?",
      options: [
        { id: "a", text: "16 hình trạng, 2 bước `LUI`", why: "Đúng: lùi 2 ký hiệu `b` rồi `a` sau khi `B₁ → bc` thất bại tại `i = 3`." },
        { id: "b", text: "14 hình trạng, 0 bước `LUI`", why: "Sai: quên 2 bước `LUI` trả `b`, `a` về `D₂`." },
        { id: "c", text: "15 hình trạng, 1 bước `LUI`", why: "Sai: mới lùi 1 ký hiệu, chưa trả hết vế phải `ab` của `A₁`." },
        { id: "d", text: "18 hình trạng, 3 bước `LUI`", why: "Sai: chỉ có 2 ký hiệu kết thúc `a`, `b` nằm trên đỉnh `D₁` phía trên `A₁`." }
      ],
      answer: ["a"],
      explanation: "Vết dài 16 hình trạng (15 bước chuyển), trong đó có 1 `SAI`, 1 `LEN` và 2 `LUI`."
    }, {
      type: "single",
      stem: "Hình trạng cuối cùng khi đoán nhận `abc` là gì?",
      options: [
        { id: "a", text: "`(t, 4, S₁A₂aB₁bc, ε)`", why: "Đúng: `i = n + 1 = 4`, `D₁ = S₁A₂aB₁bc`, `D₂ = ε`." },
        { id: "b", text: "`(t, 3, S₁A₂aB₁bc, ε)`", why: "Sai: với `n = 3`, đầu đọc cuối phải ở `i = n + 1 = 4`." },
        { id: "c", text: "`(t, 4, S₁A₁abB₁c, ε)`", why: "Sai: nhánh `A₁` đã bị loại bỏ khi quay lui." },
        { id: "d", text: "`(t, 4, S₁A₂aB₁bc, #)`", why: "Sai: bước `NHAN` lấy luôn `#` ra khỏi `D₂` để thành `ε` (tr.18, 21)." }
      ],
      answer: ["a"],
      explanation: "Sau khi khớp `a`, `b`, `c` bằng `S₁`, `A₂`, `B₁`, hình trạng đạt `(q, 4, S₁A₂aB₁bc, #)` rồi chuyển `NHAN` sang `(t, 4, S₁A₂aB₁bc, ε)`."
    }, {
      type: "single",
      stem: "Giá trị phân tích trái `h(S₁A₂aB₁bc)` bằng bao nhiêu?",
      options: [
        { id: "a", text: "`134`", why: "Đúng: `h(S₁) = 1`, `h(A₂) = 3`, `h(B₁) = 4`, các ký hiệu kết thúc `a, b, c` ánh xạ ra `ε`." },
        { id: "b", text: "`121`", why: "Sai: đã lấy chỉ số cục bộ `1, 2, 1` thay vì số hiệu toàn cục `1, 3, 4`." },
        { id: "c", text: "`124`", why: "Sai: số hiệu của `A₂ → a` là `3` (luật `2` là `A₁ → ab`)." },
        { id: "d", text: "`134abc`", why: "Sai: theo trang 22, `h(a) = ε` với mọi ký hiệu kết thúc." }
      ],
      answer: ["a"],
      explanation: "Kiểm tra lại bằng suy dẫn trái: `S ⇒(1) AB ⇒(3) aB ⇒(4) abc` — khớp đúng `134`."
    }],
    solution: "Hình trạng `(s, i, D1, D2)`: `s` là trạng thái (`q` bình thường, `b` quay lui, `t` kết thúc), `i` là vị trí đầu đọc, `D1` là phần đã phân tích, `D2` là phần còn phải khớp. Mã quy tắc: `MR` mở rộng, `KHOP` khớp ký hiệu, `SAI` không khớp, `LUI` lùi đầu đọc, `THU` thử lựa chọn kế tiếp, `LEN` hết lựa chọn nên trả lại ký hiệu, `NHAN` thành công.\n\n```\nSTT | Quy tắc | Hình trạng (s, i, D1, D2)\n  0 |         | (q, 1, ε, S#)\n  1 | MR      | (q, 1, S₁, AB#)\n  2 | MR      | (q, 1, S₁A₁, abB#)\n  3 | KHOP    | (q, 2, S₁A₁a, bB#)\n  4 | KHOP    | (q, 3, S₁A₁ab, B#)\n  5 | MR      | (q, 3, S₁A₁abB₁, bc#)\n  6 | SAI     | (b, 3, S₁A₁abB₁, bc#)        [b ≠ c ở i=3]\n  7 | LEN     | (b, 3, S₁A₁ab, B#)           [B hết lựa chọn]\n  8 | LUI     | (b, 2, S₁A₁a, bB#)           [lùi đầu đọc 3→2]\n  9 | LUI     | (b, 1, S₁A₁, abB#)           [lùi đầu đọc 2→1]\n 10 | THU     | (q, 1, S₁A₂, aB#)            [thử A₂ → a]\n 11 | KHOP    | (q, 2, S₁A₂a, B#)\n 12 | MR      | (q, 2, S₁A₂aB₁, bc#)\n 13 | KHOP    | (q, 3, S₁A₂aB₁b, c#)\n 14 | KHOP    | (q, 4, S₁A₂aB₁bc, #)\n 15 | NHAN    | (t, 4, S₁A₂aB₁bc, ε)\n```\n**Tính `h`:** `h(S₁A₂aB₁bc) = h(S₁)h(A₂)h(B₁) = 134`.\n**Kiểm bằng suy dẫn trái:** `S ⇒(1) AB ⇒(3) aB ⇒(4) abc` (khớp).\n\nVậy `abc ∈ L(GA)`, phân tích trái là `134`.",
    explanation: "**Dễ mất điểm:** ở bước 8–9 quên giảm `i` khi lùi qua ký hiệu kết thúc; bỏ qua bước `LEN` khi `B` hết lựa chọn; tính cả ký hiệu kết thúc vào `h`.",
    ref: "Bài 6 tr.17–22"
  }, {
    id: "ch6-tl3", type: "scenario", level: 3, essay: true, tags: ["hinh-trang", "quay-lui", "phan-tich-trai-phai"],
    stem: "**Tự luận 3 (Vết kết hợp `LUI`, `THU`, `LEN`).** Cho văn phạm danh sách `GL`:\n```\n1. L₁ → E , L     2. L₂ → E     3. E₁ → i     4. E₂ → ( L )\n```\nGhi đầy đủ vết hình trạng quay lui cho xâu `w = i,i` (`n = 3`), tính phân tích trái `h(γ)` và kiểm chứng lại bằng suy dẫn trái.",
    lookup: ["ch06-8-quy-tac"],
    parts: [{
      type: "single",
      stem: "Sau khi khớp xong `i` đầu và `,`, đến `i = 3` giải thuật thử `L₁ → E,L` rồi `E₁ → i`, khớp được `i` thứ hai và đạt `(q, 4, L₁E₁i,L₁E₁i, ,L#)`. Vì sao bước kế tiếp phải chuyển sang `b` (`SAI`)?",
      options: [
        { id: "a", text: "Vì đầu đọc đã ở `i = 4 = n + 1` (chỉ `$`) nhưng đỉnh `D₂` vẫn còn dấu `,` chưa khớp", why: "Đúng: hết xâu vào mà đỉnh `D₂` là ký hiệu kết thúc `,` ≠ `$` → `SAI`." },
        { id: "b", text: "Vì `L` bị đệ quy trái", why: "Sai: `L → E,L` mở rộng `E` trước, không đệ quy trái." },
        { id: "c", text: "Vì xâu `i,i` không thuộc ngôn ngữ `L(GL)`", why: "Sai: `i,i ∈ L(GL)` (`L ⇒ E,L ⇒ i,L ⇒ i,E ⇒ i,i`)." },
        { id: "d", text: "Vì `E₁` là lựa chọn cuối của `E`", why: "Sai: `E` vẫn còn `E₂ → (L)` (sẽ được thử rồi thất bại ở bước 10–11 trước khi `LEN` về `L₁`)." }
      ],
      answer: ["a"],
      explanation: "Tại bước 8, đầu đọc đã tới `$` (`i = 4`) trong khi `D₂` cần thêm `,L#`, nên gặp `SAI`."
    }, {
      type: "single",
      stem: "Từ hình trạng `(b, 4, L₁E₁i,L₁E₁i, ,L#)`, trước khi chuyển sang nhánh đúng `L₂ → E`, giải thuật phải đi qua những bước nào?",
      options: [
        { id: "a", text: "`LUI` (lùi `i` về `3`) → `THU` (`E₂ → (L)`) → `SAI` (`(` ≠ `i`) → `LEN` (`E` hết lựa chọn) → `THU` (`L₂ → E`)", why: "Đúng: phải thử nốt `E₂ → (L)` trước khi bỏ `E` và lùi lên đổi `L₁` thành `L₂`." },
        { id: "b", text: "`LUI` → đổi thẳng `L₁` thành `L₂` mà không thử `E₂`", why: "Sai: `E₁` nằm trên `L₁` trong `D₁` và `E` vẫn còn lựa chọn `E₂`, giải thuật buộc phải thử `E₂` trước." },
        { id: "c", text: "Đổi thẳng `L₁` thành `L₂` tại `i = 4` mà không lùi đầu đọc", why: "Sai: quên lùi ký hiệu `i` ở vị trí 3." },
        { id: "d", text: "Lùi hết về `i = 1` rồi mới thử `L₂`", why: "Sai: chỉ lùi tới quyết định `L₁` thứ hai ở `i = 3`, giữ nguyên tiền tố `i,` đã khớp." }
      ],
      answer: ["a"],
      explanation: "Các bước 9–13 là: `LUI`, `THU(E₂)`, `SAI`, `LEN(E)`, `THU(L₂)` — đây là ví dụ điển hình kết hợp cả ba quy tắc quay lui `LUI`, `THU`, `LEN`."
    }, {
      type: "single",
      stem: "Tổng số hình trạng và phân tích trái `h(γ)` của `i,i` là bao nhiêu?",
      options: [
        { id: "a", text: "17 hình trạng; `h(L₁E₁i,L₂E₁i) = 1323`", why: "Đúng: `h(L₁) = 1`, `h(E₁) = 3`, `h(L₂) = 2`, `h(E₁) = 3` ⇒ `1323`." },
        { id: "b", text: "17 hình trạng; `h = 1121`", why: "Sai: nhầm chỉ số cục bộ (`E₁` có số hiệu toàn cục là `3`, không phải `1`)." },
        { id: "c", text: "15 hình trạng; `h = 1323`", why: "Sai: quên 2 bước thử nhánh `E₂ → (L)` (`THU` và `SAI`)." },
        { id: "d", text: "17 hình trạng; `h = 1313`", why: "Sai: `L` thứ hai dùng luật `2` (`L₂ → E`), không phải luật `1`." }
      ],
      answer: ["a"],
      explanation: "Vết gồm 17 hình trạng (16 bước chuyển), kết thúc ở `(t, 4, L₁E₁i,L₂E₁i, ε)` với `h = 1323`."
    }],
    solution: "Hình trạng `(s, i, D1, D2)`: `s` là trạng thái (`q` bình thường, `b` quay lui, `t` kết thúc), `i` là vị trí đầu đọc, `D1` là phần đã phân tích, `D2` là phần còn phải khớp. Mã quy tắc: `MR` mở rộng, `KHOP` khớp ký hiệu, `SAI` không khớp, `LUI` lùi đầu đọc, `THU` thử lựa chọn kế tiếp, `LEN` hết lựa chọn nên trả lại ký hiệu, `NHAN` thành công.\n\n(Lưu ý: dấu `,` nằm bên trong `D₁` và `D₂` là ký hiệu kết thúc của văn phạm `GL`; cột ngăn cách giữa `D₁` và `D₂` viết bằng ` | ` cho dễ nhìn.)\n```\nSTT | Quy tắc | (s, i | D1          | D2)\n  0 |         | (q, 1 | ε           | L#)\n  1 | MR      | (q, 1 | L₁          | E,L#)\n  2 | MR      | (q, 1 | L₁E₁        | i,L#)\n  3 | KHOP    | (q, 2 | L₁E₁i       | ,L#)\n  4 | KHOP    | (q, 3 | L₁E₁i,      | L#)\n  5 | MR      | (q, 3 | L₁E₁i,L₁    | E,L#)\n  6 | MR      | (q, 3 | L₁E₁i,L₁E₁  | i,L#)\n  7 | KHOP    | (q, 4 | L₁E₁i,L₁E₁i | ,L#)\n  8 | SAI     | (b, 4 | L₁E₁i,L₁E₁i | ,L#)      [i=4 hết xâu, còn ,]\n  9 | LUI     | (b, 3 | L₁E₁i,L₁E₁  | i,L#)     [lùi i: 4→3]\n 10 | THU     | (q, 3 | L₁E₁i,L₁E₂  | (L),L#)   [thử E₂ → (L)]\n 11 | SAI     | (b, 3 | L₁E₁i,L₁E₂  | (L),L#)   [( ≠ i ở i=3]\n 12 | LEN     | (b, 3 | L₁E₁i,L₁    | E,L#)     [E hết lựa chọn]\n 13 | THU     | (q, 3 | L₁E₁i,L₂    | E#)       [thử L₂ → E]\n 14 | MR      | (q, 3 | L₁E₁i,L₂E₁  | i#)\n 15 | KHOP    | (q, 4 | L₁E₁i,L₂E₁i | #)\n 16 | NHAN    | (t, 4 | L₁E₁i,L₂E₁i | ε)\n```\n**Tính `h`:** `h(L₁E₁i,L₂E₁i) = h(L₁)h(E₁)h(L₂)h(E₁) = 1323`.\n**Kiểm bằng suy dẫn trái:** `L ⇒(1) E,L ⇒(3) i,L ⇒(2) i,E ⇒(3) i,i` (khớp đúng `1323`).\n\nVậy `i,i ∈ L(GL)`, phân tích trái là `1323`.",
    explanation: "**Dễ mất điểm:** ở bước 7–8 coi như thành công dù `D2` còn dấu `,`; sau khi `E` hết lựa chọn lại quay về `L₁E₁` đầu tiên thay vì thử `L₂` ở tầng gần nhất.",
    ref: "Bài 6 tr.17–22"
  }]
});

/* Đề nâng cao: design/ch06-nang-cao.md (đã duyệt 22/12/2026).
   Kiểm chứng: web/tools/check-ch06-nang-cao.js. */
DATA.add({
  id: 6,
  questions: [
  {
    id: "ch6-q25", type: "single", level: 3, adv: true, tags: ["quay-lui"],
    stem: "Cho văn phạm và xâu vào `w = cabd`:\n```\n1. S → c A d\n2. A → a\n3. A → a b\n```\nGiải thuật quay lui của slide (vế phải thử theo thứ tự đánh số) cho kết quả gì? (`h` là dãy số hiệu các sản xuất của phân tích trái, theo thứ tự áp dụng.)",
    options: [
      { id: "a", text: "Đoán nhận, `h = 13`", why: "Đúng: thử `A → a`, khớp `a` rồi lệch `d ≠ b`; `LUI` lùi đầu đọc, `THU` sang `A → ab`, sau đó khớp hết." },
      { id: "b", text: "Báo sai cú pháp, vì `A → a` đã khớp nên `A` không được thử lại", why: "Sai: đó là quay lui cục bộ. Giải thuật của slide lưu lựa chọn của `A` trong `D₁` nên quay lại được." },
      { id: "c", text: "Đoán nhận, `h = 12`", why: "Sai: `h` chỉ ghi các lựa chọn còn lại trong `D₁`; lựa chọn `A → a` đã bị thay bằng `A → ab` (số 3)." },
      { id: "d", text: "Chỉ đoán nhận được nếu viết `A → a b` trước `A → a`", why: "Sai: đổi thứ tự chỉ làm số bước ít đi, không đổi việc đoán nhận." }
    ],
    answer: ["a"],
    explanation: "`(q,3,S₁cA₁a, d#)` gặp `b` → `b`; lùi `a`, đổi sang `A → ab`, khớp `a`, `b`, `d`. `h = 13`.\n\nTheo dạng câu hỏi trên comp.compilers 94-10-151 (với bộ phân tích đệ quy xuống không quay lại hàm đã trả về, xâu này bị từ chối).",
    ref: "Bài 6 tr.9, 22"
  }, {
    id: "ch6-q26", type: "scenario", level: 4, adv: true, ext: "part", tags: ["quay-lui", "quay-lui-cuc-bo"],
    stem: "Cho văn phạm:\n```\n1. S → a S a\n2. S → a a\n```",
    parts: [{
      type: "single",
      stem: "Chạy giải thuật quay lui của slide với xâu `aaaaaa`. Kết quả? (`h` là dãy số hiệu các sản xuất của phân tích trái, theo thứ tự áp dụng.)",
      options: [
        { id: "a", text: "Đoán nhận, `h = 112`", why: "Đúng: hai lần dùng `S → aSa` rồi `S → aa`." },
        { id: "b", text: "Báo sai cú pháp", why: "Sai: `aaaaaa ∈ L(G)` và giải thuật thử đủ mọi lựa chọn." },
        { id: "c", text: "Đoán nhận, `h = 111`", why: "Sai: lựa chọn trong cùng phải là `S → aa` (số 2)." },
        { id: "d", text: "Lặp vô hạn", why: "Sai: văn phạm không đệ quy trái nên giải thuật dừng." }
      ],
      answer: ["a"],
      explanation: "Giải thuật đi sâu bằng `S → aSa`, rồi quay lui đổi sang `S → aa` ở đúng tầng cho đến khi khớp hết 6 ký hiệu."
    }, {
      type: "multi", partial: true,
      ext: true, stem: "Xét một bộ phân tích khác: mỗi ký hiệu không kết thúc là một hàm; hàm thử các vế phải theo thứ tự, **trả về ngay** ở vế đầu tiên khớp, và nơi gọi **không được** yêu cầu hàm đó thử vế khác. Với những `n` nào dưới đây, xâu `aⁿ` được đoán nhận (đọc hết xâu)?",
      options: [
        { id: "a", text: "`n = 2`", why: "Đúng: `aSa` thất bại, `aa` khớp." },
        { id: "b", text: "`n = 3`", why: "Sai: mọi xâu sinh ra đều có độ dài chẵn." },
        { id: "c", text: "`n = 4`", why: "Đúng: `a` + `S` (khớp `aa`) + `a`." },
        { id: "d", text: "`n = 6`", why: "Sai: lời gọi ngoài cùng chỉ khớp được 4 ký hiệu, vì lời gọi bên trong (trên 5 ký hiệu còn lại) trả về sau 2 ký hiệu và không được thử lại." },
        { id: "e", text: "`n = 8`", why: "Đúng: các lời gọi bên trong tình cờ trả về đúng độ dài cần." },
        { id: "f", text: "`n = 10`", why: "Sai: bộ này chỉ nhận độ dài là lũy thừa của 2 (2, 4, 8, 16, …)." }
      ],
      answer: ["a", "c", "e"],
      explanation: "Mở rộng ngoài slide. Bộ cục bộ chỉ nhận `aⁿ` với `n = 2ᵏ`, trong khi ngôn ngữ của văn phạm là mọi độ dài chẵn từ 2."
    }, {
      type: "single",
      stem: "Phát biểu nào nói đúng về khả năng thử lại của hai bộ phân tích?",
      options: [
        { id: "a", text: "Giải thuật của slide lưu mọi lựa chọn trong `D₁` nên quay lại được cả ký hiệu không kết thúc đã khớp xong; bộ cục bộ thì không", why: "Đúng: đó là khác biệt duy nhất làm hai bộ cho kết quả khác nhau." },
        { id: "b", text: "Bộ cục bộ không bao giờ lùi đầu đọc", why: "Sai: khi một vế phải thất bại giữa chừng, nó vẫn quay về vị trí đầu để thử vế kế." },
        { id: "c", text: "Hai bộ đánh số sản xuất khác nhau", why: "Sai: cách đánh số không ảnh hưởng việc đoán nhận." },
        { id: "d", text: "Văn phạm này nhập nhằng nên hai bộ chọn hai cây khác nhau", why: "Sai: mỗi `aⁿ` (n chẵn) chỉ có một cây." }
      ],
      answer: ["a"],
      explanation: "Theo dạng bài tập trong Dragon Book về `S → aSa | aa` (mở rộng ngoài slide)."
    }],
    explanation: "Quay lui đầy đủ (slide) đoán nhận đúng ngôn ngữ của văn phạm không đệ quy trái; quay lui cục bộ thì không bảo đảm điều đó.",
    ref: "Bài 6 tr.9, 15, 22"
  }, {
    id: "ch6-q27", type: "cloze", level: 3, adv: true, tags: ["hinh-trang", "bat-bien"],
    stem: "Cho văn phạm `H` và xâu vào `w = abdc`:\n```\n1. S → a T b\n2. S → a T c\n3. T → b T\n4. T → d\n```\nMột hình trạng `q` trong vết có `D₁ = S₂aT₁bT₂`. Điền phần còn lại. Ở dòng cuối, giả sử từ đó giải thuật thành công mà không lùi qua hình trạng này.",
    code: "i  = {{b1}}\nD2 = {{b2}}\nh  = {{b3}}",
    blanks: [
      { id: "b1", choices: ["2", "3", "4"], answer: "3" },
      { id: "b2", choices: ["db#", "dc#", "Tc#"], answer: "dc#" },
      { id: "b3", choices: ["134", "23", "234"], answer: "234" }
    ],
    explanation: "- `D₁` có 2 ký hiệu kết thúc (`a`, `b`) nên `i = 3`.\n- Dạng câu trái: `S ⇒(2) aTc ⇒(3) abTc ⇒(4) abdc`. Bỏ phần đã khớp `ab`, còn `dc`, nên `D₂ = dc#`.\n- `h(S₂aT₁bT₂) = 2, 3, 4` → `234`.",
    ref: "Bài 6 tr.15, 17, 22"
  }, {
    id: "ch6-q28", type: "multi", level: 4, adv: true, partial: true, tags: ["hinh-trang", "quay-lui"],
    stem: "Cho văn phạm và xâu vào `w = abbdc`:\n```\n1. S → a T b\n2. S → a T c\n3. T → b T\n4. T → d\n```\nChọn **tất cả** hình trạng **có** xuất hiện trong vết của giải thuật quay lui.",
    options: [
      { id: "a", text: "`(b, 5, S₁aT₁bT₁bT₂d, b#)`", why: "Có: dưới `S₁`, đã khớp `abbd` rồi lệch `c ≠ b`." },
      { id: "b", text: "`(q, 3, S₂aT₁bT₂, dc#)`", why: "Không: dưới `S₂`, ở vị trí 3 lựa chọn `T₁` thành công nên `T₂` không được thử ở đó." },
      { id: "c", text: "`(b, 2, S₁a, Tb#)`", why: "Có: sau khi mọi lựa chọn của `T` ở vị trí 2 thất bại (`LEN`)." },
      { id: "d", text: "`(q, 4, S₁aT₁bT₁bT₂, bTb#)`", why: "Không: đã đổi sang `T₂` thì `D₂` phải là `db#`." },
      { id: "e", text: "`(q, 4, S₂aT₁bT₁b, Tc#)`", why: "Có: trên đường thành công, ngay trước khi mở rộng `T` lần thứ ba." },
      { id: "f", text: "`(q, 1, S₂, aTb#)`", why: "Không: `aTb` là vế phải của `S₁`; với `S₂`, `D₂ = aTc#`." }
    ],
    answer: ["a", "c", "e"],
    explanation: "Giải thuật thử hết nhánh `S → aTb` (thất bại ở ký hiệu cuối), lùi về vị trí 1, rồi thành công với `S → aTc`: 35 hình trạng, `h = 2334`.",
    ref: "Bài 6 tr.17–21"
  }, {
    id: "ch6-q29", type: "multi", level: 4, adv: true, partial: true, tags: ["hinh-trang", "bat-bien"],
    stem: "Ở mọi hình trạng trạng thái `q` hoặc `b` của một vết bất kỳ, phát biểu nào **luôn đúng**?",
    options: [
      { id: "a", text: "Các ký hiệu kết thúc trong `D₁`, đọc từ đáy, là đúng `i − 1` ký hiệu đầu của `w`", why: "Đúng: chỉ `KHOP` thêm và chỉ `LUI` bớt một ký hiệu kết thúc, đồng thời đổi `i` một đơn vị." },
      { id: "b", text: "Số phần tử của `D₁` bằng `i − 1`", why: "Sai: `D₁` còn chứa các lựa chọn `Aⱼ`." },
      { id: "c", text: "Ghép các ký hiệu kết thúc trong `D₁` với `D₂` (bỏ `#`) được một dạng câu trái", why: "Đúng: đó là ý nghĩa của `D₂` (tr.15)." },
      { id: "d", text: "Đỉnh `D₂` luôn là ký hiệu không kết thúc hoặc `#`", why: "Sai: đỉnh `D₂` thường là ký hiệu kết thúc đang chờ khớp." },
      { id: "e", text: "`h(D₁)` là dãy sản xuất của một suy dẫn trái ra dạng câu trái đó", why: "Đúng: các `Aⱼ` trong `D₁` chính là các sản xuất đang được áp dụng, theo thứ tự trái nhất." },
      { id: "f", text: "Ở trạng thái `b`, `D₁` không còn ký hiệu kết thúc nào", why: "Sai: ở `b`, các ký hiệu đã khớp vẫn nằm trong `D₁` cho tới khi được `LUI` từng cái." }
    ],
    answer: ["a", "c", "e"],
    explanation: "Ba bất biến: `i − 1` bằng số ký hiệu đã khớp; phần đã khớp nối với `D₂` là dạng câu trái; `h(D₁)` sinh ra dạng câu đó. Dùng chúng để tự kiểm một vết viết tay.",
    ref: "Bài 6 tr.15, 17"
  }, {
    id: "ch6-q30", type: "single", level: 3, adv: true, tags: ["nhap-nhang", "phan-tich-trai-phai", "epsilon"],
    stem: "Cho văn phạm và xâu vào `w = abab`:\n```\n1. S → a S b S\n2. S → b S a S\n3. S → ε\n```\nGiải thuật quay lui (vế phải thử theo thứ tự đánh số) trả về `h` nào? (`h` là dãy số hiệu các sản xuất của phân tích trái, theo thứ tự áp dụng.)",
    options: [
      { id: "a", text: "`12333`", why: "Đúng: cây đầu tiên tìm được cho `S` thứ nhất dùng `bSaS`." },
      { id: "b", text: "`13133`", why: "Sai: đây là phân tích trái của cây còn lại; giải thuật thử `S → bSaS` trước `S → ε` nên không tới cây này trước." },
      { id: "c", text: "`12313`", why: "Sai: dãy này không sinh ra `abab`." },
      { id: "d", text: "Cả `12333` và `13133`, vì xâu có hai cây", why: "Sai: giải thuật dừng ở cây đầu tiên." }
    ],
    answer: ["a"],
    explanation: "Sau `S → aSbS` và khớp `a`, ở `b` giải thuật thử `S₁` (lệch), rồi `S₂ → bSaS` trước `S → ε`, và nhánh này đi được tới cuối: `h = 12333`.",
    ref: "Bài 6 tr.4, 8, 22"
  }, {
    id: "ch6-q31", type: "multi", level: 4, adv: true, partial: true, tags: ["de-quy", "quay-lui", "epsilon"],
    stem: "Vế phải được thử theo thứ tự viết. Văn phạm nào **có ít nhất một xâu vào** làm giải thuật quay lui **không dừng**?",
    options: [
      { id: "a", text: "`S → aSb | aS | ε`", why: "Dừng: mọi lần mở rộng đệ quy đều phải khớp thêm một `a` trước." },
      { id: "b", text: "`S → A | a` và `A → S | b`", why: "Không dừng: `S ⇒ A ⇒ S`, mở rộng mãi mà không đọc ký hiệu nào." },
      { id: "c", text: "`S → (S)S | ε`", why: "Dừng: trước mỗi lần đệ quy phải khớp `(` hoặc `)`." },
      { id: "d", text: "`S → AB`, `A → ε`, `B → Sb | c`", why: "Không dừng: `S ⇒ AB ⇒ B ⇒ Sb`, đệ quy trái ẩn sau `A → ε`." },
      { id: "e", text: "`S → aSS | b`", why: "Dừng: vế đệ quy bắt đầu bằng `a`." }
    ],
    answer: ["b", "d"],
    explanation: "Giải thuật không dừng khi có `A ⇒⁺ Aα` trên đường thử, kể cả qua sản xuất đơn hoặc qua ký hiệu sinh `ε`.",
    ref: "Bài 6 tr.10, 14"
  }, {
    id: "ch6-q32", type: "scenario", level: 4, adv: true, ext: "part", tags: ["quay-lui", "hinh-trang"],
    stem: "Cho văn phạm và xâu sai `w = i=v+;`:\n```\n1. S → i = E ;\n2. E → v + E\n3. E → v\n```",
    parts: [{
      type: "single",
      stem: "Khi giải thuật báo sai, đầu đọc `i` bằng bao nhiêu?",
      options: [
        { id: "a", text: "`1`", why: "Đúng: phải quay lui hết về `S` ở vị trí đầu rồi mới kết luận." },
        { id: "b", text: "`3`", why: "Sai: đó là nơi `E` bắt đầu; giải thuật còn lùi tiếp." },
        { id: "c", text: "`5`", why: "Sai: đó là nơi lỗi thật lộ ra, không phải nơi giải thuật dừng." },
        { id: "d", text: "`6`", why: "Sai: không bao giờ khớp được tới vị trí 6." }
      ],
      answer: ["a"],
      explanation: "Hết lựa chọn của `E` thì lùi tiếp qua `=` và `i`, tới `S` không còn lựa chọn khác."
    }, {
      type: "single",
      stem: "Giá trị `i` **lớn nhất** mà giải thuật từng ở trạng thái `b` là bao nhiêu?",
      options: [
        { id: "a", text: "`5`", why: "Đúng: sau `i=v+`, ở vị trí 5 gặp `;` trong khi cần `v`." },
        { id: "b", text: "`3`", why: "Sai: đã khớp được `v` và `+`." },
        { id: "c", text: "`4`", why: "Sai: `+` ở vị trí 4 khớp được, lỗi xảy ra sau đó." },
        { id: "d", text: "`6`", why: "Sai: `;` ở vị trí 5 không bao giờ được khớp." }
      ],
      answer: ["a"],
      explanation: "Vết có 21 hình trạng; chỗ tiến xa nhất là `i = 5`, đúng vị trí thiếu `v`."
    }, {
      type: "single",
      ext: true, stem: "Muốn vẫn quay lui mà báo lỗi gần đúng chỗ, nên làm gì?",
      options: [
        { id: "a", text: "Ghi lại `i` lớn nhất từng gặp lỗi khớp, khi thất bại thì báo ở đó", why: "Đúng: vị trí xa nhất đã tới thường là chỗ sai." },
        { id: "b", text: "Báo lỗi ngay ở lần `SAI` đầu tiên", why: "Sai: `SAI` là chuyện bình thường khi thử nhánh; xâu đúng cũng bị báo lỗi." },
        { id: "c", text: "Báo ở giá trị `i` lúc giải thuật dừng", why: "Sai: khi dừng, `i` luôn là 1." },
        { id: "d", text: "Đổi thứ tự hai vế của `E`", why: "Sai: đổi thứ tự không làm giải thuật dừng ở vị trí khác." }
      ],
      answer: ["a"],
      explanation: "Mở rộng ngoài slide. Kỹ thuật “lỗi xa nhất” là cách làm gần đúng, không bảo đảm luôn chỉ đúng nguyên nhân."
    }],
    explanation: "Slide nhận xét quay lui không thông báo lỗi chi tiết: nơi dừng (`i = 1`) không phải nơi sai.",
    ref: "Bài 6 tr.29"
  }, {
    id: "ch6-q33", type: "multi", level: 4, adv: true, partial: true, tags: ["epsilon", "quay-lui", "do-phuc-tap"],
    stem: "Hai cách xếp thứ tự vế phải:\n```\nP:  1. S → A b   2. A → ε     3. A → a A\nQ:  1. S → A b   2. A → a A   3. A → ε\n```\nĐếm mọi hình trạng kể cả hình trạng đầu; với xâu sai, đếm tới hình trạng `b` cuối cùng. Chọn các phát biểu **đúng**.",
    options: [
      { id: "a", text: "Với `aab`, `Q` tốn ít hình trạng hơn `P`", why: "Đúng: `Q` 11, `P` 13." },
      { id: "b", text: "Với `aab`, hai bên tốn bằng nhau", why: "Sai: `P` thử `ε` trước ở mỗi tầng rồi phải quay lại, tốn 13 so với 11." },
      { id: "c", text: "Với `b`, `P` tốn ít hình trạng hơn `Q`", why: "Đúng: `P` 5, `Q` 7." },
      { id: "d", text: "Với `aa`, hai bên tốn bằng nhau", why: "Đúng: đều 19, vì xâu sai buộc thử hết mọi nhánh." },
      { id: "e", text: "`Q` luôn tốn ít hơn `P` vì vế `ε` được thử sau cùng", why: "Sai: với `b`, `Q` tốn nhiều hơn." }
    ],
    answer: ["a", "c", "d"],
    explanation: "Thứ tự tốt phụ thuộc xâu vào. Với xâu sai, giải thuật thử hết mọi nhánh nên thứ tự không đổi tổng số bước ở ví dụ này.",
    ref: "Bài 6 tr.8, 22"
  }, {
    id: "ch6-q34", type: "table", level: 4, adv: true, mode: "text", tags: ["quay-lui", "do-phuc-tap"],
    stem: "`F` là `N` sau khi đặt nhân tử chung:\n```\nN:  1. S → a b c d   2. S → a b c e\nF:  1. S → a b c T   2. T → d   3. T → e\n```\nĐiền **số hình trạng** khi chạy giải thuật quay lui (kể cả hình trạng đầu và hình trạng `t`).",
    corner: "Xâu", cols: ["N", "F"],
    rows: ["abce", "abcd"],
    answer: { "0|0": "15", "0|1": "10", "1|0": "7", "1|1": "8" },
    explanation: "- `abce`: `N` khớp `abc`, lệch ở `d`, lùi ba ký hiệu rồi đọc lại (15). `F` chỉ quay lui ở `T` (10).\n- `abcd`: `N` đúng ngay (7). `F` thêm một bước mở rộng `T` (8).\n\nĐặt nhân tử chung bỏ việc đọc lại `abc`, nhưng không phải xâu nào cũng nhanh hơn.",
    ref: "Bài 6 tr.9, 29"
  }, {
    id: "ch6-tl4", type: "scenario", level: 3, adv: true, essay: true, tags: ["hinh-trang", "quay-lui", "epsilon"],
    stem: "**Tự luận 4.** Cho văn phạm:\n```\n1. S → A c\n2. A → a A b\n3. A → a\n4. A → ε\n```\nGhi đầy đủ vết hình trạng của giải thuật quay lui cho xâu `aabc`, ghi mã quy tắc từng bước, tính `h` và kiểm lại bằng suy dẫn trái. Làm ra giấy trước, rồi trả lời các điểm kiểm tra.",
    lookup: ["ch06-8-quy-tac"],
    parts: [{
      type: "single",
      stem: "Lần đầu khớp được `b`, hình trạng ngay sau đó là gì?",
      options: [
        { id: "a", text: "`(q, 4, S₁A₁aA₁aA₃b, bc#)`", why: "Đúng: `A` thứ ba dùng `ε`, khớp `b` ở vị trí 3." },
        { id: "b", text: "`(q, 4, S₁A₁aA₂ab, c#)`", why: "Sai: đây là hình trạng trên đường thành công, xảy ra sau đó." },
        { id: "c", text: "`(q, 4, S₁A₁aA₁aεb, bc#)`", why: "Sai: `D₁` ghi lựa chọn `A₃`, không ghi ký hiệu `ε`." },
        { id: "d", text: "`(q, 3, S₁A₁aA₁aA₃b, bc#)`", why: "Sai: khớp xong `b` thì đầu đọc đã sang 4." }
      ],
      answer: ["a"],
      explanation: "Sau đó `b ≠ c` nên phải quay lui."
    }, {
      type: "single",
      stem: "Kể từ lần `SAI` đầu tiên xảy ra tại `i = 4`, giải thuật dùng những quy tắc nào cho tới bước `THU` kế tiếp (kể cả `THU`)?",
      options: [
        { id: "a", text: "`LUI`, `LEN`, `LUI`, `THU`", why: "Đúng: lùi `b`, bỏ `A` trong cùng, lùi `a`, đổi tầng giữa." },
        { id: "b", text: "`LEN`, `LUI`, `LEN`, `THU`", why: "Sai: đỉnh `D₁` lúc đầu là `b` nên phải `LUI` trước." },
        { id: "c", text: "`LUI`, `THU`", why: "Sai: `A₃` là lựa chọn cuối nên không `THU` được ở tầng trong cùng." },
        { id: "d", text: "`LUI`, `LEN`, `THU`", why: "Sai: còn chữ `a` nằm trên `A₁` của tầng giữa, phải `LUI` nốt." }
      ],
      answer: ["a"],
      explanation: "Các bước 12–16 của vết."
    }, {
      type: "single",
      stem: "Kết quả cuối cùng là gì?",
      options: [
        { id: "a", text: "21 hình trạng, `h = 123`", why: "Đúng." },
        { id: "b", text: "21 hình trạng, `h = 1223`", why: "Sai: tầng giữa đã đổi từ `aAb` sang `a`." },
        { id: "c", text: "17 hình trạng, `h = 123`", why: "Sai: `h` đúng nhưng vết còn thiếu các bước quay lui." },
        { id: "d", text: "17 hình trạng, `h = 1223`", why: "Sai: bỏ sót phần quay lui nên tầng giữa vẫn dùng `aAb`." }
      ],
      answer: ["a"],
      explanation: "`S ⇒(1) Ac ⇒(2) aAbc ⇒(3) aabc`."
    }],
    solution: "Hình trạng `(s, i, D1, D2)`: `s` là trạng thái (`q` bình thường, `b` quay lui, `t` kết thúc), `i` là vị trí đầu đọc, `D1` là phần đã phân tích, `D2` là phần còn phải khớp. `S1` là lựa chọn duy nhất của `S`; `A1`, `A2`, `A3` lần lượt là `A → a A b`, `A → a`, `A → ε`. Mã quy tắc: `MR` mở rộng, `KHOP` khớp, `SAI` không khớp, `LUI` lùi đầu đọc, `THU` thử lựa chọn kế tiếp, `LEN` hết lựa chọn, `NHAN` thành công.\n\n```\nSTT | Quy tắc | Hình trạng\n  0 |         | (q,1, ε, S#)\n  1 | MR      | (q,1, S1, Ac#)\n  2 | MR      | (q,1, S1A1, aAbc#)\n  3 | KHOP    | (q,2, S1A1a, Abc#)\n  4 | MR      | (q,2, S1A1aA1, aAbbc#)\n  5 | KHOP    | (q,3, S1A1aA1a, Abbc#)\n  6 | MR      | (q,3, S1A1aA1aA1, aAbbbc#)\n  7 | SAI     | (b,3, S1A1aA1aA1, aAbbbc#)\n  8 | THU     | (q,3, S1A1aA1aA2, abbc#)\n  9 | SAI     | (b,3, S1A1aA1aA2, abbc#)\n 10 | THU     | (q,3, S1A1aA1aA3, bbc#)\n 11 | KHOP    | (q,4, S1A1aA1aA3b, bc#)\n 12 | SAI     | (b,4, S1A1aA1aA3b, bc#)\n 13 | LUI     | (b,3, S1A1aA1aA3, bbc#)\n 14 | LEN     | (b,3, S1A1aA1a, Abbc#)\n 15 | LUI     | (b,2, S1A1aA1, aAbbc#)\n 16 | THU     | (q,2, S1A1aA2, abc#)\n 17 | KHOP    | (q,3, S1A1aA2a, bc#)\n 18 | KHOP    | (q,4, S1A1aA2ab, c#)\n 19 | KHOP    | (q,5, S1A1aA2abc, #)\n 20 | NHAN    | (t,5, S1A1aA2abc, ε)\n```\n**Tính `h`:** `h(S1A1aA2abc) = h(S1)h(A1)h(A2) = 123`.\n\n**Kiểm bằng suy dẫn trái:** `S ⇒(1) Ac ⇒(2) aAbc ⇒(3) aabc`, đúng xâu vào và đúng dãy luật `123`.",
    explanation: "**Thang điểm (10):** đi sâu `A₁` rồi thử tiếp `A₂`, `A₃` (3); hai `LUI`, một `LEN` đúng thứ tự khi đổi tầng giữa (3); hình trạng cuối đúng (2); `h` và suy dẫn kiểm lại (2).\n**Cũng chấp nhận:** ghi tên quy tắc bằng chữ; gộp `NHAN` vào hình trạng cuối.\n**Lỗi hay gặp:** coi `A → ε` là thất bại; quên `LUI` trước khi đổi lựa chọn nên `i` lớn hơn thật.\n\nDo Claude soạn.",
    ref: "Bài 6 tr.17–22"
  }, {
    id: "ch6-tl5", type: "scenario", level: 4, adv: true, essay: true, tags: ["de-quy", "khu-de-quy-trai", "phan-tich-trai-phai"],
    stem: "**Tự luận 5.** Cho văn phạm và xâu `n−n`:\n```\n1. E → E − n\n2. E → n\n```\n(a) Vì sao không chạy được giải thuật quay lui? (b) Khử đệ quy trái, dùng ký hiệu mới `E'` và đánh số với vế đệ quy trước vế `ε`. (c) Ghi vết trên văn phạm mới và tính `h`. (d) So `h` với phân tích trái của `n−n` theo văn phạm gốc; muốn dùng kết quả cho văn phạm gốc thì cần làm gì?",
    parts: [{
      type: "single",
      stem: "Văn phạm mới nào đúng yêu cầu của câu (b)?",
      options: [
        { id: "a", text: "`1. E → n E'`, `2. E' → − n E'`, `3. E' → ε`", why: "Đúng theo quy tắc khử đệ quy trái (Bài 3)." },
        { id: "b", text: "`1. E → n E'`, `2. E' → ε`, `3. E' → − n E'`", why: "Sai: đề yêu cầu vế đệ quy đánh số trước vế `ε`." },
        { id: "c", text: "`1. E → n E'`, `2. E' → − n`, `3. E' → ε`", why: "Sai: `E'` không lặp lại nên không sinh được `n−n−n`." },
        { id: "d", text: "`1. E → − n E'`, `2. E' → n E'`, `3. E' → ε`", why: "Sai: đổi chỗ phần đệ quy và phần không đệ quy, xâu sinh ra bắt đầu bằng `−`." }
      ],
      answer: ["a"],
      explanation: "Ở văn phạm gốc, `(q,1,E₁, E−n#) ⊢ (q,1,E₁E₁, E−n−n#) ⊢ …`: đầu đọc đứng yên."
    }, {
      type: "single",
      stem: "Trên văn phạm mới, `h` của `n−n` là gì?",
      options: [
        { id: "a", text: "`123`", why: "Đúng: `E ⇒(1) nE' ⇒(2) n−nE' ⇒(3) n−n`." },
        { id: "b", text: "`1233`", why: "Sai: chỉ có một `E'` kết thúc bằng `ε`, nên luật 3 dùng một lần." },
        { id: "c", text: "`1223`", why: "Sai: chỉ có một dấu `−` nên dùng luật 2 một lần." },
        { id: "d", text: "`13`", why: "Sai: `E' → ε` thử sau, chỉ dùng khi đã hết dấu `−`." }
      ],
      answer: ["a"],
      explanation: "Vết có 10 hình trạng, kết thúc ở `(t, 4, E₁nE'₁−nE'₂, ε)`."
    }, {
      type: "single",
      stem: "Phân tích trái của `n−n` theo văn phạm **gốc** là gì, và vì sao khác `h`?",
      options: [
        { id: "a", text: "`12`; hai dãy thuộc hai văn phạm với cây khác hình, phải dựng lại cây của văn phạm gốc", why: "Đúng: cây gốc lệch trái, cây mới lệch phải." },
        { id: "b", text: "Trùng với `h`, vì khử đệ quy trái không đổi ngôn ngữ nên cũng không đổi phân tích trái", why: "Sai: cùng ngôn ngữ nhưng khác luật và khác cây; văn phạm gốc không có luật số 3." },
        { id: "c", text: "`21`; vì ở văn phạm gốc, luật `E → n` được dùng trước trong suy dẫn trái", why: "Sai: suy dẫn trái của gốc là `E ⇒(1) E−n ⇒(2) n−n`." },
        { id: "d", text: "Không có, vì văn phạm gốc đệ quy trái", why: "Sai: suy dẫn trái vẫn tồn tại; chỉ giải thuật quay lui không tìm được nó." }
      ],
      answer: ["a"],
      explanation: "Khử đệ quy trái giữ ngôn ngữ, không giữ cây."
    }],
    solution: "**(a)** Văn phạm đệ quy trái: luật `E → E − n` được thử đầu tiên. Mỗi lần mở rộng lại đưa `E` lên đầu `D2`, không khớp được ký hiệu nào nên đầu đọc `i` luôn bằng 1. Giải thuật lặp vô hạn.\n\n**(b)** Áp dụng `A → Aα | β` thành `A → βA'`, `A' → αA' | ε` với α là `− n`, β là `n`:\n```\n1. E  → n E'\n2. E' → − n E'\n3. E' → ε\n```\n**(c)** Vết với xâu `n−n` (`E1` là luật 1; `E'1`, `E'2` là luật 2 và 3):\n```\n0        (q,1, ε, E#)\n1 MR     (q,1, E1, nE'#)\n2 KHOP   (q,2, E1n, E'#)\n3 MR     (q,2, E1nE'1, -nE'#)\n4 KHOP   (q,3, E1nE'1-, nE'#)\n5 KHOP   (q,4, E1nE'1-n, E'#)\n6 MR     (q,4, E1nE'1-nE'1, -nE'#)\n7 SAI    (b,4, E1nE'1-nE'1, -nE'#)\n8 THU    (q,4, E1nE'1-nE'2, #)\n9 NHAN   (t,4, E1nE'1-nE'2, ε)\n```\n`h = 123`. Kiểm lại: `E ⇒(1) nE' ⇒(2) n−nE' ⇒(3) n−n`.\n\n**(d)** Theo văn phạm gốc: `E ⇒(1) E−n ⇒(2) n−n`, phân tích trái là `12`, khác `123` vì hai văn phạm có luật khác nhau và cho cây khác nhau. Muốn dùng kết quả cho văn phạm gốc phải chuyển đổi: mỗi lần dùng `E' → −nE'` ứng với một lần dùng `E → E−n`, cuối cùng một lần `E → n`, rồi dựng cây lệch trái.",
    explanation: "**Thang điểm (10):** (a) chỉ ra lặp, đầu đọc không tiến (2); (b) văn phạm và đánh số đúng (2); (c) vết và `h` (4); (d) `12` và giải thích khác cây (2).\n**Cũng chấp nhận:** tên khác cho `E'`. Đề đã cố định thứ tự đánh số nên chỉ có một `h`.\n\nDo Claude soạn.",
    ref: "Bài 6 tr.4, 10, 14"
  },

  /* ---- Câu cơ bản bổ sung (mức 1–2), thiết kế: design/ch06-co-ban.md ---- */
  {
    id: "ch6-q35", type: "single", level: 1, tags: ["cay-suy-dan"],
    stem: "Dấu hiệu nào khẳng định xâu `w` **đúng cú pháp** theo văn phạm `G`?",
    options: [
      { id: "a", text: "Có cây phân tích cú pháp cho `w`", why: "Đúng như trang 3." },
      { id: "b", text: "Mọi ký hiệu của `w` đều có trong `G`", why: "Đúng ký hiệu nhưng sai thứ tự thì vẫn sai cú pháp." },
      { id: "c", text: "`w` ngắn hơn số sản xuất của `G`", why: "Độ dài xâu không liên quan tới số sản xuất." },
      { id: "d", text: "Đầu đọc đi hết `w` ít nhất một lần", why: "Đọc hết xâu mà không dựng được cây thì vẫn sai." }
    ],
    answer: ["a"],
    explanation: "Cây có gốc là ký hiệu đầu, các lá ghép từ trái sang phải thành `w`.",
    ref: "Bài 6 tr.3"
  }, {
    id: "ch6-q36", type: "single", level: 1, tags: ["quay-lui"],
    stem: "Giải thuật đánh số thứ tự các sản xuất **cùng vế trái** để làm gì?",
    options: [
      { id: "a", text: "Xếp thứ tự các lựa chọn sẽ thử", why: "Đúng: thử lựa chọn đầu tiên trước, sai thì thử lựa chọn kế tiếp." },
      { id: "b", text: "Loại bớt các sản xuất trùng nhau", why: "Đánh số không bỏ sản xuất nào." },
      { id: "c", text: "Khử đệ quy trái cho văn phạm", why: "Khử đệ quy trái phải biến đổi văn phạm." },
      { id: "d", text: "Tính độ dài của xâu vào", why: "Số thứ tự không liên quan tới xâu vào." }
    ],
    answer: ["a"],
    explanation: "Vì vậy đổi thứ tự sản xuất có thể làm số bước chạy thay đổi.",
    ref: "Bài 6 tr.6"
  }, {
    id: "ch6-q37", type: "single", level: 1, tags: ["quay-lui", "cay-suy-dan"],
    stem: "Khi bắt đầu dựng cây, **nút hoạt động** đầu tiên là nút nào?",
    options: [
      { id: "a", text: "Nút gốc `S`", why: "Đúng như trang 7." },
      { id: "b", text: "Nút lá trái nhất", why: "Lúc đầu cây chưa có lá nào." },
      { id: "c", text: "Nút ứng với ký hiệu đầu tiên của xâu vào", why: "Đó là cách nghĩ của phân tích dưới lên." },
      { id: "d", text: "Nút nhãn `ε`", why: "Nút này chỉ liên quan khi dùng sản xuất rỗng." }
    ],
    answer: ["a"],
    explanation: "Phân tích trên xuống đi từ gốc xuống lá.",
    ref: "Bài 6 tr.7"
  }, {
    id: "ch6-q38", type: "single", level: 1, tags: ["quay-lui", "cay-suy-dan"],
    stem: "Nút hoạt động là `A`, vừa chọn sản xuất `A → X₁X₂X₃`. Nút hoạt động **tiếp theo** là nút nào?",
    options: [
      { id: "a", text: "`X₁`", why: "Đúng: xét con trái nhất trước." },
      { id: "b", text: "`X₃`", why: "Con phải nhất được xét sau cùng." },
      { id: "c", text: "Vẫn là `A`", why: "`A` đã được thay bằng vế phải." },
      { id: "d", text: "Nút đứng ngay sau `A`", why: "Chỉ đúng khi vế phải là `ε`, tức không tạo nút con." }
    ],
    answer: ["a"],
    explanation: "Thứ tự này ứng với suy dẫn **trái**.",
    ref: "Bài 6 tr.8"
  }, {
    id: "ch6-q39", type: "single", level: 1, tags: ["quay-lui"],
    stem: "Nút hoạt động là ký hiệu kết thúc và **trùng** với ký hiệu đang xét. Giải thuật làm gì?",
    options: [
      { id: "a", text: "Chuyển đầu đọc sang phải 1 ô và xét nút tiếp theo", why: "Đúng như trang 9." },
      { id: "b", text: "Chuyển đầu đọc sang trái 1 ô và quay lui nút trước", why: "Đó là khi **không** trùng." },
      { id: "c", text: "Giữ nguyên đầu đọc và tạo nút con", why: "Ký hiệu kết thúc không có nút con." },
      { id: "d", text: "Kết luận xâu vào đúng cú pháp", why: "Mới khớp một ký hiệu, còn phải khớp hết xâu." }
    ],
    answer: ["a"],
    explanation: "Đầu đọc chỉ tiến khi khớp được một ký hiệu kết thúc.",
    ref: "Bài 6 tr.9"
  }, {
    id: "ch6-q40", type: "single", level: 1, tags: ["quay-lui"],
    stem: "Khi nào giải thuật kết luận xâu vào **sai cú pháp**?",
    options: [
      { id: "a", text: "Đã quay lui tới `S` và `S` không còn lựa chọn khác", why: "Đúng như trang 9." },
      { id: "b", text: "Có một ký hiệu kết thúc không khớp với xâu vào", why: "Không khớp thì quay lui để thử lựa chọn khác." },
      { id: "c", text: "Ngay lần đầu tiên phải quay lui", why: "Xâu đúng vẫn có thể phải quay lui, như `aacbb` ở trang 21." },
      { id: "d", text: "Khi đầu đọc gặp dấu `$`", why: "Gặp `$` có thể là lúc đã khớp hết xâu." }
    ],
    answer: ["a"],
    explanation: "Phải thử hết mọi khả năng mới kết luận sai, nên thời gian chạy có thể rất lớn.",
    ref: "Bài 6 tr.9"
  }, {
    id: "ch6-q41", type: "multi", level: 1, partial: true, tags: ["quay-lui"],
    stem: "Trang 14 nêu những gì ở phần **Vào** của giải thuật quay lui?",
    options: [
      { id: "a", text: "Văn phạm phi ngữ cảnh không đệ quy trái", why: "Có trên trang 14." },
      { id: "b", text: "Xâu `w` cần phân tích", why: "Có trên trang 14." },
      { id: "c", text: "Các sản xuất đã đánh số", why: "Có trên trang 14." },
      { id: "d", text: "Một phân tích trái của `w`", why: "Đây là phần **Ra**." },
      { id: "e", text: "Cây phân tích cú pháp của `w`", why: "Cây là thứ cần tìm, chưa biết trước." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Phần Ra là một phân tích trái cho `w` nếu có, ngược lại là thông báo lỗi.",
    ref: "Bài 6 tr.14"
  }, {
    id: "ch6-q42", type: "single", level: 1, tags: ["phan-tich-trai-phai"],
    stem: "Khi tính phân tích trái bằng hàm `h`, giá trị `h(a)` với `a` là **ký hiệu kết thúc** bằng gì?",
    options: [
      { id: "a", text: "`ε`", why: "Đúng: ký hiệu kết thúc không đóng góp số nào." },
      { id: "b", text: "`1`", why: "Chỉ ký hiệu dạng `Aᵢ` mới cho ra số hiệu sản xuất." },
      { id: "c", text: "Chính ký hiệu `a`", why: "Phân tích trái là dãy số, không chứa ký hiệu của xâu." },
      { id: "d", text: "Vị trí của `a` trong xâu", why: "Hàm `h` không dùng tới vị trí." }
    ],
    answer: ["a"],
    explanation: "Nhờ vậy `h` bỏ các ký hiệu vào khỏi `D₁`, chỉ giữ số hiệu các sản xuất đã dùng.",
    ref: "Bài 6 tr.22"
  }, {
    id: "ch6-q43", type: "single", level: 2, tags: ["phan-tich-trai-phai"],
    stem: "Cho văn phạm `1. S₁ → A B`, `2. A₁ → a`, `3. A₂ → c`, `4. B₁ → b`. Kết thúc, `D₁` chứa `S₁A₂cB₁b`. Phân tích trái là dãy nào?",
    options: [
      { id: "a", text: "`134`", why: "Đúng: S₁ là 1, A₂ là 3, B₁ là 4." },
      { id: "b", text: "`121`", why: "Lấy chỉ số dưới của từng ký hiệu thay cho số hiệu sản xuất." },
      { id: "c", text: "`124`", why: "Lấy nhầm A₁ thay cho A₂." },
      { id: "d", text: "`431`", why: "Đọc ngược; `h` đọc từ trái sang phải." }
    ],
    answer: ["a"],
    explanation: "Bỏ các ký hiệu kết thúc `c`, `b`, thay mỗi ký hiệu còn lại bằng số hiệu sản xuất.",
    ref: "Bài 6 tr.22"
  }, {
    id: "ch6-q44", type: "single", level: 2, tags: ["quay-lui", "epsilon"],
    stem: "Cho các sản xuất `A → bA | c | ε`, giữ nguyên thứ tự. Ký hiệu `A₃` chỉ sản xuất nào?",
    options: [
      { id: "a", text: "`A → ε`", why: "Đúng: lựa chọn thứ ba của `A`." },
      { id: "b", text: "`A → c`", why: "Đây là `A₂`." },
      { id: "c", text: "`A → bA`", why: "Đây là `A₁`." },
      { id: "d", text: "Sản xuất dùng `A` ba lần liên tiếp", why: "Chỉ số là thứ tự lựa chọn, không phải số lần dùng." }
    ],
    answer: ["a"],
    explanation: "Sản xuất rỗng cũng được đánh số như mọi sản xuất khác.",
    ref: "Bài 6 tr.16"
  }, {
    id: "ch6-q45", type: "single", level: 2, tags: ["hinh-trang"],
    stem: "Xâu vào dài 7 ký hiệu. Khi phân tích **thành công**, hình trạng cuối có `i` bằng bao nhiêu?",
    options: [
      { id: "a", text: "8", why: "Đúng: `i = n + 1`, đầu đọc đang ở dấu `$`." },
      { id: "b", text: "7", why: "Đầu đọc mới ở ký hiệu cuối, chưa khớp nó." },
      { id: "c", text: "1", why: "Đây là giá trị lúc bắt đầu." },
      { id: "d", text: "0", why: "Vị trí được đánh số từ 1." }
    ],
    answer: ["a"],
    explanation: "Hình trạng thành công có dạng `(t, n+1, α, ε)`.",
    ref: "Bài 6 tr.17–18"
  }, {
    id: "ch6-q46", type: "single", level: 2, tags: ["hinh-trang"],
    stem: "Ở hình trạng `(q, 2, S₁a, Bc#)`, ký hiệu ở **đỉnh** `D₁` và `D₂` lần lượt là gì?",
    options: [
      { id: "a", text: "`a` và `B`", why: "Đúng: đỉnh `D₁` ở bên phải, đỉnh `D₂` ở bên trái." },
      { id: "b", text: "`S₁` và `#`", why: "Đây là hai ký hiệu ở đáy." },
      { id: "c", text: "`a` và `#`", why: "`#` là đáy của `D₂`." },
      { id: "d", text: "`S₁` và `B`", why: "`S₁` được đẩy vào `D₁` trước `a` nên nằm dưới." }
    ],
    answer: ["a"],
    explanation: "Đỉnh hai stack quay vào nhau, nên bước sau chỉ động tới phần giữa hai dãy.",
    ref: "Bài 6 tr.15, 21"
  }, {
    id: "ch6-q47", type: "single", level: 2, tags: ["hinh-trang"],
    stem: "Đang ở hình trạng `(q, 2, S₁a, bc#)` và ký hiệu thứ 2 của xâu vào là `b`. Hình trạng tiếp theo là gì?",
    options: [
      { id: "a", text: "`(q, 3, S₁ab, c#)`", why: "Đúng: `b` chuyển từ `D₂` sang `D₁`, đầu đọc tiến 1." },
      { id: "b", text: "`(q, 2, S₁ab, c#)`", why: "Quên tăng vị trí đầu đọc." },
      { id: "c", text: "`(q, 3, S₁a, c#)`", why: "Quên ghi `b` vào `D₁`." },
      { id: "d", text: "`(b, 2, S₁a, bc#)`", why: "Chỉ chuyển sang quay lui khi **không** khớp." }
    ],
    answer: ["a"],
    explanation: "`D₁` phải nhớ cả ký hiệu đã khớp để khi quay lui còn trả lại được.",
    ref: "Bài 6 tr.21"
  }, {
    id: "ch6-q48", type: "single", level: 2, tags: ["hinh-trang"],
    stem: "Văn phạm `S₁ → bA`, `S₂ → a`, `A₁ → a`. Từ hình trạng đầu `(q, 1, ε, S#)`, hình trạng tiếp theo là gì?",
    options: [
      { id: "a", text: "`(q, 1, S₁, bA#)`", why: "Đúng: luôn thử lựa chọn thứ nhất, đầu đọc đứng yên." },
      { id: "b", text: "`(q, 2, S₁, bA#)`", why: "Thay thế một ký hiệu không kết thúc không làm đầu đọc tiến." },
      { id: "c", text: "`(q, 1, S₂, a#)`", why: "Lựa chọn thứ hai chỉ được thử sau khi lựa chọn thứ nhất hỏng." },
      { id: "d", text: "`(q, 1, S₁b, A#)`", why: "Gộp hai bước: `b` phải được so với xâu vào trước." }
    ],
    answer: ["a"],
    explanation: "Bước này không cần nhìn ký hiệu vào.",
    ref: "Bài 6 tr.21"
  }, {
    id: "ch6-q49", type: "single", level: 2, tags: ["quay-lui", "hinh-trang"],
    stem: "Trong lúc quay lui, giải thuật lùi qua **hai** ký hiệu vào đã khớp. Trước đó `i = 5`. Sau đó `i` bằng bao nhiêu?",
    options: [
      { id: "a", text: "3", why: "Đúng: mỗi ký hiệu trả lại làm đầu đọc lùi 1 ô." },
      { id: "b", text: "5", why: "Đầu đọc phải lùi, nếu không sẽ bỏ sót ký hiệu." },
      { id: "c", text: "7", why: "Đi ngược chiều: quay lui là sang trái." },
      { id: "d", text: "1", why: "Không về đầu xâu, chỉ lùi đúng số ký hiệu đã trả." }
    ],
    answer: ["a"],
    explanation: "Lùi đầu đọc để lựa chọn sau được so với đúng vị trí cũ.",
    ref: "Bài 6 tr.9"
  }, {
    id: "ch6-q50", type: "single", level: 2, tags: ["phan-tich-trai-phai", "cay-suy-dan"],
    stem: "Cây phân tích cú pháp của `w` có đúng 6 nút mang nhãn ký hiệu **không kết thúc**. Phân tích trái tương ứng gồm bao nhiêu số?",
    options: [
      { id: "a", text: "6", why: "Đúng: mỗi nút không kết thúc được thay bằng một sản xuất." },
      { id: "b", text: "5", why: "Nút gốc cũng được thay bằng một sản xuất." },
      { id: "c", text: "Bằng số ký hiệu của `w`", why: "Số lá không quyết định số sản xuất đã dùng." },
      { id: "d", text: "12", why: "Mỗi nút chỉ dùng một sản xuất." }
    ],
    answer: ["a"],
    explanation: "Phân tích phải ứng với cùng cây cũng gồm 6 số, chỉ khác thứ tự.",
    ref: "Bài 6 tr.4–5"
  }, {
    id: "ch6-q51", type: "single", level: 2, tags: ["quay-lui", "de-quy"],
    stem: "Văn phạm nào **không** dùng được cho giải thuật quay lui?",
    options: [
      { id: "a", text: "`S → Sb | a`", why: "Đúng: `S` lại sinh ra `S` ở đầu vế phải, giải thuật lặp mãi." },
      { id: "b", text: "`S → bS | a`", why: "`S` đứng cuối vế phải, đầu đọc đã tiến qua `b`." },
      { id: "c", text: "`S → aSb | c`", why: "Phải khớp `a` trước khi gặp lại `S`." },
      { id: "d", text: "`S → ab | ac`", why: "Chung phần đầu `a` thì chỉ phải quay lui." }
    ],
    answer: ["a"],
    explanation: "Điều kiện ở trang 10 là không đệ quy **trái**; các dạng đệ quy khác vẫn dùng được.",
    ref: "Bài 6 tr.10"
  }]
});
