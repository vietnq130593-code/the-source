# CARD NỘI BỘ 15 TIÊU CHÍ × HỆ — Phase 0 (12/12/2026)

Bản đối chiếu tổng hợp: **body gap** (cards-gap-preliminary.md) × **nguồn hỗ trợ**
(cards-source-support.md) × chú giải Appendix. Đây là "chữ ký" quyết định mức card:
verify từng Phase đối chiếu file này — ô F nào chưa có trong body = chưa đạt, ô N không đòi.

**Quy ước ô (mỗi hệ × 15 tiêu chí):**
- **F** = PHẢI bổ sung vào body (nguồn còn hỗ trợ, body còn thiếu) — cấp việc Phase tương ứng
- **K** = đã đủ trong body ở mức nguồn (không đụng lại — tránh lặp)
- **P** = bổ sung MỘT CÂU mô tả chiến lược prompting bằng văn xuôi nguồn đã nói (tiêu chí 7 —
  KHÔNG trích nguyên văn template, nguồn không có template nào)
- **N** = nguồn không hỗ trợ — bỏ hợp lệ (nguyên tắc TB: không bịa)
- **X** = không áp (hệ chưa vào sách / forward-ref chương sau xử lý)

Cột: 1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt ·
8 Latency · 9 Cost · 10 P/R/Faith · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden.

**QUYẾT ĐỊNH CHẾT PHASE 0 (toàn chương trình):**
1. **Tiêu chí 7 (prompt nguyên văn): N cho TẤT CẢ hệ** — quét 26 bài gốc: 0 fenced block,
   0 "prompt template"/"system prompt" (grep 12/12). Hệ có chiến lược prompting mô tả bằng
   văn xuôi → ô **P** (HyDE, step-back, decomposition, RankGPT; mức 1 câu, đúng từ nguồn).
2. **Suy giảm band tổng**: đợt 5-8 đã lấp phần lớn chiều sâu cơ chế/số liệu (5/6/8/9/10/13/14
   phần lớn K) — phần còn thiếu tập trung tiêu chí **3 (2-pha offline/online) + 4 (trace
   theo query mẫu) + 15 (golden dataset) + 12 (sweet spot tùy hệ)**. Band chương trình
   thực tế **+2.900-4.000 từ** (kế hoạch ước +8.000-15.000 — chốt lại theo nguyên tắc
   "nội dung quyết định, band chỉ hoạch định").
3. **Phân tầng cross-chapter**: hệ xuất hiện nhiều chương (STAR-RAG, mmRAG, CommunityKG-RAG,
   HybridRAG, TagRAG, ToR-RAG, ToG 2.0, bandit) — card chính viết MỘT lần ở chương có
   nội dung sâu nhất; chương khác chỉ tham chiếu ngắn (Phase 7 rà lặp).
4. **Hệ chỉ có mức chú giải Appendix** (ToR-RAG, schema-matching, De-TarDis, MiniMax-01,
   HiVe-Mem, BanditRAG phần lớn tiêu chí): card tối đa = mức câu chú giải đã ghi — nhiều
   tiêu chí N hợp lệ.
5. **Hệ References-có-tên-chưa-vào-body** (Talk2Doc, TriRAG, SkinMind, MemFolder, PseudoAct,
   KG-Anchored, InfraRSI): giữ nguyên trích thuần — KHÔNG ép đưa tên (tránh name-drop mới);
   cân nhắc chỉ khi TB ra lệnh đợt riêng.

## ch0 — The RAG Evolution Map (Phase 1 · §1.1-§1.8 · body 6.491 → 7.184 từ — PHASE 1 GHI 13/12)

| hệ | 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15 | nguồn chính |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| REALM | K|K|K|K|K|N|N|K|K|K|N|N|K|K|K | ch0#A2 full — PHASE 1 W1 ✓ (3/4/8/9/15 lấp bằng cụm §1.2) |
| RETRO | K|K|K|N|K|N|N|N|N|K|N|N|N|N|N | ch0#A2 win — PHASE 1 W1+W2 ✓ (3/5 lấp; 13=N: evidence "Degrad" là tên FiD — false positive, bỏ hợp lệ) |
| FiD | K|K|K|N|K|N|N|K|K|K|N|N|K|N|K | ch0#A2 full — PHASE 1 W1 ✓ (3/8/9/15 lấp bằng cụm §1.2) |
| GraphRAG | K|K|K|X|K|N|N|N|N|K|N|N|N|K|X | ch0#A1/A5 + §1.5 ví dụ Leiden — PHASE 1 W3 ✓ (3/5 lấp; card sâu thuộc chương 5 kế tiếp) |
| STAR-RAG | K|K|N|N|N|K|N|K|K|K|N|K|N|N|N | chú giải [6] — PHASE 1 W4 ✓ (8/12 lấp; số 28%/22% giữ ở card chính ch2 §3.2) |
| CommunityKG-RAG | K|N|N|N|K|N|N|N|N|K|N|K|N|N|N | chú giải [5] + ch0#A2 — PHASE 1 W5 ✓ (5/12 lấp) |
| TagRAG | K|N|K|N|K|N|N|N|N|K|N|N|N|N|N | chú giải [10] — PHASE 1 W6 ✓ (3/5 lấp — khía cạnh chi phí-pha, cơ chế cascade thuộc card chính ch2 §3.6) |
| Think-on-Graph 2.0 | K|K|N|N|N|N|N|N|N|K|N|N|N|N|N | chú giải ToG — PHASE 1 W7 ✓ (2 lấp) |
| TruthfulRAG | K|K|N|N|N|N|N|N|N|K|N|K|K|N|N | ch0#A1/A5 + chú giải [13] — PHASE 1 W8 ✓ (12/13 lấp) |
| StructuGraphRAG | K|N|K|N|K|N|N|N|N|K|N|K|N|N|N | ch0#A1 — PHASE 1 W9 ✓ (3/5/12 lấp) |
| LazyGraphRAG | K|N|N|N|N|N|N|N|N|N|N|N|N|N|N | PHASE 1 chốt: 3/8/9 → **N — 0 evidence trong 26 bài gốc** (chỉ 1 nhắc A5 "select structures according to task types"; không chú giải riêng; quét hỗ trợ `···············`). W10 BỎ — không bịa chi phí hoãn |
| mKG-RAG | K|N|N|N|K|N|N|N|N|K|N|K|N|N|N | chú giải [15] — PHASE 1 W11 ✓ (5/12 lấp; sweet spot y khoa đa modal không có trong nguồn — bỏ) |
| MemOnce | K|K|N|N|N|N|N|N|K|K|N|K|N|N|N | ch0#A4 + chú giải [23] — PHASE 1 W12 ✓ (2/9/12 lấp) |
| HyDE/RAPTOR/HippoRAG/LazyGraphRAG §1.8 forward-ref | | | | | | | | | | | | | | | | X — forward-ref, chương 5 xử |

Ghi chú F ch0 (SAU PHASE 1): 11/12 mục worklist ghi xong (W1-W9, W11, W12); W10 LazyGraphRAG
bỏ vì 0 nguồn. Mọi ô F cũ đã lấp → K; LazyGraphRAG 3/8/9 → N (0 evidence). Verify 10/10
đạt 13/12 (cards-r1-verify.mjs), bằng chứng chỉ-chèn: reconstruct(backup + 11 chèn) === DB.

## ch1 — Query Transformation (Phase 2 · §2.1-§2.9 · body 5.535 → 7H-1 5.697 → 6.357 từ — PHASE 2 GHI 13/12)

| hệ | 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15 | nguồn chính |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HyDE | K|K|K|K|N|K|K|K|K|K|N|K|K|K|K | ch1#A1+A2 full — PHASE 2 W1 ✓ (3/4/7P/8/9/15 lấp; golden viết mức nguồn — A1/A2 không nêu tên dataset riêng, chỉ miền + phép đo) |
| KG-rewriting | K|K|K|K|N|K|N|K|K|K|N|K|K|K|K | ch1#A3 full (61 nhắc) — PHASE 2 W2 ✓ (2 lineage+3 offline/online+4 trace thuật ngữ+15 mismatch lấp) |
| Step-back | K|K|K|K|N|K|K|K|K|K|N|K|K|K|K | ch1#A4 full (25 nhắc) — PHASE 2 W3 ✓ (3/4/7P/8/9/15 lấp) |
| Decomposition | K|K|K|K|N|K|K|K|K|K|K|K|K|K|K | ch1#A5 full (54 nhắc) — PHASE 2 W4 ✓ (3/4/7P/8/9/15 lấp; chi phí nhân N tuyến tính theo độ phức tạp query) |
| mmRAG | | | | | | | | | | | | | | | | X — card chính ở ch2 §3.3 (đợt 8 W2), không lặp |
| CommunityKG-RAG | | | | | | | | | | | | | | | | X — card chính ở ch2 §3.7 (W16) |
| HybridRAG | K|N|N|N|N|N|N|N|N|N|N|K|N|N|N | chú giải [43] — PHASE 2 W5 ✓ (12 sweet tài chính ICAIF lấp) |
| CobbleAI | K|K|N|N|N|N|N|N|N|K|N|K|N|N|N | chú giải [22] — PHASE 2 W6 ✓ (2 lineage budget/data-residency + 12 sweet tutoring quy mô lớn lấp) |

Ghi chú F ch1 (SAU PHASE 2): 6/6 mục worklist ghi xong (W1-W6); mọi ô F cũ đã lấp → K.
PseudoAct/KG-Anchored ch1 thuộc đợt 7H-1 (xem c1-key-map.md mục ĐỢT 7H-1). Verify 10/10
đạt 13/12 (cards-r2-verify.mjs), bằng chứng chỉ-chèn: reconstruct(backup + 6 chèn) === DB.
| Weighted RRF §2.9 | | | | | | | | | | | | | | | | X — forward-ref, Phase 3 owns |

## ch2A — Fusion (Phase 3 · §3.1-§3.5 · body 9.307 từ)

| hệ | 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15 | nguồn chính |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| RRF | K|K|F|F|F*|K|N|K|K|K|F|K|K|K|F | ch2#A1+A2 full + chú giải [56] TREC |
| Weighted RRF | K|K|F|F|N|K|N|F|F|K|N|F|K|K|N | ch2#A2 full (13 nhắc) |
| Cross-modal RRF | K|K|F|F|N|K|N|K|K|K|N|K|K|K|K | ch2#A3 full (39 nhắc) |
| Hybrid determinants | K|K|F|F|N|K|N|K|K|K|N|K|K|K|K | ch2#A5 full (34 nhắc) — F: preprocessing 2 method |
| STAR-RAG | | | | | | | | | | | | | | | | X — card chính ch2 §3.2 đợt 8 W1 |
| BanditRAG | K|K|N|N|N|K|N|F|N|K|N|F|K|N|N | chú giải [81] |
| De-TarDis | K|N|N|N|N|N|N|N|N|K|N|F|N|N|N | chú giải [59] — 1 câu |
| mmRAG | K|K|N|N|K|N|N|N|N|K|N|N|N|K|F | chú giải [18] — 1 câu golden slice |

F* RRF cột 5: 1 câu "indifferent to what the lists index" (đơn vị truy xuất bất kỳ).

## ch2B — Rerank (Phase 4 · §3.6-§3.9 · body 9.307 từ)

| hệ | 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15 | nguồn chính |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| bi-encoder | K|K|F|F|K|K|N|K|K|K|K|K|K|K|N | ch2#A6 (10 nhắc) |
| cross-encoder | K|K|F|F|K|K|N|K|K|K|K|K|K|K|K | ch2#A7 full (10 nhắc) |
| ColBERT | K|K|F|F|K|K|N|F|F|K|F|K|K|K|F | ch2#A6 full (20, TITLE) |
| PLAID | N|K|F|F|K|K|N|F|F|K|F|K|K|K|N | ch2#A6 full — gộp cụm ColBERT |
| RankGPT | K|K|F|F|N|K|P|F|F|K|K|K|K|K|F | ch2#A7 full (3 nhắc) |
| RankZephyr/RankLLaMA | K|K|F|F|N|K|N|F|F|K|K|K|K|K|F | ch2#A7 (2+2 nhắc) — gộp cụm Rank* |
| TagRAG | K|N|F|N|K|N|N|N|N|K|N|N|N|N|N | chú giải [10] — 1-2 câu 2-pha tag tree |
| ToR-RAG | N|N|N|N|N|N|N|N|N|N|N|N|N|N|N | mức chú giải [75] đã đủ sau đợt 8 W19 — không thêm |
| schema-matching | K|N|N|N|N|N|N|N|N|K|N|F|N|N|N | chú giải [79] — 1 câu |
| MiniMax-01 | K|K|N|N|N|N|N|N|F|K|K|N|N|K|N | chú giải [78] — 1 câu cost lightning attention |

## ch3A — Retrieval Units (Phase 5 · §4.1-§4.6 · body 10.984 từ)

| hệ | 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15 | nguồn chính |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Dense X/PROPS | K|K|F|F|K|K|N|K|F|K|K|K|K|K|F | ch3#A7 full (23, TITLE) |
| Document-level | K|K|F|F|K|K|N|K|K|K|K|K|K|K|N | ch3#A2 full |
| Late chunking | K|N|F|F|K|K|N|K|K|K|K|K|K|K|N | ch3#A3 full (27, TITLE) |
| Contextual retrieval | K|N|F|F|K|K|N|K|K|K|K|K|K|K|N | ch3#A5 full (23 nhắc) |
| Context-augmented | K|N|F|F|K|K|N|K|K|K|K|K|K|K|N | ch3#A1 full (26, TITLE) |
| BM25/hybrid §4.5 | | | | | | | | | | | | | | | | X — card ch2 Phase 3 owns |

## ch3B — Long units & Multimodal (Phase 6 · §4.7-§4.9 · body 10.984 từ)

| hệ | 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15 | nguồn chính |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| LongRAG | N|K|F|F|K|K|N|K|K|K|K|K|K|K|N | ch3#A6 full (37, TITLE) |
| MemoRAG | N|K|F|F|K|K|N|K|K|K|K|K|K|K|N | ch3#A6 full (29, TITLE) |
| ColPali/ColQwen | K|K|F|F|K|K|N|K|K|K|K|K|K|K|F | ch3#A4 full (9+9, TITLE) |
| Document GraphRAG | K|K|N|N|K|N|N|N|N|K|K|F|K|K|N | chú giải [74] — 1 câu |
| HiVe-Mem | N|F|N|N|N|N|N|N|N|K|N|N|K|K|N | chú giải [76] — lineage 1 câu |
| ToG 2.0/STAR-RAG/bandit §4.9 | | | | | | | | | | | | | | | | X — cross-ref (ch0 Phase 1 owns brief) |

## TỔNG F THEO PHASE (đếm ô F+P — thước công việc, KHÔNG phải số từ)

| Phase | hệ có việc | ô F/P | ước từ |
|---|---|---|---|
| 1 ch0 | 13 | ~30 | +550-800 |
| 2 ch1 | 8 | ~22 | +560-780 |
| 3 ch2A | 8 | ~18 | +570-720 |
| 4 ch2B | 9 | ~24 | +500-680 |
| 5 ch3A | 5 | ~14 | +400-540 |
| 6 ch3B | 6 | ~13 | +280-380 |
| **7 rà chéo** | — | — | ±0 (verify + vá lặp nếu có) |
| **TỔNG** | — | ~121 | **+2.860-3.900** |

So band kế hoạch +8.000-15.000: đợt 5-8 đã lấp sẵn phần lớn cơ chế/số liệu; phần card còn
thiếu đúng vị trí 3/4/15/12. Nguyên tắc TB giữ nguyên: nội dung quyết định — band suy giảm
là kết quả rà, không phải cắt xén chất lượng (mọi ô F đều sẽ được lấp).

---

# ĐỢT 7 HỆ (7H) — Talk2Doc · TriRAG · SkinMind · MemFolder · PseudoAct · KG-Anchored · InfraRSI (13/12/2026)

TB ra lệnh đợt riêng 13/12: 7 hệReferences-có-tên-chưa-vào-body được đưa vào sách đủ card
theo mức nguồn (quyết định #5 ở trên được HỦY bởi lệnh này). Nguyên liệu = 7 bài gốc nạp DB
13/12 (cards-7sys-drafts/ + cards-7sys-report.md). Kế hoạch vị trí: cards-7sys-plan.md.
Phân bổ: card chính KG-Anchored/Talk2Doc/SkinMind/InfraRSI ở ch2 · TriRAG/MemFolder ở ch3 ·
PseudoAct mức 2 ở ch1 + card chính ch6 (chương sau). PseudoAct ô dưới đây = mục tiêu cho
TOÀN đợt (ch1 + ch6); ô đã lấp ở ch1 ghi chú.

| hệ (chủ đề nhà) | 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15 | nguồn chính |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| KG-Anchored (ch2 §3.2 chính + ch1 §2.5 tên) | F|F|F|F|F|F|N|F*|F*|F|F|F|F|F|F | bài gốc nạp (MDPI Electronics 15(11):2362 đầy đủ) |
| Talk2Doc (ch2 §3.3 chính + ch3 §4.5 tên) | F|F|F|F|F|F|N|N|N|K†|N|F|F|F|F | bài gốc nạp (ICIC 2025 poster vol.IV) |
| TriRAG (ch3 §4.2 chính + ch2 §3.3 tên) | F|F|F|F|F|F|N|N|F†|F|N|F|F|F|F | bài gốc nạp (ICSC 2025 + IJSC mở rộng — 2 Source) |
| SkinMind (ch2 §3.4 chính + ch3 §4.8 tên) | F|F|F|F|F|N|N|N|N|F|N|F|F|F|F | bài gốc nạp (arXiv 2611.08935, 14 tác giả) |
| MemFolder (ch3 §4.9 chính) | F|F|F|F|F|N|N|N|F|F|F|F|F|F|F | bài gốc nạp (arXiv 2611.26427, 9 tác giả) |
| PseudoAct (ch1 §2.3 mức 2 + card chính ch6 sau) | F|F|F|F|N|N|N|N|F|F|N|F|F|F|F | bài gốc nạp (arXiv 2602.23668) |
| InfraRSI (ch2 §3.8 tại chỗ) | F|F|F|F|N|N|N|N|F†|F|N|F|F|F|N | bài gốc nạp (arXiv 2611.11558, 10 tác giả) |

Chú thích ô:
- KG-Anchored F* (8 Latency/9 Cost): gián tiếp — online "handful vector/matrix ops + 1
  local PageRank" vs offline đắt 1 lần/corpus revision (mức mô tả, không số ms/token).
  10: RAGAS F=0.3835 · CP=0.4400 · ROUGE-2=0.0482 · nDCG@5=0.6480; GraphRAG-Local
  0.1209/0.1769; bỏ PageRank → 0.1074. 13: dilution (cosine 0.8062) + drift (87.87% node
  cô lập, PageRank 92.95% gần đều). 15: 8 tài liệu/122 đơn vị + operating points
  (top-c=5 · top-g=3 · threshold 0.75 · τ=0.5). 14: RAGAS + BERTScore + ROUGE-2/L +
  nDCG đa tầng + 6 baseline + Qwen-2.5-32B/DeepSeek-R1-32B.
- Talk2Doc K† (10): 34% + verifiability cao hơn đã CÓ SẴN trong body §3.3 — không lặp lại.
  11 N: chỉ claim "scalable across domains" định tính — không nêu bottleneck. 8/9 N:
  abstract không báo latency/token cost/KG construction time. 12: symptom-related queries
  (class hưởng lợi; admin/billing không chắc). 14: NDCG/Recall multi-cutoff + MRR +
  BLEU/METEOR/ROUGE (chấm 2 nửa). 15: thiết kế golden phải chấm cả 2 nửa pipeline.
- TriRAG F† (9): mức 1 câu không số — "fewer, tighter units mean the model reads less"
  (processing efficiency đúng nguồn). 15: TQA (multiple-choice curriculum — đo select-
  right-option qua evidence). 12: domain reason-in-predicate (Ayurveda). 10: cải thiện giữ
  qua panel Gemma/Llama/ChatGPT (định tính đúng nguồn — không bảng số từng model).
- SkinMind 10: +8.70 (GPT-5.4-mini) / +8.89 (Gemini-2.5-Flash) over direct answering ·
  6 VQA benchmark. 5: SkinMind-KG schema dermatologist-informed (62M token + 423K ảnh →
  1.0M node/2.0M edge + conflict resolution). 13: offline invest theo domain + latency
  khác loại (orchestration loop) + conflict-resolution dependency. 8/9 N: per-probe
  latency/token cost ở full paper (35 trang) — nguyên liệu nạp là abstract + digest, chưa
  có số. 15: golden phải đo baseline direct-answer (gain quy về evidence-seeking).
- MemFolder 9: write-time work / read-time savings (đầy cơ chế, không số latency). 10:
  99.0% hiệu năng trung bình Mem0 @ 50% record ít hơn (+1.9pp vs baseline mạnh nhất).
  11: 2 trục chi phí (record count + context length) — folding giảm cả hai. 14:
  LoCoMo/PersonaMem/LongMemEval + M3-Bench-web/robot. 13: verification feedback chống
  silent loss (triệu chứng → gốc: nén mất fact → vá: encoding chỉ nhận khi recover được).
- PseudoAct (đích toàn đợt; ch1 lấp 1/2/13/10/14 một phần): 9: token không compound theo
  step (plan + observation thay vì toàn history). 10: +20.93 điểm tuyệt đối FEVER · SOTA
  HotpotQA. 13: 3 triệu chứng reactive (redundant tool usage · unstable reasoning · token
  compounding) → gốc: control flow ngầm → vá: plan first-class. 15: FEVER/HotpotQA
  (multi-hop evidence-gathering). Ch1 lấp ngay: 13 (gốc serialization) + 3-mảnh (plan
  pseudocode) + 10/14 (FEVER) — còn lại lấp ở card chính ch6.
- InfraRSI F† (9): mức 1 câu — economics của diverse-seed + experience bank "tiêu thụ
  thất bại như tài sản" hợp production training fleet (đúng nguồn, không số token). 10:
  2.75× speedup · MFU 17.4%→30.0% (4 workload dense+MoE) — mức hiệu năng hạ tầng. 12:
  production training fleet (không phải single-GPU experimentation). 15 N: 4 workload là
  eval workload, nguồn không dựng golden theo nghĩa card. 13: guarantee giới hạn bởi task
  contract (silent drift chỉ lộ nếu contract bắt được).

Đếm ô F tổng 7 hệ: KG-Anchored 14 · Talk2Doc 11 · TriRAG 12 · SkinMind 10 · MemFolder 12
· PseudoAct 10 · InfraRSI 9 = **78 ô** (ch1 ~4 + ch2 ~44 + ch3 ~21 + ch6 ~9 ước phân theo
vị trí lấp). Band đợt 7H: +915-1.085 từ (ch1 ~110-130 · ch2 ~520-610 · ch3 ~285-345).

Ghi chú verify đợt 7H: rerun gap-scan sau ghi — 6 hệ đạt mức 3; PseudoAct đạt mức 2 ở ch1
với ghi rõ "card chính ch6 — chương sau" (TB đã duyệt phân lớp bằng lệnh 13/12). Ch2 §3.7
[76,77] và ch2 §3.8 [49,29] GIỮ trích thuần (ý câu sẵn đã đủ — không name-drop mới).
