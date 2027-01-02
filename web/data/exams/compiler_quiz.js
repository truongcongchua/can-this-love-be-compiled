/* Bộ đề ôn tập: Compiler – Quiz ôn tập (Compiler - quiz.pdf, 34 câu).
   Sinh tự động từ Quiz ôn tập/json/compiler_quiz.json. */
DATA.addExam({
  "id": "cquiz",
  "title": "Compiler – Quiz ôn tập",
  "sourceFile": "Compiler - quiz.pdf",
  "description": "34 câu trích từ bộ ảnh quiz trắc nghiệm online (gồm chọn 1, chọn nhiều và điền FOLLOW).",
  "questions": [
    {
      "id": "cquiz-p01",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 11,
      "level": 2,
      "dedupKey": "việc sử dụng mã trung gian nhằm mục đích|cải thiện việc xử lý lỗi biên dịch|giảm nhẹ việc phân tích cú pháp và phân |tạo điều kiện để sử dụng bộ tối ưu mã độ|tối ưu hóa việc sử dụng thanh ghi",
      "stem": "Việc sử dụng mã trung gian nhằm mục đích",
      "explanation": "Mã trung gian tách biệt phần phân tích (front-end) với phần tổng hợp (back-end), cho phép tái sử dụng bộ tối ưu mã độc lập với máy cho nhiều ngôn ngữ nguồn và máy đích khác nhau.",
      "ref": "Compiler - quiz.pdf · Trang 1",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Giảm nhẹ việc phân tích cú pháp và phân tích ngữ nghĩa"
        },
        {
          "id": "b",
          "text": "Cải thiện việc xử lý lỗi biên dịch"
        },
        {
          "id": "c",
          "text": "Tạo điều kiện để sử dụng bộ tối ưu mã độc lập với máy cho các trình biên dịch khác nhau"
        },
        {
          "id": "d",
          "text": "Tối ưu hóa việc sử dụng thanh ghi"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "cquiz-p02",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 12,
      "level": 2,
      "dedupKey": "khẳng định nào sau đây là sai|khi loại các biểu thức con chung cần một|muốn loại mã chết cần thực hiện một chươ|thay x 4 5 bởi x 20 là ví dụ về chiến lư|trong một khối cơ bản các lệnh được thực",
      "stem": "Khẳng định nào sau đây là SAI?",
      "explanation": "Thay x := 4 * 5 bởi x := 20 là chiến lược gộp hằng (constant folding), không phải loại biểu thức con chung (common subexpression elimination).",
      "ref": "Compiler - quiz.pdf · Trang 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Trong một khối cơ bản, các lệnh được thực hiện tuần tự từ lệnh đầu đến lệnh cuối"
        },
        {
          "id": "b",
          "text": "Khi loại các biểu thức con chung, cần một chương trình phân tích các biểu thức"
        },
        {
          "id": "c",
          "text": "Muốn loại mã chết, cần thực hiện một chương trình tìm ra các biến sống"
        },
        {
          "id": "d",
          "text": "Thay x:= 4* 5 bởi x:=20 là ví dụ về chiến lược loại biểu thức con chung"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "cquiz-p03",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 12,
      "level": 1,
      "dedupKey": "mô tả nào dưới đây là về chiến lược giảm chi phí trong tối ưu câu hỏi|chuyển những tính toán bất biến ra khỏi |loại các biểu thức con chung|thay thế các phép toán có chi phí tính t|thay thế tính toán trong thời gian dịch ",
      "stem": "Mô tả nào dưới đây là về chiến lược \"Giảm chi phí\" trong tối ưu câu hỏi?",
      "explanation": "Chiến lược giảm chi phí tính toán (reduction in strength) thay thế các phép toán tốn kém (như nhân, lũy thừa) bằng phép toán có chi phí thấp hơn (như cộng, dịch bit).",
      "ref": "Compiler - quiz.pdf · Trang 3",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Thay thế tính toán trong thời gian dịch bằng tính toán trong thời gian dịch"
        },
        {
          "id": "b",
          "text": "Chuyển những tính toán bất biến ra khỏi vòng lặp"
        },
        {
          "id": "c",
          "text": "Loại các biểu thức con chung"
        },
        {
          "id": "d",
          "text": "Thay thế các phép toán có chi phí tính toán cao bằng những phép toán có chi phí thấp hơn"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "cquiz-p04",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 12,
      "level": 1,
      "dedupKey": "loại mã chết nghĩa là|loại bõ biến không cần sử dụng|loại bỏ các hàm không cần đến|loại bỏ các module sau khi sử dụng|loại bỏ tất cả các nhãn",
      "stem": "Loại mã chết nghĩa là",
      "explanation": "Loại mã chết (dead-code elimination) xóa bỏ các lệnh tính toán/gán giá trị cho các biến không bao giờ được sử dụng về sau.",
      "ref": "Compiler - quiz.pdf · Trang 4",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Loại bỏ tất cả các nhãn"
        },
        {
          "id": "b",
          "text": "Loại bõ biến không cần sử dụng"
        },
        {
          "id": "c",
          "text": "Loại bỏ các hàm không cần đến"
        },
        {
          "id": "d",
          "text": "Loại bỏ các module sau khi sử dụng"
        }
      ],
      "answer": [
        "b"
      ],
      "fixedOrder": true
    },
    {
      "id": "cquiz-p05",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 12,
      "level": 1,
      "dedupKey": "việc thay thế biến mà giá trị là một hằng bới giá trị của nó được thực hiện trong chiến lược|constant propagation|copy propagation|giảm chi phí tính toán|tối ưu dòng điều khiển",
      "stem": "Việc thay thế biến mà giá trị là một hằng bới giá trị của nó được thực hiện trong chiến lược",
      "explanation": "Lan truyền hằng (constant propagation) thay thế các lần sử dụng của một biến đã biết mang giá trị hằng bằng chính hằng số đó.",
      "ref": "Compiler - quiz.pdf · Trang 5",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Constant propagation"
        },
        {
          "id": "b",
          "text": "Copy propagation"
        },
        {
          "id": "c",
          "text": "Tối ưu dòng điều khiển"
        },
        {
          "id": "d",
          "text": "Giảm chi phí tính toán"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "cquiz-p06",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 2,
      "level": 1,
      "dedupKey": "giai đoạn nào trong compiler không phụ thuộc máy|phân tích cú pháp|phân tích ngữ nghĩa|sinh mã trung gian|tất cả các giai đoạn nói trên",
      "stem": "Giai đoạn nào trong compiler không phụ thuộc máy?",
      "explanation": "Phân tích cú pháp, phân tích ngữ nghĩa và sinh mã trung gian đều thuộc phần đầu (front-end) của trình biên dịch, hoàn toàn độc lập với kiến trúc máy đích.",
      "ref": "Compiler - quiz.pdf · Trang 6",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Phân tích cú pháp"
        },
        {
          "id": "b",
          "text": "Sinh mã trung gian"
        },
        {
          "id": "c",
          "text": "Phân tích ngữ nghĩa"
        },
        {
          "id": "d",
          "text": "Tất cả các giai đoạn nói trên"
        }
      ],
      "answer": [
        "d"
      ],
      "fixedOrder": true
    },
    {
      "id": "cquiz-p07",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 11,
      "level": 3,
      "dedupKey": "một chương trình c truy cập đến phần tử mảng x i j k đoạn mã trung gian dưới đây được sinh ra cho ch|char x 32 16 2|char x 4 32 8|int x 32 32 8|int x 4 1024 32",
      "stem": "Một chương trình C truy cập đến phần tử mảng X[i][j][k]. Đoạn mã trung gian dưới đây được sinh ra cho chương trình\nt0 = i * 1024\nt1 = j * 32\nt2 = k * 4\nt3 = t1 + t0\nt4 = t3 + t2\nt5 = X[t4]\nKhẳng định nào là đúng cho khai báo mảng, biết rằng số nguyên được lưu trữ với 32 bit, ký tự 8 bit?",
      "explanation": "Từ t2 = k * 4 suy ra mỗi phần tử chiếm 4 byte (32 bit) nên mảng có kiểu int. Với lưu trữ theo hàng trong C: chiều thứ 3 là 32 / 4 = 8 và chiều thứ 2 là 1024 / 32 = 32, khớp với int X[32][32][8].",
      "ref": "Compiler - quiz.pdf · Trang 7",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "int X[32][32][8]"
        },
        {
          "id": "b",
          "text": "int X[4][1024][32]"
        },
        {
          "id": "c",
          "text": "char X[4][32][8]"
        },
        {
          "id": "d",
          "text": "char X[32][16][2]"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "cquiz-p08",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 11,
      "level": 1,
      "dedupKey": "số biến trung gian cần dùng để sinh mã trung gian cho biểu thức q r 3 s t 5 u v w ít nhất là|6|7|8|9",
      "stem": "Số biến trung gian cần dùng để sinh mã trung gian cho biểu thức q+r/3+s-t*5+u*v/w ít nhất là",
      "explanation": "Biểu thức q + r/3 + s - t*5 + u*v/w gồm 8 phép toán hai ngôi (+, /, +, -, *, +, *, /). Khi sinh mã ba địa chỉ (mỗi lệnh ứng với một phép toán và gán vào một biến tạm mới), cần 8 biến trung gian (t1..t8).",
      "ref": "Compiler - quiz.pdf · Trang 8",
      "note": "Đề lỏng: kết quả 8 ứng với cách sinh mã dùng một biến trung gian mới cho mỗi phép toán. Nếu được dùng lại biến trung gian thì chỉ cần 2 biến.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "6"
        },
        {
          "id": "b",
          "text": "7"
        },
        {
          "id": "c",
          "text": "8"
        },
        {
          "id": "d",
          "text": "9"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "cquiz-p09",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 11,
      "level": 3,
      "dedupKey": "các lệnh dưới đây lệnh nào viết bằng mã ba địa chỉ|a t i 1|t i 1 i|t i 1 x|t i y",
      "stem": "Các lệnh dưới đây, lệnh nào viết bằng mã ba địa chỉ?",
      "explanation": "Lệnh gán phần tử mảng dạng x[i] := y là một dạng lệnh chuẩn của mã ba địa chỉ (gồm 3 địa chỉ t, i, y). Các lựa chọn còn lại đều kết hợp thêm phép cộng nên vi phạm quy tắc tối đa một phép toán mỗi lệnh.",
      "ref": "Compiler - quiz.pdf · Trang 9",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "t[i+1]:=x"
        },
        {
          "id": "b",
          "text": "t[i]:=y"
        },
        {
          "id": "c",
          "text": "t[i]:=1 + i"
        },
        {
          "id": "d",
          "text": "a:=t[i]+1"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "cquiz-p10",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 11,
      "level": 1,
      "dedupKey": "phát biểu nào sau đây là đúng cho mã 3 địa chỉ|có thể dùng toán tử một ngôi nếu một tro|không cho phép toán tử một ngôi|mỗi lệnh sử dụng đúng 3 địa chỉ|một lệnh được sử dụng tối đa 3 địa chỉ",
      "stem": "Phát biểu nào sau đây là đúng cho mã 3 địa chỉ",
      "explanation": "Trong mã ba địa chỉ, mỗi lệnh sử dụng tối đa 3 địa chỉ (ví dụ x := y op z dùng 3 địa chỉ, x := op y hoặc x := y dùng 2 địa chỉ, goto L dùng 1 địa chỉ).",
      "ref": "Compiler - quiz.pdf · Trang 10",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Mỗi lệnh sử dụng đúng 3 địa chỉ"
        },
        {
          "id": "b",
          "text": "Một lệnh được sử dụng tối đa 3 địa chỉ"
        },
        {
          "id": "c",
          "text": "Không cho phép toán tử một ngôi"
        },
        {
          "id": "d",
          "text": "Có thể dùng toán tử một ngôi nếu một trong 2 vế của lệnh gán chứa biến mảng"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "cquiz-p11",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 8,
      "level": 1,
      "dedupKey": "điều kiện ll 1 bị vi phạm ở tập sản xuất cho ký hiệu không kết thúc nào dưới đây của ngôn ngữ kpl|condition2|factor|term|únignedconstant",
      "stem": "Điều kiện LL(1) bị vi phạm ở tập sản xuất cho ký hiệu không kết thúc nào dưới đây của ngôn ngữ KPL?",
      "explanation": "Trong văn phạm KPL, <Factor> → <UnsignedConstant> | <Variable> | <FunctionApplication> | (<Expression>) có cả ba vế đầu đều chứa TK_IDENT trong tập FIRST (tên hằng, tên biến, tên hàm), nên vi phạm điều kiện LL(1).",
      "ref": "Compiler - quiz.pdf · Trang 11",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "<Condition2>"
        },
        {
          "id": "b",
          "text": "<ÚnignedConstant>"
        },
        {
          "id": "c",
          "text": "<Factor>"
        },
        {
          "id": "d",
          "text": "<Term>"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "cquiz-p12",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 7,
      "level": 1,
      "dedupKey": "từ tố nào dưới đây không thuộc follow arguments|kw else|kw while|sb lpar|sb plus",
      "stem": "Từ tố nào dưới đây không thuộc FOLLOW(<Arguments>)?",
      "explanation": "Trong văn phạm KPL, <Arguments> xuất hiện cuối <CallSt> và <FunctionApplication> (trong <Factor>), nên FOLLOW(<Arguments>) chứa SB_PLUS (từ <Expression3>) và KW_ELSE (từ <Statement>), nhưng không chứa SB_LPAR hay KW_WHILE.",
      "ref": "Compiler - quiz.pdf · Trang 12",
      "type": "multi",
      "partial": true,
      "options": [
        {
          "id": "a",
          "text": "SB_PLUS"
        },
        {
          "id": "b",
          "text": "SB_LPAR"
        },
        {
          "id": "c",
          "text": "KW_ELSE"
        },
        {
          "id": "d",
          "text": "KW_WHILE"
        }
      ],
      "answer": [
        "b",
        "d"
      ]
    },
    {
      "id": "cquiz-p13",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 8,
      "level": 3,
      "dedupKey": "cặp từ tố nào dưới đây không thuộc tập first2 assignst|tk ident sb assign|tk ident sb lpar|tk ident sb lsel|tk ident sb plus",
      "stem": "Cặp từ tố nào dưới đây không thuộc tập FIRST2(<AssignSt>)?",
      "explanation": "Trong KPL, <AssignSt> → TK_IDENT <Indexes> := <Expression>, nên sau TK_IDENT chỉ có thể là SB_ASSIGN (':=') hoặc SB_LSEL ('(.'). Do đó TK_IDENT SB_LPAR và TK_IDENT SB_PLUS không thuộc FIRST2(<AssignSt>).",
      "ref": "Compiler - quiz.pdf · Trang 13",
      "type": "multi",
      "partial": true,
      "options": [
        {
          "id": "a",
          "text": "TK_IDENT SB_ASSIGN"
        },
        {
          "id": "b",
          "text": "TK_IDENT SB_LSEL"
        },
        {
          "id": "c",
          "text": "TK_IDENT SB_LPAR"
        },
        {
          "id": "d",
          "text": "TK_IDENT SB_PLUS"
        }
      ],
      "answer": [
        "c",
        "d"
      ]
    },
    {
      "id": "cquiz-p14",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 7,
      "level": 1,
      "dedupKey": "tính follow params2|",
      "stem": "Tính FOLLOW(<params2>)",
      "explanation": "Trong KPL, <Params> → ( <Param> <Params2> ) | ε và <Params2> → ; <Param> <Params2> | ε, nên ký hiệu kết thúc duy nhất đứng ngay sau <Params2> là ')' (SB_RPAR).",
      "ref": "Compiler - quiz.pdf · Trang 14",
      "note": "Câu hỏi điền đáp án ngắn trên ảnh (ô nhập liệu hiển thị ')').",
      "type": "table",
      "corner": "Ký hiệu",
      "rows": [
        "FOLLOW(<params2>)"
      ],
      "cols": [
        "Đáp án"
      ],
      "mode": "set",
      "answer": {
        "0|0": ")"
      },
      "placeholder": {
        "0|0": "vd: )"
      }
    },
    {
      "id": "cquiz-p15",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 7,
      "level": 4,
      "dedupKey": "cho văn phạm a x c b b z a x c ybz trong đó a b c là tập ký hiệu không kết thúc a là ký hiệu đầu giá|b ax|c|c ybz|lỗi",
      "stem": "Cho văn phạm\nA → x C B\nB → z | A x\nC → yBz | ε\ntrong đó {A, B, C} là tập ký hiệu không kết thúc, A là ký hiệu đầu. Giá trị của ô M[C, $] trong bảng phân tích tiền định là",
      "explanation": "Ta có FIRST(A) = {x}, FIRST(B) = {x, z} (B không sinh ra ε). Vì C chỉ xuất hiện ở vế phải trong luật A → x C B nên FOLLOW(C) = FIRST(B) = {x, z}, không chứa $. Do đó luật C → ε chỉ được điền vào M[C, x] và M[C, z]; ô M[C, $] trống (Lỗi).",
      "ref": "Compiler - quiz.pdf · Trang 15",
      "note": "Ảnh quiz đánh dấu b (C → ε) là SAI vì $ không thuộc FOLLOW(C) = {x, z} (B không nullable). Đáp án đúng là a (Lỗi).",
      "answerMismatch": true,
      "sourceAnswer": [
        "b"
      ],
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Lỗi"
        },
        {
          "id": "b",
          "text": "C → ε"
        },
        {
          "id": "c",
          "text": "C → yBz"
        },
        {
          "id": "d",
          "text": "B → Ax"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "a"
      ]
    },
    {
      "id": "cquiz-p16",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 7,
      "level": 4,
      "dedupKey": "cho văn phạm s ab a aa b b bb c ô m b a của bảng phân tích tiền định có giá trị là|b bb|không lựa chọn nào ở trên|lỗi|s ab",
      "stem": "Cho văn phạm S → AB, A → aA | b, B → bB | c. Ô M[B,a] của bảng phân tích tiền định có giá trị là:",
      "explanation": "Ta có FIRST(B → bB) = {b} và FIRST(B → c) = {c}, đồng thời B không sinh ra ε. Vì a ∉ FIRST(B) nên ô M[B, a] trống (Lỗi).",
      "ref": "Compiler - quiz.pdf · Trang 16",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Lỗi"
        },
        {
          "id": "b",
          "text": "B → bB"
        },
        {
          "id": "c",
          "text": "S → AB"
        },
        {
          "id": "d",
          "text": "Không lựa chọn nào ở trên"
        }
      ],
      "answer": [
        "a"
      ],
      "fixedOrder": true
    },
    {
      "id": "cquiz-p17",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 8,
      "level": 3,
      "dedupKey": "trong các văn phạm sau văn phạm nào là ll k|s 00s s s1 s 1|s 1s0 s|s aa a bd b bb b d d d|s aaa a aaa a a",
      "stem": "Trong các văn phạm sau, văn phạm nào là LL(k)?",
      "explanation": "Các văn phạm a (B → Bb), c (A → AaA) và d (S → S1) đều có đệ quy trái trực tiếp nên không thể là LL(k) với mọi k. Văn phạm b có FIRST(1S0) = {1} rời với FOLLOW(S) = {0, $} nên là LL(1), do đó là LL(k).",
      "ref": "Compiler - quiz.pdf · Trang 17",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "S → Aa,A → BD, B → Bb, B → ε, D → d, D → ε"
        },
        {
          "id": "b",
          "text": "S → 1S0, S → ε"
        },
        {
          "id": "c",
          "text": "S → AaA, A → AaA, A → a"
        },
        {
          "id": "d",
          "text": "S → 00S, S → S1, S → 1"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "b"
      ]
    },
    {
      "id": "cquiz-p18",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 7,
      "level": 3,
      "dedupKey": "trong các tập dưới đây tập nào chỉ giá trị first b của văn phạm với tập sản xuất a cbaa a bcba b ab |a|a b|b|c b",
      "stem": "Trong các tập dưới đây, tập nào chỉ giá trị FIRST (B) của văn phạm với tập sản xuất\nA -> cBaa\nA -> bCba\nB -> Ab\nB -> Ca\nC -> b\nC -> ba",
      "explanation": "Ta có FIRST(A) = {c, b} và FIRST(C) = {b}. Vì B → Ab | Ca và cả A, C đều không sinh ra ε nên FIRST(B) = FIRST(A) ∪ FIRST(C) = {c, b}.",
      "ref": "Compiler - quiz.pdf · Trang 18",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "{b}"
        },
        {
          "id": "b",
          "text": "{c, b}"
        },
        {
          "id": "c",
          "text": "{a}"
        },
        {
          "id": "d",
          "text": "{a, b, ε}"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "cquiz-p19",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 7,
      "level": 1,
      "dedupKey": "trong stack của bộ phân tích cú pháp tiền định có thể chứa|mọi ký hiệu của văn phạm|tập ký hiệu không kết thúc|tập ký hiệu kết thúc|tập sản xuất",
      "stem": "Trong stack của bộ phân tích cú pháp tiền định có thể chứa",
      "explanation": "Ngăn xếp của bộ phân tích cú pháp tiền định (LL(1) không đệ quy) đẩy vế phải của luật sinh vào nên chứa cả ký hiệu kết thúc lẫn ký hiệu không kết thúc (mọi ký hiệu của văn phạm, kèm dấu kết thúc xâu $).",
      "ref": "Compiler - quiz.pdf · Trang 19",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Tập ký hiệu kết thúc"
        },
        {
          "id": "b",
          "text": "Tập ký hiệu không kết thúc"
        },
        {
          "id": "c",
          "text": "Tập sản xuất"
        },
        {
          "id": "d",
          "text": "Mọi ký hiệu của văn phạm"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "cquiz-p20",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 6,
      "level": 1,
      "dedupKey": "bộ phân tích cú pháp trên xuống quay lui đạt đến trạng thái quay lui b lần đầu tiên khi nào|không quyết định được hành động là gạt h|không tìm được lựa chọn nào cho ký hiệu |ký hiệu kết thúc ở đỉnh stack d2 không p|ký hiệu kết thúc ở đỉnh stack phù hợp vớ",
      "stem": "Bộ phân tích cú pháp trên xuống quay lui đạt đến trạng thái quay lui (b) lần đầu tiên khi nào?",
      "explanation": "Khi đang ở trạng thái bình thường (q), bộ phân tích trên xuống quay lui chuyển sang trạng thái quay lui (b) lần đầu tiên khi ký hiệu kết thúc ở đỉnh stack D2 không khớp với ký hiệu hiện hành trên xâu vào.",
      "ref": "Compiler - quiz.pdf · Trang 20",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Không tìm được lựa chọn nào cho ký hiệu không kết thúc ở đỉnh stack D2"
        },
        {
          "id": "b",
          "text": "Ký hiệu kết thúc ở đỉnh stack phù hợp với ký hiệu đang xét trên xâu vào"
        },
        {
          "id": "c",
          "text": "Ký hiệu kết thúc ở đỉnh stack D2 không phù hợp với ký hiệu hiện hành"
        },
        {
          "id": "d",
          "text": "Không quyết định được hành động là gạt hay thu gọn"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "cquiz-p21",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 6,
      "level": 1,
      "dedupKey": "kết quả của bộ phân tích cú pháp trên xuống là|nghịch đảo của phân tích phải|nghịch đảo của phân tích trái|phân tích phải|phân tích trái",
      "stem": "Kết quả của bộ phân tích cú pháp trên xuống là",
      "explanation": "Bộ phân tích cú pháp trên xuống (top-down) luôn khai triển ký hiệu không kết thúc trái nhất trước nên kết quả cho ra là một phân tích trái (suy dẫn trái nhất).",
      "ref": "Compiler - quiz.pdf · Trang 21",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Phân tích phải"
        },
        {
          "id": "b",
          "text": "Phân tích trái"
        },
        {
          "id": "c",
          "text": "Nghịch đảo của phân tích phải"
        },
        {
          "id": "d",
          "text": "Nghịch đảo của phân tích trái"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "cquiz-p22",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 6,
      "level": 3,
      "dedupKey": "văn phạm a aa a không thích hợp cho phân tích cú pháp từ trên xuống vì|là văn phạm thứ bậc toán tử|nhập nhằng|đệ quy phải|đệ quy trái",
      "stem": "Văn phạm A → AA | (A) | ε không thích hợp cho phân tích cú pháp từ trên xuống vì",
      "explanation": "Văn phạm có luật sinh A → AA là đệ quy trái trực tiếp, khiến bộ phân tích cú pháp từ trên xuống có thể rơi vào vòng lặp vô hạn khi khai triển A.",
      "ref": "Compiler - quiz.pdf · Trang 22",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Nhập nhằng"
        },
        {
          "id": "b",
          "text": "Đệ quy trái"
        },
        {
          "id": "c",
          "text": "Đệ quy phải"
        },
        {
          "id": "d",
          "text": "Là văn phạm thứ bậc toán tử"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "cquiz-p23",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 6,
      "level": 1,
      "dedupKey": "tập ký hiệu nào dưới đây được dùng trong stack d2 của bộ phân tích cú pháp trên xuống|tập ký hiệu không kết thúc của văn phạm|tập ký hiệu kết thúc của văn phạm|tập tất cả các ký hiệu của văn phạm|tập tất cả các ký hiệu là vế trái sản xu",
      "stem": "Tập ký hiệu nào dưới đây được dùng trong stack D2 của bộ phân tích cú pháp trên xuống?",
      "explanation": "Stack D2 lưu phần dạng câu trái đang chờ khai triển và khớp với xâu vào nên chứa cả ký hiệu kết thúc lẫn ký hiệu không kết thúc (tất cả các ký hiệu của văn phạm).",
      "ref": "Compiler - quiz.pdf · Trang 23",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Tập ký hiệu kết thúc của văn phạm"
        },
        {
          "id": "b",
          "text": "Tập ký hiệu không kết thúc của văn phạm"
        },
        {
          "id": "c",
          "text": "Tập tất cả các ký hiệu của văn phạm"
        },
        {
          "id": "d",
          "text": "Tập tất cả các ký hiệu là vế trái sản xuất đệ quy của văn phạm"
        }
      ],
      "answer": [
        "c"
      ],
      "fixedOrder": true
    },
    {
      "id": "cquiz-p24",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 6,
      "level": 1,
      "dedupKey": "thành phần nào dưới đây không thuộc hình trạng của giải thuật phân tích cú pháp trên xuống quay lui|dạng câu trái|lịch sử gạt thu gọn|trạng thái hiện hành|vị trí ký hiệu đang xét",
      "stem": "Thành phần nào dưới đây không thuộc hình trạng của giải thuật phân tích cú pháp trên xuống quay lui",
      "explanation": "Hình trạng của giải thuật trên xuống quay lui gồm 4 thành phần (s, i, α, β): trạng thái hiện hành, vị trí ký hiệu đang xét, lịch sử suy dẫn/khớp (D1) và phần dạng câu trái còn lại (D2). Gạt - thu gọn (shift-reduce) thuộc phân tích dưới lên, không thuộc trên xuống quay lui.",
      "ref": "Compiler - quiz.pdf · Trang 24",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Trạng thái hiện hành"
        },
        {
          "id": "b",
          "text": "Vị trí ký hiệu đang xét"
        },
        {
          "id": "c",
          "text": "Lịch sử gạt - thu gọn"
        },
        {
          "id": "d",
          "text": "Dạng câu trái"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "cquiz-p25",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 4,
      "level": 1,
      "dedupKey": "biểu thức nào dưới đây là đúng cú pháp của kpl|5 a b|5 f a g|a b|a b",
      "stem": "Biểu thức nào dưới đây là đúng cú pháp của KPL?",
      "explanation": "Trong KPL, dấu + hoặc - một ngôi chỉ được đặt ở đầu Expression (không đặt trước toán hạng sau toán tử +/− nên a+-b và a-- - --b sai), và lời gọi hàm không tham số không dùng cặp ngoặc rỗng () (nên g() sai). Biểu thức -5 + a * b hợp lệ.",
      "ref": "Compiler - quiz.pdf · Trang 25",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "a+-b"
        },
        {
          "id": "b",
          "text": "a-- - --b"
        },
        {
          "id": "c",
          "text": "-5 + a * b"
        },
        {
          "id": "d",
          "text": "5 + f(a) - g()"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "cquiz-p26",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 4,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là đúng về kiểu mảng của kpl|ngôn ngữ cho phép dùng mảng 1 chiều và 2|ngôn ngữ cho phép dùng mảng với số chiều|ngôn ngữ chỉ cho phép dùng mảng 1 chiều|phần tử ở dòng 2 cột 3 của ma trận a đượ",
      "stem": "Khẳng định nào dưới đây là đúng về kiểu mảng của KPL?",
      "explanation": "Trong KPL, luật khai báo kiểu mảng có dạng ARRAY (. NUMBER .) OF Type (đệ quy ở Type) nên hỗ trợ mảng với số chiều bất kỳ. Khi truy cập phần tử mảng nhiều chiều phải viết từng cặp ngoặc tách biệt như A(.2.)(.3.), không dùng dấu phẩy bên trong (. .).",
      "ref": "Compiler - quiz.pdf · Trang 26",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Ngôn ngữ chỉ cho phép dùng mảng 1 chiều"
        },
        {
          "id": "b",
          "text": "Ngôn ngữ cho phép dùng mảng với số chiều bất kỳ"
        },
        {
          "id": "c",
          "text": "Ngôn ngữ cho phép dùng mảng 1 chiều và 2 chiều"
        },
        {
          "id": "d",
          "text": "Phần tử ở dòng 2, cột 3 của ma trận A được viết là A(.1,3.)"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "cquiz-p27",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 4,
      "level": 1,
      "dedupKey": "khai báo hằng nào dưới đây là đúng cú pháp của kpl|const i 1 j 2|const i 1 j i|const i 1 j i 1|const i 1 j i 2",
      "stem": "Khai báo hằng nào dưới đây là đúng cú pháp của KPL?",
      "explanation": "Trong KPL, khai báo hằng có dạng CONST <ident> = <constant> ; (ngăn cách nhau bằng dấu chấm phẩy, dùng dấu = chứ không dùng :=, và vế phải chỉ là hằng đơn có thể kèm dấu +/− như -1 hoặc định danh hằng khác như I, không cho phép biểu thức như I+1).",
      "ref": "Compiler - quiz.pdf · Trang 27",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "CONST I=1,J=2;"
        },
        {
          "id": "b",
          "text": "CONST I:=1; J:= I+2;"
        },
        {
          "id": "c",
          "text": "CONST I=-1; J=I;"
        },
        {
          "id": "d",
          "text": "CONST I=1; J=I+1;"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "cquiz-p28",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 4,
      "level": 2,
      "dedupKey": "khẳng định nào là sai về chương trình con trong ngôn ngữ kpl|các hàm chuẩn để đọc vào đều không có th|hàm không tham số khi khai báo không dùn|kiểu của tham số có thể là mảng nếu ta d|kiểu trả về của hàm chỉ có thể là char h",
      "stem": "Khẳng định nào là sai về chương trình con trong ngôn ngữ KPL",
      "explanation": "Trong KPL, kiểu của tham số hình thức chỉ có thể là BasicType (INTEGER hoặc CHAR), không được dùng kiểu mảng ngay cả khi đã đặt tên kiểu trong phần TYPE. Các khẳng định còn lại đều đúng (READI và READC không có tham số).",
      "ref": "Compiler - quiz.pdf · Trang 28",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Kiểu trả về của hàm chỉ có thể là char hoặc integer"
        },
        {
          "id": "b",
          "text": "Kiểu của tham số có thể là mảng nếu ta dùng một tên cho nó trong khai báo kiểu"
        },
        {
          "id": "c",
          "text": "Hàm không tham số khi khai báo không dùng cặp ngoặc đơn"
        },
        {
          "id": "d",
          "text": "Các hàm chuẩn để đọc vào đều không có tham số"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "cquiz-p29",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 4,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là đúng trong ngôn ngữ kpl|bắt buộc khai báo thủ tục trước khai báo|chương trình bắt buộc phải có dòng đầu c|chương trình không thể không có phần kha|sau khi khai báo biến vẫn có thể viết kh",
      "stem": "Khẳng định nào dưới đây là đúng trong ngôn ngữ KPL?",
      "explanation": "Cú pháp chương trình KPL là PROGRAM <ident> ; <Block> . nên bắt buộc phải có tiêu đề chứa tên chương trình. Trong Block, thứ tự khai báo cố định là CONST → TYPE → VAR → chương trình con (đều là tùy chọn, hàm và thủ tục có thể khai báo xen kẽ).",
      "ref": "Compiler - quiz.pdf · Trang 29",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Chương trình bắt buộc phải có dòng đầu chứa tên chương trình"
        },
        {
          "id": "b",
          "text": "Sau khi khai báo biến vẫn có thể viết khai báo hằng bắt đầu bằng từ khóa CONST"
        },
        {
          "id": "c",
          "text": "Bắt buộc khai báo thủ tục trước khai báo hàm"
        },
        {
          "id": "d",
          "text": "Chương trình không thể không có phần khai báo (hằng, kiểu, biến, chương trình con)"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "cquiz-p30",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 1,
      "level": 1,
      "dedupKey": "một lập trình viên viết nhầm chương trình thành nhân hai số thay vì chia hai số đó loại trình dịch n|compiler|cả compiler lẫn interpreter|interpreter|không loại trình dịch nào",
      "stem": "Một lập trình viên viết nhầm chương trình thành nhân hai số thay vì chia hai số đó, loại trình dịch nào dưới đây phát hiện được lỗi này?",
      "explanation": "Viết nhầm phép nhân thay cho phép chia là lỗi logic (sai mục đích nghiệp vụ/thuật toán), chương trình vẫn hoàn toàn hợp lệ về mặt từ vựng, cú pháp và ngữ nghĩa nên không loại trình dịch nào phát hiện được.",
      "ref": "Compiler - quiz.pdf · Trang 30",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "compiler"
        },
        {
          "id": "b",
          "text": "interpreter"
        },
        {
          "id": "c",
          "text": "cả compiler lẫn interpreter"
        },
        {
          "id": "d",
          "text": "không loại trình dịch nào"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "cquiz-p31",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 1,
      "level": 1,
      "dedupKey": "loại chương trình hệ thống nào dưới đây tích hợp các mô đun được biên dịch riêng lẻ của chương trình|assembler|compiler|debugger|linker",
      "stem": "Loại chương trình hệ thống nào dưới đây tích hợp các mô-đun được biên dịch riêng lẻ của chương trình thành một dạng có thể thực thi được?",
      "explanation": "Trình liên kết (linker) có nhiệm vụ ghép nối các mô-đun đối tượng được biên dịch riêng lẻ cùng các thư viện cần thiết thành một chương trình hoàn chỉnh có thể thực thi được.",
      "ref": "Compiler - quiz.pdf · Trang 31",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "compiler"
        },
        {
          "id": "b",
          "text": "debugger"
        },
        {
          "id": "c",
          "text": "assembler"
        },
        {
          "id": "d",
          "text": "linker"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "cquiz-p32",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 2,
      "level": 2,
      "dedupKey": "đâu là thứ tự đúng của các quá trinh trong compiler|phân tích cú pháp sinh mã phân tích từ v|phân tích từ vựng phân tích cú pháp sinh|sinh mã phân tích cú pháp phân tích từ v",
      "stem": "Đâu là thứ tự đúng của các quá trinh trong compiler",
      "explanation": "Trình biên dịch thực hiện tuần tự từ tiền xử lý/phân tích từ vựng (tạo token) → phân tích cú pháp (xây dựng cây cú pháp) → phân tích ngữ nghĩa, sinh/tối ưu mã trung gian → sinh mã đích.",
      "ref": "Compiler - quiz.pdf · Trang 32",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Sinh mã=>Phân tích cú pháp => Phân tích từ vựng"
        },
        {
          "id": "b",
          "text": "Phân tích cú pháp => Sinh mã => Phân tích từ vựng"
        },
        {
          "id": "c",
          "text": "Phân tích từ vựng => Phân tích cú pháp => Sinh mã"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "cquiz-p33",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 1,
      "level": 2,
      "dedupKey": "khẳng định nào dưới đây không thể hiện sự khác biệt giữa trình biên dịch compiler và trình thông dịc|chương trình viết trên ngôn ngữ dùng trì|compiler báo lỗi sau khi phân tích toàn |compiler dịch chương trình nguồn ra ngôn|đầu vào của compiler là toàn bộ chương t",
      "stem": "Khẳng định nào dưới đây không thể hiện sự khác biệt giữa trình biên dịch (compiler) và trình thông dịch (interpreter)",
      "explanation": "Chương trình được biên dịch (compiler) sang mã máy thường chạy nhanh hơn so với chương trình chạy bằng trình thông dịch (interpreter), nên phát biểu cho rằng compiler chạy chậm hơn là sai.",
      "ref": "Compiler - quiz.pdf · Trang 33",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Đầu vào của compiler là toàn bộ chương trình trong khi đầu vào của interpreter là từng dòng lệnh"
        },
        {
          "id": "b",
          "text": "Chương trình viết trên ngôn ngữ dùng trình dịch compiler chạy chậm hơn chương trình viết trên ngôn ngữ dùng rình dịch interpreter"
        },
        {
          "id": "c",
          "text": "Compiler báo lỗi sau khi phân tích toàn bộ chương trình trong khi interpreter báo lỗi ngay tại dòng lệnh gặp lỗi."
        },
        {
          "id": "d",
          "text": "Compiler dịch chương trình nguồn ra ngôn ngữ máy, trong khi interpreter dịch ra ngôn ngữ trung gian."
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "cquiz-p34",
      "bank": "exam",
      "examSet": "cquiz",
      "chapter": 1,
      "level": 1,
      "dedupKey": "ngôn ngữ nào dưới đây có trình dịch hoàn toàn là compiler|pascal|python|ruby|visual basic",
      "stem": "Ngôn ngữ nào dưới đây có trình dịch hoàn toàn là compiler?",
      "explanation": "Pascal là ngôn ngữ biên dịch thuần túy (dùng compiler để dịch sang mã máy), trong khi Python, Ruby là ngôn ngữ thông dịch và Visual Basic sử dụng cơ chế thông dịch/mã trung gian (p-code/IL).",
      "ref": "Compiler - quiz.pdf · Trang 34",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "VISUAL BASIC"
        },
        {
          "id": "b",
          "text": "PYTHON"
        },
        {
          "id": "c",
          "text": "PASCAL"
        },
        {
          "id": "d",
          "text": "RUBY"
        }
      ],
      "answer": [
        "c"
      ]
    }
  ]
});
