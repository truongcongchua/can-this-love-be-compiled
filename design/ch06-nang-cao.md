# Đề nâng cao Bài 6 – Phân tích cú pháp trên xuống có quay lui

Trạng thái: **ĐÃ DUYỆT** (22/12/2026, bản 4, gồm 6 câu con). Nội dung: `web/data/ch06.js`. Bổ sung cho [ch06.md](ch06.md) (đã duyệt).
Kiểm đáp án: `node web/tools/check-ch06-nang-cao.js` (44/44).

## 0. Nguồn và mức độ tin cậy
| Nguồn | Mức đọc được | Dùng cho |
|---|---|---|
| [comp.compilers 94-10-151](https://compilers.iecc.com/comparch/article/94-10-151) (1994, một câu hỏi, không có lời giải) | đọc toàn văn | q25 (văn phạm `S → cAd`, `A → a \| ab`, xâu `cabd`) |
| Dragon Book, bài tập về `S → aSa \| aa` ([thảo luận comp.compilers](https://groups.google.com/g/comp.compilers/c/Rr78g1zK6mE)) | **chỉ có đoạn trích của công cụ tìm kiếm**, trang không mở được; số bài (4.13) chưa kiểm | q26 (kết quả do script kiểm, không dựa vào nguồn) |
| Còn lại | dạng bài thường gặp, **do Claude soạn** | q27–q34, tl4, tl5 |

Không tải file nào về `refs/`. Không tìm thấy đề tiếng Việt có vết hình trạng `(s, i, α, β)`.

## 1. Vì sao quiz hiện tại còn dễ
| Dạng | Đã có | Còn thiếu |
|---|---|---|
| Vết hình trạng | q10, q11, q15–q18, tl2, tl3: chủ yếu đi **xuôi** | Đi **ngược** (từ `D₁` suy ra phần còn lại), nhận ra hình trạng không thể xuất hiện |
| Bất biến của hai stack | q03 (chỉ nhớ) | Quan hệ giữa `i`, `D₁`, `D₂` |
| Thứ tự sản xuất | q21, q23 | Vế `ε`, nhân tử trái; so quay lui đầy đủ với quay lui cục bộ |
| Tính dừng | q09, q22 (đệ quy trái gián tiếp, ẩn sau `ε` bên phải) | Vòng đơn `S → A → S`, ẩn sau `A → ε` bên trái; chọn trong nhiều văn phạm |
| Báo lỗi | q20 | Phân biệt `i` lúc dừng với vị trí xa nhất đã tới |
| Tự thiết kế | không có | Khử đệ quy trái rồi chạy giải thuật (tl5) |

## 2. Mục tiêu bổ sung
| ID | Mục tiêu | Mức |
|---|---|---|
| MT5b | Suy luận ngược trên hình trạng và dùng bất biến để kiểm một vết | Vận dụng cao |
| MT7b | Dự đoán tác động của cách viết văn phạm (thứ tự vế, nhân tử trái, khử đệ quy trái) lên vết và kết quả | Vận dụng cao |
| MT7c | Phân biệt quay lui đầy đủ (slide) với quay lui cục bộ (**vượt slide**) | Phân tích |

## 3. Phân bố
| Mức | Câu mới | Số |
|---|---|---|
| 3 Vận dụng | q25, q27, q30, tl4 | 3 + 1 |
| 4 Vận dụng cao | q26, q28, q29, q31, q32, q33, q34, tl5 | 7 + 1 |

Sau bổ sung: 34 câu trắc nghiệm + 5 tự luận.

## 4. Danh sách câu
Dấu ✓ là đáp án đúng. Chữ trong ngoặc hoặc sau dấu hai chấm ở phương án sai là phần `why`, **không** hiển thị trong phương án. Số hiệu sản xuất là số thứ tự viết trong đề. Mọi vết dùng 8 quy tắc ở thẻ K5.

### q25 · single · mức 3 · MT7b · tr.9
`1. S → cAd`, `2. A → a`, `3. A → ab`, xâu `cabd`. Giải thuật của slide cho kết quả gì?
- ✓ Đoán nhận, `h = 13`: thử `A → a`, lệch ở `d`, lùi đầu đọc, thử `A → ab`.
- Báo sai, vì `A → a` đã khớp nên `A` không được thử lại. (Đó là quay lui cục bộ.)
- Đoán nhận, `h = 12`. (Ghi lựa chọn đã bỏ.)
- Chỉ đoán nhận được nếu đổi chỗ hai vế của `A`.

### q26 · scenario · mức 4 · MT7c · tr.9, 22
`1. S → aSa`, `2. S → aa`.
- (a) single: giải thuật của slide với `aaaaaa`? ✓ đoán nhận, `h = 112` · báo sai · đoán nhận, `h = 111` · lặp vô hạn.
- (b) multi: **mở rộng ngoài slide.** Bộ phân tích khác: mỗi vế trái là một hàm; hàm thử các vế theo thứ tự, **trả về ngay** ở vế đầu tiên khớp, và nơi gọi **không được** yêu cầu nó thử vế khác. Trong các độ dài dưới đây, `aⁿ` nào được nhận (đọc hết xâu)? ✓ `n = 2` · `n = 3` · ✓ `n = 4` · `n = 6` · ✓ `n = 8` · `n = 10`.
- (c) single: phát biểu nào nói đúng về khả năng thử lại của hai bộ? ✓ Bộ của slide lưu mọi lựa chọn trong `D₁` nên quay lại được cả ký hiệu không kết thúc đã khớp xong · Bộ cục bộ không lùi đầu đọc bao giờ · Hai bộ đánh số sản xuất khác nhau · Văn phạm nhập nhằng.

### q27 · cloze · mức 3 · MT5b · tr.15, 17, 22
Văn phạm `H`: `1. S → aTb`, `2. S → aTc`, `3. T → bT`, `4. T → d`; xâu `abdc`. Một hình trạng `q` trong vết có `D₁ = S₂aT₁bT₂`. Điền:
- `i =` choices `2 / 3 / 4` → **3**
- `D₂ =` choices `dc# / db# / Tc#` → **dc#**
- Nếu giải thuật thành công mà không lùi lại qua hình trạng này, `h =` choices `234 / 134 / 23` → **234**

### q28 · multi (partial) · mức 4 · MT5b · tr.17–21
Văn phạm `H`, xâu `abbdc`. Chọn các hình trạng **có** xuất hiện trong vết.
- ✓ `(b, 5, S₁aT₁bT₁bT₂d, b#)`
- ✓ `(b, 2, S₁a, Tb#)`
- ✓ `(q, 4, S₂aT₁bT₁b, Tc#)`
- `(q, 2, S₂aT₂, dc#)`: đúng dạng nhưng không xảy ra, vì ở vị trí 2 `T₁` thành công nên `T₂` không được thử.
- `(q, 4, S₁aT₁bT₁bT₂, bTb#)`: đổi `T₁` sang `T₂` mà quên thay `D₂`.
- `(q, 1, S₂, aTb#)`: `D₂` vẫn là vế phải của `S₁`.

### q29 · multi (partial) · mức 4 · MT5b · tr.15, 17
Ở mọi hình trạng `q` hoặc `b` của một vết bất kỳ, phát biểu nào **luôn đúng**?
- ✓ Các ký hiệu kết thúc trong `D₁`, đọc từ đáy, là đúng `i − 1` ký hiệu đầu của `w`.
- ✓ Ghép các ký hiệu kết thúc trong `D₁` với `D₂` (bỏ `#`) được một dạng câu trái.
- ✓ `h(D₁)` là dãy sản xuất của một suy dẫn trái ra dạng câu trái đó.
- Số phần tử của `D₁` bằng `i − 1`. (Quên các `Aⱼ`.)
- Đỉnh `D₂` luôn là ký hiệu không kết thúc hoặc `#`.
- Ở trạng thái `b`, `D₁` không còn ký hiệu kết thúc nào.

### q30 · single · mức 3 · MT2, MT7b · tr.4, 22
`1. S → aSbS`, `2. S → bSaS`, `3. S → ε`, xâu `abab`. Giải thuật trả về `h` nào?
- ✓ `12333`
- `13133` (phân tích trái của cây **còn lại**)
- `12313` (không sinh ra `abab`)
- Cả `12333` và `13133`, vì xâu có hai cây.

### q31 · multi (partial) · mức 4 · MT3 · tr.10, 14
Văn phạm nào **có ít nhất một xâu vào** làm giải thuật không dừng? Vế phải thử theo thứ tự viết.
- `S → aSb | aS | ε`
- ✓ `S → A | a`, `A → S | b`
- `S → (S)S | ε`
- ✓ `S → AB`, `A → ε`, `B → Sb | c`
- `S → aSS | b`

### q32 · scenario · mức 4 · MT7 · tr.29
`1. S → i=E;`, `2. E → v+E`, `3. E → v`, xâu `i=v+;`.
- (a) single: khi giải thuật báo sai, `i` bằng? ✓ 1 · 3 · 5 · 6.
- (b) single: giá trị `i` **lớn nhất** mà giải thuật từng ở trạng thái `b`? ✓ 5 · 3 · 4 · 6.
- (c) single: **mở rộng ngoài slide.** Muốn báo lỗi gần đúng chỗ mà vẫn quay lui, nên làm gì? ✓ Ghi lại `i` lớn nhất từng gặp lỗi khớp và báo ở đó khi thất bại · Báo ngay ở lần `SAI` đầu tiên · Báo `i` lúc dừng · Đảo thứ tự hai vế của `E`.

### q33 · multi (partial) · mức 4 · MT7b · tr.8, 22
`P`: `1. S → Ab`, `2. A → ε`, `3. A → aA`. `Q`: `1. S → Ab`, `2. A → aA`, `3. A → ε`. Đếm mọi hình trạng kể cả hình trạng đầu; xâu sai đếm tới hình trạng `b` cuối. Chọn phát biểu đúng.
- ✓ Với `aab`, `Q` tốn ít hình trạng hơn `P` (11 và 13).
- ✓ Với `b`, `P` tốn ít hình trạng hơn `Q` (5 và 7).
- ✓ Với `aa`, hai bên tốn bằng nhau (19).
- Với `aab`, hai bên tốn bằng nhau (13).
- `Q` luôn nhanh hơn vì vế `ε` được thử sau cùng.

### q34 · table (số) · mức 4 · MT7b · tr.9, 29
`N`: `1. S → abcd`, `2. S → abce`. `F` (đã đặt nhân tử chung): `1. S → abcT`, `2. T → d`, `3. T → e`. Điền số hình trạng (cách đếm như q33, ghi trong đề).

| Xâu | N | F |
|---|---|---|
| `abce` | 15 | 10 |
| `abcd` | 7 | 8 |

Nhận xét trong lời giải: đặt nhân tử chung bỏ việc đọc lại `abc`, nhưng thêm một bước mở rộng nên `abcd` chậm hơn một bước.

### tl4 · tự luận · mức 3 · MT5 · tr.17–22
`1. S → Ac`, `2. A → aAb`, `3. A → a`, `4. A → ε`, xâu `aabc`. Ghi vết kèm mã quy tắc, tính `h`, kiểm lại bằng suy dẫn trái.

Lời giải: 21 hình trạng; `h = 123`; `S ⇒ Ac ⇒ aAbc ⇒ aabc`. Vết đầy đủ do script in ra.

| Ý chấm (10đ) | Điểm |
|---|---|
| Đi sâu `A₁` tới `A₁A₁A₁`, thử tiếp `A₂`, `A₃` khi `SAI` | 3 |
| Hai bước `LUI` và một bước `LEN` đúng thứ tự | 3 |
| Kết thúc đúng `(t, 5, S₁A₁aA₂abc, ε)` | 2 |
| `h = 123` và suy dẫn trái kiểm lại | 2 |

Cũng chấp nhận: D1 viết `S1`, `A1`; gộp `NHAN` với hình trạng cuối; ghi tên quy tắc bằng chữ. Lỗi hay gặp: coi `A₃ → ε` là thất bại; quên `LUI` trước khi đổi lựa chọn (ra `i` lớn hơn thật).

### tl5 · tự luận · mức 4 · MT3, MT7b · tr.4, 10, 14
`1. E → E − n`, `2. E → n`, xâu `n−n`. (a) Vì sao không chạy được giải thuật? (b) Khử đệ quy trái, đánh số theo thứ tự vế đệ quy trước `ε`. (c) Ghi vết trên văn phạm mới, tính `h`. (d) So `h` với phân tích trái theo văn phạm gốc; muốn dùng cho văn phạm gốc thì cần gì?

Lời giải: (a) `(q,1,E₁,E−n#) ⊢ (q,1,E₁E₁,E−n−n#) ⊢ …`, `i` đứng yên. (b) `1. E → nF`, `2. F → −nF`, `3. F → ε`. (c) 10 hình trạng, `h = 123`, cuối `(t, 4, E₁nF₁−nF₂, ε)`. (d) Theo gốc, phân tích trái là `12`; hai dãy thuộc hai văn phạm và cây khác hình (lệch phải thay vì lệch trái), nên phải dựng lại cây gốc: mỗi lần dùng luật 2 của văn phạm mới ứng với một lần dùng luật 1 của gốc, rồi một lần luật 2.

| Ý chấm (10đ) | Điểm |
|---|---|
| (a) chỉ ra lặp, đầu đọc không tiến | 2 |
| (b) văn phạm đúng, đánh số đúng | 2 |
| (c) vết và `h` | 4 |
| (d) `12`, và giải thích khác cây | 2 |

Cũng chấp nhận: tên khác cho `F` (vd `E'`). Đề đã cố định thứ tự đánh số nên chỉ có một `h`.

### Câu con của tl4, tl5 (bổ sung bản 4, **đã duyệt** 22/12/2026)
Đều là `single`; phương án đầu (✓) là đáp án đúng. Lời `why` nằm trong `web/data/ch06.js`.

| Câu con | Hỏi | ✓ | Phương án nhiễu |
|---|---|---|---|
| tl4.1 | Hình trạng ngay sau lần đầu khớp `b` | `(q, 4, S₁A₁aA₁aA₃b, bc#)` | `(q, 4, S₁A₁aA₂ab, c#)` · `(q, 4, S₁A₁aA₁aεb, bc#)` · `(q, 3, S₁A₁aA₁aA₃b, bc#)` |
| tl4.2 | Quy tắc từ lần `SAI` đầu tiên tại `i = 4` tới `THU` kế tiếp | `LUI, LEN, LUI, THU` | `LEN, LUI, LEN, THU` · `LUI, THU` · `LUI, LEN, THU` |
| tl4.3 | Kết quả | 21 hình trạng, `h = 123` | (21, `1223`) · (17, `123`) · (17, `1223`) |
| tl5.1 | Văn phạm sau khử đệ quy trái | `E → nE'`, `E' → −nE'`, `E' → ε` | đánh số `ε` trước · `E' → −n` không lặp · đổi chỗ α và β |
| tl5.2 | `h` của `n−n` | `123` | `1233` · `1223` · `13` |
| tl5.3 | Phân tích trái theo văn phạm gốc, vì sao khác `h` | `12`, hai cây khác hình | trùng `h` · `21` · không có vì đệ quy trái |

## 5. Ngân hàng nhiễu mới
Quay lui đầy đủ = quay lui cục bộ; trạng thái nhất quán thì chắc chắn xuất hiện; `D₁` chỉ chứa ký hiệu kết thúc; xâu nhập nhằng thì trả mọi cây; đặt nhân tử chung luôn giảm số bước; `i` lúc báo lỗi là chỗ sai; `h` trên văn phạm đã khử đệ quy trái là phân tích trái của văn phạm gốc.

## 6. Kiểm đáp án
| Câu | Script kiểm | Kết quả |
|---|---|---|
| q25 | nhận, `h`, số `LUI`/`THU`, bản cục bộ | đúng |
| q26 | độ dài 1–8 cho cả hai bộ, `h` | đúng |
| q27, q28 | hình trạng có/không trong vết | đúng |
| q29 | ba tính chất của `i`, `D₁`, `D₂` trên 7 vết; hai nhiễu bị phản ví dụ | đúng |
| q30 | liệt kê mọi phân tích trái, `h` trả về | đúng |
| q31 | chạy 15 xâu ngắn, giới hạn 3000 bước | đúng |
| q32–q34 | số hình trạng, `i` xa nhất | đúng |
| tl4, tl5 | vết đầy đủ; văn phạm gốc không dừng | đúng |

Giới hạn: "không dừng" là vượt 3000 bước, "dừng" mới thử trên 15 xâu; lời giải phải lập luận (mỗi vòng lặp dẫn về cùng ký hiệu mà `i` không tăng). Ở q29, script không kiểm tính chất dạng câu trái và `h`, hai ý này suy ra từ quy tắc `MR`/`KHOP`/`LUI`/`LEN`. Phương án (c) của q26, (c) của q32 và (d) của tl5 là lập luận, không kiểm bằng script.

## 7. Cách hiển thị
Như Bài 6 gốc. Thẻ `tags` mới: `quay-lui-cuc-bo`, `bat-bien`. Ô của q34 là số gõ tay.

## 8. Quyết định đã chốt (22/12/2026)
Duyệt theo đúng các đề xuất:
1. q28: đáp án đúng thứ ba đổi thành `(q, 4, S₂aT₁bT₁b, Tc#)`.
2. q34: bỏ dòng `abcx`.
3. Phần ngoài slide (q26b–c, q32c): giữ, ghi nhãn "mở rộng ngoài slide".
4. q28, q29, q31, q33: bật `partial`.
5. Không tải nguồn vào `refs/`, chỉ ghi link.

## 9. Lịch sử sửa
Bản 1 (22/12/2026): bản đầu.

Bản 2 (22/12/2026), sau rà soát, Claude tự sửa (không đổi văn phạm, dạng câu, đáp án đúng): phương án nhiễu của q26(b), q28, q29, q33; lời dẫn q26(c); ghi rõ phần `why` không hiển thị; cột "Cũng chấp nhận" của tl5.

Bản 3 (22/12/2026), bạn duyệt: đổi một đáp án đúng của q28, bỏ dòng `abcx` của q34.

Bản 4 (22/12/2026): ghi 6 câu con của tl4, tl5 (bản 3 thiếu), rà soát và sửa lời dẫn, phương án nhiễu; không đổi đáp án đúng.

## 10. Kết quả rà soát
| Mức | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Nặng | q28 → q27 | Một phương án nhiễu của q28 chép nguyên `i` và `D₂` của q27 | Thay bằng `(q, 2, S₂aT₂, dc#)` | đã sửa |
| Vừa | q28 → q27 | Đáp án đúng `(q, 4, S₂aT₁bT₁bT₂, dc#)` vẫn gợi ý `D₂ = dc#` cho q27 | Thay bằng `(q, 4, S₂aT₁bT₁b, Tc#)` | đã sửa (bạn đồng ý) |
| Vừa | q33 | Đáp án đúng đều có số liệu, nhiễu thì không | Thêm nhiễu có số liệu | đã sửa |
| Vừa | q26(b), q29 | Nhiễu ít hoặc vô lý, dễ đoán | Thêm `n = 3, 10`; thay nhiễu "lùi về vị trí 1" | đã sửa |
| Vừa | q31(d) | Cùng ý "ẩn qua ε" với q22 (khác văn phạm, lần này ε đứng trước) | Giữ | không sửa |
| Vừa | q34 | Phải chạy 6 vết, gõ 6 số: quá nặng tay | Bỏ dòng `abcx` | đã sửa (bạn đồng ý) |
| Nhẹ | q25 → q26(c), q29 → q27 | Câu này gợi nguyên tắc cho câu kia (khác văn phạm) | Giữ | không sửa |
| Nhẹ | q32(a) | Gần ý với q20 (lỗi báo ở `i = 1`), chỉ để dẫn sang (b) | Giữ | không sửa |

### Rà soát 6 câu con (bản 4)
| Mức | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Nặng | tl5.3 → tl5.2 | Phương án nhiễu chứa sẵn `123` | Viết lại bằng lời | đã sửa |
| Vừa | tl5.2 → tl5.3 | Phương án nhiễu chứa sẵn `12` | Thay bằng `1233` | đã sửa |
| Vừa | tl4.2 → tl4.3 | Lời dẫn nói tầng giữa đổi sang `A → a` | Hỏi theo bước `SAI`, `THU` | đã sửa |
| Vừa | tl4.3, tl5.1 | 3/4 phương án cùng số hình trạng; nhiễu vô lý | Chia 2 × 2; thay hai nhiễu | đã sửa |
| Vừa | tl4, tl5 | Web hiện mọi câu con cùng lúc nên phương án gợi ý bài làm trên giấy (nhất là văn phạm ở tl5.1) | Làm đề ra giấy trước khi đọc câu con; sửa hẳn phải đổi web | không sửa |

Đáp án mơ hồ: không thấy. Rà soát do chính Claude làm trên đề do Claude soạn, **chưa có người khác soát**.
