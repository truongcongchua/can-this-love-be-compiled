/* Bài 12 – Tối ưu mã (Slides/unit12.pdf, 34 trang).
   Thiết kế: design/ch12.md (đã duyệt 17/12/2026), độ phủ: design/ch12-coverage.md;
   đề nâng cao q25–q34, tl4, tl5: design/ch12-nang-cao.md (đã duyệt 22/12/2026).
   Câu cơ bản bổ sung từ q35: design/ch12-co-ban.md (đã duyệt 30/12/2026), kiểm: web/tools/check-co-ban.js.
   adv: true là câu thuộc phần nâng cao, không nằm trong phần luyện mặc định.
   Kiểm chứng tính toán: web/tools/check-ch12.js.
   Quy ước: giữ "=" khi trích ví dụ slide tr.12–34; dùng ":=" cho các ví dụ mới (hai ký hiệu tương đương);
   cung trên CFG viết "B1 → B2". Câu essay: true là bài tự luận từng bước (lời giải đầy đủ ở explanation). */

DATA.add({
  id: 12,
  title: "Tối ưu mã",
  summary: "Yêu cầu, thời điểm và 3 mức tối ưu mã trung gian; tối ưu cục bộ (peephole); chia khối cơ bản và dựng CFG; tối ưu trong khối (CSE, truyền hằng, copy propagation, mã chết); tối ưu trên CFG và giảm chi phí biến cảm ứng trong vòng lặp.",
  notes: [{
    title: "K1. Mở đầu tối ưu mã: yêu cầu, thời điểm và ba mức độ",
    body: "**Ba yêu cầu của tối ưu mã (tr.2):**\n1. Chương trình sau khi tối ưu phải **tương đương** về ngữ nghĩa với chương trình gốc (cho cùng kết quả trên mọi đầu vào hợp lệ).\n2. **Tốc độ thực hiện trung bình** tăng lên (không bắt buộc nhanh hơn ở mọi đầu vào xấu nhất hoặc giảm kích thước bằng mọi giá).\n3. Hiệu quả đạt được phải **tương xứng với công sức bỏ ra** (chi phí thời gian biên dịch và độ phức tạp cài đặt).\n\n**Ba thời điểm có thể tối ưu (tr.2):**\n- **Mã nguồn:** do người lập trình thực hiện (chọn giải thuật, cấu trúc dữ liệu tốt hơn).\n- **Mã trung gian:** **dễ thực hiện nhất** vì cấu trúc tường minh, còn giữ thông tin điều khiển/biểu thức và độc lập với kiến trúc máy đích.\n- **Mã đích:** khó phát hiện các cấu trúc có thể tối ưu hơn mã trung gian và phụ thuộc vào từng phiên bản Assembly.\n\n**Ba mức độ tối ưu mã trung gian (tr.3–4, từ hẹp đến tổng quát):**\n1. **Tối ưu cục bộ (peephole optimization):** dùng một cửa sổ rất nhỏ trượt theo dãy lệnh; hễ gặp mẫu có thể cải tiến thì thay bằng đoạn mã hiệu quả hơn. Có thể áp dụng cho cả mã đích.\n2. **Tối ưu trong khối cơ sở (basic block):** chia chương trình thành các đoạn lệnh thực hiện tuần tự tuyến tính, rồi tối ưu bên trong từng đoạn (mức cao hơn tối ưu cục bộ).\n3. **Tối ưu trên đồ thị (CFG):** biểu diễn toàn bộ chương trình thành đồ thị định hướng mà mỗi đỉnh là một khối cơ bản — mức **tổng quát nhất**.\n\n**Ví dụ đối chiếu (tr.2, 11–12).** Với mã nguồn có `a[i+1] = b[i+1]`, ở mức mã trung gian ta dễ dàng nhận ra `i + 1` lặp lại trong một khối cơ bản; sau khi đã dịch ra các thanh ghi máy đích cụ thể, việc phát hiện lại cấu trúc chung đó khó hơn nhiều.\n\n**Tóm tắt.** Tối ưu mã trung gian là thuận lợi nhất; độ phủ tăng dần theo thứ tự: cửa sổ peephole → khối cơ bản → đồ thị CFG.\n\n**Tự kiểm tra:** `ch12-q01`, `ch12-q02`, `ch12-q06`.",
    pitfalls: [
      "**Khác biệt thuật ngữ giữa slide và sách tiếng Anh:** Slide tr.3–4 gọi peephole optimization (cửa sổ trượt) là **tối ưu cục bộ**, tách riêng với mức 2 (tối ưu trong khối cơ bản). Trong giáo trình Dragon Book, tối ưu trong một khối cơ bản mới thường được gọi là local optimization, còn peephole optimization là tên riêng của kỹ thuật cửa sổ trượt.",
      "**Hiểu sai về ký hiệu phép gán:** Trong `unit12.pdf`, tr.6–11 viết phép gán là `:=` (như Bài 11), còn tr.12–34 viết là `=`. Hai ký hiệu đều biểu diễn phép gán trong mã ba địa chỉ."
    ],
    ref: "Bài 12 tr.2–4"
  }, {
    title: "K2. Tối ưu cục bộ (peephole optimization)",
    body: "**Định nghĩa (tr.4–5).** Tối ưu cục bộ (peephole) xem xét một dãy lệnh ngắn kề nhau trong mã trung gian (hoặc mã đích) qua một cửa sổ trượt nhỏ và thay thế bằng đoạn mã ngắn hơn, nhanh hơn. Vì áp dụng một kỹ thuật có thể làm lộ cơ hội cho kỹ thuật khác, quá trình tối ưu thường được **lặp lại nhiều lần**.\n\n**Bốn xu hướng chính (tr.5) và 6 kỹ thuật cụ thể (tr.6–7):**\n1. **Tính toán trong thời gian dịch (tr.6):**\n   - **Gấp hằng (Constant folding):** tính trước biểu thức toàn hằng lúc biên dịch, vd `x := 32 + 32` → `x := 64`.\n   - **Truyền hằng (Constant propagation):** thay biến có giá trị hằng đã biết bằng hằng rồi tính tiếp, vd `x := 32; y := x + x` → `x := 32; y := 64`.\n2. **Mã không đến được (Unreachable code, tr.6):** lệnh không có nhãn nhảy tới đứng ngay sau lệnh nhảy không điều kiện sẽ không bao giờ chạy → xóa bỏ. Vd `goto L2; x := x + 1` → xóa `x := x + 1`.\n3. **Tối ưu dòng điều khiển (Control-flow optimization, tr.6):** rút gọn bước nhảy bắc cầu: nếu `L1: goto L2` thì đổi `goto L1` thành `goto L2`; chỉ xóa hẳn `L1: goto L2` khi không còn đường nào nhảy hoặc rơi tới `L1`.\n4. **Giản lược biểu thức đại số (Algebraic simplification, tr.7):** bỏ các phép toán đơn vị không làm thay đổi biến đích như `x := x + 0`, `x := x - 0`, `x := x * 1`, `x := x / 1`.\n5. **Loại mã chết (Dead code elimination, tr.7):** phép gán mà giá trị biến đích **không còn được dùng** ở bất kỳ lệnh tiếp theo nào có thể xóa đi (sau khi truyền hằng/copy). Vd `x := 32; y := x + y` → `y := 32 + y` (rồi xóa `x := 32` nếu `x` không còn dùng).\n6. **Giảm chi phí tính toán (Reduction in strength, tr.7):** thay phép toán tốn kém bằng phép toán rẻ hơn, vd `x := x * 2` → `x := x + x` hoặc `x := x << 1`.\n\n**Ví dụ lặp nhiều lượt:** Từ `k := 4 * 2; v := u + k; goto L2; z := 1; L2: w := v - 0`: lượt 1 gấp `k := 8` và xóa `z := 1` (không đến được); lượt 2 truyền hằng thành `v := u + 8`; lượt 3 xóa `k := 8` (mã chết).\n\n**Tóm tắt.** Peephole đơn giản nhưng rất hiệu quả khi lặp nhiều lượt; mọi biến đổi đều phải giữ nguyên giá trị các biến còn dùng sau cửa sổ.\n\n**Tự kiểm tra:** `ch12-q03`, `ch12-q07`, `ch12-q08`.",
    pitfalls: [
      "**Slide tr.6 SAI biến đích ở ví dụ Constant propagation:** Slide viết `x := 32; y := x + x` trở thành `x := 64` — **sai**! Đích của lệnh hai là `y`, nên phải thành `y := 64`; và `x := 32` chỉ xóa được (thành mã chết) nếu `x` không còn được dùng sau đó.",
      "**Slide tr.6 SAI điều kiện xóa `L1: goto L2`:** Slide ghi \"Không cần nếu không còn lệnh sau L2\" — điều kiện này không liên quan. Đúng phải là: xóa được `L1: goto L2` khi **không còn bất kỳ lệnh nhảy nào (như `if ... goto L1`, `goto L1`) trỏ tới `L1`** và luồng điều khiển không rơi tuần tự từ lệnh phía trên xuống `L1`.",
      "**Nhầm giản lược đại số với lệnh khác biến hoặc nhân 0:** `x := x * 1` bỏ hẳn được vì `x` giữ nguyên, nhưng `u := a * 1` phải rút thành `u := a` (không được xóa hẳn), và `x := x * 0` phải đổi thành `x := 0` (tuyệt đối không xóa hẳn!).",
      "**Đánh đồng mã không đến được với mã chết:** Mã không đến được là lệnh không bao giờ thực thi (sau `goto` và không có nhãn), còn mã chết là lệnh có thể chạy nhưng giá trị gán ra không bao giờ được đọc lại."
    ],
    ref: "Bài 12 tr.4–7"
  }, {
    title: "K3. Khối cơ bản và đồ thị dòng điều khiển (CFG)",
    body: "**Định nghĩa khối cơ bản (Basic block, tr.8).** Là chuỗi các lệnh kế tiếp nhau trong đó dòng điều khiển **chỉ đi vào ở lệnh đầu tiên** của khối và **chỉ đi ra ở lệnh cuối cùng** của khối, không bị dừng hay rẽ nhánh ở giữa.\n\n**Giải thuật phân chia khối cơ bản (tr.9):**\n1. Xác định tập **lệnh đầu (leader)** theo 3 quy tắc:\n   - **(i)** Lệnh đầu tiên của chương trình là lệnh đầu.\n   - **(ii)** Bất kỳ lệnh nào là **đích nhảy đến** của lệnh `goto` (có điều kiện hoặc không điều kiện) là lệnh đầu.\n   - **(iii)** Bất kỳ lệnh nào **đi ngay sau** lệnh `goto` (có điều kiện hoặc không điều kiện) là lệnh đầu.\n2. Với mỗi lệnh đầu, khối cơ bản gồm nó và **tất cả các lệnh liên tiếp cho đến ngay trước lệnh đầu kế tiếp** (hoặc hết chương trình).\n\n**Đồ thị dòng điều khiển (CFG, tr.18).** Là đồ thị định hướng mà mỗi đỉnh là một khối cơ bản `Bᵢ`; có cung `Bᵢ → Bⱼ` khi lệnh cuối của `Bᵢ` nhảy tới lệnh đầu của `Bⱼ`, hoặc `Bᵢ` không kết thúc bằng `goto` không điều kiện và `Bⱼ` đứng ngay sau `Bᵢ`.\n\n**Ví dụ Quick Sort (tr.16–18):**\n- Lệnh `(1)` là leader theo **(i)**; `(5)` và `(9)` và `(23)` là leader theo **(ii)** (đích nhảy của `if ... goto (5)`, `if ... goto (9)`, `if ... goto (23)`).\n- `(13)` đứng ngay sau lệnh nhảy `(12)`, và `(14)` đứng ngay sau lệnh nhảy `(13)` → cả hai là leader theo **(iii)**. Riêng khối `B4` chỉ chứa đúng 1 lệnh `(13) if i >= j goto (23)`.\n- Vì `(22) goto (5)` là nhảy không điều kiện, `B5` (`14..22`) **chỉ có đúng 1 cung ra `B5 → B2`**, không có cung `B5 → B6`.\n\n**Tóm tắt.** Chỉ cần đánh dấu đúng 3 quy tắc leader `(i), (ii), (iii)` là chia chính xác các khối cơ bản; lệnh cuối khối `goto` không điều kiện không rơi xuống khối kế.\n\n**Tự kiểm tra:** `ch12-q04`, `ch12-q09`, `ch12-q12`.",
    pitfalls: [
      "**Nhầm chính lệnh nhảy là leader:** Lệnh `if t5 > v goto (9)` ở dòng `(12)` nằm ở **cuối** khối `B3`, không tự động là leader. Chỉ lệnh **ngay sau nó** (dòng `(13)`) mới là leader theo quy tắc `(iii)`. Riêng dòng `(13)` trên Quick Sort trở thành khối 1 lệnh vì nó đứng sau lệnh nhảy `(12)`.",
      "**Quên quy tắc (iii) với `if ... goto` có điều kiện:** Cả `goto` có điều kiện lẫn không điều kiện đều làm lệnh đi ngay sau chúng thành leader.",
      "**Nối nhầm cung tuần tự sau `goto` không điều kiện:** Khối kết thúc bằng `goto L` chỉ có **1 cung ra** tới khối chứa `L` (như `B5 → B2` ở tr.18), không nối tới khối đứng liền dưới trong danh sách văn bản.",
      "**Lỗi nhỏ trong slide:** tr.8 định tính `(a + b)²` với `t3 := 2 * t2` nhưng dòng 4 lại viết `t4 := t1 + t2` (quên dùng `t3`); tr.9 bước 2 diễn đạt hơi tối nghĩa (\"không phải là lệnh đầu hay lệnh kết thúc chương trình\" — hiểu đúng là dừng ngay trước leader kế tiếp hoặc cuối chương trình); tr.16–17 gõ nhầm `4 * I` thay vì `4 * i`."
    ],
    ref: "Bài 12 tr.8–9, 11, 16–18"
  }, {
    title: "K4. Tối ưu trong từng khối cơ bản",
    body: "**Bốn kỹ thuật chính trong một khối cơ bản (tr.10, 12–14):**\n1. **Loại biểu thức con chung (CSE cục bộ, tr.12):** Nếu biểu thức `x op y` đã được tính trước đó trong cùng khối và **cả `x` lẫn `y` đều chưa bị gán lại** từ lần tính trước đến hiện tại, có thể thay lần tính sau bằng biến tạm đã giữ kết quả.\n   - Ví dụ (tr.12): `t1 = i + 1; t2 = b[t1]; t3 = i + 1; a[t3] = t2` → bỏ `t3 = i + 1`, đổi `a[t3]` thành `a[t1]`.\n2. **Truyền hằng & gấp hằng (tr.13):** Khi một biến được gán hằng, truyền giá trị hằng đó xuống các lệnh sau trong khối (kết hợp gấp hằng và xóa biến tạm chết).\n   - Ví dụ (tr.13): `i = 4; t1 = i + 1; t2 = b[t1]; a[t1] = t2` → `i = 4; t1 = 5; t2 = b[5]; a[5] = t2` → xóa `t1 = 5` thành `i = 4; t2 = b[5]; a[5] = t2`. Lệnh `i = 4` **vẫn phải giữ** vì chưa biết `i` có còn được đọc ở các khối sau không.\n3. **Copy propagation (Truyền bản sao, tr.14):** Sau lệnh sao chép `u = v`, ở các lệnh tiếp theo (khi **cả `u` lẫn `v` chưa bị gán lại**) ta thay mọi lần đọc `u` bằng `v`. Mục tiêu là làm `u` không còn được dùng nữa để bước **loại mã chết** xóa luôn lệnh `u = v`.\n   - Ví dụ (tr.14): `t2 = t1; t3 = t2 * t1; t4 = t3; t5 = t3 * t2; c = t5 + t4` → thay `t2` bằng `t1`, thay `t4` bằng `t3`, rồi xóa `t2 = t1` và `t4 = t3` → còn `t3 = t1 * t1; t5 = t3 * t1; c = t5 + t3`.\n4. **Loại mã chết (tr.10, 13–14):** Xóa các lệnh gán vào biến tạm/biến cục bộ không còn được đọc ở phần còn lại (thường kích hoạt sau 3 phép tối ưu trên).\n\n**Tóm tắt.** Các phép tối ưu trong khối kích hoạt dây chuyền nhau; muốn giữ đúng ngữ nghĩa phải kiểm tra tính bất biến của toán hạng (CSE) và của cả hai vế (Copy propagation) trên đoạn lệnh ở giữa.\n\n**Tự kiểm tra:** `ch12-q05`, `ch12-q10`, `ch12-q11`.",
    pitfalls: [
      "**Quên kiểm tra gán lại toán hạng trong CSE:** Nếu giữa `t1 := a + b` và `t3 := a + b` có lệnh sửa `a := c - 1`, thì `t3 := a + b` **không** còn là biểu thức con chung của `t1` (nhưng một lệnh `t2 := a + b` nằm **trước** `a := c - 1` vẫn dùng được `t1`).",
      "**Quên kiểm tra gán lại vế phải trong Copy propagation:** Với `t2 = t1`, nếu ở giữa có lệnh `t1 = t1 + 1`, thì sau đó `t2 ≠ t1`: không được thay `t2` bằng `t1` và cũng **không** được xóa `t2 = t1`!",
      "**Tự ý xóa lệnh gán biến chương trình như `i = 4` (tr.13):** Chỉ biến tạm nội bộ chắc chắn không sống ra khỏi khối (như `t1`) mới xóa ngay được; biến chương trình `i` phải giữ lại trừ khi phân tích sống toàn cục khẳng định `i` chết."
    ],
    ref: "Bài 12 tr.10, 12–14"
  }, {
    title: "K5. Tối ưu trên đồ thị dòng điều khiển (CFG)",
    body: "**Ý tưởng chung (tr.15).** Trên CFG, tối ưu xét xuyên ranh giới khối cơ bản: CSE toàn cục, truyền hằng, copy propagation, loại mã chết và loại dư thừa cục bộ. Áp dụng một phép tối ưu thường **tạo ra cơ hội** cho phép tối ưu khác.\n\n**Chuỗi biến đổi trên Quick Sort (`B1..B6`, tr.19–32):**\n1. **CSE cục bộ trong `B5` và `B6` (tr.19–24):** `B5` bỏ `t7 = 4 * i`, `t10 = 4 * j`; `B6` bỏ `t12 = 4 * i`, `t15 = 4 * n`.\n2. **CSE toàn cục trên CFG (tr.25–30):**\n   - Từ `B2` (`t2 = 4 * i; t3 = a[t2]`) và `B3` (`t4 = 4 * j; t5 = a[t4]`) đi xuống `B5`: mọi đường vào `B5` đều qua `B2 → B3 → B4 → B5` mà không đổi `i, j` hay ghi mảng `a` ở giữa → trong `B5` thay `t6 = 4 * i` bằng `t2`, `x = a[t2]` thành `x = t3`, `t8 = 4 * j` bằng `t4`, `t9 = a[t4]` thành `t5`.\n   - Từ `B1, B2` xuống `B6`: thay `t11 = 4 * i` bằng `t2`, `x = a[t2]` bằng `x = t3`, `t13 = 4 * n` bằng `t1`, và giữ `t14 = a[t1]`.\n3. **Copy propagation & mã chết (tr.31–32):** Thay `x` bằng `t3` trong `B5` (`a[t4] = t3`) và `B6` (`a[t1] = t3`), rồi xóa lệnh `x = t3` ở cả `B5` và `B6` (vì biến `x` chỉ dùng tạm trong hai khối này để hoán đổi).\n\n**Điều kiện an toàn (diễn giải trực quan bổ sung từ Yêu cầu 1 tr.2):**\n- **Sẵn có trên mọi đường đi:** Biểu thức `e` tại đầu khối `B` chỉ dùng lại được khi `e` đã được tính trên **tất cả** đường đi vào `B` và toán hạng không bị sửa sau lần tính đó.\n- **Ảnh hưởng của lệnh ghi mảng:** Ở `B6`, `t14 = a[t1]` **không** thay được bằng `v` (tính từ `v = a[t1]` ở `B1`) vì đường đi có thể đi qua vòng lặp `B5` nơi mảng `a` bị ghi đè (`a[t2] = t5; a[t4] = x`), phân tích tĩnh không chứng minh được `a[t1]` không đổi. Ngược lại, `x = a[t2]` ở `B6` **thay được** bằng `t3` vì trên chặng cuối `B2 → B3 → B4 → B6` trước khi vào `B6`, không hề có lệnh ghi mảng `a` nào.\n\n**Tóm tắt.** Tối ưu trên CFG cho phép chia sẻ kết quả giữa các khối nối tiếp nhau, nhưng phải kiểm soát tất cả đường đi và lệnh ghi bộ nhớ gián tiếp (mảng/con trỏ).\n\n**Tự kiểm tra:** `ch12-q18`, `ch12-q21`, `ch12-q23`.",
    pitfalls: [
      "**Slide tr.30 lỗi gõ chỉ số ở `B6`:** Dòng 2 của `B6` trên tr.30 viết nhầm `t14 = a[t2]` (đáng lẽ là `t14 = a[t1]` vì gốc là `t13 = 4 * n; t14 = a[t13]` với `t1 = 4 * n`). Sang tr.31–34 slide đã tự sửa lại đúng thành `t14 = a[t1]`.",
      "**CSE toàn cục khi chỉ 1 nhánh rẽ tính biểu thức:** Nếu khối `B4` là điểm hội tụ của `B2` (có tính `a * b`) và `B3` (không tính `a * b`), thì ở `B4` **không** được bỏ phép tính `a * b` vì nếu chương trình đi theo nhánh `B3`, biến tạm của `B2` chưa hề mang giá trị đó!",
      "**Tưởng có thể thay `t14 = a[t1]` bằng `v`:** Thấy cùng biểu thức `a[t1]` ở `B1` và `B6` là chưa đủ; phải xét các lệnh ghi vào mảng `a` dọc theo chu trình `B2 → B3 → B4 → B5 → B2`."
    ],
    ref: "Bài 12 tr.15, 19–32"
  }, {
    title: "K6. Giảm chi phí vòng lặp và loại biến cảm ứng",
    body: "**Định nghĩa & nguyên lý (tr.7, 33–34).** Trong vòng lặp, biến chỉ số thường tăng/giảm tuyến tính (`i = i + 1`, `j = j - 1`), kéo theo các phép nhân tính địa chỉ mảng (`t2 = 4 * i`, `t4 = 4 * j`). Kỹ thuật **giảm chi phí (strength reduction)** kết hợp **loại biến cảm ứng** biến phép nhân trong vòng lặp thành phép cộng/trừ:\n1. **Khởi tạo trước vòng lặp (trên khối tiền đề `B1`):** tính sẵn giá trị đầu `t2 = 4 * i` và `t4 = 4 * j`.\n2. **Cập nhật bước nhảy tuyến tính trong thân vòng:** thay `i = i + 1; t2 = 4 * i` bằng `t2 = t2 + 4`, và thay `j = j - 1; t4 = 4 * j` bằng `t4 = t4 - 4`.\n3. **Quy đổi điều kiện thoát & xóa biến chỉ số cũ (tr.2 & Dragon Book):** Nếu `i` và `j` không còn được dùng ở đâu khác (kể cả sau vòng lặp), phải **đổi điều kiện kiểm tra dùng `i, j` sang biến cảm ứng mới** rồi mới xóa `i = i + 1`, `j = j - 1`.\n\n**Ví dụ Quick Sort (`B1..B4`, tr.33–34 đã sửa chuẩn):**\n- `B1` thêm `t2 = 4 * i` và `t4 = 4 * j`.\n- `B2` rút thành `t2 = t2 + 4; t3 = a[t2]; if t3 < v goto B2`.\n- `B3` rút thành `t4 = t4 - 4; t5 = a[t4]; if t5 > v goto B3`.\n- `B4` **bắt buộc đổi thành `if t2 >= t4 goto B6`** (tương đương `i >= j` vì `t2 = 4 * i`, `t4 = 4 * j` và `4 > 0`).\n\n**Ví dụ vòng lặp tổng quát** (trên `8 * k < 80`): Với `k := 0; L1: t1 := 8 * k; ...; k := k + 1; if k < 10 goto L1`, khi thay bằng `t1 := 0` (trước vòng) và `t1 := t1 + 8` (sau lần đọc `d[t1]`), điều kiện nhảy phải đổi thành **`if t1 < 80 goto L1`** (nhân cận `10` với `8`).\n\n**Tóm tắt.** Đổi nhân thành cộng trong vòng lặp giúp bỏ phép nhân đắt tiền, nhưng chỉ giữ được tính tương đương ngữ nghĩa (Yêu cầu 1 tr.2) khi quy đổi đúng điều kiện dừng và thứ tự cập nhật.\n\n**Tự kiểm tra:** `ch12-q19`, `ch12-q20`, `ch12-q24`.",
    pitfalls: [
      "**Slide tr.34 SAI NGHIÊM TRỌNG:** Trang 34 đã xóa `i = i + 1` ở `B2` và `j = j - 1` ở `B3`, nhưng ở `B4` lại **giữ nguyên `if i >= j goto B6`**! Khi `m - 1 < n` (vd `m = 0, n = 2`), `i = -1` và `j = 2` không bao giờ đổi, khiến `if i >= j` luôn sai và vòng lặp chạy **vô hạn**, vi phạm Yêu cầu 1 (tr.2). Bản đúng phải đổi `B4` thành `if t2 >= t4 goto B6`.",
      "**Quên nhân cận trong điều kiện lặp:** Khi thay `k < 10` bằng biến cảm ứng `t1 = 8 * k`, nếu viết nhầm `if t1 < 10` thì vòng lặp dừng ngay sau 2 lần (`t1 = 0, 8, 16 ≥ 10`) thay vì đủ 10 lần.",
      "**Đặt lệnh tăng `t1 := t1 + 8` trước `d[t1]`:** Sau khi đổi khởi tạo thành `t1 := 0`, phép tăng bước phải nằm **sau** lệnh dùng `d[t1]` (ứng với vị trí của `k := k + 1`), nếu đặt trước sẽ bỏ sót `d[0]` và truy cập lố sang `d[80]`."
    ],
    ref: "Bài 12 tr.7, 33–34"
  }],

  questions: [
  /* ======================= MỨC 1 – NHỚ (5) ======================= */
  {
    id: "ch12-q01", type: "single", level: 1, tags: ["toi-uu-ma"],
    stem: "Theo trang 2 của bài giảng, bộ ba **yêu cầu** đối với quá trình tối ưu mã là gì?",
    options: [
      { id: "a", text: "Chương trình sau tối ưu phải tương đương ngữ nghĩa; tốc độ thực hiện trung bình tăng; hiệu quả đạt được tương xứng với công sức bỏ ra", why: "Đúng nguyên văn 3 yêu cầu ở trang 2." },
      { id: "b", text: "Tương đương trên các đầu vào thông thường (được phép sai ở trường hợp biên); tốc độ tăng gấp đôi; kích thước mã luôn nhỏ hơn", why: "Sai: tối ưu bắt buộc phải bảo toàn ngữ nghĩa trên **mọi** đầu vào hợp lệ, kể cả trường hợp biên." },
      { id: "c", text: "Tương đương ngữ nghĩa; tốc độ ở mọi trường hợp xấu nhất đều nhanh hơn; không làm tăng thời gian biên dịch", why: "Sai: trang 2 yêu cầu tăng tốc độ thực hiện **trung bình** và hiệu quả **tương xứng công sức bỏ ra** (tối ưu luôn tốn thêm công sức biên dịch)." },
      { id: "d", text: "Giảm dung lượng bộ nhớ về mức tối thiểu tuyệt đối; đổi hoàn toàn sang ngôn ngữ máy; loại bỏ mọi biến tạm", why: "Sai: không có yêu cầu giảm bộ nhớ tuyệt đối hay bỏ hết biến tạm." }
    ],
    answer: ["a"],
    explanation: "Trang 2 nêu 3 yêu cầu cốt lõi: (1) tương đương ngữ nghĩa với chương trình gốc, (2) tốc độ thực hiện trung bình tăng, và (3) hiệu quả đạt được tương xứng với công sức bỏ ra.",
    ref: "Bài 12 tr.2"
  }, {
    id: "ch12-q02", type: "multi", level: 1, partial: true, tags: ["toi-uu-ma", "peephole"],
    stem: "Chọn **tất cả** các phát biểu **đúng** về **thời điểm** và **mức độ** tối ưu mã (tr.2–4).",
    options: [
      { id: "a", text: "Tối ưu trên **mã trung gian** là dễ thực hiện nhất", why: "Đúng theo trang 2: mã trung gian độc lập máy và giữ cấu trúc tường minh hơn mã đích." },
      { id: "b", text: "Tối ưu trên **mã đích** khó phát hiện các cấu trúc tối ưu hơn mã trung gian và phụ thuộc vào phiên bản Assembly", why: "Đúng theo trang 2." },
      { id: "c", text: "Kỹ thuật tối ưu cục bộ (peephole) cũng có thể áp dụng cho **mã đích**", why: "Đúng theo trang 4 (dòng cuối): peephole dùng được ở cả mã trung gian lẫn mã đích." },
      { id: "d", text: "Tối ưu trong khối cơ sở là mức **tổng quát nhất** trong quá trình tối ưu mã", why: "Sai: mức tổng quát nhất là **tối ưu trên đồ thị** (CFG, tr.3)." },
      { id: "e", text: "Ở thời điểm mã nguồn, trình biên dịch tự động đổi giải thuật của lập trình viên sang giải thuật khác hiệu quả hơn", why: "Sai: trang 2 ghi tối ưu mã nguồn là **do người lập trình** (giải thuật), không phải trình biên dịch tự đổi giải thuật." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Trong 3 thời điểm (mã nguồn / mã trung gian / mã đích), mã trung gian dễ tối ưu nhất, mã đích phụ thuộc Assembly, và kỹ thuật peephole vẫn áp dụng được cho cả mã đích; mức tổng quát nhất là tối ưu trên đồ thị CFG.",
    ref: "Bài 12 tr.2–4"
  }, {
    id: "ch12-q03", type: "single", level: 1, tags: ["toi-uu-cuc-bo", "peephole"],
    stem: "Vì sao quá trình **tối ưu cục bộ (peephole)** thường phải được **lặp lại một số lần** (tr.4)?",
    options: [
      { id: "a", text: "Vì áp dụng một chiến lược tối ưu có thể sinh ra đoạn mã mới phù hợp cho chiến lược tối ưu khác", why: "Đúng theo trang 4: chẳng hạn gấp hằng tạo cơ hội cho truyền hằng, truyền hằng lại biến lệnh trước đó thành mã chết." },
      { id: "b", text: "Vì cửa sổ peephole chọn lệnh ngẫu nhiên nên phải chạy nhiều lần để phủ hết chương trình", why: "Sai: cửa sổ trượt tuần tự dọc theo mã chương trình, không ngẫu nhiên." },
      { id: "c", text: "Vì mỗi lượt chỉ được phép sửa tối đa một lệnh trên toàn bộ chương trình", why: "Sai: trong một lượt cửa sổ trượt qua toàn chương trình có thể sửa nhiều chỗ." },
      { id: "d", text: "Vì tối ưu cục bộ chạy ngược từ mã đích về mã nguồn nên cần nhiều lượt dịch lại", why: "Sai: peephole trượt trực tiếp trên mã trung gian hoặc mã đích, không dịch ngược về mã nguồn." }
    ],
    answer: ["a"],
    explanation: "Trang 4 nêu rõ: áp dụng một chiến lược tối ưu có thể sinh ra mã phù hợp với chiến lược tối ưu khác, do đó quá trình tối ưu có thể lặp lại một số lần.",
    ref: "Bài 12 tr.4"
  }, {
    id: "ch12-q04", type: "table", level: 1, mode: "text", tags: ["khoi-co-ban", "leader"],
    stem: "Đánh giá **Đúng (`D`)** hoặc **Sai (`S`)** cho 5 phát biểu về **khối cơ bản** và **3 quy tắc xác định lệnh đầu (leader)** (tr.8–9). Ghi đúng một ký tự `D` hoặc `S` vào từng ô.",
    corner: "Phát biểu",
    cols: ["Đúng/Sai (D/S)"],
    rows: [
      "Lệnh đầu tiên của chương trình luôn là lệnh đầu (leader)",
      "Bất kỳ lệnh nào là đích nhảy đến của goto có hoặc không có điều kiện đều là lệnh đầu",
      "Chính câu lệnh if x < y goto L luôn phải là lệnh đầu (leader)",
      "Bất kỳ lệnh nào đi ngay sau lệnh goto có hoặc không có điều kiện đều là lệnh đầu",
      "Dòng điều khiển có thể nhảy vào một lệnh nằm ở giữa khối cơ bản rồi chạy tiếp xuống cuối khối"
    ],
    answer: { "0|0": "D", "1|0": "D", "2|0": "S", "3|0": "D", "4|0": "S" },
    explanation: "- Ba quy tắc trang 9: (i) lệnh đầu tiên của chương trình (`D`), (ii) đích nhảy của `goto` có/không điều kiện (`D`), (iii) lệnh **đi ngay sau** `goto` có/không điều kiện (`D`).\n- Chính lệnh `if x < y goto L` thường nằm ở **cuối** khối cơ bản, không mặc nhiên là leader (`S`, trừ khi bản thân nó tình cờ thỏa (i)/(ii)/(iii)).\n- Theo định nghĩa trang 8, dòng điều khiển chỉ vào ở lệnh **đầu tiên** và ra ở lệnh **cuối cùng** của khối cơ bản (`S`).",
    ref: "Bài 12 tr.8–9"
  }, {
    id: "ch12-q05", type: "single", level: 1, tags: ["copy-propagation", "khoi-co-ban"],
    stem: "Trong 4 kỹ thuật tối ưu trong khối cơ bản (tr.10, 12–14), mô tả nào đúng với **Copy propagation (truyền bản sao)**?",
    options: [
      { id: "a", text: "Với lệnh sao chép `x := y`, thay các lần dùng `x` phía sau bằng `y` (khi giá trị của `x, y` chưa đổi) để tiến tới loại bỏ `x := y` nếu `x` không còn dùng", why: "Đúng theo trang 14: thay `t2` bằng `t1`, `t4` bằng `t3` rồi bỏ hai lệnh sao chép." },
      { id: "b", text: "Tìm biểu thức xuất hiện nhiều lần khi toán hạng chưa đổi để giữ lại kết quả lần tính đầu và bỏ phép tính lại", why: "Sai: đó là **Loại biểu thức con chung (CSE)** (tr.12)." },
      { id: "c", text: "Thay biến có giá trị là một hằng số đã biết bằng chính hằng số đó trong các lệnh tiếp theo", why: "Sai: đó là **Truyền hằng (Constant propagation)** (tr.6, 13)." },
      { id: "d", text: "Thay phép nhân đắt tiền bằng phép cộng hoặc dịch bit có chi phí thấp hơn", why: "Sai: đó là **Giảm chi phí tính toán (Reduction in strength)** (tr.7)." }
    ],
    answer: ["a"],
    explanation: "Copy propagation truyền vế phải của phép sao chép `x := y` vào các chỗ đọc `x` phía sau nhằm xóa bỏ biến trung gian/lệnh sao chép thừa (tr.14).",
    ref: "Bài 12 tr.10, 12–14"
  },

  /* ======================= MỨC 2 – HIỂU (7) ======================= */
  {
    id: "ch12-q06", type: "single", level: 2, tags: ["toi-uu-ma", "peephole", "khoi-co-ban", "cfg"],
    stem: "Sắp xếp mô tả phạm vi nào phản ánh **đúng** ba mức độ tối ưu mã trung gian từ hẹp đến tổng quát nhất (tr.3–4)?",
    options: [
      { id: "a", text: "Cửa sổ nhỏ trượt qua vài lệnh kề nhau (cục bộ/peephole) → Đoạn mã tuyến tính không rẽ nhánh (khối cơ bản) → Đồ thị định hướng có đỉnh là các khối cơ bản (CFG)", why: "Đúng theo trang 3: cục bộ (peephole) < trong khối cơ sở < trên đồ thị (tổng quát nhất)." },
      { id: "b", text: "Đoạn mã tuyến tính (khối cơ bản) → Cửa sổ trượt nhỏ (peephole) → Đồ thị định hướng có đỉnh là từng lệnh đơn", why: "Sai hai chỗ: khối cơ bản cao hơn peephole, và đỉnh của CFG là **các khối cơ bản** chứ không phải từng lệnh đơn." },
      { id: "c", text: "Cửa sổ trượt nhỏ (peephole) → Đồ thị CFG → Khối cơ bản (mức tổng quát nhất)", why: "Sai: trang 3 khẳng định tối ưu trên **đồ thị** mới là mức tổng quát nhất." },
      { id: "d", text: "Mã nguồn → Mã đích → Mã trung gian (theo thứ tự công cụ biên dịch thực hiện)", why: "Sai: đó là ba **thời điểm** tối ưu (và sai cả thứ tự dịch: nguồn → trung gian → đích), không phải ba mức độ tối ưu mã trung gian." }
    ],
    answer: ["a"],
    explanation: "Trang 3 sắp xếp 3 mức độ tối ưu mã trung gian tăng dần theo phạm vi ngữ cảnh: (1) Tối ưu cục bộ (peephole) trên cửa sổ nhỏ → (2) Tối ưu trong khối cơ sở (tuyến tính) → (3) Tối ưu trên đồ thị định hướng mà mỗi đỉnh là một khối cơ bản.",
    ref: "Bài 12 tr.3–4"
  }, {
    id: "ch12-q07", type: "multi", level: 2, partial: true, tags: ["toi-uu-cuc-bo", "ma-khong-den-duoc", "ma-chet", "toi-uu-dong-dieu-khien"],
    stem: "Xét các kỹ thuật **tối ưu cục bộ** ở trang 6–7. Chọn **tất cả** các nhận xét **đúng**.",
    options: [
      { id: "a", text: "Trong `goto L2; x := x + 1`, lệnh `x := x + 1` (không có nhãn nhảy tới) là **mã không đến được** nên loại bỏ được", why: "Đúng theo trang 6: luồng điều khiển nhảy thẳng qua `L2`, không bao giờ tới `x := x + 1`." },
      { id: "b", text: "Trong `x := 32; y := x + y`, sau khi thay thành `y := 32 + y`, nếu `x` không còn dùng ở bất kỳ lệnh nào tiếp theo thì `x := 32` trở thành **mã chết**", why: "Đúng theo trang 7." },
      { id: "c", text: "Điều kiện đúng để xóa hẳn `L1: goto L2` (sau khi đổi `goto L1 → goto L2`) là **không còn đường nhảy hay luồng rơi nào tới `L1`**, không phải \"nếu không còn lệnh sau `L2`\" như chú thích trang 6", why: "Đúng: sự tồn tại của lệnh sau `L2` không quyết định việc xóa `L1`; mấu chốt là còn có đường nào tới `L1` nữa hay không." },
      { id: "d", text: "Lệnh `x := x * 0` có thể xóa bỏ hoàn toàn giống như `x := x * 1` vì đều là phép nhân hằng", why: "Sai: `x := x * 1` giữ nguyên `x` nên bỏ được, còn `x := x * 0` phải đổi thành `x := 0` — xóa hẳn sẽ làm mất phép gán `0`!" },
      { id: "e", text: "Mọi lệnh đứng ngay sau `goto L2` đều là mã không đến được và xóa được ngay, kể cả khi lệnh đó có nhãn `L3:`", why: "Sai: nếu lệnh đó có nhãn `L3:`, chương trình có thể nhảy từ chỗ khác tới `L3`." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Phân biệt rõ: mã không đến được (sau `goto` và không có nhãn), mã chết (biến đích không còn được đọc), và điều kiện chuẩn để xóa `L1: goto L2` (hết đường dẫn tới `L1`, khắc phục lỗi chú thích tr.6). Phép `x := x * 0` không phải phép đơn vị nên không được xóa hẳn.",
    ref: "Bài 12 tr.6–7"
  }, {
    id: "ch12-q08", type: "table", level: 2, mode: "text", tags: ["toi-uu-cuc-bo", "gap-hang", "truyen-hang", "gian-luoc-dai-so", "giam-chi-phi", "toi-uu-dong-dieu-khien"],
    stem: "Ghép 5 ví dụ biến đổi cục bộ trên slide (tr.6–7) với đúng **mã kỹ thuật**:\n- `FOLD`: Gấp hằng (Constant folding)\n- `PROP`: Truyền hằng (Constant propagation)\n- `ALG`: Giản lược biểu thức đại số\n- `STR`: Giảm chi phí tính toán\n- `FLOW`: Tối ưu dòng điều khiển",
    corner: "Ví dụ biến đổi",
    cols: ["Mã kỹ thuật"],
    rows: [
      "x := 32 + 32 → x := 64",
      "x := 32; y := x + x → x := 32; y := 64",
      "Loại bỏ x := x + 0 hoặc x := x / 1",
      "x := x * 2 → x := x << 1",
      "goto L1 (với L1: goto L2) → goto L2"
    ],
    answer: { "0|0": "FOLD", "1|0": "PROP", "2|0": "ALG", "3|0": "STR", "4|0": "FLOW" },
    explanation: "- `32 + 32 → 64` là gấp hằng (`FOLD`).\n- Thay biến `x = 32` vào `x + x` rồi tính thành `64` là truyền hằng (`PROP`, lưu ý đích đúng là `y := 64`).\n- Bỏ `+ 0`, `/ 1` là giản lược biểu thức đại số (`ALG`).\n- Thay nhân `2` bằng dịch trái `<< 1` là giảm chi phí (`STR`).\n- Nhảy thẳng tới `L2` bỏ qua cầu nối `L1` là tối ưu dòng điều khiển (`FLOW`).",
    ref: "Bài 12 tr.6–7"
  }, {
    id: "ch12-q09", type: "single", level: 2, tags: ["khoi-co-ban", "leader"],
    stem: "**Tính 1 bước (ví dụ slide).** Trong bảng phân chia khối cơ bản Quick Sort (tr.17), xét 3 dòng liên tiếp:\n```\n(12) if t5 > v goto (9)\n(13) if i >= j goto (23)\n(14) t6 = 4 * i\n```\nVì sao lệnh `(13)` tạo thành một khối cơ bản `B4` chỉ gồm **duy nhất 1 lệnh**?",
    answerImages: ["ch12-khoi"],
    options: [
      { id: "a", text: "Vì `(13)` là leader theo quy tắc (iii) (đi sau lệnh nhảy `(12)`), và `(14)` cũng là leader theo quy tắc (iii) (đi sau lệnh nhảy `(13)`)", why: "Đúng: khối của `(13)` dừng ngay trước leader kế tiếp là `(14)`, nên `B4` chỉ có đúng lệnh `(13)`." },
      { id: "b", text: "Vì bản thân mọi lệnh `if ... goto` luôn đứng một mình thành một khối cơ bản", why: "Sai: ngay ở phía trên, `(8) if t3 < v goto (5)` nằm chung khối `B2` với `(5), (6), (7)`." },
      { id: "c", text: "Vì `(13)` là đích nhảy đến của lệnh `(12)` theo quy tắc (ii)", why: "Sai: lệnh `(12)` nhảy tới `(9)`, không nhảy tới `(13)`." },
      { id: "d", text: "Vì `(13)` là lệnh kết thúc chương trình", why: "Sai: chương trình còn kéo dài đến lệnh `(30)`." }
    ],
    answer: ["a"],
    explanation: "Áp dụng quy tắc (iii) hai lần liên tiếp: `(13)` đứng sau `if ... goto` ở `(12)` nên `(13)` là leader; `(14)` đứng sau `if ... goto` ở `(13)` nên `(14)` cũng là leader. Do đó `B4` chỉ chứa lệnh `(13)`.",
    ref: "Bài 12 tr.9, 17"
  }, {
    id: "ch12-q10", type: "cloze", level: 2, tags: ["truyen-hang", "ma-chet", "khoi-co-ban"],
    stem: "**Tính 1 bước (ví dụ slide).** Hoàn thành quá trình **truyền hằng** và loại mã chết trong khối cơ bản ở trang 13 (khi chưa biết `i` có được dùng ở khối sau hay không):",
    answerImages: ["ch12-truyen-hang"],
    code: `// Trước tối ưu:
// i = 4
// t1 = i + 1
// t2 = b[t1]
// a[t1] = t2

// Sau truyền hằng và xóa biến tạm chết:
{{b2}}
t2 = b[{{b1}}]
a[{{b3}}] = t2`,
    blanks: [
      { id: "b1", choices: ["5", "i + 1", "4"], answer: "5" },
      { id: "b2", choices: ["i = 4", "t1 = 5", "(xóa cả i = 4 và t1 = 5)"], answer: "i = 4" },
      { id: "b3", choices: ["5", "t1", "4"], answer: "5" }
    ],
    explanation: "- Từ `i = 4`, truyền hằng và gấp hằng tính được `t1 = 4 + 1 = 5`.\n- Truyền `t1 = 5` xuống hai lệnh đọc/ghi mảng thành `t2 = b[5]` và `a[5] = t2`.\n- Lúc này biến tạm `t1` không còn được dùng nữa nên xóa `t1 = 5`, nhưng **giữ `i = 4`** vì `i` là biến chương trình có thể còn dùng ngoài khối cơ bản (khớp hộp màu hồng trang 13).",
    ref: "Bài 12 tr.13"
  }, {
    id: "ch12-q11", type: "single", level: 2, tags: ["copy-propagation", "khoi-co-ban"],
    stem: "**Tính 1 bước (ví dụ slide).** Xét ví dụ Copy propagation ở trang 14, giả sử ta chèn thêm lệnh `t1 = t1 + 1` vào giữa như sau:\n```\nt2 = t1\nt3 = t2 * t1\nt4 = t3\nt1 = t1 + 1\nt5 = t3 * t2\nc = t5 + t4\n```\nỞ dòng `t5 = t3 * t2`, có còn thay `t2` bằng `t1` được không và kết luận gì cho `t2 = t1`?",
    options: [
      { id: "a", text: "**Không** thay được ở `t5 = t3 * t2` vì vế phải `t1` đã bị thay đổi trước đó; do đó lệnh `t2 = t1` cũng **không** thể xóa bỏ", why: "Đúng: trước `t1 = t1 + 1`, `t2` vẫn bằng giá trị cũ của `t1` (thay được ở `t3 = t2 * t1`), nhưng sau `t1 = t1 + 1` thì `t2 ≠ t1` nên phải giữ `t2` và lệnh `t2 = t1`." },
      { id: "b", text: "Vẫn thay `t2` bằng `t1` được bình thường vì `t2` không nằm ở vế trái của lệnh `t1 = t1 + 1`", why: "Sai: điều kiện của Copy propagation `t2 = t1` đòi hỏi **cả hai biến `t2` và `t1`** đều chưa bị gán lại." },
      { id: "c", text: "Không thay được ở `t5 = t3 * t2`, nhưng vẫn xóa được `t2 = t1` vì `t3 = t2 * t1` đã thay rồi", why: "Sai: vì `t5 = t3 * t2` vẫn còn đọc `t2`, nên nếu xóa `t2 = t1` thì `t2` không có giá trị." },
      { id: "d", text: "Không thay được ở cả `t3 = t2 * t1` lẫn `t5 = t3 * t2`", why: "Sai: ở dòng `t3 = t2 * t1`, lệnh `t1 = t1 + 1` chưa thực hiện nên lúc đó `t2` vẫn bằng `t1`." }
    ],
    answer: ["a"],
    explanation: "Từ `t2 = t1`, phép thay `t2 → t1` hợp lệ trên đoạn lệnh trước khi `t2` hoặc `t1` bị gán lại. Sau lệnh `t1 = t1 + 1`, `t1` đã tăng thêm `1` trong khi `t2` giữ giá trị cũ, nên dòng `t5 = t3 * t2` bắt buộc dùng `t2` và không được xóa `t2 = t1`.",
    ref: "Bài 12 tr.14"
  }, {
    id: "ch12-q12", type: "single", level: 2, tags: ["cfg", "khoi-co-ban"],
    stem: "**Tính 1 bước (ví dụ slide).** Quan sát đồ thị dòng điều khiển (CFG) của Quick Sort ở trang 18, tập các cung đi ra từ khối `B4` (`if i >= j goto B6`) và khối `B5` (kết thúc bằng `goto B2`) là gì?",
    images: ["ch12-cfg"],
    options: [
      { id: "a", text: "`B4` có 2 cung `B4 → B5`, `B4 → B6`; `B5` chỉ có **1 cung** `B5 → B2`", why: "Đúng theo trang 18: `B4` là nhảy có điều kiện nên rẽ 2 hướng (`B6` nếu đúng, rơi xuống `B5` nếu sai); `B5` kết thúc bằng `goto B2` không điều kiện nên chỉ đi tới `B2`." },
      { id: "b", text: "`B4` có 2 cung `B4 → B5`, `B4 → B6`; `B5` có 2 cung `B5 → B2` và `B5 → B6`", why: "Sai: `B5` kết thúc bằng `goto B2` không điều kiện, không bao giờ rơi thẳng sang khối liền sau là `B6`." },
      { id: "c", text: "`B4` chỉ có 1 cung `B4 → B6`; `B5` chỉ có 1 cung `B5 → B2`", why: "Sai: khi điều kiện `i >= j` sai, dòng điều khiển từ `B4` đi xuống `B5`." },
      { id: "d", text: "`B4` có 2 cung `B4 → B3`, `B4 → B6`; `B5` chỉ có 1 cung `B5 → B2`", why: "Sai: `B4` không quay ngược lên `B3`." }
    ],
    answer: ["a"],
    explanation: "Lệnh cuối của `B4` là nhảy có điều kiện (`if i >= j goto B6`) nên sinh 2 cung: nhánh đúng tới `B6` và nhánh sai rơi xuống `B5`. Lệnh cuối của `B5` là `goto B2` không điều kiện nên chỉ có duy nhất cung `B5 → B2`.",
    ref: "Bài 12 tr.18"
  },

  /* ======================= MỨC 3 – VẬN DỤNG (7) ======================= */
  {
    id: "ch12-q13", type: "table", level: 3, mode: "text", tags: ["khoi-co-ban", "leader"],
    stem: "Cho đoạn mã ba địa chỉ mới (cộng các phần tử dương của mảng `a`, 11 lệnh):\n```\n(1)  s := 0\n(2)  i := 0\n(3)  if i >= n goto (11)\n(4)  t1 := 4 * i\n(5)  t2 := a[t1]\n(6)  if t2 <= 0 goto (8)\n(7)  s := s + t2\n(8)  t3 := i + 1\n(9)  i := t3\n(10) goto (3)\n(11) res := s\n```\nÁp dụng 3 quy tắc xác định lệnh đầu (leader), điền mã quy tắc cho 6 dòng lệnh dưới đây (dùng đúng mã: `I`, `II`, `III`, `II+III`, hoặc `KHONG` nếu không phải leader).",
    corner: "Dòng lệnh",
    cols: ["Quy tắc leader"],
    rows: [
      "(1) s := 0",
      "(3) if i >= n goto (11)",
      "(4) t1 := 4 * i",
      "(6) if t2 <= 0 goto (8)",
      "(8) t3 := i + 1",
      "(11) res := s"
    ],
    answer: { "0|0": "I", "1|0": "II", "2|0": "III", "3|0": "KHONG", "4|0": "II", "5|0": "II+III" },
    explanation: "Lần theo 3 quy tắc trang 9:\n- `(1)` là lệnh đầu tiên của chương trình → `I`.\n- `(3)` là đích nhảy của `(10) goto (3)` → `II`.\n- `(4)` đứng ngay sau lệnh nhảy `(3)` → `III`.\n- `(6)` không phải lệnh đầu chương trình, không là đích nhảy và không đứng sau lệnh nhảy (vì `(5)` là gán thường `t2 := a[t1]`) → `KHONG`.\n- `(8)` là đích nhảy của `(6) if t2 <= 0 goto (8)` (còn `(7)` đứng trước nó là lệnh gán thường `s := s + t2`) → `II`.\n- `(11)` vừa là đích nhảy của `(3)` (quy tắc ii) vừa đứng ngay sau `(10) goto (3)` (quy tắc iii) → `II+III`.\nTổng cộng có 6 leader `(1), (3), (4), (7), (8), (11)` (vì `(7)` đứng sau lệnh nhảy `(6)` theo quy tắc iii) → chia thành 6 khối cơ bản.",
    ref: "Bài 12 tr.9, 11, 17"
  }, {
    id: "ch12-q14", type: "multi", level: 3, partial: true, tags: ["toi-uu-cuc-bo", "peephole", "gap-hang", "truyen-hang", "ma-khong-den-duoc", "gian-luoc-dai-so", "giam-chi-phi"],
    stem: "Áp dụng **tối ưu cục bộ (peephole) nhiều lượt** cho đoạn mã mới sau (giả sử các biến `u, v, w` còn dùng sau đoạn mã, còn `k` và `p` chỉ dùng nội bộ trong đoạn này):\n```\nk := 4 * 2\nu := a * 1\nv := u + k\ngoto L2\na := a + 10\nL2: p := v * 4\nw := p - 0\n```\nChọn **tất cả** các biến đổi **đúng**.",
    options: [
      { id: "a", text: "Gấp hằng `k := 8`, truyền vào `v := u + 8`, rồi xóa `k := 8` vì thành mã chết", why: "Đúng: `k` chỉ dùng trong `v := u + k`; sau khi truyền hằng `8`, không lệnh nào đọc `k` nữa." },
      { id: "b", text: "Giản lược `u := a * 1` thành `u := a` (không được xóa hẳn lệnh này)", why: "Đúng: vế trái `u` khác vế phải `a`, nên `a * 1` rút gọn thành `a` nhưng vẫn phải giữ phép gán vào `u`." },
      { id: "c", text: "Xóa bỏ lệnh `a := a + 10` vì là mã không đến được", why: "Đúng: nằm ngay sau `goto L2` không điều kiện và không có nhãn nhảy tới." },
      { id: "d", text: "Giảm chi phí `p := v * 4` thành `p := v << 2` (rồi có thể truyền `w := v << 2` nếu gộp, hoặc giữ `p := v << 2; w := p`)", why: "Đúng: nhân `4 = 2²` tương đương dịch trái `2` bit (`v << 2`), sau đó `w := p - 0` giản lược thành `w := p`." },
      { id: "e", text: "Đổi `p := v * 4` thành `p := v << 4`", why: "Sai: `v << 4` tương đương `v * 16`, không phải `v * 4`." },
      { id: "f", text: "Xóa hẳn cả lệnh `u := a * 1` lẫn `w := p - 0` vì `* 1` và `- 0` là các phép toán không có tác dụng", why: "Sai: chỉ xóa hẳn khi hai vế **cùng một biến** (`x := x * 1`, `x := x - 0`). Ở đây `u` và `w` là hai biến đích còn sống sau đoạn mã." }
    ],
    answer: ["a", "b", "c", "d"],
    explanation: "Đoạn mã sau tối ưu nhiều lượt rút gọn còn:\n`u := a; v := u + 8; L2: p := v << 2; w := p` (hoặc copy propagation thêm một lượt thành `u := a; v := u + 8; L2: w := v << 2`). Lỗi hay mắc là nhầm `<< 4` và xóa nhầm lệnh giản lược đại số khi hai vế khác tên biến.",
    ref: "Bài 12 tr.4–7"
  }, {
    id: "ch12-q15", type: "order", level: 3, tags: ["khoi-co-ban", "truyen-hang", "copy-propagation", "ma-chet"],
    stem: "Xét khối cơ bản mới (chỉ `y` sống ra ngoài khối):\n```\nn := 3\nt1 := n + 5\nt2 := t1\nt3 := t2 * 2\ny := t3 + 0\n```\nSắp xếp **4 bước tối ưu dây chuyền** sau theo đúng thứ tự kích hoạt từ đầu đến cuối.",
    items: [
      { id: "s1", text: "Truyền hằng `n = 3` và gấp hằng để có `t1 := 8`" },
      { id: "s2", text: "Truyền giá trị `8` qua `t2` và `t3` (kết hợp gấp hằng) để có `t2 := 8`, `t3 := 16`, `y := 16 + 0`" },
      { id: "s3", text: "Giản lược đại số tại lệnh cuối thành `y := 16`" },
      { id: "s4", text: "Loại mã chết xóa các biến tạm `t1, t2, t3` không còn dùng, còn lại `n := 3; y := 16` (giữ `n` nếu `n` còn có thể sống ngoài khối)" }
    ],
    answerOrder: ["s1", "s2", "s3", "s4"],
    explanation: "Thứ tự kích hoạt: gấp/truyền hằng từ `n := 3` tạo `t1 := 8` → tiếp tục truyền xuống `t2, t3, y` ra `y := 16 + 0` → giản lược đại số `+ 0` thành `y := 16` → lúc này `t1, t2, t3` không còn chỗ đọc nào nên bị xóa thành mã chết.",
    ref: "Bài 12 tr.4, 10, 13–14"
  }, {
    id: "ch12-q16", type: "single", level: 3, tags: ["cse", "khoi-co-ban"],
    stem: "Áp dụng **loại biểu thức con chung (CSE)** cho khối cơ bản mới dưới đây (cẩn trọng các lệnh gán lại biến ở giữa):\n```\n(1) t1 := a + b\n(2) c := t1 * 2\n(3) t2 := a + b\n(4) a := c - 1\n(5) t3 := a + b\n(6) d := t2 + t3\n```\nPhương án nào mô tả **đúng** kết quả tối ưu và giá trị của `d` khi ban đầu `a = 2, b = 3`?",
    options: [
      { id: "a", text: "Chỉ bỏ được `(3) t2 := a + b` (đổi `(6)` thành `d := t1 + t3`), **không** bỏ được `(5) t3 := a + b` vì `(4)` đã sửa `a`; kết quả `d = 17`", why: "Đúng: với `a=2, b=3`, `t1=5, c=10, a=9, t3=12, d=5+12=17`. Lệnh `(3)` nằm trước `(4)` nên trùng `t1`, còn `(5)` nằm sau `(4)` nên `a + b` mang giá trị mới." },
      { id: "b", text: "Bỏ cả `(3)` lẫn `(5)`, đổi `(6)` thành `d := t1 + t1`; kết quả `d = 10`", why: "Sai: `(4)` đã gán lại `a := c - 1`, nên ở `(5)` biểu thức `a + b` cho `12 ≠ 5`; bỏ `(5)` làm `d` sai thành `10 ≠ 17`." },
      { id: "c", text: "Không bỏ được cả `(3)` lẫn `(5)` vì trong khối có lệnh gán lại biến `a` ở dòng `(4)`", why: "Sai: lệnh gán lại ở dòng `(4)` không làm vô hiệu hóa CSE ở dòng `(3)` phía trước nó." },
      { id: "d", text: "Giữ `(3)` nhưng bỏ được `(5)` vì `(4)` chỉ phụ thuộc vào `c` chứ không dùng `a` ở vế phải", why: "Sai: `a` nằm ở **vế trái** của `(4)` (bị ghi đè), làm giá trị `a + b` sau `(4)` bị đổi." }
    ],
    answer: ["a"],
    explanation: "Kiểm tra dọc từ trên xuống: từ `(1)` tới `(3)`, cả `a` và `b` chưa đổi → `(3)` dư, thay `t2` bằng `t1`. Đến `(4)`, `a` bị gán lại thành `c - 1 = 9`, nên tại `(5)` giá trị `a + b` mới là `12`, bắt buộc tính `t3 := a + b`. Cuối cùng `d = t1 + t3 = 5 + 12 = 17`.",
    ref: "Bài 12 tr.12"
  }, {
    id: "ch12-q17", type: "table", level: 3, mode: "text", tags: ["copy-propagation", "khoi-co-ban"],
    stem: "Cho khối cơ bản mới (chỉ `out1, out2, out3` được đọc sau khối):\n```\n(1) p := x\n(2) q := p + 1\n(3) r := q\n(4) x := x + 2\n(5) out1 := p + r\n(6) q := 10\n(7) out2 := r * 2\n(8) out3 := q + x\n```\nÁp dụng **Copy propagation** cho hai lệnh sao chép `(1) p := x` và `(3) r := q`, điền `CO` (thay được) hoặc `KHONG` (không thay được) vào từng vị trí trong bảng.",
    corner: "Vị trí xét thay thế",
    cols: ["Thay được? (CO/KHONG)"],
    rows: [
      "Tại (2): thay p bằng x",
      "Tại (5): thay p bằng x",
      "Tại (5): thay r bằng q",
      "Tại (7): thay r bằng q"
    ],
    answer: { "0|0": "CO", "1|0": "KHONG", "2|0": "CO", "3|0": "KHONG" },
    explanation: "- Từ `(1) p := x` đến `(2)`: cả `p` và `x` đều chưa đổi → `CO` (`q := x + 1`).\n- Trước `(5)`, lệnh `(4)` sửa `x := x + 2` (vế phải của `p := x` bị đổi) → tại `(5)` **không** thay `p` bằng `x` được (`KHONG`). (Kiểm với `x=5`: đúng là `out1 = 5 + 6 = 11`, thay nhầm sẽ thành `7 + 6 = 13`.)\n- Từ `(3) r := q` đến `(5)`: cả `r` và `q` chưa đổi → `CO` (`out1 := p + q`).\n- Trước `(7)`, lệnh `(6)` sửa `q := 10` → tại `(7)` **không** thay `r` bằng `q` được (`KHONG`, thay nhầm sẽ thành `20 ≠ 12`).\nVì `(5)` vẫn đọc `p` và `(7)` vẫn đọc `r`, cả hai lệnh `(1)` và `(3)` đều chưa bị xóa thành mã chết.",
    ref: "Bài 12 tr.14"
  }, {
    id: "ch12-q18", type: "cloze", level: 3, tags: ["cse", "copy-propagation", "cfg"],
    stem: "Cho đồ thị dòng điều khiển (CFG) 4 khối cơ bản mới (chỉ hai biến `x, y` và mảng `a` sống sau `B4`; `k` và mảng `a` **không** bị sửa trước `B4`):\n```\nB1: t1 := 4 * k\n    u := a[t1]\n    if u > 0 goto B3\n\nB2: t2 := 4 * k\n    v := a[t2]\n    x := v + 1\n    goto B4\n\nB3: t3 := 4 * k\n    y := t3 + 2\n\nB4: t4 := 4 * k\n    a[t4] := z\n```\nÁp dụng **CSE toàn cục**, **Copy propagation** và **loại mã chết** trên CFG, hoàn thành phần thân đã tối ưu của `B2, B3, B4`:",
    code: `B1: t1 := 4 * k
    u := a[t1]
    if u > 0 goto B3

B2: x := {{b1}} + 1
    goto B4

B3: y := {{b2}} + 2

B4: a[{{b3}}] := z`,
    blanks: [
      { id: "b1", choices: ["u", "v", "t1"], answer: "u" },
      { id: "b2", choices: ["t1", "u", "t3"], answer: "t1" },
      { id: "b3", choices: ["t1", "t4", "u"], answer: "t1" }
    ],
    explanation: "- Mọi đường tới `B2`, `B3`, `B4` đều đi qua `B1`, không có lệnh nào sửa `k` hay ghi vào `a` trước `B4`.\n- Tại `B2`: CSE toàn cục bỏ `t2 := 4 * k` (dùng `t1`) và bỏ `v := a[t1]` (thành `v = u`); sau đó Copy propagation thay `v` thành `u` (`x := u + 1`) và xóa `v := u`.\n- Tại `B3`: CSE toàn cục thay `t3 := 4 * k` bằng `t1` → `y := t1 + 2`.\n- Tại `B4`: cả hai nhánh `B2` và `B3` đều có sẵn `t1 = 4 * k` và đều không đổi `k` → bỏ `t4 := 4 * k`, đổi thành `a[t1] := z`.",
    ref: "Bài 12 tr.18, 25–32"
  }, {
    id: "ch12-q19", type: "single", level: 3, tags: ["giam-chi-phi", "bien-cam-ung"],
    stem: "Cho vòng lặp duyệt 10 phần tử mảng `d` (chỉ có biến `s` được dùng sau vòng lặp):\n```\nB1: s := 0\n    k := 0\nB2: t1 := 8 * k\n    t2 := d[t1]\n    s := s + t2\n    k := k + 1\n    if k < 10 goto B2\n```\nÁp dụng **giảm chi phí** cho phép nhân `8 * k` và **loại biến cảm ứng `k`**, đoạn mã nào sau đây **tương đương đúng**?",
    options: [
      { id: "a", text: "`B1: s := 0; t1 := 0` | `B2: t2 := d[t1]; s := s + t2; t1 := t1 + 8; if t1 < 80 goto B2`", why: "Đúng: `t1` khởi đầu bằng `8 * 0 = 0`, mỗi vòng tăng `8` (sau khi đọc `d[t1]`), và điều kiện `k < 10` nhân `8` thành `t1 < 80` trước khi xóa `k`." },
      { id: "b", text: "`B1: s := 0; t1 := 0` | `B2: t2 := d[t1]; s := s + t2; t1 := t1 + 8; if k < 10 goto B2`", why: "Sai: đã xóa `k := k + 1` nhưng vẫn giữ `if k < 10` khiến `k = 0` mãi và lặp vô hạn (giống lỗi slide tr.34)." },
      { id: "c", text: "`B1: s := 0; t1 := 0` | `B2: t2 := d[t1]; s := s + t2; t1 := t1 + 8; if t1 < 10 goto B2`", why: "Sai: quên nhân cận `10` với `8`, nên vòng lặp chỉ chạy `2` lần (`t1 = 0, 8`) rồi thoát sớm." },
      { id: "d", text: "`B1: s := 0; t1 := 0` | `B2: t1 := t1 + 8; t2 := d[t1]; s := s + t2; if t1 < 80 goto B2`", why: "Sai: đặt `t1 := t1 + 8` trước `d[t1]` làm bỏ qua `d[0]` và đọc lố sang `d[80]`." }
    ],
    answer: ["a"],
    explanation: "Với biến cảm ứng `t1 = 8 * k`: khi `k = 0` thì `t1 = 0`; mỗi bước `k := k + 1` ứng với `t1 := t1 + 8` đặt ở đúng vị trí sau lệnh dùng `d[t1]`; điều kiện `k < 10` tương đương `8 * k < 8 * 10`, tức `t1 < 80`.",
    ref: "Bài 12 tr.7, 33–34"
  },

  /* ======================= MỨC 4 – VẬN DỤNG CAO (5) ======================= */
  {
    id: "ch12-q20", type: "scenario", level: 4, tags: ["giam-chi-phi", "bien-cam-ung", "toi-uu-ma"],
    stem: "Trang 34 của slide thực hiện **Giảm chi phí** trên Quick Sort như sau: thêm `t2 = 4 * i` và `t4 = 4 * j` vào `B1`; rút `B2` thành `t2 = t2 + 4; t3 = a[t2]; if t3 < v goto B2`; rút `B3` thành `t4 = t4 - 4; t5 = a[t4]; if t5 > v goto B3`; nhưng giữ nguyên **`B4: if i >= j goto B6`**. Toàn bộ mã trang 34:\n```\nB1: i = m - 1\n    j = n\n    t1 = 4 * n\n    v = a[t1]\n    t2 = 4 * i\n    t4 = 4 * j\nB2: t2 = t2 + 4\n    t3 = a[t2]\n    if t3 < v goto B2\nB3: t4 = t4 - 4\n    t5 = a[t4]\n    if t5 > v goto B3\nB4: if i >= j goto B6\nB5: a[t2] = t5\n    a[t4] = t3\n    goto B2\nB6: t14 = a[t1]\n    a[t2] = t14\n    a[t1] = t3\n```",
    parts: [{
      type: "single",
      stem: "Khi chạy đoạn mã trang 34 với `m = 0, n = 2` (tức đầu `B1` gán `i = m - 1 = -1`, `j = n = 2`), điều gì xảy ra và yêu cầu tối ưu mã nào ở trang 2 bị vi phạm?",
      options: [
        { id: "a", text: "Vòng lặp chạy **vô hạn** vì `i = -1` và `j = 2` không bao giờ đổi nên `i >= j` luôn sai — vi phạm **Yêu cầu 1** (chương trình sau tối ưu phải tương đương)", why: "Đúng: slide đã xóa `i = i + 1` và `j = j - 1` nhưng quên cập nhật điều kiện nhảy ở `B4`." },
        { id: "b", text: "Chương trình thoát ngay ở lần đầu tiên tới `B4` vì `t2` và `t4` chưa được dùng trong `B4`", why: "Sai: `i = -1 < j = 2` làm `if i >= j` **sai**, nên nhảy xuống `B5` rồi quay về `B2`, lặp vô tận." },
        { id: "c", text: "Kết quả mảng vẫn đúng, chỉ tăng thêm thời gian chạy trung bình (vi phạm Yêu cầu 2)", why: "Sai: vòng lặp không bao giờ kết thúc và truy cập ngoài biên mảng." },
        { id: "d", text: "Không vi phạm yêu cầu nào vì `B2` và `B3` vẫn so sánh đúng `t3 < v` và `t5 > v`", why: "Sai: các lần lặp sau vẫn bị mắc kẹt vì `B4` không bao giờ thoát sang `B6`." }
      ],
      answer: ["a"],
      explanation: "Do `i` và `j` bị ngừng cập nhật mà `B4` vẫn kiểm tra `i >= j`, biểu thức điều kiện giữ nguyên giá trị `false` mãi mãi → vi phạm Yêu cầu 1 (tính tương đương ngữ nghĩa)."
    }, {
      type: "single",
      stem: "Để sửa lỗi trang 34 thành hợp lệ mà vẫn xóa được `i = i + 1` và `j = j - 1`, phải sửa khối `B4` như thế nào?",
      options: [
        { id: "a", text: "Đổi `B4` thành `if t2 >= t4 goto B6` (vì `t2 = 4 * i`, `t4 = 4 * j` và `4 > 0`)", why: "Đúng: nhân hai vế bất đẳng thức với hằng dương `4` giữ nguyên chiều so sánh." },
        { id: "b", text: "Đổi `B4` thành `if t3 >= t5 goto B6`", why: "Sai: `t3 = a[t2]` và `t5 = a[t4]` là giá trị phần tử mảng, không phải chỉ số vị trí." },
        { id: "c", text: "Đổi `B4` thành `if t2 <= t4 goto B6`", why: "Sai: đảo ngược chiều so sánh, thoát vòng lặp ngay khi chưa giao nhau." },
        { id: "d", text: "Không thể xóa `i = i + 1` và `j = j - 1` trong mọi trường hợp", why: "Sai: vì `i, j` không còn dùng ở đâu ngoài `B4` (hoặc sau vòng lặp nếu chưa cần), sau khi đổi `B4` sang `t2 >= t4` thì xóa `i, j` hoàn toàn hợp lệ." }
      ],
      answer: ["a"],
      explanation: "Do `t2 = 4 * i` và `t4 = 4 * j` với `4 > 0`, bất đẳng thức `i >= j` tương đương hoàn toàn với `t2 >= t4`."
    }, {
      type: "single",
      stem: "Với bản đã sửa (`B4: if t2 >= t4 goto B6`) chạy trên mảng 3 phần tử `a = [30, 10, 20]` (địa chỉ byte `a[0]=30, a[4]=10, a[8]=20`, `m=0, n=2`), tại lần đầu tiên đến `B4` cặp `(t2, t4)` bằng bao nhiêu và trạng thái mảng sau khi xong `B6` là gì?",
      options: [
        { id: "a", text: "Lần đầu tới `B4` có `(t2, t4) = (0, 4)`; mảng cuối là `[10, 20, 30]`", why: "Đúng: `v = a[8] = 20`, `t2 = -4+4 = 0` (`a[0]=30 >= 20` dừng), `t4 = 8-4 = 4` (`a[4]=10 <= 20` dừng). `0 < 4` nên vào `B5` đổi thành `[10, 30, 20]`; vòng 2 có `t2 = 4` (`30 >= 20`), `t4 = 0` (`10 <= 20`) → `4 >= 0` sang `B6` đổi `a[4]` với `a[8]` được `[10, 20, 30]`." },
        { id: "b", text: "Lần đầu tới `B4` có `(t2, t4) = (4, 4)`; mảng cuối là `[10, 20, 30]`", why: "Sai: tại `t2 = 0` thì `a[0] = 30` không nhỏ hơn `v = 20`, nên `B2` dừng ngay ở `t2 = 0`." },
        { id: "c", text: "Lần đầu tới `B4` có `(t2, t4) = (0, 8)`; mảng cuối là `[20, 10, 30]`", why: "Sai: `B3` luôn thực hiện `t4 = t4 - 4` trước khi kiểm tra nên `t4` giảm từ `8` xuống `4`." },
        { id: "d", text: "Lần đầu tới `B4` có `(t2, t4) = (0, 4)`; mảng cuối là `[10, 30, 20]`", why: "Sai: đó mới là mảng sau `B5`, chưa qua bước hoán đổi chốt trong `B6`." }
      ],
      answer: ["a"],
      explanation: "Vết kiểm chứng trên `a = [30, 10, 20]`:\n1. `B1`: `t1 = 8, v = 20, t2 = -4, t4 = 8`.\n2. `B2` → `t2 = 0, t3 = 30`; `B3` → `t4 = 4, t5 = 10`.\n3. `B4` (`0 >= 4` sai) → `B5` đổi `a[0]` và `a[4]` thành `[10, 30, 20]`.\n4. Quay về `B2` → `t2 = 4, t3 = 30`; `B3` → `t4 = 0, t5 = 10`.\n5. `B4` (`4 >= 0` đúng) → `B6` đổi `a[4]` với `a[8]` được `[10, 20, 30]`.",
      ref: "Bài 12 tr.2, 33–34"
    }],
    explanation: "Lỗi ở trang 34 là ví dụ điển hình về việc quên quy đổi điều kiện điều khiển khi loại biến cảm ứng gốc (`i, j`). Đổi `B4` thành `if t2 >= t4 goto B6` khôi phục hoàn toàn tính tương đương ngữ nghĩa.",
    ref: "Bài 12 tr.2, 33–34"
  }, {
    id: "ch12-q21", type: "scenario", level: 4, tags: ["cse", "cfg", "toi-uu-ma"],
    stem: "Xét điều kiện an toàn khi thực hiện **CSE toàn cục** trên CFG (Quick Sort tr.25–31 và cấu trúc rẽ nhánh tổng quát). CFG Quick Sort dùng cho hai ý đầu:\n```\nB1: i = m - 1\n    j = n\n    t1 = 4 * n\n    v = a[t1]\nB2: i = i + 1\n    t2 = 4 * i\n    t3 = a[t2]\n    if t3 < v goto B2\nB3: j = j - 1\n    t4 = 4 * j\n    t5 = a[t4]\n    if t5 > v goto B3\nB4: if i >= j goto B6\nB5: x = t3\n    a[t2] = t5\n    a[t4] = x\n    goto B2\nB6: x = a[t2]\n    t14 = a[t1]\n    a[t2] = t14\n    a[t1] = x\n```",
    parts: [{
      type: "single",
      stem: "Trên CFG Quick Sort tr.30–31, khối `B1` đã tính `v = a[t1]` (với `t1 = 4 * n`). Vì sao ở `B6`, lệnh `t14 = a[t1]` **không** được thay bằng `t14 = v` (dù `t1` và `n` không đổi)?",
      options: [
        { id: "a", text: "Vì giữa `B1` và `B6`, đường đi có thể lặp qua `B5` chứa các lệnh **ghi vào mảng `a`** (`a[t2] = t5`, `a[t4] = x`), nên phân tích tĩnh không bảo đảm `a[t1]` vẫn giữ giá trị `v`", why: "Đúng: trình biên dịch không biết chắc liệu chỉ số `t2` hoặc `t4` ở `B5` có trùng với `t1` hay không (thực tế ngay cả khi `t2 = t1`, giá trị ô `a[t1]` có thể bị ghi đè trong `B5` ở các bài toán khác)." },
        { id: "b", text: "Vì trong `B1`, biến `t1` không đi qua vòng lặp `B2`", why: "Sai: ngay trên dòng dưới của `B6`, slide vẫn dùng lại `t1` bình thường (`a[t1] = t3`) vì `n` không đổi." },
        { id: "c", text: "Vì `B6` là khối cuối cùng nên không được dùng biến ở `B1`", why: "Sai: CSE toàn cục dùng lại được biến từ bất kỳ khối tiền bối nào nếu biểu thức còn hợp lệ." },
        { id: "d", text: "Vì phép truy cập mảng `a[...]` không bao giờ được áp dụng CSE toàn cục", why: "Sai: ngay dòng 2 của `B6`, `x = a[t2]` đã được CSE toàn cục thay thành `x = t3` từ `B2`." }
      ],
      answer: ["a"],
      explanation: "CSE toàn cục cho biểu thức truy cập mảng `a[t1]` đòi hỏi trên mọi đường đi từ lúc tính `v = a[t1]` đến `B6`, mảng `a` không bị ghi đè ở vị trí có khả năng trùng `t1`. Sự có mặt của `B5` (ghi `a[t2]`, `a[t4]`) phá vỡ điều kiện này."
    }, {
      type: "single",
      stem: "Ngược lại, vì sao ở đầu khối `B6` lệnh `x = a[t2]` **lại thay được** bằng `x = t3` (lấy `t3 = a[t2]` từ `B2`)?",
      options: [
        { id: "a", text: "Vì mọi đường đi tới `B6` đều phải qua chặng cuối `B2 → B3 → B4 → B6`, trong chặng đó không có lệnh ghi mảng `a` và `t2` không bị sửa", why: "Đúng: ngay cả khi trước đó có lặp qua `B5`, chương trình luôn phải quay lại `B2` tính mới `t2` và `t3 = a[t2]` trước khi qua `B3 → B4 → B6`." },
        { id: "b", text: "Vì `B2` đứng ngay bên trái `B6` trên hình vẽ CFG", why: "Sai: vị trí vẽ trên trang slide không quyết định luồng thực thi." },
        { id: "c", text: "Vì biến `x` không quan trọng bằng `t14`", why: "Sai hoàn toàn." },
        { id: "d", text: "Vì `a[t2]` không bao giờ trùng với `a[t4]`", why: "Sai: `B5` hoàn toàn có thể ghi vào ô bất kỳ, lý do đúng là `B2` tính lại `t3 = a[t2]` **sau** mọi lần chạy `B5`." }
      ],
      answer: ["a"],
      explanation: "Mọi đường đi kết thúc ở `B6` có dạng `B1 → ... → B2 → B3 → B4 → B6`. Trên đoạn `B2 → B3 → B4 → B6` không hề có lệnh sửa `t2` hay ghi mảng `a`, nên `t3` chắc chắn bằng `a[t2]`."
    }, {
      type: "single",
      stem: "Xét CFG rẽ nhánh mới: `B1` phân nhánh sang `B2` (có tính `p := a * b`) hoặc `B3` (không tính `a * b`), rồi cả hai hội tụ về `B4` (có lệnh `q := a * b`). Ở `B4`, có được phép xóa `a * b` để thay bằng `p` không?",
      options: [
        { id: "a", text: "**Không**, vì biểu thức `a * b` chỉ sẵn có trên đường qua `B2`, không sẵn có trên đường qua `B3`", why: "Đúng: nếu chạy theo nhánh `B1 → B3 → B4`, biến `p` thậm chí chưa từng được gán." },
        { id: "b", text: "**Có**, miễn là cả `a` và `b` không bị sửa trong `B3`", why: "Sai: `B3` không sửa `a, b` nhưng cũng không tính `p := a * b`." },
        { id: "c", text: "**Có**, nếu chép thêm `p := 0` vào đầu `B1`", why: "Sai: nếu chạy qua `B3`, `q` sẽ nhận `0` thay vì `a * b`." },
        { id: "d", text: "**Không**, chỉ vì `B4` không có câu lệnh nhảy nào ở cuối", why: "Sai: lý do là thiếu biểu thức sẵn có trên nhánh `B3`, không liên quan câu lệnh cuối `B4`." }
      ],
      answer: ["a"],
      explanation: "Điều kiện tiên quyết của CSE toàn cục là biểu thức phải **sẵn có trên mọi đường đi** dẫn tới điểm xét, với các toán hạng không bị gán lại.",
      ref: "Bài 12 tr.25–31"
    }],
    explanation: "Ba câu hỏi làm rõ bản chất an toàn của CSE toàn cục: phải xét **mọi đường đi** dẫn tới khối và xét **tất cả lệnh ghi đè** (kể cả ghi gián tiếp vào mảng) trên các đường đó.",
    ref: "Bài 12 tr.25–31"
  }, {
    id: "ch12-q22", type: "single", level: 4, tags: ["toi-uu-cuc-bo", "truyen-hang", "toi-uu-dong-dieu-khien"],
    stem: "**Đánh giá.** Trên trang 6 của slide có hai ví dụ tối ưu cục bộ:\n```\n(I)  Constant propagation:\n     x := 32\n     y := x + x   ──►   x := 64\n\n(II) Tối ưu dòng điều khiển (giả sử có cả `goto L1`, `if c > 0 goto L1` và `L2` đứng cuối):\n     goto L1     ──►   goto L2\n     ...\n     L1: goto L2  ← \"Không cần nếu không còn lệnh sau L2\"\n```\nNhận xét nào sau đây **bắt đúng và đầy đủ cả hai lỗi** trong trang 6?",
    options: [
      { id: "a", text: "(I) ghi sai biến đích (`y := 64` bị viết thành `x := 64`, đồng thời mất giá trị `x = 32` nếu `x` còn dùng); (II) điều kiện xóa `L1: goto L2` sai (sự có hay không có lệnh sau `L2` không liên quan, mà chỉ xóa được khi không còn lệnh nhảy/luồng nào tới `L1` — như `if c > 0 goto L1`)", why: "Đúng cả hai lỗi của trang 6." },
      { id: "b", text: "(I) đúng vì `x` trở thành mã chết nên gộp luôn vào `x := 64`; (II) sai vì không bao giờ được đổi `goto L1` thành `goto L2`", why: "Sai: không được ghi đè kết quả của `y` vào `x`, còn đổi `goto L1 → goto L2` là hợp lệ." },
      { id: "c", text: "(I) sai vì `x := 32` không truyền được vào `x + x`; (II) đúng hoàn toàn như slide chú thích", why: "Sai: ngược hoàn toàn — (I) truyền hằng được nhưng đích phải là `y`, còn điều kiện của (II) bị sai." },
      { id: "d", text: "(I) chỉ thiếu bước đổi `x := 32` thành `x := 64`; (II) chỉ xóa được khi trước `L1` là một lệnh `goto` không điều kiện", why: "Sai: (I) đích phải là `y := 64`; (II) còn phải bảo đảm không có `if ... goto L1` hay `goto L1` nào khác trỏ tới `L1`." }
    ],
    answer: ["a"],
    explanation: "Trang 6 chứa đúng 2 lỗi: (I) gán nhầm biến đích `x := 64` thay vì `y := 64` (và chỉ xóa `x := 32` nếu `x` chết); (II) đặt sai điều kiện xóa `L1: goto L2` theo vị trí sau `L2`, trong khi điều kiện đúng là `L1` không còn bất kỳ đường đi nào trỏ tới.",
    ref: "Bài 12 tr.6"
  }, {
    id: "ch12-q23", type: "multi", level: 4, partial: true, tags: ["cse", "copy-propagation", "gian-luoc-dai-so", "giam-chi-phi", "cfg"],
    stem: "**Đánh giá.** Cho CFG mới 4 khối (tất cả `a, w` sống sau `B4`):\n```\nB1: p := 4 * i\n    q := a[p]\n    r := p\n    if q > 0 goto B3\n\nB2: i := i + 1\n    s := 4 * i\n    a[s] := 0\n    goto B4\n\nB3: t := 4 * i\n    a[t] := 1\n\nB4: u := 4 * i\n    v := r + u\n    w := v * 0\n```\nMột bạn học viên thực hiện 6 bước tối ưu dưới đây. Hãy chọn **tất cả các bước làm SAI**.",
    options: [
      { id: "a", text: "Trong `B2`, xóa `s := 4 * i` rồi dùng `a[p] := 0`", why: "Đúng là bước làm **SAI**: trước đó `i := i + 1` đã đổi `i`, nên `4 * i` ở `B2` không bằng `p`." },
      { id: "b", text: "Trong `B4`, xóa `u := 4 * i` rồi đổi thành `v := r + p`", why: "Đúng là bước làm **SAI**: trên đường đi qua `B2`, biến `i` đã tăng thêm `1` (còn qua `B3` thì chưa), nên `4 * i` tại `B4` không bằng `p` trên mọi đường đi." },
      { id: "c", text: "Trong `B4`, xóa hẳn lệnh `w := v * 0` khỏi khối", why: "Đúng là bước làm **SAI**: `w := v * 0` phải rút thành `w := 0`, xóa hẳn sẽ làm `w` mất giá trị `0`." },
      { id: "d", text: "Trong `B1`, đổi `p := 4 * i` thành `p := i << 4`", why: "Đúng là bước làm **SAI**: nhân `4` tương đương `i << 2`, không phải `i << 4` (`* 16`)." },
      { id: "e", text: "Trong `B3`, xóa `t := 4 * i` và đổi `a[t] := 1` thành `a[p] := 1`", why: "Không chọn — bước này **ĐÚNG**: đường đi `B1 → B3` không thay đổi `i`, nên tại `B3` thì `4 * i = p`." },
      { id: "f", text: "Trong `B4`, thay `r` bằng `p` (`v := p + u`) rồi xóa `r := p` ở `B1`", why: "Không chọn — bước này **ĐÚNG**: cả `r` và `p` đều không bị gán lại trong `B2` lẫn `B3`, và `r` không còn dùng ở đâu khác." }
    ],
    answer: ["a", "b", "c", "d"],
    explanation: "Bốn lỗi sai cần bắt: CSE bỏ qua lệnh sửa `i` trong `B2`; CSE toàn cục tại khối hội tụ `B4` khi nhánh `B2` đã sửa `i`; xóa hẳn phép nhân `0` thay vì gán `w := 0`; nhầm hệ số dịch bit `<< 4` thay vì `<< 2`. Hai bước còn lại (dùng `a[p]` trong `B3`, thay `r` bằng `p` trong `B4`) đều bảo toàn ngữ nghĩa đúng.",
    ref: "Bài 12 tr.7, 12–14, 25–32"
  }, {
    id: "ch12-q24", type: "scenario", level: 4, tags: ["toi-uu-cuc-bo", "cse", "giam-chi-phi", "bien-cam-ung", "toi-uu-dong-dieu-khien"],
    stem: "**Sáng tạo.** Thiết kế chuỗi tối ưu tổng hợp cho đoạn mã ba địa chỉ mới (các mảng `a, b, c` lưu số nguyên 4 byte; sau `L3` chỉ mảng `c` còn sống):\n```\n    step := 2 + 2\n    i := 0\nL1: if i >= 10 goto L3\n    t1 := step * i\n    t2 := a[t1]\n    t3 := t2 * 2\n    t4 := step * i\n    t5 := b[t4]\n    t6 := t3 + t5\n    c[t4] := t6\n    i := i + 1\n    goto L2\nL2: goto L1\nL3: ...\n```",
    parts: [{
      type: "single",
      stem: "Trình tự phối hợp các phép tối ưu nào sau đây hợp lý nhất để chúng tự kích hoạt lẫn nhau và đưa thân vòng lặp về dạng gọn nhất?",
      options: [
        { id: "a", text: "(1) Gấp & truyền `step = 4` → (2) CSE bỏ `t4 := 4 * i` (dùng `t1`) → (3) Giảm chi phí `t2 * 2 → t2 + t2` (hoặc `t2 << 1`) và biến `t1 := 4 * i` thành `t1 := 0` + `t1 := t1 + 4`, đổi `if t1 >= 40 goto L3`, xóa `i` → (4) Rút gọn `goto L2 → goto L1` và xóa `L2`", why: "Đúng: gấp hằng `step = 4` biến phép tính thành `4 * i`, giúp lộ CSE cho `t4`, rồi biến cảm ứng loại được cả `step` lẫn `i`, cuối cùng dọn cầu nối `L2`." },
        { id: "b", text: "(1) Xóa `L2: goto L1` trước khi đổi `goto L2` → (2) Xóa `i := i + 1` mà giữ `if i >= 10 goto L3` → (3) Giữ `t4 := step * i`", why: "Sai hoàn toàn: xóa `L2` trước khi đổi đích nhảy làm hỏng nhãn, còn giữ `if i >= 10` gây lặp vô hạn." },
        { id: "c", text: "(1) Gấp `step := 4` rồi bỏ luôn `t1 := 4 * i` và `t4 := 4 * i` vì đều nhân 4 → (2) Đổi `if t1 >= 10 goto L3`", why: "Sai: vừa thiếu địa chỉ `4 * i` vừa quên nhân cận `10 * 4 = 40`." },
        { id: "d", text: "(1) Copy propagation biến `t3 := t2` → (2) Xóa `t2 := a[t1]` thành mã chết", why: "Sai: `t3 := t2 * 2` không phải phép sao chép đơn." }
      ],
      answer: ["a"],
      explanation: "Chuỗi 4 pha phối hợp nhịp nhàng: gấp/truyền hằng → CSE → giảm chi phí & loại biến cảm ứng → tối ưu dòng điều khiển."
    }, {
      type: "single",
      stem: "Sau khi áp dụng chuỗi tối ưu đúng, đoạn mã trong thân vòng lặp `L1` (không tính khởi tạo `t1 := 0` trước `L1` và nhãn `L3`) còn lại bao nhiêu lệnh và có phép nhân nào không?",
      options: [
        { id: "a", text: "8 lệnh (`if t1 >= 40 goto L3`, `t2 := a[t1]`, `t3 := t2 + t2`, `t5 := b[t1]`, `t6 := t3 + t5`, `c[t1] := t6`, `t1 := t1 + 4`, `goto L1`), **0 phép nhân**", why: "Đúng: giảm từ 12 lệnh (trong đó có 3 phép nhân mỗi lần lặp) xuống còn 8 lệnh và 0 phép nhân." },
        { id: "b", text: "9 lệnh, còn 1 phép nhân `t3 := t2 * 2`", why: "Sai: `t3 := t2 * 2` giảm chi phí được thành `t2 + t2` hoặc `t2 << 1`." },
        { id: "c", text: "7 lệnh vì xóa được cả `t1 := t1 + 4`", why: "Sai: `t1` phải tăng thêm `4` sau mỗi vòng." },
        { id: "d", text: "8 lệnh với điều kiện `if t1 >= 10 goto L3`", why: "Sai: cận đúng phải là `40 = 4 * 10`." }
      ],
      answer: ["a"],
      explanation: "Mọi phép nhân (`step * i` × 2 và `t2 * 2`) cùng bước nhảy thừa `L2: goto L1` đều bị loại bỏ.",
    }, {
      type: "single",
      stem: "Vì sao ở bước cuối không được gộp hai lệnh `t6 := t3 + t5` và `c[t1] := t6` thành một lệnh `c[t1] := t3 + t5`?",
      options: [
        { id: "a", text: "Vì vi phạm khuôn dạng **mã ba địa chỉ**: một lệnh chỉ chứa tối đa một phép toán hoặc truy cập chỉ số ở vế phải, không gộp vừa cộng vừa gán chỉ số mảng", why: "Đúng (liên hệ Bài 11 tr.5–8): `c[t1] := t3 + t5` có tới 4 toán hạng/tác vụ (`c, t1, t3, t5` và cả `+` lẫn ghi mảng)." },
        { id: "b", text: "Vì `t6` là biến toàn cục còn sống sau vòng lặp", why: "Sai: đề đã nêu sau `L3` chỉ mảng `c` còn sống." },
        { id: "c", text: "Vì phép cộng có độ ưu tiên thấp hơn phép truy cập mảng", why: "Sai: đây là ràng buộc biểu diễn trung gian, không phải lỗi ưu tiên." },
        { id: "d", text: "Vì lệnh gán chỉ số mảng chỉ được phép nằm ngoài vòng lặp", why: "Sai hoàn toàn." }
      ],
      answer: ["a"],
      explanation: "Tối ưu mã trung gian vẫn phải tạo ra chương trình **mã ba địa chỉ hợp lệ** (tối đa 3 địa chỉ, 1 phép toán/lệnh).",
      ref: "Bài 12 tr.4–7, 12–15, 33–34"
    }],
    explanation: "Chạy kiểm chứng trên `10` phần tử bất kỳ: cả đoạn mã 12 lệnh gốc lẫn đoạn mã 8 lệnh tối ưu (với `t1 := 0` trước `L1`) đều ghi đúng cùng giá trị `c[4*i] = 2 * a[4*i] + b[4*i]` với `i = 0..9`.",
    ref: "Bài 12 tr.4–7, 12–15, 33–34"
  },

  /* ======================= ĐỀ NÂNG CAO q25–q34 (design/ch12-nang-cao.md, duyệt 22/12/2026) ======================= */
  {
    id: "ch12-q25", type: "table", level: 3, adv: true, mode: "text", tags: ["khoi-co-ban", "leader", "cfg", "ma-khong-den-duoc"],
    stem: "Cho đoạn mã ba địa chỉ:\n```\n(1)  i := n\n(2)  if i <= 0 goto (10)\n(3)  i := i - 2\n(4)  if i > 5 goto (3)\n(5)  goto (8)\n(6)  i := i + 1\n(7)  goto (2)\n(8)  if i > 0 goto (2)\n(9)  goto (10)\n(10) m := i\n```\nChia khối cơ bản và dựng CFG (cung từ một khối về **chính nó** cũng tính là một cung). Sau đó tối ưu hai bước:\n- **Bước 1:** xóa mọi khối không đến được.\n- **Bước 2:** xóa mọi lệnh `goto` không điều kiện nhảy tới đúng lệnh đứng ngay sau nó.\n\nSau mỗi bước, chia khối lại từ đầu. Điền **số khối** và **số cung**.",
    corner: "Thời điểm", cols: ["Số khối", "Số cung"],
    rows: ["Ban đầu", "Sau bước 1", "Sau bước 2"],
    answer: { "0|0": "8", "0|1": "10", "1|0": "7", "1|1": "9", "2|0": "5", "2|1": "7" },
    explanation: "**Ban đầu.** Các khối: `B1` (1), `B2` (2), `B3` (3–4), `B4` (5), `B5` (6–7), `B6` (8), `B7` (9), `B8` (10). Các cung: `B1 → B2`, `B2 → B3`, `B2 → B8`, `B3 → B3`, `B3 → B4`, `B4 → B6`, `B5 → B2`, `B6 → B2`, `B6 → B7`, `B7 → B8`: 8 khối, 10 cung. Hay quên cung tự lặp `B3 → B3`, hoặc nối thừa `B4 → B5` dù `B4` kết thúc bằng `goto`.\n\n**Bước 1.** `B5` không có cung **vào** (có nhảy **đi** về `(2)` không làm nó đến được). Xóa `(6)`, `(7)` và cung `B5 → B2`: 7 khối, 9 cung.\n\n**Bước 2.** `(9)` nhảy tới lệnh kế `(10)`. Sau bước 1 thì `(5) goto (8)` cũng nhảy tới lệnh kế. Xóa cả hai, còn các dòng 1, 2, 3, 4, 8, 10: khối 1 · 2 · 3–4 · 8 · 10, tức 5 khối, 7 cung.\n\nTheo dạng đề IIT Madras 2019, đoạn mã do Claude soạn.",
    ref: "Bài 12 tr.6, 8–9, 18"
  }, {
    id: "ch12-q26", type: "table", level: 3, adv: true, mode: "text", tags: ["toi-uu-cuc-bo", "peephole", "ma-chet"],
    stem: "Mỗi hàng thay đoạn mã bên trái mũi tên `⟹` bằng đoạn bên phải. Biến là số nguyên, không tràn số; các biến khác tên là các ô nhớ khác nhau. Điền:\n- `LUON`: luôn tương đương với **mọi** biến.\n- `TAM`: chỉ tương đương khi `t` **không** được dùng sau đoạn mã.\n- `SAI`: sai kể cả khi `t` không được dùng nữa.",
    corner: "Phép thay", cols: ["Mã"],
    rows: [
      "x := y; y := x  ⟹  x := y",
      "t := a + b; x := t  ⟹  x := a + b",
      "t := x; x := y; y := t  ⟹  x := y; y := x",
      "x := x + 1; x := x + 2  ⟹  x := x + 3",
      "if a < b goto L1; goto L2; L1: …  ⟹  if a > b goto L2; L1: …",
      "t := x * 2; y := t + t  ⟹  y := x << 2"
    ],
    answer: { "0|0": "LUON", "1|0": "TAM", "2|0": "SAI", "3|0": "LUON", "4|0": "SAI", "5|0": "TAM" },
    explanation: "- **Hàng 1 `LUON`:** sau `x := y`, lệnh `y := x` ghi lại đúng giá trị `y` đang có.\n- **Hàng 2 `TAM`:** `x` đúng, nhưng `t` không còn được gán.\n- **Hàng 3 `SAI`:** đây là phép hoán đổi. Sau `x := y` thì giá trị cũ của `x` đã mất, nên `y` không nhận được nó.\n- **Hàng 4 `LUON`:** cộng dồn hai hằng; không ai đọc giá trị ở giữa.\n- **Hàng 5 `SAI`:** phủ định của `<` là `>=`. Khi `a = b`, bản gốc tới `L2` còn bản mới rơi xuống `L1`.\n- **Hàng 6 `TAM`:** `y` đều bằng `4x`, nhưng `t` mất giá trị.\n\nMột phần theo dạng đề IIT Madras 2019, còn lại do Claude soạn.",
    ref: "Bài 12 tr.4–7"
  }, {
    id: "ch12-q27", type: "order", level: 3, adv: true, tags: ["toi-uu-dong-dieu-khien", "gap-hang", "truyen-hang", "ma-khong-den-duoc"],
    stem: "Sau đoạn mã dưới đây `flag`, `n`, `r` đều còn được dùng, và không chỗ nào khác nhảy tới `L1`.\n```\n    flag := 3 - 3\n    n := a\n    if flag <> 0 goto L1\n    goto L2\nL1: n := n + b\nL2: r := n * 2\n```\nMỗi bước tối ưu chỉ làm được khi bước trước đã tạo ra điều kiện cho nó. Xếp 5 bước theo đúng thứ tự.",
    items: [
      { id: "s1", text: "Gấp hằng: `flag := 0`" },
      { id: "s2", text: "Truyền hằng vào điều kiện: `if 0 <> 0 goto L1`" },
      { id: "s3", text: "Xóa lệnh `if` vì điều kiện luôn sai" },
      { id: "s4", text: "Xóa `L1: n := n + b` vì là mã không đến được" },
      { id: "s5", text: "Xóa `goto L2` vì nó nhảy tới đúng lệnh kế tiếp" }
    ],
    answerOrder: ["s1", "s2", "s3", "s4", "s5"],
    explanation: "- `L1` tuy đứng sau `goto L2` nhưng có nhãn, và lệnh `if` còn nhảy tới nó. Phải xóa `if` trước thì `L1` mới không đến được.\n- `goto L2` chỉ nhảy tới lệnh kế tiếp **sau khi** lệnh ở `L1` đã bị xóa.\n\nKết quả không còn nhánh nào:\n```\nflag := 0\nn := a\nr := n * 2\n```\nDo Claude soạn.",
    ref: "Bài 12 tr.6–7"
  }, {
    id: "ch12-q28", type: "table", level: 3, adv: true, mode: "text", tags: ["cse", "copy-propagation", "gia-tri-trung"],
    stem: "Cho khối cơ bản:\n```\n(1)  d := b\n(2)  t1 := b * c\n(3)  t2 := d * c\n(4)  b := t1 - a\n(5)  t3 := b * c\n(6)  t4 := d * c\n(7)  e := b\n(8)  t5 := c * e\n(9)  b := d\n(10) t6 := b * c\n```\nKết hợp loại biểu thức con chung, truyền bản sao và tính giao hoán của phép nhân. Với mỗi lệnh trong bảng, ghi biến tạm **sớm nhất** ở phía trên **luôn** có cùng giá trị với nó, với mọi `a, b, c` ban đầu (vd `T1`, `T3`). Nếu không có, ghi `MOI`.",
    corner: "Lệnh", cols: ["Trùng với"],
    rows: ["(3) t2 := d * c", "(5) t3 := b * c", "(6) t4 := d * c", "(8) t5 := c * e", "(10) t6 := b * c"],
    answer: { "0|0": "T1", "1|0": "MOI", "2|0": "T1", "3|0": "T3", "4|0": "T1" },
    explanation: "Gọi `b₀` là giá trị ban đầu của `b`, `b₁` là giá trị sau lệnh `(4)`.\n- `t1` là `b₀ * c`.\n- `(3)`: `d` là bản sao của `b₀` ⇒ `T1`.\n- `(5)`: chữ `b * c` giống hệt `(2)`, nhưng `b` giờ là `b₁` ⇒ `MOI`.\n- `(6)`: `d` vẫn giữ `b₀` ⇒ `T1`.\n- `(8)`: `e` là `b₁`, chỉ đổi chỗ hai toán hạng ⇒ `T3`.\n- `(10)`: lệnh `(9)` trả `b` về `b₀` ⇒ `T1`.\n\nGiống nhau về **chữ** không bảo đảm cùng **giá trị**, và ngược lại. Theo dạng đề UPC 2022 và GATE 2014, đoạn mã do Claude soạn.",
    ref: "Bài 12 tr.12, 14"
  }, {
    id: "ch12-q29", type: "table", level: 3, adv: true, mode: "text", tags: ["cse", "mang-trung-o"],
    stem: "Hai mảng `a` và `b` không chồng lên nhau. `i` và `j` **không biết** có bằng nhau hay không.\n```\n(1) t1 := a[i]\n(2) b[j] := t1\n(3) t2 := a[i]\n(4) a[j] := x\n(5) t3 := a[i]\n(6) k := j + 1\n(7) a[k] := y\n(8) t4 := a[j]\n(9) t5 := a[k]\n```\nCó thể thay mỗi lệnh đọc mảng dưới đây bằng biến nào mà vẫn đúng với **mọi** giá trị đầu vào? Ghi `T1`, `X`, `Y`, hoặc `DOC` nếu buộc phải đọc lại mảng.",
    corner: "Lệnh", cols: ["Thay bằng"],
    rows: ["(3) t2 := a[i]", "(5) t3 := a[i]", "(8) t4 := a[j]", "(9) t5 := a[k]"],
    answer: { "0|0": "T1", "1|0": "DOC", "2|0": "X", "3|0": "Y" },
    explanation: "- `(3)`: lệnh `(2)` ghi vào mảng **khác**, nên `a[i]` chưa đổi ⇒ `T1`.\n- `(5)`: lệnh `(4)` ghi `a[j]`. Nếu `i = j` thì `a[i]` là `x`, nếu `i ≠ j` thì vẫn là `t1`; không biến nào đúng trong cả hai trường hợp ⇒ `DOC`.\n- `(8)`: `k = j + 1` nên chắc chắn khác `j`; lệnh `(7)` không đụng tới `a[j]` ⇒ `X`.\n- `(9)`: đọc lại đúng ô vừa ghi ⇒ `Y`.\n\nMột trình biên dịch đơn giản chỉ biết \"vừa có lệnh ghi vào `a`\" sẽ đọc lại cả ở `(8)`: vẫn đúng, chỉ kém tối ưu hơn. Do Claude soạn.",
    ref: "Bài 12 tr.12, 25–31"
  }, {
    id: "ch12-q30", type: "cloze", level: 3, adv: true, tags: ["giam-chi-phi", "bien-cam-ung"],
    stem: "Chỉ `s` còn được dùng sau vòng lặp:\n```\nB1: i := 2\n    s := 0\nB2: t1 := 4 * i\n    t2 := 60 - t1\n    t3 := a[t2]\n    s := s + t3\n    i := i + 3\n    if i < 14 goto B2\n```\nÁp dụng **giảm chi phí** cho `t2` rồi loại `i` và `t1`. Hoàn thành đoạn mã tương đương:",
    code: `B1: s := 0
    t2 := {{b1}}
B2: t3 := a[t2]
    s := s + t3
    t2 := {{b2}}
    if {{b3}} goto B2`,
    blanks: [
      { id: "b1", choices: ["52", "60", "8"], answer: "52" },
      { id: "b2", choices: ["t2 - 12", "t2 + 12", "t2 - 4", "t2 - 3"], answer: "t2 - 12" },
      { id: "b3", choices: ["t2 > 4", "t2 < 4", "t2 >= 4", "t2 < 56"], answer: "t2 > 4" }
    ],
    explanation: "Trong vòng lặp luôn có `t2 = 60 - 4 * i`.\n- **Giá trị đầu:** `i = 2` nên `t2 = 60 - 8 = 52` (không phải 60, vì `i` không bắt đầu từ 0).\n- **Bước:** `i` tăng 3 thì `4 * i` tăng 12, nên `t2` **giảm** 12.\n- **Điều kiện:** `i < 14` tương đương `4 * i < 56`, tức `60 - 4 * i > 4`. Hệ số của `i` âm nên dấu so sánh **đảo chiều**.\n\n`t2` lần lượt là 52, 40, 28, 16 rồi 4 thì dừng. Nếu viết `t2 >= 4` sẽ thừa một vòng khi `t2 = 4`.\n\nTheo dạng đề Purdue ECE573 2009, đoạn mã do Claude soạn.",
    ref: "Bài 12 tr.33–34"
  }, {
    id: "ch12-q31", type: "table", level: 3, adv: true, ext: true, mode: "text", tags: ["bat-bien-vong-lap", "cfg"],
    stem: "**Lệnh bất biến của vòng lặp.** Chỉ `res` còn được dùng sau `B6`.\n```\nB1: i := 0\n    s := 0\n    k := 7\nB2: if i >= n goto B6\nB3: t1 := x * y\n    t2 := t1 + i\n    t3 := t1 - 2\n    s := s + k\n    k := x + 1\n    d := 0\n    if t2 > 20 goto B5\nB4: d := y - 1\nB5: s := s + d\n    s := s + t3\n    i := i + 1\n    goto B2\nB6: res := s\n```\nTa muốn chuyển **từng** lệnh dưới đây lên cuối `B1` để chỉ tính một lần (khi xét `t3`, coi như `t1` đã được chuyển). Điền:\n- `DOI`: vế phải thay đổi giữa các vòng.\n- `CAM`: vế phải không đổi, nhưng chuyển đi làm sai kết quả.\n- `DUOC`: chuyển được.",
    corner: "Lệnh", cols: ["Mã"],
    rows: ["t1 := x * y", "t2 := t1 + i", "t3 := t1 - 2", "k := x + 1", "d := y - 1"],
    answer: { "0|0": "DUOC", "1|0": "DOI", "2|0": "DUOC", "3|0": "CAM", "4|0": "CAM" },
    explanation: "- `t1` `DUOC`: `x`, `y` không đổi trong vòng, `t1` chỉ được gán ở một chỗ và không bị đọc trước khi gán.\n- `t2` `DOI`: `i` tăng mỗi vòng.\n- `t3` `DUOC`: `t1` tuy được gán trong vòng nhưng luôn là cùng một giá trị.\n- `k` `CAM`: ở vòng đầu, `s := s + k` cần `k = 7`; chuyển lên thì nó đọc `x + 1`.\n- `d` `CAM`: `d` còn được gán `0` trong vòng, nên giá trị chuyển lên bị ghi đè trước khi tới `B5`.\n\nVế phải không đổi là **chưa đủ**: còn phải xem biến đích có được gán ở chỗ khác, hoặc bị đọc trước lệnh đó hay không. Slide chỉ đưa phép tính ra trước vòng lặp khi giảm chi phí (tr.34). Theo dạng đề Purdue 2009 và Oslo 2013, đoạn mã do Claude soạn.",
    ref: "Bài 12 tr.15, 33 (mở rộng ngoài slide)"
  }, {
    id: "ch12-q32", type: "table", level: 4, adv: true, mode: "text", tags: ["khoi-co-ban", "cse", "truyen-hang", "copy-propagation", "ma-chet"],
    stem: "Chỉ `p` còn được dùng sau khối cơ bản:\n```\na := m - n\nk := 1 + 1\nb := m - n\nc := b * k\nd := a * 2\ne := c - d\np := e + a\n```\n**Một lượt** tối ưu gồm 5 phép, mỗi phép quét cả khối đúng một lần, theo thứ tự:\n1. Giản lược đại số: `x + 0`, `0 + x`, `x - 0`, `x * 1` thành `x`; `x - x` thành `0`.\n2. Gấp hằng: vế phải gồm hai hằng thì tính luôn.\n3. Loại biểu thức con chung: vế phải **giống hệt về mặt chữ** với một lệnh phía trên (toán hạng chưa đổi) thì thay bằng biến của lệnh đó.\n4. Truyền hằng và truyền bản sao, từ trên xuống.\n5. Loại mã chết, từ dưới lên.\n\nĐiền **số lệnh** và **số phép nhân** còn lại sau mỗi lượt.",
    corner: "Sau", cols: ["Số lệnh", "Số phép nhân"],
    rows: ["Lượt 1", "Lượt 2", "Lượt 3"],
    answer: { "0|0": "5", "0|1": "2", "1|0": "4", "1|1": "1", "2|0": "2", "2|1": "0" },
    explanation: "**Lượt 1:** gấp `k := 2`; `b := m - n` thành `b := a`; truyền xuống được `c := a * 2`; xóa `k`, `b`.\n```\na := m - n\nc := a * 2\nd := a * 2\ne := c - d\np := e + a\n```\n`c` và `d` giờ mới giống nhau, nhưng phép 3 của lượt này đã chạy xong (lúc đó còn là `b * k` và `a * 2`).\n\n**Lượt 2:** `d := c`; truyền xuống được `e := c - c`; xóa `d`. Phép đại số đã chạy trước nên chưa thấy `c - c`.\n```\na := m - n\nc := a * 2\ne := c - c\np := e + a\n```\n**Lượt 3:** `e := 0`; truyền xuống được `p := 0 + a`; xóa `e`, `c`.\n```\na := m - n\np := 0 + a\n```\nLượt 4 chỉ đổi `p := 0 + a` thành `p := a`. Đây là lý do slide tr.4 nói quá trình tối ưu có thể lặp lại một số lần. Theo dạng đề Stanford CS143 WA4, đoạn mã do Claude soạn.",
    ref: "Bài 12 tr.4, 7, 10, 12–14"
  }, {
    id: "ch12-q33", type: "scenario", level: 4, adv: true, tags: ["cse", "cfg"],
    stem: "Cho CFG có vòng lặp, chỉ `res` còn được dùng sau `B5`. Phần `[X]` thay đổi theo từng ý.\n```\nB1: i := 0\n    s := 0\n    t := a * b\nB2: if i >= n goto B5\nB3: u := a * b\n    s := s + u\n    i := i + 1\n    if u > 20 goto B2\nB4: [X]\n    goto B2\nB5: v := a * b\n    res := s + v\n```",
    parts: [{
      type: "single",
      stem: "(a) `[X]` là `a := a + 1; t := a * b`. Phép `a * b` nào thay được bằng `t`?",
      options: [
        { id: "a", text: "Cả ở `B3` lẫn ở `B5`", why: "Đúng: trên mọi đường tới `B3` và `B5`, `t` đã được tính lại sau lần sửa `a` cuối cùng." },
        { id: "b", text: "Không phép nào, vì `a` bị sửa trong vòng lặp", why: "Sai: sửa `a` xong thì `t` được tính lại ngay." },
        { id: "c", text: "Chỉ ở `B3`", why: "Sai: mọi đường tới `B5` đều qua `B2`, và ở đó `t` vẫn bằng `a * b`." },
        { id: "d", text: "Chỉ ở `B5`", why: "Sai: tới `B3` từ `B1`, `B3` hay `B4` thì `t` đều đang bằng `a * b`." }
      ],
      answer: ["a"],
      explanation: "Điều cần xét là trên **mọi** đường đi, sau lần gán `a` hoặc `b` gần nhất, `t` có được tính lại không."
    }, {
      type: "single",
      stem: "(b) `[X]` là `t := a * b; a := a + 1`, và một bạn vẫn thay cả hai phép bằng `t`. Với `a = 1, b = 2, n = 2`, `res` của **bản gốc** và của **bản thay** lần lượt là bao nhiêu?",
      options: [
        { id: "a", text: "`12` và `8`", why: "Đúng: bản gốc cộng 2, 4 rồi thêm 6; bản thay cộng 2, 2 rồi thêm 4." },
        { id: "b", text: "`12` và `12`", why: "Sai: `t` được tính **trước** khi `a` tăng nên chậm một nhịp." },
        { id: "c", text: "`8` và `12`", why: "Sai: ngược; bản gốc dùng `a` mới nên lớn hơn." },
        { id: "d", text: "`12` và `6`", why: "Sai: `B4` vẫn tính lại `t`, nên lúc tới `B5` thì `t = 4` chứ không phải 2." }
      ],
      answer: ["a"],
      explanation: "Bản gốc: `u` là 2 rồi 4, `v = 3 * 2 = 6`, tổng 12. Bản thay: `u` là 2 rồi 2, `v` là 4, tổng 8."
    }, {
      type: "single",
      stem: "(c) `[X]` là `a := a + 1; w := a * b`. Làm gì để bỏ được phép nhân ở `B3` và `B5`?",
      options: [
        { id: "a", text: "Thêm `t := w` vào cuối `B4`, rồi thay phép nhân ở `B3` và `B5` bằng `t`", why: "Đúng: giờ `t` bằng `a * b` trên mọi đường đi." },
        { id: "b", text: "Thay thẳng bằng `t`", why: "Sai: đi qua `B4` thì `t` còn giữ giá trị cũ." },
        { id: "c", text: "Thay thẳng bằng `w`", why: "Sai: ở vòng đầu, đi từ `B1` xuống thì `w` chưa có giá trị." },
        { id: "d", text: "Thêm `w := 0` vào `B1`, rồi dùng `t` ở `B3` và `w` ở `B5`", why: "Sai: nếu chưa lần nào qua `B4` thì `B5` nhận 0 thay vì `a * b`." }
      ],
      answer: ["a"],
      explanation: "Biểu thức có sẵn trên mọi đường, nhưng nằm ở các biến khác nhau; phải đưa về cùng một biến."
    }, {
      type: "single",
      stem: "(d) Với bản đã sửa đúng ở ý (c) và `a = 1, b = 2, n = 3`, số phép nhân **được thực hiện** trước và sau khi sửa là bao nhiêu?",
      options: [
        { id: "a", text: "`8` và `4`", why: "Đúng: trước là 1 + 3 + 3 + 1, sau là 1 + 3." },
        { id: "b", text: "`8` và `1`", why: "Sai: quên phép nhân `w := a * b` trong `B4`, chạy 3 lần." },
        { id: "c", text: "`4` và `2`", why: "Sai: đó là số lệnh nhân trong mã, chưa tính số lần chạy." },
        { id: "d", text: "`7` và `4`", why: "Sai: quên phép nhân ở `B5` của bản gốc." }
      ],
      answer: ["a"],
      explanation: "`u` là 2, 4, 6, không lần nào vượt 20, nên cả 3 vòng đều qua `B4`."
    }],
    explanation: "CSE toàn cục không cấm việc sửa toán hạng trong vòng lặp. Điều kiện là trên **mọi** đường tới chỗ dùng, biểu thức đã được tính lại sau lần sửa cuối, và kết quả nằm trong **cùng một biến**. Do Claude soạn.",
    ref: "Bài 12 tr.25–31"
  }, {
    id: "ch12-q34", type: "multi", level: 4, adv: true, ext: "part", partial: true, tags: ["ma-chet", "cfg"],
    stem: "Chỉ `res` còn được dùng sau `B6`:\n```\nB1: i := 0\n    prev := 0\n    cnt := 0\n    r := 0\nB2: if i >= n goto B6\nB3: w := x - i\n    cur := x + i\n    r := r + prev\n    cnt := cnt + 1\n    if cur > 8 goto B5\nB4: w := cur * 2\n    r := r + w\nB5: prev := cur\n    i := i + 1\n    goto B2\nB6: res := r\n```\nXét từng phương án **riêng rẽ**. Xóa lệnh nào mà `res` vẫn đúng với mọi `x`, `n`? Chọn **tất cả**.",
    options: [
      { id: "a", text: "`w := x - i` ở `B3`", why: "Xóa được: đi qua `B4` thì `w` bị ghi đè trước khi đọc; đi thẳng tới `B5` thì không ai đọc `w`." },
      { id: "b", text: "**Cả hai** lệnh `cnt := 0` và `cnt := cnt + 1`", why: "Xóa được: `cnt` chỉ được đọc để tính chính nó, không ảnh hưởng tới `res`." },
      { id: "c", text: "`prev := cur` ở `B5`", why: "Không: bên dưới không ai đọc `prev`, nhưng `B3` đọc nó ở **vòng sau**." },
      { id: "d", text: "`prev := 0` ở `B1`", why: "Không: vòng đầu đọc `prev` ở `B3` trước khi `B5` gán." },
      { id: "e", text: "`w := cur * 2` ở `B4`", why: "Không: lệnh ngay sau đó đọc `w`." }
    ],
    answer: ["a", "b"],
    explanation: "Trên CFG, \"không được dùng trong những lệnh tiếp theo\" (tr.7) phải hiểu là không được dùng trên **mọi đường đi** từ lệnh đó, kể cả đường vòng về đầu vòng lặp.\n\n**Mở rộng ngoài slide:** cách loại mã chết đơn giản theo biến sống vẫn giữ `cnt`, vì `cnt := cnt + 1` có đọc `cnt` ở vòng sau. Phải nhận ra biến chỉ tự nuôi chính nó thì mới xóa được cả hai lệnh.\n\nTheo dạng đề Oslo 2009 và Stanford CS143 WA4, đoạn mã do Claude soạn.",
    ref: "Bài 12 tr.7, 15"
  },

  /* ======================= 3 BÀI TỰ LUẬN TỪNG BƯỚC ======================= */
  {
    id: "ch12-tl1", type: "scenario", level: 3, essay: true, tags: ["khoi-co-ban", "leader", "cfg", "cse", "gian-luoc-dai-so"],
    stem: "**Tự luận 1 (Chia khối cơ bản, dựng CFG & tối ưu trong khối).** Cho dãy 14 lệnh ba địa chỉ mới sau:\n```\n(1)  sum := 0\n(2)  i := 0\n(3)  zero := 0\n(4)  goto (5)\n(5)  if i >= n goto (14)\n(6)  t1 := 4 * i\n(7)  t2 := a[t1]\n(8)  t3 := t2 * 2\n(9)  t4 := 4 * i\n(10) b[t4] := t3\n(11) sum := sum + t3\n(12) i := i + 1\n(13) goto (5)\n(14) res := sum + zero\n```\n(1) Xác định tất cả lệnh đầu (leader) và ghi rõ quy tắc `(i)`, `(ii)` hay `(iii)`; (2) Chia khối cơ bản `B1, B2, ...` và liệt kê toàn bộ cung của CFG; (3) Áp dụng tối ưu trong từng khối cơ bản (truyền hằng `zero`, giản lược đại số, CSE cục bộ).",
    parts: [{
      type: "single",
      stem: "Số lượng khối cơ bản và thành phần từng khối sau khi chia là gì?",
      options: [
        { id: "a", text: "4 khối: `B1 (1–4)`, `B2 (5)`, `B3 (6–13)`, `B4 (14)`", why: "Đúng: các leader là `(1)`(i), `(5)`(ii+iii), `(6)`(iii), `(14)`(ii+iii)." },
        { id: "b", text: "3 khối: `B1 (1–4)`, `B2 (5–13)`, `B3 (14)`", why: "Sai: quên `(6)` là leader theo quy tắc (iii) vì đứng ngay sau `(5) if i >= n goto (14)`." },
        { id: "c", text: "5 khối vì tách thêm `(13) goto (5)` thành một khối riêng", why: "Sai: `(12)` là `i := i + 1`, không phải lệnh nhảy nên `(13)` không phải leader." },
        { id: "d", text: "4 khối: `B1 (1–3)`, `B2 (4–5)`, `B3 (6–13)`, `B4 (14)`", why: "Sai: `(4) goto (5)` không phải leader (nằm sau `(3)` gán thường), còn `(5)` là leader theo (ii) và (iii)." }
      ],
      answer: ["a"],
      explanation: "Tập leader gồm `(1)` (i), `(5)` (ii từ 4 và 13; iii sau 4), `(6)` (iii sau 5), `(14)` (ii từ 5; iii sau 13) → 4 khối."
    }, {
      type: "single",
      stem: "Tập các cung có hướng của đồ thị CFG gồm những cung nào?",
      options: [
        { id: "a", text: "`B1 → B2`, `B2 → B3`, `B2 → B4`, `B3 → B2` (4 cung)", why: "Đúng: `B1` kết thúc bằng `goto (5)` nên tới `B2`; `B2` rẽ `B3` (sai) và `B4` (đúng); `B3` kết thúc bằng `goto (5)` nên chỉ tới `B2` (không có `B3 → B4`)." },
        { id: "b", text: "`B1 → B2`, `B2 → B3`, `B2 → B4`, `B3 → B2`, `B3 → B4` (5 cung)", why: "Sai: `B3` kết thúc bằng `goto (5)` không điều kiện nên không thể rơi thẳng xuống `B4`." },
        { id: "c", text: "`B1 → B2`, `B2 → B3`, `B3 → B2` (3 cung)", why: "Sai: thiếu nhánh nhảy khi `i >= n` đúng: `B2 → B4`." },
        { id: "d", text: "`B1 → B2`, `B1 → B3`, `B2 → B4`, `B3 → B2` (4 cung)", why: "Sai: `B1` nhảy tới `(5)` là `B2`, không phải `B3`." }
      ],
      answer: ["a"],
      explanation: "Cẩn thận không vẽ nhầm cung `B3 → B4` vì cuối `B3` là lệnh `goto (5)` không điều kiện."
    }, {
      type: "single",
      stem: "Chỉ xét khối chứa lệnh `(6)` (khối `B3`) và chỉ tối ưu **cục bộ** trong khối đó (loại biểu thức con chung, không xét các khối khác). Sau tối ưu, khối này còn mấy lệnh?",
      options: [
        { id: "a", text: "7 lệnh: bỏ `(9) t4 := 4 * i`, đổi `(10)` thành `b[t1] := t3` (các lệnh còn lại giữ nguyên)", why: "Đúng: `4 * i` đã tính ở `(6)` lưu vào `t1` và `i` chỉ bị sửa ở `(12)` phía sau `(9)`." },
        { id: "b", text: "6 lệnh vì bỏ luôn `(13) goto (5)`", why: "Sai: `(13) goto (5)` bắt buộc phải giữ để quay lại kiểm tra điều kiện vòng lặp." },
        { id: "c", text: "8 lệnh vì không bỏ được `(9)` do `(12)` có `i := i + 1`", why: "Sai: `(12)` nằm **sau** `(9)`, không ảnh hưởng tới CSE tại `(9)`." },
        { id: "d", text: "6 lệnh vì đổi `t2 * 2` rồi xóa luôn `t3`", why: "Sai: `t3` vẫn dùng ở cả `(10)` và `(11)`." }
      ],
      answer: ["a"],
      explanation: "Trong `B3`, CSE cục bộ loại `(9) t4 := 4 * i` và đổi `(10)` thành `b[t1] := t3` (rút từ 8 lệnh xuống 7 lệnh). Trên `B1–B4`, truyền `zero = 0` sang `B4` giúp giản lược `res := sum + 0` thành `res := sum`.",
      ref: "Bài 12 tr.6–14"
    }],
    solution: "**1. Xác định các lệnh đầu (leader):**\n- `(1) sum := 0`: leader theo quy tắc **(i)** (lệnh đầu chương trình).\n- `(5) if i >= n goto (14)`: leader theo quy tắc **(ii)** (đích của `(4)` và `(13)`) và **(iii)** (sau `(4) goto (5)`).\n- `(6) t1 := 4 * i`: leader theo quy tắc **(iii)** (đi ngay sau lệnh nhảy `(5)`).\n- `(14) res := sum + zero`: leader theo quy tắc **(ii)** (đích của `(5)`) và **(iii)** (đi ngay sau `(13) goto (5)`).\nCác lệnh còn lại `(2), (3), (4), (7)..(13)` đều đi sau lệnh gán thường và không phải đích nhảy.\n\n**2. Các khối cơ bản và CFG:**\n- `B1`: `(1)–(4)` · `B2`: `(5)` · `B3`: `(6)–(13)` · `B4`: `(14)`.\n- Các cung CFG: `B1 → B2`, `B2 → B3` (nhánh `i < n`), `B2 → B4` (nhánh `i >= n`), `B3 → B2` (`goto (5)`). Không có cung `B3 → B4`.\n\n**3. Tối ưu:**\n- Trong `B3`: `(6) t1 := 4 * i` và `(9) t4 := 4 * i` tính cùng biểu thức, `i` chưa đổi giữa `(6)` và `(9)` → bỏ `(9)`, sửa `(10)` thành `b[t1] := t3` (`B3` còn 7 lệnh). Có thể giảm chi phí `(8)` thành `t3 := t2 + t2` hoặc `t2 << 1`.\n- Trong `B1` và `B4`: nếu xét truyền hằng `zero = 0` thì `B4` trở thành `res := sum + 0`, giản lược đại số thành `res := sum` (sau đó xóa `zero := 0` ở `B1`).\n\n**Mã sau tối ưu:**\n```\nB1: sum := 0\n    i := 0\n    goto B2\nB2: if i >= n goto B4\nB3: t1 := 4 * i\n    t2 := a[t1]\n    t3 := t2 * 2\n    b[t1] := t3\n    sum := sum + t3\n    i := i + 1\n    goto B2\nB4: res := sum\n```",
    explanation: "**Dễ mất điểm:** coi `(2)` hoặc `(3)` là lệnh đầu; vẽ cung `B3 → B4`. Truyền `zero = 0` từ `B1` sang `B4` là truyền hằng **giữa các khối**, làm được vì `zero` chỉ được gán một lần.",
    ref: "Bài 12 tr.6–14, 18"
  }, {
    id: "ch12-tl2", type: "scenario", level: 3, essay: true, tags: ["khoi-co-ban", "cse", "truyen-hang", "copy-propagation", "gian-luoc-dai-so", "giam-chi-phi", "ma-chet"],
    stem: "**Tự luận 2 (Chuỗi tối ưu trong khối cơ bản).** Cho khối cơ bản mới 11 lệnh (biến sống sau khối chỉ có `ans1, ans2`, các biến `c, t1..t6` chỉ dùng nội bộ):\n```\n(1)  c := 3 + 1\n(2)  t1 := x + y\n(3)  t2 := t1 * c\n(4)  t3 := t2\n(5)  t4 := x + y\n(6)  ans1 := t3 + t4\n(7)  x := x * 1\n(8)  y := y + 2\n(9)  t5 := x + y\n(10) t6 := t5 * 2\n(11) ans2 := t6 + 0\n```",
    parts: [{
      type: "single",
      stem: "Với hai lần lặp lại biểu thức `x + y` ở `(5)` và `(9)`, CSE cục bộ xử lý ra sao?",
      options: [
        { id: "a", text: "Bỏ được `(5) t4 := x + y` (đổi `(6)` thành `ans1 := t3 + t1`), nhưng **phải giữ `(9) t5 := x + y`** vì `(8)` đã sửa `y := y + 2`", why: "Đúng: từ `(2)` tới `(5)` cả `x, y` không đổi giá trị (lệnh `(7)` sau `(5)` mới viết `x := x * 1` và lệnh `(8)` mới đổi `y`), nên chỉ `(5)` dùng lại được `t1`." },
        { id: "b", text: "Bỏ được cả `(5)` và `(9)`, đổi cả hai sang dùng `t1`", why: "Sai: `(8)` đã cộng `y` thêm `2`, làm giá trị `x + y` ở `(9)` khác `(2)`." },
        { id: "c", text: "Không bỏ được cả `(5)` lẫn `(9)` vì phía dưới có lệnh `(8) y := y + 2`", why: "Sai: `(8)` nằm sau `(5)`, không ảnh hưởng tới `(5)`." },
        { id: "d", text: "Chỉ bỏ được `(9)` chứ không bỏ được `(5)`", why: "Sai hoàn toàn thứ tự." }
      ],
      answer: ["a"],
      explanation: "CSE chỉ hợp lệ khi các toán hạng không bị thay đổi **giữa** hai lần xuất hiện; do đó `(5)` thay được bằng `t1`, còn `(9)` không thay được."
    }, {
      type: "single",
      stem: "Sau khi áp dụng đủ gấp/truyền hằng, CSE, Copy propagation, giản lược đại số, giảm chi phí (`* 4` thành `<< 2`, `* 2` thành `+`) và loại mã chết, khối cơ bản còn lại **bao nhiêu lệnh**?",
      options: [
        { id: "a", text: "7 lệnh (loại bỏ được `(1) c`, `(4) t3`, `(5) t4`, `(7) x := x * 1`)", why: "Đúng: còn `t1 := x + y`, `t2 := t1 << 2`, `ans1 := t2 + t1`, `y := y + 2`, `t5 := x + y`, `t6 := t5 + t5`, `ans2 := t6` (7 lệnh, 0 phép nhân)." },
        { id: "b", text: "6 lệnh vì xóa hẳn lệnh `(11) ans2 := t6 + 0` như lệnh vô tác dụng `x := x + 0`", why: "Sai: `(11)` gán kết quả cho biến đích `ans2` (khác `t6`) nên chỉ rút được thành `ans2 := t6`; xóa hẳn sẽ làm mất giá trị `ans2`." },
        { id: "c", text: "8 lệnh vì phải giữ `(1) c := 4` làm mã sống", why: "Sai: đề ghi rõ `c` chỉ dùng nội bộ, sau khi truyền hằng `c = 4` vào `(3)` thì `c` thành mã chết." },
        { id: "d", text: "9 lệnh vì không được xóa `(7) x := x * 1`", why: "Sai: `x := x * 1` có cùng biến `x` ở cả hai vế nên là lệnh vô tác dụng, xóa bỏ được." }
      ],
      answer: ["a"],
      explanation: "Loại được đúng 4 lệnh: `(1) c := 4` (mã chết sau truyền hằng), `(4) t3 := t2` (mã chết sau copy propagation), `(5) t4 := x + y` (CSE), và `(7) x := x * 1` (giản lược đại số) → còn 7 lệnh (cần lưu ý không xóa `(11)` thành mất phép gán cho `ans2`).",
    }, {
      type: "single",
      stem: "Kiểm thử định lượng với đầu vào `x = 5, y = 3`: cặp giá trị `(ans1, ans2)` của cả bản gốc và bản tối ưu bằng bao nhiêu?",
      options: [
        { id: "a", text: "`ans1 = 40`, `ans2 = 20`", why: "Đúng: `t1 = 5 + 3 = 8`, `t2 = 8 * 4 = 32`, `ans1 = 32 + 8 = 40`; `y = 3 + 2 = 5`, `t5 = 5 + 5 = 10`, `t6 = 10 * 2 = 20`, `ans2 = 20`." },
        { id: "b", text: "`ans1 = 40`, `ans2 = 16`", why: "Sai: bạn đã bỏ nhầm `(9) t5 := x + y` dùng lại `t1 = 8` thay vì `10`!" },
        { id: "c", text: "`ans1 = 32`, `ans2 = 20`", why: "Sai: quên cộng `+ t4` trong `ans1 := t3 + t4`." },
        { id: "d", text: "`ans1 = 40`, `ans2 = 24`", why: "Sai: tính nhầm `y`." }
      ],
      answer: ["a"],
      explanation: "Kiểm chứng bằng giá trị số xác nhận kết quả bất biến: `(ans1, ans2) = (40, 20)`.",
      ref: "Bài 12 tr.6–7, 10–14"
    }],
    solution: "1. **Lượt 1 (Gấp/truyền hằng + giản lược đại số + CSE):**\n   - `(1)` gấp `c := 4`, truyền vào `(3)` thành `t2 := t1 * 4`.\n   - `(5)` dùng lại `t1` từ `(2)` (vì `x, y` chưa đổi) → bỏ `(5)`, sửa `(6)` thành `ans1 := t3 + t1`.\n   - `(7) x := x * 1` vô tác dụng → xóa bỏ.\n   - `(11) ans2 := t6 + 0` rút thành `ans2 := t6`.\n2. **Lượt 2 (Copy propagation + giảm chi phí + loại mã chết):**\n   - `(4) t3 := t2` → thay `t3` ở `(6)` thành `t2` (`ans1 := t2 + t1`) rồi xóa `(4)`.\n   - Xóa `(1) c := 4` (mã chết vì `c` không còn đọc).\n   - Giảm chi phí: `(3)` thành `t2 := t1 << 2`, `(10)` thành `t6 := t5 + t5` (hoặc `t5 << 1`).\n3. **Kết quả cuối (7 lệnh, 0 phép nhân):**\n```\nt1 := x + y\nt2 := t1 << 2\nans1 := t2 + t1\ny := y + 2\nt5 := x + y\nt6 := t5 + t5\nans2 := t6\n```\n4. **Kiểm chứng (`x = 5, y = 3`):** Gốc và tối ưu đều cho `ans1 = 40, ans2 = 20`.",
    explanation: "**Dễ mất điểm:** dùng lại `t1` cho `(9)`, trong khi `y` đã đổi ở `(8)`; xóa `(8)` vì tưởng `y` không dùng.",
    ref: "Bài 12 tr.6–7, 10–14"
  }, {
    id: "ch12-tl3", type: "scenario", level: 4, essay: true, tags: ["cfg", "cse", "copy-propagation", "giam-chi-phi", "bien-cam-ung"],
    stem: "**Tự luận 3 (Tối ưu tổng hợp trên CFG 5 khối – CSE toàn cục, Copy propagation & Biến cảm ứng).** Cho CFG mới gồm 5 khối cơ bản (`a, b, c` là mảng số nguyên 4 byte, `n ≥ 1`; sau `B5` chỉ mảng `c` và biến `res` còn sống):\n```\nB1: s := 0\n    i := 0\nB2: t1 := 4 * i\n    t2 := a[t1]\n    t3 := b[t1]\n    if t2 <= t3 goto B4\nB3: t4 := 4 * i\n    t5 := a[t4]\n    t6 := t5 - t3\n    t7 := t6\n    c[t4] := t7\n    s := s + t7\nB4: i := i + 1\n    if i < n goto B2\nB5: res := s\n```\nThực hiện: (1) CSE toàn cục ở `B3`; (2) Copy propagation và loại mã chết ở `B3`; (3) Giảm chi phí phép nhân `4 * i` và loại biến cảm ứng `i` đúng cách (tránh lỗi slide tr.34); (4) Kiểm chứng định lượng với `n = 2`, `a = [5, 2]`, `b = [1, 4]`.",
    parts: [{
      type: "single",
      stem: "Sau bước (1) CSE toàn cục và (2) Copy propagation + loại mã chết, khối `B3` rút còn lại dãy lệnh nào?",
      options: [
        { id: "a", text: "`t6 := t2 - t3; c[t1] := t6; s := s + t6` (3 lệnh)", why: "Đúng: mọi đường vào `B3` đều từ `B2` (đã có `t1 = 4 * i` và `t2 = a[t1]`, không sửa `i` hay `a`) nên bỏ `t4, t5`; sau đó copy `t7 → t6` rồi xóa `t7 := t6`." },
        { id: "b", text: "`t5 := a[t1]; t6 := t5 - t3; c[t1] := t6; s := s + t6` (4 lệnh)", why: "Sai: quên xóa `t5 := a[t1]` vì `B2` đã tính sẵn `t2 = a[t1]`." },
        { id: "c", text: "`t6 := t2 - t3; t7 := t6; c[t1] := t7; s := s + t7` (4 lệnh)", why: "Sai: chưa thực hiện bước (2) Copy propagation cho `t7 := t6`." },
        { id: "d", text: "Không tối ưu được vì `B4` tăng `i := i + 1`", why: "Sai: `B4` chạy **sau** `B3`, rồi quay về `B2` tính mới `t1, t2, t3` trước khi xuống `B3`." }
      ],
      answer: ["a"],
      explanation: "Ở `B3`: CSE toàn cục thay `t4` bằng `t1`, thay `t5` bằng `t2`; Copy propagation thay `t7` bằng `t6` rồi xóa `t7 := t6` → còn 3 lệnh."
    }, {
      type: "single",
      stem: "Để giảm chi phí phép nhân `4 * i` và xóa biến cảm ứng `i` hợp lệ (không mắc lỗi lặp vô hạn như slide tr.34), cần biến đổi `B1, B2, B4` như thế nào?",
      options: [
        { id: "a", text: "`B1` thêm `t1 := 0; t_lim := 4 * n` và xóa `i := 0`; `B2` xóa `t1 := 4 * i`; `B4` đổi thành `t1 := t1 + 4; if t1 < t_lim goto B2`", why: "Đúng: vì `n` là biến bất kỳ không phải hằng số, ta tính một lần `t_lim := 4 * n` ở tiền đề `B1` ngoài vòng lặp, đổi điều kiện ở `B4` thành `t1 < t_lim`, rồi mới xóa hoàn toàn `i`." },
        { id: "b", text: "`B1` thêm `t1 := 0`, giữ `B4: if i < n goto B2` và xóa `i := i + 1` ở `B4`", why: "Sai: lặp lại đúng lỗi nghiêm trọng ở slide tr.34 (lặp vô hạn vì `i = 0` mãi)." },
        { id: "c", text: "`B1` thêm `t1 := 0`, đổi `B4` thành `t1 := t1 + 4; if t1 < n goto B2`", why: "Sai: quên nhân `n` với `4` ở cận so sánh." },
        { id: "d", text: "Đặt `t1 := t1 + 4` lên đầu `B2` ngay trước `t2 := a[t1]`", why: "Sai: làm bỏ qua phần tử đầu tiên `t1 = 0` và đọc lố ngoài mảng ở vòng cuối." }
      ],
      answer: ["a"],
      explanation: "Khi cận trên `n` là biến (không phải hằng `10`), ta tính `t_lim := 4 * n` một lần duy nhất ở ngoài vòng lặp (`B1`), xóa `t1 := 4 * i` ở `B2`, và cập nhật `t1 := t1 + 4; if t1 < t_lim goto B2` ở `B4`.",
    }, {
      type: "single",
      stem: "Với `n = 2`, `a[0]=5, a[4]=2`, `b[0]=1, b[4]=4` (ban đầu mảng `c` toàn `0`), giá trị cuối cùng của `(c[0], c[4], res)` ở cả bản gốc và bản tối ưu là gì?",
      options: [
        { id: "a", text: "`c[0] = 4`, `c[4] = 0` (không ghi vào `c[4]`), `res = 4`", why: "Đúng: vòng `t1=0` (`i=0`): `a[0]=5 > b[0]=1` → vào `B3` ghi `c[0] = 5-1 = 4`, `s = 4`; vòng `t1=4` (`i=1`): `a[4]=2 <= b[4]=4` → nhảy thẳng `B4`, không vào `B3`, rồi `t1 := 8 >= 8` thoát xuống `B5`: `res = 4`." },
        { id: "b", text: "`c[0] = 4`, `c[4] = -2`, `res = 2`", why: "Sai: ở phần tử thứ 2 (`2 <= 4`), điều kiện `t2 <= t3` đúng nên nhảy bỏ qua `B3`." },
        { id: "c", text: "`c[0] = 0`, `c[4] = 0`, `res = 0`", why: "Sai: ở `i = 0`, `5 > 1` nên đi vào `B3`." },
        { id: "d", text: "`c[0] = 5`, `c[4] = 0`, `res = 5`", why: "Sai: quên phép trừ `t5 - t3 = 5 - 1 = 4`." }
      ],
      answer: ["a"],
      explanation: "Cả bản gốc và bản tối ưu đều cho đúng `(c[0], c[4], res) = (4, 0, 4)` với `0` phép nhân bên trong thân vòng lặp.",
      ref: "Bài 12 tr.25–34"
    }],
    solution: "**1. CSE toàn cục ở `B3`:**\nMọi đường vào `B3` đi qua `B2` (đã tính `t1 := 4 * i`, `t2 := a[t1]`, `t3 := b[t1]`) mà không thay đổi `i` hay mảng `a` ở giữa → bỏ `t4 := 4 * i` và `t5 := a[t4]`, thay bằng `t1` và `t2`:\n`t6 := t2 - t3; t7 := t6; c[t1] := t7; s := s + t7`.\n\n**2. Copy propagation & mã chết ở `B3`:**\nThay `t7` bằng `t6` rồi xóa `t7 := t6` → `B3` còn 3 lệnh:\n`t6 := t2 - t3; c[t1] := t6; s := s + t6`.\n\n**3. Giảm chi phí & loại biến cảm ứng:**\n- Tính cận `t_lim := 4 * n` và khởi tạo `t1 := 0` ở `B1` (ngoài vòng lặp); xóa `i := 0`.\n- Ở `B2`: xóa `t1 := 4 * i`.\n- Ở `B4`: thay `i := i + 1` bằng `t1 := t1 + 4` và **đổi điều kiện `i < n` thành `t1 < t_lim`**. Hai điều kiện tương đương vì luôn có `t1 = 4 * i`, `t_lim = 4 * n`. Khi đó `i` không còn được đọc nên xóa được.\n\n**Mã cuối cùng (0 phép nhân trong vòng lặp):**\n```\nB1: s := 0; t1 := 0; t_lim := 4 * n\nB2: t2 := a[t1]; t3 := b[t1]; if t2 <= t3 goto B4\nB3: t6 := t2 - t3; c[t1] := t6; s := s + t6\nB4: t1 := t1 + 4; if t1 < t_lim goto B2\nB5: res := s\n```\n**4. Kiểm chứng (`n = 2, a = [5, 2], b = [1, 4]`):**\n- Lặp 1 (`t1 = 0`): `5 > 1` → vào `B3`: `c[0] = 4, s = 4`; sang `B4`: `t1 = 4 < 8` quay về `B2`.\n- Lặp 2 (`t1 = 4`): `2 <= 4` → nhảy `B4`: `t1 = 8 < 8` sai → rơi xuống `B5`: `res = 4`. Khớp bản gốc.",
    explanation: "**Dễ mất điểm:** xóa `i` mà quên đổi điều kiện của vòng lặp; tăng `t1` thêm 1 thay vì 4; thay `t5 := a[t4]` khi giữa hai lần đọc có lệnh ghi vào `a` (ở đây không có nên thay được).",
    ref: "Bài 12 tr.25–34"
  }, {
    id: "ch12-tl4", type: "scenario", level: 4, adv: true, ext: "part", essay: true, tags: ["khoi-co-ban", "leader", "cfg", "cse", "bat-bien-vong-lap", "bien-cam-ung"],
    stem: "**Tự luận 4 (Trọn quy trình tối ưu một vòng lặp).** Mảng `a` có phần tử 8 byte; sau lệnh `(18)` chỉ `a` và `res` còn được dùng.\n```\n(1)  i := 0\n(2)  s := 0\n(3)  w := 2 * 4\n(4)  if i >= n goto (18)\n(5)  t1 := w * i\n(6)  t2 := a[t1]\n(7)  t3 := x * y\n(8)  t4 := t2 - t3\n(9)  if t4 < 0 goto (12)\n(10) s := s + t4\n(11) goto (15)\n(12) t5 := w * i\n(13) t6 := x * y\n(14) a[t5] := t6\n(15) t7 := i + 1\n(16) i := t7\n(17) goto (4)\n(18) res := s\n```\n(1) Tìm các lệnh đầu, ghi quy tắc `(i)`, `(ii)`, `(iii)`. (2) Liệt kê khối cơ bản và cung của CFG. (3) Tối ưu trong khối và toàn cục (hằng, biểu thức con chung, bản sao, mã chết), chưa đụng tới vòng lặp. (4) Đưa lệnh bất biến ra ngoài và khử phép nhân theo `i`. Quy tắc: lệnh có vế phải không đổi suốt vòng lặp và biến đích chỉ được gán ở một chỗ thì tính một lần ở `B1`. (5) Với `n = 3`, `x = 2`, `y = 3`, ba phần tử của `a` là `9, 2, 7`: tính `res`, mảng `a` cuối, và số phép nhân đã thực hiện trước và sau tối ưu.",
    parts: [{
      type: "single",
      stem: "(1)–(2) CFG có bao nhiêu khối và bao nhiêu cung?",
      options: [
        { id: "a", text: "7 khối, 8 cung", why: "Đúng: lệnh đầu là `(1), (4), (5), (10), (12), (15), (18)`." },
        { id: "b", text: "7 khối, 9 cung", why: "Sai: nối thừa `B4 → B5`, trong khi `B4` kết thúc bằng `goto (15)`." },
        { id: "c", text: "6 khối, 7 cung", why: "Sai: bỏ sót lệnh đầu `(15)`, đích của `(11)`." },
        { id: "d", text: "8 khối, 8 cung", why: "Sai: `(9)` là lệnh nhảy ở cuối khối, không phải lệnh đầu." }
      ],
      answer: ["a"],
      explanation: "Các khối: 1–3, 4, 5–9, 10–11, 12–14, 15–17, 18."
    }, {
      type: "single",
      stem: "(4) Sau khi bỏ `i` và dùng `t1` làm biến cảm ứng, điều kiện thoát ở `B2` là gì?",
      options: [
        { id: "a", text: "`if t1 >= lim goto B7` với `lim` bằng `8n`", why: "Đúng: `i >= n` tương đương `8 * i >= 8 * n`." },
        { id: "b", text: "`if t1 >= lim goto B7` với `lim` bằng `4n`", why: "Sai: phần tử 8 byte nên `t1` tăng 8 mỗi vòng; cận `4n` dừng quá sớm." },
        { id: "c", text: "`if t1 >= n goto B7`", why: "Sai: quên nhân cận với 8." },
        { id: "d", text: "Giữ `if i >= n goto B7`", why: "Sai: `i` không còn được tăng nên điều kiện không bao giờ đổi." }
      ],
      answer: ["a"],
      explanation: "`w = 2 * 4 = 8` nên `t1 = 8 * i`."
    }, {
      type: "single",
      stem: "(5) `res` và mảng `a` cuối cùng là gì?",
      options: [
        { id: "a", text: "`res = 4`; `a` là `9, 6, 7`", why: "Đúng: cộng 3 và 1; phần tử giữa nhỏ hơn 6 nên được nâng lên 6." },
        { id: "b", text: "`res = 0`; `a` là `9, 6, 7`", why: "Sai: đã cộng cả hiệu âm `2 - 6`." },
        { id: "c", text: "`res = 4`; `a` là `9, 2, 7`", why: "Sai: khối `(12)–(14)` có ghi lại vào `a`." },
        { id: "d", text: "`res = 4`; `a` là `6, 6, 6`", why: "Sai: chỉ phần tử nhỏ hơn 6 mới bị ghi." }
      ],
      answer: ["a"],
      explanation: "`x * y = 6`; các hiệu là 3, -4, 1."
    }],
    solution: "**(1)** Lệnh đầu của các khối:\n- `(1)`: quy tắc (i), lệnh đầu tiên.\n- `(4)`: quy tắc (ii), đích của `(17)`.\n- `(5)`: quy tắc (iii), đứng sau lệnh nhảy `(4)`.\n- `(10)`: quy tắc (iii), đứng sau lệnh nhảy `(9)`.\n- `(12)`: quy tắc (ii), đích của `(9)`; và (iii), đứng sau `(11)`.\n- `(15)`: quy tắc (ii), đích của `(11)`.\n- `(18)`: quy tắc (ii), đích của `(4)`; và (iii), đứng sau `(17)`.\n\n**(2)** `B1` (1–3), `B2` (4), `B3` (5–9), `B4` (10–11), `B5` (12–14), `B6` (15–17), `B7` (18). Cung: `B1 → B2`, `B2 → B3`, `B2 → B7`, `B3 → B4`, `B3 → B5`, `B4 → B6`, `B5 → B6`, `B6 → B2`.\n\n**(3)** `w = 8` truyền vào `(5)`, `(12)` rồi xóa `(3)`. Mọi đường tới `B5` đều qua `B3` mà `i, x, y` chưa đổi, nên dùng lại `t1`, `t3`: `B5` còn `a[t1] := t3`. `t7` bị loại, còn `i := i + 1`.\n\n**(4)** `x * y` bất biến, đưa lên `B1`. `t1 = 8 * i` bắt đầu từ 0, tăng 8 mỗi vòng; đổi điều kiện rồi xóa `i`:\n```\nB1: s := 0\n    t3 := x * y\n    t1 := 0\n    lim := n << 3\nB2: if t1 >= lim goto B7\nB3: t2 := a[t1]\n    t4 := t2 - t3\n    if t4 < 0 goto B5\nB4: s := s + t4\n    goto B6\nB5: a[t1] := t3\nB6: t1 := t1 + 8\n    goto B2\nB7: res := s\n```\n**(5)** `x * y = 6`. Vòng 1: `9 - 6 = 3`, `s = 3`. Vòng 2: `2 - 6 < 0` nên ghi 6 vào ô thứ hai. Vòng 3: `7 - 6 = 1`, `s = 4`. Vậy `res = 4`, `a` là `9, 6, 7`.\nPhép nhân bản gốc: `2 * 4` một lần, mỗi vòng 2 phép (3 vòng là 6), vòng qua `(12)` thêm 2, tổng **9**. Bản tối ưu: **1**.",
    explanation: "**Thang điểm (10):**\n- (1) 2đ: đủ 7 lệnh đầu kèm quy tắc. Chỉ ghi một quy tắc ở `(12)`, `(18)`: trừ 0,25 mỗi lệnh.\n- (2) 2đ: đủ 7 khối, 8 cung; vẽ hình cũng được.\n- (3) 2đ: truyền `w`, dùng lại `t1`, `t3` ở `B5`, loại `t7`. Để việc loại `t7` sang ý (4) cũng được.\n- (4) 2,5đ: bất biến 0,5; khởi tạo và bước 1; điều kiện mới 1. Chấp nhận `lim := 8 * n`.\n- (5) 1,5đ: mỗi kết quả 0,5. Chấp nhận **2** phép nhân sau tối ưu nếu dùng `lim := 8 * n`.\n\n**Sai hay gặp:** coi `(9)` là lệnh đầu; quên `(15)`; cho rằng `B5` không dùng lại được kết quả của `B3`; cận `4n`.\n\nTheo dạng đề UPC 2022, đoạn mã do Claude soạn.\n\nKhi `n = 0`, bản tối ưu vẫn nhân `x * y` một lần còn bản gốc thì không. Kết quả không đổi, và slide tr.2 chỉ đòi nhanh hơn ở mức **trung bình**.",
    ref: "Bài 12 tr.8–9, 12–15, 18, 25–34 (ý 4 có phần mở rộng ngoài slide)"
  }, {
    id: "ch12-tl5", type: "scenario", level: 4, adv: true, essay: true, tags: ["phan-vi-du", "cse", "ma-chet", "bien-cam-ung"],
    stem: "**Tự luận 5 (Tìm phản ví dụ cho phép tối ưu sai).** Phần tử mảng 4 byte, `n ≥ 1`, hai mảng `a`, `b` không chồng lên nhau; sau `B6` thì `a`, `b`, `c`, `res` đều còn được dùng.\n```\nB1: c := 0\n    m := a[0]\n    i := 1\nB2: if i >= n goto B6\nB3: t1 := 4 * i\n    t2 := a[t1]\n    if t2 <= m goto B5\nB4: m := t2\n    t3 := 4 * i\n    a[t3] := c\n    c := c + 1\nB5: t4 := 4 * i\n    t5 := a[t4]\n    b[t4] := t5\n    i := i + 1\n    goto B2\nB6: res := m\n```\nMột bạn đề xuất 5 sửa đổi, **mỗi cái áp dụng riêng lên bản gốc**:\n- **A.** Ở `B4`, xóa `t3 := 4 * i`, ghi `a[t1] := c`.\n- **B.** Ở `B5`, xóa `t4 := 4 * i`, dùng `t1`.\n- **C.** Ở `B5`, thay `t5 := a[t4]` bằng `t5 := t2`.\n- **D.** Bỏ `i`: `B1` có `t1 := 0; lim := 4 * n`; `B2` thành `if t1 >= lim goto B6`; cuối `B5` là `t1 := t1 + 4`; mọi `4 * i` thay bằng `t1`.\n- **E.** Ở `B4`, xóa `m := t2` vì từ đó tới hết `B5` không có lệnh nào đọc `m`.\n\n(1) Với từng cái, nói đúng hay sai. Nếu sai, đưa **một đầu vào cụ thể** (`n` và các phần tử của `a`; ban đầu `b` toàn 0) cùng kết quả của hai bản, và cách sửa. (2) Viết bản cuối gồm A, B và D đã sửa.",
    parts: [{
      type: "single",
      stem: "(1) Những sửa đổi nào **sai**?",
      options: [
        { id: "a", text: "C, D, E", why: "Đúng: A và B an toàn vì `i` không đổi từ `B3` tới `B4`, `B5`." },
        { id: "b", text: "Chỉ C, D", why: "Sai: E cũng sai, `m` được đọc ở `B3` vòng sau và ở `B6`." },
        { id: "c", text: "Chỉ D, E", why: "Sai: C cũng sai, `B4` ghi đè đúng ô mà `B5` đọc." },
        { id: "d", text: "B, C, D", why: "Sai: B đúng (mọi đường vào `B5` đều qua `B3`), còn E thì sai." }
      ],
      answer: ["a"],
      explanation: "Xét từng đường đi, kể cả đường vòng về `B2`."
    }, {
      type: "single",
      stem: "(1) Đầu vào nào làm **lộ lỗi** của sửa đổi C?",
      options: [
        { id: "a", text: "`n = 2`, `a` là `1, 5`", why: "Đúng: 5 > 1 nên qua `B4`, ô `a[4]` thành 0; bản gốc cho `b[4] = 0`, bản sửa cho `b[4] = 5`." },
        { id: "b", text: "`n = 2`, `a` là `5, 1`", why: "Sai: không đi qua `B4` nên hai bản giống nhau." },
        { id: "c", text: "`n = 1`, `a` là `3`", why: "Sai: vòng lặp không chạy lần nào." },
        { id: "d", text: "Không có đầu vào nào, C đúng", why: "Sai: `B4` ghi vào `a[t3]`, cùng ô với `a[t4]`." }
      ],
      answer: ["a"],
      explanation: "Phản ví dụ phải đi qua đường có lệnh gây lỗi."
    }, {
      type: "single",
      stem: "(1) Sửa D thế nào cho đúng?",
      options: [
        { id: "a", text: "Đổi `t1 := 0` ở `B1` thành `t1 := 4`", why: "Đúng: `i` bắt đầu từ 1." },
        { id: "b", text: "Đổi cận thành `lim := 4 * n - 4`", why: "Sai: vẫn bắt đầu ở phần tử 0 và lại bỏ phần tử cuối." },
        { id: "c", text: "Đưa `t1 := t1 + 4` lên đầu `B3`", why: "Sai: vòng cuối sẽ đọc ra ngoài mảng, ở địa chỉ `4n`." },
        { id: "d", text: "Đổi `>=` thành `>` ở `B2`", why: "Sai: chạy thêm một vòng ngoài mảng." }
      ],
      answer: ["a"],
      explanation: "Giá trị đầu của biến cảm ứng phải là `4 * 1`."
    }],
    solution: "**(1) Xét từng đề xuất**\n- **A đúng**: `i` không đổi từ `B3` tới `B4`.\n- **B đúng**: mọi đường vào `B5` đều qua `B3`, `i` chưa đổi.\n- **C sai**: `B4` ghi vào đúng ô mà `B5` đọc. Với `n = 2`, `a` là `1, 5`: bản gốc cho `b` là `0, 0`, bản sửa cho `0, 5`. Sửa: giữ lệnh đọc mảng.\n- **D sai**: `i` bắt đầu từ 1 chứ không từ 0. Với `n = 1`, `a` là `3`: bản gốc không chạy vòng nào, `b` là `0`; bản sửa chạy một vòng, `b` là `3`. Sửa: `t1 := 4`.\n- **E sai**: `m` được đọc ở `B3` của vòng sau và ở `B6`. Với `n = 2`, `a` là `1, 5`: `res` là 5 ở bản gốc, 1 ở bản sửa. Sửa: giữ lệnh.\n\n**(2) Bản cuối**:\n```\nB1: c := 0\n    m := a[0]\n    t1 := 4\n    lim := 4 * n\nB2: if t1 >= lim goto B6\nB3: t2 := a[t1]\n    if t2 <= m goto B5\nB4: m := t2\n    a[t1] := c\n    c := c + 1\nB5: t5 := a[t1]\n    b[t1] := t5\n    t1 := t1 + 4\n    goto B2\nB6: res := m\n```",
    explanation: "**Chấm từng ý:**\n- C: **Cũng chấp nhận:** thêm `t2 := c` vào `B4`, trước `c := c + 1`, rồi mới thay; mọi đầu vào khác có đi qua `B4` với `t2` khác `c`.\n- D: **Cũng chấp nhận:** mọi đầu vào có `a[0]` khác 0.\n- E: **Cũng chấp nhận:** mọi đầu vào có phần tử lớn hơn `a[0]`. Chỉ nêu lý do mà không có đầu vào: 1đ.\n- Ý 2: Chấp nhận tên biến khác và `lim := n << 2`.\n\n**Sai hay gặp:** đưa đầu vào không đi qua `B4` cho C (vd `a` là `5, 1`), nên hai bản cho kết quả giống nhau; cho rằng D sai ở điều kiện `lim`.\n\nDo Claude soạn.",
    ref: "Bài 12 tr.2, 7, 12, 25–34"
  },

  /* ---- Câu cơ bản bổ sung (mức 1–2), thiết kế: design/ch12-co-ban.md ---- */
  {
    id: "ch12-q35", type: "single", level: 1, tags: ["cfg", "khoi-co-ban"],
    stem: "Trong mức tối ưu trên **đồ thị**, mỗi đỉnh của đồ thị là gì?",
    options: [
      { id: "a", text: "Một khối cơ bản", why: "Đúng như trang 3." },
      { id: "b", text: "Một biến của chương trình", why: "Biến nằm trong các lệnh, không phải đỉnh." },
      { id: "c", text: "Một lệnh ba địa chỉ", why: "Các lệnh được gom thành khối trước khi dựng đồ thị." },
      { id: "d", text: "Một chương trình con", why: "Đồ thị này biểu diễn dòng điều khiển giữa các khối." }
    ],
    answer: ["a"],
    explanation: "Cung của đồ thị cho biết khối nào có thể chạy ngay sau khối nào.",
    ref: "Bài 12 tr.3"
  }, {
    id: "ch12-q36", type: "multi", level: 1, partial: true, tags: ["toi-uu-cuc-bo"],
    stem: "Theo slide, những xu hướng nào thuộc **tối ưu cục bộ**?",
    options: [
      { id: "a", text: "Loại bỏ lệnh dư thừa", why: "Có trên trang 5." },
      { id: "b", text: "Giản lược biểu thức đại số", why: "Có trên trang 5." },
      { id: "c", text: "Sử dụng các đặc trưng ngôn ngữ", why: "Có trên trang 5." },
      { id: "d", text: "Xây dựng bảng ký hiệu", why: "Việc này thuộc phân tích ngữ nghĩa." },
      { id: "e", text: "Khử đệ quy trái", why: "Đây là phép biến đổi văn phạm." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Mục còn lại trên slide là thông tin dòng điều khiển.",
    ref: "Bài 12 tr.5"
  }, {
    id: "ch12-q37", type: "multi", level: 2, partial: true, tags: ["gap-hang"],
    stem: "Những lệnh nào có thể **gấp hằng** (constant folding) ngay, không cần biết thêm gì?",
    options: [
      { id: "a", text: "`a := 4 * 8`", why: "Hai toán hạng đều là hằng: thành `a := 32`." },
      { id: "b", text: "`b := 10 - 3`", why: "Hai toán hạng đều là hằng: thành `b := 7`." },
      { id: "c", text: "`c := n + 0`", why: "Đây là giản lược đại số, giá trị vẫn phụ thuộc `n`." },
      { id: "d", text: "`d := n * 2`", why: "Có thể giảm chi phí, nhưng `n` chưa phải hằng." },
      { id: "e", text: "`e := n`", why: "Không có phép toán nào để tính trước." }
    ],
    answer: ["a", "b"],
    explanation: "Gấp hằng cần **mọi** toán hạng là hằng.",
    ref: "Bài 12 tr.6–7"
  }, {
    id: "ch12-q38", type: "multi", level: 2, partial: true, tags: ["gian-luoc-dai-so"],
    stem: "Những lệnh nào **không có tác dụng** và bỏ được theo cách giản lược biểu thức đại số?",
    options: [
      { id: "a", text: "`y := y + 0`", why: "Cộng 0 không đổi giá trị." },
      { id: "b", text: "`y := y * 1`", why: "Nhân 1 không đổi giá trị." },
      { id: "c", text: "`y := y / 1`", why: "Chia 1 không đổi giá trị." },
      { id: "d", text: "`y := y * 0`", why: "Làm `y` bằng 0." },
      { id: "e", text: "`y := 0 - y`", why: "Đổi dấu `y`." },
      { id: "f", text: "`y := y + 1`", why: "Tăng `y`." }
    ],
    answer: ["a", "b", "c"],
    explanation: "Chỉ bỏ được lệnh giữ nguyên giá trị của `y`.",
    ref: "Bài 12 tr.7"
  }, {
    id: "ch12-q39", type: "single", level: 2, tags: ["giam-chi-phi"],
    stem: "Giảm chi phí cho lệnh `y := y * 8` (số nguyên) bằng phép dịch bit, ta được lệnh nào?",
    options: [
      { id: "a", text: "`y := y << 3`", why: "Đúng: dịch trái 3 bit là nhân với 2³ = 8." },
      { id: "b", text: "`y := y << 8`", why: "Dịch trái 8 bit là nhân với 256." },
      { id: "c", text: "`y := y << 4`", why: "Dịch trái 4 bit là nhân với 16." },
      { id: "d", text: "`y := y >> 3`", why: "Dịch phải là chia, không phải nhân." }
    ],
    answer: ["a"],
    explanation: "Dịch trái `k` bit là nhân với 2 mũ `k`.",
    ref: "Bài 12 tr.7"
  }, {
    id: "ch12-q40", type: "single", level: 1, tags: ["ma-chet"],
    stem: "Lệnh `x := 32` là **mã chết** khi nào?",
    options: [
      { id: "a", text: "Khi giá trị này của `x` không được dùng ở lệnh nào sau đó", why: "Đúng ý trang 7." },
      { id: "b", text: "Khi dòng điều khiển không bao giờ đi tới lệnh đó", why: "Đó là **mã không đến được**." },
      { id: "c", text: "Khi `x` được gán bằng một hằng số", why: "Gán hằng vẫn có ích nếu `x` còn được dùng." },
      { id: "d", text: "Khi `x` được dùng ở nhiều lệnh sau đó", why: "Lúc này lệnh rất cần thiết." }
    ],
    answer: ["a"],
    explanation: "Mã chết vẫn được thực hiện nhưng kết quả không ai dùng; mã không đến được thì không bao giờ chạy.",
    ref: "Bài 12 tr.7"
  }, {
    id: "ch12-q41", type: "multi", level: 2, partial: true, tags: ["ma-khong-den-duoc"],
    stem: "Cho đoạn mã, không chỗ nào khác nhảy vào giữa đoạn:\n```\ngoto L3\ny := 2\nz := 3\nL3: w := 4\n```\nNhững lệnh nào là **mã không đến được**?",
    options: [
      { id: "a", text: "`y := 2`", why: "Nằm ngay sau `goto` và không có nhãn." },
      { id: "b", text: "`z := 3`", why: "Chỉ tới được từ `y := 2`, mà lệnh đó không bao giờ chạy." },
      { id: "c", text: "`w := 4`", why: "Có nhãn `L3`, là đích của `goto L3`." },
      { id: "d", text: "`goto L3`", why: "Lệnh này chạy đầu tiên." }
    ],
    answer: ["a", "b"],
    explanation: "Sau `goto`, mọi lệnh không có nhãn đều bị bỏ qua cho tới nhãn kế tiếp.",
    ref: "Bài 12 tr.6"
  }, {
    id: "ch12-q42", type: "single", level: 1, tags: ["khoi-co-ban"],
    stem: "Giải thuật phân chia khối cơ bản cho **đầu ra** là gì?",
    options: [
      { id: "a", text: "Danh sách các khối cơ bản, kèm mã ba địa chỉ của từng khối", why: "Đúng như trang 9." },
      { id: "b", text: "Dãy lệnh ba địa chỉ đã được tối ưu", why: "Giải thuật chỉ chia, chưa tối ưu." },
      { id: "c", text: "Danh sách các lệnh nhảy cùng địa chỉ đích của chúng", why: "Lệnh nhảy chỉ dùng để tìm lệnh đầu." },
      { id: "d", text: "Mã đích của từng khối", why: "Sinh mã đích là bước sau." }
    ],
    answer: ["a"],
    explanation: "Đầu vào là dãy lệnh ba địa chỉ; đầu ra là các khối.",
    ref: "Bài 12 tr.9"
  }, {
    id: "ch12-q43", type: "single", level: 2, tags: ["leader", "khoi-co-ban"],
    stem: "Chương trình có 12 lệnh, trong đó lệnh `(7)` là `goto (3)`. Riêng lệnh `(7)` làm cho những lệnh nào trở thành **lệnh đầu**?",
    options: [
      { id: "a", text: "Lệnh `(3)` và lệnh `(8)`", why: "Đúng: đích nhảy và lệnh ngay sau `goto`." },
      { id: "b", text: "Lệnh `(3)` và lệnh `(7)`", why: "Lệnh nhảy kết thúc khối, bản thân nó không vì thế mà là lệnh đầu." },
      { id: "c", text: "Chỉ lệnh `(3)`", why: "Còn quy tắc về lệnh ngay sau `goto`." },
      { id: "d", text: "Lệnh `(1)` và lệnh `(3)`", why: "Lệnh `(1)` là lệnh đầu nhưng không phải do lệnh `(7)`." }
    ],
    answer: ["a"],
    explanation: "Mỗi lệnh nhảy cho hai lệnh đầu: đích của nó và lệnh đứng ngay sau nó.",
    ref: "Bài 12 tr.9"
  }, {
    id: "ch12-q44", type: "single", level: 2, tags: ["leader", "khoi-co-ban"],
    stem: "Đoạn mã sau có bao nhiêu khối cơ bản?\n```\n(1) i := 1\n(2) x := x * i\n(3) i := i + 1\n(4) if i <= 5 goto (2)\n(5) y := x\n```",
    options: [
      { id: "a", text: "3 khối", why: "Đúng: `(1)`, `(2)`–`(4)`, `(5)`." },
      { id: "b", text: "1 khối", why: "Có lệnh nhảy và đích nhảy nên phải chia." },
      { id: "c", text: "2 khối", why: "Thường do quên tách `(1)` khỏi `(2)`." },
      { id: "d", text: "5 khối", why: "Mỗi lệnh một khối là chia quá nhỏ." }
    ],
    answer: ["a"],
    explanation: "Các lệnh đầu là `(1)`, `(2)` (đích nhảy) và `(5)` (sau lệnh nhảy).",
    ref: "Bài 12 tr.9, 11"
  }, {
    id: "ch12-q45", type: "single", level: 2, tags: ["cse"],
    stem: "Loại biểu thức con chung trong đoạn sau:\n```\nt1 = j * 4\nt2 = p[t1]\nt3 = j * 4\nq[t3] = t2\n```\nLệnh cuối trở thành gì?",
    options: [
      { id: "a", text: "`q[t1] = t2`", why: "Đúng: `t3` bằng `t1` nên dùng luôn `t1`." },
      { id: "b", text: "`q[t3] = t2`", why: "Nếu giữ `t3` thì không bỏ được lệnh `t3 = j * 4`." },
      { id: "c", text: "`q[t2] = t1`", why: "Đảo chỉ số với giá trị." },
      { id: "d", text: "`q[j] = t2`", why: "Chỉ số là `j * 4`, không phải `j`." }
    ],
    answer: ["a"],
    explanation: "`j` không đổi giữa hai lần tính, nên lệnh `t3 = j * 4` bỏ được.",
    ref: "Bài 12 tr.12"
  }, {
    id: "ch12-q46", type: "single", level: 2, tags: ["cse"],
    stem: "Biểu thức `a + b` được tính ở hai lệnh trong cùng một khối. Điều kiện nào **phải có** để lần thứ hai dùng lại được kết quả lần thứ nhất?",
    options: [
      { id: "a", text: "`a` và `b` không bị gán lại giữa hai lần tính", why: "Đúng: giá trị biểu thức chưa đổi." },
      { id: "b", text: "Hai lệnh đứng liền nhau trong khối", why: "Đứng xa nhau vẫn được, miễn là toán hạng chưa đổi." },
      { id: "c", text: "`a` và `b` đều là hằng số đã biết", why: "Đó là điều kiện của gấp hằng." },
      { id: "d", text: "Hai kết quả được gán cho cùng một biến", why: "Tên biến nhận kết quả không quan trọng." }
    ],
    answer: ["a"],
    explanation: "Kết quả lần đầu cũng phải còn được giữ trong một biến.",
    ref: "Bài 12 tr.12"
  }, {
    id: "ch12-q47", type: "single", level: 2, tags: ["truyen-hang"],
    stem: "Áp dụng riêng bước **truyền hằng** cho đoạn `n = 8`, `t1 = n + m` (`m` chưa biết). Lệnh thứ hai trở thành gì?",
    options: [
      { id: "a", text: "`t1 = 8 + m`", why: "Đúng: thay `n` bằng giá trị của nó." },
      { id: "b", text: "`t1 = 8`", why: "`m` chưa biết nên không tính được tổng." },
      { id: "c", text: "`t1 = n + 8`", why: "Thay nhầm `m`." },
      { id: "d", text: "Lệnh bị xóa", why: "Truyền hằng chỉ thay biến bằng hằng, không xóa lệnh." }
    ],
    answer: ["a"],
    explanation: "Muốn gấp hằng tiếp thì phải biết cả `m`.",
    ref: "Bài 12 tr.13"
  }, {
    id: "ch12-q48", type: "single", level: 2, tags: ["cfg"],
    stem: "Trong đồ thị dòng điều khiển, một khối **không** kết thúc bằng lệnh nhảy (và không phải khối cuối chương trình) có mấy cung đi ra?",
    options: [
      { id: "a", text: "1 cung, tới khối đứng ngay sau", why: "Đúng: điều khiển đi tiếp xuống dưới." },
      { id: "b", text: "0 cung", why: "Không có lệnh nhảy thì vẫn chạy tiếp sang khối sau." },
      { id: "c", text: "2 cung", why: "Hai cung là trường hợp nhảy có điều kiện." },
      { id: "d", text: "1 cung, quay lại chính nó", why: "Muốn quay lại phải có lệnh nhảy." }
    ],
    answer: ["a"],
    explanation: "Ví dụ `B1` của Quick Sort đi thẳng sang `B2`.",
    ref: "Bài 12 tr.18"
  }, {
    id: "ch12-q49", type: "single", level: 1, tags: ["khoi-co-ban"],
    stem: "Mã ba địa chỉ của Quick Sort trên slide (30 lệnh) được chia thành bao nhiêu khối cơ bản?",
    answerImages: ["ch12-khoi"],
    options: [
      { id: "a", text: "6 khối", why: "Đúng: từ `B1` tới `B6`." },
      { id: "b", text: "4 khối", why: "Thiếu hai khối sau lệnh `if i >= j`." },
      { id: "c", text: "5 khối", why: "Đếm thiếu một khối, thường là `B4` chỉ có một lệnh." },
      { id: "d", text: "30 khối", why: "Đó là số lệnh." }
    ],
    answer: ["a"],
    explanation: "Các lệnh đầu là `(1)`, `(5)`, `(9)`, `(13)`, `(14)`, `(23)`.",
    ref: "Bài 12 tr.17–18"
  }, {
    id: "ch12-q50", type: "single", level: 2, tags: ["giam-chi-phi", "vong-lap"],
    stem: "Một vòng lặp dùng `t = 4 * i`, và mỗi vòng `i` tăng **2**. Sau khi giảm chi phí, trong vòng lặp `t` được cập nhật thế nào?",
    options: [
      { id: "a", text: "`t = t + 8`", why: "Đúng: `4 * (i + 2) = 4 * i + 8`." },
      { id: "b", text: "`t = t + 4`", why: "Đúng khi `i` tăng 1, như ví dụ trên slide." },
      { id: "c", text: "`t = t + 2`", why: "Đó là mức tăng của `i`, chưa nhân 4." },
      { id: "d", text: "`t = t * 2`", why: "Thay phép nhân này bằng phép nhân khác, và sai giá trị." }
    ],
    answer: ["a"],
    explanation: "Mức tăng của `t` bằng 4 lần mức tăng của `i`.",
    ref: "Bài 12 tr.33–34"
  }, {
    id: "ch12-q51", type: "single", level: 2, tags: ["copy-propagation", "ma-chet"],
    stem: "Trong khối `B5` của Quick Sort, sau khi thay `a[t4] = x` bằng `a[t4] = t3`, vì sao bỏ được lệnh `x = t3`?",
    options: [
      { id: "a", text: "Vì `x` không còn được dùng nữa", why: "Đúng: lệnh trở thành mã chết." },
      { id: "b", text: "Vì `t3` đã bị gán lại", why: "Nếu `t3` bị gán lại thì phép thay thế này đã sai." },
      { id: "c", text: "Vì lệnh `x = t3` không bao giờ được chạy tới", why: "Lệnh nằm ngay trong `B5` nên vẫn chạy tới." },
      { id: "d", text: "Vì `x` và `t3` là hằng số", why: "Cả hai đều lấy giá trị từ mảng." }
    ],
    answer: ["a"],
    explanation: "Truyền bản sao thường tạo ra mã chết để bước sau xóa.",
    ref: "Bài 12 tr.31–32"
  }, {
    id: "ch12-q52", type: "single", level: 1, tags: ["toi-uu-cuc-bo"],
    stem: "**Tối ưu cục bộ** cải tiến mã bằng cách nào?",
    options: [
      { id: "a", text: "Xét một dãy lệnh ngắn và thay bằng đoạn hiệu quả hơn", why: "Đúng như trang 3 và 4." },
      { id: "b", text: "Dựng đồ thị của toàn bộ chương trình rồi tìm đường ngắn nhất", why: "Đồ thị là mức tối ưu tổng quát nhất, và không tìm đường ngắn nhất." },
      { id: "c", text: "Viết lại giải thuật của chương trình nguồn", why: "Đó là việc của người lập trình." },
      { id: "d", text: "Chọn thanh ghi cho từng biến", why: "Đó là việc khi sinh mã đích." }
    ],
    answer: ["a"],
    explanation: "Cửa sổ nhỏ trượt dần theo mã, gặp chỗ thay được thì thay.",
    ref: "Bài 12 tr.3–4"
  }]
});
