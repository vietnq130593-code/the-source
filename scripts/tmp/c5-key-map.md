# C5 KEY MAP — ĐỢT 2 (15/12/2026) · {{ch5-n}} → nguồn mới (đợt 3 map [97]+)

Bản thảo: scripts/tmp/c5-r1-draft.md → DB body:ch5 (chapterId 39d8dddf-f073-44fd-b44a-804384e22be1).
Quy ước đợt 2 (c5-rounds-plan.md): nguồn mới đánh số tạm `{{ch5-n}}` theo thứ tự xuất hiện đầu;
KHÔNG chạm [97]+; tái dùng [1]–[96] giữ số thật ngay trong body. Đợt 3 gộp trùng → [97]+.

## A. NGUỒN MỚI — 12 placeholder (map MỘT lần ở đợt 3)

| key | nguồn (title — venue — DOI/note) | trích bài gốc | vị trí body |
|---|---|---|---|
| {{ch5-1}} | AI-Driven Intelligent Tutoring System Using Multi-LLM Orchestration, Retrieval-Augmented Generation, and Knowledge Graphs — Indian Journal of Computer Science and Technology (2026) — DOI: 10.59256/indjcst.20260501c008 | b1[9] | §5.1 (2 lượt: computational efficiency · latency real-time) |
| {{ch5-2}} | Unsupervised Multi-Document Abstractive Summarization Using Recursive Neural Network with Attention Mechanism — Journal of Computational and Theoretical Nanoscience (2020) — DOI: 10.1166/jctn.2020.8976 | b1[10] | §5.1 (maintenance/evolution + update machinery) |
| {{ch5-3}} | Parsed, Plausible, Wrong: Output Format Controls Silent Errors in Small-Model Semantic Parsing — Hugging Face Papers (2026) | b1[12] | §5.1 (multimodal + pre-defined structure bias) |
| {{ch5-4}} | FlyHash for LLM Agent Memory: An Empirical Validation and a New Application — Hugging Face Papers (2026) | b2[2] | §5.3 (structural relationships · ANN scan) |
| {{ch5-5}} | Don't Just Trust Your Memory: Evidence-Linked Memory Reduces Memory-Induced Degradation in LLM Agents — Hugging Face Papers (2026) | b2[6] | §5.3 (Eiffel/capital · degradation · 42%) |
| {{ch5-6}} | HippoRAG: Neurobiologically Inspired Long-Term Memory for Large Language Models — arXiv (2024) | b7[2] = b9[1] | §5.3 (1) · §5.8 (5) · §5.10 (3) |
| {{ch5-7}} | A Tiki-Taka-Inspired SOT-MRAM In-Memory Computing Architecture for Long-Term Edge Learning — Applied Sciences (2026) — DOI: 10.3390/app16094326 | b2[14] | §5.3 (storage 2–3×) |
| {{ch5-8}} | MemInStream: Memorizing or Merely Recognizing? Rethinking Streaming Video Memory Evaluation — Hugging Face Papers (2026) | b2[9] | §5.3 (healthcare/research memory) |
| {{ch5-9}} | A semantically enhanced text retrieval framework with abstractive summarization — Computational Intelligence (2023) — DOI: 10.1111/coin.12603 — (Zhang et al. 2023) | b11[9] | §5.7 (27%/45% · RPI 0.81/0.58) |
| {{ch5-10}} | SiReRAG: Indexing Similar and Related Information for Multihop Reasoning — arXiv (2024) — arXiv: 2412.06206 | b11[1] | §5.7 (nhiều lượt: collapsing · triples · 3–5 mức · Table 1/2 · +41% · 2.5×/3× · RAG-Fus 23% · Vague Accuracy) |
| {{ch5-11}} | MeMAT: Multi-agent transformer with deep long-term memory, short-term memory, and persistent memory — Neurocomputing (2026) — DOI: 10.1016/j.neucom.2026.134438 | b7[7] | §5.10 (short/long/working layers) |
| {{ch5-12}} | Best Practices for Constructing Knowledge Graphs in Retrieval-Augmented Generation (RAG) Systems — 2nd ICCAMS (2025) — DOI: 10.1109/ICCAMS65118.2025.11234485 | b3[4] | §5.11 (relation 70–80% · verification targeting · benchmarks · human-AI residue) |

Ghi chú đợt 3: ước 12 nguồn mới (thấp hơn ước 45–60 của cards-internal vì đợt 1 đã nhận diện
phần lớn trích bài trùng nguồn sẵn có trong References [1]–[96] — xem bảng B; đợt 3 chỉ cần
khớp title/DOI từng placeholder + rà lại các trích bài CHƯA dùng sang body).

## B. TÁI DÙNG [1]–[96] có mặt trong body đợt 2 (giữ số thật)

| số | nguồn | bài gốc trích |
|---|---|---|
| [1] | A Survey of Knowledge Graph Enhanced RAG (ICEI 2025) | b5[7] |
| [2] | Graph RAG (JAIMLD 2025) | b3[3] |
| [3] | Simple Is Effective (ICLR/arXiv 2024) | b6[2] · b9[4] · b9[5] · b10[2] |
| [5] | CommunityKG-RAG | b4[2] · b5[1] · b8[3] · b9[8] · b11[3] |
| [6] | STAR-RAG | b1[2] · b2[3] · b5[5] · b8[4] · b9[2] · b10[4] — **KHÔNG dùng 28%** (chỉ 34% kèm [6] 1 lần ở §5.3) |
| [8] | KG-based RAG on enterprise knowledge graphs | b4[3] · b5[10] · b10[8] |
| [9] | SimGRAG | b9[3] — trích thuần, KHÔNG name-drop (khuôn Talk2Doc #5) |
| [10] | TagRAG | b1[1] · b5[4] · b6[1] · b8[2] |
| [11] | Stepwise Contrastive Reasoning (AAAI 2026) | b8[6] · b10[6] — chưa dùng vào body đợt 2 (nắm cho đợt mở rộng) |
| [12] | Think-on-Graph 2.0 | b3[5] · b6[3] · b9[6] |
| [13] | TruthfulRAG | b3[1] · b3[2] · b5[6] · b8[5] · b11[2] |
| [15] | mKG-RAG | b3[10] · b4[6] · b8[8] · b11[4] |
| [17] | Domain-Specific RAG (ICMLA 2024) | b4[5] · b10[7] |
| [18] | mmRAG | b4[4] · b5[8] · b9[10] |
| [22] | CobbleAI | b1[14] |
| [23] | MemOnce | b7[4] · b7[5] |
| [28] | Respecting Temporal-Causal Consistency | b3[6] · b10[3] · b11[7] |
| [33] | Document Knowledge Graph (ETFA 2024) | b3[9] — nắm cho đợt mở rộng |
| [37] | FRAG | b9[7] |
| [38] | Enhancing RAG Systems with KGs (ICECET 2024) | b2[4] |
| [41] | KG-Anchored RAG | b1[4] · b6[9] |
| [42] | Research on Graph-RAG Historical Text KG (arXiv 2025) | b4[1] · b5[3] — b5[2] (DSH 2026) cùng title → gộp [42], đợt 3 rà DOI |
| [43] | HybridRAG | b3[8] · b11[6] |
| [51] | Personal LLM Agents (Travel Planning) | b2[5] |
| [64] | KG enhanced RAG for FMEA | b4[7] |
| [65] | SkinMind | b1[6] |
| [68] | Integrating graphs, LLMs, and agents (Information Fusion 2027) | b1[7] |
| [74] | Document GraphRAG | b5[9] · b10[5] · b6[4] |
| [76] | HiVe-Mem | b2[7] · b7[6] — nhắc tên 1 lần §5.3 |
| [77] | MemFolder | b7[8] — trích thuần (không name-drop) |
| [79] | KG-based RAG for Schema Matching | b1[5] |
| [85] | Improving TCM QA tree-organized | b1[8] |
| [87] | From RAG to Memory (HippoRAG 2) | b7[1] · b10[1] · b11[10] |
| [88] | RAPTOR | b8[1] · b11[8] |
| [90] | KG-Guided RAG (NAACL 2025) | b1[3] |
| [92] | Intelligent decision support (SciRep 2025) | b3[7] |
| [94] | MIRIX-2.0 | b2[1] · b7[3] |

## C. N 0 BẮNG CHỨNG — KHÔNG vào body (quyết định đợt 1)

RAG-Star · O1Replicant · KARP · "GRAG" — 0 nhắc trong 11 bài; verify đợt 2 quét lại body: 0 match.
7H hệ (KG-Anchored · Talk2Doc · TriRAG · SkinMind · MemFolder · PseudoAct · InfraRSI): không name-drop
SkinMind/MemFolder chỉ trích thuần đúng nguyên liệu (b1[6]/b7[8]).

---

# ĐÃ THI HÀNH ĐỢT 3 (15/12/2026) — MAP MỘT LẦN {{ch5-n}} → [96+n]

Đã ghi DB MỘT lần 3 section (c5-r2-finalize.mjs, khuôn c3-r5-finalize): body:ch5 (map 37 lượt)
+ references (96 → 108 mục, thêm khối "## Chapter 5 — Summary Trees & Knowledge Graphs")
+ appendix (thêm khối ch5: 12 chú giải Annotated sources + 6 đoạn Datasets and evaluation metrics).
Body 6.374 từ ±0. Verify c5-r2-verify.mjs: 49 PASS / 0 FAIL.

## Bảng map cuối (bảo lưu làm bằng chứng — đợt mở rộng 5-10 trích thẳng số, KHÔNG thêm nguồn mới)

| placeholder | số | lượt | vị trí đo thực |
|---|---|---|---|
| {{ch5-1}} | [97] | 2 | §5.1 (2 lượt trần đã补 bracket) |
| {{ch5-2}} | [98] | 2 | §5.1 |
| {{ch5-3}} | [99] | 2 | §5.1 |
| {{ch5-4}} | [100] | 2 | §5.3 |
| {{ch5-5}} | [101] | 3 | §5.3 |
| {{ch5-6}} | [102] | **10** | §5.3 (1) · §5.8 (5) · §5.10 (4) — bảng A trên ghi 9 do sót lượt "[87, {{ch5-6}}]" cuối §5.10; đo thực 10 |
| {{ch5-7}} | [103] | 1 | §5.3 (nhóm [94, 103]) |
| {{ch5-8}} | [104] | 1 | §5.3 |
| {{ch5-9}} | [105] | 2 | §5.7 |
| {{ch5-10}} | [106] | 6 | §5.7 (2+1+1+2 theo dòng 71/73/75/77) |
| {{ch5-11}} | [107] | 1 | §5.10 (nhóm [94, 107]) |
| {{ch5-12}} | [108] | 5 | §5.11 |

Tổng 37 lượt — bảo toàn 100% placeholder đợt 2. Phân bổ theo mục (đo thực):
§5.1: 6 · §5.3: 8 · §5.7: 8 · §5.8: 5 · §5.10: 5 · §5.11: 5 (các mục còn lại 0).

## Ghi chú kỹ thuật đợt 3

- Placeholder đợt 2 có 3 dạng: "[n, {{ch5-n}}]" cuối nhóm (5) · "[{{ch5-n}}, n]" đầu nhóm (1)
  · "[{{ch5-n}}]" bracket thuần (25) — map thay SỐ TRẦN giữ bracket; và 6 lượt TRẦN không
  bracket ở §5.1 ("grow {{ch5-1}}." v.v.) — map补 bracket "[97]". Re-apply 4 pass lên backup
  khớp byte body DB (verify §2).
- Nguồn mới chỉ 12 (thấp hơn ước 45-60 của đợt 1 và 25-35 của plan v2 — phần lớn trích bài
  gốc trùng References sẵn; key-map bảng B) → đánh số [97]-[108] liên tục, [1]-[96] giữ nguyên
  100% (khác ch3 từng phải remap dồn số).
- 3 nguồn Hugging Face Papers ([99] [100] [101] [104]) không DOI trong nguyên liệu — không bịa.
- Backup rollback: c5-r2-backups/{body-before-map.md, references-96.md, appendix-4chuong.md}.
- Đợt kế (4): rà biên tập viên toàn văn 11 bài ~60-85 mục theo chuẩn mới bảng đích 2.3 +
  numcheck + card-check vòng 1 — KHÔNG đụng đánh số.

---

# ĐÃ THI HÀNH ĐỢT 4 (15/12/2026) — RÀ BIÊN TẬP VIÊN TOÀN VĂN + VÁ 6 LƯỢT TRÍCH

Kết quả rà: c5-r3-review.md (219 điểm đối chiếu claim × 11 bài · numcheck c5-r3-number-raw.txt:
70 số dữ liệu, 0 số bịa, 32/32 probe đúng bài nuôi · card-check vòng 1: 126/127 ô F baseline,
1 ô mỏng RAPTOR Scal → worklist cụm A). Vá DB: c5-r3-patch.mjs (guard idempotent + backup
c5-r3-backups/body-before-patch.md) — 6 lượt trích dẫn sai vị trí về đúng nguồn, KHÔNG đụng
đánh số (không thêm/xóa số, refs nguyên vẹn 108, thứ tự xuất hiện đầu [97]→[108] giữ nguyên):

| vá | vị trí | trước → sau | lý do (bài gốc tự trích) |
|---|---|---|---|
| P1 | §5.5 workhorse local-tier | [10] → [3] | a06 "…[2]" (Simple Is Effective — chính paper LightRAG); worklist C2.2 ghi [2] |
| P2 | §5.5 hybrid local-precision | (không trích) → [3] | a06 "…[2]"; câu gộp 3 claim đủ [3]+[10]+[74] |
| P3 | §5.5 Below 10,000 | [10] → [3] | a06 "…[2]"; worklist C2.4 ghi [2] |
| P4 | §5.5 manufacturing updates | [10] → [3] | a06 "…[2]" |
| P5 | §5.5 financial corpora | [41] → [3] | a06 trích [7] nhưng refs b6 KHÔNG có mục [7] (dangling nguyên liệu); cơ chế "maintenance affordable" = [2]→[3]; [41]=KG-Anchored power-systems sai đất |
| P6 | §5.7 static hierarchy | [88] → [105] | a11 "…[9]" (Zhang); [88] không tự phê phán RAPTOR |

Body 6.374 → 6.375 từ (+1 bracket P2 — trong băng đợt 5.500–6.800). Trích 256 → 257 lượt
(47 nguồn — [3] thêm 5 lượt, [10] bớt 3, [41] bớt 1, [88] bớt 1, [105] thêm 1; 12 nguồn mới
[97]–[108] 37 → 38 lượt vì P6 chuyển 1 lượt [88] sang [105] — đếm đo thực: [97]:2 [98]:2 [99]:2
[100]:2 [101]:3 [102]:10 [103]:1 [104]:1 [105]:3 [106]:6 [107]:1 [108]:5). Verify c5-r3-verify.mjs: 48 PASS / 0 FAIL (cấu trúc 6 ·
trích 5 · 6 vá nguyên 12 · probe 32 · số 1 · chống lặp 7 · transition + hệ 14 · RAPTOR Scal
mỏng được ghi nhận đúng quy trình worklist). Deferred (ghi worklist mục 8): RAPTOR ô11 Scal
(cụm A) · multi-agent b1[13] (cụm A — LRPLAN ngoài References) · HippoRAG 2 ô15 giãn (cụm B) ·
financial [3]→tùy TB cân [74] (cụm C). Đợt kế (5): mở rộng cụm A §5.1+§5.2 +2.200–2.600.

---

# ĐÃ THI HÀNH ĐỢT 5 (15/12/2026) — MỞ RỘNG CỤM A: §5.1 STRUCTURE PROBLEM + §5.2 RAPTOR

Mở rộng theo worklist cụm A (bài 1 → §5.1 8 khối A1.1–A1.8 · bài 8 → §5.2 6 khối A2.1–A2.6):
§5.1 538 → 1.930 từ (đích bảng 2.3 1.900–2.100 ✓) · §5.2 417 → 1.117 từ (đích 1.100–1.300 ✓).
Body toàn chương 6.375 → 8.467 từ (+2.092 — band đợt 5 7.700–9.400 ✓; ước worklist cụm
+2.200–2.600 đậu thấp hơn ~110 từ vì cả 2 mục đậu sát sàn band bảng 2.3 — sàn chương 18.000
vẫn an toàn: dự phóng sau đợt 10 ~19.400 nếu các cụm sau đậu tương tự, cộng cổng sàn đợt 11
và 14 mục 补 dự trữ ~1.000–1.300 từ). KHÔNG ĐỤNG ĐÁNH SỐ: refs nguyên vẹn 108, 0 nguồn mới
(đúng nguyên tắc key-map đợt 3: đợt mở rộng trích thẳng số đã map), intro + §5.3–§5.12
byte-identical (splice vùng §5.1→trước §5.3; đầu 1.563 chars + đuôi 36.752 chars giữ nguyên).

Trích 257 → 314 lượt (+57, vẫn 47 nguồn). Cụm A sau mở rộng: 100 lượt/16 nguồn —
[88]:27 [10]:16 [6]:11 [68]:11 [5]:6 [85]:5 [79]:4 [41]:3 [65]:3 [90]:3 [99]:3 [22]:2
[97]:2 [98]:2 [1]:1 [15]:1. Nguồn mới [97]–[108] 38 → 39 lượt: chỉ [99] +1 (câu exit
A1.8 "flexibility is precisely what hierarchies trade away" — epistemic limitation);
[97]:2 [98]:2 giữ nguyên. 2 MỤC DEFERRED ĐỢT 4 xử trong cụm A:
- RAPTOR ô11 Scal (ô mỏng duy nhất 126/127 vòng 1): câu baseline "RAPTOR's recursive
  processing introduces computational complexity that may limit scalability for extremely
  large corpora [88]" — trích [88] NGAY SAU CÂU đúng placement a08 ("…corpora [1]"), tách
  khỏi câu chi tiết theo sau.
- A1.6 multi-agent b1[13] LRPLAN ngoài References: chọn phương án (a) — viết lại mệnh đề
  theo scope nguồn đã có ("when agents reason over graphs rather than raw text, the
  structure supplies the relations their reasoning steps draw on" trích [68]), KHÔNG tự
  thêm [109].

Phiên ghi 2 bước (hết context phiên trước giữa chừng — đợt này vá trọn):
(1) c5-r5-finalize.mjs (guard idempotent + backup c5-r5-backups/body-before-expand.md) ghi
bản draft v1; (2) c5-r5-patch.mjs (backup body-before-p5patch.md) áp 2 đoạn draft v2 (Scal
tách câu + [88] ngay sau theo worklist mục 8 cụm A · câu multi-hop "joint support — an
answer candidate backed by both the question's semantics and the knowledge structure —"
appositive = nguyên văn claim b1 "answer candidates supported by both question semantics
and knowledge structure") — đối chiếu từng đoạn: đúng 2 đoạn khác, đầu/đuôi byte-identical,
byte-khớp DB sau ghi. Verify c5-r5-verify.mjs (sửa 2 lỗi script: check Scal ternary-boolean
luôn false + probe A2.2 sai hoa/thường): 52 PASS / 0 FAIL — cấu trúc/band 10 · trích 7
(không đụng đánh số + [99]×3 + 0 treo toàn sách) · deferred 3 · hồi quy P1–P6 6 · numcheck 2
(3/3 probe cụm A + 0 số ngoài nguyên liệu) · chống lặp 9 (28% cấm + 34% 2 lượt + 4 N-cấm +
HiVe-Mem 1 + TagRAG §5.1 1 + 0 shingle 8-từ) · transition 3 + mảnh worklist 18/18.
Đợt kế (6): mở rộng cụm B §5.3 HippoRAG 1 + §5.9 HippoRAG 2 (+2.200–2.600) — deferred
B2.5 ô15 giãn theo a10 "maintaining knowledge over time, with reduced degradation" trích [87].

---

# ĐÃ THI HÀNH ĐỢT 6 (15/12/2026) — MỞ RỘNG CỤM B: §5.3 HIPPORAG 1 + §5.9 HIPPORAG 2

Mở rộng theo worklist cụm B (bài 2 → §5.3 8 khối B1.1–B1.8 · bài 10 → §5.9 6 khối B2.1–B2.6):
§5.3 555 → 1.743 từ (đích bảng 2.3 1.650–1.850 ✓) · §5.9 474 → 1.579 từ (đích 1.550–1.750 ✓).
Body toàn chương 8.467 → 10.760 từ (+2.293 — cụm B band ước +2.200–2.600 ✓; band đợt 6
10.600–11.100 ✓). KHÔNG ĐỤNG ĐÁNH SỐ: refs nguyên vẹn 108, 0 nguồn mới, nguồn mới
[97]–[108] GIỮ NGUYÊN 39 lượt (đợt 6 chỉ trích lại đúng số lượt cũ [100]:2 [101]:3 [102]:1
[103]:1 [104]:1 trong §5.3 — phần trích thêm toàn dùng nguồn cũ [1]–[96]); thứ tự xuất hiện
đầu [97]→[108] giữ nguyên với [100]–[104] first đều ở §5.3 đúng thứ tự; intro + §5.1–§5.2 +
§5.4–§5.8 + §5.10–§5.12 byte-identical (splice 2 VÙNG §5.3 + §5.9; đầu 22.674 + giữa
18.451 + đuôi 10.991 chars giữ nguyên).

Trích 314 → 340 lượt (+26, vẫn 47 nguồn). Cụm B sau mở rộng: 68 lượt — §5.3 39 lượt/10 nguồn
([94]:14 [6]:5 [76]:5 [38]:4 [51]:3 [101]:3 [100]:2 [102]:1 [103]:1 [104]:1) · §5.9 29 lượt/4
nguồn ([87]:17 [6]:5 [28]:4 [8]:3). DEFERRED ĐỢT 4 xử trong cụm B: B2.5 ô15 — câu baseline
"In empirical evaluations, HippoRAG 2 has shown superior performance in maintaining knowledge
over time, with reduced degradation... compared to both the original HippoRAG and standard RAG
systems" trích [87] theo a10 (đúng dòng nguyên liệu, khối B2.4).

Phiên ghi 2 bước: (1) c5-r6-finalize.mjs (guard idempotent + backup
c5-r6-backups/body-before-expand.md) ghi draft 10.755 từ; (2) c5-r6-patch.mjs (backup
body-before-p6patch.md, guard idempotent) vá 1 shingle 8-gram trùng ch4 — cụm HiVe-Mem
"interleaving horizontal memory expansion with vertical evidence composition" (ch4 card cũ
dùng nguyên văn a02) → paraphrase "pairing the addition of new material with the integration
of evidence across modalities" (giữ ý a02[7]→[76], giữ tên HiVe-Mem đúng 1 lượt + [76]).
Verify c5-r6-verify.mjs: 57 PASS / 0 FAIL — cấu trúc/band 12 · trích 8 (không đụng đánh số +
[100]–[104] first @§5.3 đúng thứ tự + 0 treo toàn sách) · deferred B2.5 + hồi quy đợt 5 Scal/
joint + đợt 4 P1–P6 9 · numcheck 2 (probe cụm B 5/5: 34%/42%/35%/2–3×/1,536 + 0 số ngoài
nguyên liệu) · chống lặp 12 (28% cấm + 34% đúng 2 lượt §5.3+§5.7 + 42%/35% đúng 1 lượt §5.3
+ 4 N-cấm + HiVe-Mem 1 + TagRAG §5.1 hồi quy + 0 shingle sau vá) · transition 4 (ch4 hứa ch5
· intro mở từ ch4 · §5.12 hứa ch6 + MỚI §5.9 kết nối §5.10 "memory hierarchies of the next
section") · mảnh bắt buộc worklist cụm B 28/28.

SỰ CỐ HẠ TẦNG giữa đợt 5–6 (ghi sổ): sandbox recycle toàn diện SAU commit fa0d450 — .env bị
viết lại thành file: SQLite (custom.db không tồn tại), postgres ngoài sandbox mất URL, dev
server chết (dev.log bị xoá). Khôi phục đúng tiền lệ 7975566 'Khôi phục sau sandbox reset':
git show dcb9488^:.env > .env (URL postgres Supabase còn sống, toàn bộ manuscript nguyên vẹn
10.755→10.760 từ đúng trạng thái đợt 5) + khởi động lại bun run dev. Đợt 6 chạy trọn sau khôi
phục, 0 mất dữ liệu.

Đợt kế (7): mở rộng cụm C §5.4 GraphRAG + §5.5 LightRAG + §5.6 LazyGraphRAG (+3.100–3.500) —
deferred tùy TB: financial use-case §5.5 cân [74] theo a06 dòng 70 khi giãn C2.6.

---

# ĐÃ THI HÀNH ĐỢT 7 (15/12/2026) — MỞ RỘNG CỤM C: §5.4 GRAPHRAG + §5.5 LIGHTRAG + §5.6 LAZYGRAPHRAG

Mở rộng theo worklist cụm C (bài 4 → §5.4 7 khối C1.1–C1.7 · bài 6 → §5.5 6 khối C2.1–C2.6 ·
bài 5 → §5.6 6 khối C3.1–C3.6): §5.4 533 → 1.695 từ (đích bảng 2.3 1.650–1.850 ✓) · §5.5 471 → 1.519
(đích 1.500–1.700 ✓) · §5.6 475 → 1.533 (đích 1.500–1.700 ✓). Body toàn chương 10.760 → 14.028 từ
(+3.268 — cụm C band ước +3.100–3.500 ✓; band đợt 7 13.860–14.260 ✓; dự phóng sau đợt 10
~19.700 > sàn khoán 18.000 + cổng sàn đợt 11 + 14 mục 补 dự trữ). KHÔNG ĐỤNG ĐÁNH SỐ: refs nguyên
vẹn 108, 0 nguồn mới, cụm C trích TOÀN [1]–[96] đúng pool key-map bảng B (0 lượt [97]+ trong
§5.4–§5.6 — first-appearance [97]→[108] nguyên vẹn, [100]–[104] first vẫn @§5.3); intro + §5.1–§5.3
+ §5.7–§5.12 byte-identical (splice 1 VÙNG §5.4→trước §5.7; đầu 34.470 + đuôi 29.456 chars giữ nguyên).

Trích 340 → 343 lượt (+3, vẫn 47 nguồn — cụm C 70 → 73 lượt). Cụm C sau mở rộng: 73 lượt —
§5.4 24 lượt/6 nguồn ([8]:7 [42]:5 [64]:5 [5]:4 [17]:2 [15]:1) · §5.5 25 lượt/4 nguồn ([10]:9
[3]:8 [74]:7 [41]:1) · §5.6 24 lượt/9 nguồn ([1]:3 [6]:3 [10]:3 [13]:3 [18]:3 [42]:3 [74]:3 [5]:2
[8]:1). DEFERRED ĐỢT 4 xử trong cụm C (worklist mục 8, TB duyệt qua lệnh đợt 7): financial use-case
§5.5 cân [74] theo a06 dòng 70 — câu "finance sits with manufacturing and technical documentation
among the ideal use cases precisely because these domains accumulate knowledge bases squarely in
the 10,000–100,000 band where the design's advantages are most pronounced [74]" (a06 dòng 70 trích
[4]→[74]; câu earnings-call/research/regulatory giữ [3] đúng vá P5 đợt 4).

HỒI QUY P1–P5 ĐỢT 4 BẢO TOÀN (điểm mấu chốt phiên): P1–P5 nằm trong vùng §5.5 bị thay thế — draft
mới GIỮ NGUYÊN VĂN byte 5 câu/cụm P1–P5 ("and updates as documents arrive or change [3]." ·
"relationship-aware precision that pure vector search cannot match [3], while" · "incremental
updates without graph rebuilds remain a practical edge [3]." · "and quality procedures update
frequently instead of opportunistically [3]," · "stay queryable precisely because maintenance is
affordable [3].") lồng vào khối C2.2/C2.3/C2.4/C2.6 tương ứng — verify đo từng câu đúng vị trí
@§5.5. P6 @§5.7 không đụng (ngoài vùng).

Phiên ghi 1 BƯỚC (không cần patch): c5-r7-finalize.mjs (guard idempotent + backup
c5-r7-backups/body-before-expand.md — test re-run exit idempotent OK) splice 1 vùng, head + tail
byte-identical, band kiểm đủ, byte-khớp DB sau ghi. TagRAG §5.5 giữ trích thuần không name-drop
(đúng quy ước key-map bảng B b6[1]→[10]); TagRAG/STAR-RAG/TruthfulRAG §5.6 mỗi tên đúng 1 lượt
đúng đối chứng C3.5; N-cấm 0 match. Verify c5-r7-verify.mjs (sửa 2 probe script khớp văn
nguyên liệu — "broader context" + "types of failures"): 63 PASS / 0 FAIL — cấu trúc/band 12 ·
trích 7 (không đụng đánh số + 0 lượt [97]+ cụm C + 0 treo toàn sách) · hồi quy 11 (P1–P6 + Scal
[88] + joint support + B2.5 + deferred [74] + P4/P5 gộp) · numcheck 2 (probe cụm C 7/7:
10,000/100,000/80–90%/30–40%/60–70%/85–90%/a few hops + 0 số ngoài nguyên liệu toàn body) ·
chống lặp 13 (28% cấm + 34% đúng 2 lượt §5.3+§5.7 + 42%/35% đúng 1 lượt §5.3 + 4 N-cấm +
HiVe-Mem 1 + TagRAG §5.1/§5.6 hồi quy + §5.5 trích thuần + 0 shingle 8-từ) · transition 5
(ch4 hứa ch5 · intro mở từ ch4 · §5.12 hứa ch6 · §5.9→§5.10 hồi quy đợt 6 + MỚI §5.6 kết nối
§5.7 "which is exactly where the next system starts" khớp §5.7 mở "The summary tree's own
measurement is its indictment") · mảnh worklist cụm C 52/52.

Đợt kế (8): mở rộng cụm D §5.7 SiReRAG (+1.900–2.400, đích 2.900–3.100) — input c5-r0-worklist.md
cụm D + bài b11 (a11) · đối chứng non-tree là RAG-Fus (không phải "3 pipeline") · STAR-RAG 28%
cấm lặp (tối đa 34% kèm trích 1 lần đã dùng @§5.3).

---

# ĐÃ THI HÀNH ĐỢT 8 (15/12/2026) — MỞ RỘNG CỤM D: §5.7 SIRERAG

Mở rộng theo worklist cụm D (bài 11 → §5.7 12 khối D.1–D.12): §5.7 641 → 2.945 từ
(đích bảng 2.3 2.900–3.100 ✓). Body toàn chương 14.028 → 16.332 từ (+2.304 — cụm D
band ước +1.900–2.400 ✓; dự phóng sau đợt 10 ~19.600–20.700 > sàn khoán 18.000 +
cổng sàn đợt 11 + 14 mục 补 dự trữ). KHÔNG ĐỤNG ĐÁNH SỐ: refs nguyên vẹn 108, 0
nguồn mới, trích thẳng pool b11 đã map ([1]→[106] SiReRAG · [2]→[13] TruthfulRAG ·
[3]→[5] CommunityKG-RAG · [4]→[15] mKG-RAG · [5]→[8] KG-RAG enterprise · [6]→[43]
HybridRAG · [7]→[28] Temporal-Causal · [8]→[88] RAPTOR · [9]→[105] Zhang 2023 ·
[10]→[87] HippoRAG 2). Ràng buộc riêng đợt 8: §5.7 là nơi [105]/[106] first-appear
→ [105] TRƯỚC [106] giữ đúng; 0 lượt [97]–[104] (first @§5.3) và [107]/[108] (first
@§5.10/§5.11) trong vùng; thứ tự first-appearance [97]→[108] nguyên vẹn. RAG-Fus =
đối chứng non-tree đúng 1 name toàn chương @§5.7 (KHÔNG "3 pipeline" — quy tắc
worklist dòng 12).

Trích 343 → 393 lượt (+50, vẫn 47 nguồn). Cụm D sau mở rộng: 69 lượt/10 nguồn —
[106]:32 [105]:9 [5]:7 [88]:6 [8]:3 [13]:3 [15]:3 [28]:2 [43]:2 [87]:2.
Nguồn mới [97]–[108] 39 → 71 lượt: [105] 3→9 (+6) · [106] 6→32 (+26) — phần thêm
toàn trích lại 2 nguồn ch5 đã map, first vẫn @§5.7 đúng thứ tự.

HỒI QUY P6 ĐỢT 4 (nằm TRONG vùng §5.7 bị thay): draft GIỮ NGUYÊN VĂN byte câu P6
"The static hierarchy compounds the loss by forcing one predetermined structure onto
every query, mismatching broad questions and specific ones alike [105]." + câu mở
"The summary tree's own measurement is its indictment." (khớp transition §5.6 đợt 7)
+ 8 câu nền đợt 2 (RAPTOR contrast · implementation 3–5 mức/50–100 triple · RPI
0.81/0.58 · Vague 0.79/0.61/0.68 · 34% conflicts [15, 8] · Table 1 · Table 2 · bill
2.5×/3×/2.4s/1.8s · RAG-Fus 23%) lồng đúng khối D.3–D.12.

Phiên ghi 1 BƯỚC (không cần patch): c5-r8-finalize.mjs (guard idempotent + backup
c5-r8-backups/body-before-expand.md — re-run exit idempotent OK) splice 1 VÙNG
§5.7→trước §5.8, đầu 66.456 + đuôi 24.812 chars byte-identical, band kiểm đủ,
byte-khớp DB sau ghi. Verify c5-r8-verify.mjs: 68 PASS / 0 FAIL — cấu trúc/band 10
(12 heading · 0 ### · 0 Việt/CJK · band 16.332 · §5.7 2.945 · intro + 11 mục
nguyên vẹn · head/tail byte-identical) · trích 12 (refs 108 · 0 treo toàn sách ·
thứ tự [97]→[108] · [100]–[104] first @§5.3 hồi quy đợt 6 · [105]/[106] first
@§5.7 đúng thứ tự [105]<[106] · [107]@§5.10/[108]@§5.11 không dịch · pool §5.7
sạch 10 nguồn b11) · hồi quy 11 (P1–P6 + Scal [88] + joint support + B2.5 +
deferred [74] + câu mở §5.7) · numcheck 2 (probe cụm D 23/23: 27%/45%/0.81/0.58/
0.79/0.61/0.68/0.83/0.89/0.62/0.71/0.85/0.78/10,000/5,000/8,000/7,000/41%/2.5/23%/
50–100/2.4/1.8 + 0 số ngoài nguyên liệu toàn body) · chống lặp 15 (28% cấm + 34%
đúng 2 lượt §5.3+§5.7 + 42%/35% đúng 1 lượt §5.3 + 4 N-cấm + HiVe-Mem 1 + TagRAG
§5.1/§5.5/§5.6 hồi quy + RAG-Fus 1 name + 0 "3 pipeline" + 0 shingle 8-từ) ·
transition 7 (ch4 hứa ch5 · intro mở từ ch4 · §5.12 hứa ch6 · §5.9→§5.10 + §5.6→§5.7
hồi quy + MỚI §5.7 kết road [87] khớp §5.8 mở "Once the graph is built, retrieval
must choose a piece of it") · mảnh worklist cụm D 55/55.

Đợt kế (9): mở rộng cụm E §5.8 GNNs/PPR (b9 → 1.200–1.400) + §5.10 MemGPT/Mem0/Zep
(b7 → 1.250–1.450), +1.700–2.100 — input c5-r0-worklist.md cụm E + a09/a07 · đối
chứng b9[7] FRAG TÁI DÙNG [37] · E2.3 HippoRAG counterpoint bắt cầu §5.3/§5.9.

---

# ĐÃ THI HÀNH ĐỢT 9 (15/12/2026) — MỞ RỘNG CỤM E: §5.8 GNN/PPR + §5.10 MEMORY HIERARCHIES

Mở rộng theo worklist cụm E (b9 → §5.8 6 khối E1.1–E1.6 · b7 → §5.10 6 khối E2.1–E2.6):
§5.8 429 → 1.304 từ (đích bảng 2.3 1.200–1.400 ✓) · §5.10 484 → 1.365 từ (đích
1.250–1.450 ✓). Body toàn chương 16.332 → 18.088 từ (+1.756 — cụm E band ước
+1.700–2.100 ✓) — VƯỢT SÀN KHOÁN 18.000 sớm 2 đợt (băng kế hoạch sau đợt 9
16.600–20.000 ✓; cổng sàn đợt 11 nay chỉ còn chức chốt, đợt 10 +2.500–2.900 đưa
về ~20.600–21.000 trong băng đích 19.100–22.900). KHÔNG ĐỤNG ĐÁNH SỐ: refs
nguyên vẹn 108, 0 nguồn mới, trích thẳng pool đã map (b9: [1]→[102] HippoRAG ·
[2]→[6] STAR-RAG · [3]→[9] SimGRAG thuần · [4]→[3] LightRAG · [6]→[12] ToG 2.0 ·
[7]→[37] FRAG đối chứng TÁI DÙNG ch2 · b7: [1]→[87] HippoRAG 2 · [2]→[102] ·
[3]→[94] MIRIX-2.0 · [4]/[5]→[23] MemOnce · [6]→[76] HiVe-Mem SỐ-ONLY (name 1
lượt giữ @§5.3) · [7]→[107] MeMAT · [8]→[77] MemFolder thuần). Ràng buộc riêng
đợt 9 giữ nguyên vẹn: [107] first vẫn @§5.10 (E2.2 [94, 107] — MeMAT short/long/
working) · [108] first vẫn @§5.11, 0 lượt ở cả 2 vùng · thứ tự first-appearance
[97]→[108] nguyên vẹn.

Trích 393 → 422 lượt (+29, vẫn 47 nguồn). Cụm E sau mở rộng: 75 lượt/12 nguồn —
§5.8 26 lượt ([102]:8 [3]:5 [37]:5 [12]:4 [9]:3 [6]:1) · §5.10 49 lượt ([102]:12
[94]:11 [87]:9 [23]:7 [77]:5 [76]:4 [107]:1). Nguồn [97]+ 71 → 82 lượt: [102]
9 → 20 (+11) — toàn phần thêm là trích lại nguồn ch5 đã map, first vẫn đúng chỗ.

HỒI QUY trong vùng thay thế: câu mở §5.8 "Once the graph is built, retrieval
must choose a piece of it" (đối âm §5.7 kết road [87] — probe đợt 8) + câu nền
đợt 2 (KAPING/GNN-RAG/SubgraphRAG 3 designs · 1–5 triệu node · quadratic ·
milliseconds · FRAG coarsening/distillation/web-scale · skeleton §5.10: non-
parametric [87,94] · GPU linear/quadratic [23] · importance-recency-context ·
short/long/working [94,107] · timestamping · HippoRAG counterpoint · editorial
single-user · Mem0/Letta/Zep fit · exponential + configuration · hybrid kết)
lồng đúng khối E1.1–E1.6/E2.1–E2.6.

Phiên ghi 1 BƯỚC: c5-r9-finalize.mjs (guard idempotent 'the portfolio beats the
bet' + backup c5-r9-backups/body-before-expand.md — re-run exit idempotent OK)
splice 2 VÙNG §5.8→trước §5.9 + §5.10→trước §5.11, head 86.181 + mid §5.9
10.790 + tail §5.11 7.606 chars byte-identical, band kiểm đủ, byte-khớp DB
sau ghi. Verify c5-r9-verify.mjs: 80 PASS / 0 FAIL — cấu trúc/band 12 (12
heading · 0 ### · 0 Việt/CJK · band 18.088 · §5.8 1.304 · §5.10 1.365 · head/
mid/tail byte-identical · 10 mục ngoài cụm nguyên vẹn) · trích 13 (refs 108 ·
0 treo toàn sách · thứ tự [97]→[108] · [100]–[104] first @§5.3 hồi quy đợt 6 ·
[105]/[106] first @§5.7 đúng thứ tự · [107]@§5.10/[108]@§5.11 không dịch · pool
§5.8 sạch 6 nguồn b9 + 0 [97]+ ngoài [102] · pool §5.10 sạch 7 nguồn b7 + 0
[97]+ ngoài [102]/[107]) · hồi quy 15 (P1–P6 + Scal [88] + joint support +
B2.5 + deferred [74] + câu mở §5.7 + §5.7 kết [87] + bridge §5.6→§5.7 + MỚI câu
mở §5.8 đợt 8 + bridge §5.9→§5.10 đợt 6) · numcheck 2 (probe cụm E 3/3: 100
million/1–5 million/2024 + 0 số ngoài nguyên liệu toàn body) · chống lặp 19
(28% cấm + 34% đúng 2 lượt §5.3+§5.7 + 42%/35% đúng 1 lượt §5.3 + 4 N-cấm +
HiVe-Mem 1 @§5.3 + TagRAG §5.1/§5.5/§5.6 hồi quy + SimGRAG thuần §5.8 +
MemFolder thuần §5.10 + RAG-Fus 1 @§5.7 + 0 '3 pipeline' + 0 shingle 8-từ) ·
transition 8 (ch4 hứa ch5 · intro mở từ ch4 · §5.12 hứa ch6 · §5.9→§5.10 +
MỚI §5.10 mở nguyên văn + §5.10 kết 'bill attached' khớp §5.11 mở 'graph is
worth reading' + §5.8 kết khối hybrid-choice + FRAG/Letta/Graphiti đúng mục) ·
mảnh worklist cụm E 81/81.

Đợt kế (10): mở rộng cụm F §5.11 Silent Cascade (b3 → 3.400–3.600, mục dài
nhất chương) + §5.12 chốt + transition ch6 (500–700), +2.500–2.900 — input
c5-r0-worklist.md cụm F + a03 · [108] ICCAMS first-appear @§5.11 (5 lượt có
sẵn, pool b3 đã map key-map bảng B: [2]/[3]/[6]/[9]/[12]/[15]/[28]/[33]/[43]/
[87]/[92]/[108]) · §5.12 kết nối §5.11 verification loop → self-correcting =
mầm ch6 Self-Reflection (hứa ch0 §1.8).

---

# ĐÃ THI HÀNH ĐỢT 10 (15/12/2026) — MỞ RỘNG CỤM F: §5.11 SILENT CASCADE + §5.12 CHỐT + TRANSITION CH6

Mở rộng theo worklist cụm F (b3 → §5.11 6 khối F1.1–F1.6 · §5.12 chốt ledger +
transition ch6): §5.11 706 → 3.514 từ (đích bảng 2.3 3.400–3.600 ✓ — 6 khối
584/584/600/591/585/559) · §5.12 416 → 540 từ (đích 500–700 ✓). Body toàn
chương 18.088 → **21.020 từ (+2.932** — cụm F band worklist +2.500–2.900, trần
mềm theo khoán: "cao hơn mức trần cũng được"). **12/12 MỤC ĐẠT BAND BẢNG 2.3**
(§5.1 1.930 · §5.2 1.117 · §5.3 1.743 · §5.4 1.695 · §5.5 1.519 · §5.6 1.533 ·
§5.7 2.945 · §5.8 1.304 · §5.9 1.579 · §5.10 1.365 · §5.11 3.514 · §5.12 540) —
kế hoạch v2 hoàn thành sớm: băng đích thiết kế 19.100–22.900 ĐẠT, sàn khoán
18.000 vượt 3.020 từ, trần 21.000 vượt 20 từ (mềm). KHÔNG ĐỤNG ĐÁNH SỐ: refs
nguyên vẹn 108, 0 nguồn mới, trích thẳng pool b3 đã map bảng B (b3[1]→[13]
TruthfulRAG · b3[2]→[13] bản arXiv cùng paper · b3[3]→[2] Graph RAG JAIMLD ·
b3[4]→[108] ICCAMS · b3[5]→[12] ToG 2.0 · b3[6]→[28] Temporal-Causal ·
b3[7]→[92] SciRep · b3[8]→[43] HybridRAG · b3[10]→[15] mKG-RAG; b3[9]→[33]
Document KG KHÔNG vào body — bài gốc chỉ có [33] trong refs, không trích trong
body → cấm trích treo). Ràng buộc riêng đợt 10 giữ nguyên vẹn: [108] ICCAMS
first-appear @§5.11 (5 lượt → 14 lượt, toàn bộ trong vùng §5.11 mới) · §5.12
KHÔNG trích gì ngoài [2] (mầm self-correcting b3[3]) · thứ tự first-appearance
[97]→[108] nguyên vẹn.

Trích 422 → 494 lượt (+72, vẫn 47 nguồn). Cụm F sau mở rộng: 109 lượt/8 nguồn —
§5.11 108 lượt ([13]:34 [28]:23 [108]:14 [43]:11 [12]:8 [2]:7 [15]:6 [92]:5) ·
§5.12 1 lượt ([2]). Nguồn [97]+ 82 → 93 lượt: [108] 5 → 14 (+9) — toàn phần
thêm là trích lại nguồn ch5 đã map, first vẫn @§5.11 đúng chỗ.

HỒI QUY trong vùng thay thế: câu mở §5.11 "Every system in this chapter
assumes the graph is worth reading" (khớp §5.10 kết "bill attached" — probe
đợt 9) + toàn bộ câu nền đợt 2 lồng đúng khối F1.1–F1.6 (numbers ordinary and
damning · retrieval launders · machinery is concrete · oversight back in ·
mitigation bills 300–500% · where the field goes from here) + §5.12 mở "The
chapter's ledger closes on structure itself" · hứa ch6 "self-reflection, the
intervention Chapter 1 promised as the book's next stop" · câu kết "The graph
taught the system what it knows; reflection is what teaches it what it does
not".

Phiên ghi 1 BƯỚC: c5-r10-finalize.mjs (guard idempotent 'Embracing the
complexity of knowledge representation instead of denying it' + backup
c5-r10-backups/body-before-expand.md — re-run exit idempotent OK) splice 1
VÙNG ĐUÔI §5.11+§5.12 (2 mục cuối chương — head 115.311 chars byte-identical,
đuôi mới 27.908 chars thay 7.606 chars cũ), band kiểm đủ, byte-khớp DB sau
ghi. Tiền kiểm c5-r10-precheck.mjs ĐẠT trước ghi (pool · shingle · numcheck ·
probe 25/25). Verify c5-r10-verify.mjs: **82 PASS / 0 FAIL** — cấu trúc/band
(băng 21.020 · §5.11 3.514 · §5.12 540 · head byte-identical · 10 mục ngoài
cụm nguyên vẹn · SÀN KHOÁN ≥18.000 đạt 21.020) · trích 12 (refs 108 · 0 treo
toàn sách · thứ tự [97]→[108] · [105]/[106] @§5.7 · [107] @§5.10 · [108]
@§5.11 · pool §5.11 = 8 nguồn b3 · §5.12 chỉ [2]) · hồi quy 21 (P1–P6 đợt 4 +
Scal/joint đợt 5 + B2.5 đợt 6 + deferred [74] đợt 7 + §5.7 open/kết + bridge
§5.6→§5.7 đợt 8 + open §5.8 + bridge §5.9→§5.10 + §5.10 open/kết + §5.8 kết
đợt 9 + MỚI đợt 10: §5.11 mở + §5.12 mở + §5.12 kết) · numcheck 2 (probe cụm
F 6/6: 85–90% · 60–75% · 70–80% · 300–500% · 2020 · 2024 + 0 số ngoài nguyên
liệu toàn body) · chống lặp 18 (28% cấm + 34% đúng 2 lượt §5.3+§5.7 + 42%/35%
1 lượt §5.3 + 4 N-cấm + HiVe-Mem 1 @§5.3 + TagRAG 3 quy tắc + SimGRAG thuần
§5.8 + MemFolder thuần §5.10 + RAG-Fus 1 @§5.7 + 0 '3 pipeline' + 0 shingle
8-từ — strip heading cấu trúc, va chạm giả heading §5.12 'The Rest of the
Intervention Map' + 'The chapter's ledger' với ch0–ch4 là có sẵn từ đợt 2,
không phải prose mới) · transition 7 (ch4 hứa ch5 · intro mở từ ch4 · §5.12
hứa ch6 + mầm self-correcting [2] · LightRAG/LazyGraphRAG vào ledger đúng
mục · FRAG/Letta/Graphiti hồi quy) · mảnh worklist cụm F 78/78 · bảng đích/
đạt 12 mục **12/12 ĐẠT**.

Đợt kế (11): CỔNG SÀN + card-check vòng 2 + gap-scan 11 hệ + rà lặp chéo +
probes — đo body (21.020 ≥ 18.000 → SÀN ĐẠT, KHÔNG cần đợt 11b 补; 18.000–
19.100 → 补 nhẹ — thực tế vượt 19.100 luôn nên chỉ chốt chức năng) · gap-scan
11 hệ (±700 + cấp mục §) · rà lặp chéo ch0–ch3 shingle 10-từ (GraphRAG ch0
giữ brief; STAR-RAG [6] 34% tiền lệ; TriRAG/KG-Anchored/Talk2Doc tham chiếu
không lặp) · probes chống tụt mảnh đợt 2–10 · 补 dự trữ worklist CỤM F chưa
tiêu (b3[2] hardware chi tiết 80–100 · b3[5] standardized eval metrics +
ethics + accessibility 100–140 · b3[7] domain protocols chi tiết 60–80) —
chỉ giãn nếu gap-scan phát hiện thiếu, không tiêu trước.

---

# ĐÃ THI HÀNH ĐỢT 11 (15/12/2026) — CỔNG SÀN + GAP-SCAN + CARD-CHECK VÒNG 2 + RÀ LẶP CHÉO + PROBES

Cổng sàn (c5-r11-gate.mjs): body:ch5 đo từ DB **21.020 từ ≥ SÀN 18.000 (+3.020)** · băng
đích thiết kế 19.100–22.900 ĐẠT · trần mềm 21.000 vượt +20 — **KHÔNG cần đợt 11b 衜**,
khoán dự trữ cụm F (b3[2] hardware 80–100 · b3[5] eval/ethics/accessibility 100–140 ·
b3[7] domain protocols 60–80) GIỮ NGUYÊN không tiêu (gap-scan không phát hiện thiếu).
12/12 mục bảng 2.3 đo lại độc lập: 1.930 · 1.117 · 1.743 · 1.695 · 1.519 · 1.533 · 2.945 ·
1.304 · 1.579 · 1.365 · 3.514 · 540 — khớp đợt 10 từng con.

Gap-scan 11 hệ (c5-r11-gapscan.mjs khuôn cards-r7-gapscan.mjs Phase 7: ±700 ký tự +
CẤP MỤC §, adjudication ĐÚNG MỤC NHÀ từng card; cặp bug mã hoá card phát hiện + vá ngay:
ký hiệu F* làm lệch cột 15 ô + chuỗi GNN-subgraph 16 ký tự → 15): bảng quét
c5-r11-gapscan.md (phần A 11 hệ chính 13 hàng tên · B tầng đoạn + X · C tổng kết ·
D adjudication). Regex Phase 7 flag 50 ô F + 15 ô N — adjudication tay toàn bộ:
**50/50 ô F ĐẠT** (regex hụt từ vựng ch5 — sách diễn đạt lineage/2-pha/trace/sweet-spot
bằng văn riêng: "family line" · "before any query arrives" · "steps stack in that
order" · "wins outright"; machine-check verify mục 3 CARD 38/38 probe đích PASS) ·
**15/15 ô N HỢP LỆ** (dương tính giả: "second stage" giai đoạn pipeline · "LLM prompting"
kỹ năng · "datasets/benchmark/semantic similarity/responsiveness" định tính — 0 bịa
số do numcheck khóa toàn body). KẾT LUẬN: **11/11 hệ mức 3 hoặc ô N hợp lệ, không hệ
tụt sau giãn.**

Verify tổng c5-r11-verify.mjs (khuôn Phase 7 thu nhỏ — 9 mục): **93 PASS / 0 FAIL**:
(1) cổng sàn 3 · (2) khuôn chốt 11 (12 heading · 0 ### · 0 Việt/CJK · 0 placeholder ·
refs 108 liên tục · 0 trích treo toàn sách · appendix [97]–[108] · render marked sạch
3 section · The Source sạch · **ch0–ch3 nguyên vẹn 7.184/6.357/11.321/12.346** — bảo
chứng không đợt nào đụng chương cũ) · (3) card-check vòng 2 38/38 + N-artifact 8/8 ·
(4) probes chống tụt: P1–P6 + 3 deferred (Scal [88] · joint support · B2.5 [87] ·
financial [74]) + 13 hồi quy câu mở/kết/bridge đợt 5–10 + 12 hệ chính có tên +
baseline 111 probes đợt 2 (3 probe adjudicated khớp văn mới: "the quietest limitation
is epistemic" đợt 5 · "Domain ontologies" hoa đợt 7 · "chronological information" đúng
mảnh B2.6 — khuôn r7-verify sửa probe khớp văn) + **mảnh worklist cụm A–F 312/312 đủ**
(A18+B28+C52+D55+E81+F78) + **mảnh dài ≥30 ký tự đúng 1 lần 212/212** (1 trùng chuỗi
con B1.7×C3.5 "conflict-resolution mechanisms" — 2 mảnh hợp lệ §5.3+§5.6, tách probe
"sophisticated conflict-resolution mechanisms" riêng) · (5) numcheck 0 con số ngoài
nguyên liệu · (6) chống lặp + N-cấm 21 (28% cấm ch2 + 34% đúng 2 lượt §5.3+§5.7 +
42%/35% 1 lượt §5.3 + 4 N-cấm 0 match + 7 hệ 7H 0 nhắc ch5 + HiVe-Mem 1 + TagRAG 3 quy
tắc + SimGRAG/MemFolder thuần + RAG-Fus 1 @§5.7 + 0 "3 pipeline") · (7) **rà lặp chéo
ch0–ch3: 0 shingle 10-từ lặp nội dung** (strip heading khuôn r9/r10 + REFRAIN Phase 7;
GraphRAG ch0 brief nguyên vẹn — card chính dồn ch5; STAR-RAG 28%/22% toàn sách 1 lần)
· (8) trích/pool 8 (first [97]→[108] thứ tự giữ · [100]–[104] @§5.3 · [105]/[106] @§5.7
· [107] @§5.10 · [108] @§5.11 · pool §5.11 = 8 nguồn b3 · §5.12 chỉ [2]) · (9) bảng
đích/đạt 12/12 + phân bố trích 494 lượt (58·42·39·24·25·24·69·26·29·49·108·1).

0 vá DB — đợt 11 thuần kiểm chứng (không mảnh nào thiếu, không lặp nào cần vá, khác
Phase 7 từng vá TriRAG −10 từ). Tư liệu đợt: c5-r11-gate.mjs · c5-r11-gapscan.mjs ·
c5-r11-verify.mjs · c5-r11-gapscan.md (bảng quét + adjudication) · c5-r11-body-dump.md
(dump phục vụ soi tay).

Đợt kế (12): chốt chương — verify tổng thể khuôn chốt 8 bước, đo tỷ lệ % core/toàn bộ,
bảng đích/đạt từng mục, commit + push + xác minh GitHub API + báo cáo TB kèm bảng card
11 hệ trước/sau + giải trình sàn/trần theo khoán. KHÔNG xuất bản thử PDF/EPUB.

---

# ĐÃ THI HÀNH ĐỢT 12 (15/12/2026) — CHỐT CHƯƠNG CH5: VERIFY TỔNG THỂ + ĐO TỶ LỆ CUỐI

Verify chốt c5-r12-final-verify.mjs (khuôn c4-r7-final-verify.mjs mở rộng 12 mục +
khóa hồi quy đợt 11): **50 PASS / 0 FAIL** — 12 nhóm kiểm:

1. refs toàn sách 108 mục liên tục [1]–[108] không trùng/thiếu.
2. 0 trích treo toàn sách (5 body 111·123·212·342·494 lượt + appendix).
3. appendix 108 chú giải khớp References 0 lệch · 12 chú giải mới [97]–[108] nguyên vẹn.
4. render marked sạch 8 section (5 body + refs + appendix + preface).
5. 0 ký tự Việt/CJK 5 body + refs + appendix (preface chỉ 3 ký tự chữ ký tác giả).
6. 12 heading §5.1–§5.12 liền mạch · 0 ### · 0 trùng · outline chương cũ nguyên vẹn
   (ch0 §1.1–1.8 · ch1–ch3 §x.1–§x.9).
7. số từ cuối: body ch5 **21.020** = 236 intro + 12 mục khớp đợt 10/11 từng con
   (1.930·1.117·1.743·1.695·1.519·1.533·2.945·1.304·1.579·1.365·3.514·540) · ch0–ch3
   nguyên vẹn 7.184/6.357/11.321/12.346.
8. preface nguyên vẹn 929 từ · sạch The Source · 5 chương biên tập sạch The Source.
9. 0 placeholder/TODO · 52 nhóm gộp [n, n] đúng format.
10. chuyển tiếp ch4→ch5→ch6: mở "Chapter 4 ended with the widest units" · ch4 kết hứa
    ch5 · §5.12 hứa ch6 self-reflection (Intervention Map) + mầm self-correcting [2].
11. KHÓA HỒI QUY ĐỢT 11 trước khi chốt: CARD probe đích 38/38 · N-artifact 8/8 ·
    P1–P6 @ đúng mục · 4 deferred (Scal [88] §5.2 · joint support §5.1 · B2.5 [87] §5.9
    · financial [74] §5.5) · 12 hồi quy câu mở/kết/bridge đợt 5–10 · 12 hệ chính có tên.
12. ĐO TỶ LỆ CUỐI (khoán TB 18.000–21.000): body **21.020 từ = 95,6% thước core
    (21.996) · 69,9% thước toàn bộ (30.054)** · sàn cứng 18.000 đạt vượt +3.020 · trần
    mềm 21.000 vượt +20 (được phép) · băng đích thiết kế 19.100–22.900 ĐẠT ·
    **bảng đích/đạt 12 mục: 12/12 ĐẠT, 0 hụt, 0 vượt** (§5.1 98% · §5.2 95% · §5.3 94%
    · §5.4 88% · §5.5 85% · §5.6 86% · §5.7 90% · §5.8 95% · §5.9 91% · §5.10 96%
    · §5.11 94% core) · phân bổ trích 494 lượt/47 nguồn khớp đợt 11
    (58·42·39·24·25·24·69·26·29·49·108·1).

CHƯƠNG 5 CHỐT: 5/5 chương biên tập xong — body tổng 58.228 từ (7.184+6.357+11.321+
12.346+21.020) · toàn bản thảo 69.101 từ (thêm preface 929 + refs 2.195 + appendix
7.749) · ch6 Self-Reflection (9 bài) là chương kế theo cùng khuôn 12 đợt + cổng sàn
(đo trước bằng c5-plan-measure.mjs để đặt băng khoán riêng). 0 ghi DB toàn đợt 12 —
thuần kiểm chứng + tư liệu. KHÔNG xuất bản thử PDF/EPUB (giữ chỉ thị TB). Tư liệu đợt:
c5-r12-final-verify.mjs (script chốt chạy lại được bất cứ lúc nào).
