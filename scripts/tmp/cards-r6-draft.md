# PHASE 6 CH3B — DRAFT 5 ĐOẠN CHÈN (W1-W5) — 13/12/2026

Worklist cards-worklist-ch3b.md. Body ch3 11.954 từ (sau 7H-3 + Phase 5). Đặc thù đã được
worklist nêu: §4.7 đã rất sâu (34/29/37, 58/52, 50K/100K) — chỉ lấp nhãn 2-pha + trace;
§4.8 ColPali/ColQwen mới 1 nhắc tên — card đáng hơn cả. Mọi chèn: đúng mức nguồn
(A6/A4/chú giải), 100% tái dùng trích ([93] W1 · [94] W2 · [15] W3 · [74] W4 · [76] W5),
KHÔNG đụng đánh số, 0 ký tự Việt/CJK, đúng thể đoạn khuôn mục 6 quy tắc văn phong.

## W1 · LongRAG 2-pha + trace (§4.7, ~100 từ)

Anchor (1x): `small chunks serve as indices into longer "lecture" units, and retrieval
returns the lecture — the context that actually gets read.` — chèn SAU câu đó, TRƯỚC
"The two tiers are signposts pointing at substance". Lưu ý anchor worklist dùng curly
quote 'lecture' nhưng body dùng straight double "lecture" — dump đã bắt đúng.

```
The unit's work splits by phase, and the two phases pay differently. At index time the
hierarchy is built whole — small chunks indexed as pointers, the lecture units they
index stored beside them as the retrieval's substance — an inventory made once, when
the corpus is laid in. At query time the tiers run in sequence, and walking one
question through it shows the division: a synthesis question needing more than a
fragment matches the cheap pointer tier first, the lecture units the winning chunks
index follow as the retrieval's return, and the generation tier answers from the long
unit itself [93].
```

Nguồn A6: "By creating a two-tiered system where small chunks act as signposts to
longer contextual units" (index-side) + "When processing a query, the system first
identifies relevant chunks, which then trigger the retrieval of corresponding lecture
units" (query-side) + "LongRAG demonstrates superior performance in knowledge-intensive
tasks requiring integration of multiple retrieved sources" (trace synthesis). Né lặp:
không dùng lại "signposts pointing at substance" (câu kế), không lặp 40%/34%/29%/37%,
không dùng "paid once, at index time" / "before any query arrives" / "ahead of traffic"
(tiền lệ r5 W1 PROPS + r5 W4 contextual retrieval).

## W2 · MemoRAG 2-pha + trace (§4.7, ~75 từ)

Anchor (1x): `records kept as retrievable prompts rather than consolidated parameters.`
— chèn sau câu 1 đoạn MemoRAG, TRƯỚC "The architecture answers to a specific loss".

```
A record's life divides the same way: on the write side, an experience is recorded
once — kept whole or distilled into its essential pattern, the cost settled at
recording time — and on the read side a query only searches, spending the store's
accumulated structure without adding to it. Walk one record through both: what an
earlier session deposited returns when a later situation calls for it, the retrieval
doing the work the write side already paid for [94].
```

Nguồn A6 (đúng mức — KHÔNG dùng mô tả "outline/tóm tắt cấu trúc" của worklist vì A6
không hỗ trợ, xem "Bỏ vì nguồn"): "treating memories as retrievable prompts rather than
encoded parameters" + "The system maintains a balance between storing complete
experiences and extracting key insights" (write-side policy) + "its search mechanisms
employ sophisticated vector indexing combined with temporal and contextual metadata"
(read-side search) + "When an agent encounters a situation, it can retrieve relevant
past experiences as contextual prompts" (trace đời record). Né lặp: 58/52/41/70% đã có
— không lặp; "content + the why" câu 3 body đã có — trace W2 chỉ nói "what an earlier
session deposited returns", không lặp lại cặp content/reasoning.

## W3 · ColPali/ColQwen 2-pha + trace + golden (§4.8, ~125 từ)

Anchor (1x): `so the page-as-evidence flows into generation rather than stopping at
retrieval [15, 37].` — chèn sau câu forward-work, TRƯỚC "The application surface".

```
The phasing is the page's own economy. At index time each page enters as an image and
is embedded once, whole — every visual and textual feature carried into the store as
it stands, the image never detoured through text on its way in, so the index holds
tables and diagrams in place rather than flattened into text they never were. At query
time the question meets those representations directly, and walking one through shows
the unit whole: the diagram question matches against the stored page features, the
winning page returns as the retrieval's answer, and the generation tier receives the
page itself as evidence — layout, tables, captions intact. The evaluation debt is the
tell: a golden set has to be dense with the mixed-content pages — figures, tables,
charts — where extraction loses most, or the advantage never shows [15].
```

Nguồn A4: "maintain separate representations for visual and textual features until the
final retrieval stage" (2-pha ngầm) + "By processing documents as images directly...
eliminates the intermediate text extraction step" (index-side, KHÔNG OCR) +
"processing all elements within their native modalities rather than forcing everything
into text representation" (tables/diagrams giữ nguyên) + "cross-modal attention
mechanisms that can directly compare visual features... with textual queries" (query-
side) + "documents with mixed content types (text, tables, images)... Traditional OCR
systems struggle" (golden: phải có mixed-content pages). KHÔNG dùng "patch"/"maxsim"
nguyên văn — A4 không có (xem "Bỏ vì nguồn"). Né lặp: body câu 2 đã có "embed the page
itself — vision-language tokens... defer interaction to query time" — W3 triển khai
nhãn pha bằng ngôn ngữ khác + trace theo lượt query + golden (body chưa có golden cho
multimodal units). "The evaluation debt is the tell" đúng khuôn mục 6.

## W4 · Document GraphRAG sweet spot (§4.2, ~32 từ)

Anchor (1x): `lifted complex technical queries 22% over standard document retrieval
[74].` — chèn sau câu 22%, TRƯỚC "The engineering point is what the graph is for".

```
Manufacturing is the sweet spot for a reason the domain itself supplies: its concepts
connect by field logic rather than general language logic — the structure a graph can
hold and generic retrieval cannot see [74].
```

Nguồn chú giải [74]: "knowledge-graph-enhanced reranking in manufacturing question
answering outperforming generic rerankers, because the domain's conceptual
relationships follow field logic rather than general language logic... reranker quality
is a property of the domain structure the reranker can see". KHÔNG lặp 22%. KHÔNG dùng
"bom/spec" (worklist gợi ý Bill-of-Materials nhưng chú giải KHÔNG hỗ trợ — xem "Bỏ vì
nguồn").

## W5 · HiVe-Mem lineage (§4.9, ~32 từ)

Anchor (1x): `And HiVe-Mem's interleave, horizontal expansion balanced against vertical
composition, needs further development as interaction histories grow more complex
[76].` — chèn sau câu, TRƯỚC "The map's own future is hybrid".

```
The lineage is the long-unit family's memory-centric branch: expansion adds new memory
sources horizontally, composition assembles evidence vertically — and what the design
protects is the organization of memory itself [76].
```

Nguồn chú giải [76]: "interleaving horizontal memory expansion with vertical evidence
composition for multimodal agents". Gloss 2 trục đúng worklist (thêm nguồn nhớ / ghép
bằng chứng) + lineage memory-centric. KHÔNG lặp "balanced against" (câu anchor vừa nói).
Không nhắc lại tên LongRAG/MemoRAG (tránh đếm thêm — dùng "the long-unit family" theo
heading §4.7).

## BỎ VÌ NGUỒN KHÔNG HỖ TRỢ (nguyên tắc KHÔNG BỊA — ghi đủ trong report)

1. W2: BỎ toàn bộ mô tả worklist "offline: đọc tài liệu dài 1 lần, dựng 'bản ghi nhớ'
   nén (outline/tóm tắt cấu trúc) làm tấm chỉ dẫn; online — query khớp outline trước →
   rơi đúng chỗ tài liệu gốc cần re-read cục bộ (thay vì quét lại toàn văn)". Đó là mô
   tả MemoRAG theo paper gốc MoonshotAI, nhưng bài gốc A6 (nguyên liệu card duy nhất
   theo nguyên tắc mức nguồn) KHÔNG chứa cơ chế outline/re-read cục bộ — A6 mô tả
   MemoRAG như memory-as-records (prompt-based memory: records accumulate + search).
   W2 viết đúng mức A6: nhãn pha write/read + đời record. Con số 58/52 giữ nguyên
   không lặp (đã có body).
2. W3: BỎ "patch" và "maxsim" (worklist: "vision-language model đẻ token thị giác
   (patch) → mỗi patch 1 vector"; "late-interaction maxsim query-token × patch-token")
   — A4 KHÔNG chứa 2 thuật ngữ này; A4 nói mức "separate representations for visual
   and textual features until the final retrieval stage" + "directly compare visual
   features with textual queries". W3 viết đúng mức đó.
3. W3 golden: KHÔNG nêu tên dataset nào (worklist dặn "đối chiếu trước khi nêu tên" —
   A4 không nêu benchmark nào; chú giải [15] mKG-RAG là bài khác miền VQA) — viết đúng
   mức "golden set dense with mixed-content pages where extraction loses most" theo
   A4 ("mixed content types... where OCR pipelines struggle most").
4. W4: BỎ "tài liệu vận hành liên kết vật lý-tổ chức bom/spec" (worklist gợi ý) — chú
   giải [74] chỉ ghi "the domain's conceptual relationships follow field logic rather
   than general language logic"; không nhắc BOM/spec trong nguồn. W4 viết đúng mức
   chú giải.
5. W1: BỎ "truy xuất chọn tầng theo độ phức query" và "tài liệu nguyên/đoạn/tóm tắt
   (3 tầng)" — A6 chỉ có 2 tầng (chunks → lecture units) và dynamic scoring theo task
   state (body câu 4 đã có), KHÔNG có chọn tầng theo độ phức. 2-pha W1 viết đúng
   2 tầng A6.
6. W1: KHÔNG dùng "có khi trọn 1 tài liệu" (worklist: "tầng sinh đọc dài (có khi trọn
   1 tài liệu)") — A6 nói "lecture units" là đơn vị dài nhưng không nói trọn tài liệu
   nguyên là retrieval unit của LongRAG. Trace dừng ở "answers from the long unit
   itself".

## Tổng band

W1 ~100 + W2 ~75 + W3 ~125 + W4 ~32 + W5 ~32 ≈ +364 từ — band worklist +330-375 từ,
nằm trong band. Trích: +5 cụm ([93] [94] [15] [74] [76] — toàn bộ đã có trong body =
tái dùng 100%).
