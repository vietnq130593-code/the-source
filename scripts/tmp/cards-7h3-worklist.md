# WORKLIST ĐỢT 7H-3 (ch3 "Retrieval Units & Contextual Embeddings" · book Chapter 4) — 13/12/2026

Thực thi đúng 4 mục [7H] trong cards-7sys-plan.md (TB đã duyệt 13/12 "Duyệt, bạn có thể
triển khai") — 2 mục ch3a (H1 TriRAG card chính §4.2 · H2 Talk2Doc tên §4.5) + 2 mục
ch3b (H1 SkinMind tên §4.8 · H2 MemFolder card chính §4.9). Nguyên tắc: card chính đặt
tại mục trích [n] gần nhất ngoài body đã mô tả đúng khía cạnh; KHÔNG thêm trích [n] mới
(trích sẵn câu lân cận làm neo); KHÔNG lặp ý câu sẵn; tên đúng chuẩn (Talk2Doc · TriRAG ·
SkinMind · MemFolder); không đụng đánh số [1]-[96].

| # | hệ | loại | vị trí (anchor 1x đã dò lại khi thực thi) | nội dung | ước từ |
|---|---|---|---|---|---|
| H1 ch3a | **TriRAG** | **CARD CHÍNH (12 ô F)** | §4.2 cuối cụm proposition fine-end — sau câu "…proposition-specific extraction is its own active line, the finest unit tuned to the finest commitments the domain makes [15]." (trước ¶ "The proposition's honest cost is boundary definition") | tên + Zhang/Shafiq ICSC 2/2025 + mở rộng IJSC 10/2025 · triple = đối trọng graph của proposition ("minimal viable shape of graph-RAG" — không community summarization, không cây phân tầng) · 2 pha: offline trích triple → KG + embed TỪNG triple (vector store over facts); online query embed → similarity → top triples làm evidence; bản mở rộng đổi triple runtime theo query · precision ở tầng đơn vị (chunk nhắc 3 khái niệm match cả 3; triple khẳng định đúng 1 quan hệ — evidence tối thiểu) · trace TQA multiple-choice phân biệt 2 khái niệm → triple đúng quan hệ được lấy first-class · eval TQA + panel Gemma/Llama/ChatGPT giữ qua các model family; ablation tách retrieval-side · sweet spot domain suy luận bằng predicate (Ayurveda) · hạn chế: câu cần passage liền mạch ở ngoài (atomicity ≠ coverage), chất lượng trích xuất chặn toàn bộ | ~185 |
| H2 ch3a | Talk2Doc | tên 1 câu | §4.5 sau câu "…matching historical issues and structured records to current inquiries [61], and at document scale in regulatory compliance…" | historical issues chính là cấu trúc inter-issue đồ thị có trọng số giữ trong index — subgraph (không phải chunk) là đơn vị truy xuất tầng sinh đọc | ~30 |
| H1 ch3b | SkinMind | tên 1 câu | §4.8 sau câu "…is the argument that the page stays in the unit inventory [65, 36]." | 2 loại chứng cứ lấy qua MỘT multimodal graph duy nhất — probing loop coi atlas ảnh + guideline text là graph evidence first-class | ~33 |
| H2 ch3b | **MemFolder** | **CARD CHÍNH (12 ô F)** | §4.9 sau câu "…both storage costs and retrieval accuracy are at stake [77]." | tên + Liu/Lu… Zhang/Chen 11/2026 hiện thực hóa phép gấp — 2 component chia sẻ memory groups · RecordFolder: entity mention grounding + anchor đại diện+bổ sung + affinity + temporal chaining → ít retrieval unit (giữ sự kiện thứ tự) · ContextFolder: compact encoding + vòng verify (chỉ chấp nhận khi fact chính còn recover được — chống silent loss) · kinh tế pha: tốn dồn write-time, read-time hưởng index gọn + context ngắn; hợp read-heavy, không hợp write-once · số: 99.0% Mem0 @ 50% record ít hơn, +1.9pp baseline mạnh nhất, LoCoMo/PersonaMem/LongMemEval + M3-Bench-web/robot | ~160 |

Tổng ước: **+285-345 từ** theo band kế hoạch (thực tế +408 — nội dung quyết định, khuôn
7H-2 đã tiền lệ +35% band). KHÔNG đệm TriRAG ở §4.4 (khác bản nháp đầu của phiên này —
đã rollback và thực thi lại đúng kế hoạch đã duyệt: card chính TriRAG nằm §4.2).

Lưu ý thứ tự Phase 5: khi chạy W1 cũ (Dense X/PROPS giãn), H1 7H đã nằm cuối khối fine-end
sau câu "…the finest commitments the domain makes [15]." — 2 mảng khác vị trí câu, không đè.
