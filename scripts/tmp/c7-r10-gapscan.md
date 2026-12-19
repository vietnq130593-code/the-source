# ĐỢT 11 CH7 — CARD-CHECK VÒNG 2 + GAP-SCAN 11 HỆ (19/12/2026)

Body: c7-r10-body-dump.md (= DB 19/12 · 24.139 từ · 160.780 chars · dump 1 lần đợt 11 — 0 egress).
Lớp A: card-check vòng 2 — 154 probe đợt 4 (c7-r3-cells.json: 131 ô F 11 hệ + 23 khối phụ hệ/mảng)
       re-run trên body hiện tại post-đợt-10 → mọi ô F còn mức 3, không hệ tụt sau giãn đợt 5-10.
Lớp B: gap-scan 15 tiêu chí — thang ±700 KÝ TỰ quanh lần nhắc (khuôn Phase 7 c5/c6) + cột MỤC § NHÀ
       (quét toàn mục chứa card); đối chiếu chuỗi F/N card nội bộ đợt 1 (131 F + 34 N).

## A. CARD-CHECK VÒNG 2 — 154 ô/khối probe (khuôn c7-r3-cardcheck.mjs, body post-đợt-10)

| hệ (mục nhà) | ô/khối probe đạt | kết luận |
|---|---|---|
| §7.1 Question-Complexity-Router | 13/13 | PASS |
| §7.2 Self-Route | 12/12 | PASS |
| §7.3 StructRAG | 14/14 | PASS |
| §7.4 FLARE (card chính b3) | 15/15 | PASS |
| §7.5 DRAGIN (card chính + so sánh + token-level) | 14/14 | PASS |
| §7.6 Search-o1 | 14/14 | PASS |
| §7.7 Adaptive-Retrieval-Depth | 14/14 | PASS |
| §7.8 Self-Ask-vs-ReAct (card cặp) | 13/13 | PASS |
| §7.9 Agentic-Retrieval-Frameworks | 11/11 | PASS |
| §7.10 ReSearch/Sparse-Reading (card chính deep research — KHÔNG name-drop) | 16/16 | PASS |
| §7.11 Semantic-Caching (b10+b12 hợp nhất) | 18/18 | PASS |

**Tổng: 154 PASS / 0 FAIL trên 154 ô/khối probe** (đợt 4 vòng 1: 154/154 — vòng 2 phải bằng — 0 hệ tụt sau 6 đợt giãn).

## B. GAP-SCAN 11 HỆ CHÍNH — 15 TIÊU CHÍ × ±700 KÝ TỰ + MỤC § NHÀ

| hệ (nhà) | lần nhắc | mục nhắc | ±700 | mục § nhà | card 1–15 | adjudication tự động |
|---|---|---|---|---|---|---|
| Question-Complexity-Router (§7.1) | 5 | intro,1 | ·+·++··+++··++· | +··++++++++·+++ | FFNFNFNFFFFFFFF | ★F hụt dấu vết ô 2,12 (soi tay phần C) · N+5,7 artifact (soi tay phần C) |
| Self-Route (§7.2) | 4 | intro,2 | ++·++++++++·++· | +····++++++·++· | FFNFNFNFFFFFFFN | ★F hụt dấu vết ô 2,4,12 (soi tay phần C) · N+7 artifact (soi tay phần C) |
| StructRAG (§7.3) | 3 | intro,3 | ++++++·+++··++· | ·++··+·++++·+++ | FFFFFFNFFFFFFFFF | ★F hụt dấu vết ô 1,4,5,12 (soi tay phần C) |
| FLARE (§7.4 — card chính b3) | 16 | intro,4,5,12 | ·+·++++++++·+++ | +···+++·+++·+++ | FFNFNFNFFFFFFFF | ★F hụt dấu vết ô 2,4,8,12 (soi tay phần C) · N+5,7 artifact (soi tay phần C) |
| DRAGIN (§7.5 — card chính + so sánh) | 12 | intro,5,12 | ++·+++·++++·++· | +··+++·++++·++· | FFNFNFNFFFFFFFF | ★F hụt dấu vết ô 2,12,15 (soi tay phần C) · N+5 artifact (soi tay phần C) |
| Search-o1 (§7.6) | 5 | intro,6,12 | ·+·+++·++++·++· | ·+·++++++++·+++ | FFNFNFNFFFFFFFF | ★F hụt dấu vết ô 1,12 (soi tay phần C) · N+5,7 artifact (soi tay phần C) |
| Adaptive-Retrieval-Depth (§7.7) | 6 | intro,7 | ·+++++·+++··++· | ·+++·+·++++·++· | FFNFNFNFFFFFFFF | ★F hụt dấu vết ô 1,12,15 (soi tay phần C) · N+3 artifact (soi tay phần C) |
| Self-Ask-vs-ReAct (§7.8 — card cặp) | 38 | intro,8,12 | ++·+++·++++·+++ | ++·+·+·++++++++ | FFNFNNNFFFFFFFF | ô F đủ · N+6 artifact (soi tay phần C) |
| Agentic-Retrieval-Frameworks (§7.9) | 11 | intro,9,12 | ·+·+++·++++·+++ | ++·++++··++·+·· | FFNFFFNNNFFFFNN | ★F hụt dấu vết ô 12 (soi tay phần C) · N+7 artifact (soi tay phần C) |
| ReSearch/Sparse-Reading (§7.10 — card chính b1) | 20 | intro,10,12 | ++·+++·++++·++· | ++·+++·++++·++· | FFNFFFNFFFFFFFF | ★F hụt dấu vết ô 12,15 (soi tay phần C) |
| Semantic-Caching (§7.11 — b10+b12) | 9 | intro,11,12 | ·+·+++·++++++++ | ++·+++·++++++++ | FFNFFFNFFFFFFFF | mức 3 — mọi ô F có dấu vết @mục nhà, ô N sạch |

## B2. HỆ PHỤ TẦNG ĐOẠN + X CROSS-CHAPTER + N 0-BẰNG-CHỨNG (chỉ dấu vết — không đối chiếu F/N)

| hệ/mảng | lần nhắc | mục | ±700 |
|---|---|---|---|
| IRCoT (baseline — card tầng đoạn §7.4) | 15 | 4,8 | ++·+++·++++·+++ |
| Subgraph strategies (tầng đoạn §7.9) | 6 | intro,9,12 | ·+·+++·++++·+++ |
| Single-vs-multi-agent orchestration (tầng đoạn §7.10) | 19 | 9,10 | ·+·+++·++++·++· |
| Threshold determinants (tầng đoạn §7.2) | 4 | 2 | ·····+·++++·++· |
| Pause-reason-search-resume (tầng đoạn §7.6) | 3 | 6 | ·+·+···+++··++· |
| Budget-controlled retrieval (tầng đoạn §7.4) | 1 | 4 | ········+++···· |
| Similarity-threshold optimization (tầng đoạn §7.11) | 1 | 11 | ·····+·+·++·+·· |
| MemOnce (X ch0 §1.6 — 2 nhắc §7.2+§7.11) | 2 | 2,11 | ·····+··+++·++· |
| MegaRAG (X [84] — 1 tên @§7.9) | 1 | 9 | ·+··++···+··+·· |
| SkinMind (X ch2/ch6 — 0 name) | 0 | — | — |
| CommunityKG / ReCAP / QuantStream3D (N 0-bằng-chứng) | 0 | — | — |
| ReSearch literal (N dương-tính-giả — 0 name) | 0 | — | — |
| GPTCache / PseudoAct / ToR-RAG (N 0-bằng-chứng) | 0 | — | — |
| KAPING / GNN-RAG / SubgraphRAG (X ch5 §5.8 — cấm) | 0 | — | — |
| STAR-RAG 28%/22% (X ch2 — số cấm) | 0 | — | — |

## C. ADJUDICATION SOI TAY (ô F hụt dấu vết regex → trích CÂU THÂN THỂ từ body + probe đích; ô N artifact → trích câu chứa từ khơi regex — xác nhận KHÔNG bịa)

### Question-Complexity-Router (§7.1) — F hụt [2,12] · N artifact [5,7]
- ô2 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > The routing question begins with an admission: a full pipeline charges every question the same bill — retrieval, generation, and their overhead — whatever the question needs [14]. The design is deliberate — retrieve relevant information from external sources, then generate over it — and the cost is 
- ô12 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > Domain decides how much holds: structured technical domains such as power systems and IoT security benefit most, because their knowledge is structured already [44, 41]; modular frameworks like FRAG adapt the cut to question type [37]; routing classifiers trained on domain-specific data clearly outpe
- ô5 **N** (0 chunking/indexing) — từ khơi regex: "granularit" (từ vựng tiêu chí lân cận, KHÔNG phải nội dung ô này). Câu chứa: ">All of which argues for mechanisms subtler than the current binary: routing that reads the nuanced variations in question complexity and what they demand of retrieval, rather than a cut that only knows yes and no. The emerging answers share one instinct — enrich the router's signal: dynamic adjustme"
- ô7 **N** (0 prompt template (quy tắc Phase 0: quét 12 bài = 0 fenced prompt)) — từ khơi regex: "instruction" (từ vựng tiêu chí lân cận, KHÔNG phải nội dung ô này). Câu chứa: ">The direction of travel is adaptive: routers that adjust their cut to what a question will cost, and treat each misroute as instruction rather than noise, instead of holding one decision against every question the stream sends."

### Self-Route (§7.2) — F hụt [2,4,12] · N artifact [7]
- ô2 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > The cost-quality dilemma is the field's inherited tension — computational efficiency against reasoning accuracy, with context length as the variable that turns one into the other — and long-context models have made it acute [83]. Long context, the alternative to retrieval, is not free: attention rel
- ô4 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > Three factors set the threshold. It is not a fixed value — the point where a system switches from retrieval-based to long-context processing moves with everything around it. Task complexity comes first: multi-step reasoning favours structured retrieval to avoid context drift — the objective blurring
- ô12 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > Three factors set the threshold. It is not a fixed value — the point where a system switches from retrieval-based to long-context processing moves with everything around it. Task complexity comes first: multi-step reasoning favours structured retrieval to avoid context drift — the objective blurring
- ô7 **N** (0 prompt template (quy tắc Phase 0: quét 12 bài = 0 fenced prompt)) — từ khơi regex: "prompt" (từ vựng tiêu chí lân cận, KHÔNG phải nội dung ô này). Câu chứa: ">The recursive-self-improvement limitation is an attribution problem underneath: when a routed system fails, deciding whether the failure came from retrieval inaccuracy, long-context dilution, or plain reasoning error demands a meta-cognition most existing systems lack [95, 24] — and without it they "

### StructRAG (§7.3) — F hụt [1,4,5,12] · N artifact [—]
- ô1 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > StructRAG's answer is a router that selects the representation before retrieval: tables, graphs, or lists, chosen from the semantic and structural characteristics of the question and the documents [4]. The selection is analytical, not accidental: the router weighs what kind of answer the question is
- ô4 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > StructRAG's answer is a router that selects the representation before retrieval: tables, graphs, or lists, chosen from the semantic and structural characteristics of the question and the documents [4]. The selection is analytical, not accidental: the router weighs what kind of answer the question is
- ô5 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > StructRAG's answer is a router that selects the representation before retrieval: tables, graphs, or lists, chosen from the semantic and structural characteristics of the question and the documents [4]. The selection is analytical, not accidental: the router weighs what kind of answer the question is
- ô12 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > The forward path runs through cheaper data structures and query optimisation — deferring structural construction until a query needs it — plus temporal-causal encoding for narrative documents [18, 28], and tailored deployments in telecommunications and education [40, 115]. The efficiency work procee

### FLARE (§7.4 — card chính b3) — F hụt [2,4,8,12] · N artifact [5,7]
- ô2 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > FLARE inverts the order. It reasons first, self-contained, on parametric knowledge and prompt context alone; generates an initial response; and only then asks how confident it is [12]. The first pass is a diagnostic rather than an answer: a self-contained attempt that identifies the specific points 
- ô4 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > FLARE inverts the order. It reasons first, self-contained, on parametric knowledge and prompt context alone; generates an initial response; and only then asks how confident it is [12]. The first pass is a diagnostic rather than an answer: a self-contained attempt that identifies the specific points 
- ô8 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > The savings are measured, not asserted. Retrieval operations fall by 40-60% against IRCoT at comparable output quality on complex multi-step tasks [12]; each avoided operation is real money, every retrieval typically involving multiple model calls into vector databases or knowledge graphs over netwo
- ô12 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > The honest edges: in domains of extremely high knowledge density even small gaps break reasoning [3]; the binary threshold is crude, missing opportunities just above it [3]; and in fuzzy-boundary or fast-moving domains the system occasionally skips a retrieval IRCoT would have made, losing a little 
- ô5 **N** (0 chunking/indexing) — từ khơi regex: "granularit" (từ vựng tiêu chí lân cận, KHÔNG phải nội dung ô này). Câu chứa: ">High-density domains make the same demand from the other side: where even minimal information gaps significantly impact reasoning quality, the metric needs enough granularity to catch subtle gaps before they do damage [3]."
- ô7 **N** (0 prompt template (quy tắc Phase 0: quét 12 bài = 0 fenced prompt)) — từ khơi regex: "prompt" (từ vựng tiêu chí lân cận, KHÔNG phải nội dung ô này). Câu chứa: ">It reasons first, self-contained, on parametric knowledge and prompt context alone; generates an initial response; and only then asks how confident it is [12]."

### DRAGIN (§7.5 — card chính + so sánh) — F hụt [2,12,15] · N artifact [5]
- ô2 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > DRAGIN (Dynamic Retrieval and Generation with Iterative Navigation) makes the model audit itself mid-stream. The mechanism is a self-reflection capability: DRAGIN has the model assess its own knowledge state while generating and determine for itself when additional information is needed [12]. The qu
- ô12 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > The comparison is owned here because the two systems disagree about scope, not quality. They are distinct philosophies about how and when external knowledge should enter the generation process — differing in the mechanisms that determine retrieval needs, the scope of their assessments, and their com
- ô15 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > The comparison is owned here because the two systems disagree about scope, not quality. They are distinct philosophies about how and when external knowledge should enter the generation process — differing in the mechanisms that determine retrieval needs, the scope of their assessments, and their com
- ô5 **N** (0 chunking/indexing) — từ khơi regex: "granularit" (từ vựng tiêu chí lân cận, KHÔNG phải nội dung ô này). Câu chứa: ">Each cycle is also a work package in its own right — analysing the output, locating the gaps, formulating the query, folding in what returns — a bill the section totals below. FLARE — expanded by this literature as Forward-Looking Active Retrieval, a different gloss than Section 7.4's — reads the sa"

### Search-o1 (§7.6) — F hụt [1,12] · N artifact [5,7]
- ô1 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > Search-o1 pushes the mid-generation decision to its most literal form: a pause-reason-search-resume architecture that interrupts sequential inference at critical reasoning junctures, retrieves, and resumes [129]. The mechanism reads like a protocol because it is one: a reasoning model produces its s
- ô12 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > The objections are about price, cause, and bias. Each pause-reason-search-resume cycle costs additional processing time and resources, straining real-time and resource-constrained deployment [131]. The strain is not uniform across workloads: where quality improvements are substantial the overhead bu
- ô5 **N** (0 chunking/indexing) — từ khơi regex: "granularit" (từ vựng tiêu chí lân cận, KHÔNG phải nội dung ô này). Câu chứa: ">The cycle runs at finer granularity than conventional agentic approaches: monitor the emerging thought for indicators of uncertainty; pause; extract a search query from the ongoing context; retrieve; process the results — deduplication, truncation, reranking — and reintegrate at the exact point of i"
- ô7 **N** (0 prompt template (quy tắc Phase 0: quét 12 bài = 0 fenced prompt)) — từ khơi regex: "prompt" (từ vựng tiêu chí lân cận, KHÔNG phải nội dung ô này). Câu chứa: ">And the granularity is the architectural signature — where conventional systems search only at task boundaries or when explicitly prompted, this design can interrupt at effectively any point where more information would help, which is what lets it target individual knowledge gaps precisely instead o"

### Adaptive-Retrieval-Depth (§7.7) — F hụt [1,12,15] · N artifact [3]
- ô1 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > Once retrieval happens at all, the next question is how deep to run it, and fixed depth answers wrongly in both directions: set conservatively it starves complex questions of information, set aggressively it burns computation on simple ones — suboptimal performance and resource utilisation either wa
- ô12 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > Once retrieval happens at all, the next question is how deep to run it, and fixed depth answers wrongly in both directions: set conservatively it starves complex questions of information, set aggressively it burns computation on simple ones — suboptimal performance and resource utilisation either wa
- ô15 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > The controversies are about the measure and its price. Structural-only metrics against contextual factors — user expertise, domain specificity — is the first split [108, 115]; uneven information density breaks the correlation, identical scores needing different depths in dense and sparse graph regio
- ô3 **N** (0 pha offline/online (runtime-decision system)) — từ khơi regex: "offline" (từ vựng tiêu chí lân cận, KHÔNG phải nội dung ô này). Câu chứa: ">The reinforcement-learning turn changes the unit of design — depth selection stops being a calculation frozen at deployment and becomes a policy that improves with use, learning from answer-quality feedback what no offline formula could price [81, 9]."

### Self-Ask-vs-ReAct (§7.8 — card cặp) — F hụt [—] · N artifact [6]
- ô6 **N** (0 hàm chấm điểm) — từ khơi regex: "weight" (từ vựng tiêu chí lân cận, KHÔNG phải nội dung ô này). Câu chứa: ">The efficiency counterweight closes the comparison: in time-sensitive deployments, Self-Ask's cheaper resource profile can outweigh the higher error risk — robustness is not the only currency, and at scale the cheaper failure mode is sometimes the rational purchase [24]. The debates are structural p"

### Agentic-Retrieval-Frameworks (§7.9) — F hụt [12] · N artifact [7]
- ô12 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > The unsolved problem is scale: very large knowledge graphs strain retrieval efficiency, and real-time updates must not break structural integrity [37, 15]. The update problem is the mirror of the scale problem: knowledge bases must evolve without disrupting the relationships that make them useful, a
- ô7 **N** (0 prompt template (quy tắc Phase 0: quét 12 bài = 0 fenced prompt)) — từ khơi regex: "prompt" (từ vựng tiêu chí lân cận, KHÔNG phải nội dung ô này). Câu chứa: ">The hallucination dividend closes the argument: a language model constrained to generate from evidence that is already structurally connected is far less likely to invent facts or make unsupported claims, and the reliability that results is not a prompt-level hope but a property of where the evidenc"

### ReSearch/Sparse-Reading (§7.10 — card chính b1) — F hụt [12,15] · N artifact [—]
- ô12 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > Architecture is the last economic choice: single-agent against multi-agent. The single-agent case reads as a management argument: one agent is simpler to design, implement, and maintain; without inter-agent communication there is no coordination cost to pay; and one mind keeps one knowledge represen
- ô15 **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:
  > Under budget constraints the result is measured: single-agent systems implementing sparse reading reach up to 60% of the performance of more resource-intensive systems on retrieval-efficiency metrics — strong on focused gathering, weaker on depth reasoning than knowledge-guided approaches [21, 12]. 

## D. TỔNG KẾT

- Card-check vòng 2 (lớp A): 154 PASS / 0 FAIL / 154 ô/khối — 0 hệ tụt sau giãn đợt 5-10.
- Gap-scan (lớp B): 107/131 ô F có dấu vết tiêu chí @mục nhà — ★ 24 ô soi tay phần C; 23/34 ô N sạch — 11 ô artifact soi tay phần C (không bịa).
- Card-check vòng 1 (đợt 4): 154/154 — vòng 2 chốt.
