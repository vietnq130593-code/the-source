# C4 KEY MAP — {{key}} → nguồn (đợt 1 biên tập, 11/12/2026)

Bản thảo: scripts/tmp/ch4-merged-draft.md · Chương 4 "Retrieval Units & Contextual Embeddings"
(chapterId cfbc638f-4c75-4655-ac7c-aaf5c4bce555) · 3.543 từ · 87 trích dẫn · 42 nguồn duy nhất
(27 tái dùng [1]-[80] + 15 nguồn mới chờ đánh số từ [81]).

Chỉ thị TB khi phê duyệt chương 3 (11/12): KHÔNG chẩn độ dài theo chương khác — nội dung
đầy đủ về chiều sâu là trọng tâm. Chương 4 hợp nhất 9 bài (21.434 từ core), giữ toàn bộ
số liệu/mécanisme đặc thù; độ dài (3.543 từ) do nội dung quyết định.

## TÁI DÙNG (đã có trong References sách — giữ số cũ, đã đối chiếu)

| key | số | nguồn |
|---|---|---|
| kg-survey | [1] | A Survey of Knowledge Graph Enhanced RAG — IEEE ICEI (2025) |
| simple-effective | [3] | Simple Is Effective — ICLR/arXiv (2024) |
| communitykg | [5] | CommunityKG-RAG — arXiv (2024) |
| star-rag | [6] | STAR-RAG — Electronics (2026) |
| tog-2 | [12] | Think-on-Graph 2.0 — arXiv (2024) |
| truthfulrag | [13] | TruthfulRAG — AAAI (2025) |
| mkg-rag | [15] | mKG-RAG — SIGIR (2025) |
| incentivizing | [20] | Incentivizing Self-Learning via RL — HF Papers (2026) |
| sparse-read | [21] | Read Less, Solve More (SparseRead) — HF Papers (2026) |
| cobbleai | [22] | CobbleAI — Academia AI and Applications (2026) |
| memonce | [23] | MemOnce — arXiv (2026) |
| agentic-reasoning-survey | [24] | A Survey of Agentic Reasoning — arXiv (2026) |
| pilotrl | [25] | PilotRL — arXiv (2025) |
| beyond-leaderboard | [29] | Beyond the Leaderboard — arXiv (2026) |
| customer-service-qa | [32] | KG-RAG for Customer Service QA — SIGIR (2024) |
| llm-agents-qa-survey | [36] | A Survey of LLM Agents for QA — arXiv (2025) |
| frag | [37] | FRAG — ACL (2025) |
| icecet | [38] | Enhancing RAG Systems with KGs — ICECET (2024) |
| recap | [39] | ReCAP — NeurIPS (2025) |
| hybridrag | [43] | HybridRAG — ICAIF (2024) |
| iot-compliance | [44] | IoT Device Security Compliance — ISI (2025) |
| talk2doc | [61] | Talk2Doc — ICIC Poster (2025) |
| trirag | [63] | Extending TriRAG — IJSC (2025) |
| skinmind | [65] | SkinMind — HF Papers (2026) |
| doc-graphrag | [74] | Document GraphRAG — Electronics (2025) |
| tor-rag | [75] | ToR-RAG — JKSCI (2025) |
| hive-mem | [76] | HiVe-Mem — HF Papers (2026) |
| memfolder | [77] | MemFolder — arXiv (2026) |
| schema-matching | [79] | KG-based RAG for Schema Matching — HF Papers (2026) |

Tổng: 27 nguồn tái dụng (iot-compliance [44] trích ở §4.5; truthfulrag [13] và memonce [23]
nằm trong bài gốc nhưng KHÔNG trích trong bản thảo hợp nhất — không đưa vào).

(Đối chiếu đợt 2 sẽ kiểm từng số trước khi ghi DB.)

## NGUỒN MỚI (chờ đánh số từ [81] theo thứ tự xuất hiện — đợt 2 chốt)

| key | nguồn |
|---|---|
| topology-hub | Topology Hub Optimal Transport: Eliminating Long Context Dilution at Flash Speed — arXiv (2026) |
| megarag | MegaRAG: Multimodal Knowledge Graph-Based Retrieval Augmented Generation — ACL (2026) DOI 10.18653/v1/2026.acl-long.2218 |
| tcm-qa | Improving TCM question answering through tree-organized self-reflective retrieval with LLMs — Frontiers in Medicine (2026) DOI 10.3389/fmed.2026.1752778 |
| decision-columns | Decision Columns as an Index: Interpretable Embeddings for Explainable Entity Matching and Search — arXiv (2026) |
| from-rag-to-memory | From RAG to Memory: Non-Parametric Continual Learning for Large Language Models — arXiv (2025) |
| raptor | RAPTOR: Recursive Abstractive Processing for Tree-Organized Retrieval — arXiv (2024) |
| gov-scheme | Hybrid Retrieval for Government Scheme Search in English and Marathi — arXiv (2026) |
| medrag | MedRAG: Enhancing RAG with Knowledge Graph-Elicited Reasoning for Healthcare Copilot — WWW (2025) DOI 10.1145/3696410.3714782 |
| kg-guided | Knowledge Graph-Guided Retrieval Augmented Generation — NAACL (2025) DOI 10.18653/v1/2025.naacl-long.449 |
| sumedang | A Hybrid Semantic QA System for the History of Sumedang Larang — ICoSEIT (2025) DOI 10.1109/icoseit67010.2025.11290830 |
| decision-support | Construction of intelligent decision support systems through integration of RAG and knowledge graphs — Scientific Reports (2025) DOI 10.1038/s41598-025-19257-3 |
| long-context-scaling | Effective Long-Context Scaling of Foundation Models — NAACL (2024) DOI 10.18653/v1/2024.naacl-long.260 |
| mirix2 | MIRIX-2.0: Multi-Agent Memory System — HF Papers (2026) |
| embodied-harness | Embodied-Harness: Towards Recursive Self-Improvement for Robotic Manipulation — arXiv (2026) |
| dycraft | DyCraft: An Agentic System for Long-Horizon 4D Scene Generation — HF Papers (2026) |

## NGUỒN CÓ TRONG BÀI GỐC NHƯNG KHÔNG TRÍCH (đệm/ngoài trọng tâm)

- Tree-Ising (HF Papers) — chỉnh sửa mô hình bit-level, ngoài chủ đề đơn vị truy xuất
- Inhomogeneous Cutoff Regularization of Loops in Cosmological Correlators — vật lý hạt
- Ordinal Date and Tree Diameter … Swallow-Tailed Kite Nest Survival — sinh thái chim
- Scaling inference with remote-sensing foundation models — viễn thám
- Rank-Order Correlation-Based Feature Vector Context Transformation (2018) — LTR cũ
- Enhancing clinical reasoning … scaling laws medical LLMs — huấn luyện y khoa
- The Value of Thinking: zero-or-T reasoning — quyết định khi-nào-reason, ngoài phạm vi
- Risk-Controlled Test-Time Adaptation for VLA Models — không được trích trong thân bài gốc

(Ứng viên rà soát mở rộng sau nếu TB yêu cầu — đối chiếu khuôn ch3: 2 ứng viên bandit-rag/gov-scheme;
chương 4 đã dùng gov-scheme, bandit-rag vẫn còn ứng viên chung.)

## ĐỢT 2 — ĐÃ CHỐT ĐÁNH SỐ (11/12/2026, script c4-finalize-manuscript.ts)

15 nguồn mới đánh [81]-[95] theo thứ tự xuất hiện đầu trong bản thảo:
topology-hub=81 · megarag=82 · tcm-qa=83 · decision-columns=84 · from-rag-to-memory=85 ·
raptor=86 · gov-scheme=87 · medrag=88 · kg-guided=89 · sumedang=90 · decision-support=91 ·
long-context-scaling=92 · mirix2=93 · embodied-harness=94 · dycraft=95.
(Đối chiếu trước khi ghi: 27 số tái dùng khớp tiêu đề References hiện có — script throw nếu lệch.)

ĐÃ GHI DB: body:cfbc638f = 3.543 từ (87 trích dẫn → [n], 14 nhóm [n, n]) · References +15 mục
[81]-[95] (toàn sách 95 mục, liên tục 1-95, không trùng thiếu) · Appendix +1.099 từ (15 chú
giải + 6 nhóm datasets/metrics). Kiểm chứng c4-final-verify.mjs đạt hết: 42 số trích đều có
mục, 15 nguồn mới đều được trích, render sạch, không ký tự Việt/CJK lẫn.

## ĐỢT 3 — KIỂM CHỨNG XUẤT BẢN (11/12/2026)

Xuất qua app route /api/books/:id/export: PDF 5,5 MB (11,6s) — mục lục + Chương 4 hiện 1 mục
liền mạch, đủ 9 mục 4.1-4.9, trích dẫn [81]/[95] có mặt, khối References ch4 + chú giải
appendix ([86] RAPTOR) đúng vị trí; EPUB 10,4 MB (2,8s) HTTP 200. App stats sau đợt:
28.907 từ đã biên tập / 7 mục đã biên tập / 5 chương chờ (ch5-ch9).

## ĐỢT 5 CH3 — BỊ DỒN SỐ DO ĐỢT 5 CHƯƠNG 3 (11/12/2026, script c3-r5-finalize.ts)

Ch3 rà mở rộng thêm 2 nguồn vào khối ch3 (bandit-rag [81] + gov-scheme [82] — gov chuyển
MỤC THAM CHIẾU + chú giải về khối ch3 vì ch3 là nơi xuất hiện đầu) → toàn sách còn **96 mục
liên tục [1]-[96]**, khối ch4 dồn còn 14 mục **[83]-[96]**. Bảng số MỚI của khối ch4 trong DB:

| nguồn | số cũ | số MỚI |
|---|---|---|
| topology-hub | [81] | **[83]** |
| megarag | [82] | **[84]** |
| tcm-qa | [83] | **[85]** |
| decision-columns | [84] | **[86]** |
| from-rag-to-memory | [85] | **[87]** |
| raptor | [86] | **[88]** |
| gov-scheme | [87] | **[82]** (tái dùng — mốc đã ở khối ch3) |
| medrag | [88] | **[89]** |
| kg-guided | [89] | **[90]** |
| sumedang | [90] | **[91]** |
| decision-support | [91] | **[92]** |
| long-context-scaling | [92] | **[93]** |
| mirix2 | [93] | **[94]** |
| embodied-harness | [94] | **[95]** |
| dycraft | [95] | **[96]** |

Đồng bộ đã ghi DB: body:cfbc638f dồn mọi trích theo map trên (map MỘT lần qua, giữ thứ tự
nhóm gộp — vd [74, 83]→[74, 85], [92, 24]→[93, 24], [24, 95]→[24, 96], [82, 3]→[84, 3]);
References khối ch4 dồn + xóa dòng gov-scheme; Appendix khối ch4 dồn 14 chú giải, chú giải
gov-scheme chuyển về khối ch3. Kiểm chứng c3-r5-verify.mjs: body ch4 87 trích không treo,
[82] gov tái dùng đúng, mọi chú giải khớp mục. Chi tiết đầy đủ: c3-key-map.md mục ĐỢT 5.
27 số tái dùng [1]-[80] của ch4 KHÔNG đổi.

## ĐỢT 4 CH4 — RÀ BIÊN TẬP VIÊN TOÀN VĂN (11/12/2026, theo kế hoạch 7 đợt c4-rounds-plan.md)

- Tỷ lệ giữ nguyên liệu (c4-plan-measure.mjs, 2 thước): ch1 54,2%/77,5% · ch2 46,7%/62,6%
  · ch3 43,9%/56,5% · **ch4 13,2%/16,5%** (3.543/26.933) — mỏng nhất sách. Mục tiêu đợt 5+6:
  ≈44-46% thước toàn bộ → cần +~8.400 từ, chia 2 đợt mở rộng A (bài 1+8+6) + B (bài 0+2+3+4+5+7).
- Worklist khôi phục: **c4-r4-restore-candidates.md** — 42 mục theo 9 bài (cụm A 20 mục cho
  đợt 5 · cụm B 22 mục cho đợt 6) + giãn chiều sâu toàn mục; trích dẫn dự kiến đều là số
  sẵn có trong sách.
- Rà 48 con số (c4-r4-numcheck.mjs): **0 lỗi số học** (khác ch3 — không có mâu thuẫn nội bộ
  nguồn); mọi số liệu đặc thù khớp nguồn từng con. **3 điểm diễn đạt đã vá DB** (c4-r4-patch.mjs,
  body 3.543 → 3.547 từ, 87 trích không đổi): §4.2 rơi chữ "up to" ở 22% lâm sàng / 30%
  procedural / 30% TCM — nguồn ghi "up to" cả 3.
- Soi chuỗi attribution mọi điểm nghi: 49-67%→[88] (bài 4 tự trích RAPTOR, số đo ở
  Dataset/Metrics 20 truy vấn) · 40%/60% late chunking→[74] (bài 2 trích Document GraphRAG)
  · 30-50%/selectivity→[38]/[92] (bài 0 trích ICECET/decision-support) — đều khớp nguồn gốc.
- Ứng viên nguồn đợt 5/6: bandit-rag [81] (tái dùng khối ch3 — chọn đơn vị thích ứng);
  truthfulrag [13] (tái dùng, có trong refs gốc bài 6 — grounding 6.3); memonce [23]
  (tái dùng, có trong refs gốc bài 8 — bộ nhớ 8.7). 8 nguồn đệm ngoài trọng tâm: KHÔNG vào
  trừ khi nội dung khôi phục chạm. Nếu thêm nguồn mới bất ngờ: đánh [97]+, map một lần.
- Chuyển tiếp ch3→ch4 và ch4→ch5 khớp; kiểm chứng c4-final-verify.mjs đạt sau vá
  (42 số trích đủ mục, chú giải khớp, render sạch).
- Tư liệu đợt 4: c4-r4-restore-candidates.md (worklist chính) · c4-r4-body.md (dump trước vá)
  · c4-r4-articles.md (dump đủ 9 bài) · c4-r4-number-raw.txt · c4-r4-dump.mjs /
  c4-r4-numcheck.mjs / c4-r4-patch.mjs · c4-plan-measure.mjs/.txt (đo baseline).
- KHÔNG commit đợt này — theo kế hoạch, tư liệu đợt 4-7 gộp commit "rà soát chương 4" ở đợt 7.

## ĐỢT 5 CH4 — MỞ RỘNG A: PHỔ ĐƠ VỊ TRUY XUẤT & KINH TẾ ĐỌC (12/12/2026)

- **Đã ghi DB** (c4-r5-finalize.mjs, guard idempotent + backup c4-r5-body-backup.md): body 3.547 → **7.289 từ** (+3.742), chỉ ghi body:cfbc638f — References/Appendix KHÔNG đụng (không nguồn mới → không đụng đánh số, đúng chỉ thị rủi ro thấp nhất của kế hoạch).
- **Giãn §4.1–§4.3 theo worklist cụm A — 20/20 mục**: bài 1 Retrieval Units 8/8 (1.1 phân cấp/thứ bậc + ví dụ bệnh–triệu chứng–điều trị · 1.2 nhất quán theo domain · 1.3 chọn thước đo theo domain · 1.4 khối tranh cãi mở rộng: kết quả mâu thuẫn + khái quát hóa + scalability trái chiều + chiều thời gian + đạo đức digestion/echo · 1.5 MegaRAG/DocGraphRAG + 22% sản xuất · 1.6 định tuyến thích ứng real-time · 1.7 chi phí chuyên môn & bảo trì (versioning vs re-digest, hạ tầng, tích hợp) · 1.9 hướng lai: đa modal/temporal/provenance/scalable hybrid) · bài 8 Chunk vs Source-Level 8/8 (8.1 con số 15-30% · 8.2 phân loại digest extractive/abstractive · 8.3 sổ tính 2 danh mục 4 dòng · 8.4 sổ token 25-30K vs 30K→2K + 40-60% + biên/edge · 8.5 SparseRead thắng/thua + hybrid fallback · 8.6 nhận biết truy vấn digest-trước + tự học + phân loại truy vấn + 20-30% · 8.7 MemOnce · 8.8 ứng dụng y/luật) · bài 6 Proposition 4/4 (6.1 câu lồng/đè + ngữ cảnh quyết định đơn vị + annotator · 6.2 quá mịn + thiếu benchmark · 6.3 grounding/faithfulness · 6.4 tổ chức cấu trúc proposition + domain đặc thù).
- **Trích dẫn**: 87 → 213 lần dẫn (154 nhóm gộp) · 42 → **44 nguồn duy nhất** — 2 nguồn tái dùng đã có sẵn mục References (không đụm đánh số): truthfulrag [13] (mục 6.3, đúng dự đoán đợt 4) + memonce [23] (mục 8.7, đúng dự đoán đợt 4). Bandit-rag [81] để đợt 6 như kế hoạch.
- **Kiểm chứng c4-r5-verify.mjs — ĐẠT 10/10**: refs 96 mục liên tục · khối ch4 [83]-[96] đủ 14 · không trích treo · [13]/[23] hợp lệ · 96 chú giải khớp mục · render marked sạch · không ký tự Việt/CJK · 9 mục 4.1-4.9 · intro + §4.4-§4.9 byte-identical với trước ghi (đợt 5 chỉ giãn §4.1-§4.3 như kế hoạch).
- **Đo sau đợt**: 7.289/26.933 = **27,1% thước toàn bộ** (34,0% thước core). Kế hoạch đích đợt 5 ≈ 7.900-8.300 (29-31%): **lệch -611 từ** so cột dưới — 20/20 mục worklist + giãn chiều sâu đã triển khai hết ở mật độ khuôn sách, chất liệu cụm A không còn để khai thác thêm mà không lặp/độn (nguyên tắc TB: nội dung quyết định độ dài, không nhồi). Phần thiếu chuyển budget sang đợt 6: đích hiệu chỉnh đợt 6 ≈ **12.100-12.500** (vẫn đích 44-46% toàn bộ sau 2 đợt).
- **Chuyển tiếp giữ nguyên**: mở đầu §4.1 ("Chapter 3 closed with the merged stream…") và cuối §4.9 nhắc RAPTOR + "summary trees and knowledge graphs" khớp ch5 — đợt 5 không đụng 2 chỗ này (đã đối soát byte-identical).
- **Tư liệu đợt 5**: c4-r5-dump.mjs (dump body + tách 3 bài) · c4-r5-a1-retrieval-units.md / c4-r5-a8-chunk-source.md / c4-r5-a6-proposition.md (bài gốc) · c4-r5-head1.md + c4-r5-head2.md (bản thảo §4.1-§4.3) · c4-r5-draft.md (body mới hoàn chỉnh) · c4-r5-finalize.mjs (ghi DB) · c4-r5-verify.mjs (kiểm chứng 10 bước) · c4-r5-body-backup.md (rollback) · c4-r5-body.md (dump trước ghi).
- KHÔNG commit — tư liệu đợt 4-7 gộp commit "rà soát chương 4" ở đợt 7 như kế hoạch.

## ĐỢT 6 CH4 — MỞ RỘNG B: NGỮ CẢNH HÓA, ĐƠN VỊ DÀI, SEGMENTATION, ĐA MODAL (12/12/2026)

- **Đã ghi DB** (c4-r6-finalize.mjs, guard idempotent + backup c4-r6-body-backup.md + rollback c4-r6-restore.mjs): body 7.289 → **10.984 từ** (+3.695), chỉ ghi body:cfbc638f — References/Appendix KHÔNG đụng (không nguồn mới → không đụng đánh số; guard [81] bắt đúng format mục refs "Adapting to Non-Stationary Environments: Multi-Armed Bandit Enhanced RAG" lần chạy đầu, đã sửa).
- **Giãn §4.4–§4.9 theo worklist cụm B — 22/22 mục**: bài 0 Context-Augmented 6/6 (0.1 cơ chế tuple (v,d,t,v) + 3 thành phần · 0.2 chi phí theo trục + bù query-time + điểm đo GPU/TPU · 0.3 ví dụ cloud 2005/2025 + domain kỹ thuật nhanh đổi + ứng dụng schema-matching [79] · 0.4 hệ quả lệch ontology/temporal + echo ch3 · 0.5 hướng triển khai y/tài chính/lịch sử + chọn trục trước · 0.6 adaptive augmentation + tự sinh ontology/metadata + "contextually intelligent") · bài 2 Late Chunking 3/3 (2.1 jina-v3 + thuật toán ranh giới ngữ nghĩa · 2.2 4 hướng lai: selective re-embed + DocGraphRAG + embed model chuyên + ranh giới lai · 2.3 nút thắt terabyte/near-real-time) · bài 3 ColPali 3/3 (3.1 late-interaction biểu diễn riêng + cross-modal attention + trọng số động · 3.2 lợi chi phí OCR khối lượng lớn · 3.3 layout-aware attention + KG) · bài 4 Contextual Retrieval 4/4 (4.1 ví dụ context sinh ra "tiếp nối mục 3.2" + đo 49-67% đúng nguồn 20 truy vấn/thất bại = không truy được chunk nào · 4.2 cầu thuật ngữ housing schemes ↔ affordable housing + lọc nhiễu đa tín hiệu · 4.3 cân bằng trọng số BM25/contextual theo loại truy vấn — chỗ cài [81] bandit như kế hoạch · 4.4 đa ngôn ngữ + KG [3] + tuân thủ y tế [61,44]) · bài 5 LongRAG/MemoRAG 3/3 (5.1 chunk→lecture chỉ mục + quan hệ lân cận + chấm điểm động theo goal/actions/context + ví dụ "cùng thông tin, lúc khác, lý do khác" · 5.2 consolidation losses + không gian truy xuất đa chiều (vector + temporal + contextual metadata) · 5.3 meta-learning lecture-length/retention-policy) · bài 7 Segmentation 3/3 (7.1 5 chiến lược cơ chế + profile lỗi theo loại truy vấn · 7.2 MemFolder/HiVe-Mem/ToG-2 [12]/FRAG [37]/key-phrase+KG [38,32] · 7.3 bộ đo 10-100K + 40/35/25 + accuracy/token/latency/consistency [21]).
- **Rà đối chiếu từng đoạn 6 bài gốc** sau giãn: mọi khối đặc thù (cơ chế/chi phí/domain/giới hạn/hướng lai) đã triển khai hết — không còn chất liệu cụm B khai thác thêm mà không lặp/độn.
- **Trích dẫn**: 213 → 331 lần dẫn (240 nhóm gộp) · 44 → **45 nguồn duy nhất** — 1 nguồn tái dùng có sẵn mục References (khối ch3): bandit-rag [81] (§4.5, đúng dự đoán đợt 4 — non-stationary weighting). KHÔNG thêm nguồn mới: 8 mục đệm ngoài trọng tâm không chạm nội dung khôi phục (nguyên tắc TB: không nhồi nguồn cho đủ số). [13]/[23] đợt 5 giữ nguyên.
- **Kiểm chứng c4-r6-verify.mjs — ĐẠT 10/10**: refs 96 mục liên tục · khối ch4 [83]-[96] đủ 14 · 331 trích không treo · [81]/[13]/[23] hợp lệ · 96 chú giải khớp mục · render marked sạch · không ký tự Việt/CJK · 9 mục 4.1-4.9 · intro + §4.1-§4.3 byte-identical với trước ghi (đợt 6 chỉ giãn §4.4-§4.9 như kế hoạch) · 3 chuỗi vá đợt 4 còn nguyên.
- **Đo sau đợt**: 10.984/26.933 = **40,8% thước toàn bộ** (51,2% thước core). Đích hiệu chỉnh đợt 6 ≈ 12.100-12.500 (44-46%): **lệch ~-1.100 từ** — 22/22 mục worklist + giãn chiều sâu đã triển khai hết ở mật độ khuôn sách; độ phủ cụm B 5.545/10.002 = 55,4% thước core ≈ mức ch3 (56,5%); tỷ lệ toàn chương thấp hơn band ch1-ch3 vì ch4 gánh 9 bài/26.933 từ toàn bộ (ch3: 7 bài/18.544) — cùng mật độ mỗi bài thì tỷ lệ chương thấp hơn (nguyên tắc TB: nội dung quyết định độ dài, mốc % là tham chiếu kỹ thuật).
- **Chuyển tiếp giữ nguyên**: mở đầu §4.1 + cuối §4.9 nhắc RAPTOR + "summary trees and knowledge graphs" khớp ch5 — đợt 6 không đụng (đã đối soát byte-identical intro/§4.1-§4.3).
- **Tư liệu đợt 6**: c4-r6-dump.mjs (dump body + tách 6 bài) · c4-r6-b0-context-augmented.md / c4-r6-b2-late-chunking.md / c4-r6-b3-colpali.md / c4-r6-b4-contextual-retrieval.md / c4-r6-b5-longrag-memorag.md / c4-r6-b7-segmentation.md (bài gốc) · c4-r6-tail-current.md (dump §4.4-§4.9 trước ghi) · c4-r6-tail-draft.md (bản thảo giãn) · c4-r6-draft.md (body mới hoàn chỉnh) · c4-r6-finalize.mjs (ghi DB) · c4-r6-verify.mjs (kiểm chứng 10 bước) · c4-r6-restore.mjs (rollback) · c4-r6-body-backup.md (backup) · c4-r6-body.md (dump trước ghi).
- KHÔNG commit — tư liệu đợt 4-7 gộp commit "rà soát chương 4" ở đợt 7 như kế hoạch (sau đợt 7 sẽ commit + push 3 repo).

## ĐỢT 7 CH4 — CHỐT CHƯƠNG: KIỂM CHỨNG TỔNG THỂ CUỐI + COMMIT + PUSH (12/12/2026)

- **Kiểm chứng tổng thể cuối c4-r7-final-verify.mjs — ĐẠT HẾT 10/10** (khuôn 8 bước kế
  hoạch, mở rộng theo khuôn ch3 đợt 6): 1) refs toàn sách 96 mục liên tục không trùng/thiếu
  · 2) không trích treo MỌI CHƯƠNG (ch1 99 · ch2 109 · ch3 192 · ch4 331 trích) · 3) 96/96
  chú giải appendix khớp mục · 4) render marked sạch 4 body + refs (96 paras) + appendix
  (123 paras) · 5) toàn phần sạch ký tự Việt/CJK · 6) 9 mục 4.1-4.9 liền mạch, 9 heading
  ## không trùng · 7) 0 placeholder {{}}/TODO/XXX/【, 88 nhóm gộp [n, n] đúng format,
  3 chuỗi vá đợt 4 còn nguyên 3/3 · 8) chuyển tiếp ch3→ch4 (mở đầu §4.1 "Chapter 3
  closed…") + ch4→ch5 ("summary trees and knowledge graphs" cuối §4.9) khớp.
- **Đo tỷ lệ giữ nguyên liệu lần cuối**: body 10.984 từ = **40,8% thước toàn bộ
  (26.933) / 51,2% thước core (21.434)**. Đích kế hoạch 44-46%: lệch — giải trình theo
  nguyên tắc TB "nội dung quyết định độ dài": 42/42 mục worklist đợt 4 + giãn chiều sâu
  đợt 5-6 triển khai hết ở mật độ khuôn sách, cả 2 cụm A (53% chất liệu) lẫn B hết
  chất liệu khai thác thêm mà không lặp/độn; độ phủ theo bài ngang chương đã chốt
  (cụm B 55,4% core ≈ ch3 56,5%); ch4 gánh 9 bài/26.933 từ toàn bộ nên tỷ lệ cả
  chương thấp hơn band ch1-ch3 (5-7 bài/chương) là hệ quả cấu trúc chất liệu, không
  phải thiếu nội dung. KHÔNG nhồi để lấy mốc % (nguyên tắc 3).
- **Trích dẫn cuối**: 331 trích lượt · 45 nguồn duy nhất (27 tái dùng ch1-ch3 + 15 mới
  khối ch4 + bandit-rag [81], truthfulrag [13], memonce [23] tái dùng) · KHÔNG nguồn
  mới nào ngoài dự kiến đợt 4 → đánh số toàn sách [1]-[96] giữ nguyên như chốt đợt 2.
- **App stats sau đợt 6** (API /api/books/:id/manuscript): 40.631 từ đã biên tập
  ≈ 135 trang in · 7 section đã biên tập · 5 chương chờ · chất liệu gốc 120.990 từ.
- **Xuất bản thử PDF/EPUB: BỎ** theo chỉ thị TB đợt 6 ch3 (kiểm cấu trúc qua DB đủ).
- **Commit "rà soát chương 4"** gộp tư liệu đợt 4-7: c4-r4-* 9 tệp · c4-r5-* 15 tệp
  (kể 9 tệp a*p_* dump phần đuôi bài cho giãn đợt 5) · c4-r6-* 15 tệp · c4-r7-check.mjs
  + c4-r7-final-verify.mjs · c4-plan-measure.mjs/.txt · c4-rounds-plan.md (checklist
  đợt 7 ✓) · c4-key-map.md (mục đợt 4-7) → push origin (public) + backup private
  (force-push snapshot) → xác minh GitHub API.
- **CHƯƠNG 4 HOÀN TẤT 7/7 ĐỢT** (đợt 1 biên tập hợp nhất · đợt 2 chốt đánh số
  [83]-[96] · đợt 3 kiểm xuất + lưu kho · đợt 4 rà biên tập viên toàn văn 42 mục/0 lỗi
  số học · đợt 5 mở rộng A 20/20 mục +3.742 từ · đợt 6 mở rộng B 22/22 mục +3.695 từ
  · đợt 7 chốt chương verify 10/10). Chương kế tiếp: ch5 "Summary Trees & Knowledge
  Graphs" theo khuôn 6 đợt chuẩn.

## ĐỢT 7H-3 (ch3 này) — ĐỢT 7 HỆ: TriRAG + MemFolder CARD CHÍNH + 2 THAM CHIẾU NGẮN (13/12/2026)

Đợt 7 hệ (cards-7sys-plan.md TB đã duyệt), phạm vi ch3 "Retrieval Units & Contextual
Embeddings" — body 10.984 → 11.463 từ (+479). KHÔNG đụng đánh số [1]-[96] (0 marker trích
mới — 331 trích lượt giữ nguyên), KHÔNG đụng References/Appendix, KHÔNG đổi câu có sẵn:
4 chèn thuần tại chỗ (verify: phần còn lại byte-identical backup).

| chỗ | hệ | loại | nội dung chèn |
|---|---|---|---|
| §4.2 cuối cụm fine-end (sau [15]) | **TriRAG [12 khu vực]** | **CARD CHÍNH** | triple = đối trọng graph của proposition · Zhang/Shafiq ICSC 2/2025 + IJSC 10/2025 · minimal viable shape of graph-RAG · 2 pha vector-store-over-facts · precision tầng đơn vị · trace TQA · eval panel + ablation · sweet Ayurveda · hạn chế atomicity ≠ coverage |
| §4.5 sau [44] | Talk2Doc [61] | tên 1 câu | inter-issue structure trong weighted graph — subgraph (không chunk) là đơn vị truy xuất |
| §4.8 cuối | SkinMind [65] | tên 1 câu | 2 loại chứng cứ qua 1 multimodal graph — probing loop, evidence first-class |
| §4.9 sau [77] | **MemFolder [77]** | **CARD CHÍNH** | Liu/Lu…Zhang/Chen 11/2026 · 2 component chia memory groups (RecordFolder + ContextFolder + vòng verify) · 99,0% Mem0 @ 50% ít record +1,9pp · LoCoMo/PersonaMem/LongMemEval + M3-Bench-web/-robot · write-time đổi read-time |

Tư liệu: cards-7h3-worklist.md · -patch.mjs · -draft.md · -body-backup.md · -finalize.mjs
(guard idempotent) · -restore.mjs · -verify.mjs (ĐẠT HẾT 10/10 + 9b — gồm card-check 29
mảnh sự kiện + hồi cứu toàn thư 0 trích treo). Ghi chú phiên: 1 lần rollback bản nháp đầu
(đệ TriRAG §4.4) sau khi fetch remote lộ kế hoạch chuẩn — thực thi lại đúng card chính
§4.2.

## PHASE 5 CARDS ch3A — 5 mục W1-W5 Retrieval Units §4.1-§4.6 (13/12/2026)

Worklist cards-worklist-ch3a.md (TB lệnh trực tiếp), khuôn cards-r1/r2/r4-*. Body ch3
11.463 → 11.954 từ (+491) sau đợt 7H-3. 5 chèn thuần tại chỗ, 0 câu có sẵn đổi, 0 đụng
References/Appendix, trích lượt 331 → 337 (+6 TÁI DÙNG [12][84][74][88][79][90]).

| chỗ | hệ | loại | nội dung chèn |
|---|---|---|---|
| §4.2 sau câu "cleanest expression [12]" | Dense X/PROPS | card mảnh 4 ô (3,4,9,15) | 2-pha: offline LLM propositional hoá toàn kho (1 fact/đơn vị, đắt 1 lần ở index time) / online query embed khớp proposition store + multi-hop mỗi hop trúng 1 claim · sổ chi phí 2 phía (indexing đắt nhất spectrum, query sau rẻ+chính xác nhất — "embeddings meeting embeddings") · golden tách multi-hop + chấm từng bước chuỗi ("which hop the retrieval lost") |
| §4.2 sau câu mở "At the coarse end…strips away." | Document-level | card mảnh 2 ô (3,4) | offline KHÔNG cắt — embed/keyword toàn tài liệu, "flattest index" · online khớp tài liệu nguyên, reading tier chọn chỗ đọc (digest/sparse — nối §4.3 không lặp số) · trace lookup đích danh → tài liệu trúng → sinh trích đích danh |
| §4.4 sau câu inversion "…about to learn." | Late chunking | card mảnh 2 ô (3,4) | token-vector tính dưới ngữ cảnh toàn văn — boundary sau chỉ "group vectors born already knowing the document" · online query embed thường · trace "fragments never lived outside their document" |
| §4.5 sau câu 49-67% [88] | Contextual retrieval | card mảnh 2 ô (3,4) | ingestion-time 1 model call/chunk, offline trước traffic · query thường không đổi cho người hỏi · trace "third-quarter results" khớp chunk mang vị trí, chunk trần = unanchored fragment |
| §4.6 sau câu ba trục "domain, time and venue" | Context-augmented | mảnh trace (ô 4) | trace 2025 annual plan: vector mang toạ độ domain/fiscal year/venue — bản 2024 re-issue lands elsewhere kể cả khi từ trùng |

KHÔNG đụng: BM25/hybrid §4.5 (card ch2 Phase 3 owns) · bandit §4.5 (cross-ref) ·
cross-modal §4.8 (Phase 6 owns). Chống đè 7H-3: W1 cùng cụm fine-end §4.2 với card
TriRAG nhưng khác vị trí câu (sau [12] cleanest-expression, TRƯỚC cụm [15] TriRAG) —
verify TriRAG/Talk2Doc/SkinMind/MemFolder vẫn đúng 1 lần.

Tư liệu: cards-r5-dump.mjs (B1 dump+backup+anchor 5/5) · cards-r5-readappx.mjs ·
cards-r5-inserts.json (5 đoạn) · cards-r5-draft.md (B3 + mục "bỏ vì nguồn") ·
cards-r5-finalize.mjs (B4, guard idempotent + body==backup + anchor 1x) ·
cards-r5-restore.mjs (rollback) · cards-r5-verify.mjs (B5 — ĐẠT HẾT 10/10) ·
cards-r5-body-backup.md / -body-after.md · cards-r5-report.md.

## PHASE 6 CARDS ch3B — 5 mục W1-W5 Long units & Multimodal §4.7-§4.9 (+1 chỗ §4.2) (13/12/2026)

Worklist cards-worklist-ch3b.md (TB lệnh "Tiếp tục" sau khi Phase 5 xong), khuôn
cards-r5-*. Body ch3 11.954 → 12.346 từ (+392, band 330-375 — nội dung quyết định). 5 chèn
thuần tại chỗ, 0 câu có sẵn đổi, 0 đụng References/Appendix, trích lượt 337 → 342 (+5 TÁI
DÙNG [93][94][15][74][76]).

| chỗ | hệ | loại | nội dung chèn |
|---|---|---|---|
| §4.7 sau câu dual-unit "…the context that actually gets read." | LongRAG | card mảnh 2 ô (3,4) | 2-pha: index-time 2 tầng dựng cùng lúc (chunks = pointers, lecture units = substance, "inventory made once, when the corpus is laid in") / query-time 2 tầng chạy tuần tự — trace synthesis question → cheap pointer tier match trước → lecture units theo sau → generation answers từ long unit [93]. KHÔNG lặp 40/34/29/37 |
| §4.7 sau câu "…rather than consolidated parameters." | MemoRAG | card mảnh 2 ô (3,4) | đời record chia pha: write-side trải nghiệm ghi 1 lần (kept whole / distilled, cost settled at recording time) / read-side query chỉ search — trace đời record: "what an earlier session deposited returns when a later situation calls for it" [94]. KHÔNG lặp 58/52/41/70. LƯU Ý: viết đúng mức A6 (memory-as-records) — mô tả outline/re-read cục bộ của worklist BỎ vì A6 không hỗ trợ |
| §4.8 sau câu "page-as-evidence flows into generation [15, 37]" | ColPali/ColQwen | card mảnh 3 ô (3,4,15) | 2-pha: index-time trang vào dưới dạng ảnh, embedded once whole ("image never detoured through text", tables/diagrams in place) / query-time question gặp representations trực tiếp — trace diagram question → stored page features → winning page trả về → generation nhận nguyên trang làm bằng chứng · golden: "dense with the mixed-content pages — figures, tables, charts — where extraction loses most" (đúng mức A4, KHÔNG nêu tên dataset) |
| §4.2 sau câu 22% [74] | Document GraphRAG | mảnh sweet (ô 12) | manufacturing = sweet spot: concepts connect by field logic rather than general language logic (đúng mức chú giải [74]; KHÔNG lặp 22%, KHÔNG bịa bom/spec) |
| §4.9 sau câu HiVe-Mem interleave [76] | HiVe-Mem | mảnh lineage (ô 2) | lineage = long-unit family's memory-centric branch: expansion thêm memory sources ngang / composition ghép evidence dọc — bảo vệ chính là organization of memory itself [76] |

KHÔNG đụng: ToG 2.0/STAR-RAG/bandit §4.9 (cross-ref ch0 Phase 1 owns) · §4.9 rest-of-map
(giữ nguyên forward-ref chương 5+). Chống đè: 7H-3 4 hệ (TriRAG/Talk2Doc/SkinMind/MemFolder)
+ Phase 5 5 probes vẫn đúng 1 lần (verify bước 10).

Phiên đặc thù: anchor W1 worklist trích nguyên văn bài gốc A6 dùng curly quote 'lecture' —
body dùng straight "lecture" — dump bắt đúng 0 match, hoá anchor theo body rồi verify 1x.
Mất kết nối lớp công cụ giữa phiên 2 lần (sau khi đọc A6, trước khi đọc A4) — phiên hiện tại
resume trọn, không đụng DB giữa chừng (body==backup guard chứng minh).

Tư liệu: cards-r6-dump.mjs (B1 dump+backup+anchor 4/5 phát hiện lệch dấu W1+ngữ cảnh) ·
cards-r6-readappx.mjs (B2 appx [15][74][76] + refs khối Chapter 4) · cards-r6-inserts.json
(5 đoạn) · cards-r6-draft.md (B3 + mục "bỏ vì nguồn" 6 quyết định) · cards-r6-finalize.mjs
(B4, guard idempotent + body==backup + anchor 1x) · cards-r6-restore.mjs (rollback) ·
cards-r6-verify.mjs (B5 — ĐẠT HẾT 10/10) · cards-r6-body-backup.md / -body-after.md ·
cards-r6-report.md.
