/* Bộ đề ôn tập: Đề ôn tập cuối kỳ 20241 (Compiler - cuối kì 20241.pdf, 70 câu).
   Sinh tự động từ Quiz ôn tập/json/cuoi_ki_20241.json. */
DATA.addExam({
  "id": "ck20241",
  "title": "Đề ôn tập cuối kỳ 20241",
  "sourceFile": "Compiler - cuối kì 20241.pdf",
  "description": "70 câu trắc nghiệm tổng hợp ôn cuối kỳ 20241 (bỏ qua 1 câu cuối trang 14 bị cắt cụt trong PDF gốc).",
  "questions": [
    {
      "id": "ck20241-q01",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 12,
      "level": 2,
      "dedupKey": "trong những chủ đề dưới đây chủ đề nào không liên quan đến phân tích ngữ nghĩa|kiểm tra sự tương ứng giữa việc sử dụng |phân chia chương trình thành các khối cơ|đảm bảo biến điều khiển chu trình for ph|đảm bảo trong mỗi khối vuông chứa 2 khai",
      "stem": "Trong những chủ đề dưới đây, chủ đề nào không liên quan đến phân tích ngữ nghĩa?",
      "explanation": "Phân chia chương trình thành các khối cơ bản (basic blocks) là bước của giai đoạn tối ưu mã, không thuộc phân tích ngữ nghĩa.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 1",
      "note": "Lỗi chính tả trong file gốc ở phương án a: 'khối vuông chứa' (đúng ra là 'khối không chứa').",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Đảm bảo trong mỗi khối vuông chứa 2 khai báo khác nhau cho cùng 1 định danh"
        },
        {
          "id": "b",
          "text": "Đảm bảo biến điều khiển chu trình for phải có kiểu nguyên"
        },
        {
          "id": "c",
          "text": "Kiểm tra sự tương ứng giữa việc sử dụng hàm với khai báo của chúng"
        },
        {
          "id": "d",
          "text": "Phân chia chương trình thành các khối cơ bản"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "ck20241-q02",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 13,
      "level": 2,
      "dedupKey": "tại sao lại tối ưu mã trên mã trung gian|vì chương trình tối ưu chạy trên mã trun|vì không thể sử dụng thông tin tối ưu kh|vì không thể tối ưu mã nguồn|vì mã trung gian không phụ thuộc máy",
      "stem": "Tại sao lại tối ưu mã trên mã trung gian?",
      "explanation": "Mã trung gian không phụ thuộc kiến trúc máy đích nên bộ tối ưu mã trung gian có thể tái sử dụng cho nhiều máy đích khác nhau.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 1",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Vì mã trung gian không phụ thuộc máy"
        },
        {
          "id": "b",
          "text": "Vì chương trình tối ưu chạy trên mã trung gian nhanh hơn mã đích"
        },
        {
          "id": "c",
          "text": "Vì không thể sử dụng thông tin tối ưu khi phân tích dòng dữ liệu"
        },
        {
          "id": "d",
          "text": "Vì không thể tối ưu mã nguồn"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "ck20241-q03",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 10,
      "level": 2,
      "dedupKey": "đâu là một phần không thể thiếu trong bộ phân tích ngữ nghĩa|bảng ký hiệu|bộ kiểm tra kiểu|lex|yacc",
      "stem": "Đâu là một phần không thể thiếu trong bộ phân tích ngữ nghĩa?",
      "explanation": "Bộ kiểm tra kiểu (type checker) là thành phần lõi không thể thiếu của bộ phân tích ngữ nghĩa (Lex là bộ sinh phân tích từ vựng, Yacc là bộ sinh phân tích cú pháp; Bảng ký hiệu là cấu trúc dữ liệu dùng chung cho nhiều pha).",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 1",
      "note": "Một số tài liệu chọn Bảng ký hiệu (c), nhưng xét thành phần trực thuộc bộ phân tích ngữ nghĩa thì Bộ kiểm tra kiểu (d) là đáp án chuẩn.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Yacc"
        },
        {
          "id": "b",
          "text": "Lex"
        },
        {
          "id": "c",
          "text": "Bảng ký hiệu"
        },
        {
          "id": "d",
          "text": "Bộ kiểm tra kiểu"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "ck20241-q04",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 13,
      "level": 1,
      "dedupKey": "việc kiểm tra sự tương ứng về kiểu giữa biến điều khiển chu trình và các biểu thức giới hạn trong lệ|phân tích cú pháp|phân tích ngữ nghĩa|phân tích từ vựng|sinh mã đích",
      "stem": "Việc kiểm tra sự tương ứng về kiểu giữa biến điều khiển chu trình và các biểu thức giới hạn trong lệnh for của KPL được thực hiện trong pha nào?",
      "explanation": "Kiểm tra sự tương thích kiểu giữa biến vòng lặp `for` và hai biểu thức giới hạn là nhiệm vụ của pha phân tích ngữ nghĩa.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 1",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Phân tích từ vựng"
        },
        {
          "id": "b",
          "text": "Sinh mã đích"
        },
        {
          "id": "c",
          "text": "Phân tích cú pháp"
        },
        {
          "id": "d",
          "text": "Phân tích ngữ nghĩa"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "ck20241-q05",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 13,
      "level": 4,
      "dedupKey": "dãy lệnh mã đích la 0 4 lv 0 4 lc 1 ad st là của lệnh nào trong chương trình dưới đây pascal program|i 1|i 5|i i 1|if i 1 5 then i 1",
      "stem": "Dãy lệnh mã đích `LA 0,4; LV 0,4; LC 1; AD; ST` là của lệnh nào trong chương trình dưới đây\n```pascal\nProgram Example1;\nVar i:integer;\nBegin\n  i:=5;\n  i:=i+1;\n  if i+1=5 then i:=1;\nEnd.\n```",
      "explanation": "`LA 0,4` đẩy địa chỉ của `i`, `LV 0,4` đẩy giá trị của `i`, `LC 1` đẩy hằng 1, `AD` cộng thành `i+1`, `ST` lưu kết quả vào địa chỉ `i` → tương ứng `i:=i+1`.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 1–2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "`i:=1`"
        },
        {
          "id": "b",
          "text": "`if i+1=5 then i:=1`"
        },
        {
          "id": "c",
          "text": "`i:=i+1`"
        },
        {
          "id": "d",
          "text": "`i:=5`"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "ck20241-q06",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 12,
      "level": 2,
      "dedupKey": "việc loại bỏ mã chết trong tối ưu mã trung gian nhằm mục đích|loại bỏ các hàm không liên quan đến chươ|loại bỏ các module chương trình sau khi |loại bỏ các đoạn mã không bao giờ được t|loại bỏ tất cả các nhãn",
      "stem": "Việc loại bỏ mã chết trong tối ưu mã trung gian nhằm mục đích",
      "explanation": "Loại bỏ mã chết (dead code elimination) xóa các đoạn mã không bao giờ được thực thi hoặc các phép gán mà giá trị biến không bao giờ được dùng lại.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Loại bỏ tất cả các nhãn"
        },
        {
          "id": "b",
          "text": "Loại bỏ các đoạn mã không bao giờ được thực hiện hoặc liên quan đến các biến chỉ sử dụng 1 lần"
        },
        {
          "id": "c",
          "text": "Loại bỏ các module chương trình sau khi thực hiện nó"
        },
        {
          "id": "d",
          "text": "Loại bỏ các hàm không liên quan đến chương trình"
        }
      ],
      "answer": [
        "b"
      ],
      "fixedOrder": true
    },
    {
      "id": "ck20241-q07",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 13,
      "level": 1,
      "dedupKey": "trong bản hoạt động activation record được cấp phát khi 1 chương trình con được gọi không chứa giá t|dll|ra|rv|sl",
      "stem": "Trong bản hoạt động (activation record) được cấp phát khi 1 chương trình con được gọi, không chứa giá trị nào dưới đây?",
      "explanation": "4 ô đầu tiên của bản ghi hoạt động trong máy ngăn xếp KPL là `RV` (Return Value), `DL` (Dynamic Link), `RA` (Return Address), `SL` (Static Link); không có `DLL`.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "RV"
        },
        {
          "id": "b",
          "text": "RA"
        },
        {
          "id": "c",
          "text": "DLL"
        },
        {
          "id": "d",
          "text": "SL"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "ck20241-q08",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 12,
      "level": 2,
      "dedupKey": "khẳng định nào dưới đây là sai|khối cơ sở là dãy các lệnh mà điều khiển|phân tích quá trình sống của biến có thể|thay thế x 4 5 bởi x 20 là ví dụ của việ|việc phân tích biểu thức có thể được sử ",
      "stem": "Khẳng định nào dưới đây là sai?",
      "explanation": "Thay `x=4*5` bằng `x=20` là kỹ thuật tính giá trị hằng (constant folding), không phải loại bỏ biểu thức con chung.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Phân tích quá trình sống của biến có thể dùng trong loại bỏ mã chết"
        },
        {
          "id": "b",
          "text": "Thay thế x=4*5 bởi x=20 là ví dụ của việc loại bỏ biểu thức con chung"
        },
        {
          "id": "c",
          "text": "Việc phân tích biểu thức có thể được sử dụng trong chiến lược loại bỏ biểu thức con chung"
        },
        {
          "id": "d",
          "text": "Khối cơ sở là dãy các lệnh mà điều khiển đi vào lệnh đầu và đi ra ở lệnh cuối"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "ck20241-q09",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 10,
      "level": 3,
      "dedupKey": "cho lệnh kpl a 1 nếu thay dấu chấm phẩy bằng dấu chấm thì lỗi nào sẽ xảy ra|lỗi cú pháp|lỗi ngữ nghĩa|lỗi trong quá trình sinh mã|lỗi từ vựng",
      "stem": "Cho lệnh KPL a:=1; Nếu thay dấu chấm phẩy bằng dấu chấm thì lỗi nào sẽ xảy ra?",
      "explanation": "Dấu chấm `.` là từ tố hợp lệ (`SB_PERIOD`) của KPL, nên lỗi xảy ra ở pha phân tích cú pháp.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Lỗi ngữ nghĩa"
        },
        {
          "id": "b",
          "text": "Lỗi từ vựng"
        },
        {
          "id": "c",
          "text": "Lỗi trong quá trình sinh mã"
        },
        {
          "id": "d",
          "text": "Lỗi cú pháp"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "ck20241-q10",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 6,
      "level": 1,
      "dedupKey": "kết quả của bộ phân tích cú pháp top down quay lui là|nghịch đảo của phân tích phải|nghịch đảo của phân tích trái|phân tích phải|phân tích trái",
      "stem": "Kết quả của bộ phân tích cú pháp top down quay lui là?",
      "explanation": "Phân tích cú pháp từ trên xuống (top-down) luôn tạo ra dãy số hiệu sản xuất theo suy dẫn trái (phân tích trái).",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Nghịch đảo của phân tích phải"
        },
        {
          "id": "b",
          "text": "Nghịch đảo của phân tích trái"
        },
        {
          "id": "c",
          "text": "Phân tích phải"
        },
        {
          "id": "d",
          "text": "Phân tích trái"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "ck20241-q11",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 12,
      "level": 1,
      "dedupKey": "việc xác định các biểu thức con chung và thay thế trong thời gian dịch thay vì tính toán vào thời gi|phân tích dòng điều khiển|tính giá trị hằng|tối ưu cục bộ|tối ưu trong khối cơ bản",
      "stem": "Việc xác định các biểu thức con chung và thay thế trong thời gian dịch thay vì tính toán vào thời gian thực hiện được làm trong giai đoạn?",
      "explanation": "Loại biểu thức con chung là kỹ thuật tối ưu trong khối cơ bản (slide Bài 12 tr.12): biểu thức đã tính trong khối thì dùng lại kết quả, không tính lại.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 2–3",
      "note": "File gốc không có đáp án; chọn C theo đáp án gốc của câu trùng ở Tổng hợp Đề 3 câu 23. Đề diễn đạt chưa chặt: vế 'thay thế trong thời gian dịch' lại mô tả tính giá trị hằng (phương án B).",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Tối ưu cục bộ"
        },
        {
          "id": "b",
          "text": "Tính giá trị hằng"
        },
        {
          "id": "c",
          "text": "Tối ưu trong khối cơ bản"
        },
        {
          "id": "d",
          "text": "Phân tích dòng điều khiển"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "c"
      ]
    },
    {
      "id": "ck20241-q12",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 7,
      "level": 1,
      "dedupKey": "khẳng định nào sau đây là đúng|first|follow s với s là ký hiệu đầu chứa|nếu a w là một sản xuất thì first a chứa|tất cả khẳng định trên đều đúng",
      "stem": "Khẳng định nào sau đây là đúng?",
      "explanation": "Cả 3 tính chất về tập FIRST và FOLLOW ở a, b, c đều đúng theo định nghĩa chuẩn.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 3",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "FIRST(ε) = { ε}"
        },
        {
          "id": "b",
          "text": "FOLLOW(S) với S là ký hiệu đầu chứa $"
        },
        {
          "id": "c",
          "text": "Nếu A -> w là một sản xuất thì FIRST(A) chứa FIRST(w)"
        },
        {
          "id": "d",
          "text": "Tất cả khẳng định trên đều đúng"
        }
      ],
      "answer": [
        "d"
      ],
      "fixedOrder": true
    },
    {
      "id": "ck20241-q13",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 13,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là một nguyên tắc mà mọi compiler phải tuân thủ|compiler không được sử dụng giải thuật c|compiler phải giữ nguyên ý nghĩa của chư|compiler phải sinh được mã đích hiệu quả|compiler phải đưa ra mọi lỗi về kiểu của",
      "stem": "Khẳng định nào dưới đây là một nguyên tắc mà mọi compiler phải tuân thủ?",
      "explanation": "Nguyên tắc bắt buộc của mọi trình biên dịch là bảo toàn ngữ nghĩa (ý nghĩa) của chương trình nguồn sau khi dịch sang chương trình đích.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 3",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Compiler phải đưa ra mọi lỗi về kiểu của chương trình nguồn"
        },
        {
          "id": "b",
          "text": "Compiler không được sử dụng giải thuật có độ phức tạp lớn hơn đa thức"
        },
        {
          "id": "c",
          "text": "Compiler phải sinh được mã đích hiệu quả hơn mã đích được sinh bằng tay"
        },
        {
          "id": "d",
          "text": "Compiler phải giữ nguyên ý nghĩa của chương trình sau khi dịch"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "ck20241-q14",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 12,
      "level": 4,
      "dedupKey": "đoạn mã sau đây gồm bao nhiêu khối cơ sở goto l2 l1 x x 1 l2 x x 1 l3 x x 1 if x 1 then goto l1 if x|1|7|8|9",
      "stem": "Đoạn mã sau đây gồm bao nhiêu khối cơ sở?\n```\ngoto L2\nL1: x:=x+1\nL2: x:=x+1\nL3: x:=x+1\nif x=1 then goto L1\nif x=2 then goto L3\nif x=3 then goto L5\nL4: x:=x+1\nL5: x:=x+1\nif x=4 then goto L4\n```",
      "explanation": "Các lệnh đầu khối (leader): (1) `goto L2`, (2) `L1: x:=x+1`, (3) `L2: x:=x+1`, (4) `L3: x:=x+1`, (6) `if x=2 then goto L3`, (7) `if x=3 then goto L5`, (8) `L4: x:=x+1`, (9) `L5: x:=x+1`. Tổng cộng có 8 khối cơ sở.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 3",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "7"
        },
        {
          "id": "b",
          "text": "9"
        },
        {
          "id": "c",
          "text": "1"
        },
        {
          "id": "d",
          "text": "8"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "ck20241-q15",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 13,
      "level": 1,
      "dedupKey": "lệnh duy nhất được sinh ra cho lệnh gán sau khi đã sinh mã cho biến hoặc hàm ở vế trái và biểu thức |fj q với q là nhãn của lệnh tiếp theo|hl|st|wln",
      "stem": "Lệnh duy nhất được sinh ra cho lệnh gán sau khi đã sinh mã cho biến hoặc hàm ở vế trái (và biểu thức ở vế phải) là:",
      "explanation": "Sau khi đẩy địa chỉ vế trái và giá trị biểu thức vế phải lên stack, lệnh gán chỉ sinh thêm duy nhất lệnh `ST` (Store).",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 3–4",
      "note": "Trong PDF gốc, cuối trang 3 bị cắt mất phần cuối câu hỏi ở chữ 'ở v'.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "FJ q, với q là nhãn của lệnh tiếp theo"
        },
        {
          "id": "b",
          "text": "ST"
        },
        {
          "id": "c",
          "text": "WLN"
        },
        {
          "id": "d",
          "text": "HL"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "ck20241-q16",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 10,
      "level": 2,
      "dedupKey": "thao tác nào dưới đây không có trong giai đoạn biên dịch|chuyển mã nguồn thành mã của ngôn ngữ ba|kiểm tra sự tương ứng về kiểu|phân phối bộ nhớ vật lý|quản lý bảng ký hiệu",
      "stem": "Thao tác nào dưới đây không có trong giai đoạn biên dịch?",
      "explanation": "Phân phối bộ nhớ vật lý do hệ điều hành / bộ nạp (loader) thực hiện ở thời điểm chạy, không có trong giai đoạn biên dịch.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 4",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Chuyển mã nguồn thành mã của ngôn ngữ ba địa chỉ"
        },
        {
          "id": "b",
          "text": "Phân phối bộ nhớ vật lý"
        },
        {
          "id": "c",
          "text": "Quản lý bảng ký hiệu"
        },
        {
          "id": "d",
          "text": "Kiểm tra sự tương ứng về kiểu"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "ck20241-q17",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 12,
      "level": 1,
      "dedupKey": "kỹ thuật tối ưu có thể ứng dụng cho vòng lặp là|chuyển các tính toán bất biến trong vòng|thay thế một toán tử bằng toán tử có chi|tính giá trị hằng|tất cả các kỹ thuật được nói đến trong c",
      "stem": "Kỹ thuật tối ưu có thể ứng dụng cho vòng lặp là?",
      "explanation": "Tối ưu vòng lặp có thể áp dụng cả tính giá trị hằng, di chuyển mã bất biến (code motion) và giảm độ phức tạp phép toán (strength reduction).",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 4",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Tính giá trị hằng"
        },
        {
          "id": "b",
          "text": "Chuyển các tính toán bất biến trong vòng lặp ra ngoài vòng lặp"
        },
        {
          "id": "c",
          "text": "Tất cả các kỹ thuật được nói đến trong câu hỏi"
        },
        {
          "id": "d",
          "text": "Thay thế một toán tử bằng toán tử có chi phí tính toán nhỏ hơn"
        }
      ],
      "answer": [
        "c"
      ],
      "fixedOrder": true
    },
    {
      "id": "ck20241-q18",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 7,
      "level": 2,
      "dedupKey": "khẳng định nào sau đây là không đúng|first|follow s với s là ký hiệu đầu chứa|nếu a w là một sản xuất thì first a chứa|nếu có sản xuất a bc thì first a first b",
      "stem": "Khẳng định nào sau đây là không đúng?",
      "explanation": "Sai ở c vì: (1) A có thể còn nhiều sản xuất khác nên không thể kết luận dấu `=`, và (2) nếu `B ⇒* ε` thì `FIRST(A)` còn chứa cả `FIRST(C)`.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 4",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "FIRST(ε) = { ε}"
        },
        {
          "id": "b",
          "text": "FOLLOW(S) với S là ký hiệu đầu chứa $"
        },
        {
          "id": "c",
          "text": "Nếu có sản xuất A->BC thì FIRST(A) = FIRST(B)"
        },
        {
          "id": "d",
          "text": "Nếu A -> w là một sản xuất thì FIRST(A) chứa FIRST(w)"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "c"
      ]
    },
    {
      "id": "ck20241-q19",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 12,
      "level": 1,
      "dedupKey": "trong tối ưu mã giảm chi phí tính toán nghĩa là|loại bỏ các biểu thức con chung|thay thế một phép toán có chi phí cao bằ|thay thế tính toán trong thời gian thực |đưa những tính toán bất biến ra ngoài vò",
      "stem": "Trong tối ưu mã, giảm chi phí tính toán nghĩa là:",
      "explanation": "Giảm chi phí tính toán (reduction in strength) là thay phép toán đắt (như nhân, lũy thừa) bằng phép toán rẻ hơn (như cộng, dịch bit).",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 4",
      "note": "Trong PDF gốc, phương án a bị cắt ở cuối câu ('bằng tính toán trong').",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Thay thế tính toán trong thời gian thực hiện bằng tính toán trong thời gian dịch"
        },
        {
          "id": "b",
          "text": "Loại bỏ các biểu thức con chung"
        },
        {
          "id": "c",
          "text": "Thay thế một phép toán có chi phí cao bằng phép toán khác có chi phí thấp hơn"
        },
        {
          "id": "d",
          "text": "Đưa những tính toán bất biến ra ngoài vòng lặp"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "c"
      ]
    },
    {
      "id": "ck20241-q20",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 10,
      "level": 1,
      "dedupKey": "trong một compiler nơi chứa thông tin về các biến và các thuộc tính của chúng là|bảng ký hiệu|bảng phân tích cú pháp|cây phân tích cú pháp có chú giải|stack ngữ nghĩa",
      "stem": "Trong một compiler, nơi chứa thông tin về các biến và các thuộc tính của chúng là:",
      "explanation": "Bảng ký hiệu (Symbol Table) lưu tên và thuộc tính của tất cả các biến và định danh.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 4",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Stack ngữ nghĩa"
        },
        {
          "id": "b",
          "text": "Bảng ký hiệu"
        },
        {
          "id": "c",
          "text": "Cây phân tích cú pháp có chú giải"
        },
        {
          "id": "d",
          "text": "Bảng phân tích cú pháp"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "ck20241-q21",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 11,
      "level": 1,
      "dedupKey": "mã nào dưới đây có thể là mã trung gian|các lựa chọn đều đúng|cây nhị phân|ký pháp balan sau hậu tố|mã assembly",
      "stem": "Mã nào dưới đây có thể là mã trung gian?",
      "explanation": "Slide Bài 11 (tr.4) nêu ba dạng ngôn ngữ trung gian: cây cú pháp, ký pháp Ba Lan sau (hậu tố) và mã ba địa chỉ. Trong các phương án chỉ có ký pháp hậu tố nằm trong danh sách này; mã Assembly phụ thuộc máy, còn cây nhị phân nói chung không phải là cây cú pháp.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 4–5",
      "note": "File gốc không có đáp án; chọn D theo đáp án gốc của câu tương tự ở Tổng hợp Đề 1 câu 18. Đề hỏi 'có thể là' nên vẫn có cách hiểu rộng hơn, chọn C.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Cây nhị phân"
        },
        {
          "id": "b",
          "text": "Mã Assembly"
        },
        {
          "id": "c",
          "text": "Các lựa chọn đều đúng"
        },
        {
          "id": "d",
          "text": "Ký pháp Balan sau (hậu tố)"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "ck20241-q22",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 11,
      "level": 4,
      "dedupKey": "trong một ngôn ngữ lập trình với chỉ số mảng được đánh từ 0 khi truy cập phần tử x i j k đoạn mã dướ|char x 32 16 2|char x 4 32 8|int x 32 32 8|int x 4 1024 32",
      "stem": "Trong một ngôn ngữ lập trình với chỉ số mảng được đánh từ 0, khi truy cập phần tử `X[i][j][k]` đoạn mã dưới đây được sinh ra bởi compiler. Giả sử không gian nhớ cho kiểu integer là 32 bits (4 bytes) và char là 8 bits (1 byte):\n```\nt0=i*1024\nt1=j*32\nt2=k*4\nt3=t1+t0\nt4=t3+t2\nt5=X[t4]\n```",
      "explanation": "`k*4` ⇒ mỗi phần tử 4 bytes (`int`). `j*32 = j*(8*4)` ⇒ chiều thứ 3 có 8 phần tử. `i*1024 = i*(32*8*4)` ⇒ chiều thứ 2 có 32 phần tử. Khớp với `int X[32][32][8]`.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 5",
      "note": "Trong PDF gốc có dấu `..` và `…` do bị lược mất vài từ ở câu dẫn.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "`int X[32][32][8]`"
        },
        {
          "id": "b",
          "text": "`char X[32][16][2]`"
        },
        {
          "id": "c",
          "text": "`char X[4][32][8]`"
        },
        {
          "id": "d",
          "text": "`int X[4][1024][32]`"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "ck20241-q23",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 10,
      "level": 3,
      "dedupKey": "xét chương trình kpl sau pascal program a function f x integer integer begin return x x end begin ca|chỉ lỗi cú pháp|chỉ lỗi từ vựng|cả lỗi từ vựng và lỗi cú pháp|không có lỗi",
      "stem": "Xét chương trình KPL sau:\n```pascal\nprogram a;\nfunction f(x:integer):integer;\nbegin\n  return x*x;\nend.\nbegin\n  call WriteI(f(5));\nend.\n```\nChương trình gặp:",
      "explanation": "Mọi ký tự/từ tố đều hợp lệ về từ vựng (`return` được quét thành `TK_IDENT`). Tuy nhiên KPL không có lệnh `return` (phải viết `f := x*x;`) và kết thúc hàm phải là `end;` chứ không phải `end.`, nên chương trình chỉ gặp lỗi cú pháp.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 5",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Chỉ lỗi từ vựng"
        },
        {
          "id": "b",
          "text": "Cả lỗi từ vựng và lỗi cú pháp"
        },
        {
          "id": "c",
          "text": "Không có lỗi"
        },
        {
          "id": "d",
          "text": "Chỉ lỗi cú pháp"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "ck20241-q24",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 5,
      "level": 1,
      "dedupKey": "bộ phân tích từ vựng của ngôn ngữ c được xây dựng trên mô hình|máy turing|ôtômat hữu hạn|ôtômat tuyến tính giới nội|ôtômat đẩy xuống",
      "stem": "Bộ phân tích từ vựng của ngôn ngữ C được xây dựng trên mô hình:",
      "explanation": "Bộ phân tích từ vựng nhận dạng các từ tố thuộc ngôn ngữ chính quy, được xây dựng dựa trên ôtômat hữu hạn (Finite Automaton).",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 6",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Ôtômat hữu hạn"
        },
        {
          "id": "b",
          "text": "Ôtômat đẩy xuống"
        },
        {
          "id": "c",
          "text": "Máy Turing"
        },
        {
          "id": "d",
          "text": "Ôtômat tuyến tính giới nội"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "ck20241-q25",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 11,
      "level": 3,
      "dedupKey": "đoạn mã trung gian nào dưới đây được sinh từ mã nguồn a d c d b c|t1 b c t2 a t1 t3 d c t4 d t3 t5 t2 t4|t1 d b t2 a t1 t3 b c t4 d t3 t5 t2 t4|t1 d c t2 a t1 t3 b c t4 d t3 t5 t2 t4|t1 d c t2 a t1 t3 b c t4 d t3 t5 t3 t4",
      "stem": "Đoạn mã trung gian nào dưới đây được sinh từ mã nguồn `(a+d*c)-(d/(b*c))`",
      "explanation": "Nhánh trái: `t1 = d*c`, `t2 = a+t1`. Nhánh phải: `t3 = b*c`, `t4 = d/t3`. Hiệu hai nhánh: `t5 = t2-t4`.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 6",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "`t1=d*c; t2=a+t1; t3=b*c; t4=d/t3; t5=t3-t4`"
        },
        {
          "id": "b",
          "text": "`t1=d*b; t2=a+t1; t3=b*c; t4=d/t3; t5=t2-t4`"
        },
        {
          "id": "c",
          "text": "`t1=d*c; t2=a+t1; t3=b*c; t4=d/t3; t5=t2-t4`"
        },
        {
          "id": "d",
          "text": "`t1=b*c; t2=a+t1; t3=d*c; t4=d/t3; t5=t2-t4`"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "ck20241-q26",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 9,
      "level": 1,
      "dedupKey": "mỗi sơ đồ cú pháp được xây dựng cho một|ký hiệu của văn phạm|ký hiệu không kết thúc|ký hiệu kết thúc|sản xuất",
      "stem": "Mỗi sơ đồ cú pháp được xây dựng cho một:",
      "explanation": "Mỗi sơ đồ cú pháp (syntax diagram) biểu diễn các luật sinh của một ký hiệu không kết thúc.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 6",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Ký hiệu không kết thúc"
        },
        {
          "id": "b",
          "text": "Ký hiệu của văn phạm"
        },
        {
          "id": "c",
          "text": "Ký hiệu kết thúc"
        },
        {
          "id": "d",
          "text": "Sản xuất"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "ck20241-q27",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 11,
      "level": 3,
      "dedupKey": "trong các lệnh dưới đây lệnh nào viết bằng mã ba địa chỉ|a t 1 b|t 1 x 2|t i 1 2|t i x",
      "stem": "Trong các lệnh dưới đây, lệnh nào viết bằng mã ba địa chỉ?",
      "explanation": "Lệnh gán chỉ số chuẩn của mã 3 địa chỉ có dạng `x[i] := y` hoặc `x := y[i]`, tối đa 3 địa chỉ; chỉ có `t[i]:=x` đúng chuẩn.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 6",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "`t[1]:=x[2]`"
        },
        {
          "id": "b",
          "text": "`t[i]:=x`"
        },
        {
          "id": "c",
          "text": "`a:=t[1]+b`"
        },
        {
          "id": "d",
          "text": "`t[i]:=1+2`"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "ck20241-q28",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 3,
      "level": 1,
      "dedupKey": "loại văn phạm phi ngữ cảnh nào cho nhiều cây phân tích cú pháp cho một xâu đưa vào|văn phạm nhập nhằng|văn phạm đơn nghĩa|văn phạm đệ quy phải|văn phạm đệ quy trái",
      "stem": "Loại văn phạm phi ngữ cảnh nào cho nhiều cây phân tích cú pháp cho một xâu đưa vào?",
      "explanation": "Theo định nghĩa, văn phạm nhập nhằng (ambiguous grammar) là văn phạm tồn tại ít nhất một xâu có từ 2 cây phân tích cú pháp khác nhau trở lên.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 6",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Văn phạm đơn nghĩa"
        },
        {
          "id": "b",
          "text": "Văn phạm nhập nhằng"
        },
        {
          "id": "c",
          "text": "Văn phạm đệ quy phải"
        },
        {
          "id": "d",
          "text": "Văn phạm đệ quy trái"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "ck20241-q29",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 5,
      "level": 1,
      "dedupKey": "khi nào compiler xem xét đến các ký tự được phép sử dụng trong một định danh ngôn ngữ|khi bị cắt trong pdf gốc|khi phân tích cú pháp|khi phân tích dạng dữ liệu|khi phân tích từ vựng",
      "stem": "Khi nào compiler xem xét đến các ký tự được phép sử dụng trong một [định danh / ngôn ngữ]?",
      "explanation": "Việc đọc từng ký tự và kiểm tra các ký tự hợp lệ của ngôn ngữ được thực hiện ở pha phân tích từ vựng.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 6",
      "note": "Trong PDF gốc, câu hỏi bị cắt ở '..' và phương án c bị cắt chỉ còn chữ 'Khi'.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Khi phân tích cú pháp"
        },
        {
          "id": "b",
          "text": "Khi phân tích dạng dữ liệu"
        },
        {
          "id": "c",
          "text": "Khi [bị cắt trong PDF gốc]"
        },
        {
          "id": "d",
          "text": "Khi phân tích từ vựng"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "ck20241-q30",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 7,
      "level": 4,
      "dedupKey": "cho văn phạm s abcd a cda a b bc b c a d ac tập follow a là||a|a b|b",
      "stem": "Cho văn phạm\n```\nS -> ABCD\nA -> CDA | a | ε\nB -> BC | b\nC -> A\nD -> AC\n```\nTập FOLLOW(A) là:",
      "explanation": "Từ `S -> ABCD` có `FIRST(B) = {b} ⊆ FOLLOW(A)`. Vì `C -> A`, `FOLLOW(C) ⊆ FOLLOW(A)`. Từ `S -> ABCD` với `D -> AC ⇒* ε` và `FIRST(D) = {a, ε}` suy ra `a, $ ∈ FOLLOW(C) ⊆ FOLLOW(A)`. Vậy `FOLLOW(A) = {a, b, $}`.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 6–7",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "`{b,$}`"
        },
        {
          "id": "b",
          "text": "`{$}`"
        },
        {
          "id": "c",
          "text": "`{a,$}`"
        },
        {
          "id": "d",
          "text": "`{a,b,$}`"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "ck20241-q31",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 6,
      "level": 1,
      "dedupKey": "đâu là tên của một bộ sinh phân tích cú pháp|bison|compiler compiler|flex|yacht",
      "stem": "Đâu là tên của một bộ sinh phân tích cú pháp?",
      "explanation": "Bison (bản GNU của Yacc) là bộ sinh phân tích cú pháp; Flex là bộ sinh phân tích từ vựng.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 7",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "YACHT"
        },
        {
          "id": "b",
          "text": "Flex"
        },
        {
          "id": "c",
          "text": "Bison"
        },
        {
          "id": "d",
          "text": "Compiler - compiler"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "ck20241-q32",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 8,
      "level": 2,
      "dedupKey": "điều kiện nào dưới đây là bắt buộc đối với một văn phạm có thể phân tích cú pháp theo phương pháp tr|văn phạm không đơn nghĩa|văn phạm ll k|văn phạm lr k|văn phạm tuyến tính trái",
      "stem": "Điều kiện nào dưới đây là bắt buộc đối với một văn phạm có thể phân tích cú pháp theo phương pháp trên xuống tiền định",
      "explanation": "Phân tích cú pháp từ trên xuống tiền định (predictive top-down) với k ký hiệu nhìn trước đòi hỏi văn phạm phải là LL(k).",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 7",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Văn phạm không đơn nghĩa"
        },
        {
          "id": "b",
          "text": "Văn phạm tuyến tính trái"
        },
        {
          "id": "c",
          "text": "Văn phạm LL(k)"
        },
        {
          "id": "d",
          "text": "Văn phạm LR(k)"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "ck20241-q33",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 5,
      "level": 2,
      "dedupKey": "công cụ nào dưới đây thích hợp nhất để mô tả các từ tố của một ngôn ngữ lập trình|biểu thức chính quy|bộ phân tích từ vựng|văn phạm chính quy|ôtômat hữu hạn",
      "stem": "Công cụ nào dưới đây thích hợp nhất để mô tả các từ tố của một ngôn ngữ lập trình?",
      "explanation": "Biểu thức chính quy (Regular Expression) là công cụ ngắn gọn và thích hợp nhất để mô tả mẫu từ tố.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 7",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Văn phạm chính quy"
        },
        {
          "id": "b",
          "text": "Bộ phân tích từ vựng"
        },
        {
          "id": "c",
          "text": "Biểu thức chính quy"
        },
        {
          "id": "d",
          "text": "Ôtômat hữu hạn"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "ck20241-q34",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 10,
      "level": 2,
      "dedupKey": "thông tin nào dưới đây không được lưu trữ trong bảng ký hiệu của một phạm vi ứng với chương trình co|những hàm và thủ tục có thể sử dụng mà k|thông tin về kiểu|tên của biến|địa chỉ bộ nhớ được phân phối",
      "stem": "Thông tin nào dưới đây không được lưu trữ trong bảng ký hiệu của một phạm vi ứng với chương trình con?",
      "explanation": "Các hàm và thủ tục chuẩn (không cần khai báo) được lưu ở phạm vi toàn cục (`globalObjectList`), không lưu lặp lại trong bảng ký hiệu của từng chương trình con.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 7",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Thông tin về kiểu"
        },
        {
          "id": "b",
          "text": "Tên của biến"
        },
        {
          "id": "c",
          "text": "Địa chỉ bộ nhớ được phân phối"
        },
        {
          "id": "d",
          "text": "Những hàm và thủ tục có thể sử dụng mà không cần khai báo"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "ck20241-q35",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 10,
      "level": 1,
      "dedupKey": "thuộc tính tổng hợp được tính trên cây cú pháp có chú giải theo hướng|thứ tự bất kỳ|từ dưới lên|từ trên xuống|từ trên xuống hoặc từ các nút cùng cấp",
      "stem": "Thuộc tính tổng hợp được tính trên cây cú pháp có chú giải theo hướng",
      "explanation": "Thuộc tính tổng hợp (synthesized attribute) của một nút được tính từ thuộc tính của các nút con (và chính nó), tức là theo hướng từ dưới lên.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 8",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Từ trên xuống"
        },
        {
          "id": "b",
          "text": "Từ dưới lên"
        },
        {
          "id": "c",
          "text": "Thứ tự bất kỳ"
        },
        {
          "id": "d",
          "text": "Từ trên xuống hoặc từ các nút cùng cấp"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "ck20241-q36",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 3,
      "level": 1,
      "dedupKey": "một văn phạm là vô nghĩa nếu|tập ký hiệu kết thúc và tập ký hiệu khôn|tồn tại vế phải của một sản xuất không c|tồn tại vế trái của một sản xuất là ký h|tồn tại vế trái của sản xuất chứa nhiều ",
      "stem": "Một văn phạm là vô nghĩa nếu",
      "explanation": "Theo định nghĩa văn phạm G = (N, T, P, S), điều kiện bắt buộc là `N ∩ T = ∅`. Nếu N và T có ký hiệu chung thì văn phạm vô nghĩa.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 8",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "tập ký hiệu kết thúc và tập ký hiệu không kết thúc có chứa ký hiệu chung"
        },
        {
          "id": "b",
          "text": "tồn tại vế trái của sản xuất chứa nhiều hơn 1 ký hiệu"
        },
        {
          "id": "c",
          "text": "tồn tại vế trái của một sản xuất là ký hiệu kết thúc"
        },
        {
          "id": "d",
          "text": "tồn tại vế phải của một sản xuất không chứa ký hiệu kết thúc"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "ck20241-q37",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 7,
      "level": 1,
      "dedupKey": "trong stack của bộ phân tích cú pháp tiền định có thể chứa|mọi ký hiệu của văn phạm|tập ký hiệu không kết thúc|tập ký hiệu kết thúc|tập sản xuất",
      "stem": "Trong stack của bộ phân tích cú pháp tiền định có thể chứa",
      "explanation": "Stack của bộ phân tích cú pháp LL(1) tiền định chứa cả ký hiệu kết thúc và ký hiệu không kết thúc (cùng `$`), tức mọi ký hiệu của văn phạm.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 8",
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
      "id": "ck20241-q38",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 8,
      "level": 3,
      "dedupKey": "trong các văn phạm sau văn phạm nào là ll k|s 00s s s1 s 1|s 1s0 s|s aa a bd b b b d d d|s aaa a aaa a a",
      "stem": "Trong các văn phạm sau, văn phạm nào là LL(k)?",
      "explanation": "Cả A và B đều là LL(1), nên là LL(k) với k=1. Ở A: `FIRST(B)={b,ε}` với `FOLLOW(B)={d,a}` và `FIRST(D)={d,ε}` với `FOLLOW(D)={a}` đều rời nhau. Ở B: `FIRST(1S0)={1}` rời với `FOLLOW(S)={0,$}`. C và D đều đệ quy trái nên không là LL(k).",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 8",
      "note": "File gốc không có đáp án; đáp án suy luận, đã kiểm bằng script. Câu trùng ở Bộ 1 câu 8 (Cô Hương & Thầy Hải) cũng chọn A và B; Tổng hợp Đề 2 câu 8 chỉ ghi B.",
      "type": "multi",
      "partial": true,
      "options": [
        {
          "id": "a",
          "text": "`S → Aa, A → BD, B → b, B → ε, D → d, D → ε`"
        },
        {
          "id": "b",
          "text": "`S → 1S0, S → ε`"
        },
        {
          "id": "c",
          "text": "`S → AaA, A → AaA, A → a`"
        },
        {
          "id": "d",
          "text": "`S → 00S, S → S1, S → 1`"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "a",
        "b"
      ]
    },
    {
      "id": "ck20241-q39",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 9,
      "level": 1,
      "dedupKey": "đâu là kỹ thuật để lệnh if trong kpl có thể phân tích cú pháp bằng phương pháp đệ quy trên xuống|nhân tử|nhân tử ngược|nhân tử phải|nhân tử trái",
      "stem": "Đâu là kỹ thuật để lệnh if trong KPL có thể phân tích cú pháp bằng phương pháp đệ quy trên xuống",
      "explanation": "Kỹ thuật nhân tử trái (left factoring) tách phần tiền tố chung `if Condition then Statement` rồi rẽ nhánh `ElseSt ::= else Statement | ε`.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 8",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Nhân tử"
        },
        {
          "id": "b",
          "text": "Nhân tử ngược"
        },
        {
          "id": "c",
          "text": "Nhân tử phải"
        },
        {
          "id": "d",
          "text": "Nhân tử trái"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "ck20241-q40",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 10,
      "level": 1,
      "dedupKey": "khẳng định nào sau đây là đúng về cây cú pháp có chú giải|mọi nút lá đều chỉ chứa các thuộc tính t|mọi nút trong đều có ít nhất một thuộc t|nó chứa tất cả các thuộc tính của tất cả|trên cây không có nút nào có thuộc tính ",
      "stem": "Khẳng định nào sau đây là đúng về cây cú pháp có chú giải",
      "explanation": "Cây cú pháp có chú giải (annotated parse tree) là cây phân tích cú pháp trong đó giá trị tất cả các thuộc tính được ghi tại mỗi nút tương ứng.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 8",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Nó chứa tất cả các thuộc tính của tất cả các nút"
        },
        {
          "id": "b",
          "text": "Trên cây không có nút nào có thuộc tính kế thừa"
        },
        {
          "id": "c",
          "text": "Mọi nút lá đều chỉ chứa các thuộc tính tổng hợp"
        },
        {
          "id": "d",
          "text": "Mọi nút trong đều có ít nhất một thuộc tính kế thừa"
        }
      ],
      "answer": [
        "a"
      ],
      "fixedOrder": true
    },
    {
      "id": "ck20241-q41",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 1,
      "level": 1,
      "dedupKey": "linker là|công cụ kết nối các module của chương tr|là công cụ để soạn thảo chương trình|là công cụ đọc mã nguồn chương trình|một dạng interpreter",
      "stem": "linker là",
      "explanation": "Linker (trình liên kết) kết nối các tệp mã đối tượng (module) và thư viện thành chương trình hoàn chỉnh.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 8",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "một dạng interpreter"
        },
        {
          "id": "b",
          "text": "công cụ kết nối các module của chương trình"
        },
        {
          "id": "c",
          "text": "là công cụ đọc mã nguồn chương trình"
        },
        {
          "id": "d",
          "text": "là công cụ để soạn thảo chương trình"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "ck20241-q42",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 10,
      "level": 3,
      "dedupKey": "cho lệnh kpl a 1 nếu a là tên của một thủ tục thì lỗi nào sẽ xảy ra|lỗi cú pháp|lỗi ngữ nghĩa|lỗi trong quá trình sinh mã|lỗi từ vựng",
      "stem": "Cho lệnh KPL `a:=1;` Nếu `a` là tên của một thủ tục thì lỗi nào sẽ xảy ra?",
      "explanation": "`a:=1;` hoàn toàn đúng từ vựng và cú pháp, nhưng vế trái lệnh gán không được là tên thủ tục (`checkDeclaredLValueIdent`) ⇒ lỗi ngữ nghĩa.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 8–9",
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
          "text": "Lỗi trong quá trình sinh mã"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "ck20241-q43",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 7,
      "level": 3,
      "dedupKey": "cho văn phạm s ab a aa b b bb c ô m b a của bảng phân tích tiền định có giá trị là|b bb|lỗi|s ab|tất cả các lựa chọn đều sai",
      "stem": "Cho văn phạm `S → AB, A → aA | b, B → bB | c`. Ô `M[B,a]` của bảng phân tích tiền định có giá trị là",
      "explanation": "`FIRST(B) = {b, c}`, không chứa `a` và `B` không suy ra `ε`, nên ô `M[B, a]` trống (báo Lỗi).",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 9",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Lỗi"
        },
        {
          "id": "b",
          "text": "`B → bB`"
        },
        {
          "id": "c",
          "text": "`S → AB`"
        },
        {
          "id": "d",
          "text": "Tất cả các lựa chọn đều sai"
        }
      ],
      "answer": [
        "a"
      ],
      "fixedOrder": true
    },
    {
      "id": "ck20241-q44",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 12,
      "level": 2,
      "dedupKey": "dạng lệnh nào trong mô tả dưới đây không thể đứng đầu một khối|lệnh là đích đến của lệnh goto có điều k|lệnh ngay sau lệnh goto không điều kiện|lệnh đầu của chu trình|lệnh đầu của chương trình con",
      "stem": "Dạng lệnh nào trong mô tả dưới đây không thể đứng đầu một khối ?",
      "explanation": "Theo quy tắc xác định leader của khối cơ sở: lệnh đầu chương trình/chương trình con (b), lệnh đích của goto (c), và lệnh ngay sau lệnh goto (d) đều là leader. 'Lệnh đầu của chu trình' không phải là tiêu chí định nghĩa leader (một chu trình được nhận diện sau khi có đồ thị dòng điều khiển).",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 9",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Lệnh đầu của chu trình."
        },
        {
          "id": "b",
          "text": "Lệnh đầu của chương trình con."
        },
        {
          "id": "c",
          "text": "Lệnh là đích đến của lệnh goto có điều kiện."
        },
        {
          "id": "d",
          "text": "Lệnh ngay sau lệnh goto không điều kiện."
        }
      ],
      "fixedOrder": true,
      "answer": [
        "a"
      ]
    },
    {
      "id": "ck20241-q45",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 8,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là đúng cho lớp ngôn ngữ ll 1|không ngôn ngữ ll 1 nào là ngôn ngữ chín|tồn tại ngôn ngữ ll 1 nằm ngoài lớp ngôn|tồn tại văn phạm ll 1 nhập nhằng|tồn tại văn phạm đệ quy trái tương đương",
      "stem": "Khẳng định nào dưới đây là đúng cho lớp ngôn ngữ LL(1)",
      "explanation": "Mọi ngôn ngữ LL(1) đều có thể biểu diễn bằng một văn phạm đệ quy trái tương đương (vd thêm đệ quy trái rồi khử ngược lại). Các câu a, b, d đều sai.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 9",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Không ngôn ngữ LL(1) nào là ngôn ngữ chính quy"
        },
        {
          "id": "b",
          "text": "Tồn tại ngôn ngữ LL(1) nằm ngoài lớp ngôn ngữ phi ngữ cảnh"
        },
        {
          "id": "c",
          "text": "Tồn tại văn phạm đệ quy trái tương đương với văn phạm LL(1)"
        },
        {
          "id": "d",
          "text": "Tồn tại văn phạm LL(1) nhập nhằng"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "c"
      ]
    },
    {
      "id": "ck20241-q46",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 7,
      "level": 1,
      "dedupKey": "khẳng định nào sau đây là đúng|first|follow s với s là ký hiệu đầu chứa|nếu a w là một sản xuất thì first a chứa|tất cả các khẳng định trên đều đúng",
      "stem": "Khẳng định nào sau đây là đúng?",
      "explanation": "Cả 3 khẳng định a, b, c đều đúng theo định nghĩa FIRST và FOLLOW.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 9",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "FIRST(ε) = {ε}"
        },
        {
          "id": "b",
          "text": "FOLLOW(S) với S là ký hiệu đầu chứa $"
        },
        {
          "id": "c",
          "text": "Nếu A → w là một sản xuất thì FIRST(A) chứa FIRST(w)"
        },
        {
          "id": "d",
          "text": "Tất cả các khẳng định trên đều đúng"
        }
      ],
      "answer": [
        "d"
      ],
      "fixedOrder": true
    },
    {
      "id": "ck20241-q47",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 13,
      "level": 1,
      "dedupKey": "lệnh nào dưới đây có mô tả s t 2 b s t 3 pc s t 4 base p b t 1 pc q với t là đỉnh stack|call|ef|ep|eq",
      "stem": "Lệnh nào dưới đây có mô tả : `s[t+2]:=b; s[t+3]:=pc; s[t+4]:=base(p); b:=t+1; pc:=q;` với `t` là đỉnh stack",
      "explanation": "Lệnh `CALL p, q` thiết lập DL (`s[t+2]:=b`), RA (`s[t+3]:=pc`), SL (`s[t+4]:=base(p)`), cập nhật thanh ghi nền `b:=t+1` và nhảy tới `pc:=q`.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 9",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "EQ"
        },
        {
          "id": "b",
          "text": "CALL"
        },
        {
          "id": "c",
          "text": "EP"
        },
        {
          "id": "d",
          "text": "EF"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "ck20241-q48",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 7,
      "level": 1,
      "dedupKey": "xử lý nào dưới đây để khử đệ quy trái|chuyển đệ quy trái thành đệ quy phải|không được thêm ký hiệu không kết thúc m|loại bỏ một số sản xuất không đệ quy trá|thêm ký hiệu kết thúc mới",
      "stem": "Xử lý nào dưới đây để khử đệ quy trái:",
      "explanation": "Khử đệ quy trái `A → Aα | β` bằng cách thêm ký hiệu không kết thúc mới `A'` và chuyển sang đệ quy phải `A → βA'`, `A' → αA' | ε`.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 9",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Chuyển đệ quy trái thành đệ quy phải"
        },
        {
          "id": "b",
          "text": "Thêm ký hiệu kết thúc mới"
        },
        {
          "id": "c",
          "text": "Không được thêm ký hiệu không kết thúc mới"
        },
        {
          "id": "d",
          "text": "Loại bỏ một số sản xuất không đệ quy trái"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "ck20241-q49",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 4,
      "level": 1,
      "dedupKey": "khẳng định nào là đúng với cấu trúc mảng của kpl|cho dùng mảng có số chiều tuỳ ý|chỉ cho phép dùng mảng 1 chiều|chỉ cho phép dùng mảng 1 và 2 chiều|không cho phép dùng mảng",
      "stem": "Khẳng định nào là đúng với cấu trúc mảng của KPL",
      "explanation": "Trong KPL, `Type ::= ARRAY (. NUMBER .) OF Type` cho phép khai báo mảng lồng nhau với số chiều tùy ý.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 9–10",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Chỉ cho phép dùng mảng 1 và 2 chiều"
        },
        {
          "id": "b",
          "text": "Chỉ cho phép dùng mảng 1 chiều"
        },
        {
          "id": "c",
          "text": "Cho dùng mảng có số chiều tuỳ ý"
        },
        {
          "id": "d",
          "text": "Không cho phép dùng mảng"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "ck20241-q50",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 4,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là đúng với ebnf|bắt buộc phân cách các ký hiệu kết thúc |cần một ký pháp đặc biệt để mô tả ký hiệ|cặp chỉ một đối tượng có thể xuất hiện h|muốn thể hiện chu trình thì luật phải đệ",
      "stem": "Khẳng định nào dưới đây là đúng với EBNF",
      "explanation": "Trong EBNF, `[x]` biểu diễn thành phần tùy chọn (xuất hiện 0 hoặc 1 lần), còn `{x}` biểu diễn lặp 0 hoặc nhiều lần.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 10",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Cặp [] chỉ một đối tượng có thể xuất hiện hoặc không"
        },
        {
          "id": "b",
          "text": "Bắt buộc phân cách các ký hiệu kết thúc bằng cặp nháy đơn hoặc cặp nháy kép"
        },
        {
          "id": "c",
          "text": "Muốn thể hiện chu trình thì luật phải đệ quy"
        },
        {
          "id": "d",
          "text": "Cần một ký pháp đặc biệt để mô tả ký hiệu đầu"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "ck20241-q51",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 1,
      "level": 1,
      "dedupKey": "phần mềm dịch từ một ngôn ngữ nào đó sang mã máy và thực thi được gọi là|assembler|bộ xử lý ngôn ngữ|trình biên dịch|trình thông dịch",
      "stem": "Phần mềm dịch từ một ngôn ngữ nào đó sang mã máy và thực thi được gọi là",
      "explanation": "Theo định nghĩa Bài 1 slide IT3323 (và đáp án đề trường ở TracNghiem Bộ 1 Câu 21 / Tổng hợp Đề 2 Câu 21), bộ xử lý ngôn ngữ dịch chương trình từ ngôn ngữ nguồn sang mã máy (ngôn ngữ đích) và có thể thực thi.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 10",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Bộ xử lý ngôn ngữ"
        },
        {
          "id": "b",
          "text": "Trình thông dịch"
        },
        {
          "id": "c",
          "text": "Trình biên dịch"
        },
        {
          "id": "d",
          "text": "Assembler"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "ck20241-q52",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 5,
      "level": 1,
      "dedupKey": "khẳng định nào sau đây là đúng|bộ phân tích từ vựng không cần quan tâm |bộ phân tích từ vựng là đệ quy vì phải x|tập chính quy dùng để biểu diễn dạng của|ô tô mat hữu hạn của bộ phân tích từ vựn",
      "stem": "Khẳng định nào sau đây là đúng?",
      "explanation": "Tập chính quy (ngôn ngữ chính quy / biểu thức chính quy) dùng để biểu diễn dạng của các từ tố. (a sai vì ngoặc lồng nhau thuộc cú pháp; c sai vì DFA có thể có nhiều trạng thái kết thúc).",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 10",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Bộ phân tích từ vựng là đệ quy vì phải xử lý những cặp ngoặc lồng nhau"
        },
        {
          "id": "b",
          "text": "Bộ phân tích từ vựng không cần quan tâm đến văn phạm của ngôn ngữ."
        },
        {
          "id": "c",
          "text": "Ô tô mat hữu hạn của bộ phân tích từ vựng chỉ được phép có 1 trạng thái kết thúc duy nhất"
        },
        {
          "id": "d",
          "text": "Tập chính quy dùng để biểu diễn dạng của các từ tố"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "ck20241-q53",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 1,
      "level": 2,
      "dedupKey": "dãy nào dưới đây chỉ một thứ tự đúng|assembler compiler linker preprocessor|assembler compiler preprocessor linker|compiler assembler preprocessor linker|preprocessor compiler assembler linker",
      "stem": "Dãy nào dưới đây chỉ một thứ tự đúng?",
      "explanation": "Chuỗi xử lý chuẩn: Bộ tiền xử lý (Preprocessor) → Trình biên dịch (Compiler) → Trình hợp dịch (Assembler) → Trình liên kết (Linker).",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 10",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Assembler → Compiler → Preprocessor → Linker"
        },
        {
          "id": "b",
          "text": "Compiler → Assembler → Preprocessor → Linker"
        },
        {
          "id": "c",
          "text": "Preprocessor → Compiler → Assembler → Linker"
        },
        {
          "id": "d",
          "text": "Assembler → Compiler → Linker → Preprocessor"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "ck20241-q54",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 11,
      "level": 3,
      "dedupKey": "các lệnh dưới đây lệnh nào viết bằng mã ba địa chỉ được giới thiệu|a t b|t i 1 i|t i 1 x|t i y 1",
      "stem": "Các lệnh dưới đây, lệnh nào viết bằng mã ba địa chỉ được giới thiệu ?",
      "explanation": "Chỉ `a:=t+b` có đúng 1 phép toán và tối đa 3 địa chỉ; các câu a, b, c đều kết hợp cả chỉ số mảng và phép cộng trong cùng một lệnh.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 10",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "`t[i+1]:=x`"
        },
        {
          "id": "b",
          "text": "`t[i]:=y+1`"
        },
        {
          "id": "c",
          "text": "`t[i]:=1 + i`"
        },
        {
          "id": "d",
          "text": "`a:=t+b`"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "ck20241-q55",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 3,
      "level": 3,
      "dedupKey": "trong các văn phạm dưới đây văn phạm nào nhập nhằng|s 00s s s1 s 1|s aa a aa a a|s asb s bsa s c|s f s s f f a",
      "stem": "Trong các văn phạm dưới đây, văn phạm nào nhập nhằng?",
      "explanation": "Với xâu `0011`, văn phạm D có 2 cây phân tích: `S ⇒ 00S ⇒ 00S1 ⇒ 0011` và `S ⇒ S1 ⇒ 00S1 ⇒ 0011`.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 10",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "`S → Aa, A → Aa, A → a`"
        },
        {
          "id": "b",
          "text": "`S → aSb, S → bSa, S → c`"
        },
        {
          "id": "c",
          "text": "`S → F, S → (S + F ), F → a`"
        },
        {
          "id": "d",
          "text": "`S → 00S, S → S1, S → 1`"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "ck20241-q56",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 12,
      "level": 1,
      "dedupKey": "đồ thị cho thấy mối liên hệ giữa các khối cơ sở gọi là gì|control flow graph|directed acyclic graph|hamiltonion graph|view graph",
      "stem": "Đồ thị cho thấy mối liên hệ giữa các khối cơ sở gọi là gì?",
      "explanation": "Đồ thị dòng điều khiển (Control Flow Graph – CFG) biểu diễn các khối cơ sở (đỉnh) và luồng chuyển điều khiển giữa chúng (cạnh).",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 10–11",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Directed Acyclic Graph"
        },
        {
          "id": "b",
          "text": "View Graph"
        },
        {
          "id": "c",
          "text": "Control Flow Graph"
        },
        {
          "id": "d",
          "text": "Hamiltonion Graph"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "ck20241-q57",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 3,
      "level": 3,
      "dedupKey": "cho văn phạm e e f e f f f f f id khẳng định nào dưới đây là đúng|có thứ tự ưu tiên cao hơn|có thứ tự ưu tiên cao hơn|và có cùng thứ tự ưu tiên|và có cùng thứ tự ưu tiên",
      "stem": "Cho văn phạm\n```\nE -> E - F | E + F | F\nF -> F * F | id\n```\nKhẳng định nào dưới đây là đúng?",
      "explanation": "`+` và `-` cùng nằm ở mức ký hiệu `E` nên có cùng thứ tự ưu tiên (và thấp hơn `*` nằm sâu hơn ở mức `F`).",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 11",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "`-` có thứ tự ưu tiên cao hơn `+`"
        },
        {
          "id": "b",
          "text": "`-` có thứ tự ưu tiên cao hơn `*`"
        },
        {
          "id": "c",
          "text": "`+` và `-` có cùng thứ tự ưu tiên"
        },
        {
          "id": "d",
          "text": "`+`, `*` và `-` có cùng thứ tự ưu tiên"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "ck20241-q58",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 9,
      "level": 1,
      "dedupKey": "mỗi sơ đồ cú pháp được xây dựng cho một|ký hiệu của văn phạm|ký hiệu không kết thúc|ký hiệu kết thúc|sản xuất",
      "stem": "Mỗi sơ đồ cú pháp được xây dựng cho một",
      "explanation": "Mỗi sơ đồ cú pháp ứng với một ký hiệu không kết thúc.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 11",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Ký hiệu kết thúc"
        },
        {
          "id": "b",
          "text": "Ký hiệu của văn phạm"
        },
        {
          "id": "c",
          "text": "Ký hiệu không kết thúc"
        },
        {
          "id": "d",
          "text": "Sản xuất"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "ck20241-q59",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 10,
      "level": 4,
      "dedupKey": "cho văn phạm với các sản xuất s ab ba a as baa b b văn phạm này không là ll 1 vì|không phải những lý do nói trên|văn phạm nhập nhằng|văn phạm vi phạm điều kiện ll 1|văn phạm đệ quy phải",
      "stem": "Cho văn phạm với các sản xuất:\n```\nS → aB | bA | ε\nA → aS | bAA\nB → b\n```\nVăn phạm này không là LL(1) vì:",
      "explanation": "Từ `A → aS` và `A → bAA` suy ra `FIRST(A) = {a, b} ⊆ FOLLOW(A) ⊆ FOLLOW(S)`. Do đó `FOLLOW(S)` giao với `FIRST(aB) = {a}` và `FIRST(bA) = {b}` khác rỗng, vi phạm điều kiện LL(1).",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 11",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "văn phạm đệ quy phải"
        },
        {
          "id": "b",
          "text": "văn phạm vi phạm điều kiện LL(1)"
        },
        {
          "id": "c",
          "text": "văn phạm nhập nhằng"
        },
        {
          "id": "d",
          "text": "không phải những lý do nói trên"
        }
      ],
      "answer": [
        "b"
      ],
      "fixedOrder": true
    },
    {
      "id": "ck20241-q60",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 5,
      "level": 3,
      "dedupKey": "xét hàm checkkeyword trong bộ phân tích từ vựng của kpl c tokentype checkkeyword char string int i f|keywords i tokentype|tk char|tk ident|tk keyword",
      "stem": "Xét hàm `checkKeyword` trong bộ phân tích từ vựng của KPL:\n```c\nTokenType checkKeyword(char *string) {\n  int i;\n  for (i = 0; i < KEYWORDS_COUNT; i++)\n    if (keywordEq(keywords[i].string, string))\n      return ###;\n  return TK_NONE;\n}\n```\nCho biết cần điền đoạn mã nào dưới đây vào `###`",
      "explanation": "Trả về `keywords[i].tokenType` tương ứng với từ khóa tìm thấy trong bảng `keywords`.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 11",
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
      "id": "ck20241-q61",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 10,
      "level": 1,
      "dedupKey": "hãy cho biết trong các thao tác sau thao tác nào thuộc phân tích từ vựng|kiểm tra số chiều của mảng đang sử dụng |kiểm tra xem một chú thích có điểm kết t|kiểm tra xem trong lệnh while có chứa từ|tìm địa chỉ phần tử của mảng trong stack",
      "stem": "Hãy cho biết trong các thao tác sau, thao tác nào thuộc phân tích từ vựng",
      "explanation": "Bỏ qua chú thích và báo lỗi `ERR_END_OF_COMMENT` khi chú thích chưa đóng thuộc pha phân tích từ vựng.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 11–12",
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
      "answer": [
        "a"
      ]
    },
    {
      "id": "ck20241-q62",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 3,
      "level": 4,
      "dedupKey": "cho văn phạm với tập ký hiệu kết thúc a và các sản xuất s l a l ar lr r l câu a a có bao nhiêu cây p|0|1|2|3",
      "stem": "Cho văn phạm với tập ký hiệu kết thúc `{a, ;, <, >}` và các sản xuất\n```\nS → <L | a\nL → aR | <LR\nR → > | ;L\n```\nCâu `<< a >; a >` có bao nhiêu cây phân tích cú pháp khác nhau?",
      "explanation": "Văn phạm là LL(1), mỗi bước suy dẫn trái đều xác định duy nhất: `S ⇒ <L ⇒ <<LR ⇒ <<aRR ⇒ <<a >R ⇒ <<a >;L ⇒ <<a >;aR ⇒ <<a >;a>`, nên chỉ có đúng 1 cây phân tích.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 12",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "0"
        },
        {
          "id": "b",
          "text": "1"
        },
        {
          "id": "c",
          "text": "2"
        },
        {
          "id": "d",
          "text": "3"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "ck20241-q63",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 8,
      "level": 3,
      "dedupKey": "cho văn phạm g n t p s với n s s b e j l t dấu phẩy là dấu phân cách đồng thời là ký hiệu kết thúc p|văn phạm không là ll 1 nhưng là ll k với|văn phạm không là ll k với mọi k 0|văn phạm là ll 1|văn phạm là nhập nhằng",
      "stem": "Cho văn phạm `G=(N,T, P,S)` với `N={S',S,B,E,J,L}`, `T={;,:=,(,),,}` (dấu phẩy là dấu phân cách đồng thời là ký hiệu kết thúc), P:\n```\nS' -> S\nS -> LB\nB -> ;S;L | :=L\nE -> a | L\nJ -> ,EJ | )\nL -> (EJ\n```\nKhẳng định nào dưới đây là đúng",
      "explanation": "Không có sản xuất ε, các nhánh của B (`;`, `:=`), E (`a`, `(`), J (`,`, `)`) đều có tập FIRST rời nhau từng đôi một ⇒ văn phạm là LL(1).",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 12",
      "note": "Trong đề gốc tập T liệt kê thiếu ký hiệu kết thúc `a` xuất hiện trong `E -> a | L`.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Văn phạm là nhập nhằng"
        },
        {
          "id": "b",
          "text": "Văn phạm là LL(1)"
        },
        {
          "id": "c",
          "text": "Văn phạm không là LL(1) nhưng là LL(k) với k>1"
        },
        {
          "id": "d",
          "text": "Văn phạm không là LL(k) với mọi k>0"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "ck20241-q64",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 4,
      "level": 3,
      "dedupKey": "cho văn phạm g viết trên ebnf boolexp true false boolexp or boolexp boolexp and boolexpr khẳng định |văn phạm g là nhập nhằng|văn phạm g là đơn nghĩa|văn phạm g tương đương với văn phạm bool|văn phạm g viết dưới dạng bnf là boolexp",
      "stem": "Cho văn phạm G viết trên EBNF\n```\nboolExp → true | false | boolExp {or boolExp} | boolExp {and boolExpr}\n```\nKhẳng định nào dưới đây là không đúng?",
      "explanation": "G là văn phạm nhập nhằng (không quy định thứ tự ưu tiên và tính kết hợp giữa `or`, `and`), nên khẳng định 'Văn phạm G là đơn nghĩa' (c) là sai.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 12",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Văn phạm G viết dưới dạng BNF là:\n`<boolExp> → 'true' | 'false' | <boolExp> 'or' <boolExp> | <boolExp> and <boolExpr>`"
        },
        {
          "id": "b",
          "text": "Văn phạm G là nhập nhằng"
        },
        {
          "id": "c",
          "text": "Văn phạm G là đơn nghĩa"
        },
        {
          "id": "d",
          "text": "Văn phạm G tương đương với văn phạm:\n`<boolExp> → <disjunction> | <disjunction> 'and' <boolExp>`\n`<disjunstion> → <primitive> | <primitive> 'or' <disjunction>`\n`<primitive> → 'true' | 'false'`"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "c"
      ]
    },
    {
      "id": "ck20241-q65",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 9,
      "level": 1,
      "dedupKey": "xử lý nào có trong bộ phân tích cú pháp theo phương pháp đệ quy trên xuống cho một tập các sơ đồ cú |mỗi chu trình được chuyển thành câu lệnh|mỗi ký hiệu không kết thúc trên sơ đồ đư|mỗi ký hiệu kết thúc trên sơ đồ được chu|mỗi nhánh của sơ đồ chuyển thành một lời",
      "stem": "Xử lý nào có trong bộ phân tích cú pháp theo phương pháp đệ quy trên xuống cho một tập các sơ đồ cú pháp của một ngôn ngữ lập trình?",
      "explanation": "Trong bộ phân tích đệ quy trên xuống từ sơ đồ cú pháp, mỗi ký hiệu không kết thúc (nút chữ nhật) được chuyển thành một lời gọi thủ tục tương ứng.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 13",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Mỗi nhánh của sơ đồ chuyển thành một lời gọi thủ tục"
        },
        {
          "id": "b",
          "text": "Mỗi ký hiệu kết thúc trên sơ đồ được chuyển thành một đoạn đối chiếu với các sản xuất của văn phạm"
        },
        {
          "id": "c",
          "text": "Mỗi chu trình được chuyển thành câu lệnh lặp hoặc một đoạn đối chiếu từ tố phụ thuộc nút tròn hay nút chữ nhật đứng ở đầu chu trình"
        },
        {
          "id": "d",
          "text": "Mỗi ký hiệu không kết thúc trên sơ đồ được chuyển thành một lời gọi thủ tục."
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "ck20241-q66",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 12,
      "level": 3,
      "dedupKey": "chiến lược tối ưu nào có thể áp dụng cho đoạn mã dưới đây temp6 4 i x a temp6 temp8 4 j temp9 a temp|copy propagation|loại bỏ biểu thức con chung|loại mã chết|tính giá trị hằng",
      "stem": "Chiến lược tối ưu nào có thể áp dụng cho đoạn mã dưới đây:\n```\ntemp6 = 4 * i\nx = a[temp6]\ntemp8 = 4 * j\ntemp9 = a[temp8]\na[temp6] = temp9\ntemp10 = 4 * j\na[temp10] = x\ngoto 100\n```",
      "explanation": "Biểu thức `4 * j` được tính 2 lần (`temp8 = 4 * j` và `temp10 = 4 * j`) trong khi `j` không đổi, có thể áp dụng loại bỏ biểu thức con chung (CSE).",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 13",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Loại bỏ biểu thức con chung"
        },
        {
          "id": "b",
          "text": "Loại mã chết"
        },
        {
          "id": "c",
          "text": "Tính giá trị hằng"
        },
        {
          "id": "d",
          "text": "Copy Propagation"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "ck20241-q67",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 9,
      "level": 3,
      "dedupKey": "cho hàm phân tích cú pháp danh sách các chỉ số của ngôn ngữ kpl cần điền nội dung nào cho dãy c void|if lookahead tokentype sb lsel|if lookahead tokentype tk ident|while lookahead tokentype sb lpar|while lookahead tokentype sb lsel",
      "stem": "Cho hàm phân tích cú pháp danh sách các chỉ số của ngôn ngữ KPL. Cần điền nội dung nào cho dãy `#####`\n```c\nvoid compileIndexes(void) {\n  #####\n  { eat(SB_LSEL); compileExpression(); eat(SB_RSEL); }\n}\n```",
      "explanation": "Dùng `while (lookAhead->tokenType == SB_LSEL)` để đọc tuần tự tất cả các chỉ số `(. expr .)` của mảng nhiều chiều.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 13",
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
      "id": "ck20241-q68",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 13,
      "level": 3,
      "dedupKey": "lựa chọn nào dưới đây là đúng về sự tương ứng của các công cụ ở nhóm 1 với các giai đoạn của compile|a 2 b 1 c 4 d 3|a 3 b 1 c 4 d 2|a 3 b 4 c 1 d 2|a 4 b 1 c 2 d 3",
      "stem": "Lựa chọn nào dưới đây là đúng về sự tương ứng của các công cụ ở Nhóm 1 với các giai đoạn của compiler ở Nhóm 2?\n```\nNhóm 1                      | Nhóm 2\nA. Biểu thức chính quy      | 1. Phân tích cú pháp\nB. Ôtômat đẩy xuống         | 2. Sinh mã\nC. Đồ thị dòng điều khiển   | 3. Phân tích từ vựng\nD. Phân phối thanh ghi      | 4. Tối ưu mã\n```",
      "explanation": "Biểu thức chính quy → Phân tích từ vựng (A-3); Ôtômat đẩy xuống → Phân tích cú pháp (B-1); Đồ thị dòng điều khiển → Tối ưu mã (C-4); Phân phối thanh ghi → Sinh mã (D-2).",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 13–14",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "A-4, B-1, C-2, D-3"
        },
        {
          "id": "b",
          "text": "A-3, B-1, C-4, D-2"
        },
        {
          "id": "c",
          "text": "A-3, B-4, C-1, D-2"
        },
        {
          "id": "d",
          "text": "A-2, B-1, C-4, D-3"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "ck20241-q69",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 10,
      "level": 4,
      "dedupKey": "xét định nghĩa tựa cú pháp sản xuất quy tắc ngữ nghĩa e e1 t e value e1 value t value e t e value t |160|20|40|80",
      "stem": "Xét định nghĩa tựa cú pháp:\n```\nSản xuất     | Quy tắc ngữ nghĩa\nE → E1 & T   | E.value = E1.value * T.value\nE → T        | E.value = T.value\nT → T1 # F   | T.value = T1.value + F.value\nT → F        | T.value = F.value\nF → num      | F.value = num.lexvalue\n```\nĐâu là giá trị thuộc tính `value` của biểu thức `2 & 3 # 5 & 6 # 4`, biết rằng thuộc tính `lexvalue` của số là giá trị của số đó do bộ phân tích từ vựng lưu trữ",
      "explanation": "`#` (phép cộng) ở mức `T` có độ ưu tiên cao hơn `&` (phép nhân) ở mức `E`: `2 & (3 # 5) & (6 # 4) = 2 * (3 + 5) * (6 + 4) = 2 * 8 * 10 = 160`.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 14",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "40"
        },
        {
          "id": "b",
          "text": "160"
        },
        {
          "id": "c",
          "text": "80"
        },
        {
          "id": "d",
          "text": "20"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "ck20241-q70",
      "bank": "exam",
      "examSet": "ck20241",
      "chapter": 10,
      "level": 4,
      "dedupKey": "có bao nhiêu từ tố token và bao nhiêu từ vị lexeme trong đoạn chương trình dưới đây pascal program c|10 từ tố và 13 từ vị|10 từ tố và 23 từ vị|12 từ tố và 13 từ vị|không lựa chọn nào ở trên là đúng",
      "stem": "Có bao nhiêu từ tố (token) và bao nhiêu từ vị (lexeme) trong đoạn chương trình dưới đây:\n```pascal\nprogram ct1;\nvar y:integer; z:integer;\nbegin\n  y:= readI;\n  z:=y;\nend.\n```",
      "explanation": "Đếm theo loại phân biệt: 10 từ tố (`program`, `ident`, `;`, `var`, `:`, `integer`, `begin`, `:=`, `end`, `.`) và 13 từ vị (`program`, `ct1`, `;`, `var`, `y`, `:`, `integer`, `z`, `begin`, `:=`, `readI`, `end`, `.`). Con số 23 là tổng số lượt xuất hiện; nếu đếm theo lượt thì số từ tố cũng phải là 23, nên không ghép được với 10.",
      "ref": "Compiler - cuối kì 20241.pdf · Trang 14",
      "note": "File gốc không có đáp án; đáp án suy luận theo cách đếm loại phân biệt, khớp đáp án gốc của Tổng hợp Đề 2 câu 40.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "12 từ tố và 13 từ vị"
        },
        {
          "id": "b",
          "text": "10 từ tố và 13 từ vị"
        },
        {
          "id": "c",
          "text": "10 từ tố và 23 từ vị"
        },
        {
          "id": "d",
          "text": "Không lựa chọn nào ở trên là đúng"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "b"
      ]
    }
  ]
});
