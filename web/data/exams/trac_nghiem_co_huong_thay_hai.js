/* Bộ đề ôn tập: Trắc nghiệm Cô Hương & Thầy Hải (TracNghiemIT3323_coHuong_thayHai.pdf, 110 câu).
   Sinh tự động từ Quiz ôn tập/json/trac_nghiem_co_huong_thay_hai.json. */
DATA.addExam({
  "id": "tnhh",
  "title": "Trắc nghiệm Cô Hương & Thầy Hải",
  "sourceFile": "TracNghiemIT3323_coHuong_thayHai.pdf",
  "description": "110 câu gồm Bộ 1 (40 câu) và Bộ 2 (70 câu), đã rà soát và sửa các đáp án gạch chân sai trong file gốc.",
  "questions": [
    {
      "id": "tn-b1-q01",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 6,
      "level": 1,
      "dedupKey": "đâu là tên của một bộ sinh phân tích cú pháp|bison|compiler compiler|flex|yacht",
      "stem": "Đâu là tên của một bộ sinh phân tích cú pháp?",
      "explanation": "Bison (phiên bản GNU của Yacc) là một bộ sinh phân tích cú pháp (parser generator). Flex là bộ sinh phân tích từ vựng; YACHT không phải tên công cụ (tên đúng là Yacc); Compiler - compiler là khái niệm chung chứ không phải tên một công cụ cụ thể.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 1",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q02",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 8,
      "level": 2,
      "dedupKey": "điều kiện nào dưới đây là bắt buộc đối với một văn phạm có thể phân tích cú pháp theo phương pháp tr|văn phạm không đơn nghĩa|văn phạm ll k|văn phạm lr k|văn phạm tuyến tính trái",
      "stem": "Điều kiện nào dưới đây là bắt buộc đối với một văn phạm có thể phân tích cú pháp theo phương pháp trên xuống tiền định?",
      "explanation": "Phân tích cú pháp từ trên xuống tiền định (predictive top-down parsing) yêu cầu văn phạm thuộc lớp LL(k) để có thể quyết định duy nhất sản xuất cần áp dụng khi nhìn trước k ký hiệu.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 2",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q03",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 5,
      "level": 2,
      "dedupKey": "công cụ nào dưới đây thích hợp nhất để mô tả các từ tố của một ngôn ngữ lập trình|biểu thức chính quy|bộ phân tích từ vựng|văn phạm chính quy|ôtômat hữu hạn",
      "stem": "Công cụ nào dưới đây thích hợp nhất để mô tả các từ tố của một ngôn ngữ lập trình?",
      "explanation": "Biểu thức chính quy (regular expression) là công cụ ngắn gọn và thích hợp nhất để đặc tả mẫu hình của các từ tố (token). Ôtômat hữu hạn dùng để cài đặt bộ nhận dạng từ tố.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 3",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q04",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 10,
      "level": 2,
      "dedupKey": "thông tin nào dưới đây không được lưu trữ trong bảng ký hiệu của một phạm vi ứng với chương trình co|những hàm và thủ tục có thể sử dụng mà k|thông tin về kiểu|tên của biến|địa chỉ bộ nhớ được phân phối",
      "stem": "Thông tin nào dưới đây không được lưu trữ trong bảng ký hiệu của một phạm vi ứng với chương trình con?",
      "explanation": "Các hàm và thủ tục chuẩn dùng không cần khai báo (như readI, writeI trong KPL) được lưu ở danh sách toàn cục (globalObjectList), không nằm trong bảng ký hiệu cục bộ của từng phạm vi chương trình con.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 4",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q05",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 10,
      "level": 1,
      "dedupKey": "thuộc tính tổng hợp được tính trên cây cú pháp có chú giải theo hướng|thứ tự bất kỳ|từ dưới lên|từ trên xuống|từ trên xuống hoặc từ các nút cùng cấp",
      "stem": "Thuộc tính tổng hợp được tính trên cây cú pháp có chú giải theo hướng",
      "explanation": "Thuộc tính tổng hợp (synthesized attribute) của một nút được tính từ thuộc tính của các nút con và chính nó, tức là tính theo hướng từ dưới lên (bottom-up). Còn thuộc tính tính từ nút cha hoặc nút anh em cùng cấp là thuộc tính kế thừa (inherited attribute).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 5",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
      "note": "File gốc gạch chân D (đó là hướng tính của thuộc tính kế thừa), đáp án đúng phải là B (từ dưới lên).",
      "answerMismatch": true,
      "sourceAnswer": [
        "d"
      ],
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
      "fixedOrder": true,
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b1-q06",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 3,
      "level": 1,
      "dedupKey": "một văn phạm là vô nghĩa nếu|tập ký hiệu kết thúc và tập ký hiệu khôn|tồn tại vế phải của một sản xuất không c|tồn tại vế trái của một sản xuất là ký h|tồn tại vế trái của sản xuất chứa nhiều ",
      "stem": "Một văn phạm là vô nghĩa nếu",
      "explanation": "Theo định nghĩa văn phạm hình thức G = (N, T, P, S), tập ký hiệu không kết thúc N và tập ký hiệu kết thúc T bắt buộc phải rời nhau (N ∩ T = ∅).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 6",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q07",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 7,
      "level": 1,
      "dedupKey": "trong stack của bộ phân tích cú pháp tiền định có thể chứa|mọi ký hiệu của văn phạm|tập ký hiệu không kết thúc|tập ký hiệu kết thúc|tập sản xuất",
      "stem": "Trong stack của bộ phân tích cú pháp tiền định có thể chứa",
      "explanation": "Stack của bộ phân tích cú pháp LL(1) tiền định chứa cả ký hiệu không kết thúc lẫn ký hiệu kết thúc (tức mọi ký hiệu của văn phạm, cùng ký hiệu đáy stack $).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 7",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q08",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 8,
      "level": 3,
      "dedupKey": "trong các văn phạm sau văn phạm nào là ll k|s 00s s s1 s 1|s 1s0 s|s aa a bd b b b d d d|s aaa a aaa a a",
      "stem": "Trong các văn phạm sau, văn phạm nào là LL(k)?",
      "explanation": "Cả A và B đều là văn phạm LL(1) (nên cũng là LL(k)): ở A có FIRST(B)={b,ε}, FOLLOW(B)={d,a} rời nhau và FIRST(D)={d,ε}, FOLLOW(D)={a} rời nhau; ở B có FIRST(1S0)={1} rời với FOLLOW(S)={0,$}. Văn phạm C (A → AaA) và D (S → S1) đều có đệ quy trái nên không là LL(k).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 8",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
      "type": "multi",
      "partial": true,
      "options": [
        {
          "id": "a",
          "text": "S → Aa, A → BD, B → b, B → ε, D → d, D → ε"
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
        "a",
        "b"
      ]
    },
    {
      "id": "tn-b1-q09",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 9,
      "level": 1,
      "dedupKey": "đâu là kỹ thuật để lệnh if trong kpl có thể phân tích cú pháp bằng phương pháp đệ quy trên xuống|nhân tử|nhân tử ngược|nhân tử phải|nhân tử trái",
      "stem": "Đâu là kỹ thuật để lệnh if trong KPL có thể phân tích cú pháp bằng phương pháp đệ quy trên xuống?",
      "explanation": "Hai nhánh IF cond THEN stmt và IF cond THEN stmt ELSE stmt có chung tiền tố IF cond THEN stmt, nên cần áp dụng kỹ thuật nhân tử trái (left factoring) để phân tích đệ quy trên xuống.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 9",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q10",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 10,
      "level": 1,
      "dedupKey": "khẳng định nào sau đây là đúng về cây cú pháp có chú giải|mọi nút lá đều chỉ chứa các thuộc tính t|mọi nút trong đều có ít nhất một thuộc t|nó chứa tất cả các thuộc tính của tất cả|trên cây không có nút nào có thuộc tính ",
      "stem": "Khẳng định nào sau đây là đúng về cây cú pháp có chú giải?",
      "explanation": "Cây cú pháp có chú giải (annotated parse tree) là cây cú pháp trong đó giá trị của tất cả các thuộc tính được biểu diễn tại mọi nút tương ứng.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 10",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q11",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 1,
      "level": 1,
      "dedupKey": "linker là|công cụ kết nối các module của chương tr|là công cụ để soạn thảo chương trình|là công cụ đọc mã nguồn chương trình|một dạng interpreter",
      "stem": "Linker là",
      "explanation": "Linker (trình liên kết) kết nối các module đối tượng (object files) và thư viện đã biên dịch riêng lẻ thành một chương trình thực thi duy nhất.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 11",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q12",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 10,
      "level": 3,
      "dedupKey": "cho lệnh kpl a 1 nếu a là tên của một thủ tục thì lỗi nào sẽ xảy ra|lỗi cú pháp|lỗi ngữ nghĩa|lỗi trong quá trình sinh mã|lỗi từ vựng",
      "stem": "Cho lệnh KPL `a:=1;` Nếu `a` là tên của một thủ tục thì lỗi nào sẽ xảy ra?",
      "explanation": "Về mặt từ vựng và cú pháp, `a := 1;` là một lệnh gán hợp lệ. Khi phân tích ngữ nghĩa, trình biên dịch tra bảng ký hiệu phát hiện `a` là thủ tục (không phải biến, tham số hay tên hàm hiện hành) nên báo lỗi ngữ nghĩa.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 12",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
      "note": "Ghi chú trong file gốc: '-> Nếu đề bài hỏi 1 hàm có biến trả về: Không có lỗi gì' (trong KPL, gán cho chính tên hàm hiện hành là cách trả về giá trị hàm).",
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
      "id": "tn-b1-q13",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 7,
      "level": 3,
      "dedupKey": "cho văn phạm s ab a aa b b bb c ô m b a của bảng phân tích tiền định có giá trị là|b bb|lỗi|s ab|tất cả các lựa chọn đều sai",
      "stem": "Cho văn phạm `S → AB`, `A → aA | b`, `B → bB | c`. Ô `M[B, a]` của bảng phân tích tiền định có giá trị là",
      "explanation": "Ta có FIRST(bB) = {b} và FIRST(c) = {c}, không chứa a cũng không chứa ε. Do đó ô M[B, a] trong bảng phân tích LL(1) là ô trống (Lỗi).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 13",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
          "text": "Tất cả các lựa chọn đều sai"
        }
      ],
      "answer": [
        "a"
      ],
      "fixedOrder": true
    },
    {
      "id": "tn-b1-q14",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 12,
      "level": 2,
      "dedupKey": "dạng lệnh nào trong mô tả dưới đây không thể đứng đầu một khối|lệnh là đích đến của lệnh goto có điều k|lệnh ngay sau lệnh goto không điều kiện|lệnh đầu của chu trình|lệnh đầu của chương trình con",
      "stem": "Dạng lệnh nào trong mô tả dưới đây không thể đứng đầu một khối?",
      "explanation": "Theo 3 quy tắc xác định lệnh đầu (leader) của khối cơ sở: (1) lệnh đầu chương trình/chương trình con, (2) lệnh là đích đến của lệnh nhảy (goto có/không điều kiện), (3) lệnh ngay sau lệnh nhảy (goto có/không điều kiện). Do đó B, C, D đều là lệnh đầu khối; A không nằm trong quy tắc xác định lệnh đầu khối.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 14",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
      "note": "Đề lỏng: lệnh đầu của chu trình thường là đích của một lệnh goto (lệnh quay lại đầu vòng lặp), khi đó nó vẫn đứng đầu khối được. Giữ đáp án gốc vì đây là phương án duy nhất không nằm trong 3 quy tắc xác định lệnh đầu khối. Ghi chú trong file gốc sau đáp án A: '(Lệnh đầu luôn không có chu trình)'.",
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
      "id": "tn-b1-q15",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 8,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là đúng cho lớp ngôn ngữ ll 1|không ngôn ngữ ll 1 nào là ngôn ngữ chín|tồn tại ngôn ngữ ll 1 nằm ngoài lớp ngôn|tồn tại văn phạm ll 1 nhập nhằng|tồn tại văn phạm đệ quy trái tương đương",
      "stem": "Khẳng định nào dưới đây là đúng cho lớp ngôn ngữ LL(1)?",
      "explanation": "Mọi văn phạm LL(1) đều đơn nghĩa (D sai), đều sinh ngôn ngữ phi ngữ cảnh (B sai) và có nhiều ngôn ngữ chính quy thuộc LL(1) (A sai). Tuy nhiên, một ngôn ngữ LL(1) vẫn có thể được sinh bởi một văn phạm khác có đệ quy trái tương đương (C đúng).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 15",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
      "note": "Ghi chú trong file gốc sau đáp án C: '-> Nằm trong ngôn ngữ phi ngữ cảnh'.",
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
      "id": "tn-b1-q16",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 7,
      "level": 1,
      "dedupKey": "khẳng định nào sau đây là đúng|first|follow s với s là ký hiệu đầu chứa|nếu a w là một sản xuất thì first a chứa|tất cả các khẳng định trên đều đúng",
      "stem": "Khẳng định nào sau đây là đúng?",
      "explanation": "Cả 3 khẳng định A, B, C đều đúng theo định nghĩa tập FIRST và tập FOLLOW.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 16",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q17",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 13,
      "level": 1,
      "dedupKey": "lệnh nào dưới đây có mô tả s t 2 b s t 3 pc s t 4 base p b t 1 pc q với t là đỉnh stack|call|ef|ep|eq",
      "stem": "Lệnh nào dưới đây có mô tả:\ns[t+2]:=b;\ns[t+3]:=pc;\ns[t+4]:=base(p);\nb:=t+1;\npc:=q;\nvới t là đỉnh stack?",
      "explanation": "Đây là mô tả hoạt động của lệnh máy ảo KPL `CALL p, q`: lưu liên kết động b, địa chỉ trả về pc, liên kết tĩnh base(p) vào bản ghi hoạt động mới, cập nhật thanh ghi cơ sở b := t+1 và nhảy đến địa chỉ q.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 17",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q18",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 7,
      "level": 1,
      "dedupKey": "xử lý nào dưới đây để khử đệ quy trái|chuyển đệ quy trái thành đệ quy phải|không được thêm ký hiệu không kết thúc m|loại bỏ một số sản xuất không đệ quy trá|thêm ký hiệu kết thúc mới",
      "stem": "Xử lý nào dưới đây để khử đệ quy trái:",
      "explanation": "Thuật toán khử đệ quy trái thay `A → Aα | β` bằng `A → βA'`, `A' → αA' | ε`, tức là thêm ký hiệu không kết thúc mới A' và chuyển đệ quy trái thành đệ quy phải.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 18",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q19",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 4,
      "level": 1,
      "dedupKey": "khẳng định nào là đúng với cấu trúc mảng của kpl|cho dùng mảng có số chiều tuỳ ý|chỉ cho phép dùng mảng 1 chiều|chỉ cho phép dùng mảng 1 và 2 chiều|không cho phép dùng mảng",
      "stem": "Khẳng định nào là đúng với cấu trúc mảng của KPL?",
      "explanation": "KPL định nghĩa kiểu mảng đệ quy (`ARRAY (. n .) OF Type`), do đó cho phép khai báo mảng với số chiều tuỳ ý.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 19",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q20",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 4,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là đúng với ebnf|bắt buộc phân cách các ký hiệu kết thúc |cần một ký pháp đặc biệt để mô tả ký hiệ|cặp chỉ một đối tượng có thể xuất hiện h|muốn thể hiện chu trình thì luật phải đệ",
      "stem": "Khẳng định nào dưới đây là đúng với EBNF?",
      "explanation": "Trong ký pháp EBNF, cặp ngoặc vuông `[ X ]` biểu thị phần tử tuỳ chọn (xuất hiện 0 hoặc 1 lần), còn cặp `{ X }` biểu thị lặp 0 hoặc nhiều lần (không cần đệ quy).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 20",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q21",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 1,
      "level": 1,
      "dedupKey": "phần mềm dịch từ một ngôn ngữ nào đó sang mã máy và thực thi được gọi là|assembler|bộ xử lý ngôn ngữ|trình biên dịch|trình thông dịch",
      "stem": "Phần mềm dịch từ một ngôn ngữ nào đó sang mã máy và thực thi được gọi là",
      "explanation": "Theo bài giảng IT3323, bộ xử lý ngôn ngữ (language processor) là khái niệm chung chỉ hệ thống phần mềm thực hiện việc dịch chương trình từ ngôn ngữ nguồn sang mã máy và đưa vào thực thi.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 21",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q22",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 5,
      "level": 1,
      "dedupKey": "khẳng định nào sau đây là đúng|bộ phân tích từ vựng không cần quan tâm |bộ phân tích từ vựng là đệ quy vì phải x|tập chính quy dùng để biểu diễn dạng của|ô tô mat hữu hạn của bộ phân tích từ vựn",
      "stem": "Khẳng định nào sau đây là đúng?",
      "explanation": "Các từ tố của ngôn ngữ lập trình có cấu trúc chính quy nên được biểu diễn bởi tập chính quy / biểu thức chính quy. Xử lý ngoặc lồng nhau thuộc về phân tích cú pháp (A sai); ôtômat hữu hạn của bộ phân tích từ vựng có nhiều trạng thái kết thúc cho các loại từ tố khác nhau (C sai).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 22",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q23",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 1,
      "level": 2,
      "dedupKey": "dãy nào dưới đây chỉ một thứ tự đúng|assembler compiler linker preprocessor|assembler compiler preprocessor linker|compiler assembler preprocessor linker|preprocessor compiler assembler linker",
      "stem": "Dãy nào dưới đây chỉ một thứ tự đúng?",
      "explanation": "Quy trình chuẩn của hệ thống xử lý ngôn ngữ: Bộ tiền xử lý (Preprocessor) → Trình biên dịch (Compiler) → Trình hợp dịch (Assembler) → Trình liên kết (Linker).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 23",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q24",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 11,
      "level": 3,
      "dedupKey": "các lệnh dưới đây lệnh nào viết bằng mã ba địa chỉ được giới thiệu|a t b|t i 1 i|t i 1 x|t i y 1",
      "stem": "Các lệnh dưới đây, lệnh nào viết bằng mã ba địa chỉ được giới thiệu?",
      "explanation": "Trong mã ba địa chỉ (three-address code), mỗi lệnh chỉ có tối đa một phép toán ở vế phải; lệnh gán mảng chỉ có dạng `x := y[i]` hoặc `x[i] := y` (không gộp phép cộng với truy cập mảng). Chỉ có `a := t + b` đúng dạng mã ba địa chỉ.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 24",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "t[i+1]:=x"
        },
        {
          "id": "b",
          "text": "t[i]:=y+1"
        },
        {
          "id": "c",
          "text": "t[i]:=1 + i"
        },
        {
          "id": "d",
          "text": "a:=t+b"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "tn-b1-q25",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 3,
      "level": 3,
      "dedupKey": "trong các văn phạm dưới đây văn phạm nào nhập nhằng|s 00s s s1 s 1|s aa a aa a a|s asb s bsa s c|s f s s f f a",
      "stem": "Trong các văn phạm dưới đây, văn phạm nào nhập nhằng?",
      "explanation": "Với văn phạm D, xâu `0011` có 2 cây phân tích cú pháp khác nhau: `S ⇒ 00S ⇒ 00S1 ⇒ 0011` và `S ⇒ S1 ⇒ 00S1 ⇒ 0011`. Ba văn phạm A, B, C đều đơn nghĩa.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 25",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "S → Aa, A → Aa, A → a"
        },
        {
          "id": "b",
          "text": "S → aSb, S → bSa, S → c"
        },
        {
          "id": "c",
          "text": "S → F, S → (S + F), F → a"
        },
        {
          "id": "d",
          "text": "S → 00S, S → S1, S → 1"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "tn-b1-q26",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 12,
      "level": 1,
      "dedupKey": "đồ thị cho thấy mối liên hệ giữa các khối cơ sở gọi là gì|control flow graph|directed acyclic graph|hamiltonian graph|view graph",
      "stem": "Đồ thị cho thấy mối liên hệ giữa các khối cơ sở gọi là gì?",
      "explanation": "Đồ thị dòng điều khiển (Control Flow Graph - CFG) biểu diễn các khối cơ sở dưới dạng đỉnh và luồng chuyển điều khiển giữa chúng dưới dạng cung có hướng.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 26",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
          "text": "Hamiltonian Graph"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b1-q27",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 3,
      "level": 3,
      "dedupKey": "cho văn phạm e e f e f f f f f id khẳng định nào dưới đây là đúng|có thứ tự ưu tiên cao hơn|có thứ tự ưu tiên cao hơn|và có cùng thứ tự ưu tiên|và có cùng thứ tự ưu tiên",
      "stem": "Cho văn phạm:\nE → E - F | E + F | F\nF → F * F | id\nKhẳng định nào dưới đây là đúng?",
      "explanation": "Hai toán tử `+` và `-` nằm ở cùng mức sản xuất của E nên có cùng thứ tự ưu tiên; toán tử `*` nằm ở mức sâu hơn (F) nên có độ ưu tiên cao hơn `+` và `-`.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 27",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
      "note": "Ghi chú trong file gốc: sau đáp án B có '-> thấp hơn *'; dưới đáp án D có '-> MD ưu tiên theo thứ tự từ cao đến thấp Gán id -> * -> + -'.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "- có thứ tự ưu tiên cao hơn +"
        },
        {
          "id": "b",
          "text": "- có thứ tự ưu tiên cao hơn *"
        },
        {
          "id": "c",
          "text": "+ và - có cùng thứ tự ưu tiên"
        },
        {
          "id": "d",
          "text": "+, * và - có cùng thứ tự ưu tiên"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b1-q28",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 9,
      "level": 1,
      "dedupKey": "mỗi sơ đồ cú pháp được xây dựng cho một|ký hiệu của văn phạm|ký hiệu không kết thúc|ký hiệu kết thúc|sản xuất",
      "stem": "Mỗi sơ đồ cú pháp được xây dựng cho một",
      "explanation": "Mỗi sơ đồ cú pháp (syntax diagram) mô tả các luật sinh cho đúng một ký hiệu không kết thúc của văn phạm.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 28",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q29",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 10,
      "level": 4,
      "dedupKey": "cho văn phạm với các sản xuất s ab ba a as baa b b văn phạm này không là ll 1 vì|không phải những lý do nói trên|văn phạm nhập nhằng|văn phạm vi phạm điều kiện ll 1|văn phạm đệ quy phải",
      "stem": "Cho văn phạm với các sản xuất:\nS → aB | bA | ε\nA → aS | bAA\nB → b\nVăn phạm này không là LL(1) vì:",
      "explanation": "Ta có FIRST(A) = {a, b}, FOLLOW(S) = FOLLOW(A) = {a, b, $}. Với S → aB | bA | ε, tập FIRST(aB) = {a} và FIRST(bA) = {b} đều giao khác rỗng với FOLLOW(S), nên văn phạm vi phạm trực tiếp điều kiện LL(1). (Lưu ý thêm: văn phạm này cũng nhập nhằng, ví dụ xâu `bbabaa` có 2 cây phân tích cú pháp.)",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 29",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q30",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 5,
      "level": 3,
      "dedupKey": "xét hàm checkkeyword trong bộ phân tích từ vựng của kpl tokentype checkkeyword char string int i for|keywords i tokentype|tk char|tk ident|tk keyword",
      "stem": "Xét hàm checkKeyword trong bộ phân tích từ vựng của KPL:\nTokenType checkKeyword(char *string) {\n  int i;\n  for (i = 0; i < KEYWORDS_COUNT; i++)\n    if (keywordEq(keywords[i].string, string))\n      return ###;\n  return TK_NONE;\n}\nCho biết cần điền đoạn mã nào dưới đây vào ###",
      "explanation": "Trong mã nguồn Scanner của KPL (`token.c`), mỗi từ khóa có một `TokenType` riêng (như `KW_PROGRAM`, `KW_BEGIN`, ...) lưu trong trường `keywords[i].tokenType`; không có hằng `TK_KEYWORD`. Do đó khi khớp từ khóa thứ i cần `return keywords[i].tokenType;`.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 30",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
      "note": "File gốc gạch chân C (TK_KEYWORD), đáp án đúng theo mã nguồn KPL phải là B (keywords[i].tokenType).",
      "answerMismatch": true,
      "sourceAnswer": [
        "c"
      ],
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "TK_IDENT"
        },
        {
          "id": "b",
          "text": "keywords[i].tokenType"
        },
        {
          "id": "c",
          "text": "TK_KEYWORD"
        },
        {
          "id": "d",
          "text": "TK_CHAR"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b1-q31",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 10,
      "level": 1,
      "dedupKey": "hãy cho biết trong các thao tác sau thao tác nào thuộc phân tích từ vựng|kiểm tra số chiều của mảng đang sử dụng |kiểm tra xem một chú thích có điểm kết t|kiểm tra xem trong lệnh while có chứa từ|tìm địa chỉ phần tử của mảng trong stack",
      "stem": "Hãy cho biết trong các thao tác sau, thao tác nào thuộc phân tích từ vựng?",
      "explanation": "Bỏ qua chú thích và báo lỗi khi chú thích không đóng (ERR_ENDOFCOMMENT) là nhiệm vụ của bộ phân tích từ vựng. B thuộc phân tích ngữ nghĩa, C thuộc phân tích cú pháp, D thuộc sinh mã.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 31",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
      "note": "Ghi chú trong file gốc: B '-> PT ngữ nghĩa', C '-> PT cú pháp', D '-> Sinh mã'.",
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
        "a"
      ]
    },
    {
      "id": "tn-b1-q32",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 3,
      "level": 4,
      "dedupKey": "cho văn phạm với tập ký hiệu kết thúc a và các sản xuất s l a l ar lr r l câu a a có bao nhiêu cây p|0|1|2|3",
      "stem": "Cho văn phạm với tập ký hiệu kết thúc {a, ;, <, >} và các sản xuất:\nS → <L | a\nL → aR | <LR\nR → > | ;L\nCâu `<< a >; a >` có bao nhiêu cây phân tích cú pháp khác nhau?",
      "explanation": "Văn phạm này là LL(1) (mọi lựa chọn của từng ký hiệu không kết thúc bắt đầu bằng ký hiệu kết thúc khác nhau) và xâu `<<a >; a>` có đúng 1 suy dẫn trái duy nhất: `S ⇒ <L ⇒ <<LR ⇒ <<aRR ⇒ <<a>R ⇒ <<a>;L ⇒ <<a>;aR ⇒ <<a >; a>`. Do đó có đúng 1 cây phân tích cú pháp.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 32",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
      "note": "File gốc gạch chân A (0), nhưng xâu `<< a >; a >` hợp lệ và có đúng 1 cây phân tích cú pháp (B).",
      "answerMismatch": true,
      "sourceAnswer": [
        "a"
      ],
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
      "fixedOrder": true,
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b1-q33",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 8,
      "level": 3,
      "dedupKey": "cho văn phạm g n t p s với n s s b e j l t dấu phẩy là dấu phân cách đồng thời là ký hiệu kết thúc p|văn phạm không là ll 1 nhưng là ll k với|văn phạm không là ll k với mọi k 0|văn phạm là ll 1|văn phạm là nhập nhằng",
      "stem": "Cho văn phạm G=(N,T,P,S) với N={S',S,B,E,J,L}, T={;,:=,(,),,} (dấu phẩy là dấu phân cách đồng thời là ký hiệu kết thúc), P:\nS' → S\nS → LB\nB → ;S;L | :=L\nE → a | L\nJ → ,EJ | )\nL → (EJ\nKhẳng định nào dưới đây là đúng?",
      "explanation": "Văn phạm không có ε-sản xuất và mọi ký hiệu không kết thúc có nhiều nhánh đều có tập FIRST rời nhau đôi một: B có `;` và `:=`; E có `a` và `(` (từ L); J có `,` và `)`. Vì vậy văn phạm là LL(1).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 33",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
      "note": "File gốc gạch chân C, nhưng kiểm tra trực tiếp các tập FIRST cho thấy văn phạm thoả mãn đầy đủ điều kiện LL(1) (B).",
      "answerMismatch": true,
      "sourceAnswer": [
        "c"
      ],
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
      "fixedOrder": true,
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b1-q34",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 4,
      "level": 3,
      "dedupKey": "cho văn phạm g viết trên ebnf boolexp true false boolexp or boolexp boolexp and boolexpr khẳng định |văn phạm g là nhập nhằng|văn phạm g là đơn nghĩa|văn phạm g tương đương với văn phạm bool|văn phạm g viết dưới dạng bnf là boolexp",
      "stem": "Cho văn phạm G viết trên EBNF:\nboolExp → true | false | boolExp {or boolExp} | boolExp {and boolExpr}\nKhẳng định nào dưới đây là không đúng?",
      "explanation": "Văn phạm G cho phép cả `or` và `and` xuất hiện ở cùng mức và đệ quy hai phía nên G là văn phạm nhập nhằng (B đúng). Đề hỏi khẳng định **không đúng**, nên đáp án phải là C ('Văn phạm G là đơn nghĩa').",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 34",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
      "note": "File gốc gạch chân B (có thể do đọc nhầm 'không đúng' thành 'đúng'); đáp án đúng là C.",
      "answerMismatch": true,
      "sourceAnswer": [
        "b"
      ],
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Văn phạm G viết dưới dạng BNF là: <boolExp> → 'true' | 'false' | <boolExp> 'or' <boolExp> | <boolExp> and <boolExpr>"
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
          "text": "Văn phạm G tương đương với văn phạm: <boolExp> → <disjunction> | <disjunction> 'and' <boolExp>; <disjunstion> → <primitive> | <primitive> 'or' <disjunction>; <primitive> → 'true' | 'false'"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b1-q35",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 9,
      "level": 1,
      "dedupKey": "xử lý nào có trong bộ phân tích cú pháp theo phương pháp đệ quy trên xuống cho một tập các sơ đồ cú |mỗi chu trình được chuyển thành câu lệnh|mỗi ký hiệu không kết thúc trên sơ đồ đư|mỗi ký hiệu kết thúc trên sơ đồ được chu|mỗi nhánh của sơ đồ chuyển thành một lời",
      "stem": "Xử lý nào có trong bộ phân tích cú pháp theo phương pháp đệ quy trên xuống cho một tập các sơ đồ cú pháp của một ngôn ngữ lập trình?",
      "explanation": "Khi chuyển sơ đồ cú pháp sang bộ phân tích đệ quy trên xuống, mỗi ký hiệu không kết thúc (nút chữ nhật) được chuyển thành một lời gọi thủ tục tương ứng (D đúng). Còn ký hiệu kết thúc (nút tròn/oval) được đối chiếu với từ tố hiện hành (lookAhead), không phải 'với các sản xuất của văn phạm' (B sai).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 35",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
      "note": "File gốc gạch chân B; đáp án đúng phải là D (xem thêm Bộ 2 Câu 33).",
      "answerMismatch": true,
      "sourceAnswer": [
        "b"
      ],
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
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "tn-b1-q36",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 12,
      "level": 3,
      "dedupKey": "chiến lược tối ưu nào có thể áp dụng cho đoạn mã dưới đây temp6 4 i x a temp6 temp8 4 j temp9 a temp|copy propagation|loại bỏ biểu thức con chung|loại mã chết|tính giá trị hằng",
      "stem": "Chiến lược tối ưu nào có thể áp dụng cho đoạn mã dưới đây:\ntemp6 = 4 * i\nx = a[temp6]\ntemp8 = 4 * j\ntemp9 = a[temp8]\na[temp6] = temp9\ntemp10= 4 * j\na[temp10] = x\ngoto 100",
      "explanation": "Biểu thức `4 * j` được tính hai lần (`temp8 = 4 * j` và `temp10 = 4 * j`) trong khi `j` không thay đổi giữa hai lệnh, nên có thể áp dụng tối ưu loại bỏ biểu thức con chung (Common Subexpression Elimination).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 36",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q37",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 9,
      "level": 3,
      "dedupKey": "cho hàm phân tích cú pháp danh sách các chỉ số của ngôn ngữ kpl cần điền nội dung nào cho dãy void c|if lookahead tokentype sb lsel|if lookahead tokentype tk ident|while lookahead tokentype sb lpar|while lookahead tokentype sb lsel",
      "stem": "Cho hàm phân tích cú pháp danh sách các chỉ số của ngôn ngữ KPL. Cần điền nội dung nào cho dãy #####?\nvoid compileIndexes(void) {\n  #####\n  {eat(SB_LSEL); compileExpression();\n  eat(SB_RSEL);}\n}",
      "explanation": "KPL hỗ trợ mảng nhiều chiều với cặp dấu chỉ số `(.` (`SB_LSEL`) và `.)` (`SB_RSEL`) lặp lại 0 hoặc nhiều lần, nên cần vòng lặp `while (lookAhead->tokenType == SB_LSEL)`.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 37",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "if (lookAhead->tokenType == SB_LSEL)"
        },
        {
          "id": "b",
          "text": "while (lookAhead->tokenType == SB_LSEL)"
        },
        {
          "id": "c",
          "text": "while (lookAhead->tokenType == SB_LPAR)"
        },
        {
          "id": "d",
          "text": "if (lookAhead->tokenType == TK_IDENT)"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b1-q38",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 13,
      "level": 3,
      "dedupKey": "lựa chọn nào dưới đây là đúng về sự tương ứng của các công cụ ở nhóm 1 với các giai đoạn của compile|a 2 b 1 c 4 d 3|a 3 b 1 c 4 d 2|a 3 b 4 c 1 d 2|a 4 b 1 c 2 d 3",
      "stem": "Lựa chọn nào dưới đây là đúng về sự tương ứng của các công cụ ở Nhóm 1 với các giai đoạn của compiler ở Nhóm 2?\nNhóm 1:\nA. Biểu thức chính quy\nB. Ôtômat đẩy xuống\nC. Đồ thị dòng điều khiển\nD. Phân phối thanh ghi\nNhóm 2:\n1. Phân tích cú pháp\n2. Sinh mã\n3. Phân tích từ vựng\n4. Tối ưu mã",
      "explanation": "Biểu thức chính quy ↔ Phân tích từ vựng (A-3); Ôtômat đẩy xuống ↔ Phân tích cú pháp (B-1); Đồ thị dòng điều khiển ↔ Tối ưu mã (C-4); Phân phối thanh ghi ↔ Sinh mã (D-2).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 38",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
      "note": "File gốc kèm bảng tóm tắt dưới đáp án D: A-3, B-1, C-4, D-2.",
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
      "fixedOrder": true,
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b1-q39",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 10,
      "level": 4,
      "dedupKey": "xét định nghĩa tựa cú pháp e e1 t e value e1 value t value e t e value t value t t1 f t value t1 val|160|20|40|80",
      "stem": "Xét định nghĩa tựa cú pháp:\nE → E1 & T   | E.value = E1.value * T.value\nE → T        | E.value = T.value\nT → T1 # F   | T.value = T1.value + F.value\nT → F        | T.value = F.value\nF → num      | F.value = num.lexvalue\nĐâu là giá trị thuộc tính value của biểu thức `2 & 3 # 5 & 6 # 4`, biết rằng thuộc tính lexvalue của số là giá trị của số đó do bộ phân tích từ vựng lưu trữ?",
      "explanation": "Toán tử `#` (phép cộng) nằm ở mức T nên có độ ưu tiên cao hơn `&` (phép nhân) ở mức E. Do đó biểu thức được tính là `2 * (3 + 5) * (6 + 4) = 2 * 8 * 10 = 160`.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 39",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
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
      "id": "tn-b1-q40",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 10,
      "level": 4,
      "dedupKey": "có bao nhiêu từ tố token và bao nhiêu từ vị lexeme trong đoạn chương trình dưới đây program ct1 var |10 từ tố và 13 từ vị|10 từ tố và 23 từ vị|12 từ tố và 13 từ vị|không lựa chọn nào ở trên là đúng",
      "stem": "Có bao nhiêu từ tố (token) và bao nhiêu từ vị (lexeme) trong đoạn chương trình dưới đây:\nprogram ct1;\nvar y:integer; z:integer;\nbegin\ny:= readI;\nz:=y;\nend.",
      "explanation": "Đếm theo loại phân biệt: 10 từ tố (`program`, `ident`, `;`, `var`, `:`, `integer`, `begin`, `:=`, `end`, `.`) và 13 từ vị (`program`, `ct1`, `;`, `var`, `y`, `:`, `integer`, `z`, `begin`, `:=`, `readI`, `end`, `.`). Con số 23 là tổng số lượt xuất hiện; nếu đếm theo lượt thì số từ tố cũng phải là 23, nên không ghép được với 10.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 1 · Câu 40",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 1",
      "note": "File gốc không gạch chân đáp án nào, nhưng ghi chú cuối câu liệt kê đúng 10 từ tố và 13 từ vị phân biệt. Đáp án này cũng khớp đáp án gốc của Tổng hợp Đề 2 câu 40.",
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
    },
    {
      "id": "tn-b2-q01",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 9,
      "level": 1,
      "dedupKey": "những công cụ nào dưới đây để biểu diễn cú pháp của ngôn ngữ lập trình|biểu thức chính quy|dạng chuẩn bnf|sơ đồ cú pháp|ôtômat tuyến tính giới nội",
      "stem": "Những công cụ nào dưới đây để biểu diễn cú pháp của ngôn ngữ lập trình?",
      "explanation": "Dạng chuẩn BNF (và EBNF) cùng sơ đồ cú pháp (syntax diagram) là hai công cụ phổ biến để biểu diễn cú pháp của ngôn ngữ lập trình. Biểu thức chính quy dùng cho từ vựng; ôtômat tuyến tính giới nội tương ứng văn phạm cảm ngữ cảnh.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 1",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "multi",
      "partial": true,
      "options": [
        {
          "id": "a",
          "text": "Ôtômat tuyến tính giới nội"
        },
        {
          "id": "b",
          "text": "Biểu thức chính quy"
        },
        {
          "id": "c",
          "text": "Dạng chuẩn BNF"
        },
        {
          "id": "d",
          "text": "Sơ đồ cú pháp"
        }
      ],
      "answer": [
        "c",
        "d"
      ]
    },
    {
      "id": "tn-b2-q02",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 6,
      "level": 1,
      "dedupKey": "trong những ký hiệu được mô tả dưới đây ký hiệu nào có thể xuất hiện trong stack d1 của bộ phân tích|ký hiệu kết thúc|ký hiệu kết thúc xâu vào|ký hiệu xâu rỗng|số hiệu sản xuất",
      "stem": "Trong những ký hiệu được mô tả dưới đây, ký hiệu nào có thể xuất hiện trong stack D1 của bộ phân tích cú pháp từ trên xuống quay lui?",
      "explanation": "Trong bộ phân tích từ trên xuống quay lui (hình trạng `(q, i, α, β)`), stack lịch sử D1 (`α`) lưu các ký hiệu kết thúc đã đối khớp và các ký hiệu không kết thúc kèm chỉ số lựa chọn (`A_j`).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 2",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Ký hiệu xâu rỗng"
        },
        {
          "id": "b",
          "text": "Ký hiệu kết thúc xâu vào"
        },
        {
          "id": "c",
          "text": "Ký hiệu kết thúc"
        },
        {
          "id": "d",
          "text": "Số hiệu sản xuất"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b2-q03",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 6,
      "level": 1,
      "dedupKey": "bộ phân tích cú pháp lr thuộc|dưới lên|lùi|tiến|trên xuống",
      "stem": "Bộ phân tích cú pháp LR thuộc",
      "explanation": "LR (Left-to-right scan, Rightmost derivation in reverse) là phương pháp phân tích cú pháp từ dưới lên (bottom-up).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 3",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Trên xuống"
        },
        {
          "id": "b",
          "text": "Dưới lên"
        },
        {
          "id": "c",
          "text": "Lùi"
        },
        {
          "id": "d",
          "text": "Tiến"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b2-q04",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 7,
      "level": 1,
      "dedupKey": "xử lý nào dưới đây để khử đệ quy trái|chuyển đệ quy trái thành đệ quy phải|không được thêm ký hiệu không kết thúc m|loại bỏ một số sản xuất không đệ quy trá|thêm ký hiệu kết thúc mới",
      "stem": "Xử lý nào dưới đây để khử đệ quy trái:",
      "explanation": "Khử đệ quy trái biến đổi `A → Aα | β` thành `A → βA'`, `A' → αA' | ε`, tức chuyển đệ quy trái thành đệ quy phải.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 4",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Thêm ký hiệu kết thúc mới"
        },
        {
          "id": "b",
          "text": "Chuyển đệ quy trái thành đệ quy phải"
        },
        {
          "id": "c",
          "text": "Loại bỏ một số sản xuất không đệ quy trái"
        },
        {
          "id": "d",
          "text": "Không được thêm ký hiệu không kết thúc mới"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b2-q05",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 3,
      "level": 3,
      "dedupKey": "trong các văn phạm dưới đây văn phạm nào nhập nhằng|s 0s s s s 1|s aaa a aa a a|s asb s bsa s c|s f s s f f a",
      "stem": "Trong các văn phạm dưới đây, văn phạm nào nhập nhằng?",
      "explanation": "Văn phạm A có luật `S → S` dùng lặp lại được tùy ý (`S ⇒ S ⇒ 1`, `S ⇒ S ⇒ S ⇒ 1`, …), nên xâu `1` có vô số cây phân tích cú pháp: A nhập nhằng. Với văn phạm B, xâu `aaaa` có 2 cây khác nhau: tách thành `(aa)a(a)` và `(a)a(aa)`, nên B cũng nhập nhằng. C và D không nhập nhằng.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 5",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "note": "File gốc chỉ gạch chân B. Đề in S → S ở phương án A; đây có thể là lỗi in, nhưng xét đúng như đề đang in thì A cũng nhập nhằng.",
      "answerMismatch": true,
      "sourceAnswer": [
        "b"
      ],
      "type": "multi",
      "partial": true,
      "options": [
        {
          "id": "a",
          "text": "S → 0S, S → S, S → 1"
        },
        {
          "id": "b",
          "text": "S → AaA, A → Aa, A → a"
        },
        {
          "id": "c",
          "text": "S → F, S → (S + F), F → a"
        },
        {
          "id": "d",
          "text": "S → aSb, S → bSa, S → c"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "a",
        "b"
      ]
    },
    {
      "id": "tn-b2-q06",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 1,
      "level": 1,
      "dedupKey": "một lập trình viên viết nhầm chương trình thành nhân hai số thay vì chia hai số đó loại trình dịch n|compiler|cả compiler lẫn interpreter|interpreter|không loại trình dịch nào",
      "stem": "Một lập trình viên viết nhầm chương trình thành nhân hai số thay vì chia hai số đó, loại trình dịch nào dưới đây phát hiện được lỗi này?",
      "explanation": "Viết nhầm phép nhân thay cho phép chia là lỗi logic (sai ý định bài toán chứ không sai cú pháp hay ngữ nghĩa tĩnh), nên không loại trình dịch nào phát hiện được.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 6",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Interpreter"
        },
        {
          "id": "b",
          "text": "Compiler"
        },
        {
          "id": "c",
          "text": "Cả compiler lẫn interpreter"
        },
        {
          "id": "d",
          "text": "Không loại trình dịch nào"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "tn-b2-q07",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 3,
      "level": 3,
      "dedupKey": "văn phạm a aa a không thích hợp cho phân tích cú pháp từ trên xuống vì|là văn phạm thứ bậc toán tử|nhập nhằng|đệ quy phải|đệ quy trái",
      "stem": "Văn phạm `A → AA | (A) | ε` không thích hợp cho phân tích cú pháp từ trên xuống vì",
      "explanation": "Sản xuất `A → AA` có đệ quy trái trực tiếp, gây lặp vô hạn cho bộ phân tích cú pháp từ trên xuống. (Ngoài ra văn phạm này cũng nhập nhằng, nhưng đệ quy trái là nguyên nhân trực tiếp đặc trưng với phân tích trên xuống.)",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 7",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Là văn phạm thứ bậc toán tử"
        },
        {
          "id": "b",
          "text": "Đệ quy phải"
        },
        {
          "id": "c",
          "text": "Đệ quy trái"
        },
        {
          "id": "d",
          "text": "Nhập nhằng"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b2-q08",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 3,
      "level": 3,
      "dedupKey": "văn phạm s aaa a aa a a có nhập nhằng không|có|không",
      "stem": "Văn phạm `S → AaA, A → Aa, A → a` có nhập nhằng không?",
      "explanation": "Có, vì xâu `aaaa` có hai cách phân tích khác nhau: `A1 = aa, A2 = a` và `A1 = a, A2 = aa`, ứng với hai cây cú pháp khác nhau.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 8",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Có"
        },
        {
          "id": "b",
          "text": "Không"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "tn-b2-q09",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 5,
      "level": 2,
      "dedupKey": "công cụ nào dưới đây thích hợp nhất để mô tả các từ tố của một ngôn ngữ lập trình|biểu thức chính quy|bộ phân tích từ vựng|văn phạm chính quy|ôtômat hữu hạn",
      "stem": "Công cụ nào dưới đây thích hợp nhất để mô tả các từ tố của một ngôn ngữ lập trình?",
      "explanation": "Biểu thức chính quy là công cụ thích hợp nhất để mô tả cấu trúc các từ tố (token). (File gốc gõ nhầm 'từ tự' thay cho 'từ tố'.)",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 9",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Bộ phân tích từ vựng"
        },
        {
          "id": "b",
          "text": "Ôtômat hữu hạn"
        },
        {
          "id": "c",
          "text": "Biểu thức chính quy"
        },
        {
          "id": "d",
          "text": "Văn phạm chính quy"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b2-q10",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 6,
      "level": 1,
      "dedupKey": "thành phần thứ mấy trong bộ phân tích cú pháp trên xuống quay lui có thể chứa tất cả các ký hiệu của|1|2|3|4",
      "stem": "Thành phần thứ mấy trong bộ phân tích cú pháp trên xuống quay lui có thể chứa tất cả các ký hiệu của văn phạm?",
      "explanation": "Hình trạng của bộ phân tích trên xuống quay lui gồm 4 thành phần `(q, i, α, β)`: (1) trạng thái q, (2) vị trí con trỏ vào i, (3) stack lịch sử D1 (α), (4) stack D2 (β) lưu phần dạng câu còn lại cần đối khớp — có thể chứa mọi ký hiệu (cả kết thúc lẫn không kết thúc) của văn phạm.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 10",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "1"
        },
        {
          "id": "b",
          "text": "2"
        },
        {
          "id": "c",
          "text": "3"
        },
        {
          "id": "d",
          "text": "4"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "tn-b2-q11",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 3,
      "level": 1,
      "dedupKey": "văn phạm sinh ra 2 cây phân tích cú pháp cho một xâu nào đó gọi là|nhập nhằng|phi ngữ cảnh|tuyến tính|đơn nghĩa",
      "stem": "Văn phạm sinh ra 2 cây phân tích cú pháp cho một xâu nào đó gọi là",
      "explanation": "Theo định nghĩa, một văn phạm là nhập nhằng (ambiguous) nếu tồn tại ít nhất một xâu trong ngôn ngữ của nó có từ 2 cây phân tích cú pháp khác nhau trở lên.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 11",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Đơn nghĩa"
        },
        {
          "id": "b",
          "text": "Nhập nhằng"
        },
        {
          "id": "c",
          "text": "Phi ngữ cảnh"
        },
        {
          "id": "d",
          "text": "Tuyến tính"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b2-q12",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 13,
      "level": 2,
      "dedupKey": "cấu trúc dữ liệu nào là thích hợp nhất để lưu trữ mã đích|danh sách liên kết|mảng|stack|tệp",
      "stem": "Cấu trúc dữ liệu nào là thích hợp nhất để lưu trữ mã đích?",
      "explanation": "Mã đích (target code) đầu ra của trình biên dịch được lưu trữ lâu dài dưới dạng tệp (file) để liên kết và thực thi.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 12",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Mảng"
        },
        {
          "id": "b",
          "text": "Stack"
        },
        {
          "id": "c",
          "text": "Tệp"
        },
        {
          "id": "d",
          "text": "Danh sách liên kết"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b2-q13",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 6,
      "level": 1,
      "dedupKey": "kết quả của bộ phân tích cú pháp bottom up quay lui là|nghịch đảo của phân tích phải|nghịch đảo của phân tích trái|phân tích phải|phân tích trái",
      "stem": "Kết quả của bộ phân tích cú pháp bottom up quay lui là",
      "explanation": "Bộ phân tích cú pháp từ dưới lên (bottom-up) xây dựng suy dẫn phải theo chiều ngược lại, tức cho ra kết quả là phân tích phải (right parse).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 13",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Phân tích phải"
        },
        {
          "id": "b",
          "text": "Nghịch đảo của phân tích phải"
        },
        {
          "id": "c",
          "text": "Nghịch đảo của phân tích trái"
        },
        {
          "id": "d",
          "text": "Phân tích trái"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "tn-b2-q14",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 6,
      "level": 1,
      "dedupKey": "phân tích phải là|dãy số nguyên là số thứ tự của các sản x|dãy số nguyên là số thứ tự của các sản x|không là đối tượng nào nói trên|nghịch đảo của dãy số nguyên là số thứ t",
      "stem": "Phân tích phải là",
      "explanation": "Theo định nghĩa trong bài giảng IT3323, phân tích phải (right parse) là nghịch đảo của dãy số thứ tự các sản xuất được dùng trong một suy dẫn phải.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 14",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Nghịch đảo của dãy số nguyên là số thứ tự của các sản xuất được dùng trong suy dẫn phải"
        },
        {
          "id": "b",
          "text": "Dãy số nguyên là số thứ tự của các sản xuất không đệ quy được dùng trong suy dẫn trái"
        },
        {
          "id": "c",
          "text": "Dãy số nguyên là số thứ tự của các sản xuất được dùng trong suy dẫn phải"
        },
        {
          "id": "d",
          "text": "Không là đối tượng nào nói trên"
        }
      ],
      "answer": [
        "a"
      ],
      "fixedOrder": true
    },
    {
      "id": "tn-b2-q15",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 11,
      "level": 1,
      "dedupKey": "đầu vào của bộ sinh phân tích từ vựng là|chương trình nguồn|chương trình viết trên mã trung gian|tập các định nghĩa chính quy|văn phạm chính quy",
      "stem": "Đầu vào của bộ sinh phân tích từ vựng là",
      "explanation": "Bộ sinh phân tích từ vựng (như Lex/Flex) nhận đầu vào là đặc tả từ vựng gồm tập các định nghĩa chính quy (regular definitions) kèm hành động, và sinh ra mã nguồn bộ phân tích từ vựng.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 15",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Văn phạm chính quy"
        },
        {
          "id": "b",
          "text": "Tập các định nghĩa chính quy"
        },
        {
          "id": "c",
          "text": "Chương trình nguồn"
        },
        {
          "id": "d",
          "text": "Chương trình viết trên mã trung gian"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b2-q16",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 3,
      "level": 1,
      "dedupKey": "một văn phạm là vô nghĩa nếu|tập ký hiệu kết thúc và tập ký hiệu khôn|tồn tại vế phải của một sản xuất không c|tồn tại vế trái của một sản xuất là ký h|tồn tại vế trái của sản xuất chứa nhiều ",
      "stem": "Một văn phạm là vô nghĩa nếu",
      "explanation": "Theo định nghĩa văn phạm hình thức G = (N, T, P, S), điều kiện bắt buộc là N ∩ T = ∅ (tập ký hiệu không kết thúc và tập ký hiệu kết thúc không có phần tử chung).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 16",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Tồn tại vế phải của một sản xuất không chứa ký hiệu kết thúc"
        },
        {
          "id": "b",
          "text": "Tồn tại vế trái của sản xuất chứa nhiều hơn một ký hiệu"
        },
        {
          "id": "c",
          "text": "Tập ký hiệu kết thúc và tập ký hiệu không kết thúc có chứa ký hiệu chung"
        },
        {
          "id": "d",
          "text": "Tồn tại vế trái của một sản xuất là ký hiệu kết thúc"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b2-q17",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 10,
      "level": 3,
      "dedupKey": "cho lệnh kpl a 1 nếu thay dấu chấm phẩy bằng dấu chấm hỏi thì lỗi nào sẽ xảy ra|lỗi cú pháp|lỗi ngữ nghĩa|lỗi trong quá trình sinh mã|lỗi từ vựng",
      "stem": "Cho lệnh KPL `a:=1;` Nếu thay dấu chấm phẩy bằng dấu chấm hỏi thì lỗi nào sẽ xảy ra?",
      "explanation": "Ký tự `?` không thuộc bảng ký tự hợp lệ của ngôn ngữ KPL, nên ngay ở giai đoạn phân tích từ vựng, bộ quét sẽ báo lỗi từ vựng (`ERR_INVALIDSYMBOL`).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 17",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Lỗi cú pháp"
        },
        {
          "id": "b",
          "text": "Lỗi từ vựng"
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
        "b"
      ]
    },
    {
      "id": "tn-b2-q18",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 5,
      "level": 1,
      "dedupKey": "lớp văn phạm nào dưới đây tương đương với ôtômat hữu hạn|loại 0|loại 1|loại 2|loại 3",
      "stem": "Lớp văn phạm nào dưới đây tương đương với ôtômat hữu hạn?",
      "explanation": "Theo phân cấp Chomsky, văn phạm loại 3 (văn phạm chính quy) tương đương với ôtômat hữu hạn.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 18",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Loại 1"
        },
        {
          "id": "b",
          "text": "Loại 0"
        },
        {
          "id": "c",
          "text": "Loại 2"
        },
        {
          "id": "d",
          "text": "Loại 3"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "tn-b2-q19",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 8,
      "level": 3,
      "dedupKey": "cho văn phạm g id e p e với p bao gồm các sản xuất e e e e e e id điều nào dưới đây là đúng với văn |văn phạm không là ll 1 nhưng là ll 2|văn phạm là ll 1|văn phạm là nhập nhằng|văn phạm là đơn nghĩa",
      "stem": "Cho văn phạm G = ({+, *, (, ), id}, {E}, P, E) với P bao gồm các sản xuất: E → E + E | E * E | (E) | id. Điều nào dưới đây là đúng với văn phạm G?",
      "explanation": "Văn phạm G không phân cấp độ ưu tiên và tính kết hợp của + và *, nên xâu như id + id * id có 2 cây phân tích cú pháp khác nhau. Do đó G là văn phạm nhập nhằng (và không là LL(k) với mọi k).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 19",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Văn phạm là nhập nhằng"
        },
        {
          "id": "b",
          "text": "Văn phạm không là LL(1) nhưng là LL(2)"
        },
        {
          "id": "c",
          "text": "Văn phạm là đơn nghĩa"
        },
        {
          "id": "d",
          "text": "Văn phạm là LL(1)"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "tn-b2-q20",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 4,
      "level": 2,
      "dedupKey": "khẳng định nào là sai về chương trình con trong ngôn ngữ kpl|các hàm chuẩn để đọc vào đều không có th|hàm không tham số khi khai báo không dùn|kiểu của tham số có thể là mảng nếu ta d|kiểu trả về của hàm chỉ có thể là char h",
      "stem": "Khẳng định nào là sai về chương trình con trong ngôn ngữ KPL?",
      "explanation": "Trong KPL, kiểu của tham số (BasicType) chỉ có thể là INTEGER hoặc CHAR, không cho phép kiểu mảng ngay cả khi đặt tên kiểu. Các khẳng định B, C, D đều đúng với đặc tả KPL.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 20",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Kiểu của tham số có thể là mảng nếu ta dùng một tên cho nó trong khai báo kiểu."
        },
        {
          "id": "b",
          "text": "Các hàm chuẩn để đọc vào đều không có tham số."
        },
        {
          "id": "c",
          "text": "Kiểu trả về của hàm chỉ có thể là char hoặc integer."
        },
        {
          "id": "d",
          "text": "Hàm không tham số khi khai báo không dùng cặp ngoặc đơn."
        }
      ],
      "fixedOrder": true,
      "answer": [
        "a"
      ]
    },
    {
      "id": "tn-b2-q21",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 6,
      "level": 2,
      "dedupKey": "loại văn phạm nào không thể phân tích cú pháp theo phương pháp từ dưới lên|chứa epsilon sản xuất|lr|nhập nhằng|đệ quy trái",
      "stem": "Loại văn phạm nào không thể phân tích cú pháp theo phương pháp từ dưới lên?",
      "explanation": "Theo giải thuật phân tích cú pháp từ dưới lên quay lui (và phân tích thứ bậc toán tử) trong môn IT3323, văn phạm không được chứa ε-sản xuất vì việc thu gọn ε có thể gây lặp vô hạn. (Lưu ý: với phân tích LR tiền định thì xử lý được ε-sản xuất nhưng không xử lý được văn phạm nhập nhằng.)",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 21",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "note": "Đáp án A đúng theo điều kiện giải thuật quay lui từ dưới lên trong slide môn học; lưu ý phân biệt với LR tiền định (không chấp nhận văn phạm nhập nhằng).",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Chứa epsilon sản xuất"
        },
        {
          "id": "b",
          "text": "Nhập nhằng"
        },
        {
          "id": "c",
          "text": "LR"
        },
        {
          "id": "d",
          "text": "Đệ quy trái"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "a"
      ]
    },
    {
      "id": "tn-b2-q22",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 1,
      "level": 2,
      "dedupKey": "dãy nào dưới đây chỉ một thứ tự đúng|assembler compiler linker preprocessor|assembler compiler preprocessor linker|compiler assembler preprocessor linker|preprocessor compiler assembler linker",
      "stem": "Dãy nào dưới đây chỉ một thứ tự đúng?",
      "explanation": "Chuỗi xử lý chương trình nguồn chuẩn gồm: Tiền xử lý (Preprocessor) → Biên dịch (Compiler) → Hợp dịch (Assembler) → Liên kết (Linker).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 22",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Compiler → Assembler → Preprocessor → Linker"
        },
        {
          "id": "b",
          "text": "Assembler → Compiler → Linker → Preprocessor"
        },
        {
          "id": "c",
          "text": "Assembler → Compiler → Preprocessor → Linker"
        },
        {
          "id": "d",
          "text": "Preprocessor → Compiler → Assembler → Linker"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "tn-b2-q23",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 1,
      "level": 1,
      "dedupKey": "ngôn ngữ visual foxpro còn có các công cụ cho phép tạo form báo cáo và viết chương trình thao tác dữ|2|3|4|5",
      "stem": "Ngôn ngữ Visual Foxpro còn có các công cụ cho phép tạo form, báo cáo và viết chương trình thao tác dữ liệu. Hãy cho biết Visual Foxpro thuộc thế hệ thứ mấy?",
      "explanation": "Visual FoxPro là ngôn ngữ thế hệ thứ 4 (4GL), hướng đến thao tác cơ sở dữ liệu, tạo biểu mẫu (form) và báo cáo.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 23",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "2"
        },
        {
          "id": "b",
          "text": "4"
        },
        {
          "id": "c",
          "text": "3"
        },
        {
          "id": "d",
          "text": "5"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b2-q24",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 4,
      "level": 3,
      "dedupKey": "cho văn phạm g viết trên ebnf boolexp true false boolexp or boolexp boolexp and boolexpr khẳng định |văn phạm g là nhập nhằng|văn phạm g là đơn nghĩa|văn phạm g tương đương với văn phạm bool|văn phạm g viết dưới dạng bnf là boolexp",
      "stem": "Cho văn phạm G viết trên EBNF:\nboolExp → true | false | boolExp {or boolExp} | boolExp {and boolExpr}\nKhẳng định nào dưới đây là không đúng?",
      "explanation": "Văn phạm G không phân định độ ưu tiên giữa 'or' và 'and' (và còn lặp {…}), nên xâu như 'true or false and true' có nhiều cây phân tích cú pháp khác nhau — tức là G nhập nhằng (B đúng). Do đó khẳng định KHÔNG đúng là C ('Văn phạm G là đơn nghĩa').",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 24",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "note": "File gốc gạch chân nhầm B ('Văn phạm G là nhập nhằng'), trong khi đề hỏi khẳng định KHÔNG đúng. Thực tế G là văn phạm nhập nhằng nên C mới là khẳng định sai.",
      "answerMismatch": true,
      "sourceAnswer": [
        "b"
      ],
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Văn phạm G viết dưới dạng BNF là:\n<boolExp> → 'true' | 'false' | <boolExp> 'or' <boolExp> | <boolExp> 'and' <boolExpr>"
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
          "text": "Văn phạm G tương đương với văn phạm:\n<boolExp> → <disjunction> | <disjunction> 'and' <boolExp>\n<disjunction> → <primitive> | <primitive> 'or' <disjunction>\n<primitive> → 'true' | 'false'"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b2-q25",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 11,
      "level": 1,
      "dedupKey": "thuộc tính kế thừa là thuộc tính nào dưới đây|code trong sinh mã trung gian|không thuộc tính nào nói trên|place trong sinh mã trung gian|val của biểu thức số học",
      "stem": "Thuộc tính kế thừa là thuộc tính nào dưới đây?",
      "explanation": "Các thuộc tính .val (giá trị biểu thức), .place (tên biến lưu kết quả) và .code (mã trung gian) đều là thuộc tính tổng hợp (tính từ dưới lên từ các nút con), không phải thuộc tính kế thừa.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 25",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": ".val của biểu thức số học"
        },
        {
          "id": "b",
          "text": ".place trong sinh mã trung gian"
        },
        {
          "id": "c",
          "text": "Không thuộc tính nào nói trên"
        },
        {
          "id": "d",
          "text": ".code trong sinh mã trung gian"
        }
      ],
      "answer": [
        "c"
      ],
      "fixedOrder": true
    },
    {
      "id": "tn-b2-q26",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 10,
      "level": 4,
      "dedupKey": "có bao nhiêu từ tố token và bao nhiêu từ vị lexeme trong đoạn chương trình dưới đây program ctl var |13 từ tố và 17 từ vị|13 từ tố và 18 từ vị|13 từ tố và 37 từ vị|15 từ tố và 20 từ vị",
      "stem": "Có bao nhiêu từ tố (token) và bao nhiêu từ vị (lexeme) trong đoạn chương trình dưới đây:\nprogram ctl;\nvar x:integer; y:integer; z:integer;\nbegin\nx := readI;\ny := readI;\nz := x + y;\ncall writeI(z);\nend.",
      "explanation": "Theo cách đếm trong ngân hàng đề (tính số loại từ tố phân biệt và số từ vị phân biệt, gộp 'end.' thành 1 đơn vị): có 13 loại từ tố (program, ident, ;, var, :, integer, begin, :=, +, call, (, ), end.) và 18 từ vị phân biệt (thay ident bằng 6 định danh ctl, x, y, z, readI, writeI: 13 - 1 + 6 = 18).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 26",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "note": "Lưu ý: trong bộ phân tích từ vựng chuẩn của KPL, 'end' (KW_END) và '.' (SB_PERIOD) là 2 từ tố tách biệt nên chặt chẽ là 14 loại từ tố, 19 từ vị phân biệt và 39 lượt xuất hiện; không có phương án nào ghi 14 và 19 nên chọn B theo quy ước của đề.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "13 từ tố và 17 từ vị"
        },
        {
          "id": "b",
          "text": "13 từ tố và 18 từ vị"
        },
        {
          "id": "c",
          "text": "13 từ tố và 37 từ vị"
        },
        {
          "id": "d",
          "text": "15 từ tố và 20 từ vị"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b2-q27",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 6,
      "level": 4,
      "dedupKey": "cho văn phạm s asb s c và xâu aacbb hình trạng nào là hình trạng ngay sau q 3 s1as1a sbb|b 3 s1as1a sbb|không lựa chọn nào đúng|q 3 s1as1as1 asbbb|q 3 s1as1as2 cbb",
      "stem": "Cho văn phạm S -> aSb, S -> c và xâu aacbb. Hình trạng nào là hình trạng ngay sau (q, 3, S1aS1a, Sbb#)?",
      "explanation": "Ở trạng thái tiến q, đỉnh stack D2 là ký hiệu không kết thúc S. Theo giải thuật quay lui từ trên xuống, ta luôn thử sản xuất đầu tiên của S là S1 (S → aSb) trước: đẩy S1 vào D1 thành S1aS1aS1 và thay S ở D2 bằng aSb thành aSbbb#, giữ nguyên trạng thái q và con trỏ i = 3.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 27",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "(q, 3, S1aS1aS2, cbb#)"
        },
        {
          "id": "b",
          "text": "(q, 3, S1aS1aS1, aSbbb#)"
        },
        {
          "id": "c",
          "text": "(b, 3, S1aS1a, Sbb#)"
        },
        {
          "id": "d",
          "text": "Không lựa chọn nào đúng"
        }
      ],
      "answer": [
        "b"
      ],
      "fixedOrder": true
    },
    {
      "id": "tn-b2-q28",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 13,
      "level": 1,
      "dedupKey": "giai đoạn nào trong compiler không phụ thuộc máy|phân tích cú pháp|sinh mã trung gian|sinh mã đích|tất cả các giai đoạn nói trên",
      "stem": "Giai đoạn nào trong compiler không phụ thuộc máy?",
      "explanation": "Phân tích cú pháp (B) và Sinh mã trung gian (D) thuộc phần tiền xử lý/front-end nên không phụ thuộc máy. Ngược lại, Sinh mã đích (C) phụ thuộc chặt chẽ vào kiến trúc máy đích (tập lệnh, thanh ghi), nên A ('Tất cả các giai đoạn nói trên') là sai.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 28",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "note": "File gốc gạch chân A ('Tất cả các giai đoạn nói trên'), nhưng phương án C ('Sinh mã đích') là giai đoạn phụ thuộc máy. Chỉ B và D không phụ thuộc máy.",
      "answerMismatch": true,
      "sourceAnswer": [
        "a"
      ],
      "type": "multi",
      "partial": true,
      "options": [
        {
          "id": "a",
          "text": "Tất cả các giai đoạn nói trên"
        },
        {
          "id": "b",
          "text": "Phân tích cú pháp"
        },
        {
          "id": "c",
          "text": "Sinh mã đích"
        },
        {
          "id": "d",
          "text": "Sinh mã trung gian"
        }
      ],
      "answer": [
        "b",
        "d"
      ],
      "fixedOrder": true
    },
    {
      "id": "tn-b2-q29",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 13,
      "level": 1,
      "dedupKey": "lệnh nào dưới đây có mô tả s t 2 b s t 3 pc s t 4 base p b t 1 pc q với t là đỉnh stack|call|ef|ep|eq",
      "stem": "Lệnh nào dưới đây có mô tả: s[t+2]:=b; s[t+3]:=pc; s[t+4]:=base(p); b:=t+1; pc:=q; với t là đỉnh stack",
      "explanation": "Trong máy ảo KPL, lệnh CALL p, q lưu liên kết động (b), địa chỉ trở về (pc), liên kết tĩnh (base(p)) vào bản ghi kích hoạt mới, cập nhật b := t + 1 và nhảy tới địa chỉ q.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 29",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "EQ"
        },
        {
          "id": "b",
          "text": "EF"
        },
        {
          "id": "c",
          "text": "EP"
        },
        {
          "id": "d",
          "text": "CALL"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "tn-b2-q30",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 7,
      "level": 4,
      "dedupKey": "cho văn phạm a x c b b z a x c y b z trong đó a b c là tập ký hiệu không kết thúc a là ký hiệu đầu g|ax|e|lỗi|xcb",
      "stem": "Cho văn phạm:\nA -> x C B\nB -> z | A x\nC -> y B z | ε\ntrong đó {A, B, C} là tập ký hiệu không kết thúc, A là ký hiệu đầu. Giá trị của ô M[C, $] trong bảng phân tích tiền định là",
      "explanation": "Ta có FIRST(A) = {x}, FIRST(B) = {x, z} (B không sinh ε). Từ A → x C B suy ra FOLLOW(C) = FIRST(B) = {x, z}, không chứa $. Do đó sản xuất C → ε chỉ điền vào M[C, x] và M[C, z], còn ô M[C, $] trống (Lỗi).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 30",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Lỗi"
        },
        {
          "id": "b",
          "text": "E"
        },
        {
          "id": "c",
          "text": "Ax"
        },
        {
          "id": "d",
          "text": "XCB"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "tn-b2-q31",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 2,
      "level": 1,
      "dedupKey": "ngôn ngữ nào dưới đây có trình dịch hoàn toàn là compiler|pascal|python|ruby|visual basic",
      "stem": "Ngôn ngữ nào dưới đây có trình dịch hoàn toàn là compiler?",
      "explanation": "Pascal là ngôn ngữ biên dịch (compiler), dịch mã nguồn trực tiếp sang mã máy; trong khi Python, Ruby và Visual Basic truyền thống dùng thông dịch hoặc biên dịch ra mã trung gian rồi thông dịch.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 31",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "PYTHON"
        },
        {
          "id": "b",
          "text": "PASCAL"
        },
        {
          "id": "c",
          "text": "RUBY"
        },
        {
          "id": "d",
          "text": "VISUAL BASIC"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b2-q32",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 6,
      "level": 1,
      "dedupKey": "thành phần nào dưới đây không thuộc hình trạng của giải thuật phân tích cú pháp dưới lên quay lui|dạng câu trái|lịch sử gạt thu gọn|trạng thái hiện hành|vị trí ký hiệu đang xét",
      "stem": "Thành phần nào dưới đây không thuộc hình trạng của giải thuật phân tích cú pháp dưới lên quay lui?",
      "explanation": "Hình trạng của giải thuật phân tích từ dưới lên quay lui gồm 4 thành phần: (trạng thái hiện hành, vị trí ký hiệu đang xét, lịch sử gạt - thu gọn D1, xâu ký hiệu trên stack D2 tương ứng với dạng câu phải). Nó không chứa 'Dạng câu trái'.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 32",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Lịch sử gạt - thu gọn"
        },
        {
          "id": "b",
          "text": "Trạng thái hiện hành"
        },
        {
          "id": "c",
          "text": "Dạng câu trái"
        },
        {
          "id": "d",
          "text": "Vị trí ký hiệu đang xét"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b2-q33",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 9,
      "level": 1,
      "dedupKey": "xử lý nào có trong bộ phân tích cú pháp theo phương pháp đệ quy trên xuống cho một tập các sơ đồ cú |mỗi chu trình được chuyển thành câu lệnh|mỗi ký hiệu không kết thúc trên sơ đồ đư|mỗi ký hiệu kết thúc trên sơ đồ được chu|mỗi nhánh của sơ đồ chuyển thành một lời",
      "stem": "Xử lý nào có trong bộ phân tích cú pháp theo phương pháp đệ quy trên xuống cho một tập các sơ đồ cú pháp của một ngôn ngữ lập trình?",
      "explanation": "Khi cài đặt bộ phân tích cú pháp đệ quy trên xuống từ sơ đồ cú pháp: mỗi sơ đồ (ứng với 1 ký hiệu không kết thúc) là một thủ tục, mỗi ký hiệu không kết thúc trên sơ đồ thành một lời gọi thủ tục, ký hiệu kết thúc thành thao tác đối chiếu từ tố (eat), nhánh thành lệnh rẽ nhánh (if/switch), chu trình thành vòng lặp (while).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 33",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Mỗi ký hiệu không kết thúc trên sơ đồ được chuyển thành một lời gọi thủ tục"
        },
        {
          "id": "b",
          "text": "Mỗi ký hiệu kết thúc trên sơ đồ được chuyển thành một đoạn đối chiếu với các sản xuất của văn phạm"
        },
        {
          "id": "c",
          "text": "Mỗi nhánh của sơ đồ chuyển thành một lời gọi thủ tục"
        },
        {
          "id": "d",
          "text": "Mỗi chu trình được chuyển thành câu lệnh lặp hoặc một đoạn đối chiếu từ tố phụ thuộc nút tròn hay nút chữ nhật đứng ở đầu chu trình"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "tn-b2-q34",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 3,
      "level": 3,
      "dedupKey": "cho văn phạm e e f f e f f f f id khẳng định nào dưới đây là đúng|có thứ tự ưu tiên cao hơn|có thứ tự ưu tiên cao hơn|có tứ tự ưu tiên cao hơn|và có cùng thứ tự ưu tiên",
      "stem": "Cho văn phạm E -> E * F | F + E | F, F -> F - F | id. Khẳng định nào dưới đây là đúng?",
      "explanation": "Toán tử - nằm ở mức F (gần lá/id hơn) nên có độ ưu tiên cao hơn cả * và + (cùng nằm ở mức E). Do đó - có thứ tự ưu tiên cao hơn *.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 34",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "+ và - có cùng thứ tự ưu tiên"
        },
        {
          "id": "b",
          "text": "- có tứ tự ưu tiên cao hơn *"
        },
        {
          "id": "c",
          "text": "+ có thứ tự ưu tiên cao hơn *"
        },
        {
          "id": "d",
          "text": "* có thứ tự ưu tiên cao hơn +"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b2-q35",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 11,
      "level": 3,
      "dedupKey": "các lệnh dưới đây lệnh nào viết bằng mã ba địa chỉ được giới thiệu|a t i b|t i 1 i|t i 1 x|t i y",
      "stem": "Các lệnh dưới đây, lệnh nào viết bằng mã ba địa chỉ được giới thiệu?",
      "explanation": "Lệnh gán chỉ số trong mã ba địa chỉ chỉ có dạng x[i] := y hoặc x := y[i] (không kết hợp thêm phép toán số học trong cùng một lệnh). Do đó chỉ C (T[i]:=y) đúng dạng mã ba địa chỉ.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 35",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "A:=t[i]+b"
        },
        {
          "id": "b",
          "text": "T[i]:=1 + i"
        },
        {
          "id": "c",
          "text": "T[i]:=y"
        },
        {
          "id": "d",
          "text": "T[i+1]:=x"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b2-q36",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 12,
      "level": 1,
      "dedupKey": "đồ thị cho thấy mối liên hệ giữa các khối cơ sở gọi là gì|control flow graph|directed acyclic graph|hamiltonian graph|view graph",
      "stem": "Đồ thị cho thấy mối liên hệ giữa các khối cơ sở gọi là gì?",
      "explanation": "Đồ thị dòng điều khiển (Control Flow Graph - CFG) biểu diễn các khối cơ sở (đỉnh) và luồng chuyển điều khiển giữa chúng (cung có hướng).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 36",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Directed acyclic graph"
        },
        {
          "id": "b",
          "text": "Hamiltonian graph"
        },
        {
          "id": "c",
          "text": "View graph"
        },
        {
          "id": "d",
          "text": "Control flow graph"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "tn-b2-q37",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 5,
      "level": 1,
      "dedupKey": "từ tố nào sau đây có thể được bộ phân tích từ vựng kpl nhận diện mà không cần đọc dư một ký tự|||begin|định danh",
      "stem": "Từ tố nào sau đây có thể được bộ phân tích từ vựng KPL nhận diện mà không cần đọc dư một ký tự?",
      "explanation": "Định danh, từ khóa (Begin) và toán tử '<' đều phải đọc thêm 1 ký tự phía sau để xác định điểm kết thúc (hoặc phân biệt '<' với '<='). Riêng '<=' khi đã đọc đủ 2 ký tự '<' và '=' thì xác định ngay là SB_LE mà không cần nhìn trước thêm ký tự nào.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 37",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Định danh"
        },
        {
          "id": "b",
          "text": "<="
        },
        {
          "id": "c",
          "text": "<"
        },
        {
          "id": "d",
          "text": "Begin"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b2-q38",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 6,
      "level": 1,
      "dedupKey": "phương pháp phân tích earley sinh ra|nghịch đảo của phân tích phải|nghịch đảo của phân tích trái|phân tích phải|phân tích trái",
      "stem": "Phương pháp phân tích Earley sinh ra",
      "explanation": "Theo giáo trình Aho & Ullman và bài giảng IT3323, giải thuật phân tích Earley xây dựng phân tích phải (right parse) cho xâu vào.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 38",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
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
          "text": "Nghịch đảo của phân tích trái"
        },
        {
          "id": "d",
          "text": "Nghịch đảo của phân tích phải"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "tn-b2-q39",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 5,
      "level": 2,
      "dedupKey": "đâu là thứ tự đúng của các quá trình trong compiler|phân tích cú pháp sinh mã phân tích từ v|phân tích từ vựng phân tích cú pháp sinh|sinh mã phân tích cú pháp phân tích từ v",
      "stem": "Đâu là thứ tự đúng của các quá trình trong compiler?",
      "explanation": "Thứ tự các giai đoạn trong trình biên dịch là: Phân tích từ vựng => Phân tích cú pháp => (Phân tích ngữ nghĩa, tối ưu) => Sinh mã.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 39",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "note": "Đề gốc chỉ có 3 phương án A, B, C.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Sinh mã => Phân tích cú pháp => Phân tích từ vựng"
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
      "fixedOrder": true,
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b2-q40",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 7,
      "level": 3,
      "dedupKey": "cho văn phạm s aabb baab a s b s kết quả nào dưới đây là đúng|first a a b first b a b follow a a b fol|first a first b a b follow a a b follow |first a first b a b follow a a b follow |first a first b a b follow a a b follow ",
      "stem": "Cho văn phạm\nS -> aAbB | bAaB | ε\nA -> S\nB -> S\nKết quả nào dưới đây là đúng?",
      "explanation": "FIRST(S) = {a, b, ε} nên FIRST(A) = FIRST(B) = {a, b, ε}. Từ S → aAbB và S → bAaB có FOLLOW(A) = {a, b} và FOLLOW(S) ⊆ FOLLOW(B). Từ A → S và B → S có FOLLOW(A) ⊆ FOLLOW(S), FOLLOW(B) ⊆ FOLLOW(S), cùng $ ∈ FOLLOW(S) nên FOLLOW(S) = FOLLOW(B) = {a, b, $}.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 40",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "FIRST(A) = FIRST(B) = {a, b, ε}, FOLLOW(A) = {a, b}, FOLLOW(B) = {a, b, $}"
        },
        {
          "id": "b",
          "text": "FIRST(A) = {a, b, $}, FIRST(B) = {a, b, ε}, FOLLOW(A) = {a, b}, FOLLOW(B) = {$}"
        },
        {
          "id": "c",
          "text": "FIRST(A) = FIRST(B) = {a, b, ε}, FOLLOW(A) = {a, b}, FOLLOW(B) = Ø"
        },
        {
          "id": "d",
          "text": "FIRST(A) = FIRST(B) = {a, b, ε}, FOLLOW(A) = {a, b}, FOLLOW(B) = {a, b}"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "tn-b2-q41",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 6,
      "level": 1,
      "dedupKey": "phương pháp phân tích dưới lên gạt thu gọn shift reduce có thể gặp xung đột|chỉ khi có 2 khả năng gạt và thu gọn|chỉ khi có các khả năng gạt ký hiệu khác|chỉ trong trường hợp thu gọn với các vế |khi có 2 khả năng gạt với thu gọn và khi",
      "stem": "Phương pháp phân tích dưới lên gạt - thu gọn (shift - reduce) có thể gặp xung đột ...",
      "explanation": "Phân tích gạt - thu gọn (shift-reduce) có hai loại xung đột: xung đột gạt/thu gọn (shift/reduce) và xung đột thu gọn/thu gọn (reduce/reduce).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 41",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Chỉ khi có 2 khả năng gạt và thu gọn"
        },
        {
          "id": "b",
          "text": "Chỉ trong trường hợp thu gọn với các vế phải khác nhau"
        },
        {
          "id": "c",
          "text": "Chỉ khi có các khả năng gạt ký hiệu khác nhau"
        },
        {
          "id": "d",
          "text": "Khi có 2 khả năng gạt với thu gọn và khi thu gọn với các vế phải khác nhau"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "tn-b2-q42",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 2,
      "level": 1,
      "dedupKey": "từ khoá nào dưới đây có thể thay thế op trong lệnh máy op p q nếu mô tả của lệnh là t t 1 s t s base|la|lc|li|lv",
      "stem": "Từ khoá nào dưới đây có thể thay thế OP trong lệnh máy: OP p q nếu mô tả của lệnh là t:=t+1; s[t]:=s[base(p)+q]; (t là đỉnh stack)",
      "explanation": "Lệnh LV p, q (Load Value) đẩy giá trị tại ô nhớ s[base(p)+q] lên đỉnh stack: t:=t+1; s[t]:=s[base(p)+q]. (LA đẩy địa chỉ base(p)+q, LC đẩy hằng q, LI đọc gián tiếp s[t]:=s[s[t]]).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 42",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "LV"
        },
        {
          "id": "b",
          "text": "LC"
        },
        {
          "id": "c",
          "text": "LA"
        },
        {
          "id": "d",
          "text": "LI"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "tn-b2-q43",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 6,
      "level": 1,
      "dedupKey": "kết quả của bộ phân tích cú pháp trên xuống là|nghịch đảo của phân tích phải|nghịch đảo của phân tích trái|phân tích phải|phân tích trái",
      "stem": "Kết quả của bộ phân tích cú pháp trên xuống là",
      "explanation": "Bộ phân tích cú pháp từ trên xuống luôn mở rộng ký hiệu không kết thúc ngoài cùng bên trái trước, nên kết quả là phân tích trái (suy dẫn trái).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 43",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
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
          "text": "Nghịch đảo của phân tích trái"
        },
        {
          "id": "d",
          "text": "Nghịch đảo của phân tích phải"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b2-q44",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 2,
      "level": 1,
      "dedupKey": "khai báo hằng nào dưới đây là đúng cú pháp của kpl|const i 1 j 2|const i 1 j i|const i 1 j i 1|const i 1 j i 2",
      "stem": "Khai báo hằng nào dưới đây là đúng cú pháp của KPL?",
      "explanation": "Trong KPL, khai báo hằng có dạng Ident = Constant; với Constant là hằng số nguyên/ký tự hoặc tên hằng có thể kèm dấu + hoặc - một ngôi (không cho phép biểu thức cộng như I+1, không dùng dấu phẩy ngăn cách hay dấu :=). Chỉ D đúng cú pháp.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 44",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "CONST I=1,J=2;"
        },
        {
          "id": "b",
          "text": "CONST I=1; J=I+1;"
        },
        {
          "id": "c",
          "text": "CONST I:=1; J:= I+2;"
        },
        {
          "id": "d",
          "text": "CONST I=-1; J=I;"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "tn-b2-q45",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 2,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là đúng trong ngôn ngữ kpl|bắt buộc khai báo thủ tục trước khai báo|chương trình bắt buộc phải có dòng đầu c|chương trình không thể không có phần kha|sau khi khai báo biến vẫn có thể viết kh",
      "stem": "Khẳng định nào dưới đây là đúng trong ngôn ngữ KPL?",
      "explanation": "Cú pháp KPL: Program ::= PROGRAM Ident ; Block . nên bắt buộc phải có phần đầu PROGRAM <tên>;. Các phần khai báo CONST, TYPE, VAR, chương trình con đều có thể vắng mặt và phải theo đúng thứ tự đó; hàm và thủ tục có thể khai báo xen kẽ.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 45",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Bắt buộc khai báo thủ tục trước khai báo hàm."
        },
        {
          "id": "b",
          "text": "Chương trình bắt buộc phải có dòng đầu chứa tên chương trình."
        },
        {
          "id": "c",
          "text": "Chương trình không thể không có phần khai báo (hằng, kiểu, biến, chương trình con)."
        },
        {
          "id": "d",
          "text": "Sau khi khai báo biến vẫn có thể viết khai báo hằng bắt đầu bằng từ khóa CONST"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b2-q46",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 3,
      "level": 1,
      "dedupKey": "trong các văn phạm dưới đây văn phạm nào ở dạng chuẩn chomsky|x y y c y z z a b|x y z y a z bc|x y z y ww z a w b c|x y zw y a z b w c",
      "stem": "Trong các văn phạm dưới đây, văn phạm nào ở dạng chuẩn Chomsky?",
      "explanation": "Dạng chuẩn Chomsky (CNF) yêu cầu mọi sản xuất có dạng A → BC (2 ký hiệu không kết thúc) hoặc A → a (1 ký hiệu kết thúc). A có sản xuất đơn vị Y → Z; C có 3 ký hiệu không kết thúc YZW; D có 2 ký hiệu kết thúc bc. Chỉ B thỏa mãn CNF.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 46",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "X -> Y Y | c, Y -> Z, Z -> a | b"
        },
        {
          "id": "b",
          "text": "X -> Y Z, Y -> WW, Z -> a, W -> b | c"
        },
        {
          "id": "c",
          "text": "X -> Y ZW, Y -> a, Z -> b, W -> c"
        },
        {
          "id": "d",
          "text": "X -> Y Z, Y -> a, Z -> bc"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b2-q47",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 8,
      "level": 2,
      "dedupKey": "khẳng định nào dưới đây là sai|bộ phân tích cú pháp ll k theo phương ph|lớp lalr chứa lớp slr|văn phạm nhập nhằng không là ll k với mọ|văn phạm phi ngữ cảnh là nhập nhằng nếu ",
      "stem": "Khẳng định nào dưới đây là sai?",
      "explanation": "Văn phạm phi ngữ cảnh là nhập nhằng nếu tồn tại một câu có ít nhất HAI suy dẫn trái khác nhau (hoặc hai suy dẫn phải khác nhau / hai cây phân tích khác nhau), không phải 'suy dẫn phải và suy dẫn trái giống nhau'. Các khẳng định A, C, D đều đúng.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 47",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Văn phạm nhập nhằng không là LL(k) với mọi k"
        },
        {
          "id": "b",
          "text": "Văn phạm phi ngữ cảnh là nhập nhằng nếu tồn tại một câu có suy dẫn phải và suy dẫn trái giống nhau"
        },
        {
          "id": "c",
          "text": "Bộ phân tích cú pháp LL(k) theo phương pháp top-down"
        },
        {
          "id": "d",
          "text": "Lớp LALR chứa lớp SLR"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b2-q48",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 7,
      "level": 1,
      "dedupKey": "lựa chọn nào dưới đây là mô tả của cán handle trong phân tích tiền định từ dưới lên|là ký hiệu không kết thúc xuất hiện ở vế|là vế phải của sản xuất chuẩn bị được dù|là vế phải của sản xuất chuẩn bị được dù|là vị trí của ký hiệu sẽ thực hiện hành ",
      "stem": "Lựa chọn nào dưới đây là mô tả của cán (handle) trong phân tích tiền định từ dưới lên",
      "explanation": "Cán (handle) của một dạng câu phải là xâu con trùng với vế phải của sản xuất sẽ được dùng cho bước thu gọn (reduce) tiếp theo dọc theo chiều ngược của suy dẫn phải.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 48",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Là ký hiệu không kết thúc xuất hiện ở vế trái của sản xuất chuẩn bị được dùng cho hành động 'thu gọn' (reduce) tiếp theo"
        },
        {
          "id": "b",
          "text": "Là vế phải của sản xuất chuẩn bị được dùng cho hành động 'thu gọn' (reduce) tiếp theo"
        },
        {
          "id": "c",
          "text": "Là vị trí của ký hiệu sẽ thực hiện hành động 'gạt' (shift) hoặc 'thu gọn' (reduce) trên dạng câu hiện tại"
        },
        {
          "id": "d",
          "text": "Là vế phải của sản xuất chuẩn bị được dùng cho hành động 'thu gọn' (reduce) nào đó trong tương lai"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b2-q49",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 4,
      "level": 1,
      "dedupKey": "compiler có thể phát hiện loại lỗi nào|cả hai loại|không loại nào nói trên|lỗi cú pháp|lỗi logic",
      "stem": "Compiler có thể phát hiện loại lỗi nào",
      "explanation": "Trình biên dịch (compiler) phát hiện được lỗi từ vựng, lỗi cú pháp và lỗi ngữ nghĩa tĩnh, nhưng không thể phát hiện lỗi logic (lỗi thuật toán/nghiệp vụ).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 49",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Cả hai loại"
        },
        {
          "id": "b",
          "text": "Lỗi cú pháp"
        },
        {
          "id": "c",
          "text": "Không loại nào nói trên"
        },
        {
          "id": "d",
          "text": "Lỗi logic"
        }
      ],
      "answer": [
        "b"
      ],
      "fixedOrder": true
    },
    {
      "id": "tn-b2-q50",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 1,
      "level": 1,
      "dedupKey": "loại chương trình hệ thống nào dưới đây tích hợp các mô đun được biên dịch riêng lẻ của chương trình|assembler|compiler|debugger|linker",
      "stem": "Loại chương trình hệ thống nào dưới đây tích hợp các mô-đun được biên dịch riêng lẻ của chương trình thành một dạng có thể thực thi được?",
      "explanation": "Trình liên kết (Linker) kết nối các tệp mã đối tượng (mô-đun đã biên dịch riêng lẻ) và thư viện thành chương trình thực thi.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 50",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Debugger"
        },
        {
          "id": "b",
          "text": "Linker"
        },
        {
          "id": "c",
          "text": "Assembler"
        },
        {
          "id": "d",
          "text": "Compiler"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b2-q51",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 1,
      "level": 2,
      "dedupKey": "khẳng định nào dưới đây không thể hiện sự khác biệt giữa trình biên dịch compiler và trình thông dịc|chương trình viết trên ngôn ngữ dùng trì|compiler báo lỗi sau khi phân tích toàn |compiler dịch chương trình nguồn ra ngôn|đầu vào của compiler là toàn bộ chương t",
      "stem": "Khẳng định nào dưới đây không thể hiện sự khác biệt giữa trình biên dịch (compiler) và trình thông dịch (interpreter)?",
      "explanation": "Khẳng định C sai thực tế vì chương trình đã biên dịch (compiler) thường chạy NHANH hơn chương trình chạy bằng trình thông dịch (interpreter).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 51",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Compiler báo lỗi sau khi phân tích toàn bộ chương trình trong khi interpreter báo lỗi ngay tại dòng lệnh gặp lỗi."
        },
        {
          "id": "b",
          "text": "Compiler dịch chương trình nguồn ra ngôn ngữ máy, trong khi interpreter dịch ra ngôn ngữ trung gian."
        },
        {
          "id": "c",
          "text": "Chương trình viết trên ngôn ngữ dùng trình dịch compiler chạy chậm hơn chương trình viết trên ngôn ngữ dùng trình dịch interpreter."
        },
        {
          "id": "d",
          "text": "Đầu vào của compiler là toàn bộ chương trình trong khi đầu vào của interpreter là từng dòng lệnh"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b2-q52",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 7,
      "level": 4,
      "dedupKey": "cho văn phạm với các sản xuất s fr r s f id trong bảng phân tích m của văn phạm các ô m s id và m r |f id và r|s fr và lỗi|s fr và r|s fr và r s",
      "stem": "Cho văn phạm với các sản xuất S → FR, R → *S | ε, F → id Trong bảng phân tích M của văn phạm, các ô M[S, id] và M[R, *] tương ứng là",
      "explanation": "FIRST(FR) = FIRST(F) = {id} nên M[S, id] = {S → FR}. FIRST(*S) = {*} và FOLLOW(R) = {$} không chứa * nên M[R, *] = {R → *S}.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 52",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "{S -> FR} và {R -> ε}"
        },
        {
          "id": "b",
          "text": "{S -> FR} và {} (lỗi)"
        },
        {
          "id": "c",
          "text": "{F -> id} và {R -> ε}"
        },
        {
          "id": "d",
          "text": "{S -> FR} và {R -> *S}"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "tn-b2-q53",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 10,
      "level": 4,
      "dedupKey": "cho văn phạm với các sản xuất s ab ba a as baa b b văn phạm này không là ll 1 vì|không phải những lý do nói trên|văn phạm nhập nhằng|văn phạm vi phạm điều kiện ll 1|văn phạm đệ quy phải",
      "stem": "Cho văn phạm với các sản xuất: S -> aB | bA | ε, A -> aS | bAA, B -> b. Văn phạm này không là LL(1) vì:",
      "explanation": "Ta có FIRST(aB) = {a}, FIRST(bA) = {b}, trong khi FOLLOW(S) = FOLLOW(A) = {a, b, $} (do A → bAA và A → aS). Vì FIRST(aB) ∩ FOLLOW(S) = {a} ≠ ∅ và FIRST(bA) ∩ FOLLOW(S) = {b} ≠ ∅, văn phạm vi phạm điều kiện LL(1).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 53",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Văn phạm nhập nhằng"
        },
        {
          "id": "b",
          "text": "Không phải những lý do nói trên"
        },
        {
          "id": "c",
          "text": "Văn phạm đệ quy phải"
        },
        {
          "id": "d",
          "text": "Văn phạm vi phạm điều kiện LL(1)"
        }
      ],
      "answer": [
        "d"
      ],
      "fixedOrder": true
    },
    {
      "id": "tn-b2-q54",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 3,
      "level": 1,
      "dedupKey": "văn phạm nào dưới đây ở dạng chuẩn chomsky|x ay y b c|x y z y a z bc|x y z y ww z a w b c|x y zw y a z b w c",
      "stem": "Văn phạm nào dưới đây ở dạng chuẩn Chomsky?",
      "explanation": "Dạng chuẩn Chomsky chỉ cho phép sản xuất dạng A → BC (2 ký hiệu không kết thúc) hoặc A → a (1 ký hiệu kết thúc). A có Z → bc, B có X → YZW, D có X → aY đều vi phạm. Chỉ C đúng dạng chuẩn Chomsky.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 54",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "X -> Y Z, Y -> a, Z -> bc"
        },
        {
          "id": "b",
          "text": "X -> Y ZW, Y -> a, Z -> b, W -> c"
        },
        {
          "id": "c",
          "text": "X -> Y Z, Y -> WW, Z -> a, W -> b | c"
        },
        {
          "id": "d",
          "text": "X -> aY, Y -> b | c"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b2-q55",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 2,
      "level": 1,
      "dedupKey": "ngôn ngữ để viết chương trình dịch được gọi là|ngôn ngữ nguồn|ngôn ngữ thực hiện|ngôn ngữ điều khiển|ngôn ngữ đích",
      "stem": "Ngôn ngữ để viết chương trình dịch được gọi là",
      "explanation": "Trong sơ đồ chữ T của chương trình dịch, ngôn ngữ dùng để cài đặt/viết chương trình dịch gọi là ngôn ngữ thực hiện (implementation language).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 55",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Ngôn ngữ đích"
        },
        {
          "id": "b",
          "text": "Ngôn ngữ điều khiển"
        },
        {
          "id": "c",
          "text": "Ngôn ngữ thực hiện"
        },
        {
          "id": "d",
          "text": "Ngôn ngữ nguồn"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b2-q56",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 8,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là đúng cho lớp ngôn ngữ ll 1|không ngôn ngữ ll 1 nào là ngôn ngữ chín|tồn tại ngôn ngữ ll 1 nằm ngoài lớp ngôn|tồn tại văn phạm ll 1 nhập nhằng|tồn văn phạm đệ quy trái tương đương với",
      "stem": "Khẳng định nào dưới đây là đúng cho lớp ngôn ngữ LL(1)",
      "explanation": "Mọi ngôn ngữ LL(1) đều là ngôn ngữ phi ngữ cảnh (nên nằm trong lớp cảm ngữ cảnh), mọi văn phạm LL(1) đều đơn nghĩa, và mọi ngôn ngữ chính quy đều là ngôn ngữ LL(1). Tuy văn phạm đệ quy trái không trực tiếp là LL(1), nhưng tồn tại văn phạm đệ quy trái sinh cùng ngôn ngữ (tương đương) với một văn phạm LL(1) sau khi khử đệ quy trái.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 56",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Tồn tại ngôn ngữ LL(1) nằm ngoài lớp ngôn ngữ cảm ngữ cảnh"
        },
        {
          "id": "b",
          "text": "Tồn tại văn phạm LL(1) nhập nhằng"
        },
        {
          "id": "c",
          "text": "Tồn văn phạm đệ quy trái tương đương với văn phạm LL(1)"
        },
        {
          "id": "d",
          "text": "Không ngôn ngữ LL(1) nào là ngôn ngữ chính quy"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b2-q57",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 12,
      "level": 3,
      "dedupKey": "chiến lược tối ưu nào có thể áp dụng cho đoạn mã 1 i 4 2 t1 i 1 3 t2 b t1 4 a t1 t2|loại biểu thức con chung|loại mã chết|loại những đoạn mã dư thừa bộ phận|tính giá trị hằng",
      "stem": "Chiến lược tối ưu nào có thể áp dụng cho đoạn mã\n(1) i = 4\n(2) t1 = i + 1\n(3) t2 = b[t1]\n(4) a[t1] = t2",
      "explanation": "Từ (1) i = 4 và (2) t1 = i + 1, trình tối ưu có thể lan truyền và tính giá trị hằng (constant folding) ngay tại thời điểm biên dịch để được t1 = 5.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 57",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Loại những đoạn mã dư thừa bộ phận"
        },
        {
          "id": "b",
          "text": "Tính giá trị hằng"
        },
        {
          "id": "c",
          "text": "Loại mã chết"
        },
        {
          "id": "d",
          "text": "Loại biểu thức con chung"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b2-q58",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 2,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là đúng về kiểu mảng của kpl|ngôn ngữ cho phép dùng mảng 1 chiều và 2|ngôn ngữ cho phép dùng mảng với số chiều|ngôn ngữ chỉ cho phép dùng mảng 1 chiều|phần tử ở dòng 2 cột 3 của ma trận a đượ",
      "stem": "Khẳng định nào dưới đây là đúng về kiểu mảng của KPL?",
      "explanation": "Trong KPL, khai báo mảng có dạng ARRAY (. n .) OF Type; vì Type có thể lại là ARRAY nên KPL cho phép mảng có số chiều bất kỳ. Chỉ số mảng nhiều chiều được viết nối tiếp nhau như A(.2.)(.3.), không dùng dấu phẩy.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 58",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Ngôn ngữ cho phép dùng mảng với số chiều bất kỳ."
        },
        {
          "id": "b",
          "text": "Ngôn ngữ chỉ cho phép dùng mảng 1 chiều."
        },
        {
          "id": "c",
          "text": "Phần tử ở dòng 2, cột 3 của ma trận A được viết là A(.1,3.)."
        },
        {
          "id": "d",
          "text": "Ngôn ngữ cho phép dùng mảng 1 chiều và 2 chiều."
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "tn-b2-q59",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 7,
      "level": 1,
      "dedupKey": "để mô tả hoạt động của giải thuật phân tích dưới lên tiền định người ta dùng|hình trạng|phân tích trái|stack|trạng thái",
      "stem": "Để mô tả hoạt động của giải thuật phân tích dưới lên tiền định người ta dùng",
      "explanation": "Hoạt động của bộ phân tích cú pháp từ dưới lên tiền định (như LR) được mô tả bằng dãy chuyển tiếp giữa các hình trạng (configuration).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 59",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Hình trạng"
        },
        {
          "id": "b",
          "text": "Stack"
        },
        {
          "id": "c",
          "text": "Trạng thái"
        },
        {
          "id": "d",
          "text": "Phân tích trái"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "tn-b2-q60",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 13,
      "level": 3,
      "dedupKey": "lựa chọn nào dưới đây là đúng về sự tương ứng của các công cụ ở nhóm 1 với các giai đoạn của compile|a 2 b 1 c 4 d 3|a 3 b 1 c 4 d 2|a 3 b 4 c 1 d 2|a 4 b 1 c 2 d 3",
      "stem": "Lựa chọn nào dưới đây là đúng về sự tương ứng của các công cụ ở nhóm 1 với các giai đoạn của compiler\nNhóm 1:\nA. Biểu thức chính quy\nB. Otômat đẩy xuống\nC. Đồ thị dòng điều khiển\nD. Phân phối thanh ghi\nNhóm 2:\n1. Phân tích cú pháp\n2. Sinh mã\n3. Phân tích từ vựng\n4. Tối ưu mã",
      "explanation": "Biểu thức chính quy dùng trong Phân tích từ vựng (A-3); Ôtômat đẩy xuống dùng trong Phân tích cú pháp (B-1); Đồ thị dòng điều khiển dùng trong Tối ưu mã (C-4); Phân phối thanh ghi dùng trong Sinh mã (D-2).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 60",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "A-2, B-1, C-4, D-3"
        },
        {
          "id": "b",
          "text": "A-3, B-4, C-1, D-2"
        },
        {
          "id": "c",
          "text": "A-3, B-1, C-4, D-2"
        },
        {
          "id": "d",
          "text": "A-4, B-1, C-2, D-3"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b2-q61",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 6,
      "level": 1,
      "dedupKey": "đâu là tên của một bộ sinh phân tích cú pháp|bison|compiler compiler|flex|lex",
      "stem": "Đâu là tên của một bộ sinh phân tích cú pháp?",
      "explanation": "Bison (tương thích Yacc) là bộ sinh phân tích cú pháp (parser generator). Lex và Flex là bộ sinh phân tích từ vựng; Compiler-compiler là tên gọi chung của loại công cụ, không phải tên một công cụ cụ thể.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 61",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Lex"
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
      "id": "tn-b2-q62",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 12,
      "level": 1,
      "dedupKey": "kỹ thuật tối ưu có thể ứng dụng cho vòng lặp là|chuyển các tính toán bất biến trong vòng|thay thế một toán tử bằng toán tử có chi|tính giá trị hằng|tất cả các kỹ thuật nói trên",
      "stem": "Kỹ thuật tối ưu có thể ứng dụng cho vòng lặp là",
      "explanation": "Cả 3 kỹ thuật: giảm độ mạnh phép toán (strength reduction), tính giá trị hằng (constant folding) và di chuyển mã bất biến ra ngoài vòng lặp (loop-invariant code motion) đều có thể áp dụng để tối ưu vòng lặp.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 62",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Thay thế một toán tử bằng toán tử có chi phí tính toán nhỏ hơn"
        },
        {
          "id": "b",
          "text": "Tính giá trị hằng"
        },
        {
          "id": "c",
          "text": "Chuyển các tính toán bất biến trong vòng lặp ra ngoài vòng lặp"
        },
        {
          "id": "d",
          "text": "Tất cả các kỹ thuật nói trên"
        }
      ],
      "answer": [
        "d"
      ],
      "fixedOrder": true
    },
    {
      "id": "tn-b2-q63",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 10,
      "level": 4,
      "dedupKey": "xét định nghĩa tựa cú pháp sản xuất quy tắc ngữ nghĩa e e1 t e value e1 value t value e t e value t |160|180|200|40",
      "stem": "Xét định nghĩa tựa cú pháp\nSản xuất          Quy tắc ngữ nghĩa\nE -> E1 # T       E.value = E1.value * T.value\nE -> T            E.value = T.value\nT -> T1 & F       T.value = T1.value + F.value\nT -> F            T.value = F.value\nF -> num          F.value = num.lexvalue\nĐâu là giá trị thuộc tính value của biểu thức 2 # 3 & 5 # 6 & 4, biết rằng thuộc tính lexvalue của số là giá trị của số đó do bộ phân tích từ vựng lưu trữ",
      "explanation": "Toán tử & nằm ở mức T nên ưu tiên cao hơn # (mức E); về ngữ nghĩa & là phép cộng (+) và # là phép nhân (*). Do đó 2 # 3 & 5 # 6 & 4 = 2 * (3 + 5) * (6 + 4) = 2 * 8 * 10 = 160.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 63",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "180"
        },
        {
          "id": "b",
          "text": "160"
        },
        {
          "id": "c",
          "text": "200"
        },
        {
          "id": "d",
          "text": "40"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "tn-b2-q64",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 4,
      "level": 1,
      "dedupKey": "dòng nào dưới đây đúng cú pháp kpl|const a 1 b 1 a|const a 1 b a|const a 1 b a|type a integer",
      "stem": "Dòng nào dưới đây đúng cú pháp KPL?",
      "explanation": "Trong KPL, khai báo TYPE và CONST dùng dấu = (không dùng :=), và vế phải của CONST chỉ là hằng số/tên hằng có thể mang dấu + hoặc - một ngôi (không cho phép biểu thức 1-a). Do đó chỉ D đúng cú pháp.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 64",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Type a := integer;"
        },
        {
          "id": "b",
          "text": "Const a :=1; b :=a;"
        },
        {
          "id": "c",
          "text": "Const a =-1; b = 1-a;"
        },
        {
          "id": "d",
          "text": "Const a =-1; b =-a;"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "tn-b2-q65",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 6,
      "level": 2,
      "dedupKey": "khẳng định nào dưới đây là không đúng cho lớp ngôn ngữ lr 1|hầu hết các ngôn ngữ lập trình phổ biến |là lớp con của lớp ngôn ngữ phi ngữ cảnh|thích hợp để phân tích cú pháp quay lui |được chứa trong lớp lr k",
      "stem": "Khẳng định nào dưới đây là không đúng cho lớp ngôn ngữ LR(1)",
      "explanation": "Lớp ngôn ngữ LR(1) là lớp ngôn ngữ phân tích cú pháp TIỀN ĐỊNH (không quay lui) từ dưới lên. Vì vậy khẳng định D ('quay lui từ dưới lên') là không đúng.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 65",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Được chứa trong lớp LR(k)"
        },
        {
          "id": "b",
          "text": "Hầu hết các ngôn ngữ lập trình phổ biến thuộc lớp này"
        },
        {
          "id": "c",
          "text": "Là lớp con của lớp ngôn ngữ phi ngữ cảnh"
        },
        {
          "id": "d",
          "text": "Thích hợp để phân tích cú pháp quay lui từ dưới lên"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "tn-b2-q66",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 13,
      "level": 1,
      "dedupKey": "việc phân tích ngữ nghĩa được tiến hành|sau khi đã biết toàn bộ chương trình đún|trước khi sinh mã đích|vào bất cứ thời điểm nào trong chương tr|đồng thời với phân tích cú pháp",
      "stem": "Việc phân tích ngữ nghĩa được tiến hành",
      "explanation": "Tùy thiết kế trình biên dịch (một lượt hay nhiều lượt), phân tích ngữ nghĩa có thể chạy đồng thời với phân tích cú pháp hoặc sau phân tích cú pháp, nhưng luôn phải hoàn thành trước khi sinh mã đích.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 66",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Vào bất cứ thời điểm nào trong chương trình dịch"
        },
        {
          "id": "b",
          "text": "Sau khi đã biết toàn bộ chương trình đúng cú pháp"
        },
        {
          "id": "c",
          "text": "Trước khi sinh mã đích"
        },
        {
          "id": "d",
          "text": "Đồng thời với phân tích cú pháp"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b2-q67",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 2,
      "level": 1,
      "dedupKey": "trong quá trình dịch compiler cần tìm ra các xuất hiện trong chương trình|lỗi|lớp|định danh|đối tượng",
      "stem": "Trong quá trình dịch, compiler cần tìm ra các ... xuất hiện trong chương trình.",
      "explanation": "Một nhiệm vụ thiết yếu của trình biên dịch trong quá trình dịch là phát hiện và thông báo các lỗi xuất hiện trong chương trình nguồn.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 67",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Đối tượng"
        },
        {
          "id": "b",
          "text": "Lớp"
        },
        {
          "id": "c",
          "text": "Lỗi"
        },
        {
          "id": "d",
          "text": "Định danh"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "tn-b2-q68",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 2,
      "level": 1,
      "dedupKey": "biểu thức nào dưới đây là đúng cú pháp của kpl|5 a b|5 f a g|a b|a b",
      "stem": "Biểu thức nào dưới đây là đúng cú pháp của KPL?",
      "explanation": "Trong KPL: gọi hàm không tham số không dùng cặp ngoặc () nên A sai; dấu + hoặc - một ngôi chỉ được đặt ở đầu Expression nên B (A+-b) và C (A-- - --b) sai. Chỉ D (-5 + a * b) đúng cú pháp.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 68",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "5 + f(a) - g()"
        },
        {
          "id": "b",
          "text": "A+-b"
        },
        {
          "id": "c",
          "text": "A-- - --b"
        },
        {
          "id": "d",
          "text": "-5 + a * b"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "tn-b2-q69",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 3,
      "level": 1,
      "dedupKey": "tập ký hiệu nào dưới đây được dùng trong stack d2 của bộ phân tích cú pháp trên xuống|tập ký hiệu không kết thúc của văn phạm|tập ký hiệu kết thúc của văn phạm|tập tất cả các ký hiệu của văn phạm|tập tất cả các ký hiệu là vế trái sản xu",
      "stem": "Tập ký hiệu nào dưới đây được dùng trong stack D2 của bộ phân tích cú pháp trên xuống?",
      "explanation": "Stack D2 (stack làm việc) của bộ phân tích cú pháp trên xuống lưu phần đuôi của dạng câu đang đối chiếu, nên chứa cả ký hiệu kết thúc lẫn ký hiệu không kết thúc (tập tất cả các ký hiệu của văn phạm, cùng ký hiệu đáy stack #).",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 69",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Tập ký hiệu không kết thúc của văn phạm"
        },
        {
          "id": "b",
          "text": "Tập tất cả các ký hiệu là vế trái sản xuất đệ quy của văn phạm"
        },
        {
          "id": "c",
          "text": "Tập tất cả các ký hiệu của văn phạm"
        },
        {
          "id": "d",
          "text": "Tập ký hiệu kết thúc của văn phạm"
        }
      ],
      "answer": [
        "c"
      ],
      "fixedOrder": true
    },
    {
      "id": "tn-b2-q70",
      "bank": "exam",
      "examSet": "tnhh",
      "chapter": 9,
      "level": 1,
      "dedupKey": "đâu là kỹ thuật để lệnh if trong kpl có thể phân tích cú pháp bằng phương pháp đệ quy trên xuống|nhân tử|nhân tử ngược|nhân tử phải|nhân tử trái",
      "stem": "Đâu là kỹ thuật để lệnh if trong KPL có thể phân tích cú pháp bằng phương pháp đệ quy trên xuống",
      "explanation": "Hai dạng lệnh IF có cùng tiền tố chung 'IF Condition THEN Statement', nên dùng kỹ thuật nhân tử trái (left factoring) tách phần ELSE tùy chọn thành luật riêng (ElseSt ::= ELSE Statement | ε) để phân tích được bằng đệ quy trên xuống.",
      "ref": "TracNghiemIT3323_coHuong_thayHai.pdf · Bộ 2 · Câu 70",
      "section": "Bộ câu hỏi xây dựng chương trình dịch 2",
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
          "text": "Nhân tử trái"
        },
        {
          "id": "d",
          "text": "Nhân tử phải"
        }
      ],
      "answer": [
        "c"
      ]
    }
  ]
});
