/* Bộ đề ôn tập: Đề giữa kỳ 20261 (Giua_ki_20261.txt, 20 câu).
   Sinh tự động từ Quiz ôn tập/json/giua_ki_20261.json. */
DATA.addExam({
  "id": "gk20261",
  "title": "Đề giữa kỳ 20261",
  "sourceFile": "Giua_ki_20261.txt",
  "description": "20 câu trắc nghiệm từ đề thi giữa kỳ 20261 (60 phút).",
  "questions": [
    {
      "id": "gk20261-q01",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 9,
      "level": 3,
      "dedupKey": "cho hàm phân tích danh sách các chỉ số cần điền nội dung nào cho dãy c void compileindexes void eat |if lookahead tokentype sb lsel|if lookahead tokentype tk ident|while lookahead tokentype sb lpar|while lookahead tokentype sb lsel",
      "stem": "Cho hàm phân tích danh sách các chỉ số. Cần điền nội dung nào cho dãy `#####`\n```c\nvoid compileIndexes(void) {\n  #####\n  {\n    eat(SB_LSEL);\n    compileExpression();\n    eat(SB_RSEL);\n  }\n}\n```",
      "explanation": "KPL hỗ trợ mảng nhiều chiều, mỗi chỉ số nằm trong cặp `(.` (`SB_LSEL`) và `.)` (`SB_RSEL`), nên phải dùng vòng lặp `while (lookAhead->tokenType == SB_LSEL)`.",
      "ref": "Giua_ki_20261.txt · Câu 1",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "`if (lookAhead->tokenType == SB_LSEL)`"
        },
        {
          "id": "b",
          "text": "`while (lookAhead->tokenType == SB_LSEL)`"
        },
        {
          "id": "c",
          "text": "`while (lookAhead->tokenType == SB_LPAR)`"
        },
        {
          "id": "d",
          "text": "`if (lookAhead->tokenType == TK_IDENT)`"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "gk20261-q02",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 4,
      "level": 1,
      "dedupKey": "dòng nào dưới đây đúng cú pháp kpl|const a 1 b a|const a 1 b a 2|type a integer|var a integer",
      "stem": "Dòng nào dưới đây đúng cú pháp KPL ?",
      "explanation": "A đúng: khai báo kiểu có dạng `TYPE IDENT = Type ;`. B đúng: khai báo biến có dạng `VAR IDENT : Type ;`. C sai vì hằng không nhận biểu thức `a*2`. D sai vì khai báo hằng dùng `=` chứ không dùng `:=`.",
      "ref": "Giua_ki_20261.txt · Câu 2",
      "note": "File gốc không có đáp án và yêu cầu chọn 1 phương án. Có thể file gõ nhầm phương án A: câu tương tự ở Tổng hợp Đề 1 câu 36 ghi \"const a=integer;\" (sai cú pháp), khi đó chỉ B đúng.",
      "type": "multi",
      "partial": true,
      "options": [
        {
          "id": "a",
          "text": "`type a=integer;`"
        },
        {
          "id": "b",
          "text": "`var a: integer;`"
        },
        {
          "id": "c",
          "text": "`const a=1;b=a*2;`"
        },
        {
          "id": "d",
          "text": "`const a:=1; b=-a;`"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "a",
        "b"
      ]
    },
    {
      "id": "gk20261-q03",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 8,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là đúng với văn phạm kpl|văn phạm không là ll 1 nhưng là ll 2|văn phạm là ll 1|văn phạm là nhập nhằng|văn phạm là đệ quy trái",
      "stem": "Khẳng định nào dưới đây là đúng với văn phạm KPL ?",
      "explanation": "Văn phạm KPL không là LL(1): các sản xuất của `AssignSt` và `Factor` có nhiều nhánh cùng bắt đầu bằng `TK_IDENT`. Slide Bài 8 (tr.14, 19, 21) kết luận các sản xuất này, sau khi biến đổi thích hợp, thỏa điều kiện LL(2).",
      "ref": "Giua_ki_20261.txt · Câu 3",
      "note": "File gốc không có đáp án; đáp án suy luận từ slide Bài 8. Lưu ý: xét chặt chẽ thì phần \"ELSE\" tùy chọn của lệnh IF còn gây nhập nhằng, nhưng slide không xét điểm này.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Văn phạm là đệ quy trái"
        },
        {
          "id": "b",
          "text": "Văn phạm là nhập nhằng"
        },
        {
          "id": "c",
          "text": "Văn phạm là LL(1)"
        },
        {
          "id": "d",
          "text": "Văn phạm không là LL(1) nhưng là LL(2)"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "gk20261-q04",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 10,
      "level": 4,
      "dedupKey": "cho chương trình kpl pascal procedure a var x y integer procedure b var x z char begin s1 end b proc|không lựa chọn nào đúng|trong s1 x của a y x của b và z trong s2|trong s1 x của b y và z trong s2 x của b|trong s1 x của b z và y trong s2 x của a",
      "stem": "Cho chương trình KPL\n```pascal\nProcedure A;\nvar x, y : integer ;\nProcedure B;\nvar x, z : char ;\nbegin\n  S1\nend (*B*);\nProcedure C;\nvar I : integer ;\nbegin\n  S2\nend (*C*);\nBEGIN\n  S3\nEND (*A*);\n```\nCác biến có thể truy cập được trong S1 và S2 là",
      "explanation": "Theo quy tắc phạm vi gần nhất (lexical scope): trong S1 (thủ tục B), `x` của B che `x` của A nên thấy `x` của B, `z` (của B) và `y` (của A); trong S2 (thủ tục C), không thấy biến cục bộ của B nên thấy `x` của A, `y` (của A) và `I` (của C).",
      "ref": "Giua_ki_20261.txt · Câu 4",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "trong S1: x của A, y; x của B và z; trong S2: x của B, y và I"
        },
        {
          "id": "b",
          "text": "trong S1: x của B, y và z ; trong S2: x của B, I và z"
        },
        {
          "id": "c",
          "text": "trong S1: x của B, z và y, trong S2 x của A, I và y"
        },
        {
          "id": "d",
          "text": "không lựa chọn nào đúng"
        }
      ],
      "answer": [
        "c"
      ],
      "fixedOrder": true
    },
    {
      "id": "gk20261-q05",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 10,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là đúng với ngữ nghĩa của kpl|không cho phép bất cứ hai tên nào ở bất |trong cùng một phạm vi có thể sử dụng tê|trong một chương trình con hàm tên biến |trong một chương trình con thủ tục tên b",
      "stem": "Khẳng định nào dưới đây là đúng với ngữ nghĩa của KPL ?",
      "explanation": "Trong KPL, tên thủ tục thuộc phạm vi bao ngoài, còn biến địa phương nằm trong phạm vi riêng của thủ tục nên được phép trùng tên (che khuất). Trong cùng một phạm vi, không được trùng tên giữa hằng/biến/tham số.",
      "ref": "Giua_ki_20261.txt · Câu 5",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Trong một chương trình con thủ tục, tên biến địa phương trong hàm và tên thủ tục có thể trùng nhau."
        },
        {
          "id": "b",
          "text": "Trong cùng một phạm vi có thể sử dụng tên hằng và tên biến giống nhau"
        },
        {
          "id": "c",
          "text": "Trong một chương trình con hàm, tên biến địa phương và tên tham biến có thể trùng nhau"
        },
        {
          "id": "d",
          "text": "Không cho phép bất cứ hai tên nào, ở bất cứ phạm vi nào là giống nhau"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "gk20261-q06",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 11,
      "level": 1,
      "dedupKey": "giai đoạn nào trong compiler không phụ thuộc máy|phân tích cú pháp|phân tích từ vựng|sinh mã trung gian|tất cả các giai đoạn nói trên",
      "stem": "Giai đoạn nào trong compiler không phụ thuộc máy ?",
      "explanation": "Phân tích từ vựng, phân tích cú pháp, phân tích ngữ nghĩa và sinh mã trung gian đều thuộc phần đầu (front-end), không phụ thuộc kiến trúc máy đích.",
      "ref": "Giua_ki_20261.txt · Câu 6",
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
          "text": "Phân tích từ vựng"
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
      "id": "gk20261-q07",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 9,
      "level": 3,
      "dedupKey": "cần điền giá trị nào vào vị trí c void eat tokentype tokentype if lookahead tokentype tokentype prin|compileblock|compileprogram|không lựa chọn nào đúng|scan",
      "stem": "Cần điền giá trị nào vào vị trí `###`\n```c\nvoid eat(TokenType tokenType) {\n  if (lookAhead->tokenType == tokenType) {\n    printToken(lookAhead);\n    ###\n  } else missingToken(tokenType, lookAhead->lineNo, lookAhead->colNo);\n}\n```",
      "explanation": "Sau khi khớp và in token hiện tại `lookAhead`, hàm `eat` gọi `scan();` để đọc token hợp lệ tiếp theo.",
      "ref": "Giua_ki_20261.txt · Câu 7",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "`compileBlock()`"
        },
        {
          "id": "b",
          "text": "`scan();`"
        },
        {
          "id": "c",
          "text": "`compileProgram();`"
        },
        {
          "id": "d",
          "text": "Không lựa chọn nào đúng."
        }
      ],
      "answer": [
        "b"
      ],
      "fixedOrder": true
    },
    {
      "id": "gk20261-q08",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 13,
      "level": 1,
      "dedupKey": "việc kiểm tra sự tương ứng về kiểu giữa biến ở vế trái và biểu thức ở vế phải của lệnh gán được thực|phân tích cú pháp|phân tích ngữ nghĩa|phân tích từ vựng|sinh mã đích",
      "stem": "Việc kiểm tra sự tương ứng về kiểu giữa biến ở vế trái và biểu thức ở vế phải của lệnh gán được thực hiện trong giai đoạn nào ?",
      "explanation": "Kiểm tra kiểu dữ liệu (type checking) là nhiệm vụ của giai đoạn phân tích ngữ nghĩa.",
      "ref": "Giua_ki_20261.txt · Câu 8",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Phân tích từ vựng"
        },
        {
          "id": "b",
          "text": "Phân tích cú pháp"
        },
        {
          "id": "c",
          "text": "Phân tích ngữ nghĩa"
        },
        {
          "id": "d",
          "text": "Sinh mã đích"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "gk20261-q09",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 10,
      "level": 1,
      "dedupKey": "trong kpl định danh writei thuộc bảng ký hiệu của phạm vi nào|không có lựa chọn nào đúng|phạm vi mà chủ là chương trình chính|phạm vi toàn cục|tất cả các phạm vi",
      "stem": "Trong KPL, định danh WRITEI thuộc bảng ký hiệu của phạm vi nào ?",
      "explanation": "Các hàm/thủ tục chuẩn (`READC`, `READI`, `WRITEI`, `WRITEC`, `WRITELN`) được khởi tạo trong `globalObjectList` (phạm vi toàn cục) của bảng ký hiệu KPL.",
      "ref": "Giua_ki_20261.txt · Câu 9",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "tất cả các phạm vi"
        },
        {
          "id": "b",
          "text": "phạm vi mà chủ là chương trình chính"
        },
        {
          "id": "c",
          "text": "phạm vi toàn cục"
        },
        {
          "id": "d",
          "text": "Không có lựa chọn nào đúng"
        }
      ],
      "answer": [
        "c"
      ],
      "fixedOrder": true
    },
    {
      "id": "gk20261-q10",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 10,
      "level": 3,
      "dedupKey": "cho lệnh gán kpl như sau pascal a 1 nếu thay dấu chấm phẩy bằng dấu chấm thì lỗi nào sẽ xảy ra|lỗi cú pháp|lỗi ngữ nghĩa|lỗi sinh mã|lỗi từ vựng",
      "stem": "Cho lệnh gán KPL như sau\n```pascal\na:=1;\n```\nNếu thay dấu chấm phẩy (;) bằng dấu chấm (.) thì lỗi nào sẽ xảy ra ?",
      "explanation": "Dấu chấm `.` là ký hiệu hợp lệ (`SB_PERIOD`) trong bộ từ vựng KPL nên không gây lỗi từ vựng; bộ phân tích cú pháp gặp `.` ở vị trí không hợp lệ sẽ báo lỗi cú pháp.",
      "ref": "Giua_ki_20261.txt · Câu 10",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Lỗi từ vựng"
        },
        {
          "id": "b",
          "text": "Lỗi cú pháp"
        },
        {
          "id": "c",
          "text": "Lỗi ngữ nghĩa"
        },
        {
          "id": "d",
          "text": "Lỗi sinh mã"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "gk20261-q11",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 10,
      "level": 1,
      "dedupKey": "hãy cho biết trong các thao tác sau thao tác nào thuộc phân tích ngữ nghĩa|kiểm tra số chiều của mảng đang sử dụng |kiểm tra xem một chú thích có điểm kết t|kiểm tra xem trong lệnh while có chứa từ|tìm địa chỉ phần tử của mảng trong stack",
      "stem": "Hãy cho biết trong các thao tác sau, thao tác nào thuộc phân tích ngữ nghĩa",
      "explanation": "Kiểm tra số chiều mảng so với khai báo là kiểm tra kiểu trong phân tích ngữ nghĩa. (a thuộc phân tích từ vựng, c thuộc phân tích cú pháp, d thuộc sinh mã).",
      "ref": "Giua_ki_20261.txt · Câu 11",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Kiểm tra xem một chú thích có điểm kết thúc không"
        },
        {
          "id": "b",
          "text": "Kiểm tra số chiều của mảng đang sử dụng có đúng như khai báo không"
        },
        {
          "id": "c",
          "text": "Kiểm tra xem trong lệnh while có chứa từ khóa do hay không"
        },
        {
          "id": "d",
          "text": "Tìm địa chỉ phần tử của mảng trong stack"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "b"
      ]
    },
    {
      "id": "gk20261-q12",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 5,
      "level": 2,
      "dedupKey": "ký tự nào không được bộ phân tích từ vựng bỏ qua|các ký tự xuất hiện trong chú thích|khoảng trắng|ký tự kết thúc câu lệnh|ký tự xuống dòng",
      "stem": "Ký tự nào không được bộ phân tích từ vựng bỏ qua ?",
      "explanation": "Bộ phân tích từ vựng bỏ qua khoảng trắng, ký tự xuống dòng và chú thích, nhưng giữ lại ký tự kết thúc câu lệnh (như `;`) thành token cho bộ phân tích cú pháp.",
      "ref": "Giua_ki_20261.txt · Câu 12",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Các ký tự xuất hiện trong chú thích."
        },
        {
          "id": "b",
          "text": "Khoảng trắng."
        },
        {
          "id": "c",
          "text": "Ký tự kết thúc câu lệnh."
        },
        {
          "id": "d",
          "text": "Ký tự xuống dòng."
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "gk20261-q13",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 5,
      "level": 3,
      "dedupKey": "xét hàm checkkeyword dưới đây c tokentype checkkeyword char string int i for i 0 i keywords count i |keywords i tokentype|tk char|tk ident|tk keyword",
      "stem": "Xét hàm `checkKeyword` dưới đây\n```c\nTokenType checkKeyword(char *string) {\n  int i;\n  for (i = 0; i < KEYWORDS_COUNT; i++)\n    if (keywordEq(keywords[i].string, string))\n      return ###;\n  return TK_NONE;\n}\n```\nCho biết cần điền đoạn mã nào dưới đây vào `###`",
      "explanation": "Khi chuỗi khớp với `keywords[i].string`, hàm trả về loại từ khóa tương ứng là `keywords[i].tokenType`.",
      "ref": "Giua_ki_20261.txt · Câu 13",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "`TK_IDENT`"
        },
        {
          "id": "b",
          "text": "`keywords[i].tokenType`"
        },
        {
          "id": "c",
          "text": "`TK_KEYWORD`"
        },
        {
          "id": "d",
          "text": "`TK_CHAR`"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "gk20261-q14",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 10,
      "level": 2,
      "dedupKey": "cho biết lỗi nào dưới đây không được bộ phân tích ngữ nghĩa kpl chỉ ra|chỉ số vượt quá giới hạn được khai báo|dùng chỉ số cho biến không có kiểu mảng|gọi chương trình con với nhiều tham số h|vế trái và vế phải lệnh gán không cùng k",
      "stem": "Cho biết lỗi nào dưới đây không được bộ phân tích ngữ nghĩa KPL chỉ ra ?",
      "explanation": "Giá trị biểu thức chỉ số mảng thường chỉ biết lúc chạy (runtime), nên bộ phân tích ngữ nghĩa tĩnh của KPL không kiểm tra vượt giới hạn chỉ số.",
      "ref": "Giua_ki_20261.txt · Câu 14",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Vế trái và vế phải lệnh gán không cùng kiểu"
        },
        {
          "id": "b",
          "text": "Dùng chỉ số cho biến không có kiểu mảng"
        },
        {
          "id": "c",
          "text": "Chỉ số vượt quá giới hạn được khai báo"
        },
        {
          "id": "d",
          "text": "Gọi chương trình con với nhiều tham số hơn khai báo"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "gk20261-q15",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 10,
      "level": 2,
      "dedupKey": "khẳng định nào dưới đây không đúng cho biến kiểu ký tự|biến kiểu ký tự có thể dùng để điều khiể|biến ký tự có thể dùng làm tham trị call|biến ký tự không thể dùng làm tham biến |điều kiện trong lệnh if có thể chứa phép",
      "stem": "Khẳng định nào dưới đây không đúng cho biến kiểu ký tự ?",
      "explanation": "Trong KPL (`compileParam`), cả tham trị và tham biến đều dùng `compileBasicType()` nên cho phép cả `INTEGER` lẫn `CHAR`. Do đó khẳng định d là sai.",
      "ref": "Giua_ki_20261.txt · Câu 15",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Biến kiểu ký tự có thể dùng để điều khiển lệnh For"
        },
        {
          "id": "b",
          "text": "Điều kiện trong lệnh If có thể chứa phép so sánh giá trị một biến và một hằng ký tự"
        },
        {
          "id": "c",
          "text": "Biến ký tự có thể dùng làm tham trị (call_by_value)"
        },
        {
          "id": "d",
          "text": "Biến ký tự không thể dùng làm tham biến (call_by_reference)"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "gk20261-q16",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 10,
      "level": 2,
      "dedupKey": "cấu trúc dữ liệu nào dưới đây là thích hợp nhất để lưu trữ bảng ký hiệu|danh sách liên kết|mảng|ngăn xếp|tệp",
      "stem": "Cấu trúc dữ liệu nào dưới đây là thích hợp nhất để lưu trữ bảng ký hiệu",
      "explanation": "Trong học phần IT3323 và trình biên dịch KPL (`ObjectNode`), bảng ký hiệu được tổ chức bằng danh sách liên kết để dễ thêm/xóa động theo phạm vi.",
      "ref": "Giua_ki_20261.txt · Câu 16",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Ngăn xếp"
        },
        {
          "id": "b",
          "text": "Danh sách liên kết"
        },
        {
          "id": "c",
          "text": "Mảng"
        },
        {
          "id": "d",
          "text": "Tệp"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "gk20261-q17",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 10,
      "level": 1,
      "dedupKey": "trong một compiler nơi chứa thông tin về các biến và các thuộc tính của chúng là|bảng ký hiệu|bảng phân tích cú pháp|cây cú pháp có chú giải|stack ngữ nghĩa",
      "stem": "Trong một compiler, nơi chứa thông tin về các biến và các thuộc tính của chúng là",
      "explanation": "Bảng ký hiệu (Symbol Table) lưu trữ thông tin về các định danh (biến, hằng, kiểu, hàm, thủ tục) và thuộc tính của chúng.",
      "ref": "Giua_ki_20261.txt · Câu 17",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Stack ngữ nghĩa"
        },
        {
          "id": "b",
          "text": "Bảng phân tích cú pháp"
        },
        {
          "id": "c",
          "text": "Bảng ký hiệu"
        },
        {
          "id": "d",
          "text": "Cây cú pháp có chú giải"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "gk20261-q18",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 4,
      "level": 1,
      "dedupKey": "dòng nào dưới đây đúng cú pháp kpl|a 1 b a|a integer|const a 1 b a|const a 1 b a",
      "stem": "Dòng nào dưới đây đúng cú pháp KPL ?",
      "explanation": "Trong KPL, khai báo hằng bắt đầu bằng `CONST`, tiếp theo là một hoặc nhiều `IDENT '=' Constant ';'` và `Constant` cho phép dấu `-` trước tên hằng nguyên (`-a`).",
      "ref": "Giua_ki_20261.txt · Câu 18",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "`a = integer;`"
        },
        {
          "id": "b",
          "text": "`a =1;b = -a;`"
        },
        {
          "id": "c",
          "text": "`const a =1;b = -a;`"
        },
        {
          "id": "d",
          "text": "`const a =1; b :=a;`"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "gk20261-q19",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 5,
      "level": 4,
      "dedupKey": "dãy ký tự sau pascal ac b a 1 chứa bao nhiêu từ tố của kpl|3|5|6|8",
      "stem": "Dãy ký tự sau\n```pascal\nac := b + a(*1.)\n```\nchứa bao nhiêu từ tố của KPL ?",
      "explanation": "5 từ tố hợp lệ trước chú thích là `ac`, `:=`, `b`, `+`, `a`. Sau đó gặp `(*` mở chú thích nhưng `.)` không đóng chú thích (`*)`) nên phần còn lại thuộc chú thích chưa đóng.",
      "ref": "Giua_ki_20261.txt · Câu 19",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "3"
        },
        {
          "id": "b",
          "text": "5"
        },
        {
          "id": "c",
          "text": "6"
        },
        {
          "id": "d",
          "text": "8"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "gk20261-q20",
      "bank": "exam",
      "examSet": "gk20261",
      "chapter": 12,
      "level": 2,
      "dedupKey": "trong những chủ đề được nói đến dưới đây chủ đề nào không liên quan đến phân tích ngữ nghĩa|kiểm tra sự tương ứng giữa việc sử dụng |phân chia chương trình thành các khối cơ|đảm bảo biến điều khiển chu trình for ph|đảm bảo trong mỗi phạm vi không tồn tại ",
      "stem": "Trong những chủ đề được nói đến dưới đây, chủ đề nào không liên quan đến phân tích ngữ nghĩa ?",
      "explanation": "Phân chia chương trình thành các khối cơ bản (basic blocks) thuộc giai đoạn tối ưu mã trung gian, không thuộc phân tích ngữ nghĩa.",
      "ref": "Giua_ki_20261.txt · Câu 20",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Đảm bảo trong mỗi phạm vi không tồn tại hai tên trùng nhau"
        },
        {
          "id": "b",
          "text": "Kiểm tra sự tương ứng giữa việc sử dụng hàm, biến với khai báo của chúng"
        },
        {
          "id": "c",
          "text": "Phân chia chương trình thành các khối cơ bản"
        },
        {
          "id": "d",
          "text": "Đảm bảo biến điều khiển chu trình for phải có kiểu nguyên"
        }
      ],
      "answer": [
        "c"
      ]
    }
  ]
});
