# PLAN – Web ôn thi cuối kì IT3323 (Xây dựng chương trình dịch)

## 0. Quyết định chung
- **Stack:** web tĩnh (HTML + CSS + vanilla JS ES modules), không backend, không build step. Mở `index.html` hoặc đưa lên GitHub Pages.
  - Lưu ý: `fetch()` JSON không chạy được với `file://` → dữ liệu nạp bằng file `.js` (`window.DATA.ch5 = {...}`) để double-click là chạy.
- **Thư viện (CDN, pin version):** Prism.js (highlight C), KaTeX (công thức), Chart.js (thống kê).
- **Lưu trạng thái:** `localStorage` (có try/catch). Có nút Export/Import JSON tiến độ.
- **Ngôn ngữ giao diện & nội dung:** tiếng Việt, thuật ngữ giữ nguyên tiếng Anh khi slide dùng (First, Follow, LL(1)…).

## 1. Cấu trúc thư mục
```
web/
  index.html
  css/ style.css
  js/
    app.js            # router (hash), state
    store.js          # localStorage: tiến độ, câu sai, bookmark
    quiz-engine.js    # chọn câu, chấm điểm, vòng lặp làm bài
    renderers/        # mỗi loại câu 1 file: single, multi, cloze, table, order, scenario
    notes.js          # render tổng hợp kiến thức
    stats.js
  data/
    ch01.js … ch13.js # mỗi chương: {meta, notes[], questions[]}
    code-bank.js      # đoạn code trích từ bài thực hành
```

## 2. Schema dữ liệu
```js
// notes
{ id:"ch6-n1", title:"...", body:"markdown/HTML", tags:["quay lui"], pitfalls:["..."] }

// question (chung)
{ id:"ch7-q12", chapter:7, type:"single|multi|cloze|table|order|scenario",
  level:1|2|3|4,            // 1 Nhớ, 2 Hiểu, 3 Vận dụng, 4 Vận dụng cao
  tags:["First","Follow"],
  stem:"...", code?:"...",
  // theo type:
  options:[{id:"a",text:"...",why:"vì sao đúng/sai"}], answer:["a"],       // single/multi
  blanks:[{id:"b1",choices:["..",".."],answer:".."}],                      // cloze (code chứa {{b1}})
  grid:{rows:[],cols:[],answer:{}},                                        // table
  items:[...], answerOrder:[...],                                          // order
  explanation:"giải thích tổng thể", ref:"unit7 tr.12" }
```
Mọi câu **bắt buộc** có `explanation` và `why` cho từng đáp án sai.

## 3. Chức năng & loại câu hỏi
| Loại | Chấm điểm | Ghi chú |
|---|---|---|
| single | đúng/sai | radio |
| multi | đủ & không thừa = 1đ; tuỳ chọn điểm một phần (đúng−sai)/tổng đúng | checkbox, hiển thị "chọn tất cả đáp án đúng" |
| cloze (đục lỗ code) | mỗi lỗ 1 dropdown, điểm theo số lỗ đúng | code highlight, lỗ là `<select>`; nguồn từ bài thực hành |
| table | mỗi ô đúng được điểm | First/Follow, bảng LL(1), bảng ký hiệu |
| order | đúng toàn bộ thứ tự | kéo-thả/nút lên-xuống; các pha, bước thuật toán |
| scenario (vận dụng cao) | gồm 1–3 câu con (single/multi) trên cùng 1 đề dài | văn phạm/chương trình mẫu, hỏi suy luận nhiều bước |

**Tự luận từng bước** (đề cuối kỳ có tự luận): dùng loại `scenario` với `essay: true`; câu con là các điểm kiểm tra, lời giải đầy đủ từng bước trong `explanation` (chốt 15/12/2026, không đổi engine).

Chế độ: **Luyện tập** (phản hồi ngay), **Kiểm tra** (chấm cuối bài), **Thi thử** (ngẫu nhiên mọi chương, đồng hồ, phân bố dễ→khó 30/40/20/10).

## 4. Màn hình
1. **Trang chủ:** lưới 13 chương, % hoàn thành, độ chính xác; nút Thi thử / Ôn câu sai.
2. **Kiến thức chương:** mục lục bên trái, thẻ kiến thức, hộp "Lỗi hay nhầm", bảng so sánh, ví dụ minh hoạ; nút "Làm quiz chương này".
3. **Cấu hình quiz:** chọn chương (nhiều), mức độ, loại câu, số câu, chế độ.
4. **Làm bài:** thanh tiến độ, bookmark, bảng điều hướng câu, phím tắt (1–4, Enter, B).
5. **Kết quả:** điểm, thời gian, theo mức độ & chủ đề, review từng câu kèm giải thích, "làm lại câu sai".
6. **Thống kê:** biểu đồ cột theo chương, heatmap chủ đề yếu, lịch sử các lần làm.
7. **Cheatsheet nổi:** panel công thức (First/Follow, ba địa chỉ, quy tắc loại đệ quy trái…) mở được khi đang làm bài.

## 5. Lộ trình thực hiện
### Giai đoạn A – Khung & engine (ưu tiên)
1. Dựng layout, router, theme sáng/tối, responsive (mobile-first).
2. `store.js` + `quiz-engine.js` + renderer single/multi.
3. Renderer cloze, table, order, scenario.
4. Màn kết quả + giải thích. Nạp **bộ 10 câu mẫu mỗi loại** để kiểm tra.
**Xong khi:** làm trọn 1 bài quiz hỗn hợp, chấm đúng, hiện giải thích, lưu tiến độ.

### Giai đoạn B0 – Thiết kế bài học & quiz (làm TRƯỚC khi viết nội dung)
**Cấu trúc hai tầng (đã chốt 15/12/2026):**
- **Tầng bài = mỗi slide/unit:** 1 file `design/chNN.md` gồm toàn bộ 9 mục bên dưới.
- **Tầng module (nhóm 1–3 slide, xem `docs/01-module-design.md`):** 1 file ngắn `design/moduleN.md` chỉ chứa phần liên bài: đường học gợi ý, ghi chú tiên quyết, câu **tình huống liên bài**, bài ôn tổng hợp cuối module. Viết SAU khi các bài thành phần xong.
- **Thứ tự làm:** theo `docs/05-design-order.md`: Bài 3 → 7 → 8 → 9 → 10 → 11 → 5 → 13 → 12 → 6 → 4, 2, 1; xong chuỗi 3, 7, 8, 9 thì viết `design/module-M5.md`. Khi làm tới bài có câu mẫu cũ trong `sample.js` thì viết lại theo blueprint và bỏ câu mẫu.
- **Quy trình chi tiết cho mỗi slide:** `docs/06-quy-trinh-thiet-ke-bai-tap.md` (rút ra từ Bài 3).
- Cách chia module (8 module) và trường `requires` vẫn là đề xuất, chờ kiểm chứng slide (xem `docs/03-decisions-and-open-questions.md`).

Mỗi file `design/chNN.md`:
1. **Mục tiêu học tập:** 4–8 mục tiêu/chương, dạng "sau chương này tôi có thể…" (vd: tính First/Follow, chỉ ra vì sao văn phạm không LL(1), viết hàm đệ quy cho 1 sản xuất). Mỗi mục tiêu gắn mức Bloom: nhớ / hiểu / vận dụng / phân tích.
2. **Bản đồ khái niệm:** liệt kê khái niệm, quan hệ phụ thuộc (First → Follow → LL(1) → bảng phân tích → đệ quy xuống), để xếp thứ tự bài học từ nền tảng đến nâng cao.
3. **Cấu trúc bài kiến thức (mẫu cố định):** Định nghĩa ngắn → Ví dụ làm mẫu từng bước → Lỗi hay nhầm → Bảng tóm tắt/công thức → "Tự kiểm tra" 2–3 câu nhanh ngay cuối bài.
4. **Ma trận câu hỏi (blueprint):** bảng *mục tiêu × mức độ × loại câu*, bảo đảm mỗi mục tiêu có ≥1 câu và có đủ dễ → khó. Mẫu mục tiêu 1 chương: 6 câu mức 1, 8 câu mức 2–3, 5 câu mức 3, 3 câu mức 4; ≥2 multi; ≥1 cloze/scenario nếu chương có code hoặc thuật toán.
5. **Quy tắc ra đề theo mức:** 1 = nhớ định nghĩa; 2 = nhận biết/so sánh; 3 = áp dụng thuật toán lên ví dụ cụ thể (tính tay, đục lỗ code); 4 = nhiều bước suy luận, phát hiện lỗi, sửa văn phạm/code.
6. **Ngân hàng đáp án nhiễu:** ghi trước các lỗi hiểu sai phổ biến của chương để dùng làm đáp án sai (vd: nhầm First với Follow, quên ε, quên `break`).
7. **Ánh xạ code thực hành:** với mỗi chương có code, chọn trước đoạn hàm để đục lỗ (file, tên hàm, chỗ cần xoá, vì sao chỗ đó quan trọng).
8. **Lộ trình học gợi ý:** thứ tự đọc kiến thức → quiz dễ → quiz khó → câu sai, gắn thành "đường học" trên trang chủ.
9. **Đo độ phủ:** `design/chNN-coverage.md`, năm cách đo mượn từ kiểm thử (ma trận đặc tả, đơn vị kiến thức, kiểu đầu vào, hiểu sai, Anderson–Krathwohl); bổ sung câu đến khi phủ 100% ý lõi (xem `docs/06` mục 3).
10. **Duyệt thiết kế:** bạn duyệt blueprint rồi mới viết nội dung.
**Xong khi:** mỗi chương có `design/chNN.md` được duyệt.

### Giai đoạn B – Nội dung, viết theo blueprint đã duyệt của B0
Thứ tự: như B0 (`docs/05`). Mỗi slide: notes (5–10 thẻ) → câu hỏi → tự luận → script kiểm đáp án `web/tools/check-chNN.js` → `validate.js` → xem trên web.
Số câu: khung chung **18–25 câu/slide**; slide nhóm 1 (`docs/04`) được vượt khung khi đo độ phủ đòi hỏi. Số câu và phân bố cụ thể của từng slide quyết định trong blueprint của slide đó (ví dụ riêng Bài 3: 34 câu + 5 tự luận, mức 1/2/3/4 = 8/12/9/5). ≥2 multi, ≥1 cloze/scenario ở slide có code/thuật toán.
Tổng ước tính: ~300–340 câu (tăng so với 250–300 ban đầu do các slide nhóm 1 nhiều câu hơn).

### Giai đoạn C – Nguyên liệu từ bài thực hành (cloze & scenario)
| File | Dùng cho chương | Ý tưởng câu hỏi |
|---|---|---|
| `scanner_*.c` (558 dòng) | 5 | đục lỗ `getToken`/`readIdentKeyword`/`readNumber`, xử lý `\n` & comment, trạng thái bắt đầu ký tự |
| `parser_*.c` (1272) | 6–9 | đục lỗ `eat`, `compileTerm/Expression/Statement`; thứ tự gọi hàm; chọn token kỳ vọng (FIRST set) |
| `semantics2/3/4` (≈2.3k) | 10 | bảng ký hiệu (scope, `lookupObject`, `declareObject`), kiểm tra kiểu, các lỗi ngữ nghĩa (undeclared, type inconsistency) |
- Quy trình: đọc file → chọn đoạn ≤25 dòng → xoá 2–5 chỗ then chốt → tạo 3 đáp án nhiễu "hợp lý" (lỗi lập trình thường gặp) → viết giải thích.
- Ngoài ra tạo câu "debug": cho đoạn code có lỗi, hỏi chỗ sai.
- Lưu ý: bài nộp là code cá nhân; chỉ dùng cho web ôn riêng, không đưa lên nơi công khai nếu giảng viên cấm chia sẻ code.

### Giai đoạn D – Hoàn thiện
Thi thử, ôn câu sai (lặp ngắt quãng), thống kê, cheatsheet, export/import tiến độ, tìm kiếm trong kiến thức.

### Giai đoạn E – Kiểm thử
- Script `validate.js`: kiểm tra schema (đủ explanation, answer hợp lệ, cloze có đủ blank, id không trùng).
- Kiểm tra thủ công trên Chrome desktop + điện thoại; duyệt chéo đáp án 100% câu khó.

## 6. Quy ước chất lượng câu hỏi
- Đáp án nhiễu phải là lỗi hiểu sai phổ biến, không vô lý.
- Câu vận dụng cao: ≥2 bước suy luận (ví dụ: tính First/Follow → kết luận LL(1) → sửa văn phạm).
- Giải thích nêu quy tắc, không chỉ nêu đáp án; trích nguồn `unitX tr.Y`.
- Xác minh mọi đáp án tính toán (First/Follow, mã 3 địa chỉ) bằng cách làm lại tay/viết script kiểm.

## 7. Rủi ro
| Rủi ro | Cách xử lý |
|---|---|
| Slide dạng ảnh/khó trích chữ (vài unit có ký tự lỗi) | đọc PDF theo trang bằng Read; đối chiếu bài giảng |
| Khối lượng nội dung lớn | làm theo chương, release dần, ưu tiên 5–9, 10, 11 |
| Sai đáp án | validator + tự kiểm lần 2 các câu tính toán |
| Mất tiến độ khi xoá cache | nút export/import |

## 8. Mốc hoàn thành (checklist)
- [x] A: engine + 6 loại câu chạy (xong 15/12/2026; dùng script thường thay ES module để chạy được bằng file://; renderers gộp 1 file; 18 câu mẫu ở `web/data/sample.js`; `node web/tools/validate.js` để kiểm tra dữ liệu)
- [ ] B0 + B: từng slide theo thứ tự ở `docs/05` (blueprint → đo độ phủ → duyệt → nội dung → kiểm). 13 slide thuộc 8 module (`docs/01`, cách chia module chưa chốt); module ghi trong ngoặc.
  - [x] Bài 3 (M2) – 15/12/2026: `design/ch03.md`, `design/ch03-coverage.md`, `web/data/ch03.js` (7 thẻ, 34 câu, 5 tự luận), `web/tools/check-ch03.js`; phát hiện lỗi slide tr.17, tr.25
  - [x] Bài 7 (M4) – 16/12/2026: `design/ch07.md`, `design/ch07-coverage.md`, `web/data/ch07.js` (7 thẻ, 36 câu, 6 tự luận), `web/tools/check-ch07.js`; phát hiện lỗi slide tr.6, 9, 12, 16, 24, 25, 28, 29
  - [x] Bài 8 (M5) – 16/12/2026: `design/ch08.md`, `design/ch08-coverage.md`, `web/data/ch08.js` (6 thẻ, 30 câu, 4 tự luận), `web/tools/check-ch08.js`; phát hiện lỗi slide tr.2, 4, 5, 6, 7, 8, 13, 14, 18
  - [ ] Bài 9 (M5)
  - [ ] Tổng hợp liên bài chuỗi cú pháp: `design/module-M5.md` (sau Bài 3, 7, 8, 9)
  - [ ] Bài 10 (M6)
  - [ ] Bài 11 (M7)
  - [ ] Bài 5 (M3)
  - [ ] Bài 13 (M8)
  - [ ] Bài 12 (M8)
  - [x] Bài 6 (M4) – 16/12/2026: `design/ch06.md`, `design/ch06-coverage.md`, `web/data/ch06.js` (7 thẻ, 24 câu, 3 tự luận), `web/tools/check-ch06.js`; phát hiện thiếu bảng quy tắc chuyển hình trạng và lỗi mã hóa KPL tr.25–28
  - [ ] Bài 4 (M2)
  - [ ] Bài 2 (M1)
  - [ ] Bài 1 (M1)
  - [ ] Tổng hợp liên bài các module còn lại: `design/moduleN.md` (viết khi đủ các bài của module đó)
- [ ] C: ≥20 câu cloze từ code thực hành
- [ ] D: thi thử, thống kê, ôn câu sai
- [ ] E: validate + test thiết bị
