# CHƯƠNG 7 — ROUTERS, ACTIVE RETRIEVAL & AGENTIC RAG: KẾ HOẠCH CHIA ĐỢT (SÀN KHÔNG DƯỚI 22.000)

Ngày 18/12/2026 · Theo yêu cầu TB: *"Tiến hành lập kế hoạch các đợt triển khai biên tập
cần thiết cho chương 7 cho tôi, tổng số từ của chương này không được dưới 22.000 từ"*.
Khuôn kế hoạch: **v2 ch5/ch6** (`c5-rounds-plan.md` + `c6-rounds-plan.md` — đã chạy
trọn 2 chương: ch5 12/12 đợt body 21.020 từ · ch6 12/12 đợt body 20.443 từ); footer chốt
ch6 đợt 12 ghi sẵn: *"ch7 Routers (12 bài) kế tiếp cùng khuôn 12 đợt + cổng sàn, đo trước
đặt băng khoán riêng"*. Chương "Routers, Active Retrieval & Agentic RAG" (chapterId
`420a037e-a2aa-433f-832a-42148f6a4a69`, order 6 — hiển thị Chapter 7, heading §7.x),
body hiện 0 từ.

Số liệu nguyên liệu đo thực tế 18/12 (`c7-plan-measure.mjs` → `c7-plan-measure.txt`):
12 bài gốc core **24.364** / toàn bộ **31.520** — nguyên liệu **NẶNG NHẤT SÁCH** (ch5:
21.996/30.054 · ch6: 22.256/29.133); **108 lượt trích duy nhất** chưa gộp (ch5: 201 ·
ch6: 103; sau gộp ước 15–25 nguồn mới **[126]+** — sách đã dùng hết [1]–[125]); **11 hệ
chính** (12 bài — cặp semantic caching b10+b12 gộp 1 card nuôi từ 2 bài, khuôn cặp
"GNN vs PPR" ch5 §5.8) + **2 cặp bài cần quy tắc ownership riêng** (FLARE b3/b7 — card
chính vs góc so sánh; semantic caching b10/b12 — cùng chủ đề hợp nhất 1 mục): rủi ro lặp
nội bộ cao nhất sách, có **ReSearch xuyên chương 206 lượt/12 bài** (b1: 104), quy tắc
riêng mục 2.5. **2 bài trục** b7 DRAGIN-vs-FLARE 3.403 + b1 Sparse-Reading 3.330 = 27,6%
chương. Mọi con số phân bổ dưới đây là tính từ đúng các số đo đó.

---

## 1. KẾT LUẬN — 12 ĐỢT (+ ĐỢT 11b 衜 BẮT BUỘC NẾU CHẠM CỔNG SÀN)

| đợt | tên | băng đợt (từ) | body sau đợt |
|---|---|---|---|
| 1 | Rà nguyên liệu + **card nội bộ 15 ô × 11 hệ chính** + worklist gắn đích từ từng khối + ownership 2 cặp + quét cross-chapter | 0 (chưa ghi DB) | 0 |
| 2 | Biên tập hợp nhất 12 bài → body 12 mục §7.1–§7.12 viết THEO card (baseline mọi ô nguồn hỗ trợ) | 5.500–6.500 | 5.500–6.500 |
| 3 | Chốt đánh số References + Appendix — nguồn mới dồn [126]+, map MỘT lần | ±0 | 5.500–6.500 |
| 4 | Rà biên tập viên toàn văn 12 bài (~65–90 mục) + numcheck + card-check vòng 1 + **audit ownership 2 cặp** | +0–300 | 5.500–6.800 |
| 5 | **Mở rộng 1 — Cụm Routing**: §7.1 (b2) + §7.2 (b5) + §7.3 (b6) — core cụm 4.602 | +3.000–3.400 | 8.500–9.900 |
| 6 | **Mở rộng 2 — Cụm mid-chain retrieval**: §7.4 FLARE (b3) + §7.6 Search-o1 (b8) — core cụm 4.418 | +3.000–3.400 | 11.500–13.300 |
| 7 | **Mở rộng 3 — Cụm DRAGIN** (bài lớn nhất chương): §7.5 (b7) — core 3.403 | +2.500–2.800 | 14.000–16.100 |
| 8 | **Mở rộng 4 — Cụm agentic decomposition**: §7.8 Self-Ask/ReAct (b9) + §7.9 frameworks (b4) — core cụm 3.707 | +2.500–2.900 | 16.500–19.000 |
| 9 | **Mở rộng 5 — Cụm deep research**: §7.10 Sparse Reading/ReSearch (b1) — core 3.330 | +2.500–2.800 | 19.000–21.800 |
| 10 | **Mở rộng 6 — Cụm efficiency**: §7.7 adaptive depth (b11) + §7.11 semantic caching (b10+b12) — core cụm 4.904 | +3.100–3.500 | 22.100–25.300 |
| 11 | **Cổng sàn** + card-check vòng 2 + gap-scan 11 hệ + rà lặp chéo + probes: ĐO body — <22.000 → **đợt 11b 衜 bắt buộc**; 22.000–23.000 → 衜 nhẹ về đích thiết kế | +0 (hoặc 衜) | **≥ 22.000 (sàn cứng)** |
| 12 | Chốt chương: verify tổng thể, đo tỷ lệ cuối, commit, push, báo cáo TB kèm bảng đích/đạt từng mục + card 11 hệ | ±0 | 23.300–24.900 |

Khuôn y nguyên ch5/ch6: 4 đợt nền (nguyên liệu → skeleton → đánh số → rà biên tập
viên) + 6 đợt mở rộng theo cụm + cổng sàn đợt 11 + chốt đợt 12. KHÔNG đợt xuất bản thử
PDF/EPUB (giữ chỉ thị TB từ đợt 6 ch3).

---

## 2. KHOÁN MỚI ĐỐI CHIẾU SỐ LIỆU THỰC ĐO

### 2.1 Band chương trước — CHỈ CÒN GIÁ TRỊ THAM CHIẾU (đo lại 18/12)

| chương | body (từ) | bài | core (từ) | toàn bộ (từ) | giữ core | giữ toàn bộ |
|---|---|---|---|---|---|---|
| Ch0 The RAG Evolution Map | 7.184 | 5 | 8.377 | 11.975 | 85,8% | 60,0% |
| Ch1 Query Transformation | 6.357 | 7 | 11.794 | 14.875 | 53,9% | 42,7% |
| Ch2 Fusion & Rerank | 11.321 | 11 | 19.583 | 24.070 | 57,8% | 47,0% |
| Ch3 Retrieval Units | 12.346 | 10 | 22.795 | 28.323 | 54,2% | 43,6% |
| Ch4 Summary Trees & KG | 21.020 | 11 | 21.996 | 30.054 | 95,6% | 69,9% |
| Ch5 Self-Reflection | 20.443 | 9 | 22.256 | 29.133 | 91,9% | 70,2% |

Band chương khoán mới (ch4/ch5): 91,9–95,6% thước core · 69,9–70,2% thước toàn bộ —
ch7 triển khai cùng lối "triển khai gần trọn khối đặc thù"; band ch1–ch3 (42,7–57,8%)
chỉ còn tham chiếu kỹ thuật.

### 2.2 Khoán → tỷ lệ giữ nguyên liệu

| mốc | body (từ) | % core (24.364) | % toàn bộ (31.520) | tính chất |
|---|---|---|---|---|
| **Sàn khoán** | **22.000** | **90,3%** | **69,8%** | CỨNG — không được xuống dưới |
| Trần khoán (mềm) | 25.000 | 102,6% | 79,3% | mềm — vượt được |
| Đích thiết kế (băng 12 đợt) | 23.300–24.900 | 95,7–102,2% | 73,9–78,9% | sàn dư biên +1.300 |
| Phân bổ 12 mục (mục 2.3) | 23.050–24.600 | 94,6–101,0% | 73,1–78,0% | tâm ~23.800 |

Ghi chú tính khả thi: sàn 22.000 = 90,3% core là sàn CAO NHẤT sách (ch5/ch6 cùng
khoán 18.000 = 81,8% core của chương nhẹ hơn), nhưng ch4 đạt 95,6% · ch5 đạt 91,9%
cùng lối triển khai — mỗi khối nguồn 100 từ thường ra 90–120 từ body (nội dung đặc thủ
chuyển ngữ + văn kết nối của sách), nên 90,3–101% core tương ứng triển khai ~85–90%
khối đặc thù mỗi bài + ~10–15% văn kết nối — **không cần nguồn mới nào ngoài 12 bài
đã có**; độ phủ tăng chứ nguyên liệu không đổi.

### 2.3 Phân bổ đích 12 mục (căn cắt theo core từng bài — đây là đích CHIỀU SÂU từng hệ)

| mục | hệ chủ đạo (bài nuôi) | core | đích cuối (từ) | ~% core |
|---|---|---|---|---|
| §7.1 | Question-complexity routing — tiết kiệm tính toán (b2) | 1.895 | 1.800–1.900 | 95–100% |
| §7.2 | Self-Route — ngưỡng cost-quality long-context (b5) | 1.210 | 1.100–1.200 | 91–99% |
| §7.3 | StructRAG — routing cấu trúc dữ liệu (b6) | 1.497 | 1.400–1.500 | 94–100% |
| §7.4 | FLARE — selective retrieval trong multi-step (b3) | 2.391 | 2.200–2.350 | 92–98% |
| §7.5 | DRAGIN vs FLARE — dynamic knowledge needs (b7) | 3.403 | 3.100–3.300 | 91–97% |
| §7.6 | Search-o1 — pause-reason-search-resume (b8) | 2.027 | 1.900–2.000 | 94–99% |
| §7.7 | Adaptive retrieval depth — cân bằng hiệu năng (b11) | 1.900 | 1.800–1.900 | 95–100% |
| §7.8 | Self-Ask vs ReAct — phân rã suy luận (b9) | 2.150 | 2.000–2.100 | 93–98% |
| §7.9 | Agentic frameworks & subgraph strategies (b4) | 1.557 | 1.450–1.550 | 93–100% |
| §7.10 | Deep research & sparse reading — ReSearch (b1) | 3.330 | 3.050–3.250 | 92–98% |
| §7.11 | Semantic caching — ngưỡng similarity (b10+b12) | 3.004 | 2.700–2.900 | 90–97% |
| §7.12 | Chốt + transition ch8 Measuring | — | 550–650 | — |
| intro | "The One-Size-Fits-All Problem" (mở chương) | — | ~280 | — |
| | **TỔNG** | **24.364** | **23.050–24.600** | ~94,6–101% |

Cơ chế đạt độ sâu: 12 bài có ~85 heading con (b1: 11 · b2: 9 · b3: 8 · b4: 6 · b5: 6 ·
b6: 7 · b7: 8 · b8: 6 · b9: 6 · b10: 7 · b11: 6 · b12: 7 — đã loại References/
Appendix) → mỗi heading có cụm `###` tương ứng trong body **≥150–250 từ khi nguồn hỗ
trợ** (ước ~85–95 khối ### toàn chương — nhiều nhất sách), mọi con số đặc thù + trace
của bài có mặt và đã đối chiếu; các mục §7.5/§7.10 dài nhất chương vì 2 bài trục
(3.403/3.330) phải triển khai gần trọn — đúng yêu cầu "đủ cả số lượng lẫn chiều sâu".

### 2.4 Mật độ hệ + phân tầng xử lý (thước "một loạt hệ lớn nhỏ")

Đếm tên trong 12 bài: ReSearch 206 (b1: 104) · agent 183 · routing 111 (b2: 86 · b6:
23) · FLARE 79 (b3: 42 · b7: 36) · agentic 65 · confidence 59 · critic 49 · Search-o1
43 · reflection 34 · ReAct 31 · Self-Ask 31 · multi-hop 27 · multi-agent 27 · adaptive
retrieval 26 · dynamic retrieval 21 · uncertainty 19 · Self-Route 19 · autonomous 16 ·
retrieval decision 12 · router 12 · probing 5 · active retrieval 2 · iterative
retrieval 1.

| tầng | hệ | mức xử lý ở ch7 |
|---|---|---|
| **Card chính (11 hệ)** | Question-Complexity Router · Self-Route · StructRAG · FLARE · DRAGIN · Search-o1 · Adaptive-Retrieval-Depth · Self-Ask-vs-ReAct (card cặp, khuôn "GNN vs PPR" ch5) · Agentic-Retrieval-Frameworks (b4) · ReSearch/Sparse-Reading (b1) · Semantic-Caching (b10+b12) | mục § riêng + card 15 ô (system-cards-checklist.md) mức **3** hoặc ô N hợp lệ; đích từ theo bảng 2.3 |
| **Tầng đoạn (hệ phụ có nguồn trong 12 bài)** | IRCoT (baseline retrieve-at-every-step, b3) · subgraph retrieval strategies (b4) · single-agent vs multi-agent orchestration (b1) · threshold determinants (b5) · pause-reason-resume pattern (b8) · budget-controlled retrieval (b3) · similarity-threshold optimization (b10/b12) · query-matching precision (b12) | mức tối đa nguồn cho phép theo checklist: 1–5 câu đến 1 đoạn cơ chế đầy đủ, nằm đúng mục chủ đề (IRCoT §7.4 · subgraph §7.9 · orchestration §7.10 · determinants §7.2 · pause-resume §7.6 · budget §7.4 · threshold §7.11) |
| **Tầng tham chiếu cross-chapter (không lặp chương khác)** | FLARE · DRAGIN · Search-o1 · Self-Ask · ReAct · Self-Route · StructRAG · bất kỳ hệ ch7 nào đã được nhắc ở ch0–ch6 (đợt 1 quét body 6 chương xác định mức) | giữ nguyên tham chiếu ngắn hiện có; card chính nằm ch7; đợt 11 rà lặp chéo |

### 2.5 Ownership 2 cặp + ReSearch xuyên chương (rủi ro lặp riêng ch7)

1. **Cặp FLARE (b3 ↔ b7)**: b3 sở hữu FLARE **card chính** (baseline IRCoT
   retrieve-at-every-step, cơ chế giảm chi phí, vòng бюджет control) triển khai tại
   §7.4; b7 sở hữu DRAGIN card chính + **mọi mảng so sánh DRAGIN vs FLARE** tại §7.5;
   token-level confidence của FLARE triển khai sâu đúng 1 lần theo nguyên liệu b7 tại
   §7.5 (góc so sánh), §7.4 chỉ tham chiếu ngắn; số liệu cost FLARE (nguyên liệu b3) ở
   §7.4 không lặp lại §7.5. Đợt 1 chốt ownership từng heading con 2 bài → worklist ghi
   rõ từng mảng về mục nhà (khuôn b2/b9 ch6: chi phí LỚP §6.3 vs THỨ TỰ §6.4).
2. **Cặp semantic caching (b10 ↔ b12)**: cùng chủ đề — hợp nhất **1 mục §7.11** nuôi
   từ 2 bài; b10 sở hữu phần định lượng (similarity thresholds, computational savings,
   quantifying efficiency gains), b12 sở hữu cơ chế matching + precision trade-offs +
   implementation challenges; 0 shingle giữa 2 phần. Đợt 1 chốt ownership từng
   heading → worklist.
3. **ReSearch xuyên chương (206 lượt/12 bài)**: card chính đặt §7.10 (b1 nuôi — 104
   lượt tập trung); mọi lần nhắc ở §7.1–§7.9/§7.11 tham chiếu ngắn không lặp cơ chế;
   đợt 4 audit + đợt 11 rà shingle chéo nội chương (khuôn TriRAG Phase 7 — attribution
   về card chính 1 lần).

---

## 3. VÌ SAO 12 ĐỢT — 4 LUẬN ĐIỂM

1. **Định lượng buộc 6 đợt mở rộng.** Sàn 22.000 = 90,3% core → khối mở rộng đợt 5–10
   **+16.600–19.200** (băng 6 đợt mở rộng cộng dồn; đợt 4 rà biên tập viên chỉ +0–300
   tính riêng) trên nền skeleton 5.500–6.500 → rơi tâm băng thì body đạt đích thiết kế
   23.300–24.900. Công suất 1 đợt đã kiểm chứng: trần an toàn **≤3.500/đợt** (ch5 6 đợt
   mở rộng +2.231→+2.932 · ch6 +1.607→+3.357; ch3 từng +4.110 nhưng tái diễn sự cố
   rollback). 16.600 / 3.500 = 4,7 → tối thiểu 5; chốt **6 đợt** (+2.500 đến +3.500,
   trung bình ~2.750–3.200) để mỗi cụm chất liệu gói trọn 1 phiên, có biên thở cho
   verify + đánh số + commit, không đè 2 bài trục (b7 3.403 + b1 3.330 = 6.733 core)
   vào cùng đợt (rủi ro "quá tải ngữ cảnh dẫn thiếu sót" — bài học Phase 0).
2. **6 cụm tách theo cặp/bài trục tự nhiên, không đè chất liệu:** (1) b2+b5+b6 — 3 bài
   routing trục "route theo câu hỏi/chi phí/cấu trúc" (tiền lệ ch5 đợt 7: 3 bài 1 đợt
   +2.928 PASS); (2) b3+b8 — 2 bài "retrieval giữa chừng reasoning" (FLARE
   retrieve-after-reasoning + Search-o1 pause-resume) đúng tính chất cặp; (3) b7 — bài
   LỚN NHẤT chương 3.403 đợt riêng (khuôn Silent Cascade ch5 3.731 đợt riêng); (4) b9+b4
   — trục agentic decomposition + frameworks; (5) b1 — bài trục 3.330 (deep research
   sparse reading) đợt riêng; (6) b11 + b10+b12 — trục efficiency (adaptive depth +
   caching pair). Tổng 6 cụm = đúng 24.364 core, không bài nào bị xẻ giữa; 2 cặp
   ownership tách đúng (card chính FLARE cụm 2 · góc so sánh DRAGIN cụm 3 — worklist
   đợt 1 gán mảng về mục nhà nên 2 cụm không viết lặp nhau).
3. **Chuẩn card 15 điểm giữ khuôn v2 ch5/ch6:** card nội bộ TRƯỚC khi viết body (đợt 1
   — quy trình chương 5+, cards-program-plan mục 7); viết theo card ngay vòng đầu
   (đợt 2); mở rộng theo ô F của từng cụm (đợt 5–10); gap-scan + card-check vòng 2 +
   cổng sàn (đợt 11). Không phát minh quy trình mới — mọi bước theo khuôn đã chạy
   (Phase 0 · c4 đợt 4-6 · Phase 7 · 7H · ch5 12 đợt · ch6 12 đợt).
4. **Cổng sàn là điểm kiểm soát buộc phải giữ:** sàn 22.000 cứng là CAO NHẤT sách — đợt
   11 đo body trước khi chốt; thiếu là 衜 (đợt 11b, 1 phiên riêng từ worklist dự trữ)
   chứ không để hụt sàn rồi giải trình (khác biệt quản trị so ch1–4; sàn ch7 cao nên
   băng đợt đặt dày hơn ch5/ch6 cùng vị trí).

**Phương án đã cân nhắc và loại:**
- *10–11 đợt (mở rộng 4–5 đợt ~+3.300–4.200/đợt):* buộc ghép 2 bài trục (b7+b1 =
  6.733 core/phiên) hoặc vượt trần 3.500 lên ~4.200 — đúng rủi ro rollback ch3 và
  cảnh báo quá tải Phase 0.
- *14+ đợt (mở rộng 8 đợt ~+2.100):* mỗi đợt lép, chi phí verify + commit + báo cáo
  tăng không tương xứng — ch5 v1 từng loại phương án 11 đợt vì lý do này; ch7 khối
  việc tăng (12 bài nhiều nhất sách) nhưng 6 cụm vẫn đày phiên (trung bình +2.750–
  3.300 ≈ bằng đợt mở rộng ch5/ch6), số đợt giữ 12 vì cụm gói trọn, không phải cắt
  nhỏ cho có.
- *Nâng skeleton đợt 2 lên 7.500–8.500 để bớt đợt mở rộng:* 5.500–6.500 là trần ổn
  định của 1 phiên viết mới + verify (ch5 6.375 · ch6 6.490); cố viết dày hơn vòng
  đầu đúng lối "viết mỏi rồi vá" mà khuôn ch5/ch6 đang bỏ đi.

---

## 4. CẤU TRÚC 12 MỤC (giữ chuẩn giọng heading sách)

Mở "The One-Size-Fits-All Problem" (một pipeline không fit mọi query — routing là
lời đầu tiên cho vấn đề này), khép §7.12 transition ch8 Measuring RAG (đo đạc là
việc kế tiếp sau khi biết route/active/agentic — khớp hứa §6.10 ch6 "routers/active/
agentic" và Intervention Map ch0 §1.8); thứ tự theo đúng tên chương: **Routers**
(§7.1–§7.3: route theo độ phức tạp câu hỏi → theo ngưỡng chi phí → theo cấu trúc dữ
liệu) → **Active Retrieval** (§7.4–§7.7: FLARE retrieve-after-reasoning → DRAGIN
dynamic needs → Search-o1 mid-chain → adaptive depth) → **Agentic RAG** (§7.8–§7.10:
phân rã suy luận Self-Ask/ReAct → agentic frameworks & subgraph → deep research &
sparse reading) → **lớp hiệu năng nền tảng** (§7.11 semantic caching phục vụ cả 3 trục
trên) → chốt mở sang đo lường. Bảng bài→mục, heading đề xuất và đích từ từng mục: xem
bảng 2.3 (heading cụ thể chốt khi viết skeleton đợt 2 theo giọng sách đã định hình).

---

## 5. CHI TIẾT 12 ĐỢT

### ĐỢT 1 — Rà nguyên liệu + card nội bộ + worklist + ownership (khuôn Phase 0 thu nhỏ)
- Đọc đủ 12 bài gốc (core 24.364 — dump `c7-r0-dump.mjs` khuôn c6-r0-dump.mjs, backup
  trước mọi ghi DB).
- Lập **card nội bộ 15 ô × 11 hệ chính** (khuôn cards-internal.md, quy ước F/K/P/N/X):
  Question-Complexity Router · Self-Route · StructRAG · FLARE · DRAGIN · Search-o1 ·
  Adaptive-Retrieval-Depth · Self-Ask-vs-ReAct · Agentic-Retrieval-Frameworks ·
  ReSearch/Sparse-Reading · Semantic-Caching. Mỗi ô: trích nguyên văn + vị trí bài,
  hoặc "nguồn không hỗ trợ" (không bịa).
- Hệ phụ tầng đoạn (mục 2.4): IRCoT · subgraph strategies · single-vs-multi-agent ·
  threshold determinants · pause-resume pattern · budget control · similarity-
  threshold optimization — ghi mức tối đa nguồn.
- **Quy tắc ownership mục 2.5**: cặp FLARE b3/b7 + cặp caching b10/b12 + ReSearch xuyên
  — chốt từng heading con về mục nhà, ghi vào card + worklist.
- **Quét cross-chapter**: grep body 6 chương đã biên tập cho 11 hệ chính — hệ nào đã có
  tên ở ch0–ch6 thì ghi mức hiện tại + quyết định "card chính ch7, chỗ cũ tham chiếu
  ngắn" (khuôn GraphRAG ch0-brief ch5).
- Sinh worklist `c7-r0-worklist.md` khuôn c6-r0-worklist.md nhưng **gắn đích từ từng
  khối** (mỗi heading con 12 bài → cụm ### đích + ước từ, tổng khớp bảng 2.3), tách
  sẵn 6 cụm cho đợt 5–10; chừa mục "dự trữ 衜" cho đợt 11b (khối đặc thù nguồn còn dư
  sau khi phân bổ — ưu tiên con số/bảng/trace chưa dùng).
- Sản phẩm: cards-internal phần ch7 + worklist. KHÔNG đụng DB body.

### ĐỢT 2 — Biên tập hợp nhất 12 bài → body 12 mục (khuôn ch5/ch6 đợt 2)
- Viết §7.1–§7.12 **theo card**: mọi ô nguồn hỗ trợ có baseline ≥1 câu đúng mức ngay
  vòng đầu; hệ phụ tầng đoạn đạt mức câu cơ chế; 12 mục liền mạch + intro ~280 từ.
- Đích 5.500–6.500 từ. 100% trích từ nguyên liệu 12 bài + tái dùng [1]–[125] khi trùng;
  nguồn mới đánh số tạm `{{ch7-n}}` — chưa chạm [126]+.
- Ghi DB: `c7-r1-finalize.mjs` guard idempotent + backup + rollback (khuôn c6-r1).
  Văn phong mục 6 cards-program-plan; English toàn văn; 0 ký tự Việt/CJK.

### ĐỢT 3 — Chốt đánh số [126]+ map MỘT lần (khuôn ch6 đợt 3 · c3-r5-finalize)
- Gộp trùng 108 lượt trích → 15–25 nguồn mới → đánh [126]+ liên tục, đồng bộ References
  + Appendix + body trong MỘT lần ghi. Verify: đánh số liên tục toàn sách, 0 trích treo,
  chú giải khớp.

### ĐỢT 4 — Rà biên tập viên toàn văn (khuôn ch6 đợt 4)
- Đối chiếu body HOÀN TẤT với TỪNG bài trong 12 bài — chuẩn đối chiếu là **đích bảng
  2.3**; dự kiến ~65–90 mục.
- Rà mọi con số (khuôn c3-r4-numcheck); card-check vòng 1: ô F nào thiếu → ghi worklist
  đúng cụm mở rộng; **audit ownership 2 cặp** (FLARE/caching không lặp mảng) + ReSearch
  xuyên; soát transition ch6→ch7 (§6.10 đã hứa) và §7.12→ch8.

### ĐỢT 5 — Mở rộng 1: cụm Routing (§7.1 + §7.2 + §7.3 · core 4.602)
- b2 → §7.1: question complexity routing, routing error propagation, factors routing
  efficiency, application-specific performance, unresolved challenges — đủ 9 heading
  gốc. b5 → §7.2: cost-quality dilemma long-context, cơ chế self-route, threshold
  determinants, controversies. b6 → §7.3: hạn chế flat retrieval, structural routing
  mechanisms, learning từ data, comparative performance, debates.
- Đích +3.000–3.400 (3 mục — tiền lệ ch5 đợt 7).

### ĐỢT 6 — Mở rộng 2: cụm mid-chain retrieval (§7.4 + §7.6 · core 4.418)
- b3 → §7.4: FLARE retrieve-after-reasoning vs IRCoT baseline (tầng đoạn), cơ chế giảm
  chi phí, multi-step quality, budget control loop. b8 → §7.6: kiến trúc Search-o1,
  pause-reason-search-resume mid-chain, so sánh traditional RAG, evidence genuine
  reasoning, controversies.
- Đích +3.000–3.400. Ownership: chỉ mảng card chính FLARE (b3), không đụng mảng so
  sánh của b7.

### ĐỢT 7 — Mở rộng 3: cụm DRAGIN (§7.5 · core 3.403 — bài lớn nhất chương)
- b7 → §7.5: DRAGIN self-reflection dynamic knowledge needs, FLARE token-level
  confidence (góc so sánh — đúng ownership), comparative analysis DRAGIN vs FLARE,
  computational trade-offs, implementation, future directions — đủ 8 heading gốc.
- Đích +2.500–2.800 (bài trục đợt riêng — khuôn Silent Cascade ch5).

### ĐỢT 8 — Mở rộng 4: cụm agentic decomposition (§7.8 + §7.9 · core 3.707)
- b9 → §7.8: mechanistic differences Self-Ask vs ReAct, vulnerability to misdirection,
  comparative analysis, controversies/debates. b4 → §7.9: hạn chế traditional
  retrieval, agentic retrieval frameworks, subgraph strategies, synergistic advantages,
  applications.
- Đích +2.500–2.900.

### ĐỢT 9 — Mở rộng 5: cụm deep research (§7.10 · core 3.330)
- b1 → §7.10: research-read-synthesis cycle, retrieval phase bottleneck, sparse
  reading mechanism, knowledge-guided retrieval, planning & reasoning integration,
  single-agent vs multi-agent, budget-constrained evaluation, future — đủ 11 heading
  gốc. ReSearch card chính + các lần nhắc chương về đây tham chiếu.
- Đích +2.500–2.800 (bài trục đợt riêng).

### ĐỢT 10 — Mở rộng 6: cụm efficiency (§7.7 + §7.11 · core 4.904)
- b11 → §7.7: challenge fixed depth, adaptive depth mechanisms, measuring question
  complexity, controversies. b10+b12 → §7.11 (hợp nhất theo ownership): semantic
  caching mechanisms, quantifying savings (b10), similarity thresholds optimization +
  precision trade-offs + implementation challenges (b12).
- Đích +3.100–3.500. **Sau đợt này body kỳ vọng ≥ 23.000** (tâm băng thiết kế; sàn
  22.000 vẫn được cổng đợt 11 bảo hộ).

### ĐỢT 11 — CỔNG SÀN + card-check vòng 2 + rà lặp chéo + probes (khuôn ch5/ch6 đợt 11)
- **Cổng sàn:** đo body — <22.000 → **đợt 11b 衜 bắt buộc** (1 phiên riêng, chèn khối
  dự trữ worklist theo đúng quy trình guard + verify, đích đưa về ≥22.500); 22.000–
  23.000 → 衜 nhẹ về đích thiết kế. Không đóng chương khi dưới sàn — ràng buộc tuyệt đối.
- Gap-scan 11 hệ (±700 + cấp mục §): mức 3 hoặc N hợp lệ, không hệ tụt sau giãn.
- Rà lặp chéo ch0–ch5 + nội chương (shingle 10-từ; cặp FLARE/caching + ReSearch là
  3 điểm rà bắt buộc; hệ đã có ở chương cũ giữ tham chiếu ngắn).
- Probes chống tụt: mọi mảnh đợt 2–10 còn đúng 1 lần. Vá lặp nếu có (guard + backup +
  rollback, khuôn c6-r10-patch).

### ĐỢT 12 — Chốt chương
- Verify tổng thể khuôn chốt 8 bước (refs liên tục [1]–[126+] · 0 trích treo · chú giải
  khớp · render marked sạch · 0 ký tự Việt/CJK · 12 mục nguyên vẹn · số từ cuối ·
  preface/thương hiệu không đụng — khuôn c6-r12-final-verify.mjs).
- Đo tỷ lệ cuối: % core/toàn bộ, đối chiếu bảng đích 2.3 từng mục (đạt/hụt/vượt), giải
  trình theo khoán — sàn đạt ở mức nào, trần vượt bao nhiêu.
- KHÔNG xuất bản thử PDF/EPUB. Commit tư liệu toàn chương + push origin + xác minh
  GitHub API + báo cáo TB kèm bảng card 11 hệ trước/sau + bảng đích/đạt 12 mục.

---

## 6. ĐẢM BẢO "ĐỦ 15 CARD MỌI HỆ LỚN NHỎ" (chuẩn system-cards-checklist.md)

1. **Lập trước** (đợt 1): card 15 ô × 11 hệ chính; ô thiếu nguồn ghi "nguồn không hỗ
   trợ" — verify sau không đòi (bài học LazyGraphRAG Phase 0).
2. **Viết theo card** (đợt 2): mọi ô nguồn hỗ trợ có baseline ngay vòng đầu.
3. **Mở rộng theo ô** (đợt 5–10): mỗi cụm triển khai trọn các ô F của các hệ trong cụm
   đến đích bảng 2.3; 2 bài trục (b7/b1) có đợt riêng.
4. **Hệ nhỏ — tầng đoạn đúng mức tối đa nguồn** (IRCoT · subgraph · orchestration ·
   threshold determinants · pause-resume · budget control · similarity optimization):
   theo checklist "hệ phụ ít nhất đủ các mục nguồn còn hỗ trợ" — không bịa, không điểm
   danh suông.
5. **Kiểm 3 lớp:** card-check vòng 1 + audit ownership (đợt 4) → mở rộng đối chiếu
   worklist (đợt 5–10) → gap-scan + card-check vòng 2 + cổng sàn (đợt 11).
6. **Cross-chapter không lặp, không đụng đánh số:** mỗi mảng card viết đúng 1 lần ở
   ch7; [1]–[125] tái dùng 100%; nguồn mới chỉ [126]+ một lần (đợt 3).

---

## 7. NGUYÊN TẮC CHỐT (theo chỉ thị TB ch3–ch6 + khoán mới)

1. **Khoán quản độ dài ch7:** sàn 22.000 cứng (cổng đợt 11), trần 25.000 mềm (vượt
   được); băng từng đợt là ước vận hành — điểm rơi cuối do nội dung quyết định NHƯNG
   không được xuống dưới sàn. Sàn ch7 cao nhất sách (ch5/ch6: 18.000) — băng đợt mở
   rộng đặt dày hơn bù.
2. Chiều sâu là trọng tâm: mọi heading con bài gốc có cụm ### tương ứng khi nguồn hỗ
   trợ; mọi con số đặc thù có mặt và đã đối chiếu; không điểm danh 1 câu cho hệ chính.
3. Không nhồi nguồn ngoài phạm vi; không bịa ô card thiếu nguồn (ghi N hợp lệ).
4. Mỗi đợt độc lập trọn 1 phiên (dump → draft → finalize guard idempotent → verify →
   key-map → commit → push → báo cáo TB trước khi sang đợt kế) — không gộp đợt.
5. Script ghi DB đều có guard idempotent + backup + rollback (khuôn c6-r1/c6-r5); tư
   liệu + key-map ghi đợt + ngày (`c7-key-map.md` khuôn c6-key-map.md).
6. Mỗi đợt mở rộng đo body ngay trong verify và báo cáo số đạt/băng — phát hiện trượt
   sớm, không dồn về cuối.
7. **Ownership 3 điểm lặp đặc thù ch7** (cặp FLARE b3/b7 · cặp caching b10/b12 ·
   ReSearch xuyên chương): audit đợt 4 + rà shingle đợt 11 — 0 lặp nguyên văn nội
   bộ, attribution về card chính đúng 1 lần.

---

## 8. CHECKLIST THEO DÕI

- [x] Đợt 1 — rà nguyên liệu + card 11 hệ + worklist gắn đích từ + ownership 2 cặp +
      quét cross-chapter (chưa ghi DB)
- [x] Đợt 2 — body 12 mục theo card, 5.500–6.500
- [x] Đợt 3 — dồn [126]+ một lần, verify đánh số
- [x] Đợt 4 — rà biên tập viên + numcheck + card-check vòng 1 + audit ownership
- [x] Đợt 5 — mở rộng 1: cụm Routing +3.000–3.400 (thực hiện 20 khối: +3.134 · §7.1 1.833 ·
      §7.2 1.120 · §7.3 1.418 · body 9.558 · verify 112 PASS/0 FAIL)
- [x] Đợt 6 — mở rộng 2: cụm mid-chain FLARE + Search-o1 +3.000–3.400 (thực hiện 13 khối: +3.262 ·
      §7.4 2.318 · §7.6 1.951 · body 12.820 · verify 128 PASS/0 FAIL)
- [x] Đợt 7 — mở rộng 3: cụm DRAGIN (bài lớn nhất) +2.500–2.800 (thực hiện 6 khối D1.1–D1.6: +2.524 ·
      §7.5 3.284 · body 15.344 · verify 120 PASS / 0 FAIL)
- [x] Đợt 8 — mở rộng 4: cụm agentic decomposition +2.500–2.900 (thực hiện 10 khối G1.1–G1.5/H1.1–H1.5: +2.708 ·
      §7.8 2.056 · §7.9 1.537 · body 18.052 · verify 138 PASS/0 FAIL · numcheck 6/6 + probe 4/4)
- [x] Đợt 9 — mở rộng 5: cụm deep research sparse reading +2.500–2.800 (thực hiện 10 khối I1.1–I1.10: +2.373 ·
      §7.10 3.139 · body 20.425 · verify 137 PASS / 0 FAIL · restriction 402 egress lần 1 — ghi qua SQL-mgmt API)
- [x] Đợt 10 — mở rộng 6: cụm efficiency depth + caching + chốt +3.100–3.500 (thực hiện 19 khối F1.1–F1.5 +
      J1.1–J1.6 + J2.1–J2.6 + L1/L2: +3.714 · §7.7 1.843 · §7.11 2.796 · §7.12 570 · body 24.139 —
      VƯỢT SÀN 22.000 · verify 153 PASS / 0 FAIL · splice 2 vùng · restriction 402 egress lần 2 — SQL-mgmt API)
- [x] Đợt 11 — cổng sàn 24.139 PASS (VƯỢT SÀN 22.000 +2.139 — không cần 11b 衜: CHỈ CHỐT CHỨC
      NĂNG, khoán dự trữ GIỮ NGUYÊN) + card-check v2 154 PASS / 0 FAIL (0 hệ tụt sau giãn) +
      gap-scan 11 hệ sạch/adjudicated (131/131 ô F mức 3: 107 dấu vết trực tiếp + 24 soi tay câu
      thân thể · 34/34 ô N hợp lệ: 23 sạch + 11 artifact không bịa) + rà lặp chéo 0 lặp vá
      (cross ch0–ch5: 0 lặp thật + 1 refrain motif handoff hợp lệ · nội chương 13 phần 0 ·
      self-scan 0 · 3 ownership PASS · 7 cờ watchlist PASS · skeleton đợt-2 207/207 câu) +
      verify 173 PASS / 0 FAIL · dump 1 lần 785KB — mọi scan đọc dump cục bộ · SQL-mgmt API · 0 vá
- [x] Đợt 12 — chốt chương: verify khuôn chốt 8 bước + tỷ lệ cuối + commit + push + báo cáo TB
      bảng card 11 hệ + bảng đích/đạt 12 mục (thực hiện 20/12 · 115 PASS / 0 FAIL: 8 bước 43
      PASS — refs 143 liên tục + 0 treo + 143 chú giải khớp + render sạch + 0 Việt/CJK + 12 mục
      nguyên tên + 24.139/12 mục từng con + preface 929/thương hiệu sạch + chuyển tiếp ch0→ch6→
      ch7→ch8; khóa hồi quy đợt 11 66 PASS — card-check 154/154 + skeleton 207+48+19 + claims +
      numcheck + name-drop 0/33 + 衜 4 + first-appearance + pools 965/53 + 3 ownership + 7 cờ +
      shingle 0 thật/1 refrain + drift 10/10 + snapshot cross-check; tỷ lệ cuối 24.139 = 99,1%
      core / 76,6% toàn bộ · sàn +2.139 · đích thiết kế ĐẠT · trần không vượt · đích/đạt 12/12
      ĐẠT 0 hụt 0 vượt; đọc dump cục bộ + drift probe ~1KB — egress gần 0; KHÔNG xuất bản thử
      PDF/EPUB; tư liệu c7-r12-final-verify.mjs + verify-output + report)

*Tiếp theo: ~~TB duyệt — ch8 Measuring (6 bài) đo trước đặt băng khoán riêng~~ →
**ĐÃ THỰC HIỆN 20/12** theo chỉ thị TB: *"Mỗi chương có cấu trúc số lượng bài khác
nhau, số từ khác nhau nên số đợt cần triển khai chương có thể sẽ nên khác nhau.
Chương 8 chỉ cần không dưới 11.000 từ là được"* — đo 0-egress xong (core 13.267 /
toàn bộ 17.365 / 61 trích chưa gộp) + kế hoạch `c8-rounds-plan.md` **9 ĐỢT CO GIÃN**
(4 nền + 3 mở rộng + cổng sàn 11.000 + chốt) chờ TB duyệt; ch9 Security (3 bài) đo
trước khoán riêng sau khi ch8 chốt. ~~Khuôn 12 đợt + cổng sàn là mặc định~~ — BỎ
theo chỉ thị TB 20/12: số đợt co giãn theo cấu trúc từng chương, cổng sàn giữ.*
