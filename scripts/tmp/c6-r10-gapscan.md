# GAP-SCAN ĐỢT 11 CH6 — 15 TIÊU CHÍ × HỆ (body:ch6 sau đợt 10, 18/12/2026)
Đo trên body:ch6 từ DB: 20.438 từ · 10 mục §6.1–§6.10 · 728 lượt trích / 42 nguồn.
Thang ±700 ký tự quanh lần nhắc (khuôn Phase 7 / c5-r11) + cột MỤC § (quét toàn mục chứa lần nhắc).
Đối chiếu CARD NỘI BỘ đợt 1 (cards-internal.md phần ch6 — 9 card chính, 15 ô mỗi card):
ô F phải có dấu vết ở cột MỤC § NHÀ; ô N scan "+" = artifact regex cần soi (không tự kết luận bịa).

## A. 9 HỆ CHÍNH (card nội bộ đối chiếu F/N)
| hệ (nhà) | lần nhắc | mục | ±700 | toàn mục § | card 1–15 | adjudication tự động |
|---|---|---|---|---|---|---|
| Reflection Tokens (§6.1) | 5 | intro,1,10 | ·····+··++··+·· | ++·+++·++++++++ | FFFFNFNFFFFFFFF | ★F hụt dấu vết ô 2,3 (soi tay — regex có thể hụt từ vựng ch6) · N+5 artifact (soi tay không phải bịa) |
| CRAG (§6.2) | 5 | intro,2,10 | ++···+·++++·++· | ++·+·+·++++++++ | FFFFNFNFFFFFFFN | ★F hụt dấu vết ô 3 (soi tay — regex có thể hụt từ vựng ch6) · N+15 artifact (soi tay không phải bịa) |
| Error-Mitigation Framework (§6.3) | 7 | 3,4 | ++··++·++++·+·· | ++··+++++++++++ | FFFFNFNFFFFFFFN | ★F hụt dấu vết ô 2,3,4 (soi tay — regex có thể hụt từ vựng ch6) · N+5,7 artifact (soi tay không phải bịa) |
| Optimal Sequence (§6.4) | 11 | 3,4,10 | ··+··+·++++·+++ | ++·++++++++++++ | FFFFNFNNFFNFFFF | ★F hụt dấu vết ô 3,4,12 (soi tay — regex có thể hụt từ vựng ch6) · N+8 artifact (soi tay không phải bịa) |
| Speculative RAG (§6.5) | 5 | intro,5,10 | ·+++·+·+++··+++ | ·+++·+·++++·+++ | FFFFNFNNFFFFFNN | ★F hụt dấu vết ô 1,2,4,12 (soi tay — regex có thể hụt từ vựng ch6) · N+8,14 artifact (soi tay không phải bịa) |
| Confidence Calibration + Abstention (§6.6) | 33 | intro,2,6,10 | ++·++++++++·+++ | ++·++++++++++++ | FFFFNFFNNFFFFFN | ★F hụt dấu vết ô 3,12 (soi tay — regex có thể hụt từ vựng ch6) · N+5,8,9 artifact (soi tay không phải bịa) |
| Rerank-for-Hallucination (§6.7) | 15 | intro,7,10 | +····+·++++·+++ | ++·+·+·++++·+++ | FFFFNFNFFFFFFFN | ★F hụt dấu vết ô 2,3,12 (soi tay — regex có thể hụt từ vựng ch6) · N+15 artifact (soi tay không phải bịa) |
| RAFT (§6.8) | 3 | 8,10 | ·····+·++++++++ | ++·+++·++++++++ | FFFFFNNNFFFFFNN | ★F hụt dấu vết ô 2,3,4 (soi tay — regex có thể hụt từ vựng ch6) · N+6 artifact (soi tay không phải bịa) |
| TruthfulRAG (§6.9) | 4 | intro,9,10 | ···+·+·++++·+++ | ·+·+·+·+++··+++ | FFFFFFNFFFFFFFF | ★F hụt dấu vết ô 1,2,3,5,11,12 (soi tay — regex có thể hụt từ vựng ch6) |

## B. HỆ PHỤ TẦNG ĐOẠN + X CROSS-CHAPTER + N 0-BẰNG-CHỨNG (không đối chiếu F/N — chỉ dấu vết)
| hệ | lần nhắc | mục | ±700 | toàn mục § |
|---|---|---|---|---|
| zero-or-T thinking (đoạn §6.1) | 2 | 1 | ·······+++·++·· | +··+++·++++++++ |
| Experience-handoff RL (đoạn §6.1) | 3 | 1 | ·······+++··+++ | +··+++·++++++++ |
| Sparse reading (đoạn §6.1) | 2 | 1 | +······+++··++· | +··+++·++++++++ |
| Governed continual self-training (đoạn §6.1) | 2 | 1 | ·····+·++++··++ | +··+++·++++++++ |
| Tian et al. verbalized (đoạn §6.6) | 1 | 6 | ·+····+·+·+·+·· | ++·++++++++·++· |
| Kadavath first-token entropy (đoạn §6.6) | 1 | 6 | ·+····+·+···+·· | ++·++++++++·++· |
| Farquhar semantic entropy (đoạn §6.6) | 1 | 6 | ········+···+·· | ++·++++++++·++· |
| TRIO (đoạn §6.6) | 2 | 6 | ·······+++··+·· | ++·++++++++·++· |
| multimodal KG VQA debate (đoạn §6.6) | 2 | 6 | ·····+·+++··+·· | ++·++++++++·++· |
| T5-large evaluator (trace §6.2) | 1 | 2 | ·····+···+···+· | ++·+·+·++++++++ |
| RRF role 2 câu (§6.7 — công thức giữ ch2) | 1 | 7 | ·····+··++···+· | +··+·+·++++·+++ |
| KG-enhanced rerank 'Paris' (§6.7) | 1 | 7 | ···+·+···+···+· | +··+·+·++++·+++ |
| LLM-based reranking (§6.7) | 1 | 7 | ·····+·+++··++· | +··+·+·++++·+++ |
| Cross-verification (§6.7) | 1 | 7 | ·····+·+·+··++· | +··+·+·++++·+++ |
| Majority voting anti-pattern (§6.9) | 1 | 9 | ·····+······+·· | ···+·+·+++··+++ |
| Modular RAG adaptive frameworks (§6.4) | 1 | 4 | ·+······+····+· | ++···+·+++··+++ |
| SkinMind (X — card chính ch2; 1 tên §6.9) | 1 | 9 | ·····+···+··+·· | ···+·+·+++··+++ |
| STAR-RAG (X — trích thuần [6], 0 name) | 0 | — | — | — |
| PseudoAct (X — trích thuần [49], 0 name) | 0 | — | — | — |
| ToR-RAG (X — trích thuần [75], 0 name) | 0 | — | — | — |
| mmRAG (X — trích thuần [18], 0 name) | 0 | — | — | — |
| StructuGraphRAG (X — trích thuần [4], 0 name) | 0 | — | — | — |
| KA-RAG (X — trích thuần [40], 0 name) | 0 | — | — | — |
| HyDE/hypothetical-document (X — 1 nhắc nối ch1) | 2 | 7 | ·····+·+·+··++· | +··+·+·++++·+++ |
| RankGPT/RankZephyr/ColBERT (X — card ch2, 0 name §6.7) | 0 | — | — | — |
| Self-RAG/CoVe/FLARE/DRAGIN/Search-o1 (N 0-bằng-chứng) | 0 | — | — | — |
| GPTCache/Adaptive-RAG/Self-Route (N 0-bằng-chứng) | 0 | — | — | — |
| From RAG to Memory (衜 dự trữ — 0 lượt) | 0 | — | — | — |

## C. TỔNG KẾT ADJUDICATION
- Ô F thiếu dấu vết (cần soi tay trước khi chốt): 27 / 105 ô F
- Ô N có dấu vết regex (artifact — soi tay xác nhận KHÔNG bịa): 12 / 30 ô N
- Card-check vòng 1 (đợt 4): 105/105 ô F baseline 0 thiếu — gap-scan này là vòng 2 chốt.
## D. ADJUDICATION TAY — 27 Ô F FLAG + 12 Ô N ARTIFACT (khuôn c5-r11-gapscan phần D)

Regex tiêu chí là thô (khuôn Phase 7 chung cho cả sách) — 27 ô F bị flag SOI TAY từng ô,
MỌI ô có probe đích nguyên văn trong body (29 probe — RT ô3 và TR ô3 có 2 pha build/run);
12 ô N artifact xác nhận KHÔNG bịa (ngữ cảnh từ vựng trùng regex nhưng chủ đề khác —
numcheck phần 5 của verify khóa 0-bịa cho cả ô N). Sai lệch đếm kế hoạch: bảng đợt 1 ghi
"105 F + 30 N", đếm lại theo bảng card thực tế = **106 F + 29 N** (1 ô chênh — không ảnh
hưởng adjudication từng ô; ghi chú minh bạch, không đổi card).

### D.1 — 29 probe đích cho 27 ô F flag (đều NGUYÊN VĂN đúng 1 lần trong body)

| hệ · ô | probe đích (nguyên văn body) |
|---|---|
| RT §6.1 ô2 lineage/complexity | "In its place a hybrid decision model: the model learns when to reason internally and when to answer directly, balancing computation against accuracy" |
| RT §6.1 ô3 pha build (training) | "The bill arrives at training time: reflection-capable models need datasets standard language modelling does not provide" |
| RT §6.1 ô3 pha run (generation) | "verification performed inside the generation pass skips the round-trips of external API calls and database queries" |
| CRAG §6.2 ô3 kiến trúc 4 bộ phận | "Four components form the pipeline — initial retrieval from the knowledge base, a confidence evaluator fine-tuned on T5-large, a query rewriter activating when confidence falls below threshold, and a verification stage cross-referencing web sources" |
| EMF §6.3 ô2 vị trí phả hệ | "the first act of an error-correcting pipeline is telling them apart" |
| EMF §6.3 ô3 cổng-then-vá | "grader-first works because the gatekeeper identifies unanswerable queries before anything expensive engages" |
| EMF §6.3 ô4 trace AI-2024 | 'a query about "artificial intelligence advancements in 2024" failing against an index keyed on "AI developments 2024"' |
| OS §6.4 ô3 thiết kế/triển khai | "make the sequence a design decision rather than a tuning detail" |
| OS §6.4 ô4 trace grader-first | "Grader blocking is the first defense — the cheapest place to say no" |
| OS §6.4 ô12 sweet spot | "tailored approaches are what hold performance up while computational costs stay controlled" |
| SR §6.5 ô1 bottleneck gốc | "Speculative RAG prices the verification question explicitly" |
| SR §6.5 ô2 two-tier | "the two-tier design spending sophistication only where it pays" |
| SR §6.5 ô4 trace vòng lặp | "each iteration feeds an intermediate response into a more precise query for the next retrieval round" |
| SR §6.5 ô12 sweet spot | "only the most uncertain or critical parts of a response go up for expensive verification, while straightforward material stays with the small model" |
| CC §6.6 ô3 dựng-dùng | "Every correction mechanism in this chapter needs one instrument: a number saying how sure the system is. Calibration builds it" |
| CC §6.6 ô12 sweet spot | "thresholds that buy fewer hallucinations with more omissions measurably improve reliability in high-stakes applications" |
| RH §6.7 ô2 phả hệ | "RAG's whole evolution is a sequence of answers to the generation step's oldest tendency" |
| RH §6.7 ô3 pre/post | "pre- versus post-generation placement trades accuracy against coverage" |
| RH §6.7 ô12 equaliser | "In this role it is the equaliser: vector search finds documents that are semantically close but struggles with exact terms" |
| RAFT §6.8 ô2 gốc + lineage | "RAFT — Retrieval Augmented Fine-Tuning, from UC Berkeley — trains the fragility out" |
| RAFT §6.8 ô3 pha huấn luyện | "instead of fine-tuning on ideal retrieval, fine-tune on imperfect retrieval" |
| RAFT §6.8 ô4 trace medical | "the medical RAG that fails to surface the single paper describing a novel treatment returns an incomplete answer" |
| TR §6.9 ô1 gốc/câu trả lời | "TruthfulRAG's answer is structural: a knowledge graph represents the relationships between facts, entities, and concepts explicitly" |
| TR §6.9 ô2 thế hệ trước | "Current systems resolve them crudely: majority voting across modalities, or arbitrary prioritisation of one modality without explicit justification" |
| TR §6.9 ô3 pha run | "Conflict detection runs graph traversal and constraint checking" |
| TR §6.9 ô3 pha build | "Construction itself is demanding: linking an image region to its textual description requires multimodal understanding" |
| TR §6.9 ô5 dựng multimodal | "multimodal graph construction connecting pixel-level features with symbolic tokens" |
| TR §6.9 ô11 scaling | "the latency of graph construction plus conflict resolution can disqualify" |
| TR §6.9 ô12 sweet spot | "The domains where this bites worst are where it matters most" |

### D.2 — 12 ô N artifact: ngữ cảnh trùng regex nhưng KHÔNG phải nội dung tiêu chí (0 bịa)

| ô N | từ trùng regex | ngữ cảnh thực (khác chủ đề tiêu chí) |
|---|---|---|
| RT ô5 | "Granularity" | "Granularity is what makes the reading useful" — mức chi tiết tín hiệu bất định, KHÔNG phải chunking |
| CRAG ô15 | "labelled datasets" | "rigorous evaluation on manually labelled datasets is what keeps the dial honest" — kỷ luật chỉnh ngưỡng evaluator (b5[11]), KHÔNG phải hướng dẫn dựng golden set |
| EMF ô5 | "mis-indexing"/"indexing" | "absence and mis-indexing answer to different tools at different prices" — danh từ LOẠI LỖI trong taxonomy, KHÔNG phải chiến lược chunking |
| EMF ô7 | "prompt" | "the fix is modelling work rather than prompt work" — PHỦ ĐỊNH tường minh, nguồn không có prompt template |
| OS ô8 | "processing costs"/"overhead" | "cuts downstream processing costs 40 to 60%" — chi phí THEO THỨ TỰ (ô9), b9 không có số latency |
| SR ô8 | "overhead" | "the overhead of managing cycles and coordinating models can negate the benefits entirely" — chi phí vòng lặp định tính, KHÔNG phải đo latency |
| SR ô14 | "Convergence metrics" | "Convergence metrics make it operational: similarity of retrieved documents across iterations" — tín hiệu DỪNG vòng lặp (cơ chế ô6), KHÔNG phải bộ metric đánh giá |
| CC ô5 | "granularity" | "The probing earns its granularity honestly" — chi tiết probing từng bước bất định, KHÔNG phải chunking |
| CC ô8 | "second"/"overhead"/"latency" | "rather than a second opinion" (số thứ tự) + "overhead draws the counterargument" (tranh chi phí) — b7 không có số latency |
| CC ô9 | "cost"/"token" | "The two modes cost asymmetrically" (chi phí 2 mode LỖI) + "Entropy token measurement" (đo entropy) — b7 không có chi phí compute |
| RH ô15 | "evaluates the retrieved set" | "systematically evaluates the retrieved set across multiple quality dimensions" — cơ chế rerank (ô4), KHÔNG phải golden set |
| RAFT ô6 | "loss"/"weighting" | "ideal conditions are exactly where the loss shows" (tổn thất hiệu năng định tính) + "attention patterns weighting information" (hành vi attention) — KHÔNG phải hàm tính điểm |

### D.3 — KẾT LUẬN GAP-SCAN ĐỢT 11

- 9/9 hệ mức 3: 106 ô F đều có nội dung tương xứng (27 ô regex-flag = 27 probe đích PASS trong verify;
  79 ô còn lại regex bắt được dấu vết ngay tại mục nhà).
- 29 ô N sạch bịa: 12 ô có artifact regex = dương tính giả đã adjudication D.2; 17 ô còn lại 0 dấu vết.
- KHÔNG hệ nào tụt sau giãn (đối chiếu ngược card-check vòng 1 đợt 4: 105/105 — thang đếm ô chênh 1
  do đếm lại bảng, xem ghi chú đầu phần D).
