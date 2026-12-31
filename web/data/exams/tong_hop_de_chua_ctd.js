/* Bộ đề ôn tập: Tổng hợp 3 đề chữa CTD (tổng-hợp-đề-chữa-ctd(1).pdf, 130 câu).
   Sinh tự động từ Quiz ôn tập/json/tong_hop_de_chua_ctd.json. */
DATA.addExam({
  "id": "thctd",
  "title": "Tổng hợp 3 đề chữa CTD",
  "sourceFile": "tổng-hợp-đề-chữa-ctd(1).pdf",
  "description": "130 câu gồm Đề 1 (45 câu), Đề 2 (40 câu) và Đề 3 cuối kỳ 2015–2016 (45 câu).",
  "questions": [
    {
      "id": "th-d1-q01",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 5,
      "level": 1,
      "dedupKey": "đối tượng nào dưới đây không có mặt trong định nghĩa hình thức của ôtômat hữu hạn đơn định|bảng chữ vào|hàm chuyển trạng thái|tập trạng thái kết thúc|xâu rỗng",
      "stem": "Đối tượng nào dưới đây không có mặt trong định nghĩa hình thức của ôtômat hữu hạn đơn định",
      "explanation": "Định nghĩa hình thức của ôtômat hữu hạn đơn định (DFA) gồm 5 thành phần (Q, Σ, δ, q0, F): tập trạng thái, bảng chữ vào, hàm chuyển trạng thái, trạng thái bắt đầu và tập trạng thái kết thúc. Xâu rỗng (ε) không có mặt trong định nghĩa hình thức của DFA.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 1",
      "section": "Đề 1 (trang 1–7)",
      "note": "Ghi chú xanh trên ảnh: DFA (gọi tắt FA) gồm tập hữu hạn trạng thái và các phép chuyển trên ký hiệu nhập thuộc Σ.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Bảng chữ vào"
        },
        {
          "id": "b",
          "text": "Hàm chuyển trạng thái"
        },
        {
          "id": "c",
          "text": "Tập trạng thái kết thúc"
        },
        {
          "id": "d",
          "text": "Xâu rỗng"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "th-d1-q02",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 5,
      "level": 1,
      "dedupKey": "biểu thức nào dưới đây không là biểu thức chính quy|0 1 0b a1 a b|01 11 10|1 2 0 1 2|a b aa bb",
      "stem": "Biểu thức nào dưới đây không là biểu thức chính quy?",
      "explanation": "Biểu thức chính quy chỉ sử dụng các phép toán cơ bản: hợp (+ hoặc |), nối (concatenation) và lặp Kleene (*). Biểu thức ở D chứa phép trừ '-' không thuộc định nghĩa biểu thức chính quy.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 2",
      "section": "Đề 1 (trang 1–7)",
      "note": "Ghi chú xanh trên ảnh: Thầy Đức bảo là không có dấu '-'.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "((a+b)*(aa+bb))*"
        },
        {
          "id": "b",
          "text": "(01+11+10)*"
        },
        {
          "id": "c",
          "text": "(1+2+0)*(1+2)*"
        },
        {
          "id": "d",
          "text": "((0+1)-(0b+a1)*(a+b))*"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "th-d1-q03",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 6,
      "level": 1,
      "dedupKey": "hãy ghi ra hình trạng mà ôtomat hữu hạn không đơn định có thể chuyển từ hình trạng q1abab nếu delta |q1bab|q2aab|q2bab|q3abab",
      "stem": "Hãy ghi ra hình trạng mà ôtomat hữu hạn không đơn định có thể chuyển từ hình trạng q1abab, nếu\ndelta (q1,a) = {q2, q3}",
      "explanation": "Từ hình trạng q1abab, NFA đọc ký tự đầu 'a' và áp dụng δ(q1, a) = {q2, q3}, phần xâu còn lại là 'bab'. Do đó hình trạng kế tiếp có thể là q2bab hoặc q3bab; trong các lựa chọn chỉ có q2bab.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 3",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "q2aab"
        },
        {
          "id": "b",
          "text": "q2bab"
        },
        {
          "id": "c",
          "text": "q1bab"
        },
        {
          "id": "d",
          "text": "q3abab"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d1-q04",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 4,
      "level": 1,
      "dedupKey": "compiler có thể phát hiện loại lỗi nào|cả hai loại|không loại nào nói trên|lỗi cú pháp|lỗi logic",
      "stem": "Compiler có thể phát hiện loại lỗi nào?",
      "explanation": "Trình biên dịch (compiler) phát hiện được lỗi từ vựng, lỗi cú pháp và lỗi ngữ nghĩa tĩnh, nhưng không thể tự phát hiện lỗi logic (thuật toán sai ý định lập trình viên).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 4",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Lỗi logic"
        },
        {
          "id": "b",
          "text": "Lỗi cú pháp"
        },
        {
          "id": "c",
          "text": "Cả hai loại"
        },
        {
          "id": "d",
          "text": "Không loại nào nói trên"
        }
      ],
      "answer": [
        "b"
      ],
      "fixedOrder": true
    },
    {
      "id": "th-d1-q05",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 11,
      "level": 1,
      "dedupKey": "giai đoạn nào trong compiler không phụ thuộc máy|phân tích cú pháp|phân tích từ vựng|sinh mã trung gian|tất cả các giai đoạn nói trên",
      "stem": "Giai đoạn nào trong compiler không phụ thuộc máy?",
      "explanation": "Các giai đoạn front-end gồm phân tích từ vựng, phân tích cú pháp, phân tích ngữ nghĩa và sinh mã trung gian đều không phụ thuộc vào kiến trúc máy đích.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 5",
      "section": "Đề 1 (trang 1–7)",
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
      "id": "th-d1-q06",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 6,
      "level": 1,
      "dedupKey": "kết quả của bộ phân tích cú pháp top down quay lui là|nghịch đảo của phân tích phải|nghịch đảo của phân tích trái|phân tích phải|phân tích trái",
      "stem": "Kết quả của bộ phân tích cú pháp top down quay lui là",
      "explanation": "Bộ phân tích cú pháp từ trên xuống (top-down), bao gồm cả top-down quay lui, xây dựng suy dẫn trái nên kết quả trả về là phân tích trái (dãy số thứ tự các sản xuất trong suy dẫn trái).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 6",
      "section": "Đề 1 (trang 1–7)",
      "note": "Ghi chú trên ảnh: bộ phân tích cú pháp trên xuống có quay lui: phân tích trái.",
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
      "id": "th-d1-q07",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 4,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là đúng với ebnf|bắt buộc phân cách các ký hiệu kết thúc |cần một ký pháp đặc biệt để mô tả ký hiệ|cặp chỉ một đối tượng có thể xuất hiện h|muốn thể hiện chu trình thì luật phải đệ",
      "stem": "Khẳng định nào dưới đây là đúng với EBNF",
      "explanation": "Trong ký pháp EBNF, cặp dấu ngoặc vuông [...] biểu thị một phần tử tùy chọn (có thể xuất hiện 0 hoặc 1 lần), còn {...} biểu thị lặp 0 hoặc nhiều lần.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 7",
      "section": "Đề 1 (trang 1–7)",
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
      "id": "th-d1-q08",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 8,
      "level": 3,
      "dedupKey": "cho văn phạm g với tập ký hiệu không kết thúc s s b e j l tập ký hiệu kết thúc dấu phảy là dấu phân |văn phạm không là ll 1 nhưng là ll k với|văn phạm không là ll k với mọi k 0|văn phạm là ll 1|văn phạm là nhập nhằng",
      "stem": "Cho văn phạm G với tập ký hiệu không kết thúc {S',S,B,E,J,L}, tập ký hiệu kết thúc {;,:=,(,),,} (dấu phảy\nlà dấu phân cách đồng thời là ký hiệu kết thúc, tập sản xuất\nS' -> S\nS -> LB\nB ->;S;L | :=L\nE -> a | L\nJ ->,EJ | )\nL -> (EJ\nKhẳng định nào dưới đây là đúng",
      "explanation": "Không có ký hiệu không kết thúc nào sinh ε; các vế phải của B ({;}, {:=}), E ({a}, {(}), J ({,}, {)}) đều có tập FIRST đôi một rời nhau. Do đó văn phạm thỏa mãn điều kiện LL(1).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 8",
      "section": "Đề 1 (trang 1–7)",
      "note": "Đề gốc thiếu ký hiệu kết thúc 'a' trong liệt kê tập T nhưng vẫn dùng 'a' trong sản xuất E -> a | L.",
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
      "id": "th-d1-q09",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 5,
      "level": 3,
      "dedupKey": "dãy dưới đây chứa bao nhiêu từ tố của kpl c b a 1|0|5|6|8",
      "stem": "Dãy dưới đây chứa bao nhiêu từ tố của KPL? (*c := b + a(*1*)",
      "explanation": "Trong KPL, chú thích bắt đầu bằng '(*' và kết thúc ở '*)' đầu tiên (không hỗ trợ chú thích lồng nhau). Do đó toàn bộ dãy '(*c := b + a(*1*)' là một chú thích duy nhất và bị bộ phân tích từ vựng bỏ qua, chứa 0 từ tố.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 9",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "0"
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
        "a"
      ]
    },
    {
      "id": "th-d1-q10",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 12,
      "level": 3,
      "dedupKey": "chiế n lượ c tối ưu nào có thể áp dụng cho đoạn mã sau 1 i 4 2 t1 i 1 3 t2 b t1 4 a t1 t2|loại biểu thức con chung|loại mã chết|loại những đoạn mã dư thừa bộ phận|tính giá trị hằng",
      "stem": "Chiế n lượ c tối ưu nào có thể áp dụng cho đoạn mã sau:\n(1) i = 4\n(2) t1 = i+1\n(3) t2 = b[t1]\n(4) a[t1] = t2",
      "explanation": "Biến i có giá trị hằng là 4 nên biểu thức t1 = i + 1 có thể được lan truyền và tính trước tại thời điểm biên dịch thành t1 = 5 (tính giá trị hằng / constant folding & propagation).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 10",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Loại mã chết"
        },
        {
          "id": "b",
          "text": "Loại biểu thức con chung"
        },
        {
          "id": "c",
          "text": "Tính giá trị hằng"
        },
        {
          "id": "d",
          "text": "Loại những đoạn mã dư thừa bộ phận"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d1-q11",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 13,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là về một nguyên tắc mà mọi compiler phải tuân thủ|compiler không bao giờ được phép quay lu|compiler phải giữ nguyên ý nghĩa của chư|compiler phải sinh đượcmã đích hiệu quả |compiler phải đưa ra các lỗi về kiểu dự ",
      "stem": "Khẳng định nào dưới đây là về một nguyên tắc mà mọi compiler phải tuân thủ?",
      "explanation": "Nguyên tắc bắt buộc hàng đầu của mọi trình biên dịch là bảo toàn ngữ nghĩa (giữ nguyên ý nghĩa) của chương trình nguồn sau khi dịch sang chương trình đích.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 11",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Compiler không bao giờ được phép quay lui"
        },
        {
          "id": "b",
          "text": "Compiler phải đưa ra các lỗi về kiểu dự a trên cây cú pháp có chủ giải"
        },
        {
          "id": "c",
          "text": "Compiler phải giữ nguyên ý nghĩa của chương trình sau khi dịch"
        },
        {
          "id": "d",
          "text": "Compiler phải sinh đượcmã đích hiệu quả hơn mã đích sinh bằng tay"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d1-q12",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 11,
      "level": 4,
      "dedupKey": "có bao nhiêu khối trong đoạn mã trung gian sau 1 prod 0 2 i 1 3 t1 4 i 4 t2 a t1 5 t3 4 i 6 t4 b t3 |2|3|4|5",
      "stem": "Có bao nhiêu khối trong đoạn mã trung gian sau:\n(1) prod := 0\n(2) I := 1\n(3) t1 := 4 * I\n(4) t2 := a[t1]\n(5) t3 := 4 * I\n(6) t4 := b[t3]\n(7) t5 := t2 * t4\n(8) t6 := prod + t5\n(9) prod := t6\n(10) t7 := I + 1\n(11) I := t7\n(12) if I <= 20 goto (3)\n(13) t8:=t7+1",
      "explanation": "Các lệnh đầu (leader) gồm: (1) lệnh đầu chương trình, (3) đích nhảy của lệnh goto (3) ở dòng 12, và (13) lệnh ngay sau lệnh goto ở dòng 12. Vậy có 3 khối cơ bản: (1–2), (3–12), (13).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 12",
      "section": "Đề 1 (trang 1–7)",
      "note": "Ghi chú xanh trên ảnh liệt kê đúng 3 quy tắc xác định leader: (1), (3), (13).",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "5"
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
          "text": "2"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d1-q13",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là đúng với ngữ nghĩa của kpl|không cho phép bất cứ hai tên nào ở bất |trong cùng một phạm vi có thể sử dụng tê|trong một chương trình con hàm tên biến |trong một chương trình con thủ tục tên t",
      "stem": "Khẳng định nào dưới đây là đúng với ngữ nghĩa của KPL?",
      "explanation": "Trong KPL, tên thủ tục được khai báo ở phạm vi ngoài (phạm vi cha), còn biến địa phương nằm trong bảng ký hiệu riêng của phạm vi thủ tục nên có thể trùng tên nhau. Ngược lại, trong cùng một phạm vi (hằng và biến, hay tham số hình thức và biến địa phương) không được trùng tên.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 13",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Trong cùng một phạm vi có thể sử dụng tên hằng và tên biến giống nhau"
        },
        {
          "id": "b",
          "text": "Không cho phép bất cứ hai tên nào, ở bất cứ phạm vi nào là giống nhau"
        },
        {
          "id": "c",
          "text": "Trong một chương trình con hàm, tên biến và tên tham số hình thức có thể trùng nhau"
        },
        {
          "id": "d",
          "text": "Trong một chương trình con thủ tục, tên thủ tục và tên biến địa phương trong thủ tục có thể trùng nhau"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "th-d1-q14",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 1,
      "level": 2,
      "dedupKey": "khẳng định nào nào dưới đây không đúng về trình thông dịch interpreter|trình biên dịch có tốc độ cao hơn trì nh|trình thông dịch là một loại trình dịch|trình thông dịch phân tích và thực hiện |trình thông dịch sinh ra chương trình đí",
      "stem": "Khẳng định nào nào dưới đây không đúng về trình thông dịch interpreter?",
      "explanation": "Trình thông dịch (interpreter) đọc, phân tích và thực thi trực tiếp từng lệnh mà không sinh ra chương trình đích (như mã Assembly hay mã máy).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 14",
      "section": "Đề 1 (trang 1–7)",
      "note": "Ghi chú xanh trên ảnh: biên dịch sinh mã đối tượng trung gian, thông dịch thì không.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Trình thông dịch phân tích và thực hiện từng lệnh"
        },
        {
          "id": "b",
          "text": "Trình thông dịch sinh ra chương trình đích trên Assembly"
        },
        {
          "id": "c",
          "text": "Trình thông dịch là một loại trình dịch"
        },
        {
          "id": "d",
          "text": "Trình biên dịch có tốc độ cao hơn trì nh thông dịch"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d1-q15",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 8,
      "level": 2,
      "dedupKey": "điều kiện nào dưới đây là bắt buộc đối với một văn phạm có thể phân tích cú pháp theo phương pháp từ|văn phạm không đơn nghĩa|văn phạm không đệ quy trái|văn phạm ll 1|văn phạm ll k",
      "stem": "Điều kiện nào dưới đây là bắt buộc đối với một văn phạm có thể phân tích cú pháp theo phương pháp từ\ntrên xuống?",
      "explanation": "Phân tích cú pháp từ trên xuống (kể cả quay lui lẫn tiền định) sẽ rơi vào vòng lặp vô hạn nếu văn phạm có đệ quy trái. Do đó không đệ quy trái là điều kiện bắt buộc.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 15",
      "section": "Đề 1 (trang 1–7)",
      "note": "Ghi chú xanh trên ảnh: LL(k) buộc là trên xuống tiền định; LL(1), LL(k) buộc không đệ quy trái.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Văn phạm không đơn nghĩa"
        },
        {
          "id": "b",
          "text": "Văn phạm LL(1)"
        },
        {
          "id": "c",
          "text": "Văn phạm không đệ quy trái"
        },
        {
          "id": "d",
          "text": "Văn phạm LL(k)"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d1-q16",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 3,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là đúng về tính nhập nhằng|cả 3 khẳng định đều sai|một ngôn ngữ là nhập nhằng nếu mỗi câu c|một văn phạm phi ngữ cảnh là không nhập |một văn phạm phi ngữ cảnh là nhập nhằng ",
      "stem": "Khẳng định nào dưới đây là đúng về tính nhập nhằng?",
      "explanation": "Một văn phạm phi ngữ cảnh là không nhập nhằng khi và chỉ khi mọi câu thuộc ngôn ngữ do nó sinh ra đều có duy nhất một cây phân tích cú pháp (tương đương duy nhất một suy dẫn trái). A sai ở từ 'mỗi' (chỉ cần tồn tại câu có ≥2 cây ở mọi văn phạm sinh ngôn ngữ đó); C sai vì đệ quy trái không đồng nghĩa nhập nhằng.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 16",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Một ngôn ngữ là nhập nhằng nếu mỗi câu có 2 hoặc nhiều cây phân tích cú pháp"
        },
        {
          "id": "b",
          "text": "Một văn phạm phi ngữ cảnh là không nhập nhằng nếu mỗi câu được sản sinh bởi văn phạm đó chỉ có 1 suy\ndẫn trái"
        },
        {
          "id": "c",
          "text": "Một văn phạm phi ngữ cảnh là nhập nhằng nếu vế phải của một trong các sản xuất bắt đầu bởi ký hiệu không\nkết thúc xuất hiện ở vế trái."
        },
        {
          "id": "d",
          "text": "Cả 3 khẳng định đều sai"
        }
      ],
      "answer": [
        "b"
      ],
      "fixedOrder": true
    },
    {
      "id": "th-d1-q17",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 7,
      "level": 3,
      "dedupKey": "cho văn phạm a b x y c b c z a c x b trong đó chỉ xâu rỗng tập nào dưới đây là first a|x y|x y z|y|y z",
      "stem": "Cho văn phạm\nA -> B x | y C | @\nB -> C z A\nC -> x B\ntrong đó @ chỉ xâu rỗng.Tập nào dưới đây là FIRST(A)",
      "explanation": "FIRST(C) = {x} ⇒ FIRST(B) = FIRST(C) = {x}. Từ A → B x | y C | ε suy ra FIRST(A) = FIRST(B) ∪ {y, ε} = {x, y, @}.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 17",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "{y, @}"
        },
        {
          "id": "b",
          "text": "{x, y, @}"
        },
        {
          "id": "c",
          "text": "{y, z,@}"
        },
        {
          "id": "d",
          "text": "{x, y, z, @}"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d1-q18",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 11,
      "level": 1,
      "dedupKey": "mã nào dưới đây là mã trung gian|cây nhị phân|cả 3 lự a chọn được nêu đều đúng|ký phá p ba lan hậ u tố|mã assembly",
      "stem": "Mã nào dưới đây là mã trung gian?",
      "explanation": "Các dạng mã trung gian phổ biến trong trình biên dịch gồm: cây cú pháp (AST/DAG), ký pháp Ba Lan ngược (hậu tố) và mã ba địa chỉ. Mã Assembly là mã đích mức thấp.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 18",
      "section": "Đề 1 (trang 1–7)",
      "note": "Ghi chú xanh trên ảnh: Các loại mã trung gian thường gặp: cây cú pháp, ký pháp Ba Lan, mã 3 địa chỉ,...",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Ký phá p Ba Lan (hậ u tố)"
        },
        {
          "id": "b",
          "text": "Cây nhị phân"
        },
        {
          "id": "c",
          "text": "Mã assembly"
        },
        {
          "id": "d",
          "text": "Cả 3 lự a chọn được nêu đều đúng."
        }
      ],
      "answer": [
        "a"
      ],
      "fixedOrder": true
    },
    {
      "id": "th-d1-q19",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 11,
      "level": 1,
      "dedupKey": "quá trình sinh mã trung gian trong mô hình một ngôn ngữ lập trình có thể biểu diễn qua|cây cú pháp có chú giải|danh mục được lưu trữ trong bảng ký hiệu|thuộc tính cho các ký hiệu của văn phạm|văn phạm",
      "stem": "Quá trình sinh mã trung gian trong mô hình một ngôn ngữ lập trình có thể biểu diễn qua",
      "explanation": "Quá trình sinh mã trung gian có thể được mô tả thông qua định nghĩa tựa cú pháp và biểu diễn trực tiếp bằng các thuộc tính (như thuộc tính code) trên cây cú pháp có chú giải.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 19",
      "section": "Đề 1 (trang 1–7)",
      "note": "Ghi chú xanh trên ảnh: sinh cây IR: nạp thêm 1 phương thức vào nút tương ứng trong cây cú pháp.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Thuộc tính cho các ký hiệu của văn phạm"
        },
        {
          "id": "b",
          "text": "Danh mục được lưu trữ trong bảng ký hiệu"
        },
        {
          "id": "c",
          "text": "Cây cú pháp có chú giải"
        },
        {
          "id": "d",
          "text": "Văn phạm"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d1-q20",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 6,
      "level": 1,
      "dedupKey": "trong những ký hiệu được mô tả dưới đây ký hiệu nào có thể xuất hiện trong stack d1 của bộ phân tích|ký hiệu kết thúc xâu vào|ký hiệu phân cách vế trái và vế phải sản|ký hiệu xâu rỗng|ký hiệu đầu",
      "stem": "Trong những ký hiệu được mô tả dưới đây, ký hiệu nào có thể xuất hiện trong stack D1 của bộ phân tích\ncú pháp trên xuồng quay lui ?",
      "explanation": "Trong bộ phân tích từ trên xuống có quay lui, stack D1 lưu lịch sử các ký hiệu đã xử lý (ký hiệu kết thúc đã khớp và các ký hiệu không kết thúc kèm chỉ số sản xuất đã chọn, bao gồm ký hiệu đầu S1). Stack D2 mới chứa ký hiệu kết thúc xâu vào.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 20",
      "section": "Đề 1 (trang 1–7)",
      "note": "Ghi chú xanh trên ảnh: D1 lưu lại lịch sử, D2 lưu sự thay đổi.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Ký hiệu xâu rỗng"
        },
        {
          "id": "b",
          "text": "Ký hiệu đầu"
        },
        {
          "id": "c",
          "text": "Ký hiệu phân cách vế trái và vế phải sản xuất"
        },
        {
          "id": "d",
          "text": "Ký hiệu kết thúc xâu vào"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d1-q21",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 2,
      "dedupKey": "cấu trúc dữ liệu nào là thích hợp nhất để lưu trữ bảng ký hiệu|danh sách liên kết|mảng|stack|tệp",
      "stem": "Cấu trúc dữ liệu nào là thích hợp nhất để lưu trữ bảng ký hiệu?",
      "explanation": "Slide Bài 10 (tr.15) nêu các cấu trúc dữ liệu cho bảng ký hiệu: danh sách liên kết (không sắp hoặc có sắp thứ tự), cây nhị phân tìm kiếm và bảng băm. Trong các phương án chỉ có danh sách liên kết thuộc danh sách này. Trình biên dịch KPL cũng lưu các đối tượng bằng danh sách liên kết (`ObjectNode`).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 21",
      "section": "Đề 1 (trang 1–7)",
      "note": "Trái đáp án gốc: file gốc chọn D (Stack), kèm ghi chú 'bài 10: bảng ký hiệu hđ như 1 stack'. Ghi chú đó nói về cách vào/ra các phạm vi lồng nhau, không phải cấu trúc lưu trữ nêu ở tr.15.",
      "answerMismatch": true,
      "sourceAnswer": [
        "d"
      ],
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Mảng"
        },
        {
          "id": "b",
          "text": "Tệp"
        },
        {
          "id": "c",
          "text": "Danh sách liên kết"
        },
        {
          "id": "d",
          "text": "Stack"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d1-q22",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 7,
      "level": 4,
      "dedupKey": "cho văn phạm s ab a aa b b bb c ô m s a của bảng phân tích tiền định có giá trị là|a aa|b bb|s ab|tất cả các lựa chọn đều sai",
      "stem": "Cho văn phạm S -> AB, A -> aA | b, B -> bB | c. Ô M(S,a) của bảng phân tích tiền định có giá trị là",
      "explanation": "Ta có FIRST(A) = {a, b} ⇒ FIRST(AB) = {a, b}. Vì a ∈ FIRST(AB), ô M(S, a) chứa sản xuất S → AB.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 22",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "A->aA"
        },
        {
          "id": "b",
          "text": "B->bB"
        },
        {
          "id": "c",
          "text": "S->AB"
        },
        {
          "id": "d",
          "text": "Tất cả các lựa chọn đều sai"
        }
      ],
      "answer": [
        "c"
      ],
      "fixedOrder": true
    },
    {
      "id": "th-d1-q23",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 11,
      "level": 1,
      "dedupKey": "mã lệnh ba địa chỉ bao gồm|nhiều nhất 3 địa chỉ|tối đa 3 địa chỉ nhưng với có thể nhiều |ít nhất 3 địa chỉ|đúng 3 địa chỉ",
      "stem": "Mã lệnh ba địa chỉ bao gồm",
      "explanation": "Mỗi lệnh mã ba địa chỉ (three-address code) có tối đa (nhiều nhất) 3 địa chỉ (ví dụ: x := y op z có 3 địa chỉ, x := op y có 2 địa chỉ, goto L chỉ có 1 địa chỉ).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 23",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Đúng 3 địa chỉ"
        },
        {
          "id": "b",
          "text": "Ít nhất 3 địa chỉ"
        },
        {
          "id": "c",
          "text": "Nhiều nhất 3 địa chỉ"
        },
        {
          "id": "d",
          "text": "Tối đa 3 địa chỉ nhưng với có thể nhiều hơn khi truy cập phần tử của mảng"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d1-q24",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 1,
      "dedupKey": "cách thông thường để mô tả cú pháp của một ngôn ngữ lập trình là|dùng cây cú pháp có chú giải|dùng dạng chuẩn bnf|dùng mảng|dùng một tệp văn bản",
      "stem": "Cách thông thường để mô tả cú pháp của một ngôn ngữ lập trình là",
      "explanation": "Dạng chuẩn BNF (Backus-Naur Form) và mở rộng EBNF là cách thông thường để mô tả cú pháp (văn phạm phi ngữ cảnh) của ngôn ngữ lập trình.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 24",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Dùng cây cú pháp có chú giải"
        },
        {
          "id": "b",
          "text": "Dùng một tệp văn bản"
        },
        {
          "id": "c",
          "text": "Dùng dạng chuẩn BNF"
        },
        {
          "id": "d",
          "text": "Dùng mảng"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d1-q25",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 8,
      "level": 2,
      "dedupKey": "khẳng định nào dưới đây là không đúng cho lớp ngôn ngữ ll 1|không ngôn ngữ ll 1 nào là ngôn ngữ chín|lớp ll 1 được chứa trong lớp lr 1|mọi ngôn ngữ ll 1 là ngôn ngữ phi ngữ cả|mọi ngôn ngữ ll 1 là đơn nghĩa",
      "stem": "Khẳng định nào dưới đây là không đúng cho lớp ngôn ngữ LL(1)",
      "explanation": "Khẳng định A sai vì mọi ngôn ngữ chính quy đều có thể biểu diễn bởi một văn phạm LL(1) (từ DFA tối thiểu chuyển sang văn phạm tuyến tính phải). Các khẳng định B, C, D đều đúng.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 25",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Không ngôn ngữ LL(1)nào là ngôn ngữ chính quy"
        },
        {
          "id": "b",
          "text": "Mọi ngôn ngữ LL(1) là ngôn ngữ phi ngữ cảnh"
        },
        {
          "id": "c",
          "text": "Mọi ngôn ngữ LL(1) là đơn nghĩa"
        },
        {
          "id": "d",
          "text": "Lớp LL(1) được chứa trong lớp LR(1)"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "a"
      ]
    },
    {
      "id": "th-d1-q26",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 12,
      "level": 2,
      "dedupKey": "trong những chủ đề được nói đến dưới đây chủ đề nào không liên quan đến phân tích ngữ nghĩa|kiểm tra sự tương ứng giữa việc sử dụng |phân chia chương trình thành các khối cơ|đảm bảo biến điều khiển chu trình for ph|đảm bảo trong mỗi phạm vi không tồn tại ",
      "stem": "Trong những chủ đề được nói đến dưới đây, chủ đề nào không liên quan đến phân tích ngữ nghĩa?",
      "explanation": "Phân chia chương trình thành các khối cơ bản (basic blocks) thuộc giai đoạn sinh/tối ưu mã trung gian, không thuộc phân tích ngữ nghĩa.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 26",
      "section": "Đề 1 (trang 1–7)",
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
    },
    {
      "id": "th-d1-q27",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 2,
      "dedupKey": "khẳng định nào không đúng luật phạm vi gần nhất|toán tử delete chỉ được xóa các lối vào |toán tử edit chỉ được tham chiếu phạm vi|toán tử insert vào bảng ký hiệu không đư|toán tử lookup vào bảng ký hiệu luôn luô",
      "stem": "Khẳng định nào không đúng luật phạm vi gần nhất?",
      "explanation": "Theo luật phạm vi gần nhất (most closely nested scope), toán tử lookup tìm từ phạm vi hiện hành đi ngược ra các phạm vi bao ngoài để lấy khai báo gần nhất, chứ không chỉ tham chiếu riêng phạm vi hiện hành.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 27",
      "section": "Đề 1 (trang 1–7)",
      "note": "Ghi chú xanh trên ảnh: lookup tham chiếu phạm vi gần nhất.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Toán tử edit chỉ được tham chiếu phạm vi gần nhất"
        },
        {
          "id": "b",
          "text": "Toán tử delete chỉ được xóa các lối vào xuất hiện trong khai báo gần nhất"
        },
        {
          "id": "c",
          "text": "Toán tử insert vào bảng ký hiệu không được ghi đè những khai báo trước"
        },
        {
          "id": "d",
          "text": "Toán tử lookup vào bảng ký hiệu luôn luôn tham chiếu phạm vi hiện hành"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "th-d1-q28",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 5,
      "level": 3,
      "dedupKey": "dãy ac b a 1 chứa bao nhiêu từ tố của kpl|0|5|6|8",
      "stem": "Dãy ac := b + a(*1.) chứa bao nhiêu từ tố của KPL?",
      "explanation": "Bộ phân tích từ vựng đọc được 5 từ tố: `ac`, `:=`, `b`, `+`, `a`. Sau đó `(*` mở chú thích, còn `.)` không đóng được chú thích, nên phần còn lại không tạo thêm từ tố nào và máy báo lỗi chú thích không kết thúc.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 28",
      "section": "Đề 1 (trang 1–7)",
      "note": "Trái đáp án gốc: file gốc chọn A (0), kèm ghi chú tay 'Lỗi' cạnh phương án A. Phương án 0 chỉ hợp lý nếu coi cả dãy là lỗi. Chọn B vì 5 từ tố đã được nhận ra trước khi gặp lỗi, giống câu 19 đề Giữa kỳ 20261 (cùng dãy ký tự; file đó không có đáp án gốc).",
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
      "fixedOrder": true,
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d1-q29",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 7,
      "level": 1,
      "dedupKey": "để mô tả hoạt động của giải thuật phân tích trên xuống tiền định người ta dùng|hình trạng|phân tích trái|stack|trạng thái",
      "stem": "Để mô tả hoạt động của giải thuật phân tích trên xuống tiền định người ta dùng",
      "explanation": "Hoạt động của giải thuật phân tích từ trên xuống tiền định được mô tả bằng Hình trạng (configuration) gồm bộ ba (w, α, π) (xâu vào chưa đọc, nội dung stack, phân tích trái). Stack chỉ là một thành phần cấu trúc dữ liệu bên trong.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 29",
      "section": "Đề 1 (trang 1–7)",
      "note": "Đề gốc (bản chữa tay) tô vàng B) Stack với ghi chú 'tiền định trên xuống -> suy dẫn trái -> stack', nhưng đáp án đúng theo slide IT3323 (và khớp với Đề 3 Câu 9 trang 13) là C) Hình trạng.",
      "answerMismatch": true,
      "sourceAnswer": [
        "b"
      ],
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Trạng thái"
        },
        {
          "id": "b",
          "text": "Stack"
        },
        {
          "id": "c",
          "text": "Hình trạng"
        },
        {
          "id": "d",
          "text": "Phân tích trái"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d1-q30",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 7,
      "level": 1,
      "dedupKey": "xử lý nào dưới đây để khử đệ quy trái|không được thêm ký hiệu không kết thúc m|loại bỏ một số sản xuất không đệ quy trá|thêm ký hiệu không kết thúc mới|thêm ký hiệu kết thúc mới",
      "stem": "Xử lý nào dưới đây để khử đệ quy trái:",
      "explanation": "Khi khử đệ quy trái (A → Aα | β thành A → βA', A' → αA' | ε), ta phải thêm ký hiệu không kết thúc mới (A').",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 30",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Thêm ký hiệu không kết thúc mới"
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
      "id": "th-d1-q31",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 13,
      "level": 1,
      "dedupKey": "việc kiểm tra sự tương ứng về kiểu giữa biến ở vế trái và biểu thức ở vế phải của lệnh gán được thực|phân tích cú pháp|phân tích ngữ nghĩa|phân tích từ vựng|sinh mã đích",
      "stem": "Việc kiểm tra sự tương ứng về kiểu giữa biến ở vế trái và biểu thức ở vế phải của lệnh gán được thực\nhiện trong giai đoạn nào?",
      "explanation": "Kiểm tra tương thích kiểu dữ liệu (type checking) giữa vế trái và vế phải của lệnh gán thuộc giai đoạn phân tích ngữ nghĩa.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 31",
      "section": "Đề 1 (trang 1–7)",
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
      "id": "th-d1-q32",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 5,
      "level": 2,
      "dedupKey": "ký tự nào không được bộ phân tích từ vựng bỏ qua|các ký tự xuất hiện trong chú thích|khoảng trắng|ký tự kết thúc câu lệnh|ký tự xuống dòng",
      "stem": "Ký tự nào không được bộ phân tích từ vựng bỏ qua?",
      "explanation": "Bộ phân tích từ vựng bỏ qua khoảng trắng, ký tự xuống dòng và chú thích, nhưng giữ lại ký tự kết thúc câu lệnh (như dấu ';' trong KPL) thành một từ tố (SB_SEMICOLON) cho bộ phân tích cú pháp.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 32",
      "section": "Đề 1 (trang 1–7)",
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
      "id": "th-d1-q33",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 6,
      "level": 2,
      "dedupKey": "lý do để phương pháp phân tích cú pháp trên xuống có quay lui không được sử dụng để phân tích cú phá|chi phí thời gian quá lớn|không đủ không gian nhớ để lưu trữ các h|kpl không thoả mãn một số điều kiện mà g|văn phạm kpl quá phức tạp",
      "stem": "Lý do để phương pháp phân tích cú pháp trên xuống có quay lui không được sử dụng để phân tích cú\npháp cho ngôn ngữ KPL là:",
      "explanation": "Phân tích cú pháp từ trên xuống có quay lui có độ phức tạp thời gian hàm mũ trong trường hợp xấu nhất nên chi phí thời gian quá lớn, không dùng cho trình biên dịch thực tế như KPL.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 33",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Chi phí thời gian quá lớn"
        },
        {
          "id": "b",
          "text": "Không đủ không gian nhớ để lưu trữ các hình trạng khi phân tích KPL"
        },
        {
          "id": "c",
          "text": "KPL không thoả mãn một số điều kiện mà giải thuật đòi ỏi"
        },
        {
          "id": "d",
          "text": "Văn phạm KPL quá phức tạp"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "th-d1-q34",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 3,
      "level": 3,
      "dedupKey": "trong các văn phạm dưới đây văn phạm nào không nhập nhằng|s 00s s s1 s 1|s aaa a aa a a|s as s sa s b|s f s s f f a",
      "stem": "Trong các văn phạm dưới đây , văn phạm nào không nhập nhằng?",
      "explanation": "Văn phạm C: S → F | (S + F), F → a là không nhập nhằng vì mỗi cặp ngoặc chỉ xác định một phép cộng duy nhất. A nhập nhằng với 'aaaa', B nhập nhằng với 'aba', D nhập nhằng với '0011'.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 34",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "S -> AaA, A -> Aa, A -> a"
        },
        {
          "id": "b",
          "text": "S -> aS, S -> Sa, S -> b"
        },
        {
          "id": "c",
          "text": "S -> F, S -> ( S + F ),F -> a"
        },
        {
          "id": "d",
          "text": "S -> 00S, S -> S1, S-> 1"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d1-q35",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 4,
      "level": 1,
      "dedupKey": "khẳng định nào là đúng với cấu trúc mảng của kpl|cho dùng mảng có số chiều tuỳ ý|chỉ cho phép dùng mảng 1 chiều|chỉ cho phép dùng mảng 1 và 2 chiều|không cho phép dùng mảng",
      "stem": "Khẳng định nào là đúng với cấu trúc mảng của KPL",
      "explanation": "Trong KPL, kiểu mảng định nghĩa đệ quy: array(.n.) of Type, trong đó Type lại có thể là một kiểu array khác nên hỗ trợ mảng có số chiều tùy ý.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 35",
      "section": "Đề 1 (trang 1–7)",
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
      "id": "th-d1-q36",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 4,
      "level": 1,
      "dedupKey": "dòng nào dưới đây đúng cú pháp kpl|const a 1 b a|const a 1 b a 2|const a integer|var a integer",
      "stem": "Dòng nào dưới đây đúng cú pháp KPL?",
      "explanation": "Trong KPL, 'var a: integer;' đúng cú pháp khai báo biến. A sai vì integer là kiểu không phải hằng; C sai vì khai báo hằng không cho biểu thức 'a*2'; D sai vì khai báo hằng dùng '=' chứ không dùng ':='.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 36",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "const a=integer;"
        },
        {
          "id": "b",
          "text": "var a: integer;"
        },
        {
          "id": "c",
          "text": "const a=1;b=a*2;"
        },
        {
          "id": "d",
          "text": "const a:=1; b=a;"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d1-q37",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 5,
      "level": 1,
      "dedupKey": "bộ phân tích từ vựng được xây dựng dựa trên mô hình|ôtômat hữu hạn|ôtômat tuyến tính giới nội|ôtômat đẩy xuống|ôtômat đẩy xuống mở rộng",
      "stem": "Bộ phân tích từ vựng được xây dựng dựa trên mô hình",
      "explanation": "Bộ phân tích từ vựng (scanner) được xây dựng dựa trên mô hình ôtômat hữu hạn (FA/DFA), còn bộ phân tích cú pháp dựa trên ôtômat đẩy xuống (PDA).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 37",
      "section": "Đề 1 (trang 1–7)",
      "note": "Ghi chú xanh trên ảnh: đẩy xuống -> cú pháp, hữu hạn -> từ vựng.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Ôtômat đẩy xuống"
        },
        {
          "id": "b",
          "text": "Ôtômat hữu hạn"
        },
        {
          "id": "c",
          "text": "Ôtômat tuyến tính giới nội"
        },
        {
          "id": "d",
          "text": "Ôtômat đẩy xuống mở rộng"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d1-q38",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 8,
      "level": 3,
      "dedupKey": "trong các văn phạm sau văn phạm nào là ll 1 biết rằng chỉ xâu rỗng epsilon|s 00s s s1 s 1|s 1s0 s 10|s aa a bd b b b d d d|s aaa a aaa a a",
      "stem": "Trong các văn phạm sau, văn phạm nào là LL(1)? Biết rằng@ chỉ xâu rỗng(epsilon)",
      "explanation": "Ở văn phạm A: FIRST(B) = {b, ε}, FOLLOW(B) = {d, a} rời nhau; FIRST(D) = {d, ε}, FOLLOW(D) = {a} rời nhau nên là LL(1). B có chung tiền tố '1' (chỉ là LL(2)); C và D có đệ quy trái và nhập nhằng.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 38",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "S -> Aa,A -> BD, B -> b, B -> @, D->d, D -> @"
        },
        {
          "id": "b",
          "text": "S -> 1S0, S -> 10"
        },
        {
          "id": "c",
          "text": "S -> AaA, A -> AaA, A -> a"
        },
        {
          "id": "d",
          "text": "S -> 00S, S -> S1, S -> 1"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "a"
      ]
    },
    {
      "id": "th-d1-q39",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 6,
      "level": 1,
      "dedupKey": "phân tích trái là|dãy số nguyên là số thứ tự của các sản x|dãy số nguyên là số thứ tự của các sản x|không là đối tượng nào nói trên|nghịch đảo của dãy số nguyên là số thứ t",
      "stem": "Phân tích trái là",
      "explanation": "Phân tích trái (left parse) là dãy số nguyên ghi số thứ tự các sản xuất được sử dụng theo đúng thứ tự trong suy dẫn trái.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 39",
      "section": "Đề 1 (trang 1–7)",
      "note": "Ghi chú xanh trên ảnh: bài 6 trang 4.",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Dãy số nguyên là số thứ tự của các sản xuất không đệ quy được dùng trong suy dẫn trái"
        },
        {
          "id": "b",
          "text": "Nghịch đảo của dãy số nguyên là số thứ tự của các sản xuất được dùng trong suy dẫn trái"
        },
        {
          "id": "c",
          "text": "Dãy số nguyên là số thứ tự của các sản xuất được dung trong suy dẫn trái"
        },
        {
          "id": "d",
          "text": "Không là đối tượng nào nói trên"
        }
      ],
      "answer": [
        "c"
      ],
      "fixedOrder": true
    },
    {
      "id": "th-d1-q40",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 1,
      "dedupKey": "hệ thống nào dưới đây để mô tả một số thuộc tính liên quan đến ngữ nghĩa của ngôn ngữ lập trình|stack|văn phạm hình thức|ôtômat hữu hạn|định nghĩa tựa cú pháp",
      "stem": "Hệ thống nào dưới đây để mô tả một số thuộc tính liên quan đến ngữ nghĩa của ngôn ngữ lập trình?",
      "explanation": "Định nghĩa tựa cú pháp (Syntax-Directed Definition — SDD) gắn các thuộc tính và quy tắc ngữ nghĩa vào sản xuất của văn phạm để mô tả ngữ nghĩa ngôn ngữ lập trình.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 40",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Ôtômat hữu hạn"
        },
        {
          "id": "b",
          "text": "Định nghĩa tựa cú pháp"
        },
        {
          "id": "c",
          "text": "Stack"
        },
        {
          "id": "d",
          "text": "Văn phạm hình thức"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d1-q41",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 9,
      "level": 1,
      "dedupKey": "mỗi sơ đồ cú pháp được xây dựng cho một|ký hiệu của văn phạm|ký hiệu không kết thúc|ký hiệu kết thúc|sản xuất",
      "stem": "Mỗi sơ đồ cú pháp được xây dựng cho một",
      "explanation": "Mỗi sơ đồ cú pháp (syntax diagram) được xây dựng cho một ký hiệu không kết thúc của văn phạm.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 41",
      "section": "Đề 1 (trang 1–7)",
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
      "id": "th-d1-q42",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 1,
      "dedupKey": "thuộc tính kế thừa được tính trên cây cú pháp có chú giải theo hướng|thứ tự bất kỳ|từ dưới lên|từ trên xuống|từ trên xuống hoặc từ các nút cùng cấp",
      "stem": "Thuộc tính kế thừa được tính trên cây cú pháp có chú giải theo hướng",
      "explanation": "Thuộc tính kế thừa (inherited attribute) của một nút được tính từ thuộc tính của nút cha (từ trên xuống) và/hoặc từ các nút anh em cùng cấp.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 42",
      "section": "Đề 1 (trang 1–7)",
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
        "d"
      ]
    },
    {
      "id": "th-d1-q43",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 1,
      "dedupKey": "hãy cho biết trong các thao tác sau thao tác nào thuộc phân tích ngữ nghĩa|kiểm tra số chiều của mảng đang sử dụng |kiểm tra xem một chú thích có điểm kết t|kiểm tra xem trong lệnh while có chứa từ|tìm địa chỉ phần tử của mảng trong stack",
      "stem": "Hãy cho biết trong các thao tác sau, thao tác nào thuộc phân tích ngữ nghĩa",
      "explanation": "Kiểm tra số chiều của mảng khi truy cập so với khai báo là kiểm tra kiểu/ngữ nghĩa. A thuộc từ vựng; C thuộc cú pháp; D thuộc sinh mã.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 43",
      "section": "Đề 1 (trang 1–7)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Kiểm tra xem một chú thích có điểm kết thúc không"
        },
        {
          "id": "b",
          "text": "Kiểm tra số chiều của mảng đang sử dụng có đung như khai bá o không"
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
      "id": "th-d1-q44",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 7,
      "level": 1,
      "dedupKey": "trong stack của bộ phân tích cú pháp tiền định chứa|mọi ký hiệu của văn phạm|tập ký hiệu không kết thúc|tập ký hiệu kết thúc|tập sản xuất",
      "stem": "Trong stack của bộ phân tích cú pháp tiền định chứa",
      "explanation": "Stack của bộ phân tích cú pháp tiền định LL(1) chứa mọi ký hiệu của văn phạm (cả ký hiệu không kết thúc lẫn ký hiệu kết thúc, kèm ký hiệu đáy $).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 44",
      "section": "Đề 1 (trang 1–7)",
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
      "id": "th-d1-q45",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 11,
      "level": 3,
      "dedupKey": "các lệnh dưới đây lệnh nào viết bằng mã ba địa chỉ được giới thiệu trong môn học|a t i b|t i 1 i|t i 1 x|t i y",
      "stem": "Các lệnh dưới đây, lệnh nào viết bằng mã ba địa chỉ được giới thiệu trong môn học?",
      "explanation": "Lệnh gán chỉ số dạng x[i] := y (ở đây là t[i] := y) là một dạng lệnh chuẩn của mã ba địa chỉ. Các phương án A, C, D đều gộp thêm phép toán số học vào lệnh truy cập mảng.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 1 · Câu 45",
      "section": "Đề 1 (trang 1–7)",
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
          "text": "a:=t[i]+b"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d2-q01",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 6,
      "level": 1,
      "dedupKey": "đâu là tên của một bộ sinh phân tích cú pháp|bison|compiler compiler|flex|yacht",
      "stem": "Đâu là tên của một bộ sinh phân tích cú pháp?",
      "explanation": "Bison (phiên bản GNU của Yacc) là bộ sinh phân tích cú pháp (parser generator). Flex là bộ sinh phân tích từ vựng; YACHT không phải công cụ chuẩn.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 1",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q02",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 8,
      "level": 2,
      "dedupKey": "điều kiện nào dưới đây là bắt buộc đối với một văn phạm có thể phân tích cú pháp theo phương pháp tr|văn phạm không đơn nghĩa|văn phạm ll k|văn phạm lr k|văn phạm tuyến tính trái",
      "stem": "Điều kiện nào dưới đây là bắt buộc đối với một văn\nphạm có thể phân tích cú pháp theo phương pháp\ntrên xuống tiền định",
      "explanation": "Điều kiện bắt buộc để phân tích cú pháp theo phương pháp từ trên xuống tiền định (không quay lui, nhìn trước k ký hiệu) là văn phạm thuộc lớp LL(k).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 2",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q03",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 5,
      "level": 2,
      "dedupKey": "công cụ nào dưới đây thích hợp nhất để mô tả các từ tố của một ngôn ngữ lập trình|biểu thức chính quy|bộ phân tích từ vựng|văn phạm chính quy|ôtômat hữu hạn",
      "stem": "Công cụ nào dưới đây thích hợp nhất để mô tả các từ\ntố của một ngôn ngữ lập trình?",
      "explanation": "Biểu thức chính quy (regular expression) là công cụ thích hợp nhất để mô tả mẫu dạng của các từ tố (token) trong ngôn ngữ lập trình.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 3",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q04",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 2,
      "dedupKey": "thông tin nào dưới đây không được lưu trữ trong bảng ký hiệu của một phạm vi ứng với chương trình co|những hàm và thủ tục có thể sử dụng mà k|thông tin về kiểu|tên của biến|địa chỉ bộ nhớ được phân phối",
      "stem": "Thông tin nào dưới đây không được lưu trữ trong\nbảng ký hiệu của một phạm vi ứng với chương trình\ncon?",
      "explanation": "Các hàm và thủ tục chuẩn (dùng không cần khai báo) được lưu trong phạm vi toàn cục (global scope) chứ không lưu trong bảng ký hiệu riêng của từng chương trình con.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 4",
      "section": "Đề 2 (trang 9–12)",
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
          "text": "Những hàm và thủ tục có thể sử dụng mà không\ncần khai báo"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "th-d2-q05",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 1,
      "dedupKey": "thuộc tính tổng hợp được tính trên cây cú pháp có chú giải theo hướng|thứ tự bất kỳ|từ dưới lên|từ trên xuống|từ trên xuống hoặc từ các nút cùng cấp",
      "stem": "Thuộc tính tổng hợp được tính trên cây cú pháp có\nchú giải theo hướng",
      "explanation": "Thuộc tính tổng hợp (synthesized attribute) của một nút được tính từ thuộc tính của các nút con (tính theo hướng từ dưới lên).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 5",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q06",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 3,
      "level": 1,
      "dedupKey": "một văn phạm là vô nghĩa nếu|tập ký hiệu kết thúc và tập ký hiệu khôn|tồn tại vế phải của một sản xuất không c|tồn tại vế trái của một sản xuất lầ ký h|tồn tại vế trái của sản xuất chứa nhiều ",
      "stem": "Một văn phạm là vô nghĩa nếu",
      "explanation": "Theo định nghĩa hình thức văn phạm G = (N, T, P, S), tập ký hiệu không kết thúc N và tập ký hiệu kết thúc T bắt buộc phải rời nhau (N ∩ T = ∅).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 6",
      "section": "Đề 2 (trang 9–12)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "tập ký hiệu kết thúc và tập ký hiệu không kết thúc\ncó chứa ký hiệu chung"
        },
        {
          "id": "b",
          "text": "tồn tại vế trái của sản xuất chứa nhiều hơn 1 ký\nhiệu"
        },
        {
          "id": "c",
          "text": "tồn tại vế trái của một sản xuất lầ ký hiệu kết thúc"
        },
        {
          "id": "d",
          "text": "tồn tại vế phải của một sản xuất không chứa ký\nhiệu kết thúc"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "th-d2-q07",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 7,
      "level": 1,
      "dedupKey": "trong stack của bộ phân tích cú pháp tiền định có thể chứa|mọi ký hiệu của văn phạm|tập ký hiệu không kết thúc|tập ký hiệu kết thúc|tập sản xuất",
      "stem": "Trong stack của bộ phân tích cú pháp tiền định có thể\nchứa",
      "explanation": "Stack của bộ phân tích cú pháp tiền định chứa cả ký hiệu kết thúc lẫn ký hiệu không kết thúc (mọi ký hiệu của văn phạm).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 7",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q08",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 8,
      "level": 3,
      "dedupKey": "trong các văn phạm sau văn phạm nào là ll k|s 00s s s1 s 1|s 1s0 s|s aa a bd b b b d d d|s aaa a aaa a a",
      "stem": "Trong các văn phạm sau, văn phạm nào là LL(k)?",
      "explanation": "Cả văn phạm A và B đều là LL(1) nên đều là LL(k) với k=1. Cụ thể: ở A, FIRST(B)={b,ε} rời với FOLLOW(B)={d,a} và FIRST(D)={d,ε} rời với FOLLOW(D)={a}; ở B, FIRST(1S0)={1} rời với FOLLOW(S)={0,$}. C và D có đệ quy trái và nhập nhằng nên không là LL(k).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 8",
      "section": "Đề 2 (trang 9–12)",
      "note": "Đề gốc ghi 'dung: B', tuy nhiên văn phạm A cũng là LL(1) (chính là đáp án đúng ở Đề 1 Câu 38). Do đó cả A và B đều đúng về mặt toán học.",
      "answerMismatch": true,
      "sourceAnswer": [
        "b"
      ],
      "type": "multi",
      "partial": true,
      "options": [
        {
          "id": "a",
          "text": "S → Aa,A → BD, B → b, B → ε, D → d, D → ε"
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
      "id": "th-d2-q09",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 9,
      "level": 1,
      "dedupKey": "đâu là kỹ thuật để lệnh if trong kpl có thể phân tích cú pháp bằng phương pháp đệ quy trên xuống|nhân tử|nhân tử ngược|nhân tử phải|nhân tử trái",
      "stem": "Đâu là kỹ thuật để lệnh if trong KPL có thể phân tích\ncú pháp bằng phương pháp đệ quy trên xuống",
      "explanation": "Nhân tử trái (left factoring) tách phần đầu chung 'IF Condition THEN Statement' của lệnh if có/không có nhánh else để có thể phân tích đệ quy từ trên xuống.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 9",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q10",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 1,
      "dedupKey": "khẳng định nào sau đây là đúng về cây cú pháp là có chú giải|mọi nút lá đều chỉ chứa các thuộc tính t|mọi nút trong đều có ít nhất một thuộc t|nó chứa tất cả các thuộc tính của tất cả|trên cây không có nút nào có thuộc tính ",
      "stem": "Khẳng định nào sau đây là đúng về cây cú pháp là có\nchú giải",
      "explanation": "Cây cú pháp có chú giải (annotated parse tree) là cây phân tích cú pháp mà tại mỗi nút có ghi giá trị tất cả các thuộc tính của nút đó.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 10",
      "section": "Đề 2 (trang 9–12)",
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
          "text": "Mọi nút trong đều có ít nhất một thuộc tính kế\nthừa"
        }
      ],
      "answer": [
        "a"
      ],
      "fixedOrder": true
    },
    {
      "id": "th-d2-q11",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 1,
      "level": 1,
      "dedupKey": "linker là|công cụ kết nối các module của chương tr|là công cụ để soạn thảo chương trình|là công cụ đọc mã nguồn chương trình|một dạng interpreter",
      "stem": "linker là",
      "explanation": "Linker (trình liên kết) là công cụ kết nối các module mã đối tượng (object files) và thư viện thành tệp thực thi hoàn chỉnh.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 11",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q12",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 3,
      "dedupKey": "cho lệnh kpl a 1 nếu a là tên của một thủ tục thì lỗi nào sẽ xảy ra|lỗi cú pháp|lỗi ngữ nghĩa|lỗi trong quá trình sinh mã|lỗi từ vựng",
      "stem": "Cho lệnh KPL a:=1; Nếu a là tên của một thủ tục thì\nlỗi nào sẽ xảy ra?",
      "explanation": "Về mặt cú pháp 'a := 1;' hợp lệ (IDENT := NUMBER;), nhưng khi phân tích ngữ nghĩa trình biên dịch tra bảng ký hiệu thấy 'a' là thủ tục (không phải biến hay tên hàm hiện tại) nên báo lỗi ngữ nghĩa.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 12",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q13",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 7,
      "level": 3,
      "dedupKey": "cho văn phạm s ab a aa b b bb c ô m b a của bảng phân tích tiền định có giá trị là|b bb|lỗi|s ab|tất cả các lựa chọn đều sai",
      "stem": "Cho văn phạm S → AB, A → aA | b, B → bB | c. Ô\nM[B,a] của bảng phân tích tiền định có giá trị là",
      "explanation": "Ta có FIRST(B) = {b, c} và B không sinh ε. Vì 'a' không thuộc FIRST(B), ô M[B, a] trống (báo lỗi).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 13",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q14",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 2,
      "level": 2,
      "dedupKey": "dạng lệnh nào trong mô tả dưới đây không thể đứng đầu một khối|lệnh là đích đến của lệnh goto có điều k|lệnh ngay sau lệnh goto không điều kiện|lệnh đầu của chu trình|lệnh đầu của chương trình con",
      "stem": "Dạng lệnh nào trong mô tả dưới đây không thể đứng\nđầu một khối ?",
      "explanation": "Ba quy tắc xác định lệnh đầu (leader) của khối cơ bản gồm: (1) lệnh đầu chương trình/chương trình con, (2) lệnh là đích của lệnh goto, (3) lệnh ngay sau lệnh goto. 'Lệnh đầu của chu trình' không phải là một quy tắc định nghĩa lệnh đầu (tuy thực tế thường trùng với đích goto).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 14",
      "section": "Đề 2 (trang 9–12)",
      "note": "Đề lỏng: lệnh đầu của chu trình thường là đích của một lệnh goto (lệnh quay lại đầu vòng lặp), khi đó nó vẫn đứng đầu khối được. Giữ đáp án gốc vì đây là phương án duy nhất không nằm trong 3 quy tắc xác định lệnh đầu khối.",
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
      "answer": [
        "a"
      ]
    },
    {
      "id": "th-d2-q15",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 8,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là đúng cho lớp ngôn ngữ ll 1|không ngôn ngữ ll 1 nào là ngôn ngữ chín|tồn tại ngôn ngữ ll 1 nằm ngoài lớp ngôn|tồn tại văn phạm ll 1 nhập nhằng|tồn văn phạm đệ quy trái tương đương với",
      "stem": "Khẳng định nào dưới đây là đúng cho lớp ngôn ngữ\nLL(1)",
      "explanation": "Một ngôn ngữ LL(1) có thể có nhiều văn phạm tương đương, trong đó tồn tại văn phạm đệ quy trái (khi khử đệ quy trái ta thu lại văn phạm LL(1)). A, B, D đều sai.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 15",
      "section": "Đề 2 (trang 9–12)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Không ngôn ngữ LL(1)nào là ngôn ngữ chính quy"
        },
        {
          "id": "b",
          "text": "Tồn tại ngôn ngữ LL(1) nằm ngoài lớp ngôn ngữ\nphi ngữ cảnh"
        },
        {
          "id": "c",
          "text": "Tồn văn phạm đệ quy trái tương đương với văn\nphạm LL(1)"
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
      "id": "th-d2-q16",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 7,
      "level": 1,
      "dedupKey": "khẳng định nào sau đây là đúng|first|follow s với s là ký hiệu đầu chứa|nếu a w là một sản xuất thì first a chứa|tất cả các khẳng định trên đều đúng",
      "stem": "Khẳng định nào sau đây là đúng?",
      "explanation": "Cả ba tính chất định nghĩa tập FIRST và FOLLOW (FIRST(ε)={ε}, $ ∈ FOLLOW(S), và nếu A→w thì FIRST(w) ⊆ FIRST(A)) đều đúng.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 16",
      "section": "Đề 2 (trang 9–12)",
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
          "text": "Nếu A → w là một sản xuất thì FIRST(A) chứa\nFIRST(w)"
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
      "id": "th-d2-q17",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 13,
      "level": 1,
      "dedupKey": "lệnh nào dưới đây có mô tả s t 2 b s t 3 pc s t 4 base p b t 1 pc q với t là đỉnh stack|call|ef|ep|eq",
      "stem": "Lệnh nào dưới đây có mô tả : s[t+2]:=b; s[t+3]:=pc;\ns[t+4]:=base(p); b:=t+1; pc:=q; với t là đỉnh stack",
      "explanation": "Trong máy ảo KPL, lệnh CALL p q thực hiện lưu ngữ cảnh lời gọi hàm/thủ tục: s[t+2]:=b (dynamic link), s[t+3]:=pc (return address), s[t+4]:=base(p) (static link), cập nhật b:=t+1 và nhảy pc:=q.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 17",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q18",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 7,
      "level": 1,
      "dedupKey": "xử lý nào dưới đây để khử đệ quy trái|chuyển đệ quy trái thành đệ quy phải|không được thêm ký hiệu không kết thúc m|loại bỏ một số sản xuất không đệ quy trá|thêm ký hiệu kết thúc mới",
      "stem": "Xử lý nào dưới đây để khử đệ quy trái:",
      "explanation": "Phép khử đệ quy trái biến đổi luật đệ quy trái (A → Aα | β) thành dạng đệ quy phải tương đương (A → βA', A' → αA' | ε).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 18",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q19",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 4,
      "level": 1,
      "dedupKey": "khẳng định nào là đúng với cấu trúc mảng của kpl|cho dùng mảng có số chiều tuỳ ý|chỉ cho phép dùng mảng 1 chiều|chỉ cho phép dùng mảng 1 và 2 chiều|không cho phép dùng mảng",
      "stem": "Khẳng định nào là đúng với cấu trúc mảng của KPL",
      "explanation": "Cấu trúc mảng của KPL cho phép khai báo mảng nhiều chiều tùy ý (định nghĩa đệ quy array(.n.) of Type).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 19",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q20",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 4,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là đúng với ebnf|bắt buộc phân cách các ký hiệu kết thúc |cần một ký pháp đặc biệt để mô tả ký hiệ|cặp chỉ một đối tượng có thể xuất hiện h|muốn thể hiện chu trình thì luật phải đệ",
      "stem": "Khẳng định nào dưới đây là đúng với EBNF",
      "explanation": "Trong EBNF, cặp ngoặc vuông [] biểu thị đối tượng tùy chọn (xuất hiện 0 hoặc 1 lần).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 20",
      "section": "Đề 2 (trang 9–12)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Cặp [] chỉ một đối tượng có thể xuất hiện hoặc\nkhông"
        },
        {
          "id": "b",
          "text": "Bắt buộc phân cách các ký hiệu kết thúc bằng cặp\nnháy đơn hoặc cặp nháy kép"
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
      "id": "th-d2-q21",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 1,
      "level": 1,
      "dedupKey": "phần mềm dịch từ một ngôn ngữ nào đó sang mã máy và thực thi được gọi là|assembler|bộ xử lý ngôn ngữ|trình biên dịch|trình thông dịch",
      "stem": "Phần mềm dịch từ một ngôn ngữ nào đó sang mã\nmáy và thực thi được gọi là",
      "explanation": "Bộ xử lý ngôn ngữ (language processor) là tên gọi chung cho các phần mềm dịch và/hoặc thực thi chương trình từ một ngôn ngữ nguồn (gồm trình biên dịch, trình thông dịch, assembler...).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 21",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q22",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 5,
      "level": 1,
      "dedupKey": "khẳng định nào sau đây là đúng|bộ phân tích từ vựng không cần quan tâm |bộ phân tích từ vựng là đệ quy vì phải x|tập chính quy dùng để biểu diễn dạng của|ô tô mat hữu hạn của bộ phân tích từ vựn",
      "stem": "Khẳng định nào sau đây là đúng?",
      "explanation": "Dạng của các từ tố được mô tả bằng biểu thức chính quy, tức là mỗi loại từ tố ứng với một tập chính quy (D đúng). A sai vì ngoặc lồng nhau thuộc phân tích cú pháp; B sai vì từ tố cũng được mô tả bằng luật của ngôn ngữ (slide Bài 5 tr.3); C sai vì ôtômat có thể có nhiều trạng thái kết thúc.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 22",
      "section": "Đề 2 (trang 9–12)",
      "note": "Trái đáp án gốc: file gốc chọn B. Sửa thành D theo slide Bài 5 (tr.3, 6) và đáp án gốc của câu trùng ở Bộ 1 câu 22 (Cô Hương & Thầy Hải).",
      "answerMismatch": true,
      "sourceAnswer": [
        "b"
      ],
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Bộ phân tích từ vựng là đệ quy vì phải xử lý\nnhững cặp ngoặc lồng nhau"
        },
        {
          "id": "b",
          "text": "Bộ phân tích từ vựng không cần quan tâm đến văn\nphạm của ngôn ngữ."
        },
        {
          "id": "c",
          "text": "Ô tô mat hữu hạn của bộ phân tích từ vựng chỉ\nđược phép có 1 trạng thái kết thúc duy nhất"
        },
        {
          "id": "d",
          "text": "Tập chính quy dùng để biểu diễn dạng của các từ\ntố"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "th-d2-q23",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 1,
      "level": 2,
      "dedupKey": "dãy nào dưới đây chỉ một thứ tự đúng|assembler compiler linker preprocessor|assembler compiler preprocessor linker|compiler assenbler preprocessor linker|preprocessor compiler assembler linker",
      "stem": "Dãy nào dưới đây chỉ một thứ tự đúng?",
      "explanation": "Quy trình biên dịch chuẩn: Preprocessor (tiền xử lý) → Compiler (biên dịch sang hợp ngữ) → Assembler (dịch sang mã máy đối tượng) → Linker (liên kết).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 23",
      "section": "Đề 2 (trang 9–12)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Assembler → Compiler → Preprocessor → Linker"
        },
        {
          "id": "b",
          "text": "Compiler → Assenbler → Preprocessor → Linker"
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
      "id": "th-d2-q24",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 11,
      "level": 3,
      "dedupKey": "các lệnh dưới đây lệnh nào viết bằng mã ba địa chỉ được giới thiệu|a t b|t i 1 i|t i 1 x|t i y 1",
      "stem": "Các lệnh dưới đây, lệnh nào viết bằng mã ba địa chỉ\nđược giới thiệu ?",
      "explanation": "Lệnh 'a := t + b' có đúng dạng chuẩn x := y op z của mã ba địa chỉ. Các phương án A, B, C đều gộp phép toán số học cùng lệnh truy cập chỉ số mảng.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 24",
      "section": "Đề 2 (trang 9–12)",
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
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "th-d2-q25",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 3,
      "level": 1,
      "dedupKey": "trong các văn phạm dưới đây văn phạm nào nhập nhằng|s 00s s s1 s 1|s aa a aa a a|s asb s bsa s c|s f s s f f a",
      "stem": "Trong các văn phạm dưới đây , văn phạm nào nhập\nnhằng?",
      "explanation": "Văn phạm D (S → 00S | S1 | 1) nhập nhằng vì xâu '0011' có 2 cây phân tích khác nhau: 00(11) và (001)1. Các văn phạm A, B, C đều đơn nghĩa.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 25",
      "section": "Đề 2 (trang 9–12)",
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
          "text": "S → F, S → (S + F ),F → a"
        },
        {
          "id": "d",
          "text": "S → 00S, S →S1, S → 1"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "d"
      ]
    },
    {
      "id": "th-d2-q26",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 12,
      "level": 1,
      "dedupKey": "đồ thị cho thấy mối liên hệ giữa các khối cơ sở gọi là gì|control flow graph|directed acyclic graph|hamiltonion graph|view graph",
      "stem": "Đồ thị cho thấy mối liên hệ giữa các khối cơ sở gọi là\ngì?",
      "explanation": "Đồ thị biểu diễn mối liên hệ luồng điều khiển giữa các khối cơ bản gọi là đồ thị dòng điều khiển (Control Flow Graph — CFG).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 26",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q27",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 3,
      "level": 3,
      "dedupKey": "cho văn phạm e e f e f f f f f id khẳng định nào dưới đây là đúng|có thứ tự ưu tiên cao hơn|có tứ tự ưu tiên cao hơn|và có cùng thứ tự ưu tiên|và có cùng thứ tự ưu tiên",
      "stem": "Cho văn phạm\nE -> E - F | E + F | F\nF -> F * F | id\nKhẳng định nào dưới đây là đúng?",
      "explanation": "Trong văn phạm E → E - F | E + F | F và F → F * F | id, hai phép '+' và '-' nằm cùng mức E nên có cùng độ ưu tiên (và thấp hơn '*' nằm ở mức F).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 27",
      "section": "Đề 2 (trang 9–12)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "- có thứ tự ưu tiên cao hơn +"
        },
        {
          "id": "b",
          "text": "- có tứ tự ưu tiên cao hơn *"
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
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d2-q28",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 9,
      "level": 1,
      "dedupKey": "mỗi sơ đồ cú pháp được xây dựng cho một|ký hiệu của văn phạm|ký hiệu không kết thúc|ký hiệu kết thúc|sản xuất",
      "stem": "Mỗi sơ đồ cú pháp được xây dựng cho một",
      "explanation": "Mỗi sơ đồ cú pháp được xây dựng cho một ký hiệu không kết thúc.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 28",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q29",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 4,
      "dedupKey": "cho văn phạm với các sản xuất s ab ba a as baa b b văn phạm này không là ll 1 vì|không phải những lý do nói trên|văn phạm nhập nhằng|văn phạm vi phạm điều kiện ll 1|văn phạm đệ quy phải",
      "stem": "Cho văn phạm với các sản xuất :\nS → aB ∣ bA ∣ ε\nA → aS ∣ bAA\nB → b\nVăn phạm này không là LL(1) vì:",
      "explanation": "`FOLLOW(S) = FOLLOW(A) = {a, b, $}`. Vì có `S → ε` mà `FIRST(aB)={a}` và `FIRST(bA)={b}` đều giao với `FOLLOW(S)`, văn phạm vi phạm trực tiếp điều kiện LL(1).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 29",
      "section": "Đề 2 (trang 9–12)",
      "note": "Trái đáp án gốc: file gốc chọn C (văn phạm nhập nhằng). C cũng là một lý do đúng, vì xâu \"bbabaa\" có 2 cây phân tích. Chọn B vì là lý do trực tiếp và khớp đáp án gốc của câu trùng ở Bộ 1 câu 29 và Bộ 2 câu 53 (Cô Hương & Thầy Hải).",
      "answerMismatch": true,
      "sourceAnswer": [
        "c"
      ],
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
      "fixedOrder": true,
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d2-q30",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 5,
      "level": 3,
      "dedupKey": "xét hàm checkkeyword trong bộ phân tích từ vựng của kpl tokentype checkkeyword char string int i for|keywords i tokentype|tk char|tk ident|tk keyword",
      "stem": "Xét hàm checkKeyword trong bộ phân tích từ vựng\ncủa KPL:\nTokenType checkKeyword(char *string) {\nint i;\nfor (i = 0; i < KEYWORDS_COUNT; i++)\nif (keywordEq(keywords[i].string, string))\nreturn ###;\nreturn TK_NONE;\n}\nCho biết cần điền đoạn mã nào dưới đây vào ###",
      "explanation": "Khi chuỗi khớp với từ khóa thứ i trong bảng keywords, hàm checkKeyword trả về loại từ tố tương ứng là keywords[i].tokenType.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 30",
      "section": "Đề 2 (trang 9–12)",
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
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d2-q31",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 1,
      "dedupKey": "hãy cho biết trong các thao tác sau thao tác nào thuộc phân tích từ vựng|kiểm tra số chiều của mảng đang sử dụng |kiểm tra xem một chú thích có điểm kết t|kiểm tra xem trong lệnh while có chứa từ|tìm địa chỉ phần tử của mảng trong stack",
      "stem": "Hãy cho biết trong các thao tác sau, thao tác nào\nthuộc phân tích từ vựng",
      "explanation": "Kiểm tra chú thích có đóng đúng (gặp '*)') hay không là nhiệm vụ của bộ phân tích từ vựng (scanner).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 31",
      "section": "Đề 2 (trang 9–12)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Kiểm tra xem một chú thích có điểm kết thúc\nkhông"
        },
        {
          "id": "b",
          "text": "Kiểm tra số chiều của mảng đang sử dụng có đúng\nnhư khai báo không"
        },
        {
          "id": "c",
          "text": "Kiểm tra xem trong lệnh while có chứa từ khóa do\nhay không"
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
      "id": "th-d2-q32",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 3,
      "level": 4,
      "dedupKey": "cho văn phạm với tập ký hiệu kết thúc a và các sản xuất s l a l ar lr r l câu a a có bao nhiêu cây p|0|1|2|3",
      "stem": "Cho văn phạm với tập ký hiệu kết thúc {a, ;, <, >}và\ncác sản xuất\nS → <L | a\nL → aR | <LR\nR → > | ;L\nCâu << a >; a > có bao nhiêu cây phân tích cú pháp\nkhác nhau?",
      "explanation": "Văn phạm S → <L | a, L → aR | <LR, R → > | ;L là văn phạm LL(1) nên không nhập nhằng. Suy dẫn duy nhất cho '<< a >; a >': S ⇒ <L ⇒ <<LR ⇒ <<aRR ⇒ <<a>R ⇒ <<a>;L ⇒ <<a>;aR ⇒ <<a>;a>. Do đó có đúng 1 cây phân tích cú pháp.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 32",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q33",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 8,
      "level": 3,
      "dedupKey": "cho văn phạm g n t p s với n s s b e j l t dấu phảy là dấu phân cách đồng thời là ký hiệu kết thúc p|văn phạm không là ll 1 nhưng là ll k với|văn phạm không là ll k với mọi k 0|văn phạm là ll 1|văn phạm là nhập nhằng",
      "stem": "Cho văn phạm G=(N,T, P,S) với N={S',S,B,E,J,L}, T=\n{;,:=,(,),,} (dấu phảy là dấu phân cách đồng thời là ký\nhiệu kết thúc), P:\nS' -> S\nS -> LB\nB ->;S;L | :=L\nE -> a | L\nJ ->,EJ | )\nL -> (EJ\nKhẳng định nào dưới đây là đúng",
      "explanation": "Các vế phải của B ({;}, {:=}), E ({a}, {(}), J ({,}, {)}) có tập FIRST đôi một rời nhau và không có sản xuất ε nên văn phạm là LL(1).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 33",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q34",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 4,
      "level": 3,
      "dedupKey": "cho văn phạm g viết trên ebnf boolexp true false boolexp or boolexp boolexp and boolexpr khẳng định |văn phạm g là nhập nhằng|văn phạm g là đơn nghĩa|văn phạm g tương đương với văn phạm bool|văn phạm g viết dưới dạng bnf là boolexp",
      "stem": "Cho văn phạm G viết trên EBNF\nboolExp → true | false | boolExp {or boolExp} |\nboolExp {and boolExpr}\nKhẳng định nào dưới đây là không đúng?",
      "explanation": "Văn phạm G sinh các biểu thức boolean với phép 'or' và 'and' có thể phân nhóm theo nhiều cách (nhập nhằng), nên khẳng định 'Văn phạm G là đơn nghĩa' là không đúng.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 34",
      "section": "Đề 2 (trang 9–12)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Văn phạm G viết dưới dạng BNF là:\n<boolExp> → 'true' | 'false' | <boolExp> 'or'\n<boolExp> | <boolExp> and <boolExpr>"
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
          "text": "Văn phạm G tương đương với văn phạm:\n<boolExp> → <disjunction> | <disjunction> 'and'\n<boolExp>\n<disjunstion> → <primitive>| <primitive> 'or'\n<disjunction>\n<primitive> → 'true'|'false'"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d2-q35",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 9,
      "level": 1,
      "dedupKey": "xử lý nào có trong bộ phân tích cú pháp theo phương pháp đệ quy trên xuống cho một tập các sơ đồ cú |mổi ký hiệu kết thúc trên sơ đồ được chu|mỗi chu trình được chuyển thành câu lệnh|mỗi ký hiệu không kết thúc trên sơ đồ đư|mỗi nhánh của sơ đồ chuyển thành một lời",
      "stem": "Xử lý nào có trong bộ phân tích cú pháp theo phương\npháp đệ quy trên xuống cho một tập các sơ đồ cú\npháp của một ngôn ngữ lập trình?",
      "explanation": "Trong phân tích cú pháp đệ quy từ trên xuống (recursive descent) xây dựng từ sơ đồ cú pháp, mỗi ký hiệu không kết thúc tương ứng với một thủ tục/hàm phân tích và mỗi lần xuất hiện của nó trên sơ đồ được chuyển thành một lời gọi thủ tục tương ứng.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 35",
      "section": "Đề 2 (trang 9–12)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Mỗi nhánh của sơ đồ chuyển thành một lời gọi thủ\ntục"
        },
        {
          "id": "b",
          "text": "Mổi ký hiệu kết thúc trên sơ đồ được chuyển\nthành một đoạn đối chiếu với các sản xuất của văn\nphạm"
        },
        {
          "id": "c",
          "text": "Mỗi chu trình được chuyển thành câu lệnh lặp\nhoặc một đoạn đối chiếu từ tố phụ thuộc nút tròn\nhay nút chữ nhật đứng ở đầu chu trình"
        },
        {
          "id": "d",
          "text": "Mỗi ký hiệu không kết thúc trên sơ đồ được\nchuyển thành một lời gọi thủ tục."
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "th-d2-q36",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 12,
      "level": 3,
      "dedupKey": "chiến lược tối ưu nào có thể áp dụng cho đoạn mã dưới đây temp6 4 i x a temp6 temp8 4 j temp9 a temp|copy propagation|loại bỏ biểu thức con chung|loại mã chết|tính giá trị hằng",
      "stem": "Chiến lược tối ưu nào có thể áp dụng cho đoạn mã\ndưới đây:\ntemp6 = 4 * i\nx = a[temp6]\ntemp8 = 4 * j\ntemp9 = a[temp8]\na[temp6] = temp9\ntemp10= 4 * j\na[temp10] = x\ngoto 100",
      "explanation": "Biểu thức '4 * j' được tính hai lần (temp8 = 4 * j và temp10 = 4 * j) mà giá trị j không đổi giữa hai lệnh, nên có thể áp dụng chiến lược loại bỏ biểu thức con chung (common subexpression elimination).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 36",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q37",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 9,
      "level": 3,
      "dedupKey": "cho hàm phân tích cú pháp danh sách các chỉ số của ngôn ngữ kpl cần điền nội dung nào cho dãy void c|if lookahead tokentype sb lsel|if lookahead tokentype tk ident|while lookahead tokentype sb lpar|while lookahead tokentype sb lsel",
      "stem": "Cho hàm phân tích cú pháp danh sách các chỉ số của\nngôn ngữ KPL. Cần điền nội dung nào cho dãy\n#####\nvoid compileIndexes(void) {\n#####\n{eat(SB_LSEL); compileExpression();\neat(SB_RSEL);}\n}",
      "explanation": "Trong KPL, một phần tử mảng có thể có nhiều chỉ số liên tiếp (. expr .)(. expr .)..., nên hàm compileIndexes dùng vòng lặp while (lookAhead->tokenType == SB_LSEL).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 37",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q38",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 13,
      "level": 3,
      "dedupKey": "lựa chọn nào dưới đây là đúng về sự tương ứng của các công cụ ở nhóm 1 với các giai đoạn của compile|a 2 b 1 c 4 d 3|a 3 b 1 c 4 d 2|a 3 b 4 c 1 d 2|a 4 b 1 c 2 d 3",
      "stem": "Lựa chọn nào dưới đây là đúng về sự tương ứng của\ncác công cụ ở Nhóm 1 với các giai đoạn của compiler\nở Nhóm 2?\nNhóm 1 Nhóm 2\nA. Biểu thức chính quy 1. Phân tích cú pháp\nB. Ôtômat đẩy xuống 2. Sinh mã\nC. Đồ thị dòng điều khiển 3. Phân tích từ vựng\nD. Phân phối thanh ghi 4. Tối ưu mã",
      "explanation": "Tương ứng đúng: A. Biểu thức chính quy — 3. Phân tích từ vựng; B. Ôtômat đẩy xuống — 1. Phân tích cú pháp; C. Đồ thị dòng điều khiển — 4. Tối ưu mã; D. Phân phối thanh ghi — 2. Sinh mã.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 38",
      "section": "Đề 2 (trang 9–12)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "A-4. B-1, C-2, D-3"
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
      "id": "th-d2-q39",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 4,
      "dedupKey": "xét định nghĩa tựa cú pháp sản xuất quy tắc ngữ nghĩa e e1 t e value e1 value t value e t e value t |160|20|40|80",
      "stem": "Xét định nghĩa tựa cú pháp\nSản xuất Quy tắc ngữ nghĩa\nE → E1 & T E.value = E1.value\n*T.value\nE → T E.value = T.value\nT → T1 # F T.value = T1.value +\nF.value\nT → F T.value = F.value\nF → num F.value = num.lexvalue\nĐâu là giá trị thuộc tính value của biểu thức\n2 & 3 # 5 & 6 # 4, biết rằng thuộc tính lexvalue của\nsố là giá trị của số đó do bộ phân tích từ vựng lưu trữ",
      "explanation": "Trong SDD đã cho, '#' thực hiện phép cộng (+) ở mức T (độ ưu tiên cao hơn) và '&' thực hiện phép nhân (*) ở mức E (độ ưu tiên thấp hơn). Do đó: 2 & 3 # 5 & 6 # 4 = 2 * (3 + 5) * (6 + 4) = 2 * 8 * 10 = 160.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 39",
      "section": "Đề 2 (trang 9–12)",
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
      "id": "th-d2-q40",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 4,
      "dedupKey": "có bao nhiêu từ tố token và bao nhiêu từ vị lexeme trong đoạn chương trình dưới đây program ct1 var |10 từ tố và 13 từ vị|10 từ tố và 23 từ vị|12 từ tố và 13 từ vị|không lựa chọn nào ở trên là đúng",
      "stem": "Có bao nhiêu từ tố (token) và bao nhiêu từ vị\n(lexeme) trong đoạn chương trình dưới đây:\nprogram ct1;\nvar y:integer; z:integer;\nbegin\ny:= readI;\nz:=y;\nend.",
      "explanation": "Đoạn chương trình có 10 loại từ tố (token type) phân biệt: KW_PROGRAM, TK_IDENT, SB_SEMICOLON, KW_VAR, SB_COLON, KW_INTEGER, KW_BEGIN, SB_ASSIGN, KW_END, SB_PERIOD; và 13 từ vị (lexeme) phân biệt: program, ct1, ;, var, y, :, integer, z, begin, :=, readI, end, . (tổng số lần xuất hiện của tất cả từ vị là 23).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 2 · Câu 40",
      "section": "Đề 2 (trang 9–12)",
      "note": "Đề đếm 13 từ vị phân biệt (không tính lặp); nếu tính tổng số lượt xuất hiện từ vị trong đoạn mã là 23 (phương án C).",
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
      "answer": [
        "b"
      ],
      "fixedOrder": true
    },
    {
      "id": "th-d3-q01",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 11,
      "level": 3,
      "dedupKey": "các lệnh dưới đây lệnh nào viết bằng mã ba địa chỉ được giới thiệu trong môn học|a t i b|t i 1 i|t i 1 x|t i y",
      "stem": "Các lệnh dưới đây, lệnh nào viết bằng mã ba địa chỉ\nđược giới thiệu trong môn học?",
      "explanation": "Lệnh gán chỉ số dạng t[i] := y là lệnh mã ba địa chỉ chuẩn. Các phương án A, C, D đều chứa thêm phép toán số học kèm truy cập mảng.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 1",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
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
          "text": "a:=t[i]+b"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d3-q02",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 2,
      "level": 1,
      "dedupKey": "từ khóa nào dưới đây có thể thay thế op trong lệnh máy op p q nếu mô tả của lệnh là t t 1 s t s base|la|lc|li|lv",
      "stem": "Từ khóa nào dưới đây có thể thay thế OP trong lệnh\nmáy : OP p q nếu mô tả của lệnh là t:=t+1;\ns[t]:=s[base(p)+q]; ( t là đỉnh stack)",
      "explanation": "Trong máy ảo KPL, lệnh LV p q (Load Value) tăng đỉnh stack t := t + 1 và nạp giá trị biến tại địa chỉ base(p) + q lên đỉnh stack: s[t] := s[base(p) + q].",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 2",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "LA"
        },
        {
          "id": "b",
          "text": "LC"
        },
        {
          "id": "c",
          "text": "LI"
        },
        {
          "id": "d",
          "text": "LV"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "th-d3-q03",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 1,
      "dedupKey": "hệ thống nào dưới đây để mô tả một số thuộc tính liên quan đến ngữ nghĩa của ngôn ngữ lập trình|stack|văn phạm hình thức|ôtômat hữu hạn|định nghĩa tựa cú pháp",
      "stem": "Hệ thống nào dưới đây để mô tả một số thuộc tính liên\nquan đến ngữ nghĩa của ngôn ngữ lập trình?",
      "explanation": "Định nghĩa tựa cú pháp (SDD) dùng để mô tả các thuộc tính ngữ nghĩa gắn với cấu trúc cú pháp của ngôn ngữ lập trình.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 3",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Ôtômat hữu hạn"
        },
        {
          "id": "b",
          "text": "Định nghĩa tựa cú pháp"
        },
        {
          "id": "c",
          "text": "Stack"
        },
        {
          "id": "d",
          "text": "Văn phạm hình thức"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d3-q04",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 2,
      "dedupKey": "thông tin nào dưới đây không được lưu trữ trong bảng ký hiệu của một phạm vi ứng với chương trình co|những hàm và thủ tục có thể sử dụng mà k|thông tin về kiểu|tên của biến|địa chỉ bộ nhớ đượ c phân phố i",
      "stem": "Thông tin nào dưới đây không được lưu trữ trong bảng\nký hiệu của một phạm vi ứng với chương trình con?",
      "explanation": "Các hàm và thủ tục chuẩn (không cần khai báo) được lưu ở phạm vi toàn cục, không lưu trong bảng ký hiệu riêng của từng chương trình con.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 4",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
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
          "text": "Địa chỉ bộ nhớ đượ c phân phố i"
        },
        {
          "id": "d",
          "text": "Những hàm và thủ tục có thể sử dụng mà không cần\nkhai báo"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "th-d3-q05",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 5,
      "level": 1,
      "dedupKey": "bộ phân tích từ vựng được xây dựng dựa trên mô hình|ôtômat hữu hạn|ôtômat tuyến tính giới nội|ôtômat đẩy xuống|ôtômat đẩy xuống mở rộng",
      "stem": "Bộ phân tích từ vựng được xây dựng dựa trên mô hình",
      "explanation": "Bộ phân tích từ vựng được xây dựng dựa trên mô hình ôtômat hữu hạn (FA/DFA).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 5",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Ôtômat đẩy xuống"
        },
        {
          "id": "b",
          "text": "Ôtômat hữu hạn"
        },
        {
          "id": "c",
          "text": "Ôtômat tuyến tính giới nội"
        },
        {
          "id": "d",
          "text": "Ôtômat đẩy xuống mở rộng"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d3-q06",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 2,
      "level": 2,
      "dedupKey": "dạng lệnh nào trong mô tả dưới đây không thể đứng đầu một khối|lệnh là đích đến của lệnh goto có điều k|lệnh ngay sau lệnh goto không điều kiện|lệnh đầu của chu trình|lệnh đầu của chương trình con",
      "stem": "Dạng lệnh nào trong mô tả dưới đây không thể đứng\nđầu một khối ?",
      "explanation": "Theo 3 quy tắc xác định lệnh đầu (leader) của khối cơ bản, 'Lệnh đầu của chu trình' không nằm trong định nghĩa quy tắc xác định lệnh đầu (khác với B, C, D).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 6",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "note": "Đề lỏng: lệnh đầu của chu trình thường là đích của một lệnh goto (lệnh quay lại đầu vòng lặp), khi đó nó vẫn đứng đầu khối được. Giữ đáp án gốc vì đây là phương án duy nhất không nằm trong 3 quy tắc xác định lệnh đầu khối.",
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
      "id": "th-d3-q07",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 13,
      "level": 1,
      "dedupKey": "việc kiểm tra sự tương ứng về kiểu giữa biến ở vế trái và biểu thức ở vế phải của lệnh gán được thực|phân tích cú pháp|phân tích ngữ nghĩa|phân tích từ vựng|sinh mã đích",
      "stem": "Việc kiểm tra sự tương ứng về kiểu giữa biến ở vế trái\nvà biểu thức ở vế phải của lệnh gán được thực hiện\ntrong giai đoạn nào?",
      "explanation": "Kiểm tra tương ứng kiểu giữa vế trái và vế phải lệnh gán thuộc giai đoạn phân tích ngữ nghĩa.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 7",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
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
      "id": "th-d3-q08",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 7,
      "level": 1,
      "dedupKey": "xử lý nào dưới đây để khử đệ quy trái|không được thêm ký hiệu không kết thúc m|loại bỏ một số sản xuất không đệ quy trá|thêm ký hiệu không kết thúc mới|thêm ký hiệu kết thúc mới",
      "stem": "Xử lý nào dưới đây để khử đệ quy trái:",
      "explanation": "Để khử đệ quy trái, ta thêm ký hiệu không kết thúc mới (A') và chuyển về dạng đệ quy phải.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 8",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Thêm ký hiệu không kết thúc mới"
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
      "id": "th-d3-q09",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 7,
      "level": 1,
      "dedupKey": "để mô tả hoạt động của giải thuật phân tích trên xuống tiền định người ta dùng|hình trạng|phân tích trái|stack|trạng thái",
      "stem": "Để mô tả hoạt động của giải thuật phân tích trên\nxuống tiền định người ta dùng",
      "explanation": "Hoạt động của giải thuật phân tích cú pháp từ trên xuống tiền định được mô tả thông qua các hình trạng (configuration).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 9",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Trạng thái"
        },
        {
          "id": "b",
          "text": "Stack"
        },
        {
          "id": "c",
          "text": "Hình trạng"
        },
        {
          "id": "d",
          "text": "Phân tích trái"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d3-q10",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 2,
      "level": 1,
      "dedupKey": "ngôn ngữ để viết chương trình dịch được gọi là|ngôn ngữ nguồn|ngôn ngữ thực hiện|ngôn ngữ điều khiển|ngôn ngữ đích",
      "stem": "Ngôn ngữ để viết chương trình dịch được gọi là",
      "explanation": "Ngôn ngữ được dùng để viết chương trình dịch gọi là ngôn ngữ thực hiện (implementation language).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 10",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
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
          "text": "Ngôn ngữ nguồn"
        },
        {
          "id": "d",
          "text": "Ngôn ngữ thực hiện"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "th-d3-q11",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 11,
      "level": 1,
      "dedupKey": "mã lệnh ba địa chỉ bao gồm|nhiều nhất 3 địa chỉ|tối đa 3 địa chỉ nhưng với có thể nhiều |ít nhất 3 địa chỉ|đúng 3 địa chỉ",
      "stem": "Mã lệnh ba địa chỉ bao gồm",
      "explanation": "Mỗi lệnh mã ba địa chỉ chứa nhiều nhất (tối đa) 3 địa chỉ.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 11",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Đúng 3 địa chỉ"
        },
        {
          "id": "b",
          "text": "Ít nhất 3 địa chỉ"
        },
        {
          "id": "c",
          "text": "Nhiều nhất 3 địa chỉ"
        },
        {
          "id": "d",
          "text": "Tối đa 3 địa chỉ nhưng với có thể nhiều hơn khi truy\ncập phần tử của mảng"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d3-q12",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 11,
      "level": 1,
      "dedupKey": "đầu vào của bộ sinh phân tích từ vựng là|chương trình nguồn|chương trình viết trên mã trung gian|tập các định nghĩa chính quy|văn phạm chính quy",
      "stem": "Đầu vào của bộ sinh phân tích từ vựng là",
      "explanation": "Đầu vào của bộ sinh phân tích từ vựng (như Lex/Flex) là đặc tả các từ tố bằng tập các định nghĩa chính quy (regular definitions).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 12",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Chương trình nguồn"
        },
        {
          "id": "b",
          "text": "Chương trình viết trên mã trung gian"
        },
        {
          "id": "c",
          "text": "Tập các định nghĩa chính quy"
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
      "id": "th-d3-q13",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 11,
      "level": 1,
      "dedupKey": "quá trình sinh mã trung gian trong mô hình một ngôn ngữ lập trình có thể biểu diễn qua|cây cú pháp có chú giải|danh mục được lưu trữ trong bảng ký hiệu|thuộc tính cho các ký hiệu của văn phạm|văn phạm",
      "stem": "Quá trình sinh mã trung gian trong mô hình một ngôn\nngữ lập trình có thể biểu diễn qua",
      "explanation": "Quá trình sinh mã trung gian có thể biểu diễn thông qua các thuộc tính trên cây cú pháp có chú giải.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 13",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Thuộc tính cho các ký hiệu của văn phạm"
        },
        {
          "id": "b",
          "text": "Danh mục được lưu trữ trong bảng ký hiệu"
        },
        {
          "id": "c",
          "text": "Cây cú pháp có chú giải"
        },
        {
          "id": "d",
          "text": "Văn phạm"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d3-q14",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 1,
      "level": 2,
      "dedupKey": "khẳng định nào nào dưới đây không đúng về trình thông dịch interpreter|trình biên dịch có tố c độ cao hơn trình|trình thông dịch là một loại trình dịch|trình thông dịch phân tích và thực hiện |trình thông dịch sinh ra chương trình đí",
      "stem": "Khẳng định nào nào dưới đây không đúng về trình\nthông dịch interpreter?",
      "explanation": "Trình thông dịch thực thi trực tiếp từng lệnh, không sinh ra chương trình đích trên Assembly.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 14",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Trình thông dịch phân tích và thực hiện từng lệnh"
        },
        {
          "id": "b",
          "text": "Trình thông dịch sinh ra chương trình đích trên\nAssembly"
        },
        {
          "id": "c",
          "text": "Trình thông dịch là một loại trình dịch"
        },
        {
          "id": "d",
          "text": "Trình biên dịch có tố c độ cao hơn trình thông dịch"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d3-q15",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 3,
      "dedupKey": "cho lệnh kpl a 1 nếu thay dấu chấm phảy bằng dấu chấm thì lỗi nào sẽ xảy ra|lỗi cú pháp|lỗi ngữ nghĩa|lỗi trong quá trình sinh mã|lỗi từ vựng",
      "stem": "Cho lệnh KPL a:=1;Nếu thay dấu chấm phảy bằng\ndấu chấm thì lỗi nào sẽ xảy ra?",
      "explanation": "Dấu chấm '.' là một từ tố hợp lệ (SB_PERIOD) trong KPL nên không phải lỗi từ vựng, nhưng đặt sau lệnh gán trong khối lệnh (thay vì ';') sẽ gây lỗi cú pháp.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 15",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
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
        "b"
      ]
    },
    {
      "id": "th-d3-q16",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 6,
      "level": 4,
      "dedupKey": "cho văn phạ m s asb s c và xâu aacbb hình trạng nào là hình trạng ngay sau q 2 s1as1 asbb|b 2 s1as1 asbb|không lựa chọn nào đúng|q 3 s1as1a sbb|q 3 s1as1as2 cbb",
      "stem": "Cho văn phạ m S-> aSb, S -> c và xâu aacbb. Hình\ntrạng nào là hình trạng ngay sau (q, 2, S1aS1,aSbb#)?",
      "explanation": "Ở hình trạng (q, 2, S1aS1, aSbb#), ký hiệu đầu stack D2 là 'a' khớp với ký tự thứ 2 của xâu vào 'aacbb' (là 'a'). Áp dụng bước đối chiếu: tăng vị trí đọc từ 2 lên 3, đẩy 'a' vào D1 thành S1aS1a, rút 'a' khỏi D2 còn Sbb# → (q, 3, S1aS1a, Sbb#).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 16",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "(q, 3, S1aS1aS2, cbb#)"
        },
        {
          "id": "b",
          "text": "(q, 3, S1aS1a, Sbb#)"
        },
        {
          "id": "c",
          "text": "(b, 2, S1aS1,aSbb#)"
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
      "id": "th-d3-q17",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 12,
      "level": 1,
      "dedupKey": "đồ thị cho thấy mối liên hệ giữa các khối cơ sở gọi là gì|control flow graph|directed acyclic graph|hamiltonion graph|view graph",
      "stem": "Đồ thị cho thấy mối liên hệ giữa các khối cơ sở gọi là\ngì?",
      "explanation": "Đồ thị biểu diễn mối liên hệ giữa các khối cơ sở là Control Flow Graph (CFG — đồ thị dòng điều khiển).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 17",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Directed acyclic graph"
        },
        {
          "id": "b",
          "text": "View graph"
        },
        {
          "id": "c",
          "text": "Control flow graph"
        },
        {
          "id": "d",
          "text": "Hamiltonion graph"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d3-q18",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 6,
      "level": 1,
      "dedupKey": "đâu là tên của một bộ sinh phân tích từ vựng|bison|không lựa chọn nào là đúng|lex|yacc",
      "stem": "Đâu là tên của một bộ sinh phân tích từ vựng?",
      "explanation": "Lex là bộ sinh phân tích từ vựng (scanner generator). Yacc và Bison là bộ sinh phân tích cú pháp.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 18",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Lex"
        },
        {
          "id": "b",
          "text": "Yacc"
        },
        {
          "id": "c",
          "text": "Bison"
        },
        {
          "id": "d",
          "text": "Không lựa chọn nào là đúng"
        }
      ],
      "answer": [
        "a"
      ],
      "fixedOrder": true
    },
    {
      "id": "th-d3-q19",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 6,
      "level": 1,
      "dedupKey": "để lưu trữ lịch sử chọn sản xuất của giải thuật phân tích top down quay lui người ta dùng|hình trạng|phân tích trái|stack|trạng thái",
      "stem": "Để lưu trữ lịch sử chọn sản xuất của giải thuật phân\ntích top down quay lui người ta dùng",
      "explanation": "Giải thuật phân tích từ trên xuống có quay lui dùng ngăn xếp (Stack — cụ thể là stack D1) để lưu trữ lịch sử chọn sản xuất và các ký hiệu đã khớp.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 19",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Trạng thái"
        },
        {
          "id": "b",
          "text": "Stack"
        },
        {
          "id": "c",
          "text": "Hình trạng"
        },
        {
          "id": "d",
          "text": "Phân tích trái"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d3-q20",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 5,
      "level": 3,
      "dedupKey": "dãy dưới đây chứa bao nhiêu từ tố của kpl c b a 1|0|5|6|8",
      "stem": "Dãy dưới đây chứa bao nhiêu từ tố của KPL? (*c := b\n+ a(*1*)",
      "explanation": "Chú thích trong KPL không lồng nhau, bắt đầu bằng '(*' và kết thúc ở '*)' đầu tiên nên cả dãy '(*c := b + a(*1*)' là một chú thích duy nhất → 0 từ tố.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 20",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "0"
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
        "a"
      ]
    },
    {
      "id": "th-d3-q21",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 4,
      "level": 1,
      "dedupKey": "dòng nào dưới đây đúng cú pháp kpl|a 1 b a|a integer|const a 1 b a|const a 1 b a",
      "stem": "Dòng nào dưới đây đúng cú pháp KPL?",
      "explanation": "Trong KPL, khai báo hằng cho phép dấu '+' hoặc '-' trước định danh hằng hoặc số: 'const a = 1; b = -a;' hoàn toàn đúng cú pháp. A sai vì integer là kiểu; B thiếu từ khóa const hoặc sai dấu gán ':='; D dùng ':=' trong khai báo hằng.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 21",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "a := integer;"
        },
        {
          "id": "b",
          "text": "a =1; b =-a;"
        },
        {
          "id": "c",
          "text": "const a =1;b =-a;"
        },
        {
          "id": "d",
          "text": "const a :=1; b :=a;"
        }
      ],
      "fixedOrder": true,
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d3-q22",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 4,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là đúng với ebnf|bắt buộc phân cách các ký hiệu kết thúc |cần một ký pháp đặc biệt để mô tả ký hiệ|cặp chỉ một đối tượng có thể xuất hiện h|muốn thể hiện chu trình thì luật phải đệ",
      "stem": "Khẳng định nào dưới đây là đúng với EBNF",
      "explanation": "Trong EBNF, cặp dấu [] chỉ một đối tượng tùy chọn (xuất hiện 0 hoặc 1 lần).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 22",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Cặp [] chỉ một đối tượng có thể xuất hiện hoặc không"
        },
        {
          "id": "b",
          "text": "Bắt buộc phân cách các ký hiệu kết thúc bằng cặp\nnháy đơn hoặc cặp nháy kép"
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
      "id": "th-d3-q23",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 12,
      "level": 1,
      "dedupKey": "việc xác định các biểu thức con chung và thay thế trong thời gian dịch thay vì tính toán vào thời gi|phân tích dòng điều khiển|tính giá trị hằng|tối ưu cục bộ|tối ưu trong khối cơ bản",
      "stem": "Việc xác định các biểu thức con chung và thay thế\ntrong thời gian dịch thay vì tính toán vào thời gian\nthực hiện được làm trong giai đoạn",
      "explanation": "Việc xác định và thay thế biểu thức con chung cục bộ được thực hiện trong giai đoạn tối ưu trong khối cơ bản (optimization within a basic block).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 23",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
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
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d3-q24",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 1,
      "dedupKey": "trong một compiler nơi chứa thông tin về các biến và các thuộc tính của chúng là|bảng ký hiệu|bảng phân tích cú pháp|cây cú pháp có chú giải|stack ngữ nghĩa",
      "stem": "Trong một compiler, nơi chứa thông tin về các biến và\ncác thuộc tính của chúng là",
      "explanation": "Bảng ký hiệu (symbol table) là cấu trúc dữ liệu lưu trữ thông tin về các biến, hàm, hằng, kiểu và các thuộc tính của chúng trong suốt quá trình dịch.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 24",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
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
      "id": "th-d3-q25",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 13,
      "level": 1,
      "dedupKey": "khi nào compiler xem xét đến các ký tự được phép sử dụng trong một ngôn ngữ lập trình|khi phân tích cú pháp|khi phân tích dòng dữ liệu|khi phân tích từ vựng|khi sinh mã đích",
      "stem": "Khi nào compiler xem xét đến các ký tự được phép sử\ndụng trong một ngôn ngữ lập trình?",
      "explanation": "Bộ phân tích từ vựng đọc từng ký tự của mã nguồn và kiểm tra xem ký tự đó có thuộc bảng chữ cái hợp lệ của ngôn ngữ hay không.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 25",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "khi phân tích từ vựng"
        },
        {
          "id": "b",
          "text": "khi phân tích cú pháp"
        },
        {
          "id": "c",
          "text": "khi sinh mã đích"
        },
        {
          "id": "d",
          "text": "khi phân tích dòng dữ liệu"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "th-d3-q26",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 13,
      "level": 2,
      "dedupKey": "tại sao lại tối ưu mã trên mã trung gian|vì chương trình tối ưu chạy trên mã trun|vì không thể sử dụng thông tin tối ưu kh|vì không thể tối ưu mã nguồn|vì mã trung gian không phụ thuộc máy",
      "stem": "Tại sao lại tối ưu mã trên mã trung gian?",
      "explanation": "Tối ưu trên mã trung gian có ưu điểm lớn nhất là không phụ thuộc vào máy đích, nhờ đó bộ tối ưu có thể tái sử dụng cho nhiều kiến trúc máy khác nhau.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 26",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Vì không thể tối ưu mã nguồn"
        },
        {
          "id": "b",
          "text": "Vì chương trình tối ưu chạy trên mã trung gian nhanh\nhơn mã đích"
        },
        {
          "id": "c",
          "text": "Vì không thể sử dụng thông tin tối ưu khi phân tích\ndòng dữ liệu"
        },
        {
          "id": "d",
          "text": "Vì mã trung gian không phụ thuộc máy"
        }
      ],
      "answer": [
        "d"
      ]
    },
    {
      "id": "th-d3-q27",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 6,
      "level": 1,
      "dedupKey": "kết quả của bộ phân tích cú pháp top down quay lui là|nghịch đảo của phân tích phải|nghịch đảo của phân tích trái|phân tích phải|phân tích trái",
      "stem": "Kết quả của bộ phân tích cú pháp top down quay lui là",
      "explanation": "Bộ phân tích cú pháp từ trên xuống quay lui cho kết quả là phân tích trái (dãy số thứ tự sản xuất trong suy dẫn trái).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 27",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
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
      "id": "th-d3-q28",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 11,
      "level": 1,
      "dedupKey": "giai đoạn nào trong compiler không phụ thuộc máy|phân tích cú pháp|phân tích từ vựng|sinh mã trung gian|tất cả các giai đoạn nói trên",
      "stem": "Giai đoạn nào trong compiler không phụ thuộc máy?",
      "explanation": "Cả ba giai đoạn phân tích từ vựng, phân tích cú pháp và sinh mã trung gian đều thuộc phần front-end, không phụ thuộc máy đích.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 28",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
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
      "id": "th-d3-q29",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 3,
      "level": 3,
      "dedupKey": "cho văn phạm e e f f e f f f f id khẳng định nào dưới đây là đúng|có thứ tự ưu tiên cao hơn|có thứ tự ưu tiên cao hơn|có tứ tự ưu tiên cao hơn|và có cùng thứ tự ưu tiên",
      "stem": "Cho văn phạm\nE -> E * F | F + E | F\nF -> F - F | id\nKhẳng định nào dưới đây là đúng?",
      "explanation": "Phép '-' nằm ở mức F (thấp hơn trong cây cú pháp) còn '*' và '+' nằm cùng mức E, nên '-' có độ ưu tiên cao hơn '*' và '+'.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 29",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "* có thứ tự ưu tiên cao hơn +"
        },
        {
          "id": "b",
          "text": "- có tứ tự ưu tiên cao hơn *"
        },
        {
          "id": "c",
          "text": "+ và - có cùng thứ tự ưu tiên"
        },
        {
          "id": "d",
          "text": "+ có thứ tự ưu tiên cao hơn *"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d3-q30",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 12,
      "level": 1,
      "dedupKey": "việc loại bỏ mã chết trong tối ưu mã trung gian nhằm mục đích|loại bỏ các hàm không liên quan đến chươ|loại bỏ các module chương trình sau khi |loại bỏ các đoạn mã không bao giờ được t|loại bỏ tất cả các nhãn",
      "stem": "Việc loại bỏ mã chết trong tối ưu mã trung gian nhằm\nmục đích",
      "explanation": "Loại bỏ mã chết (dead code elimination) xóa các đoạn mã không bao giờ được thực thi hoặc các phép tính tạo ra giá trị không bao giờ được sử dụng về sau.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 30",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Loại bỏ tất cả các nhãn"
        },
        {
          "id": "b",
          "text": "Loại bỏ các đoạn mã không bao giờ được thực hiện\nhoặc liên quan đến các biến chỉ sử dụng một lần"
        },
        {
          "id": "c",
          "text": "Loại bỏ các hàm không liên quan đến chương trình"
        },
        {
          "id": "d",
          "text": "Loại bỏ các module chương trình sau khi thựu hiện nó."
        }
      ],
      "answer": [
        "b"
      ],
      "fixedOrder": true
    },
    {
      "id": "th-d3-q31",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 1,
      "dedupKey": "khẳng định nào sau đây là đúng về cây cú pháp là có chú giải|mọi nút lá đều chỉ chứa các thuộc tính t|mọi nút trong đề có ít nhất một thuộc tí|nó chứa tất cả các thuộc tính của tất cả|trên cây không có nút nào có thuộc tính ",
      "stem": "Khẳng định nào sau đây là đúng về cây cú pháp là có\nchú giải",
      "explanation": "Cây cú pháp có chú giải là cây phân tích cú pháp có lưu đầy đủ giá trị tất cả các thuộc tính tại tất cả các nút của cây.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 31",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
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
          "text": "Mọi nút trong đề có ít nhất một thuộc tính kế thừa"
        }
      ],
      "answer": [
        "a"
      ],
      "fixedOrder": true
    },
    {
      "id": "th-d3-q32",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 7,
      "level": 4,
      "dedupKey": "cho văn phạm với các sản xuất s fr r s f id trong bảng phân tích m của văn phạm các ô m s id và m r |f id và r|s fr và lỗi|s fr và r|s fr và r s",
      "stem": "Cho văn phạm: với các sản xuất S → FR, R → *S | ε,\nF → id\nTrong bảng phân tích M, của văn phạm, các ô M[S,\nid] và M[R, $] tương ứng là",
      "explanation": "Ta có FIRST(FR) = FIRST(F) = {id} nên M[S, id] = {S → FR}. Với R → ε, vì FOLLOW(R) = FOLLOW(S) = {$} nên M[R, $] = {R → ε}.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 32",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "{S → FR} và {R → ε}"
        },
        {
          "id": "b",
          "text": "{S → FR} và { }(lỗi)"
        },
        {
          "id": "c",
          "text": "{S → FR} và {R → *S}"
        },
        {
          "id": "d",
          "text": "{F → id} và {R → ε}"
        }
      ],
      "answer": [
        "a"
      ]
    },
    {
      "id": "th-d3-q33",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 1,
      "level": 1,
      "dedupKey": "linker là|công cụ kết nối các module của chương tr|là công cụ để soạn thảo chương trình|là công cụ đọc mã nguồn chương trình|một dạng interpreter",
      "stem": "linker là",
      "explanation": "Linker (trình liên kết) là công cụ kết nối các module (tệp mã đối tượng) của chương trình thành chương trình thực thi.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 33",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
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
      "id": "th-d3-q34",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 7,
      "level": 1,
      "dedupKey": "khẳng định nào sau đây là đúng|first|follow s với s là ký hiệu đầu chứa|nếu a w là một sản xuất thì first a chứa|tất cả các khẳng định trên đều đúng",
      "stem": "Khẳng định nào sau đây là đúng?",
      "explanation": "Cả ba khẳng định về định nghĩa FIRST và FOLLOW đều đúng.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 34",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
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
          "text": "Nếu A → w là một sản xuất thì FIRST(A) chứa\nFIRST(w)"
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
      "id": "th-d3-q35",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 9,
      "level": 1,
      "dedupKey": "mỗi sơ đồ cú pháp được xây dựng cho một|ký hiệu của văn phạm|ký hiệu không kết thúc|ký hiệu kết thúc|sản xuất",
      "stem": "Mỗi sơ đồ cú pháp được xây dựng cho một",
      "explanation": "Mỗi sơ đồ cú pháp được xây dựng cho một ký hiệu không kết thúc.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 35",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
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
      "id": "th-d3-q36",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 12,
      "level": 2,
      "dedupKey": "trong những chủ đề được nói đến dưới đây chủ đề nào không liên quan đến phân tích ngữ nghĩa|kiểm tra sự tương ứng giữa việc sử dụng |phân chia chương trình thành các khối cơ|đảm bảo biến điều khiển chu trình for ph|đảm bảo trong mỗi phạm vi không tồn tại ",
      "stem": "Trong những chủ đề được nói đến dưới đây, chủ đề\nnào không liên quan đến phân tích ngữ nghĩa?",
      "explanation": "Phân chia chương trình thành các khối cơ bản thuộc giai đoạn sinh/tối ưu mã trung gian, không thuộc phân tích ngữ nghĩa.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 36",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Đảm bảo trong mỗi phạm vi không tồn tại hai tên\ntrùng nhau"
        },
        {
          "id": "b",
          "text": "Kiểm tra sự tương ứng giữa việc sử dụng hàm, biến\nvới khai báo của chúng"
        },
        {
          "id": "c",
          "text": "Phân chia chương trình thành các khối cơ bản"
        },
        {
          "id": "d",
          "text": "Đảm bảo biến điều khiển chu trình for phải có kiểu\nnguyên"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d3-q37",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 6,
      "level": 1,
      "dedupKey": "khẳng định nào dưới đây là về một nguyên tắc mà mọi compiler phải tuân thủ|compiler không bao giờ được phép quay lu|compiler phải giữ nguyên ý nghĩa của chư|compiler phải sinh đượcmã đích hiệu quả |compiler phải đưa ra các lỗi về kiểu dựa",
      "stem": "Khẳng định nào dưới đây là về một nguyên tắc mà mọi\ncompiler phải tuân thủ?",
      "explanation": "Mọi trình biên dịch bắt buộc phải giữ nguyên ý nghĩa (bảo toàn ngữ nghĩa) của chương trình nguồn sau khi dịch.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 37",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Compiler không bao giờ được phép quay lui"
        },
        {
          "id": "b",
          "text": "Compiler phải đưa ra các lỗi về kiểu dựa trên cây cú\npháp có chủ giải"
        },
        {
          "id": "c",
          "text": "Compiler phải giữ nguyên ý nghĩa của chương trình\nsau khi dịch"
        },
        {
          "id": "d",
          "text": "Compiler phải sinh đượcmã đích hiệu quả hơn mã\nđích sinh bằng tay"
        }
      ],
      "answer": [
        "c"
      ]
    },
    {
      "id": "th-d3-q38",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 6,
      "level": 1,
      "dedupKey": "phân tích phải là|dãy số nguyên là số thứ tự của các sản x|dãy số nguyên là số thứ tự của các sản x|không là đối tượng nào nói trên|nghịch đảo của dãy số nguyên là số thứ t",
      "stem": "Phân tích phải là",
      "explanation": "Phân tích phải (right parse) được định nghĩa là nghịch đảo của dãy số thứ tự các sản xuất được dùng trong suy dẫn phải (đây chính là thứ tự rút gọn của bộ phân tích từ dưới lên).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 38",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "note": "Phương án B trong đề gốc viết hơi đảo chữ ('sản xuất phải được dung trong suy dẫn' thay vì 'sản xuất được dùng trong suy dẫn phải').",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "Dãy số nguyên là số thứ tự của các sản xuất được\ndùng trong suy dẫn nào đó"
        },
        {
          "id": "b",
          "text": "Nghịch đảo của dãy số nguyên là số thứ tự của các\nsản xuất phải được dung trong suy dẫn"
        },
        {
          "id": "c",
          "text": "Dãy số nguyên là số thứ tự của các sản xuất được\ndung trong suy dẫn phải"
        },
        {
          "id": "d",
          "text": "Không là đối tượng nào nói trên"
        }
      ],
      "answer": [
        "b"
      ],
      "fixedOrder": true
    },
    {
      "id": "th-d3-q39",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 5,
      "level": 3,
      "dedupKey": "xét hàm checkkeyword dưới đây tokentype checkkeyword char string int i for i 0 i keywords count i if|keywords i tokentype|tk char|tk ident|tk keyword",
      "stem": "Xét hàm checkKeyword dưới đây\nTokenType checkKeyword(char *string) {\nint i;\nfor (i = 0; i < KEYWORDS_COUNT; i++)\nif (keywordEq(keywords[i].string, string))\nreturn ###;\nreturn TK_NONE;\n}\nCho biết cần điền đoạn mã nào dưới đây vào ###",
      "explanation": "Khi chuỗi khớp với keywords[i].string, hàm checkKeyword trả về keywords[i].tokenType.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 39",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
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
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d3-q40",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 9,
      "level": 3,
      "dedupKey": "void compileprogram void assert parsing a program eat kw program eat tk ident eat sb semicolon eat s|compileblock|compileblock2|eat sb semicolon|missingtoken tokentype lookahead lineno ",
      "stem": "void compileProgram(void) {\nassert(\"Parsing a Program ....\");\neat(KW_PROGRAM);\neat(TK_IDENT);\neat(SB_SEMICOLON);\n###\neat(SB_PERIOD);\nassert(\"Program parsed!\");\n}",
      "explanation": "Cấu trúc chương trình KPL là: PROGRAM ident ; Block . Do đó sau eat(SB_SEMICOLON) và trước eat(SB_PERIOD) cần gọi compileBlock();.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 40",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "compileBlock2();"
        },
        {
          "id": "b",
          "text": "compileBlock();"
        },
        {
          "id": "c",
          "text": "eat(SB_SEMICOLON);"
        },
        {
          "id": "d",
          "text": "missingToken(tokenType, lookAhead->lineNo,\nlookAhead->colNo);"
        }
      ],
      "answer": [
        "b"
      ]
    },
    {
      "id": "th-d3-q41",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 3,
      "level": 4,
      "dedupKey": "cho văn phạm với tập ký hiệu kết thúc a và các sản xuất s l a l ar lr r l câu a a có bao nhiêu cây p|0|1|2|3",
      "stem": "Cho văn phạm với tập ký hiệu kết thúc {a, ;, <, >}và\ncác sản xuất\nS → <L | a\nL → aR | <LR\nR → > | ;L\nCâu << a >; a > có bao nhiêu cây phân tích cú pháp\nkhác nhau?",
      "explanation": "Văn phạm là LL(1) nên không nhập nhằng; câu '<< a >; a >' có duy nhất 1 cây phân tích cú pháp.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 41",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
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
      "id": "th-d3-q42",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 12,
      "level": 3,
      "dedupKey": "chiến lược tối ưu nào có thể áp dụng cho đoạn mã dưới đây temp6 4 i x a temp6 temp8 4 j temp9 a temp|copy propagation|loại bỏ biểu thức con chung|loại mã chết|tính giá trị hằng",
      "stem": "Chiến lược tối ưu nào có thể áp dụng cho đoạn mã\ndưới đây:\ntemp6 = 4 * i\nx = a[temp6]\ntemp8 = 4 * j\ntemp9 = a[temp8]\na[temp6] = temp9\ntemp10= 4 * j\na[temp10] = x\ngoto 100",
      "explanation": "Biểu thức '4 * j' lặp lại ở temp8 = 4 * j và temp10 = 4 * j trong khi j không thay đổi → áp dụng loại bỏ biểu thức con chung.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 42",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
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
      "id": "th-d3-q43",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 9,
      "level": 3,
      "dedupKey": "cho hàm phân tích danh sách các chỉ số cần điền nội dung nào cho dãy void compileindexes void eat sb|if lookahead tokentype sb lsel|if lookahead tokentype tk ident|while lookahead tokentype sb lpar|while lookahead tokentype sb lsel",
      "stem": "Cho hàm phân tích danh sách các chỉ số. Cần điền nội\ndung nào cho dãy #####\nvoid compileIndexes(void) {\n#####\n{ eat(SB_LSEL); compileExpression();\neat(SB_RSEL); }\n}",
      "explanation": "Danh sách chỉ số mảng trong KPL lặp 0 hoặc nhiều lần cặp (. Expression .), nên cần vòng lặp while (lookAhead->tokenType == SB_LSEL).",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 43",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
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
      "id": "th-d3-q44",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 10,
      "level": 4,
      "dedupKey": "cho đoạn chương trình kpl procedure a var x y integer procedure b var x z char begin s1 end b proced|không lựa chọn nào đúng|trong s1 x của a y x của b và z trong s2|trong s1 x của b y và z trong s2 x của b|trong s1 x của b z và y trong s2 x của a",
      "stem": "Cho đoạn chương trình KPL\nProcedure A;var x, y : integer ;\nProcedure B; var x, z : char ;\nbegin S1 end (*B*);\nProcedure C; var I : integer ;\nbegin S2 end (*C*);\nBEGIN S3 END (*A*);\nCác biến có thể truy cập được trong S1 và S2 là:",
      "explanation": "Theo quy tắc phạm vi tĩnh (phạm vi gần nhất): trong S1 (thủ tục B lồng trong A) truy cập được x của B (che x của A), z của B và y của A; trong S2 (thủ tục C lồng trong A) truy cập được I của C, x của A và y của A.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 44",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "trong S1: x của A, y, x của B và z ; trong S2: x của B,\ny và I"
        },
        {
          "id": "b",
          "text": "trong S1: x của B, y và z ; trong S2:x của B, I và z"
        },
        {
          "id": "c",
          "text": "trong S1: x của B, z và y; trong S2 x của A, I và y"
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
      "id": "th-d3-q45",
      "bank": "exam",
      "examSet": "thctd",
      "chapter": 9,
      "level": 3,
      "dedupKey": "cần điền giá trị nào vào vị trí void eat tokentype tokentype if lookahead tokentype tokentype printt|compileblock|compileprogram|không lựa chọn nào đúng|scan",
      "stem": "Cần điền giá trị nào vào vị trí ###\nvoid eat(TokenType tokenType) {\nif (lookAhead->tokenType == tokenType) {\nprintToken(lookAhead);\n###\n} else missingToken(tokenType, lookAhead->lineNo,\nlookAhead->colNo);\n}",
      "explanation": "Trong bộ phân tích cú pháp KPL, hàm eat(tokenType) khi khớp được lookAhead->tokenType == tokenType sẽ in token và gọi scan() để đọc từ tố tiếp theo.",
      "ref": "tổng-hợp-đề-chữa-ctd(1).pdf · Đề 3 · Câu 45",
      "section": "Đề 3 – Cuối kỳ 2015-2016 (trang 13–16)",
      "type": "single",
      "options": [
        {
          "id": "a",
          "text": "compileBlock ()"
        },
        {
          "id": "b",
          "text": "scan();"
        },
        {
          "id": "c",
          "text": "compileProgram();"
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
    }
  ]
});
