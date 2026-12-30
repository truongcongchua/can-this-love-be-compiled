# Blueprint bổ sung Bài 3 – Câu cơ bản (mức 1–2)

Trạng thái: **ĐÃ DUYỆT** (30/12/2026, bản 1). Đã viết vào `web/data/ch03.js` (q54–q65).
Bổ sung cho [ch03.md](ch03.md) và [ch03-nang-cao.md](ch03-nang-cao.md). Lý do: bạn thấy các bài ít câu Nhớ và Hiểu so với đề cuối kỳ.

Câu hỏi do Claude soạn từ `Slides/unit3.pdf`; không phải câu chính thức của môn học.

## 1. Cách chia hai phần
- **Cơ bản:** câu của blueprint gốc, câu mức 1–2 của đề nâng cao, và các câu mới dưới đây.
- **Nâng cao:** 16 câu mức 3–4 của đề nâng cao, giữ nguyên nội dung, gắn `adv: true`.

| Phần cơ bản | Mức 1 | Mức 2 | Mức 3 | Mức 4 | Tổng | Nhớ + Hiểu |
|---|---|---|---|---|---|---|
| Hiện có | 9 | 16 | 12 | 7 | 44 | 57% |
| Thêm 12 câu | 16 | 21 | 12 | 7 | 56 | **66%** |

Mốc so sánh: đề cuối kỳ 20241 có 66% câu mức 1–2 (mức do dự án gán). Loại câu mới: 11 chọn 1, 1 điền bảng.

## 2. Danh sách câu
Phương án đúng có dấu ✔. Web tự xáo thứ tự phương án. Phần `why` của từng phương án viết ở bước nội dung.

**q54 · mức 1 · chọn 1 · tr.2** — Theo slide, **phân tích cú pháp** là quá trình gì?

- ✔ Kiểm tra một xâu có được xây dựng từ một văn phạm hình thức hay không
- Tách dãy ký tự của văn bản nguồn thành các từ tố
- Kiểm tra kiểu của các toán hạng trong biểu thức
- Dịch văn bản nguồn thành mã đích
- *Giải thích:* Ba phương án sai lần lượt là phân tích từ vựng, phân tích ngữ nghĩa và sinh mã.

**q55 · mức 1 · điền bảng · tr.7, 9** — Theo slide, mỗi đối tượng là ví dụ của lớp ngôn ngữ nào? Gõ `0` = đệ quy kể được, `1` = cảm ngữ cảnh, `2` = phi ngữ cảnh, `3` = chính quy.

- Từ tố của ngôn ngữ lập trình → `3`
- Ngôn ngữ của các phân tử DNA → `1`
- Các bài toán tổng quát → `0`
- *Giải thích:* Lớp 2 không dùng tới: trên slide, ví dụ của lớp này là ngôn ngữ lập trình.

**q56 · mức 1 · chọn 1 · tr.9** — Ngoài văn phạm chính quy, công cụ nào được dùng để **biểu diễn** ngôn ngữ chính quy?

- ✔ Biểu thức chính quy
- Ôtômat đẩy xuống
- Máy Turing
- Văn phạm cảm ngữ cảnh
- *Giải thích:* Bảng tr.9, dòng Chính quy, cột công cụ sản sinh.

**q57 · mức 1 · chọn 1 · tr.12** — Trong định nghĩa văn phạm tổng quát, vế trái `α` của sản xuất `α → β` phải thỏa điều kiện gì?

- ✔ Chứa ít nhất một ký hiệu không kết thúc
- Là đúng một ký hiệu không kết thúc
- Chỉ gồm các ký hiệu kết thúc
- Có thể là xâu rỗng
- *Giải thích:* "Đúng một ký hiệu không kết thúc" là điều kiện riêng của văn phạm phi ngữ cảnh.

**q58 · mức 2 · chọn 1 · tr.5** — Coi một đoạn chương trình C là một xâu trên bảng chữ gồm các **từ tố**. Xâu `x = y + 10;` có độ dài bao nhiêu?

- ✔ 6
- 5
- 7
- 11
- *Giải thích:* Sáu từ tố: `x`, `=`, `y`, `+`, `10`, `;`. 5 là quên `;`; 7 là tách `10` thành hai; 11 là đếm ký tự kể cả khoảng trắng.

**q59 · mức 2 · chọn 1 · tr.6** — Xâu nào thuộc ngôn ngữ `{ aⁿ | n là số nguyên tố }`?

- ✔ `aaaaa`
- `aaaa`
- `a`
- `ε`
- *Giải thích:* Độ dài 5 là số nguyên tố; 4, 1 và 0 thì không.

**q60 · mức 2 · chọn 1 · tr.10** — Cho văn phạm (tr.10):
```
<câu>      ::= <chủ ngữ> <vị ngữ>
<chủ ngữ>  ::= <danh ngữ>
<danh ngữ> ::= <danh từ> <tính từ>
<vị ngữ>   ::= <động từ> <bổ ngữ>
<bổ ngữ>   ::= <danh từ> <tính từ>
<động từ>  ::= bắt
<danh từ>  ::= mèo | chuột
<tính từ>  ::= nhỏ
```
Câu nào do văn phạm sinh ra?

- ✔ chuột nhỏ bắt mèo nhỏ
- mèo bắt chuột
- mèo nhỏ bắt
- bắt mèo nhỏ chuột nhỏ
- *Giải thích:* Danh từ nào cũng phải có tính từ theo sau, và vị ngữ phải có bổ ngữ. "Chuột nhỏ bắt mèo nhỏ" lạ về nghĩa nhưng đúng cú pháp.

**q61 · mức 1 · chọn 1 · tr.13** — Cách viết `A → β | γ` có nghĩa là gì?

- ✔ Có hai sản xuất `A → β` và `A → γ`
- Có một sản xuất mà vế phải là `β` nối với `γ`
- Có hai sản xuất `A → β` và `β → γ`
- Dấu `|` là một ký hiệu kết thúc nằm giữa `β` và `γ`
- *Giải thích:* `|` là ký hiệu viết gộp, không thuộc Σ hay Δ.

**q62 · mức 1 · chọn 1 · tr.17** — Trong **suy dẫn phải**, ở mỗi bước ký hiệu nào được thay?

- ✔ Ký hiệu không kết thúc nằm bên phải nhất trong dạng câu
- Ký hiệu cuối cùng của dạng câu, dù là kết thúc hay không kết thúc
- Ký hiệu không kết thúc nằm bên trái nhất trong dạng câu
- Một ký hiệu không kết thúc bất kỳ
- *Giải thích:* Ký hiệu kết thúc không bao giờ được thay.

**q63 · mức 1 · chọn 1 · tr.21** — Theo slide, cách xử lý một văn phạm nhập nhằng để giữ đúng thứ tự ưu tiên của toán tử là gì?

- ✔ Thay bằng một văn phạm không nhập nhằng thể hiện thứ tự ưu tiên
- Luôn dùng suy dẫn trái thay cho suy dẫn phải
- Khử đệ quy trái của văn phạm
- Bỏ bớt một trong các sản xuất chứa toán tử
- *Giải thích:* Chỉ dùng suy dẫn trái thì xâu vẫn có hai suy dẫn trái; khử đệ quy trái không khử nhập nhằng; bỏ sản xuất làm đổi ngôn ngữ.

**q64 · mức 2 · chọn 1 · tr.13** — Văn phạm số thực `S → -A | A`, `A → B.B | B`, `B → CB | C`, `C → 0 | 1 | … | 9` có tất cả bao nhiêu **sản xuất**?

- ✔ 16
- 4
- 7
- 10
- *Giải thích:* 2 + 2 + 2 + 10 = 16. Mỗi vế phải ngăn bởi `|` là một sản xuất.

**q65 · mức 2 · chọn 1 · tr.16–19** — Cây suy dẫn của một xâu **không** cho biết điều gì?

- ✔ Thứ tự áp dụng các sản xuất
- Các sản xuất đã được dùng
- Ký hiệu đầu của văn phạm
- Xâu được sinh ra
- *Giải thích:* Nhiều suy dẫn chỉ khác thứ tự thay thế có chung một cây.

## 3. Rà trùng
Đã so đề và phương án của từng câu với **939 câu** đang có trên web (13 bài và 5 bộ đề) và với các câu mới khác, theo độ giống về từ ngữ, rồi đọc tay các cặp giống nhất. Không có cặp nào hỏi cùng một ý với cùng dữ kiện. Các câu gần nhau nhất:

| Câu mới | Câu cũ gần nhất | Khác ở chỗ |
|---|---|---|
| q56 | q03, q04 | Câu cũ hỏi công cụ **đoán nhận**; câu mới hỏi biểu thức chính quy |
| q62 | q11 | q11 phân loại một suy dẫn cho trước; câu mới hỏi định nghĩa suy dẫn phải |
| q64 | q09, q15, q16 | Dùng chung văn phạm số thực của slide, nhưng hỏi số sản xuất |

Giới hạn: so từ ngữ không bắt được hai câu cùng ý nhưng diễn đạt khác hẳn; phần đó dựa vào đọc tay.

## 4. Kiểm đáp án
`node web/tools/check-co-ban.js`: 42 kiểm tra đúng, 0 sai (chung cho Bài 3, 7, 8, 9). Script tính lại các câu có tính toán; câu định nghĩa thì đối chiếu với ảnh slide.

## 5. Kết quả rà soát (`assessment-validity-checker`)
| Mức | Câu | Vấn đề | Xử lý |
|---|---|---|---|
| Vừa | q63 | Phương án đúng dài gấp đôi các phương án khác, dễ đoán | Đã rút gọn |
| Nhẹ | q60 | Câu đúng nghe lạ về nghĩa | Giữ: đó là ý cần kiểm (đúng cú pháp khác đúng nghĩa) |

Không còn lỗi nặng. Không dùng `coverage-audit` vì không có nguồn ngoài mới.

## 6. Quyết định đã chốt (30/12/2026)
1. Bạn duyệt cả 12 câu, không bỏ câu nào.
2. Phần cơ bản hướng tới khoảng 66% câu mức 1–2, là ngoại lệ của quy tắc "đừng thêm câu nhớ/hiểu chỉ để đủ số" ở `docs/06`.
3. Khi viết nội dung, lời giải của vài câu được viết lại để không gọi phương án theo số thứ tự, vì web xáo phương án. Đề và đáp án giữ nguyên.
