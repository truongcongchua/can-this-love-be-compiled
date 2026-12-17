/* Bài 1 – Bộ xử lý ngôn ngữ và trình biên dịch (Slides/unit1.pdf, 25 trang).
   Thiết kế: design/ch01.md (đã duyệt 17/12/2026), độ phủ: design/ch01-coverage.md.
   Lưu ý phân biệt nguồn: nội dung bám sát Slides/unit1.pdf; các ví dụ minh họa mới,
   mô tả chi tiết cho Editor/Debugger/Profiler (tr.25 chỉ nêu tên) và ghi chú JIT cho
   JavaScript (tr.22) là phần bổ trợ do AI soạn thêm và được ghi rõ tại chỗ. */

DATA.add({
  id: 1, title: "Bộ xử lý ngôn ngữ và trình biên dịch",
  summary: "5 thế hệ ngôn ngữ lập trình và đặc trưng cấp cao; cú pháp và ngữ nghĩa; bộ xử lý ngôn ngữ và 3 ngôn ngữ của compiler; chuỗi xử lý nhiều tệp và 8 công cụ liên quan; 3 mô hình Compiler, Interpreter và VM.",
  notes: [{
    title: "K1. 5 thế hệ ngôn ngữ lập trình và đặc trưng ngôn ngữ cấp cao",
    body: "Các ngôn ngữ lập trình được chia thành **5 thế hệ**; việc phân chia **cấp thấp** hay **cấp cao** phụ thuộc vào **mức độ trừu tượng** của ngôn ngữ (tr.8):\n- **Cấp thấp**: gần với máy tính (thế hệ 1, thế hệ 2).\n- **Cấp cao**: gần với ngôn ngữ tự nhiên (thế hệ 3, 4, 5).\n\n```\nThế hệ  Nhóm       Đặc trưng & ví dụ theo slide\n1GL     Cấp thấp   Ngôn ngữ máy (mã nhị phân máy hiểu trực tiếp)\n2GL     Cấp thấp   Assembly (hợp ngữ dùng từ gợi nhớ)\n3GL     Cấp cao    Dễ hiểu hơn; cho phép khai báo (như biến); đa số hỗ trợ lập trình cấu trúc.\n                   Ví dụ: Fortran, Cobol, C, C++, Basic...\n4GL     Cấp cao    Thường dùng trong một lĩnh vực cụ thể (như thương mại); dễ lập trình/xây dựng\n                   phần mềm; có thể kèm công cụ tạo form, báo cáo. Ví dụ: SQL, Visual Basic, Oracle.\n5GL     Cấp cao    Giải quyết bài toán dựa trên ràng buộc đưa ra thay vì giải thuật của người lập\n                   trình; việc giải do máy tính thực hiện; chủ yếu lập trình logic, ứng dụng AI.\n```\n\n**5 đặc trưng của ngôn ngữ lập trình cấp cao** (tr.13):\n1. Độc lập với máy tính.\n2. Gần với ngôn ngữ tự nhiên.\n3. Chương trình dễ đọc, viết và bảo trì.\n4. Muốn thực hiện chương trình **phải dịch sang ngôn ngữ máy**.\n5. Chương trình thực hiện **chậm hơn**.\n\n**Vì sao cần nghiên cứu chương trình dịch?** (tr.3): hiểu hoạt động bên trong máy tính và đặc trưng NNLT; rèn kỹ năng phát triển phần mềm lớn (cấu trúc dữ liệu phức tạp, tương tác thuật toán); xây dựng **ngôn ngữ phục vụ mục đích riêng** (DSL) của tổ chức; tích hợp trình dịch vào công cụ khác (Moodle, ChatGPT code…); hiểu cách tiếp cận hình thức.",
    pitfalls: [
      "Tiêu chí phân chia cấp thấp/cao là **mức độ trừu tượng**, không phải tốc độ chạy hay năm ra đời.",
      "Assembly (2GL) vẫn là **ngôn ngữ cấp thấp** vì gắn sát kiến trúc máy.",
      "Nhầm 4GL với 5GL: 4GL tập trung miền ứng dụng (thương mại, SQL, form/báo cáo), còn 5GL mô tả **ràng buộc** để máy tự suy diễn giải (lập trình logic/AI).",
      "Ngôn ngữ cấp cao không chạy trực tiếp trên CPU và không chạy nhanh hơn mã máy."
    ],
    ref: "Bài 1 tr.3, 8–13"
  }, {
    title: "K2. Cú pháp và ngữ nghĩa của ngôn ngữ lập trình",
    body: "Thiết kế ngôn ngữ lập trình gồm hai mặt gắn liền nhau (tr.2, tr.14):\n- **Cú pháp (Syntax)**: **chính tả và văn phạm** của các cấu trúc ngôn ngữ.\n- **Ngữ nghĩa (Semantics)**: **ý nghĩa và hiệu quả** của các cấu trúc ngôn ngữ.\n\n**Ví dụ minh họa** (bổ trợ để phân biệt rõ hai khái niệm ở tr.14):\n```\nint x = 5       // Lỗi CÚ PHÁP: thiếu dấu chấm phẩy `;` (vi phạm văn phạm)\nfro (i = 0; ...) // Lỗi CÚ PHÁP: sai chính tả từ khóa `for`\ny = x + \"abc\";  // Đúng cú pháp (vế = biểu thức), nhưng lỗi NGỮ NGHĨA: sai kiểu dữ liệu\nz = unknown + 1; // Đúng cú pháp, nhưng lỗi NGỮ NGHĨA: biến `unknown` chưa khai báo\n```\nTóm lại: cú pháp trả lời \"câu lệnh viết có đúng hình thức/văn phạm không?\"; ngữ nghĩa trả lời \"câu lệnh hợp lệ về mặt ý nghĩa, kiểu, khai báo và sẽ làm gì khi chạy?\".",
    pitfalls: [
      "Đừng đảo ngược hai định nghĩa: chính tả/văn phạm thuộc **cú pháp**, còn ý nghĩa/hiệu quả thuộc **ngữ nghĩa**.",
      "Lỗi dùng biến chưa khai báo hay cộng sai kiểu vẫn viết đúng dạng ngữ pháp nên thuộc **ngữ nghĩa**, không phải cú pháp."
    ],
    ref: "Bài 1 tr.2, 14"
  }, {
    title: "K3. Bộ xử lý ngôn ngữ và 3 ngôn ngữ của trình biên dịch",
    body: "**Bộ xử lý ngôn ngữ (Language Processor)** là phần mềm đọc một chương trình viết bằng **ngôn ngữ nguồn** và dịch sang một chương trình tương đương trên **ngôn ngữ đích** (tr.15). Nếu chương trình đích viết trên **mã máy**, người dùng có thể ra lệnh thực hiện trực tiếp.\n\n**4 ví dụ bộ xử lý ngôn ngữ** (tr.16):\n- **Compiler (Trình biên dịch)**: dịch từ ngôn ngữ nguồn (cấp cao) sang mã máy (ngôn ngữ cấp thấp).\n- **Assembler (Trình hợp dịch)**: dịch từ Assembly sang mã máy.\n- **Interpreter (Trình thông dịch)**: dịch và thực thi trực tiếp từng thao tác của chương trình nguồn dựa trên dữ liệu do người sử dụng cung cấp.\n- **Compiler – Compiler**: bộ sinh compiler (công cụ tạo ra trình biên dịch từ mô tả đặc tả).\n\n**3 ngôn ngữ gắn với một trình biên dịch** (tr.19):\n1. **Ngôn ngữ nguồn**: ngôn ngữ của chương trình đầu vào (thường là cấp cao).\n2. **Ngôn ngữ đích**: ngôn ngữ của chương trình đầu ra (cấp thấp / mã máy / Assembly).\n3. **Ngôn ngữ thực hiện**: ngôn ngữ dùng để **viết bản thân trình biên dịch** đó.\n\nVí dụ trong học phần IT3323: trình biên dịch KPL của các bài thực hành có ngôn ngữ nguồn là `KPL`, ngôn ngữ đích là Assembly máy ngăn xếp, và ngôn ngữ thực hiện là `C`.",
    pitfalls: [
      "Nhầm **ngôn ngữ thực hiện** với ngôn ngữ nguồn hoặc ngôn ngữ đích: ngôn ngữ thực hiện là ngôn ngữ lập trình dùng để code ra chính trình biên dịch.",
      "Ngôn ngữ thực hiện (ví dụ C) chạy trên máy A không bắt buộc ngôn ngữ đích phải là mã máy của máy A (trình biên dịch hoàn toàn có thể dịch chéo sang máy B).",
      "Nhầm `Compiler – Compiler` là trình biên dịch chạy 2 pha; thực chất nó là **bộ sinh compiler**.",
      "Ghi chú chính tả trên slide tr.16: dòng Interpreter bị gõ nhầm thành \"địch\" thay vì \"dịch\"."
    ],
    ref: "Bài 1 tr.15–16, 19"
  }, {
    title: "K4. Chuỗi hệ thống xử lý nhiều tệp và các công cụ liên quan",
    body: "Khi ngôn ngữ cho phép viết chương trình trên nhiều tệp, quá trình biến đổi đến mã máy chạy được đi qua một chuỗi nhiều công cụ (tr.17, chuẩn hóa theo sơ đồ gốc Dragon Book Fig. 1.5):\n```\nChương trình nguồn khung\n        │\n        ▼\n  [Bộ tiền xử lý]  (Preprocessor)\n        │\n        ▼\nChương trình nguồn\n        │\n        ▼\n  [Trình biên dịch] (Compiler)\n        │\n        ▼\nChương trình đích bằng Assembly\n        │\n        ▼\n    [Assembler]\n        │\n        ▼\nMã máy với phân phối bộ nhớ logic  ◀── Thư viện, các tệp với phân phối bộ nhớ logic\n        │                                     │\n        ▼                                     │\n[loader / link-editor] ◀──────────────────────┘\n        │\n        ▼\nMã máy tuyệt đối (chạy được)\n```\n\n**8 công cụ liên quan đến trình biên dịch** (tr.25):\n1. **Interpreter (Trình thông dịch)**: dịch và chạy trực tiếp từng lệnh.\n2. **Assembler**: dịch hợp ngữ Assembly sang mã máy (với phân phối bộ nhớ logic).\n3. **Linker (link-editor)**: liên kết các tệp mã máy logic và thư viện thành chương trình hoàn chỉnh.\n4. **Loader**: nạp mã máy vào bộ nhớ để thực thi (cấp địa chỉ tuyệt đối).\n5. **Preprocessor (Bộ tiền xử lý)**: xử lý chỉ thị trước khi biên dịch (vd gom tệp, macro) để ra chương trình nguồn đầy đủ.\n6. **Editor** (minh họa KDevelop tr.23; mô tả bổ trợ): trình soạn thảo mã nguồn.\n7. **Debugger** (tr.25 chỉ nêu tên; mô tả bổ trợ chuẩn ngành): công cụ theo dõi, đặt điểm dừng và gỡ lỗi chương trình.\n8. **Profiler** (tr.25 chỉ nêu tên; mô tả bổ trợ chuẩn ngành): công cụ đo đạc, phân tích hiệu năng (thời gian chạy, tần suất gọi hàm, bộ nhớ).",
    pitfalls: [
      "**Lỗi nhãn trên slide tr.17**: hộp thứ 3 ghi `Assembler | Interpreter` dễ khiến người đọc hiểu nhầm rằng Interpreter cũng dịch Assembly sang mã máy với phân phối bộ nhớ logic. Theo sơ đồ gốc Dragon Book (Fig. 1.5), khâu đó chỉ là **Assembler**.",
      "Đừng nhầm đầu ra của Trình biên dịch (`Assembly`) hoặc Assembler (`mã máy với phân phối bộ nhớ logic`) với `mã máy tuyệt đối` — chỉ sau `loader/link-editor` mới có mã máy tuyệt đối.",
      "Nếu thiếu một tệp đối tượng (`.o`) định nghĩa hàm đã khai báo nguyên mẫu, `Preprocessor` và `Compiler` vẫn chạy qua từng tệp riêng lẻ và lỗi sẽ nổ ở bước **Linker**.",
      "Đừng nhầm **Debugger** (tìm và sửa lỗi logic/runtime) với **Profiler** (đo hiệu năng, tìm điểm nghẽn)."
    ],
    ref: "Bài 1 tr.17, 23, 25"
  }, {
    title: "K5. Ba mô hình thực thi: Compiler, Interpreter và Mô hình lai",
    body: "Slide tr.18 mô tả ba mô hình tổ chức việc dịch và thực thi chương trình:\n```\n1. Compiler (dịch trực tiếp ra mã máy):\n   Mã nguồn → scanner → parser → ... → code generator → Mã máy → loader → Thực thi\n\n2. Interpreter thuần (trực tiếp thực hiện từng lệnh mã nguồn):\n   Mã nguồn → scanner → parser → Thông dịch (chạy trực tiếp)\n\n3. Biến thể của Interpreter (thông dịch mã trung gian):\n   Mã nguồn → ... compiler ... → Mã trung gian → VM (máy ảo thực thi)\n```\n\n**Ví dụ minh họa theo slide Bài 1** (tr.20–22, 24):\n- **Biên dịch (Compiler)**: **C** — biên dịch tạo tệp thực thi `.exe` riêng rồi mới chạy.\n- **Thuần thông dịch (Interpreter)**: **Foxpro** (tr.21) và **JavaScript** (theo minh họa tr.22: gõ và chạy từng lệnh trực tiếp trên console mà không cần biên dịch cả chương trình).\n- **Kết hợp biên dịch và thông dịch (mô hình lai)**: **Visual Basic**, **Python** (tr.21, 24) — biên dịch sang dạng trung gian rồi thông dịch/thực thi trên máy ảo (tương tự Java dùng `javac` sinh bytecode `.class` chạy trên JVM).\n\n**Ghi chú thực tế hiện đại (bổ trợ ngoài slide tr.22)**: các engine JavaScript ngày nay (như V8) không chỉ thuần thông dịch mà kết hợp thông dịch với biên dịch tức thời (JIT).",
    pitfalls: [
      "**Câu diễn đạt mâu thuẫn trên slide tr.21**: slide viết \"Mỗi lệnh được dịch thành một đoạn chương trình trong một ngôn ngữ trung gian. Ngôn ngữ trung gian dùng trình dịch compiler.\" — cách viết này dễ khiến người học tưởng mã trung gian phải gọi lại compiler để chạy. Hãy đối chiếu với chính sơ đồ **tr.18**: **compiler** dịch mã nguồn thành **mã trung gian**, sau đó **VM** thực thi mã trung gian.",
      "Cả **Compiler** lẫn **Interpreter** đều phải có `scanner` và `parser` để đọc và phân tích cấu trúc câu lệnh (sơ đồ tr.18).",
      "Ghi chú tr.20: tiêu đề ghi \"Ngôn ngữ C\" nhưng ảnh chụp Dev-C++ mở tệp `Example1.cpp`; vẫn minh họa đúng việc tạo tệp thực thi `.exe`. Ở tr.22, dòng thứ 3 bị ảnh console che mất phần cuối câu."
    ],
    ref: "Bài 1 tr.16, 18, 20–22, 24"
  }],

  questions: [
  /* ======================= MỨC 1 – NHỚ ======================= */
  {
    id: "ch1-q01", type: "single", level: 1, tags: ["the-he-ngon-ngu"],
    stem: "Theo Bài 1, việc phân chia ngôn ngữ lập trình thành **cấp thấp** hay **cấp cao** phụ thuộc vào tiêu chí nào, và những thế hệ nào thuộc nhóm cấp thấp?",
    options: [
      { id: "a", text: "Phụ thuộc mức độ trừu tượng của ngôn ngữ; thế hệ 1 (ngôn ngữ máy) và thế hệ 2 (Assembly) là cấp thấp", why: "Đúng theo slide trang 8–9." },
      { id: "b", text: "Phụ thuộc tốc độ thực thi chương trình; chỉ thế hệ 1 (ngôn ngữ máy) mới là cấp thấp", why: "Sai cả tiêu chí lẫn phân nhóm: tiêu chí là mức độ trừu tượng, và cả thế hệ 1 lẫn thế hệ 2 (Assembly) đều thuộc cấp thấp." },
      { id: "c", text: "Phụ thuộc năm ra đời của ngôn ngữ; thế hệ 1, 2 và 3 đều thuộc cấp thấp", why: "Sai: thế hệ 3 (Fortran, C, C++…) đã thuộc nhóm ngôn ngữ lập trình cấp cao." },
      { id: "d", text: "Phụ thuộc việc có hỗ trợ lập trình hướng đối tượng hay không; Assembly thuộc cấp cao vì dùng từ gợi nhớ", why: "Sai: Assembly vẫn bám sát phần cứng máy nên thuộc thế hệ 2 (cấp thấp)." }
    ],
    answer: ["a"],
    explanation: "Mức độ trừu tượng quyết định cấp thấp (gần máy: 1GL ngôn ngữ máy, 2GL Assembly) hay cấp cao (gần ngôn ngữ tự nhiên: 3GL, 4GL, 5GL).",
    ref: "Bài 1 tr.8–9"
  }, {
    id: "ch1-q02", type: "multi", level: 1, partial: true, tags: ["ngon-ngu-cap-cao"],
    stem: "Chọn **tất cả** các đặc trưng đúng của **ngôn ngữ lập trình cấp cao** được nêu trong Bài 1.",
    options: [
      { id: "a", text: "Độc lập với máy tính và gần với ngôn ngữ tự nhiên", why: "Đúng: đây là hai đặc trưng đầu tiên ở trang 13." },
      { id: "b", text: "Chương trình dễ đọc, dễ viết và dễ bảo trì", why: "Đúng: đặc trưng thứ 3 ở trang 13." },
      { id: "c", text: "Muốn thực hiện chương trình phải dịch sang ngôn ngữ máy, và thực hiện chậm hơn", why: "Đúng: đặc trưng thứ 4 và 5 ở trang 13." },
      { id: "d", text: "CPU thực thi trực tiếp từng câu lệnh cấp cao mà không cần qua bước dịch", why: "Sai: CPU chỉ thực thi trực tiếp mã máy; chương trình cấp cao bắt buộc phải dịch." },
      { id: "e", text: "Chương trình luôn thực hiện nhanh hơn chương trình viết bằng ngôn ngữ máy", why: "Sai: slide nêu rõ chương trình viết bằng ngôn ngữ cấp cao thực hiện chậm hơn." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Trang 13 liệt kê 5 đặc trưng của ngôn ngữ cấp cao: độc lập với máy tính; gần ngôn ngữ tự nhiên; dễ đọc, viết và bảo trì; phải dịch sang ngôn ngữ máy để thực hiện; thực hiện chậm hơn.",
    ref: "Bài 1 tr.13"
  }, {
    id: "ch1-q03", type: "single", level: 1, tags: ["cu-phap-ngu-nghia"],
    stem: "Trong ngôn ngữ lập trình, **cú pháp** và **ngữ nghĩa** được định nghĩa như thế nào?",
    options: [
      { id: "a", text: "Cú pháp là chính tả và văn phạm của các cấu trúc ngôn ngữ; ngữ nghĩa là ý nghĩa và hiệu quả của các cấu trúc ngôn ngữ", why: "Đúng nguyên văn định nghĩa ở trang 14." },
      { id: "b", text: "Cú pháp là ý nghĩa và hiệu quả của các cấu trúc ngôn ngữ; ngữ nghĩa là chính tả và văn phạm của các cấu trúc ngôn ngữ", why: "Sai: đã đảo ngược hai khái niệm." },
      { id: "c", text: "Cú pháp là tập các từ khóa của ngôn ngữ; ngữ nghĩa là tốc độ chạy trên phần cứng", why: "Sai: cú pháp gồm chính tả và văn phạm cấu trúc câu lệnh, còn ngữ nghĩa là ý nghĩa và hiệu quả chứ không phải tốc độ phần cứng." },
      { id: "d", text: "Cú pháp là cách trình biên dịch tối ưu mã; ngữ nghĩa là cách đặt tên biến trong chương trình", why: "Sai: tối ưu mã là một pha dịch (Bài 2), không phải định nghĩa của cú pháp." }
    ],
    answer: ["a"],
    explanation: "Cú pháp quy định chính tả và văn phạm (cách viết đúng hình thức), còn ngữ nghĩa quy định ý nghĩa và hiệu quả (câu lệnh có hợp lệ về logic/kiểu và làm gì).",
    ref: "Bài 1 tr.14"
  }, {
    id: "ch1-q04", type: "table", level: 1, mode: "text", tags: ["bo-xu-ly-ngon-ngu"],
    stem: "Điền mã **bộ xử lý ngôn ngữ** phù hợp với từng mô tả chức năng. Gõ mã: `CMP` = Compiler, `ASM` = Assembler, `INT` = Interpreter, `CC` = Compiler–Compiler.",
    corner: "Mô tả chức năng", cols: ["Mã bộ xử lý"],
    rows: [
      "Dịch chương trình từ ngôn ngữ nguồn sang mã máy",
      "Dịch chương trình từ hợp ngữ Assembly sang mã máy",
      "Dịch và thực thi trực tiếp từng thao tác của chương trình nguồn theo dữ liệu người dùng",
      "Bộ sinh compiler (tạo trình biên dịch từ mô tả đặc tả)"
    ],
    answer: { "0|0": "CMP", "1|0": "ASM", "2|0": "INT", "3|0": "CC" },
    explanation: "Trang 16 phân biệt 4 ví dụ bộ xử lý ngôn ngữ: Compiler (`CMP`), Assembler (`ASM`), Interpreter (`INT`) và Compiler–Compiler (`CC`, bộ sinh compiler — không phải trình biên dịch chạy 2 pha).",
    ref: "Bài 1 tr.15–16"
  }, {
    id: "ch1-q05", type: "single", level: 1, tags: ["ba-ngon-ngu-compiler"],
    stem: "Khi nói về một trình biên dịch (compiler), **ngôn ngữ thực hiện** là gì?",
    options: [
      { id: "a", text: "Ngôn ngữ dùng để viết bản thân trình biên dịch đó", why: "Đúng định nghĩa ở trang 19." },
      { id: "b", text: "Ngôn ngữ của chương trình đầu vào mà trình biên dịch cần đọc", why: "Sai: đó là **ngôn ngữ nguồn**." },
      { id: "c", text: "Ngôn ngữ cấp thấp hoặc mã máy mà trình biên dịch xuất ra", why: "Sai: đó là **ngôn ngữ đích**." },
      { id: "d", text: "Ngôn ngữ tự nhiên dùng để viết tài liệu hướng dẫn sử dụng trình biên dịch", why: "Sai: tài liệu hướng dẫn không nằm trong 3 ngôn ngữ kỹ thuật của trình biên dịch." }
    ],
    answer: ["a"],
    explanation: "Một trình biên dịch gắn với 3 ngôn ngữ: ngôn ngữ nguồn (đầu vào), ngôn ngữ đích (đầu ra) và ngôn ngữ thực hiện (ngôn ngữ lập trình dùng để cài đặt chính trình biên dịch).",
    ref: "Bài 1 tr.19"
  },

  /* ======================= MỨC 2 – HIỂU ======================= */
  {
    id: "ch1-q06", type: "table", level: 2, mode: "text", tags: ["the-he-ngon-ngu"],
    stem: "Xếp từng đặc điểm/ví dụ trong slide vào đúng **thế hệ ngôn ngữ lập trình**. Gõ mã: `1GL`, `2GL`, `3GL`, `4GL`, `5GL`.",
    corner: "Đặc điểm / ví dụ theo slide", cols: ["Thế hệ"],
    rows: [
      "Ngôn ngữ máy (cấp thấp)",
      "Assembly (cấp thấp)",
      "Fortran, Cobol, C, C++, Basic; cho phép khai báo biến và lập trình cấu trúc",
      "SQL, Visual Basic, Oracle; thường dùng trong thương mại, có công cụ tạo form và báo cáo",
      "Giải quyết bài toán dựa trên ràng buộc đưa ra thay vì giải thuật; lập trình logic trong AI"
    ],
    answer: { "0|0": "1GL", "1|0": "2GL", "2|0": "3GL", "3|0": "4GL", "4|0": "5GL" },
    explanation: "Bảng phân loại theo trang 9–12: 1GL là ngôn ngữ máy, 2GL là Assembly, 3GL là ngôn ngữ thủ tục/cấu trúc tổng quát, 4GL là ngôn ngữ chuyên biệt miền (thương mại, form/báo cáo), và 5GL là ngôn ngữ lập trình logic/ràng buộc trong AI.",
    ref: "Bài 1 tr.9–12"
  }, {
    id: "ch1-q07", type: "order", level: 2, tags: ["chuoi-xu-ly-nhieu-tep", "cong-cu-lien-quan"],
    stem: "Theo sơ đồ hệ thống xử lý ngôn ngữ cho chương trình viết trên nhiều tệp (tr.17), sắp xếp đúng **thứ tự 4 khâu xử lý** từ chương trình nguồn khung đến mã máy tuyệt đối.",
    items: [
      { id: "s1", text: "Bộ tiền xử lý (Preprocessor)" },
      { id: "s2", text: "Trình biên dịch (Compiler)" },
      { id: "s3", text: "Assembler (trình hợp dịch)" },
      { id: "s4", text: "loader / link-editor (Linker & Loader)" }
    ],
    answerOrder: ["s1", "s2", "s3", "s4"],
    explanation: "Thứ tự chuẩn trên sơ đồ trang 17: Bộ tiền xử lý (từ nguồn khung → nguồn) → Trình biên dịch (→ Assembly) → Assembler (→ mã máy phân phối bộ nhớ logic) → loader/link-editor (gộp thư viện → mã máy tuyệt đối).",
    ref: "Bài 1 tr.17"
  }, {
    id: "ch1-q08", type: "single", level: 2, tags: ["chuoi-xu-ly-nhieu-tep"],
    stem: "Trên sơ đồ xử lý chương trình nhiều tệp ở trang 17, **đầu vào** và **đầu ra trực tiếp** của khâu `loader / link-editor` là gì?",
    options: [
      { id: "a", text: "Đầu vào: mã máy với phân phối bộ nhớ logic cùng thư viện/các tệp phân phối bộ nhớ logic; Đầu ra: mã máy tuyệt đối", why: "Đúng theo hai mũi tên vào và mũi tên ra ở cuối sơ đồ trang 17." },
      { id: "b", text: "Đầu vào: chương trình đích bằng Assembly và thư viện; Đầu ra: mã máy với phân phối bộ nhớ logic", why: "Sai: Assembly là đầu vào của Assembler, không phải của loader/link-editor." },
      { id: "c", text: "Đầu vào: chương trình nguồn khung và thư viện; Đầu ra: chương trình nguồn đầy đủ", why: "Sai: biến đổi nguồn khung → chương trình nguồn là nhiệm vụ của Bộ tiền xử lý." },
      { id: "d", text: "Đầu vào: chương trình nguồn; Đầu ra: chương trình đích bằng Assembly", why: "Sai: đó là đầu vào và đầu ra của Trình biên dịch." }
    ],
    answer: ["a"],
    explanation: "`loader/link-editor` nhận mã máy logic (từ Assembler) kết hợp với thư viện và các tệp mã máy logic khác để tạo ra **mã máy tuyệt đối** có thể chạy ngay.",
    ref: "Bài 1 tr.17"
  }, {
    id: "ch1-q09", type: "table", level: 2, mode: "text", tags: ["cong-cu-lien-quan"],
    stem: "Ghép 4 công cụ liên quan đến trình biên dịch với vai trò tương ứng (lưu ý: trang 25 chỉ liệt kê tên 8 công cụ, phần mô tả chi tiết cho `Editor`, `Debugger`, `Profiler` được bổ trợ theo chuẩn ngành). Gõ mã: `PRE` = Preprocessor, `EDT` = Editor, `DBG` = Debugger, `PRF` = Profiler.",
    corner: "Vai trò công cụ", cols: ["Mã công cụ"],
    rows: [
      "Xử lý chương trình nguồn khung để tạo chương trình nguồn đầy đủ trước khi biên dịch",
      "Trình soạn thảo mã nguồn chương trình (minh họa KDevelop ở tr.23)",
      "Hỗ trợ đặt điểm dừng, theo dõi biến và tìm lỗi khi chương trình chạy",
      "Đo đạc, phân tích hiệu năng (thời gian chạy, điểm nghẽn) của chương trình"
    ],
    answer: { "0|0": "PRE", "1|0": "EDT", "2|0": "DBG", "3|0": "PRF" },
    explanation: "`PRE` (Bộ tiền xử lý) xuất hiện ở tr.17; `EDT` (Editor) được minh họa bằng cửa sổ KDevelop ở tr.23; `DBG` (Debugger) và `PRF` (Profiler) được nêu tên ở tr.25 — mô tả cụ thể trong bảng là phần giải thích bổ trợ theo chuẩn ngành.",
    ref: "Bài 1 tr.17, 23, 25"
  }, {
    id: "ch1-q10", type: "single", level: 2, tags: ["compiler-interpreter-vm"],
    stem: "So sánh 3 sơ đồ kiến trúc ở trang 18 (**Compiler**, **Interpreter thuần**, và **Biến thể thông dịch mã trung gian**), nhận định nào dưới đây đúng?",
    options: [
      { id: "a", text: "Compiler dịch ra mã máy rồi loader nạp chạy; Interpreter thuần chạy thẳng từng lệnh sau scanner/parser; biến thể lai dùng compiler dịch ra mã trung gian rồi VM thực thi", why: "Đúng theo 3 sơ đồ minh họa ở trang 18." },
      { id: "b", text: "Interpreter thuần bỏ qua hoàn toàn scanner và parser để thực hiện thẳng từng ký tự mã nguồn", why: "Sai: sơ đồ trang 18 cho thấy Interpreter thuần vẫn có `scanner → parser` trước khi thông dịch." },
      { id: "c", text: "Trong biến thể thông dịch mã trung gian, máy ảo VM tự dịch trực tiếp từ mã nguồn không cần compiler", why: "Sai: mũi tên trên sơ đồ trang 18 là `Mã nguồn → compiler → Mã trung gian → VM`." },
      { id: "d", text: "Compiler chỉ tạo ra mã trung gian trên ổ đĩa chứ không bao giờ tạo được mã máy cho loader nạp", why: "Sai: mô hình Compiler ở đầu trang 18 đi từ mã nguồn qua `code generator` tạo `Mã máy` rồi tới `loader`." }
    ],
    answer: ["a"],
    explanation: "Cả 3 mô hình đều phân tích mã nguồn (bắt đầu từ scanner/parser): Compiler sinh mã máy cho CPU (qua loader), Interpreter thuần thực hiện ngay từng lệnh, còn biến thể lai sinh mã trung gian để máy ảo (VM) thực thi.",
    ref: "Bài 1 tr.18, 21"
  }, {
    id: "ch1-q11", type: "multi", level: 2, partial: true, tags: ["compiler-interpreter-vm"],
    stem: "Theo **các ví dụ minh họa trong slide Bài 1**, chọn **tất cả** các nhận định đúng về cách dịch của từng ngôn ngữ.",
    options: [
      { id: "a", text: "C được minh họa là ngôn ngữ biên dịch, tạo ra tệp thực thi riêng (`.exe`) rồi mới chạy", why: "Đúng theo minh họa Dev-C++ trang 20." },
      { id: "b", text: "Foxpro là ngôn ngữ hoàn toàn dùng trình thông dịch", why: "Đúng theo trang 21." },
      { id: "c", text: "JavaScript (theo minh họa trang 22) thực hiện từng lệnh trên cửa sổ console mà không cần biên dịch cả chương trình", why: "Đúng theo slide trang 22 (mô hình nhập môn; thực tế hiện đại có thêm JIT)." },
      { id: "d", text: "Python và Visual Basic là các ngôn ngữ kết hợp thông dịch và biên dịch", why: "Đúng theo trang 21 và 24." },
      { id: "e", text: "Python chỉ dùng trình biên dịch thuần tạo mã máy CPU giống C, không có trình thông dịch", why: "Sai: trang 21 và 24 xếp Python vào nhóm tiếp cận lai giữa interpreter và compiler." }
    ],
    answer: ["a", "b", "c", "d"],
    explanation: "Theo slide: C (tr.20) thuộc nhóm biên dịch; Foxpro (tr.21) và JavaScript (tr.22) minh họa thuần thông dịch; Visual Basic và Python (tr.21, 24) thuộc nhóm kết hợp lai. **Lưu ý bổ trợ ngoài slide**: trong thực tế hiện đại, các engine JavaScript (như V8) dùng thêm biên dịch tức thời JIT để tăng tốc.",
    ref: "Bài 1 tr.20–22, 24"
  },

  /* ======================= MỨC 3 – VẬN DỤNG ======================= */
  {
    id: "ch1-q12", type: "single", level: 3, tags: ["the-he-ngon-ngu"],
    stem: "Một lập trình viên viết đoạn mã sau (ví dụ mới ngoài slide), trong đó không viết vòng lặp hay thuật toán tìm kiếm mà chỉ mô tả dữ kiện và ràng buộc để hệ thống tự suy diễn kết quả:\n```\ncha(an, binh).\ncha(binh, chi).\nto_tien(X, Y) :- cha(X, Y).\nto_tien(X, Z) :- cha(X, Y), to_tien(Y, Z).\n```\nNgôn ngữ này thuộc **thế hệ thứ mấy**?",
    options: [
      { id: "a", text: "Thế hệ thứ năm (5GL)", why: "Đúng: đây là lập trình logic (kiểu Prolog) — giải bài toán dựa trên ràng buộc đưa ra để máy tự giải." },
      { id: "b", text: "Thế hệ thứ tư (4GL)", why: "Sai: 4GL dùng trong lĩnh vực cụ thể (như thương mại, SQL, tạo form/báo cáo), không phải suy diễn logic theo ràng buộc." },
      { id: "c", text: "Thế hệ thứ ba (3GL)", why: "Sai: 3GL yêu cầu người lập trình viết rõ giải thuật điều khiển (như vòng lặp, rẽ nhánh trong C/Fortran)." },
      { id: "d", text: "Thế hệ thứ hai (2GL)", why: "Sai: 2GL là Assembly làm việc với thanh ghi và lệnh máy." }
    ],
    answer: ["a"],
    explanation: "Đoạn mã trên nêu các sự kiện (`cha`) và luật ràng buộc (`to_tien`) mà không chỉ rõ từng bước duyệt thuật toán — đúng đặc trưng thế hệ thứ năm (tr.12).",
    ref: "Bài 1 tr.9–12"
  }, {
    id: "ch1-q13", type: "table", level: 3, mode: "text", tags: ["cu-phap-ngu-nghia"],
    stem: "Phân loại 4 lỗi trên đoạn mã mới dưới đây thành lỗi **cú pháp** hay lỗi **ngữ nghĩa**. Gõ mã: `CP` = Cú pháp, `NN` = Ngữ nghĩa.",
    corner: "Tình huống lỗi mới", cols: ["Loại lỗi"],
    rows: [
      "Thiếu dấu ngoặc đóng ) trong lệnh: if (x > 0 { x = 1; }",
      "Viết sai chính tả từ khóa fro thay cho for: fro (int i = 0; i < 5; i++)",
      "Cộng chuỗi với số nguyên rồi gán cho biến nguyên: int k = \"abc\" + 5;",
      "Gọi hàm tinhTong(x) khi hàm tinhTong chưa từng được khai báo"
    ],
    answer: { "0|0": "CP", "1|0": "CP", "2|0": "NN", "3|0": "NN" },
    explanation: "Thiếu dấu ngoặc đóng `)` và viết sai chính tả từ khóa `fro` làm sai chính tả/văn phạm nên là lỗi **cú pháp (`CP`)**. Ngược lại, `int k = \"abc\" + 5;` và `tinhTong(x)` đều đúng dạng văn phạm nhưng sai kiểu hoặc thiếu khai báo định danh nên là lỗi **ngữ nghĩa (`NN`)**.",
    ref: "Bài 1 tr.14"
  }, {
    id: "ch1-q14", type: "table", level: 3, mode: "text", tags: ["bo-xu-ly-ngon-ngu", "ba-ngon-ngu-compiler"],
    stem: "Xác định **3 ngôn ngữ** (Nguồn, Đích, Thực hiện) cho 2 trình biên dịch dưới đây. Chỉ dùng đúng các mã viết tắt: `RUST`, `ARM64`, `C++`, `KPL`, `VMASM`, `C`.\n- Trình biên dịch 1: `RustC-Mini` được nhóm tác giả lập trình bằng ngôn ngữ C++, dùng để dịch mã nguồn Rust sang hợp ngữ ARM64.\n- Trình biên dịch 2: Trình biên dịch môn học (bài thực hành) được viết bằng C, dùng để dịch mã nguồn KPL sang Assembly máy ngăn xếp.",
    corner: "Trình biên dịch", cols: ["Ngôn ngữ nguồn", "Ngôn ngữ đích", "Ngôn ngữ thực hiện"],
    rows: ["RustC-Mini", "Trình biên dịch KPL"],
    answer: {
      "0|0": "RUST", "0|1": "ARM64", "0|2": "C++",
      "1|0": "KPL", "1|1": "VMASM", "1|2": "C"
    },
    explanation: "Quy tắc trang 19: ngôn ngữ **nguồn** là đầu vào cần dịch (`RUST`, `KPL`); ngôn ngữ **đích** là đầu ra sinh ra (`ARM64`, `VMASM`); ngôn ngữ **thực hiện** là ngôn ngữ dùng để code bản thân trình biên dịch (`C++`, `C`).",
    ref: "Bài 1 tr.15, 19"
  }, {
    id: "ch1-q15", type: "cloze", level: 3, tags: ["chuoi-xu-ly-nhieu-tep", "cong-cu-lien-quan"],
    stem: "Một dự án C mới có `main.c` (chứa `#include \"calc.h\"`), `calc.c` và thư viện toán `libm`. Hoàn thiện sơ đồ đường đi của `main.c` theo chuỗi xử lý nhiều tệp (tr.17).",
    code: `main.c (chứa #include "calc.h")
   │
   ▼
[ {{b1}} ]
   │
   ▼
Mã nguồn C đã mở rộng header
   │
   ▼
[ Trình biên dịch (Compiler) ]
   │
   ▼
Tệp Assembly (main.s)
   │
   ▼
[ Assembler ]
   │
   ▼
{{b2}} (main.o)  ◀── calc.o + thư viện libm
   │                                       │
   ▼                                       │
[ {{b3}} ] ◀───────────────────────────────┘
   │
   ▼
Mã máy tuyệt đối (main.exe)`,
    blanks: [
      { id: "b1", choices: ["Bộ tiền xử lý", "Assembler", "Linker/Loader"], answer: "Bộ tiền xử lý" },
      { id: "b2", choices: ["Mã máy với phân phối bộ nhớ logic", "Mã máy tuyệt đối", "Chương trình nguồn khung"], answer: "Mã máy với phân phối bộ nhớ logic" },
      { id: "b3", choices: ["Linker/Loader", "Bộ tiền xử lý", "Compiler – Compiler"], answer: "Linker/Loader" }
    ],
    explanation: "- Bước 1 phải dùng **Bộ tiền xử lý** để xử lý `#include \"calc.h\"` trước khi biên dịch.\n- Đầu ra của Assembler là tệp đối tượng `main.o` ở dạng **mã máy với phân phối bộ nhớ logic** (chưa phải mã máy tuyệt đối vì còn tham chiếu sang `calc.o` và `libm`).\n- Bước cuối là **Linker/Loader** (`loader/link-editor`) để gắn `main.o`, `calc.o`, `libm` thành tệp thực thi tuyệt đối.",
    ref: "Bài 1 tr.17"
  }, {
    id: "ch1-q16", type: "single", level: 3, tags: ["compiler-interpreter-vm", "ngon-ngu-cap-cao"],
    stem: "Trong hệ sinh thái Java (ví dụ mới ngoài slide), công cụ `javac` biên dịch tệp `.java` thành bytecode `.class`, sau đó máy ảo JVM đọc tệp `.class` để chạy trên nhiều hệ điều hành khác nhau (Windows, Linux, macOS). Kiến trúc này tương ứng với mô hình nào trong Bài 1 và đem lại lợi thế nổi bật gì?",
    options: [
      { id: "a", text: "Biến thể lai (compiler → mã trung gian → VM): tăng tính độc lập nền tảng và tối ưu hơn thuần thông dịch trực tiếp mã nguồn", why: "Đúng: khớp hoàn toàn sơ đồ nhánh 3 ở trang 18 và ưu điểm mã trung gian." },
      { id: "b", text: "Compiler thuần tạo mã máy tuyệt đối: tệp `.class` là mã máy CPU gốc nên không cần máy ảo", why: "Sai: bytecode `.class` là mã trung gian chứ không phải mã máy x86/ARM, nên bắt buộc cần JVM." },
      { id: "c", text: "Interpreter thuần: `javac` không tham gia vào quá trình dịch mà JVM đọc thẳng văn bản `.java` từng dòng", why: "Sai: `javac` chính là trình biên dịch tạo mã trung gian `.class`." },
      { id: "d", text: "Assembler + Linker: `javac` dịch Assembly thành tệp `.exe` cố định cho một hệ điều hành", why: "Sai: nếu là `.exe` cố định theo OS thì không thể mang nguyên `.class` sang chạy đa nền tảng qua JVM." }
    ],
    answer: ["a"],
    explanation: "`javac` đóng vai trò compiler sinh mã trung gian (bytecode `.class`), còn JVM là VM thực thi mã trung gian đó — đúng mô hình biến thể thứ 3 ở trang 18.",
    ref: "Bài 1 tr.13, 18, 21"
  },

  /* ======================= MỨC 4 – VẬN DỤNG CAO ======================= */
  {
    id: "ch1-q17", type: "scenario", level: 4, tags: ["chuoi-xu-ly-nhieu-tep", "compiler-interpreter-vm"],
    stem: "Khi ôn tập slide Bài 1 và chạy thử một dự án C gồm hai tệp `a.c` (có khai báo nguyên mẫu `int foo(int);` và gọi `foo(3)`) và `b.c` (chứa định nghĩa `int foo(int x) { return x + 1; }`), một sinh viên gặp hai thắc mắc.",
    parts: [{
      type: "single",
      stem: "(a) Dựa vào sơ đồ chuẩn trang 18 và Dragon Book, cặp nhận định sai nào dưới đây bắt nguồn từ việc đọc máy móc nhãn/câu chữ chưa chuẩn trên slide trang 17 và trang 21?",
      options: [
        { id: "a", text: "(1) Tưởng Interpreter cũng dịch Assembly sang mã máy logic vì hộp tr.17 ghi `Assembler | Interpreter`; (2) Tưởng mã trung gian cần gọi lại compiler để dịch ngược vì câu tr.21 viết \"Ngôn ngữ trung gian dùng trình dịch compiler\"", why: "Đúng: cả hai đều là chỗ dễ hiểu nhầm trực tiếp trên slide tr.17 và tr.21." },
        { id: "b", text: "(1) Tưởng Bộ tiền xử lý nằm sau Assembler; (2) Tưởng trình biên dịch C không tạo được tệp `.exe`", why: "Sai: sơ đồ tr.17 đặt Bộ tiền xử lý ở đầu và tr.20 minh họa rõ C tạo `.exe`." },
        { id: "c", text: "(1) Tưởng ngôn ngữ cấp cao luôn chạy nhanh hơn mã máy; (2) Tưởng Interpreter không có parser", why: "Sai: tr.13 ghi rõ NN cấp cao chạy chậm hơn và tr.18 vẽ rõ `parser` trong Interpreter." },
        { id: "d", text: "(1) Tưởng Compiler–Compiler là trình biên dịch chạy bằng C++; (2) Tưởng 5GL dùng để tạo form báo cáo", why: "Sai: những nhầm lẫn này không xuất phát từ hộp tr.17 hay câu tr.21." }
      ],
      answer: ["a"],
      explanation: "Ở tr.17 bản gốc là **Assembler** (không phải Interpreter); ở tr.21 câu viết tối nghĩa ngược với sơ đồ tr.18 (`Mã nguồn → compiler → Mã trung gian → VM`)."
    }, {
      type: "single",
      stem: "(b) Khi biên dịch riêng `a.c` thành `a.o` rồi chạy tiếp nhưng **quên đưa `b.o`** vào lệnh ghép nối cuối cùng, lỗi `undefined reference to foo` xảy ra ở khâu nào, và vì sao các khâu trước đó trên `a.c` vẫn đi qua?",
      options: [
        { id: "a", text: "Lỗi xảy ra ở khâu `Linker/Loader`; Preprocessor và Compiler trên `a.c` vẫn qua vì đã thấy khai báo nguyên mẫu `int foo(int);` hợp lệ về cú pháp/ngữ nghĩa cục bộ", why: "Đúng: việc giải quyết tham chiếu giữa nhiều tệp mã máy logic là nhiệm vụ của Linker." },
        { id: "b", text: "Lỗi xảy ra ở `Bộ tiền xử lý`, vì Bộ tiền xử lý có nhiệm vụ tìm thân hàm `foo` trong tất cả tệp `.c`", why: "Sai: Bộ tiền xử lý chỉ mở rộng chỉ thị như `#include`, không liên kết thân hàm giữa các tệp `.o`." },
        { id: "c", text: "Lỗi xảy ra ở `Assembler`, vì Assembler không hiểu cú pháp lời gọi hàm `foo(3)`", why: "Sai: đến Assembler thì mã đã là Assembly hợp lệ và chỉ tạo tệp mã máy phân phối bộ nhớ logic `a.o`." },
        { id: "d", text: "Lỗi xảy ra ở `Debugger`, vì Debugger chịu trách nhiệm ghép thư viện khi thiếu mã nguồn", why: "Sai: Debugger là công cụ gỡ lỗi khi chạy, không thực hiện ghép nối tệp đối tượng." }
      ],
      answer: ["a"],
      explanation: "Biên dịch tách rời giúp mỗi tệp `.c` đi qua Tiền xử lý → Biên dịch → Assembler để tạo `.o` (mã máy logic). Chỉ tới **Linker/Loader** khi ghép mọi `.o` và thư viện thành mã máy tuyệt đối mới phát hiện thiếu phần thân `foo` trong `b.o`.",
      ref: "Bài 1 tr.17"
    }],
    explanation: "Câu phân tích kiểm tra hai kỹ năng: nhận ra điểm chưa chuẩn trên slide (tr.17, tr.21) bằng đối chiếu mô hình, và chẩn đoán đúng vị trí phát sinh lỗi khi thiếu tệp đối tượng trong chuỗi nhiều tệp.",
    ref: "Bài 1 tr.16–18, 21"
  }, {
    id: "ch1-q18", type: "scenario", level: 4, tags: ["ba-ngon-ngu-compiler", "ngon-ngu-cap-cao"],
    stem: "Bạn đang làm việc trên máy tính cá nhân dùng CPU **x86-64** (đã cài sẵn một trình biên dịch `C → x86-64`). Bạn vừa tải về **mã nguồn** của trình biên dịch `MyComp` với thông số: ngôn ngữ nguồn = `KPL`, ngôn ngữ đích = `ARM`, ngôn ngữ thực hiện = `C`.",
    parts: [{
      type: "single",
      stem: "(a) Có thể cho CPU x86-64 chạy thẳng tệp mã nguồn C của `MyComp` ngay lập tức không, và cần làm bước nào trước?",
      options: [
        { id: "a", text: "Không; vì C là ngôn ngữ cấp cao nên phải dùng trình biên dịch `C → x86-64` sẵn có để dịch mã nguồn `MyComp` thành mã máy x86-64 trước", why: "Đúng: áp dụng đặc trưng ngôn ngữ cấp cao (tr.13) và khái niệm ngôn ngữ thực hiện (tr.19)." },
        { id: "b", text: "Có; vì `MyComp` là một trình biên dịch nên hệ điều hành tự chạy được mà không cần biên dịch lại", why: "Sai: bản thân mã nguồn của trình biên dịch viết bằng C vẫn là một chương trình cấp cao, cần được dịch ra mã máy của máy đang chạy." },
        { id: "c", text: "Không; phải chờ chuyển toàn bộ mã nguồn `MyComp` sang máy ARM mới biên dịch được `MyComp`", why: "Sai: ngôn ngữ thực hiện là C và ta đang có sẵn trình biên dịch `C → x86-64` để tạo ra tệp thực thi chạy ngay trên máy x86-64." },
        { id: "d", text: "Có; chỉ cần chạy qua `Assembler` của ARM là máy x86-64 hiểu được mã nguồn C", why: "Sai: Assembler chỉ dịch Assembly chứ không dịch C, và mã ARM không chạy trực tiếp trên x86-64." }
      ],
      answer: ["a"],
      explanation: "`MyComp` được viết bằng C (ngôn ngữ thực hiện) nên trên máy x86-64 cần biên dịch `MyComp` từ C sang mã máy x86-64 để chạy."
    }, {
      type: "single",
      stem: "(b) Sau khi đã chạy được `MyComp` trên máy x86-64 để biên dịch một chương trình `test.kpl`, tệp đích thu được chạy trực tiếp trên kiến trúc máy nào và vì sao?",
      options: [
        { id: "a", text: "Chạy trực tiếp trên máy **ARM**, vì ngôn ngữ đích của `MyComp` là ARM (ngôn ngữ thực hiện không quyết định kiến trúc tệp đích)", why: "Đúng: tách bạch rõ vai trò ngôn ngữ đích (`ARM`) với máy chạy trình biên dịch (`x86-64`)." },
        { id: "b", text: "Chạy trực tiếp trên máy **x86-64**, vì `MyComp` được chạy trên CPU x86-64", why: "Sai: máy host chạy compiler là x86-64, nhưng đầu ra compiler xuất ra thuộc ngôn ngữ đích `ARM`." },
        { id: "c", text: "Chạy trực tiếp trên cả x86-64 lẫn ARM nhờ viết bằng ngôn ngữ C", why: "Sai: tính độc lập máy của C chỉ giúp biên dịch lại `MyComp`, còn mã máy đích do `MyComp` sinh ra chỉ dành cho `ARM`." },
        { id: "d", text: "Không chạy được ở đâu vì C không phải ngôn ngữ máy", why: "Sai: `MyComp` dịch `test.kpl` ra ngôn ngữ đích `ARM`." }
      ],
      answer: ["a"],
      explanation: "Đây là tình huống biên dịch chéo (cross-compilation): trình biên dịch thực thi trên máy x86-64 (nhờ biên dịch từ ngôn ngữ thực hiện C), nhưng sản phẩm nó sinh ra cho `test.kpl` là mã ngôn ngữ đích `ARM`."
    }],
    explanation: "Tư duy tách biệt 3 ngôn ngữ của trình biên dịch (tr.19) kết hợp đặc trưng ngôn ngữ cấp cao phải dịch sang mã máy (tr.13): ngôn ngữ thực hiện quyết định compiler chạy được trên máy nào, còn ngôn ngữ đích quyết định chương trình được biên dịch chạy trên máy nào.",
    ref: "Bài 1 tr.13, 15, 19"
  }, {
    id: "ch1-q19", type: "scenario", level: 4, tags: ["compiler-interpreter-vm", "bo-xu-ly-ngon-ngu", "ngon-ngu-cap-cao"],
    stem: "Một nhóm kỹ sư thiết kế hạ tầng ngôn ngữ cho hai hệ thống mới và muốn tăng tốc độ phát triển công cụ dịch.",
    parts: [{
      type: "single",
      stem: "(a) **Hệ thống A** là phần mềm điều khiển trên vi điều khiển nhúng chỉ dùng 1 dòng CPU cố định, đòi hỏi tốc độ chạy tối đa. **Hệ thống B** là công cụ học lập trình trực tuyến chạy trên nhiều HĐH, cần chạy thử từng lệnh tương tác ngay hoặc phát hành một dạng mã dùng chung qua VM. Kiến trúc dịch nào phù hợp nhất cho A và B?",
      options: [
        { id: "a", text: "A: Compiler dịch thẳng ra mã máy tuyệt đối; B: Interpreter thuần hoặc mô hình lai (compiler → mã trung gian → VM)", why: "Đúng: A tối ưu tốc độ thực thi trên 1 CPU cố định; B ưu tiên tương tác từng lệnh hoặc đa nền tảng qua VM." },
        { id: "b", text: "A: Interpreter thuần chạy từng dòng; B: Compiler dịch ra mã máy x86-64 cố định", why: "Sai: đảo ngược hoàn toàn ưu/nhược điểm của hai mô hình." },
        { id: "c", text: "Cả A và B đều bắt buộc dùng trình thông dịch thuần vì không cần bước dịch", why: "Sai: Hệ thống A cần tốc độ tối đa trên 1 CPU nên biên dịch ra mã máy vượt trội hơn thông dịch." },
        { id: "d", text: "A: Assembler dịch JavaScript; B: Bộ tiền xử lý thay thế toàn bộ VM", why: "Sai: Assembler chỉ dịch Assembly, còn Bộ tiền xử lý không thực thi chương trình." }
      ],
      answer: ["a"],
      explanation: "Biên dịch ra mã máy cho tốc độ chạy cao nhất trên kiến trúc đích cố định (tr.13, 18, 20), còn thông dịch hoặc mô hình lai với VM phù hợp cho thực thi tương tác từng lệnh và đa nền tảng (tr.18, 21–22)."
    }, {
      type: "single",
      stem: "(b) Nhóm muốn xây dựng nhanh một trình biên dịch cho ngôn ngữ miền riêng (DSL) phục vụ nghiệp vụ công ty (như nhu cầu nêu ở tr.3) thay vì viết thủ công hoàn toàn từ đầu. Họ nên chọn loại công cụ nào trong Bài 1?",
      options: [
        { id: "a", text: "Compiler–Compiler (bộ sinh compiler)", why: "Đúng: đây là công cụ sinh tự động trình biên dịch từ đặc tả ngôn ngữ (tr.16)." },
        { id: "b", text: "Loader", why: "Sai: Loader chỉ nạp mã máy vào bộ nhớ để thực thi." },
        { id: "c", text: "Profiler", why: "Sai: Profiler dùng để đo đạc hiệu năng chương trình đã viết." },
        { id: "d", text: "Editor", why: "Sai: Editor chỉ là công cụ soạn thảo văn bản mã nguồn." }
      ],
      answer: ["a"],
      explanation: "Bài 1 trang 3 nêu nhu cầu xây dựng ngôn ngữ phục vụ mục đích riêng cho công ty/tổ chức, và trang 16 giới thiệu `Compiler – Compiler` chính là bộ sinh compiler hỗ trợ tự động tạo trình biên dịch."
    }],
    explanation: "Tổng hợp ưu/nhược điểm của biên dịch, thông dịch, máy ảo và vai trò của bộ sinh compiler (`Compiler–Compiler`) khi thiết kế công cụ xử lý ngôn ngữ cho bài toán thực tế.",
    ref: "Bài 1 tr.3, 13, 16, 18, 20–22"
  }]
});
