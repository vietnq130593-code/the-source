# DRAFT PHASE 5 — ch3A "Retrieval Units" (§4.1-§4.6) — 13/12/2026

Khuôn Phase 1/2/4 (cards-r1/r2/r4-*). 5 mục W1-W5 worklist cards-worklist-ch3a.md.
Body xuất phát 11.463 từ (đã gồm 7H-3 +479). 100% TÁI DÙNG trích: [12] [74] [79] [84]
[88] [90] — không nguồn mới, không đụng đánh số [1]-[96].

## Quyết định "bỏ vì nguồn không hỗ trợ" (nguyên tắc KHÔNG BỊA — tiền lệ Phase 4)

1. W1: bỏ cụm "(PROPS +15-20% đúng nguồn đã ghi)" — rà A7 (bài gốc Dense X/PROPS, toàn
   văn) KHÔNG có con số phần trăm nào; các "+15-20%" đã ghi trong body đều thuộc
   document-level [84] (2 lần) và routing [21] — gán cho PROPS là bịa. Golden W1 viết
   theo nguyên tắc nguồn hỗ trợ: tách multi-hop + chấm từng bước — A7 có ("Evaluation
   of proposition-level retrieval remains challenging due to the lack of standardized
   benchmarks. Most existing evaluation metrics focus on document or chunk-level
   performance" + multi-hop là mặt trận của đơn vị).
2. W1: bỏ mảnh "gom proposition về tài liệu gốc khi cần ngữ cảnh" (A7 không nhắc cơ chế
   link-back; chỉ A7-thực-tế là "complete thought directly incorporated" — đã có sẵn
   body câu "The density deserves its full weight" — không lặp).
3. W1: không nhắc "50-100 token" (không thuộc A7), không nhắc "batch" (A7 không ghi —
   dùng "paid once, at index time").
4. W4: trace KHÔNG lặp trích dẫn sẵn "This section continues the discussion from
   section 3.2" (đã có 2 câu trước anchor trong body) — dùng minh hoạ "third-quarter
   results" đúng ý worklist ("mục thứ 3 trong báo cáo"), mô tả văn xuôi không đóng
   nháy mới.
5. W3: KHÔNG lặp +40%/−60% (đợt 6 đã có đoạn "The payoff is measured twice") và không
   lặp cơ chế implementation đoạn 2 §4.4 — W3 chỉ thêm phần thiếu: token-vector mang
   ngữ cảnh toàn văn + pha online + trace.
6. W2: KHÔNG lặp kinh tế đọc §4.3 ("process once, reuse many" [21] đã có) — chỉ nối
   bằng cụm "digests or sparsely reads" không số liệu.
7. W5: KHÔNG lặp +30-50% re-embed (§4.6 đã có "The bill arrives first and once").

## W1 · Dense X/PROPS — §4.2, sau câu "…rather than a fragment of unknown completeness [12]."
Tiêu chí 3 TwoPhase · 4 Trace · 9 Cost · 15 Golden. Nguồn A7. Chèn:

The line's architecture splits by phase. Offline, a language model walks the entire
corpus and propositionalizes it — one fact per unit — an expensive pass paid once, at
index time. Online, the question embeds and matches against the proposition store, the
smallest semantically cleanest units the index can hold, and a multi-hop query lands
each hop on one complete claim. The ledger runs two-sided, and both sides are
structural — the indexing pass is the dearest on the unit spectrum, because a language
model reads every document before any query arrives, while the queries that follow are
the cheapest and most precise in the same inventory, with nothing to pay but embeddings
meeting embeddings over atomic claims. The evaluation prescription follows the
architecture: a golden set for this line keeps its multi-hop questions separate and
scores each retrieval step in the chain on its own, because an aggregate answer score
cannot say which hop the retrieval lost [12].

(~148 từ; worklist ước ~140)

## W2 · Document-level — §4.2, sau câu "…strips away."
Tiêu chí 3 TwoPhase · 4 Trace. Nguồn A2. Chèn:

The phases stay as flat as the unit. Offline, nothing is cut — whole documents are
embedded and keyword-indexed as they stand, the flattest index a retrieval system can
carry. Online, the query matches whole documents and the choosing happens afterwards, on
the reading tier, where the generation side digests or sparsely reads its way to the
passage inside. Trace one lookup end to end: the question meets the one document that
can answer it, and the reply lifts the answer from the very passage that carries it
[84].

(~82 từ; worklist ước ~60 — thêm "keyword-indexed" cho đúng "nhúng/từ khóa" worklist)

## W3 · Late chunking — §4.4, sau câu "…chosen blind to everything the embedding was about to learn."
Tiêu chí 3 TwoPhase · 4 Trace. Nguồn A3. Chèn:

The two phases inherit the inversion cleanly. Offline, the long-context pass covers the
document whole, before any boundary exists, so every token's vector is computed under
the full text's context — and the boundaries, applied afterwards, only group vectors
that were born already knowing the document they belong to. Online, the query keeps its
ordinary shape: it embeds the standard way and matches against those context-carrying
chunk vectors, so the question meets fragments that never lived outside their document
[74].

(~80 từ; worklist ước ~70)

## W4 · Contextual retrieval — §4.5, sau câu "…with failure defined precisely as the inability to retrieve at least one relevant chunk [88]."
Tiêu chí 3 TwoPhase · 4 Trace. Nguồn A5. Chèn:

The two phases divide the work, and the division says who pays. The context generation
is an ingestion-time act — one model call per chunk, run once when documents enter the
store — so the whole technique lives offline, ahead of traffic. At query time nothing
changes for the person asking: the question embeds the ordinary way, against
representations that already know where they live. Walk one query through the
difference: a question homing in on a particular stretch of a report — the
third-quarter results — meets the chunk carrying its location in that structure and
matches, while the same chunk stripped of the situating context is an unanchored
fragment the question cannot tell from its neighbours [88].

(~105 từ; worklist ước ~90 — giữ trace đầy đủ "mục thứ 3 trong báo cáo" đúng worklist)

## W5 · Context-augmented — §4.6, sau câu "The repair adds three axes to the vector: domain, time and venue."
Tiêu chí 4 Trace. Nguồn A1. Chèn:

Walk one query through the axes: a question about the 2025 annual plan meets vectors
carrying their own coordinates — domain, fiscal year, venue — and the same plan
re-issued for 2024 lands elsewhere in the space even where the words overlap [79, 90].

(~44 từ; worklist ước ~45)

## Tổng

~459 từ chèn (band worklist +405-465 — TRONG band). Trích tái dùng: [12] W1 · [84] W2 ·
[74] W3 · [88] W4 · [79, 90] W5. Không đụng: BM25/hybrid §4.5 (ch2 Phase 3 owns) ·
bandit §4.5 (cross-ref) · cross-modal §4.8 (Phase 6 owns) · TriRAG card §4.2 + Talk2Doc
§4.5 + SkinMind §4.8 + MemFolder §4.9 (7H-3 đã thực thi — verify 1x chống đè).
