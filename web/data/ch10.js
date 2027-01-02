/* Bài 10 – Phân tích ngữ nghĩa (Slides/unit10.pdf, 51 trang) và 3 bài thực hành Semantics 2, 3, 4.
   Thiết kế: design/ch10.md (đã duyệt 16/12/2026), đề nâng cao: design/ch10-nang-cao.md (đã duyệt 22/12/2026), độ phủ: design/ch10-coverage.md.
   Câu cơ bản bổ sung từ q47: design/ch10-co-ban.md (đã duyệt 30/12/2026), kiểm: web/tools/check-co-ban.js.
   adv: true là câu thuộc phần nâng cao, không nằm trong phần luyện mặc định.
   Kiểm chứng tính toán & quy tắc kiểu: web/tools/check-ch10.js.
   Quy ước: 8 thẻ kiến thức K1–K8 chia theo 4 chặng (A)–(D) của slide;
   câu essay: true là bài tự luận từng bước (lời giải đầy đủ ở explanation). */

DATA.add({
  id: 10,
  title: "Phân tích ngữ nghĩa",
  summary: "Quản lý phạm vi tĩnh/động và bảng ký hiệu nhiều phạm vi; hệ thống kiểu, biểu thức kiểu và tương đương cấu trúc (sequiv); thuộc tính tổng hợp/kế thừa trong định nghĩa tựa cú pháp (SDD); kiểm tra kiểu, chuyển đổi kiểu và cài đặt KPL.",
  notes: [{
    title: "K1. (A) Phân tích ngữ nghĩa, phạm vi tĩnh và phạm vi động",
    body: "**Định nghĩa.** **Phân tích ngữ nghĩa** là pha tìm các lỗi không thể diễn tả bằng văn phạm phi ngữ cảnh sau giai đoạn phân tích cú pháp (thường làm việc trên cây phân tích cú pháp):\n- Kiểm tra sự tương ứng về **kiểu**.\n- Kiểm tra sự tương ứng giữa **sử dụng** biến, hàm với **khai báo** của chúng.\n- Xác định **phạm vi ảnh hưởng** của các định danh trong chương trình.\n\n**Quản lý phạm vi (Scope):**\n- **Phạm vi ảnh hưởng** của một định danh là phần chương trình có thể truy cập tới định danh đó. Một định danh có thể tham chiếu các đối tượng khác nhau ở các phạm vi khác nhau.\n- **Ngôn ngữ có cấu trúc khối** cho phép các khối lồng nhau; phạm vi của khai báo trong mỗi khối là chính khối đó và các khối chứa trong nó. Theo **luật lồng nhau gần nhất**, khi nhiều khối cùng khai báo một tên, khai báo có hiệu lực là khai báo nằm trong khối gần nhất.\n- **Phạm vi tĩnh (Static scoping):** áp dụng trong đa số ngôn ngữ (C, Pascal, KPL). Thông tin phạm vi chỉ phụ thuộc **văn bản chương trình** (cấu trúc khối lồng nhau khi biên dịch).\n- **Phạm vi động (Dynamic scoping):** áp dụng trong một số ít ngôn ngữ (Lisp, Snobol, Perl với từ khoá đặc biệt). Khi chạy chương trình, trình biên dịch/thông dịch lần ngược **stack chứa các bản ghi hoạt động** (call stack) để tìm định danh ở hàm gọi gần nhất.\n\n**Ví dụ (tr.7).**\n```c\nconst int b = 5;\nint foo() { int a = b + 5; return a; }\nint bar() { int b = 2; return foo(); }\nint main() { foo(); bar(); return 0; }\n```\n- `foo()` trả về `10` ở cả hai cơ chế (vì `b` duy nhất là `5`).\n- `bar()` gọi `foo()`: dưới **phạm vi tĩnh**, `foo` nằm ở cấp toàn cục (không nằm trong `bar`) nên dùng `b = 5` ⇒ trả về `10`. Dưới **phạm vi động**, bản hoạt động ngay trước `foo` trên stack là `bar` có `b = 2` ⇒ `a = 2 + 5 = 7`.\n\n**Tóm tắt.** Phân tích ngữ nghĩa kiểm tra khai báo, phạm vi và kiểu; phạm vi tĩnh dựa trên văn bản lồng khối lúc dịch, còn phạm vi động tra stack các lời gọi lúc chạy.\n\n**Tự kiểm tra:** `ch10-q01`, `ch10-q08`, `ch10-q19`.",
    pitfalls: [
      "**Slide tr.5** viết \"Phạm vi của hai định danh giống nhau không được giao nhau\" — cần hiểu đúng là **vùng hiệu lực thực sự** (sau khi khối trong che khuất khai báo ngoài) không giao nhau và **trong cùng một khối** không được khai báo trùng tên; khối con vẫn được phép khai báo tên trùng với khối bao ngoài (shadowing).",
      "Trong phạm vi tĩnh, lời gọi `bar() → foo()` **không** làm `foo` nhìn thấy biến cục bộ `b` của `bar` (lỗi nhầm hay gặp giữa cây gọi hàm và cây lồng khối văn bản)."
    ],
    ref: "Bài 10 tr.3–8, 10"
  }, {
    title: "K2. (A) Bảng ký hiệu nhiều phạm vi, thao tác và cấu trúc dữ liệu",
    body: "**Định nghĩa.** **Bảng ký hiệu (Symbol Table)** là cấu trúc dữ liệu theo dõi các định danh đang có hiệu lực và thông tin khai báo của chúng (loại đối tượng, kiểu dữ liệu, địa chỉ lưu trữ; với hàm/thủ tục còn có kiểu trả về và danh sách tham số hình thức).\n\n**Giải pháp nhiều bảng ký hiệu (tr.11–12):** mỗi phạm vi (chương trình, thủ tục, hàm) có một bảng riêng và giữ con trỏ `header` (outer) trỏ tới bảng của phạm vi bao ngoài trực tiếp, tạo thành một cấu trúc cây/danh sách liên kết lồng nhau.\n\n**4 thao tác xây dựng và 3 luật phạm vi lồng nhau (tr.13–14):**\n1. `enter scope` (vào phạm vi): tạo phạm vi mới nằm trong phạm vi hiện hành.\n2. Xử lý khai báo (`insert`): thêm định danh vào bảng phạm vi hiện hành; **không được ghi đè** các khai báo cùng tên ở phạm vi ngoài.\n3. Xử lý sử dụng (`lookup`): tìm ở phạm vi hiện hành rồi đi dần ra ngoài; **luôn tham chiếu theo luật phạm vi gần nhất**.\n4. `exit scope` (ra phạm vi / `delete`): rời khỏi phạm vi hiện hành; **chỉ xóa khai báo gần nhất** (của phạm vi vừa thoát).\n\n**Ví dụ (tr.11–12).** Trong chương trình `sort` có `readarray`, `exchange`, `quicksort`, và bên trong `quicksort` có hàm `partition`: bảng của `partition` chứa tham trị `y, z` và biến địa phương `i, j`; con trỏ bao ngoài của `partition` trỏ tới bảng `quicksort` (rồi mới từ `quicksort` trỏ ra `sort`, và cuối cùng ra phạm vi toàn cục chứa các hàm/thủ tục chuẩn).\n\n**Cấu trúc dữ liệu cài đặt (tr.15) và thời điểm xây dựng (tr.16):**\n- **DSLK không sắp thứ tự:** hợp chương trình ít biến.\n- **DSLK sắp thứ tự:** bổ sung tốn kém nhưng tìm kiếm nhanh hơn.\n- **Cây nhị phân tìm kiếm (BST)**.\n- **Bảng băm (Hash table):** **thường được dùng nhất**.\n- Nếu ngôn ngữ có nhiều phạm vi, bộ phân tích từ vựng (scanner) chỉ trả token kèm tên định danh; **parser** mới thêm định danh vào bảng ký hiệu khi vai trò cú pháp được phát hiện.\n\n**Tóm tắt.** Mỗi khối có một bảng liên kết ra bảng cha; `insert` không ghi đè ngoài, `lookup` lấy gần nhất, `delete` xóa gần nhất; bảng băm hay dùng nhất và việc nhập bảng diễn ra ở giai đoạn phân tích cú pháp.\n\n**Tự kiểm tra:** `ch10-q02`, `ch10-q03`, `ch10-q09`, `ch10-q10`.",
    pitfalls: [
      "**Lỗi code mẫu trên slide tr.11:** trong thân `procedure quicksort(m:integer; n:integer)` (chỉ khai báo `k, v`, còn bảng `sort` ngoài chỉ có `a, x`), slide viết `i := partition(m, n);` và `call quicksort(m, i - 1);` — thực chất biến `i` **chưa hề được khai báo** trong `quicksort` hay `sort` (chỉ có ở `readarray`, `exchange`, `partition`). Ngoài ra dòng `call exchange(i, j;` bị thiếu dấu `)`.",
      "Con trỏ bao ngoài của hàm lồng 2 cấp (`partition`) trỏ tới hàm bao trực tiếp (`quicksort`), **không** nhảy thẳng ra chương trình chính (`sort`)."
    ],
    ref: "Bài 10 tr.9, 11–16"
  }, {
    title: "K3. (A) Bảng ký hiệu và kiểm tra phạm vi trong KPL (Semantics 2 & 3)",
    body: "**Cấu trúc `SymTab` và `Scope` trong bài thực hành:**\n- `Scope` gồm `objList` (danh sách đối tượng trong phạm vi), `owner` (đối tượng sở hữu: Program, Function, Procedure) và `outer` (con trỏ tới `Scope` bao ngoài).\n- `SymTab` gồm `program`, `currentScope` và `globalObjectList` (chứa các hàm/thủ tục chuẩn khởi tạo trong `initSymTab`: `READC`, `READI`, `WRITEI`, `WRITEC`, `WRITELN`).\n\n**Các thao tác cốt lõi (`Semantics 2 & 3`):**\n- `declareObject(obj)`: thêm `obj` vào `symtab->currentScope->objList`; nếu `obj->kind == OBJ_PARAMETER` thì thêm tiếp vào `paramList` của `symtab->currentScope->owner`.\n- `lookupObject(name)`: duyệt `scope` từ `symtab->currentScope` đi ngược qua `scope = scope->outer`, gọi `findObject(scope->objList, name)`; nếu hết chuỗi `outer` vẫn chưa thấy thì tìm trong `symtab->globalObjectList`.\n- `checkFreshIdent(name)`: chỉ gọi `findObject(symtab->currentScope->objList, name)` — nếu khác `NULL` mới báo `ERR_DUPLICATE_IDENT` (cho phép che khuất tên ở phạm vi ngoài).\n- `checkDeclaredLValueIdent(name)`: tra bằng `lookupObject(name)`; chỉ hợp lệ cho vế trái phép gán khi là `OBJ_VARIABLE`, `OBJ_PARAMETER`, hoặc `OBJ_FUNCTION` với điều kiện `obj == symtab->currentScope->owner` (gán giá trị trả về cho chính hàm đang dịch).\n\n**Ví dụ trình tự dịch hàm (`compileFuncDecl`):** `checkFreshIdent` (ở phạm vi cha) → `createFunctionObject` → `declareObject(funcObj)` (vào phạm vi cha) → `enterBlock(funcObj->funcAttrs->scope)` → `compileParams()` & kiểu trả về → `compileBlock()` → `exitBlock()`.\n\n**Tóm tắt.** `lookupObject` đi từ trong ra ngoài rồi xuống `globalObjectList`; `checkFreshIdent` chỉ kiểm trong `currentScope`; tham số và biến cục bộ của hàm nằm cùng một `Scope` của hàm đó.\n\n**Tự kiểm tra:** `ch10-q11`, `ch10-q20`, `ch10-q21`, `ch10-q22`.",
    pitfalls: [
      "Nếu viết nhầm `lookupObject` trong `checkFreshIdent`, chương trình sẽ cấm luôn việc khai báo biến cục bộ trùng tên biến toàn cục (mất khả năng che khuất).",
      "Nếu gọi `enterBlock(funcObj->funcAttrs->scope)` **trước** `declareObject(funcObj)`, tên hàm sẽ bị khai báo vào bên trong chính nó thay vì phạm vi cha, khiến bên ngoài không gọi được hàm và có thể cho phép khai báo trùng tên hàm ở ngoài.",
      "Trong `compileFuncDecl`, vì hàm `F` nằm ở phạm vi ngoài còn tham số nằm trong `F->funcAttrs->scope`, một hàm `FUNCTION F(F : INTEGER) : INTEGER` thực tế **không** bị `checkFreshIdent` báo lỗi trùng tên, nhưng bên trong thân `F`, `lookupObject(\"F\")` sẽ tìm thấy tham số `F` thay vì hàm `F`."
    ],
    ref: "Bài 10 tr.11–14, 33, 45–46; Semantics 2 & 3"
  }, {
    title: "K4. (B) Kiểm tra kiểu, biểu thức kiểu và tương đương cấu trúc (sequiv)",
    body: "**Định nghĩa.** **Kiểm tra kiểu (Type checking)** kiểm xem chương trình có tuân theo luật kiểu của ngôn ngữ không (toán tử `%` cần số nguyên, chỉ mảng mới có chỉ số và chỉ số đếm được, gọi hàm đủ số lượng và đúng kiểu tham số).\n- **Kiểm tra tĩnh** thực hiện lúc dịch (như C, Pascal, KPL), vừa phát hiện lỗi sớm vừa giúp xác định dung lượng bộ nhớ cần cấp phát cho biến.\n- **Hệ thống kiểu** là tập luật gán biểu thức kiểu cho các cấu trúc (được đặc tả bằng định nghĩa tựa cú pháp). Ngôn ngữ **định kiểu mạnh** cho phép trình biên dịch kiểm soát được hết các lỗi về kiểu.\n\n**Biểu thức kiểu (tr.20–22):**\n1. Kiểu cơ sở (`int`, `real`, `boolean`, `char`) là biểu thức kiểu.\n2. Tên kiểu là biểu thức kiểu.\n3. Áp dụng **5 cấu tử kiểu** lên các biểu thức kiểu:\n   - **Mảng:** `array(I, T)` (ví dụ `array [10] of integer` → `array(1..10, int)`).\n   - **Tích Descartes:** `T₁ × T₂`.\n   - **Bản ghi (Record):** tích Descartes có gắn tên trường, ví dụ `((r × double) × (i × int))`.\n   - **Con trỏ:** `pointer(T)`.\n   - **Hàm:** `D : R` hoặc `D → R` (ví dụ `int f(char a, char b)` có kiểu `char × char : int`).\n\n**Tương đương cấu trúc `sequiv(s, t)` (tr.49):** hai biểu thức kiểu tương đương nếu cùng là một kiểu cơ sở chuẩn, hoặc cùng một cấu tử (`array(s₁, s₂)` với `array(t₁, t₂)`, `s₁ × s₂` với `t₁ × t₂`, `pointer(s₁)` với `pointer(t₁)`, `s₁ → s₂` với `t₁ → t₂`) và các thành phần con cũng tương đương đệ quy. Trong KPL, hàm `compareType(type1, type2)` kiểm tra tương đương cấu trúc theo đúng nguyên tắc này (`typeClass`, `arraySize`, `elementType`).\n\n**Tóm tắt.** Biểu thức kiểu mô tả đệ quy cấu trúc dữ liệu và hàm; `sequiv` và `compareType` trong KPL kiểm tra tương đương cấu trúc theo từng thành phần.\n\n**Tự kiểm tra:** `ch10-q04`, `ch10-q05`, `ch10-q12`, `ch10-q23`.",
    pitfalls: [
      "**Không thống nhất ký hiệu trên slide:** tr.22 và tr.44 viết kiểu hàm bằng dấu `:` (`char × char : int`), còn hàm `sequiv` tr.49 viết bằng mũi tên `→` (`s₁ → s₂`). Cả hai đều chỉ kiểu hàm từ miền xác định sang miền giá trị.",
      "Đừng viết ngược `array(T, I)`: phần tử thứ nhất luôn là **miền chỉ số** `I`, phần tử thứ hai mới là kiểu phần tử `T`.",
      "Trong KPL, hai định nghĩa `TYPE A = ARRAY (. 10 .) OF INTEGER;` và `TYPE B = ARRAY (. 10 .) OF INTEGER;` được `compileType` sao chép (`duplicateType`) thành cấu trúc `TP_ARRAY(10, TP_INT)` giống nhau nên `compareType` xem là **tương đương** (tương đương cấu trúc, khác với tương đương theo tên).",
      "Hàm `sequiv` đệ quy đơn thuần ở tr.49 sẽ **lặp vô hạn** nếu gặp kiểu bản ghi/con trỏ tự tham chiếu (chứa chu trình trên đồ thị kiểu) mà không đánh dấu các cặp đã xét."
    ],
    ref: "Bài 10 tr.17–23, 49"
  }, {
    title: "K5. (C) Thuộc tính tổng hợp, kế thừa và định nghĩa tựa cú pháp (SDD)",
    body: "**Định nghĩa.** Trong cây phân tích cú pháp, mỗi ký hiệu gắn với một tập **thuộc tính** (giá trị số, kiểu, vị trí bộ nhớ…):\n- **Thuộc tính tổng hợp (Synthesized):** giá trị tại một nút được tính từ giá trị của **các nút con** (truyền từ dưới lên). Giá trị từ vựng như `num.lexval` do scanner cung cấp cũng coi như thuộc tính tổng hợp ở lá.\n- **Thuộc tính kế thừa (Inherited):** giá trị tại một nút được tính từ giá trị **nút cha và/hoặc các nút anh em** của nó.\n\n**Định nghĩa tựa cú pháp (Syntax-Directed Definition – SDD, tr.26):** là văn phạm phi ngữ cảnh trong đó mỗi sản xuất `A → α` đi kèm các quy tắc `b = f(c₁, …, cₙ)` sao cho:\n- `b` là thuộc tính **tổng hợp** của `A` và `cᵢ` thuộc `α` (hoặc thuộc tính kế thừa của `A`), **hoặc**\n- `b` là thuộc tính **kế thừa** của một ký hiệu trong `α` và `cᵢ` thuộc các ký hiệu trong `α` **hoặc thuộc tính của `A`**.\n\n**Cây phân tích cú pháp có chú giải (PTCPCCG):** là cây cú pháp có ghi rõ giá trị thuộc tính tại mỗi nút.\n- **Ví dụ tổng hợp (tr.27–29):** `E → E₁ + T` có `E.val = E₁.val + T.val`; `T → T₁ * F` có `T.val = T₁.val * F.val`; `F → num` có `F.val = num.lexval`. Với `3 * 5 + 4`, giá trị truyền từ lá lên `E.val = 19`.\n- **Ví dụ kế thừa (tr.30–31):**\n```\nD → T L       { L.in = T.type }       (* L.in lấy từ nút anh em T *)\nT → float     { T.type = float }\nL → L₁ , id   { L₁.in = L.in; addtype(id.entry, L.in) }\nL → id        { addtype(id.entry, L.in) }\n```\nVới `float x, y, z`, kiểu `float` từ `T.type` gán sang `L.in` ở đỉnh rồi truyền **xuống** các nút `L` con để `addtype` cho `id₃`, `id₂`, `id₁`.\n\n**Tóm tắt.** Thuộc tính tổng hợp đi từ con lên cha; thuộc tính kế thừa đi từ cha/anh em xuống con; SDD gắn quy tắc tính thuộc tính vào từng sản xuất.\n\n**Tự kiểm tra:** `ch10-q06`, `ch10-q13`, `ch10-q14`, `ch10-q24`.",
    pitfalls: [
      "**Slide tr.26 thiếu miền thuộc tính của vế trái `A`:** gạch đầu dòng thứ hai viết `c₁, …, cₙ` \"là thuộc tính của các ký hiệu trong vế phải sản xuất `A → α`\", bỏ sót **thuộc tính của nút cha `A`**! Nếu đúng như câu chữ đó thì quy tắc `L₁.in = L.in` ngay ở tr.30 sẽ không hợp lệ vì `L` nằm ở vế trái.",
      "Đừng nhầm thuộc tính kế thừa là \"chỉ lấy từ cha\": `L.in = T.type` trong `D → T L` lấy từ **nút anh em** `T` (tr.25 nêu đúng \"nút cha và/hoặc các nút anh em\")."
    ],
    ref: "Bài 10 tr.24–32"
  }, {
    title: "K6. (D) Mô hình kiểm tra kiểu biểu thức, lệnh, hàm và chuyển đổi kiểu",
    body: "**1. Mô hình kiểm tra kiểu biểu thức (tr.34):**\n- `E → literal` ⇒ `char`; `E → num` ⇒ `int`; `E → id` ⇒ `lookup(id.entry)`.\n- `E → E₁ mod E₂`: nếu `E₁.type = int` và `E₂.type = int` thì `int`, ngược lại `type_error`.\n- `E → E₁[E₂]`: nếu `E₂.type = int` và `E₁.type = array(s, t)` thì trả về kiểu phần tử **`t`**, ngược lại `type_error`.\n- `E → E₁↑`: nếu `E₁.type = pointer(t)` thì trả về **`t`**, ngược lại `type_error`.\n\n**2. Mô hình kiểm tra kiểu câu lệnh (tr.41):** biểu diễn kết quả bằng `void` (đúng kiểu) hoặc `type_error`:\n- `S → id := E`: đúng khi `id.type = E.type` ⇒ `void`.\n- `S → if E then S₁` và `S → while E do S₁`: yêu cầu `E.type = boolean`, kết quả là `S₁.type`.\n- `S → S₁ ; S₂`: nếu `S₁.type = void` và `S₂.type = void` thì `void`, ngược lại `type_error`.\n\n**3. Mô hình kiểm tra kiểu hàm (tr.44):**\n- Khai báo tham số `D → D₁ ; D₂` tạo tích Descartes `D.type := D₁.type × D₂.type`; `Fun → fun id(D) : T ; B` lưu `addtype(id.entry, D.type : T.type)`.\n- Danh sách đối số `EList → EList₁ , E` tạo `EList₁.type × E.type`; lời gọi hàm `E → id(EList)` kiểm tra `lookup(id.entry) = t₁ : t₂` và `EList.type = t₁` thì trả về `t₂`, ngược lại `type_error`.\n\n**4. Chuyển đổi kiểu ngầm định (tr.50–51):** khi gặp `x + i` (`x : real`, `i : int`), do lệnh máy cộng số thực và số nguyên khác nhau nên quy đổi về kiểu rộng hơn (`real`): với `E → E₁ op E₂`, nếu cả hai là `int` thì kết quả `int`; nếu có ít nhất một `real` và toán hạng còn lại là `int` hoặc `real` thì kết quả `real`; trường hợp khác trả `type_error`.\n\n**Tóm tắt.** Biểu thức trả về kiểu giá trị (hoặc `type_error`), câu lệnh trả về `void` (hoặc `type_error`), hàm kiểm tích Descartes các tham số với miền xác định `t₁`, còn `int op real` tự nâng lên `real`.\n\n**Tự kiểm tra:** `ch10-q07`, `ch10-q15`, `ch10-q16`, `ch10-q25`.",
    pitfalls: [
      "**Slide tr.35** chỉ viết `If E1.type = integer && T.type = integer then E.type = integer` mà **thiếu nhánh `else type_error`** (còn gõ nhầm `ineger` và `E.Type`).",
      "**Slide tr.44** ghi sản xuất thứ 5 là `S → id(EList)` nhưng vế phải lại gán `E.type := ...` (và mép phải slide bị cắt chữ `t₁` trong `EList.type = t₁`); sản xuất thứ 7 ghi `EList → EList, E` thiếu chỉ số `EList₁` ở vế phải quy tắc.",
      "Trong `E → E₁[E₂]`, kiểu kết quả là kiểu **phần tử `t`**, không phải `array(s, t)`; điều kiện chỉ số nguyên áp dụng cho **`E₂`**, không phải `E₁`."
    ],
    ref: "Bài 10 tr.34–36, 41, 44, 50–51"
  }, {
    title: "K7. (D) Kiểm tra kiểu biểu thức và câu lệnh trong KPL (Semantics 4)",
    body: "**1. Khai báo kiểu (`compileType`, tr.33):** `KW_INTEGER` → `makeIntType()`; `KW_CHAR` → `makeCharType()`; `KW_ARRAY` → đọc cỡ `arraySize`, đệ quy `compileType()` lấy `elementType` rồi gọi `makeArrayType`; `TK_IDENT` → `checkDeclaredType` rồi `duplicateType(obj->typeAttrs->actualType)`.\n\n**2. `<Factor>` và `compileIndexes` (tr.37–39):**\n- `TK_CHAR` → `charType`; `TK_NUMBER` → `intType`; `( <Expression> )` → `compileExpression()`.\n- `TK_IDENT`: gọi `checkDeclaredIdent`, rẽ 4 nhánh theo `obj->kind`: `OBJ_CONSTANT` (kiểu giá trị hằng), `OBJ_VARIABLE` (gọi `compileIndexes(obj->varAttrs->type)`), `OBJ_PARAMETER` (`obj->paramAttrs->type`), `OBJ_FUNCTION` (gọi `compileArguments` và trả về `returnType`).\n- `compileIndexes(arrayType)`: lặp `while (lookAhead->tokenType == SB_LSEL)`, kiểm chỉ số bằng `checkIntType(indexType)`, kiểm đối tượng hiện tại là mảng bằng `checkArrayType(type)`, rồi tiến vào `type = type->elementType`.\n\n**3. Biểu thức (`<Expression>` / `<Term>`, tr.40):**\n- Nếu biểu thức chỉ có 1 factor (không có toán tử): lấy đúng kiểu của factor đó (có thể là `INT`, `CHAR` hoặc `ARRAY`).\n- Nếu có từ 1 toán tử trở lên (`+`, `-`, `*`, `/`): **factor đầu tiên lẫn các factor theo sau đều bắt buộc là `INTEGER`**, và toàn bộ biểu thức trả về `INTEGER`.\n\n**4. Câu lệnh (`compileAssignSt`, `compileCondition`, `compileForSt`, tr.42–43):**\n- Phép gán: `varType = compileLValue()`, `expType = compileExpression()`, rồi `checkTypeEquality(varType, expType)`.\n- Điều kiện `IF`/`WHILE`: KPL **không có kiểu `BOOLEAN`** — điều kiện là biểu thức quan hệ so sánh hai vế cùng **kiểu cơ sở** (`checkBasicType(type1)` và `checkTypeEquality(type1, type2)`).\n- `FOR`: biến chạy phải là `OBJ_VARIABLE`, hai biểu thức cận phải cùng kiểu với biến chạy.\n\n**Tóm tắt.** KPL dùng `compileIndexes` tháo từng chiều mảng, biểu thức có toán tử buộc mọi factor là `INTEGER`, còn điều kiện so sánh hai biểu thức cùng kiểu cơ sở.\n\n**Tự kiểm tra:** `ch10-q17`, `ch10-q27`, `ch10-q28`, `ch10-q34`.",
    pitfalls: [
      "**Slide tr.38–39:** cột trái đều ghi `<Factor> ::= TK_IDENT <Indexes>`, thực tế chỉ `OBJ_VARIABLE` mới đi qua `compileIndexes` (còn `OBJ_FUNCTION` đi với `<Arguments>`, `OBJ_CONSTANT` và `OBJ_PARAMETER` không có chỉ số); tr.38 cũng lược bỏ dòng `obj = checkDeclaredIdent(currentToken->string);`.",
      "**Bug thật trong bài nộp `5_Semantics_Part4/semantics4_39509b_100pts.c` (dòng 2130–2136):** hàm `compileTerm` còn sót `// TODO: check type of Term2` và trả về thẳng kiểu của factor đầu tiên mà không kiểm tra khi `compileTerm2` gặp `*` hoặc `/`. Hậu quả là biểu thức sai `'A' * 2` không bị báo lỗi và trả về `Char`! (Cần cho `compileTerm2` trả về `Type*` như `compileExpression3`, hoặc kiểm `checkIntType` ngay khi thấy `SB_TIMES`/`SB_SLASH`).",
      "Trong KPL, `compileCondition` chỉ cho phép so sánh hai giá trị kiểu cơ sở (`TP_INT` hoặc `TP_CHAR`), **không** so sánh trực tiếp hai mảng."
    ],
    ref: "Bài 10 tr.33, 37–40, 42–43; Semantics 4"
  }, {
    title: "K8. (D) Kiểm tra kiểu hàm, thủ tục và tham số trong KPL (Semantics 4)",
    body: "**1. Khai báo tham số hình thức và kiểu trả về của hàm (tr.45–46):**\n- Trong `compileParam`: `<Param>` chỉ nhận `<BasicType>` (`INTEGER` hoặc `CHAR`, không cho phép kiểu mảng). Nếu không có `VAR` thì `PARAM_VALUE` (tham trị), có `VAR` thì `PARAM_REFERENCE` (tham biến).\n- Trong `compileFuncDecl`: dịch `compileParams()`, sau đó dịch `returnType = compileBasicType()` rồi gán `funcObj->funcAttrs->returnType = returnType`.\n\n**2. Kiểm tra tương ứng số lượng tham số (`compileArguments`, tr.47):**\nDùng con trỏ `node` duyệt danh sách tham số hình thức `paramList`:\n- Nhánh có `(`: trước mỗi đối số, nếu `node == NULL` ⇒ báo `ERR_PARAMETERS_ARGUMENTS_INCONSISTENCY` (**thừa tham số thực sự**); sau khi hết danh sách đối số (gặp `)`), nếu `node != NULL` ⇒ báo `ERR_PARAMETERS_ARGUMENTS_INCONSISTENCY` (**thiếu tham số thực sự**).\n- Nhánh `ε` (khi `lookAhead` thuộc tập `FOLLOW` của `<Arguments>`, tức lời gọi không có cặp `()`): vẫn phải kiểm tra `if (node != NULL)` để bắt lỗi thiếu đối số!\n\n**3. Kiểm tra kiểu & loại đối số (`compileArgument`, tr.48):**\n- Nếu `param->paramAttrs->kind == PARAM_VALUE` (tham trị): đối số là `<Expression>` bất kỳ (`type = compileExpression()`).\n- Nếu là `PARAM_REFERENCE` (tham biến): đối số **bắt buộc phải là L-value** (`type = compileLValue()` — không được truyền hằng số hay biểu thức `x + 1`).\n- Cuối cùng gọi `checkTypeEquality(type, param->paramAttrs->type)`.\n\n**Tóm tắt.** Tham số KPL chỉ mang kiểu cơ sở; `compileArguments` kiểm đủ số lượng ở cả hai nhánh có `(` và `ε`; tham trị nhận `Expression`, tham biến bắt buộc `LValue`.\n\n**Tự kiểm tra:** `ch10-q18`, `ch10-q29`, `ch10-q30`, `ch10-q35`.",
    pitfalls: [
      "**Slide tr.47:** cột trái ghi `<Arguments> ::= SB_LPAR <Expression> <Arguments2> SB_RPAR` (chính xác là `<Argument>` như ở `<Arguments2>`) và đoạn code bên phải chỉ minh họa nhánh có `(`, lược mất bước kiểm tra `if (node != NULL) error(...)` ở nhánh `ε` (có đầy đủ trong `semantics4` dòng 2013–2014).",
      "Hay nhầm giữa điều kiện báo thừa đối số (`node == NULL` trong khi vẫn còn đối số thực sự cần đọc) và báo thiếu đối số (`node != NULL` sau khi đã đọc hết đối số thực sự).",
      "Trong `compileArgument` với `PARAM_REFERENCE`, phải kiểm `lookAhead->tokenType == TK_IDENT` rồi mới gọi `compileLValue()` để tránh nhận hằng hay biểu thức."
    ],
    ref: "Bài 10 tr.45–49; Semantics 4"
  }],

  questions: [
  /* ======================= MỨC 1 – NHỚ (7) ======================= */
  {
    id: "ch10-q01", type: "multi", level: 1, partial: true, tags: ["ngu-nghia"],
    stem: "Chọn **tất cả** các nhiệm vụ thuộc giai đoạn **phân tích ngữ nghĩa** (theo slide trang 3).",
    options: [
      { id: "a", text: "Kiểm tra sự tương ứng về kiểu dữ liệu", why: "Đúng: đây là một trong ba nhiệm vụ chính của phân tích ngữ nghĩa." },
      { id: "b", text: "Kiểm tra sự tương ứng giữa việc sử dụng hàm, biến với khai báo của chúng", why: "Đúng: đảm bảo biến/hàm đã được khai báo và dùng đúng cách (đúng loại, đúng số lượng tham số)." },
      { id: "c", text: "Xác định phạm vi ảnh hưởng của các biến trong chương trình", why: "Đúng: gắn mỗi lần sử dụng định danh với đúng khai báo theo luật phạm vi." },
      { id: "d", text: "Tách dòng ký tự nguồn thành các token và bỏ qua chú thích", why: "Sai: đó là nhiệm vụ của bộ phân tích từ vựng (scanner, Bài 5)." },
      { id: "e", text: "Kiểm tra tính hợp lệ của dấu ngoặc lồng nhau theo văn phạm phi ngữ cảnh", why: "Sai: cấu trúc ngoặc lồng nhau thuộc về bộ phân tích cú pháp (parser, Bài 3–9)." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Theo trang 3, phân tích ngữ nghĩa tìm các lỗi sau phân tích cú pháp gồm: kiểm tra kiểu, kiểm tra sự tương ứng giữa sử dụng với khai báo hàm/biến, và xác định phạm vi ảnh hưởng của biến (thường làm việc trên cây phân tích cú pháp).",
    ref: "Bài 10 tr.3"
  }, {
    id: "ch10-q02", type: "multi", level: 1, partial: true, tags: ["bang-ky-hieu", "cau-truc-khoi"],
    stem: "Chọn **tất cả** các luật đúng về các toán tử trên bảng ký hiệu trong phạm vi lồng nhau (theo slide trang 14).",
    options: [
      { id: "a", text: "Toán tử `insert` vào bảng ký hiệu không được ghi đè những khai báo trước ở phạm vi bao ngoài", why: "Đúng: khai báo cùng tên ở khối trong chỉ che khuất tạm thời, không ghi đè mất khai báo khối ngoài." },
      { id: "b", text: "Toán tử `lookup` vào bảng ký hiệu luôn tham chiếu theo luật phạm vi gần nhất", why: "Đúng: tìm từ phạm vi hiện hành ngược dần ra các phạm vi bao ngoài và trả về khai báo gặp đầu tiên." },
      { id: "c", text: "Toán tử `delete` chỉ được xóa khai báo gần nhất", why: "Đúng: khi ra khỏi khối (`exit scope`), chỉ giải phóng khai báo thuộc phạm vi vừa thoát." },
      { id: "d", text: "Toán tử `insert` ở khối con sẽ ghi đè trực tiếp mục cũ cùng tên ở khối cha để tiết kiệm bộ nhớ", why: "Sai: nếu ghi đè thì khi thoát khối con sẽ mất thông tin biến của khối cha." },
      { id: "e", text: "Toán tử `delete` xóa toàn bộ các định danh trùng tên trong mọi phạm vi đang mở", why: "Sai: chỉ xóa các khai báo của phạm vi gần nhất vừa kết thúc." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Ba luật phạm vi lồng nhau (tr.14): `insert` không ghi đè khai báo trước, `lookup` theo luật phạm vi gần nhất, và `delete` chỉ xóa khai báo gần nhất.",
    ref: "Bài 10 tr.13–14"
  }, {
    id: "ch10-q03", type: "table", level: 1, mode: "text", tags: ["bang-ky-hieu"],
    stem: "Ghép 4 cấu trúc dữ liệu cài đặt bảng ký hiệu (tr.15) với đặc điểm tương ứng. Điền một trong 4 mã:\n`DSLK_KTT` (DSLK không sắp thứ tự), `DSLK_TT` (DSLK sắp thứ tự), `BST` (cây nhị phân tìm kiếm), `HASH` (bảng băm).",
    corner: "Đặc điểm", cols: ["Mã cấu trúc"],
    rows: [
      "Thích hợp cho chương trình dùng số lượng biến nhỏ",
      "Thao tác bổ sung tốn kém nhưng thao tác tìm kiếm nhanh chóng hơn",
      "Cấu trúc dạng cây phân nhánh theo khóa để tra cứu",
      "Thường được dùng nhất trong trình biên dịch"
    ],
    answer: { "0|0": "DSLK_KTT", "1|0": "DSLK_TT", "2|0": "BST", "3|0": "HASH" },
    explanation: "Theo trang 15: DSLK không sắp thứ tự hợp chương trình ít biến; DSLK sắp thứ tự tốn công chèn nhưng tìm nhanh hơn; cây nhị phân tìm kiếm (BST); và bảng băm (`HASH`) thường được dùng nhất.",
    ref: "Bài 10 tr.15"
  }, {
    id: "ch10-q04", type: "single", level: 1, tags: ["kiem-tra-kieu"],
    stem: "Phát biểu nào sau đây **đúng** về kiểm tra kiểu tĩnh và ngôn ngữ định kiểu mạnh?",
    options: [
      { id: "a", text: "Kiểm tra kiểu tĩnh thực hiện trong thời gian dịch (còn giúp xác định dung lượng bộ nhớ cho biến); ngôn ngữ định kiểu mạnh cho phép trình biên dịch kiểm soát hết các lỗi về kiểu", why: "Đúng theo trang 19 và trang 23." },
      { id: "b", text: "Kiểm tra kiểu tĩnh thực hiện trong thời gian chạy chương trình để kiểm tra mọi lỗi kiểu", why: "Sai: thực hiện lúc chạy là kiểm tra kiểu **động**, còn kiểm tra kiểu **tĩnh** diễn ra trong thời gian dịch." },
      { id: "c", text: "Ngôn ngữ định kiểu mạnh không cần bộ kiểm tra kiểu vì kiểu của mọi biến tự suy lúc chạy", why: "Ngược lại: bộ kiểm tra kiểu thực hiện hệ thống kiểu để phát hiện toàn bộ lỗi kiểu." },
      { id: "d", text: "Kiểm tra kiểu tĩnh không hỗ trợ việc xác định kích thước bộ nhớ cho biến", why: "Sai: trang 19 nêu rõ kiểm tra kiểu tĩnh được dùng khi xác định dung lượng bộ nhớ cần thiết cho các biến." }
    ],
    answer: ["a"],
    explanation: "Kiểm tra kiểu tĩnh áp dụng trong thời gian dịch (như C, Pascal) giúp kiểm tra tính đúng đắn trước khi chạy và tính dung lượng bộ nhớ biến (tr.19). Ngôn ngữ định kiểu mạnh là ngôn ngữ mà trình biên dịch kiểm soát được hết các lỗi về kiểu (tr.23).",
    ref: "Bài 10 tr.19, 23"
  }, {
    id: "ch10-q05", type: "single", level: 1, tags: ["bieu-thuc-kieu"],
    stem: "Theo trang 20, **biểu thức kiểu (Type Expression)** được xây dựng từ những thành phần nào?",
    options: [
      { id: "a", text: "Kiểu dữ liệu cơ sở (`int`, `real`, `boolean`, `char`), tên kiểu, và kết quả áp dụng cấu tử kiểu vào các biểu thức kiểu", why: "Đúng: đây là định nghĩa đệ quy gồm 3 quy tắc ở trang 20." },
      { id: "b", text: "Chỉ gồm 4 kiểu dữ liệu cơ sở `int`, `real`, `boolean`, `char`", why: "Thiếu tên kiểu và các kiểu phức hợp tạo bởi cấu tử kiểu (mảng, bản ghi, con trỏ, hàm)." },
      { id: "c", text: "Biểu thức số học tính số byte bộ nhớ mà biến chiếm dụng", why: "Sai: biểu thức kiểu chỉ có cách cấu trúc tương tự biểu thức số học, không phải phép tính số byte." },
      { id: "d", text: "Chỉ các cấu tử mảng và con trỏ; tên kiểu không phải biểu thức kiểu", why: "Sai: quy tắc 2 nêu rõ tên kiểu cũng là một biểu thức kiểu." }
    ],
    answer: ["a"],
    explanation: "Trang 20 định nghĩa biểu thức kiểu gồm 3 quy tắc: (1) kiểu cơ sở, (2) tên kiểu, và (3) cấu tử kiểu (Type Constructor) tác động lên các biểu thức kiểu.",
    ref: "Bài 10 tr.20"
  }, {
    id: "ch10-q06", type: "single", level: 1, tags: ["thuoc-tinh-tong-hop-ke-thua", "dinh-nghia-tua-cu-phap"],
    stem: "Trong cây phân tích cú pháp của một định nghĩa tựa cú pháp (SDD), sự khác nhau giữa **thuộc tính tổng hợp** và **thuộc tính kế thừa** là gì?",
    options: [
      { id: "a", text: "Thuộc tính tổng hợp tính từ giá trị của các **nút con**; thuộc tính kế thừa tính dựa vào **nút cha và/hoặc các nút anh em**", why: "Đúng theo định nghĩa ở trang 25." },
      { id: "b", text: "Thuộc tính tổng hợp tính từ nút cha; thuộc tính kế thừa tính từ các nút con", why: "Sai: đã đảo ngược hai khái niệm." },
      { id: "c", text: "Thuộc tính tổng hợp chỉ có ở nút lá, còn thuộc tính kế thừa chỉ có ở nút gốc", why: "Sai: nút trong vẫn có thuộc tính tổng hợp (như `E.val`), còn nút gốc không có cha/anh em nên thường không nhận kế thừa từ trên." },
      { id: "d", text: "Thuộc tính kế thừa chỉ phụ thuộc vào nút cha, không được phụ thuộc vào nút anh em", why: "Sai: ví dụ `D → T L` (`L.in = T.type`) lấy giá trị từ nút anh em `T`." }
    ],
    answer: ["a"],
    explanation: "Theo trang 25: thuộc tính tổng hợp tại một nút xác định từ giá trị các nút con của nó; thuộc tính kế thừa xác định dựa vào nút cha và/hoặc các nút anh em.",
    ref: "Bài 10 tr.25"
  }, {
    id: "ch10-q07", type: "single", level: 1, tags: ["kiem-tra-kieu"],
    stem: "Trong mô hình lý thuyết kiểm tra kiểu câu lệnh (tr.41), nếu câu lệnh `S` hợp lệ về kiểu và điều kiện của `if`/`while` hợp lệ thì kiểu của chúng lần lượt là gì?",
    answerImages: ["ch10-tr41"],
    options: [
      { id: "a", text: "Kiểu của `S` là `void` (sai kiểu là `type_error`), kiểu điều kiện `if`/`while` phải là `boolean`", why: "Đúng theo bảng quy tắc ở trang 41." },
      { id: "b", text: "Kiểu của `S` là `int`, kiểu điều kiện `if`/`while` phải là `int`", why: "Sai: câu lệnh không trả về giá trị số nên dùng kiểu `void`; mô hình tr.41 đòi điều kiện kiểu `boolean`." },
      { id: "c", text: "Kiểu của `S` là `boolean`, kiểu điều kiện `if`/`while` là `void`", why: "Sai: đảo ngược kiểu của câu lệnh và kiểu của điều kiện." },
      { id: "d", text: "Câu lệnh không có thuộc tính `.type`; chỉ biểu thức mới có `.type`", why: "Sai: mô hình tr.41 gắn thuộc tính `S.type` (nhận `void` hoặc `type_error`) để kiểm tra chuỗi lệnh `S₁ ; S₂`." }
    ],
    answer: ["a"],
    explanation: "Trang 41: lệnh gán hợp lệ cho `S.type := void`; `if E then S₁` và `while E do S₁` kiểm `E.type = boolean` rồi trả `S₁.type`; nối lệnh `S₁ ; S₂` trả `void` nếu cả hai đều là `void`.",
    ref: "Bài 10 tr.41"
  },

  /* ======================= MỨC 2 – HIỂU (11) ======================= */
  {
    id: "ch10-q08", type: "single", level: 2, tags: ["pham-vi-tinh-dong"],
    stem: "Xét ví dụ trang 7:\n```c\nconst int b = 5;\nint foo() { int a = b + 5; return a; }\nint bar() { int b = 2; return foo(); }\nint main() { foo(); bar(); return 0; }\n```\nVì sao lời gọi `bar()` trả về `10` dưới **phạm vi tĩnh** nhưng trả về `7` dưới **phạm vi động**?",
    options: [
      { id: "a", text: "Phạm vi tĩnh tra `b` theo văn bản nơi định nghĩa `foo` (ngoài `bar`, gặp toàn cục `b = 5`); phạm vi động lần ngược stack lời gọi lúc chạy nên gặp bản hoạt động của `bar` có `b = 2` trước", why: "Đúng: `5 + 5 = 10` (tĩnh) và `2 + 5 = 7` (động)." },
      { id: "b", text: "Phạm vi tĩnh lấy `b = 2` của `bar` trước, còn phạm vi động bỏ qua `bar` để lấy `b = 5`", why: "Sai: đảo ngược kết quả hai cơ chế." },
      { id: "c", text: "Phạm vi động cho phép `foo()` sửa trực tiếp hằng `const int b = 5` thành `2`", why: "Sai: `b = 2` là biến cục bộ riêng trên bản hoạt động của `bar`, không sửa đổi hằng toàn cục." },
      { id: "d", text: "Cả hai cơ chế đều trả về `7` vì `foo()` được gọi bên trong `bar()`", why: "Sai: trong phạm vi tĩnh (như C), vị trí lời gọi không làm thay đổi phạm vi từ vựng của `foo()`." }
    ],
    answer: ["a"],
    explanation: "Trong phạm vi tĩnh, khối bao ngoài `foo` trên văn bản là phạm vi toàn cục (`b = 5`) ⇒ `10`. Trong phạm vi động, khi `bar` gọi `foo`, khung stack ngay bên dưới `foo` là `bar` chứa `b = 2` ⇒ `a = 2 + 5 = 7`.",
    ref: "Bài 10 tr.6–7"
  }, {
    id: "ch10-q09", type: "single", level: 2, tags: ["bang-ky-hieu", "cau-truc-khoi"],
    stem: "Cho khung chương trình `sort` (tr.11, thân các chương trình con lược bớt):\n```pascal\nprogram sort;\n  var a : array (. 10 .) of integer; x : integer;\n  procedure readarray;\n    var i : integer; ...\n  procedure exchange(var i : integer; var j : integer); ...\n  procedure quicksort(m : integer; n : integer);\n    var k : integer; v : integer;\n    function partition(y : integer; z : integer) : integer;\n      var i : integer; j : integer; ...\n```\nTheo giải pháp nhiều bảng ký hiệu, mỗi bảng có con trỏ `header` trỏ tới bảng của phạm vi bao ngoài. Bảng ký hiệu của hàm `partition` (được khai báo bên trong `procedure quicksort`) lưu những định danh nào và con trỏ `header` của nó trỏ trực tiếp tới bảng nào?\n\nTrong KPL, `(.` và `.)` là hai token bao kích thước hoặc chỉ số mảng, như `[` và `]` trong C.",
    answerImages: ["ch10-sort"],
    options: [
      { id: "a", text: "Lưu tham trị `y, z` và biến địa phương `i, j`; con trỏ trỏ tới bảng của `quicksort`", why: "Đúng theo sơ đồ trang 11–12." },
      { id: "b", text: "Lưu tham trị `y, z` và biến địa phương `i, j`; con trỏ trỏ thẳng tới bảng của chương trình chính `sort`", why: "Sai: `partition` lồng bên trong `quicksort`, nên phải trỏ tới `quicksort` trước khi qua `quicksort` để ra `sort`." },
      { id: "c", text: "Lưu `m, n, k, v, y, z, i, j`; con trỏ trỏ tới `sort`", why: "Sai: `m, n, k, v` thuộc bảng ký hiệu của `quicksort`, không nằm trong bảng của `partition`." },
      { id: "d", text: "Chỉ lưu biến địa phương `i, j`; tham số `y, z` không nằm trong bảng ký hiệu", why: "Sai: tham số hình thức cũng là định danh thuộc phạm vi của hàm `partition`." }
    ],
    answer: ["a"],
    explanation: "Theo sơ đồ trang 11–12, `partition` khai báo bên trong `quicksort`: bảng của `partition` chứa `y, z` (tham trị) và `i, j` (biến địa phương), còn con trỏ bao ngoài trỏ lên bảng `quicksort` (và `quicksort` mới trỏ lên `sort`).",
    ref: "Bài 10 tr.11–12"
  }, {
    id: "ch10-q10", type: "single", level: 2, tags: ["bang-ky-hieu"],
    stem: "Theo trang 16, vì sao trong ngôn ngữ cho phép nhiều phạm vi lồng nhau (như KPL hay Pascal), bộ phân tích từ vựng (scanner) **không** tự thêm định danh vào bảng ký hiệu ngay khi đọc token?",
    options: [
      { id: "a", text: "Vì cùng một tên định danh có thể xuất hiện ở nhiều phạm vi khác nhau; phải đợi đến pha cú pháp mới biết vai trò cú pháp và phạm vi hiện hành của nó", why: "Đúng theo trang 16: scanner chỉ trả token kèm tên, parser mới thêm vào bảng ký hiệu khi phát hiện vai trò cú pháp." },
      { id: "b", text: "Vì scanner không thể đọc được chuỗi tên của định danh", why: "Sai: scanner vẫn đọc chuỗi tên (ví dụ `token->string`) và gửi kèm token." },
      { id: "c", text: "Vì bảng ký hiệu chỉ chứa tên các từ khoá như `BEGIN`, `END`", why: "Sai: bảng ký hiệu chứa định danh do người dùng lập (hằng, biến, kiểu, hàm, thủ tục, tham số), không chứa từ khoá." },
      { id: "d", text: "Vì mọi ngôn ngữ lập trình đều cấm tuyệt đối việc thêm định danh vào bảng ký hiệu trong khi dịch", why: "Sai: ngay khi ngôn ngữ **không** cho khai báo trùng tên giữa các phạm vi thì vẫn có thể bắt đầu nhập từ bước từ vựng (tr.16)." }
    ],
    answer: ["a"],
    explanation: "Trang 16: chỉ có thể nhập vào bảng ký hiệu từ pha từ vựng nếu ngôn ngữ không cho khai báo tên trùng nhau; khi có nhiều phạm vi, scanner chỉ trả tên cùng token để parser xử lý khi xác định được vai trò (khai báo hay sử dụng, ở khối nào).",
    ref: "Bài 10 tr.16"
  }, {
    id: "ch10-q11", type: "single", level: 2, tags: ["bang-ky-hieu", "kpl-symtab"],
    stem: "Trong cài đặt bảng ký hiệu KPL (`initSymTab`, đối chiếu tr.12), các hàm/thủ tục chuẩn (`READI`, `READC`, `WRITEI`, `WRITEC`, `WRITELN`) được lưu ở đâu và khi nào `lookupObject` tìm tới chúng?",
    options: [
      { id: "a", text: "Lưu trong `symtab->globalObjectList` (ngoài phạm vi chương trình); `lookupObject` tìm ở đây sau khi duyệt hết chuỗi `scope->outer` mà không thấy", why: "Đúng: nhờ vậy chương trình hoặc hàm con vẫn có thể che khuất hoặc dùng trực tiếp các hàm chuẩn." },
      { id: "b", text: "Lưu trực tiếp trong `program->progAttrs->scope->objList` trước khi dịch `compileBlock`", why: "Sai trong KPL: nếu đặt vào phạm vi chương trình chính thì sẽ coi là định danh chương trình khai báo và có thể xung đột với `checkFreshIdent` ở khối ngoài cùng." },
      { id: "c", text: "`lookupObject` tìm trong `globalObjectList` **trước** khi tìm trong `currentScope`", why: "Sai: tìm `globalObjectList` trước sẽ vi phạm luật phạm vi gần nhất." },
      { id: "d", text: "Chúng là từ khoá nên scanner nhận diện riêng, không nằm trong bảng ký hiệu", why: "Sai: `READI`, `WRITEI` là định danh chuẩn (`TK_IDENT`), nằm trong `globalObjectList`." }
    ],
    answer: ["a"],
    explanation: "Slide tr.12 nhắc tới \"Bảng ký hiệu cho phạm vi toàn cục: những định danh chuẩn\". Trong `Semantics 2–4`, `initSymTab` đưa 5 hàm/thủ tục chuẩn vào `symtab->globalObjectList`, và `lookupObject` chỉ tra danh sách này sau khi đi hết chuỗi `scope->outer`.",
    ref: "Bài 10 tr.12, 14; Semantics 2–4"
  }, {
    id: "ch10-q12", type: "table", level: 2, mode: "text", tags: ["bieu-thuc-kieu"],
    stem: "Viết biểu thức kiểu cho 4 ví dụ trên slide (tr.21–22) theo **mã ASCII viết liền không dấu cách** (kiểu `integer` viết là `int`):\n- Mảng `n` phần tử: `array(1..n,kiểu)`\n- Con trỏ: `pointer(kiểu)`\n- Hàm: `tham_số_1*tham_số_2->kiểu_trả_về`\n- Bản ghi: `((trường_1*kiểu_1)*(trường_2*kiểu_2))`",
    corner: "Cấu trúc trên slide", cols: ["Biểu thức kiểu"],
    rows: [
      "array [10] of integer",
      "Con trỏ tới char",
      "Hàm C: int f(char a, char b)",
      "Bản ghi: struct { double r; int i; }"
    ],
    answer: {
      "0|0": "array(1..10,int)",
      "1|0": "pointer(char)",
      "2|0": "char*char->int",
      "3|0": "((r*double)*(i*int))"
    },
    explanation: "Theo tr.21–22: `array [10] of integer` → `array(1..10,int)`; con trỏ tới `char` → `pointer(char)`; hàm `int f(char a, char b)` trên slide viết `char × char : int` (mã chuẩn `char*char->int`); bản ghi viết `((r × double) × (i × int))`.",
    ref: "Bài 10 tr.21–22"
  }, {
    id: "ch10-q13", type: "multi", level: 2, partial: true, tags: ["thuoc-tinh-tong-hop-ke-thua", "dinh-nghia-tua-cu-phap"],
    stem: "Xét hai SDD ví dụ trên slide (tr.27 và tr.30): biểu thức số học (`E → E₁ + T`, `F → num`) và khai báo danh sách biến (`D → T L`, `L → L₁ , id`). Chọn **tất cả** các khẳng định đúng về phân loại thuộc tính.",
    images: ["ch10-sdd-bt", "ch10-sdd-kb"],
    options: [
      { id: "a", text: "`E.val` và `T.type` đều là **thuộc tính tổng hợp**", why: "Đúng: chúng được tính hoàn toàn từ giá trị các nút con (`E₁.val`, `T.val`, lá `int`/`float`)." },
      { id: "b", text: "`L.in` trong `D → T L` (`L.in = T.type`) là **thuộc tính kế thừa** từ nút anh em `T`", why: "Đúng: giá trị `T.type` truyền ngang sang cho anh em `L`." },
      { id: "c", text: "`L₁.in` trong `L → L₁ , id` (`L₁.in = L.in`) là **thuộc tính kế thừa** từ nút cha `L`", why: "Đúng: giá trị từ nút cha `L` truyền xuống cho nút con `L₁`." },
      { id: "d", text: "`num.lexval` là thuộc tính do bộ kiểm tra kiểu tự sinh ra khi duyệt từ gốc xuống", why: "Sai: slide tr.27 ghi rõ `num.lexval` là thuộc tính tổng hợp do **bộ phân tích từ vựng** (scanner) đưa ra." },
      { id: "e", text: "`L.in` là thuộc tính tổng hợp vì nó xuất hiện ở vế phải quy tắc `addtype(id.entry, L.in)`", why: "Sai: `L.in` được truyền từ trên/anh em xuống cho `L`, nên là thuộc tính kế thừa." }
    ],
    answer: ["a", "b", "c"],
    explanation: "`E.val`, `T.type` và `num.lexval` (do scanner cấp) là thuộc tính tổng hợp; còn `L.in` và `L₁.in` đều là thuộc tính kế thừa (nhận từ nút anh em `T` và truyền xuống từ nút cha `L`).",
    ref: "Bài 10 tr.25–30"
  }, {
    id: "ch10-q14", type: "single", level: 2, tags: ["cay-chu-giai", "thuoc-tinh-tong-hop-ke-thua"],
    stem: "Trên cây phân tích cú pháp có chú giải cho khai báo `float x, y, z` (theo SDD tr.30–31 với `D → T L`, `L → L₁ , id | id`), câu lệnh `addtype` nào gắn với nút `L` **thấp nhất** (ứng với `L → id`) và kiểu được truyền tới đó bằng cách nào?",
    images: ["ch10-sdd-kb"],
    answerImages: ["ch10-cay"],
    options: [
      { id: "a", text: "`addtype(id₁, float)`; kiểu `float` đi từ `T.type` sang `L.in` ở đỉnh rồi truyền xuống qua 2 tầng `L₁.in = L.in`", why: "Đúng theo cây chú giải trang 31: `id₃` nằm ở nút `L` trên cùng, `id₂` ở giữa, và `id₁` (`x`) ở nút `L` thấp nhất." },
      { id: "b", text: "`addtype(id₃, float)`; kiểu đi từ `id₁` tổng hợp ngược lên `T.type`", why: "Sai: `L.in` là thuộc tính kế thừa truyền **từ trên xuống**, không phải tổng hợp từ `id₁` lên." },
      { id: "c", text: "`addtype(id₁, float)`; chỉ gọi một lần ở nút `L` thấp nhất cho cả 3 biến", why: "Sai: mỗi sản xuất `L → L₁ , id` đều gọi `addtype` cho `id` ở nút đó, nên có 3 lần gọi cho `id₃`, `id₂`, `id₁`." },
      { id: "d", text: "`addtype(id₂, float)`; nút `L → id` không cần gọi `addtype`", why: "Sai: sản xuất `L → id` có quy tắc `addtype(id.entry, L.in)` (tr.30)." }
    ],
    answer: ["a"],
    explanation: "Do `L → L₁ , id` đệ quy trái nên trên cây chú giải tr.31, `id₃` (`z`) là con phải của `L` trên cùng, `id₂` (`y`) ở giữa, còn `id₁` (`x`) nằm dưới `L → id` thấp nhất. Thuộc tính `in = float` từ `T.type` truyền xuống qua từng mức `L` đến tận `id₁`.",
    ref: "Bài 10 tr.30–31"
  }, {
    id: "ch10-q15", type: "single", level: 2, tags: ["kiem-tra-kieu"],
    stem: "Theo quy tắc ngữ nghĩa trang 34 cho phép truy cập mảng `E → E₁[E₂]`, điều kiện nào phải thỏa và kiểu `E.type` thu được là gì?",
    answerImages: ["ch10-tr34"],
    options: [
      { id: "a", text: "`E₂.type = int` và `E₁.type = array(s, t)` ⇒ `E.type := t` (ngược lại là `type_error`)", why: "Đúng: biểu thức chỉ số `E₂` phải là `int`, mảng `E₁` có phần tử kiểu `t`, kết quả là kiểu phần tử `t`." },
      { id: "b", text: "`E₁.type = int` và `E₂.type = array(s, t)` ⇒ `E.type := t`", why: "Sai: đảo ngược vai trò `E₁` (mảng) và `E₂` (chỉ số)." },
      { id: "c", text: "`E₂.type = int` và `E₁.type = array(s, t)` ⇒ `E.type := array(s, t)`", why: "Sai: truy cập một phần tử mảng trả về kiểu phần tử `t`, không phải cả kiểu mảng `array(s, t)`." },
      { id: "d", text: "`E₂.type = char` và `E₁.type = pointer(t)` ⇒ `E.type := t`", why: "Sai: `pointer(t)` dùng cho phép giải tham chiếu `E₁↑`, không phải `E₁[E₂]`." }
    ],
    answer: ["a"],
    explanation: "Trang 34: `E → E₁[E₂]` có `E.type := if E₂.type = int and E₁.type = array(s, t) then t else type_error`.",
    ref: "Bài 10 tr.34"
  }, {
    id: "ch10-q16", type: "single", level: 2, tags: ["chuyen-doi-kieu"],
    stem: "Với phép cộng `x + i` trong đó `x` kiểu `real` và `i` kiểu `int` (tr.50–51), vì sao trình biên dịch phải chuyển đổi kiểu và kết quả `E.type` là gì?",
    options: [
      { id: "a", text: "Vì lệnh máy cộng số nguyên và số thực khác nhau nên phải quy đổi `i` sang `real`; kết quả `E.type = real`", why: "Đúng theo trang 50–51." },
      { id: "b", text: "Phải cắt phần thập phân của `x` về `int` để khớp `i`; kết quả `E.type = int`", why: "Sai: quy tắc tr.51 mở rộng `int` lên `real` để tránh mất độ chính xác." },
      { id: "c", text: "Theo quy tắc tr.51, trộn `real` và `int` luôn sinh `type_error`", why: "Sai: bảng quy tắc tr.51 trả về `real` cho cả hai trường hợp `int op real` và `real op int`." },
      { id: "d", text: "Giữ nguyên `x` là `real` và `i` là `int`, CPU tự dùng chung một lệnh máy cho cả hai", why: "Sai: trang 50 nêu rõ phép cộng cho `real` và `int` có mã lệnh máy khác nhau." }
    ],
    answer: ["a"],
    explanation: "Trang 50–51: phép cộng `real` và `int` dùng lệnh máy khác nhau, nên bộ quy tắc chuyển đổi kiểu quy đổi toán hạng `int` về `real` và cho kết quả `E.type := real`.",
    ref: "Bài 10 tr.50–51"
  }, {
    id: "ch10-q17", type: "single", level: 2, tags: ["kpl-typecheck", "kiem-tra-kieu"],
    stem: "Theo đặc tả kiểm tra kiểu KPL (tr.40 và tr.43), phát biểu nào **đúng** về `<Expression>` và điều kiện của lệnh `IF` / `WHILE`?",
    options: [
      { id: "a", text: "Biểu thức `'A'` (1 factor, 0 toán tử) có kiểu `CHAR`; biểu thức `'A' + 1` sai vì có toán tử nên mọi factor phải là `INTEGER`; điều kiện `IF`/`WHILE` kiểm hai vế phép so sánh cùng kiểu cơ sở", why: "Đúng: khớp tr.40 (expression) và tr.43 (condition)." },
      { id: "b", text: "Mọi `<Expression>` trong KPL luôn trả về `INTEGER`; điều kiện `IF` phải có kiểu `BOOLEAN`", why: "Sai cả hai vế: KPL không có kiểu `BOOLEAN` và một biểu thức 1 factor như `'A'` hoặc biến mảng vẫn giữ nguyên kiểu của factor đó." },
      { id: "c", text: "Trong `'A' + 1`, KPL lấy kiểu của factor đầu tiên làm kết quả nên hợp lệ và có kiểu `CHAR`", why: "Sai: gạch đầu dòng thứ 2 ở tr.40 quy định nếu có dấu phép toán thì factor đầu **bắt buộc** phải là nguyên." },
      { id: "d", text: "Điều kiện `IF` của KPL cho phép so sánh hai biến mảng bằng `=` nếu cùng kích thước", why: "Sai: tr.43 và hàm `compileCondition` (`checkBasicType`) chỉ cho phép so sánh hai biểu thức cùng **kiểu cơ sở** (`INT` hoặc `CHAR`)." }
    ],
    answer: ["a"],
    explanation: "Trang 40: nếu không có toán tử, biểu thức mang kiểu factor đầu (nên `'A'` có kiểu `CHAR`); nếu có ≥ 1 toán tử, mọi factor đều phải là `INTEGER`. Trang 43: KPL chỉ có điều kiện dạng biểu thức quan hệ so sánh hai vế cùng kiểu cơ sở.",
    ref: "Bài 10 tr.40, 43"
  }, {
    id: "ch10-q18", type: "single", level: 2, tags: ["kpl-typecheck", "tham-tri-tham-bien"],
    stem: "Trong đoạn code kiểm tra số lượng tham số thực sự của `<Arguments>` (tr.47), con trỏ `node` duyệt lần lượt `paramList`. Hai kiểm tra `if (node == NULL) error(...);` (trước khi dịch mỗi đối số) và `if (node != NULL) error(...);` (sau khi kết thúc vòng lặp dấu `,`) lần lượt bắt lỗi gì?",
    lookup: ["ch10-tr47"],
    options: [
      { id: "a", text: "`node == NULL` bắt lỗi **thừa** tham số thực sự (đối số nhiều hơn tham số hình thức); `node != NULL` bắt lỗi **thiếu** tham số thực sự", why: "Đúng: `node` đã chạy hết danh sách hình thức mà vẫn còn đối số thực sự ⇒ thừa; đọc hết đối số thực sự mà `node` chưa tới `NULL` ⇒ thiếu." },
      { id: "b", text: "`node == NULL` bắt lỗi **thiếu** tham số thực sự; `node != NULL` bắt lỗi **thừa** tham số thực sự", why: "Sai: đảo ngược ý nghĩa hai kiểm tra." },
      { id: "c", text: "Cả hai kiểm tra đều dùng để bắt lỗi không khớp kiểu giữa đối số và tham số", why: "Sai: kiểm tra kiểu nằm trong `compileArgument(node->object)`, còn hai lệnh này chỉ kiểm tra **số lượng**." },
      { id: "d", text: "`node != NULL` bắt lỗi truyền biểu thức vào tham biến `VAR`", why: "Sai: lỗi tham biến kiểm tra ở `compileArgument`, không phải sau vòng lặp `compileArguments`." }
    ],
    answer: ["a"],
    explanation: "Mỗi khi đọc một đối số thực sự, chương trình cần 1 `node` tương ứng rồi dịch `node = node->next`. Nếu còn đối số thực sự mà `node == NULL` tức là truyền **thừa**; nếu đọc xong các đối số thực sự mà `node != NULL` tức là truyền **thiếu** (kể cả ở nhánh `ε` khi không truyền đối số nào).",
    ref: "Bài 10 tr.47"
  },

  /* ======================= MỨC 3 – VẬN DỤNG (12) ======================= */
  {
    id: "ch10-q19", type: "table", level: 3, mode: "text", tags: ["pham-vi-tinh-dong"],
    stem: "Cho chương trình theo cú pháp C sau (không có trong slide):\n```c\nint x = 10, y = 3;\nint g(int z) { return x * z + y; }\nint h() { int x = 2; return g(4); }\nint k() { int y = 10; return h(); }\n```\nĐiền giá trị trả về (số nguyên) của các lời gọi ở `main()` dưới **phạm vi tĩnh** và **phạm vi động**.",
    corner: "Lời gọi", cols: ["Phạm vi tĩnh", "Phạm vi động"],
    rows: ["g(2)", "h()", "k()"],
    answer: {
      "0|0": "23", "0|1": "23",
      "1|0": "43", "1|1": "11",
      "2|0": "43", "2|1": "18"
    },
    explanation: "- **Phạm vi tĩnh:** `g` luôn dùng `x = 10, y = 3` toàn cục ⇒ `g(2) = 10*2 + 3 = 23`; `h()` và `k()` đều gọi tới `g(4)` nên `10*4 + 3 = 43`.\n- **Phạm vi động:**\n  - `g(2)`: stack chỉ có toàn cục ⇒ `10*2 + 3 = 23`.\n  - `h()`: stack `global → h(x=2) → g(z=4)` ⇒ `x = 2` (từ `h`), `y = 3` (từ `global`) ⇒ `2*4 + 3 = 11`.\n  - `k()`: stack `global → k(y=10) → h(x=2) → g(z=4)` ⇒ `x = 2` (từ `h`), `y = 10` (từ `k`) ⇒ `2*4 + 10 = 18`.",
    ref: "Bài 10 tr.6–7"
  }, {
    id: "ch10-q20", type: "table", level: 3, mode: "text", tags: ["bang-ky-hieu", "kpl-symtab", "cau-truc-khoi"],
    stem: "Cho chương trình KPL mới với 3 cấp phạm vi lồng nhau:\n```pascal\nPROGRAM Matrix;\n  CONST N = 5;\n  TYPE Row = ARRAY (. 5 .) OF INTEGER;\n  VAR a : Row; k : INTEGER;\n  PROCEDURE Init(VAR a : INTEGER; v : INTEGER);\n    VAR i : INTEGER;\n    FUNCTION Clamp(v : INTEGER) : INTEGER;\n      VAR k : INTEGER;\n      BEGIN (* điểm (1) *) END;\n    BEGIN END;\nBEGIN END.\n```\nTại **điểm (1)** trong thân hàm `Clamp`, `lookupObject` sẽ tìm thấy các định danh dưới đây ở phạm vi nào? Điền mã: `CLAMP`, `INIT`, `MATRIX`, `GLOBAL`.\n\nTrong KPL, `(.` và `.)` là hai token bao kích thước hoặc chỉ số mảng, như `[` và `]` trong C.",
    corner: "Định danh", cols: ["Phạm vi tìm thấy"],
    rows: ["k", "v", "a", "N", "WRITEI"],
    answer: {
      "0|0": "CLAMP",
      "1|0": "CLAMP",
      "2|0": "INIT",
      "3|0": "MATRIX",
      "4|0": "GLOBAL"
    },
    explanation: "Tại thân `Clamp`, chuỗi `outer` đi từ `Clamp → Init → Matrix → globalObjectList`:\n- `k` gặp ngay biến cục bộ `k` trong `Clamp` (che khuất `Matrix.k`).\n- `v` gặp ngay tham số `v` của `Clamp` (che khuất `Init.v`).\n- `a` không có ở `Clamp`, ra `Init` gặp tham số `VAR a` (che khuất `Matrix.a`).\n- `N` đi qua `Clamp`, `Init` tới `Matrix` thì thấy `CONST N`.\n- `WRITEI` đi hết chuỗi `outer` tới `globalObjectList` (`GLOBAL`).",
    ref: "Bài 10 tr.10–14; Semantics 2–4"
  }, {
    id: "ch10-q21", type: "multi", level: 3, partial: true, tags: ["kpl-symtab", "cau-truc-khoi"],
    stem: "Xét 5 đoạn khai báo KPL sau. Những đoạn nào **bị báo lỗi `ERR_DUPLICATE_IDENT`**?\n\nQuy tắc của bộ kiểm tra KPL (`Semantics 3–4`):\n- Mỗi khi khai báo một tên, `checkFreshIdent` chỉ tìm tên trùng trong **phạm vi hiện hành**, không tìm ở phạm vi bao ngoài.\n- Tên hàm, thủ tục thuộc phạm vi chứa khai báo đó. Tham số và các khai báo trong thân thuộc phạm vi riêng của hàm, thủ tục.",
    options: [
      { id: "a", text: "`CONST m = 1; VAR m : INTEGER;` trong cùng một khối", why: "Đúng (bị lỗi): cùng một `currentScope->objList` không được có hai đối tượng trùng tên dù khác loại (`CONST` vs `VAR`)." },
      { id: "b", text: "`FUNCTION F(x : INTEGER) : INTEGER; VAR x : INTEGER; BEGIN ... END;`", why: "Đúng (bị lỗi): tham số `x` và biến cục bộ `x` được khai báo vào cùng một `Scope` của hàm `F`." },
      { id: "c", text: "`VAR x : INTEGER;` ở `PROGRAM`, và `VAR x : CHAR;` bên trong `PROCEDURE P`", why: "Không lỗi: `checkFreshIdent` chỉ kiểm trong `currentScope->objList`, nên khai báo trong `P` che khuất hợp lệ biến ngoài." },
      { id: "d", text: "Hai thủ tục cùng tên `PROCEDURE P; ...` và `PROCEDURE P; ...` khai báo ngang cấp trong cùng khối", why: "Đúng (bị lỗi): cả hai đều gọi `declareObject` vào cùng phạm vi cha." },
      { id: "e", text: "`FUNCTION F(F : INTEGER) : INTEGER; BEGIN ... END;` (tham số trùng tên chính hàm bao ngoài)", why: "Không bị `ERR_DUPLICATE_IDENT`: `F` hàm được khai báo ở phạm vi cha **trước** `enterBlock`, còn tham số `F` kiểm trùng trong phạm vi con của `F` đang rỗng!" }
    ],
    answer: ["a", "b", "d"],
    explanation: "`checkFreshIdent(name)` chỉ tìm trong `symtab->currentScope->objList`:\n- Cùng khối có `CONST m` và `VAR m`, hoặc hai `PROCEDURE P` → trùng.\n- Tham số và `VAR` cục bộ của cùng hàm `F` nằm chung `funcAttrs->scope` → trùng.\n- Ngược lại, `x` trong `PROCEDURE P` khác khối với `x` của `PROGRAM` (che khuất hợp lệ), và hàm `F` (scope cha) khác khối với tham số `F` (scope con).",
    ref: "Bài 10 tr.8, 13–14; Semantics 3 & 4"
  }, {
    id: "ch10-q22", type: "cloze", level: 3, tags: ["kpl-symtab", "bang-ky-hieu"],
    stem: "Hoàn thành cặp hàm tra cứu và kiểm tra trùng tên định danh trong bảng ký hiệu KPL (trích từ `Semantics 3 & 4`).",
    code: `Object* lookupObject(char *name) {
  Scope* scope = symtab->currentScope;
  Object* obj;
  while (scope != NULL) {
    obj = findObject({{b1}}, name);
    if (obj != NULL) return obj;
    scope = {{b2}};
  }
  obj = findObject({{b3}}, name);
  if (obj != NULL) return obj;
  return NULL;
}

void checkFreshIdent(char *name) {
  if ({{b4}} != NULL)
    error(ERR_DUPLICATE_IDENT, currentToken->lineNo, currentToken->colNo);
}`,
    blanks: [
      { id: "b1", choices: ["scope->objList", "symtab->globalObjectList", "scope->owner->name"], answer: "scope->objList" },
      { id: "b2", choices: ["scope->outer", "scope->owner", "symtab->currentScope"], answer: "scope->outer" },
      { id: "b3", choices: ["symtab->globalObjectList", "symtab->program->progAttrs->scope->objList", "scope->objList"], answer: "symtab->globalObjectList" },
      { id: "b4", choices: ["findObject(symtab->currentScope->objList, name)", "lookupObject(name)", "findObject(symtab->globalObjectList, name)"], answer: "findObject(symtab->currentScope->objList, name)" }
    ],
    explanation: "- `lookupObject` duyệt từng `scope->objList` đi ngược ra ngoài qua `scope->outer`, cuối cùng mới tìm ở `symtab->globalObjectList`.\n- `checkFreshIdent` chỉ được kiểm tra bằng `findObject(symtab->currentScope->objList, name)` — nếu dùng `lookupObject(name)` thì sẽ cấm cả việc che khuất tên từ phạm vi ngoài.",
    ref: "Bài 10 tr.13–14; Semantics 3 & 4"
  }, {
    id: "ch10-q23", type: "multi", level: 3, partial: true, tags: ["tuong-duong-kieu", "bieu-thuc-kieu"],
    stem: "Áp dụng hàm `sequiv(s, t)` (tr.49), chọn **tất cả** các cặp biểu thức kiểu mà `sequiv` trả về **`true`**.",
    lookup: ["ch10-sequiv"],
    options: [
      { id: "a", text: "`array(1..10, pointer(int))` và `array(1..10, pointer(int))`", why: "Đúng: cùng cấu tử `array`, cùng miền chỉ số `1..10`, kiểu phần tử đều là `pointer(int)` tương đương." },
      { id: "b", text: "`(int × char) → pointer(int)` và `(int × char) → pointer(int)`", why: "Đúng: miền xác định `int × char` khớp từng thành phần và miền giá trị `pointer(int)` tương đương." },
      { id: "c", text: "`array(1..5, int)` và `array(1..10, int)`", why: "Sai: miền chỉ số `1..5` khác `1..10` nên `sequiv(s₁, t₁)` trả về `false`." },
      { id: "d", text: "`array(1..5, array(1..10, char))` và `array(1..10, array(1..5, char))`", why: "Sai: mảng `5 × 10` khác mảng `10 × 5` ở ngay miền chỉ số chiều ngoài cùng." },
      { id: "e", text: "`(int × char) → int` và `(char × int) → int`", why: "Sai: tích Descartes có thứ tự, `sequiv(int, char)` trả về `false`." }
    ],
    answer: ["a", "b"],
    explanation: "`sequiv(s, t)` so sánh đệ quy cả cấu tử lẫn thứ tự và miền chỉ số của mọi thành phần: chỉ `(a)` và `(b)` khớp hoàn toàn.",
    ref: "Bài 10 tr.21–22, 49"
  }, {
    id: "ch10-q24", type: "single", level: 3, tags: ["dinh-nghia-tua-cu-phap", "cay-chu-giai"],
    stem: "Cho SDD với thuộc tính tổng hợp `val` (tương tự tr.27 nhưng đổi sang phép trừ `-` và chia nguyên `div`):\n```\nE → E₁ - T    { E.val = E₁.val - T.val }\nE → T         { E.val = T.val }\nT → T₁ div F  { T.val = T₁.val div F.val }\nT → F         { T.val = F.val }\nF → ( E )     { F.val = E.val }\nF → num       { F.val = num.lexval }\n```\nTrên cây phân tích cú pháp có chú giải cho xâu `20 - 14 div (5 - 2)`, giá trị `E.val` tại nút gốc bằng bao nhiêu?",
    options: [
      { id: "a", text: "`16`", why: "Đúng: `(5 - 2)` cho `E.val = 3`; `14 div 3 = 4`; và `20 - 4 = 16`." },
      { id: "b", text: "`2`", why: "Sai: bạn đã tính từ trái sang phải `(20 - 14) div (5 - 2) = 6 div 3 = 2`, sai vì `div` ở tầng `T` ưu tiên cao hơn `-` ở tầng `E`." },
      { id: "c", text: "`15`", why: "Sai: chia nguyên `14 div 3 = 4`, không phải làm tròn lên `5`." },
      { id: "d", text: "`18`", why: "Sai: có thể đã tính `20 - (14 div 5) = 20 - 2` bỏ qua ngoặc `(5 - 2)`." }
    ],
    answer: ["a"],
    explanation: "Tính từ dưới lên: trong ngoặc `5 - 2` cho `F.val = 3`; ở tầng `T`, `14 div 3 = 4`; lên gốc `E`, `20 - 4 = 16`.",
    ref: "Bài 10 tr.27–29"
  }, {
    id: "ch10-q25", type: "table", level: 3, mode: "text", tags: ["kiem-tra-kieu", "chuyen-doi-kieu"],
    stem: "Dùng mô hình kiểm tra kiểu & ép kiểu (tr.32, 34, 51) với các khai báo mới:\n```\np : array[10] of ↑ array[5] of int\nk : int\nc : char\n```\nXác định `.type` cho 4 biểu thức dưới đây bằng mã ngắn: `int`, `real`, `ptr_arr` (tức `pointer(array(1..5, int))`), `arr_int` (tức `array(1..5, int)`), `err` (tức `type_error`).",
    lookup: ["ch10-tr32", "ch10-tr34", "ch10-tr51"],
    corner: "Biểu thức", cols: ["Kiểu (.type)"],
    rows: [
      "p[k]",
      "p[k]↑[2] mod k",
      "p[c]↑[2]",
      "p[k]↑[2] + 3.5"
    ],
    answer: {
      "0|0": "ptr_arr",
      "1|0": "int",
      "2|0": "err",
      "3|0": "real"
    },
    explanation: "- `p` có kiểu `array(1..10, pointer(array(1..5, int)))`, `k` kiểu `int` ⇒ `p[k]` có kiểu phần tử `pointer(array(1..5, int))` (`ptr_arr`).\n- `p[k]↑` giải tham chiếu ra `array(1..5, int)`, lấy `[2]` ra `int`, rồi `int mod int` ⇒ `int`.\n- `p[c]`: chỉ số `c` có kiểu `char ≠ int` ⇒ `type_error` (`err`) lan truyền lên cả biểu thức.\n- `p[k]↑[2] + 3.5`: `int + real` theo quy tắc ép kiểu tr.51 ⇒ `real`.",
    ref: "Bài 10 tr.32, 34, 51"
  }, {
    id: "ch10-q26", type: "order", level: 3, tags: ["kpl-symtab", "kpl-typecheck"],
    stem: "Sắp xếp **7 bước** trong hàm `compileFuncDecl` của KPL theo đúng thứ tự thực hiện (chú ý thứ tự `declareObject` và `enterBlock`!).",
    items: [
      { id: "s1", text: "Đọc `FUNCTION` và tên hàm `TK_IDENT`, gọi `checkFreshIdent`" },
      { id: "s2", text: "Tạo `funcObj = createFunctionObject(...)`" },
      { id: "s3", text: "Gọi `declareObject(funcObj)` vào phạm vi hiện hành (phạm vi cha)" },
      { id: "s4", text: "Gọi `enterBlock(funcObj->funcAttrs->scope)`" },
      { id: "s5", text: "Dịch `compileParams()`, `compileBasicType()` và gán `returnType`" },
      { id: "s6", text: "Dịch thân hàm `compileBlock()`" },
      { id: "s7", text: "Gọi `exitBlock()` để trở về phạm vi cha" }
    ],
    answerOrder: ["s1", "s2", "s3", "s4", "s5", "s6", "s7"],
    explanation: "Phải `declareObject(funcObj)` vào phạm vi cha **trước** khi `enterBlock` chuyển vào phạm vi con của hàm (đồng thời cho phép gọi đệ quy trong thân hàm); sau khi dịch tham số, kiểu trả về và thân khối mới gọi `exitBlock()`.",
    ref: "Bài 10 tr.13, 45–46; Semantics 2–4"
  }, {
    id: "ch10-q27", type: "cloze", level: 3, tags: ["kpl-symtab", "kpl-typecheck"],
    stem: "Hoàn thành hàm `checkDeclaredLValueIdent` kiểm tra định danh đứng bên trái phép gán `:=` (trích từ `Semantics 3 & 4`).",
    code: `Object* checkDeclaredLValueIdent(char* name) {
  Object* obj = {{b1}};
  if (obj == NULL)
    error(ERR_UNDECLARED_IDENT, currentToken->lineNo, currentToken->colNo);
  switch (obj->kind) {
    case OBJ_VARIABLE:
    case {{b2}}:
      break;
    case OBJ_FUNCTION:
      if (obj != {{b3}})
        error(ERR_INVALID_IDENT, currentToken->lineNo, currentToken->colNo);
      break;
    default:
      error({{b4}}, currentToken->lineNo, currentToken->colNo);
  }
  return obj;
}`,
    blanks: [
      { id: "b1", choices: ["lookupObject(name)", "findObject(symtab->currentScope->objList, name)", "checkFreshIdent(name)"], answer: "lookupObject(name)" },
      { id: "b2", choices: ["OBJ_PARAMETER", "OBJ_CONSTANT", "OBJ_PROCEDURE"], answer: "OBJ_PARAMETER" },
      { id: "b3", choices: ["symtab->currentScope->owner", "symtab->program", "symtab->currentScope->outer->owner"], answer: "symtab->currentScope->owner" },
      { id: "b4", choices: ["ERR_INVALID_IDENT", "ERR_DUPLICATE_IDENT", "ERR_TYPE_INCONSISTENCY"], answer: "ERR_INVALID_IDENT" }
    ],
    explanation: "- Định danh vế trái có thể khai báo ở phạm vi ngoài nên phải tra bằng `lookupObject(name)`.\n- Ba loại được phép gán: biến (`OBJ_VARIABLE`), tham số (`OBJ_PARAMETER`), và tên hàm (`OBJ_FUNCTION`) nhưng chỉ khi đó chính là hàm đang dịch (`obj == symtab->currentScope->owner`).\n- Hằng, kiểu, thủ tục hay tên hàm khác rơi vào nhánh lỗi `ERR_INVALID_IDENT`.",
    ref: "Bài 10 tr.8, 42; Semantics 3 & 4"
  }, {
    id: "ch10-q28", type: "cloze", level: 3, tags: ["kpl-typecheck"],
    stem: "Hoàn thành hàm `compileIndexes` xử lý truy cập mảng một hoặc nhiều chiều trong KPL (trích từ `Semantics 4`, tr.39).",
    code: `Type* compileIndexes(Type* arrayType) {
  Type* type = arrayType;
  Type* indexType;
  while (lookAhead->tokenType == {{b1}}) {
    eat(SB_LSEL);
    indexType = compileExpression();
    {{b2}};
    {{b3}};
    type = {{b4}};
    eat(SB_RSEL);
  }
  return type;
}`,
    blanks: [
      { id: "b1", choices: ["SB_LSEL", "SB_LPAR", "KW_ARRAY"], answer: "SB_LSEL" },
      { id: "b2", choices: ["checkIntType(indexType)", "checkBasicType(indexType)", "checkArrayType(indexType)"], answer: "checkIntType(indexType)" },
      { id: "b3", choices: ["checkArrayType(type)", "checkIntType(type)", "checkTypeEquality(type, indexType)"], answer: "checkArrayType(type)" },
      { id: "b4", choices: ["type->elementType", "arrayType->elementType", "indexType"], answer: "type->elementType" }
    ],
    explanation: "- KPL dùng cặp dấu `(.` (`SB_LSEL`) và `.)` (`SB_RSEL`) cho chỉ số mảng.\n- Biểu thức chỉ số phải là `TP_INT` (`checkIntType(indexType)`), đồng thời `type` hiện tại phải là `TP_ARRAY` (`checkArrayType(type)`) trước khi tiến vào `type = type->elementType`.\n- Phải dùng `type->elementType` (chứ không phải `arrayType->elementType`) để xử lý đúng mảng nhiều chiều.",
    ref: "Bài 10 tr.18, 34, 39; Semantics 4"
  }, {
    id: "ch10-q29", type: "cloze", level: 3, tags: ["kpl-typecheck", "tham-tri-tham-bien"],
    stem: "Hoàn thành hàm `compileArgument` kiểm tra tương ứng giữa tham số hình thức và đối số thực sự trong KPL (trích từ `Semantics 4`, tr.48).",
    code: `void compileArgument(Object* param) {
  Type* type;
  if (param->paramAttrs->kind == {{b1}}) {
    type = {{b2}};
  } else {
    if (lookAhead->tokenType != TK_IDENT)
      error(ERR_TYPE_INCONSISTENCY, lookAhead->lineNo, lookAhead->colNo);
    type = {{b3}};
  }
  {{b4}}(type, param->paramAttrs->type);
}`,
    blanks: [
      { id: "b1", choices: ["PARAM_VALUE", "PARAM_REFERENCE", "OBJ_PARAMETER"], answer: "PARAM_VALUE" },
      { id: "b2", choices: ["compileExpression()", "compileLValue()", "compileBasicType()"], answer: "compileExpression()" },
      { id: "b3", choices: ["compileLValue()", "compileExpression()", "compileFactor()"], answer: "compileLValue()" },
      { id: "b4", choices: ["checkTypeEquality", "compareType", "checkBasicType"], answer: "checkTypeEquality" }
    ],
    explanation: "- Tham trị (`PARAM_VALUE`) cho phép truyền mọi `<Expression>` (`compileExpression()`).\n- Tham biến (`PARAM_REFERENCE`, có `VAR`) bắt buộc đối số thực sự phải là một L-value (`compileLValue()`, mở đầu bằng `TK_IDENT`).\n- Cuối cùng gọi `checkTypeEquality(type, param->paramAttrs->type)` (khác với `compareType` chỉ trả về `0/1` mà không tự báo lỗi).",
    ref: "Bài 10 tr.45, 48; Semantics 4"
  }, {
    id: "ch10-q30", type: "table", level: 3, mode: "text", tags: ["kpl-typecheck", "kpl-symtab"],
    stem: "Xét đoạn chương trình KPL mới sau đây (giả sử ngữ pháp cú pháp hợp lệ):\n```pascal\nPROGRAM CheckErr;\nCONST C = 10;\nVAR x : INTEGER; ch : CHAR;\nPROCEDURE P(a : INTEGER);\n  VAR a : CHAR;\nBEGIN END;\nBEGIN\n  C := 5;\n  CALL P;\n  IF ch = x THEN x := 1\nEND.\n```\nXác định mã lỗi của KPL ở 4 vị trí được nêu. Điền mã: `DUP` (`ERR_DUPLICATE_IDENT`), `INV_LVAL` (`ERR_INVALID_IDENT`), `ARG_INC` (`ERR_PARAMETERS_ARGUMENTS_INCONSISTENCY`), `TYPE_INC` (`ERR_TYPE_INCONSISTENCY`).",
    corner: "Dòng code", cols: ["Mã lỗi"],
    rows: [
      "VAR a : CHAR; (trong P(a : INTEGER))",
      "C := 5;",
      "CALL P;",
      "IF ch = x THEN ..."
    ],
    answer: {
      "0|0": "DUP",
      "1|0": "INV_LVAL",
      "2|0": "ARG_INC",
      "3|0": "TYPE_INC"
    },
    explanation: "- `VAR a : CHAR;` trùng với tham số `a` trong cùng phạm vi `P` ⇒ `ERR_DUPLICATE_IDENT` (`DUP`).\n- `C := 5`: `C` là hằng (`OBJ_CONSTANT`) nên `checkDeclaredLValueIdent` báo `ERR_INVALID_IDENT` (`INV_LVAL`).\n- `CALL P;`: thủ tục `P` có 1 tham số nhưng gọi ở nhánh `ε` (0 đối số) ⇒ `ERR_PARAMETERS_ARGUMENTS_INCONSISTENCY` (`ARG_INC`).\n- `IF ch = x`: `ch` kiểu `CHAR`, `x` kiểu `INTEGER` ⇒ `checkTypeEquality` báo `ERR_TYPE_INCONSISTENCY` (`TYPE_INC`).",
    ref: "Bài 10 tr.38–48; Semantics 4"
  },

  /* ======================= MỨC 4 – VẬN DỤNG CAO (6) ======================= */
  {
    id: "ch10-q31", type: "scenario", level: 4, tags: ["kpl-symtab", "kpl-typecheck", "cau-truc-khoi"],
    stem: "Phân tích tương tác giữa phạm vi lồng nhau và `checkDeclaredLValueIdent` / `lookupObject` trong KPL trên đoạn code mới:\n```pascal\nPROGRAM ScopeTrap;\nFUNCTION Outer(n : INTEGER) : INTEGER;\n  FUNCTION Inner(k : INTEGER) : INTEGER;\n  BEGIN\n    Outer := k + 1;   (* (1) *)\n    Inner := k * 2\n  END;\n  PROCEDURE Helper(Helper : INTEGER);\n  BEGIN\n    IF Helper > 0 THEN CALL Helper(Helper - 1)  (* (2) *)\n  END;\nBEGIN\n  Outer := Inner(n)\nEND;\nBEGIN END.\n```",
    parts: [{
      type: "single",
      stem: "Tại lệnh **(1)** (`Outer := k + 1;`) bên trong thân `Inner`, bộ phân tích ngữ nghĩa KPL xử lý thế nào?",
      options: [
        { id: "a", text: "Báo lỗi `ERR_INVALID_IDENT`: tìm thấy `Outer` là `OBJ_FUNCTION`, nhưng `symtab->currentScope->owner` đang là `Inner ≠ Outer`", why: "Đúng: KPL chỉ cho phép gán giá trị trả về cho **chính hàm hiện hành** đang chứa câu lệnh đó." },
        { id: "b", text: "Hợp lệ vì `Outer` là hàm bao ngoài của `Inner` nên `Inner` có quyền gán giá trị trả về cho `Outer`", why: "Sai: câu `if (obj != symtab->currentScope->owner)` ở `checkDeclaredLValueIdent` bắt buộc phải trùng đúng `owner` của phạm vi hiện tại." },
        { id: "c", text: "Báo lỗi `ERR_UNDECLARED_IDENT` vì `Inner` không nhìn thấy `Outer`", why: "Sai: `lookupObject(\"Outer\")` vẫn tìm thấy `Outer` trong phạm vi `ScopeTrap`, nhưng loại `OBJ_FUNCTION` không hợp lệ làm L-value ở đây." },
        { id: "d", text: "Báo lỗi `ERR_DUPLICATE_IDENT`", why: "Sai: đây là câu lệnh sử dụng định danh, không phải khai báo." }
      ],
      answer: ["a"],
      explanation: "Trong `checkDeclaredLValueIdent`: gặp `OBJ_FUNCTION`, nếu `obj != symtab->currentScope->owner` thì báo `ERR_INVALID_IDENT`."
    }, {
      type: "single",
      stem: "Tại lệnh **(2)** (`CALL Helper(Helper - 1)`) bên trong thân `Helper(Helper : INTEGER)`, lỗi gì xảy ra đầu tiên?",
      options: [
        { id: "a", text: "Báo lỗi `ERR_INVALID_PROCEDURE` tại `CALL Helper`: `lookupObject(\"Helper\")` tìm thấy tham số `Helper` (`OBJ_PARAMETER`) ở phạm vi trong thay vì thủ tục `Helper` ở phạm vi ngoài", why: "Đúng: theo luật phạm vi gần nhất, tham số `Helper` đã che khuất tên thủ tục `Helper`!" },
        { id: "b", text: "Báo lỗi `ERR_DUPLICATE_IDENT` ngay ở dòng `PROCEDURE Helper(Helper : INTEGER)`", why: "Sai: tên thủ tục `Helper` thuộc phạm vi `Outer`, còn tham số `Helper` thuộc phạm vi `Helper` nên `checkFreshIdent` không báo lỗi." },
        { id: "c", text: "Gọi đệ quy bình thường vì `CALL` chỉ tìm các `OBJ_PROCEDURE`", why: "Sai: `checkDeclaredProcedure` gọi `lookupObject`, nhận về `obj->kind == OBJ_PARAMETER ≠ OBJ_PROCEDURE` nên báo `ERR_INVALID_PROCEDURE`." },
        { id: "d", text: "Báo lỗi `ERR_TYPE_INCONSISTENCY` ở phép trừ `Helper - 1`", why: "`Helper` là `INTEGER` nên `Helper - 1` chưa lỗi; lỗi xảy ra ngay trước đó tại `CALL Helper`." }
      ],
      answer: ["a"],
      explanation: "`checkDeclaredProcedure` gọi `lookupObject(\"Helper\")` → gặp `OBJ_PARAMETER` trước → `obj->kind != OBJ_PROCEDURE` ⇒ `ERR_INVALID_PROCEDURE`."
    }, {
      type: "single",
      stem: "Để vừa giữ đúng ý định trả kết quả cho `Outer` vừa gọi đệ quy `Helper`, cách sửa nào đúng?",
      options: [
        { id: "a", text: "Trả về giá trị qua lệnh `Inner := k + 1` và đổi tên tham số của `Helper` khác với `Helper` (ví dụ `m : INTEGER`)", why: "Đúng: mỗi hàm tự gán cho tên chính mình và tránh đặt tham số trùng tên thủ tục cần gọi đệ quy." },
        { id: "b", text: "Chỉ cần sửa `checkDeclaredLValueIdent` bỏ điều kiện `obj != symtab->currentScope->owner`", why: "Sai: cho phép hàm con tùy tiện gán vào hàm cha làm hỏng ngữ nghĩa trả giá trị; hơn nữa vẫn chưa sửa được lỗi che khuất `Helper`." },
        { id: "c", text: "Đặt `Helper` ở phạm vi toàn cục `globalObjectList`", why: "Sai: tham số `Helper` ở phạm vi trong vẫn che khuất `globalObjectList`." }
      ],
      answer: ["a"],
      explanation: "Trả về kết quả cho `Inner` để `Outer` sử dụng, và đặt tên tham số khác `Helper` để không che khuất lời gọi đệ quy.",
      why: "Sửa đúng cả hai vấn đề thiết kế phạm vi."
    }],
    explanation: "Tình huống ghép luật L-value của KPL với quy tắc che khuất khi tham số trùng tên hàm/thủ tục.",
    ref: "Bài 10 tr.8, 13–14, 42; Semantics 3 & 4"
  }, {
    id: "ch10-q32", type: "scenario", level: 4, tags: ["dinh-nghia-tua-cu-phap", "thuoc-tinh-tong-hop-ke-thua"],
    stem: "**Sáng tạo & Phê bình SDD.** Xét văn phạm khai báo kiểu Pascal (khác tr.30 vì **kiểu `T` đứng bên phải** danh sách biến `L`):\n```\nD → L : T\nT → integer | array [ num ] of T₁\nL → L₁ , id | id\n```",
    parts: [{
      type: "single",
      stem: "(a) Trong cấu trúc `D → L : T`, `T.type` và `L.in` lần lượt là thuộc tính loại nào?",
      options: [
        { id: "a", text: "`T.type` là thuộc tính **tổng hợp**; `L.in` là thuộc tính **kế thừa** từ nút anh em bên phải `T`", why: "Đúng: `T.type` tính từ dưới lên, còn `L.in = T.type` lấy từ anh em bên phải." },
        { id: "b", text: "Cả `T.type` và `L.in` đều là thuộc tính tổng hợp", why: "Sai: `L` không có thông tin kiểu ở các nút con `id`." },
        { id: "c", text: "`L.in` không thể là thuộc tính kế thừa vì `T` đứng bên phải `L`", why: "Sai: theo định nghĩa tr.25, thuộc tính kế thừa của một nút có thể phụ thuộc vào cha và/hoặc **các nút anh em** (không phân biệt trái hay phải trong SDD tổng quát; chỉ khi dịch một lượt trái sang phải mới cần xem xét thứ tự)." },
        { id: "d", text: "`T.type` là thuộc tính kế thừa từ `D`", why: "Sai: `T` tự xác định kiểu từ con của nó (`integer`, `array`)." }
      ],
      answer: ["a"],
      explanation: "SDD tổng quát cho phép thuộc tính kế thừa phụ thuộc vào bất kỳ nút anh em nào cùng cha."
    }, {
      type: "single",
      stem: "(b) Bộ quy tắc ngữ nghĩa nào sau đây đúng cho `D → L : T` và `T → array [ num ] of T₁`?",
      options: [
        { id: "a", text: "`D → L : T { L.in = T.type }`; `T → array [ num ] of T₁ { T.type = array(1..num.val, T₁.type) }`; `L → L₁ , id { L₁.in = L.in; addtype(id.entry, L.in) }`", why: "Đúng: tính `T.type` từ dưới lên rồi truyền qua `L.in` xuống mọi `id`." },
        { id: "b", text: "`D → L : T { T.type = L.in }`; `T → array [ num ] of T₁ { T.type = array(T₁.type, 1..num.val) }`", why: "Sai cả chiều gán `T.type = L.in` lẫn thứ tự tham số `array(I, T)`." },
        { id: "c", text: "`D → L : T { L.in = T.type }`; `L → L₁ , id { L.in = L₁.in; addtype(id.entry, L₁.in) }`", why: "Sai chiều truyền trên `L → L₁ , id`: phải truyền từ cha `L.in` xuống con `L₁.in`, không phải ngược lại." }
      ],
      answer: ["a"],
      explanation: "`T.type` tổng hợp lên tại `T`, sang `L.in` qua quy tắc tại `D`, rồi truyền xuống `L₁.in` và `addtype`."
    }, {
      type: "single",
      stem: "(c) Vì sao các quy tắc `L₁.in = L.in` và `L.in = T.type` lại chỉ ra một chỗ **thiếu sót** trong phát biểu định nghĩa SDD ở slide trang 26?",
      images: ["ch10-dntcp"],
      options: [
        { id: "a", text: "Slide tr.26 viết đối với thuộc tính kế thừa `b` của ký hiệu trong `α`, các `cᵢ` là thuộc tính của các ký hiệu trong **vế phải `α`** — bỏ sót trường hợp `cᵢ` là thuộc tính kế thừa của chính **ký hiệu vế trái `A`** (như `L.in` trong `L → L₁ , id`)", why: "Đúng: ở sản xuất `L → L₁ , id`, `L.in` thuộc vế trái `L`, không nằm trong vế phải `α`!" },
        { id: "b", text: "Slide tr.26 cấm dùng hàm `addtype` trong quy tắc ngữ nghĩa", why: "Sai: các quy tắc ngữ nghĩa có thể là lời gọi thủ tục có tác dụng phụ như `addtype` hay `Print`." },
        { id: "c", text: "Slide tr.26 chỉ cho phép 1 thuộc tính trên mỗi ký hiệu", why: "Sai: tr.26 nêu mỗi ký hiệu liên kết với một tập thuộc tính." }
      ],
      answer: ["a"],
      explanation: "Theo định nghĩa chuẩn (khớp tr.25), hàm `f` cho thuộc tính kế thừa của một ký hiệu trong `α` có thể nhận tham số từ thuộc tính của **chính vế trái `A`** hoặc từ các ký hiệu khác trong `α`."
    }],
    explanation: "Thiết kế SDD đảo vị trí kiểu sang phải và đối chiếu trực tiếp với phát biểu định nghĩa SDD ở tr.25–26.",
    ref: "Bài 10 tr.25–26, 30–32"
  }, {
    id: "ch10-q33", type: "scenario", level: 4, tags: ["kiem-tra-kieu", "dinh-nghia-tua-cu-phap"],
    stem: "Xét đoạn chương trình trong ngôn ngữ mô hình kiểm tra kiểu (theo quy tắc tr.34, 41, 44):\n```\nfun apply(a : int; b : char) : int { ... }\nx : int; c : char; p : array[10] of char;\n```",
    lookup: ["ch10-tr34", "ch10-tr41", "ch10-tr44"],
    parts: [{
      type: "single",
      stem: "(a) Biểu thức kiểu của hàm `apply` được lưu trong bảng ký hiệu theo quy tắc tr.44 là gì?",
      options: [
        { id: "a", text: "`int × char : int` (hay `(int × char) → int`)", why: "Đúng: `D.type = int × char`, kiểu trả về `T.type = int`." },
        { id: "b", text: "`char × int : int`", why: "Sai thứ tự tham số: `a : int` đứng trước `b : char`." },
        { id: "c", text: "`int : char : int`", why: "Sai: danh sách tham số nối bằng tích Descartes `×`, không phải dấu `:`." },
        { id: "d", text: "`int × char : void`", why: "Sai: `apply` là hàm trả về `int`, không phải `void`." }
      ],
      answer: ["a"],
      explanation: "Theo tr.44, `D → D₁ ; D₂` tạo `D₁.type × D₂.type = int × char`, nên `apply` có kiểu `int × char : int`."
    }, {
      type: "single",
      stem: "(b) Đánh giá từng bước kiểu của câu lệnh `x := apply(x mod 2, p[x])` theo tr.34, 41, 44:",
      options: [
        { id: "a", text: "`void` (hợp lệ: `x mod 2` là `int`, `p[x]` là `char` ⇒ `EList.type = int × char` khớp `apply` trả về `int` bằng kiểu của `x`)", why: "Đúng." },
        { id: "b", text: "`int`", why: "Sai: `apply(...)` có kiểu `int`, nhưng cả câu lệnh gán `x := ...` (tr.41) có kiểu `void`." },
        { id: "c", text: "`type_error` vì `p[x]` có kiểu mảng `char`", why: "Sai: `p` là `array(1..10, char)` và `x` là `int`, nên `p[x]` có kiểu phần tử `char`." }
      ],
      answer: ["a"],
      explanation: "Các biểu thức con đều đúng kiểu (`int` và `char`), lời gọi `apply` trả về `int` khớp với `x`, nên câu lệnh gán trả về `void`."
    }, {
      type: "single",
      stem: "(c) Trong câu lệnh `if apply(c, p[1]) then x := 1`, có những vấn đề kiểu nào theo mô hình tr.41 & tr.44?",
      options: [
        { id: "a", text: "Có 2 vấn đề: (1) đối số 1 là `c` (`char ≠ int`) làm `apply(...)` ra `type_error`, và (2) ngay cả khi truyền đúng tham số, kiểu trả về `int` của `apply` cũng khác `boolean` mà `if` đòi hỏi", why: "Đúng: lỗi sai đối số ở bên trong kết hợp với lỗi kiểu điều kiện `if` ở bên ngoài." },
        { id: "b", text: "Chỉ có 1 lỗi là `apply(c, p[1])` sai đối số; nếu truyền đúng `apply(1, p[1])` thì `if` hợp lệ vì `int` khác 0 là đúng", why: "Sai: trong mô hình tr.41, `if E then S₁` bắt buộc `E.type = boolean`, không chấp nhận `int`." },
        { id: "c", text: "Không có lỗi nào vì `x := 1` hợp lệ (`void`)", why: "Sai: điều kiện của `if` sai kiểu." }
      ],
      answer: ["a"],
      explanation: "Theo tr.44, `EList.type = char × char ≠ int × char` ⇒ `type_error`; ngoài ra theo tr.41, `if` đòi hỏi `E.type = boolean` chứ không nhận `int`."
    }],
    explanation: "Tổng hợp đánh giá biểu thức kiểu cho khai báo hàm, truyền tham số và kiểm tra kiểu câu lệnh theo mô hình lý thuyết.",
    ref: "Bài 10 tr.34, 41, 44"
  }, {
    id: "ch10-q34", type: "single", level: 4, tags: ["kpl-typecheck"],
    stem: "Xét nguyên văn hai hàm sau trích từ một bài nộp thực hành `5_Semantics_Part4`:\n```c\nType* compileTerm(void) {\n  // TODO: check type of Term2\n  Type* type;\n  type = compileFactor();\n  compileTerm2();\n  return type;\n}\nvoid compileTerm2(void) {\n  Type* type;\n  switch (lookAhead->tokenType) {\n  case SB_TIMES:\n    eat(SB_TIMES); type = compileFactor();\n    checkIntType(type); compileTerm2(); break;\n  case SB_SLASH:\n    eat(SB_SLASH); type = compileFactor();\n    checkIntType(type); compileTerm2(); break;\n  /* các case FOLLOW */\n  }\n}\n```\nTheo đặc tả tr.40, biểu thức sai nào sau đây **lọt qua** đoạn code trên mà không bị báo lỗi trong `compileTerm`?",
    lookup: ["ch10-tr40"],
    options: [
      { id: "a", text: "`'A' * 2` — factor đầu là `CHAR`, `compileTerm2` chỉ kiểm `2` là `INT` rồi `compileTerm` trả về `CHAR` mà không báo lỗi", why: "Đúng: đặc tả tr.40 bắt buộc nếu có toán tử thì **factor đầu** cũng phải là `INTEGER` và biểu thức trả về `INTEGER`, nhưng code trên quên kiểm tra `type` đầu khi gặp `*` hoặc `/`!" },
      { id: "b", text: "`2 * 'A'` — `compileTerm2` không kiểm tra factor sau dấu `*`", why: "Sai: factor sau `*` là `'A'` vẫn bị `checkIntType(type)` bên trong `compileTerm2` bắt lỗi." },
      { id: "c", text: "`'A' + 2` — cộng giữa `CHAR` và `INT` bị lọt qua", why: "Sai: phép `+` nằm ở `compileExpression2`/`compileExpression3`, nơi có kiểm `checkTypeEquality(type1, type2)` nên bắt được `'A' + 2`." },
      { id: "d", text: "`'A'` — biểu thức 1 ký tự không được phép trả về `CHAR`", why: "Sai: đặc tả tr.40 cho phép biểu thức 1 factor không có toán tử giữ nguyên kiểu `CHAR`." }
    ],
    answer: ["a"],
    explanation: "Đây là lỗi thật còn sót ở dòng 2130–2136 của `semantics4_39509b_100pts.c`: vì `compileTerm2` trả về `void` nên `compileTerm` không biết có xuất hiện toán tử `*`/`/` hay không, làm `'A' * 2` không bị kiểm `checkIntType` trên factor đầu `'A'` và thậm chí trả về `Char` (nên `ch := 'A' * 2` sẽ lọt qua!).",
    ref: "Bài 10 tr.40; Semantics 4"
  }, {
    id: "ch10-q35", type: "scenario", level: 4, tags: ["tuong-duong-kieu", "kpl-typecheck", "tham-tri-tham-bien"],
    stem: "Xét các khai báo KPL sau:\n```pascal\nTYPE Arr1 = ARRAY (. 10 .) OF INTEGER;\n     Arr2 = ARRAY (. 10 .) OF INTEGER;\n     Arr3 = ARRAY (. 20 .) OF INTEGER;\nVAR  a : Arr1; b : Arr2; c : Arr3;\nPROCEDURE P(VAR u : INTEGER); BEGIN u := u + 1 END;\n```\nTrong KPL, `(.` và `.)` là hai token bao kích thước hoặc chỉ số mảng, như `[` và `]` trong C.",
    parts: [{
      type: "single",
      stem: "(a) Theo `compileType` (`duplicateType`) và `compareType` của KPL (tr.33, 49), giữa `a := b` và `a := c` lệnh gán nào hợp lệ?",
      options: [
        { id: "a", text: "`a := b` hợp lệ vì KPL so sánh kiểu theo **cấu trúc** (đều là `TP_ARRAY`, `arraySize = 10`, `TP_INT`); `a := c` lỗi vì `10 ≠ 20`", why: "Đúng: khi dịch `TYPE`, `duplicateType` tạo `Type*` chuẩn hoá nên `Arr1` và `Arr2` giống hệt nhau trong `compareType`." },
        { id: "b", text: "Cả `a := b` và `a := c` đều lỗi vì `Arr1`, `Arr2`, `Arr3` là các tên kiểu khác nhau", why: "Sai: KPL kiểm tra tương đương **cấu trúc**, không kiểm tra tương đương theo tên kiểu." },
        { id: "c", text: "Cả `a := b` và `a := c` đều hợp lệ vì đều là mảng `INTEGER`", why: "Sai: `compareType` kiểm tra `type1->arraySize == type2->arraySize`, nên `10 ≠ 20` trả về `0` (`ERR_TYPE_INCONSISTENCY`)." },
        { id: "d", text: "Cả hai đều lỗi vì KPL cấm gán biến mảng", why: "Sai: `compileAssignSt` gọi `checkTypeEquality` trực tiếp cho `varType` và `expType`, cho phép gán hai mảng cùng cấu trúc." }
      ],
      answer: ["a"],
      explanation: "`compareType` (dòng 1125–1138 của `semantics4`) so `typeClass`, `arraySize`, rồi đệ quy `elementType` — đúng chuẩn tương đương cấu trúc."
    }, {
      type: "single",
      stem: "(b) Có thể khai báo `PROCEDURE Swap(VAR x : Arr1; VAR y : Arr1);` trong ngôn ngữ KPL chuẩn không?",
      options: [
        { id: "a", text: "Không: theo cú pháp KPL tr.45 (`<Param>` dùng `<BasicType>`), tham số hình thức chỉ nhận `INTEGER` hoặc `CHAR`, không nhận tên kiểu mảng `Arr1`", why: "Đúng: `compileParam` gọi `compileBasicType()` chứ không gọi `compileType()`." },
        { id: "b", text: "Có: miễn `Arr1` đã được khai báo ở phần `TYPE` trước đó", why: "Sai: `compileBasicType()` chỉ chấp nhận `KW_INTEGER` hoặc `KW_CHAR`, gặp `TK_IDENT` sẽ báo `ERR_INVALID_BASICTYPE`." },
        { id: "c", text: "Có, nhưng chỉ khi bỏ từ khoá `VAR` (tham trị)", why: "Sai: cả hai nhánh của `<Param>` (tham trị và tham biến) đều dùng `<BasicType>`." }
      ],
      answer: ["a"],
      explanation: "Trang 45: cả hai sản xuất `<Param>` đều kết thúc bằng `<BasicType>`, tương ứng với `compileBasicType()` trong `Semantics 2–4`."
    }, {
      type: "single",
      stem: "(c) So sánh hai lời gọi `CALL P(a(. 1 .));` và `CALL P(a(. 1 .) + 1);`, câu lệnh nào hợp lệ về ngữ nghĩa?",
      options: [
        { id: "a", text: "`CALL P(a(. 1 .))` hợp lệ (`a(. 1 .)` là L-value kiểu `INTEGER`); `CALL P(a(. 1 .) + 1)` lỗi vì tham biến `VAR` không nhận biểu thức có phép `+`", why: "Đúng: trong `compileArgument`, `PARAM_REFERENCE` gọi `compileLValue()`, nên `a(. 1 .)` dừng đúng ở `SB_RSEL` còn `+ 1` sẽ làm `eat(SB_RPAR)` ở `compileArguments` báo lỗi (hoặc `1 + a(. 1 .)` bị lỗi ngay tại `lookAhead != TK_IDENT`)." },
        { id: "b", text: "Cả hai đều hợp lệ vì cả `a(. 1 .)` và `a(. 1 .) + 1` đều có kiểu `INTEGER`", why: "Sai: tham biến `VAR` cần địa chỉ của biến/phần tử mảng (L-value), không thể truyền giá trị tạm của phép cộng." },
        { id: "c", text: "Cả hai đều lỗi vì `a` là mảng, không thể làm tham biến cho `VAR u : INTEGER`", why: "Sai: `a(. 1 .)` đã qua `compileIndexes` nên có kiểu phần tử là `INTEGER`, khớp hoàn toàn với `u`." }
      ],
      answer: ["a"],
      explanation: "Tham biến `VAR` đòi hỏi đối số là một L-value (`a(. 1 .)` là phần tử mảng nên hợp lệ), không chấp nhận biểu thức tính toán `a(. 1 .) + 1`."
    }],
    explanation: "Kết nối lý thuyết tương đương cấu trúc (`sequiv` tr.49) với giới hạn thực tế của KPL (`compileType`, `compileParam`, `compileArgument`).",
    ref: "Bài 10 tr.33, 45, 48–49; Semantics 4"
  }, {
    id: "ch10-q36", type: "single", level: 4, tags: ["tuong-duong-kieu", "bieu-thuc-kieu"],
    stem: "Xét hai kiểu bản ghi tự tham chiếu (dùng cho danh sách liên kết):\n```pascal\ntype Node1 = record val : int; next : pointer(Node1) end;\ntype Node2 = record val : int; next : pointer(Node2) end;\n```\nNếu mở rộng tên kiểu bằng cách thay thế trực tiếp `Node1`, `Node2` bằng phần thân của chúng rồi chạy đúng hàm đệ quy `sequiv(s, t)` trên slide trang 49 (không lưu vết các cặp đã thăm), điều gì xảy ra?",
    lookup: ["ch10-sequiv"],
    options: [
      { id: "a", text: "Hàm `sequiv` rơi vào **đệ quy vô hạn** (không dừng), vì đồ thị biểu thức kiểu có chu trình `Node → pointer(Node)`", why: "Đúng: mỗi lần kiểm tra trường `next`, `sequiv` lại mở ra chính `Node1` và `Node2` mãi không bao giờ chạm tới đáy." },
      { id: "b", text: "Hàm `sequiv` dừng ngay và trả về `false` vì hai tên `Node1` và `Node2` khác nhau", why: "Sai: `sequiv` (tr.49) kiểm tra tương đương **cấu trúc** sau khi thay thế tên kiểu, không so sánh chuỗi tên `Node1` vs `Node2`." },
      { id: "c", text: "Hàm `sequiv` dừng sau 2 bước và trả về `true`", why: "Sai: mã đệ quy ở tr.49 không có bảng đánh dấu các cặp `(s, t)` đang xét nên không tự nhận ra chu trình." },
      { id: "d", text: "Ngôn ngữ không cho phép biểu thức kiểu chứa `pointer` nằm bên trong `record`", why: "Sai: mọi cấu tử kiểu ở tr.20–22 đều có thể kết hợp lồng nhau." }
    ],
    answer: ["a"],
    explanation: "Khi biểu diễn đồ thị kiểu có chu trình, `sequiv` đơn giản ở tr.49 sẽ lặp vô tận. Trong trình biên dịch thực tế, cần dùng bảng ghi nhớ các cặp đã thăm trên đồ thị (thuật toán tương đương đồ thị hữu hạn) hoặc dùng tương đương theo tên đối với kiểu `struct`/`record`.",
    ref: "Bài 10 tr.20–22, 49"
  },

  /* ======================= ĐỀ NÂNG CAO (q37–q46) =======================
     Thiết kế: design/ch10-nang-cao.md (đã duyệt 22/12/2026). Câu do Claude soạn theo dạng đề các trường;
     chỗ vượt slide ghi "mở rộng ngoài slide". Kiểm đáp án: web/tools/check-ch10.js mục 7. */
  {
    id: "ch10-q37", type: "table", level: 3, adv: true, mode: "text", tags: ["thuoc-tinh-tong-hop-ke-thua", "dinh-nghia-tua-cu-phap", "cay-chu-giai"],
    stem: "Cho SDD tính giá trị của số có **cơ số đứng cuối** (`b` = cơ số 2, `o` = cơ số 8; `d` là một chữ số 0–9):\n```\nN → L K    { L.base = K.base ; N.val = L.val }\nL → L₁ d   { L₁.base = L.base ;\n             nếu L₁.val = err hoặc d.lexval ≥ L.base thì L.val = err\n             ngược lại L.val = L₁.val * L.base + d.lexval }\nL → d      { nếu d.lexval ≥ L.base thì L.val = err\n             ngược lại L.val = d.lexval }\nK → b      { K.base = 2 }\nK → o      { K.base = 8 }\n```\nĐiền giá trị (viết ở hệ thập phân) hoặc `err`.",
    corner: "Thuộc tính", cols: ["Giá trị"],
    rows: ["N.val của 107o", "N.val của 1101b", "N.val của 192o", "L.val tại nút L phủ hai chữ số 21 trong 2104o"],
    answer: { "0|0": "71", "1|0": "13", "2|0": "err", "3|0": "17" },
    explanation: "`K.base` là thuộc tính tổng hợp, sang `L.base` (kế thừa, lấy từ anh em **bên phải**), xuống mọi nút `L`; sau đó `L.val` tổng hợp từ dưới lên.\n- `107o`: `1` → `1*8 + 0 = 8` → `8*8 + 7 = 71`.\n- `1101b`: `1` → `3` → `6` → `13`.\n- `192o`: chữ số `9 ≥ 8` nên `err`, và `err` lan lên gốc. Nếu quên kiểm chữ số sẽ ra `138`.\n- `2104o`: nút `L` phủ `21` có giá trị `2*8 + 1 = 17`; `21` là quên cơ số, `1092` là giá trị của cả số.\n\nTheo dạng đề GATE 2023 (tính giá trị số bằng SDD); cơ số đặt ở cuối nên phải dùng thuộc tính kế thừa.",
    ref: "Bài 10 tr.25–30"
  }, {
    id: "ch10-q38", type: "order", level: 3, adv: true, ext: true, tags: ["thu-tu-tinh-thuoc-tinh", "thuoc-tinh-tong-hop-ke-thua", "dinh-nghia-tua-cu-phap"],
    stem: "**Thứ tự tính thuộc tính.** Cho SDD sau, `S.n` cho trước:\n```\nS → X Y Z   { Z.i = S.n ; X.i = Z.s + 1 ; Y.i = X.s * 2 ;\n              S.s = Y.s - Z.s }\nX → a       { X.s = X.i + 3 }\nY → b       { Y.s = Y.i - 1 }\nZ → c       { Z.s = 2 * Z.i }\n```\nMỗi thuộc tính chỉ tính được khi mọi thuộc tính ở vế phải luật của nó đã có giá trị. Xếp 7 thuộc tính theo đúng thứ tự tính.",
    items: [
      { id: "zi", text: "`Z.i`" }, { id: "zs", text: "`Z.s`" }, { id: "xi", text: "`X.i`" }, { id: "xs", text: "`X.s`" },
      { id: "yi", text: "`Y.i`" }, { id: "ys", text: "`Y.s`" }, { id: "ss", text: "`S.s`" }
    ],
    answerOrder: ["zi", "zs", "xi", "xs", "yi", "ys", "ss"],
    explanation: "Vẽ mũi tên từ thuộc tính được dùng sang thuộc tính cần nó: `S.n → Z.i → Z.s → X.i → X.s → Y.i → Y.s → S.s`. Mỗi bước chỉ có đúng một thuộc tính sẵn sàng nên thứ tự là duy nhất. Con `Z` ở **bên phải** phải được tính trước `X` và `Y`, nên không tính được trong một lượt duyệt trái sang phải.\n\nVí dụ `S.n = 5`: `Z.i = 5`, `Z.s = 10`, `X.i = 11`, `X.s = 14`, `Y.i = 28`, `Y.s = 27`, `S.s = 17`.\n\n**Mở rộng ngoài slide:** slide tr.25–26 chỉ định nghĩa hai loại thuộc tính, không dạy đồ thị phụ thuộc. Theo dạng Oslo INF5110 (2022, series 5, bài 3).",
    ref: "Bài 10 tr.25–26 (mở rộng ngoài slide)"
  }, {
    id: "ch10-q39", type: "table", level: 3, adv: true, ext: true, mode: "text", tags: ["thu-tu-tinh-thuoc-tinh", "thuoc-tinh-tong-hop-ke-thua"],
    stem: "**Thứ tự tính thuộc tính.** Xét sản xuất `A → B C`; `i` là thuộc tính kế thừa, `s` là thuộc tính tổng hợp. Giả thiết: `A.i` có sẵn; nếu `B.i` (hoặc `C.i`) được gán thì `B.s` (hoặc `C.s`) phụ thuộc vào nó.\n\nXét các mã theo thứ tự dưới đây, điền mã **đầu tiên** đúng cho mỗi bộ luật:\n- `TH`: bộ luật chỉ có thuộc tính tổng hợp.\n- `MOT`: tính được trong **một** lượt duyệt theo chiều sâu, con trái trước con phải (vào nút thì đã có `i`, ra khỏi nút thì có `s`).\n- `NHIEU`: không tính được trong một lượt như vậy, nhưng vẫn có thứ tự tính.\n- `VONG`: có phụ thuộc vòng, không có thứ tự tính.",
    corner: "Bộ luật", cols: ["Mã"],
    rows: ["B.i = A.i ; C.i = B.s + A.i ; A.s = C.s", "A.s = B.s * C.s", "C.i = A.i ; B.i = C.s ; A.s = B.s", "B.i = C.s ; C.i = B.s ; A.s = B.s", "C.i = A.i ; A.s = C.s ; B.i = A.s"],
    answer: { "0|0": "MOT", "1|0": "TH", "2|0": "NHIEU", "3|0": "VONG", "4|0": "NHIEU" },
    explanation: "- **Bộ 1 `MOT`:** `C.i` chỉ dùng cha (`A.i`) và anh em **trái** (`B.s`).\n- **Bộ 2 `TH`:** cũng tính được trong một lượt, nhưng `TH` đứng trước.\n- **Bộ 3 `NHIEU`:** `B` cần `C.s` ở bên phải; thăm `C` rồi `B` là được, không có vòng.\n- **Bộ 4 `VONG`:** `B.i` cần `C.s`, `C.s` cần `C.i`, `C.i` cần `B.s`, `B.s` cần `B.i`.\n- **Bộ 5 `NHIEU`:** `B.i` lấy từ cha, nhưng là thuộc tính **tổng hợp** `A.s`, chỉ có sau khi xong `C`.\n\n**Mở rộng ngoài slide.** Tên quốc tế: `TH` là S-attributed; `TH` hoặc `MOT` là L-attributed. Theo dạng đề GATE 2020 và 2025.",
    ref: "Bài 10 tr.25–26 (mở rộng ngoài slide)"
  }, {
    id: "ch10-q40", type: "table", level: 3, adv: true, mode: "text", tags: ["chuyen-doi-kieu", "kiem-tra-kieu"],
    stem: "Cho `i, j, k : int`; `x, y : real`; `c : char`. Theo bảng tr.51, mỗi khi một phép toán có **đúng một** toán hạng `int` và một toán hạng `real`, trình biên dịch chèn **một** phép đổi `int → real` cho toán hạng `int` đó. Phép `*` ưu tiên hơn `+` và `-`; `+`, `-` kết hợp trái.\n\nĐiền **số phép đổi** được chèn, hoặc `err` nếu biểu thức có kiểu `type_error`.",
    lookup: ["ch10-tr51"],
    corner: "Biểu thức", cols: ["Số phép đổi"],
    rows: ["i * j + x", "i + x * j - k", "(i + k) * (j + y)", "(x + i) * c"],
    answer: { "0|0": "1", "1|0": "3", "2|0": "2", "3|0": "err" },
    explanation: "Đi từ dưới lên theo cây biểu thức:\n- `i * j + x`: `i * j` là phép nhân nguyên, kết quả `int`; chỉ đổi kết quả đó khi cộng với `x` ⇒ **1**.\n- `i + x * j - k`: đổi `j` (nhân với `x`), đổi `i` (cộng với số thực), đổi `k` (trừ vào số thực) ⇒ **3**.\n- `(i + k) * (j + y)`: `i + k` là `int`; đổi `j`; rồi đổi kết quả `i + k` ⇒ **2**.\n- `(x + i) * c`: `char` không nằm trong bảng tr.51 ⇒ `type_error`.\n\nLỗi hay gặp: đổi mọi biến nguyên ngay từ lá. Câu do Claude soạn.",
    ref: "Bài 10 tr.50–51"
  }, {
    id: "ch10-q41", type: "table", level: 3, adv: true, ext: true, mode: "text", tags: ["tuong-duong-kieu", "bieu-thuc-kieu"],
    stem: "**Tương đương theo tên.** Cho các khai báo kiểu:\n```pascal\ntype T1 = array[10] of int;\n     T2 = array[10] of int;\n     T3 = T1;\n     N1 = array[5] of T1;\n     N2 = array[5] of T2;\n     R1 = record x : int; y : int end;\n     R2 = record u : int; v : int end;\n```\n- **Theo cấu trúc:** thay mọi tên kiểu bằng định nghĩa rồi so như `sequiv` (tr.49); tên trường là một phần của biểu thức kiểu bản ghi (tr.21).\n- **Theo tên:** hai biến cùng kiểu khi và chỉ khi được khai báo bằng **cùng một tên kiểu**; `T3 = T1` vẫn tạo ra một tên khác.\n\nHai biến có kiểu như ở mỗi hàng có tương đương không? Điền `CA` (theo cả hai cách), `CT` (chỉ theo cấu trúc) hoặc `KO` (không theo cách nào).",
    lookup: ["ch10-sequiv"],
    corner: "Kiểu của hai biến", cols: ["Mã"],
    rows: ["T1 và T1", "T1 và T2", "T1 và T3", "R1 và R2", "N1 và N2"],
    answer: { "0|0": "CA", "1|0": "CT", "2|0": "CT", "3|0": "KO", "4|0": "CT" },
    explanation: "- `T1`, `T1`: cùng tên thì cũng cùng cấu trúc ⇒ `CA`.\n- `T1`, `T2`: cùng là `array(1..10, int)` nhưng khác tên ⇒ `CT`.\n- `T1`, `T3`: theo quy tắc của đề, `T3` là một tên khác ⇒ `CT`. (Có ngôn ngữ coi `T3` là bí danh của `T1`.)\n- `R1`, `R2`: khác tên trường nên biểu thức kiểu khác nhau, tên kiểu cũng khác ⇒ `KO`.\n- `N1`, `N2`: mở tiếp `T1`, `T2` thì đều là `array(1..5, array(1..10, int))` ⇒ `CT`.\n\n**Mở rộng ngoài slide:** slide chỉ dạy tương đương cấu trúc. Theo dạng JKU Compiler Book bài 5.5–5.6; lời giải ở đó (MicroJava) bỏ qua cỡ mảng và tên trường, nên kết quả tùy quy tắc của từng ngôn ngữ.",
    ref: "Bài 10 tr.20–22, 49 (mở rộng ngoài slide)"
  }, {
    id: "ch10-q42", type: "table", level: 3, adv: true, mode: "text", tags: ["tham-tri-tham-bien", "bi-danh"],
    stem: "Cho chương trình KPL, phần tham số của `MIX` còn để trống:\n```pascal\nPROGRAM ALIAS;\nVAR G : INTEGER;\nPROCEDURE MIX( ... );\nBEGIN\n  A := A + B;\n  B := A * 2;\n  G := G + 1;\n  A := A + B\nEND;\nBEGIN\n  G := 3;\n  CALL MIX(G, G);\n  CALL WRITEI(G)\nEND.\n```\nVới mỗi cách khai báo tham số dưới đây, chương trình in ra số nào?",
    corner: "Tham số của MIX", cols: ["In ra"],
    rows: ["VAR A : INTEGER; B : INTEGER", "A : INTEGER; B : INTEGER", "VAR A : INTEGER; VAR B : INTEGER", "A : INTEGER; VAR B : INTEGER"],
    answer: { "0|0": "19", "1|0": "4", "2|0": "26", "3|0": "13" },
    explanation: "Tham biến là **chính biến** được truyền; tham trị là ô riêng chứa bản sao (ban đầu bằng 3).\n- `VAR A; B`: `A` là `G`. `G = 6`; `B = 12`; `G = 7`; `G = 7 + 12 = ` **19**.\n- `A; B`: chỉ lệnh thứ ba đổi `G` ⇒ **4**.\n- `VAR A; VAR B`: `A`, `B`, `G` là một ô: `3 + 3 = 6`; `12`; `13`; `13 + 13 = ` **26**.\n- `A; VAR B`: `B` là `G`. `A = 6`; `G = 12`; `G = 13`; `A = 19` nhưng `A` là ô riêng ⇒ in **13**.\n\nLỗi hay gặp: coi tham biến là chép vào rồi chép ra, hoặc quên rằng `G := G + 1` cũng đổi `A` khi `A` là tham biến. Mã đích của hai cách truyền: Bài 13. Theo dạng Oslo INF5110 (đề 2006, câu 4a).",
    ref: "Bài 10 tr.45, 48"
  }, {
    id: "ch10-q43", type: "multi", level: 3, adv: true, partial: true, tags: ["kpl-typecheck", "tham-tri-tham-bien"],
    stem: "Cho phần khai báo của một chương trình KPL (thân các hàm, thủ tục lược bớt):\n```pascal\nCONST LIM = 4;\nVAR I : INTEGER;\n    C : CHAR;\n    ROW : ARRAY (. 5 .) OF INTEGER;\n    MAT : ARRAY (. 3 .) OF ARRAY (. 5 .) OF INTEGER;\nFUNCTION CODE(X : CHAR) : INTEGER;\nPROCEDURE INC(VAR U : INTEGER; D : INTEGER);\nPROCEDURE SCAN(N : INTEGER);\n```\nXét **riêng rẽ** từng lệnh, đặt trong chương trình chính nếu không nói gì thêm. Bộ kiểm tra ngữ nghĩa `Semantics 4` **chấp nhận** những lệnh nào?\n\nTrong KPL, `(.` và `.)` là hai token bao kích thước hoặc chỉ số mảng, như `[` và `]` trong C.",
    options: [
      { id: "a", text: "`FOR C := 'a' TO 'f' DO I := I + 1`", why: "Chấp nhận: `compileForSt` chỉ đòi biến đếm là biến và cùng kiểu với hai biểu thức; `CHAR` cũng được." },
      { id: "b", text: "`MAT(. 2 .) := ROW`", why: "Chấp nhận: sau một chỉ số, vế trái còn kiểu mảng 5 số nguyên, `compareType` thấy cùng cấu trúc với `ROW`." },
      { id: "c", text: "`CALL INC(ROW(. LIM .), CODE(C))`", why: "Chấp nhận: phần tử mảng là L-value nên truyền được cho tham biến; tham trị nhận lời gọi hàm kiểu `INTEGER`." },
      { id: "d", text: "`FOR N := 1 TO LIM DO I := I + N` (đặt trong thân `SCAN`)", why: "Báo `ERR_INVALID_VARIABLE`: `N` là tham số (`OBJ_PARAMETER`), còn `compileForSt` gọi `checkDeclaredVariable`. Lệnh `N := 1` thì vẫn được." },
      { id: "e", text: "`CALL INC(LIM, 1)`", why: "Báo `ERR_INVALID_IDENT`: `LIM` là hằng, không phải L-value." },
      { id: "f", text: "`WHILE MAT(. 1 .) = ROW DO I := I + 1`", why: "Báo `ERR_TYPE_INCONSISTENCY`: hai vế cùng kiểu nhưng là kiểu mảng, không phải kiểu cơ sở (tr.43)." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Điểm mấu chốt: **gán** hai mảng cùng cấu trúc được, **so sánh** hai mảng thì không; tham số gán được nhưng không làm biến đếm `FOR` được. Kết quả lấy từ việc chạy trình biên dịch trong `5_Semantics_Part4`; bản cài đặt khác có thể xử lý khác. Câu do Claude soạn.",
    ref: "Bài 10 tr.42–43, 45, 48; Semantics 4"
  }, {
    id: "ch10-q44", type: "scenario", level: 4, adv: true, ext: "part", tags: ["thu-tu-tinh-thuoc-tinh", "thuoc-tinh-tong-hop-ke-thua", "dinh-nghia-tua-cu-phap", "bang-ky-hieu"],
    stem: "SDD sau kiểm tra khai báo và lời gọi thủ tục. `in`, `out`, `all` là các tập tên; `add(s, x)` trả về tập `s` có thêm `x`.\n```\nP → L              { L.in = ∅ ; L.all = L.out }\nL → L₁ D           { L₁.in = L.in ; D.in = L₁.out ; L.out = D.out ;\n                     L₁.all = L.all ; D.all = L.all }\nL → ε              { L.out = L.in }\nD → proc id { C }  { kiểm id.name ∉ D.in ;\n                     D.out = add(D.in, id.name) ; C.all = D.all }\nC → C₁ call id ;   { C₁.all = C.all ; kiểm id.name ∈ C.all }\nC → ε\n```",
    parts: [{
      type: "single",
      stem: "(a) `in`, `out`, `all` lần lượt là thuộc tính loại nào?",
      options: [
        { id: "a", text: "Kế thừa, tổng hợp, kế thừa", why: "Đúng: `in` và `all` của một nút do cha hoặc anh em đưa vào; `out` tính từ các con." },
        { id: "b", text: "Kế thừa, tổng hợp, tổng hợp (vì `L.all = L.out`)", why: "Sai: luật `L.all = L.out` thuộc sản xuất `P → L`, tức là do nút **cha** `P` gán cho con `L`." },
        { id: "c", text: "Kế thừa, kế thừa, kế thừa", why: "Sai: `L.out = D.out` là thuộc tính của vế trái tính từ con, nên `out` là tổng hợp." },
        { id: "d", text: "Tổng hợp, kế thừa, kế thừa", why: "Sai: đảo `in` và `out`." }
      ],
      answer: ["a"],
      explanation: "Xét thuộc tính được gán ở vế trái (tổng hợp) hay ở một ký hiệu vế phải của sản xuất (kế thừa)."
    }, {
      type: "single",
      stem: "(b) Với đầu vào `proc p { call q; } proc q { call p; call r; }`, những lần kiểm nào thất bại?",
      options: [
        { id: "a", text: "Chỉ `call r`", why: "Đúng: `all = {p, q}` ở mọi thân thủ tục, chỉ thiếu `r`." },
        { id: "b", text: "`call q` và `call r`", why: "Sai: `C.all` là tập **đầy đủ** ở gốc, không phải tập các tên đã khai báo tới lúc đó." },
        { id: "c", text: "`call q`, `call p` và `call r`", why: "Sai: `p` và `q` đều có trong `all`." },
        { id: "d", text: "Chỉ `call q`", why: "Sai: `q` có trong `all`, còn `r` không được khai báo ở đâu cả." }
      ],
      answer: ["a"],
      explanation: "`L.out` ở gốc là `{p, q}`, được đưa ngược xuống qua `all`."
    }, {
      type: "single",
      ext: true, stem: "(c) Có tính được mọi thuộc tính trong **một** lượt duyệt trái sang phải không?",
      options: [
        { id: "a", text: "Không: `all` chỉ biết sau khi đi hết danh sách (`L.out` ở gốc) nhưng lại cần ở bên trong; hai lượt thì đủ", why: "Đúng: lượt một tính `in`, `out`; lượt hai đưa `all` xuống và kiểm các lời gọi." },
        { id: "b", text: "Được, vì `D.in` chỉ dùng anh em trái `L₁`", why: "Sai: đúng với `in`, nhưng `all` thì không." },
        { id: "c", text: "Không, vì các thuộc tính phụ thuộc vòng", why: "Sai: `in` và `out` không dùng `all`, nên không có vòng." },
        { id: "d", text: "Được, vì `all` là thuộc tính kế thừa lấy từ cha", why: "Sai: lấy từ cha chưa đủ; giá trị ở gốc phải chờ `L.out`." }
      ],
      answer: ["a"],
      explanation: "`L.all` phụ thuộc `L.out` của chính nút `L` đó, mà `L.out` chỉ có khi đã duyệt xong `L`."
    }, {
      type: "single",
      stem: "(d) KPL không có khai báo trước (`forward`), và `compileProcDecl` khai báo tên thủ tục ngay trước khi dịch thân. Luật nào cho `C.all` trong `D → proc id { C }` khớp với cách KPL kiểm lời gọi?",
      options: [
        { id: "a", text: "`C.all = add(D.in, id.name)`", why: "Đúng: thân thấy các thủ tục khai báo trước nó và chính nó." },
        { id: "b", text: "`C.all = D.in`", why: "Sai: cấm cả gọi đệ quy, trong khi KPL cho phép." },
        { id: "c", text: "`C.all = D.all`", why: "Sai: cho gọi thủ tục khai báo ở phía sau, KPL báo `ERR_UNDECLARED_PROCEDURE`." },
        { id: "d", text: "`C.all = {id.name}`", why: "Sai: chỉ cho gọi đệ quy, không cho gọi thủ tục khai báo trước." }
      ],
      answer: ["a"],
      explanation: "Với luật này, thuộc tính `all` ở `L` và `D` không còn cần nữa và mọi thứ tính được trong một lượt, đúng kiểu dịch một lượt của KPL."
    }],
    explanation: "Bộ luật gốc cho phép gọi thủ tục khai báo ở phía sau, đổi lại phải duyệt hai lượt. KPL dịch một lượt nên chỉ thấy tên đã khai báo tới thời điểm đó, kể cả chính thủ tục đang dịch. Ý (c) là phần **mở rộng ngoài slide**. Theo dạng Berkeley CS164 (1997, midterm 2, bài 1).",
    ref: "Bài 10 tr.8, 25–26"
  }, {
    id: "ch10-q45", type: "scenario", level: 4, adv: true, ext: true, tags: ["bang-bam", "bang-ky-hieu", "cau-truc-khoi"],
    stem: "**Cài đặt bảng băm.** Trình biên dịch dùng **một** bảng băm chung cho mọi phạm vi, có 3 ô, `h(tên) = (vị trí chữ cái, a = 0) mod 3`. Mỗi ô là một dây các nút; mỗi nút ghi tên và **mức** phạm vi. Nút mới luôn chèn vào **đầu** dây. Viết `a₂` là nút `a` ở mức 2.\n```\nvào G (mức 1): khai báo a, b, d\n  vào F (mức 2): khai báo a, e, g\n    vào H (mức 3): khai báo d, b\n      ← thời điểm (1)\n    ra khỏi H\n  ra khỏi F\n```",
    parts: [{
      type: "single",
      stem: "(a) Dây ở ô 0 tại thời điểm (1)?",
      options: [
        { id: "a", text: "`d₃ → g₂ → a₂ → d₁ → a₁`", why: "Đúng: `a`, `d`, `g` ở vị trí 0, 3, 6 nên cùng vào ô 0; nút khai báo sau đứng trước." },
        { id: "b", text: "`a₁ → d₁ → a₂ → g₂ → d₃`", why: "Sai: đây là thứ tự khi chèn vào cuối dây." },
        { id: "c", text: "`d₃ → g₂ → a₂`", why: "Sai: `insert` không được ghi đè khai báo ở phạm vi ngoài (tr.14)." },
        { id: "d", text: "`a₂ → a₁ → d₃ → d₁ → g₂`", why: "Sai: dây không gom theo tên." }
      ],
      answer: ["a"],
      explanation: "Thứ tự khai báo vào ô 0: `a₁, d₁, a₂, g₂, d₃`; chèn đầu dây thì đảo lại."
    }, {
      type: "single",
      stem: "(b) Tại thời điểm (1), `lookup(a)` so sánh mấy nút và trả về nút nào?",
      options: [
        { id: "a", text: "3 nút, trả về `a₂`", why: "Đúng: qua `d₃`, `g₂` rồi gặp `a₂`." },
        { id: "b", text: "5 nút, trả về `a₁`", why: "Sai: dừng ở nút trùng tên đầu tiên." },
        { id: "c", text: "1 nút, trả về `a₂`", why: "Sai: hai nút khác tên đứng trước `a₂` vẫn phải so sánh." },
        { id: "d", text: "4 nút, trả về `a₁`", why: "Sai: `a₂` đứng trước `a₁`." }
      ],
      answer: ["a"],
      explanation: "Nút trùng tên gặp đầu tiên luôn thuộc phạm vi gần nhất."
    }, {
      type: "single",
      stem: "(c) Sau khi ra khỏi `H` rồi ra khỏi `F`, ô 0 còn gì?",
      options: [
        { id: "a", text: "`d₁ → a₁`", why: "Đúng: bỏ `d₃` khi ra khỏi `H`; bỏ `g₂`, `a₂` khi ra khỏi `F`." },
        { id: "b", text: "`d₁`", why: "Sai: chỉ xóa khai báo của phạm vi vừa thoát, không xóa mọi nút tên `a`." },
        { id: "c", text: "`g₂ → d₁ → a₁`", why: "Sai: ở mức 2 có hai nút trong ô 0, phải xóa cả hai." },
        { id: "d", text: "Rỗng", why: "Sai: các khai báo của `G` vẫn còn hiệu lực." }
      ],
      answer: ["a"],
      explanation: "Đúng luật tr.14: `delete` chỉ xóa khai báo gần nhất."
    }, {
      type: "single",
      stem: "(d) Nếu đổi sang chèn vào **cuối** dây mà `lookup` vẫn dừng ở nút trùng tên đầu tiên thì sao?",
      options: [
        { id: "a", text: "`lookup(a)` tại (1) trả về `a₁`, vi phạm luật phạm vi gần nhất", why: "Đúng: `a₁` được chèn trước nên đứng trước `a₂`." },
        { id: "b", text: "Vẫn đúng, chỉ chậm hơn", why: "Sai: kết quả tra cứu sai, không chỉ chậm." },
        { id: "c", text: "`insert` sẽ ghi đè `a₁`", why: "Sai: chèn cuối dây không đụng tới nút cũ." },
        { id: "d", text: "`lookup(a)` không tìm thấy gì", why: "Sai: vẫn tìm thấy, nhưng là khai báo bị che khuất." }
      ],
      answer: ["a"],
      explanation: "Vị trí chèn quyết định tính đúng đắn của luật lồng nhau gần nhất."
    }, {
      type: "single",
      stem: "(e) Khi ra khỏi một phạm vi, cách xóa nào trên một dây là đủ và ít việc nhất?",
      options: [
        { id: "a", text: "Xóa liên tiếp từ đầu dây, dừng ở nút đầu tiên có mức khác mức hiện hành", why: "Đúng: mọi nút của phạm vi hiện hành luôn nằm liền nhau ở đầu dây." },
        { id: "b", text: "Luôn duyệt hết dây để tìm nút có mức hiện hành", why: "Đúng kết quả nhưng thừa việc: sau nút đầu tiên khác mức thì không còn nút nào của phạm vi hiện hành." },
        { id: "c", text: "Xóa đúng một nút ở đầu dây", why: "Sai: một phạm vi có thể có nhiều nút (hoặc không có nút nào) trong cùng ô." },
        { id: "d", text: "Xóa mọi nút trùng tên với các khai báo của phạm vi đó", why: "Sai: làm mất khai báo cùng tên ở phạm vi ngoài." }
      ],
      answer: ["a"],
      explanation: "Các phạm vi mở sau luôn đóng trước, nên dây hoạt động như một ngăn xếp."
    }],
    explanation: "Slide tr.11–12 dùng nhiều bảng nối nhau; một bảng băm chung có ghi mức là cách cài đặt khác cho **cùng ba luật** ở tr.14.\n\n**Mở rộng ngoài slide:** tr.15 chỉ nêu bảng băm \"thường được dùng nhất\", không dạy cách cài đặt nhiều phạm vi. Theo dạng Berkeley CS164 (1997, midterm 2, bài 4).",
    ref: "Bài 10 tr.13–15 (mở rộng ngoài slide)"
  }, {
    id: "ch10-q46", type: "table", level: 4, adv: true, mode: "text", tags: ["kpl-symtab", "bang-ky-hieu"],
    stem: "Ba bản sửa **sai** của bộ kiểm tra KPL (`Semantics 4`), mỗi bản chỉ sửa một chỗ:\n- `M1`: trong `compileProcDecl`, gọi `enterBlock(procObj->procAttrs->scope)` **trước** `declareObject(procObj)`.\n- `M2`: `checkFreshIdent` dùng `lookupObject(name)` thay cho `findObject(symtab->currentScope->objList, name)`.\n- `M3`: trong `compileProcDecl`, chuyển `declareObject(procObj)` xuống **sau** `exitBlock()`.\n\nBốn chương trình sau đều hợp lệ với bản gốc:\n```pascal\n(* T1 *) PROGRAM A;\n         PROCEDURE P(N : INTEGER);\n         BEGIN IF N > 0 THEN CALL P(N - 1) END;\n         BEGIN END.\n(* T2 *) PROGRAM A;\n         PROCEDURE P; BEGIN END;\n         BEGIN CALL P END.\n(* T3 *) PROGRAM A;\n         PROCEDURE P(P : INTEGER); BEGIN END;\n         BEGIN END.\n(* T4 *) PROGRAM A;\n         VAR X : INTEGER;\n         PROCEDURE P; VAR X : CHAR; BEGIN X := 'a' END;\n         BEGIN END.\n```\nMỗi bản sửa làm hỏng ít nhất một chương trình. Điền kết quả: `OK` (không báo lỗi), `DUP` (`ERR_DUPLICATE_IDENT`), `UND` (`ERR_UNDECLARED_PROCEDURE`).",
    corner: "Chương trình", cols: ["M1", "M2", "M3"],
    rows: ["T1", "T2", "T3", "T4"],
    answer: { "0|0": "OK", "0|1": "OK", "0|2": "UND", "1|0": "UND", "1|1": "OK", "1|2": "OK", "2|0": "DUP", "2|1": "DUP", "2|2": "OK", "3|0": "OK", "3|1": "DUP", "3|2": "OK" },
    explanation: "- **`M1`:** `P` bị khai báo vào **chính phạm vi của nó**. Đệ quy (T1) vẫn thấy `P`; nhưng ra khỏi `P` thì chương trình chính không thấy nữa (T2 `UND`), và tham số tên `P` trùng với thủ tục `P` trong cùng phạm vi (T3 `DUP`).\n- **`M2`:** kiểm trùng ở mọi phạm vi nên cấm luôn che khuất hợp lệ: tham số `P` trùng tên thủ tục ngoài (T3), biến `X` trùng tên biến ngoài (T4) đều `DUP`.\n- **`M3`:** trong thân chưa có tên `P` nên đệ quy lỗi (T1 `UND`); dịch xong mới khai báo nên chương trình chính gọi vẫn được (T2 `OK`).\n\nThứ tự đúng: `checkFreshIdent` → `declareObject` ở phạm vi cha → `enterBlock`. Kết quả lấy từ việc sửa và chạy thật mã nguồn trong `5_Semantics_Part4`. Câu do Claude soạn.",
    ref: "Bài 10 tr.13–14, 45–46; Semantics 4"
  },

  /* ======================= 7 BÀI TỰ LUẬN TỪNG BƯỚC ======================= */
  {
    id: "ch10-tl1", type: "scenario", level: 3, essay: true, tags: ["bang-ky-hieu", "pham-vi-tinh-dong", "kpl-symtab"],
    stem: "**Tự luận 1 (Cây bảng ký hiệu & Phạm vi tĩnh/động).** Cho chương trình KPL mới:\n```pascal\nPROGRAM Calc;\nCONST base = 10;\nVAR a : INTEGER; b : INTEGER;\nFUNCTION Add(x : INTEGER) : INTEGER;\n  BEGIN Add := x + a + base END;\nPROCEDURE Compute(a : INTEGER; VAR res : INTEGER);\n  VAR tmp : INTEGER;\n  FUNCTION Step(y : INTEGER) : INTEGER;\n    VAR b : INTEGER;\n    BEGIN b := 2; Step := Add(y) + a + b END;\n  BEGIN tmp := Step(3); res := tmp END;\nBEGIN\n  a := 5; b := 1;\n  CALL Compute(20, b);\n  CALL WRITEI(b)\nEND.\n```\n(1) Vẽ hệ thống các bảng ký hiệu của `Calc` (ghi rõ tên bảng, `outer`, các đối tượng và loại của chúng theo mẫu tr.11–12).\n(2) Tính giá trị biến `b` được `WRITEI(b)` in ra dưới **phạm vi tĩnh** và dưới **phạm vi động**.",
    lookup: ["ch10-sort"],
    parts: [{
      type: "single",
      stem: "(1) Con trỏ phạm vi bao ngoài (`outer`) của bảng ký hiệu `Step` trỏ trực tiếp tới bảng nào, và bảng `Step` chứa những định danh nào?",
      options: [
        { id: "a", text: "Trỏ tới `Compute`; bảng `Step` chứa tham trị `y` và biến địa phương `b`", why: "Đúng: `Step` khai báo trong `Compute`, còn `tmp` và tham số `a, res` nằm ở bảng `Compute`." },
        { id: "b", text: "Trỏ tới `Calc`; bảng `Step` chứa `y, b, a`", why: "Sai: `Step` lồng trong `Compute` (không trực tiếp trong `Calc`) và `a` thuộc bảng `Compute`." },
        { id: "c", text: "Trỏ tới `Add`; bảng `Step` chứa `y, b`", why: "Sai: `Step` không nằm trong `Add`; `Add` và `Compute` là hai phạm vi ngang hàng đều con của `Calc`." },
        { id: "d", text: "Trỏ tới `Compute`; bảng `Step` chỉ chứa biến địa phương `b`", why: "Sai: tham số `y` cũng nằm trong bảng ký hiệu của `Step`." }
      ],
      answer: ["a"],
      explanation: "Cây bảng ký hiệu: `Step → Compute → Calc → GLOBAL`, còn `Add → Calc → GLOBAL`."
    }, {
      type: "single",
      stem: "(2a) Dưới **phạm vi tĩnh** (luật của KPL), giá trị `WRITEI(b)` in ra bằng bao nhiêu?",
      options: [
        { id: "a", text: "`40`", why: "Đúng: trong `Add(3)`, `a` lấy của `Calc` (`5`) ⇒ `Add(3) = 3 + 5 + 10 = 18`; về `Step(3)`, `a` là tham số của `Compute` (`20`) và `b = 2` ⇒ `18 + 20 + 2 = 40`." },
        { id: "b", text: "`55`", why: "Đây là kết quả dưới **phạm vi động**, không phải phạm vi tĩnh." },
        { id: "c", text: "`39`", why: "Sai: đã lấy `b = 1` của `Calc` thay vì `b = 2` của `Step`." },
        { id: "d", text: "`25`", why: "Sai: trong `Step`, `a` phải lấy tham số `a = 20` của `Compute`, không phải `a = 5` của `Calc`." }
      ],
      answer: ["a"],
      explanation: "Trong `Add` (con trực tiếp của `Calc`), `a = 5` ⇒ `Add(3) = 18`. Trong `Step` (con của `Compute`), `a = 20`, `b = 2` ⇒ `18 + 20 + 2 = 40`."
    }, {
      type: "single",
      stem: "(2b) Nếu ngôn ngữ chạy bằng **phạm vi động**, giá trị `b` cuối cùng bằng bao nhiêu?",
      options: [
        { id: "a", text: "`55`", why: "Đúng: khi `Step` gọi `Add(3)`, trên stack có `Compute(a=20)` nên `Add` gặp `a = 20` ⇒ `Add(3) = 3 + 20 + 10 = 33`; về `Step`, `33 + 20 + 2 = 55`." },
        { id: "b", text: "`40`", why: "Đây là kết quả của phạm vi tĩnh." },
        { id: "c", text: "`54`", why: "Sai: trong `Step`, `b` cục bộ vẫn là `2`." },
        { id: "d", text: "`35`", why: "Sai: quên cộng `a = 20` trong `Step`." }
      ],
      answer: ["a"],
      explanation: "Call stack lúc chạy `Add(3)`: `Calc(base=10, a=5, b=1) → Compute(a=20, tmp) → Step(y=3, b=2) → Add(x=3)`. `Add` tra ngược stack gặp `a = 20` ở `Compute` ⇒ `3 + 20 + 10 = 33`, nên `Step = 33 + 20 + 2 = 55`."
    }],
    solution: "**(1) Cây bảng ký hiệu (outer trỏ lên phạm vi bao ngoài):**\n```\n[GLOBAL]: READC, READI, WRITEI, WRITEC, WRITELN\n   ▲\n[Calc] (Program): base (Const=10), a (Var Int), b (Var Int), Add (Func→Int), Compute (Proc)\n   ├── [Add] (Func, outer=Calc): x (Param Val Int)\n   └── [Compute] (Proc, outer=Calc): a (Param Val Int), res (Param Ref Int), tmp (Var Int), Step (Func→Int)\n          └── [Step] (Func, outer=Compute): y (Param Val Int), b (Var Int)\n```\n**(2) Tính `CALL Compute(20, b)` (`res` tham chiếu tới `Calc.b`):**\n- **Phạm vi tĩnh:**\n  1. `Step(3)` gọi `Add(3)`. Vì trên văn bản `Add` lồng trực tiếp trong `Calc`, `lookup(\"a\")` trả `Calc.a = 5` và `base = 10` ⇒ `Add(3) = 3 + 5 + 10 = 18`.\n  2. Quay lại `Step`: `lookup(\"a\")` gặp `Compute.a = 20`; `lookup(\"b\")` gặp `Step.b = 2` ⇒ `Step(3) = 18 + 20 + 2 = 40`.\n  3. `tmp := 40`, `res := 40` ⇒ `Calc.b = 40`.\n- **Phạm vi động:**\n  1. Stack khi gọi `Add(3)`: `Calc → Compute(a=20) → Step(y=3, b=2) → Add(x=3)`.\n  2. `Add` tìm `a` ngược từ đỉnh stack gặp ngay `Compute.a = 20` (và `base = 10` ở `Calc`) ⇒ `Add(3) = 3 + 20 + 10 = 33`.\n  3. Quay lại `Step`: `a = 20`, `b = 2` ⇒ `Step(3) = 33 + 20 + 2 = 55` ⇒ `Calc.b = 55`.",
    explanation: "**Dễ mất điểm:** ở phạm vi tĩnh lấy `a = 20` trong `Add` (đó là phạm vi động); đặt `Step` là con của `Calc`; quên `res` là tham biến nên phép gán làm đổi `Calc.b`.",
    ref: "Bài 10 tr.6–7, 11–14"
  }, {
    id: "ch10-tl2", type: "scenario", level: 3, essay: true, tags: ["cay-chu-giai", "thuoc-tinh-tong-hop-ke-thua", "dinh-nghia-tua-cu-phap"],
    stem: "**Tự luận 2 (Cây cú pháp có chú giải SDD).** Cho định nghĩa tựa cú pháp khai báo mảng nhiều chiều:\n```\nD → T L              { L.in = T.type }\nT → char             { T.type = char }\nT → int              { T.type = int }\nT → array[num] of T₁ { T.type = array(1..num.val, T₁.type) }\nL → L₁ , id          { L₁.in = L.in; addtype(id.entry, L.in) }\nL → id               { addtype(id.entry, L.in) }\n```\nDựng cây phân tích cú pháp có chú giải cho xâu mới `array [4] of array [8] of char p, q`, chỉ rõ giá trị thuộc tính tại mỗi nút và thứ tự gọi `addtype`.",
    parts: [{
      type: "single",
      stem: "Giá trị thuộc tính tổng hợp `T.type` ở nút `T` cao nhất (ngay dưới `D`) bằng bao nhiêu?",
      options: [
        { id: "a", text: "`array(1..4, array(1..8, char))`", why: "Đúng: tầng trong cùng `T₂ → char` cho `char`, tầng giữa cho `array(1..8, char)`, tầng ngoài cho `array(1..4, array(1..8, char))`." },
        { id: "b", text: "`array(1..8, array(1..4, char))`", why: "Sai: đảo ngược chiều ngoài `[4]` và chiều trong `[8]`." },
        { id: "c", text: "`array(4..8, char)`", why: "Sai: mỗi bậc `array[num] of T₁` lồng một cấu tử `array` mới." },
        { id: "d", text: "`array(1..4, char)`", why: "Thiếu chiều `[8]`." }
      ],
      answer: ["a"],
      explanation: "Thuộc tính tổng hợp `T.type` tính từ dưới lên bắt đầu từ `T₂ → char`."
    }, {
      type: "single",
      stem: "Khi các thao tác `addtype` được thực hiện theo thứ tự từ trên xuống trong nhánh `L`, hai lệnh nào được gọi?",
      options: [
        { id: "a", text: "`addtype(q.entry, array(1..4, array(1..8, char)))` tại `L` trên, rồi `addtype(p.entry, array(1..4, array(1..8, char)))` tại `L₁` dưới", why: "Đúng: do `L → L₁ , id` đệ quy trái nên `q` ở nút `L` trên, truyền `L₁.in = L.in` xuống cho `p` ở nút `L → id` dưới." },
        { id: "b", text: "`addtype(p.entry, array(1..4, char))` và `addtype(q.entry, array(1..8, char))`", why: "Sai: cả `p` và `q` đều có cùng kiểu mảng 2 chiều." },
        { id: "c", text: "Chỉ gọi `addtype` một lần tại nút `D`", why: "Sai: mỗi biến trong danh sách `L` được `addtype` tại nút `L` tương ứng." }
      ],
      answer: ["a"],
      explanation: "`L.in` truyền kế thừa từ trên xuống nên cả `q` và `p` đều nhận đầy đủ kiểu mảng hai chiều."
    }],
    solution: "**(1) Tính thuộc tính tổng hợp ở nhánh `T` (từ dưới lên):**\n- `T₂ → char`: `T₂.type = char`.\n- `T₁ → array [8] of T₂`: `T₁.type = array(1..8, char)`.\n- `T → array [4] of T₁`: `T.type = array(1..4, array(1..8, char))`.\n\n**(2) Truyền thuộc tính kế thừa `in` sang nhánh `L` (từ trên xuống):**\n- Tại gốc `D → T L`: gán `L.in = T.type = array(1..4, array(1..8, char))`.\n- Tại `L → L₁ , id(q)`: gán `L₁.in = array(1..4, array(1..8, char))` và gọi `addtype(q.entry, array(1..4, array(1..8, char)))`.\n- Tại `L₁ → id(p)`: gọi `addtype(p.entry, array(1..4, array(1..8, char)))`.\n\n**(3) Cây phân tích cú pháp có chú giải:**\n```\nD\n├─ T (type = array(1..4, array(1..8, char)))\n│  ├─ array [ 4 ] of\n│  └─ T₁ (type = array(1..8, char))\n│     ├─ array [ 8 ] of\n│     └─ T₂ (type = char) ── char\n└─ L (in = array(1..4, array(1..8, char)))   ··> addtype(q.entry, L.in)\n   ├─ L₁ (in = array(1..4, array(1..8, char))) ··> addtype(p.entry, L₁.in)\n   │  └─ id (entry = p)\n   ├─ ,\n   └─ id (entry = q)\n```",
    explanation: "**Dễ mất điểm:** viết `array(1..8, array(1..4, char))` (đảo thứ tự chiều); gọi `in` là thuộc tính tổng hợp. Thứ tự gọi `addtype` ở đây là `q` rồi `p`, theo thứ tự viết hành động trong luật `L → L₁ , id`; nếu duyệt `L₁` trước rồi mới gọi `addtype(q)` thì được `p` rồi `q`, cần nói rõ cách duyệt.",
    ref: "Bài 10 tr.27–32"
  }, {
    id: "ch10-tl3", type: "scenario", level: 3, essay: true, tags: ["bieu-thuc-kieu", "kiem-tra-kieu"],
    stem: "**Tự luận 3 (Kiểm tra kiểu theo mô hình lý thuyết tr.24, 32, 34, 41, 44).** Cho chương trình mới trong ngôn ngữ mô hình:\n```\n1. a : array[10] of ↑int;\n2. i : int; c : char;\n3. fun get(p : ↑int; k : int) : int { ... }\n4. i := get(a[i], i mod 3);\n5. i := a[i]↑ + get(a, i);\n6. if a[i]↑ then i := 1\n```",
    lookup: ["ch10-tr32", "ch10-tr34", "ch10-tr41", "ch10-tr44"],
    parts: [{
      type: "single",
      stem: "Biểu thức kiểu của `a` và hàm `get` lần lượt là gì?",
      options: [
        { id: "a", text: "`a : array(1..10, pointer(int))` và `get : pointer(int) × int : int`", why: "Đúng theo cấu tử mảng, con trỏ và hàm ở tr.21–22, 32, 44." },
        { id: "b", text: "`a : pointer(array(1..10, int))` và `get : pointer(int) × int : int`", why: "Sai cấu trúc `a`: `a` là mảng các con trỏ, không phải con trỏ tới mảng." },
        { id: "c", text: "`a : array(1..10, pointer(int))` và `get : int × pointer(int) : int`", why: "Sai thứ tự hai tham số của `get`." }
      ],
      answer: ["a"],
      explanation: "`a` là `array(1..10, pointer(int))`, còn `get` nhận `(↑int, int)` trả `int`."
    }, {
      type: "single",
      stem: "Kết quả đánh giá `.type` của các dòng lệnh 4, 5, 6 lần lượt là gì?",
      options: [
        { id: "a", text: "Dòng 4: `void` (đúng); dòng 5: `type_error` (truyền `a` kiểu mảng cho tham số `p` kiểu `↑int`); dòng 6: `type_error` (`a[i]↑` có kiểu `int ≠ boolean`)", why: "Đúng: dòng 4 hợp lệ hoàn toàn; dòng 5 và dòng 6 đều sai kiểu." },
        { id: "b", text: "Dòng 4: `int`; dòng 5: `void`; dòng 6: `void`", why: "Sai ở cả ba dòng: câu lệnh hợp lệ có kiểu `void`, `a` không tự ép thành `↑int`, và `if` cần `boolean`." },
        { id: "c", text: "Dòng 4: `type_error` vì `a[i]` là `↑int`; dòng 5: `void`; dòng 6: `type_error`", why: "Sai: trong dòng 4, tham số thứ nhất của `get` đúng là `↑int` khớp với `a[i]`!" }
      ],
      answer: ["a"],
      explanation: "Dòng 4 chuẩn xác cho `void`; dòng 5 lỗi ở đối số đầu của `get(a, i)`; dòng 6 lỗi ở điều kiện `if` không phải `boolean`."
    }],
    solution: "**(1) Biểu thức kiểu của các định danh:**\n- `a`: `array(1..10, pointer(int))`\n- `i`: `int`, `c`: `char`\n- `get`: `pointer(int) × int : int`\n\n**(2) Đánh giá từng dòng lệnh:**\n- **Dòng 4 (`i := get(a[i], i mod 3)`):**\n  - `a[i]`: `i.type = int` và `a.type = array(1..10, pointer(int))` ⇒ `a[i].type = pointer(int)`.\n  - `i mod 3`: cả hai vế là `int` ⇒ `int`.\n  - `EList.type = pointer(int) × int` khớp miền xác định của `get` ⇒ `get(...).type = int`.\n  - Gán vào `i` (`int`): `int = int` ⇒ dòng 4 có kiểu **`void`** (hợp lệ).\n- **Dòng 5 (`i := a[i]↑ + get(a, i)`):**\n  - `a[i]↑`: vì `a[i].type = pointer(int)` ⇒ `a[i]↑.type = int`.\n  - `get(a, i)`: `EList.type = array(1..10, pointer(int)) × int ≠ pointer(int) × int` ⇒ `get(a, i).type = type_error`.\n  - Do đó phép `+` và phép gán nhận **`type_error`**.\n- **Dòng 6 (`if a[i]↑ then i := 1`):**\n  - `a[i]↑.type = int ≠ boolean` ⇒ vi phạm quy tắc `if` ⇒ **`type_error`**.\n\n**Kết luận:** dòng 4 đúng kiểu; dòng 5 và dòng 6 sai kiểu.",
    explanation: "**Dễ mất điểm:** coi `a` là `pointer(int)` khi truyền cho `get`; coi `int` dùng được làm điều kiện như trong C.",
    ref: "Bài 10 tr.24, 32, 34, 41, 44"
  }, {
    id: "ch10-tl4", type: "scenario", level: 4, essay: true, tags: ["kpl-symtab", "kpl-typecheck"],
    stem: "**Tự luận 4 (Kiểm tra ngữ nghĩa toàn diện chương trình KPL).** Chương trình KPL mới dưới đây đúng cú pháp nhưng chứa **5 lỗi ngữ nghĩa** thuộc **5 mã lỗi `ErrorCode` khác nhau** của bộ kiểm tra `Semantics 4`:\n```pascal\n01: PROGRAM GradeCheck;\n02: CONST MAX = 'Z';\n03:       LIMIT = -MAX;\n04: TYPE  ScoreArr = ARRAY (. 5 .) OF INTEGER;\n05: VAR   scores : ScoreArr;\n06:       i : INTEGER;\n07:       ch : CHAR;\n08: PROCEDURE Update(VAR x : INTEGER; k : INTEGER);\n09:   VAR x : INTEGER;\n10: BEGIN\n11:   x := k + 1\n12: END;\n13: FUNCTION Best(n : INTEGER) : INTEGER;\n14:   VAR m : INTEGER;\n15: BEGIN\n16:   Best := scores(. ch .)\n17: END;\n18: BEGIN\n19:   i := 1;\n20:   MAX := 10;\n21:   i := Best(1, 2);\n22:   CALL Update(i, 3)\n23: END.\n```\nHãy tìm đủ 5 dòng lỗi, ghi đúng tên mã lỗi `ERR_...` và nêu cách sửa từng dòng.\n\nTrong KPL, `(.` và `.)` là hai token bao kích thước hoặc chỉ số mảng, như `[` và `]` trong C.",
    parts: [{
      type: "single",
      stem: "Tại dòng `03` (`LIMIT = -MAX;`) và dòng `09` (`VAR x : INTEGER;` trong `Update`), hai mã lỗi lần lượt là gì?",
      options: [
        { id: "a", text: "Dòng `03`: `ERR_UNDECLARED_INT_CONSTANT`; dòng `09`: `ERR_DUPLICATE_IDENT`", why: "Đúng: `compileConstant2` thấy `MAX` có kiểu `TP_CHAR ≠ TP_INT` sau dấu `-` nên báo `ERR_UNDECLARED_INT_CONSTANT`; dòng `09` khai báo biến `x` trùng với tham số `x` cùng phạm vi `Update`." },
        { id: "b", text: "Dòng `03`: `ERR_TYPE_INCONSISTENCY`; dòng `09`: `ERR_DUPLICATE_IDENT`", why: "Sai mã lỗi dòng `03`: xem `semantics4` dòng 1735 (`compileConstant2`) báo `ERR_UNDECLARED_INT_CONSTANT`." },
        { id: "c", text: "Dòng `03`: hợp lệ (mã ASCII âm); dòng `09`: `ERR_DUPLICATE_IDENT`", why: "Sai: KPL không lấy dấu `-` trước hằng `CHAR`." }
      ],
      answer: ["a"],
      explanation: "Dòng `03` bị `compileConstant2` bắt lỗi `ERR_UNDECLARED_INT_CONSTANT`; dòng `09` bị `checkFreshIdent` bắt lỗi `ERR_DUPLICATE_IDENT`."
    }, {
      type: "single",
      stem: "Ba lỗi ở các dòng `16`, `20`, `21` lần lượt ứng với các mã lỗi nào?",
      options: [
        { id: "a", text: "Dòng `16`: `ERR_TYPE_INCONSISTENCY` (`ch` là `CHAR`); dòng `20`: `ERR_INVALID_IDENT` (`MAX` là hằng); dòng `21`: `ERR_PARAMETERS_ARGUMENTS_INCONSISTENCY` (truyền 2 đối số cho `Best` chỉ có 1 tham số)", why: "Đúng đủ cả 3 lỗi còn lại!" },
        { id: "b", text: "Dòng `16`: `ERR_INVALID_IDENT`; dòng `20`: `ERR_TYPE_INCONSISTENCY`; dòng `21`: `ERR_INVALID_ARGUMENTS`", why: "Sai cả 3 mã lỗi: chỉ số mảng sai kiểu do `checkIntType` (`ERR_TYPE_INCONSISTENCY`), gán hằng do `checkDeclaredLValueIdent` (`ERR_INVALID_IDENT`), sai số đối số do `compileArguments` (`ERR_PARAMETERS_ARGUMENTS_INCONSISTENCY`)." },
        { id: "c", text: "Dòng `16` hợp lệ nếu ép `ch` sang mã ASCII; dòng `20`: `ERR_INVALID_IDENT`; dòng `21`: `ERR_PARAMETERS_ARGUMENTS_INCONSISTENCY`", why: "Sai: KPL không tự ép `CHAR` sang `INTEGER`." }
      ],
      answer: ["a"],
      explanation: "Mỗi dòng kích hoạt đúng một mã lỗi riêng biệt trong bộ kiểm tra `Semantics 4`."
    }],
    solution: "1. **Dòng `03` (`LIMIT = -MAX;`):** `compileConstant` gặp dấu `-` rồi gọi `compileConstant2()`, kiểm tra thấy `MAX` có kiểu `TP_CHAR ≠ TP_INT` ⇒ báo **`ERR_UNDECLARED_INT_CONSTANT`**. **Cách sửa:** bỏ dấu `-` hoặc đổi `MAX` thành hằng nguyên (vd `CONST MAX = 100;`).\n2. **Dòng `09` (`VAR x : INTEGER;` trong `Update`):** tham số `x` và biến cục bộ `x` thuộc cùng phạm vi `Update` ⇒ `checkFreshIdent(\"x\")` báo **`ERR_DUPLICATE_IDENT`**. **Cách sửa:** đổi tên biến cục bộ thành tên khác (vd `t`).\n3. **Dòng `16` (`Best := scores(. ch .)`):** `compileIndexes` gọi `checkIntType(indexType)` nhưng `ch` có kiểu `TP_CHAR` ⇒ báo **`ERR_TYPE_INCONSISTENCY`**. **Cách sửa:** dùng chỉ số kiểu nguyên (vd `scores(. n .)`).\n4. **Dòng `20` (`MAX := 10;`):** `compileLValue` gọi `checkDeclaredLValueIdent(\"MAX\")`; `MAX` là `OBJ_CONSTANT` ⇒ báo **`ERR_INVALID_IDENT`**. **Cách sửa:** gán vào biến thay vì hằng (vd `i := 10;`).\n5. **Dòng `21` (`i := Best(1, 2);`):** `Best` chỉ khai báo 1 tham số `n`, nên ở đối số thứ 2 trong `compileArguments` gặp `node == NULL` ⇒ báo **`ERR_PARAMETERS_ARGUMENTS_INCONSISTENCY`**. **Cách sửa:** truyền đúng 1 đối số (vd `Best(1)`).",
    explanation: "**Dễ mất điểm:** ghi dòng 20 là lỗi kiểu (thật ra vế trái không phải biến); báo thêm lỗi ở dòng 22, trong khi `i` là biến nguyên nên truyền cho tham biến là đúng.",
    ref: "Bài 10 tr.33, 38–48; Semantics 4"
  }, {
    id: "ch10-tl5", type: "scenario", level: 4, essay: true, tags: ["kpl-typecheck"],
    stem: "**Tự luận 5 (Thiết kế & Sửa lỗi bộ kiểm tra kiểu KPL).** Trong một bài nộp thực hành `5_Semantics_Part4`, `compileTerm` bị bỏ sót việc kiểm tra kiểu cho factor đầu tiên khi có phép `*` hoặc `/` (vì `compileTerm2` trả về `void`):\n```c\nType* compileTerm(void) {\n  Type* type;\n  type = compileFactor();\n  compileTerm2();\n  return type;\n}\nvoid compileTerm2(void) {\n  Type* type;\n  switch (lookAhead->tokenType) {\n  case SB_TIMES:\n    eat(SB_TIMES);\n    type = compileFactor();\n    checkIntType(type);\n    compileTerm2();\n    break;\n  case SB_SLASH:\n    /* giống SB_TIMES, thay bằng eat(SB_SLASH) */\n  /* các case thuộc FOLLOW(Term2): break; */\n  default:\n    error(ERR_INVALID_TERM, lookAhead->lineNo, lookAhead->colNo);\n  }\n}\n```\nHãy thiết kế cách sửa hoàn chỉnh để đáp ứng đủ 4 yêu cầu trên slide trang 40:\n- Kiểu của biểu thức là kiểu của factor đầu tiên.\n- Nếu có phép toán, factor đầu bắt buộc là kiểu nguyên.\n- Các factor sau dấu phép toán cũng phải được kiểm tra là kiểu nguyên.\n- `compileExpression` trả về kiểu nguyên nếu biểu thức có ít nhất một toán tử.",
    parts: [{
      type: "single",
      stem: "Vì sao chữ ký `void compileTerm2(void)` lại gây ra lỗi ở `compileTerm`, và cách sửa đồng bộ nhất với `compileExpression2`/`compileExpression3` là gì?",
      options: [
        { id: "a", text: "Vì `compileTerm2` trả `void` nên `compileTerm` không biết có gặp `*`/`/` hay không; sửa cho `compileTerm2` trả về `Type*` (`NULL` ở nhánh `ε`, `intType` nếu có `*`/`/`) rồi ở `compileTerm` kiểm `if (type2 != NULL) checkTypeEquality(type1, type2)`", why: "Đúng: đối xứng hoàn toàn với `compileExpression2` và `compileExpression3`, đảm bảo `'A'` vẫn trả `CHAR` còn `'A' * 2` báo `ERR_TYPE_INCONSISTENCY` và mọi phép nhân đều trả `TP_INT`." },
        { id: "b", text: "Chỉ cần thêm `checkIntType(type)` vào ngay sau `type = compileFactor();` trong `compileTerm`", why: "Sai: làm vậy sẽ chặn luôn biểu thức hợp lệ chỉ có 1 factor kiểu `CHAR` như `ch := 'A';`!" },
        { id: "c", text: "Đổi `compileTerm` luôn `return intType;` sau khi gọi `compileTerm2()`", why: "Sai: vẫn làm `ch := 'A';` bị báo lỗi sai kiểu và vẫn không bắt được lỗi ở `'A' * 2`." }
      ],
      answer: ["a"],
      explanation: "Hàm `compileTerm2` cần báo lại cho `compileTerm` biết nhánh `*`/`/` có được đi qua hay không (giống hệt cơ chế trả về `NULL` vs `Type*` ở `compileExpression3`)."
    }, {
      type: "single",
      stem: "Kiểm vết bản sửa chuẩn trên ba biểu thức: (1) `'A'`, (2) `'A' * 2`, (3) `6 / 2`: kết quả `compileTerm` lần lượt trả về gì?",
      options: [
        { id: "a", text: "`'A'` → `charType`; `'A' * 2` → báo `ERR_TYPE_INCONSISTENCY`; `6 / 2` → `intType`", why: "Đúng: khớp cả 4 gạch đầu dòng của slide trang 40." },
        { id: "b", text: "`'A'` → `intType`; `'A' * 2` → báo lỗi; `6 / 2` → `intType`", why: "Sai: `'A'` không có toán tử phải giữ nguyên kiểu `charType`." },
        { id: "c", text: "`'A'` → `charType`; `'A' * 2` → `charType`; `6 / 2` → `intType`", why: "Đây là hành vi của code C bị lỗi trước khi sửa." }
      ],
      answer: ["a"],
      explanation: "Khi không có `*`/`/`, `compileTerm2` vào nhánh `FOLLOW` trả `NULL` nên giữ nguyên `type1`; khi có `*`/`/`, `compileTerm2` trả `TP_INT` buộc `type1` phải tương thích với `TP_INT`."
    }],
    solution: "**1. Phân tích nguyên nhân:**\nỞ `compileExpression2`/`compileExpression3`, `compileExpression3` trả `NULL` khi vào nhánh `ε` (`FOLLOW`) và trả `Type*` (`TP_INT`) khi có `+`/`-`, nhờ đó `compileExpression2` biết lúc nào cần kiểm `checkTypeEquality(type1, type2)`. Ngược lại, `compileTerm2` trả `void` khiến `compileTerm` mù thông tin, làm `'A' * 2` lọt qua.\n\n**2. Cách sửa chuẩn (đối xứng với `compileExpression2`/`3`):**\n```c\nType* compileTerm(void) {\n  Type* type1 = compileFactor();\n  Type* type2 = compileTerm2();\n  if (type2 != NULL) checkTypeEquality(type1, type2);\n  return type1;\n}\n\nType* compileTerm2(void) {\n  Type *type1, *type2;\n  switch (lookAhead->tokenType) {\n  case SB_TIMES:\n    eat(SB_TIMES);\n    type1 = compileFactor(); checkIntType(type1);\n    type2 = compileTerm2(); if (type2 != NULL) checkIntType(type2);\n    return type1;\n  case SB_SLASH:\n    eat(SB_SLASH);\n    type1 = compileFactor(); checkIntType(type1);\n    type2 = compileTerm2(); if (type2 != NULL) checkIntType(type2);\n    return type1;\n  /* FOLLOW(Term2): nhánh rỗng */\n  case SB_PLUS: case SB_MINUS:\n  case KW_TO: case KW_DO:\n  case SB_RPAR: case SB_COMMA:\n  case SB_EQ: case SB_NEQ: case SB_LE: case SB_LT: case SB_GE: case SB_GT:\n  case SB_RSEL: case SB_SEMICOLON:\n  case KW_END: case KW_ELSE: case KW_THEN:\n    return NULL;\n  default:\n    error(ERR_INVALID_TERM, lookAhead->lineNo, lookAhead->colNo);\n    return NULL;\n  }\n}\n```\n\n**3. Kiểm vết:**\n- `'A'`: `type1 = charType`, `compileTerm2` vào nhánh `FOLLOW` trả `NULL` ⇒ trả về `charType`.\n- `'A' * 2`: `type1 = charType`, `compileTerm2` kiểm `2` (`intType`) rồi trả `intType` ⇒ `checkTypeEquality(charType, intType)` báo **`ERR_TYPE_INCONSISTENCY`**.\n- `6 / 2`: `type1 = intType`, `type2 = intType` ⇒ hợp lệ, trả về `intType`.",
    explanation: "**Cũng chấp nhận:** giữ `void compileTerm2(void)` nhưng trong `compileTerm` kiểm `if (lookAhead->tokenType == SB_TIMES || lookAhead->tokenType == SB_SLASH) checkIntType(type);` ngay trước khi gọi `compileTerm2()`.\n\n**Dễ mất điểm:** luôn gọi `checkIntType(type1)` trong `compileTerm`, làm biểu thức chỉ có `'A'` bị báo sai.",
    ref: "Bài 10 tr.40; Semantics 4"
  }, {
    id: "ch10-tl6", type: "scenario", level: 4, adv: true, essay: true, tags: ["thiet-ke-sdd", "thuoc-tinh-tong-hop-ke-thua", "dinh-nghia-tua-cu-phap", "tham-tri-tham-bien"],
    stem: "**Tự luận 6 (Viết luật kiểm đối số của tham biến).** Cho văn phạm lời gọi thủ tục:\n```\ncall → id ( Args )\nArgs → Args₁ , E | E\nE    → id | id [ E₁ ] | E₁ + E₂ | num | ( E₁ )\n```\n`kinds(id.name)` trả về danh sách loại tham số hình thức, mỗi phần tử là `tri` (tham trị) hoặc `bien` (tham biến). Quy định: đối số ứng với `bien` phải có dạng `id` hoặc `id [ E ]`; số đối số phải bằng số tham số. Không xét kiểu dữ liệu; mọi `id` trong `E` là tên biến.\n(1) Chọn thuộc tính, ghi loại (tổng hợp / kế thừa) và ý nghĩa. (2) Viết luật ngữ nghĩa cho **mọi** sản xuất để `call.ok` đúng khi và chỉ khi lời gọi hợp lệ. (3) Với `kinds(p) = [bien, tri]`, tính `ok` cho `p(a[x+1], y)`, `p(x+1, a[i])`, `p(x)`, `p((x), 1)`. (4) Trong `compileArgument(Object *param)` của KPL, `param` đóng vai trò của thuộc tính nào?\n\n**Thang điểm (10):** (1) 2; (2) 4; (3) 3; (4) 1.",
    parts: [{
      type: "single",
      stem: "(1) Bộ thuộc tính nào dùng được?",
      options: [
        { id: "a", text: "`Args.ds` (danh sách loại tham số) kế thừa; `Args.n` (số đối số), `Args.ok`, `E.lv` (có phải L-value) tổng hợp", why: "Đúng: loại tham số biết từ tên thủ tục ở trên và phải đưa xuống; còn lại tính từ con lên." },
        { id: "b", text: "`E.lv` kế thừa; `Args.ds`, `Args.n`, `Args.ok` tổng hợp", why: "Sai: dạng của `E` do chính các con của `E` quyết định, còn `ds` không tính được từ các đối số." },
        { id: "c", text: "Chỉ cần `E.lv`; `call.ok` là `and` của mọi `E.lv`", why: "Sai: như vậy tham trị cũng không nhận được biểu thức `x + 1`, và không kiểm số đối số." }
      ],
      answer: ["a"],
      explanation: "Cách khác cũng đúng: chỉ dùng tổng hợp, cho `Args.lvs` là danh sách các `lv` rồi so một lần với `kinds` ở `call`."
    }, {
      type: "single",
      stem: "(2) Luật nào đúng cho `E → id [ E₁ ]`?",
      options: [
        { id: "a", text: "`E.lv = true`", why: "Đúng: phần tử mảng luôn là L-value, bất kể biểu thức chỉ số." },
        { id: "b", text: "`E.lv = E₁.lv`", why: "Sai: `a[x+1]` sẽ bị coi không phải L-value." },
        { id: "c", text: "`E.lv = false`", why: "Sai: đề cho phép `id [ E ]` làm đối số của tham biến." }
      ],
      answer: ["a"],
      explanation: "Tính chất L-value của `a[E]` không phụ thuộc `E`."
    }, {
      type: "single",
      stem: "(3) Với `kinds(p) = [bien, tri]`, `ok` của `p(a[x+1], y)`, `p(x+1, a[i])`, `p(x)`, `p((x), 1)` lần lượt là gì?",
      options: [
        { id: "a", text: "đúng, sai, sai, sai", why: "Đúng: lời gọi 2 truyền biểu thức cho tham biến; lời gọi 3 thiếu đối số; lời gọi 4 có ngoặc nên không thuộc hai dạng cho phép." },
        { id: "b", text: "đúng, sai, sai, đúng", why: "Sai: `(x)` không có dạng `id` hay `id [ E ]`." },
        { id: "c", text: "đúng, sai, đúng, sai", why: "Sai: quên so số đối số với số tham số." },
        { id: "d", text: "sai, sai, sai, sai", why: "Sai: `a[x+1]` là phần tử mảng, hợp lệ cho tham biến." }
      ],
      answer: ["a"],
      explanation: "Chỉ lời gọi đầu tiên thỏa cả hai quy định."
    }],
    solution: "**(1)** `Args.ds`: danh sách loại tham số, **kế thừa**. `Args.n`: số đối số, `Args.ok`: các đối số đã xét đều hợp lệ, `E.lv`: `E` có dạng L-value; cả ba **tổng hợp**.\n\n**(2)** Đặt `hop(ds, n, lv) = n ≤ len(ds) and (ds[n] = tri or lv)`.\n```\ncall → id ( Args )  { Args.ds = kinds(id.name) ;\n                      call.ok = Args.ok and Args.n = len(Args.ds) }\nArgs → Args₁ , E    { Args₁.ds = Args.ds ; Args.n = Args₁.n + 1 ;\n                      Args.ok = Args₁.ok and hop(Args.ds, Args.n, E.lv) }\nArgs → E            { Args.n = 1 ; Args.ok = hop(Args.ds, 1, E.lv) }\nE → id              { E.lv = true }\nE → id [ E₁ ]       { E.lv = true }\nE → E₁ + E₂         { E.lv = false }\nE → num             { E.lv = false }\nE → ( E₁ )          { E.lv = false }\n```\n**(3)** Với `kinds(p) = [bien, tri]`:\n- `p(a[x+1], y)`: đối số 1 có dạng `id [ E ]` nên `lv = true`, hợp với `bien`; đối số 2 ứng với `tri`; `n = 2`. ⇒ `ok` **đúng**.\n- `p(x+1, a[i])`: đối số 1 có dạng `E + E` nên `lv = false`, không hợp với `bien`. ⇒ `ok` **sai**.\n- `p(x)`: đối số 1 hợp lệ nhưng `n = 1` khác độ dài 2 của `ds`. ⇒ `ok` **sai**.\n- `p((x), 1)`: đối số 1 có dạng `( E )` nên `lv = false`. ⇒ `ok` **sai**.\n\n**(4)** `param` là phần tử thứ `n` của `ds`: thông tin **kế thừa** được `compileArguments` truyền xuống.",
    explanation: "**Cũng chấp nhận:** chỉ dùng tổng hợp với danh sách `Args.lvs`, so một lần ở `call`.\n\n**Sai hay gặp:** viết `E.lv = E₁.lv` cho `id [ E₁ ]` (làm `p(a[x+1], y)` bị báo sai); không so `Args.n` với độ dài `ds` (làm `p(x)` thành đúng); coi `(x)` là L-value.\n\n**Liên hệ KPL:** bộ kiểm tra thật không tính `lv` mà gọi `compileLValue()` khi gặp tham biến. Vì vậy với thủ tục có một tham biến, `CALL P(X + 1)` bị báo thiếu dấu `)`, không báo sai kiểu.\n\nTheo dạng Oslo INF5110 (đề 2006, câu 4c), mở rộng sang nhiều đối số.",
    ref: "Bài 10 tr.25–26, 44, 47–48"
  }, {
    id: "ch10-tl7", type: "scenario", level: 4, adv: true, essay: true, tags: ["thiet-ke-sdd", "thuoc-tinh-tong-hop-ke-thua", "dinh-nghia-tua-cu-phap"],
    stem: "**Tự luận 7 (Viết luật kiểm `break n`).** Xét một ngôn ngữ giả định (KPL không có `break`):\n```\nP → S\nS → while id do S₁ | begin L end | break num | id := num\nL → L₁ ; S | S\n```\n`break n` thoát khỏi `n` vòng `while` bao quanh nó; hợp lệ khi `1 ≤ n ≤` số vòng `while` đang bao quanh.\n(1) Viết luật tính `P.ok` (mọi `break` đều hợp lệ) và `P.cao` (số vòng `while` lồng nhau sâu nhất). (2) Tính cho chương trình dưới, ghi độ sâu và kết quả tại từng `break`. (3) Bạn A không dùng thuộc tính kế thừa mà viết `S → break num { S.ok = num.val ≤ S.cao }`. Sai ở đâu? (4) Muốn thêm `break n` vào bộ dịch đệ quy xuống kiểu KPL thì truyền độ sâu bằng cách nào?\n```\nbegin\n  while a do begin\n    break 1 ;\n    while b do begin break 2 ; x := 1 end ;\n    break 2\n  end ;\n  break 1\nend\n```\n\n**Thang điểm (10):** (1) 4; (2) 3; (3) 2; (4) 1.",
    parts: [{
      type: "single",
      stem: "(1) Đặt `S.sau` là số vòng `while` đang bao quanh `S`. Luật nào đúng cho `S → while id do S₁`?",
      options: [
        { id: "a", text: "`S₁.sau = S.sau + 1 ; S.ok = S₁.ok ; S.cao = S₁.cao + 1`", why: "Đúng: `sau` tăng khi đi **xuống** vào thân, `cao` tăng khi đi **lên**." },
        { id: "b", text: "`S.sau = S₁.sau + 1 ; S.ok = S₁.ok ; S.cao = S₁.cao + 1`", why: "Sai: số vòng bao quanh phải truyền từ ngoài vào trong." },
        { id: "c", text: "`S₁.sau = S.sau ; S.ok = S₁.ok ; S.cao = S₁.cao`", why: "Sai: không đếm chính vòng `while` này." }
      ],
      answer: ["a"],
      explanation: "`sau` là thuộc tính kế thừa, `ok` và `cao` là tổng hợp."
    }, {
      type: "single",
      stem: "(2) Kết quả của bốn lệnh `break` theo thứ tự xuất hiện, và `P.cao`?",
      options: [
        { id: "a", text: "đúng, đúng, sai, sai; `P.cao = 2`", why: "Đúng: độ sâu lần lượt là 1, 2, 1, 0." },
        { id: "b", text: "đúng, đúng, đúng, sai; `P.cao = 2`", why: "Sai: `break 2` thứ hai nằm sau vòng `b`, chỉ còn một vòng `a` bao quanh." },
        { id: "c", text: "đúng, đúng, sai, đúng; `P.cao = 2`", why: "Sai: `break 1` cuối nằm ngoài mọi vòng lặp." },
        { id: "d", text: "đúng, đúng, sai, sai; `P.cao = 3`", why: "Sai: chỉ có hai vòng `while` lồng nhau." }
      ],
      answer: ["a"],
      explanation: "Do đó `P.ok` là sai."
    }, {
      type: "single",
      stem: "(3) Luật của bạn A sai ở đâu?",
      options: [
        { id: "a", text: "`S.cao` đo số vòng **bên trong** `S`; tại `break` nó luôn bằng 0 nên mọi `break` đều bị báo sai, kể cả `while a do break 1`", why: "Đúng: cần số vòng bao **ngoài**, không phải bên trong." },
        { id: "b", text: "Không thể kiểm `break n` nếu chỉ dùng thuộc tính tổng hợp", why: "Sai: làm được, với `S.can` là số vòng còn thiếu (xem lời giải)." },
        { id: "c", text: "Luật đúng, chỉ thiếu điều kiện `num.val ≥ 1`", why: "Sai: thêm điều kiện đó thì mọi `break` vẫn bị báo sai." }
      ],
      answer: ["a"],
      explanation: "`break` là nút không có vòng lặp nào bên trong nên `cao = 0`."
    }],
    solution: "**(1)** `sau` kế thừa; `ok`, `cao` tổng hợp.\n```\nP → S               { S.sau = 0 ; P.ok = S.ok ; P.cao = S.cao }\nS → while id do S₁  { S₁.sau = S.sau + 1 ; S.ok = S₁.ok ;\n                      S.cao = S₁.cao + 1 }\nS → begin L end     { L.sau = S.sau ; S.ok = L.ok ; S.cao = L.cao }\nS → break num       { S.ok = (1 ≤ num.val ≤ S.sau) ; S.cao = 0 }\nS → id := num       { S.ok = true ; S.cao = 0 }\nL → L₁ ; S          { L₁.sau = L.sau ; S.sau = L.sau ;\n                      L.ok = L₁.ok and S.ok ;\n                      L.cao = max(L₁.cao, S.cao) }\nL → S               { S.sau = L.sau ; L.ok = S.ok ; L.cao = S.cao }\n```\n**(2)** Tính `sau` từ gốc xuống:\n```\nLệnh                         sau   Kiểm          Kết quả\nbreak 1 (đầu vòng a)         1     1 ≤ 1 ≤ 1     đúng\nbreak 2 (trong vòng b)       2     1 ≤ 2 ≤ 2     đúng\nbreak 2 (sau vòng b)         1     1 ≤ 2 ≤ 1     sai\nbreak 1 (sau vòng a)         0     1 ≤ 1 ≤ 0     sai\n```\nCó `break` sai nên `P.ok = false`. Vòng `b` lồng trong vòng `a` nên `P.cao = 2`.\n\n**(3)** `S.cao` nhìn vào trong, còn `break` cần biết bên ngoài. Tại `S → break num` luôn có `S.cao = 0`, mà `num.val ≥ 1`, nên mọi `break` đều bị báo sai, kể cả `break 1` nằm ngay trong một vòng `while`. Phải dùng thuộc tính kế thừa `S.sau`.\n\n**(4)** Thêm tham số độ sâu cho `compileStatement`, tăng 1 khi `compileWhileSt` dịch thân vòng lặp (vai trò của thuộc tính kế thừa). Biến toàn cục tăng trước và giảm sau khi dịch thân cũng được.",
    explanation: "**Cũng chấp nhận ở (1):** kiểm `ok` chỉ bằng thuộc tính tổng hợp: `S.can` là số vòng còn thiếu; `break n` cho `n`; `while` cho `max(0, S₁.can - 1)`; danh sách lấy `max`; hợp lệ khi `can = 0` ở gốc và mọi `n ≥ 1`.\n\n**Sai hay gặp:** tăng `sau` ở `begin`; quên truyền `sau` cho `L₁`; coi `break 2` thứ hai là đúng vì chương trình có hai vòng.\n\nTheo dạng Oslo INF5110 (2022, series 5, bài 4: đưa ngữ cảnh bao ngoài xuống bằng thuộc tính kế thừa).",
    ref: "Bài 10 tr.25–26, 41"
  },

  /* ---- Câu cơ bản bổ sung (mức 1–2), thiết kế: design/ch10-co-ban.md ---- */
  {
    id: "ch10-q47", type: "single", level: 1, tags: ["pham-vi"],
    stem: "**Phạm vi ảnh hưởng** của một định danh là gì?",
    options: [
      { id: "a", text: "Phần chương trình có thể truy cập tới định danh đó", why: "Đúng định nghĩa trang 5." },
      { id: "b", text: "Vùng nhớ được cấp phát cho định danh khi chạy", why: "Đó là nơi lưu giá trị, không phải phạm vi." },
      { id: "c", text: "Tập giá trị mà định danh có thể nhận", why: "Đó là miền giá trị, do kiểu quyết định." },
      { id: "d", text: "Khoảng thời gian định danh tồn tại trong bộ nhớ", why: "Đó là thời gian sống của biến, khác với phạm vi." }
    ],
    answer: ["a"],
    explanation: "Phạm vi nói về **chỗ nào trong chương trình** dùng được tên đó.",
    ref: "Bài 10 tr.5"
  }, {
    id: "ch10-q48", type: "single", level: 1, tags: ["pham-vi", "pham-vi-dong"],
    stem: "Trong ngôn ngữ quản lý **phạm vi động**, khi gặp một định danh, thông tin của nó được tìm ở đâu?",
    options: [
      { id: "a", text: "Trong stack chứa các bản hoạt động", why: "Đúng như trang 6." },
      { id: "b", text: "Trong các khối bao quanh chỗ viết định danh", why: "Đó là cách của phạm vi tĩnh." },
      { id: "c", text: "Trong danh sách từ khóa của ngôn ngữ", why: "Từ khóa không chứa thông tin về biến." },
      { id: "d", text: "Trong cây phân tích cú pháp của chương trình", why: "Phạm vi động được xác định khi chạy, không dựa vào cây cú pháp." }
    ],
    answer: ["a"],
    explanation: "Phạm vi động phụ thuộc chuỗi lời gọi lúc chạy, nên phải tìm trong stack.",
    ref: "Bài 10 tr.6"
  }, {
    id: "ch10-q49", type: "multi", level: 1, partial: true, tags: ["pham-vi-dong"],
    stem: "Theo slide, những ngôn ngữ nào cho phép quản lý **phạm vi động**?",
    options: [
      { id: "a", text: "Lisp", why: "Có trên trang 6." },
      { id: "b", text: "Snobol", why: "Có trên trang 6." },
      { id: "c", text: "Perl, khi dùng một số từ khóa đặc biệt", why: "Có trên trang 6." },
      { id: "d", text: "Pascal", why: "Pascal dùng phạm vi tĩnh, theo luật lồng nhau gần nhất." },
      { id: "e", text: "C", why: "C dùng phạm vi tĩnh." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Phần lớn ngôn ngữ dùng phạm vi tĩnh; slide chỉ nêu ba ngoại lệ này.",
    ref: "Bài 10 tr.6"
  }, {
    id: "ch10-q50", type: "single", level: 1, tags: ["khoi", "pham-vi"],
    stem: "Theo slide, **khối** trong ngôn ngữ lập trình là gì?",
    options: [
      { id: "a", text: "Tập các cấu trúc ngôn ngữ có chứa khai báo", why: "Đúng định nghĩa trang 10." },
      { id: "b", text: "Dãy lệnh nằm giữa hai lệnh nhảy", why: "Gần với khối cơ bản của Bài 12, không phải khối ở đây." },
      { id: "c", text: "Vùng nhớ dành cho một chương trình con", why: "Đó là bản hoạt động." },
      { id: "d", text: "Nhóm các từ tố nằm trên cùng một dòng", why: "Cách xuống dòng không tạo ra khối." }
    ],
    answer: ["a"],
    explanation: "Đừng nhầm với **khối cơ bản** của phần tối ưu mã.",
    ref: "Bài 10 tr.10"
  }, {
    id: "ch10-q51", type: "table", level: 1, mode: "text", tags: ["bang-ky-hieu", "pham-vi"],
    stem: "Ghép mỗi mô tả với thao tác xây dựng bảng ký hiệu. Gõ `VAO` = vào phạm vi, `KB` = xử lý khai báo, `SD` = xử lý việc sử dụng định danh, `RA` = ra khỏi phạm vi.",
    corner: "Mô tả", cols: ["Thao tác"],
    rows: ["Tạo một phạm vi mới lồng trong phạm vi đang xét", "Thêm một định danh vào bảng của phạm vi hiện hành", "Tìm định danh từ phạm vi hiện hành ra các phạm vi ngoài", "Trở lại phạm vi bao ngoài"],
    answer: { "0|0": "VAO", "1|0": "KB", "2|0": "SD", "3|0": "RA" },
    explanation: "Khai báo chỉ động tới phạm vi hiện hành; sử dụng thì tìm dần ra ngoài.",
    ref: "Bài 10 tr.13"
  }, {
    id: "ch10-q52", type: "single", level: 2, tags: ["bang-ky-hieu", "pham-vi"],
    stem: "Chương trình KPL khai báo `VAR X : INTEGER;`. Thủ tục `P` bên trong khai báo `VAR X : CHAR;`. Sau khi bộ phân tích **ra khỏi** `P`, tra cứu `X` cho kết quả nào?",
    options: [
      { id: "a", text: "`X` kiểu `INTEGER` của chương trình", why: "Đúng: khai báo ở ngoài không bị ghi đè." },
      { id: "b", text: "`X` kiểu `CHAR` của `P`", why: "Phạm vi của `P` đã đóng, không còn được tra." },
      { id: "c", text: "Không tìm thấy `X` trong phạm vi nào", why: "Khai báo của chương trình vẫn còn nguyên." },
      { id: "d", text: "Lỗi khai báo hai định danh trùng tên", why: "Hai khai báo nằm ở hai phạm vi khác nhau nên không trùng." }
    ],
    answer: ["a"],
    explanation: "`insert` không ghi đè khai báo trước, nên ra khỏi `P` thì khai báo ngoài lại có hiệu lực.",
    ref: "Bài 10 tr.13–14"
  }, {
    id: "ch10-q53", type: "single", level: 1, tags: ["bang-ky-hieu"],
    stem: "Trong ví dụ `sort`, bảng ký hiệu lưu những thông tin nào về **biến** `a`?",
    options: [
      { id: "a", text: "Loại đối tượng, kiểu, địa chỉ lưu trữ", why: "Đúng như trang 12." },
      { id: "b", text: "Loại đối tượng, kiểu trả về, danh sách tham số", why: "Đó là thông tin của hàm, thủ tục." },
      { id: "c", text: "Tên biến và giá trị hiện tại", why: "Giá trị chỉ có khi chạy, trình biên dịch không biết." },
      { id: "d", text: "Số lần biến được dùng trong chương trình", why: "Slide không nêu thông tin này." }
    ],
    answer: ["a"],
    explanation: "Mỗi loại đối tượng cần một nhóm thông tin riêng.",
    ref: "Bài 10 tr.12"
  }, {
    id: "ch10-q54", type: "multi", level: 2, partial: true, tags: ["bang-ky-hieu", "pham-vi"],
    stem: "Cho chương trình KPL (thân các khối lược bớt):\n```pascal\nPROGRAM VIDU;\nVAR TONG : INTEGER;\nPROCEDURE XULY(SO : INTEGER);\n  VAR KT : CHAR;\n  FUNCTION TINH(N : INTEGER) : INTEGER;\n  ...\n```\nNhững định danh nào nằm trong bảng ký hiệu của **phạm vi `XULY`**?",
    options: [
      { id: "a", text: "`SO`", why: "Tham số của `XULY` thuộc phạm vi của `XULY`." },
      { id: "b", text: "`KT`", why: "Biến địa phương của `XULY`." },
      { id: "c", text: "`TINH`", why: "`TINH` được khai báo bên trong `XULY`." },
      { id: "d", text: "`TONG`", why: "Khai báo ở chương trình, thuộc phạm vi `VIDU`." },
      { id: "e", text: "`N`", why: "Tham số của `TINH`, thuộc phạm vi của `TINH`." },
      { id: "f", text: "`XULY`", why: "Tên `XULY` được khai báo ở phạm vi `VIDU`." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Tên chương trình con thuộc phạm vi **chứa** khai báo của nó; tham số thuộc phạm vi của chính nó.",
    ref: "Bài 10 tr.11–12"
  }, {
    id: "ch10-q55", type: "single", level: 1, tags: ["kiem-tra-kieu"],
    stem: "Bộ kiểm tra kiểu được xây dựng dựa trên hai thành phần nào?",
    options: [
      { id: "a", text: "Các biểu thức kiểu và bộ luật định kiểu cho các cấu trúc", why: "Đúng như trang 19." },
      { id: "b", text: "Bảng phân tích LL(1) và stack", why: "Đó là thành phần của bộ phân tích cú pháp." },
      { id: "c", text: "Các biểu thức chính quy và ôtômat hữu hạn đoán nhận từ tố", why: "Đó là công cụ của phân tích từ vựng." },
      { id: "d", text: "Tập lệnh máy và cách cấp phát bộ nhớ", why: "Đó là phần của sinh mã đích." }
    ],
    answer: ["a"],
    explanation: "Biểu thức kiểu mô tả kiểu; bộ luật cho biết cấu trúc nào có kiểu gì.",
    ref: "Bài 10 tr.19"
  }, {
    id: "ch10-q56", type: "multi", level: 1, partial: true, tags: ["pham-vi", "bang-ky-hieu"],
    stem: "Khi chương trình **sử dụng** một định danh, trình biên dịch cần kiểm tra những gì?",
    options: [
      { id: "a", text: "Định danh đã được khai báo chưa", why: "Đúng như trang 8." },
      { id: "b", text: "Khai báo của nó có tương thích với cách dùng không", why: "Đúng như trang 8." },
      { id: "c", text: "Phạm vi hiện hành đã có định danh trùng tên chưa", why: "Câu hỏi này đặt ra khi **khai báo**, không phải khi sử dụng." },
      { id: "d", text: "Định danh có dài hơn các định danh khác không", why: "Độ dài tên không phải vấn đề ngữ nghĩa." }
    ],
    answer: ["a", "b"],
    explanation: "Trùng tên là vấn đề của khai báo; chưa khai báo và dùng sai loại là vấn đề của sử dụng.",
    ref: "Bài 10 tr.8"
  }, {
    id: "ch10-q57", type: "single", level: 2, tags: ["bieu-thuc-kieu"],
    stem: "Theo mô hình ở trang 32, khai báo `x : array[4] of ↑char` gán cho `x` biểu thức kiểu nào?",
    lookup: ["ch10-tr32"],
    options: [
      { id: "a", text: "`array(1..4, pointer(char))`", why: "Đúng: phần tử của mảng là con trỏ tới `char`." },
      { id: "b", text: "`pointer(array(1..4, char))`", why: "Đây là con trỏ tới một mảng, đảo thứ tự hai cấu tử." },
      { id: "c", text: "`array(1..4, char)`", why: "Bỏ sót `↑`." },
      { id: "d", text: "`array(0..3, pointer(char))`", why: "Quy tắc ghi miền chỉ số là `1..num.val`." }
    ],
    answer: ["a"],
    explanation: "Tính từ trong ra: `char`, `↑char` thành `pointer(char)`, rồi bọc trong `array`.",
    ref: "Bài 10 tr.32"
  }, {
    id: "ch10-q58", type: "single", level: 2, tags: ["bieu-thuc-kieu", "kiem-tra-kieu"],
    stem: "Trong mô hình kiểm tra kiểu của hàm, danh sách tham số `a : int; b : char` (sản xuất `D → D₁ ; D₂`) có `D.type` là gì?",
    answerImages: ["ch10-tr44"],
    options: [
      { id: "a", text: "`int × char`", why: "Đúng: `D.type := D₁.type × D₂.type`." },
      { id: "b", text: "`char × int`", why: "Thứ tự trong tích theo đúng thứ tự khai báo." },
      { id: "c", text: "`int : char`", why: "Dấu `:` dùng cho kiểu hàm, nối miền xác định với kiểu trả về." },
      { id: "d", text: "`array(int, char)`", why: "`array` cần miền chỉ số và kiểu phần tử." }
    ],
    answer: ["a"],
    explanation: "Kiểu của danh sách tham số là tích Descartes các kiểu thành phần.",
    ref: "Bài 10 tr.44"
  }, {
    id: "ch10-q59", type: "single", level: 2, tags: ["kiem-tra-kieu"],
    stem: "Mô hình kiểm tra kiểu ở trang 34 có quy tắc:\n```\nE → E₁ mod E₂   E.type := if E₁.type = int and E₂.type = int\n                          then int else type_error\n```\nVới `E → E₁ mod E₂`, `E₁.type = int` và `E₂.type = char` thì `E.type` là gì?",
    answerImages: ["ch10-tr34"],
    options: [
      { id: "a", text: "`type_error`", why: "Đúng: quy tắc đòi cả hai toán hạng là `int`." },
      { id: "b", text: "`int`", why: "Chỉ đúng khi cả hai toán hạng là `int`." },
      { id: "c", text: "`char`", why: "Quy tắc không lấy kiểu của toán hạng thứ hai." },
      { id: "d", text: "`void`", why: "`void` là kiểu của lệnh hợp lệ, không phải của biểu thức." }
    ],
    answer: ["a"],
    explanation: "Mô hình này không tự chuyển `char` thành `int`.",
    ref: "Bài 10 tr.34"
  }, {
    id: "ch10-q60", type: "table", level: 1, mode: "text", tags: ["kiem-tra-kieu", "thuoc-tinh"],
    stem: "Theo mô hình ở trang 34, `E.type` lấy từ đâu trong mỗi sản xuất? Gõ `CHAR` = kiểu `char`, `INT` = kiểu `int`, `TRA` = tra trong bảng ký hiệu.",
    answerImages: ["ch10-tr34"],
    corner: "Sản xuất", cols: ["`E.type`"],
    rows: ["`E → literal`", "`E → num`", "`E → id`"],
    answer: { "0|0": "CHAR", "1|0": "INT", "2|0": "TRA" },
    explanation: "Hằng tự cho biết kiểu; định danh thì phải dùng `lookup(id.entry)`.",
    ref: "Bài 10 tr.34"
  }, {
    id: "ch10-q61", type: "single", level: 2, tags: ["kiem-tra-kieu", "bieu-thuc-kieu"],
    stem: "Trong mô hình kiểm tra kiểu ở trang 34, `pointer(t)` là kiểu con trỏ trỏ tới đối tượng kiểu `t`, còn `E₁↑` là đối tượng mà `E₁` trỏ tới. Quy tắc cho phép truy cập phần tử mảng, để đối chiếu cách viết:\n```\nE → E₁[E₂]   E.type := if E₂.type = int and E₁.type = array(s, t)\n                       then t else type_error\n```\nSuy ra tương tự: khi nào `E → E₁↑` **không** cho `type_error`, và `E.type` khi đó là gì?",
    answerImages: ["ch10-tr34"],
    options: [
      { id: "a", text: "Khi `E₁.type = pointer(t)`; `E.type = t`", why: "Đúng: lấy kiểu của đối tượng được trỏ tới." },
      { id: "b", text: "Khi `E₁.type = pointer(t)`; `E.type = pointer(t)`", why: "Sau khi lấy giá trị qua con trỏ thì bỏ đi một lớp `pointer`." },
      { id: "c", text: "Khi `E₁.type = t` bất kỳ; `E.type = pointer(t)`", why: "Đó là chiều ngược lại: tạo kiểu con trỏ trong khai báo." },
      { id: "d", text: "Khi `E₁.type = int`; `E.type = int`", why: "Số nguyên không phải con trỏ nên không dùng `↑` được." }
    ],
    answer: ["a"],
    explanation: "`↑` sau biểu thức lấy đối tượng mà con trỏ trỏ tới.",
    ref: "Bài 10 tr.34"
  }, {
    id: "ch10-q62", type: "single", level: 2, tags: ["kiem-tra-kieu"],
    stem: "Với `S → if E then S₁`, biết `E.type = boolean` và `S₁.type = type_error`. `S.type` là gì?",
    answerImages: ["ch10-tr41"],
    options: [
      { id: "a", text: "`type_error`", why: "Đúng: điều kiện hợp lệ nên `S.type := S₁.type`." },
      { id: "b", text: "`void`", why: "Chỉ khi `S₁` cũng đúng kiểu." },
      { id: "c", text: "`boolean`", why: "Kiểu của điều kiện không trở thành kiểu của lệnh." },
      { id: "d", text: "Không xác định", why: "Quy tắc cho kết quả trong mọi trường hợp." }
    ],
    answer: ["a"],
    explanation: "Lệnh `if` chỉ đúng kiểu khi cả điều kiện lẫn lệnh bên trong đúng kiểu.",
    ref: "Bài 10 tr.41"
  }, {
    id: "ch10-q63", type: "single", level: 1, tags: ["sdd", "thuoc-tinh"],
    stem: "**Cây phân tích cú pháp có chú giải** là gì?",
    options: [
      { id: "a", text: "Cây cú pháp có ghi giá trị các thuộc tính tại mỗi nút", why: "Đúng định nghĩa trang 28." },
      { id: "b", text: "Cây cú pháp đã bỏ bớt các nút trong", why: "Đó là cây cú pháp thu gọn, một dạng mã trung gian." },
      { id: "c", text: "Cây cú pháp có ghi số dòng của từng từ tố", why: "Số dòng không phải điều định nghĩa này nói tới." },
      { id: "d", text: "Cây thể hiện quan hệ lồng nhau của các phạm vi", why: "Đó là cấu trúc của bảng ký hiệu." }
    ],
    answer: ["a"],
    explanation: "\"Chú giải\" ở đây là giá trị thuộc tính.",
    ref: "Bài 10 tr.28"
  }, {
    id: "ch10-q64", type: "single", level: 2, tags: ["sdd", "thuoc-tinh"],
    stem: "Theo định nghĩa tựa cú pháp tính `val` ở trang 27, với xâu vào `2 + 3 * 4`, nút `T` là con **trực tiếp** của nút áp dụng `E → E₁ + T` có `T.val` bằng bao nhiêu?",
    lookup: ["ch10-sdd-bt"],
    options: [
      { id: "a", text: "12", why: "Đúng: nút này sinh ra `3 * 4`." },
      { id: "b", text: "14", why: "Đó là `E.val` ở nút cha." },
      { id: "c", text: "4", why: "Đó là `F.val` ở nút con bên phải của nút này." },
      { id: "d", text: "20", why: "Tính `(2 + 3) * 4`, sai cấu trúc cây." }
    ],
    answer: ["a"],
    explanation: "`T` ứng với cả `3 * 4`, nên `T.val = 3 * 4 = 12`.",
    ref: "Bài 10 tr.27, 29"
  }, {
    id: "ch10-q65", type: "single", level: 1, tags: ["kiem-tra-kieu"],
    stem: "**Hệ thống kiểu** là gì?",
    options: [
      { id: "a", text: "Tập các luật để xây dựng biểu thức kiểu cho các phần của chương trình", why: "Đúng định nghĩa trang 23." },
      { id: "b", text: "Danh sách các kiểu cơ sở mà ngôn ngữ có sẵn", why: "Đó chỉ là điểm xuất phát của biểu thức kiểu." },
      { id: "c", text: "Phần của trình biên dịch thực hiện việc kiểm tra kiểu", why: "Đó là **bộ kiểm tra kiểu**, phần thực hiện hệ thống kiểu." },
      { id: "d", text: "Bảng ghi kích thước bộ nhớ của từng kiểu", why: "Kích thước là việc của cấp phát bộ nhớ." }
    ],
    answer: ["a"],
    explanation: "Hệ thống kiểu là **luật**; bộ kiểm tra kiểu là **chương trình** thực hiện luật.",
    ref: "Bài 10 tr.23"
  }, {
    id: "ch10-q66", type: "single", level: 2, tags: ["kpl", "bieu-thuc-kieu"],
    stem: "Khi `compileType` xử lý kiểu `ARRAY (. 5 .) OF CHAR`, lời gọi `makeArrayType(arraySize, elementType)` nhận giá trị nào?",
    options: [
      { id: "a", text: "`arraySize = 5`, `elementType` là kiểu `CHAR`", why: "Đúng: 5 lấy từ `currentToken->value`, kiểu lấy từ lời gọi `compileType()`." },
      { id: "b", text: "`arraySize = 5`, `elementType` là kiểu `ARRAY`", why: "`elementType` là kiểu của một phần tử, không phải của cả mảng." },
      { id: "c", text: "`arraySize = 4`, `elementType` là kiểu `CHAR`", why: "Dùng nguyên số viết trong khai báo, không trừ 1." },
      { id: "d", text: "`arraySize` là kiểu `CHAR`, `elementType = 5`", why: "Đảo hai tham số." }
    ],
    answer: ["a"],
    explanation: "Hàm gọi đệ quy `compileType()` để lấy kiểu phần tử sau `KW_OF`.",
    ref: "Bài 10 tr.33"
  }, {
    id: "ch10-q67", type: "table", level: 2, mode: "text", tags: ["kpl", "kiem-tra-kieu"],
    stem: "Trong `compileFactor` của KPL, kiểu của factor lấy từ đâu? Gõ `INT` = luôn là số nguyên, `CHAR` = luôn là ký tự, `EXP` = kiểu của biểu thức bên trong, `RET` = kiểu trả về đã khai báo.",
    corner: "Factor", cols: ["Kiểu lấy từ"],
    rows: ["Số nguyên, ví dụ `12`", "Hằng ký tự, ví dụ `'a'`", "Biểu thức trong ngoặc", "Lời gọi hàm"],
    answer: { "0|0": "INT", "1|0": "CHAR", "2|0": "EXP", "3|0": "RET" },
    explanation: "Hai trường hợp đầu biết ngay kiểu; hai trường hợp sau phải lấy từ nơi khác.",
    ref: "Bài 10 tr.37, 39"
  }, {
    id: "ch10-q68", type: "single", level: 1, tags: ["kpl", "kiem-tra-kieu"],
    stem: "Trong KPL, hàm nào so sánh kiểu của vế trái với kiểu của vế phải ở lệnh gán?",
    options: [
      { id: "a", text: "`checkTypeEquality`", why: "Đúng: gọi với `varType` và `expType`." },
      { id: "b", text: "`compileLValue`", why: "Hàm này trả về kiểu của vế trái, chưa so sánh." },
      { id: "c", text: "`compileExpression`", why: "Hàm này trả về kiểu của vế phải, chưa so sánh." },
      { id: "d", text: "`checkDeclaredType`", why: "Hàm này tra một tên kiểu đã khai báo." }
    ],
    answer: ["a"],
    explanation: "Hai hàm `compile…` cho hai kiểu, `checkTypeEquality` so sánh chúng.",
    ref: "Bài 10 tr.42"
  }, {
    id: "ch10-q69", type: "single", level: 1, tags: ["kpl", "bang-ky-hieu"],
    stem: "Khi biên dịch khai báo hàm trong KPL, kiểu trả về được lưu vào đâu?",
    options: [
      { id: "a", text: "`funcObj->funcAttrs->returnType`", why: "Đúng như trang 46." },
      { id: "b", text: "`param->paramAttrs->type`", why: "Đây là chỗ lưu kiểu của tham số." },
      { id: "c", text: "`obj->varAttrs->type`", why: "Đây là chỗ lưu kiểu của biến." },
      { id: "d", text: "`obj->constAttrs->value`", why: "Đây là chỗ lưu giá trị của hằng." }
    ],
    answer: ["a"],
    explanation: "Khi gặp lời gọi hàm, `compileFactor` đọc lại đúng trường này.",
    ref: "Bài 10 tr.46"
  }, {
    id: "ch10-q70", type: "single", level: 2, tags: ["kpl", "tham-tri-tham-bien"],
    stem: "Thủ tục KPL khai báo `PROCEDURE P(VAR N : INTEGER);`, còn `A` là biến `INTEGER`. Lời gọi nào hợp lệ?",
    options: [
      { id: "a", text: "`CALL P(A)`", why: "Đúng: `A` là một biến, có địa chỉ." },
      { id: "b", text: "`CALL P(A + 1)`", why: "Biểu thức không có địa chỉ để truyền." },
      { id: "c", text: "`CALL P(5)`", why: "Hằng số không phải biến." },
      { id: "d", text: "`CALL P('A')`", why: "`'A'` là hằng ký tự, vừa không phải biến vừa sai kiểu." }
    ],
    answer: ["a"],
    explanation: "Với tham biến, `compileArgument` gọi `compileLValue()`, nên đối số phải là một biến.",
    ref: "Bài 10 tr.48"
  }, {
    id: "ch10-q71", type: "single", level: 1, tags: ["tuong-duong-kieu"],
    stem: "Trong hàm `sequiv(s, t)`, khi `s = pointer(s1)` và `t = pointer(t1)`, hàm trả về gì?",
    answerImages: ["ch10-sequiv"],
    options: [
      { id: "a", text: "Kết quả của `sequiv(s1, t1)`", why: "Đúng: so sánh tiếp hai kiểu được trỏ tới." },
      { id: "b", text: "Luôn là `true`", why: "Hai con trỏ có thể trỏ tới hai kiểu khác nhau." },
      { id: "c", text: "Luôn là `false`", why: "Chỉ sai khi hai kiểu được trỏ tới không tương đương." },
      { id: "d", text: "`true` khi hai con trỏ giữ cùng địa chỉ", why: "Hàm so sánh **kiểu**, không so sánh giá trị lúc chạy." }
    ],
    answer: ["a"],
    explanation: "Hai kiểu con trỏ tương đương khi hai kiểu được trỏ tới tương đương.",
    ref: "Bài 10 tr.49"
  }, {
    id: "ch10-q72", type: "table", level: 1, mode: "text", tags: ["chuyen-doi-kieu"],
    stem: "Theo mô hình chuyển đổi kiểu ở trang 51, kiểu của mỗi biểu thức là gì? Gõ `INT` hoặc `REAL`.",
    lookup: ["ch10-tr51"],
    corner: "Biểu thức", cols: ["Kiểu"],
    rows: ["`num`", "`num . num`", "Phép toán có hai toán hạng `int`", "Phép toán có hai toán hạng `real`"],
    answer: { "0|0": "INT", "1|0": "REAL", "2|0": "INT", "3|0": "REAL" },
    explanation: "Hai toán hạng cùng kiểu thì kết quả giữ nguyên kiểu đó.",
    ref: "Bài 10 tr.51"
  }, {
    id: "ch10-q73", type: "single", level: 1, tags: ["bang-ky-hieu"],
    stem: "Khi nào có thể nhập thông tin vào bảng ký hiệu ngay từ giai đoạn **phân tích từ vựng**?",
    options: [
      { id: "a", text: "Khi ngôn ngữ không cho khai báo các tên trùng nhau", why: "Đúng như trang 16." },
      { id: "b", text: "Khi ngôn ngữ cho phép các phạm vi lồng nhau", why: "Lúc này bộ phân tích từ vựng chỉ trả ra tên và từ tố." },
      { id: "c", text: "Khi mọi biến có cùng một kiểu", why: "Kiểu không phải điều kiện slide nêu." },
      { id: "d", text: "Khi bảng ký hiệu được cài bằng bảng băm", why: "Cấu trúc dữ liệu không ảnh hưởng tới thời điểm nhập." }
    ],
    answer: ["a"],
    explanation: "Nếu một tên chỉ ứng với một đối tượng thì không cần biết vai trò cú pháp trước khi nhập.",
    ref: "Bài 10 tr.16"
  }]
});
