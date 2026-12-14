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

---

# ĐỢT 7H — 2 mục ch3 Units (13/12 · theo cards-7sys-plan.md · chạy TRƯỚC Phase 5)

✓ ĐÃ THỰC THI 7H-3 (13/12, phiên 7H-3 ch3 — khuôn 7H-1/7H-2): H1 TriRAG card chính §4.2
(190 từ — chèn cuối cụm proposition fine-end sau câu "…the finest commitments the domain
makes [15]", đúng kế hoạch) + H2 Talk2Doc tên §4.5 (31 từ) ghi DB cùng lượt với 2 mục ch3b
— chi tiết trong cards-7h3-report.md mục 1.

Thực hiện trong phiên 7H-3 (khuôn 8 bước). Câu chèn KHÔNG kèm trích [n] mới. Anchor đã dò
1x trong body 13/12 — verify lại 1x khi thực thi. Lưu ý thứ tự: H1 chèn trong khối
fine-end §4.2 SAU khi W1 (Dense X/PROPS) đã chèn — 2 mảng cùng khối nhưng khác vị trí
câu, KHÔNG đè nhau.

**H1 · TriRAG card chính (12 ô F) — §4.2, chèn cuối cụm proposition fine-end: SAU câu "…Dense X and PROPS get the density into the vectors: embeddings built for the semantic content of propositions rather than surface text patterns, so the similarity that ranks units measures the claim rather than the wording [12]." và câu Faithfulness-dividend kế tiếp (đọc trọn 2 câu trước/sau khi viết — chốt điểm chèn cuối cùng theo quy tắc 6.1; anchor 1x "measures the claim rather than the wording"; offset ~17.9k trong body ch3)**
- Tiêu chí: 1 · 2 · 3 · 4 Trace · 5 (triple = unit) · 6 (similarity) · 9-mảnh · 10 · 12 ·
  13 · 14 · 15 (7/8/11 N hợp lệ)
- Nội dung: (a) gọi tên + vị trí trên spectrum: proposition có đối trọng hình đồ thị —
  triple quan hệ nguyên tử subject-predicate-object; TriRAG (Hongzhi Zhang & M. Omair
  Shafiq, ICSC 2/2025; bản mở rộng IJSC 10/2025) là hệ index đúng đơn vị đó — "minimal
  viable shape of graph-RAG": không community summarization, không cây phân tầng — chỉ
  quan hệ nguyên tử được index như tài liệu; (b) 2 pha: offline — trích triple từ corpus
  thành KG + embed TỪNG triple (vector store over facts, không phải over passages); online
  — query embed → similarity với triple vectors → top triples serialize làm evidence;
  bản mở rộng: đổi triple runtime theo query (index không đóng băng hoàn toàn); (c) vì sao
  precision: 1 chunk nhắc 3 khái niệm sẽ bị lấy cho câu hỏi về cả 3 — match thô; 1 triple
  khẳng định đúng 1 quan hệ — evidence tối thiểu, model đọc ít hơn; (d) trace 2 câu: câu
  hỏi TQA multiple-choice phân biệt 2 khái niệm liên quan → triple đúng quan hệ phân biệt
  được lấy ra first-class thay vì câu chôn trong passage → evidence ngắn hơn + trúng quyết
  định hơn; (e) eval 1-2 câu: TQA (Textbook QA) + panel Gemma/Llama/ChatGPT — cải thiện
  GIỮ qua các model family; ablation tách retrieval-side khỏi end-task xác nhận đúng
  chiều nhân quả; (f) sweet + hạn chế 1-2 câu: sweet spot = domain suy luận bằng predicate
  (Ayurveda: quan hệ herb-treatment-property); câu cần passage liền mạch (procedure
  walkthrough) nằm ngoài — atomicity không phải coverage; chất lượng trích xuất chặn toàn
  bộ (graph-first dependency).
- Nguồn: bài gốc TriRAG nạp DB 13/12.
- Ước: ~115-135 từ.

**H2 · Talk2Doc tên 1 câu — §4.5, chèn sau câu "…The same repair runs inside weighted knowledge-graph stores for clinical patient question answering, matching historical issues and structured records to current inquiries [61], and at document scale in regulatory compliance, walking lengthy standards against device evidence [44]." (anchor 1x "matching historical issues and structured records to current inquiries")**
- Tiêu chí: 5-mảnh (đơn vị subgraph — nối tên vào kho weighted-KG đã mô tả; card chính
  Talk2Doc ở ch2 §3.3 — KHÔNG lặp)
- Nội dung: 1 câu: trong Talk2Doc các historical issues đó chính là cấu trúc inter-issue
  mà đồ thị có trọng số giữ trong index — subgraph (không phải chunk) là đơn vị truy xuất
  mà tầng sinh đọc.
- Nguồn: bài gốc Talk2Doc nạp DB 13/12.
- Ước: ~25-35 từ.

**TỔNG PHASE 5: 5 mục cũ, +405-465 từ. ĐỢT 7H Units: 2 mục — ĐÃ THỰC THI 13/12, thực tế +221 từ (TriRAG card 190 + Talk2Doc 31).**

✓ ĐÃ THỰC THI PHASE 5 (13/12 — TB lệnh trực tiếp): W1-W5 ghi DB +491 từ (W1 159 + W2
89 + W3 80 + W4 119 + W5 44) — body ch3 11.463 → 11.954 từ (xuất phát worklist 10.984 đã
gồm 7H-3 +479 trước đó), trích lượt 331 → 337 (+6), nhóm trích 240 → 245, 100% tái dùng
[12][84][74][88][79][90], không đụng đánh số [1]-[96]. Verify 10/10 ĐẠT
(cards-r5-verify.mjs): reconstruct byte-identical, CARD-CHECK 5/5 hệ + 7 mảnh đặc thù
đúng 1 lần + 7H-3 chống đè 4/4 (TriRAG/Talk2Doc/SkinMind/MemFolder vẫn 1 lần — W1 cùng
cụm fine-end §4.2 với card TriRAG, khác vị trí câu, KHÔNG đè). Quyết định bỏ vì nguồn
(KHÔNG bịa): W1 bỏ "(PROPS +15-20% đúng nguồn đã ghi)" (rà A7 toàn văn không có con số
nào — các +15-20% đã ghi trong body đều thuộc document-level [84] ×2 và routing [21])
+ bỏ mảnh "gom proposition về tài liệu gốc" (A7 không nhắc cơ chế link-back) + bỏ
"batch" (A7 không ghi); W4 trace dùng minh hoạ "third-quarter results" đúng ý "mục thứ
3 trong báo cáo" thay vì lặp quote sẵn "section 3.2" (đã có 2 câu trước anchor). Band
+405-465 → thực tế +491, lệch +56 so giữa band — nội dung quyết định, tiền lệ 7H-3
+35% band. Chi tiết: cards-r5-report.md.
