# CHƯƠNG 6 — SELF-REFLECTION & RETRIEVAL ERROR CORRECTION: KẾ HOẠCH CHIA ĐỢT (KHOÁN 18.000–21.000)

Ngày 16/12/2026 · Theo yêu cầu TB: *"Chương 6 có 9 bài, số từ tôi muốn là 18.000–21.000;
trước tiên tiến hành chia đợt để có thể triển khai toàn bộ nội dung với số lượng và
chất lượng hoàn chỉnh"*. Khuôn kế hoạch: **v2 ch5** (`c5-rounds-plan.md` — đã chạy trọn
12/12 đợt, body 21.020 từ, sàn vượt +3.020); footer chốt đợt 12 ch5 ghi sẵn: *"ch6
Self-Reflection (9 bài) kế tiếp cùng khuôn 12 đợt + cổng sàn, đo trước đặt băng khoán
riêng"*. Chương "Self-Reflection & Retrieval Error Correction" (chapterId
`996c7448-a809-4365-b4aa-c0bce340a06a`, order 5 — hiển thị Chapter 6, heading §6.x),
body hiện 0 từ.

Số liệu nguyên liệu đo thực tế 16/12 (`c6-plan-measure.mjs` → `c6-plan-measure.txt`):
9 bài gốc core **22.256** / toàn bộ **29.133** — cỡ nguyên liệu ch5 (21.996/30.054),
hơi nặng hơn về core; **103 lượt trích duy nhất** chưa gộp (sau gộp ước 20–30 nguồn mới
[109]+ — ch5 đã dùng hết [1]–[108]); **9 hệ chính** (mỗi bài 1 card — ít bài hơn ch5
nhưng 3 bài trục cỡ lớn 3.999 · 3.538 · 3.157 = 48% chương) + **1 cặp bài cùng taxonomy
lỗi (b2+b9 — 4.840 core)**: rủi ro lặp nội bộ cao nhất sách, có quy tắc riêng mục 2.5.
Mọi con số phân bổ dưới đây là tính từ đúng các số đo đó.

---

## 1. KẾT LUẬN — 12 ĐỢT (+ ĐỢT 11b BẮT BUỘC NẾU CHẠM CỔNG SÀN)

| đợt | tên | băng đợt (từ) | body sau đợt |
|---|---|---|---|
| 1 | Rà nguyên liệu + **card nội bộ 15 ô × 9 hệ chính** + worklist gắn đích từ từng khối + ownership cặp b2/b9 | 0 (chưa ghi DB) | 0 |
| 2 | Biên tập hợp nhất 9 bài → body 10 mục §6.1–§6.10 viết THEO card (baseline mọi ô nguồn hỗ trợ) | 5.500–6.500 | 5.500–6.500 |
| 3 | Chốt đánh số References + Appendix — nguồn mới dồn [109]+, map MỘT lần | ±0 | 5.500–6.500 |
| 4 | Rà biên tập viên toàn văn 9 bài (~50–75 mục) + numcheck + card-check vòng 1 + rà ownership b2/b9 | +0–300 | 5.500–6.800 |
| 5 | **Mở rộng 1 — cụm A Reflection Tokens**: §6.1 (bài 1) — core 3.999, mục dài nhất chương | +2.700–3.000 | 8.200–9.800 |
| 6 | **Mở rộng 2 — cụm B vòng lặp sửa lỗi**: §6.2 CRAG (bài 5) + §6.5 Speculative RAG (bài 6) — core cụm 3.184 | +1.600–2.000 | 9.800–11.800 |
| 7 | **Mở rộng 3 — cụm C cặp taxonomy lỗi**: §6.3 Error Mitigation (bài 2) + §6.4 Optimal Sequence (bài 9) — core cụm 4.840 | +2.800–3.300 | 12.600–15.100 |
| 8 | **Mở rộng 4 — cụm D Calibration + Abstention**: §6.6 (bài 7) — core 3.538, trục thứ nhì, đợt riêng | +2.400–2.700 | 15.000–17.800 |
| 9 | **Mở rộng 5 — cụm E phòng ngừa hai tầng**: §6.7 Rerank giảm ảo giác (bài 8) + §6.8 RAFT (bài 4) — core cụm 4.060 | +2.200–2.600 | 17.200–20.400 |
| 10 | **Mở rộng 6 — cụm F TruthfulRAG + chốt chương**: §6.9 (bài 3) + §6.10 — core cụm 2.635 | +1.700–2.100 | 18.900–22.500 |
| 11 | **Cổng sàn** + card-check vòng 2 + gap-scan 9 hệ + rà lặp chéo (kể cả NỘI chương) + probes: ĐO body — <18.000 → **đợt 11b 补 bắt buộc**; 18.000–18.900 → 衜 nhẹ về đích thiết kế | +0 (hoặc 补) | **≥ 18.000 (sàn cứng)** |
| 12 | Chốt chương: verify tổng thể, đo tỷ lệ cuối, commit, push, báo cáo TB kèm bảng đích/đạt từng mục + card 9 hệ | ±0 | 18.900–22.500+ |

So ch5: giữ nguyên khung quy trình đã chứng minh (card trước khi viết body · map-một-
lần · rà biên tập viên · mở rộng theo cụm · gap-scan · cổng sàn · chốt). Khác biệt theo
nguyên liệu riêng của ch6: **(a)** 9 bài → **10 mục** (9 hệ + chốt) thay vì 12 mục;
**(b)** 6 cụm mở rộng tách theo cặp bài ch6 — cụm A là bài lớn nhất từng mở rộng trong
1 đợt của cả sách (3.999 core; ch5 lớn nhất Silent Cascade 3.731 → +2.932 đạt) nhưng
vẫn nằm trong trần 3.500 với biên; **(c)** thêm **quy tắc ownership cho cặp b2+b9**
(mục 2.5) và đợt 11 rà shingle NỘI chương — 2 lớp chống lặp riêng của cặp taxonomy.
KHÔNG đợt xuất bản thử PDF/EPUB (giữ chỉ thị TB từ đợt 6 ch3).

---

## 2. KHOÁN ĐỐI CHIẾU SỐ LIỆU THỰC ĐO

### 2.1 Band 5 chương đã biên tập — CHỈ CÒN GIÁ TRỊ THAM CHIẾU (đo lại 16/12)

| chương | body (từ) | bài | core (từ) | toàn bộ (từ) | giữ core | giữ toàn bộ |
|---|---|---|---|---|---|---|
| Ch0 The RAG Evolution Map | 7.184 | 5 | 8.377 | 11.975 | 85,8% | 60,0% |
| Ch1 Query Transformation | 6.357 | 7 | 11.794 | 14.875 | 53,9% | 42,7% |
| Ch2 Fusion & Rerank | 11.321 | 11 | 19.583 | 24.070 | 57,8% | 47,0% |
| Ch3 Retrieval Units | 12.346 | 10 | 22.795 | 28.323 | 54,2% | 43,6% |
| Ch5 Summary Trees & KG | 21.020 | 11 | 21.996 | 30.054 | 95,6% | 69,9% |

Band 4 chương ch1–ch3: 42,7–47,0% thước toàn bộ · 53,9–57,8% thước core — mô hình
"chưng cất". Khoán 18.000–21.000 đi lối ch5: **triển khai gần trọn khối đặc thù 9 bài**
thay vì chưng cất. Band giữ ở đây chỉ để biết ch6 vượt bao nhiêu và giải trình cuối chương.

### 2.2 Khoán → tỷ lệ giữ nguyên liệu

| mốc | body (từ) | % core (22.256) | % toàn bộ (29.133) | tính chất |
|---|---|---|---|---|
| **Sàn khoán** | **18.000** | **80,9%** | **61,8%** | CỨNG — không được xuống dưới |
| Trần khoán | 21.000 | 94,4% | 72,1% | mềm — vượt được |
| Đích thiết kế (băng 12 đợt) | 19.450–21.350 | 87–96% | 67–73% | sàn dư biên +1.450 |
| Phân bổ 10 mục (mục 2.3) | 19.450–21.350 | 87–96% | tâm ~20.400 | tâm ~70% toàn bộ |

Ghi chú tính khả thi (khớp thực nghiệm ch5): body > 80% core là bình thường ở mức triển
khai trọn — văn body gồm nội dung đặc thù chuyển ngữ + văn kết nối của sách (mở mục,
so sánh chéo hệ, transition Intervention Map); mức 81–94% core tương ứng triển khai
~75–85% khối đặc thù mỗi bài + ~10–15% văn kết nối — **không cần nguồn mới nào ngoài
9 bài đã có**; độ phủ tăng chứ nguyên liệu không đổi.

### 2.3 Phân bổ đích 10 mục (căn cắt theo core từng bài — đích CHIỀU SÂU từng hệ)

| mục | hệ chủ đạo (bài nuôi) | core | đích cuối (từ) | ~% core |
|---|---|---|---|---|
| §6.1 | Reflection tokens — tự đánh giá thay kiểm chứng ngoài (bài 1) | 3.999 | 3.400–3.600 | 85–90% |
| §6.2 | CRAG — vòng tự sửa rewrite + web search (bài 5) | 1.832 | 1.550–1.750 | 85–96% |
| §6.3 | Bản đồ 3 loại lỗi truy xuất + chi phí từng lớp (bài 2) | 3.157 | 2.700–2.900 | 86–92% |
| §6.4 | Trình tự tối ưu can thiệp + biến thể domain (bài 9) | 1.683 | 1.450–1.650 | 86–98% |
| §6.5 | Speculative RAG — kinh tế vòng lặp + điểm dừng (bài 6) | 1.352 | 1.150–1.350 | 85–100% |
| §6.6 | Hiệu chuẩn độ tin cậy + abstention (bài 7) | 3.538 | 3.000–3.200 | 85–90% |
| §6.7 | Rerank hybrid search giảm ảo giác — góc ch6 (bài 8) | 2.631 | 2.200–2.400 | 84–91% |
| §6.8 | RAFT — huấn luyện chịu nhiễu distractor (bài 4) | 1.429 | 1.250–1.400 | 88–98% |
| §6.9 | TruthfulRAG — xung đột cross-modality (bài 3) | 2.635 | 2.250–2.450 | 85–93% |
| §6.10 | Chốt + transition ch7 | — | 500–650 | — |
| | **TỔNG** | **22.256** | **19.450–21.350** | **87–96%** |

Cơ chế đạt độ sâu: 9 bài có **59 heading con gốc** (b1:8 · b2:8 · b3:5 · b4:5 · b5:6 ·
b6:6 · b7:6 · b8:6 · b9:9) → mỗi heading có cụm `###` tương ứng trong body **≥150–250
từ khi nguồn hỗ trợ** (ước ~60–75 khối ### toàn chương), mọi con số đặc thù + bảng +
trace của bài có mặt và đã đối chiếu; §6.1/§6.6 dài nhất chương vì 2 bài trục (3.999/
3.538) phải triển khai gần trọn; §6.3 kế tiếp (3.157); §6.4 gọn nhưng b9 có 9 heading
nên mật độ khối cao nhất chương (6 heading/1 mục ~240 từ/khối).

### 2.4 Mật độ hệ + phân tầng xử lý (thước hệ RAG chương này)

Đếm tên/khái niệm trong 9 bài: confidence 172 · Reflection 121 · verification 57 ·
critic 51 · hallucination 47 · web search 45 · reflection token 43 · query rewriting
43 · sequence 42 · uncertainty 39 · calibration 30 · adaptive 29 · CRAG 24 ·
speculative 17 · abstention 17 · retrieval failure 15 · self-reflection 11 · entropy 11.

| tầng | hệ | mức xử lý ở ch6 |
|---|---|---|
| **Card chính (9 hệ)** | Reflection Tokens (b1) · Error-Mitigation Framework (b2) · TruthfulRAG (b3) · RAFT (b4) · CRAG (b5) · Speculative RAG (b6) · Confidence Calibration + Abstention (b7) · Rerank-for-Hallucination (b8) · Optimal Sequence (b9) | mục § riêng + card 15 ô (system-cards-checklist.md) mức **3** hoặc ô N hợp lệ; đích từ theo bảng 2.3 |
| **Tầng đoạn (hệ phụ có nguồn trong 9 bài)** | Self-RAG · CoVe/Chain-of-Verification · FLARE · DRAGIN · Search-o1 · semantic cache/GPTCache… (tùy bài gốc nhắc — đợt 1 dump đếm chính xác từng cái) | mức tối đa nguồn cho phép theo checklist ("hệ phụ ít nhất đủ các mục nguồn còn hỗ trợ"): 1–5 câu đến 1 đoạn cơ chế đầy đủ, nằm đúng mục chủ đề (hệ self-reflection §6.1 · vòng sửa §6.2/§6.5 · calibration §6.6 · v.v.) |
| **Tầng tham chiếu (không lặp chương khác)** | reranker/hybrid search (card chính ch2 — §6.7 chỉ góc giảm ảo giác) · embedding/contextual (ch3 brief) · adaptive depth/Self-Route/Router (card ch7 — §6.5 chỉ nhận forward-ref) · GPTCache (bài a2 ch7 nếu liên quan) | giữ nguyên tham chiếu ngắn hiện có; card chính nằm chương khác — rà lặp chéo đợt 11 |

### 2.5 QUY TẮC RIÊNG CẶP TAXONOMY b2+b9 (điểm khác ch5 — chống lặp nội bộ)

b2 (3.157) và b9 (1.683) **cùng phả hệ lỗi** source deficiency / query misalignment /
knowledge base absence — 4.840 core gộp trong 1 cụm. Là tài sản lớn (được 2 mục dày)
nhưng cũng rủi ro lặp nội bộ cao nhất sách. Ba quy tắc:

1. **Mỗi mảng đề tài CHỈ viết 1 lần — gán "sở hữu"**: bản đồ 3 loại lỗi + cơ chế từng
   LỚP khắc phục + chi phí theo lớp → sở hữu §6.3 (nuôi từ b2, b9 bổ sung mảng riêng);
   trình tự tối ưu + chi phí theo THỨ TỰ can thiệp + biến thể domain + emerging adaptive
   frameworks → sở hữu §6.4 (nuôi từ b9, b2 bổ sung mảng riêng). Mảng nào cả 2 bài cùng
   có thì mục sở hữu triển khai trọn, mục kia **trỏ tham chiếu chéo nội chương**
   (§6.3 ↔ §6.4), KHÔNG diễn lại.
2. **Đợt 1 ghi ownership từng heading vào worklist** (cột "mục sở hữu"); đợt 4 rà chéo
   khi card-check vòng 1; đợt 7 viết 2 mục chung 1 phiên để so trọn phả hệ (tiền lệ
   HippoRAG 1+2 đợt 6 ch5).
3. **Đợt 11 shingle 10-từ NỘI CHƯƠNG** giữa 10 mục (ch5 chỉ rà chéo ch0–ch3 — ch6 thêm
   cả nội chương vì có cặp taxonomy); phát hiện lặp → vá theo quy trình guard +
   backup + rollback.

---

## 3. VÌ SAO 12 ĐỢT — 4 LUẬN ĐIỂM

1. **Định lượng buộc tách 6 đợt mở rộng.** Khoán đòi mở rộng **+13.400–15.700** trên
   nền skeleton ~5.500–6.500 (ch5 thực tế +14.645 — cùng cỡ). Công suất 1 đợt đã kiểm
   chứng: ch5 +1.700 đến +2.932/đợt, trần an toàn đặt **≤3.500/đợt** (ch3 từng +4.110
   nhưng tái diễn sự cố rollback). 13.400 / 3.500 = 3,8 → tối thiểu 4; chốt **6 đợt**
   (trung bình +2.200–2.600) để mỗi cụm chất liệu gói trọn 1 phiên, có biên thở cho
   verify + commit, không đè 3 bài trục (3.999 / 3.538 / 3.157 = 48% chương) vào cùng
   đợt (rủi ro "quá tải ngữ cảnh dẫn thiếu sót" — bài học Phase 0).
2. **6 cụm tách theo cặp bài tự nhiên, không đè chất liệu:** (1) b1 — trục lớn nhất
   chương, mở chương một mình (được cả biên cho 8 heading + tầng hệ phụ §6.1); (2) b5+b6
   — hai vòng lặp sửa lỗi (CRAG dò-hỏng-sửa bằng web search · Speculative lặp refine có
   điểm dừng kinh tế — cùng câu hỏi "sửa đến khi nào" nên viết chung 1 phiên so cặp);
   (3) b2+b9 — cặp taxonomy (mục 2.5), 4.840 core chia 2 mục ownership rõ; (4) b7 — trục
   3.538 đợt riêng như bài trục (ch5 cho Silent Cascade 3.731 đợt riêng); (5) b8+b4 —
   cặp "phòng ngừa hai tầng" (chọn đúng ngay khâu truy xuất · huấn luyện chịu nhiễu ở
   tầng training — đúng tính chất cặp); (6) b3 + chốt — multimodal mở rộng chương +
   khép Intervention Map + transition ch7. Tổng 6 cụm = đúng 22.256 core, không bài
   nào bị xẻ giữa.
3. **Chuẩn card 15 điểm giữ khuôn ch5:** card nội bộ TRƯỚC khi viết body (đợt 1 — quy
   trình chương 5+, cards-program-plan mục 7); viết theo card ngay vòng đầu (đợt 2);
   mở rộng theo ô F của từng cụm (đợt 5–10); gap-scan + card-check vòng 2 (đợt 11).
   Không phát minh quy trình mới — mọi bước theo khuôn đã chạy (Phase 0 · c4 đợt 4-6 ·
   Phase 7 · 7H · ch5 trọn 12 đợt).
4. **Cổng sàn là điểm kiểm soát bắt buộc:** sàn 18.000 cứng, đợt 11 đo body trước khi
   chốt — thiếu là 衜 (đợt 11b, 1 phiên riêng từ khoán dự trữ worklist) chứ không để
   hụt sàn rồi giải trình. Cùng cơ chế quản trị đã giữ ch5 đạt sàn sớm 2 đợt.

**Phương án đã cân nhắc và loại:**
- *10 đợt (4 đợt mở rộng ~+3.400–3.900):* buộc ghép 2 cụm có bài trục — hoặc cụm C
  4.840 + cụm D 3.538 chạm ~8.400 core/phiên, hoặc cụm A 3.999 + cụm C 4.840 ~8.800 —
  đúng rủi ro quá tải Phase 0 đã cảnh báo.
- *14+ đợt (8 đợt mở rộng ~+1.700):* mỗi đợt lép, chi phí verify + commit + báo cáo
  tăng không tương xứng; ch5 v2 từng loại phương án tương tự vì lý do này — 6 đợt
  opening đây đày phiên (trung bình +2.200–2.600), số đợt do khối việc, không phải
  cắt nhỏ cho có.
- *Nâng skeleton đợt 2 lên 7.500–8.500 để bớt đợt mở rộng:* đợt 2 các chương cũ đã
  chạy ~5.500–6.500 là trần ổn định của 1 phiên viết mới + verify (ch3 · ch4 · ch5
  đều vậy); cố viết dày hơn vòng đầu đúng lối "viết mỏi rồi vá" mà chương 5 đang bỏ đi.

---

## 4. CẤU TRÚC 10 MỤC (chuẩn giọng heading sách)

Mở "The Rise of Reflection Tokens" — tiếp mầm self-correcting [2] mà §5.12 ch5 đã hứa
("mirror self-reflection Chapter 1 promised"); khép Intervention Map + transition ch7
(Routers, Active Retrieval & Agentic RAG). Mạch quyết định: **tự đánh giá** (§6.1) →
**tự sửa từng vòng** (§6.2 CRAG dò-hỏng-sửa · §6.5 lặp refine dừng đúng lúc) → **sửa
theo bản đồ lỗi** (§6.3 3 loại lỗi + chi phí lớp · §6.4 trình tự tối ưu) → **biết mình
không biết** (§6.6 calibration + abstention — khi nào từ chối thay vì sửa) → **đỡ phải
sửa** (§6.7 chọn đúng khâu truy xuất · §6.8 huấn luyện chịu nhiễu · §6.9 đa phương
thức) → **chốt** (§6.10).

| mục | bài nuôi | thứ tự chapterOrder |
|---|---|---|
| §6.1 Reflection tokens | b1 Reflection Tokens in LLMs | 01 |
| §6.2 CRAG | b5 Corrective RAG | 05 |
| §6.3 Bản đồ lỗi + chi phí lớp | b2 Optimizing Retrieval Error Mitigation | 02 |
| §6.4 Trình tự tối ưu | b9 The Optimal Sequence | 09 |
| §6.5 Speculative RAG | b6 The Economic Efficiency of Speculative RAG | 06 |
| §6.6 Calibration + abstention | b7 Confidence Calibration | 07 |
| §6.7 Rerank giảm ảo giác | b8 The Critical Role of Reranking | 08 |
| §6.8 RAFT | b4 Fine-Tuning with Distractor Documents | 04 |
| §6.9 TruthfulRAG | b3 TruthfulRAG for Multimodal Systems | 03 |
| §6.10 Chốt + transition ch7 | — | — |

Bảng bài→mục + heading đề xuất + đích từ từng mục: bảng 2.3 ở trên.

---

## 5. CHI TIẾT 12 ĐỢT

### ĐỢT 1 — Rà nguyên liệu + card nội bộ + worklist gắn đích (khuôn Phase 0 thu nhỏ)
- Đọc đủ 9 bài gốc (core 22.256 — dump `c6-r0-dump.mjs` khuôn c5-r0-dump.mjs, backup
  trước mọi ghi DB).
- Lập **card nội bộ 15 ô × 9 hệ chính** (khuôn cards-internal.md, quy ước F/K/P/N/X).
  Mỗi ô: trích nguyên văn + vị trí bài, hoặc "nguồn không hỗ trợ" (không bịa).
- Hệ phụ tầng đoạn (mục 2.4): đếm từ dump từng cái (Self-RAG · CoVe · FLARE · DRAGIN ·
  Search-o1 · semantic cache… tùy bài gốc nhắc) — ghi mức tối đa nguồn.
- **Cross-chapter quyết định trước:** rerank/hybrid card chính giữ ch2 (§6.7 chỉ khai
  thác góc "cơ chế giảm ảo giác" — cấm chép bảng so sánh reranker ch2, tham chiếu
  không copy attribution); RAFT/distractor card chính ch6 (ch3 chỉ tham chiếu ngược);
  adaptive depth/Self-Route card ch7 — §6.5 stopping point KHÔNG lấn (kinh tế vòng
  lặp là mảng ch6); confidence/calibration card chính ch6 (ch0 brief giữ nguyên);
  [1]–[108] tái dùng 100% khi trùng (9 bài nhiều nguồn chắc trùng ch1–ch5).
- **Ghi ownership cặp b2+b9** (mục 2.5) vào worklist cột "mục sở hữu".
- Sinh worklist `c6-r0-worklist.md` khuôn c5-r0-worklist.md nhưng **gắn đích từ từng
  khối** (mỗi heading con 9 bài → cụm ### đích + ước từ, tổng khớp bảng 2.3), tách sẵn
  6 cụm A–F cho đợt 5–10; chừa mục "dự trữ 衜" cho đợt 11b (khối đặc thù nguồn còn dư
  sau khi phân bổ — ưu tiên con số/bảng/trace chưa dùng).
- Sản phẩm: cards-internal phần ch6 + worklist. KHÔNG đụng DB body.

### ĐỢT 2 — Biên tập hợp nhất 9 bài → body 10 mục (khuôn ch3/ch4/ch5 đợt 2)
- Viết §6.1–§6.10 **theo card**: mọi ô nguồn hỗ trợ có baseline ≥1 câu đúng mức ngay
  vòng đầu; hệ phụ tầng đoạn đạt mức câu cơ chế; 10 mục liền mạch; mở chương nối lời
  hứa §5.12 ch5.
- Đích 5.500–6.500 từ. 100% trích từ nguyên liệu 9 bài + tái dùng [1]–[108] khi trùng;
  nguồn mới đánh số tạm `{{ch6-n}}` — chưa chạm [109]+.
- Ghi DB: `c6-r1-finalize.mjs` guard idempotent + backup + rollback (khuôn c5-r1/c3-r5).
  Văn phong cards-program-plan mục 6; English toàn văn; 0 ký tự Việt/CJK.

### ĐỢT 3 — Chốt đánh số [109]+ map MỘT lần (khuôn ch5 đợt 3 · c5-r2-finalize)
- Gộp trùng 103 lượt trích → ước 20–30 nguồn mới → đánh [109]+ liên tục, đồng bộ
  References + Appendix + body trong MỘT lần ghi. Verify: đánh số liên tục toàn sách
  [1]–[108+n], 0 trích treo, chú giải khớp, thứ tự first-appearance đúng.

### ĐỢT 4 — Rà biên tập viên toàn văn (khuôn ch5 đợt 4)
- Đối chiếu body HOÀN TẤT với TỪNG bài trong 9 bài — chuẩn đối chiếu là **đích bảng
  2.3**, dự kiến ~50–75 mục.
- Rà mọi con số (numcheck khuôn c3-r4); card-check vòng 1: ô F nào thiếu → ghi worklist
  đúng cụm mở rộng; **rà ownership b2/b9** (mục 2.5 — 0 mảng viết 2 lần); soát
  transition ch5→ch6 (§5.12 đã hứa) và §6.10→ch7.

### ĐỢT 5 — Mở rộng 1: cụm A §6.1 Reflection Tokens (b1 · core 3.999)
- 8 heading gốc: rise of reflection tokens · replacing external verification ·
  training cost implications · auditability challenges · uncertainty quantification ·
  prestige bias in self-reports · efficiency/token optimization · future trajectories —
  đủ 8 khối ### (14 trích duy nhất — nhiều nhất chương cùng b2/b9); tầng hệ phụ
  self-reflection (Self-RAG/CoVe… đúng mức dump).
- Đích +2.700–3.000 (§6.1 lên 3.400–3.600 — mục dài nhất chương). Bài lớn nhất từng
  mở rộng 1 đợt của sách — trần 3.500 còn biên (tiền lệ ch5 Silent Cascade 3.731 →
  +2.932).

### ĐỢT 6 — Mở rộng 2: cụm B §6.2 CRAG + §6.5 Speculative RAG (b5+b6 · core 3.184)
- b5 → §6.2: retrieval challenge · CRAG architecture + query rewriting (retrieval
  evaluator lightweight) · web search for factual verification · performance số liệu ·
  implementation challenges · applications — 6 khối.
- b6 → §6.5: economic efficiency of speculative draft-verify · mechanisms of cost
  reduction · iterative retrieve-generate-refine · optimal stopping point ·
  controversies · future — 6 khối; **stopping point KHÔNG lấn ch7 adaptive depth**
  (kinh tế vòng lặp là mảng ch6; router forward-ref ch7).
- Đích +1.600–2.000 (§6.2 ~1.550–1.750 · §6.5 ~1.150–1.350).

### ĐỢT 7 — Mở rộng 3: cụm C cặp taxonomy §6.3 + §6.4 (b2+b9 · core 4.840)
- b2 → §6.3: source deficiency errors + mitigation · query misalignment + mitigation ·
  KB absence + fallback · cost analysis từng lớp · KG integration · controversies ·
  future — bản đồ 3 loại lỗi + chi phí từng LỚP thuốc (sở hữu).
- b9 → §6.4: trình tự tối ưu can thiệp + comparative cost theo THỨ TỰ · domain-specific
  variations · emerging adaptive frameworks · future — viết chung 1 phiên với §6.3 để
  so trọn phả hệ (tiền lệ HippoRAG 1+2); tuân quy tắc ownership 2.5 — mảng trùng trỏ
  chéo, KHÔNG diễn lại.
- Đích +2.800–3.300 (§6.3 ~2.700–2.900 · §6.4 ~1.450–1.650).

### ĐỢT 8 — Mở rộng 4: cụm D §6.6 Calibration + Abstention (b7 · core 3.538)
- 6 heading gốc: challenge of confidence calibration · mechanisms for confidence
  quantification (verbalized · entropy · token-level) · implementing abstention
  strategies · error redistribution hallucination↔abstention · advances and
  controversies · future — trục thứ nhì chương (3.538) — đợt riêng, không ghép.
- Đích +2.400–2.700 (§6.6 lên 3.000–3.200 — mục dài thứ nhì chương).

### ĐỢT 9 — Mở rộng 5: cụm E §6.7 Rerank giảm ảo giác + §6.8 RAFT (b8+b4 · core 4.060)
- b8 → §6.7: challenge of hallucination · role of reranking in assessing relevance/
  credibility · mechanisms for effective reranking · trade-offs + implementation ·
  future — **CHỈ góc "cơ chế giảm ảo giác"**, card chính rerank giữ ch2 (mục 2.4 tầng
  tham chiếu — tham chiếu ch2 không chép).
- b4 → §6.8: challenge of document loss in fine-tuning · RAFT framework (intentionally
  incorrect chains in distractor documents) · mechanisms of enhanced noise tolerance ·
  controversies · practical applications + future — tầng huấn luyện, card chính ch6.
- Đích +2.200–2.600 (§6.7 ~2.200–2.400 · §6.8 ~1.250–1.400).

### ĐỢT 10 — Mở rộng 6: cụm F §6.9 TruthfulRAG + §6.10 chốt (b3 · core 2.635)
- b3 → §6.9: cross-modality conflicts challenge · TruthfulRAG's conflict resolution
  mechanism · potential benefits of integration · key implementation challenges ·
  future research — multimodal mở rộng chương (bắt cầu nguồn [13]/[15] đã map ch5 nếu
  trùng).
- §6.10 → chốt Intervention Map (9 hệ đã mua — cái gì đã trả, line audit) + transition
  ch7 Routers/Agentic; 500–650.
- Đích +1.700–2.100. **Sau đợt này body phải ≥ 18.900** (tâm 20.400); sàn khoán 18.000
  vẫn được cổng đợt 11 bảo hộ.

### ĐỢT 11 — CỔNG SÀN + card-check vòng 2 + gap-scan + rà lặp chéo + probes (khuôn Phase 7 thu nhỏ)
- **Cổng sàn:** đo body — <18.000 → **đợt 11b 衜 bắt buộc** (1 phiên riêng, chèn khối
  dự trữ worklist theo đúng quy trình guard + verify, đích đưa về ≥19.000);
  18.000–18.900 → 衜 nhẹ về đích thiết kế. Không đóng chương khi dưới sàn — ràng buộc
  tuyệt đối.
- Gap-scan 9 hệ (±700 + cấp mục §): mức 3 hoặc N hợp lệ, không hệ tụt sau giãn.
- **Rà lặp chéo ch0–ch5 (shingle 10-từ) + NỘI CHƯƠNG 10 mục** (quy tắc 2.5 — điểm mới
  so ch5 vì cặp taxonomy); rerank ch2 giữ card; confidence ch0 giữ brief.
- Probes chống tụt: mọi mảnh đợt 2–10 còn đúng 1 lần. Vá lặp nếu có (guard + backup +
  rollback, khuôn cards-r7-patch).

### ĐỢT 12 — Chốt chương
- Verify tổng thể khuôn chốt 8 bước (refs liên tục · 0 trích treo · chú giải khớp ·
  render marked sạch · 0 ký tự Việt/CJK · 10 mục nguyên vẹn · số từ cuối · preface/
  thương hiệu không đụng).
- Đo tỷ lệ cuối: % core/toàn bộ, đối chiếu bảng đích 2.3 từng mục (đạt/hụt/vượt),
  giải trình theo khoán — sàn đạt ở mức nào, trần vượt bao nhiêu.
- KHÔNG xuất bản thử PDF/EPUB. Commit tư liệu toàn chương + push origin + xác minh
  GitHub API + báo cáo TB kèm bảng card 9 hệ trước/sau + bảng đích/đạt 10 mục.

---

## 6. ĐẢM BẢO "ĐỦ 15 CARD MỌI HỆ" (chuẩn system-cards-checklist.md)

1. **Lập trước** (đợt 1): card 15 ô × 9 hệ chính; ô thiếu nguồn ghi "nguồn không hỗ
   trợ" — verify sau không đòi (bài học LazyGraphRAG Phase 0).
2. **Viết theo card** (đợt 2): mọi ô nguồn hỗ trợ có baseline ngay vòng đầu.
3. **Mở rộng theo ô** (đợt 5–10): mỗi cụm triển khai trọn các ô F của các hệ trong cụm
   đến đích bảng 2.3; hệ lớn (b1, b7) có đợt riêng/cụm riêng.
4. **Hệ nhỏ — tầng đoạn đúng mức tối đa nguồn** (Self-RAG · CoVe · FLARE · DRAGIN ·
   Search-o1 · semantic cache… theo dump đợt 1): theo checklist "hệ phụ ít nhất đủ các
   mục nguồn còn hỗ trợ" — không bịa, không điểm danh suông.
5. **Kiểm 3 lớp:** card-check vòng 1 (đợt 4) → mở rộng đối chiếu worklist (đợt 5–10) →
   gap-scan + card-check vòng 2 + cổng sàn (đợt 11).
6. **Cross-chapter không lặp, không đụng đánh số:** mỗi mảng card viết đúng 1 lần ở
   ch6; [1]–[108] tái dùng 100%; nguồn mới chỉ [109]+ một lần (đợt 3); cặp b2+b9 thêm
   ownership nội chương (mục 2.5).

---

## 7. NGUYÊN TẮC CHỐT (theo chỉ thị TB ch3/ch4/ch5 + khoán mới)

1. **Khoán quản độ dài ch6:** sàn 18.000 cứng (cổng đợt 11), trần 21.000 mềm (vượt
   được); băng từng đợt là ước vận hành — điểm rơi cuối do nội dung quyết định NHƯNG
   không được xuống dưới sàn. Band chương trước chỉ còn tham chiếu kỹ thuật.
2. Chiều sâu là trọng tâm: mọi heading con bài gốc có cụm ### tương ứng khi nguồn hỗ
   trợ (59 heading gốc → ước 60–75 khối ###); mọi con số đặc thù có mặt và đã đối
   chiếu; không điểm danh 1 câu cho hệ chính.
3. Không nhồi nguồn ngoài phạm vi; không bịa ô card thiếu nguồn (ghi N hợp lệ).
4. Mỗi đợt độc lập trọn 1 phiên (dump → draft → finalize guard idempotent → verify →
   key-map → commit → push → báo cáo TB trước khi sang đợt kế) — không gộp đợt.
5. Script ghi DB đều có guard idempotent + backup + rollback (khuôn c5-r1/c5-r8/c5-r10);
   tư liệu + key-map ghi đợt + ngày (`c6-key-map.md`).
6. Mỗi đợt mở rộng đo body ngay trong verify và báo cáo số đạt/băng — phát hiện trượt
   sớm, không dồn về cuối.
7. English toàn văn; 0 ký tự Việt/CJK trong body; KHÔNG xuất bản thử PDF/EPUB.

---

## 8. CHECKLIST THEO DÕI

- [x] Đợt 1 — rà nguyên liệu + card 9 hệ + worklist gắn đích từ + ownership b2/b9 (chưa ghi DB) — 17/12: c6-r0-dump 9 bài (body 23.221 · 436 lượt/69 nguồn · 59 heading) · cards-internal ch6 (9 hệ × 15 ô = 105 F + 30 N) · c6-r0-worklist 51 khối gắn đích (block sums 9 mục khớp bảng 2.3 ±100) · ownership b2/b9 · 17 nguồn MỚI xác nhận + ~31 tái dùng map số (TRIO=[14] verify bắt) · N 0-bằng-chứng: Self-RAG/CoVe(dương tính giả "coverage")/FLARE/DRAGIN/Search-o1/GPTCache/Adaptive-RAG/Self-Route · verify c6-r0-verify.mjs 86 PASS / 0 FAIL · 0 đụng DB
- [x] Đợt 2 — body 10 mục theo card, 5.500–6.500 — 17/12: c6-r1-draft (part1–4) → c6-r1-finalize.mjs (khuôn c5-r1: guard idempotent + backup + upsert MỘT section) → **6.490 từ** trong band · 176 lượt tái dùng 25 nguồn ≤[108] + 88 lượt {{ch6-1..17}} đúng first-appearance · 2 artifact (công thức CRAG fenced + prompt verbatim 0-100%) · mở chương nối §5.12 (mirror) · §6.10 hứa ch7 · verify c6-r1-verify.mjs **98 PASS / 0 FAIL** (probes 9 hệ 160/160 · 34 name-drop 0 nhắc · 28% 1 lần kèm hallucination rates · 22% 0 · 40–60% kép mỗi mục 1 lần · trích treo 0) · actual từng mục: §6.1 902 · §6.2 678 · §6.3 778 · §6.4 513 · §6.5 437 · §6.6 786 · §6.7 631 · §6.8 373 · §6.9 655 · §6.10 449 (vượt skeleton floor vì baseline đủ sâu — đích cuối vẫn bảng 2.3) · mapping placeholder→nguồn gốc ghi c6-key-map đợt 3
- [x] Đợt 3 — dồn [109]+ một lần, verify đánh số — 18/12: c6-r2-precheck (88 lượt/17 nguồn FA 1→17 thẳng · 0 trùng DOI/title refs cũ · body DB==draft) → c6-r2-refs-block 17 entry [109]-[125] (7 DOI · 9 HF Papers · 1 arXiv) + c6-r2-appendix-block (17 chú giải khớp chuỗi refs + 7 đoạn datasets) → c6-r2-finalize.mjs group-map MỘT lần 3 section (body 6.490 ±0 · refs 108→125 · appendix +khối ch6 · backup c6-r2-backups/ + rollback) → verify c6-r2-verify.mjs **64 PASS / 0 FAIL** (refs liên tục 1-125 · 6 khối chương · 88 DOI distinct · 0 trích treo toàn sách 6 body + appendix · 17/17 chú giải khớp refs · 28 numcheck probes · trích 283 lượt/42 nguồn = 176 tái dùng + 88 mới + 19 số kèm nhóm · phân bổ khớp precheck §6.1:36 §6.6:20 §6.9:7)
- [x] Đợt 4 — rà biên tập viên + numcheck + card-check vòng 1 + rà ownership — 18/12: 226 điểm đối chiếu body × 9 bài theo đích bảng 2.3 (0 số bịa · 0 claim xuyên tạc) · numcheck 69 số / 49 probe PASS (28% 1 lượt kèm hallucination rates · 22% = 0 · 34% 1× §6.2 · 40–60% 1× §6.3 + "40 to 60%" 1× §6.4) · card-check vòng 1 **105/105 ô F baseline — 0 ô thiếu → không bổ sung worklist** · ownership b2/b9 0 mảng lặp (trỏ chéo §6.4→§6.3 tường minh) · transition khớp lời hứa ch0 §1.8 (verify DB: "Chapter 6 lets the system reflect" + "Chapter 7 governs how much retrieval happens at all — routers, active retrieval, agentic control") · vá **P1–P19 body + P20 đồng bộ chú giải [112] appendix** (16 bracket đúng bài-nguồn · 1 bỏ trích sai [11] · 1 soften "with full confidence" · 1 đảo nghĩa 60% savings) — body 6.490 → **6.495 từ** (băng +0–300) · trích 283 → 290 lượt/42 nguồn · refs 125 nguyên vẹn 0 đụng đánh số · verify c6-r3-verify.mjs **110 PASS / 0 FAIL** · backup c6-r3-backups/ · key-map đợt 4 ghi c6-key-map.md
- [x] Đợt 5 — mở rộng 1: cụm A §6.1 Reflection Tokens +2.700–3.000 — 18/12: c6-r4-dump (6.495 · §6.1 904/48 · FA_SEC + [113]<[112] bất biến) → c6-r4-draft 8 khối A1.1–A1.8 đúng worklist (1 khối = 1 đoạn khuôn c5-r8/r9 · 26 câu skeleton đợt 2–4 nguyên văn · 36 nội dung bắt buộc đủ) → c6-r4-finalize (guard idempotent + backup c6-r4-backups/ + splice 1 vùng head 1.747 + tail 37.273 chars byte-identical + FA_SEC + pool cứng 10 nguồn + 60% standalone 2) → **§6.1 904 → 3.457 từ** (đích bảng 2.3 3.400–3.600 đạt giữa băng; delta +2.553 vs ước +2.700–3.000 — ước tính từ skeleton floor 750–830, skeleton thực 904, tiền lệ "mở rộng từ actual" đợt 2) · body **6.495 → 9.048 từ** · trích §6.1 48 → 126 lượt (pool 10 nguồn: [109]:22 [114]:29 [1]:14 [49]:14 [110]:19 [111]:11 [112]:7 [113]:4 [21]:4 [42]:2) · toàn body 368 lượt/42 nguồn · refs 125 nguyên vẹn · appendix KHÔNG đụng · verify c6-r4-verify.mjs **158 PASS / 0 FAIL** (khuôn 11 bước đợt 4 toàn bộ + bước 12 card-check cụm A: 36 block probe + skeleton 26/26 + [115]+ cấm + trục [109]/[114] ≥12/≥20) · 衜 dự trữ cụm A KHÔNG dùng (giữ đợt 11b) · key-map đợt 5 ghi c6-key-map.md
- [x] Đợt 6 — mở rộng 2: cụm B §6.2 CRAG + §6.5 Speculative RAG +1.600–2.000 — 18/12: c6-r5-dump (9.048 · §6.2 681/26 · §6.5 438/20 · FA_SEC nguyên vẹn) → c6-r5-draft 12 khối B1.1–B1.6 + B2.1–B2.6 đúng worklist (1 khối = 1 đoạn · 34 câu skeleton đợt 2–4 nguyên văn · công thức fenced artifact KHÔNG diễn lại · stopping point chỉ forward-ref ch7 router) → c6-r5-finalize (khuôn c6-r4 nâng 2 VÙNG splice: guard idempotent + backup c6-r5-backups/ + head 25.166 + mid 9.015 + tail 20.272 chars byte-identical + pool cứng 8+6 nguồn + [11] 3→5 lượt hợp lệ) → **§6.2 681 → 1.584 từ** (đích 1.550–1.750 giữa băng) · **§6.5 438 → 1.193 từ** (đích 1.150–1.350 giữa băng) · body **9.048 → 10.706 từ** (+1.658 — chạm sàn band worklist +1.650–2.050) · trích §6.2 26 → 49 lượt + §6.5 20 → 40 lượt (toàn body 411 lượt/42 nguồn) · refs 125 nguyên vẹn · appendix KHÔNG đụng · verify c6-r5-verify.mjs **175 PASS / 0 FAIL** (khuôn 11 bước đợt 5 toàn bộ + bước 12 card-check cụm B: 40 block probe + 衜 2 probe 'educational' 0/'police equipment' 1 + trục [11]=5 · [115]≥6 · [75]≥11) · 衜 dự trữ cụm B KHÔNG dùng (giữ đợt 11b) · key-map đợt 6 ghi c6-key-map.md
- [x] Đợt 7 — mở rộng 3: cụm C §6.3 + §6.4 cặp taxonomy +2.800–3.300 — 18/12 (TB lệnh "Tiến hành đợt 7 tiếp theo đi"): c6-r6-dump (10.706 · §6.3 780/41 · §6.4 515/32 · FA_SEC nguyên vẹn · restore .env từ /tmp/my-project/.env sau daemon revert mất DATABASE_URL postgres — Supabase sống, body 10.706 nguyên vẹn) → c6-r6-draft 17 khối C1.1–C1.8 (§6.3) + C2.1–C2.9 (§6.4) đúng worklist (1 khối = 1 đoạn · 39 câu skeleton đợt 2–4 nguyên văn 25+14 · trỏ chéo §6.4→§6.3 tường minh · 40–60% (§6.3 en-dash) vs '40 to 60%' (§6.4 dạng chữ) mỗi mục 1 lần cấm lẫn · §6.4 KHÔNG chi phí lớp 5–10/200–500/1–2%) → c6-r6-finalize (khuôn c6-r5 nâng SPLICE 1 MỐI vì 2 vùng liền kề: guard idempotent câu C1.8 'discipline rather than a toolkit' + backup c6-r6-backups/ + head 36.033 + tail 28.384 chars byte-identical + pool cứng 8+11 nguồn b2/b9 đủ + 0 nguồn FA cấm ([117] FINCOSMOS first @§6.4 duy nhất được phép — §6.3 cấm) + 21 probe đúng 1 lần + 衜 3 probe 0 dùng + skeleton 39/39 + 60% thô vùng mở rộng 2 lượt lọt chuỗi + [11]=5 giữ) → **§6.3 780 → 2.799 từ** (đích 2.700–2.900 giữa băng) · **§6.4 515 → 1.545 từ** (đích 1.450–1.650 giữa băng) · body **10.706 → 13.755 từ** (+3.049 giữa band +2.950–3.400 theo actual — cặp taxonomy xong, ownership 2.5 giữ trọn: §6.3 sở hữu bản đồ 3 lỗi + chi phí LỚP + KG layer · §6.4 sở hữu trình tự + chi phí THỨ TỰ + domain + emerging) · trích §6.3 41 → 107 lượt (pool: [37]:18 [116]:18 [4]:17 [38]:16 [21]:14 [12]:9 [28]:9 [18]:6) + §6.4 32 → 79 lượt ([18]:17 [85]:9 [116]:8 [8]:7 [41]:7 [117]:7 [12]:6 [21]:5 [28]:5 [37]:5 [82]:3) · toàn body 524 lượt/42 nguồn · refs 125 nguyên vẹn · appendix KHÔNG đụng · verify c6-r6-verify.mjs **206 PASS / 0 FAIL** (khuôn 11 bước đợt 6 toàn bộ + ownership 8 probe MỞ RỘNG 2 chiều trên vùng mới + bước 12 card-check cụm C: 17 khối biên vận hành + 67 block probe + 衜 3 probe + skeleton 39/39 trên body DB + trục card 2 mục) · 衜 dự trữ cụm C KHÔNG dùng (giữ đợt 11b) · key-map đợt 7 ghi c6-key-map.md
- [x] Đợt 8 — mở rộng 4: cụm D §6.6 Calibration + Abstention +2.400–2.700 — 18/12 (TB lệnh "Tiến hành đợt 8"): c6-r7-dump (13.755 · §6.6 787/38 · FA_SEC nguyên vẹn · restore dev server nền sau sandbox recycle — port 3000 lên 200) → c6-r7-b7-body slice (3.801 từ) → c6-r7-draft 6 khối D1.1–D1.6 đúng worklist (1 khối = 1 đoạn · 25 câu skeleton đợt 2–4 nguyên văn · prompt verbatim + TRIO [14] artifact KHÔNG diễn lại, giãn quanh · trỏ chéo grader §6.3 · cấm 衜 3 mảng + lấn §6.2/§6.5) → c6-r7-finalize (khuôn c6-r6 splice VÙNG ĐƠN 1 mối: guard idempotent câu D1.1 'calibration a pipeline problem rather than a scoring problem' + backup c6-r7-backups/ + head 73.836 + tail 14.698 chars byte-identical + pool cứng 10 nguồn b7 đủ + 0 nguồn FA cấm + 50 probe đúng 1 lần + skeleton 25/25 + 90% đúng 1 + TRIO 2 + 60% 0 lượt vùng mở rộng) → **§6.6 787 → 3.117 từ** (đích bảng 2.3 3.000–3.200 giữa băng; delta +2.330 giữa band +2.300–2.550 theo actual — trục thứ nhì chương b7 xong) · body **13.755 → 16.085 từ** · trích §6.6 38 → 108 lượt (pool 10 nguồn: [120]:22 [119]:17 [14]:18 [65]:15 [3]:12 [121]:8 [15]:7 [122]:5 [12]:2 [123]:2) · toàn body 594 lượt/42 nguồn · refs 125 nguyên vẹn · appendix KHÔNG đụng · verify c6-r7-verify.mjs **189 PASS / 0 FAIL** (khuôn 11 bước đợt 7 toàn bộ + 6 probe b7 mở rộng + non-lấn §6.2/§6.5 2 probe + ch0 negative check + bước 12 card-check cụm D: 45 block probe + 衜 3 probe 0 dùng + skeleton 25/25 trên body DB + trục card 10 nguồn) · 衜 dự trữ cụm D KHÔNG dùng (giữ đợt 11b) · key-map đợt 8 ghi c6-key-map.md
- [x] Đợt 9 — mở rộng 5: cụm E §6.7 Rerank + §6.8 RAFT +2.300–2.700 — 18/12 (TB lệnh "Ok tiến hành đợt 9"): c6-r8-dump (16.085 · §6.7 633/30 · §6.8 371/14 · FA_SEC nguyên vẹn · [124]/[125] first @§6.9 cấm trước đó · restore không cần — DB nguyên) → c6-r8-b8-body + c6-r8-b4-body slice từ c6-r0-bodies.txt (2.701 + 1.496 từ) → c6-r8-precheck đo draft 2 vòng chỉnh (11 khối vào băng) → c6-r8-draft 11 khối E1.1–E1.6 + E2.1–E2.5 đúng worklist (1 khối = 1 đoạn · 30 câu skeleton đợt 2–4 nguyên văn 19+11 · S20 mở khối E1.6 làm mối nối trade-offs→future · góc riêng: HyDE nối ch1 không diễn lại + RRF 2 câu role trỏ công thức ch2 + 0 RankGPT/ColBERT/PLAID) → c6-r8-finalize (khuôn c6-r6 splice 1 MỐI 2 vùng liền kề: guard idempotent câu E1.1 'The gate exists because the pool will not clean itself' + backup c6-r8-backups/ + head 94.503 + tail 7.652 chars byte-identical + pool cứng 5+2 nguồn + §6.7 chỉ [116] hợp lệ trong [109]+ · §6.8 cấm toàn bộ [109]+ + trục card 7 ngưỡng + 85 probe đúng 1 lần + 衜 3 probe 0 dùng + 29+HyDE name-drop cấm + skeleton 30/30 — PASS ngay lần chạy đầu, 0 throw) → **§6.7 633 → 2.322 từ** (đích 2.200–2.400 giữa băng) · **§6.8 371 → 1.290 từ** (đích 1.250–1.400 giữa băng) · body **16.085 → 18.693 từ** (+2.608 giữa band +2.300–2.700 — VƯỢT SÀN KHOÁN 18.000 sớm 2 đợt, đúng dự đoán đợt 8; cổng đợt 11 vẫn bảo hộ) · trích §6.7 30 → 80 lượt (pool: [8]:31 [12]:18 [37]:20 [38]:8 [116]:3) + §6.8 14 → 41 lượt ([17]:12 [37]:29) · toàn body 671 lượt/42 nguồn · refs 125 nguyên vẹn · appendix KHÔNG đụng · ch0-ch5 + intro + §6.1-§6.6 + §6.9-§6.10 byte-identical · verify c6-r8-verify.mjs **183 PASS / 0 FAIL** (khuôn 11 bước đợt 8 toàn bộ + 6 probe b8/b4 mở rộng + numcheck 40% slice vùng [probe đầu đếm toàn body FAIL giả đã vá theo tiền lệ đợt 8 — body vốn 5 lượt '40%' hợp lệ khác mục] + non-lấn artifact §6.2/§6.5/§6.6 + §6.7 không công thức RRF/bảng reranker + bridge §6.9 + bước 12 card-check cụm E: 11 khối băng worklist + 18 block probe + trục card đạt + 衜 3 probe 0 dùng) · 衜 dự trữ cụm E KHÔNG dùng (giữ đợt 11b) · key-map đợt 9 ghi c6-key-map.md
- [x] Đợt 10 — mở rộng 6: cụm F §6.9 TruthfulRAG (b3) + §6.10 chốt +1.750–2.150 — 18/12 (TB lệnh "Đợt 10 cụm F"): c6-r9-dump (18.693 · §6.9 657/41 lượt/đúng 8 nguồn b3 ([13]:10 [15]:5 [18]:9 [65]:4 [124]:5 [28]:2 [5]:3 [125]:3) · §6.10 451/0 trích · FA_SEC nguyên vẹn [124]/[125] first @§6.9 · §6.9+§6.10 khớp skeleton TB cho sẵn NGUYÊN VĂN byte · head 118.738 chars · SkinMind 1 · guard 'routing decision in miniature' 0 · 衜 'fact-checking' đã 3 lượt @§6.8 đợt 9 → probe thay 'community structures' 0 lượt) → c6-r9-b3-body slice từ c6-r0-bodies.txt (2.664 từ) → c6-r9-precheck 1 vòng chỉnh (F1.2 +42 · F1.3 +45 từ — 7 khối vào băng) → c6-r9-draft 5 khối F1.1–F1.5 (skeleton 4 đoạn tách: 6 câu đầu → F1.4, câu research-agenda P18 → F1.5 · 21 câu §6.9 + 12 câu §6.10 nguyên văn) + §6.10 ledger GIỮ NGUYÊN VĂN 100% + transition mở +100 từ 0 trích (guard 'routing decision in miniature' + 'Section 6.6' quy ước khuôn 'Section 6.7' đợt 9) → c6-r9-finalize (splice 1 MỐI KHÔNG TAIL vì §6.9+§6.10 là 2 mục cuối: guard idempotent + backup c6-r9-backups/ + head 118.738 chars byte-identical + pool cứng 8 nguồn đủ + floors [13]≥12 [15]≥7 [18]≥9 [65]≥3 [28]≥3 [5]≥3 [124]≥6 [125]≥4 tổng ≥60 + 12 probe đúng 1 lần + 衜 5 chuỗi 0 dùng + 29 name-drop cấm + 60% đúng 1 (ledger skeleton) + 2.3/3.2 đúng 1 mỗi cái + counts khớp backup 40%/90%/60% thô+standalone/[11]/[121]/[116] + SkinMind 1 + TRIO 2 + UC Berkeley 1 + FA_SEC — PASS ngay lần chạy đầu, 0 throw) → **§6.9 657 → 2.301 từ** (đích 2.250–2.450 · khối 439/485/482/460/429) · **§6.10 451 → 552 từ** (đích 500–650 · ledger 264 nguyên bản + transition 277) · body **18.693 → 20.438 từ** (+1.745 · band +1.750–2.150 lệch −5 từ không đáng kể, mọi băng cứng đạt · tâm thiết kế 20.400) · trích §6.9 41 → 98 lượt ([13]:29 [18]:23 [15]:10 [65]:7 [5]:7 [124]:10 [28]:6 [125]:6 · 0 nguồn ngoài pool · §6.10 0 trích) · toàn body 671 → 728 lượt/42 nguồn · refs 125 nguyên vẹn · appendix KHÔNG đụng · ch0-ch5 + intro + §6.1–§6.8 byte-identical · verify c6-r9-verify.mjs **185 PASS / 0 FAIL** (khuôn 11 bước đợt 9 toàn bộ điều chỉnh band 20.300–20.700 + mốc ≥19.200 + §6.1–§6.8 exact 3.457/1.584/2.799/1.545/1.193/3.117/2.322/1.290 + P1–P19 + P20 + 40 probe hệ + numcheck (0 số mới vùng mở rộng; 60% vùng mới đúng 1 ledger skeleton) + non-lấn artifact §6.2/§6.5/§6.6 cho §6.9/§6.10 + 9 block probe mới + guard 1 lần + 衜 4 probe 0 lượt + skeleton 21+12 trên body DB + trục card 8 nguồn + 0 shingle 10-từ trùng câu TruthfulRAG ch5 §5.6 — 1 probe 'Section 6.6' sai chính tả viết thường 'the' đã vá đề hoa văn tiền lệ đợt 8/9, nội dung có sẵn) · 衜 dự trữ cụm F KHÔNG dùng (giữ đợt 11b) · key-map đợt 10 ghi c6-key-map.md
- [x] Đợt 11 — cổng sàn ≥18.000 + card-check vòng 2 + gap-scan 9 hệ + rà lặp chéo + nội chương + probes — 18/12 (TB lệnh "Ok, tiếp hành tiếp đợt 11 thôi"): c6-r10-dump 20.438 từ khớp trọn đợt 10 (10 mục exact 3.457/1.584/2.799/1.545/1.193/3.117/2.322/1.290/2.301/552 + intro 278 · 728 lượt/42 nguồn · FA_SEC bất biến · guard 6 câu đợt 5–10 đúng 1 · 衜 5 chuỗi 0 lượt · ch0–ch5 byte nguyên vẹn) → c6-r10-gate PASS (sàn 18.000 +2.438 · băng đích thiết kế 19.450–21.350 ĐẠT · trần mềm 21.000 trong trần · 10/10 mục bảng 2.3 đo độc lập — QUYẾT ĐỊNH: CHỈ CHỐT CHỨC NĂNG, KHÔNG cần đợt 11b 衜, khoán dự trữ 6 cụm GIỮ NGUYÊN) → c6-r10-gapscan.mjs → c6-r10-gapscan.md (15 tiêu chí ±700 + CẤP MỤC § × 9 hệ, đối chiếu card nội bộ đợt 1 — đếm lại 106 F/29 N, kế hoạch ghi 105/30 chênh 1 do đếm bảng đợt 1, adjudication từng ô không đổi): flag 27 ô F + 12 ô N artifact → adjudication tay phần D: 29 probe đích nguyên văn 29/29 đúng 1 lần @mục nhà · 12 N-artifact = dương tính giả regex 0 bịa → 9/9 hệ mức 3, không hệ tụt sau giãn → shingle pre-scan: 9 cụm 10-từ trùng ch5 = MỘT đoạn 18 từ định nghĩa mirror lặp nguyên văn ch5 §5.12 (chương ĐÃ CHỐT) ↔ ch6 intro (đợt 2) → VÁ LẶP DUY NHẤT c6-r10-patch.mjs (khuôn cards-r7-patch TriRAG Phase 7 + guard idempotent + backup c6-r10-backups/body-before-patch.md + rollback c6-r10-restore.mjs): intro thay mệnh đề lặp bằng tham chiếu ngắn "the model turns the examination inward, auditing the answer it just produced and catching its own mistakes before the user ever sees them" (+5 từ · 0 trích · 2 hook nguyên văn 'handing this chapter a mirror' + 'Chapter 1 promised self-reflection' · 10 mục byte-identical · shingle post-check 0 trùng) — body 20.438 → 20.443 · verify c6-r10-verify.mjs **120 PASS / 0 FAIL** (9 phần khuôn c5-r11: cổng sàn · khuôn chốt toàn cục refs 125 liên tục + 0 trích treo toàn sách + appendix 17 chú giải + 7 datasets + P20 + render marked + ch0–ch5 nguyên vẹn từ+byte + 2 artifact CRAG formula/prompt verbatim · card-check vòng 2 29+12 · probes chống tụt P1–P19 19/19 + [11]=5 [121]=5 [116]≥6 + 42 probe hệ 42/42 + baseline r1 159/159 nguyên văn + mảnh worklist A–F 218/218 đủ + dài đúng 1 lần 193/193 + skeleton 6 cặp 26+34+39+25+30+33 = 187/187 câu nguyên văn + guard 6/6 + vá hồi quy 4/4 + transition 10/10 · numcheck 0 số ngoài nguyên liệu toàn body + 17 quy tắc đặc thù · N-cấm 0/29 name-drop + SkinMind 1 + TRIO 2 @§6.6 + UC Berkeley 1 + RRF 1 role 0 công thức + hypothetical-document 2 @§6.7 (r1 + E1.2 pedigree đợt 9) + fact-checking 3 (1 @§6.7 + 2 @§6.8, 0 vùng F) + [77][94][22][74][99] treo cấm + ownership b2/b9 + non-lấn artifact 4 vùng + §6.7 không bảng reranker ch2 · rà lặp chéo shingle ch6 × ch0–ch5 = 0 SAU VÁ + nội chương 10 mục = 0 + ch0 brief confidence + STAR-RAG 28%/22% 1 lần toàn sách + rerank card ch2 nguyên vẹn · trích/pool FA_SEC + [112] sau [113] + [124]/[125] chỉ §6.9 + §6.10 0 trích + 7 pool đúng nguyên-lượng-lượt 126/49/40/108/80/41/98 + floors trục card §6.1 [109]≥12 [114]≥20 + §6.9 8 floors + 728/42 · bảng đích/đạt 10/10) — 2 probe điều chỉnh theo ngôn ngữ sau mở rộng (khuôn ch5 'quiet epistemic') + chuẩn hóa nhãn ch2/ch3: da3926a2 = Fusion & Rerank 11.321 từ/73.682 chars, cfbc638f = Retrieval Units 12.346 từ/82.425 chars (script r4–r9 gán nhãn SIZES hoán vị nhưng assert theo ID — đúng bản chất, đợt 11 đã chuẩn)
- [x] Đợt 12 — chốt chương (18/12: c6-r12-final-verify.mjs **126 PASS / 0 FAIL** — khuôn chốt 8 bước đủ: refs 125 mục liên tục [1]–[125] + khối [109]/[125] byte-khớp · 0 trích treo toàn sách (6 body 111·123·212·342·494·728 lượt + appendix) + 2 artifact (công thức CRAG fenced + prompt verbatim 0-100%) · appendix 125 chú giải khớp 0 lệch + 17 chú giải mới [109]–[125] đúng thứ tự + 7 datasets + P20 mới/cũ · render marked 9 section (6 body + refs + appendix + preface) · 0 Việt/CJK (preface chỉ 3 chữ ký tác giả) · 10 mục §6.1–§6.10 nguyên vẹn + 0 ###/trùng + outline ch0–ch3 + ch5 §5.1–§5.12 · body **20.443 từ** = intro 283 + 3.457·1.584·2.799·1.545·1.193·3.117·2.322·1.290·2.301·552 · ch0–ch5 nguyên vẹn từ+byte (7.184/6.357/11.321/12.346/21.020 · 50.036/42.782/73.682/82.425/143.222 chars) · preface 929 nguyên vẹn · sạch The Source 7 phần · 0 placeholder/TODO + nhóm gộp 131 đúng format · transition ch5→ch6→ch7 8/8 · khóa hồi quy đợt 11 đủ (CARD 29/29 + N-artifact 12/12 + P1–P19 19/19 + P20 + [11]=5 [121]=5 [116]≥6 + 42 probe hệ + baseline r1 159/159 + mảnh A–F 218/218 + dài 193/193 + skeleton 187/187 + guard 6/6 + vá shingle 4/4 + numcheck 0 số ngoài nguyên liệu + 17 quy tắc đặc thù + N-cấm 0/29 + dự trữ 6 cụm 0 lượt + ownership b2/b9 + non-lấn artifact 4 vùng + §6.7 không bảng reranker ch2 + shingle chéo ch0–ch5 = 0 + nội chương 10 mục = 0 + ch0 brief confidence + STAR-RAG 28%/22% 1 lần + FA_SEC + 7 pool đúng nguyên-lượng-lượt + floors trục card + 728 lượt/42 nguồn) · tỷ lệ cuối **91,9% core (22.256) / 70,2% toàn bộ (29.133)** · sàn cứng 18.000 đạt +2.443 · trần mềm 21.000 trong trần · băng đích 19.450–21.350 đạt · **bảng đích/đạt 10/10 ĐẠT 0 hụt 0 vượt** · phân bổ trích 126·49·107·79·40·108·80·41·98·0 · 0 ghi DB toàn đợt 12 (±0 body — thuần kiểm chứng + tư liệu) · KHÔNG xuất bản thử PDF/EPUB · commit + push origin/github + xác minh GitHub API + báo cáo TB bảng card 9 hệ trước/sau + bảng đích/đạt 10 mục · tổng body 6 chương 78.671 từ · toàn bản thảo 91.398 từ)

*Trạng thái 18/12: Đợt 1-12 XONG — CHƯƠNG 6 CHỐT (1: card+worklist 86 PASS · 2: body 6.490 từ 98 PASS · 3: map
[109]-[125] 64 PASS · 4: rà biên tập viên 226 điểm + numcheck 49/49 + card-check 105/105 + 20 vá →
6.495 từ 110 PASS · 5: mở rộng cụm A §6.1 904 → 3.457 từ 158 PASS · 6: mở rộng cụm B §6.2 681 →
1.584 + §6.5 438 → 1.193, body 10.706, verify 175 PASS · 7: mở rộng cụm C §6.3 780 → 2.799 +
§6.4 515 → 1.545, body 13.755, verify 206 PASS · 8: mở rộng cụm D §6.6 787 → 3.117, body 16.085,
verify 189 PASS · 9: mở rộng cụm E §6.7 633 → 2.322 + §6.8 371 → 1.290, body 18.693, verify 183
PASS · 10: mở rộng cụm F §6.9 TruthfulRAG 657 → 2.301 + §6.10 chốt 451 → 552, body 20.438, verify
185 PASS · 11: cổng sàn PASS +2.443, băng đích 19.450–21.350 đạt, KHÔNG cần 11b 衜 (dự trữ 6 cụm
GIỮ NGUYÊN) + gap-scan 9 hệ adjudication 29 probe đích + 12 N-artifact (9/9 mức 3, không hệ tụt)
+ vá lặp duy nhất shingle intro↔ch5 §5.12 (tham chiếu ngắn +5 từ — body 20.443, sát tâm 20.400)
+ shingle chéo ch0–ch5 = 0 + nội chương 10 mục = 0 + probes 120 PASS/0 FAIL — 6/6 cụm mở rộng
XONG đủ 10 mục đạt đích bảng 2.3, cumulative +13.948 từ trên skeleton 6.495, mốc ≥19.200 VƯỢT,
SÀN KHOÁN 18.000 vượt từ đợt 9 — đúng hình ch5 cùng kỳ · 12: chốt chương c6-r12-final-verify.mjs
**126 PASS / 0 FAIL** — khuôn chốt 8 bước đủ + khóa hồi quy đợt 11 toàn bộ + tỷ lệ cuối 91,9%
core (22.256) / 70,2% toàn bộ (29.133) + sàn cứng +2.443 + trần mềm 21.000 trong trần + bảng
đích/đạt 10/10 ĐẠT 0 hụt 0 vượt + 0 ghi DB (±0 body) — CHƯƠNG 6 CHỐT trọn 12/12 đợt, 6/6 chương
biên tập xong: body tổng 78.671 từ · toàn bản thảo 91.398 từ).
Tiếp theo: ch7 Routers, Active Retrieval & Agentic RAG (12 bài) — cùng khuôn 12 đợt + cổng sàn,
đo trước đặt băng khoán riêng theo phương pháp `c6-plan-measure.mjs`; sau đó ch8 Measuring
RAG (6 bài) · ch9 RAG Security (3 bài) cùng khuôn.*
