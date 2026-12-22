# Nguồn đề đệ quy trên xuống cho đề nâng cao Bài 9

Tải ngày 22/12/2026 để dùng lâu dài (trang gốc có thể bị gỡ hoặc đổi chỗ). Dùng cho [design/ch09-nang-cao.md](../../design/ch09-nang-cao.md). Bản quyền thuộc trường hoặc trang gốc; chỉ dùng để tham khảo dạng đề, câu trong web đều viết lại bằng văn phạm mới. Nguồn có thể sai hoặc không có lời giải, nên mọi đáp án đều kiểm bằng `node web/tools/check-ch09.js`.

| File | Nguồn gốc | Lời giải | Trích chữ | Nội dung | Đã dùng |
|---|---|---|---|---|---|
| `cambridge-cc-1997-p3q4.pdf` | [Cambridge 1997, Paper 3 Q4](https://www.cl.cam.ac.uk/teaching/exams/pastpapers/y1997p3q4.pdf) | không | được | Parser dựng cây; `-` kết hợp trái, `**` kết hợp phải; `repeatwhile` gắn ngắn nhất hoặc dài nhất | q38, tl6 |
| `cambridge-cc-2003-p4q1.pdf` | [Cambridge 2003, Paper 4 Q1](https://www.cl.cam.ac.uk/teaching/exams/pastpapers/y2003p4q1.pdf) | không | được | Parser cho văn phạm có `else` treo và đệ quy trái | không (đã có q23, q28, q30) |
| `berkeley-cs164-1997-midterm1.pdf` | [Berkeley CS164, midterm 1 1997](https://hkn.eecs.berkeley.edu/examfiles/cs164_fa97_mt1.pdf) | không | được, trừ văn phạm bài 4 (mất hình) | Bài 4: parser vừa kiểm cú pháp vừa tính một giá trị | q38 |
| `rhodes-cs3-2002-prac10-sol.htm` | [Rhodes, practical 10](https://www.cs.ru.ac.za/compilerbook/Courseware/courses/02/prac10s.htm) | có | được | Điều kiện lặp theo FIRST hay "khác ký hiệu theo sau"; lặp không có dấu phân cách | q31, q33 |
| `rochester-csc254-2022-syntax-error-recovery.htm` | [Rochester CSC254, bài tập 2](https://www.cs.rochester.edu/courses/254/fall2022/assignments/syntax_error_recovery.shtml) | không | được | Phục hồi lỗi: chèn token còn thiếu, bỏ token tới FIRST hoặc FOLLOW | q39 |

Dùng thêm từ đợt trước (`refs/ch08-nang-cao/`): Toronto CSC488 2010 bài 8b (tl5), UPC bài 9 (q31, q34, q37), Wirth 2005 tr.34–35 (q39).

## Không tải được
| Nguồn | Lý do |
|---|---|
| UW CSE401, midterm 2015 | đòi đăng nhập |
| Arizona CS453, 2010 và 2011 | 403 |
| IIT Kharagpur | hết thời gian chờ |
