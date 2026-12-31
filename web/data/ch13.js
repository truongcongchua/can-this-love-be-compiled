/* Bài 13 – Sinh mã đích (Slides/unit13.pdf, 34 trang).
   Thiết kế: design/ch13.md (đã duyệt 16/12/2026), độ phủ: design/ch13-coverage.md.
   Câu khó bổ sung (q27–q38, tl5, tl6): design/ch13-nang-cao.md (đã duyệt 22/12/2026).
   Câu cơ bản bổ sung từ q39: design/ch13-co-ban.md (đã duyệt 30/12/2026), kiểm: web/tools/check-co-ban.js.
   adv: true là câu thuộc phần nâng cao, không nằm trong phần luyện mặc định.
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
    lookup: ["ch13-lenh"],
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
    images: ["ch13-khung"],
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
    lookup: ["ch13-lenh"],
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
    images: ["ch13-if-while"],
    lookup: ["ch13-lenh"],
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
    images: ["ch13-for"],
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
    images: ["ch13-giai-thua"],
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
    lookup: ["ch13-lenh"],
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
    lookup: ["ch13-lenh"],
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
    lookup: ["ch13-lenh"],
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
    images: ["ch13-for"],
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
    lookup: ["ch13-lenh"],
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
    lookup: ["ch13-lenh"],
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
    lookup: ["ch13-lenh"],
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
    lookup: ["ch13-lenh"],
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
    lookup: ["ch13-lenh"],
    options: [
      { id: "a", text: "Trong `Main`, trước `CALL` đẩy đối số cho `Swap(a, b)` bằng `LV 0,4; LV 0,5`", why: "LỖI SAI: `u, v` đều là tham biến (`Var`), caller phải đẩy địa chỉ `LA 0,4; LA 0,5`." },
      { id: "b", text: "Trong `Main`, sau khi đẩy 2 đối số viết `DCT 5` rồi `CALL 0,1`", why: "LỖI SAI: có `k = 2` tham số nên phải là `DCT (4 + 2) = DCT 6`; `DCT 5` làm lệch toàn bộ frame mới đi 1 ô." },
      { id: "c", text: "Trong `Swap`, lệnh `t := u` viết `LA 0,6; LV 0,4; ST`", why: "LỖI SAI: `u` là tham biến nên `LV 0,4` mới chỉ lấy được **địa chỉ của `a`**, thiếu lệnh `LI` để lấy giá trị của `a` gán vào `t`." },
      { id: "d", text: "Cuối thân thủ tục `Swap`, kết thúc bằng lệnh `EF`", why: "LỖI SAI: `Swap` là thủ tục (không có giá trị trả về), phải kết thúc bằng `EP` (`t := b - 1`); dùng `EF` sẽ để dư 1 ô `RV` trên stack của `Main`." },
      { id: "e", text: "Trong `Swap`, lệnh `u := v` bắt đầu bằng `LV 0,4` để lấy L-value của `u`", why: "KHÔNG PHẢI LỖI (ĐÚNG): với tham biến `u`, nội dung ô `u` chính là địa chỉ biến gốc `a`, nên L-value của `u` đúng là `LV 0,4` (tr.25)." },
      { id: "f", text: "Đầu thân `Swap` cấp phát frame bằng lệnh `INT 7`", why: "KHÔNG PHẢI LỖI (ĐÚNG): `Swap` có 4 ô quản trị + 2 tham số (`u, v`) + 1 biến cục bộ (`t`) = `7` ô." }
    ],
    answer: ["a", "b", "c", "d"],
    explanation: "Bốn lỗi sai thực sự là: truyền `LV` thay `LA` cho tham biến; `DCT 5` thay `DCT 6`; thiếu `LI` khi đọc R-value tham biến `u`; và dùng `EF` thay `EP` cho thủ tục. Hai mục còn lại (`LV 0,4` lấy L-value của `u`, `INT 7`) hoàn toàn chính xác.",
    ref: "Bài 13 tr.12, 25–26, 28, 30–31"
  }, {
    id: "ch13-q26", type: "scenario", level: 4,
    tags: ["sinh-ma-if-while-for", "dich-tu-3ac", "bo-lenh-stack"],
    stem: "**Sáng tạo (vận dụng mở rộng).** (1) Slide tr.23 chỉ trình bày `For v := exp1 to exp2 do st`; hãy mở rộng sang cấu trúc mới **`For v := exp1 downto exp2 do st`** (lặp chừng nào `v >= exp2`, mỗi bước giảm `v` đi `1`). (2) Áp dụng nguyên lý sinh mã đích trực tiếp từ mã ba địa chỉ (tr.34) cho đoạn 2 lệnh `t1 := a + b; if t1 < c goto L1` (`a@4, b@5, c@6, t1@7` cục bộ).",
    images: ["ch13-for"],
    lookup: ["ch13-lenh"],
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

  /* ======================= ĐỀ NÂNG CAO (q27–q38) =======================
     Blueprint: design/ch13-nang-cao.md. Câu do Claude soạn theo dạng đề của nguồn ghi trong explanation. */
  {
    id: "ch13-q27", type: "single", level: 3, adv: true,
    tags: ["dich-nguoc", "sinh-ma-if-while-for"],
    stem: "Biến cục bộ `a` ở offset `4`, `b` ở offset `5`. Đoạn mã dưới đây được sinh từ **một** câu lệnh KPL (ngay sau nó là lệnh ở địa chỉ `30`):\n```\n10: LV 0,4\n11: LV 0,5\n12: NE\n13: FJ 30\n14: LV 0,4\n15: LV 0,5\n16: GT\n17: FJ 24\n18: LA 0,4\n19: LV 0,4\n20: LV 0,5\n21: SB\n22: ST\n23: J 29\n24: LA 0,5\n25: LV 0,5\n26: LV 0,4\n27: SB\n28: ST\n29: J 10\n```\nĐó là câu lệnh nào?",
    lookup: ["ch13-lenh"],
    options: [
      { id: "a", text: "`While a != b Do If a > b Then a := a - b Else b := b - a`", why: "Đúng: `29: J 10` cùng `13: FJ 30` là khuôn `While`; `17: FJ 24` cùng `23: J 29` là khuôn `If-Then-Else`." },
      { id: "b", text: "`While a != b Do Begin If a > b Then a := a - b; b := b - a End`", why: "Sai: `If` không có `Else` thì sau `22: ST` không có lệnh `J`; ở đây có `23: J 29` nhảy qua phần gán `b`." },
      { id: "c", text: "`If a != b Then If a > b Then a := a - b Else b := b - a`", why: "Sai: `If` không sinh lệnh nhảy lùi; `29: J 10` cho biết đây là vòng lặp." },
      { id: "d", text: "`While a = b Do If a > b Then a := a - b Else b := b - a`", why: "Sai: mã so sánh bằng `NE`. `FJ` nhảy khi điều kiện **sai**, nên điều kiện trong mã giữ nguyên như trong nguồn." }
    ],
    answer: ["a"],
    explanation: "Tìm các lệnh nhảy trước: nhảy lùi `29: J 10` về đầu phần tính điều kiện là dấu hiệu của `While` (tr.22); cặp `FJ` tới đầu nhánh hai và `J` qua nhánh hai là `If-Then-Else` (tr.21). Đây là thuật toán tìm ước chung lớn nhất: `a = 18, b = 12` kết thúc ở `a = b = 6`.\n\nTheo dạng Stanford CS143 final 2025, bài 2a.",
    ref: "Bài 13 tr.16, 21–22"
  }, {
    id: "ch13-q28", type: "table", level: 3, adv: true, mode: "text",
    tags: ["tham-tri-tham-bien-vm", "goi-ham-call", "dl-sl"],
    stem: "Cho chương trình KPL:\n```\nProgram Relay;\n  Var g : Integer;\n  Procedure Show(v : Integer);\n    Begin Call WriteI(v) End;\n  Procedure Reset(Var r : Integer);\n    Begin r := 0 End;\n  Procedure Outer(Var x : Integer; y : Integer);\n    Var w : Integer;\n    Procedure Inner(z : Integer);\n      Begin ... End;\n    Begin Call Inner(1) End;\n  Begin Call Outer(g, 2) End.\n```\nCác lời gọi dưới đây đều nằm trong thân **`Inner`**. Điền dãy lệnh sinh cho **đối số** (phần nằm giữa `INT 4` và `DCT 5`). Gõ như `LA 0,4`; nếu có hai lệnh thì gõ như `LV 0,4;LI` (**không có dấu cách sau `;`**). Hàng cuối gõ một số.",
    lookup: ["ch13-lenh"],
    corner: "Trong thân Inner",
    cols: ["Đáp án"],
    rows: ["Đối số của Call Reset(x)", "Đối số của Call Show(x)", "Đối số của Call Reset(y)", "Đối số của Call Show(z)", "Đối số của Call Reset(g)", "Giá trị p trong CALL p,q khi gọi Show"],
    answer: { "0|0": "LV 1,4", "1|0": "LV 1,4;LI", "2|0": "LA 1,5", "3|0": "LV 0,4", "4|0": "LA 2,4", "5|0": "2" },
    explanation: "Xét hai việc độc lập: tham số **hình thức** của chương trình được gọi cần địa chỉ hay giá trị, và đối số đang là loại biến gì.\n- `Reset(x)`: cần địa chỉ; `x` là tham biến nên ô của nó **đã chứa** địa chỉ biến gốc → `LV 1,4`. Dùng `LA 1,4` thì `Reset` xóa ô tham biến của `Outer`, không xóa `g`.\n- `Show(x)`: cần giá trị; `LV 1,4` mới ra địa chỉ nên phải thêm `LI`.\n- `Reset(y)`: cần địa chỉ; `y` là tham trị nên địa chỉ là chính ô của nó → `LA 1,5`.\n- `Show(z)`: `z` là tham trị của chính `Inner` → `LV 0,4`.\n- `Reset(g)`: `g` ở `Main`, cách `Inner` hai cấp → `LA 2,4`.\n- `Show` khai báo trong `Main` nên từ `Inner` phải đi hai bước `SL`: `p = 2`.\n\nDo Claude soạn.",
    ref: "Bài 13 tr.24–26, 28–29"
  }, {
    id: "ch13-q29", type: "table", level: 3, adv: true, mode: "text",
    tags: ["sinh-ma-if-while-for"],
    stem: "Ba đoạn lệnh sau được dịch **đúng theo khuôn `For` ở tr.23**. Trước mỗi đoạn, `d = 0`.\n```\nĐoạn 1:  n := 6;\n         For i := 1 To n Do\n           Begin d := d + 1; n := n - 1 End\n\nĐoạn 2:  n := 5;\n         For i := 1 To n Do\n           Begin d := d + 1; i := i + 1 End\n\nĐoạn 3:  n := 1;\n         For i := 1 To n Do\n           Begin d := d + 1; If n < 4 Then n := n + 2 End\n```\nĐiền giá trị của `d` (số lần thân được thực hiện) và của `i` ngay sau vòng lặp.",
    images: ["ch13-for"],
    lookup: ["ch13-lenh"],
    corner: "Đoạn lệnh",
    cols: ["d", "i"],
    rows: ["Đoạn 1 (n giảm trong thân)", "Đoạn 2 (i tăng trong thân)", "Đoạn 3 (n tăng trong thân)"],
    answer: { "0|0": "3", "0|1": "4", "1|0": "3", "1|1": "7", "2|0": "5", "2|1": "6" },
    explanation: "Trong khuôn tr.23, `<code of exp2>` nằm **sau** nhãn `L1`, nên cận trên được tính lại ở mỗi vòng. `v` cũng được đọc lại từ bộ nhớ bằng `CV; LI`.\n- **Đoạn 1:** `(i, n)` khi so sánh: `(1, 6)`, `(2, 5)`, `(3, 4)`, `(4, 3)` → dừng. `d = 3`, `i = 4`.\n- **Đoạn 2:** thân tăng `i` một lần, khuôn tăng thêm một lần: `i` khi so sánh là 1, 3, 5, 7 → dừng. `d = 3`, `i = 7`.\n- **Đoạn 3:** `(1, 1)`, `(2, 3)`, `(3, 5)`, `(4, 5)`, `(5, 5)`, `(6, 5)` → dừng. `d = 5`, `i = 6`.\n\nNếu cận chỉ được tính một lần trước vòng lặp (như Pascal chuẩn) thì đoạn 1 cho `6` và `7`, đoạn 3 cho `1` và `2`.\n\nDo Claude soạn.",
    ref: "Bài 13 tr.23"
  }, {
    id: "ch13-q30", type: "table", level: 3, adv: true, mode: "text",
    tags: ["sinh-ma-gan-bieu-thuc", "goi-ham-call"],
    stem: "Cho chương trình KPL:\n```\nProgram Side;\n  Var g : Integer;\n  Function F(x : Integer) : Integer;\n    Begin g := g + x; F := g * 2 End;\nBegin\n  g := 5;\n  ...\nEnd.\n```\nMỗi hàng thay `...` bằng (các) lệnh đã cho và chạy riêng, bắt đầu từ `g = 5`. Mã được sinh đúng quy tắc tr.16 và tr.19. Chương trình in ra số nào?",
    lookup: ["ch13-lenh"],
    corner: "Lệnh thay vào chỗ ...",
    cols: ["Số in ra"],
    rows: ["Call WriteI(g + F(1))", "Call WriteI(F(1) + g)", "g := g - F(2); Call WriteI(g)", "Call WriteI(F(1) - F(1))"],
    answer: { "0|0": "17", "1|0": "18", "2|0": "-9", "3|0": "-2" },
    explanation: "Mã của toán hạng trái chạy trước và để lại **giá trị** trên ngăn xếp; lời gọi hàm sau đó có đổi `g` cũng không đổi giá trị đã đẩy.\n- `g + F(1)`: đẩy 5; `F(1)` đặt `g = 6`, trả 12 → 17.\n- `F(1) + g`: `F(1)` trả 12 và `g = 6`; đẩy 6 → 18.\n- `g := g - F(2)`: đẩy địa chỉ `g`, đẩy 5; `F(2)` đặt `g = 7`, trả 14; `5 - 14 = -9` ghi đè `g`.\n- `F(1) - F(1)`: lần đầu trả 12, lần sau trả 14 → `-2`.\n\nVì vậy trình biên dịch không được đổi chỗ hai toán hạng của `+` khi một bên là lời gọi hàm có tác dụng phụ.\n\nDo Claude soạn.",
    ref: "Bài 13 tr.16, 19, 28"
  }, {
    id: "ch13-q31", type: "table", level: 3, adv: true, mode: "text",
    tags: ["can-bang-ngan-xep", "bo-lenh-stack"],
    stem: "Mỗi đoạn mã dưới đây được cho là mã của **một câu lệnh**. Mã của một câu lệnh hợp lệ phải trả `T` về đúng giá trị trước nó. Địa chỉ đếm từ đầu đoạn; đoạn kết thúc ở địa chỉ ngay sau lệnh cuối.\n```\nĐoạn 1:  0: LA 0,4\n         1: LV 0,5\n         2: CV\n         3: ML\n         4: ST\n\nĐoạn 2:  0: LV 0,4\n         1: LC 1\n         2: AD\n         3: ST\n\nĐoạn 3:  0: LV 0,4\n         1: CV\n         2: FJ 4\n         3: WRI\n\nĐoạn 4:  0: INT 4\n         1: LV 0,4\n         2: DCT 5\n         3: CALL 0,1    (gọi một HÀM có một tham trị)\n\nĐoạn 5:  0: LV 0,4\n         1: FJ 5\n         2: LA 0,5\n         3: LC 1\n         4: ST\n```\nĐiền một mã cho mỗi đoạn:\n- `OK`: mọi đường đi đều trả `T` về giá trị cũ.\n- `DU`: mọi đường đi đều để thừa ô.\n- `THIEU`: mọi đường đi đều lấy nhiều ô hơn số đã đẩy.\n- `LECH`: hai đường đi tới cuối đoạn với `T` khác nhau.",
    lookup: ["ch13-lenh"],
    corner: "Đoạn mã",
    cols: ["Mã"],
    rows: ["Đoạn 1", "Đoạn 2", "Đoạn 3", "Đoạn 4", "Đoạn 5"],
    answer: { "0|0": "OK", "1|0": "THIEU", "2|0": "LECH", "3|0": "DU", "4|0": "OK" },
    explanation: "Cộng thay đổi của `T` theo từng đường đi (`+1` cho `LA, LV, LC, CV`; `-1` cho phép hai ngôi, `FJ`, `WRI`; `-2` cho `ST`).\n- **Đoạn 1:** `+1 +1 +1 -1 -2 = 0`; đây là `a := b * b` với `a` ở offset 4, `b` ở offset 5.\n- **Đoạn 2:** `+1 +1 -1 -2 = -1`; quên `LA 0,4` nên `ST` lấy lấn một ô.\n- **Đoạn 3:** giá trị khác 0 thì `+1 +1 -1 -1 = 0`; bằng 0 thì nhảy qua `WRI` và còn thừa 1 ô.\n- **Đoạn 4:** `EF` để lại giá trị trả về trên đỉnh mà không lệnh nào lấy: thừa 1 ô. Với thủ tục (`EP`) thì đoạn này đúng.\n- **Đoạn 5:** `FJ` lấy điều kiện ở **cả hai** nhánh nên cả hai đường đều về 0.\n\nTheo dạng Oslo INF5110 năm 2011, bài 13(a).",
    ref: "Bài 13 tr.11–15, 31"
  }, {
    id: "ch13-q32", type: "table", level: 3, adv: true, mode: "text",
    tags: ["dl-sl", "ban-hoat-dong", "de-quy-stack"],
    stem: "Cho chương trình KPL:\n```\nProgram Tree;\n  Var g : Integer;\n  Procedure P(n : Integer);\n    Var u : Integer;\n    Procedure Q(k : Integer);\n      Begin\n        u := u + k;\n        If k > 1 Then Call P(k - 1)\n      End;\n    Begin u := n; Call Q(n); Call WriteI(u) End;\nBegin Call P(2) End.\n```\nKhung (bản hoạt động) của `Main` bắt đầu ở `s[0]`. Tại thời điểm `Q(1)` đang chạy, trên ngăn xếp có thêm bốn khung. Điền địa chỉ ô đầu của mỗi khung và giá trị hai ô `DL`, `SL` của nó.",
    lookup: ["ch13-lenh"],
    corner: "Khung",
    cols: ["Ô đầu khung", "DL", "SL"],
    rows: ["P(2)", "Q(2)", "P(1)", "Q(1)"],
    answer: { "0|0": "5", "0|1": "0", "0|2": "0", "1|0": "11", "1|1": "5", "1|2": "5", "2|0": "16", "2|1": "11", "2|2": "0", "3|0": "22", "3|1": "16", "3|2": "16" },
    explanation: "Cỡ khung: `Main` 5, `P` là `4 + 1 + 1 = 6`, `Q` là `4 + 1 = 5`. Lúc gọi không có ô tạm nào nên các khung nằm sát nhau: 5, 11, 16, 22.\n- `DL` là khung của **nơi gọi**: 0, 5, 11, 16.\n- `SL` là khung của **nơi khai báo**. `P` khai báo trong `Main` nên `SL = 0`, kể cả khi `Q` gọi nó (`CALL 2,q`). `Q` khai báo trong `P`, và phải trỏ tới đúng bản hoạt động của `P` đã gọi nó: `Q(2)` trỏ 5, `Q(1)` trỏ 16.\n\nVì `SL` của `Q(1)` là 16, lệnh `u := u + k` trong `Q(1)` sửa `u` của `P(1)`. Chương trình in `2` rồi `4`. Nếu `SL` trỏ về `P` đầu tiên (5) thì `u` của `P(2)` bị sửa nhầm.\n\nTheo dạng ví dụ đệ quy lồng nhau của UTA CSE 3302, notes 10.",
    ref: "Bài 13 tr.8–10, 24, 29"
  }, {
    id: "ch13-q33", type: "cloze", level: 3, adv: true, ext: true,
    tags: ["dia-chi-mang", "sinh-ma-gan-bieu-thuc"],
    stem: "Slide tr.18 gọi `compileIndexes` nhưng không ghi mã sinh ra. Giả sử quy tắc là:\n- Địa chỉ phần tử = địa chỉ đầu + (chỉ số − 1) × cỡ phần tử, áp dụng lần lượt cho từng chiều.\n- Cỡ phần tử của một chiều là số ô của những gì **một** chỉ số ở chiều đó chọn ra.\n\nBiến cục bộ `m : Array (. 3 .) Of Array (. 4 .) Of Integer` ở offset `4`, `i` ở `16`, `j` ở `17`, `x` ở `18`. Hoàn thành mã của `x := m(. i .)(. j .)`.\n\nTrong KPL, `(.` và `.)` là hai token bao kích thước hoặc chỉ số mảng, như `[` và `]` trong C.",
    lookup: ["ch13-lenh"],
    code: `LA 0,18
{{b1}}
LV 0,16
LC 1
SB
{{b2}}
ML
{{b3}}
LV 0,17
LC 1
SB
LC 1
ML
AD
{{b4}}
ST`,
    blanks: [
      { id: "b1", choices: ["LA 0,4", "LV 0,4", "LA 0,16"], answer: "LA 0,4" },
      { id: "b2", choices: ["LC 4", "LC 3", "LC 12"], answer: "LC 4" },
      { id: "b3", choices: ["AD", "ST", "LI"], answer: "AD" },
      { id: "b4", choices: ["LI", "CV", "AD"], answer: "LI" }
    ],
    explanation: "**Mở rộng ngoài slide** (slide không ghi mã của `compileIndexes`).\n- [1] Địa chỉ đầu của `m` là `LA 0,4`; `LV 0,4` lấy giá trị phần tử đầu.\n- [2] Một chỉ số ở chiều thứ nhất chọn ra cả một hàng gồm 4 ô → `LC 4`. Số 3 là số hàng, 12 là cỡ cả mảng.\n- [3] Cộng độ dời vào địa chỉ đầu (`AD`), rồi mới tính chiều thứ hai.\n- [4] Trên đỉnh đang là **địa chỉ** phần tử; cần giá trị nên thêm `LI`. Nếu phần tử nằm ở vế trái phép gán thì không có `LI`.\n\nThử `i = 2, j = 3`: `4 + 1 * 4 + 2 * 1 = 10`, tức `s[10]`. Quy tắc trừ 1 là giả thiết của đề; trình biên dịch khác có thể đánh số từ 0.\n\nDo Claude soạn.",
    ref: "Bài 13 tr.11, 14, 18"
  }, {
    id: "ch13-q34", type: "scenario", level: 4, adv: true,
    tags: ["loi-goi-long", "goi-ham-call", "ep-ef"],
    stem: "Cho chương trình KPL:\n```\nProgram Nest;\n  Function F(a : Integer; b : Integer) : Integer;\n    Var z : Integer;\n    Begin z := a * b; F := a + z End;\nBegin\n  Call WriteI(F(1, 2) * F(3, F(4, 5)))\nEnd.\n```\n`Main` không có biến nên trước lệnh `WriteI` có `B = 0`, `T = 3`. Mã sinh đúng theo tr.19–20 và tr.28.",
    lookup: ["ch13-lenh"],
    parts: [{
      type: "single",
      stem: "(a) Khung của lời gọi `F(4, 5)` bắt đầu ở ô nào?",
      options: [
        { id: "a", text: "`10`", why: "Đúng: ô 4 giữ kết quả `F(1, 2)`; `INT 4` cho lời gọi ngoài chiếm ô 5–8; đối số 3 ở ô 9; khung của `F(4, 5)` bắt đầu ngay sau đó." },
        { id: "b", text: "`4`", why: "Sai: ô 4 đang giữ kết quả của `F(1, 2)`, chờ phép nhân." },
        { id: "c", text: "`9`", why: "Sai: đã quên ô 4 giữ kết quả `F(1, 2)`." },
        { id: "d", text: "`12`", why: "Sai: lời gọi `F(3, …)` chưa thực hiện `CALL` và `INT 7`, mới có 4 ô quản trị và một đối số." }
      ],
      answer: ["a"],
      explanation: "Các ô tạm và phần đang chuẩn bị của lời gọi ngoài đều nằm dưới khung mới."
    }, {
      type: "single",
      stem: "(b) Ô `DL` trong khung của `F(4, 5)` trỏ tới đâu?",
      options: [
        { id: "a", text: "Khung của `Main`", why: "Đúng: đối số được tính bởi mã của `Main`, khi `B` vẫn là khung `Main`." },
        { id: "b", text: "Khung của `F(3, …)`", why: "Sai: lời gọi đó còn đang chuẩn bị đối số, chưa `CALL` nên chưa có khung nào hoạt động." },
        { id: "c", text: "Khung của `F(1, 2)`", why: "Sai: `F(1, 2)` đã kết thúc, khung đã được giải phóng." },
        { id: "d", text: "Khung của chính nó, vì `F` gọi `F`", why: "Sai: `F` không gọi `F`. Cả ba lời gọi đều nằm trong `Main`." }
      ],
      answer: ["a"],
      explanation: "`F(4, 5)` lồng trong **văn bản** của lời gọi `F(3, …)` nhưng không được `F` gọi."
    }, {
      type: "single",
      stem: "(c) Ngay sau `EF` của `F(4, 5)`, kết quả của nó tới được tham số `b` của lời gọi ngoài bằng cách nào?",
      options: [
        { id: "a", text: "Không cần lệnh nào: ô `RV` của nó nằm đúng ở ô dành cho `b` trong khung sắp tạo", why: "Đúng: `EF` để `T` ở ô `RV`; ô đó là offset 5 tính từ đầu khung sắp tạo." },
        { id: "b", text: "Phải sinh thêm `LV` để chép giá trị từ ô `RV` lên đỉnh", why: "Sai: ô `RV` đã là đỉnh ngăn xếp." },
        { id: "c", text: "Phải sinh thêm `ST` để ghi vào offset 5 của khung mới", why: "Sai: đối số được **đẩy** vào chỗ, không phải gán." },
        { id: "d", text: "`DCT 6` chép các đối số xuống khung mới", why: "Sai: `DCT` chỉ giảm `T`, không chép gì." }
      ],
      answer: ["a"],
      explanation: "Lời gọi hàm có tác dụng như `LC` hay `LV`: đẩy đúng một giá trị. Nhờ vậy nó đứng được ở bất cứ đâu trong biểu thức."
    }, {
      type: "single",
      stem: "(d) Chương trình in ra số nào?",
      options: [
        { id: "a", text: "`225`", why: "Đúng: `F(1, 2) = 3`, `F(4, 5) = 24`, `F(3, 24) = 75`, `3 * 75 = 225`." },
        { id: "b", text: "`120`", why: "Sai: đã cho hàm trả về `z`; hàm trả `a + z`." },
        { id: "c", text: "`78`", why: "Sai: đã cộng `3 + 75` thay vì nhân." },
        { id: "d", text: "`75`", why: "Sai: đã bỏ mất kết quả `F(1, 2)` đang nằm chờ trên ngăn xếp." }
      ],
      answer: ["a"],
      explanation: "`F(a, b) = a + a * b`."
    }],
    explanation: "Trạng thái `T` và đỉnh sau mỗi `EF`: `F(1, 2)` → `T = 4`, đỉnh 3; `F(4, 5)` → `T = 10`, đỉnh 24; `F(3, 24)` → `T = 5`, đỉnh 75. Sau đó `ML` cho 225 ở ô 4 và `WRI` lấy đi, `T` trở về 3.\n\nTheo dạng Cambridge Tripos 2006, Paper 6 Q6(e).",
    ref: "Bài 13 tr.19–20, 28–31"
  }, {
    id: "ch13-q35", type: "scenario", level: 4, adv: true, ext: true,
    tags: ["nhay-tat", "thiet-ke-khuon-ma", "sinh-ma-if-while-for"],
    stem: "KPL không có `And`, `Or`. Giả sử thêm chúng vào với quy tắc **nhảy tắt**: tính `E1` trước, và chỉ tính `E2` khi `E1` chưa quyết định được kết quả.\n\n`<E1>`, `<E2>` là đoạn mã để lại `0` hoặc `1` trên đỉnh ngăn xếp, `<S>` là mã của câu lệnh `S`. Máy chỉ có hai lệnh nhảy `J` và `FJ` (tr.12).",
    lookup: ["ch13-lenh"],
    parts: [{
      type: "single",
      stem: "(a) Khuôn nào đúng cho `If E1 And E2 Then S`?",
      options: [
        { id: "a", text: "`<E1>; FJ L; <E2>; FJ L; <S>; L:`", why: "Đúng: một trong hai sai là nhảy qua `S`; `E1` sai thì không tới `<E2>`." },
        { id: "b", text: "`<E1>; <E2>; ML; FJ L; <S>; L:`", why: "Sai: kết quả logic đúng nhưng luôn tính `E2`. Với `(b != 0) And (a / b > 2)`, khi `b = 0` máy vẫn chia cho 0." },
        { id: "c", text: "`<E1>; FJ L1; <E2>; L1: FJ L; <S>; L:`", why: "Sai: `FJ L1` đã lấy giá trị của `E1` khỏi ngăn xếp, nên khi nhảy tới `L1`, lệnh `FJ L` xét nhầm một ô khác." },
        { id: "d", text: "`<E1>; FJ L1; J L; L1: <E2>; FJ L; <S>; L:`", why: "Sai: khuôn này tính `E2` khi `E1` **sai**, và bỏ qua `S` khi `E1` đúng." }
      ],
      answer: ["a"],
      explanation: "Khuôn này giống hệt mã của `If E1 Then If E2 Then S`."
    }, {
      type: "single",
      stem: "(b) Khuôn nào đúng cho `If E1 Or E2 Then S`?",
      options: [
        { id: "a", text: "`<E1>; FJ L1; J L2; L1: <E2>; FJ L3; L2: <S>; L3:`", why: "Đúng: `E1` đúng thì nhảy thẳng tới `S`; `E1` sai thì mới xét `E2`." },
        { id: "b", text: "`<E1>; FJ L1; <E2>; FJ L3; L1: <S>; L3:`", why: "Sai: `E1` sai thì nhảy thẳng vào `S`." },
        { id: "c", text: "`<E1>; FJ L3; J L2; <E2>; FJ L3; L2: <S>; L3:`", why: "Sai: không đường nào tới được `<E2>`, nên thành `If E1 Then S`." },
        { id: "d", text: "`<E1>; FJ L1; <S>; L1: <E2>; FJ L3; <S>; L3:`", why: "Sai: khi cả hai điều kiện đúng, `S` chạy hai lần." }
      ],
      answer: ["a"],
      explanation: "Máy không có lệnh nhảy khi **đúng**, nên phải ghép `FJ` với `J`."
    }, {
      type: "single",
      stem: "(c) Muốn `E1 And E2` để lại **đúng một** ô chứa `0` hoặc `1` trên đỉnh ngăn xếp, vẫn theo quy tắc nhảy tắt, thì dùng khuôn nào?",
      options: [
        { id: "a", text: "`<E1>; FJ L1; <E2>; J L2; L1: LC 0; L2:`", why: "Đúng: `E1` đúng thì kết quả là giá trị của `E2`; `E1` sai thì đẩy 0. Cả hai đường đều để lại một ô." },
        { id: "b", text: "`<E1>; CV; FJ L; <E2>; L:`", why: "Sai: khi `E1` đúng, bản sao của `E1` còn nằm dưới giá trị `E2`, thừa một ô." },
        { id: "c", text: "`<E1>; FJ L; <E2>; L:`", why: "Sai: khi `E1` sai, `FJ` đã lấy giá trị đi nên không còn ô nào." },
        { id: "d", text: "`<E1>; FJ L1; <E2>; L1: LC 0`", why: "Sai: thiếu `J` nên đỉnh luôn là 0, và khi `E1` đúng còn thừa một ô." }
      ],
      answer: ["a"],
      explanation: "Phương án dùng `CV` sửa được bằng cách chèn `DCT 1` ngay sau `FJ L`."
    }],
    explanation: "**Mở rộng ngoài slide.** Khi thiết kế khuôn, đếm `T` trên **mọi** đường đi: `FJ` luôn lấy một ô, dù có nhảy hay không.\n\nTheo dạng Toronto CSC488 final 2010, bài 6 (mã rẽ nhánh cho `and`, `or`, `not`).",
    ref: "Bài 13 tr.12, 15, 21"
  }, {
    id: "ch13-q36", type: "scenario", level: 4, adv: true,
    tags: ["dich-tu-3ac", "sinh-ma-gan-bieu-thuc"],
    stem: "Sinh mã đích trực tiếp từ mã ba địa chỉ (tr.34). Biến cục bộ `s` ở offset `4`, `i` ở `5`, biến tạm `t1` ở `6`; ban đầu `s = 20`, `i = 3`. Dịch thẳng từng lệnh thì hai lệnh\n```\nt1 := i * i\ns := t1 - s\n```\ncần 10 lệnh máy ngăn xếp (`LA 0,6; LV 0,5; LV 0,5; ML; ST; LA 0,4; LV 0,6; LV 0,4; SB; ST`).",
    lookup: ["ch13-lenh"],
    parts: [{
      type: "single",
      stem: "(a) Biết `t1` không được dùng về sau. Dãy nào cho cùng giá trị `s` mà không cần `t1`?",
      options: [
        { id: "a", text: "`LA 0,4; LV 0,5; LV 0,5; ML; LV 0,4; SB; ST`", why: "Đúng: giá trị `i * i` nằm ngay trên ngăn xếp, không cần cất vào ô nhớ. `s = 9 - 20 = -11`." },
        { id: "b", text: "`LA 0,4; LV 0,4; LV 0,5; LV 0,5; ML; SB; ST`", why: "Sai: tính `s - i * i = 11`, ngược thứ tự toán hạng." },
        { id: "c", text: "`LV 0,5; LV 0,5; ML; LV 0,4; SB; LA 0,4; ST`", why: "Sai: `ST` cần địa chỉ ở dưới, giá trị ở trên; ở đây bị ngược nên `s` không đổi." },
        { id: "d", text: "`LA 0,4; LV 0,5; LV 0,5; ML; ST; LV 0,4; SB; ST`", why: "Sai: `ST` thứ nhất đã ghi `i * i` vào `s` và lấy mất địa chỉ của `s`." }
      ],
      answer: ["a"],
      explanation: "Còn 7 lệnh thay vì 10. Vẫn phải đẩy địa chỉ của `s` **trước** khi tính vế phải."
    }, {
      type: "single",
      stem: "(b) Xét đoạn khác, vẫn từ `s = 20`, `i = 3`: `t1 := i * i; i := i + 1; s := s + t1`. Nếu bỏ lệnh gán `t1` và ở lệnh cuối thay `t1` bằng mã tính `i * i`, thì `s` bằng bao nhiêu, và giá trị đúng là bao nhiêu?",
      options: [
        { id: "a", text: "Ra `36`, đúng phải là `29`", why: "Đúng: lúc tính lại, `i` đã là 4 nên `20 + 16 = 36`; đúng là `20 + 9 = 29`." },
        { id: "b", text: "Ra `29`, và đúng là `29`", why: "Sai: `i` đã bị gán lại trước khi tính `i * i`." },
        { id: "c", text: "Ra `29`, đúng phải là `36`", why: "Sai: `t1` giữ `i * i` của `i` **cũ**, nên 29 mới là giá trị đúng." },
        { id: "d", text: "Ra `36`, và đúng là `36`", why: "Sai: `t1` được tính trước khi `i` tăng." }
      ],
      answer: ["a"],
      explanation: "Lệnh `i := i + 1` nằm giữa chỗ tính và chỗ dùng `t1`."
    }, {
      type: "single",
      stem: "(c) Điều kiện nào **đủ** để thay các lần dùng biến tạm `t` bằng mã tính vế phải của nó rồi bỏ lệnh gán `t`?",
      options: [
        { id: "a", text: "Mọi lần dùng `t` đều được thay, và giữa lệnh gán với các lần dùng đó không toán hạng nào của vế phải bị gán lại", why: "Đúng: khi đó mã tính lại luôn cho cùng giá trị, và không còn ai đọc `t`." },
        { id: "b", text: "Chỉ cần `t` là biến tạm do trình biên dịch sinh ra", why: "Sai: `t1` ở ý (b) cũng là biến tạm." },
        { id: "c", text: "Chỉ cần `t` được dùng đúng một lần", why: "Sai: ở ý (b) `t1` cũng chỉ được dùng một lần." },
        { id: "d", text: "Chỉ cần lệnh gán và lệnh dùng `t` nằm trong cùng một khối cơ bản", why: "Sai: ba lệnh ở ý (b) cùng một khối cơ bản." }
      ],
      answer: ["a"],
      explanation: "Đúng chưa chắc đã lợi: nếu `t` được dùng nhiều lần thì vế phải bị tính lại nhiều lần."
    }],
    explanation: "Máy ngăn xếp giữ kết quả trung gian ngay trên ngăn xếp, nên nhiều biến tạm của mã ba địa chỉ trở nên thừa. Muốn bỏ thì phải chắc chắn giá trị không đổi giữa chỗ gán và chỗ dùng.\n\nDo Claude soạn.",
    ref: "Bài 13 tr.16, 34"
  }, {
    id: "ch13-q37", type: "scenario", level: 4, adv: true,
    tags: ["can-bang-ngan-xep", "sinh-ma-if-while-for", "ep-ef"],
    stem: "Một bộ sinh mã KPL có đúng một lỗi: ở cuối khuôn `For` (tr.23), sau nhãn `L2`, nó **quên sinh `DCT 1`**. Mọi khuôn khác đều đúng. Các biến đều là `Integer`.",
    images: ["ch13-for"],
    lookup: ["ch13-lenh"],
    parts: [{
      type: "single",
      stem: "(a) Trong `Main`, với `s = 0`, `k = 0`, chạy:\n```\nWhile k < 5 Do\n  Begin\n    For i := 1 To 3 Do s := s + i;\n    k := k + 1\n  End\n```\nSau vòng `While`, `s` và `T` thế nào?",
      options: [
        { id: "a", text: "`s` đúng, `T` cao hơn mức đúng 5 ô", why: "Đúng: mỗi lần `For` kết thúc để lại một ô chứa địa chỉ của `i`; các lệnh sau vẫn làm việc đúng trên phần đỉnh mới." },
        { id: "b", text: "`s` đúng, `T` cao hơn mức đúng 1 ô", why: "Sai: `For` được thực hiện 5 lần, mỗi lần thừa một ô." },
        { id: "c", text: "`s` sai ngay từ lần `For` thứ hai", why: "Sai: mỗi lần `For` tự đẩy lại địa chỉ của `i` nên không dùng tới ô thừa." },
        { id: "d", text: "`s` đúng, `T` đúng", why: "Sai: trong khuôn `While` không có lệnh nào khôi phục `T`." }
      ],
      answer: ["a"],
      explanation: "Kết quả vẫn đúng (`s = 30`) nên lỗi dễ bị bỏ qua; lặp đủ nhiều lần thì tràn ngăn xếp."
    }, {
      type: "single",
      stem: "(b) Chuyển lệnh `For` đó vào thủ tục `P` (`i` là biến cục bộ của `P`), còn thân `While` thành `Begin Call P; k := k + 1 End`. Sau vòng `While`, `T` thế nào?",
      options: [
        { id: "a", text: "`T` đúng, vì `EP` đặt `T := b - 1` bất kể trên khung còn gì", why: "Đúng: mỗi lần `P` kết thúc, ô thừa được giải phóng cùng khung." },
        { id: "b", text: "`T` cao hơn mức đúng 5 ô", why: "Sai: ô thừa nằm trong phần ngăn xếp của `P`, mất đi khi `EP`." },
        { id: "c", text: "`T` cao hơn mức đúng 1 ô", why: "Sai: `EP` tính `T` từ `b`, không từ giá trị `T` hiện tại." },
        { id: "d", text: "Chương trình hỏng, vì `EP` lấy địa chỉ quay về ở đỉnh ngăn xếp", why: "Sai: `EP` lấy địa chỉ quay về ở `s[b+2]`." }
      ],
      answer: ["a"],
      explanation: "`EP` và `EF` đều đặt `T` theo `b`, nên che được mọi ô thừa trong thân chương trình con."
    }, {
      type: "single",
      stem: "(c) Trong `Main`, chạy:\n```\ns := 0;\nFor i := 1 To 2 Do\n  For j := 1 To 3 Do\n    s := s + 1\n```\nBản đúng kết thúc với `(s, i, j) = (6, 3, 4)`. Bản lỗi kết thúc với bộ giá trị nào?",
      options: [
        { id: "a", text: "`(3, 1, 5)`", why: "Đúng: sau `For` trong, đỉnh là địa chỉ của `j`; `For` ngoài tăng nhầm `j` từ 4 lên 5, thấy `5 <= 2` sai và dừng." },
        { id: "b", text: "`(6, 3, 4)`", why: "Sai: `For` ngoài cần địa chỉ của `i` ở đỉnh, nhưng ô đó bị ô thừa che mất." },
        { id: "c", text: "`(3, 2, 4)`", why: "Sai: `i` không được tăng, vì lệnh tăng dùng địa chỉ ở đỉnh là của `j`." },
        { id: "d", text: "Lặp vô hạn", why: "Sai: `For` ngoài so `j = 5` với cận 2 nên dừng ngay." }
      ],
      answer: ["a"],
      explanation: "Khuôn `For` giả định thân trả `T` về đúng chỗ. Đây là lúc ô thừa làm sai **kết quả**, không chỉ tốn bộ nhớ."
    }],
    explanation: "Cùng một lỗi: vô hại trong thủ tục, tốn ngăn xếp trong vòng lặp ở `Main`, và cho kết quả sai khi hai `For` lồng nhau. Vì vậy mã của mỗi câu lệnh phải tự cân bằng, không trông chờ vào ngữ cảnh.\n\nTheo tinh thần Oslo INF5110 năm 2011, bài 13(a).",
    ref: "Bài 13 tr.12, 22–23, 31"
  }, {
    id: "ch13-q38", type: "table", level: 4, adv: true, mode: "text",
    tags: ["dl-sl", "ban-hoat-dong", "dich-nguoc"],
    stem: "Chương trình `M` có bốn thủ tục `A`, `B`, `C`, `D`, đều không có tham số, chưa biết khai báo lồng nhau thế nào. Mỗi thủ tục được gọi đúng một lần, và cả bốn đang có khung trên ngăn xếp:\n```\nKhung   Ô đầu   DL   SL   Biến cục bộ\nM         0     -    -    s[4]\nA         5     0    0    s[9], s[10], s[11]\nC        12     5    5    s[16], s[17]\nD        18    12    5    s[22], s[23]\nB        24    18    0    s[28]\n```\nTrình biên dịch sinh mã đúng. Trả lời các câu trong bảng: hai hàng đầu gõ tên (`M`, `A`, `B`, `C`, `D`); hàng 3–5 gõ một số; hàng 6 gõ dạng `LV p,q`; hàng cuối gõ `CO` hoặc `KHONG`.",
    lookup: ["ch13-lenh"],
    corner: "Câu hỏi",
    cols: ["Trả lời"],
    rows: [
      "D được khai báo trực tiếp trong",
      "B được khai báo trực tiếp trong",
      "p của lệnh CALL đã gọi C",
      "p của lệnh CALL đã gọi D",
      "p của lệnh CALL đã gọi B",
      "Lệnh trong thân D để đọc biến ở s[10]",
      "Thân B có thể đọc biến ở s[10] bằng một lệnh LV p,q không?"
    ],
    answer: { "0|0": "A", "1|0": "M", "2|0": "0", "3|0": "1", "4|0": "2", "5|0": "LV 1,5", "6|0": "KHONG" },
    explanation: "`SL` cho biết nơi **khai báo**, `DL` cho biết nơi **gọi**.\n- `SL` của `C` và `D` là 5 → cả hai khai báo trong `A`. `SL` của `A` và `B` là 0 → khai báo trong `M`.\n- Thứ tự gọi theo `DL`: `M → A → C → D → B`.\n- `p` là số bước `SL` từ khung nơi gọi tới khung nơi khai báo: `A` gọi `C`: 5 → 5, `p = 0`; `C` gọi `D`: 12 → 5, `p = 1`; `D` gọi `B`: 18 → 5 → 0, `p = 2`.\n- `s[10]` là offset 5 của khung `A`; từ `D` đi một bước `SL` → `LV 1,5`.\n- Từ `B`, chuỗi `SL` chỉ tới `M`. Khung `A` vẫn nằm trên ngăn xếp nhưng `A` không bao ngoài `B`, nên biến của `A` không nhìn thấy được từ `B` (phạm vi tĩnh).\n\nTheo dạng Cambridge Tripos 2014, Paper 3 Q4(d), hỏi theo chiều ngược.",
    ref: "Bài 13 tr.8–10, 24, 29"
  },

  /* ======================= 6 BÀI TỰ LUẬN TỪNG BƯỚC ======================= */
  {
    id: "ch13-tl1", type: "scenario", level: 3, essay: true,
    tags: ["sinh-ma-gan-bieu-thuc", "sinh-ma-if-while-for", "bo-lenh-stack"],
    stem: "**Tự luận 1 (Sinh mã `While` + `If-Else` + Lần vết).** Cho đoạn lệnh trong thân `Main` (3 biến cục bộ `a` offset `4`, `b` offset `5`, `r` offset `6`; giả sử `a` và `b` đã được gán ở các dòng `1..6`, lệnh `r := 0` bắt đầu từ dòng `7`):\n```\nr := 0;\nWhile a >= b Do\n  Begin\n    a := a - b;\n    r := r + 1\n  End;\nIf a = 0 Then Call WriteI(r) Else Call WriteI(-1)\n```\nQuy ước: `-1` được dịch thành hai lệnh `LC 1; NEG`.\n(1) Sinh trọn dãy lệnh ASM đánh số từ địa chỉ `7` đến lệnh `HL` cuối cùng.\n(2) Lần vết `(a, b, r)` và kết quả in ra khi ban đầu `a = 13, b = 4` (và khi `a = 12, b = 4`).",
    lookup: ["ch13-lenh"],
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
    solution: "**(1) Mã ASM (giả sử `0: INT 7`, `1..6` khởi tạo `a, b`):**\n```\n 7: LA 0,6   ; r := 0\n 8: LC 0\n 9: ST\n10: LV 0,4   ; L1: While a >= b\n11: LV 0,5\n12: GE\n13: FJ 25    ; thoát ra L2 = 25\n14: LA 0,4   ; a := a - b\n15: LV 0,4\n16: LV 0,5\n17: SB\n18: ST\n19: LA 0,6   ; r := r + 1\n20: LV 0,6\n21: LC 1\n22: AD\n23: ST\n24: J 10     ; quay lại L1\n25: LV 0,4   ; L2: If a = 0\n26: LC 0\n27: EQ\n28: FJ 32    ; sang Else = 32\n29: LV 0,6   ; Then: WriteI(r)\n30: WRI\n31: J 35     ; qua Else tới 35\n32: LC 1     ; Else: WriteI(-1)\n33: NEG\n34: WRI\n35: HL\n```\n**(2) Lần vết:**\n- Ban đầu `a = 13, b = 4, r = 0`: vòng 1 (`a = 9, r = 1`) → vòng 2 (`a = 5, r = 2`) → vòng 3 (`a = 1, r = 3`) → `1 >= 4` sai → `FJ 25` → `1 = 0` sai → `FJ 32` → in **`-1`**.\n- Ban đầu `a = 12, b = 4, r = 0`: vòng 1 (`8, 1`) → vòng 2 (`4, 2`) → vòng 3 (`0, 3`) → `0 >= 4` sai → `0 = 0` đúng → in **`3`**.",
    explanation: "**Dễ mất điểm:** đích của `FJ` lệch một dòng; dùng `LV` thay `LA` cho vế trái phép gán; quên `J` ở cuối nhánh `Then`.",
    ref: "Bài 13 tr.13–16, 21–22"
  }, {
    id: "ch13-tl2", type: "scenario", level: 3, essay: true,
    tags: ["sinh-ma-if-while-for", "bo-lenh-stack"],
    stem: "**Tự luận 2 (Sinh mã & lần vết stack cho vòng lặp `For` tr.23).** Cho đoạn lệnh trong `Main` (`n` offset `4`, `i` offset `5`, `s` offset `6`; giả sử `0: INT 7`, `1..3` gán `n`, `4..6` gán `s := 0`):\n```\ns := 0;\nFor i := 1 to n Do\n  s := s + i * 2\n```\n(1) Sinh đầy đủ mã ASM cho vòng `For` từ địa chỉ `7` theo đúng sơ đồ trang 23.\n(2) Lần vết đỉnh stack và `T` khi `n = 2` tại 4 mốc: sau `ST` khởi tạo `i := 1`, sau `FJ L2` vòng 1, sau đoạn tăng `i` (`CV; CV; LI; LC 1; AD; ST`) vòng 1, và sau `DCT 1` khi thoát vòng lặp.",
    images: ["ch13-for"],
    lookup: ["ch13-lenh"],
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
    solution: "**(1) Mã ASM (`0: INT 7`, `1..3` gán `n`, `4..6` gán `s := 0`):**\n```\n 7: LA 0,5   ; đẩy addr(i) = 5\n 8: CV       ; nhân đôi addr(i)\n 9: LC 1     ; exp1 = 1\n10: ST       ; i := 1; còn [5] ở s[7]\n11: CV       ; L1: nhân đôi addr(i)\n12: LI       ; lấy giá trị i\n13: LV 0,4   ; đẩy n\n14: LE       ; i <= n?\n15: FJ 30    ; sai -> thoát tới L2 = 30\n16: LA 0,6   ; thân: s := s + i * 2\n17: LV 0,6\n18: LV 0,5\n19: LC 2\n20: ML\n21: AD\n22: ST\n23: CV       ; tăng i lên 1: [5, 5]\n24: CV       ; [5, 5, 5]\n25: LI       ; [5, 5, i]\n26: LC 1     ; [5, 5, i, 1]\n27: AD       ; [5, 5, i+1]\n28: ST       ; s[5] := i+1; còn [5] ở s[7]\n29: J 11     ; quay lại L1\n30: DCT 1    ; L2: giải phóng [5] -> T = 6\n```\n**(2) Lần vết phần stack trên `s[6]` khi `n = 2` (`T` ban đầu = `6`):**\n- Sau `10: ST`: `s[5] = 1` (`i = 1`), `T = 7`, phần trên stack = `[5]`.\n- Sau `15: FJ 30` (vòng 1): `1 <= 2` cho `1`, `FJ` không nhảy và pop `1` → `T = 7`, phần trên stack = `[5]`. Chạy thân `16..22` → `s[6] = 2`, `T = 7`, phần trên stack = `[5]`.\n- Sau `28: ST` (vòng 1): `[5] → [5,5] → [5,5,5] → [5,5,1] → [5,5,1,1] → [5,5,2] → ST` ghi `s[5] := 2`, còn `[5]`, `T = 7`.\n- Vòng 2 tương tự: `s[6] = 2 + 4 = 6`, `s[5]` tăng lên `3`.\n- Kiểm tra lần 3: `3 <= 2` cho `0` → `FJ 30` pop `0` (còn `[5]`, `T = 7`) → `30: DCT 1` đưa **`T = 6`**, kết quả **`s = 6`** (với `n = 4` ra `20`).",
    explanation: "**Dễ mất điểm:** quên `CV` ở đầu vòng nên `LI` làm mất địa chỉ của `i`; quên `DCT 1` khi thoát nên `T` lệch 1 ô.",
    ref: "Bài 13 tr.14–16, 23"
  }, {
    id: "ch13-tl3", type: "scenario", level: 3, essay: true,
    tags: ["goi-ham-call", "tham-tri-tham-bien-vm", "ep-ef", "ban-hoat-dong"],
    stem: "**Tự luận 3 (Sinh mã hoàn chỉnh cho thủ tục có tham biến + tham trị).** Cho chương trình KPL mới:\n```\nProgram Demo;\n  Var x : Integer;\n  Procedure AddMul(Var a : Integer; k : Integer);\n    Var tmp : Integer;\n    Begin\n      tmp := a * k;\n      a := tmp + 1\n    End;\nBegin\n  x := 4;\n  Call AddMul(x, 3);\n  Call WriteI(x)\nEnd.\n```\n(1) Lập bảng frame của `Main` và `AddMul`. (2) Sinh toàn bộ mã ASM đánh số từ địa chỉ `0` (gồm lệnh nhảy qua `AddMul`). (3) Vẽ trạng thái `Stack`, `B`, `T`, `PC` tại thời điểm ngay sau `CALL 0, 1`, trước `EP` và sau `EP`.",
    lookup: ["ch13-lenh"],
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
    solution: "**(1) Bảng frame:**\n- `Main`: `frameSize = 5` (`RV..SL` ở `0..3`, biến `x` ở offset `4`).\n- `AddMul`: `frameSize = 7` (`RV..SL` ở `0..3`, tham biến `a` ở `4`, tham trị `k` ở `5`, biến cục bộ `tmp` ở `6`).\n\n**(2) Toàn bộ mã ASM (27 dòng, `0..26`):**\n```\n 0: J 15       ; bỏ qua AddMul, nhảy vào Main\n 1: J 2        ; đầu AddMul\n 2: INT 7      ; cấp phát frame AddMul\n 3: LA 0,6     ; tmp := a * k\n 4: LV 0,4     ; địa chỉ biến gốc của tham biến a\n 5: LI         ; giá trị của a\n 6: LV 0,5     ; giá trị tham trị k\n 7: ML\n 8: ST\n 9: LV 0,4     ; a := tmp + 1 (L-value tham biến a)\n10: LV 0,6     ; tmp\n11: LC 1\n12: AD\n13: ST\n14: EP         ; thoát thủ tục\n15: INT 5      ; Main: cấp phát frame (x@4)\n16: LA 0,4     ; x := 4\n17: LC 4\n18: ST\n19: INT 4      ; chuẩn bị gọi AddMul(x, 3)\n20: LA 0,4     ; truyền địa chỉ x cho tham biến a\n21: LC 3       ; truyền giá trị 3 cho tham trị k\n22: DCT 6      ; lùi T đi 4 + 2 = 6\n23: CALL 0,1   ; gọi AddMul\n24: LV 0,4     ; WriteI(x)\n25: WRI\n26: HL\n```\n**(3) Trạng thái Stack:**\n- **Ngay sau `23: CALL 0,1`:** `B = 5`, `T = 4`, `PC = 1`. Khung mới bắt đầu ở ô 5: `s[6] = DL = 0`, `s[7] = RA = 24`, `s[8] = SL = 0`; hai đối số đã nằm sẵn ở `s[9] = 4` (địa chỉ của `x`) và `s[10] = 3`.\n- **Sau `1: J 2` và `2: INT 7`:** `B = 5`, `T = 11`, `PC = 3`; `Main[0..4] = [0, 0, 0, 0, 4]`, `AddMul[5..11] = [RV=0, DL=0, RA=24, SL=0, a=4, k=3, tmp=0]`.\n- **Trước `14: EP`:** `s[11] (tmp) = 12`, `s[4] (x) = 13`, `B = 5`, `T = 11`.\n- **Sau `14: EP`:** `T = 5 - 1 = 4`, `PC = 24`, `B = 0`, `s[4] = 13` → dòng `24..25` in **`13`**.",
    explanation: "**Dễ mất điểm:** truyền giá trị `x` (`LV`) thay vì địa chỉ (`LA`) cho tham biến; đọc `a` mà thiếu `LI`; ghi `RA = 23` thay vì 24.",
    ref: "Bài 13 tr.12, 25–26, 28–31"
  }, {
    id: "ch13-tl4", type: "scenario", level: 4, essay: true,
    tags: ["de-quy-stack", "dl-sl", "goi-ham-call", "ep-ef"],
    stem: "**Tự luận 4 (Lần vết stack frame đệ quy đa tầng & phân tích lỗi `SL`).** Cho chương trình KPL mới:\n```\nProgram Power;\n  Var b : Integer;                         (* offset 4 ở Main *)\n  Function Pow(n : Integer) : Integer;     (* n ở offset 4 *)\n  Begin\n    If n = 0 Then Pow := 1\n    Else Pow := b * Pow(n - 1)\n  End;\nBegin\n  b := 2;\n  Call WriteI(Pow(3))\nEnd.\n```\n(1) Sinh toàn bộ mã ASM đánh số địa chỉ từ `0`. (2) Vẽ trạng thái toàn bộ `Stack` (ghi rõ `B`, `T`, các frame `Main`, `Pow(3)`, `Pow(2)`, `Pow(1)`, `Pow(0)` và giá trị trung gian) ngay trước khi `Pow(0)` thực hiện `EF`. (3) Giải thích vì sao `Pow` dùng `EF` và tính kết quả sai nếu đổi lệnh gọi đệ quy `CALL 1, 1` thành `CALL 0, 1`.",
    lookup: ["ch13-lenh"],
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
    solution: "**(1) Mã ASM đầy đủ (32 dòng, `0..31`):**\n```\n 0: J 22       ; vào Main\n 1: J 2        ; đầu Pow\n 2: INT 5      ; 4 ô quản trị + n@4\n 3: LV 0,4     ; If n = 0\n 4: LC 0\n 5: EQ\n 6: FJ 11\n 7: LA 0,0     ; Then: Pow := 1\n 8: LC 1\n 9: ST\n10: J 21\n11: LA 0,0     ; Else: Pow := b * Pow(n - 1)\n12: LV 1,4     ; đọc biến toàn cục b (p = 1, q = 4)\n13: INT 4\n14: LV 0,4\n15: LC 1\n16: SB\n17: DCT 5\n18: CALL 1,1   ; đệ quy: p = 1!\n19: ML\n20: ST\n21: EF         ; thoát hàm, giữ RV ở offset 0\n22: INT 5      ; Main: b@4\n23: LA 0,4     ; b := 2\n24: LC 2\n25: ST\n26: INT 4      ; gọi Pow(3)\n27: LC 3\n28: DCT 5\n29: CALL 0,1\n30: WRI\n31: HL\n```\n**(2) Trạng thái Stack ngay trước `21: EF` của `Pow(0)` (`B = 26, T = 30`):**\n```\nMain   [ 0.. 4]: RV=0, DL=0,  RA=0,  SL=0, b=2\nPow(3) [ 5..11]: RV=0, DL=0,  RA=30, SL=0, n=3  | tmp: addr(RV)=5,  b=2\nPow(2) [12..18]: RV=0, DL=5,  RA=19, SL=0, n=2  | tmp: addr(RV)=12, b=2\nPow(1) [19..25]: RV=0, DL=12, RA=19, SL=0, n=1  | tmp: addr(RV)=19, b=2\nPow(0) [26..30]: RV=1, DL=19, RA=19, SL=0, n=0  <- B=26, T=30\n```\n**(3) Vai trò `EF` và hậu quả lỗi `CALL 0, 1`:**\n- `Pow` là hàm nên dùng `EF` (`t := b`) để giữ lại giá trị trả về `RV` ngay trên đỉnh stack cho lệnh `19: ML` (trong `Pow`) hoặc `30: WRI` (trong `Main`).\n- Khi chạy đúng (`CALL 1, 1`): `2 * 2 * 2 * 1 = 8`.\n- Nếu sửa thành `CALL 0, 1`: `SL` của `Pow(2)` trỏ vào `Pow(3)` (đọc `LV 1, 4` ra `n = 3`) và `SL` của `Pow(1)` trỏ vào `Pow(2)` (đọc `LV 1, 4` ra `n = 2`) → kết quả sai thành `2 * 3 * 2 * 1 = 12`.",
    explanation: "**Dễ mất điểm:** quên hai ô tạm (địa chỉ `RV` và giá trị `b`) giữa hai khung nên các địa chỉ sau lệch 2; ghi `SL` của `Pow(2)` bằng địa chỉ khung `Pow(3)`. `DL` trỏ về nơi gọi, còn `SL` trỏ về khối bao ngoài là `Main`.",
    ref: "Bài 13 tr.12, 24, 27–33"
  }, {
    id: "ch13-tl5", type: "scenario", level: 4, adv: true, essay: true,
    tags: ["dl-sl", "de-quy-stack", "sinh-ma-if-while-for", "ban-hoat-dong"],
    stem: "**Tự luận 5 (Ngăn xếp khi gọi hàm đệ quy trong vòng `For`).** Cho chương trình KPL:\n```\nProgram Report;\n  Var t : Integer;\n  Procedure Add(n : Integer);\n    Var i : Integer;\n    Function Tam(k : Integer) : Integer;\n      Begin\n        If k = 0 Then Tam := 0\n        Else Tam := n + Tam(k - 1)\n      End;\n    Begin\n      For i := 1 To 2 Do t := t + Tam(i)\n    End;\nBegin\n  t := 0; Call Add(3); Call WriteI(t)\nEnd.\n```\n(1) Sinh mã đầy đủ, đánh số từ `0` (`CALL p,q` nhảy thẳng tới `q` như tr.33). (2) Vẽ ngăn xếp ngay trước `EF` của `Tam(0)` **lần đầu tiên**: ghi `B`, `T`, mọi ô `DL`, `RA`, `SL` và các ô tạm. (3) Giải thích từng ô tạm nằm giữa khung của `Add` và khung của `Tam(1)`. (4) Thay cận `2` bằng một hằng `m ≥ 1`. Tính giá trị lớn nhất của `T` trong cả chương trình theo `m`.\n\n**Thang điểm (10):** (1) 4; (2) 3; (3) 1; (4) 2.",
    lookup: ["ch13-if-while", "ch13-for", "ch13-lenh"],
    parts: [{
      type: "single",
      stem: "(1) Trong thân `Tam`, lệnh đọc `n` và lệnh gọi đệ quy `Tam` (thân `Tam` ở địa chỉ `2`) là gì?",
      options: [
        { id: "a", text: "`LV 1,4` và `CALL 1,2`", why: "Đúng: `n` và khai báo của `Tam` đều nằm trong `Add`, bao ngoài `Tam` một cấp." },
        { id: "b", text: "`LV 1,4` và `CALL 0,2`", why: "Sai ở `CALL`: `p = 0` làm `SL` của khung mới trỏ vào chính `Tam` đang gọi. `CALL 0,2` chỉ dùng khi gọi từ thân `Add`." },
        { id: "c", text: "`LV 0,4` và `CALL 1,2`", why: "Sai ở `LV`: offset 4 của khung `Tam` là `k`, không phải `n`." },
        { id: "d", text: "`LV 2,4` và `CALL 1,2`", why: "Sai ở `LV`: hai cấp là tới `Main`, đọc nhầm `t`." }
      ],
      answer: ["a"],
      explanation: "Lời gọi `Tam(i)` từ thân `Add` dùng `CALL 0,2`; lời gọi đệ quy dùng `CALL 1,2`."
    }, {
      type: "single",
      stem: "(2) Ngay trước `EF` của `Tam(0)` lần đầu, `B`, `T` và ô `SL` của hai khung `Tam(1)`, `Tam(0)` là gì?",
      options: [
        { id: "a", text: "`B = 21`, `T = 25`; hai ô `SL` là 5 và 5", why: "Đúng: cả hai khung đều có `SL` trỏ tới khung `Add` ở ô 5." },
        { id: "b", text: "`B = 21`, `T = 25`; hai ô `SL` là 5 và 14", why: "Sai: 14 là `DL` của `Tam(0)`, tức khung nơi gọi." },
        { id: "c", text: "`B = 16`, `T = 20`; hai ô `SL` là 5 và 5", why: "Sai: đã bỏ quên 3 ô tạm trên khung `Add` và 2 ô tạm trên khung `Tam(1)`." },
        { id: "d", text: "`B = 21`, `T = 25`; hai ô `SL` là 0 và 0", why: "Sai: `Tam` khai báo trong `Add`, không phải trong `Main`." }
      ],
      answer: ["a"],
      explanation: "`Main` 0–4, `Add` 5–10, ô tạm 11–13, `Tam(1)` 14–18, ô tạm 19–20, `Tam(0)` 21–25."
    }, {
      type: "single",
      stem: "(3) Ba ô tạm 11–13 giữa khung `Add` và khung `Tam(1)` chứa gì, theo thứ tự từ dưới lên?",
      options: [
        { id: "a", text: "Địa chỉ của `i`, địa chỉ của `t`, giá trị của `t`", why: "Đúng: khuôn `For` giữ địa chỉ `i` suốt vòng lặp; `t := t + …` đã đẩy địa chỉ và giá trị của `t` trước khi gọi hàm." },
        { id: "b", text: "Giá trị của `i`, địa chỉ của `t`, giá trị của `t`", why: "Sai: giá trị của `i` chỉ dùng để so với cận và đã bị `LE` lấy đi." },
        { id: "c", text: "Địa chỉ của `t`, giá trị của `t`, giá trị của `i`", why: "Sai: giá trị `i` làm đối số nằm ở offset 4 của khung `Tam(1)`, còn địa chỉ của `i` phải nằm dưới cùng." },
        { id: "d", text: "Ba tham số của `Tam`", why: "Sai: `Tam` chỉ có một tham số, nằm trong khung của nó." }
      ],
      answer: ["a"],
      explanation: "Giá trị cụ thể: 10, 4, 0."
    }, {
      type: "single",
      stem: "(4) Với cận là `m ≥ 1`, giá trị lớn nhất của `T` là bao nhiêu?",
      options: [
        { id: "a", text: "`20 + 7m`", why: "Đúng: khung `Tam(0)` bắt đầu ở `14 + 7m`, chiếm tới offset 4 rồi đẩy thêm 2 ô." },
        { id: "b", text: "`18 + 7m`", why: "Sai: đã quên 2 ô tạm mà `Tam(0)` đẩy khi so `k = 0` (và khi gán `Tam := 0`)." },
        { id: "c", text: "`20 + 5m`", why: "Sai: mỗi tầng `Tam` còn để lại 2 ô tạm (địa chỉ `RV` và giá trị `n`) ngoài 5 ô khung." },
        { id: "d", text: "`20 + 7m(m + 1)/2`", why: "Sai: đã cộng dồn mọi vòng `For`; sau mỗi vòng ngăn xếp được trả lại." }
      ],
      answer: ["a"],
      explanation: "Với `m = 2`, `T` lớn nhất là 34."
    }],
    solution: "**(1)** Mã 61 dòng:\n```\n 0: J 50         16: LC 1         32: FJ 48        48: DCT 1\n 1: J 23         17: SB           33: LA 1,4       49: EP\n 2: J 3          18: DCT 5        34: LV 1,4       50: INT 5\n 3: INT 5        19: CALL 1,2     35: INT 4        51: LA 0,4\n 4: LV 0,4       20: AD           36: LV 0,5       52: LC 0\n 5: LC 0         21: ST           37: DCT 5        53: ST\n 6: EQ           22: EF           38: CALL 0,2     54: INT 4\n 7: FJ 12        23: INT 6        39: AD           55: LC 3\n 8: LA 0,0       24: LA 0,5       40: ST           56: DCT 5\n 9: LC 0         25: CV           41: CV           57: CALL 0,1\n10: ST           26: LC 1         42: CV           58: LV 0,4\n11: J 22         27: ST           43: LI           59: WRI\n12: LA 0,0       28: CV           44: LC 1         60: HL\n13: LV 1,4       29: LI           45: AD\n14: INT 4        30: LC 2         46: ST\n15: LV 0,4       31: LE           47: J 28\n```\n**(2)** `B = 21`, `T = 25` (`?` là ô chưa gán):\n```\nMain    [ 0.. 4]: ?, ?, ?, ?, t=0\nAdd(3)  [ 5..10]: RV=?, DL=0,  RA=58, SL=0, n=3, i=1\n   tạm  [11..13]: 10, 4, 0\nTam(1)  [14..18]: RV=?, DL=5,  RA=39, SL=5, k=1\n   tạm  [19..20]: 14, 3\nTam(0)  [21..25]: RV=0, DL=14, RA=20, SL=5, k=0\n```\n**(3)** Ô 11 là địa chỉ của `i` (bằng 10), do khuôn `For` giữ suốt vòng lặp. Ô 12 là địa chỉ của `t` (bằng 4), chờ `40: ST`. Ô 13 là giá trị của `t` (bằng 0), chờ `39: AD`.\n\n**(4)** Mỗi tầng `Tam` chiếm 5 ô khung và 2 ô tạm (địa chỉ `RV`, giá trị `n`). Lời gọi sâu nhất là `Tam(m)`; khung `Tam(0)` của nó bắt đầu ở `14 + 7m`. `Tam(0)` dùng tới offset 4 rồi đẩy thêm 2 ô, nên `T` lớn nhất là `14 + 7m + 4 + 2 = 20 + 7m`. Chương trình gốc in `9`.",
    explanation: "**Điểm từng ý:** \n- (1) Lệnh `J` và cỡ của ba `INT` (1 điểm); khuôn `For` đủ `CV` và `DCT 1` (1 điểm); `p` của biến và của `CALL` (1 điểm); `EF`, `EP`, `HL` đúng chỗ (1 điểm).\n- (2) `B` và `T` (0,5 điểm); `DL` (0,75 điểm); `SL` (0,75 điểm); `RA` (0,5 điểm); các ô tạm (0,5 điểm).\n- (4) Đúng cách tính nhưng quên 2 ô tạm cuối: được 1 điểm.\n\n**Cũng chấp nhận:** đánh số khác nếu nhất quán (`RA` theo cách đánh số đó); bỏ `2: J 3` vì `Tam` không có chương trình con.\n\n**Sai hay gặp:** `CALL 0,2` cho lời gọi đệ quy; `LA 0,4` khi gán `t`; mọi `SL` bằng 0; khung `Tam(1)` bắt đầu ở 11 vì bỏ quên ô tạm.\n\nTheo dạng Cambridge Tripos 2014, Paper 3 Q4(d) và Oslo INF5110 năm 2012, bài 15.",
    ref: "Bài 13 tr.8–10, 23–33"
  }, {
    id: "ch13-tl6", type: "scenario", level: 4, adv: true, ext: true, essay: true,
    tags: ["thiet-ke-khuon-ma", "sinh-ma-if-while-for"],
    stem: "**Tự luận 6 (Thiết kế khuôn cho `For` theo danh sách).** Thêm vào KPL câu lệnh:\n```\nFor v := e1, e2, ..., en Do S\n```\nThân `S` chạy `n` lần, lần thứ `k` với `v = ek`; **`ek` được tính ngay trước lần thứ `k`**. `v` là một biến và `S` không gán `v`.\n(1) Viết khuôn sinh mã đơn giản nhất, cho phép chép mã của `S` nhiều lần; nêu `T` trước và sau. (2) Viết khuôn mà mã của `S` chỉ xuất hiện **một lần**. Máy không có lệnh nhảy tới địa chỉ lấy từ ngăn xếp. (3) Áp dụng cho `s := 0; For p := 2, n + 1, p * 3 Do s := s + p` với `n = 4`: ghi `p` và `s` sau mỗi lần. (4) Gọi `m` là số lệnh máy của `S`, ba biểu thức như ở ý (3) và mọi biến là biến cục bộ. Khi nào khuôn (2) ngắn hơn khuôn (1)?\n\n**Thang điểm (10):** (1) 2; (2) 4; (3) 2; (4) 2.",
    lookup: ["ch13-lenh"],
    parts: [{
      type: "single",
      stem: "(1) Khuôn nào đúng, với đoạn trong ngoặc được lặp lại cho `k = 1..n`?",
      options: [
        { id: "a", text: "[`<địa chỉ v>; <ek>; ST; <S>`]", why: "Đúng: `ek` được tính ngay trước lần thứ `k`, và `T` trở về mức cũ sau mỗi đoạn." },
        { id: "b", text: "[`<ek>; <địa chỉ v>; ST; <S>`]", why: "Sai: `ST` cần địa chỉ ở dưới, giá trị ở trên." },
        { id: "c", text: "[`<địa chỉ v>; <ek>; ST`], sau đó một lần `<S>`", why: "Sai: `S` chỉ chạy một lần, với `v = en`." },
        { id: "d", text: "Tính sẵn mọi `<ek>` trước, rồi mới lần lượt gán cho `v` và chạy `<S>`", why: "Sai: `p * 3` ở lần 3 sẽ dùng giá trị `p` trước vòng lặp, trái với đề." }
      ],
      answer: ["a"],
      explanation: "Đây là `n` cặp lệnh gán và thân nối tiếp nhau."
    }, {
      type: "single",
      stem: "(2) Khuôn mẫu giữ số thứ tự của lần lặp trên đỉnh ngăn xếp, và chọn biểu thức bằng `CV; LC 1; EQ; FJ N1`. Vì sao cần `CV`?",
      options: [
        { id: "a", text: "`EQ` lấy cả hai toán hạng; không có bản sao thì mất số thứ tự", why: "Đúng: sau `CV; LC 1; EQ; FJ`, `T` trở về mức cũ và số thứ tự vẫn ở đỉnh." },
        { id: "b", text: "`FJ` không lấy điều kiện khỏi ngăn xếp nên phải có ô bù", why: "Sai: `FJ` luôn lấy một ô, dù có nhảy hay không." },
        { id: "c", text: "`LC 1` ghi đè lên đỉnh ngăn xếp", why: "Sai: `LC` đẩy thêm một ô, không ghi đè." },
        { id: "d", text: "Để `S` đọc được số thứ tự bằng `LV`", why: "Sai: `S` không biết tới số thứ tự; nó chỉ dùng `v`." }
      ],
      answer: ["a"],
      explanation: "Vì số thứ tự nằm trên đỉnh suốt vòng lặp nên cuối khuôn phải có `DCT 1`."
    }, {
      type: "single",
      stem: "(3) Các cặp `(p, s)` sau từng lần chạy thân là gì?",
      options: [
        { id: "a", text: "`(2, 2)`, `(5, 7)`, `(15, 22)`", why: "Đúng: lần 3 tính `p * 3` khi `p = 5`." },
        { id: "b", text: "`(2, 2)`, `(5, 7)`, `(6, 13)`", why: "Sai: lần 3 đã dùng `p = 2` của lần đầu." },
        { id: "c", text: "`(2, 2)`, `(5, 7)`, `(12, 19)`", why: "Sai: đã tính `n * 3` thay vì `p * 3`." },
        { id: "d", text: "`(2, 2)`, `(3, 5)`, `(9, 14)`", why: "Sai: lần 2 là `n + 1 = 5`, không phải `p + 1`." }
      ],
      answer: ["a"],
      explanation: "`2`, rồi `4 + 1 = 5`, rồi `5 * 3 = 15`."
    }, {
      type: "single",
      stem: "(4) Khuôn (1) dài `13 + 3m` lệnh, khuôn mẫu (2) dài `32 + m` lệnh. Khi nào khuôn (2) ngắn hơn?",
      options: [
        { id: "a", text: "Khi `m ≥ 10`", why: "Đúng: `32 + m < 13 + 3m` khi `2m > 19`." },
        { id: "b", text: "Khi `m ≥ 9`", why: "Sai: với `m = 9`, khuôn (1) dài 40 và khuôn (2) dài 41." },
        { id: "c", text: "Luôn ngắn hơn, vì chỉ chép `S` một lần", why: "Sai: phần chọn biểu thức và quay lại tốn thêm lệnh cố định." },
        { id: "d", text: "Không bao giờ", why: "Sai: khuôn (1) tăng `3m`, khuôn (2) chỉ tăng `m`." }
      ],
      answer: ["a"],
      explanation: "Với `m = 10`: 43 so với 42."
    }],
    solution: "**(1)** Sinh lần lượt cho từng biểu thức:\n```\n<địa chỉ v>; <e1>; ST; <S>\n<địa chỉ v>; <e2>; ST; <S>\n...\n<địa chỉ v>; <en>; ST; <S>\n```\n`ek` nằm ngay trước bản chép thứ `k` của `S` nên được tính đúng lúc. Địa chỉ và giá trị đẩy lên hai ô, `ST` lấy đi cả hai, `S` không đổi `T`; vậy `T` trước và sau bằng nhau.\n\n**(2)** Giữ số thứ tự của lần lặp trên đỉnh ngăn xếp; đầu mỗi lần so số này với 1, 2, … để chọn biểu thức cần tính, rồi nhảy tới thân chung `BODY`. Khuôn cho `n = 3` (số `n` khác thì thêm hoặc bớt đoạn so sánh, và thay 3 bằng `n` ở phép kiểm cuối):\n```\n      LC 1\nL0:   CV; LC 1; EQ; FJ N1\n      <địa chỉ v>; <e1>; ST; J BODY\nN1:   CV; LC 2; EQ; FJ N2\n      <địa chỉ v>; <e2>; ST; J BODY\nN2:   <địa chỉ v>; <e3>; ST        ; lần cuối không cần so\nBODY: <S>\n      LC 1; AD\n      CV; LC 3; LE; FJ END; J L0\nEND:  DCT 1\n```\nTrong lúc chạy `S`, ngăn xếp có thêm một ô chứa số thứ tự; `DCT 1` ở cuối trả ô đó, nên `T` trước và sau bằng nhau.\n\n**(3)** Mỗi biểu thức được tính ngay trước lần chạy của nó:\n- Lần 1: `p = 2`, `s = 0 + 2 = 2`.\n- Lần 2: `p = n + 1 = 5`, `s = 2 + 5 = 7`.\n- Lần 3: `p = p * 3 = 5 * 3 = 15`, `s = 7 + 15 = 22`.\n\n**(4)** Ba biểu thức dài 1, 3, 3 lệnh, tổng 7.\n- Khuôn (1): mỗi lần thêm `LA` và `ST`, cộng ba bản chép của `S`: `3 * 2 + 7 + 3m = 13 + 3m`.\n- Khuôn (2): `LC 1` (1); hai đoạn so sánh (4 + 4); ba đoạn gán (4, 6, 5, tính cả `J BODY` ở hai đoạn đầu); tăng số thứ tự (2); kiểm cuối (5); `DCT 1` (1). Tổng `32 + m`.\nKhuôn (2) ngắn hơn khi `32 + m < 13 + 3m`, tức `m > 9,5`. Vậy khi **`m ≥ 10`**.",
    explanation: "**Điểm từng ý:** \n- (1) Địa chỉ trước giá trị (1 điểm); `T` cân bằng (1 điểm).\n- (2) Cách nhớ đang ở lần mấy (1 điểm); chọn đúng `ek` (1 điểm); quay lại và dừng (1 điểm); `T` cân bằng (1 điểm).\n- (4) Hai biểu thức (1 điểm); ngưỡng (1 điểm).\n\n**Cũng chấp nhận:** ở (2), biến `S` thành một thủ tục ẩn không tham số, mỗi lần sinh `<địa chỉ v>; <ek>; ST; CALL 0,q`, và mọi `p` trong `S` tăng 1; hoặc để số thứ tự trong một biến ẩn của khung. Ở (4), ngưỡng khác nếu khuôn khác và đếm đúng.\n\n**Sai hay gặp:** tính hết `e1…en` trước vòng lặp; quên `CV` nên `EQ` làm mất số thứ tự; quên `DCT 1`; dùng `CALL` mà không tăng `p` trong `S`.\n\nTheo dạng Toronto CSC488 final 2010, bài 1b.",
    ref: "Bài 13 tr.21–23"
  },

  /* ---- Câu cơ bản bổ sung (mức 1–2), thiết kế: design/ch13-co-ban.md ---- */
  {
    id: "ch13-q39", type: "single", level: 1, tags: ["ban-hoat-dong"],
    stem: "**Bản hoạt động** (activation record) là gì?",
    options: [
      { id: "a", text: "Vùng nhớ cấp cho một chương trình con mỗi khi nó được gọi", why: "Đúng ý trang 8." },
      { id: "b", text: "Đoạn mã của một chương trình con, nằm trong khối lệnh", why: "Mã nằm trong khối lệnh, không nằm trong stack." },
      { id: "c", text: "Bảng ghi tên và kiểu của các biến khi biên dịch", why: "Đó là bảng ký hiệu, dùng khi biên dịch." },
      { id: "d", text: "Danh sách các lệnh đã thực hiện", why: "Máy ngăn xếp không lưu danh sách này." }
    ],
    answer: ["a"],
    explanation: "Bản hoạt động chứa tham số, biến cục bộ và các thông tin `RV`, `DL`, `RA`, `SL`.",
    ref: "Bài 13 tr.8"
  }, {
    id: "ch13-q40", type: "single", level: 2, tags: ["ban-hoat-dong", "de-quy"],
    stem: "Chương trình chính gọi hàm đệ quy `F`. Đang có **ba** lời gọi `F` chưa kết thúc. Trên stack có bao nhiêu bản hoạt động của `F`?",
    options: [
      { id: "a", text: "3", why: "Đúng: mỗi lời gọi chưa xong có một bản hoạt động riêng." },
      { id: "b", text: "1", why: "Nếu dùng chung một bản thì tham số của các lần gọi sẽ ghi đè nhau." },
      { id: "c", text: "2", why: "Lần gọi đầu tiên cũng có bản hoạt động." },
      { id: "d", text: "4", why: "Bản thứ tư là của chương trình chính, không phải của `F`." }
    ],
    answer: ["a"],
    explanation: "Một chương trình con có thể có nhiều bản hoạt động cùng lúc.",
    ref: "Bài 13 tr.8"
  }, {
    id: "ch13-q41", type: "single", level: 2, tags: ["bo-lenh-vm"],
    stem: "Thanh ghi `T` đang bằng 6. Sau khi thực hiện `INT 4` rồi `DCT 1`, `T` bằng bao nhiêu?",
    options: [
      { id: "a", text: "9", why: "Đúng: 6 + 4 − 1." },
      { id: "b", text: "3", why: "Đảo tác dụng của hai lệnh." },
      { id: "c", text: "10", why: "Quên lệnh `DCT 1`." },
      { id: "d", text: "7", why: "Coi `INT 4` là đẩy một ô có giá trị 4." }
    ],
    answer: ["a"],
    explanation: "`INT q` tăng `T` thêm `q`, `DCT q` giảm `T` đi `q`; không lệnh nào ghi giá trị vào stack.",
    ref: "Bài 13 tr.11"
  }, {
    id: "ch13-q42", type: "table", level: 1, mode: "text", tags: ["bo-lenh-vm"],
    stem: "Gõ tên lệnh ứng với mỗi mô tả: `J`, `FJ`, `HL`, `ST`.",
    corner: "Mô tả", cols: ["Lệnh"],
    rows: ["Nhảy tới địa chỉ `q` trong mọi trường hợp", "Nhảy tới địa chỉ `q` khi ô đỉnh stack bằng 0", "Dừng chương trình", "Ghi giá trị ở đỉnh vào địa chỉ nằm ở ô ngay dưới"],
    answer: { "0|0": "J", "1|0": "FJ", "2|0": "HL", "3|0": "ST" },
    explanation: "`FJ` là False Jump: 0 nghĩa là sai.",
    ref: "Bài 13 tr.12"
  }, {
    id: "ch13-q43", type: "table", level: 1, mode: "text", tags: ["bo-lenh-vm", "vao-ra"],
    stem: "Gõ tên lệnh vào ra ứng với mỗi việc: `RC`, `RI`, `WRC`, `WRI`, `WLN`.",
    corner: "Việc", cols: ["Lệnh"],
    rows: ["Đọc một ký tự", "Đọc một số nguyên", "In một ký tự", "In một số nguyên", "Xuống dòng"],
    answer: { "0|0": "RC", "1|0": "RI", "2|0": "WRC", "3|0": "WRI", "4|0": "WLN" },
    explanation: "`R` là đọc, `WR` là in; chữ cuối `C` là ký tự, `I` là số nguyên.",
    ref: "Bài 13 tr.13"
  }, {
    id: "ch13-q44", type: "single", level: 2, tags: ["bo-lenh-vm"],
    stem: "Trước lệnh `CV`: `T = 5`, `s[5] = 9`. Sau lệnh `CV` thì sao?",
    options: [
      { id: "a", text: "`T = 6`, `s[6] = 9`", why: "Đúng: chép ô đỉnh lên một ô mới." },
      { id: "b", text: "`T = 5`, `s[5] = 18`", why: "`CV` chép giá trị, không nhân đôi giá trị." },
      { id: "c", text: "`T = 6`, `s[6] = 5`", why: "Đẩy nhầm giá trị của `T`." },
      { id: "d", text: "`T = 5`, `s[5] = -9`", why: "Đó là lệnh `NEG`." }
    ],
    answer: ["a"],
    explanation: "`s[t+1] := s[t]; t := t + 1`. Ô cũ vẫn giữ giá trị 9.",
    ref: "Bài 13 tr.14"
  }, {
    id: "ch13-q45", type: "single", level: 2, tags: ["bo-lenh-vm"],
    stem: "Lệnh nào **không** làm thay đổi thanh ghi `T`?",
    options: [
      { id: "a", text: "`NEG`", why: "Đúng: đổi dấu ngay tại ô đỉnh." },
      { id: "b", text: "`AD`", why: "Lấy hai ô, để lại một ô: `T` giảm 1." },
      { id: "c", text: "`CV`", why: "Đẩy thêm một ô: `T` tăng 1." },
      { id: "d", text: "`LC`", why: "Đẩy một hằng: `T` tăng 1." }
    ],
    answer: ["a"],
    explanation: "Phép toán một ngôi lấy một ô và trả lại một ô.",
    ref: "Bài 13 tr.11, 14"
  }, {
    id: "ch13-q46", type: "single", level: 2, tags: ["bo-lenh-vm", "so-sanh"],
    stem: "Trước lệnh `GT`: `T = 5`, `s[4] = 3`, `s[5] = 8`. Sau lệnh `GT` thì sao?",
    options: [
      { id: "a", text: "`T = 4`, `s[4] = 0`", why: "Đúng: 3 > 8 là sai nên kết quả là 0." },
      { id: "b", text: "`T = 4`, `s[4] = 1`", why: "So sánh ngược, lấy 8 > 3." },
      { id: "c", text: "`T = 5`, `s[5] = 0`", why: "Lệnh so sánh giảm `T` đi 1." },
      { id: "d", text: "`T = 4`, `s[4] = 8`", why: "Kết quả là 0 hoặc 1, không phải số lớn hơn." }
    ],
    answer: ["a"],
    explanation: "Toán hạng trái nằm dưới, toán hạng phải nằm ở đỉnh.",
    ref: "Bài 13 tr.15"
  }, {
    id: "ch13-q47", type: "single", level: 2, tags: ["sinh-ma-lenh-gan"],
    stem: "Biến cục bộ `a` ở offset 4, `b` ở offset 5. Mã nào dịch đúng lệnh `b := a`?",
    options: [
      { id: "a", text: "`LA 0,5; LV 0,4; ST`", why: "Đúng: địa chỉ của `b`, giá trị của `a`, rồi ghi." },
      { id: "b", text: "`LV 0,5; LV 0,4; ST`", why: "Đẩy giá trị của `b` thay vì địa chỉ." },
      { id: "c", text: "`LA 0,5; LA 0,4; ST`", why: "Ghi vào `b` địa chỉ của `a`." },
      { id: "d", text: "`LV 0,4; LA 0,5; ST`", why: "Sai thứ tự: địa chỉ phải nằm dưới giá trị." }
    ],
    answer: ["a"],
    explanation: "Vế trái cần địa chỉ (`LA`), vế phải cần giá trị (`LV`).",
    ref: "Bài 13 tr.11, 16"
  }, {
    id: "ch13-q48", type: "order", level: 2, tags: ["sinh-ma-bieu-thuc"],
    stem: "Biến cục bộ `x` ở offset 4, `y` ở offset 5. Sắp xếp các lệnh tính giá trị `x - y * 2`, dịch lần lượt từ trái sang phải.",
    items: [
      { id: "s1", text: "`LV 0,4`" },
      { id: "s2", text: "`LV 0,5`" },
      { id: "s3", text: "`LC 2`" },
      { id: "s4", text: "`ML`" },
      { id: "s5", text: "`SB`" }
    ],
    answerOrder: ["s1", "s2", "s3", "s4", "s5"],
    explanation: "Nạp `x`, nạp `y`, nạp 2, nhân, rồi trừ.",
    ref: "Bài 13 tr.14, 17"
  }, {
    id: "ch13-q49", type: "single", level: 1, tags: ["sinh-ma-bieu-thuc"],
    stem: "Trong `compileTerm2`, sau khi xử lý xong factor đứng sau dấu `/`, hàm nào được gọi để sinh lệnh?",
    options: [
      { id: "a", text: "`genDV`", why: "Đúng như trang 20." },
      { id: "b", text: "`genML`", why: "Dùng cho dấu `*`." },
      { id: "c", text: "`genSB`", why: "Dùng cho dấu `-`, trong `compileExpression3`." },
      { id: "d", text: "`genLV`", why: "Sinh lệnh nạp giá trị, không phải phép chia." }
    ],
    answer: ["a"],
    explanation: "Lệnh tính toán được sinh **sau** khi mã của cả hai toán hạng đã có.",
    ref: "Bài 13 tr.20"
  }, {
    id: "ch13-q50", type: "single", level: 2, tags: ["sinh-ma-if-while"],
    stem: "Trong mã của `If condition Then statement` (không có `Else`), nhãn `L` của lệnh `FJ L` đặt ở đâu?",
    options: [
      { id: "a", text: "Ngay sau mã của `statement`", why: "Đúng: điều kiện sai thì bỏ qua `statement`." },
      { id: "b", text: "Ngay trước mã của `statement`", why: "Khi đó điều kiện sai vẫn chạy `statement`." },
      { id: "c", text: "Ngay trước mã của `condition`", why: "Khi đó điều kiện sai sẽ lặp lại việc tính điều kiện." },
      { id: "d", text: "Ở lệnh `HL` cuối chương trình", why: "Điều kiện sai không làm dừng chương trình." }
    ],
    answer: ["a"],
    explanation: "`FJ` nhảy khi điều kiện sai, tức là nhảy qua phần `Then`.",
    ref: "Bài 13 tr.21"
  }, {
    id: "ch13-q51", type: "single", level: 1, tags: ["sinh-ma-for"],
    stem: "Khuôn sinh mã của `For v := exp1 to exp2` dùng lệnh so sánh nào để quyết định có lặp tiếp không?",
    options: [
      { id: "a", text: "`LE`", why: "Đúng: còn lặp khi `v <= exp2`." },
      { id: "b", text: "`LT`", why: "Khi đó vòng ứng với `v = exp2` bị bỏ qua." },
      { id: "c", text: "`GE`", why: "Điều kiện này dành cho vòng lặp đếm lùi." },
      { id: "d", text: "`EQ`", why: "Khi đó chỉ lặp nếu `v` bằng đúng `exp2`." }
    ],
    answer: ["a"],
    explanation: "Vòng lặp chạy cả lần `v = exp2`.",
    ref: "Bài 13 tr.23"
  }, {
    id: "ch13-q52", type: "single", level: 2, tags: ["pham-vi-bien", "dl-sl"],
    stem: "Biến `g` khai báo ở chương trình chính, offset 5. Thủ tục `P` khai báo **trực tiếp** trong chương trình chính. Trong thân `P`, lệnh nào nạp **giá trị** của `g`?",
    options: [
      { id: "a", text: "`LV 1,5`", why: "Đúng: đi ra ngoài một mức." },
      { id: "b", text: "`LV 0,5`", why: "`p = 0` là bản hoạt động của chính `P`." },
      { id: "c", text: "`LA 1,5`", why: "Lệnh này nạp địa chỉ." },
      { id: "d", text: "`LV 5,1`", why: "Đảo độ sâu và offset." }
    ],
    answer: ["a"],
    explanation: "`p` là số mức từ chỗ dùng ra tới chỗ khai báo; `q` là offset.",
    ref: "Bài 13 tr.11, 24"
  }, {
    id: "ch13-q53", type: "single", level: 1, tags: ["dl-sl", "pham-vi-bien"],
    stem: "Bộ sinh mã truy nhập biến **phi cục bộ** bằng cách đi theo liên kết nào?",
    options: [
      { id: "a", text: "Static link (`SL`)", why: "Đúng như trang 10 và 24." },
      { id: "b", text: "Dynamic link (`DL`)", why: "`DL` dùng để khôi phục ngữ cảnh của chương trình gọi." },
      { id: "c", text: "Return address (`RA`)", why: "`RA` là địa chỉ lệnh quay về." },
      { id: "d", text: "Return value (`RV`)", why: "`RV` chứa giá trị trả về của hàm." }
    ],
    answer: ["a"],
    explanation: "`SL` trỏ tới bản hoạt động của chương trình con **bao ngoài** theo văn bản.",
    ref: "Bài 13 tr.10, 24"
  }, {
    id: "ch13-q54", type: "single", level: 2, tags: ["loi-goi"],
    stem: "Một hàm có **2** tham số. Sau khi nạp xong các tham số thực sự, lệnh nào đứng ngay trước `CALL`?",
    options: [
      { id: "a", text: "`DCT 6`", why: "Đúng: giảm `T` đi 4 + 2." },
      { id: "b", text: "`DCT 2`", why: "Mới trả lại phần tham số, quên 4 ô `RV`, `DL`, `RA`, `SL`." },
      { id: "c", text: "`DCT 4`", why: "Quên phần tham số." },
      { id: "d", text: "`INT 6`", why: "Phải giảm `T`, không phải tăng." }
    ],
    answer: ["a"],
    explanation: "`T` trở về chỗ cũ để `CALL` đặt bản hoạt động mới đúng vị trí; giá trị các tham số vẫn còn trong bộ nhớ.",
    ref: "Bài 13 tr.28"
  }, {
    id: "ch13-q55", type: "single", level: 1, tags: ["loi-goi"],
    stem: "Khi thực hiện `CALL`, thanh ghi `B` nhận giá trị nào?",
    options: [
      { id: "a", text: "`t + 1`", why: "Đúng: ô đầu của bản hoạt động mới." },
      { id: "b", text: "`t + 4`", why: "Đó là vị trí của ô `SL` trong bản hoạt động mới." },
      { id: "c", text: "`pc`", why: "`pc` được lưu vào ô `RA`." },
      { id: "d", text: "`base(p)`", why: "Giá trị này được lưu vào ô `SL`." }
    ],
    answer: ["a"],
    explanation: "`B` cũ được cất vào ô `DL` trước khi gán giá trị mới.",
    ref: "Bài 13 tr.12, 29"
  }, {
    id: "ch13-q56", type: "single", level: 2, tags: ["ban-hoat-dong", "loi-goi"],
    stem: "Một thủ tục có 2 tham số và 1 biến cục bộ kiểu số nguyên. Lệnh `INT` ở đầu thân thủ tục là gì?",
    options: [
      { id: "a", text: "`INT 7`", why: "Đúng: 4 ô quản lý, 2 tham số, 1 biến." },
      { id: "b", text: "`INT 3`", why: "Quên 4 ô `RV`, `DL`, `RA`, `SL`." },
      { id: "c", text: "`INT 5`", why: "Chỉ tính biến cục bộ, quên hai tham số." },
      { id: "d", text: "`INT 6`", why: "Quên biến cục bộ." }
    ],
    answer: ["a"],
    explanation: "`INT` tăng `T` đúng bằng kích thước bản hoạt động.",
    ref: "Bài 13 tr.30, 33"
  }]
});
