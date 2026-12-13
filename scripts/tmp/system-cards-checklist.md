# BỘ TIÊU CHÍ SYSTEM CARD — chuẩn thông tin cho MỌI hệ RAG xuất hiện trong sách

TB chỉ thị 12/12/2026 · tựa sách "A Map of Modern RAG Systems" — mọi hệ (chính lẫn phụ) cần
được cung cấp thông tin đầy đủ nhất có thể để người đọc hiểu rõ và đủ sâu. File này là chuẩn
bắt buộc tham chiếu mỗi khi biên tập chương mới hoặc hồi cứu chương cũ. Câu hỏi TB gửi kèm
("đã có hệ RAG nào được đề cập chưa?") được trả lời ở phần TRẠNG THÁI QUÉT dưới cùng —
chưa đụng nội dung sách theo chỉ thị.

## HAI NGUYÊN TẮK CHỈ ĐẠO (TB)

1. **Bỏ thương hiệu "The Source" khỏi nội dung sách.** Hệ cá nhân của TB chỉ được viết theo
   khung "kinh nghiệm cá nhân trong việc xây dựng các hệ thống RAG" — KHÔNG đưa tên app.
   Quét 12/12 (sys-scan.mjs, toàn bộ sections): thương hiệu hiện chỉ còn **2 chỗ, đều ở
   preface** (cả hai viết hoa, không có chỗ viết thường; 18 chỗ "the source(s)" khác trong
   ch3/ch4/appendix là danh từ chung tiếng Anh — "the source documents", "the sources
   themselves" — giữ nguyên). Hai chỗ preface bắt buộc vá đợt sửa kế tiếp (viết lại theo
   khung kinh nghiệm cá nhân, bỏ tên):
   - "They were produced inside a working research system called **The Source** — an
     autonomous pipeline that scouts topics, retrieves and reads the literature, checks
     every claim against its cited source, drafts the text, and submits each piece to a
     human editor-in-chief: me."
   - "The Source's agent workforce researched and drafted; I directed, edited, and
     approved every piece through the pipeline's review gates, and nothing entered this
     manuscript without passing citation checks first."
   Lưu ý metadata: trường `Book.description` (nội bộ DB) còn khuôn cũ "nguyên lý → hiện
   thực trong THE SOURCE → khi nào nên dùng" — vệ sinh khi đợt sửa kế tiếp. Body 4 chương
   biên tập rồi SẠCH thương hiệu.
2. **Mỗi hệ RAG xuất hiện trong sách phải có đủ 15 mục dưới đây** — viết đúng mức nguồn
   hỗ trợ; nguồn thiếu mục nào thì bỏ mục đó (không bịa chi tiết — nguyên tắc TB đợt 8).

## 15 TIÊU CHÍ (mỗi hệ = 1 "system card"; tiêu đề Anh dùng ngay trong body sách)

1. **Origin & Context** — Nguồn gốc & bối cảnh ra đời: paper gốc / tổ chức đề xuất, năm,
   bottleneck của thế hệ trước nó sinh ra để giải.
2. **Lineage & Complexity** — Phân loại & độ phức tạp: tầng trong chuỗi tiến hoá
   (Retrieval-centric / Generation-centric / Routing-Agentic / Memory-centric) + mức độ
   phức tạp triển khai (Thấp / Trung bình / Cao).
3. **Architecture Diagram** — Sơ đồ kiến trúc chuẩn, tách 2 pha: Offline Indexing Pipeline
   (Ingestion → Chunking → Embedding → Indexing) và Online Query Pipeline (Query
   Transformation → Retrieval → Reranking → Synthesis/Verification).
4. **Step-by-Step Execution Trace** — Cơ chế hoạt động từng bước: theo dõi 1 query mẫu đi
   từ input qua từng component tới câu trả lời cuối.
5. **Chunking & Indexing Strategy** — Chiến lược đặc thù (Parent-Child Document Retriever,
   Late Chunking, Community Detection/Leiden trong GraphRAG, ColBERT Late Interaction…).
6. **Scoring & Loss Functions** — Toán học & hàm tính điểm: công thức tương đồng / hợp
   nhất (RRF của Hybrid RAG, Reflection Tokens của Self-RAG…).
7. **Core Prompt Templates** — Nguyên văn System Prompt dùng cho Routing / Query
   Rewriting / Self-Grading-Critique.
8. **Latency** — Độ trễ: thêm bao nhiêu lần gọi LLM / truy vấn DB (reranking +1–2s, vòng
   lặp reflection…).
9. **Cost & Compute** — Chi phí token & hạ tầng: Indexing-time (GraphRAG tốn token LLM
   trích xuất thực thể) so với Query-time.
10. **Precision, Recall & Faithfulness** — Độ chính xác & giảm ảo giác: khía cạnh cải
    thiện rõ rệt nhất (Recall cho multi-hop, Precision cho thuật ngữ chuyên ngành).
11. **Scaling Bottlenecks** — Điểm nghẽn mở rộng: cái gì gãy đầu tiên khi 10.000 → 100
    triệu tài liệu.
12. **Sweet Spot** — 2–3 kịch bản thực tế hệ này tỏa sáng nhất.
13. **Anti-patterns & Production Failure Modes** — Chống chỉ định ("dao mổ trâu giết gà")
    + 3–5 lỗi Production đặc trưng của riêng kiến trúc đó: Triệu chứng → Nguyên nhân gốc
    → Cách khắc phục.
14. **Metrics** — Bộ chỉ số: ngoài khung chuẩn RAGAS/TruLens (Context Precision, Context
    Recall, Faithfulness, Answer Relevance), metric đặc thù (Tool Selection Accuracy cho
    Agentic, Retrieval Latency P95…).
15. **Golden Dataset** — Cách dựng bộ kiểm thử đúng kiến trúc (multi-hop / global
    sensemaking thay vì factoid đơn giản).

## PHẠM VI ÁP DỤNG

- **Từ chương biên tập kế tiếp** (5 chương chờ #4/#5/#6/#8/#9): mỗi hệ CHÍNH của chương
  có system card đầy đủ theo mức nguồn; hệ phụ (đề danh) ít nhất đủ các mục nguồn còn hỗ
  trợ. Card viết bằng tiếng Anh trong body, khuôn mục chương giữ nguyên.
- **Hồi cứu ch1–4**: khi TB ra lệnh đợt riêng — hệ đã có mục riêng bổ sung các mục card
  còn thiếu; hệ đề danh nâng lên mức card tối đa nguồn cho phép.
- **Mức nguồn**: chỉ viết thứ gì nguồn đã ghi; thiếu → bỏ mục, không phóng tay.

## TRẠNG THÁI QUÉT 12/12/2026 (sys-scan.mjs · chi tiết sys-scan-report.txt)

9 chương: **#0** The RAG Evolution Map · **#1** Query Transformation · **#2** Fusion &
Rerank · **#3** Retrieval Units & Contextual Embeddings (đã có body: 6.491 / 5.535 /
9.307 / 10.984 từ) — **#4** Summary Trees & Knowledge Graphs · **#5** Self-Reflection &
Retrieval Error Correction · **#6** Routers, Active Retrieval & Agentic RAG · **#8**
Measuring RAG — RAGAS, Golden Sets & LLM-as-Judge · **#9** RAG Security (5 chương chờ
body, bài gốc đã gán sẵn: #4 có 11 bài, #5 có 9 bài, #6 có 12 bài, #8 có 6 bài, #9 có
3 bài — danh sách đầy đủ trong sys-scan-report.txt).

Hệ đã xuất hiện trong body 4 chương biên tập — 3 tầng:

- **Tầng 1 — có mục riêng / xử lý sâu** (đúng chủ đề chương): HyDE + họ query
  transformation (ch#1: step-back 12×, decomposition, KG rewriting) · RRF 17× + weighted
  RRF + cross-modal RRF (ch#2, có công thức) · ColBERT/PLAID (§3.7) · RankGPT/RankZephyr/
  RankLLaMA (§3.8) · LongRAG/MemoRAG (§4.7) · ColPali/ColQwen · late chunking 8× ·
  contextual retrieval/embeddings · proposition/Dense X/PROPS (ch#3) · REALM/RETRO/FiD
  (ch#0, dạng lịch sử "superseded").
- **Tầng 2 — đề danh 1–3 câu** (hiện tượng "hời hợt" TB phản hồi; đợt 8 ch3 đã vá 25
  thuật ngữ ở mức 1–2 câu): STAR-RAG, mmRAG, TagRAG, ToR-RAG, CommunityKG-RAG, mKG-RAG,
  Think-on-Graph 2.0, HybridRAG, CobbleAI, De-TarDis, bandit-RAG, HiVe-Mem, MemOnce,
  TruthfulRAG, MiniMax-Text-01, StructuGraphRAG, Document GraphRAG, GraphRAG (4× ch#0 +
  2× ch#3 — chỉ forward-ref, chưa sâu), RAPTOR/HippoRAG/LazyGraphRAG (1× forward-ref ch#0),
  Leiden, schema-matching.
- **Tầng 3 — CHƯA vào sách** (0 lần trong body ch1–4; chủ thể của 5 chương chờ):
  Self-RAG, CRAG, Adaptive-RAG, FLARE, RAGAS/ARES/DSPy, RAPTOR (sâu), HippoRAG 1/2,
  GraphRAG (sâu), LightRAG, SiReRAG, MemGPT/Letta, Mem0, Zep/Graphiti, Speculative RAG,
  DRAGIN, Search-o1, StructRAG, Self-Route, IRCoT, ReAct/self-ask — nhiều hệ nằm ngay
  trong subtitle sách, chờ các chương sau xử lý.

Đặc lưu ý: Talk2Doc, TriRAG, SkinMind, MemFolder, PseudoAct, KG-Anchored RAG, InfraRSI
đã nằm trong References + chú giải Appendix nhưng tên chưa từng xuất hiện trong body
chương nào (trích [n] thuần). **TB đã ra lệnh đợt riêng 13/12**: 7 paper gốc nạp DB xong
(cards-7sys-report.md) · card nội bộ 15 ô x 7 hệ + kế hoạch triển khai đầy đủ
(cards-7sys-plan.md — card chính: KG-Anchored/Talk2Doc/SkinMind/InfraRSI ở ch2, TriRAG/
MemFolder ở ch3, PseudoAct mức 2 ở ch1 + card chính ch6) · 11 mục [7H] cập nhật thẳng
5 worklist — chờ TB duyệt kế hoạch trước khi ghi body.
