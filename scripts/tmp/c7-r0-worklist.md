# ĐỢT 1 — WORKLIST CHÈN CHI TIẾT CHƯƠNG 7 (c7-r0-worklist.md · 18/12/2026)

Input của đợt 2 (skeleton 12 mục + intro) + đợt 5–10 (6 cụm mở rộng) + đợt 11b (dự trữ 衜).
Khuôn: c6-r0-worklist.md, nâng cấp theo kế hoạch c7-rounds-plan.md (khoán 22.000–25.000,
sàn cứng 22.000): **mỗi khối gắn đích từ** — tổng khối khớp bảng 2.3 kế hoạch (đích 12 mục
23.050–24.600 + intro ~280).

Ký hiệu: b{#}[n] = trích nguồn bài gốc số n; "→[x]" = tái dùng References sách [1]–[125]
(bảng đầy đủ cards-internal.md phần ch7); MỚI = ứng viên nguồn mới, đợt 3 map [126]+ MỘT lần.
ƯU: C = nội dung đặc thù (cơ chế/đối chứng) · V = con số · T = bảng/trace/ví dụ.
Quy tắc chốt đợt 1 (cards-internal.md phần ch7): **OWNERSHIP 3 điểm** (cặp FLARE b3/b7 —
card chính §7.4 vs góc so sánh + token-level §7.5; cặp caching b10/b12 hợp nhất §7.11 — b10
định lượng / b12 matching + precision + implementation; ReSearch/mảng deep research card chính
§7.10, các chỗ khác tham chiếu ngắn — tên hệ "ReSearch" 0 bằng chứng, không name-drop);
STAR-RAG 28%/22% ch2 sở hữu — ch7 không dùng; "40-60%" 7 claim toàn sách mỗi mục đúng 1 lần
kèm trích riêng (ch6 giữ 2 claim của ch6); "20-30%" 3 claim ch7 mỗi mục 1 lần; b2 2 con "35%"
(enterprise [4] vs IoT [5]) mỗi cái 1 lần; rerank chỉ tên bước quy trình ở §7.6 (card chính
ch2); subgraph §7.9 không lặp ch5 §5.8; PseudoAct/GPTCache/ToR-RAG 0 name-drop.

---

## 0. BẢNG PHÂN BỔ ĐÍCH (khớp c7-rounds-plan.md bảng 2.3 — chuẩn đối chiếu cuối)

| mục | bài nuôi | skeleton đợt 2 | đích cuối (bảng 2.3) | đợt mở rộng | băng đợt (kế hoạch §1) |
|---|---|---|---|---|---|
| §7.1 | b2 | 400–450 | 1.800–1.900 | đợt 5 | +3.000–3.400 (cả cụm 1) |
| §7.2 | b5 | 250–280 | 1.100–1.200 | đợt 5 | (cụm 1 = §7.1+§7.2+§7.3) |
| §7.3 | b6 | 310–350 | 1.400–1.500 | đợt 5 | (cụm 1) |
| §7.4 | b3 | 490–540 | 2.200–2.350 | đợt 6 | +3.000–3.400 (cả cụm 2) |
| §7.6 | b8 | 420–470 | 1.900–2.000 | đợt 6 | (cụm 2 = §7.4+§7.6) |
| §7.5 | b7 | 690–760 | 3.100–3.300 | đợt 7 | +2.500–2.800 (cụm 3 — bài lớn nhất) |
| §7.8 | b9 | 440–490 | 2.000–2.100 | đợt 8 | +2.500–2.900 (cả cụm 4) |
| §7.9 | b4 | 320–350 | 1.450–1.550 | đợt 8 | (cụm 4 = §7.8+§7.9) |
| §7.10 | b1 | 680–750 | 3.050–3.250 | đợt 9 | +2.500–2.800 (cụm 5 — bài trục) |
| §7.7 | b11 | 400–440 | 1.800–1.900 | đợt 10 | +3.100–3.500 (cả cụm 6) |
| §7.11 | b10+b12 | 600–670 | 2.700–2.900 | đợt 10 | (cụm 6 = §7.7+§7.11+§7.12) |
| §7.12 | chốt | 220–250 | 550–650 | đợt 10 | (cụm 6) |
| intro | — | 260–290 | ~280 | (đợt 2) | — |
| | | **5.480–6.090** | **23.050–24.600** (+intro ~280) | | **+16.600–19.200** |

**6 cụm mở rộng đợt 5–10 (core cộng = đúng 24.364 — không bài bị xẻ giữa):**

| cụm | đợt | mục | bài | core |
|---|---|---|---|---|
| 1 Routing | 5 | §7.1+§7.2+§7.3 | b2+b5+b6 | 1.895+1.210+1.497 = **4.602** |
| 2 mid-chain | 6 | §7.4+§7.6 | b3+b8 | 2.391+2.027 = **4.418** |
| 3 DRAGIN | 7 | §7.5 | b7 | **3.403** (bài lớn nhất chương, đợt riêng) |
| 4 agentic decomposition | 8 | §7.8+§7.9 | b9+b4 | 2.150+1.557 = **3.707** |
| 5 deep research | 9 | §7.10 | b1 | **3.330** (bài trục, đợt riêng) |
| 6 efficiency | 10 | §7.7+§7.11+§7.12 | b11+b10+b12 | 1.900+1.650+1.354 = **4.904** |
| | | | TỔNG | **24.364** ✓ |

Yêu cầu skeleton đợt 2: **131 ô F của 11 hệ card mỗi ô ≥1 câu đúng mức nguồn** (cards-internal
ch7) + 7 phụ hệ tầng đoạn đạt mức câu/đoạn cơ chế + 12 mục liền mạch + intro ~280 từ đón đúng
3 mầm hẹn (ch0 §1.8 "routers, active retrieval, agentic control" · ch6 §6.10 handoff "from
correcting retrieval to deciding retrieval" · ch6 §6.5 "how much retrieval to attempt before
any loop starts is a routing question — Chapter 7's question") + Appendix ch7 dựng chú giải
nguồn mới đánh tạm {{ch7-n}}. KHÔNG chạm [126]+ (đợt 3 mới chốt); tái dùng [1]–[125] giữ số
thật ngay trong body (khuôn ch5/ch6 đợt 2). English toàn văn · 0 ký tự Việt/CJK · 0 heading ###.

---

## 1. CỤM 1 — ĐỢT 5: §7.1 (b2) + §7.2 (b5) + §7.3 (b6) — trục "route theo câu hỏi / chi phí / cấu trúc"

### §7.1 Question-Complexity Routing — đích 1.800–1.900 (9 khối = 9 heading gốc b2)
| ### khối (heading b2) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| A1.1 Routing challenges (Introduction) | full pipeline chi phí bất kể complexity; 3 mức no-retrieval/single-hop/multi-hop là lối phân bổ tài nguyên; dilemma: overhead-full-pipeline hoặc accuracy-degradation; without intelligent routing tổ chức mất tiền hoặc mất chất | b2[1,6]→[14],[3] · b2[1,13]→[14],MỚI · b2[1,10]→[14],[22] | 200–210 | C |
| A1.2 Computational savings | TRIO task refinement + individual optimization chỉ retrieve khi cần; **no-retrieval giảm latency 40-60%** vs full pipeline; **single-hop vẫn đạt 20-30%**; enterprise KG **up to 35%** giữ accuracy; mmRAG modular evaluation lộ gains | b2[1]→[14] · b2[4]→[8] · b2[3]→[18] | 200–210 | V |
| A1.3 Routing error propagation (SỞ HỮU — cặp b2/b7 khuôn "LỚP") | lỗi tăng **phi tuyến**: multi-hop error **3-5 lần** single-hop; cascading — misclassification bước đầu lan theo complexity; quan hệ **power-law**; CommunityKG-RAG giảm lỗi phức tạp bằng context; KG-RAG route multi-hop chuẩn hơn text | b2[1,13]→[14],MỚI · b2[2,6]→[37],[3] · b2[9]→[5] | 200–210 | V/C |
| A1.4 Factors efficiency-accuracy | domain quyết định (power systems, IoT structured knowledge); KG > text routing accuracy; size + quality KB; FRAG modular flexibility; training data domain-specific > general | b2[5,8]→[44],MỚI · b2[2,6]→[37],[3] · b2[4,9]→[8],[5] · b2[5,11]→[44],[97] | 200–210 | C |
| A1.5 Emerging techniques | TRIO dynamic adjustment; KG-Anchored topic modeling + KG context; CommunityKG fact-checking multi-hop; SkinMind graph probing adapt granularity (1–2 câu); multi-agent distribute routing decisions | b2[1]→[14] · b2[8]→[41] · b2[9]→[5] · b2[12]→[65] · b2[11,13]→[97],MỚI | 200–210 | C |
| A1.6 Application-specific | CobbleAI giáo dục **up to 40%** giữ learning outcomes; IoT compliance **35%**; dermatology heterogeneous cần mechanism tinh hơn; enterprise KG theo structure/completeness; tutoring cần calibration cá nhân hoá | b2[10]→[22] · b2[5]→[44] · b2[12]→[65] · b2[4]→[8] · b2[11]→[97] | 200–210 | V |
| A1.7 Limitations unresolved | câu "trông đơn giản nhưng cần domain sâu" — inefficiency + accuracy fail cùng lúc; **thiếu benchmark chuẩn cho routing accuracy**; không generalise ra domain mới; routing bị coi binary (retrieval vs no-retrieval) thay vì continuum | b2[1,14]→[14],[29] · b2[3,14]→[18],[29] · b2[4,11]→[8],[97] · b2[1,2]→[14],[37] | 200–210 | C |
| A1.8 Future directions | boundary cases giữa complexity levels; multimodal understanding (text/tables/KG); self-improving routing học từ lỗi; cross-domain transfer; specialized hardware/inference paths | b2[1,14]→[14],[29] · b2[3,12]→[18],[65] · b2[4,11]→[8],[97] · b2[1,13]→[14],MỚI | 200–210 | C |
| A1.9 Chốt mục (b2 Conclusion) | savings band **20-60%** theo complexity distribution = động lực kinh tế; lỗi phi tuyến là thách thức nền tảng; calibration theo domain + knowledge structure; adaptive mechanisms là hướng | tổng hợp b2 (không trích mới) | 200–210 | V |

### §7.2 Self-Route: ngưỡng cost-quality long-context — đích 1.100–1.200 (5 khối = 5 heading gốc b5)
| ### khối (heading b5) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| B1.1 Cost-quality dilemma | attention **quadratic** theo context length — **gấp đôi context = gấp 4 chi phí**; information dilution (normalization mass phân tán); RAG giảm context nhưng retrieval accuracy giảm khi pool mở rộng; static solutions fail — cần dynamic | b5[1]→[83] · b5[1,10]→[83],[3] | 220–238 | C/V |
| B1.2 Mechanisms self-route | OT thay dense **L×L attention matrices** bằng linear ops; hub-and-spoke elimina dilution; MemOnce reusable states long-horizon; quyết định retrieve-vs-long-context theo task; context drift khi multi-step | b5[1]→[83] · b5[2]→[23] · b5[5,9]→[39],[24] | 220–238 | C |
| B1.3 Threshold determinants (PHỤ HỆ — 1 đoạn) | **3 yếu tố quyết định ngưỡng**: task complexity (reasoning steps → context drift probability); model architecture (sparse attention đổi cost-benefit); domain familiarity (familiar → long-context đủ, unfamiliar → retrieval) | b5[5,8]→[39],Self-Verification MỚI · b5[1,10]→[83],[3] · b5[3,9]→[20],[24] | 220–238 | C |
| B1.4 Controversies | generalizability ra open-ended domains (controlled vs open); hallucination risk — propagate errors từ KB tạo false reliability (medical/legal); recursive self-improvement hạn chế: memory organization + failure attribution | b5[8,9]→MỚI,[24] · b5[7,10]→MỚI,[3] · b5[6,9]→[95],[24] | 220–238 | C |
| B1.5 Future | ReCAP hierarchical prompting + dynamic re-planning chống drift; embodied AI recursive self-improvement robotics; **adaptive thresholds real-time** theo performance + constraints | b5[5]→[39] · b5[6]→[95] · b5[1,9]→[83],[24] | 220–238 | C |

### §7.3 StructRAG: routing cấu trúc dữ liệu — đích 1.400–1.500 (6 khối = 6 heading gốc b6)
| ### khối (heading b6) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| B2.1 Limitations flat retrieval | vector similarity bỏ qua structural info; multi-hop CEO-acquired-smartphone-inventor **trace** (chuỗi quan hệ flat không theo được); thiếu entity relationships + community structures; fact-checking hụt | b6[1]→[4] · b6[3]→[75] · b6[4]→[5] | 234–249 | C/T |
| B2.2 Structural routing mechanisms | chọn **tables/graphs/lists** theo semantic + structural characteristics; router = gatekeeper phân tích question + documents; KG encode multi-hop paths; trace: comparative → tabular, relationships → graph | b6[1]→[4] · b6[2,4]→[6],[5] | 234–249 | C |
| B2.3 Learning structural routing | học từ dữ liệu (không hard-coded); community structures fact-checking; multimodal KG training; question-document pairs + reward khi chọn đúng structure; structural intuition | b6[4]→[5] · b6[5]→[15] · b6[1,8,9]→[4],[18],[40] | 234–249 | C |
| B2.4 Comparative structured vs flat | multi-hop accuracy **20-30% margins** trên complex benchmarks; gap rộng dần theo complexity; contextual rich retrieval; giảm error propagation — evidence semantically relevant + structurally appropriate | b6[3,6]→[75],[13] · b6[4,6]→[5],[13] | 234–249 | V |
| B2.5 Controversies | overhead duy trì + query đa cấu trúc (đơn giản query không đáng); phụ thuộc quality/diversity training data (domain lạ → suboptimal); interpretability — mapping có thể ngược trực giác người | b6[8]→[18] · b6[9]→[40] · b6[1,8]→[4],[18] | 234–249 | C |
| B2.6 Future | efficient data structures + query optimization; **defer creation** structural representations đến khi cần; temporal-causal cho narrative [7]; telecom + education applications | b6[8]→[18] · b6[7]→[28] · b6[9,10]→[40],[115] | 234–249 | C |

Cụm 1 band: +3.000–3.400 · 衜 dự trữ: b2[11]→[97] tutoring multi-LLM orchestration chi tiết (60–80) · b2[5]→[44] IoT compliance workflow mở rộng (50–70) · b5[3]→[20] Incentivizing Self-Learning RL chi tiết (60–80).

---

## 2. CỤM 2 — ĐỢT 6: §7.4 (b3) + §7.6 (b8) — trục "retrieval giữa chừng reasoning"

### §7.4 FLARE: selective retrieval trong multi-step — đích 2.200–2.350 (8 khối = 8 heading gốc b3) — **OWNERSHIP 1: chỉ mảng card chính b3; KHÔNG đụng mảng so sánh + token-level của b7 (§7.5 sở hữu); tham chiếu ngắn "the token-level side of this comparison belongs to Section 7.5" tối đa 1 câu**
| ### khối (heading b3) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| C1.1 RAG paradigm (mở) | single retrieval đầu luồng không đủ multi-step; phân hoá theo **khi nào + thế nào** retrieve; FLARE vs IRCoT là cặp nền cho phân tích chi phí-chất lượng | b3[1,2]→[12],[3] · b3[2,4]→[3],[37] | 275–293 | C |
| C1.2 IRCoT: retrieve at every step (PHỤ HỆ — 1 đoạn baseline) | retrieve ở MỖI bước reasoning; **N steps → N retrieval ops**, linear scaling theo depth; diminishing returns — redundant info fetch lại; thông tin trùng ở bước sau | b3[1,2]→[12],[3] · b3[4]→[37] | 275–293 | C |
| C1.3 FLARE: retrieve after reasoning | self-contained reasoning attempt trước; confidence dưới ngưỡng → retrieve; revise với knowledge mới; dynamic loop thích ứng task + model limitations; "retrieve everything" → "retrieve only when necessary" | b3[1,4]→[12],[37] · b3[1,2]→[12],[3] | 275–293 | C |
| C1.4 Mechanisms of cost reduction | confidence-based trigger; chỉ báo (prediction probability · token-level scores · consistency checks — CHỈ liệt kê, sâu ở §7.5); **giảm 40-60% retrieval ops** so IRCoT giữ quality; mỗi op = model calls tốn bandwidth | b3[1,2]→[12],[3] | 275–293 | V |
| C1.5 Maintaining multi-step quality | **within 2-5% performance IRCoT dùng 40-60% resources**; targeted queries đúng gap (không retrieve chung chung); iterative refinement + cross-validation + contextual weighting giữ quality | b3[1,4]→[12],[37] · b3[2]→[3] | 275–293 | V |
| C1.6 Budget control through active loops (PHỤ HỆ budget-controlled retrieval — 1 đoạn) | threshold management theo budget (nâng ngưỡng khi ít tài nguyên); **max retrieval limits** — ceiling cứng; ví dụ **$0.10/op · $1.00 budget · ≤10 ops/query**; diminishing-returns adjustment tự giảm tần suất khi marginal gains nhỏ; consistent performance-to-cost các môi trường | b3[1,4]→[12],[37] | 275–293 | V/T |
| C1.7 Comparative effectiveness (chỉ góc cost b3) | **1M queries/tháng × 5 steps**: IRCoT 5M ops vs FLARE 2-3M → chênh **$200,000-$300,000/tháng**; uniform vs uneven knowledge requirements; domain well-structured tốt, fuzzy boundaries có edge cases hụt | b3[1,2,4]→[12],[3],[37] | 275–293 | V |
| C1.8 Future + limitations | confidence model tinh hơn (binary threshold crude — misses gần ngưỡng); high-density domains khó; hybrid FLARE+IRCoT adaptive switching; domain-specific confidence (medical clinical appropriateness, legal precedents); scalability theo độ phức tạp | b3[1,2,4]→[12],[3],[37] | 275–293 | C |

### §7.6 Search-o1: pause-reason-search-resume — đích 1.900–2.000 (5 khối = 5 heading gốc b8)
| ### khối (heading b8) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| E1.1 Architecture | **pause-reason-search-resume interrupt sequential flow tại reasoning junctures**; can thiệp GIỮA chuỗi reasoning (không phải decision boundary); monitoring indicators uncertainty; extract query từ context; kết quả qua **deduplication, truncation, reranking** (chỉ tên bước — card rerank ch2) rồi re-integrate đúng điểm đứt; fine granularity mọi điểm | b8[1]→LATS MỚI · b8[5]→Inner-Monologue MỚI · b8[7]→[16] | 380–399 | C |
| E1.2 Comparative với agentic search truyền thống | truyền thống: discrete decision points + task boundaries, search là pha riêng; "plan-then-act" — info retrieved quá sớm cũ / quá muộn hụt; explicit triggers vs khả năng nhận uncertainty tự thân của model; ít reasoning errors hơn multi-step | b8[7]→[16] · b8[1,3]→LATS,DeepStress MỚI · b8[5]→MỚI | 380–399 | C |
| E1.3 Evidence genuine reasoning | accuracy cải thiện **statistically significant** multi-step factual+logical (giữ đúng mức — không có số %); error recovery mid-chain = robustness thật (không phải verbose); triggers từ genuine uncertainty detection (không áp uniform); benchmarks math + planning outperform | b8[1,2]→LATS,RAP MỚI · b8[3]→DeepStress MỚI | 380–399 | C |
| E1.4 Controversies | computational overhead mỗi chu kỳ — real-time/edge khó; **attribution debate**: mechanism hay model capacity/training data?; generalizability: strong ở reasoning-impasse domains, yếu ở creative/open-ended; **search bias** — retrieved info xuyên tác reasoning trajectory (dedup/rerank chỉ mitigate phần nào) | b8[3]→MỚI · b8[4,7]→MỚI,[16] · b8[8]→MỚI | 380–399 | C |
| E1.5 Future | embodied AI (robotics, autonomous navigation); efficiency: efficient search algorithms + improved caching + selective strategies; multimodal reasoning (visual, auditory); uncertainty detection algorithms tinh hơn cho precision triggers | b8[4,5,6]→MỚI · b8[1]→MỚI | 380–399 | C |

Cụm 2 band: +3.000–3.400 · 衜 dự trữ: b3[8] Time-Varying Operational Graph risk-constrained repair (60–80) · b3[9] Hierarchical Agentic task planning (50–70) · b8[2] Reasoning-with-World-Model planning (60–80).

---

## 3. CỤM 3 — ĐỢT 7: §7.5 (b7) — bài lớn nhất chương, đợt riêng

### §7.5 DRAGIN vs FLARE: dynamic knowledge needs — đích 3.100–3.300 (6 khối = 6 heading gốc b7) — **OWNERSHIP 1: DRAGIN card chính + MỌI mảng so sánh DRAGIN vs FLARE + FLARE token-level confidence SÂU ĐÚNG 1 LẦN ở đây; số cost b7 (+40-60% · +20-30% · 30% hybrid) chỉ ở mục này, không lặp §7.4**
| ### khối (heading b7) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| D1.1 Current paradigms + limitations | predetermined retrieval schedule trước generation; fixed retrieval point không thích ứng evolving context; embedding similarity hụt semantic complexity; upfront retrieval + temporal consistency (narrative đa thời kỳ); iterative thay vì single comprehensive | b7[1,2]→[12],[3] · b7[7]→[28] | 517–549 | C |
| D1.2 DRAGIN self-reflection | **DRAGIN = Dynamic Retrieval + Generation with Iterative Navigation**; self-reflection đánh giá knowledge state giữa chừng; interleaves generation ↔ self-assessment ↔ retrieval cycles; internal queries từ knowledge gaps; trace 5 bước: generate → self-assess (quality/completeness/confidence) → proceed/pause → internal query → retrieve + incorporate; multi-step + temporal reasoning; chi phí reflection cycle | b7[1,3]→[12],[3] · b7[1,7]→[12],[28] | 517–549 | C |
| D1.3 FLARE token-level confidence (góc §7.5) | **FLARE = Forward-Looking Active Retrieval** (b7 mở rộng tên — khác b3, giữ nguyên văn từng nguồn); confidence theo TỪNG token real-time từ probability distributions; token dưới ngưỡng → knowledge deficiency signal → trigger retrieval; localized vs holistic; nhạy factual claims/technical details; minimal disruption — granular + timely; overhead continuous monitoring | b7[2,5]→[3],[13] | 517–549 | C |
| D1.4 Comparative DRAGIN vs FLARE (SỞ HỮU so sánh) | scope: holistic (context/coherence/completeness) vs localized (token/phrases); granularity: strategic judgments vs triggered signals (background info dù không token nào rung); computational: token-monitor rẻ hơn full reflection NHƯNG threshold conservative → retrieval dày; knowledge types: conceptual gaps vs factual uncertainties; **không hệ nào thắng tuyệt đối** | b7[1,2,5]→[12],[3],[13] | 517–549 | C |
| D1.5 Computational trade-offs + implementation | DRAGIN **+40-60% generation time** (reflection cycles); over-retrieval do conservative self-assessment → noise + inconsistencies; integration với attention mechanisms + memory + retrieval components; conflict parametric-vs-retrieved cần knowledge fusion; FLARE **+20-30%** (continuous monitoring + frequent ops); long-form tasks nhiều cycle; real-time/resource-constrained khó | b7[1,4]→[12],[15] | 517–549 | V/C |
| D1.6 Future + applications | hybrid DRAGIN-awareness + FLARE-efficiency — một số triển khai **giảm tới 30% overhead** vs pure DRAGIN giữ quality; scientific research/legal/technical (iterative info gathering theo reasoning unfolds); efficient self-reflection algorithms; KG integration (temporal + causal reasoning); multimodal (mKG-RAG); ethics: bias amplification + manipulation + fairness-aware retrieval | b7[1,2]→[12],[3] · b7[2,6]→[3],[5] · b7[4]→[15] · b7[7]→[28] | 517–549 | C/V |

Cụm 3 band: +2.500–2.800 · 衜 dự trữ: b7[1,6] fairness-aware retrieval + manipulation ethics chi tiết (60–80) · b7[4]→[15] mKG-RAG multimodal dynamic retrieval mở rộng (50–70) · b7[7]→[28] temporal-causal capabilities cho narrative (50–70).

---

## 4. CỤM 4 — ĐỢT 8: §7.8 (b9) + §7.9 (b4) — trục agentic decomposition + frameworks

### §7.8 Self-Ask vs ReAct: phân rã suy luận — đích 2.000–2.100 (5 khối = 5 heading gốc b9) — **card cặp: mọi so sánh song song Self-Ask ‖ ReAct (‖ IRCoT chỉ tham chiếu §7.4); mọi con số qua survey [24]**
| ### khối (heading b9) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| G1.1 Context + problem | decomposition là năng lực nền cho open-ended multi-step; 3 triết lý Self-Ask/ReAct/IRCoT; compositionality gap — biết từng phần nhưng không ghép được; high-stakes (medical/financial) đòi decomposition tin được | b9[3]→[24] | 400–419 | C |
| G1.2 Mechanistic differences | Self-Ask (Press 2022): 4 bước identify→decompose→answer sequentially→synthesize, single point of failure từng bước, không verification giữa bước; ReAct (Yao 2022): thought-action-observation cycle, pause để retrieve khi uncertain; IRCoT: verification mỗi refinement step (tham chiếu §7.4 — KHÔNG diễn lại); reductionist ‖ scientific-methodology ‖ engineering | b9[3]→[24] | 400–419 | C |
| G1.3 Vulnerability to misdirection | Self-Ask: lỗi sớm propagate toàn chuỗi (medical cascade example — symptom sai → chuỗi sub-question sai, không phát hiện đến integration cuối); **compositionality gap 95% sub-questions vs 65% integrated**; interdependent sub-questions; ReAct: checkpoints grounding external → **78% vs 65%** (course-correct khi gặp info trái giả định); IRCoT **82%** (errors tập trung initial phase); Self-Ask **tiết kiệm 40% resources** vs ReAct | b9[3]→[24] | 400–419 | V/T |
| G1.4 Controversies + debates | structural purity (interpretability, dễ debug — legal/medical) vs dynamic adaptability (mirror human reasoning open-ended); evaluation methodology chia rẽ: task-completion efficiency vs accuracy-robustness; hybrid methods liệu có orthogonal; task-specific vs general-purpose decomposition | b9[3]→[24] | 400–419 | C |
| G1.5 Future applications + limitations | Self-Ask: scientific research + legal analysis (thoroughness > speed); ReAct: financial analysis + emergency response (timely info); giới hạn: cost (ReAct searches đắt) + error propagation (Self-Ask) + verification cycles (IRCoT); hướng: hybrid Self-Ask-structure + ReAct-search, efficient verification, standardized evaluation protocols | b9[3]→[24] · b9[4]→[95] (refs) | 400–419 | C |

### §7.9 Agentic frameworks + subgraph strategies — đích 1.450–1.550 (5 khối = 5 heading gốc b4)
| ### khối (heading b4) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| H1.1 Limitations traditional retrieval | flat text matching — knowledge là mảnh rời; không verify connections giữa facts → hallucination; temporal/causal narrative fail (medical case histories, legal proceedings); multi-hop + granularity fail; KG-RAG: trade-off flexibility vs structural integrity | b4[1,2]→[37],[3] · b4[6]→[28] · b4[10]→[65] | 290–309 | C |
| H1.2 Agentic retrieval frameworks | iterative refinement + task-specific optimization; multi-agent modules chuyên biệt (reasoning, scene-graph understanding — SG2); dynamic adaptation retrieval strategy theo query (static truyền thống áp một cơ chế); individual optimization bù inadequate retrieval | b4[8]→[14] · b4[9]→SG2 MỚI · b4[10]→[65] | 290–309 | C |
| H1.3 Subgraph retrieval strategies (PHỤ HỆ — 1 đoạn; KHÔNG lặp ch5 §5.8 GNN/PPR) | relational structure thay isolated facts; relational dependencies → depth + completeness cho complex reasoning; temporal-causal encoding trực tiếp vào structure; **weighted knowledge representation** (Talk2Doc: symptom-condition-treatment trọng số chẩn đoán) | b4[1,4]→[37],[12] · b4[6]→[28] · b4[7]→[61] | 290–309 | C |
| H1.4 Synergistic advantages | navigate strategically + extract structurally; **adaptive granularity** (broad context ↔ specific details); MegaRAG multi-hop relational exploration superior (name 1–2 câu, tái dùng [84]); grounding trong verifiable structurally connected evidence → giảm hallucination high-stakes | b4[4,9]→[12],SG2 MỚI · b4[5]→[15] + MegaRAG→[84] · b4[1,2]→[37],[3] · b4[10]→[65] | 290–309 | C |
| H1.5 Applications + future | dermatology evidence phân tán heterogeneous sources; multimodal KG (visual + textual fusion); temporal-aware subgraph cho time-sensitive; real-time knowledge updates giữ structural integrity; **scaling to very large KG** còn khó | b4[10]→[65] · b4[5]→[15] · b4[6]→[28] · b4[1,5]→[37],[15] | 290–309 | C |

Cụm 4 band: +2.500–2.900 · 衜 dự trữ: b9[4]→[95] Embodied-Harness grounding decomposition robotics (60–80) · b9[6] Evidence-Governed Adoption cập nhật chiến lược (50–70) · b4[9] SG2 scene-graph multi-agent chi tiết (60–80).

---

## 5. CỤM 5 — ĐỢT 9: §7.10 (b1) — bài trục deep research, đợt riêng

### §7.10 Deep research & sparse reading — đích 3.050–3.250 (10 khối = 10 heading gốc b1) — **OWNERSHIP 3: card chính mảng deep research/research-read-synthesis/sparse reading ở đây; các mục khác chỉ tham chiếu ngắn; KHÔNG lặp số liệu ch3 §4.3 (50-60%/90%/50-70%) + ch6 §6.1 (60% token savings); KHÔNG name-drop "ReSearch"**
| ### khối (heading b1) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| I1.1 Introduction | research-read-synthesis cycle là tiến trình nền của deep research; **over-reading problem** nhức nhối nhất ở web-facing agents (webpages, documents, repositories, tool responses); budget-constrained single-agent là bối cảnh triển khai | b1[1]→[21] · b1[3,5]→[24],[16] | 305–324 | C |
| I1.2 Research-read-synthesis cycle | 3 pha continuous loop (Research/Retrieval → Reading/Comprehension → Synthesis); **retrieval phase chiếm 60-70% processing time + token consumption**; agentic reasoning paradigm shift (perceive-reason-plan-act); hiệu quả cycle quyết định quality + speed | b1[3]→[24] · b1[1]→[21] · b1[2]→[12] · b1[5]→[16] | 305–324 | V/C |
| I1.3 Retrieval phase bottleneck | 4 nguyên nhân inefficiency: content over-processing (đọc cả object khi chỉ cần sparse evidence); lack of targeted search (broad rồi filter); sequential processing; contextual insensitivity; vòng luẩn quẩn: kém retrieval → synthesis vội → lại phải retrieve | b1[1]→[21] · b1[2]→[12] | 305–324 | C |
| I1.4 Sparse reading mechanism + benefits | 3 components: relevance identification → targeted extraction (semantic similarity, keyword matching, KG-based filtering) → contextual integration; **giảm token tới 70%** giữ/thăng evidence quality; 4 lợi ích: reduced latency, improved focus, enhanced scalability, better evidence quality (tránh dilution) | b1[1]→[21] · b1[1,2]→[21],[12] | 305–324 | V/C |
| I1.5 Knowledge-guided retrieval | sparse reading phải cân bằng với depth; KG structured representations cho retrieval decisions theo semantic relationships; contextual expansion; multi-hop planning từng bước; hybrid efficiency + comprehensiveness | b1[2]→[12] · b1[1,2]→[21],[12] | 305–324 | C |
| I1.6 Planning + reasoning integration | strategic planning thích ứng; metacognitive awareness (biết giới hạn của chính hệ); dynamic prioritization khi research question tiến hoá; cross-domain reasoning; planning quyết định retrieve gì tiếp (hypothesis-driven như nhà nghiên cứu) | b1[3]→[24] · b1[5]→[16] · b1[6]→Inner-Monologue MỚI | 305–324 | C |
| I1.7 Single-agent vs multi-agent (PHỤ HỆ orchestration — 1 đoạn) | single: simplified implementation + reduced coordination + unified knowledge representation NHƯNG struggle với consistency multi-constraint; multi: specialized expertise + parallel + diverse perspectives + enhanced robustness NHƯNG resources + coordination overhead → less suitable budget-constrained; well-optimized single competitive với ít tài nguyên; hybrid là balance | b1[4]→LRPLAN MỚI · b1[7]→Theory-of-Mind MỚI · b1[4,7] | 305–324 | C |
| I1.8 Budget-constrained evaluation | single-agent + sparse reading đạt **up to 60% performance** của hệ resource-intensive trong retrieval-efficiency metrics; mạnh focused gathering, yếu depth reasoning vs knowledge-guided; 5 metrics: token efficiency ratio, latency, evidence quality, research depth, scalability; framework agentic đánh giá comprehensive reasoning thấp hơn | b1[1,2]→[21],[12] · b1[5]→[16] | 305–324 | V |
| I1.9 Future + limitations | hybrid sparse + knowledge-guided; adaptive retrieval strategies theo task; improved KG construction; cross-modal retrieval (images, audio, structured); self-improving frameworks; hạn chế: ambiguous research questions + context across multiple retrieval cycles; metrics cho agentic research systems còn thiếu | b1[1,2]→[21],[12] · b1[3]→[24] · b1[5]→[16] | 305–324 | C |
| I1.10 Conclusion (chốt §) | retrieval = greatest opportunity + bottleneck; sparse reading 70% token cut giữ evidence; single-agent 60% performance qua strategic optimization; knowledge-guided giữ comprehensiveness; **democratize** deep research cho tổ chức nhỏ; hybrid là hướng | b1[1,2]→[21],[12] · b1[4,7]→MỚI | 305–324 | C/V |

Cụm 5 band: +2.500–2.800 · 衜 dự trữ: b1[5]→[16] Agentic AI evaluation frameworks taxonomy chi tiết (60–80) · b1[7]→MỚI Theory-of-Mind multi-agent collaboration (50–70) · b1[6]→MỚI Inner Monologue embodied planning (50–70).

---

## 6. CỤM 6 — ĐỢT 10: §7.7 (b11) + §7.11 (b10+b12) + §7.12 (chốt) — trục efficiency + khép chương

### §7.7 Adaptive retrieval depth — đích 1.800–1.900 (5 khối = 5 heading gốc b11) — **KHÔNG lặp câu "adaptive retrieval selects the strategy per query type" ch3 §4.3 (unit-tier) — viết theo khung KG-traversal depth/hop của b11**
| ### khối (heading b11) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| F1.1 Challenge fixed depth | fixed depth = tension comprehensiveness vs efficiency (insufficient cho complex, waste cho simple); KG: semantic distance dao động (1 hop factual vs nhiều hop analytical); enterprise nested taxonomies (telecom, IoT, enterprise KM); retrieval noise từ weakly relevant relations giảm chất lượng câu trả lời | b11[1,4]→[6],[3] · b11[3,6]→[8],[9] · b11[7,8]→[108],[115] | 360–379 | C |
| F1.2 Adaptive mechanisms + benefits | adjust số expansion steps theo complexity; structure-aware + early stopping criteria (vài bước liên tiếp không relevant → terminate); **giảm overhead tới 40%** giữ accuracy; multi-armed bandit học depth parameters trong non-stationary environments; câu trả lời contextually appropriate hơn | b11[1,6]→[6],[9] · b11[2]→[81] | 360–379 | V/C |
| F1.3 Measuring question complexity | 3 chiều: **semantic depth (conceptual hops) · structural (entity relationships) · lexical**; automated linguistic analysis + path length trong KG; community-based (spanning multiple communities → deeper); similarity-based so với historical patterns; domain-specific + user expertise | b11[4,10]→[3],[5] · b11[1,6]→[6],[9] · b11[7,8]→[108],[115] | 360–379 | C |
| F1.4 Controversies + limitations | structural-only vs contextual (user expertise, domain) debate; uneven info density — complexity metrics không correlate đều; automated vs human cognition gap; real-time: thời gian đo complexity có thể ăn hết gain; evaluation frameworks chưa đo được dual performance+efficiency | b11[7,8]→[108],[115] · b11[3,4]→[8],[3] · b11[2,6]→[81],[9] · b11[4,10]→[3],[5] | 360–379 | C |
| F1.5 Future + applications | hybrid complexity metrics (structural+semantic+contextual); RL coi complexity assessment là learning problem; telecom/IoT/enterprise KM hưởng lợi; lightweight algorithms cho edge/real-time; educational adaptive scaffolding theo student | b11[4,7]→[3],[108] · b11[2,6]→[81],[9] · b11[7,8,9]→[108],[115],[44] | 360–379 | C |

### §7.11 Semantic caching — đích 2.700–2.900 (12 khối = 6 heading b10 + 6 heading b12) — **OWNERSHIP 2: khối b10 viết phần ĐỊNH LƯỢNG, khối b12 viết MATCHING + PRECISION + IMPLEMENTATION; 0 shingle giữa 2 phần; 40-60% của b10[4] và b12[2] là 2 nguồn khác nhau — mỗi phần 1 lần; 0.7-0.8 (b10) và 0.7-0.9 (b12) không gộp**
| ### khối (heading) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| J1.1 Computational challenge (b10) | LLM trả lời câu tương tự semantic → redundant processing; exact-match cache bỏ lỡ; paradigm shift literal → conceptual; 3 bước understand → compare → decide là bài toán cân bằng chi phí-lợi ích | b10[1,2]→[5],[1] | 225–241 | C |
| J1.2 Mechanisms + KG integration (b10) | KG-RAG cho similarity vượt surface matching (semantic network quanh responses); CommunityKG-RAG: community clusters → cache hits rộng giữ relevance; mKG-RAG multimodal richer spaces; hiểu conceptual relationships không chỉ word similarity | b10[1]→[5] · b10[3]→[15] | 225–241 | C |
| J1.3 Quantifying efficiency (b10 — ĐỊNH LƯỢNG) | ngưỡng cao → miss hits, thấp → irrelevant/outdated; domain specificity: technical cần conservative; **mmRAG: giảm 40-60% khi calibrated**, permissive thì gains giảm; **sweet spot 0.7-0.8** normalized (dưới: hit rates rơi; trên: rủi ro tăng); pattern phi tuyến 1.0→0.8→0.7 | b10[4,5]→[18],[8] | 225–241 | V |
| J1.4 Memory architecture (b10) | KV cache quantization (BitDecoding-FP4) — nén biểu diễn semantic có thể méo similarity; MemOnce reusable states cho long-horizon (tránh linear growth); QuantStream3D: geometry-aligned giữ structural relationships khi nén; co-design algorithm + data structure + hardware | b10[10,7,8]→BitDecoding MỚI, QuantStream3D MỚI,[23] | 225–241 | C |
| J1.5 Optimizing thresholds (b10) | trade-off reuse vs outdated/inappropriate; multi-turn conversation cần ngưỡng chặt hơn standalone; ESSI (SAE concept-to-feature): dynamic adjust theo query complexity — đơn giản chấp nhận matching rộng, phức tạp cần chặt; adaptive multi-parameter systems | b10[6]→ESSI MỚI · b10[6,5]→MỚI,[8] | 225–241 | C |
| J1.6 Future practical (b10) | continual learning validate + update cached responses theo evolving knowledge; mmRAG-style standardized protocols đo cả efficiency lẫn quality; overhead embedding + similarity nếu không tối ưu sẽ ăn gain; kết hợp KG + dynamic thresholds + continual learning | b10[4,5]→[18],[8] | 225–241 | C |
| J2.1 Challenge (b12 — mở phần matching) | exact text matching fails semantic equivalence ("health benefits of regular exercise" vs "How does working out improve wellbeing?"); KV caches chuẩn grow linearly với context — teo đắt long-horizon; redundancy = waste | b12[1,2,3]→ESSI MỚI,[23] | 225–241 | C |
| J2.2 Mechanisms similarity detection (b12 — MATCHING) | vector embeddings multi-dimensional space, proximity = similarity; **CÔNG THỨC cosine nguyên văn: similarity = (A · B) / (||A|| × ||B||)**, range -1→1, ngưỡng trên để reuse; SAE decompose activations → interpretable features → granular matching (không chỉ keyword) | b12[1]→ESSI MỚI | 225–241 | V/T |
| J2.3 Quantifying savings (b12) | tiết kiệm phụ thuộc semantic diversity của query stream; repetitive patterns (customer support, education) lợi lớn; MemOnce compressed representations match không cần recompute; **up to 40-60% trong high query similarity** (nguồn b12 — khác b10[4]) | b12[2,3]→GPTCache MỚI,[23] | 225–241 | V |
| J2.4 Determining optimal thresholds (b12 — PRECISION) | ngưỡng thấp: nhiều hits NHƯNG off-topic responses; cao: precision NHƯNG giảm scope reusable; false positives → sai/cũ; **dynamic adjustment theo complexity + domain** outperform static; **range 0.7-0.9** hầu hết applications (khác dải 0.7-0.8 của b10 — ghi đúng nguồn) | b12[1,5]→ESSI MỚI,Evolving-Infra MỚI | 225–241 | V |
| J2.5 Trade-offs + implementation (b12 — IMPLEMENTATION) | overhead embedding + similarity phải được offset bằng cache hits (query ngắn/low-redundancy dễ lỗ); KV quantization conflict với similarity quality; agent-adaptive serving cho workload đa dạng; expiration policies + ambiguous queries + tích hợp quantization/distillation | b12[1,4,5]→ESSI MỚI,BitDecoding MỚI,Evolving-Infra MỚI | 225–241 | C |
| J2.6 Future (b12) | STAR-RAG structured evidence precision matching; CommunityKG-RAG community structures refine similarity (LƯU Ý: b12 trích [8] nhưng refs b12 không có mục [8] — map theo title → [5], đợt 3 cẩn thận); mKG-RAG cross-modal caching; embedding models + similarity metrics tinh hơn | b12[7,8,9]→[6],[5],[15] | 225–241 | C |

### §7.12 Chốt + transition ch8 Measuring — đích 550–650 (2 khối)
| nội dung bắt buộc | trích | ước từ |
|---|---|---|
| Chốt sổ chương theo giọng "ledger" sách: 3 trục chương đã mua gì (Routers: route theo complexity/chi phí/cấu trúc — tính toán đúng mức pipeline; Active Retrieval: quyết định KHI NÀO retrieve giữa chừng — FLARE selective, DRAGIN self-reflection, Search-o1 mid-chain, adaptive depth; Agentic RAG: phân rã suy luận Self-Ask/ReAct, frameworks + subgraph, deep research sparse reading; Semantic caching là lớp hiệu năng phục vụ cả 3 trục) và trả bằng gì (routing errors phi tuyến 3-5× · overhead reflection +40-60% gen-time · threshold calibration từng domain · overhead similarity calculations) — line audit: chi phí không biến mất mà DI CHUYỂN (retrieval-cost → routing-error → monitoring-overhead) | tổng hợp ch7 (không trích mới) | 275–325 |
| Transition ch8 Measuring RAG: route/active/agentic trả lời "AI xử lý, khi nào hành động" — đo đạc trả lời "có works không"; khớp hứa ch6 §6.10 (handoff "from correcting retrieval to deciding retrieval" → giờ là "from deciding retrieval to measuring it") + Intervention Map ch0 §1.8; mầm: các benchmark debt đã ghi trong chương (thiếu standardized routing benchmarks, evaluation frameworks efficiency+quality, metrics cho agentic research) chính là chương 8 | tổng hợp + ch6 §6.10 + ch0 §1.8 | 275–325 |

Cụm 6 band: +3.100–3.500 · 衜 dự trữ: b10[3]→[15] mKG-RAG multimodal caching (50–70) · b12[9]→[15] cross-modal similarity (50–70) · b11[10]→[5] community-based complexity chi tiết (60–80) · b12[5]→MỚI Evolving-Infra agent-adaptive serving (60–80).

---

## 7. PHẦN SKELETON ĐỢT 2 (biên tập hợp nhất 12 bài → body 12 mục viết THEO card)

- Viết §7.1–§7.12 + intro **~280 từ** "The One-Size-Fits-All Problem" (một pipeline không fit
  mọi query; routing là lời đầu tiên cho vấn đề) — mở chương đón 3 mầm hẹn: ch0 §1.8, ch6 §6.10,
  ch6 §6.5 (mỗi mầm đúng 1 lần, tham chiếu ngắn).
- **Đích 5.500–6.500 từ** (floor worklist 5.480–6.090 — bảng 0; nội dung quyết định trong band).
- **Mọi ô card nguồn hỗ trợ (131 ô F của 11 hệ) có baseline ≥1 câu đúng mức NGAY vòng đầu**;
  7 phụ hệ tầng đoạn đạt mức câu/đoạn cơ chế (IRCoT §7.4 · subgraph §7.9 · orchestration §7.10 ·
  threshold determinants §7.2 · pause-resume §7.6 · budget control §7.4 · similarity-threshold
  optimization §7.11); ownership 3 điểm giữ ngay vòng đầu (FLARE card chính §7.4 + so sánh
  §7.5; caching hợp nhất §7.11 theo b10/b12; ReSearch/mảng deep-research về §7.10).
- Nguồn mới đánh tạm **{{ch7-n}}** THEO THỨ TỰ FIRST-APPEARANCE (đợt 3 map [126]+ MỘT lần);
  tái dùng [1]–[125] khi trùng giữ SỐ THẬT ngay trong body (bảng cards-internal ch7: b1[1]→[21]
  · b2[1]→[14] TRIO · b4[8]→[14] · b6[3]→[75] · b10[4]→[18] · b12[2]→GPTCache MỚI · v.v.).
- 12 mục liền mạch theo thứ tự tên chương: Routers (§7.1–§7.3) → Active Retrieval (§7.4–§7.7)
  → Agentic RAG (§7.8–§7.10) → lớp hiệu năng (§7.11) → chốt (§7.12); 0 heading ###; English
  toàn văn; 0 ký tự Việt/CJK.
- Ghi DB: `c7-r1-draft.md` → `c7-r1-finalize.mjs` guard idempotent + backup + rollback
  (khuôn c6-r1); verify `c7-r1-verify.mjs` (khuôn c6-r1-verify: cấu trúc + trích + probes +
  chống lặp + ownership probes).

## 8. PHẦN ĐỢT 3 (chốt đánh số [126]+ map MỘT LẦN)

- **108 lượt trích duy nhất chưa gộp** (thước kế hoạch — unique [n] trên toàn văn 12 bài kể
  cả nhãn refs) → gộp trùng title/DOI → ước **15–25 nguồn mới [126]+** (không đụng [1]–[125]
  đã dùng hết).
- Ứng viên MỚI rà đợt 1 (~21): b1[4] LRPLAN · b1[6]=b8[5] Inner Monologue · b1[7] Theory-of-Mind
  · b2[13] Autonomous-Agents-TCS · b3[8] Time-Varying-Graph · b3[9] Hierarchical-Agentic ·
  b4[9] SG2 · b5[7] Agentic-Workflows-Robotic · b5[8] Self-Verification-Limits · b8[1] LATS ·
  b8[2] RAP-world-model · b8[3] DeepStress · b8[4] Monte-Carlo-Planning · b8[6] NavGPT ·
  b8[8] Memory-Management · b9[6] Evidence-Governed · b10[4] GPTCache · b10[6]=b12[1] ESSI ·
  b10[7] QuantStream3D · b10[10]=b12[4] BitDecoding-FP4 · b12[5] Evolving-Infra.
- Đối chiếu cẩn thận: TRIO=[14] tái dùng (b2[1], b4[8] — không phải nguồn mới, tiền lệ ch6);
  MegaRAG=[84] tái dùng; **b12 trích [8] nhưng refs b12 không có entry [8]** — map theo title
  CommunityKG-RAG → [5]; Simple-is-Effective trùng 3 dòng refs (b3[2,3] · b4[2,3] · b11[4,5])
  → 1 số [3]; MemOnce 2 phiên bản refs b12[2,3] → 1 số [23].
- Map MỘT lần theo first-appearance → đánh [126]+ liên tục; đồng bộ References + Appendix ch7
  + body trong MỘT lần ghi (khuôn c6-r2 / c5-r2). Verify: đánh số liên tục toàn sách, 0 trích
  treo, chú giải khớp, first-appearance đúng.

## 9. PHẦN ĐỢT 4 (rà biên tập viên + numcheck + card-check vòng 1 + audit ownership)

- Đối chiếu body HOÀN TẤT với TỪNG bài trong 12 bài — chuẩn đối chiếu là **đích bảng 2.3**;
  dự kiến ~65–90 mục (78 khối worklist + intro + các mảnh nối).
- Numcheck khuôn c3-r4/c6-r3: đối chiếu từng con số với cards-internal ch7 mục "SỐ LIỆU CHỐT"
  (b2 40-60/20-30/35%/35%/40%/3-5×/20-60 · b6 20-30%/10.000+/K=1,3,5,10 · b3 40-60/2-5/40-60/
  $0.10/$1.00/10-ops/1M/5M/2-3M/$200-300K · b7 +40-60/+20-30/30% · b9 95/65/78/65/82/40% ·
  b1 60-70/70/60 · b11 40% · b10 40-60/0.7-0.8 · b12 40-60/0.7-0.9/768-1536).
- Card-check vòng 1: 131 ô F đều có nội dung tương xứng; ô thiếu → ghi worklist đúng cụm mở
  rộng; 34 ô N không đòi (N hợp lệ theo cards-internal).
- **Audit ownership 3 điểm** (bắt buộc): FLARE — §7.4 không chứa mảng so sánh/tOKEN-level sâu
  (chỉ tham chiếu), §7.5 chứa duy nhất; số cost b3 không xuất hiện §7.5 và ngược lại. Caching —
  phần b10 (định lượng) và b12 (matching/precision/implementation) 0 shingle; 2 con 40-60% và
  2 dải 0.7-x ghi đúng nguồn riêng. ReSearch — mảng deep research chỉ sâu ở §7.10; grep
  "research-read-synthesis" ở mục khác chỉ cho tham chiếu ngắn; 0 name-drop "ReSearch".
- Transition: §6.10→ch7 (mầm đã đón ở intro) + §7.12→ch8 (đo đạc kế tiếp) — soát đúng 1 lần
  mỗi hướng; rà thêm 7 cờ shingle cross-chapter (c7-r0-crosschapter.txt).

## 10. DỰ TRỮ 衜 CHO ĐỢT 11b (chỉ tiêu khi CỔNG SÀN đợt 11 đo < 22.000 — không tiêu trước)

Các khối đặc thù nguồn còn dư sau phân bổ (ưu tiên con số/bảng/trace chưa dùng — đã đánh dấu
" 衜 dự trữ" theo cụm 1–6 ở trên, tổng ~1.100–1.300 từ):
- Cụm 1: b2[11] tutoring orchestration (60–80) · b2[5] IoT workflow (50–70) · b5[3] RL self-learning (60–80)
- Cụm 2: b3[8] risk-constrained repair planning (60–80) · b3[9] hierarchical task planning (50–70) · b8[2] world-model planning (60–80)
- Cụm 3: b7 ethics/fairness-aware (60–80) · b7[4] multimodal dynamic (50–70) · b7[7] temporal-causal (50–70)
- Cụm 4: b9[4] embodied grounding (60–80) · b9[6] evidence-governed (50–70) · b4[9] SG2 chi tiết (60–80)
- Cụm 5: b1[5] evaluation taxonomy (60–80) · b1[7] theory-of-mind (50–70) · b1[6] inner monologue planning (50–70)
- Cụm 6: b10[3] multimodal caching (50–70) · b12[9] cross-modal (50–70) · b11[10] community complexity (60–80) · b12[5] agent-adaptive serving (60–80)
Quy trình tiêu 衜: 1 phiên riêng (đợt 11b) theo đúng guard + verify + commit khuôn; đích đưa
body về ≥ 22.500 khi chạm sàn; 22.000–23.000 thì 衜 nhẹ về đích thiết kế 23.300–24.900.

## 11. TỔNG KIỂM TRA ĐÍCH

- Skeleton đợt 2 (5.480–6.090) + 6 cụm (+16.600–19.200 băng kế hoạch) → rơi băng thiết kế
  **23.050–24.600 + intro ~280 ≈ đích thiết kế 23.300–24.900 của khoán** (bảng 2.3 là chuẩn
  đối chiếu cuối; sàn cứng 22.000 do cổng đợt 11 bảo hộ, trần mềm 25.000).
- Block sums từng § (tổng ước từ các khối): §7.1 1.800–1.890 · §7.2 1.100–1.190 · §7.3
  1.404–1.494 · §7.4 2.200–2.344 · §7.5 3.102–3.294 · §7.6 1.900–1.995 · §7.7 1.800–1.895 ·
  §7.8 2.000–2.095 · §7.9 1.450–1.545 · §7.10 3.050–3.240 · §7.11 2.700–2.892 · §7.12
  550–650 — tổng **23.056–24.524** ⊆ band 23.050–24.600 (mọi mục nằm trong đích bảng 2.3).
- **78 khối ### map 76 heading con core của 12 bài** (b2 9 · b5 5 · b6 6 · b3 8 · b7 6 · b8 5 ·
  b11 5 · b9 5 · b4 5 · b1 10 · b10 6 · b12 6 = 76 — §7.12 chốt 2 khối không map heading) —
  mọi heading con bài gốc có khối tương ứng khi nguồn hỗ trợ; kế hoạch ghi "~85" là đếm dư
  heading Research Appendix/Datasets ở 10/12 bài (số đo dump thực 76 — xem key-map).
- Ownership 3 điểm: heading-con mapping trong cards-internal ch7 mục 4 (QUYẾT ĐỊNH) — mảng
  nào về mục nhà nào, cụm nào không viết lặp nhau (cụm 2 không đụng mảng so sánh, cụm 3 sở
  hữu so sánh; cụm 6 giữ b10/b12 tách phần).
- 7 cờ shingle cross-chapter + số kép 40-60%/20-30% + b2 cặp 35% + dải 0.7-x: đợt 4 audit +
  đợt 11 rà (mỗi claim đúng 1 lần kèm trích riêng).
- ~21 ứng viên nguồn MỚI đợi đợt 3 đánh [126]+ MỘT lần theo first-appearance; KHÔNG ghi số
  tạm ngoài {{ch7-n}}; tái dùng ~34 nguồn giữ số thật (bảng cards-internal ch7).

*Đợt 1 KHÔNG ghi DB body — sản phẩm: cards-internal.md phần ch7 + file này + dump
c7-r0-bodies/structure/refs/edited-chapters + c7-r0-crosschapter.txt + c7-r0-verify.mjs
+ c7-key-map.md. Đợt 2 đọc file này làm input.*
