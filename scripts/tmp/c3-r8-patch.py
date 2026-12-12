#!/usr/bin/env python3
# ĐỢT 8 CH3 (12/12/2026) — áp 16 patch (phủ worklist W1-W20, kế hoạch c3-term-plan.md)
# vào body ch3 dump (c3-r8-body.md) → c3-r8-draft.md. Mọi patch phải khớp ĐÚNG 1 lần,
# nếu không DỪNG không ghi. Trích dẫn đều tái dùng số sẵn — không đụng đánh số.
import sys
SRC = "/home/z/my-project/the-source/scripts/tmp/c3-r8-body.md"
DST = "/home/z/my-project/the-source/scripts/tmp/c3-r8-draft.md"
src = open(SRC, encoding="utf-8").read()
base_wc = len(src.split())

P = []
# ---- W8: gloss đồng danh lexical = sparse / dense (§3.1, lần đầu "lexical scorer") ----
P.append(("W8 gloss lexical=sparse/dense §3.1",
"""a graph retriever emits path scores that mean nothing outside its own traversal logic [55].""",
"""a graph retriever emits path scores that mean nothing outside its own traversal logic [55]. The terminology needs fixing once, because the chapter uses two vocabularies for the same machines: what the fusion literature calls sparse retrieval and the sparse stream is precisely the lexical family above — a document represented as a sparse vector of term weights, BM25 the canonical member, relevance built out of exact term matching — while dense retrieval and the dense stream are the embedding side, documents as points in a continuous vector space where similarity is geometric. The two names describe the same two machines, and the chapter will use them interchangeably from here on."""))

# ---- W1: STAR-RAG giãn (§3.2, cụm graph territory) ----
P.append(("W1 STAR-RAG §3.2",
"""so that fused ranks respect entity relations rather than only surface matches [6]; KG-anchored systems fuse knowledge-graph streams""",
"""so that fused ranks respect entity relations rather than only surface matches — scoring answer candidates on semantic and topological information together, and filtering the weakly relevant relations that noisy multi-hop expansion drags in, which is exactly where early KG-RAG failed: triples technically connected yet substantively beside the point [6]. The reported evaluation for that line measures a 28% gain in answer accuracy while cutting computational overhead by 22% [6]. KG-anchored systems fuse knowledge-graph streams"""))

# ---- W9: fusion weights gloss (§3.3 đầu mục) ----
P.append(("W9 fusion weights gloss §3.3",
"""The repair is the obvious one: give each source j its own weight, `w_j`, inside the sum.""",
"""The repair is the obvious one: give each source j its own weight, `w_j`, inside the sum. A fusion weight is exactly what the name suggests — a multiplier of trust applied to a stream's contribution before the sum, the arithmetic's stand-in for "how much this list's opinion should count" — and everything that follows in this section is the question of who sets that number, when, and on what evidence."""))

# ---- W2: mmRAG giãn lần đầu (§3.3, evaluation debt) ----
P.append(("W2 mmRAG §3.3",
"""which is what motivates source-aware benchmarks like mmRAG that score retrieval per modality and per source type [18].""",
"""which is what motivates source-aware benchmarks like mmRAG that score retrieval per modality and per source type [18]. The design is modular in the literal sense — mmRAG evaluates retrieval over text, tables and knowledge graphs as separate, comparable streams, so a system's weakest modality cannot hide behind its strongest, and a weighting intervention can be scored at the component it actually touches rather than in the answer's reflection [18]. And because it evaluates across intervention points as well as modalities — which stage of the pipeline a change touched, not just what the answer scored — it is the closest thing the weighting literature has to an attribution instrument [18]."""))

# ---- W3+W4+W5+W6: 4 hướng research directions giãn (§3.3) ----
P.append(("W3-W6 research directions §3.3",
"""Temporal weighting: time-decay functions and explicit recency scores for domains — cybersecurity, medical research — where source reliability is itself a function of time [44, 12]. Active probing: agent-based systems that do not wait for the query to learn a source's reliability but actively probe sources for quality and relevance, adjusting retrieval strategy on what they find [68]. Self-improvement: weighting systems that collect which sources actually led to satisfactory answers and refine their own weights from the feedback — deployment as training data [18]. Standardised evaluation: benchmarks designed to score weighting itself — source prioritisation effectiveness, computational efficiency, robustness across query types — rather than the fused answer alone [18].""",
"""Temporal weighting replaces a fixed trust with a function of age: time-decay that shrinks a source's weight as its knowledge stales, and explicit recency scores that raise the fresher stream when freshness is itself relevance — the machinery cybersecurity and medical research need, domains where a source's reliability is not a property but a function of time, and where a weight tuned last year is quietly wrong this year [44, 12]. Active probing replaces passive waiting with measurement: agent-based systems that do not wait for production queries to reveal a source's reliability but actively probe the sources for quality and relevance on their own initiative, adjusting retrieval strategy on what the probes return — the difference between learning a source has degraded from the answers it just ruined and learning it before the next query arrives [68]. Self-improvement turns deployment into training data: weighting systems that record which sources actually led to satisfactory answers, then refine their own weights from that feedback — every production query a new label, the fusion layer tuning itself on the traffic it is already serving [18]. Standardised evaluation attacks the measurement debt from the benchmark side: instruments designed to score weighting itself — source prioritisation effectiveness, computational efficiency, robustness across query types — rather than the fused answer alone, because an end-to-end score is exactly the instrument that could not locate the credit in the first place [18]."""))

# ---- W7: attention giới thiệu (§3.4, harmony) ----
P.append(("W7 attention §3.4",
"""Inside the fusion step, the operative word is harmony — and the mechanisms are imported from attention rather than arithmetic. The harmony process runs in stages: modality-specific feature extraction first, then cross-attention layers in which the modality representations exchange information before any fusion is attempted, and finally gating that weighs each modality's contribution per query""",
"""Inside the fusion step, the operative word is harmony — and the mechanisms are imported from attention rather than arithmetic. Attention itself is due the short introduction the book has owed it, because the rest of this section leans on the term: an attention mechanism is a learned weighting scheme in which every element of one representation is scored against every element of another, the scores become weights, and each element's output is the weighted blend of what it attended to — nothing more exotic than relevance-weighted mixing, but learned end-to-end and computed across the whole representation at once. Cross-attention is the two-stream form of exactly that, every element of the text side attending to every element of the image side and back, so the streams exchange information before anything is fused rather than being averaged blindly afterwards; gating is the budget-holder's form — a learned multiplier on each modality's contribution per query. The harmony process runs these in stages: modality-specific feature extraction first, then the cross-attention layers in which the modality representations exchange information before any fusion is attempted, and finally gating that weighs each modality's contribution per query"""))

# ---- W10+W11: bi-encoder/cross-encoder gloss (§3.6 lần đầu) ----
P.append(("W10-W11 bi/cross-encoder gloss §3.6",
"""What rerankers genuinely add is contextual depth the first stage cannot afford. Cross-encoder and transformer scorers attend across the query-document pair, weighing passage-level interactions that bi-encoder similarity collapsed away;""",
"""What rerankers genuinely add is contextual depth the first stage cannot afford — and the two workhorse architectures deserve their names unpacked before they earn their keep. A bi-encoder embeds query and document separately, each into a single vector: document vectors are precomputed and indexed once, and similarity is one instant dot product — cheap at scale, and blind to every interaction inside the pair, which is the compression the name indicts. A cross-encoder refuses the compression: query and document travel through one transformer pass together, and the attention across that single sequence is what lets it weigh passage-level interactions the bi-encoder averaged away — at the price of a full forward pass for every query-document pair, a bill itemised later in this section. Cross-encoder and transformer scorers attend across the query-document pair, weighing passage-level interactions that bi-encoder similarity collapsed away;"""))

# ---- W13: cross-document variant giãn (§3.6) ----
P.append(("W13 cross-document variant §3.6",
"""prioritising the set that collectively answers over the items that individually match — the difference between a reading list and a pile of pages [74].""",
"""prioritising the set that collectively answers over the items that individually match — the difference between a reading list and a pile of pages [74]. What the set-buying buys is the knowledge foundation that generation actually needs: complementary information identified across the sources before the generating model ever sees them, rather than a heap of individually similar, collectively lopsided passages [74]."""))

# ---- W12: hierarchical variant giãn (§3.6) ----
P.append(("W12 hierarchical variant §3.6",
"""Hierarchical knowledge integration completes the picture: relating not just terms but term relationships to the query's broader context, so a document with no exact match but the right conceptual role surfaces anyway [75].""",
"""Hierarchical knowledge integration completes the picture: relating not just terms but term relationships to the query's broader context, so a document with no exact match but the right conceptual role surfaces anyway [75]. The hierarchical variant earns its name from what it refuses to flatten: it establishes relationships between the retrieved documents and the query's concepts, so the reranker judges not just whether a document mentions the right terms but how those terms stand in relation to each other and to the broader context — the judgement a flat similarity score cannot make because it never sees the relationships [5, 75]."""))

# ---- W18+W19: TagRAG / ToR-RAG giãn (§3.6) ----
P.append(("W18-W19 TagRAG/ToR-RAG §3.6",
"""tag- and tree-structured hierarchies (TagRAG, ToR-RAG) guide rerankers through multi-hop queries that flat scorers misorder [10, 75]. The limitation these designs repair is structural:""",
"""tag- and tree-structured hierarchies (TagRAG, ToR-RAG) guide rerankers through multi-hop queries that flat scorers misorder [10, 75]. The two systems earn their shorthand: TagRAG attaches tags — labels at the right level of a conceptual hierarchy — to retrieval units, so retrieval can travel through the hierarchy instead of over free-floating fragments, repairing the fragment-level limit of traditional document- and paragraph-level retrieval, which never asked where a passage sat in the domain's organisation of knowledge [10]. ToR-RAG organises the retrieval itself as a tree: a complex question is decomposed into sub-questions that branch, each node retrieving what its branch needs, so the pipeline becomes a structured traversal rather than the linear pass that loses the dependencies on exactly the multi-hop questions this section keeps meeting [75]. The limitation these designs repair is structural:"""))

# ---- W14: MSMARCO gloss (§3.6, bill compute) ----
P.append(("W14 MSMARCO gloss §3.6",
"""on MSMARCO they reach 0.385 MRR at ~450ms per query,""",
"""on MSMARCO — the field's standard passage-ranking benchmark, built from Bing search queries paired with web passages, large enough that rerankers are measured at web scale — they reach 0.385 MRR at ~450ms per query,"""))

# ---- W15: Natural Questions gloss (§3.6) ----
P.append(("W15 NQ gloss §3.6",
"""on Natural Questions, transformer reranking lifts NDCG@10 from 0.682 to 0.742""",
"""on Natural Questions — the complementary benchmark, built from real Google search queries with Wikipedia passages as evidence — transformer reranking lifts NDCG@10 from 0.682 to 0.742"""))

# ---- W16: CommunityKG-RAG giãn (§3.7) ----
P.append(("W16 CommunityKG-RAG §3.7",
"""not edges [5]; and temporal-causal consistency in entity-event graphs is what preserves the narrative thread in the first place [28].""",
"""not edges [5]. CommunityKG-RAG itself is the exhibit for what that buys: a zero-shot framework that integrates community structures into retrieval precisely because early RAG ignored entity relationships altogether, and its fact-checking output — claims identified and verified across multiple sources at once — is the context-rich judgement no pairwise retriever can assemble [5]. Temporal-causal consistency in entity-event graphs is what preserves the narrative thread in the first place [28]."""))

# ---- W17: RankGPT/Zephyr/LLaMA giãn (§3.8 đầu) ----
P.append(("W17 Rank* §3.8",
"""and changes the unit of judgement one last time: not a pair, but the whole list. Listwise rerankers read the entire candidate set at once""",
"""and changes the unit of judgement one last time: not a pair, but the whole list. The three names mark the rung's two halves, and are worth telling apart: RankGPT is the pattern-setter — a general-purpose LLM handed the whole candidate list in its prompt and asked to emit the reordered permutation, ranking as prompting with no retrieval-specific training at all; RankZephyr and RankLLaMA are the specialists' reply — compact open-weight models tuned to the listwise task itself, keeping the whole-list judgement while cutting the per-query inference the generalist pays, the general-versus-specialist tension the chapter has tracked since its first rung, replayed one storey up [3, 78]. Listwise rerankers read the entire candidate set at once"""))

# ---- W20: schema-matching giãn (§3.8, costs) ----
P.append(("W20 schema-matching §3.8",
"""anchor listwise judgement in checkable structure [43, 79]. Latency and energy:""",
"""anchor listwise judgement in checkable structure [43, 79]. Schema matching is the cleanest illustration because the task is structurally unforgiving: it is the problem of establishing which elements of two structured sources correspond — this table's column to that ontology's field, this entity type to that one — and a similarity score over names fails on every pair where the terms differ but the meanings align, or the terms match but the structures disagree; the knowledge-graph variant resolves exactly those semantic ambiguities by walking the actual relationships, which is what makes the anchoring checkable — a reranker that invents a correspondence is wrong in a place the graph can discover, rather than nowhere at all [79]. Latency and energy:"""))

applied = 0
for pid, old, new in P:
    n = src.count(old)
    if n != 1:
        print(f"✗ {pid}: khớp {n} lần — DỪNG, không ghi draft")
        sys.exit(1)
    src = src.replace(old, new)
    applied += 1

open(DST, "w", encoding="utf-8").write(src)
new_wc = len(src.split())
print(f"✓ {applied}/{len(P)} patch áp đủ — mỗi patch khớp đúng 1 lần")
print(f"body: {base_wc} → {new_wc} từ (+{new_wc - base_wc})")
