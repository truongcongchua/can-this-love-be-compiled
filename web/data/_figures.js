/* Ảnh cắt từ slide, luật và mã của slide dùng chung cho nhiều câu.
   Câu hỏi gọi bằng khóa ở ba trường: images (hiện ngay trong đề), lookup (khối tra cứu gập lại),
   answerImages (hiện sau khi chấm). Mỗi mục là { src, alt, caption }, { caption, code, note } hoặc { caption, group: [khóa] }. */
window.FIGS = {
  "ch01-nhieu-tep": {
    src: "images/ch01/xu-ly-nhieu-tep-tr17.png",
    alt: "Sơ đồ xử lý chương trình viết trên nhiều tệp, từ chương trình nguồn khung tới mã máy tuyệt đối",
    caption: "Xử lý chương trình viết trên nhiều tệp (Bài 1 tr.17)"
  },
  "ch01-ba-mo-hinh": {
    src: "images/ch01/compiler-interpreter-tr18.png",
    alt: "Ba sơ đồ: Compiler, Interpreter và biến thể thông dịch mã trung gian",
    caption: "Compiler, Interpreter và biến thể (Bài 1 tr.18)"
  },
  "ch01-interpreter": {
    src: "images/ch01/interpreter-tr21.png",
    alt: "Bốn gạch đầu dòng của slide về trình thông dịch",
    caption: "Trình thông dịch (Bài 1 tr.21)"
  },
  "ch02-thanh-phan": {
    src: "images/ch02/thanh-phan-tr2.png",
    alt: "Sơ đồ các thành phần chính của trình biên dịch",
    caption: "Các thành phần chính của trình biên dịch (Bài 2 tr.2)"
  },
  "ch02-qua-trinh": {
    src: "images/ch02/qua-trinh-dich-tr5.png",
    alt: "Sơ đồ dịch câu lệnh Position := Initial + Rate * 60 qua 6 pha",
    caption: "Quá trình dịch `Position := Initial + Rate * 60` (Bài 2 tr.5)"
  },
  "ch02-loai-tu-to": {
    src: "images/ch02/loai-tu-to-tr7.png",
    alt: "Bảng loại từ tố và ví dụ thể hiện",
    caption: "Một số loại từ tố (Bài 2 tr.7)"
  },
  "ch02-cay": {
    src: "images/ch02/cay-cu-phap-tr10.png",
    alt: "Cây phân tích cú pháp gốc assignment của câu lệnh id := id + id * num",
    caption: "Cây phân tích cú pháp của `Position := Initial + Rate * 60` (Bài 2 tr.10)"
  },
  "ch03-khu-de-quy-trai": {
    caption: "Công thức khử đệ quy trái trực tiếp (Bài 3 tr.23–24, Bài 7 tr.7)",
    code: [
      "Các luật của A:   A → Aα₁ | … | Aαₙ | β₁ | … | βₘ      (mọi βᵢ không bắt đầu bằng A)",
      "",
      "Thay bằng:        A  → β₁A' | … | βₘA'",
      "                  A' → α₁A' | … | αₙA' | ε"
    ].join("\n")
  },
  "ch04-identifier": {
    src: "images/ch04/identifier-tr18.png",
    alt: "Sơ đồ cú pháp identifier, letter và digit",
    caption: "Sơ đồ cú pháp `identifier` (Bài 4 tr.18)"
  },
  "kpl-bnf": {
    caption: "Văn phạm KPL viết bằng BNF, luật 01–93 (Bài 4 tr.9–14)",
    code: [
      "01) <Prog>               ::= KW_PROGRAM TK_IDENT SB_SEMICOLON <Block> SB_PERIOD",
      "02) <Block>              ::= KW_CONST <ConstDecl> <ConstDecls> <Block2>",
      "03) <Block>              ::= <Block2>",
      "04) <Block2>             ::= KW_TYPE <TypeDecl> <TypeDecls> <Block3>",
      "05) <Block2>             ::= <Block3>",
      "06) <Block3>             ::= KW_VAR <VarDecl> <VarDecls> <Block4>",
      "07) <Block3>             ::= <Block4>",
      "08) <Block4>             ::= <SubDecls> <Block5>",
      "09) <Block4>             ::= <Block5>",
      "10) <Block5>             ::= KW_BEGIN <Statements> KW_END",
      "11) <ConstDecls>         ::= <ConstDecl> <ConstDecls>",
      "12) <ConstDecls>         ::= ε",
      "13) <ConstDecl>          ::= TK_IDENT SB_EQUAL <Constant> SB_SEMICOLON",
      "14) <TypeDecls>          ::= <TypeDecl> <TypeDecls>",
      "15) <TypeDecls>          ::= ε",
      "16) <TypeDecl>           ::= TK_IDENT SB_EQUAL <Type> SB_SEMICOLON",
      "17) <VarDecls>           ::= <VarDecl> <VarDecls>",
      "18) <VarDecls>           ::= ε",
      "19) <VarDecl>            ::= TK_IDENT SB_COLON <Type> SB_SEMICOLON",
      "20) <SubDecls>           ::= <FunDecl> <SubDecls>",
      "21) <SubDecls>           ::= <ProcDecl> <SubDecls>",
      "22) <SubDecls>           ::= ε",
      "23) <FunDecl>            ::= KW_FUNCTION TK_IDENT <Params> SB_COLON <BasicType> SB_SEMICOLON <Block> SB_SEMICOLON",
      "24) <ProcDecl>           ::= KW_PROCEDURE TK_IDENT <Params> SB_SEMICOLON <Block> SB_SEMICOLON",
      "25) <Params>             ::= SB_LPAR <Param> <Params2> SB_RPAR",
      "26) <Params>             ::= ε",
      "27) <Params2>            ::= SB_SEMICOLON <Param> <Params2>",
      "28) <Params2>            ::= ε",
      "29) <Param>              ::= TK_IDENT SB_COLON <BasicType>",
      "30) <Param>              ::= KW_VAR TK_IDENT SB_COLON <BasicType>",
      "31) <Type>               ::= KW_INTEGER",
      "32) <Type>               ::= KW_CHAR",
      "33) <Type>               ::= TK_IDENT",
      "34) <Type>               ::= KW_ARRAY SB_LSEL TK_NUMBER SB_RSEL KW_OF <Type>",
      "35) <BasicType>          ::= KW_INTEGER",
      "36) <BasicType>          ::= KW_CHAR",
      "37) <UnsignedConstant>   ::= TK_NUMBER",
      "38) <UnsignedConstant>   ::= TK_IDENT",
      "39) <UnsignedConstant>   ::= TK_CHAR",
      "40) <Constant>           ::= SB_PLUS <Constant2>",
      "41) <Constant>           ::= SB_MINUS <Constant2>",
      "42) <Constant>           ::= <Constant2>",
      "43) <Constant>           ::= TK_CHAR",
      "44) <Constant2>          ::= TK_IDENT",
      "45) <Constant2>          ::= TK_NUMBER",
      "46) <Statements>         ::= <Statement> <Statements2>",
      "47) <Statements2>        ::= SB_SEMICOLON <Statement> <Statements2>",
      "48) <Statements2>        ::= ε",
      "49) <Statement>          ::= <AssignSt>",
      "50) <Statement>          ::= <CallSt>",
      "51) <Statement>          ::= <GroupSt>",
      "52) <Statement>          ::= <IfSt>",
      "53) <Statement>          ::= <WhileSt>",
      "54) <Statement>          ::= <ForSt>",
      "55) <Statement>          ::= ε",
      "56) <AssignSt>           ::= <Variable> SB_ASSIGN <Expression>",
      "57) <AssignSt>           ::= TK_IDENT SB_ASSIGN <Expression>",
      "58) <CallSt>             ::= KW_CALL TK_IDENT <Arguments>",
      "59) <GroupSt>            ::= KW_BEGIN <Statements> KW_END",
      "60) <IfSt>               ::= KW_IF <Condition> KW_THEN <Statement> <ElseSt>",
      "61) <ElseSt>             ::= KW_ELSE <Statement>",
      "62) <ElseSt>             ::= ε",
      "63) <WhileSt>            ::= KW_WHILE <Condition> KW_DO <Statement>",
      "64) <ForSt>              ::= KW_FOR TK_IDENT SB_ASSIGN <Expression> KW_TO <Expression> KW_DO <Statement>",
      "65) <Arguments>          ::= SB_LPAR <Expression> <Arguments2> SB_RPAR",
      "66) <Arguments>          ::= ε",
      "67) <Arguments2>         ::= SB_COMMA <Expression> <Arguments2>",
      "68) <Arguments2>         ::= ε",
      "68) <Condition>          ::= <Expression> <Condition2>",
      "69) <Condition2>         ::= SB_EQ <Expression>",
      "70) <Condition2>         ::= SB_NEQ <Expression>",
      "71) <Condition2>         ::= SB_LE <Expression>",
      "72) <Condition2>         ::= SB_LT <Expression>",
      "73) <Condition2>         ::= SB_GE <Expression>",
      "74) <Condition2>         ::= SB_GT <Expression>",
      "75) <Expression>         ::= SB_PLUS <Expression2>",
      "76) <Expression>         ::= SB_MINUS <Expression2>",
      "77) <Expression>         ::= <Expression2>",
      "78) <Expression2>        ::= <Term> <Expression3>",
      "79) <Expression3>        ::= SB_PLUS <Term> <Expression3>",
      "80) <Expression3>        ::= SB_MINUS <Term> <Expression3>",
      "81) <Expression3>        ::= ε",
      "82) <Term>               ::= <Factor> <Term2>",
      "83) <Term2>              ::= SB_TIMES <Factor> <Term2>",
      "84) <Term2>              ::= SB_SLASH <Factor> <Term2>",
      "85) <Term2>              ::= ε",
      "86) <Factor>             ::= <UnsignedConstant>",
      "87) <Factor>             ::= <Variable>",
      "88) <Factor>             ::= <FunctionApptication>",
      "89) <Factor>             ::= SB_LPAR <Expression> SB_RPAR",
      "90) <Variable>           ::= TK_IDENT <Indexes>",
      "91) <FunctionApplication>::= TK_IDENT <Arguments>",
      "92) <Indexes>            ::= SB_LSEL <Expression> SB_RSEL <Indexes>",
      "93) <Indexes>            ::= ε"
    ].join("\n"),
    note: "Chép nguyên văn slide, kể cả chỗ in sai."
  },
  "kpl-vao-ra": {
    src: "images/ch04/vao-ra-tr15.png",
    alt: "Các hàm đọc READI, READC và thủ tục in WRITEI, WRITEC, WRITELN của KPL",
    caption: "Vào ra trong KPL (Bài 4 tr.15)"
  },
  "kpl-luat-82-93": {
    src: "images/ch04/luat-82-93-tr14.png",
    alt: "Ảnh slide luật BNF 82 tới 93 của KPL",
    caption: "Luật 82–93, nguyên văn slide (Bài 4 tr.14)"
  },
  "kpl-sd-block": {
    src: "images/ch04/block-tr20.png",
    alt: "Sơ đồ cú pháp block của KPL",
    caption: "Sơ đồ `block` (Bài 4 tr.20)"
  },
  "kpl-sd-statement": {
    src: "images/ch04/statement-tr23.png",
    alt: "Sơ đồ cú pháp statement của KPL",
    caption: "Sơ đồ `statement` (Bài 4 tr.23)"
  },
  "kpl-sd-expression": {
    src: "images/ch04/expression-tr24.png",
    alt: "Sơ đồ cú pháp variable, expression và term của KPL",
    caption: "Sơ đồ `variable`, `expression`, `term` (Bài 4 tr.24)"
  },
  "ch05-cua": {
    src: "images/ch05/cua-mot-chieu-tr8.png",
    alt: "Ôtômat cửa một chiều với hai trạng thái CLOSED và OPEN",
    caption: "Ôtômat cửa một chiều (Bài 5 tr.8)"
  },
  "ch05-aaa": {
    src: "images/ch05/aaa-tr13.png",
    alt: "Sơ đồ ôtômat bốn trạng thái q0 tới q3 đoán nhận xâu chứa aaa",
    caption: "Ôtômat đoán nhận xâu chứa `aaa` (Bài 5 tr.13)"
  },
  "ch05-scanner": {
    src: "images/ch05/scanner-kpl-tr16.png",
    alt: "Ôtômat hữu hạn của bộ phân tích từ vựng KPL, trạng thái 0 tới 43",
    caption: "Ôtômat của bộ phân tích từ vựng KPL (Bài 5 tr.16)"
  },
  "ch05-luat": {
    src: "images/ch05/luat-tu-vung-tr15.png",
    alt: "Bảy luật từ vựng của KPL",
    caption: "Luật từ vựng của KPL (Bài 5 tr.15)"
  },
  "ch05-token": {
    src: "images/ch05/token-type-tr19.png",
    alt: "Khai báo enum các loại từ tố của KPL",
    caption: "Danh sách `TokenType` (Bài 5 tr.19)"
  },
  "ch05-flex-1": {
    src: "images/ch05/scanner-l-tr45.png",
    alt: "Phần khai báo bổ trợ và định nghĩa chính quy của scanner.l",
    caption: "`scanner.l`: khai báo và định nghĩa chính quy (Bài 5 tr.45)"
  },
  "ch05-flex-2": {
    src: "images/ch05/scanner-l-tr46.png",
    alt: "Phần luật dịch của scanner.l",
    caption: "`scanner.l`: các luật dịch (Bài 5 tr.46)"
  },
  "ch06-ma-1": {
    src: "images/ch06/ma-khong-ket-thuc-tr25.png",
    alt: "Mã số của các ký hiệu không kết thúc",
    caption: "Mã hóa ký hiệu không kết thúc (Bài 6 tr.25)"
  },
  "ch06-ma-2": {
    src: "images/ch06/ma-tu-to-tr26.png",
    alt: "Mã số của tên, số, hằng ký tự và các dấu",
    caption: "Mã hóa từ tố (Bài 6 tr.26)"
  },
  "ch06-8-quy-tac": {
    caption: "Bảng 8 quy tắc chuyển hình trạng (bổ sung ngoài slide, theo Aho–Ullman 1972)",
    code: [
      "Mã   | Quy tắc chuyển                              | Điều kiện",
      "MR   | (q, i, α, Aβ)     ⊢ (q, i, αA₁, γ₁β)        | A₁ → γ₁ (lựa chọn đầu của A)",
      "KHOP | (q, i, α, aβ)     ⊢ (q, i+1, αa, β)         | a = aᵢ (i ≤ n)",
      "NHAN | (q, n+1, α, #)    ⊢ (t, n+1, α, ε)          | đã đọc hết xâu và D2 chỉ còn #",
      "SAI  | (q, i, α, Xβ)     ⊢ (b, i, α, Xβ)           | X kết thúc ≠ aᵢ, hoặc X=# mà i≤n",
      "LUI  | (b, i, αa, β)     ⊢ (b, i−1, α, aβ)         | đỉnh D1 là kết thúc a (lùi đầu đọc)",
      "THU  | (b, i, αAⱼ, γⱼβ)  ⊢ (q, i, αAⱼ₊₁, γⱼ₊₁β)    | A còn lựa chọn kế j+1",
      "LEN  | (b, i, αAⱼ, γⱼβ)  ⊢ (b, i, α, Aβ)           | Aⱼ là lựa chọn cuối (chưa tới S ở i=1)",
      "LOI  | (b, 1, Sₘ, γₘ#)   → báo sai                 | S hết lựa chọn ở vị trí đầu"
    ].join("\n")
  },
  "ch07-nhan-tu": {
    caption: "Giải thuật nhân tử trái (Bài 7 tr.14)",
    code: [
      "Các luật của A:   A → αβ₁ | … | αβₙ | γ₁ | … | γₘ",
      "",
      "Chuyển thành:     A  → αA' | γ₁ | … | γₘ",
      "                  A' → β₁ | … | βₙ"
    ].join("\n")
  },
  "ch07-bang-asb": {
    src: "images/ch07/bang-asb-tr20.png",
    alt: "Bảng phân tích LL(1) của văn phạm S sinh aSb hoặc c",
    caption: "Bảng phân tích của `S → aSb | c` (Bài 7 tr.20)"
  },
  "ch07-bao-loi": {
    src: "images/ch07/thong-bao-loi-tr21.png",
    alt: "Mẫu thông báo lỗi khi gặp ô S, b",
    caption: "Mẫu thông báo lỗi (Bài 7 tr.21)"
  },
  "ch07-bang-bt": {
    caption: "Bảng phân tích LL(1) của văn phạm biểu thức (Bài 7 tr.29)",
    code: [
      "     | +            | *             | (            | )         | id          | $",
      "-----+--------------+---------------+--------------+-----------+-------------+-----------",
      " E   |              |               | E → T E'     |           | E → T E'    |",
      " E'  | E' → + T E'  |               |              | E' → ε    |             | E' → ε",
      " T   |              |               | T → F T'     |           | T → F T'    |",
      " T'  | T' → ε       | T' → * F T'   |              | T' → ε    |             | T' → ε",
      " F   |              |               | F → ( E )    |           | F → id      |",
      " +   | Push         |               |              |           |             |",
      " *   |              | Push          |              |           |             |",
      " (   |              |               | Push         |           |             |",
      " )   |              |               |              | Push      |             |",
      " id  |              |               |              |           | Push        |",
      " #   |              |               |              |           |             | Accept"
    ].join("\n"),
    note: "Ô trống là `Error`. Chép lại vì trên slide bảng bị các khung chú thích che mất một phần."
  },
  "ch07-vet-id-id": {
    caption: "Vết phân tích `id * id` (Bài 7 tr.30)",
    code: [
      "Bước | Stack       | Xâu vào   | Hành động kế tiếp",
      " 1   | E #         | id * id $ | E → T E'",
      " 2   | T E' #      | id * id $ | T → F T'",
      " 3   | F T' E' #   | id * id $ | F → id",
      " 4   | id T' E' #  | id * id $ | push (đẩy id)",
      " 5   | T' E' #     | * id $    | T' → * F T'",
      " 6   | * F T' E' # | * id $    | push (đẩy *)",
      " 7   | F T' E' #   | id $      | F → id",
      " 8   | id T' E' #  | id $      | push (đẩy id)",
      " 9   | T' E' #     | $         | T' → ε",
      "10   | E' #        | $         | E' → ε",
      "11   | #           | $         | nhận"
    ].join("\n")
  },
  "ch07-dung-bang": {
    caption: "Giải thuật xây dựng bảng phân tích (Bài 7 tr.22)",
    code: [
      "1. Với mỗi sản xuất A → α của văn phạm G, thực hiện các bước 2 và 3.",
      "2. Với mỗi ký hiệu kết thúc a ∈ FIRST(α), thêm A → α vào M[A, a].",
      "3. Nếu ε ∈ FIRST(α), thêm A → α vào M[A, b] với mỗi b ∈ FOLLOW(A).",
      "   Nếu ε ∈ FIRST(α) và $ ∈ FOLLOW(A), thêm A → α vào M[A, $].",
      "4. Các ô M[a, a] với a là ký hiệu kết thúc: thêm hành động \"Push\".",
      "5. M[#, $] = \"Accept\".",
      "6. Các ô còn lại đánh dấu là \"Error\"."
    ].join("\n")
  },
  "ch08-phan-cap": {
    src: "images/ch08/phan-cap-tr2.png",
    alt: "Các vòng lồng nhau LL(0), LL(1), LL(k), LR(0), SLR, LALR(1), LR(1), LR(k)",
    caption: "Phân cấp các ngôn ngữ phi ngữ cảnh (Bài 8 tr.2)"
  },
  "ch08-llk": {
    caption: "Định nghĩa văn phạm LL(k) (Bài 8 tr.8)",
    code: [
      "G = (Σ, Δ, P, S) là LL(k) với k cho trước nếu với mọi cặp suy dẫn trái",
      "    S ⇒* xAα ⇒ xβ₁α ⇒* xZ₁",
      "    S ⇒* xAα ⇒ xβ₂α ⇒* xZ₂",
      "hễ FIRST_k(Z₁) = FIRST_k(Z₂) thì β₁ = β₂."
    ].join("\n")
  },
  "ch08-dinh-ly": {
    caption: "Định lý nhận biết văn phạm LL(1) (Bài 8 tr.11)",
    code: [
      "G là LL(1) khi và chỉ khi mọi tập A-sản xuất A → α₁ | α₂ | … | αₙ (n ≥ 2) thỏa:",
      "1. FIRST₁(αᵢ) ∩ FIRST₁(αⱼ) = ∅ với mọi i ≠ j.",
      "2. Nếu αᵢ ⇒* ε thì FIRST₁(αⱼ) ∩ FOLLOW₁(A) = ∅ với mọi j ≠ i."
    ].join("\n")
  },
  "ch08-constant": {
    src: "images/ch08/constant-type-basictype-tr16.png",
    alt: "Sơ đồ cú pháp constant, type và basictype của KPL",
    caption: "`constant`, `type`, `basictype` (Bài 8 tr.16)"
  },
  "ch08-statement-goc": {
    src: "images/ch08/statement-tr17.png",
    alt: "Sơ đồ cú pháp statement của KPL, nhánh assignst rẽ thành variable hoặc IDENTIFIER",
    caption: "`statement` bản gốc (Bài 8 tr.17)"
  },
  "ch08-statement": {
    src: "images/ch08/statement-tr18.png",
    alt: "Sơ đồ cú pháp statement của KPL sau biến đổi, nhánh đầu là assignst",
    caption: "`statement` sau biến đổi (Bài 8 tr.18)"
  },
  "ch08-assignst": {
    src: "images/ch08/assignst-tr19.png",
    alt: "Sơ đồ cú pháp assignst của KPL, hai nhánh đều mở đầu bằng IDENTIFIER",
    caption: "`assignst` (Bài 8 tr.19)"
  },
  "ch08-factor": {
    src: "images/ch08/factor-tr21.png",
    alt: "Sơ đồ cú pháp factor của KPL sau biến đổi",
    caption: "`factor` (Bài 8 tr.21)"
  },
  "ch09-program": {
    caption: "`compileProgram` (Bài 9 tr.10)",
    code: [
      "void compileProgram(void) {",
      "  eat(KW_PROGRAM);",
      "  eat(TK_IDENT);",
      "  eat(SB_SEMICOLON);",
      "  compileBlock();",
      "  eat(SB_PERIOD);",
      "}"
    ].join("\n")
  },
  "ch09-basictype": {
    caption: "`compileBasicType` (Bài 9 tr.11)",
    code: [
      "void compileBasicType(void) {",
      "  switch (lookAhead->tokenType) {",
      "  case KW_INTEGER:",
      "    eat(KW_INTEGER);",
      "    break;",
      "  case KW_CHAR:",
      "    eat(KW_CHAR);",
      "    break;",
      "  default:",
      "    error(ERR_INVALIDBASICTYPE, lookAhead->lineNo, lookAhead->colNo);",
      "    break;",
      "  }",
      "}"
    ].join("\n")
  },
  "ch09-statement": {
    caption: "`compileStatement` (Bài 9 tr.13)",
    code: [
      "void compileStatement(void) {",
      "  switch (lookAhead->tokenType) {",
      "  case TK_IDENT:",
      "    compileAssignSt();",
      "    break;",
      "  case KW_CALL:",
      "    compileCallSt();",
      "    break;",
      "  case KW_BEGIN:",
      "    compileGroupSt();",
      "    break;",
      "  case KW_IF:",
      "    compileIfSt();",
      "    break;",
      "  case KW_WHILE:",
      "    compileWhileSt();",
      "    break;",
      "  case KW_FOR:",
      "    compileForSt();",
      "    break;",
      "  // EmptySt needs to check FOLLOW tokens",
      "  case SB_SEMICOLON:",
      "  case KW_END:",
      "  case KW_ELSE:",
      "    break;",
      "  // Error occurs",
      "  default:",
      "    error(ERR_INVALIDSTATEMENT, lookAhead->lineNo, lookAhead->colNo);",
      "    break;",
      "  }",
      "}"
    ].join("\n")
  },
  "ch09-factor": {
    caption: "`compileFactor` (Bài 9 tr.14)",
    code: [
      "void compileFactor(void) {",
      "  switch (lookAhead->tokenType) {",
      "  case TK_NUMBER:",
      "    eat(TK_NUMBER);",
      "    break;",
      "  case TK_CHAR:",
      "    eat(TK_CHAR);",
      "    break;",
      "  case TK_IDENT:",
      "    eat(TK_IDENT);",
      "    switch (lookAhead->tokenType) {",
      "    case SB_LSEL:",
      "      compileIndexes();",
      "      break;",
      "    case SB_LPAR:",
      "      compileArguments();",
      "      break;",
      "    default: break;",
      "    }",
      "    break;",
      "  case SB_LPAR:",
      "    eat(SB_LPAR);",
      "    compileExpression();",
      "    eat(SB_RPAR);",
      "    break;",
      "  default:",
      "    error(ERR_INVALIDFACTOR, lookAhead->lineNo, lookAhead->colNo);",
      "  }",
      "}"
    ].join("\n")
  },
  "ch09-term": {
    caption: "`compileTerm`, `compileTerm2` theo BNF (Bài 9 tr.16)",
    code: [
      "void compileTerm(void) {",
      "  compileFactor();",
      "  compileTerm2();",
      "}",
      "void compileTerm2(void) {",
      "  switch (lookAhead->tokenType) {",
      "  case SB_TIMES:",
      "    eat(SB_TIMES);",
      "    compileFactor();",
      "    compileTerm2();",
      "    break;",
      "  case SB_SLASH:",
      "    eat(SB_SLASH);",
      "    compileFactor();",
      "    compileTerm2();",
      "    break;",
      "  // check the FOLLOW set",
      "  case SB_PLUS:  case SB_MINUS:",
      "  case KW_TO:    case KW_DO:",
      "  case SB_RPAR:  case SB_COMMA:",
      "  case SB_EQ:    case SB_NEQ:",
      "  case SB_LE:    case SB_LT:",
      "  case SB_GE:    case SB_GT:",
      "  case SB_RSEL:  case SB_SEMICOLON:",
      "  case KW_END:   case KW_ELSE:   case KW_THEN:",
      "    break;",
      "  default:",
      "    error(ERR_INVALIDTERM, lookAhead->lineNo, lookAhead->colNo);",
      "  }",
      "}"
    ].join("\n")
  },
  "ch09-term-while": {
    caption: "`compileTerm` dùng `while` (Bài 9 tr.17, đã sửa cú pháp C)",
    code: [
      "void compileTerm(void) {",
      "  compileFactor();",
      "  while (lookAhead->tokenType == SB_TIMES || lookAhead->tokenType == SB_SLASH) {",
      "    if (lookAhead->tokenType == SB_TIMES) {",
      "      eat(SB_TIMES);",
      "      compileFactor();",
      "    } else {",
      "      eat(SB_SLASH);",
      "      compileFactor();",
      "    }",
      "  }",
      "}"
    ].join("\n")
  },
  "ch09-condition": {
    caption: "`compileCondition` (Bài 9 tr.18)",
    code: [
      "void compileCondition(void) {",
      "  compileExpression();",
      "  switch (lookAhead->tokenType) {",
      "  case SB_EQ:",
      "    eat(SB_EQ);",
      "    compileExpression();",
      "    break;",
      "  case SB_NEQ:",
      "    eat(SB_NEQ);",
      "    compileExpression();",
      "    break;",
      "  case SB_LE:",
      "    eat(SB_LE);",
      "    compileExpression();",
      "    break;",
      "  case SB_LT:",
      "    eat(SB_LT);",
      "    compileExpression();",
      "    break;",
      "  case SB_GE:",
      "    eat(SB_GE);",
      "    compileExpression();",
      "    break;",
      "  case SB_GT:",
      "    eat(SB_GT);",
      "    compileExpression();",
      "    break;",
      "  default:",
      "    error(ERR_INVALIDCOMPARATOR, lookAhead->lineNo, lookAhead->colNo);",
      "  }",
      "}"
    ].join("\n")
  },
  "ch09-block": {
    src: "images/ch09/block-tr19.png",
    alt: "Sơ đồ cú pháp block của KPL",
    caption: "Sơ đồ `block` (Bài 9 tr.19)"
  },
  "ch10-sort": {
    src: "images/ch10/bang-ky-hieu-sort-tr11.png",
    alt: "Các bảng ký hiệu của chương trình sort nối nhau bằng con trỏ header",
    caption: "Các bảng ký hiệu của chương trình `sort` (Bài 10 tr.11)"
  },
  "ch10-dntcp": {
    src: "images/ch10/dinh-nghia-tua-cu-phap-tr26.png",
    alt: "Phát biểu định nghĩa tựa cú pháp trên slide",
    caption: "Định nghĩa tựa cú pháp, nguyên văn slide (Bài 10 tr.26)"
  },
  "ch10-sdd-bt": {
    src: "images/ch10/sdd-bieu-thuc-tr27.png",
    alt: "Bảng sản xuất và quy tắc ngữ nghĩa tính val của biểu thức",
    caption: "Tính `val` của biểu thức (Bài 10 tr.27)"
  },
  "ch10-sdd-kb": {
    src: "images/ch10/sdd-khai-bao-tr30.png",
    alt: "Bảng sản xuất và quy tắc ngữ nghĩa cho khai báo D sinh T L",
    caption: "Khai báo danh sách biến (Bài 10 tr.30)"
  },
  "ch10-cay": {
    src: "images/ch10/cay-chu-giai-tr31.png",
    alt: "Cây phân tích cú pháp có chú giải của float x, y, z",
    caption: "Cây có chú giải của `float x, y, z` (Bài 10 tr.31)"
  },
  "ch10-tr32": {
    src: "images/ch10/kieu-dinh-danh-tr32.png",
    alt: "Quy tắc ngữ nghĩa gán kiểu cho định danh",
    caption: "Kiểu của định danh (Bài 10 tr.32)"
  },
  "ch10-tr34": {
    src: "images/ch10/kieu-bieu-thuc-tr34.png",
    alt: "Quy tắc ngữ nghĩa tính kiểu của biểu thức",
    caption: "Kiểu của biểu thức (Bài 10 tr.34)"
  },
  "ch10-tr40": {
    src: "images/ch10/kieu-kpl-tr40.png",
    alt: "Bốn yêu cầu về kiểu của biểu thức trong KPL",
    caption: "Kiểu của `expression` trong KPL (Bài 10 tr.40)"
  },
  "ch10-tr41": {
    src: "images/ch10/kieu-lenh-tr41.png",
    alt: "Quy tắc ngữ nghĩa kiểm tra kiểu của lệnh",
    caption: "Kiểm tra kiểu của lệnh (Bài 10 tr.41)"
  },
  "ch10-tr44": {
    caption: "Kiểm tra kiểu của hàm (Bài 10 tr.44)",
    code: [
      "Sản xuất                  Quy tắc ngữ nghĩa",
      "D → id : T                addtype(id.entry, T.type); D.type := T.type",
      "D → D₁ ; D₂               D.type := D₁.type × D₂.type",
      "Fun → fun id(D) : T ; B   addtype(id.entry, D.type : T.type)",
      "B → { S }",
      "S → id(EList)             E.type := if lookup(id.entry) = t₁ : t₂ and EList.type = t₁",
      "                                    then t₂ else type_error",
      "EList → E                 EList.type := E.type",
      "EList → EList₁ , E        EList.type := EList₁.type × E.type"
    ].join("\n"),
    note: "`D` là danh sách tham số hình thức, `EList` là danh sách tham số thực sự."
  },
  "ch10-tr47": {
    caption: "Kiểm tra số lượng tham số (Bài 10 tr.47)",
    code: [
      "if (node == NULL)",
      "  error(…);",
      "compileArgument(node->object);",
      "node = node->next;",
      "while (lookAhead->tokenType == SB_COMMA) {",
      "  eat(SB_COMMA);",
      "  if (node == NULL)",
      "    error(…);",
      "  compileArgument(node->object);",
      "  node = node->next;",
      "}",
      "if (node != NULL)",
      "  error(…);"
    ].join("\n")
  },
  "ch10-sequiv": {
    caption: "Hàm `sequiv` (Bài 10 tr.49)",
    code: [
      "function sequiv(s, t): boolean;",
      "begin",
      "  if s và t là cùng kiểu dữ liệu chuẩn then",
      "    return true",
      "  else if s = array(s1, s2) and t = array(t1, t2) then",
      "    return sequiv(s1, t1) and sequiv(s2, t2)",
      "  else if s = s1 × s2 and t = t1 × t2 then",
      "    return sequiv(s1, t1) and sequiv(s2, t2)",
      "  else if s = pointer(s1) and t = pointer(t1) then",
      "    return sequiv(s1, t1)",
      "  else if s = s1 → s2 and t = t1 → t2 then",
      "    return sequiv(s1, t1) and sequiv(s2, t2)",
      "  else",
      "    return false",
      "end;"
    ].join("\n")
  },
  "ch10-tr51": {
    src: "images/ch10/chuyen-kieu-tr51.png",
    alt: "Quy tắc ngữ nghĩa chuyển đổi kiểu int và real trong biểu thức",
    caption: "Chuyển đổi kiểu trong biểu thức (Bài 10 tr.51)"
  },
  "ch11-lenh-1": {
    src: "images/ch11/lenh-ba-dia-chi-tr7.png",
    alt: "Các dạng lệnh ba địa chỉ 1 tới 5",
    caption: "Tập lệnh ba địa chỉ 1–5 (Bài 11 tr.7)"
  },
  "ch11-lenh-2": {
    src: "images/ch11/lenh-ba-dia-chi-tr8.png",
    alt: "Các dạng lệnh ba địa chỉ 6 và 7",
    caption: "Tập lệnh ba địa chỉ 6–7 (Bài 11 tr.8)"
  },
  "ch11-tr10": {
    src: "images/ch11/sdd-bieu-thuc-tr10.png",
    alt: "Định nghĩa tựa cú pháp dịch biểu thức số học dùng place và code",
    caption: "Dịch biểu thức thành mã ba địa chỉ (Bài 11 tr.10)"
  },
  "ch11-tr16": {
    src: "images/ch11/sdd-gan-tr16.png",
    alt: "Định nghĩa tựa cú pháp cho lệnh gán dùng lookup và emit",
    caption: "Lệnh gán với `lookup` và `emit` (Bài 11 tr.16)"
  },
  "ch11-tr20": {
    caption: "Biểu diễn giá trị logic bằng số (Bài 11 tr.20, đã sửa lỗi in)",
    code: [
      "Sản xuất             Quy tắc ngữ nghĩa",
      "B → B₁ or B₂         B.place := newtemp(); emit(B.place ':=' B₁.place 'or' B₂.place)",
      "B → B₁ and B₂        B.place := newtemp(); emit(B.place ':=' B₁.place 'and' B₂.place)",
      "B → not B₁           B.place := newtemp(); emit(B.place ':=' 'not' B₁.place)",
      "B → id₁ relop id₂    B.place := newtemp();",
      "                     emit('if' id₁.place relop id₂.place 'goto' nextstat + 3);",
      "                     emit(B.place ':=' '0');",
      "                     emit('goto' nextstat + 2);",
      "                     emit(B.place ':=' '1')",
      "B → true             B.place := newtemp(); emit(B.place ':=' '1')",
      "B → false            B.place := newtemp(); emit(B.place ':=' '0')"
    ].join("\n"),
    note: "`nextstat` là địa chỉ của lệnh sắp sinh; mỗi lần `emit` thì `nextstat` tăng 1. Slide in `nextstat + 4` ở lệnh `goto`, đúng phải là `nextstat + 2`."
  },
  "ch11-if": {
    src: "images/ch11/if-then-tr22.png",
    alt: "Sơ đồ khối mã của lệnh if-then",
    caption: "Bố cục mã của `if-then` (Bài 11 tr.22)"
  },
  "ch11-ifelse": {
    src: "images/ch11/if-then-else-tr22.png",
    alt: "Sơ đồ khối mã của lệnh if-then-else",
    caption: "Bố cục mã của `if-then-else` (Bài 11 tr.22)"
  },
  "ch11-while": {
    src: "images/ch11/while-do-tr22.png",
    alt: "Sơ đồ khối mã của lệnh while-do",
    caption: "Bố cục mã của `while-do` (Bài 11 tr.22)"
  },
  "ch11-tr23": {
    caption: "Các cấu trúc lập trình (Bài 11 tr.23, đã sửa lỗi in)",
    code: [
      "Sản xuất                   Quy tắc ngữ nghĩa",
      "P → S                      S.next = newlabel()",
      "                           P.code = S.code || label(S.next)",
      "S → assign                 S.code = assign.code",
      "S → if B then S₁ else S₂   B.true = newlabel(); B.false = newlabel()",
      "                           S₁.next = S₂.next = S.next",
      "                           S.code = B.code || label(B.true) || S₁.code",
      "                                    || gen('goto' S.next) || label(B.false) || S₂.code",
      "S → while B do S₁          begin = newlabel(); B.true = newlabel()",
      "                           B.false = S.next; S₁.next = begin",
      "                           S.code = label(begin) || B.code || label(B.true)",
      "                                    || S₁.code || gen('goto' begin)",
      "S → S₁ S₂                  S₁.next = newlabel(); S₂.next = S.next",
      "                           S.code = S₁.code || label(S₁.next) || S₂.code"
    ].join("\n"),
    note: "Slide in `S.code = newlabel()` ở `P → S`, đúng phải là `S.next = newlabel()`."
  },
  "ch11-tr25": {
    caption: "Biểu thức logic theo cách nhảy tắt (Bài 11 tr.25, đã sửa lỗi in)",
    code: [
      "Sản xuất             Quy tắc ngữ nghĩa",
      "B → B₁ or B₂         B₁.true = B.true;     B₁.false = newlabel()",
      "                     B₂.true = B.true;     B₂.false = B.false",
      "                     B.code = B₁.code || label(B₁.false) || B₂.code",
      "B → B₁ and B₂        B₁.true = newlabel(); B₁.false = B.false",
      "                     B₂.true = B.true;     B₂.false = B.false",
      "                     B.code = B₁.code || label(B₁.true) || B₂.code",
      "B → not B₁           B₁.true = B.false;    B₁.false = B.true",
      "                     B.code = B₁.code",
      "B → id₁ relop id₂    B.code = gen('if' id₁.place relop id₂.place 'goto' B.true)",
      "                              || gen('goto' B.false)",
      "B → true             B.code = gen('goto' B.true)",
      "B → false            B.code = gen('goto' B.false)"
    ].join("\n"),
    note: "Slide in nhầm vài chỉ số: nhãn mới của `or` là `B₁.false`, của `and` là `B₁.true`."
  },
  "ch12-khoi": {
    src: "images/ch12/khoi-co-ban-tr17.png",
    alt: "30 lệnh ba địa chỉ của Quick Sort, các lệnh đầu khối được tô xanh",
    caption: "Mã ba địa chỉ của Quick Sort, lệnh đầu khối tô xanh (Bài 12 tr.17)"
  },
  "ch12-cfg": {
    src: "images/ch12/cfg-quick-sort-tr18.png",
    alt: "Đồ thị dòng điều khiển 6 khối của Quick Sort",
    caption: "CFG của Quick Sort (Bài 12 tr.18). Slide chỉ ghi nhãn `B1`; cột trái từ trên xuống là `B1` tới `B4`, hai khối bên phải lần lượt là `B5`, `B6`"
  },
  "ch12-truyen-hang": {
    src: "images/ch12/truyen-hang-tr13.png",
    alt: "Các bước truyền hằng trong khối cơ bản có i = 4",
    caption: "Truyền hằng (Bài 12 tr.13)"
  },
  "ch13-khung": {
    src: "images/ch13/ban-hoat-dong-tr9.png",
    alt: "Mã nguồn thủ tục P chứa Q và R, cùng ba bản hoạt động P, R, Q trên ngăn xếp với các mũi tên DL, RA, SL",
    caption: "Bản hoạt động của `P`, `R`, `Q` (Bài 13 tr.9)"
  },
  "ch13-lenh-1": {
    src: "images/ch13/lenh-bo-nho-tr11.png",
    alt: "Bảng lệnh LA, LV, LC, LI, INT, DCT",
    caption: "Lệnh nạp và chỉnh `T` (Bài 13 tr.11)"
  },
  "ch13-lenh-2": {
    src: "images/ch13/lenh-chuyen-tr12.png",
    alt: "Bảng lệnh J, FJ, HL, ST, CALL, EP, EF",
    caption: "Lệnh chuyển điều khiển (Bài 13 tr.12)"
  },
  "ch13-lenh-3": {
    src: "images/ch13/lenh-vao-ra-tr13.png",
    alt: "Bảng lệnh RC, RI, WRC, WRI, WLN",
    caption: "Lệnh vào ra (Bài 13 tr.13)"
  },
  "ch13-lenh-4": {
    src: "images/ch13/lenh-tinh-toan-tr14.png",
    alt: "Bảng lệnh AD, SB, ML, DV, NEG, CV",
    caption: "Lệnh tính toán (Bài 13 tr.14)"
  },
  "ch13-lenh-5": {
    src: "images/ch13/lenh-so-sanh-tr15.png",
    alt: "Bảng lệnh EQ, NE, GT, LT, GE, LE",
    caption: "Lệnh so sánh (Bài 13 tr.15)"
  },
  "ch13-lenh": {
    caption: "Bảng lệnh máy ngăn xếp (Bài 13 tr.11–15)",
    group: ["ch13-lenh-1", "ch13-lenh-2", "ch13-lenh-3", "ch13-lenh-4", "ch13-lenh-5"]
  },
  "ch13-if-while": {
    caption: "Khuôn sinh mã `If` và `While` (Bài 13 tr.21–22)",
    code: [
      "If condition Then statement;     If condition Then st1 Else st2;     While <dk> Do statement",
      "",
      "    <code of condition>              <code of condition>             L1:",
      "    FJ L                             FJ L1                               <code of dk>",
      "    <code of statement>              <code of st1>                       FJ L2",
      "L:                                   J L2                                <code of statement>",
      "    …                            L1:                                     J L1",
      "                                     <code of st2>                   L2:",
      "                                 L2:                                     …",
      "                                     …"
    ].join("\n")
  },
  "ch13-for": {
    caption: "Khuôn sinh mã `For v := exp1 to exp2 do statement` (Bài 13 tr.23)",
    code: [
      "    <code of l-value v>",
      "    CV",
      "    <code of exp1>",
      "    ST",
      "L1:",
      "    CV",
      "    LI",
      "    <code of exp2>",
      "    LE",
      "    FJ L2",
      "    <code of statement>",
      "    CV; CV; LI; LC 1; AD; ST",
      "    J L1",
      "L2:",
      "    DCT 1",
      "    …"
    ].join("\n")
  },
  "ch13-giai-thua": {
    caption: "Ví dụ 2: hàm giai thừa và mã được sinh (Bài 13 tr.32–33)",
    code: [
      "Function F(N : Integer) : Integer;",
      "  Begin",
      "    If N = 0 Then F := 1 Else F := N * F (N - 1);",
      "  End;",
      "Begin",
      "  Call WriteLn;",
      "  Call WriteI(F(5));",
      "End. (* Factorial *)",
      "",
      "0: J 22         15: LC 1",
      "1: J 2          16: SB",
      "2: INT 5        17: DCT 5",
      "3: LV 0,4       18: CALL 1,1",
      "4: LC 0         19: ML",
      "5: EQ           20: ST",
      "6: FJ 11        21: EF",
      "7: LA 0,0       22: INT 4",
      "8: LC 1         23: WLN",
      "9: ST           24: INT 4",
      "10: J 21        25: LC 5",
      "11: LA 0,0      26: DCT 5",
      "12: LV 0,4      27: CALL 0,1",
      "13: INT 4       28: WRI",
      "14: LV 0,4      29: HL"
    ].join("\n")
  }
};
