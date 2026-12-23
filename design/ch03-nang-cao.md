# Blueprint bổ sung Bài 3 – Câu khó theo dạng đề Lund EDAN65

Trạng thái: **ĐÃ DUYỆT** (17/12/2026, bản sửa 5). Nội dung đã viết vào `web/data/ch03.js` (q35–q53, tl6, tl7, thẻ K8); script kiểm ở `web/tools/check-ch03.js`. Bản 5 sửa ba chỗ lộ đáp án phát hiện khi viết nội dung, xem mục 9.
Bổ sung cho [ch03.md](ch03.md) (đã duyệt, 34 câu + 5 tự luận). Lý do: bạn thấy quiz Bài 3 còn dễ.

---

## 0. Nguồn và mức độ tin cậy
Đề gốc: EDAN65 Compilers, Lund University, các năm 2021, 2022, 2023 và lời giải 2025.

**Không đọc được toàn văn đề.** Máy chủ `fileadmin.cs.lth.se` từ chối mọi kết nối, cả từ máy này lẫn từ trình duyệt của bạn (17/12/2026). Wayback Machine không lưu bản nào. Những gì xác nhận được chỉ là **đoạn trích từ kết quả tìm kiếm**:

| Xác nhận từ đoạn trích | Dùng cho |
|---|---|
| Đề 2025, mục 2: văn phạm biểu thức có `+`, `**`, ngoặc và `ID`; yêu cầu tìm một câu có hai cây suy dẫn | q40, q44, q39 |
| Đề 2024, mục 2(a): chứng minh văn phạm nhập nhằng bằng một câu có hai cây | q46, tl6, tl7 |
| Bài giảng L04 (2025): khử đệ quy trái và tiền tố chung; sau khi viết lại, cây suy dẫn khác cây mong muốn ban đầu nên phải dựng AST riêng; ví dụ if-else treo có hai cây | q49, q48, tl7 |

Các câu còn lại (q35–q38, q41–q43, q45, q47, q50) và **cả hai tự luận** (tl6, tl7 đã đổi văn phạm, xem mục 9) là **dạng bài thường gặp trong đề chương trình dịch, do Claude soạn**, không chép từ đề EDAN65. Khi viết nội dung sẽ ghi rõ điều này trong `explanation`.

**Nguồn thứ hai (đọc được toàn văn):** `refs/Oslo INF5110/examcollection-older.pdf`. Dạng R16 trong [nguon-ngoai-coverage.md](nguon-ngoai-coverage.md) ("ngôn ngữ của văn phạm có chính quy không; nếu có thì viết biểu thức chính quy") lặp lại ở Oslo 2005, 2006, 2011 #10c, 2012 #14c, 2013 #16a. q51–q53 **theo dạng đề này**, còn văn phạm **do Claude soạn**, không chép từ đề Oslo.

Hai dạng bạn nhắc tới không thuộc Bài 3. Câu **DFA tối thiểu** dành cho Bài 5 (Bộ phân tích từ vựng); bài **attribute grammar** dành cho Bài 10 (Phân tích ngữ nghĩa). Khi có được đề sẽ làm riêng cho hai bài đó.

## 1. Vì sao quiz hiện tại còn dễ (đối chiếu với dạng đề EDAN65)
| Dạng đề EDAN65 | Bài 3 hiện có | Thiếu |
|---|---|---|
| Văn phạm có toán tử **kết hợp phải** (`**`) | q34 chỉ có kết hợp trái (`-`, `/`) | Phân biệt đệ quy trái ↔ kết hợp trái, đệ quy phải ↔ kết hợp phải |
| Tìm câu **ngắn nhất** có hai cây, trên văn phạm mới | q24, tl5 (văn phạm một ký hiệu `a`) | Văn phạm nhiều toán tử; văn phạm mà nhập nhằng không lộ ngay |
| Tự **thiết kế** văn phạm cho một ngôn ngữ cho trước | không có | Danh sách có dấu phân cách, ngôn ngữ aⁿbᵐ |
| Hai văn phạm cùng ngôn ngữ, một nhập nhằng, một không | không có | "Nhập nhằng là tính chất của văn phạm" |
| if-else treo | không có | Cả nhận biết lẫn sửa |
| Khử đệ quy trái làm **đổi hình dạng cây** | q24 (chỉ nói về nhập nhằng) | Hậu quả với tính kết hợp, với giá trị tính được |
| Đếm số cây | không có | Đếm có hệ thống (5 cây cho 4 toán hạng) |
| Ngôn ngữ của văn phạm có chính quy không, viết biểu thức chính quy (Oslo, dạng R16) | q03, q04, q26 chỉ nhớ 4 lớp Chomsky | Nhận ra văn phạm phi ngữ cảnh vẫn có thể sinh ngôn ngữ chính quy; phá mẹo "có đệ quy trái/giữa thì không chính quy"; giải thích trực giác "phải đếm" |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Trang |
|---|---|---|---|
| MT6b | Liên hệ dạng đệ quy của luật với **tính kết hợp** của toán tử; thiết kế văn phạm có cả toán tử kết hợp trái và kết hợp phải | Phân tích / Sáng tạo | 21–22 (mở rộng) |
| MT6c | Tìm xâu ngắn nhất có hai cây; đếm số cây; chứng minh một văn phạm không nhập nhằng bằng cách chỉ ra cấu trúc duy nhất | Phân tích | 20 |
| MT9 | Thiết kế văn phạm cho một ngôn ngữ mô tả bằng lời; tìm phản ví dụ cho văn phạm sai | Sáng tạo / Đánh giá | 12–14 (mở rộng) |
| MT8b | Đánh giá hậu quả của khử đệ quy trái (giữ ngôn ngữ, không giữ cây, không khử nhập nhằng); nhận ra đệ quy trái ẩn qua ký hiệu rỗng được | Đánh giá | 22–25 |

| MT10 | Xác định ngôn ngữ của một văn phạm có chính quy không: nếu có thì viết biểu thức chính quy (ký hiệu của Bài 5: `+` là phép hợp); nếu không thì giải thích bằng trực giác "ôtômat hữu hạn không đếm được số không bị chặn" (không đòi bổ đề bơm) | Phân tích | 7–9 (biên; biểu thức chính quy học ở Bài 5 tr.33–34) |

MT6b và MT9 **vượt nội dung slide** (slide không nói "kết hợp trái/phải" và không có bài thiết kế văn phạm). Xem mục 8.

## 3. Phân bố
19 câu trắc nghiệm (q35–q53) + 2 tự luận (tl6, tl7). Dồn vào mức 3–4 theo yêu cầu, vẫn đủ 4 mức. Mức của mỗi câu được gán theo **việc sinh viên phải làm**, không theo độ quen của văn phạm. Câu dạy nội dung ngoài slide không xếp ở mức 1–2.

| Mức | Số câu mới | Câu | Bài 3 sau bổ sung |
|---|---|---|---|
| 1 Nhớ | 1 | q35 | 9 |
| 2 Hiểu | 4 | q36, q38, q39, q40 | 16 |
| 3 Vận dụng | 9 | q37, q41–q45, q51–q53 | 18 + tự luận |
| 4 Vận dụng cao | 5 scenario + 2 tự luận | q46–q50, tl6, tl7 | 10 + 7 tự luận |

Tất cả câu mới dùng văn phạm **không có trong slide và không trùng câu đã có** trong [ch03.md](ch03.md), kể cả câu mức 1–2.

**Chống lộ đáp án giữa các câu:** văn phạm `E → E + E | E ** E | ( E ) | ID` chỉ dùng cho q40, q44. q39 dùng văn phạm phép gán riêng, q45 dùng hai toán tử `&`, `#` riêng, để không câu nào hiện sẵn đáp án của q44 (bản 5). Hai tự luận dùng văn phạm riêng (tl6: ba toán tử `-`, `*`, `^`; tl7: if-else **có thêm while**), nên đáp án trắc nghiệm không chép sang tự luận được, chỉ chuyển được nguyên tắc.

## 4. Danh sách câu dự kiến

**Mức 1 – Nhớ (1)**
| ID | MT | Loại | Ý tưởng | Trang |
|---|---|---|---|---|
| q35 | 6b | single | Luật nào **đệ quy trái trực tiếp**? ✓ `A → A b c`. Nhiễu: `A → b A c` (đệ quy giữa), `A → b c A` (đệ quy phải), `A → B A` (có đệ quy nhưng ký hiệu đầu là `B`) | 22 |

**Mức 2 – Hiểu (4)**
| ID | MT | Loại | Ý tưởng | Trang |
|---|---|---|---|---|
| q36 | 8b | multi | Chọn phát biểu đúng: khử đệ quy trái giữ ngôn ngữ ✓; hai văn phạm cùng ngôn ngữ có thể một nhập nhằng một không ✓; khử đệ quy trái giữ nguyên cây ✗; không đệ quy trái thì không nhập nhằng ✗; nhập nhằng là tính chất của ngôn ngữ ✗ | 20–25 |
| q38 | 6c | multi | `S → ABC`, `A → a`, `B → b`, `C → c`, xâu `abc`: có **6** suy dẫn ✓, **1** suy dẫn trái ✓, **1** cây ✓, "6 suy dẫn nên nhập nhằng" ✗ | 16–20 |
| q39 | 6b | single | Văn phạm phép gán `A → id = A \| E`, `E → E + id \| id`, xâu `id = id = id + id`: cây duy nhất nhóm thành `id = ( id = ( id + id ) )`. Nhiễu: `( id = id ) = ( id + id )` (cần đệ quy trái); `id = ( ( id = id ) + id )` (E không chứa `=`); "có hai cây" | 18–21 |
| q40 | 6c | multi | `E → E + E \| E ** E \| ( E ) \| ID`: xâu nào có hai cây? `ID + ID + ID` ✓, `ID ** ID + ID` ✓, `( ID + ID ** ID )` ✓ (nhập nhằng nằm **trong** ngoặc), `( ID + ID ) + ID` ✗, `ID + ID` ✗ | 20 |

**Mức 3 – Vận dụng (6)**
| ID | MT | Loại | Ý tưởng | Trang |
|---|---|---|---|---|
| q37 | 6b | table | Mỗi luật quy định toán tử kết hợp trái (`T`), phải (`P`) hay **không quyết định** tính kết hợp (`K`): `E → E - T` (T), `T → F ** T` (P), `C → B -> C` (P, kiểu hàm `int -> int -> int`), `F → ( E )` (K, đệ quy giữa), `T → T / F` (T). Ba mã nên đoán bừa khó đúng hơn hai mã | 21–22 (mở rộng) |
| q41 | 9 | multi | Ngôn ngữ danh sách tham số `( )`, `( a )`, `( a , a , a )`, không có dấu phẩy thừa. Chọn văn phạm sinh **đúng** ngôn ngữ: ✓ `P → ( ) \| ( L )`, `L → a \| L , a`; ✓ `P → ( L )`, `L → ε \| M`, `M → a \| M , a`; ✓ `P → ( L )`, `L → ε \| a M`, `M → ε \| , a M`; ✗ `L → ε \| a \| L , a` (sinh `( , a )`); ✗ `L → ε \| a L \| , a L` (sinh `( a a )`); ✗ `L → ε \| a , L` (sinh `( a , )`, không sinh `( a )`) | 12–14 |
| q42 | 6c | single | `E → E + E \| ID`: xâu `ID + ID + ID + ID` có bao nhiêu cây? **5** (nhiễu 2, 3, 4, 6). Lời giải liệt kê 5 cách nhóm; nói thêm 5 toán hạng có 14 cây | 18–20 |
| q43 | 9 | single | `S → aSb \| aS \| ε` sinh ngôn ngữ nào? **{aⁿbᵐ \| n ≥ m ≥ 0}** (nhiễu aⁿbⁿ; a\*b\*; m ≥ n) | 14 |
| q44 | 6b | single | Viết lại `E → E + E \| E ** E \| ( E ) \| ID` cho không nhập nhằng, `**` ưu tiên cao hơn và **kết hợp phải**, `+` kết hợp trái. Đúng: `T → F ** T \| F`. Nhiễu: `T → T ** F \| F` (không nhập nhằng nhưng `**` kết hợp trái); `E → T + E` (`+` kết hợp phải); `T → F ** F \| F` (không sinh được `ID ** ID ** ID`); `T → T ** T \| F` (vẫn nhập nhằng) | 21 |
| q51 | 10 | multi | `S → S c B \| B`, `B → a B \| b`. Chọn **mọi** biểu thức chính quy biểu diễn **đúng bằng** ngôn ngữ của văn phạm. ✓ `a*b(ca*b)*`; ✓ `(a*bc)*a*b` (cách viết khác, cùng ngôn ngữ); ✗ `(a*b + c)*` (sinh `ε`, `c`, `bb`); ✗ `(a*bc)*` (không sinh `b`, lại sinh `ε`, `bc`); ✗ `a*(bc)*b` (thiếu `bcab`: chỉ thử vài xâu ngắn thì không thấy); ✗ "Không chính quy vì S đệ quy trái" (đệ quy trái chỉ là hình thức của luật, không quyết định lớp ngôn ngữ). `partial: true` | 7–9; Bài 5 tr.33–34 |
| q52 | 10 | table | Với mỗi văn phạm (ký hiệu bắt đầu `S`), ghi mã biểu thức chính quy sinh **đúng bằng** ngôn ngữ của nó, hoặc `N` nếu ngôn ngữ không chính quy. Mã: `X` = `a*bc*`, `Y` = `a*ba*b`, `Z` = `(a+b)*a`, `W` = `a(aa)*`, `N`. G1 `S → a S \| S c \| b` → **X** (đệ quy hai phía nhưng vẫn chính quy); G2 `S → A A`, `A → a A \| b` → **Y**; G3 `S → a S \| b S \| a` → **Z**; G4 `S → a S c \| T`, `T → b T \| ε` → **N** (`aⁿb*cⁿ`, phải đếm số `a`); G5 `S → T a`, `T → a T \| b T \| ε` → **Z** (hai văn phạm khác nhau, cùng ngôn ngữ); G6 `S → a S a \| a` → **W** (đệ quy giữa mà vẫn chính quy: chỉ cần đếm chẵn/lẻ). Lưu ý: ngôn ngữ G6 là tập con của Z nên đề phải ghi "đúng bằng". 5 mã cho 6 dòng | 7–9; Bài 5 tr.33–34 |
| q53 | 10 | single | `B → begin B end \| x` (khối lồng nhau, trong cùng là một lệnh `x`). Phát biểu nào đúng về ngôn ngữ `{beginⁿ x endⁿ \| n ≥ 0}`? ✓ Không chính quy: để đoán nhận, ôtômat phải nhớ còn bao nhiêu `begin` chưa đóng; số này không bị chặn mà ôtômat hữu hạn chỉ có hữu hạn trạng thái. Nhiễu: "Chính quy, là `begin* x end*`" (sinh `begin x end end`); "Không chính quy vì ngôn ngữ vô hạn" (`a*` vô hạn mà chính quy); "Không chính quy vì văn phạm nhập nhằng" (văn phạm này không nhập nhằng; nhập nhằng là tính chất của văn phạm, không quyết định lớp ngôn ngữ); "Chính quy vì mỗi vế phải có tối đa một ký hiệu không kết thúc" (văn phạm tuyến tính chưa chắc sinh ngôn ngữ chính quy). Lời giải ghi rõ đây là lập luận trực giác, chứng minh chặt cần bổ đề bơm (ngoài chương trình) | 7–9 |
| q45 | 8b | cloze | Văn phạm riêng `E → E & T \| T`, `T → F # T \| F`, `F → ( E ) \| ID`; khử đệ quy trái ở những luật cần khử. Mã: `E → T {{b1}}`, `E' → & T E' \| {{b2}}`, `T → {{b3}}`. Lựa chọn: b1 ∈ {**`E'`**, `T'`, `ε`}; b2 ∈ {**`ε`**, `T E'`, `& T`}; b3 ∈ {**`F # T \| F`**, `T # F \| F`, `F # F \| F`}. Ý chính: giữ nguyên luật đệ quy **phải**. Không đưa `F T'` vào lựa chọn vì tách tiền tố chung cũng đúng | 24 |

**Mức 4 – Vận dụng cao (5 scenario)**
| ID | MT | Ý tưởng | Trang |
|---|---|---|---|
| q46 | 6c, 9 | `S → aSb \| aS \| ε`. (a) Xâu ngắn nhất có hai cây: `aab` (nhiễu `ab`, `aabb`, "không nhập nhằng"). (b) Chọn các văn phạm **cùng ngôn ngữ và không nhập nhằng** (multi): ✓ `S → aS \| T`, `T → aTb \| ε`; ✓ `S → aSb \| T`, `T → aT \| ε`; ✗ `S → aSb \| aS \| a \| ε` (cùng ngôn ngữ, vẫn nhập nhằng); ✗ `S → aSb \| T`, `T → aT \| a` (mất `ε`, `ab`) | 14, 20 |
| q47 | 6c | Ngôn ngữ ngoặc cân bằng. `G1: S → ( S ) S \| ε`, `G2: S → ( S ) S \| S ( S ) \| ε`, `G3: S → S ( S ) \| ε`. (a) Chọn phát biểu đúng (multi): ba văn phạm cùng ngôn ngữ ✓; G1 không nhập nhằng ✓; G3 không nhập nhằng ✓; G2 nhập nhằng và xâu ngắn nhất có hai cây là `( )` ✓; "G2 nhập nhằng nên mọi văn phạm của ngôn ngữ này đều nhập nhằng" ✗; "gộp hai văn phạm không nhập nhằng (G1, G3) thì vẫn không nhập nhằng" ✗. (b) Xâu `( ) ( )` có bao nhiêu cây trong G2? **4** (nhiễu 2, 3, 5). Văn phạm khác tl2 của ch03 (`S → SS \| (S) \| ε`) | 18–20 |
| q48 | 6c | if-else treo `S → if E then S \| if E then S else S \| other`. (a) Câu ngắn nhất có 2 cây: `if E then if E then other else other`. (b) Cây nào ứng với quy tắc "else gắn với if gần nhất". (c) Chọn văn phạm không nhập nhằng theo quy tắc đó (multi), mọi bản đều có `S → M \| U`, `M → if E then M else M \| other`: ✓ `U → if E then S \| if E then M else U`; ✓ `U → if E then M \| if E then U \| if E then M else U`; ✗ `U → if E then S \| if E then S else U` (vẫn nhập nhằng, vd `if E then if E then other else if E then other`); ✗ `U → if E then M \| if E then M else U` (mất câu `if E then if E then other`) | 20 |
| q49 | 8b | `E → E - T \| T`, `T → num`, xâu `8 - 3 - 2`. (a) Giá trị theo cây gốc: 3. (b) Sau khử đệ quy trái (`E → T E'`, `E' → - T E' \| ε`) cây nghiêng về bên phải. (c) Một bạn viết hàm tính giá trị **bám theo hình dạng cây mới**, quy tắc ghi rõ trong đề: `E'.val = T.val − E'₁.val`, `E'.val = 0` khi `E' → ε`, `E.val = T.val − E'.val`. Hàm trả về bao nhiêu? **7** (nhiễu 3, là giá trị đúng của biểu thức nhưng không phải kết quả của hàm này; 13; −3). (d) Kết luận: khử đệ quy trái giữ ngôn ngữ nhưng đổi cấu trúc, phải xử lý tính kết hợp ở bước dựng cây/ngữ nghĩa (nối sang Bài 9, 10) | 24–25 |
| q50 | 8b | Đệ quy trái **ẩn qua ký hiệu rỗng được**: `S → A S a \| b`, `A → c \| ε` (ngôn ngữ `{cᵏ b aⁿ \| k ≤ n}`). Khác `ch3-q23` (đệ quy gián tiếp qua vòng S → A → S): ở đây không có vòng giữa hai ký hiệu, đệ quy trái lộ ra chỉ vì `A ⇒ ε`. (a) single: Ký hiệu nào đệ quy trái? ✓ chỉ S (S ⇒ A S a ⇒ S a). Nhiễu: không ký hiệu nào (chỉ nhìn ký hiệu đầu vế phải); cả S và A; chỉ A. (b) single: Kết quả khử đúng? ✓ thế A trước được `S → S a \| c S a \| b`, rồi áp công thức trang 24 (α = `a`, β₁ = `c S a`, β₂ = `b`): `S → c S a S' \| b S'`, `S' → a S' \| ε`. Nhiễu: `S → A S a S' \| b S'`, `S' → a S' \| ε` (cùng ngôn ngữ nhưng **vẫn đệ quy trái** vì chưa thế A); `S → c S a \| b` (bỏ nhánh A → ε, mất `ba`, `baa`, `cbaa`); `S → c S a S' \| b S'`, `S' → a S'` (quên ε, S' không dừng được nên ngôn ngữ rỗng). (c) single: Xâu `c b a a` có bao nhiêu cây trong văn phạm gốc và trong văn phạm sau khử? ✓ **2 và 2** (`c` do A ở tầng ngoài hay tầng trong sinh ra; khử đệ quy trái không khử nhập nhằng). Nhiễu: 2 và 1; 1 và 1; 1 và 2 | 22–24 (mở rộng) |

### Tự luận
Đề và văn phạm của tự luận **không trùng** câu trắc nghiệm nào ở trên.

**tl6** (mức 4, theo dạng đề EDAN65 mục 2). `E → E - E | E * E | E ^ E | ( E ) | num`.
1. Chứng minh văn phạm nhập nhằng.
2. Viết văn phạm không nhập nhằng sinh cùng ngôn ngữ: ưu tiên `^` > `*` > `-`; `^` kết hợp phải; `*` và `-` kết hợp trái.
3. Vẽ cây của `600 - 1 * 2 ^ 3 ^ 2 - 10` theo văn phạm ở (2) và tính giá trị.
4. Khử đệ quy trái văn phạm ở (2).

| Ý | Điểm | Lời giải mẫu | Cũng chấp nhận |
|---|---|---|---|
| 1 | 2 | `num - num - num` có hai cây (hai cách nhóm) | Bất kỳ xâu nào có ≥ 2 toán tử không nằm trong ngoặc (vd `num ^ num ^ num`, `num - num * num`); trình bày bằng hai suy dẫn trái thay cho hai cây |
| 2 | 3 | `E → E - T \| T`, `T → T * F \| F`, `F → P ^ F \| P`, `P → ( E ) \| num`. 1 đ phân tầng đúng thứ ưu tiên; 1 đ `^` dùng đệ quy phải; 1 đ `-`, `*` dùng đệ quy trái | Đặt tên ký hiệu khác; viết EBNF nếu nói rõ cách nhóm |
| 3 | 2 | Cây duy nhất nhóm thành `(600 - (1 * (2 ^ (3 ^ 2)))) - 10`; giá trị **78**. 1 đ cây, 1 đ giá trị | Cây vẽ thụt lề hoặc ngoặc đầy đủ |
| 4 | 3 | `E → T E'`, `E' → - T E' \| ε`, `T → F T'`, `T' → * F T' \| ε`; giữ nguyên F và P. Trừ điểm nếu khử luôn luật `F → P ^ F` (đệ quy phải) | Tách tiền tố chung `F → P F'`, `F' → ^ F \| ε` (không bắt buộc, không trừ điểm) |

Sai lầm hay gặp để ghi trong lời giải: 526 (`^` kết hợp trái: `(2 ^ 3) ^ 2`), 98 (`-` kết hợp phải).

**tl7** (mức 4). `S → if E then S | if E then S else S | while E do S | other`.
1. Chứng minh văn phạm nhập nhằng bằng một câu **có dùng `while`**.
2. Viết văn phạm không nhập nhằng sinh cùng ngôn ngữ, theo quy tắc else gắn với if gần nhất.
3. Vẽ cây của `if E then while E do if E then other else other` theo văn phạm ở (2).

| Ý | Điểm | Lời giải mẫu | Cũng chấp nhận |
|---|---|---|---|
| 1 | 2 | `if E then while E do if E then other else other`: `else` gắn với if trong (qua while) hoặc với if ngoài | Câu dài hơn có while; nếu dùng câu không có while thì được 1 đ |
| 2 | 4 | `S → M \| U`; `M → if E then M else M \| while E do M \| other`; `U → if E then S \| if E then M else U \| while E do U`. 2 đ tách M/U; 2 đ cho **while kế thừa trạng thái đóng/mở của thân** | Biến thể `U → if E then M \| if E then U \| if E then M else U`; tên ký hiệu khác |
| 3 | 2 | Cây duy nhất: if ngoài dạng `U → if E then S`, thân là `while E do M` với M là if-else bên trong | |

Bẫy cần nêu trong lời giải: xếp `while E do S` vào M (coi while luôn "đóng") thì vẫn nhập nhằng, chính câu ở ý 1 có hai cây.

## 5. Ngân hàng nhiễu mới
| Chủ đề | Hiểu sai |
|---|---|
| Kết hợp | Viết `T → T ** F` cho toán tử kết hợp phải; nghĩ chỉ ưu tiên mới quan trọng, kết hợp thì không; nghĩ mọi luật đệ quy đều quyết định tính kết hợp (kể cả `F → ( E )`) |
| Nhập nhằng | Đếm mọi suy dẫn (không chỉ suy dẫn trái) rồi kết luận nhập nhằng; nghĩ nhập nhằng là tính chất của ngôn ngữ; nghĩ gộp hai văn phạm không nhập nhằng thì vẫn không nhập nhằng; chỉ tìm nhập nhằng ở ngoài ngoặc |
| Thiết kế văn phạm | Cho `L → ε \| L , a` (sinh dấu phẩy đầu); viết `a , L` (dấu phẩy cuối); kiểm vài xâu đúng mà không thử xâu sai; coi `while` luôn là câu "đóng" |
| Văn phạm và chính quy | Nghĩ có đệ quy trái hoặc đệ quy giữa thì ngôn ngữ không chính quy; nghĩ ngôn ngữ vô hạn thì không chính quy; nghĩ văn phạm nhập nhằng thì ngôn ngữ không chính quy; nghĩ mỗi vế phải chỉ một ký hiệu không kết thúc thì chính quy; viết regex rồi chỉ thử vài xâu ngắn; chọn regex sinh tập con hoặc tập cha của ngôn ngữ |
| Khử đệ quy trái | Khử luôn cả luật đệ quy phải; chỉ nhìn ký hiệu đầu vế phải nên bỏ sót đệ quy trái ẩn qua ký hiệu rỗng được; khử đệ quy trái mà chưa thế ký hiệu rỗng được vào trước; nghĩ cây và cách nhóm không đổi |

## 6. Kiểm đáp án
Đã chạy script nháp (sẽ đưa vào `web/tools/check-ch03.js` khi viết nội dung). Script đếm cây bằng quy hoạch động trên (ký hiệu, khoảng), so ngôn ngữ bằng cách duyệt mọi xâu tới một độ dài, và phát hiện đệ quy trái (kể cả gián tiếp).

| Câu | Kết quả |
|---|---|
| q36–q44, q46 | Bản 1: mọi đáp án và nhiễu đúng |
| q50 | Bản 4: văn phạm gốc chỉ S đệ quy trái (A rỗng được). Bản khử đúng cùng ngôn ngữ (tới 10 ký hiệu), không còn đệ quy trái. Nhiễu: bản chưa thế A cùng ngôn ngữ nhưng S vẫn đệ quy trái; `S → c S a \| b` thiếu `ba`, `baa`, `cbaa`; bản quên ε có ngôn ngữ rỗng. `c b a a` có 2 cây ở cả hai văn phạm; đây là xâu ngắn nhất có hai cây. Ngôn ngữ đúng bằng `{cᵏ b aⁿ \| k ≤ n}` |
| q40 | `ID + ID + ID`, `ID ** ID + ID`, `( ID + ID ** ID )`: 2 cây; `( ID + ID ) + ID`, `ID + ID`: 1 cây |
| q47 | G1, G2, G3 cùng ngôn ngữ (tới 12 ký hiệu); G1, G3 không nhập nhằng; G2: `( )` 2 cây, `( ) ( )` 4 cây |
| q48(c) | Hai bản ✓ cùng ngôn ngữ, không nhập nhằng (tới 11 token); bản ✗ thứ nhất nhập nhằng; bản ✗ thứ hai thiếu `if E then if E then other` |
| q49(c) | Hàm theo quy tắc đã cho trả về 7 |
| tl6 | Văn phạm (2) và (4) cùng ngôn ngữ với văn phạm gốc, không nhập nhằng (tới 7 token); `600 - 1 * 2 ^ 3 ^ 2 - 10` có 1 cây, giá trị 78 (526 nếu `^` kết hợp trái, 98 nếu `-` kết hợp phải) |
| q51 | Bản 3: `a*b(ca*b)*` và `(a*bc)*a*b` bằng ngôn ngữ văn phạm (tới 9 ký hiệu). `(a*b + c)*` thừa `ε`, `c`, `bb`; `(a*bc)*` thiếu `b`, `ab`, thừa `ε`, `bc`; `a*(bc)*b` thiếu `bcab`, `abcab` |
| q52 | Bản 3: so từng văn phạm với cả 4 biểu thức (tới 9 ký hiệu): G1 chỉ khớp X, G2 chỉ Y, G3 và G5 chỉ Z, G6 chỉ W, G4 không khớp mã nào (chứa `abc`, `bb`, không chứa `aabc`) |
| q53 | Bản 3: ngôn ngữ khác `begin* x end*` (biểu thức thừa `begin x end end`…) và khác `(begin x end)*`. Văn phạm không nhập nhằng vì token đầu (`begin` hay `x`) quyết định luật dùng |
| tl7 | Văn phạm (2) cùng ngôn ngữ, không nhập nhằng (tới 8 token); câu ở ý 1 có 2 cây trong văn phạm gốc, 1 cây trong văn phạm (2); bản xếp while vào M vẫn nhập nhằng |

Giới hạn: "không nhập nhằng" và "cùng ngôn ngữ" chỉ kiểm được đến một độ dài hữu hạn (7–12 token). Lời giải sẽ kèm lập luận tổng quát cho các văn phạm đúng.

## 7. Cách hiển thị
- `**` viết trong `code` (không để trong `**đậm**`, theo quy tắc mini-markdown).
- if-else, while viết đầy đủ từ khóa trong đề. Câu `table` dùng mã ngắn (`T`, `P`, `K`), ghi nghĩa trong đề.
- Câu cloze dùng ô chọn (`choices`) như các câu cloze hiện có.
- Thẻ mới: `ket-hop` (tính kết hợp), `thiet-ke-van-pham`, `chinh-quy` (q51–q53), và `nang-cao` gắn cho **mọi** câu q35–q53, tl6, tl7 để lọc riêng trong quiz.
- Biểu thức chính quy viết theo ký hiệu Bài 5 (`+` là phép hợp, `*` là bao đóng); đề q51, q52 nhắc lại điều này. Bảng chữ của q51–q53 không có ký hiệu kết thúc `+` nên không lẫn.
- `partial: true` cho q41, q46(b), q47(a), q48(c), q51. Các câu multi khác chấm 0/1.
- Thêm thẻ kiến thức **K8** ngắn: đệ quy trái ↔ kết hợp trái, đệ quy phải ↔ kết hợp phải, đệ quy giữa (ngoặc) không quyết định tính kết hợp; ghi nhãn "mở rộng ngoài slide".

## 8. Cần bạn quyết định
**Đã chốt (17/12/2026):**
- Nội dung vượt slide (q37, q39, q41, q43–q46, q50, tl6, tl7): **giữ cả**, gắn nhãn "mở rộng ngoài slide" trong `explanation`, thêm thẻ kiến thức K8 về tính kết hợp.
- Chấm điểm từng phần: `partial: true` cho q41, q46(b), q47(a), q48(c); q51 (thêm ở bản 3, cùng tiêu chí: multi mức 3–4, ≥ 5 phương án) cũng đặt `partial: true`.
- Lọc trong quiz: thêm thẻ `nang-cao` cho mọi câu của bộ này.
- Bổ sung dạng R16 trước khi duyệt: đã thêm q51–q53.

**Còn mở:**
1. **q51–q53 nằm ở biên slide.** Bài 3 chỉ dạy 4 lớp Chomsky (tr.7–9); biểu thức chính quy học ở Bài 5. Đề xuất: giữ ở Bài 3 vì câu hỏi bắt đầu từ văn phạm, ghi nhãn "mở rộng ngoài slide" và dẫn `ref` sang Bài 5 tr.33–34. Nếu bạn muốn sinh viên học Bài 5 trước khi gặp các câu này thì chuyển sang ch05.
2. **Nguồn EDAN65 chưa đọc được toàn văn.** Đề xuất: duyệt bản này ngay; khi tải được PDF sẽ đối chiếu và sửa những câu ghi "theo dạng đề EDAN65".
3. **Số câu.** Bài 3 lên 53 câu + 7 tự luận.

## 9. Lịch sử sửa
**Bản 5 (17/12/2026)**: bạn duyệt; khi viết nội dung phát hiện và sửa ba chỗ lộ đáp án (đã chạy lại script):
- **q39 hiện sẵn đáp án q44.** Văn phạm của q39 (`E → E + T | T`, `T → F ** T | F`) chính là đáp án q44. Đổi q39 sang văn phạm phép gán `A → id = A | E`, `E → E + id | id`.
- **q45 hiện sẵn đáp án q44.** Đề q45 ghi "khử đệ quy trái cho văn phạm đúng của q44". Đổi sang văn phạm riêng với hai toán tử `&`, `#`.
- **q37 trùng q39 mới.** Dòng `A → id = A` của q37 đổi thành `C → B -> C` (toán tử kiểu hàm, kết hợp phải).
- Thêm vào câu đã duyệt: q38 thêm phương án nhiễu "chỉ 2 suy dẫn: một trái, một phải"; phương án d của q36 dùng ví dụ `S → a B | a C`, `B → b`, `C → b` (không đệ quy mà nhập nhằng) để không lộ q46, q48.
- Trình hiển thị: mini-markdown cũ coi `**` trong `code` là dấu chữ đậm khi trên cùng dòng có hai chỗ `**`. Đã sửa `web/js/util.js` để tách `code` ra trước khi xử lý chữ đậm.

**Bản 4 (17/12/2026)**: q50 cũ (`S → Aa | b`, `A → Ac | Sd | e`) gần trùng `ch3-q23` (`S → Aa | b`, `A → Sc | d`), và q23 đã dạy đúng ý "áp công thức cho từng luật riêng là chưa đủ". Đổi q50 sang đệ quy trái ẩn qua ký hiệu rỗng được (`S → A S a | b`, `A → c | ε`), thêm ý (c) về nhập nhằng còn lại sau khử. Đã chạy script (mục 6).

**Bản 3 (17/12/2026)**: theo quyết định của bạn.
- Thêm q51–q53 (MT10, dạng R16 của bảng độ phủ nguồn ngoài, ưu tiên 2 cho Bài 3). Cả ba ở mức 3, văn phạm mới, không trùng câu nào của `ch03.md` hay bản này. Mọi đáp án và mọi phương án nhiễu đã chạy script (mục 6).
- Khi soạn, bản nháp G1 của q52 là `S → a S | S a | b`, giống văn phạm `S → aS | Sa | a` của Bài 3 (chỉ đổi ký hiệu cơ sở). Đã đổi thành `S → a S | S c | b`.
- q53 bỏ phương án nhiễu "Không chính quy vì có đệ quy giữa": lời giải của nó cần một phản ví dụ, mà phản ví dụ đó gần như là đáp án dòng G6 của q52 (lộ đáp án). Thay bằng phương án "vì văn phạm nhập nhằng".
- Ghi các quyết định đã chốt vào mục 7, 8.

**Bản 2 (17/12/2026)**: soát theo khung *Assessment Validity Checker* (Messick, Kane, Stobart). Đã sửa:
- **q49(c) có hai đáp án đều bảo vệ được** (7 hoặc 3, tùy cách hiểu "cách nhóm của cây mới"). Đề nay ghi rõ quy tắc tính.
- **Trùng câu cũ.** q35 (định nghĩa nhập nhằng, trùng q13) đổi thành câu nhận biết đệ quy trái. G2 của q47 (trùng tl2) đổi thành `( S ) S | S ( S ) | ε`.
- **Lộ đáp án sang tự luận.** tl6 đổi sang văn phạm ba toán tử `-`, `*`, `^`; tl7 thêm `while`. Nhờ vậy đáp án q44/q45 và q48(c) không chép thẳng sang được.
- **Mức Bloom.** q36 từ mức 1 lên mức 2; q37 (nội dung ngoài slide) từ mức 2 lên mức 3.
- **q37.** Bỏ luật danh sách `L → L , a` (dấu phẩy không có tính kết hợp theo nghĩa giá trị). Thêm mã `K` và hai luật để giảm tỉ lệ đoán đúng.
- **q40.** Thay `ID + ID ** ID` (cùng kiểu với `ID ** ID + ID`) bằng `( ID + ID ** ID )` để kiểm cả nhập nhằng bên trong ngoặc.
- **Bổ sung phần còn thiếu.** Thêm lựa chọn cụ thể cho cloze q45 và văn phạm cụ thể cho q48(c). Thêm thang điểm và các đáp án được chấp nhận cho tl6, tl7.
