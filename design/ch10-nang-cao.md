# Blueprint bổ sung Bài 10 – Câu khó về phân tích ngữ nghĩa

Trạng thái: **ĐÃ DUYỆT** (22/12/2026, bản 3). Nội dung viết tại `web/data/ch10.js` (q37–q46, tl6, tl7).
Bổ sung cho [ch10.md](ch10.md) (đã duyệt: q01–q36, tl1–tl5). Câu hỏi do Claude soạn theo dạng đề của nguồn; chỗ vượt slide ghi "mở rộng ngoài slide". Đây không phải thông tin chính thức của môn học.

---

## 0. Nguồn và mức độ tin cậy
Tìm và đọc ngày 22/12/2026. Đối chiếu toàn môn: dòng B10-01 đến B10-17 của [nguon-ngoai-coverage.md](nguon-ngoai-coverage.md).

| Nguồn | Đọc được | Dạng lấy | Dùng cho |
|---|---|---|---|
| Oslo INF5110, đề cũ (`refs/Oslo INF5110/examcollection-older.pdf`), bài 4 | toàn văn, lời giải là gợi ý | Chương trình in ra gì theo cách truyền tham số; viết luật tính `call.ok` | q42, tl6 |
| [Oslo INF5110 2022, series 5](https://www.uio.no/studier/emner/matnat/ifi/INF5110/v22/exercises/ex05-hints.pdf), bài 3–4 | toàn văn, có lời giải (hình không trích được) | Đồ thị phụ thuộc, thứ tự tính, vòng phụ thuộc; truyền ngữ cảnh bao ngoài bằng thuộc tính kế thừa | q38, q39, tl7 |
| [Berkeley CS164, midterm 2 năm 1997](https://tbp.studentorg.berkeley.edu/exams/2320/download), bài 1 và 4 | toàn văn, **không có lời giải** | Thuộc tính môi trường `In`, `Out`, `Whole`; bảng ký hiệu băm có `enterscope`, `exitscope` | q44, q45 |
| [GATE CS, tuyển tập của GeeksforGeeks](https://www.geeksforgeeks.org/quizzes/gate-compiler-design-syntax-directed-tree-pyq-2010-to-2025) (2020, 2023, 2025) | đề và đáp án (đáp án nằm trong dữ liệu của file tải về, trang không hiện) | Phân loại bộ luật S/L-attributed; tính giá trị số bằng SDD | q37, q39 |
| JKU Compiler Book, [bài 5.5](https://ssw.jku.at/CompilerBook/solutions/5.05_Type_Checking.pdf), [bài 5.6](https://ssw.jku.at/CompilerBook/solutions/5.06_Implementation_of_Structural_Equivalence.pdf) | toàn văn, có lời giải | Tương đương theo tên và theo cấu trúc | q41 |
| `5_Semantics_Part4/semantics4_39509b_100pts.c` | toàn bộ, **đã biên dịch và chạy** | Hành vi thật của bộ kiểm tra KPL | q43, q46 |
| Không có nguồn | | Dạng bài thường gặp, do Claude soạn (dựa trên bảng tr.51) | q40 |

Đọc nhưng không dùng: IIT Madras CS3300 quiz 2 (2019), UC Davis ECS142 bài 3. **Không đọc được:** Purdue CS502 midterm 2011 và UNC COMP524 quiz 4 (404). Không tìm thấy đề tiếng Việt có lời giải.

Đã tải về [refs/ch10-nang-cao/](../refs/ch10-nang-cao/README.md) ngày 22/12/2026, kể cả đề IIT Madras.

## 1. Vì sao quiz hiện tại còn dễ
Đã đọc nội dung câu thật trong `web/data/ch10.js` và blueprint [ch13.md](ch13.md) (giáp ranh phần tham trị, tham biến).

| Dạng đề ngoài | Bài 10 hiện có | Còn thiếu |
|---|---|---|
| Tính thuộc tính khi giá trị đi vòng qua thuộc tính kế thừa | q24: chỉ tổng hợp; q32: kiểu từ bên phải (nhận diện, không tính) | Tính số khi cần cả kế thừa lẫn tổng hợp, có lan truyền lỗi |
| Thứ tự tính, phụ thuộc vòng, tính được trong một lượt | q32(a) nhắc một câu trong `why` | Toàn bộ dạng này |
| **Viết** luật kiểm một ràng buộc (Oslo, lặp lại nhiều năm) | q32(b): chọn luật cho sẵn | Tự viết luật (dòng R19 của bảng độ phủ) |
| Môi trường khai báo truyền qua cây | tl2: chỉ `addtype` | Khai báo trước/sau khi dùng |
| Cài đặt bảng băm nhiều phạm vi | q03: nhớ "bảng băm thường dùng nhất" | Thao tác `enter`, `exit`, `lookup` trên bảng băm |
| Chương trình in ra gì với tham trị, tham biến | tl1 có một tham biến; ch13 hỏi mã đích | Hai tham số cùng trỏ một biến (bí danh) |
| Tương đương theo tên | q35(a): KPL so theo cấu trúc | So hai cách trên cùng một bộ khai báo |
| Chuyển đổi kiểu | q16, q25: một phép | Đếm phép đổi theo cây biểu thức |
| Hậu quả của lỗi trong code bảng ký hiệu | q22, q26: điền hoặc xếp code đúng | Đoán chương trình nào bị xử lý sai khi code sai |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Trang |
|---|---|---|---|
| MT2b | Lần vết bảng ký hiệu băm nhiều phạm vi và giải thích vì sao chèn đầu dây (**mở rộng**: slide chỉ nêu tên cấu trúc) | Phân tích | 13–15 |
| MT3b | Dự đoán hậu quả khi sai thứ tự hoặc sai hàm tra cứu trong code bảng ký hiệu KPL | Phân tích | 13–14, 45–46 |
| MT4b | So sánh tương đương cấu trúc với tương đương theo tên (**mở rộng**) | Vận dụng | 20–22, 49 |
| MT5b | Tính thuộc tính khi có cả kế thừa và tổng hợp; xác định thứ tự tính, nhận ra phụ thuộc vòng (**phần thứ tự là mở rộng**) | Vận dụng / Phân tích | 25–31 |
| MT5c | Tự thiết kế thuộc tính và viết luật kiểm một ràng buộc ngữ nghĩa | Sáng tạo | 25–26, 44, 47–48 |
| MT6b | Xác định số và vị trí phép chuyển `int → real` trong biểu thức nhiều phép toán | Vận dụng | 50–51 |
| MT7b | Phân biệt kết quả của tham trị, tham biến khi có bí danh; phán đoán câu lệnh KPL ít gặp | Vận dụng | 42–43, 45, 48 |

## 3. Phân bố
10 câu trắc nghiệm (q37–q46) + 2 tự luận (tl6, tl7).

| Mức | Số câu mới | Câu | Bài 10 sau bổ sung |
|---|---|---|---|
| 1 Nhớ | 0 | | 7 |
| 2 Hiểu | 0 | | 11 |
| 3 Vận dụng | 7 | q37–q43 | 19 |
| 4 Vận dụng cao | 3 | q44–q46 | 9 |
| Tự luận | 2 | tl6, tl7 | 7 |

Tổng sau bổ sung: 46 câu trắc nghiệm + 7 tự luận. Loại câu: 6 `table` (q37, q39–q42, q46; đều `mode: text`), 1 `order` (q38), 1 `multi` (q43), 2 `scenario` (q44, q45).

## 4. Danh sách câu

### Mức 3 – Vận dụng (7)

**q37 · MT5b · table · tr.25–30** — Theo dạng GATE 2023 (tính giá trị số bằng SDD, chỉ có thuộc tính tổng hợp); câu này đặt cơ số ở cuối để phải dùng thuộc tính kế thừa.
```
N → L K      { L.base = K.base ; N.val = L.val }
L → L₁ d     { L₁.base = L.base ;
               L.val = nếu L₁.val = err hoặc d.lexval ≥ L.base thì err
                       ngược lại L₁.val * L.base + d.lexval }
L → d        { L.val = nếu d.lexval ≥ L.base thì err ngược lại d.lexval }
K → b        { K.base = 2 }        K → o   { K.base = 8 }
```
`d` là một chữ số 0–9. Điền giá trị (số thập phân) hoặc `err`:

| Hàng | Đáp án | Bẫy |
|---|---|---|
| `N.val` của `107o` | `71` | `107` (dùng cơ số 10) |
| `N.val` của `1101b` | `13` | `1101`; `11` (đọc ngược) |
| `N.val` của `192o` | `err` | `138` = 1·64 + 9·8 + 2 (quên kiểm chữ số) |
| `L.val` tại nút `L` phủ hai chữ số `21` trong `2104o` | `17` | `21`; `1092` (giá trị cả số) |

**q38 · MT5b · order · tr.25–26 (mở rộng ngoài slide)** — Theo dạng Oslo series 5 bài 3.
```
S → X Y Z   { Z.i = S.n ; X.i = Z.s + 1 ; Y.i = X.s * 2 ; S.s = Y.s - Z.s }
X → a       { X.s = X.i + 3 }
Y → b       { Y.s = Y.i - 1 }
Z → c       { Z.s = 2 * Z.i }
```
`S.n` cho trước. Đề: "Mỗi thuộc tính chỉ tính được khi mọi thuộc tính ở vế phải luật của nó đã có. Xếp 7 thuộc tính theo thứ tự tính." Đáp án duy nhất: `Z.i → Z.s → X.i → X.s → Y.i → Y.s → S.s`. Bẫy: tính theo thứ tự con trái sang phải `X, Y, Z`. `explanation`: với `S.n = 5` được `S.s = 17`; bộ luật này không tính được trong một lượt duyệt trái sang phải.

**q39 · MT5b · table · tr.25–26 (mở rộng ngoài slide)** — Theo dạng GATE 2020, 2025. Sản xuất `A → B C`; `i` là thuộc tính kế thừa, `s` là tổng hợp. Đề nêu giả thiết: **nếu `B.i` (hoặc `C.i`) được gán thì `B.s` (hoặc `C.s`) phụ thuộc vào nó**; `A.i` có sẵn. Xét lần lượt, điền mã **đầu tiên** đúng:
- `TH`: bộ luật chỉ có thuộc tính tổng hợp.
- `MOT`: tính được trong **một** lượt duyệt theo chiều sâu, con trái trước con phải (vào nút thì đã có `i`, ra khỏi nút thì có `s`).
- `NHIEU`: không tính được trong một lượt như vậy, nhưng có thứ tự tính.
- `VONG`: có phụ thuộc vòng, không có thứ tự tính.

| Bộ luật | Đáp án | Vì sao / bẫy |
|---|---|---|
| `B.i = A.i ; C.i = B.s + A.i ; A.s = C.s` | `MOT` | `C.i` chỉ dùng cha và anh em **trái** |
| `A.s = B.s * C.s` | `TH` | Cũng tính được một lượt, nhưng `TH` đứng trước |
| `C.i = A.i ; B.i = C.s ; A.s = B.s` | `NHIEU` | `B` cần `C.s` bên phải: thăm `C` rồi `B`. Bẫy: `VONG` |
| `B.i = C.s ; C.i = B.s ; A.s = B.s` | `VONG` | `B.i → B.s → C.i → C.s → B.i`. Bẫy: `NHIEU` |
| `C.i = A.i ; A.s = C.s ; B.i = A.s` | `NHIEU` | `B.i` lấy từ cha nhưng là thuộc tính **tổng hợp** của cha. Bẫy: `MOT` (thấy "lấy từ cha" là yên tâm) |

`explanation` nêu tên quốc tế: `TH` = S-attributed, `TH` hoặc `MOT` = L-attributed.

**q40 · MT6b · table · tr.50–51** — Do Claude soạn. `i, j, k : int`; `x, y : real`; `c : char`. Theo bảng tr.51, mỗi khi một phép toán có **đúng một** toán hạng `int` và một toán hạng `real`, trình biên dịch chèn **một** phép đổi `int → real` cho toán hạng `int` đó. `*` ưu tiên hơn `+ -`; `+ -` kết hợp trái. Điền số phép đổi, hoặc `err` nếu biểu thức có kiểu `type_error`.

| Biểu thức | Đáp án | Bẫy |
|---|---|---|
| `i * j + x` | `1` | `2` (đổi cả `i` và `j`): `i * j` là phép nhân nguyên, chỉ đổi kết quả |
| `i + x * j - k` | `3` | `1` (chỉ thấy một biến thực) |
| `(i + k) * (j + y)` | `2` | `3` (đổi cả ba biến nguyên) |
| `(x + i) * c` | `err` | `2` (coi `char` như số) |

**q41 · MT4b · table · tr.20–22, 49 (mở rộng ngoài slide)** — Theo dạng JKU 5.5–5.6.
```
type T1 = array[10] of int;   T2 = array[10] of int;   T3 = T1;
     N1 = array[5] of T1;     N2 = array[5] of T2;
     R1 = record x : int; y : int end;   R2 = record u : int; v : int end;
```
Đề nêu quy tắc. **Theo cấu trúc**: thay mọi tên kiểu bằng định nghĩa rồi so như `sequiv` tr.49; tên trường là một phần của biểu thức kiểu bản ghi (tr.21). **Theo tên**: hai biến cùng kiểu khi và chỉ khi được khai báo bằng **cùng một tên kiểu**; `T3 = T1` vẫn tạo ra một tên khác. Mã: `CA` (tương đương theo cả hai cách), `CT` (chỉ theo cấu trúc), `KO` (không theo cách nào).

| Hai biến có kiểu | Đáp án | Bẫy |
|---|---|---|
| `T1` và `T1` | `CA` | |
| `T1` và `T2` | `CT` | `CA` |
| `T1` và `T3` | `CT` | `CA` (coi `T3` là bí danh; quy tắc đề loại cách này) |
| `R1` và `R2` | `KO` | `CT` (bỏ qua tên trường) |
| `N1` và `N2` | `CT` | `KO` (dừng ở tên `T1`, `T2`, không mở tiếp) |

`explanation`: lời giải JKU cho MicroJava bỏ qua cỡ mảng và tên trường, nên R1, R2 ở đó lại tương đương; quy tắc phụ thuộc ngôn ngữ.

**q42 · MT7b · table · tr.45, 48** — Theo dạng Oslo bài 4(a), bỏ phần value-result (ngoài slide).
```pascal
PROGRAM ALIAS;
VAR G : INTEGER;
PROCEDURE MIX( ... );
BEGIN  A := A + B;  B := A * 2;  G := G + 1;  A := A + B  END;
BEGIN  G := 3;  CALL MIX(G, G);  CALL WRITEI(G)  END.
```
Điền số in ra với từng khai báo tham số.

| Tham số của `MIX` | Đáp án | Vết |
|---|---|---|
| `VAR A : INTEGER; B : INTEGER` | `19` | `G`: 6, (`B` = 12), 7, 19 |
| `A : INTEGER; B : INTEGER` | `4` | `G` chỉ đổi ở lệnh 3 |
| `VAR A : INTEGER; VAR B : INTEGER` | `26` | `G`: 6, 12, 13, 26 |
| `A : INTEGER; VAR B : INTEGER` | `13` | (`A` = 6), `G`: 12, 13, (`A` = 19) |

Bẫy: coi `A`, `B`, `G` là ba ô riêng rồi chép về lúc trả về; quên `G := G + 1` cũng đổi `A` khi `A` là tham biến.

**q43 · MT7b · multi, `partial` · tr.42–43, 45, 48; Semantics 4** — Do Claude soạn, chạy trên trình biên dịch thật.
```pascal
CONST LIM = 4;
VAR I : INTEGER;  C : CHAR;  ROW : ARRAY (. 5 .) OF INTEGER;
    MAT : ARRAY (. 3 .) OF ARRAY (. 5 .) OF INTEGER;
FUNCTION CODE(X : CHAR) : INTEGER; ...
PROCEDURE INC(VAR U : INTEGER; D : INTEGER); ...
PROCEDURE SCAN(N : INTEGER); ...
```
Xét từng lệnh riêng rẽ. Lệnh nào được bộ kiểm tra `Semantics 4` **chấp nhận**?
- (a) ✓ `FOR C := 'a' TO 'f' DO I := I + 1`: biến đếm chỉ cần là biến và cùng kiểu với hai biểu thức; `CHAR` được.
- (b) ✓ `MAT(. 2 .) := ROW`: `compileIndexes` dừng sau một chiều, vế trái còn kiểu mảng 5 số nguyên, `compareType` khớp.
- (c) ✓ `CALL INC(ROW(. LIM .), CODE(C))`: phần tử mảng là L-value; tham trị nhận lời gọi hàm.
- (d) ✗ Trong thân `SCAN`: `FOR N := 1 TO LIM DO I := I + N`: `N` là tham số, `compileForSt` gọi `checkDeclaredVariable` nên báo `ERR_INVALID_VARIABLE` (dù `N := 1` thì được).
- (e) ✗ `CALL INC(LIM, 1)`: hằng không phải L-value, `ERR_INVALID_IDENT`.
- (f) ✗ `WHILE MAT(. 1 .) = ROW DO I := I + 1`: cùng kiểu nhưng không phải kiểu cơ sở (tr.43), `ERR_TYPE_INCONSISTENCY`.

### Mức 4 – Vận dụng cao (3)

**q44 · MT5b, MT5c · scenario, 4 ý · tr.8, 25–26** — Theo dạng Berkeley 1997 bài 1.
```
P → L                    { L.in = ∅ ; L.all = L.out }
L → L₁ D                 { L₁.in = L.in ; D.in = L₁.out ; L.out = D.out ;
                           L₁.all = L.all ; D.all = L.all }
L → ε                    { L.out = L.in }
D → proc id { C }        { kiểm id.name ∉ D.in ; D.out = add(D.in, id.name) ;
                           C.all = D.all }
C → C₁ call id ;         { C₁.all = C.all ; kiểm id.name ∈ C.all }
C → ε
```
- (a) Loại của `in`, `out`, `all`? ✓ kế thừa, tổng hợp, kế thừa. Nhiễu: kế thừa, tổng hợp, tổng hợp (vì `L.all = L.out`); kế thừa, kế thừa, kế thừa; tổng hợp, kế thừa, kế thừa.
- (b) Với `proc p { call q; } proc q { call p; call r; }`, lần kiểm nào thất bại? ✓ chỉ `call r`. Nhiễu: `call q` và `call r`; cả ba; chỉ `call q`.
- (c) Tính được mọi thuộc tính trong một lượt duyệt trái sang phải không? ✓ Không: `all` chỉ có sau khi đi hết danh sách (`L.out` ở gốc) nhưng lại cần ở bên trong; hai lượt thì đủ. Nhiễu: được, vì `D.in` chỉ dùng anh em trái; không, vì phụ thuộc vòng; được, vì `all` là kế thừa từ cha.
- (d) KPL không có khai báo trước (`forward`) và `compileProcDecl` khai báo tên thủ tục ngay trước khi dịch thân. Luật nào cho `C.all` khớp KPL? ✓ `C.all = add(D.in, id.name)`. Nhiễu: `C.all = D.in` (cấm cả đệ quy); `C.all = D.all` (cho gọi thủ tục khai báo sau); `C.all = {id.name}` (chỉ cho đệ quy).

**q45 · MT2b · scenario, 5 ý · tr.13–15 (mở rộng ngoài slide)** — Theo dạng Berkeley 1997 bài 4. **Một** bảng băm dùng chung cho mọi phạm vi, 3 ô, `h(tên) = (vị trí chữ cái, a = 0) mod 3`. Mỗi nút ghi tên và mức phạm vi; nút mới chèn vào **đầu** dây. Vào `G` (mức 1): thêm `a, b, d`; vào `F` (mức 2): thêm `a, e, g`; vào `H` (mức 3): thêm `d, b`. Gọi đây là thời điểm (1). Viết `a₂` là nút `a` ở mức 2.
- (a) Dây ở ô 0 tại (1)? ✓ `d₃ → g₂ → a₂ → d₁ → a₁`. Nhiễu: `a₁ → d₁ → a₂ → g₂ → d₃`; `d₃ → g₂ → a₂` (ghi đè khai báo ngoài); `a₂ → a₁ → d₃ → d₁ → g₂` (gom theo tên).
- (b) Tại (1), `lookup(a)` so sánh mấy nút, trả về nút nào? ✓ 3 nút, `a₂`. Nhiễu: 5 nút, `a₁`; 1 nút, `a₂`; 4 nút, `a₁`.
- (c) Sau khi ra khỏi `H` rồi ra khỏi `F`, ô 0 còn gì? ✓ `d₁ → a₁`. Nhiễu: `d₁` (xóa mọi nút tên `a`); `g₂ → d₁ → a₁` (mỗi lần chỉ xóa một nút đầu dây); rỗng.
- (d) Nếu chèn vào **cuối** dây mà `lookup` vẫn dừng ở nút trùng tên đầu tiên thì sao? ✓ `lookup(a)` tại (1) trả về `a₁`, vi phạm luật phạm vi gần nhất. Nhiễu: vẫn đúng, chỉ chậm hơn; `insert` sẽ ghi đè `a₁`; `lookup(a)` không tìm thấy.
- (e) Khi ra khỏi phạm vi, cách nào đủ và ít việc nhất trên một dây? ✓ Xóa liên tiếp từ đầu dây, dừng ở nút đầu tiên có mức khác mức hiện hành. Nhiễu: luôn duyệt hết dây; xóa đúng một nút đầu dây; xóa mọi nút trùng tên với khai báo của phạm vi.

`explanation`: slide tr.11 dùng nhiều bảng nối nhau; đây là cách cài đặt khác cho cùng ba luật tr.14.

**q46 · MT3b · table · tr.13–14, 45–46; Semantics 4** — Do Claude soạn. Ba bản sửa sai của bộ kiểm tra KPL:
- `M1`: trong `compileProcDecl`, gọi `enterBlock(...)` **trước** `declareObject(procObj)`.
- `M2`: `checkFreshIdent` dùng `lookupObject(name)` thay cho `findObject(symtab->currentScope->objList, name)`.
- `M3`: chuyển `declareObject(procObj)` xuống **sau** `exitBlock()`.

Bốn chương trình đều hợp lệ với bản gốc; mỗi bản sửa làm hỏng ít nhất một chương trình. Điền kết quả: `OK`, `DUP` (`ERR_DUPLICATE_IDENT`), `UND` (`ERR_UNDECLARED_PROCEDURE`).

| Chương trình | M1 | M2 | M3 |
|---|---|---|---|
| T1: `P(N)` gọi đệ quy `CALL P(N - 1)`; chương trình chính rỗng | `OK` | `OK` | `UND` |
| T2: `P` rỗng; chương trình chính `CALL P` | `UND` | `OK` | `OK` |
| T3: `PROCEDURE P(P : INTEGER)` có thân rỗng | `DUP` | `DUP` | `OK` |
| T4: `X` khai báo ở chương trình và khai báo lại trong `P` | `OK` | `DUP` | `OK` |

Bẫy: tưởng M1 làm hỏng đệ quy (thật ra `P` nằm trong chính phạm vi của nó nên vẫn thấy); tưởng M3 làm `CALL P` ở chương trình chính lỗi. Đề ghi chương trình KPL đầy đủ cho T1–T4.

### Tự luận (2)

**tl6 · MT5c · tr.25–26, 44, 47–48** — Theo dạng Oslo bài 4(c), mở rộng sang nhiều đối số.
```
call → id ( Args )       Args → Args₁ , E | E
E → id | id [ E₁ ] | E₁ + E₂ | num | ( E₁ )
```
`kinds(id.name)` trả về danh sách loại tham số hình thức, mỗi phần tử là `tri` hoặc `bien`. Quy định: đối số ứng với `bien` phải có dạng `id` hoặc `id [ E ]`; số đối số phải bằng số tham số. Không xét kiểu dữ liệu; mọi `id` trong `E` là tên biến.
(1) Chọn thuộc tính, ghi loại (tổng hợp / kế thừa) và ý nghĩa. (2) Viết luật cho mọi sản xuất để `call.ok` đúng khi và chỉ khi lời gọi hợp lệ. (3) Với `kinds(p) = [bien, tri]`, tính `ok` cho `p(a[x+1], y)`, `p(x+1, a[i])`, `p(x)`, `p((x), 1)`. (4) Trong `compileArgument(Object *param)` của KPL, tham số `param` đóng vai trò của thuộc tính nào?

Lời giải mẫu:
```
call → id ( Args )   { Args.ds = kinds(id.name) ;
                       call.ok = Args.ok and Args.n = len(Args.ds) }
Args → Args₁ , E     { Args₁.ds = Args.ds ; Args.n = Args₁.n + 1 ;
                       Args.ok = Args₁.ok and hop(Args.ds, Args.n, E.lv) }
Args → E             { Args.n = 1 ; Args.ok = hop(Args.ds, 1, E.lv) }
E → id | id [ E₁ ]            { E.lv = true }
E → E₁ + E₂ | num | ( E₁ )    { E.lv = false }
hop(ds, n, lv) = n ≤ len(ds) and (ds[n] = tri or lv)
```

| Ý | Điểm | Cần có | Cũng chấp nhận | Sai hay gặp |
|---|---|---|---|---|
| (1) | 2 | `ds` kế thừa; `n`, `ok`, `lv` tổng hợp | Chỉ dùng tổng hợp: `Args.lvs` là danh sách các `lv`, so một lần ở `call` | Để `lv` là kế thừa |
| (2) | 4 | Đủ luật; số đối số kiểm ở `call`; không truy cập ngoài `ds` | `( E₁ )` có `lv = false` là bắt buộc theo quy định của đề | `E → id [ E₁ ] { E.lv = E₁.lv }`: `p(a[x+1], y)` bị báo sai; quên so `n` với độ dài: `p(x)` thành đúng |
| (3) | 3 | `true, false, false, false` (0,75 điểm mỗi lời gọi) | | `p((x), 1)` = true |
| (4) | 1 | Phần tử thứ `n` của `ds`, tức thông tin kế thừa truyền từ `compileArguments` xuống | "Thuộc tính kế thừa" kèm giải thích | Nói là tổng hợp vì hàm trả về kiểu |

Ghi chú lời giải: KPL thật không tính `lv`. Nó gọi `compileLValue()` khi gặp tham biến, nên `CALL P(X + 1)` (một tham biến) báo thiếu `)`, không báo sai kiểu.

**tl7 · MT5c · tr.25–26, 41** — Theo tinh thần Oslo series 5 bài 4 (truyền ngữ cảnh bao ngoài). KPL không có `break`; đề ghi rõ đây là ngôn ngữ giả định.
```
P → S      S → while id do S₁ | begin L end | break num | id := num      L → L₁ ; S | S
```
`break n` thoát khỏi `n` vòng `while` bao quanh nó; hợp lệ khi `1 ≤ n ≤` số vòng `while` đang bao quanh.
(1) Viết luật tính `P.ok` (mọi `break` hợp lệ) và `P.cao` (số vòng lồng nhau sâu nhất). (2) Tính cho chương trình dưới, ghi độ sâu và kết quả ở từng `break`. (3) Bạn A không dùng thuộc tính kế thừa mà viết `S → break num { S.ok = num.val ≤ S.cao }`. Sai ở đâu? (4) Muốn thêm `break n` vào bộ dịch đệ quy xuống kiểu KPL thì truyền độ sâu bằng cách nào?
```
begin
  while a do begin  break 1 ;  while b do begin  break 2 ; x := 1  end ;  break 2  end ;
  break 1
end
```
Lời giải mẫu:
```
P → S               { S.sau = 0 ; P.ok = S.ok ; P.cao = S.cao }
S → while id do S₁  { S₁.sau = S.sau + 1 ; S.ok = S₁.ok ; S.cao = S₁.cao + 1 }
S → begin L end     { L.sau = S.sau ; S.ok = L.ok ; S.cao = L.cao }
S → break num       { S.ok = (1 ≤ num.val ≤ S.sau) ; S.cao = 0 }
S → id := num       { S.ok = true ; S.cao = 0 }
L → L₁ ; S          { L₁.sau = L.sau ; S.sau = L.sau ; L.ok = L₁.ok and S.ok ; L.cao = max(L₁.cao, S.cao) }
L → S               { S.sau = L.sau ; L.ok = S.ok ; L.cao = S.cao }
```

| Ý | Điểm | Cần có | Cũng chấp nhận | Sai hay gặp |
|---|---|---|---|---|
| (1) | 4 | `sau` kế thừa, tăng ở `while`; `ok`, `cao` tổng hợp | `ok` **chỉ bằng tổng hợp**: `S.can` = số vòng còn thiếu; `break n`: `n`; `while`: `max(0, S₁.can − 1)`; danh sách: max; `P.ok = (S.can = 0)` cùng kiểm `n ≥ 1` | Tăng `sau` ở `begin`; quên truyền `sau` cho `L₁` |
| (2) | 3 | (độ sâu, ok): (1, đúng), (2, đúng), (1, sai), (0, sai); `P.ok = false`, `P.cao = 2` | | `break 2` thứ hai coi là đúng vì chương trình có 2 vòng |
| (3) | 2 | `S.cao` đo vòng **bên trong** `S`; tại `break` luôn bằng 0 nên mọi `break` đều bị báo sai | Đưa một ví dụ cụ thể, vd `while a do break 1` | Khẳng định "không thể làm bằng thuộc tính tổng hợp" (sai, xem cột bên ý 1) |
| (4) | 1 | Thêm tham số cho `compileStatement`, tăng 1 khi `compileWhileSt` gọi | Biến toàn cục tăng trước, giảm sau khi dịch thân vòng lặp | Dùng giá trị trả về |

## 5. Ngân hàng nhiễu mới
| Chủ đề | Hiểu sai | Câu bắt |
|---|---|---|
| SDD | Luôn tính con trái trước con phải; "cần anh em phải" bị coi là phụ thuộc vòng; thuộc tính lấy từ cha luôn có sẵn khi vào nút | q38, q39, q44(c) |
| SDD | Dùng thuộc tính tổng hợp của chính nút lá để hỏi về ngữ cảnh bao ngoài | tl7(3) |
| Bảng băm | `exit` xóa một nút, hoặc xóa theo tên; chèn đầu hay cuối dây chỉ khác tốc độ | q45 |
| Bảng ký hiệu KPL | `enterBlock` trước `declareObject` làm hỏng đệ quy; `lookupObject` trong `checkFreshIdent` vô hại | q46 |
| Kiểu | Bí danh kiểu không tạo tên mới; hai bản ghi khác tên trường vẫn cùng cấu trúc theo tr.21 | q41 |
| Chuyển đổi kiểu | Đổi mọi biến nguyên ngay từ lá | q40 |
| Tham biến | Tham biến là chép vào rồi chép ra; hai tham biến cùng một biến là hai ô | q42 |
| KPL | Biến đếm `FOR` phải là `INTEGER`, hoặc có thể là tham số; `lv` của `a[E]` phụ thuộc `E` | q43, tl6 |

## 6. Kiểm đáp án
Script: [web/tools/check-ch10.js](../web/tools/check-ch10.js) mục 7 (đã gộp script nháp; cả file chạy khoảng 20 giây). Script lấy đáp án q37–q43, q46 và chương trình KPL của q20, q42, q43, q46 thẳng từ `ch10.js`. Chạy ngày 22/12/2026: **tất cả đúng**.

| Câu | Đã kiểm |
|---|---|
| q37, q38 | Bộ tính văn phạm thuộc tính theo phụ thuộc: 4 giá trị; q38 chỉ có một thứ tự, `S.s = 17` |
| q39 | Dò vòng và dò điều kiện một lượt trên 5 bộ luật |
| q40, q41 | Bộ đếm phép đổi trên cây; mở tên kiểu rồi so cấu trúc |
| q42 | Mô phỏng ô nhớ dùng chung; cả 4 biến thể được KPL thật chấp nhận |
| q43, q46 | Chạy **trình biên dịch Semantics 4 thật**: 6 lệnh; 4 chương trình × (bản gốc + 3 bản sửa C) |
| q44 | (b), (d) mô phỏng; KPL thật báo `ERR_UNDECLARED_PROCEDURE` khi gọi thủ tục khai báo sau |
| q45 | (a)–(d) mô phỏng, cả bản chèn cuối dây |
| tl6, tl7 | Chạy đúng bộ luật mẫu; cách `S.can` khớp trên 3000 cây sinh ngẫu nhiên |

**Giới hạn:** q44(a), (c) và q45(e) kiểm bằng lập luận. Con số trong cột "Bẫy" tính tay, chưa kiểm bằng script. KPL chỉ kiểm ngữ nghĩa nên giá trị in ra ở q42 lấy từ mô phỏng. q43, q46 đúng với bản nộp trong repo; bản khác có thể xử lý khác. Để chạy M1, script bỏ phần in và giải phóng bảng ký hiệu (thủ tục nằm trong chính phạm vi của nó nên in ra sẽ lặp vô hạn).

## 7. Cách hiển thị
- Giữ quy ước [ch10.md](ch10.md) mục 9. Ô gõ tay chỉ dùng số hoặc mã ngắn; nghĩa mã ghi trong đề.
- q46 có 12 ô, chấm từng ô. q45 viết chỉ số dưới bằng Unicode (`a₂`).
- Thẻ `tags` mới: `thu-tu-tinh-thuoc-tinh` (q38, q39, q44), `bang-bam` (q45), `bi-danh` (q42), `thiet-ke-sdd` (tl6, tl7).

## 8. Quyết định của bạn (22/12/2026)
Cả bốn đề xuất dưới đây **đã được đồng ý**. Yêu cầu thêm: không quên gắn nhãn (script kiểm nhãn ở đề và `ref` của q38, q39, q41, q45); nguồn nào dùng lâu dài thì tải hết về.
1. **Nội dung vượt slide:** q38, q39 (thứ tự tính, một lượt), q41 (tương đương theo tên), q45 (cài đặt bảng băm). Đề xuất: giữ, gắn nhãn "mở rộng ngoài slide". Bỏ cả bốn thì còn 6 câu + 2 tự luận.
2. **Tải nguồn về `refs/ch10-nang-cao/`:** Berkeley 1997, Oslo series 5, JKU 5.5 và 5.6, trang GATE. Đề xuất: tải.
3. **Lỗi ở câu cũ q20** (đã duyệt, đang chạy trên web): chương trình có `PROCEDURE Init(VAR a : Row; …)`, nhưng tham số KPL chỉ nhận kiểu cơ sở. Trình biên dịch thật báo "A basic type expected.", và chính q35(b) cũng nói như vậy. Đề xuất: đổi thành `VAR a : INTEGER`; 5 đáp án giữ nguyên.
4. **q43 chấm `partial`** như các câu multi khác của bài.

## 9. Lịch sử sửa
| Bản | Ngày | Nội dung |
|---|---|---|
| 1 | 22/12/2026 | Bản đầu: 10 câu trắc nghiệm, 2 tự luận |
| 2 | 22/12/2026 | Tự rà soát (mục 10): sửa lời văn, nhiễu, thang điểm; không đổi đáp án đúng |
| 3 | 22/12/2026 | Bạn duyệt cả 4 đề xuất ở mục 8. Viết nội dung vào `ch10.js`, sửa q20, tải nguồn, gộp script. Sửa cách ghi nguồn GATE của q37; không đổi đáp án |

## 10. Kết quả rà soát (bản 2)
Theo mục "Rà soát đề…" của [AGENTS.md](../AGENTS.md), dùng khung `assessment-validity-checker` và `coverage-audit`. Claude tự rà bài của mình, chưa có người thứ hai đọc.

**Độ hiệu lực:** mọi câu đòi tính hoặc lập luận trên ví dụ mới, không trả lời được bằng nhớ slide. Nguy cơ đo lệch: q37, q39, q44 có nhiều ký hiệu nên một phần đo khả năng đọc luật; q43, q46 cần nhớ code Semantics 4.

### Nặng
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| N1 | q44 | Lộ đáp án giữa các ý: bản 1 hỏi (d) "sửa thế nào để **cấm** gọi thủ tục khai báo sau", tức nói luôn luật gốc cho phép, là đáp án (b) | (d) hỏi luật nào khớp KPL, có phương án giữ nguyên `D.all` | Đã sửa |
| N2 | q41 | Mơ hồ: `T3 = T1` có nơi coi là bí danh (cùng kiểu) | Đề ghi rõ quy tắc theo tên | Đã sửa |
| N3 | q39 | Mơ hồ: câu chỉ có tổng hợp cũng tính được một lượt | Đề yêu cầu mã **đầu tiên** đúng, nêu giả thiết `s` phụ thuộc `i` | Đã sửa |
| N4 | tl7(3) | Bản 1 coi "không làm được bằng thuộc tính tổng hợp" là đúng; thực ra có cách `S.can` | Chỉ hỏi về luật cụ thể của bạn A; đưa `S.can` vào cột "Cũng chấp nhận" | Đã sửa |
| N5 | q20 (câu cũ) | Chương trình không hợp lệ trong KPL | Mục 8.3 | Đã sửa, bạn đồng ý |

Không thấy trùng câu cũ. Gần nhất: q46 với q26 (q26 xếp thứ tự đúng, q46 hỏi hậu quả của thứ tự sai); q43(f) với q17(d) (cùng luật, q43 đặt cạnh phép gán mảng hợp lệ).

### Vừa
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| V1 | q41 | `CT` chiếm 3/5 ô, điền toàn `CT` được 60% | Giữ: cả ba ô bắt ba hiểu sai khác nhau | Giữ, báo bạn biết |
| V2 | q46 | `OK` chiếm 7/12 ô, điền toàn `OK` được 58% | Đề nói mỗi bản sửa làm hỏng ít nhất một chương trình | Đã sửa |
| V3 | q38, q39, q41, q45 | Nội dung ngoài slide | Đều ở mức 3–4, có nhãn | Giữ, bạn đồng ý |
| V4 | q45(b), (c) | Biết dây ở (a) thì suy ra (b), (c): sai (a) dễ kéo theo sai dây chuyền | Giữ: đúng bản chất lần vết; (d), (e) độc lập | Giữ |

### Nhẹ
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| L1 | q42 | Sinh viên có thể nhớ mã đích ở Bài 13 | `explanation` dẫn sang ch13 q20, q21 | Đã làm (dẫn sang Bài 13) |
| L2 | q43, q46 | Phụ thuộc bản cài đặt | Đề ghi "theo `Semantics 4`" | Đã sửa |
