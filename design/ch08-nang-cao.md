# Blueprint bổ sung Bài 8 – Câu khó theo đề LL(k) của các trường

Trạng thái: **ĐÃ DUYỆT** (19/12/2026, bản 3). Nội dung viết tiếp vào `web/data/ch08.js` (q31–q37, tl5, tl6); script kiểm gộp vào `web/tools/check-ch08.js`.
Bổ sung cho [ch08.md](ch08.md) (đã duyệt: q01–q30, tl1–tl4). Lý do: bạn muốn có bài tập nâng cao cho Bài 8, theo dạng đề của các trường, như đã làm cho Bài 3 và Bài 7.

Câu hỏi và văn phạm do Claude soạn theo dạng đề của nguồn; chỗ nào vượt slide đều ghi "mở rộng ngoài slide". Đây không phải thông tin chính thức của môn học.

---

## 0. Nguồn và mức độ tin cậy
Tìm ngày 19/12/2026, bạn đồng ý tải về. Mọi nguồn tải được lưu ở `refs/ch08-nang-cao/` (chưa commit); danh mục, link gốc, mức đọc được ở [refs/ch08-nang-cao/README.md](../refs/ch08-nang-cao/README.md). Đối chiếu với toàn môn: dòng R53–R66 của [nguon-ngoai-coverage.md](nguon-ngoai-coverage.md) (đợt 3).

| Nguồn | Đọc được | Dạng lấy | Dùng cho |
|---|---|---|---|
| Stanford CS143, Summer 2011, Problem Set 2 có lời giải, bài 2–3 | toàn văn | `LL(1) ⊆ LL(2)` (chứng minh bằng phản chứng); văn phạm LL(2) không LL(1) | q31 |
| Toronto CSC488, final 2015, bài 1 | đề (ký hiệu xem bằng mắt), **không có lời giải** (404) | FIRST, FOLLOW và tập dự đoán của văn phạm LL(2) có hai ký hiệu rỗng được tách riêng | q32 |
| Wirth, *Compiler Construction* (2005), mục 3–4 và bài 4.1, 4.2 | toàn văn | Điều kiện tất định trên EBNF / sơ đồ (lựa chọn, `[ ]`, `{ }`); first/follow của EBNF; phép gán bội `v1 := v2 := … e` cần nhìn trước bao nhiêu, đề xuất cú pháp chỉ cần nhìn 1 ký hiệu | q33, q34, q37, tl6 |
| UPC, *Parsing Problems and Solutions*, bài 9 | toàn văn, có lời giải | FIRST/FOLLOW trên EBNF có `?` và `*` | q33 |
| Toronto CSC488, midterm 2013 có lời giải, bài 2; USF Test 1 (2024) bài 6 | toàn văn | Văn phạm nhập nhằng nên không LL(k); USF hỏi bảng LL(2) cho văn phạm thực ra nhập nhằng | q35 |
| METU CENG444, bài giảng 3b; RWTH Compiler Construction 2018/19, phiếu 3 bài 5 | toàn văn (METU: công thức là ảnh, đã xem) | LL(k) và strong LL(k): kiểm bằng `FIRST_k(α·FOLLOW_k(A))` có thể báo xung đột dù văn phạm vẫn LL(k) theo định nghĩa | q36 |
| Toronto CSC488, final 2010, bài 2 | đề, **không có lời giải** (404) | Xác định `k` khi phải nhìn qua ký hiệu không kết thúc sang phần đứng sau | tl5 |

**Đáp án của các nguồn không có lời giải** (Toronto 2010, 2015) lấy từ script: Toronto 2010 là LL(3) (theo định nghĩa; kiểm theo `FOLLOW_k` thì không qua với mọi `k`), Toronto 2015 là LL(2).

**Nguồn ngoài có chỗ sai (đã kiểm bằng script):** USF bài 6 yêu cầu "vẽ bảng LL(1) và LL(2)" cho `A → B A B A | ε`, `B → o`, ngụ ý văn phạm là LL(2). Thực ra văn phạm nhập nhằng (`o o o o` có 2 cây) nên không LL(k) với mọi `k`; bảng LL(2) vẫn có ô xung đột. Đây là ý của q35.

**Đã tải nhưng không dùng:** RWTH phiếu 3 bài 4 (văn phạm có luật `B → B`, slide Bài 7 tr.9 loại trừ chu trình); Stanford 2011 bài 4(ii) (văn phạm nhân tử trái được mà vẫn LL(1): chỉ xảy ra khi ký hiệu chung chỉ sinh `ε`, ví dụ không gọn). Không tìm thấy đề tiếng Việt nào có lời giải công khai.

**Văn phạm trong bộ câu này đều do Claude soạn theo dạng đề của nguồn**, không chép nguyên văn, không trùng văn phạm nào trong `web/data/ch07.js`, `web/data/ch08.js`. Mỗi câu ghi "theo dạng đề X" trong `explanation`.

## 1. Vì sao quiz hiện tại còn dễ (đối chiếu với các dạng đề trên)
Đã đọc nội dung câu thật trong `web/data/ch08.js` (q01–q30, tl1–tl4) và blueprint [ch07-nang-cao.md](ch07-nang-cao.md) (giáp ranh).

| Dạng đề ngoài | Bài 8 hiện có | Còn thiếu |
|---|---|---|
| Quan hệ giữa các bậc: `LL(1) ⊆ LL(2)`, một văn phạm không LL(1) vẫn có thể LL(2) (Stanford 2011) | q01: nhớ hình phân cấp tr.2 | Lập luận **vì sao** `LL(k) ⊆ LL(k+1)` từ định nghĩa tr.8 |
| Tập dự đoán `FIRST₂(α · FOLLOW₂(A))` cho từng sản xuất (Toronto 2015) | q16, q17: tính `FIRST₂`, `FOLLOW₂` riêng lẻ | Ghép hai tập, có xâu ngắn hơn 2 khi ký hiệu đứng gần cuối |
| FIRST/FOLLOW trên EBNF có `[ ]` và `{ }` (Wirth 4.2, UPC 9) | q14, q23: một lối rẽ trên sơ đồ | FOLLOW đi qua vòng lặp và nhánh tùy chọn của cả một bộ sơ đồ |
| Sơ đồ có vòng lặp vi phạm; sơ đồ cần nhìn trước vô hạn (Wirth 3–4) | q30(b): vòng lặp `groupst` **thỏa**; q23, q30(c): nhánh tùy chọn vi phạm | Vòng lặp vi phạm; vòng lặp mà quyết định thoát phụ thuộc phần đứng sau dài tùy ý; đường rỗng **trong** vòng lặp mà vẫn thỏa |
| Nhập nhằng ẩn trong văn phạm trông vô hại; đề nguồn còn tưởng là LL(2) (Toronto 2013, USF 6) | tl4(1): `AssignSt` gốc nhập nhằng (hai ký hiệu cùng sinh `id`) | Nhập nhằng do hai ký hiệu rỗng được đứng cạnh nhau; tăng `k` không cứu được |
| LL(k) theo định nghĩa khác kiểm theo `FOLLOW_k` khi `k ≥ 2` (METU, RWTH) | không có. q24, tl3: bậc `k` quyết định ngay ở các vế phải của `S` | Hiểu Định lý tr.11 chỉ phát biểu cho `k = 1`; `FOLLOW_k` gộp mọi ngữ cảnh nên có thể báo xung đột "giả" |
| Phép gán bội: cần nhìn trước bao nhiêu (Wirth 4.1) | q27: `a⁺b \| a⁺c` không LL(k); tl4: `AssignSt` LL(2) | Phần chung dài tùy ý là cấu trúc **lồng nhau** của ngôn ngữ thật; sửa bằng cách đổi cấu trúc chứ không chỉ nhân tử trái |
| Xác định `k` khi phải nhìn qua ký hiệu không kết thúc (Toronto 2010) | q24, tl3 | Hai vế phải của `X` khác nhau ngay ở `FIRST₂` nhưng vẫn cần `k = 3` vì phần đứng sau `X` |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Trang |
|---|---|---|---|
| MT1b | Giải thích từ định nghĩa tr.8 vì sao mọi văn phạm `LL(k)` là `LL(k+1)` và vì sao điều ngược lại sai | Hiểu | 2, 8 |
| MT2b | Tính `FIRST₂(α · FOLLOW₂(A))` cho từng sản xuất (**mở rộng ngoài slide**: slide chỉ dùng cho `k = 1`); tính FIRST/FOLLOW trên văn phạm viết bằng EBNF | Vận dụng | 4–7, 15 |
| MT6b | Kiểm hai điều kiện tr.15 trên sơ đồ có vòng lặp: vòng lặp vi phạm, đường rỗng trong vòng lặp, quyết định thoát vòng cần nhìn trước vô hạn | Phân tích | 15 |
| MT7b | Phân biệt "không LL(k) vì nhập nhằng" với "cần `k` lớn"; xác định `k` khi phải nhìn sang phần đứng sau một ký hiệu không kết thúc | Phân tích | 8 |
| MT7c | Nhận ra điều kiện theo `FOLLOW_k` chỉ là điều kiện đủ khi `k ≥ 2` (**mở rộng ngoài slide**); sửa văn phạm cần nhìn trước vô hạn bằng cách đổi cấu trúc | Đánh giá / Sáng tạo | 8, 11, 14–21 |

## 3. Phân bố
7 câu trắc nghiệm (q31–q37) + 2 tự luận (tl5, tl6). Dồn vào mức 3–4. Mức gán theo việc sinh viên phải làm.

| Mức | Số câu mới | Câu | Bài 8 sau bổ sung |
|---|---|---|---|
| 1 Nhớ | 0 | | 5 |
| 2 Hiểu | 1 | q31 | 11 |
| 3 Vận dụng | 4 | q32, q33, q34, q35 | 14 |
| 4 Vận dụng cao | 2 | q36, q37 | 7 |
| Tự luận | 2 | tl5, tl6 | 6 |

Tổng sau bổ sung: 37 câu trắc nghiệm + 6 tự luận.

| Loại câu | Số câu |
|---|---|
| multi | 2 (q31, q35) |
| table | 3 (q32, q33 `mode: set`; q34 `mode: text`) |
| scenario | 2 (q36, q37) |

**Văn phạm và chống lộ đáp án:** mỗi câu một văn phạm riêng, kể cả hai tự luận. q34 (sơ đồ D3) và q37 cùng **nguyên tắc** "quyết định phụ thuộc phần dài tùy ý" nhưng khác văn phạm, khác cách sửa; đáp án q34 không nằm trong đề q37 và ngược lại. q36 và tl5 cùng nói về ngữ cảnh sau một ký hiệu không kết thúc, nhưng q36 hỏi về cách kiểm (`FOLLOW₂` so với định nghĩa), tl5 hỏi bậc `k` và cách sửa; không câu nào ghi sẵn đáp án của câu kia.

## 4. Danh sách câu

**Mức 2 – Hiểu (1)**
| ID | MT | Loại | Ý tưởng (đủ đáp án và nhiễu) | Trang |
|---|---|---|---|---|
| q31 | 1b | multi | Theo dạng Stanford 2011 PS2 bài 2. Chọn các phát biểu **đúng** theo định nghĩa `LL(k)` tr.8. (a) ✓ Mọi văn phạm `LL(1)` đều là `LL(2)` (nếu `FIRST₂(Z₁) = FIRST₂(Z₂)` thì hai ký hiệu đầu trùng nhau, nên `FIRST₁(Z₁) = FIRST₁(Z₂)`, và `LL(1)` đã cho `β₁ = β₂`). (b) ✗ Có văn phạm `LL(2)` mà không `LL(3)` (cùng lập luận: `LL(k) ⊆ LL(k+1)`; nhìn thêm ký hiệu không làm mất thông tin). (c) ✓ `S → a A`, `A → b \| b c` là `LL(2)` nhưng không `LL(1)` (sau `a`, nhìn 1 ký hiệu chỉ thấy `b`; nhìn 2 thấy xâu `b` kết thúc hoặc `bc`). (d) ✗ Nếu ở mọi tập sản xuất, `FIRST₂` của các vế phải rời nhau từng đôi thì `G` là `LL(2)` (phản ví dụ `S → X a a`, `X → a \| ε`: `FIRST₂(a) = {a}` rời `FIRST₂(ε) = {ε}`, nhưng trong dạng câu `X a a` hai sản xuất đều cho `aa`; `G` là `LL(3)`; phải xét cả phần đứng sau `X`). Chấm `partial` | 2, 8 |

**Mức 3 – Vận dụng (4)**
| ID | MT | Loại | Ý tưởng | Trang |
|---|---|---|---|---|
| q32 | 2b | table (`mode: set`) | Theo dạng Toronto 2015 bài 1. `S → a B b c \| c C a`, `B → b \| ε`, `C → a C \| ε`. Đề định nghĩa: tập dự đoán `LA₂(A → α) = FIRST₂(α · FOLLOW₂(A))`, phép `·` ghép từng cặp xâu rồi giữ tối đa 2 ký hiệu đầu (**mở rộng ngoài slide**, ghi trong đề). Đề ghi rõ quy ước tr.7: không dùng `$`; nếu phần đứng sau chỉ còn 1 ký hiệu tới cuối xâu thì ghi xâu 1 ký hiệu đó. Điền 6 ô: `FOLLOW₂(B) = {bc}`; `LA₂(B → b) = {bb}`; `LA₂(B → ε) = {bc}`; `FOLLOW₂(C) = {a}`; `LA₂(C → aC) = {aa}`; `LA₂(C → ε) = {a}`. Bẫy: `LA₂(B → b) = {b}` (quên ghép FOLLOW); `FOLLOW₂(C)` để rỗng hoặc ghi `{aε}`, `{a$}` (không biết xâu ngắn hơn 2 khi `a` đứng cuối, tr.7); `LA₂(C → ε) = {ε}`; `FOLLOW₂(B) = {b}` (nhầm `FOLLOW₁`). `explanation`: cả `B` và `C` vi phạm đk 2 của Định lý `LL(1)` (`b ∈ FOLLOW₁(B)`, `a ∈ FOLLOW₁(C)`), nhưng các cặp `LA₂` rời nhau nên `G` là `LL(2)` | 4–7, 11 |
| q33 | 2b | table (`mode: set`) | Theo dạng Wirth bài 4.2 và UPC bài 9. Văn phạm EBNF (đề giải thích: `[x]` = có hoặc không có `x`, ứng với nhánh có đường rỗng; `{x}` = lặp `x` 0 hay nhiều lần, ứng với vòng lặp trên sơ đồ tr.15): `S = begin L end`, `L = [ T { . T } ]` (dấu chấm `.` là ký hiệu kết thúc phân cách lệnh), `T = id [ ( E ) ] \| if E then T`, `E = id { + id }`. Điền 4 ô: `FIRST(L) = {id, if, ε}`; `FOLLOW(L) = {end}`; `FOLLOW(T) = {., end}`; `FOLLOW(E) = {), then}`. Bẫy: `FIRST(L)` thiếu `ε` (quên `[ ]` rỗng được); `FOLLOW(T) = {.}` (quên ra khỏi vòng lặp rồi tới `end`); `FOLLOW(E)` thêm `+` (dấu `+` nằm trong vòng lặp **của chính** `E`, không đứng sau `E`); `FOLLOW(T)` thêm `then` hoặc `)` | 6–7, 15 |
| q34 | 6b | table (`mode: text`) | Theo dạng Wirth mục 3–4. Bốn sơ đồ (vẽ ASCII như ch08 mục 9), điền mã `LL1` (thỏa hai điều kiện tr.15), `LL2` (không `LL(1)` nhưng nhìn 2 ký hiệu là đủ), `KLLK` (không `LL(k)` với mọi `k`). D1 `Call = f ( [ E { , E } ] )`, `E = id \| num` → `LL1`. D2 `Proto = f ( id { , id } [ , ... ] )` (tham số biến đổi như C) → `LL2`: ở điểm rẽ sau `id`, nhánh vào vòng bắt đầu bằng `,` và đường ra khỏi vòng cũng gặp `,` của nhánh tùy chọn (vi phạm đk 2); `, id` khác `, ...`. D3 `Call = f ( { It , } It )`, `It = id \| ( It )` → `KLLK`: muốn biết `It` sắp đọc có thuộc vòng lặp không phải thấy dấu `,` **sau** nó, mà `It` dài tùy ý `( ( … id … ) )`. D4 `Blk = begin { St ; } end`, `St = id \| (rỗng)` → `LL1` dù có đường rỗng trong vòng: vào vòng khi gặp `id` hoặc `;`, ra khi gặp `end`; trong `St`, `FOLLOW = {;}` rời `{id}`. Bẫy: D4 → `LL2`/`KLLK` (thấy đường rỗng là sợ); D2 → `LL1` (chỉ xem lối rẽ ở đầu vòng); D3 → `LL2` (tưởng chỉ cần thấy `It ,`) | 15–21 |
| q35 | 7b | multi | Theo dạng Toronto 2013 bài 2 và USF bài 6. `G`: `S → A A`, `A → a A \| ε`. Chọn các phát biểu đúng. (a) ✓ `G` nhập nhằng (xâu `a` có 2 cây: `a` thuộc `A` thứ nhất hoặc thứ hai). (b) ✓ `G` không `LL(k)` với mọi `k`. (c) ✗ `G` không đệ quy trái và không có hai vế phải chung tiền tố nên `G` là `LL(1)` (chiều đảo của tr.8). (d) ✗ Mọi xâu khác rỗng của `L(G)` đều có đúng hai cây (xâu `aa` có 3 cây: `aa` cho `A` thứ nhất, chia `a`/`a`, hoặc `aa` cho `A` thứ hai; xâu `aⁿ` có `n + 1` cây). (e) ✓ `L(G)` là ngôn ngữ `LL(1)`: `L(G) = a*`, viết bằng `S → a S \| ε`. Mẹo "chọn mọi câu nói không LL" bị (e) phá; mẹo "chọn câu có LL(1)" bị (c) phá. Chấm `partial` | 3, 8 |

**Mức 4 – Vận dụng cao (2)**
| ID | MT | Loại | Ý tưởng | Trang |
|---|---|---|---|---|
| q36 | 2b, 7c | scenario | Theo dạng METU 3b và RWTH phiếu 3 bài 5 (**mở rộng ngoài slide**). `S → p A q r \| q A r q`, `A → q \| ε`. (a) `FOLLOW₂(A)` = ✓ `{qr, rq}`; nhiễu `{qr}` (chỉ xét luật đầu), `{q, r}` (nhầm `FOLLOW₁`), `{qr, rq, ε}`. (b) Một bạn "tổng quát hóa" Định lý tr.11 lên `k = 2` (thay `FIRST₁`, `FOLLOW₁` bằng `FIRST₂(α · FOLLOW₂(A))`). Kết quả kiểm ở `A`? Phương án chỉ ghi kết luận, không ghi các tập (để không lộ (a)): ✓ hai tập `LA₂` giao nhau tại `qr`, bạn ấy kết luận "không `LL(2)`"; nhiễu: rời nhau; giao tại `q`; giao tại `rq`. (Lời giải: `LA₂(A → q) = {qq, qr}`, `LA₂(A → ε) = {qr, rq}`.) (c) Theo **định nghĩa** tr.8, xét hai dạng câu trái `p A q r` và `q A r q`. Kết luận? ✓ `G` là `LL(2)`: trong `p A q r`, hai sản xuất của `A` cho `qq` và `qr`; trong `q A r q` cho `qr` và `rq`; mỗi dạng câu đều phân biệt được. Nhiễu: không `LL(2)` vì (b) có giao; `LL(1)` (sai: `q ∈ FIRST₁(q) ∩ FOLLOW₁(A)`); không `LL(k)` với mọi `k`. (d) Văn phạm nào cùng ngôn ngữ với `G` và ở mọi tập sản xuất các `LA₂` rời nhau? ✓ Tách `A` thành hai ký hiệu: `S → p A q r \| q B r q`, `A → q \| ε`, `B → q \| ε` (dạng của Toronto 2015). Nhiễu: xóa `A → ε` (đổi ngôn ngữ); nhân tử trái `S` (hai vế phải của `S` không chung tiền tố); thêm `S' → S $` (giao vẫn còn). Nhận xét "Định lý tr.11 chỉ cho `k = 1`; với `k ≥ 2` điều kiện theo `FOLLOW_k` chỉ là điều kiện đủ (strong `LL(k)`), vì `FOLLOW₂(A)` gộp phần đứng sau `A` của mọi dạng câu" đưa vào `explanation` và thẻ K4 (bản 3, N1) | 4–8, 11 |
| q37 | 6b, 7c | scenario | Theo dạng Wirth bài 4.1 (phép gán bội của Algol 60; KPL không có lệnh này, ghi rõ trong đề). `As → Ls Ex`, `Ls → Lf \| Ls Lf`, `Lf → V :=`, `V → id \| id [ Ex ]`, `Ex → T X`, `X → + T X \| ε`, `T → V \| num` (vd `x := a[i] := y + 1`). (a) Lý do đầu tiên `G` không `LL(1)`? ✓ `Ls` đệ quy trái trực tiếp; nhiễu: `Ex` đệ quy trái; `V` nhập nhằng; không có lý do, `G` là `LL(1)`. (b) Sau khi khử đệ quy trái (`As → Lf M`, `M → Lf M \| Ex`), `G` là `LL(k)` với `k` nhỏ nhất bằng bao nhiêu? ✓ không `LL(k)` với mọi `k`: tại `M`, cả `Lf` và `Ex` đều có thể bắt đầu bằng `V`, và `V` dài tùy ý (`a[a[a[…]]]`); chỉ khi đọc hết `V` mới thấy `:=` hay không. Nhiễu: `LL(2)` (nghĩ `id :=` khác `id +`); `LL(3)`; `LL(1)` sau khi khử đệ quy trái. (c) Văn phạm nào cùng ngôn ngữ và `LL(1)`? ✓ `As → V := R`, `R → V Tl \| num X`, `Tl → := R \| X`, `V → id I`, `I → [ Ex ] \| ε` (đọc hết `V` trước, rồi mới quyết định là vế trái hay đầu biểu thức). Nhiễu: chỉ nhân tử `id` trong `V` (`Lf → id I :=`, `T → id I \| num`), vẫn không `LL(k)`; `R → V Tl \| Ex` (`Ex` cũng bắt đầu bằng `V`, vẫn không `LL(k)`); `R → V Tl \| num` (là `LL(1)` nhưng **đổi ngôn ngữ**: mất `x := 1 + y`, vì sau `num` không còn `X`). (d) Liên hệ code KPL: ✓ đây là cùng ý với `compileAssignSt`/`compileFactor` (đọc phần chung trước, rồi mới `switch` theo token kế tiếp); nhiễu: dùng quay lui; giao cho pha ngữ nghĩa | 8, 14–21 |

### Tự luận
| ID | Đề | Các bước của lời giải (đã kiểm bằng script) |
|---|---|---|
| tl5 | Theo dạng Toronto 2010 bài 2. `S → a X \| X c`, `X → b \| b c`. (1) Chứng minh `G` không `LL(1)`. (2) Bạn A viết: "`FIRST₂(b) = {b}` khác `FIRST₂(bc) = {bc}` nên `G` là `LL(2)`." Chỉ ra chỗ sai bằng một cặp suy dẫn trái theo định nghĩa tr.8. (3) Chứng minh `G` là `LL(3)`. (4) Viết văn phạm `LL(1)` cùng ngôn ngữ và kiểm bằng Định lý tr.11 | (1) Ở `X`: `FIRST₁(b) = FIRST₁(bc) = {b}`. (2) `S ⇒ X c ⇒ b c` và `S ⇒ X c ⇒ b c c`: `x = ε`, `Z₁ = bc`, `Z₂ = bcc`, `FIRST₂(Z₁) = FIRST₂(Z₂) = {bc}` mà `β₁ = b ≠ β₂ = bc` → không `LL(2)`. Bạn A chỉ nhìn vế phải của `X`, quên phần `c` đứng sau `X`. (3) Ở `S`: `a` khác `b`. Ở `X` có hai ngữ cảnh: sau `a` và ở cuối (`b` / `bc` khác nhau khi `k ≥ 2`), trước `c` (`bc` / `bcc` khác nhau khi `k = 3`) → `LL(3)`. (4) `L(G) = {ab, abc, bc, bcc}`; `S → a b T \| b c T`, `T → c \| ε`; ở `T`: `FIRST₁(c) = {c}`, `FOLLOW₁(T) = {$}` |
| tl6 | Theo dạng Wirth mục 3–4 (danh sách cho phép dấu phân cách thừa ở cuối). Sơ đồ khai báo bản ghi: `Rec = record F { ; F } [ ; ] end`, `F = id : id` (vd `record x : t ; y : u ; end`). (1) Chỉ ra lối rẽ vi phạm và điều kiện nào ở tr.15. (2) Sơ đồ là `LL(k)` với `k` nhỏ nhất bằng bao nhiêu; vì sao. (3) Vẽ lại sơ đồ (hoặc viết EBNF/BNF) `LL(1)` cùng ngôn ngữ, kiểm lại hai điều kiện. (4) Hai bạn đề xuất `F { ; [ F ] }` và `{ F ; }`. Mỗi đề xuất sai ở đâu (chỉ một xâu cụ thể) | (1) Sau mỗi `F`, lối rẽ: vào vòng (bắt đầu bằng `;`) hoặc ra khỏi vòng; đường ra gặp ngay nhánh tùy chọn `[ ; ]` cũng bắt đầu bằng `;` → vi phạm đk 2 (`;` vừa là ký hiệu đầu của nhánh vào vòng vừa thuộc phần đi sau đường rỗng). (2) `k = 2`: sau `;` là `id` (vào vòng) hoặc `end` (nhánh tùy chọn). (3) `Fs = F [ ; [ Fs ] ]` (BNF: `Fs → F T`, `T → ; U \| ε`, `U → Fs \| ε`); kiểm: `FIRST(;) = {;}` rời `FOLLOW = {end}`; `FIRST(Fs) = {id}` rời `{end}`. (4) `F { ; [F] }` nhận `record x : t ; ; end` (hai dấu `;` liền); `{ F ; }` nhận `record end` và từ chối `record x : t end` (bắt buộc `;` cuối) |

**Thang điểm tl5 (10 điểm)**
| Ý | Điểm | Lời giải mẫu | Cũng chấp nhận | Sai hay gặp |
|---|---|---|---|---|
| (1) | 1,5 | Giao `FIRST₁` ở `X` là `{b}` | Nêu ô `M[X, b]` có hai sản xuất | Kết luận sai ở `S` (`a` và `X c` bắt đầu bằng `a`, `b`: rời nhau) |
| (2) | 3 | Cặp suy dẫn `S ⇒ Xc ⇒ bc`, `S ⇒ Xc ⇒ bcc` và chỉ rõ `x`, `Z₁`, `Z₂`, `β₁`, `β₂` | Viết bằng lời "trong ngữ cảnh `X c`, `FIRST₂(b c) = FIRST₂(b c c) = {bc}`" | Đồng ý với bạn A; dùng cặp `S ⇒ a X ⇒ a b` / `a b c` (cặp này phân biệt được ở `k = 2`, không chứng minh được gì) |
| (3) | 3 | Xét đủ hai ngữ cảnh của `X` và lối rẽ ở `S` | Dùng tập dự đoán theo từng ngữ cảnh `FIRST₃(α · ngữ cảnh)` | Kết luận "không `LL(k)` với mọi `k`" do dùng `FOLLOW₃(X) = {c, ε}` gộp hai ngữ cảnh (`{b, bc}` giao `{bc, bcc}` tại `bc` với mọi `k`); chỉ xét ngữ cảnh `a X` |
| (4) | 2,5 | `S → a b T \| b c T`, `T → c \| ε` và kiểm Định lý | Mọi văn phạm `LL(1)` sinh đúng 4 xâu (vd liệt kê `S → a b C \| b c C`, `C → c \| ε`; `S → a b T \| b c T` với `T` viết khác tên); chấm bằng cách kiểm 4 xâu và Định lý | Văn phạm thiếu `abc` hoặc `bcc`; viết `S → a X \| b c T` mà vẫn giữ `X → b \| b c` (còn xung đột) |

**Thang điểm tl6 (10 điểm)**
| Ý | Điểm | Lời giải mẫu | Cũng chấp nhận | Sai hay gặp |
|---|---|---|---|---|
| (1) | 2,5 | Lối rẽ sau `F` (đầu vòng lặp), vi phạm đk 2 | Gọi là "vi phạm đk 1" **nếu** giải thích đúng là hai đường cùng bắt đầu bằng `;` (sơ đồ coi đường ra khỏi vòng nối tiếp nhánh tùy chọn là một nhánh) | Chỉ lối rẽ của nhánh tùy chọn `[ ; ]` mà không nói vòng lặp; nói sơ đồ vi phạm vì "có đường rỗng" |
| (2) | 2 | `k = 2`, nêu `; id` và `; end` | | `k = 1` (chỉ xem `id` và `;` ở đầu vòng) |
| (3) sơ đồ | 2,5 | `Fs = F [ ; [ Fs ] ]` | Vòng lặp tương đương: sau `;` rẽ `F` (quay lại) hoặc ra (`end`), vẽ thành sơ đồ có `F` trong vòng; BNF `Fs → F T`, `T → ; U \| ε`, `U → Fs \| ε` | `F { ; [ F ] }` (xem ý 4) |
| (3) kiểm | 1 | Hai lối rẽ, hai giao rỗng | | Quên kiểm lối rẽ trong (`[ Fs ]`) |
| (4) | 2 | Hai xâu phản ví dụ như lời giải | Bất kỳ xâu nào đúng tính chất (vd `record x : t ; ; ; end`) | Nói `{ F ; }` "giống hệt" bản gốc |

## 5. Ngân hàng nhiễu mới (chưa có trong [ch08.md](ch08.md) mục 7)
| Chủ đề | Hiểu sai | Câu bắt |
|---|---|---|
| Phân cấp | Tăng `k` có thể làm mất tính `LL`; văn phạm không `LL(1)` thì không `LL(k)` | q31 |
| `FIRST₂ · FOLLOW₂` | Quên ghép `FOLLOW₂` vào tập dự đoán; viết `ε` hoặc `$` thay cho xâu ngắn hơn 2 | q32 |
| EBNF | Quên `[ ]` rỗng được; quên đường ra khỏi vòng lặp khi tính FOLLOW; đưa ký hiệu trong vòng lặp **của chính** ký hiệu vào FOLLOW của nó | q33 |
| Sơ đồ | Chỉ xét lối rẽ đầu vòng lặp, quên nhánh tùy chọn ngay sau vòng; thấy đường rỗng trong vòng lặp là kết luận vi phạm | q34, tl6 |
| Sơ đồ | Tưởng nhìn `k` ký hiệu luôn đủ khi phần cần vượt qua có cấu trúc lồng nhau | q34, q37 |
| Nhập nhằng | Tưởng tăng `k` thì hết xung đột của văn phạm nhập nhằng | q35 |
| LL(k), `k ≥ 2` | Dùng `FOLLOW_k` để kết luận "không `LL(k)`"; chỉ nhìn vế phải của `X` mà quên phần đứng sau `X` | q36, tl5 |
| Sửa văn phạm | Chỉ nhân tử phần chung nhìn thấy (`id`) khi phần chung thật là cả `V`; sửa danh sách bằng cách cho phần tử tùy chọn (đổi ngôn ngữ) | q37, tl6 |

## 6. Kiểm đáp án
Đã gộp vào [web/tools/check-ch08.js](../web/tools/check-ch08.js) (mục 5 "Đề nâng cao"; chạy `node web/tools/check-ch08.js`), kèm phần đối chiếu đáp án ghi trong `web/data/ch08.js` qua `Engine.normSet` như trên web. Thư viện có: `FIRST_k`, `FOLLOW_k` (cuối xâu là `ε` theo tr.7), tập dự đoán `LA_k`, kiểm **strong** `LL(k)` (theo `FOLLOW_k`), kiểm `LL(k)` **theo định nghĩa** (duyệt mọi cặp (ký hiệu, `FIRST_k` của phần đứng sau) đến được từ `S`), `k` nhỏ nhất, đếm cây, so ngôn ngữ. Chạy ngày 19/12/2026: **57/57 kiểm tra đúng**.

Trước khi dùng, script được thử trên đáp án đã biết của nguồn: METU (`LL(2)`, không strong `LL(2)`), Toronto 2015 (`LL(2)`), Toronto 2010 (`LL(3)`), USF 6 (nhập nhằng, không `LL(k)`), ch08 tl3 (`LL(3)`): đều khớp.

| Câu | Đã kiểm |
|---|---|
| q31 | (c) `LL(2)`, không `LL(1)`; (d) bản 2: `S → X a a`, `X → a \| ε` có `FIRST₂` vế phải rời nhau nhưng là `LL(3)`; (a), (b) trên 3 văn phạm: hễ `LL(k)` thì `LL(k+1)` (k = 1–4) |
| q32 | 6 ô; `G` là `LL(2)` (cả theo định nghĩa lẫn theo `FOLLOW₂`), không `LL(1)`; nhiễu `FOLLOW₁(B) = {b}`, `FOLLOW₁(C) = {a}` |
| q33 | Chuyển EBNF sang BNF (`L → T M \| ε`, `M → ; T M \| ε`, `P → ( E ) \| ε`, `N → + id N \| ε`); 4 ô; văn phạm `LL(1)` |
| q34 | D1 `k = 1`, D2 `k = 2`, D3 không `LL(k)` tới `k = 8`, D4 `k = 1` |
| q35 | `a` có 2 cây; (d) bản 2: `ε`, `a`, `aa` có 1, 2, 3 cây; không `LL(k)` tới `k = 8`; `L(G) = L(S → aS \| ε)` (xâu ≤ 10) |
| q36 | (a) `FOLLOW₂(A)`; (b) hai tập `LA₂` giao tại `qr`; (c) `LL(2)`, không `LL(1)`; (b) không strong `LL(2)`; (d) bản tách `A`, `B` qua được kiểm `FOLLOW₂`, cùng ngôn ngữ (xâu ≤ 6); xóa `A → ε` đổi ngôn ngữ |
| q37 | Khử đệ quy trái giữ ngôn ngữ (xâu ≤ 6 token) và không `LL(k)` tới `k = 7`; bản sửa `LL(1)`, cùng ngôn ngữ; hai cách sửa nhiễu vẫn không `LL(k)`; nhiễu `R → V Tl \| num` là `LL(1)` nhưng không sinh `id := num + id`; ba cặp xâu `x := a[…] := num` / `x := a[…] + num` chung tiền tố dài 5, 8, 11 token, mỗi xâu 1 cây |
| tl5 | `LL(3)`; xung đột `LL(2)` đúng tại `bc` trong ngữ cảnh `X c`; strong `LL(k)` không qua với mọi `k` (sai lầm hay gặp ở ý 3); bản sửa `LL(1)`, cùng 4 xâu |
| tl6 | Sơ đồ gốc `LL(2)`; bản sửa `LL(1)`, cùng ngôn ngữ (xâu ≤ 9); `F {; [F]}` nhận `;;`; `{F ;}` nhận bản ghi rỗng và từ chối `record x : t end` |

**Giới hạn:** "không `LL(k)` với mọi `k`" chỉ kiểm tới `k = 7` hoặc `8`; lời giải nêu lập luận tổng quát (xâu `aᵏ` có hai cách chia ở q35; phần `V`, `It` dài tùy ý ở q37, q34). "Cùng ngôn ngữ" kiểm bằng mọi xâu tới độ dài ghi ở từng dòng. Phát biểu tổng quát của q31(a) và q36(d) là định lý, không kiểm bằng script; `explanation` nêu lập luận.

## 7. Cách hiển thị
- Giữ quy ước [ch08.md](ch08.md) mục 9: viết `FIRST₂`, `FOLLOW₂`; trong ô `mode: set` mỗi phần tử là một xâu liền (`bc`, `qr`), `ε` hoặc `eps` cho xâu rỗng; sơ đồ cú pháp vẽ ASCII.
- Ký hiệu mới: `LA₂(A → α)` (tập dự đoán) ở q32, q36; đề định nghĩa lại mỗi lần dùng.
- EBNF ở q33, q34, tl6: đề giải thích `[x]`, `{x}` và nói rõ tương ứng với sơ đồ tr.15. Dấu `;` trong q33 là ký hiệu kết thúc; ô `mode: set` tách theo dấu phẩy và khoảng trắng nên gõ `;, end` được (sẽ thử trên web khi viết nội dung).
- q34: mã `LL1`, `LL2`, `KLLK`, ghi nghĩa trong đề.
- Thẻ `tags` mới: `strong-llk` (q36), `ebnf` (q33), `nhin-truoc-vo-han` (q34, q37). Dùng lại: `ll-k`, `ll2`, `first-k`, `follow-k`, `so-do-cu-phap`, `nhap-nhang`, `nhan-tu-trai`, `dinh-nghia-llk`.
- Thêm vào thẻ K4 một hộp "Lỗi hay nhầm": Định lý tr.11 chỉ cho `k = 1`; với `k ≥ 2` không thay nguyên văn `FIRST₁`, `FOLLOW₁` bằng `FIRST_k`, `FOLLOW_k` được.

## 8. Quyết định đã chốt (19/12/2026)
Bạn duyệt theo đúng các đề xuất (lời duyệt: "Thực hiện bản thiết kế đó đi", sau khi xem mục 10 bản 2):
1. **q32, q36** giữ, ghi nhãn "mở rộng ngoài slide" trong `explanation`.
2. **EBNF có chú thích** ở q33, q34, tl6.
3. **q37** giữ phép gán bội (đề ghi rõ là Algol 60, KPL không có).
4. q31, q35 chấm `partial`.
5. **N1:** sửa theo đề xuất: bỏ ý (d) cũ của q36, ý (e) thành (d) với lời hỏi mới; nhận xét chuyển vào `explanation` và thẻ K4.
6. **File nguồn:** commit `refs/ch08-nang-cao/` (8 PDF và `README.md`) thành commit riêng.

## 9. Lịch sử sửa
| Bản | Ngày | Nội dung |
|---|---|---|
| 1 | 19/12/2026 | Bản đầu: 7 câu trắc nghiệm, 2 tự luận; đối chiếu nguồn R53–R66; script 55/55 |
| 2 | 19/12/2026 | Rà soát lần 1 (mục 10). Claude tự sửa (chỉ đổi phương án nhiễu, lời văn; không đổi văn phạm, đáp án đúng): q31(d), q35(d) thay nhiễu (V1, V2); q32 ghi quy ước `$` trong đề (N2); q36(b) phương án chỉ ghi kết luận (một phần của N1). Chạy lại script: 57/57. N1 phần còn lại chờ bạn |
| 3 | 19/12/2026 | Bạn duyệt. Áp N1 (q36 còn 4 ý). L3: thấy `Engine.normSet` tách phần tử theo cả `;` nên ô `{;, end}` sẽ chấm sai; đổi ký hiệu phân cách của q33 từ `;` thành `.` (chỉ đổi tên ký hiệu, cùng cấu trúc, script chạy lại). Trạng thái ĐÃ DUYỆT |

## 10. Kết quả rà soát (bản 2)
Theo mục "Rà soát đề…" của [AGENTS.md](../AGENTS.md). Đã đọc: blueprint này, [ch08.md](ch08.md), [ch08-coverage.md](ch08-coverage.md), [ch07-nang-cao.md](ch07-nang-cao.md) và **nội dung câu thật** trong `web/data/ch08.js` (q01–q30, tl1–tl4). Đã chạy `coverage-audit` (R53–R66) và `assessment-validity-checker`. Đã đọc `web/js/renderers.js`: câu `scenario` hiện **mọi ý cùng lúc**, nên lộ đáp án giữa các ý của cùng một câu là lỗi thật.

Bộ câu đo: phán đoán bậc `k` và điều kiện `LL` trên văn phạm, sơ đồ lạ; mọi câu phải tính hoặc lập luận, không câu nào trả lời được bằng nhớ slide. Nguy cơ lệch cấu trúc (đo thứ khác): đọc ký hiệu EBNF ở q33, q34, tl6 (đã giải thích trong đề); q32, q36 có phần ngoài slide (mục 8).

### Nặng
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| N1 | q36 | **Lộ đáp án giữa các ý.** Các ý hiện cùng lúc. (1) Bản 1 ý (b) ghi `LA₂(A → ε) = {qr, rq}` = đáp án (a). (2) Phương án đúng của (d) ("điều kiện theo `FOLLOW_k` chỉ là điều kiện đủ") cho biết ngay `G` qua được định nghĩa dù trượt phép kiểm (b), tức đáp án (c) | (1) **Đã sửa**: phương án (b) chỉ ghi kết luận. (2) **Đề xuất** (đã chạy script, không cần kiểm mới): bỏ ý (d), đưa nhận xét "Định lý tr.11 chỉ cho `k = 1`; `FOLLOW₂` gộp ngữ cảnh" vào `explanation` và thẻ K4; ý (e) thành (d), đổi lời hỏi thành "Văn phạm nào cùng ngôn ngữ với `G` và ở mọi tập sản xuất các `LA₂` rời nhau?" (không nói phép kiểm (b) trượt). Phương án khác: giữ (d) nhưng tách q36 thành hai câu | **Đã sửa** (bản 3, bạn duyệt) |
| N2 | q32 | **Đáp án có thể mơ hồ:** `FOLLOW₂(C)` và `LA₂(C → ε)` có sinh viên quen Bài 7 sẽ ghi `{a$}` | Đề ghi quy ước tr.7 (không dùng `$`, xâu ngắn hơn 2 ở cuối giữ nguyên); `explanation` nhắc khác biệt với Bài 7 | **Đã sửa** (lời văn) |

Không thấy **trùng câu cũ**: mọi văn phạm khác văn phạm của q01–q30, tl1–tl4 (đã so cả văn phạm trong phương án). q31(c) khác ch8-q08 (`S → ab \| ac`); q35 khác tl4 (nhập nhằng do hai ký hiệu cùng sinh `id`).

### Vừa
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| V1 | q31 | **Đoán bừa dễ đúng.** Bản 1: (b), (d) đều là phát biểu "phủ định", (a), (c) "khẳng định"; mẹo "chọn câu khẳng định" làm đúng hết. Ngoài ra (c) chính là phản ví dụ của (d) trong cùng câu | (d) thay bằng phát biểu khẳng định nhưng sai: "`FIRST₂` của các vế phải rời nhau ⇒ `LL(2)`" (phản ví dụ `S → X a a`, `X → a \| ε` là `LL(3)`, đã chạy script) | **Đã sửa** (phương án nhiễu) |
| V2 | q35 | **Đoán bừa:** bản 1 (b) "không `LL(k)` với mọi `k`" và (d) "`k = 2` thì hết xung đột" trái ngược nhau, biết (b) là suy ra (d) | (d) thay bằng "mọi xâu khác rỗng có đúng hai cây" (sai: `aa` có 3 cây, đã chạy script); độc lập với (b) | **Đã sửa** (phương án nhiễu) |
| V3 | q32, q36 | **Nội dung ngoài slide ở mức 3–4** (`LA₂`, strong `LL(k)`) | Mức đã đúng (không xếp mức 1–2); ghi nhãn "mở rộng ngoài slide" | Bạn duyệt giữ (mục 8.1) |

### Nhẹ
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| L1 | q37(d) | Nhiễu "giao cho pha ngữ nghĩa" là đáp án **đúng** của ch8-q28(d) (`Factor`); sinh viên dễ lẫn | `why` ghi rõ: ở đây cả hai nhánh (`Lf`, `Ex`) phân biệt được bằng cú pháp (có `:=` hay không), không cần biết loại định danh | Sẽ viết khi làm nội dung |
| L2 | q34 D4, ch8-q12 | Cùng ý "đường rỗng có `FOLLOW` rời nhau thì vẫn thỏa", khác hình thức (sơ đồ vòng lặp so với BNF KPL) | Giữ; D4 là bước chuyển từ BNF sang sơ đồ | Giữ |
| L3 | q33, q34 | Ô `mode: set` có ký hiệu `;`, `)`, `...` | `normSet` tách theo `;` nên đổi ký hiệu phân cách q33 thành `.` | **Đã sửa** (bản 3) |

### Các mục khác của danh sách kiểm
- **Mức Bloom:** không câu ngoài slide nào ở mức 1–2. q31 (mức 2) chỉ dùng định nghĩa tr.8.
- **Thiếu chi tiết:** không có cloze; scenario q36, q37 có đủ phương án và nhiễu từng ý; table có đủ đáp án từng ô.
- **Tự luận:** tl5, tl6 có điểm từng ý, lời giải mẫu, cột "Cũng chấp nhận", sai hay gặp kèm kết quả sai cụ thể.
- **Chấm điểm:** q31, q35 (multi) đề xuất `partial` (mục 8.4).
- **Độ tin cậy chấm:** câu trắc nghiệm chấm máy; tự luận có thang điểm. tl6 ý (1) cho phép gọi "đk 1" nếu giải thích đúng, vì cách đọc tr.15 cho vòng lặp có hai cách.
