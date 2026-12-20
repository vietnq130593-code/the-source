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

---

## ĐỢT 2 (18/12/2026) — body 12 mục §7.1–§7.12 ghi DB (c7-r1-finalize.mjs · verify 116 PASS / 0 FAIL)

Body:ch7 = **6.421 từ** (band đợt 2 5.500–6.500 · floor worklist 5.480–6.090 — vượt floor vì 131 ô F
baseline đủ sâu mọi hệ + 7 phụ hệ tầng đoạn; nội dung quyết định trong band; đích cuối vẫn bảng 2.3,
đợt 5–10 mở rộng từ actual). Chapter #6 "Routers, Active Retrieval & Agentic RAG" nguyên vẹn;
References/Appendix KHÔNG đụng (refs vẫn 125). Section body:ch7 tạo MỚI (upsert — trước đợt 2 = 0 từ).

### Sản phẩm đợt 2
| tư liệu | nội dung |
|---|---|
| `c7-r1-part1..4.md` → `c7-r1-draft.md` | part1 intro+§7.1–§7.3 · part2 §7.4–§7.6 · part3 §7.7–§7.9 · part4 §7.10–§7.12 — body 12 mục viết THEO card: intro KHÔNG heading "The One-Size-Fits-All Problem" đón 3 mầm hẹn · 1 artifact thật (b12 ô 6 công thức fenced `similarity = (A · B) / (||A|| × ||B||)`) · English toàn văn · 0 ký tự Việt/CJK · 0 heading ### · 12 heading `## 7.N` đúng thứ tự |
| `c7-r1-finalize.mjs` (khuôn c6-r1) | guard: cấu trúc 12 mục + placeholder 1..18 first-appearance + 0 Việt/CJK + band 5.500–6.500 + trích không treo/không vượt [125] + idempotent 3 nhánh (byte-khớp → thoát; đã ghi LỆCH draft → cảnh báo ghi bản sửa; >0 từ thiếu §7.12 → dừng điều tra) + backup `c7-r1-body-backup.md` (0 từ) + upsert MỘT section body:ch7 + verify sau ghi (byte-khớp ĐÚNG) + chapter title /Routers/ order 6 |
| `c7-r1-verify.mjs` → `c7-r1-verify-output.txt` | **116 PASS / 0 FAIL**: DB byte-khớp + 13 mục trong dung sai skeleton ±15% + cấu trúc + **131 ô F đủ baseline (probe từng ô từng hệ)** + 7 phụ hệ đúng mục + ownership 3 điểm + 3 mầm hẹn mỗi mầm 1 lần + trích (282 lượt tái dùng 35 nguồn ≤[125] · 0 treo · placeholder 51 lượt/18 nguồn first-appearance) + 9 điểm map đặc biệt + số kép (40-60% 5 claim · 20-30% 3 claim · 2 con 35% · 2 dải 0.7-x · FLARE 2 tên mở rộng) + 20 tên 0-bằng-chứng 0 name-drop + DB nguyên vẹn (refs 125 · body 6 chương 7.184/6.357/11.321/12.346/21.020/20.443) + idempotent lần 2 + **0 shingle 10-từ §7.4↔§7.5 + 0 shingle 2 mảng b10/b12 §7.11** |

### Phân bố actual từng mục (từ · lượt trích — verify dùng cả từ heading, ±15% dung sai)
| mục | skeleton đợt 2 | actual | ghi chú |
|---|---|---|---|
| intro | 260–290 | **274** · 0 trích | 3 mầm hẹn đúng 1 lần mỗi mầm |
| §7.1 | 400–450 | **514** · 40 | +14% — 12 ô F + mảng emerging/applications dày |
| §7.2 | 250–280 | **321** · 25 | +15% — 11 ô F + phụ hệ threshold determinants 3 yếu tố |
| §7.3 | 310–350 | **401** · 21 | +15% — 14 ô F (đầy nhất chương) |
| §7.4 | 490–540 | **586** · 31 | +9% — 12 ô F + IRCoT baseline + budget control |
| §7.5 | 690–760 | **760** · 45 | trong range — 12 ô F + mọi mảng so sánh + token-level |
| §7.6 | 420–470 | **421** · 20 | trong range — 12 ô F + pause-resume pattern |
| §7.7 | 400–440 | **503** · 38 | +14% — 12 ô F + measuring complexity |
| §7.8 | 440–490 | **536** · 18 | +9% — 11 ô F card cặp |
| §7.9 | 320–350 | **350** · 24 | trong range — 9 ô F + subgraph tầng đoạn |
| §7.10 | 680–750 | **764** · 31 | +2% — 13 ô F + orchestration + planning |
| §7.11 | 600–670 | **730** · 40 | +9% — 13 ô F + 2 mảng b10/b12 + công thức + threshold-opt |
| §7.12 | 220–250 | **261** · 0 | +4% — chốt + transition ch8, tổng hợp không trích mới |
| | | **6.421** | band 5.500–6.500 ĐẠT |

### MAPPING {{ch7-n}} → nguồn gốc (18 nguồn MỚI — đợt 3 map [126]+ MỘT lần THEO ĐÚNG THỨ TỰ NÀY)
| placeholder | nguồn gốc | nhà tự nhiên trong body | ghi chú |
|---|---|---|---|
| {{ch7-1}} | b2[13] Autonomous-Agents-TCS | §7.1 error 3-5× + power-law + self-improving | |
| {{ch7-2}} | b5[8] Self-Verification-Limits | §7.2 drift probability + open-ended | |
| {{ch7-3}} | b5[7] Agentic-Workflows-Robotic | §7.2 propagate errors false reliability | |
| {{ch7-4}} | b8[1] LATS | §7.6 architecture + statistically significant | |
| {{ch7-5}} | b1[6]=b8[5] Inner Monologue | §7.6 finer granularity + §7.10 planning | **2 bài chung 1 số** — 0 name-drop (chỉ trích thuần) |
| {{ch7-6}} | b8[3] DeepStress | §7.6 mid-chain recovery + overhead | |
| {{ch7-7}} | b8[2] RAP-world-model | §7.6 benchmarks math+planning | |
| {{ch7-8}} | b8[4] Monte-Carlo-Planning | §7.6 generalizability + efficiency future | |
| {{ch7-9}} | b8[8] Memory-Management | §7.6 search bias | |
| {{ch7-10}} | b8[6] NavGPT | §7.6 multimodal future | |
| {{ch7-11}} | b4[9] SG2 | §7.9 scene-graph multi-agent modules | 0 name-drop |
| {{ch7-12}} | b1[4] LRPLAN | §7.10 single-agent + budget-constrained | 0 name-drop |
| {{ch7-13}} | b1[7] Theory-of-Mind | §7.10 multi-agent role allocation | 0 name-drop |
| {{ch7-14}} | b10[10]=b12[4] BitDecoding-FP4 | §7.11 KV quantization (được phép nêu tên) | **2 bài chung 1 số** |
| {{ch7-15}} | b10[7] QuantStream3D | §7.11 geometry-aligned quantization | được phép nêu tên |
| {{ch7-16}} | b10[6]=b12[1] ESSI | §7.11 dynamic thresholds + matching + SAE | **2 bài chung 1 số** — được phép nêu tên |
| {{ch7-17}} | b12[2] → GPTCache (content-map) | §7.11 "up to 40-60% high query similarity" | **LƯU Ý ĐỢT 3**: nhãn b10[4] là GPTCache nhưng câu b10[4] ("Modular benchmarks like mmRAG... properly calibrated") map theo nội dung → [18]; GPTCache thực enters qua b12[2] ("Quantitative studies... up to 40-60%... [2]" — nhãn MemOnce, map theo nội dung GPTCache); 0 name-drop |
| {{ch7-18}} | b12[5] Evolving-Infra | §7.11 dynamic adjustment + agent-adaptive serving | 0 name-drop |

**Ứng viên MỚI KHÔNG dùng đợt 2 (refs-only trong nguyên liệu — cấm trích treo; đợt 3 KHÔNG đánh số,
để dành 衜 dự trữ nếu đợt 5–10/11b cần):** b3[8] Time-Varying-Graph · b3[9] Hierarchical-Agentic
(0 trích body b3 — dự trữ cụm 2) · b9[6] Evidence-Governed (0 trích body b9 — dự trữ cụm 4) ·
b5[4] What-Must-a-Model-Tell → [121] tái dùng nếu dùng (0 trích body b5).

### Tái dùng [1]–[125] (282 lượt / 35 nguồn — giữ số thật trong body)
[1] ICEI · [3] Simple-Is-Effective · [4] StructuGraphRAG · [5] CommunityKG-RAG · [6] STAR-RAG ·
[8] enterprise-KG · [9] SimGRAG · [12] ToG2.0 · [13] TruthfulRAG · [14] TRIO · [15] mKG-RAG ·
[16] Agentic-AI-Architectures · [18] mmRAG · [20] Incentivizing-Self-Learning · [21] Read-Less ·
[22] CobbleAI · [23] MemOnce · [24] Survey-of-Agentic-Reasoning · [28] Temporal-Causal ·
[29] Beyond-Leaderboard · [37] FRAG · [39] ReCAP · [40] KA-RAG · [41] KG-Anchored · [44] IoT ·
[61] Talk2Doc · [65] SkinMind · [75] ToR-RAG · [81] Multi-Armed-Bandit · [83] Topology-Hub-OT ·
[84] MegaRAG · [95] Embodied-Harness · [97] Tutoring · [108] Best-Practices-KG · [115] Telecom.

Điểm map đặc biệt đã verify đúng chỗ: TRIO [14] §7.1 (b2[1]) + §7.9 (b4[8]) · b1[1]→[21] §7.10 ·
b6[3]→[75] §7.3 · b10[4]→[18] §7.11 · MemOnce [23] §7.2+§7.11 (b5[2]/b10[8]/b12[2,3]) ·
Simple-Is-Effective [3] 6 mục (b2[6]/b3[2]/b4[2,3]/b5[10]/b7[2,3]/b11[4]) · b12 trích "[8]" → [5]
CommunityKG-RAG §7.11 (refs b12 thiếu entry [8] — map theo title, verify probe "community
structures to refine similarity assessments [5]") · MegaRAG [84] §7.9 (1 câu name-evidence) ·
**b2[8] → [41] KG-Anchored** (b2 refs thiếu entry [7]/[8]; [8] map theo title KG-Anchored power
system documents — dùng cho cả "power systems" §7.1 domain + "topic modelling anchored on a
knowledge graph" §7.1 emerging).

### OWNERSHIP 3 ĐIỂM — trạng thái sau đợt 2 (verify probe từng điểm)
1. **Cặp FLARE b3/b7 GIỮ**: §7.4 card chính (IRCoT baseline N-ops + 40-60% ops [12] + 2-5% +
   $0.10/$1.00/10-ops [37] + $200-300K [12]) — 0 "DRAGIN", 0 "Forward-Looking", "token-level"
   đúng 1 (liệt kê chỉ báo) + 1 câu tham chiếu ngắn "the one Section 7.5 takes up in depth";
   §7.5 sở hữu DRAGIN card + MỌI so sánh (scope/granularity/computational/knowledge-types +
   "neither approach wins outright") + token-level sâu (b7 "Forward-Looking Active Retrieval" —
   khác b3 "Retrieve After Reasoning", giữ nguyên văn từng nguồn) + cost b7 (+40-60%/+20-30%/30%
   hybrid chỉ §7.5); **0 shingle 10-từ §7.4↔§7.5**.
2. **Cặp caching b10/b12 GIỮ**: §7.11 hợp nhất 2 mảng phân rõ — b10 trước (định lượng: sweet spot
   0.7-0.8 [18] + 40-60% calibrated [18] + memory + protocols), b12 sau (matching: vector + công
   thức cosine artifact + SAE; precision: 0.7-0.9 + off-topic/false-positives; implementation:
   overhead + KV-quantization + agent-adaptive); 2 con 40-60% đúng 2 nguồn riêng ([18] vs
   {{ch7-17}} GPTCache); 2 dải 0.7-x không gộp; **0 shingle 10-từ giữa 2 mảng**.
3. **ReSearch GIỮ**: literal "ReSearch" = 0 toàn body; mảng research-read-synthesis/sparse
   reading sâu duy nhất §7.10 (1 cụm "research-read-synthesis"); các mục khác 0 cơ chế lặp;
   0 name-drop 20 tên 0-bằng-chứng (PseudoAct/GPTCache/ToR-RAG/Inner Monologue/LATS/NavGPT/
   DeepStress/RAP/Monte-Carlo/SG2/LRPLAN/Theory-of-Mind/Evolving-Infra/Self-Verification-Limits/
   Autonomous-Agents-TCS/Agentic-Workflows-Robotic — chỉ trích thuần placeholder).

### 3 MẦM HẸN intro (mỗi mầm đúng 1 lần — verify probe)
1. ch0 §1.8 intervention map: "routers, active retrieval, and agentic control" ✓
2. ch6 §6.10 handoff: "from correcting retrieval to deciding retrieval" ✓
3. ch6 §6.5 stopping point: "how much retrieval to attempt before the loop even starts is a
   routing question" ✓ (diễn lại bằng từ khác để tránh shingle chéo ch6 — 7 từ chung < 10)
§7.12 transition ch8 đúng 1 hướng: "Chapter 8's opening material: measuring RAG" ✓

### Số kép + số đặc thù đã khóa đợt 2 (numcheck đợt 4 đối chiếu lại)
- "40-60%" 6 lần string = 5 claim (§7.1 latency [14] · §7.4 ops [12] · §7.5 gen-time [12] ·
  §7.11 calibrated [18] + §7.11 high-similarity {{ch7-17}}) + 1 ledger re-quote §7.12 (không trích
  mới); §7.4 dòng "resources" viết "40 to 60 percent" để giữ 1 string/claim.
- "20-30%" đúng 3 (§7.1 [14] · §7.3 [75,13] · §7.5 [3]) · 2 con 35% (enterprise [8] vs IoT [44])
  mỗi con 1 lần · dải 0.7-0.8 đúng 1 + 0.7-0.9 đúng 1 · 3-5 times §7.1 + ledger §7.12 ·
  CobbleAI 40% [22] + adaptive 40% [6] khác nguồn · §7.10 60-70%/70%/60% [21] — 0 lặp ch3
  (50-60%/90%/50-70%) + 0 lặp ch6 ("token savings").

### Đợt kế (3): dồn 18 placeholder → [126]+ MỘT lần
- Input: bảng mapping trên + `c7-r0-refs.txt` (gộp trùng title/DOI; Inner Monologue 2 bài 1 số ·
  BitDecoding-FP4 2 bài 1 số · ESSI 2 bài 1 số; khớp first-appearance → đánh [126]…[143] liên tục)
  — khuôn c6-r2/c5-r2-finalize.
- Đồng bộ References + Appendix ch7 + body trong MỘT lần ghi; verify đánh số liên tục toàn sách
  [1]–[143], 0 trích treo, chú giải khớp, first-appearance đúng.
- Sau đợt 3: đợt 4 rà biên tập viên (chuẩn đối chiếu = đích bảng 2.3 từng mục) + numcheck +
  card-check vòng 1 + **audit ownership 3 điểm** (verify đợt 2 đã đặt probe sẵn) + transition audit.
- Lưu ý đợt 3: 4 ứng viên refs-only (b3[8] · b3[9] · b9[6] · b5[4]→[121]) KHÔNG đánh số — chờ
  đợt mở rộng/衜 có nhà tự nhiên mới vào.

---

## ĐỢT 3 (18/12/2026) — chốt [126]–[143] map MỘT lần (c7-r2-finalize.mjs · verify 58 PASS / 0 FAIL)

Đồng bộ References + Appendix + body:ch7 trong MỘT lần ghi (thứ tự khuôn c6-r2: body → references
→ appendix; guard idempotent + backup 3 section vào `c7-r2-backups/`). Map group-based
`{{ch7-n}}` → `[125+n]` theo first-appearance 1→18 thẳng → **[126]–[143] liên tục**. Body
**±0 từ (6.421 trước = sau)**. Tổng trích body sau map **333 lượt / 53 nguồn** (282 tái dùng
giữ số thật + 51 mới). Idempotent: finalize lần 2 thoát 'ĐÃ GHI', 3 section byte không đổi.

### Sản phẩm đợt 3
| tư liệu | nội dung |
|---|---|
| `c7-r2-precheck.mjs` | **24 PASS**: body == draft đợt 2 (byte) · 6.421 từ · placeholder 51 lượt/18 nguồn first-appearance 1→18 · cơ cấu bracket đo thực **solo 34 · grpStart 4 · grpEnd 3 · mid 1 · pair 4 · bare 0** (46 nhóm bracket chứa đúng 51 lượt) · phân bổ §7.1:3 · §7.2:3 · §7.6:17 · §7.9:1 · §7.10:6 · §7.11:21 (intro/§7.12: 0) · khối chèn 18 mục + 18 chú giải + 0 Việt/CJK · 18 nguồn mới **0 title/0 DOI trùng refs cũ** (88 DOI/125 title) · 13 DOI đúng danh sách · trích tái dùng 282 lượt/35 nguồn · 0 treo · 0 trích >[125] |
| `c7-r2-refs-block.md` + `c7-r2-appendix-block.md` (viết + pre-check xong bởi tiến trình chính — KHÔNG sửa) | refs: heading `## Chapter 7 — Routers, Active Retrieval & Agentic RAG` + 18 entry [126]–[143] liên tục (13 DOI · 5 không DOI) · appendix: heading + đoạn mở + `### Annotated sources` (18 chú giải `**[n] Title.**` khớp refs 18/18 byte) + `### Datasets and evaluation metrics` (6 đoạn bold-topic) |
| `c7-r2-finalize.mjs` (khuôn c6-r2-finalize, giữ đầu đủ thứ tự guard) | validate khối chèn (heading + 18 mục + 18 chú giải khớp title + 13 DOI đúng danh sách + 0 CJK) → đọc DB 3 section → guard idempotent → validate body (6.421 · 51 lượt/18 nguồn · first-appearance 1→18 · trích ≤[125] 0 treo) → refs0 125 liên tục + CHƯA có "## Chapter 7" (có → throw) · appendix0 CHƯA có → map group-based [125+n] (46 nhóm/51 lượt + 0 trần) → body1 ±0 từ → kiểm 18 nguồn [126]–[143]/51 lượt/0 ngoài [1]–[143] → refs1 = refs0.trimEnd()+"\n\n"+block (143 liên tục không trùng) · appendix1 ghép → backup 3 section → **GHI MỘT LẦN 3 section** → verify sau ghi byte-khớp 3/3 + chapter title /Routers/ order 6 |
| `c7-r2-verify.mjs` → `c7-r2-verify-output.txt` | **58 PASS / 0 FAIL** (6 nhóm: refs 14 · appendix 11 · body 24 · toàn sách 5 · diff 2 · idempotent 2): refs 143 liên tục/không trùng + khối ch7 đúng 1 lần + 13 DOI đúng + 5 không DOI đúng [131,139,140,141,143] + DOI toàn sách 101 distinct + appendix 7 khối + 18 chú giải khớp 18/18 + chú giải cũ nguyên vẹn (spot-check [1] khối Ch1 · [109] khối Ch6) + body 6.421 ±0 + 0 placeholder + 333/53 + spot-check nhà 6/6 + 0 treo toàn sách + 7 chương đúng 7.184/6.357/11.321/12.346/21.020/20.443/6.421 + preface 929 + **diff backup↔DB đúng 51 chỗ, chỉ placeholder thành số [125+n]** + finalize lần 2 'ĐÃ GHI' 3 section byte không đổi |
| `c7-r2-backups/` | `body-before-map.md` (6.421 từ + 51 placeholder) · `references-125.md` · `appendix-6chuong.md` — rollback: ghi lại file tương ứng nếu cần |

### Bảng 18 số [126]–[143] (placeholder → nguồn gốc → title rút gọn → nhà · lượt)
| số | placeholder | nguồn gốc | title rút gọn (venue · DOI) | nhà | lượt |
|---|---|---|---|---|---|
| [126] | {{ch7-1}} | b2[13] Autonomous-Agents-TCS | Autonomous Agents Based on LLMs: Reasoning Strategies and Multi-Agent Interaction (Transactions on Computing Science 2026 · DOI) | §7.1 | 3 |
| [127] | {{ch7-2}} | b5[8] Self-Verification-Limits | On the Self-Verification Limitations of LLMs on Reasoning and Planning Tasks (arXiv 2024 · DOI) | §7.2 | 2 |
| [128] | {{ch7-3}} | b5[7] Agentic-Workflows-Robotic | Agentic Workflows for Improving LLM Reasoning in Robotic Object-Centered Planning (Robotics 2025 · DOI) | §7.2 | 1 |
| [129] | {{ch7-4}} | b8[1] LATS | Language Agent Tree Search Unifies Reasoning Acting and Planning in Language Models (arXiv 2023 · DOI) | §7.6 | 7 |
| [130] | {{ch7-5}} | **b1[6]=b8[5] Inner Monologue — 2 bài 1 số** | Inner Monologue: Embodied Reasoning through Planning with Language Models (arXiv 2022 · DOI) | §7.6 + §7.10 | 3 |
| [131] | {{ch7-6}} | b8[3] DeepStress | DeepStress: Stress-Testing Deep Search Agents (Hugging Face Papers 2026 · không DOI) | §7.6 | 3 |
| [132] | {{ch7-7}} | b8[2] RAP-world-model | Reasoning with Language Model is Planning with World Model (EMNLP 2023 · DOI) | §7.6 | 1 |
| [133] | {{ch7-8}} | b8[4] Monte-Carlo-Planning | Monte Carlo Planning with LLM for Text-Based Game Agents (ICLR 2025 · DOI) | §7.6 | 2 |
| [134] | {{ch7-9}} | b8[8] Memory-Management | Research on Memory Management and Dynamic Reasoning Methods for Intelligent Agents Based on LLMs (Engineering Advances 2026 · DOI) | §7.6 | 1 |
| [135] | {{ch7-10}} | b8[6] NavGPT | NavGPT: Explicit Reasoning in Vision-and-Language Navigation with LLMs (AAAI 2024 · DOI) | §7.6 | 1 |
| [136] | {{ch7-11}} | b4[9] SG2 | Schema-Guided Scene-Graph Reasoning Based on Multi-Agent LLM System (AAAI 2025 · DOI) | §7.9 | 1 |
| [137] | {{ch7-12}} | b1[4] LRPLAN | LRPLAN: Multi-Agent Collaboration of LLM and Reasoning Models for Planning with Implicit & Explicit Constraints (Findings of EMNLP 2025 · DOI) | §7.10 | 3 |
| [138] | {{ch7-13}} | b1[7] Theory-of-Mind | Theory of Mind for Multi-Agent Collaboration via LLMs (EMNLP 2023 · DOI) | §7.10 | 2 |
| [139] | {{ch7-14}} | **b10[10]=b12[4] BitDecoding-FP4 — 2 bài 1 số** | BitDecoding-FP4: Native FP4 KV Cache Decoding via Algorithm-System Co-Design (Hugging Face Papers 2026 · không DOI) | §7.11 | 4 |
| [140] | {{ch7-15}} | b10[7] QuantStream3D | QuantStream3D: Geometry-Aligned Low-Bit KV Cache Quantization for Streaming Visual Geometry Transformers (arXiv 2026 · không DOI) | §7.11 | 1 |
| [141] | {{ch7-16}} | **b10[6]=b12[1] ESSI — 2 bài 1 số** | ESSI: Computationally Efficient Semantic Search for Sparse Autoencoder Concepts (arXiv 2026 · không DOI) | §7.11 | 11 |
| [142] | {{ch7-17}} | b12[2] → GPTCache (content-map) | GPTCache: An Open-Source Semantic Cache for LLM Applications Enabling Faster Answers and Safer Inference (NLPOSS Workshop @ EMNLP 2023 · DOI) | §7.11 | 2 |
| [143] | {{ch7-18}} | b12[5] Evolving-Infra | Evolving Infra: Agent-Adaptive LLM Serving at Scale (Hugging Face Papers 2026 · không DOI) | §7.11 | 3 |

### Cơ cấu map + DOI + điểm đặc biệt
- **Cơ cấu map:** 51 lượt = **grp 51** (46 nhóm bracket: solo 34 · grpStart 4 · grpEnd 3 ·
  mid 1 · pair 4) + **bare 0** · diff backup↔DB: đúng 51 chỗ đổi, mỗi chỗ 1 placeholder →
  đúng số [125+n], phần còn lại byte-khớp · lượt từng nguồn {126:3 · 127:2 · 128:1 · 129:7 ·
  130:3 · 131:3 · 132:1 · 133:2 · 134:1 · 135:1 · 136:1 · 137:3 · 138:2 · 139:4 · 140:1 ·
  141:11 · 142:2 · 143:3}.
- **DOI:** 13 entry có DOI [126]-[130], [132]-[138], [142] · 5 entry không DOI [131], [139],
  [140], [141], [143] (3 Hugging Face Papers 2026 + 2 arXiv 2026) — không bịa DOI · DOI toàn
  sách **101 distinct** (88 cũ + 13 mới), 0 trùng.
- **3 nguồn 2-bài-chung-1-số:** [130] Inner Monologue b1[6]=b8[5] (mid-chain §7.6 +
  deep-research §7.10) · [139] BitDecoding-FP4 b10[10]=b12[4] (cặp caching §7.11) · [141]
  ESSI b10[6]=b12[1] (cặp caching §7.11 — nhiều lượt nhất 11).
- **GPTCache content-map [142]:** citation lấy từ nhãn b10[4] (nhãn GPTCache), câu trích nằm ở
  b12[2]; b12[2] nhãn MemOnce trùng nguồn [23] đã có — nội dung câu "up to 40-60% high
  query-similarity" map theo GPTCache → [142], nhãn MemOnce tái dùng [23] riêng (verify đợt 2
  probe §7.2+§7.11) · 0 name-drop.
- **3 ứng viên refs-only KHÔNG đánh số:** b3[8] Time-Varying-Graph · b3[9] Hierarchical-Agentic ·
  b9[6] Evidence-Governed — còn **衜** dự trữ (đợt 5–10 mở rộng / 11b nếu có nhà tự nhiên) ·
  riêng b5[4] What-Must-a-Model-Tell nếu dùng → tái dùng [121] (0 trích body b5).

### Trạng thái toàn sách sau đợt 3
References **143 mục liên tục [1]–[143]** không trùng (7 khối chương đúng thứ tự) · appendix
**7 khối chương** — khối ch7: 18 chú giải khớp title 18/18 + 6 nhóm datasets (Routing
benchmarks · Active-retrieval cost instruments · Mid-chain search evaluation · Decomposition
benchmarks · Deep-research efficiency instruments · Depth and caching instruments), chú giải cũ
nguyên vẹn (prefix trimEnd + spot-check [1]/[109] đúng khối) · body 7 chương
**7.184/6.357/11.321/12.346/21.020/20.443/6.421** + preface 929 · body:ch7 333 trích/53 nguồn,
[126]–[143] first-appearance tăng dần, spot-check nhà 6/6 · **0 trích treo toàn sách**
(7 body + preface + appendix) · 0 Việt/CJK mọi section ghi đợt này.

**Sau đợt 3 → đợt 4:** rà biên tập viên + numcheck + card-check vòng 1 + audit ownership
3 điểm (verify đợt 2 đã đặt probe sẵn) + transition audit (chuẩn đối chiếu = đích bảng 2.3
từng mục).

---

## ĐỢT 4 (18/12/2026) — rà biên tập viên + numcheck + card-check vòng 1 + audit ownership 3 điểm (c7-r3-patch.mjs · verify 146 PASS / 0 FAIL)

Đối chiếu body HOÀN TẤT × 12 bài theo chuẩn **bracket của chính bài gốc** (đích bảng 2.3, khuôn
ch6 đợt 4 — 226 điểm/9 bài → ch7 **235 điểm/12 bài + chốt**): §7.1 31/31 · §7.2 16/16 · §7.3
11/12 · §7.4 20/22 · §7.5 24/24 · §7.6 19/19 · §7.7 21/22 · §7.8 18/18 · §7.9 16/17 · §7.10
23/26 · §7.11 26/26 · §7.12 2/2 — **0 claim xuyên tạc nguồn, 0 số bịa, 0 name-drop hệ thống**;
**8 phát hiện vá P1–P8** (5 THIẾU nguồn + 3 TRÍCH THỪA) + **12 điểm chấp nhận A3–A12** (neo
hợ lệ khuôn A1/A2 ch6). Vá chỉ đụng nguồn tái dùng [1]–[125] → body **6.421 → 6.424 từ** (band
đợt 4 5.500–6.800), trích **333 → 336 lượt / 53 nguồn** (18 nhóm bracket mở rộng + 1 bracket mới
[108] − thu hẹp; net +3 bracket-token); lượt nguồn mới [126]–[143] **giữ nguyên 51 ±0** —
numbering khoá đợt 3 (KHÔNG renumber), first-appearance [126]→[143] KHÔNG lệch (vá nằm
§7.3–§7.10, sau mọi first-appearance §7.1/§7.2).

### Sản phẩm đợt 4
| tư liệu | nội dung |
|---|---|
| `c7-r3-dump.mjs` → `c7-r3-body.md` | dump body:ch7 6.421 từ · 13 mục (intro 274 + §7.1–§7.12 514/321/401/586/760/421/503/536/350/764/730/261) · 333 trích/53 nguồn · 0 placeholder (post-đợt-3) |
| `c7-r3-review.md` (212 dòng) | khuôn A–G ch6 đợt 4: bảng đối chiếu 235 điểm + bảng mapping bN[n]→số đầy đủ đầu file · numcheck · card-check vòng 1 · ownership 3 điểm + transition 2 đầu · bảng 8 vá · worklist cụm · kết luận + đợt kế 5 |
| `c7-r3-numcheck.mjs` → `c7-r3-number-raw.txt` | 46 số dữ liệu: 35 thấy trong kho (chuẩn hoá en-dash/comma) + 10 heading artifact (7.3–7.12 + "6.5" tham chiếu chéo) + 1 artifact dấu phẩy ("2022," — số thật b9) = **0 số bịa** · 35/35 probe số card chốt PASS · số kép khoá đợt 2 đối chiếu lại toàn PASS |
| `c7-r3-audit.mjs` | 29 PASS / 0 FAIL — ownership 3 điểm (0 shingle cả 2 cặp + cost không lấn + token-level đúng 1 + ReSearch literal 0) + transition 2 đầu verify trực tiếp DB (ch0 §1.8 + ch6 §6.10 nguyên văn) + name-drop 32 tên |
| `c7-r3-cardcheck.mjs` + `c7-r3-cells.json` | card-check vòng 1: **154/154 ô/khối probe** (131 ô F chuẩn 11 hệ + 23 khối phụ hệ/mảng) — 0 ô thiếu/mỏng → KHÔNG đụng worklist cụm mở rộng |
| `c7-r3-patch.mjs` | 8 vá P1–P8 · guard idempotent (lần 2 thoát 'ĐÃ VÁ', byte không đổi) · backup — diff backup↔body đúng 7 dòng đổi (P7+P8 chung dòng §7.10) |
| `c7-r3-verify.mjs` → `c7-r3-verify-output.txt` | **146 PASS / 0 FAIL** (11 nhóm) — tái chạy độc lập lần 2 sau vá vẫn 146/0 |
| `c7-r3-backups/body-before-patch.md` | body trước vá 6.421 từ (45.780 bytes) — rollback |

### Bảng vá P1–P8 (chỉ tái dùng [1]–[125] — 0 nguồn mới, 0 renumber)
| # | mục | bracket | loại | cơ sở (bài gốc tự trích) |
|---|---|---|---|---|
| P1 | §7.3 future | [28] → [18, 28] | thiếu | b6 §Future trích [8]→[18] cho efficient-structures/defer; [7]→[28] chỉ neo temporal-causal |
| P2 | §7.4 when-how | [12, 3] → [12, 3, 37] | thiếu | b3 dòng 428 trích [2,4]→[3],[37] cho when-and-how |
| P3 | §7.4 Ahead | [12, 3, 37] → [12, 37] | thừa | b3 §Future chỉ trích [1,4]→[12],[37]; [3] chỉ neo knowledge-density/crude-threshold (đã neo riêng 2 câu "honest edges") |
| P4 | §7.7 education | (không bracket) → thêm [108] | thiếu | b11 trích [7]→[108] cho educational adaptive-scaffolding |
| P5 | §7.9 adaptation | [65, 14] → [65] | thừa | b4 trích [10]→[65] cho dynamic-adaptation; [8]→[14] chỉ neo iterative-refinement + individual-optimization |
| P6 | §7.10 navigation | [24] → [24, 12] | thiếu | b1 trích [2]→[12] cho navigation-decides; [3]→[24] chỉ neo cycle-định nghĩa |
| P7 | §7.10 gap-narrows | [16] → [16, 21, 12] | thiếu | b1 trích [1,2]→[21],[12] cho strategic-implementation-narrows; [5]→[16] chỉ neo frameworks-score-lower |
| P8 | §7.10 road-ahead | [21, 12, 24] → [21, 12] | thừa | b1 §Future trích [1,2]→[21],[12]; [3]→[24] chỉ neo limitations (đã neo riêng câu "What remains hard") |

Delta lượt: {3:−1 · 12:+2 · 14:−1 · 18:+1 · 21:+1 · 24:−1 · 37:+1 · 108:+1} — net +3.

### Ghi chú kỹ thuật đợt 4
- **Appendix KHÔNG đồng bộ (khác P20 ch6):** 8 vá chỉ đụng [1]–[125]; 18 chú giải khối ch7 đều
  mô tả mảng nguồn mới — đọc đối chiếu từng chú giải, không chú giải nào dính mảng bị vá →
  appendix + refs **BYTE-IDENTICAL cấu trúc đợt 3** (verify nhóm 9).
- **Name-drop 32 tên 0 nhắc**, kể cả dạng cụm khái niệm ("monte carlo planning"/"inner
  monologue"/"theory of mind" — body diễn ý qua "planning tasks"/"hypothesis-driven gathering",
  không cần phân biệt case); 3 ngoại lệ đúng chỗ: BitDecoding-FP4 [139] · ESSI [141] nêu tên ·
  QuantStream3D chỉ trích thuần "geometry-aligned" [140].
- 3 needle numcheck theo dạng viết body: "K=1, 3, 5, and 10" · "40 to 60 percent" (feed dạng số) ·
  "0.7-0.8" (feed "between 0.7 and 0.8") — tiền lệ ch6 ghi sổ.
- "ch6" nội bộ tư liệu = Self-Reflection order 5 (20.443 từ chốt) — verify dùng patch-probe
  c6-đợt-4 byte-stability ("at savings of up to 60% of the tokens"); không nhầm order 6 = ch7.
- Content-map giữ nguyên (A10/A12): MegaRAG [84] 1 lượt §7.9 · GPTCache [142] · b10[4]→[18].
- Counter từ: match(/\S+/g) cộng +3 token bracket (6.424) — khớp cả trim/split.

### Trạng thái toàn sách sau đợt 4
References **143 nguyên vẹn byte** · appendix **7 khối nguyên vẹn** (18 chú giải khớp title
18/18 + 6 datasets) · body 7 chương **7.184/6.357/11.321/12.346/21.020/20.443/6.424** + preface
929 · **0 trích treo toàn sách** · trích body:ch7 336 lượt/53 nguồn trong band.

**Sau đợt 4 → đợt 5:** mở rộng cụm 1 Routing §7.1 (b2) + §7.2 (b5) + §7.3 (b6) — core cụm 4.602,
đích **+3.000–3.400** (band trần 3.500/đợt khuôn ch5/ch6; 20 khối worklist A1.1–A1.9 + B1.1–B1.5
+ B2.1–B2.6, đích từng mục bảng 2.3: 1.800–1.900 / 1.100–1.200 / 1.400–1.500; 衜 dự trữ cụm 1
giữ cho đợt 11b). Sau đợt 5 body kỳ vọng 9.400–9.800.

## ĐỢT 5 (18/12/2026) — mở rộng 1: cụm Routing §7.1 (b2) + §7.2 (b5) + §7.3 (b6) (c7-r4-finalize.mjs · verify 112 PASS / 0 FAIL)

TB lệnh "Tiến hành đợt 5". 20 khối worklist cụm 1 (A1.1–A1.9 + B1.1–B1.5 + B2.1–B2.6 · core cụm
4.602) triển khai theo cột claim + cột trích từng khối; splice MỘT vùng liên tục §7.1→§7.3 (head
intro + tail §7.4–§7.12 byte-identical); khuôn ch6 đợt 5 c6-r4-*. Kết quả band:

| mục | trước → sau | band CỨNG | khối (per-block thực) |
|---|---|---|---|
| §7.1 Question Complexity Routing | 514 → **1.833** | 1.800–1.900 | 9 khối: 224/198/210/194/220/210/185/189/195 |
| §7.2 Self-Route | 321 → **1.120** | 1.100–1.200 | 5 khối: 254/211/199/229/219 |
| §7.3 StructRAG | 402 → **1.418** | 1.400–1.500 | 6 khối: 247/213/254/226/235/236 |

Delta cụm **+3.134** (band +3.000–3.400) · body **6.424 → 9.558** (kỳ vọng 9.400–9.800 · băng
kế hoạch 8.500–9.900). Trích vùng 87 → **210 lượt (+123)**: §7.1 84 lượt/13 nguồn · §7.2 63/9 ·
§7.3 63/10 — toàn body **336 → 459 lượt / 53 nguồn** (0 nguồn mới, 0 renumber; refs [1]–[143] +
appendix BYTE-IDENTICAL cấu trúc đợt 3). 0 bracket [129]+ trong vùng; first-appearance [126]–[143]
BẤT BIẾN monotonic toàn body: [126] §7.1 (lượt 3→10) · [127] §7.2 (2→4) · [128] §7.2 sau [127]
(1→3) · [129]–[143] giữ nguyên 48 lượt ±0.

### Sản phẩm đợt 5
| tư liệu | nội dung |
|---|---|
| `c7-r4-dump.mjs` → `c7-r4-body.md` + `c7-r4-cur-s71/72/73.md` | dump baseline body 6.424 từ + snapshot 3 mục trước mở rộng (514/321/402) |
| `c7-r4-draft.md` | vùng mở rộng §7.1–§7.3 (20 khối theo worklist, 36 câu skeleton đan quanh prose mới) |
| `c7-r4-draftcheck.cjs` | pre-check draft trước khi splice (3 heading đúng tên + pool trích + band) |
| `c7-r4-finalize.mjs` | guard idempotent (lần 2 thoát 'ĐÃ MỞ RỘNG', byte không đổi) + backup `c7-r4-backups/body-before-expand.md` (6.424 từ) + splice 1 vùng + verify-sau-ghi |
| `c7-r4-verify.mjs` → `c7-r4-verify-output.txt` | **112 PASS / 0 FAIL** (14 nhóm: cấu trúc · vùng không đụng byte-identical · band per-section CỨNG + per-block ±10% · pool trích + 0 treo · first-appearance · 36 câu skeleton + 17 anchor · claims-một-lần + numcheck vùng · name-drop 32 + giữ mức · 衜 3 chủ đề · shingle 10-từ (6 chương cũ + nội bộ 3 cặp) · 0 Việt/CJK · toàn sách (refs + 7 chương + preface + byte-stable 50036/42782/73682/82425/143222/138387) · idempotent · trích delta) |
| `c7-r4-numcheck.mjs` → `c7-r4-number-raw.txt` | **13/13 số** vùng thấy nguyên văn b2/b5/b6 (chuẩn hoá dash/comma) + 13/13 đúng bài nuôi mục + **12/12 probe số card cụm 1** + claims-một-lần vùng (40-60% 1 · 20-30% 2 · 35% 2 · up-to-40% 1 · 3-5 1 · 20-60% 1 · chống lặp ch3/ch6/STAR-RAG = 0) |
| `c7-r4-diag.mjs` | chẩn đoán gián đoạn gateway giữa finalize và vòng vá verify (xem ghi chú 1) |

### Ghi chú kỹ thuật đợt 5
1. **Gián đoạn gateway "context deadline exceeded"** (lỗi giả — subagent đã chạy trọn ghi DB):
   verify-output.txt bản đầu 103/8 là sản phẩm PHIÊN BẢN SCRIPT CŨ — 8 FAIL tách làm 2 loại:
   (a) 7 kỳ vọng cũ trong script (diff toàn-dòng vs head/tail từng-dòng · byte-stable theo order
   thiếu 1 chương · lượt [126]/[127]/[128] đoán 9/3/3 vs thực 10/4/3 · anchor CobbleAI/20-60%/20-30%
   thứ tự chuỗi cũ · 'up to 40% while maintaining' §7.7 — thực tế là "up to 40% while maintaining
   or improving answer accuracy" của b11 [6], nguồn khác CobbleAI [22]) — đã sửa đúng trong script;
   (b) 1 lỗi thật: anchor "3 threshold factors" NỐI 2 câu skeleton thành 1 chuỗi (prose đan giữa
   "Three factors set the threshold." và "Task complexity comes first:…" là HỢP PHÁP khuôn c6-r5
   "đan quanh") — tách đôi anchor → chạy lại **112/0**. DB body KHÔNG đụng giữa 2 lần verify
   (finalize idempotent xác nhận byte không đổi).
2. Quy tắc anchor rút kinh nghiệm: mỗi anchor = MỘT câu skeleton nguyên văn + vị trí tăng dần —
   không nối nhiều câu làm một chuỗi (đợt 6 trở đi áp dụng).
3. 衜 dự trữ cụm 1 KHÔNG TIÊU — 3 chủ đề giữ nguyên mức câu, chờ đợt 11b: (1) tutoring multi-LLM
   orchestration (b2[11]→[97]) · (2) IoT compliance workflow chi tiết (b2[5]→[44]) · (3) RL
   self-learning/Incentivizing-Self-Learning (b5[3]→[20]) — 0 từ khoá chạm toàn vùng.
4. 36/36 câu skeleton đợt 2–4 nguyên văn + thứ tự tương đối giữ; per-block ±10% ước thiết kế
   worklist (200–210 / 220–238 / 234–249/khối) — mọi khối trong băng mở rộng của giới hạn.
5. Shingle 0: vùng mới ↔ 6 chương cũ từng chương = 0 + nội bộ §7.1↔§7.2↔§7.3 từng cặp = 0
   (shingle 10-từ, khuôn c7-r3-audit).

### Trạng thái toàn sách sau đợt 5
References **143 nguyên vẹn byte** · appendix **7 khối nguyên vẹn** · body 7 chương
**7.184/6.357/11.321/12.346/21.020/20.443/9.558** + preface 929 · **0 trích treo toàn sách**
(143 nguồn dùng) · 6 chương cũ byte-stable (50036/42782/73682/82425/143222/138387 chars).

**Sau đợt 5 → đợt 6:** mở rộng cụm 2 mid-chain §7.4 FLARE (b3) + §7.6 Search-o1 (b8) — core cụm
4.418, đích **+3.000–3.400** (band trần 3.500/đợt; 13 khối worklist §7.4 8 khối + §7.6 5 khối;
đích từng mục bảng 2.3: §7.4 586→2.200–2.350 · §7.6 504→1.900–2.000). Ownership cặp FLARE: §7.4
chỉ mảng card chính b3 (baseline IRCoT + cost + budget control), KHÔNG đụng mảng so sánh +
token-level confidence của b7 (§7.5 sở hữu, đợt 7). Sau đợt 6 body kỳ vọng ~12.550–12.850.

## ĐỢT 6 (18/12/2026) — mở rộng 2: cụm mid-chain §7.4 FLARE (b3) + §7.6 Search-o1 (b8) (c7-r5-finalize.mjs · verify 128 PASS / 0 FAIL)

TB lệnh "Tiến hành đợt 6". 13 khối worklist cụm 2 (C1.1–C1.8 §7.4 + E1.1–E1.5 §7.6 · core cụm
4.418) triển khai theo cột claim + cột trích từng khối; splice HAI VÙNG (§7.4 thay · §7.5 NGUYÊN
VĂN chen giữa · §7.6 thay — head/§7.5/tail byte-identical); khuôn đợt 5 c7-r4-*. Kết quả band:

| mục | trước → sau | band CỨNG | khối (per-block thực) |
|---|---|---|---|
| §7.4 FLARE Retrieval After Reasoning | 586 → **2.318** | 2.200–2.350 | 8 khối: 285/277/299/288/295/286/280/302 |
| §7.6 Search-o1 Interrupting the Chain | 421 → **1.951** | 1.900–2.000 | 5 khối: 391/404/377/396/377 |

Delta cụm **+3.262** (band +3.000–3.400) · body **9.558 → 12.820** (kỳ vọng 12.550–12.950 · băng
kế hoạch 11.500–13.300). Trích vùng 51 → **155 lượt (+104)**: §7.4 92 lượt/3 nguồn · §7.6 63/8 —
toàn body **459 → 563 lượt / 53 nguồn** (0 nguồn mới, 0 renumber; refs [1]–[143] + appendix
BYTE-IDENTICAL cấu trúc đợt 3). 0 bracket [136]+ trong vùng; first-appearance [126]–[143] BẤT
BIẾN monotonic toàn body: [129]–[135] first ĐỀU @§7.6 đúng thứ tự tăng dần, lượt [129] 7→22 ·
[130] 3→7 (gồm §7.10 ×1 giữ) · [131] 3→11 · [132] 1→3 · [133] 2→6 · [134] 1→3 · [135] 1→2 ·
[126]–[128] giữ 10/4/3 · [136]–[143] giữ nguyên ±0 (first @§7.9/§7.10/§7.11 không đổi mục).

### Sản phẩm đợt 6
| tư liệu | nội dung |
|---|---|
| `c7-r5-dump.mjs` → `c7-r5-body.md` + `c7-r5-cur-s74/75/76.md` | dump baseline body 9.558 từ + snapshot 3 mục (586/760/421) — §7.5 tham chiếu ownership, KHÔNG đụng |
| `c7-r5-draft.md` | vùng mở rộng 2 mục (13 khối theo worklist, 32 câu skeleton đan quanh prose mới; §7.5 không nằm trong draft) |
| `c7-r5-draftcheck.cjs` | pre-check draft trước splice (2 heading đúng tên + pool + band + claims 13/13 + ownership + 衜 + skeleton 32/32 + shingle 3 cặp) |
| `c7-r5-finalize.mjs` | guard idempotent (lần 2 thoát 'ĐÃ MỞ RỘNG', byte không đổi) + backup `c7-r5-backups/body-before-expand.md` (9.558 từ) + splice 2 VÙNG (head + draft§7.4 + §7.5 DB nguyên văn + draft§7.6 + tail) + verify-sau-ghi byte-khớp |
| `c7-r5-verify.mjs` → `c7-r5-verify-output.txt` | **128 PASS / 0 FAIL** (14 nhóm: cấu trúc · vùng không đụng head/§7.5/tail/refs/appendix byte-identical · band per-section CỨNG + per-block ±10% · pool + 0 treo · first-appearance · skeleton 32 + 14 anchor · claims + số vùng · name-drop + giữ mức · 衜 · shingle 6 chương cũ + §7.1–§7.3 + §7.5 + §7.7–§7.12 + nội bộ 3 cặp · 0 Việt/CJK · toàn sách (refs 143 + 7 chương + preface + byte-stable 6 chương cũ) · idempotent · trích delta) |
| `c7-r5-numcheck.mjs` → `c7-r5-number-raw.txt` | **9/9 số** vùng thấy nguyên văn b3 (chuẩn hoá dash/comma; lọc heading/crossref "Section 7.5"/tên "Search-o1") + **10/10 probe số card cụm 2** (40-60% ops · 2-5% · 40-to-60-percent dạng chữ · $0.10 ×2 · $1.00 · ten-retrievals dạng chữ · one-million/five-million dạng chữ · $200,000-$300,000 · N-steps) + **§7.6 = 0 con số dữ liệu** (b8 không có số trong body — giữ đúng mức "không có số %") |

### Ghi chú kỹ thuật đợt 6
1. **Thứ tự khối §7.4 theo skeleton (quy tắc đợt 5 ghi chú 2 — anchor 1 câu + vị trí tăng dần
   thắng thứ tự liệt kê worklist):** C1.7 comparative (câu "Aggregated, the arithmetic turns
   vivid") đặt SAU C1.4 TRƯỚC C1.5/C1.6 vì câu skeleton neo trước câu quality; 8 khối đủ nội
   dung worklist, chỉ hoán vị vị trí theo skeleton. §7.6 khối theo đúng worklist (E1.4/E1.5 tách
   từ 1 đoạn skeleton cũ — objections trước, forward work sau).
2. **Ownership cặp FLARE GIỮ (audit bắt buộc):** §7.4 chỉ mảng card chính b3 — 0 DRAGIN · 0
   Forward-Looking · "token-level" đúng 1 (liệt kê chỉ báo) · tham chiếu ngắn "Section 7.5" đúng
   1 câu; §7.5 byte-identical 760 từ giữa 2 vùng splice; **0 shingle §7.4↔§7.5**. Cost b3
   (40-60% ops · 2-5% · $0.10/$1.00/10-ops · $200-300K) chỉ ở §7.4; cost b7 (+40-60% gen-time ·
   +20-30% gen-time · 30% hybrid) giữ nguyên §7.5, 0 lặp.
3. 衜 cụm 2 KHÔNG TIÊU — 3 chủ đề giữ mức câu cho đợt 11b: (1) b3[8] Time-Varying-Graph
   risk-constrained repair — 0 từ khoá (time-varying/risk-constrained/operational graph/repair);
   (2) b3[9] Hierarchical-Agentic task planning — 0 'hierarchical'; (3) b8[2] world-model
   planning — [132] chỉ dùng góc benchmark math+planning, 0 'world model'. Cả 3 chờ nhà tự
   nhiên 11b (b3[8]/b3[9] vẫn refs-only chưa đánh số).
4. 32/32 câu skeleton đợt 2–4 nguyên văn + thứ tự tương đối giữ; per-block ±10% ước thiết kế
   (275–293 → 247–323 · 380–399 → 342–439) — khối §7.6 #2 = 404 hơi vượt ước 399 nhưng trong
   băng ±10% (khuôn đợt 5: "mọi khối trong băng mở rộng của giới hạn").
5. Shingle 0 toàn diện: vùng mới ↔ 6 chương cũ từng chương + §7.1–§7.3 (đợt 5) + §7.5 (ownership)
   + §7.7–§7.12 + nội bộ 3 cặp (§7.4↔§7.5 · §7.6↔§7.5 · §7.4↔§7.6).
6. Giữ mức tên: FLARE §7.4 7 lượt (6 skeleton + 1 prose mới) · IRCoT §7.4 10 (8 skeleton + 2) ·
   Search-o1 §7.6 giữ 3 (0 name thêm — [129] trích thuần) · intro roadmap (FLARE/DRAGIN/Search-o1
   mỗi mục 1 câu đợt 2) + ledger §7.12 KHÔNG đụng.

### Trạng thái toàn sách sau đợt 6
References **143 nguyên vẹn byte** · appendix **7 khối nguyên vẹn** · body 7 chương
**7.184/6.357/11.321/12.346/21.020/20.443/12.820** + preface 929 · **0 trích treo toàn sách**
(143 nguồn dùng) · 6 chương cũ byte-stable (50036/42782/73682/82425/143222/138387 chars).

**Sau đợt 6 → đợt 7:** mở rộng cụm 3 DRAGIN §7.5 (b7 — bài lớn nhất chương, core 3.403), đích
**+2.500–2.800** (band trần 3.500/đợt; 6 khối worklist; đích bảng 2.3: §7.5 760 → 3.100–3.300).
§7.5 sở hữu DRAGIN card chính + MỌI mảng so sánh DRAGIN-vs-FLARE + FLARE token-level confidence
sâu đúng 1 lần + cost b7 (+40-60%/+20-30% gen-time · 30% hybrid) — hiện đã có 760 từ skeleton,
mở rộng trên nền đó. Sau đợt 7 body kỳ vọng ~15.400–15.700.

## ĐỢT 7 (18/12/2026) — mở rộng 3: cụm DRAGIN §7.5 (b7 — bài lớn nhất chương) (c7-r6-finalize.mjs · verify 120 PASS / 0 FAIL)

TB lệnh "Tiến hành đợt 7". 6 khối worklist cụm 3 (D1.1–D1.6 · core b7 3.403 — bài lớn nhất chương,
đợt riêng khuôn Silent Cascade ch5) triển khai theo cột claim + cột trích từng khối; splice MỘT VÙNG
(head intro+§7.1–§7.4 + draft§7.5 + tail §7.6–§7.12 — head/tail byte-identical); khuôn đợt 5/6
c7-r4-*/c7-r5-*. Kết quả band:

| mục | trước → sau | band CỨNG | khối (per-block thực) |
|---|---|---|---|
| §7.5 DRAGIN: Self-Reflection Against Token Confidence | 760 → **3.284** | 3.100–3.300 | 6 khối: 539/548/548/544/547/551 |

Delta cụm **+2.524** (band +2.500–2.800) · body **12.820 → 15.344** (band kiểm 15.300–15.400 · băng
kế hoạch 14.000–16.100). Trích vùng 45 → **153 lượt (+108)** / 6 nguồn {3, 5, 12, 13, 15, 28} —
toàn body **563 → 671 lượt / 53 nguồn** (0 nguồn mới, 0 renumber; refs [1]–[143] + appendix
BYTE-IDENTICAL cấu trúc đợt 3). 0 bracket [126]+ trong vùng (max = 28); first-appearance [126]–[143]
BẤT BIẾN monotonic toàn body, lượt từng nguồn mới [126]–[143] GIỮ NGUYÊN ±0 (vùng chỉ tái dùng
nguồn cũ). 27/27 câu skeleton đợt 2–4 NGUYÊN VĂN + thứ tự + 6 anchor 1-câu tăng dần (quy tắc đợt 5/6).

### Sản phẩm đợt 7
| tư liệu | nội dung |
|---|---|
| `c7-r6-dump.mjs` → `c7-r6-body.md` + `c7-r6-cur-s75.md` | dump baseline body 12.820 từ + snapshot §7.5 (760 từ/27 câu skeleton — input gốc của draft) |
| `c7-r6-b7-source.md` | slice toàn văn bài gốc b7 từ c7-r0-bodies.txt (3680 từ body-trước-refs — nguyên liệu card cụm 3) |
| `c7-r6-draft.md` | vùng mở rộng MỘT mục (6 khối D1.1–D1.6 theo worklist, 27 câu skeleton đan quanh prose mới theo cột claim + cột trích) |
| `c7-r6-draftcheck.cjs` | pre-check draft trước splice (heading đúng tên + 6 khối + pool + band kép + claims 15/15 + 衜 + skeleton 27/27 + 6 anchor + shingle 18 cặp: 6 chương cũ từ c7-r0-edited-chapters.txt + 11 mục + intro) |
| `c7-r6-finalize.mjs` | guard idempotent (lần 2 thoát 'ĐÃ MỞ RỘNG', byte không đổi) + backup `c7-r6-backups/body-before-expand.md` (12.820 từ) + splice MỘT VÙNG (head + draft§7.5 + tail) + verify-sau-ghi byte-khớp |
| `c7-r6-verify.mjs` → `c7-r6-verify-output.txt` | **120 PASS / 0 FAIL** (14 nhóm: cấu trúc 13 mục · vùng không đụng head/tail/refs/appendix byte-identical · band per-section CỨNG + per-block ±10% · pool + 0 [126]+ + 0 treo · first-appearance · skeleton 27 + 6 anchor · claims + số vùng có nguồn b7 · name-drop + giữ mức · 衜 3 chủ đề · shingle 6 chương cũ + §7.1–§7.4 + §7.6–§7.12 + intro + 2 cặp nội chương · 0 Việt/CJK · toàn sách (refs 143 + 7 chương 7.184/6.357/11.321/12.346/21.020/20.443/15.344 + preface 929 + byte-stable 6 chương cũ) · idempotent · trích delta) |
| `c7-r6-numcheck.mjs` → `c7-r6-number-raw.txt` | **4/4 số** vùng thấy nguyên văn b7 (chuẩn hoá dash/comma; lọc heading + crossref 'Section 7.4') + **3/3 probe số card cụm 3** (+40-60% gen-time · +20-30% gen-time · up-to-30% hybrid — mỗi claim đúng 1 lượt) |

### Ghi chú kỹ thuật đợt 7
1. **Band kép §7.5 — giao nhau của 2 ràng buộc:** section band CỨNG 3.100–3.300 (bảng 2.3) ∩ delta
   band đợt +2.500–2.800 (kế hoạch §1) → vùng hoạt động [3.260, 3.300] (760 + 2.500 = 3.260 dưới;
   760 + 2.800 = 3.560 vượt CỨNG). Chốt **3.284 (+2.524)** — cả hai band thỏa. Kỳ vọng key-map đợt 6
   "~15.400–15.700" là ước từ băng đợt trước khi giao band; band CỨNG thắng (nguyên tắc 7.1: điểm
   rơi cuối do nội dung quyết định) — body 15.344 đúng tâm băng kế hoạch 14.000–16.100.
2. **6 khối = 6 heading gốc b7** (STATUS khớp 6 — kế hoạch ghi "8 heading" là kỳ vọng, worklist đợt 1
   chốt 6 khối D1.1–D1.6): D1.1 paradigms+limitations · D1.2 DRAGIN self-reflection · D1.3 FLARE
   token-level · D1.4 comparative (SỞ HỮU so sánh) · D1.5 computational trade-offs + implementation ·
   D1.6 future + applications. Đoạn skeleton cũ thứ 5 (187 từ) tách đôi theo đúng thứ tự câu:
   s22–s25 → D1.5, s26–s27 → D1.6 — 0 câu bị đổi chỗ.
3. **Ownership cặp FLARE b3/b7 GIỮ (audit bắt buộc):** §7.4 byte-identical (card chính b3 — cost
   ops 40-60% · 2-5% · $0.10/$1.00 · $200-300K không lặp); §7.5 mở rộng đúng mảng nhà: DRAGIN card
   chính + MỌI mảng so sánh DRAGIN-vs-FLARE + FLARE token-level confidence SÂU đúng 1 lần + cost b7
   (+40-60%/+20-30% gen-time · up-to-30% hybrid chỉ §7.5). 0 shingle §7.4↔§7.5 sau khi cả 2 vùng
   đã mở rộng (đợt 6 mới mở §7.4 — cặp rà kép thành công). 'token-level' §7.4 giữ đúng 1 ·
   'Section 7.5' §7.4 giữ đúng 1 · 'Section 7.4' §7.5 đúng 1 (skeleton s11).
4. 衜 cụm 3 KHÔNG TIÊU — 3 chủ đề giữ mức câu cho đợt 11b: (1) b7[1,6] fairness-aware + manipulation
   ethics chi tiết — giữ đúng 1 clause trong s27 (60–80 từ chi tiết còn nguyên); (2) b7[4]→[15]
   mKG-RAG multimodal mở rộng — 0 named, 'multimodal' giữ 1 clause; (3) b7[7]→[28] temporal-causal
   narrative — 'temporal and causal' giữ 1 clause. Verify nhóm 9 probe cả 6 chuỗi.
5. **Skeleton 27 câu + splice 1 vùng:** mọi câu >45 ký tự của §7.5 đợt 2–4 (gồm cả 2 vá bracket đợt 4
   trong vùng — 0 vá đợt 4 nằm ở §7.5 nên vùng nguyên vẹn từ đợt 2) giữ nguyên văn + thứ tự; prose
   mới đan BETWEEN theo cột claim + cột trích worklist; guard idempotent neo câu D1.1 mới
   'The question the older architectures never asked is when'.
6. Giữ mức tên: FLARE toàn body 15 → 16 (§7.5 6→7: 6 skeleton + 1 prose mới) · DRAGIN 10 → 12
   (§7.5 8→10 gồm heading; intro roadmap 1 + ledger §7.12 1 giữ) · IRCoT 0 trong vùng (15 toàn body
   giữ @§7.4/intro/ledger) · Search-o1 0 trong vùng (5 giữ @§7.6) · 'Forward-Looking'/'token by
   token' giữ đúng 1 mỗi cái @s11. intro roadmap + ledger §7.12 KHÔNG đụng.

### Trạng thái toàn sách sau đợt 7
References **143 nguyên vẹn byte** · appendix **7 khối nguyên vẹn** · body 7 chương
**7.184/6.357/11.321/12.346/21.020/20.443/15.344** + preface 929 · **0 trích treo toàn sách**
(143 nguồn dùng) · 6 chương cũ byte-stable (50036/42782/73682/82425/143222/138387 chars).

**Sau đợt 7 → đợt 8:** mở rộng cụm 4 agentic decomposition §7.8 Self-Ask/ReAct (b9) + §7.9
agentic frameworks & subgraph (b4) — core cụm 3.707, đích **+2.500–2.900** (band bảng 2.3:
§7.8 536 → 2.000–2.100 · §7.9 349 → 1.450–1.550; §7.8+§7.9 LIỀN KỀ → splice MỘT VÙNG LIÊN TỤC
§7.8→§7.9 khuôn đợt 5; lưu ý subgraph §7.9 không lặp ch5 §5.8 + 'MegaRAG' giữ 1 lượt §7.9 +
[136] first @§7.9 không được dịch trước vùng). Sau đợt 8 body kỳ vọng ~17.900–18.100.

---

## ĐỢT 8 (19/12/2026) — mở rộng 4: cụm agentic decomposition §7.8 (b9 Self-Ask/ReAct) + §7.9 (b4 frameworks) (c7-r7-finalize.mjs · verify 138 PASS / 0 FAIL)

TB lệnh "Tiến hành đợt 8" (phiên 18/12 prep xong draft + draftcheck 74 PASS/0 FAIL — commit
8786da0; kẹt chờ DB: sandbox chặn TCP 5432/6543 pooler từ ~02:00 UTC 19/12 do Supabase restricted
exceed_egress_quota; 19/12 key Supabase service_role/anon cấp lại qua Management API + TCP hồi
thông → pipeline chạy trọn). 5+5 khối worklist cụm 4 (G1.1–G1.5 b9 · H1.1–H1.5 b4 · core cụm
3.707) triển khai theo cột claim + cột trích; splice MỘT VÙNG LIÊN TỤC §7.8+§7.9 (head
intro+§7.1–§7.7 + draft + tail §7.10–§7.12 — head/tail byte-identical); khuôn đợt 5/6/7. Kết quả band:

| mục | trước → sau | band CỨNG | khối (per-block thực) |
|---|---|---|---|
| §7.8 Self-Ask and ReAct: Two Philosophies of Decomposition | 536 → **2.056** | 2.000–2.100 | 5 khối: 415/407/407/415/403 |
| §7.9 Agentic Frameworks and Subgraph Retrieval | 349 → **1.537** | 1.450–1.550 | 5 khối: 300/309/305/298/318 |

Delta cụm **+2.708** (band +2.500–2.900) · body **15.344 → 18.052** (band kiểm 17.800–18.200 ·
băng kế hoạch 16.500–19.000). Trích vùng 41 → **118 lượt (+77)**: §7.8 57/2 nguồn {24, 95} ·
§7.9 61/10 nguồn {3, 12, 14, 15, 28, 37, 61, 65, 84, 136} — toàn body **671 → 748 lượt / 53
nguồn** (0 nguồn mới, 0 renumber; refs [1]–[143] + appendix BYTE-IDENTICAL cấu trúc đợt 3).
0 bracket [137]+ trong vùng; first-appearance [126]–[143] BẤT BIẾN monotonic toàn body; [136]
+2 lượt mới đúng @§7.9 (first không dịch — giữ 3 lượt tổng vs skeleton 1 + thiết kế 2);
[129]–[135] @§7.6 tăng dần + [137]/[138] @§7.10 + [139]–[143] @§7.11 không đổi. 30/30 câu
skeleton đợt 2–4 NGUYÊN VĂN + thứ tự + 10 anchor 1-câu tăng dần (1 anchor/khối — quy tắc
đợt 5/6/7). Claims-một-lần 19/19 vùng (16 số = 0 vùng · 95% ×1 · 65% ×2 · 78% ×1 · 82% ×1 ·
40% ×1 mức skeleton b9) + 17/17 toàn body sau ghép (40-60% ×6 · 20-30% ×3 · up-to-30 ×1 ·
35% ×2 · 3-5-times ×2 · 20-60% ×1 · 40-to-60-percent ×1 · 2-5% ×1 · $0.10 ×2 · $1.00 ×1 ·
$200-300K ×1 · 28/22% ×0 · 95% ×1 · 65% ×2 · 78% ×1 · 82% ×1 · 40% ×3). 0/32 name-drop cấm
+ SkinMind/CommunityKG/ReCAP/ReSearch/FLARE/DRAGIN/Search-o1 KHÔNG named trong vùng; IRCoT
vùng đúng 5 (toàn body 15 giữ) · MegaRAG 1 · Talk2Doc 1 · scene-graph 1 · 'Section 7.4'
crossref skeleton 1 (§7.5 giữ 1) · 衜 dự trữ cụm 4 KHÔNG TIÊU (robotics 1 · physical
environments 1 · scene-graph 1 · SG2/embodied/Evidence-Governed 0 · grounding 1/grounded
0/grounds 3). 0 shingle 10-từ vùng mới ↔ 6 chương cũ + §7.1–§7.7 + §7.10–§7.12 + intro +
nội vùng §7.8↔§7.9 (24 cặp toàn PASS). Numcheck **6/6 số** §7.8 nguyên văn b9 (2022/95%/65%/
78%/82%/40% — chuẩn hoá dash/comma, lọc heading + crossref + tên riêng) + §7.9 0 số (b4 không
metrics — N hợp lệ) + **4/4 probe số card** (compositionality gap 95% vs 65% · ReAct 78% vs
Self-Ask 65% · IRCoT verification 82% · Self-Ask 40% fewer resources).

### Sản phẩm đợt 8
| tư liệu | nội dung |
|---|---|
| `c7-r7-dump.mjs` → `c7-r7-body.md` + `c7-r7-cur-s78.md` + `c7-r7-cur-s79.md` | dump baseline body 15.344 từ + snapshot §7.8 (536) + §7.9 (349) — input gốc của splice |
| `c7-r7-b9-source.md` + `c7-r7-b4-source.md` | slice toàn văn bài gốc b9/b4 (nguyên liệu card cụm 4) |
| `c7-r7-parts.json` + `c7-r7-patch-parts.mjs` + `c7-r7-assemble.mjs` → `c7-r7-draft.md` | 10 khối prose G1.1–G1.5/H1.1–H1.5 + patch 2 trích [136] thừa → [14] (đối chiếu b4[8] TRIO) + lắp skeleton 30 câu nguyên văn quanh prose (curly apostrophe chuẩn hoá theo body) |
| `c7-r7-draftcheck.cjs` | pre-check draft trước splice (heading + 5+5 khối + pool + band kép + claims + 衜 + skeleton 30 + 10 anchor + shingle offline: **74 PASS / 0 FAIL**) |
| `c7-r7-finalize.mjs` (+ bản REST `c7-r7-finalize-rest.mjs` + shim `c7-r7-rest-db.mjs` dựng lúc TCP bị chặn) | guard idempotent (lần 2 thoát 'ĐÃ MỞ RỘNG', byte không đổi) + backup `c7-r7-backups/body-before-expand.md` (15.344 từ) + splice MỘT VÙNG + verify-sau-ghi byte-khớp |
| `c7-r7-verify.mjs` → `c7-r7-verify-output.txt` | **138 PASS / 0 FAIL** (14 nhóm: cấu trúc 13 mục · vùng không đụng head/tail/refs/appendix byte-identical · band per-section CỨNG + per-block · pool + 0 [137]+ + 0 treo · first-appearance · skeleton 30 + 10 anchor · claims + số vùng · name-drop + giữ mức · 衜 5 probe · shingle 24 cặp · 0 Việt/CJK · toàn sách refs 143 + 7 chương 7.184/6.357/11.321/12.346/21.020/20.443/18.052 + preface 929 + byte-stable 6 chương cũ · idempotent · trích delta) |
| `c7-r7-numcheck.mjs` → `c7-r7-number-raw.txt` | 6/6 số §7.8 nguyên văn b9 + 0/0 §7.9 (N hợp lệ) + 4/4 probe card |

### Ghi chú kỹ thuật đợt 8
1. **Splice MỘT VÙNG LIÊN TỤC §7.8+§7.9 (khác đợt 6 hai-vùng):** hai mục kề nhau không có
   ranh giới giữa → head + draft(hai mục) + tail; điểm cắt thứ tự an toàn: đầu §7.8 / đầu
   §7.10. Draft 5+5 khối đúng thứ tự G1.1→G1.5 + H1.1→H1.5; P4 skeleton tách đôi tại
   'Applications follow the failure modes:' → G1.4/G1.5; Q3 tách ba tại 'The synergy of the
   two is the point:' + 'The unsolved problem is scale:' → H1.3/H1.4 + S4/S5 quanh H1.5.
2. **Bối cảnh vận hành:** đợt 8 là đợt đầu chạy xuyên chặn hạ tầng — Supabase restricted
   exceed_egress_quota (Management API /v1 trả 402 'exceed_egress_quota', pooler TCP timeout
   ~02:00 UTC 19/12) → dựng biến thể REST (PostgREST :443 + service_role key) cho 4 script;
   TCP hồi thông trước khi chạy → dùng bản Prisma gốc; key anon/service_role/publishable
   đã đưa vào .env/.env.local 19/12 (sbp_ token TB cấp). Nguyên nhân egress: cột vec pgvector
   bị drop sau db:push khiến vectorTopK rơi đường cosine-TS kéo cột embed JSON (~25KB/node ×
   1.782 node ≈ 44MB/lần gọi) qua kết nối межregion; đã CHẠY LẠI `EMBED_DIM=2048 bun
   scripts/pgvector-upgrade.ts` 19/12 (vec halfvec(2048) + HNSW backfill 1.782 node + fts GIN)
   → đường ANN trong DB hoạt động trở lại.
3. **Ownership giữ:** §7.8 b9 sở hữu Self-Ask vs ReAct card (2022 Press et al. · compositionality
   95→65 · ReAct 78/82 · 40% resources); §7.9 b4 sở hữu frameworks + subgraph strategies
   (MegaRAG 1 · Talk2Doc 1 · scene-graph 1 mức skeleton); 'subgraph' §7.9 không lặp ch5 §5.8
   (0 shingle xác); 衜 cụm 4 giữ nguyên cho đợt 11b.

### Trạng thái toàn sách sau đợt 8
References **143 nguyên vẹn byte** · appendix **7 khối nguyên vẹn** · body 7 chương
**7.184/6.357/11.321/12.346/21.020/20.443/18.052** + preface 929 · **0 trích treo toàn sách**
(143 nguồn dùng) · 6 chương cũ byte-stable (50036/42782/73682/82425/143222/138387 chars).

**Sau đợt 8 → đợt 9:** mở rộng cụm 5 deep research §7.10 Sparse Reading/ReSearch (b1 —
bài trục core 3.330, đợt riêng) — đích **+2.500–2.800** (band CỨNG bảng 2.3: §7.10 hiện
766 → 3.050–3.250). Lưu ý ReSearch card chính @§7.10 (104/206 lượt b1); các lần nhắc
§7.1–§7.9/§7.11 giữ tham chiếu ngắn; pool trích chốt khi dump đợt 9. Sau đợt 9 body kỳ
vọng ~20.600–21.000 (băng kế hoạch đợt 9: 19.000–21.800).

---

## ĐỢT 9 (19/12/2026) — mở rộng 5: cụm deep research §7.10 (b1 Sparse Reading — bài trục, đợt riêng) (c7-r8-finalize-sql.mjs · verify 137 PASS / 0 FAIL)

TB lệnh "Tiến hành đợt 9". 10 khối worklist I1.1–I1.10 (b1 10 heading gốc — Introduction ·
cycle · bottleneck · sparse mechanism · knowledge-guided · planning · single/multi-agent ·
budget evaluation · future/limitations · conclusion) triển khai theo cột claim + cột trích;
splice MỘT VÙNG ĐƠN §7.10 (head intro+§7.1–§7.9 + draft + tail §7.11–§7.12 — head/tail
byte-identical; khuôn đợt 7 §7.5). Kết quả band:

| mục | trước → sau | band CỨNG | khối (per-block thực) |
|---|---|---|---|
| §7.10 Deep Research and the Cost of Reading | 766 → **3.139** | 3.050–3.250 | 10 khối: 307/310/309/309/305/314/311/324/323/318 |

Delta cụm **+2.373** (band tính lại +2.284–2.484 từ skeleton thực 766; **band kế hoạch
+2.500–2.800 dựng trên ước skeleton 680–750 — LỆCH BAND KẾ HOẠCH, ghi nhận: đích CỨNG bảng
2.3 là chuẩn đối chiếu cuối nên ưu tiên — 766+2.500=3.266 vượt trần CỨNG 3.250**) · body
**18.052 → 20.425** (band kiểm 20.300–20.580 · băng kế hoạch 19.000–21.800). Trích vùng
33 → **118 lượt (+85)**: [12] 31 · [16] 7 · [21] 43 · [24] 18 · [130] 2 · [137] 10 · [138] 7
(pool {12,16,21,24,130,137,138} — CẤM [139]+ giữ first @§7.11) — toàn body **748 → 833 lượt /
53 nguồn** (0 nguồn mới, 0 renumber; refs [1]–[143] + appendix BYTE-IDENTICAL cấu trúc đợt 3).
Thiết kế trích [130] +1 · [137] +7 · [138] +5 (I1.7 orchestration đúc hoàn toàn từ b1[4] LRPLAN +
b1[7] Theory-of-Mind + I1.10 chốt 2 lượt [137, 138] theo cột trích worklist), còn lại ±0.
24/24 câu skeleton đợt 2-4 NGUYÊN VĂN + thứ tự + 10 anchor 1-câu tăng dần (1 anchor/khối).
Claims-một-lần 22/22 vùng (19 số owned nơi khác = 0 · 60-70% ×1 · up to 70% ×2 · up to 60% ×2 —
b1 sở hữu, 70%/60% lặp đúng 2 lần s9+s19 cơ chế + chốt I1.10 theo yêu cầu worklist) + 20/20
toàn body sau ghép (40-60% ×6 · 20-30% ×3 · up-to-30 ×1 · 35% ×2 · 3-5-times ×2 · 20-60% ×1 ·
40-to-60-percent ×1 · 2-5% ×1 · $0.10 ×2 · $1.00 ×1 · $200-300K ×1 · 28/22% ×0 · 95% ×1 · 65% ×2 ·
78% ×1 · 82% ×1 · 40% ×3). 0/33 name-drop cấm (+SparseRead) + FLARE 16/DRAGIN 12/Search-o1 5/
IRCoT 15/Self-Ask 20/ReAct 18 giữ (vùng 0) + SkinMind/CommunityKG/ReCAP/ReSearch KHÔNG named;
衜 cụm 5 KHÔNG TIÊU (role allocation ×1 · collaborative reasoning ×1 · hypothesis ×1 ·
frameworks ×3 · taxonomy/embodied/Theory/Inner 0 — 3 dự trữ b1[5]/b1[6]/b1[7] còn nguyên cho
đợt 11b). 0 shingle 10-từ vùng mới ↔ 6 chương cũ + §7.1–§7.9 + §7.11–§7.12 + intro (18 cặp PASS).
Numcheck FEED: mọi số vùng nguyên văn b1 (60-70/70/60 — 0 số ngoài nguồn).

### Sản phẩm đợt 9
| tư liệu | nội dung |
|---|---|
| `c7-r8-dump.mjs` → `c7-r8-body.md` + `c7-r8-cur-s710.md` + `c7-r8-b1-source.md` | dump baseline body 18.052 từ + snapshot §7.10 (766 từ · 33 trích/7 nguồn · 7 đoạn) + slice toàn văn b1 |
| `c7-r8-draft.md` | 10 khối prose I1.1–I1.10 (307-324 từ/khối) + skeleton 24 câu nguyên văn đan quanh prose mới |
| `c7-r8-draftcheck.cjs` | pre-check draft trước splice (cấu trúc + band kép + pool + claims + 衜 + skeleton 24 + 10 anchor + FEED + shingle offline head/tail/6 chương cũ: **91 PASS / 0 FAIL**) |
| `c7-r8-finalize.mjs` (+ bản `c7-r8-finalize-rest.mjs` REST + `c7-r8-finalize-sql.mjs` SQL-mgmt) | guard idempotent (lần 2 thoát 'ĐÃ MỞ RỘNG') + backup `c7-r8-backups/body-before-expand.md` (18.052 từ) + splice MỘT VÙNG + verify-sau-ghi byte-khớp |
| `c7-r8-verify.mjs` (+ `c7-r8-verify-rest.mjs` + `c7-r8-verify-sql.mjs`) → `c7-r8-verify-output.txt` | **137 PASS / 0 FAIL** (14 nhóm: cấu trúc · vùng không đụng byte-identical · band CỨNG + per-block kép · pool + 0 [139]+ + 0 treo · first-appearance · skeleton 24 + 10 anchor · claims + FEED số · name-drop + giữ mức · 衜 7 probe · shingle 18 cặp · 0 Việt/CJK · toàn sách refs 143 + 7 chương 7.184/6.357/11.321/12.346/21.020/20.443/20.425 + preface 929 + byte-stable 6 chương cũ · idempotent · trích delta) |
| `c7-r8-rest-db.mjs` + `c7-r8-sql-db.mjs` + `c7-r8-retry-finalize.mjs`/`-long.mjs` + `c7-r8-sql-probe.mjs` | hạ tầng 3 đường ghi: REST shim (khuôn đợt 8) + **SQL-qua-MGMT-API shim (MỚI — dùng lần đầu đợt 9)** + vòng retry tự chờ hồi thông |

### Ghi chú kỹ thuật đợt 9
1. **Splice MỘT VÙNG ĐƠN §7.10** (như đợt 7 §7.5): ranh giới an toàn đầu §7.10 / đầu §7.11;
   draft 10 khối đúng thứ tự I1.1→I1.10; P7 skeleton (188 từ) tách ba tại s19/s20/s21 → I1.8 +
   s22/s23 → I1.9 + s24 → I1.10.
2. **Bối cảnh vận hành — restriction 402 exceed_egress_quota tái kích hoạt ~05:26 UTC 19/12**
   (DB đọc được lần cuối 05:23 UTC lúc dump ~180KB — quota đúng mép): TCP 5432 pooler timeout +
   PostgREST :443 HTTP 402 "Service for this project is restricted ... exceed_egress_quota"
   (probe 3+11+16 lần đều chặn). Management API (api.supabase.com — control plane) KHÔNG bị
   chặn → **đường ghi MỚI: POST /v1/projects/{ref}/database/query chạy SQL qua token quản trị
   sbp_ của TB** (dollar-quote $q$, update duy nhất body:ch7, cập nhật updatedAt; baseline
   byte-match xác trước khi ghi; 18.052 từ → 20.425). Nguyên nhân egress chốt đợt 8 (vectorTopK
   kéo cột embed JSON ~44MB/lần gọi) đã vá bằng pgvector halfvec(2048)+HNSW+GIN; quota tháng
   vượt sâu nên bất kỳ lưu lượng nhỏ nào cũng đẩy qua ngưỡng cho tới khi cửa sổ tuổi.usage
   hết — pipeline đợt 9 chỉ chuyển ~300KB qua control plane. REST + retry loop dựng sẵn cho
   lần hồi thông (guard idempotent bảo vệ ghi kép).
3. **Band delta lệch band kế hoạch (chấp nhận có kiểm chứng):** +2.373 < +2.500 vì skeleton
   thực 766 > ước 680–750; đích CỨNG bảng 2.3 (3.050–3.250) là "chuẩn đối chiếu cuối" (worklist
   mục 11) → ưu tiên band per-section; body sau đợt 9 vẫn trong băng kế hoạch đợt (19.000–21.800)
   và body tổng cuối vẫn hướng đích thiết kế 23.300–24.900 sau cụm 6 + cổng sàn đợt 11.
4. Ownership giữ: card chính mảng deep research/research-read-synthesis/sparse reading @§7.10;
   0 name-drop "ReSearch" toàn body; các lần nhắc §7.1–§7.9/§7.11 giữ tham chiếu ngắn (byte-identical).

### Trạng thái toàn sách sau đợt 9
References **143 nguyên vẹn byte** · appendix **7 khối nguyên vẹn** · body 7 chương
**7.184/6.357/11.321/12.346/21.020/20.443/20.425** + preface 929 · **0 trích treo toàn sách**
(143 nguồn dùng) · 6 chương cũ byte-stable (50036/42782/73682/82425/143222/138387 chars).

**Sau đợt 9 → đợt 10:** mở rộng cụm 6 efficiency — §7.7 (b11 adaptive depth) + §7.11 (b10+b12
semantic caching — ownership 2: b10 ĐỊNH LƯỢNG, b12 MATCHING/PRECISION/IMPLEMENTATION; công
thức cosine fenced §7.11 không đụng; '40-60%' 2 nguồn khác nhau — b10[4] vs b12[2] mỗi phần 1
lượt; dải 0.7-0.8 (b10) vs 0.7-0.9 (b12) không gộp) + §7.12 chốt + transition ch8 Measuring —
core cụm 4.904, đích **+3.100–3.500** (band bảng 2.3: §7.7 504 → 1.800–1.900 · §7.11 730 →
2.700–2.900 · §7.12 261 → 550–650); [139]–[143] first @§7.11 nằm TRONG vùng cụm 6 (được phép
dùng); 衜 cụm 6 giữ cho 11b; sau đợt 10 body kỳ vọng ~23.525–23.925 (sàn cứng 22.000 đo ở
cổng đợt 11). KHÔNG đợt xuất bản thử PDF/EPUB (chỉ thị TB từ đợt 6 ch3).

## ĐỢT 10 (19/12/2026) — mở rộng 6: cụm efficiency §7.7 (b11) + §7.11 (b10+b12 ownership) + §7.12 chốt chương (c7-r9-finalize-sql.mjs · verify 153 PASS / 0 FAIL)

TB lệnh "Tiến hành đợt 10". 19 khối worklist F1.1–F1.5 (b11 5 heading gốc) + J1.1–J1.6 (b10
6 heading) + J2.1–J2.6 (b12 6 heading) + L1/L2 (§7.12 chốt + transition ch8 — 2 khối) triển
khai theo cột claim + cột trích; splice HAI VÙNG (khuôn đợt 6 c7-r5 §7.4+§7.6): vùng A §7.7
thay · middle §7.8–§7.10 NGUYÊN VĂN chen giữa · vùng B §7.11+§7.12 thay — head/middle
byte-identical. Kết quả band:

| mục | trước → sau | band CỨNG bảng 2.3 | khối (per-block thực) |
|---|---|---|---|
| §7.7 Adaptive Retrieval Depth | 504 → **1.843** | 1.800–1.900 | 5 khối: 367/368/365/377/361 |
| §7.11 Semantic Caching: Reuse at the Right Threshold | 730 → **2.796** | 2.700–2.900 | 12 khối: 230/237/230/232/227/238/235/227/240/234/227/230 (J2.2 gộp fence cosine 70+11+146) |
| §7.12 The Ledger: From Deciding to Measuring | 261 → **570** | 550–650 | 2 khối: 284/278 |

Delta cụm **+3.714** (band tính lại +3.555–3.955 từ skeleton thực 1.495; band kế hoạch
+3.100–3.500 dựng trên ước skeleton 1.220–1.360 — LỆCH BAND KẾ HOẠCH như đợt 9, ghi nhận:
đích CỨNG bảng 2.3 ưu tiên) · body **20.425 → 24.139** (band kiểm 23.900–24.500 · đích CỨNG
23.980–24.380 · băng kế hoạch 22.100–25.300) — **vượt sàn cứng 22.000 ngay từ đợt 10**
(cổng đợt 11 đo bảo hộ tiếp, dự phòng 衜 nhẹ về đích thiết kế 23.300–24.900). Trích vùng A
39 → **96 lượt (+57)**/9 nguồn {3,5,6,8,9,44,81,108,115} — 0 [139]+ vùng A (first @§7.11);
vùng B 40 → **115 lượt (+75)**/12 nguồn {1,5,6,8,15,18,23,139,140,141,142,143}; §7.12 0 trích
(tổng hợp) — toàn body **833 → 965 lượt / 53 nguồn** (0 nguồn mới, 0 renumber; refs [1]–[143]
+ appendix BYTE-IDENTICAL cấu trúc đợt 3). Thiết kế trích [139] +4 · [140] +2 · [141] +23 ·
[142] +7 · [143] +3 (cột trích worklist cụm 6), [126]–[138] ±0. 48/48 câu skeleton đợt 2–9
NGUYÊN VĂN + thứ tự (§7.7 16 + §7.11 24 + §7.12 8) + 19 anchor 1-câu tăng dần (1 anchor/khối
— F5+J12+L2). OWNERSHIP 2 cặp caching GIỮ: b10 ĐỊNH LƯỢNG (J1.1–J1.6: mmRAG 40-60% [18] ×1 ·
sweet spot 0.7-0.8 [18] ×1 · domain [8] · BitDecoding [139]/QuantStream3D [140]/MemOnce [23] ·
ESSI dynamic [141]) ‖ b12 MATCHING+PRECISION+IMPLEMENTATION (J2.1–J2.6: công thức cosine fenced
nguyên văn · GPTCache up-to-40-60% [142] ×1 — 2 nguồn 40-60% không gộp · range 0.7-0.9 [141]
×1 — 2 dải không gộp · Evolving-Infra dynamic/static [143]); 0 shingle giữa 2 phần (verify
A↔B PASS). Claims-một-lần 24/24 vùng (40-60% ×3 = §7.11 2 + ledger 1 · 3-5 times ×1 ledger ·
40% ×1 §7.7 · 0.7-0.8/0.7-0.9 ×1 — 20 số owned nơi khác = 0) + 23/23 toàn body sau ghép (20 cũ
giữ nguyên). 0/33 name-drop cấm + FLARE 16/DRAGIN 12/Search-o1 5/IRCoT 15/Self-Ask 20/ReAct 18
giữ (vùng mới mỗi tên đúng 1 — ledger §7.12 s3/s4; IRCoT 0 vùng) + MemOnce 2 (§7.2+§7.11) ·
StructRAG 3 · TRIO/FRAG/CobbleAI ×1 · MegaRAG/Talk2Doc/scene-graph @§7.9 giữ · SkinMind/
CommunityKG/ReCAP/ReSearch/QuantStream3D KHÔNG named · BitDecoding-FP4 1 · ESSI 2 @§7.11.
衜 cụm 6 KHÔNG TIÊU (multimodal @§7.11 ×2 · cross-modal ×1 · agent-adaptive ×1 · communit
@§7.7 ×3 — 4 dự trữ b10[3]/b12[9]/b11[10]/b12[5] còn nguyên cho đợt 11b). 0 shingle 10-từ
vùng mới ↔ 6 chương cũ + §7.1–§7.6/§7.8–§7.10 + intro + A↔B (19 cặp PASS). Numcheck FEED:
mọi số vùng nguyên văn bài nuôi (§7.7→b11: 40% · §7.11→b10+b12: 40/60%/0.7/0.8/0.9/4/1 —
0 số ngoài nguồn; §7.12 tổng hợp 0 trích, số 3-5/40-60 ledger owned @nguồn §7.1/§7.5/§7.11).

### Sản phẩm đợt 10
| tư liệu | nội dung |
|---|---|
| `c7-r9-sql-probe.mjs` | probe control-plane: baseline body 20.425 xác qua SQL-mgmt + đo bảng lớn (GraphNode 74MB — tư liệu điều tra egress) + section sizes (763KB/lượt verify toàn sách) |
| `c7-r9-dump.mjs` → `c7-r9-body.md` + `c7-r9-cur-s77.md` + `c7-r9-cur-s711-s712.md` + `c7-r9-b10/b11/b12-source.md` | dump baseline 20.425 từ qua SQL-mgmt + snapshot 2 VÙNG (khớp DB byte) + slice 3 bài nuôi (dump xác §7.11 cũ 40 lượt/12 nguồn — đếm tay 39 sai 1) |
| `c7-r9-draft.md` | 19 khối prose (F 360–379 · J 225–241 gộp fence · L 275–325) + skeleton 48 câu nguyên văn đan quanh prose mới |
| `c7-r9-finalize-sql.mjs` | guard idempotent (lần 2 thoát 'ĐÃ MỞ RỘNG') + backup `c7-r9-backups/body-before-expand.md` (20.425 từ) + splice HAI VÙNG + pre-check đầy đủ (band kép + pool thiết kế từng nguồn + claims + name-drop + 衜 + skeleton) + verify-sau-ghi byte-khớp |
| `c7-r9-verify-sql.mjs` → `c7-r9-verify-output.txt` | **153 PASS / 0 FAIL** (14 nhóm khuôn đợt 9 mở rộng 2 vùng: cấu trúc · head/middle byte-identical · band CỨNG + per-block · pool A/B + 0 [139]+ @A · first-appearance [139]–[143] @§7.11 giữ thứ tự · skeleton 48 + 19 anchor · claims 23 toàn body + FEED số · name-drop + giữ mức · 衜 4 probe · shingle 19 cặp · 0 Việt/CJK · toàn sách 7 chương 7.184/6.357/11.321/12.346/21.020/20.443/**24.139** + preface 929 + byte-stable 6 chương cũ · idempotent · trích delta [139]+4/[140]+2/[141]+23/[142]+7/[143]+3) |

### Ghi chú kỹ thuật đợt 10
1. **Splice HAI VÙNG (khuôn đợt 6):** ranh giới an toàn đầu §7.7 / đầu §7.8 / đầu §7.11;
   draft 3 heading (§7.7 5 khối · §7.11 14 pieces — J2.2 tách 3 bọc fence · §7.12 2 khối);
   §7.8–§7.10 giữa 2 vùng NGUYÊN VĂN (46.077 chars byte-match — [136] @§7.9 + [137]/[138]
   @§7.10 first-appearance bất biến do middle không đụng).
2. **Bối cảnh vận hành — restriction 402 exceed_egress_quota TÁI XẢY RA lần 2** (probe đầu
   phiên: TCP 5432 chặn + REST :443 HTTP 402 ngay từ câu đầu — project "ACTIVE_HEALTHY" ở
   control plane nhưng data plane restricted): toàn pipeline đợt 10 chạy SQL-qua-MGMT-API
   (khuôn đợt 9 c7-r8-sql-db.mjs tái sử dụng — dump + finalize + verify đều qua control plane,
   ~350KB/chạy). Nguyên nhân gốc giữ nguyên kết luận đợt 8–9: quota tháng vượt sâu (GraphNode
   74MB bảng lớn nhất — vector embed kéo cột; đo lần đầu bằng c7-r9-sql-probe.mjs: mỗi lượt
   verify toàn sách đọc ~763KB egress; 40+ ngày pipeline 12 đợt × dump/finalize/verify nhiều
   lượt + app chạy liên tục) — chờ cửa sổ quota; REST + retry loop đợt 9 vẫn sẵn cho lần hồi
   thông. Egress điều tra trả lời TB: KHÔNG phải do đợt riêng nào đơn lẻ — cộng dồn pipeline
   đọc-heavy + cột embed 74MB là 2 nhân tố chính.
3. **Band delta lệch band kế hoạch (tiền lệ đợt 9):** +3.714 > +3.500 vì skeleton thực 1.495
   > ước 1.220–1.360; đích CỨNG bảng 2.3 (1.800–1.900 + 2.700–2.900 + 550–650) là chuẩn đối
   chiếu cuối → ưu tiên; body 24.139 nằm đích thiết kế (23.300–24.900) luôn — không cần 衜.
4. Ownership 3 điểm giữ: FLARE card chính §7.4 (vùng mới 0 nhắc cơ chế — chỉ ledger 1 tên) ·
   caching b10/b12 hợp nhất §7.11 theo ownership (0 shingle 2 phần) · ReSearch 0 name (các
   mảng deep-research @§7.10 nguyên văn middle).
5. **§7.12 chốt + transition ch8 Measuring HOÀN TẤT** (chương khép vòng biên tập — chỉ còn
   cổng sàn đợt 11 + chốt đợt 12): ledger 3 trục + lớp hiệu năng khớp cột claim worklist; 4
   benchmark debt (routing accuracy · efficiency+quality · agentic-research metrics · caching
   protocols) chuyển giao ch8 theo hứa ch6 §6.10 + Intervention Map ch0 §1.8.

### Trạng thái toàn sách sau đợt 10
References **143 nguyên vẹn byte** · appendix **7 khối nguyên vẹn** · body 7 chương
**7.184/6.357/11.321/12.346/21.020/20.443/24.139** + preface 929 · **0 trích treo toàn sách**
(143 nguồn dùng) · 6 chương cũ byte-stable (50036/42782/73682/82425/143222/138387 chars).

**Sau đợt 10 → đợt 11 (CỔNG SÀN):** đo body (24.139 ≥ sàn 22.000 ✓ dự phòng vượt — đo chính
thức tại cổng) + card-check vòng 2 + gap-scan 11 hệ ±700 + rà lặp chéo ch0–ch5 + nội chương
(3 điểm bắt buộc: cặp FLARE b3/b7 · cặp caching b10/b12 · ReSearch xuyên) + probes chống tụt
mọi mảnh đợt 2–10 còn đúng 1 lần; 22.000–23.000 → 衜 nhẹ về đích thiết kế (24.139 đã trên đích
— có thể bỏ 衜 11b). Đợt 12 chốt chương: verify khuôn chốt 8 bước + tỷ lệ cuối % core/toàn bộ
đối chiếu bảng đích 2.3 từng mục + commit + push + báo cáo TB bảng card 11 hệ trước/sau + bảng
đích/đạt 12 mục. KHÔNG đợt xuất bản thử PDF/EPUB (chỉ thị TB từ đợt 6 ch3).

## ĐỢT 11 (19/12/2026) — CỔNG SÀN + card-check vòng 2 + gap-scan 11 hệ + rà lặp chéo + probes chống tụt (c7-r10-verify.mjs · verify 173 PASS / 0 FAIL · 0 vá)

TB lệnh "Tiến hành đợt 11". Khuôn c5-r11-* / c6-r10-* (đợt 11 hai chương trước), chạy TRỌN
trong restriction 402 egress — toàn bộ đọc DB qua SQL-qua-MGMT-API control plane (khuôn
c7-r8-sql-db.mjs) + **KỶ LUẬT EGRESS MỚI đợt 11**: mọi body CHỈ dump MỘT LẦN (785KB — 10
section: body ch7 + 6 chương cũ + preface/refs/appendix, explicit columns, 0 cột embed/GraphNode),
verify + mọi scan ĐỌC DUMP CỤC BỘ → DB chỉ còn idempotent finalize (2 section) + drift probe
length() (~1KB) + byte re-read body:ch7 — tổng egress cả đợt ~1,3MB < 2 lượt full verify (763KB/lượt).

**1. CỔNG SÀN (c7-r10-gate.mjs):** body:ch7 đo chính thức **24.139 từ** (đúng số đợt 10 close —
0 drift, byte-khớp 160.780 chars) — **VƯỢT SÀN CỨNG 22.000 (+2.139)** · trong đích thiết kế
23.300–24.900 · trong trần mềm 25.000 → **QUYẾT ĐỊNH: "CHỈ CHỐT CHỨC NĂNG" — KHÔNG đợt 11b 衜,
khoán dự trữ 6 cụm GIỮ NGUYÊN không tiêu** (4 khối 衜 cụm 6 còn nguyên: multimodal ×2 ·
cross-modal ×1 · agent-adaptive ×1 @§7.11 + communit ×3 @§7.7 — verify nhóm 9). Bảng đích/đạt
đo LẠI ĐỘC LẬP 12 mục (không tin số đợt 10): **12/12 trong band bảng 2.3** — §7.1 1.833 · §7.2
1.120 · §7.3 1.418 · §7.4 2.318 · §7.5 3.284 · §7.6 1.951 · §7.7 1.843 · §7.8 2.056 · §7.9
1.537 · §7.10 3.139 · §7.11 2.796 · §7.12 570 + intro 274.

**2. CARD-CHECK VÒNG 2 (lớp A c7-r10-gapscan.mjs — khuôn c7-r3-cardcheck):** re-run toàn bộ
**154 probe đợt 4** (c7-r3-cells.json: 131 ô F 11 hệ + 23 khối phụ hệ/mảng) trên body post-đợt-10:
**154/154 PASS / 0 FAIL — 0 hệ tụt sau 6 đợt giãn 5–10**. Per-system: §7.1 13/13 · §7.2 12/12 ·
§7.3 14/14 · §7.4 15/15 · §7.5 14/14 · §7.6 14/14 · §7.7 14/14 · §7.8 13/13 · §7.9 11/11 ·
§7.10 16/16 · §7.11 18/18.

**3. GAP-SCAN 11 HỆ (lớp B — khuôn c6-r10-gapscan ±700 ký tự quanh lần nhắc + cột MỤC § NHÀ):**
đối chiếu chuỗi F/N card nội bộ đợt 1 (131 F + 34 N): **131/131 ô F mức 3 sau adjudication** —
107 ô có dấu vết tiêu chí regex trực tiếp @mục nhà + **24 ô F "hụt dấu vết" = artifact hụt từ
vựng ch7 của regex khuôn (soi tay từng ô — trích CÂU THÂN THỂ từ body + probe PASS, bảng
c7-r10-gapscan.md phần C: §7.1 ô2/ô12 · §7.2 ô2/ô4/ô12 · §7.3 ô1/ô4/ô5/ô12 · §7.4 ô2/ô4/ô8/ô12 ·
§7.5 ô2/ô12/ô15 · §7.6 ô1/ô12 · §7.7 ô1/ô12/ô15 · §7.9 ô12 · §7.10 ô12/ô15)**; **34/34 ô N hợp
lệ — KHÔNG bịa**: 23 sạch + 11 artifact từ vựng lân cận (granularit/prompt/instruction/offline/
weight — từng câu khơi được trích kèm lý do "nguồn không hỗ trợ", ví dụ ô7 N toàn bộ hệ = quy tắc
Phase 0 0 fenced prompt giữ nguyên; §7.8 ô6 N "rank/weight" là từ vựng benchmark, không hàm
chấm điểm; §7.7 ô3 N "no offline formula could price" là pha duy trì chính sách RL, không phải
2-phase architecture). Tầng đoạn + X: IRCoT 15 (§7.4+§7.8) · subgraph 6 · orchestration 19 ·
threshold-determinants 4 · pause-resume 3 · budget-control 1 · threshold-opt 1 · MemOnce 2 ·
MegaRAG 1 · SkinMind/CommunityKG/ReCAP/QuantStream3D/ReSearch/GPTCache/PseudoAct/ToR-RAG/
KAPING/GNN-RAG/SubgraphRAG/STAR-RAG-28%-22% = **0 (đúng mức cấm/giữ)**.

**4. RÀ LẶP CHÉO (c7-r10-shingles.mjs — shingle 10-từ full body, khuôn c6-r10-verify nhóm 7 +
REFRAIN c5-r11):** cross-chapter ch7 × ch0–ch5: **0 LẶP THẬT — KHÔNG CẦN VÁ** (khác c6 đợt 11:
c6 tìm thấy 1 lặp thật intro↔ch5 §5.12 phải vá +5 từ). 1 shingle thô duy nhất = **REFRAIN hợp lệ**
`routers active retrieval and agentic control govern how much retrieval` (ch7 intro × ch6 §6.10):
motif handoff 3 trục — ch0 §1.8 hứa "Chapter 7 governs how much retrieval happens at all — routers,
active retrieval, agentic control" → ch6 §6.10 trao → ch7 intro ĐÓN đúng 3 trục theo thứ tự tên
chương (nghĩa vụ hẹn đợt 2, crosschapter §HẸN #1+#3), nhúng motif ở cấu trúc khác (relative
clause) — allowlist theo khuôn c5-r11 (refrain cấu trúc, không phải lặp nội dung). **Nội chương
13 phần (intro + 12 mục) từng cặp: 0. Self-scan toàn body: 0 cửa sổ 10-từ lặp (mọi mảnh đợt
2–10 còn ĐÚNG 1 LẦN).** **3 điểm ownership bắt buộc PASS:** (a) FLARE b3/b7 — 0 shingle §7.4×§7.5 +
'Section 7.5' pointer @§7.4 đúng 1 + 'token-level' @§7.4 đúng 1 (mảng token-level thuộc §7.5);
(b) caching b10/b12 — 0 shingle J1×J2 nội §7.11 (tách tại anchor J2.1: b10 ĐỊNH LƯỢNG 1.450 từ ×
b12 MATCHING+PRECISION+IMPLEMENTATION 1.346 từ — 2 nguồn 40-60% không gộp · 2 dải 0.7-0.8/0.7-0.9
không gộp); (c) ReSearch xuyên chương — tên 0 lượt + 'deep research' ngoài §7.10 chỉ 2 chỗ tham
chiếu ngắn (intro preview 1 câu · §7.12 ledger 1 mệnh đề đếm) + 'sparse reading' 7/7 @§7.10.
**7 cờ watchlist đợt 1 PASS cả 7:** (1) §7.7 vs ch3 §4.3 — 0 câu unit-tier + 0 shingle; (2) §7.10
vs ch3 §4.3 — 0/3 số 50-60%/90%/50-70% + 0 shingle; (3) §7.10 vs ch6 §6.1 — 0 'token savings' +
0 shingle; (4) MemOnce vs ch0 §1.6 — 0 'written once' + đúng 2 lượt ngữ cảnh; (5) §7.6 rerank vs
ch2 §3.x — 0 RRF/công thức/bảng, 'rerank' đúng 2 = tên bước quy trình; (6) §7.9 subgraph vs ch5
§5.8 — 0 KAPING/GNN-RAG/SubgraphRAG + 0 shingle; (7) ReSearch xuyên = (c).

**5. PROBES CHỐNG TỤT + VERIFY TỔNG (c7-r10-verify.mjs — 16 nhóm, giữ trọn 14 nhóm khuôn đợt 10
+ nhóm 6b skeleton đợt-2 + nhóm 15 đợt-11): 173 PASS / 0 FAIL.** Mọi mảnh đợt 2–10 còn đúng 1 lần:
skeleton 48 câu + 19 anchor đợt 10 nguyên văn + thứ tự; **MỚI nhóm 6b: 207/207 câu skeleton đợt-2
toàn body** (c7-r2-backups/body-before-map.md — 12 mục + intro pre-map, strip placeholder/citation,
presence + thứ tự) — bộ probe đợt-2 đầy đủ nhất kể từ đợt 4; claims-một-lần 23/23 giữ (40-60% ×6 ·
20-30% ×3 · up-to-30 ×1 · 35% ×2 · 3-5 times ×2 · 20-60% ×1 · 40-to-60-percent ×1 · 2-5% ×1 ·
$0.10 ×2 · $1.00 ×1 · $200-300K ×1 · 28%/22% = 0 · 50-60%/90%/50-70%/token savings = 0 · 95/65×2/
78/82 @§7.8 · 40% ×3 · 60-70/up-to-70×2/up-to-60×2 @§7.10 · 0.7-0.8 ×1 · 0.7-0.9 ×1); FEED numcheck
§7.7→b11 + §7.11→b10+b12: mọi số nguyên văn bài nuôi; name-drop 0/33 + giữ mức (FLARE 16 · DRAGIN
12 · Search-o1 5 · IRCoT 15 · Self-Ask 20 · ReAct 18 · StructRAG 3 · MemOnce 2 · TRIO/FRAG/
CobbleAI/MegaRAG/Talk2Doc/scene-graph ×1 · ESSI 2 · BitDecoding-FP4 1); 衜 4 probe giữ; first-
appearance [126]→[143] monotonic + [129]-[135] @§7.6 + [136] @§7.9 + [137]/[138] @§7.10 +
[139]-[143] @§7.11 giữ thứ tự; 0 Việt/CJK; trích 965 lượt/53 nguồn + 0 treo toàn sách 143 nguồn
dùng; head/middle byte-identical đợt-10 close; refs [1]-[143] + appendix BYTE-IDENTICAL cấu trúc
đợt 3; 6 chương cũ byte-stable (50036/42782/73682/82425/143222/138387); idempotent finalize đợt 10
lần 2 'ĐÃ MỞ RỘNG'; drift probe 10/10 section DB length == dump + byte re-read body:ch7 khớp
160.780 chars (chứng minh verify quét ĐÚNG trạng thái DB hiện thời).

**6. KHÔNG VÁ:** rà lặp đợt 11 tìm 0 lặp thật → body KHÔNG đổi byte nào (khác tiền lệ c6-r10-patch
vá +5 từ); 衜 dự trữ không tiêu; đợt 11 thuần kiểm định. Nếu cần 衜 sau này: worklist §10 còn
nguyên 14 khối ~1.100-1.300 từ.

### Sản phẩm đợt 11
| tư liệu | nội dung |
|---|---|
| `c7-r10-probe.mjs` | probe transport SQL-mgmt đầu phiên (section keys + length ~1KB — không kéo content) |
| `c7-r10-dump.mjs` → `c7-r10-body-dump.md` + `c7-r10-dumps/` (ch0–ch5.md · preface.md · references.md · appendix.md · meta.json) | dump MỘT LẦN toàn bộ 10 section (785KB — kỷ luật egress; mọi scan sau đọc cục bộ 0 egress) + baseline check từng section |
| `c7-r10-gate.mjs` | cổng sàn: đo 24.139 → PASS + quyết định "CHỈ CHỐT CHỨC NĂNG" + bảng đích/đạt 12 mục đo độc lập 12/12 |
| `c7-r10-gapscan.mjs` → `c7-r10-gapscan.md` | card-check v2 154/154 (bảng A per-system) + gap-scan 15 tiêu chí ±700 ký tự + mục § nhà (bảng B/B2) + adjudication soi tay 24 F (câu thân thể) + 11 N artifact (từ khơi + câu chứa) (phần C) + tổng kết D |
| `c7-r10-shingles.mjs` → `c7-r10-shingles.md` | rà lặp chéo full: cross 6 cặp + intra 13 phần + self-scan + 3 ownership + 7 cờ watchlist + REFRAIN adjudication |
| `c7-r10-verify.mjs` → `c7-r10-verify-output.txt` | **173 PASS / 0 FAIL** (16 nhóm: 14 nhóm khuôn đợt 10 giữ trọn + 6b skeleton đợt-2 207 câu + 15 đợt-11: gate/quyết định/card-check v2/gap-scan/shingle full/ownership/watchlist + 15f drift probe DB↔dump) |

### Ghi chú kỹ thuật đợt 11
1. **Kỷ luật egress đợt 11 (mới — trả lời chỉ thị TB):** đợt 10 verify đọc toàn sách mỗi lượt
   ~763KB; đợt 11 dump MỘT LẦN (785KB content, 10 query explicit columns) rồi mọi scan/gate/
   card-check/gap-scan/shingle/verify ĐỌC DUMP CỤC BỘ — DB chỉ bị đụng bởi: probe đầu phiên (~1KB),
   idempotent finalize ×2 (2 section/lần), drift probe length() 10 dòng (~1KB), byte re-read
   body:ch7 (161KB) — tổng ~1,3MB cả đợt < 2 lượt full verify; 0 cột embed/GraphNode, 0 SELECT *.
2. **REFRAIN vs VÁ (quyết định khuôn):** shingle ch7 × ch6(§6.10) tìm đúng 1 cụm 10-từ
   trùng = motif handoff 3 trục BẮT BUỘC theo thiết kế hẹn đợt 2 (ch0 §1.8 → ch6 §6.10 → ch7
   intro) — allowlist khuôn c5-r11 (c5 đợt 11 cũng allowlist 3 refrain, chỉ c6 có lặp thật cần
   vá). Phân biệt với c6: lặp thật c6 là 18-từ hình ảnh đặc thù lặp nội dung; motif này là cụm
   tên 3 trục chương (chính là tên chương + lời hẹn) dùng ở cấu trúc câu khác — vá sẽ phá
   skeleton intro + head byte-identity + 207-câu đợt-2, và không có "nơi sở hữu" hợp lý khác
   cho lời đón handoff.
3. **Gap-scan 24 ô F "hụt dấu vết":** regex 15 tiêu chí khuôn ch5/ch6 hụt từ vựng ch7 (ví dụ ô12
   Sweet Spot ch7 viết "benefit most/earns its keep" thay "sweet spot/use case") — adjudication
   trích câu thân thể từng ô + 154 probe card-check v2 PASS làm bằng chứng mức 3 (bảng C
   c7-r10-gapscan.md); 11 ô N artifact = từ vựng lân cận (không bịa — câu khơi được trích đủ).
4. **Skeleton đợt-2 probe (nhóm 6b):** dùng body-before-map (đợt-2 pre-map, 6.421 từ) + strip
   placeholder {{ch7-n}}/citation + chuẩn hóa khoảng-câu; 207/207 presence + thứ tự — bao trọn
   "mọi mảnh đợt 2" mà các verify đợt 5-10 chỉ phủ từng vùng; mảnh đợt 3-10 phủ trọn qua 14 nhóm
   khuôn + byte-identity chain (head/middle đợt-9 close + backup đợt-10).

### Trạng thái toàn sách sau đợt 11
References **143 nguyên vẹn byte** · appendix **7 khối nguyên vẹn** · body 7 chương
**7.184/6.357/11.321/12.346/21.020/20.443/24.139** + preface 929 · **0 trích treo toàn sách**
(143 nguồn dùng) · 6 chương cũ byte-stable (50036/42782/73682/82425/143222/138387 chars) ·
body:ch7 byte-khớp dump (160.780 chars — 0 drift sau đợt 10) · card 11 hệ 154/154 ·
0 lặp chéo thật · 衜 dự trữ còn nguyên.

**Sau đợt 11 → đợt 12 (CHỐT CHƯƠNG):** verify tổng thể khuôn chốt 8 bước (refs liên tục
[1]–[143] · 0 trích treo · chú giải khớp · render marked sạch · 0 ký tự Việt/CJK · 12 mục
nguyên vẹn · số từ cuối · preface/thương hiệu không đụng — khuôn c6-r12-final-verify.mjs) +
đo tỷ lệ cuối % core/toàn bộ đối chiếu bảng đích 2.3 từng mục (đạt/hụt/vượt, giải trình theo
khoán — sàn đạt 24.139/22.000, trần 25.000 không vượt) + commit tư liệu toàn chương + push
origin + xác minh GitHub API + báo cáo TB kèm **bảng card 11 hệ trước/sau** (đợt 1 131 F + 34
N → đợt 11 154/154 mức 3) + **bảng đích/đạt 12 mục** (12/12 band bảng 2.3). KHÔNG đợt xuất bản
thử PDF/EPUB (chỉ thị TB từ đợt 6 ch3 — giữ cho đợt 12).

## ĐỢT 12 (20/12/2026) — CHỐT CHƯƠNG 7: verify khuôn chốt 8 bước + tỷ lệ cuối + bảng card 11 hệ + bảng đích/đạt 12 mục (c7-r12-final-verify.mjs · 115 PASS / 0 FAIL)

TB lệnh "Tiến hành đợt 12 của chương 7 rồi pushcode". Khuôn c6-r12-final-verify.mjs viết lại
cho ch7 + khóa hồi quy đợt 11 (c7-r10-verify.mjs 173 PASS). KỶ LUẬT EGRESS giữ tiếp: toàn bộ
verify ĐỌC DUMP CỤC BỘ đợt 11 (c7-r10-dumps/* — đã byte-verify DB↔dump 10/10 đợt 11), DB chỉ
còn drift probe length() 10 section ~1KB (SQL-qua-MGMT-API c7-r8-sql-db.mjs) + THAY byte
re-read body:ch7 (161KB đợt 11) bằng **snapshot cross-check Phương án C** (db/book-snapshot.json
— pull 19/12 09:43 SAU dump đợt 11, byte-khớp cả 10 section, 0 egress) — chuỗi chứng cứ
DB == dump == snapshot. Đợt 11+12 KHÔNG ghi DB → 0 idempotent finalize cần chạy. KHÔNG xuất bản
thử PDF/EPUB.

**8 bước khuôn chốt (43 PASS):** (1) refs 143 mục liên tục [1]–[143] + refs/appendix
BYTE-IDENTICAL cấu trúc đợt 3 · (2) 0 trích treo toàn sách 7 body 111·123·212·342·494·728·965
lượt + preface + appendix — 143 nguồn dùng, 18 nguồn mới [126]–[143] đủ, artifact fence cosine
J2.2 nguyên · (3) appendix 143 chú giải khớp References 0 lệch + 18 chú giải mới đúng thứ tự +
6 đoạn datasets nguyên bản đợt 3 · (4) render marked sạch 10 section · (5) 0 ký tự Việt/CJK
(preface chỉ 3 chữ ký) · (6) 12 heading nguyên tên + 0 ### + outline toàn sách 7 chương ·
(7) body 24.139 + 12 mục khớp từng con + intro 274 + ch0–ch6 nguyên vẹn từ+byte (50036 · 42782
· 73682 · 82425 · 143222 · 138387 · 160780) · (8) preface 929 + sạch "The Source" mọi phần ·
(9) 0 placeholder/TODO + 241 nhóm [n, n] đúng format · (10) chuyển tiếp ch0 §1.8 hứa → ch6
§6.10 trao 3 trục → ch7 intro ĐÓN đúng thứ tự tên chương → §7.12 transition ch8 Measuring
(measuring RAG + work order + khép vòng intervention map + preview golden sets/judges/
regression).

**Khóa hồi quy đợt 11 (66 PASS):** cổng sàn re-measure 24.139 ≥ 22.000 (+2.139) · body ==
dump byte · card-check v2 154/154 re-run (131 ô F + 23 khối phụ — per-system 13/12/14/15/14/
14/14/13/11/16/18) · skeleton đợt-2 207 câu + vùng mới 48 câu + 19 anchor nguyên văn đúng thứ
tự · claims-một-lần đầy đủ (40-60% ×6 · 20-30% ×3 · 95/65×2/78/82 @§7.8 · 60-70/up-to-70×2/
up-to-60×2 @§7.10 · 0.7-0.8 + 0.7-0.9 ×1 @§7.11 · $0.10×2/$1.00/$200,000-$300,000 @§7.4 ·
STAR-RAG 28/22=0 · cờ 50-60%/90%/50-70%/token-savings=0) · numcheck §7.7→b11 + §7.11→b10+b12
(0 số ngoài bài nuôi) · name-drop 0/33 + giữ mức (FLARE 16 · DRAGIN 12 · Search-o1 5 · IRCoT 15
· Self-Ask 20 · ReAct 18 · StructRAG 3 · MemOnce 2 · TRIO/FRAG/CobbleAI/MegaRAG/Talk2Doc/
scene-graph ×1 · ESSI 2 · BitDecoding-FP4 1) · 衜 4 probe giữ (multimodal ×2 · cross-modal ×1
· agent-adaptive ×1 @§7.11 · communit ×3 @§7.7) · first-appearance [126]→[143] monotonic +
[129]–[135] @§7.6 tăng dần + [136] @§7.9 + [137]<[138] @§7.10 + [139]–[143] @§7.11 · pools
§7.7 96/9 nguồn + §7.11 115/12 nguồn ([141] 34 lượt trục) + §7.12/intro 0 trích + toàn body
965/53 · 3 ownership (a FLARE 0 shingle §7.4×§7.5 + pointer · b caching 0 shingle J1×J2 tách
anchor J2.1 — b10 1.450 từ × b12 1.346 từ · c ReSearch 0 name + 'deep research' 11 lượt =
9/11 @§7.10 + 2 tham chiếu ngắn intro/§7.12 + 'sparse reading' 7/7 @§7.10) · 7 cờ watchlist ·
shingle cross 0 thật + 1 REFRAIN motif handoff hợp lệ · nội chương 13 phần 0 · self-scan 0 ·
drift probe 10/10 · snapshot cross-check 10/10.

**TỶ LỆ CUỐI (giải trình khoán):** body 24.139 = **99,1% thước core** (24.364 — 12 bài) ·
**76,6% thước toàn bộ** (31.520) · sàn cứng 22.000 ĐẠT +2.139 (không đợt 11b 衜 — khoán dự trữ
giữ nguyên) · đích thiết kế 23.300–24.900 ĐẠT (tâm 24.100, lệch +39) · trần mềm 25.000
KHÔNG vượt (biên 861). **Bảng đích/đạt 12 mục: 12/12 ĐẠT — 0 hụt · 0 vượt** (§7.1 1.833 ·
§7.2 1.120 · §7.3 1.418 · §7.4 2.318 · §7.5 3.284 · §7.6 1.951 · §7.7 1.843 · §7.8 2.056 ·
§7.9 1.537 · §7.10 3.139 · §7.11 2.796 · §7.12 570 + intro 274) — phân bổ trích 84·63·63·92·
153·63·96·57·61·118·115·0. **Bảng card 11 hệ trước/sau:** đợt 1 crosschapter (8 hệ 0 hit —
Self-Route/FLARE/DRAGIN/Search-o1/Self-Ask/ReAct/semantic caching/question-complexity-router;
3 hệ diện chạm — StructRAG 1 câu ch0 §1.5 · adaptive retrieval 1 câu góc unit-tier ch3 §4.3 ·
sparse reading 5 lượt góc reading ch0/ch3/ch6) → chốt: 11/11 card chính mức 3 @mục nhà, 154/154
probe, chỗ cũ giữ tham chiếu ngắn 0 shingle (chi tiết c7-r12-report.md mục 3).

**Toàn sách sau chốt:** 7 chương 102.810 từ body (7.184+6.357+11.321+12.346+21.020+20.443+
24.139) + preface 929 + refs 2.884 + appendix 10.638 = **117.261 từ toàn bản thảo** · refs
[1]–[143] · appendix 7 khối chương · ch8 Measuring + ch9 Security chờ biên tập (khuôn 12 đợt +
cổng sàn mặc định, đo trước đặt băng riêng).

**Tư liệu đợt 12:** c7-r12-final-verify.mjs + c7-r12-verify-output.txt (115 PASS / 0 FAIL) +
c7-r12-report.md (báo cáo TB 2 bảng) + key-map +ĐỢT 12 + plan checklist [x] Đợt 12. Tiếp theo:
TB duyệt — ch8 Measuring (6 bài) đo trước `c8-plan-measure.mjs` khuôn c7-plan-measure.mjs.
