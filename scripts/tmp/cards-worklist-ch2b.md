# WORKLIST PHASE 4 — ch2 Rerank (§3.6-§3.9 · body 9.307 từ)

Khuôn như Phase 1. Ô F/P đối chiếu cards-internal.md (ch2B). REVIEW 13/12/2026: 2 vá
quan trọng — (1) W1 khai §3.6 SAI: gloss bi-/cross-encoder thực nằm ĐẦU §3.7 (sau câu mở
"The reranking cost curve has an escape hatch…") — đã sửa khai; (2) W4 TagRAG đã ghi rõ
không trùng ch0-W6 (đã đổi khía cạnh chi phí-pha). Còn lại hoá anchor 1x cho W2/W3/W4/W5.
Đặc thù: §3.6 đã có paradox + ngưỡng first-stage ~30% + latency-relevance frontier (đợt
1-5), §3.7 late interaction sâu, §3.8 crossover. Phần card còn thiếu đúng vị trí 2-pha/trace
+ vài con số chi phí.

**W1 · bi-/cross-encoder 2-pha + trace — §3.7 (đầu mục, sau gloss đợt 8 "…The bi-encoder — one vector per document, precomputed, instant — is cheap…"; anchor 1x), đọc 2 câu kế cận**
- Tiêu chí: 3 TwoPhase · 4 Trace
- Nội dung: 4-5 câu: 2-pha tách thật sự: bi-encoder sống ở pha offline+ANN-lookup
  (vector tài liệu tính sẵn từ trước — query chỉ embed 1 lần rồi ANN); cross-encoder
  sống thuần ở query-time trên top-k rút ra; trace: query → bi-encoder ANN rút top-100
  → cross-encoder chấm từng cặp (100 forward pass) → trả top-10 → synthesis. Nêu rõ đây
  là kiến trúc cascade 2 tầng — tầng rẻ phủ recall, tầng đắt gặt precision.
- Nguồn: ch2#A6 + ch2#A7 full.
- Ước: ~120 từ.

**W2 · ColBERT/PLAID 2-pha + trace + chi phí/scaling + benchmark — §3.7, chèn sau cụm "…defer the interaction to query time via a maxsim operation…" (anchor 1x — cơ chế late interaction), đọc 2 câu kế cận**
- Tiêu chí: 3 TwoPhase · 4 Trace · 8 Latency · 9 Cost · 11 Scal · 15 Golden
- Nội dung: (a) 2-3 câu 2-pha: offline — token-embed TOÀN BỘ kho (1 vector/token, không
  nén tài liệu thành 1 vector — kho phình theo số token × chiều); online — query token
  embed → maxsim từng query-token với mọi doc-token → tổng điểm; (b) 1-2 câu chi phí/
  scaling: kho multi-vector lớn hơn kho bi-encoder bội số token — PLAID vá bằng nén + 2
  bước filter (chính là công việc của PLAID: làm multi-vector khả dụng production); (c) 1
  câu golden: MSMARCO passage ranking (đúng chú giải Appendix "reranking studies ran on
  MSMARCO and Natural Questions").
- Nguồn: ch2#A6 full (20 nhắc).
- Ước: ~150 từ.

**W3 · RankGPT/RankZephyr/RankLLaMA trace + chi phí + golden — §3.8, chèn sau cụm W17 đợt 8 "…the specialists' reply… cutting the per-query inference the generalist pays… [3, 78]" (anchor 1x), đọc 2 câu kế cận**
- Tiêu chí: 3 TwoPhase · 4 Trace · 7P Prompt-strategy · 8 Latency · 9 Cost · 15 Golden
- Nội dung: (a) 3-4 câu trace: top-k candidate → xếp thành danh sách trong 1 prompt
  listwise (mô tả chiến lược: model đọc candidate + phát ra PERMUTATION — thứ tự lại của
  chỉ số danh sách; sliding window cho dài quá context — mô tả văn xuôi theo nguồn,
  KHÔNG template) → danh sách được sắp lại → tầng sinh đọc top cuối; (b) 2 câu chi phí:
  RankGPT = API LLM tổng quát đắt theo lượt gọi + nhạy output format; Zephyr/LLaMA =
  open-weight nhỏ, rẻ và ổn — chính là cơ sở crossover về chi phí; (c) 1-2 câu golden:
  so sánh đúng phải chấm cả danh sách (listwise NDCG) chứ không chỉ top-1 (đúng dòng
  nguồn "evaluate entire result set").
- Nguồn: ch2#A7 full + chú giải [3]/[78].
- Ước: ~130 từ.

**W4 · TagRAG 2-pha — §3.6, chèn sau cụm W18 đợt 8 "…so retrieval can travel through the hierarchy instead of over free-floating fragments…" (anchor 1x; cơ chế cascade — KHÔNG lặp ch0-W6 đã đổi khía cạnh chi phí-pha), đọc 2 câu kế cận**
- Tiêu chí: 3 TwoPhase
- Nội dung: 1-2 câu: tầng tag dựng offline lúc ingestion; online: query khớp tầng tag
  trước (rẻ, khái niệm) — chỉ nhánh tag trúng mới rơi vào retrieval đắt hơn.
- Nguồn: chú giải [10].
- Ước: ~35 từ.

**W5 · schema-matching sweet spot — §3.8, chèn sau câu "…Schema matching is the cleanest illustration…" (anchor 1x; cụm W20 đợt 8), đọc 2 câu kế cận**
- Tiêu chí: 12 Sweet
- Nội dung: 1 câu: sweet spot kho cấu trúc doanh nghiệp (schema thay đổi giữa các hệ —
  nơi khớp theo tên fail, khớp theo cấu trúc/bản thể mới sống sót).
- Nguồn: chú giải [79].
- Ước: ~25 từ.

**W6 · MiniMax-01 chi phí attention — §3.8, chèn sau câu "…variants such as lightning attention hold quality at context lengths (MiniMax-Text-01 reaches 128K tokens)…", đọc 2 câu kế cận**
- Tiêu chí: 9 Cost
- Nội dung: 1 câu: lightning attention đổi giá trị cho CẢ listwise rerank: chi phí
  attention dài context giảm đủ để listwise đọc nguyên bộ candidate trong 1 lượt thay vì
  chia window (đúng mức chú giải [78] — KHÔNG bịa con số).
- Nguồn: chú giải [78].
- Ước: ~30 từ.

Không đụng: ToR-RAG (đã đạt mức chú giải — không thêm), HybridRAG (ch1 W5 owns 1 câu sweet
spot; ở đây chỉ tham chiếu có sẵn).

**TỔNG PHASE 4: 6 mục, +490-620 từ.**
