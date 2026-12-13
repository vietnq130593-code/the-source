# DRAFT PHASE 2 — CH1 "Query Transformation" (13/12/2026)

6 mục chèn (W1-W6) theo cards-worklist-ch1.md (Phase 0 review anchor 6/6 1x). Khuôn: mỗi mục =
chèn SAU câu anchor (verify 1 lần trong body); câu chèn tiếng Anh, đúng thể đoạn, mở nối câu
trước, khép trôi sang câu sau; KHÔNG đụng đánh số — tái dùng nguồn sẵn trong body ch1
([3] [10] [13] [14] [22] [28] [32] [37] [39] [40] [41] [43]).

Ghi chú đặc thù (worklist): cả 4 hệ chính của chương là intervention MỘT PHA QUERY-TIME — câu
2-pha nói đúng bản chất "không đổi gì offline; mọi chi phí dồn sang pha query" (W2 là ngoại lệ
thật sự: graph dựng offline 1 lần — rewrite online rẻ).

Chi tiết dứt điểm nguồn (đã đối chiếu bài gốc A1-A5):
- W1 trace/prompting theo A2 ("document assumed to be generated", "answer it directly in
  document form"); golden theo A2 Dataset/Metrics (retrieval precision, embedding distance
  generated↔actual; domains technical support / academic literature) → ref quy ước body §2.2
  [3]/[32]. KHÔNG nêu tên dataset riêng — nguồn không ghi.
- W2 lineage+2-pha theo A3 ("limitations of traditional rewriting motivated KG-based
  approaches"); trace = missing canonical term → graph → rewrite carries concept; golden = bộ
  test phải chứa query lệch thuật ngữ (benchmark originals + ideal rewrites + documents).
- W3 trace/prompting theo A4 ("transforming specific queries into more general conceptual
  questions"); overhead = 1 abstraction call + 1 retrieval pass; golden theo A4 Dataset/Metrics
  (precision/recall/F1 + latency/resource; domains power-system docs → educational QA pairs).
- W4 trace theo A5 ("analyze the syntax and semantics to identify constituent parts"); chi phí
  nhân N sub = N retrieval + N intermediate generations (linear theo độ phức tạp query); golden
  = multi-hop (A5 Multi-Hop Retrieval Accuracy).
- W5 sweet spot tài chính theo [43] ICAIF (earnings-call/reporting — thuật ngữ + quan hệ thực
  thể cùng cần); W6 lineage budget/data-residency + syllabus cấu trúc sẵn + sweet tutoring quy
  mô lớn theo [22].

---

**W1 · HyDE card 2-pha/trace/latency-cost/prompt/golden · §2.2 · sau câu "The counterintuitive fix — ask the language model to hallucinate a document, then retrieve with that — works for reasons worth understanding rather than deploying blindly."**
Tiêu chí 3 TwoPhase · 4 Trace · 7P Prompt · 8 Latency · 9 Cost · 15 Golden · Nguồn ch1#A1+A2 (refs quy ước [3]/[32]) · ước ~195 từ.

> What deploying it actually buys is worth spelling out, because the technique is a pure query-side intervention: the store is untouched, the index is untouched, and everything new happens upstream of the first retrieval step. Walk one question through it: the question goes to the language model, which is asked to answer it directly in document form, as though the relevant literature already existed; the generated text is then embedded; that vector is matched against the dense store; and the real documents most similar to the hypothetical come back as the retrieval list [3]. The cost side is equally concrete: against a baseline that embeds the question and retrieves, the added bill is one LLM generation per query, and that generation's cost grows with the length of the hypothetical document, not with the size of the store being searched. The evaluation question follows directly — a benchmark has to establish that the hypothetical really stands in for the real thing, retrieval precision on the returned set and the embedding distance between generated and actual documents, across the domains the sources cover, from technical support to academic literature [32].

**W2 · KG-rewriting lineage+2-pha/trace/golden · §2.4 · sau câu "The second move repairs a different defect, and the stakes of getting it wrong deserve naming before the mechanics."**
Tiêu chí 2 Lineage · 3 TwoPhase · 4 Trace · 15 Golden · Nguồn ch1#A3 (refs quy ước [13]/[10]/[37]) · ước ~115 từ.

> The repair's economics are also its lineage: graph-based rewriting entered the field to put structure behind the rewrite, and it prices that structure accordingly — the graph is an offline asset, built once, at ingestion, before any traffic arrives, while the rewrite that consults it runs online, cheaply, per query [13]. Walk one terminology-mismatched question through it: the question is phrased in the user's vocabulary and lacks the ontology's canonical term; the rewrite traverses the graph for the concept the corpus actually indexes; the rewritten query now carries that concept; and retrieval matches at a rate the original phrasing never could [10]. The evaluation requirement falls out of the failure: only a test set that deliberately holds terminology-mismatched queries — originals paired with their ideal rewrites and the documents that answer them — exposes what rewriting is worth [37].

**W3 · Step-back 2-pha/trace/overhead/prompt/golden · §2.5 · sau câu "The effect aligns query representations with knowledge structures at an appropriate abstraction level — in community-organised knowledge domains, where related concepts cluster, abstraction-aligned retrieval navigates the clusters instead of the isolated terms, and the retrieval sees connections that surface similarity never surfaces [5]."**
Tiêu chí 3 TwoPhase · 4 Trace · 7P Prompt · 8 Latency · 9 Cost · 15 Golden · Nguồn ch1#A4 (refs quy ước [39]/[40]/[41]) · ước ~115 từ.

> The mechanics that produce the alignment are almost disarmingly simple, and all of them live at query time — nothing is built offline, and the store is untouched. Walk one question through it: the specific question goes to the model once, with the instruction to state the more general conceptual question behind it; that abstraction then runs the retrieval, gathering the framework-level context; and the specific question is answered inside that context, original question and retrieved framework entering synthesis together [39]. The overhead is correspondingly simple: one abstraction call and one retrieval pass, per query [39]. And the evaluation world is the one the sources enumerate: precision, recall, and F1 alongside latency and resource use, on domains from power-system documentation to educational QA pairs [40, 41].

**W4 · Decomposition 2-pha/trace/chi phí nhân/prompt/golden · §2.6 · sau câu "Decomposition breaks the compound question into sub-questions that each name one retrievable thing."**
Tiêu chí 3 TwoPhase · 4 Trace · 7P Prompt · 8 Latency · 9 Cost · 15 Golden · Nguồn ch1#A5 (refs quy ước [28]/[43]/[14]) · ước ~135 từ.

> The split is entirely query-time work: nothing is prepared ahead, and the question is taken apart as asked. Walk one compound question through it: the question is first analysed for its constituent parts, syntax and semantics together; the parts become sub-questions, each running its own retrieval; the sub-answers are then merged; and the final synthesis draws on the assembled whole [28]. The bill multiplies accordingly — N sub-questions mean N retrievals and N intermediate generations before that synthesis — which makes decomposition the one technique in this chapter whose cost grows linearly with the complexity of the question itself [43]. And the evaluation requirement follows the failure it repairs: a test set only measures the method where it holds genuinely multi-hop questions, the kind single-shot retrieval cannot answer in one pass [14].

**W5 · HybridRAG sweet spot · §2.6 · sau câu "HybridRAG's approach — combining knowledge-graph and vector retrieval so each sub-query runs against the store it suits, executing only the sub-queries that promise value — is the working template for that discipline [43]."**
Tiêu chí 12 Sweet · Nguồn chú giải [43] (ICAIF) · ước ~27 từ.

> The sweet spot it was built for is financial information extraction — earnings-call and reporting material, where precise domain terminology and entity relationships must both be retrieved at once [43].

**W6 · CobbleAI lineage + sweet spot · §2.6 · sau câu "Education adds a final variant: course-grounded systems like CobbleAI decompose learning queries into components addressed by different retrieval strategies, the same principle in a gentler domain [22]."**
Tiêu chí 2 Lineage · 12 Sweet · Nguồn chú giải [22] · ước ~42 từ.

> The system's own constraints give that variant its shape: CobbleAI was built for budget and data-residency limits — local LLM inference over automatically constructed course knowledge graphs, with the syllabus supplying the ready-made knowledge structure — and its sweet spot is large-scale adaptive tutoring [22].

---

Tổng ước: ~630 từ (band kế hoạch 545-645 — vừa band). Mọi trích [n] là số đã có trong body ch1
trước ghi (tái dùng 100%): [3] [10] [13] [14] [22] [28] [32] [37] [39] [40] [41] [43] — không
số nào ngoài tập nguồn sẵn, không đụng [1]-[96], không marker mới.
