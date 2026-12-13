# WORKLIST PHASE 3 — ch2 Fusion (§3.1-§3.5 · body 9.307 từ)

Khuôn như Phase 1. Ô F đối chiếu cards-internal.md (ch2A). REVIEW 13/12/2026: anchor
W1/W6 sẵn 1x; W2/W3/W4/W5/W7 hoá mảnh 1x (wlreview5.mjs/wlreview7.mjs). Đặc thù chương:
đây là chương "operator" — câu 2-pha của card phải nói đúng: các retriever giữ index
riêng_build offline, fusion là pha online thuần sau khi các list đã có.

**W1 · RRF trace + scaling + golden + 2-pha — §3.2, chèn sau câu mở "…Reciprocal Rank Fusion (RRF) is that operator, and its entire mechanism fits in one line: convert each item's position in each list to a reciprocal value and sum."**
- Tiêu chí: 3 TwoPhase · 4 Trace · 5 Chunk (1 câu "indifferent to what the lists index") ·
  11 Scal · 15 Golden
- Nội dung: (a) 2-3 câu trace 1 query: question → chạy SONG SONG 3 retriever (dense +  sparse/BM25 + multi-query biến thể) → 3 danh sách xếp hạng riêng → mỗi vị trí lấy 1/rank
  → cộng qua các list → danh sách hợp nhất top-k; (b) 1 câu 2-pha: mỗi retriever giữ
  index riêng_build offline; RRF chỉ tồn tại ở pha query — không có "RRF index"; (c) 1 câu
  đơn vị bất kỳ: operator thờ ơ với việc list index cái gì (chunk/tài liệu/đỉnh đồ thị —
  nối §4); (d) 1-2 câu scaling: bền với chênh dài list + outlier vị trí khi corpus lớn
  (rank-space nén — đúng nguồn "robust to variations in list length"); (e) 1-2 câu golden:
  chuẩn mực kiểm trên TREC evaluations (đúng chú giải [56] — chú giải đã ghi "on TREC
  evaluations" — lấy nguyên vẹn).
- Nguồn: ch2#A1 full + chú giải [56].
- Ước: ~180 từ.

**W2 · Weighted RRF trace + sweet spot + chi phí học — §3.3, chèn sau cụm "…multiplier of trust…" (anchor 1x; W9 đợt 8 đã có gloss; đọc 2 câu kế cận trước khi viết)**
- Tiêu chí: 3 TwoPhase · 4 Trace · 8 Latency · 9 Cost · 12 Sweet
- Nội dung: (a) trace 2-3 câu: query → các stream giữ list riêng → mỗi list nhân trước
  bằng trọng số tin cậy của stream đó → cộng reciprocal có trọng số → danh sách hợp lệ
  theo mức tin; (b) 1 câu 2-pha: trọng số static nằm chỗ nào trong vòng đời (học offline
  trên tín hiệu quá khứ; dynamic cho phép chỉnh online theo query); (c) 1-2 câu chi phí:
  học/điều chỉnh trọng số tốn tín hiệu + nhãn — chi phí muộn hơn chi phí inference; (d) 1
  câu sweet spot: nguồn lệch chất lượng biết trước (clinical sparse-dense [57] — truy vấn
  thuật ngữ chính xác vs ngữ nghĩa).
- Nguồn: ch2#A2 full + chú giải [57].
- Ước: ~120 từ.

**W3 · Cross-modal RRF 2-pha + trace — §3.4, chèn sau câu mở "…Everything above assumed the streams were all text…" (anchor 1x — câu đầu §3.4; 4 nhắc cross-modal + 16 modality trong chương; đọc 2 câu kế cận)**
- Tiêu chí: 3 TwoPhase · 4 Trace
- Nội dung: 3 câu: offline: index riêng mỗi modality (văn bản dense; bảng/KG-embedding
  riêng; đặc trưng thị giác); online: 1 query sinh stream truy vấn mỗi kho modality →
  RRF hợp nhất (không cần điểm chung modality — chính là lý do rank-based hợp hơn score
  fusion ở đây); trace: câu hỏi về biểu tượng y khoa → stream văn bản + stream ảnh → hợp
  nhất top-k.
- Nguồn: ch2#A3 full (39 nhắc).
- Ước: ~80 từ.

**W4 · Hybrid determinants 2-pha preprocessing — §3.5, chèn sau câu "…hybrid systems inherit and can amplify the biases of both streams…" (anchor 1x; đọc 2 câu kế cận)**
- Tiêu chí: 3 TwoPhase · 4 Trace
- Nội dung: 2-3 câu: cả hai index (sparse + dense) dựng offline nhưng preprocessing phải
  ăn khớp CHO CẢ HAI (tokenization/stop-word/stemming tối ưu cho BM25 không phá embedding —
  đúng dòng nguồn "must be optimized for both retrieval methods"); trace 2 câu: query →
  song song BM25 (khớp thuật ngữ) + dense (khớp nghĩa) → RRF → top-k.
- Nguồn: ch2#A5 full (34 nhắc).
- Ước: ~70 từ.

**W5 · Bandit-RAG sweet spot + chi phí khám — §3.2, chèn sau câu "…treats the choice of where to draw evidence as an exploration problem… [81]" (anchor 1x — cuối cụm bandit/non-stationary đợt 5; đọc 2 câu kế cận)**
- Tiêu chí: 8 Latency · 12 Sweet
- Nội dung: 2 câu: sweet spot corpus phi đứng (news/compliance — mục cập nhật liên tục
  khiến static weighting lỗi thời từng ngày); chi phí: exploration trả dần — bandit mất
  vài lượt truy vấn "thử" chiến lược kém trước khi hội tụ (regret).
- Nguồn: chú giải [81].
- Ước: ~40 từ.

**W6 · De-TarDis sweet spot — §3.2, chèn sau câu "…In drug safety, the De-TarDis database fuses off-target, promiscuity and adverse…"**
- Tiêu chí: 12 Sweet
- Nội dung: 1 câu: sweet spot dược lý — hợp nhất đa nguồn bằng rank khi các nguồn không
  có thang điểm chung (chính là minh chứng RRF ngoài retrieval).
- Nguồn: chú giải [59].
- Ước: ~25 từ.

**W7 · mmRAG golden slice — §3.3 (đợt 8 W2+W6 đã có modular + standardised benchmark), chèn 1 câu sau cụm "…score retrieval per modality and per source type [18]…" (anchor 1x)**
- Tiêu chí: 15 Golden
- Nội dung: 1 câu: hình dáng bộ test đúng: slice theo cặp (modality × loại nguồn) — chấm
  retrieval riêng từng slice thay vì tổng gộp (đúng mức [18]).
- Nguồn: chú giải [18].
- Ước: ~25 từ.

Không đụng: STAR-RAG (card chính đã đủ đợt 8 W1), ToR-RAG/TagRAG (Phase 4 owns §3.6+).

**TỔNG PHASE 3: 7 mục, +540-660 từ.**
