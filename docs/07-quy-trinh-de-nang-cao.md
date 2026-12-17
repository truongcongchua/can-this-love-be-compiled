# 07. Quy trình thiết kế đề nâng cao cho một bài

Cập nhật: 17/12/2026. Rút ra từ lần làm bổ sung Bài 3 ([design/ch03-nang-cao.md](../design/ch03-nang-cao.md)) và lần đối chiếu nguồn ngoài ([design/nguon-ngoai-coverage.md](../design/nguon-ngoai-coverage.md)). Bổ sung cho [06](06-quy-trinh-thiet-ke-bai-tap.md): mọi quy tắc của 06 vẫn áp dụng, file này chỉ ghi phần **khác** hoặc **thêm**.

"Đề nâng cao" là bộ câu bổ sung cho một bài đã có blueprint `design/chNN.md` được duyệt. Bộ câu này dồn vào mức 3–4, thường theo dạng đề của trường khác.

## 1. Khi nào làm
- Bạn thấy quiz của bài còn dễ.
- Có nguồn đề mới trong `refs/` và bảng độ phủ nguồn ngoài cho thấy bài này còn thiếu dạng nào đó (dòng "một phần" hoặc "không" mà nằm trong slide).
- **Không làm** chỉ để tăng số câu. Không làm cho dạng bài ngoài slide của cả môn (vd LR, bảng phương thức ảo, cấp phát thanh ghi; xem mục "Tóm tắt khoảng trống" của bảng độ phủ nguồn ngoài).

## 2. Các bước
| # | Bước | Đầu ra | Ai làm |
|---|---|---|---|
| 1 | Thu thập nguồn, ghi mức tin cậy | mục 0 của blueprint nâng cao | Claude |
| 2 | Đối chiếu nguồn với bài bằng skill `coverage-audit` | dòng của bài trong `design/nguon-ngoai-coverage.md` (hoặc bảng riêng) | Claude |
| 3 | Đối chiếu với bộ câu hiện có: dạng nào còn thiếu, dạng nào đã có | mục 1 "Vì sao quiz hiện tại còn dễ" | Claude |
| 4 | Viết blueprint nâng cao | `design/chNN-nang-cao.md` (mục 3) | Claude |
| 5 | Kiểm mọi đáp án và mọi phương án nhiễu bằng script nháp | mục "Kiểm đáp án" có bảng kết quả theo câu | Claude |
| 6 | Tự soát bằng skill `assessment-validity-checker` rồi sửa | mục "Lịch sử sửa" | Claude |
| 7 | **Duyệt** | trạng thái "ĐÃ DUYỆT" | **Bạn** |
| 8–12 | Như bước 5–9 của [06](06-quy-trinh-thiet-ke-bai-tap.md) | câu ghi tiếp vào `web/data/chNN.js`, script nháp đưa vào `web/tools/check-chNN.js` | Claude, bạn |

Cách gọi skill và danh sách lỗi cần soát ở bước 6: mục "Rà soát đề…" trong [AGENTS.md](../AGENTS.md).

## 3. Blueprint `design/chNN-nang-cao.md`
Đầu file ghi trạng thái (**CHỜ DUYỆT** / **ĐÃ DUYỆT**, ngày, số bản sửa) và link tới `chNN.md`.

| Mục | Nội dung |
|---|---|
| 0. Nguồn và mức độ tin cậy | Bảng: nguồn nào đọc được toàn văn, nguồn nào chỉ có đoạn trích, câu nào dùng nguồn nào. Câu không lấy từ nguồn ghi rõ "dạng bài thường gặp, do Claude soạn". Dạng bài thuộc bài khác thì chuyển sang bài đó |
| 1. Vì sao quiz hiện tại còn dễ | Bảng: dạng đề ngoài · bài hiện có câu nào · còn thiếu gì |
| 2. Mục tiêu bổ sung | ID nối tiếp mục tiêu của `chNN.md` (vd MT6b, MT9). Ghi rõ mục tiêu nào **vượt slide** |
| 3. Phân bố | Số câu mới theo mức, kèm danh sách ID của từng mức, và tổng của bài sau bổ sung |
| 4. Danh sách câu | ID, mục tiêu, loại, ý tưởng có **đủ đáp án và đủ phương án nhiễu**, trang |
| 5. Ngân hàng nhiễu mới | Chỉ các hiểu sai chưa có trong `chNN.md` |
| 6. Kiểm đáp án | Bảng kết quả theo câu và giới hạn của cách kiểm |
| 7. Cách hiển thị | Quy ước mới phát sinh, thẻ `tags` mới |
| 8. Cần bạn quyết định | Nội dung vượt slide, nguồn chưa đọc hết, chấm điểm từng phần… |
| 9. Lịch sử sửa | Mỗi bản sửa: lỗi gì, sửa thế nào |

### Đánh số
- ID câu và tự luận **nối tiếp** số cuối của `chNN.md` (Bài 3 đã có q01–q34, tl1–tl5 nên bản nâng cao bắt đầu từ q35, tl6).
- Câu mới ghi vào **cùng** `web/data/chNN.js`; không tạo file dữ liệu riêng.

## 4. Quy tắc riêng cho câu nâng cao
Các quy tắc ở mục 4 của [06](06-quy-trinh-thiet-ke-bai-tap.md) vẫn áp dụng. Thêm:

1. **Ví dụ mới cho mọi câu**, kể cả câu mức 1–2: văn phạm, chương trình, ôtômat… không có trong slide **và không có trong `chNN.md`**. Không dùng lại văn phạm của câu cũ, dù chỉ đổi tên ký hiệu.
2. **Không lộ đáp án giữa các câu.** Đáp án của câu này không được nằm sẵn trong đề hoặc phương án của câu khác, nhất là giữa trắc nghiệm và tự luận. Tự luận dùng văn phạm hoặc ngữ cảnh riêng, để chỉ chuyển được nguyên tắc chứ không chép được đáp án. Một văn phạm dùng cho tối đa 3 câu trắc nghiệm.
3. **Mức gán theo việc sinh viên phải làm.** Câu dạy nội dung ngoài slide không xếp mức 1–2. Câu nhiều ý khái niệm là mức 2 trở lên, không phải mức 1.
4. **Đề nêu đủ quy tắc để chỉ có một đáp án.** Mọi giá trị "tính theo cách X" phải ghi rõ X trong đề. Thử tìm cách hiểu thứ hai của đề; nếu nó cho ra đáp án khác thì sửa đề.
5. **Giảm đoán bừa:** ô `table` dùng ít nhất 3 mã; câu multi có ít nhất một phương án nhiễu phá được mẹo làm nhanh. Trước khi coi một cách làm nhanh là "mẹo", kiểm xem nó có phải tiêu chí đúng không.
6. **Câu cloze ghi đủ `choices` ngay trong blueprint.** Không đưa vào `choices` một đáp án khác cũng đúng (vd tách tiền tố chung là một cách viết lại đúng khác).
7. **Tự luận có thang điểm**: điểm từng ý, lời giải mẫu, cột "Cũng chấp nhận" (xâu khác, cách trình bày khác, văn phạm tương đương), và các sai lầm hay gặp kèm kết quả sai cụ thể.
8. **Nội dung vượt slide** ghi nhãn "mở rộng ngoài slide" trong `explanation` và đưa vào mục "Cần bạn quyết định".
9. **Ghi nguồn** trong `explanation`: "theo dạng đề X năm Y" hoặc "do Claude soạn". Lời giải của nguồn ngoài có thể sai (vd đề cũ Oslo ghi rõ không bảo đảm đúng hết), nên vẫn phải kiểm bằng script.

## 5. Kiểm đáp án
- Kiểm **cả đáp án đúng lẫn từng phương án nhiễu**: phương án nhiễu phải sai đúng theo lý do ghi trong `why`.
- Dạng kiểm thường dùng cho bài văn phạm: so hai ngôn ngữ bằng cách duyệt mọi xâu tới độ dài n; đếm số cây bằng quy hoạch động trên (ký hiệu, khoảng); tìm xâu ngắn nhất có hai cây; tính giá trị theo một cách nhóm cho trước. Mẫu: [web/tools/check-ch03.js](../web/tools/check-ch03.js).
- Mỗi lần sửa blueprint thì chạy lại script cho câu vừa thay, kể cả biến thể ghi ở cột "Cũng chấp nhận".
- Ghi giới hạn của cách kiểm (vd "không nhập nhằng" chỉ kiểm tới 12 token) và hứa lập luận tổng quát trong lời giải.

## 6. Lỗi đã gặp ở Bài 3 (để tránh lặp lại)
| Lỗi | Câu | Cách tránh |
|---|---|---|
| Hai đáp án đều bảo vệ được do đề không nêu quy tắc tính | q49(c) | Quy tắc 4 |
| Trùng định nghĩa và phương án nhiễu với câu cũ | q35 ≈ q13; G2 của q47 = tl2 | Quy tắc 1; đối chiếu `chNN.md` trước khi viết |
| Một văn phạm dùng ở 4 câu, đáp án trắc nghiệm chép thẳng sang tự luận | q44, q45 → tl6; q48(c) → tl7 | Quy tắc 2 |
| Câu ngoài slide xếp mức 2 | q37 | Quy tắc 3 |
| Bảng hai mã, có luật không mang tính kết hợp | q37 | Quy tắc 5 |
| Blueprint ghi "2 đúng, 2 sai" mà chưa viết phương án | q48(c), q45 | Quy tắc 6 và mục 4 của blueprint |
| Tự luận chỉ có một lời giải mẫu | tl6, tl7 | Quy tắc 7 |
| Tưởng một cách làm nhanh là mẹo, hóa ra là tiêu chí đúng | q40 | Quy tắc 5 |

## 7. Lưu ý về nguồn
- File nguồn để trong `refs/`. Ghi lại nguồn nào chưa đọc được (máy chủ chặn, file rỗng) thay vì đoán nội dung.
- `pdftotext` không đọc được chữ trên `Slides/unitN.pdf` (font cũ). Muốn biết slide có dạy một dạng bài hay không thì tra `design/chNN-coverage.md`, hoặc xem trang slide bằng ảnh.
- Dạng bài thuộc bài khác thì chuyển cho bài đó, không nhét vào bài đang làm (vd DFA tối thiểu thuộc Bài 5, văn phạm thuộc tính thuộc Bài 10).
