# WORKLIST PHASE 1 — ch0 The RAG Evolution Map (§1.1-§1.8 · body 6.491 từ)

REVIEW 13/12/2026 (TB chỉ thị "review lại worklist trước"): 12/12 anchor đã verify nguyên
văn — mỗi mảnh match đúng 1 lần trong body, đúng § khai (script cards-r0-wlreview.mjs).
Đã vá: W6 đổi khía cạnh (chi phí-pha) để không trùng ch2b-W4 (card chính TagRAG §3.6).

Khuôn: mỗi mục = 1 chỗ chèn; câu chèn viết TIẾNG ANH, giọng đúng thể đoạn (quy tắc mục 6
cards-program-plan.md); chỉ đụng vị trí dưới đây, không di chuyển câu có sẵn. Ô F/P đối
chiếu cards-internal.md (ch0). Anchor = mảnh câu tìm trong body (grep xác định duy nhất).

**W1 · REALM/RETRO/FiD (đặc trưng pre-modern) — §1.2, chèn sau câu "…REALM and FiD then demonstrated that retrieval augmentation …" (và cụm RETRO kế cận)**
- Tiêu chí: 3 TwoPhase · 4 Trace · 8 Latency · 9 Cost · 15 Golden (gộp 3 hệ, 1 cụm ~150 từ)
- Nội dung: (a) 2-pha đúng nghĩa tiên đề: REALM/FiD tích hợp retrieval vào BƯỚC INFERENCE
  (không phải pipeline ngoài) — khác hẳn RAG hiện đại tách retrieval ra ngoài model; (b)
  1 query đi qua: embed → retrieve k passages từ index Wikipedia → encoder fuser (FiD
  decoder đọc đồng thời; REALM masked-LM cập nhật belief); (c) chi phí: inference đắt vì
  mỗi token sinh ra đều kéo retrieval dọc theo (REALM refresh retrieval theo step; FiD
  đọc 100 passage 1 lần — chênh lệch chi phí chính là bài học kiến trúc); (d) benchmark
  era: TriviaQA/NQ-style open-domain QA (chỉ nói đúng mức nguồn nhắc).
- Nguồn: ch0#A2 (The Foundations and Superseded Ideas of Pre-Modern RAG, 2020-2022) full.
- Ước: ~150 từ.

**W2 · RETRO passage units — §1.2, chèn sau câu "…RETRO introduced the concept of retrieving and incorporating…"**
- Tiêu chí: 5 Chunk · 13 Fail
- Nội dung: 2 câu: đơn vị passage (chunk-of-corpus catalogue lạnh — 2 nghìn tỷ passage
  TR-3 của RETRO nếu nguồn nhắc đúng con số; nếu không — nói "billion-scale passage
  catalogue" đúng mức); hạn chế: retrieval theo lượt backward, degradation khi corpus lỗi
  thời.
- Nguồn: ch0#A2 + chú giải refs tương ứng.
- Ước: ~45 từ.

**W3 · GraphRAG 2-pha cho ví dụ Leiden — §1.5, chèn sau câu "…Consider GraphRAG with Leiden community detection. Deployed as a pre-retrieval intervention…"**
- Tiêu chí: 3 TwoPhase · 5 Chunk (chỉ 2 câu — card sâu GraphRAG thuộc chương 5 kế tiếp)
- Nội dung: offline: trích thực thể/quan hệ bằng LLM qua toàn corpus + Leiden gom community
  + tóm tắt từng community (chi phí indexing lớn — con số nếu chú giải có); online: query
  → chọn community liên quan → đọc tóm tắt thay duyệt đỉnh thô. Việc gì ở pha nào quyết
  định nửa chi phí của hệ.
- Nguồn: ch0#A1 + chú giải GraphRAG refs (đối chiếu Appendix trước khi viết số).
- Ước: ~60 từ.

**W4 · STAR-RAG sweet spot + latency — §1.3, chèn sau câu "…STAR-RAG coordinates semantic and topological information wh…" (đợt 8 W1 đã có cơ chế + 28%/22%)**
- Tiêu chí: 8 Latency · 12 Sweet
- Nội dung: 2 câu: sweet spot = graph expansion ồn ào multi-hop (y học/bản thể — mức
  chú giải [6]); overhead 22% là giá trả thường trực ở runtime cho chấm điểm kép
  semantic+topological — câu nối với con số đã có.
- Nguồn: chú giải [6].
- Ước: ~40 từ.

**W5 · CommunityKG-RAG community layer làm cấu trúc index — §1.3, chèn sau câu "…CommunityKG-RAG demonstrated that community structures — the…"**
- Tiêu chí: 5 Chunk · 12 Sweet
- Nội dung: 2 câu: community = tầng gom thực thể liên quan thành neighbourhood truy xuất
  được trước khi pairwise (cấu trúc indexing thô của hệ); sweet spot zero-shot
  fact-checking kiểm chứng claims chéo nguồn (đúng chú giải [5]).
- Nguồn: chú giải [5].
- Ước: ~40 từ.

**W6 · TagRAG 2-pha (khía cạnh chi phí-pha, KHÔNG trùng ch2b-W4) — §1.4, chèn sau câu "…TagRAG attacks the fragment-level problem from the opposite …"**
- Tiêu chí: 3 TwoPhase · 9 Cost
- Nội dung: 1 câu duy nhất, khía cạnh khác card chính §3.6: tag tree là tài sản thuần
  offline — chỉnh taxonomy là chi phí re-ingestion chứ không phải trễ query; phía query
  chỉ còn tag lookup rẻ. (Cơ chế cascade "khớp tag trước khi rơi vào retrieval đắt"
  viết đúng 1 lần ở §3.6 — ch2b W4 owns.)
- Nguồn: chú giải [10].
- Ước: ~30 từ.

**W7 · Think-on-Graph 2.0 lineage — §1.4, chèn sau câu "…Think-on-Graph 2.0 goes further and lets the knowledge graph…"**
- Tiêu chí: 2 Lineage
- Nội dung: 1 câu: ToG 2.0 dịch retrieval có hướng dẫn thành hành vi agentic — agent duyệt
  đồ thị theo bước quyết định riêng (nối nguyên tắc intervention-point của §1.5).
- Nguồn: ch0#A1 + chú giải ToG.
- Ước: ~25 từ.

**W8 · TruthfulRAG sweet spot + failure mode — §1.4, chèn sau câu "…TruthfulRAG exists for the problem the others assume away: s…"**
- Tiêu chí: 12 Sweet · 13 Fail
- Nội dung: 2-3 câu: sweet spot = hệ đa modal khi nguồn chứng cứ mâu thuẫn nhau; failure
  mode đặc trưng: xung đột cross-modality không được phân xử sẽ lan thành hallucination
  đa modal (symptom→root: mô hình tự tin theo modal mạnh hơn, không phải đúng hơn).
- Nguồn: ch0#A5 + chú giải [13].
- Ước: ~55 từ.

**W9 · StructuGraphRAG 2-pha + sweet spot — §1.4, chèn sau câu "…StructuGraphRAG builds knowledge graphs directly informed by the so…"**
- Tiêu chí: 3 TwoPhase · 5 Chunk · 12 Sweet
- Nội dung: 2-3 câu: offline: dựng KG TRỰC TIẾP từ tài liệu nguồn giữ provenance (đường
  về tài liệu gốc luôn truy được); sweet spot: domain đòi provenance (y tế/pháp lý/nghiên
  cứu) — khả năng truy nguồn câu trả lời là tính năng, không phải phụ kiện.
- Nguồn: ch0#A1.
- Ước: ~50 từ.

**W10 · LazyGraphRAG chi phí hoãn — §1.5, chèn sau câu "…And systems such as LazyGraphRAG and StructRAG, which select their knowledge representation according to the task at hand…"**
- Tiêu chí: 3 TwoPhase · 8 Latency · 9 Cost
- Nội dung: 2 câu: lazy = hoãn tóm tắt community sang lúc query (indexing rẻ, runtime trả
  nợ); biểu đồ chi phí đảo pha: gì trả trước (indexing) vs gì trả theo lượt (query) — đúng
  bản chất "lazy" của chú giải.
- Nguồn: chú giải LazyGraphRAG (refs ch0).
- Ước: ~40 từ.

**W11 · mKG-RAG indexing đa modal — §1.5, chèn sau câu "…The recent arrival of systems such as mKG-RAG, integrating multimodal knowledge graphs for knowledg…"**
- Tiêu chí: 5 Chunk · 12 Sweet
- Nội dung: 2 câu: KG đa modal làm cấu trúc index (thực thể ghép hình-bảng-văn bản
  cùng phố); sweet spot tri thức y khoa đa modal.
- Nguồn: chú giải [15].
- Ước: ~35 từ.

**W12 · MemOnce lineage + chi phí — §1.6, chèn sau câu "…Long-term-memory architectures such as MemOnce, which maintain reusable memory states for future in…"**
- Tiêu chí: 2 Lineage · 9 Cost · 12 Sweet
- Nội dung: 2 câu: tầng memory-centric (trạng thái dùng lại — token trả một lần, truy
  xuất lặp lại rẻ); sweet spot workload truy vấn lặp/tái dụng tri thức.
- Nguồn: ch0#A4 + chú giải [23].
- Ước: ~35 từ.

**TỔNG PHASE 1: 12 mục, +530-610 từ** (đoạn ch0 band 550-800 — thực tế chi tiết hóa thấp
hơn do các hệ phụ đã có 1 câu từ đợt trước; chỉ còn tầng 2-pha/trace/sweet-spot đúng mức
chú giải).

Ghi chú ĐỢT 7H (13/12): ch0 có **0 mục 7H** — không hệ nào trong 7 hệ (Talk2Doc · TriRAG ·
SkinMind · MemFolder · PseudoAct · KG-Anchored · InfraRSI) có trích [n] hay chủ đề nhà ở
ch0; không tạo name-drop mới (quyết định cards-7sys-plan.md mục 2).
