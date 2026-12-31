/* Bài 11 – Sinh mã trung gian (Slides/unit11.pdf, 35 trang).
   Thiết kế: design/ch11.md (đã duyệt 16/12/2026), độ phủ: design/ch11-coverage.md.
   Câu khó bổ sung (q31–q40, tl5, tl6): design/ch11-nang-cao.md (đã duyệt 22/12/2026).
   Câu cơ bản bổ sung từ q41: design/ch11-co-ban.md (đã duyệt 30/12/2026), kiểm: web/tools/check-co-ban.js.
   adv: true là câu thuộc phần nâng cao, không nằm trong phần luyện mặc định.
   Kiểm chứng tính toán: web/tools/check-ch11.js.
   Quy ước: phép gán dùng ":=" theo đa số trang slide Bài 11 (ghi chú "=" xuất hiện ở vài trang khác);
   đảo dấu một ngôi viết "uminus"; ghép đoạn mã dùng "||";
   công thức chuẩn đã sửa các lỗi trên slide tr.20, 23, 25, 35 (có ghi chú rõ trong hộp Lỗi hay nhầm).
   Câu essay: true là bài tự luận từng bước (lời giải đầy đủ ở explanation). */

DATA.add({
  id: 11,
  title: "Sinh mã trung gian",
  summary: "Khái niệm mã trung gian; tập lệnh mã ba địa chỉ; bộ bốn, bộ ba, bộ ba gián tiếp; ĐNTCP dịch lệnh gán, biểu thức logic (bằng số và nhảy tắt) và các cấu trúc if/while/chuỗi lệnh.",
  notes: [{
    title: "K1. Khái niệm mã trung gian, 3 dạng biểu diễn và bản chất mã ba địa chỉ",
    body: "**Định nghĩa.** Bộ sinh mã trung gian chuyển chương trình nguồn (sau phân tích cú pháp/ngữ nghĩa) sang chương trình tương đương trên một **ngôn ngữ trung gian** của máy trừu tượng, không phụ thuộc kiến trúc máy thật.\n\n**Ba lợi ích của mã trung gian (tr.3):**\n1. **Độc lập với máy** (tách phần đầu front-end khỏi phần cuối back-end).\n2. **Sinh mã đích từ mã trung gian dễ hơn** sinh trực tiếp từ mã nguồn.\n3. **Dễ dàng tối ưu mã** trên mã trung gian.\n\n**Ba dạng ngôn ngữ trung gian phổ biến (tr.4):**\n- **Cây cú pháp (thu gọn):** cây phân tích cú pháp đã bỏ một số nút trong; thể hiện rõ cấu trúc cú pháp nhưng rất phức tạp.\n- **Ký pháp Ba Lan sau (hậu tố):** chủ yếu dùng sinh mã biểu thức; rất phù hợp khi phân phối bộ nhớ trên **stack**.\n- **Mã ba địa chỉ (Three-Address Code):** phổ biến nhất, có dạng tương tự mã Assembly.\n\n**Bản chất của mã ba địa chỉ (tr.5–6):**\n- Chương trình là một dãy lệnh; **mỗi lệnh gồm tối đa 3 định danh (địa chỉ)**.\n- Tồn tại **nhiều nhất một toán tử ở vế phải**, cộng thêm một toán tử gán (`:=`).\n- Các địa chỉ `x, y, z` có thể là **tên biến**, **hằng**, hoặc **tên trung gian** (`t1, t2, ...`) do trình biên dịch sinh ra để lưu kết quả trung gian.\n- Trong cài đặt thực tế, mỗi địa chỉ thường là **con trỏ tới lối vào của nó trong bảng ký hiệu** (để tra cứu kiểu, phạm vi, địa chỉ nhớ).\n\n**Ví dụ (tr.6).** Lệnh gán `a := x + y * z` được tách thành 3 lệnh ba địa chỉ:\n```\nt1 := y * z\nt2 := x + t1\na  := t2\n```\n\n**Tóm tắt.** Mã trung gian độc lập máy, dễ tối ưu và dễ sinh mã đích; mã ba địa chỉ là dạng phổ biến nhất với tối đa 3 địa chỉ và nhiều nhất 1 toán tử vế phải mỗi lệnh.\n\n**Tự kiểm tra:** `ch11-q01`, `ch11-q02`, `ch11-q03`, `ch11-q07`.",
    pitfalls: [
      "Mã trung gian **không** chạy trực tiếp trên CPU thật và **không** thay thế pha phân tích cú pháp/ngữ nghĩa.",
      "\"Mã ba địa chỉ\" nghĩa là **tối đa** 3 địa chỉ trong **một lệnh** (có lệnh chỉ có 1 hoặc 2 địa chỉ như `goto L`, `x := y`), **không** phải cả chương trình chỉ dùng 3 biến hay lệnh nào cũng bắt buộc đủ 3 toán hạng.",
      "Slide Bài 11 đa số dùng ký hiệu gán `:=`, riêng tr.35 (và Bài 12) dùng `=` với cùng ý nghĩa; web thống nhất dùng `:=`."
    ],
    ref: "Bài 11 tr.3–6"
  }, {
    title: "K2. Tập mã lệnh ba địa chỉ điển hình (7 nhóm lệnh)",
    body: "**Định nghĩa.** Mã ba địa chỉ tương tự Assembly: lệnh có thể gắn nhãn (`L:`), gồm các lệnh tính toán, sao chép, chuyển điều khiển, gọi thủ tục và truy cập mảng.\n\n**7 nhóm lệnh điển hình (tr.7–8):**\n1. **Lệnh gán với phép toán 2 ngôi:** `x := y op z` (vd `t1 := y * z`).\n2. **Lệnh gán với phép toán 1 ngôi:** `x := op y` (vd `t1 := uminus c`, `t2 := not b`).\n3. **Lệnh sao chép:** `x := y`.\n4. **Lệnh nhảy không điều kiện:** `goto L` (`L` là nhãn của một lệnh).\n5. **Lệnh nhảy có điều kiện:** `if x relop y goto L` (slide tr.7 ghi gọn `x relop y goto L`, các trang 19, 24–25, 33–35 đều viết có từ khoá `if`).\n6. **Lời gọi thủ tục / hàm:** chuẩn bị từng tham số bằng `param x₁`, `param x₂`, …, `param xₙ` rồi gọi `call p, n` (gọi thủ tục `p` với `n` tham số; nếu là hàm có thể nhận giá trị trả về, kết hợp `return y`).\n7. **Lệnh gán có chỉ số mảng:** `x := y[i]` (đọc phần tử) hoặc `x[i] := y` (ghi phần tử).\n\n**Ví dụ.** Gọi hàm với biểu thức tham số và gán vào mảng `a[i] := f(x, y + 1)`:\n```\nt1 := y + 1\nparam x\nparam t1\nt2 := call f, 2\na[i] := t2\n```\n\n**Tóm tắt.** Mọi phép toán phức tạp, chỉ số mảng hai vế (`a[i] := b[j]`) hay đối số biểu thức (`f(y + 1)`) đều phải tách thành các lệnh cơ bản trong 7 nhóm trên qua biến tạm.\n\n**Tự kiểm tra:** `ch11-q08`, `ch11-q17`.",
    pitfalls: [
      "Không được gộp 2 toán tử ở vế phải như `t1 := a + b * c`, và không được gộp hai lần truy cập mảng thành `a[i] := b[j]` (phải tách thành `t1 := b[j]` rồi `a[i] := t1`).",
      "Trong lời gọi `p(x₁, ..., xₙ)`, các đối số là biểu thức phải tính ra biến tạm trước rồi truyền lần lượt bằng `param`, sau đó mới gọi `call p, n` (không viết `call p(x, y + 1)`).",
      "Slide tr.8 viết hoa/thường không đồng nhất (`call p,n` và `Call p,n`, `Return y`); ý nghĩa là như nhau."
    ],
    ref: "Bài 11 tr.7–8"
  }, {
    title: "K3. Cài đặt câu lệnh ba địa chỉ: Bộ bốn, Bộ ba và Bộ ba gián tiếp",
    body: "**Mục đích.** Để lưu trữ dãy lệnh ba địa chỉ trong bộ nhớ trình biên dịch sao cho cân bằng giữa **không gian nhớ** và **độ thuận lợi khi tối ưu mã** (sắp xếp, xóa, đổi chỗ lệnh), ta có 3 cấu trúc (tr.12–15):\n\n**1. Bộ bốn (Quadruples – tr.13):** 4 trường `(op, arg1, arg2, result)`.\n- Định danh trung gian (`t1, t2, ...`) phải được thêm vào **bảng ký hiệu** khi tạo ra.\n- Cấu trúc giống văn bản, các lệnh độc lập nhau → **dễ dàng tối ưu mã** (đổi chỗ lệnh không làm hỏng tham chiếu), dễ truy cập biến tạm qua bảng ký hiệu.\n- Nhược điểm: tạo nhiều biến tạm làm tăng độ phức tạp không gian và thời gian.\n\n**2. Bộ ba (Triples – tr.14):** 3 trường `(op, arg1, arg2)`.\n- **Không** đưa biến tạm vào bảng ký hiệu; dùng trực tiếp **chỉ số dòng lệnh** `(0), (1), ...` làm con trỏ tới kết quả của lệnh trước.\n- Với lệnh gán `a := t2`, bộ bốn viết `(:=, t2, _, a)` còn bộ ba viết `(:=, a, (1))` (`arg1` là đích gán `a`, `arg2` là giá trị `(1)`).\n- Nhược điểm: **rất khó tối ưu mã** vì khi chèn, xóa hoặc đổi chỗ một lệnh thì chỉ số các lệnh sau thay đổi, phải cập nhật lại toàn bộ tham chiếu `(i)` liên quan.\n\n**3. Bộ ba gián tiếp (Indirect Triples – tr.15):** tách riêng **bảng con trỏ** lưu thứ tự thực hiện `(0)→(14), (1)→(15), ...` với **bảng các bộ ba** chứa phép tính.\n- Biến tạm vẫn ngầm định (tốn ít không gian hơn bộ bốn), nhưng khi tối ưu chỉ cần **sắp xếp lại bảng con trỏ** mà không phải sửa các chỉ số bên trong bảng bộ ba.\n\n**Ví dụ (tr.13–14).** Với `t1 := y * z; t2 := x + t1; a := t2`:\n```\nBộ bốn (op, arg1, arg2, result)   |  Bộ ba (op, arg1, arg2)\n(0) *   y    z    t1              |  (0) *   y    z\n(1) +   x    t1   t2              |  (1) +   x    (0)\n(2) :=  t2        a               |  (2) :=  a    (1)\n```\n\n**Tóm tắt.** Bộ bốn tường minh dễ tối ưu nhưng tốn chỗ bảng ký hiệu; Bộ ba tiết kiệm hơn nhưng khó đổi chỗ lệnh; Bộ ba gián tiếp kết hợp ưu điểm cả hai nhờ bảng con trỏ thứ tự thực hiện.\n\n**Tự kiểm tra:** `ch11-q04`, `ch11-q10`, `ch11-q11`, `ch11-q18`.",
    pitfalls: [
      "Rất dễ nhầm vị trí đích gán: ở **Bộ bốn**, `a := t2` đặt nguồn `t2` ở `arg1` và đích `a` ở `result` (`arg2` trống); ở **Bộ ba** (không có cột `result`), đích `a` đặt ở `arg1` và con trỏ kết quả `(1)` đặt ở `arg2`.",
      "Trong Bộ ba không bao giờ viết tên biến tạm `t1`, `t2` vào ô `arg1`/`arg2` mà phải viết chỉ số bộ ba `(0)`, `(1)`.",
      "Bảng con trỏ bên trái của Bộ ba gián tiếp (tr.15) trỏ tới **các bộ ba phép tính**, không phải địa chỉ biến trong bảng ký hiệu."
    ],
    ref: "Bài 11 tr.12–15"
  }, {
    title: "K4. ĐNTCP sinh mã cho lệnh gán và biểu thức số học",
    body: "**Mô hình 1 — Ghép thuộc tính tổng hợp `code` (tr.9–11, 29–32):**\nMỗi biểu thức `E` có hai **thuộc tính tổng hợp**:\n- `E.place`: tên/địa chỉ lưu giá trị của `E`.\n- `E.code`: dãy lệnh ba địa chỉ để ước lượng `E`.\n- `newtemp()` trả về tên biến tạm mới (`t1, t2, ...`); `gen(...)` tạo một lệnh ba địa chỉ; `||` là phép nối hai đoạn mã.\n\n**Quy tắc ngữ nghĩa chuẩn (tr.10, mở rộng kèm `-`, `/` kết hợp trái):**\n```\nS → id := E    { S.code = E.code || gen(id.place ':=' E.place) }\nE → E₁ + T     { E.place = newtemp(); E.code = E₁.code || T.code ||\n                 gen(E.place ':=' E₁.place '+' T.place) }\nE → T          { E.place = T.place; E.code = T.code }\nT → T₁ * F     { T.place = newtemp(); T.code = T₁.code || F.code ||\n                 gen(T.place ':=' T₁.place '*' F.place) }\nT → F          { T.place = F.place; T.code = F.code }\nF → ( E )      { F.place = E.place; F.code = E.code }\nF → id         { F.place = id.place; F.code = \"\" }\n```\n(Lưu ý: slide tr.10 viết `E → T + E₁`, `T → F * T₁` là dạng đệ quy phải; với `+`, `*` có tính kết hợp nên giá trị đúng, nhưng với `-`, `/` phải dùng đệ quy trái để giữ **kết hợp trái** `a - b - c = (a - b) - c`.)\n\n**Mô hình 2 — Xuất trực tiếp ra tệp bằng `emit` và tra bảng ký hiệu `lookup` (tr.16–17):**\nTrong thực tế, thay vì nối chuỗi lớn `E.code`, trình biên dịch dùng thủ tục `emit(...)` ghi thẳng lệnh vào tệp đầu ra theo đúng thứ tự duyệt cây, đồng thời gọi `lookup(id.name)` (áp dụng **luật phạm vi gần nhất**, Bài 10) để kiểm tra khai báo:\n```\nS → id := E    { p := lookup(id.name);\n                 if p <> nil then emit(p ':=' E.place) else error }\nE → E₁ + E₂    { E.place = newtemp(); emit(E.place ':=' E₁.place '+' E₂.place) }\nE → - E₁       { E.place = newtemp(); emit(E.place ':=' 'uminus' E₁.place) }\nE → ( E₁ )     { E.place = E₁.place }\nE → id         { p := lookup(id.name);\n                 if p <> nil then E.place = p else error }\n```\n\n**Ví dụ (tr.11).** Với `a := b * (c + d)`: `(c + d)` tính trước sinh `t1 := c + d`, tiếp theo `t2 := b * t1`, cuối cùng `a := t2`.\n\n**Tóm tắt.** Nút lá `id` và dấu ngoặc `(E)` không sinh lệnh mới và không gọi `newtemp()`; chỉ phép toán mới tạo biến tạm; mô hình `emit` + `lookup` gần với cài đặt thực tế (tương tự `lookupObject` trong bài thực hành Semantics KPL).\n\n**Tự kiểm tra:** `ch11-q05`, `ch11-q09`, `ch11-q16`, `ch11-q19`.",
    pitfalls: [
      "Không gọi `newtemp()` cho `F → id` hay `F → (E)`: `F.code` của `id` là xâu rỗng `\"\"` và `F.place = id.place`.",
      "**Lưu ý slide tr.10:** văn phạm tr.10 viết đệ quy phải (`E → T + E₁`, `T → F * T₁`). Nếu sao chép máy móc sang phép trừ `E → T - E₁` sẽ dịch `a - b - c` thành `t1 := b - c; t2 := a - t1` (tính `a - (b - c)` là **sai** kết hợp trái!).",
      "**Lỗi gõ slide tr.16:** quy tắc `E → -E₁` thiếu dấu nháy đóng sau `uminus` (`'uminus E1.place`), và `E → (E₁)` thừa dấu ngoặc tròn đóng `{E.place = E1.place )}`."
    ],
    ref: "Bài 11 tr.6, 9–11, 16–17, 29–32"
  }, {
    title: "K5. Sinh mã biểu thức logic – Cách 1: Biểu diễn bằng số (1/0 và nextstat)",
    body: "**Văn phạm biểu thức logic (tr.18):**\n```\nB → B or B | B and B | not B | ( B ) | id relop id | true | false\n```\n- **Thứ tự ưu tiên (cao → thấp):** `not` > `and` > `or`.\n- **Tính kết hợp:** `and` và `or` **kết hợp trái**.\n\n**Phương pháp biểu diễn hằng logic bằng số (tr.19–20):**\n- Mã hóa `true = 1` (hoặc số khác `0`), `false = 0`, rồi ước lượng `or`, `and`, `not` giống biểu thức số học.\n- Dùng biến toàn cục `nextstat` giữ **nhãn (địa chỉ) của lệnh ba địa chỉ sắp được sinh**; mỗi lần gọi `emit(...)`, lệnh được ghi ra ở địa chỉ `nextstat` rồi **`nextstat` tự động tăng thêm 1**.\n\n**Quy tắc ĐNTCP chuẩn (tr.20, đã sửa lỗi `nextstat + 2`):**\n```\nB → B₁ or B₂      { B.place := newtemp(); emit(B.place ':=' B₁.place 'or' B₂.place) }\nB → B₁ and B₂     { B.place := newtemp(); emit(B.place ':=' B₁.place 'and' B₂.place) }\nB → not B₁        { B.place := newtemp(); emit(B.place ':=' 'not' B₁.place) }\nB → id₁ relop id₂ { B.place := newtemp();\n                    emit('if' id₁.place relop id₂.place 'goto' nextstat + 3);\n                    emit(B.place ':=' '0');\n                    emit('goto' nextstat + 2);\n                    emit(B.place ':=' '1') }\nB → true          { B.place := newtemp(); emit(B.place ':=' '1') }\nB → false         { B.place := newtemp(); emit(B.place ':=' '0') }\n```\n\n**Ví dụ (tr.19).**\n1) `a or b and not c` (ưu tiên `not` → `and` → `or`): `t1 := not c`, `t2 := b and t1`, `t3 := a or t2`.\n2) `a < b` bắt đầu tại `nextstat = 100`:\n```\n100: if a < b goto 103   (nextstat=100 → 100+3 = 103; sau emit nextstat=101)\n101: t := 0              (nextstat=101; sau emit nextstat=102)\n102: goto 104            (nextstat=102 → 102+2 = 104; sau emit nextstat=103)\n103: t := 1              (nextstat=103; sau emit nextstat=104)\n104: ...\n```\n\n**Tóm tắt.** Cách mã hóa bằng số coi phép logic như phép toán ra biến tạm `0`/`1`; mỗi phép so sánh `id₁ relop id₂` sinh đúng **4 lệnh** với đích nhảy `nextstat + 3` (ở lệnh 1) và `nextstat + 2` (ở lệnh 3).\n\n**Tự kiểm tra:** `ch11-q06`, `ch11-q12`, `ch11-q20`.",
    pitfalls: [
      "**Slide tr.20 SAI công thức:** ở lệnh thứ 3 của `B → id₁ relop id₂`, slide viết `emit('goto' nextstat + 4)` nhưng chú thích cùng trang lại nêu `emit` tăng `nextstat` sau mỗi lần gọi. Lúc gọi lệnh 3 tại `102`, `nextstat + 4` cho ra `goto 106` (nhảy vọt sai!), trái với ví dụ đúng ở tr.19 là `102: goto 104`. Công thức đúng phải là **`nextstat + 2`**.",
      "Ngoài ra, hộp chú thích xanh ở tr.20 che mất vế trái hai dòng cuối (`B → true` và `B → false`).",
      "Quên lệnh `102: goto 104` sẽ khiến nhánh sai sau khi gán `t := 0` chạy tiếp xuống `t := 1` nên `t` luôn bằng `1`."
    ],
    ref: "Bài 11 tr.18–20"
  }, {
    title: "K6. Sinh mã biểu thức logic – Cách 2: Dòng điều khiển (nhảy tắt) và dạng hỗn hợp",
    body: "**Ý tưởng (tr.21, 24–25).** Khi biểu thức logic `B` nằm trong câu lệnh điều khiển (`if`, `while`), ta không cần tính biến tạm `0`/`1` mà biểu diễn giá trị đúng/sai bằng **vị trí dòng điều khiển nhảy tới**, thông qua hai **thuộc tính kế thừa**:\n- `B.true`: nhãn đích nhảy tới nếu `B` đúng.\n- `B.false`: nhãn đích nhảy tới nếu `B` sai.\n\n**Quy tắc ĐNTCP nhảy tắt chuẩn (tr.25, đã sửa 4 lỗi trên slide):**\n```\nB → B₁ or B₂      B₁.true = B.true;   B₁.false = newlabel();\n                  B₂.true = B.true;   B₂.false = B.false;\n                  B.code = B₁.code || label(B₁.false) || B₂.code\n\nB → B₁ and B₂     B₁.true = newlabel(); B₁.false = B.false;\n                  B₂.true = B.true;     B₂.false = B.false;\n                  B.code = B₁.code || label(B₁.true) || B₂.code\n\nB → not B₁        B₁.true = B.false;  B₁.false = B.true;\n                  B.code = B₁.code\n\nB → id₁ relop id₂ B.code = gen('if' id₁.place relop id₂.place 'goto' B.true)\n                        || gen('goto' B.false)\n\nB → true          B.code = gen('goto' B.true)\nB → false         B.code = gen('goto' B.false)\n```\n\n**Nhận xét quan trọng:**\n- Với `not B₁`: **không sinh thêm lệnh nào**, chỉ đảo hai nhãn kế thừa `true`/`false`.\n- Với `B₁ or B₂`: nếu `B₁` đúng → nhảy ngay tới `B.true` (**không** đánh giá `B₂`); nếu `B₁` sai → sang `label(B₁.false)` đánh giá `B₂`.\n- Với `B₁ and B₂`: nếu `B₁` sai → nhảy ngay tới `B.false` (**không** đánh giá `B₂`); nếu `B₁` đúng → sang `label(B₁.true)` đánh giá `B₂`.\n- **Biểu thức dạng hỗn hợp (tr.26):** khi điều kiện chứa biểu thức số học như `(a + b) < c`, tách hai ký hiệu không kết thúc `E` (số học) và `B` (logic): `B → E₁ relop E₂` sinh `E₁.code || E₂.code || gen('if' E₁.place relop E₂.place 'goto' B.true) || gen('goto' B.false)`.\n\n**Tóm tắt.** Kỹ thuật nhảy tắt không sinh biến tạm `0`/`1`, đánh giá lười (bỏ qua `B₂` khi `B₁` đã quyết định kết quả) và tách rõ phần số học `E` sinh trước phép so sánh `relop`.\n\n**Tự kiểm tra:** `ch11-q13`, `ch11-q21`, `ch11-q24`, `ch11-q27`.",
    pitfalls: [
      "**Slide tr.25 SAI 4 chỗ:** (1) hàng `B₁ or B₂` viết nhầm `B₂.False = newlabel()` thay vì **`B₁.false = newlabel()`**; (2) cùng hàng viết `gen(label(B.false))` thay vì **`label(B₁.false)`** (nếu đặt `B.false` ở giữa sẽ lặp vô hạn khi `B₂` sai!); (3) hàng `B₁ and B₂` viết `gen(label(B.true))` thay vì **`label(B₁.true)`**; (4) hàng `id₁ relop id₂` viết vế trái `B₁.code` thay vì **`B.code`**.",
      "Trong `(A or B) and C`, nhãn `A.true` là nhãn kiểm tra `C` (nhãn kế thừa từ vế trái của `and`), **không** phải nhãn `true` cuối cùng của cả biểu thức!",
      "Không được viết gộp `if a + b < c goto L1`: phải tính `t1 := a + b` trước rồi mới `if t1 < c goto L1`."
    ],
    ref: "Bài 11 tr.21, 24–26, 33"
  }, {
    title: "K7. ĐNTCP cho các cấu trúc lập trình (if, while, chuỗi lệnh S₁S₂)",
    body: "**Các thuộc tính của câu lệnh `S` (tr.21–23):**\n- `S.next` (**kế thừa**): nhãn lệnh ba địa chỉ đầu tiên sẽ chạy ngay sau khi `S` kết thúc.\n- `S.begin` (hay `begin`): nhãn lệnh đầu tiên của vòng lặp `while`.\n- `S.code` (**tổng hợp**): dãy mã ba địa chỉ sinh ra cho `S`.\n\n**Bảng ĐNTCP chuẩn cho các cấu trúc (tr.22–23, bổ sung `if-then` từ hình tr.22 và sửa lỗi `P → S`):**\n```\nP → S                     S.next = newlabel()\n                          P.code = S.code || label(S.next)\n\nS → assign                S.code = assign.code\n\nS → if B then S₁          B.true = newlabel();  B.false = S.next;  S₁.next = S.next\n                          S.code = B.code || label(B.true) || S₁.code\n\nS → if B then S₁ else S₂  B.true = newlabel();  B.false = newlabel()\n                          S₁.next = S₂.next = S.next\n                          S.code = B.code || label(B.true) || S₁.code\n                                || gen('goto' S.next) || label(B.false) || S₂.code\n\nS → while B do S₁         begin = newlabel();   B.true = newlabel()\n                          B.false = S.next;     S₁.next = begin\n                          S.code = label(begin) || B.code || label(B.true)\n                                || S₁.code || gen('goto' begin)\n\nS → S₁ S₂                 S₁.next = newlabel(); S₂.next = S.next\n                          S.code = S₁.code || label(S₁.next) || S₂.code\n```\n\n**Ví dụ tổng hợp lồng nhau (tr.27–35, đã sửa lỗi tr.35):**\n`while a < b do if c < d then x := y + z else x := y - z` (với `S₁.next = L0`):\n- Ở `while`: `begin = L3`, `B_while.true = L4`, `B_while.false = L0`, `S₂.next = L3`.\n- Ở `if-else` (tức `S₂`): `B_if.true = L1`, `B_if.false = L2`, `S₃.next = S₄.next = S₂.next = L3`.\n```\nL3: if a < b goto L4\n    goto L0\nL4: if c < d goto L1\n    goto L2\nL1: t1 := y + z\n    x := t1\n    goto L3\nL2: t2 := y - z\n    x := t2\n    goto L3\nL0:\n```\n\n**Tóm tắt.** Các nhãn `S.next`, `B.true`, `B.false` truyền **từ trên xuống** (kế thừa), sau đó `S.code`, `B.code`, `E.code` ghép **từ dưới lên** (tổng hợp); trong `while`, `S₁.next = begin` giúp lệnh lồng bên trong nhảy thẳng về đầu vòng lặp.\n\n**Tự kiểm tra:** `ch11-q14`, `ch11-q15`, `ch11-q22`, `ch11-q23`, `ch11-q25`.",
    pitfalls: [
      "**Slide tr.23 SAI ở `P → S`:** viết `S.code = newlabel()` thay vì **`S.next = newlabel()`** (`S.code` là dãy mã tổng hợp, không phải nhãn!). Ngoài ra có lỗi gõ `B,true` ở hàng `while`.",
      "**Slide tr.35 SAI biến tạm ở nhánh `else`:** viết `L2: t2 = y - z` rồi dòng dưới lại gán nhầm **`x = t1`** thay vì **`x = t2`**! Ngoài ra cột quy tắc bên trái tr.35 quên bọc `label(...)` quanh `S₁.begin` và `B.true`, và phần thuộc tính thiếu ghi `S₄.next = L3`.",
      "Trong `if-else`, quên `goto S.next` cuối nhánh `then` sẽ khiến chương trình chạy rơi xuyên sang nhánh `else`. Trong `while`, đặt `label(begin)` sau `B.code` sẽ làm vòng lặp không kiểm tra lại điều kiện."
    ],
    ref: "Bài 11 tr.21–23, 27–35"
  }],
  questions: [{
    id: "ch11-q01", type: "multi", level: 1, partial: true, tags: ["ma-trung-gian"],
    stem: "Theo Bài 11 (tr.3), những phát biểu nào sau đây là **lợi ích của mã trung gian** trong trình biên dịch?",
    options: [
      { id: "a", text: "Mã trung gian độc lập với kiến trúc máy đích", why: "Đúng: đây là lợi ích đầu tiên ở tr.3, giúp tái sử dụng phần đầu trình biên dịch cho nhiều máy." },
      { id: "b", text: "Việc sinh mã đích từ mã trung gian dễ dàng hơn sinh trực tiếp từ mã nguồn", why: "Đúng: mã trung gian đã hạ thấp mức trừu tượng gần với mã máy hơn." },
      { id: "c", text: "Dễ dàng thực hiện tối ưu mã trên mã trung gian", why: "Đúng: đây là lợi ích thứ ba ở tr.3 (được khai thác trực tiếp ở Bài 12)." },
      { id: "d", text: "Mã trung gian có thể thực thi trực tiếp trên mọi CPU thật mà không cần sinh mã đích hay thông dịch", why: "Mã trung gian viết cho máy trừu tượng, vẫn cần pha sinh mã đích (hoặc trình thông dịch máy ảo) để chạy." },
      { id: "e", text: "Dùng mã trung gian cho phép bỏ qua pha phân tích cú pháp và phân tích ngữ nghĩa", why: "Sinh mã trung gian nằm sau phân tích cú pháp và ngữ nghĩa, phụ thuộc trực tiếp vào cây cú pháp và bảng ký hiệu." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Ba lợi ích của mã trung gian (Bài 11 tr.3): (1) độc lập với máy, (2) sinh mã đích dễ hơn sinh từ mã nguồn, (3) dễ tối ưu mã.",
    ref: "Bài 11 tr.3"
  }, {
    id: "ch11-q02", type: "single", level: 1, tags: ["ma-trung-gian", "hau-to-ba-lan", "ma-ba-dia-chi"],
    stem: "Trong ba dạng ngôn ngữ trung gian được trình bày ở Bài 11 (tr.4), phát biểu nào ghép **đúng** đặc trưng của từng dạng?",
    options: [
      { id: "a", text: "Cây cú pháp là cây phân tích cú pháp thu gọn nhưng phức tạp; ký pháp Ba Lan sau (hậu tố) hợp với bộ nhớ stack cho biểu thức; mã ba địa chỉ là phổ biến nhất", why: "Đúng hoàn toàn theo tr.4." },
      { id: "b", text: "Ký pháp Ba Lan sau (hậu tố) là phương pháp phổ biến nhất cho mọi cấu trúc chương trình; mã ba địa chỉ chỉ dùng cho biểu thức số học", why: "Đảo ngược vai trò: hậu tố chủ yếu dùng cho biểu thức, còn mã ba địa chỉ mới là phương pháp phổ biến nhất." },
      { id: "c", text: "Cây cú pháp là dạng đơn giản nhất và không bỏ nút trong nào của cây phân tích cú pháp", why: "Cây cú pháp thu gọn có loại bỏ một số nút trong nhưng vẫn rất phức tạp." },
      { id: "d", text: "Ký pháp Ba Lan trước (tiền tố) là dạng phù hợp nhất với bộ nhớ stack được slide giới thiệu", why: "Slide nêu ký pháp Ba Lan **sau (hậu tố)**, không phải tiền tố." }
    ],
    answer: ["a"],
    explanation: "Bài 11 tr.4 nêu 3 dạng: cây cú pháp (thu gọn bằng cách bỏ một số nút trong, nhưng phức tạp), ký pháp Ba Lan sau / hậu tố (chủ yếu cho biểu thức, hợp với stack), và mã ba địa chỉ (phổ biến nhất).",
    ref: "Bài 11 tr.4"
  }, {
    id: "ch11-q03", type: "single", level: 1, tags: ["ma-ba-dia-chi"],
    stem: "Đặc điểm nào sau đây mô tả **đúng** cấu trúc của mã ba địa chỉ?",
    options: [
      { id: "a", text: "Mỗi lệnh gồm tối đa 3 địa chỉ (tên, hằng hoặc biến tạm) và có nhiều nhất một toán tử ở vế phải cộng thêm toán tử gán", why: "Đúng: mỗi lệnh chỉ thực hiện một phép toán cơ bản, biểu thức phức tạp được tách qua biến tạm." },
      { id: "b", text: "Mỗi chương trình trung gian chỉ được khai báo tối đa 3 biến", why: "Số biến của chương trình không bị giới hạn là 3; \"ba địa chỉ\" là giới hạn số địa chỉ trong **một lệnh**." },
      { id: "c", text: "Mọi lệnh ba địa chỉ đều bắt buộc phải chứa đủ đúng 3 toán hạng", why: "Chỉ là **tối đa** 3 địa chỉ: lệnh `x := y`, `x := uminus y` dùng 2 địa chỉ, `goto L` dùng 1 địa chỉ." },
      { id: "d", text: "Mỗi lệnh được phép chứa biểu thức lồng nhau nhiều phép toán miễn là chỉ dùng tối đa 3 tên biến khác nhau", why: "Sai: vế phải chỉ có **nhiều nhất một toán tử**, vd `x := y + z * y` dù có 3 tên biến vẫn không phải lệnh ba địa chỉ." }
    ],
    answer: ["a"],
    explanation: "Bài 11 tr.5: mã ba địa chỉ là dãy lệnh cho máy trừu tượng; mỗi lệnh có tối đa 3 địa chỉ và nhiều nhất 1 toán tử ở vế phải cộng thêm toán tử gán.",
    ref: "Bài 11 tr.5"
  }, {
    id: "ch11-q04", type: "table", level: 1, mode: "text", tags: ["bo-bon", "bo-ba", "bo-ba-gian-tiep"],
    stem: "Phân loại các đặc điểm cài đặt câu lệnh ba địa chỉ bằng mã ngắn: `BB4` (Bộ bốn – Quadruples), `BB3` (Bộ ba – Triples), `GT3` (Bộ ba gián tiếp – Indirect Triples).",
    corner: "Đặc điểm cài đặt",
    cols: ["Mã (BB4 / BB3 / GT3)"],
    rows: [
      "Gồm 4 trường op, arg1, arg2, result; biến tạm phải thêm vào bảng ký hiệu",
      "Chỉ có 3 trường op, arg1, arg2; dùng chỉ số (i) trỏ trực tiếp kết quả lệnh trước, rất khó tối ưu mã",
      "Tách bảng con trỏ thứ tự thực hiện khỏi bảng phép tính để dễ sắp xếp khi tối ưu mà tốn ít không gian hơn Bộ bốn",
      "Cấu trúc giống văn bản, các lệnh độc lập vị trí nên dễ đổi chỗ khi tối ưu nhưng tạo nhiều biến tạm"
    ],
    answer: { "0|0": "BB4", "1|0": "BB3", "2|0": "GT3", "3|0": "BB4" },
    explanation: "- **Bộ bốn (`BB4`):** có cột `result`, thêm biến tạm vào bảng ký hiệu, giống văn bản nên dễ tối ưu nhưng tốn không gian/thời gian khi sinh nhiều biến tạm (tr.13).\n- **Bộ ba (`BB3`):** bỏ cột `result`, tham chiếu trực tiếp bằng chỉ số `(i)`, rất khó đổi chỗ lệnh khi tối ưu (tr.14).\n- **Bộ ba gián tiếp (`GT3`):** giữ bảng con trỏ thứ tự thực hiện tách biệt khỏi bảng bộ ba nên vừa tiết kiệm không gian vừa dễ sắp xếp lại khi tối ưu (tr.15).",
    ref: "Bài 11 tr.12–15"
  }, {
    id: "ch11-q05", type: "single", level: 1, tags: ["dntcp-lenh-gan"],
    stem: "Trong định nghĩa tựa cú pháp dịch biểu thức số học sang mã ba địa chỉ (tr.9–10), cặp thuộc tính tổng hợp `E.place`, `E.code` và hàm `newtemp()` có vai trò gì?",
    answerImages: ["ch11-tr10"],
    options: [
      { id: "a", text: "`E.place` chứa địa chỉ (tên) giữ giá trị của `E`; `E.code` là dãy lệnh ba địa chỉ để đánh giá `E`; `newtemp()` sinh tên biến tạm mới (`t1, t2, ...`)", why: "Đúng hoàn toàn theo tr.9–10." },
      { id: "b", text: "`E.place` chứa dãy lệnh ba địa chỉ của `E`; `E.code` chứa địa chỉ nhãn nhảy của `E`; `newtemp()` tạo nhãn mới", why: "Đảo ngược `place` và `code`, đồng thời nhầm `newtemp()` với `newlabel()`." },
      { id: "c", text: "`E.place` là thuộc tính kế thừa truyền từ nút cha xuống; `E.code` lưu kết quả số học của `E`", why: "Cả `E.place` và `E.code` đều là thuộc tính **tổng hợp**, và `E.code` là dãy lệnh chứ không phải giá trị số." },
      { id: "d", text: "`E.place` chỉ dùng cho hằng số; `newtemp()` dùng để tra cứu biến trong bảng ký hiệu", why: "Tra cứu biến trong bảng ký hiệu là hàm `lookup()`, không phải `newtemp()`." }
    ],
    answer: ["a"],
    explanation: "Bài 11 tr.9–10: `E.place` giữ địa chỉ chứa giá trị của `E`, `E.code` là dãy câu lệnh 3 địa chỉ để ước lượng `E` (cả hai đều là thuộc tính tổng hợp), `newtemp()` trả về tên tạm mới khác nhau cho mỗi lần gọi.",
    ref: "Bài 11 tr.9–10"
  }, {
    id: "ch11-q06", type: "single", level: 1, tags: ["logic-bang-so"],
    stem: "Theo văn phạm biểu thức logic `B → B or B | B and B | not B | (B) | id relop id | true | false` (tr.18), thứ tự ưu tiên từ **cao nhất đến thấp nhất** và tính kết hợp của `and`, `or` là gì?",
    options: [
      { id: "a", text: "`not` cao nhất, tiếp theo là `and`, thấp nhất là `or`; cả `and` và `or` đều kết hợp trái", why: "Đúng theo tr.18." },
      { id: "b", text: "`not` cao nhất, còn `and` và `or` có cùng độ ưu tiên và kết hợp trái", why: "Sai: `and` có độ ưu tiên cao hơn `or` (nên `a or b and not c` hiểu là `a or (b and (not c))`)." },
      { id: "c", text: "`or` cao nhất, tiếp theo là `and`, thấp nhất là `not`; cả `and` và `or` kết hợp phải", why: "Ngược hoàn toàn cả thứ tự ưu tiên lẫn tính kết hợp." },
      { id: "d", text: "`not` cao nhất, tiếp theo là `and`, thấp nhất là `or`; `and` và `or` kết hợp phải", why: "Slide tr.18 quy định rõ `or` và `and` kết hợp **trái**." }
    ],
    answer: ["a"],
    explanation: "Bài 11 tr.18: `or` có độ ưu tiên thấp nhất, tiếp theo là `and`, cao nhất là `not`; `or` và `and` kết hợp trái.",
    ref: "Bài 11 tr.18"
  }, {
    id: "ch11-q07", type: "single", level: 2, tags: ["ma-ba-dia-chi"],
    stem: "Bài 11 (tr.5) nêu: các địa chỉ `x, y, z` trong lệnh ba địa chỉ thường được thực hiện là **con trỏ tới lối vào của nó trong bảng ký hiệu** (thay vì chỉ lưu chuỗi ký tự tên biến). Lý do chính là gì?",
    options: [
      { id: "a", text: "Để các pha sinh mã trung gian, tối ưu mã và sinh mã đích truy xuất trực tiếp thông tin khai báo (kiểu, phạm vi, địa chỉ lưu trữ) và tránh nhập nhằng giữa các biến trùng tên khác phạm vi", why: "Đúng: `lookup(id.name)` ở tr.16–17 trả về con trỏ `p` tới đúng lối vào theo luật phạm vi gần nhất." },
      { id: "b", text: "Vì ngôn ngữ trung gian không cho phép lưu tên biến dài quá 3 ký tự", why: "Không liên quan: độ dài tên biến là giới hạn từ vựng, không phải lý do dùng con trỏ bảng ký hiệu." },
      { id: "c", text: "Vì mọi lệnh ba địa chỉ đều chạy trực tiếp trên bảng ký hiệu mà không cần bộ nhớ stack hay thanh ghi", why: "Bảng ký hiệu chỉ tồn tại ở thời gian dịch (compile-time), không thay thế bộ nhớ thực thi." },
      { id: "d", text: "Để bộ phân tích từ vựng có thể bỏ qua bước nhận diện định danh `TK_IDENT`", why: "Scanner vẫn phải nhận diện `TK_IDENT` để cung cấp `id.name` cho bước tra bảng." }
    ],
    answer: ["a"],
    explanation: "Khi địa chỉ trong lệnh ba địa chỉ là con trỏ vào bảng ký hiệu (tr.5, tr.16–17), trình biên dịch biết chính xác biến thuộc phạm vi nào, kiểu dữ liệu gì và kích thước bao nhiêu cho các pha tối ưu và sinh mã đích sau đó.",
    ref: "Bài 11 tr.5, 16–17"
  }, {
    id: "ch11-q08", type: "multi", level: 2, partial: true, tags: ["tap-lenh-3ac"],
    stem: "Dựa vào tập 7 nhóm lệnh ba địa chỉ điển hình (tr.5, 7–8), chọn **tất cả** các câu lệnh **hợp lệ** là một lệnh ba địa chỉ đơn lẻ.",
    options: [
      { id: "a", text: "`t1 := uminus c`", why: "Đúng: thuộc nhóm 2 — lệnh gán với phép toán 1 ngôi `x := op y`." },
      { id: "b", text: "`if a < b goto L1`", why: "Đúng: thuộc nhóm 5 — lệnh nhảy có điều kiện." },
      { id: "c", text: "`x[i] := y`", why: "Đúng: thuộc nhóm 7 — lệnh gán có chỉ số mảng." },
      { id: "d", text: "`param x1`", why: "Đúng: thuộc nhóm 6 — truyền tham số trước lệnh `call p, n`." },
      { id: "e", text: "`t1 := a + b * c`", why: "Không hợp lệ: vế phải có tới 2 toán tử (`+` và `*`), vi phạm quy tắc tối đa 1 toán tử vế phải." },
      { id: "f", text: "`a[i] := b[j]`", why: "Không hợp lệ: gộp đồng thời đọc mảng `b[j]` và ghi mảng `a[i]` (4 địa chỉ `a, i, b, j`); phải tách thành `t1 := b[j]` rồi `a[i] := t1`." },
      { id: "g", text: "`call p(x, y)`", why: "Không hợp lệ: phải tách thành `param x`, `param y` rồi `call p, 2`." }
    ],
    answer: ["a", "b", "c", "d"],
    explanation: "Bốn lệnh `t1 := uminus c`, `if a < b goto L1`, `x[i] := y`, `param x1` lần lượt thuộc các nhóm 2, 5, 7, 6 trong tập lệnh tr.7–8. Ba lệnh còn lại đều vượt quá giới hạn tối đa 1 toán tử / 3 địa chỉ hoặc sai khuôn dạng `param`/`call p, n`.",
    ref: "Bài 11 tr.5, 7–8"
  }, {
    id: "ch11-q09", type: "single", level: 2, tags: ["dntcp-lenh-gan"],
    stem: "Xét ví dụ trong slide `a := b * (c + d)` dịch theo bảng ĐNTCP tr.10–11. Tại nút lá ứng với sản xuất `F → id` (với `id` là `b`), giá trị của `F.place` và `F.code` là gì, và có gọi `newtemp()` không?",
    lookup: ["ch11-tr10"],
    options: [
      { id: "a", text: "`F.place = b`, `F.code = \"\"` (rỗng), và **không** gọi `newtemp()`", why: "Đúng: theo hàng cuối bảng tr.10, `F → id` chỉ lấy sẵn `id.place` và không sinh lệnh nào." },
      { id: "b", text: "`F.place = t1`, `F.code = \"t1 := b\"`, gọi `newtemp()` một lần", why: "Sai: sinh biến tạm thừa cho nút lá; bảng tr.10 chỉ gọi `newtemp()` ở phép toán `+`, `*`." },
      { id: "c", text: "`F.place = b`, `F.code = \"b\"`, không gọi `newtemp()`", why: "`F.code` là dãy câu lệnh ba địa chỉ (rỗng `\"\"`), không chứa tên biến đứng lẻ." },
      { id: "d", text: "`F.place = \"\"`, `F.code = \"b\"`, gọi `newtemp()` ở nút `T` phía trên", why: "Sai hoàn toàn vai trò `place` và `code`." }
    ],
    answer: ["a"],
    explanation: "Theo tr.10 (và bước tương tự ở tr.30): với `F → id`, quy tắc là `{F.place = id.place; F.code = \"\"}`. Biến `b` đã có sẵn địa chỉ nên không cần tạo biến tạm hay phát sinh lệnh sao chép thừa.",
    ref: "Bài 11 tr.10–11, 30"
  }, {
    id: "ch11-q10", type: "single", level: 2, tags: ["bo-bon", "bo-ba"],
    stem: "Đối chiếu biểu diễn **Bộ bốn** (tr.13) và **Bộ ba** (tr.14) cho cùng đoạn mã `t1 := y * z; t2 := x + t1; a := t2`:\n```\nBộ bốn: (0) *, y, z, t1   | (1) +, x, t1, t2  | (2) :=, t2, _, a\nBộ ba : (0) *, y, z       | (1) +, x, (0)     | (2) :=, a, (1)\n```\nKý hiệu `(1)` trong dòng `(2)` của Bộ ba mang ý nghĩa gì và điều đó ảnh hưởng thế nào đến tối ưu mã?",
    options: [
      { id: "a", text: "`(1)` là con trỏ tới kết quả của bộ ba thứ `(1)` (tức `x + (0)`); vì tham chiếu theo vị trí dòng nên khi đổi chỗ hoặc xóa lệnh ở pha tối ưu phải cập nhật lại mọi bộ ba liên quan", why: "Đúng hoàn toàn theo tr.14." },
      { id: "b", text: "`(1)` là hằng số nguyên `1` được gán cho biến `a`; Bộ ba tối ưu dễ hơn Bộ bốn vì ít cột hơn", why: "Nhầm con trỏ lệnh `(1)` thành hằng `1`, và nhận xét ngược về độ dễ tối ưu." },
      { id: "c", text: "`(1)` là chỉ số lối vào của biến `t2` trong bảng ký hiệu; nên Bộ ba vẫn phải thêm `t1, t2` vào bảng ký hiệu", why: "Ngược với tr.14: Bộ ba **không** thêm biến tạm vào bảng ký hiệu." },
      { id: "d", text: "`(1)` là đích gán còn `a` là giá trị nguồn; chỉ Bộ bốn mới bị khó khi đổi chỗ lệnh", why: "Trong Bộ ba `(:=, a, (1))`, `arg1 = a` là đích gán, `arg2 = (1)` là kết quả dòng `(1)`; và Bộ bốn mới là dạng dễ đổi chỗ lệnh." }
    ],
    answer: ["a"],
    explanation: "Ở Bộ ba (tr.14), thay vì tạo biến tạm `t2` trong bảng ký hiệu, dòng `(2)` dùng trực tiếp con trỏ `(1)` trỏ tới dòng `(1)`. Hệ quả là khi tối ưu mã (di chuyển/xóa lệnh), chỉ số lệnh dịch chuyển kéo theo phải sửa toàn bộ các tham chiếu `(i)`.",
    ref: "Bài 11 tr.13–14"
  }, {
    id: "ch11-q11", type: "single", level: 2, tags: ["bo-ba-gian-tiep"],
    stem: "Quan sát bảng **Bộ ba gián tiếp** ở Bài 11 (tr.15):\n```\nBảng con trỏ: (0)→(14), (1)→(15), (2)→(16), (3)→(17), (4)→(18), (5)→(19)\nBảng bộ ba  : (14) uminus c      | (15) *  b    (14)\n              (16) uminus c      | (17) *  b    (16)\n              (18) +   (15) (17) | (19) := a    (18)\n```\nLệnh nguồn tương ứng với bảng trên là gì, và lợi ích chính của bảng con trỏ `(0)..(5)` là gì?",
    options: [
      { id: "a", text: "Lệnh nguồn là `a := b * (-c) + b * (-c)`; khi tối ưu mã có thể sắp xếp lại hoặc bỏ qua phép tính trùng bằng cách sửa bảng con trỏ mà không làm xáo trộn chỉ số các bộ ba còn lại", why: "Đúng: `(14)–(15)` tính `b * (-c)`, `(16)–(17)` lặp lại `b * (-c)`, `(18)` cộng hai kết quả và `(19)` gán vào `a`." },
      { id: "b", text: "Lệnh nguồn là `a := (-b) * c + (-b) * c`; bảng con trỏ dùng để lưu giá trị số thực thi của biến `a, b, c`", why: "`(14) uminus c` đảo dấu `c`, không phải `b`; bảng con trỏ lưu thứ tự lệnh, không lưu giá trị biến." },
      { id: "c", text: "Lệnh nguồn là `a := b * (-c) * b * (-c)`; bảng con trỏ giúp bỏ hoàn toàn phép toán `uminus`", why: "Dòng `(18)` là phép cộng `+`, không phải phép nhân `*`." },
      { id: "d", text: "Lệnh nguồn là `a := (b - c) + (b - c)`; bảng con trỏ tốn nhiều bộ nhớ hơn Bộ bốn ở mọi trường hợp", why: "`uminus c` nhân với `b` là `b * (-c)`, không phải `b - c`; slide tr.15 nêu bộ ba gián tiếp cần ít không gian hơn bộ bốn." }
    ],
    answer: ["a"],
    explanation: "Truy vết từng bộ ba: `(14) = -c`, `(15) = b * (-c)`, `(16) = -c`, `(17) = b * (-c)`, `(18) = (15) + (17)`, `(19): a := (18)` → `a := b * (-c) + b * (-c)`. Nhờ tách bảng con trỏ `(0)..(5)` khỏi bảng bộ ba `(14)..(19)`, bộ tối ưu có thể đổi thứ tự hoặc loại bỏ bước thừa dễ dàng (vd sửa `(18)` dùng `(15), (15)` và rút gọn bảng con trỏ còn `(14), (15), (18), (19)`).",
    ref: "Bài 11 tr.15"
  }, {
    id: "ch11-q12", type: "single", level: 2, tags: ["logic-bang-so", "nextstat"],
    stem: "Xét ví dụ `a < b` theo phương pháp biểu diễn logic bằng số (tr.19–20) bắt đầu tại `nextstat = 100`, biết mỗi lần gọi `emit(...)` sẽ ghi lệnh ở địa chỉ `nextstat` hiện tại rồi **tăng `nextstat` thêm 1**:\n```\n100: if a < b goto 103\n101: t := 0\n102: goto 104\n103: t := 1\n104:\n```\nỞ câu lệnh thứ 3 (tại thời điểm `nextstat = 102`), lời gọi `emit('goto' ...)` phải truyền biểu thức đích nhảy nào để sinh đúng `102: goto 104`?",
    answerImages: ["ch11-tr20"],
    options: [
      { id: "a", text: "`nextstat + 2` (lúc đó `nextstat = 102` nên `102 + 2 = 104`)", why: "Đúng: lệnh 1 dùng `100 + 3 = 103`, sau hai lệnh `emit` đầu thì `nextstat` đã tăng thành `102`, nên cần `nextstat + 2` để nhảy tới `104`." },
      { id: "b", text: "`nextstat + 4` (như ghi trong bảng tr.20)", why: "Đây là lỗi trong slide tr.20: vì `nextstat` đã tăng lên `102` sau hai lệnh trước, `102 + 4` sẽ cho `goto 106` (nhảy sai quá 2 lệnh!)." },
      { id: "c", text: "`nextstat + 3`", why: "`102 + 3 = 105`, nhảy quá mất lệnh `104`." },
      { id: "d", text: "`nextstat + 1`", why: "`102 + 1 = 103`, nhảy thẳng vào `103: t := 1` khiến `t` luôn bị ghi đè thành `1`!" }
    ],
    answer: ["a"],
    explanation: "Khi bắt đầu ở `100`: lệnh 1 (`nextstat = 100`) sinh `if a < b goto 103` (`nextstat + 3`), rồi `nextstat` thành `101`; lệnh 2 (`101`) sinh `t := 0`, rồi `nextstat` thành `102`; lệnh 3 (`102`) muốn sinh `goto 104` phải dùng **`nextstat + 2`** (không phải `nextstat + 4` như lỗi in ở tr.20).",
    ref: "Bài 11 tr.19–20"
  }, {
    id: "ch11-q13", type: "single", level: 2, tags: ["nhay-tat"],
    stem: "Trong kỹ thuật dịch biểu thức logic bằng dòng điều khiển / nhảy tắt (tr.25), sản xuất `B → not B₁` có quy tắc ngữ nghĩa `B₁.true = B.false; B₁.false = B.true; B.code = B₁.code`. Vì sao không cần sinh thêm lệnh `not` hay lệnh nhảy nào?",
    options: [
      { id: "a", text: "Vì `not B₁` đúng khi và chỉ khi `B₁` sai (và ngược lại), nên chỉ cần hoán đổi hai nhãn đích kế thừa truyền xuống `B₁` là dòng điều khiển tự động đi đúng nhánh", why: "Đúng: toàn bộ phép phủ định được thực hiện ở thời gian dịch bằng cách đảo hai nhãn `true`/`false`." },
      { id: "b", text: "Vì mã ba địa chỉ không có toán tử 1 ngôi `not`", why: "Sai: cách mã hóa bằng số ở tr.19–20 vẫn có lệnh `t1 := not c`." },
      { id: "c", text: "Vì trong các cấu trúc `if` và `while` luôn bỏ qua toán tử `not`", why: "Sai hoàn toàn: bỏ qua `not` sẽ đảo ngược ngữ nghĩa chương trình." },
      { id: "d", text: "Vì `B₁.true` và `B₁.false` luôn bằng nhau nên không cần đổi nhãn", why: "`B.true` và `B.false` là hai đích khác nhau; nếu bằng nhau thì điều kiện trở nên vô nghĩa." }
    ],
    answer: ["a"],
    explanation: "Đây là ưu điểm nổi bật của dịch nhảy tắt: `not B₁` không tốn bất kỳ lệnh chạy (runtime) nào — chỉ cần đảo hai nhãn kế thừa `B₁.true = B.false` và `B₁.false = B.true`.",
    ref: "Bài 11 tr.25"
  }, {
    id: "ch11-q14", type: "single", level: 2, tags: ["sinh-ma-if-while"],
    stem: "Trong sơ đồ dòng điều khiển và ĐNTCP của `S → if B then S₁ else S₂` (tr.22–23):\n```\nS.code = B.code || label(B.true) || S₁.code || gen('goto' S.next) || label(B.false) || S₂.code\n```\nNếu **bỏ quên** lệnh `gen('goto' S.next)` ở giữa `S₁.code` và `label(B.false)`, điều gì sẽ xảy ra khi chạy chương trình với điều kiện `B` đúng?",
    images: ["ch11-ifelse"],
    options: [
      { id: "a", text: "Sau khi thực hiện xong nhánh `then` (`S₁`), chương trình tiếp tục chạy rơi xuyên xuống thực hiện luôn cả nhánh `else` (`S₂`)", why: "Đúng: vì `label(B.false)` chỉ là nhãn đánh dấu vị trí, không chặn luồng chạy tuần tự từ `S₁` sang `S₂`." },
      { id: "b", text: "Chương trình nhảy ngược lại đầu `B.code` tạo thành vòng lặp vô hạn", why: "Không có lệnh nhảy ngược nào ở đây." },
      { id: "c", text: "Nhánh `then` (`S₁`) sẽ bị bỏ qua hoàn toàn và chỉ chạy `S₂`", why: "Khi `B` đúng, `B.code` vẫn nhảy tới `label(B.true)` nên `S₁` vẫn chạy trước, rồi mới rơi sang `S₂`." },
      { id: "d", text: "Không ảnh hưởng gì vì kết thúc `S₁.code` trình biên dịch tự dừng tại `label(B.false)`", why: "Mã ba địa chỉ thực thi tuần tự qua nhãn nếu không có lệnh `goto`." }
    ],
    answer: ["a"],
    explanation: "Nhãn `B.false:` không làm dừng hay rẽ luồng điều khiển; lệnh `goto S.next` cuối nhánh `then` là bắt buộc để bỏ qua `S₂.code` sau khi `S₁` chạy xong.",
    ref: "Bài 11 tr.22–23, 34"
  }, {
    id: "ch11-q15", type: "single", level: 2, tags: ["sinh-ma-if-while"],
    stem: "Trong ví dụ lồng nhau ở slide (tr.27, 34–35):\n```\nwhile a < b do\n  if c < d then x := y + z else x := y - z\n```\nBiết nhãn đầu vòng `while` là `L3` (`S₁.begin = L3`). Vì sao lệnh `goto` ở cuối nhánh `then` (`L1`) của `if-else` nhảy thẳng về **`L3`** mà không nhảy tới một nhãn mới ngay sau lệnh `if`?",
    lookup: ["ch11-tr23"],
    options: [
      { id: "a", text: "Vì quy tắc `S₁ → while B do S₂` đặt `S₂.next = S₁.begin = L3`, rồi `S₂ → if B then S₃ else S₄` truyền tiếp `S₃.next = S₄.next = S₂.next = L3`", why: "Đúng: thuộc tính kế thừa `.next` của thân vòng lặp chính là nhãn đầu vòng `while` `L3`." },
      { id: "b", text: "Vì lệnh `if-else` luôn luôn nhảy về nhãn nhỏ nhất trong chương trình", why: "Sai: nhãn đích của `if-else` phụ thuộc vào `S.next` được nút cha truyền xuống." },
      { id: "c", text: "Vì nhãn `L3` là `S₁.next` (nhãn thoát ra khỏi vòng lặp `while`)", why: "Nhầm `S₁.begin` (`L3`) với `S₁.next` (`L0`)." },
      { id: "d", text: "Vì nhánh `else` không có lệnh `goto L3` nên nhánh `then` phải nhảy về `L3` hộ cả hai nhánh", why: "Sau nhánh `else` vẫn có `goto L3` do chính quy tắc `while` sinh ra ở cuối `S₁.code`." }
    ],
    answer: ["a"],
    explanation: "Cơ chế truyền thuộc tính kế thừa từ trên xuống (tr.23, 34–35): `while` gán `S₂.next = begin = L3` ⇒ lệnh `if` bên trong nhận `S₂.next = L3`, nên lệnh `gen('goto' S₂.next)` cuối nhánh `then` nhảy thẳng về `L3` mà không sinh nhãn trung gian thừa.",
    ref: "Bài 11 tr.23, 34–35"
  }, {
    id: "ch11-q16", type: "order", level: 3, tags: ["dntcp-lenh-gan", "ma-ba-dia-chi"],
    stem: "Sắp xếp 5 lệnh mã ba địa chỉ sinh ra cho lệnh gán `x := -a * (b + c) - d` theo đúng thứ tự thực hiện từ trái sang phải của cây cú pháp (ưu tiên: ngoặc, đảo dấu 1 ngôi `uminus`, nhân `*`, trừ `-`).",
    items: [
      { id: "i1", text: "`t1 := uminus a`" },
      { id: "i2", text: "`t2 := b + c`" },
      { id: "i3", text: "`t3 := t1 * t2`" },
      { id: "i4", text: "`t4 := t3 - d`" },
      { id: "i5", text: "`x := t4`" }
    ],
    answerOrder: ["i1", "i2", "i3", "i4", "i5"],
    explanation: "Cây cú pháp của `-a * (b + c) - d` là `(((-a) * (b + c)) - d)`:\n1. Tính toán hạng trái của `*`: `t1 := uminus a`.\n2. Tính toán hạng phải của `*` (trong ngoặc): `t2 := b + c`.\n3. Nhân hai kết quả: `t3 := t1 * t2`.\n4. Trừ `d`: `t4 := t3 - d`.\n5. Gán cho đích: `x := t4`.",
    ref: "Bài 11 tr.6, 10–11, 16"
  }, {
    id: "ch11-q17", type: "single", level: 3, tags: ["tap-lenh-3ac"],
    stem: "Dãy lệnh ba địa chỉ nào dưới đây dịch **đúng** câu lệnh `a[i] := f(x, y + 1)` theo tập mã lệnh chuẩn ở Bài 11 (tr.7–8)?",
    lookup: ["ch11-lenh-1", "ch11-lenh-2"],
    options: [
      { id: "a", text: "`t1 := y + 1` · `param x` · `param t1` · `t2 := call f, 2` · `a[i] := t2`", why: "Đúng: biểu thức đối số `y + 1` được tính ra biến tạm `t1`, truyền đủ 2 tham số theo thứ tự `x` rồi `t1`, gọi `call f, 2` nhận kết quả vào `t2`, rồi ghi vào `a[i]`." },
      { id: "b", text: "`param x` · `param y + 1` · `t1 := call f, 2` · `a[i] := t1`", why: "Sai: `param y + 1` chứa phép toán cộng, vi phạm quy tắc đối số của `param` phải là một địa chỉ đơn." },
      { id: "c", text: "`t1 := y + 1` · `param t1` · `param x` · `t2 := call f, 2` · `a[i] := t2`", why: "Sai thứ tự tham số: theo tr.8, `param x₁`, `param x₂`, …, `param xₙ` liệt kê từ tham số thứ nhất đến thứ `n`." },
      { id: "d", text: "`t1 := y + 1` · `param x` · `param t1` · `a[i] := call f, 2`", why: "Sai: gộp đồng thời lời gọi hàm `call f, 2` và gán mảng có chỉ số `a[i] := ...` trong cùng một lệnh." }
    ],
    answer: ["a"],
    explanation: "Theo tr.7–8: (1) tính biểu thức đối số `t1 := y + 1`; (2) phát lần lượt `param x`, `param t1`; (3) gọi hàm 2 tham số `t2 := call f, 2`; (4) gán vào phần tử mảng `a[i] := t2`.",
    ref: "Bài 11 tr.7–8"
  }, {
    id: "ch11-q18", type: "table", level: 3, mode: "text", tags: ["bo-bon", "bo-ba"],
    stem: "Cho lệnh gán `x := (a - b) * -c` được dịch thành 4 lệnh ba địa chỉ theo thứ tự `(0)` đến `(3)` như cột đầu bảng dưới. Điền các ô còn trống cho cột `result` của **Bộ bốn** và hai cột `arg1`, `arg2` của **Bộ ba** (dùng đúng tên biến `x`, `t1` hoặc chỉ số `(0)`, `(1)`, `(2)` không dấu cách).",
    corner: "Lệnh ba địa chỉ",
    cols: ["Bộ bốn: result", "Bộ ba: arg1", "Bộ ba: arg2"],
    rows: [
      "(0) t1 := a - b",
      "(1) t2 := uminus c",
      "(2) t3 := t1 * t2",
      "(3) x := t3"
    ],
    given: {
      "0|1": "`a`", "0|2": "`b`",
      "1|0": "`t2`", "1|1": "`c`", "1|2": "—",
      "2|0": "`t3`"
    },
    answer: {
      "0|0": "t1",
      "2|1": "(0)", "2|2": "(1)",
      "3|0": "x", "3|1": "x", "3|2": "(2)"
    },
    explanation: "- Dòng `(0)`: Bộ bốn `(-, a, b, t1)` có `result = t1`; Bộ ba `(-, a, b)`.\n- Dòng `(1)`: Bộ bốn `(uminus, c, _, t2)`; Bộ ba `(uminus, c, _)`.\n- Dòng `(2)`: Bộ bốn `(*, t1, t2, t3)`; Bộ ba `(*, (0), (1))` vì `t1` là kết quả dòng `(0)` và `t2` là kết quả dòng `(1)`.\n- Dòng `(3)`: Bộ bốn `(:=, t3, _, x)` có `result = x`; Bộ ba `(:=, x, (2))` đặt đích gán `x` ở `arg1` và con trỏ `(2)` ở `arg2`.",
    ref: "Bài 11 tr.13–14"
  }, {
    id: "ch11-q19", type: "cloze", level: 3, tags: ["dntcp-lenh-gan"],
    stem: "Hoàn thành các quy tắc ngữ nghĩa trong ĐNTCP dùng `lookup` và `emit` (tr.16–17) để sinh mã ba địa chỉ cho lệnh gán `S → id := E` và phép cộng `E → E₁ + E₂`.",
    answerImages: ["ch11-tr16"],
    code: `S → id := E   { p := {{b1}}(id.name);
                if p <> {{b2}} then emit(p ':=' E.place)
                else error }

E → E₁ + E₂   { E.place := {{b3}}();
                {{b4}}(E.place ':=' E₁.place '+' E₂.place) }`,
    blanks: [
      { id: "b1", choices: ["lookup", "newtemp", "newlabel"], answer: "lookup" },
      { id: "b2", choices: ["nil", "0", "E.place"], answer: "nil" },
      { id: "b3", choices: ["newtemp", "lookup", "newlabel"], answer: "newtemp" },
      { id: "b4", choices: ["emit", "lookup", "label"], answer: "emit" }
    ],
    explanation: "- `[1] lookup`: tìm tên `id.name` trong bảng ký hiệu theo luật phạm vi gần nhất (tr.16–17).\n- `[2] nil`: nếu `p <> nil` (định danh đã được khai báo) mới sinh lệnh gán, ngược lại báo lỗi.\n- `[3] newtemp`: phép cộng cần sinh biến tạm mới giữ giá trị của `E`.\n- `[4] emit`: ghi câu lệnh ba địa chỉ trực tiếp ra tệp đầu ra thay vì ghép chuỗi `E.code`.",
    ref: "Bài 11 tr.16–17"
  }, {
    id: "ch11-q20", type: "single", level: 3, tags: ["logic-bang-so", "nextstat"],
    stem: "Dịch biểu thức logic `not (x >= y) and z < w` theo phương pháp **biểu diễn bằng số (`1`/`0`)** (tr.19–20, áp dụng công thức chuẩn `nextstat + 2`), đánh số lệnh từ `nextstat = 100` và duyệt vế trái trước vế phải. Kết quả nào sau đây **đúng**?",
    lookup: ["ch11-tr20"],
    options: [
      { id: "a", text: "Sinh 10 lệnh (từ `100` đến `109`); lệnh `104` là `t2 := not t1` và lệnh `107` là `goto 109`", why: "Đúng: `x >= y` chiếm `100..103` (vào `t1`), `104: t2 := not t1`, `z < w` chiếm `105..108` (vào `t3`, trong đó `107: goto 109`), `109: t4 := t2 and t3`." },
      { id: "b", text: "Sinh 10 lệnh (từ `100` đến `109`); lệnh `104` là `t2 := not t1` và lệnh `107` là `goto 111`", why: "Dùng nhầm công thức lỗi `nextstat + 4` ở tr.20 (`107 + 4 = 111`, nhảy quá cả lệnh `109`)." },
      { id: "c", text: "Sinh 8 lệnh (từ `100` đến `107`); `not` không sinh lệnh vì chỉ đảo nhãn", why: "Nhầm sang phương pháp nhảy tắt: trong phương pháp biểu diễn bằng số, `not` sinh lệnh `t2 := not t1` và `and` sinh `t4 := t2 and t3`." },
      { id: "d", text: "Sinh 10 lệnh; tính `z < w` rồi `and` với `(x >= y)` trước, sau cùng mới `t4 := not t3`", why: "Sai thứ tự ưu tiên: `not` có độ ưu tiên cao hơn `and`, và ngoặc bao quanh `x >= y` nên `not (x >= y)` tính trước `and`." }
    ],
    answer: ["a"],
    explanation: "Toàn bộ 10 lệnh sinh ra từ `100`:\n```\n100: if x >= y goto 103\n101: t1 := 0\n102: goto 104\n103: t1 := 1\n104: t2 := not t1\n105: if z < w goto 108\n106: t3 := 0\n107: goto 109\n108: t3 := 1\n109: t4 := t2 and t3\n110:\n```",
    ref: "Bài 11 tr.18–20"
  }, {
    id: "ch11-q21", type: "single", level: 3, tags: ["nhay-tat"],
    stem: "Dịch biểu thức logic `B = (p = q or r < s) and not (u > v)` bằng kỹ thuật **nhảy tắt** (tr.24–25) với nhãn kế thừa `B.true = L_T`, `B.false = L_F` (dùng thêm hai nhãn mới `L1` cho vế phải của `and` và `L2` cho vế phải của `or`). Đoạn mã ba địa chỉ nào **đúng**?",
    lookup: ["ch11-tr23", "ch11-tr25"],
    options: [
      { id: "a", text: "`if p = q goto L1` · `goto L2` · `L2: if r < s goto L1` · `goto L_F` · `L1: if u > v goto L_F` · `goto L_T`", why: "Đúng: `(p = q or r < s)` có `.true = L1` (sang kiểm tra vế hai của `and`), `.false = L_F`; `not (u > v)` đảo nhãn nên `u > v` có `.true = L_F`, `.false = L_T`." },
      { id: "b", text: "`if p = q goto L_T` · `goto L2` · `L2: if r < s goto L1` · `goto L_F` · `L1: if u > v goto L_F` · `goto L_T`", why: "Bẫy kinh điển: nếu `p = q` đúng mà nhảy thẳng tới `L_T` thì bỏ qua điều kiện `and not (u > v)`! Ví dụ `p = q` đúng nhưng `u > v` cũng đúng thì cả biểu thức phải sai." },
      { id: "c", text: "`if p = q goto L1` · `goto L_F` · `L2: if r < s goto L1` · `goto L_F` · `L1: if u > v goto L_F` · `goto L_T`", why: "Sai ở phép `or`: khi `p = q` sai vẫn còn nhánh `r < s`, phải nhảy sang `L2` chứ không thoát ngay tới `L_F`." },
      { id: "d", text: "`if p = q goto L1` · `goto L2` · `L2: if r < s goto L1` · `goto L_F` · `L1: if u > v goto L_T` · `goto L_F`", why: "Quên đảo nhãn cho `not (u > v)`: đoạn này dịch thành `u > v` thay vì `not (u > v)`." }
    ],
    answer: ["a"],
    explanation: "Truyền nhãn từ gốc `B = B₁ and B₂` (`B.true = L_T`, `B.false = L_F`):\n- `B₁ = (p = q or r < s)` nhận `B₁.true = L1`, `B₁.false = L_F`.\n  - `p = q` nhận `.true = B₁.true = L1`, `.false = L2`.\n  - `r < s` nhận `.true = B₁.true = L1`, `.false = B₁.false = L_F`.\n- `B₂ = not (u > v)` nhận `B₂.true = L_T`, `B₂.false = L_F` ⇒ `u > v` đảo nhãn thành `.true = L_F`, `.false = L_T`.",
    ref: "Bài 11 tr.18, 24–25"
  }, {
    id: "ch11-q22", type: "table", level: 3, mode: "text", tags: ["sinh-ma-if-while", "nhay-tat"],
    stem: "Xét câu lệnh `S` dạng `while (a < b or c < d) do x := x + 1`, đặt `B₁` là `a < b`, `B₂` là `c < d`, `S₁` là `x := x + 1`. Biết:\n- `S.next = L_next`\n- Nhãn đầu vòng lặp `S.begin = L1`\n- Nhãn đầu thân vòng lặp `B.true = L2`\n- Nhãn mới tạo cho nhánh sai của `B₁` trong `B₁ or B₂` là `L3`\n\nĐiền các thuộc tính nhãn kế thừa vào ô trống (viết chính xác `L1`, `L2`, `L3` hoặc `L_next`).",
    lookup: ["ch11-tr23", "ch11-tr25"],
    corner: "Nút trên cây",
    cols: ["Nhãn .true", "Nhãn .false", "Nhãn .next"],
    rows: [
      "B₁ (a < b)",
      "B₂ (c < d)",
      "S₁ (x := x + 1)"
    ],
    given: {
      "0|2": "—",
      "1|2": "—",
      "2|0": "—",
      "2|1": "—"
    },
    answer: {
      "0|0": "L2", "0|1": "L3",
      "1|0": "L2", "1|1": "L_next",
      "2|2": "L1"
    },
    explanation: "- Ở nút `while`: `begin = L1`, `B.true = L2`, `B.false = S.next = L_next`, và **`S₁.next = begin = L1`**.\n- Ở nút `B → B₁ or B₂` (nhận `B.true = L2`, `B.false = L_next`):\n  - `B₁.true = B.true = L2`, `B₁.false = newlabel() = L3`.\n  - `B₂.true = B.true = L2`, `B₂.false = B.false = L_next`.",
    ref: "Bài 11 tr.23, 25"
  }, {
    id: "ch11-q23", type: "cloze", level: 3, tags: ["sinh-ma-if-while", "nhay-tat"],
    stem: "Hoàn thành đoạn mã ba địa chỉ sinh theo ĐNTCP (tr.23, 25) cho vòng lặp `while (x < n and a > 0) do x := x + 1` (biết `L1` là đầu vòng lặp, `L2` là nhãn kiểm tra `a > 0`, `L3` là thân vòng lặp, `L4` là nhãn sau vòng lặp).",
    lookup: ["ch11-tr23", "ch11-tr25"],
    code: `L1: if x < n goto {{b1}}
    goto {{b2}}
L2: if {{b3}} goto L3
    goto L4
L3: t1 := x + 1
    x := t1
    {{b4}}
L4:`,
    blanks: [
      { id: "b1", choices: ["L2", "L3", "L4"], answer: "L2" },
      { id: "b2", choices: ["L4", "L2", "L1"], answer: "L4" },
      { id: "b3", choices: ["a > 0", "a <= 0", "x >= n"], answer: "a > 0" },
      { id: "b4", choices: ["goto L1", "goto L3", "goto L4"], answer: "goto L1" }
    ],
    explanation: "- `[1] L2`: vì là phép `and`, khi `x < n` đúng phải sang `L2` kiểm tra tiếp `a > 0` (chưa được nhảy thẳng vào thân `L3`).\n- `[2] L4`: khi `x < n` sai, nhảy tắt ngay ra ngoài vòng lặp `L4`.\n- `[3] a > 0`: điều kiện thứ hai thỏa thì vào thân `L3`.\n- `[4] goto L1`: cuối thân `while` phải quay về đầu vòng lặp `L1` để kiểm tra lại điều kiện (`goto L3` sẽ lặp vô hạn không kiểm tra điều kiện; `goto L4` thoát ngay sau 1 lượt).",
    ref: "Bài 11 tr.22–25"
  }, {
    id: "ch11-q24", type: "order", level: 3, tags: ["nhay-tat", "sinh-ma-if-while"],
    stem: "Sắp xếp 7 bước mã ba địa chỉ cho lệnh điều kiện có **biểu thức hỗn hợp số học – quan hệ** (tr.26):\n```\nif a + b * 2 <= c - 1 then m := a else m := c\n```\n(biết `L1` là nhãn nhánh `then`, `L2` là nhãn nhánh `else`, `L3` là nhãn sau câu lệnh `if-else`; thứ tự tính vế trái trước vế phải).",
    lookup: ["ch11-tr23", "ch11-tr25"],
    items: [
      { id: "i1", text: "`t1 := b * 2`" },
      { id: "i2", text: "`t2 := a + t1`" },
      { id: "i3", text: "`t3 := c - 1`" },
      { id: "i4", text: "`if t2 <= t3 goto L1` rồi `goto L2`" },
      { id: "i5", text: "`L1: m := a`" },
      { id: "i6", text: "`goto L3`" },
      { id: "i7", text: "`L2: m := c` rồi `L3:`" }
    ],
    answerOrder: ["i1", "i2", "i3", "i4", "i5", "i6", "i7"],
    explanation: "Với biểu thức hỗn hợp `E₁ <= E₂` (tr.26): tính trọn `E₁` (`t1 := b * 2`, `t2 := a + t1`), tiếp theo tính `E₂` (`t3 := c - 1`), sau đó sinh cặp lệnh rẽ nhánh `if t2 <= t3 goto L1; goto L2`, kế đến là nhánh `L1` kèm `goto L3`, cuối cùng là nhánh `L2` và nhãn thoát `L3:`.",
    ref: "Bài 11 tr.22–23, 26"
  }, {
    id: "ch11-q25", type: "single", level: 3, tags: ["sinh-ma-if-while"],
    stem: "Áp dụng quy tắc ghép chuỗi lệnh `S → S₁ S₂` (tr.23) cho đoạn lệnh sau (biết `S.next = L0`, nhãn `S₁.next` mới tạo là `L1`, hai nhánh của `if` là `L2` và `L3`):\n```\nif a < b then x := 1 else x := 2 ;\ny := x + 3\n```\nNhãn `L1` được đặt ở đâu và lệnh `goto` cuối nhánh `then` (`x := 1`) nhảy tới nhãn nào?",
    lookup: ["ch11-tr23", "ch11-tr25"],
    options: [
      { id: "a", text: "Đặt `L1:` ngay trước mã của `y := x + 3` (`t1 := x + 3`), và lệnh `goto` cuối nhánh `then` nhảy tới `L1`", why: "Đúng: `S₁.next = L1` được truyền xuống cho lệnh `if-else`, nên `gen('goto' S₁.next)` tạo `goto L1` để cả hai nhánh đều tiếp tục chạy `S₂`." },
      { id: "b", text: "Đặt `L1:` ngay trước mã của `y := x + 3`, còn lệnh `goto` cuối nhánh `then` nhảy thẳng tới `L0`", why: "Sai: nhảy tới `L0` sẽ bỏ qua hoàn toàn lệnh `y := x + 3` khi `a < b` đúng!" },
      { id: "c", text: "Đặt `L1:` ở cuối toàn bộ đoạn lệnh (sau `y := x + 3`), còn `L0:` đặt giữa hai lệnh", why: "Đảo ngược `S₁.next` (`L1`) với `S.next` (`L0`)." },
      { id: "d", text: "Không cần sinh `L1` vì `S₁` không phải vòng lặp `while`", why: "Quy tắc `S → S₁ S₂` ở tr.23 tạo `S₁.next = newlabel()` và đặt `label(S₁.next)` giữa `S₁.code` và `S₂.code` để làm đích nhảy cho nhánh `then` của `S₁`." }
    ],
    answer: ["a"],
    explanation: "Theo `S → S₁ S₂` (tr.23): `S₁.next = L1`, `S₂.next = S.next = L0`, `S.code = S₁.code || label(L1) || S₂.code`:\n```\nif a < b goto L2\ngoto L3\nL2: x := 1\ngoto L1\nL3: x := 2\nL1: t1 := x + 3\ny := t1\nL0:\n```",
    ref: "Bài 11 tr.23, 35"
  }, {
    id: "ch11-q26", type: "scenario", level: 4, tags: ["dntcp-lenh-gan"],
    stem: "Slide Bài 11 (tr.10) viết ĐNTCP cho phép cộng bằng văn phạm **đệ quy phải**: `E → T + E₁ | T` với `E.code = T.code || E₁.code || gen(E.place ':=' T.place '+' E₁.place)`. Một sinh viên mở rộng y hệt mẫu này cho phép trừ:\n```\nE → T - E₁   { E.place = newtemp(); E.code = T.code || E₁.code || gen(E.place ':=' T.place '-' E₁.place) }\nE → T        { E.place = T.place; E.code = T.code }\n```\nrồi áp dụng cho lệnh gán `x := a - b - c` với `a = 10, b = 4, c = 1`.",
    parts: [{
      type: "single",
      stem: "(a) Theo quy tắc đệ quy phải của sinh viên đó, dãy lệnh ba địa chỉ sinh ra cho `x := a - b - c` là gì?",
      options: [
        { id: "a", text: "`t1 := b - c` · `t2 := a - t1` · `x := t2`", why: "Đúng: `E → T(a) - E₁(b - c)` phân tích cây con phải `E₁` trước sinh `t1 := b - c`, sau đó nút gốc sinh `t2 := a - t1`." },
        { id: "b", text: "`t1 := a - b` · `t2 := t1 - c` · `x := t2`", why: "Đây là mã của văn phạm đệ quy trái `E → E₁ - T`, không phải của `E → T - E₁`." },
        { id: "c", text: "`t1 := a - c` · `t2 := t1 - b` · `x := t2`", why: "Không có cây cú pháp nào ghép `a` với `c` trực tiếp." },
        { id: "d", text: "`t1 := uminus b` · `t2 := a + t1` · `t3 := t2 - c` · `x := t3`", why: "Quy tắc không có phép `uminus`." }
      ],
      answer: ["a"],
      explanation: "Cây phân tích của `E → T - E₁` gom nhóm bên phải thành `a - (b - c)` nên tính `t1 := b - c` trước, rồi `t2 := a - t1`."
    }, {
      type: "single",
      stem: "(b) Khi chạy đoạn mã sinh ra với `a = 10, b = 4, c = 1`, biến `x` nhận giá trị nào và sai khác ra sao so với quy ước kết hợp trái chuẩn?",
      options: [
        { id: "a", text: "`x = 7` (tính `10 - (4 - 1)`), sai lệch so với giá trị đúng `5` của `(10 - 4) - 1`", why: "Đúng: `t1 = 4 - 1 = 3`, `t2 = 10 - 3 = 7 ≠ 5`." },
        { id: "b", text: "`x = 5`, trùng khớp hoàn toàn với kết hợp trái", why: "Sai: phép trừ không có tính kết hợp nên `10 - (4 - 1) ≠ (10 - 4) - 1`." },
        { id: "c", text: "`x = -5` (tính `(4 - 1) - 10`)", why: "Thứ tự toán hạng vẫn là `T.place - E₁.place = a - t1`, không đảo thành `t1 - a`." },
        { id: "d", text: "Lặp vô hạn vì văn phạm bị đệ quy trái", why: "`E → T - E₁` là đệ quy phải, không lặp vô hạn nhưng gây sai ngữ nghĩa kết hợp." }
      ],
      answer: ["a"],
      explanation: "Phép `-` (và `/`) không có tính kết hợp: `10 - (4 - 1) = 7` khác với `(10 - 4) - 1 = 5`."
    }, {
      type: "single",
      stem: "(c) Vì sao trên slide tr.10 phép `+` và `*` không bị lộ lỗi giá trị số học, và muốn viết ĐNTCP chỉ dùng thuộc tính tổng hợp đúng cho cả `-`, `/` thì phải sửa sản xuất như thế nào?",
      options: [
        { id: "a", text: "Vì `+` và `*` có tính kết hợp (`a + (b + c) = (a + b) + c`); muốn đúng cho `-`, `/` với thuộc tính tổng hợp thuần túy cần dùng văn phạm đệ quy trái `E → E₁ - T` (và `T → T₁ / F`)", why: "Đúng: văn phạm đệ quy trái gom nhóm từ trái sang phải `((a - b) - c)` (như mẫu `E → E₁ - E₂` ở tr.31 và Bài 10 tr.27); nếu dùng văn phạm LL(1) đã khử đệ quy trái thì phải truyền thuộc tính kế thừa." },
        { id: "b", text: "Vì `+` và `*` có tính giao hoán; chỉ cần đảo `T.place` và `E₁.place` thành `E₁.place - T.place`", why: "Đảo toán hạng sẽ ra `(b - c) - a = -7`, càng sai." },
        { id: "c", text: "Vì trong tr.10 chỉ có 2 toán hạng; muốn sửa chỉ cần đổi `newtemp()` thành `lookup()`", why: "`lookup()` chỉ tra bảng ký hiệu, không đổi được cây cú pháp." },
        { id: "d", text: "Vì phép `-` không dịch được sang mã ba địa chỉ bằng ĐNTCP", why: "Hoàn toàn dịch được bằng `E → E₁ - T` (hoặc dùng thuộc tính kế thừa trên `E'`)." }
      ],
      answer: ["a"],
      explanation: "Tính kết hợp của phép toán số học phụ thuộc vào dạng cây cú pháp: đệ quy phải gom phải (`a op (b op c)`), đệ quy trái gom trái (`(a op b) op c`). Slide tr.10 dùng `E → T + E₁` an toàn cho `+`/`*`, nhưng sang phép `-` hay `/` phải dùng đệ quy trái (hoặc truyền thuộc tính kế thừa khi phân tích LL(1))."
    }],
    explanation: "**Phân tích tổng hợp:**\n1. `E → T - E₁` sinh `t1 := b - c; t2 := a - t1; x := t2` ⇒ với `(10, 4, 1)` ra `7` thay vì `5`.\n2. Phép `+` và `*` thỏa tính kết hợp nên không lộ sai số học khi đổi nhóm, nhưng `-` và `/` thì sai ngay.\n3. Cách sửa chuẩn cho ĐNTCP dùng thuộc tính tổng hợp là viết văn phạm đệ quy trái `E → E₁ - T` (khớp cây ở Bài 10 tr.27 và Bài 11 tr.31).",
    ref: "Bài 11 tr.10–11, 31"
  }, {
    id: "ch11-q27", type: "scenario", level: 4, tags: ["logic-bang-so", "nhay-tat"],
    stem: "Xét lệnh điều kiện có biểu thức bảo vệ phép chia cho 0:\n```\nif (d <> 0 and a / d > 1) then ok := 1 else ok := 0\n```\nChạy chương trình với đầu vào `d = 0, a = 10` trên hai cách dịch biểu thức logic của Bài 11: **Cách 1 (biểu diễn bằng số `1`/`0`, tr.19–20)** và **Cách 2 (dòng điều khiển / nhảy tắt, tr.24–26)**.",
    lookup: ["ch11-tr20", "ch11-tr23", "ch11-tr25"],
    parts: [{
      type: "single",
      stem: "(a) Với **Cách 2 (nhảy tắt)**, luồng thực thi diễn ra như thế nào khi `d = 0, a = 10`?",
      options: [
        { id: "a", text: "Kiểm tra `if d <> 0 goto L1` thấy sai → chạy `goto L_false` nhảy thẳng sang `ok := 0`, **không** thực hiện phép chia `a / d` nên tránh được lỗi chia cho 0", why: "Đúng: nhảy tắt chỉ đi tới `L1` (chứa `t1 := a / d; if t1 > 1 goto L_true; goto L_false`) khi `d <> 0` đúng." },
        { id: "b", text: "Tính trước `t1 := a / d` rồi mới kiểm tra `d <> 0` nên vẫn bị lỗi chia cho 0", why: "Sai: trong `B₁ and B₂`, `B₁.code` nằm trước `label(B₁.true) || B₂.code`, nên `t1 := a / d` nằm trong `B₂.code` sau `L1`." },
        { id: "c", text: "Nhảy vào nhánh `ok := 1` vì `d = 0`", why: "`0 <> 0` là sai nên phải nhảy tới `L_false`." },
        { id: "d", text: "Sinh thêm biến tạm `t2 := 0` rồi mới so sánh `t2 = 1` để nhảy sang `ok := 0`", why: "Đó là cách biểu diễn bằng số, không phải nhảy tắt." }
      ],
      answer: ["a"],
      explanation: "Mã nhảy tắt đặt `t1 := a / d` sau nhãn `L1` (`B₁.true`). Khi `d = 0`, `if d <> 0 goto L1` không nhảy, lệnh kế tiếp `goto L_false` bỏ qua hoàn toàn `L1`."
    }, {
      type: "single",
      stem: "(b) Với **Cách 1 (biểu diễn bằng số `1`/`0` đầy đủ)**, điều gì xảy ra khi chạy với `d = 0, a = 10`?",
      options: [
        { id: "a", text: "Sau khi tính `t1 := 0` cho `d <> 0`, chương trình **vẫn tiếp tục ước lượng vế phải** `t2 := a / d` nên gây **lỗi chia cho 0 lúc chạy**, đồng thời tốn thêm biến tạm và lệnh gán `0`/`1`", why: "Đúng: vì quy tắc `B → B₁ and B₂` đánh giá trọn cả `B₁` và `B₂` thành `0`/`1` trước khi thực hiện `t4 := t1 and t3`." },
        { id: "b", text: "Kết quả và hành vi lúc chạy hoàn toàn giống hệt Cách 2 (an toàn, ra `ok := 0`)", why: "Sai: tuy tương đương về bảng chân trị toán học, nhưng khác nhau về **tác dụng phụ / lỗi runtime** khi vế phải không xác định." },
        { id: "c", text: "Chương trình ra `ok := 1` do `0 and` bất kỳ số nào đều bằng `1`", why: "Chưa kịp thực hiện phép `and` đã gặp lỗi chia cho 0 tại `a / d`." },
        { id: "d", text: "Cách 1 sinh ít lệnh hơn Cách 2 vì không dùng lệnh `goto`", why: "Ngược lại: Cách 1 sinh **nhiều** lệnh hơn (mỗi phép so sánh tốn tới 4 lệnh + biến tạm, cộng thêm lệnh `and`) và vẫn dùng `goto`." }
      ],
      answer: ["a"],
      explanation: "Hai phương pháp không chỉ khác nhau về độ gọn của mã sinh ra mà còn khác nhau về **ngữ nghĩa thực thi**: nhảy tắt (short-circuit) hỗ trợ các điều kiện bảo vệ như `d <> 0 and a / d > 1` hay `p <> nil and p^.val > 0`, còn mã hóa số `1`/`0` ước lượng háo hức cả hai vế."
    }],
    explanation: "**Đối chiếu hai phương pháp:**\n- **Nhảy tắt (tr.24–26):** `if d <> 0 goto L1; goto L_false; L1: t1 := a / d; if t1 > 1 goto L_true; goto L_false` → khi `d = 0` nhảy ngay sang `L_false`, không chia cho 0, không cần biến tạm cho giá trị logic.\n- **Mã hóa bằng số (tr.19–20):** ước lượng cả `d <> 0` (`t1 := 0`) lẫn `a / d > 1` trước khi tính `t1 and t3` → gặp lỗi chia cho 0 tại `a / d` và tốn nhiều lệnh/biến tạm hơn.",
    ref: "Bài 11 tr.19–20, 24–26"
  }, {
    id: "ch11-q28", type: "multi", level: 4, partial: true, tags: ["sinh-ma-if-while", "nhay-tat", "dntcp-lenh-gan"],
    stem: "Liên hệ khái niệm **thuộc tính tổng hợp** và **thuộc tính kế thừa** (Bài 10 tr.25–26) với toàn bộ hệ thống ĐNTCP sinh mã ba địa chỉ trong Bài 11 (tr.9, 21, 23, 25). Chọn **tất cả** các khẳng định **ĐÚNG**.",
    lookup: ["ch11-tr23", "ch11-tr25"],
    options: [
      { id: "a", text: "`E.place`, `E.code`, `B.code` và `S.code` đều là thuộc tính **tổng hợp** (giá trị tại nút cha được ghép từ thuộc tính của các nút con)", why: "Đúng: các thuộc tính sinh mã và `place` luôn truyền từ dưới lên trên cây cú pháp." },
      { id: "b", text: "`B.true`, `B.false` và `S.next` là thuộc tính **kế thừa** (được xác định từ nút cha / anh em truyền xuống nút con trước khi sinh mã của con)", why: "Đúng: ví dụ `if-else` gán `B.true`, `B.false`, `S₁.next`, `S₂.next` từ trên xuống; `S₁ S₂` gán `S₁.next`, `S₂.next` từ trên xuống." },
      { id: "c", text: "Trong `S → while B do S₁`, nhãn `begin = newlabel()` được gán thành giá trị cho thuộc tính kế thừa `S₁.next` của thân vòng lặp", why: "Đúng: `S₁.next = begin` truyền địa chỉ đầu vòng lặp xuống mọi lệnh con nằm trong `S₁`." },
      { id: "d", text: "`B.true` và `B.false` là thuộc tính tổng hợp vì chúng được dùng bên trong biểu thức `B.code`", why: "Sai: trong `B → id₁ relop id₂`, `B.code` **đọc** `B.true`/`B.false` do nút cha truyền xuống, chứ nút lá không tự tính ra `B.true`/`B.false` từ con." },
      { id: "e", text: "Với sơ đồ ĐNTCP ở tr.23–25 (không dùng kỹ thuật vá ngược backpatching), ta có thể tính hoàn chỉnh `B.code` từ dưới lên **trước** khi biết giá trị `B.true`, `B.false`", why: "Sai: `gen('if' ... 'goto' B.true)` cần biết sẵn nhãn `B.true`, `B.false` đã được truyền từ trên xuống." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Cây ĐNTCP sinh mã điều khiển kết hợp cả hai chiều: nhãn (`S.next`, `B.true`, `B.false`) là thuộc tính **kế thừa** truyền từ trên xuống, còn `E.place`, `E.code`, `B.code`, `S.code` là thuộc tính **tổng hợp** ghép từ dưới lên.",
    ref: "Bài 11 tr.9, 21, 23, 25; Bài 10 tr.25–26"
  }, {
    id: "ch11-q29", type: "multi", level: 4, partial: true, tags: ["sinh-ma-if-while", "nhay-tat"],
    stem: "Một sinh viên dịch câu lệnh sau (với nhãn thoát vòng lặp `L0`) sang mã ba địa chỉ:\n```\nwhile (a < b or c < d) do\n  if e = f then x := u + v else x := u - v\n```\nvà thu được đoạn mã dưới đây (có đánh số dòng):\n```\n(1)      if a < b goto L2\n(2)      goto L0\n(3)  L1: if c < d goto L2\n(4)      goto L0\n(5)  L2: if e = f goto L3\n(6)      goto L4\n(7)  L3: t1 := u + v\n(8)      x := t1\n(9)  L4: t2 := u - v\n(10)     x := t1\n(11)     goto L1\n(12) L0:\n```\nHãy chọn **tất cả** các nhận xét chỉ ra **đúng lỗi sai** trong bài làm trên.",
    options: [
      { id: "a", text: "Lỗi ở dòng `(2)`: vì điều kiện là `or`, khi `a < b` sai phải `goto L1` (sang kiểm tra `c < d`), không được `goto L0` thoát ngay vòng lặp", why: "Đúng: sinh viên đã nhầm quy tắc nhảy tắt của `or` với `and`." },
      { id: "b", text: "Lỗi thiếu nhãn đầu vòng `while` trước dòng `(1)`: dòng `(11) goto L1` nhảy vào giữa điều kiện (`c < d`) mà bỏ qua kiểm tra `a < b` ở các vòng lặp sau", why: "Đúng: nhãn `begin` phải đặt ngay trước dòng `(1)` (`if a < b`), và tách riêng với nhãn `B₁.false` đặt trước dòng `(3)`." },
      { id: "c", text: "Lỗi giữa dòng `(8)` và `(9)`: thiếu lệnh `goto <begin>` cuối nhánh `then`, khiến khi `e = f` đúng chương trình chạy rơi xuyên sang cả nhánh `else` `L4`", why: "Đúng: thiếu `goto S₂.next` sau `x := t1`." },
      { id: "d", text: "Lỗi ở dòng `(10)`: nhánh `else` vừa tính `t2 := u - v` nhưng lại gán nhầm `x := t1` thay vì `x := t2` (giống lỗi trên slide tr.35)", why: "Đúng: khi rơi vào nhánh `else`, `t1` thậm chí có thể chưa được khởi tạo hoặc đang giữ giá trị cũ của `u + v`." },
      { id: "e", text: "Lỗi ở dòng `(11)`: cuối nhánh `else` không được có lệnh `goto` quay về đầu vòng lặp mà phải rơi thẳng xuống `L0:`", why: "Nhận xét này SAI: cuối thân `while` (ngay sau nhánh `else`) bắt buộc phải có `goto <begin>` để quay lại kiểm tra điều kiện lặp." }
    ],
    answer: ["a", "b", "c", "d"],
    explanation: "Bài làm mắc 4 lỗi điển hình: (1) dòng 2 nhầm `or` thành `and` nhảy ra `L0`; (2) đặt sai nhãn `begin` nên `goto L1` bỏ qua `a < b`; (3) thiếu `goto` cuối nhánh `then` gây rơi xuyên vào `else`; (4) dòng 10 gán nhầm `x := t1` thay vì `x := t2` (cùng dạng lỗi slide tr.35). Nhận xét về dòng `(11)` sai vì cuối `while` bắt buộc phải nhảy về đầu vòng lặp.",
    ref: "Bài 11 tr.22–25, 34–35"
  }, {
    id: "ch11-q30", type: "scenario", level: 4, tags: ["sinh-ma-if-while", "nhay-tat"],
    stem: "**Bài tập mở rộng (vận dụng sáng tạo ngoài 3 cấu trúc trong slide).** Hãy thiết kế quy tắc ĐNTCP sinh mã ba địa chỉ cho cấu trúc lặp kiểm tra điều kiện sau `S → repeat S₁ until B` (thực hiện thân `S₁` ít nhất 1 lần, sau đó đánh giá `B`: nếu `B` **đúng** thì thoát ra `S.next`, nếu `B` **sai** thì lặp lại từ đầu thân `S₁`).",
    lookup: ["ch11-while", "ch11-tr23"],
    parts: [{
      type: "single",
      stem: "(a) Bộ gắn nhãn kế thừa nào sau đây là **đúng** cho `S → repeat S₁ until B`?",
      options: [
        { id: "a", text: "`begin = newlabel(); S₁.next = newlabel(); B.true = S.next; B.false = begin`", why: "Đúng: `S₁` chạy xong đi tới `S₁.next` (nơi đặt `B.code`); `B` đúng thoát ra `S.next`, `B` sai quay về `begin`." },
        { id: "b", text: "`begin = newlabel(); S₁.next = begin; B.true = begin; B.false = S.next`", why: "Sai cả 3 chỗ: `S₁.next = begin` làm lệnh con trong `S₁` nhảy ngược lên đầu bỏ qua kiểm tra `B`; và `repeat-until` thoát khi `B` đúng, không phải khi `B` sai." },
        { id: "c", text: "`begin = newlabel(); S₁.next = S.next; B.true = S.next; B.false = begin`", why: "Sai ở `S₁.next = S.next`: nếu bên trong `S₁` có lệnh `if`, nhánh `then` sẽ nhảy thẳng ra `S.next` bỏ qua kiểm tra `B`!" },
        { id: "d", text: "`begin = newlabel(); S₁.next = newlabel(); B.true = begin; B.false = S.next`", why: "Đây là ngữ nghĩa của `do S₁ while B` (lặp khi `B` đúng), ngược với `repeat S₁ until B` (lặp khi `B` sai)." }
      ],
      answer: ["a"],
      explanation: "Vì `B` nằm ngay sau `S₁`, cần nhãn `S₁.next = newlabel()` ngăn giữa `S₁.code` và `B.code`; `repeat-until` dừng khi `B` đúng (`B.true = S.next`) và lặp lại khi `B` sai (`B.false = begin`)."
    }, {
      type: "single",
      stem: "(b) Công thức ghép `S.code` nào đúng và **không dư lệnh nhảy**?",
      options: [
        { id: "a", text: "`S.code = label(begin) || S₁.code || label(S₁.next) || B.code`", why: "Đúng: bản thân `B.code` đã kết thúc bằng `goto B.true` (`S.next`) hoặc `goto B.false` (`begin`), không cần thêm `goto begin` ở cuối!" },
        { id: "b", text: "`S.code = label(begin) || B.code || label(S₁.next) || S₁.code || gen('goto' begin)`", why: "Sai: đặt `B.code` trước `S₁.code` biến thành vòng lặp kiểm tra điều kiện trước giống `while`." },
        { id: "c", text: "`S.code = S₁.code || label(begin) || B.code`", why: "Sai: `begin` đặt sau `S₁.code` nên khi `B` sai chỉ kiểm tra lại `B` vô hạn mà không chạy lại `S₁`." },
        { id: "d", text: "`S.code = label(begin) || S₁.code || gen('goto' S.next) || label(S₁.next) || B.code`", why: "Sai: `goto S.next` ngay sau `S₁` khiến thoát vòng lặp luôn mà không bao giờ tới `B.code`." }
      ],
      answer: ["a"],
      explanation: "Khác với `while` cần thêm `gen('goto' begin)` sau `S₁.code`, ở `repeat-until` thì `B.code` đứng cuối và tự chứa hai đích nhảy `B.true = S.next`, `B.false = begin`."
    }, {
      type: "single",
      stem: "(c) Kiểm chứng quy tắc trên với `repeat x := x + 1 until x >= 3` khi giá trị ban đầu `x = 5` (nhãn sau vòng lặp là `L_next`). Sau khi chạy xong, `x` bằng bao nhiêu và thân vòng lặp chạy mấy lần?",
      options: [
        { id: "a", text: "`x = 6`, thân vòng lặp chạy đúng **1 lần** rồi thoát sang `L_next`", why: "Đúng: vào `begin`, tính `x := 5 + 1 = 6`, tới `if x >= 3 goto L_next` thấy `6 >= 3` đúng → nhảy ngay tới `L_next`." },
        { id: "b", text: "`x = 5`, thân vòng lặp chạy **0 lần** vì `5 >= 3` ngay từ đầu", why: "Đó là hành vi của `while`, còn `repeat-until` luôn chạy thân ít nhất 1 lần trước khi kiểm `B`." },
        { id: "c", text: "Lặp vô hạn vì `x` luôn `>= 3`", why: "Lặp vô hạn chỉ xảy ra nếu gán nhầm `B.true = begin` (nhầm với `do-while`)." },
        { id: "d", text: "`x = 7`, thân vòng lặp chạy 2 lần", why: "Ngay sau lần chạy thứ nhất `x = 6 >= 3` đã thỏa điều kiện dừng." }
      ],
      answer: ["a"],
      explanation: "Mã sinh ra:\n```\nL_begin: t1 := x + 1\n         x := t1\nL_cond:  if x >= 3 goto L_next\n         goto L_begin\nL_next:\n```\nVới `x = 5`: chạy `x := 6` (1 lần), kiểm `6 >= 3` đúng → `goto L_next`."
    }],
    explanation: "**Quy tắc ĐNTCP hoàn chỉnh cho `S → repeat S₁ until B`:**\n```\nbegin = newlabel()\nS₁.next = newlabel()\nB.true = S.next\nB.false = begin\nS.code = label(begin) || S₁.code || label(S₁.next) || B.code\n```\nSo với `while`, `repeat-until` đặt `S₁.code` trước `B.code`, cần nhãn `S₁.next` ở giữa phòng khi bên trong `S₁` có cấu trúc rẽ nhánh, và không cần `goto begin` ở cuối vì `B.code` đã nhảy về `B.false = begin`.",
    ref: "Bài 11 tr.21–25 (mở rộng)"
  }, {
    /* ---- Câu khó bổ sung q31–q40: design/ch11-nang-cao.md ---- */
    id: "ch11-q31", type: "table", level: 3, adv: true, mode: "text", tags: ["nhay-tat"],
    stem: "Dịch biểu thức sau bằng **nhảy tắt** (tr.24–25), với `B.true = LT` và `B.false = LF`:\n```\nB = not (x < y or not (p = q and r > s))\n```\n`L1` là nhãn mới đặt trước vế phải của `or`; `L2` là nhãn mới đặt trước vế phải của `and`.\n\nĐiền nhãn `.true` và `.false` mà mỗi phép so sánh nhận được (viết `LT`, `LF`, `L1` hoặc `L2`).",
    lookup: ["ch11-tr23", "ch11-tr25"],
    corner: "Phép so sánh",
    cols: ["Nhãn .true", "Nhãn .false"],
    rows: ["x < y", "p = q", "r > s"],
    answer: { "0|0": "LF", "0|1": "L1", "1|0": "L2", "1|1": "LF", "2|0": "LT", "2|1": "LF" },
    explanation: "Truyền nhãn từ ngoài vào trong:\n- `not` ngoài cùng đảo hai nhãn: biểu thức `or` nhận `.true = LF`, `.false = LT`.\n- `or`: vế trái `x < y` nhận `.true = LF`, `.false = L1`; vế phải `not (…)` nhận `.true = LF`, `.false = LT`.\n- `not` thứ hai đảo lại: biểu thức `and` nhận `.true = LT`, `.false = LF`.\n- `and`: `p = q` nhận `.true = L2`, `.false = LF`; `r > s` nhận `.true = LT`, `.false = LF`.\n\n**Lỗi hay gặp:** quên `not` ngoài cùng nên cho `x < y` đúng nhảy tới `LT`; chỉ đảo nhãn một lần nên cho `r > s` đúng nhảy tới `LF`.\n\nKiểm nhanh: `B` tương đương `x >= y and p = q and r > s`. (Theo dạng đề Polito và Toronto CSC488 2012; biểu thức do Claude soạn.)",
    ref: "Bài 11 tr.24–25"
  }, {
    id: "ch11-q32", type: "table", level: 3, adv: true, mode: "text", tags: ["nhay-tat"],
    stem: "Dịch biểu thức sau bằng **nhảy tắt** (tr.24–25), với `B.true = LT`, `B.false = LF`:\n```\nB = a < b and c < d or not (e < f) and g < h\n```\nMỗi phép so sánh sinh đúng hai lệnh `if … goto …` và `goto …`. Cho `b = d = f = h = 5`. Với mỗi bộ giá trị `a, c, e, g`, điền **số lệnh `if` được thực hiện** và nhãn mà mã nhảy tới sau cùng (`LT` hoặc `LF`).",
    lookup: ["ch11-tr23", "ch11-tr25"],
    corner: "a, c, e, g",
    cols: ["Số lệnh if đã chạy", "Nhảy tới"],
    rows: ["1, 2, 1, 1", "7, 1, 7, 1", "1, 7, 1, 1", "1, 7, 7, 9"],
    answer: { "0|0": "2", "0|1": "LT", "1|0": "3", "1|1": "LT", "2|0": "3", "2|1": "LF", "3|0": "4", "3|1": "LF" },
    explanation: "Theo thứ tự ưu tiên `not > and > or`, biểu thức là `(a < b and c < d) or ((not (e < f)) and g < h)`.\n- Hàng 1: `a < b` đúng, `c < d` đúng, tới `LT` sau 2 lệnh `if`.\n- Hàng 2: `a < b` sai nên bỏ qua `c < d`; `e < f` sai nên `not` đúng; `g < h` đúng, tới `LT` sau 3 lệnh.\n- Hàng 3: `a < b` đúng, `c < d` sai; `e < f` đúng nên `not` sai, tới `LF` sau 3 lệnh, không xét `g < h`.\n- Hàng 4: chạy cả 4 phép so sánh, `g < h` sai, tới `LF`.\n\n**Lỗi hay gặp:** điền 4 ở mọi hàng (đó là cách biểu diễn bằng số, luôn tính hết); cho `or` ưu tiên hơn `and` thì hàng 2 thành 1 lệnh và `LF`. (Theo dạng đề Toronto CSC488 2010, 2012; biểu thức do Claude soạn.)",
    ref: "Bài 11 tr.18, 24–25"
  }, {
    id: "ch11-q33", type: "multi", level: 3, adv: true, partial: true, tags: ["tap-lenh-3ac", "goi-ham-long-nhau"],
    stem: "Dịch lệnh gán có **lời gọi hàm lồng nhau** sang mã ba địa chỉ (tr.8):\n```\nx := f(a[i], g(y)) - 1\n```\nQuy tắc: `call p, n` lấy đúng `n` lệnh `param` **gần nhất chưa dùng**, theo thứ tự đã đưa vào. Hàm `g` không làm thay đổi `a` và `i`.\n\nChọn **tất cả** các dãy lệnh đúng.",
    lookup: ["ch11-lenh-1", "ch11-lenh-2"],
    options: [
      { id: "a", text: "`t1 := a[i]` · `param y` · `t2 := call g, 1` · `param t1` · `param t2` · `t3 := call f, 2` · `t4 := t3 - 1` · `x := t4`", why: "Đúng: tính xong mọi đối số của `f` rồi mới phát `param` cho `f`." },
      { id: "b", text: "`t1 := a[i]` · `param t1` · `param y` · `t2 := call g, 1` · `param t2` · `t3 := call f, 2` · `t4 := t3 - 1` · `x := t4`", why: "Đúng: `call g, 1` chỉ lấy `param y` gần nhất; `param t1` vẫn chờ. Sau `param t2`, lệnh `call f, 2` lấy đúng `t1`, `t2`." },
      { id: "c", text: "`t1 := a[i]` · `param y` · `param t1` · `t2 := call g, 1` · `param t2` · `t3 := call f, 2` · `t4 := t3 - 1` · `x := t4`", why: "Sai: `param` gần nhất trước `call g, 1` là `t1`, nên thành `g(a[i])`; còn `f` nhận `y` làm đối số đầu." },
      { id: "d", text: "`t1 := a[i]` · `param t1` · `param y` · `t2 := call g, 1` · `t3 := call f, 2` · `t4 := t3 - 1` · `x := t4`", why: "Sai: thiếu `param t2`. Khi tới `call f, 2` chỉ còn một `param` chưa dùng." },
      { id: "e", text: "`param a[i]` · `param y` · `t1 := call g, 1` · `param t1` · `t2 := call f, 2` · `t3 := t2 - 1` · `x := t3`", why: "Sai: `param` chỉ nhận một địa chỉ. Phần tử mảng phải lấy ra trước bằng lệnh dạng `x := y[i]`." }
    ],
    answer: ["a", "b"],
    explanation: "Có hai cách đặt `param` đúng. Điều phải giữ là: tại mỗi lệnh `call p, n`, đúng `n` lệnh `param` gần nhất chưa dùng là các đối số của `p`, theo đúng thứ tự.\n\nQuy tắc \"lấy `n` `param` gần nhất\" do đề nêu; slide tr.8 chỉ cho dạng lệnh `param x` và `call p, n`. (Câu do Claude soạn.)",
    ref: "Bài 11 tr.8"
  }, {
    id: "ch11-q34", type: "table", level: 3, adv: true, mode: "text", tags: ["bo-ba", "bo-ba-gian-tiep"],
    stem: "Lệnh `x := (a + b) * c / (d - e)` được dịch thành:\n```\n(0) t1 := a + b\n(1) t2 := t1 * c\n(2) t3 := d - e\n(3) t4 := t2 / t3\n(4) x := t4\n```\nBộ tối ưu đưa lệnh `(2)` lên **đầu**, các lệnh khác giữ nguyên thứ tự.\n- Cột `arg1`, `arg2`: viết lại bảng **bộ ba**, đánh số lại từ `(0)`.\n- Cột `Con trỏ`: bảng con trỏ của **bộ ba gián tiếp** sau khi đổi. Lúc đầu bảng này là `(10)`, `(11)`, `(12)`, `(13)`, `(14)`, ứng với lệnh `(0)` đến `(4)`.\n\nViết tham chiếu kèm ngoặc, ví dụ `(3)`.",
    corner: "Dòng mới",
    cols: ["op", "arg1", "arg2", "Con trỏ"],
    rows: ["(0)", "(1)", "(2)", "(3)", "(4)"],
    given: { "0|0": "`-`", "0|1": "`d`", "0|2": "`e`", "1|0": "`+`", "1|1": "`a`", "1|2": "`b`", "2|0": "`*`", "2|2": "`c`", "3|0": "`/`", "4|0": "`:=`", "4|1": "`x`" },
    answer: { "2|1": "(1)", "3|1": "(2)", "3|2": "(0)", "4|2": "(3)", "0|3": "(12)", "1|3": "(10)", "2|3": "(11)", "3|3": "(13)", "4|3": "(14)" },
    explanation: "**Bộ ba:** `d - e` về dòng `(0)`, `a + b` về dòng `(1)`, phép nhân về dòng `(2)`. Mọi tham chiếu tới các dòng này phải sửa: phép nhân dùng `(1)`, phép chia dùng `(2)` và `(0)`. Lệnh gán vẫn dùng `(3)`.\n\n**Bộ ba gián tiếp:** 5 bộ ba `(10)`–`(14)` giữ nguyên nội dung, chỉ đổi thứ tự con trỏ thành `(12)`, `(10)`, `(11)`, `(13)`, `(14)`.\n\n**Bộ bốn** cũng chỉ đổi thứ tự dòng, vì kết quả được gọi bằng tên `t1`, `t2`, `t3`.\n\n**Lỗi hay gặp:** đổi chỗ dòng mà giữ số cũ trong ngoặc, khi đó phép nhân lấy `d - e` thay cho `a + b`. (Câu do Claude soạn.)",
    ref: "Bài 11 tr.13–15"
  }, {
    id: "ch11-q35", type: "cloze", level: 3, adv: true, ext: true, tags: ["mang-hai-chieu", "tap-lenh-3ac"],
    stem: "Slide tr.8 chỉ có lệnh lấy phần tử mảng một chỉ số. Cho mảng hai chiều `M : array[1..10, 1..20]` (10 hàng, 20 cột), lưu **theo hàng**, mỗi phần tử 4 byte. Trong mã ba địa chỉ, `M[t]` lấy phần tử nằm cách đầu mảng `t` **byte**; phần tử `M[1, 1]` cách đầu mảng 0 byte.\n\nHoàn thành mã cho `x := M[i, j]`.",
    lookup: ["ch11-lenh-1", "ch11-lenh-2"],
    code: `t1 := i * {{b1}}
t2 := t1 + j
t3 := t2 * {{b2}}
t4 := t3 - {{b3}}
x := {{b4}}`,
    blanks: [
      { id: "b1", choices: ["10", "20", "80"], answer: "20" },
      { id: "b2", choices: ["4", "20", "80"], answer: "4" },
      { id: "b3", choices: ["4", "80", "84"], answer: "84" },
      { id: "b4", choices: ["M[t3]", "M[t4]", "t4"], answer: "M[t4]" }
    ],
    explanation: "Trước hàng `i` có `i - 1` hàng, mỗi hàng 20 phần tử; trước cột `j` có `j - 1` phần tử. Độ lệch tính bằng byte:\n```\n((i - 1) * 20 + (j - 1)) * 4 = (i * 20 + j) * 4 - 84\n```\n- `[1] 20`: số phần tử của **một hàng** (số cột), không phải số hàng 10.\n- `[2] 4`: cỡ một phần tử.\n- `[3] 84` = (20 + 1) · 4, bù cho **cả hai** chỉ số bắt đầu từ 1. Chọn 80 hoặc 4 là chỉ bù một chiều.\n- `[4] M[t4]`: `t4` mới là độ lệch; vẫn phải lấy giá trị trong mảng.\n\nVí dụ `M[3, 5]`: (2 · 20 + 4) · 4 = 176. (Theo công thức địa chỉ mảng trong đề Toronto CSC488 2012, giảm còn hai chiều.)",
    ref: "Bài 11 tr.8 (mở rộng ngoài slide)"
  }, {
    id: "ch11-q36", type: "single", level: 3, adv: true, tags: ["doc-nguoc-ma", "sinh-ma-if-while"],
    stem: "Đoạn mã sau được sinh theo ĐNTCP tr.22–25 (nhãn thoát là `L0`):\n```\nL1: if x > 0 goto L2\n    goto L0\nL2: if x >= y goto L3\n    goto L4\nL3: t1 := x - y\n    x := t1\n    goto L1\nL4: if y > z goto L5\n    goto L1\nL5: t2 := y - 1\n    y := t2\n    goto L1\nL0:\n```\nCâu lệnh nguồn nào sinh ra đoạn mã này?",
    lookup: ["ch11-tr23", "ch11-tr25"],
    options: [
      { id: "a", text: "`while x > 0 do if x >= y then x := x - y else if y > z then y := y - 1`", why: "Đúng: `L4` là nhánh `else`, bên trong là một `if` không có `else`, nên khi `y > z` sai thì về thẳng `L1`." },
      { id: "b", text: "`while x > 0 do begin if x >= y then x := x - y; if y > z then y := y - 1 end`", why: "Sai: với hai lệnh nối tiếp, sau `x := t1` mã phải chạy tiếp tới phép kiểm `y > z`, không nhảy về `L1`." },
      { id: "c", text: "`while x > 0 do if x >= y then x := x - y else y := y - 1`", why: "Sai: câu lệnh này không có phép kiểm `y > z` ở `L4`." },
      { id: "d", text: "`while x > 0 do if x >= y and y > z then begin x := x - y; y := y - 1 end`", why: "Sai: với `and`, khi `x >= y` sai phải về `L1` ngay, và hai phép gán nằm trong cùng một nhánh." }
    ],
    answer: ["a"],
    explanation: "Đọc từ các lệnh `goto`:\n- Mọi đường đi đều về `L1`, và chỉ `L1` thoát ra `L0`: đây là `while x > 0`.\n- `x >= y` đúng thì tới `L3`, sai thì tới `L4`, hai khối tách nhau bởi `goto L1`: đây là `if-then-else` làm thân vòng lặp (`S₁.next = begin = L1`).\n- Ở `L4`, `y > z` sai về luôn `L1`: đây là `if-then` không có `else`.\n\n(Theo tinh thần đề Polito, hỏi theo chiều ngược; đoạn mã do Claude soạn.)",
    ref: "Bài 11 tr.22–25"
  }, {
    id: "ch11-q37", type: "table", level: 3, adv: true, ext: true, mode: "text", tags: ["hau-to-ba-lan"],
    stem: "Với mỗi biểu thức, viết dạng **hậu tố** và **số ô ngăn xếp nhiều nhất** cần dùng khi tính nó.\n\nCách tính: đọc hậu tố từ trái sang phải; gặp tên thì đẩy giá trị vào ngăn xếp; gặp phép toán thì lấy hai giá trị ra và đẩy kết quả vào. Các phép `+ -` và `* /` kết hợp trái.\n\nViết các ký hiệu cách nhau **một dấu cách**, ví dụ `a b +`.",
    corner: "Biểu thức",
    cols: ["Hậu tố", "Số ô nhiều nhất"],
    rows: ["a - b - c", "a - (b - c)", "a * (b + c) - d / e", "a - (b - (c - d))"],
    answer: { "0|0": "a b - c -", "0|1": "2", "1|0": "a b c - -", "1|1": "3", "2|0": "a b c + * d e / -", "2|1": "3", "3|0": "a b c d - - -", "3|1": "4" },
    explanation: "- `a - b - c` là `(a - b) - c`: tính `a - b` xong mới đẩy `c`, nên chỉ cần 2 ô. Viết `a b c - -` là nhầm sang `a - (b - c)`.\n- `a - (b - c)`: phải giữ `a` trong lúc tính `b - c`, cần 3 ô.\n- `a * (b + c) - d / e`: có 3 ô khi vừa đẩy `a b c`; sau đó còn 1 ô, đẩy thêm `d e` lại thành 3. Số ô **không** bằng số tên trong biểu thức.\n- `a - (b - (c - d))`: ngoặc lồng bên phải làm mọi toán hạng phải chờ, cần 4 ô.\n\nHậu tố không cần dấu ngoặc: thứ tự phép toán đã nằm trong vị trí của chúng. (Theo dạng Oslo INF5110 2022; biểu thức do Claude soạn.)",
    ref: "Bài 11 tr.4 (mở rộng ngoài slide: tr.4 chỉ nêu tên ký pháp Ba Lan sau)"
  }, {
    id: "ch11-q38", type: "scenario", level: 4, adv: true, ext: true, tags: ["thiet-ke-dntcp", "sinh-ma-if-while"],
    stem: "Thêm vòng lặp kiểu C vào ngôn ngữ:\n```\nS → for ( S₁ ; B ; S₂ ) S₃\n```\nNghĩa: chạy `S₁` một lần; chừng nào `B` còn đúng thì chạy `S₃` rồi chạy `S₂`.\n\nCác nhãn: `begin`, `B.true`, `S₃.next` là ba nhãn mới; `B.false = S.next`; `S₁.next = S₂.next = begin`.",
    lookup: ["ch11-tr23", "ch11-tr25"],
    parts: [{
      type: "single",
      stem: "(a) Công thức ghép `S.code` nào đúng?",
      options: [
        { id: "a", text: "`S₁.code || label(begin) || B.code || label(B.true) || S₃.code || label(S₃.next) || S₂.code || gen('goto' begin)`", why: "Đúng: khởi tạo một lần, kiểm `B` trước mỗi vòng, chạy thân rồi mới chạy `S₂`." },
        { id: "b", text: "`S₁.code || label(begin) || B.code || label(B.true) || S₂.code || label(S₃.next) || S₃.code || gen('goto' begin)`", why: "Sai: `S₂` chạy trước thân, nên biến đếm đã tăng trước khi thân dùng tới." },
        { id: "c", text: "`S₁.code || label(begin) || B.code || label(B.true) || S₃.code || label(S₃.next) || S₂.code || gen('goto' S₃.next)`", why: "Sai: quay lại `S₂` chứ không quay lại kiểm `B`, nên lặp mãi." },
        { id: "d", text: "`label(begin) || S₁.code || B.code || label(B.true) || S₃.code || label(S₃.next) || S₂.code || gen('goto' begin)`", why: "Sai: mỗi vòng lại chạy `S₁`, biến đếm bị đặt lại từ đầu." }
      ],
      answer: ["a"],
      explanation: "Có thể coi `for` như `S₁` nối tiếp với một `while B` có thân là `S₃` rồi `S₂`."
    }, {
      type: "single",
      stem: "(b) Bạn A bỏ nhãn `S₃.next` riêng và đặt `S₃.next = begin`, giống như thân của `while`. Chạy đoạn dưới với `s = 0` thì sao?\n```\nfor (i := 0; i < 5; i := i + 1)\n  if i <> 2 then s := s + i\n```",
      options: [
        { id: "a", text: "Lặp mãi, với `i = 2` và `s = 1`", why: "Đúng: khi `i = 2`, điều kiện `if` sai nên nhảy tới `S₃.next = begin`, bỏ qua `i := i + 1`. Từ đó `i` luôn bằng 2." },
        { id: "b", text: "Dừng với `s = 8`; thay đổi này không ảnh hưởng gì", why: "Sai: `s = 8` là kết quả của luật đúng. Ở đây nhánh sai của `if` bỏ qua `S₂`." },
        { id: "c", text: "Dừng ngay khi `i = 2`, với `s = 1`", why: "Sai: nhảy về `begin` là kiểm lại `i < 5`; điều kiện này vẫn đúng nên vòng lặp không dừng." },
        { id: "d", text: "Dừng với `s = 10`", why: "Sai: `s = 10` là tổng 0 đến 4 khi không có `if`." }
      ],
      answer: ["a"],
      explanation: "Lệnh chạy ngay sau thân `S₃` là `S₂`, không phải phép kiểm `B`. Vì vậy `S₃.next` phải là nhãn đặt trước `S₂.code`. Ở `while` không có `S₂` nên `S₁.next = begin` mới đúng."
    }, {
      type: "single",
      stem: "(c) Một bộ dịch xuất mã ngay khi đọc, nên phải giữ thứ tự `S₁`, `B`, `S₂`, `S₃`:\n```\n    S₁.code\nL1: B.code\nL2: S₂.code\n    goto L1\nL3: S₃.code\n    goto L2\n```\nChọn cặp `(B.true, S₃.next)` đúng.",
      options: [
        { id: "a", text: "`(L3, L2)`", why: "Đúng: `B` đúng thì vào thân ở `L3`; hết thân thì sang `S₂` ở `L2`." },
        { id: "b", text: "`(L2, L3)`", why: "Sai: `B` đúng lại chạy `S₂` rồi kiểm `B`, thân không bao giờ chạy." },
        { id: "c", text: "`(L3, L1)`", why: "Sai: lệnh `if` trong thân khi sai sẽ nhảy về `L1`, bỏ qua `S₂`." },
        { id: "d", text: "`(L2, L1)`", why: "Sai: thân không bao giờ chạy." }
      ],
      answer: ["a"],
      explanation: "Thứ tự các khối trong mã có thể khác thứ tự chạy; các nhãn nối chúng lại cho đúng."
    }, {
      type: "single",
      stem: "(d) Khi `S₂` và `S₃` đều là lệnh gán, mỗi vòng lặp ở cách (c) thực hiện nhiều hơn cách đúng ở (a) mấy lệnh?",
      options: [
        { id: "a", text: "1", why: "Đúng: cách (c) chạy `goto L2` và `goto L1`; cách (a) chỉ chạy `goto begin`." },
        { id: "b", text: "0", why: "Sai: số lệnh của `B`, `S₂`, `S₃` như nhau nhưng số lệnh `goto` khác nhau." },
        { id: "c", text: "2", why: "Sai: cách (a) cũng có một lệnh `goto begin` mỗi vòng, nên chỉ chênh 1." },
        { id: "d", text: "Tùy số vòng lặp", why: "Sai: tổng số lệnh thêm tùy số vòng, nhưng mỗi vòng luôn thêm 1." }
      ],
      answer: ["a"],
      explanation: "Đây là cái giá của việc xuất mã một lượt mà không lưu `S₂.code` lại để đặt sau thân."
    }],
    explanation: "Khi thiết kế luật cho cấu trúc mới, với **mỗi** lệnh con hãy hỏi: chạy xong nó thì lệnh nào chạy tiếp? Nhãn của lệnh đó chính là `next` của nó. Với `for`: sau `S₁` là kiểm `B`, sau `S₃` là `S₂`, sau `S₂` là kiểm `B`.\n\n(Theo dạng đề Western Ontario CS447 2003 và Toronto CSC488 2010; các phương án do Claude soạn và đã chạy thử.)",
    ref: "Bài 11 tr.21–23 (mở rộng ngoài slide)"
  }, {
    id: "ch11-q39", type: "scenario", level: 4, adv: true, ext: true, tags: ["gia-tri-logic", "logic-bang-so", "nhay-tat"],
    stem: "Xét lệnh gán biến logic `S → id := B`: `id` nhận 1 nếu `B` đúng, nhận 0 nếu `B` sai.\n- **Cách số** (tr.19–20): tính `B` ra một biến tạm rồi gán.\n- **Cách nhảy** (tr.24–25): dịch `B` bằng nhảy tắt, rồi gán hằng ở hai nhãn. Mỗi phép so sánh sinh đúng hai lệnh `if … goto …` và `goto …`.",
    lookup: ["ch11-tr20", "ch11-tr23", "ch11-tr25"],
    parts: [{
      type: "single",
      stem: "(a) Với **cách nhảy**, luật nào đúng cho `S → id := B`?",
      options: [
        { id: "a", text: "`B.true = newlabel(); B.false = newlabel(); S.code = B.code || label(B.true) || gen(id ':=' 1) || gen('goto' S.next) || label(B.false) || gen(id ':=' 0)`", why: "Đúng: mỗi nhánh gán một hằng, và nhánh đúng nhảy qua lệnh gán 0." },
        { id: "b", text: "`B.true = newlabel(); B.false = newlabel(); S.code = B.code || label(B.true) || gen(id ':=' 1) || label(B.false) || gen(id ':=' 0)`", why: "Sai: thiếu `goto S.next` nên sau khi gán 1 lại chạy tiếp vào lệnh gán 0; `id` luôn bằng 0." },
        { id: "c", text: "`B.true = newlabel(); B.false = newlabel(); S.code = B.code || label(B.true) || gen(id ':=' 0) || gen('goto' S.next) || label(B.false) || gen(id ':=' 1)`", why: "Sai: gán ngược, `id` nhận giá trị của `not B`." },
        { id: "d", text: "`B.true = S.next; B.false = S.next; S.code = B.code || gen(id ':=' 1) || gen('goto' S.next) || gen(id ':=' 0)`", why: "Sai: cả hai nhánh nhảy thẳng ra `S.next`, không lệnh gán nào được chạy." }
      ],
      answer: ["a"],
      explanation: "Lệnh này có cùng dạng với `if B then id := 1 else id := 0`."
    }, {
      type: "table", mode: "text",
      stem: "(b) Xét `flag := p < q or r < s`. Cách số kết thúc bằng `t3 := t1 or t2` rồi `flag := t3`. Điền **số lệnh** (không đếm nhãn).",
      corner: "flag := p < q or r < s",
      cols: ["Cách số", "Cách nhảy"],
      rows: ["Số lệnh sinh ra", "Số lệnh chạy khi p < q đúng, r < s sai", "Số lệnh chạy khi cả hai sai"],
      answer: { "0|0": "10", "0|1": "7", "1|0": "7", "1|1": "3", "2|0": "8", "2|1": "5" },
      explanation: "**Cách số:** mỗi phép so sánh 4 lệnh, thêm `or` và lệnh gán, tổng 4 + 4 + 2 = 10. Một phép so sánh đúng chạy 2 lệnh (`if`, `t := 1`), sai chạy 3 lệnh (`if`, `t := 0`, `goto`). Vậy: 2 + 3 + 2 = 7 và 3 + 3 + 2 = 8.\n\n**Cách nhảy:** 2 + 2 lệnh cho hai phép so sánh, thêm `flag := 1`, `goto`, `flag := 0`, tổng 7. Khi `p < q` đúng: `if`, `flag := 1`, `goto` là 3 lệnh. Khi cả hai sai: `if`, `goto`, `if`, `goto`, `flag := 0` là 5 lệnh."
    }, {
      type: "single",
      stem: "(c) Xét `f := g or h`, với `g`, `h` là **biến logic**. Cách số: `B → id` chỉ đặt `B.place = id.place`, không sinh lệnh. Cách nhảy: `B → id` sinh `if id = 1 goto B.true` và `goto B.false`. Mỗi cách sinh ra bao nhiêu lệnh?",
      options: [
        { id: "a", text: "Cách số 2 lệnh, cách nhảy 7 lệnh", why: "Đúng: cách số chỉ có `t1 := g or h` và `f := t1`; cách nhảy vẫn cần 2 + 2 + 3 lệnh." },
        { id: "b", text: "Cách số 10 lệnh, cách nhảy 7 lệnh", why: "Sai: 10 lệnh là khi hai vế là phép so sánh; ở đây `g`, `h` đã có sẵn giá trị." },
        { id: "c", text: "Cách số 7 lệnh, cách nhảy 2 lệnh", why: "Sai: đảo hai cách." },
        { id: "d", text: "Cách số 2 lệnh, cách nhảy 4 lệnh", why: "Sai: 4 mới chỉ là mã của `g or h`, chưa kể ba lệnh gán hằng và nhảy qua." }
      ],
      answer: ["a"],
      explanation: "Không cách nào luôn ngắn hơn."
    }],
    explanation: "Cách nhảy có lợi khi điều kiện gồm các **phép so sánh**, nhất là khi vế đầu đã đủ quyết định. Cách số có lợi khi toán hạng **đã là giá trị logic**. Hai cách cho cùng kết quả nếu việc tính các vế không gây lỗi và không có tác dụng phụ; trường hợp chia cho 0 đã xét ở câu q27.\n\n(Theo dạng đề Toronto CSC488 2015, bài bộ bốn cho lệnh gán biến logic; ví dụ do Claude soạn.)",
    ref: "Bài 11 tr.19–25 (mở rộng ngoài slide)"
  }, {
    id: "ch11-q40", type: "table", level: 4, adv: true, mode: "text", tags: ["sinh-ma-if-while", "nhay-tat"],
    stem: "Ba bản ĐNTCP dưới đây mỗi bản sai **đúng một** chỗ so với luật chuẩn (tr.23, 25):\n- `M1`: ở `S → while B do S₁`, đặt `S₁.next = S.next`.\n- `M2`: ở `S → S₁ S₂`, đặt `S₁.next = S.next` và không tạo nhãn giữa hai lệnh.\n- `M3`: ở `B → B₁ or B₂`, đặt `B₁.false = B.false`.\n\nDịch rồi chạy bốn chương trình (giá trị đầu ghi trong ngoặc):\n```\nT1 (i = 0, s = 0):\n    while i < 4 do begin i := i + 1; if i > 2 then s := s + i end\nT2 (a = 5, b = 3, x = 0, y = 0):\n    if a < b then x := 1; y := 2\nT3 (a = 5, b = 3, c = 1, d = 4):\n    if a < b or c < d then x := 1 else x := 2\nT4 (i = 1, j = 0):\n    while i < 3 or j < 3 do begin if i < 3 then i := i + 1; j := j + 1 end\n```\nMỗi bản làm hỏng **ít nhất một** chương trình. Điền `OK` (kết quả đúng), `SAI` (dừng nhưng kết quả sai) hoặc `LAP` (lặp mãi).",
    lookup: ["ch11-tr23", "ch11-tr25"],
    corner: "Chương trình",
    cols: ["M1", "M2", "M3"],
    rows: ["T1", "T2", "T3", "T4"],
    answer: { "0|0": "SAI", "0|1": "OK", "0|2": "OK", "1|0": "OK", "1|1": "SAI", "1|2": "OK", "2|0": "OK", "2|1": "OK", "2|2": "SAI", "3|0": "OK", "3|1": "LAP", "3|2": "SAI" },
    explanation: "Nhãn `next` chỉ được dùng khi lệnh con **có lệnh nhảy** tới nó. Một luật sai vì thế chỉ lộ ra ở một số chương trình.\n\n- **T1:** kết quả đúng `s = 7`. Với M1, khi `i = 1` lệnh `if` cuối thân sai và nhảy ra khỏi vòng lặp, `s = 0`: `SAI`. Với M2, lệnh đầu của chuỗi là phép gán, không nhảy: `OK`.\n- **T2:** với M2, `a < b` sai nhảy ra `S.next`, bỏ qua `y := 2`: `SAI`.\n- **T3:** với M3, `a < b` sai nhảy thẳng sang `else`, không xét `c < d`, nên `x = 2` thay vì 1: `SAI`.\n- **T4:** kết quả đúng `i = 3`, `j = 3`. Với M1, lệnh cuối thân là phép gán nên vẫn gặp `goto begin`: `OK`. Với M2, khi `i = 3` lệnh `if` sai nhảy về đầu vòng lặp, `j` không tăng nữa: `LAP`. Với M3, khi `i = 3` thoát ngay dù `j = 2 < 3`: `SAI`.\n\nM3 là loại lỗi rất dễ mắc khi chép luật `or`, vì bảng tr.25 cũng in nhầm giữa `B₁.false` và `B.false`. (Câu do Claude soạn, kết quả lấy từ việc chạy cả ba bản sai.)",
    ref: "Bài 11 tr.23, 25"
  }, {
    id: "ch11-tl1", type: "scenario", level: 3, essay: true, tags: ["dntcp-lenh-gan", "bo-bon", "bo-ba", "bo-ba-gian-tiep"],
    stem: "**Tự luận 1 (Biểu thức số học → Mã ba địa chỉ, Bộ bốn, Bộ ba, Bộ ba gián tiếp).**\nCho lệnh gán:\n```\nw := (a + b) * (-c) - d / e\n```\n(1) Viết dãy lệnh mã ba địa chỉ đầy đủ theo ĐNTCP (thứ tự đánh giá từ trái sang phải, dùng `uminus` cho `-c`).\n(2) Biểu diễn dãy lệnh đó bằng bảng **Bộ bốn (Quadruples)**, **Bộ ba (Triples)** và **Bộ ba gián tiếp (Indirect Triples)** (bảng Bộ ba đánh chỉ số từ `(0)`; với Bộ ba gián tiếp, bảng bộ ba đánh từ `(10)`).",
    parts: [{
      type: "single",
      stem: "(1) Toàn bộ lệnh gán trên sinh ra bao nhiêu lệnh ba địa chỉ (tính cả lệnh gán cuối cùng cho `w`) và lệnh thứ 5 là gì?",
      options: [
        { id: "a", text: "6 lệnh; lệnh thứ 5 là `t5 := t3 - t4`", why: "Đúng: `(0) t1 := a + b`, `(1) t2 := uminus c`, `(2) t3 := t1 * t2`, `(3) t4 := d / e`, `(4) t5 := t3 - t4`, `(5) w := t5`." },
        { id: "b", text: "5 lệnh; lệnh thứ 5 là `w := t3 - t4`", why: "Theo ĐNTCP tr.10 và tr.16, phép trừ sinh biến tạm `t5 := t3 - t4` trước rồi lệnh `S → id := E` mới sinh `w := t5` (6 lệnh)." },
        { id: "c", text: "6 lệnh; lệnh thứ 5 là `t5 := t2 - t4`", why: "`t2` mới chỉ là `uminus c`, chưa nhân với `t1` (`t3 := t1 * t2`)." },
        { id: "d", text: "7 lệnh; có thêm một lệnh gán riêng cho cặp dấu ngoặc `(a + b)`", why: "`F → (E)` không sinh thêm biến tạm hay lệnh mới." }
      ],
      answer: ["a"],
      explanation: "Có 5 phép toán (`+`, `uminus`, `*`, `/`, `-`) sinh 5 biến tạm `t1..t5` cộng 1 lệnh gán đích `w := t5` ⇒ tổng 6 lệnh."
    }, {
      type: "single",
      stem: "(2) Trong bảng **Bộ ba (Triples)** đánh chỉ số từ `(0)` đến `(5)`, hai dòng `(4)` (phép `-`) và `(5)` (phép `:=`) được viết như thế nào?",
      options: [
        { id: "a", text: "`(4): -, (2), (3)` và `(5): :=, w, (4)`", why: "Đúng: `(2)` giữ `t3 = (0)*(1)`, `(3)` giữ `t4 = d/e`, nên `(4)` trừ `(2)` với `(3)`; lệnh gán đặt đích `w` ở `arg1` và `(4)` ở `arg2`." },
        { id: "b", text: "`(4): -, t3, t4` và `(5): :=, t5, w`", why: "Sai: Bộ ba không dùng tên biến tạm `t3, t4, t5` và đảo vị trí `w` với kết quả." },
        { id: "c", text: "`(4): -, (2), (3)` và `(5): :=, (4), w`", why: "Nhầm thứ tự cột `arg1`/`arg2` của lệnh gán trong Bộ ba (theo tr.14 phải là `:=, w, (4)`)." },
        { id: "d", text: "`(4): -, (1), (3)` và `(5): :=, w, (4)`", why: "`(1)` là `uminus c`, không phải tích `(a + b) * (-c)` ở dòng `(2)`." }
      ],
      answer: ["a"],
      explanation: "Trong Bộ ba, tham chiếu theo chỉ số dòng trước: `(2)` là `*`, `(3)` là `/`, `(4)` là `- (2), (3)`, `(5)` là `:= w, (4)`."
    }],
    solution: "**(1) Dãy lệnh mã ba địa chỉ (6 lệnh):**\n```\n(0) t1 := a + b\n(1) t2 := uminus c\n(2) t3 := t1 * t2\n(3) t4 := d / e\n(4) t5 := t3 - t4\n(5) w  := t5\n```\n\n**(2) Ba bảng biểu diễn:**\n- **Bộ bốn (Quadruples):**\n```\n    op      arg1  arg2  result\n(0) +       a     b     t1\n(1) uminus  c           t2\n(2) *       t1    t2    t3\n(3) /       d     e     t4\n(4) -       t3    t4    t5\n(5) :=      t5          w\n```\n- **Bộ ba (Triples):**\n```\n    op      arg1  arg2\n(0) +       a     b\n(1) uminus  c\n(2) *       (0)   (1)\n(3) /       d     e\n(4) -       (2)   (3)\n(5) :=      w     (4)\n```\n- **Bộ ba gián tiếp (Indirect Triples, bảng bộ ba đánh số từ `(10)`):**\n```\nBảng con trỏ      |  Bảng bộ ba\n(0) → (10)        |  (10) +       a     b\n(1) → (11)        |  (11) uminus  c\n(2) → (12)        |  (12) *       (10)  (11)\n(3) → (13)        |  (13) /       d     e\n(4) → (14)        |  (14) -       (12)  (13)\n(5) → (15)        |  (15) :=      w     (14)\n```",
    explanation: "**Dễ mất điểm:** trong bộ ba dùng tên `t1`, `t2` thay cho chỉ số `(0)`, `(1)`; trong bộ ba gián tiếp để toán hạng trỏ vào bảng con trỏ thay vì số của bộ ba. Kiểm số: `a=3, b=5, c=2, d=12, e=4` cho `w = -19`.",
    ref: "Bài 11 tr.10–16"
  }, {
    id: "ch11-tl2", type: "scenario", level: 3, essay: true, tags: ["logic-bang-so", "nextstat", "nhay-tat"],
    stem: "**Tự luận 2 (So sánh hai phương pháp dịch biểu thức logic).**\nCho biểu thức logic:\n```\nB = not (a < b) or (c >= d and e = f)\n```\n(1) Dịch `B` theo phương pháp **biểu diễn bằng số (`1`/`0`)**, bắt đầu từ địa chỉ `100` (dùng công thức chuẩn `nextstat + 2`).\n(2) Dịch `B` theo phương pháp **nhảy tắt (dòng điều khiển)** với `B.true = L_T`, `B.false = L_F` (nhãn phụ `L1`, `L2`).",
    lookup: ["ch11-tr20", "ch11-tr23", "ch11-tr25"],
    parts: [{
      type: "single",
      stem: "(1) Theo phương pháp biểu diễn bằng số từ địa chỉ `100`, đoạn mã gồm bao nhiêu lệnh và kết thúc ở lệnh nào?",
      options: [
        { id: "a", text: "15 lệnh (từ `100` đến `114`, nhãn kế tiếp `115`), lệnh cuối `114: t6 := t2 or t5`", why: "Đúng: 3 phép so sánh (3 × 4 = 12 lệnh) + 3 phép toán `not`, `and`, `or` (3 lệnh) = 15 lệnh." },
        { id: "b", text: "12 lệnh (từ `100` đến `111`), chỉ gồm 3 cụm so sánh", why: "Thiếu 3 lệnh tính `not`, `and`, `or`." },
        { id: "c", text: "14 lệnh (từ `100` đến `113`), vì `not` không tốn lệnh", why: "Trong cách biểu diễn bằng số, `not` vẫn tốn 1 lệnh `104: t2 := not t1`." },
        { id: "d", text: "15 lệnh, lệnh cuối là `114: t6 := not t5`", why: "Ngoặc và thứ tự ưu tiên cho gốc là `or`, không phải `not`." }
      ],
      answer: ["a"],
      explanation: "Mỗi phép `relop` sinh 4 lệnh (3 × 4 = 12) cộng 3 lệnh `not`, `and`, `or` = 15 lệnh (`100..114`)."
    }, {
      type: "single",
      stem: "(2) Theo phương pháp nhảy tắt (`B.true = L_T`, `B.false = L_F`), cặp lệnh sinh ra cho nhánh đầu `not (a < b)` là gì?",
      options: [
        { id: "a", text: "`if a < b goto L1` và `goto L_T` (với `L1` là nhãn bắt đầu kiểm tra `c >= d`)", why: "Đúng: `B₁ = not(a < b)` có `B₁.true = L_T`, `B₁.false = L1`; đảo nhãn cho `a < b` được `.true = L1`, `.false = L_T`." },
        { id: "b", text: "`if a < b goto L_T` và `goto L1`", why: "Quên đảo nhãn của `not`: thành dịch `a < b or (...)`." },
        { id: "c", text: "`if a < b goto L_F` và `goto L_T`", why: "Sai ở phép `or`: khi `not(a < b)` sai (tức `a < b` đúng), phải sang `L1` kiểm tra `(c >= d and e = f)` chứ không nhảy ngay ra `L_F`!" },
        { id: "d", text: "`t1 := a < b`, `t2 := not t1`, `if t2 = 1 goto L_T`, `goto L1`", why: "Trộn lẫn cách mã hóa số với nhảy tắt; nhảy tắt không sinh biến tạm." }
      ],
      answer: ["a"],
      explanation: "`B₁ = not (a < b)` là vế trái của `or` nên `B₁.true = L_T`, `B₁.false = L1`. Qua `not`, nhãn của `a < b` đảo thành `.true = L1`, `.false = L_T`."
    }],
    solution: "**(1) Cách 1 — Biểu diễn bằng số (`1`/`0`), bắt đầu từ `100` (15 lệnh, 6 biến tạm):**\n```\n100: if a < b goto 103     // tính a < b vào t1\n101: t1 := 0\n102: goto 104\n103: t1 := 1\n104: t2 := not t1          // not (a < b)\n105: if c >= d goto 108    // tính c >= d vào t3\n106: t3 := 0\n107: goto 109\n108: t3 := 1\n109: if e = f goto 112     // tính e = f vào t4\n110: t4 := 0\n111: goto 113\n112: t4 := 1\n113: t5 := t3 and t4       // c >= d and e = f\n114: t6 := t2 or t5        // kết quả cuối\n115:\n```\n\n**(2) Cách 2 — Nhảy tắt dòng điều khiển (`B.true = L_T`, `B.false = L_F`; 6 lệnh, 0 biến tạm):**\n- `B = B₁ or B₂`: `B₁.true = L_T`, `B₁.false = L1`; `B₂.true = L_T`, `B₂.false = L_F`.\n- `B₁ = not B₁₁` (`B₁₁` là `a < b`): `B₁₁.true = L1`, `B₁₁.false = L_T`.\n- `B₂ = B₂₁ and B₂₂`: `B₂₁.true = L2`, `B₂₁.false = L_F`; `B₂₂.true = L_T`, `B₂₂.false = L_F`.\n```\n    if a < b goto L1\n    goto L_T\nL1: if c >= d goto L2\n    goto L_F\nL2: if e = f goto L_T\n    goto L_F\n```",
    explanation: "**Dễ mất điểm:** ở cách 1 cộng sai địa chỉ nhảy (mỗi phép so sánh chiếm đúng 4 lệnh); ở cách 2 quên đổi chỗ hai nhãn khi gặp `not`. Hai bản đã được đối chiếu trên cả 8 tổ hợp chân trị.",
    ref: "Bài 11 tr.18–20, 24–25"
  }, {
    id: "ch11-tl3", type: "scenario", level: 4, essay: true, tags: ["sinh-ma-if-while", "nhay-tat"],
    stem: "**Tự luận 3 (Cấu trúc lồng nhau tổng hợp có biểu thức hỗn hợp và chuỗi lệnh).**\nSinh mã ba địa chỉ hoàn chỉnh theo ĐNTCP (tr.23, 25–26) cho đoạn chương trình sau (biết nhãn thoát vòng lặp `S.next = L0`):\n```\nwhile i + 1 <= n do\nbegin\n  if a < b or c = 0 then\n    s := s + i\n  else\n    s := s - 1;\n  i := i + 1\nend\n```",
    lookup: ["ch11-tr23", "ch11-tr25"],
    parts: [{
      type: "single",
      stem: "Nhãn `begin` (`L1`) của vòng lặp `while` đặt ở lệnh nào, và lệnh cuối nhánh `then` (`s := s + i`) phải nhảy tới đâu?",
      options: [
        { id: "a", text: "`L1:` đặt ngay trước `t1 := i + 1` (đầu biểu thức điều kiện `while`); cuối nhánh `then` nhảy tới nhãn `L6` đứng ngay trước `t4 := i + 1`", why: "Đúng: `i` thay đổi sau mỗi vòng nên `i + 1` phải tính lại trong vòng lặp; thân `while` là chuỗi `S_if ; S_inc` nên `S_if.next = L6` (đầu `i := i + 1`), không nhảy thẳng về `L1`!" },
        { id: "b", text: "`L1:` đặt ngay sau `t1 := i + 1` (trước `if t1 <= n`); cuối nhánh `then` nhảy tới `L6`", why: "Sai: nếu đặt `L1:` sau `t1 := i + 1` thì `t1` không bao giờ được tính lại khi `i` tăng → lặp vô hạn!" },
        { id: "c", text: "`L1:` đặt trước `t1 := i + 1`; cuối nhánh `then` nhảy thẳng về `L1`", why: "Sai: nhảy về `L1` sẽ bỏ qua lệnh `i := i + 1` mỗi khi đi vào nhánh `then` → lặp vô hạn!" },
        { id: "d", text: "`L1:` đặt trước `if a < b`; cuối nhánh `then` nhảy tới `L0`", why: "Sai cả nhãn đầu vòng lặp lẫn nhãn sau `if`." }
      ],
      answer: ["a"],
      explanation: "Thân `while` gồm hai lệnh nối tiếp `S_body → S_if S_inc` nên `S_if.next = L6` (đầu `i := i + 1`) và `S_inc.next = L1` (đầu `t1 := i + 1`)."
    }, {
      type: "single",
      stem: "Nếu đặt nhãn nhánh `then` là `L4`, nhánh `else` là `L5`, và nhãn phụ của phép `or` là `L3`, đoạn mã của điều kiện `if a < b or c = 0` viết như thế nào?",
      options: [
        { id: "a", text: "`if a < b goto L4` · `goto L3` · `L3: if c = 0 goto L4` · `goto L5`", why: "Đúng: `a < b` đúng vào ngay `L4`, sai sang `L3` kiểm `c = 0`; `c = 0` đúng vào `L4`, sai sang nhánh `else` `L5`." },
        { id: "b", text: "`if a < b goto L3` · `goto L5` · `L3: if c = 0 goto L4` · `goto L5`", why: "Đây là mã của phép `and`, không phải `or`." },
        { id: "c", text: "`if a < b goto L4` · `goto L5` · `L3: if c = 0 goto L4` · `goto L5`", why: "Khi `a < b` sai mà nhảy thẳng sang `L5` sẽ bỏ qua kiểm tra `c = 0`." },
        { id: "d", text: "`if a < b goto L4` · `goto L3` · `L3: if c = 0 goto L4` · `goto L0`", why: "Khi cả hai điều kiện `if` đều sai phải vào nhánh `else` `L5`, không thoát vòng lặp `L0`." }
      ],
      answer: ["a"],
      explanation: "Áp dụng đúng quy tắc `B → B₁ or B₂` với `B.true = L4`, `B.false = L5`, `B₁.false = L3`."
    }],
    solution: "**1. Gắn nhãn kế thừa từ trên xuống (với `S.next = L0`):**\n- `S → while B_w do S_body`: `begin = L1`, `B_w.true = L2`, `B_w.false = L0`, `S_body.next = L1`.\n- `S_body → S_if S_inc`: `S_if.next = L6`, `S_inc.next = S_body.next = L1`.\n- `S_if → if B_i then S_then else S_else`: `B_i.true = L4`, `B_i.false = L5`, `S_then.next = S_else.next = L6`.\n- `B_i → (a < b) or (c = 0)`: `(a<b).true = L4`, `(a<b).false = L3`; `(c=0).true = L4`, `(c=0).false = L5`.\n\n**2. Dãy lệnh mã ba địa chỉ (15 lệnh):**\n```\nL1: t1 := i + 1\n    if t1 <= n goto L2\n    goto L0\nL2: if a < b goto L4\n    goto L3\nL3: if c = 0 goto L4\n    goto L5\nL4: t2 := s + i\n    s := t2\n    goto L6\nL5: t3 := s - 1\n    s := t3\nL6: t4 := i + 1\n    i := t4\n    goto L1\nL0:\n```\n**3. Kiểm thử:** Với `i = 1, n = 4, a = 5, b = 2, c = 0, s = 0` → `a < b` sai nhưng `c = 0` đúng nên mỗi vòng cộng `i` (`i = 1, 2, 3`) ⇒ kết quả `s = 6, i = 4`. Với `c = 1` → vào nhánh `else` 3 lần ⇒ `s = -3, i = 4`.",
    explanation: "**Dễ mất điểm:** bỏ `goto L6` sau nhánh `then` nên chạy lẫn sang nhánh `else`; quay về `L2` thay vì `L1` nên không kiểm lại điều kiện.",
    ref: "Bài 11 tr.23, 25–35"
  }, {
    id: "ch11-tl4", type: "scenario", level: 4, essay: true, tags: ["sinh-ma-if-while", "nhay-tat"],
    stem: "**Tự luận 4 (Viết ĐNTCP cho `if-then` không có `else` và dịch lồng `if` – `while`).**\nSlide Bài 11 (tr.22) có hình vẽ dòng điều khiển của `S → if B then S₁` nhưng bảng tr.23 chưa liệt kê quy tắc ngữ nghĩa.\n(1) Viết đầy đủ quy tắc ngữ nghĩa ĐNTCP cho `S → if B then S₁`.\n(2) Áp dụng dịch đoạn lệnh lồng nhau sau (với `S.next = L0`):\n```\nif x > 0 and y > 0 then\n  while x < y do\n    x := x + 2\n```",
    images: ["ch11-if"],
    lookup: ["ch11-tr23", "ch11-tr25"],
    parts: [{
      type: "single",
      stem: "(1) Quy tắc ngữ nghĩa chuẩn cho `S → if B then S₁` là gì?",
      options: [
        { id: "a", text: "`B.true = newlabel(); B.false = S.next; S₁.next = S.next; S.code = B.code || label(B.true) || S₁.code`", why: "Đúng theo hình (a) tr.22: không có nhánh `else` nên `B.false = S.next` và không cần sinh lệnh `goto S.next` sau `S₁.code`." },
        { id: "b", text: "`B.true = newlabel(); B.false = newlabel(); S₁.next = S.next; S.code = B.code || label(B.true) || S₁.code || gen('goto' S.next) || label(B.false)`", why: "Tạo thừa cả nhãn `B.false` lẫn lệnh `goto S.next` nhảy ngay sang dòng kế tiếp." },
        { id: "c", text: "`B.true = S.next; B.false = newlabel(); S₁.next = S.next; S.code = B.code || label(B.false) || S₁.code`", why: "Đảo ngược `true`/`false`: chỉ chạy `S₁` khi `B` sai." },
        { id: "d", text: "`B.true = newlabel(); B.false = S.next; S₁.next = B.true; S.code = B.code || label(B.true) || S₁.code`", why: "Đặt `S₁.next = B.true` sẽ biến `if` thành vòng lặp vô hạn nếu trong `S₁` có lệnh nhảy tới `S₁.next`." }
      ],
      answer: ["a"],
      explanation: "So với `if-then-else`, `if-then` không có `S₂` nên `B.false = S.next`, `S₁.next = S.next`, và `S.code = B.code || label(B.true) || S₁.code`."
    }, {
      type: "single",
      stem: "(2) Khi dịch `if x > 0 and y > 0 then while x < y do x := x + 2` (với `S.next = L0`), lệnh nào ở bên trong câu lệnh nhảy trực tiếp về `L0`?",
      options: [
        { id: "a", text: "Cả nhánh sai của `x > 0`, nhánh sai của `y > 0`, và nhánh sai của `x < y` trong `while` đều nhảy thẳng về `L0`", why: "Đúng: `B_if.false = L0` truyền xuống cả `x > 0` và `y > 0` (do `and`); còn `S₁.next = L0` truyền xuống `while` nên `B_while.false = S₁.next = L0`." },
        { id: "b", text: "Chỉ nhánh sai của `x > 0` và `y > 0` nhảy về `L0`; còn `while` nhảy về một nhãn mới trước `L0`", why: "Quy tắc `while` đặt `B_while.false = S₁.next = L0`, không tạo nhãn mới thừa." },
        { id: "c", text: "Chỉ nhánh sai của `x < y` nhảy về `L0`; còn `x > 0` sai nhảy sang kiểm tra `y > 0`", why: "Sai: đây là phép `and`, khi `x > 0` sai phải nhảy tắt ngay ra `L0`." },
        { id: "d", text: "Cuối thân `x := x + 2` cũng nhảy về `L0`", why: "Cuối thân `while` phải nhảy về `begin` (đầu vòng lặp `while`), không nhảy ra `L0`." }
      ],
      answer: ["a"],
      explanation: "Do `B_if.false = S.next = L0` và `S₁.next = S.next = L0`, cả ba đường thoát (điều kiện `and` sai ở vế 1, sai ở vế 2, hoặc kết thúc vòng `while`) đều dùng chung đích `L0`."
    }],
    solution: "**(1) Quy tắc ĐNTCP cho `S → if B then S₁`:**\n```\nB.true  = newlabel()\nB.false = S.next\nS₁.next = S.next\nS.code  = B.code || label(B.true) || S₁.code\n```\n\n**(2) Dịch `if x > 0 and y > 0 then while x < y do x := x + 2` với `S.next = L0`:**\n- Ở `if`: `B_if.true = L2`, `B_if.false = L0`, `S_while.next = L0`.\n- Ở `B_if → (x > 0) and (y > 0)`: `(x>0).true = L1`, `(x>0).false = L0`; `(y>0).true = L2`, `(y>0).false = L0`.\n- Ở `S_while → while (x < y) do (x := x + 2)`: `begin = L3`, `(x<y).true = L4`, `(x<y).false = S_while.next = L0`, `S_assign.next = L3`.\n\n**Dãy lệnh mã ba địa chỉ (9 lệnh):**\n```\n    if x > 0 goto L1\n    goto L0\nL1: if y > 0 goto L2\n    goto L0\nL2:\nL3: if x < y goto L4\n    goto L0\nL4: t1 := x + 2\n    x := t1\n    goto L3\nL0:\n```",
    explanation: "**Cũng chấp nhận:** gộp hai nhãn liền nhau `L2:` và `L3:` thành một, nếu nói rõ.\n\n**Dễ mất điểm:** cho `B.false` một nhãn mới; `if` không có `else` thì điều kiện sai là đi thẳng tới `S.next`. Quên rằng `S₁.next = S.next`, nên điều kiện sai của `while` ra `L0`.",
    ref: "Bài 11 tr.22–25"
  }, {
    id: "ch11-tl5", type: "scenario", level: 4, adv: true, ext: true, essay: true, tags: ["thiet-ke-dntcp", "sinh-ma-if-while"],
    stem: "**Tự luận 5 (Thêm `break` và `continue`).** Mở rộng ngôn ngữ thành:\n```\nS → while B do S₁ | repeat S₁ until B | if B then S₁\n  | S₁ ; S₂ | break | continue | id := E\n```\n`break` thoát khỏi vòng lặp trong cùng bao quanh nó. `continue` bỏ phần còn lại của thân và chuyển tới lần **kiểm điều kiện** kế tiếp của vòng lặp đó.\n(1) Thêm thuộc tính cho `S`, ghi loại (kế thừa / tổng hợp), và viết luật cho mọi sản xuất trên, trừ `id := E`.\n(2) Dịch đoạn dưới với `S.next = L0`.\n(3) Cho `i = 0`, `x = 1`. Tính `i`, `x` khi kết thúc. Nếu ở `repeat` đặt nhầm đích của `continue` là **đầu thân** thì được gì?\n(4) Làm sao phát hiện `break` nằm ngoài mọi vòng lặp?\n```\nrepeat\n  i := i + 1;\n  if i = 5 then continue;\n  if x > 9 then break;\n  x := x + i\nuntil i >= 5\n```\n\n**Thang điểm (10):** (1) 4; (2) 3; (3) 2; (4) 1.",
    lookup: ["ch11-tr23", "ch11-tr25"],
    parts: [{
      type: "single",
      stem: "(1) Trong `S → repeat S₁ until B`, bộ luật nào đúng cho hai thuộc tính mới `brk` (đích của `break`) và `cont` (đích của `continue`)?",
      options: [
        { id: "a", text: "Kế thừa; `S₁.brk = S.next`, `S₁.cont = S₁.next` (nhãn đặt trước `B.code`)", why: "Đúng: thoát ra là tới `S.next`; kiểm điều kiện kế tiếp là tới `B.code`." },
        { id: "b", text: "Kế thừa; `S₁.brk = S.next`, `S₁.cont = begin`", why: "Sai: `begin` là đầu thân, tức là chạy lại thân mà chưa kiểm `B`." },
        { id: "c", text: "Kế thừa; `S₁.brk = S.brk`, `S₁.cont = S.cont`", why: "Sai: như vậy `break` trong vòng lặp này lại thoát vòng lặp **bên ngoài**. Cách truyền nguyên chỉ dùng cho `if` và chuỗi lệnh." },
        { id: "d", text: "Tổng hợp; `S.brk = S₁.brk`, `S.cont = S₁.cont`", why: "Sai: đích nhảy do vòng lặp bao ngoài quyết định, nên phải đưa từ trên xuống." }
      ],
      answer: ["a"],
      explanation: "Với `while`, phép kiểm điều kiện nằm ngay ở `begin` nên `S₁.cont = begin`. Với `repeat`, phép kiểm nằm **sau** thân."
    }, {
      type: "single",
      stem: "(2) Mã của cả đoạn có bao nhiêu lệnh (không đếm nhãn, không bỏ lệnh nhảy trung gian)?",
      options: [
        { id: "a", text: "12", why: "Đúng: 2 (`i := i + 1`) + 3 (`if … continue`) + 3 (`if … break`) + 2 (`x := x + i`) + 2 (`until`)." },
        { id: "b", text: "10", why: "Sai: thiếu hai lệnh `goto` sinh ra cho `continue` và `break`." },
        { id: "c", text: "13", why: "Sai: thêm `goto begin` ở cuối như `while`; `B.code` của `repeat` đã tự nhảy về đầu thân." }
      ],
      answer: ["a"],
      explanation: "Mỗi lệnh `if B then S₁` ở đây gồm 2 lệnh của phép so sánh và 1 lệnh `goto`."
    }, {
      type: "single",
      stem: "(3) Giá trị `(i, x)` khi kết thúc với luật đúng, và với luật đặt nhầm `S₁.cont = begin`?",
      options: [
        { id: "a", text: "Đúng: `(5, 11)`; đặt nhầm: `(6, 11)`", why: "Đúng: luật đúng dừng ngay ở `until` khi `i = 5`; luật nhầm bỏ qua `until`, tăng `i` lên 6 rồi gặp `break` vì `x = 11 > 9`." },
        { id: "b", text: "Cả hai đều `(5, 11)`", why: "Sai: khi `i = 5`, luật nhầm không kiểm `i >= 5` mà chạy lại thân." },
        { id: "c", text: "Đúng: `(5, 16)`; đặt nhầm: `(6, 11)`", why: "Sai: khi `i = 5`, `continue` bỏ qua `x := x + i`, nên `x` vẫn là 11." },
        { id: "d", text: "Đúng: `(5, 11)`; đặt nhầm: lặp mãi", why: "Sai: ở vòng `i = 6`, `x > 9` đúng nên `break` thoát vòng lặp." }
      ],
      answer: ["a"],
      explanation: "Vết của luật đúng: `i = 1, x = 2`; `i = 2, x = 4`; `i = 3, x = 7`; `i = 4, x = 11`; `i = 5` gặp `continue`, kiểm `i >= 5` đúng nên dừng."
    }],
    solution: "**(1)** Hai thuộc tính **kế thừa**: `S.brk` là đích của `break`, `S.cont` là đích của `continue`. Ở gốc `P → S` đặt cả hai là `nil`.\n```\nS → while B do S₁\n    begin = newlabel(); B.true = newlabel(); B.false = S.next\n    S₁.next = begin; S₁.brk = S.next; S₁.cont = begin\n    S.code = label(begin) || B.code || label(B.true)\n             || S₁.code || gen('goto' begin)\nS → repeat S₁ until B\n    begin = newlabel(); S₁.next = newlabel()\n    B.true = S.next; B.false = begin\n    S₁.brk = S.next; S₁.cont = S₁.next\n    S.code = label(begin) || S₁.code || label(S₁.next) || B.code\nS → if B then S₁\n    B.true = newlabel(); B.false = S.next; S₁.next = S.next\n    S₁.brk = S.brk; S₁.cont = S.cont\n    S.code = B.code || label(B.true) || S₁.code\nS → S₁ ; S₂\n    S₁.next = newlabel(); S₂.next = S.next\n    S₁.brk = S₂.brk = S.brk; S₁.cont = S₂.cont = S.cont\n    S.code = S₁.code || label(S₁.next) || S₂.code\nS → break       S.code = gen('goto' S.brk)\nS → continue    S.code = gen('goto' S.cont)\n```\n**(2)** 12 lệnh, `L2` là nhãn đặt trước phép kiểm của `until`:\n```\nL1: t1 := i + 1\n    i := t1\n    if i = 5 goto L3\n    goto L4\nL3: goto L2\nL4: if x > 9 goto L5\n    goto L6\nL5: goto L0\nL6: t2 := x + i\n    x := t2\nL2: if i >= 5 goto L0\n    goto L1\nL0:\n```\n**(3)** Bốn vòng đầu giống nhau ở hai bản:\n```\nVòng   i   x sau vòng\n1      1   2\n2      2   4\n3      3   7\n4      4   11\n```\nVòng 5: `i = 5` nên chạy `continue`.\n- **Luật đúng:** `continue` tới phép kiểm `i >= 5`, đúng nên thoát. Kết quả `i = 5`, `x = 11`.\n- **Đặt nhầm đích là đầu thân:** không kiểm điều kiện mà chạy tiếp `i := i + 1`, được `i = 6`; `i = 5` sai; `x > 9` đúng nên `break`. Kết quả `i = 6`, `x = 11`.\n\n**(4)** Khi dịch `break` mà `S.brk = nil` thì báo lỗi ngữ nghĩa.",
    explanation: "**Cách cho điểm (1):** 2 điểm cho luật ở hai vòng lặp, 1 điểm cho việc truyền qua `if` và chuỗi lệnh, 1 điểm cho luật của `break`, `continue`. **(2):** trừ 1 điểm nếu `continue` không tới `L2` hoặc `break` không tới `L0`. **(3):** 1 điểm mỗi trường hợp.\n\n**Cũng chấp nhận:** dùng ngăn xếp nhãn toàn cục, đẩy khi vào vòng lặp và lấy ra khi hết thân; tên nhãn khác; bỏ các bước nhảy trung gian như `L3: goto L2` nếu nói rõ là đã tối ưu; ở (4) đếm độ sâu vòng lặp.\n\n**Sai hay gặp:** cho `break` nhảy tới `S.next` của chính nó (nhãn đó chỉ là lệnh kế tiếp); quên truyền `brk`, `cont` qua `if`; coi `continue` luôn là nhảy về đầu vòng lặp.\n\n(Phát triển từ đề Western Ontario CS447 2004 về `repeat … until`; phần `break`, `continue` do Claude soạn.)",
    ref: "Bài 11 tr.21–25 (mở rộng ngoài slide)"
  }, {
    id: "ch11-tl6", type: "scenario", level: 4, adv: true, essay: true, tags: ["sinh-ma-if-while", "nhay-tat", "tap-lenh-3ac"],
    stem: "**Tự luận 6 (Vòng lặp duyệt mảng với điều kiện `and`, `or`).** Cho đoạn chương trình:\n```\nwhile i <= n and a[i] <> k do\n  if a[i] < 0 or a[i] > m then i := i + 2\n  else begin s := s + a[i]; i := i + 1 end\n```\n(1) Sinh mã ba địa chỉ theo ĐNTCP (tr.22–26) với `S.next = L0`. Mỗi lần gặp `a[i]` sinh một biến tạm mới; mỗi phép so sánh sinh đúng hai lệnh `if … goto …` và `goto …`.\n(2) Mã có bao nhiêu lệnh và bao nhiêu biến tạm?\n(3) Cho `a[1..6] = 3, -1, 9, 5, 4, 7` và `n = 6`, `k = 7`, `m = 8`, `i = 1`, `s = 0`. Tính `s`, `i` khi dừng và **số lệnh `if`** đã thực hiện.\n(4) Vì sao lệnh `t1 := a[i]` của điều kiện `while` phải đứng sau nhãn của vế phải `and`, không đưa lên đầu vòng lặp?\n\n**Thang điểm (10):** (1) 5; (2) 1; (3) 3; (4) 1.",
    lookup: ["ch11-tr23", "ch11-tr25"],
    parts: [{
      type: "single",
      stem: "(1) Trong điều kiện của `if`, khi `a[i] < 0` **sai** thì mã nhảy tới đâu?",
      options: [
        { id: "a", text: "Tới nhãn đặt trước lệnh lấy `a[i]` lần nữa để so với `m`", why: "Đúng: với `or`, vế trái sai thì phải xét vế phải; mã của vế phải bắt đầu bằng `t3 := a[i]`." },
        { id: "b", text: "Tới nhánh `else` (`s := s + a[i]`)", why: "Sai: đó là luật của `and`; với `or` còn phải xét `a[i] > m`." },
        { id: "c", text: "Tới lệnh `if t3 > m goto …`", why: "Sai: nhảy vào giữa mã của vế phải, khi đó `t3` chưa được tính." },
        { id: "d", text: "Về đầu vòng lặp `L1`", why: "Sai: `L1` là đích sau khi chạy xong thân, không phải đích của điều kiện `if`." }
      ],
      answer: ["a"],
      explanation: "Nhãn `B₁.false` đứng trước **toàn bộ** `B₂.code`, kể cả các lệnh tính toán hạng (tr.25–26)."
    }, {
      type: "single",
      stem: "(2) Số lệnh và số biến tạm?",
      options: [
        { id: "a", text: "20 lệnh, 7 biến tạm", why: "Đúng: 5 (điều kiện `while`) + 6 (điều kiện `if`) + 3 (nhánh `then`) + 3 (`s := s + a[i]`) + 3 (`i := i + 1` và `goto L1`)." },
        { id: "b", text: "16 lệnh, 3 biến tạm", why: "Sai: viết thẳng `a[i]` vào các phép so sánh và phép cộng nên thiếu 4 lệnh lấy phần tử mảng." },
        { id: "c", text: "19 lệnh, 7 biến tạm", why: "Sai: thiếu `goto L1` ở cuối nhánh `then`; khi đó mã chạy xuyên sang nhánh `else`." }
      ],
      answer: ["a"],
      explanation: "Bốn lần gặp `a[i]` cho 4 biến tạm, ba phép cộng cho 3 biến tạm."
    }, {
      type: "single",
      stem: "(3) Giá trị `s`, `i` khi dừng và số lệnh `if` đã thực hiện?",
      options: [
        { id: "a", text: "`s = 12`, `i = 6`, 17 lệnh `if`", why: "Đúng: số lệnh `if` theo `i = 1, 2, 4, 5, 6` là 4, 3, 4, 4, 2." },
        { id: "b", text: "`s = 12`, `i = 6`, 20 lệnh `if`", why: "Sai: tính đủ 4 lệnh `if` cho cả 5 lần, quên nhảy tắt ở `i = 2` và quên rằng `i = 6` chỉ kiểm điều kiện `while`." },
        { id: "c", text: "`s = 12`, `i = 6`, 15 lệnh `if`", why: "Sai: quên 2 lệnh `if` của lần kiểm cuối cùng (`i = 6`)." },
        { id: "d", text: "`s = 19`, `i = 7`, 20 lệnh `if`", why: "Sai: `a[6] = 7 = k` làm vòng lặp dừng, phần tử này không được cộng." }
      ],
      answer: ["a"],
      explanation: "`a[2] = -1` bị bỏ qua và `i` tăng 2, nên `a[3]` không được xét. Tổng là 3 + 5 + 4 = 12."
    }],
    solution: "**(1)** Gắn nhãn (`S.next = L0`):\n- `while`: `begin = L1`, `B.true = L3`, `B.false = L0`, thân có `next = L1`.\n- `i <= n and a[i] <> k`: vế trái đúng thì tới `L2`, sai thì tới `L0`; vế phải đúng thì tới `L3`, sai thì tới `L0`.\n- `if … else`: `B.true = L4`, `B.false = L6`, hai nhánh có `next = L1`.\n- `a[i] < 0 or a[i] > m`: vế trái đúng thì tới `L4`, sai thì tới `L5`; vế phải đúng thì tới `L4`, sai thì tới `L6`.\n- Trong nhánh `else`, lệnh thứ nhất có `next = L7`.\n```\nL1: if i <= n goto L2\n    goto L0\nL2: t1 := a[i]\n    if t1 <> k goto L3\n    goto L0\nL3: t2 := a[i]\n    if t2 < 0 goto L4\n    goto L5\nL5: t3 := a[i]\n    if t3 > m goto L4\n    goto L6\nL4: t4 := i + 2\n    i := t4\n    goto L1\nL6: t5 := a[i]\n    t6 := s + t5\n    s := t6\nL7: t7 := i + 1\n    i := t7\n    goto L1\nL0:\n```\n**(2)** 20 lệnh, 7 biến tạm.\n\n**(3)** `s = 12`, `i = 6`, 17 lệnh `if`:\n- `i = 1`, `a[1] = 3`: 4 lệnh, `s = 3`.\n- `i = 2`, `a[2] = -1`: 3 lệnh (`a[i] < 0` đúng, bỏ qua phép so với `m`), `i = 4`.\n- `i = 4`, `a[4] = 5`: 4 lệnh, `s = 8`.\n- `i = 5`, `a[5] = 4`: 4 lệnh, `s = 12`.\n- `i = 6`, `a[6] = 7 = k`: 2 lệnh, thoát.\n\n**(4)** Nếu không gặp `k`, `i` có thể vượt `n`; khi đó `a[i]` nằm ngoài mảng. Nhảy tắt bảo đảm chỉ đọc `a[i]` khi `i <= n` đúng.",
    explanation: "**Cách cho điểm (1):** điều kiện `while` 1,5; điều kiện `or` 1,5; hai nhánh và các lệnh `goto L1` 2. **(3):** 1 điểm mỗi số.\n\n**Cũng chấp nhận:** tên nhãn khác; bỏ nhãn `L7` vì không lệnh nào nhảy tới; ở (2), số khác nếu khớp với mã ở (1) và mã đó đúng.\n\n**Sai hay gặp:** viết `if a[i] < 0 goto …` (không phải lệnh ba địa chỉ của tr.7–8); `t2 < 0` sai thì nhảy thẳng sang nhánh `else`; ở (4) chỉ nói \"cho nhanh\".\n\n(Bài do Claude soạn theo kiểu đề cuối kỳ, không phải đề chính thức.)",
    ref: "Bài 11 tr.8, 22–26"
  },

  /* ---- Câu cơ bản bổ sung (mức 1–2), thiết kế: design/ch11-co-ban.md ---- */
  {
    id: "ch11-q41", type: "single", level: 1, tags: ["ma-trung-gian"],
    stem: "Mã trung gian được sinh dưới dạng chương trình cho loại máy nào?",
    options: [
      { id: "a", text: "Một máy trừu tượng, không cần biết kiến trúc máy thật", why: "Đúng như trang 5." },
      { id: "b", text: "Đúng loại bộ xử lý đang chạy trình biên dịch", why: "Khi đó mã không còn độc lập với máy." },
      { id: "c", text: "Một máy chỉ có ngăn xếp, không có biến", why: "Mã ba địa chỉ dùng tên biến và tên trung gian." },
      { id: "d", text: "Một ôtômat hữu hạn", why: "Ôtômat dùng để đoán nhận từ tố, không thực hiện chương trình." }
    ],
    answer: ["a"],
    explanation: "Nhờ vậy mã trung gian dùng lại được cho nhiều loại máy đích.",
    ref: "Bài 11 tr.5"
  }, {
    id: "ch11-q42", type: "single", level: 1, tags: ["ma-trung-gian"],
    stem: "Ngôn ngữ trung gian của một trình biên dịch do ai quyết định?",
    options: [
      { id: "a", text: "Người thiết kế trình biên dịch", why: "Đúng như trang 4." },
      { id: "b", text: "Người viết chương trình nguồn", why: "Người viết chương trình không thấy mã trung gian." },
      { id: "c", text: "Nhà sản xuất bộ xử lý", why: "Nhà sản xuất quy định mã máy, không quy định mã trung gian." },
      { id: "d", text: "Tổ chức định nghĩa ngôn ngữ nguồn", why: "Định nghĩa ngôn ngữ nguồn không nói tới mã trung gian." }
    ],
    answer: ["a"],
    explanation: "Vì thế có nhiều lựa chọn: cây cú pháp, ký pháp hậu tố, mã ba địa chỉ.",
    ref: "Bài 11 tr.4"
  }, {
    id: "ch11-q43", type: "table", level: 1, mode: "text", tags: ["ma-ba-dia-chi"],
    stem: "Gõ mã của loại lệnh ba địa chỉ: `SC` = sao chép, `MN` = gán với phép toán một ngôi, `NK` = nhảy không điều kiện, `CD` = nhảy có điều kiện, `CS` = gán có chỉ số.",
    corner: "Lệnh", cols: ["Loại"],
    rows: ["`x := y`", "`x := uminus y`", "`goto L`", "`if x < y goto L`", "`x := y[i]`"],
    answer: { "0|0": "SC", "1|0": "MN", "2|0": "NK", "3|0": "CD", "4|0": "CS" },
    explanation: "Nhìn vế phải và từ `goto` là phân biệt được.",
    ref: "Bài 11 tr.7–8"
  }, {
    id: "ch11-q44", type: "single", level: 2, tags: ["ma-ba-dia-chi", "loi-goi"],
    stem: "Lời gọi thủ tục `p(a, b, c)` với ba biến `a`, `b`, `c` được dịch thành bao nhiêu lệnh ba địa chỉ?",
    options: [
      { id: "a", text: "4 lệnh", why: "Đúng: ba lệnh `param` và một lệnh `call p, 3`." },
      { id: "b", text: "1 lệnh", why: "`call` chỉ ghi tên và số tham số; các tham số phải đưa vào bằng `param`." },
      { id: "c", text: "3 lệnh", why: "Quên lệnh `call`." },
      { id: "d", text: "6 lệnh", why: "Tham số là biến có sẵn, không cần tính ra tên trung gian." }
    ],
    answer: ["a"],
    explanation: "Mã là `param a`, `param b`, `param c`, `call p, 3`.",
    ref: "Bài 11 tr.8"
  }, {
    id: "ch11-q45", type: "single", level: 1, tags: ["bieu-thuc-logic"],
    stem: "Khi dịch biểu thức hỗn hợp như `(a + b) < c`, slide dùng hai ký hiệu không kết thúc `E` và `B` để chỉ gì?",
    options: [
      { id: "a", text: "`E` cho biểu thức số học, `B` cho biểu thức logic", why: "Đúng như trang 26." },
      { id: "b", text: "`E` cho biểu thức logic, `B` cho biểu thức số học", why: "Đảo vai trò của hai ký hiệu." },
      { id: "c", text: "`E` cho vế trái, `B` cho vế phải của phép so sánh", why: "Cả hai vế của phép so sánh đều là biểu thức số học." },
      { id: "d", text: "`E` cho biểu thức, `B` cho khối lệnh", why: "Ở đây `B` là biểu thức logic, không phải khối." }
    ],
    answer: ["a"],
    explanation: "Hai loại biểu thức cần hai cách sinh mã nên được tách riêng.",
    ref: "Bài 11 tr.26"
  }, {
    id: "ch11-q46", type: "single", level: 1, tags: ["sdd-sinh-ma"],
    stem: "Trong các định nghĩa tựa cú pháp của Bài 11, hàm `gen` làm việc gì?",
    options: [
      { id: "a", text: "Sinh ra một lệnh ba địa chỉ", why: "Đúng như trang 9." },
      { id: "b", text: "Sinh ra một tên trung gian mới", why: "Đó là `newtemp`." },
      { id: "c", text: "Sinh ra một nhãn mới", why: "Đó là `newlabel`." },
      { id: "d", text: "Tìm một tên trong bảng ký hiệu", why: "Đó là `lookup`." }
    ],
    answer: ["a"],
    explanation: "Bốn hàm hay bị nhầm: `gen`, `newtemp`, `newlabel`, `lookup`.",
    ref: "Bài 11 tr.9"
  }, {
    id: "ch11-q47", type: "single", level: 2, tags: ["ma-ba-dia-chi"],
    stem: "Lệnh gán `m := p - q / r` được dịch sang mã ba địa chỉ. Lệnh **đầu tiên** là gì?",
    options: [
      { id: "a", text: "`t1 := q / r`", why: "Đúng: phép chia được tính trước." },
      { id: "b", text: "`t1 := p - q`", why: "Phép trừ có độ ưu tiên thấp hơn phép chia." },
      { id: "c", text: "`m := p - q / r`", why: "Vế phải có hai toán tử, không phải lệnh ba địa chỉ." },
      { id: "d", text: "`t1 := p`", why: "Không cần chép biến ra tên trung gian." }
    ],
    answer: ["a"],
    explanation: "Mã đủ: `t1 := q / r`, `t2 := p - t1`, `m := t2`.",
    ref: "Bài 11 tr.6"
  }, {
    id: "ch11-q48", type: "single", level: 2, tags: ["sdd-sinh-ma"],
    stem: "Theo định nghĩa tựa cú pháp ở trang 10, dịch `x := a * b + c` gọi `newtemp` bao nhiêu lần?",
    lookup: ["ch11-tr10"],
    options: [
      { id: "a", text: "2 lần", why: "Đúng: một cho phép nhân, một cho phép cộng." },
      { id: "b", text: "1 lần", why: "Mỗi phép toán cần một tên trung gian riêng." },
      { id: "c", text: "3 lần", why: "Phép gán không gọi `newtemp`." },
      { id: "d", text: "5 lần", why: "Biến dùng luôn tên của nó, không cần tên trung gian." }
    ],
    answer: ["a"],
    explanation: "Số lần gọi bằng số phép toán hai ngôi.",
    ref: "Bài 11 tr.10"
  }, {
    id: "ch11-q49", type: "single", level: 2, tags: ["sdd-sinh-ma"],
    stem: "Với sản xuất `F → ( E )`, định nghĩa tựa cú pháp ở trang 10 làm gì?",
    answerImages: ["ch11-tr10"],
    options: [
      { id: "a", text: "Chép `E.place` và `E.code` sang `F`", why: "Đúng: `F.place = E.place`, `F.code = E.code`." },
      { id: "b", text: "Gọi `newtemp` rồi sinh lệnh chép giá trị của `E`", why: "Dấu ngoặc không làm thay đổi giá trị nên không cần lệnh mới." },
      { id: "c", text: "Sinh hai lệnh ứng với `(` và `)`", why: "Dấu ngoặc chỉ quyết định hình dạng cây, không sinh mã." },
      { id: "d", text: "Đặt `F.code` rỗng", why: "Như vậy sẽ mất mã tính `E`." }
    ],
    answer: ["a"],
    explanation: "Dấu ngoặc đã làm xong việc khi cây cú pháp được dựng.",
    ref: "Bài 11 tr.10"
  }, {
    id: "ch11-q50", type: "single", level: 2, tags: ["bo-bon"],
    stem: "Bộ bốn `(op, arg1, arg2, result)` của lệnh `t3 := a * t1` là gì?",
    options: [
      { id: "a", text: "`(*, a, t1, t3)`", why: "Đúng: kết quả nằm ở trường cuối." },
      { id: "b", text: "`(*, t3, a, t1)`", why: "Đặt kết quả vào `arg1`." },
      { id: "c", text: "`(:=, a, t1, t3)`", why: "`op` là phép toán ở vế phải, ở đây là `*`." },
      { id: "d", text: "`(*, a, t1)`", why: "Thiếu trường `result`; đây là dạng bộ ba." }
    ],
    answer: ["a"],
    explanation: "Bộ bốn ghi rõ tên nhận kết quả.",
    ref: "Bài 11 tr.13"
  }, {
    id: "ch11-q51", type: "single", level: 2, tags: ["bo-ba"],
    stem: "Cho hai bộ ba:\n```\n(0)  +  a    b\n(1)  *  (0)  c\n```\nBộ ba `(1)` tính biểu thức nào?",
    options: [
      { id: "a", text: "`(a + b) * c`", why: "Đúng: `(0)` là kết quả của `a + b`." },
      { id: "b", text: "`a + b * c`", why: "Đọc như thể phép nhân làm trước." },
      { id: "c", text: "`0 * c`", why: "`(0)` là chỉ số của bộ ba, không phải số 0." },
      { id: "d", text: "`(a * b) + c`", why: "Đổi chỗ hai phép toán." }
    ],
    answer: ["a"],
    explanation: "Số trong ngoặc trỏ tới kết quả của bộ ba có số đó.",
    ref: "Bài 11 tr.14"
  }, {
    id: "ch11-q52", type: "single", level: 2, tags: ["sdd-sinh-ma", "bang-ky-hieu"],
    stem: "Trong định nghĩa tựa cú pháp ở trang 16, với `E → id`, nếu `lookup(id.name)` trả về `nil` thì điều gì xảy ra?",
    answerImages: ["ch11-tr16"],
    options: [
      { id: "a", text: "Báo lỗi, vì tên không có trong bảng ký hiệu", why: "Đúng: nhánh `else error`." },
      { id: "b", text: "Thêm tên đó vào bảng ký hiệu rồi dịch tiếp", why: "Quy tắc không tự khai báo hộ." },
      { id: "c", text: "Sinh một tên trung gian thay cho nó", why: "Tên trung gian dùng cho kết quả phép toán." },
      { id: "d", text: "Đặt `E.place = 0`", why: "Không có quy tắc nào như vậy." }
    ],
    answer: ["a"],
    explanation: "`p <> nil` thì `E.place = p`, ngược lại là lỗi.",
    ref: "Bài 11 tr.16–17"
  }, {
    id: "ch11-q53", type: "single", level: 1, tags: ["sdd-sinh-ma"],
    stem: "Thủ tục `emit` khác với việc ghép thuộc tính `code` ở điểm nào?",
    options: [
      { id: "a", text: "`emit` đưa mã thẳng vào tệp, không giữ trong thuộc tính `code`", why: "Đúng như trang 17." },
      { id: "b", text: "`emit` sinh mã máy, còn `code` chứa mã ba địa chỉ", why: "Cả hai đều cho mã ba địa chỉ." },
      { id: "c", text: "`emit` chỉ dùng cho biểu thức logic", why: "Trang 16 dùng `emit` cho lệnh gán." },
      { id: "d", text: "`emit` chạy sau khi đã dựng xong toàn bộ mã", why: "`emit` ghi từng lệnh ngay trong lúc dịch." }
    ],
    answer: ["a"],
    explanation: "Ghi thẳng ra tệp thì không phải chép đi chép lại những xâu mã dài.",
    ref: "Bài 11 tr.17"
  }, {
    id: "ch11-q54", type: "multi", level: 1, partial: true, tags: ["bieu-thuc-logic"],
    stem: "Slide nêu những cách nào để biểu diễn giá trị logic bằng **số**?",
    options: [
      { id: "a", text: "`true` là 1, `false` là 0", why: "Có trên trang 19." },
      { id: "b", text: "Số khác 0 là `true`, 0 là `false`", why: "Có trên trang 19." },
      { id: "c", text: "`true` là 0, `false` là 1", why: "Ngược với quy ước trên slide." },
      { id: "d", text: "Số dương là `true`, số âm là `false`", why: "Slide không nêu; quy ước này cũng không nói số 0 là gì." }
    ],
    answer: ["a", "b"],
    explanation: "Cả hai cách đều coi 0 là sai.",
    ref: "Bài 11 tr.19"
  }, {
    id: "ch11-q55", type: "single", level: 2, tags: ["bieu-thuc-logic"],
    stem: "Dịch `not a and b or c` theo cách biểu diễn bằng số. Lệnh **cuối cùng** là gì?",
    options: [
      { id: "a", text: "`t3 := t2 or c`", why: "Đúng: `or` có độ ưu tiên thấp nhất nên làm sau cùng." },
      { id: "b", text: "`t3 := not t2`", why: "`not` có độ ưu tiên cao nhất, chỉ áp dụng cho `a` và làm đầu tiên." },
      { id: "c", text: "`t3 := t1 and t2`", why: "Coi `b or c` được tính trước `and`." },
      { id: "d", text: "`t3 := b or c`", why: "`b` đã được dùng trong phép `and`." }
    ],
    answer: ["a"],
    explanation: "Thứ tự: `t1 := not a`, `t2 := t1 and b`, `t3 := t2 or c`.",
    ref: "Bài 11 tr.18–19"
  }, {
    id: "ch11-q56", type: "table", level: 1, mode: "text", tags: ["nhan", "cau-truc-dieu-khien"],
    stem: "Ghép mỗi mô tả với nhãn. Gõ `BT` = `B.true`, `BF` = `B.false`, `SN` = `S.next`, `SB` = `S.begin`.",
    corner: "Mô tả", cols: ["Nhãn"],
    rows: ["Nơi nhảy tới khi điều kiện đúng", "Nơi nhảy tới khi điều kiện sai", "Lệnh đầu tiên thực hiện sau mã của `S`", "Lệnh đầu tiên sinh ra cho lệnh `while`"],
    answer: { "0|0": "BT", "1|0": "BF", "2|0": "SN", "3|0": "SB" },
    explanation: "`B.true` và `B.false` gắn với điều kiện; `S.next` và `S.begin` gắn với lệnh.",
    ref: "Bài 11 tr.21"
  }, {
    id: "ch11-q57", type: "single", level: 2, tags: ["cau-truc-dieu-khien"],
    stem: "Với lệnh `if B then S₁` (**không** có `else`), khi `B` sai thì điều khiển đi tới đâu?",
    options: [
      { id: "a", text: "Tới vị trí ngay sau mã của `S₁`", why: "Đúng: nhãn `B.false` đặt ở đó." },
      { id: "b", text: "Tới đầu mã của `S₁`", why: "Đó là `B.true`." },
      { id: "c", text: "Quay lại đầu mã của `B` để tính lại", why: "Chỉ lệnh `while` mới quay lại." },
      { id: "d", text: "Dừng chương trình", why: "Điều kiện sai chỉ có nghĩa là bỏ qua `S₁`." }
    ],
    answer: ["a"],
    explanation: "Không có `else` nên `B.false` trùng với chỗ tiếp theo của lệnh `if`.",
    ref: "Bài 11 tr.22"
  }, {
    id: "ch11-q58", type: "single", level: 1, tags: ["cau-truc-dieu-khien"],
    stem: "Mã của `while B do S₁` kết thúc bằng lệnh nào?",
    options: [
      { id: "a", text: "`goto S.begin`", why: "Đúng: quay lại tính điều kiện." },
      { id: "b", text: "`goto B.true`", why: "Nhảy thẳng vào thân, bỏ qua việc kiểm tra điều kiện." },
      { id: "c", text: "`goto S.next`", why: "Lệnh này làm vòng lặp chỉ chạy một lần." },
      { id: "d", text: "`goto B.false`", why: "`B.false` là lối ra khỏi vòng lặp." }
    ],
    answer: ["a"],
    explanation: "Sau mỗi lần chạy thân phải tính lại `B`.",
    ref: "Bài 11 tr.22–23"
  }, {
    id: "ch11-q59", type: "single", level: 2, tags: ["bieu-thuc-logic", "nhay-tat"],
    stem: "Dịch `B₁ or B₂` theo cách nhảy tắt. Khi chạy mà `B₁` đúng thì sao?",
    options: [
      { id: "a", text: "Nhảy tới `B.true`, không tính `B₂`", why: "Đúng: kết quả đã chắc chắn là đúng." },
      { id: "b", text: "Tính tiếp `B₂` rồi mới nhảy", why: "Đó là cách biểu diễn bằng số." },
      { id: "c", text: "Nhảy tới `B.false`", why: "`B₁` đúng thì cả biểu thức đúng." },
      { id: "d", text: "Tính tiếp `B₂`, bỏ qua kết quả của `B₁`", why: "Đây là việc xảy ra khi `B₁` sai." }
    ],
    answer: ["a"],
    explanation: "Với `or`, chỉ cần `B₂` khi `B₁` sai.",
    ref: "Bài 11 tr.24"
  }, {
    id: "ch11-q60", type: "single", level: 1, tags: ["bieu-thuc-logic", "nhay-tat"],
    stem: "Theo trang 25, với sản xuất `B → true`, `B.code` là gì?",
    answerImages: ["ch11-tr25"],
    options: [
      { id: "a", text: "`goto B.true`", why: "Đúng: hằng đúng thì luôn nhảy tới nhãn đúng." },
      { id: "b", text: "`goto B.false`", why: "Đó là mã của `B → false`." },
      { id: "c", text: "`t1 := 1`", why: "Đó là cách biểu diễn bằng số." },
      { id: "d", text: "Mã rỗng", why: "Không có lệnh nhảy thì điều khiển rơi vào đoạn mã kế tiếp, chưa chắc là `B.true`." }
    ],
    answer: ["a"],
    explanation: "Trong cách nhảy tắt, giá trị logic thể hiện bằng **nơi nhảy tới**.",
    ref: "Bài 11 tr.25"
  }, {
    id: "ch11-q61", type: "single", level: 2, tags: ["bieu-thuc-logic", "nhay-tat"],
    stem: "Biểu thức `x > y` có `B.true = L5`, `B.false = L6`. Mã sinh ra theo cách nhảy tắt là gì?",
    options: [
      { id: "a", text: "`if x > y goto L5` rồi `goto L6`", why: "Đúng quy tắc của `B → id₁ relop id₂`." },
      { id: "b", text: "`if x > y goto L6` rồi `goto L5`", why: "Đảo hai nhãn." },
      { id: "c", text: "`if x > y goto L5` rồi `if x > y goto L6`", why: "Đã sai thì chỉ cần nhảy không điều kiện." },
      { id: "d", text: "`t1 := x > y` rồi `goto L5`", why: "Nhảy tới `L5` mà không xét kết quả so sánh." }
    ],
    answer: ["a"],
    explanation: "Một lệnh nhảy có điều kiện cho trường hợp đúng, một lệnh nhảy cho trường hợp sai.",
    ref: "Bài 11 tr.25, 33"
  }, {
    id: "ch11-q62", type: "single", level: 2, tags: ["cau-truc-dieu-khien", "nhan"],
    stem: "Với `S → S₁ S₂`, nhãn `S₁.next` được đặt ở đâu trong mã của `S`?",
    options: [
      { id: "a", text: "Giữa mã của `S₁` và mã của `S₂`", why: "Đúng: `S₁.code || label(S₁.next) || S₂.code`." },
      { id: "b", text: "Trước mã của `S₁`", why: "Nhảy tới đó là làm lại `S₁`." },
      { id: "c", text: "Sau mã của `S₂`", why: "Đó là `S.next`; nhảy tới đó sẽ bỏ qua `S₂`." },
      { id: "d", text: "Không cần đặt nhãn này", why: "Các lệnh nhảy trong `S₁` cần biết chỗ đi tiếp." }
    ],
    answer: ["a"],
    explanation: "Xong `S₁` thì phải làm `S₂`, nên `S₁.next` là đầu của `S₂`.",
    ref: "Bài 11 tr.23"
  }]
});
