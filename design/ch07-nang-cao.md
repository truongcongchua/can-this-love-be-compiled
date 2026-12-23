# Blueprint bổ sung Bài 7 – Câu khó theo đề LL(1) của các trường

Trạng thái: **ĐÃ DUYỆT** (19/12/2026, bản 4). Nội dung viết tiếp vào `web/data/ch07.js` (q37–q46, tl7, tl8); script kiểm gộp vào `web/tools/check-ch07.js`.
Bổ sung cho [ch07.md](ch07.md) (đã duyệt: q01–q36, tl1–tl6). Lý do: bạn muốn có thêm bài khó lấy từ đề của các trường, không để quiz Bài 7 dễ quá.

---

## 0. Nguồn và mức độ tin cậy
Tìm ngày 19/12/2026. Mọi nguồn tải được đều lưu ở `refs/ch07-nang-cao/` (chưa commit); danh mục, link gốc và mức đọc được ở [refs/ch07-nang-cao/README.md](../refs/ch07-nang-cao/README.md). Trang GATE trên Testbook và trang Polito lưu dưới dạng `.htm`.

| Nguồn | Đọc được | Dạng lấy | Dùng cho |
|---|---|---|---|
| Stanford CS143, đề giữa kỳ 2012 có lời giải (`stanford-cs143-2012-midterm-sol.pdf`), bài 2 và 4 | toàn văn | Nhân tử trái xong vẫn xung đột do FOLLOW, phải sửa cả luật dùng ký hiệu đó (văn phạm địa chỉ email); LL(1) lần theo suy dẫn trái; vì sao văn phạm nhập nhằng không phân tích LL(1) được dù biết độ ưu tiên | q44, q37, q38 |
| Stanford CS143, bài viết số 2 năm 2026 có lời giải (`stanford-cs143-2026-wa2-sol.pdf`), bài 3b và 4 | toàn văn | Khử đệ quy trái khi các α có tiền tố chung (`S → STS \| ST \| T`); FIRST/FOLLOW, bảng, vết cho văn phạm 3 ký hiệu gọi chéo nhau, có nhiều ε | q45, tl7 |
| UPC (Barcelona), bộ bài tập Compilers 2022 (`upc-parsing-problems-2022.pdf`), bài 4 và 5 | toàn văn, **không có lời giải** | Văn phạm trông như có xung đột nhưng là LL(1); "sửa ít nhất có thể" một văn phạm không LL(1) có chuỗi ký hiệu rỗng được (bài 5 gốc gây xung đột bằng đệ quy trái; ở đây đổi sang xung đột do FOLLOW để không trùng tl4) | q42(a), tl8 |
| Đại học Washington CSE 401, phiếu bài tập LL 2022 có lời giải (`uw-cse401-22au-ll-worksheet-sol.pdf`), bài 2b | toàn văn | Tiền tố chung **ẩn** sau một ký hiệu không kết thúc (`R → o \| S`, `S → g \| o g`) | q41 |
| GATE CS 2012 (đề tuyển sinh sau đại học Ấn Độ), qua Testbook | đề và đáp án trên trang | Điền ô bảng bị che; FOLLOW đi qua luật đơn vị `A → S`, `B → S` | q46 |
| GATE CS 2021 lần 1, qua Testbook | đề và đáp án; bảng là ảnh, vị trí ô suy ra từ lời giải | FOLLOW qua một ký hiệu rỗng được tự đệ quy (`R → c a T R \| ε`); điền các ô đánh số, có lựa chọn "ô trống" | q39, q40 |
| Polito (Torino), bài tập Formal Languages & Compilers (trang web, theo bộ Gradiance) | đề, **không có đáp án** | Nhân tử trái lồng nhau; khẳng định một văn phạm là LL(1) | q43, q42(b) |

**Đã tải nhưng chưa dùng** (dự trữ cho lần bổ sung sau): Stanford đề thử 2011 có lời giải, bài 2 (văn phạm LISP `Sequence → Sequence Cell | ε`, sửa thành LL(1) mà **không thêm ký hiệu mới**); Portland State 2010 bài 3 (khử đệ quy trái và nhân tử trái cùng lúc, rồi viết hàm đệ quy xuống, hợp với Bài 9); tài liệu FIRST/FOLLOW của Michigan. UC Davis 1997 (đề và lời giải) đã tải, nhưng văn phạm là ảnh nên không trích được chữ, phải xem bằng mắt.

**Không tải được:** Arizona (403), Purdue (404), IIT Kharagpur (máy chủ từ chối), GATE 2006 trên GeeksforGeeks (404), phiếu bài tập UW năm 2018 (phải đăng nhập tài khoản UW). Không tìm thấy đề tiếng Việt nào có lời giải công khai.

**Nguồn ngoài có chỗ sai (đã kiểm bằng script):**
- Polito, FIRST/FOLLOW bài 3 gọi `S → aB | bA | ε`, `A → bAA | aS`, `B → aBB | bS` là "LL(1) grammar". Thực ra `A → bAA` làm `FOLLOW(A) ⊇ FIRST(A) = {a, b}`, nên `FOLLOW(S) ⊇ {a, b}` và ô `M[S, a]`, `M[S, b]` đều có hai sản xuất. Đây là ý của q42(b).
- Polito, biến đổi văn phạm bài 4: văn phạm sau nhân tử trái `S → 0S'' | 1`, `S'' → SS' | 1`, `S' → 1S | 0S` vẫn xung đột ở `M[S'', 1]` vì `1 ∈ FIRST(S)`. Đề không hỏi điều này, nhưng là ý của q43.

**Văn phạm trong bộ câu này đều do Claude soạn theo dạng đề của nguồn, không chép nguyên văn**, và không trùng văn phạm nào trong [ch07.md](ch07.md), [ch08.md](ch08.md). Mỗi câu ghi "theo dạng đề X" trong `explanation`.

## 1. Vì sao quiz hiện tại còn dễ (đối chiếu với các dạng đề trên)
| Dạng đề ngoài | Bài 7 hiện có | Còn thiếu |
|---|---|---|
| Nhân tử trái xong vẫn xung đột do FOLLOW; phải sửa cả luật **dùng** ký hiệu đó (Stanford 2012) | q32 (if-else): xung đột không sửa được vì nhập nhằng | Trường hợp **sửa được**; cách sửa "trông đúng" mà vẫn xung đột |
| Tiền tố chung ẩn sau ký hiệu không kết thúc (UW) | q10, q11, q20, q21: tiền tố luôn hiện rõ. **Bài 8 tl4** đã có dạng này (`AssignSt → Variable := Expr \| FuncIdent := Expr`) ở mức tự luận | Câu luyện ngắn ở Bài 7 (q41) trước khi gặp tự luận Bài 8 |
| Nhân tử trái lồng nhau, xong vẫn xung đột vì `FIRST` của ký hiệu chứa ký hiệu kết thúc của nhánh khác (Polito) | q21: lồng nhau nhưng kết quả LL(1) | "Không còn tiền tố chung nhìn thấy" chưa đủ |
| Khử đệ quy trái khi các α có tiền tố chung, rồi vẫn xung đột vì văn phạm gốc nhập nhằng (Stanford WA2) | q30: tiền tố chung nằm ở β | Tiền tố chung nằm ở α; liên hệ nhập nhằng ↔ ô xung đột |
| Ô chứa **cùng một** sản xuất hai lần không phải xung đột (thấy khi kiểm GATE 2012 bằng script) | không có | Phân biệt "hai lần cùng sản xuất" và "hai sản xuất khác nhau" |
| FOLLOW đi qua ký hiệu rỗng được tự đệ quy, luật đơn vị (GATE 2012, 2021) | q23, tl1: FOLLOW nhiều tầng nhưng không vòng | Vòng `FOLLOW(S) ⊆ FOLLOW(A) ⊆ FOLLOW(S)` |
| Điền ô bảng bị che, có lựa chọn "ô trống" (GATE) | q25: điền cả bảng nhỏ | Ô lỗi xen giữa các ô điền bằng FOLLOW |
| Văn phạm trông có xung đột nhưng là LL(1) (UPC 4) | không có | Phá mẹo "FIRST(A) ∩ FOLLOW(A) ≠ ∅ là xung đột" (chỉ đúng khi A rỗng được) |
| Nhập nhằng và LL(1); LL(1) lần theo suy dẫn trái (Stanford 2012) | q01 (nghĩa của chữ L) | Hệ quả: văn phạm nhập nhằng không thể LL(1) |
| Trọn chuỗi trên văn phạm 3 ký hiệu gọi chéo nhau, vết ≥ 15 dòng (Stanford WA2) | tl3, tl4 (vết 24 và 14 dòng, văn phạm quen) | Văn phạm lạ, FOLLOW phải tính vòng |
| "Sửa ít nhất có thể" (UPC 5) | tl5 (sửa bằng thế rồi nhân tử) | Xung đột do hai ký hiệu rỗng được đứng cạnh nhau cùng bắt đầu bằng một ký hiệu kết thúc; sửa bằng cách gộp chúng lại |

## 2. Mục tiêu bổ sung
| MT | Mục tiêu | Bloom | Trang |
|---|---|---|---|
| MT3b | Nhận ra tiền tố chung ẩn sau ký hiệu không kết thúc và tiền tố chung chỉ lộ ra qua FIRST; thế ký hiệu vào rồi mới nhân tử trái | Phân tích | 11–14 |
| MT5b | Tính FOLLOW khi các tập phụ thuộc vòng nhau (qua luật đơn vị, qua ký hiệu rỗng được tự đệ quy) | Vận dụng | 25 |
| MT6b | Phân biệt ô xung đột thật (≥ 2 sản xuất **khác nhau**) với ô chứa một sản xuất được điền hai lần; không kết luận xung đột chỉ vì `FIRST(A) ∩ FOLLOW(A) ≠ ∅` khi `A` không rỗng được | Phân tích | 22 |
| MT8b | Sửa văn phạm khi biến đổi xong vẫn xung đột: tìm luật **khác** gây ra ký hiệu trong FOLLOW; chọn cách sửa vừa giữ ngôn ngữ vừa hết xung đột | Đánh giá / Sáng tạo | 11–25 |
| MT8c | Liên hệ nhập nhằng với bảng M: văn phạm nhập nhằng luôn có ô xung đột, nên khử đệ quy trái hay nhân tử trái không cứu được | Đánh giá | 5, 22 (**mở rộng ngoài slide**) |

## 3. Phân bố
10 câu trắc nghiệm (q37–q46) + 2 tự luận (tl7, tl8). Dồn vào mức 3–4 theo yêu cầu. Mức gán theo việc sinh viên phải làm.

| Mức | Số câu mới | Câu | Bài 7 sau bổ sung |
|---|---|---|---|
| 1 Nhớ | 0 | | 6 |
| 2 Hiểu | 1 | q37 | 13 |
| 3 Vận dụng | 5 | q38, q39, q40, q41, q42 | 17 |
| 4 Vận dụng cao | 4 | q43, q44, q45, q46 | 10 |
| Tự luận | 2 | tl7, tl8 | 8 |

Tổng sau bổ sung: 46 câu trắc nghiệm + 8 tự luận.

| Loại câu | Số câu |
|---|---|
| single | 3 (q37, q41, q43) |
| multi | 3 (q38, q42, q46) |
| table | 2 (q39 `mode: set`, q40 `mode: text`) |
| scenario | 2 (q44, q45) |

**Văn phạm và chống lộ đáp án:** mỗi câu một văn phạm riêng, trừ q39 và q40 dùng chung (2 câu, dưới giới hạn 3). q39 hỏi tập, q40 hỏi ô; đáp án q39 không hiện trong đề q40 và ngược lại. Hai tự luận dùng văn phạm riêng, không câu trắc nghiệm nào chứa đáp án của chúng.

## 4. Danh sách câu

**Mức 2 – Hiểu (1)**
| ID | MT | Loại | Ý tưởng (đủ đáp án và nhiễu) | Trang |
|---|---|---|---|---|
| q37 | 7 | single | Theo dạng Stanford 2012 bài 4(i). `S → x A B`, `A → y C`, `B → z`, `C → w`, xâu `x y w z`. Bộ phân tích LL(1) dùng các sản xuất theo thứ tự nào? ✓ `S → xAB`, `A → yC`, `C → w`, `B → z` (đúng thứ tự suy dẫn trái). Nhiễu: `S → xAB`, `B → z`, `A → yC`, `C → w` (suy dẫn phải); `C → w`, `A → yC`, `B → z`, `S → xAB` (thu gọn dưới lên); `S → xAB`, `A → yC`, `B → z`, `C → w` (theo tầng của cây) | 4, 23 |

**Mức 3 – Vận dụng (5)**
| ID | MT | Loại | Ý tưởng | Trang |
|---|---|---|---|---|
| q38 | 8c | multi | Theo dạng Stanford 2012 bài 4(ii). Chọn các phát biểu đúng. (a) ✓ Văn phạm nhập nhằng thì bảng M chắc chắn có ô chứa ≥ 2 sản xuất. (b) ✗ Với `E → E + E \| E * E \| ( E ) \| id`, nếu bộ phân tích biết `*` ưu tiên hơn `+` thì nhìn 1 token vẫn chọn được sản xuất cho `E` (khi chọn, token đang xét là `id` hoặc `(` của toán hạng đầu; toán tử chưa đọc tới). (c) ✗ Văn phạm không nhập nhằng thì là LL(1) (phản ví dụ `E → E + T \| T`, `T → id`). (d) ✗ Khử đệ quy trái `E → E + E \| E * E \| id` được `E → id E'`, `E' → + E E' \| * E E' \| ε`, và văn phạm mới là LL(1) (ô `M[E', +]` có hai sản xuất). (e) ✓ Văn phạm mới ở (d) vẫn cho `id + id + id` hai cây. Chấm từng phần. **Mở rộng ngoài slide** | 5, 22 |
| q39 | 5b | table (`mode: set`) | Theo dạng GATE 2021. `S → c A \| B d`, `A → a S \| ε`, `B → b A C B \| ε`, `C → e \| ε`. Điền: `FIRST(S) = {b, c, d}`; `FIRST(A C B) = {a, b, e, ε}`; `FOLLOW(A) = {b, d, e, $}`; `FOLLOW(B) = {d}`; `FOLLOW(C) = {b, d}`. Bẫy: quên `d` trong `FIRST(S)` (B rỗng được); `FIRST(A C B)` dừng ở A hoặc thiếu `ε` (cả ba rỗng được); `FOLLOW(A)` chỉ lấy `{e}` (quên C rỗng được nên thêm `FIRST(B)`, rồi B rỗng được nên thêm `FOLLOW(B)`); quên vòng `FOLLOW(S) ⊆ FOLLOW(A) ⊆ FOLLOW(S)` | 24–25 |
| q40 | 6 | table (`mode: text`) | Cùng văn phạm q39, đánh số sản xuất 1 `S → c A`, 2 `S → B d`, 3 `A → a S`, 4 `A → ε`, 5 `B → b A C B`, 6 `B → ε`, 7 `C → e`, 8 `C → ε`. Điền số sản xuất hoặc `-` (lỗi) vào 6 ô: `M[S, b]` = 2 (bẫy: `-`, tưởng S không bắt đầu bằng b); `M[A, e]` = 4; `M[A, c]` = `-` (bẫy: 4); `M[B, d]` = 6; `M[C, b]` = 8; `M[B, e]` = `-` (bẫy: 6). Đề ghi văn phạm là LL(1) | 22 |
| q41 | 3b | single | Theo dạng UW CSE 401 bài 2b. `St → x := e \| Call`, `Call → x ( ) \| go x`. Cách viết lại nào là LL(1) và giữ ngôn ngữ? ✓ `St → x St' \| go x`, `St' → := e \| ( )`. Nhiễu: "Không cần sửa: hai vế phải bắt đầu bằng `x` và `Call` khác nhau" (`M[St, x]` có hai sản xuất); nhân tử trái riêng `Call → x Call' \| go x`, giữ `St` (vẫn xung đột ở `M[St, x]`); `St → x St' \| Call`, `St' → := e \| ( )`, giữ nguyên `Call` (vẫn xung đột ở `M[St, x]`) | 11–14 |
| q42 | 6b | multi | Chọn các văn phạm có bảng M **không** có ô nào chứa ≥ 2 sản xuất khác nhau. (a) ✓ `S → [ A B ]`, `A → x A x \| y`, `B → z B z \| y` (theo dạng UPC bài 4; bẫy: `y ∈ FIRST(A) ∩ FOLLOW(A)` nhưng A không rỗng được nên FOLLOW không dùng). (b) ✗ `S → a S b \| b S a \| ε` (theo dạng Polito, nguồn ghi nhầm là LL(1); `FOLLOW(S) = {a, b, $}` nên `M[S, a]`, `M[S, b]` xung đột). (c) ✓ `P → ( P ) P \| ε` (có ε và P đứng cuối mà vẫn LL(1): `FOLLOW(P) = {), $}`). (d) ✓ `S → A c B`, `A → a \| ε`, `B → b \| ε` (hai ký hiệu rỗng được, `FOLLOW(A) = {c}` tách được). (e) ✗ `S → x T \| y`, `T → U z \| x`, `U → x U \| ε` (tiền tố chung `x` của T lộ ra qua `FIRST(U z) = {x, z}`; ô `M[T, x]` có hai sản xuất). Hai mẹo bị phá: "có ε là đáng ngờ" (c, d), "FIRST ∩ FOLLOW khác rỗng là xung đột" (a). Chấm từng phần | 22 |

**Mức 4 – Vận dụng cao (4)**
| ID | MT | Loại | Ý tưởng | Trang |
|---|---|---|---|---|
| q43 | 3b, 6 | single | Theo dạng Polito bài 4 (biến đổi văn phạm). `A → x A A y \| x A A z \| x y \| y`. Nhân tử trái đúng giải thuật trang 14 được `A → x A' \| y`, `A' → A A A'' \| y`, `A'' → y \| z` (đề cho sẵn kết quả). Kết luận nào đúng? ✓ "Chưa LL(1): ô `M[A', y]` chứa `A' → A A A''` và `A' → y`, vì `y ∈ FIRST(A)`". Nhiễu: "LL(1) vì không còn hai vế phải nào có tiền tố chung"; "Chưa LL(1) do ô `M[A, x]`" (chỉ có `A → x A'`); "Chưa LL(1) do ô `M[A'', y]` vì `y ∈ FOLLOW(A'')`" (A'' không rỗng được) | 14, 22 |
| q44 | 3, 5, 8b | scenario | Theo dạng Stanford 2012 bài 2. Đường dẫn tệp: `F → P / P . e`, `P → id \| id / P` (vd `id / id . e`, `id / id / id . e`). Đã nhân tử trái `P → id P'`, `P' → / P \| ε`. (a) `FOLLOW(P')` = ✓ `{/, .}`; nhiễu `{.}`, `{/, ., $}`, `{$}`. (b) Ô xung đột: ✓ `M[P', /]` chứa `P' → / P` và `P' → ε`; nhiễu `M[P, id]`, `M[P', .]`, "không có ô xung đột". (c) Nguyên nhân `/ ∈ FOLLOW(P')`: ✓ `/` đứng sau `P` thứ nhất trong luật của F; nhiễu: do `P' → / P` tự sinh `/`; do `$ ∈ FOLLOW(F)`; do nhân tử trái sai. (d) Thay luật của F bằng gì để vừa giữ ngôn ngữ vừa LL(1)? ✓ `F → id / P . e`. Nhiễu: `F → P / id . e` (giữ ngôn ngữ nhưng `/` vẫn ở sau P); `F → P . e` (đổi ngôn ngữ: nhận `id . e`); đổi `P → id \| P / id` (giữ ngôn ngữ nhưng đệ quy trái) | 14, 22, 25 |
| q45 | 2, 3, 8c | scenario | Theo dạng Stanford WA2 bài 3b. `A → A b A \| A b \| c`. (a) Khử đệ quy trái: ✓ `A → c A'`, `A' → b A A' \| b A' \| ε`; nhiễu `A' → b A' \| ε` (mất α₁), `A → c A' \| ε` (thêm xâu rỗng: nhầm β = ε), `A' → A b A' \| b A' \| ε`. (b) A' còn tiền tố chung `b`; nhân tử trái: ✓ `A' → b A'' \| ε`, `A'' → A A' \| A'`; nhiễu `A'' → A A' \| ε` (đổi ngôn ngữ), `A' → b A A'' \| ε`. (c) Ô xung đột của văn phạm ở (b): ✓ chỉ `M[A', b]` (`A' → b A''` và `A' → ε`, vì `b ∈ FOLLOW(A')`); nhiễu `M[A'', b]` (ô này có `A'' → A'` điền hai lần, vẫn là **một** sản xuất), `M[A, c]`, "không có". (d) Vì sao không biến đổi nào cứu được: ✓ văn phạm gốc nhập nhằng, xâu ngắn nhất có hai cây là `c b c b`; nhiễu `c b c` (chỉ một cây), `c b c b c` (có hai cây nhưng không ngắn nhất), "không nhập nhằng, chỉ cần đổi sang đệ quy phải". **(d) mở rộng ngoài slide** | 7, 14, 22 |
| q46 | 5b, 6b | multi | **Đánh giá**, theo dạng GATE 2012. `S → x A y S \| y S \| ε`, `A → S \| z`. Một lời giải chép tay có 6 dòng; chọn các dòng **sai**. (a) `FIRST(A) = {x, y, z, ε}` (đúng). (b) `FOLLOW(S) = {$}` ✗ (đúng là `{y, $}`: `FOLLOW(A) = {y}` chảy vào `FOLLOW(S)` qua `A → S`). (c) `FOLLOW(A) = {y}` (đúng). (d) "Ô `M[A, y]` chứa `A → S` hai lần (do `y ∈ FIRST(S)` và do `y ∈ FOLLOW(A)`), nên là ô xung đột" ✗ (một sản xuất). (e) "Ô `M[S, y]` chứa `S → y S` và `S → ε`, nên văn phạm không LL(1)" (đúng). (f) "Ô `M[S, x]` chứa `S → x A y S` và `S → ε`" ✗ (`x ∉ FOLLOW(S)`). Chọn b, d, f. Chấm từng phần | 22, 25 |

### Tự luận
| ID | Đề | Các bước của lời giải (đã kiểm bằng script) |
|---|---|---|
| tl7 | Theo dạng Stanford WA2 bài 4. `S → A x \| y B S`, `A → a B \| ε`, `B → b S c \| A d`. (a) Tính FIRST, FOLLOW. (b) Dựng bảng M, kết luận có LL(1) không. (c) Ghi vết `y b x c a d x`. (d) Ghi vết `y b a x c x`, chỉ ô lỗi và viết thông báo lỗi theo mẫu trang 21 | (a) `FIRST(S) = {a, x, y}`, `FIRST(A) = {a, ε}`, `FIRST(B) = {a, b, d}`; `FOLLOW(S) = {c, $}`, `FOLLOW(A) = {x, d}`, `FOLLOW(B) = {a, d, x, y}`. (b) `M[S, x] = M[S, a] = S → A x`, `M[S, y] = S → y B S`; `M[A, a] = A → a B`, `M[A, x] = M[A, d] = A → ε`; `M[B, b] = B → b S c`, `M[B, a] = M[B, d] = B → A d`; không ô nào có 2 sản xuất → LL(1). (c) 16 dòng, dùng đủ 6 sản xuất, hai lần `A → ε` (bước 6 và 13), nhận. (d) Lỗi ở bước 8 tại `M[B, x]`: "không thể suy dẫn ra xâu bắt đầu bởi x từ B" |
| tl8 | Theo dạng UPC bài 5 ("sửa ít nhất có thể"). `P → k L O e`, `L → i L'`, `L' → , L \| ε`, `O → Q R`, `Q → p \| ε`, `R → p q \| ε`. (a) Tính FIRST, FOLLOW. (b) Dựng bảng, chỉ mọi ô xung đột. (c) Chỉ sửa các luật của `O`, `Q`, `R` (giữ nguyên `P`, `L`, `L'`) để được LL(1); giải thích vì sao ngôn ngữ của `O` không đổi. (d) Dựng lại các hàng mới của bảng, ghi vết `k i , i p q e` và `k i p p e` | (a) `FIRST(L) = {i}`, `FIRST(L') = {,, ε}`, `FIRST(O) = FIRST(Q) = FIRST(R) = {p, ε}`; `FOLLOW(L) = FOLLOW(L') = {p, e}`, `FOLLOW(O) = FOLLOW(R) = {e}`, `FOLLOW(Q) = {p, e}`. (b) Chỉ một ô xung đột: `M[Q, p]` chứa `Q → p` và `Q → ε` (vì `p ∈ FOLLOW(Q)`, do R bắt đầu bằng `p`). Các ô `L' → ε` ở cột `p`, `e` không xung đột. (c) Ngôn ngữ của O gồm đúng 4 xâu `ε`, `p`, `p q`, `p p q`; viết lại `O → p O' \| ε`, `O' → p q \| q \| ε` (bỏ Q, R). `FOLLOW(O') = {e}`, ba vế phải của O' bắt đầu bằng `p`, `q`, rỗng → không xung đột. (d) `k i , i p q e`: 15 dòng, nhận. `k i p p e`: lỗi ở bước 10 tại `M[q, e]` (đỉnh stack là `q` của `O' → p q`, xâu vào còn `e`): "thiếu q" |

**Thang điểm tl7 (10 điểm)**
| Ý | Điểm | Lời giải mẫu | Cũng chấp nhận | Sai hay gặp |
|---|---|---|---|---|
| (a) FIRST | 1,5 | như bảng trên | viết `ε` ở FIRST(A) bằng chữ "rỗng được" | `FIRST(B) = {b}` (quên `B → A d` với A rỗng được); `FIRST(S)` thiếu `x` |
| (a) FOLLOW | 2 | như bảng trên | | `FOLLOW(B)` thiếu `a`, `x` (quên `B` đứng trước `S` trong `S → y B S` và `S → A x` có `FIRST = {a, x}`); `FOLLOW(S)` thiếu `c`; thêm `ε` |
| (b) bảng | 2,5 | 9 ô như trên, còn lại là lỗi | bảng có thêm cột trống | `A → ε` điền vào mọi ô trống của hàng A; `B → A d` chỉ điền cột `a` (quên `d`) |
| (b) kết luận | 0,5 | LL(1) vì không ô nào có 2 sản xuất | | |
| (c) vết | 2,5 | 16 dòng, stack đỉnh bên trái, `#` đáy, `$` cuối xâu | ghi "khớp" thay "push" | đẩy vế phải ngược; quên `c S` dưới đỉnh ở bước 5–8 |
| (d) lỗi | 1 | bước 8, `M[B, x]` | thông báo khác lời nhưng nêu đúng B và x | báo lỗi ở bước 9 tại `M[c, x]` (tưởng `B → A d` rồi `A → ε`) |

**Thang điểm tl8 (10 điểm)**
| Ý | Điểm | Lời giải mẫu | Cũng chấp nhận | Sai hay gặp |
|---|---|---|---|---|
| (a) | 2 | như bảng trên | | `FOLLOW(Q) = {e}` (quên R bắt đầu bằng `p`); `FOLLOW(L) = {e}` (quên O rỗng được nhưng có `p` đứng đầu); thêm `$` vào `FOLLOW(L)` |
| (b) | 2 | chỉ `M[Q, p]` | | báo xung đột ở `M[R, p]` hoặc `M[O, p]` (mỗi ô này chỉ có một sản xuất); báo xung đột ở `M[L', p]` (tưởng có ε là đáng ngờ) |
| (c) sửa | 2,5 | `O → p O' \| ε`, `O' → p q \| q \| ε` | mọi văn phạm LL(1) cho đúng 4 xâu trên, vd `O → p O' \| ε`, `O' → q \| p q \| ε` (đổi thứ tự) hoặc thêm ký hiệu trung gian; chấm bằng cách kiểm 4 xâu và bảng | đổi `R → q \| ε` (đổi ngôn ngữ: mất `p p q`, thêm `q`); `O' → p q \| ε` (mất `p q`); chỉ nhân tử trái Q (`Q → p Q'`, không hết xung đột) |
| (c) giải thích | 1 | liệt kê 4 xâu của O trước và sau | lập luận: Q chọn `p` hay `ε`, R chọn `p q` hay `ε`, 4 tổ hợp | |
| (d) bảng | 1 | hàng O: `M[O, p] = O → p O'`, `M[O, e] = O → ε`; hàng O': cột `p`, `q`, `e` | | `O → ε` điền thêm cột `$` |
| (d) vết | 1,5 | 15 dòng nhận; lỗi bước 10 `M[q, e]` | | báo lỗi tại `M[O', e]` (O' đã thay bằng `p q` ở bước 8) |

## 5. Ngân hàng nhiễu mới (chưa có trong [ch07.md](ch07.md) mục 7)
| Chủ đề | Hiểu sai | Câu bắt |
|---|---|---|
| Nhân tử trái | Chỉ nhìn tiền tố hiện rõ, không thế ký hiệu không kết thúc vào | q41, q42(e), q43 |
| Nhân tử trái | Nhân tử xong không còn tiền tố chung nhìn thấy là LL(1) | q43, q44 |
| Sửa văn phạm | Chỉ sửa ký hiệu có ô xung đột, không tìm luật sinh ra ký hiệu gây xung đột trong FOLLOW | q44(c, d) |
| Sửa văn phạm | Giữ ngôn ngữ là đủ, quên kiểm lại bảng | q44(d), tl8 |
| FOLLOW | Dừng khi gặp vòng phụ thuộc, không lặp tới khi các tập hết đổi | q39, q46(b) |
| Bảng M | Ô có cùng một sản xuất điền hai lần là xung đột | q45(c), q46(d) |
| Bảng M | `FIRST(A) ∩ FOLLOW(A) ≠ ∅` luôn là xung đột, kể cả khi A không rỗng được | q42(a), q43 |
| Bảng M | Điền `A → ε` vào ô có ký hiệu không thuộc FOLLOW(A) | q40, q46(f) |
| Nhập nhằng | Biết độ ưu tiên thì bộ phân tích LL(1) chọn được sản xuất | q38(b) |
| Nhập nhằng | Khử đệ quy trái làm hết nhập nhằng | q38(d, e), q45(d) |
| Vết | Thứ tự sản xuất của LL(1) là suy dẫn phải hoặc thứ tự thu gọn | q37 |

## 6. Kiểm đáp án
Đã gộp vào [web/tools/check-ch07.js](../web/tools/check-ch07.js) (khối "ĐỀ NÂNG CAO"; chạy `node web/tools/check-ch07.js`). Bản nháp ban đầu dựa trên các hàm FIRST, FOLLOW, bảng, vết của [web/tools/check-ch07.js](../web/tools/check-ch07.js); thêm hàm đếm cây và hàm "xung đột = ô có ≥ 2 sản xuất **khác nhau**"). Chạy ngày 19/12/2026: **68/68 kiểm tra đúng** (bản 3, gồm cả 2 văn phạm đề xuất ở N1 và nhiễu mới của q45). Khi viết nội dung sẽ chuyển vào `web/tools/check-ch07.js`.

| Câu | Đã kiểm |
|---|---|
| q37 | Dãy sản xuất trong vết = `S → xAB ; A → yC ; C → w ; B → z` |
| q38 | (d) `M[E', +]` xung đột; khử giữ ngôn ngữ (xâu ≤ 7); (e) `id + id + id` có 2 cây sau khử; (c) `E → E + T \| T` có 1 cây cho `id+id+id` và không LL(1) |
| q39, q40 | 5 ô tập (có `FIRST(A C B)`); văn phạm LL(1); 6 ô bảng |
| q41 | Gốc xung đột `M[St, x]`; đáp án LL(1) và cùng ngôn ngữ; hai cách nhiễu vẫn xung đột |
| q42 | (a), (c), (d) không xung đột; (b) xung đột `M[S, a]`, `M[S, b]`; (e) xung đột `M[T, x]` (văn phạm bản 4); (a) có `y ∈ FIRST(A) ∩ FOLLOW(A)` |
| q43 | Nhân tử trái giữ ngôn ngữ (xâu ≤ 9); xung đột duy nhất `M[A', y]` |
| q44 | `FOLLOW(P') = {/, .}`; xung đột duy nhất `M[P', /]`; `F → id / P . e` cùng ngôn ngữ (xâu ≤ 11) và LL(1); `F → P / id . e` cùng ngôn ngữ nhưng xung đột; `F → P . e` nhận `id . e` (đổi ngôn ngữ); `P → id \| P / id` cùng ngôn ngữ nhưng không LL(1) |
| q45 | (a), (b) giữ ngôn ngữ; nhiễu `A' → b A' \| ε` đổi ngôn ngữ; xung đột duy nhất `M[A', b]`; `M[A'', b]` là cùng một sản xuất điền 2 lần; trong các xâu dài ≤ 4 chỉ `c b c b` có 2 cây; `c b c` 1 cây; `c b c b c` ≥ 2 cây |
| q46 | Đúng/sai của cả 6 dòng |
| tl7 | FIRST, FOLLOW, LL(1); vết nhận 16 dòng; vết lỗi bước 8 tại `M[B, x]` |
| tl8 | FIRST, FOLLOW gốc; xung đột duy nhất `M[Q, p]`; cách sửa cùng ngôn ngữ (xâu ≤ 10) và LL(1), `FOLLOW(O') = {e}`; ba cách sửa sai (`R → q \| ε`, `O' → p q \| ε`, chỉ nhân tử trái Q) đều bị script bắt; vết 15 dòng nhận; vết lỗi bước 10 tại `M[q, e]` |

**Giới hạn:** "cùng ngôn ngữ" kiểm bằng cách so mọi xâu tới độ dài 5–11 (ghi ở từng dòng), lời giải sẽ nêu lập luận tổng quát. Phát biểu q38(a) ("nhập nhằng thì có ô xung đột") là định lý, không kiểm bằng script; lời giải nêu lý do: hai suy dẫn trái khác nhau của cùng một xâu phải rẽ nhánh ở cùng một ký hiệu A với cùng ký hiệu đang xét, nên cả hai sản xuất cùng nằm trong một ô. q38(b) là lập luận, không tính toán.

## 7. Cách hiển thị
- Giữ quy ước của [ch07.md](ch07.md) mục 9: `#` đáy stack, `$` cuối xâu, đỉnh stack bên trái, `push` nghĩa là khớp.
- Văn phạm q44 dùng `/` và `.` làm ký hiệu kết thúc. Đề ghi rõ "`/` và `.` là ký hiệu kết thúc", vì `/` dễ bị đọc nhầm thành dấu phân cách.
- q40: ô gõ số sản xuất hoặc `-`, như q25.
- Thẻ `tags` mới: `tien-to-an` (q41, q43), `nhap-nhang-ll1` (q38, q45). Dùng lại: `nhan-tu-trai`, `follow`, `bang-phan-tich`, `xung-dot-ll1`, `khu-de-quy-trai`, `vet-phan-tich`.
- Thêm vào thẻ K6 một hộp "Lỗi hay nhầm": ô có một sản xuất điền hai lần không phải xung đột.

## 8. Quyết định đã chốt (19/12/2026)
Bạn duyệt theo đúng các đề xuất (lời duyệt: "thực hiện blueprint 7 nâng cao", sau khi xem mục 10 bản 3):
1. **q38, q45(d)** giữ, ghi nhãn "mở rộng ngoài slide" trong `explanation`.
2. **q42** ở lại Bài 7 (kết luận qua ô bảng, không dùng điều kiện hình thức của Bài 8); đổi văn phạm (d), (e) theo N1.
3. **Không thêm câu mức 1.** q43 giữ mức 4.
4. **File nguồn:** commit cả PDF và `.htm` trong `refs/ch07-nang-cao/`. Script nháp gộp vào `web/tools/check-ch07.js`.
5. **N3:** giữ bản sửa tl8 và q39 của bản 2.
6. Đề tiếng Việt: chưa có; bổ sung khi bạn gửi đề vào `refs/`.

## 9. Lịch sử sửa
| Bản | Ngày | Nội dung |
|---|---|---|
| 1 | 19/12/2026 | Bản đầu: 10 câu trắc nghiệm, 2 tự luận |
| 2 | 19/12/2026 | Tự soát lần 1. Sửa: (1) **tl8 trùng tl4** (cùng khử đệ quy trái danh sách `L → L , i \| i`) → đổi nguồn xung đột sang FOLLOW (`Q → p \| ε` đứng trước `R → p q \| ε`), cách sửa là gộp O, Q, R; (2) **q39 có hai dòng cùng đáp án** (`FOLLOW(S) = FOLLOW(A)`, chép được) → thay dòng `FOLLOW(S)` bằng `FIRST(A C B)`. Hai sửa này **đổi văn phạm / đổi ô hỏi nhưng chưa hỏi bạn** (làm trước khi có quy tắc sửa mới của AGENTS.md): chờ bạn xác nhận, xem N3 ở mục 10 |
| 3 | 19/12/2026 | Soát lại theo quy trình mới của AGENTS.md (đọc câu thật trong `web/data/ch07.js`, `ch08.js`; chạy `coverage-audit`, ghi R28–R52 vào [nguon-ngoai-coverage.md](nguon-ngoai-coverage.md)). Claude tự sửa (chỉ đổi phương án nhiễu, lời văn): q45(a) thay nhiễu `A → c \| c A'` (cùng ngôn ngữ, gây mơ hồ) bằng `A → c A' \| ε`; mục 1 ghi Bài 8 tl4 đã có dạng tiền tố ẩn. Chờ bạn: N1, N3 ở mục 10 |
| 4 | 19/12/2026 | Bạn duyệt. Áp N1: q42(d) đổi thành `S → A c B`, `A → a \| ε`, `B → b \| ε`; q42(e) đổi thành `S → x T \| y`, `T → U z \| x`, `U → x U \| ε` (đã chạy script). Giữ bản sửa N3. Trạng thái ĐÃ DUYỆT |

## 10. Kết quả rà soát (bản 3)
Theo mục "Rà soát đề…" của [AGENTS.md](../AGENTS.md). Đã đọc: blueprint này, [ch07.md](ch07.md), [ch07-coverage.md](ch07-coverage.md), [ch08.md](ch08.md), và **văn phạm thật của mọi câu** trong `web/data/ch07.js` (q01–q36, tl1–tl6), `web/data/ch08.js` (q01–q30, tl1–tl4). Đã chạy `assessment-validity-checker` và `coverage-audit` (R28–R52).

Bộ câu đo: kỹ năng tính tay của Bài 7 trên văn phạm lạ, và khả năng **phán đoán** khi biến đổi xong vẫn chưa LL(1). Câu nào cũng phải tính hoặc lập luận.

### Nặng
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| N1 | q42(d), q42(e) | **Trùng câu Bài 8.** (d) `S → A B`, `A → a \| ε`, `B → b \| ε` dùng đúng hai luật A, B của ch8-q18(e) (`S → A \| B`, cùng A, B). (e) `S → A b \| c`, `A → c A \| ε` chỉ khác ch8-q18(c) (`A → a A \| ε`) đúng một ký hiệu, mà đáp án ngược nhau: sinh viên nhớ ch8-q18 sẽ chọn theo trí nhớ | Đổi văn phạm (đã chạy script): (d) `S → A c B`, `A → a \| ε`, `B → b \| ε` (không xung đột); (e) `S → x T \| y`, `T → U z \| x`, `U → x U \| ε` (xung đột `M[T, x]`, tiền tố `x` lộ ra qua FIRST(U z)) | **Đã sửa** ở bản 4, bạn đồng ý |
| N2 | q45(a) | **Đáp án mơ hồ.** Nhiễu `A → c \| c A'` thực ra cùng ngôn ngữ với gốc (script), chỉ "sai" vì không theo công thức trang 7 | Thay bằng `A → c A' \| ε` (thêm xâu rỗng; script: khác ngôn ngữ) | **Đã sửa** (chỉ đổi phương án nhiễu) |
| N3 | tl8, q39 | Bản 2 đã đổi văn phạm tl8 và ô hỏi của q39 mà chưa hỏi bạn | Giữ bản 2 (đề xuất, vì bản 1 trùng tl4 và có hai ô cùng đáp án) hoặc hoàn về bản 1 | Bạn đồng ý giữ bản 2 |

### Vừa
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| V1 | q41 | Cùng **dạng** với ch8-tl4 (tiền tố ẩn qua `Variable`, `FuncIdent`), khác văn phạm. Mục 1 bản cũ ghi như dạng chưa có | Giữ: q41 là câu luyện ngắn ở Bài 7, tl4 là tự luận Bài 8. Đã sửa mục 1 | **Đã sửa** (lời văn) |
| V2 | q43 | Mức 4 hay 3: chỉ một ô cần xét, nhưng phải hai bước (FIRST(A A A''), rồi đối chiếu) | Giữ mức 4; nếu bạn thấy là mức 3 thì phân bố thành 6/3 | Đề xuất, không đổi |
| V3 | q44, q45 | Trong scenario, đáp án phần trước gợi ý phần sau | Cố ý theo thứ tự lời giải; khi viết nội dung, mỗi phần chỉ hiện sau khi trả lời phần trước, như các scenario cũ | Không cần sửa |

### Nhẹ
| # | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| L1 | tl8 | Phần `L → i L'`, `L' → , L \| ε` giống danh sách của ch7-q25 (`L → E L'`, `L' → , E L' \| ε`) | Chỉ là bối cảnh, không hỏi gì về L; chấp nhận | Không sửa |
| L2 | tl7, tl8 | Văn phạm toàn ký hiệu một chữ, dễ đọc nhầm | Khi viết nội dung: đánh số sản xuất, viết ký hiệu không kết thúc in hoa như các câu cũ | Ghi cho giai đoạn 8 |

### Các tiêu chí không có lỗi
| Tiêu chí | Kết quả |
|---|---|
| Đáp án mơ hồ (ngoài N2) | q44(d): `F → P / id . e` cũng giữ ngôn ngữ nhưng không LL(1); đề hỏi "vừa giữ ngôn ngữ vừa LL(1)" nên đáp án duy nhất. tl8(c) có nhiều lời giải đúng → chấm theo 4 xâu và bảng |
| Lộ đáp án | q39 và q40 dùng chung văn phạm; đề q40 không hiện tập nào của q39. Không câu trắc nghiệm nào dùng văn phạm của tl7, tl8 |
| Sai mức Bloom | Câu ngoài slide (q38, q45(d)) ở mức 3–4 |
| Đoán bừa | q40 dùng 5 mã. q42 phá hai mẹo. q46 có 3 đúng 3 sai |
| Thiếu chi tiết | Mọi câu chọn đã ghi đủ phương án nhiễu; không có câu cloze |
| Tự luận | tl7, tl8 có thang điểm 10, lời giải mẫu, "Cũng chấp nhận", sai hay gặp kèm kết quả sai cụ thể |
| Chấm điểm | `partial` có trong `web/js/quiz-engine.js` (dòng 27); dùng cho q38, q42, q46 |
| Độ phủ nguồn | `coverage-audit` đợt 2: sau khi duyệt bản này, khoảng trống trong slide còn R34 (sửa thành LL(1) không thêm ký hiệu mới) và R39 (EBNF); để lần sau |
