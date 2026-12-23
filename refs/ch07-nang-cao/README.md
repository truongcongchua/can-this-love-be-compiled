# Nguồn đề LL(1) cho đề nâng cao Bài 7

Tải ngày 19/12/2026 để dùng lâu dài (trang gốc có thể bị gỡ hoặc đổi chỗ). Dùng cho [design/ch07-nang-cao.md](../../design/ch07-nang-cao.md). Bản quyền thuộc trường hoặc trang gốc; chỉ dùng để tham khảo dạng đề, câu trong web đều viết lại bằng văn phạm mới.

"Trích chữ" = `pdftotext` đọc được chữ (cần cho việc tìm kiếm). Lời giải của nguồn ngoài có thể sai, nên mọi đáp án lấy từ đây vẫn phải kiểm bằng script.

| File | Nguồn gốc | Lời giải | Trích chữ | Nội dung LL(1) | Đã dùng |
|---|---|---|---|---|---|
| `stanford-cs143-2012-midterm-sol.pdf` | [Stanford CS143, Summer 2012, Midterm Solutions](https://web.stanford.edu/class/archive/cs/cs143/cs143.1128/handouts/210S%20CS143%20Midterm%20Solutions.pdf) | có | được | Bài 2: văn phạm email, nhân tử trái rồi xung đột FOLLOW. Bài 4: LL theo suy dẫn trái; nhập nhằng và LL(1) | q37, q38, q44 |
| `stanford-cs143-2026-wa2-sol.pdf` | [Stanford CS143, Written Assignment 2 Solutions](https://stanford.edu/class/cs143/handouts/WA2sol.pdf) | có | được | Bài 3: nhân tử trái, khử đệ quy trái. Bài 4: FIRST/FOLLOW, bảng, vết | q45, tl7 |
| `stanford-cs143-2011-practice-midterm-sol.pdf` | [Stanford CS143, Summer 2011, Practice Midterm](https://web.stanford.edu/class/archive/cs/cs143/cs143.1118/handouts/200_Practice_Midterm.pdf) | có | được | Bài 2: văn phạm LISP, sửa thành LL(1) không thêm ký hiệu mới | chưa |
| `upc-parsing-problems-2022.pdf` | [UPC, Exercises on Compilers (J. Cortadella)](https://www.cs.upc.edu/~cl/_downloads/e416659fa0a53e435d7ef98d93b895a1/parsing_Problems.pdf) | không | được | Bài 3–6: nullable, FIRST/FOLLOW, bảng, sửa tối thiểu | q42(a), tl8 |
| `uw-cse401-22au-ll-worksheet-sol.pdf` | [UW CSE 401, 22au, LL Worksheet Solutions](https://courses.cs.washington.edu/courses/cse401/22au/sections/04-LL-worksheet-soln.pdf) | có | được | Bài 1: FIRST/FOLLOW (không thêm `$`). Bài 2: kiểm LL(1) ba văn phạm | q41 |
| `psu-cs321-2010-practice-midterm-sol.pdf` | [Portland State CS 321, 2010, Practice Midterm Solutions](https://web.cecs.pdx.edu/~apt/cs321_2010/practice1sol.pdf) | có (không kèm đề) | được | Bài 3: khử đệ quy trái và nhân tử trái, viết hàm đệ quy xuống | chưa (hợp Bài 9) |
| `ucdavis-ecs142-sample-midterm.pdf`, `ucdavis-ecs142-sample-midterm-sol.pdf` | [UC Davis ECS 142, 1997, đề](https://www.cs.ucdavis.edu/~pandey/Teaching/ECS142/Exams/sample.midterm.pdf) và [lời giải](https://www.cs.ucdavis.edu/~pandey/Teaching/ECS142/Exams/sample.midterm.sol.pdf) | có | một phần: văn phạm là ảnh | Bài 1: FIRST/FOLLOW, bảng, hai câu "có LL(1) không" | chưa (phải xem bằng mắt) |
| `umich-firstfollow-ll.pdf` | [Michigan, FIRST and FOLLOW sets (2007)](https://web.eecs.umich.edu/~weimerw/2008-415/reading/FirstFollowLL.pdf) | bài giảng | được | Cách tính FIRST/FOLLOW, dựng bảng | tham khảo |
| `gate2012-q1-testbook.htm`, `gate2012-q2-testbook.htm` | Testbook, GATE CS 2012: [câu FIRST/FOLLOW](https://testbook.com/question-answer/the-first-and-follow-sets-for-the-non-terminals-a--609269e39163d5f074e221db), [câu ô bảng E1–E3](https://testbook.com/question-answer/the-appropriate-entries-for-e1-e2-and-e3-are--609269e39163d5f074e221dc) | có | trang HTML | `S → aAbB \| bAaB \| ε`, `A → S`, `B → S` | q46 |
| `gate2021-testbook.htm` | [Testbook, GATE CS 2021 lần 1](https://testbook.com/question-answer/consider-the-following-context-free-grammar-where--6033a363dca9055539ea9af5) | có | trang HTML; bảng là ảnh | `S → d a T \| R f`, `T → a S \| b a T \| ε`, `R → c a T R \| ε` | q39, q40 |
| `polito-firstfollows.htm`, `polito-manipulating-grammars.htm` | Polito: [First & Follows](https://staff.polito.it/silvano.rivoira/FormalLanguagesCompilers/Homeworks/FirstFollows.htm), [Manipulating Grammars](https://staff.polito.it/silvano.rivoira/FormalLanguagesCompilers/Homeworks/ManipulatingGrammars.htm) | không | trang HTML | Câu chọn FIRST/FOLLOW, khử đệ quy trái, nhân tử trái. **Có chỗ sai**, xem mục 0 của blueprint | q42(b), q43 |

## Không tải được
| Nguồn | Lý do |
|---|---|
| Arizona CS 453, midterm 2011 | 403 |
| Purdue CS 502, midterm 2009 | 404 |
| IIT Kharagpur, Compiler CT1 (2025, 2026) | máy chủ từ chối kết nối |
| GeeksforGeeks, GATE 2006 Q58 và GATE 2012 Q52 | 404 |
| UW CSE 401, phiếu bài tập 18au, 18sp | phải đăng nhập tài khoản UW (đã xóa trang đăng nhập tải nhầm) |
| Lund EDAN65 | máy chủ từ chối (đã ghi ở [ch03-nang-cao](../../design/ch03-nang-cao.md)) |
