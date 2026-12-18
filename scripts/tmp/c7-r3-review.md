# ĐỢT 4 CH7 — RÀ BIÊN TẬP VIÊN TOÀN VĂN (c7-r3-review.md · 18/12/2026)

Khuôn ch6 đợt 4 (c6-r3-review.md · c6-r3-* scripts) · chuẩn đối chiếu **đích bảng 2.3
c7-rounds-plan.md**. Input: body:ch7 **6.421 từ** (dump c7-r3-dump.mjs → c7-r3-body.md, 13 mục =
intro 274 + §7.1–§7.12 514/321/401/586/760/421/503/536/350/764/730/261, 0 placeholder — post-đợt-3
đã map [126]–[143]) × **12 bài gốc** (c7-r0-bodies.txt: b1 3.330 · b2 1.895 · b3 2.391 · b4 1.557 ·
b5 1.210 · b6 1.497 · b7 3.403 · b8 2.027 · b9 2.150 · b10 1.650 · b11 1.900 · b12 1.354 từ core).
Phạm vi: đối chiếu từng mục theo bài nuôi · numcheck (khuôn c3-r4/c6-r3) · card-check vòng 1 ·
audit ownership 3 điểm (2 cặp + ReSearch xuyên) · transition 2 đầu · KHÔNG đụng đánh số
(chỉ vá lượt trích vào số ĐÃ CÓ trong [1]–[143] — không thêm/xóa mục refs nào, không renumber).

Bảng mapping bài gốc → số sách dùng khi đối chiếu (chốt đợt 1/2/3, key-map): b1[1]→[21] ·
b1[2]→[12] · b1[3]→[24] · b1[4]→[137] · b1[5]→[16] · b1[6]=b8[5]→[130] · b1[7]→[138] ·
b2[1]→[14] · b2[2]→[37] · b2[3]→[18] · b2[4]→[8] · b2[5]→[44] · b2[6]→[3] · b2[8]→[41] (title-map
KG-Anchored) · b2[9]→[5] · b2[10]→[22] · b2[11]→[97] · b2[12]→[65] · b2[13]→[126] · b2[14]→[29] ·
b3[1]→[12] · b3[2]→[3] · b3[4]→[37] · b4[1]→[37] · b4[2,3]→[3] · b4[4]→[12] · b4[5]→[15] ·
b4[6]→[28] · b4[7]→[61] · b4[8]→[14] · b4[9]→[136] · b4[10]→[65] · b5[1]→[83] · b5[2]→[23] ·
b5[3]→[20] · b5[5]→[39] · b5[6]→[95] · b5[7]→[128] · b5[8]→[127] · b5[9]→[24] · b5[10]→[3] ·
b6[1]→[4] · b6[2]→[6] · b6[3]→[75] · b6[4]→[5] · b6[5]→[15] · b6[6]→[13] · b6[7]→[28] ·
b6[8]→[18] · b6[9]→[40] · b6[10]→[115] · b7[1]→[12] · b7[2,3]→[3] · b7[4]→[15] · b7[5]→[13] ·
b7[6]→[5] · b7[7]→[28] · b8[1]→[129] · b8[2]→[132] · b8[3]→[131] · b8[4]→[133] · b8[5]→[130] ·
b8[6]→[135] · b8[7]→[16] · b8[8]→[134] · b9[3]→[24] · b9[4]→[95] · b10[1]→[5] · b10[2]→[1] ·
b10[3]→[15] · b10[4]→[18] (content-map mmRAG) · b10[5]→[8] · b10[6]→[141] · b10[7]→[140] ·
b10[8]→[23] · b10[10]→[139] · b11[1]→[6] · b11[2]→[81] · b11[3]→[8] · b11[4,5]→[3] · b11[6]→[9] ·
b11[7]→[108] · b11[8]→[115] · b11[9]→[44] · b11[10]→[5] · b12[1]→[141] · b12[2]→[142]
(content-map GPTCache) · b12[3]→[23] · b12[4]→[139] · b12[5]→[143] · b12[7]→[6] · b12'[8]'→[5]
(title-map CommunityKG-RAG) · b12[9]→[15] · MegaRAG→[84] (name-evidence).

---

## A. ĐỐI CHIẾU BODY × TỪNG BÀI (12/12 + chốt — chuẩn: claim khớp nguồn + trích đúng bracket bài gốc)

| mục | bài nuôi | điểm claim | khớp | phát hiện |
|---|---|---|---|---|
| §7.1 | b2 | 31 (same-bill pipeline · 3 mức classify no/single/multi-hop + allocate [14,126] · TRIO task-refinement individual-optimization · dilemma overhead-vs-degradation · 40-60% latency · 20-30% single-hop · 35% enterprise · 40% CobbleAI · 35% IoT compliance · mmRAG modular gains · band 20-60% · 3-5× multi-hop error · cascade misclassification · power-law · KG route chuẩn hơn text [37,3] · community context [5] · KB size/quality [8,5] · domain structured (power/IoT) [44,41] · FRAG modular [37] · domain-trained classifiers [44,97] · dermatology heterogeneous [65] · simple-but-deep [14,29] · binary-not-continuum [14,37] · không generalise [8,97] · thiếu benchmark [18,29] · TRIO dynamic-adjust · KG-Anchored topic-modelling [41] · community fact-checking [5] · SkinMind graph-probing [65] · tutoring multi-agent [97] · self-improving routers [14,126]) | 31/31 | không — mục sạch 100%. Ghi chú A3 (chấp nhận): (a) câu dilemma neo [14, 22]=b2[1,10] cho câu trade-off-at-scale liền trước câu dilemma không trích của b2 (neo hợp lệ mảng, khuôn A2 ch6); (b) "tutoring systems distributing routing decisions" neo đơn nguồn [97]=b2[11] — claim thu hẹp về tutoring (b2[11] là nguồn tutoring-multi-LLM), b2[13] chỉ neo dạng tổng quát multi-agent nên không thêm [126] (đúng mức, không trích thừa) |
| §7.2 | b5 | 16 (quadratic double-context [83] · dilution attention-mass [83] · retrieval-degrade pool [83,3] · static-fail + self-route threshold 3 quyết định [83,24] · OT L×L→linear [83] · MemOnce KV-GPU [23] · context-drift + drift-probability [39,24,127] · sparse-attention cost-benefit [83,3] · domain-familiarity [20,24] · propagate-errors false-reliability [128,3] · controlled-vs-open-ended [127,24] · memory-organisation failure-attribution [95,24] · ReCAP hierarchical re-planning [39] · embodied self-improvement [95] · adaptive-thresholds realtime [83,24] · instruments FLOPs/dilution/drift — 0 bracket, đúng mức appendix) | 16/16 | không. Ghi chú A4 (chấp nhận): câu tổng hợp mở ("static answers fail... threshold set by task complexity, context relevance, and model architecture [83, 24]") — [83]=b5[1] neo determinant kiến trúc (b5 trích [1,10] cho model-architecture), [24]=b5[9] neo static-fail + domain; 3 determinant được triển khai đầy đủ ngay đoạn sau với trích đúng từng nguồn ([39,24,127] · [83,3] · [20,24]) — neo đại diện hợp lệ kiểu A2 ch6 |
| §7.3 | b6 | 12 (flat bỏ structural-info [4] · CEO-acquired-smartphone trace [75] · fact-checking entity/community [5] · router tables/graphs/lists theo semantic+structural [4] · gatekeeper + learnable + comparative→tabular [4] · KG multi-hop paths + candidates hai chiều [6,5] · question-document-pairs reward + multimodal training + structural intuition [4,15,40] · margins 20-30% + gap widen [75,13] · error-control evidence [75,13] · overhead single-passage [18] · domain lạ mis-routes [40] · mapping vs human-intuition [4,18] · future defer + temporal-causal + telecom/education [28]/[40,115] · measurements K=1,3,5,10 + 10,000+ — 0 bracket đúng mức appendix) | 11/12 | **R-P1**: câu future "cheaper data structures and query optimisation — deferring structural construction until a query needs it — plus temporal-causal encoding for narrative documents [28]" — b6 trích **[8]→[18]** cho reducing-overhead/efficient-structures/defer (dòng Future §1) và **[7]→[28]** chỉ cho temporal-causal → bracket thiếu [18]. Ghi chú A5: margins 20-30% neo [75, 13] — câu margins không trích trong b6 nhưng [75]=b6[3] neo para-head comparative-superiority + [13]=b6[6] đồng-trích [3,6] của mảng error-control kế tiếp; đây là chốt khóa đợt 2 (probe "'20-30%' §7.3 margins [75,13]") — giữ nguyên |
| §7.4 | b3 | 22 (single-shot không đủ + when-how split [12,3] · cặp FLARE-vs-IRCoT [12,37] · IRCoT retrieve-every-step max-availability human-check [12,3] · N-steps→N-ops linear + API-calls [12,37] · diminishing-returns re-fetch [3,37] · FLARE self-contained initial-response confidence-trigger revise [12] · indicators probability/token-level/consistency + trỏ §7.5 [12] · retrieve-everything→only-when-necessary [37] · 40-60% ops [12] · model-calls bandwidth [3] · 1M×5 steps 5M-vs-2-3M $0.10 $200-300K [12] · targeted-gap queries + refinement/cross-validation/weighting [3,12] · benchmarks + within 2-5% dùng 40-to-60-percent resources [12] · budget threshold-dial [12,37] · $1.00/10-ops ceiling [37] · diminishing-returns adjustment [37] · high-density break [3] · crude binary threshold [3] · fuzzy-boundary edge-loss [37] · well-structured works-best [37] · ahead finer/hybrid/domain-checks [12,3,37]) | 20/22 | **R-P2**: "the field split over when and how to retrieve during reasoning [12, 3]" — b3 trích **[2,4]→[3],[37]** cho when-and-how (dòng 428); [12]=b3[1] neo claim depth-struggle/ single-shot trước đó, [37] thiếu → thêm. **R-P3**: "Ahead: finer confidence models, hybrid designs..., domain-specific confidence checks — clinical appropriateness in medicine, precedent alignment in law [12, 3, 37]" — b3 §Future chỉ trích [1,4]→[12],[37] (finer-models [1,4] · hybrid [1,4] · domain-checks [4]); [2]→[3] chỉ được trích cho knowledge-density/crude-threshold (đã neo riêng 2 câu "honest edges" [3]) → [3] thừa ở câu này |
| §7.5 | b7 | 24 (predetermined-schedule fixed-point [12,3] · embedding-similarity miss + upfront-aging narrative [12,3,28] · iterative mid-generation [12,3] · DRAGIN interleave self-assessment [12] · loop 5 bước generate→assess→decide→query→incorporate [12] · strategic background-retrieval [12] · multi-step + temporal reasoning unfold [12,28] · reflection-cycle cost long-form [12] · Forward-Looking token-by-token real-time [3,13] · token-threshold knowledge-deficiency trigger [3,13] · localised factual-precision no-instrument-contextual [3,13] · cheap-monitoring conservative-frequency [3] · holistic coherence-completeness conceptual-gaps [12] · localised factual-detail [3,13] · strategic-vs-triggered [12,3] · cheap-monitor-vs-conservative + fewer-but-harder [12,3,13] · conceptual-vs-factual [12,3] · neither-wins-outright verdict [12,3,13] · instruments latency/throughput/fact-consistency — 0 bracket đúng mức appendix · DRAGIN +40-60% gen-time + over-retrieval noise + calibration-challenge [12,15] · FLARE +20-30% real-time-prohibitive [3] · integration attention/memory/knowledge-fusion [12] · hybrid up-to-30% [12] · applications [12,28] + KG [3,5] + multimodal [15] + ethics bias/manipulation/fairness [12,5]) | 24/24 | không — mục sạch 100%. Ghi chú A6: các bracket câu token-level một số chỗ neo 1 trong 2 nguồn đồng-trích [2,5]→[3],[13] của b7 (ví dụ "cheap next to a full reflection cycle... [3]") — nguồn còn lại xuất hiện trong bracket câu kế cận; chấp nhận neo đơn nguồn kiểu A1 ch6 (nguồn chủ của mảng), 0 bracket sai nguồn |
| §7.6 | b8 | 19 (pause-reason-search-resume junctures [129] · mid-chain vs decision-boundary [16] · finer-granularity monitor→pause→extract→retrieve→dedup/truncate/rerank→reintegrate [129,130] · plan-then-act too-early/too-late [16] · self-recognised uncertainty vs rigid-triggers [129] · mid-chain recovery robustness [131] · statistically-significant accuracy [129] · robustness-not-loquacity [131] · genuine-uncertainty not-uniform [129] · benchmarks math+planning [132] · cycle-cost real-time [131] · attribution debate capacity/training [16] · impasse-vs-creative shape [133] · search-bias survives-dedup [134] · efficient-algorithms/caching/selective [133] · embodied navigation [130] · multimodal sensory [135] · sharper-uncertainty [129] · instruments accuracy/recovery/efficiency/integration [129]) | 19/19 | không. Ghi chú A7: câu instruments cuối neo [129]=b8[1] cho danh sách metrics nằm trong Research Appendix của b8 (0 bracket trong bài gốc) — b8[1] là nguồn chính của mảng, neo hợp lệ khuôn A2 ch6 (Conclusion không trích, neo nguồn gần nhất); câu đó là baseline ô 14 card |
| §7.7 | b11 | 22 (fixed-depth two-ways starvation/burn [6,3] · semantic-distance 1-hop-vs-distant-regions [6,5] · enterprise nested-taxonomies telecom/IoT/KM [108,115] · weakly-relevant noise [6] · early-stopping consecutive-steps [6,3] · up-to-40% overhead [6] · multi-armed-bandit non-stationary [81] · contextually-appropriate [6] · 3 chiều semantic/structural/lexical [3,5] · automated path-length [6,9] · community-density multi-community [5] · similarity-based historical [9] · domain-context same-question-different-depth [108,115] · structural-vs-contextual split [108,115] · uneven-density [8,3] · human-cognition gap [3,5] · low-latency analysis-eats-gain lightweight-edge [81,9] · evaluation-dual open-build [3] · hybrid metrics [3,108] · RL learning-problem [81,9] · specialised deployments [108,115,44] · education student-sizing · instruments graph-traversal/hop/community + F1 [6,3]) | 21/22 | **R-P4**: clause "education sizing retrieval depth to the student" trong chuỗi liệt kê future — b11 trích **[7]→[108]** cho educational adaptive-scaffolding ("adjusting retrieval depth based on a student's demonstrated knowledge level... [7]") → clause thiếu nguồn, thêm [108]. Ghi chú A8: câu instruments cuối neo [6,3] cho danh sách nằm trong appendix b11 (0 bracket bài gốc) — 2 nguồn chính của mục, khuôn A2 |
| §7.8 | b9 | 18 (compositionality-gap + high-stakes medical/financial [24] · Self-Ask Press-2022 hierarchical-rigid [24] · ReAct Yao-2022 thought-action-observation [24] · IRCoT third-comparator only [24] · Self-Ask 4-bước no-verification single-point-failure [24] · ReAct 4-bước checkpoints + cost [24] · reductionist/scientific/engineering philosophies [24] · 95%→65% compositionality [24] · medical symptom-cascade [24] · ReAct 78-vs-65 course-correct [24] · IRCoT 82% initial-phase [24] · Self-Ask 40%-fewer + IRCoT expensive [24] · interdependent-blindspot + overload [24] · purity-vs-adaptability legal/medical [24] · evaluation-methodology split [24] · hybrid-orthogonality + robotics [24,95] · applications thoroughness-vs-currency [24] · protocols-unbuilt + costs + metrics [24]) | 18/18 | không. Ghi chú A9: "robotics work grounds the same question in physical environments [24, 95]" — [95]=b9[4] Embodied-Harness: 0 trích body b9 nhưng có Research Appendix annotation mô tả đúng claim ("examining how different decomposition strategies affect performance in physical environments") + [95] đã có trong refs (tái dùng, không treo) — chốt worklist đợt 1 (G1.4 "b9[4]→[95] (refs)") + verify đợt 2 PASS; giữ nguyên |
| §7.9 | b4 | 17 (flat fragments hallucination [37,3] · narrative medical/legal [28] · fixed-granularity multi-hop [65] · KG trade-off flexibility-integrity [37] · MegaRAG paradigm-shift navigation [84] · iterative task-specific [14] · multi-agent modules scene-graph [136] · adapt-to-query + component-optimisation [65,14]/[14] · subgraph relational-structure [37,12] · relational-dependencies depth [12] · temporal-causal encode [28] · weighted Talk2Doc [61] · adaptive-granularity [65] · MegaRAG multi-hop [84] · verifiable-evidence hallucination-answer [37,3] · scale + realtime-integrity [37,15] · multimodal + dermatology-heterogeneous [15]/[65]) | 16/17 | **R-P5**: clause "adapt the retrieval strategy to the query instead of applying one mechanism regardless of complexity [65, 14]" — b4 trích **[10]→[65]** cho dynamic-adaptation/regardless-of-complexity (dòng §Agentic ¶3); [8]→[14] chỉ neo iterative-refinement (clause 1) + individual-optimization (clause 4) → [14] thừa ở clause này. Ghi chú A10: 2 lượt MegaRAG neo [84] (name-evidence tái dùng ch4-refs; b4 intro không trích cho câu paradigm-shift, §Synergistic trích [5]→[15] cho câu multi-hop) — content-map name-evidence chốt đợt 1 (cards-internal "MegaRAG [84] được phép nêu tên 1–2 câu") + verify đợt 2 probe PASS; tương tự GPTCache [142], giữ nguyên |
| §7.10 | b1 | 26 (cycle research/reading/synthesis + navigation-decides-speed-quality [24] · agentic-reframe perceive-reason-plan-act [16] · bottleneck 60-70% + read-entire-documents [21] · over-reading web-facing 4 content-types [21] · 4 failures over-processing/targetless/sequential/insensitive [21,12] · spiral rushed-comprehension → more-retrieval [21,12] · sparse-reading 3 components relevance/extract/integrate [21] · up-to-70% tokens [21] · 4 benefits latency/focus/scalability/quality [21] · knowledge-guided structured-representations/contextual-expansion/multi-hop [12] · hybrid speed+depth [21,12] · planning 4 components strategic/metacognitive/dynamic/cross-domain [24] · planning-mechanisms hypothesis-driven [130] · single-agent simplify/no-coordination/unified + multi-constraint-struggle [137] · multi-agent expertise/parallel/perspectives/robustness + budget-unsuitable + competitive-single [137,138] · hybrid selective [137,138] · 60%-performance + depth-weakness [21,12] · 5 metrics + frameworks-score-lower + gap-narrows [16] · metrics-unfinished [16] · ambiguity + context-maintenance [24] · road-ahead hybrid/adaptive/KG/cross-modal/self-improving [21,12,24] · democratize small-organizations [21,12]) | 23/26 | **R-P6**: "a continuous loop whose navigation decides both the speed and the quality of what the system knows [24]" — b1 trích **[3]→[24]** cho cycle-định nghĩa và **[2]→[12]** cho "Efficient navigation through this cycle determines the quality and speed of knowledge acquisition... [2]" (dòng §R-R-S) → claim navigation-decides thiếu [12]. **R-P7**: "agentic evaluation frameworks score the optimised single agent lower on comprehensive reasoning, a gap strategic sparse-plus-knowledge-guided implementation narrows [16]" — b1 trích [5]→[16] cho frameworks-score-lower nhưng clause narrows là "strategic implementation... can substantially narrow this performance gap... [1, 2]→[21],[12]" → thiếu [21, 12]. **R-P8**: "The road ahead: hybrid sparse and knowledge-guided retrieval, adaptive strategies..., and self-improving frameworks that learn from their own outcomes [21, 12, 24]" — b1 §Future trích [1,2]→[21],[12] cho hybrid + 4 hướng; [3]→[24] chỉ neo limitations (đã neo riêng câu "What remains hard") → [24] thừa. Ghi chú A11: 4-failures + spiral neo cặp [21, 12] theo chốt worklist đợt 1 (I1.3 gán cả b1[1]+b1[2] cho khối; [12] neo khung "retrieval efficiency being a critical bottleneck [2]" của b1 — câu "feed the bottleneck"); democratize neo [21, 12] khuôn A2 (b1 Conclusion không trích) |
| §7.11 | b10+b12 | 26 (b10-half: strangers-redundant [5,1] · exact-match-miss [1] · conceptual-reframe [5] · KG semantic-network + community-cluster hit-for-community [5] · multimodal widen [15] · threshold-calibration two-ways [18] · domain-conservative [8] · 40-60% calibrated + diminish [18] · sweet-spot 0.7-0.8 [18] · non-linear 1.0→0.8→0.7 [18] · store-representations memory-bill [139] · BitDecoding-FP4 quantize-distort [139] · geometry-aligned preserve [140] · MemOnce long-horizon [23] · ESSI dynamic-by-complexity [141] · multi-turn tighter [141,8] · protocols-missing [18]. b12-half: vector-embedding cosine [141] · công thức -1-to-1 [141] · SAE interpretable-features intent [141] · stream-diversity + customer/education + compressed-match [142,23] · up-to-40-60% high-similarity [142] · lower-offtopic/higher-scope [141] · false-positives wrong-stale [141] · dynamic-beats-static [143] · 0.7-0.9 range [141] · overhead-hits-repay short/low-redundancy [141] + eats-gains [8] · KV-memory-vs-quality [139] · agent-adaptive [143] · expiration/ambiguous/quantization-distillation [141,139,143] · future STAR-RAG [6] + community [5] + mKG [15] + continual [18] + finer-metrics [141]) | 26/26 | không — mục sạch 100%. Ghi chú A12: (a) b10[4]→[18] áp content-map cho toàn bộ 6 lượt [18] của phần b10 (mmRAG-calibrated · sweet-spot · non-linear · threshold-dependence · continual · protocols) — chốt đợt 2/3 theo key-map ("nhãn b10[4] là GPTCache nhưng câu b10[4] map theo nội dung → [18]"); (b) [142] GPTCache content-map cho cả 2 lượt b12[2] (¶-head + quantitative) — đúng key-map; (c) multi-turn neo [141, 8] theo worklist J1.5 (b10[6,5]); (d) câu expiration/ambiguous neo [141,139,143] cho danh sách b12 không trích (3 nguồn của mảng, khuôn A2); (e) Talk2Doc [61] + MemOnce [23] + BitDecoding-FP4 [139] + ESSI [141] nêu tên đúng vị trí trích thuần/được-phép |
| §7.12 | chốt | 2 (ledger 4 dòng khớp mọi con số chương: 3-5× routing-error · 40-60% reflection gen-time · threshold-calibration · similarity-overhead — re-quote không trích mới; transition ch8 "measuring RAG" đúng 1 hướng khớp lời hứa ch6 §6.10 + ch0 §1.8) | 2/2 | không — chốt 0 trích đúng worklist |

**Tổng: 235 điểm đối chiếu claim toàn 12 bài + chốt; 8 phát hiện cần vá (P1–P8: 5 thiếu nguồn / 3 trích thừa),
12 điểm chấp nhận có ghi chú (A3–A12 + 2 điểm map khóa đợt 2 ghi tại §7.3/§7.1); 0 claim xuyên tạc nguồn,
0 số bịa, 0 hệ thống name-drop cấm.** Độ phủ đối chiếu theo đúng mức ch6 (226 điểm/9 bài → ch7 235 điểm/12 bài).

## B. NUMCHECK (c7-r3-numcheck.mjs → c7-r3-number-raw.txt)

- **46 con số dữ liệu khác nhau** trong body: 35 thấy trong kho nguồn (chuẩn hoá en-dash/comma)
  + 11 "không thấy" = **10 số heading nội bộ** (7.3–7.12 + tham chiếu chéo "6.5" trong intro —
  artifact trích xuất) + **1 artifact dấu phẩy** ("2022," — "Press et al. in 2022", số 2022 có thật
  trong b9) → **0 con số bịa**.
- **35/35 probe số card chốt PASS** (đúng BÀI NUÔI từng mục — 3 probe chỉnh needle theo dạng viết
  body: "K=1, 3, 5, and 10" dạng liệt kê · "40 to 60 percent" body dạng chữ/feed dạng số — quy tắc
  đợt 2 · "0.7-0.8" body dạng dải/feed "between 0.7 and 0.8"; ghi sổ kỹ thuật như ch6).
- Số kép khóa đợt 2 đối chiếu lại — **tất cả PASS**: "40-60%" đúng **6 string = 5 claim** (§7.1
  latency [14] · §7.4 ops [12] · §7.5 gen-time [12] · §7.11 calibrated [18] · §7.11 high-similarity
  [142]) **+ 1 ledger re-quote §7.12** (không trích mới); "40 to 60 percent" đúng 1 (§7.4 resources);
  "20-30%" đúng 3 (§7.1 [14] · §7.3 [75,13] · §7.5 [3]); 2 con "35%" (enterprise [8] vs IoT [44])
  mỗi con 1 lần §7.1; dải 0.7-0.8 đúng 1 (b10/[18]) + 0.7-0.9 đúng 1 (b12/[141]) — 2 dải KHÔNG gộp;
  "3-5 times" đúng 2 (§7.1 + ledger §7.12); CobbleAI 40% [22] + adaptive 40% [6] + Self-Ask 40%
  fewer [24] — 3 claim khác nguồn mỗi claim 1 lần; §7.10 bộ [21] 60-70%/70%/60% đúng 1 mỗi con.
- **Chống lặp chương cũ PASS**: 0 "50-60%" / 0 "90%" / 0 "50-70%" (ch3 §4.3 sở hữu) + 0 "token
  savings" (ch6 §6.1 sở hữu) + 0 "28%"/"22%" (STAR-RAG ch2 sở hữu).
- FLARE cost §7.4 đủ bộ: 40-60% ops [12] + 2-5% + $0.10/$1.00/10-ops [37] + $200,000-$300,000 [12];
  §7.5 sở hữu +40-60%/+20-30%/30% hybrid — cost KHÔNG lấn mục kia (probe verify nhóm 7).

## C. CARD-CHECK VÒNG 1 — 131 ô F × 11 hệ (cards-internal.md phần ch7)

| hệ | F | ô/khối probe | baseline ≥1 câu | thiếu/mỏng |
|---|---|---|---|---|
| Question-Complexity-Router §7.1 | 13 | 13 | 13 | 0 — (ô 8 = 40-60%/20-30% ✓; ô 6 power-law ✓; ô 15 mmRAG/TRIO ✓; mảng emerging 8 điểm ✓) |
| Self-Route §7.2 | 12 | 12 | 12 | 0 — (ô 6 OT/L×L ✓; ô 11 MemOnce KV ✓; phụ hệ threshold-determinants 3 yếu tố ✓) |
| StructRAG §7.3 | 14 | 14 | 14 | 0 — (đầy nhất chương: ô 3 gatekeeper 2 chiều ✓; ô 14 K=1,3,5,10 ✓; ô 15 10,000+ ✓) |
| FLARE §7.4 (card chính b3) | 12 | 15 | 15 | 0 — (ô 6 chỉ LIỆT KÊ chỉ báo + trỏ §7.5 đúng ownership ✓; phụ hệ IRCoT 4 điểm + budget 4 điểm ✓; ownership-pointer 1 câu ✓) |
| DRAGIN §7.5 | 12 | 14 | 14 | 0 — (ô 6 token-level SÂU đúng 1 lần + Forward-Looking ✓; ô 10 neither-wins ✓; mảng so sánh 4 trục ✓; hybrid 30% + ethics ✓) |
| Search-o1 §7.6 | 12 | 14 | 14 | 0 — (ô 6 genuine-uncertainty ✓; ô 14 instruments [129] A7 ✓; phụ hệ pause-resume pattern ✓; comparative plan-then-act ✓) |
| Adaptive-Retrieval-Depth §7.7 | 12 | 14 | 14 | 0 — (ô 6 3 chiều ✓; ô 9 up-to-40% [6] ✓; measuring 3 điểm + future (education [108] sau P4) ✓) |
| Self-Ask-vs-ReAct §7.8 | 11 | 13 | 13 | 0 — (card cặp 15 ô: ô 9 40%-fewer ✓; ô 10 95/65/78/82 ✓; ircot-ref chỉ tham chiếu ✓; robotics [24,95] A9 ✓) |
| Agentic-Retrieval-Frameworks §7.9 | 9 | 11 | 11 | 0 — (ô 6 weighted Talk2Doc ✓; ô 13 flexibility-integrity ✓; phụ hệ subgraph 4 điểm ✓; synergy 3 điểm ✓) |
| ReSearch/Sparse-Reading §7.10 | 13 | 16 | 16 | 0 — (ô 9 60-70%/70%/60% [21] ✓; ô 6 relevance-identification ✓; phụ hệ orchestration + planning + knowledge-guided ✓) |
| Semantic-Caching §7.11 (b10+b12) | 13 | 18 | 18 | 0 — (ô 6 CÔNG THỨC fenced ✓; ô 14 2 dải 0.7-x đúng nguồn riêng ✓; ô 9 2 con 40-60% [18]/[142] ✓; sae/memory-arch/threshold-opt/future ✓) |

**131/131 ô F có baseline ≥1 câu đúng mức nguồn (154/154 ô/khối probe gồm 23 khối phụ hệ + mảng);
0 ô thiếu/mỏng → KHÔNG cần ghi thêm worklist cụm mở rộng (đợt 5–10 dùng worklist đợt 1 như cũ).**
Chuẩn đối chiếu sâu vòng này: câu baseline có đúng bracket bài gốc không — kết quả nối với phần A
(8 bracket sai vị trí đã vá P1–P8; baseline prose 100% đúng mức). Hệ phụ tầng đoạn 7/7 đúng mục:
IRCoT §7.4 · threshold-determinants §7.2 · pause-resume §7.6 · subgraph §7.9 · orchestration §7.10 ·
budget-control §7.4 · similarity-threshold-optimization §7.11 (+ education-depth §7.7 theo b11[7]).

## D. TRANSITION 2 ĐẦU + OWNERSHIP 3 ĐIỂM (c7-r3-audit.mjs — 29 PASS / 0 FAIL)

- **Cặp FLARE b3/b7 GIỮ**: §7.4 card chính (IRCoT baseline + 40-60% ops [12] + 2-5% + $0.10/$1.00/
  10-ops [37] + $200-300K [12]) — 0 "DRAGIN", 0 "Forward-Looking", "token-level" đúng 1 (liệt kê chỉ
  báo) + 1 câu tham chiếu ngắn "the one Section 7.5 takes up in depth"; §7.5 sở hữu DRAGIN card +
  MỌI so sánh (scope/granularity/computational/knowledge-types + "neither approach wins outright")
  + token-level sâu ("Forward-Looking Active Retrieval" + token by token) + cost b7 (+40-60%/
  +20-30%/30% hybrid chỉ §7.5); §7.4 0 "generation time"/0 "20-30%"; §7.5 0 $0.10/2-5%/$200,000;
  **0 shingle 10-từ §7.4↔§7.5 (tái chạy probe đợt 2 — thực 0)**.
- **Cặp caching b10/b12 hợp nhất §7.11 GIỮ**: b10 trước (định lượng: sweet spot 0.7-0.8 + 40-60%
  calibrated + memory + protocols), b12 sau (matching: vector + công thức cosine artifact + SAE
  [141]; precision: 0.7-0.9 + off-topic/false-positives; implementation: overhead + KV-quantization
  [139] + agent-adaptive [143]); 2 con 40-60% đúng 2 nguồn riêng ([18] b10-half vs [142] GPTCache
  b12-half); 2 dải 0.7-x không gộp; **0 shingle 10-từ giữa 2 mảng (tái chạy probe đợt 2 — thực 0)**.
- **ReSearch xuyên GIỮ**: literal "ReSearch" = 0 toàn body; mảng research-read-synthesis/sparse
  reading sâu duy nhất §7.10 (1 cụm "research-read-synthesis", 0 ở mục khác).
- **Name-drop**: 0/32 tên cấm nhắc (PseudoAct · GPTCache · ToR-RAG · RouteLLM · Search-R1 ·
  DeepResearcher · Reflexion · LangGraph · LangChain · Self-RAG · CoVe · Adaptive-RAG · MIRIX ·
  MemFolder · HiVe-Mem · Inner Monologue · RAG-Fusion · KAPING · SubgraphRAG · GNN-RAG · LATS ·
  NavGPT · DeepStress · SG2 · LRPLAN · Theory-of-Mind/-"Theory of Mind" · Evolving-Infra/-"Evolving
  Infra" · Self-Verification · Autonomous-Agents · Agentic-Workflows-Robotic). **Quy tắc case/khái
  niệm áp dụng**: các cụm thông thường của ngành (monte carlo planning, inner monologue, theory of
  mind) được probe riêng dạng cụm-từ + khoảng trắng — body dùng 0 lượt cả dạng tên-hệ lẫn dạng
  khái niệm (các câu §7.6/§7.10 diễn ý qua "planning tasks"/"hypothesis-driven gathering" không dùng
  cụm tên), nên không cần phân biệt case. Tên ĐƯỢC PHÉP dùng đúng vị trí: BitDecoding-FP4 [139] ·
  ESSI [141] (2/3 ngoại lệ được phép; QuantStream3D không nêu — mô tả "geometry-aligned quantisation"
  kèm [140], hợp lệ vì chỉ trích thuần) · MegaRAG [84] 1 lượt §7.9 · Talk2Doc [61] 1 lượt · TRIO
  [14] 1 lượt §7.1 (§7.9 trích thuần không nêu tên) · MemOnce [23] · FLARE/DRAGIN/Search-o1/
  Self-Ask/ReAct/IRCoT/StructRAG.
- **Transition 2 đầu KHỚP**: ch6→ch7 — body ch6 §6.10 (DB, nguyên vẹn) kết bằng "Routers, active
  retrieval, and agentic control govern how much retrieval happens at all" + ch0 §1.8 (DB, nguyên
  văn) "Chapter 7 governs how much retrieval happens at all — routers, active retrieval, agentic
  control"; ch7 intro 3 mầm hẹn mỗi mầm đúng 1 lần: "routers, active retrieval, and agentic control"
  (ch0 §1.8) · "from correcting retrieval to deciding retrieval" (ch6 §6.10) · "how much retrieval
  to attempt before the loop even starts is a routing question" (ch6 §6.5 — diễn lại bằng từ khác,
  7 từ chung < 10, 0 shingle chéo ch6). §7.12→ch8: "Chapter 8's opening material: measuring RAG"
  đúng 1 hướng, 0 "measuring RAG" ngoài §7.12.

## E. VÁ ĐỢT 4 — 8 vá body (c7-r3-patch.mjs · guard idempotent + backup)

Tất cả vá là **đổi/thêm/bỏ lượt trích vào số ĐÃ CÓ trong [1]–[143]** (chỉ tái dùng [1]–[125]) —
không thêm nguồn mới, không renumber, không đụng References. 5 vá THIẾU NGUỒN (thêm), 3 vá TRÍCH
THỪA (bỏ); 1 vá thêm token bracket ([108] — P4). Cơ sở: bảng trích của CHÍNH bài gốc.

| # | mục | trước | sau | lý do (bài gốc tự trích) |
|---|---|---|---|---|
| P1 | §7.3 future | …narrative documents **[28]**, and tailored deployments | …**[18, 28]**, | b6 §Future: "reducing the computational overhead… more efficient data structures and query optimization [8]→[18]" — clause cheaper-structures/defer thiếu nguồn; [7]→[28] chỉ neo temporal-causal |
| P2 | §7.4 when-how | …during reasoning **[12, 3]**. | …**[12, 3, 37]**. | b3 dòng 428: "fundamental differences in when and how retrieval operations are performed [2,4]→[3],[37]" — [37] thiếu cho claim when-and-how |
| P3 | §7.4 Ahead | …precedent alignment in law **[12, 3, 37]**. | …**[12, 37]**. | b3 §Future chỉ trích [1,4]→[12],[37] (finer-models + hybrid + domain-checks); [2]→[3] chỉ neo knowledge-density/crude-threshold — đã neo riêng 2 câu "honest edges" [3] |
| P4 | §7.7 education | …sizing retrieval depth to the student**;** | …to the student **[108]**; | b11: "adjusting retrieval depth based on a student's demonstrated knowledge level… [7]→[108]" — clause education thiếu nguồn trong chuỗi liệt kê |
| P5 | §7.9 adaptation | …regardless of complexity **[65, 14]**; | …**[65]**; | b4: "agentic approaches allow for dynamic adaptation of retrieval strategies… [10]→[65]" — [8]→[14] chỉ neo iterative-refinement + individual-optimization (2 clause khác cùng câu), không neo adaptation |
| P6 | §7.10 navigation | …what the system knows **[24]**. | …**[24, 12]**. | b1: "Efficient navigation through this cycle determines the quality and speed of knowledge acquisition… [2]→[12]" — [3]→[24] chỉ neo cycle-định nghĩa, claim navigation thiếu nguồn |
| P7 | §7.10 gap-narrows | …implementation narrows **[16]**. | …**[16, 21, 12]**. | b1: "strategic implementation of sparse reading and knowledge-guided retrieval can substantially narrow this performance gap… [1,2]→[21],[12]" — [5]→[16] chỉ neo frameworks-score-lower, clause narrows thiếu 2 nguồn |
| P8 | §7.10 road-ahead | …their own outcomes **[21, 12, 24]**. | …**[21, 12]**. | b1 §Future trích [1,2]→[21],[12] cho hybrid + 4 hướng; [3]→[24] chỉ neo limitations (đã neo riêng câu "What remains hard" [24]) |

Không vá: A3–A12 (12 điểm chấp nhận có ghi chú — xem phần A); các câu đã khớp nguồn; 2 điểm map
khóa đợt 2 ([75,13] §7.3 margins · tutoring [97] §7.1); MegaRAG [84] + GPTCache [142] + b10[4]→[18]
content-map (đã chốt key-map đợt 2/3 — verify probe PASS lại ở nhóm 2).

**Kiểm tác động chú giải appendix: KHÔNG cần đồng bộ.** Cả 8 vá chỉ đụng nguồn tái dùng [1]–[125]
([3], [12], [14], [18], [21], [24], [37], [65], [108]) — 0 bracket [126]–[143] bị đổi (verify:
51 lượt nguồn mới ±0, lượt từng nguồn khớp key-map ±0); 18 chú giải khối ch7 đều mô tả mảng nguồn
mới không dính tới 8 chỗ vá (đọc đối chiếu c7-r2-appendix-block.md từng chú giải — không chú giải
nào mô tả mảng when-how/Ahead/adaptation/education/navigation/narrows/road-ahead của các nguồn bị
thêm/bỏ). Đối chứng P20 ch6 KHÔNG áp dụng → appendix nguyên vẹn (verify nhóm 9: BYTE-IDENTICAL với
appendix-6chuong + khối ch7).

**Hậu quả có chủ đích:** delta lượt = {3:−1 · 12:+2 · 14:−1 · 18:+1 · 21:+1 · 24:−1 · 37:+1 ·
108:+1} (P2 thêm [37] vào bracket đã có [12]; P5 bỏ [14] giữ [65]) — net +3 lượt. Numbering [126]–
[143] khoá từ đợt 3 (map MỘT lần — cấm renumber); first-appearance [126]→[143] tăng dần KHÔNG lệch
(vá chỉ nằm §7.3–§7.10, sau mọi first-appearance §7.1/§7.2). Guard idempotent: patch lần 2 thoát
'DÃ VÁ', byte không đổi. Backup `c7-r3-backups/body-before-patch.md` (6.421 từ) — diff backup↔body
đúng 7 dòng đổi = 8 vá (P7+P8 chung dòng §7.10, dòng 113).

## F. GHI WORKLIST / CỤM MỞ RỘNG

Card-check vòng 1: **131/131 ô F có baseline → KHÔNG có ô nào thiếu/mỏng** → không cần bổ sung
worklist cụm 1–6. Các mảng "mỏng chờ giãn" đã có sẵn trong 衜 dự trữ 6 cụm của worklist đợt 1
(tutoring multi-LLM orchestration b2[11] · IoT compliance workflow b2[5] · Incentivizing-Self-
Learning b5[3] · Time-Varying-Graph b3[8] · Hierarchical-Agentic b3[9] · RAP world-model b8[2] ·
b7 ethics/fairness + mKG · b9[4] embodied grounding + b9[6] evidence-governed · SG2 chi tiết b4[9] ·
b1[5] evaluation taxonomy + b1[6] + b1[7] · multimodal caching b10[3] + b12[9] + community
complexity b11[10] + b12[5] — dùng khi cổng sàn đợt 11/11b cần). Ghi sổ kỹ thuật: (1) 3 needle
numcheck phải theo dạng viết body ("K=1, 3, 5, and 10" · "40 to 60 percent" feed dạng số ·
"0.7-0.8" feed "between 0.7 and 0.8") — đã sửa trong c7-r3-numcheck.mjs như tiền lệ ch6; (2)
"ch6" trong tư liệu nội bộ = chương Self-Reflection order 5 (20.443 từ chốt) — không nhầm với
order 6 = chương đang viết; probe byte-stability ch6 dùng patch-probe c6-đợt-4 ("at savings of up
to 60% of the tokens"); (3) counter từ phân biệt match(/\S+/g) (bracket mở rộng +1 token mỗi nguồn
thêm — cộng +3) vs trim/split (khác 0 khi bracket chứa dấu phẩy-tách-từ) — 6.424 khớp cả hai.

## G. KẾT LUẬN ĐỢT 4

- 235 điểm đối chiếu claim toàn 12 bài + chốt + 35 probe số card + 154 probe ô/khối: **0 số bịa,
  0 claim xuyên tạc nguồn, 8 lượt trích sai vị trí/thiếu nguồn đã vá (P1–P8), 0 đồng bộ appendix
  (đã kiểm tác động — không chú giải nào mô tả mảng bị vá), 0 đụng đánh số** (refs nguyên vẹn
  143 mục — không thêm/xóa/sửa số nào).
- Body sau vá: **6.424 từ** (+3 bracket-token: P1/P2/P4/P7 mở rộng bracket + P3/P5/P8 thu hẹp —
  trong băng đợt 4 +0–300 và băng verify 5.500–6.800); trích **333 → 336 lượt / 53 nguồn**
  (18 nhóm bracket mở rộng + 1 bracket mới [108], 0 nguồn mới; lượt nguồn mới [126]–[143] giữ
  nguyên 51).
- Verify đợt 4 (c7-r3-verify.mjs): **146 PASS / 0 FAIL** — cấu trúc 13 mục · trích + delta vá +
  first-appearance + 9 điểm map đặc biệt + GPTCache content-map + 3 nguồn 2-bài-1-số · 8
  patch-probes · card-check vòng 1 (154 ô/khối, 131 F chuẩn) · numcheck 28 số chốt + số kép +
  chống lặp ch3/ch6/ch2-STAR-RAG · 32 name-drop cấm 0 nhắc + 3 ngoại lệ đúng chỗ · ownership 3
  điểm (0 shingle cả 2 cặp + cost không lấn + token-level đúng 1 + ReSearch 0) · transition 2 đầu
  (verify trực tiếp DB ch0/ch6) · toàn sách (refs + appendix BYTE-IDENTICAL cấu trúc đợt 3, 7
  chương 7.184/6.357/11.321/12.346/21.020/20.443/6.424, preface 929, 0 trích treo toàn sách) ·
  byte-identical ch0–ch5 + ch6 patch-probes · idempotent patch lần 2.
- Card-check vòng 1: 131/131 baseline; 0 ô thiếu/mỏng mới → không đụng worklist cụm.
- Ownership 3 điểm: 0 mảng viết 2 lần (0 shingle 10-từ cả §7.4↔§7.5 lẫn 2 mảng b10/b12 §7.11);
  2 con 40-60% + 2 dải 0.7-x đúng nguồn riêng; cost 2 cặp FLARE không lấn mục; transition 2 đầu
  chương khớp lời hứa ch0 §1.8 + ch6 §6.10 (verify trực tiếp DB nguyên văn).
- Chuẩn bị đợt 5: mở rộng cụm 1 Routing §7.1 (b2) + §7.2 (b5) + §7.3 (b6) — core cụm 4.602, đích
  +3.000–3.400 (band trần 3.500/đợt khuôn ch5/ch6; 20 khối worklist A1.1–A1.9 + B1.1–B1.5 +
  B2.1–B2.6, đích từng mục 1.800–1.900/1.100–1.200/1.400–1.500 từ bảng 2.3; 衜 dự trữ cụm 1 giữ
  cho đợt 11b).
