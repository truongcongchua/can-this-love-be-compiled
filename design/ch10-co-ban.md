# Blueprint bổ sung Bài 10 – Câu cơ bản (mức 1–2)

Trạng thái: **ĐÃ DUYỆT** (30/12/2026, bản 1). Đã viết vào `web/data/ch10.js` (q47–q73).
Bổ sung cho [ch10.md](ch10.md) và [ch10-nang-cao.md](ch10-nang-cao.md). Làm tiếp đợt Bài 3, 7, 8, 9 theo yêu cầu của bạn, để phần cơ bản có tỉ lệ Nhớ và Hiểu gần đề cuối kỳ.

Câu hỏi do Claude soạn từ `Slides/unit10.pdf`; không phải câu chính thức của môn học.

## 1. Cách chia hai phần
- **Cơ bản:** câu của blueprint gốc và các câu mới dưới đây.
- **Nâng cao:** 12 câu mức 3–4 của đề nâng cao, giữ nguyên nội dung, gắn `adv: true`.

| Phần cơ bản | Mức 1 | Mức 2 | Mức 3 | Mức 4 | Tổng | Nhớ + Hiểu |
|---|---|---|---|---|---|---|
| Hiện có | 7 | 11 | 15 | 8 | 41 | 44% |
| Thêm 27 câu | 23 | 22 | 15 | 8 | 68 | **66%** |

Mốc so sánh: đề cuối kỳ 20241 có 66% câu mức 1–2 (mức do dự án gán). Loại câu mới: 20 chọn 1, 3 chọn nhiều, 4 điền bảng.

## 2. Danh sách câu
Phương án đúng có dấu ✔; chữ nghiêng là lời giải thích của phương án đó. Web tự xáo thứ tự phương án.

**q47 · mức 1 · chọn 1 · tr.5** — **Phạm vi ảnh hưởng** của một định danh là gì?

- ✔ Phần chương trình có thể truy cập tới định danh đó — *Đúng định nghĩa trang 5.*
- Vùng nhớ được cấp phát cho định danh khi chạy — *Đó là nơi lưu giá trị, không phải phạm vi.*
- Tập giá trị mà định danh có thể nhận — *Đó là miền giá trị, do kiểu quyết định.*
- Khoảng thời gian định danh tồn tại trong bộ nhớ — *Đó là thời gian sống của biến, khác với phạm vi.*
- Giải thích chung: Phạm vi nói về **chỗ nào trong chương trình** dùng được tên đó.

**q48 · mức 1 · chọn 1 · tr.6** — Trong ngôn ngữ quản lý **phạm vi động**, khi gặp một định danh, thông tin của nó được tìm ở đâu?

- ✔ Trong stack chứa các bản hoạt động — *Đúng như trang 6.*
- Trong các khối bao quanh chỗ viết định danh — *Đó là cách của phạm vi tĩnh.*
- Trong danh sách từ khóa của ngôn ngữ — *Từ khóa không chứa thông tin về biến.*
- Trong cây phân tích cú pháp của chương trình — *Phạm vi động được xác định khi chạy, không dựa vào cây cú pháp.*
- Giải thích chung: Phạm vi động phụ thuộc chuỗi lời gọi lúc chạy, nên phải tìm trong stack.

**q49 · mức 1 · chọn nhiều · tr.6** — Theo slide, những ngôn ngữ nào cho phép quản lý **phạm vi động**?

- ✔ Lisp — *Có trên trang 6.*
- ✔ Snobol — *Có trên trang 6.*
- ✔ Perl, khi dùng một số từ khóa đặc biệt — *Có trên trang 6.*
- Pascal — *Pascal dùng phạm vi tĩnh, theo luật lồng nhau gần nhất.*
- C — *C dùng phạm vi tĩnh.*
- Giải thích chung: Phần lớn ngôn ngữ dùng phạm vi tĩnh; slide chỉ nêu ba ngoại lệ này.

**q50 · mức 1 · chọn 1 · tr.10** — Theo slide, **khối** trong ngôn ngữ lập trình là gì?

- ✔ Tập các cấu trúc ngôn ngữ có chứa khai báo — *Đúng định nghĩa trang 10.*
- Dãy lệnh nằm giữa hai lệnh nhảy — *Gần với khối cơ bản của Bài 12, không phải khối ở đây.*
- Vùng nhớ dành cho một chương trình con — *Đó là bản hoạt động.*
- Nhóm các từ tố nằm trên cùng một dòng — *Cách xuống dòng không tạo ra khối.*
- Giải thích chung: Đừng nhầm với **khối cơ bản** của phần tối ưu mã.

**q51 · mức 1 · điền bảng · tr.13** — Ghép mỗi mô tả với thao tác xây dựng bảng ký hiệu. Gõ `VAO` = vào phạm vi, `KB` = xử lý khai báo, `SD` = xử lý việc sử dụng định danh, `RA` = ra khỏi phạm vi.

- Tạo một phạm vi mới lồng trong phạm vi đang xét → **VAO**
- Thêm một định danh vào bảng của phạm vi hiện hành → **KB**
- Tìm định danh từ phạm vi hiện hành ra các phạm vi ngoài → **SD**
- Trở lại phạm vi bao ngoài → **RA**
- Giải thích chung: Khai báo chỉ động tới phạm vi hiện hành; sử dụng thì tìm dần ra ngoài.

**q52 · mức 2 · chọn 1 · tr.13–14** — Chương trình KPL khai báo `VAR X : INTEGER;`. Thủ tục `P` bên trong khai báo `VAR X : CHAR;`. Sau khi bộ phân tích **ra khỏi** `P`, tra cứu `X` cho kết quả nào?

- ✔ `X` kiểu `INTEGER` của chương trình — *Đúng: khai báo ở ngoài không bị ghi đè.*
- `X` kiểu `CHAR` của `P` — *Phạm vi của `P` đã đóng, không còn được tra.*
- Không tìm thấy `X` trong phạm vi nào — *Khai báo của chương trình vẫn còn nguyên.*
- Lỗi khai báo hai định danh trùng tên — *Hai khai báo nằm ở hai phạm vi khác nhau nên không trùng.*
- Giải thích chung: `insert` không ghi đè khai báo trước, nên ra khỏi `P` thì khai báo ngoài lại có hiệu lực.

**q53 · mức 1 · chọn 1 · tr.12** — Trong ví dụ `sort`, bảng ký hiệu lưu những thông tin nào về **biến** `a`?

- ✔ Loại đối tượng, kiểu, địa chỉ lưu trữ — *Đúng như trang 12.*
- Loại đối tượng, kiểu trả về, danh sách tham số — *Đó là thông tin của hàm, thủ tục.*
- Tên biến và giá trị hiện tại — *Giá trị chỉ có khi chạy, trình biên dịch không biết.*
- Số lần biến được dùng trong chương trình — *Slide không nêu thông tin này.*
- Giải thích chung: Mỗi loại đối tượng cần một nhóm thông tin riêng.

**q54 · mức 2 · chọn nhiều · tr.11–12** — Cho chương trình KPL (thân các khối lược bớt):
```pascal
PROGRAM VIDU;
VAR TONG : INTEGER;
PROCEDURE XULY(SO : INTEGER);
  VAR KT : CHAR;
  FUNCTION TINH(N : INTEGER) : INTEGER;
  ...
```
Những định danh nào nằm trong bảng ký hiệu của **phạm vi `XULY`**?

- ✔ `SO` — *Tham số của `XULY` thuộc phạm vi của `XULY`.*
- ✔ `KT` — *Biến địa phương của `XULY`.*
- ✔ `TINH` — *`TINH` được khai báo bên trong `XULY`.*
- `TONG` — *Khai báo ở chương trình, thuộc phạm vi `VIDU`.*
- `N` — *Tham số của `TINH`, thuộc phạm vi của `TINH`.*
- `XULY` — *Tên `XULY` được khai báo ở phạm vi `VIDU`.*
- Giải thích chung: Tên chương trình con thuộc phạm vi **chứa** khai báo của nó; tham số thuộc phạm vi của chính nó.

**q55 · mức 1 · chọn 1 · tr.19** — Bộ kiểm tra kiểu được xây dựng dựa trên hai thành phần nào?

- ✔ Các biểu thức kiểu và bộ luật định kiểu cho các cấu trúc — *Đúng như trang 19.*
- Bảng phân tích LL(1) và stack — *Đó là thành phần của bộ phân tích cú pháp.*
- Các biểu thức chính quy và ôtômat hữu hạn đoán nhận từ tố — *Đó là công cụ của phân tích từ vựng.*
- Tập lệnh máy và cách cấp phát bộ nhớ — *Đó là phần của sinh mã đích.*
- Giải thích chung: Biểu thức kiểu mô tả kiểu; bộ luật cho biết cấu trúc nào có kiểu gì.

**q56 · mức 1 · chọn nhiều · tr.8** — Khi chương trình **sử dụng** một định danh, trình biên dịch cần kiểm tra những gì?

- ✔ Định danh đã được khai báo chưa — *Đúng như trang 8.*
- ✔ Khai báo của nó có tương thích với cách dùng không — *Đúng như trang 8.*
- Phạm vi hiện hành đã có định danh trùng tên chưa — *Câu hỏi này đặt ra khi khai báo, không phải khi sử dụng.*
- Định danh có dài hơn các định danh khác không — *Độ dài tên không phải vấn đề ngữ nghĩa.*
- Giải thích chung: Trùng tên là vấn đề của khai báo; chưa khai báo và dùng sai loại là vấn đề của sử dụng.

**q57 · mức 2 · chọn 1 · tr.32** — Theo mô hình ở trang 32, khai báo `x : array[4] of ↑char` gán cho `x` biểu thức kiểu nào?

- ✔ `array(1..4, pointer(char))` — *Đúng: phần tử của mảng là con trỏ tới `char`.*
- `pointer(array(1..4, char))` — *Đây là con trỏ tới một mảng, đảo thứ tự hai cấu tử.*
- `array(1..4, char)` — *Bỏ sót `↑`.*
- `array(0..3, pointer(char))` — *Quy tắc ghi miền chỉ số là `1..num.val`.*
- Giải thích chung: Tính từ trong ra: `char`, `↑char` thành `pointer(char)`, rồi bọc trong `array`.

**q58 · mức 2 · chọn 1 · tr.44** — Trong mô hình kiểm tra kiểu của hàm, danh sách tham số `a : int; b : char` (sản xuất `D → D₁ ; D₂`) có `D.type` là gì?

- ✔ `int × char` — *Đúng: `D.type := D₁.type × D₂.type`.*
- `char × int` — *Thứ tự trong tích theo đúng thứ tự khai báo.*
- `int : char` — *Dấu `:` dùng cho kiểu hàm, nối miền xác định với kiểu trả về.*
- `array(int, char)` — *`array` cần miền chỉ số và kiểu phần tử.*
- Giải thích chung: Kiểu của danh sách tham số là tích Descartes các kiểu thành phần.

**q59 · mức 2 · chọn 1 · tr.34** — Theo mô hình ở trang 34, với `E → E₁ mod E₂`, `E₁.type = int` và `E₂.type = char` thì `E.type` là gì?

- ✔ `type_error` — *Đúng: quy tắc đòi cả hai toán hạng là `int`.*
- `int` — *Chỉ đúng khi cả hai toán hạng là `int`.*
- `char` — *Quy tắc không lấy kiểu của toán hạng thứ hai.*
- `void` — *`void` là kiểu của lệnh hợp lệ, không phải của biểu thức.*
- Giải thích chung: Mô hình này không tự chuyển `char` thành `int`.

**q60 · mức 1 · điền bảng · tr.34** — Theo mô hình ở trang 34, `E.type` lấy từ đâu trong mỗi sản xuất? Gõ `CHAR` = kiểu `char`, `INT` = kiểu `int`, `TRA` = tra trong bảng ký hiệu.

- `E → literal` → **CHAR**
- `E → num` → **INT**
- `E → id` → **TRA**
- Giải thích chung: Hằng tự cho biết kiểu; định danh thì phải dùng `lookup(id.entry)`.

**q61 · mức 2 · chọn 1 · tr.34** — Theo mô hình ở trang 34, khi nào `E → E₁↑` **không** cho `type_error`, và `E.type` khi đó là gì?

- ✔ Khi `E₁.type = pointer(t)`; `E.type = t` — *Đúng: lấy kiểu của đối tượng được trỏ tới.*
- Khi `E₁.type = pointer(t)`; `E.type = pointer(t)` — *Sau khi lấy giá trị qua con trỏ thì bỏ đi một lớp `pointer`.*
- Khi `E₁.type = t` bất kỳ; `E.type = pointer(t)` — *Đó là chiều ngược lại: tạo kiểu con trỏ trong khai báo.*
- Khi `E₁.type = int`; `E.type = int` — *Số nguyên không phải con trỏ nên không dùng `↑` được.*
- Giải thích chung: `↑` sau biểu thức lấy đối tượng mà con trỏ trỏ tới.

**q62 · mức 2 · chọn 1 · tr.41** — Với `S → if E then S₁`, biết `E.type = boolean` và `S₁.type = type_error`. `S.type` là gì?

- ✔ `type_error` — *Đúng: điều kiện hợp lệ nên `S.type := S₁.type`.*
- `void` — *Chỉ khi `S₁` cũng đúng kiểu.*
- `boolean` — *Kiểu của điều kiện không trở thành kiểu của lệnh.*
- Không xác định — *Quy tắc cho kết quả trong mọi trường hợp.*
- Giải thích chung: Lệnh `if` chỉ đúng kiểu khi cả điều kiện lẫn lệnh bên trong đúng kiểu.

**q63 · mức 1 · chọn 1 · tr.28** — **Cây phân tích cú pháp có chú giải** là gì?

- ✔ Cây cú pháp có ghi giá trị các thuộc tính tại mỗi nút — *Đúng định nghĩa trang 28.*
- Cây cú pháp đã bỏ bớt các nút trong — *Đó là cây cú pháp thu gọn, một dạng mã trung gian.*
- Cây cú pháp có ghi số dòng của từng từ tố — *Số dòng không phải điều định nghĩa này nói tới.*
- Cây thể hiện quan hệ lồng nhau của các phạm vi — *Đó là cấu trúc của bảng ký hiệu.*
- Giải thích chung: "Chú giải" ở đây là giá trị thuộc tính.

**q64 · mức 2 · chọn 1 · tr.27, 29** — Theo định nghĩa tựa cú pháp tính `val` ở trang 27, với xâu vào `2 + 3 * 4`, nút `T` là con **trực tiếp** của nút áp dụng `E → E₁ + T` có `T.val` bằng bao nhiêu?

- ✔ 12 — *Đúng: nút này sinh ra `3 * 4`.*
- 14 — *Đó là `E.val` ở nút cha.*
- 4 — *Đó là `F.val` ở nút con bên phải của nút này.*
- 20 — *Tính `(2 + 3) * 4`, sai cấu trúc cây.*
- Giải thích chung: `T` ứng với cả `3 * 4`, nên `T.val = 3 * 4 = 12`.

**q65 · mức 1 · chọn 1 · tr.23** — **Hệ thống kiểu** là gì?

- ✔ Tập các luật để xây dựng biểu thức kiểu cho các phần của chương trình — *Đúng định nghĩa trang 23.*
- Danh sách các kiểu cơ sở mà ngôn ngữ có sẵn — *Đó chỉ là điểm xuất phát của biểu thức kiểu.*
- Phần của trình biên dịch thực hiện việc kiểm tra kiểu — *Đó là bộ kiểm tra kiểu, phần thực hiện hệ thống kiểu.*
- Bảng ghi kích thước bộ nhớ của từng kiểu — *Kích thước là việc của cấp phát bộ nhớ.*
- Giải thích chung: Hệ thống kiểu là **luật**; bộ kiểm tra kiểu là **chương trình** thực hiện luật.

**q66 · mức 2 · chọn 1 · tr.33** — Khi `compileType` xử lý kiểu `ARRAY (. 5 .) OF CHAR`, lời gọi `makeArrayType(arraySize, elementType)` nhận giá trị nào?

- ✔ `arraySize = 5`, `elementType` là kiểu `CHAR` — *Đúng: 5 lấy từ `currentToken->value`, kiểu lấy từ lời gọi `compileType()`.*
- `arraySize = 5`, `elementType` là kiểu `ARRAY` — *`elementType` là kiểu của một phần tử, không phải của cả mảng.*
- `arraySize = 4`, `elementType` là kiểu `CHAR` — *Dùng nguyên số viết trong khai báo, không trừ 1.*
- `arraySize` là kiểu `CHAR`, `elementType = 5` — *Đảo hai tham số.*
- Giải thích chung: Hàm gọi đệ quy `compileType()` để lấy kiểu phần tử sau `KW_OF`.

**q67 · mức 2 · điền bảng · tr.37, 39** — Trong `compileFactor` của KPL, kiểu của factor lấy từ đâu? Gõ `INT` = luôn là số nguyên, `CHAR` = luôn là ký tự, `EXP` = kiểu của biểu thức bên trong, `RET` = kiểu trả về đã khai báo.

- Số nguyên, ví dụ `12` → **INT**
- Hằng ký tự, ví dụ `'a'` → **CHAR**
- Biểu thức trong ngoặc → **EXP**
- Lời gọi hàm → **RET**
- Giải thích chung: Hai trường hợp đầu biết ngay kiểu; hai trường hợp sau phải lấy từ nơi khác.

**q68 · mức 1 · chọn 1 · tr.42** — Trong KPL, hàm nào so sánh kiểu của vế trái với kiểu của vế phải ở lệnh gán?

- ✔ `checkTypeEquality` — *Đúng: gọi với `varType` và `expType`.*
- `compileLValue` — *Hàm này trả về kiểu của vế trái, chưa so sánh.*
- `compileExpression` — *Hàm này trả về kiểu của vế phải, chưa so sánh.*
- `checkDeclaredType` — *Hàm này tra một tên kiểu đã khai báo.*
- Giải thích chung: Hai hàm `compile…` cho hai kiểu, `checkTypeEquality` so sánh chúng.

**q69 · mức 1 · chọn 1 · tr.46** — Khi biên dịch khai báo hàm trong KPL, kiểu trả về được lưu vào đâu?

- ✔ `funcObj->funcAttrs->returnType` — *Đúng như trang 46.*
- `param->paramAttrs->type` — *Đây là chỗ lưu kiểu của tham số.*
- `obj->varAttrs->type` — *Đây là chỗ lưu kiểu của biến.*
- `obj->constAttrs->value` — *Đây là chỗ lưu giá trị của hằng.*
- Giải thích chung: Khi gặp lời gọi hàm, `compileFactor` đọc lại đúng trường này.

**q70 · mức 2 · chọn 1 · tr.48** — Thủ tục KPL khai báo `PROCEDURE P(VAR N : INTEGER);`, còn `A` là biến `INTEGER`. Lời gọi nào hợp lệ?

- ✔ `CALL P(A)` — *Đúng: `A` là một biến, có địa chỉ.*
- `CALL P(A + 1)` — *Biểu thức không có địa chỉ để truyền.*
- `CALL P(5)` — *Hằng số không phải biến.*
- `CALL P('A')` — *`'A'` là hằng ký tự, vừa không phải biến vừa sai kiểu.*
- Giải thích chung: Với tham biến, `compileArgument` gọi `compileLValue()`, nên đối số phải là một biến.

**q71 · mức 1 · chọn 1 · tr.49** — Trong hàm `sequiv(s, t)`, khi `s = pointer(s1)` và `t = pointer(t1)`, hàm trả về gì?

- ✔ Kết quả của `sequiv(s1, t1)` — *Đúng: so sánh tiếp hai kiểu được trỏ tới.*
- Luôn là `true` — *Hai con trỏ có thể trỏ tới hai kiểu khác nhau.*
- Luôn là `false` — *Chỉ sai khi hai kiểu được trỏ tới không tương đương.*
- `true` khi hai con trỏ giữ cùng địa chỉ — *Hàm so sánh kiểu, không so sánh giá trị lúc chạy.*
- Giải thích chung: Hai kiểu con trỏ tương đương khi hai kiểu được trỏ tới tương đương.

**q72 · mức 1 · điền bảng · tr.51** — Theo mô hình chuyển đổi kiểu ở trang 51, kiểu của mỗi biểu thức là gì? Gõ `INT` hoặc `REAL`.

- `num` → **INT**
- `num . num` → **REAL**
- Phép toán có hai toán hạng `int` → **INT**
- Phép toán có hai toán hạng `real` → **REAL**
- Giải thích chung: Hai toán hạng cùng kiểu thì kết quả giữ nguyên kiểu đó.

**q73 · mức 1 · chọn 1 · tr.16** — Khi nào có thể nhập thông tin vào bảng ký hiệu ngay từ giai đoạn **phân tích từ vựng**?

- ✔ Khi ngôn ngữ không cho khai báo các tên trùng nhau — *Đúng như trang 16.*
- Khi ngôn ngữ cho phép các phạm vi lồng nhau — *Lúc này bộ phân tích từ vựng chỉ trả ra tên và từ tố.*
- Khi mọi biến có cùng một kiểu — *Kiểu không phải điều kiện slide nêu.*
- Khi bảng ký hiệu được cài bằng bảng băm — *Cấu trúc dữ liệu không ảnh hưởng tới thời điểm nhập.*
- Giải thích chung: Nếu một tên chỉ ứng với một đối tượng thì không cần biết vai trò cú pháp trước khi nhập.

## 3. Rà trùng
Đã so đề và phương án của từng câu với **1025 câu** đang có trên web (13 bài và 5 bộ đề) và với các câu mới khác, theo độ giống về từ ngữ, rồi đọc tay các cặp giống nhất. Độ giống cao nhất của đợt này là 0,35 (đợt trước 0,48). Không có cặp nào hỏi cùng một ý với cùng dữ kiện. Các câu gần nhau nhất:

| Câu mới | Câu cũ gần nhất | Khác ở chỗ |
|---|---|---|
| q48 | q08 | q08 cho chương trình rồi hỏi vì sao hai kết quả khác nhau; câu mới hỏi nơi tra cứu |
| q51 | q02 | q02 hỏi luật của `insert`, `lookup`, `delete`; câu mới hỏi bốn thao tác ở tr.13 |
| q54 | q09, q20 | q09 hỏi bảng của `partition` trong ví dụ slide; câu mới dùng chương trình khác, hỏi phạm vi giữa |
| q59, q61 | q15, q25 | q15 hỏi quy tắc của chỉ số mảng; hai câu mới hỏi `mod` và `↑` |
| q62 | q07 | q07 hỏi kiểu khi hợp lệ; câu mới hỏi khi lệnh bên trong sai kiểu |
| q73 | q10 | Hai chiều ngược nhau: q10 hỏi vì sao không nhập được từ sớm, câu mới hỏi khi nào nhập được |

Giới hạn: so từ ngữ không bắt được hai câu cùng ý nhưng diễn đạt khác hẳn; phần đó dựa vào đọc tay.

## 4. Kiểm đáp án
`node web/tools/check-co-ban.js`: 73 kiểm tra đúng, 0 sai, trong đó 31 kiểm tra mới cho Bài 10–13. Script tính lại các câu có tính toán; câu định nghĩa thì đối chiếu với slide.

## 5. Kết quả rà soát (`assessment-validity-checker`)
| Mức | Câu | Vấn đề | Xử lý |
|---|---|---|---|
| Nhẹ | q52, q55 | Phương án đúng dài hơn các phương án khác | Đã viết dài thêm phương án sai |
| Nhẹ | q49 | Chỉ kiểm nhớ danh sách | Giữ: slide nêu tên cụ thể, đề cuối kỳ có dạng này |
| Nhẹ | q59, q61, q62 | Đều dựa vào mô hình ngôn ngữ của slide, không phải KPL | Đề đã ghi rõ "theo mô hình" hoặc luật sản xuất |

Không có lỗi nặng. Không dùng `coverage-audit` vì không có nguồn ngoài mới.

## 6. Quyết định đã chốt (30/12/2026)
1. Bạn duyệt cả 27 câu, không bỏ câu nào.
2. Phần cơ bản hướng tới khoảng 66% câu mức 1–2, là ngoại lệ của quy tắc "đừng thêm câu nhớ/hiểu chỉ để đủ số" ở `docs/06`.
3. Khi dựng thử, tên biến ở q54 (`A`, `B`, `C`…) trùng chữ cái đánh số phương án nên đã đổi thành `TONG`, `SO`, `KT`…; ý hỏi và đáp án giữ nguyên.
