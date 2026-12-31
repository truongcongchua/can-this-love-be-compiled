/* Bài 2 – Các pha chính của chương trình dịch (Slides/unit2.pdf, 17 trang).
   Thiết kế: design/ch02.md (đã duyệt 17/12/2026), độ phủ: design/ch02-coverage.md.
   Quy ước: "→" luật sinh văn phạm, cây cú pháp dạng thụt lề ASCII, quy ước Assembly tr.5 là "OP src, dst"
   (tức dst := dst op src; MOVF src, dst sao chép src → dst).
   Lưu ý phân biệt nguồn: nội dung bám sát Slides/unit2.pdf; các câu lệnh/văn phạm mới (q13–q17, tl1)
   và bài toán kiến trúc M×N vs M+N (q20) là ví dụ/suy luận ứng dụng do AI soạn thêm từ tính chất trên slide.
   Câu cơ bản bổ sung từ q33: design/ch02-co-ban.md (đã duyệt 30/12/2026), kiểm: web/tools/check-co-ban.js.
   adv: true là câu thuộc phần nâng cao, không nằm trong phần luyện mặc định. */

DATA.add({
  id: 2, title: "Các pha chính của chương trình dịch",
  summary: "Mô hình 3 khối và 6 pha trình biên dịch; pha từ vựng (token vs lexeme); pha cú pháp (cây cú pháp, BNF, nhập nhằng); pha ngữ nghĩa; mã trung gian 3 địa chỉ, tối ưu mã và sinh mã đích.",
  notes: [{
    title: "K1. Kiến trúc tổng quan 3 khối và chuỗi 6 pha của trình biên dịch",
    body: "Về cấu trúc bên trong, trình biên dịch gồm **3 khối chính** nối tiếp nhau (tr.2):\n```\nChương trình nguồn ─(từng ký tự)─► [Bộ phân tích từ vựng] ─(từng từ tố)─► [Bộ PTCP & Bộ PTNN] ──► [Bộ sinh mã] ──► Mã đích\n```\n\nTách chi tiết hơn, quá trình dịch đi qua **6 pha** (tr.3–5), minh họa xuyên suốt bằng câu lệnh `Position := Initial + Rate * 60` (tr.5):\n```\nPha                       Nhiệm vụ chính                              Ví dụ tr.5 (Position := Initial + Rate * 60)\n1. Phân tích từ vựng      Nhóm ký tự thành từ tố (token)              id1 := id2 + id3 * num\n2. Phân tích cú pháp      Kiểm tra cú pháp và dựng cây cú pháp        Cây gốc <assignment>, lá: id := id + id * num\n3. Phân tích ngữ nghĩa    Kiểm tra ý nghĩa/kiểu, chèn ép kiểu         Gắn kiểu real/void, chèn inttoreal(60)\n4. Sinh mã trung gian     Dịch sang mã độc lập máy (mã 3 địa chỉ)     4 lệnh (temp1 := inttoreal(60) ... id1 := temp3)\n5. Tối ưu mã              Rút gọn mã trung gian và/hoặc mã đích       2 lệnh (temp1 := id3 * 60.0; id1 := id2 + temp1)\n6. Sinh mã đích           Sinh mã Assembly hoặc mã máy đích ảo        5 lệnh MOVF / MULF / ADDF dùng R1, R2\n```\nTóm tắt: đầu ra của pha trước là đầu vào của pha sau — từ dòng **ký tự** → dãy **từ tố** → **cây cú pháp** → cây đã kiểm **ngữ nghĩa** → **mã trung gian** → **mã tối ưu** → **mã đích**.",
    pitfalls: [
      "**Đánh số pha trên slide không đồng nhất**: tr.4 liệt kê Sinh mã đích trước Tối ưu mã; tr.5 vẽ đủ 6 hộp với Tối ưu mã nằm giữa Sinh mã trung gian và Sinh mã đích; còn tr.6–17 chỉ đánh số 5 pha (Pha 1..5), gộp ý tối ưu độc lập máy vào Pha 4 (tr.16).",
      "Đừng nhầm đầu vào của Bộ phân tích từ vựng (từng **ký tự** của chương trình nguồn) với đầu vào của Bộ phân tích cú pháp (dãy **từ tố**).",
      "Tối ưu mã không chỉ chạy trên mã trung gian: slide tr.4 nêu rõ tối ưu thực hiện với **cả mã trung gian và mã đích**."
    ],
    ref: "Bài 2 tr.2–5, 16–17"
  }, {
    title: "K2. Pha 1 – Phân tích từ vựng: Từ tố (token) và Thể hiện (lexeme)",
    body: "**Bộ từ vựng (Scanner)** là chương trình làm nhiệm vụ phân tích từ vựng, lần lượt xem xét từng ký tự của chương trình nguồn và thực hiện **2 công việc** (tr.3, tr.6):\n1. **Nhóm các ký tự thành từ tố**: **Từ tố (token)** là đơn vị cú pháp được xử lý trong quá trình dịch như một **thực thể không thể chia nhỏ hơn nữa**.\n2. **Nhóm các từ tố theo loại**.\n\nCần phân biệt **Loại từ tố (token)** và **Thể hiện (lexeme)** (chuỗi ký tự cụ thể khớp loại đó trong mã nguồn), qua 5 loại trong bảng tr.7:\n```\nLoại từ tố (token)   Thể hiện (lexeme) mẫu theo slide tr.7\nĐịnh danh            a, chuongtrinh, x1\nTừ khóa              if, else, for\nSố                   -1, -2.3E10\nToán tử              +, -, *, /, =, ==, >>\nDấu phân cách        :, ;, (, )\n```\nVí dụ: trong `Position := Initial + Rate * 60`, chuỗi `Position` là một lexeme thuộc loại **Định danh** (biểu diễn dạng token là `id1`), `:=` là một **Toán tử** không tách rời thành `:` và `=`, còn `60` thuộc loại **Số** (`num`).",
    pitfalls: [
      "Đừng đảo ngược **token** (loại từ tố / đơn vị cú pháp không chia nhỏ) với **lexeme** (chuỗi ký tự cụ thể trong văn bản nguồn).",
      "Không phải mỗi ký tự là 1 token: các toán tử nhiều ký tự như `==`, `>>`, `:=`, `>=` là **một** thực thể từ tố duy nhất.",
      "**Lưu ý về dấu `-` trên slide tr.7**: slide liệt kê `-1`, `-2.3E10` ở hàng **Số**, đồng thời liệt kê `-` ở hàng **Toán tử**. Trong nhiều bộ từ vựng thực tế (như KPL ở Bài 5), dấu `-` được tách thành toán tử riêng để tránh nhầm với phép trừ `a-1`.",
      "Bộ từ vựng chỉ nhận diện từ tố theo mặt chữ và phát hiện ký tự lạ; nó **không** kiểm tra cú pháp hay biến đã khai báo hay chưa."
    ],
    ref: "Bài 2 tr.3, 6–7"
  }, {
    title: "K3. Pha 2 – Phân tích cú pháp, Cây cú pháp và Văn phạm BNF",
    body: "**Bộ phân tích cú pháp (Parser)** kiểm tra xem dãy từ tố từ bộ từ vựng có kết hợp thành những câu lệnh đúng cú pháp hay không (tr.3, tr.8). **Đầu ra** có hai khả năng (tr.9): **Cây phân tích cú pháp** (nếu đúng cú pháp) hoặc **Thông báo lỗi** (nếu sai).\n\nNguyên lý (tr.13): áp dụng liên tục các luật mô tả văn phạm; nếu chuyển thành công giữa xâu vào và ký hiệu đầu thì xâu vào đúng cú pháp (cả cách phân tích từ trên xuống lẫn từ dưới lên đều hướng tới xây dựng cây cú pháp có gốc là ký hiệu đầu).\n\nVí dụ cây phân tích cú pháp cho `Position := Initial + Rate * 60` (tr.10; gốc là `<assignment>`, nút trong là ký hiệu không kết thúc, lá là các từ tố):\n```\n<assignment>\n├─ id\n├─ :=\n└─ <expression>\n   ├─ <expression>\n   │  └─ id\n   ├─ +\n   └─ <expression>\n      ├─ <expression>\n      │  └─ id\n      ├─ *\n      └─ <expression>\n         └─ num\n```\n\n**Biểu diễn văn phạm bằng BNF** dùng 2 loại ký hiệu ở vế phải và chỉ định 1 ký hiệu đầu (tr.11–12):\n- **Ký hiệu kết thúc**: từ tố của ngôn ngữ, **không xuất hiện ở vế trái**.\n- **Ký hiệu không kết thúc**: ký hiệu trung gian mô tả cấu trúc, bọc trong cặp `<>`, **cần xuất hiện ở vế trái của ít nhất một luật**.\n- **Ký hiệu đầu**: ký hiệu không kết thúc ở mức cao nhất, xuất hiện ở **gốc cây** phân tích cú pháp.\n\nVí dụ tập luật BNF (tr.12):\n```\n<assignment> → id := <expression>\n<expression> → <expression> + <expression>\n<expression> → <expression> * <expression>\n<expression> → id\n<expression> → num\n```\n→ Ký hiệu đầu: `<assignment>`; Ký hiệu không kết thúc: `<assignment>`, `<expression>`; Ký hiệu kết thúc: `id`, `:=`, `+`, `*`, `num`.\n\n**Yêu cầu khi xây dựng văn phạm** (tr.14): bao gồm đầy đủ các cấu trúc của chương trình, chặt chẽ (không sinh thừa cấu trúc ngoài ngôn ngữ), và **không nhập nhằng**.",
    pitfalls: [
      "**Lỗi lượng từ trên slide tr.14**: slide viết \"Nếu văn phạm nhập nhằng, xây dựng được nhiều hơn 1 cây cho **mỗi** câu được đưa ra phân tích\". Định nghĩa chuẩn (và Bài 3 tr.20) là **tồn tại ít nhất một câu** có nhiều hơn 1 cây. Bằng chứng ngay trên văn phạm tr.5/12: `id := id + id * num` có **2 cây**, nhưng `id := id` chỉ có **1 cây**!",
      "**Văn phạm minh họa tr.5 & tr.12 thực chất bị nhập nhằng**: vì `<expression> → <expression> + <expression> | <expression> * <expression>` không phân tầng ưu tiên, câu `id := id + id * num` dựng được cả cây tính `*` trước lẫn cây tính `+` trước (chỉ tr.5 vẽ sẵn cây đúng ưu tiên).",
      "**Lỗi chính tả trên slide tr.10**: tiêu đề ghi `Position := Inition + Rate * 60` (`Inition` thay vì `Initial` ở tr.5).",
      "Xây dựng được cây cú pháp chỉ chứng tỏ chương trình **đúng về cú pháp**, chưa đủ để khẳng định đúng ngữ nghĩa."
    ],
    ref: "Bài 2 tr.3, 5, 8–14"
  }, {
    title: "K4. Pha 3 – Phân tích ngữ nghĩa",
    body: "**Phân tích ngữ nghĩa (Semantic Analysis)** phân tích ý nghĩa từng lệnh của ngôn ngữ nguồn (tr.3) bằng cách **duyệt cây cú pháp** để kiểm tra xem mọi cấu trúc ngữ nghĩa có đúng hay không (tr.15).\n\n**Điều kiện để sinh mã** (tr.15): chương trình phải **đúng cả về cú pháp và ngữ nghĩa** mới có thể sinh mã được.\n\nTrên ví dụ `Position := Initial + Rate * 60` (tr.5): giả sử các biến `Position`, `Initial`, `Rate` có kiểu thực (`real`), còn hằng `60` là số nguyên. Khi duyệt cây cú pháp, bộ phân tích ngữ nghĩa gắn thông tin kiểu lên các nút (lá `id` là `real`, gốc `<assignment>` là `void`) và **chèn nút ép kiểu `inttoreal(60)`** để phép nhân và phép cộng cùng thao tác trên kiểu `real`.\n\n**Phân biệt nhanh pha đầu tiên phát hiện từng nhóm lỗi:**\n```\nPha                   Dạng lỗi phát hiện\n1. Từ vựng            Ký tự lạ không thuộc bảng chữ (@, $), chú thích/chuỗi chưa đóng\n2. Cú pháp            Thiếu ngoặc, thiếu dấu ;, hai toán tử đứng sai chỗ (y + * 5), sai cấu trúc lệnh\n3. Ngữ nghĩa          Sai kiểu dữ liệu (chuỗi + số), dùng biến/hàm chưa khai báo, sai số tham số\n```",
    pitfalls: [
      "Lỗi dùng biến chưa khai báo hay cộng sai kiểu vẫn viết đúng dạng cây cú pháp nên là lỗi **ngữ nghĩa**, không phải lỗi cú pháp.",
      "Nút `inttoreal(60)` ở tr.5 được chèn tại pha **Phân tích ngữ nghĩa** (kiểm tra và đồng bộ kiểu), không phải do bộ từ vựng hay bộ tối ưu tạo ra.",
      "Nếu một câu lệnh đúng cú pháp (dựng được cây) nhưng sai ngữ nghĩa (ví dụ `s := \"abc\" + 5`), trình biên dịch vẫn dừng báo lỗi ở Pha 3 và **không** sinh mã."
    ],
    ref: "Bài 2 tr.3, 5, 15"
  }, {
    title: "K5. Pha 4–5 & Tối ưu mã – Mã trung gian, Tối ưu mã và Sinh mã đích",
    body: "**1. Sinh mã trung gian (Pha 4, tr.4, 16):**\n- Chuyển chương trình nguồn (sau khi đã kiểm cú pháp và ngữ nghĩa) sang chương trình tương đương trong **ngôn ngữ trung gian**, thường là **mã 3 địa chỉ** (mỗi lệnh tối đa 3 toán hạng).\n- **Mã trung gian** là mã máy **độc lập** tương tự với tập lệnh trong máy, không phụ thuộc máy đích nên **dễ tối ưu** và giúp giảm thời gian thực thi chương trình đích.\n\n**2. Tối ưu mã (tr.4–5, 16):**\n- Thực hiện với **cả mã trung gian** (độc lập máy) **và mã đích** (phụ thuộc máy) để chương trình hiệu quả hơn.\n- Trên ví dụ tr.5, 4 lệnh mã 3 địa chỉ được rút gọn còn 2 lệnh:\n```\nTrước tối ưu (4 lệnh)              Sau tối ưu (2 lệnh)\ntemp1 := inttoreal(60)              temp1 := id3 * 60.0\ntemp2 := id3 * temp1                id1 := id2 + temp1\ntemp3 := id2 + temp2\nid1 := temp3\n```\n  → Hai cải tiến: (i) tính sẵn `inttoreal(60)` thành hằng thực `60.0` lúc biên dịch; (ii) bỏ biến tạm `temp3` thừa bằng cách gán trực tiếp kết quả vào `id1`.\n\n**3. Sinh mã đích (Pha 5, tr.4–5, 17):**\n- **Vào**: biểu diễn trung gian của chương trình nguồn (đã tối ưu hoặc chưa).\n- **Ra**: chương trình đích ở một trong hai dạng: **Mã Assembly** hoặc **Mã mô phỏng trên máy đích ảo**.\n- Minh họa Assembly trên tr.5 (theo quy ước `OP src, dst`, tức `dst := dst op src`):\n```\nMOVF id3, R2        ; R2 := id3\nMULF #60.0, R2      ; R2 := R2 * 60.0\nMOVF id2, R1        ; R1 := id2\nADDF R2, R1         ; R1 := R1 + R2\nMOVF R1, id1        ; id1 := R1\n```",
    pitfalls: [
      "**Lỗi mất ký tự trên slide tr.5**: hình vẽ Bộ sinh mã in dòng thứ 2 là `MULF #60.0, R` (bị cắt mất chữ số `2` của thanh ghi `R2`). Dựa vào `MOVF id3, R2` ở dòng 1 và `ADDF R2, R1` ở dòng 4, lệnh đúng phải là `MULF #60.0, R2`.",
      "Pha sinh mã đích không chỉ xuất mã nhị phân/Assembly của CPU vật lý: slide tr.17 nêu rõ đầu ra có thể là **Mã mô phỏng trên máy đích ảo** (như máy ngăn xếp KPL ở Bài 13).",
      "Tối ưu mã giúp chương trình chạy nhanh/gọn hơn nhưng **không được làm thay đổi ngữ nghĩa** (ưu tiên phép toán, kết quả tính) của chương trình; nếu bỏ qua bước tối ưu, trình biên dịch vẫn sinh được mã đúng.",
      "Chú ý quy ước `OP src, dst` ở tr.5: toán hạng thứ nhất là nguồn (`src`), toán hạng thứ hai là đích nhận kết quả (`dst`), ngược với cú pháp Intel (`dst, src`)."
    ],
    ref: "Bài 2 tr.4–5, 16–17"
  }],

  questions: [
  /* ======================= MỨC 1 – NHỚ ======================= */
  {
    id: "ch2-q01", type: "single", level: 1, tags: ["cac-pha-bien-dich"],
    stem: "Theo sơ đồ các thành phần chính của trình biên dịch (tr.2–3), **đầu vào trực tiếp** của Bộ phân tích từ vựng và Bộ phân tích cú pháp lần lượt là gì?",
    answerImages: ["ch02-thanh-phan"],
    options: [
      { id: "a", text: "Bộ phân tích từ vựng nhận từng **ký tự** của chương trình nguồn; Bộ phân tích cú pháp nhận dãy **từ tố (token)**", why: "Đúng theo chú thích \"xem xét từng ký tự\" và \"xem xét từng từ tố\" ở trang 2–3." },
      { id: "b", text: "Bộ phân tích từ vựng nhận dãy **từ tố (token)**; Bộ phân tích cú pháp nhận từng **ký tự**", why: "Sai: đã đảo ngược đầu vào của hai bộ phân tích." },
      { id: "c", text: "Bộ phân tích từ vựng nhận **cây phân tích cú pháp**; Bộ phân tích cú pháp nhận **mã trung gian**", why: "Sai: cây cú pháp là đầu ra của Bộ phân tích cú pháp (đưa cho Bộ phân tích ngữ nghĩa), còn mã trung gian sinh ra ở pha sau." },
      { id: "d", text: "Cả hai bộ đều nhận trực tiếp **mã Assembly** từ bộ sinh mã", why: "Sai: Assembly là đầu ra ở cuối quá trình dịch (Pha 5), không phải đầu vào của hai pha đầu." }
    ],
    answer: ["a"],
    explanation: "Bộ phân tích từ vựng đọc lần lượt từng **ký tự** để gom thành dãy **từ tố (token)**; Bộ phân tích cú pháp nhận dãy từ tố đó để kiểm tra cấu trúc câu lệnh.",
    ref: "Bài 2 tr.2–3"
  }, {
    id: "ch2-q02", type: "single", level: 1, tags: ["tu-to-lexeme"],
    stem: "Trong pha Phân tích từ vựng, **từ tố (token)** và **thể hiện (lexeme)** khác nhau như thế nào?",
    options: [
      { id: "a", text: "Từ tố là đơn vị cú pháp không thể chia nhỏ hơn nữa (nhóm theo loại); thể hiện là chuỗi ký tự cụ thể trong mã nguồn tương ứng loại từ tố đó", why: "Đúng theo định nghĩa trang 6 và bảng phân biệt trang 7." },
      { id: "b", text: "Từ tố là một chuỗi ký tự cụ thể trong văn bản nguồn; thể hiện là loại ngữ pháp trừu tượng của cả câu lệnh", why: "Sai: đã đảo ngược khái niệm token và lexeme, đồng thời lexeme tương ứng một từ tố chứ không phải cả câu lệnh." },
      { id: "c", text: "Từ tố luôn có độ dài đúng 1 ký tự; thể hiện luôn có độ dài từ 2 ký tự trở lên", why: "Sai: các toán tử `==`, `>>`, `:=` hay từ khóa `else`, số `-2.3E10` đều là 1 từ tố duy nhất." },
      { id: "d", text: "Từ tố chỉ dùng cho biến định danh; thể hiện chỉ dùng cho dấu phân cách", why: "Sai: cả 5 loại (Định danh, Từ khóa, Số, Toán tử, Dấu phân cách) đều là loại từ tố và đều có các thể hiện tương ứng." }
    ],
    answer: ["a"],
    explanation: "Trang 6 định nghĩa từ tố là đơn vị cú pháp được xử lý như một thực thể không thể chia nhỏ hơn nữa, rồi nhóm theo loại (Định danh, Từ khóa, Số, Toán tử, Dấu phân cách); trang 7 minh họa mỗi loại bằng các thể hiện (lexeme) cụ thể.",
    ref: "Bài 2 tr.6–7"
  }, {
    id: "ch2-q03", type: "multi", level: 1, partial: true, tags: ["bnf", "van-pham"],
    stem: "Chọn **tất cả** các phát biểu đúng về các loại ký hiệu trong biểu diễn văn phạm bằng **BNF** ở Bài 2.",
    options: [
      { id: "a", text: "Ký hiệu kết thúc là từ tố của ngôn ngữ và không xuất hiện ở vế trái", why: "Đúng theo trang 11." },
      { id: "b", text: "Ký hiệu không kết thúc là ký hiệu trung gian mô tả cấu trúc, thường bao trong cặp `<>` và xuất hiện ở vế trái của ít nhất một luật", why: "Đúng theo trang 11." },
      { id: "c", text: "Ký hiệu đầu là ký hiệu không kết thúc ở mức cao nhất và xuất hiện ở gốc cây phân tích cú pháp", why: "Đúng theo trang 12." },
      { id: "d", text: "Ký hiệu kết thúc bắt buộc phải xuất hiện ở vế trái của ít nhất một luật BNF", why: "Sai: đó là đặc điểm của **ký hiệu không kết thúc**; ký hiệu kết thúc không xuất hiện ở vế trái." },
      { id: "e", text: "Ký hiệu đầu là một ký hiệu kết thúc đặc biệt luôn nằm ở lá của cây cú pháp", why: "Sai: ký hiệu đầu phải là ký hiệu **không kết thúc** nằm ở **gốc** cây cú pháp." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Trong BNF (tr.11–12): vế phải dùng ký hiệu kết thúc (từ tố, không ở vế trái) và ký hiệu không kết thúc (bọc `<>`, xuất hiện ở vế trái ≥ 1 luật); ký hiệu đầu là ký hiệu không kết thúc ở mức cao nhất nằm tại gốc cây.",
    ref: "Bài 2 tr.11–12"
  }, {
    id: "ch2-q04", type: "single", level: 1, tags: ["phan-tich-ngu-nghia"],
    stem: "Nhiệm vụ của pha **Phân tích ngữ nghĩa** và điều kiện để trình biên dịch chuyển sang sinh mã là gì?",
    options: [
      { id: "a", text: "Duyệt cây phân tích cú pháp để kiểm tra mọi cấu trúc ngữ nghĩa; chương trình phải đúng **cả về cú pháp và ngữ nghĩa** mới sinh mã được", why: "Đúng theo nội dung trang 15." },
      { id: "b", text: "Đọc từng ký tự để kiểm tra chính tả từ khóa; chỉ cần không có lỗi từ vựng là sinh mã được", why: "Sai: đọc ký tự là việc của bộ từ vựng, còn sinh mã đòi hỏi đúng cả cú pháp và ngữ nghĩa." },
      { id: "c", text: "Chỉ cần dựng được cây phân tích cú pháp là có thể sinh mã ngay mà không cần kiểm tra ngữ nghĩa", why: "Sai: trang 15 nhấn mạnh phải đúng **cả về cú pháp và ngữ nghĩa** mới sinh mã được." },
      { id: "d", text: "Phân bổ thanh ghi vật lý trước rồi mới dựng cây phân tích cú pháp", why: "Sai: phân bổ thanh ghi thuộc pha sau (sinh mã đích / tối ưu phụ thuộc máy), sau khi đã kiểm tra cú pháp và ngữ nghĩa." }
    ],
    answer: ["a"],
    explanation: "Pha Phân tích ngữ nghĩa duyệt cây cú pháp để kiểm tra tính đúng đắn về ngữ nghĩa (như kiểu dữ liệu, khai báo); chỉ khi đúng cả cú pháp lẫn ngữ nghĩa thì mới sinh mã được.",
    ref: "Bài 2 tr.3, 15"
  }, {
    id: "ch2-q05", type: "multi", level: 1, partial: true, tags: ["ma-trung-gian-tong-quan", "toi-uu-ma-tong-quan", "sinh-ma-dich-tong-quan"],
    stem: "Chọn **tất cả** các phát biểu đúng về **Sinh mã trung gian**, **Tối ưu mã** và **Sinh mã đích** trong Bài 2.",
    options: [
      { id: "a", text: "Mã trung gian (thường là mã 3 địa chỉ) không phụ thuộc máy nên dễ tối ưu", why: "Đúng theo trang 4 và trang 16." },
      { id: "b", text: "Tối ưu mã được thực hiện với cả mã trung gian và mã đích nhằm làm chương trình hiệu quả hơn", why: "Đúng theo trang 4." },
      { id: "c", text: "Pha Sinh mã đích nhận đầu vào là biểu diễn trung gian và cho ra Mã Assembly hoặc Mã mô phỏng trên máy đích ảo", why: "Đúng theo trang 17." },
      { id: "d", text: "Mã trung gian phụ thuộc chặt chẽ vào tập thanh ghi của một CPU vật lý cụ thể", why: "Sai: trang 4 và 16 khẳng định mã trung gian là mã máy **độc lập**, không phụ thuộc máy đích." },
      { id: "e", text: "Đầu ra của pha Sinh mã đích chỉ có thể là mã nhị phân CPU vật lý, không bao giờ sinh mã cho máy đích ảo", why: "Sai: trang 17 liệt kê hai dạng đầu ra của pha Sinh mã đích là **Mã Assembly** và **Mã mô phỏng trên máy đích ảo**." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Mã trung gian (thường là mã 3 địa chỉ) độc lập với máy đích nên tối ưu được độc lập máy; tối ưu mã áp dụng trên cả mã trung gian và mã đích; pha Sinh mã đích nhận biểu diễn trung gian để sinh Mã Assembly hoặc Mã mô phỏng trên máy đích ảo.",
    ref: "Bài 2 tr.4, 16–17"
  },

  /* ======================= MỨC 2 – HIỂU ======================= */
  {
    id: "ch2-q06", type: "order", level: 2, tags: ["cac-pha-bien-dich"],
    stem: "Theo sơ đồ quá trình dịch một câu lệnh (tr.5), hãy sắp xếp **6 pha của trình biên dịch** theo đúng thứ tự thực hiện từ đầu vào mã nguồn đến đầu ra mã máy.",
    answerImages: ["ch02-qua-trinh"],
    items: [
      { id: "p1", text: "Phân tích từ vựng" },
      { id: "p2", text: "Phân tích cú pháp" },
      { id: "p3", text: "Phân tích ngữ nghĩa" },
      { id: "p4", text: "Sinh mã trung gian" },
      { id: "p5", text: "Tối ưu mã" },
      { id: "p6", text: "Sinh mã đích" }
    ],
    answerOrder: ["p1", "p2", "p3", "p4", "p5", "p6"],
    explanation: "Chuỗi 6 pha trên sơ đồ trang 5 là: Phân tích từ vựng → Phân tích cú pháp → Phân tích ngữ nghĩa → Sinh mã trung gian → Tối ưu mã → Sinh mã đích. (Lưu ý: trang 4 liệt kê Sinh mã đích trước Tối ưu mã khi giới thiệu khái niệm, còn trang 5 thể hiện đúng thứ tự luồng xử lý.)",
    ref: "Bài 2 tr.3–5"
  }, {
    id: "ch2-q07", type: "table", level: 2, mode: "text", tags: ["cac-pha-bien-dich"],
    stem: "Xét ví dụ dịch câu lệnh `Position := Initial + Rate * 60` ở trang 5. Ghép từng **kết quả đầu ra** dưới đây với đúng **pha** đã tạo ra nó. Gõ mã: `TV` = Phân tích từ vựng, `CP` = Phân tích cú pháp, `NN` = Phân tích ngữ nghĩa, `MG` = Sinh mã trung gian, `TU` = Tối ưu mã.",
    answerImages: ["ch02-qua-trinh"],
    corner: "Kết quả trung gian trên sơ đồ tr.5", cols: ["Mã pha tạo ra"],
    rows: [
      "id1 := id2 + id3 * num",
      "Cây gốc <assignment> chưa gắn kiểu và chưa có inttoreal(60)",
      "Cây gốc <assignment> có kiểu real/void và nút inttoreal(60)",
      "4 lệnh: temp1 := inttoreal(60); temp2 := id3 * temp1; temp3 := id2 + temp2; id1 := temp3",
      "2 lệnh: temp1 := id3 * 60.0; id1 := id2 + temp1"
    ],
    answer: { "0|0": "TV", "1|0": "CP", "2|0": "NN", "3|0": "MG", "4|0": "TU" },
    explanation: "Dãy token `id1 := id2 + id3 * num` là đầu ra của `TV`; cây cú pháp thuần chưa có thông tin kiểu là đầu ra của `CP`; cây đã gắn kiểu và chèn `inttoreal(60)` là đầu ra của `NN`; 4 lệnh mã 3 địa chỉ là đầu ra của `MG`; bản rút gọn còn 2 lệnh là đầu ra của `TU`.",
    ref: "Bài 2 tr.5"
  }, {
    id: "ch2-q08", type: "table", level: 2, mode: "text", tags: ["tu-to-lexeme"],
    stem: "Dựa vào bảng các loại từ tố trong slide trang 7, hãy phân loại 5 **thể hiện (lexeme)** sau vào đúng **loại từ tố**. Gõ mã: `DD` = Định danh, `TK` = Từ khóa, `SO` = Số, `TT` = Toán tử, `PC` = Dấu phân cách.",
    lookup: ["ch02-loai-tu-to"],
    corner: "Thể hiện (lexeme)", cols: ["Loại từ tố"],
    rows: ["chuongtrinh", "else", "-2.3E10", "==", ";"],
    answer: { "0|0": "DD", "1|0": "TK", "2|0": "SO", "3|0": "TT", "4|0": "PC" },
    explanation: "Theo bảng trang 7: `chuongtrinh` là Định danh (`DD`), `else` là Từ khóa (`TK`), `-2.3E10` là Số (`SO`), `==` là Toán tử (`TT`), và `;` là Dấu phân cách (`PC`).",
    ref: "Bài 2 tr.7"
  }, {
    id: "ch2-q09", type: "single", level: 2, tags: ["cay-cu-phap"],
    stem: "Quan sát cây phân tích cú pháp của câu lệnh `Position := Initial + Rate * 60` (tr.9–10, 13). Nhận định nào sau đây **đúng**?",
    images: ["ch02-cay"],
    options: [
      { id: "a", text: "Xây dựng được cây có gốc `<assignment>` và các lá khớp dãy từ tố `id := id + id * num` chứng tỏ câu lệnh đúng về mặt cú pháp", why: "Đúng theo nguyên lý trang 9 và cây minh họa trang 10." },
      { id: "b", text: "Xây dựng được cây phân tích cú pháp chứng tỏ câu lệnh đã đúng cả về cú pháp lẫn ngữ nghĩa", why: "Sai: cây phân tích cú pháp chỉ kiểm chứng phần cú pháp; ngữ nghĩa được kiểm tra khi duyệt cây ở Pha 3." },
      { id: "c", text: "Gốc của cây phân tích cú pháp này là toán tử gán `:=`, còn `<assignment>` là một nút lá", why: "Sai: gốc cây là ký hiệu đầu `<assignment>`, còn các từ tố kết thúc như `:=`, `id`, `num` nằm ở lá." },
      { id: "d", text: "Cây phân tích cú pháp này do Bộ phân tích từ vựng trực tiếp tạo ra từ từng ký tự", why: "Sai: Bộ phân tích từ vựng chỉ tạo dãy từ tố; Bộ phân tích cú pháp mới dựng cây." }
    ],
    answer: ["a"],
    explanation: "Trang 9 nêu rõ việc xây dựng được cây phân tích cú pháp chứng tỏ chương trình đúng về cú pháp; ở trang 10, gốc cây là `<assignment>` (ký hiệu đầu) và các lá từ trái sang phải là dãy từ tố của câu lệnh.",
    ref: "Bài 2 tr.9–10, 13"
  }, {
    id: "ch2-q10", type: "table", level: 2, mode: "text", tags: ["bnf", "van-pham"],
    stem: "Xét ví dụ tập luật BNF ở trang 12:\n```\n<assignment> → id := <expression>\n<expression> → <expression> + <expression>\n<expression> → <expression> * <expression>\n<expression> → id\n<expression> → num\n```\nPhân loại 6 ký hiệu sau bằng cách gõ mã: `DAU` = Ký hiệu đầu (cũng là ký hiệu không kết thúc), `KKT` = Ký hiệu không kết thúc (không phải ký hiệu đầu), `KT` = Ký hiệu kết thúc.",
    corner: "Ký hiệu", cols: ["Phân loại BNF"],
    rows: ["<assignment>", "<expression>", "id", ":=", "*", "num"],
    answer: { "0|0": "DAU", "1|0": "KKT", "2|0": "KT", "3|0": "KT", "4|0": "KT", "5|0": "KT" },
    explanation: "`<assignment>` xuất hiện ở vế trái mức cao nhất (gốc cây tr.5, 10) nên là ký hiệu đầu (`DAU`); `<expression>` bọc `<>` và xuất hiện ở vế trái nhưng không phải ký hiệu đầu nên là `KKT`; các từ tố `id`, `:=`, `*`, `num` (cùng `+`) không xuất hiện ở vế trái nên đều là ký hiệu kết thúc (`KT`).",
    ref: "Bài 2 tr.11–12"
  }, {
    id: "ch2-q11", type: "single", level: 2, tags: ["phan-tich-ngu-nghia"],
    stem: "Trong sơ đồ dịch câu lệnh `Position := Initial + Rate * 60` (tr.5), vì sao pha **Phân tích ngữ nghĩa** lại chèn thêm nút `inttoreal(60)` vào cây?",
    images: ["ch02-qua-trinh"],
    options: [
      { id: "a", text: "Vì các biến được khai báo kiểu thực (`real`) còn `60` là hằng nguyên, nên cần ép kiểu `60` sang `real` để các phép toán nhất quán kiểu", why: "Đúng: pha ngữ nghĩa kiểm tra kiểu và bổ sung chuyển đổi kiểu trước khi sinh mã." },
      { id: "b", text: "Vì bộ phân tích từ vựng nhận nhầm `60` thành định danh nên pha ngữ nghĩa phải đổi lại", why: "Sai: bộ từ vựng đã nhận đúng `60` là `num`." },
      { id: "c", text: "Vì tập luật BNF ở trang 5 cấm dùng hằng `num` cùng toán tử `*`", why: "Sai: luật `<expression> → <expression> * <expression>` và `<expression> → num` hoàn toàn cho phép `*` với `num` về mặt cú pháp." },
      { id: "d", text: "Vì pha Tối ưu mã yêu cầu đổi mọi hằng số thành lời gọi hàm để dễ tối ưu", why: "Sai: ngược lại, pha Tối ưu mã ở bước sau đã tính sẵn `inttoreal(60)` thành hằng `60.0`." }
    ],
    answer: ["a"],
    explanation: "Trên cây ngữ nghĩa tr.5, `Position`, `Initial`, `Rate` có kiểu `real` còn `60` là số nguyên. Pha Phân tích ngữ nghĩa kiểm tra tương thích kiểu và chèn `inttoreal(60)` để phép nhân `Rate * 60` cùng kiểu `real`.",
    ref: "Bài 2 tr.5, 15"
  }, {
    id: "ch2-q12", type: "multi", level: 2, partial: true, tags: ["toi-uu-ma-tong-quan", "ma-trung-gian-tong-quan"],
    stem: "Quan sát bước chuyển từ **Mã trung gian** sang **Mã sau tối ưu** ở trang 5:\n```\nMã trung gian (4 lệnh)            Sau tối ưu (2 lệnh)\ntemp1 := inttoreal(60)            temp1 := id3 * 60.0\ntemp2 := id3 * temp1              id1 := id2 + temp1\ntemp3 := id2 + temp2\nid1 := temp3\n```\nChọn **tất cả** các nhận định đúng về bước tối ưu này.",
    answerImages: ["ch02-qua-trinh"],
    options: [
      { id: "a", text: "Đã tính trước phép chuyển đổi `inttoreal(60)` thành hằng số thực `60.0` lúc biên dịch", why: "Đúng: thay vì gọi `inttoreal(60)` khi chạy, hằng `60.0` được dùng trực tiếp." },
      { id: "b", text: "Đã loại bỏ biến tạm `temp3` dư thừa bằng cách gán trực tiếp kết quả phép cộng vào `id1`", why: "Đúng: hai lệnh `temp3 := id2 + temp2; id1 := temp3` được gộp gọn thành `id1 := id2 + temp1`." },
      { id: "c", text: "Các tối ưu này thực hiện trên mã trung gian nên hoàn toàn độc lập với máy đích", why: "Đúng theo trang 4 và 16: mã trung gian độc lập máy nên dễ tối ưu trước khi phụ thuộc vào CPU." },
      { id: "d", text: "Đã đổi thứ tự tính toán thành cộng `id2 + id3` trước rồi mới nhân `60.0`", why: "Sai: tối ưu giữ nguyên thứ tự tính `id3 * 60.0` trước rồi mới cộng vào `id2`." },
      { id: "e", text: "Đã phân bổ trực tiếp các thanh ghi phần cứng `R1`, `R2` ngay trong 2 lệnh sau tối ưu", why: "Sai: `R1`, `R2` chỉ xuất hiện ở bước **Bộ sinh mã** (Mã đích) phía dưới, không có trong 2 lệnh mã trung gian." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Bước tối ưu trên tr.5 rút gọn từ 4 lệnh xuống 2 lệnh nhờ gấp hằng `inttoreal(60) → 60.0` và bỏ biến tạm `temp3` dư thừa, giữ nguyên ngữ nghĩa biểu thức và vẫn độc lập với máy đích.",
    ref: "Bài 2 tr.4–5, 16"
  },

  /* ======================= MỨC 3 – VẬN DỤNG ======================= */
  {
    id: "ch2-q13", type: "table", level: 3, mode: "text", tags: ["tu-to-lexeme"],
    stem: "Xét câu lệnh mới dưới đây và phân loại 6 **thể hiện (lexeme)** được trích ra vào đúng **loại từ tố**. Gõ mã: `DD` = Định danh, `TK` = Từ khóa, `SO` = Số, `TT` = Toán tử, `PC` = Dấu phân cách.\n```\nwhile (count >= 10) sum := sum + step;\n```",
    corner: "Thể hiện trích từ câu lệnh", cols: ["Loại từ tố"],
    rows: ["while", "(", "count", ">=", "10", ":="],
    answer: { "0|0": "TK", "1|0": "PC", "2|0": "DD", "3|0": "TT", "4|0": "SO", "5|0": "TT" },
    explanation: "`while` là Từ khóa (`TK`); `(` là Dấu phân cách (`PC`); `count` là Định danh (`DD`); `>=` và `:=` là các Toán tử (`TT`) ghép liền không chia nhỏ thành 2 token; `10` là Số (`SO`).",
    ref: "Bài 2 tr.6–7"
  }, {
    id: "ch2-q14", type: "cloze", level: 3, tags: ["bnf", "van-pham"],
    stem: "Cho tập luật BNF mới mô tả một câu lệnh điều kiện rút gọn (ví dụ ngoài slide):\n```\n<stmt>   → if <cond> then <assign>\n<cond>   → id < num | id == num\n<assign> → id := num\n```\nHãy chọn đúng thành phần để hoàn thiện bản phân tích BNF của văn phạm này.",
    code: `- Ký hiệu đầu (gốc cây cú pháp): {{b1}}
- Ký hiệu không kết thúc nằm ở vế phải của <stmt> và xuất hiện ở vế trái luật 2: {{b2}}
- Ký hiệu kết thúc thuộc phép gán trong <assign> (ngoài id và num): {{b3}}`,
    blanks: [
      { id: "b1", choices: ["<stmt>", "<cond>", "if"], answer: "<stmt>" },
      { id: "b2", choices: ["<cond>", "then", "<stmt>"], answer: "<cond>" },
      { id: "b3", choices: [":=", "==", "<assign>"], answer: ":=" }
    ],
    explanation: "- `<stmt>` là ký hiệu không kết thúc ở mức cao nhất mô tả cả câu lệnh nên là **ký hiệu đầu** (`if` là từ khóa kết thúc).\n- Luật 2 có vế trái là `<cond>` (ký hiệu không kết thúc xuất hiện ở vế phải của `<stmt>`).\n- Trong `<assign> → id := num`, ngoài `id` và `num` chỉ còn ký hiệu kết thúc `:=` (`==` nằm trong `<cond>`, còn `<assign>` là ký hiệu không kết thúc).",
    ref: "Bài 2 tr.11–12"
  }, {
    id: "ch2-q15", type: "table", level: 3, mode: "text", tags: ["cac-pha-bien-dich", "phan-tich-ngu-nghia"],
    stem: "Giả sử trong một ngôn ngữ tương tự Pascal ở Bài 2, biến `x`, `y` đã khai báo kiểu `real`, biến `s` đã khai báo kiểu chuỗi (`string`), còn biến `z` **chưa từng được khai báo**. Hãy xác định **pha đầu tiên** phát hiện lỗi cho từng đoạn lệnh mới sau. Gõ mã: `TV` = Phân tích từ vựng, `CP` = Phân tích cú pháp, `NN` = Phân tích ngữ nghĩa.",
    corner: "Đoạn lệnh có lỗi", cols: ["Pha phát hiện đầu tiên"],
    rows: [
      "x := 10 @ y;",
      "x := y + * 5;",
      "x := s + 5;",
      "x := z + 1;",
      "if (x > 0 y := 1;"
    ],
    answer: { "0|0": "TV", "1|0": "CP", "2|0": "NN", "3|0": "NN", "4|0": "CP" },
    explanation: "- `x := 10 @ y;` chứa ký tự lạ `@` không thuộc bảng chữ từ vựng → bắt ở **Từ vựng (`TV`)**.\n- `x := y + * 5;` và `if (x > 0 y := 1;` có các token hợp lệ nhưng sai cấu trúc văn phạm (hai toán tử liền nhau `+ *`, thiếu dấu `)`) → bắt ở **Cú pháp (`CP`)**.\n- `x := s + 5;` (cộng chuỗi với số) và `x := z + 1;` (dùng biến `z` chưa khai báo) đều đúng hình thức ngữ pháp nhưng vi phạm kiểm tra kiểu/khai báo → bắt ở **Ngữ nghĩa (`NN`)**.",
    ref: "Bài 2 tr.3, 6–15"
  }, {
    id: "ch2-q16", type: "cloze", level: 3, tags: ["ma-trung-gian-tong-quan", "toi-uu-ma-tong-quan"],
    stem: "Cho câu lệnh mới `Total := Base + Count * 10` (các biến `Total`, `Base`, `Count` đều kiểu `real` ứng với `id1`, `id2`, `id3`; hằng `10` kiểu nguyên; phép `*` ưu tiên hơn `+`). Điền 4 chỗ trống để hoàn thiện mã 3 địa chỉ **trước tối ưu** và **sau tối ưu**.",
    code: `/* Trước tối ưu (4 lệnh) */
temp1 := {{b1}}(10)
temp2 := id3 * {{b2}}
temp3 := id2 + temp2
id1 := temp3

/* Sau tối ưu (2 lệnh) */
temp1 := id3 * {{b3}}
{{b4}} := id2 + temp1`,
    blanks: [
      { id: "b1", choices: ["inttoreal", "realtoint", "num"], answer: "inttoreal" },
      { id: "b2", choices: ["temp1", "temp2", "id2"], answer: "temp1" },
      { id: "b3", choices: ["10.0", "10", "temp3"], answer: "10.0" },
      { id: "b4", choices: ["id1", "temp2", "temp3"], answer: "id1" }
    ],
    explanation: "- Vì `Count` (`id3`) có kiểu `real` còn `10` nguyên, pha ngữ nghĩa chèn `inttoreal(10)` → `temp1 := inttoreal(10)`, rồi `temp2 := id3 * temp1`.\n- Sau tối ưu: `inttoreal(10)` gấp thành hằng thực `10.0`, đồng thời bỏ biến tạm `temp3` thừa để gán thẳng vào `id1`: `id1 := id2 + temp1`.",
    ref: "Bài 2 tr.4–5, 16"
  }, {
    id: "ch2-q17", type: "single", level: 3, tags: ["sinh-ma-dich-tong-quan"],
    stem: "Cho đoạn mã trung gian đã tối ưu cho biểu thức mới `id1 := id2 * (id3 - 2.5)`:\n```\ntemp1 := id3 - 2.5\nid1 := id2 * temp1\n```\nÁp dụng đúng quy ước Assembly của trang 5 (`MOVF src, dst` chép `src → dst`; `SUBF src, dst` tính `dst := dst - src`; `MULF src, dst` tính `dst := dst * src`), đoạn lệnh nào sinh mã đích **chính xác**?",
    options: [
      { id: "a", text: "```\nMOVF id3, R2\nSUBF #2.5, R2\nMOVF id2, R1\nMULF R2, R1\nMOVF R1, id1\n```", why: "Đúng: `R2 := id3 - 2.5`, sau đó `R1 := id2 * R2` và gán vào `id1`." },
      { id: "b", text: "```\nMOVF id3, R2\nSUBF #2.5, R1\nMOVF id2, R1\nMULF R2, R1\nMOVF R1, id1\n```", why: "Sai: dòng 2 trừ vào thanh ghi `R1` chưa được khởi tạo (và bị ghi đè ngay ở dòng 3), thành ra tính `id2 * id3`." },
      { id: "c", text: "```\nMOVF id3, R2\nMULF id2, R2\nSUBF #2.5, R2\nMOVF R2, id1\n```", why: "Sai ngữ nghĩa: tính `(id3 * id2) - 2.5` thay vì `id2 * (id3 - 2.5)`." },
      { id: "d", text: "```\nMOVF id3, R2\nSUBF #2.5, R2\nMOVF id2, R1\nMULF R2, R1\nMOVF id1, R1\n```", why: "Sai ở lệnh cuối: `MOVF id1, R1` đảo ngược nguồn và đích (chép giá trị cũ của `id1` vào `R1` thay vì ghi kết quả ra `id1`)." }
    ],
    answer: ["a"],
    explanation: "Lần vết từng lệnh của đáp án đúng: `R2 := id3` → `R2 := R2 - 2.5 = id3 - 2.5` → `R1 := id2` → `R1 := R1 * R2 = id2 * (id3 - 2.5)` → `id1 := R1`.",
    ref: "Bài 2 tr.5, 17"
  },

  /* ======================= MỨC 4 – VẬN DỤNG CAO ======================= */
  {
    id: "ch2-q18", type: "scenario", level: 4, tags: ["nhap-nhang", "bnf", "cay-cu-phap"],
    stem: "Xét tập luật BNF xuất hiện ở trang 5 và trang 12:\n```\n<assignment> → id := <expression>\n<expression> → <expression> + <expression>\n<expression> → <expression> * <expression>\n<expression> → id | num\n```",
    parts: [{
      type: "single",
      stem: "(a) Trang 14 viết: \"Nếu văn phạm nhập nhằng, xây dựng được nhiều hơn 1 cây cho **mỗi** câu được đưa ra phân tích\". Dựa trên định nghĩa chuẩn và văn phạm trên, nhận định nào **chính xác**?",
      options: [
        { id: "a", text: "Slide sai ở chữ **\"mỗi\"**: chuẩn phải là **tồn tại ít nhất một câu** có > 1 cây; văn phạm trên nhập nhằng (`id := id + id * num` có 2 cây) nhưng câu `id := id` chỉ có đúng 1 cây", why: "Đúng: phản ví dụ `id := id` bác bỏ lượng từ \"mỗi câu\", còn `id := id + id * num` chứng minh văn phạm vẫn nhập nhằng." },
        { id: "b", text: "Slide hoàn toàn chính xác: vì văn phạm trên nhập nhằng nên câu `id := id` cũng dựng được ít nhất 2 cây khác nhau", why: "Sai: `id := id` chỉ áp dụng được đúng 1 trình tự luật `<assignment> → id := <expression>` rồi `<expression> → id`." },
        { id: "c", text: "Văn phạm trên hoàn toàn **không** nhập nhằng vì mỗi câu chỉ sinh ra 1 cây duy nhất", why: "Sai: với `id := id + id * num`, `<expression>` có thể bung `+` ở trên hoặc `*` ở trên → 2 cây khác nhau." },
        { id: "d", text: "Câu `id := id` có 2 cây khác nhau nếu phân tích từ dưới lên thay vì từ trên xuống", why: "Sai: chiều phân tích không tạo thêm cây mới nếu cấu trúc suy dẫn của câu là duy nhất." }
      ],
      answer: ["a"],
      explanation: "Định nghĩa chuẩn (Bài 3 tr.20): văn phạm nhập nhằng nếu **tồn tại ít nhất một xâu** có ≥ 2 cây phân tích cú pháp, không phải mọi xâu đều có > 1 cây."
    }, {
      type: "single",
      stem: "(b) Vì văn phạm trên nhập nhằng, giả sử cho câu lệnh `Position := Initial + Rate * 60` (`Initial = 10.0`, `Rate = 2.0`), Bộ phân tích cú pháp chọn cây đặt phép `+` ở tầng sâu hơn (gần lá hơn) phép `*`. Điều gì xảy ra ở các pha tiếp theo?",
      options: [
        { id: "a", text: "Pha Cú pháp và Ngữ nghĩa vẫn chấp nhận bình thường, nhưng mã đích sinh ra sẽ tính `(Initial + Rate) * 60 = 720.0` thay vì `130.0`", why: "Đúng: cây vẫn hợp lệ về cú pháp/ngữ nghĩa (cùng kiểu `real`), nên sai lệch độ ưu tiên đi thẳng tới mã đích." },
        { id: "b", text: "Bộ phân tích từ vựng sẽ báo lỗi ngay khi thấy `+` đứng trước `*`", why: "Sai: bộ từ vựng chỉ tách từng token rời rạc, không biết cây cú pháp hay độ ưu tiên toán tử." },
        { id: "c", text: "Pha Phân tích ngữ nghĩa chắc chắn báo lỗi sai kiểu vì `+` không được nằm dưới `*`", why: "Sai: cả `Initial + Rate` lẫn kết quả nhân `60.0` đều hợp lệ về kiểu `real`, pha ngữ nghĩa không phát hiện được sai ý định ưu tiên." },
        { id: "d", text: "Pha Tối ưu mã sẽ tự động sửa cây cú pháp lại thành `Initial + (Rate * 60)`", why: "Sai: tối ưu mã làm việc trên mã 3 địa chỉ đã sinh từ cây ngữ nghĩa và phải bảo toàn ý nghĩa của mã đó." }
      ],
      answer: ["a"],
      explanation: "Đây là lý do trang 14 nhấn mạnh văn phạm phải **không nhập nhằng**: văn phạm nhập nhằng có thể sinh ra một cây hợp lệ về cú pháp và kiểu nhưng biểu diễn sai độ ưu tiên phép toán (`720.0` thay vì `130.0`)."
    }],
    explanation: "Phân tích hai hệ quả quan trọng xung quanh tính nhập nhằng: (1) bắt lỗi lượng từ \"mỗi câu\" ở tr.14 bằng phản ví dụ `id := id` vs `id := id + id * num`; (2) thấy rõ tác động dây chuyền khi chọn nhầm cây cú pháp sang pha ngữ nghĩa và sinh mã.",
    ref: "Bài 2 tr.5, 12, 14"
  }, {
    id: "ch2-q19", type: "scenario", level: 4, tags: ["sinh-ma-dich-tong-quan", "toi-uu-ma-tong-quan", "cac-pha-bien-dich"],
    stem: "Trên sơ đồ dịch câu lệnh ở trang 5, cột bên trái ghi đoạn mã của **Bộ sinh mã** (5 dòng lệnh Assembly cho `temp1 := id3 * 60.0; id1 := id2 + temp1`) như sau:\n```\n1) MOVF id3, R2\n2) MULF #60.0, R\n3) MOVF id2, R1\n4) ADDF R2, R1\n5) MOVF R1, id1\n```",
    images: ["ch02-qua-trinh"],
    parts: [{
      type: "single",
      stem: "(a) Đoạn mã trên slide bị một lỗi in ở dòng nào, và sửa lại như thế nào mới khớp đúng với các dòng lệnh còn lại?",
      options: [
        { id: "a", text: "Dòng 2 thiếu số hiệu thanh ghi: `MULF #60.0, R` phải là `MULF #60.0, R2` để nhân vào giá trị `id3` vừa nạp ở dòng 1 và cộng với `R1` ở dòng 4", why: "Đúng: dòng 1 nạp `id3` vào `R2`, dòng 4 cộng `R2` vào `R1`, nên dòng 2 bắt buộc nhân `#60.0` vào `R2`." },
        { id: "b", text: "Dòng 4 sai thanh ghi: phải sửa thành `ADDF R1, R2` và giữ nguyên dòng 2 là `MULF #60.0, R`", why: "Sai: `R` không phải tên thanh ghi hợp lệ (chỉ có `R1`, `R2`), và nếu đích của dòng 4 là `R2` thì dòng 5 `MOVF R1, id1` sẽ lưu thiếu kết quả." },
        { id: "c", text: "Dòng 1 sai thứ tự: phải là `MOVF R2, id3`", why: "Sai: quy ước ở tr.5 là `MOVF src, dst`; cần nạp giá trị `id3` vào thanh ghi `R2`." },
        { id: "d", text: "Không có lỗi nào: `R` là tên viết tắt chuẩn cho thanh ghi chứa kết quả cuối `id1`", why: "Sai: `R` bị mất chữ số `2` (trong Dragon Book gốc dòng này là `MULF #60.0, R2`)." }
      ],
      answer: ["a"],
      explanation: "Lần vết thanh ghi trên 5 dòng cho thấy chỉ dùng hai thanh ghi `R1` và `R2`; dòng 2 trên hình slide bị cắt mất số `2` ở cuối (`R` thay vì `R2`)."
    }, {
      type: "single",
      stem: "(b) Đối chiếu trang 4, trang 5 và trang 16–17 về vai trò và vị trí của pha **Tối ưu mã**, nhận định nào dưới đây là đánh giá **đúng nhất**?",
      options: [
        { id: "a", text: "Tối ưu mã có thể áp dụng ở cả mức mã trung gian (độc lập máy) lẫn mã đích (phụ thuộc máy); nếu bỏ qua bước tối ưu, trình biên dịch vẫn sinh được mã đúng ngữ nghĩa nhưng dài/chậm hơn", why: "Đúng theo tr.4–5, 16: bỏ tối ưu chỉ làm giảm hiệu quả, không làm sai tính đúng đắn của chương trình." },
        { id: "b", text: "Tối ưu mã bắt buộc phải chạy trước Sinh mã trung gian, ngay trên dãy từ tố", why: "Sai: dãy từ tố chưa kiểm tra cú pháp/ngữ nghĩa; tối ưu mã làm việc với mã trung gian và mã đích." },
        { id: "c", text: "Nếu không có pha Tối ưu mã, Bộ sinh mã không thể tạo ra bất kỳ lệnh Assembly nào đúng ngữ nghĩa", why: "Sai: từ 4 lệnh mã trung gian chưa tối ưu vẫn sinh được Assembly tương đương (chỉ tốn thêm lệnh/thanh ghi tạm)." },
        { id: "d", text: "Tối ưu mã chỉ thực hiện được trên mã đích Assembly, hoàn toàn không làm được trên mã trung gian", why: "Sai: ngược lại, tr.4 và 16 nhấn mạnh mã trung gian độc lập máy nên **dễ tối ưu**." }
      ],
      answer: ["a"],
      explanation: "Tối ưu mã là pha nâng cao hiệu quả thực thi ở cả tầng mã trung gian lẫn mã đích (tr.4, tr.16), trong đó tr.5 minh họa rõ phần tối ưu độc lập máy nằm ngay sau Sinh mã trung gian.",
      ref: "Bài 2 tr.4–5, 16–17"
    }],
    explanation: "Kiểm tra khả năng đọc đối chiếu mã Assembly với mã trung gian để phát hiện lỗi in trên slide tr.5, đồng thời hiểu đúng bản chất không bắt buộc về mặt ngữ nghĩa nhưng quan trọng về hiệu năng của pha Tối ưu mã.",
    ref: "Bài 2 tr.4–5, 16–17"
  }, {
    id: "ch2-q20", type: "scenario", level: 4, tags: ["ma-trung-gian-tong-quan", "sinh-ma-dich-tong-quan", "cac-pha-bien-dich"],
    stem: "(Suy luận ứng dụng từ tính chất mã trung gian độc lập máy tr.4, 16 và đầu ra sinh mã đích tr.17 — không phải công thức in sẵn trong slide.)\nMột nhóm kỹ sư muốn xây dựng hệ thống biên dịch hỗ trợ đồng thời **3 ngôn ngữ nguồn** (`KPL`, `C-Mini`, `Pascal-Mini`) chạy trên **4 nền tảng đích** (`x86`, `ARM`, `RISC-V`, và `máy đích ảo VM`).",
    parts: [{
      type: "single",
      stem: "(a) Nếu không dùng mã trung gian mà viết bộ biên dịch dịch thẳng từng cặp `(ngôn ngữ nguồn → nền tảng đích)`, họ cần xây dựng bao nhiêu bộ dịch riêng biệt so với thiết kế dùng chung **một mã trung gian 3 địa chỉ**?",
      options: [
        { id: "a", text: "Dịch thẳng cần `3 × 4 = 12` bộ dịch; dùng mã trung gian chỉ cần `3` phần phân tích (tạo IR) + `4` bộ sinh mã đích = `7` thành phần, dùng chung phần tối ưu độc lập máy", why: "Đúng: tách phần phụ thuộc ngôn ngữ nguồn (front-end) khỏi phần phụ thuộc máy đích (back-end) qua IR giảm từ `M × N` xuống `M + N`." },
        { id: "b", text: "Cả hai cách đều cần đúng `3 × 4 = 12` bộ tối ưu và `12` bộ sinh mã đích như nhau", why: "Sai: nhờ mã trung gian không phụ thuộc máy, mỗi ngôn ngữ chỉ cần 1 phần phân tích sinh IR và mỗi máy đích chỉ cần 1 bộ sinh mã đích từ IR." },
        { id: "c", text: "Dùng mã trung gian chỉ cần đúng `1` bộ phân tích từ vựng duy nhất cho cả 3 ngôn ngữ nguồn khác cú pháp", why: "Sai: 3 ngôn ngữ nguồn có luật từ vựng/cú pháp/ngữ nghĩa khác nhau nên vẫn cần 3 phần phân tích riêng (tổng `3 + 4 = 7`)." },
        { id: "d", text: "Dịch thẳng chỉ cần `3 + 4 = 7` bộ dịch, còn dùng mã trung gian mới tốn `12` bộ dịch", why: "Sai: đã đảo ngược số lượng thành phần của hai kiến trúc." }
      ],
      answer: ["a"],
      explanation: "Nhờ mã trung gian không phụ thuộc máy đích (tr.4, 16), các pha đầu của mỗi ngôn ngữ nguồn hội tụ về 1 biểu diễn IR chung, sau đó nối với từng bộ sinh mã đích — giảm bài toán từ `M × N` xuống `M + N`."
    }, {
      type: "single",
      stem: "(b) Khi hệ thống mở rộng thêm mục tiêu thứ 5 là **một máy đích ảo mới** (tương tự đầu ra nêu ở tr.17), những thành phần/pha nào giữ nguyên được và pha nào phải viết mới?",
      options: [
        { id: "a", text: "Giữ nguyên Từ vựng, Cú pháp, Ngữ nghĩa, Sinh mã trung gian và bộ tối ưu độc lập máy; chỉ viết mới pha **Sinh mã đích** (và tối ưu đặc thù cho máy ảo mới nếu có)", why: "Đúng: các pha đầu và mã trung gian độc lập hoàn toàn với máy đích; chỉ Pha 5 Sinh mã đích phụ thuộc nền tảng mới." },
        { id: "b", text: "Phải viết lại toàn bộ từ Pha 1 Từ vựng đến Pha 5 cho cả 3 ngôn ngữ nguồn", why: "Sai: từ vựng, cú pháp, ngữ nghĩa chỉ phụ thuộc ngôn ngữ nguồn, không phụ thuộc máy đích." },
        { id: "c", text: "Giữ nguyên Pha 5 Sinh mã đích cũ vì máy đích ảo không cần bộ sinh mã đích", why: "Sai: trang 17 chỉ rõ đầu ra của Pha 5 Sinh mã đích bao gồm cả **Mã mô phỏng trên máy đích ảo**." },
        { id: "d", text: "Chỉ cần viết lại Pha 1 Phân tích từ vựng để nhận thêm tên thanh ghi của máy ảo mới", why: "Sai: chương trình nguồn không chứa thanh ghi máy đích; việc ánh xạ sang tập lệnh máy ảo mới thuộc Pha 5." }
      ],
      answer: ["a"],
      explanation: "Khi thêm một máy đích mới (kể cả máy đích ảo ở tr.17), chỉ cần bổ sung một bộ **Sinh mã đích** đọc từ mã trung gian đã có; toàn bộ các pha trước và tối ưu độc lập máy được tái sử dụng cho cả 3 ngôn ngữ nguồn."
    }],
    explanation: "Liên kết tính chất \"mã trung gian không phụ thuộc máy nên dễ tối ưu\" (tr.4, 16) với đầu ra của pha Sinh mã đích (Assembly hoặc mã mô phỏng máy đích ảo, tr.17) vào bài toán thiết kế trình biên dịch thực tế `M + N`.",
    ref: "Bài 2 tr.2–5, 16–17"
  },

  /* ======================= ĐỀ NÂNG CAO =======================
     Thiết kế: design/ch02-nang-cao.md (đã duyệt 23/12/2026).
     Kiểm chứng: web/tools/check-ch02-nang-cao.js. */
  {
    id: "ch2-q21", type: "table", level: 3, adv: true, mode: "text", tags: ["nang-cao", "tu-to-lexeme"],
    stem: "Mỗi dòng mã có bao nhiêu **từ tố**? Quy ước:\n- Bộ từ vựng luôn lấy từ tố **dài nhất** có thể.\n- Toán tử gồm `:=`, `+`, `++`, `-`, `*`, `/`, `>`, `>=`, `>>`.\n- Số viết không kèm dấu, có thể có phần mũ.\n- Cả chuỗi trong nháy kép là một từ tố.\n- Khoảng trắng và chú thích `/* */` bị bỏ.",
    corner: "Dòng mã", cols: ["Số từ tố"],
    rows: ["a:=b+++c;", "if(x1>=10)y:=x1>>2;", "s := \"a + b := 1\"; /* x := 2; */", "whilex := while1+while 1;", "x:=3.14E2-y3;"],
    answer: { "0|0": "7", "1|0": "12", "2|0": "4", "3|0": "7", "4|0": "6" },
    explanation: "1. **7:** `a` `:=` `b` `++` `+` `c` `;`. Gặp `+++`, bộ từ vựng lấy `++` trước rồi mới tới `+`.\n2. **12:** `if` `(` `x1` `>=` `10` `)` `y` `:=` `x1` `>>` `2` `;`.\n3. **4:** `s` `:=` chuỗi `;`. Không tách bên trong chuỗi và chú thích.\n4. **7:** `whilex` `:=` `while1` `+` `while` `1` `;`. `whilex` và `while1` là định danh vì lấy dài nhất; chỉ `while` đứng riêng mới là từ khóa.\n5. **6:** `x` `:=` `3.14E2` `-` `y3` `;`.\n\nTheo dạng đề GATE CSE 2000 và UW CSE 401 (giữa kỳ 23sp, câu 2), ví dụ do Claude soạn.",
    ref: "Bài 2 tr.6–7"
  }, {
    id: "ch2-q22", type: "table", level: 3, adv: true, mode: "text", tags: ["nang-cao", "cac-pha-bien-dich", "phan-tich-ngu-nghia"],
    stem: "Pha **đầu tiên** nào phát hiện lỗi của mỗi đoạn mã? Gõ `TV` = từ vựng, `CP` = cú pháp, `NN` = ngữ nghĩa, `CHAY` = qua được cả ba pha phân tích, lỗi chỉ lộ khi chạy.\n\nQuy ước:\n- `n`, `m` nguyên; `x` thực; hàm `f` có đúng một tham số nguyên.\n- `var`, `if`, `then` là từ khóa; `>`, `=`, `>=` đều là toán tử.\n- Số hệ 16 viết `0x` rồi các chữ số `0`–`9`, `A`–`F`. Số viết liền với chữ cái không hợp lệ là lỗi từ vựng.\n- Chuỗi phải đóng trên cùng dòng.\n- Trình biên dịch không tính trước giá trị biểu thức.",
    corner: "Đoạn mã", cols: ["Pha đầu tiên"],
    rows: ["n := 0x1G;", "if n > = 3 then n := 0;", "n := f(1, m);", "var := n + 1;", "x := 10 / (m - m);", "n := \"12;"],
    answer: { "0|0": "TV", "1|0": "CP", "2|0": "NN", "3|0": "CP", "4|0": "CHAY", "5|0": "TV" },
    explanation: "1. **TV:** `G` không phải chữ số hệ 16.\n2. **CP:** có khoảng trắng nên thành hai từ tố `>` và `=`. Từng từ tố đều hợp lệ, nhưng không được đứng liền nhau.\n3. **NN:** đúng dạng lời gọi hàm, chỉ sai số tham số.\n4. **CP:** `var` là từ tố hợp lệ (từ khóa), nhưng lệnh gán phải bắt đầu bằng định danh.\n5. **CHAY:** đúng cú pháp, đúng kiểu; mẫu số bằng 0 chỉ lộ khi chạy.\n6. **TV:** chuỗi không đóng.\n\nTheo dạng đề Princeton COS 320 (giữa kỳ 2017, câu 5), ví dụ do Claude soạn.",
    ref: "Bài 2 tr.3, 6–15"
  }, {
    id: "ch2-q23", type: "scenario", level: 4, adv: true, ext: true, tags: ["nang-cao", "ranh-gioi-pha", "tu-to-lexeme", "cac-pha-bien-dich"],
    stem: "(Đề đã nêu đủ quy tắc cần dùng.)\nBộ từ vựng của một ngôn ngữ bỏ mọi khoảng trắng và dấu xuống dòng, không gửi chúng sang pha sau. Người ta thêm hai quy tắc:\n- **QT1:** nếu từ tố cuối dòng là định danh, số hoặc `)` thì tự chèn `;` vào cuối dòng.\n- **QT2:** lệnh `if` không có `else` được coi như có nhánh `else` rỗng.",
    parts: [{
      type: "single",
      stem: "(a) Nên cài mỗi quy tắc ở pha nào?",
      options: [
        { id: "a", text: "QT1 ở từ vựng, QT2 ở cú pháp", why: "Đúng: chỉ bộ từ vựng thấy chỗ xuống dòng; còn muốn biết `if` có `else` hay không thì phải biết lệnh kết thúc ở đâu." },
        { id: "b", text: "Cả hai ở từ vựng", why: "Sai: bộ từ vựng không biết `else` nào thuộc `if` nào." },
        { id: "c", text: "Cả hai ở cú pháp", why: "Sai: dấu xuống dòng đã bị bỏ trước khi tới bộ cú pháp nên không cài được QT1." },
        { id: "d", text: "QT1 ở cú pháp, QT2 ở ngữ nghĩa", why: "Sai: bộ cú pháp không còn thấy dấu xuống dòng, còn cấu trúc `if … else` là việc của cú pháp." }
      ],
      answer: ["a"],
      explanation: "Quy tắc nên nằm ở pha **có đủ thông tin** để áp dụng: chỗ xuống dòng chỉ bộ từ vựng thấy, cấu trúc lệnh thì bộ cú pháp mới biết."
    }, {
      type: "table", mode: "text",
      stem: "(b) Áp dụng QT1 cho đoạn sau:\n```\nx := a\n+ b\ny := f(\nc)\n```",
      corner: "Đại lượng", cols: ["Số lượng"],
      rows: ["Số dấu ; được chèn", "Tổng số từ tố sau khi chèn"],
      answer: { "0|0": "3", "1|0": "14" },
      explanation: "Chèn sau `a`, `b` và `)`; dòng 3 kết thúc bằng `(` nên không chèn. Dãy thu được: `x := a ; + b ; y := f ( c ) ;`, gồm 11 từ tố gốc và 3 dấu `;`."
    }, {
      type: "single",
      stem: "(c) Mọi lệnh ở đây phải có dạng `định danh := biểu thức ;`, và biểu thức không bắt đầu bằng dấu. Chuyện gì xảy ra với đoạn mã ở câu (b)?",
      options: [
        { id: "a", text: "Lỗi cú pháp tại `+`; đưa `+` lên cuối dòng 1 thì hết lỗi", why: "Đúng: khi đó dòng 1 kết thúc bằng toán tử nên không bị chèn `;`." },
        { id: "b", text: "Lỗi từ vựng tại `+`", why: "Sai: `+` là từ tố hợp lệ." },
        { id: "c", text: "Lỗi cú pháp tại `f(`", why: "Sai: dòng 3 kết thúc bằng `(` nên không bị chèn `;`, lời gọi `f(c)` vẫn nguyên vẹn." },
        { id: "d", text: "Không có lỗi, hai dòng đầu được dịch thành `x := a + b`", why: "Sai: dấu `;` đã ngắt lệnh ngay sau `a`." }
      ],
      answer: ["a"],
      explanation: "Sau khi chèn, `x := a ;` là một lệnh trọn vẹn, nên lệnh tiếp theo bắt đầu bằng `+` là sai cú pháp."
    }],
    explanation: "Một quy tắc ở pha từ vựng có thể làm lộ lỗi ở pha cú pháp: bộ từ vựng chèn `;` mà không biết câu lệnh đã hết hay chưa.\n\nTheo dạng đề Toronto CSC488 (giữa kỳ 2015, câu 3), tình huống và ví dụ do Claude soạn.",
    ref: "Bài 2 tr.2–3, 6, 8"
  }, {
    id: "ch2-q24", type: "scenario", level: 4, adv: true, ext: true, tags: ["nang-cao", "ranh-gioi-pha", "tu-to-lexeme", "bnf"],
    stem: "(Đề đã nêu đủ quy tắc cần dùng.)\nMột ngôn ngữ **không dành riêng** từ khóa: được đặt tên biến là `if`, `then`. Văn phạm:\n```\n<stmt>   → if <cond> then <assign> | <assign>\n<cond>   → id = id\n<assign> → id := id\n```\nXét câu:\n```\nif if = then then then := if\n```",
    parts: [{
      type: "single",
      stem: "(a) Vai trò của sáu từ `if`/`then`, theo thứ tự xuất hiện, là gì? (`TK` = từ khóa, `DD` = định danh)",
      options: [
        { id: "a", text: "`TK DD DD TK DD DD`", why: "Đúng: khớp `if id = id then id := id`." },
        { id: "b", text: "`TK DD TK DD DD DD`", why: "Sai: coi `then` đầu tiên là từ khóa thì `<cond>` mất vế phải." },
        { id: "c", text: "`TK DD DD DD TK DD`", why: "Sai: không còn từ khóa `then` ngay sau `<cond>`." },
        { id: "d", text: "`TK TK TK TK TK TK`", why: "Sai: đây là kết quả của bộ từ vựng chỉ so mặt chữ; câu sẽ sai cú pháp." }
      ],
      answer: ["a"],
      explanation: "Câu có `:=` ở gần cuối và bắt đầu bằng hai từ liền nhau nên phải theo luật `if <cond> then <assign>`. Khớp từng vị trí: `if` `id` `=` `id` `then` `id` `:=` `id`."
    }, {
      type: "single",
      stem: "(b) Thành phần nào có đủ thông tin để phân biệt từ khóa với định danh ở đây?",
      options: [
        { id: "a", text: "Bộ phân tích cú pháp, nhờ vị trí của từ trong câu lệnh", why: "Đúng: hai lần xuất hiện có mặt chữ giống hệt nhau, chỉ khác vị trí." },
        { id: "b", text: "Bộ phân tích từ vựng, nhờ quy tắc lấy từ tố dài nhất", why: "Sai: các từ này dài bằng nhau dù là từ khóa hay định danh." },
        { id: "c", text: "Bộ phân tích ngữ nghĩa, nhờ biết biến tên `if` đã khai báo", why: "Sai: biết có biến đó vẫn không biết chỗ nào là biến; hơn nữa phải có cây cú pháp mới tới được pha này." },
        { id: "d", text: "Không pha nào, vì câu có nhiều cây cú pháp", why: "Sai: chỉ có đúng một cách gán vai trò hợp văn phạm." }
      ],
      answer: ["a"],
      explanation: "Phần lớn ngôn ngữ **dành riêng** từ khóa chính là để bộ từ vựng tự quyết định được, không cần nhìn ngữ cảnh."
    }],
    explanation: "Khi từ khóa không dành riêng, ranh giới giữa từ vựng và cú pháp mờ đi: loại của từ tố phụ thuộc vị trí trong câu.\n\nTheo dạng đề UW CSE 401 (giữa kỳ 23sp, câu 4), văn phạm và câu ví dụ do Claude soạn.",
    ref: "Bài 2 tr.6–8, 11"
  }, {
    id: "ch2-q25", type: "multi", level: 3, adv: true, partial: true, tags: ["nang-cao", "bnf", "van-pham", "cay-cu-phap"],
    stem: "Cho văn phạm:\n```\n<Khoi>   → begin <DsLenh> end\n<DsLenh> → <Lenh> | <Lenh> ; <DsLenh>\n<Lenh>   → id := <Bthuc> | print ( <Bthuc> ) | <Khoi>\n<Bthuc>  → <Bthuc> + <Hang> | <Hang>\n<Hang>   → id | num | ( <Bthuc> )\n```\nChọn **tất cả** các dãy từ tố dựng được cây cú pháp có gốc là ký hiệu đầu `<Khoi>`.",
    options: [
      { id: "a", text: "`begin begin print ( num ) end ; id := ( num + id ) + num end`", why: "Đúng: `<Lenh>` có thể là một `<Khoi>` lồng bên trong; `( num + id )` là một `<Hang>`." },
      { id: "b", text: "`begin print ( ( id ) ) end`", why: "Đúng: cặp ngoặc ngoài thuộc `print`, cặp trong thuộc `<Hang>`." },
      { id: "c", text: "`begin id := num + id end`", why: "Đúng: khối có một lệnh gán, không cần `;`." },
      { id: "d", text: "`begin id := num ; end`", why: "Sai: sau `;` phải có `<DsLenh>`, mà `<Lenh>` không rỗng." },
      { id: "e", text: "`begin print id end`", why: "Sai: `print` bắt buộc có cặp ngoặc." },
      { id: "f", text: "`id := num`", why: "Sai: đây là một `<Lenh>` đúng, nhưng gốc phải là `<Khoi>` nên cần `begin … end`." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Hai chỗ dễ nhầm: ở văn phạm này `;` **ngăn cách** các lệnh chứ không kết thúc lệnh; và đúng cú pháp nghĩa là dựng được cây từ **ký hiệu đầu**, không phải từ một ký hiệu bất kỳ.\n\nCâu do Claude soạn.",
    ref: "Bài 2 tr.9, 11–13"
  }, {
    id: "ch2-q26", type: "table", level: 3, adv: true, mode: "text", tags: ["nang-cao", "cay-cu-phap", "bnf"],
    stem: "Cho văn phạm:\n```\n<Khoi>   → begin <DsLenh> end\n<DsLenh> → <Lenh> | <Lenh> ; <DsLenh>\n<Lenh>   → id := <Bthuc> | print ( <Bthuc> ) | <Khoi>\n<Bthuc>  → <Bthuc> + <Hang> | <Hang>\n<Hang>   → id | num | ( <Bthuc> )\n```\nVẽ cây cú pháp của câu sau rồi đếm số nút:\n```\nbegin print ( id + num ) ; id := num end\n```",
    corner: "Loại nút", cols: ["Số nút"],
    rows: ["Nút lá", "Nút trong (kể cả gốc)", "Nút mang nhãn <Bthuc>"],
    answer: { "0|0": "12", "1|0": "11", "2|0": "3" },
    explanation: "```\n<Khoi>\n├─ begin\n├─ <DsLenh>\n│  ├─ <Lenh>\n│  │  ├─ print\n│  │  ├─ (\n│  │  ├─ <Bthuc>\n│  │  │  ├─ <Bthuc>\n│  │  │  │  └─ <Hang>\n│  │  │  │     └─ id\n│  │  │  ├─ +\n│  │  │  └─ <Hang>\n│  │  │     └─ num\n│  │  └─ )\n│  ├─ ;\n│  └─ <DsLenh>\n│     └─ <Lenh>\n│        ├─ id\n│        ├─ :=\n│        └─ <Bthuc>\n│           └─ <Hang>\n│              └─ num\n└─ end\n```\n- **Lá (12):** đúng bằng số từ tố của câu.\n- **Nút trong (11):** 1 `<Khoi>`, 2 `<DsLenh>`, 2 `<Lenh>`, 3 `<Bthuc>`, 3 `<Hang>`.\n\nHay sót: các nút chỉ có một con như `<Bthuc>` → `<Hang>`, và `<DsLenh>` thứ hai.\n\nCâu do Claude soạn.",
    ref: "Bài 2 tr.10–12"
  }, {
    id: "ch2-q27", type: "scenario", level: 4, adv: true, tags: ["nang-cao", "nhap-nhang", "cay-cu-phap", "ma-trung-gian-tong-quan"],
    stem: "Cho văn phạm nhập nhằng:\n```\n<assignment> → id := <expression>\n<expression> → <expression> - <expression>\n             | <expression> * <expression>\n             | id\n```\nvà câu lệnh `x := a - b - c * d`. Khi sinh mã, thứ tự tính hai nhánh con của một nút không quan trọng.",
    parts: [{
      type: "multi", partial: true,
      stem: "(a) Chọn **tất cả** các đoạn mã có thể sinh ra từ **một** cây cú pháp nào đó của câu lệnh.",
      options: [
        { id: "a", text: "```\ntemp1 := c * d\ntemp2 := a - b\nx := temp2 - temp1\n```", why: "Đúng: cây `(a - b) - (c * d)`." },
        { id: "b", text: "```\ntemp1 := b - c\ntemp2 := temp1 * d\nx := a - temp2\n```", why: "Đúng: cây `a - ((b - c) * d)`." },
        { id: "c", text: "```\ntemp1 := c * d\ntemp2 := b - temp1\nx := a - temp2\n```", why: "Đúng: cây `a - (b - (c * d))`." },
        { id: "d", text: "```\ntemp1 := c * d\ntemp2 := a - b\nx := temp1 - temp2\n```", why: "Sai: đảo hai vế của phép trừ, không cây nào của câu cho kết quả này." },
        { id: "e", text: "```\ntemp1 := a - c\ntemp2 := temp1 * d\nx := temp2 - b\n```", why: "Sai: đổi thứ tự các lá; trong câu, `a` đứng cạnh `b` chứ không cạnh `c`." },
        { id: "f", text: "```\ntemp1 := a - b\ntemp2 := b - c\nx := temp1 * temp2\n```", why: "Sai: dùng `b` hai lần và mất `d`." }
      ],
      answer: ["a", "b", "c"],
      explanation: "Lá của cây đọc từ trái sang phải phải đúng là `a - b - c * d`. Cây chỉ quyết định **ghép cặp** thế nào, không đổi chỗ được toán hạng."
    }, {
      type: "single",
      stem: "(b) Với `a = 20`, `b = 8`, `c = 2`, `d = 3`, chương trình in ra `x = 42`. Bộ phân tích cú pháp đã chọn cây nào?",
      options: [
        { id: "a", text: "`(a - (b - c)) * d`", why: "Đúng: (20 − 6) × 3 = 42." },
        { id: "b", text: "`((a - b) - c) * d`", why: "Sai: cây này cho (12 − 2) × 3 = 30." },
        { id: "c", text: "`a - ((b - c) * d)`", why: "Sai: cây này cho 20 − 18 = 2." },
        { id: "d", text: "`a - (b - (c * d))`", why: "Sai: cây này cho 20 − 2 = 18." }
      ],
      answer: ["a"],
      explanation: "Câu có 5 cây, cho 5 giá trị khác nhau: 2, 6, 18, 30, 42. Chỉ 6, từ `(a - b) - (c * d)`, đúng theo quy ước thường."
    }],
    explanation: "Cả 5 cây đều đúng cú pháp và đúng kiểu, nên không pha nào sau cú pháp báo lỗi: chọn sai cây thì chương trình lặng lẽ tính sai. Vì vậy văn phạm phải không nhập nhằng (tr.14).\n\nCâu do Claude soạn.",
    ref: "Bài 2 tr.5, 12, 14"
  }, {
    id: "ch2-q28", type: "table", level: 3, adv: true, mode: "text", tags: ["nang-cao", "ep-kieu", "phan-tich-ngu-nghia"],
    stem: "`i`, `j` nguyên; `r`, `x` thực. Pha ngữ nghĩa theo các quy tắc:\n- `*` tính trước `+`; cùng mức thì tính từ trái sang.\n- Hai toán hạng cùng nguyên thì tính nguyên.\n- Một nguyên, một thực thì chèn `inttoreal` vào toán hạng nguyên (kể cả hằng).\n- Gán nguyên cho biến thực thì chèn `inttoreal`; gán thực cho biến nguyên là lỗi.\n\nVới mỗi lệnh, gõ **số** phép `inttoreal` được chèn, hoặc `LOI` nếu lệnh sai kiểu.",
    corner: "Lệnh", cols: ["Số inttoreal"],
    rows: ["x := i * j + r", "x := r * i + j * 2", "x := i + j + r + 1", "i := j * 2 + r", "x := i + j * 2", "i := j + 1"],
    answer: { "0|0": "1", "1|0": "2", "2|0": "2", "3|0": "LOI", "4|0": "1", "5|0": "0" },
    explanation: "1. **1:** `i * j` tính nguyên, rồi đổi **tích** sang thực để cộng `r`. Không đổi riêng `i` và `j`.\n2. **2:** đổi `i`; đổi tích `j * 2`.\n3. **2:** đổi tổng `i + j`; đổi hằng `1`.\n4. **LOI:** vế phải là thực, `i` là nguyên.\n5. **1:** cả vế phải tính nguyên, chỉ đổi lúc gán cho `x`.\n6. **0:** tất cả đều nguyên.\n\nCâu do Claude soạn, mở rộng từ nút `inttoreal(60)` ở tr.5.",
    ref: "Bài 2 tr.5, 15"
  }, {
    id: "ch2-q29", type: "table", level: 4, adv: true, mode: "text", tags: ["nang-cao", "ranh-gioi-pha", "ma-trung-gian-tong-quan", "toi-uu-ma-tong-quan", "sinh-ma-dich-tong-quan"],
    stem: "Câu lệnh `P := (Q + 3) * S`, với `P`, `Q`, `S` thực, ứng với `id1`, `id2`, `id3`. Ba pha đầu đã kiểm là đúng. Mỗi hàng của bảng là đầu ra ba pha sau của một trình biên dịch thử nghiệm, lấy từ các đoạn mã dưới đây (`OP src, dst` như tr.5).\n\nMã trung gian:\n```\nIR-A: temp1 := inttoreal(3)      IR-B: temp1 := inttoreal(3)\n      temp2 := id2 + temp1             temp2 := temp1 * id3\n      temp3 := temp2 * id3             temp3 := id2 + temp2\n      id1 := temp3                     id1 := temp3\n```\nMã sau tối ưu:\n```\nTU-A: temp1 := id2 + 3.0         TU-B: temp1 := id3 * 3.0\n      id1 := temp1 * id3               id1 := id2 + temp1\n\nTU-C: id1 := id2 + 3.0\n      id1 := id1 * id3\n```\nMã đích:\n```\nMD-A: MOVF id3, R1     MD-B: MOVF id2, R1     MD-C: MOVF id3, R2\n      MOVF id2, R2           ADDF #3.0, R1          MULF #3.0, R2\n      ADDF #3.0, R2          MOVF id3, R2           MOVF id2, R1\n      MULF R2, R1            MULF R1, R2            ADDF R2, R1\n      MOVF R1, id1           MOVF R1, id1           MOVF R1, id1\n```\nTìm **pha đầu tiên mà đầu ra không còn đúng nghĩa của câu lệnh nguồn**. Gõ `MG` = sinh mã trung gian, `TU` = tối ưu mã, `MD` = sinh mã đích, `DUNG` = cả ba đầu ra đều đúng.",
    corner: "Đầu ra ba pha", cols: ["Pha gây lỗi đầu tiên"],
    rows: ["IR-A → TU-A → MD-B", "IR-A → TU-C → MD-A", "IR-A → TU-B → MD-C", "IR-B → TU-B → MD-C", "IR-B → TU-A → MD-A"],
    answer: { "0|0": "MD", "1|0": "DUNG", "2|0": "TU", "3|0": "MG", "4|0": "MG" },
    explanation: "1. **MD:** `MULF R1, R2` để tích ở `R2`, nhưng dòng cuối lại lưu `R1` (chỉ là `Q + 3`).\n2. **DUNG:** TU-C dùng `id1` làm biến tạm, MD-A đổi vai hai thanh ghi; cả hai vẫn tính `(Q + 3) * S`.\n3. **TU:** TU-B tính `Q + 3 * S`. MD-C dịch trung thành từ TU-B nên không phải nơi gây lỗi.\n4. **MG:** cùng mã đích với hàng 3, nhưng đã sai từ IR-B.\n5. **MG:** kết quả cuối đúng chỉ nhờ may; IR-B vẫn sai nghĩa.\n\nMuốn tìm pha gây lỗi phải so đầu ra **từng pha** với câu lệnh nguồn, không chỉ nhìn mã đích.\n\nCâu do Claude soạn.",
    ref: "Bài 2 tr.4–5, 16–17"
  }, {
    id: "ch2-q30", type: "single", level: 3, adv: true, tags: ["nang-cao", "toi-uu-ma-tong-quan", "ep-kieu"],
    stem: "Câu lệnh `Tb := Tong / SoSv + 1`, với `Tb`, `Tong` thực (`id1`, `id2`) và `SoSv` là **biến nguyên** (`id3`). Mỗi lệnh mã trung gian có tối đa một phép toán, và hai toán hạng phải cùng kiểu. Mã sau tối ưu nào **đúng và ngắn nhất**?",
    options: [
      { id: "a", text: "```\ntemp1 := inttoreal(id3)\ntemp2 := id2 / temp1\nid1 := temp2 + 1.0\n```", why: "Đúng: hằng `1` đổi sẵn thành `1.0`, còn `SoSv` chỉ biết khi chạy nên vẫn phải giữ `inttoreal(id3)`." },
      { id: "b", text: "```\ntemp1 := id2 / id3\nid1 := temp1 + 1.0\n```", why: "Sai: chia thực cho nguyên, thiếu ép kiểu." },
      { id: "c", text: "```\ntemp1 := inttoreal(id3)\nid1 := id2 / temp1 + 1.0\n```", why: "Sai: lệnh cuối có hai phép toán." },
      { id: "d", text: "```\ntemp1 := inttoreal(id3)\ntemp2 := inttoreal(1)\ntemp3 := id2 / temp1\nid1 := temp3 + temp2\n```", why: "Sai: tính đúng nhưng chưa ngắn nhất, vì `inttoreal(1)` tính trước được." },
      { id: "e", text: "```\ntemp1 := inttoreal(id3)\ntemp2 := temp1 + 1.0\nid1 := id2 / temp2\n```", why: "Sai: đoạn này tính `Tong / (SoSv + 1)`." }
    ],
    answer: ["a"],
    explanation: "Trình biên dịch chỉ tính trước được `inttoreal` của **hằng** (như `inttoreal(60)` ở tr.5). Với biến, giá trị chỉ có khi chạy nên phép đổi kiểu phải nằm lại trong mã.\n\nCâu do Claude soạn.",
    ref: "Bài 2 tr.4–5, 16"
  }, {
    id: "ch2-q31", type: "multi", level: 3, adv: true, partial: true, tags: ["nang-cao", "sinh-ma-dich-tong-quan"],
    stem: "Theo quy ước `OP src, dst` ở tr.5 (vậy `SUBF src, dst` là `dst := dst - src`), chọn **tất cả** các đoạn mã tính đúng `id1 := id2 - id3 * id4`.",
    options: [
      { id: "a", text: "```\nMOVF id3, R1\nMULF id4, R1\nMOVF id2, R2\nSUBF R1, R2\nMOVF R2, id1\n```", why: "Đúng: `R2 := id2 - R1`, với `R1` là tích." },
      { id: "b", text: "```\nMOVF id4, R1\nMULF id3, R1\nMULF #-1.0, R1\nADDF id2, R1\nMOVF R1, id1\n```", why: "Đúng: đổi dấu tích rồi cộng `id2`; chỉ cần một thanh ghi." },
      { id: "c", text: "```\nMOVF id3, R1\nMULF id4, R1\nSUBF id2, R1\nMOVF R1, id1\n```", why: "Sai: ngược dấu, đoạn này tính `id3 * id4 - id2`." },
      { id: "d", text: "```\nMOVF id2, R1\nSUBF id3, R1\nMULF id4, R1\nMOVF R1, id1\n```", why: "Sai: đoạn này tính `(id2 - id3) * id4`." },
      { id: "e", text: "```\nMOVF id2, R1\nMOVF id3, R2\nMULF id4, R2\nSUBF R2, R1\nMOVF R2, id1\n```", why: "Sai: hiệu nằm ở `R1` nhưng lại lưu `R2`." }
    ],
    answer: ["a", "b"],
    explanation: "Phép trừ không đổi chỗ được, nên phải xem **thanh ghi nào là đích**. Một biểu thức có nhiều đoạn mã đích đúng; không cần giống khuôn ở tr.5.\n\nCâu do Claude soạn.",
    ref: "Bài 2 tr.5, 17"
  }, {
    id: "ch2-q32", type: "table", level: 3, adv: true, mode: "text", tags: ["nang-cao", "ranh-gioi-pha", "cac-pha-bien-dich"],
    stem: "Trình biên dịch có đủ 6 pha. Mỗi yêu cầu thay đổi dưới đây chỉ cần sửa **một** pha. Đó là pha nào? Gõ `TV` = từ vựng, `CP` = cú pháp, `NN` = ngữ nghĩa, `MG` = sinh mã trung gian, `TU` = tối ưu mã, `MD` = sinh mã đích. Một mã có thể dùng nhiều lần hoặc không dùng.",
    corner: "Yêu cầu thay đổi", cols: ["Pha cần sửa"],
    rows: [
      "Đổi dấu chú thích từ { … } sang (* … *)",
      "Cho phép bỏ ngoặc quanh điều kiện của while",
      "Không tự đổi nguyên sang thực nữa; trộn hai kiểu thì báo lỗi",
      "Cho phép dấu _ trong tên biến",
      "Thay x * 2.0 bằng x + x trên mã 3 địa chỉ đã sinh",
      "Máy đích mới không có lệnh nhân, phải gọi thủ tục thư viện; mã trung gian giữ nguyên"
    ],
    answer: { "0|0": "TV", "1|0": "CP", "2|0": "NN", "3|0": "TV", "4|0": "TU", "5|0": "MD" },
    explanation: "1. **TV:** chú thích bị bỏ ngay ở pha từ vựng, các pha sau không thấy.\n2. **CP:** các từ tố không đổi, chỉ đổi luật của lệnh `while`.\n3. **NN:** pha này kiểm tra kiểu và chèn `inttoreal`.\n4. **TV:** đổi dạng của định danh; pha sau vẫn nhận `id`.\n5. **TU:** thay phép tính bằng phép rẻ hơn, cùng kết quả.\n6. **MD:** chỉ pha này phụ thuộc tập lệnh của máy đích.\n\nCâu do Claude soạn.",
    ref: "Bài 2 tr.3–8, 15–17"
  },

  /* ======================= BÀI TỰ LUẬN TỪNG BƯỚC ======================= */
  {
    id: "ch2-tl1", type: "scenario", level: 3, essay: true, tags: ["cac-pha-bien-dich", "tu-to-lexeme", "cay-cu-phap", "phan-tich-ngu-nghia", "ma-trung-gian-tong-quan", "toi-uu-ma-tong-quan", "sinh-ma-dich-tong-quan"],
    stem: "**Tự luận.** (Ví dụ mới mở rộng sơ đồ tr.5.) Mô phỏng trọn vẹn quá trình dịch câu lệnh sau qua đủ **6 pha** của trình biên dịch (giả sử `Cost`, `Fixed`, `Price` đều kiểu `real` ứng với `id1`, `id2`, `id3`; hằng `20` kiểu nguyên; phép `*` ưu tiên cao hơn `+`; quy ước Assembly giống tr.5 là `OP src, dst`):\n```\nCost := Fixed + Price * 20\n```\nHãy làm đầy đủ cả 6 bước ra giấy (gồm tách token, vẽ cây cú pháp, cây ngữ nghĩa, 4 lệnh mã 3 địa chỉ, 2 lệnh tối ưu, 5 lệnh Assembly và kiểm tra kết quả khi `Fixed = 10.5`, `Price = 2.0`), sau đó trả lời 3 câu kiểm tra và đối chiếu lời giải chi tiết.",
    parts: [{
      type: "single",
      stem: "Bước 1 (Phân tích từ vựng): Dãy biểu diễn từ tố đầu ra của `Cost := Fixed + Price * 20` là gì?",
      options: [
        { id: "a", text: "`id1 := id2 + id3 * num` (gồm 7 từ tố)", why: "Đúng: 3 định danh (`Cost`, `Fixed`, `Price`), 3 toán tử (`:=`, `+`, `*`) và 1 số (`20`)." },
        { id: "b", text: "`id1 : = id2 + id3 * num` (gồm 8 từ tố)", why: "Sai: `:=` là một từ tố toán tử gán duy nhất, không tách thành `:` và `=`." },
        { id: "c", text: "`id1 := id2 + id3 * 20.0` (đã đổi sẵn sang `20.0`)", why: "Sai: bộ từ vựng chỉ ghi nhận `20` là `num`; việc ép kiểu và gấp hằng `20.0` diễn ra ở các pha sau." },
        { id: "d", text: "`id1 := id2 + (id3 * num)` (tự chèn ngoặc)", why: "Sai: bộ từ vựng chỉ nhóm ký tự theo thứ tự xuất hiện, không tự thêm dấu ngoặc." }
      ],
      answer: ["a"],
      explanation: "Dòng 7 lexeme `Cost`, `:=`, `Fixed`, `+`, `Price`, `*`, `20` cho ra dãy 7 từ tố `id1 := id2 + id3 * num`."
    }, {
      type: "single",
      stem: "Bước 4–5 (Mã trung gian & Tối ưu mã): Sau khi tối ưu độc lập máy tương tự trang 5, 2 lệnh mã 3 địa chỉ thu được là gì?",
      options: [
        { id: "a", text: "`temp1 := id3 * 20.0` và `id1 := id2 + temp1`", why: "Đúng: gấp hằng `inttoreal(20)` thành `20.0` và bỏ biến tạm `temp3` dư thừa." },
        { id: "b", text: "`temp1 := id2 + id3` và `id1 := temp1 * 20.0`", why: "Sai: làm sai thứ tự ưu tiên phép nhân `*` trước `+`." },
        { id: "c", text: "`temp1 := id3 * 20` và `temp2 := id2 + temp1`", why: "Sai: thiếu gán kết quả cuối vào `id1` và chưa chuyển hằng `20` sang thực `20.0`." },
        { id: "d", text: "`temp1 := inttoreal(20)` và `id1 := id2 + id3 * temp1`", why: "Sai: chưa gấp `inttoreal(20)` thành `20.0`, đồng thời lệnh 2 vượt quá giới hạn mã 3 địa chỉ (có tới 2 phép toán)." }
      ],
      answer: ["a"],
      explanation: "4 lệnh gốc (`temp1 := inttoreal(20); temp2 := id3 * temp1; temp3 := id2 + temp2; id1 := temp3`) được rút gọn thành 2 lệnh `temp1 := id3 * 20.0` và `id1 := id2 + temp1`."
    }, {
      type: "single",
      stem: "Bước 6 (Sinh mã đích): Theo đúng quy ước `OP src, dst` ở trang 5, đoạn 5 lệnh Assembly nào khớp chính xác với 2 lệnh sau tối ưu?",
      options: [
        { id: "a", text: "```\nMOVF id3, R2\nMULF #20.0, R2\nMOVF id2, R1\nADDF R2, R1\nMOVF R1, id1\n```", why: "Đúng: `R2 := id3 * 20.0`, `R1 := id2 + R2`, cuối cùng lưu `R1 → id1`." },
        { id: "b", text: "```\nMOVF id3, R2\nMULF #20.0, R\nMOVF id2, R1\nADDF R2, R1\nMOVF R1, id1\n```", why: "Sai: lặp lại lỗi thiếu số `2` ở `MULF #60.0, R` trên slide tr.5." },
        { id: "c", text: "```\nMOVF id3, R2\nMULF #20.0, R2\nMOVF id2, R1\nADDF R1, R2\nMOVF R1, id1\n```", why: "Sai: `ADDF R1, R2` ghi tổng vào `R2` nhưng dòng 5 lại chép `R1` (chỉ mới giữ `id2`) ra `id1`." },
        { id: "d", text: "```\nMOVF id2, R2\nADDF id3, R2\nMULF #20.0, R2\nMOVF R2, id1\n```", why: "Sai thứ tự phép toán: tính `(id2 + id3) * 20.0`." }
      ],
      answer: ["a"],
      explanation: "Dùng thanh ghi `R2` tính `id3 * 20.0`, `R1` nạp `id2` rồi cộng `R2` vào `R1`, sau đó `MOVF R1, id1` lưu kết quả cuối."
    }],
    solution: "**1. Pha Phân tích từ vựng:** Tách 7 lexeme (`Cost`, `:=`, `Fixed`, `+`, `Price`, `*`, `20`) và ánh xạ sang dãy từ tố:\n```\nid1 := id2 + id3 * num\n```\n**2. Pha Phân tích cú pháp:** Dựng cây phân tích cú pháp (đặt `*` ở tầng sâu hơn `+`):\n```\n<assignment>\n├─ id\n├─ :=\n└─ <expression>\n   ├─ <expression> (id)\n   ├─ +\n   └─ <expression>\n      ├─ <expression> (id)\n      ├─ *\n      └─ <expression> (num)\n```\n**3. Pha Phân tích ngữ nghĩa:** `id1`, `id2`, `id3` kiểu `real`, còn hằng `20` kiểu `int`. Phép `*` có hai toán hạng khác kiểu nên chèn nút đổi kiểu `inttoreal` phía trên `20`. Cây sau phân tích ngữ nghĩa:\n```\n:=\n├─ id1 (real)\n└─ + (real)\n   ├─ id2 (real)\n   └─ * (real)\n      ├─ id3 (real)\n      └─ inttoreal (real)\n         └─ 20 (int)\n```\n\n**4. Pha Sinh mã trung gian (4 lệnh mã 3 địa chỉ):**\n```\ntemp1 := inttoreal(20)\ntemp2 := id3 * temp1\ntemp3 := id2 + temp2\nid1   := temp3\n```\n**5. Tối ưu mã (gấp hằng `20.0` và bỏ `temp3` thừa → 2 lệnh):**\n```\ntemp1 := id3 * 20.0\nid1   := id2 + temp1\n```\n**6. Pha Sinh mã đích (5 lệnh Assembly theo quy ước `OP src, dst`):**\n```\nMOVF id3, R2\nMULF #20.0, R2\nMOVF id2, R1\nADDF R2, R1\nMOVF R1, id1\n```\n**Kiểm số với `Fixed = 10.5`, `Price = 2.0`:** `R2 = 2.0 * 20.0 = 40.0` → `R1 = 10.5 + 40.0 = 50.5` → `Cost = 50.5` (khớp `10.5 + 2.0 * 20 = 50.5`).",
    explanation: "**Dễ mất điểm:** quên nút `inttoreal(20)` nên các pha sau sai theo; đếm `:=` thành hai từ tố; viết ngược thứ tự toán hạng của lệnh `OP src, dst`.",
    ref: "Bài 2 tr.2–17"
  }, {
    id: "ch2-tl2", type: "scenario", level: 4, adv: true, essay: true, tags: ["nang-cao", "cac-pha-bien-dich", "tu-to-lexeme", "cay-cu-phap", "ep-kieu", "ma-trung-gian-tong-quan", "toi-uu-ma-tong-quan", "sinh-ma-dich-tong-quan"],
    stem: "**Tự luận.** Dịch câu lệnh sau qua đủ **6 pha**:\n```\nLuong := (Cong - nghi) * Gia + 50\n```\n`Luong`, `Cong`, `Gia` thực (`id1`, `id2`, `id4`); `nghi` **nguyên** (`id3`); hằng `50` nguyên. Hai toán hạng của mỗi phép toán phải cùng kiểu. Văn phạm:\n```\n<assignment> → id := <expression>\n<expression> → <expression> + <term> | <expression> - <term> | <term>\n<term>       → <term> * <factor> | <factor>\n<factor>     → ( <expression> ) | id | num\n```\nMáy đích có hai thanh ghi `R1`, `R2`; lệnh viết `OP src, dst` như tr.5, và mỗi lệnh số học có đích là thanh ghi. Có thêm lệnh `ITOF src, dst`: đổi nguyên sang thực rồi chép vào `dst`.\n\nLàm ra giấy:\n1. Dãy từ tố.\n2. Cây cú pháp.\n3. Các chỗ chèn `inttoreal`.\n4. Mã 3 địa chỉ, mỗi lệnh tối đa một phép toán.\n5. Mã sau tối ưu, ngắn nhất có thể.\n6. Mã Assembly; kiểm với `Cong = 26`, `nghi = 2`, `Gia = 10.5`.\n\nSau đó trả lời 3 câu kiểm tra và đối chiếu lời giải.",
    parts: [{
      type: "single",
      stem: "Bước 3: pha ngữ nghĩa chèn `inttoreal` vào đâu?",
      options: [
        { id: "a", text: "`id3` và `50`", why: "Đúng: `id3` nguyên trừ vào `id2` thực; `50` nguyên cộng với tích thực." },
        { id: "b", text: "Chỉ `50`", why: "Sai: `nghi` là biến nguyên, cũng phải đổi trước khi trừ." },
        { id: "c", text: "Chỉ `id3`", why: "Sai: hằng `50` nguyên, cộng với một giá trị thực." },
        { id: "d", text: "`id2 - id3` và `50`", why: "Sai: phép trừ đã có một toán hạng thực nên phải đổi `id3` **trước** khi trừ; hiệu đã là số thực." }
      ],
      answer: ["a"],
      explanation: "Xét từng phép toán từ lá lên gốc: `id2 - id3` (thực, nguyên), nhân `id4` (thực, thực), cộng `50` (thực, nguyên)."
    }, {
      type: "single",
      stem: "Bước 5: mã sau tối ưu nào đúng, đúng kiểu và ngắn nhất?",
      options: [
        { id: "a", text: "```\ntemp1 := inttoreal(id3)\ntemp2 := id2 - temp1\ntemp3 := temp2 * id4\nid1 := temp3 + 50.0\n```", why: "Đúng: gấp hằng `50.0`, bỏ biến tạm cuối, vẫn giữ phép đổi kiểu của biến." },
        { id: "b", text: "```\ntemp1 := id2 - id3\ntemp2 := temp1 * id4\nid1 := temp2 + 50.0\n```", why: "Sai: trừ một số nguyên khỏi số thực. `inttoreal(id3)` không tính trước được vì `nghi` chỉ biết khi chạy." },
        { id: "c", text: "```\ntemp1 := inttoreal(id3)\ntemp2 := id2 - temp1\ntemp3 := temp2 * id4\nid1 := temp3 + 50\n```", why: "Sai: cộng số thực với hằng nguyên `50`; phải là `50.0`." },
        { id: "d", text: "```\ntemp1 := inttoreal(id3)\ntemp2 := id2 - temp1\ntemp3 := id4 + 50.0\nid1 := temp2 * temp3\n```", why: "Sai: đoạn này tính `(Cong - nghi) * (Gia + 50)`." }
      ],
      answer: ["a"],
      explanation: "Từ 6 lệnh còn 4: bớt `inttoreal(50)` nhờ gấp hằng, bớt lệnh chép cuối nhờ gán thẳng vào `id1`."
    }, {
      type: "single",
      stem: "Bước 6: đoạn Assembly nào đúng?",
      options: [
        { id: "a", text: "```\nITOF id3, R2\nMOVF id2, R1\nSUBF R2, R1\nMULF id4, R1\nADDF #50.0, R1\nMOVF R1, id1\n```", why: "Đúng: cho 302 với bộ số trong đề." },
        { id: "b", text: "```\nITOF id3, R2\nSUBF id2, R2\nMULF id4, R2\nADDF #50.0, R2\nMOVF R2, id1\n```", why: "Sai: `SUBF id2, R2` tính `nghi - Cong`, ngược dấu; ra −202." },
        { id: "c", text: "```\nITOF id3, R2\nMOVF id2, R1\nSUBF R2, R1\nMOVF id4, R2\nADDF #50.0, R2\nMULF R2, R1\nMOVF R1, id1\n```", why: "Sai: cộng `50.0` vào `Gia` trước khi nhân; ra 1452." },
        { id: "d", text: "```\nITOF id3, R2\nMOVF id2, R1\nSUBF R2, R1\nMULF id4, R1\nADDF #50.0, R1\nMOVF id1, R1\n```", why: "Sai: dòng cuối chép ngược từ `id1` vào `R1`, kết quả không được lưu." }
      ],
      answer: ["a"],
      explanation: "Lần vết: `R2 = 2.0`; `R1 = 26`; `R1 = 24`; `R1 = 252`; `R1 = 302`; `id1 = 302`."
    }],
    solution: "**1. Từ tố:** 11 từ tố.\n```\nid1 := ( id2 - id3 ) * id4 + num\n```\n**2. Cây cú pháp** (duy nhất):\n```\n<assignment>\n├─ id1\n├─ :=\n└─ <expression>\n   ├─ <expression>\n   │  └─ <term>\n   │     ├─ <term>\n   │     │  └─ <factor>\n   │     │     ├─ (\n   │     │     ├─ <expression>\n   │     │     │  ├─ <expression> → <term> → <factor> → id2\n   │     │     │  ├─ -\n   │     │     │  └─ <term> → <factor> → id3\n   │     │     └─ )\n   │     ├─ *\n   │     └─ <factor> → id4\n   ├─ +\n   └─ <term> → <factor> → num\n```\n**3. Ngữ nghĩa:** phép `-` có `id2` thực và `id3` nguyên nên chèn `inttoreal(id3)`; phép `+` có vế trái thực và hằng `50` nguyên nên chèn `inttoreal(50)`. Phép `*` có hai vế đều thực, không cần đổi. Mọi nút biểu thức sau khi chèn đều kiểu thực.\n\n**4. Mã trung gian:**\n```\ntemp1 := inttoreal(id3)\ntemp2 := id2 - temp1\ntemp3 := temp2 * id4\ntemp4 := inttoreal(50)\ntemp5 := temp3 + temp4\nid1 := temp5\n```\n**5. Sau tối ưu:** đổi hằng `inttoreal(50)` thành `50.0` ngay khi dịch (bỏ `temp4`), gán thẳng kết quả phép `+` vào `id1` (bỏ `temp5`).\n```\ntemp1 := inttoreal(id3)\ntemp2 := id2 - temp1\ntemp3 := temp2 * id4\nid1 := temp3 + 50.0\n```\nKhông bỏ được `inttoreal(id3)` vì giá trị `nghi` chỉ biết khi chạy.\n\n**6. Assembly:**\n```\nITOF id3, R2\nMOVF id2, R1\nSUBF R2, R1\nMULF id4, R1\nADDF #50.0, R1\nMOVF R1, id1\n```\nKiểm: (26 − 2) × 10.5 + 50 = 302.",
    explanation: "**Thang điểm (10đ, do Claude đề xuất):**\n- (1) Đủ 11 từ tố, `:=` là một: 1đ.\n- (2) Đúng thứ bậc `+`, `*`, ngoặc và đủ nút trung gian: 2đ.\n- (3) Mỗi phép ép kiểu 1đ: 2đ.\n- (4) 6 lệnh đúng thứ tự, mỗi lệnh tối đa một phép toán: 2đ.\n- (5) Gấp hằng và bỏ `temp5`: 0,5đ; giữ `inttoreal(id3)`: 0,5đ.\n- (6) Trừ đúng chiều, lưu đúng thanh ghi: 1,5đ; kiểm số: 0,5đ.\n\n**Cũng chấp nhận:** đổi vai `R1` và `R2`; nạp `id2` trước `ITOF`; đánh số biến tạm khác; tính `inttoreal(50)` sớm hơn ở bước 4.\n\n**Lỗi hay gặp:** `ITOF id3, R2` rồi `SUBF id2, R2` (ngược dấu); chỉ ép kiểu hằng `50`.\n\nCâu do Claude soạn.",
    ref: "Bài 2 tr.5–17"
  }, {
    id: "ch2-tl3", type: "scenario", level: 4, adv: true, essay: true, tags: ["nang-cao", "ranh-gioi-pha", "cac-pha-bien-dich", "phan-tich-ngu-nghia"],
    stem: "**Tự luận.** Trình biên dịch dừng ở pha đầu tiên có lỗi, sau khi báo **mọi** lỗi của pha đó. Quy ước:\n- Mỗi tên chưa khai báo chỉ báo một lần.\n- `/` luôn cho kết quả thực. Nguyên tự đổi sang thực khi cần, chiều ngược lại là lỗi.\n- Số viết liền chữ cái là lỗi từ vựng.\n- Vòng lặp có dạng `while ( điều kiện ) do lệnh`.\n\n```\n 1  var n, tong : integer; tb : real;\n 2  begin\n 3    n := 12ab;\n 4    tong := 0;\n 5    while (n > 0 do\n 6      tong = tong + n;\n 7    tb := tong / n;\n 8    n := tb;\n 9    dem := dem + 1\n10  end\n```\nLàm ra giấy:\n1. Liệt kê mọi lỗi, xếp theo pha.\n2. Người viết sửa hết lỗi được báo rồi dịch lại. Tới lần thứ mấy thì dịch xong, mỗi lần báo gì?\n3. Giả sử đã sửa dòng 3 thành `n := 12`. Khi chạy, chương trình còn sai ở đâu, và vì sao không pha nào báo?\n4. Bạn cùng lớp sửa bằng cách thêm `n := n - 1` vào thân vòng lặp. Đã đủ chưa?\n\nSau đó trả lời 3 câu kiểm tra và đối chiếu lời giải.",
    parts: [{
      type: "table", mode: "text",
      stem: "Mỗi dòng có lỗi thuộc pha nào? Gõ mã: `TV` = từ vựng, `CP` = cú pháp, `NN` = ngữ nghĩa, `OK` = không có lỗi.",
      corner: "Dòng", cols: ["Pha"],
      rows: ["3: n := 12ab;", "4: tong := 0;", "5: while (n > 0 do", "6: tong = tong + n;", "7: tb := tong / n;", "8: n := tb;", "9: dem := dem + 1"],
      answer: { "0|0": "TV", "1|0": "OK", "2|0": "CP", "3|0": "CP", "4|0": "OK", "5|0": "NN", "6|0": "NN" },
      explanation: "Dòng 7 không lỗi: hai số nguyên chia nhau cho kết quả thực, gán vào biến thực. Dòng 6 dùng `=` thay vì `:=`: `=` vẫn là từ tố hợp lệ nên lỗi thuộc cú pháp."
    }, {
      type: "single",
      stem: "Lần dịch thứ mấy thì thành công?",
      options: [
        { id: "a", text: "Lần 4", why: "Đúng: ba lần đầu lần lượt dừng ở từ vựng, cú pháp, ngữ nghĩa." },
        { id: "b", text: "Lần 2", why: "Sai: trình biên dịch không báo hết lỗi của cả ba pha trong một lần." },
        { id: "c", text: "Lần 3", why: "Sai: lần 3 vẫn còn báo lỗi ngữ nghĩa ở dòng 8 và 9." },
        { id: "d", text: "Lần 6", why: "Sai: mỗi lần báo mọi lỗi của một pha, không phải từng lỗi một." }
      ],
      answer: ["a"],
      explanation: "Lần 1 báo dòng 3; lần 2 báo dòng 5, 6; lần 3 báo dòng 8, 9; lần 4 dịch xong."
    }, {
      type: "single",
      stem: "Mọi lỗi được báo đã sửa xong, dòng 3 thành `n := 12`, và thân vòng lặp là `begin tong := tong + n; n := n - 1 end`. Chạy chương trình thì sao?",
      options: [
        { id: "a", text: "Vòng lặp dừng, nhưng dòng 7 chia cho 0", why: "Đúng: vòng lặp chỉ dừng khi `n = 0`, rồi dòng 7 tính `tong / n`." },
        { id: "b", text: "Chạy đúng, `tb` là trung bình cộng", why: "Sai: `n` đã bị giảm về 0 nên không còn là số lượng ban đầu." },
        { id: "c", text: "Vẫn lặp vô hạn", why: "Sai: `n` giảm 1 sau mỗi vòng nên sẽ về 0." },
        { id: "d", text: "Dừng vì lỗi kiểu ở dòng 7", why: "Sai: dòng 7 đúng kiểu, và lỗi kiểu được báo lúc dịch chứ không phải lúc chạy." }
      ],
      answer: ["a"],
      explanation: "Sửa được lỗi lặp vô hạn lại làm lộ lỗi khác: `n` vừa là biến đếm vừa là mẫu số."
    }],
    solution: "**1. Các lỗi:**\n- Từ vựng: dòng 3 (`12ab`).\n- Cú pháp: dòng 5 (thiếu `)`), dòng 6 (`=` thay vì `:=`).\n- Ngữ nghĩa: dòng 8 (gán thực cho nguyên), dòng 9 (`dem` chưa khai báo).\n- Dòng 7 **không** lỗi: `/` cho kết quả thực, `tb` là biến thực.\n\n**2.** Trình biên dịch dừng ở pha đầu tiên có lỗi, nên mỗi lần dịch chỉ thấy lỗi của một pha:\n- Lần 1: pha từ vựng báo dòng 3.\n- Lần 2: pha cú pháp báo dòng 5 và dòng 6.\n- Lần 3: pha ngữ nghĩa báo dòng 8 và dòng 9.\n- Lần 4: không còn lỗi, dịch xong.\n\n**3.** Lặp vô hạn: `n` không đổi trong thân vòng lặp nên `n > 0` luôn đúng. Câu lệnh đúng cú pháp và đúng kiểu; ba pha phân tích không xét chương trình có làm đúng ý định hay không.\n\n**4.** Chưa. Vòng lặp dừng khi `n = 0`, rồi dòng 7 chia cho 0. Cần khai báo thêm biến nguyên `n0`, gán `n0 := n` trước vòng lặp và sửa dòng 7 thành `tb := tong / n0`. Thân có hai lệnh nên còn phải bọc `begin … end`.",
    explanation: "**Thang điểm (10đ, do Claude đề xuất):**\n- (1) Mỗi lỗi đúng dòng và đúng pha 1đ: 5đ. Kết tội oan dòng 7 thì trừ 1đ.\n- (2) Lần 4: 0,5đ; nội dung từng lần: 1đ.\n- (3) Lặp vô hạn: 1đ; giải thích: 0,5đ.\n- (4) Chia cho 0: 1,5đ; cách sửa hợp lý: 0,5đ.\n\n**Cũng chấp nhận:** mọi cách sửa giữ được số lượng ban đầu. Nếu chỉ chuyển dòng 7 lên trước vòng lặp thì `tong` chưa được cộng, nên không có điểm cách sửa.\n\nCâu do Claude soạn; phần phân loại lỗi theo dạng đề Princeton COS 320 (giữa kỳ 2017, câu 5).",
    ref: "Bài 2 tr.3, 6–15"
  },

  /* ---- Câu cơ bản bổ sung (mức 1–2), thiết kế: design/ch02-co-ban.md ---- */
  {
    id: "ch2-q33", type: "single", level: 1, tags: ["cay-cu-phap"],
    stem: "Khi dãy từ tố **không** đúng cú pháp, bộ phân tích cú pháp đưa ra gì?",
    options: [
      { id: "a", text: "Thông báo lỗi", why: "Đúng như trang 9." },
      { id: "b", text: "Một cây phân tích cú pháp chỉ gồm nút gốc", why: "Slide chỉ nêu cây cho trường hợp đúng cú pháp." },
      { id: "c", text: "Dãy từ tố đã được sửa cho đúng", why: "Slide không giao việc sửa chương trình cho pha này." },
      { id: "d", text: "Mã ba địa chỉ của phần đúng", why: "Sinh mã là việc của pha sau." }
    ],
    answer: ["a"],
    explanation: "Hai khả năng: có cây phân tích cú pháp, hoặc có thông báo lỗi.",
    ref: "Bài 2 tr.9"
  }, {
    id: "ch2-q34", type: "multi", level: 1, partial: true, tags: ["van-pham"],
    stem: "Theo slide, văn phạm dùng để xây dựng trình biên dịch cần thỏa những yêu cầu nào?",
    options: [
      { id: "a", text: "Bao gồm đầy đủ các cấu trúc của một chương trình", why: "Có trên trang 14." },
      { id: "b", text: "Không nhập nhằng", why: "Có trên trang 14." },
      { id: "c", text: "Mỗi ký hiệu không kết thúc chỉ có đúng một luật", why: "`<expression>` ở trang 5 có bốn luật." },
      { id: "d", text: "Có luật riêng cho khoảng trống và chú thích", why: "Bộ phân tích từ vựng đã bỏ qua chúng." },
      { id: "e", text: "Không dùng ký hiệu trung gian", why: "Ký hiệu không kết thúc chính là ký hiệu trung gian." }
    ],
    answer: ["a", "b"],
    explanation: "Slide coi việc xây dựng văn phạm là vấn đề quan trọng nhất khi xây dựng trình biên dịch.",
    ref: "Bài 2 tr.14"
  }, {
    id: "ch2-q35", type: "multi", level: 1, partial: true, tags: ["tu-to-lexeme"],
    stem: "Trang 6 nêu những công việc nào của **bộ từ vựng**?",
    options: [
      { id: "a", text: "Nhóm các ký tự thành từ tố", why: "Có trên trang 6." },
      { id: "b", text: "Nhóm các từ tố theo loại", why: "Có trên trang 6." },
      { id: "c", text: "Kiểm tra các từ tố có ghép thành câu lệnh đúng không", why: "Việc của bộ phân tích cú pháp." },
      { id: "d", text: "Kiểm tra kiểu của hai toán hạng", why: "Việc của pha phân tích ngữ nghĩa." },
      { id: "e", text: "Chuyển chương trình sang mã ba địa chỉ", why: "Việc của pha sinh mã trung gian." }
    ],
    answer: ["a", "b"],
    explanation: "Bộ từ vựng làm việc với ký tự và từ tố, chưa xét tới câu lệnh.",
    ref: "Bài 2 tr.6"
  }, {
    id: "ch2-q36", type: "single", level: 2, tags: ["tu-to-lexeme"],
    stem: "Dòng `dem := dem + so` có bao nhiêu từ tố thuộc loại **định danh**?",
    options: [
      { id: "a", text: "3", why: "Đúng: `dem`, `dem`, `so`." },
      { id: "b", text: "2", why: "Đây là số tên khác nhau; mỗi lần xuất hiện là một từ tố." },
      { id: "c", text: "5", why: "Đây là tổng số từ tố, gồm cả `:=` và `+`." },
      { id: "d", text: "1", why: "Bỏ sót các định danh ở vế phải." }
    ],
    answer: ["a"],
    explanation: "Bộ từ vựng đưa ra một từ tố cho **mỗi lần** gặp một thể hiện.",
    ref: "Bài 2 tr.7"
  }, {
    id: "ch2-q37", type: "order", level: 2, tags: ["cay-cu-phap", "bnf"],
    stem: "Cho tập luật (Bài 2 tr.5):\n```\n<assignment> → id := <expression>\n<expression> → <expression> + <expression>\n             | <expression> * <expression>\n             | id | num\n```\nDùng tập luật này để đưa câu `id := id + num` về ký hiệu đầu. Sắp xếp các dạng thu được theo đúng thứ tự.",
    items: [
      { id: "s1", text: "`id := id + num`" },
      { id: "s2", text: "`id := <expression> + num`" },
      { id: "s3", text: "`id := <expression> + <expression>`" },
      { id: "s4", text: "`id := <expression>`" },
      { id: "s5", text: "`<assignment>`" }
    ],
    answerOrder: ["s1", "s2", "s3", "s4", "s5"],
    explanation: "Mỗi bước thay một vế phải bằng vế trái của luật. Về được `<assignment>` nên câu đúng cú pháp.",
    ref: "Bài 2 tr.5, 13"
  }, {
    id: "ch2-q38", type: "single", level: 2, tags: ["cay-cu-phap"],
    stem: "Cho tập luật (Bài 2 tr.5):\n```\n<assignment> → id := <expression>\n<expression> → <expression> + <expression>\n             | <expression> * <expression>\n             | id | num\n```\nTheo tập luật này, cây phân tích cú pháp của `id := id * num` có bao nhiêu nút nhãn `<expression>`?",
    options: [
      { id: "a", text: "3", why: "Đúng: một nút cho cả phép nhân, hai nút cho hai toán hạng." },
      { id: "b", text: "1", why: "Mới đếm nút của cả phép nhân." },
      { id: "c", text: "2", why: "Mới đếm hai toán hạng." },
      { id: "d", text: "4", why: "Tính cả nút gốc `<assignment>`; `id` ở vế trái không nằm dưới `<expression>`." }
    ],
    answer: ["a"],
    explanation: "`<expression>` → `<expression> * <expression>`, rồi mỗi toán hạng thành `id` hoặc `num`.",
    ref: "Bài 2 tr.5, 10"
  }]
});
