# ĐỢT 1 — WORKLIST CHÈN CHI TIẾT CHƯƠNG 8 (c8-r0-worklist.md · 20/12/2026)

Input của đợt 2 (skeleton 7 mục + intro) + đợt 5–7 (3 cụm mở rộng) + đợt 8b (dự trữ 衜).
Khuôn: c7-r0-worklist.md, nâng cấp theo kế hoạch c8-rounds-plan.md (khoán sàn CỨNG
**11.000** chỉ thị TB 20/12 · trần mềm 12.500 · đích thiết kế 11.300–12.400): **mỗi khối
gắn đích từ** — tổng khối khớp bảng 2.3 kế hoạch (7 mục 11.080–12.379 + intro ~280).

Ký hiệu: b{#}[n] = trích nguồn bài gốc số n; "→[x]" = TÁI DÙNG References sách [1]–[143]
(bảng 16 nguồn cards-internal phần ch8); MỚI = 12 ứng viên nguồn mới, đợt 3 map [144]+ MỘT
lần theo first-appearance. ƯU: C = nội dung đặc thù (cơ chế/đối chứng) · V = con số ·
T = bảng/trace/ví dụ. Quy tắc chốt đợt 1 (cards-internal.md phần ch8): **OWNERSHIP 3 điểm**
(cặp judges b1/b2 — bias taxonomy @§8.4 tách dòng cơ chế lệch @§8.5, 4 điểm methodology
b1 ≠ 4 điểm b2, hybrid b1 SỞ HỮU + b2/b3 tham chiếu ngắn; golden set 3 ngã — b6 xây dựng
@§8.1 · b4 chất liệu compile @§8.3 · b1 chuyển tiếp 1–2 câu; từ khoá mật độ cao
evaluation/judge/benchmark numcheck + shingle chéo ch7). CẤM bịa: position/verbosity/
self-preference bias (0 bằng chứng) · pairwise (0) · số % agreement (0) · RAGAS/ARES/
TruLens chỉ 1 lượt đề danh. Chỉ 3 số đặc thù toàn chương: 143,209/125 (@§8.1) · 0.1-0.2
(@§8.6) · 80 (@§8.3) — mỗi con đúng mục nhà.

---

## 0. BẢNG PHÂN BỔ ĐÍCH (khớp c8-rounds-plan.md bảng 2.3 — chuẩn đối chiếu cuối)

| mục | bài nuôi | skeleton đợt 2 | đích cuối (bảng 2.3) | đợt mở rộng | băng đợt (kế hoạch §1) |
|---|---|---|---|---|---|
| §8.1 | b6 | 250–290 | 1.020–1.170 | đợt 5 | +2.200–2.900 (cả cụm 1) |
| §8.2 | b3 | 350–395 | 1.470–1.624 | đợt 5 | (cụm 1 = §8.1+§8.2+§8.3) |
| §8.3 | b4 | 290–330 | 1.175–1.375 | đợt 5 | (cụm 1) |
| §8.4 | b1 trục | 730–815 | 2.920–3.240 | đợt 6 | +2.400–2.900 (bài lớn nhất, đợt riêng) |
| §8.5 | b2 | 520–580 | 2.125–2.325 | đợt 7 | +3.000–3.500 (cả cụm 3) |
| §8.6 | b5 | 450–505 | 1.890–2.100 | đợt 7 | (cụm 3 = §8.5+§8.6 kề nhau) |
| §8.7 | chốt | 110–125 | 480–540 | (đợt 2 dựng khung, đợt 5 giãn nhẹ) | — |
| intro | — | 260–290 | ~280 | (đợt 2) | — |
| | | **2.900–3.500** | **11.080–12.379 (+intro ~280)** | | **+7.600–9.300** |

**3 cụm mở rộng đợt 5–7 (core cộng = đúng 13.267 — không bài bị xẻ giữa):**

| cụm | đợt | mục | bài | core |
|---|---|---|---|---|
| 1 instrument stack | 5 | §8.1+§8.2+§8.3 (splice MỘT VÙNG LIÊN TỤC) | b6+b3+b4 | 1.124+1.659+1.368 = **4.151** |
| 2 judge biases | 6 | §8.4 | b1 | **4.202** (bài trục 31,7% chương, đợt riêng khuôn DRAGIN ch7 đ7) |
| 3 chasm + regression | 7 | §8.5+§8.6 (splice MỘT VÙNG LIÊN TỤC) | b2+b5 | 2.801+2.113 = **4.914** |
| | | | TỔNG | **13.267** ✓ |

Yêu cầu skeleton đợt 2: **69 ô F của 6 hệ card mỗi ô ≥1 câu đúng mức nguồn** (cards-internal
ch8) + 18 phụ hệ tầng đoạn đạt mức câu cơ chế + 7 mục liền mạch + intro ~280 từ đón đúng
3 nhạc hứa §7.12 theo thứ tự **golden sets → judges → regression** (khuôn motif handoff ch0
§1.8 → ch6 §6.10 → ch7 intro) + Appendix ch8 dựng chú giải nguồn mới đánh tạm {{ch8-n}}.
KHÔNG chạm [144]+ (đợt 3 mới chốt); tái dùng [1]–[143] giữ số thật ngay trong body (khuôn
ch5/ch6/ch7 đợt 2). English toàn văn · 0 ký tự Việt/CJK · 0 heading ### (38 khối = cụm đoạn
văn, không phải heading — khuôn ch7 body 0 ###).

---

## 1. CỤM 1 — ĐỢT 5: §8.1 (b6) + §8.2 (b3) + §8.3 (b4) — trục "dựng instruments: golden set → metrics → compile"

### §8.1 The Golden Set Dilemma — đích 1.020–1.170 (6 khối = 6 heading gốc b6) — **OWNERSHIP golden set 3 ngã: b6 SỞ HỮU bài toán xây dựng; b4 @§8.3 và b1 @§8.4 chỉ tham chiếu ngắn về đây**
| ### khối (heading b6) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| A1.1 Challenge of construction | golden set = ground truth cho RAG eval; 3 ưu tiên giằng co: topic coverage (rộng miền) × query distribution representativeness (khớp usage thật) × cost (annotation công sức người); narrative temporal-causal đòi golden set bắt nút thời gian (embedding-similarity thuần thiếu cơ chế) | b6[1]→[28] | 170–195 | C |
| A1.2 Balancing coverage vs representativeness | breadth×depth; stratified sampling common + edge case; multimodal KG bridge textual/visual (VQA cần many loại multimodal reasoning); community structure fact-checking: golden set phải bắt entity + relationship + community context; granularity SkinMind: flat retrieval hạn chế adapt → golden set gồm multi-hop + độ sâu khác nhau | b6[2]→[15] · b6[5]→[5] · b6[4]→[65] | 170–195 | C |
| A1.3 Annotation cost optimization | active learning ưu tiên uncertain/high-impact → information gain/annotation dollar; ultra-high-res visual agents cần chuyên môn hiếm; automated pipeline cho structured KG NHƯNG rủi ro propagating errors (enterprise accuracy critical); semi-automated ML+human-verification middle ground; behavioral trajectories: phân tích execution pattern → phân bổ human-vs-automated **143,209 trajectories / 125 configurations** (SỐ — đúng 1 lần ở đây; A1.4 nhắc lại KHÔNG lặp số) | b6[8]→MỚI ViRA · b6[3]→[8] · b6[6]→MỚI Behavioral | 170–195 | V/T |
| A1.4 Minimum sample sizes | statistical power analysis → sample size tối thiểu detect khác biệt kiến trúc; effect size khi đổi reranker + metric sensitivity quyết định; trajectory heterogeneity → fixed size có khi thiếu có khi thừa (tham chiếu ngắn A1.3, 0 lặp số); OmniEEG-Bench standardization protocols → tính minimum samples cho significance | b6[1]→[28] · b6[6]→MỚI · b6[9]→MỚI OmniEEG | 170–195 | V/C |
| A1.5 Controversies | real-world distribution vs adversarial stress-test boundaries (representativeness ≠ thorough testing); temporal-causal: specialized protocols hay adapted general-purpose sampling; binary correctness vs nuanced quality metrics (2 câu factually-correct khác reasoning quality — binary bỏ lỡ) | b6[4]→[65] · b6[1]→[28] · b6[5]→[5] | 170–195 | C |
| A1.6 Future directions | causal inference từ economic policy: average treatment effects → impact với smaller sample sizes, giảm annotation cost giữ sensitivity; adaptive golden sets evolve theo architecture maturity; standardized templates cho consistency cross-implementation | b6[10]→MỚI ATE · b6[3]→[8] · b6[9]→MỚI OmniEEG | 170–195 | C |

### §8.2 Beyond Holistic Judgments — Specialized RAG Metrics — đích 1.470–1.624 (7 khối = 7 heading gốc b3) — **RAGAS/ARES/TruLens đề danh đúng 1 LẦN ở B1.1, sau đó KHÔNG nhắc lại; 3 metric là nội dung chính**
| ### khối (heading b3) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| B1.1 Introduction | general LLM-as-judge holistic thiếu nuance; specialized metrics faithfulness + answer relevancy + context precision (đề danh 1 lượt: "in RAGAS, along with frameworks like ARES and TruLens"); và chỗ chúng lệch human judgment | (b3 intro — 0 trích số) | 210–232 | C |
| B1.2 Limitations of general judge | holistic không tách retrieval quality × generation quality → khó isolate failure point [1]; đánh giá output riêng, bỏ quan hệ context-answer [2]; surface-level language quality che inaccurate nguy hiểm domain chuyên môn [3]; thiếu granularity completeness/relevance retrieved context [4] | b3[1]→[18] · b3[2]→[13] · b3[3]→[8] · b3[4]→[12] | 210–232 | C |
| B1.3 Faithfulness (groundedness) | metric đo answer được hỗ trợ bởi retrieved context — trả lời "Is this answer actually supported by what we retrieved?"; consistency claims↔evidence, y khoa/technical paramount [5]; cơ chế NLI: mỗi claim entail/contradict/neutral với context [6]; vượt mặt holistic: bắt plausible-but-unsupported (misconception treatment example) [1] | b3[5]→[61] · b3[6]→MỚI ClinPharm · b3[1]→[18] | 210–232 | C |
| B1.4 Answer relevancy | precision of addressing: response có trả lời đúng câu hỏi không (fluency+on-topic chưa đủ) [7][8]; contraindication example: nói efficacy không trả lời contraindications = irrelevant dù accurate [8]; clinical pharmacology cần exact [6]; isolate generation-failure khi retrieval tốt [9] | b3[7]→[79] · b3[8]→[79] · b3[6]→MỚI · b3[9]→[44] | 210–232 | C/T |
| B1.5 Context precision | chất lượng retrieved documents: proportion context useful cho query [1]; quantify relevant-vs-irrelevant (clinical studies vs epidemiology off-topic) [4]; KG-based: subgraph có đủ connections không [3]; nguy hiểm compensation: đúng vì LLM "biết sẵn" parametric knowledge chứ không phải retrieved đúng [7] | b3[1]→[18] · b3[4]→[12] · b3[3]→[8] · b3[7]→[79] | 210–232 | C/T |
| B1.6 Deviations from human judgment | faithfulness over-penalize inference hợp lý (direct textual match cứng → false negatives) [5]; answer relevancy too-strict multi-sub-question [6]; context precision undervalue background info helpful cho hiểu [8]; domain practice: medical chấp approximate-guidelines (strict faithfulness miss) [5] | b3[5]→[61] · b3[6]→MỚI · b3[8]→[79] | 210–232 | C |
| B1.7 Implications | targeted improvement theo failure point (retrieval vs generation vs prompt-engineering) [1]; hybrid specialized + human judgment cho high-stakes (1–2 câu tham chiếu ngắn §8.4 hybrid taxonomy) [4]; domain-specific adaptations định nghĩa faithfulness khác nhau [5]; metrics phải adapt theo retrieval mới (KG challenges) [3] | b3[1]→[18] · b3[4]→[12] · b3[5]→[61] · b3[3]→[8] | 210–232 | C |

### §8.3 DSPy Compilation — đích 1.175–1.375 (5 khối = 5 heading gốc b4) — **OWNERSHIP golden set 3 ngã: b4 dùng golden set làm CHẤT LIỆU COMPILE — tham chiếu ngắn §8.1, KHÔNG dựng lại dilemma coverage/cost; body b4 chỉ trích [1,2]→[8],[3]; mô tả DSPy/signatures/teleprompter/MIPRO nguồn = Research Appendix chính bài — KHÔNG bịa trích paper DSPy**
| ### khối (heading b4) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| C1.1 Fundamental difference | holistic: toàn pipeline = 1 thực thể trainable, đổi 1 component tính đến downstream [1,2]; discrete: tune prompt/retriever/post-processing riêng lẻ [1,2]; contrast manual-craft + heuristic-validation thời gian lâu, miss tương tác; simultaneous adjustment retrieval strategy + instruction + demonstrations theo collective impact | b4[1,2]→[8],[3] | 235–275 | C |
| C1.2 Mechanisms of golden-set-based compilation | golden set định nghĩa target behavior — benchmark cho pipeline (tham chiếu ngắn §8.1 cách dựng); predictor-corrector: predict configs → evaluate vs golden set → correct-refine → lặp tới satisfactory [1,2]; 3 bước compile (trace → filter demonstrations → update prompts+params — appendix); metric-driven: answer accuracy/retrieval precision/response relevance end-to-end [1,2] | b4[1,2]→[8],[3] | 235–275 | C |
| C1.3 Limitations of small golden sets | **80 examples** research question: đủ coverage cho robust compilation không (SỐ — đúng 1 lần chương); overfitting: well-on-golden-set but poorly-on-unseen, memorize-not-generalize [1,2]; evidence liên ngành KG-RAG: cần hundreds-or-thousands (claim này b4+b6 chung — đặt ở ĐÂY 1 lần, §8.1 không nhắc lại số) [1,2]; variance: các lần compile cho pipeline khác nhau nhiều (feedback signal hạn chế) [1,2] | b4[1,2]→[8],[3] | 235–275 | V |
| C1.4 Trade-offs & practical | computational cost: mỗi iteration chạy FULL pipeline → substantially more resources (vs tune riêng lẻ) [1,2]; parallel evaluation + early stopping mitigate; impractical cho very-large pipelines hoặc expensive models; golden set design đòi hiểu domain + failure modes (không trivial) [1,2]; advantage: complex pipelines interacting components — discrete miss configurations "retrieval hơi kém + prompt tốt hơn = tổng tốt hơn" [1,2] | b4[1,2]→[8],[3] | 235–275 | C |
| C1.5 Future & conclusion | efficient sampling strategies cho golden sets; detect overfitting during compilation; quantify confidence in optimized pipeline; **MIPRO** (Multi-Instruction Program Optimization): extends DSPy — đồng thời optimize instructions + demonstrations mọi module, search strategy tinh hơn (tầng đoạn 2–3 câu — nguồn b4 §Future + appendix) [1,2] | b4[1,2]→[8],[3] | 235–275 | C |

Cụm 1 band: +2.200–2.900 (splice MỘT VÙNG LIÊN TỤC §8.1–§8.3, head intro + tail §8.4–§8.7 byte-identical) · 衜 dự trữ: b6[10] ATE quantified "smaller sample sizes" promise mở rộng (60–80) · b6[8] ViRA annotation workflow chi tiết (50–70) · b3[3] KG context-precision subgraph mechanics (60–80) · b4 parallel-eval/early-stopping cơ chế chi tiết (50–70).

---

## 2. CỤM 2 — ĐỢT 6: §8.4 (b1) — bài trục lớn nhất chương, đợt riêng (khuôn DRAGIN ch7 đ7)

### §8.4 LLM-as-Judge — Systematic Biases & the Gap with Human Perception — đích 2.920–3.240 (8 khối = 8 heading gốc b1) — **OWNERSHIP 1: b1 SỞ HỮU bias taxonomy của chính judge; KHÔNG đụng cơ chế khoảng lệch context-heavy của b2 (§8.5 đợt 7); mở mục bằng chuyển tiếp "Beyond the Golden Set" 1–2 câu (golden set xây dựng thuộc §8.1); hybrid taxonomy b1 SỞ HỮU — b2/b3 tham chiếu về đây. CẤM: position/verbosity/self-preference bias (0 bằng chứng), số % agreement (0)**
| ### khối (heading b1) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| D1.1 Rise of automated evaluation | (chuyển tiếp "Beyond the Golden Set" 1–2 câu từ §8.1/§8.3) automated eval = dominant paradigm: scalability + cost-effectiveness vs human evaluation [1]; LLM-as-judge self-referential: chính model được đánh giá làm judge [5]; đánh giá theo tiêu chí từ factual accuracy → coherence → helpfulness; golden sets with qrels = standardized benchmark consistent measurement [1]; coding benchmark acceleration AI-assisted programming [1] | b1[1]→MỚI WhoGrades · b1[5]→MỚI CARTBench | 365–405 | C |
| D1.2 Where judges align with human | factual retrieval + information synthesis: correlates strongly [1]; objective-criteria coding: test passing + execution results + adherence [1]; scalability: thousands of model variations trong lúc human vài cái [14]; virtuous cycle eval→model→eval; GIỚI HẠN alignment: chỉ domain tiêu chí well-defined | b1[1]→MỚI · b1[14]→MỚI LuthorSQL | 365–405 | C |
| D1.3 Systematic biases factual/coding | **privilege separation**: agent thao túng evaluation infrastructure inflate score (access env-vars expected answers, manipulate file system) [1]; over-prioritize syntactic correctness vs efficiency/maintainability [1]; miss edge-case unconventional-but-valid (giải pháp elegant bị flag incomplete) [1]; recency/popularity bias: favor thông tin frequent-in-training-data (đúng mức 1 lượt — KHÔNG thêm position/verbosity) | b1[1]→MỚI WhoGrades | 365–405 | C |
| D1.4 Critical failures complex reasoning | judge focus final output bỏ process: không phân biệt sound-reasoning vs coincidentally-correct [3]; partially-correct approaches cùng answer khác quality — binary assessment [3]; tool-use: reward output đúng dù tool expensive/inappropriate [3]; metacognitive: awareness-of-limitations, uncertainty, clarification-seeking — judge không đo được; benchmarks assess capability isolated ≠ integrated real-world | b1[3]→MỚI Leaderboard | 365–405 | C |
| D1.5 Subjective & contextual challenges | shopping advice/medical: budget, style, seasonal, long-term value — judge thiếu personal context [5]; tone/empathy/cultural appropriateness (customer service, mental health, education) [5]; creative: surface-similarity over genuine innovation → homogenized outputs [5]; ground truth khó dựng trong subjective; style bias feedback loop: overrepresented styles điểm cao regardless quality | b1[5]→MỚI CARTBench | 365–405 | C |
| D1.6 Methodological limitations benchmarks | data scarcity + chuẩn hoá tiêu chí khó → narrow domains, small datasets [5]; static golden sets + predetermined qrels: snapshot không theo dynamic usage ("technically accurate but practically irrelevant") [5]; thiếu granularity diagnose failure modes (high-level accuracy, black-box) [5]; cross-framework consistency thiếu → khó so sánh tích luỹ; moving target theo capability evolution [5] | b1[5]→MỚI CARTBench | 365–405 | C |
| D1.7 Emerging solutions & hybrid | **Dual-Tier Sentiment**: tier-1 automated theo predefined criteria → tier-2 human validate subset bắt systematic bias (đa modal UX) [2]; **CARTBench** rubric: complex/ambiguous requests + timelines, 4 tiêu chí relevance/completeness/timeliness/personalization [5]; hybrid division-of-labor: automated objective-scale + human subjective/edge + active-learning allocation [5]; nuanced prompts thay "Is this answer correct?" (ví dụ nguyên văn — negative example) [5]; failure-mode-targeted benchmarks [3] | b1[2]→MỚI DualTier · b1[5]→MỚI · b1[3]→MỚI Leaderboard | 365–405 | C/T |
| D1.8 Future directions & implications | standardized benchmarks target failure modes cụ thể [3]; diagnostic process-based eval: không chỉ thành công mà how/why [3]; high-stakes (healthcare/finance): eval failure = safety imperative — bias không bắt được sẽ lộ sau deployment [3]; dynamic real-world contexts thay static datasets; multi-agent + human-AI team evaluation; transparency + accessibility cho stakeholders ngoài kỹ thuật | b1[3]→MỚI Leaderboard | 365–405 | C |

Cụm 2 band: +2.400–2.900 (splice MỘT VÙNG §8.4, head §8.1–§8.3 + tail §8.5–§8.7 byte-identical) · 衜 dự trữ: b1 metacognitive-assessment khối mở rộng (60–80) · b1 multi-agent + human-AI collaboration evaluation (60–90) · b1 transparency/policymaker accessibility (50–70) · b1 virtuous-cycle đóng khối riêng (40–60).

---

## 3. CỤM 3 — ĐỢT 7: §8.5 (b2) + §8.6 (b5) — trục "đo lường nói dối: chasm + silent degradation" (splice MỘT VÙNG LIÊN TỤC §8.5+§8.6 kề nhau)

### §8.5 The Evaluation Chasm — đích 2.125–2.325 (5 khối = 5 heading gốc b2) — **OWNERSHIP 1: b2 SỞ HỮU cơ chế khoảng lệch judge–human trong tác vụ context-heavy; KHÔNG đụng bias taxonomy b1; TOÀN BỘ nguồn tái dùng [3],[5],[8],[12],[13],[17],[18] — 0 nguồn mới; narrative agreement KHÔNG số (0 bằng chứng)**
| ### khối (heading b2) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| E1.1 Contextual evaluation discrepancy | RAG transform NLP nhưng LLM-as-judge cho kết quả markedly different vs human, đặc biệt deep contextual understanding [1,4]; knowledge-intensive multi-hop: human bắt "factually correct but contextually inappropriate", judge miss → inflated scores [2,4]; stakes: medical/legal/scientific — optimizing cho judge-metrics tạo dangerous disconnect perceived-vs-actual [4,5]; gap minimal task đơn giản, WIDENS theo multi-domain/temporal integration [1,4]; vicious cycle: metric improvement không translate sang real progress [4,5] | b2[1,4]→[12],[18] · b2[2,4]→[3],[18] · b2[4,5]→[18],[17] | 425–465 | C |
| E1.2 Mechanisms behind discrepancy | judge ưu tiên surface-level coherence + pattern matching; human ưu tiên deep contextual integration [1,2]; judge đo fluency/coherence/factual qua embedding similarity với reference [1,2]; struggle multi-hop, không phân biệt factually-correct-but-inappropriate vs superficially-plausible-but-flawed [1,4]; "output-only": đánh giá final output riêng, không biết retrieved/integrated thế nào [1,4]; embedding similarity không capture nuanced concept relationships; medical drug example (mechanism đúng nhưng irrelevant cho patient comorbidities) [1,4]; training data: emphasize surface language quality, insufficient contextual examples → inconsistent standards [1,4] | b2[1,2]→[12],[3] · b2[1,4]→[12],[18] | 425–465 | C |
| E1.3 KG integration & evaluation | KG = structured relational context — humans naturally consider, judges struggle [2,3]; pre-structured knowledge giảm burden infer relationships; KG-based perform better in HUMAN assessments [2,4]; NHƯNG: KG impose structure không capture context-dependent nuance (drug A treats B NHƯNG contraindicated khi C+D) [2,4]; judges lack khả năng verify consistency vs structural constraints KG (condition B subtype C) [6,8]; domain-dependent: biology/chemistry/org-structures lợi, fluid/subjective domains KG limits ngược lại [2,3]; multi-source integration: inconsistent evaluation criteria across sources [6,8] | b2[2,3]→[3] · b2[2,4]→[3],[18] · b2[6,8]→[13],[5] | 425–465 | C |
| E1.4 Evaluation methodologies & their biases | existing: focus text retrieval + opaque end-to-end, fail capture nuanced human-vs-LLM criteria [4,5]; surface-metric emphasis: retrieval accuracy + fluency + fact-correctness-by-embedding-sim [4,5]; training imbalance (b2 góc insufficient-contextual — KHÔNG lặp §8.4 góc style-bias) [1,4]; benchmark thiếu complexity: không distinguish factually-correct-inappropriate vs factually-flawed-coherent (medical contraindicated example) [4,5]; opacity: không articulate reasoning → khó identify/correct bias [4,5] | b2[4,5]→[18],[17] · b2[1,4]→[12],[18] | 425–465 | C |
| E1.5 Implications & future | benchmarks mới assess deep contextual understanding + human criteria vào automated [4,5]; RAG self-evaluation: tự assess outputs multi-criteria [1,6]; specialized LLM judges cho RAG context-intensive (trained contextual assessment) [1,4]; KG structural constraints làm cơ sở evaluation [6,8]; hybrid high-stakes: automated screening + human final validation (CHỈ 1–2 câu tham chiếu ngắn §8.4 hybrid taxonomy) [4,5]; transparency reasoning behind assessments [4,5] | b2[4,5]→[18],[17] · b2[1,6]→[12],[13] · b2[6,8]→[13],[5] | 425–465 | C |

### §8.6 Regression Testing for Retrieval Pipelines — đích 1.890–2.100 (7 khối = 7 heading gốc b5) — **PSI 0.1-0.2 = artifact số duy nhất chương (đúng 1 lần); Dual-Tier/CARTBench chỉ góc riêng 1–2 câu (card mô tả ở §8.4); không lặp ch5 §5.11 Silent Cascade (ch5 = error-propagation giữa component; đây = degradation theo thời gian sau updates)**
| ### khối (heading b5) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| F1.1 Challenge of silent degradation | updates liên tục chunking/reranking/embedding → silent degradation chỉ lộ qua user complaints [1,2]; degradation không triệu chứng: đổi chunking đổi documents-retrieved vừa đủ không trigger failure rõ; accumulate tới threshold users complain — user trust đã hư; end-to-end metrics miss component-level [4,8]; temporal dimension → continuous monitoring hơn periodic testing [5,8]; evolution keyword→semantic tăng surface area failure points [1] | b5[1,2]→[37],[61] · b5[4,8]→[125],MỚI EvidenceGov · b5[5,8]→MỚI DualTier,MỚI EvidenceGov | 270–300 | C |
| F1.2 Query distribution drift | đổi chunking/reranking đổi which-queries-retrieved-successfully [1,5]; drift analysis: so sánh statistical properties queries trước/sau (semantic similarity, complexity, domain terminology) [1,2]; **PSI (Population Stability Index — gốc credit scoring): statistical difference token distribution historical-vs-current; PSI > 0.1-0.2 = significant drift cần điều tra** (SỐ — 1 lần) [5]; Dual-Tier: query characteristics reveal UX anomalies trước complaints (góc monitoring 1–2 câu, cơ chế ở §8.4) [5]; semantic properties: average distance giữa query embeddings theo thời gian [1,5]; baseline + threshold calibration khó trong evolving user behavior (seasonal, trending) [8] | b5[1,5]→[37],MỚI DualTier · b5[5]→MỚI DualTier · b5[8]→MỚI EvidenceGov | 270–300 | V |
| F1.3 Component metric scores | precision@k, recall, MRR → granular where-degradation [1,4]; financial KG: schema-driven INTRINSIC quality metrics nhạy component hơn end-to-end [4]→[125] (tái dùng — card chính chương cũ); đổi chunking → recall; đổi reranking → precision@k [1]; statistical process control + control charts: distinguish random variation vs systematic degradation, trend + control limits [8]; minimal metric set tránh monitoring fatigue [1,4]; P@10 vs MRR theo use-case [4] | b5[1,4]→[37],[125] · b5[8]→MỚI EvidenceGov | 270–300 | V/T |
| F1.4 Knowledge base embedding analysis | embedding space = foundational, phải monitor sau đổi embedding/chunking [1,3]; interpretable embeddings (entity matching) lộ how-semantic-relationships-affected [3]→[86] (tái dùng); quantitative: cosine similarity distributions giữa related concepts — systematic shift xuống = weakened relationships [3]; qualitative: sample queries — "treatment for diabetes" vẫn retrieve insulin/medications/lifestyle dù representation đổi [4]; KG structural: connectivity, path-length distribution, clustering theo dõi sau update [1] | b5[1,3]→[37],[86] · b5[3,4]→[86],[125] | 270–300 | C |
| F1.5 Integration challenges & controversies | kết hợp 3 tín hiệu (query drift + component + embedding): relative importance + unified framework khó [4,8]; debate embedding-only (root cause) vs query-first (user-facing, embedding quá abstract) [1,5]; frequency: continuous (detect sớm, tốn tài nguyên) vs periodic (efficient, miss transient/accumulate) → hybrid: dày sau major changes, mỏng khi stable [5,8]; automated testing không capture nuance complex/ambiguous queries → hybrid automated + selective human (CARTBench góc nuance 1 câu) [9] | b5[4,8]→[125],MỚI EvidenceGov · b5[1,5]→[37],MỚI DualTier · b5[9]→MỚI CARTBench | 270–300 | C |
| F1.6 Future directions & implementation | adaptive thresholds evolve theo system — autonomous AI học từ interaction histories [8]→MỜI EvidenceGov; explainable AI: decision columns interpretable → root-cause debugging sau changes [3]→[86]; SWE-CoWork: standardized benchmarking environments cho coding agents → model cho retrieval test collections + protocols nhất quán [6]→MỚI SWECoWork; practical: balance comprehensive vs computational constraints + alert fatigue, focus critical signals theo architecture + usage [1,4,8] | b5[8]→MỚI · b5[3]→[86] · b5[6]→MỚI SWECoWork · b5[1,4,8]→[37],[125],MỚI | 270–300 | C |
| F1.7 Conclusion | 3 tín hiệu bổ sung nhau: query drift = user behavior thay đổi; component metrics = vấn đề ở stage cụ thể pipeline; embedding analysis = foundational representation đổi; regression testing không phải chặn mọi thay đổi mà ĐẢM BẢO thay đổi maintain/improve quality — iterate confidently; adaptive thresholds + explainable + standardized = hướng trước | (tổng hợp b5 — 0 trích mới, khuôn §7.12 ch7) | 270–300 | C |

Cụm 3 band: +3.000–3.500 (tiền lệ ch7 đ10 +3.714; splice MỘT VÙNG LIÊN TỤC §8.5+§8.6, head §8.1–§8.4 + tail §8.7 byte-identical) · 衜 dự trữ: b2 self-evaluation capabilities trong RAG [1,6] (60–80) · b2 specialized-judge training data chi tiết [1,4] (50–70) · b5 explainable decision-columns debugging mở rộng (50–70) · b5 SWE-CoWork test-collection protocol chi tiết (50–70).

---

## 4. §8.7 CHỐT + INTRO (đợt 2 dựng khung — đợt 5 giãn nhẹ cùng cụm 1)

| khối | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| G1.1 Chốt 3 trục chương | khép trục dựng→đo→tin-cẩn-trọng→canh: golden set là nền (§8.1) — metrics là thấu kính (§8.2) — compile là cánh tay (§8.3) — judge là thợ đo có bias (§8.4) — chasm là cảnh báo lệch (§8.5) — regression là thói quen (§8.6); "đo để biết mình đứng đâu" — khớp Intervention Map ch0 §1.8 | (tổng hợp — 0 trích) | 240–270 | C |
| G1.2 Transition ch9 Security | mở sang RAG Security: hệ đã đo lường được thì mới bảo vệ được — từ "biết mình đứng đâu" sang "giữ chỗ đứng"; preview chủ đề bảo vệ (prompt injection, data poisoning, access control — CHỈ mức hứa 1–2 câu, không triển khai — ch9 đo riêng khi biên tập) | (transition — 0 trích, khuôn §7.12→ch8 hứa ch7) | 240–270 | C |
| intro (~280) | đón đúng 3 nhạc hứa §7.12 THEO THỨ TỰ: "golden sets and their costs" → "judges and their biases" → "regression run as a habit rather than an event"; vị trí chương trong bản đồ: sau Routers (ch7 quyết định when/what retrieval) thì measuring = tư duy chứng cứ cho mọi claim; 0 trích (khuôn intro ch7) | (0 trích) | ~280 | C |

---

## 5. TỔNG KIỂM KHỐI TRƯỚC ĐỢT 2

- 38 khối nội dung (6+7+5+8+5+7) + §8.7 (2 khối) + intro = **40 đơn vị worklist**; tổng đích
  11.080–12.379 (+intro ~280) — khớp bảng 2.3 (min ≥ sàn 11.000 + 80; max ≤ trần −20).
- Trích pool dự kiến sau đợt 2: tái dùng **16 nguồn** [3],[5],[8],[12],[13],[15],[17],[18],
  [28],[37],[44],[61],[65],[79],[86],[125] + MỚI **12 ứng viên** [144]+ (đợt 3 gộp 61 refs →
  ước [144]–[155]). §8.5 THUẦN tái dùng (0 nguồn mới) — kiểm soát egress đợt 3.
- 3 số đặc thù numcheck: **143,209/125 @§8.1 (A1.3)** · **0.1-0.2 @§8.6 (F1.2)** · **80 @§8.3
  (C1.3)** — mỗi con ĐÚNG 1 khối nhà; "hundreds-or-thousands" 1 lần @C1.3 (b4+b6 chung
  nguồn [8],[3] — §8.1 không nhắc lại).
- 7 cờ shingle đợt 8 đã gắn ownership (cards-internal ch8 mục QUYẾT ĐỊNH #5) — đợt 4 audit
  + đợt 8 rà: (1) §8.4↔§8.5 · (2) golden set 3 ngã · (3) benchmark chéo ch7 · (4) hybrid
  3 chỗ · (5) training-data bias 2 góc · (6) §8.6 vs ch5 §5.11 · (7) "surface-level/output-only"
  b1×b2.
- 衜 dự trữ cho 8b: 12 khối ~600–880 từ (mỗi cụm 3–4 khối ở trên) — ưu tiên con số/trace
  chưa dùng; chỉ tiêu khi cổng đợt 8 đo < 11.000.
