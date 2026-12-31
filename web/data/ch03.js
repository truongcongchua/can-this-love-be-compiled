/* Bài 3 – Văn phạm sản sinh (Slides/unit3.pdf, 25 trang).
   Thiết kế: design/ch03.md (đã duyệt 15/12/2026), độ phủ: design/ch03-coverage.md.
   Câu cơ bản bổ sung từ q54: design/ch03-co-ban.md (đã duyệt 30/12/2026), kiểm: web/tools/check-co-ban.js.
   adv: true là câu thuộc phần nâng cao, không nằm trong phần luyện mặc định.
   Quy ước: "→" luật sinh, "⇒" một bước suy dẫn, "⇒*" nhiều bước, "ε" xâu rỗng,
   A' là ký hiệu mới khi khử đệ quy trái (slide viết K_A), "id" = "ident" của slide.
   Câu essay: true là bài tự luận từng bước (lời giải đầy đủ ở explanation). */

DATA.add({
  id: 3, title: "Văn phạm sản sinh",
  summary: "Bảng chữ, xâu, ngôn ngữ; phân cấp Chomsky; văn phạm phi ngữ cảnh; suy dẫn và cây suy dẫn; nhập nhằng; đệ quy và khử đệ quy trái.",
  notes: [{
    title: "K1. Bảng chữ, xâu, ngôn ngữ",
    body: "- **Ký hiệu**: đối tượng cơ bản nhất, không được định nghĩa hình thức.\n- **Bảng chữ Σ**: tập **hữu hạn, không rỗng** các ký hiệu. Ví dụ: {0, 1}; {a, …, z}; các từ tố của C.\n- **Xâu**: dãy **hữu hạn** ký hiệu trên một bảng chữ. **Xâu rỗng** ε không có ký hiệu nào (độ dài 0).\n- **Ngôn ngữ**: một **tập các xâu** trên Σ. Ngôn ngữ có thể vô hạn, ví dụ { aⁿ | n là số nguyên tố }, hoặc ngôn ngữ C = tập mọi chương trình C đúng cú pháp.\n\nPhân tích cú pháp chính là kiểm tra một xâu có được sinh ra từ văn phạm hay không.",
    pitfalls: ["ε là một **xâu**, không phải ký hiệu của Σ.", "∅ (ngôn ngữ không có xâu nào) khác {ε} (ngôn ngữ có đúng một xâu là xâu rỗng)."],
    ref: "Bài 3 tr.2–6"
  }, {
    title: "K2. Phân cấp Chomsky, công cụ sản sinh và đoán nhận",
    body: "Bốn lớp lồng nhau: chính quy ⊂ phi ngữ cảnh ⊂ cảm ngữ cảnh ⊂ đệ quy kể được.\n\n```\nLớp ngôn ngữ        Sản sinh                     Đoán nhận\nLoại 0 đệ quy kể được  văn phạm loại 0 (ngữ cấu)  máy Turing\nLoại 1 cảm ngữ cảnh    văn phạm cảm ngữ cảnh      ôtômat tuyến tính giới nội\nLoại 2 phi ngữ cảnh    văn phạm phi ngữ cảnh      ôtômat đẩy xuống\nLoại 3 chính quy       văn phạm chính quy, biểu thức chính quy  ôtômat hữu hạn\n```\nỨng dụng: cú pháp ngôn ngữ lập trình là **phi ngữ cảnh**; từ tố là **chính quy**.\n\nNgôn ngữ thường vô hạn nên phải biểu diễn bằng một mô tả **hữu hạn**: **văn phạm** là công cụ **sản sinh**, **ôtômat** là công cụ **đoán nhận**.",
    pitfalls: ["Chiều bao hàm: mọi ngôn ngữ chính quy đều là phi ngữ cảnh, không phải ngược lại.", "Phi ngữ cảnh đi với ôtômat **đẩy xuống**; ôtômat **hữu hạn** là của chính quy."],
    ref: "Bài 3 tr.7–9"
  }, {
    title: "K3. Định nghĩa văn phạm, văn phạm phi ngữ cảnh",
    body: "Văn phạm là bộ bốn **G = (Σ, Δ, P, S)**:\n- Σ: tập hữu hạn ký hiệu **kết thúc**;\n- Δ: tập hữu hạn ký hiệu **không kết thúc**;\n- S ∈ Δ: **ký hiệu đầu**;\n- P: tập hữu hạn **sản xuất (luật sinh)** α → β, trong đó α chứa ít nhất 1 ký hiệu không kết thúc, β có thể rỗng.\n\nG là **phi ngữ cảnh** nếu mọi luật có dạng **A → β** với A là **một** ký hiệu không kết thúc.\n\nQuy ước viết: chữ in hoa là ký hiệu không kết thúc; chữ thường, chữ số, dấu là ký hiệu kết thúc; `A → β` và `A → γ` viết gộp `A → β | γ`.\n```\nS → -A | A\nA → B.B | B\nB → CB | C\nC → 0 | 1 | … | 9\n```\n(văn phạm số thực, tr.13; viết dạng BNF ở tr.11)",
    pitfalls: ["S thuộc Δ, không thuộc Σ.", "Luật A → ε hợp lệ (β có thể rỗng).", "Vế trái có từ 2 ký hiệu trở lên (vd `AB → c`) thì không còn là phi ngữ cảnh."],
    ref: "Bài 3 tr.10–13"
  }, {
    title: "K4. Suy dẫn, suy dẫn trái và suy dẫn phải",
    body: "Thuật toán sinh xâu (tr.14):\n```\nX = S\nwhile còn ký hiệu không kết thúc A trong X do\n    áp dụng một luật A → β (thay A bằng β)\n```\nKhi X chỉ còn ký hiệu kết thúc, X là một xâu do văn phạm sinh ra. Tập các xâu đó là **L(G)**.\n\n- Mỗi lần thay thế là **một bước suy dẫn**, viết `⇒`. Nhiều bước viết `⇒*`.\n- Được thay **bất kỳ** ký hiệu không kết thúc nào.\n- Luôn thay ký hiệu không kết thúc **cực trái** → **suy dẫn trái**; luôn thay **cực phải** → **suy dẫn phải**.\n```\nTrái : S ⇒ -A ⇒ -B.B ⇒ -C.B ⇒ -3.B ⇒ -3.CB ⇒ -3.1B ⇒ -3.1C ⇒ -3.14\nPhải : S ⇒ -A ⇒ -B.B ⇒ -B.CB ⇒ -B.CC ⇒ -B.C4 ⇒ -B.14 ⇒ -C.14 ⇒ -3.14\n```",
    pitfalls: ["**Slide trang 17 viết `-3.B ⇒ -3.BC` và `-B.B ⇒ -B.BC`**, tức là dùng luật B → BC, nhưng văn phạm chỉ có B → CB. Ví dụ ở trên đã được sửa theo đúng luật B → CB (giống trang 15).","Suy dẫn trái là chọn ký hiệu không kết thúc **cực trái** để thay, không phải \"đọc xâu từ trái\".", "Một suy dẫn có thể không phải trái cũng không phải phải nếu lúc thay bên trái, lúc thay bên phải.", "Khi dạng câu chỉ còn 1 ký hiệu không kết thúc, bước đó vừa là trái vừa là phải."],
    ref: "Bài 3 tr.14–17"
  }, {
    title: "K5. Cây suy dẫn (cây phân tích cú pháp)",
    body: "1. Mỗi nút có nhãn là ký hiệu kết thúc, không kết thúc hoặc ε.\n2. Gốc có nhãn S.\n3. Nút trong mang ký hiệu không kết thúc; lá mang ký hiệu kết thúc hoặc ε.\n4. Nút A có các con X₁ … Xₖ (trái sang phải) thì có luật A → X₁ … Xₖ.\n5. Lá ε chỉ có khi có luật A → ε, và lá đó là **con duy nhất** của nút cha.\n\nĐọc các lá từ trái sang phải (bỏ ε) được xâu sinh ra. Ví dụ S → SS | (S) | ε, w = `(()())`:\n```\nS\n├─ (\n├─ S\n│  ├─ S\n│  │  ├─ (\n│  │  ├─ S\n│  │  │  └─ ε\n│  │  └─ )\n│  └─ S\n│     ├─ (\n│     ├─ S\n│     │  └─ ε\n│     └─ )\n└─ )\n```",
    pitfalls: ["Một cây ứng với **đúng một** suy dẫn trái (và một suy dẫn phải); suy dẫn trái và phải của cùng một cây là khác nhau nhưng không làm văn phạm nhập nhằng."],
    ref: "Bài 3 tr.18–19"
  }, {
    title: "K6. Nhập nhằng và khử nhập nhằng",
    body: "Văn phạm **nhập nhằng** nếu có một xâu có **ít nhất hai cây suy dẫn khác nhau** (tương đương: hai suy dẫn **trái** khác nhau).\n\nVí dụ: `E → E + E | E * E | ( E ) | id` với `id + id * id` có hai cây: một cây tính `+` trước, một cây tính `*` trước.\n\n**Khử nhập nhằng**: thay bằng văn phạm không nhập nhằng, thêm ký hiệu không kết thúc và luật để bảo đảm thứ tự ưu tiên:\n```\nE → E + T | T        (Expression)\nT → T * F | F        (Term)\nF → ( E ) | id       (Factor)\n```\nPhép `*` nằm ở tầng T, **sâu hơn** (xa gốc hơn) tầng E của `+`, nên luôn được nhóm trước.",
    pitfalls: ["\"Có hai suy dẫn khác nhau\" chưa đủ: mọi xâu dài đều có suy dẫn trái khác suy dẫn phải. Phải là hai **cây** khác nhau (hai suy dẫn trái).", "Toán tử ở tầng **gần lá** có ưu tiên **cao** hơn, không phải ở tầng gần gốc."],
    ref: "Bài 3 tr.20–21"
  }, {
    title: "K7. Đệ quy và khử đệ quy trái",
    body: "X là **đệ quy** nếu X ⇒* ω₁Xω₂. Đệ quy cho phép một tập luật hữu hạn sinh ra vô hạn xâu (cấu trúc lặp, lồng nhau).\n- Đệ quy **trái** `X → Xa | b`; đệ quy **phải** `X → aX | b`; đệ quy **giữa** `X → (X) | b`.\n- **Trực tiếp** (một bước, X ⇒ ω₁Xω₂) hoặc **gián tiếp** (nhiều bước, X ⇒* ω₁Xω₂).\n\n**Khử đệ quy trái trực tiếp** (tr.23–24). Tách các A-luật thành\n```\nA → Aα₁ | … | Aαₙ        (có đệ quy trái)\nA → β₁  | … | βₘ          (không đệ quy trái)\n```\nthay bằng (A' là ký hiệu mới):\n```\nA  → β₁A' | … | βₘA'\nA' → α₁A' | … | αₙA' | ε\n```\nÁp dụng cho E/T/F:\n```\nE  → T E'\nE' → + T E' | ε\nT  → F T'\nT' → * F T' | ε\nF  → ( E ) | id\n```",
    pitfalls: ["**Slide trang 25 có lỗi chép**: ghi `E' → +TE' | T` và `T' → *FT' | F`; theo công thức trang 24 phải là `| ε`. Với bản sai, xâu ngắn nhất là `id id id id` và không sinh được `id`.", "Quên luật A' → ε: A' không bao giờ biến mất.", "Phải nối A' sau **mọi** βᵢ, không chỉ β₁.", "A' đặt **sau** β (A → βA'), không phải trước.", "Công thức chỉ khử đệ quy trái **trực tiếp**. Đệ quy gián tiếp (vd S → Aa, A → Sc) phải thế luật trước rồi mới áp dụng.", "Khử đệ quy trái **không** khử nhập nhằng."],
    ref: "Bài 3 tr.22–25"
  }, {
    title: "K8. Tính kết hợp và dạng đệ quy (mở rộng ngoài slide)",
    body: "Ưu tiên quyết định toán tử nằm ở **tầng** nào (K6). Trong **cùng một tầng**, phía đệ quy quyết định cách nhóm `a op b op c`:\n```\nE → E - T | T     đệ quy trái  → (a - b) - c   kết hợp trái\nF → P ^ F | P     đệ quy phải  → a ^ (b ^ c)   kết hợp phải\nP → ( E ) | num   đệ quy giữa  → chỉ tạo ngoặc, không quyết định kết hợp\n```\nPhần nằm sâu hơn trong cây được tính trước: đệ quy trái làm toán hạng bên trái nằm sâu hơn.\n\nKhử đệ quy trái (K7) giữ ngôn ngữ nhưng làm cây **nghiêng phải**. Tính giá trị bám theo hình dạng cây mới sẽ ra sai với phép không giao hoán (vd `8 - 3 - 2` ra 7 thay vì 3); phải xử lý tính kết hợp riêng ở bước dựng cây cú pháp hoặc tính ngữ nghĩa (Bài 9, 10).\n\nSlide Bài 3 không dùng từ \"kết hợp trái/phải\"; thẻ này do Claude soạn để giải thích các câu nâng cao.",
    pitfalls: ["Viết `T → T ** F` cho toán tử kết hợp phải: đúng ưu tiên nhưng sai cách nhóm.", "Chỉ khử đệ quy trái, **không** khử đệ quy phải: luật `F → P ^ F` giữ nguyên.", "Hình thức đệ quy của luật không quyết định ngôn ngữ có chính quy hay không."],
    ref: "Bài 3 tr.21–25 (mở rộng)"
  }],

  questions: [
  /* ======================= MỨC 1 – NHỚ ======================= */
  {
    id: "ch3-q01", type: "single", level: 1, tags: ["bang-chu"],
    stem: "Theo định nghĩa, **bảng chữ** là gì?",
    options: [
      { id: "a", text: "Tập hữu hạn, không rỗng các ký hiệu", why: "Đúng định nghĩa ở trang 3." },
      { id: "b", text: "Tập vô hạn các ký hiệu", why: "Bảng chữ phải hữu hạn; chỉ ngôn ngữ (tập xâu) mới có thể vô hạn." },
      { id: "c", text: "Tập các xâu ký hiệu", why: "Tập các xâu là **ngôn ngữ**, không phải bảng chữ." },
      { id: "d", text: "Tập hữu hạn các ký hiệu, có thể rỗng", why: "Bảng chữ phải **không rỗng**." }
    ],
    answer: ["a"],
    explanation: "Bảng chữ Σ là tập **hữu hạn, không rỗng** các ký hiệu, ví dụ {0, 1}, {a, …, z}, tập từ tố của C.",
    ref: "Bài 3 tr.3"
  }, {
    id: "ch3-q02", type: "single", level: 1, tags: ["epsilon", "xau"],
    stem: "Ký hiệu **ε** biểu diễn gì?",
    options: [
      { id: "a", text: "Xâu không gồm ký hiệu nào (độ dài 0)", why: "Đúng: ε là xâu rỗng." },
      { id: "b", text: "Một ký hiệu đặc biệt có trong mọi bảng chữ", why: "ε là một **xâu**, không phải ký hiệu thuộc Σ." },
      { id: "c", text: "Ngôn ngữ không chứa xâu nào", why: "Đó là ∅. Còn {ε} là ngôn ngữ có đúng một xâu." },
      { id: "d", text: "Ký tự khoảng trắng", why: "Khoảng trắng là một ký hiệu thật (độ dài 1), không phải xâu rỗng." }
    ],
    answer: ["a"],
    explanation: "Xâu rỗng ε không gồm ký hiệu nào. Phân biệt: ε (một xâu), {ε} (ngôn ngữ chứa xâu rỗng), ∅ (ngôn ngữ rỗng).",
    ref: "Bài 3 tr.5"
  }, {
    id: "ch3-q03", type: "single", level: 1, tags: ["chomsky"],
    stem: "Phần cú pháp chính của **ngôn ngữ lập trình** thuộc lớp ngôn ngữ nào, và công cụ **đoán nhận** của lớp đó là gì?",
    options: [
      { id: "a", text: "Phi ngữ cảnh – ôtômat đẩy xuống", why: "Đúng theo bảng trang 9." },
      { id: "b", text: "Chính quy – ôtômat hữu hạn", why: "Lớp chính quy dùng cho **từ tố** (từ vựng), không đủ cho cú pháp (vd ngoặc lồng nhau)." },
      { id: "c", text: "Cảm ngữ cảnh – ôtômat tuyến tính giới nội", why: "Slide xếp ngôn ngữ tự nhiên, DNA vào lớp này." },
      { id: "d", text: "Phi ngữ cảnh – ôtômat hữu hạn", why: "Đúng lớp nhưng sai công cụ: ôtômat hữu hạn đoán nhận ngôn ngữ chính quy." }
    ],
    answer: ["a"],
    explanation: "Ngôn ngữ lập trình: phi ngữ cảnh, sinh bởi văn phạm phi ngữ cảnh, đoán nhận bởi ôtômat đẩy xuống. Từ tố: chính quy, ôtômat hữu hạn.",
    ref: "Bài 3 tr.7, 9"
  }, {
    id: "ch3-q04", type: "table", level: 1, mode: "text", tags: ["chomsky"],
    stem: "Điền **công cụ đoán nhận** cho mỗi lớp ngôn ngữ. Gõ mã: `TM` = máy Turing, `LBA` = ôtômat tuyến tính giới nội, `PDA` = ôtômat đẩy xuống, `FA` = ôtômat hữu hạn.",
    corner: "Lớp ngôn ngữ", cols: ["Công cụ đoán nhận"],
    rows: ["Đệ quy kể được (loại 0)", "Cảm ngữ cảnh (loại 1)", "Phi ngữ cảnh (loại 2)", "Chính quy (loại 3)"],
    answer: { "0|0": "TM", "1|0": "LBA", "2|0": "PDA", "3|0": "FA" },
    explanation: "Loại 0: máy Turing. Loại 1: ôtômat tuyến tính giới nội. Loại 2: ôtômat đẩy xuống. Loại 3: ôtômat hữu hạn (còn biểu diễn được bằng biểu thức chính quy). Công cụ **sản sinh** tương ứng là văn phạm loại 0, 1, 2, 3.",
    ref: "Bài 3 tr.9"
  }, {
    id: "ch3-q05", type: "single", level: 1, tags: ["van-pham"],
    stem: "Trong văn phạm **G = (Σ, Δ, P, S)**, phát biểu nào đúng?",
    options: [
      { id: "a", text: "Δ là tập ký hiệu không kết thúc và S ∈ Δ", why: "Đúng định nghĩa trang 12." },
      { id: "b", text: "Δ là tập ký hiệu kết thúc và S ∈ Σ", why: "Đổi ngược vai trò: Σ mới là tập ký hiệu kết thúc, và S không thuộc Σ." },
      { id: "c", text: "S là một ký hiệu kết thúc đặc biệt", why: "S là ký hiệu **không kết thúc**, vì mọi suy dẫn bắt đầu bằng việc thay S." },
      { id: "d", text: "P là tập các xâu mà văn phạm sinh ra", why: "P là tập **luật sinh**; tập xâu sinh ra là L(G)." }
    ],
    answer: ["a"],
    explanation: "Σ: ký hiệu kết thúc; Δ: ký hiệu không kết thúc; S ∈ Δ: ký hiệu đầu; P: tập luật sinh α → β.",
    ref: "Bài 3 tr.12"
  }, {
    id: "ch3-q06", type: "multi", level: 1, partial: true, tags: ["cay-suy-dan"],
    stem: "Chọn **tất cả** các tính chất đúng của cây suy dẫn.",
    options: [
      { id: "a", text: "Nút gốc có nhãn là ký hiệu đầu S", why: "Tính chất 2." },
      { id: "b", text: "Nút trong có nhãn là ký hiệu không kết thúc", why: "Tính chất 3." },
      { id: "c", text: "Nếu nút A có các con X₁ … Xₖ (trái sang phải) thì có luật A → X₁ … Xₖ", why: "Tính chất 4." },
      { id: "d", text: "Lá có thể mang nhãn ký hiệu không kết thúc", why: "Sai: lá mang ký hiệu kết thúc hoặc ε." },
      { id: "e", text: "Lá ε có thể có các nút anh em bên cạnh", why: "Sai: lá ε phải là **con duy nhất** của nút cha (tính chất 5)." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Năm tính chất ở trang 18: nhãn hợp lệ; gốc S; nút trong là ký hiệu không kết thúc, lá là ký hiệu kết thúc hoặc ε; con ↔ luật; lá ε chỉ khi có A → ε và là con duy nhất.",
    ref: "Bài 3 tr.18"
  }, {
    id: "ch3-q25", type: "multi", level: 1, partial: true, tags: ["xau", "ngon-ngu"],
    stem: "Chọn **tất cả** các phát biểu đúng về xâu và ngôn ngữ.",
    options: [
      { id: "a", text: "Xâu là dãy hữu hạn ký hiệu trên một bảng chữ", why: "Đúng định nghĩa trang 5." },
      { id: "b", text: "Một ngôn ngữ có thể có vô hạn xâu", why: "Đúng, ví dụ { aⁿ | n là số nguyên tố } hay ngôn ngữ C." },
      { id: "c", text: "Một chương trình C có thể xem là một xâu các từ tố", why: "Đúng, slide trang 5 nêu ví dụ này." },
      { id: "d", text: "Xâu có thể dài vô hạn", why: "Sai: xâu là dãy **hữu hạn**. Chỉ số lượng xâu trong ngôn ngữ mới có thể vô hạn." },
      { id: "e", text: "Mọi ngôn ngữ đều chứa xâu rỗng ε", why: "Sai: ví dụ { aⁿ | n nguyên tố } không chứa ε." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Xâu luôn hữu hạn; ngôn ngữ là tập xâu và có thể vô hạn; ngôn ngữ không nhất thiết chứa ε.",
    ref: "Bài 3 tr.5–6"
  }, {
    id: "ch3-q26", type: "single", level: 1, tags: ["chomsky", "van-pham"],
    stem: "Theo slide, văn phạm và ôtômat đóng vai trò gì trong việc biểu diễn ngôn ngữ?",
    options: [
      { id: "a", text: "Văn phạm là công cụ sản sinh, ôtômat là công cụ đoán nhận; cả hai là mô tả hữu hạn của ngôn ngữ", why: "Đúng: biểu diễn phải hữu hạn dù ngôn ngữ có thể vô hạn (trang 8)." },
      { id: "b", text: "Văn phạm là công cụ đoán nhận, ôtômat là công cụ sản sinh", why: "Đảo ngược vai trò." },
      { id: "c", text: "Văn phạm liệt kê toàn bộ các xâu của ngôn ngữ", why: "Không liệt kê được khi ngôn ngữ vô hạn; văn phạm mô tả cách **sinh** xâu." },
      { id: "d", text: "Ôtômat chỉ dùng được cho ngôn ngữ hữu hạn", why: "Ôtômat đoán nhận cả ngôn ngữ vô hạn, vd ôtômat hữu hạn cho tập mọi định danh." }
    ],
    answer: ["a"],
    explanation: "Vấn đề biểu diễn ngôn ngữ thực chất là biểu diễn cú pháp bằng một mô tả **hữu hạn**: văn phạm (sản sinh) hoặc ôtômat (đoán nhận).",
    ref: "Bài 3 tr.8"
  },

  /* ======================= MỨC 2 – HIỂU ======================= */
  {
    id: "ch3-q07", type: "multi", level: 2, partial: true, tags: ["ngon-ngu", "epsilon"],
    stem: "Tập nào sau đây là một **ngôn ngữ trên Σ = {0, 1}**?",
    options: [
      { id: "a", text: "∅", why: "Đúng: tập rỗng là một tập các xâu (không có xâu nào)." },
      { id: "b", text: "{ε}", why: "Đúng: tập gồm đúng một xâu là xâu rỗng. Khác ∅." },
      { id: "c", text: "Tập tất cả các xâu nhị phân", why: "Đúng: ví dụ ở trang 6." },
      { id: "d", text: "{ 0ⁿ1ⁿ | n ≥ 0 }", why: "Đúng: mọi xâu chỉ gồm 0 và 1." },
      { id: "e", text: "{ 0, 1, 2 }", why: "Sai: xâu `2` dùng ký hiệu không thuộc Σ." }
    ],
    answer: ["a", "b", "c", "d"],
    explanation: "Ngôn ngữ là **bất kỳ** tập xâu nào trên Σ, kể cả ∅ và {ε}. Hai tập này khác nhau: ∅ không có xâu nào, {ε} có một xâu.",
    ref: "Bài 3 tr.6"
  }, {
    id: "ch3-q08", type: "order", level: 2, tags: ["chomsky"],
    stem: "Sắp xếp bốn lớp ngôn ngữ trong phân cấp Chomsky từ **hẹp nhất** đến **rộng nhất**.",
    items: [
      { id: "r", text: "Chính quy (loại 3)" }, { id: "cf", text: "Phi ngữ cảnh (loại 2)" },
      { id: "cs", text: "Cảm ngữ cảnh (loại 1)" }, { id: "re", text: "Đệ quy kể được (loại 0)" }
    ],
    answerOrder: ["r", "cf", "cs", "re"],
    explanation: "Chính quy ⊂ phi ngữ cảnh ⊂ cảm ngữ cảnh ⊂ đệ quy kể được (hình các vòng lồng nhau ở trang 7). Số loại càng lớn thì lớp càng hẹp.",
    ref: "Bài 3 tr.7"
  }, {
    id: "ch3-q09", type: "table", level: 2, mode: "text", tags: ["van-pham"],
    stem: "Cho văn phạm số thực:\n```\nS → -A | A\nA → B.B | B\nB → CB | C\nC → 0 | 1 | … | 9\n```\nVới mỗi ký hiệu, gõ `KT` nếu là ký hiệu kết thúc (thuộc Σ) hoặc `KKT` nếu là ký hiệu không kết thúc (thuộc Δ).",
    corner: "Ký hiệu", cols: ["KT hay KKT"],
    rows: ["`S`", "`A`", "`B`", "`C`", "`-`", "`.`", "`0`"],
    answer: { "0|0": "KKT", "1|0": "KKT", "2|0": "KKT", "3|0": "KKT", "4|0": "KT", "5|0": "KT", "6|0": "KT" },
    explanation: "Quy ước trang 13: chữ in hoa là ký hiệu không kết thúc; chữ số, dấu là ký hiệu kết thúc. Δ = {S, A, B, C}, Σ = {-, ., 0, …, 9}, ký hiệu đầu S ∈ Δ.",
    ref: "Bài 3 tr.13"
  }, {
    id: "ch3-q10", type: "single", level: 2, tags: ["phi-ngu-canh"],
    stem: "Văn phạm nào **không** phải văn phạm phi ngữ cảnh?",
    options: [
      { id: "a", text: "`S → aSb | ε`", why: "Phi ngữ cảnh: vế trái là một ký hiệu S. Luật S → ε hợp lệ vì β được phép rỗng." },
      { id: "b", text: "`S → AB`, `AB → ba`", why: "Đúng: luật `AB → ba` có vế trái gồm **hai** ký hiệu nên không phải phi ngữ cảnh." },
      { id: "c", text: "`E → E + T | T`, `T → id`", why: "Phi ngữ cảnh: mọi vế trái là một ký hiệu không kết thúc." },
      { id: "d", text: "`S → (S) | SS | ε`", why: "Phi ngữ cảnh: mọi vế trái là S." }
    ],
    answer: ["b"],
    explanation: "Phi ngữ cảnh: **mọi** luật có dạng A → β với A là **một** ký hiệu không kết thúc; β tuỳ ý, kể cả ε.",
    ref: "Bài 3 tr.12"
  }, {
    id: "ch3-q11", type: "single", level: 2, tags: ["suy-dan", "suy-dan-trai-phai"],
    stem: "Với văn phạm số thực (`S → -A | A`, `A → B.B | B`, `B → CB | C`, `C → 0 | … | 9`), xét suy dẫn:\n```\nS ⇒ A ⇒ B.B ⇒ B.C ⇒ C.C ⇒ 7.C ⇒ 7.5\n```\nĐây là loại suy dẫn nào?",
    options: [
      { id: "a", text: "Suy dẫn trái", why: "Bước `B.B ⇒ B.C` thay B bên **phải** nên không phải suy dẫn trái." },
      { id: "b", text: "Suy dẫn phải", why: "Bước `B.C ⇒ C.C` thay B bên trái trong khi ký hiệu cực phải là C, nên không phải suy dẫn phải." },
      { id: "c", text: "Vừa trái vừa phải", why: "Chỉ đúng với các bước khi dạng câu có một ký hiệu không kết thúc." },
      { id: "d", text: "Không phải suy dẫn trái, cũng không phải suy dẫn phải (nhưng vẫn là suy dẫn hợp lệ)", why: "Đúng: mỗi bước đều dùng một luật hợp lệ, nhưng lúc thay bên phải, lúc thay bên trái." }
    ],
    answer: ["d"],
    explanation: "Theo trang 16, mỗi bước được thay **bất kỳ** ký hiệu không kết thúc nào nên đây vẫn là suy dẫn hợp lệ. Nó chỉ là suy dẫn trái/phải nếu **mọi** bước đều thay ký hiệu cực trái/cực phải.",
    ref: "Bài 3 tr.16–17"
  }, {
    id: "ch3-q12", type: "table", level: 2, mode: "text", tags: ["de-quy"],
    stem: "Phân loại mỗi luật. Gõ `T` = đệ quy trái, `P` = đệ quy phải, `G` = đệ quy giữa, `K` = không đệ quy.",
    corner: "Luật", cols: ["Loại"],
    rows: ["`X → Xa`", "`X → aX`", "`X → (X)`", "`X → b`", "`E → E + T`", "`L → id , L`"],
    answer: { "0|0": "T", "1|0": "P", "2|0": "G", "3|0": "K", "4|0": "T", "5|0": "P" },
    explanation: "Đệ quy trái: vế trái xuất hiện **đầu** vế phải. Đệ quy phải: xuất hiện **cuối**. Đệ quy giữa: xuất hiện ở giữa, hai bên đều có ký hiệu (vd ngoặc lồng nhau).",
    ref: "Bài 3 tr.22"
  }, {
    id: "ch3-q13", type: "single", level: 2, tags: ["nhap-nhang"],
    stem: "Văn phạm G được gọi là **nhập nhằng** khi nào?",
    options: [
      { id: "a", text: "Có ít nhất một xâu có hai cây suy dẫn khác nhau (tương đương: hai suy dẫn trái khác nhau)", why: "Đúng." },
      { id: "b", text: "Có ít nhất một xâu có hai suy dẫn khác nhau", why: "Chưa đủ: `-3.14` có suy dẫn trái và suy dẫn phải khác nhau (trang 17) nhưng cùng một cây, và văn phạm số thực không nhập nhằng." },
      { id: "c", text: "Văn phạm có đệ quy trái", why: "Đệ quy trái và nhập nhằng là hai tính chất độc lập; `E → E + T | T` đệ quy trái nhưng không nhập nhằng." },
      { id: "d", text: "Có hai luật cùng vế trái", why: "Hầu hết văn phạm đều có, vd `B → CB | C`; điều đó không gây nhập nhằng." }
    ],
    answer: ["a"],
    explanation: "Slide trang 20 nói \"hai suy dẫn khác nhau\"; cần hiểu chặt là hai **cây** khác nhau, hay hai suy dẫn **trái** khác nhau, vì mỗi cây ứng với đúng một suy dẫn trái.",
    ref: "Bài 3 tr.20"
  }, {
    id: "ch3-q14", type: "single", level: 2, tags: ["nhap-nhang"],
    stem: "Trong văn phạm `E → E + T | T`, `T → T * F | F`, `F → ( E ) | id`, vì sao phép `*` luôn được thực hiện trước phép `+`?",
    options: [
      { id: "a", text: "Vì `*` thuộc luật của T, ở tầng sâu hơn (xa gốc hơn) tầng E của `+`, nên các toán hạng của `*` được nhóm trước", why: "Đúng: cây con T được tính xong rồi mới đến nút E chứa `+`." },
      { id: "b", text: "Vì luật chứa `*` được viết sau luật chứa `+`", why: "Thứ tự viết luật không ảnh hưởng đến cây." },
      { id: "c", text: "Vì `T → T * F` là đệ quy trái", why: "Đệ quy trái quyết định cách kết hợp trái của các phép `*` liên tiếp, không quyết định ưu tiên giữa `*` và `+`." },
      { id: "d", text: "Vì `*` nằm gần gốc cây hơn", why: "Ngược lại: toán tử gần gốc được thực hiện **sau cùng**." }
    ],
    answer: ["a"],
    explanation: "Khử nhập nhằng bằng cách thêm ký hiệu không kết thúc (T, F) và luật để bảo đảm ưu tiên: mỗi mức ưu tiên là một tầng, toán tử ưu tiên càng cao càng nằm sâu.",
    ref: "Bài 3 tr.21"
  }, {
    id: "ch3-q27", type: "multi", level: 2, partial: true, tags: ["suy-dan", "suy-dan-trai-phai"],
    stem: "Với văn phạm số thực (`B → CB | C`, …), dạng câu hiện tại là `-B.CB`. Chọn **tất cả** các phát biểu đúng.",
    options: [
      { id: "a", text: "Một bước suy dẫn **trái** dùng luật B → C cho `-C.CB`", why: "Đúng: ký hiệu không kết thúc cực trái là B đứng trước dấu chấm." },
      { id: "b", text: "Một bước suy dẫn **phải** dùng luật B → C cho `-B.CC`", why: "Đúng: ký hiệu không kết thúc cực phải là B cuối cùng." },
      { id: "c", text: "`-B.CB` đã là một xâu do văn phạm sinh ra vì có chứa ký hiệu kết thúc", why: "Sai: thuật toán chỉ dừng khi **không còn** ký hiệu không kết thúc nào." },
      { id: "d", text: "Một bước suy dẫn được thay cả hai B cùng lúc, cho `-C.CC`", why: "Sai: mỗi bước chỉ thay **một** ký hiệu không kết thúc." }
    ],
    answer: ["a", "b"],
    explanation: "Mỗi bước suy dẫn thay đúng một ký hiệu không kết thúc. Thuật toán sinh xâu (trang 14) lặp cho đến khi dạng câu chỉ còn ký hiệu kết thúc.",
    ref: "Bài 3 tr.14, 16–17"
  }, {
    id: "ch3-q28", type: "single", level: 2, tags: ["cay-suy-dan"],
    stem: "Văn phạm `S → SS | (S) | ε`. Cây suy dẫn sau sinh ra xâu nào?\n```\nS\n├─ (\n├─ S\n│  ├─ S\n│  │  ├─ (\n│  │  ├─ S\n│  │  │  └─ ε\n│  │  └─ )\n│  └─ S\n│     └─ ε\n└─ )\n```",
    options: [
      { id: "a", text: "`(())`", why: "Đúng: đọc các lá từ trái sang phải `(`, `(`, ε, `)`, ε, `)` rồi bỏ ε." },
      { id: "b", text: "`(()ε)`", why: "ε là xâu rỗng nên không xuất hiện trong kết quả." },
      { id: "c", text: "`()()`", why: "Muốn được `()()` thì gốc phải dùng S → SS; ở đây gốc dùng S → (S)." },
      { id: "d", text: "`((S))`", why: "S là nút trong, không phải lá; kết quả chỉ gồm các lá." }
    ],
    answer: ["a"],
    explanation: "Xâu sinh bởi cây = các lá đọc từ trái sang phải, bỏ ε. Gốc S → (S); S bên trong → SS; S trái → (S) → (ε); S phải → ε. Kết quả `(())`.",
    ref: "Bài 3 tr.18–19"
  }, {
    id: "ch3-q29", type: "table", level: 2, mode: "text", tags: ["khu-de-quy-trai"],
    stem: "Chuẩn bị khử đệ quy trái cho `A → Ax | Ay | c | d` theo công thức trang 23–24. Với mỗi luật, gõ `alpha` nếu luật có đệ quy trái (dạng A → Aα), `beta` nếu không; rồi điền **phần α hoặc β** tương ứng.",
    lookup: ["ch03-khu-de-quy-trai"],
    corner: "Luật", cols: ["Nhóm", "Phần α / β"],
    rows: ["`A → Ax`", "`A → Ay`", "`A → c`", "`A → d`"],
    answer: { "0|0": "alpha", "0|1": "x", "1|0": "alpha", "1|1": "y", "2|0": "beta", "2|1": "c", "3|0": "beta", "3|1": "d" },
    explanation: "α là phần **đứng sau A** trong luật đệ quy trái: α₁ = x, α₂ = y. β là toàn bộ vế phải của luật không đệ quy trái: β₁ = c, β₂ = d. Kết quả: `A → cA' | dA'`, `A' → xA' | yA' | ε`.",
    ref: "Bài 3 tr.23–24"
  }, {
    id: "ch3-q30", type: "multi", level: 2, partial: true, tags: ["de-quy"],
    stem: "Cho văn phạm\n```\nS → Ab | c\nA → Sd | e\nB → aB | f\nC → g\n```\nChọn **tất cả** các phát biểu đúng.",
    options: [
      { id: "a", text: "S là ký hiệu đệ quy, vì S ⇒ Ab ⇒ Sdb", why: "Đúng: X ⇒* ω₁Xω₂ với ω₁ = ε, ω₂ = db (đệ quy gián tiếp)." },
      { id: "b", text: "A là ký hiệu đệ quy, vì A ⇒ Sd ⇒ Abd", why: "Đúng: đệ quy gián tiếp." },
      { id: "c", text: "C là ký hiệu đệ quy", why: "Sai: C chỉ sinh ra g." },
      { id: "d", text: "Chỉ B là đệ quy, vì chỉ B có luật mà vế phải chứa chính nó", why: "Sai: định nghĩa dùng ⇒* (nhiều bước) nên S và A cũng đệ quy." },
      { id: "e", text: "Nhờ đệ quy, một tập luật hữu hạn sinh được vô hạn xâu (cấu trúc lặp, lồng nhau)", why: "Đúng, trang 22." }
    ],
    answer: ["a", "b", "e"],
    explanation: "X đệ quy nếu X ⇒* ω₁Xω₂. Trực tiếp: một bước (B → aB). Gián tiếp: qua nhiều bước (S ⇒ Ab ⇒ Sdb).",
    ref: "Bài 3 tr.22"
  },

  /* ======================= MỨC 3 – VẬN DỤNG ======================= */
  {
    id: "ch3-q15", type: "order", level: 3, tags: ["suy-dan", "suy-dan-trai-phai"],
    stem: "Với văn phạm số thực (`S → -A | A`, `A → B.B | B`, `B → CB | C`, `C → 0 | … | 9`), sắp xếp các dạng câu thành **suy dẫn trái** của xâu `-12.5`.",
    items: [
      { id: "s0", text: "`S`" }, { id: "s1", text: "`-A`" }, { id: "s2", text: "`-B.B`" },
      { id: "s3", text: "`-CB.B`" }, { id: "s4", text: "`-1B.B`" }, { id: "s5", text: "`-1C.B`" },
      { id: "s6", text: "`-12.B`" }, { id: "s7", text: "`-12.C`" }, { id: "s8", text: "`-12.5`" }
    ],
    answerOrder: ["s0", "s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"],
    explanation: "Luôn thay ký hiệu không kết thúc cực trái: S → -A; A → B.B; B (trái) → CB; C → 1; B → C; C → 2; B (phải) → C; C → 5. B bên phải chỉ được đụng tới khi phần bên trái đã toàn ký hiệu kết thúc.",
    ref: "Bài 3 tr.13, 17"
  }, {
    id: "ch3-q16", type: "multi", level: 3, partial: true, tags: ["suy-dan"],
    stem: "Với văn phạm số thực (`S → -A | A`, `A → B.B | B`, `B → CB | C`, `C → 0 | … | 9`), những xâu nào **thuộc L(G)**?",
    options: [
      { id: "a", text: "`-3.14`", why: "Thuộc: ví dụ của slide trang 15." },
      { id: "b", text: "`007`", why: "Thuộc: S ⇒ A ⇒ B, và B sinh dãy chữ số bất kỳ, kể cả số 0 ở đầu." },
      { id: "c", text: "`3.`", why: "Không thuộc: A → B.B đòi có dãy chữ số **sau** dấu chấm." },
      { id: "d", text: "`.5`", why: "Không thuộc: phải có dãy chữ số **trước** dấu chấm." },
      { id: "e", text: "`--1`", why: "Không thuộc: chỉ có một luật sinh dấu `-` (S → -A) và S chỉ xuất hiện ở gốc." },
      { id: "f", text: "`1.2.3`", why: "Không thuộc: chỉ A → B.B sinh dấu chấm và A chỉ xuất hiện một lần." }
    ],
    answer: ["a", "b"],
    explanation: "L(G) = { [-] d⁺ [ . d⁺ ] }: có thể có một dấu trừ, một dãy chữ số, và có thể thêm dấu chấm cùng một dãy chữ số nữa. Xâu thuộc L(G) khi suy dẫn được từ S thành đúng xâu đó.",
    ref: "Bài 3 tr.11, 13–14"
  }, {
    id: "ch3-q17", type: "cloze", level: 3, tags: ["suy-dan-trai-phai", "cay-suy-dan"],
    stem: "Văn phạm `S → SS | (S) | ε`. Hoàn thành **suy dẫn trái** của xâu `(())()`.",
    code: "S ⇒ SS\n  ⇒ {{b1}}\n  ⇒ ((S))S\n  ⇒ {{b2}}\n  ⇒ (())(S)\n  ⇒ {{b3}}",
    blanks: [
      { id: "b1", choices: ["(S)S", "S(S)", "(S)"], answer: "(S)S" },
      { id: "b2", choices: ["(())S", "((S))(S)", "(S)S"], answer: "(())S" },
      { id: "b3", choices: ["(())()", "(()())", "(())S"], answer: "(())()" }
    ],
    explanation: "- [1] Thay S **cực trái** bằng (S): `(S)S`. `S(S)` là thay S bên phải (suy dẫn phải).\n- [2] Ký hiệu cực trái lúc này là S trong `((S))`, thay bằng ε: `(())S`.\n- [3] S trong `(S)` → ε: `(())()`.\nCác luật dùng: S → SS, S → (S), S → (S), S → ε, S → (S), S → ε.",
    ref: "Bài 3 tr.17–19"
  }, {
    id: "ch3-q18", type: "cloze", level: 3, tags: ["khu-de-quy-trai"],
    stem: "Khử đệ quy trái cho `A → Ab | Ac | d`. Điền vào chỗ trống.",
    code: "A  → d{{b1}}\nA' → bA' | cA' | {{b2}}",
    blanks: [
      { id: "b1", choices: ["A'", "A", "bA'"], answer: "A'" },
      { id: "b2", choices: ["ε", "d", "dA'"], answer: "ε" }
    ],
    explanation: "α₁ = b, α₂ = c, β = d. Theo công thức: `A → dA'`, `A' → bA' | cA' | ε`. Nếu viết `A → dA` thì vẫn đệ quy (vô hạn); thiếu ε thì A' không bao giờ kết thúc. Ngôn ngữ: d(b|c)*.",
    ref: "Bài 3 tr.24"
  }, {
    id: "ch3-q19", type: "single", level: 3, tags: ["khu-de-quy-trai"],
    stem: "Kết quả khử đệ quy trái của `S → S0 | S1 | 1` là gì?",
    options: [
      { id: "a", text: "`S → 1S'`, `S' → 0S' | 1S' | ε`", why: "Đúng: β = 1, α₁ = 0, α₂ = 1." },
      { id: "b", text: "`S → 1S'`, `S' → 0S' | 1S'`", why: "Thiếu `S' → ε`: S' không bao giờ biến mất, ngôn ngữ thành rỗng." },
      { id: "c", text: "`S → S'1`, `S' → 0S' | 1S' | ε`", why: "S' đặt trước β: sinh các xâu **kết thúc** bằng 1 thay vì **bắt đầu** bằng 1, sai ngôn ngữ." },
      { id: "d", text: "`S → 1S' | S0`, `S' → 1S' | ε`", why: "Vẫn giữ luật đệ quy trái S → S0 và thiếu α = 0 trong S'." }
    ],
    answer: ["a"],
    explanation: "Ngôn ngữ gốc là 1(0|1)*: mọi xâu nhị phân bắt đầu bằng 1. Kết quả: S → βS' = 1S'; S' → αS' cho từng α, cộng thêm S' → ε.",
    ref: "Bài 3 tr.24"
  }, {
    id: "ch3-q20", type: "multi", level: 3, partial: true, tags: ["nhap-nhang", "suy-dan-trai-phai"],
    stem: "Văn phạm `E → E + E | E * E | ( E ) | id`. Chọn **tất cả** các dãy là **suy dẫn trái** hợp lệ của xâu `id * id + id`.",
    options: [
      { id: "a", text: "`E ⇒ E + E ⇒ E * E + E ⇒ id * E + E ⇒ id * id + E ⇒ id * id + id`", why: "Hợp lệ, ứng với cây (id * id) + id." },
      { id: "b", text: "`E ⇒ E * E ⇒ id * E ⇒ id * E + E ⇒ id * id + E ⇒ id * id + id`", why: "Hợp lệ, ứng với cây id * (id + id)." },
      { id: "c", text: "`E ⇒ E + E ⇒ E + id ⇒ E * E + id ⇒ id * E + id ⇒ id * id + id`", why: "Bước thứ hai thay E bên **phải**, nên không phải suy dẫn trái." },
      { id: "d", text: "`E ⇒ E * E ⇒ E * E + E ⇒ id * E + E ⇒ id * id + E ⇒ id * id + id`", why: "Bước thứ hai thay E bên phải (`E * E ⇒ E * E + E`), nên không phải suy dẫn trái." }
    ],
    answer: ["a", "b"],
    explanation: "Có **hai suy dẫn trái khác nhau** (hai cây khác nhau) cho cùng một xâu, nên văn phạm nhập nhằng. Hai cây cho hai thứ tự tính khác nhau.",
    ref: "Bài 3 tr.17, 20"
  }, {
    id: "ch3-q31", type: "single", level: 3, tags: ["khu-de-quy-trai"],
    stem: "Kết quả khử đệ quy trái của `A → Aa | b | c` là gì?",
    options: [
      { id: "a", text: "`A → bA' | cA'`, `A' → aA' | ε`", why: "Đúng: nối A' sau **mọi** β." },
      { id: "b", text: "`A → bA' | c`, `A' → aA' | ε`", why: "Chỉ nối A' sau β₁: mất các xâu `ca`, `caa`, …" },
      { id: "c", text: "`A → b | c | A'`, `A' → aA' | ε`", why: "A' đứng riêng: sinh `a`, `aa`, … là các xâu không thuộc ngôn ngữ gốc." },
      { id: "d", text: "`A → bA' | cA'`, `A' → aA'`", why: "Thiếu A' → ε nên A' không bao giờ biến mất." }
    ],
    answer: ["a"],
    explanation: "Ngôn ngữ gốc: (b|c)a*. β₁ = b, β₂ = c, α = a. Mỗi β phải được nối A' phía sau.",
    ref: "Bài 3 tr.24"
  }, {
    id: "ch3-q32", type: "cloze", level: 3, tags: ["khu-de-quy-trai", "epsilon"],
    stem: "Khử đệ quy trái cho `A → Ab | ε` (trường hợp **β = ε**). Điền vào chỗ trống.",
    code: "A  → {{b1}}\nA' → bA' | {{b2}}",
    blanks: [
      { id: "b1", choices: ["A'", "ε", "bA'"], answer: "A'" },
      { id: "b2", choices: ["ε", "b", "A"], answer: "ε" }
    ],
    explanation: "α = b, β = ε. Công thức cho A → βA' = εA' = A', và A' → bA' | ε. Ngôn ngữ vẫn là b* (gồm cả ε). Văn phạm tương đương gọn hơn là A → bA | ε.",
    ref: "Bài 3 tr.24"
  }, {
    id: "ch3-q33", type: "single", level: 3, tags: ["suy-dan", "ngon-ngu"],
    stem: "Văn phạm `S → aSb | ε` sinh ra ngôn ngữ nào?",
    options: [
      { id: "a", text: "{ aⁿbⁿ | n ≥ 0 }", why: "Đúng: mỗi lần dùng S → aSb thêm một a bên trái và một b bên phải; kết thúc bằng S → ε." },
      { id: "b", text: "{ aⁿbⁿ | n ≥ 1 }", why: "Thiếu ε: S ⇒ ε trực tiếp nên ε ∈ L(G)." },
      { id: "c", text: "{ aᵐbⁿ | m, n ≥ 0 }", why: "Số a và số b luôn bằng nhau, nên `aab` không thuộc L(G)." },
      { id: "d", text: "{ (ab)ⁿ | n ≥ 0 }", why: "Các a luôn đứng trước mọi b (S nằm **giữa** a và b), nên `abab` không thuộc L(G)." }
    ],
    answer: ["a"],
    explanation: "S ⇒ aSb ⇒ aaSbb ⇒ … ⇒ aⁿSbⁿ ⇒ aⁿbⁿ. Đây là đệ quy giữa, sinh cấu trúc lồng nhau, giống ngoặc cân bằng.",
    ref: "Bài 3 tr.14, 22"
  },

  /* ======================= MỨC 4 – VẬN DỤNG CAO ======================= */
  {
    id: "ch3-q21", type: "scenario", level: 4, tags: ["khu-de-quy-trai"],
    stem: "Một bạn chép lời giải khử đệ quy trái cho `E → E + T | T`, `T → T * F | F`, `F → ( E ) | id` như sau (giống trang 25 của slide):\n```\nE  → T E'\nE' → + T E' | T\nT  → F T'\nT' → * F T' | F\nF  → ( E ) | id\n```",
    lookup: ["ch03-khu-de-quy-trai"],
    parts: [{
      type: "single",
      stem: "So với công thức ở trang 24, lời giải sai ở đâu?",
      options: [
        { id: "a", text: "`E' → + T E' | T` và `T' → * F T' | F` phải là `| ε`", why: "Đúng: luật A' → ε trong công thức bị chép thành β." },
        { id: "b", text: "`E → T E'` phải là `E → E' T`", why: "A' đặt sau β, nên `E → T E'` là đúng." },
        { id: "c", text: "F phải khử đệ quy trái thành `F → ( E ) F'`", why: "F không có đệ quy trái nên giữ nguyên." },
        { id: "d", text: "Không sai chỗ nào", why: "Có sai: xem câu tiếp theo để thấy hậu quả." }
      ],
      answer: ["a"], explanation: "Công thức: A' → αA' | ε. Ở đây α của E là `+ T`, α của T là `* F`."
    }, {
      type: "single",
      stem: "Với văn phạm **đã chép** ở trên, xâu `id` có sinh được không?",
      options: [
        { id: "a", text: "Có: E ⇒ T E' ⇒ F T' E' ⇒ id …", why: "T' và E' không thể biến mất nên không dừng ở `id` được." },
        { id: "b", text: "Không: E' và T' không bao giờ biến mất; mỗi T sinh ít nhất `id id`, nên xâu ngắn nhất là `id id id id`", why: "Đúng: T' → F buộc thêm một F, E' → T buộc thêm một T." },
        { id: "c", text: "Không, vì văn phạm vẫn còn đệ quy trái", why: "Không còn đệ quy trái; lỗi nằm ở việc thiếu luật ε." },
        { id: "d", text: "Có, nhưng phải dùng F → ( E )", why: "Dùng F → ( E ) chỉ làm xâu dài thêm." }
      ],
      answer: ["b"], explanation: "Xâu ngắn nhất: E ⇒ TE' ⇒ FT'E' ⇒ id T' E' ⇒ id F E' ⇒ id id E' ⇒ id id T ⇒ … ⇒ `id id id id`. Văn phạm còn sinh các xâu không có toán tử, rõ ràng sai."
    }],
    explanation: "Slide trang 25 có lỗi chép: hai luật cuối của E' và T' phải là ε. Luôn đối chiếu với công thức tổng quát ở trang 24: A → β₁A' | … | βₘA', A' → α₁A' | … | αₙA' | ε.",
    ref: "Bài 3 tr.24–25"
  }, {
    id: "ch3-q22", type: "scenario", level: 4, tags: ["nhap-nhang", "khu-de-quy-trai"],
    stem: "Xuất phát từ văn phạm nhập nhằng `E → E + E | E * E | ( E ) | id`.",
    parts: [{
      type: "single",
      stem: "Bước 1: chọn văn phạm **không nhập nhằng** sinh cùng ngôn ngữ và bảo đảm `*` ưu tiên hơn `+`.",
      options: [
        { id: "a", text: "`E → E + T | T`, `T → T * F | F`, `F → ( E ) | id`", why: "Đúng: văn phạm trang 21." },
        { id: "b", text: "`E → E * T | T`, `T → T + F | F`, `F → ( E ) | id`", why: "Không nhập nhằng nhưng `+` nằm sâu hơn nên ưu tiên hơn `*`: sai ưu tiên." },
        { id: "c", text: "`E → E + E | T`, `T → T * T | F`, `F → ( E ) | id`", why: "Vẫn nhập nhằng: `id + id + id` có hai cây." },
        { id: "d", text: "`E → T + E | T * E | T`, `T → ( E ) | id`", why: "Không nhập nhằng nhưng `+` và `*` cùng một tầng, nên không có ưu tiên." }
      ],
      answer: ["a"], explanation: "Mỗi mức ưu tiên là một ký hiệu không kết thúc: E cho `+`, T cho `*`, F cho toán hạng."
    }, {
      type: "single",
      stem: "Bước 2: khử đệ quy trái cho văn phạm ở bước 1.",
      options: [
        { id: "a", text: "`E → TE'`, `E' → +TE' | ε`, `T → FT'`, `T' → *FT' | ε`, `F → (E) | id`", why: "Đúng." },
        { id: "b", text: "`E → TE'`, `E' → +TE' | T`, `T → FT'`, `T' → *FT' | F`, `F → (E) | id`", why: "Lỗi chép như slide trang 25: thiếu ε." },
        { id: "c", text: "`E → TE'`, `E' → +TE' | ε`, `T → T * F | F`, `F → (E) | id`", why: "Chưa khử đệ quy trái của T." },
        { id: "d", text: "`E → E'T`, `E' → E'+T | ε`, `T → T'F`, `T' → T'*F | ε`, `F → (E) | id`", why: "Đặt A' trước β và E' vẫn còn đệ quy trái." }
      ],
      answer: ["a"], explanation: "E: β = T, α = +T. T: β = F, α = *F. F không đệ quy trái."
    }, {
      type: "single",
      stem: "Bước 3: trong văn phạm ở **bước 1**, cây suy dẫn của `id + id * id` cho thấy điều gì?",
      options: [
        { id: "a", text: "Gốc dùng E → E + T; `id * id` nằm trọn trong cây con T, nên `*` được tính trước", why: "Đúng." },
        { id: "b", text: "Gốc dùng T → T * F, nên `+` được tính trước", why: "Gốc của mọi cây là E, không phải T." },
        { id: "c", text: "Gốc dùng E → E + T và `+` được tính trước vì đứng trước trong xâu", why: "Toán tử ở gốc được tính **sau cùng**." },
        { id: "d", text: "Có hai cây nên không xác định được", why: "Văn phạm bước 1 không nhập nhằng: chỉ có một cây." }
      ],
      answer: ["a"], explanation: "E → E + T: E trái ⇒ T ⇒ F ⇒ id; T phải ⇒ T * F ⇒ id * id. Đây là cây ở trang 21."
    }],
    explanation: "Chuỗi điển hình trước khi sang bài 7: khử nhập nhằng (phân tầng) → khử đệ quy trái → văn phạm dùng được cho phân tích tiền định. Khử đệ quy trái giữ nguyên ngôn ngữ và cấu trúc ưu tiên.",
    ref: "Bài 3 tr.20–25"
  }, {
    id: "ch3-q23", type: "single", level: 4, tags: ["de-quy", "khu-de-quy-trai"],
    stem: "Cho văn phạm `S → Aa | b`, `A → Sc | d`. Phát biểu nào đúng?",
    lookup: ["ch03-khu-de-quy-trai"],
    options: [
      { id: "a", text: "Có đệ quy trái **gián tiếp** (S ⇒ Aa ⇒ Sca). Áp công thức trang 24 cho từng luật riêng lẻ là không đủ; phải thế A vào S trước (S → Sca | da | b) rồi mới khử", why: "Đúng." },
      { id: "b", text: "Không có đệ quy trái, vì không luật nào có vế phải bắt đầu bằng chính vế trái", why: "Đó chỉ là đệ quy trái **trực tiếp**; định nghĩa dùng ⇒* nên S vẫn đệ quy trái." },
      { id: "c", text: "Có đệ quy trái; coi A như α và áp dụng công thức cho S → Aa là đủ", why: "S → Aa không có dạng S → Sα nên công thức không áp dụng được." },
      { id: "d", text: "Có đệ quy phải, cần khử đệ quy phải", why: "S ⇒ Aa ⇒ Sca: S xuất hiện ở **đầu** nên là đệ quy trái." }
    ],
    answer: ["a"],
    explanation: "Thế A → Sc | d vào S → Aa: S → Sca | da | b. Giờ có đệ quy trái trực tiếp với α = ca, β₁ = da, β₂ = b: S → daS' | bS', S' → caS' | ε. Slide bài 3 chỉ cho công thức đệ quy trái **trực tiếp**.",
    ref: "Bài 3 tr.22–24"
  }, {
    id: "ch3-q24", type: "scenario", level: 4, tags: ["nhap-nhang", "khu-de-quy-trai"],
    stem: "Cho văn phạm `S → aS | Sa | a`.",
    lookup: ["ch03-khu-de-quy-trai"],
    parts: [{
      type: "single",
      stem: "Xâu **ngắn nhất** có hai cây suy dẫn khác nhau là?",
      options: [
        { id: "a", text: "`aa`", why: "Đúng: S → aS (S → a) và S → Sa (S → a)." },
        { id: "b", text: "`a`", why: "Chỉ có một cây: S → a." },
        { id: "c", text: "`aaa`", why: "Có nhiều cây nhưng không phải xâu ngắn nhất." },
        { id: "d", text: "Không có, văn phạm không nhập nhằng", why: "`aa` có hai cây." }
      ],
      answer: ["a"], explanation: "Cây 1: S → aS, S → a. Cây 2: S → Sa, S → a. Hai suy dẫn trái: S ⇒ aS ⇒ aa và S ⇒ Sa ⇒ aa."
    }, {
      type: "single",
      stem: "Khử đệ quy trái cho văn phạm trên **bằng công thức ở trang 24** (nối S' sau mọi β).",
      options: [
        { id: "a", text: "`S → aSS' | aS'`, `S' → aS' | ε`", why: "Đúng: β₁ = aS, β₂ = a, α = a." },
        { id: "b", text: "`S → aS'`, `S' → aS' | ε`", why: "Bỏ mất β₁ = aS. Văn phạm này vẫn sinh đúng a⁺ và không còn đệ quy trái, nhưng không phải kết quả của công thức trang 24 (công thức nối S' sau **mọi** β)." },
        { id: "c", text: "`S → aS | aS'`, `S' → aS' | ε`", why: "Chỉ nối S' sau β₂, quên nối sau β₁." },
        { id: "d", text: "`S → aSS' | aS'`, `S' → aS'`", why: "Thiếu S' → ε." }
      ],
      answer: ["a"], explanation: "Đệ quy trái: S → Sa (α = a). Không đệ quy trái: S → aS (β₁ = aS), S → a (β₂ = a)."
    }, {
      type: "single",
      stem: "Văn phạm `S → aSS' | aS'`, `S' → aS' | ε` còn nhập nhằng không?",
      options: [
        { id: "a", text: "Còn: `aa` vẫn có hai suy dẫn trái S ⇒ aSS' ⇒ aaS'S' ⇒ aaS' ⇒ aa và S ⇒ aS' ⇒ aaS' ⇒ aa", why: "Đúng." },
        { id: "b", text: "Không, vì khử đệ quy trái luôn khử luôn nhập nhằng", why: "Hai tính chất độc lập; khử đệ quy trái giữ nguyên ngôn ngữ nhưng không bảo đảm chỉ có một cây." },
        { id: "c", text: "Không, vì văn phạm mới không còn đệ quy trái", why: "Không có đệ quy trái không có nghĩa là không nhập nhằng." },
        { id: "d", text: "Còn, nhưng chỉ với xâu `a`", why: "`a` chỉ có một cây: S → aS', S' → ε." }
      ],
      answer: ["a"], explanation: "Hai suy dẫn trái khác nhau cho `aa` nên văn phạm mới vẫn nhập nhằng."
    }],
    explanation: "Bài học: **khử đệ quy trái không khử nhập nhằng**. Muốn hết nhập nhằng phải thiết kế lại văn phạm, ví dụ S → aS | a.",
    ref: "Bài 3 tr.20–25"
  }, {
    id: "ch3-q34", type: "scenario", level: 4, tags: ["nhap-nhang"],
    stem: "Cần mở rộng văn phạm `E → E + T | T`, `T → T * F | F`, `F → ( E ) | id` để có thêm phép **trừ** `-` và **chia** `/`, theo quy ước toán học: `+`, `-` cùng mức ưu tiên; `*`, `/` cùng mức và cao hơn; các phép tính cùng mức thực hiện từ trái sang phải.",
    parts: [{
      type: "single",
      stem: "Nên đặt `-` và `/` vào tầng nào?",
      options: [
        { id: "a", text: "`-` cùng tầng với `+` (luật của E), `/` cùng tầng với `*` (luật của T)", why: "Đúng: cùng mức ưu tiên thì cùng tầng." },
        { id: "b", text: "Cả hai vào tầng F", why: "Khi đó `-` và `/` sẽ ưu tiên cao hơn cả `*`." },
        { id: "c", text: "`-` vào tầng T, `/` vào tầng E", why: "Đảo ưu tiên: `-` sẽ hơn `+`, `/` sẽ thấp hơn `*`." },
        { id: "d", text: "Thêm một tầng mới phía trên E cho `-`", why: "Khi đó `-` ưu tiên thấp hơn `+`, sai quy ước." }
      ],
      answer: ["a"], explanation: "Mỗi mức ưu tiên ứng với một tầng: tầng E chứa các phép cộng, trừ; tầng T chứa các phép nhân, chia."
    }, {
      type: "single",
      stem: "Chọn văn phạm đáp ứng **đủ** yêu cầu (không nhập nhằng, đúng ưu tiên, tính từ trái sang phải).",
      options: [
        { id: "a", text: "`E → E + T | E - T | T`, `T → T * F | T / F | F`, `F → ( E ) | id`", why: "Đúng: đệ quy trái nên `a - b - c` được nhóm thành `(a - b) - c`." },
        { id: "b", text: "`E → T + E | T - E | T`, `T → F * T | F / T | F`, `F → ( E ) | id`", why: "Không nhập nhằng, đúng ưu tiên, nhưng đệ quy phải nên `a - b - c` thành `a - (b - c)`: sai thứ tự tính." },
        { id: "c", text: "`E → E + E | E - E | T`, `T → T * T | T / T | F`, `F → ( E ) | id`", why: "Nhập nhằng: `id - id - id` có hai cây." },
        { id: "d", text: "`E → E + T | T`, `T → T * F | T - F | T / F | F`, `F → ( E ) | id`", why: "`-` bị đặt ở tầng T nên ưu tiên ngang `*`, sai quy ước." }
      ],
      answer: ["a"], explanation: "Đệ quy trái trong E → E - T làm phép bên trái nằm sâu hơn nên được tính trước. Đây là lý do văn phạm biểu thức gốc dùng đệ quy trái; bài 7 sẽ khử đệ quy trái này để phân tích tiền định."
    }],
    explanation: "Thiết kế văn phạm biểu thức: mỗi mức ưu tiên một tầng (tr.21); đệ quy trái cho phép tính từ trái sang phải. Ý về thứ tự kết hợp là mở rộng của slide, không có trực tiếp trong bài 3.",
    ref: "Bài 3 tr.21"
  },

  /* ======================= ĐỀ NÂNG CAO (design/ch03-nang-cao.md, đã duyệt 17/12/2026) =======================
     Mọi câu gắn thẻ "nang-cao". Ví dụ không có trong slide; đáp án kiểm bằng web/tools/check-ch03.js. */
  {
    id: "ch3-q35", type: "single", level: 1, tags: ["de-quy", "nang-cao"],
    stem: "Luật nào là **đệ quy trái trực tiếp**?",
    options: [
      { id: "a", text: "`A → A b c`", why: "Đúng: vế phải bắt đầu bằng chính A, dạng A → Aα với α = `b c`." },
      { id: "b", text: "`A → b A c`", why: "A nằm giữa vế phải: đệ quy **giữa**." },
      { id: "c", text: "`A → b c A`", why: "A nằm cuối vế phải: đệ quy **phải**." },
      { id: "d", text: "`A → B A`", why: "Có đệ quy (A xuất hiện ở vế phải) nhưng ký hiệu đầu vế phải là B, không phải A, nên không phải đệ quy trái **trực tiếp**." }
    ],
    answer: ["a"],
    explanation: "Đệ quy trái trực tiếp: A → Aα (ký hiệu **đầu** vế phải là A). Đệ quy phải: A → αA. Đệ quy giữa: A nằm giữa. Câu do Claude soạn (dạng bài thường gặp).",
    ref: "Bài 3 tr.22"
  }, {
    id: "ch3-q36", type: "multi", level: 2, tags: ["nhap-nhang", "khu-de-quy-trai", "nang-cao"],
    stem: "Chọn **tất cả** các phát biểu đúng.",
    lookup: ["ch03-khu-de-quy-trai"],
    options: [
      { id: "a", text: "Khử đệ quy trái theo công thức trang 24 giữ nguyên ngôn ngữ của văn phạm", why: "Đúng: văn phạm mới sinh đúng tập xâu cũ." },
      { id: "b", text: "Hai văn phạm sinh cùng một ngôn ngữ có thể một văn phạm nhập nhằng, văn phạm kia không", why: "Đúng: `E → E + E | E * E | ( E ) | id` nhập nhằng, còn văn phạm E/T/F ở trang 21 không nhập nhằng, mà cả hai cùng ngôn ngữ." },
      { id: "c", text: "Khử đệ quy trái giữ nguyên cây suy dẫn của mọi xâu", why: "Sai: có thêm ký hiệu mới A', cây đổi hình dạng (vd cây của `E → T E'` nghiêng sang phải)." },
      { id: "d", text: "Văn phạm không có đệ quy trái thì không nhập nhằng", why: "Sai: `S → a B | a C`, `B → b`, `C → b` không có đệ quy nào mà `ab` vẫn có hai cây." },
      { id: "e", text: "Nhập nhằng là tính chất của ngôn ngữ, không phụ thuộc văn phạm được chọn", why: "Sai: định nghĩa nói về cây suy dẫn **của văn phạm**. Cùng một ngôn ngữ vẫn có thể có văn phạm nhập nhằng và văn phạm không nhập nhằng." }
    ],
    answer: ["a", "b"],
    explanation: "Khử đệ quy trái giữ **ngôn ngữ** nhưng không giữ **cây**, và không liên quan tới nhập nhằng. Nhập nhằng là tính chất của **văn phạm**. Câu do Claude soạn.",
    ref: "Bài 3 tr.20–25"
  }, {
    id: "ch3-q38", type: "multi", level: 2, tags: ["suy-dan", "nhap-nhang", "nang-cao"],
    stem: "Văn phạm `S → A B C`, `A → a`, `B → b`, `C → c` và xâu `abc`. Chọn **tất cả** các phát biểu đúng.",
    options: [
      { id: "a", text: "`abc` có đúng 6 suy dẫn khác nhau", why: "Đúng: sau S ⇒ ABC, ba ký hiệu A, B, C được thay theo 3! = 6 thứ tự." },
      { id: "b", text: "`abc` có đúng 1 suy dẫn trái", why: "Đúng: suy dẫn trái buộc thay A, rồi B, rồi C." },
      { id: "c", text: "`abc` có đúng 1 cây suy dẫn", why: "Đúng: cả 6 suy dẫn dùng cùng 4 luật ở cùng vị trí, nên cùng một cây." },
      { id: "d", text: "Văn phạm nhập nhằng vì `abc` có 6 suy dẫn", why: "Sai: nhập nhằng cần hai **cây** khác nhau (hai suy dẫn **trái** khác nhau). 6 suy dẫn ở đây chỉ khác thứ tự thay." },
      { id: "e", text: "`abc` chỉ có 2 suy dẫn: một suy dẫn trái và một suy dẫn phải", why: "Sai: còn 4 suy dẫn trộn thứ tự, vd thay B trước rồi A rồi C." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Số suy dẫn không nói gì về nhập nhằng. Mỗi cây ứng với đúng một suy dẫn trái; ở đây có 1 cây nên có 1 suy dẫn trái, dù có tới 6 suy dẫn. Câu do Claude soạn.",
    ref: "Bài 3 tr.16–20"
  }, {
    id: "ch3-q39", type: "single", level: 2, ext: "part", tags: ["cay-suy-dan", "ket-hop", "nang-cao"],
    stem: "Văn phạm phép gán (ký hiệu bắt đầu `A`): `A → id = A | E`, `E → E + id | id`. Cây suy dẫn duy nhất của xâu `id = id = id + id` nhóm các phần như thế nào?",
    options: [
      { id: "a", text: "`id = ( id = ( id + id ) )`", why: "Đúng: A → id = A đệ quy phải, nên vế phải của `=` thứ nhất lại là một A chứa `=` thứ hai; phép `+` nằm trong E ở tầng sâu nhất." },
      { id: "b", text: "`( id = id ) = ( id + id )`", why: "Cách nhóm này cần luật dạng A → A = …, tức đệ quy trái. Văn phạm chỉ có A → id = A: bên trái `=` luôn là **một** `id`." },
      { id: "c", text: "`id = ( ( id = id ) + id )`", why: "E không chứa `=`, nên `id = id` không thể là toán hạng của `+`." },
      { id: "d", text: "Có hai cây: một cây nhóm trái, một cây nhóm phải", why: "Văn phạm phân tầng (A chứa E, E không chứa A), mỗi xâu chỉ có một cây." }
    ],
    answer: ["a"],
    explanation: "```\nA\n├─ id\n├─ =\n└─ A\n   ├─ id\n   ├─ =\n   └─ A\n      └─ E\n         ├─ E ── id\n         ├─ +\n         └─ id\n```\nĐệ quy **phải** (A → id = A) làm `=` nhóm từ phải sang (kết hợp phải); đệ quy **trái** (E → E + id) làm `+` nhóm từ trái sang. Ý về tính kết hợp là **mở rộng ngoài slide** (xem K8). Câu do Claude soạn.",
    ref: "Bài 3 tr.18–21"
  }, {
    id: "ch3-q40", type: "multi", level: 2, tags: ["nhap-nhang", "nang-cao"],
    stem: "Văn phạm `E → E + E | E ** E | ( E ) | ID`. Chọn **tất cả** các xâu có **ít nhất hai** cây suy dẫn.",
    options: [
      { id: "a", text: "`ID + ID + ID`", why: "Đúng: nhóm `(ID + ID) + ID` hoặc `ID + (ID + ID)`." },
      { id: "b", text: "`ID ** ID + ID`", why: "Đúng: văn phạm không quy định ưu tiên, nên `**` hay `+` đều có thể ở gốc." },
      { id: "c", text: "`( ID + ID ** ID )`", why: "Đúng: nhập nhằng nằm **trong** ngoặc: `+` và `**` cùng cấp ngoặc, nhóm được hai cách." },
      { id: "d", text: "`( ID + ID ) + ID`", why: "Chỉ một cây: ngoặc buộc `ID + ID` là một toán hạng; ngoài ngoặc chỉ còn một toán tử." },
      { id: "e", text: "`ID + ID`", why: "Chỉ một toán tử thì chỉ có một cách nhóm." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Với văn phạm này, một xâu có hai cây khi và chỉ khi có **hai toán tử nằm cùng một cấp ngoặc** (cùng ở ngoài, hoặc cùng ở trong một cặp ngoặc). Đây không phải mẹo mà là tiêu chí đúng: hai toán tử cùng cấp luôn nhóm được hai cách. Theo dạng đề EDAN65 (Lund) 2025, mục 2; xâu do Claude chọn.",
    ref: "Bài 3 tr.20"
  }, {
    id: "ch3-q37", type: "table", level: 3, adv: true, ext: true, mode: "text", tags: ["de-quy", "ket-hop", "nang-cao"],
    stem: "Giả sử các luật dưới đây nằm trong những văn phạm **không nhập nhằng**. Với mỗi luật, toán tử trong luật được nhóm theo kiểu nào? Gõ mã: `T` = kết hợp trái (`a op b op c` = `(a op b) op c`), `P` = kết hợp phải (`a op (b op c)`), `K` = luật không quyết định tính kết hợp. (`->` là toán tử kiểu hàm, như trong `int -> int -> int`.)",
    corner: "Luật", cols: ["Mã"],
    rows: ["E → E - T", "T → F ** T", "C → B -> C", "F → ( E )", "T → T / F"],
    answer: { "0|0": "T", "1|0": "P", "2|0": "P", "3|0": "K", "4|0": "T" },
    explanation: "- `E → E - T`: đệ quy **trái**, phép bên trái nằm sâu hơn nên tính trước: `T`.\n- `T → F ** T`: đệ quy **phải**: `P`.\n- `C → B -> C`: đệ quy phải, `int -> int -> int` = `int -> (int -> int)`: `P`.\n- `F → ( E )`: đệ quy **giữa**; luật chỉ tạo ngoặc, không có toán tử hai ngôi lặp lại nên không quyết định gì về kết hợp: `K`.\n- `T → T / F`: đệ quy trái: `T`.\n\n**Mở rộng ngoài slide**: slide không dùng từ \"kết hợp trái/phải\" (xem K8). Câu do Claude soạn.",
    ref: "Bài 3 tr.21–22 (mở rộng)"
  }, {
    id: "ch3-q41", type: "multi", level: 3, adv: true, ext: true, partial: true, tags: ["thiet-ke-van-pham", "nang-cao"],
    stem: "Ngôn ngữ danh sách tham số gồm các xâu `( )`, `( a )`, `( a , a )`, `( a , a , a )`, … (không có dấu phẩy thừa ở đầu, ở cuối hay hai dấu phẩy liền nhau). Ký hiệu bắt đầu là `P`. Chọn **tất cả** các văn phạm sinh **đúng** ngôn ngữ này (không thừa, không thiếu xâu nào).",
    options: [
      { id: "a", text: "`P → ( ) | ( L )`, `L → a | L , a`", why: "Đúng: L sinh `a`, `a , a`, … (ít nhất một `a`); `( )` có luật riêng." },
      { id: "b", text: "`P → ( L )`, `L → ε | M`, `M → a | M , a`", why: "Đúng: L rỗng cho `( )`, còn lại M sinh danh sách không rỗng." },
      { id: "c", text: "`P → ( L )`, `L → ε | a M`, `M → ε | , a M`", why: "Đúng: phần tử đầu là `a`, mỗi phần tử sau có dạng `, a`." },
      { id: "d", text: "`P → ( L )`, `L → ε | a | L , a`", why: "Sai: L → L , a với L → ε sinh `( , a )` (dấu phẩy đầu)." },
      { id: "e", text: "`P → ( L )`, `L → ε | a L | , a L`", why: "Sai: sinh `( a a )` (thiếu dấu phẩy) và cả `( , a )`." },
      { id: "f", text: "`P → ( L )`, `L → ε | a , L`", why: "Sai: sinh `( a , )` (dấu phẩy cuối) và không sinh được `( a )`." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Muốn kiểm một văn phạm, phải thử cả xâu **sai** chứ không chỉ xâu đúng: `( , a )`, `( a , )`, `( a a )`. Mẹo thiết kế: tách trường hợp rỗng ra riêng, phần không rỗng viết `M → a | M , a` (hoặc `a M`, `M → ε | , a M`). **Mở rộng ngoài slide** (slide không có bài thiết kế văn phạm). Câu do Claude soạn.",
    ref: "Bài 3 tr.12–14 (mở rộng)"
  }, {
    id: "ch3-q42", type: "single", level: 3, adv: true, tags: ["nhap-nhang", "cay-suy-dan", "nang-cao"],
    stem: "Văn phạm `E → E + E | ID`. Xâu `ID + ID + ID + ID` có bao nhiêu cây suy dẫn?",
    options: [
      { id: "a", text: "5", why: "Đúng: xem 5 cách nhóm trong lời giải." },
      { id: "b", text: "2", why: "Chỉ đếm hai cách nhóm cực trái và cực phải, bỏ sót 3 cách khác." },
      { id: "c", text: "3", why: "Đó là số toán tử, không phải số cây." },
      { id: "d", text: "4", why: "Đó là số toán hạng." },
      { id: "e", text: "6", why: "Đếm 3! thứ tự thực hiện ba phép `+`; nhưng cây `(a + b) + (c + d)` ứng với hai thứ tự mà chỉ là một cây." }
    ],
    answer: ["a"],
    explanation: "Đặt bốn toán hạng là a, b, c, d. Mỗi cây ứng với một cách đặt ngoặc đầy đủ:\n```\n((a + b) + c) + d\n(a + (b + c)) + d\n(a + b) + (c + d)\na + ((b + c) + d)\na + (b + (c + d))\n```\nĐếm có hệ thống: chọn phép `+` ở gốc (3 cách), rồi nhân số cây của hai bên: 1·2 + 1·1 + 2·1 = 5. Với 5 toán hạng có 14 cây. Câu do Claude soạn.",
    ref: "Bài 3 tr.18–20"
  }, {
    id: "ch3-q43", type: "single", level: 3, adv: true, ext: true, tags: ["ngon-ngu", "thiet-ke-van-pham", "nang-cao"],
    stem: "Văn phạm `S → a S b | a S | ε` sinh ra ngôn ngữ nào?",
    options: [
      { id: "a", text: "{ aⁿbᵐ | n ≥ m ≥ 0 }", why: "Đúng: mỗi lần dùng S → aSb thêm một cặp a, b; S → aS thêm một `a` lẻ. Số `a` luôn ≥ số `b`." },
      { id: "b", text: "{ aⁿbⁿ | n ≥ 0 }", why: "Bỏ quên luật S → aS: văn phạm còn sinh `a`, `aab`…" },
      { id: "c", text: "Mọi xâu dạng a…ab…b (a*b*)", why: "Không sinh được `b` hay `abb`: mỗi `b` phải đi cùng một `a`." },
      { id: "d", text: "{ aⁿbᵐ | m ≥ n ≥ 0 }", why: "Đảo chiều: thêm `a` lẻ chứ không thêm `b` lẻ." }
    ],
    answer: ["a"],
    explanation: "Các `a` luôn đứng trước các `b` (mọi `a` sinh ở bên trái S, mọi `b` ở bên phải). Mỗi `b` sinh cùng một `a` qua S → aSb, còn S → aS sinh thêm `a`. Vậy L = { aⁿbᵐ | n ≥ m ≥ 0 }. **Mở rộng ngoài slide** (xác định ngôn ngữ của văn phạm). Câu do Claude soạn.",
    ref: "Bài 3 tr.14"
  }, {
    id: "ch3-q44", type: "single", level: 3, adv: true, ext: true, tags: ["nhap-nhang", "ket-hop", "nang-cao"],
    stem: "Viết lại `E → E + E | E ** E | ( E ) | ID` thành văn phạm **không nhập nhằng**, sinh cùng ngôn ngữ, trong đó `**` có ưu tiên cao hơn `+`, `**` kết hợp **phải** và `+` kết hợp **trái**. Chọn văn phạm đúng (mọi bản đều có `F → ( E ) | ID`).",
    options: [
      { id: "a", text: "`E → E + T | T`, `T → F ** T | F`", why: "Đúng: `**` ở tầng sâu hơn nên ưu tiên cao hơn; T → F ** T đệ quy phải, E → E + T đệ quy trái." },
      { id: "b", text: "`E → E + T | T`, `T → T ** F | F`", why: "Không nhập nhằng và đúng ưu tiên, nhưng `ID ** ID ** ID` thành `(ID ** ID) ** ID`: `**` kết hợp trái." },
      { id: "c", text: "`E → T + E | T`, `T → F ** T | F`", why: "`+` thành kết hợp phải: `ID + ID + ID` = `ID + (ID + ID)`." },
      { id: "d", text: "`E → E + T | T`, `T → F ** F | F`", why: "Không sinh được `ID ** ID ** ID` (ngoài ngoặc): mất xâu của ngôn ngữ." },
      { id: "e", text: "`E → E + T | T`, `T → T ** T | F`", why: "Vẫn nhập nhằng: `ID ** ID ** ID` có hai cây." }
    ],
    answer: ["a"],
    explanation: "Ưu tiên quyết định **tầng** (tr.21); tính kết hợp quyết định **phía đệ quy**: đệ quy trái cho kết hợp trái, đệ quy phải cho kết hợp phải (K8). Ý về tính kết hợp là **mở rộng ngoài slide**. Theo dạng đề EDAN65 (Lund) 2025, mục 2.",
    ref: "Bài 3 tr.21 (mở rộng)"
  }, {
    id: "ch3-q45", type: "cloze", level: 3, adv: true, ext: true, tags: ["khu-de-quy-trai", "ket-hop", "nang-cao"],
    stem: "Văn phạm `E → E & T | T`, `T → F # T | F`, `F → ( E ) | ID` (hai toán tử `&` và `#`). Khử đệ quy trái **ở những luật cần khử**, giữ nguyên các luật còn lại.",
    code: "E  → T {{b1}}\nE' → & T E' | {{b2}}\nT  → {{b3}}\nF  → ( E ) | ID",
    blanks: [
      { id: "b1", choices: ["E'", "T'", "ε"], answer: "E'" },
      { id: "b2", choices: ["ε", "T E'", "& T"], answer: "ε" },
      { id: "b3", choices: ["F # T | F", "T # F | F", "F # F | F"], answer: "F # T | F" }
    ],
    explanation: "- [1] Công thức tr.24 với α = `& T`, β = `T`: `E → T E'`.\n- [2] `E' → & T E' | ε`. Chọn `T E'` thì sai ngôn ngữ; chọn `& T` thì E' không thể rỗng, mất xâu `ID`.\n- [3] `T → F # T | F` là đệ quy **phải**, không cần khử: **giữ nguyên**. `T # F | F` lại tạo đệ quy trái (và đổi `#` thành kết hợp trái); `F # F | F` mất xâu `ID # ID # ID`.\n\nTách tiền tố chung (`T → F T'`, `T' → # T | ε`) cũng là một cách viết đúng nhưng không bắt buộc. **Mở rộng ngoài slide** (tính kết hợp). Câu do Claude soạn.",
    ref: "Bài 3 tr.24"
  }, {
    id: "ch3-q51", type: "multi", level: 3, adv: true, ext: true, partial: true, tags: ["chinh-quy", "chomsky", "nang-cao"],
    stem: "Văn phạm `S → S c B | B`, `B → a B | b` (ký hiệu bắt đầu `S`). Chọn **tất cả** các biểu thức chính quy biểu diễn **đúng bằng** ngôn ngữ của văn phạm. (Ký hiệu như Bài 5: `+` là phép hợp, `*` là bao đóng.)",
    options: [
      { id: "a", text: "`a*b(ca*b)*`", why: "Đúng: B sinh a*b; S sinh B, rồi lặp lại `c B`." },
      { id: "b", text: "`(a*bc)*a*b`", why: "Đúng: cùng ngôn ngữ, chỉ đặt phần lặp ở đầu thay vì ở cuối." },
      { id: "c", text: "`(a*b + c)*`", why: "Thừa: sinh `ε`, `c`, `bb`, không thuộc ngôn ngữ." },
      { id: "d", text: "`(a*bc)*`", why: "Mọi xâu kết thúc bằng `c` (hoặc rỗng); không sinh được `b`, `ab`." },
      { id: "e", text: "`a*(bc)*b`", why: "Thiếu: không sinh được `bcab` (sau `c` không được có `a`). Chỉ thử vài xâu ngắn như `b`, `abcb` thì không phát hiện." },
      { id: "f", text: "Ngôn ngữ không chính quy vì S đệ quy trái", why: "Đệ quy trái chỉ là hình thức của luật, không quyết định lớp ngôn ngữ; ở đây đã viết được biểu thức chính quy." }
    ],
    answer: ["a", "b"],
    explanation: "B → aB | b sinh a*b. S → ScB | B sinh B (c B)*, tức a*b(ca*b)*. Một văn phạm phi ngữ cảnh vẫn có thể sinh ngôn ngữ **chính quy** (chính quy ⊂ phi ngữ cảnh, tr.7). Biểu thức chính quy học ở Bài 5 tr.33–34; câu này là **mở rộng ngoài slide** Bài 3. Theo dạng đề Oslo INF5110 (2011 #10c, 2012 #14c, 2013 #16a); văn phạm do Claude soạn.",
    ref: "Bài 3 tr.7–9; Bài 5 tr.33–34"
  }, {
    id: "ch3-q52", type: "table", level: 3, adv: true, ext: true, mode: "text", tags: ["chinh-quy", "chomsky", "nang-cao"],
    stem: "Với mỗi văn phạm (ký hiệu bắt đầu `S`), gõ mã của biểu thức chính quy biểu diễn **đúng bằng** ngôn ngữ của văn phạm, hoặc `N` nếu ngôn ngữ **không chính quy**. Mã: `X` = `a*bc*`, `Y` = `a*ba*b`, `Z` = `(a+b)*a`, `W` = `a(aa)*`, `N` = không chính quy. Một mã có thể dùng nhiều lần. (`+` là phép hợp, như Bài 5.)",
    corner: "Văn phạm", cols: ["Mã"],
    rows: ["G1: S → a S | S c | b", "G2: S → A A, A → a A | b", "G3: S → a S | b S | a", "G4: S → a S c | T, T → b T | ε", "G5: S → T a, T → a T | b T | ε", "G6: S → a S a | a"],
    answer: { "0|0": "X", "1|0": "Y", "2|0": "Z", "3|0": "N", "4|0": "Z", "5|0": "W" },
    explanation: "- G1: `a` thêm bên trái, `c` thêm bên phải một cách độc lập: a*bc* (`X`). Đệ quy hai phía mà vẫn chính quy.\n- G2: mỗi A là a*b, hai A nối nhau: a*ba*b (`Y`).\n- G3: xâu bất kỳ trên {a, b} kết thúc bằng `a`: (a+b)*a (`Z`).\n- G4: aⁿ b* cⁿ, số `c` phải bằng số `a`: phải **đếm** một số không bị chặn, ôtômat hữu hạn không làm được (`N`).\n- G5: T sinh (a+b)*, rồi thêm `a` cuối: cũng (a+b)*a (`Z`). Hai văn phạm khác nhau có thể cùng ngôn ngữ.\n- G6: thêm `a` hai bên mỗi lần nên số `a` luôn lẻ: a(aa)* (`W`). Đệ quy giữa mà vẫn chính quy, vì chỉ cần nhớ chẵn hay lẻ. Lưu ý a(aa)* là tập con thực sự của (a+b)*a nên `Z` sai.\n\nBài học: hình thức đệ quy của luật không quyết định lớp ngôn ngữ; điều quyết định là có phải nhớ một số **không bị chặn** hay không (lập luận trực giác; chứng minh chặt cần bổ đề bơm, ngoài chương trình). **Mở rộng ngoài slide**. Theo dạng đề Oslo INF5110; văn phạm do Claude soạn.",
    ref: "Bài 3 tr.7–9; Bài 5 tr.33–34"
  }, {
    id: "ch3-q53", type: "single", level: 3, adv: true, ext: true, tags: ["chinh-quy", "chomsky", "nang-cao"],
    stem: "Văn phạm khối lồng nhau `B → begin B end | x` sinh ngôn ngữ { beginⁿ x endⁿ | n ≥ 0 }. Phát biểu nào đúng?",
    options: [
      { id: "a", text: "Không chính quy: muốn đoán nhận, ôtômat phải nhớ còn bao nhiêu `begin` chưa đóng; số này không bị chặn, mà ôtômat hữu hạn chỉ có hữu hạn trạng thái", why: "Đúng: đây là lập luận trực giác \"phải đếm\"." },
      { id: "b", text: "Chính quy, biểu thức là `begin* x end*`", why: "Biểu thức này thừa xâu: `begin x end end` (số begin khác số end)." },
      { id: "c", text: "Không chính quy vì ngôn ngữ vô hạn", why: "Lý do sai: `a*` vô hạn mà vẫn chính quy." },
      { id: "d", text: "Không chính quy vì văn phạm nhập nhằng", why: "Văn phạm này không nhập nhằng (token đầu quyết định luật). Hơn nữa nhập nhằng là tính chất của văn phạm, không quyết định lớp ngôn ngữ." },
      { id: "e", text: "Chính quy vì mỗi vế phải có tối đa một ký hiệu không kết thúc", why: "Văn phạm có tối đa một ký hiệu không kết thúc ở vế phải (văn phạm tuyến tính) chưa chắc sinh ngôn ngữ chính quy; chính văn phạm này là phản ví dụ." }
    ],
    answer: ["a"],
    explanation: "Ngôn ngữ lập trình là phi ngữ cảnh chứ không chính quy chính vì các cấu trúc lồng nhau như begin … end, ngoặc: ôtômat **đẩy xuống** dùng ngăn xếp để đếm, ôtômat **hữu hạn** thì không (tr.9). Lập luận ở đây là trực giác; chứng minh chặt cần bổ đề bơm (ngoài chương trình). **Mở rộng ngoài slide**. Theo dạng đề Oslo INF5110; văn phạm do Claude soạn.",
    ref: "Bài 3 tr.7–9"
  }, {
    id: "ch3-q46", type: "scenario", level: 4, adv: true, ext: true, tags: ["nhap-nhang", "thiet-ke-van-pham", "nang-cao"],
    stem: "Văn phạm `S → a S b | a S | ε`.",
    parts: [{
      type: "single",
      stem: "Xâu **ngắn nhất** có hai cây suy dẫn là xâu nào?",
      options: [
        { id: "a", text: "`aab`", why: "Đúng: `b` đi cùng `a` thứ nhất (S → aSb, rồi S → aS) hoặc `a` thứ hai (S → aS, rồi S → aSb)." },
        { id: "b", text: "`ab`", why: "Chỉ một cây: S → aSb, S → ε. Dùng S → aS trước thì không còn cách sinh `b`." },
        { id: "c", text: "`aabb`", why: "Chỉ một cây: hai `b` cần hai lần S → aSb, ghép đúng với hai `a`. Lại dài hơn `aab`." },
        { id: "d", text: "Không có: văn phạm không nhập nhằng", why: "`aab` có hai cây." }
      ],
      answer: ["a"], explanation: "Nhập nhằng xuất hiện khi có `a` thừa: không quyết định được `a` nào là `a` lẻ."
    }, {
      type: "multi", partial: true,
      stem: "Chọn **tất cả** các văn phạm sinh **cùng ngôn ngữ** với văn phạm trên và **không nhập nhằng**.",
      options: [
        { id: "a", text: "`S → a S | T`, `T → a T b | ε`", why: "Đúng: các `a` lẻ sinh trước (ở ngoài), các cặp a…b sinh sau, nên mỗi xâu chỉ một cách." },
        { id: "b", text: "`S → a S b | T`, `T → a T | ε`", why: "Đúng: các cặp sinh trước (ở ngoài), `a` lẻ sinh trong T, ở giữa." },
        { id: "c", text: "`S → a S b | a S | a | ε`", why: "Cùng ngôn ngữ nhưng vẫn nhập nhằng (thêm luật không bỏ được hai cách sinh của `aab`)." },
        { id: "d", text: "`S → a S b | T`, `T → a T | a`", why: "Không nhập nhằng nhưng mất xâu: không sinh được `ε` và `ab` (T luôn sinh ít nhất một `a`)." }
      ],
      answer: ["a", "b"], explanation: "Cách khử nhập nhằng: ép một **thứ tự** sinh cố định cho hai loại `a` (lẻ và có cặp)."
    }],
    explanation: "Ngôn ngữ là { aⁿbᵐ | n ≥ m ≥ 0 }. Văn phạm gốc nhập nhằng vì không quy định `a` lẻ nằm ở đâu; văn phạm đúng tách hai loại `a` ra hai ký hiệu và cố định thứ tự. Kiểm bằng script: cùng ngôn ngữ và không nhập nhằng với mọi xâu tới 9 ký hiệu; lập luận tổng quát: trong văn phạm `S → a S | T`, `T → a T b | ε`, số lần dùng S → aS phải bằng n − m và chúng đứng trước mọi T → aTb, nên cây là duy nhất. **Mở rộng ngoài slide** (thiết kế văn phạm). Theo dạng đề EDAN65 (Lund) 2024, mục 2(a); văn phạm do Claude soạn.",
    ref: "Bài 3 tr.14, 20 (mở rộng)"
  }, {
    id: "ch3-q47", type: "scenario", level: 4, adv: true, tags: ["nhap-nhang", "nang-cao"],
    stem: "Ba văn phạm cho ngôn ngữ ngoặc cân bằng:\n```\nG1: S → ( S ) S | ε\nG2: S → ( S ) S | S ( S ) | ε\nG3: S → S ( S ) | ε\n```",
    parts: [{
      type: "multi", partial: true,
      stem: "Chọn **tất cả** các phát biểu đúng.",
      options: [
        { id: "a", text: "Ba văn phạm sinh cùng một ngôn ngữ", why: "Đúng: đều là ngôn ngữ ngoặc cân bằng." },
        { id: "b", text: "G1 không nhập nhằng", why: "Đúng: cặp ngoặc đầu tiên `( … )` của xâu được xác định duy nhất, phần sau nó là S còn lại." },
        { id: "c", text: "G3 không nhập nhằng", why: "Đúng: đối xứng với G1, tách cặp ngoặc **cuối cùng**." },
        { id: "d", text: "G2 nhập nhằng, và xâu ngắn nhất có hai cây là `( )`", why: "Đúng: `( )` sinh bằng S → ( S ) S hoặc S → S ( S ), mỗi S con là ε." },
        { id: "e", text: "G2 nhập nhằng nên mọi văn phạm sinh ngôn ngữ này đều nhập nhằng", why: "Sai: G1, G3 cùng ngôn ngữ mà không nhập nhằng. Nhập nhằng là tính chất của văn phạm." },
        { id: "f", text: "G2 là luật của G1 gộp với luật của G3; gộp hai văn phạm không nhập nhằng thì vẫn không nhập nhằng", why: "Sai: mỗi xâu có một cây theo G1 **và** một cây theo G3, gộp lại thành ít nhất hai cây." }
      ],
      answer: ["a", "b", "c", "d"], explanation: "Gộp hai văn phạm cùng ngôn ngữ gần như luôn tạo nhập nhằng."
    }, {
      type: "single",
      stem: "Xâu `( ) ( )` có bao nhiêu cây suy dẫn trong **G2**?",
      options: [
        { id: "a", text: "4", why: "Đúng: kiểm bằng script đếm cây (quy hoạch động)." },
        { id: "b", text: "2", why: "Chỉ đếm một cây theo kiểu G1 và một cây theo kiểu G3; bỏ sót các cây trộn hai kiểu luật." },
        { id: "c", text: "3", why: "Bỏ sót một cây trộn." },
        { id: "d", text: "5", why: "Đếm thừa." }
      ],
      answer: ["a"], explanation: "Gốc S → ( S ) S: S trong ngoặc là ε, S sau sinh `( )` có 2 cây → 2 cây. Gốc S → S ( S ): S đầu sinh `( )` có 2 cây, S trong ngoặc là ε → 2 cây. Tổng 4."
    }],
    explanation: "Văn phạm khác câu tự luận `S → SS | (S) | ε` của bài này. Ý chính: cùng một ngôn ngữ có văn phạm nhập nhằng và văn phạm không nhập nhằng; tính không nhập nhằng **không** bảo toàn khi gộp luật. Đã kiểm bằng script: ba văn phạm cùng ngôn ngữ và G1, G3 không nhập nhằng với mọi xâu tới 12 ký hiệu. Câu do Claude soạn.",
    ref: "Bài 3 tr.18–20"
  }, {
    id: "ch3-q48", type: "scenario", level: 4, adv: true, tags: ["nhap-nhang", "thiet-ke-van-pham", "nang-cao"],
    stem: "Văn phạm câu lệnh if (if-else treo), ký hiệu bắt đầu `S`, `E` và `other` là ký hiệu kết thúc:\n```\nS → if E then S | if E then S else S | other\n```",
    parts: [{
      type: "single",
      stem: "Câu **ngắn nhất** có hai cây suy dẫn là câu nào?",
      options: [
        { id: "a", text: "`if E then if E then other else other`", why: "Đúng: `else` có thể thuộc if trong hoặc if ngoài." },
        { id: "b", text: "`if E then other else other`", why: "Chỉ một if, `else` chỉ có một chỗ để gắn." },
        { id: "c", text: "`if E then if E then other`", why: "Không có `else` thì mỗi if chỉ có một cách đọc." },
        { id: "d", text: "Không có câu nào: văn phạm không nhập nhằng", why: "Câu `if E then if E then other else other` có hai cây." }
      ],
      answer: ["a"], explanation: "Cần ít nhất hai `if` và một `else`."
    }, {
      type: "single",
      stem: "Hầu hết ngôn ngữ dùng quy tắc \"`else` gắn với `if` chưa có else **gần nhất**\". Theo quy tắc đó, câu ở ý trước được hiểu thế nào?",
      options: [
        { id: "a", text: "`if E then ( if E then other else other )`", why: "Đúng: if gần `else` nhất là if trong." },
        { id: "b", text: "`if E then ( if E then other ) else other`", why: "`else` gắn với if ngoài: ngược quy tắc." },
        { id: "c", text: "Cả hai cách đều đúng theo quy tắc", why: "Quy tắc chọn đúng một cách." },
        { id: "d", text: "Câu không hợp lệ theo quy tắc", why: "Câu vẫn hợp lệ, chỉ cần chọn cách hiểu." }
      ],
      answer: ["a"], explanation: "Quy tắc else gần nhất chọn cây mà `else` nằm trong if trong."
    }, {
      type: "multi", partial: true,
      stem: "Chọn **tất cả** các văn phạm **không nhập nhằng**, sinh **cùng ngôn ngữ** và chọn đúng cây theo quy tắc else gần nhất. Mọi bản đều có `S → M | U` và `M → if E then M else M | other` (M: câu \"đóng\", mọi if đều đã có else; U: câu \"mở\").",
      options: [
        { id: "a", text: "`U → if E then S | if E then M else U`", why: "Đúng: trước `else` luôn là một câu đóng M, nên `else` không thể bỏ qua một if mở." },
        { id: "b", text: "`U → if E then M | if E then U | if E then M else U`", why: "Đúng: tách `if E then S` thành hai trường hợp S = M và S = U; cùng ngôn ngữ, không nhập nhằng." },
        { id: "c", text: "`U → if E then S | if E then S else U`", why: "Sai: vẫn nhập nhằng, vì phần trước `else` là S, có thể là một if mở. Vd `if E then if E then other else if E then other` có hai cây." },
        { id: "d", text: "`U → if E then M | if E then M else U`", why: "Sai: mất câu `if E then if E then other` (then-part của if mở không được là câu mở)." }
      ],
      answer: ["a", "b"], explanation: "Ý chính: phần nằm giữa `then` và `else` phải là câu **đóng**."
    }],
    explanation: "Đã kiểm bằng script: hai văn phạm đúng sinh cùng ngôn ngữ với văn phạm gốc và không nhập nhằng với mọi câu tới 11 token; với câu ở ý 1, cây duy nhất có if ngoài dùng `U → if E then S`, tức `else` thuộc if trong. Lập luận tổng quát: M không chứa if mở, nên `else` sau một M không thể thuộc if nào bên trong M. Theo bài giảng L04 EDAN65 (Lund) 2025 (ví dụ if-else treo); các phương án do Claude soạn.",
    ref: "Bài 3 tr.20"
  }, {
    id: "ch3-q49", type: "scenario", level: 4, adv: true, ext: true, tags: ["khu-de-quy-trai", "ket-hop", "nang-cao"],
    stem: "Văn phạm `E → E - T | T`, `T → num` và biểu thức `8 - 3 - 2`.",
    parts: [{
      type: "single",
      stem: "Tính giá trị theo **cây suy dẫn của văn phạm gốc** (mỗi nút E → E - T lấy giá trị E con trừ giá trị T).",
      options: [
        { id: "a", text: "3", why: "Đúng: đệ quy trái nhóm thành (8 − 3) − 2 = 3." },
        { id: "b", text: "7", why: "Đó là 8 − (3 − 2): cách nhóm phải, không phải cây của văn phạm này." },
        { id: "c", text: "13", why: "Cộng mọi số, bỏ qua dấu trừ." },
        { id: "d", text: "−3", why: "3 − (8 − 2): sai thứ tự toán hạng." }
      ],
      answer: ["a"], explanation: "E → E - T: E con bên trái chứa `8 - 3`, nên tính trước."
    }, {
      type: "single",
      stem: "Khử đệ quy trái được `E → T E'`, `E' → - T E' | ε`, `T → num`. Cây của `8 - 3 - 2` theo văn phạm mới có hình dạng thế nào?",
      options: [
        { id: "a", text: "Nghiêng phải: E' thứ nhất chứa `- 3` và một E' con; E' con chứa `- 2` và E' → ε", why: "Đúng: E' → - T E' đệ quy phải." },
        { id: "b", text: "Vẫn nghiêng trái như cây gốc", why: "Văn phạm mới không còn đệ quy trái, các E' lồng về bên phải." },
        { id: "c", text: "Văn phạm mới có hai cây cho xâu này", why: "Văn phạm mới không nhập nhằng: mỗi `- num` ứng với đúng một E'." },
        { id: "d", text: "Văn phạm mới không sinh được xâu này", why: "Khử đệ quy trái giữ nguyên ngôn ngữ." }
      ],
      answer: ["a"], explanation: "Cây mới: `E → 8 E'₁`, `E'₁ → - 3 E'₂`, `E'₂ → - 2 E'₃`, `E'₃ → ε`."
    }, {
      type: "single",
      stem: "Một bạn viết hàm tính giá trị **bám theo hình dạng cây mới**, với quy tắc: E' → - T E'₁ cho `E'.val = T.val − E'₁.val`; E' → ε cho `E'.val = 0`; E → T E' cho `E.val = T.val − E'.val`. Hàm trả về bao nhiêu với `8 - 3 - 2`?",
      options: [
        { id: "a", text: "7", why: "Đúng: E'₂ = 2 − 0 = 2; E'₁ = 3 − 2 = 1; E = 8 − 1 = 7." },
        { id: "b", text: "3", why: "3 là giá trị **đúng** của biểu thức, nhưng câu hỏi là hàm này trả về gì; theo quy tắc đã cho, hàm trả về 7." },
        { id: "c", text: "1", why: "Đó là E'₁.val; quên bước cuối E.val = 8 − E'.val." },
        { id: "d", text: "13", why: "Cộng mọi số." }
      ],
      answer: ["a"], explanation: "Hàm bám cây nghiêng phải nên tính như 8 − (3 − 2): sai so với cách hiểu thông thường."
    }, {
      type: "single",
      stem: "Rút ra kết luận nào?",
      options: [
        { id: "a", text: "Khử đệ quy trái giữ ngôn ngữ nhưng đổi cấu trúc cây; phải xử lý tính kết hợp riêng khi dựng cây cú pháp hoặc tính ngữ nghĩa (vd truyền giá trị đã tính từ trái sang phải)", why: "Đúng." },
        { id: "b", text: "Không được khử đệ quy trái cho văn phạm có phép trừ", why: "Vẫn khử được và vẫn cần khử để phân tích trên xuống; chỉ cần tính giá trị đúng cách." },
        { id: "c", text: "Khử đệ quy trái làm đổi ngôn ngữ nên giá trị bị đổi", why: "Ngôn ngữ không đổi; thứ đổi là hình dạng cây." },
        { id: "d", text: "Giá trị 3 ở ý đầu là sai, 7 mới đúng", why: "Theo quy ước toán học, `8 - 3 - 2` = 3." }
      ],
      answer: ["a"], explanation: "Khử đệ quy trái là bước để phân tích tiền định (Bài 7); việc dựng cây đúng kết hợp thuộc phần phân tích ngữ nghĩa (Bài 9, 10)."
    }],
    explanation: "Đã kiểm bằng script: cây gốc cho 3, hàm bám cây mới theo đúng quy tắc trong đề trả về 7, và hai văn phạm cùng ngôn ngữ. Đề ghi rõ quy tắc tính để chỉ có một đáp án. **Mở rộng ngoài slide** (tính kết hợp). Theo bài giảng L04 EDAN65 (Lund) 2025: sau khi viết lại văn phạm, cây khác cây mong muốn nên phải dựng cây cú pháp riêng.",
    ref: "Bài 3 tr.24–25 (mở rộng)"
  }, {
    id: "ch3-q50", type: "scenario", level: 4, adv: true, ext: true, tags: ["de-quy", "khu-de-quy-trai", "nhap-nhang", "nang-cao"],
    stem: "Văn phạm `S → A S a | b`, `A → c | ε` (ký hiệu bắt đầu `S`). Văn phạm sinh ngôn ngữ { cᵏ b aⁿ | k ≤ n }.",
    parts: [{
      type: "single",
      stem: "Ký hiệu nào **đệ quy trái** (X ⇒* Xω với ít nhất một bước)?",
      options: [
        { id: "a", text: "Chỉ S", why: "Đúng: S ⇒ A S a ⇒ S a (dùng A → ε)." },
        { id: "b", text: "Không ký hiệu nào", why: "Chỉ nhìn ký hiệu đầu vế phải (A hoặc b) là chưa đủ: A sinh được ε nên S lộ ra ở đầu." },
        { id: "c", text: "Cả S và A", why: "A chỉ sinh `c` hoặc ε, không sinh lại A." },
        { id: "d", text: "Chỉ A", why: "A không đệ quy." }
      ],
      answer: ["a"], explanation: "Đệ quy trái **ẩn** qua ký hiệu rỗng được: không có vòng giữa hai ký hiệu như đệ quy gián tiếp thông thường."
    }, {
      type: "single",
      stem: "Chọn văn phạm khử đệ quy trái **đúng** (cùng ngôn ngữ, không còn đệ quy trái).",
      options: [
        { id: "a", text: "`S → c S a S' | b S'`, `S' → a S' | ε`", why: "Đúng: thế A vào trước: S → S a | c S a | b; rồi áp công thức tr.24 với α = `a`, β₁ = `c S a`, β₂ = `b`." },
        { id: "b", text: "`S → A S a S' | b S'`, `S' → a S' | ε`, `A → c | ε`", why: "Cùng ngôn ngữ nhưng **vẫn đệ quy trái**: S ⇒ A S a S' ⇒ S a S'. Phải thế A trước." },
        { id: "c", text: "`S → c S a | b`", why: "Bỏ nhánh A → ε: mất `ba`, `baa`, `cbaa`." },
        { id: "d", text: "`S → c S a S' | b S'`, `S' → a S'`", why: "Quên S' → ε: S' không bao giờ biến mất, ngôn ngữ thành rỗng." }
      ],
      answer: ["a"], explanation: "Thế A → c | ε vào S → A S a được S → c S a | S a; giờ mới thấy đệ quy trái trực tiếp."
    }, {
      type: "single",
      stem: "Xâu `c b a a` có bao nhiêu cây trong văn phạm **gốc** và trong văn phạm **sau khử** (phương án đúng ở ý trước)?",
      options: [
        { id: "a", text: "2 và 2", why: "Đúng: `c` có thể do lần dùng S → A S a ở ngoài hay ở trong sinh ra; văn phạm mới giữ nguyên sự lựa chọn đó." },
        { id: "b", text: "2 và 1", why: "Khử đệ quy trái **không** khử nhập nhằng." },
        { id: "c", text: "1 và 1", why: "Bỏ sót: `c` có thể thuộc tầng ngoài hoặc tầng trong." },
        { id: "d", text: "1 và 2", why: "Văn phạm gốc đã có hai cây." }
      ],
      answer: ["a"], explanation: "`c b a a` cũng là xâu ngắn nhất có hai cây."
    }],
    explanation: "Định nghĩa đệ quy dùng ⇒* nên phải tính cả các bước dùng luật ε. Công thức tr.24 chỉ dùng được sau khi đưa về đệ quy trái trực tiếp: thế ký hiệu rỗng được (ở đây A) vào trước. Khác câu đệ quy gián tiếp S → Aa, A → Sc của bài này: ở đây không có vòng S → A → S. Đã kiểm bằng script (cùng ngôn ngữ tới 10 ký hiệu, phát hiện đệ quy trái kể cả qua ε, đếm cây). **Mở rộng ngoài slide**. Câu do Claude soạn.",
    ref: "Bài 3 tr.22–24 (mở rộng)"
  },

  /* ======================= TỰ LUẬN TỪNG BƯỚC ======================= */
  {
    id: "ch3-tl1", type: "scenario", level: 3, essay: true, tags: ["suy-dan-trai-phai", "cay-suy-dan"],
    stem: "**Tự luận.** Cho văn phạm số thực `S → -A | A`, `A → B.B | B`, `B → CB | C`, `C → 0 | 1 | … | 9` (ký hiệu bắt đầu là `S`). Với xâu `-40.25`: (1) viết suy dẫn trái, (2) viết suy dẫn phải, (3) vẽ cây suy dẫn. Hãy làm ra giấy trước, rồi trả lời các câu kiểm tra dưới đây và đối chiếu lời giải.",
    parts: [{
      type: "single",
      stem: "Suy dẫn trái của `-40.25` có bao nhiêu bước (số lần dùng `⇒`)?",
      options: [
        { id: "a", text: "10" }, { id: "b", text: "8", why: "Thiếu các bước B → C." },
        { id: "c", text: "6", why: "Chỉ đếm các bước sinh chữ số và dấu." }, { id: "d", text: "12" }
      ],
      answer: ["a"], explanation: "S → -A, A → B.B, hai lần B → CB, hai lần B → C, bốn lần C → chữ số: 1 + 1 + 2 + 2 + 4 = 10."
    }, {
      type: "single",
      stem: "Trong suy dẫn **phải** của xâu `-40.25`, dạng câu ngay sau `-B.CB` là gì?",
      options: [
        { id: "a", text: "`-B.CC`", why: "Đúng: thay B cực phải bằng C." },
        { id: "b", text: "`-CB.CB`", why: "Đó là thay B bên trái." },
        { id: "c", text: "`-B.2B`", why: "Thay C, không phải ký hiệu cực phải." },
        { id: "d", text: "`-B.CCB`", why: "Thay B cực phải bằng CB là một bước suy dẫn phải hợp lệ về mặt văn phạm, nhưng dẫn tới ba chữ số sau dấu chấm, không thể ra xâu `-40.25` (phần thập phân `25` chỉ có hai chữ số)." }
      ],
      answer: ["a"], explanation: "Ký hiệu không kết thúc cực phải của `-B.CB` là B cuối cùng."
    }, {
      type: "single",
      stem: "Trong cây suy dẫn, nút A có những con nào?",
      options: [
        { id: "a", text: "Ba con: B, `.`, B", why: "Đúng: luật A → B.B." },
        { id: "b", text: "Hai con: B, B", why: "Thiếu nút lá `.`; mọi ký hiệu ở vế phải đều là một nút con." },
        { id: "c", text: "Một con: B", why: "Đó là luật A → B, dùng cho số nguyên." },
        { id: "d", text: "Hai con: `-`, A", why: "Đó là con của S." }
      ],
      answer: ["a"], explanation: "Tính chất 4: nút A có các con X₁ … Xₖ thì có luật A → X₁ … Xₖ."
    }],
    solution: "**(1) Suy dẫn trái:**\n```\nS ⇒ -A ⇒ -B.B ⇒ -CB.B ⇒ -4B.B ⇒ -4C.B ⇒ -40.B ⇒ -40.CB ⇒ -40.2B ⇒ -40.2C ⇒ -40.25\n```\n**(2) Suy dẫn phải:**\n```\nS ⇒ -A ⇒ -B.B ⇒ -B.CB ⇒ -B.CC ⇒ -B.C5 ⇒ -B.25 ⇒ -CB.25 ⇒ -CC.25 ⇒ -C0.25 ⇒ -40.25\n```\n**(3) Cây suy dẫn:**\n```\nS\n├─ -\n└─ A\n   ├─ B\n   │  ├─ C ── 4\n   │  └─ B\n   │     └─ C ── 0\n   ├─ .\n   └─ B\n      ├─ C ── 2\n      └─ B\n         └─ C ── 5\n```\nCả hai suy dẫn dùng cùng các luật, chỉ khác thứ tự thay; chúng ứng với **cùng một cây**.",
    explanation: "**Dễ mất điểm:** gộp nhiều bước thay vào một dấu `⇒`; trong suy dẫn phải lại thay ký hiệu bên trái; vẽ `B → C B` thành `B → B C`.",
    ref: "Bài 3 tr.13–19"
  }, {
    id: "ch3-tl2", type: "scenario", level: 4, essay: true, tags: ["nhap-nhang", "cay-suy-dan"],
    stem: "**Tự luận.** Chứng minh văn phạm `S → SS | (S) | ε` là nhập nhằng. Hãy làm ra giấy trước, rồi trả lời các câu kiểm tra và đối chiếu lời giải.",
    parts: [{
      type: "single",
      stem: "Để chứng minh văn phạm nhập nhằng, cần chỉ ra điều gì?",
      options: [
        { id: "a", text: "Một xâu có hai suy dẫn trái khác nhau (hai cây khác nhau)", why: "Đúng." },
        { id: "b", text: "Một xâu có một suy dẫn trái và một suy dẫn phải khác nhau", why: "Mọi cây đều có suy dẫn trái và phải khác nhau; không chứng minh được gì." },
        { id: "c", text: "Văn phạm có đệ quy trái", why: "Đệ quy trái không kéo theo nhập nhằng." },
        { id: "d", text: "Văn phạm có luật ε", why: "Có luật ε không kéo theo nhập nhằng, vd S → aSb | ε không nhập nhằng." }
      ],
      answer: ["a"], explanation: "Định nghĩa: tồn tại xâu có hai cây suy dẫn khác nhau."
    }, {
      type: "multi",
      stem: "Chọn **tất cả** các suy dẫn trái hợp lệ của xâu `()()()`.",
      options: [
        { id: "a", text: "`S ⇒ SS ⇒ SSS ⇒ (S)SS ⇒ ()SS ⇒ ()(S)S ⇒ ()()S ⇒ ()()(S) ⇒ ()()()`", why: "Hợp lệ: S cực trái được thay bằng SS, cây nhóm (()()) với ()." },
        { id: "b", text: "`S ⇒ SS ⇒ (S)S ⇒ ()S ⇒ ()SS ⇒ ()(S)S ⇒ ()()S ⇒ ()()(S) ⇒ ()()()`", why: "Hợp lệ: S bên phải được thay bằng SS, cây nhóm () với (()())." },
        { id: "c", text: "`S ⇒ SS ⇒ S(S) ⇒ S() ⇒ SS() ⇒ …`", why: "Bước thứ hai thay S bên phải: không phải suy dẫn trái." },
        { id: "d", text: "`S ⇒ (S) ⇒ (SS) ⇒ …`", why: "Gốc dùng S → (S) thì xâu phải có dạng `( … )` bao ngoài cùng, không ra `()()()`." }
      ],
      answer: ["a", "b"], explanation: "Hai suy dẫn trái khác nhau ứng với hai cây khác nhau."
    }],
    solution: "**Định nghĩa dùng:** văn phạm là nhập nhằng nếu có ít nhất một xâu thuộc ngôn ngữ có hai cây suy dẫn khác nhau (tương đương: có hai suy dẫn trái khác nhau).\n\nXét xâu `w = ()()()`. Xâu này có hai suy dẫn trái khác nhau:\n```\n(1) S ⇒ SS ⇒ SSS ⇒ (S)SS ⇒ ()SS ⇒ ()(S)S ⇒ ()()S ⇒ ()()(S) ⇒ ()()()\n(2) S ⇒ SS ⇒ (S)S ⇒ ()S ⇒ ()SS ⇒ ()(S)S ⇒ ()()S ⇒ ()()(S) ⇒ ()()()\n```\nHai suy dẫn khác nhau từ bước thứ hai: (1) thay `S` đầu bằng `SS`, (2) thay `S` đầu bằng `(S)`. Hai cây tương ứng:\n\n**Cây 1**, nhóm thành `(() ()) ()`:\n```\nS\n├─ S\n│  ├─ S\n│  │  ├─ (\n│  │  ├─ S ── ε\n│  │  └─ )\n│  └─ S\n│     ├─ (\n│     ├─ S ── ε\n│     └─ )\n└─ S\n   ├─ (\n   ├─ S ── ε\n   └─ )\n```\n**Cây 2**, nhóm thành `() (() ())`:\n```\nS\n├─ S\n│  ├─ (\n│  ├─ S ── ε\n│  └─ )\n└─ S\n   ├─ S\n   │  ├─ (\n   │  ├─ S ── ε\n   │  └─ )\n   └─ S\n      ├─ (\n      ├─ S ── ε\n      └─ )\n```\nXâu `()()()` có hai cây suy dẫn khác nhau, vậy văn phạm **nhập nhằng** (đpcm).",
    explanation: "**Cũng chấp nhận:** xâu khác có hai cây, vd `()`: dùng `S → (S)`, hoặc `S → SS` với một `S` rỗng. Chỉ cần trình bày hai cây hoặc hai suy dẫn trái, không bắt buộc cả hai.\n\n**Sai hay gặp:** đưa một suy dẫn trái và một suy dẫn phải của cùng một cây; hai suy dẫn đó khác nhau nhưng không chứng minh được nhập nhằng.",
    ref: "Bài 3 tr.18–20"
  }, {
    id: "ch3-tl3", type: "scenario", level: 3, essay: true, tags: ["khu-de-quy-trai"],
    stem: "**Tự luận.** Khử đệ quy trái cho văn phạm\n```\nE → E - T | T\nT → T / F | F\nF → ( E ) | num\n```\nHãy làm ra giấy trước, rồi trả lời các câu kiểm tra và đối chiếu lời giải.",
    parts: [{
      type: "single",
      stem: "Với các E-luật, α và β là gì?",
      options: [
        { id: "a", text: "α = `- T`, β = `T`", why: "Đúng." },
        { id: "b", text: "α = `E -`, β = `T`", why: "α là phần **sau** E, không gồm E." },
        { id: "c", text: "α = `T`, β = `- T`", why: "Đảo vai trò." },
        { id: "d", text: "α = `- T`, β = `ε`", why: "β là vế phải của luật không đệ quy, ở đây là T." }
      ],
      answer: ["a"], explanation: "E → E α với α = - T; E → β với β = T."
    }, {
      type: "single",
      stem: "Kết quả khử đệ quy trái cho cả văn phạm là?",
      options: [
        { id: "a", text: "`E → TE'`, `E' → -TE' | ε`, `T → FT'`, `T' → /FT' | ε`, `F → (E) | num`", why: "Đúng." },
        { id: "b", text: "`E → TE'`, `E' → -TE' | T`, `T → FT'`, `T' → /FT' | F`, `F → (E) | num`", why: "Lỗi chép như slide trang 25: thiếu ε." },
        { id: "c", text: "`E → TE'`, `E' → -T | ε`, `T → FT'`, `T' → /F | ε`, `F → (E) | num`", why: "Thiếu E', T' ở cuối: chỉ cho tối đa một phép trừ, một phép chia." },
        { id: "d", text: "`E → TE'`, `E' → -TE' | ε`, `T → T / F | F`, `F → (E) | num`", why: "Chưa khử cho T." }
      ],
      answer: ["a"], explanation: "Làm lần lượt cho E (α = -T, β = T) và T (α = /F, β = F); F không đệ quy trái."
    }, {
      type: "single",
      stem: "Văn phạm kết quả còn đệ quy trái không?",
      options: [
        { id: "a", text: "Không: vế phải của mọi luật bắt đầu bằng ký hiệu kết thúc, ε, hoặc ký hiệu không kết thúc ở tầng dưới (E → T…, T → F…, F → ( …), nên không có X ⇒⁺ X…", why: "Đúng." },
        { id: "b", text: "Còn, vì E' → -TE' chứa E' ở cuối", why: "Đó là đệ quy **phải**, không phải đệ quy trái." },
        { id: "c", text: "Còn, vì F → ( E ) chứa E", why: "F → ( E ) bắt đầu bằng `(`, là đệ quy giữa." },
        { id: "d", text: "Còn, vì E → TE' và T → FT'", why: "E ⇒ T… ⇒ F… ⇒ ( … hoặc num: không quay lại E ở đầu." }
      ],
      answer: ["a"], explanation: "Kiểm tra: đi theo ký hiệu đầu tiên của vế phải từ mỗi ký hiệu, nếu không quay lại chính nó thì không còn đệ quy trái."
    }],
    solution: "**Công thức:** cặp luật `A → Aα | β` (β không bắt đầu bằng `A`) được thay bằng `A → βA'`, `A' → αA' | ε`.\n\n**Xét `E → E - T | T`:** α là `- T`, β là `T`, nên\n```\nE  → T E'\nE' → - T E' | ε\n```\n**Xét `T → T / F | F`:** α là `/ F`, β là `F`, nên\n```\nT  → F T'\nT' → / F T' | ε\n```\n**Xét `F → ( E ) | num`:** không đệ quy trái, giữ nguyên.\n\n**Văn phạm thu được:**\n```\nE  → T E'\nE' → - T E' | ε\nT  → F T'\nT' → / F T' | ε\nF  → ( E ) | num\n```\n**Kiểm tra:** `E` bắt đầu bằng `T`, `T` bắt đầu bằng `F`, `F` bắt đầu bằng `(` hoặc `num`; `E'` và `T'` bắt đầu bằng ký hiệu kết thúc hoặc rỗng. Không ký hiệu nào suy dẫn ra xâu bắt đầu bằng chính nó, vậy văn phạm hết đệ quy trái và sinh cùng ngôn ngữ với văn phạm ban đầu.",
    explanation: "**Dễ mất điểm:** thiếu `ε` ở `E'`, `T'` (khi đó không sinh được `num`); viết `E' → E' - T` (vẫn đệ quy trái); quên `E'` ở cuối vế `- T E'`.",
    ref: "Bài 3 tr.23–25"
  }, {
    id: "ch3-tl4", type: "scenario", level: 3, essay: true, tags: ["khu-de-quy-trai", "epsilon"],
    stem: "**Tự luận.** Khử đệ quy trái cho\n```\nA → Ax | Ay | c | d\nB → Bz | ε\n```\nHãy làm ra giấy trước, rồi trả lời các câu kiểm tra và đối chiếu lời giải.",
    parts: [{
      type: "single",
      stem: "Kết quả cho A là?",
      options: [
        { id: "a", text: "`A → cA' | dA'`, `A' → xA' | yA' | ε`", why: "Đúng." },
        { id: "b", text: "`A → cA' | d`, `A' → xA' | yA' | ε`", why: "Chỉ nối A' sau β₁." },
        { id: "c", text: "`A → cA' | dA'`, `A' → xyA' | ε`", why: "Gộp α₁, α₂ thành một: chỉ sinh được `xy` lặp lại." },
        { id: "d", text: "`A → A'c | A'd`, `A' → xA' | yA' | ε`", why: "A' đặt trước β: sai ngôn ngữ." }
      ],
      answer: ["a"], explanation: "Hai β (c, d) và hai α (x, y)."
    }, {
      type: "single",
      stem: "Kết quả cho B (β = ε) là?",
      options: [
        { id: "a", text: "`B → B'`, `B' → zB' | ε`", why: "Đúng: B → εB' = B'." },
        { id: "b", text: "`B → zB'`, `B' → ε`", why: "Chỉ sinh `z`, mất ε và `zz`, …" },
        { id: "c", text: "`B → B'z`, `B' → zB' | ε`", why: "Thiếu ε trong ngôn ngữ của B và còn thừa z." },
        { id: "d", text: "Không khử được vì β = ε", why: "Công thức vẫn áp dụng, chỉ là βA' = A'." }
      ],
      answer: ["a"], explanation: "Có thể rút gọn thành B → zB | ε, cùng ngôn ngữ z*."
    }, {
      type: "multi",
      stem: "Chọn **tất cả** các xâu sinh được từ A.",
      options: [
        { id: "a", text: "`c`", why: "A ⇒ cA' ⇒ c." },
        { id: "b", text: "`dxy`", why: "A ⇒ dA' ⇒ dxA' ⇒ dxyA' ⇒ dxy." },
        { id: "c", text: "`cyyx`", why: "A' lặp x, y theo thứ tự bất kỳ." },
        { id: "d", text: "`xc`", why: "Mọi xâu bắt đầu bằng c hoặc d." },
        { id: "e", text: "`cd`", why: "Chỉ có một β ở đầu; sau đó chỉ có x, y." }
      ],
      answer: ["a", "b", "c"], explanation: "L(A) = (c|d)(x|y)*."
    }],
    solution: "**Công thức tổng quát:** `A → Aα₁ | … | Aαₘ | β₁ | … | βₙ` được thay bằng `A → β₁A' | … | βₙA'`, `A' → α₁A' | … | αₘA' | ε`.\n\n**Xét `A → Ax | Ay | c | d`:** α₁ = `x`, α₂ = `y`, β₁ = `c`, β₂ = `d`, nên\n```\nA  → c A' | d A'\nA' → x A' | y A' | ε\n```\n**Xét `B → Bz | ε`:** α = `z`, β = `ε`, nên\n```\nB  → B'\nB' → z B' | ε\n```\n`B` chỉ có một luật `B → B'`, nên có thể viết gọn thành `B → z B | ε`.\n\n**Kiểm tra ngôn ngữ:** trước và sau khi khử, `A` đều sinh các xâu bắt đầu bằng `c` hoặc `d`, theo sau là dãy bất kỳ gồm `x`, `y`; `B` đều sinh `zⁿ` với `n ≥ 0`. Vậy ngôn ngữ không đổi và văn phạm hết đệ quy trái.",
    explanation: "**Dễ mất điểm:** chỉ nối `A'` vào `c` mà quên `d`; với β = `ε` lại bỏ luôn luật, làm `B` không sinh được xâu rỗng.",
    ref: "Bài 3 tr.23–24"
  }, {
    id: "ch3-tl5", type: "scenario", level: 4, essay: true, tags: ["nhap-nhang", "khu-de-quy-trai"],
    stem: "**Tự luận.** Cho văn phạm `S → SS | a`. (1) Chứng minh G nhập nhằng. (2) Khử đệ quy trái. (3) Văn phạm mới còn nhập nhằng không? Hãy làm ra giấy trước, rồi trả lời các câu kiểm tra và đối chiếu lời giải.",
    lookup: ["ch03-khu-de-quy-trai"],
    parts: [{
      type: "single",
      stem: "Xâu **ngắn nhất** có hai cây suy dẫn là?",
      options: [
        { id: "a", text: "`aaa`", why: "Đúng: (aa)a và a(aa)." },
        { id: "b", text: "`aa`", why: "Chỉ có một cây: S → SS, mỗi S → a." },
        { id: "c", text: "`a`", why: "Chỉ có một cây: S → a." },
        { id: "d", text: "`aaaa`", why: "Có nhiều cây nhưng không ngắn nhất." }
      ],
      answer: ["a"], explanation: "`aaa`: S → SS với con trái là SS, hoặc con phải là SS."
    }, {
      type: "single",
      stem: "Áp dụng **đúng công thức** trang 24, kết quả khử đệ quy trái là?",
      options: [
        { id: "a", text: "`S → aS'`, `S' → SS' | ε`", why: "Đúng: α = S, β = a." },
        { id: "b", text: "`S → aS'`, `S' → aS' | ε`", why: "Cùng ngôn ngữ a⁺ nhưng không phải kết quả của công thức (α là S, không phải a)." },
        { id: "c", text: "`S → SS' | a`", why: "Vẫn còn đệ quy trái." },
        { id: "d", text: "`S → aS'`, `S' → SS'`", why: "Thiếu S' → ε." }
      ],
      answer: ["a"], explanation: "S → SS có dạng S → Sα với α = S; β = a."
    }, {
      type: "single",
      stem: "Văn phạm `S → aS'`, `S' → SS' | ε` còn nhập nhằng không?",
      options: [
        { id: "a", text: "Còn: `aaa` vẫn có hai cây", why: "Đúng: xem lời giải." },
        { id: "b", text: "Không, vì đã khử đệ quy trái", why: "Khử đệ quy trái không khử nhập nhằng." },
        { id: "c", text: "Không, vì `aa` chỉ có một cây", why: "Chỉ xét `aa` là chưa đủ; `aaa` có hai cây." },
        { id: "d", text: "Còn, và `aa` cũng có hai cây", why: "`aa` chỉ có một cây trong văn phạm mới." }
      ],
      answer: ["a"], explanation: "Văn phạm mới vẫn nhập nhằng."
    }],
    solution: "**(1) Chứng minh nhập nhằng.** Xâu `aaa` có hai suy dẫn trái khác nhau:\n```\nS ⇒ SS ⇒ SSS ⇒ aSS ⇒ aaS ⇒ aaa     (nhóm (aa)a)\nS ⇒ SS ⇒ aS ⇒ aSS ⇒ aaS ⇒ aaa      (nhóm a(aa))\n```\nMỗi suy dẫn trái ứng với một cây suy dẫn, nên `aaa` có hai cây khác nhau. Vậy văn phạm nhập nhằng.\n\n**(2) Khử đệ quy trái.** Áp dụng `A → Aα | β` thành `A → βA'`, `A' → αA' | ε` với α = `S`, β = `a`:\n```\nS  → a S'\nS' → S S' | ε\n```\n**(3) Văn phạm mới vẫn nhập nhằng.** Xâu `aaa` vẫn có hai suy dẫn trái khác nhau:\n```\nS ⇒ aS' ⇒ aSS' ⇒ aaS'S' ⇒ aaSS'S' ⇒ aaaS'S'S' ⇒ aaaS'S' ⇒ aaaS' ⇒ aaa\nS ⇒ aS' ⇒ aSS' ⇒ aaS'S' ⇒ aaS' ⇒ aaSS' ⇒ aaaS'S' ⇒ aaaS' ⇒ aaa\n```\nTới dạng câu `aaS'S'`, suy dẫn thứ nhất thay `S'` đầu bằng `SS'`, suy dẫn thứ hai thay `S'` đầu bằng `ε`. Vậy khử đệ quy trái **không** làm mất tính nhập nhằng.",
    explanation: "Văn phạm không nhập nhằng cho cùng ngôn ngữ `a⁺`: `S → aS | a`.\n\n**Sai hay gặp:** cho rằng khử đệ quy trái xong là hết nhập nhằng.",
    ref: "Bài 3 tr.20–25"
  }, {
    id: "ch3-tl6", type: "scenario", level: 4, adv: true, ext: true, essay: true, tags: ["nhap-nhang", "ket-hop", "khu-de-quy-trai", "nang-cao"],
    stem: "**Tự luận (10 điểm).** Cho văn phạm `E → E - E | E * E | E ^ E | ( E ) | num`.\n(1) Chứng minh văn phạm nhập nhằng.\n(2) Viết văn phạm không nhập nhằng sinh cùng ngôn ngữ, với ưu tiên `^` > `*` > `-`; `^` kết hợp phải; `*` và `-` kết hợp trái.\n(3) Vẽ cây của `600 - 1 * 2 ^ 3 ^ 2 - 10` theo văn phạm ở (2) và tính giá trị.\n(4) Khử đệ quy trái văn phạm ở (2).\nHãy làm ra giấy trước, rồi trả lời các câu kiểm tra dưới đây và đối chiếu lời giải.",
    parts: [{
      type: "single",
      stem: "Xâu nào **đủ** để chứng minh văn phạm gốc nhập nhằng?",
      options: [
        { id: "a", text: "`num - num - num`", why: "Đúng: hai cách nhóm cho hai cây." },
        { id: "b", text: "`num - num`", why: "Một toán tử, một cây." },
        { id: "c", text: "`( num - num ) * num`", why: "Ngoặc cố định cách nhóm; ngoài ngoặc chỉ còn một toán tử: một cây." },
        { id: "d", text: "`num`", why: "Một cây." }
      ],
      answer: ["a"], explanation: "Cần ít nhất hai toán tử cùng cấp ngoặc."
    }, {
      type: "single",
      stem: "Ở (2), tầng của `^` (ký hiệu F, toán hạng cơ sở là P) viết thế nào?",
      options: [
        { id: "a", text: "`F → P ^ F | P`", why: "Đúng: đệ quy phải cho kết hợp phải." },
        { id: "b", text: "`F → F ^ P | P`", why: "Không nhập nhằng nhưng `^` thành kết hợp trái." },
        { id: "c", text: "`F → P ^ P | P`", why: "Không sinh được hai `^` liên tiếp ngoài ngoặc." },
        { id: "d", text: "`F → F ^ F | P`", why: "Vẫn nhập nhằng." }
      ],
      answer: ["a"], explanation: "Kết hợp phải ↔ đệ quy phải (K8)."
    }, {
      type: "single",
      stem: "Giá trị của `600 - 1 * 2 ^ 3 ^ 2 - 10` theo cây ở (3) là bao nhiêu?",
      options: [
        { id: "a", text: "78", why: "Đúng: 3 ^ 2 = 9, 2 ^ 9 = 512, 1 * 512 = 512, 600 − 512 = 88, 88 − 10 = 78." },
        { id: "b", text: "526", why: "Nhóm `^` kết hợp trái: (2 ^ 3) ^ 2 = 64, 600 − 64 − 10 = 526." },
        { id: "c", text: "98", why: "Nhóm `-` kết hợp phải: 600 − (512 − 10) = 98." },
        { id: "d", text: "582", why: "Bỏ sót lũy thừa thứ hai: 600 − 2 ^ 3 − 10." }
      ],
      answer: ["a"], explanation: "Ưu tiên quyết định `^` tính trước `*`, `*` trước `-`; kết hợp quyết định thứ tự trong cùng một mức."
    }, {
      type: "single",
      stem: "Ở (4), cần khử đệ quy trái ở những ký hiệu nào của văn phạm (2)?",
      options: [
        { id: "a", text: "Chỉ E và T", why: "Đúng: E → E - T và T → T * F đệ quy trái; F → P ^ F đệ quy phải; P không đệ quy trái." },
        { id: "b", text: "E, T và F", why: "F → P ^ F là đệ quy **phải**, không cần khử." },
        { id: "c", text: "Chỉ E", why: "T → T * F cũng đệ quy trái." },
        { id: "d", text: "Không ký hiệu nào, vì văn phạm (2) đã không nhập nhằng", why: "Không nhập nhằng và không đệ quy trái là hai chuyện khác nhau." }
      ],
      answer: ["a"], explanation: "Chỉ khử ở luật có dạng A → Aα."
    }],
    solution: "**(1) Chứng minh nhập nhằng.** Xâu `num - num - num` có hai suy dẫn trái khác nhau:\n```\nE ⇒ E - E ⇒ E - E - E ⇒ num - E - E ⇒ num - num - E ⇒ num - num - num\nE ⇒ E - E ⇒ num - E ⇒ num - E - E ⇒ num - num - E ⇒ num - num - num\n```\nSuy dẫn đầu ứng với cây `(num - num) - num`, suy dẫn sau ứng với cây `num - (num - num)`. Một xâu có hai cây suy dẫn, vậy văn phạm nhập nhằng.\n\n**(2) Văn phạm không nhập nhằng.** Mỗi mức ưu tiên ứng với một ký hiệu không kết thúc; toán tử ưu tiên thấp nằm gần gốc hơn. Kết hợp trái dùng luật đệ quy trái, kết hợp phải dùng luật đệ quy phải:\n```\nE → E - T | T          (- thấp nhất, kết hợp trái)\nT → T * F | F          (* kết hợp trái)\nF → P ^ F | P          (^ cao nhất, kết hợp phải)\nP → ( E ) | num\n```\n**(3) Cây của** `600 - 1 * 2 ^ 3 ^ 2 - 10`**:**\n```\nE\n├─ E\n│  ├─ E ── T ── F ── P ── 600\n│  ├─ -\n│  └─ T\n│     ├─ T ── F ── P ── 1\n│     ├─ *\n│     └─ F\n│        ├─ P ── 2\n│        ├─ ^\n│        └─ F\n│           ├─ P ── 3\n│           ├─ ^\n│           └─ F ── P ── 2\n├─ -\n└─ T ── F ── P ── 10\n```\nBiểu thức được nhóm thành `(600 - (1 * (2 ^ (3 ^ 2)))) - 10`. Tính từ dưới lên: `3 ^ 2 = 9`; `2 ^ 9 = 512`; `1 * 512 = 512`; `600 - 512 = 88`; `88 - 10 = 78`. Giá trị là **78**.\n\n**(4) Khử đệ quy trái.** Áp dụng `A → Aα | β` thành `A → βA'`, `A' → αA' | ε` cho `E` (α là `- T`, β là `T`) và cho `T` (α là `* F`, β là `F`). `F` đệ quy phải và `P` không đệ quy trái nên giữ nguyên:\n```\nE  → T E'\nE' → - T E' | ε\nT  → F T'\nT' → * F T' | ε\nF  → P ^ F | P\nP  → ( E ) | num\n```",
    explanation: "**Thang điểm (10):** (1) 2; (2) 3: đúng thứ tự ưu tiên, `^` đệ quy phải, `-` và `*` đệ quy trái, mỗi ý 1; (3) 2: cây 1, giá trị 1; (4) 3, trừ điểm nếu khử cả luật `F → P ^ F` như thể nó đệ quy trái.\n\n**Cũng chấp nhận:** ở (1) xâu bất kỳ có ít nhất hai toán tử cùng cấp ngoặc, trình bày bằng hai cây; ở (2) tên ký hiệu khác, EBNF nếu nói rõ cách nhóm; ở (3) cây vẽ thụt lề hoặc biểu thức ngoặc đầy đủ; ở (4) tách tiền tố chung `F → P F'`, `F' → ^ F | ε`.\n\n**Sai hay gặp:** 526 (coi `^` kết hợp trái), 98 (coi `-` kết hợp phải); đặt `^` ở tầng gần gốc hơn `*` (đảo ưu tiên).\n\nĐã kiểm bằng script: văn phạm (2) và (4) cùng ngôn ngữ với văn phạm gốc, không nhập nhằng với mọi xâu tới 7 token; biểu thức có đúng một cây, giá trị 78. **Mở rộng ngoài slide** (tính kết hợp). Theo dạng đề EDAN65 (Lund) 2025 mục 2 và Oslo INF5110 2012 #14a–b; văn phạm do Claude soạn.",
    ref: "Bài 3 tr.20–25 (mở rộng)"
  }, {
    id: "ch3-tl7", type: "scenario", level: 4, adv: true, ext: true, essay: true, tags: ["nhap-nhang", "thiet-ke-van-pham", "nang-cao"],
    stem: "**Tự luận (8 điểm).** Cho văn phạm (ký hiệu bắt đầu `S`; `E`, `other` là ký hiệu kết thúc)\n```\nS → if E then S | if E then S else S | while E do S | other\n```\n(1) Chứng minh văn phạm nhập nhằng bằng một câu **có dùng `while`**.\n(2) Viết văn phạm không nhập nhằng sinh cùng ngôn ngữ, theo quy tắc `else` gắn với `if` chưa có else gần nhất.\n(3) Vẽ cây của `if E then while E do if E then other else other` theo văn phạm ở (2).\nHãy làm ra giấy trước, rồi trả lời các câu kiểm tra dưới đây và đối chiếu lời giải.",
    parts: [{
      type: "single",
      stem: "Câu nào có dùng `while` và có **hai** cây trong văn phạm gốc?",
      options: [
        { id: "a", text: "`if E then while E do if E then other else other`", why: "Đúng: `else` có thể thuộc if trong (nằm trong thân while) hoặc if ngoài (khi đó thân while chỉ là `if E then other`)." },
        { id: "b", text: "`while E do if E then other else other`", why: "Chỉ một if nên `else` chỉ có một chỗ gắn." },
        { id: "c", text: "`if E then other else while E do other`", why: "Một cây: `else` đi ngay sau then-part `other`." },
        { id: "d", text: "`while E do while E do other`", why: "Không có if, không có else: một cây." }
      ],
      answer: ["a"], explanation: "While nằm giữa không ngăn được `else` \"nhìn thấy\" if bên trong."
    }, {
      type: "single",
      stem: "Ở (2), dùng S → M | U (M: câu đóng, U: câu mở) như cách khử if-else treo. Luật cho `while` đặt thế nào?",
      options: [
        { id: "a", text: "Hai luật `M → while E do M` và `U → while E do U`: while đóng hay mở tùy thân của nó", why: "Đúng: `while E do if E then other` là câu mở, vì một `else` theo sau có thể thuộc if trong thân." },
        { id: "b", text: "Một luật `M → while E do S`: coi while luôn là câu đóng", why: "Sai: vẫn nhập nhằng; chính câu ở ý trước có hai cây, vì `while E do if E then other` được xếp vào M rồi đứng trước `else`." },
        { id: "c", text: "Một luật `U → while E do S`: coi while luôn là câu mở", why: "Sai: mất câu `if E then while E do other else other` (then-part trước `else` phải là M)." },
        { id: "d", text: "Không cần luật riêng, vì while không có else", why: "Phải có luật cho while, nếu không mất mọi câu chứa while." }
      ],
      answer: ["a"], explanation: "Câu lệnh có thân (while, for…) **kế thừa** trạng thái đóng/mở của thân."
    }, {
      type: "single",
      stem: "Trong cây duy nhất của câu ở (3) theo văn phạm (2), if **ngoài** dùng luật nào?",
      options: [
        { id: "a", text: "`U → if E then S`, với S → M và M → while E do M", why: "Đúng: if ngoài không có else; thân while là M = `if E then other else other`." },
        { id: "b", text: "`M → if E then M else M`", why: "Khi đó `else` thuộc if ngoài: trái quy tắc else gần nhất, và then-part `while E do if E then other` không phải M." },
        { id: "c", text: "`U → if E then M else U`", why: "Phần sau `else` là `other`, là M chứ không phải U; và `else` thuộc if trong." },
        { id: "d", text: "Câu có hai cây trong văn phạm (2)", why: "Văn phạm (2) không nhập nhằng." }
      ],
      answer: ["a"], explanation: "Cây: S → U; U → if E then S; S → M; M → while E do M; M → if E then M else M; hai M → other."
    }],
    solution: "**(1) Chứng minh nhập nhằng.** Xét câu `if E then while E do if E then other else other`. Câu này có hai suy dẫn trái khác nhau.\n\n`else` gắn với `if` bên trong:\n```\nS ⇒ if E then S\n  ⇒ if E then while E do S\n  ⇒ if E then while E do if E then S else S\n  ⇒ if E then while E do if E then other else S\n  ⇒ if E then while E do if E then other else other\n```\n`else` gắn với `if` bên ngoài:\n```\nS ⇒ if E then S else S\n  ⇒ if E then while E do S else S\n  ⇒ if E then while E do if E then S else S\n  ⇒ if E then while E do if E then other else S\n  ⇒ if E then while E do if E then other else other\n```\nHai suy dẫn khác nhau ngay từ luật đầu tiên nên ứng với hai cây khác nhau. Vậy văn phạm nhập nhằng.\n\n**(2) Văn phạm không nhập nhằng.** Chia câu lệnh thành hai loại: `M` (đóng) là câu mà mọi `if` đều đã có `else`; `U` (mở) là câu còn ít nhất một `if` chưa có `else` và có thể nhận thêm `else` ở cuối. Giữa `then` và `else` chỉ được đặt câu đóng `M`, nên `else` luôn gắn với `if` gần nhất chưa có `else`. Lệnh `while` đóng hay mở tùy theo thân của nó:\n```\nS → M | U\nM → if E then M else M | while E do M | other\nU → if E then S | if E then M else U | while E do U\n```\n**(3) Cây của** `if E then while E do if E then other else other`**:**\n```\nS\n└─ U\n   ├─ if\n   ├─ E\n   ├─ then\n   └─ S\n      └─ M\n         ├─ while\n         ├─ E\n         ├─ do\n         └─ M\n            ├─ if\n            ├─ E\n            ├─ then\n            ├─ M ── other\n            ├─ else\n            └─ M ── other\n```\n`else` gắn với `if` thứ hai, đúng quy tắc \"gần nhất\".",
    explanation: "**Thang điểm (8):** (1) 2, dùng câu không có `while` thì được 1; (2) 4: tách câu đóng `M` và câu mở `U` 2, cho `while` kế thừa trạng thái đóng/mở của thân 2; (3) 2.\n\n**Cũng chấp nhận:** ở (1) câu dài hơn có `while`, trình bày bằng hai cây; ở (2) `U → if E then M | if E then U | if E then M else U | while E do U`, tên ký hiệu khác.\n\n**Sai hay gặp:** xếp `while E do S` vào `M` (coi `while` luôn đóng) thì văn phạm vẫn nhập nhằng, chính câu ở ý (1) có hai cây.\n\nĐã kiểm bằng script: văn phạm (2) và biến thể cùng ngôn ngữ với văn phạm gốc, không nhập nhằng với mọi câu tới 10 token; câu ở ý (1) có hai cây trong văn phạm gốc, một cây trong văn phạm (2). **Mở rộng ngoài slide** (thiết kế văn phạm). Do Claude soạn, mở rộng ví dụ if-else treo của bài giảng L04 EDAN65 (Lund) 2025.",
    ref: "Bài 3 tr.20 (mở rộng)"
  },

  /* ---- Câu cơ bản bổ sung (mức 1–2), thiết kế: design/ch03-co-ban.md ---- */
  {
    id: "ch3-q54", type: "single", level: 1, tags: ["ngon-ngu", "van-pham"],
    stem: "Theo slide, **phân tích cú pháp** là quá trình gì?",
    options: [
      { id: "a", text: "Kiểm tra một xâu có được xây dựng từ một văn phạm hình thức hay không", why: "Đúng như trang 2." },
      { id: "b", text: "Tách dãy ký tự của văn bản nguồn thành các từ tố", why: "Đó là **phân tích từ vựng**, chạy trước phân tích cú pháp." },
      { id: "c", text: "Kiểm tra kiểu của các toán hạng trong biểu thức", why: "Đó là việc của **phân tích ngữ nghĩa**." },
      { id: "d", text: "Dịch văn bản nguồn thành mã đích", why: "Đó là việc của các pha sinh mã, sau khi đã phân tích xong." }
    ],
    answer: ["a"],
    explanation: "Phân tích cú pháp trả lời câu hỏi: xâu này có thuộc ngôn ngữ của văn phạm không. Tách từ tố, kiểm tra kiểu và sinh mã thuộc các pha khác.",
    ref: "Bài 3 tr.2"
  }, {
    id: "ch3-q55", type: "table", level: 1, mode: "text", tags: ["chomsky"],
    stem: "Theo slide, mỗi đối tượng là ví dụ của lớp ngôn ngữ nào? Gõ `0` = đệ quy kể được, `1` = cảm ngữ cảnh, `2` = phi ngữ cảnh, `3` = chính quy.",
    corner: "Ví dụ", cols: ["Loại ngôn ngữ"],
    rows: ["Từ tố của ngôn ngữ lập trình", "Ngôn ngữ của các phân tử DNA", "Các bài toán tổng quát"],
    answer: { "0|0": "3", "1|0": "1", "2|0": "0" },
    explanation: "Lớp 2 không dùng tới: trên slide, ví dụ của lớp này là ngôn ngữ lập trình.",
    ref: "Bài 3 tr.7, 9"
  }, {
    id: "ch3-q56", type: "single", level: 1, tags: ["chomsky"],
    stem: "Ngoài văn phạm chính quy, công cụ nào được dùng để **biểu diễn** ngôn ngữ chính quy?",
    options: [
      { id: "a", text: "Biểu thức chính quy", why: "Đúng: bảng trang 9 ghi văn phạm chính quy và biểu thức chính quy ở cùng một dòng." },
      { id: "b", text: "Ôtômat đẩy xuống", why: "Đây là công cụ **đoán nhận** của ngôn ngữ phi ngữ cảnh." },
      { id: "c", text: "Máy Turing", why: "Đây là công cụ **đoán nhận** của ngôn ngữ đệ quy kể được." },
      { id: "d", text: "Văn phạm cảm ngữ cảnh", why: "Công cụ này sản sinh một lớp rộng hơn, không phải công cụ riêng của lớp chính quy." }
    ],
    answer: ["a"],
    explanation: "Bảng tr.9, dòng Chính quy, cột công cụ sản sinh.",
    ref: "Bài 3 tr.9"
  }, {
    id: "ch3-q57", type: "single", level: 1, tags: ["van-pham"],
    stem: "Trong định nghĩa văn phạm tổng quát, vế trái `α` của sản xuất `α → β` phải thỏa điều kiện gì?",
    options: [
      { id: "a", text: "Chứa ít nhất một ký hiệu không kết thúc", why: "Đúng định nghĩa trang 12: nhờ vậy mới còn ký hiệu để thay." },
      { id: "b", text: "Là đúng một ký hiệu không kết thúc", why: "Đây là điều kiện chặt hơn, chỉ dành cho văn phạm **phi ngữ cảnh**." },
      { id: "c", text: "Chỉ gồm các ký hiệu kết thúc", why: "Ngược lại: nếu chỉ có ký hiệu kết thúc thì không có gì để thay." },
      { id: "d", text: "Có thể là xâu rỗng", why: "Vế **phải** `β` mới được rỗng, vế trái thì không." }
    ],
    answer: ["a"],
    explanation: "\"Đúng một ký hiệu không kết thúc\" là điều kiện riêng của văn phạm phi ngữ cảnh.",
    ref: "Bài 3 tr.12"
  }, {
    id: "ch3-q58", type: "single", level: 2, tags: ["xau", "bang-chu"],
    stem: "Coi một đoạn chương trình C là một xâu trên bảng chữ gồm các **từ tố**. Xâu `x = y + 10;` có độ dài bao nhiêu?",
    options: [
      { id: "a", text: "6", why: "Đúng: `x`, `=`, `y`, `+`, `10`, `;`." },
      { id: "b", text: "5", why: "Thiếu một từ tố, thường là quên dấu `;`." },
      { id: "c", text: "7", why: "`10` là **một** từ tố, không tách thành `1` và `0`." },
      { id: "d", text: "11", why: "Đó là số ký tự kể cả khoảng trắng; bảng chữ ở đây gồm các từ tố." }
    ],
    answer: ["a"],
    explanation: "Sáu từ tố: `x`, `=`, `y`, `+`, `10`, `;`. 5 là quên `;`; 7 là tách `10` thành hai; 11 là đếm ký tự kể cả khoảng trắng.",
    ref: "Bài 3 tr.5"
  }, {
    id: "ch3-q59", type: "single", level: 2, tags: ["ngon-ngu", "xau"],
    stem: "Xâu nào thuộc ngôn ngữ `{ aⁿ | n là số nguyên tố }`?",
    options: [
      { id: "a", text: "`aaaaa`", why: "Đúng: độ dài 5 là số nguyên tố." },
      { id: "b", text: "`aaaa`", why: "Độ dài 4 = 2 × 2, không phải số nguyên tố." },
      { id: "c", text: "`a`", why: "Độ dài 1; số 1 không phải số nguyên tố." },
      { id: "d", text: "`ε`", why: "Độ dài 0; số 0 không phải số nguyên tố." }
    ],
    answer: ["a"],
    explanation: "Độ dài 5 là số nguyên tố; 4, 1 và 0 thì không.",
    ref: "Bài 3 tr.6"
  }, {
    id: "ch3-q60", type: "single", level: 2, tags: ["van-pham", "suy-dan"],
    stem: "Cho văn phạm (tr.10):\n```\n<câu>      ::= <chủ ngữ> <vị ngữ>\n<chủ ngữ>  ::= <danh ngữ>\n<danh ngữ> ::= <danh từ> <tính từ>\n<vị ngữ>   ::= <động từ> <bổ ngữ>\n<bổ ngữ>   ::= <danh từ> <tính từ>\n<động từ>  ::= bắt\n<danh từ>  ::= mèo | chuột\n<tính từ>  ::= nhỏ\n```\nCâu nào do văn phạm sinh ra?",
    options: [
      { id: "a", text: "chuột nhỏ bắt mèo nhỏ", why: "Đúng: chủ ngữ \"chuột nhỏ\", động từ \"bắt\", bổ ngữ \"mèo nhỏ\"." },
      { id: "b", text: "mèo bắt chuột", why: "Thiếu tính từ sau cả hai danh từ." },
      { id: "c", text: "mèo nhỏ bắt", why: "Thiếu bổ ngữ: `<vị ngữ>` luôn gồm động từ **và** bổ ngữ." },
      { id: "d", text: "bắt mèo nhỏ chuột nhỏ", why: "Chủ ngữ phải đứng trước vị ngữ." }
    ],
    answer: ["a"],
    explanation: "Danh từ nào cũng phải có tính từ theo sau, và vị ngữ phải có bổ ngữ. \"Chuột nhỏ bắt mèo nhỏ\" lạ về nghĩa nhưng đúng cú pháp.",
    ref: "Bài 3 tr.10"
  }, {
    id: "ch3-q61", type: "single", level: 1, tags: ["van-pham"],
    stem: "Cách viết `A → β | γ` có nghĩa là gì?",
    options: [
      { id: "a", text: "Có hai sản xuất `A → β` và `A → γ`", why: "Đúng: `|` chỉ là cách viết gộp các sản xuất cùng vế trái." },
      { id: "b", text: "Có một sản xuất mà vế phải là `β` nối với `γ`", why: "Nối là viết liền `β γ`, không dùng `|`." },
      { id: "c", text: "Có hai sản xuất `A → β` và `β → γ`", why: "`β` không trở thành vế trái của sản xuất nào." },
      { id: "d", text: "Dấu `|` là một ký hiệu kết thúc nằm giữa `β` và `γ`", why: "`|` thuộc cách viết văn phạm, không thuộc bảng chữ Σ." }
    ],
    answer: ["a"],
    explanation: "`|` là ký hiệu viết gộp, không thuộc Σ hay Δ.",
    ref: "Bài 3 tr.13"
  }, {
    id: "ch3-q62", type: "single", level: 1, tags: ["suy-dan", "suy-dan-trai-phai"],
    stem: "Trong **suy dẫn phải**, ở mỗi bước ký hiệu nào được thay?",
    options: [
      { id: "a", text: "Ký hiệu không kết thúc nằm bên phải nhất trong dạng câu", why: "Đúng định nghĩa suy dẫn phải." },
      { id: "b", text: "Ký hiệu cuối cùng của dạng câu, dù là kết thúc hay không kết thúc", why: "Ký hiệu kết thúc không bao giờ được thay, dù đứng cuối." },
      { id: "c", text: "Ký hiệu không kết thúc nằm bên trái nhất trong dạng câu", why: "Đó là suy dẫn **trái**." },
      { id: "d", text: "Một ký hiệu không kết thúc bất kỳ", why: "Đó là một bước suy dẫn nói chung; suy dẫn phải quy định rõ vị trí." }
    ],
    answer: ["a"],
    explanation: "Ký hiệu kết thúc không bao giờ được thay.",
    ref: "Bài 3 tr.17"
  }, {
    id: "ch3-q63", type: "single", level: 1, tags: ["nhap-nhang"],
    stem: "Theo slide, cách xử lý một văn phạm nhập nhằng để giữ đúng thứ tự ưu tiên của toán tử là gì?",
    options: [
      { id: "a", text: "Thay bằng một văn phạm không nhập nhằng thể hiện thứ tự ưu tiên", why: "Đúng: ví dụ là văn phạm E, T, F ở trang 21." },
      { id: "b", text: "Luôn dùng suy dẫn trái thay cho suy dẫn phải", why: "Văn phạm vẫn nhập nhằng: xâu có hai cây thì có hai suy dẫn trái." },
      { id: "c", text: "Khử đệ quy trái của văn phạm", why: "Khử đệ quy trái không khử nhập nhằng." },
      { id: "d", text: "Bỏ bớt một trong các sản xuất chứa toán tử", why: "Bỏ sản xuất làm đổi ngôn ngữ, có xâu không còn sinh được." }
    ],
    answer: ["a"],
    explanation: "Chỉ dùng suy dẫn trái thì xâu vẫn có hai suy dẫn trái; khử đệ quy trái không khử nhập nhằng; bỏ sản xuất làm đổi ngôn ngữ.",
    ref: "Bài 3 tr.21"
  }, {
    id: "ch3-q64", type: "single", level: 2, tags: ["van-pham"],
    stem: "Văn phạm số thực `S → -A | A`, `A → B.B | B`, `B → CB | C`, `C → 0 | 1 | … | 9` có tất cả bao nhiêu **sản xuất**?",
    options: [
      { id: "a", text: "16", why: "Đúng: S có 2, A có 2, B có 2, C có 10." },
      { id: "b", text: "4", why: "Đó là số **dòng** (số ký hiệu không kết thúc), chưa tách các vế phải." },
      { id: "c", text: "7", why: "Coi 10 vế phải của `C` là một: 2 + 2 + 2 + 1." },
      { id: "d", text: "10", why: "Đó chỉ là số sản xuất của riêng `C`." }
    ],
    answer: ["a"],
    explanation: "2 + 2 + 2 + 10 = 16. Mỗi vế phải ngăn bởi `|` là một sản xuất.",
    ref: "Bài 3 tr.13"
  }, {
    id: "ch3-q65", type: "single", level: 2, tags: ["cay-suy-dan", "suy-dan"],
    stem: "Cây suy dẫn của một xâu **không** cho biết điều gì?",
    options: [
      { id: "a", text: "Thứ tự áp dụng các sản xuất", why: "Đúng: cây chỉ cho biết ký hiệu nào được thay bằng gì, không cho biết thay trước hay sau." },
      { id: "b", text: "Các sản xuất đã được dùng", why: "Cây có cho biết: mỗi nút trong cùng các con là một sản xuất." },
      { id: "c", text: "Ký hiệu đầu của văn phạm", why: "Cây có cho biết: đó là nhãn của gốc." },
      { id: "d", text: "Xâu được sinh ra", why: "Cây có cho biết: đọc các lá từ trái sang phải." }
    ],
    answer: ["a"],
    explanation: "Nhiều suy dẫn chỉ khác thứ tự thay thế có chung một cây.",
    ref: "Bài 3 tr.16–19"
  }]
});
