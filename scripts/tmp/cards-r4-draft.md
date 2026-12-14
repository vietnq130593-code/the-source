# DRAFT PHASE 4 — ch2B Rerank (§3.6-§3.9 · 13/12/2026)

Khuôn Phase 1/2 (cards-r2-draft.md). 6 mục W1-W6 worklist cards-worklist-ch2b.md; H1
InfraRSI đã thực thi trong 7H-2 (182 từ, §3.8). Đối chiếu cards-r4-inserts.json (được
finalize đọc). 100% tái dùng nguồn: [3] [10] [71] [78] [79] — KHÔNG đụng đánh số
[1]-[96], không trích [n] mới.

Band: +490-620 từ (worklist), 6 mục: W1 ~128 · W2 ~155 · W3 ~110 · W4 ~55 · W5 ~27 ·
W6 ~45 = ~520.

Quyết định mức nguồn (ghi trong báo cáo):
- W1 bỏ con số minh họa top-100/top-10 (A6/A7 không ghi con số shortlist) — trace viết
  trung tính "top candidates"/"top-k" theo ngôn ngữ sách.
- W2 bỏ "2 bước filter" (nguồn chỉ nói ANN + quantisation + pipeline pruning — đã có
  trong body; chèn chỉ tham chiếu vai trò production).
- W3 bỏ "sliding window cho danh sách dài" + "nhạy output format" (A7 dùng sliding
  window cho hạn chế cross-encoder, không nói listwise chia window; output format
  không nằm trong nguồn) — giữ trace 3 bước + golden "chấm cả danh sách".
- W5 không dùng "enterprise" (nguồn không ghi) — dùng "structured stores whose terms
  disagree across systems" theo đúng nhiệm vụ schema matching.
- Mọi câu chèn theo thể đoạn khuôn: cascade 2 tầng / 2-pha offline-online / "Walk one
  question through it" / "The sweet spot is narrow and specific".

## W1 — bi-/cross-encoder 2-pha + trace (§3.7, sau gloss [18, 8])
ANCHOR: the difference between "turbine blade defects" and "turbine blade maintenance" [18, 8].
TEXT: The two stages split the work by phase, and the split is what makes the pair a cascade rather than a comparison. The bi-encoder lives almost entirely at index time — every document vector computed and indexed before any traffic — so at query time the system embeds the question once and the index answers by nearest-neighbour lookup. The cross-encoder lives entirely at query time, and only on the shortlist that lookup produced. Walk one query through it: the question is embedded, the bi-encoder index returns its top candidates, the cross-encoder scores each pair on that shortlist — a full transformer pass per pair — and the refined top-k goes to synthesis. The cheap tier covers recall, the expensive tier harvests precision, and the handoff between them is the only place the two architectures ever meet [71].

## W2 — ColBERT/PLAID 2-pha + trace + chi phí/scaling + golden (§3.7, sau "and sum.")
ANCHOR: take its best-matching document token, and sum.
TEXT: The two-phase shape is explicit in the mechanics. At index time the store token-embeds the entire corpus — a contextual vector for every token, with the document never collapsing to a single point — so the heavy work is done once, ahead of traffic. At query time only the question's tokens are embedded fresh; the maxsim arithmetic then runs each query token against the pre-computed document vectors, and the sums rank the passages. What this spends is storage rather than lookup compute: a multi-vector index runs larger than the bi-encoder's single-point store by the token count of the corpus — the number the cheap tier never has to pay — and settling that debt is precisely the engineering work PLAID's compression and candidate filtering do, which is what carries the mechanism from benchmark to production. The evaluation ground is the one the reranking paradox was priced on: MSMARCO passage ranking, with Natural Questions beside it [71].

## W3 — RankGPT/RankZephyr/RankLLaMA trace + golden (§3.8, sau "[3, 78].")
ANCHOR: replayed one storey up [3, 78].
TEXT: Nothing is built offline for this rung — the generalist's pre-training is the only index-time asset it brings; everything else happens at query time, on the shortlist the fusion stage hands up. Walk one question through it: the candidates enter the prompt as one list; the model reads the set, weighs the candidates against each other and against the question, and writes back the same list in a better order; the generation stage reads from the reordered top. The comparison standard follows the judgement: because the list is read whole, the honest metric scores the whole reordered list — nDCG and MRR on the reranking panel — not whether a single top entry happened to survive [3].

## W4 — TagRAG 2-pha cascade (§3.6, sau "[10]." câu hierarchy)
ANCHOR: which never asked where a passage sat in the domain's organisation of knowledge [10].
TEXT: The travel is paid for offline: the tag layer is built at ingestion, when every unit is placed in the conceptual structure, so at query time the question first meets the cheap conceptual tier — the tag match — and only the branches whose tags it hits fall through to the more expensive retrieval beneath [10].

## W5 — schema-matching sweet spot (§3.8, sau "[79]." câu graph can discover)
ANCHOR: wrong in a place the graph can discover, rather than nowhere at all [79].
TEXT: The sweet spot is narrow and specific: structured stores whose terms disagree across systems — the pairs where matching on names fails and the structure-walking match survives [79].

## W6 — MiniMax-01 lightning attention chi phí listwise (§3.8, sau "[78]." câu empty phrase)
ANCHOR: that make "too long to rerank" an increasingly empty phrase [78].
TEXT: What the attention change buys the rerank rung specifically is the window split: lightning attention cuts the cost of attending across long contexts enough that a listwise pass can read the whole candidate set in a single pass, rather than splitting it into windows [78].
