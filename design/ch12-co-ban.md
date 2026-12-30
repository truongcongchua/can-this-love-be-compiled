# Blueprint bổ sung Bài 12 – Câu cơ bản (mức 1–2)

Trạng thái: **ĐÃ DUYỆT** (30/12/2026, bản 1). Đã viết vào `web/data/ch12.js` (q35–q52).
Bổ sung cho [ch12.md](ch12.md) và [ch12-nang-cao.md](ch12-nang-cao.md). Làm tiếp đợt Bài 3, 7, 8, 9 theo yêu cầu của bạn, để phần cơ bản có tỉ lệ Nhớ và Hiểu gần đề cuối kỳ.

Câu hỏi do Claude soạn từ `Slides/unit12.pdf`; không phải câu chính thức của môn học.

## 1. Cách chia hai phần
- **Cơ bản:** câu của blueprint gốc và các câu mới dưới đây.
- **Nâng cao:** 12 câu mức 3–4 của đề nâng cao, giữ nguyên nội dung, gắn `adv: true`.

| Phần cơ bản | Mức 1 | Mức 2 | Mức 3 | Mức 4 | Tổng | Nhớ + Hiểu |
|---|---|---|---|---|---|---|
| Hiện có | 5 | 7 | 9 | 6 | 27 | 44% |
| Thêm 18 câu | 11 | 19 | 9 | 6 | 45 | **67%** |

Mốc so sánh: đề cuối kỳ 20241 có 66% câu mức 1–2 (mức do dự án gán). Loại câu mới: 14 chọn 1, 4 chọn nhiều.

## 2. Danh sách câu
Phương án đúng có dấu ✔; chữ nghiêng là lời giải thích của phương án đó. Web tự xáo thứ tự phương án.

**q35 · mức 1 · chọn 1 · tr.3** — Trong mức tối ưu trên **đồ thị**, mỗi đỉnh của đồ thị là gì?

- ✔ Một khối cơ bản — *Đúng như trang 3.*
- Một biến của chương trình — *Biến nằm trong các lệnh, không phải đỉnh.*
- Một lệnh ba địa chỉ — *Các lệnh được gom thành khối trước khi dựng đồ thị.*
- Một chương trình con — *Đồ thị này biểu diễn dòng điều khiển giữa các khối.*
- Giải thích chung: Cung của đồ thị cho biết khối nào có thể chạy ngay sau khối nào.

**q36 · mức 1 · chọn nhiều · tr.5** — Theo slide, những xu hướng nào thuộc **tối ưu cục bộ**?

- ✔ Loại bỏ lệnh dư thừa — *Có trên trang 5.*
- ✔ Giản lược biểu thức đại số — *Có trên trang 5.*
- ✔ Sử dụng các đặc trưng ngôn ngữ — *Có trên trang 5.*
- Xây dựng bảng ký hiệu — *Việc này thuộc phân tích ngữ nghĩa.*
- Khử đệ quy trái — *Đây là phép biến đổi văn phạm.*
- Giải thích chung: Mục còn lại trên slide là thông tin dòng điều khiển.

**q37 · mức 2 · chọn nhiều · tr.6–7** — Những lệnh nào có thể **gấp hằng** (constant folding) ngay, không cần biết thêm gì?

- ✔ `a := 4 * 8` — *Hai toán hạng đều là hằng: thành `a := 32`.*
- ✔ `b := 10 - 3` — *Hai toán hạng đều là hằng: thành `b := 7`.*
- `c := n + 0` — *Đây là giản lược đại số, giá trị vẫn phụ thuộc `n`.*
- `d := n * 2` — *Có thể giảm chi phí, nhưng `n` chưa phải hằng.*
- `e := n` — *Không có phép toán nào để tính trước.*
- Giải thích chung: Gấp hằng cần **mọi** toán hạng là hằng.

**q38 · mức 2 · chọn nhiều · tr.7** — Những lệnh nào **không có tác dụng** và bỏ được theo cách giản lược biểu thức đại số?

- ✔ `y := y + 0` — *Cộng 0 không đổi giá trị.*
- ✔ `y := y * 1` — *Nhân 1 không đổi giá trị.*
- ✔ `y := y / 1` — *Chia 1 không đổi giá trị.*
- `y := y * 0` — *Làm `y` bằng 0.*
- `y := 0 - y` — *Đổi dấu `y`.*
- `y := y + 1` — *Tăng `y`.*
- Giải thích chung: Chỉ bỏ được lệnh giữ nguyên giá trị của `y`.

**q39 · mức 2 · chọn 1 · tr.7** — Giảm chi phí cho lệnh `y := y * 8` (số nguyên) bằng phép dịch bit, ta được lệnh nào?

- ✔ `y := y << 3` — *Đúng: dịch trái 3 bit là nhân với 2³ = 8.*
- `y := y << 8` — *Dịch trái 8 bit là nhân với 256.*
- `y := y << 4` — *Dịch trái 4 bit là nhân với 16.*
- `y := y >> 3` — *Dịch phải là chia, không phải nhân.*
- Giải thích chung: Dịch trái `k` bit là nhân với 2 mũ `k`.

**q40 · mức 1 · chọn 1 · tr.7** — Lệnh `x := 32` là **mã chết** khi nào?

- ✔ Khi giá trị này của `x` không được dùng ở lệnh nào sau đó — *Đúng ý trang 7.*
- Khi dòng điều khiển không bao giờ đi tới lệnh đó — *Đó là mã không đến được.*
- Khi `x` được gán bằng một hằng số — *Gán hằng vẫn có ích nếu `x` còn được dùng.*
- Khi `x` được dùng ở nhiều lệnh sau đó — *Lúc này lệnh rất cần thiết.*
- Giải thích chung: Mã chết vẫn được thực hiện nhưng kết quả không ai dùng; mã không đến được thì không bao giờ chạy.

**q41 · mức 2 · chọn nhiều · tr.6** — Cho đoạn mã, không chỗ nào khác nhảy vào giữa đoạn:
```
goto L3
y := 2
z := 3
L3: w := 4
```
Những lệnh nào là **mã không đến được**?

- ✔ `y := 2` — *Nằm ngay sau `goto` và không có nhãn.*
- ✔ `z := 3` — *Chỉ tới được từ `y := 2`, mà lệnh đó không bao giờ chạy.*
- `w := 4` — *Có nhãn `L3`, là đích của `goto L3`.*
- `goto L3` — *Lệnh này chạy đầu tiên.*
- Giải thích chung: Sau `goto`, mọi lệnh không có nhãn đều bị bỏ qua cho tới nhãn kế tiếp.

**q42 · mức 1 · chọn 1 · tr.9** — Giải thuật phân chia khối cơ bản cho **đầu ra** là gì?

- ✔ Danh sách các khối cơ bản, kèm mã ba địa chỉ của từng khối — *Đúng như trang 9.*
- Dãy lệnh ba địa chỉ đã được tối ưu — *Giải thuật chỉ chia, chưa tối ưu.*
- Danh sách các lệnh nhảy cùng địa chỉ đích của chúng — *Lệnh nhảy chỉ dùng để tìm lệnh đầu.*
- Mã đích của từng khối — *Sinh mã đích là bước sau.*
- Giải thích chung: Đầu vào là dãy lệnh ba địa chỉ; đầu ra là các khối.

**q43 · mức 2 · chọn 1 · tr.9** — Chương trình có 12 lệnh, trong đó lệnh `(7)` là `goto (3)`. Riêng lệnh `(7)` làm cho những lệnh nào trở thành **lệnh đầu**?

- ✔ Lệnh `(3)` và lệnh `(8)` — *Đúng: đích nhảy và lệnh ngay sau `goto`.*
- Lệnh `(3)` và lệnh `(7)` — *Lệnh nhảy kết thúc khối, bản thân nó không vì thế mà là lệnh đầu.*
- Chỉ lệnh `(3)` — *Còn quy tắc về lệnh ngay sau `goto`.*
- Lệnh `(1)` và lệnh `(3)` — *Lệnh `(1)` là lệnh đầu nhưng không phải do lệnh `(7)`.*
- Giải thích chung: Mỗi lệnh nhảy cho hai lệnh đầu: đích của nó và lệnh đứng ngay sau nó.

**q44 · mức 2 · chọn 1 · tr.9, 11** — Đoạn mã sau có bao nhiêu khối cơ bản?
```
(1) i := 1
(2) x := x * i
(3) i := i + 1
(4) if i <= 5 goto (2)
(5) y := x
```

- ✔ 3 khối — *Đúng: `(1)`, `(2)`–`(4)`, `(5)`.*
- 1 khối — *Có lệnh nhảy và đích nhảy nên phải chia.*
- 2 khối — *Thường do quên tách `(1)` khỏi `(2)`.*
- 5 khối — *Mỗi lệnh một khối là chia quá nhỏ.*
- Giải thích chung: Các lệnh đầu là `(1)`, `(2)` (đích nhảy) và `(5)` (sau lệnh nhảy).

**q45 · mức 2 · chọn 1 · tr.12** — Loại biểu thức con chung trong đoạn sau:
```
t1 = j * 4
t2 = p[t1]
t3 = j * 4
q[t3] = t2
```
Lệnh cuối trở thành gì?

- ✔ `q[t1] = t2` — *Đúng: `t3` bằng `t1` nên dùng luôn `t1`.*
- `q[t3] = t2` — *Nếu giữ `t3` thì không bỏ được lệnh `t3 = j * 4`.*
- `q[t2] = t1` — *Đảo chỉ số với giá trị.*
- `q[j] = t2` — *Chỉ số là `j * 4`, không phải `j`.*
- Giải thích chung: `j` không đổi giữa hai lần tính, nên lệnh `t3 = j * 4` bỏ được.

**q46 · mức 2 · chọn 1 · tr.12** — Biểu thức `a + b` được tính ở hai lệnh trong cùng một khối. Điều kiện nào **phải có** để lần thứ hai dùng lại được kết quả lần thứ nhất?

- ✔ `a` và `b` không bị gán lại giữa hai lần tính — *Đúng: giá trị biểu thức chưa đổi.*
- Hai lệnh đứng liền nhau trong khối — *Đứng xa nhau vẫn được, miễn là toán hạng chưa đổi.*
- `a` và `b` đều là hằng số đã biết — *Đó là điều kiện của gấp hằng.*
- Hai kết quả được gán cho cùng một biến — *Tên biến nhận kết quả không quan trọng.*
- Giải thích chung: Kết quả lần đầu cũng phải còn được giữ trong một biến.

**q47 · mức 2 · chọn 1 · tr.13** — Áp dụng riêng bước **truyền hằng** cho đoạn `n = 8`, `t1 = n + m` (`m` chưa biết). Lệnh thứ hai trở thành gì?

- ✔ `t1 = 8 + m` — *Đúng: thay `n` bằng giá trị của nó.*
- `t1 = 8` — *`m` chưa biết nên không tính được tổng.*
- `t1 = n + 8` — *Thay nhầm `m`.*
- Lệnh bị xóa — *Truyền hằng chỉ thay biến bằng hằng, không xóa lệnh.*
- Giải thích chung: Muốn gấp hằng tiếp thì phải biết cả `m`.

**q48 · mức 2 · chọn 1 · tr.18** — Trong đồ thị dòng điều khiển, một khối **không** kết thúc bằng lệnh nhảy (và không phải khối cuối chương trình) có mấy cung đi ra?

- ✔ 1 cung, tới khối đứng ngay sau — *Đúng: điều khiển đi tiếp xuống dưới.*
- 0 cung — *Không có lệnh nhảy thì vẫn chạy tiếp sang khối sau.*
- 2 cung — *Hai cung là trường hợp nhảy có điều kiện.*
- 1 cung, quay lại chính nó — *Muốn quay lại phải có lệnh nhảy.*
- Giải thích chung: Ví dụ `B1` của Quick Sort đi thẳng sang `B2`.

**q49 · mức 1 · chọn 1 · tr.17–18** — Mã ba địa chỉ của Quick Sort trên slide (30 lệnh) được chia thành bao nhiêu khối cơ bản?

- ✔ 6 khối — *Đúng: từ `B1` tới `B6`.*
- 4 khối — *Thiếu hai khối sau lệnh `if i >= j`.*
- 5 khối — *Đếm thiếu một khối, thường là `B4` chỉ có một lệnh.*
- 30 khối — *Đó là số lệnh.*
- Giải thích chung: Các lệnh đầu là `(1)`, `(5)`, `(9)`, `(13)`, `(14)`, `(23)`.

**q50 · mức 2 · chọn 1 · tr.33–34** — Một vòng lặp dùng `t = 4 * i`, và mỗi vòng `i` tăng **2**. Sau khi giảm chi phí, trong vòng lặp `t` được cập nhật thế nào?

- ✔ `t = t + 8` — *Đúng: `4 * (i + 2) = 4 * i + 8`.*
- `t = t + 4` — *Đúng khi `i` tăng 1, như ví dụ trên slide.*
- `t = t + 2` — *Đó là mức tăng của `i`, chưa nhân 4.*
- `t = t * 2` — *Thay phép nhân này bằng phép nhân khác, và sai giá trị.*
- Giải thích chung: Mức tăng của `t` bằng 4 lần mức tăng của `i`.

**q51 · mức 2 · chọn 1 · tr.31–32** — Trong khối `B5` của Quick Sort, sau khi thay `a[t4] = x` bằng `a[t4] = t3`, vì sao bỏ được lệnh `x = t3`?

- ✔ Vì `x` không còn được dùng nữa — *Đúng: lệnh trở thành mã chết.*
- Vì `t3` đã bị gán lại — *Nếu `t3` bị gán lại thì phép thay thế này đã sai.*
- Vì lệnh `x = t3` không bao giờ được chạy tới — *Lệnh nằm ngay trong `B5` nên vẫn chạy tới.*
- Vì `x` và `t3` là hằng số — *Cả hai đều lấy giá trị từ mảng.*
- Giải thích chung: Truyền bản sao thường tạo ra mã chết để bước sau xóa.

**q52 · mức 1 · chọn 1 · tr.3–4** — **Tối ưu cục bộ** cải tiến mã bằng cách nào?

- ✔ Xét một dãy lệnh ngắn và thay bằng đoạn hiệu quả hơn — *Đúng như trang 3 và 4.*
- Dựng đồ thị của toàn bộ chương trình rồi tìm đường ngắn nhất — *Đồ thị là mức tối ưu tổng quát nhất, và không tìm đường ngắn nhất.*
- Viết lại giải thuật của chương trình nguồn — *Đó là việc của người lập trình.*
- Chọn thanh ghi cho từng biến — *Đó là việc khi sinh mã đích.*
- Giải thích chung: Cửa sổ nhỏ trượt dần theo mã, gặp chỗ thay được thì thay.

## 3. Rà trùng
Đã so đề và phương án của từng câu với **1025 câu** đang có trên web (13 bài và 5 bộ đề) và với các câu mới khác, theo độ giống về từ ngữ, rồi đọc tay các cặp giống nhất. Độ giống cao nhất của đợt này là 0,35 (đợt trước 0,48). Không có cặp nào hỏi cùng một ý với cùng dữ kiện. Các câu gần nhau nhất:

| Câu mới | Câu cũ gần nhất | Khác ở chỗ |
|---|---|---|
| q41 | q07 | q07 hỏi một lệnh trong nhóm nhận xét chung; câu mới có đoạn mã riêng, kể cả lệnh có nhãn |
| q43, q44 | q04, q13 | q04 hỏi quy tắc; câu mới áp dụng cho đoạn 5 và 12 lệnh |
| q48 | q12 | q12 hỏi khối có lệnh nhảy; câu mới hỏi khối **không** có lệnh nhảy |
| q50 | q19, q30 | Câu cũ biến đổi cả vòng lặp; câu mới hỏi một lệnh cập nhật |
| q52 | q06 | q06 so sánh phạm vi ba mức; câu mới hỏi cách làm của một mức |

Giới hạn: so từ ngữ không bắt được hai câu cùng ý nhưng diễn đạt khác hẳn; phần đó dựa vào đọc tay.

## 4. Kiểm đáp án
`node web/tools/check-co-ban.js`: 73 kiểm tra đúng, 0 sai, trong đó 31 kiểm tra mới cho Bài 10–13. Script tính lại các câu có tính toán; câu định nghĩa thì đối chiếu với slide.

## 5. Kết quả rà soát (`assessment-validity-checker`)
| Mức | Câu | Vấn đề | Xử lý |
|---|---|---|---|
| Vừa | q46 | "Hai toán hạng là hằng" cũng dùng lại được kết quả, nên có thể hiểu là đúng | Đổi câu hỏi thành điều kiện **phải có** |
| Nhẹ | q42 | Phương án đúng dài hơn hẳn | Đã viết dài thêm một phương án sai |
| Nhẹ | q51 | Phải nhớ khối `B5` của slide | Giữ: đề đã nêu lệnh thay thế, có thể suy ra mã chết |

Không có lỗi nặng. Không dùng `coverage-audit` vì không có nguồn ngoài mới.

## 6. Quyết định đã chốt (30/12/2026)
1. Bạn duyệt cả 18 câu, không bỏ câu nào.
2. Phần cơ bản hướng tới khoảng 66% câu mức 1–2, là ngoại lệ của quy tắc "đừng thêm câu nhớ/hiểu chỉ để đủ số" ở `docs/06`.
