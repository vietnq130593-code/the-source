# GAP-SCAN ĐỢT 11 CH5 — 15 TIÊU CHÍ × HỆ (body:ch5 sau đợt 10, 15/12/2026)
Đo trên body:ch5 từ DB: 21.020 từ · 12 mục §5.1–§5.12 · 494 lượt trích / 47 nguồn.
Thang ±700 ký tự quanh lần nhắc (khuôn Phase 7) + cột MỤC § (quét toàn mục chứa lần nhắc).
Đối chiếu CARD NỘI BỘ đợt 1 (cards-internal.md phần ch5 — 11 card chính: 127 ô F / 38 ô N):
ô F phải có dấu vết ở cột MỤC §; ô N scan "+" = artifact regex cần soi (không tự kết luận bịa).

## A. 11 HỆ CHÍNH (card nội bộ đối chiếu F/N)
| hệ (nhà) | lần nhắc | mục | ±700 | toàn mục § | card 1–15 | adjudication tự động |
|---|---|---|---|---|---|---|
| RAPTOR (§5.2) | 14 | intro,1,2,7,12 | +··+++·++++·+++ | +·++++·++++++++ | FFFFFFNNFFFFFNN | ★F hụt dấu vết ô 2,3,6,12 (soi tay — regex có thể hụt từ vựng ch5) · N+14 artifact (soi tay không phải bịa) |
| HippoRAG 1 (§5.3) | 20 | intro,3,8,9,10,12 | +·++++·+++++++· | +·++++·+++++++· | FFFFFFNFFFFFFFN | ★F hụt dấu vết ô 2,3,4,12 (soi tay — regex có thể hụt từ vựng ch5) |
| HippoRAG 2 (§5.9) | 20 | intro,3,8,9,10,12 | +·++++·+++++++· | +·++++·+++++++· | FFFFFFNNFFFFFFF | ★F hụt dấu vết ô 2,4,5,12,15 (soi tay — regex có thể hụt từ vựng ch5) · N+8 artifact (soi tay không phải bịa) |
| GraphRAG (§5.4) | 18 | intro,1,4,5,6,12 | ··+·+++++++++·+ | +·+++++++++++++ | FFFFFFNNFFFFFNN | ★F hụt dấu vết ô 2,3 (soi tay — regex có thể hụt từ vựng ch5) · N+7,8,15 artifact (soi tay không phải bịa) |
| LightRAG (§5.5) | 4 | intro,5,12 | ····++·++·+·+·· | ····++·++++++·· | FFFFFFNNFFFFFNN | ★F hụt dấu vết ô 1,2,3,4 (soi tay — regex có thể hụt từ vựng ch5) |
| LazyGraphRAG (§5.6) | 4 | intro,6,12 | ··+·++·++++·+·· | ··+·++·++++·+·· | FFFFFFNFFFFFFNN | ★F hụt dấu vết ô 1,2,4,12 (soi tay — regex có thể hụt từ vựng ch5) |
| SiReRAG (§5.7) | 6 | intro,7,12 | +·+·++·++++·++· | +·+·++·++++·+++ | FFFFFFNFFFFFFFF | ★F hụt dấu vết ô 2,4,12 (soi tay — regex có thể hụt từ vựng ch5) |
| KAPING (§5.8 — card GNN-subgraph) | 1 | 8 | +···++········· | +···++·++++·+·· | FFFFFFNFFFFFFNF | ★F hụt dấu vết ô 2,3,4,12,15 (soi tay — regex có thể hụt từ vựng ch5) |
| GNN-RAG (§5.8 — card GNN-subgraph) | 1 | 8 | +···++······+·· | +···++·++++·+·· | FFFFFFNFFFFFFNF | ★F hụt dấu vết ô 2,3,4,12,15 (soi tay — regex có thể hụt từ vựng ch5) |
| SubgraphRAG (§5.8 — card GNN-subgraph) | 1 | 8 | +···++······+·· | +···++·++++·+·· | FFFFFFNFFFFFFNF | ★F hụt dấu vết ô 2,3,4,12,15 (soi tay — regex có thể hụt từ vựng ch5) |
| MemGPT/Letta (§5.10) | 6 | intro,10 | ····++·+++++++· | ···+++·+++++++· | FFFFFNNNFFFFFNN | ★F hụt dấu vết ô 1,2,3 (soi tay — regex có thể hụt từ vựng ch5) · N+6,8,14 artifact (soi tay không phải bịa) |
| Mem0 (§5.10) | 4 | intro,10 | ···+++·+++++++· | ···+++·+++++++· | FFFFFNNNFFFFFNN | ★F hụt dấu vết ô 1,2,3 (soi tay — regex có thể hụt từ vựng ch5) · N+6,8,14 artifact (soi tay không phải bịa) |
| Zep/Graphiti (§5.10) | 7 | intro,10 | ···+++·+++++++· | ···+++·+++++++· | FFFFFNNNNFFFFNN | ★F hụt dấu vết ô 1,2,3 (soi tay — regex có thể hụt từ vựng ch5) · N+6,8,9,14 artifact (soi tay không phải bịa) |

## B. HỆ PHỤ TẦNG ĐOẠN + X CROSS-CHAPTER (không đối chiếu F/N — chỉ dấu vết)
| hệ | lần nhắc | mục | ±700 | toàn mục § |
|---|---|---|---|---|
| RAG-Fus (đoạn §5.7) | 1 | 7 | ····++·+++····· | +·+·++·++++·+++ |
| FRAG (đoạn §5.8) | 1 | 8 | ·····+·++++···· | +···++·++++·+·· |
| Personalized PageRank (trục) | 8 | intro,3,8,9 | ··+·++·++++·++· | +·+·++·++++·++· |
| PageRank (trục) | 22 | intro,3,8,9,10 | +·+·++·++++·++· | +·++++·+++++++· |
| Leiden (trục) | 2 | 4 | ····+·++++·++·· | +··++++++++++·+ |
| community detection (trục) | 4 | 4 | ····++++++·++·· | +··++++++++++·+ |
| random walk(s) (trục) | 1 | 8 | ·····+········· | +···++·++++·+·· |
| TagRAG (X) | 3 | 1,2,6 | ···+++··++··+·· | +·++++·++++++++ |
| STAR-RAG (X) | 3 | 2,3,6 | ····++··++··+·· | +·++++·++++·++· |
| TruthfulRAG (X) | 1 | 6 | ·····+··++····· | ··+·++·++++·+·· |
| CommunityKG-RAG (X) | 1 | 2 | ···++····+····· | +··++···+++·++· |
| mKG-RAG (X) | 1 | 2 | ····+·····+···· | +··++···+++·++· |
| HiVe-Mem (X) | 1 | 3 | ····++·++···+·· | +···++·++++·++· |
| MIRIX (trích thuần §5.10) | 0 | — | — | — |
| MemOnce (trích thuần §5.10) | 0 | — | — | — |
| MeMAT (trích thuần §5.10) | 0 | — | — | — |
| SimGRAG (X — 0 name cần) | 0 | — | — | — |

## C. TỔNG KẾT ADJUDICATION
- Ô F thiếu dấu vết (cần soi tay trước khi chốt): 50
- Ô N có dấu vết regex (artifact — soi tay xác nhận KHÔNG bịa): 15
## D. ADJUDICATION ĐỢT 11 (soi tay 65 ô flag — 15/12 bảng quét trên)

**50 ô F bị regex Phase 7 flag → TẤT CẢ ĐẠT** (regex dùng từ vựng chương cũ; ch5 diễn đạt
cùng tiêu chí bằng văn phong riêng — mọi ô có nội dung đúng mức nguồn, machine-check
`c5-r11-verify.mjs` mục 3 CARD **38/38 PASS**):

| tiêu chí | cách ch5 diễn đạt (probe đích đã khóa trong verify) |
|---|---|
| ô2 Lineage | "The first structural family" · "family line is heading" (RAPTOR) · "neurobiologically inspired index" (H1) · "Non-parametric continual learning is the paradigm answer" (H2) · "why the family exists" (LightRAG) · "family's unresolved question" (LZ) · "one-dimensional family" (SiReRAG) · "The family splits three ways" (GNN) · "descend from that same foundation" + "Timestamping is the family's signature" (Mem ×3) |
| ô3 2-pha | "the process repeats up to a top-level summary" + "a query can enter the tree" (RAPTOR) · "comes due at construction" + "seeds a walk" (H1) · "before any query arrives" + "assembly happened at indexing time" (GraphRAG) · "two tiers over one graph" (LightRAG) · "trains a GNN to score nodes…, then lets the LLM extract paths" (GNN train/serve) · "splits storage into… layers" + "predictable paths through defined layers" (Mem) |
| ô4 Trace | "Asked for the capital of the country where the Eiffel Tower stands" (H1) · "a passage must be supported by both question semantics and knowledge-graph relationships" (H2) · "local graph walks related entities… when a query concentrates" (LightRAG) · "walks to the small focused substructure… and summarizes only that" (LZ) · "The steps stack in that order" + "Global queries read high-level resolutions" (SiReRAG) · "lets the LLM extract paths from the high-scoring regions" (GNN) |
| ô1 Origin | "The first cost answer keeps the graph but shrinks the invoice" (LightRAG) · "The second cost answer attacks timing" (LZ) · "The evolution itself is a paradigm shift the memory literature traces end to end" (Mem) |
| ô5 Indexing | "the graph must be built well before it can be searched well" (H2) |
| ô6 Scoring F* | "how similar chunks must be to share a summary during grouping" (RAPTOR GMM) |
| ô12 Sweet spot | "keeps its advantage in understanding the narrative flow" (RAPTOR) · "complex multi-objective reasoning rather than single-answer lookup" (H1) · "navigating existing relationships rather than exploring new territory" (H2 — đảo) · "stable graphs and focused queries… wins outright" (LZ) · "domains whose questions are structural before they are lexical" (SiReRAG) · "learned precision inside its cost ceiling, walk-based breadth everywhere else" (GNN) |
| ô15 Golden | "in empirical evaluations, HippoRAG 2 has shown superior performance" (H2 — B2.5 deferred) · "Wikidata holds over 100 million entities, biomedical graphs like BioKG" (GNN corpora test) |

**15 ô N có dấu vết regex → ĐỀU HỢP LỆ** (dương tính giả từ vựng, KHÔNG bịa số —
numcheck toàn body 0 con số ngoài nguyên liệu): RAPTOR ô14 "benchmark" định tính · H2 ô8
"overhead" = chi phí ô9 · GraphRAG ô7 "LLM prompting" = kỹ năng portfolio · GraphRAG ô8
"second stage" = giai đoạn pipeline · GraphRAG ô15 "datasets" = mô tả bài toán · Mem×3 ô6
"semantic similarity" = văn xuôi hành vi · Mem×3 ô8 "responsiveness" = định tính · Zep ô9
"compute" = giá HippoRAG counterpoint · Mem×3 ô14 = 0 số metric trong §5.10.

**KẾT LUẬN CARD-CHECK VÒNG 2: 11/11 hệ chính mức 3** (mọi ô F nguồn hỗ trợ có nội dung
tương xứng) **hoặc ô N hợp lệ; không hệ tụt sau giãn** (ch0–ch3 nguyên vẹn 7.184 · 6.357 ·
11.321 · 12.346 từ — verify mục 2). Khoán dự trữ cụm F (b3[2] hardware 80–100 · b3[5]
standardized eval metrics + ethics + accessibility 100–140 · b3[7] domain protocols 60–80)
**GIỮ NGUYÊN KHÔNG TIÊU** — gap-scan không phát hiện thiếu nào.
