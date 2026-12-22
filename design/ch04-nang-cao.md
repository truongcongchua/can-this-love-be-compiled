# Đề nâng cao Bài 4 – BNF, EBNF và sơ đồ cú pháp

Trạng thái: **ĐÃ DUYỆT** (22/12/2026, bản 2). Nội dung: `web/data/ch04.js`. Bổ sung cho [ch04.md](ch04.md) (đã duyệt).
Kiểm đáp án: `node web/tools/check-ch04-nang-cao.js`.

## 0. Nguồn và mức độ tin cậy
| Nguồn | Mức đọc được | Lời giải | Dùng cho |
|---|---|---|---|
| [Pattis (UC Irvine), chương 1 "EBNF"](https://ics.uci.edu/~pattis/ICS-31/lectures/ebnf.pdf) | toàn văn phần bài tập; phần chữ sau khi trích hơi xáo trộn | chỉ có cho bài ôn cuối mục, không có cho bài cuối chương | q22, q23 (bài 1, 2), q25 (bài ôn 3), q28 (bài 5), q29 (bài 7), q34 (bài 6) |
| [Rhodes CS301, đề thi 11/2004, câu A3](https://www.cs.ru.ac.za/compilerbook/Courseware/courses/exam/exam04.pdf) | toàn văn phần đã trích | không | q30 (văn phạm EBNF tự mô tả, viết lại không dùng siêu ký hiệu) |
| [CSCI 305, bài giảng 4](https://csci305.github.io/lectures/l04_grammars.html) | toàn văn, trừ hình sơ đồ | có | không dùng: dạng đã có ở q13, q14, q16, tl1 |
| [Terry, *Compilers and Compiler Generators*, ch. 5](https://staff.polito.it/silvano.rivoira/LingTrad/CompilersGenerators/cha05s.htm) | nửa đầu nguyên văn, bài 5.11–5.22 chỉ có tóm tắt | không | ý tưởng thiết kế cú pháp từ mô tả của tl3 |
| Slide Bài 4, xem bằng ảnh tr.6–7, 9–16, 20–25 | toàn bộ các trang này | | q31–q33, tl4 |

Câu lấy theo dạng nào thì ghi trong mục 4; ví dụ đều viết mới. Phần còn lại (q24, q26, q27, q31–q33, tl4) là dạng bài thường gặp, **do Claude soạn**. Hai PDF Pattis và Rhodes lưu ở [refs/ch04-nang-cao/](../refs/ch04-nang-cao/README.md). Không tìm thấy đề tiếng Việt có lời giải.

## 1. Vì sao quiz hiện tại còn dễ
| Dạng | Đã có | Còn thiếu |
|---|---|---|
| So sánh hai mô tả EBNF | q14 (chọn một bản đúng) | Tự tìm xâu phân biệt; một ngôn ngữ có nhiều cách viết đúng; quan hệ bao hàm |
| Cận lặp `m`, `n` | q15 (xét một xâu) | Đếm số xâu; đổi cận lặp sang BNF |
| Đọc sơ đồ | q12, q16: một vòng lặp, đường quay lui rỗng hoặc chỉ có dấu `,` | Đường quay lui có nhiều nút, có rẽ nhánh; đọc đúng chiều mũi tên |
| Thiết kế từ mô tả | q21, tl1: lặp đơn giản | Danh sách có luật riêng cho phần tử cuối; ràng buộc chẵn, tối đa; điều EBNF không diễn tả được |
| Ký hiệu trùng siêu ký hiệu | chỉ nhắc ở thẻ K2 | EBNF mô tả chính EBNF |
| KPL | q17, tl2: lỗi hay gặp nhất | Mảng nhiều chiều, dấu một ngôi, lệnh rỗng trước `ELSE`; nhập nhằng ở `<Factor>`; mở rộng cú pháp KPL |

## 2. Mục tiêu bổ sung
| ID | Mục tiêu | Mức |
|---|---|---|
| MT2b | Quyết định hai biểu thức EBNF có cùng ngôn ngữ không, đưa ra xâu phân biệt | Vận dụng |
| MT2c | Đổi EBNF có lặp lồng tùy chọn và cận lặp sang BNF thuần | Vận dụng |
| MT4b | Phát hiện và gỡ nhập nhằng trong BNF KPL mức token (mức cây suy dẫn là phần **mở rộng**) | Vận dụng cao |
| MT5b | Đọc sơ đồ có đường quay lui chứa nút | Vận dụng |
| MT6b | Thiết kế, mở rộng cú pháp từ mô tả; nhận ra giới hạn của EBNF | Vận dụng cao |

## 3. Phân bố
| Mức | Câu mới | Số |
|---|---|---|
| 3 Vận dụng | q22–q28, q31, q34, tl4 | 9 + 1 |
| 4 Vận dụng cao | q29, q30, q32, q33, tl3 | 4 + 1 |

Loại: 4 multi, 2 table, 2 single, 1 cloze, 4 scenario, 2 tự luận. Sau bổ sung: 34 câu trắc nghiệm + 4 tự luận.

## 4. Danh sách câu
✓ là đáp án đúng. Phần sau dấu hai chấm ở phương án là `why`, **không** hiển thị trong phương án. Đề nhắc lại: `[ ]` có hoặc không, `{ }` lặp 0 hay nhiều lần, `( )` gom nhóm như ở tr.8, `{ X }₁³` lặp từ 1 đến 3 lần.

### q22 · multi (partial) · mức 3 · MT2b · tr.6
`a`, `b` là ký hiệu kết thúc. Biểu thức nào sinh **đúng bằng** ngôn ngữ của `{ a | b }`?
- ✓ `{ { a } { b } }`
- ✓ `{ a } { b { a } }`
- ✓ `{ [ a ] [ b ] }`
- `{ a } { b }`: thiếu `ba`.
- `[ { a | b } b ]`: thiếu `a`, vì xâu khác rỗng luôn kết thúc bằng `b`.
- `{ a | b b } [ b ]`: thiếu `ba`, vì `b` lẻ chỉ được đứng cuối.

### q23 · table · mức 3 · MT2b · tr.6
Gọi `L1`, `L2` là ngôn ngữ của hai biểu thức. Gõ `BANG` (L1 = L2), `CON` (L1 nằm trong L2, không bằng), `CHUA` (L1 chứa L2, không bằng), `KHAC` (mỗi bên có xâu mà bên kia không có).

| | L1 | L2 | Đáp án | Xâu phân biệt |
|---|---|---|---|---|
| 1 | `x { y x }` | `{ x y } x` | BANG | |
| 2 | `[ x ] [ y ]` | `[ x \| y ]` | CHUA | `xy` |
| 3 | `{ x } [ y ]` | `{ x [ y ] }` | KHAC | `y` và `xyx` |
| 4 | `[ x [ y ] ]` | `[ x ] [ y ]` | CON | `y` |
| 5 | `{ x \| y x }` | `{ [ y ] x }` | BANG | |

### q24 · single · mức 3 · MT2b · tr.6
`<Ma> ::= { a | b }₁² [ - { c }₂³ ]`. Có bao nhiêu xâu khác nhau?
- ✓ 18: phần đầu 2 + 4 = 6 cách; phần sau 1 (bỏ qua) + 2 = 3 cách.
- 12: quên trường hợp bỏ qua `[ ]`.
- 21: cho phần đầu lặp 0 lần (7 × 3).
- 8: cộng 6 + 2 thay vì nhân.

### q25 · cloze · mức 3 · MT2c · tr.6–7
`<Lenh> ::= di { <Buoc> [ trai | phai ] } { '!' }₁³`. Hoàn thành BNF thuần:
```
<Lenh> ::= 'di' <Duong> <Nhan>
<Duong> ::= {{b1}} | ε
<Re>    ::= 'trai' | 'phai' | {{b2}}
<Nhan>  ::= '!' <Nhan2>
<Nhan2> ::= {{b3}} | ε
<Nhan3> ::= {{b4}}
```
- b1 ∈ {**`<Buoc> <Re> <Duong>`**, `<Buoc> <Duong> <Re>`, `<Buoc> <Re>`}
- b2 ∈ {**`ε`**, `<Re>`, `<Buoc>`}
- b3 ∈ {**`'!' <Nhan3>`**, `'!' <Nhan2>`, `<Nhan3>`}: phương án hai không còn cận trên, phương án ba chỉ tới 2 dấu.
- b4 ∈ {**`'!' | ε`**, `'!' <Nhan3> | ε`, `'!'`}: phương án ba mất trường hợp đúng 2 dấu.

### q26 · multi (partial) · mức 3 · MT5b · tr.17–18
```
Loc:
──► (loc) ──►┬──► [Dk] ──►┬──► (.) ──►
             ▲            │
             │            ├──► (va) ───►┐
             │            └──► (hoac) ─►┤
             │                          ▼
             ├◄──── (khong) ◄───────────┤
             └◄──── (bỏ qua) ◄──────────┘
```
Luật nào tương đương với sơ đồ?
- ✓ `loc <Dk> { va [ khong ] <Dk> | hoac [ khong ] <Dk> } .`
- ✓ `loc { <Dk> ( va | hoac ) [ khong ] } <Dk> .`
- `loc [ khong ] <Dk> { ( va | hoac ) [ khong ] <Dk> } .`: nhận `loc khong Dk .`, nhưng `khong` chỉ nằm trên đường quay lui.
- `loc <Dk> { ( va | hoac ) [ khong <Dk> ] } .`: nhận `loc Dk va .`.
- `loc <Dk> { { va | hoac } [ khong ] <Dk> } .`: nhận `loc Dk Dk .`.

### q27 · table · mức 3 · MT5b · tr.17–18
Nối mỗi sơ đồ với EBNF tương đương. Mã: `K1` = `a { b a }`, `K2` = `{ a b }`, `K3` = `{ b a }`, `K4` = `a { a } b`, `K5` = `{ a } b`, `K6` = `a [ b ] { a [ b ] }`.
```
D1: ──►┬──► (a) ──►┬──►      D2: ──►┬──────────────────►┬──►
       ▲           │                ▲                   │
       └─── (b) ◄──┘                └── (b) ◄── (a) ◄───┘

D3: ──►┬──► (a) ──►┬──► (b) ──►
       ▲           │
       └───────────┘

D4: ──►┬──► (a) ──►┬──► (b) ────►┬──►
       ▲           └── (bỏ qua) ►┤
       └─────────────────────────┘
```
Đáp án: D1 `K1`, D2 `K2`, D3 `K4`, D4 `K6`. Bẫy: đọc đường quay lui của D2 từ trái sang phải (ra `K3`); quên D3 phải qua `a` ít nhất một lần (ra `K5`). `K3`, `K5` là mã thừa.

### q28 · multi (partial) · mức 3 · MT6b · tr.6
Danh sách `X`: một phần tử viết `X`; hai phần tử viết `X va X`; từ ba trở lên thì các phần tử cách nhau bởi `,`, riêng hai phần tử cuối cách nhau bởi `va` (vd `X , X , X va X`). Luật nào đúng?
- ✓ `X [ { , X } va X ]`
- ✓ `X | X { , X } va X`
- ✓ `X [ va X | , X { , X } va X ]`
- `X { , X } [ va X ]`: thừa `X , X`.
- `X { , X } va X`: thiếu `X`.
- `X { , X } { va X }`: thừa `X va X va X`.

### q29 · scenario · mức 4 · MT6b · tr.6–7
Khung dữ liệu: đúng một `H` ở đầu, đúng một `E` ở cuối, ở giữa là 0 hay nhiều đoạn theo thứ tự bất kỳ. Đoạn dữ liệu là hai ký hiệu `D`. Đoạn thoại là 1 đến 3 ký hiệu `V` rồi đúng một `C`.
- (a) multi: khung hợp lệ? ✓ `H E` · ✓ `H D D V C E` · ✓ `H V V V C V C E` · `H D V C D E` · `H V V V V C E` · `H D D C E`.
- (b) single: EBNF nào đúng?
  - ✓ `H { D D | { V }₁³ C } E`
  - `H { D D } { { V }₁³ C } E`: bắt mọi đoạn dữ liệu đứng trước, mất `H V C D D E`.
  - `H { { D } | { V }₁³ C } E`: nhận `H D E`.
  - `H { D D | { V C }₁³ } E`: mất `H V V C E`.
- (c) single: thêm yêu cầu nào thì **không** văn phạm BNF hay EBNF nào mô tả được, kể cả khi dùng đệ quy?
  - ✓ Khung có dạng `H`, rồi `n` ký hiệu `D`, `n` ký hiệu `V`, `n` ký hiệu `C`, rồi `E`, với cùng một `n` tùy ý: phi ngữ cảnh không so được ba số đếm.
  - Khung có dạng `H`, rồi `n` ký hiệu `D`, `n` ký hiệu `C`, rồi `E`: đệ quy `<X> ::= D <X> C | D C`.
  - Khung chỉ có `D` ở giữa, số `D` chia hết cho 3: `H { D D D } E`.
  - Khung có tối đa 5 đoạn: dùng cận lặp.

### q30 · scenario · mức 4 · MT3, MT6b · tr.3, 6
EBNF mô tả vế phải của chính nó; `ten` và `chuoi` là từ tố (vd `<A>` là `ten`, `'x'` là `chuoi`):
```
<Ve>   ::= <Day> { '|' <Day> }
<Day>  ::= <Phan> { <Phan> }
<Phan> ::= ten | chuoi | '[' <Ve> ']' | '{' <Ve> '}'
```
- (a) single: bỏ hết dấu nháy ở luật `<Phan>`, thành `ten | chuoi | [ <Ve> ] | { <Ve> }`, thì sao?
  - ✓ Ngoặc trở thành siêu ký hiệu: `<Phan>` sinh được `ε`, và không xâu nào của ngôn ngữ còn chứa ngoặc.
  - Không đổi, vì tr.6 nói EBNF không cần nháy.
  - Luật sai cú pháp nên không sinh được xâu nào.
  - Chỉ mất các xâu có ngoặc lồng nhau, còn ngoặc một tầng vẫn được.
- (b) multi: vế phải nào đúng cú pháp theo ba luật trên? ✓ `{ [ <A> ] 'x' }` · ✓ `<A> | [ 'x' | <B> ]` · `<A> |` · `[ ]` · `{ <A> ]`.
- (c) single: BNF thuần **cùng ngôn ngữ và không nhập nhằng**?
  - ✓ `<Ve> ::= <Day> '|' <Ve> | <Day>`, `<Day> ::= <Phan> <Day> | <Phan>`, giữ nguyên `<Phan>`.
  - `<Day> ::= <Phan> <Day> | ε`, còn lại như trên: nhận vế trống như ở `<A> |`.
  - Thay `'[' <Ve> ']'` và `'{' <Ve> '}'` trong `<Phan>` bằng `<Ve> | ε`: nhầm ngoặc được mô tả với siêu ký hiệu, mất `[ <A> ]`.
  - `<Ve> ::= <Ve> '|' <Ve> | <Day>`, `<Day>` như bản đầu: cùng ngôn ngữ nhưng `<A> | <A> | <A>` có 2 cây.

### q31 · multi (partial) · mức 3 · MT4 · tr.11–14
Chỉ xét **cú pháp**. Lệnh nào hợp lệ theo BNF KPL?
- ✓ `WHILE n > 0 DO BEGIN n := n - 1; ; END`: hai `;` liền nhau kẹp một lệnh rỗng (luật 47, 55).
- ✓ `m(. i .)(. j + 1 .) := -k * 2`: luật 92 cho nhiều cặp chỉ số; dấu `-` đứng đầu biểu thức (luật 76).
- ✓ `IF a = b THEN ELSE x := 2`: sau `THEN` là lệnh rỗng.
- `x := a * -1`: sau `*` phải là `<Factor>`, mà `<Factor>` không bắt đầu bằng dấu.
- `m(. 1, 2 .) := 0`: mỗi cặp `(. .)` chứa đúng một biểu thức.
- `WHILE n DO n := n - 1`: `<Condition>` bắt buộc có phép so sánh.

### q32 · scenario · mức 4 · MT4b · tr.11–14
Đề in các luật 38, 56, 57, 58, 65, 66, 75–93 (đã sửa chính tả luật 88).
- (a) single: lệnh `x := y` có bao nhiêu cây suy dẫn từ `<AssignSt>`? ✓ 6: vế trái 2 cách (luật 56 với `<Indexes> ⇒ ε`, hoặc 57), vế phải 3 cách (luật 86–38, 87–90–93, 88–91–66) · 1 · 2 (chỉ thấy vế trái) · 3 (chỉ thấy vế phải).
- (b) single: cách sửa nào giữ nguyên ngôn ngữ của `<AssignSt>` và `<CallSt>`, và `x := y` chỉ còn 1 cây?
  - ✓ Bỏ luật 57 và 38, đổi luật 91 thành `<FunctionApplication> ::= TK_IDENT SB_LPAR <Expression> <Arguments2> SB_RPAR`.
  - Bỏ luật 57 và 38: `y` vẫn là `<Variable>` hoặc `<FunctionApplication>`, còn 2 cây.
  - Bỏ luật 57, 38 và 66: mất `CALL WRITELN`, vì `<CallSt>` cũng dùng `<Arguments>`.
  - Bỏ luật 56 và 38: mất phép gán cho phần tử mảng, và `y` vẫn còn 2 cách.
- (c) single: sau khi sửa như (b), khi gặp `x := y`, làm sao biết `y` là hằng, biến hay hàm không tham số?
  - ✓ Tra bảng ký hiệu ở pha ngữ nghĩa: cả ba đều là `TK_IDENT`, cú pháp không phân biệt được.
  - Nhìn thêm một token sau `y`: `;` đứng sau cả ba loại.
  - Bộ từ vựng trả về ba loại từ tố khác nhau: KPL chỉ có một loại `TK_IDENT`.
  - Không thể biết, nên KPL cấm hàm không tham số: trái với `READI` ở tr.15.

### q33 · scenario · mức 4 · MT6b · tr.10, 20
Mở rộng KPL: một khai báo biến có thể nêu nhiều tên, vd `VAR a, b: INTEGER; c: CHAR;`.
- (a) multi: bộ luật nào đúng? (các luật 06, 17, 18 giữ nguyên trừ khi nêu)
  - ✓ `<VarDecl> ::= TK_IDENT <Idents> SB_COLON <Type> SB_SEMICOLON`, `<Idents> ::= SB_COMMA TK_IDENT <Idents> | ε`
  - ✓ `<VarDecl> ::= TK_IDENT SB_COMMA <VarDecl> | TK_IDENT SB_COLON <Type> SB_SEMICOLON`
  - Như bản đầu nhưng `<Idents> ::= SB_COMMA <Idents> | ε`: nhận `VAR a , : INTEGER ;`.
  - Như bản đầu nhưng `<Idents> ::= SB_COMMA TK_IDENT | ε`: tối đa hai tên.
  - Giữ luật 19, thêm `<VarDecls> ::= SB_COMMA <VarDecl> <VarDecls>`: dấu `,` rơi vào sau `;`, không có `VAR a, b: INTEGER;`.
- (b) single: trên nhánh `vardcl` tr.20, thêm nút `( , )` vào đường nào? ✓ Từ ngay sau `IDENTIFIER` quay về ngay trước `IDENTIFIER` · Từ sau `type` về trước `IDENTIFIER` · Từ sau `;` về trước `IDENTIFIER` · Từ sau `IDENTIFIER` tới sau dấu `:`.
- (c) single: thêm lệnh `REPEAT <Statements> UNTIL <Condition>`. Nhận xét nào đúng?
  - ✓ `REPEAT UNTIL x > 0` hợp lệ, và thân nhiều lệnh không cần `BEGIN … END`: vì `<Statements>` tự lặp và mỗi lệnh có thể rỗng.
  - Thân nhiều lệnh phải bọc trong `BEGIN … END` như `WHILE`: `WHILE` cần vì thân là `<Statement>`.
  - Bắt buộc có `;` ngay trước `UNTIL`: `;` ở đó được phép (lệnh rỗng) nhưng không bắt buộc.
  - Thân phải có ít nhất một lệnh khác rỗng.

### q34 · single · mức 3 · MT6b · tr.6
Số tiền viết liền nhau, có dấu chấm ngăn từng nhóm ba chữ số, không có số 0 thừa ở đầu: `0`, `75`, `1.000`, `12.345.678` đúng; `1000`, `012`, `1.00` sai. `<K>` là chữ số `1`–`9`, `<C>` là chữ số `0`–`9`.
- ✓ `0 | <K> [ <C> ] [ <C> ] { '.' <C> <C> <C> }`
- `0 | <K> { <C> } { '.' <C> <C> <C> }`: nhận `1000`.
- `<C> [ <C> ] [ <C> ] { '.' <C> <C> <C> }`: nhận `012`.
- `0 | <K> [ <C> ] [ <C> ] { '.' <K> <C> <C> }`: không nhận `1.000`.

### tl3 · tự luận · mức 4 · MT6b, MT2c, MT5b · tr.6–7, 17–18
Ngôn ngữ mới có lệnh nạp thư viện. `import` nạp một hay nhiều mục cách nhau bởi `,`; mỗi mục là một tên, có thể kèm `as` và tên mới. Trước `import` có thể có `from` và tên thư viện. Riêng khi có `from`, thay cho danh sách mục được viết `*` (nạp tất cả), và khi đó không kèm mục nào khác. Tên là từ tố `id`.
1. Viết EBNF. 2. Đổi sang BNF thuần đệ quy phải. 3. Vẽ sơ đồ cú pháp. 4. Bạn cùng lớp viết `[ from id ] import ( '*' | <Ds> )`. Bản này sai ở đâu? Nêu xâu sai và cho biết còn xâu sai nào khác không.

Lời giải:
- (1) `<Nap> ::= [ from id ] import <Ds> | from id import '*'`; `<Ds> ::= <Muc> { , <Muc> }`; `<Muc> ::= id [ as id ]`.
- (2) `<Nap> ::= 'import' <Ds> | 'from' id 'import' <Dich>`; `<Dich> ::= '*' | <Ds>`; `<Ds> ::= <Muc> <Duoi>`; `<Duoi> ::= ',' <Muc> <Duoi> | ε`; `<Muc> ::= id <As>`; `<As> ::= 'as' id | ε`.
- (3)
```
Nap: ──►┬──► (import) ──► [Ds] ─────────────────────────►┬──►
        │                                                ▲
        └──► (from) ──► (id) ──► (import) ──►┬──► [Ds] ─►┤
                                             └──► (*) ──►┘

Ds:  ──►┬──► (id) ──►┬──► (as) ──► (id) ──►┬──►┬──►
        ▲            └──── (bỏ qua) ──────►┘   │
        └───────────────── ( , ) ◄─────────────┘
```
- (4) Nhận thừa `import *`; đó là xâu sai duy nhất, vì mọi trường hợp còn lại trùng với (1).

| Ý chấm (10đ) | Điểm |
|---|---|
| (1) danh sách ≥ 1 mục, `as` tùy chọn, `*` chỉ đi với `from` (mỗi ý 1đ) | 3 |
| (2) không còn `[ ]`, `{ }`; có đủ nhánh `ε`; đệ quy phải | 3 |
| (3) đường quay lui qua `,`; đường tắt qua `as`; `*` không tới được từ nhánh không có `from` | 2 |
| (4) nêu `import *` (1đ), lập luận không còn xâu khác (1đ) | 2 |

Cũng chấp nhận: `import <Ds> | from id import ( '*' | <Ds> )`; tách nhánh thay vì dùng ký hiệu phụ; tên ký hiệu khác; gộp `Ds` vào sơ đồ chính. Lỗi hay gặp: `{ <Muc> , }` (nhận `import` trống, không nhận mục cuối không có dấu phẩy); quên nhánh `ε` của `<As>`.

| Câu con | Loại | ✓ | Nhiễu |
|---|---|---|---|
| tl3.1 Câu nào hợp lệ? | multi | `import a as x, b` · `from m import a, b` · `from m import *` | `from m import *, a` · `import a as` · `from m a` |
| tl3.2 EBNF nào đúng? | single | bản (1) | `[ from id ] import <Ds> [ '*' ]` · `from id import ( '*' \| <Ds> )` · `[ from id import '*' ] \| import <Ds>` |
| tl3.3 Bản của bạn cùng lớp? | single | Thừa đúng một câu, câu có `*` mà không có `from` | Thiếu `import a` · Thừa `from m import *, a` · Đúng, chỉ viết gọn hơn |

### tl4 · tự luận · mức 3 · MT4 · tr.9–16
Bản nháp đếm số âm trong 5 số nhập từ bàn phím:
```
PROGRAM DemAm;
CONST N = 5;
TYPE Day = ARRAY (. N .) OF INTEGER;
VAR a: Day; i: INTEGER; d: INTEGER;
FUNCTION laAm(x: INTEGER): INTEGER;
BEGIN
  IF (x < 0) THEN laAm := 1; ELSE laAm := 0
END;
BEGIN
  FOR i := 1 TO N DO a(. i .) := READI;
  d := 0
  FOR i := 1 TO N DO d := d + laAm(a[i]);
  CALL WRITEI(d)
END.
```
1. Tìm mọi lỗi **cú pháp**, ghi số luật BNF bị vi phạm. 2. Viết lại chương trình đúng. 3. Muốn KPL chấp nhận `ARRAY (. N .)` thì sửa luật nào, và phần kiểm nào chuyển sang ngữ nghĩa?

Lời giải:
- (1) Năm lỗi: `ARRAY (. N .)` (luật 34 đòi `TK_NUMBER`); `(x < 0)` (luật 68, 89: trong ngoặc phải là biểu thức, không phải điều kiện); `;` trước `ELSE` (luật 60: `<ElseSt>` đứng ngay sau `<Statement>`); thiếu `;` giữa `d := 0` và `FOR` (luật 47); `a[i]` (luật 92 dùng `(. .)`).
- (2) Sửa đúng năm chỗ đó, còn lại giữ nguyên.
- (3) Đổi luật 34: thay `TK_NUMBER` bằng `<Constant2>`. Ngữ nghĩa phải kiểm định danh đó là hằng nguyên dương.

| Ý chấm (10đ) | Điểm |
|---|---|
| (1) mỗi lỗi 1đ (0,5 chỉ đúng chỗ, 0,5 nêu đúng luật); mỗi lỗi "bịa" trừ 0,5 | 5 |
| (2) chương trình đúng cú pháp | 3 |
| (3) sửa đúng luật 34 (1đ); nêu phép kiểm ngữ nghĩa (1đ) | 2 |

Cũng chấp nhận: `(x) < 0`; bọc `BEGIN laAm := 1; END` trước `ELSE`; thêm `;` trước `END`; ở (3) thêm một luật `… SB_LSEL TK_IDENT SB_RSEL …` bên cạnh luật 34. Không phải lỗi: `N` làm cận `FOR`; thiếu `;` trước `END`; `READI` không có `CALL`.

| Câu con | Loại | ✓ | Nhiễu |
|---|---|---|---|
| tl4.1 Lỗi nào có thật? | multi (partial) | năm lỗi trên, nêu theo **vị trí** (dòng `TYPE`; điều kiện của `IF`; trước `ELSE`; sau `d := 0`; chỉ số ở lời gọi `laAm`) | cận `FOR` là hằng `N` · thiếu `;` trước `END` cuối · thiếu `CALL` trước `READI` |
| tl4.2 Dòng `IF` đúng? | single | `IF x < 0 THEN laAm := 1 ELSE laAm := 0` | giữ ngoặc · giữ `;` · dùng `return` |
| tl4.3 Sửa luật nào để có `ARRAY (. N .)`? | single | luật 34, thay `TK_NUMBER` bằng `<Constant2>` | luật 33 · luật 45 · luật 02 |

## 5. Ngân hàng nhiễu mới
`{ a } { b }` bằng `{ a | b }`; bỏ qua `[ ]` khi đếm; đổi cận lặp thành đệ quy không chặn; đọc đường quay lui ngược chiều mũi tên; nút trên đường quay lui cũng có ở lần đầu; EBNF không bao giờ cần nháy; EBNF diễn tả được mọi ràng buộc đếm; dấu một ngôi đứng được ở mọi chỗ; điều kiện KPL được bọc ngoặc; `;` kết thúc lệnh (thay vì ngăn cách lệnh).

## 6. Kiểm đáp án
Chạy ngày 22/12/2026: **126/126 đúng**, khoảng 1 giây. 12 phép cuối đọc thẳng phương án trong `web/data/ch04.js` rồi so với `answer`.

| Câu | Cách kiểm |
|---|---|
| q22, q23, q25, q28 | liệt kê mọi xâu tới 7–11 ký hiệu, so tập; mỗi nhiễu có xâu phản ví dụ |
| q24 | đếm trực tiếp; các nhiễu 12 và 21 cũng tính lại |
| q26, q27, q33(b), tl3 (3) | mã hóa sơ đồ thành đồ thị, duyệt mọi đường vào–ra, so với EBNF. D1–D4 mỗi sơ đồ chỉ khớp đúng một mã |
| q29, q34 | so EBNF với mô tả bằng lời (viết độc lập thành biểu thức chính quy) trên mọi xâu tới 9 ký hiệu |
| q30, q32 | so ngôn ngữ và đếm cây suy dẫn tới 6 token |
| q31, tl4 | parser KPL của `check-ch04.js`; tl4 thử riêng từng lỗi, chỉ còn một lỗi thì vẫn bị từ chối |
| q33(a), tl3 | so ngôn ngữ tới 10–11 token, kể cả bản "cũng chấp nhận" |

Giới hạn: so ngôn ngữ và đếm cây chỉ tới độ dài đã ghi, lời giải phải kèm lập luận. q32 lược `-`, `/`, `TK_CHAR` khi so ngôn ngữ (đóng cùng vai trò với `+`, `*`, `TK_NUMBER`). q34 rút chữ số còn `0`, `1`. **Chỉ lập luận, không có script:** q29(c), q32(c), q33(c), tl4 (3).

## 7. Cách hiển thị
Như Bài 4 gốc: `::=`, sơ đồ ASCII, `(t)` và `[NT]`. Cận lặp viết `{ X }₁³`. `<Ve>`, `<Day>`… viết không dấu để dễ gõ. Thẻ `tags`: thêm `nang-cao`, `tuong-duong-ebnf`, `sieu-ky-hieu`, `mo-rong-kpl`; dùng lại `ebnf`, `bnf`, `chuyen-doi-bnf-ebnf`, `so-do-cu-phap-bnf`, `kpl-bnf`, `nhap-nhang`. Mọi `explanation` ghi "theo dạng …" hoặc "do Claude soạn".

## 8. Quyết định đã chốt (22/12/2026)
Bạn duyệt cả bốn đề xuất dưới đây.
1. **Sửa `ch4-q20`(a) và thẻ K5 đang chạy trên web.** Hai chỗ này nói sơ đồ `block` tr.20 vẽ nhầm `:` thay cho `;`. Xem lại slide phóng to thì **các vị trí đó đều là `;`**; chỉ nhãn `funcdol` là gõ sai thật. K5 còn ghi nhánh hàm "thiếu `; block ;`", cũng không đúng: nhánh hàm nối vào phần `; block ;` của thủ tục. Đề xuất: phương án (a) chỉ còn "gõ sai nhãn `funcdcl` thành `funcdol`" (vẫn là phương án đúng), sửa bảng K5 và mục 11.6 của `ch04.md`.
2. **Tải nguồn vào `refs/ch04-nang-cao/`?** Đề xuất tải 2 PDF: Pattis và đề Rhodes 2004. Các nguồn còn lại chỉ ghi link.
3. **Phần mở rộng ngoài slide:** đếm cây ở q30(c), q32(a–b) (khái niệm của Bài 3), giới hạn phi ngữ cảnh ở q29(c) (Bài 3), bảng ký hiệu ở q32(c) (Bài 10). Đề xuất giữ, ghi nhãn trong `explanation`.
4. **`partial: true`** cho q22, q26, q28, q31, q33(a), tl4.1. Đề xuất bật.

## 9. Lịch sử sửa
Bản 2 (22/12/2026), bạn duyệt: sửa `ch4-q20`(a), K5, mục 11.6 của `ch04.md`; tải 2 PDF; viết nội dung web. Khi viết: q29(c) đổi ngữ cảnh hai phương án nhiễu cho rõ nghĩa (đáp án giữ nguyên); sơ đồ `Nap` của tl3 vẽ tách hai nhánh.

Bản 1 (22/12/2026): bản đầu. Các lỗi ở mục 10 ghi "đã sửa" được sửa ngay khi soạn, trước khi trình.

## 10. Kết quả rà soát
Theo skill `assessment-validity-checker`. Bộ câu đo việc **đọc, so sánh, chuyển đổi và thiết kế** mô tả cú pháp; không câu nào trả lời được chỉ bằng nhớ slide.

| Mức | Câu | Lỗi | Cách sửa | Trạng thái |
|---|---|---|---|---|
| Nặng | `ch4-q20`(a), K5 (bộ cũ) | Đáp án đúng chứa một nhận định sai về slide tr.20 | Mục 8, điểm 1 | đã sửa (bạn đồng ý) |
| Nặng | q31 → tl4 | Bản nháp q31 dùng `IF (a > b)` và `; ELSE`, trùng hai lỗi của tl4 | Đổi sang `* -1`, `(. 1, 2 .)`, điều kiện thiếu so sánh | đã sửa |
| Nặng | tl3.1 → tl3.3 | Câu con 1 nêu `import *` là sai, chính là đáp án ý 4 | Thay bằng `from m a` | đã sửa |
| Nặng | q25 b2 | Lựa chọn `<Duong>` cho cùng ngôn ngữ với `ε` nên cũng đúng | Thay bằng `<Buoc>` | đã sửa |
| Vừa | q27 | Chỉ có 4 mã cho 4 sơ đồ thì dùng loại trừ | Thêm hai mã thừa K3, K5 | đã sửa |
| Vừa | tl4.1 → tl4.2 | Web hiện các câu con cùng lúc; nêu lỗi bằng lời thì lộ cách sửa | tl4.1 nêu theo vị trí. Vẫn gợi ý một phần, phải đổi web mới hết | giảm nhẹ |
| Vừa | q33(b) | Vòng lặp quanh dấu `,` giống `ch4-q16` | Giữ: ở đây phải chọn **vị trí** trên sơ đồ KPL có sẵn vòng khác | không sửa |
| Vừa | q32 | Cùng chủ đề với Bài 8 (luật 56–57, 86–89 vi phạm LL(1)) | Giữ: Bài 8 hỏi điều kiện LL(1), ở đây hỏi số cây và cách sửa | không sửa |
| Nhẹ | q32(b) → q32(c) | Ý (b) cho thấy hàm không tham số bị gộp vào `<Variable>` | Giữ, (c) nối tiếp (b) | không sửa |
| Nhẹ | q23 | 2 trong 5 hàng là `BANG` | Giữ: đủ cả bốn mã | không sửa |

Đáp án mơ hồ: ngoài q25 b2, không thấy thêm. Rà soát do chính Claude làm trên đề do Claude soạn, **chưa có người khác soát**.
