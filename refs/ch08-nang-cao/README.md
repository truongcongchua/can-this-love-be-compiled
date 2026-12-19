# Nguồn đề LL(k) cho đề nâng cao Bài 8

Tải ngày 19/12/2026 để dùng lâu dài (trang gốc có thể bị gỡ hoặc đổi chỗ). Dùng cho [design/ch08-nang-cao.md](../../design/ch08-nang-cao.md). Bản quyền thuộc trường hoặc trang gốc; chỉ dùng để tham khảo dạng đề, câu trong web đều viết lại bằng văn phạm mới.

"Trích chữ" = `pdftotext` đọc được chữ. Nhiều file dưới đây mất ký hiệu `→`, `ε` khi trích, nên văn phạm đã được xem bằng mắt. Lời giải của nguồn ngoài có thể sai, nên mọi đáp án lấy từ đây vẫn phải kiểm bằng script.

| File | Nguồn gốc | Lời giải | Trích chữ | Nội dung LL(k) | Đã dùng |
|---|---|---|---|---|---|
| `toronto-csc488-2015-final-exam.pdf` | [Toronto CSC488, final 04/2015](https://www.cs.toronto.edu/~pdm/csc488/winter2019/tests/csc488h1s2015.final.exam.pdf) | không (bản lời giải 404) | được, mất ký hiệu; đã xem bằng mắt | Bài 1: `A → aBaa \| bCba`, `B → b \| ε`, `C → b \| ε` là LL(2); tính First, Follow, tập dự đoán | q32 |
| `toronto-csc488-2010-final-exam.pdf` | [Toronto CSC488, final 04/2010](https://www.cs.toronto.edu/~pdm/csc488/winter2019/tests/csc488h1s2010.final.exam.pdf) | không (bản lời giải 404) | được, mất ký hiệu; đã xem bằng mắt | Bài 2: xác định `k` của `Z → X`, `X → Y \| bYa`, `Y → c \| ca` (script: LL(3), phải xét ngữ cảnh) | tl5 |
| `toronto-csc488-2013-midterm-sol.pdf` | [Toronto CSC488, midterm 2013, lời giải](https://www.cs.toronto.edu/~pdm/csc488/winter2019/tests/csc488h1s2013.midterm.solution.pdf) | có | được | Bài 2: văn phạm nhập nhằng nên "không LL(k) với mọi k" | q35 |
| `metu-ceng444-notes3b.pdf` | [METU CENG444, notes 3b](https://saksagan.ceng.metu.edu.tr/courses/ceng444/lect/notes3b.pdf) | bài giảng | một phần (công thức là ảnh) | LL(k) và strong LL(k): `S → Aabd \| cAbcd`, `A → a \| b \| ε` là LL(2) nhưng không strong LL(2); bảng theo tập `LA_k` | q36 |
| `rwth-cc-2018-exercise3.pdf` | [RWTH Aachen, Compiler Construction 2018/19, phiếu 3](https://moves.rwth-aachen.de/wp-content/uploads/WS1819/cc/exercises/cc2018_exercise3.pdf) | không | được | Bài 5: hai đặc trưng LL(k) không tương đương khi `k > 1`. Bài 4: FIRST/FOLLOW, LL(1) | q36 |
| `stanford-cs143-2011-ps2-sol.pdf` | [Stanford CS143, Summer 2011, Problem Set 2 Solutions](https://web.stanford.edu/class/archive/cs/cs143/cs143.1118/handouts/170S_Problem_Set_2_Solutions.pdf) | có | được | Bài 2: `LL(1) ⊆ LL(2)`. Bài 3: LL(0). Bài 4: văn phạm nhân tử trái được vẫn LL(1). Khác file `refs/170S Problem Set 2 Solutions.pdf` (bản Summer 2012) | q31 |
| `wirth-compiler-construction-2005.pdf` | [N. Wirth, Compiler Construction (bản 2005, ETH)](https://people.inf.ethz.ch/wirth/CompilerConstruction/CompilerConstruction1.pdf) | không | được | Mục 3–4: điều kiện tất định trên EBNF (lựa chọn, dãy có phần rỗng, `[ ]`, `{ }`). Bài 4.1: phép gán bội Algol cần nhìn trước bao nhiêu. Bài 4.2: first/follow của EBNF | q33, q34, q37, tl6 |
| `upc-parsing-problems-solutions.pdf` | [UPC, Parsing Problems and Solutions (J. Cortadella)](https://www.cs.upc.edu/~cl/_downloads/b08581319843403d7ca5b73e25e8e7bd/parsing_ProblemsAndSolutions.pdf) | có | được | Bài 9: FIRST/FOLLOW trên EBNF, xung đột `else` chọn tham lam | q33 |

Dùng thêm từ đợt trước: USF Test 1 bài 6 (`refs/test1.pdf`): đề yêu cầu bảng LL(2) cho `A → BABA | ε`, `B → o`, nhưng script cho thấy văn phạm nhập nhằng (`oooo` có 2 cây), nên không có bảng LL(k) nào hết xung đột. Dùng làm ý cho q35.

## Không tải được
| Nguồn | Lý do |
|---|---|
| Toronto CSC488, lời giải final 2010 và 2015 | 404 (đã xóa trang lỗi tải nhầm) |
