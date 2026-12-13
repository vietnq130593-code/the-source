# WORKLIST PHASE 2 — ch1 Query Transformation (§2.1-§2.9 · body 5.535 từ)

Khuôn như Phase 1 (giọng đúng thể đoạn, chỉ chèn tại chỗ, không đụng câu có sẵn).
REVIEW 13/12/2026: anchor nguyên văn 6/6 verify 1x đúng § (W1/W5/W6 sẵn; W2/W3/W4
hoá thêm mảnh 1x — script cards-r0-wlreview.mjs + wlreview5.mjs). Số nhắc đo lại theo body.
Ô F/P đối chiếu cards-internal.md (ch1). Ghi chú đặc thù: cả 4 hệ chính của chương là
intervention MỘT PHA QUERY-TIME — câu 2-pha của card phải nói đúng bản chất: "không đổi
gì offline; mọi chi phí dồn sang pha query" (đây chính là kiến trúc thuộc tính của chúng).

**W1 · HyDE card đầy đủ — §2.2, chèn sau cụm mở "…The counterintuitive fix — ask the language model to hallucinate a document, then retrieve with that — works for reasons worth understanding…" (đọc trước 2 câu kế cận: "When an LLM generates a hypothetical document for a query, the embedding of that gen…")**
- Tiêu chí: 3 TwoPhase · 4 Trace · 7P Prompt-strategy · 8 Latency · 9 Cost · 15 Golden
- Nội dung: (a) 2-pha: kỹ thuật thuần query-side — kho không đổi, index không đổi, mọi
  thứ mới xảy ra trước bước retrieval đầu tiên; (b) trace 1 query: câu hỏi → LLM sinh tài
  liệu giả (chiến lược prompting: yêu cầu model trả lời trực tiếp như thể tài liệu tồn
  tại — mô tả 1 câu bằng văn xuôi, KHÔNG đặt/template) → embed tài liệu giả → so với kho
  dense → danh sách tài liệu thật tương đồng → sinh câu trả lời; (c) latency/cost: thêm
  đúng 1 lần sinh LLM trước retrieval (so với baseline: query embed → retrieve); chi phí
  tăng tuyến theo độ dài tài liệu giả, không phải theo kho; (d) golden: bộ kiểm phải đo
  được mức đại diện (top-k thật vs giả) — dùng benchmark retrieval chuẩn của nguồn nhắc
  (đối chiếu bài gốc ch1#A1/A2 trước khi nêu tên dataset).
- Nguồn: ch1#A1 (4 nhắc HyDE/hypothetical) + ch1#A2 full (A2 mô tả cơ chế bằng
  văn xuôi, không dùng tên HyDE — vẫn hợp lệ nguồn full vì đúng chủ đề LLM-generated
  document embeddings).
- Ước: ~230 từ.

**W2 · KG-rewriting 2-pha + trace — §2.4, chèn sau câu mở mục "…The second move repairs a different defect…" (anchor 1x — câu đầu §2.4; đọc 2 câu kế cận trước khi viết)**
- Tiêu chí: 2 Lineage (1 câu nếu chưa rõ) · 3 TwoPhase · 4 Trace · 15 Golden
- Nội dung: (a) 2-pha: đồ thị/supertag ingestion offline (dựng 1 lần, tốn kém 1 lần) —
  viết lại truy vấn online bằng cấu trúc đó (rẻ, theo lượt); (b) trace 2-3 câu: query
  thiếu thuật ngữ bản thể → duyệt KG lấy khái niệm chuẩn → viết lại truy vấn mang khái
  niệm chuẩn → retrieval khớp cao hơn; (c) golden: bộ test phải có query lệch ngôn ngữ
  (mismatch thuật ngữ) mới lộ được giá trị rewriting (nguồn ch1#A3 nói evaluation qua
  dataset — lấy đúng danh mục nguồn ghi).
- Nguồn: ch1#A3 full (61 nhắc rewriting).
- Ước: ~90 từ.

**W3 · Step-back 2-pha + trace + overhead — §2.5, chèn sau cụm "…The effect aligns query representations with knowledge structures at an appropriate abstraction level…" (anchor 1x — vị trí mô tả hiệu quả cơ chế; đọc 2 câu kế cận trước khi viết)**
- Tiêu chí: 3 TwoPhase · 4 Trace · 7P Prompt-strategy · 8 Latency · 9 Cost · 15 Golden
- Nội dung: (a) 1-2 câu 2-pha: query-time thuần, kho không đụng; (b) trace 2-3 câu:
  câu hỏi chi tiết → 1 lần gọi LLM rút câu hỏi trừu tượng 1 tầng ("step back") →
  retrieval ở tầng trừu tượng lấy ngữ cảnh khái niệm → ngữ cảnh + câu hỏi gốc cùng vào
  synthesis; (c) overhead: đúng 1 lần gọi LLM abstraction + 1 retrieval — gộp cost/latency
  1-2 câu; (d) 1 câu chiến lược prompting (hỏi model "what is the high-level concept
  behind this question" theo mô tả nguồn — văn xuôi, không template); (e) golden: dataset
  theo nguồn ch1#A4.
- Nguồn: ch1#A4 full (25 nhắc).
- Ước: ~130 từ.

**W4 · Decomposition 2-pha + trace + chi phí nhân — §2.6, chèn sau câu "…Decomposition breaks the compound question into sub-questions that each name one retrievable thing…" (anchor 1x — câu cơ chế đầu mục; 18 nhắc decomposition/sub-question trong chương)**
- Tiêu chí: 3 TwoPhase · 4 Trace · 7P Prompt-strategy · 8 Latency · 9 Cost · 15 Golden
- Nội dung: (a) 1 câu 2-pha: online thuần; (b) trace 3-4 câu: câu hỏi phức → tách thành
  sub-question nhắm mục tiêu → MỖI sub-question 1 retrieval riêng → hợp kết quả (gộp theo
  sub-answer) → synthesis cuối; (c) chi phí nhân: N sub-question = N retrieval + N lần
  sinh intermediate — đây là hệ duy nhất trong chương có chi phí TUYẾN TUYẾN theo độ phức
  tạp query (đúng bản chất nguồn nói); (d) 1 câu chiến lược prompting tách câu hỏi (văn
  xuôi theo nguồn); (e) golden: bộ test phải chứa câu multi-hop (nguồn ch1#A5 — danh mục
  dataset đúng nguồn).
- Nguồn: ch1#A5 full (54 nhắc).
- Ước: ~140 từ.

**W5 · HybridRAG sweet spot — §2.6, chèn sau câu "…HybridRAG's approach — combining knowledge-graph and vector …"**
- Tiêu chí: 12 Sweet
- Nội dung: 1 câu: sweet spot tài chính (earnings-call/domain báo cáo — theo chú giải
  [43] ICAIF) — nơi thuật ngữ tài chính chính xác lẫn quan hệ thực thể đều cần.
- Nguồn: chú giải [43].
- Ước: ~25 từ.

**W6 · CobbleAI lineage + sweet spot — §2.6, chèn sau câu "…course-grounded systems like CobbleAI decompose learning queries into components addresse…"**
- Tiêu chí: 2 Lineage · 12 Sweet
- Nội dung: 1-2 câu: giáo dục — câu hỏi học viên tách theo thành phần khóa học (syllabus
  là cấu trúc tri thức sẵn có); sweet spot tutoring quy mô lớn.
- Nguồn: chú giải [22].
- Ước: ~30 từ.

Không đụng: mmRAG/CommunityKG-RAG (§2.6 — card chính ở ch2, chỉ tham chiếu), Weighted RRF
(§2.9 forward-ref Phase 3).

**TỔNG PHASE 2: 6 mục, +545-645 từ.**
