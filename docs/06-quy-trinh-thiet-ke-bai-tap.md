# 06. Quy trình thiết kế bài tập cho một slide

Cập nhật: 19/12/2026 (thêm bước kiểm script nháp và rà soát trước khi duyệt, đánh số lại theo [AGENTS.md](../AGENTS.md)). Rút ra từ lần làm Bài 3 ([design/ch03.md](../design/ch03.md), [design/ch03-coverage.md](../design/ch03-coverage.md)). Áp dụng cho mọi slide còn lại theo thứ tự ở [05](05-design-order.md).

## 1. Các bước
Số bước trùng với số giai đoạn của "Quy trình ra đề" trong [AGENTS.md](../AGENTS.md); bảng dưới là phần riêng cho blueprint một bài.

| # | Bước | Đầu ra | Ai làm |
|---|---|---|---|
| 1 | Đọc **toàn bộ** slide theo trang | ghi chú nội dung, lỗi slide nếu có | Claude |
| 2 | Viết blueprint | `design/chNN.md` (mục 2 bên dưới), trạng thái CHỜ DUYỆT | Claude |
| 3 | Đo độ phủ, bổ sung câu cho chỗ trống | `design/chNN-coverage.md` (mục 3); thêm `coverage-audit` nếu có nguồn ngoài trong `refs/` | Claude |
| 4 | Kiểm mọi đáp án tính toán và mọi phương án nhiễu bằng script nháp | mục "Kiểm đáp án" trong blueprint (mục 5 bên dưới) | Claude |
| 5 | **Rà soát** bằng `assessment-validity-checker` | mục "Kết quả rà soát" (nặng / vừa / nhẹ); cách làm ở mục "Rà soát đề…" của [AGENTS.md](../AGENTS.md) | Claude |
| 6 | Sửa sau rà soát theo quy tắc sửa của AGENTS.md (đổi văn phạm, dạng câu, đáp án thì chờ bạn) | mục "Lịch sử sửa"; chạy lại bước 4 cho câu đã sửa | Claude, bạn |
| 7 | **Duyệt** blueprint và các điểm cần quyết định | trạng thái "ĐÃ DUYỆT" + mục quyết định | **Bạn** |
| 8 | Viết nội dung | `web/data/chNN.js`, thêm `<script>` vào `web/index.html` | Claude |
| 9 | Gộp script nháp vào `web/tools/check-chNN.js`; chạy script, `node web/tools/validate.js`; dựng thử mọi câu trên trình duyệt | script và validator pass, không lỗi hiển thị | Claude |
| 10 | Commit khi bạn đồng ý | | Bạn quyết |

**Không viết nội dung (bước 8) khi blueprint chưa được duyệt. Không trình duyệt (bước 7) khi chưa có "Kết quả rà soát".**

## 2. Blueprint `design/chNN.md`
1. **Mục tiêu học tập** (4–8), mỗi mục gắn mức Bloom và số trang.
2. **Bản đồ khái niệm** (khái niệm nào cần trước khái niệm nào).
3. **Thẻ kiến thức**: mỗi thẻ theo mẫu định nghĩa → ví dụ → lỗi hay nhầm → tóm tắt → tự kiểm tra. Câu tự kiểm tra lấy lại từ ngân hàng, không viết thêm.
4. **Phân bố câu hỏi**: theo mức, theo loại câu, theo loại tri thức (lý thuyết / tính toán), theo mục tiêu; thêm bảng **mạch tính toán từ dễ đến khó** cho từng kỹ năng.
5. **Danh sách câu dự kiến**: ID, mục tiêu, loại, ý tưởng, trang.
6. **Quy tắc ra đề theo mức** (riêng của slide).
7. **Ngân hàng đáp án nhiễu**: các hiểu sai phổ biến.
8. **Ánh xạ code thực hành** (nếu có).
9. **Quy ước chung** mới phát sinh.
10. **Lộ trình học gợi ý**.
11. **Vấn đề phát hiện trong slide và dữ liệu hiện có**.
12. **Cần bạn quyết định** (sau khi duyệt đổi thành "Quyết định đã chốt").
13. **Kiểm đáp án**: script đã chạy, số kiểm tra đúng, giới hạn của cách kiểm (bước 4).
14. **Kết quả rà soát** (bước 5) và **Lịch sử sửa** (bước 6).

### Số câu
- Khung chung: 18–25 câu/slide. Slide nhóm 1 ([04](04-content-priorities.md)) được vượt khung nếu kết quả đo độ phủ đòi hỏi.
- Số câu và phân bố là **riêng cho từng slide**, chốt trong blueprint của slide đó; không chép phân bố của bài khác. Ví dụ Bài 3: 34 câu + 5 tự luận.
- Đừng thêm câu nhớ/hiểu chỉ để đủ số: nếu lý thuyết của slide mỏng thì dồn câu vào phần tính toán. Ngoại lệ đã duyệt 30/12/2026 cho tất cả 13 bài: phần cơ bản được bổ sung để câu mức 1–2 chiếm khoảng 66%, gần đề cuối kỳ (`design/chNN-co-ban.md`); câu khó của đề nâng cao gắn `adv: true`.

## 3. Đo độ phủ (mượn từ kiểm thử)
| Trong kiểm thử | Khi ra đề | Ngưỡng đạt |
|---|---|---|
| Ma trận truy vết yêu cầu | **Ma trận đặc tả đề**: mục tiêu × mức độ | mọi mục tiêu có ≥ 1 câu |
| Statement coverage | **Độ phủ đơn vị kiến thức**: tách slide thành các ý nhỏ (lõi ● / phụ ○), gán câu vào ý | **100% ý lõi**; ý phụ bỏ trống phải có lý do |
| Phân lớp tương đương, giá trị biên | **Độ phủ kiểu đầu vào** của mỗi thuật toán (vd khử đệ quy trái: nhiều α, nhiều β, β = ε, gián tiếp…) | mọi lớp có ≥ 1 câu |
| Mutation score | **Độ phủ hiểu sai**: mỗi lỗi trong ngân hàng nhiễu có câu "bắt" được | 100% |
| Ma trận chức năng × mức test | **Bảng Anderson–Krathwohl**: loại tri thức (sự kiện / khái niệm / quy trình) × quá trình nhận thức | có câu tính toán ở mức Hiểu (làm một bước); có ≥ 1 câu Phân tích/Đánh giá/Sáng tạo |

Giới hạn: con số % phụ thuộc cách tách ý, nên danh sách ý phải được bạn soát. Phủ 100% chỉ có nghĩa là không bỏ sót, không đo được chất lượng từng câu.

## 4. Quy tắc viết câu
- **Mức 1 Nhớ:** định nghĩa đúng như slide; nhiễu là định nghĩa của khái niệm lân cận.
- **Mức 2 Hiểu:** nhận biết, phân loại trên ví dụ **có trong slide**; câu tính toán ở mức này chỉ làm **một bước**.
- **Mức 3 Vận dụng:** làm trọn thuật toán trên ví dụ **mới** (không có trong slide) để không học thuộc được.
- **Mức 4 Vận dụng cao:** ≥ 2 bước suy luận; có bước phát hiện lỗi, kết luận không hiển nhiên, hoặc tự thiết kế.
- **Tự luận từng bước:** dùng loại `scenario` có sẵn với `essay: true`; các câu con là điểm kiểm tra, lời giải đầy đủ từng bước nằm trong `explanation`.
- **Bài làm mẫu:** mỗi bài tự luận có thêm trường `solution`, là bài giải chép được vào bài thi: nêu định nghĩa hoặc công thức dùng, lập luận từng ý, kết luận; không nhắc số trang slide hay câu kiểm tra. Thang điểm, cách khác được chấp nhận, lỗi hay gặp và nguồn để ở `explanation`. `validate.js` kiểm việc này.
- **Nội dung ngoài slide:** thêm trường `ext: true` (cả câu) hoặc `ext: "part"` (một phần; với `scenario` thì gắn thêm `ext: true` ở ý vượt slide nếu xác định được). Web hiện nhãn ở đầu câu. Không viết "mở rộng ngoài slide" trong `stem` (`validate.js` kiểm); phần giải thích vượt ở chỗ nào để trong `explanation`. Câu chỉ dùng ví dụ mới thì không gắn.
- **Câu tự đủ dữ kiện:** câu dựa vào hình, bảng luật hoặc mã của slide thì phải dẫn đủ ngay trong câu; không viết "mở slide trang X" (`validate.js` kiểm). Khai báo mục một lần trong `web/data/_figures.js` rồi gọi bằng khóa:
  - `images`: hiện ngay dưới đề, khi phải đọc hình mới làm được.
  - `lookup`: khối "Tra cứu" gập lại, cho bảng luật, công thức, tập lệnh dùng để tra.
  - `answerImages`: hiện sau khi chấm, cho câu nhớ mà hình lộ đáp án.
  - Hình thì cắt từ slide, để ở `web/images/chNN/`, bỏ tiêu đề và chữ lộ đáp án. Mã, công thức và bảng luật thì chép thành chữ; chỗ slide in sai thì chép bản đúng và ghi ở `note`. `alt`, `caption`, `note` không được lộ đáp án của câu đang gọi.
  - Mục mới phải có câu dùng. `validate.js` kiểm khóa, file ảnh, `alt`, `caption`.
- Mọi câu có `explanation`; mọi đáp án của câu single/multi cấp ngoài có `why`; `ref` ghi số trang (`Bài N tr.X`).
- Đáp án nhiễu là hiểu sai phổ biến, không vô lý; khi có thể, nêu hậu quả cụ thể của cách sai (vd "thiếu ε nên không sinh được `id`").

## 5. Kiểm đáp án
- **Slide có thể sai.** Bài 3 có hai lỗi (tr.17 dùng luật không có trong văn phạm; tr.25 viết `| T` thay vì `| ε`). Luôn đối chiếu ví dụ với định nghĩa/công thức tổng quát. Khi slide sai: nội dung theo công thức, thêm ghi chú trong "Lỗi hay nhầm", ghi vào mục 11 của blueprint.
- **Mọi đáp án tính toán phải được script kiểm**, kể cả ví dụ chép từ slide. Mẫu: [web/tools/check-ch03.js](../web/tools/check-ch03.js) (kiểm suy dẫn trái/phải, xâu thuộc L(G), đếm số cây, so ngôn ngữ trước/sau biến đổi, và xác nhận phương án nhiễu thực sự sai).
- Sau đó chạy `node web/tools/validate.js`, rồi mở trang và dựng thử toàn bộ câu của bài.

## 6. Lưu ý kỹ thuật của web
- Ô của câu `table` chỉ nhận chữ gõ tay: dùng **mã ngắn** (`PDA`, `KT`/`KKT`, `alpha`/`beta`) và ghi nghĩa của mã trong đề.
- Mini-markdown (`web/js/util.js`) chỉ hỗ trợ khối code, `code`, `**đậm**`, xuống dòng. Chữ in đậm **không được chứa ký tự `*`**: đưa phần có `*` ra ngoài, để trong `code`.
- Khối code được tô màu theo C; văn phạm và cây vẫn hiển thị được. Vẽ cây bằng ký tự `├─`, `└─` trong khối code.
- Chuỗi JS trong file dữ liệu dùng nháy kép để không phải thoát dấu `'` của A', E'.

## 7. Quy ước dùng chung (chốt từ Bài 3)
- `→` luật sinh, `⇒` một bước suy dẫn, `⇒*` nhiều bước, `ε` xâu rỗng.
- Ký hiệu mới khi khử đệ quy trái: `A'` (slide viết K_A). Token định danh: `id` (slide viết `ident`).
- Thẻ `tags`: `bang-chu`, `xau`, `epsilon`, `ngon-ngu`, `chomsky`, `van-pham`, `phi-ngu-canh`, `suy-dan`, `suy-dan-trai-phai`, `cay-suy-dan`, `nhap-nhang`, `de-quy`, `khu-de-quy-trai`. Bài sau thêm thẻ mới vào danh sách này.
