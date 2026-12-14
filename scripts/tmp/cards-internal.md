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
| bi-encoder | K|K|K|K|K|K|N|K|K|K|K|K|K|K|N | ch2#A6 (10 nhắc) — ô 3,4 lấp W1 [71] |
| cross-encoder | K|K|K|K|K|K|N|K|K|K|K|K|K|K|K | ch2#A7 full (10 nhắc) — ô 3,4 lấp W1 (cụm cascade) |
| ColBERT | K|K|K|K|K|K|N|K|K|K|K|K|K|K|K | ch2#A6 full (20, TITLE) — ô 3,4,15 lấp W2; ô 8 PHASE 7 đối chiếu → K (~85ms/~450ms/0.352-0.385 MRR tại §3.6 — ngoài ±700 nhưng trong mục chủ); ô 11 PHASE 7 đối chiếu → K (storage bội token count of the corpus + quadratic maxsim scan + memory grows with collection §3.7 — đúng mức nguồn) |
| PLAID | N|K|K|K|K|K|N|K|K|K|K|K|K|K|N | ch2#A6 full — gộp cụm ColBERT — ô 3,4 lấp W2 (cùng chèn); ô 8 Phase 7 → K (sub-linear query time §3.7) |
| RankGPT | K|K|K|K|N|K|P|K|K|K|K|K|K|K|K | ch2#A7 full (3 nhắc) — ô 3,4,15 lấp W3; ô 8,9 PHASE 7 đối chiếu → K (§3.8 "Latency and energy… route around it" + cascade "the expensive listwise pass reranks only the survivors" — mức nguồn) |
| RankZephyr/RankLLaMA | K|K|K|K|N|K|N|K|K|K|K|K|K|K|K | ch2#A7 (2+2 nhắc) — gộp cụm Rank* — ô 3,4 lấp W3 (cùng cụm rung listwise); ô 8 Phase 7 → K (cùng đoạn costs §3.8) |
| TagRAG | K|N|K|N|K|N|N|N|N|K|N|N|N|N|N | chú giải [10] — ô 3 lấp W4 (cascade offline ingestion / online tag-trước) |
| ToR-RAG | N|N|N|N|N|N|N|N|N|N|N|N|N|N|N | mức chú giải [75] đã đủ sau đợt 8 W19 — không thêm |
| schema-matching | K|N|N|N|N|N|N|N|N|K|N|K|N|N|N | chú giải [79] — ô 12 lấp W5 (sweet spot structured stores disagree) |
| MiniMax-01 | K|K|N|N|N|N|N|N|K|K|K|N|N|K|N | chú giải [78] — ô 9 lấp W6 (listwise nguyên bộ 1 lượt thay vì chia window) |

## ch3A — Retrieval Units (Phase 5 · §4.1-§4.6 · body 10.984 từ)

| hệ | 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15 | nguồn chính |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Dense X/PROPS | K|K|K|K|K|K|N|K|K|K|K|K|K|K|K | ch3#A7 full (23, TITLE) — ô 3,4,9,15 lấp W1 [12] (2-pha propositional hoá + trace multi-hop + sổ 2 phía chi phí + golden tách multi-hop/chấm từng bước) |
| Document-level | K|K|K|K|K|K|N|K|K|K|K|K|K|K|N | ch3#A2 full — ô 3,4 lấp W2 [84] (offline không cắt index phẳng nhất / online khớp tài liệu nguyên + reading tier + trace lookup đích danh) |
| Late chunking | K|N|K|K|K|K|N|K|K|K|K|K|K|K|N | ch3#A3 full (27, TITLE) — ô 3,4 lấp W3 [74] (token-vector sinh ra đã mang ngữ cảnh toàn văn + online query thường + trace) |
| Contextual retrieval | K|N|K|K|K|K|N|K|K|K|K|K|K|K|N | ch3#A5 full (23 nhắc) — ô 3,4 lấp W4 [88] (ingestion-time 1 call/chunk / query thường + trace third-quarter results) |
| Context-augmented | K|N|K|K|K|K|N|K|K|K|K|K|K|K|N | ch3#A1 full (26, TITLE) — ô 4 lấp W5 [79, 90]; ô 3 PHASE 7 đối chiếu → K (§4.6 "The bill arrives first and once" = offline re-embed 1 lần 30-50% premium / "partially recovered at query time" = online — 2 phía tường minh đúng mức nguồn A1, không cần dán nhãn pha thêm) |
| BM25/hybrid §4.5 | | | | | | | | | | | | | | | | X — card ch2 Phase 3 owns |

## ch3B — Long units & Multimodal (Phase 6 · §4.7-§4.9 · body 10.984 → 7H-3 11.463 → Phase 5 11.954 → PHASE 6 GHI 13/12 = 12.346 từ)

| hệ | 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15 | nguồn chính |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| LongRAG | N|K|K|K|K|K|N|K|K|K|K|K|K|K|N | ch3#A6 full (37, TITLE) — PHASE 6 W1 ✓ (3/4 lấp: index-time 2 tầng dựng cùng lúc / query-time 2 tầng tuần tự + trace synthesis question; "chọn tầng theo độ phức query" + "3 tầng tài liệu nguyên/đoạn/tóm tắt" BỎ — A6 chỉ có 2 tầng) |
| MemoRAG | N|K|K|K|K|K|N|K|K|K|K|K|K|K|N | ch3#A6 full (29, TITLE) — PHASE 6 W2 ✓ (3/4 lấp: write-side ghi 1 lần cost settled at recording time / read-side chỉ search + trace đời record; mô tả outline/re-read cục bộ của worklist BỎ — A6 mô tả memory-as-records, không có cơ chế outline) |
| ColPali/ColQwen | K|K|K|K|K|K|N|K|K|K|K|K|K|K|K | ch3#A4 full (9+9, TITLE) — PHASE 6 W3 ✓ (3/4/15 lấp: index-time embedded once whole không detour qua text / query-time gặp representations trực tiếp + trace diagram question → nguyên trang làm bằng chứng + golden mixed-content pages đúng mức A4; "patch"/"maxsim" BỎ — A4 không có thuật ngữ) |
| Document GraphRAG | K|K|N|N|K|N|N|N|N|K|K|K|K|K|N | chú giải [74] — PHASE 6 W4 ✓ (12 sweet lấp: manufacturing = field logic rather than general language logic; "bom/spec" BỎ — chú giải không hỗ trợ) |
| HiVe-Mem | N|K|N|N|N|N|N|N|N|K|N|N|K|K|N | chú giải [76] — PHASE 6 W5 ✓ (2 lineage lấp: long-unit family's memory-centric branch — expansion thêm memory sources ngang / composition ghép evidence dọc) |
| ToG 2.0/STAR-RAG/bandit §4.9 | | | | | | | | | | | | | | | | X — cross-ref (ch0 Phase 1 owns brief) |

Ghi chú F ch3B (SAU PHASE 6): 5/5 mục worklist ch3b ghi xong (W1-W5); mọi ô F cũ đã lấp → K.
SkinMind/MemFolder giữ mức 7H-3 (Phase 6 không đụng — verify 1 lần cả hai). LongRAG/
MemoRAG ô 1 N giữ hợp lệ (A6 không ghi paper gốc + tác giả). Verify 10/10 đạt 13/12
(cards-r6-verify.mjs), bằng chứng chỉ-chèn: reconstruct(backup + 5 chèn) === DB; chống đè
7H-3 4/4 + Phase 5 probes 5/5 đúng 1 lần.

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

---

# PHASE 7 — RÀ CHÉO & CHỐT CHƯƠNG TRÌNH (13/12/2026 — cards-r7-*.mjs)

## 4 ô F hoãn đối chiếu → toàn bộ giải K (verify D1-D4 ĐẠT)
1. ColBERT ô8 Latency → **K**: ~85ms (late-interaction) vs ~450ms (cross-encoder),
   0.352/0.385 MRR tại §3.6 — ngoài cửa sổ ±700 nhưng trong mục chủ §3.6-§3.7; PLAID
   "sub-linear query time" §3.7. Nội dung ở vị trí tự nhiên nhất — không chuyển câu.
2. ColBERT ô11 Scaling → **K**: "multi-vector index runs larger than the bi-encoder's
   single-point store by the token count of the corpus" + "exact maxsim scan is
   quadratic" + "memory grows with collection and interaction history" (§3.7) — đúng
   mức nguồn cho phép, không số bottleneck riêng nào bị bỏ.
3. RankGPT ô8/9 Latency/Cost → **K**: §3.8 "Latency and energy: large-model reranking
   is heavy enough that real-time applications still route around it" [3] + cascade
   "the expensive listwise pass reranks only the survivors" [43, 71].
4. Context-augmented ô3 2-pha → **K**: §4.6 "The bill arrives first and once" (offline
   re-embed 30-50% premium, một lần) / "The premium is partially recovered at query
   time" (online) — 2 phía đã tường minh đúng mức A1 mô tả; dán nhãn Offline/Online
   thêm sẽ là trang trí vượt nguồn — bỏ, ghi rõ để verify sau không đòi.

## Vá lặp duy nhất — TriRAG ch2 §3.3 (E0/E0b)
Shingle 10-từ phát hiện chuỗi attribution "Hongzhi Zhang and Omair Shafiq's design
from the 2025 International Conference on Semantic Computing, with a journal extension
that October" NGUYÊN VĂN ở cả ch2 §3.3 (định danh) lẫn ch3 §4.2 (card chính) — vi phạm
nguyên tắc "nói sâu 1 chỗ, chỗ khác tham chiếu". Vá: ch2 nén về "a 2025 Semantic
Computing design Chapter 4 treats in full" (voice tham chiếu sẵn của sách); tác giả +
venue + extension GIỮ ở card chính ch3. ch2 11.331 → 11.321 từ (−10). Đúng 1 vá trong
toàn Phase 7 — band ±0 giữ nguyên tinh thần (vá lặp được phép theo plan).

## Kết quả verify chốt (cards-r7-verify.mjs): 115 PASS / 0 FAIL
- A khuôn chốt 8/8: refs 96 liên tục · 0 trích treo 4 chương (111/123/212/342 lượt) ·
  96 chú giải khớp · render sạch 7 section · 0 ký tự Việt/CJK body (preface chỉ chữ ký
  tác giả — proper noun) · heading 8+9+9+9 mục · số từ 7.184/6.357/11.321/12.346 ·
  preface sạch thương hiệu.
- B hồi cứu Phase 3: 11/11 đoạn paragraph-diff (cards-r4-phase3-diff.md) xác còn
  nguyên trong body ch2 — tư liệu r3 thất lạc được thay bằng chứng cứ hồi cứu trọn.
- C chống tụt: 78 probes mọi đợt (r1 11 · r2 10 · 7H-1 12 · r4 12 · r5/7H-3 14 ·
  r6 13 + đếm tên hệ) — 100% đúng 1 lần.
- E rà lặp: 0 shingle 10-từ lặp nội dung chéo chương (2 refrain cấu trúc sách hợp lệ:
  heading "The Rest of the Intervention Map" + "The chapter's own ledger" ch1×ch2;
  công thức mở chương "closes the ledger the way every chapter does…" ch2×ch3 — sách
  tự loan báo là công thức mỗi chương). STAR-RAG 28%/22% chỉ 1 lần (cụm nguyên) ·
  bandit ch2 §3.3 chỉ tham chiếu · mmRAG golden 1 lần · Talk2Doc/SkinMind/TriRAG ch3
  đúng 1 tên tham chiếu.
- Gap trước/sau (cards-r7-gapdiff.md): 73 cặp đối chiếu, 15 ô marker +→· phân loại
  15/15 — 7 artifact cửa sổ (nội dung xác còn cấp mục), 8 ô N hợp lệ (dương tính giả
  marker thô). KHÔNG hệ nào tụt nội dung thật.
