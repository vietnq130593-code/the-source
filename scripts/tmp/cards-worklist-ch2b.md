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

---

# ĐỢT 7H — 1 mục ch2 Rerank (13/12 · theo cards-7sys-plan.md · chạy TRƯỚC Phase 4)

Thực hiện trong phiên 7H-2 (cùng lúc phần Fusion — cùng 1 chương body ch2). Câu chèn
KHÔNG kèm trích [n] mới. Anchor đã dò 1x trong body 13/12 — verify lại 1x khi thực thi.

✓ ĐÃ THỰC THI 7H-2 (13/12, cùng lượt ghi DB với 4 mục Fusion): H1 InfraRSI §3.8 ghi DB
(182 từ — 5-stage + censored + 2.75 times speedup / MFU 17.4→30.0% + ranh giới production
fleet), InfraRSI tên đúng 1 lần đầu tiên vào body; verify chung 78/78 PASS (cards-7h2-*.mjs).
Ch2 §3.8 [49,29] quanh đoạn chèn GIỮ nguyên câu sẵn (đúng plan — không lặp ý planner).

**H1 · InfraRSI card (9 ô F) — §3.8, chèn sau cụm "…recursive self-improvement squeezing specialist cost down toward generalist capability [80], agent frameworks delegating the rerank decision itself — when to rerank, how deeply, with which scorer — to a planner [49, 29]." (anchor 1x "when to rerank, how deeply, with which scorer"; trước câu "Domain fine-tuning closes the gap…")**
- Tiêu chí: 1 · 2 (agentic harness) · 3 (5-stage) · 4 Trace-mảnh · 9-mảnh (trials-volume
  economics) · 10 · 12 · 13 · 14 (5/6/7/8/11/15 N hợp lệ)
- Nội dung: (a) gọi tên + origin 1 câu: InfraRSI (nhóm công-nghiệp-học thuật do Yuchuan
  Tian dẫn, 11/2026) — harness agentic tối ưu chính hạ tầng training, nơi 1 thay đổi có
  thể chạm biên OOM/xung đột compiler/nhiễu đo lường/drift số thầm; (b) 5-stage 2-3 câu:
  init khóa scope chỉnh sửa + task contract (chống reward hacking) → doctor chuẩn hóa
  noise nền → run co-optimize launch knobs + code patches, re-verify, ghi vào experience
  bank xuyên phần cứng → report/apply audit + commit; (c) 1 mảnh đặc thù: censored model
  fit CẢ các trial OOM — thất bại được định giá làm tài sản, model memory-bounds trước khi
  đề xuất; (d) 1 câu số: 2.75× speedup + MFU 17.4% → 30.0% trên 4 workload dense + MoE,
  hơn các tuner + coding agent hiện có; (e) 1 câu ranh giới: chỉ có nghĩa ở production
  training fleet — nơi trial thất bại đủ rẻ để làm tài sản, không phải single-GPU
  experimentation.
- Nguồn: bài gốc InfraRSI nạp DB 13/12 (arXiv 2611.11558).
- Ước: ~80-100 từ.

**TỔNG PHASE 4: 6 mục cũ, +490-620 từ. ĐỢT 7H Rerank: 1 mục — ĐÃ THỰC THI 13/12, thực tế +182 từ.**

✓ ĐÃ THỰC THI PHASE 4 (13/12 — TB lệnh trực tiếp): W1-W6 ghi DB +539 từ (W1 137 + W2
156 + W3 117 + W4 56 + W5 28 + W6 45) — body ch2 10.792 → 11.331 từ, trích 206 → 212,
100% tái dùng [71][3][10][79][78], không đụng đánh số. Verify 10/10 ĐẠT
(cards-r4-verify.mjs): reconstruct byte-identical, CARD-CHECK 6/6 hệ + 6 mảnh đặc thù
1 lần. Quyết định bỏ vì nguồn (KHÔNG bịa): W1 bỏ con số top-100/10 minh họa; W2 bỏ
'2 bước filter' (đã có sẵn body đoạn cost); W3 bỏ sliding-window-listwise + output
format (không trong A7/chú giải); W5 không dùng 'enterprise' (nguồn không ghi). Chi
tiết: cards-r4-report.md.
