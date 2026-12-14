# ĐỢT 4 CH5 — RÀ BIÊN TẬP VIÊN TOÀN VĂN (c5-r3-review.md · 15/12/2026)

Khuôn ch4 đợt 4 (c4-r4) · chuẩn đối chiếu **đích bảng 2.3 c5-rounds-plan.md** (không phải band cũ).
Input: body:ch5 6.374 từ (dump c5-r3-dump.mjs → c5-r3-body.md) × 11 bài gốc (c5-r0-a01–a11 +
c5-r0-bodies/refs). Phạm vi: đối chiếu từng mục theo bài nuôi · numcheck · card-check vòng 1 ·
transition · KHÔNG đụng đánh số (không thêm/xóa/sửa số [n] cấu trúc refs — chỉ vá trích dẫn
đúng chỗ đã có số trong [1]–[108]).

---

## A. ĐỐI CHIẾU BODY × TỪNG BÀI (11/11 — chuẩn: claim khớp nguồn + trích đúng nguồn)

| mục | bài nuôi | điểm đối chiếu claim | kết quả | phát hiện |
|---|---|---|---|---|
| §5.1 | b1 | 24 (flat→hier · 1.300 nguồn · 3–4 lớp · <2%/lớp · logarit · power/TCM/schema · multi-hop · LLM · privacy/maintenance · future) | 24/24 khớp | R-A1: mệnh đề multi-agent "agents sharing one hierarchy…" KHÔNG trích — nguồn thật b1[13] LRPLAN NGOÀI References [1]–[108]; worklist 衜 cụm A đã để sẵn (A1.6) — đợt 5 mở rộng khối này hoặc soften; đợt 4 không xử (xử = thêm nguồn = đụng đánh số) |
| §5.2 | b8 | 11 (flat-fail · đệ quy · GMM/depth/cluster-size · shallow-deep · level-matching · synthesis/coverage/factuality · TagRAG/CommunityKG/STAR-RAG/mKG-RAG · hybrid) | 11/11 khớp | R-A2: ô 11 Scal (RAPTOR) baseline MỎNG — a08 có "computational complexity may limit scalability for extremely large corpora [1]" nhưng §5.2 chưa có câu này → worklist cụm A (khối A2.6/future khi giãn đợt 5) |
| §5.3 | b2 | 21 (parametric/external · trade-off · vector-fail · Eiffel · ANN · degradation · tripartite · located_in · PPR surfer · budget/luxury · 34%·42%·35% · quadratic · 2–3× · scale/noise · hybrid · hypergraph · healthcare · HiVe-Mem) | 21/21 khớp | không — 28% STAR-RAG sạch (chỉ 34% kèm [6] §5.3 đúng 1 lần) |
| §5.4 | b4 | 24 (enterprise · independent-units · product-failure · terminology · hallucination · extraction · Leiden/modularity · summaries · 2 tầng · market-decline trace · multi-hop · dual grounding · domain precision · bill 3 khâu · quadratic · amortization · partitioning-debate · granularity · skills · hybrid · cheaper detection · multimodal · ontologies · adaptive) | 24/24 khớp | không |
| §5.5 | b6 | 19 | 14/19 khớp | R-A3..A6: 4 nhầm lượt trích giữa [10]/[41] và [3] — xem E (a06 tự trích [2]→[3] Simple Is Effective cho workhorse/duoi-10K/manufacturing-updates; [7] của a06 TREO trong body nhưng KHÔNG có mục [7] trong refs b6 — lỗi nguyên liệu, ghi chú không bịa) |
| §5.6 | b5 | 26 (pre-compute bill · stale · prioritize · small-fraction · defer query-time · vài-hop · cache · relevance scoring · −60–70%@85–90% · early-termination · predict · hybrid · failure-geography 4 · medical-example · so sánh 4 anh em · future 4) | 26/26 khớp | không — mọi nhóm trích khớp bảng b5[n] của chính bài |
| §5.7 | b11 | 17 (27%/45% Zhang · static · collapsing/triples · RAPTOR-contrast · 3–5 mức · 50–100/chunk · RPI 0.81/0.58 · Vague 0.79/0.61/0.68 · elasticity · 34% conflicts · T1 4 hệ · T2 4 lĩnh vực · +41% · 2.5×/3×/2.4s-1.8s · RAG-Fus 23% · limits) | 15/17 khớp | R-A7: câu static-hierarchy trích [88] nhưng a11 trích [9]→[105] cho đúng claim đó ([88] chỉ được a11 trích cho mạch loss/RAPTOR-contrast) — vá [88]→[105] |
| §5.8 | b9 | 16 (needle · Wikidata 100M/BioKG · multi-hop noise · PPR breadth-vs-precision · message-passing · KAPING · GNN-RAG Mavromatis-Karypis · SubgraphRAG · focus/audit · 1–5M · quadratic-memory · milliseconds · FRAG [37] · coarsening/sampling · transfer/distill · web-scale) | 16/16 khớp | không — FRAG tái dùng [37] đúng khuôn; SimGRAG [9] trích thuần không name-drop |
| §5.9 | b10 | 15 (RAG-không-học · non-parametric · temporal/structural · PageRank+understanding · 2 điều kiện · unintended degradation · overhead · graph-quality ceiling · novel/out-of-domain · retention · connectivity/centrality · alignment-measurement · temporal-fail · hướng temporal + adaptive) | 15/15 khớp | không |
| §5.10 | b7 | 14 (evolution · GPU-linear/quadratic · cognition · importance/recency/context · short/long/working · fast/slow layers · timestamping · HippoRAG-counterpoint · thresholds/recall-layers · editorial-workflow · Mem0/Letta/Zep graded · exponential-scale · personalization · hybrid-future) | 14/14 khớp | không — "predictable paths" có [23,77] qua a07-dòng-54 (predictable performance [4,8]) — không phải lượt trích sai |
| §5.11 | b3 | 30 (NER 85–90%/60–75% · relation 70–80% · integration · structurally-sound · retrieval-laundering · plausible · confidence-gap · temporal · TKG 2020/2024 · causal B-sau-A · machinery · cost · multi-tiered · benchmarks/adaptive · multimodal-flag · confidence-aware · feedback · 300–500% · human-judgment · metric-standardization · validation-trap · scale · transparency · outrun · self-correcting · domain-protocols · hardware · human-AI · 3 ứng dụng) | 30/30 khớp | không |
| §5.12 | b3[3]+chốt | 2 (ledger 11 hệ khớp mọi con số chương · transition ch6) | 2/2 khớp | không — "Chapter 1 promised" đúng (ch0 hiển thị Chapter 1, §1.8 hứa "lets the system reflect"; ch4 kết thúc đúng lời hứa ch5) |

**Tổng: 219 điểm đối chiếu claim, 6 phát hiện (A1–A7 đánh số A1–A7), trong đó 6 điểm cần vá
trích dẫn (E), 1 điểm deferred-worklist (multi-agent), 1 ô card mỏng (RAPTOR Scal).**

## B. NUMCHECK (c5-r3-numcheck.mjs · c5-r3-number-raw.txt)

- 70 con số dữ liệu khác nhau trong body: **56 thấy trong kho nguồn** (chuẩn hoá en-dash/comma)
  + 14 "không thấy" = 12 số heading nội bộ (5.1–5.12 — tham chiếu mục, không phải số liệu) +
  2 comma-artifact ("Below 10,000," / "Above 100,000," — số thật thấy trong nguồn qua probe
  sweet spot) → **0 con số bịa**.
- 32/32 probe số card chốt PASS (đúng BÀI NUÔI: 1,300/2% b1 · 42%/35%/2–3 b2 · 85-90/60-75/
  70-80/300-500 b3 · 27/45/0.81/0.58/0.79/0.61/0.68/0.83/2.4s/0.89/0.62/0.68tập/0.71/0.85/
  0.78/5.000/8.000/7.000/41%/2.5/23%/50-100 b11 · 80-90/30-40/10K-100K b6 · 60-70/85-90 b5 ·
  1–5M/100M b9 · Mem0 b7).
- Chống lặp chéo chương: **28% (cấm — số card chính ch2) KHÔNG có trong body** — ĐẠT; 34% đúng
  2 lượt đúng vị trí: §5.3 kèm [6] (irrelevant-reduction) + §5.7 (factual-level conflicts) —
  2 số khác nhau của 2 hệ, đúng chỉ dẫn đợt 1.
- Lỗi nguyên liệu ghi nhận (không bịa): **a06 trích [7] trong body nhưng refs b6 không có mục
  [7]** — dangling citation của bài gốc; body đợt 2 đã trích nhầm [41] chỗ này, đợt 4 vá về [3]
  (xem E-P5).

## C. CARD-CHECK VÒNG 1 — 127 ô F × 11 hệ (cards-internal.md phần ch5)

| hệ | F | baseline ≥1 câu | thiếu/mỏng |
|---|---|---|---|
| RAPTOR §5.2 | 11 | 10 | **ô 11 Scal mỏng** → worklist cụm A (R-A2) |
| HippoRAG 1 §5.3 | 13 | 13 | (ô 8 Latency baseline nằm §5.8 "milliseconds… PPR [102]" — vị trí chéo hợp lệ, claim về HippoRAG) |
| HippoRAG 2 §5.9 | 13 | 13 | (ô 15 F* mức "empirical evaluations" [87] — đợt 6 B2.5 giãn theo a10) |
| GraphRAG §5.4 | 11 | 11 | |
| LightRAG §5.5 | 11 | 11 | (sau vá E) |
| LazyGraphRAG §5.6 | 12 | 12 | |
| SiReRAG §5.7 | 14 | 14 | |
| GNN-subgraph §5.8 | 13 | 13 | |
| MemGPT/Letta §5.10 | 10 | 10 | |
| Mem0 §5.10 | 10 | 10 | |
| Zep/Graphiti §5.10 | 9 | 9 | |

**126/127 ô F có baseline ≥1 câu đúng mức nguồn; 1 ô mỏng (RAPTOR Scal) → ghi worklist cụm A
đúng quy trình "ô F nào thiếu → ghi worklist đúng cụm mở rộng".** Hệ phụ tầng đoạn đủ mức
(RAG-Fus 1 đoạn §5.7 · KAPING/GNN-RAG/SubgraphRAG 2–3 câu §5.8 · FRAG 1 câu tái dùng [37] ·
PPR/PageRank/Leiden viết trong mạch cơ chế — không điểm danh suông). N-cấm (RAG-Star/
O1Replicant/KARP/GRAG): 0 match trong body — giữ nguyên quyết định đợt 1.

## D. TRANSITION + VĂN PHONG

- **ch4→ch5**: ch4 kết thúc "Chapter 5 takes that up — summary trees and knowledge graphs —
  where this chapter's hierarchy theme returns as the corpus's own structure, from RAPTOR's
  recursive abstraction upward." → ch5 intro mở "Chapter 4 ended with the widest units the
  pipeline could carry…" — KHỚP, không đứt mạch.
- **§5.12→ch6**: "self-reflection, the intervention Chapter 1 promised as the book's next
  stop" — đúng (ch0 hiển thị Chapter 1 · §1.8 hứa reflect · ch6 = Self-Reflection); nối từ
  §5.11 verification loop đúng worklist F ("self-correcting chính là mầm của ch6").
- 12 heading §5.1→§5.12 đúng thứ tự; 0 heading ###; 0 ký tự Việt/CJK; 0 placeholder
  {{ch5-n}}; 0 từ treo TOÀN SÁCH (verify đợt 3 giữ nguyên — đợt 4 không đụng refs/appendix);
  body 6.374 từ trong băng đợt (5.500–6.800).

## E. VÁ ĐỢT 4 — 6 điểm trích dẫn (c5-r3-patch.mjs · guard idempotent + backup; ±0 từ)

Tất cả vá là **đổi/Thêm lượt trích vào số ĐÃ CÓ trong [1]–[108]** — không thêm nguồn mới, không
renumber, không đụng References/Appendix. Cơ sở: bảng trích của CHÍNH bài gốc (a06 trích [2]→
[3] "Simple Is Effective" — chính paper LightRAG — cho 4 claim; a11 trích [9]→[105] Zhang cho
claim static).

| # | mục | trước | sau | lý do (bài gốc tự trích) |
|---|---|---|---|---|
| P1 | §5.5 workhorse local-tier | …arrive or change **[10]**. | …arrive or change **[3]**. | a06: "local graph component serves as the workhorse… [2]" — worklist C2.2 cũng ghi [2]→[3]; [10]=TagRAG không nói cơ chế này |
| P2 | §5.5 hybrid retrieval | …cannot match, while… | …cannot match **[3]**, while… | a06: "local graph… high precision, improving retrieval accuracy for focused queries [2]" — câu gộp 3 claim cần đủ 3 nguồn [3]+[10]+[74] |
| P3 | §5.5 Below 10,000 | …practical edge **[10]**. | …practical edge **[3]**. | a06: "fewer than 10,000 documents… difference may be less pronounced [2]" — worklist C2.4 ghi [2] |
| P4 | §5.5 manufacturing updates | …update frequently instead of opportunistically **[10]**, | **[3]**, | a06: "LightRAG's lower computational requirements enable more frequent updates… [2]" |
| P5 | §5.5 financial corpora | …maintenance is affordable **[41]**. | …maintenance is affordable **[3]**. | a06 trích [7] cho câu này nhưng refs b6 KHÔNG có mục [7] (dangling nguyên liệu) → cơ chế "maintenance affordable→queryable" là claim [2]→[3] (dòng 72); [41]=KG-Anchored power-systems sai đất |
| P6 | §5.7 static hierarchy | …broad questions and specific ones alike **[88]**. | **[105]**. | a11: "static nature… force a predetermined hierarchical structure onto all queries… [9]" → [105]; [88] bị trích cho phê phán RAPTOR trong khi RAPTOR không tự phê — Zhang mới là chủ claim |

Không vá: R-A1 multi-agent (deferred worklist — xử lý = thêm nguồn ngoài [1]–[108] = phạm vi
đợt 5/11b); R-A2 RAPTOR ô11 Scal (worklist cụm A); các nhóm gộp còn lại đã khớp nguồn.
Thân thiện rollback: backup c5-r3-backups/body-before-patch.md.

## F. GHI WORKLIST (đúng quy trình card-check vòng 1 → cụm mở rộng)

Đã append vào c5-r0-worklist.md mục "ĐỢT 4 BỔ SUNG":
- **Cụm A (đợt 5)**: khối A2.6 thêm câu baseline Scal RAPTOR từ a08 ("computational complexity
  may limit scalability for extremely large corpora [1]→[88]") ~40–60 từ; khối A1.6 衜 b1[13]
  multi-agent — khi triển khai quyết 1 trong 2: giãn bằng nội dung đã trích [65, 68] (không thêm
  nguồn) HOẶC softened câu hiện tại thành văn tổng hợp rõ ràng (LRPLAN ngoài References —
  không tự ý thêm [109] ngoài key-map).
- **Cụm B (đợt 6)**: B2.5 giãn ô 15 HippoRAG 2 theo a10 ("In empirical evaluations, HippoRAG 2
  has shown superior performance in maintaining knowledge over time, with reduced degradation…
  compared to both the original HippoRAG and standard RAG systems [1]→[87]").
- Lỗi nguyên liệu ghi sổ: a06 [7] dangling (đã vá P5 về [3]) — nếu TB cần trích đúng bài
  nguồn gốc cho financial-domain claim thì đợt 7 (cụm C) cân nhắc [74] theo a06-dòng-70
  ("manufacturing, finance… use cases [4]") — để TB quyết.

## G. KẾT LUẬN ĐỢT 4

- 219 điểm đối chiếu claim toàn 11 bài + 32 probe số: **0 số bịa, 0 claim xuyên tạc nguồn,
  6 lượt trích sai vị trí đã vá (P1–P6), 0 đụng đánh số**.
- Body sau vá: 6.375 từ (6.374 + 1 token bracket P2) — trong băng 5.500–6.800; trích 256→257
  lượt / 47 nguồn; [97]–[108] 37→38 lượt (P6 chuyển 1 lượt [88]→[105] — tham chiếu vẫn đúng
  nhóm [97]+, KHÔNG thêm/xóa số nào, refs nguyên vẹn 108).
- Card-check vòng 1: 126/127 baseline; 1 ô mỏng + 1 deferred → worklist đúng cụm (A, B).
- Transition 2 đầu chương khớp; 12 mục nguyên vẹn; chuẩn bị cho đợt 5 mở rộng cụm A
  (§5.1+§5.2, +2.200–2.600).
