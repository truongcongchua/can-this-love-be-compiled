/* Bài 4 – BNF và sơ đồ cú pháp (Slides/unit4.pdf, 25 trang).
   Thiết kế: design/ch04.md (đã duyệt 17/12/2026), độ phủ: design/ch04-coverage.md.
   Kiểm chứng cú pháp & tương đương ngôn ngữ: web/tools/check-ch04.js.
   Ghi chú: Nội dung và câu hỏi do AI biên soạn từ slide Bài 4 và đối chiếu bài thực hành Parser (2_Parser),
   cần đối chiếu lại với slide môn học khi ôn thi.
   Quy ước: "::=" luật sinh BNF/EBNF (tương đương "→" ở Bài 3), "ε" xâu rỗng,
   "(t)" nút kết thúc và "[NT]" nút không kết thúc trong sơ đồ cú pháp ASCII.
   Câu essay: true là bài tự luận từng bước (lời giải đầy đủ ở explanation).
   Câu cơ bản bổ sung từ q35: design/ch04-co-ban.md (đã duyệt 30/12/2026), kiểm: web/tools/check-co-ban.js.
   adv: true là câu thuộc phần nâng cao, không nằm trong phần luyện mặc định. */

DATA.add({
  id: 4,
  title: "BNF và sơ đồ cú pháp",
  summary: "Siêu ngữ, BNF, EBNF và biến thể Python; chuyển đổi tương đương BNF ↔ EBNF; văn phạm KPL, vào/ra và hàm; sơ đồ cú pháp và đối chiếu lỗi slide.",
  notes: [{
    title: "K1. Siêu ngữ và ký pháp BNF",
    body: "**Siêu ngữ (metalanguage)** là ngôn ngữ sử dụng các lệnh/quy tắc để mô tả một ngôn ngữ khác. **BNF (Backus–Naur Form)** là dạng siêu cú pháp phổ biến dùng để mô tả văn phạm phi ngữ cảnh của ngôn ngữ lập trình, tập lệnh và giao thức truyền thông (tr.2).\n\n**Quy ước viết luật BNF (tr.3–4):**\n- Mỗi luật có dạng `N ::= s`, trong đó:\n  - `N` là **một** ký hiệu **không kết thúc** (tên cấu trúc cú pháp, thường bao trong cặp `<>`).\n  - `s` là xâu gồm `0` hay nhiều ký hiệu kết thúc và không kết thúc (có thể là `ε`).\n  - Các ký hiệu kết thúc thường phân cách bởi nháy đơn `'...'` hoặc nháy kép `\"...\"`.\n  - Các luật có chung vế trái được viết gộp, phân cách bởi dấu `|`.\n\n**Ví dụ `<số thực>` trên BNF (tr.5):**\n```\n<số thực>       ::= <dấu><số tự nhiên> |\n                    <dấu><số tự nhiên>'.'<dãy chữ số> |\n                    <dấu>'.'<chữ số><dãy chữ số> |\n                    <số thực>'e'<số tự nhiên>\n<dấu>           ::= ε | '+' | '-'\n<số tự nhiên>   ::= '0' | <chữ số khác 0><dãy chữ số>\n<dãy chữ số>    ::= ε | <chữ số><dãy chữ số>\n```\nVăn phạm này sinh được `-3.14`, `0`, `3.` (nhờ `<dãy chữ số> ⇒ ε`), `-.5` (nhánh 3), và `1e2e3` (nhánh 4 đệ quy trái), nhưng **không** sinh được `05` (số nhiều chữ số phải bắt đầu bằng `<chữ số khác 0>`) hay `1e-5` (sau `'e'` không có `<dấu>`).\n\n**Tóm tắt.** BNF là siêu ngữ biểu diễn văn phạm phi ngữ cảnh bằng các luật `N ::= s`; khi xét xâu phải bám đúng từng nhánh luật chứ không đoán theo thói quen.\n\n**Tự kiểm tra:** `ch4-q01`, `ch4-q02`, `ch4-q06`.",
    pitfalls: [
      "Nhầm siêu ngữ với ngôn ngữ lập trình bậc cao, hoặc nhầm BNF với trình biên dịch / công cụ kiểm tra ngữ nghĩa (BNF chỉ mô tả **cú pháp**).",
      "Cho rằng vế trái `N` có thể chứa nhiều ký hiệu (cảm ngữ cảnh) hoặc vế phải `s` không được phép rỗng (`ε`).",
      "**Hành vi ngoài ý muốn của `<số thực>` tr.5:** nhánh 4 `<số thực>'e'<số tự nhiên>` bị đệ quy trái nên cho phép nhiều `'e'` liên tiếp (`1e2e3`), lại thiếu `<dấu>` nên không biểu diễn được số mũ âm (`1e-5`)."
    ],
    ref: "Bài 4 tr.2–5"
  }, {
    title: "K2. EBNF và chuyển đổi tương đương BNF ↔ EBNF",
    body: "**EBNF (Extended BNF)** phát triển từ BNF nhằm viết gọn hơn nhờ các ký hiệu đặc biệt (tr.6):\n- `[ X ]`: phần tuỳ chọn (xuất hiện `0` hoặc `1` lần).\n- `{ X }`: phần lặp lại `0` hoặc nhiều lần (`≥ 0`). Nếu giới hạn số lần lặp từ `m` đến `n`, viết `m`, `n` làm chỉ số dưới/trên.\n- Không bắt buộc dùng `''` cho ký hiệu kết thúc (trừ khi trùng ký hiệu siêu ngữ).\n\n**Sức mạnh biểu đạt và quy đổi (tr.6–7):** BNF và EBNF có **cùng sức mạnh biểu đạt** (đều mô tả lớp ngôn ngữ phi ngữ cảnh). Mọi cấu trúc EBNF đều đổi tương đương được sang BNF thuần:\n```\nEBNF: <Lệnh if> ::= IF <Biểu thức> THEN <Lệnh> [ ELSE <Lệnh> ]\nBNF : <Lệnh if> ::= 'IF' <Biểu thức> 'THEN' <Lệnh> |\n                    'IF' <Biểu thức> 'THEN' <Lệnh> 'ELSE' <Lệnh>\n```\n- Đổi `[ X ]`: tách 2 nhánh hoặc tạo ký hiệu phụ `Opt ::= X | ε`.\n- Đổi `{ X }`: tạo ký hiệu phụ đệ quy `Rep ::= X Rep | ε` (đệ quy phải) hoặc `Rep X | ε`.\n- Đổi lặp `≥ 1` lần có dấu phân cách `X { , X }`: tạo `X Tail`, với `Tail ::= ',' X Tail | ε`.\n\n**Biến thể EBNF trong văn phạm Python (tr.8):** dùng `:` thay `::=`, bọc kết thúc trong `'...'`, không dùng `<>`, và dùng nhóm `()`, lặp `≥ 0` lần `(...)*`, lặp `≥ 1` lần `(...)+` thay cho `{}`:\n```\nif_stmt  : 'if' test ':' suite ('elif' test ':' suite)* ['else' ':' suite]\ntry_stmt : ('try' ':' suite ((except_clause ':' suite)+ ['else' ':' suite] ['finally' ':' suite] | 'finally' ':' suite))\n```\n\n**Tóm tắt.** `[X]` là `0..1` lần; `{X}` hay `(X)*` là `≥ 0` lần; `(X)+` là `≥ 1` lần; BNF và EBNF tương đương nhau về lớp ngôn ngữ mô tả.\n\n**Tự kiểm tra:** `ch4-q03`, `ch4-q07`, `ch4-q08`.",
    pitfalls: [
      "Tưởng EBNF mạnh hơn BNF (mô tả được ngôn ngữ cảm ngữ cảnh) — thực ra EBNF chỉ là viết tắt tiện lợi của BNF.",
      "Nhầm `{ X }` (`≥ 0` lần, cần đệ quy khi đổi sang BNF) với `[ X ]` (`0` hoặc `1` lần), hoặc quên nhánh `ε` khi tách ký hiệu phụ.",
      "Viết `{ ',' X }` thay cho `X { ',' X }` khi biểu diễn danh sách có từ `1` phần tử trở lên ngăn cách bởi dấu phẩy.",
      "**Slide tr.6–8:** tr.6 ghi không cần `''` và dùng `{}`, còn tr.8 (Python) lại dùng `'...'`, `:`, `*`, `+`, `()`; ngoài ra tr.6 nêu chỉ số lặp `m`, `n` nhưng không giải thích rõ cái nào là cận dưới/cận trên."
    ],
    ref: "Bài 4 tr.6–8"
  }, {
    title: "K3. Cú pháp KPL qua BNF, vào/ra chuẩn và hàm",
    body: "Ngôn ngữ KPL (tr.9–16) được đặc tả bằng 93/94 luật BNF với quy ước token: từ khoá `KW_*`, định danh/hằng `TK_*`, ký hiệu đặc biệt `SB_*`, ký hiệu không kết thúc `<...>`. Các cấu trúc lặp đều viết bằng đệ quy phải kèm nhánh `ε`.\n\n**Những quy tắc dễ sai khi đọc và viết chương trình KPL:**\n1. **Cấu trúc `<Prog>` và thứ tự bắt buộc trong `<Block>` (luật 01–10):**\n```\nPROGRAM id ; [CONST ...] [TYPE ...] [VAR ...] [FUNCTION/PROCEDURE ...] BEGIN <Statements> END .\n```\nMỗi phần khai báo (trừ `BEGIN ... END`) là tuỳ chọn, nhưng nếu xuất hiện **phải theo đúng thứ tự** `CONST → TYPE → VAR → SubDecls → BEGIN ... END`.\n2. **Khai báo biến, mảng và tham số (luật 19, 25–36, 92):** mỗi `<VarDecl>` chỉ khai báo **một** định danh (`VAR x: INTEGER; y: INTEGER;`, không gộp `x, y`). Mảng viết `ARRAY (. 10 .) OF <Type>`, truy xuất phần tử `a(. i .)`. Tham số hình thức phân cách bởi `;` (`(x: INTEGER; VAR y: CHAR)`) và chỉ dùng `<BasicType>` (`INTEGER` hoặc `CHAR`).\n3. **0 tham số / 0 đối số KHÔNG viết `()` (luật 25–26, 65–66):** `<Params> ::= ε` và `<Arguments> ::= ε` nên gọi/khai báo không tham số viết `READI`, `CALL WRITELN`, `FUNCTION F: INTEGER;` (không viết `READI()`, `F()`). Đối số khi gọi cách nhau bởi dấu `,`.\n4. **Lệnh rỗng và câu lệnh (luật 46–64):** `<Statement> ::= ε` nên `BEGIN END` hợp lệ và có thể có `;` trước `END`. Gọi thủ tục bắt buộc dùng từ khoá `CALL`.\n5. **Vào/ra chuẩn & trả giá trị hàm (tr.15–16):**\n   - **Đọc vào (hàm, 0 tham số):** `READI` (số nguyên), `READC` (ký tự) — dùng trong biểu thức, không dùng `CALL`.\n   - **In ra (thủ tục):** `WRITEI(x)` (1 tham số), `WRITEC(c)` (1 tham số), `WRITELN` (0 tham số) — gọi bằng `CALL`.\n   - **Hàm không có `return`:** trả kết quả bằng cách **gán trực tiếp vào tên hàm ở vế trái** (`sum := x + y;`).\n\n**Tóm tắt.** Ghi nhớ 5 điểm đặc thù của KPL: thứ tự `<Block>`, không gộp `VAR x, y`, không viết `()` khi rỗng, phân biệt `;` (tham số) với `,` (đối số), và gán tên hàm thay cho `return`.\n\n**Tự kiểm tra:** `ch4-q04`, `ch4-q09`, `ch4-q10`, `ch4-q11`.",
    pitfalls: [
      "Viết `READI()`, `CALL WRITELN()`, `FUNCTION F(): INTEGER;` — sai vì trong BNF KPL nhánh rỗng của `<Params>` và `<Arguments>` là `ε`, không phải `()`.",
      "Dùng `CALL` trước hàm (`CALL READI`) hoặc quên `CALL` trước thủ tục (`WRITEI(a);`).",
      "Dùng `return` trong hàm KPL, gộp `VAR a, b: INTEGER;`, hoặc đặt `VAR` trước `CONST`."
    ],
    ref: "Bài 4 tr.9–16"
  }, {
    title: "K4. Sơ đồ cú pháp và chuyển đổi qua lại Sơ đồ ↔ EBNF ↔ BNF",
    body: "**Sơ đồ cú pháp (tr.17–18)** mô tả cú pháp ngôn ngữ lập trình dưới dạng **đồ thị định hướng** có lối vào (`Entry`) và lối ra (`Exit`) xác định; mỗi sơ đồ có **một tên duy nhất**.\n\n**Quy ước hình học (rút từ hình minh hoạ tr.18–25):**\n- **Hình tròn / oval** `(t)`: ký hiệu **kết thúc** (từ tố trực tiếp như `PROGRAM`, `;`, `IDENTIFIER`, `digit`).\n- **Hình chữ nhật** `[NT]`: ký hiệu **không kết thúc** (gọi sang sơ đồ cùng tên, như `[block]`, `[statement]`).\n\n**5 mẫu chuyển đổi tương đương Sơ đồ ↔ EBNF ↔ BNF:**\n```\n1. Tuần tự   : -> [A] -> [B] ->           <=>  A B\n2. Rẽ nhánh  : ->--+-> [A] --+->          <=>  A | B\n                   +-> [B] --+\n3. Tuỳ chọn  : ->--+-> [A] --+->          <=>  [ A ]          <=> Opt ::= A | ε\n                   +---------+ (bỏ qua)\n4. Lặp >= 0  : ->--+---------+->          <=>  { A }          <=> Rep ::= A Rep | ε\n                   +--< [A] <-+\n5. Lặp >= 1  : ->--+-> [A] --+->          <=>  A { ',' A }    <=> List ::= A Tail\n     có sep        +--< (,) <-+                                   Tail ::= ',' A Tail | ε\n```\n**Ví dụ `identifier` (tr.18):** đi qua một `[letter]` bắt buộc, rồi rẽ vào vòng lặp quay về trước nút chọn `[digit]` hoặc `[letter]`, sau đó đi ra `Exit` ⇒ tương đương `<identifier> ::= <letter> { <letter> | <digit> }`.\n\n**Tóm tắt.** Sơ đồ cú pháp là đồ thị định hướng tương đương với EBNF/BNF: tròn/oval là kết thúc, chữ nhật là không kết thúc; chú ý phân biệt vòng lặp `≥ 0` (có đường đi thẳng qua không qua nút) với vòng lặp `≥ 1` (phải đi qua thân ít nhất một lần trước khi có đường quay lui).\n\n**Tự kiểm tra:** `ch4-q05`, `ch4-q12`, `ch4-q16`.",
    pitfalls: [
      "Đảo ngược quy ước hình học (tưởng chữ nhật là kết thúc, tròn/oval là không kết thúc) hoặc nghĩ sơ đồ là đồ thị vô hướng.",
      "Tách nhầm vòng lặp chọn `digit | letter` trong `identifier` thành `{ digit } { letter }` (không cho phép xen kẽ `A1B2`), hoặc quên `[letter]` bắt buộc ở đầu.",
      "Nối đường quay lui trong lặp có dấu phân cách sai vị trí khiến thiếu dấu phân cách hoặc cho phép lặp `0` lần khi đề yêu cầu `≥ 1` lần.",
      "**Slide tr.17–18** không viết thành lời quy ước hình tròn vs hình chữ nhật mà chỉ thể hiện qua hình vẽ các trang 18–25."
    ],
    ref: "Bài 4 tr.17–18"
  }, {
    title: "K5. Đối chiếu Sơ đồ cú pháp KPL và BNF KPL",
    body: "Các trang 19–25 minh hoạ toàn bộ ngôn ngữ KPL bằng sơ đồ cú pháp, tương ứng trực tiếp với bảng BNF ở các trang 9–14:\n- **Gom đệ quy phải thành vòng lặp:** Các ký hiệu phụ trong BNF như `<ConstDecls>`, `<Statements2>`, `<Expression3>`, `<Term2>`, `<Indexes>` được vẽ trực tiếp thành các vòng lặp trên sơ đồ `block`, `statement`, `expression`, `term`, `variable` — giúp nhìn rõ thứ tự và tính lặp.\n- **Làm rõ chỗ dễ nhầm của BNF:** Sơ đồ `assignst` và `factor` (tr.23–25) tách rõ nhánh dùng `IDENTIFIER` kết hợp với `(. expression .)`, `( expression , ... )`, hoặc đứng đơn — tiền đề để Bài 8 xét điều kiện `LL(2)`.\n\n**Bảng tổng hợp các lỗi/sai lệch trên slide KPL cần biết khi ôn thi:**\n```\nVị trí         Nội dung trên slide                  Bản đúng / Nhận xét\n─────────────────────────────────────────────────────────────────────────\ntr.9-10 BNF    08) <Block4> ::= <SubDecls><Block5>   Dư luật 09 (gây nhập nhằng\n               09) <Block4> ::= <Block5>             vì <SubDecls> ::= ε ở tr.10)\ntr.9 vs tr.13  SB_EQUAL (luật 13, 16) vs SB_EQ (69)  2_Parser chỉ dùng SB_EQ\ntr.13 BNF      Đánh số trùng 68) ở 2 luật liên tiếp  Thực tế có 94 dòng luật\ntr.14 BNF      88) <FunctionApptication>             Lỗi gõ (t thay l ở luật 91)\ntr.20 sơ đồ    Nhãn 'funcdol'                        Gõ sai 'funcdcl'\ntr.21 vs 22    unsignedinteger: chữ nhật vs oval     Không nhất quán ký hiệu nút\ntr.23 sơ đồ    proccall thiếu đường bỏ qua đối số    Mâu thuẫn BNF 58, 66 & call WRITELN\n```\n\n**Tóm tắt.** Sơ đồ cú pháp KPL trực quan hoá các vòng lặp đệ quy phải của BNF KPL; khi đối chiếu BNF với sơ đồ có thể phát hiện lỗi vẽ thiếu nhánh (`proccall`), lỗi gõ nhãn (`funcdol`) và luật dư thừa gây nhập nhằng (`<Block4>`).\n\n**Tự kiểm tra:** `ch4-q19`, `ch4-q20`.",
    pitfalls: [
      "Tin hoàn toàn hình `proccall` tr.23 mà nghĩ thủ tục KPL bắt buộc có dấu ngoặc `(...)` — BNF luật 58, 66 và ví dụ `call WRITELN;` (tr.15) đều cho phép không có `(...)`.",
      "Tưởng phải giữ luật `09) <Block4> ::= <Block5>` mới cho phép bỏ qua khai báo hàm/thủ tục — vì `<SubDecls> ::= ε` (luật 22), chỉ cần luật 08 là đủ sinh `<Block5>` mà không gây nhập nhằng."
    ],
    ref: "Bài 4 tr.9–14, 19–25"
  }],

  questions: [
  /* ======================= MỨC 1 – NHỚ (5) ======================= */
  {
    id: "ch4-q01", type: "single", level: 1, tags: ["sieu-ngu", "bnf"],
    stem: "Theo Bài 4, **siêu ngữ (metalanguage)** và **BNF (Backus–Naur Form)** là gì?",
    options: [
      { id: "a", text: "Siêu ngữ là ngôn ngữ dùng để mô tả ngôn ngữ khác; BNF là dạng siêu cú pháp dùng mô tả văn phạm ngôn ngữ lập trình, tập lệnh và giao thức truyền thông", why: "Đúng nguyên văn định nghĩa ở trang 2." },
      { id: "b", text: "Siêu ngữ là ngôn ngữ lập trình bậc cao; BNF là chương trình biên dịch chuyển mã nguồn sang mã máy", why: "Sai: siêu ngữ không dùng để viết phần mềm thông thường mà để **mô tả** ngôn ngữ khác; BNF là ký pháp đặc tả cú pháp, không phải trình biên dịch." },
      { id: "c", text: "Siêu ngữ là công cụ đoán nhận xâu như ôtômat hữu hạn; BNF dùng để kiểm tra kiểu dữ liệu ở pha ngữ nghĩa", why: "Sai: BNF là ký pháp văn phạm mô tả **cú pháp**, không phải ôtômat đoán nhận hay công cụ kiểm tra kiểu." },
      { id: "d", text: "Siêu ngữ là tập các từ tố của ngôn ngữ nguồn; BNF là bảng từ khoá của ngôn ngữ đó", why: "Sai: tập từ tố thuộc tầng từ vựng, không phải siêu ngữ." }
    ],
    answer: ["a"],
    explanation: "Siêu ngữ (metalanguage) là ngôn ngữ dùng để mô tả ngôn ngữ khác. BNF là dạng siêu cú pháp được dùng rộng rãi để mô tả văn phạm ngôn ngữ lập trình, tập lệnh và giao thức truyền thông.",
    ref: "Bài 4 tr.2"
  }, {
    id: "ch4-q02", type: "multi", level: 1, partial: true, tags: ["bnf", "epsilon", "phi-ngu-canh"],
    stem: "Chọn **tất cả** các phát biểu đúng về ký pháp BNF có dạng luật `N ::= s`.",
    options: [
      { id: "a", text: "Vế trái `N` là một ký hiệu không kết thúc (tên cấu trúc cú pháp, thường bao trong cặp `<>`)", why: "Đúng theo trang 3–4." },
      { id: "b", text: "Vế phải `s` là xâu gồm `0` hay nhiều ký hiệu kết thúc và không kết thúc (có thể là `ε`)", why: "Đúng: trang 4 ghi rõ `0` hay nhiều ký hiệu." },
      { id: "c", text: "Các luật có chung vế trái có thể viết gộp và phân cách bằng dấu `|`", why: "Đúng theo trang 4." },
      { id: "d", text: "Các ký hiệu kết thúc trong BNF thuần thường được bao bằng nháy đơn hoặc nháy kép", why: "Đúng theo trang 3." },
      { id: "e", text: "Vế trái `N` có thể gồm hai ký hiệu trở lên như `a <X> ::= b` (cảm ngữ cảnh)", why: "Sai: mỗi luật BNF có vế trái là **đúng một** ký hiệu không kết thúc." },
      { id: "f", text: "Mỗi ký hiệu không kết thúc chỉ được định nghĩa bởi tối đa một luật duy nhất", why: "Sai: trang 4 nêu rõ mỗi ký hiệu không kết thúc được định nghĩa bằng **một hay nhiều** luật." }
    ],
    answer: ["a", "b", "c", "d"],
    explanation: "Trong BNF: `N` là một ký hiệu không kết thúc (thường bọc `<>`), được định nghĩa bởi một hay nhiều luật; `s` có `≥ 0` ký hiệu (cho phép `ε`); kết thúc thường bọc `'...'` hoặc `\"...\"`; các luật chung vế trái ngăn cách bằng `|`.",
    ref: "Bài 4 tr.3–4"
  }, {
    id: "ch4-q03", type: "table", level: 1, mode: "text", tags: ["ebnf"],
    stem: "Ghép mỗi ký hiệu EBNF (tr.6 và biến thể Python tr.8) với ý nghĩa tương ứng. Gõ một trong các mã ngắn: `OPT` (tuỳ chọn 0 hoặc 1 lần), `REP0` (lặp 0 hoặc nhiều lần), `REP1` (lặp 1 hoặc nhiều lần), `ALT` (chọn một trong các nhánh).",
    corner: "Ký hiệu EBNF", cols: ["Mã ý nghĩa"],
    rows: ["`[ X ]`", "`{ X }`", "`( X )*`", "`( X )+`", "`X | Y`"],
    answer: { "0|0": "OPT", "1|0": "REP0", "2|0": "REP0", "3|0": "REP1", "4|0": "ALT" },
    explanation: "Trong EBNF chuẩn (tr.6): `[X]` là tuỳ chọn (`OPT`), `{X}` là lặp `≥ 0` lần (`REP0`). Trong biến thể Python (tr.8): `(X)*` là lặp `≥ 0` lần (`REP0`), `(X)+` là lặp `≥ 1` lần (`REP1`), còn `|` là phép chọn nhánh (`ALT`).",
    ref: "Bài 4 tr.6, 8"
  }, {
    id: "ch4-q04", type: "table", level: 1, mode: "text", tags: ["kpl-vao-ra", "kpl-bnf"],
    stem: "Phân loại 5 chương trình con vào/ra chuẩn của KPL (tr.15). Với cột **Loại**, gõ `HAM` (hàm) hoặc `TT` (thủ tục); với cột **Số tham số**, gõ `0` hoặc `1`.",
    answerImages: ["kpl-vao-ra"],
    corner: "Tên chuẩn", cols: ["Loại (HAM/TT)", "Số tham số (0/1)"],
    rows: ["`READI`", "`READC`", "`WRITEI`", "`WRITEC`", "`WRITELN`"],
    answer: {
      "0|0": "HAM", "0|1": "0",
      "1|0": "HAM", "1|1": "0",
      "2|0": "TT",  "2|1": "1",
      "3|0": "TT",  "3|1": "1",
      "4|0": "TT",  "4|1": "0"
    },
    explanation: "Theo trang 15: đọc vào là các **hàm** 0 tham số (`READI`, `READC`, dùng trong lệnh gán như `a := READI;`); in ra là các **thủ tục** (`WRITEI`, `WRITEC` nhận 1 tham số; `WRITELN` nhận 0 tham số, gọi bằng `CALL WRITELN;`).",
    ref: "Bài 4 tr.15"
  }, {
    id: "ch4-q05", type: "multi", level: 1, partial: true, tags: ["so-do-cu-phap", "so-do-cu-phap-bnf"],
    stem: "Chọn **tất cả** các phát biểu đúng về **sơ đồ cú pháp** (syntax diagram).",
    options: [
      { id: "a", text: "Là công cụ mô tả cú pháp của ngôn ngữ lập trình dưới dạng đồ thị định hướng", why: "Đúng theo trang 17." },
      { id: "b", text: "Mỗi sơ đồ cú pháp có lối vào (`Entry`) và lối ra (`Exit`) xác định", why: "Đúng theo trang 17–18." },
      { id: "c", text: "Mỗi sơ đồ cú pháp có một tên duy nhất", why: "Đúng theo trang 17." },
      { id: "d", text: "Theo quy ước minh hoạ trên slide, nút tròn/oval biểu diễn ký hiệu kết thúc, còn nút chữ nhật biểu diễn ký hiệu không kết thúc", why: "Đúng theo các hình minh hoạ từ trang 18 đến trang 25." },
      { id: "e", text: "Là đồ thị vô hướng nên có thể đi ngược chiều mũi tên từ `Exit` về `Entry`", why: "Sai: sơ đồ cú pháp là **đồ thị định hướng**, chỉ đi theo chiều mũi tên." },
      { id: "f", text: "Nút chữ nhật là ký hiệu kết thúc, còn nút tròn/oval là ký hiệu không kết thúc", why: "Sai: quy ước bị đảo ngược so với các trang 18–25." }
    ],
    answer: ["a", "b", "c", "d"],
    explanation: "Sơ đồ cú pháp là đồ thị định hướng có `Entry`, `Exit` và tên duy nhất (tr.17); trong các sơ đồ KPL và `identifier` (tr.18–25), hình tròn/oval là ký hiệu kết thúc và hình chữ nhật là ký hiệu không kết thúc.",
    ref: "Bài 4 tr.17–25"
  },

  /* ======================= MỨC 2 – HIỂU (7) ======================= */
  {
    id: "ch4-q06", type: "multi", level: 2, partial: true, tags: ["bnf", "de-quy", "epsilon"],
    stem: "Cho văn phạm `<số thực>` đúng như trang 5 của slide:\n```\n<số thực>       ::= <dấu><số tự nhiên> |\n                    <dấu><số tự nhiên>'.'<dãy chữ số> |\n                    <dấu>'.'<chữ số><dãy chữ số> |\n                    <số thực>'e'<số tự nhiên>\n<dấu>           ::= ε | '+' | '-'\n<số tự nhiên>   ::= '0' | <chữ số khác 0><dãy chữ số>\n<chữ số khác 0> ::= '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'\n<dãy chữ số>    ::= ε | <chữ số><dãy chữ số>\n<chữ số>        ::= '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'\n```\nChọn **tất cả** các xâu **thuộc** ngôn ngữ do văn phạm này sinh ra.",
    options: [
      { id: "a", text: "`3.`", why: "Đúng: dùng nhánh 2 với `<dấu> ⇒ ε`, `<số tự nhiên> ⇒ '3'`, `<dãy chữ số> ⇒ ε`." },
      { id: "b", text: "`-.5`", why: "Đúng: dùng nhánh 3 với `<dấu> ⇒ '-'`, `<chữ số> ⇒ '5'`, `<dãy chữ số> ⇒ ε`." },
      { id: "c", text: "`1e2e3`", why: "Đúng theo luật tr.5: nhánh 4 dùng đệ quy trái `<số thực> ⇒ <số thực>'e'<số tự nhiên>` hai lần cho ra `(1e2)e3`." },
      { id: "d", text: "`05`", why: "Sai: `<số tự nhiên>` nếu bắt đầu bằng `'0'` thì dừng luôn (chỉ sinh được `'0'`, không có `<dãy chữ số>` đi sau)." },
      { id: "e", text: "`1e-5`", why: "Sai theo luật tr.5: sau `'e'` là `<số tự nhiên>`, không có `<dấu>` nên không sinh được `-` ở phần mũ." },
      { id: "f", text: "`.`", why: "Sai: nhánh 2 đòi ít nhất 1 chữ số trước `.`, nhánh 3 đòi ít nhất 1 `<chữ số>` sau `.`." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Phải kiểm tra từng xâu theo **đúng tập luật đã viết** trên trang 5, không đoán theo quy tắc số thực thông thường: `3.` hợp lệ vì `<dãy chữ số>` có thể ra `ε`; `-.5` hợp lệ theo nhánh 3; `1e2e3` hợp lệ vì nhánh 4 đệ quy trái; còn `05` bị chặn bởi `<số tự nhiên>` và `1e-5` bị chặn do sau `'e'` thiếu `<dấu>`.",
    ref: "Bài 4 tr.5"
  }, {
    id: "ch4-q07", type: "single", level: 2, tags: ["bnf", "ebnf", "chuyen-doi-bnf-ebnf", "phi-ngu-canh"],
    stem: "Khi so sánh BNF và EBNF (tr.6–7), nhận định nào sau đây **đúng**?",
    options: [
      { id: "a", text: "BNF và EBNF mô tả cùng lớp ngôn ngữ phi ngữ cảnh; mọi luật dùng `[]` và `{}` của EBNF đều chuyển tương đương sang BNF thuần bằng tách nhánh và đệ quy", why: "Đúng: `[X]` đổi bằng tách nhánh (như `<Lệnh if>` tr.7), còn `{X}` đổi bằng ký hiệu phụ đệ quy + `ε`." },
      { id: "b", text: "EBNF có sức mạnh biểu đạt lớn hơn BNF nên mô tả được cả ngôn ngữ cảm ngữ cảnh như `{ aⁿbⁿcⁿ | n ≥ 1 }`", why: "Sai: EBNF vẫn chỉ mô tả ngôn ngữ phi ngữ cảnh, không vượt khỏi lớp Chomsky loại 2." },
      { id: "c", text: "Để chuyển `{ X }` trong EBNF sang BNF chỉ cần tách thành hai nhánh không đệ quy, giống như chuyển `[ X ]`", why: "Sai: `[X]` có tối đa 1 lần nên không cần đệ quy, còn `{X}` lặp vô hạn lần nên bắt buộc dùng đệ quy." },
      { id: "d", text: "Sự khác nhau duy nhất giữa BNF và EBNF là EBNF không dùng dấu nháy đơn quanh ký hiệu kết thúc", why: "Sai: điểm cốt lõi của EBNF là bổ sung các ký hiệu mở rộng như `[]` và `{}` để rút gọn cấu trúc tuỳ chọn và lặp." }
    ],
    answer: ["a"],
    explanation: "EBNF chỉ làm cú pháp mô tả ngắn gọn và dễ đọc hơn (nhờ `[]`, `{}`), không làm tăng lớp ngôn ngữ mô tả được so với BNF.",
    ref: "Bài 4 tr.6–7"
  }, {
    id: "ch4-q08", type: "multi", level: 2, partial: true, tags: ["ebnf"],
    stem: "Dựa vào đoạn văn phạm Python trên EBNF ở trang 8:\n```\nif_stmt: 'if' test ':' suite ('elif' test ':' suite)* ['else' ':' suite]\ntry_stmt: ('try' ':' suite\n           ((except_clause ':' suite)+\n            ['else' ':' suite]\n            ['finally' ':' suite] |\n            'finally' ':' suite))\nwith_stmt: 'with' with_item (',' with_item)* ':' suite\n```\nChọn **tất cả** các dạng câu **hợp lệ** theo các luật trên.",
    options: [
      { id: "a", text: "`try : suite finally : suite`", why: "Hợp lệ: đi theo nhánh thứ hai sau dấu `|` bên trong `try_stmt`." },
      { id: "b", text: "`try : suite except_clause : suite else : suite finally : suite`", why: "Hợp lệ: đi theo nhánh thứ nhất với `1` khối `except_clause` (`+` cho phép `≥ 1`), kèm tuỳ chọn `else` và `finally`." },
      { id: "c", text: "`if test : suite else : suite`", why: "Hợp lệ: phần `('elif' ...)*` lặp `0` lần và chọn phần tuỳ chọn `['else' ':' suite]`." },
      { id: "d", text: "`try : suite else : suite`", why: "Sai: phần `['else' ':' suite]` chỉ nằm trong nhánh có `(except_clause ':' suite)+`, không thể có `else` mà thiếu `except_clause`." },
      { id: "e", text: "`try : suite`", why: "Sai: sau `'try' ':' suite`, bắt buộc phải có ít nhất một `except_clause` (dấu `+`) hoặc một `'finally'`." },
      { id: "f", text: "`with : suite`", why: "Sai: `with_stmt` bắt buộc có ít nhất một `with_item` ngay sau `'with'`." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Đọc kỹ ký hiệu lặp trong biến thể Python (tr.8): `(...)*` cho phép `0` lần (nên `if ... else ...` không cần `elif`), `(...)+` đòi hỏi `≥ 1` lần (nên `try` bắt buộc phải có `except_clause` hoặc `finally`, và `else` chỉ đi sau `except_clause`).",
    ref: "Bài 4 tr.8"
  }, {
    id: "ch4-q09", type: "table", level: 2, mode: "text", tags: ["kpl-bnf"],
    stem: "Trong văn phạm BNF của KPL (tr.9–14), phân loại từng ký hiệu sau bằng cách gõ mã ngắn: `KW` (từ khoá), `TK` (từ tố định danh/hằng), `SB` (ký hiệu đặc biệt), `NT` (ký hiệu không kết thúc).",
    lookup: ["kpl-bnf"],
    corner: "Ký hiệu trong BNF KPL", cols: ["Mã phân loại"],
    rows: ["`KW_ARRAY`", "`TK_NUMBER`", "`SB_LSEL`", "`<Block2>`", "`SB_ASSIGN`", "`<BasicType>`"],
    answer: {
      "0|0": "KW", "1|0": "TK", "2|0": "SB",
      "3|0": "NT", "4|0": "SB", "5|0": "NT"
    },
    explanation: "Trong KPL (tr.9–14): tiền tố `KW_` là từ khoá (`KW_ARRAY`), `TK_` là token tổng quát như định danh/số/ký tự (`TK_NUMBER`), `SB_` là ký hiệu đặc biệt (`SB_LSEL` là `(.`, `SB_ASSIGN` là `:=`), còn tên trong cặp `<>` là ký hiệu không kết thúc (`<Block2>`, `<BasicType>`).",
    ref: "Bài 4 tr.9–14"
  }, {
    id: "ch4-q10", type: "order", level: 2, tags: ["kpl-bnf"],
    stem: "Theo BNF của `<Block>` trong KPL (tr.9–10, luật 02–10), sắp xếp 5 thành phần sau theo đúng **thứ tự xuất hiện bắt buộc** trong một khối chương trình.",
    lookup: ["kpl-bnf"],
    items: [
      { id: "c", text: "Khai báo hằng (`KW_CONST ...`)" },
      { id: "t", text: "Khai báo kiểu (`KW_TYPE ...`)" },
      { id: "v", text: "Khai báo biến (`KW_VAR ...`)" },
      { id: "s", text: "Khai báo hàm và thủ tục (`<SubDecls>`)" },
      { id: "b", text: "Khối lệnh thực thi (`KW_BEGIN <Statements> KW_END`)" }
    ],
    answerOrder: ["c", "t", "v", "s", "b"],
    explanation: "Luật 02–10 quy định chuỗi chuyển tiếp một chiều `<Block> → <Block2> → <Block3> → <Block4> → <Block5>`: vì vậy thứ tự cố định là `CONST` → `TYPE` → `VAR` → `FUNCTION/PROCEDURE` → `BEGIN ... END`.",
    ref: "Bài 4 tr.9–10"
  }, {
    id: "ch4-q11", type: "single", level: 2, tags: ["kpl-bnf", "kpl-vao-ra", "kpl-ham", "epsilon"],
    stem: "Dựa vào văn phạm BNF và quy ước KPL (tr.10–16), phát biểu nào sau đây **SAI**?",
    lookup: ["kpl-bnf", "kpl-vao-ra"],
    options: [
      { id: "a", text: "Khi gọi hàm không tham số như `READI` trong KPL, bắt buộc phải viết cặp ngoặc tròn rỗng: `a := READI();`", why: "Đúng là câu **SAI**: theo luật 65–66 `<Arguments> ::= SB_LPAR ... SB_RPAR | ε`, không có nhánh `()`. Trang 15 viết rõ `a := READI;`." },
      { id: "b", text: "KPL không có lệnh `return`; hàm trả kết quả bằng lệnh gán có tên hàm ở vế trái", why: "Phát biểu đúng (trang 16)." },
      { id: "c", text: "Trong danh sách tham số hình thức `<Params>` các tham số cách nhau bởi `;`, còn trong `<Arguments>` các đối số cách nhau bởi `,`", why: "Phát biểu đúng (luật 27 dùng `SB_SEMICOLON`, luật 67 dùng `SB_COMMA`)." },
      { id: "d", text: "Khối lệnh rỗng `BEGIN END` là hợp lệ theo BNF của KPL", why: "Phát biểu đúng: luật 46 `<Statements> ::= <Statement> <Statements2>`, luật 55 `<Statement> ::= ε`, luật 48 `<Statements2> ::= ε`." }
    ],
    answer: ["a"],
    explanation: "Trong KPL, cả `<Params>` (luật 25–26) lẫn `<Arguments>` (luật 65–66) đều chuyển trực tiếp sang `ε` khi không có tham số/đối số — không có dạng `()`. Vì vậy `a := READI;` và `CALL WRITELN;` không viết ngoặc `()`.",
    ref: "Bài 4 tr.10–16"
  }, {
    id: "ch4-q12", type: "single", level: 2, tags: ["so-do-cu-phap", "so-do-cu-phap-bnf", "ebnf"],
    stem: "Từ sơ đồ cú pháp `identifier` ở trang 18 (đi qua một nút `letter`, sau đó là ngã rẽ có thể quay vòng qua `digit` hoặc `letter` rồi về lại trước ngã rẽ đó hoặc đi ra `Exit`), luật EBNF nào sau đây tương đương **đúng**?",
    images: ["ch04-identifier"],
    options: [
      { id: "a", text: "`<identifier> ::= <letter> { <letter> | <digit> }`", why: "Đúng: bắt buộc `1` chữ cái đầu, theo sau là `0` hoặc nhiều ký tự bất kỳ thuộc `letter` hoặc `digit` (cho phép xen kẽ như `A1B2`)." },
      { id: "b", text: "`<identifier> ::= { <letter> | <digit> }`", why: "Sai: thiếu `<letter>` bắt buộc ở đầu nên cho phép xâu rỗng hoặc bắt đầu bằng chữ số (`1A`)." },
      { id: "c", text: "`<identifier> ::= <letter> [ <letter> | <digit> ]`", why: "Sai: dấu `[]` chỉ cho tối đa 1 ký tự đi sau, nên không sinh được định danh dài từ 3 ký tự trở lên." },
      { id: "d", text: "`<identifier> ::= <letter> { <digit> } { <letter> }`", why: "Sai: tách thành hai vòng lặp nối tiếp nhau khiến không thể sinh định danh có chữ số và chữ cái xen kẽ như `x1y`." }
    ],
    answer: ["a"],
    explanation: "Trên sơ đồ trang 18, đường đi bắt buộc qua `letter` một lần rồi mới vào vòng lặp chọn `digit` hoặc `letter` quay về cùng một điểm hội tụ, tương ứng chính xác với `<letter> { <letter> | <digit> }`.",
    ref: "Bài 4 tr.18"
  },

  /* ======================= MỨC 3 – VẬN DỤNG (6) ======================= */
  {
    id: "ch4-q13", type: "cloze", level: 3, tags: ["ebnf", "bnf", "chuyen-doi-bnf-ebnf", "epsilon"],
    stem: "Chuyển luật EBNF sau sang **BNF thuần (đệ quy phải)** tương đương:\n```\n<Decl> ::= LET <Id> { , <Id> } [ = <Expr> ] ;\n```\nĐiền vào 4 chỗ trống trong đoạn luật BNF bên dưới.",
    code: `<Decl>    ::= 'LET' <Id> {{b1}} {{b2}} ';'
<IdTail>  ::= {{b3}} | ε
<OptInit> ::= '=' <Expr> | {{b4}}`,
    blanks: [
      { id: "b1", choices: ["<IdTail>", "[ <IdTail> ]", "<Id>"], answer: "<IdTail>" },
      { id: "b2", choices: ["<OptInit>", "'=' <Expr>", "<Decl>"], answer: "<OptInit>" },
      { id: "b3", choices: ["',' <Id> <IdTail>", "<IdTail> ',' <Id>", "',' <Id>"], answer: "',' <Id> <IdTail>" },
      { id: "b4", choices: ["ε", "';'", "<Expr>"], answer: "ε" }
    ],
    explanation: "- Phần lặp `{ , <Id> }` đổi sang ký hiệu phụ `<IdTail>` bằng **đệ quy phải**: `<IdTail> ::= ',' <Id> <IdTail> | ε` (nếu viết `<IdTail> ',' <Id>` sẽ thành đệ quy trái, còn viết `',' <Id>` chỉ thêm được tối đa 1 biến).\n- Phần tuỳ chọn `[ = <Expr> ]` đổi thành `<OptInit> ::= '=' <Expr> | ε` (bắt buộc giữ `ε` để phần khởi tạo là tuỳ chọn).",
    ref: "Bài 4 tr.6–7"
  }, {
    id: "ch4-q14", type: "single", level: 3, tags: ["bnf", "ebnf", "chuyen-doi-bnf-ebnf", "epsilon"],
    stem: "Cho đoạn văn phạm BNF thuần mới sau:\n```\n<Path> ::= '/' <Seg> <Rest> | <Seg> <Rest>\n<Rest> ::= '/' <Seg> <Rest> | ε\n```\nLuật EBNF nào sau đây sinh **cùng ngôn ngữ** với văn phạm trên?",
    options: [
      { id: "a", text: "`<Path> ::= [ / ] <Seg> { / <Seg> }`", why: "Đúng: `[ / ]` ứng với dấu `/` tuỳ chọn ở đầu; `<Seg>` ứng với đoạn bắt buộc đầu tiên; `{ / <Seg> }` ứng với `<Rest>` lặp `≥ 0` lần." },
      { id: "b", text: "`<Path> ::= { / } <Seg> { / <Seg> }`", why: "Sai: `{ / }` cho phép nhiều dấu `/` liên tiếp ở đầu như `///a`, trong khi BNF chỉ cho phép tối đa một `/` đầu." },
      { id: "c", text: "`<Path> ::= [ / ] { / <Seg> }`", why: "Sai: thiếu `<Seg>` bắt buộc nên sinh được xâu rỗng `ε` và xâu `/` (không hợp lệ với `<Path>`)." },
      { id: "d", text: "`<Path> ::= [ / ] <Seg> [ / <Seg> ]`", why: "Sai: dùng `[ / <Seg> ]` chỉ cho phép tối đa 2 đoạn như `a/b`, không sinh được `a/b/c`." }
    ],
    answer: ["a"],
    explanation: "Tách nhân tử ở `<Path>`: có thể có hoặc không có `/` đứng đầu (`[ / ]`), theo sau luôn là `<Seg>`, và cuối cùng là `<Rest>` lặp vô hạn lần `/ <Seg>` (`{ / <Seg> }`).",
    ref: "Bài 4 tr.6–7"
  }, {
    id: "ch4-q15", type: "single", level: 3, tags: ["ebnf"],
    stem: "Theo quy ước chỉ số lặp trong EBNF (tr.6) với quy ước chỉ số dưới là cận dưới (`m`) và chỉ số trên là cận trên (`n`), cho luật:\n```\n<Code> ::= <Letter> { <Digit> }₁³ [ '-' <Letter> ]\n```\ntrong đó `<Letter>` là một chữ cái `A–Z`, `<Digit>` là một chữ số `0–9` (lặp từ `1` đến `3` lần). Xâu nào sau đây **hợp lệ**?",
    options: [
      { id: "a", text: "`K07-M`", why: "Đúng: `K` (`<Letter>`), `07` (`2` chữ số, nằm trong `[1, 3]`), `-M` (phần tuỳ chọn xuất hiện 1 lần)." },
      { id: "b", text: "`K-M`", why: "Sai: số chữ số ở giữa là `0`, vi phạm cận dưới `1`." },
      { id: "c", text: "`K1234`", why: "Sai: `1234` có `4` chữ số, vượt quá cận trên `3`." },
      { id: "d", text: "`K12-MN`", why: "Sai: phần tuỳ chọn `[ '-' <Letter> ]` chỉ cho phép đúng `1` chữ cái sau `-`, còn `MN` là `2` chữ cái." }
    ],
    answer: ["a"],
    explanation: "Với `{ <Digit> }₁³`, phần tử `<Digit>` phải lặp ít nhất `1` lần và nhiều nhất `3` lần, phần `[ '-' <Letter> ]` xuất hiện `0` hoặc `1` lần. Chỉ `K07-M` thoả mãn tất cả các ràng buộc này.",
    ref: "Bài 4 tr.6"
  }, {
    id: "ch4-q16", type: "single", level: 3, tags: ["so-do-cu-phap", "so-do-cu-phap-bnf", "ebnf"],
    stem: "Cho sơ đồ cú pháp mới `SelectStmt` vẽ theo quy ước `(t)` là ký hiệu kết thúc, `[NT]` là ký hiệu không kết thúc:\n```\nSelectStmt:\n──► (SELECT) ──►┬──► (DISTINCT) ──►┬──►┬──► [Col] ──►┬──► (FROM) ──► [Table] ──►\n                │                  ▲   ▲             │\n                └──► (bỏ qua) ─────┘   └─── ( , ) ◄──┘\n```\nLuật EBNF nào sau đây tương đương **chính xác** với sơ đồ trên?",
    options: [
      { id: "a", text: "`<SelectStmt> ::= SELECT [ DISTINCT ] <Col> { , <Col> } FROM <Table>`", why: "Đúng: qua `(SELECT)`, có nhánh bỏ qua `(DISTINCT)` tương ứng `[ DISTINCT ]`, phải đi qua `[Col]` ít nhất 1 lần rồi quay lui qua `( , )` tương ứng `<Col> { , <Col> }`, cuối cùng qua `(FROM)` và `[Table]`." },
      { id: "b", text: "`<SelectStmt> ::= SELECT [ DISTINCT ] { <Col> , } FROM <Table>`", why: "Sai: vòng lặp trên hình là `<Col>` đi trước `( , )` chứ không phải `<Col>` kết thúc bằng dấu `,`; theo hình dấu `,` chỉ đứng **giữa** hai `<Col>` và không có trường hợp 0 cột." },
      { id: "c", text: "`<SelectStmt> ::= SELECT { DISTINCT } <Col> [ , <Col> ] FROM <Table>`", why: "Sai: đã đảo ngược ký hiệu tuỳ chọn `[]` và lặp `{}` so với cấu trúc đường đi tắt và vòng lặp trên sơ đồ." },
      { id: "d", text: "`<SelectStmt> ::= SELECT DISTINCT <Col> { , <Col> } FROM <Table>`", why: "Sai: bỏ sót nhánh `(bỏ qua)` ở `(DISTINCT)`." }
    ],
    answer: ["a"],
    explanation: "Đọc từ trái sang phải theo chiều mũi tên: `(SELECT)` → cặp nhánh `(DISTINCT)` song song với `(bỏ qua)` là `[ DISTINCT ]` → đi thẳng qua `[Col]` rồi mới có vòng phản hồi qua `( , )` quay lại trước `[Col]` là `<Col> { , <Col> }` → `(FROM)` và `[Table]`.",
    ref: "Bài 4 tr.17–18"
  }, {
    id: "ch4-q17", type: "multi", level: 3, partial: true, tags: ["kpl-bnf", "kpl-vao-ra", "epsilon"],
    stem: "Dựa vào toàn bộ văn phạm BNF của KPL (tr.9–15), chọn **tất cả** các chương trình KPL **hợp lệ về cú pháp**. Trong KPL, `(.` và `.)` là hai token bao kích thước hoặc chỉ số mảng, như `[` và `]` trong C.",
    lookup: ["kpl-bnf", "kpl-vao-ra"],
    options: [
      { id: "a", text: "`P1`:\n```\nPROGRAM P1;\nVAR n: INTEGER;\nBEGIN\n  n := READI;\n  CALL WRITEI(n)\nEND.\n```", why: "Hợp lệ: khai báo 1 biến ở `VAR`, gán biểu thức `READI` (không `()`), gọi thủ tục `WRITEI` bằng `CALL`." },
      { id: "b", text: "`P2`:\n```\nPROGRAM P2;\nBEGIN\nEND.\n```", why: "Hợp lệ: các phần `CONST`/`TYPE`/`VAR`/`SubDecls` đều tuỳ chọn (luật 03, 05, 07, 09/22) và `<Statement> ::= ε` (luật 55)." },
      { id: "c", text: "`P3`:\n```\nPROGRAM P3;\nVAR a: INTEGER;\nCONST MAX = 10;\nBEGIN\n  a := MAX\nEND.\n```", why: "Sai cú pháp: đặt `VAR` trước `CONST`, vi phạm thứ tự cố định của `<Block>` (luật 02–06)." },
      { id: "d", text: "`P4`:\n```\nPROGRAM P4;\nVAR x, y: INTEGER;\nBEGIN\n  x := 1\nEND.\n```", why: "Sai cú pháp: luật 19 `<VarDecl> ::= TK_IDENT SB_COLON <Type> SB_SEMICOLON` chỉ cho phép khai báo từng biến một, không cho gộp `x, y`." },
      { id: "e", text: "`P5`:\n```\nPROGRAM P5;\nCONST N = 10;\nVAR a: ARRAY (. 10 .) OF INTEGER;\nBEGIN\n  a(. 1 .) := N;\n  CALL WRITELN\nEND.\n```", why: "Hợp lệ: đúng thứ tự `CONST → VAR → BEGIN`, cú pháp mảng `(. 10 .)` và `a(. 1 .)` theo luật 34, 92, và `CALL WRITELN` theo luật 58, 66." },
      { id: "f", text: "`P6`:\n```\nPROGRAM P6;\nFUNCTION F(): INTEGER;\nBEGIN\n  F := 1\nEND;\nBEGIN\nEND.\n```", why: "Sai cú pháp: theo luật 25–26, hàm không tham số phải viết `FUNCTION F: INTEGER;`, không được viết `()`." }
    ],
    answer: ["a", "b", "e"],
    explanation: "`P1`, `P2`, `P5` tuân thủ đầy đủ BNF KPL tr.9–15. `P3` sai thứ tự `VAR`/`CONST`, `P4` gộp hai biến trong một `<VarDecl>`, `P6` viết ngoặc rỗng `()` khi 0 tham số.",
    ref: "Bài 4 tr.9–15"
  }, {
    id: "ch4-q18", type: "cloze", level: 3, tags: ["kpl-bnf", "kpl-ham", "kpl-vao-ra"],
    stem: "Hoàn thiện chương trình KPL mới `DemoMax` (tìm số lớn hơn trong hai số nguyên đọc từ bàn phím) sao cho đúng chuẩn BNF KPL (tr.10–16).",
    lookup: ["kpl-bnf", "kpl-vao-ra"],
    code: `PROGRAM DemoMax;
VAR a: INTEGER; b: INTEGER;
FUNCTION max2(x: INTEGER{{b1}} y: {{b2}}): INTEGER;
BEGIN
  IF x > y THEN {{b3}} ELSE max2 := y
END;
BEGIN
  a := {{b4}};
  b := READI;
  {{b5}} WRITEI(max2(a, b));
  CALL WRITELN
END.`,
    blanks: [
      { id: "b1", choices: [";", ",", ":"], answer: ";" },
      { id: "b2", choices: ["INTEGER", "ARRAY (. 5 .) OF INTEGER", "REAL"], answer: "INTEGER" },
      { id: "b3", choices: ["max2 := x", "return x", "x := max2"], answer: "max2 := x" },
      { id: "b4", choices: ["READI", "READI()", "CALL READI"], answer: "READI" },
      { id: "b5", choices: ["CALL", "EXEC", "RETURN"], answer: "CALL" }
    ],
    explanation: "- `b1` (`;`): theo luật 27 `<Params2>`, các tham số hình thức ngăn cách bằng `;` (khác với đối số khi gọi dùng `,`).\n- `b2` (`INTEGER`): theo luật 29, 35–36, tham số chỉ nhận `<BasicType>` (`INTEGER` hoặc `CHAR`), không nhận kiểu mảng hay kiểu ngoài chuẩn như `REAL`.\n- `b3` (`max2 := x`): KPL không có lệnh `return`, phải gán kết quả vào tên hàm ở vế trái (tr.16); còn `x := max2` gán ngược vào tham số nên không trả kết quả.\n- `b4` (`READI`): `READI` là hàm 0 tham số, không dùng `()` hay `CALL`.\n- `b5` (`CALL`): `WRITEI` là thủ tục nên lời gọi bắt buộc có `CALL` (luật 58).",
    ref: "Bài 4 tr.10–16"
  },

  /* ======================= MỨC 4 – VẬN DỤNG CAO (3) ======================= */
  {
    id: "ch4-q19", type: "scenario", level: 4, tags: ["bnf", "ebnf", "chuyen-doi-bnf-ebnf", "de-quy"],
    stem: "Xét lại văn phạm `<số thực>` ở trang 5 (giữ nguyên tên ký hiệu `<dấu>`, `<số tự nhiên>`, `<chữ số>`, `<dãy chữ số>`):\n```\n<số thực> ::= <dấu><số tự nhiên> |\n              <dấu><số tự nhiên>'.'<dãy chữ số> |\n              <dấu>'.'<chữ số><dãy chữ số> |\n              <số thực>'e'<số tự nhiên>\n```",
    parts: [{
      type: "multi",
      stem: "(a) Những hạn chế / hành vi **ngoài ý muốn** nào tồn tại trong thiết kế tr.5 này?",
      options: [
        { id: "a", text: "Sinh được xâu có nhiều phần mũ liên tiếp như `1e2e3` do nhánh 4 dùng đệ quy trái `<số thực>'e'<số tự nhiên>`", why: "Đúng: thay vì giới hạn tối đa 1 chữ `'e'`, luật 4 cho phép nối thêm `'e'<số tự nhiên>` vô hạn lần." },
        { id: "b", text: "Không sinh được số khoa học có dấu mũ như `1.5e-3` hay `2e+4` vì sau `'e'` thiếu `<dấu>`", why: "Đúng: sau `'e'` chỉ có `<số tự nhiên>` (không có `'+'` hay `'-'`)." },
        { id: "c", text: "Sinh được số kết thúc lơ lửng bằng dấu chấm như `3.` vì nhánh 2 cho `<dãy chữ số> ⇒ ε`", why: "Đúng: nhiều ngôn ngữ chặt chẽ yêu cầu ít nhất một chữ số sau dấu chấm thập phân." },
        { id: "d", text: "Không thể sinh được bất kỳ số âm nào như `-5`", why: "Sai: nhánh 1 cùng `<dấu> ⇒ '-'` sinh được `-5`." },
        { id: "e", text: "Văn phạm không thể sinh được số `0`", why: "Sai: `<số tự nhiên>` có nhánh `'0'`." }
      ],
      answer: ["a", "b", "c"],
      explanation: "Văn phạm tr.5 vừa thừa (`1e2e3`, `3.`), vừa thiếu (`1e-5`, `2e+4`)."
    }, {
      type: "single",
      stem: "(b) Đặt `<phần trị>` là 3 nhánh đầu của `<số thực>` (trước `'e'`). Luật **EBNF** nào sửa đồng thời cả hai lỗi phần mũ: chỉ cho phép **tối đa 1** phần mũ `'e'` và cho phép dấu `+` / `-` sau `'e'`?",
      options: [
        { id: "a", text: "`<số thực> ::= <phần trị> [ 'e' <dấu> <số tự nhiên> ]`", why: "Đúng: `[ ... ]` bảo đảm phần mũ xuất hiện 0 hoặc 1 lần (chặn `1e2e3`), còn `<dấu>` cho phép `1.5e-3`, `2e+4` lẫn `3e0` (vì `<dấu> ⇒ ε`)." },
        { id: "b", text: "`<số thực> ::= <phần trị> { 'e' <dấu> <số tự nhiên> }`", why: "Sai: dùng `{ ... }` vẫn cho phép lặp nhiều `'e'` như `1e2e-3`." },
        { id: "c", text: "`<số thực> ::= <phần trị> 'e' <dấu> <số tự nhiên>`", why: "Sai: bắt buộc mọi số thực đều phải có `'e'`, làm mất các số bình thường như `3.14`." },
        { id: "d", text: "`<số thực> ::= <phần trị> [ 'e' ( '+' | '-' ) <số tự nhiên> ]`", why: "Sai: bắt buộc sau `'e'` phải có `+` hoặc `-`, không sinh được `3e0` hay `1e5`." }
      ],
      answer: ["a"],
      explanation: "Dùng tuỳ chọn `[ ... ]` với `<dấu>` (vốn đã chứa `ε | '+' | '-'`)."
    }, {
      type: "single",
      stem: "(c) Chuyển luật EBNF đúng ở (b) sang **BNF thuần** bằng ký hiệu phụ `<phần mũ>`. Cặp luật nào đúng?",
      options: [
        { id: "a", text: "`<số thực> ::= <phần trị><phần mũ>`, `<phần mũ> ::= 'e'<dấu><số tự nhiên> | ε`", why: "Đúng: chuyển `[ X ]` thành `<phần mũ> ::= X | ε`." },
        { id: "b", text: "`<số thực> ::= <phần trị><phần mũ>`, `<phần mũ> ::= 'e'<dấu><số tự nhiên><phần mũ> | ε`", why: "Sai: thêm `<phần mũ>` đệ quy ở cuối lại sinh ra `1e2e3`." },
        { id: "c", text: "`<số thực> ::= <phần trị><phần mũ>`, `<phần mũ> ::= 'e'<dấu><số tự nhiên>`", why: "Sai: thiếu `| ε` nên mất mọi số không có `'e'`." },
        { id: "d", text: "`<số thực> ::= <phần trị> | <phần mũ>`, `<phần mũ> ::= 'e'<dấu><số tự nhiên>`", why: "Sai: cho phép số bắt đầu trực tiếp bằng `'e5'` mà không có `<phần trị>`." }
      ],
      answer: ["a"],
      explanation: "Tuỳ chọn `[ ... ]` khi chuyển sang BNF không dùng đệ quy mà chỉ thêm nhánh `| ε`."
    }],
    explanation: "**Phân tích & sửa lỗi tr.5:**\n1. Luật gốc `<số thực> ::= <số thực>'e'<số tự nhiên>` lặp phần mũ vô hạn (`1e2e3`) và thiếu `<dấu>` sau `'e'` (chặn `1e-5`).\n2. Sửa bằng EBNF: `<số thực> ::= <phần trị> [ 'e' <dấu> <số tự nhiên> ]`.\n3. Đổi về BNF thuần: `<số thực> ::= <phần trị><phần mũ>`, `<phần mũ> ::= 'e'<dấu><số tự nhiên> | ε` (không đệ quy).",
    ref: "Bài 4 tr.5–7"
  }, {
    id: "ch4-q20", type: "scenario", level: 4, tags: ["kpl-bnf", "so-do-cu-phap-bnf", "nhap-nhang"],
    stem: "Đối chiếu văn phạm BNF KPL (tr.9–14) với các sơ đồ cú pháp KPL (tr.20–25) như một người kiểm định tài liệu đặc tả.",
    parts: [{
      type: "multi",
      stem: "(a) Các hình dưới đây cắt từ slide Bài 4; văn phạm BNF đầy đủ ở khối Tra cứu. Chọn **tất cả** các lỗi / sai lệch **có thật** trên slide:",
      images: ["kpl-luat-82-93", "kpl-sd-block", "kpl-sd-statement", "kpl-sd-expression", "kpl-vao-ra"],
      lookup: ["kpl-bnf"],
      options: [
        { id: "a", text: "Sơ đồ `block` (tr.20) gõ sai nhãn `funcdcl` (khai báo hàm) thành `funcdol`", why: "Đúng: các nhánh khác đều có đuôi `dcl` (`constdcl`, `typedcl`, `vardcl`, `procdcl`), riêng nhánh hàm in là `funcdol`." },
        { id: "b", text: "Sơ đồ `proccall` (tr.23) vẽ thiếu đường đi tắt bỏ qua phần `( expression ... )`, mâu thuẫn với BNF luật 58, 66 và ví dụ `call WRITELN;` ở tr.15", why: "Đúng: theo hình vẽ tr.23, nhánh `proccall` bắt buộc phải đi qua `(`, ít nhất 1 `expression`, rồi `)`, nên không gọi được thủ tục 0 tham số." },
        { id: "c", text: "Luật 88 (tr.14) gõ sai chính tả `<FunctionApptication>` trong khi luật 91 viết `<FunctionApplication>`", why: "Đúng: hai tên khác nhau về mặt hình thức nếu không sửa lại cho khớp." },
        { id: "d", text: "Trong sơ đồ `block` (tr.20), nhánh `procdcl` không có đường đi tắt bỏ qua `paramlist`, nên mọi thủ tục KPL bắt buộc phải có danh sách tham số `(...)`", why: "Sai: trên hình tr.20, ngay tại hộp `paramlist` của cả `procdcl` và `funcdol` đều có đường rẽ đi tắt bỏ qua `paramlist`." },
        { id: "e", text: "Sơ đồ `expression` (tr.24) thiếu dấu `+` và `-` một ngôi ở đầu biểu thức so với BNF luật 75–77", why: "Sai: ngay đầu sơ đồ `expression` tr.24 có 3 nhánh `+`, `-`, và đường đi thẳng tương ứng luật 75–77." }
      ],
      answer: ["a", "b", "c"],
      explanation: "Ba lỗi thật trên slide là: nhãn `funcdol` ở tr.20; `proccall` thiếu đường bỏ qua đối số ở tr.23; `<FunctionApptication>` ở luật 88 tr.14."
    }, {
      type: "single",
      stem: "(b) Xét 3 luật trong BNF KPL (tr.9–10):\n```\n08) <Block4>   ::= <SubDecls><Block5>\n09) <Block4>   ::= <Block5>\n22) <SubDecls> ::= ε\n```\nBộ 3 luật này gây hệ quả gì và cách xử lý đúng là gì?",
      options: [
        { id: "a", text: "Gây **nhập nhằng** khi khối không có hàm/thủ tục (có 2 cây suy dẫn cho `<Block4> ⇒* <Block5>`); bỏ luật `09` giữ nguyên ngôn ngữ và hết nhập nhằng", why: "Đúng: cây 1 dùng trực tiếp `09) <Block4> → <Block5>`; cây 2 dùng `08) <Block4> → <SubDecls><Block5> ⇒ <Block5>` qua luật 22. Bỏ luật 09 thì `<Block4>` vẫn sinh được `<Block5>` qua `<SubDecls> → ε` (khớp với `compileBlock4` trong `2_Parser`)." },
        { id: "b", text: "Gây đệ quy trái ở `<Block4>`; phải bỏ luật `22) <SubDecls> ::= ε`", why: "Sai: `<Block4>` không gọi lại chính nó; bỏ luật 22 sẽ cấm hẳn chương trình có hàm/thủ tục kết thúc danh sách khai báo." },
        { id: "c", text: "Không thể bỏ luật `09`, vì nếu bỏ thì chương trình không có hàm/thủ tục sẽ không hợp lệ nữa", why: "Sai: nhờ luật 22 `<SubDecls> ::= ε`, luật 08 vẫn sinh được `<Block5>` khi không có khai báo hàm/thủ tục." },
        { id: "d", text: "Gây nhập nhằng chỉ khi chương trình có từ 2 hàm trở lên", why: "Sai: khi có `≥ 1` hàm/thủ tục thì `<Block4>` bắt buộc phải đi qua luật 08 (không dùng được luật 09), nên lúc đó chỉ có 1 cây." }
      ],
      answer: ["a"],
      explanation: "Luật `09` là luật dư thừa khi `<SubDecls>` đã có sản xuất rỗng `ε`, tạo ra đúng 2 cây suy dẫn cho trường hợp không có hàm/thủ tục."
    }],
    explanation: "**Tổng kết kiểm định đặc tả KPL:**\n- Sơ đồ slide mắc lỗi in/vẽ ở tr.20 (nhãn `funcdol`) và tr.23 (`proccall` thiếu đường tắt cho thủ tục 0 đối số); BNF tr.14 gõ nhầm `<FunctionApptication>`.\n- Luật `08, 09, 22` làm `<Block4>` bị nhập nhằng khi không có hàm/thủ tục; bỏ luật `09` giữ nguyên ngôn ngữ (đây cũng là cách `2_Parser` cài đặt `compileBlock4`).",
    ref: "Bài 4 tr.9–14, 20–24"
  }, {
    id: "ch4-q21", type: "scenario", level: 4, tags: ["ebnf", "bnf", "so-do-cu-phap-bnf", "chuyen-doi-bnf-ebnf"],
    stem: "**Sáng tạo — thiết kế đa biểu diễn.** Thiết kế cú pháp cho câu lệnh `switch` rút gọn gồm: từ khoá `SWITCH`, `( expr )`, khối `{ ... }` chứa **ít nhất 1** nhánh `CASE num : stmt`, theo sau bởi **nhiều nhất 1** nhánh `DEFAULT : stmt`.",
    parts: [{
      type: "single",
      stem: "(a) Biểu diễn **EBNF (biến thể Python)** nào sau đây mô tả đúng yêu cầu?",
      options: [
        { id: "a", text: "`switch_stmt: 'SWITCH' '(' expr ')' '{' ('CASE' num ':' stmt)+ ['DEFAULT' ':' stmt] '}'`", why: "Đúng: `(...)+` bảo đảm có `≥ 1` nhánh `CASE`, và `[...]` bảo đảm có `0` hoặc `1` nhánh `DEFAULT`." },
        { id: "b", text: "`switch_stmt: 'SWITCH' '(' expr ')' '{' ('CASE' num ':' stmt)* ['DEFAULT' ':' stmt] '}'`", why: "Sai: dùng `(...)*` cho phép `0` nhánh `CASE`, trái yêu cầu \"ít nhất 1\"." },
        { id: "c", text: "`switch_stmt: 'SWITCH' '(' expr ')' '{' ('CASE' num ':' stmt)+ ('DEFAULT' ':' stmt)* '}'`", why: "Sai: `(...)*` cho phép nhiều nhánh `DEFAULT` liên tiếp." },
        { id: "d", text: "`switch_stmt: 'SWITCH' '(' expr ')' '{' ('CASE' num ':' stmt | 'DEFAULT' ':' stmt)+ '}'`", why: "Sai: cho phép `DEFAULT` đứng đầu hoặc lặp nhiều `DEFAULT`, cũng như chỉ có mình `DEFAULT` mà không có `CASE`." }
      ],
      answer: ["a"],
      explanation: "Dùng `+` cho phần lặp `≥ 1` (`CASE`) và `[]` cho phần tuỳ chọn `0..1` (`DEFAULT`)."
    }, {
      type: "single",
      stem: "(b) Khi vẽ phần **ít nhất 1 nhánh `CASE`** trên sơ đồ cú pháp, cấu trúc đường đi nào đúng?",
      options: [
        { id: "a", text: "```\n──►┬──► (CASE) ──► [num] ──► (:) ──► [stmt] ──┬──►\n   ▲                                          │\n   └──────────────────────────────────────────┘\n```", why: "Đúng: bắt buộc đi qua toàn bộ chuỗi `(CASE) → [num] → (:) → [stmt]` ít nhất 1 lần trước khi gặp chỗ rẽ quay lại đầu chuỗi." },
        { id: "b", text: "```\n──►┬──────────────────────────────────────────┬──►\n   │                                          │\n   └──◄ [stmt] ◄── (:) ◄── [num] ◄── (CASE) ◄─┘\n```", why: "Sai: có đường đi thẳng bỏ qua hoàn toàn khối `CASE`, tương ứng lặp `≥ 0` lần chứ không phải `≥ 1` lần." },
        { id: "c", text: "```\n──► (CASE) ──►┬──► [num] ──► (:) ──► [stmt] ──┬──►\n              ▲                               │\n              └───────────────────────────────┘\n```", why: "Sai: đường quay lui nối vào **sau** `(CASE)`, nên lần lặp thứ 2 trở đi thiếu từ khoá `CASE` (sinh `CASE 1 : s1 2 : s2`)." },
        { id: "d", text: "```\n──► (CASE) ──► [num] ──► (:) ──► [stmt] ──►\n```", why: "Sai: không có vòng lặp nên chỉ viết được đúng 1 nhánh `CASE`." }
      ],
      answer: ["a"],
      explanation: "Vòng lặp `≥ 1` lần luôn đi xuôi qua thân ít nhất một lượt rồi mới rẽ nhánh quay về điểm ngay trước thân."
    }, {
      type: "single",
      stem: "(c) Chuyển toàn bộ câu lệnh `switch` trên sang **BNF thuần (đệ quy phải)** (với `<CaseItem> ::= 'CASE' <Num> ':' <Stmt>`). Bộ luật nào đúng?",
      options: [
        { id: "a", text: "`<Switch> ::= 'SWITCH' '(' <Expr> ')' '{' <CaseList> <OptDefault> '}'`, `<CaseList> ::= <CaseItem> <CaseTail>`, `<CaseTail> ::= <CaseItem> <CaseTail> | ε`, `<OptDefault> ::= 'DEFAULT' ':' <Stmt> | ε`", why: "Đúng: `<CaseList>` đảm bảo có `1` `<CaseItem>` đầu tiên, `<CaseTail>` đệ quy phải thêm `0..∞` `<CaseItem>`, `<OptDefault>` sinh `0..1` nhánh `DEFAULT`." },
        { id: "b", text: "`<Switch> ::= 'SWITCH' '(' <Expr> ')' '{' <CaseList> <OptDefault> '}'`, `<CaseList> ::= <CaseItem> <CaseList> | ε`, `<OptDefault> ::= 'DEFAULT' ':' <Stmt> | ε`", why: "Sai: cho `<CaseList> ::= ε` khiến toàn bộ phần `CASE` có thể rỗng (`0` nhánh `CASE`)." },
        { id: "c", text: "`<Switch> ::= 'SWITCH' '(' <Expr> ')' '{' <CaseList> <OptDefault> '}'`, `<CaseList> ::= <CaseList> <CaseItem> | <CaseItem>`, `<OptDefault> ::= 'DEFAULT' ':' <Stmt> | ε`", why: "Sai: sinh đúng ngôn ngữ nhưng dùng **đệ quy trái** `<CaseList> <CaseItem>`, không đúng yêu cầu đệ quy phải." },
        { id: "d", text: "`<Switch> ::= 'SWITCH' '(' <Expr> ')' '{' <CaseList> <OptDefault> '}'`, `<CaseList> ::= <CaseItem> <CaseTail>`, `<CaseTail> ::= <CaseItem> <CaseTail>`, `<OptDefault> ::= 'DEFAULT' ':' <Stmt> | ε`", why: "Sai: `<CaseTail>` thiếu `| ε` nên không bao giờ dừng." }
      ],
      answer: ["a"],
      explanation: "Quy tắc đổi `(X)+` sang BNF đệ quy phải là `L ::= X T`, `T ::= X T | ε` (tách phần tử bắt buộc đầu tiên khỏi phần đuôi lặp `≥ 0`).",
      ref: "Bài 4 tr.6–8, 17–18"
    }],
    explanation: "**Thiết kế đồng bộ 3 dạng biểu diễn:**\n- EBNF: `'SWITCH' '(' expr ')' '{' ('CASE' num ':' stmt)+ ['DEFAULT' ':' stmt] '}'`.\n- Sơ đồ cú pháp: nhánh `CASE` đi thẳng 1 lần rồi mới rẽ quay về đầu `CASE`; `DEFAULT` nằm trong một nhánh có đường đi tắt.\n- BNF đệ quy phải: tách `<CaseList> ::= <CaseItem> <CaseTail>`, `<CaseTail> ::= <CaseItem> <CaseTail> | ε`.",
    ref: "Bài 4 tr.6–8, 17–18"
  },

  /* ======================= 2 BÀI TỰ LUẬN (essay: true) ======================= */
  {
    id: "ch4-tl1", type: "scenario", level: 3, essay: true, tags: ["ebnf", "bnf", "so-do-cu-phap-bnf", "chuyen-doi-bnf-ebnf"],
    stem: "**Tự luận.** Cho mô tả cú pháp khai báo hàm mới: từ khoá `FUNC`, tên `id`, cặp ngoặc `(` … `)` chứa danh sách `0` hoặc nhiều `param` (nếu có từ `2` tham số trở lên thì phân cách bởi `,`), phần kiểu trả về tuỳ chọn `: type`, kết thúc bằng `;`. Hãy tự viết EBNF, đổi sang BNF thuần đệ quy phải và vẽ sơ đồ cú pháp ra giấy trước, rồi trả lời các câu kiểm tra.",
    parts: [{
      type: "multi",
      stem: "Xét 4 xâu mẫu sau, những xâu nào **hợp lệ** theo mô tả trên?",
      options: [
        { id: "a", text: "`FUNC f();`", why: "Hợp lệ: danh sách tham số rỗng (`0` tham số) và bỏ qua phần kiểu trả về tuỳ chọn." },
        { id: "b", text: "`FUNC f(a, b): int;`", why: "Hợp lệ: có `2` tham số cách nhau bằng `,` và có `: int`." },
        { id: "c", text: "`FUNC f(, a);`", why: "Sai: dấu `,` chỉ đứng giữa các tham số, không đứng đầu." },
        { id: "d", text: "`FUNC f(a,);`", why: "Sai: không cho phép dấu `,` thừa ở cuối danh sách tham số." }
      ],
      answer: ["a", "b"],
      explanation: "Chỉ `FUNC f();` và `FUNC f(a, b): int;` đúng cấu trúc danh sách tham số phân cách bởi dấu `,`."
    }, {
      type: "single",
      stem: "Biểu diễn **EBNF** nào sau đây đúng chính xác (chú ý trường hợp `0` tham số)?",
      options: [
        { id: "a", text: "`<FuncDecl> ::= FUNC <Id> '(' [ <Param> { , <Param> } ] ')' [ : <Type> ] ;`", why: "Đúng: bọc cả `<Param> { , <Param> }` trong `[ ... ]` cho phép `0` tham số hoặc `≥ 1` tham số ngăn cách bởi `,`." },
        { id: "b", text: "`<FuncDecl> ::= FUNC <Id> '(' <Param> { , <Param> } ')' [ : <Type> ] ;`", why: "Sai: bắt buộc phải có ít nhất `1` tham số, không sinh được `FUNC f();`." },
        { id: "c", text: "`<FuncDecl> ::= FUNC <Id> '(' { <Param> , } ')' [ : <Type> ] ;`", why: "Sai: sinh dấu `,` thừa cuối như `FUNC f(a,);` và không sinh được 1 tham số không có `,`." },
        { id: "d", text: "`<FuncDecl> ::= FUNC <Id> '(' [ <Param> ] { , <Param> } ')' [ : <Type> ] ;`", why: "Sai: khi `[ <Param> ]` chọn rỗng mà `{ , <Param> }` lặp 1 lần sẽ sinh `FUNC f(, a);`." }
      ],
      answer: ["a"],
      explanation: "Danh sách `0` hoặc nhiều phần tử có dấu phân cách luôn viết dạng `[ X { sep X } ]`."
    }, {
      type: "single",
      stem: "Chuyển phần tham số `[ <Param> { , <Param> } ]` sang **BNF thuần đệ quy phải**, cặp luật nào đúng?",
      options: [
        { id: "a", text: "`<OptParams> ::= <Param> <ParamTail> | ε`, `<ParamTail> ::= ',' <Param> <ParamTail> | ε`", why: "Đúng: nếu rỗng thì chọn `ε`; nếu có tham số thì bắt đầu bằng `<Param>`, theo sau là `0` hoặc nhiều cặp `',' <Param>` bằng đệ quy phải." },
        { id: "b", text: "`<OptParams> ::= <Param> <ParamTail>`, `<ParamTail> ::= ',' <Param> <ParamTail> | ε`", why: "Sai: thiếu `| ε` ở `<OptParams>` nên không sinh được `FUNC f();`." },
        { id: "c", text: "`<OptParams> ::= <Param> <ParamTail> | ε`, `<ParamTail> ::= <ParamTail> ',' <Param> | ε`", why: "Sai: `<ParamTail>` bị đệ quy trái." },
        { id: "d", text: "`<OptParams> ::= ',' <Param> <OptParams> | ε`", why: "Sai: sinh `FUNC f(, a);`." }
      ],
      answer: ["a"],
      explanation: "Tách 2 mức: `<OptParams>` xử lý tuỳ chọn rỗng vs không rỗng; `<ParamTail>` xử lý lặp dấu phẩy bằng đệ quy phải."
    }],
    solution: "1. **Xét xâu mẫu:** `FUNC f();` (0 tham số, không `: type`) và `FUNC f(a, b): int;` hợp lệ; `FUNC f(, a);` và `FUNC f(a,);` sai vì dấu `,` chỉ đứng giữa hai `<Param>`.\n2. **EBNF:**\n```\n<FuncDecl> ::= FUNC <Id> '(' [ <Param> { , <Param> } ] ')' [ : <Type> ] ;\n```\n3. **BNF thuần đệ quy phải:**\n```\n<FuncDecl>  ::= 'FUNC' <Id> '(' <OptParams> ')' <OptType> ';'\n<OptParams> ::= <Param> <ParamTail> | ε\n<ParamTail> ::= ',' <Param> <ParamTail> | ε\n<OptType>   ::= ':' <Type> | ε\n```\n4. **Sơ đồ cú pháp ASCII** (`(t)` kết thúc, `[NT]` không kết thúc):\n```\nFuncDecl:\n──► (FUNC) ──► [Id] ──► ('(') ──►┬──►┬──► [Param] ──┬──►┬──► (')') ──►┬──► (:) ──► [Type] ──┬──► (;) ──►\n                                 │   ▲              │   ▲             │                     ▲\n                                 │   └──── (,) ◄────┘   │             └──────► (bỏ qua) ────┘\n                                 └────────► (bỏ qua) ───┘\n```",
    explanation: "**Dễ mất điểm:** viết `{ <Param> , }` (nhận dấu `,` thừa ở cuối); quên trường hợp 0 tham số; để sót `[ ]`, `{ }` của EBNF trong bản BNF.",
    ref: "Bài 4 tr.6–7, 17–18"
  }, {
    id: "ch4-tl2", type: "scenario", level: 3, essay: true, tags: ["kpl-bnf", "kpl-vao-ra", "kpl-ham"],
    stem: "**Tự luận (gắn bài tập tr.16).** Cho bản nháp chương trình KPL viết sai sau (đọc 2 số nguyên và in tổng bằng hàm `sum`):\n```\nPROGRAM AddTwo;\nVAR a, b: INTEGER;\nCONST ZERO = 0;\nFUNCTION sum(x: INTEGER, y: INTEGER): INTEGER;\nBEGIN\n  return x + y\nEND;\nBEGIN\n  a := READI();\n  b := READI();\n  WRITEI(sum(a, b));\n  WRITELN\nEND.\n```\nHãy tìm mọi lỗi sai, sửa lại và viết trọn 2 chương trình KPL chuẩn (nhập/in trực tiếp và dùng hàm `sum`) ra giấy trước khi đối chiếu.",
    lookup: ["kpl-bnf", "kpl-vao-ra"],
    parts: [{
      type: "multi",
      stem: "Chọn **tất cả** các lỗi cú pháp / quy ước KPL có mặt trong bản nháp trên:",
      options: [
        { id: "a", text: "Đặt `VAR` trước `CONST` (vi phạm thứ tự `<Block>` tr.9) và gộp `VAR a, b: INTEGER;` (luật 19 chỉ cho 1 biến mỗi khai báo)", why: "Đúng: đây là 2 lỗi ở phần khai báo." },
        { id: "b", text: "Dùng dấu `,` thay cho `;` giữa `x: INTEGER` và `y: INTEGER` trong `<Params>` (vi phạm luật 27)", why: "Đúng: khai báo tham số phải dùng `;`." },
        { id: "c", text: "Dùng `return x + y` trong hàm `sum` (KPL không có `return`, phải gán `sum := x + y`)", why: "Đúng (trang 16)." },
        { id: "d", text: "Viết `READI()` có cặp ngoặc rỗng `()` (vi phạm luật 65–66) và thiếu `CALL` trước thủ tục `WRITEI`, `WRITELN` (vi phạm luật 58)", why: "Đúng (trang 13, 15)." },
        { id: "e", text: "Thiếu dấu `;` sau `END` của chương trình chính (trước dấu `.`)", why: "Sai: `<Prog>` kết thúc bằng `END.` (`<Block5>` kết thúc `KW_END`, ngay sau đó là `SB_PERIOD`), không có `;` trước `.`." }
      ],
      answer: ["a", "b", "c", "d"],
      explanation: "Bản nháp mắc đủ 5 lỗi kinh điển của người mới viết KPL (gom thành 4 nhóm trong các đáp án đúng); dấu chấm `END.` ở cuối chương trình chính là đúng."
    }, {
      type: "single",
      stem: "Trong hàm `sum` sửa lại và phần gọi in tổng ở thân chương trình chính, cặp lệnh nào đúng chuẩn KPL?",
      options: [
        { id: "a", text: "`sum := x + y` và `CALL WRITEI(sum(a, b));`", why: "Đúng: gán vào tên hàm và dùng `CALL` khi gọi thủ tục `WRITEI`." },
        { id: "b", text: "`return x + y` và `CALL WRITEI(sum(a, b));`", why: "Sai: KPL không có `return`." },
        { id: "c", text: "`sum := x + y` và `WRITEI(sum(a, b));`", why: "Sai: thiếu `CALL` trước thủ tục `WRITEI`." },
        { id: "d", text: "`sum := x + y` và `CALL WRITEI(CALL sum(a, b));`", why: "Sai: `sum` là **hàm** trong biểu thức (luật 91), không dùng `CALL` cho hàm." }
      ],
      answer: ["a"],
      explanation: "Hàm trả giá trị bằng gán vào tên hàm và được gọi trong biểu thức không có `CALL`; thủ tục phải gọi bằng `CALL`."
    }, {
      type: "single",
      stem: "Dòng khai báo đầu hàm `sum` nào sau đây đúng chuẩn BNF KPL (luật 23–30)?",
      options: [
        { id: "a", text: "`FUNCTION sum(x: INTEGER; y: INTEGER): INTEGER;`", why: "Đúng: các tham số cách bởi `;`, mỗi tham số dạng `id : BasicType`, có `: BasicType;` cho kiểu trả về." },
        { id: "b", text: "`FUNCTION sum(x, y: INTEGER): INTEGER;`", why: "Sai: `<Param>` (luật 29–30) chỉ nhận 1 `TK_IDENT`, không gộp `x, y`." },
        { id: "c", text: "`FUNCTION sum(x: INTEGER, y: INTEGER): INTEGER;`", why: "Sai: `<Params2>` (luật 27) dùng `SB_SEMICOLON` (`;`), không dùng dấu `,`." },
        { id: "d", text: "`PROCEDURE sum(x: INTEGER; y: INTEGER): INTEGER;`", why: "Sai: thủ tục (`PROCEDURE`, luật 24) không có kiểu trả về `: INTEGER`." }
      ],
      answer: ["a"],
      explanation: "Mỗi tham số hình thức là `<Param> ::= TK_IDENT SB_COLON <BasicType>` (hoặc có `KW_VAR` trước), ngăn cách bởi `;`.",
      ref: "Bài 4 tr.10, 15–16"
    }],
    solution: "1. **Các lỗi trong bản nháp:**\n   - Thứ tự `<Block>` (luật 02–06): `CONST` phải đứng trước `VAR`.\n   - `<VarDecl>` (luật 19): tách thành `VAR a: INTEGER; b: INTEGER;`.\n   - `<Params2>` (luật 27): dùng `;` thay cho `,` giữa các tham số.\n   - Trả về hàm: thay `return x + y` bằng `sum := x + y`.\n   - Vào/ra chuẩn: bỏ `()` ở `READI` và thêm `CALL` trước `WRITEI`, `WRITELN`.\n\n2. **Chương trình 1 – Nhập và in trực tiếp:**\n```\nPROGRAM AddDirect;\nVAR a: INTEGER;\n    b: INTEGER;\nBEGIN\n  a := READI;\n  b := READI;\n  CALL WRITEI(a + b);\n  CALL WRITELN\nEND.\n```\n\n3. **Chương trình 2 – Dùng hàm `sum`:**\n```\nPROGRAM AddWithSum;\nCONST ZERO = 0;\nVAR a: INTEGER;\n    b: INTEGER;\nFUNCTION sum(x: INTEGER; y: INTEGER): INTEGER;\nBEGIN\n  sum := x + y\nEND;\nBEGIN\n  a := READI;\n  b := READI;\n  CALL WRITEI(sum(a, b) + ZERO);\n  CALL WRITELN\nEND.\n```",
    explanation: "**Dễ mất điểm:** bỏ `CALL` trước `WRITEI`, `WRITELN`; viết `READI()` có ngoặc. Thêm `;` trước `END` thì không sai, vì KPL cho phép lệnh rỗng. Số luật theo BNF của KPL trong slide; không nhớ số luật thì ghi tên luật.",
    ref: "Bài 4 tr.9–16"
  },
  /* Đề nâng cao: design/ch04-nang-cao.md (đã duyệt 22/12/2026).
     Kiểm chứng: web/tools/check-ch04-nang-cao.js. */
  {
    id: "ch4-q22", type: "multi", level: 3, adv: true, partial: true, tags: ["nang-cao", "ebnf", "tuong-duong-ebnf"],
    stem: "Cho `a`, `b` là ký hiệu kết thúc. Trong EBNF, `[ X ]` là có hoặc không có `X`, `{ X }` là lặp `X` 0 hay nhiều lần. Những biểu thức nào sinh **đúng bằng** ngôn ngữ của `{ a | b }`?",
    options: [
      { id: "a", text: "`{ { a } { b } }`", why: "Đúng: mỗi vòng ngoài sinh được một `a` hoặc một `b` riêng lẻ, nên ghép được mọi xâu gồm `a`, `b`." },
      { id: "b", text: "`{ a } { b { a } }`", why: "Đúng: tách xâu tại từng chữ `b`. Trước `b` đầu tiên là một dãy `a`, sau mỗi `b` lại là một dãy `a` (có thể rỗng)." },
      { id: "c", text: "`{ [ a ] [ b ] }`", why: "Đúng: mỗi vòng chọn riêng `a` hoặc riêng `b`, nên thứ tự nào cũng ghép được." },
      { id: "d", text: "`{ a } { b }`", why: "Sai: mọi `a` phải đứng trước mọi `b`, nên thiếu `ba`." },
      { id: "e", text: "`[ { a | b } b ]`", why: "Sai: xâu khác rỗng luôn kết thúc bằng `b`, nên thiếu `a`." },
      { id: "f", text: "`{ a | b b } [ b ]`", why: "Sai: một `b` lẻ chỉ được đứng cuối xâu, nên thiếu `ba`." }
    ],
    answer: ["a", "b", "c"],
    explanation: "`{ a | b }` là tập mọi xâu gồm `a` và `b`, kể cả `ε`. Muốn bác bỏ một biểu thức thì chỉ cần **một xâu phản ví dụ**; hãy thử các xâu ngắn `a`, `b`, `ab`, `ba` trước. Muốn khẳng định bằng nhau thì phải lập luận mọi xâu đều ghép được.\n\nTheo dạng bài trong chương EBNF của Pattis (UC Irvine), ví dụ do Claude soạn.",
    ref: "Bài 4 tr.6"
  }, {
    id: "ch4-q23", type: "table", level: 3, adv: true, mode: "text", tags: ["nang-cao", "ebnf", "tuong-duong-ebnf"],
    stem: "Gọi `L1`, `L2` là ngôn ngữ của hai biểu thức EBNF trên mỗi hàng (`x`, `y` là ký hiệu kết thúc). Gõ một mã:\n- `BANG`: `L1 = L2`\n- `CON`: `L1` nằm trong `L2` nhưng không bằng\n- `CHUA`: `L1` chứa `L2` nhưng không bằng\n- `KHAC`: mỗi bên đều có xâu mà bên kia không có",
    corner: "L1 so với L2",
    cols: ["Mã"],
    rows: ["x { y x }  và  { x y } x", "[ x ] [ y ]  và  [ x | y ]", "{ x } [ y ]  và  { x [ y ] }", "[ x [ y ] ]  và  [ x ] [ y ]", "{ x | y x }  và  { [ y ] x }"],
    answer: { "0|0": "BANG", "1|0": "CHUA", "2|0": "KHAC", "3|0": "CON", "4|0": "BANG" },
    explanation: "1. **BANG:** cả hai là `x`, `xyx`, `xyxyx`…\n2. **CHUA:** bên trái có thêm `xy`; bên phải chỉ có `ε`, `x`, `y`.\n3. **KHAC:** bên trái có `y` (bỏ qua `x`), bên phải thì `y` luôn phải đi sau một `x`. Ngược lại, bên phải có `xyx`, còn bên trái chỉ cho một `y` ở cuối.\n4. **CON:** bên trái là `ε`, `x`, `xy`; bên phải có thêm `y`.\n5. **BANG:** `x | y x` chính là `[ y ] x`.\n\nTheo dạng bài trong chương EBNF của Pattis (UC Irvine), ví dụ do Claude soạn.",
    ref: "Bài 4 tr.6"
  }, {
    id: "ch4-q24", type: "single", level: 3, adv: true, tags: ["nang-cao", "ebnf"],
    stem: "Chỉ số dưới là cận dưới, chỉ số trên là cận trên của số lần lặp. Luật sau sinh ra bao nhiêu xâu **khác nhau**?\n```\n<Ma> ::= { a | b }₁² [ - { c }₂³ ]\n```",
    options: [
      { id: "a", text: "18", why: "Đúng: phần đầu có 2 + 4 = 6 cách, phần sau có 1 (bỏ qua) + 2 (`-cc`, `-ccc`) = 3 cách; 6 × 3 = 18." },
      { id: "b", text: "12", why: "Sai: đây là 6 × 2, quên trường hợp bỏ qua cả phần trong `[ ]`." },
      { id: "c", text: "21", why: "Sai: đây là 7 × 3, tức là cho phần đầu lặp 0 lần, trái với cận dưới 1." },
      { id: "d", text: "8", why: "Sai: đây là 6 + 2. Hai phần đứng nối tiếp nên phải nhân, không cộng." }
    ],
    answer: ["a"],
    explanation: "Nối tiếp thì **nhân**, lựa chọn `|` hoặc các số lần lặp khác nhau thì **cộng**, còn `[ X ]` thêm một cách là `ε`.\n- `{ a | b }₁²`: một ký hiệu có 2 xâu, hai ký hiệu có 4 xâu, tổng 6.\n- `[ - { c }₂³ ]`: `ε`, `-cc`, `-ccc`, tổng 3.\n\nMỗi xâu chỉ tách được theo một cách (dấu `-` ngăn hai phần) nên không đếm trùng: 6 × 3 = 18.\n\nCâu do Claude soạn.",
    ref: "Bài 4 tr.6"
  }, {
    id: "ch4-q25", type: "cloze", level: 3, adv: true, tags: ["nang-cao", "ebnf", "bnf", "chuyen-doi-bnf-ebnf", "epsilon"],
    stem: "Chuyển luật EBNF sau sang **BNF thuần** cùng ngôn ngữ (dấu `!` lặp từ 1 đến 3 lần):\n```\n<Lenh> ::= di { <Buoc> [ trai | phai ] } { '!' }₁³\n```",
    code: "<Lenh>  ::= 'di' <Duong> <Nhan>\n<Duong> ::= {{b1}} | ε\n<Re>    ::= 'trai' | 'phai' | {{b2}}\n<Nhan>  ::= '!' <Nhan2>\n<Nhan2> ::= {{b3}} | ε\n<Nhan3> ::= {{b4}}",
    blanks: [
      { id: "b1", choices: ["<Buoc> <Re> <Duong>", "<Buoc> <Duong> <Re>", "<Buoc> <Re>"], answer: "<Buoc> <Re> <Duong>" },
      { id: "b2", choices: ["ε", "<Re>", "<Buoc>"], answer: "ε" },
      { id: "b3", choices: ["'!' <Nhan3>", "'!' <Nhan2>", "<Nhan3>"], answer: "'!' <Nhan3>" },
      { id: "b4", choices: ["'!' | ε", "'!' <Nhan3> | ε", "'!'"], answer: "'!' | ε" }
    ],
    explanation: "- **Lỗ 1:** một vòng lặp là `<Buoc> <Re>`, rồi gọi lại `<Duong>`. Đặt `<Re>` sau `<Duong>` thì các chữ `trai`, `phai` bị dồn về cuối; bỏ `<Duong>` thì chỉ còn tối đa một vòng.\n- **Lỗ 2:** `[ trai | phai ]` là tùy chọn nên cần nhánh `ε`.\n- **Lỗ 3, 4:** cận lặp đổi thành **chuỗi ký hiệu phụ không đệ quy**: dấu thứ nhất bắt buộc, dấu thứ hai và thứ ba tùy chọn lồng nhau. `<Nhan2>` hoặc `<Nhan3>` gọi lại chính nó thì mất cận trên; lỗ 3 chọn `<Nhan3>` thì chỉ tới 2 dấu; lỗ 4 chỉ có `'!'` thì mất trường hợp đúng 2 dấu.\n\nTheo dạng bài trong chương EBNF của Pattis (UC Irvine), phần cận lặp do Claude thêm.",
    ref: "Bài 4 tr.6–7"
  }, {
    id: "ch4-q26", type: "multi", level: 3, adv: true, partial: true, tags: ["nang-cao", "so-do-cu-phap", "so-do-cu-phap-bnf", "ebnf"],
    stem: "Cho sơ đồ cú pháp `Loc` (`(t)` là ký hiệu kết thúc, `[NT]` là ký hiệu không kết thúc). Sau `[Dk]`, hoặc đi ra qua dấu chấm, hoặc đi vòng xuống dưới rồi quay về trước `[Dk]`:\n```\nLoc:\n──► (loc) ──►┬──► [Dk] ──►┬──► (.) ──►\n             ▲            │\n             │            ├──► (va) ───►┐\n             │            └──► (hoac) ─►┤\n             │                          ▼\n             ├◄──── (khong) ◄───────────┤\n             └◄──── (bỏ qua) ◄──────────┘\n```\nNhững luật nào tương đương với sơ đồ? (`( )` dùng để gom nhóm như ở tr.8, `.` là ký hiệu kết thúc.)",
    options: [
      { id: "a", text: "`<Loc> ::= loc <Dk> { va [ khong ] <Dk> | hoac [ khong ] <Dk> } .`", why: "Đúng: mỗi lần quay lui đi qua `va` hoặc `hoac`, có thể qua `khong`, rồi qua `[Dk]` lần nữa." },
      { id: "b", text: "`<Loc> ::= loc { <Dk> ( va | hoac ) [ khong ] } <Dk> .`", why: "Đúng: cùng dãy ký hiệu, chỉ nhóm lại theo cách khác, vì `P { Q P }` bằng `{ P Q } P`." },
      { id: "c", text: "`<Loc> ::= loc [ khong ] <Dk> { ( va | hoac ) [ khong ] <Dk> } .`", why: "Sai: nhận `loc khong Dk .`, trong khi `khong` chỉ nằm trên đường quay lui nên không thể đứng trước `[Dk]` đầu tiên." },
      { id: "d", text: "`<Loc> ::= loc <Dk> { ( va | hoac ) [ khong <Dk> ] } .`", why: "Sai: nhận `loc Dk va .`. Trên sơ đồ, sau `va` luôn phải qua `[Dk]`." },
      { id: "e", text: "`<Loc> ::= loc <Dk> { { va | hoac } [ khong ] <Dk> } .`", why: "Sai: `{ va | hoac }` có thể rỗng nên nhận `loc Dk Dk .`." }
    ],
    answer: ["a", "b"],
    explanation: "Quy tắc đọc vòng lặp: nếu đường đi tới là `P` và đường quay lui là `Q` thì EBNF là `P { Q P }`. Ở đây `P` là `<Dk>`, `Q` là `( va | hoac ) [ khong ]`. Nút chỉ nằm trên đường quay lui thì không xuất hiện ở lần đi đầu.\n\nCâu do Claude soạn.",
    ref: "Bài 4 tr.8, 17–18"
  }, {
    id: "ch4-q27", type: "table", level: 3, adv: true, mode: "text", tags: ["nang-cao", "so-do-cu-phap", "so-do-cu-phap-bnf", "ebnf"],
    stem: "Mỗi sơ đồ tương đương với EBNF nào? Đọc đúng **chiều mũi tên**.\n```\nD1: ──►┬──► (a) ──►┬──►\n       ▲           │\n       └─── (b) ◄──┘\n\nD2: ──►┬──────────────────►┬──►\n       ▲                   │\n       └── (b) ◄── (a) ◄───┘\n\nD3: ──►┬──► (a) ──►┬──► (b) ──►\n       ▲           │\n       └───────────┘\n\nD4: ──►┬──► (a) ──►┬──► (b) ────►┬──►\n       ▲           └── (bỏ qua) ►┤\n       └─────────────────────────┘\n```\nGõ một mã (có mã không dùng tới):\n- `K1`: `a { b a }`\n- `K2`: `{ a b }`\n- `K3`: `{ b a }`\n- `K4`: `a { a } b`\n- `K5`: `{ a } b`\n- `K6`: `a [ b ] { a [ b ] }`",
    corner: "Sơ đồ",
    cols: ["Mã EBNF"],
    rows: ["D1", "D2", "D3", "D4"],
    answer: { "0|0": "K1", "1|0": "K2", "2|0": "K4", "3|0": "K6" },
    explanation: "- **D1 = K1:** qua `a`, mỗi lần quay lui qua `b` rồi lại `a`.\n- **D2 = K2:** có thể đi thẳng ra (rỗng). Đường quay lui đi từ **phải sang trái** nên gặp `a` trước, `b` sau. Đọc theo thói quen từ trái sang phải sẽ ra `K3`.\n- **D3 = K4:** phải qua `a` ít nhất một lần, nên không phải `K5`.\n- **D4 = K6:** mỗi vòng là `a [ b ]`, lặp ít nhất một lần.\n\nCâu do Claude soạn.",
    ref: "Bài 4 tr.17–18"
  }, {
    id: "ch4-q28", type: "multi", level: 3, adv: true, partial: true, tags: ["nang-cao", "ebnf", "tuong-duong-ebnf"],
    stem: "Danh sách các `X` viết theo quy tắc: một phần tử viết `X`; hai phần tử viết `X va X`; từ ba phần tử trở lên thì các phần tử cách nhau bởi `,`, riêng hai phần tử cuối cách nhau bởi `va`, ví dụ `X , X , X va X`. Những luật nào mô tả **đúng** quy tắc này?",
    options: [
      { id: "a", text: "`X [ { , X } va X ]`", why: "Đúng: hoặc chỉ `X`, hoặc có phần đuôi luôn kết thúc bằng `va X`." },
      { id: "b", text: "`X | X { , X } va X`", why: "Đúng: tách riêng trường hợp một phần tử." },
      { id: "c", text: "`X [ va X | , X { , X } va X ]`", why: "Đúng: dài hơn nhưng cùng ngôn ngữ. Nhánh đầu là hai phần tử, nhánh sau là từ ba phần tử." },
      { id: "d", text: "`X { , X } [ va X ]`", why: "Sai: bỏ qua phần `va X` thì nhận `X , X`." },
      { id: "e", text: "`X { , X } va X`", why: "Sai: luôn có `va`, nên không nhận danh sách một phần tử `X`." },
      { id: "f", text: "`X { , X } { va X }`", why: "Sai: nhận `X va X va X` và cả `X , X`." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Điểm mấu chốt: dấu `,` và `va X` **phụ thuộc nhau** (đã có `,` thì phải có `va`), nên hai phần này phải nằm trong cùng một cặp `[ ]` hoặc cùng một nhánh. Để rời thành hai phần tùy chọn độc lập thì nhận thừa `X , X`.\n\nTheo dạng bài trong chương EBNF của Pattis (UC Irvine).",
    ref: "Bài 4 tr.6"
  }, {
    id: "ch4-q29", type: "scenario", level: 4, adv: true, ext: "part", tags: ["nang-cao", "ebnf", "phi-ngu-canh"],
    stem: "Một khung dữ liệu có đúng một `H` ở đầu và đúng một `E` ở cuối. Ở giữa là 0 hay nhiều **đoạn**, theo thứ tự bất kỳ:\n- Đoạn dữ liệu là đúng hai ký hiệu `D`.\n- Đoạn thoại là 1 đến 3 ký hiệu `V`, rồi đúng một `C`.",
    parts: [{
      type: "multi", partial: true,
      stem: "(a) Những khung nào hợp lệ?",
      options: [
        { id: "a", text: "`H E`", why: "Đúng: không có đoạn nào." },
        { id: "b", text: "`H D D V C E`", why: "Đúng: một đoạn dữ liệu, một đoạn thoại." },
        { id: "c", text: "`H V V V C V C E`", why: "Đúng: hai đoạn thoại, có 3 và 1 ký hiệu `V`." },
        { id: "d", text: "`H D V C D E`", why: "Sai: hai ký hiệu `D` bị tách rời nên không tạo thành đoạn dữ liệu." },
        { id: "e", text: "`H V V V V C E`", why: "Sai: 4 ký hiệu `V` trong một đoạn, quá cận trên 3." },
        { id: "f", text: "`H D D C E`", why: "Sai: `C` phải có ít nhất một `V` đứng trước." }
      ],
      answer: ["a", "b", "c"],
      explanation: "Tách phần giữa `H` và `E` thành các đoạn `D D` và `V…C`; không tách hết được thì khung sai."
    }, {
      type: "single",
      stem: "(b) Luật EBNF nào mô tả đúng khung?",
      options: [
        { id: "a", text: "`H { D D | { V }₁³ C } E`", why: "Đúng: mỗi vòng chọn một trong hai loại đoạn." },
        { id: "b", text: "`H { D D } { { V }₁³ C } E`", why: "Sai: bắt mọi đoạn dữ liệu đứng trước đoạn thoại, mất `H V C D D E`." },
        { id: "c", text: "`H { { D } | { V }₁³ C } E`", why: "Sai: số `D` lẻ cũng được, nhận `H D E`." },
        { id: "d", text: "`H { D D | { V C }₁³ } E`", why: "Sai: `C` nằm trong phần lặp nên mỗi `V` kèm một `C`, mất `H V V C E`." }
      ],
      answer: ["a"],
      explanation: "\"Thứ tự bất kỳ\" nghĩa là lựa chọn `|` nằm **trong** vòng lặp, không phải hai vòng lặp nối tiếp."
    }, {
      type: "single",
      stem: "(c) **Mở rộng (kiến thức Bài 3).** Yêu cầu nào **không** văn phạm BNF hay EBNF nào mô tả được, kể cả khi dùng đệ quy? (`n` là số nguyên dương tùy ý.)",
      options: [
        { id: "a", text: "Khung gồm `H`, rồi `n` ký hiệu `D`, `n` ký hiệu `V`, `n` ký hiệu `C`, rồi `E`", why: "Đúng: phải so ba số đếm không bị chặn. Đây là dạng aⁿbⁿcⁿ, không phi ngữ cảnh." },
        { id: "b", text: "Khung gồm `H`, rồi `n` ký hiệu `D`, `n` ký hiệu `C`, rồi `E`", why: "Sai: mô tả được bằng đệ quy `<X> ::= D <X> C | D C`." },
        { id: "c", text: "Khung chỉ có ký hiệu `D` ở giữa, và số `D` chia hết cho 3", why: "Sai: mô tả được bằng `H { D D D } E`." },
        { id: "d", text: "Khung có tối đa 5 đoạn", why: "Sai: mô tả được bằng cận lặp `{ … }₀⁵`." }
      ],
      answer: ["a"],
      explanation: "BNF và EBNF mô tả đúng lớp ngôn ngữ phi ngữ cảnh: đệ quy ghép được **hai** số đếm bằng nhau, không ghép được ba."
    }],
    explanation: "Khi thiết kế từ mô tả, tách từng ràng buộc: \"đúng hai\" thành viết liền `D D`, \"1 đến 3\" thành cận lặp, \"thứ tự bất kỳ\" thành lựa chọn trong vòng lặp. Ràng buộc so nhiều số đếm thì phải để lại cho phần kiểm tra sau pha cú pháp.\n\n(a), (b) theo dạng bài trong chương EBNF của Pattis (UC Irvine), ngữ cảnh mới; (c) do Claude soạn, **mở rộng ngoài slide Bài 4**.",
    ref: "Bài 4 tr.6–7"
  }, {
    id: "ch4-q30", type: "scenario", level: 4, adv: true, ext: "part", tags: ["nang-cao", "ebnf", "bnf", "sieu-ky-hieu", "chuyen-doi-bnf-ebnf", "nhap-nhang"],
    stem: "EBNF mô tả được chính nó. Các luật sau mô tả **vế phải** của một luật EBNF; `ten` và `chuoi` là từ tố (ví dụ `<A>` là một `ten`, `'x'` là một `chuoi`):\n```\n<Ve>   ::= <Day> { '|' <Day> }\n<Day>  ::= <Phan> { <Phan> }\n<Phan> ::= ten | chuoi | '[' <Ve> ']' | '{' <Ve> '}'\n```",
    parts: [{
      type: "single",
      stem: "(a) Nếu bỏ hết dấu nháy ở luật `<Phan>`, thành `<Phan> ::= ten | chuoi | [ <Ve> ] | { <Ve> }`, thì điều gì xảy ra?",
      options: [
        { id: "a", text: "Ngoặc trở thành siêu ký hiệu: `<Phan>` sinh được `ε`, và không xâu nào của ngôn ngữ còn chứa ngoặc", why: "Đúng: `[ <Ve> ]` nay nghĩa là \"có hoặc không có `<Ve>`\", không còn là cặp ngoặc trong xâu được mô tả." },
        { id: "b", text: "Không có gì đổi, vì tr.6 nói EBNF không cần dùng nháy cho ký hiệu kết thúc", why: "Sai: chỉ bỏ nháy được khi ký hiệu kết thúc không trùng với siêu ký hiệu." },
        { id: "c", text: "Luật trở nên sai cú pháp nên không sinh được xâu nào", why: "Sai: luật vẫn đúng cú pháp EBNF, nhưng mang nghĩa khác." },
        { id: "d", text: "Chỉ mất các xâu có ngoặc lồng nhau, xâu có ngoặc một tầng vẫn sinh được", why: "Sai: không còn ngoặc nào là ký hiệu kết thúc, nên mất mọi xâu có ngoặc." }
      ],
      answer: ["a"],
      explanation: "Dấu nháy phân biệt ngôn ngữ **được mô tả** với siêu ngữ **dùng để mô tả**."
    }, {
      type: "multi", partial: true,
      stem: "(b) Theo ba luật gốc (có nháy), những vế phải nào đúng cú pháp?",
      options: [
        { id: "a", text: "`{ [ <A> ] 'x' }`", why: "Đúng: trong `{ }` là một dãy hai phần, phần đầu là `[ <A> ]`." },
        { id: "b", text: "`<A> | [ 'x' | <B> ]`", why: "Đúng: hai dãy ngăn bởi `|`; trong ngoặc lại là một `<Ve>` có `|`." },
        { id: "c", text: "`<A> |`", why: "Sai: sau `|` phải có `<Day>`, mà `<Day>` có ít nhất một `<Phan>`." },
        { id: "d", text: "`[ ]`", why: "Sai: trong ngoặc phải là `<Ve>`, không được rỗng." },
        { id: "e", text: "`{ <A> ]`", why: "Sai: hai ngoặc không cùng loại." }
      ],
      answer: ["a", "b"],
      explanation: "Không ký hiệu nào trong ba luật sinh được `ε`, nên mọi chỗ trống đều sai."
    }, {
      type: "single",
      stem: "(c) Bộ luật **BNF thuần** nào **cùng ngôn ngữ** với bản gốc và **không nhập nhằng**? (Luật `<Phan>` giữ nguyên nếu không nói gì.)",
      options: [
        { id: "a", text: "`<Ve> ::= <Day> '|' <Ve> | <Day>` và `<Day> ::= <Phan> <Day> | <Phan>`", why: "Đúng: hai vòng lặp đổi thành đệ quy phải, mỗi mức có ít nhất một phần tử." },
        { id: "b", text: "`<Ve> ::= <Day> '|' <Ve> | <Day>` và `<Day> ::= <Phan> <Day> | ε`", why: "Sai: `<Day>` rỗng được nên nhận cả vế trống, như `<A> |`." },
        { id: "c", text: "`<Ve> ::= <Day> '|' <Ve> | <Day>`, `<Day> ::= <Phan> <Day> | <Phan>` và `<Phan> ::= ten | chuoi | <Ve> | ε`", why: "Sai: nhầm ngoặc được mô tả với siêu ký hiệu. Ngoặc biến mất nên không sinh được `[ <A> ]`." },
        { id: "d", text: "`<Ve> ::= <Ve> '|' <Ve> | <Day>` và `<Day> ::= <Phan> <Day> | <Phan>`", why: "Sai: cùng ngôn ngữ nhưng nhập nhằng, `<A> | <A> | <A>` có 2 cây." }
      ],
      answer: ["a"],
      explanation: "`'[' <Ve> ']'` đã là BNF thuần vì hai ngoặc là ký hiệu kết thúc; chỉ có hai cặp `{ }` không nháy ở `<Ve>` và `<Day>` là cần đổi."
    }],
    explanation: "Luôn tách hai tầng: siêu ký hiệu (không nháy) và ký hiệu kết thúc (có nháy). Đổi sang BNF nghĩa là bỏ các **siêu ký hiệu** `[ ]`, `{ }`, còn ngoặc có nháy thì giữ.\n\nTheo dạng câu A3, đề Rhodes CS301 tháng 11/2004, văn phạm viết lại. Phần đếm cây ở (c) dùng khái niệm nhập nhằng của Bài 3, **mở rộng ngoài slide Bài 4**.",
    ref: "Bài 4 tr.3–4, 6"
  }, {
    id: "ch4-q31", type: "multi", level: 3, adv: true, partial: true, tags: ["nang-cao", "kpl-bnf", "epsilon"],
    stem: "Chỉ xét **cú pháp** theo BNF KPL (không xét kiểu hay khai báo). Những lệnh nào hợp lệ? Trong KPL, `(.` và `.)` là hai token bao kích thước hoặc chỉ số mảng, như `[` và `]` trong C.",
    lookup: ["kpl-bnf"],
    options: [
      { id: "a", text: "`WHILE n > 0 DO BEGIN n := n - 1; ; END`", why: "Đúng: giữa hai dấu `;` và trước `END` là các lệnh rỗng (luật 47, 55)." },
      { id: "b", text: "`m(. i .)(. j + 1 .) := -k * 2`", why: "Đúng: luật 92 cho nhiều cặp `(. .)` nối tiếp; dấu `-` đứng ở đầu biểu thức (luật 76)." },
      { id: "c", text: "`IF a = b THEN ELSE x := 2`", why: "Đúng: sau `THEN` là lệnh rỗng (luật 55), rồi tới `<ElseSt>`." },
      { id: "d", text: "`x := a * -1`", why: "Sai: sau `*` phải là `<Factor>` (luật 83), mà `<Factor>` không bắt đầu bằng dấu `-`." },
      { id: "e", text: "`m(. 1, 2 .) := 0`", why: "Sai: mỗi cặp `(. .)` chỉ chứa một biểu thức (luật 92)." },
      { id: "f", text: "`WHILE n DO n := n - 1`", why: "Sai: `<Condition>` bắt buộc có phép so sánh giữa hai biểu thức (luật 69–74)." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Ba điểm dễ sai: `;` trong KPL **ngăn cách** lệnh, và lệnh rỗng đứng được ở mọi chỗ cần `<Statement>`; dấu một ngôi chỉ đứng đầu `<Expression>` (muốn nhân với số âm thì viết `a * (-1)`); điều kiện không phải là biểu thức.\n\nCâu do Claude soạn.",
    ref: "Bài 4 tr.11–14"
  }, {
    id: "ch4-q32", type: "scenario", level: 4, adv: true, ext: "part", tags: ["nang-cao", "kpl-bnf", "nhap-nhang"],
    stem: "Trích BNF KPL (đã sửa lỗi gõ ở luật 88):\n```\n38) <UnsignedConstant>    ::= TK_IDENT\n56) <AssignSt>            ::= <Variable> SB_ASSIGN <Expression>\n57) <AssignSt>            ::= TK_IDENT SB_ASSIGN <Expression>\n58) <CallSt>              ::= KW_CALL TK_IDENT <Arguments>\n65) <Arguments>           ::= SB_LPAR <Expression> <Arguments2> SB_RPAR\n66) <Arguments>           ::= ε\n86) <Factor>              ::= <UnsignedConstant>\n87) <Factor>              ::= <Variable>\n88) <Factor>              ::= <FunctionApplication>\n89) <Factor>              ::= SB_LPAR <Expression> SB_RPAR\n90) <Variable>            ::= TK_IDENT <Indexes>\n91) <FunctionApplication> ::= TK_IDENT <Arguments>\n92) <Indexes>             ::= SB_LSEL <Expression> SB_RSEL <Indexes>\n93) <Indexes>             ::= ε\n```\nCác luật 75–85 của `<Expression>` và `<Term>` cho đúng một cách đi từ `<Expression>` tới một `<Factor>` đứng riêng.",
    parts: [{
      type: "single",
      stem: "(a) Lệnh `x := y` có bao nhiêu cây suy dẫn tính từ `<AssignSt>`?",
      options: [
        { id: "a", text: "6", why: "Đúng: vế trái có 2 cách (56 rồi 93, hoặc 57), vế phải có 3 cách (86–38, 87–90–93, 88–91–66), 2 × 3 = 6." },
        { id: "b", text: "1", why: "Sai: `x` và `y` đều có nhiều đường suy dẫn." },
        { id: "c", text: "2", why: "Sai: mới tính vế trái." },
        { id: "d", text: "3", why: "Sai: mới tính vế phải." }
      ],
      answer: ["a"],
      explanation: "Hai vế độc lập nên nhân số cách."
    }, {
      type: "single",
      stem: "(b) Cách sửa nào giữ nguyên ngôn ngữ của `<AssignSt>` và `<CallSt>`, đồng thời để `x := y` chỉ còn **một** cây?",
      options: [
        { id: "a", text: "Bỏ luật 57 và 38; đổi luật 91 thành `<FunctionApplication> ::= TK_IDENT SB_LPAR <Expression> <Arguments2> SB_RPAR`", why: "Đúng: định danh đứng một mình chỉ còn là `<Variable>`; luật 66 vẫn giữ cho `<CallSt>`." },
        { id: "b", text: "Bỏ luật 57 và 38, không sửa gì thêm", why: "Sai: `y` vẫn vừa là `<Variable>` vừa là `<FunctionApplication>` không đối số, còn 2 cây." },
        { id: "c", text: "Bỏ luật 57, 38 và 66", why: "Sai: `<CallSt>` cũng dùng `<Arguments>`, nên mất `CALL WRITELN`." },
        { id: "d", text: "Bỏ luật 56 và 38", why: "Sai: mất phép gán cho phần tử mảng, như `a(. 1 .) := 0`; ngoài ra `y` vẫn còn 2 cách." }
      ],
      answer: ["a"],
      explanation: "Trước khi bỏ một luật `ε`, xem còn chỗ nào khác dùng ký hiệu đó."
    }, {
      type: "single",
      stem: "(c) **Mở rộng (liên hệ Bài 10).** Sau khi sửa như vậy, chương trình dịch gặp `x := y` thì biết `y` là hằng, biến hay hàm không tham số bằng cách nào?",
      options: [
        { id: "a", text: "Tra bảng ký hiệu ở phần phân tích ngữ nghĩa", why: "Đúng: cả ba đều là `TK_IDENT`; chỉ khai báo của `y` mới phân biệt được." },
        { id: "b", text: "Nhìn thêm một từ tố đứng sau `y`", why: "Sai: từ tố đứng sau (ví dụ `;`) giống nhau trong cả ba trường hợp." },
        { id: "c", text: "Dựa vào loại từ tố mà bộ phân tích từ vựng trả về", why: "Sai: từ vựng KPL chỉ có một loại `TK_IDENT` cho mọi định danh." },
        { id: "d", text: "Không thể biết, nên KPL cấm hàm không tham số", why: "Sai: KPL có `READI`, `READC` là hàm không tham số (tr.15)." }
      ],
      answer: ["a"],
      explanation: "Văn phạm gốc cố ghi sự khác nhau về **ngữ nghĩa** vào cú pháp nên mới nhập nhằng."
    }],
    explanation: "Luật 38, 57 và 91 (với 66) mô tả cùng một xâu là một `TK_IDENT`. Chúng giúp người đọc hiểu ý nghĩa, nhưng làm văn phạm nhập nhằng ở mức từ tố. Cách gỡ là để cú pháp chỉ có một đường, rồi phân loại định danh bằng bảng ký hiệu.\n\nCâu do Claude soạn. Khái niệm cây suy dẫn và nhập nhằng thuộc Bài 3, bảng ký hiệu thuộc Bài 10, **mở rộng ngoài slide Bài 4**.",
    ref: "Bài 4 tr.11–15"
  }, {
    id: "ch4-q33", type: "scenario", level: 4, adv: true, tags: ["nang-cao", "kpl-bnf", "mo-rong-kpl", "so-do-cu-phap-bnf"],
    stem: "**Mở rộng KPL** (giả định, KPL gốc không có). Các luật gốc liên quan:\n```\n06) <Block3>   ::= KW_VAR <VarDecl> <VarDecls> <Block4>\n17) <VarDecls> ::= <VarDecl> <VarDecls>\n18) <VarDecls> ::= ε\n19) <VarDecl>  ::= TK_IDENT SB_COLON <Type> SB_SEMICOLON\n```",
    parts: [{
      type: "multi", partial: true,
      stem: "(a) Muốn một khai báo nêu được nhiều tên, ví dụ `VAR a, b: INTEGER; c: CHAR;`. Những cách sửa nào đúng? (Luật không nhắc tới thì giữ nguyên.)",
      options: [
        { id: "a", text: "Thay luật 19 bằng `<VarDecl> ::= TK_IDENT <Idents> SB_COLON <Type> SB_SEMICOLON`, thêm `<Idents> ::= SB_COMMA TK_IDENT <Idents> | ε`", why: "Đúng: danh sách tên viết bằng đệ quy phải." },
        { id: "b", text: "Thay luật 19 bằng `<VarDecl> ::= TK_IDENT SB_COMMA <VarDecl> | TK_IDENT SB_COLON <Type> SB_SEMICOLON`", why: "Đúng: mỗi tên hoặc theo sau bởi `,` và phần còn lại, hoặc là tên cuối kèm kiểu." },
        { id: "c", text: "Thay luật 19 bằng `<VarDecl> ::= TK_IDENT <Idents> SB_COLON <Type> SB_SEMICOLON`, thêm `<Idents> ::= SB_COMMA <Idents> | ε`", why: "Sai: quên `TK_IDENT` sau dấu phẩy, nhận `VAR a , : INTEGER ;`." },
        { id: "d", text: "Thay luật 19 bằng `<VarDecl> ::= TK_IDENT <Idents> SB_COLON <Type> SB_SEMICOLON`, thêm `<Idents> ::= SB_COMMA TK_IDENT | ε`", why: "Sai: không đệ quy nên tối đa hai tên." },
        { id: "e", text: "Giữ luật 19, thêm `<VarDecls> ::= SB_COMMA <VarDecl> <VarDecls>`", why: "Sai: dấu `,` rơi vào sau `;` của khai báo trước, không có `VAR a, b: INTEGER;`." }
      ],
      answer: ["a", "b"],
      explanation: "Một yêu cầu có thể có nhiều bản BNF đúng. Kiểm mỗi bản bằng 1, 2 và 3 tên."
    }, {
      type: "single",
      stem: "(b) Trên nhánh `vardcl` của sơ đồ `block` (tr.20), nút `( , )` phải nằm trên đường nào?",
      images: ["kpl-sd-block"],
      options: [
        { id: "a", text: "Từ ngay sau `IDENTIFIER` quay về ngay trước `IDENTIFIER`", why: "Đúng: vòng lặp chỉ bao lấy tên biến." },
        { id: "b", text: "Từ ngay sau `type` quay về ngay trước `IDENTIFIER`", why: "Sai: cho `a: INTEGER, b: CHAR;`, mỗi tên lại phải kèm kiểu." },
        { id: "c", text: "Từ ngay sau `;` quay về ngay trước `IDENTIFIER`", why: "Sai: dấu `,` đứng sau `;`." },
        { id: "d", text: "Từ ngay sau `IDENTIFIER` tới ngay sau nút `( : )`", why: "Sai: cho `a , INTEGER ;`, dấu `,` thay cho `:` chứ không thêm tên." }
      ],
      answer: ["a"],
      explanation: "Vòng cũ (sau `;` về trước `IDENTIFIER`) vẫn giữ để có nhiều khai báo; vòng mới nằm trong vòng cũ."
    }, {
      type: "single",
      stem: "(c) Thêm lệnh `REPEAT <Statements> UNTIL <Condition>`. Nhận xét nào đúng?",
      options: [
        { id: "a", text: "`REPEAT UNTIL x > 0` hợp lệ, và thân có nhiều lệnh thì không cần `BEGIN … END`", why: "Đúng: `<Statements>` đã là dãy lệnh ngăn bởi `;`, và mỗi lệnh có thể rỗng (luật 46–48, 55)." },
        { id: "b", text: "Thân có nhiều lệnh thì phải bọc trong `BEGIN … END`, giống `WHILE`", why: "Sai: `WHILE` cần vì thân là **một** `<Statement>`; ở đây thân là `<Statements>`." },
        { id: "c", text: "Bắt buộc phải có dấu `;` ngay trước `UNTIL`", why: "Sai: `;` ở đó được phép (sau nó là lệnh rỗng) nhưng không bắt buộc." },
        { id: "d", text: "Thân phải có ít nhất một lệnh khác rỗng", why: "Sai: `<Statements>` sinh được `ε`." }
      ],
      answer: ["a"],
      explanation: "Chọn `<Statement>` hay `<Statements>` trong luật mới quyết định người viết có phải bọc `BEGIN … END` hay không."
    }],
    explanation: "Khi mở rộng cú pháp, sửa đồng thời BNF và sơ đồ, rồi thử các trường hợp biên: một phần tử, nhiều phần tử, phần rỗng.\n\nCâu do Claude soạn.",
    ref: "Bài 4 tr.9–12, 20"
  }, {
    id: "ch4-q34", type: "single", level: 3, adv: true, tags: ["nang-cao", "ebnf"],
    stem: "Số tiền viết có dấu chấm ngăn từng nhóm ba chữ số tính từ phải sang, không có số 0 thừa ở đầu. Đúng: `0`, `75`, `1.000`, `12.345.678`. Sai: `1000`, `012`, `1.00`. Gọi `<K>` là một chữ số `1`–`9`, `<C>` là một chữ số `0`–`9`. Vế phải nào đúng?",
    options: [
      { id: "a", text: "`0 | <K> [ <C> ] [ <C> ] { '.' <C> <C> <C> }`", why: "Đúng: nhóm đầu có 1 đến 3 chữ số và không bắt đầu bằng 0, mỗi nhóm sau có đúng 3 chữ số." },
      { id: "b", text: "`0 | <K> { <C> } { '.' <C> <C> <C> }`", why: "Sai: nhóm đầu dài tùy ý nên nhận `1000`." },
      { id: "c", text: "`<C> [ <C> ] [ <C> ] { '.' <C> <C> <C> }`", why: "Sai: chữ số đầu có thể là 0 nên nhận `012`." },
      { id: "d", text: "`0 | <K> [ <C> ] [ <C> ] { '.' <K> <C> <C> }`", why: "Sai: các nhóm sau không được bắt đầu bằng 0 nên không nhận `1.000`." }
    ],
    answer: ["a"],
    explanation: "Tách ba ràng buộc: số 0 là trường hợp riêng; nhóm đầu có 1–3 chữ số, bắt đầu khác 0; các nhóm sau có đúng 3 chữ số bất kỳ.\n\nTheo dạng bài trong chương EBNF của Pattis (UC Irvine).",
    ref: "Bài 4 tr.6"
  }, {
    id: "ch4-tl3", type: "scenario", level: 4, adv: true, essay: true, tags: ["nang-cao", "ebnf", "bnf", "so-do-cu-phap-bnf", "chuyen-doi-bnf-ebnf"],
    stem: "**Tự luận.** Một ngôn ngữ mới có lệnh nạp thư viện:\n- `import` nạp một hay nhiều **mục**, cách nhau bởi `,`. Mỗi mục là một tên, có thể kèm `as` và một tên mới.\n- Trước `import` có thể có `from` và tên thư viện.\n- Riêng khi có `from`, thay cho danh sách mục được viết `*` (nạp tất cả), và khi đó không kèm mục nào khác.\n\nTên là từ tố `id`. Hãy làm ra giấy **trước khi đọc các câu kiểm tra bên dưới**:\n1. Viết EBNF.\n2. Đổi sang BNF thuần đệ quy phải.\n3. Vẽ sơ đồ cú pháp.\n4. Một bạn viết `[ from id ] import ( '*' | <Ds> )`, với `<Ds>` là danh sách mục. Bản này sai ở đâu? Còn chỗ sai nào khác không?",
    parts: [{
      type: "multi", partial: true,
      stem: "Những câu lệnh nào hợp lệ?",
      options: [
        { id: "a", text: "`import a as x, b`", why: "Đúng: hai mục, mục đầu có tên mới." },
        { id: "b", text: "`from m import a, b`", why: "Đúng: có `from`, danh sách hai mục." },
        { id: "c", text: "`from m import *`", why: "Đúng: có `from` nên dùng được `*`." },
        { id: "d", text: "`from m import *, a`", why: "Sai: `*` không đi kèm mục khác." },
        { id: "e", text: "`import a as`", why: "Sai: sau `as` phải có tên mới." },
        { id: "f", text: "`from m a`", why: "Sai: thiếu `import`." }
      ],
      answer: ["a", "b", "c"],
      explanation: "Đối chiếu từng câu với ba gạch đầu dòng của mô tả."
    }, {
      type: "single",
      stem: "EBNF nào đúng? (`<Ds> ::= <Muc> { , <Muc> }`, `<Muc> ::= id [ as id ]`)",
      options: [
        { id: "a", text: "`[ from id ] import <Ds> | from id import '*'`", why: "Đúng: `*` chỉ xuất hiện trong nhánh có `from`." },
        { id: "b", text: "`[ from id ] import <Ds> [ '*' ]`", why: "Sai: `*` đứng sau danh sách, nhận `import a *` và không nhận `from m import *`." },
        { id: "c", text: "`from id import ( '*' | <Ds> )`", why: "Sai: bắt buộc có `from`, không nhận `import a`." },
        { id: "d", text: "`[ from id import '*' ] | import <Ds>`", why: "Sai: nhận xâu rỗng và không nhận `from m import a`." }
      ],
      answer: ["a"],
      explanation: "Ràng buộc \"`*` chỉ đi với `from`\" nối hai phần cách xa nhau, nên phải tách nhánh."
    }, {
      type: "single",
      stem: "Kết luận nào đúng về bản `[ from id ] import ( '*' | <Ds> )` của bạn đó?",
      options: [
        { id: "a", text: "Nhận thừa đúng một dạng câu: câu có `*` mà không có `from`", why: "Đúng: chỉ thừa `import *`, mọi câu khác trùng với bản đúng." },
        { id: "b", text: "Không nhận `import a`", why: "Sai: bỏ qua `[ from id ]` rồi chọn `<Ds>` là được." },
        { id: "c", text: "Nhận thừa `from m import *, a`", why: "Sai: `'*'` và `<Ds>` là hai lựa chọn loại trừ nhau." },
        { id: "d", text: "Đúng hoàn toàn, chỉ là cách viết gọn hơn", why: "Sai: hai lựa chọn `[ from id ]` và `'*'` độc lập nhau nên lọt một tổ hợp bị cấm." }
      ],
      answer: ["a"],
      explanation: "Bản này có 2 × 2 = 4 tổ hợp (có hoặc không `from`; `*` hoặc `<Ds>`). Ba tổ hợp hợp lệ, một tổ hợp bị cấm."
    }],
    solution: "**1. EBNF**\n```\n<Nap> ::= [ from id ] import <Ds> | from id import '*'\n<Ds>  ::= <Muc> { , <Muc> }\n<Muc> ::= id [ as id ]\n```\n**2. BNF thuần đệ quy phải**\n```\n<Nap>  ::= 'import' <Ds> | 'from' id 'import' <Dich>\n<Dich> ::= '*' | <Ds>\n<Ds>   ::= <Muc> <Duoi>\n<Duoi> ::= ',' <Muc> <Duoi> | ε\n<Muc>  ::= id <As>\n<As>   ::= 'as' id | ε\n```\n**3. Sơ đồ cú pháp**\n```\nNap: ──►┬──► (import) ──► [Ds] ─────────────────────────►┬──►\n        │                                                ▲\n        └──► (from) ──► (id) ──► (import) ──►┬──► [Ds] ─►┤\n                                             └──► (*) ──►┘\n\nDs:  ──►┬──► (id) ──►┬──► (as) ──► (id) ──►┬──►┬──►\n        ▲            └──── (bỏ qua) ──────►┘   │\n        └───────────────── ( , ) ◄─────────────┘\n```\n**4.** Phần đầu có hai lựa chọn (có hoặc không có `from id`), phần sau có hai lựa chọn (`*` hoặc `<Ds>`), nên bản đó sinh bốn dạng:\n- `import <Ds>`: đúng đề.\n- `from id import <Ds>`: đúng đề.\n- `from id import *`: đúng đề.\n- `import *`: **sai**, vì `*` chỉ được dùng khi có `from`.\nVậy bản đó sai vì nhận thừa `import *`; ngoài ra không còn chỗ sai nào khác.",
    explanation: "**Thang điểm (10đ)**\n- Ý 1 (3đ): danh sách ít nhất một mục; `as` tùy chọn; `*` chỉ đi với `from`. Mỗi ý 1đ.\n- Ý 2 (3đ): không còn `[ ]`, `{ }`; đủ nhánh `ε`; đệ quy phải.\n- Ý 3 (2đ): đường quay lui qua `,`, đường tắt qua `as`; `*` không tới được từ nhánh không có `from`.\n- Ý 4 (2đ): nêu `import *` (1đ); lập luận không còn chỗ khác (1đ).\n\n**Cũng chấp nhận:** `import <Ds> | from id import ( '*' | <Ds> )`; tách nhánh thay cho ký hiệu phụ; tên ký hiệu khác; gộp `Ds` vào sơ đồ chính.\n\n**Lỗi hay gặp:** viết `{ <Muc> , }` (nhận `import` trống và bắt mục cuối có dấu phẩy); quên nhánh `ε` của `<As>`.\n\nĐề do Claude soạn, gợi ý từ dạng bài thiết kế cú pháp trong sách của Terry.",
    ref: "Bài 4 tr.6–8, 17–18"
  }, {
    id: "ch4-tl4", type: "scenario", level: 3, adv: true, essay: true, tags: ["nang-cao", "kpl-bnf", "mo-rong-kpl"],
    stem: "**Tự luận.** Bản nháp sau đếm số âm trong 5 số nguyên nhập từ bàn phím, nhưng còn lỗi **cú pháp**:\n```\nPROGRAM DemAm;\nCONST N = 5;\nTYPE Day = ARRAY (. N .) OF INTEGER;\nVAR a: Day; i: INTEGER; d: INTEGER;\nFUNCTION laAm(x: INTEGER): INTEGER;\nBEGIN\n  IF (x < 0) THEN laAm := 1; ELSE laAm := 0\nEND;\nBEGIN\n  FOR i := 1 TO N DO a(. i .) := READI;\n  d := 0\n  FOR i := 1 TO N DO d := d + laAm(a[i]);\n  CALL WRITEI(d)\nEND.\n```\nHãy làm ra giấy **trước khi đọc các câu kiểm tra bên dưới**:\n1. Tìm mọi lỗi cú pháp, ghi số luật BNF bị vi phạm (tra số luật ở khối Tra cứu bên dưới).\n2. Viết lại chương trình đúng.\n3. Muốn KPL chấp nhận `ARRAY (. N .)` thì sửa luật nào, và phép kiểm nào phải chuyển sang ngữ nghĩa?",
    lookup: ["kpl-bnf", "kpl-vao-ra"],
    parts: [{
      type: "multi", partial: true,
      stem: "Những chỗ nào **có** lỗi cú pháp?",
      options: [
        { id: "a", text: "Kích thước mảng ở dòng `TYPE`", why: "Đúng: luật 34 đòi `TK_NUMBER`, còn `N` là `TK_IDENT`." },
        { id: "b", text: "Phần điều kiện của lệnh `IF`", why: "Đúng: trong ngoặc phải là `<Expression>` (luật 89), mà `x < 0` là `<Condition>`." },
        { id: "c", text: "Chỗ ngay trước `ELSE`", why: "Đúng: `<ElseSt>` đứng liền sau `<Statement>` (luật 60), không có `;`." },
        { id: "d", text: "Chỗ ngay sau `d := 0`", why: "Đúng: thiếu `;` ngăn cách với lệnh `FOR` (luật 47)." },
        { id: "e", text: "Chỉ số mảng ở lời gọi `laAm`", why: "Đúng: KPL dùng `(. .)` (luật 92), không dùng ngoặc vuông." },
        { id: "f", text: "Cận trên `N` của hai lệnh `FOR`", why: "Sai: luật 64 cho một `<Expression>` bất kỳ, định danh `N` hợp lệ." },
        { id: "g", text: "Chỗ ngay trước `END.` cuối chương trình", why: "Sai: `;` chỉ ngăn cách lệnh, lệnh cuối không cần." },
        { id: "h", text: "Cách gọi `READI`", why: "Sai: `READI` là hàm không tham số, dùng trong biểu thức, không có `CALL` hay `()`." }
      ],
      answer: ["a", "b", "c", "d", "e"],
      explanation: "Có đúng năm lỗi. Để nguyên bất kỳ lỗi nào thì chương trình vẫn sai cú pháp."
    }, {
      type: "single",
      stem: "Dòng `IF` nào đúng cú pháp KPL?",
      options: [
        { id: "a", text: "`IF x < 0 THEN laAm := 1 ELSE laAm := 0`", why: "Đúng." },
        { id: "b", text: "`IF (x < 0) THEN laAm := 1 ELSE laAm := 0`", why: "Sai: điều kiện không được bọc ngoặc." },
        { id: "c", text: "`IF x < 0 THEN laAm := 1; ELSE laAm := 0`", why: "Sai: dấu `;` kết thúc sớm lệnh `IF`, nên `ELSE` không thuộc lệnh nào." },
        { id: "d", text: "`IF x < 0 THEN return 1 ELSE return 0`", why: "Sai: KPL không có `return` (tr.16)." }
      ],
      answer: ["a"],
      explanation: "`(x) < 0` cũng hợp lệ, vì khi đó trong ngoặc là một biểu thức."
    }, {
      type: "single",
      stem: "Sửa thế nào để KPL chấp nhận cả `ARRAY (. 5 .)` lẫn `ARRAY (. N .)`? Các luật liên quan:\n```\n02) <Block>     ::= KW_CONST <ConstDecl> <ConstDecls> <Block2>\n33) <Type>      ::= TK_IDENT\n34) <Type>      ::= KW_ARRAY SB_LSEL TK_NUMBER SB_RSEL KW_OF <Type>\n44) <Constant2> ::= TK_IDENT\n45) <Constant2> ::= TK_NUMBER\n```",
      options: [
        { id: "a", text: "Luật 34: thay `TK_NUMBER` bằng `<Constant2>`", why: "Đúng: `<Constant2>` là `TK_IDENT` hoặc `TK_NUMBER` (luật 44, 45)." },
        { id: "b", text: "Luật 33: thay `TK_IDENT` bằng `<Constant2>`", why: "Sai: luật 33 là tên kiểu, sửa như vậy cho phép `VAR a: 5;`." },
        { id: "c", text: "Luật 45: thay `TK_NUMBER` bằng `TK_IDENT`", why: "Sai: luật 34 không dùng luật 45; sửa như vậy còn làm mất hằng số `CONST N = 5;`." },
        { id: "d", text: "Luật 02: bắt buộc có phần `CONST`", why: "Sai: có khai báo hằng hay không thì luật 34 vẫn đòi `TK_NUMBER`." }
      ],
      answer: ["a"],
      explanation: "Cú pháp chỉ biết đó là một định danh. Ngữ nghĩa phải kiểm định danh đó là hằng nguyên dương."
    }],
    solution: "**1. Năm lỗi cú pháp**\n- `ARRAY (. N .)`: luật 34 đòi kích thước mảng là `TK_NUMBER`, không nhận tên hằng.\n- `(x < 0)`: luật 89, trong ngoặc phải là biểu thức, không phải điều kiện.\n- `;` trước `ELSE`: luật 60, `ELSE` phải đứng ngay sau lệnh của nhánh `THEN`.\n- Thiếu `;` giữa `d := 0` và `FOR`: luật 47, hai lệnh liên tiếp phải cách nhau bằng `;`.\n- `a[i]`: luật 92, chỉ số mảng viết trong `(.` và `.)`.\n\n**2. Chương trình đúng**\n```\nPROGRAM DemAm;\nCONST N = 5;\nTYPE Day = ARRAY (. 5 .) OF INTEGER;\nVAR a: Day; i: INTEGER; d: INTEGER;\nFUNCTION laAm(x: INTEGER): INTEGER;\nBEGIN\n  IF x < 0 THEN laAm := 1 ELSE laAm := 0\nEND;\nBEGIN\n  FOR i := 1 TO N DO a(. i .) := READI;\n  d := 0;\n  FOR i := 1 TO N DO d := d + laAm(a(. i .));\n  CALL WRITEI(d)\nEND.\n```\n**3.** Đổi luật 34 thành `<Type> ::= KW_ARRAY SB_LSEL <Constant2> SB_RSEL KW_OF <Type>`. Ngữ nghĩa phải kiểm định danh đó đã khai báo là **hằng nguyên dương**.",
    explanation: "**Thang điểm (10đ)**\n- Ý 1 (5đ): mỗi lỗi 1đ (0,5đ chỉ đúng chỗ, 0,5đ nêu đúng luật); mỗi chỗ đúng bị coi là lỗi trừ 0,5đ.\n- Ý 2 (3đ): chương trình đúng cú pháp.\n- Ý 3 (2đ): sửa đúng luật (1đ), nêu phép kiểm ngữ nghĩa (1đ).\n\n**Cũng chấp nhận:** `(x) < 0`; bọc `BEGIN laAm := 1; END` trước `ELSE`; thêm `;` trước `END`; ở ý 3, thêm một luật dùng `TK_IDENT` bên cạnh luật 34.\n\nĐề do Claude soạn.",
    ref: "Bài 4 tr.9–16"
  },

  /* ---- Câu cơ bản bổ sung (mức 1–2), thiết kế: design/ch04-co-ban.md ---- */
  {
    id: "ch4-q35", type: "single", level: 1, tags: ["kpl-bnf"],
    stem: "Theo văn phạm KPL, `<BasicType>` gồm những kiểu nào?",
    options: [
      { id: "a", text: "`INTEGER` và `CHAR`", why: "Đúng: luật 35 và 36." },
      { id: "b", text: "`INTEGER`, `CHAR` và `ARRAY`", why: "Kiểu mảng thuộc `<Type>`, không thuộc `<BasicType>`." },
      { id: "c", text: "`INTEGER` và `REAL`", why: "KPL không có kiểu số thực." },
      { id: "d", text: "`INTEGER`, `CHAR` và tên kiểu tự đặt", why: "Tên kiểu (`TK_IDENT`) thuộc `<Type>`." }
    ],
    answer: ["a"],
    explanation: "`<BasicType>` dùng cho tham số và kiểu trả về của hàm.",
    ref: "Bài 4 tr.11"
  }, {
    id: "ch4-q36", type: "single", level: 1, tags: ["kpl-bnf"],
    stem: "Lệnh `WHILE` của KPL có dạng nào?",
    options: [
      { id: "a", text: "`WHILE <Condition> DO <Statement>`", why: "Đúng: luật 63." },
      { id: "b", text: "`WHILE <Condition> THEN <Statement>`", why: "`THEN` thuộc lệnh `IF`." },
      { id: "c", text: "`WHILE ( <Condition> ) <Statement>`", why: "Đây là dạng của ngôn ngữ C." },
      { id: "d", text: "`DO <Statement> WHILE <Condition>`", why: "KPL không có lệnh lặp kiểm tra điều kiện ở cuối." }
    ],
    answer: ["a"],
    explanation: "Muốn lặp nhiều lệnh thì đặt chúng trong `BEGIN … END`.",
    ref: "Bài 4 tr.12"
  }, {
    id: "ch4-q37", type: "order", level: 1, tags: ["kpl-bnf"],
    stem: "Sắp xếp các phần của lệnh `FOR` trong KPL theo đúng thứ tự.",
    items: [
      { id: "s1", text: "`KW_FOR TK_IDENT`" },
      { id: "s2", text: "`SB_ASSIGN <Expression>`" },
      { id: "s3", text: "`KW_TO <Expression>`" },
      { id: "s4", text: "`KW_DO <Statement>`" }
    ],
    answerOrder: ["s1", "s2", "s3", "s4"],
    explanation: "Luật 64, ví dụ `FOR i := 1 TO 10 DO s := s + i`.",
    ref: "Bài 4 tr.12"
  }, {
    id: "ch4-q38", type: "table", level: 2, mode: "text", tags: ["kpl-bnf", "epsilon"],
    stem: "Một phần cú pháp KPL viết bằng **EBNF** (`[ X ]`: có hoặc không; `{ X }`: lặp 0 hay nhiều lần; dấu trong nháy đơn là từ tố):\n```\nProcDecl  = PROCEDURE ident [ '(' Param { ';' Param } ')' ] ';' Block ';'\nIfSt      = IF Condition THEN Statement [ ELSE Statement ]\nStatement = [ AssignSt | CallSt | GroupSt | IfSt | WhileSt | ForSt ]\nCondition = Expression ( '=' | '!=' | '<' | '<=' | '>' | '>=' ) Expression\nVarDecl   = ident ':' Type ';'\n```\nKhi viết lại bằng **BNF**, `<Params>` là phần tham số kể cả cặp ngoặc, `<ElseSt>` là phần `ELSE` của lệnh `IF`; ba ký hiệu còn lại giữ nguyên tên.\n\nKý hiệu nào của văn phạm KPL (bản BNF) có một luật với vế phải là `ε`? Gõ `CO` hoặc `KHONG`.",
    corner: "Ký hiệu", cols: ["Có luật ε?"],
    rows: ["<Params>", "<ElseSt>", "<Statement>", "<Condition>", "<VarDecl>"],
    answer: { "0|0": "CO", "1|0": "CO", "2|0": "CO", "3|0": "KHONG", "4|0": "KHONG" },
    explanation: "Có luật `ε` nghĩa là phần đó được để trống: chương trình con không tham số, `IF` không có `ELSE`, lệnh rỗng.",
    ref: "Bài 4 tr.9–13"
  }, {
    id: "ch4-q39", type: "single", level: 2, tags: ["kpl-vao-ra"],
    stem: "Dòng nào in ký tự `K` ra màn hình đúng theo KPL?",
    options: [
      { id: "a", text: "`CALL WRITEC('K')`", why: "Đúng: `WRITEC` là thủ tục, có một tham số ký tự." },
      { id: "b", text: "`WRITEC('K')`", why: "Thiếu `CALL`; KPL gọi thủ tục phải có từ khóa này." },
      { id: "c", text: "`CALL WRITEI('K')`", why: "`WRITEI` in số nguyên." },
      { id: "d", text: "`c := WRITEC('K')`", why: "`WRITEC` là thủ tục nên không trả giá trị." }
    ],
    answer: ["a"],
    explanation: "Đọc vào dùng **hàm**, in ra dùng **thủ tục** gọi bằng `CALL`.",
    ref: "Bài 4 tr.15"
  }, {
    id: "ch4-q40", type: "multi", level: 2, partial: true, tags: ["ebnf"],
    stem: "Cho luật EBNF `<A> ::= x [ y ] { z }`, với `x`, `y`, `z` là ký hiệu kết thúc. Những xâu nào được sinh ra?",
    options: [
      { id: "a", text: "`x`", why: "Bỏ cả hai phần `[ ]` và `{ }`." },
      { id: "b", text: "`xzz`", why: "Bỏ `y`, lặp `z` hai lần." },
      { id: "c", text: "`xyz`", why: "Có `y`, lặp `z` một lần." },
      { id: "d", text: "`xyyz`", why: "`[ y ]` cho nhiều nhất một `y`." },
      { id: "e", text: "`yz`", why: "Thiếu `x`, phần bắt buộc." }
    ],
    answer: ["a", "b", "c"],
    explanation: "`[ ]` là có hoặc không; `{ }` là lặp số lần tùy ý, kể cả 0.",
    ref: "Bài 4 tr.6"
  }, {
    id: "ch4-q41", type: "single", level: 2, tags: ["bnf"],
    stem: "Hai luật BNF `<Dau> ::= '+'` và `<Dau> ::= '-'` được viết gộp thành luật nào?",
    options: [
      { id: "a", text: "`<Dau> ::= '+' | '-'`", why: "Đúng: các luật chung vế trái phân cách bằng `|`." },
      { id: "b", text: "`<Dau> ::= '+' '-'`", why: "Luật này sinh hai dấu đứng liền nhau." },
      { id: "c", text: "`<Dau> ::= [ '+' ] [ '-' ]`", why: "Luật này sinh thêm xâu rỗng và `+-`." },
      { id: "d", text: "`<Dau> ::= { '+' | '-' }`", why: "Luật này cho lặp dấu nhiều lần hoặc không có dấu." }
    ],
    answer: ["a"],
    explanation: "Dấu `|` nghĩa là **chọn một** trong các vế phải.",
    ref: "Bài 4 tr.4"
  }, {
    id: "ch4-q42", type: "table", level: 2, mode: "text", tags: ["so-do-cu-phap", "ebnf"],
    stem: "Mỗi hình dạng trong sơ đồ cú pháp ứng với ký hiệu EBNF nào? Gõ `VUONG` = `[ X ]`, `NHON` = `{ X }`, `GACH` = `X | Y`.",
    corner: "Hình dạng", cols: ["Ký hiệu"],
    rows: ["Có một đường đi thẳng, bỏ qua nút X; qua X nhiều nhất một lần", "Qua X xong có cung quay lại trước X; cũng có thể không qua X lần nào", "Đường đi tách thành hai nhánh, một nhánh qua X, một nhánh qua Y"],
    answer: { "0|0": "VUONG", "1|0": "NHON", "2|0": "GACH" },
    explanation: "Slide không ghi bảng này; đây là suy luận từ nghĩa của ký hiệu EBNF (tr.6) và cách đọc sơ đồ (tr.17–18).",
    ref: "Bài 4 tr.6, 17"
  }, {
    id: "ch4-q43", type: "single", level: 2, tags: ["kpl-bnf"],
    stem: "Các luật KPL liên quan (`SB_LPAR` là `(`, `SB_RPAR` là `)`, `SB_COLON` là `:`, `SB_SEMICOLON` là `;`):\n```\n<ProcDecl>  ::= KW_PROCEDURE TK_IDENT <Params> SB_SEMICOLON <Block> SB_SEMICOLON\n<Params>    ::= SB_LPAR <Param> <Params2> SB_RPAR | ε\n<Params2>   ::= SB_SEMICOLON <Param> <Params2> | ε\n<Param>     ::= TK_IDENT SB_COLON <BasicType>\n              | KW_VAR TK_IDENT SB_COLON <BasicType>\n<BasicType> ::= KW_INTEGER | KW_CHAR\n```\nDòng đầu thủ tục nào đúng cú pháp KPL?",
    options: [
      { id: "a", text: "`PROCEDURE P(VAR X : INTEGER; Y : CHAR);`", why: "Đúng: hai tham số cách nhau bởi `;`, tham số đầu là tham biến." },
      { id: "b", text: "`PROCEDURE P(X : INTEGER, Y : CHAR);`", why: "Tham số hình thức cách nhau bởi `;`; dấu `,` dùng khi gọi." },
      { id: "c", text: "`PROCEDURE P(X, Y : INTEGER);`", why: "Mỗi tham số phải có kiểu riêng." },
      { id: "d", text: "`PROCEDURE P(X : INTEGER; Y : CHAR) : INTEGER;`", why: "Chỉ hàm mới có kiểu trả về." }
    ],
    answer: ["a"],
    explanation: "Luật 24, 25, 27, 29, 30.",
    ref: "Bài 4 tr.10"
  }]
});
