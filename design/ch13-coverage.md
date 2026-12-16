# Đo độ phủ bài tập Bài 13 (so với blueprint 26 câu + 4 tự luận)

Ngày: 16/12/2026. Đối tượng đo: danh sách câu ở mục 5 của [ch13.md](ch13.md). Phương pháp theo [docs/06-quy-trinh-thiet-ke-bai-tap.md](../docs/06-quy-trinh-thiet-ke-bai-tap.md) mục 3. Việc tách ý và gán câu do AI thực hiện, **cần bạn soát lại**.

Đo độ phủ được thực hiện **song song khi soạn blueprint** nên bảng dưới phản ánh bản blueprint đề xuất (đã bổ sung câu `q10` cho `If-Then-Else`/`While` ở mức Hiểu sau khi rà soát lỗ hổng độ phủ).

## 1. Đơn vị kiến thức (30 ý, tách từ 34 trang `Slides/unit13.pdf`)
Ý **lõi** ●, ý **phụ** ○.

| # | Ý | Tr. | Câu phủ |
|---|---|---|---|
| 1 ● | Chương trình đích: Assembly của máy giả định (máy ảo ngăn xếp), thực thi qua interpreter | 3 | q01 |
| 2 ● | Hai con đường sinh mã đích: từ mã nguồn (KPL) hoặc trực tiếp từ mã ba địa chỉ đã tối ưu (không qua cây cú pháp có chú giải) | 4, 34 | q01, q26 |
| 3 ● | Máy ngăn xếp có 2 vùng bộ nhớ chính: `Code buffer` (khối lệnh) và `Stack` (ngăn xếp) | 5–6 | q01, q02 |
| 4 ● | Ba thanh ghi: `PC` (con trỏ lệnh), `B` (địa chỉ gốc vùng nhớ cục bộ), `T` (đỉnh ngăn xếp) | 6–7 | q02 |
| 5 ● | Bản hoạt động (activation record / stack frame): cấp phát cho mỗi lần kích hoạt chương trình con; 1 chương trình con có thể có nhiều frame (đệ quy) | 8, 32 | q03, q24, tl4 |
| 6 ● | Bố trí frame: 4 ô cố định `RV` (0), `DL` (1), `RA` (2), `SL` (3), tiếp theo là tham số (`4..`), biến cục bộ, giá trị tạm `tmp` | 6, 8 | q03, q15, tl3 |
| 7 ● | Vai trò `RV`, `DL`, `RA`, `SL` và phân biệt `DL` (caller) với `SL` (khối bao ngoài) qua sơ đồ `P/R/Q` | 8–10 | q03, q06, q24 |
| 8 ● | Nhóm lệnh bộ nhớ & stack (`LA`, `LV`, `LC`, `LI`, `INT`, `DCT`) và hàm `base(p)` đi theo chuỗi `SL` | 11, 24 | q04, q15, q16, q20 |
| 9 ● | Nhóm lệnh điều khiển & gán (`J`, `FJ`, `HL`, `ST`) — đặc biệt `ST` pop 2 ô và `FJ` luôn pop 1 ô | 12 | q07, q09, q10, q18 |
| 10 ● | Lệnh gọi & thoát chương trình con: `CALL p, q`, `EP` (`t := b - 1`), `EF` (`t := b`) | 12, 29–31 | q05, q14, q22, q25 |
| 11 ● | Nhóm lệnh vào ra (`RC`, `RI` nhận địa chỉ ở đỉnh stack; `WRC`, `WRI` nhận giá trị ở đỉnh stack; `WLN`) | 13 | q08, tl1 |
| 12 ● | Nhóm lệnh tính toán (`AD`, `SB`, `ML`, `DV` theo thứ tự `s[t-1] op s[t]`, `NEG`, `CV`) | 14 | q07, q11, q16, q17 |
| 13 ● | Nhóm lệnh so sánh (`EQ`, `NE`, `GT`, `LT`, `GE`, `LE` trả `1`/`0`, giảm `T` đi 1) | 15 | q18, q26, tl1 |
| 14 ● | Sinh mã lệnh gán `V := exp`: `<l-value v>` → `<exp>` → `ST` | 16 | q09, q16, q17 |
| 15 ○ | Cú pháp lệnh gán và biểu thức thu gọn (`S, E, E₂, E₃, T, T₂, F`) | 17 | q17, q23 |
| 16 ● | Sinh mã `Lvalue` cho biến thường và mảng (`genVariableAddress` rồi `compileIndexes` nếu `TP_ARRAY`) | 18 | q09 |
| 17 ● | Code C `Expression3` và `Term2`: gọi `genAD/SB/ML/DV` **trước** đệ quy để bảo đảm tính kết hợp trái | 19–20 | q23 |
| 18 ● | Sinh mã `If-Then` (`FJ L`) và `If-Then-Else` (`FJ L1`, `J L2`) | 21 | q10, tl1 |
| 19 ● | Sinh mã `While <dk> Do statement` (`L1:` trước `<dk>`, `FJ L2`, `J L1`) | 22 | q10, q18, tl1 |
| 20 ● | Sinh mã `For v := exp1 to exp2 do statement` (`CV`, `LI`, `LE`, `FJ`, `CV;CV;LI;LC 1;AD;ST`, `DCT 1`) | 23 | q11, q19, q26, tl2 |
| 21 ● | Lấy địa chỉ/giá trị biến cục bộ (`p = 0`) và phi cục bộ (`p = computeNestedLevel(scope)`) theo `StaticLink` | 24 | q15, q24, tl4 |
| 22 ● | Lấy địa chỉ (`LValue`) của tham số hình thức: tham trị → `LA p, q`; tham biến → `LV p, q` | 25 | q12, q20, q25, tl3 |
| 23 ● | Lấy giá trị (trong `Factor`) của tham số hình thức: tham trị → `LV p, q`; tham biến → `LV p, q; LI` | 26 | q12, q20, q25, tl3 |
| 24 ● | Lấy địa chỉ giá trị trả về của hàm (`RV`): luôn ở offset `0` (`LA p, 0`) | 27 | q03, q14, tl4 |
| 25 ● | Vị trí lời gọi (hàm trong `factor`, thủ tục trong `CallSt`) và quy trình 4 bước caller: `INT 4` → `k` đối số → `DCT 4+k` → `CALL` | 28 | q13, q21, q25, tl3 |
| 26 ● | Hoạt động và tham số `p, q` của `CALL(p, q)`: lưu `DL, RA, SL`, `b := t+1`, `pc := q`; cách tính `p` (kể cả đệ quy `p = 1`) | 29 | q14, q22, q24, tl4 |
| 27 ● | Mở đầu thân chương trình/hàm khi thực hiện `CALL`: `J` bỏ qua hàm/thủ tục cục bộ, `INT frameSize` cấp phát frame | 30, 33 | q15, q25, tl3, tl4 |
| 28 ● | Kết thúc chương trình con: thủ tục dùng `EP` (xóa cả frame) vs hàm dùng `EF` (chừa `RV` ở offset `0`) | 31 | q05, q25, tl4 |
| 29 ● | Ví dụ 2 hoàn chỉnh: hàm giai thừa đệ quy `F(N)` và 30 dòng mã ASM | 32–33 | q14, (q24, tl4 mở rộng) |
| 30 ○ | Chi tiết quy trình 3 bước từ sinh mã trung gian → tối ưu 3AC → sinh mã đích phù hợp mô tả máy ảo | 34 | q01, q26 |

## 2. Kết quả đo

### 2.1 Các chỉ số
| Chỉ số | Kết quả | Nhận xét |
|---|---|---|
| Phủ mục tiêu (7 MT) | **7/7** | MT1 và MT5 có ít câu chính nhất (2) nhưng đều được củng cố thêm bởi câu liên mục tiêu (`q26`, `q15`, `q25`, `tl3`) |
| Phủ đơn vị kiến thức lõi | **28/28 = 100%** | Không bỏ sót ý lõi nào trong 34 trang slide |
| Phủ toàn bộ ý | **30/30 = 100%** | Cả 2 ý phụ (ý 15 và ý 30) đều có câu kiểm tra |
| Phủ hiểu sai (28 lỗi trong ngân hàng nhiễu) | **28/28 = 100%** | Bảng 2.3 |
| Lý thuyết / tính toán & sinh mã | **9 / 17** (35% / 65%) | Phù hợp với bản chất nặng mô phỏng & sinh mã của Bài 13 |
| Câu tính toán mức Hiểu (một bước) | **5** (`q07, q11, q12, q13, q14`) | Mỗi kỹ năng chính đều có bước đệm mức Hiểu |
| Câu Phân tích / Đánh giá / Sáng tạo | `q23, q24` / `q25` / `q26` | Đủ cả 3 bậc cao nhất của Bloom |

### 2.2 Độ phủ lớp tình huống của từng kỹ năng / thuật toán
| Kỹ năng | Lớp tình huống | Câu |
|---|---|---|
| Stack frame & `base(p)` | 1 cấp cục bộ (`p = 0`) · gọi anh em cùng cha (`SL ≠ DL`) · lồng nhiều cấp (`p = 0, 1, 2, 3`) · đệ quy nhiều frame cùng 1 hàm | q15, q16 · q06, q22 · q15, q22 · q14, q24, tl4 |
| Lần vết bộ lệnh | số học hai ngôi + đảo dấu `NEG` · vào ra địa chỉ vs giá trị (`RI`/`WRI`) · điều kiện so sánh + `FJ` · gọi & thoát thủ tục/hàm | q07, q16, q23 · q08, tl1 · q18, q26, tl1 · tl3, tl4 |
| Sinh mã biểu thức & lệnh gán | biến đơn · biến mảng (`Lvalue` + `compileIndexes`) · dấu `-` một ngôi + ngoặc + ưu tiên · chuỗi `-`/`/` kết hợp trái | q09, q16 · q09 · q17 · q23 |
| Sinh mã lệnh điều khiển | `If-Then` (không `Else`) · `If-Then-Else` · `While-Do` (có địa chỉ nhảy) · `For ... to` thường · `For ... to` biên chạy 0 lần · `For ... downto` mở rộng · dịch từ mã 3 địa chỉ (`if < goto`) | q10 · q10, tl1 · q10, q18, tl1 · q11, tl2 · q19 · q26 · q26 |
| Tham trị, tham biến & `RV` | tham trị L-value (`LA`) · tham trị R-value (`LV`) · tham biến L-value (`LV`) · tham biến R-value (`LV; LI`) · gán `RV` hàm (`LA 0, 0`) | q12, q20 · q12, q20 · q12, q20, q25, tl3 · q12, q20, q25, tl3 · q14, tl4 |
| Gọi & thoát hàm/thủ tục | thủ tục không tham số / nhiều tham số (`EP`) · thủ tục hỗn hợp tham trị + tham biến · hàm đệ quy (`EF`, `CALL 1, q`) · lỗi gọi đệ quy (`CALL 0, q`) | q05, q13, q25 · q21, q25, tl3 · q14, q24, tl4 · q24, tl4 |

### 2.3 Độ phủ hiểu sai (28 lỗi, gom theo 6 chủ đề mục 7 blueprint)
| Lỗi | Câu bắt | Lỗi | Câu bắt |
|---|---|---|---|
| Mã đích chạy thẳng trên CPU thật | q01 | Đặt `genSB`/`genDV` sau đệ quy (kết hợp phải) | q23 |
| Dịch từ 3AC vẫn cần cây cú pháp có chú giải | q01 | Quên `J L2` cuối nhánh `Then` của `If-Else` | q10 |
| Nhầm vai trò `PC`, `B`, `T` | q02 | Đặt `L1:` của `While` sau `<dk>` / nhảy về `L2` | q10, q18 |
| Đảo offset 4 ô `RV, DL, RA, SL` | q03 | Quên `DCT 1` sau `L2:` của `For` | q11, q19 |
| Nhầm `SL` với `DL` (như `Q.SL → R`) | q06, q24 | Tưởng `For 5 to 3` không gán `i := 5` / chạy 1 lần | q19 |
| Tính sai `INT frameSize` (quên 4 ô đầu/tham số) | q15, q25 | Đảo `LC 1; LI` trong bước tăng/giảm `For` | q26 |
| Tưởng đệ quy sâu `k` tầng thì biến toàn cục có `p = k` | q24 | Quên đảo điều kiện khi dịch `if < goto` sang `FJ` | q26 |
| Nhầm `LA` với `LV` / tưởng `LI` tăng `T` | q04 | Dùng `LA` lấy L-value cho tham biến | q12, q20, q25 |
| Đảo thứ tự toán hạng `SB`/`DV` (`s[t] - s[t-1]`) | q07, q16 | Quên `LI` sau `LV` khi đọc R-value tham biến | q12, q20, q25 |
| Quên `FJ` luôn giảm `T` đi 1 | q10 | Truyền `LV` thay `LA` cho đối số tham biến | q21, q25 |
| Quên `ST` giảm `T` đi 2 / đẩy giá trị trước địa chỉ | q09, q16 | Sai thứ tự 4 bước caller (quên `INT 4`) | q13, q21 |
| Dùng `LV` trước `RI` hoặc `LA` trước `WRI` | q08 | Sai hệ số `DCT` (`DCT 4` / `DCT 5` thay `DCT 4+k`) | q21, q25 |
| Gọi đệ quy chính mình dùng `CALL 0, q` thay `CALL 1, q` | q14, q22, q24 | Dùng `EF` cho thủ tục hoặc `EP` cho hàm | q05, q25 |
| Quên dấu `NEG` / sai thứ tự ưu tiên toán tử | q16, q17 | Lỗi suy diễn địa chỉ nhãn nhảy (`FJ`) lệch 1 lệnh | q18 |

### 2.4 Bảng Anderson–Krathwohl (26 câu trắc nghiệm)
| Loại tri thức | Nhớ | Hiểu | Vận dụng | Phân tích | Đánh giá | Sáng tạo | Tổng |
|---|---|---|---|---|---|---|---|
| F Sự kiện | q01, q02, q03, q04 | | | | | | 4 |
| C Khái niệm | q05 | q06, q08, q09, q10 | | | | | 5 |
| P Quy trình | | q07, q11, q12, q13, q14 | q15–q22 | q23, q24 | q25 | q26 | 17 |
| Tổng | 5 | 9 | 8 | 2 | 1 | 1 | 26 |

Bốn bài tự luận đều thuộc P (`tl1`, `tl2`, `tl3`: Vận dụng; `tl4`: Vận dụng + Phân tích lỗi `SL`).

## 3. Trả lời ba câu hỏi
1. **Đã phủ toàn bộ kiến thức chưa?** Đã phủ **100% ý lõi (28/28)** và **100% toàn bộ ý (30/30)** tách từ 34 trang slide, kể cả các phần hay bị bỏ qua như lệnh vào ra `RI`/`WRI`, cơ chế `CV`/`DCT 1` của `For`, code C `Expression3`/`Term2`, và dịch trực tiếp từ mã ba địa chỉ (tr.34).
2. **Đủ lý thuyết và tính toán chưa?** Tỉ lệ **35% lý thuyết (9 câu) / 65% tính toán & sinh mã (17 câu + 4 tự luận)** phản ánh đúng tính chất thực hành mạnh của Bài 13 mà không thêm câu nhớ vụn vặt.
3. **Có đi từ dễ đến khó chưa?** Có, theo bảng 4.3 của blueprint: cả 6 kỹ năng tính toán/sinh mã đều có mạch rõ ràng từ Mức 2 (một bước trên ví dụ slide) → Mức 3 (làm trọn trên ví dụ mới) → Mức 4 (phân tích, bắt lỗi, sáng tạo) → Tự luận từng bước.

## 4. Giới hạn
- Con số 100% phụ thuộc vào cách tách 30 đơn vị kiến thức ở mục 1 nên cần bạn soát lại danh sách ý.
- Chưa có dữ liệu đề thi các năm trước để gắn trọng số chính thức cho từng dạng bài (theo [docs/04](../docs/04-content-priorities.md), việc dồn nhiều câu vào lần vết stack, sinh mã `If/While/For`, tham trị/tham biến và `CALL`/`SL` là suy luận từ cấu trúc slide, không phải thông tin chính thức của môn học).
