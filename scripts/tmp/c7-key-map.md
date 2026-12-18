# C7 KEY MAP — CHƯƠNG 7 ROUTERS, ACTIVE RETRIEVAL & AGENTIC RAG

## Header chốt (đọ đạc 18/12/2026 — c7-plan-measure.mjs → c7-plan-measure.txt)

Chapter: `420a037e-a2aa-433f-832a-42148f6a4a69` (order 6 · display **Chapter 7** · heading §7.x).
Kế hoạch: `c7-rounds-plan.md` (12 đợt + cổng sàn, TB duyệt 18/12 — commit fce3273).
Khuôn: c5/c6 12 đợt đã chạy trọn (ch5 21.020 · ch6 20.443 từ).

**12 bài gốc (core / toàn bộ — dump c7-r0-dump.mjs tự đối chiếu ±0 từng bài):**

| bài | tiêu đề | core | toàn bộ | heading core |
|---|---|---|---|---|
| b1 | Sparse Reading: Optimizing the Retrieval Phase in Deep Research Systems | 3.330 | 4.153 | 10 |
| b2 | Optimizing RAG: Question Complexity Routing and the Efficiency-Accuracy Trade-off | 1.895 | 2.680 | 9 |
| b3 | The Cost-Effectiveness of FLARE: Selective Retrieval in Multi-Step Reasoning | 2.391 | 2.810 | 8 |
| b4 | Beyond Flat Text Retrieval: How Agentic Frameworks and Subgraph Strategies Are Revolutionizing Knowledge Access | 1.557 | 2.115 | 5 |
| b5 | The Self-Route Mechanism: Optimizing Cost-Quality Trade-offs in Long-Context LLMs | 1.210 | 1.916 | 5 |
| b6 | StructRAG's Structural Routing: How Selecting the Right Data Structure Transforms Retrieval Performance | 1.497 | 2.105 | 6 |
| b7 | Self-Reflection in RAG: DRAGIN vs. FLARE in Dynamic Knowledge Acquisition | 3.403 | 4.075 | 6 |
| b8 | The Pause-Reason-Search-Resume Mechanism: Evaluating Search-o1's Mid-Chain Intervention | 2.027 | 2.663 | 5 |
| b9 | Self-Ask vs. ReAct: Divergent Paths in Reasoning Decomposition and Vulnerability to Misdirection | 2.150 | 2.413 | 5 |
| b10 | Semantic Caching in LLM Systems: Quantifying Efficiency Through Similarity Thresholds | 1.650 | 2.066 | 6 |
| b11 | Adaptive Retrieval Depth in Large-Scale RAG Systems: Balancing Efficiency and Complexity | 1.900 | 2.539 | 5 |
| b12 | Semantic Caching for LLMs: Balancing Efficiency and Precision in Query Matching | 1.354 | 1.985 | 6 |
| | TỔNG (12 bài — NẶNG NHẤT SÁCH) | **24.364** | **31.520** | **76** |

Body ch7 hiện **0 từ** (chưa ghi). Trích body 370 lượt / 85 duy nhất-từng-bài; **108 duy nhất
toàn bài** (thước kế hoạch — unique [n] toàn văn gồm nhãn refs) ±0.

**KHOÁN:** sàn **22.000 CỨNG** (90,3% core — sàn cao nhất sách; cổng đợt 11, thiếu là đợt 11b 衜)
· trần 25.000 mềm · đích thiết kế **23.300–24.900** · phân bổ 12 mục 23.050–24.600 + intro ~280.

**Refs state:** sách đã dùng hết **[1]–[125]** (References 125 mục nguyên vẹn — dump c7-r0-refs.txt);
nguồn mới **[126]+ chốt ở đợt 3 MỘT lần** (108 lượt trích duy nhất chưa gộp → ước 15–25 sau gộp;
rà đợt 1 liệt kê ~21 ứng viên MỚI: LRPLAN · Inner Monologue ×2bài · Theory-of-Mind ·
Autonomous-Agents-TCS · Time-Varying-Graph · Hierarchical-Agentic · SG2 · Agentic-Workflows-Robotic ·
Self-Verification-Limits · LATS · RAP-world-model · DeepStress · Monte-Carlo-Planning · NavGPT ·
Memory-Management · Evidence-Governed · GPTCache · ESSI ×2bài · QuantStream3D · BitDecoding-FP4
×2bài · Evolving-Infra); [1]–[125] tái dùng 100% (TRIO=[14] · MegaRAG=[84] · Read-Less-Solve-More
=[21] · ToG2.0=[12] · Simple-Is-Effective=[3] · FRAG=[37] · mmRAG=[18] · STAR-RAG=[6] · v.v. —
bảng đầy đủ cards-internal phần ch7; b12 trích [8] nhưng refs b12 thiếu entry [8] → map theo
title CommunityKG-RAG=[5], đợt 3 xử).

**OWNERSHIP 3 ĐIỂM LẶP ĐẶC THÙ CH7 (chốt đợt 1 — audit đợt 4 — shingle đợt 11):**
1. Cặp FLARE b3/b7: b3 FLARE card chính §7.4 (IRCoT baseline + cost 40-60% ops + budget loop
   $0.10/$1.00/10-ops + $200-300K ví dụ); b7 DRAGIN card chính + MỌI so sánh DRAGIN-vs-FLARE +
   FLARE token-level confidence SÂU ĐÚNG 1 LẦN ở §7.5; số cost mỗi bên không lặp mục kia
   (+40-60% DRAGIN · +20-30% FLARE chỉ §7.5).
2. Cặp semantic caching b10/b12: hợp nhất 1 mục §7.11; b10 = định lượng (sweet-spot 0.7-0.8 ·
   mmRAG 40-60% calibrated · memory architecture); b12 = matching (công thức cosine — artifact
   thật) + precision trade-offs (0.7-0.9) + implementation challenges; 0 shingle.
3. ReSearch xuyên chương: mảng deep-research/research-read-synthesis/sparse-reading card chính
   §7.10 (b1 nuôi); các mục khác tham chiếu ngắn. TÊN HỆ "ReSearch" 0 bằng chứng case-sensitive
   (kế hoạch "206 lượt/b1 104" = dương tính giả từ thường "research" — đo dump 208/106) —
   KHÔNG name-drop; quy tắc áp cho MẢNG.

**Cross-chapter (chi tiết c7-r0-crosschapter.txt):** 8/11 hệ 0 hit trong ch0–ch5 (lần đầu vào
sách); 3 diện chạm giữ nguyên — StructRAG name-mention 1 câu ch0 §1.5 [7]; agentic-retrieval =
spectrum position ch0 §1.6 [24]; sparse-reading có đoạn ch3 §4.3 [21] (góc unit-reading —
ch7 §7.10 dùng số liệu b1 riêng 70%/60-70%/60%, không lặp ch3 50-60%/90%/50-70% + ch6 §6.1
"60% token savings"); 0 chương cũ cần sửa; 7 cờ shingle giao đợt 11; hẹn transition: ch0 §1.8 +
ch6 §6.10 + ch6 §6.5 stopping-point.

**BẢNG 12 ĐỢT (kế hoạch c7-rounds-plan.md — mỗi đợt trọn 1 phiên, KHÔNG gộp):**

| đợt | việc | băng |
|---|---|---|
| 1 | rà nguyên liệu + card 15 ô × 11 hệ + worklist gắn đích từ + ownership + cross-chapter | 0 (KHÔNG ghi DB) |
| 2 | body 12 mục §7.1–§7.12 theo card + intro ~280 | 5.500–6.500 |
| 3 | chốt [126]+ map MỘT lần | ±0 |
| 4 | rà biên tập viên + numcheck + card-check vòng 1 + audit ownership + transition | +0–300 |
| 5 | cụm 1 Routing §7.1+§7.2+§7.3 (b2+b5+b6 core 4.602) | +3.000–3.400 |
| 6 | cụm 2 mid-chain §7.4+§7.6 (b3+b8 core 4.418) | +3.000–3.400 |
| 7 | cụm 3 DRAGIN §7.5 (b7 3.403 — bài lớn nhất) | +2.500–2.800 |
| 8 | cụm 4 agentic decomposition §7.8+§7.9 (b9+b4 3.707) | +2.500–2.900 |
| 9 | cụm 5 deep research §7.10 (b1 3.330) | +2.500–2.800 |
| 10 | cụm 6 efficiency §7.7+§7.11+§7.12 (b11+b10+b12 4.904) | +3.100–3.500 |
| 11 | cổng sàn ≥22.000 + card-check vòng 2 + gap-scan 11 hệ + rà lặp chéo + probes (thiếu → 11b 衜) | +0 (hoặc 衜) |
| 12 | chốt chương: verify khuôn 8 bước + tỷ lệ cuối + bảng đích/đạt + commit/push | ±0 |

---

## ĐỢT 1 (18/12/2026) — rà nguyên liệu + card nội bộ 11 hệ + worklist gắn đích + ownership 3 điểm + cross-chapter (KHÔNG ghi DB)

### Sản phẩm đợt 1
| tư liệu | nội dung chính |
|---|---|
| `c7-r0-dump.mjs` → `c7-r0-bodies.txt` (254KB) · `c7-r0-structure.txt` · `c7-r0-refs.txt` · `c7-r0-edited-chapters.txt` (531KB) | dump 12 bài toàn văn tự đối chiếu **±0 từng bài** (core 24.364 / toàn bộ 31.520; 108 duy nhất toàn bài ±0) · heading core 12 bài (76 — kế hoạch ghi "~85" là đếm dư heading Appendix/Datasets 10/12 bài) · References sách 125 mục + body 6 chương đã biên tập (7.184 · 6.357 · 11.321 · 12.346 · 21.020 · 20.443 từ) |
| `cards-internal.md` phần "CHƯƠNG 7" (APPEND — ch0–ch6 nguyên vẹn) | **11 hệ chính × 15 ô = 131 F + 34 N** (4 F* văn xuôi; 1 ô artifact thật: b12 ô 6 công thức cosine `similarity = (A · B) / (||A|| × ||B||)`; ô 7 N toàn bộ — 0 prompt template) · 7 hệ phụ tầng đoạn (IRCoT · subgraph · orchestration · threshold determinants · pause-resume · budget control · similarity-threshold optimization) · X cross-chapter (PseudoAct 0 bằng chứng → giữ mức 2 ch1, hủy chú "card chính ch7" của ch6; STAR-RAG 28% cấm; MegaRAG [84] được nêu 1-2 câu §7.9) · N 0-bằng-chứng (ReSearch-dương-tính-giả 206/104=208/106 đo lại · GPTCache 0 name · RouteLLM/Search-R1/Reflexion... 0 nhắc) · số liệu chốt + số kép 40-60% (7 claim) · 20-30% (3 claim) · b2 cặp 35% · quyết định ownership + heading-con mapping 8 mục |
| `c7-r0-worklist.md` | bảng phân bổ 12 mục (skeleton 5.480–6.090 → đích 23.050–24.600 + intro ~280 khớp bảng 2.3) · 6 cụm đợt 5–10 core cộng đúng 24.364 (4.602+4.418+3.403+3.707+3.330+4.904) · **78 khối ### gắn đích từ từng khối + trích bN[n]→số + ƯU C/V/T** (block sums: §7.1 1.800–1.890 · §7.2 1.100–1.190 · §7.3 1.404–1.494 · §7.4 2.200–2.344 · §7.5 3.102–3.294 · §7.6 1.900–1.995 · §7.7 1.800–1.895 · §7.8 2.000–2.095 · §7.9 1.450–1.545 · §7.10 3.050–3.240 · §7.11 2.700–2.892 · §7.12 550–650 — tổng 23.056–24.524) · phần skeleton đợt 2 + đợt 3 + đợt 4 + dự trữ 衜 ~1.100–1.300 từ 6 cụm |
| `c7-r0-crosschapter.txt` | quét 11 hệ (+ alias) trong body 6 chương: 8 hệ 0 hit; StructRAG 1 câu ch0 §1.5; adaptive-retrieval/sparse-reading đoạn ch3 §4.3; agentic 13 lượt ch0; quyết định "card chính ch7, chỗ cũ giữ tham chiếu ngắn, KHÔNG đụng chương cũ" cho cả 11; 3 mầm hẹn transition + 7 cờ shingle đợt 11 |
| `c7-r0-verify.mjs` → `c7-r0-verify-output.txt` | verify đợt 1: kết quả ở dòng KẾT QUẢ cuối file output |
| `c7-rounds-plan.md` §8 | ô "Đợt 1" tick [x] |

### Chỉ số chính + quyết định
- **Card:** 11 hệ × 15 ô = 165 ô: **131 F + 34 N** (0 K/P/X trong bảng chính); đầy nhất StructRAG
  14 F; mỏng nhất Agentic-Retrieval-Frameworks 9 F (b4 không có số liệu latency/cost/metrics —
  N hợp lệ theo mức nguồn); card cặp Self-Ask-vs-ReAct 15 ô song song (b9 chỉ 1 nguồn body
  [3]→[24]).
- **Sửa giả định kế hoạch (3 điểm, tiền lệ ch5/ch6):** (1) heading con thực tế **76** chứ không
  "~85/87" — kế hoạch đếm dư heading Research Appendix/Datasets 10/12 bài, worklist map đủ 76
  heading core; (2) "ReSearch 206 lượt (b1: 104)" = dương tính giả từ thường "research" (đo lại
  208/106) — tên hệ 0 bằng chứng, KHÔNG name-drop, quy tắc 3 áp cho mảng deep-research; (3)
  PseudoAct 0 bằng chứng trong 12 bài → giữ mức 2 ch1 §2.3, hủy chú "card chính ch7" của ch6.
- **Số kép chốt:** "40-60%" 7 claim toàn sách (ch6 2 + ch7 5) mỗi mục đúng 1 lần kèm trích
  riêng; "20-30%" 3 claim ch7; b2 2 con "35%" (enterprise [8] vs IoT [44]); dải ngưỡng caching
  0.7-0.8 (b10/[18]) ≠ 0.7-0.9 (b12/ESSI MỚI) — ghi đúng mỗi nguồn; FLARE mở rộng tên 2 phiên
  bản b3 "Retrieve After Reasoning" / b7 "Forward-Looking Active Retrieval" — giữ nguyên văn
  từng nguồn.
- **Nguồn:** ~21 ứng viên MỚI cho [126]+ (đợt 3); ~34 nguồn tái dùng giữ số thật; 1 lỗi trích
  trong bài gốc b12 ([8] không tồn tại trong refs b12 → map theo title [5]).
- **DB:** đợt 1 KHÔNG ghi gì — body:ch7 0 từ; 12 bài + References 125 + body 6 chương cũ
  nguyên vẹn (verify đọc lại toàn bộ).

### Đợt kế (2): biên tập hợp nhất 12 bài → body 12 mục §7.1–§7.12 viết THEO card
- Input: `c7-r0-worklist.md` (mỗi khối gắn đích từ) + cards-internal ch7 + `c7-r0-bodies.txt`.
- Band 5.500–6.500 (floor 5.480–6.090); intro ~280 đón 3 mầm hẹn; mọi ô F baseline ≥1 câu;
  nguồn mới {{ch7-n}} theo first-appearance; tái dùng [1]–[125] giữ số thật.
- Ghi DB: `c7-r1-draft.md` → `c7-r1-finalize.mjs` guard idempotent + backup + rollback (khuôn
  c6-r1); verify `c7-r1-verify.mjs` (khuôn c6-r1: cấu trúc + trích + probes 11 hệ + phụ hệ +
  chống lặp số kép + ownership probes).
