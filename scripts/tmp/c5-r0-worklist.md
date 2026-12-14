# ĐỢT 1 — WORKLIST CHÈN CHI TIẾT CHƯƠNG 5 (c5-r0-worklist.md · 14/12/2026)

Input của đợt 2 (skeleton 12 mục) + đợt 5–10 (6 cụm mở rộng) + đợt 11b (dự trữ 补).
Khuôn: c4-r4-restore-candidates.md, nâng cấp theo kế hoạch v2 (c5-rounds-plan.md):
**mỗi khối gắn đích từ** — tổng khớp bảng 2.3 (đích 12 mục 20.100–22.500 từ).

Ký hiệu: b{#}[n] = trích nguồn bài gốc số n (đợt 3 map [97]+; tái dùng sẵn: TagRAG [10] ·
STAR-RAG [6] · TruthfulRAG [13] · CommunityKG-RAG [5] · mKG-RAG [15] · FRAG [37] · SimGRAG [9]).
ƯU: C = nội dung đặc thù (cơ chế/đối chứng) · V = con số · T = bảng/trace.
Quy tắc chốt đợt 1 (cards-internal.md phần ch5): RAG-Star/O1Replicant/KARP/"GRAG" = N
0 bằng chứng — KHÔNG vào body; STAR-RAG số 28% cấm lặp (tối đa 34% kèm trích, 1 lần);
đối chứng non-tree của §5.7 là RAG-Fus (không phải "3 pipeline").

---

## 0. BẢNG PHÂN BỔ ĐÍCH (khớp c5-rounds-plan.md bảng 2.3)

| mục | bài nuôi | skeleton đợt 2 | đích cuối | đợt mở rộng | băng đợt |
|---|---|---|---|---|---|
| §5.1 | b1 | 450–520 | 1.900–2.100 | đợt 5 | +2.200–2.600 (cả cụm A) |
| §5.2 | b8 | 350–420 | 1.100–1.300 | đợt 5 | (A = §5.1+§5.2) |
| §5.3 | b2 | 450–520 | 1.650–1.850 | đợt 6 | +2.200–2.600 (cả cụm B) |
| §5.9 | b10 | 420–480 | 1.550–1.750 | đợt 6 | (B = §5.3+§5.9) |
| §5.4 | b4 | 450–520 | 1.650–1.850 | đợt 7 | +3.100–3.500 (cụm C) |
| §5.5 | b6 | 420–480 | 1.500–1.700 | đợt 7 | (C = §5.4+§5.5+§5.6) |
| §5.6 | b5 | 420–480 | 1.500–1.700 | đợt 7 | |
| §5.7 | b11 | 550–650 | 2.900–3.100 | đợt 8 | +1.900–2.400 (cụm D) |
| §5.8 | b9 | 380–440 | 1.200–1.400 | đợt 9 | +1.700–2.100 (cụm E) |
| §5.10 | b7 | 400–460 | 1.250–1.450 | đợt 9 | (E = §5.8+§5.10) |
| §5.11 | b3 | 550–650 | 3.400–3.600 | đợt 10 | +2.500–2.900 (cụm F) |
| §5.12 | chốt | 400–450 | 500–700 | đợt 10 | (F = §5.11+§5.12) |
| | | **5.290–6.100** | **20.100–22.500** | | **+13.600–16.100** |

Yêu cầu skeleton đợt 2: **127 ô F của 11 hệ card mỗi ô ≥1 câu đúng mức nguồn** (cards-internal
ch5) + phụ hệ tầng đoạn đạt mức câu + 12 mục liền mạch + Appendix ch5 dựng chú giải nguồn
mới (đánh số tạm {{ch5-n}}). KHÔNG chạm [97]+.

---

## 1. CỤM A — ĐỢT 5: §5.1 (b1) + §5.2 (b8)

### §5.1 The Structure Problem: When Flat Retrieval Runs Out of Organisation — đích 1.900–2.100
| ### khối (nguồn heading b1) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| A1.1 From flat fragments to layered knowledge (Evolution) | flat → hierarchical cho query-focused summarization; KG+RAG tăng accuracy + explainability; nghìn nguồn | b1[1,2,7] | 230–260 | C |
| A1.2 Mechanisms: trees and graph hierarchies (Mechanisms) | multi-layer trừu tượng hoá; tree pathway tổng→cụ thể (ví dụ y: specialty→condition→treatment); graph multi-hop; chất lượng cấu trúc quyết định (thiết kế kém tạo rào cản) | b1[1,3,8] | 240–270 | C |
| A1.3 How deep should the tree go (Tree Depth) | **đích 3–4 lớp tại ~1.300 nguồn**; đường logarit, dốc rồi plateau; >4 lớp tăng latency không tương xứng; lợi biên <2%; domain kỹ thuật sâu hơn chút; **sweet spot 3–4** | b1[1,2,4,8] | 250–280 | V |
| A1.4 Domain-specific hierarchies (Domain) | power systems + healthcare (quan hệ component/operation/safety); TCM vượt approach chung; taxonomy riêng từng field; 补: schema matching semantic ambiguity | b1[4,5,8] | 230–260 | C |
| A1.5 Multi-hop and the weak-relation problem (Multi-Hop) | multi-hop expansion kéo quan hệ yếu; mất semantic thread theo tầng; STAR-RAG semantic filter từng tầng (tham chiếu ch2, KHÔNG số 28%) | b1[2,7] | 230–260 | C |
| A1.6 Working with the model (Integration LLM) | cấu trúc = evidence kiểm chứng được → giảm hallucination; đa agent nhất quán qua cấu trúc chung; tiết kiệm compute reasoning nội bộ | b1[6,7,9] (+[13] 补) | 220–250 | C |
| A1.7 Privacy, automation, maintenance (Privacy) | triển khai local giữ dữ liệu trong tổ chức; automated KG construction thay chuyên gia; chi phí vs real-time; bảo trì cấu trúc khi domain tiến hoá | b1[9,10,14] | 220–250 | C |
| A1.8 Open directions (Future) | adaptive depth theo độ phức query; cập nhật real-time còn yếu; đa phương thức; phụ thuộc cấu trúc tiền định → bias | b1[7,10,12] | 210–240 | C |

### §5.2 Summary Trees: RAPTOR and Recursive Abstraction — đích 1.100–1.300
| ### khối (heading b8) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| A2.1 Why flat retrieval fails synthesis | chunk liền kẹp thiếu holistic context; câu synthesis về tiến triển khái niệm hỏng; phân mảnh → ngữ cảnh thiếu | b8[1,2,3] | 190–220 | C |
| A2.2 The recursive tree | chunk → tóm tắt → tóm tắt của tóm tắt → đỉnh; chuyển mượt granular ↔ high-level | b8[1] | 190–215 | C |
| A2.3 Tuning the tree | **GMM soft clustering threshold · tree depth · minimum cluster size**; quá nông mất quan hệ/ quá sâu tốn + dư; phụ thuộc LLM nền | b8[1] | 185–215 | V |
| A2.4 The right level for each question | xác định mức trích trừu tượng tối ưu theo câu hỏi; trace quan hệ xuyên cây; distill giữ kết nối | b8[1,2,3] | 185–210 | C |
| A2.5 Against flat retrieval | vượt flat trên synthesis (benchmark); phủ nội dung tốt hơn; factuality tốt hơn, ít hallucination hơn (cấu trúc chặn bịa kết nối) | b8[1,2,3] | 180–205 | V |
| A2.6 Alternatives and complements | TagRAG/CommunityKG-RAG (tham chiếu ch2 [10][5]); STAR-RAG hướng KG [6]; mKG-RAG multimodal [15]; tương lai hybrid cây+KG | b8[2,3,4,7,8] | 185–215 | C |

Cụm A band: +2.200–2.600 · 补 dự trữ: b1[13] multi-agent consistency (60–80) · b1[5] schema-matching chi tiết (60–80) · b8[8] hướng multimodal mở rộng (50–70).

---

## 2. CỤM B — ĐỢT 6: §5.3 (b2) + §5.9 (b10)

### §5.3 HippoRAG: Memory Indexing for Multi-Step Queries — đích 1.650–1.850
| ### khối (heading b2) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| B1.1 Why vectors alone are not memory | parametric khó cập nhật/cá nhân hoá; external memory cần tổ chức; cân bằng capacity–accuracy–efficiency | b2[1,5] | 200–230 | C |
| B1.2 What vector retrieval misses | không biểu diễn quan hệ cấu trúc [2]; multi-hop capital-Eiffel [6]; ANN quét dài theo kho [2]; **memory-induced degradation** [6] | b2[2,6] | 205–235 | C |
| B1.3 A tripartite graph for memory | concepts–relations–instances mô phỏng hippocampus [1]; located_in thay nhúng rời rạc [3]; thách bảo trì đồ thị động [3] | b2[1,3] | 205–235 | C |
| B1.4 Personalized PageRank over the index | random surfer từ context query [1,7]; local + global relevance; starting distribution cá nhân hoá (ví dụ budget vs luxury) [1,5] | b2[1,5,7] | 210–240 | C |
| B1.5 Measured advantages | multi-hop QA chính xác hơn (STAR-RAG minh hoạ: **giảm 34% kết quả lệch — KHÔNG dùng 28%**); **42%** ít memory-induced degradation [6]; **35%** itinerary đa ràng buộc [5] | b2[3,5,6] | 210–240 | V |
| B1.6 The cost of building the index | dựng đồ thị worst-case **quadratic** vs vector tuyến tính [1]; lưu trữ **2–3×** vector [14]; đánh đổi accuracy vs chi phí | b2[1,14] | 200–230 | V |
| B1.7 Controversies | tỷ tỷ node khó duy trì [4]; nhiễu/mâu thuẫn cần conflict resolution [4]; hybrid vector-thô-rồi-đồ-thị [7]; chi phí có đáng không [4] | b2[4,7] | 200–230 | C |
| B1.8 Where the idea travels next | nén đồ thị/hypergraph [7]; healthcare + research [9]; multimodal + HiVe-Mem tham chiếu [7] | b2[7,9] | 195–225 | C |

### §5.9 HippoRAG 2: PageRank Meets Model Understanding — đích 1.550–1.750
| ### khối (heading b10) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| B2.1 From retrieval to continual learning | RAG thiếu continual learning; non-parametric: cấu trúc tri thức tách tham số, học vô hạn không catastrophic forgetting [1]; biểu diễn đồ thị mang temporal/structural [3] | b10[1,3] | 250–280 | C |
| B2.2 PageRank meets the model | v1 PPR offline+retrieval [4]; v2 **kép chặt PageRank với model understanding** [1]; 2 điều kiện: structural importance + semantic relevance [4]; sửa unintended degradation của KG-RAG trên factual [1] | b10[1,4] | 260–290 | C |
| B2.3 What the coupling costs | complexity tăng (PageRank + understanding song song) [1]; phụ thuộc chất lượng/cấu trúc KG [8]; novel/out-of-domain khó [4] | b10[1,4,8] | 250–280 | C |
| B2.4 What it buys over HippoRAG 1 | retention sâu hơn, giảm degradation khi học mới [1]; ưu tiên theo connectivity/centrality [1]; can thiệp học đúng chỗ | b10[1] | 250–280 | C |
| B2.5 Measuring understanding | **đo alignment giữa hiểu mô hình và importance metrics từ PageRank** [1] — vượt metric bề mặt, đánh giá tính toàn vẹn cấu trúc tri thức | b10[1] | 250–280 | C |
| B2.6 Limits and the next turn | narrative temporal: PageRank không bắt được thứ tự thời gian [3]; hướng temporal graph + adaptive PageRank theo domain [3,8] | b10[3,8] | 240–270 | C |

Cụm B band: +2.200–2.600 · 补 dự trữ: b2[7] hypergraph compression (60–80) · b2[9] healthcare/scientific (60–80) · b10[8] adaptive PageRank chi tiết (60–80).

---

## 3. CỤM C — ĐỢT 7: §5.4 (b4) + §5.5 (b6) + §5.6 (b5)

### §5.4 GraphRAG: Communities and Global Sensemaking — đích 1.650–1.850 (CARD CHÍNH — ch0 giữ brief)
| ### khối (heading b4) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| C1.1 Why enterprise retrieval is not flat | information overload nghìn tài liệu; độc lập từng doc [3]; ví dụ product-failure→satisfaction; thuật ngữ chuyên ngành [5]; hallucination trên kho lớn [7] | b4[2,3,5,7] | 235–265 | C |
| C1.2 The multi-stage pipeline | entity extraction → nodes/edges [1] → **Leiden tối ưu modularity** [2] → community summaries LLM [1] → local/global 2 tầng [3] | b4[1,2,3] | 240–270 | C |
| C1.3 Local and global retrieval | global: community summaries giữ toàn cảnh [2]; trace "market decline": manufacturing→complaints→competitive [2]; multi-hop chéo community [3] | b4[2,3] | 235–265 | T |
| C1.4 What the structure buys | multi-hop chính xác hơn [3]; **dual grounding** (entities + summaries) giảm hallucination [5]; domain precision (manufacturing failure types) [7] | b4[3,5,7] | 235–265 | C |
| C1.5 The bill | extraction tốn; Leiden tốn khi chất lượng cao; summaries thành phần đắt nhất [1]; **quadratic growth** khi corpus lớn [7]; selective/incremental tối ưu [7]; lãi dài hạn cho query phức [3] | b4[1,3,7] | 240–270 | V |
| C1.6 The debate | partitioning đơn giản đủ tốt? [2]; granularity: chi tiết quá = phí [1]; rào cản kỹ năng (KG + community detection + LLM prompting) [3]; hybrid GraphRAG/flat [7] | b4[1,2,3,7] | 235–265 | C |
| C1.7 Where GraphRAG goes next | tối ưu community detection [1]; multimodal KG [6]; domain ontologies (healthcare) [7]; adaptive độ chi tiết theo query [3] | b4[1,3,6,7] | 230–260 | C |

### §5.5 LightRAG: Graph Quality Without the Indexing Bill — đích 1.500–1.700
| ### khối (heading b6) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| C2.1 The cost-quality dilemma | GraphRAG đắt: edge enumeration toàn tập [1,4]; quan hệ tiềm năng tăng exponentially theo quy mô [4] | b6[1,4] | 240–275 | C |
| C2.2 Two tiers, one graph | local = workhorse cấp tài liệu (rẻ, update nhanh) [2]; global tối thiểu chỉ kết nối quan trọng nhất [1] | b6[1,2] | 245–280 | C |
| C2.3 Hybrid retrieval | local: relationship-aware chính xác cho query tập trung [2]; global: cầu nối chéo cụm [1]; cân depth–breadth [4] | b6[1,2,4] | 245–280 | C |
| C2.4 Where the trade-off breaks | **sweet spot 10.000–100.000 tài liệu** [4]; <10K: khác biệt nhỏ nhưng update linh hoạt [2]; >100K: global hạn chế cũng nặng nhưng vẫn vượt full GraphRAG [1]; query đơn giản hưởng lợi nhiều hơn [4] | b6[1,2,4] | 250–285 | V |
| C2.5 The ledger | **80–90% chất lượng GraphRAG với 30–40% tài nguyên** [2]; mạnh ở domain cấu trúc tốt (manufacturing/finance/documentation) [4]; yếu cross-domain + long-range [1,2] | b6[1,2,4] | 250–285 | V |
| C2.6 Practice and next steps | manufacturing: update tài liệu thường xuyên [2]; finance: earnings call/research/regulatory [7]; hướng: adaptive local–global [1] + topic modeling [9] | b6[1,2,4,7,9] | 240–275 | C |

### §5.6 LazyGraphRAG: Community Summarisation on Demand — đích 1.500–1.700
| ### khối (heading b5) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| C3.1 The waste of summarizing everything | pre-compute toàn bộ scale kém [1]; đắt cho tổ chức [7]; summaries cũ kỹ ở domain động [6]; không cơ chế ưu tiên [9]; chỉ nhỏ fraction được truy cập | b5[1,6,7,9] | 245–280 | C |
| C3.2 Summaries on demand | hoãn đến query-time [5]; extraction nhẹ → traversal **vài hop** [4] (nhanh hơn orders of magnitude); **cache summaries** [8]; relevance scoring: structural proximity + semantic similarity + historical patterns [2] | b5[2,4,5,8] | 250–285 | C |
| C3.3 What it saves | **−60–70% chi phí, giữ 85–90% hiệu quả** [3]; early termination [5]; dự đoán giá trị bằng embeddings + relation patterns [4]; hybrid cấu trúc+ngữ nghĩa [9] | b5[3,4,5,9] | 250–285 | V |
| C3.4 When lazy fails | interconnected không cache → latency [7]; time-sensitive (news/markets) cần cache ngắn, mất bớt lợi [6]; dense graph: on-demand ≈ pre-compute [1]; broad-context chéo cụm hụt [8]; ví dụ y đa hệ thống | b5[1,6,7,8] | 250–285 | C |
| C3.5 Against the GraphRAG family | static: regenerate khi cần [2]; TagRAG phân cấp pre-compute — đối chứng [4] ([10]); STAR-RAG chính xác hơn nhưng đắt [5] ([6]); **TruthfulRAG conflict resolution tích hợp được** [6] ([13]) | b5[2,4,5,6] | 245–280 | C |
| C3.6 Next | hybrid pre-compute cộng đồng nóng + lazy phần còn lại [10]; GNN dự đoán community quan trọng [7]; document-specific QA (legal/technical/academic) [9]; multimodal [8] | b5[7,8,9,10] | 240–275 | C |

Cụm C band: +3.100–3.500 · 补 dự trữ: b4[6] multimodal KG (60–80) · b5[7,8] GNN-prediction + multimodal (80–100) · b6[9] topic modeling (50–70).

---

## 4. CỤM D — ĐỢT 8: §5.7 (b11)

### §5.7 SiReRAG: Multi-Resolution Retrieval — đích 2.900–3.100
| ### khối (heading b11) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| D.1 The summarization bottleneck | cây 1 chiều tạo nút thắt; mất quan hệ phi tuyến; static hierarchy ép lên mọi query; **Zhang et al. 2023: mất 27% trung bình / tới 45% quan hệ phức tạp** [9] | b11[8,9] | 240–260 | V |
| D.2 Multiple resolutions of the same text | collapsing → semantic triples giữ relational integrity [1,7]; đa biểu diễn song song (triples mịn → phrases trừu tượng hoá); index song song; quan hệ mở rộng/co lại theo query [1] | b11[1,7] | 245–265 | C |
| D.3 Against RAPTOR's tree | RAPTOR: lên cao = mất chi tiết [8]; SiReRAG: các mức nối nhau trong đồ thị; cơ chế giữ quan hệ tường minh | b11[8] | 235–255 | C |
| D.4 Implementation | multi-resolution generation bằng LLM từng chunk → collapsing triples (S,P,O) → parallel indexing; **3–5 mức · lọc triple rỗng/thừa · 50–100 triple/chunk** | b11 §Impl | 245–265 | V |
| D.5 Measuring what survives (RPI) | **RPI 0.81 vs 0.58 hierarchical** [9]; tính: nhận diện quan hệ → theo dõi qua các mức → đo bảo toàn → điểm có trọng số (importance + complexity) | b11[9] | 235–255 | V |
| D.6 Measuring vague queries | **Vague Accuracy 0.79 vs 0.61 traditional / 0.68 hierarchical**; nhận diện mơ hồ · chiến lược gỡ mờ · độ hữu ích | b11 §Vague | 235–255 | V |
| D.7 Global and local, simultaneously | knowledge elasticity [3]; why/how cần cả nguyên lý lẫn thực dụ [2,3]; forest + trees cùng lúc; historical event: chi tiết + đại cảnh | b11[2,3] | 245–265 | C |
| D.8 The ledger of results | **giảm 34% factual-level conflicts** [4,5]; **Table 1**: factual 0.83 · 2.4s · completeness 0.89 · RP 0.81 (3 baselines đủ); bridge questions là điểm mạnh riêng | b11[4,5] + T1 | 250–270 | T |
| D.9 Across domains | **Table 2**: historical 0.83 / financial 0.79 / scientific 0.85 / legal 0.78; bộ eval: 10.000 historical + 5.000 financial + 8.000 scientific + 7.000 legal | b11 §CrossDomain + T2 | 245–265 | T |
| D.10 Multi-source queries | kết nối nguồn tưởng như lệch hướng; **+41% chất lượng câu trả lời multi-source** | b11 §MultiSource | 230–250 | V |
| D.11 The bill | **indexing 2.5× · memory 3× · query 2.4s vs 1.8s** (chỉ nhỉnh hơn); collapsing chiếm phần lớn thời gian index | b11 §Computational | 235–255 | V |
| D.12 Against non-tree designs + limits | **RAG-Fus**: fusion đa chiến lược, không giữ quan hệ, thắng query đơn giản, thua **23%** trên query quan hệ; collapsing đắt ở KG cực lớn [6,10]; multimodal mở; hướng: tối ưu collapsing · dynamic resolution · **non-parametric continual learning** [10] | b11[6,10] §NonTree | 250–270 | C |

Cụm D band: +1.900–2.400 · 补 dự trữ: b11[10] continual-learning + dynamic resolution chi tiết (80–100).

---

## 5. CỤM E — ĐỢT 9: §5.8 (b9) + §5.10 (b7)

### §5.8 Choosing the Subgraph: GNNs or Personalized PageRank — đích 1.200–1.400
| ### khối (heading b9) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| E1.1 The needle in the haystack | precision vs efficiency; multi-hop kéo quan hệ yếu [2]; **Wikidata 100M+ · BioKG** [4]; PPR breadth-first: phủ rộng, đánh đổi precision ở quy mô lớn [1] | b9[1,2,4] | 200–230 | C |
| E1.2 What a GNN learns that PageRank does not | message passing tổng hợp lân cận; node embeddings mang relational context + vị trí cấu trúc [3,6]; khác random-walk-with-restarts | b9[3,6] | 205–240 | C |
| E1.3 Three designs | **KAPING**: chung không gian nhúng triples+query, top-triples, training-free, alignment gap [1] · **GNN-RAG**: Mavromatis & Karypis 2024, GNN chấm node bằng cặp QA, LLM rút path vùng cao, huấn luyện lại khi KG đổi [1] · **SubgraphRAG**: graph attention theo connectivity + semantic [3] | b9[1,3] | 215–250 | C |
| E1.4 Against Personalized PageRank | subgraph tập trung hơn, mật độ answer-evidence cao hơn; multi-hop giảm noise [6]; transparent/audit boundaries [1]; neurobiological vs structural learning | b9[1,6] | 200–235 | C |
| E1.5 The cost ceiling | **>1–5 triệu node** không thực dụng không tối ưu [4]; memory **quadratic** theo neighborhood [7]; milliseconds → PPR thực dụng hơn [1]; retraining khi update; hardware chuyên dụng | b9[1,4,7] | 210–245 | V |
| E1.6 Hybrids and sampling | **FRAG**: GNN nhận diện → PPR tinh chỉnh, modular [7] — TÁI DÙNG [37]; graph coarsening/node/edge sampling [4]; transfer learning + knowledge distillation [7]; hướng web-scale | b9[4,7] | 200–235 | C |

### §5.10 Memory Hierarchies: MemGPT, Mem0, Zep and the Long Conversation — đích 1.250–1.450
| ### khối (heading b7) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| E2.1 The evolution of LLM memory | catastrophic forgetting + continual learning [1]; parametric → non-parametric [1,3]; hệ sớm: **GPU memory tuyến tính + compute quadratic** [4,5]; nền tảng nhận thức phân cấp con người [1] | b7[1,3,4,5] | 210–240 | C |
| E2.2 Hierarchical organization | phân theo importance/recency/context [1,3]; lớp short/long/working [3,7]; mới + hay dùng ở lớp nhanh, cũ nén chậm [3]; selective retention + compression [4,8]; **timestamping** → tracking thời gian [3] | b7[1,3,4,7,8] | 215–245 | C |
| E2.3 HippoRAG's counterpoint | index sinh học thay phân lớp tường minh [2]; chống catastrophic forgetting theo mẫu não [2]; linh hoạt ngữ nghĩa nhưng tốn duy trì [2] — bắt cầu §5.3/§5.9 | b7[2] | 195–225 | C |
| E2.4 The real differences | explicit categorization + temporal markers vs implicit semantic index [1,2]; predictable paths vs patterns phức tạp [2]; **consolidation thresholds + recall layers cấu hình được** [4,8] | b7[1,2,4,8] | 210–240 | C |
| E2.5 Single-user suitability | editorial workflow:recall quyết định ở thời điểm cụ thể [3]; temporal precision quý khi trình tự quan trọng ngang ngữ nghĩa [3,6]; predictable production [4,8]; **Mem0 tích hợp nhanh overhead tối thiểu · Letta quản lý tinh vi · Zep temporal knowledge anchoring** [3,4] | b7[3,4,6,8] | 215–245 | C |
| E2.6 Limits and hybrids | scale exponential theo tương tác [4,5]; nén/retention phức tạp hoá chọn giữ-gì [8]; personalization cần cấu hình nhiều [3,6]; hướng: kết hợp hierarchical + index [1,2] | b7[1,2,3,4,5,6,8] | 210–240 | C |

Cụm E band: +1.700–2.100 · 补 dự trữ: b9[4,7] sampling + distillation chi tiết (100–140) · b7[1,2] tighter LLM-memory coupling (60–80).

---

## 6. CỤM F — ĐỢT 10: §5.11 (b3) + §5.12 (chốt)

### §5.11 The Silent Cascade: Error Propagation in Automatic Graph Construction — đích 3.400–3.600 (dài nhất chương)
| ### khối (heading b3) | nội dung bắt buộc | trích | ước từ | ƯU |
|---|---|---|---|---|
| F1.1 The cascade problem | pipeline NER → relation extraction → integration; manual có human oversight từng khâu, automated lỗi chảy tiếp nối [1]; **NER 85–90% chuẩn / rơi 60–75% domain phức tạp** [3]; **relation 70–80%, tệ hơn với implicit/commonsense** [4]; integration không reconciliation → mâu thuẫn tồn tại [3]; đồ thị có vẻ lành nhưng sai thực tế [1] | b3[1,3,4] | 560–600 | V |
| F1.2 How errors travel through RAG | retrieval: embedding không phân được đúng/sai, mọi thứ đồng đẳng tin cậy [5]; sai trông semantically plausible [8]; generation: LLM dựng suy luận trên nền sai [2]; **confidence gap**: low-confidence nhập như verified [8]; temporal: thông tin lỗi thời [6] | b3[1,2,5,6,8] | 570–610 | C |
| F1.3 Temporal-causal consistency | node mang timeframe/time interval [6]; 2020 vs 2024 treatment protocols; causal: B không thể sau A nếu A là điều kiện [6]; kỹ thuật: NER nhận diện biểu thức thời gian + relation extraction tường minh temporal/causal [6]; retrieval ràng buộc thời gian; conflict resolution theo temporal proximity/causal/source credibility [6]; tăng chi phí tính toán [6] | b3[6] | 570–610 | C |
| F1.4 Hybrid verification | multi-tiered cross-reference nguồn tin cậy/human-verified [1,4]; domain-specific benchmarks [4]; tập trung verify mục high-impact/high-uncertainty [4]; multimodal KG: kênh xác nhận độc lập + cross-modal validation [10]; confidence-aware retrieval: ranking kết hợp similarity + confidence [1,4]; feedback loop cải thiện extraction [1]; adaptive verification [4] | b3[1,4,10] | 570–610 | C |
| F1.5 The price of verification | **+300–500% thời gian xây dựng** [2]; tự động có đạt độ tin của human? [5]; chuẩn hoá confidence metric khó [2,8]; **validation trap**: verify theo kho cũ củng cố bias [5]; verification scale tệ theo KG lớn [8]; tranh cãi transparency với user [2]; knowledge evolves nhanh hơn verify [6] | b3[2,5,6,8] | 570–610 | V |
| F1.6 Where this goes | self-correcting LLM+KG: LLM phát hiện bất nhất → trigger verify + update [3]; domain protocols (healthcare multi-layered) [7]; multimodal cross-validation [10]; confidence đa chiều (source credibility · temporal relevance · consensus) [1,4]; hardware/graph processing [2]; human-AI collaboration [4]; ứng dụng healthcare/scientific/financial [7] | b3[1,2,3,4,7,10] | 570–610 | C |

### §5.12 The Rest of the Intervention Map — đích 500–700 (chốt + transition ch6)
| nội dung bắt buộc | trích | ước từ |
|---|---|---|
| Chốt sổ chương: cấu trúc mua được gì (đủ 11 hệ + hiện tượng cascade) và trả bằng gì (index bills · rigidity · verification 300-500%) — giọng "ledger" công thức sách | tổng hợp ch5 (không trích mới) | 250–350 |
| Transition ch6 Self-Reflection: khi cấu trúc đã đúng mà trả lời vẫn sai → hệ phải tự nhận ra; hứa từ ch0 §1.8 ("Chapter 6 lets the system reflect") + nối từ §5.11 verification loop (self-correcting chính là mầm của ch6) | b3[3] + ch0 hứa | 250–350 |

Cụm F band: +2.500–2.900 · 补 dự trữ: b3[2] specialized hardware/graph databases (80–100) · b3[5] standardized eval metrics + ethics + accessibility (100–140) · b3[7] domain protocols chi tiết (60–80).

---

## 7. TỔNG KIỂM TRA ĐỊCH

- Skeleton đợt 2 (5.290–6.100) + 6 cụm (+13.600–16.100) = **18.890–22.200** ≥ sàn 18.000,
  khớp đích thiết kế 19.100–22.900 của kế hoạch (chênh nhỏ do floor skeleton; đích từng
  khối cộng lại 20.100–22.500 — bảng 2.3 là chuẩn đối chiếu cuối).
- 补 dự trữ tổng: ~1.000–1.300 từ đánh dấu "补" trong 6 cụm — chỉ giãn khi CỔNG SÀN đợt 11
  đo < 18.000 (đợt 11b), không tiêu trước.
- 77 khối ### map 68 heading gốc (b3 6 khối lớn gộp ~500-600 từ/khối; b11 12 heading + b4
  Abstract/Conclusion hợp nhất) — mọi heading con bài gốc có khối tương ứng khi nguồn hỗ trợ.
- Phụ hệ tầng đoạn + X hàng đã có vị trí từng câu ở cards-internal ch5 — đợt 2 viết baseline,
  đợt 5–10 giữ mức, đợt 8/11 rà lại.

*Đợt 1 KHÔNG ghi DB body — sản phẩm: cards-internal.md phần ch5 + file này + dump
c5-r0-bodies/refs/appendices/structure + a01–a11. Đợt 2 đọc file này làm input.*

---

## 8. ĐỢT 4 BỔ SUNG (15/12/2026 — rà biên tập viên + card-check vòng 1 → ghi đúng cụm)

Kết quả rà: c5-r3-review.md (219 điểm đối chiếu claim 11 bài · numcheck 32/32 probe · 0 số bịa ·
6 vá trích dẫn P1–P6 đã ghi DB c5-r3-patch.mjs · body 6.374→6.375). Các mục dưới đây là việc
DÀNH cho đợt mở rộng (KHÔNG phải lỗi body):

- **Cụm A (đợt 5)**:
  - Khối A2.6 khi giãn thêm câu baseline **RAPTOR ô 11 Scal** từ a08: "RAPTOR's recursive
    processing introduces computational complexity that may limit scalability for extremely
    large corpora [1]" → trích [88] (~40–60 từ) — card-check vòng 1 đánh dấu ô mỏng duy nhất
    của 127 ô F (126/127 đạt baseline).
  - Khối A1.6 khi giãn xử mệnh đề multi-agent "agents sharing one hierarchy keep consistent
    domain concepts in collaborative planning" (hiện là văn tổng hợp KHÔNG trích): nguồn thật
    b1[13] LRPLAN NGOÀI References [1]–[108] — quyết 1 trong 2: (a) giãn khối bằng nội dung đã
    trích [65, 68] và viết lại mệnh đề theo đúng phạm vi nguồn đã có; (b) softened mệnh đề
    thành văn kết nối sách. KHÔNG tự ý thêm [109] (key-map đợt 3: đợt mở rộng trích thẳng số,
    không thêm nguồn mới).
- **Cụm B (đợt 6)**: B2.5 giãn ô 15 HippoRAG 2 theo a10 dòng "In empirical evaluations,
  HippoRAG 2 has shown superior performance in maintaining knowledge over time, with reduced
  degradation… compared to both the original HippoRAG and standard RAG systems [1]" → trích
  [87] (baseline hiện chỉ mức "empirical evaluations" văn xuôi).
- **Cụm C (đợt 7)**: tùy TB — financial-domain claim §5.5 hiện trích [3] (a06 [7] treo trong
  refs b6 — lỗi nguyên liệu, đã ghi sổ review E-P5); nếu muốn trích đúng "use-case" có thể
  cân nhắc [74] theo a06 dòng 70 ("manufacturing, finance… use cases [4]") khi giãn C2.6 —
  để TB quyết khi duyệt đợt 7.
