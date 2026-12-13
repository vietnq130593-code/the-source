# WORKLIST PHASE 3 — ch2 Fusion (§3.1-§3.5 · body 9.307 từ)

Khuôn như Phase 1. Ô F đối chiếu cards-internal.md (ch2A). REVIEW 13/12/2026: anchor
W1/W6 sẵn 1x; W2/W3/W4/W5/W7 hoá mảnh 1x (wlreview5.mjs/wlreview7.mjs). Đặc thù chương:
đây là chương "operator" — câu 2-pha của card phải nói đúng: các retriever giữ index
riêng_build offline, fusion là pha online thuần sau khi các list đã có.

**W1 · RRF trace + scaling + golden + 2-pha — §3.2, chèn sau câu mở "…Reciprocal Rank Fusion (RRF) is that operator, and its entire mechanism fits in one line: convert each item's position in each list to a reciprocal value and sum."**
- Tiêu chí: 3 TwoPhase · 4 Trace · 5 Chunk (1 câu "indifferent to what the lists index") ·
  11 Scal · 15 Golden
- Nội dung: (a) 2-3 câu trace 1 query: question → chạy SONG SONG 3 retriever (dense +  sparse/BM25 + multi-query biến thể) → 3 danh sách xếp hạng riêng → mỗi vị trí lấy 1/rank
  → cộng qua các list → danh sách hợp nhất top-k; (b) 1 câu 2-pha: mỗi retriever giữ
  index riêng_build offline; RRF chỉ tồn tại ở pha query — không có "RRF index"; (c) 1 câu
  đơn vị bất kỳ: operator thờ ơ với việc list index cái gì (chunk/tài liệu/đỉnh đồ thị —
  nối §4); (d) 1-2 câu scaling: bền với chênh dài list + outlier vị trí khi corpus lớn
  (rank-space nén — đúng nguồn "robust to variations in list length"); (e) 1-2 câu golden:
  chuẩn mực kiểm trên TREC evaluations (đúng chú giải [56] — chú giải đã ghi "on TREC
  evaluations" — lấy nguyên vẹn).
- Nguồn: ch2#A1 full + chú giải [56].
- Ước: ~180 từ.

**W2 · Weighted RRF trace + sweet spot + chi phí học — §3.3, chèn sau cụm "…multiplier of trust…" (anchor 1x; W9 đợt 8 đã có gloss; đọc 2 câu kế cận trước khi viết)**
- Tiêu chí: 3 TwoPhase · 4 Trace · 8 Latency · 9 Cost · 12 Sweet
- Nội dung: (a) trace 2-3 câu: query → các stream giữ list riêng → mỗi list nhân trước
  bằng trọng số tin cậy của stream đó → cộng reciprocal có trọng số → danh sách hợp lệ
  theo mức tin; (b) 1 câu 2-pha: trọng số static nằm chỗ nào trong vòng đời (học offline
  trên tín hiệu quá khứ; dynamic cho phép chỉnh online theo query); (c) 1-2 câu chi phí:
  học/điều chỉnh trọng số tốn tín hiệu + nhãn — chi phí muộn hơn chi phí inference; (d) 1
  câu sweet spot: nguồn lệch chất lượng biết trước (clinical sparse-dense [57] — truy vấn
  thuật ngữ chính xác vs ngữ nghĩa).
- Nguồn: ch2#A2 full + chú giải [57].
- Ước: ~120 từ.

**W3 · Cross-modal RRF 2-pha + trace — §3.4, chèn sau câu mở "…Everything above assumed the streams were all text…" (anchor 1x — câu đầu §3.4; 4 nhắc cross-modal + 16 modality trong chương; đọc 2 câu kế cận)**
- Tiêu chí: 3 TwoPhase · 4 Trace
- Nội dung: 3 câu: offline: index riêng mỗi modality (văn bản dense; bảng/KG-embedding
  riêng; đặc trưng thị giác); online: 1 query sinh stream truy vấn mỗi kho modality →
  RRF hợp nhất (không cần điểm chung modality — chính là lý do rank-based hợp hơn score
  fusion ở đây); trace: câu hỏi về biểu tượng y khoa → stream văn bản + stream ảnh → hợp
  nhất top-k.
- Nguồn: ch2#A3 full (39 nhắc).
- Ước: ~80 từ.

**W4 · Hybrid determinants 2-pha preprocessing — §3.5, chèn sau câu "…hybrid systems inherit and can amplify the biases of both streams…" (anchor 1x; đọc 2 câu kế cận)**
- Tiêu chí: 3 TwoPhase · 4 Trace
- Nội dung: 2-3 câu: cả hai index (sparse + dense) dựng offline nhưng preprocessing phải
  ăn khớp CHO CẢ HAI (tokenization/stop-word/stemming tối ưu cho BM25 không phá embedding —
  đúng dòng nguồn "must be optimized for both retrieval methods"); trace 2 câu: query →
  song song BM25 (khớp thuật ngữ) + dense (khớp nghĩa) → RRF → top-k.
- Nguồn: ch2#A5 full (34 nhắc).
- Ước: ~70 từ.

**W5 · Bandit-RAG sweet spot + chi phí khám — §3.2, chèn sau câu "…treats the choice of where to draw evidence as an exploration problem… [81]" (anchor 1x — cuối cụm bandit/non-stationary đợt 5; đọc 2 câu kế cận)**
- Tiêu chí: 8 Latency · 12 Sweet
- Nội dung: 2 câu: sweet spot corpus phi đứng (news/compliance — mục cập nhật liên tục
  khiến static weighting lỗi thời từng ngày); chi phí: exploration trả dần — bandit mất
  vài lượt truy vấn "thử" chiến lược kém trước khi hội tụ (regret).
- Nguồn: chú giải [81].
- Ước: ~40 từ.

**W6 · De-TarDis sweet spot — §3.2, chèn sau câu "…In drug safety, the De-TarDis database fuses off-target, promiscuity and adverse…"**
- Tiêu chí: 12 Sweet
- Nội dung: 1 câu: sweet spot dược lý — hợp nhất đa nguồn bằng rank khi các nguồn không
  có thang điểm chung (chính là minh chứng RRF ngoài retrieval).
- Nguồn: chú giải [59].
- Ước: ~25 từ.

**W7 · mmRAG golden slice — §3.3 (đợt 8 W2+W6 đã có modular + standardised benchmark), chèn 1 câu sau cụm "…score retrieval per modality and per source type [18]…" (anchor 1x)**
- Tiêu chí: 15 Golden
- Nội dung: 1 câu: hình dáng bộ test đúng: slice theo cặp (modality × loại nguồn) — chấm
  retrieval riêng từng slice thay vì tổng gộp (đúng mức [18]).
- Nguồn: chú giải [18].
- Ước: ~25 từ.

Không đụng: STAR-RAG (card chính đã đủ đợt 8 W1), ToR-RAG/TagRAG (Phase 4 owns §3.6+).

---

# ĐỢT 7H — 4 mục ch2 Fusion (13/12 · theo cards-7sys-plan.md · chạy TRƯỚC Phase 3)

Thực hiện trong phiên 7H-2 (khuôn 8 bước). Câu chèn KHÔNG kèm trích [n] mới — trích sẵn ở
câu lân cận làm neo. Anchor đã dò 1x trong body 13/12 (cards-7sys-context2.mjs /
-anchors.mjs) — verify lại 1x khi thực thi. Mọi số từ bài gốc nạp DB 13/12.

✓ ĐÃ THỰC THI 7H-2 (13/12, phiên 7H-2 ch2 — khuôn 7H-1): H1-H4 ghi DB — body ch2 9307 →
10139 từ (+832; H1 195 + H2 187 + H3 72 + H4 196 từ), trích giữ nguyên 204 (0 [n] mới),
KG-Anchored/Talk2Doc/TriRAG/InfraRSI mỗi tên đúng 1 lần + SkinMind 2 (tên + SkinMind-KG)
— lần đầu vào body ch2; verify 78/78 PASS (cards-7h2-dump/-draft-build/-finalize/-verify/
-restore.mjs — guard idempotent + rollback sẵn; phần còn lại byte-identical backup).
Lưu ý riêng: origin KG-Anchored (đại học + chương trình lưới) KHÔNG lặp ở ch2 — đã ghi ở
ch1 §2.5 đợt 7H-1 (nguyên tắc 1.2 plan); +832 vs band ước 440-510 → 5 card chính dày
(9-14 ô F, mọi số đặc thù đối chiếu bài gốc) — nội dung quyết định.

**H1 · KG-Anchored RAG card chính (14 ô F) — §3.2, chèn sau câu "…KG-anchored systems fuse knowledge-graph streams with topic-modelled document streams for professional corpora such as power-system documentation, where the structured stream carries domain-specific trustworthiness the flat one cannot certify [41]." (anchor 1x "the structured stream carries domain-specific trustworthiness the flat one cannot certify"; trước câu "And the direction the sources themselves point down…")**
- Tiêu chí: 1 · 2 · 3 · 4 Trace · 5 · 6 · 8*/9* (gián tiếp) · 10 · 11 · 12 · 13 · 14 · 15
- Nội dung: (a) gọi tên + origin 1 câu: KG-Anchored RAG (South China University of
  Technology, chương trình China Southern Power Grid) sinh ra vì 2 bệnh của GraphRAG
  thường trên tài liệu chuyên ngành: semantic dilution (cosine trung bình cặp tài liệu
  0.8062 — không còn phân biệt) + topological drift (đồ thị ban đầu 2.556 node/272 cạnh,
  87.87% node cô lập — traversal không còn gì để đi); (b) 2 pha: offline đắt 1 lần/corpus
  revision — skeleton refinement lọc 255 node top-20% (degree × IDF) + semantic attachment
  bằng BERTopic: Knowledge Attachment Matrix K = D-T × T-S (gắn tài liệu vào skeleton qua
  topic membership mềm, thay vì cạnh trực tiếp giòn); online nhẹ — softmax sharpening
  (τ=0.5) phân cực thuật ngữ domain → coordinate mapping (query vector × K) → PageRank
  structural resonance trên đồ thị cục bộ top-15; (c) trace 1 câu: query về điều khoản
  vận hành lưới → khơi trừu tượng → rơi bản đồ neo → resonance nâng đúng đơn vị;
  (d) số: faithfulness 0.3835 · context precision 0.4400 · nDCG@5 0.6480 trên 8 tài
  liệu/122 đơn vị (GraphRAG-Local chỉ 0.1209/0.1769); bỏ resonance → faithfulness sụp
  0.1074 — bước resonance (không phải matrix) gánh precision; (e) 1-2 câu sweet +
  hạn chế: sweet spot = tài liệu trộn spec chặt + nguyên lý rộng; limit = medium-scale
  (8 tài liệu/122 chunk), skeleton dùng chỉ số thống kê thiết kế tay, chưa kiểm đa ngôn ngữ.
  KHÔNG lặp ý câu sẵn (fusion 2 stream + trustworthiness).
- Nguồn: bài gốc KG-Anchored nạp DB 13/12 (MDPI Electronics 15(11):2362 — đầy RAGAS +
  ablation + hyperparam + 6 baseline).
- Ước: ~140-160 từ.

**H2 · Talk2Doc card chính (11 ô F) — §3.3, chèn sau câu "…the clinical knowledge graphs carried information with higher verifiability and fewer contradictions than the general medical texts, so the weighting was rewarding an actual quality difference, not a stylistic preference [61]." (anchor 1x "the weighting was rewarding an actual quality difference"; cùng ¶ khối "gains from weighting"; KHÔNG lặp 34%/verifiability/routing đã có trong ¶)**
- Tiêu chí: 1 · 2 · 3 · 4 Trace · 5 (subgraph = đơn vị) · 6 (weighted scoring + weights
  làm routing, không router riêng) · 12 · 13 · 14 · 15 (7/8/9/11 N hợp lệ — card nội bộ)
- Nội dung: (a) gọi tên + origin: Talk2Doc (Asad Khan và đồng sự, International Conference
  on Intelligent Computing, Ningbo 7/2025) — hệ QA bệnh nhân trên đối thoại/issue-ticket
  tích lũy dài; (b) 2 pha: offline — dựng weighted KG TRỰC TIẾP từ câu hỏi bệnh nhân: giữ
  cấu trúc intra-issue (symptom → clarification → resolution trong 1 ticket) + liên kết
  inter-issue giữa ticket (cùng bệnh nền, khác cách diễn), CẠNH MANG TRỌNG SỐ quan hệ;
  online — lấy subgraph quanh symptom, ghép structural context, LLM sinh câu trả lời;
  (c) 1 câu: trọng số biên làm per-query routing ngay tại retrieval — không cần router
  riêng (nối ý "routing device" sẵn ở trên nhưng không lặp lại nó); (d) metric battery:
  NDCG + Recall đa cutoff + MRR (retrieval) cùng BLEU/METEOR/ROUGE (generation) — thiết kế
  chấm cả 2 nửa để quy công về retrieval qua cấu trúc; (e) 1-2 câu sweet + hạn chế: sweet
  spot = symptom-related queries (class hưởng lợi; câu hỏi hành chính/thanh toán không
  chắc); hạn chế — abstract không báo latency/token cost/KG construction time, chất lượng
  graph chặn chất lượng câu trả lời (graph phải well-formed).
- Nguồn: bài gốc Talk2Doc nạp DB 13/12 (ICIC 2025 poster vol.IV).
- Ước: ~140-160 từ.

**H3 · TriRAG định danh 1-2 câu — §3.3, chèn sau câu "…Weighted fusion lets domain-specific triples out-prioritise general documents in Ayurvedic medicine, industrial failure analysis and IoT security compliance, domains where the reliable source is structured and the noisy one is flat [62, 63, 64, 44]." (anchor 1x "domains where the reliable source is structured and the noisy one is flat")**
- Tiêu chí: 2 Lineage-mảnh + 5-mảnh (triple = unit; card chính ở ch3 §4.2)
- Nội dung: 1-2 câu: những triple đang thắng thế đó là đơn vị truy xuất của TriRAG —
  quan hệ subject-predicate-object nguyên tử, trích offline và index như tài liệu (vector
  store over facts), theo thiết kế của Hongzhi Zhang và Omair Shafiq (ICSC 2025, bản mở
  rộng IJSC 10/2025); vì mỗi triple khẳng định đúng một quan hệ, stream cấu trúc ít nhiễu
  hơn stream phẳng ngay từ tầng đơn vị. KHÔNG lặp số/eval (thuộc card chính §4.2).
- Nguồn: bài gốc TriRAG nạp DB 13/12.
- Ước: ~40-50 từ.

**H4 · SkinMind card chính (10 ô F) — §3.4, chèn sau câu "…dermatology AI fusing textual patient histories with visual examination results — the two evidence streams a diagnosis actually rests on — is the application the harmony research is for [65]." (anchor 1x "is the application the harmony research is for"; trước heading §3.5; KHÔNG lặp modality-weighting đã sẵn §3.3)**
- Tiêu chí: 1 · 2 (agentic RAG) · 3 · 4 Trace (probing loop) · 5 (KG schema đa modal) ·
  10 · 12 · 13 · 14 · 15 (6/7/8/9/11 N hợp lệ)
- Nội dung: (a) gọi tên + origin: SkinMind (Jing Hao và đồng sự, 11/2026) — hiện thân
  ứng dụng đó; (b) 2 pha: offline — SkinMind-KG dựng từ 62 triệu token guideline/textbook
  da liễu + 423.000 ảnh theo schema bác sĩ da liễu → 1.0 triệu node/2.0 triệu cạnh (thống
  nhất text + quan hệ + ảnh trong một đồ thị duy nhất) + cơ chế ghi xung đột nguồn (mâu
  thuẫn được ghi lại, không lấy trung bình); online — orchestrator + policy model probing
  qua 8 graph-probing tools phân tầng: identify entities → inspect nodes → traverse
  relations/paths → retrieve text + visual evidence; progressive disclosure chọn
  modality + granularity theo câu hỏi, để lại query-specific evidence subgraph làm bằng
  chứng truy được; (c) 1 câu số: +8.70 điểm (GPT-5.4-mini) / +8.89 điểm (Gemini-2.5-Flash)
  trên 6 VQA benchmark so với direct answering — gain quy về evidence-seeking, không phải
  generator mạnh hơn, và giữ qua 2 policy model khác họ; (d) 1-2 câu hạn chế: đầu tư
  offline lớn theo domain (graph da liễu riêng); latency profile KHÁC LOẠI — orchestration
  loop thay vì 1 lượt retrieval, chỉ trả lời trên phân phối câu hỏi mà chứng cứ thật sự
  phân tán + đa modal.
- Nguồn: bài gốc SkinMind nạp DB 13/12 (arXiv 2611.08935).
- Ước: ~120-140 từ.

Không đụng 7 hệ ở chỗ khác của Fusion (ch2 §3.7 [76,77] giữ trích thuần — ý câu sẵn đã
đủ; PseudoAct [49,29] §3.8 thuộc ch2b H1).

**TỔNG PHASE 3: 7 mục cũ, +540-660 từ. ĐỢT 7H Fusion: 4 mục — ĐÃ THỰC THI 13/12, thực tế +650 từ (4 card).**
