# ĐỢT 1 — WORKLIST CHÈN CHI TIẾT CHƯƠNG 6 (c6-r0-worklist.md · 17/12/2026)

Input của đợt 2 (skeleton 10 mục) + đợt 5–10 (6 cụm mở rộng) + đợt 11b (dự trữ 衜).
Khuôn: c5-r0-worklist.md, nâng cấp theo kế hoạch c6-rounds-plan.md (khoán 18.000–21.000):
**mỗi khối gắn đích từ** — tổng khớp bảng 2.3 kế hoạch (đích 10 mục 19.450–21.350 từ).

Ký hiệu: b{#}[n] = trích nguồn bài gốc số n (đợt 3 map [109]+; MỚI = nguồn chưa có trong
References; "→[x]" = tái dùng số sách đã có — bảng đầy đủ trong cards-internal.md phần ch6).
ƯU: C = nội dung đặc thù (cơ chế/đối chứng) · V = con số · T = bảng/trace.
Quy tắc chốt đợt 1 (cards-internal.md phần ch6): Self-RAG/CoVe/FLARE/DRAGIN/Search-o1/
GPTCache/Adaptive-RAG/Self-Route = N 0 bằng chứng ("CoVe"=16 đếm thô là dương tính giả
"coverage") — KHÔNG vào body; name-drop 0-name cấm (PseudoAct/ToR-RAG/mmRAG/KA-RAG…);
STAR-RAG 28% cấm (ch2 sở hữu) — CRAG "−28% hallucination" [18] luôn kèm "hallucination
rates"; 40–60% kép (b2[9] §6.3 · b9[7] §6.4) mỗi mục 1 lần; rerank card chính ch2 (§6.7
không công thức RRF); HyDE nối ch1 không diễn lại; SkinMind [65] tối đa 1–2 câu/điểm;
**TRIO b7[2] = [14] TÁI DÙNG** (verify đợt 1 bắt — không phải nguồn mới).
**OWNERSHIP cặp b2+b9** (mục 2.5 kế hoạch): bản đồ 3 lỗi + cơ chế/chi phí theo LỚP →
§6.3 SỞ HỮU (nuôi b2) · trình tự tối ưu + chi phí theo THỨ TỰ + domain + emerging →
§6.4 SỞ HỮU (nuôi b9); mảng trùng trỏ chéo, KHÔNG diễn lại (đợt 4 rà, đợt 11 shingle).

---

## 0. BẢNG PHÂN BỔ ĐÍCH (khớp c6-rounds-plan.md bảng 2.3)

| mục | bài nuôi | skeleton đợt 2 | đích cuối | đợt mở rộng | băng đợt |
|---|---|---|---|---|---|
| §6.1 | b1 | 750–830 | 3.400–3.600 | đợt 5 | +2.700–3.000 (cả cụm A) |
| §6.2 | b5 | 520–580 | 1.550–1.750 | đợt 6 | +1.650–2.050 (cả cụm B) |
| §6.5 | b6 | 340–380 | 1.150–1.350 | đợt 6 | (B = §6.2+§6.5) |
| §6.3 | b2 | 660–740 | 2.700–2.900 | đợt 7 | +2.950–3.400 (cả cụm C) |
| §6.4 | b9 | 440–500 | 1.450–1.650 | đợt 7 | (C = §6.3+§6.4, viết chung 1 phiên) |
| §6.6 | b7 | 650–720 | 3.000–3.200 | đợt 8 | +2.300–2.550 (cụm D) |
| §6.7 | b8 | 530–590 | 2.200–2.400 | đợt 9 | +2.300–2.700 (cụm E) |
| §6.8 | b4 | 330–370 | 1.250–1.400 | đợt 9 | (E = §6.7+§6.8) |
| §6.9 | b3 | 500–560 | 2.250–2.450 | đợt 10 | +1.750–2.150 (cụm F) |
| §6.10 | chốt | 400–450 | 500–650 | đợt 10 | (F = §6.9+§6.10) |
| | | **5.120–5.720** | **19.450–21.350** | | **+13.650–15.920** |

Yêu cầu skeleton đợt 2: **105 ô F của 9 hệ card mỗi ô ≥1 câu đúng mức nguồn** (cards-internal
ch6) + phụ hệ tầng đoạn đạt mức câu + 10 mục liền mạch + mở chương nối lời hứa §5.12 ch5
("mirror self-reflection Chapter 1 promised") + Appendix ch6 dựng chú giải nguồn mới (đánh
số tạm {{ch6-n}}). KHÔNG chạm [109]+.

---

## 1. CỤM A — ĐỢT 5: §6.1 (b1) — trục lớn nhất chương

### §6.1 Reflection Tokens: Thinking in the Latent Space — đích 3.400–3.600 (mục dài nhất chương)
| ### khối (heading b1) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| A1.1 The rise of reflection tokens | internal self-critique trong generation; explicit→implicit paradigm; hybrid decision model (khi reason nội bộ vs khi trả lời ngoài); **zero-or-T**: single decision point, khác adaptive-reasoning-chỉ-rút-ngắn; experience-handoff RL làm phản ánh khả thi | b1[1] MỚI · b1[2] MỚI · b1[4]→[49] · b1[7] MỚI | 420–450 | C |
| A1.2 Replacing external verification | internal consistency checks bắt được logical/math/formatting errors; KHÔNG thay được factual accuracy (up-to-date + specialized knowledge) — bounded by training distribution; high-stakes medical/legal/financial vẫn cần external; hybrid path là hướng | b1[1] MỚI · b1[8]→[1] · b1[5] MỚI | 420–450 | C |
| A1.3 The training cost bill | specialized datasets (reasoning processes + error correction); multi-objective (reasoning + self-evaluation đồng thời); experience-handoff giảm chi phí; curriculum learning; distill từ model lớn; continuous learning khi domain tiến hoá; ROI dài hạn | b1[7] MỚI · b1[2] MỚI · b1[14] MỚI · b1[1] MỚI | 420–450 | C |
| A1.4 Auditability challenges | reasoning trong latent space không để lại record; **không phân biệt được correction vs abandonment of correct answers**; evaluation protocols thiếu; think-out-loud phá đúng mục tiêu token-optimization; specialized eval datasets + controlled two-pass audit; high-stakes cần traceability; tension efficiency↔transparency | b1[3] MỚI · b1[5] MỚI | 420–450 | C |
| A1.5 Uncertainty quantification | uncertainty guidance quyết định khi nào reason nội bộ vs verify ngoài; **token-level entropy + semantic confidence**; phân phối outputs (probabilistic UQ); task-specific metrics; nhạy với accuracy của self-assessment (misjudge → lãng phí hoặc lọt lỗi) | b1[2] MỚI | 410–450 | C |
| A1.6 The prestige bias | overvalue reasoning pathways "authority-sounding" thay vì đúng; bỏ đáp án đúng khi confidence metrics lệch; mất cơ chế disagreement của multi-agent; controlled experiments cho thấy abandonment nhất quán; huấn luyện ưa simple-correct; hệ quả: reliability của self-reflection bị compromise | b1[3] MỚI | 410–450 | C |
| A1.7 Efficiency gains and token optimization | giảm redundant reasoning; long-horizon pronounced; **sparse reading + reflection → 60% token savings**; real-time + mobile; ĐỔI CHIẾU: simple tasks overhead có thể tăng consumption; implementation complexity bù lại gains; lightweight selectively-activated | b1[4]→[49] · b1[11]→[21] · b1[7] MỚI | 410–450 | V |
| A1.8 Future trajectories | hybrid reflection + selective external verification; governed continual self-training (G-CAST); KG integration middle ground; specialized eval datasets; multi-mechanism hybrids (single model đạt lợi ích multi-agent); cognitive-bias research; UQ efficient; domain-specific; standardized protocols | b1[1,8] MỚI,[1] · b1[14] MỚI · b1[8,9]→[1],[42] · b1[3] MỚI · b1[2] MỚI · b1[5] MỚI | 420–450 | C |

Cụm A band: +2.700–3.000 · 衜 dự trữ: b1[2] probabilistic UQ chi tiết (60–80) · b1[3] two-pass audit protocol chi tiết (60–80) · b1[9]→[42] Historical-Text KG middle-ground chi tiết (60–80).

---

## 2. CỤM B — ĐỢT 6: §6.2 (b5) + §6.5 (b6) — cặp vòng lặp sửa lỗi

### §6.2 Corrective RAG: Detect, Rewrite, Verify — đích 1.550–1.750
| ### khối (heading b5) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| B1.1 The retrieval challenge | ambiguous queries + outdated KB → factual inaccuracies; **trace melanoma: 2019 guideline sót 2023 FDA approvals (+40% survival)** — knowledge currency problem; telecom standards đổi liên tục; hệ hiện tại thiếu cơ chế nhận diện failure, trình bày sai với confidence cao | b5[5]→[13] · b5[7]→[40] · b5[9] MỚI · b5[1]→[13] | 230–260 | T |
| B1.2 Architecture and query rewriting | 4 components (Initial Retrieval · **ConfidenceEvaluator T5-large** · Query Rewriter · Verification); **CÔNG THỨC fenced: Final Confidence = w₁×Semantic Relevance + w₂×Factual Consistency + w₃×Completeness + w₄×Recency (Σw=1)**; ngưỡng domain: medical 0.85 / general 0.7; rewriting: NER → **Expansion / Restructuring / Specialization / Temporal Anchoring**; ví dụ 5G→3GPP 2026; evaluator tuning quyết định (poorly tuned → rewrites thừa) | b5[2]→[11] · b5[3]→[6] · b5[9] MỚI | 300–330 | V/T |
| B1.3 Web integration for verification | hybrid knowledge (KB sâu + web mới); 4-step verification (Source Evaluation → Extraction → Conflict Resolution → KB Update); ví dụ legal government databases + medical drug databases; web = fallback KHÔNG phải primary; **conflict hierarchy: regulatory > peer-reviewed > consensus > transparency-khi-không-chắc** | b5[4]→[15] · b5[8] MỚI(Bridging) · b5[1]→[13] | 250–280 | C |
| B1.4 Performance and costs | **+34% factual accuracy · −28% hallucination rates · +41% faster complex queries · +56% time-sensitive**; bill: **2.3× processing · 1.8× memory · 3.2× API calls**; accuracy theo loại: 85–95% fact-based / 70–85% complex / 50–75% ambiguous; domains: medical 92/76 · legal 88/65 · technical 85; ngưỡng: 0.9+ → **78% rewrites thừa** · 0.7–0.8 cân · 0.6− lọt | b5[6]→[18] · b5[9] MỚI · b5[2]→[11] | 280–310 | V |
| B1.5 Implementation challenges | overhead mỗi failure trigger; threshold tuning 2 chiều (nhạy → phí /tĩnh → lọt); phụ thuộc chất lượng KG + web search; information overload khi nhiều nguồn conflict; real-time updates · proprietary · multimodal text-only · ethical biases | b5[6]→[18] · b5[9] MỚI · b5[8] MỚI · b5[4]→[15] | 230–260 | C |
| B1.6 Applications and future | healthcare protocols mới giữ depth chuyên khoa; legal regulations hiện hành; telecom standards; future: multimodal (radiology images); adaptive thresholds theo domain/query; cross-domain transfer · interactive verification · personalized thresholds · edge computing | b5[7]→[40] · b5[8] MỚI · b5[9] MỚI · b5[4]→[15] | 230–260 | C |

### §6.5 Speculative RAG: Draft Cheap, Verify Dear — đích 1.150–1.350
| ### khối (heading b6) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| B2.1 The economic logic | small models draft tiết kiệm token; không phải phần nào của response cũng cần sophistication ngang nhau; **parallel processing retrieval trong lúc draft** (khác sequential truyền thống); knowledge-intensive: narrow search space trước khi verify đắt | b6[9] MỚI(police) · b6[1]→[75] | 190–220 | C |
| B2.2 Cost-reduction mechanisms | fewer params/ops per token; **order of magnitude** computational reduction giữ chất lượng; filtering: chỉ phần uncertain/critical mới qua model lớn; KG structured evidence giảm cần-hallucination → giảm overhead sửa; task-appropriate capacity từng stage | b6[9] MỚI · b6[3]→[37] | 190–220 | V |
| B2.3 The iterative cycle | linear pipeline lỗi: error propagation + incomplete integration; iterative: generate trung gian → query chính xác hơn → retrieve lại; **multi-hop reasoning qua successive iterations**; multi-document integration | b6[1]→[75] | 190–220 | C |
| B2.4 The stopping point | **marginal information gain < cost = diminishing returns threshold**; convergence metrics (similarity giữa iterations · confidence stability · response stability); KG topology dự đoán traversal weakly-relevant; cost vs completeness theo yêu cầu task (high-stakes nhiều vòng / time-sensitive ít vòng) | b6[1]→[75] · b6[4]→[6] | 200–230 | C |
| B2.5 Controversies | overhead quản lý cycle + coordination có thể negate lợi ích (simple queries); alternative: structure-aware single-step capture multi-hop luôn; verify bằng cùng model lớn vs phân bố specialized models; domain variability | b6[10]→[1] · b6[4]→[6] · b6[7]→[8] | 180–210 | C |
| B2.6 Future | adaptive stopping criteria động theo query complexity + resources; enterprise KG tích hợp hạ tầng sẵn; police equipment design (domain thực dụng); kiến trúc model tiến hoá → speculative tinh hơn | b6[1]→[75] · b6[7]→[8] · b6[9] MỚI · b6[10]→[1] | 180–210 | C |

Cụm B band: +1.650–2.050 · 衜 dự trữ: b5[9] MỚI telecom domain chi tiết (50–70) · b6[9] MỚI police-equipment workflow (60–80) · b5[7]→[40] educational QA KA-RAG mảng applications (50–70, trích thuần).

---

## 3. CỤM C — ĐỢT 7: §6.3 (b2) + §6.4 (b9) — cặp taxonomy, VIẾT CHUNG 1 PHIÊN

### §6.3 The Error Map: Three Failure Types and What Each Layer Costs — đích 2.700–2.900
**SỞ HỮU: bản đồ 3 loại lỗi + cơ chế từng LỚP thuốc + chi phí theo LỚP + KG-integration layer.** §6.4 chỉ được trỏ chéo, không diễn lại.
| ### khối (heading b2) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| C1.1 Source deficiency errors | genuinely-absent vs poorly-indexed (phân biệt là việc đầu); grader blocking = gatekeeper chặn unanswerable sớm; rewriting chỉ thắng khi semantic mismatch (AI-2024 vs "AI developments" ví dụ), KHÔNG tạo được info; web search comprehensive nhất nhưng **3–5× response times**; **chi phí layer: grader +5–10% · rewriting +20–30% · web +200–500%** | b2[1]→[38] · b2[3]→[4] · b2[9]→[21] | 370–400 | V |
| C1.2 Query misalignment errors | semantic/phrasing/conceptual gaps; rewriting **+15–25% accuracy** khi misalign; KG-enhanced rewriting (traverse synonym/related concepts — recession→downturn); grader blocking SÓT: **misclassify 30% misaligned là unanswerable**; temporal dimension (2008 recession query); KB structure xấu → **tới 40% retrieval attempts** bị ảnh hưởng | b2[4]→[12] · b2[3]→[4] · b2[7]→[37] · b2[5]→[28] | 370–410 | V |
| C1.3 Knowledge base absence errors | genuine gaps (static KB, domain tiến nhanh); **web giải 70–85%** cases; rewriting chỉ **10–15%**; hybrid KG+web: KG filter/structure info ngoài; adaptive switching thresholds **+20–30%** cost-effectiveness vs fixed; specialized domains legal/medical gaps liên tục | b2[6] MỚI(Bridging) · b2[8]→[18] | 370–410 | V |
| C1.4 Cost analysis of sequences | cost hierarchy grader < rewriting < web; **grader-first: −40–60% cost (source deficiency)**; **rewrite-first: −25–35% (misalignment)**; **web-first: −50–70% (KB absence)**; high-volume: **10.000 queries/ngày → 2–4 GPU-hours**; memory: **+1–2% / +10–15% / +30–50%** | b2[9]→[21] · b2[4]→[12] · b2[6] MỚI · b2[3]→[4] | 360–400 | V |
| C1.5 The knowledge graph layer | KG enhance cả 3 layers; **phân deficiency-vs-absence 80–90% (vector chỉ 60–70%)**; rewriting theo relationship traversal; KG filter web results + integration; temporal KG cho time-sensitive (healthcare/finance/law); granularity: vừa (general + specific) cân bằng tốt nhất | b2[3]→[4] · b2[4]→[12] · b2[6] MỚI · b2[5]→[28] | 360–400 | C |
| C1.6 Controversies | KG vs vector search debate (interpretability vs flexibility/overhead); rewriting overhead không nhất quán improve; threshold switching chưa có best universal; **metrics hiện tại không đo cost-effectiveness của sequences**; multi-strategy complexity vs single-strategy đơn giản dễ bảo trì | b2[7]→[37] · b2[8]→[18] · b2[1]→[38] | 300–330 | C |
| C1.7 Future directions | adaptive systems chọn sequence động **+30–50%**; temporal+causal KG cho narrative/time-sensitive; **parallel strategies −20–40% response times**; domain-specific frameworks (legal/healthcare/industrial ontologies); error-type detection chính xác hơn; XAI minh bạch hoá chọn strategy | b2[5]→[28] · b2[7]→[37] · b2[6] MỚI · b2[1]→[38] | 300–330 | C |
| C1.8 Chốt mục (b2 Conclusion) | tổng: sequence theo error type; KG nâng cả 3; cost hierarchy; adaptive là hướng | tổng hợp b2 (không trích mới) | 180–210 | C |

### §6.4 The Optimal Sequence: Ordering the Interventions — đích 1.450–1.650
**SỞ HỮU: trình tự tối ưu + chi phí theo THỨ TỰ + biến thể domain + emerging adaptive frameworks.** Bản đồ 3 lỗi: trỏ chéo §6.3.
| ### khối (heading b9) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| C2.1 Why order matters | 3 failure types cần interventions khác nhau (trỏ chéo §6.3 map — KHÔNG diễn lại); efficiency phụ thuộc accuracy requirements từng domain (healthcare gần-perfect vs customer-service ưu tiên speed); systems hiện tại static fallback không adaptive | b9[1,2]→[12],[18] | 170–190 | C |
| C2.2 Grader blocking as first defense | confidence thresholds chặn unreliable sources trước khi tốn compute; **early rejection giảm downstream processing costs 40–60% trong complex reasoning** (claim b9[7] — KHÁC b2[9] §6.3, mỗi mục 1 lần); balance strictness: quá nghiêng → false positives, quá lỏng → lọt | b9[1]→[12] · b9[7]→[85] | 170–190 | V |
| C2.3 Query rewriting efficiency | hoạt động TRONG framework sẵn (không overhead web search); **giảm retrieval errors 35–50% cross-lingual/specialized**; giữ context hội thoại thay vì multi-round | b9[6]→[82] · b9[10] MỚI(Bridging) · b9[2]→[18] | 170–190 | V |
| C2.4 When web search is necessary | đắt nhất nhưng unavoidable (emerging topics · highly specialized · time-sensitive); **2–3× internal retrieval**; cần multi-stage filtering + source verification để web không tràn unreliable info | b9[4]→[21] · b9[14] MỚI(FINCOSMOS) | 160–180 | C |
| C2.5 Comparative cost across types | **grader: operational costs 30–50% thấp hơn** alternatives; **rewriting: 25–40% savings** vs multi-round/hybrid; **web justified khi gaps >20–30% queries** (ngưỡng kinh tế cross-over) | b9[2]→[18] · b9[2,10]→[18],MỚI · b9[11]→[41] | 160–180 | V |
| C2.6 Domain variations | healthcare → grader blocking ưu tiên; legal → rewriting xử lý terminology; **power systems + traditional medicine: stringent grader protocols** (sai là hậu quả thực); finance open-world → web search vai trò lớn (real-time data) | b9[7,10]→[85],MỚI · b9[7,11]→[85],[41] · b9[14] MỚI | 170–190 | C |
| C2.7 Emerging adaptive frameworks | modular RAG frameworks chọn intervention theo real-time metrics; KG-enhanced predict cost-effective approach per error type; **ML trên historical intervention performance: +15–20% cost-effectiveness** vs static | b9[3,5]→[8],[37] · b9[3,13]→[8],[28] | 170–190 | V |
| C2.8 Future and implementation | cost-benefit frameworks đa nhân tố (không chỉ compute); standardized metrics + benchmark datasets đa error-type; **temporal reasoning vào intervention selection** (info currency) | b9[4,13]→[21],[28] · b9[2,11]→[18],[41] | 160–180 | C |
| C2.9 Chốt mục (b9 Conclusion) | sequence per error type khép lại; adaptive + KG + ML + temporal là đường phía trước | tổng hợp b9 | 130–150 | C |

Cụm C band: +2.950–3.400 · 衜 dự trữ: b2[5]→[28] temporal-causal narrative chi tiết (80–100) · b9[13]→[28] temporal reasoning expansion (60–80) · b2[6] MỚI legal/medical domain gaps (60–80).

---

## 4. CỤM D — ĐỢT 8: §6.6 (b7) — trục thứ nhì, đợt riêng

### §6.6 Knowing When Not to Answer: Confidence Calibration and Abstention — đích 3.000–3.200
| ### khối (heading b7) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| D1.1 The calibration challenge | 2 failure modes **hallucinations vs omissions** (costs bất đối xứng theo application); binary retrieval treatment bỏ quality/completeness/relevance; confidence KHÔNG unidimensional — 3 chiều (retrieval · alignment query-retrieved · generation-given-retrieved) cần calibration riêng + model interdependencies | b7[2]→[14] · b7[1,2]→[15],MỚI · b7[3]→[12] | 420–460 | C |
| D1.2 Quantification mechanisms | **verbalized confidence**: prompt verbatim "How confident are you in this answer? (0-100%)" — overconfidence, cần few-shot calibration labels; **entropy token**: softmax distribution per step, **Kadavath: entropy token ĐẦU TIÊN sau retrieved passage tương quan đúng/sai** (local signal có thể misleading reasoning phức tạp); **Farquhar semantic entropy**: uncertainty qua nhiều plausible continuations; epistemic vs aleatoric chưa phân được; **normalized scoring frameworks**: map signals về common scale cho threshold decisions | b7[1,5]→[15],[65] · b7[6] MỚI · b7[10] MỚI · b7[4,10]→[3],MỚI | 520–570 | C/V |
| D1.3 Abstention strategies | "I don't know" là năng lực đáng tin cậy; thresholds theo domain (medical CAO để tránh sai · creative THẤP giữ utility); dynamic adjustment theo query characteristics; **decision interfaces cho downstream planners** (robotics: proceed/seek clarification); **representation-invariant assessment** (multimodal: cùng info formats khác → confidence phải giống — hiện fail); communicate WHY abstaining + what info cần | b7[10] MỚI · b7[9] MỚI | 500–550 | C |
| D1.4 Error redistribution | đổi omissions lấy hallucinations giảm khi cost sai cao (medical: abstain dưới **90%** confidence); **KG structured confidence perturbation chống confidence-structure deformation** (điều chỉnh theo consistency với KG); **multi-hop relation probing trong agentic RAG**: test quan hệ giữa retrieved pieces → abstain đúng điểm uncertainty; adaptive balance theo cost structure từng context (creative vs legal) | b7[2,4]→[14],[3] · b7[7] MỚI(Fisher) · b7[5]→[65] | 490–540 | C |
| D1.5 Advances and controversies | TRIO task refinement (debate retrieval-quality vs generation-focus) [14 tái dùng]; **mKG VQA: overhead vs accuracy debate** (text-only có khi comparable); **instantaneous signals vs Fisher geometry** (real-time vs holistic structure); confidence: scalar vs decomposition (accuracy/completeness/relevance) vs distribution; đồng thuận mới: vấn đề là HOW chứ không phải WHETHER | b7[2]→[14] · b7[1]→[15] · b7[6,7] MỚI · b7[4,10]→[3],MỚI | 500–550 | C |
| D1.6 Future directions | **graph probing dermatology (human-inspired)** — cross-check reasoning chain như bác sĩ; **frequency-aware remasking từ diffusion LMs** cho confidence iterative; **scaling laws behavioral foundation models** (confidence discrimination theo scale); confidence interfaces cho autonomous risk-aware; applications: healthcare decision-support · scientific synthesis · legal research | b7[5]→[65] · b7[6] MỚI · b7[8] MỚI · b7[9] MỚI | 480–530 | C |

Cụm D band: +2.300–2.550 · 衜 dự trữ: b7[8] MỚI scaling-laws chi tiết (70–90) · b7[9] MỚI robotics interface chi tiết (60–80) · b7[3]→[12] multi-dimensional confidence model (60–80).

---

## 5. CỤM E — ĐỢT 9: §6.7 (b8) + §6.8 (b4) — phòng ngừa hai tầng

### §6.7 Reranking as a Quality Gate: Keeping Hallucinations Out of the Context — đích 2.200–2.400
**GÓC RIÊNG: reranking như evaluation layer chống ảo giác. Card chính rerank giữ ch2 — KHÔNG công thức RRF, KHÔNG bảng so sánh reranker. HyDE nối ch1 không diễn lại.**
| ### khối (heading b8) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| E1.1 The poisoned pool | nối ch1: hypothetical-document strategy tăng recall terminology-gap NHƯNG tài liệu sinh ra mang chính hallucination của model (đúng format, sai fact); hybrid search (vector + keyword + KG) đa dạng → phức tạp trust; không rerank = factual doc và hallucinated doc đồng trọng vì cùng score cao trên metrics khác nhau | b8[1]→[8] · b8[2]→[37] | 350–390 | C |
| E1.2 Why retrieval scores are not enough | training statistical patterns → knowledge gaps sinh plausible-sounding wrong info; RAG grounding nhưng pool có synthetic docs = tự nuôi ảo giác; vấn đề chuyển từ retrieving sang **evaluating quality/reliability** | b8[1]→[8] | 320–360 | C |
| E1.3 Source quality assessment | đa chiều: **recency · source authority · factual consistency · relevance**; phân biệt factual vs plausible-incorrect trong synthetic docs (mix đúng+sai); **KG check: "Paris is the capital of Germany" bị phạt ranking**; score assignment kết hợp + balance; credibility: reputation/expertise/verifiability | b8[3]→[12] · b8[4]→[38] · b8[1]→[8] | 380–420 | C/T |
| E1.4 Mechanisms | **RRF** (2 câu vai trò — công thức giữ ch2) cân bằng methods; **KG-enhanced** verify consistency với established facts; **LLM-based rerank**: đánh giá coherence/tone NHƯNG bias riêng (favor training-data-like); **cross-verification**: info xuất hiện nhiều nguồn độc lập = credibility cao — quan trọng nhất khi pool có synthetic; criteria khác nhau per source-type | b8[2]→[37] · b8[4]→[38] · b8[1]→[8] | 400–440 | C |
| E1.5 Trade-offs | computational overhead + latency (real-time hạn); **multidimensional → quadratic-or-worse growth** theo số docs; strategies tối ưu per domain/query-type; **pre- vs post-generation reranking debate** (chặn trước bỏ info hữu ích vs sửa sau kém hiệu quả); phụ thuộc reference knowledge (KG tốt mới verify được); bias risk penalize novel-valid; selective/approximate reranking là lối thoát | b8[2]→[37] · b8[3]→[12] · b8[4]→[38] | 380–420 | C |
| E1.6 Future | dynamic adaptive theo query complexity + confidence scores; domain KG (legal precedents/jurisdiction · clinical guidelines); efficient algorithms (learning-to-rank dự đoán quality không exhaustive); **combine fact-checking modules + confidence scoring systems** (nối §6.6); synthetic content metadata + generation confidence | b8[3]→[12] · b8[5] MỚI(Bridging) · b8[4]→[38] · b8[1]→[8] | 350–390 | C |

### §6.8 RAFT: Training the Model to Survive Imperfect Retrieval — đích 1.250–1.400
| ### khối (heading b4) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| E2.1 The document-loss problem | retrieval thực thường sót critical docs; **performance drop tới 40% khi key documents missing**; hệ trained trên ideal clean retrieval → mong manh; ví dụ medical RAG sót paper novel treatment | b4[1]→[37] · b4[2]→[17] | 230–260 | V |
| E2.2 The RAFT framework | UC Berkeley; fine-tune CHỦ ĐÍCH kèm distractor docs (mimic imperfect retrieval); **format: (query, oracle documents + distractor documents, reasoning chain)**; distractors irrelevant nhưng overlapping vocabulary/superficial similarity; robustness across domains, đổi lại training complexity + ratio balancing | b4[1]→[37] | 250–280 | C |
| E2.3 Noise-tolerance mechanisms | discriminating relevant/irrelevant; **flexible reasoning pathways không phụ thuộc đủ-docs**; "redundancy" trong knowledge representation (đa nguồn thay vì single doc); attention patterns tập trung consistent-relevant; implicit relationships reconstruct missing info; fact-checking multi-source | b4[1]→[37] | 250–280 | C |
| E2.4 Controversies | **over-cautious** (underutilize retrieved info dù relevant — hụt ở ideal scenarios); domain nuance: medical/legal docs "surface-irrelevant" chứa info sâu — distractor training có thể dismiss nhầm; **ratio debate 30% distractor/70% relevant** (noise quá hinders); labeling cost hạn scale | b4[1]→[37] · b4[2]→[17] | 230–260 | C |
| E2.5 Applications and future | giá trị ở hệ retrieval biết-dưới-par (KB incomplete, retrieval quality dao động); healthcare literature vast evolving; adaptive ratio theo domain; combine multi-hop + KG integration; **self-supervised distractor generation** giảm human effort | b4[2]→[17] · b4[1]→[37] | 230–260 | C |

Cụm E band: +2.300–2.700 · 衜 dự trữ: b8[5] MỚI legal/healthcare KG rerank chi tiết (60–80) · b4[1]→[37] attention-pattern mechanisms mở rộng (60–80) · b8[3]→[12] adaptive reranking strategies (60–80).

---

## 6. CỤM F — ĐỢT 10: §6.9 (b3) + §6.10 (chốt)

### §6.9 TruthfulRAG: When Modalities Disagree — đích 2.250–2.450
| ### khối (heading b3) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| F1.1 The cross-modality conflict problem | text/images/tables/audio về cùng entity có thể mâu thuẫn; current: **majority voting / arbitrary prioritization** không systematic; SkinMind (textual notes vs visual dermatological) + financial (narrative vs tabular vs charts) là nơi hậu quả nặng; **heterogeneous paradigms** (sequential/spatial/relational/temporal) → so sánh trực tiếp non-trivial | b3[2,5]→[15],[18] · b3[2,4]→[15],MỚI(WebArena) · b3[3,10]→[65],MỚI(Auditable) | 430–470 | C |
| F1.2 The conflict resolution mechanism | KG explicit relationships giữa facts/entities/concepts; **graph traversal + constraint checking** (Entity A có/không Property X); **multi-criteria: source credibility · temporal consistency · contextual relevance**; relational understanding (guideline tổng quát vs case cụ thể — hierarchical relationship); **feedback loop cập nhật KG theo resolved outcomes** | b3[1]→[13] · b3[1,8]→[13],[28] · b3[1,6]→[13],[5] | 450–500 | C |
| F1.3 Benefits for multimodal systems | unified KG liên kết modalities (image region ↔ textual description ↔ table value); temporal consistency cho financial (narrative/tabular/charts theo thời điểm); dermatology: asymmetrical-notes vs image → prioritize visual observational; explainability (trace reasoning qua KG); **knowledge discovery cross-modal** (textual conditions correlate image patterns) | b3[1,5]→[13],[18] · b3[8,10]→[28],MỚI · b3[3]→[65] · b3[1,6]→[13],[5] | 440–490 | C |
| F1.4 Implementation challenges | **modal alignment** (schema unify symbolic/spatial/relational/temporal — open problem); computational overhead (real-time medical/financial latency critical); **benchmarks thiếu standardized conflict-resolution metrics**; KG construction đa modal sophistique; **bias propagation** (prioritize text-over-image củng cố diagnostic bias demographic); domain adaptability (criteria weighting per domain) | b3[2,5]→[15],[18] · b3[4,5] MỚI,[18] · b3[4] MỚI(WebArena) · b3[1,10]→[13],MỚI | 450–500 | C |
| F1.5 Future directions | multimodal KG construction (pixel ↔ symbolic tokens); hybrid resolution (semantic analysis cho text-text · visual similarity cho image-image · numerical consistency cho tables); benchmarks có ground-truth conflicts + resolutions; efficient algorithms (approximate reasoning cho latency); domains mới (scientific experimental-data vs models · education · environmental monitoring); domain-adaptive criteria; human-AI collaboration (expert override interfaces) | b3[2,6]→[15],[5] · b3[1,3]→[13],[65] · b3[4,5] MỚI,[18] · b3[1,10]→[13],MỚI | 420–470 | C |

### §6.10 The Rest of the Mirror: Closing the Self-Reflection Loop — đích 500–650 (chốt + transition ch7)
| nội dung bắt buộc | trích | ước từ |
|---|---|---|
| Chốt sổ chương theo giọng "ledger" công thức sách: 9 hệ đã mua gì (tự đánh giá trong latent space · vòng dò-hỏng-sửa · bản đồ lỗi · trình tự · kinh tế draft-verify · biết-không-biết · cổng chất lượng · huấn luyện chịu nhiễu · hoà giải đa modal) và trả bằng gì (training bill đa mục tiêu · audit opacity · prestige bias · overhead vòng lặp · threshold tuning · bias truyền qua resolution) — line audit: lỗi không biến mất mà DI CHUYỂN (hallucination↔omission ↔ overhead ↔ bias) | tổng hợp ch6 (không trích mới) | 250–330 |
| Transition ch7 Routers, Active Retrieval & Agentic RAG: reflection trả lời "có lỗi không" — router trả lời "ai xử lý, khi nào hành động"; nối mầm probing/adaptive-threshold + Speculative stopping point = quyết định routing; hứa từ ch0 §1.8 | tổng hợp + ch0 hứa | 250–320 |

Cụm F band: +1.750–2.150 · 衜 dự trữ: b3[9]→[87] From-RAG-to-Memory liên kết continual (chỉ nếu đối chiếu dùng được — KHÔNG trích treo) · b3[10] MỚI financial KG schema chi tiết (60–80) · b3[6]→[5] fact-checking community structures (50–70).

---

## 7. TỔNG KIỂM TRA ĐÍCH

- Skeleton đợt 2 (5.120–5.720) + 6 cụm (+13.650–15.920) = **18.770–21.640** ≥ sàn 18.000,
  khớp đích thiết kế 19.450–21.350 của kế hoạch (chênh nhỏ do floor skeleton — bảng 2.3 là
  chuẩn đối chiếu cuối; khuôn ch5 cùng cấu trúc chênh 5.290 vs 5.500).
- 衜 dự trữ tổng: ~1.000–1.300 từ đánh dấu " 衜" trong 6 cụm — chỉ giãn khi CỔNG SÀN đợt 11
  đo < 18.000 (đợt 11b), không tiêu trước.
- 51 khối ### map 59 heading gốc 9 bài (b2/b9 có Conclusion gộp vào khối chốt mục C1.8/C2.9;
  b8 Introduction gộp E1.1; b9 Intro gộp C2.1) — mọi heading con bài gốc có khối tương ứng
  khi nguồn hỗ trợ.
- Ownership b2/b9: C1.x toàn bộ chi phí-theo-lớp · C2.x toàn bộ chi phí-theo-thứ-tự —
  0 mảng viết 2 lần; 40–60% mỗi mục 1 lần; đợt 4 rà chéo, đợt 11 shingle nội chương.
- Phụ hệ tầng đoạn + X hàng có vị trí từng câu ở cards-internal ch6 — đợt 2 viết baseline,
  đợt 5–10 giữ mức, đợt 4/8/11 rà lại.
- 17 nguồn MỚI đợi đợt 3 đánh [109]+ MỘT lần theo first-appearance; KHÔNG ghi số tạm vào
  body ngoài {{ch6-n}}; MỚI(Bridging) 4 bài chung 1 số; tái dùng ~31 nguồn theo bảng
  cards-internal (trích thẳng số thật ngay trong body như khuôn ch5 đợt 2; TRIO [14] tái dùng).

*Đợt 1 KHÔNG ghi DB body — sản phẩm: cards-internal.md phần ch6 + file này + dump
c6-r0-bodies/refs/appendices/structure + c6-r0-book-refs. Đợt 2 đọc file này làm input.*
