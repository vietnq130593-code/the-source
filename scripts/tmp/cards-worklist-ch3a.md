# WORKLIST PHASE 5 — ch3 Retrieval Units (§4.1-§4.6 · body 10.984 từ)

Khuôn như Phase 1. Ô F đối chiếu cards-internal.md (ch3A). REVIEW 13/12/2026: W1-W5
hoá hết anchor 1x (wlreview4/wlreview6/wlreview7.mjs). Đặc thù: chương sâu nhất sách
(đợt 5-6 đã lấp phần lớn 5/6/8/9/10/11/13/14) — phần card còn thiếu TẬP TRUNG tiêu chí 3
(2-pha indexing) + 4 (trace theo query mẫu) + 15/9 vài chỗ.

**W1 · Dense X/PROPS 2-pha + chi phí trích xuất + golden — §4.2, chèn sau cụm "…the paradigm's cleanest expression…" (anchor 1x — cụm proposition; 2 nhắc PROPS / Dense X), đọc 2 câu kế cận trước khi viết**
- Tiêu chí: 3 TwoPhase · 4 Trace · 9 Cost · 15 Golden
- Nội dung: (a) 2-3 câu 2-pha: offline — LLM proposition hóa toàn kho (1 truy vấn trích
  xuất tách 1 fact = 1 đơn vị; tốn 1 lần đắt); online — query embed → khớp proposition
  (đơn vị nhỏ, ngữ nghĩa sạch) → gom proposition về tài liệu gốc khi cần ngữ cảnh; (b)
  1-2 câu chi phí: giá indexing proposition hóa cao (LLM chạy qua toàn corpus) — bù lại
  truy vấn về sau rẻ và chính xác (đúng tinh thần "process once" §4.3 đã có — KHÔNG lặp
  câu đó, chỉ nối tiếp); (c) 1-2 câu golden: bộ test phải tách câu hỏi multi-hop (PROPS
  +15-20% đúng nguồn đã ghi) — chấm từng bước trích xuất riêng.
- Nguồn: ch3#A7 full (23 nhắc).
- Ước: ~140 từ.

**W2 · Document-level 2-pha + trace — §4.2, chèn sau câu "…At the coarse end, document-level retrieval preserves complete semantic relationships…" (anchor 1x — câu mở cụm document-level; §4.3 đã có kinh tế đọc — không lặp)**
- Tiêu chí: 3 TwoPhase · 4 Trace
- Nội dung: 2-3 câu: offline: KHÔNG cắt — nhúng/từ khóa toàn tài liệu (index phẳng
  nhất); online: query → khớp tài liệu nguyên → tầng sinh đọc đích (digest/sparse
  reading chọn chỗ đọc); trace gọn 2 câu — câu hỏi tra cứu đích danh → tài liệu trúng →
  sinh trích đích danh.
- Nguồn: ch3#A2 full.
- Ước: ~60 từ.

**W3 · Late chunking 2-pha + trace — §4.4, chèn sau câu "…Late chunking inverts the order — embed the whole document first, then choose the boundaries…" (anchor 1x — câu cơ chế đầu mục; 5 nhắc late chunking), đọc 2 câu kế cận**
- Tiêu chí: 3 TwoPhase · 4 Trace
- Nội dung: 2-3 câu: offline — tài liệu LUÔN đi qua embedder dài ngữ cảnh TRỌN VẸN trước
  (mỗi token có vector mang ngữ cảnh toàn văn) rồi mới cắt theo ranh giới — vector "sinh
  ra đã biết mình thuộc đoạn nào"; online — query embed thường, khớp vector đoạn; phần
  +40% quan hệ liên-chunk/-60% chi phí update đã có (đợt 6) — KHÔNG lặp, chỉ nối.
- Nguồn: ch3#A3 full (27 nhắc).
- Ước: ~70 từ.

**W4 · Contextual retrieval 2-pha + trace — §4.5, chèn sau câu "…fall by 49-67%, measured on benchmark tests…" (anchor 1x; đợt 6 đã có cơ chế ngữ cảnh 50-100 token; đọc 2 câu kế cận)**
- Tiêu chí: 3 TwoPhase · 4 Trace
- Nội dung: 3-4 câu: offline — mỗi chunk sinh một câu mô tả VỊ TRÍ của nó trong tài
  liệu (LLM gọi 1 lần/chunk, batch khi ingestion) → ghép mô tả trước chunk rồi embed;
  online — query embed THƯỜNG, không gì đổi cho người truy vấn; trace 1 query: câu hỏi
  ám chỉ mục thứ 3 trong báo cáo → chunk mang tiền tố "in the Q3 results section" khớp
  hơn chunk trần; chi phí re-embed đã ở §4.5-4.6 — không lặp.
- Nguồn: ch3#A5 full (23 nhắc).
- Ước: ~90 từ.

**W5 · Context-augmented trace — §4.6, chèn sau câu "…The repair adds three axes to the vector: domain, time and venue…" (anchor 1x — câu mở cụm ba trục trong §4.6; 6 nhắc venue trong mục), đọc 2 câu kế cận**
- Tiêu chí: 4 Trace
- Nội dung: 2 câu: trace: query theo thời gian ("kế hoạch 2025") → nhúng mang tiền tố
  ngữ cảnh "annual plan, FY2025, investor meeting" — cùng nội dung nhưng tiền tố tách
  bản 2024/2025 ra; phần +30-50% re-embed đã có — không lặp.
- Nguồn: ch3#A1 full (26 nhắc).
- Ước: ~45 từ.

Không đụng: BM25/hybrid §4.5 (card ch2 Phase 3 owns), bandit §4.5 (cross-ref), cross-modal
§4.8 (Phase 6 owns).

**TỔNG PHASE 5: 5 mục, +405-465 từ.**
