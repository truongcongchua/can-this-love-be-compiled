/* Bài 13 – Sinh mã đích (Slides/unit13.pdf, 34 trang).
   Thiết kế: design/ch13.md (đã duyệt 16/12/2026), độ phủ: design/ch13-coverage.md.
   Kiểm chứng tính toán & mô phỏng máy ngăn xếp: web/tools/check-ch13.js.
   Quy ước: lệnh viết HOA chuẩn KPL VM (LA, LV, LC, LI, INT, DCT, J, FJ, HL, ST, CALL, EP, EF,
   RC, RI, WRC, WRI, WLN, AD, SB, ML, DV, NEG, CV, EQ, NE, GT, LT, GE, LE);
   ngữ nghĩa PC của CALL/J/FJ thống nhất theo Ví dụ 2 tr.33 (pc := q nhảy trực tiếp, RA lưu lệnh kế sau CALL);
   base(0) = b, base(p) = s[base(p-1) + 3].
   Câu essay: true là bài tự luận từng bước (lời giải đầy đủ ở explanation). */

DATA.add({
  id: 13,
  title: "Sinh mã đích",
  summary: "Máy ngăn xếp (Code buffer, Stack; PC, B, T), bản hoạt động (RV, DL, RA, SL), bộ 29 lệnh, sinh mã gán/biểu thức/If/While/For, tham trị & tham biến, gọi hàm CALL và đệ quy.",
  notes: [{
    title: "K1. Tổng quan sinh mã đích và kiến trúc máy ngăn xếp",
    body: "**Định nghĩa.** Chương trình đích trong môn học được viết trên một ngôn ngữ trung gian dạng **Assembly của máy giả định (máy ảo)** làm việc với **bộ nhớ stack**, và được thực thi thông qua một **interpreter** mô phỏng tập lệnh Assembly của máy ảo đó.\n\n**Hai con đường sinh mã đích (tr.4, 34):**\n1. **Từ mã nguồn** (trọng tâm của trình biên dịch KPL ở tr.16–33): chèn thẳng lời gọi sinh mã vào bộ phân tích đệ quy xuống.\n2. **Từ mã trung gian** (tr.34): bộ sinh mã trung gian đưa ra mã ba địa chỉ → tối ưu trên mã ba địa chỉ → sinh mã đích phù hợp mô tả máy ảo **trực tiếp từ mã trung gian**, không cần qua cây phân tích cú pháp có chú giải.\n\n**Kiến trúc máy ngăn xếp (stack calculator, tr.5–7):**\n- **Đặc điểm:** dùng ngăn xếp để lưu kết quả trung gian, kiến trúc đơn giản, bộ lệnh đơn giản.\n- **Hai vùng bộ nhớ chính:**\n  - **Khối lệnh (`Code buffer`):** chứa mã thực thi của chương trình.\n  - **Ngăn xếp (`Stack`):** lưu các bản hoạt động và kết quả trung gian.\n- **Ba thanh ghi:**\n  - **`PC` (program counter):** con trỏ lệnh trỏ tới lệnh hiện tại đang thực thi trên `Code buffer`.\n  - **`B` (base):** con trỏ trỏ tới địa chỉ gốc (offset `0`) của vùng nhớ cục bộ hiện hành; biến cục bộ được truy xuất gián tiếp qua `B`.\n  - **`T` (top):** con trỏ trỏ tới đỉnh của ngăn xếp.\n\n**Ví dụ (tr.6).** Trên `Code buffer` chứa các lệnh tuần tự (`J 2`, `INT 4`, `LA 0,4`, `LC 1`, `ST`) do `PC` trỏ; trên `Stack` (phát triển theo chiều tăng địa chỉ từ trên xuống), `B` trỏ vào ô `RV` đầu frame hiện hành, còn `T` trỏ vào ô đỉnh `tmp1`.\n\n**Tóm tắt.** Máy ảo ngăn xếp gồm 2 vùng nhớ (`Code buffer`, `Stack`) và 3 thanh ghi (`PC`, `B`, `T`), chạy qua interpreter; mã đích có thể dịch từ mã nguồn hoặc trực tiếp từ mã ba địa chỉ đã tối ưu.\n\n**Tự kiểm tra:** `ch13-q01`, `ch13-q02`.",
    pitfalls: [
      "**Slide tr.6** vẽ tên lệnh trên `Code buffer` là `INC 4`, nhưng bảng bộ lệnh tr.11, tr.30 và toàn bộ Ví dụ 2 tr.33 đều dùng tên lệnh **`INT`** (Increment T). Web thống nhất dùng `INT`.",
      "Mã đích trong bài giảng là Assembly của **máy ảo ngăn xếp** chạy qua interpreter, **không** chạy trực tiếp trên CPU vật lý x86/ARM.",
      "Khi dịch từ mã ba địa chỉ đã tối ưu (tr.34), sinh mã trực tiếp từ mã trung gian — **không** cần dựng lại cây phân tích cú pháp có chú giải."
    ],
    ref: "Bài 13 tr.3–7, 34"
  }, {
    title: "K2. Bản hoạt động (Stack Frame), DL vs SL và hàm base(p)",
    body: "**Định nghĩa.** **Bản hoạt động** (activation record / stack frame) là không gian nhớ cấp phát trên `Stack` cho mỗi chương trình con (hàm, thủ tục hoặc chương trình chính) mỗi khi nó được kích hoạt. Một chương trình con có thể có **nhiều bản hoạt động đồng thời** (khi gọi đệ quy).\n\n**Bố trí cố định của một bản hoạt động (tr.6, 8, 10):**\n```\nOffset  Ô nhớ  Ý nghĩa\n  0      RV    Return Value – giá trị trả về của hàm (B trỏ vào đây)\n  1      DL    Dynamic Link – địa chỉ B của chương trình gọi (caller)\n  2      RA    Return Address – địa chỉ lệnh quay về ở caller\n  3      SL    Static Link – địa chỉ B của chương trình con bao ngoài (tĩnh)\n  4..    P1..  Các tham số hình thức (từ offset 4)\n  ..     V1..  Các biến cục bộ\n  ..     tmp   Các kết quả trung gian khi tính biểu thức (đỉnh T)\n```\nKích thước frame cố định (dùng trong lệnh `INT` đầu thân): `frameSize = 4 + (số tham số) + (số biến cục bộ)`.\n\n**Ví dụ phân biệt `DL` và `SL` (tr.9):** `Procedure P` khai báo lồng bên trong cả `Function Q` và `Procedure R`. `P` gọi `Call R(1)`, rồi `R` gọi `Q` (trong `y := Q + 1`). Khi đang chạy `Q`, stack có `P frame → R frame → Q frame`:\n- Ở `R frame`: `DL → P` (`P` gọi `R`) và `SL → P` (`R` khai báo trong `P`).\n- Ở `Q frame`: **`DL → R`** (vì `R` gọi `Q`, dùng để khôi phục ngữ cảnh caller `R`), nhưng **`SL → P`** (vì `Q` được khai báo trực tiếp trong `P`, dùng để truy nhập biến phi cục bộ của `P`).\n\n**Hàm `base(p)` (suy trực tiếp từ `SL` ở offset 3 và mô tả tr.24):**\n```\nbase(0) = b\nbase(p) = s[base(p - 1) + 3]   // đi ngược chuỗi Static Link đúng p bước\n```\n\n**Tóm tắt.** 4 ô đầu luôn là `RV(0), DL(1), RA(2), SL(3)`; tham số bắt đầu từ offset `4`; `DL` đi theo chuỗi **lời gọi động**, còn `SL` đi theo chuỗi **khai báo tĩnh** (`base(p)`).\n\n**Tự kiểm tra:** `ch13-q03`, `ch13-q06`, `ch13-q15`.",
    pitfalls: [
      "**Slide tr.11–12, 29** dùng hàm `base(p)` nhưng không viết thân hàm; công thức chuẩn suy từ vị trí `SL` tại `b + 3` là `base(0) = b`, `base(p) = s[base(p-1) + 3]`.",
      "**Slide tr.9** khai báo `Var y : char;` trong `R` nhưng lại viết `y := Q + 1;` với `Function Q : integer;` (lỗi kiểu nhẹ theo quy tắc KPL Bài 10, không ảnh hưởng sơ đồ `DL`/`SL`).",
      "Rất hay nhầm `SL` với `DL`: trong hàm đệ quy gọi chính mình sâu `k` tầng, chuỗi `DL` dài `k` bước nhưng **`SL` của mọi frame vẫn trỏ thẳng về phạm vi bao ngoài** (chỉ cách `1` bước!)."
    ],
    ref: "Bài 13 tr.6, 8–10, 24"
  }, {
    title: "K3. Bộ lệnh của máy ngăn xếp (5 nhóm, 29 lệnh)",
    body: "**Dạng lệnh chung:** `op p q` (có lệnh chỉ dùng `q` hoặc không dùng tham số).\n\n**1. Bộ nhớ & Stack (tr.11):**\n```\nLA p, q  | Load Address  | t := t + 1; s[t] := base(p) + q;\nLV p, q  | Load Value    | t := t + 1; s[t] := s[base(p) + q];\nLC q     | Load Constant | t := t + 1; s[t] := q;\nLI       | Load Indirect | s[t] := s[s[t]];            // T không đổi\nINT q    | Increment T   | t := t + q;\nDCT q    | Decrement T   | t := t - q;\n```\n**2. Điều khiển & Lưu trữ (tr.12):**\n```\nJ q       | Jump           | pc := q;\nFJ q      | False Jump     | if s[t] = 0 then pc := q; t := t - 1;\nHL        | Halt           | Dừng chương trình\nST        | Store          | s[s[t-1]] := s[t]; t := t - 2;\nCALL p, q | Call           | s[t+2]:=b; s[t+3]:=pc; s[t+4]:=base(p); b:=t+1; pc:=q;\nEP        | Exit Procedure | t := b - 1; pc := s[b+2]; b := s[b+1];\nEF        | Exit Function  | t := b;     pc := s[b+2]; b := s[b+1];\n```\n**3. Vào ra (tr.13):**\n- `RC` / `RI`: đọc 1 ký tự / số nguyên vào **địa chỉ** trên đỉnh stack `s[s[t]]`; `t := t - 1` (trước đó phải đẩy địa chỉ bằng `LA`).\n- `WRC` / `WRI`: in ký tự / số nguyên từ **giá trị** ở đỉnh `s[t]`; `t := t - 1` (trước đó đẩy giá trị bằng `LV` hoặc biểu thức).\n- `WLN`: xuống dòng (CR & LF), không đổi `T`.\n\n**4. Tính toán (tr.14):**\n- `AD`, `SB`, `ML`, `DV`: `t := t - 1; s[t] := s[t] op s[t+1]` (lấy ô **dưới** `op` ô **trên**!).\n- `NEG`: `s[t] := -s[t]` (`T` không đổi).\n- `CV`: `s[t+1] := s[t]; t := t + 1` (nhân đôi ô đỉnh stack).\n\n**5. So sánh (tr.15):** `EQ` (`=`), `NE` (`!=`), `GT` (`>`), `LT` (`<`), `GE` (`>=`), `LE` (`<=`): đều giảm `t := t - 1`, gán `s[t] := 1` nếu `s[t] op s[t+1]` đúng, ngược lại `0`.\n\n**Ví dụ.** Đang có `s[4] = 10, s[5] = 3` (`T = 5`). Chạy `SB` → `T = 4, s[4] = 10 - 3 = 7`.\n\n**Tóm tắt.** Phép toán 2 ngôi và so sánh luôn lấy `s[t_cũ - 1] op s[t_cũ]` và giảm `T` đi 1; `ST` lấy địa chỉ ở `s[t-1]`, giá trị ở `s[t]` và giảm `T` đi 2; `FJ` luôn giảm `T` đi 1; `LI` và `NEG` giữ nguyên `T`.\n\n**Tự kiểm tra:** `ch13-q04`, `ch13-q07`, `ch13-q08`, `ch13-q16`.",
    pitfalls: [
      "Đảo thứ tự toán hạng của `SB`, `DV` và các phép so sánh: phải là ô **dưới** trừ/chia/so sánh ô **trên**, không phải `s[t] - s[t-1]`.",
      "Nhầm `RI`/`RC` với `WRI`/`WRC`: lệnh đọc cần **địa chỉ** (`LA`) trên đỉnh stack để ghi vào `s[s[t]]`, còn lệnh in cần **giá trị** (`LV`).",
      "Quên `FJ` vẫn giảm `T := T - 1` ngay cả khi điều kiện đúng (không nhảy).",
      "**Slide tr.15** gõ nhầm mô tả `LT` là \"Nhơ hơn\" (đúng là \"Nhỏ hơn\")."
    ],
    ref: "Bài 13 tr.11–15"
  }, {
    title: "K4. Sinh mã lệnh gán, biểu thức, If, While và For",
    body: "**1. Lệnh gán `V := exp` (tr.16–18):**\n```\n<code of l-value v>   // đẩy địa chỉ của v (nếu TP_ARRAY: genVariableAddress rồi compileIndexes)\n<code of exp>         // đẩy giá trị biểu thức lên đỉnh stack\nST                    // s[s[t-1]] := s[t]; t := t - 2\n```\nTrong `compileExpression3` (tr.19) và `compileTerm2` (tr.20): các lệnh `genAD()`, `genSB()`, `genML()`, `genDV()` được gọi **TRƯỚC** lời gọi đệ quy `compileExpression3(argType1)` / `compileTerm2(argType1)` để bảo đảm **tính kết hợp trái** (ví dụ `a - b - c` sinh `LV a; LV b; SB; LV c; SB` thành `(a - b) - c`).\n\n**2. Lệnh `If` (tr.21):**\n```\n// If cond Then st;           // If cond Then st1 Else st2;\n<code of cond>                <code of cond>\nFJ L                          FJ L1\n<code of st>                  <code of st1>\nL:                            J L2\n                              L1: <code of st2>\n                              L2:\n```\n**3. Lệnh `While <dk> Do st` (tr.22):**\n```\nL1:\n  <code of dk>\n  FJ L2\n  <code of st>\n  J L1\nL2:\n```\n**4. Lệnh `For v := exp1 to exp2 do st` (tr.23):**\n```\n<code of l-value v>         // [addr(v)]\nCV                          // [addr(v), addr(v)]\n<code of exp1>              // [addr(v), addr(v), exp1]\nST                          // v := exp1; còn lại [addr(v)] trên stack!\nL1:\n  CV                        // [addr(v), addr(v)]\n  LI                        // [addr(v), v]\n  <code of exp2>            // [addr(v), v, exp2]\n  LE                        // [addr(v), (v <= exp2)]\n  FJ L2                     // sai thì nhảy ra L2 (pop kết quả, còn [addr(v)])\n  <code of st>              // thực hiện thân vòng lặp\n  CV; CV; LI; LC 1; AD; ST  // tăng v lên 1, vẫn giữ lại [addr(v)]\n  J L1\nL2:\n  DCT 1                     // giải phóng [addr(v)] còn lại trên stack!\n```\n**Ví dụ.** Với `For i := 5 to 3 do s := s + i`: trước `L1`, `i` vẫn được gán `5`; vào `L1`, `5 <= 3` sai → `FJ L2` → `DCT 1` trả `T` về ban đầu, thân chạy 0 lần.\n\n**Tóm tắt.** `ST` đòi địa chỉ trước, giá trị sau; gọi `gen*()` trước đệ quy để kết hợp trái; `If-Else` cần `J L2`; `While` đặt `L1` trước `<dk>`; `For` giữ `addr(v)` bằng `CV` suốt vòng và dọn bằng `DCT 1` ở `L2`.\n\n**Tự kiểm tra:** `ch13-q09`, `ch13-q10`, `ch13-q11`, `ch13-q19`.",
    pitfalls: [
      "Nếu đặt `genSB()`/`genDV()` **sau** lời gọi đệ quy trong `Expression3`/`Term2`, phép `-` và `/` bị đổi thành kết hợp phải (`a - (b - c)`).",
      "Quên `DCT 1` sau nhãn `L2:` của vòng `For` sẽ để dư 1 ô `addr(v)` trên ngăn xếp (rò rỉ stack).",
      "Trong bước tăng `v` của `For` (`CV; CV; LI; LC 1; AD; ST`): phải `CV` **hai lần** — một bản giữ cho vòng kế, một bản làm đích cho `ST`, và bản đỉnh cho `LI` lấy giá trị `v`.",
      "**Slide tr.23** in dòng đầu `<code of l-value v>` bằng chữ trắng trên nền vàng rất khó thấy."
    ],
    ref: "Bài 13 tr.16–23"
  }, {
    title: "K5. Truy xuất biến, tham trị, tham biến và giá trị trả về",
    body: "**Nguyên tắc tính độ sâu `p` (tr.24):**\n- Biến/tham số ở frame hiện hành: `p = 0`.\n- Biến/tham số phi cục bộ: `p = computeNestedLevel(scope)` = số bước đi ngược chuỗi `StaticLink` từ phạm vi hiện hành tới phạm vi khai báo.\n\n**Bảng tổng hợp lệnh theo loại đối tượng và ngữ cảnh (tr.24–27):**\n```\nĐối tượng                     | Lấy địa chỉ (L-value) | Lấy giá trị (R-value / Factor)\n------------------------------+-----------------------+-------------------------------\nBiến (OBJ_VARIABLE)           | LA p, q               | LV p, q\nTham trị (PARAM_VALUE)        | LA p, q               | LV p, q\nTham biến (PARAM_REFERENCE)   | LV p, q               | LV p, q  rồi  LI\nGiá trị trả về hàm (RV)       | LA p, 0  (thường 0,0) | (trả về qua EF ở đỉnh stack)\n```\n**Giải thích cốt lõi cho tham biến (`PARAM_REFERENCE`):**\nKhi gọi thủ tục/hàm, caller đã truyền **địa chỉ** của biến gốc vào ô tham biến ở offset `q` trên frame. Do đó:\n- Ô nhớ tại `base(p) + q` đang **chứa địa chỉ của biến gốc**.\n- Muốn lấy **L-value** (địa chỉ biến gốc để gán vào): chỉ cần đọc nội dung ô tham biến → **`LV p, q`**.\n- Muốn lấy **R-value** (giá trị biến gốc để tính biểu thức): đọc địa chỉ từ ô tham biến (`LV p, q`) **rồi giải tham chiếu gián tiếp (`LI`)** → **`LV p, q; LI`**.\n\n**Ví dụ.** Trong `Procedure Update(a : INTEGER; VAR b : INTEGER)` (`a@4`, `b@5`), lệnh `b := a + b` sinh:\n```\nLV 0,5   // L-value của tham biến b (lấy địa chỉ biến gốc)\nLV 0,4   // R-value của tham trị a\nLV 0,5   // địa chỉ biến gốc của b\nLI       // R-value của tham biến b\nAD\nST\n```\n**Tóm tắt.** Tham trị giống biến thường (`LA` / `LV`); tham biến tiến thêm một bậc gián tiếp (`LV` cho L-value, `LV; LI` cho R-value); `RV` luôn ở offset `0` (`LA p, 0`).\n\n**Tự kiểm tra:** `ch13-q12`, `ch13-q20`.",
    pitfalls: [
      "**Slide tr.26 sai thuật ngữ ở tiêu đề:** ghi \"Lấy giá trị của **tham số thực sự**\", nhưng nội dung nói về `Factor` của tham trị/tham biến — đúng phải là **tham số hình thức** (đối xứng với tr.25).",
      "Dùng `LA p, q` làm L-value cho tham biến sẽ ghi đè **ô tham số trên frame** (làm hỏng con trỏ địa chỉ) thay vì ghi vào biến gốc ở caller.",
      "Quên `LI` sau `LV p, q` khi dùng tham biến trong biểu thức sẽ lấy nhầm **địa chỉ** của biến gốc để cộng/trừ thay vì giá trị của nó."
    ],
    ref: "Bài 13 tr.24–27"
  }, {
    title: "K6. Gọi & thoát hàm/thủ tục (CALL, EP, EF) và Ví dụ giai thừa",
    body: "**Vị trí lời gọi (tr.28):** lời gọi **hàm** gặp trong `factor`; lời gọi **thủ tục** gặp trong `CallSt`.\n\n**Quy trình 4 bước phía caller để truyền `k` tham số và gọi (tr.28):**\n1. `INT 4` — tăng `T` lên 4 để chừa 4 ô quản trị `RV, DL, RA, SL` của frame mới.\n2. Sinh mã cho `k` tham số thực tế (tham trị: sinh mã biểu thức đẩy **giá trị**; tham biến: sinh mã L-value đẩy **địa chỉ**). Chúng nằm đúng vào offset `4..4+k-1` của frame sắp tạo.\n3. `DCT (4 + k)` — lùi `T` về lại vị trí trước `RV` (dữ liệu `k` tham số vẫn nằm nguyên trên bộ nhớ stack!).\n4. `CALL p, q` — lưu `DL := b`, `RA := pc` (lệnh kế sau `CALL`), `SL := base(p)`, đặt `b := t + 1`, `pc := q`.\n\n**Cách tính tham số `p` của `CALL p, q` (tr.29):** `p` là độ sâu từ phạm vi **caller** tới phạm vi **chứa khai báo** của hàm/thủ tục được gọi (`base(p)` trở thành `SL` của frame mới).\n- Gọi hàm/thủ tục con khai báo ngay trong mình: **`p = 0`**.\n- **Gọi đệ quy chính mình** hoặc gọi anh em cùng khai báo trong cùng một khối cha: **`p = 1`** (vì nơi khai báo nằm ở khối cha, cách mình 1 cấp!).\n\n**Mở đầu và kết thúc chương trình con (tr.30–31):**\n- **Mở đầu:** lệnh `J` bỏ qua mã các hàm/thủ tục con cục bộ trên `Code buffer`, tiếp theo là `INT frameSize` cấp phát frame (bỏ qua 4 ô quản trị + tham số đã nạp + biến cục bộ).\n- **Kết thúc:**\n  - Thủ tục dùng **`EP`**: `t := b - 1` (xóa sạch frame, trả `T` về đỉnh frame caller).\n  - Hàm dùng **`EF`**: `t := b` (xóa frame nhưng **chừa lại `RV` ở offset `0`** trên đỉnh stack cho biểu thức của caller).\n\n**Giải phẫu Ví dụ 2 – Giai thừa đệ quy `F(N)` (tr.32–33):**\n- `0: J 22` bỏ qua mã `F` (`1..21`) để vào thân `Main` (`22..29`).\n- `1: J 2`, `2: INT 5` (4 ô quản trị + tham số `N` ở offset `4`).\n- Gán kết quả trả về: `LA 0,0` (offset `0` = `RV`).\n- Trong `Main` gọi `F(5)`: `INT 4; LC 5; DCT 5; CALL 0,1; WRI; HL` (`p = 0` vì `F` khai báo trong `Main`).\n- Trong `F` gọi đệ quy `F(N-1)`: `INT 4; LV 0,4; LC 1; SB; DCT 5; CALL 1,1; ML; ST; EF` (`p = 1` vì nơi khai báo `F` là `Main`, bao ngoài `F` 1 cấp!).\n\n**Tóm tắt.** Caller luôn theo chuỗi `INT 4 → k đối số → DCT 4+k → CALL p,q`; gọi đệ quy dùng `p = 1`; thủ tục thoát bằng `EP`, hàm thoát bằng `EF`.\n\n**Tự kiểm tra:** `ch13-q05`, `ch13-q13`, `ch13-q14`, `ch13-q22`.",
    pitfalls: [
      "**Slide tr.30 bước 1 sai ký hiệu:** viết `/* pc = p */` — đúng phải là **`pc = q`** (`p` là độ sâu static link, `q` là địa chỉ lệnh).",
      "**Slide tr.29–30 mâu thuẫn với Ví dụ 2 tr.33:** tr.29–30 ghi `q + 1` là lệnh đầu tiên của hàm (do thêm `pc++`), nhưng Ví dụ 2 tr.33 (mã thật của KPL) truyền trực tiếp `CALL 0, 1` / `CALL 1, 1` tới `1: J 2` và `0: J 22` tới `22: INT 4`. Web thống nhất theo ngữ nghĩa chuẩn khớp tr.33 (`pc := q` trực tiếp, `RA` lưu lệnh ngay sau `CALL`).",
      "Rất hay nhầm gọi đệ quy chính mình là `CALL 0, q`: phải là **`CALL 1, q`**, nếu không `SL` sẽ trỏ nhầm vào bản hoạt động trước của chính hàm đó thay vì khối cha!",
      "Tính sai hệ số `DCT`: phải là `DCT (4 + k)`, không phải `DCT 4` hay `DCT k`."
    ],
    ref: "Bài 13 tr.12, 28–33"
  }],

  questions: [
  /* ======================= MỨC 1 – NHỚ (5) ======================= */
  {
    id: "ch13-q01", type: "multi", level: 1, partial: true,
    tags: ["sinh-ma-dich", "may-ngan-xep", "dich-tu-3ac"],
    stem: "Chọn **tất cả** các phát biểu **đúng** về chương trình đích và máy ngăn xếp trong Bài 13.",
    options: [
      { id: "a", text: "Chương trình đích có dạng Assembly của máy giả định (máy ảo) làm việc với bộ nhớ stack", why: "Đúng theo trang 3." },
      { id: "b", text: "Việc thực hiện chương trình đích thông qua một interpreter mô phỏng hoạt động của máy ảo", why: "Đúng theo trang 3." },
      { id: "c", text: "Máy ngăn xếp gồm hai vùng bộ nhớ chính là khối lệnh (`Code buffer`) và ngăn xếp (`Stack`)", why: "Đúng theo trang 5–6." },
      { id: "d", text: "Mã đích có thể được dịch trực tiếp từ mã nguồn, hoặc trực tiếp từ mã ba địa chỉ đã tối ưu mà không cần qua cây phân tích cú pháp có chú giải", why: "Đúng theo trang 4 và trang 34." },
      { id: "e", text: "Mã đích máy ngăn xếp chạy trực tiếp trên CPU thật mà không cần trình thông dịch", why: "Sai: đây là mã của máy ảo giả định, phải chạy qua một interpreter (tr.3)." },
      { id: "f", text: "Khi sinh mã đích từ mã ba địa chỉ đã tối ưu, bắt buộc phải dựng lại cây phân tích cú pháp có chú giải", why: "Sai: trang 34 nêu rõ sinh trực tiếp từ mã trung gian, không cần qua cây phân tích cú pháp có chú giải." }
    ],
    answer: ["a", "b", "c", "d"],
    explanation: "Theo tr.3–5 và tr.34, chương trình đích là mã Assembly của máy ảo ngăn xếp (gồm `Code buffer` và `Stack`), chạy qua interpreter, và có thể dịch từ mã nguồn (trọng tâm KPL) hoặc trực tiếp từ mã ba địa chỉ đã tối ưu.",
    ref: "Bài 13 tr.3–5, 34"
  }, {
    id: "ch13-q02", type: "table", level: 1, mode: "text",
    tags: ["may-ngan-xep", "thanh-ghi-vm"],
    stem: "Điền mã thành phần của máy ngăn xếp ứng với từng mô tả dưới đây. Dùng đúng các mã: `PC`, `B`, `T`, `CODE`, `STACK`.",
    corner: "Mô tả",
    cols: ["Mã thành phần"],
    rows: [
      "Con trỏ lệnh trỏ tới lệnh hiện tại đang thực thi trên bộ đệm chương trình",
      "Con trỏ trỏ tới địa chỉ gốc của vùng nhớ cục bộ hiện hành",
      "Con trỏ trỏ tới đỉnh của ngăn xếp",
      "Vùng bộ nhớ chứa mã thực thi của chương trình",
      "Vùng bộ nhớ lưu trữ bản hoạt động và các kết quả trung gian"
    ],
    answer: { "0|0": "PC", "1|0": "B", "2|0": "T", "3|0": "CODE", "4|0": "STACK" },
    explanation: "Máy ngăn xếp có 2 vùng bộ nhớ chính là `Code buffer` (`CODE`) và `Stack` (`STACK`), cùng 3 thanh ghi là `PC` (Program Counter), `B` (Base) và `T` (Top).",
    ref: "Bài 13 tr.5–7"
  }, {
    id: "ch13-q03", type: "table", level: 1, mode: "text",
    tags: ["ban-hoat-dong", "dl-sl"],
    stem: "Điền tên viết tắt chuẩn (`RV`, `DL`, `RA`, `SL`) cho 4 ô quản trị cố định đầu mỗi bản hoạt động (stack frame) theo đúng offset so với thanh ghi `B`.",
    corner: "Vị trí & vai trò",
    cols: ["Tên ô"],
    rows: [
      "Offset 0 (s[b]): lưu giá trị trả về của hàm",
      "Offset 1 (s[b+1]): địa chỉ cơ sở bản hoạt động của chương trình gọi (caller)",
      "Offset 2 (s[b+2]): địa chỉ lệnh quay về ở caller khi kết thúc",
      "Offset 3 (s[b+3]): địa chỉ cơ sở bản hoạt động của chương trình con bao ngoài"
    ],
    answer: { "0|0": "RV", "1|0": "DL", "2|0": "RA", "3|0": "SL" },
    explanation: "Mọi bản hoạt động đều đặt cố định 4 ô đầu theo đúng thứ tự: `RV` (0), `DL` (1), `RA` (2), `SL` (3); sau đó mới đến các tham số (từ offset 4) và biến cục bộ.",
    ref: "Bài 13 tr.6, 8, 10, 27"
  }, {
    id: "ch13-q04", type: "single", level: 1,
    tags: ["bo-lenh-stack"],
    stem: "Trong nhóm lệnh thao tác bộ nhớ ở bảng trang 11 (`LA`, `LV`, `LC`, `LI`), phát biểu nào sau đây **đúng**?",
    options: [
      { id: "a", text: "`LA p, q` đẩy giá trị `s[base(p) + q]` lên đỉnh stack; `LV p, q` đẩy địa chỉ `base(p) + q`", why: "Sai: đã đảo ngược hoàn toàn `LA` (Load Address) và `LV` (Load Value)." },
      { id: "b", text: "`LA p, q` tăng `T` thêm 1 và đẩy địa chỉ `base(p) + q`; `LI` thay thế `s[t] := s[s[t]]` mà không thay đổi `T`", why: "Đúng: `LA` đẩy địa chỉ lên đỉnh mới, còn `LI` (Load Indirect) giải tham chiếu ngay tại đỉnh hiện tại nên `T` giữ nguyên." },
      { id: "c", text: "`LI` tăng `T` thêm 1 rồi ghi `s[t] := s[s[t-1]]`", why: "Sai: `LI` ghi đè ngay ô đỉnh `s[t] := s[s[t]]`, không tăng `T`." },
      { id: "d", text: "`LC q` đọc giá trị tại địa chỉ `s[q]` rồi đẩy lên đỉnh stack", why: "Sai: `LC q` (Load Constant) đẩy trực tiếp hằng số `q` (`s[t] := q`), không truy xuất `s[q]`." }
    ],
    answer: ["b"],
    explanation: "Theo bảng tr.11: `LA p,q` (`t:=t+1; s[t]:=base(p)+q`), `LV p,q` (`t:=t+1; s[t]:=s[base(p)+q]`), `LC q` (`t:=t+1; s[t]:=q`), và `LI` (`s[t]:=s[s[t]]`, `T` không đổi).",
    ref: "Bài 13 tr.11"
  }, {
    id: "ch13-q05", type: "single", level: 1,
    tags: ["bo-lenh-stack", "ep-ef"],
    stem: "Sự khác biệt duy nhất giữa lệnh `EP` (Exit Procedure) và lệnh `EF` (Exit Function) khi kết thúc chương trình con là gì?",
    options: [
      { id: "a", text: "`EP` không khôi phục thanh ghi `B`, còn `EF` có khôi phục `B`", why: "Sai: cả hai lệnh đều khôi phục `pc := s[b+2]` và `b := s[b+1]`." },
      { id: "b", text: "`EP` đặt `t := b` (giữ lại ô offset 0), còn `EF` đặt `t := b - 1` (xóa toàn bộ frame)", why: "Sai: đảo ngược giữa thủ tục và hàm; hàm mới cần giữ lại ô `RV` tại offset `0`." },
      { id: "c", text: "`EP` đặt `t := b - 1` (giải phóng toàn bộ frame), còn `EF` đặt `t := b` (giữ lại ô `RV` ở offset `0` trên đỉnh stack)", why: "Đúng: thủ tục không trả về giá trị nên xóa sạch frame; hàm giữ lại giá trị trả về `RV` ngay tại đỉnh stack để biểu thức ở caller dùng tiếp." },
      { id: "d", text: "`EP` dùng `SL` để khôi phục `B`, còn `EF` dùng `DL` để khôi phục `B`", why: "Sai: cả hai đều dùng `DL` (`s[b+1]`) để khôi phục `B` của caller." }
    ],
    answer: ["c"],
    explanation: "Theo tr.12 và tr.31: `EP` thực hiện `t := b - 1; pc := s[b+2]; b := s[b+1];` còn `EF` thực hiện `t := b; pc := s[b+2]; b := s[b+1];` để chừa lại ô `RV` ở offset `0`.",
    ref: "Bài 13 tr.12, 31"
  },

  /* ======================= MỨC 2 – HIỂU (9) ======================= */
  {
    id: "ch13-q06", type: "single", level: 2,
    tags: ["ban-hoat-dong", "dl-sl", "pham-vi-tinh-dong"],
    stem: "Trong sơ đồ bản hoạt động ví dụ trang 9 (`Procedure P` chứa khai báo của cả `Function Q` và `Procedure R`; `P` gọi `Call R(1)`, rồi `R` gọi `Q`), vì sao trong `Q frame`, con trỏ `DL` trỏ về đầu `R frame` còn `SL` lại trỏ về đầu `P frame`?",
    options: [
      { id: "a", text: "Vì `R` là chương trình gọi `Q` (nên `DL` lưu `B` của `R` để quay về), còn `Q` được khai báo trực tiếp trong `P` (nên `SL` lưu `B` của `P` để truy cập biến phi cục bộ của `P`)", why: "Đúng: `DL` phản ánh quan hệ gọi động (caller), còn `SL` phản ánh quan hệ bao ngoài tĩnh trong văn bản chương trình." },
      { id: "b", text: "Vì `SL` luôn trỏ về bản hoạt động đầu tiên của chương trình chính, không phụ thuộc vào nơi khai báo `Q`", why: "Sai: `SL` trỏ về bản hoạt động gần nhất của khối **trực tiếp bao ngoài** khai báo `Q` (nếu `Q` khai báo trong khối con sâu hơn thì `SL` không trỏ về chương trình chính)." },
      { id: "c", text: "Vì `Q` là hàm có giá trị trả về nên `SL` phải bỏ qua frame của thủ tục `R`", why: "Sai: lý do không phụ thuộc vào việc `Q` là hàm hay thủ tục, mà do `Q` và `R` là hai chương trình con ngang hàng cùng khai báo trong `P`." },
      { id: "d", text: "Vì `DL` dùng để truy cập biến phi cục bộ của `R`, còn `SL` dùng để khôi phục thanh ghi `B` của `P` khi `Q` kết thúc", why: "Sai: đã đảo ngược hoàn toàn vai trò của `DL` và `SL` (tr.10)." }
    ],
    answer: ["a"],
    explanation: "`R` gọi `Q` nên khi `Q` kết thúc phải khôi phục ngữ cảnh của `R` (nhờ `DL → R frame`). Tuy nhiên theo phạm vi tĩnh, `Q` nằm trong `P` (không nằm trong `R`), nên `Q` chỉ nhìn thấy biến của `P`, không nhìn thấy biến cục bộ `y` của `R` — do đó `SL → P frame`.",
    ref: "Bài 13 tr.8–10"
  }, {
    id: "ch13-q07", type: "single", level: 2,
    tags: ["bo-lenh-stack"],
    stem: "Giả sử trước khi thực hiện lệnh `SB`, thanh ghi `T = 5` và hai ô trên cùng của ngăn xếp là `s[4] = 10`, `s[5] = 3`. Ngay sau khi thực hiện **riêng lệnh `SB`**, giá trị của `T` và `s[T]` là bao nhiêu?",
    options: [
      { id: "a", text: "`T = 4`, `s[4] = -7`", why: "Sai: đã đảo thứ tự toán hạng thành `s[5] - s[4] = 3 - 10`." },
      { id: "b", text: "`T = 5`, `s[5] = 7`", why: "Sai: quên giảm `T := T - 1` sau phép toán hai ngôi." },
      { id: "c", text: "`T = 4`, `s[4] = 7`", why: "Đúng: `SB` thực hiện `t := t - 1; s[t] := s[t] - s[t+1]` nên `T = 4` và `s[4] = 10 - 3 = 7`." },
      { id: "d", text: "`T = 3`, `s[3] = 7`", why: "Sai: `SB` chỉ giảm `T` đi 1 (nhận 2 toán hạng và để lại 1 kết quả), không phải giảm 2 như `ST`." }
    ],
    answer: ["c"],
    explanation: "Theo bảng tr.14, các phép toán hai ngôi (`AD, SB, ML, DV`) đều thực hiện `t := t - 1; s[t] := s[t] op s[t+1]`. Vậy `T` giảm từ `5` xuống `4` và `s[4] = s[4] - s[5] = 10 - 3 = 7`.",
    ref: "Bài 13 tr.14"
  }, {
    id: "ch13-q08", type: "single", level: 2,
    tags: ["bo-lenh-stack"],
    stem: "Cho biến cục bộ `x` ở offset `4` (`p = 0`). Theo bảng lệnh vào/ra trang 13, để thực hiện `Call ReadI(x)` rồi `Call WriteI(x)`, cặp lệnh nào dưới đây là **đúng**?",
    options: [
      { id: "a", text: "`LV 0,4; RI` và `LA 0,4; WRI`", why: "Sai: ngược hoàn toàn — `RI` cần địa chỉ để ghi, còn `WRI` cần giá trị để in." },
      { id: "b", text: "`LA 0,4; RI` và `LV 0,4; WRI`", why: "Đúng: `RI` đọc số nguyên vào `s[s[t]]` nên đỉnh stack phải là **địa chỉ** của `x` (`LA 0,4`); `WRI` in `s[t]` nên đỉnh stack phải là **giá trị** của `x` (`LV 0,4`)." },
      { id: "c", text: "`LA 0,4; RI` và `LA 0,4; WRI`", why: "Sai ở vế sau: `LA 0,4; WRI` sẽ in ra **địa chỉ** của `x` chứ không phải giá trị của `x`." },
      { id: "d", text: "`LV 0,4; RI` và `LV 0,4; WRI`", why: "Sai ở vế đầu: `LV 0,4` đẩy giá trị cũ của `x`, khiến `RI` ghi đè vào ô nhớ có địa chỉ bằng giá trị cũ của `x`." }
    ],
    answer: ["b"],
    explanation: "Theo bảng tr.13: `RI`/`RC` ghi dữ liệu đọc được vào ô nhớ `s[s[t]]` (đòi địa chỉ ở đỉnh stack → dùng `LA`), còn `WRI`/`WRC` in trực tiếp `s[t]` (đòi giá trị ở đỉnh stack → dùng `LV`). Cả hai đều kết thúc bằng `t := t - 1`.",
    ref: "Bài 13 tr.13"
  }, {
    id: "ch13-q09", type: "single", level: 2,
    tags: ["sinh-ma-gan-bieu-thuc", "bo-lenh-stack"],
    stem: "Trong quy tắc sinh mã lệnh gán `V := exp` (tr.16) và đoạn mã `Lvalue` cho biến/mảng (tr.18), vì sao trình biên dịch phải sinh `<code of l-value v>` (`genVariableAddress`, gọi thêm `compileIndexes` nếu `TP_ARRAY`) **trước** `<code of exp>`?",
    options: [
      { id: "a", text: "Vì lệnh `ST` thực hiện `s[s[t-1]] := s[t]; t := t - 2`, đòi hỏi địa chỉ của `V` nằm ở `s[t-1]` (bên dưới) và giá trị `exp` nằm ở `s[t]` (trên đỉnh)", why: "Đúng: đẩy địa chỉ trước, giá trị sau thì khi gặp `ST`, `s[t-1]` chính là địa chỉ đích và `s[t]` là giá trị cần gán, sau đó `ST` giải phóng cả 2 ô." },
      { id: "b", text: "Vì máy ngăn xếp không cho phép tính biểu thức số học khi stack đang rỗng", why: "Sai: các lệnh `LV`/`LC` luôn tăng `T` để đẩy toán hạng lên stack bình thường." },
      { id: "c", text: "Vì lệnh `ST` chỉ giảm `T` đi 1 nên phải để địa chỉ ở dưới để tái sử dụng cho lệnh gán kế tiếp", why: "Sai: `ST` giảm `T` đi **2** (`t := t - 2`), không giữ lại địa chỉ (muốn giữ lại địa chỉ phải chủ động dùng `CV` như trong vòng `For`)." },
      { id: "d", text: "Vì `compileIndexes` chỉ hoạt động khi biến mảng là tham biến", why: "Sai: ở tr.18, `compileIndexes` được gọi cho mọi `OBJ_VARIABLE` có `typeClass == TP_ARRAY` để cộng độ dời phần tử vào địa chỉ nền vừa đẩy." }
    ],
    answer: ["a"],
    explanation: "Lệnh `ST` quy định `s[s[t-1]] := s[t]; t := t - 2`. Do đó trình biên dịch bắt buộc sinh mã đẩy **địa chỉ đích** (`L-value`, gồm địa chỉ nền + tính chỉ số nếu là mảng) trước, rồi mới sinh mã đẩy **giá trị vế phải** (`exp`) lên trên, cuối cùng phát `ST`.",
    ref: "Bài 13 tr.12, 16, 18"
  }, {
    id: "ch13-q10", type: "multi", level: 2, partial: true,
    tags: ["sinh-ma-if-while-for", "bo-lenh-stack"],
    stem: "Xét sơ đồ sinh mã cho `If` (tr.21) và `While` (tr.22). Chọn **tất cả** các nhận xét **đúng**.",
    options: [
      { id: "a", text: "Trong `If cond Then st1 Else st2`, bắt buộc phải có lệnh `J L2` ngay cuối `<code of st1>` để tránh chạy xuyên sang `<code of st2>`", why: "Đúng theo tr.21: sau khi thực hiện nhánh `Then`, phải nhảy vượt qua nhánh `Else` tới `L2`." },
      { id: "b", text: "Lệnh `FJ L` chỉ nhảy tới `L` khi `s[t] = 0`, và luôn giảm `T` đi 1 kể cả khi không nhảy", why: "Đúng theo tr.12: `if s[t] = 0 then pc := q; t := t - 1;`." },
      { id: "c", text: "Trong `While <dk> Do st`, nhãn `L1:` phải đặt **trước** `<code of dk>` để mỗi lần `J L1` quay lại đều tính lại điều kiện", why: "Đúng theo tr.22: đặt `L1:` sau `<code of dk>` sẽ khiến vòng lặp không kiểm tra lại điều kiện nữa." },
      { id: "d", text: "Trong `If cond Then st` (không có `Else`), cuối `<code of st>` vẫn bắt buộc phải sinh lệnh `J L`", why: "Sai: ngay sau `<code of st>` chính là nhãn `L:`, nên không cần lệnh nhảy không điều kiện nào (tr.21)." },
      { id: "e", text: "Cuối thân vòng lặp `While`, lệnh nhảy không điều kiện là `J L2` để lặp tiếp", why: "Sai: `L2` là nhãn thoát vòng lặp; cuối thân `While` phải là `J L1` để quay về kiểm tra điều kiện." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Sơ đồ tr.21–22: `If-Then` chỉ dùng 1 nhãn (`FJ L`); `If-Then-Else` dùng 2 nhãn (`FJ L1` và `J L2` cuối `st1`); `While` đặt `L1:` trước `<code of dk>`, dùng `FJ L2` để thoát và `J L1` cuối thân để lặp lại. Mọi lệnh `FJ` đều pop kết quả điều kiện (`t := t - 1`).",
    ref: "Bài 13 tr.12, 21–22"
  }, {
    id: "ch13-q11", type: "single", level: 2,
    tags: ["sinh-ma-if-while-for", "bo-lenh-stack"],
    stem: "Trong sơ đồ sinh mã vòng lặp `For v := exp1 to exp2 do statement` (tr.23), vì sao ngay sau `<code of l-value v>` có lệnh `CV`, và sau nhãn thoát `L2:` phải có lệnh `DCT 1`?",
    options: [
      { id: "a", text: "`CV` nhân đôi giá trị `exp1` để so sánh với `exp2`; `DCT 1` giảm biến đếm `v` đi 1 khi thoát", why: "Sai: `CV` nhân đôi **địa chỉ** của `v` (chưa tính `exp1`), còn `DCT 1` giảm thanh ghi đỉnh stack `T` đi 1 chứ không giảm biến `v`." },
      { id: "b", text: "`CV` giữ lại một bản sao địa chỉ của `v` trên stack suốt vòng lặp để tái sử dụng cho `LI` và bước tăng `v`; khi `FJ L2` nhảy thoát, bản sao địa chỉ này vẫn còn ở đỉnh stack nên `DCT 1` giải phóng nó", why: "Đúng: `ST` khởi tạo `v := exp1` pop 2 ô nên vẫn chừa lại 1 ô `addr(v)` trên stack; mỗi vòng `CV` nhân bản nó ra dùng rồi giữ nguyên 1 ô `addr(v)`; khi thoát ở `L2`, `DCT 1` dọn sạch ô `addr(v)` đó." },
      { id: "c", text: "`CV` lưu lại địa chỉ nhãn `L1` trên stack để `J L1` biết chỗ quay về; `DCT 1` xóa nhãn `L1`", why: "Sai: địa chỉ nhảy `L1` nằm trực tiếp trong mã lệnh `J L1`, không lưu trên stack." },
      { id: "d", text: "`DCT 1` chỉ cần thiết khi thân vòng lặp có ít nhất 1 lệnh gán, còn thân rỗng thì không cần", why: "Sai: ngay cả khi vòng lặp chạy 0 lần, ô `addr(v)` vẫn đã được giữ lại từ trước `L1:` nên luôn bắt buộc có `DCT 1` tại `L2:`." }
    ],
    answer: ["b"],
    explanation: "Nhờ giữ `addr(v)` trên stack bằng `CV`, máy ngăn xếp chỉ cần tính địa chỉ của `v` đúng **một lần** trước vòng lặp (đặc biệt hữu ích nếu `v` có chỉ số hoặc ở phạm vi khác). Sau khi `FJ L2` nhảy ra khỏi vòng lặp, ô `addr(v)` còn thừa ở đỉnh stack được thu hồi bởi `DCT 1`.",
    ref: "Bài 13 tr.23"
  }, {
    id: "ch13-q12", type: "table", level: 2, mode: "text",
    tags: ["tham-tri-tham-bien-vm", "tham-tri-tham-bien"],
    stem: "Điền lệnh máy ngăn xếp (bỏ qua `p, q`) cho 4 trường hợp truy xuất **tham số hình thức** ở trang 25–26. Dùng đúng các mã: `LA`, `LV`, `LV;LI`.",
    corner: "Loại tham số hình thức",
    cols: ["L-value (lấy địa chỉ)", "R-value (lấy giá trị trong Factor)"],
    rows: [
      "Tham trị (PARAM_VALUE)",
      "Tham biến (PARAM_REFERENCE)"
    ],
    answer: { "0|0": "LA", "0|1": "LV", "1|0": "LV", "1|1": "LV;LI" },
    explanation: "- **Tham trị:** ô tham số lưu trực tiếp giá trị → lấy địa chỉ dùng `LA p,q`, lấy giá trị dùng `LV p,q`.\n- **Tham biến:** ô tham số lưu **địa chỉ của biến gốc** → lấy địa chỉ biến gốc (L-value) dùng `LV p,q`, lấy giá trị biến gốc (R-value) dùng `LV p,q` rồi giải tham chiếu `LI` (`LV;LI`).\n(Lưu ý: tiêu đề tr.26 ghi nhầm \"tham số thực sự\", thực chất là tham số hình thức khi xuất hiện trong `Factor`.)",
    ref: "Bài 13 tr.25–26"
  }, {
    id: "ch13-q13", type: "order", level: 2,
    tags: ["goi-ham-call"],
    stem: "Sắp xếp đúng thứ tự 4 bước phía chương trình gọi (caller) khi sinh lời gọi một hàm/thủ tục có `k` tham số (tr.28).",
    items: [
      { id: "s1", text: "Tăng `T` lên 4 bằng `INT 4` (bỏ qua 4 ô `RV, DL, RA, SL`)" },
      { id: "s2", text: "Sinh mã cho `k` tham số thực tế (đẩy vào offset `4 .. 4+k-1` của frame mới)" },
      { id: "s3", text: "Giảm `T` đi `4 + k` bằng `DCT (4 + k)` (lùi `T` về trước `RV`, giữ nguyên dữ liệu tham số trên bộ nhớ stack)" },
      { id: "s4", text: "Sinh lệnh `CALL p, q` (ghi `DL, RA, SL`, cập nhật `B` và `PC`)" }
    ],
    answerOrder: ["s1", "s2", "s3", "s4"],
    explanation: "Theo tr.28: `INT 4` → sinh mã `k` tham số thực tế → `DCT (4 + k)` → `CALL p, q`. Nếu không có `DCT (4 + k)`, lệnh `CALL` sẽ đặt `b := t + 1` ngay **sau** các tham số vừa nạp, làm lệch toàn bộ offset của frame mới.",
    ref: "Bài 13 tr.28"
  }, {
    id: "ch13-q14", type: "single", level: 2,
    tags: ["goi-ham-call", "de-quy-stack", "dl-sl"],
    stem: "Trong Ví dụ 2 – hàm giai thừa `Function F(N : Integer) : Integer` (tr.32–33), vì sao ở dòng `27` (trong `Main`) sinh `CALL 0, 1`, còn ở dòng `18` (gọi đệ quy `F(N - 1)` trong thân `F`) lại sinh `CALL 1, 1`, và lệnh gán `F := 1` dùng `LA 0, 0`?",
    options: [
      { id: "a", text: "Vì `p` là số lần hàm `F` đã được gọi trước đó, nên lần gọi đầu là `0` và lần gọi đệ quy là `1`", why: "Sai: `p` là độ sâu **tĩnh** (tính tại thời điểm biên dịch), không phải số lần gọi động; mọi lần đệ quy `F(4), F(3), F(2), F(1)` đều chạy chung một lệnh `CALL 1, 1`." },
      { id: "b", text: "Vì `p` là độ sâu từ caller đến phạm vi **chứa khai báo** của `F` (`Main`): từ `Main` đến `Main` là `0`, từ `F` lên `Main` là `1`; còn `RV` của `F` luôn nằm ở offset `0` trên frame hiện tại (`LA 0, 0`)", why: "Đúng: `base(p)` trở thành `SL` của frame `F` mới — cả hai lời gọi đều làm cho `SL` của frame `F` trỏ đúng về `Main`!" },
      { id: "c", text: "Vì `CALL 1, 1` là quy ước đặc biệt dành riêng cho hàm (trả về giá trị), còn `CALL 0, 1` dành cho thủ tục", why: "Sai: ở dòng `27`, `Main` cũng đang gọi chính hàm `F` nhưng vẫn dùng `CALL 0, 1`." },
      { id: "d", text: "Vì ở dòng `18` trên stack đang có thêm `N` nên độ sâu `p` phải cộng thêm 1 thành `1`", why: "Sai: `p` đo số cấp lồng phạm vi (theo `StaticLink`), hoàn toàn không phụ thuộc số biến tạm đang có trên stack." }
    ],
    answer: ["b"],
    explanation: "Hàm `F` được khai báo trong `Main`. Khi `Main` gọi `F`: `p = depth(Main) - depth(Main) = 0` → `CALL 0, 1`. Khi `F` gọi đệ quy `F`: `p = depth(F) - depth(Main) = 1` → `CALL 1, 1` (nhờ vậy `SL` của frame `F(N-1)` lấy `base(1)` = `B` của `Main`, không phải `F(N)`). Giá trị trả về `RV` luôn ở offset `0` (tr.27) nên gán cho `F` dùng `LA 0, 0`.",
    ref: "Bài 13 tr.27, 29, 32–33"
  },

  /* ======================= MỨC 3 – VẬN DỤNG (8) ======================= */
  {
    id: "ch13-q15", type: "table", level: 3, mode: "text",
    tags: ["ban-hoat-dong", "dl-sl", "tham-tri-tham-bien-vm"],
    stem: "Cho chương trình KPL mới có cấu trúc lồng phạm vi 3 cấp:\n```\nProgram Main;\n  Var g1 : Integer; g2 : Integer;\n  Procedure A(x : Integer; Var y : Integer);\n    Var a1 : Integer;\n    Function B(z : Integer) : Integer;\n      Var b1 : Integer; b2 : Integer;\n      Begin ... End;\n    Procedure C;\n      Begin ... End;\n    Begin ... End;\n  Begin ... End.\n```\nĐiền: (1) giá trị `q` trong lệnh `INT q` cấp phát frame đầu thân mỗi chương trình con (chỉ gõ số nguyên); (2) cặp `p,q` (gõ dạng `p,q`, không dấu cách) khi từ bên trong thân **`B`** truy xuất các biến/tham số tương ứng.",
    corner: "Mục cần xác định",
    cols: ["Giá trị"],
    rows: [
      "Kích thước frame (INT) của Main",
      "Kích thước frame (INT) của A",
      "Kích thước frame (INT) của B",
      "Kích thước frame (INT) của C",
      "Cặp p,q của b2 khi truy xuất từ trong B",
      "Cặp p,q của x khi truy xuất từ trong B",
      "Cặp p,q của g2 khi truy xuất từ trong B"
    ],
    answer: {
      "0|0": "6", "1|0": "7", "2|0": "7", "3|0": "4",
      "4|0": "0,6", "5|0": "1,4", "6|0": "2,5"
    },
    explanation: "- **Kích thước frame = `4 + số tham số + số biến cục bộ`:**\n  - `Main`: `4 + 0 + 2 = 6` (`g1@4`, `g2@5`).\n  - `A`: `4 + 2 + 1 = 7` (`x@4`, `y@5`, `a1@6`).\n  - `B`: `4 + 1 + 2 = 7` (`z@4`, `b1@5`, `b2@6`).\n  - `C`: `4 + 0 + 0 = 4` (vẫn luôn có 4 ô `RV, DL, RA, SL`).\n- **Cặp `p,q` khi đứng trong thân `B` (`Main → A → B`):**\n  - `b2` khai báo ngay trong `B` (cấp 0), sau `z@4` và `b1@5` → `0,6`.\n  - `x` là tham số đầu của `A` (bao ngoài `B` 1 cấp) → `1,4`.\n  - `g2` là biến thứ hai của `Main` (bao ngoài `B` 2 cấp) → `2,5`.",
    ref: "Bài 13 tr.6, 24, 30"
  }, {
    id: "ch13-q16", type: "single", level: 3,
    tags: ["bo-lenh-stack", "sinh-ma-gan-bieu-thuc"],
    stem: "Trên máy ngăn xếp đang có `B = 0`, `T = 6` và 3 biến cục bộ `a` (`s[4] = 8`), `b` (`s[5] = 3`), `c` (`s[6] = 2`). Thực hiện dãy 8 lệnh sau:\n```\nLA 0,6\nLV 0,4\nLV 0,5\nLC 2\nML\nSB\nNEG\nST\n```\nSau khi chạy xong lệnh `ST`, giá trị mới của `c` (`s[6]`) và thanh ghi `T` là bao nhiêu?",
    options: [
      { id: "a", text: "`c = -2`, `T = 6`", why: "Đúng: dãy lệnh tính `c := -(a - b * 2) = -(8 - 6) = -2`, và `ST` đưa `T` trở về đúng `6`." },
      { id: "b", text: "`c = 2`, `T = 6`", why: "Sai: quên thực hiện lệnh đổi dấu `NEG`." },
      { id: "c", text: "`c = -10`, `T = 6`", why: "Sai: đã tính `-(8 - 3) * 2` thay vì thực hiện `ML` trên `3` và `2` trước rồi mới `SB`." },
      { id: "d", text: "`c = -2`, `T = 7`", why: "Sai: quên `ST` giảm `T` đi 2 (từ `8` xuống `6`, không phải xuống `7`)." }
    ],
    answer: ["a"],
    explanation: "Lần vết từng lệnh (phần stack từ chỉ số 7 trở lên):\n1. `LA 0,6` → `[6]`, `T = 7`\n2. `LV 0,4` → `[6, 8]`, `T = 8`\n3. `LV 0,5` → `[6, 8, 3]`, `T = 9`\n4. `LC 2` → `[6, 8, 3, 2]`, `T = 10`\n5. `ML` → `[6, 8, 6]`, `T = 9`\n6. `SB` → `[6, 2]`, `T = 8` (`8 - 6 = 2`)\n7. `NEG` → `[6, -2]`, `T = 8`\n8. `ST` → `s[6] := -2`, `T = 8 - 2 = 6`.",
    ref: "Bài 13 tr.11–14, 16"
  }, {
    id: "ch13-q17", type: "cloze", level: 3,
    tags: ["sinh-ma-gan-bieu-thuc", "bo-lenh-stack"],
    stem: "Hoàn thành đoạn mã máy ngăn xếp cho câu lệnh gán `z := -x + (y - 4) * 3` (các biến cục bộ `x`, `y`, `z` lần lượt ở offset `4`, `5`, `6`, độ sâu `p = 0`).",
    code: `{{b1}}
LV 0,4
{{b2}}
LV 0,5
LC 4
{{b3}}
LC 3
{{b4}}
AD
ST`,
    blanks: [
      { id: "b1", choices: ["LA 0,6", "LV 0,6", "LA 0,4"], answer: "LA 0,6" },
      { id: "b2", choices: ["NEG", "SB", "LC -1"], answer: "NEG" },
      { id: "b3", choices: ["SB", "AD", "NEG"], answer: "SB" },
      { id: "b4", choices: ["ML", "AD", "DV"], answer: "ML" }
    ],
    explanation: "- Vế trái là `z` (offset 6) → đẩy địa chỉ `LA 0,6` trước.\n- Số hạng đầu là `-x` → đẩy `LV 0,4` rồi đổi dấu bằng `NEG`.\n- Số hạng hai là `(y - 4) * 3` → đẩy `LV 0,5`, `LC 4`, trừ bằng `SB`, đẩy `LC 3`, nhân bằng `ML`.\n- Cuối cùng cộng hai số hạng (`AD`) và lưu vào `z` (`ST`). (Thử `x = 5, y = 10` → `-5 + 6 * 3 = 13`.)",
    ref: "Bài 13 tr.14, 16–17"
  }, {
    id: "ch13-q18", type: "cloze", level: 3,
    tags: ["sinh-ma-if-while-for", "bo-lenh-stack"],
    stem: "Đoạn mã máy ngăn xếp dưới đây dịch vòng lặp `While x > 0 Do Begin s := s + x; x := x - 2 End` (biến cục bộ `x` ở offset `4`, `s` ở offset `5`), bắt đầu từ địa chỉ lệnh `10` (ngay sau vòng lặp là lệnh ở địa chỉ `25`). Điền 4 chỗ trống.",
    code: `10: LV 0,4
11: LC 0
12: {{b1}}
13: {{b2}}
14: LA 0,5
15: LV 0,5
16: LV 0,4
17: AD
18: ST
19: LA 0,4
20: LV 0,4
21: LC 2
22: {{b3}}
23: ST
24: {{b4}}
25: ...`,
    blanks: [
      { id: "b1", choices: ["GT", "GE", "LT"], answer: "GT" },
      { id: "b2", choices: ["FJ 25", "FJ 24", "J 25"], answer: "FJ 25" },
      { id: "b3", choices: ["SB", "AD", "NEG"], answer: "SB" },
      { id: "b4", choices: ["J 10", "J 12", "J 14"], answer: "J 10" }
    ],
    explanation: "- Điều kiện `x > 0` → lệnh so sánh `GT` ở dòng `12`.\n- Khi điều kiện sai, `FJ` nhảy ra lệnh đầu tiên **sau** vòng lặp là địa chỉ `25` (`FJ 25`, không phải `24` vì dòng `24` là lệnh `J 10`).\n- Phép `x := x - 2` dùng `SB` ở dòng `22`.\n- Cuối thân vòng lặp phải quay về đầu phần tính điều kiện ở địa chỉ `10` → `J 10`. (Thử `x = 7, s = 0` → chạy 4 vòng, kết quả `s = 16, x = -1`.)",
    ref: "Bài 13 tr.15, 22"
  }, {
    id: "ch13-q19", type: "single", level: 3,
    tags: ["sinh-ma-if-while-for"],
    stem: "Áp dụng đúng sơ đồ sinh mã vòng lặp `For` (tr.23) cho câu lệnh `For i := 5 to 3 do s := s + i`, với giá trị ban đầu trước vòng lặp là `i = 0`, `s = 10` và đỉnh stack `T = 5`. Sau khi thực hiện xong câu lệnh `For`, bộ giá trị `(i, s, T)` bằng bao nhiêu?",
    options: [
      { id: "a", text: "`i = 0`, `s = 10`, `T = 5`", why: "Sai: theo sơ đồ tr.23, phép gán khởi tạo `i := 5` (`ST`) chạy **trước** nhãn `L1:` nên `i` đã bị đổi thành `5` trước khi kiểm tra điều kiện `5 <= 3`." },
      { id: "b", text: "`i = 5`, `s = 10`, `T = 5`", why: "Đúng: `i` được gán `5`; tại `L1`, `5 <= 3` trả về `0` nên `FJ L2` nhảy thẳng ra `L2: DCT 1`; thân chạy 0 lần nên `s` giữ `10` và `DCT 1` đưa `T` về lại `5`." },
      { id: "c", text: "`i = 5`, `s = 15`, `T = 5`", why: "Sai: vòng lặp `For` kiểm tra điều kiện `LE` ở đầu vòng (trước thân), nên thân chạy 0 lần chứ không chạy 1 lần." },
      { id: "d", text: "`i = 5`, `s = 10`, `T = 6`", why: "Sai: đã quên tác dụng của lệnh `DCT 1` tại `L2:` thu hồi ô `addr(i)` còn thừa trên stack." }
    ],
    answer: ["b"],
    explanation: "Theo tr.23: `LA i; CV; LC 5; ST` gán `i := 5` và giữ lại `[addr(i)]` (`T = 6`). Vào `L1`: `CV; LI; LC 3; LE` tính `5 <= 3` = `0`; `FJ L2` pop `0` (còn `[addr(i)]`, `T = 6`) và nhảy tới `L2: DCT 1` đưa `T` về `5`. Kết quả: `i = 5`, `s = 10`, `T = 5`.",
    ref: "Bài 13 tr.23"
  }, {
    id: "ch13-q20", type: "table", level: 3, mode: "text",
    tags: ["tham-tri-tham-bien-vm", "sinh-ma-gan-bieu-thuc"],
    stem: "Cho thủ tục mới `Procedure Update(a : Integer; Var b : Integer); Var k : Integer;` (`a` ở offset `4`, `b` ở offset `5`, `k` ở offset `6`). Để sinh mã cho câu lệnh `b := a + b + k;`, điền đúng lệnh ASM cho 6 bước dưới đây (mỗi ô gõ 1 lệnh chuẩn trong tập: `LA 0,5`, `LV 0,5`, `LV 0,4`, `LV 0,6`, `LI`, `AD`, `ST`).",
    corner: "Bước sinh mã",
    cols: ["Lệnh ASM"],
    rows: [
      "Bước 1: Đẩy L-value (địa chỉ biến gốc) của tham biến b",
      "Bước 2: Đẩy R-value của tham trị a",
      "Bước 3: Đẩy nội dung ô tham biến b (địa chỉ biến gốc)",
      "Bước 4: Giải tham chiếu lấy R-value của tham biến b",
      "Bước 5: Cộng a + b (sau đó sinh tiếp LV 0,6 và AD)",
      "Bước 6: Lưu kết quả biểu thức vào biến gốc của b"
    ],
    answer: {
      "0|0": "LV 0,5", "1|0": "LV 0,4", "2|0": "LV 0,5",
      "3|0": "LI", "4|0": "AD", "5|0": "ST"
    },
    explanation: "Toàn bộ 8 lệnh của `b := a + b + k` là: `LV 0,5` (L-value tham biến `b`), `LV 0,4` (tham trị `a`), `LV 0,5; LI` (R-value tham biến `b`), `AD`, `LV 0,6` (biến cục bộ `k`), `AD`, `ST`.",
    ref: "Bài 13 tr.16, 25–26"
  }, {
    id: "ch13-q21", type: "single", level: 3,
    tags: ["goi-ham-call", "tham-tri-tham-bien-vm"],
    stem: "Cho `Procedure IncBy(Var x : Integer; d : Integer);` khai báo trực tiếp trong `Main`, mã của `IncBy` bắt đầu ở địa chỉ `1`. Trong thân `Main` (biến cục bộ `n` ở offset `4`), dãy lệnh ASM nào dưới đây dịch **đúng** cho lời gọi `Call IncBy(n, n + 1)`?",
    options: [
      { id: "a", text: "`INT 4; LV 0,4; LV 0,4; LC 1; AD; DCT 6; CALL 0,1`", why: "Sai ở đối số thứ nhất: `x` là **tham biến (`Var`)** nên phải truyền địa chỉ `LA 0,4`, không phải giá trị `LV 0,4`." },
      { id: "b", text: "`INT 4; LA 0,4; LV 0,4; LC 1; AD; DCT 5; CALL 0,1`", why: "Sai hệ số `DCT`: có `k = 2` tham số nên phải giảm `4 + 2 = 6` (`DCT 6`), không phải `DCT 5`." },
      { id: "c", text: "`INT 4; LA 0,4; LV 0,4; LC 1; AD; DCT 6; CALL 0,1`", why: "Đúng: `INT 4` chừa 4 ô quản trị; đối số 1 là tham biến nên `LA 0,4`; đối số 2 là tham trị nên `LV 0,4; LC 1; AD`; lùi `T` bằng `DCT (4 + 2) = DCT 6`; gọi `CALL 0,1` vì `IncBy` khai báo ngay trong `Main`." },
      { id: "d", text: "`INT 4; LA 0,4; LV 0,4; LC 1; AD; DCT 6; CALL 1,1`", why: "Sai độ sâu `p`: `Main` chứa trực tiếp khai báo của `IncBy` nên `p = 0` (`CALL 0,1`), không phải `CALL 1,1`." }
    ],
    answer: ["c"],
    explanation: "Áp dụng quy trình 4 bước tr.28 kết hợp tham trị/tham biến: `INT 4` → truyền địa chỉ `LA 0,4` cho `Var x` → truyền giá trị `n + 1` (`LV 0,4; LC 1; AD`) cho `d` → `DCT 6` (`4 + 2`) → `CALL 0,1`. (Với `n = 10`, sau lời gọi `n` trở thành `21`.)",
    ref: "Bài 13 tr.25, 28–29"
  }, {
    id: "ch13-q22", type: "single", level: 3,
    tags: ["goi-ham-call", "dl-sl"],
    stem: "Cho cây lồng phạm vi 4 cấp sau (mũi tên là quan hệ khai báo trực tiếp bên trong):\n```\nProgram M\n ├─ Procedure A\n │   ├─ Function B\n │   │   └─ Function E\n │   └─ Procedure C\n └─ Procedure D\n```\nXác định bộ giá trị độ sâu `p` của lệnh `CALL p, q` lần lượt cho 4 lời gọi: (1) `B` gọi `E`, (2) `B` gọi đệ quy `B`, (3) `E` gọi `C`, (4) `E` gọi `D`.",
    options: [
      { id: "a", text: "`(0, 0, 1, 2)`", why: "Sai: đã tính độ sâu tới chính callee thay vì tới **khối chứa khai báo** của callee (ví dụ `B` gọi đệ quy `B` không thể có `p = 0`)." },
      { id: "b", text: "`(0, 1, 2, 3)`", why: "Đúng: nơi khai báo của `E` là `B` (`B→B: 0`); nơi khai báo `B` là `A` (`B→A: 1`); nơi khai báo `C` là `A` (`E→B→A: 2`); nơi khai báo `D` là `M` (`E→B→A→M: 3`)." },
      { id: "c", text: "`(1, 1, 2, 3)`", why: "Sai ở (1): `E` khai báo ngay bên trong `B` nên `B` gọi `E` có `p = 0`." },
      { id: "d", text: "`(0, 1, 1, 2)`", why: "Sai ở (3) và (4): `E` nằm sâu hơn `B` 1 cấp, nên từ `E` lên `A` là `2` và lên `M` là `3`." }
    ],
    answer: ["b"],
    explanation: "Quy tắc tr.29: `p = depth(caller) - depth(khối chứa khai báo callee)` (tính độ sâu: `M = 0`, `A = D = 1`, `B = C = 2`, `E = 3`):\n1. `B(2)` gọi `E` (khai báo ở `B`, cấp 2): `2 - 2 = 0`.\n2. `B(2)` gọi `B` (khai báo ở `A`, cấp 1): `2 - 1 = 1`.\n3. `E(3)` gọi `C` (khai báo ở `A`, cấp 1): `3 - 1 = 2`.\n4. `E(3)` gọi `D` (khai báo ở `M`, cấp 0): `3 - 0 = 3`.",
    ref: "Bài 13 tr.24, 29"
  },

  /* ======================= MỨC 4 – VẬN DỤNG CAO (4) ======================= */
  {
    id: "ch13-q23", type: "scenario", level: 4,
    tags: ["sinh-ma-gan-bieu-thuc", "bo-lenh-stack"],
    stem: "**Phân tích code C sinh mã biểu thức (`compileExpression3` tr.19 & `compileTerm2` tr.20).** Trên slide tr.19, nhánh `case SB_MINUS:` viết:\n```c\neat(SB_MINUS);\ncheckIntType(argType1);\nargType2 = compileTerm();\ncheckIntType(argType2);\ngenSB();                              // Dòng A\nresultType = compileExpression3(argType1); // Dòng B\n```\nGiả sử một lập trình viên **đảo ngược vị trí Dòng A và Dòng B** (đặt `genSB();` **sau** lời gọi đệ quy `compileExpression3(argType1)`) rồi biên dịch biểu thức `a - b - c` với `a = 10`, `b = 4`, `c = 1` (biến cục bộ offset `4, 5, 6`).",
    parts: [{
      type: "single",
      stem: "(a) Dãy lệnh ASM sinh ra cho biểu thức `a - b - c` khi bị đảo thứ tự Dòng A và Dòng B là gì?",
      options: [
        { id: "a", text: "`LV 0,4; LV 0,5; SB; LV 0,6; SB`", why: "Đây là dãy lệnh ĐÚNG khi giữ nguyên `genSB()` trước đệ quy." },
        { id: "b", text: "`LV 0,4; LV 0,5; LV 0,6; SB; SB`", why: "Đúng: đệ quy đi hết xuống `c` rồi mới lần lượt phát `SB` của lần gọi trong và `SB` của lần gọi ngoài." },
        { id: "c", text: "`LV 0,6; LV 0,5; LV 0,4; SB; SB`", why: "Thứ tự đọc token `a`, `b`, `c` vẫn là trái sang phải." },
        { id: "d", text: "`LV 0,4; SB; LV 0,5; SB; LV 0,6`", why: "`compileTerm()` vẫn được gọi trước `genSB()`." }
      ],
      answer: ["b"],
      explanation: "Do `genSB()` bị đẩy xuống sau đệ quy, cả 3 toán hạng `LV 0,4`, `LV 0,5`, `LV 0,6` đều được phát ra trước, rồi mới phát liền hai lệnh `SB; SB` khi thoát đệ quy."
    }, {
      type: "single",
      stem: "(b) Khi máy ngăn xếp chạy dãy lệnh bị đảo đó với `a = 10, b = 4, c = 1`, giá trị kết quả trên đỉnh stack bằng bao nhiêu (so với kết quả đúng `(10 - 4) - 1 = 5`)?",
      options: [
        { id: "a", text: "`5` (không đổi)", why: "Sai: `SB` đầu tiên trừ `4 - 1 = 3`, rồi `SB` thứ hai trừ `10 - 3 = 7`." },
        { id: "b", text: "`7` (tính thành `10 - (4 - 1)`, sai kết hợp phải)", why: "Đúng: stack `[10, 4, 1]` → `SB` → `[10, 3]` → `SB` → `[7]`." },
        { id: "c", text: "`-5` (đổi dấu kết quả)", why: "Sai: `10 - 3 = 7`." },
        { id: "d", text: "`-7` (tính thành `(1 - 4) - 10`)", why: "Sai: `SB` lấy phần tử dưới trừ phần tử trên (`s[t-1] - s[t]`)." }
      ],
      answer: ["b"],
      explanation: "Stack diễn biến: `[10]` → `[10, 4]` → `[10, 4, 1]` → `SB` → `[10, 3]` → `SB` → `[7]`. Biểu thức bị biến thành kết hợp phải `a - (b - c)`."
    }, {
      type: "single",
      stem: "(c) Nếu lỗi đảo thứ tự tương tự xảy ra ở cả `compileExpression3` và `compileTerm2`, những toán tử nào trong `{+, -, *, /}` sẽ bị **sai kết quả giá trị số học**?",
      options: [
        { id: "a", text: "Cả 4 toán tử `+`, `-`, `*`, `/`", why: "Sai: `+` và `*` có tính kết hợp nên `(a + b) + c = a + (b + c)`." },
        { id: "b", text: "Chỉ toán tử `-` và `/`", why: "Đúng: phép trừ và phép chia không có tính kết hợp nên đổi sang kết hợp phải làm sai giá trị (ví dụ `16 / 4 / 2`: đúng là `2`, bị đảo thành `16 / 2 = 8`)." },
        { id: "c", text: "Chỉ toán tử `+` và `-`", why: "Sai: phép chia `/` trong `compileTerm2` cũng bị sai." },
        { id: "d", text: "Không toán tử nào sai vì máy ngăn xếp tự cân bằng độ ưu tiên", why: "Sai: máy ngăn xếp chỉ thực thi đúng thứ tự lệnh hậu tố đã sinh." }
      ],
      answer: ["b"],
      explanation: "Phép `+` và `*` có tính kết hợp, nhưng `-` và `/` thì không. Vì vậy trong tr.19–20, việc gọi `genAD/SB/ML/DV` **trước** lời gọi đệ quy đuôi là bắt buộc để bảo toàn tính kết hợp trái."
    }],
    explanation: "**Tổng hợp.** Gọi `genSB()` / `genDV()` trước đệ quy `compileExpression3` / `compileTerm2` tạo dạng hậu tố kết hợp trái `a b - c -` (`5`). Nếu đẩy xuống sau đệ quy, mã thành `a b c - -` tương ứng `a - (b - c)` (`7`), làm sai kết quả cho các toán tử không kết hợp là `-` và `/`.",
    ref: "Bài 13 tr.14, 19–20"
  }, {
    id: "ch13-q24", type: "scenario", level: 4,
    tags: ["de-quy-stack", "dl-sl", "goi-ham-call"],
    stem: "**Phân tích chuỗi `SL` vs `DL` trong hàm đệ quy truy cập biến toàn cục.** Cho chương trình KPL mới:\n```\nProgram Total;\n  Var s : Integer;                   (* offset 4 ở Main *)\n  Function SumTo(n : Integer) : Integer;   (* n ở offset 4, mã bắt đầu ở dòng 1 *)\n  Begin\n    If n = 0 Then SumTo := s\n    Else SumTo := n + SumTo(n - 1)\n  End;\nBegin\n  s := 10;\n  Call WriteI(SumTo(2))\nEnd.\n```",
    parts: [{
      type: "single",
      stem: "(a) Khi thực thi lệnh `SumTo := s` tại lần gọi sâu nhất `SumTo(0)` (lúc này trên stack có 4 bản hoạt động: `Main`, `SumTo(2)`, `SumTo(1)`, `SumTo(0)`), lệnh đọc biến toàn cục `s` là `LV p, 4` với `p` bằng bao nhiêu?",
      options: [
        { id: "a", text: "`p = 1`", why: "Đúng: `s` khai báo ở `Main` (bao ngoài `SumTo` đúng 1 cấp); nhờ lời gọi đệ quy dùng `CALL 1, 1`, con trỏ `SL` của mọi frame `SumTo` đều trỏ thẳng về `Main` nên luôn chỉ cần đi 1 bước `SL`!" },
        { id: "b", text: "`p = 3`", why: "Sai: nhầm độ sâu tĩnh (`SL`) với số lượng frame đệ quy trên stack (`DL`). Lệnh `LV p, 4` được sinh cố định lúc biên dịch, không thể thay đổi theo `n`!" },
        { id: "c", text: "`p = 0`", why: "Sai: `p = 0` sẽ đọc nhầm tham số `n` (cũng ở offset 4) của chính `SumTo(0)`." },
        { id: "d", text: "`p = 2`", why: "Sai: đi 2 bước `SL` sẽ vượt quá `Main`." }
      ],
      answer: ["a"],
      explanation: "Độ sâu tĩnh từ `SumTo` lên `Main` luôn là `1` nên lệnh là `LV 1, 4` bất kể đệ quy sâu bao nhiêu tầng."
    }, {
      type: "single",
      stem: "(b) Giả sử bộ sinh mã mắc lỗi: ở lời gọi đệ quy `SumTo(n - 1)` lại sinh **`CALL 0, 1`** thay vì `CALL 1, 1` (lời gọi `SumTo(2)` từ `Main` vẫn là `CALL 0, 1`). Khi đó tại `SumTo(0)`, lệnh `LV 1, 4` sẽ đọc nhầm ô nhớ nào và `WriteI(SumTo(2))` in ra kết quả sai bằng bao nhiêu?",
      options: [
        { id: "a", text: "Đọc nhầm `n = 1` của `SumTo(1)` → in ra `4` (sai so với `13`)", why: "Đúng: `CALL 0, 1` làm `SL` của `SumTo(0)` trỏ vào `SumTo(1)` thay vì `Main`; ô offset `4` của `SumTo(1)` là `n = 1` ⇒ `SumTo(0) = 1`, `SumTo(1) = 1 + 1 = 2`, `SumTo(2) = 2 + 2 = 4`!" },
        { id: "b", text: "Đọc nhầm `n = 2` của `SumTo(2)` → in ra `5`", why: "Sai: `SL` của `SumTo(0)` trỏ vào caller gần nhất `SumTo(1)` (có `n = 1`), không phải `SumTo(2)`." },
        { id: "c", text: "Đọc nhầm `n = 0` của `SumTo(0)` → in ra `3`", why: "Sai: `LV 1, 4` vẫn đi 1 bước theo `SL` lên `SumTo(1)`." },
        { id: "d", text: "Vẫn in ra đúng `13` vì `s` là biến toàn cục", why: "Sai: khi `SL` bị sai thì `base(1)` không còn trỏ về `Main` nữa." }
      ],
      answer: ["a"],
      explanation: "Với `CALL 0, 1`: `SL(SumTo(2)) = Main`, nhưng `SL(SumTo(1)) = SumTo(2)` và `SL(SumTo(0)) = SumTo(1)`. Do đó tại `SumTo(0)`, `LV 1, 4` đọc `s[base(1) + 4] = s[B(SumTo(1)) + 4] = n = 1`! Tổng trả về là `2 + 1 + 1 = 4` thay vì `2 + 1 + 10 = 13`."
    }, {
      type: "single",
      stem: "(c) Ở chương trình đúng (`CALL 1, 1`), tại thời điểm ngay trước lệnh `EF` của `SumTo(0)`, cần đi ngược bao nhiêu bước theo `DL` và bao nhiêu bước theo `SL` để về tới `Main frame`?",
      options: [
        { id: "a", text: "`3` bước theo `DL`, `1` bước theo `SL`", why: "Đúng: chuỗi `DL` đi qua `SumTo(0) → SumTo(1) → SumTo(2) → Main` (3 bước), còn chuỗi `SL` đi thẳng `SumTo(0) → Main` (1 bước)." },
        { id: "b", text: "`1` bước theo `DL`, `3` bước theo `SL`", why: "Sai: đã đảo ngược `DL` và `SL`." },
        { id: "c", text: "`3` bước theo `DL`, `3` bước theo `SL`", why: "Sai: nếu `SL` cũng 3 bước thì `LV 1, 4` đã không truy cập được `s` ở `Main`." },
        { id: "d", text: "`2` bước theo `DL`, `1` bước theo `SL`", why: "Sai: trên stack có 3 frame `SumTo` nằm trên `Main` nên cần 3 bước `DL`." }
      ],
      answer: ["a"],
      explanation: "Chuỗi `DL` ghi nhận lịch sử lời gọi động (3 lần gọi lồng nhau), còn chuỗi `SL` ghi nhận cấu trúc lồng tĩnh (chỉ 1 cấp từ `SumTo` ra `Main`)."
    }],
    explanation: "**Tổng hợp.** Đây là minh họa sắc nét nhất lý do gọi đệ quy bắt buộc dùng `CALL 1, q` thay vì `CALL 0, q`: chỉ cần sinh nhầm `p = 0`, chuỗi `SL` bị biến thành chuỗi `DL`, khiến mọi lệnh truy cập biến toàn cục (`LV 1, 4`) đọc nhầm sang frame đệ quy trước đó (`SumTo(2)` in ra `4` thay vì `13`).",
    ref: "Bài 13 tr.8–10, 24, 29, 32–33"
  }, {
    id: "ch13-q25", type: "multi", level: 4, partial: true,
    tags: ["tham-tri-tham-bien-vm", "goi-ham-call", "ep-ef"],
    stem: "**Đánh giá / Bắt lỗi mã ASM.** Cho chương trình KPL:\n```\nProgram P;\n  Var a : Integer; b : Integer;                  (* a@4, b@5 *)\n  Procedure Swap(Var u : Integer; Var v : Integer); (* u@4, v@5, t@6 *)\n    Var t : Integer;\n    Begin t := u; u := v; v := t End;\nBegin\n  a := 3; b := 9; Call Swap(a, b)\nEnd.\n```\nMột sinh viên viết đoạn mã ASM (từ dòng `0` đến `28`), trong đó có một số chỗ nghi vấn liệt kê bên dưới. Hãy chọn **tất cả các mục thực sự là LỖI SAI**.",
    options: [
      { id: "a", text: "Trong `Main`, trước `CALL` đẩy đối số cho `Swap(a, b)` bằng `LV 0,4; LV 0,5`", why: "LỖI SAI: `u, v` đều là tham biến (`Var`), caller phải đẩy địa chỉ `LA 0,4; LA 0,5`." },
      { id: "b", text: "Trong `Main`, sau khi đẩy 2 đối số viết `DCT 5` rồi `CALL 0,1`", why: "LỖI SAI: có `k = 2` tham số nên phải là `DCT (4 + 2) = DCT 6`; `DCT 5` làm lệch toàn bộ frame mới đi 1 ô." },
      { id: "c", text: "Trong `Swap`, lệnh `t := u` viết `LA 0,6; LV 0,4; ST`", why: "LỖI SAI: `u` là tham biến nên `LV 0,4` mới chỉ lấy được **địa chỉ của `a`**, thiếu lệnh `LI` để lấy giá trị của `a` gán vào `t`." },
      { id: "d", text: "Cuối thân thủ tục `Swap`, kết thúc bằng lệnh `EF`", why: "LỖI SAI: `Swap` là thủ tục (không có giá trị trả về), phải kết thúc bằng `EP` (`t := b - 1`); dùng `EF` sẽ để dư 1 ô `RV` trên stack của `Main`." },
      { id: "e", text: "Trong `Swap`, lệnh `u := v` bắt đầu bằng `LV 0,4` để lấy L-value của `u`", why: "KHÔNG PHẢI LỖI (ĐÚNG): với tham biến `u`, nội dung ô `u` chính là địa chỉ biến gốc `a`, nên L-value của `u` đúng là `LV 0,4` (tr.25)." },
      { id: "f", text: "Đầu thân `Swap` cấp phát frame bằng lệnh `INT 7`", why: "KHÔNG PHẢI LỖI (ĐÚNG): `Swap` có 4 ô quản trị + 2 tham số (`u, v`) + 1 biến cục bộ (`t`) = `7` ô." }
    ],
    answer: ["a", "b", "c", "d"],
    explanation: "Bốn lỗi sai thực sự là (a) truyền `LV` thay `LA` cho tham biến, (b) `DCT 5` thay `DCT 6`, (c) thiếu `LI` khi đọc R-value tham biến `u`, và (d) dùng `EF` thay `EP` cho thủ tục. Hai ý (e) và (f) hoàn toàn chính xác.",
    ref: "Bài 13 tr.12, 25–26, 28, 30–31"
  }, {
    id: "ch13-q26", type: "scenario", level: 4,
    tags: ["sinh-ma-if-while-for", "dich-tu-3ac", "bo-lenh-stack"],
    stem: "**Sáng tạo (vận dụng mở rộng).** (1) Slide tr.23 chỉ trình bày `For v := exp1 to exp2 do st`; hãy mở rộng sang cấu trúc mới **`For v := exp1 downto exp2 do st`** (lặp chừng nào `v >= exp2`, mỗi bước giảm `v` đi `1`). (2) Áp dụng nguyên lý sinh mã đích trực tiếp từ mã ba địa chỉ (tr.34) cho đoạn 2 lệnh `t1 := a + b; if t1 < c goto L1` (`a@4, b@5, c@6, t1@7` cục bộ).",
    parts: [{
      type: "single",
      stem: "(a) So với sơ đồ `For ... to` (tr.23), cần thay đổi chính xác cặp lệnh nào để được `For ... downto`?",
      options: [
        { id: "a", text: "Đổi `LE` thành `GE` (điều kiện `v >= exp2`) và đổi `AD` thành `SB` trong `CV; CV; LI; LC 1; SB; ST`", why: "Đúng: điều kiện lặp đổi từ `<=` sang `>=`, bước cập nhật đổi từ `v + 1` sang `v - 1`; mọi lệnh `CV`, `LI`, `FJ`, `J`, `DCT 1` giữ nguyên." },
        { id: "b", text: "Đổi `LE` thành `GT` và đổi `LC 1` thành `LC -1`", why: "Sai: `For 4 downto 1` vẫn chạy khi `v = 1` nên điều kiện phải là `GE` (`>=`), không phải `GT` (`>`)." },
        { id: "c", text: "Đổi `LE` thành `GE`, đổi `AD` thành `SB`, và bỏ lệnh `DCT 1` ở `L2:`", why: "Sai: `addr(v)` vẫn được giữ suốt vòng nên vẫn bắt buộc có `DCT 1` ở `L2:`." },
        { id: "d", text: "Đổi `FJ L2` thành `J L2` và đổi `AD` thành `SB`", why: "Sai: `J L2` là nhảy không điều kiện, sẽ thoát ngay lập tức." }
      ],
      answer: ["a"],
      explanation: "Chỉ cần thay `LE → GE` và `AD → SB`. (Kiểm chứng `For v := 4 downto 1 do s := s + v`: cộng `4 + 3 + 2 + 1 = 10`, cuối vòng `v = 0`.)"
    }, {
      type: "single",
      stem: "(b) Trong đoạn giảm `v`: `CV; CV; LI; LC 1; SB; ST`, nếu đổi thứ tự hai lệnh giữa thành `CV; CV; LC 1; LI; SB; ST` thì chuyện gì xảy ra?",
      options: [
        { id: "a", text: "Tính ra `1 - v` thay vì `v - 1`", why: "Sai: còn tệ hơn thế — `LI` nằm ngay sau `LC 1` nên không hề đọc `s[addr(v)]`!" },
        { id: "b", text: "Lệnh `LI` sẽ đọc `s[1]` (ô `DL` của frame!) thay vì đọc `s[addr(v)]`, làm sai hoàn toàn cả giá trị lẫn stack", why: "Đúng: khi `LC 1` đẩy `1` lên đỉnh stack, lệnh `LI` (`s[t] := s[s[t]]`) sẽ thay `1` bằng `s[1]`, sau đó `SB` lấy `addr(v) - s[1]`!" },
        { id: "c", text: "Kết quả không đổi vì phép cộng/trừ trên stack giao hoán", why: "Sai hoàn toàn: `LI` tác động trực tiếp vào ô đỉnh stack và `SB` không giao hoán." },
        { id: "d", text: "Chỉ gây dư 1 ô trên stack sau khi `ST` xong", why: "Sai: số lượng lệnh đẩy/pop không đổi, lỗi nằm ở ngữ nghĩa `LI` giải tham chiếu nhầm số `1`." }
      ],
      answer: ["b"],
      explanation: "Sau `CV; CV; LC 1`, stack là `[addr(v), addr(v), addr(v), 1]`. Lệnh `LI` lấy `s[1]` thay vì `s[addr(v)]`, sau đó `SB` trừ `addr(v) - s[1]` — hỏng toàn bộ logic."
    }, {
      type: "single",
      stem: "(c) Dịch đoạn mã ba địa chỉ `t1 := a + b; if t1 < c goto L1` sang mã máy ngăn xếp (biến cục bộ `a@4, b@5, c@6, t1@7`). Vì máy ngăn xếp chỉ có lệnh nhảy khi sai (`FJ`), dãy lệnh nào đúng?",
      options: [
        { id: "a", text: "`LA 0,7; LV 0,4; LV 0,5; AD; ST; LV 0,7; LV 0,6; LT; FJ L1`", why: "Sai: `LT; FJ L1` nhảy tới `L1` khi `t1 < c` **SAI** (tức `t1 >= c`), ngược với `if t1 < c goto L1`!" },
        { id: "b", text: "`LA 0,7; LV 0,4; LV 0,5; AD; ST; LV 0,7; LV 0,6; GE; FJ L1`", why: "Đúng: `t1 < c` đúng tương đương `t1 >= c` (`GE`) **sai** (`0`), nên `GE; FJ L1` nhảy tới `L1` đúng khi `t1 < c`!" },
        { id: "c", text: "`LA 0,7; LV 0,4; LV 0,5; AD; ST; LV 0,7; LV 0,6; GT; FJ L1`", why: "Sai biên: `GT` sai khi `t1 <= c`, nên khi `t1 = c` cũng bị nhảy tới `L1`." },
        { id: "d", text: "`LA 0,7; LV 0,4; LV 0,5; AD; ST; LV 0,6; LV 0,7; LT; FJ L1`", why: "Sai biên: `c < t1` sai tương đương `t1 <= c`, nên khi `t1 = c` cũng bị nhảy tới `L1`." }
      ],
      answer: ["b"],
      explanation: "Do máy ngăn xếp chỉ có `FJ` (nhảy khi đỉnh stack bằng `0`), muốn dịch `if t1 < c goto L1` phải phủ định điều kiện `<` thành `>=` (`GE`), rồi dùng `FJ L1`: khi `t1 < c` đúng thì `GE` cho `0` và `FJ L1` nhảy đúng tới `L1`."
    }],
    explanation: "**Tổng hợp.** (a) `For ... downto` chỉ đổi `LE → GE` và `AD → SB`. (b) Thứ tự `CV; CV; LI; LC 1; SB; ST` là bắt buộc vì `LI` giải tham chiếu ô đỉnh stack. (c) Khi dịch trực tiếp từ mã 3 địa chỉ sang máy ngăn xếp chỉ có `FJ`, lệnh `if x relop y goto L` được dịch bằng phép so sánh phủ định (`<` ↔ `GE`, `<=` ↔ `GT`, `=` ↔ `NE`, ...) theo sau là `FJ L`.",
    ref: "Bài 13 tr.12, 15, 23, 34"
  },

  /* ======================= 4 BÀI TỰ LUẬN TỪNG BƯỚC ======================= */
  {
    id: "ch13-tl1", type: "scenario", level: 3, essay: true,
    tags: ["sinh-ma-gan-bieu-thuc", "sinh-ma-if-while-for", "bo-lenh-stack"],
    stem: "**Tự luận 1 (Sinh mã `While` + `If-Else` + Lần vết).** Cho đoạn lệnh trong thân `Main` (3 biến cục bộ `a` offset `4`, `b` offset `5`, `r` offset `6`; giả sử `a` và `b` đã được gán ở các dòng `1..6`, lệnh `r := 0` bắt đầu từ dòng `7`):\n```\nr := 0;\nWhile a >= b Do\n  Begin\n    a := a - b;\n    r := r + 1\n  End;\nIf a = 0 Then Call WriteI(r) Else Call WriteI(-1)\n```\n(1) Sinh trọn dãy lệnh ASM đánh số từ địa chỉ `7` đến lệnh `HL` cuối cùng.\n(2) Lần vết `(a, b, r)` và kết quả in ra khi ban đầu `a = 13, b = 4` (và khi `a = 12, b = 4`).",
    parts: [{
      type: "single",
      stem: "(1) Với `r := 0` nằm ở dòng `7..9` và đầu vòng `While` ở dòng `10`, cặp lệnh nhảy của vòng `While` (`FJ` và `J`) là gì?",
      options: [
        { id: "a", text: "`13: FJ 25` và `24: J 10`", why: "Đúng: `10..12` tính `a >= b` (`LV 0,4; LV 0,5; GE`); `13: FJ 25`; `14..18` là `a := a - b`; `19..23` là `r := r + 1`; `24: J 10`; `25` là đầu lệnh `If`." },
        { id: "b", text: "`13: FJ 24` và `24: J 10`", why: "Sai: `24` là lệnh `J 10` của chính vòng `While`, nhảy tới `24` sẽ tạo vòng lặp vô hạn." },
        { id: "c", text: "`13: FJ 25` và `24: J 14`", why: "Sai: nhảy về `14` sẽ bỏ qua phần kiểm tra điều kiện `a >= b` ở `10..13`." },
        { id: "d", text: "`13: FJ 26` và `25: J 10`", why: "Sai địa chỉ: mỗi lệnh gán `a := a - b` và `r := r + 1` dài đúng 5 lệnh (`14..18` và `19..23`)." }
      ],
      answer: ["a"], explanation: "Vòng `While` chiếm dòng `10..24`, nên `FJ 25` nhảy ra dòng `25` (đầu lệnh `If`) và `24: J 10` quay lại đầu điều kiện."
    }, {
      type: "single",
      stem: "(1b) Ở lệnh `If a = 0 Then Call WriteI(r) Else Call WriteI(-1)` (bắt đầu tại `25`), nhánh `Else` và lệnh `HL` nằm ở địa chỉ nào?",
      options: [
        { id: "a", text: "Nhánh `Else` ở `31`, `HL` ở `34`", why: "Sai: thiếu lệnh `J` cuối nhánh `Then`." },
        { id: "b", text: "Nhánh `Else` ở `32`, `HL` ở `35`", why: "Đúng: `25..27` (`LV 0,4; LC 0; EQ`), `28: FJ 32`, `29..30` (`LV 0,6; WRI`), `31: J 35`, `32..34` (`LC 1; NEG; WRI`), `35: HL`." },
        { id: "c", text: "Nhánh `Else` ở `32`, `HL` ở `34`", why: "Sai: `WriteI(-1)` cần 3 lệnh `LC 1; NEG; WRI` (`32, 33, 34`) nên `HL` ở `35`." },
        { id: "d", text: "Nhánh `Else` ở `33`, `HL` ở `36`", why: "Sai: nhánh `Then` chỉ gồm `29: LV 0,6`, `30: WRI`, `31: J 35`." }
      ],
      answer: ["b"], explanation: "`28: FJ 32` nhảy vào nhánh `Else` (`32..34`), còn `31: J 35` nhảy vượt qua `Else` tới `35: HL`."
    }, {
      type: "single",
      stem: "(2) Kết quả in ra khi `(a, b) = (13, 4)` và khi `(a, b) = (12, 4)` lần lượt là gì?",
      options: [
        { id: "a", text: "`3` và `3`", why: "Sai: với `(13, 4)`, sau 3 vòng `a = 1 ≠ 0` nên rơi vào nhánh `Else` in `-1`." },
        { id: "b", text: "`-1` và `3`", why: "Đúng: thuật toán chia nguyên `a` cho `b` bằng phép trừ lặp — chỉ in thương `r` khi chia hết (`a = 0`), ngược lại in `-1`." },
        { id: "c", text: "`1` và `0`", why: "Sai: chương trình in `r` (hoặc `-1`), không in số dư `a`." },
        { id: "d", text: "`-1` và `-1`", why: "Sai: với `(12, 4)`, sau 3 vòng `a = 0` nên vào nhánh `Then` in `r = 3`." }
      ],
      answer: ["b"], explanation: "Với `(13, 4)`: `(9,1) → (5,2) → (1,3)` dừng, `a = 1 ≠ 0` → in `-1`. Với `(12, 4)`: `(8,1) → (4,2) → (0,3)` dừng, `a = 0` → in `3`."
    }],
    explanation: "**Lời giải từng bước.**\n**(1) Mã ASM (giả sử `0: INT 7`, `1..6` khởi tạo `a, b`):**\n```\n 7: LA 0,6   ; r := 0\n 8: LC 0\n 9: ST\n10: LV 0,4   ; L1: While a >= b\n11: LV 0,5\n12: GE\n13: FJ 25    ; thoát ra L2 = 25\n14: LA 0,4   ; a := a - b\n15: LV 0,4\n16: LV 0,5\n17: SB\n18: ST\n19: LA 0,6   ; r := r + 1\n20: LV 0,6\n21: LC 1\n22: AD\n23: ST\n24: J 10     ; quay lại L1\n25: LV 0,4   ; L2: If a = 0\n26: LC 0\n27: EQ\n28: FJ 32    ; sang Else = 32\n29: LV 0,6   ; Then: WriteI(r)\n30: WRI\n31: J 35     ; qua Else tới 35\n32: LC 1     ; Else: WriteI(-1)\n33: NEG\n34: WRI\n35: HL\n```\n**(2) Lần vết:**\n- Ban đầu `a = 13, b = 4, r = 0`: vòng 1 (`a = 9, r = 1`) → vòng 2 (`a = 5, r = 2`) → vòng 3 (`a = 1, r = 3`) → `1 >= 4` sai → `FJ 25` → `1 = 0` sai → `FJ 32` → in **`-1`**.\n- Ban đầu `a = 12, b = 4, r = 0`: vòng 1 (`8, 1`) → vòng 2 (`4, 2`) → vòng 3 (`0, 3`) → `0 >= 4` sai → `0 = 0` đúng → in **`3`**.",
    ref: "Bài 13 tr.13–16, 21–22"
  }, {
    id: "ch13-tl2", type: "scenario", level: 3, essay: true,
    tags: ["sinh-ma-if-while-for", "bo-lenh-stack"],
    stem: "**Tự luận 2 (Sinh mã & lần vết stack cho vòng lặp `For` tr.23).** Cho đoạn lệnh trong `Main` (`n` offset `4`, `i` offset `5`, `s` offset `6`; giả sử `0: INT 7`, `1..3` gán `n`, `4..6` gán `s := 0`):\n```\ns := 0;\nFor i := 1 to n Do\n  s := s + i * 2\n```\n(1) Sinh đầy đủ mã ASM cho vòng `For` từ địa chỉ `7` theo đúng sơ đồ trang 23.\n(2) Lần vết đỉnh stack và `T` khi `n = 2` tại 4 mốc: sau `ST` khởi tạo `i := 1`, sau `FJ L2` vòng 1, sau đoạn tăng `i` (`CV; CV; LI; LC 1; AD; ST`) vòng 1, và sau `DCT 1` khi thoát vòng lặp.",
    parts: [{
      type: "single",
      stem: "(1) Với phần khởi tạo `i := 1` nằm ở dòng `7..10` (`LA 0,5; CV; LC 1; ST`), nhãn đầu vòng `L1` và nhãn thoát `L2` (lệnh `DCT 1`) nằm ở địa chỉ nào?",
      options: [
        { id: "a", text: "`L1 = 11`, `L2 = 30`", why: "Đúng: `11..15` kiểm `i <= n` (`CV; LI; LV 0,4; LE; FJ 30`); `16..22` là `s := s + i * 2` (7 lệnh); `23..28` là `CV; CV; LI; LC 1; AD; ST` (6 lệnh); `29: J 11`; `30: DCT 1`." },
        { id: "b", text: "`L1 = 10`, `L2 = 29`", why: "Sai: dòng `10` là lệnh `ST` khởi tạo `i := 1`, phải đứng trước `L1`." },
        { id: "c", text: "`L1 = 11`, `L2 = 29`", why: "Sai: dòng `29` là lệnh `J 11`, không phải `DCT 1`." },
        { id: "d", text: "`L1 = 11`, `L2 = 31`", why: "Sai: `s := s + i * 2` gồm 7 lệnh (`LA 0,6; LV 0,6; LV 0,5; LC 2; ML; AD; ST`) ở `16..22`." }
      ],
      answer: ["a"], explanation: "`L1 = 11`, `L2 = 30` (`15: FJ 30`, `29: J 11`, `30: DCT 1`)."
    }, {
      type: "single",
      stem: "(2) Khi `n = 2` (nên trước vòng `For` có `T = 6`), giá trị của `T` và đỉnh stack `s[T]` tại thời điểm ngay sau `ST` khởi tạo (`10: ST`) và ngay sau `DCT 1` (`30: DCT 1`) lần lượt là gì?",
      options: [
        { id: "a", text: "Sau `10: ST`: `T = 7, s[7] = 5` (địa chỉ `i`); sau `30: DCT 1`: `T = 6` và `s = 6`", why: "Đúng: `s[7]` giữ địa chỉ `5` của `i` xuyên suốt 2 vòng (`s = 2 + 4 = 6`, `i` tăng thành `3`), rồi `DCT 1` đưa `T` từ `7` về `6`." },
        { id: "b", text: "Sau `10: ST`: `T = 6, s[6] = 0`; sau `30: DCT 1`: `T = 5`", why: "Sai: `CV` ở dòng `8` đã đẩy thêm một bản sao `addr(i) = 5` nên sau `ST` phải còn `T = 7`." },
        { id: "c", text: "Sau `10: ST`: `T = 7, s[7] = 1` (giá trị `i`); sau `30: DCT 1`: `T = 6` và `s = 6`", why: "Sai: ô được giữ lại trên stack là **địa chỉ** của `i` (`5`), không phải giá trị `1`." },
        { id: "d", text: "Sau `10: ST`: `T = 7, s[7] = 5`; sau `30: DCT 1`: `T = 6` và `s = 4`", why: "Sai: với `n = 2`, vòng lặp chạy cho `i = 1` (`s = 2`) và `i = 2` (`s = 2 + 4 = 6`)." }
      ],
      answer: ["a"], explanation: "Mỗi vòng đều bắt đầu và kết thúc với đúng `[5]` ở `s[7]` (`T = 7`), đến khi `i = 3 > 2` thì `FJ 30` nhảy sang `30: DCT 1` đưa `T` về `6`; kết quả `s = 6`."
    }],
    explanation: "**Lời giải từng bước.**\n**(1) Mã ASM (`0: INT 7`, `1..3` gán `n`, `4..6` gán `s := 0`):**\n```\n 7: LA 0,5   ; đẩy addr(i) = 5\n 8: CV       ; nhân đôi addr(i)\n 9: LC 1     ; exp1 = 1\n10: ST       ; i := 1; còn [5] ở s[7]\n11: CV       ; L1: nhân đôi addr(i)\n12: LI       ; lấy giá trị i\n13: LV 0,4   ; đẩy n\n14: LE       ; i <= n?\n15: FJ 30    ; sai -> thoát tới L2 = 30\n16: LA 0,6   ; thân: s := s + i * 2\n17: LV 0,6\n18: LV 0,5\n19: LC 2\n20: ML\n21: AD\n22: ST\n23: CV       ; tăng i lên 1: [5, 5]\n24: CV       ; [5, 5, 5]\n25: LI       ; [5, 5, i]\n26: LC 1     ; [5, 5, i, 1]\n27: AD       ; [5, 5, i+1]\n28: ST       ; s[5] := i+1; còn [5] ở s[7]\n29: J 11     ; quay lại L1\n30: DCT 1    ; L2: giải phóng [5] -> T = 6\n```\n**(2) Lần vết phần stack trên `s[6]` khi `n = 2` (`T` ban đầu = `6`):**\n- Sau `10: ST`: `s[5] = 1` (`i = 1`), `T = 7`, phần trên stack = `[5]`.\n- Sau `15: FJ 30` (vòng 1): `1 <= 2` cho `1`, `FJ` không nhảy và pop `1` → `T = 7`, phần trên stack = `[5]`. Chạy thân `16..22` → `s[6] = 2`, `T = 7`, phần trên stack = `[5]`.\n- Sau `28: ST` (vòng 1): `[5] → [5,5] → [5,5,5] → [5,5,1] → [5,5,1,1] → [5,5,2] → ST` ghi `s[5] := 2`, còn `[5]`, `T = 7`.\n- Vòng 2 tương tự: `s[6] = 2 + 4 = 6`, `s[5]` tăng lên `3`.\n- Kiểm tra lần 3: `3 <= 2` cho `0` → `FJ 30` pop `0` (còn `[5]`, `T = 7`) → `30: DCT 1` đưa **`T = 6`**, kết quả **`s = 6`** (với `n = 4` ra `20`).",
    ref: "Bài 13 tr.14–16, 23"
  }, {
    id: "ch13-tl3", type: "scenario", level: 3, essay: true,
    tags: ["goi-ham-call", "tham-tri-tham-bien-vm", "ep-ef", "ban-hoat-dong"],
    stem: "**Tự luận 3 (Sinh mã hoàn chỉnh cho thủ tục có tham biến + tham trị).** Cho chương trình KPL mới:\n```\nProgram Demo;\n  Var x : Integer;\n  Procedure AddMul(Var a : Integer; k : Integer);\n    Var tmp : Integer;\n    Begin\n      tmp := a * k;\n      a := tmp + 1\n    End;\nBegin\n  x := 4;\n  Call AddMul(x, 3);\n  Call WriteI(x)\nEnd.\n```\n(1) Lập bảng frame của `Main` và `AddMul`. (2) Sinh toàn bộ mã ASM đánh số từ địa chỉ `0` (gồm lệnh nhảy qua `AddMul`). (3) Vẽ trạng thái `Stack`, `B`, `T`, `PC` tại thời điểm ngay sau `CALL 0, 1`, trước `EP` và sau `EP`.",
    parts: [{
      type: "single",
      stem: "(1)–(2) Lệnh đầu tiên của chương trình (`0: J ...`) nhảy tới địa chỉ nào (đầu thân `Main`), và lệnh đầu thân `AddMul` cấp phát bao nhiêu ô?",
      options: [
        { id: "a", text: "`0: J 15`, đầu thân `AddMul` là `1: J 2; 2: INT 7`, và `AddMul` kết thúc bằng `14: EP`", why: "Đúng: `AddMul` chiếm `1..14` (`tmp := a * k` ở `3..8`, `a := tmp + 1` ở `9..13`, `EP` ở `14`), kích thước frame = `4 + 2 + 1 = 7`; `Main` bắt đầu ở `15: INT 5`." },
        { id: "b", text: "`0: J 14`, đầu thân `AddMul` là `1: J 2; 2: INT 6`, và `AddMul` kết thúc bằng `13: EP`", why: "Sai: quên 1 ô biến cục bộ `tmp` (`INT 7`) và quên `LI` trong `tmp := a * k`." },
        { id: "c", text: "`0: J 15`, đầu thân `AddMul` là `1: J 2; 2: INT 7`, và `AddMul` kết thúc bằng `14: EF`", why: "Sai: `AddMul` là thủ tục nên kết thúc bằng `EP`, không phải `EF`." },
        { id: "d", text: "`0: J 16`, đầu thân `AddMul` là `1: J 2; 2: INT 7`, và `Main` bắt đầu bằng `16: INT 4`", why: "Sai: `Main` có biến `x` nên phải là `INT 5`, và `AddMul` kết thúc ở dòng `14` nên `Main` ở `15`." }
      ],
      answer: ["a"], explanation: "`AddMul` có frame 7 (`a@4`, `k@5`, `tmp@6`), mã ở `1..14`, nên `0: J 15` nhảy vào `15: INT 5` của `Main`."
    }, {
      type: "single",
      stem: "(3) Ngay sau khi `Main` thực hiện `23: CALL 0, 1` rồi `AddMul` chạy xong `2: INT 7`, giá trị các ô quản trị và tham số của `AddMul frame` (`B = 5`, `T = 11`) là gì?",
      options: [
        { id: "a", text: "`DL = 0`, `RA = 24`, `SL = 0`, `a (s[9]) = 4` (địa chỉ của `x`), `k (s[10]) = 3`", why: "Đúng: trước `CALL`, `Main` có `B = 0, T = 4`, nên `CALL` đặt `b = 4 + 1 = 5`, lưu `DL = 0, RA = 24, SL = 0`; đối số đã nạp trước vào `s[9] = 4` (`LA 0,4`) và `s[10] = 3` (`LC 3`)." },
        { id: "b", text: "`DL = 0`, `RA = 23`, `SL = 0`, `a (s[9]) = 4`, `k (s[10]) = 3`", why: "Sai `RA`: phải quay về lệnh ngay sau `CALL` là `24: LV 0,4`, không phải lặp lại `23: CALL`." },
        { id: "c", text: "`DL = 4`, `RA = 24`, `SL = 4`, `a (s[9]) = 4`, `k (s[10]) = 3`", why: "Sai `DL/SL`: địa chỉ gốc `B` của `Main` là `0`, không phải `4`." },
        { id: "d", text: "`DL = 0`, `RA = 24`, `SL = 0`, `a (s[9]) = 13`, `k (s[10]) = 3`", why: "Sai: lúc mới vào `AddMul`, `s[9]` lưu địa chỉ `4` của `x` (còn giá trị `13` được ghi vào `s[4]` ở lệnh `13: ST`)." }
      ],
      answer: ["a"], explanation: "Sau `14: EP`: `T = 5 - 1 = 4`, `B = 0`, `PC = 24`, `s[4] = 13` → `WriteI(x)` in ra `13`."
    }],
    explanation: "**Lời giải từng bước.**\n**(1) Bảng frame:**\n- `Main`: `frameSize = 5` (`RV..SL` ở `0..3`, biến `x` ở offset `4`).\n- `AddMul`: `frameSize = 7` (`RV..SL` ở `0..3`, tham biến `a` ở `4`, tham trị `k` ở `5`, biến cục bộ `tmp` ở `6`).\n\n**(2) Toàn bộ mã ASM (27 dòng, `0..26`):**\n```\n 0: J 15       ; bỏ qua AddMul, nhảy vào Main\n 1: J 2        ; đầu AddMul\n 2: INT 7      ; cấp phát frame AddMul\n 3: LA 0,6     ; tmp := a * k\n 4: LV 0,4     ; địa chỉ biến gốc của tham biến a\n 5: LI         ; giá trị của a\n 6: LV 0,5     ; giá trị tham trị k\n 7: ML\n 8: ST\n 9: LV 0,4     ; a := tmp + 1 (L-value tham biến a)\n10: LV 0,6     ; tmp\n11: LC 1\n12: AD\n13: ST\n14: EP         ; thoát thủ tục\n15: INT 5      ; Main: cấp phát frame (x@4)\n16: LA 0,4     ; x := 4\n17: LC 4\n18: ST\n19: INT 4      ; chuẩn bị gọi AddMul(x, 3)\n20: LA 0,4     ; truyền địa chỉ x cho tham biến a\n21: LC 3       ; truyền giá trị 3 cho tham trị k\n22: DCT 6      ; lùi T đi 4 + 2 = 6\n23: CALL 0,1   ; gọi AddMul\n24: LV 0,4     ; WriteI(x)\n25: WRI\n26: HL\n```\n**(3) Trạng thái Stack:**\n- **Sau `23: CALL 0,1` và `2: INT 7`:** `B = 5`, `T = 11`, `PC = 3`; `Main[0..4] = [0, 0, 0, 0, 4]`, `AddMul[5..11] = [RV=0, DL=0, RA=24, SL=0, a=4, k=3, tmp=0]`.\n- **Trước `14: EP`:** `s[11] (tmp) = 12`, `s[4] (x) = 13`, `B = 5`, `T = 11`.\n- **Sau `14: EP`:** `T = 5 - 1 = 4`, `PC = 24`, `B = 0`, `s[4] = 13` → dòng `24..25` in **`13`**.",
    ref: "Bài 13 tr.12, 25–26, 28–31"
  }, {
    id: "ch13-tl4", type: "scenario", level: 4, essay: true,
    tags: ["de-quy-stack", "dl-sl", "goi-ham-call", "ep-ef"],
    stem: "**Tự luận 4 (Lần vết stack frame đệ quy đa tầng & phân tích lỗi `SL`).** Cho chương trình KPL mới:\n```\nProgram Power;\n  Var b : Integer;                         (* offset 4 ở Main *)\n  Function Pow(n : Integer) : Integer;     (* n ở offset 4 *)\n  Begin\n    If n = 0 Then Pow := 1\n    Else Pow := b * Pow(n - 1)\n  End;\nBegin\n  b := 2;\n  Call WriteI(Pow(3))\nEnd.\n```\n(1) Sinh toàn bộ mã ASM đánh số địa chỉ từ `0`. (2) Vẽ trạng thái toàn bộ `Stack` (ghi rõ `B`, `T`, các frame `Main`, `Pow(3)`, `Pow(2)`, `Pow(1)`, `Pow(0)` và giá trị trung gian) ngay trước khi `Pow(0)` thực hiện `EF`. (3) Giải thích vì sao `Pow` dùng `EF` và tính kết quả sai nếu đổi lệnh gọi đệ quy `CALL 1, 1` thành `CALL 0, 1`.",
    parts: [{
      type: "single",
      stem: "(1) Trong nhánh `Else` (`Pow := b * Pow(n - 1)`), hai lệnh đọc biến toàn cục `b` và gọi đệ quy `Pow` lần lượt là gì?",
      options: [
        { id: "a", text: "`LV 1, 4` và `CALL 1, 1`", why: "Đúng: cả biến toàn cục `b` và khai báo của `Pow` đều nằm ở `Main` (bao ngoài `Pow` 1 cấp) nên cả hai đều dùng `p = 1`." },
        { id: "b", text: "`LV 1, 4` và `CALL 0, 1`", why: "Sai ở `CALL`: gọi đệ quy phải là `CALL 1, 1` để `SL` của frame con vẫn trỏ về `Main`." },
        { id: "c", text: "`LV 0, 4` và `CALL 1, 1`", why: "Sai ở `LV`: `LV 0, 4` đọc tham số cục bộ `n` chứ không phải biến toàn cục `b`." },
        { id: "d", text: "`LV 2, 4` và `CALL 1, 1`", why: "Sai ở `LV`: `Main` chỉ bao ngoài `Pow` 1 cấp." }
      ],
      answer: ["a"], explanation: "Từ trong `Pow`, `Main` ở độ sâu `p = 1` nên đọc `b` bằng `LV 1, 4` và gọi đệ quy `Pow` bằng `CALL 1, 1`."
    }, {
      type: "single",
      stem: "(2) Ngay sau khi `Pow(0)` gán `Pow := 1` (trước khi thực hiện `21: EF`), trên stack có tổng cộng mấy frame, thanh ghi `B` và `T` của `Pow(0)` bằng bao nhiêu, và ô `SL` của cả 4 frame `Pow` đều bằng mấy?",
      options: [
        { id: "a", text: "5 frame (`Main`, `Pow(3)`, `Pow(2)`, `Pow(1)`, `Pow(0)`); `B = 26`, `T = 30`; mọi `SL = 0`", why: "Đúng: `Main` chiếm `0..4` (5 ô); mỗi `Pow(3), Pow(2), Pow(1)` chiếm 5 ô frame + 2 ô trung gian `[addr(RV), b=2]` = 7 ô (`5..11`, `12..18`, `19..25`); `Pow(0)` chiếm `26..30` nên `B = 26, T = 30`, mọi `SL` đều là `0` (trỏ `Main`)." },
        { id: "b", text: "4 frame (`Main`, `Pow(3)`, `Pow(2)`, `Pow(1)`); `B = 19`, `T = 23`; mọi `SL = 0`", why: "Sai: còn thêm frame của `Pow(0)` ở `26..30`." },
        { id: "c", text: "5 frame; `B = 20`, `T = 24`; mọi `SL = 0`", why: "Sai: đã quên 2 ô giá trị trung gian (`LA 0,0` và `LV 1,4`) nằm trên đỉnh của mỗi frame `Pow(3)`, `Pow(2)`, `Pow(1)` trước khi gọi đệ quy!" },
        { id: "d", text: "5 frame; `B = 26`, `T = 30`; `SL` lần lượt là `0, 5, 12, 19`", why: "Sai: `0, 5, 12, 19` là chuỗi **`DL`**, còn chuỗi `SL` của cả 4 frame `Pow` đều bằng `0`." }
      ],
      answer: ["a"], explanation: "Mỗi frame `Pow(k)` (với `k > 0`) đẩy 2 ô trung gian (`LA 0,0` và `LV 1,4`) trước `CALL 1,1`, nên chiếm `5 + 2 = 7` ô trước khi frame con bắt đầu: `5, 12, 19, 26`."
    }, {
      type: "single",
      stem: "(3) Nếu đổi lệnh `18: CALL 1, 1` thành **`CALL 0, 1`**, chương trình `WriteI(Pow(3))` sẽ in ra giá trị sai bằng bao nhiêu (so với kết quả đúng `8`)?",
      options: [
        { id: "a", text: "`12` (`2 * 3 * 2 * 1`)", why: "Đúng: `Pow(3)` có `SL = Main` nên đọc `b = 2`; `Pow(2)` có `SL = Pow(3)` nên `LV 1,4` đọc nhầm `n = 3` của `Pow(3)`; `Pow(1)` có `SL = Pow(2)` nên đọc nhầm `n = 2` của `Pow(2)`; `Pow(0)` trả `1` ⇒ `2 * 3 * 2 * 1 = 12`!" },
        { id: "b", text: "`6` (`3 * 2 * 1`)", why: "Sai: ở `Pow(3)`, `SL` vẫn bằng `0` (do `Main` gọi `CALL 0,1`) nên `Pow(3)` vẫn đọc đúng `b = 2`." },
        { id: "c", text: "`0` (vì đọc nhầm `RV = 0`)", why: "Sai: `LV 1, 4` đọc offset `4` (là tham số `n` của frame cha động), không phải offset `0`." },
        { id: "d", text: "Lặp vô hạn vì `n` bị đọc sai", why: "Sai: điều kiện `n = 0` dùng `LV 0, 4` (cục bộ, không qua `SL`) nên đệ quy vẫn dừng bình thường." }
      ],
      answer: ["a"], explanation: "`Pow(3)` nhân `b=2` với `Pow(2)`; `Pow(2)` nhân nhầm `n(Pow(3))=3` với `Pow(1)`; `Pow(1)` nhân nhầm `n(Pow(2))=2` với `Pow(0)=1` → kết quả sai thành `12`."
    }],
    explanation: "**Lời giải từng bước.**\n**(1) Mã ASM đầy đủ (32 dòng, `0..31`):**\n```\n 0: J 22       ; vào Main\n 1: J 2        ; đầu Pow\n 2: INT 5      ; 4 ô quản trị + n@4\n 3: LV 0,4     ; If n = 0\n 4: LC 0\n 5: EQ\n 6: FJ 11\n 7: LA 0,0     ; Then: Pow := 1\n 8: LC 1\n 9: ST\n10: J 21\n11: LA 0,0     ; Else: Pow := b * Pow(n - 1)\n12: LV 1,4     ; đọc biến toàn cục b (p = 1, q = 4)\n13: INT 4\n14: LV 0,4\n15: LC 1\n16: SB\n17: DCT 5\n18: CALL 1,1   ; đệ quy: p = 1!\n19: ML\n20: ST\n21: EF         ; thoát hàm, giữ RV ở offset 0\n22: INT 5      ; Main: b@4\n23: LA 0,4     ; b := 2\n24: LC 2\n25: ST\n26: INT 4      ; gọi Pow(3)\n27: LC 3\n28: DCT 5\n29: CALL 0,1\n30: WRI\n31: HL\n```\n**(2) Trạng thái Stack ngay trước `21: EF` của `Pow(0)` (`B = 26, T = 30`):**\n```\nMain   [ 0.. 4]: RV=0, DL=0,  RA=0,  SL=0, b=2\nPow(3) [ 5..11]: RV=0, DL=0,  RA=30, SL=0, n=3  | tmp: addr(RV)=5,  b=2\nPow(2) [12..18]: RV=0, DL=5,  RA=19, SL=0, n=2  | tmp: addr(RV)=12, b=2\nPow(1) [19..25]: RV=0, DL=12, RA=19, SL=0, n=1  | tmp: addr(RV)=19, b=2\nPow(0) [26..30]: RV=1, DL=19, RA=19, SL=0, n=0  <- B=26, T=30\n```\n**(3) Vai trò `EF` và hậu quả lỗi `CALL 0, 1`:**\n- `Pow` là hàm nên dùng `EF` (`t := b`) để giữ lại giá trị trả về `RV` ngay trên đỉnh stack cho lệnh `19: ML` (trong `Pow`) hoặc `30: WRI` (trong `Main`).\n- Khi chạy đúng (`CALL 1, 1`): `2 * 2 * 2 * 1 = 8`.\n- Nếu sửa thành `CALL 0, 1`: `SL` của `Pow(2)` trỏ vào `Pow(3)` (đọc `LV 1, 4` ra `n = 3`) và `SL` của `Pow(1)` trỏ vào `Pow(2)` (đọc `LV 1, 4` ra `n = 2`) → kết quả sai thành `2 * 3 * 2 * 1 = 12`.",
    ref: "Bài 13 tr.12, 24, 27–33"
  }]
});
