# WORKLIST PHASE 6 — ch3 Long units & Multimodal (§4.7-§4.9 · body 10.984 từ)

Khuôn như Phase 1. Ô F đối chiếu cards-internal.md (ch3B). Đặc thù: §4.7 đã rất sâu
(hierarchical 34/29/37, memory 58/52, đỉnh 50K/100K) — chỉ còn thiếu trace + 2-pha;
§4.8 ColPali/ColQwen mới 1 nhắc — card đáng hơn cả.

**W1 · LongRAG trace + 2-pha — §4.7, chèn sau cụm cơ chế hiện có (4 nhắc), đọc 2 câu kế cận**
- Tiêu chí: 3 TwoPhase · 4 Trace
- Nội dung: 3-4 câu: 2-pha — offline: index ĐA TẦNG theo độ dài (tài liệu nguyên/đoạn/
  tóm tắt — truy xuất chọn tầng theo độ phức query); online — trace: câu hỏi cần tổng
  hợp nguyên văn kiện → retrieval chọn tầng dài → tầng sinh đọc dài (có khi trọn 1 tài
  liệu — "long unit" đúng nghĩa) → câu trả lời; các con số hierarchy đã có — không lặp.
- Nguồn: ch3#A6 full (37 nhắc).
- Ước: ~90 từ.

**W2 · MemoRAG 2-pha + trace — §4.7, chèn sau cụm memory hiện có (4 nhắc), đọc 2 câu kế cận**
- Tiêu chí: 3 TwoPhase · 4 Trace
- Nội dung: 3 câu: 2-pha — offline: đọc tài liệu dài 1 lần, dựng "bản ghi nhớ" nén
  (outline/tóm tắt cấu trúc) làm tấm chỉ dẫn; online — query khớp outline trước → rơi
  đúng chỗ tài liệu gốc cần re-read cục bộ (thay vì quét lại toàn văn); trace 2 câu gọn.
  Con số 58/52 đã có — không lặp.
- Nguồn: ch3#A6 full (29 nhắc).
- Ước: ~70 từ.

**W3 · ColPali/ColQwen 2-pha + trace + golden — §4.8, chèn sau cụm "page-as-evidence" hiện có (1 nhắc mỗi tên), đọc 2 câu kế cận**
- Tiêu chí: 3 TwoPhase · 4 Trace · 15 Golden
- Nội dung: (a) 3-4 câu 2-pha + trace: offline — trang PDF render thành ảnh → vision-
  language model đẻ token thị giác (patch) → mỗi patch 1 vector (KHÔNG OCR, KHÔNG parse
  bảng — bảng phức tản lạc theo dòng chữ biến mất, patch giữ nguyên hình bảng); online —
  query embed (cùng không gian) → late-interaction maxsim query-token × patch-token →
  trang trúng → trả NGUYÊN TRANG làm bằng chứng cho tầng sinh; (b) 1-2 câu golden: bộ
  test phải có tài liệu thị giác đậm đặc bảng/biểu đồ (dataset theo mức chú giải Appendix
  ch4 ghi — đối chiếu trước khi nêu tên; không có thì nói đúng mức "document-visual
  benchmarks" như nguồn).
- Nguồn: ch3#A4 full (9 nhắc, TITLE).
- Ước: ~120 từ.

**W4 · Document GraphRAG sweet spot — §4.2/§4.9 (2 nhắc), chèn sau cụm manufacturing hiện có, đọc 2 câu kế cận**
- Tiêu chí: 12 Sweet
- Nội dung: 1 câu: sweet spot sản xuất/chế tạo — tài liệu vận hành liên kết vật lý-tổ
  chức (bom/spec) nơi đồ thị nối tài liệu thay vì cắt nhỏ.
- Nguồn: chú giải [74].
- Ước: ~25 từ.

**W5 · HiVe-Mem lineage — §4.9, chèn sau câu "…And HiVe-Mem's interleave, horizontal expansion balanced against…", đọc 2 câu kế cận**
- Tiêu chí: 2 Lineage
- Nội dung: 1 câu: tầng memory-centric đúng nghĩa — mở rộng ngang (thêm nguồn nhớ) cân
  bằng compositions dọc (ghép bằng chứng) — cùng họ với LongRAG/MemoRAG nhưng việc tổ
  chức nhớ là trung tâm.
- Nguồn: chú giải [76].
- Ước: ~25 từ.

Không đụng: ToG 2.0/STAR-RAG/bandit §4.9 (cross-ref — card ch0 Phase 1 owns brief), §4.9
rest-of-map (giữ nguyên forward-ref chương 5+).

**TỔNG PHASE 6: 5 mục, +330-375 từ.**
