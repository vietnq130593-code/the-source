# ĐỢT 4 CH6 — RÀ BIÊN TẬP VIÊN TOÀN VĂN (c6-r3-review.md · 18/12/2026)

Khuôn ch5 đợt 4 (c5-r3-review.md · c5-r3-* scripts) · chuẩn đối chiếu **đích bảng 2.3
c6-rounds-plan.md** (không phải band cũ). Input: body:ch6 **6.490 từ** (dump c6-r3-dump.mjs →
c6-r3-body.md, 10 mục, 0 placeholder — post-đợt-3 đã map [109]-[125]) × **9 bài gốc**
(c6-r0-bodies.txt: b1 4.227 · b2 3.371 · b3 2.664 · b4 1.460 · b5 1.865 · b6 1.500 · b7 3.766 ·
b8 2.665 · b9 1.703 từ). Phạm vi: đối chiếu từng mục theo bài nuôi · numcheck · card-check
vòng 1 · rà ownership b2/b9 · transition 2 đầu · KHÔNG đụng đánh số (chỉ vá trích dẫn đúng chỗ
đã có số trong [1]-[125] — không thêm/xóa mục refs nào).

---

## A. ĐỐI CHIẾU BODY × TỪNG BÀI (9/9 + chốt — chuẩn: claim khớp nguồn + trích đúng nguồn)

| mục | bài nuôi | điểm đối chiếu claim | kết quả | phát hiện |
|---|---|---|---|---|
| §6.1 | b1 | 36 (explicit→implicit · hybrid decision · zero-or-T single point vs adaptive-shortening · long-horizon · experience-handoff distill · consistency checks 3 loại · cannot-replace up-to-date/specialised · high-stakes · hybrid path · training datasets · multi-objective · curriculum+distill · continuous [14] · latent-space no-record · correction-vs-abandonment · protocols missing · think-out-loud · eval datasets · two-pass · traceability · tension · uncertainty guidance · entropy+semantic vs binary · task-specific metrics · misjudge · prestige bias · multi-agent disagreement · controlled experiments · reliability compromised · sparse reading 60% · real-time/mobile · simple-task overhead · complexity claws back · lightweight selective · G-CAST · KG middle ground · multi-mechanism hybrids · specialised eval · bias research · UQ efficient · domain-specific · protocols) | 33/36 khớp | R-P1: "burning computation without proportional accuracy [110]" gộp 2 claim — redundancy [b1[2]→110] ✓ nhưng "without proportional gains in accuracy" là b1[4]→[49] (dòng 17 bài gốc) → thiếu [49]. R-P2: "small errors carry outsized consequences… rigorous validation… [112]" — bài gốc trích [8]→[1] (dòng 41); [112]=b1[5] chỉ được trích cho traceability (dòng 76) + protocols (dòng 70/156). R-P3: "domain-specific reflection [112]" — bài gốc trích [8]→[1] (dòng 154). Chấp nhận A1: "standing tension [114]" — b1[3,5] nhưng [3]=[114] là nguồn chủ của mảng auditability; neo đơn nguồn giữ nguyên |
| §6.2 | b5 | 20 (ambiguous+outdated · melanoma 2019/2023+40% · telecom static · no-mechanism confident · 4 components T5-large · công thức Σw=1 fenced · 0.85/0.7 · NER 4 strategies · 5G→3GPP 2026 · evaluator tuning · hybrid KB-depth+web-currency · 4-step verification · legal/medical verify · conflict hierarchy 4 bậc · 34/28/41/56 + 2.3/1.8/3.2 · 85-95/70-85/50-75 · 92/76 · 88/65 · 85 · 0.9→78%/0.7-0.8/0.6− · overhead · threshold 2 chiều · KG+web quality · overload · text-only/proprietary/ethics · applications health/legal/telecom · multimodal radiology · adaptive thresholds · cross-domain/interactive/personalized/edge) | 16/20 khớp | R-P4: câu 4-components + T5-large trích [11] nhưng bài gốc KHÔNG trích gì cho danh sách components (mô tả kiến trúc riêng của b5; [2]→[11] chỉ được trích cho công thức dòng 467) → bỏ trích, câu công thức giữ [11]. R-P5: "every failure trigger adds processing steps" thiếu [18] (b5[6] dòng 535) — clause sau đã có [115] riêng. R-P6: "live regulations" = b5[8]→[116] (dòng 551) — bracket [40, 115] thiếu [116]. R-P7: "adaptive thresholds tuning themselves" = b5[7]→[40] (dòng 557) — bracket [15] thiếu [40] |
| §6.3 | b2 | 37 (3 loại lỗi · genuinely-absent vs poorly-indexed · grader gatekeeper · rewriting AI-2024 ví dụ · web 3-5× · layer costs 5-10/20-30/200-500 · misalign 3 dạng · +15-25% · KG recession→downturn · grader sót 30% · temporal 2008 · KB structure 40% · absence legal/medical · web 70-85% · rewriting 10-15% · hybrid KG-first · adaptive +20-30% · hierarchy ổn định · grader-first 40-60% · rewrite-first 25-35% · web-first 50-70% · 10.000→2-4 GPU-hours · memory 1-2/10-15/30-50 · KG enhance 3 lớp · 80-90% vs 60-70% · relational rewriting · KG filter web · temporal KG · granularity vừa · KG-vs-vector debate · rewriting overhead · no-universal-threshold · metrics không đo sequence · single-strategy advocates · adaptive +30-50% · temporal+causal · parallel 20-40% · domain frameworks · XAI) | 36/37 khớp | R-P8: "explainable paths showing why a strategy was chosen [38]" — b2[7]→[37] (dòng 276); [38]=b2[1] chỉ neo "sharper error-type detection" (dòng 274) → bracket cuối thêm [37] |
| §6.4 | b9 | 18 (3 failure types trỏ chéo §6.3 · accuracy-vs-speed mandates · static fallbacks · grader cheapest · 40-to-60% early rejection · strictness balance · rewriting trong framework + context · 35-50% cross-lingual · web 2-3× unavoidable · multi-stage filtering · grader 30-50% thấp hơn · rewriting 25-40% · web-gap 20-30% · domains health/legal/power+TCM/finance · modular frameworks · KG predict · ML +15-20% · cost-benefit frameworks + benchmarks + temporal) | 17/18 khớp | R-P9: "temporal reasoning folded into selection, because information currency changes which intervention is worth its price [21, 28, 18, 41]" — b9[13,14]→[28],[117] (dòng 886) → bracket thiếu [117] |
| §6.5 | b6 | 20 (small-draft/large-verify · not-same-depth · parallel retrieval-vs-draft · narrow search space · fewer params/ops · order-of-magnitude · filtering uncertain · KG structured evidence · task-appropriate capacity · linear error-propagation · iterative sharpen query · multi-hop successive · diminishing-returns · convergence 3 metrics · KG topology weakly-relevant · high-stakes vs time-sensitive · overhead negates simple · structure-aware single-step · generalist-vs-specialised verify · domain variability · adaptive criteria · enterprise graph-db · police equipment · shrinking bill) | 20/20 khớp | không — mục sạch 100% |
| §6.6 | b7 | 29 (2-mode hallucination/omission · asymmetric costs · binary retrieval · 3 chiều confidence · verbalized prompt verbatim + Tian overconfidence + few-shot · entropy softmax · Kadavath first-token · misleading complex · Farquhar semantic entropy · epistemic vs aleatoric · normalized scoring · abstention capability · thresholds per domain + dynamic · decision interfaces robotics · representation invariance · explain refusals · redistribution · medical 90% · KG perturbation deformation · multi-hop probing · creative vs legal balance · TRIO debate · mKG VQA overhead · instantaneous vs Fisher · scalar/decomposition/distribution · how-not-whether · graph probing dermatology · remasking diffusion · scaling laws · autonomous interfaces · applications) | 26/29 khớp | R-P10: "treat retrieval as binary… [15]" — b7[2]→[14] (dòng 655); [15]=b7[1] chỉ trích cho calibration-challenge (dòng 653) + verbalized (dòng 665) + mKG (dòng 703). R-P11: "or a distribution [3, 120]" — b7[6]→[119] (dòng 707) → thêm [119]. R-P12: "clinical decision support, scientific synthesis, legal research [65, 121]" — b7[9]→[121] không trích cho 3 ứng dụng này (dòng 723 không trích; neo gần nhất [5]→[65] qua legal research + scientific literature dòng 715) → bỏ [121]. Chấp nhận A2: câu chốt "how to calibrate, not whether [119]" — Conclusion b7 không trích, neo [119] (nguồn gần nhất mảng controversies) giữ nguyên |
| §6.7 | b8 | 26 (hypothetical-document nối ch2 · recall terminology-gap · generated docs mang hallucination đúng-format · hybrid 3 method · trust complexity · tie 2 docs · statistical-patterns vulnerability · grounding→hallucination mechanism · retrieving→evaluating · multidimensional 4 chiều · synthetic mix · KG "Paris is the capital of Germany" · credibility 3 trục · score balance · RRF vai trò 2 câu — công thức giữ ch2 · KG-enhanced ranking-time · LLM-rerank bias training-data-like · cross-verification · quadratic-or-worse · latency real-time · domain/query depths · pre- vs post-generation · reference knowledge · graphs-good/graphs-missing · bias penalize novel-but-valid · selective/approximate · adaptive depth · domain KG legal/clinical · learning-to-rank · fact-checking + confidence scoring nối §6.6 · synthetic metadata) | 22/26 khớp | R-P13: "factual… and a synthetic document… tie [37]" — b8[1]→[8] (dòng 747); [37] đã neo clause methods đầu câu. R-P14: "filtering before generation keeps fabrication out… [37, 12]" — keeps-reliable là b8[1]→[8] (dòng 789); [12] không được trích ở mảng pre/post. R-P15: "domain-specific evaluation methods [38]" — b8[3]→[12] (dòng 791) → thêm [12]. R-P16: "A biased layer penalising novel-but-valid… [37]" — penalize-novel là b8[1]→[8] (dòng 793) |
| §6.8 | b4 | 13 (real retrieval misses · trained-on-ideal fragility · 40% drop · medical single-paper example · UC Berkeley · (query, oracle+distractor, chain) · overlapping vocabulary · 6 mechanisms filtering/pathways/redundancy/attention/implicit/fact-checking · robustness across domains + ratio bill · over-cautious · medical/legal dismissiveness · 30/70 debate · labeling cost · imperfect-retrieval product · adaptive ratios + multi-hop/KG + self-supervised) | 12/13 khớp | R-P17: "returns an incomplete answer with full confidence" — b4 dòng 378 chỉ nói "incomplete or incorrect", KHÔNG nói confidence (cụm confidence là motif mượn từ b5 §6.2) → soften bỏ "with full confidence" |
| §6.9 | b3 | 25 (cross-modality conflicts · benign-text vs malignant-image · 4 paradigms · majority-voting/arbitrary · SkinMind · financial narrative/tabular/charts · KG explicit relationships · traversal + constraint checking · Entity-A-Property-X · 3 tiêu chí credibility/temporal/relevance · guideline-vs-case hierarchy · feedback loop · unified KG · temporal financial · asymmetrical dermatology · explainability trace · cross-modal discovery · modal alignment · computation latency · benchmarks thiếu ground-truth · construction multimodal understanding · bias propagation · per-domain weighting · pixel↔token construction · hybrid resolution 3 kiểu · approximate reasoning · expert override) | 24/25 khớp | R-P18: "approximate reasoning for latency-bound deployments [18]" — b3[4,5]→[124],[18] (dòng 356) → thêm [124] |
| §6.10 | chốt | 2 (ledger 9 hệ khớp mọi con số chương: 60% savings · 2.3/3.2 multipliers · hallucination↔omission line audit; transition ch7 routers/active/agentic đúng lời hứa ch0 §1.8 "Chapter 7 governs how much retrieval happens at all — routers, active retrieval, agentic control") | 1/2 khớp | R-P19: "reflection tokens… priced at up to 60% of the tokens" — 60% là SAVINGS (b1[11]→[21]) chứ không phải bill; cách viết hiện đọc thành chi phí → đảo nghĩa con số, vá "at savings of up to 60% of the tokens" (tiền lệ ch5 §5.12 ledger lặp số nguyên: "2.5–3 times the storage", "300–500%" ✓) |

**Tổng: 226 điểm đối chiếu claim toàn 9 bài + chốt; 19 phát hiện cần vá (P1-P19), 2 điểm chấp
nhận có ghi chú (A1/A2); 0 claim xuyên tạc nguồn, 0 số bịa, 0 hệ thống name-drop cấm.**

## B. NUMCHECK (c6-r3-numcheck.mjs → c6-r3-number-raw.txt)

- **69 con số dữ liệu khác nhau** trong body: 59 thấy trong kho nguồn (chuẩn hoá en-dash/comma)
  + 10 "không thấy" = 10 số heading nội bộ (6.1–6.10 — trích xuất artifact, không phải số liệu)
  → **0 con số bịa**.
- **49/49 probe số card chốt PASS** (đúng BÀI NUÔI: b1 60% · b5 34/28/41/56 · 2.3/1.8/3.2 ·
  0.85/0.7 · 78% · 40%-survival · 85-95/92/76/88/65/85 · b2 3-5× · 5-10/20-30/200-500 ·
  15-25 · 30% · 40% · 70-85/10-15 · 20-30 · 40-60 · 25-35 · 50-70 · 10,000 · 2-4 · 1-2% ·
  30-50% · 80-90 · 30-50 · 20-40 · b9 40-to-60 (dạng chữ) · 35-50 · 2-3 · 30-50 · 25-40 ·
  20-30 · 15-20 · b7 0-100%/90% · b8 quadratically · b4 40%/30% · b6 order-of-magnitude).
- Chống lặp + quy tắc đặc biệt: **28% đúng 1 lượt §6.2 kèm "hallucination rates"** ✓ ·
  **22% (STAR-RAG card ch2) KHÔNG có trong body** ✓ · **34% đúng 1 lượt §6.2** ✓ ·
  **40–60% 1 lượt §6.3** + **"40 to 60%" 1 lượt §6.4** (quy tắc 7 cards-internal — 2 claim
  khác nguồn, mỗi mục 1 lần, phân biệt dạng viết) ✓.

## C. CARD-CHECK VÒNG 1 — 105 ô F × 9 hệ (cards-internal.md phần ch6)

| hệ | F | baseline ≥1 câu | thiếu/mỏng |
|---|---|---|---|
| Reflection Tokens §6.1 | 13 | 13 | (ô 4 trace = zero-or-T single decision point [109] ✓; ô 6 F* entropy+semantic [110] ✓; ô 8 latency "every millisecond" [49] ✓; ô 11 scaling "long-horizon + resource-constrained" ✓; ô 13 prestige bias ✓; ô 14 task-specific metrics ✓; ô 15 eval datasets + two-pass [114] ✓) |
| CRAG §6.2 | 12 | 12 | (ô 3 = 4-component pipeline ✓; ô 4 = melanoma trace ✓; ô 6 = công thức fenced ✓; ô 8/9 = 2.3×/1.8×/3.2× ✓; ô 10 = accuracy stratification ✓; ô 11 = threshold dial 78% ✓; ô 12 = 0.7-0.8 sweet spot ✓; ô 13 = confident-with-flawed failure mode ✓) |
| Error-Mitigation §6.3 | 13 | 13 | (ô 6 F* confidence thresholds 0.85/0.7 → mục đích A1.4 sequence costs đầy đủ) |
| Optimal Sequence §6.4 | 10 | 10 | (ô 6 F* grader thresholds; 40-to-60 khác 40–60 §6.3 ✓ ownership) |
| Speculative RAG §6.5 | 10 | 10 | (ô 6 F* filtering uncertain/critical [118] ✓) |
| Confidence Calibration §6.6 | 12 | 12 | (ô 7 prompt verbatim nguyên văn "How confident are you in this answer? (0-100%)" ✓ — artifact thật) |
| Rerank-for-Hallucination §6.7 | 13 | 13 | (ô 6 F* score-combining [12] ✓; góc riêng giữ ch2: 0 công thức RRF, 0 bảng so sánh — chỉ 2 câu vai trò + trỏ "the balance Chapter 3 details with its formula" ✓) |
| RAFT §6.8 | 9 | 9 | (ô 5 = fine-tuning data format ✓; ô 13 = over-cautious + dismissiveness ✓) |
| TruthfulRAG §6.9 | 14 | 14 | (card đầy nhất chương — chỉ ô 7 N) |

**105/105 ô F có baseline ≥1 câu đúng mức nguồn; 0 ô thiếu → KHÔNG cần ghi thêm worklist cụm
mở rộng.** Hệ phụ tầng đoạn đủ mức (TRIO §6.6 2-3 câu [14] tái dùng ✓ · Tian/Kadavath/Farquhar
tên có bằng chứng ✓ · zero-or-T/experience-handoff/sparse-reading/G-CAST đúng mức ✓ · majority
voting §6.9 ✓ · modular frameworks §6.4 [8, 37] ✓ · SkinMind 2 điểm 1-2 câu [65] đúng quy tắc
cross-chapter ✓ · RRF 2 câu [37] ✓ · KG-enhanced/LLM-rerank/cross-verification ✓ · T5-large
trong trace CRAG ✓). N-cấm (Self-RAG/CoVe/FLARE/DRAGIN/Search-o1/GPTCache/Adaptive-RAG/
Self-Route): 0 match trong body — giữ nguyên quyết định đợt 1 (verify c6-r1 đã probe 34
name-drop 0 nhắc; đợt 4 verify chạy lại).

## D. TRANSITION + VĂN PHONG + OWNERSHIP b2/b9

- **ch5→ch6**: ch5 §5.12 kết "self-reflection, the intervention Chapter 1 promised as the
  book's next stop" → ch6 intro mở "Chapter 5 ended by handing this chapter a mirror… Chapter 1
  promised self-reflection as the next stop on the intervention map — and this chapter keeps
  the promise" — KHỚP, không đứt mạch (ch0 hiển thị Chapter 1 · §1.8 hứa "Chapter 6 lets the
  system reflect on and correct its own retrieval" — verify trực tiếp DB 18/12).
- **§6.10→ch7**: "Routers, active retrieval, and agentic control govern how much retrieval
  happens at all" — trùng nguyên cụm lời hứa ch0 §1.8 "Chapter 7 governs how much retrieval
  happens at all — routers, active retrieval, agentic control" ✓; "the intervention Chapter 1
  promised next" ✓.
- **Ownership b2/b9 (mục 2.5 kế hoạch)**: bản đồ 3 lỗi + chi phí theo LỚP (5-10/20-30/200-500 ·
  memory 1-2/10-15/30-50 · 15-25 · 30% · 40% · 70-85/10-15) = §6.3 ✓; trình tự + chi phí theo
  THỨ TỰ (40-to-60 · 35-50 · 30-50 · 25-40 · 20-30 · 15-20) + domains + emerging = §6.4 ✓;
  §6.4 trỏ chéo §6.3 tường minh ("starting from the error map of §6.3") ✓; hierarchy
  grader<rewriting<web §6.4 chỉ nhắc ngữ cảnh ("cheapest place to say no", "most expensive
  instrument") không diễn lại bảng số ✓; 2 cụm 40–60 khác nguồn khác nghĩa, khác dạng viết,
  mỗi mục 1 lần ✓; adaptive future §6.3 (b2[5]→[28] +30-50%) khác emerging §6.4 (b9[3,5]→[8],
  [37] + ML b9[3,13]→[8],[28] +15-20%) — 0 mảng viết 2 lần. Đợt 11 shingle nội chương sẽ rà
  lại lần 2.
- 10 heading §6.1→§6.10 đúng thứ tự; 0 heading ###; 0 ký tự Việt/CJK; 0 placeholder {{ch6-n}};
  body 6.490 từ trong băng skeleton-luôn-được (5.500-6.800 đợt 4); trích 283 lượt/42 nguồn
  giữ nguyên (verify đợt 3).

## E. VÁ ĐỢT 4 — 19 vá body + 1 đồng bộ chú giải appendix (c6-r3-patch.mjs · guard idempotent + backup)

Tất cả vá body là **đổi/thêm/bỏ lượt trích vào số ĐÃ CÓ trong [1]-[125]** — không thêm nguồn
mới, không renumber, không đụng References. 1 vá content soften (P17), 1 vá đảo nghĩa số (P19),
1 vá đồng bộ chú giải [112] appendix (P20 — hậu quả trực tiếp của P2/P3: chú giải đợt 3 viết
theo body đót 2, phải bỏ 2 mảng giờ về [1]). Cơ sở: bảng trích của CHÍNH bài gốc (b1 trích [8]
cho high-stakes validation dòng 41 + domain-specific dòng 154; b5 không trích gì cho component
list; b7[2] cho binary; b8[1] cho tie/pre-gen/penalize; v.v.).

| # | mục | trước | sau | lý do (bài gốc tự trích) |
|---|---|---|---|---|
| P1 | §6.1 waste | …without proportional accuracy **[110]**. | …**[110, 49]**. | b1 dòng 17: "consuming significant computational resources without proportional gains in accuracy [4]→[49]" — câu gộp đủ 2 nguồn |
| P2 | §6.1 high-stakes | …does not move inside the model **[112]**. | …**[1]**. | b1 dòng 41: "cannot replace the rigorous validation required in high-stakes applications [8]→[1]"; [112]=b1[5] chỉ neo traceability/protocols |
| P3 | §6.1 future list | domain-specific reflection **[112]**, | domain-specific reflection **[1]**, | b1 dòng 154: "domain-specific applications… [8]→[1]" |
| P4 | §6.2 components | …cannot rescue the retrieval **[11]**. The evaluator | …cannot rescue the retrieval. The evaluator | b5 dòng 450-455: component list KHÔNG trích (kiến trúc riêng của b5); [2]→[11] chỉ neo công thức dòng 467 (câu sau giữ nguyên) |
| P5 | §6.2 overhead clause 1 | …adds processing steps**;** threshold tuning | …adds processing steps **[18]**; | b5 dòng 535: "each potential retrieval failure triggers additional processing steps [6]→[18]" — clause 2 đã có [115] riêng |
| P6 | §6.2 applications | evolving telecom standards **[40, 115]** | …**[40, 116, 115]** | b5 dòng 551: legal "current regulations [8]→[116]" — live regulations thiếu nguồn |
| P7 | §6.2 future list | …before going outside **[15]**. | …**[15, 40]**. | b5 dòng 557: "adaptive confidence thresholds… [7]→[40]" |
| P8 | §6.3 future list | …a strategy was chosen **[38]**. | …**[38, 37]**. | b2 dòng 276: "Explainable AI… [7]→[37]"; [38] chỉ neo error-detection dòng 274 |
| P9 | §6.4 measurement | …worth its price **[21, 28, 18, 41]**. | …**[21, 28, 18, 41, 117]**. | b9 dòng 886: temporal reasoning "information currency [13, 14]→[28],[117]" |
| P10 | §6.6 binary | …completeness, relevance **[15]**. | …**[14]**. | b7 dòng 655: binary treatment + failure modes [2]→[14]; [15]=b7[1] không neo claim này |
| P11 | §6.6 representations | …or a distribution **[3, 120]**. | …**[3, 120, 119]**. | b7 dòng 707: "distribution rather than a point estimate [6]→[119]" |
| P12 | §6.6 applications | …legal research **[65, 121]**. | …**[65]**. | b7 dòng 723 không trích; neo gần nhất [5]→[65] (legal research + scientific literature dòng 715); [121]=robotics không neo 3 ứng dụng này |
| P13 | §6.7 tie | …scoring high on a different metric **[37]**. | …**[8]**. | b8 dòng 747: tie claim [1]→[8]; [37] đã neo methods đầu câu |
| P14 | §6.7 pre/post | …prevents less **[37, 12]**. | …**[37, 8]**. | b8 dòng 789: keeps-reliable [1]→[8]; [12] không được trích trong mảng pre/post |
| P15 | §6.7 methods-missing | …it may not have **[38]**. | …**[38, 12]**. | b8 dòng 791: domain-specific evaluation methods [3]→[12] |
| P16 | §6.7 bias | …its own hallucination source **[37]**. | …**[8]**. | b8 dòng 793: penalize novel-but-valid [1]→[8] |
| P17 | §6.8 soften | returns an incomplete answer **with full confidence** [37, 17]. | returns an incomplete answer [37, 17]. | b4 dòng 378: "incomplete or incorrect" — KHÔNG nói confidence; motif confidence thuộc b5 §6.2 |
| P18 | §6.9 approximate | …latency-bound deployments **[18]**. | …**[124, 18]**. | b3 dòng 356: efficient algorithms + approximate reasoning [4, 5]→[124],[18] |
| P19 | §6.10 ledger 60% | …inside the model, **priced at up to 60% of the tokens**; | …inside the model, **at savings of up to 60% of the tokens**; | b1[11]→[21]: 60% là SAVINGS không phải bill — cách viết cũ đảo nghĩa con số (tiền lệ ledger ch5 lặp số nguyên ✓) |
| P20 | appendix [112] | "high-stakes domains — medical diagnosis, legal analysis, financial planning — where small errors carry outsized consequences and rigorous validation does not move inside the model, the traceability those domains demand from otherwise capable systems, domain-specific reflection, and the standardised evaluation protocols…" | "the traceability high-stakes domains — medical diagnosis, legal analysis, financial planning — demand from otherwise capable systems, and the standardised evaluation protocols the field still lacks." | đồng bộ chú giải sau P2/P3: 2 mảng "small errors/validation" + "domain-specific reflection" giờ về [1]; [112] giữ traceability + protocols (chính xác b1[5] dòng 70/76/156) |

Không vá: A1 tension [114] (nguồn chính mảng audit); A2 các câu chốt tổng hợp neo đơn nguồn
(§6.3 [38] · §6.4 [18] · §6.6 [119] — Conclusion bài gốc không trích); các câu đã khớp nguồn.
Không đụng References (125 mục nguyên vẹn); không đụng chú giải nào khác ngoài [112].

**Hậu quả có chủ đích của P2/P3:** first-appearance của [112] trong body dịch Sau [113] (cả 2
vẫn first-appear trong §6.1) — do 2 lượt trích [112] sai vị trí đầu §6.1 đã vá về [1] đúng bài
gốc. Numbering [109]-[125] khoá từ đợt 3 (map MỘT lần — cấm renumber); đúng attribution ưu
tiên hơn trật tự cosmetic. Verify đợt 4 đổi bất biến thành "first-appear đúng Mục theo key-map
đợt 3" + probe độ lệch có chủ đích — PASS.

## F. GHI WORKLIST / CỤM MỞ RỞNG

Card-check vòng 1: **105/105 ô F có baseline → KHÔNG có ô nào thiếu** → không cần bổ sung
worklist cụm A-F. Các mảng "mỏng chờ giãn" đã có sẵn trong 衜 dự trữ 6 cụm của worklist đợt 1
(probabilistic-UQ chi tiết b1 · telecom domain b5 · police workflow b6 · temporal-causal b2 ·
scaling-laws b7 · financial-schema b3 — dùng khi cổng sàn đợt 11 cần). Ownership b2/b9 sạch —
đợt 7 viết 2 mục chung 1 phiên theo đúng kế hoạch, đợt 11 shingle nội chương rà lần 2.
Ghi sổ kỹ thuật: probe numcheck "b9 40 to 60%" phải tìm dạng "40-60%" trong bài nuôi (body
dùng dạng chữ theo quy tắc 7) — đã sửa needle trong c6-r3-numcheck.mjs.

## G. KẾT LUẬN ĐỢT 4

- 226 điểm đối chiếu claim toàn 9 bài + chốt + 49 probe số: **0 số bịa, 0 claim xuyên tạc
  nguồn, 19 lượt trích sai vị trí/thiếu nguồn đã vá (P1-P19), 1 chú giải appendix đồng bộ (P20),
  0 đụng đánh số** (refs nguyên vẹn 125 mục — không thêm/xóa/sửa số nào).
- Body sau vá: **6.495 từ** (+5: 12 bracket token + "at savings of" −3 từ soften P17 — trong
  băng đợt 4 +0-300); trích 283 → 290 lượt / 42 nguồn (17 nhóm bracket mở rộng, 0 nguồn mới).
- Verify đợt 4 (c6-r3-verify.mjs): **110 PASS / 0 FAIL** — cấu trúc · trích · 19 patch-probes +
  P20 · card-check vòng 1 (32 probe chốt 9 hệ) · numcheck quy tắc đặc biệt (28%/22%/34%/
  40–60/40-to-60/60%-savings) · 25 name-drop cấm 0 nhắc · appendix 17 chú giải + 7 datasets ·
  ownership b2/b9 (8 probe) · transition 2 đầu (verify DB ch0/ch5) · byte-identical ch0-ch5 +
  refs + preface · phân bổ trích từng mục.
- Card-check vòng 1: 105/105 baseline; 0 ô thiếu/mỏng mới → không đụng worklist cụm.
- Ownership b2/b9: 0 mảng viết 2 lần; 40–60/40-to-60 mỗi mục 1 lần đúng dạng; transition 2 đầu
  chương khớp lời hứa ch0 §1.8 (verify trực tiếp DB).
- Chuẩn bị đợt 5: mở rộng cụm A §6.1 Reflection Tokens (+2.700-3.000, đích mục 3.400-3.600 —
  trục lớn nhất chương, 8 heading b1, band trần 3.500 còn biên theo tiền lệ Silent Cascade).
