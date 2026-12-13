# DRAFT PHASE 1 — CH0 "The RAG Evolution Map" (13/12/2026)

11 đoạn chèn (W1–W9, W11, W12) · **W10 LazyGraphRAG BỎ** — quét nguồn Phase 0 cho 0 evidence
(hỗ trợ `···············` trong cards-source-support.md; chỉ 1 nhắc trong bài gốc A5, không có
gốc chi phí hoãn; không chú giải riêng) → tiêu chí 3/8/9 ghi "nguồn không hỗ trợ", không bịa.

Khuôn: mỗi mục = chèn SAU câu anchor (verify 1 lần trong body); câu chèn tiếng Anh, đúng thể
đoạn, mở nối câu trước, khép trôi sang câu sau; mọi mảnh nguyên văn chỉ ở mức nguồn (bài gốc
A1/A2/A4/A5 + chú giải [4][5][6][10][12][13][15][23]); KHÔNG đụng đánh số (tái dùng [1] [4] [5]
[6] [7, 8] [10] [12] [13] [15] [23] đã có sẵn trong body/refs).

Chi tiết bỏ vì nguồn không nêu (đã ghi log): "index Wikipedia", "FiD đọc 100 passage",
"TriviaQA/NQ", "REALM refresh retrieval theo step" (W1); "2 nghìn tỷ passage TR-3",
"degradation khi corpus lỗi thời" (W2); "tóm tắt từng community + chi phí indexing lớn"
(W3 — chỉ giữ 2-pha offline/online mức A5); "y học/bản thể" + số 28%/22% (W4 — số đã thuộc
card chính ch2 §3.2); "sweet spot y khoa đa modal" (W11); chi phí hoãn lazy (W10).

---

**W1 · REALM/RETRO/FiD · §1.2 · sau câu "…while FiD explored the use of multiple retrieved passages to improve performance on complex questions."**
Tiêu chí 3 TwoPhase · 4 Trace · 8 Latency · 9 Cost · 15 Golden · Nguồn ch0#A2 · ước ~135 từ.

> What separates these designs from the pipelines later in this book is where retrieval lives: inside the inference step itself, part of the model's computation rather than a stage bolted around it. Walk one open-domain question through them: the question is encoded, passages are pulled from the external collection as part of answering, and the answer is conditioned on what comes back. The cost side follows from the placement: because retrieval runs at inference time, every answer pays it, and the era's systems struggled to efficiently identify and use the most relevant passages from the large repositories they consulted. Their evaluation world was correspondingly narrow — open-domain question-answering benchmarks and knowledge-intensive tasks, the datasets on which Lewis's RAG, REALM, and FiD were validated [1].

**W2 · RETRO passage units · §1.2 · sau câu "…setting the stage for the field that followed [1]."**
Tiêu chí 5 Chunk · 9 Cost · Nguồn ch0#A2 · ước ~35 từ.

> The unit underneath that mid-generation retrieval is the passage — text cut from the corpus into self-contained chunks — and the cost rides the writing process: retrieval is paid continuously across generation rather than once per query [1].

**W3 · GraphRAG 2-pha ví dụ Leiden · §1.5 · sau câu "Consider GraphRAG with Leiden community detection."**
Tiêu chí 3 TwoPhase · 5 Chunk · Nguồn ch0#A5 + [7, 8] · ước ~60 từ.

> The pipeline splits cleanly in two beneath it: at index time the Leiden communities are settled, built into the knowledge base before any traffic arrives, so the graph's organisation is a preparation cost rather than a charge on each query; at query time the only live decision is placement — where the community structure enters — and what the query pays, and gets back, follows from that choice [7, 8].

**W4 · STAR-RAG sweet spot + latency · §1.3 · sau câu "…derails naive traversal [6]."**
Tiêu chí 8 Latency · 12 Sweet · Nguồn chú giải [6] (số 28%/22% giữ ở card chính ch2 §3.6) · ước ~55 từ.

> The sweet spot is narrow and specific: noisy multi-hop expansion, where weakly relevant relations pile up faster than naive traversal can filter them — precisely the queries where structure-aware scoring earns its keep. The dual scoring runs at query time on every candidate, a standing cost the design works to repay: its reported accuracy gains come paired with a cut in computational overhead [6].

**W5 · CommunityKG-RAG community layer · §1.3 · sau câu "…directly repairing the pre-modern era's blindness to them [5]."**
Tiêu chí 5 Chunk · 12 Sweet · Nguồn chú giải [5] + ch0#A2 · ước ~50 từ.

> The community layer is also the indexing structure: retrieval addresses a neighbourhood of related entities rather than isolated pairs, the graph's own clusters doing the pre-grouping that pairwise matching would otherwise have to do at query time. That structure is what lets the framework run zero-shot — the context comes from the graph, not from training [5].

**W6 · TagRAG 2-pha chi phí-pha · §1.4 · sau câu "…the level of detail the query actually needs [10]."**
Tiêu chí 3 TwoPhase · 9 Cost · Nguồn chú giải [10] · ước ~45 từ.

> The tag tree is likewise an asset of the index rather than the query path: its levels of abstraction are organised ahead of traffic, so a query spends its budget walking the level it needs, not building one on the spot [10].

**W7 · ToG 2.0 lineage · §1.4 · sau câu "…cause-and-effect relationships and hierarchical dependencies [12]."**
Tiêu chí 2 Lineage · Nguồn ch0#A1 + chú giải [12] · ước ~40 từ.

> In lineage terms it marks the crossing from retrieval about a graph to reasoning along one — the step on the spectrum that resolves, later in this chapter, into the agentic position, where the graph is walked by decision rather than by lookup [12].

**W8 · TruthfulRAG sweet spot + failure mode · §1.4 · sau câu "TruthfulRAG exists for the problem the others assume away: sources conflict."**
Tiêu chí 12 Sweet · 13 Fail · Nguồn ch0#A1/A5 + chú giải [13] · ước ~55 từ.

> The sweet spot is the workload where the evidence quarrels with itself and with the model. The failure mode it exists to intercept is specific: a conflict between retrieved evidence and the model's own parametric knowledge goes unadjudicated, generation proceeds anyway, and the result is a confident answer on contested ground — symptom and root cause in one [13].

**W9 · StructuGraphRAG 2-pha + provenance · §1.4 · sau câu "…alongside the structured relationships of graphs."**
Tiêu chí 3 TwoPhase · 5 Chunk · 12 Sweet · Nguồn ch0#A1 + [4] · ước ~60 từ.

> The construction itself is the two-phase story: the graph is built offline, directly from the source documents before any query arrives — structure assembled out of the corpus rather than imposed on it — so the trail from any answer back to the text that produced it stays open by design. Provenance is not an afterthought bolted on for audit but a property of how the index was made [4].

**W10 · LazyGraphRAG chi phí hoãn · §1.5 — BỎ (0 hỗ trợ nguồn, log trong báo cáo + cards-internal.md ghi N).**

**W11 · mKG-RAG indexing đa modal · §1.5 · sau câu "…listing features rather than understanding architectural implications [15]."**
Tiêu chí 5 Chunk · 12 Sweet · Nguồn chú giải [15] + ch0#A5 · ước ~55 từ.

> The structure it indexes over is itself the point: a knowledge graph whose entities carry their modalities with them — text and image held together in one structure, the relations that survive the fusion — so retrieval works over structural relations rather than any single modality's view. Its sweet spot is knowledge-intensive visual question answering, where the answer depends on reading and seeing together [15].

**W12 · MemOnce lineage + chi phí + sweet spot · §1.6 · sau câu "…only justified for workloads that actually span that horizon [23]."**
Tiêu chí 2 Lineage · 9 Cost · 12 Sweet · Nguồn ch0#A4 + chú giải [23] · ước ~50 từ.

> The economics are the tier's signature: memory states are written once and read many times, so the maintenance overhead amortises across every future interaction that reuses them — a memory-centric lineage rather than a retrieval-per-query one. The sweet spot is the workload that returns: repeated questions over the same knowledge, where the second visit is cheaper than the first [23].

---

**TỔNG: 11 đoạn chèn · ~590 từ** (band 530–610 trừ W10 ~40 → 490–570; chênh nhỏ do W1 cụm
REALM/RETRO/FiD gộp 3 hệ — nội dung quyết định, ghi rõ trong báo cáo).
