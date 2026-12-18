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

---

# CHƯƠNG 5 — SUMMARY TREES & KNOWLEDGE GRAPHS (Round 0 · Đợt 1 · 14/12/2026)

Body ch5 = **0 từ** (chưa viết) nên quy ước ô cho chương này khác Phase 0 hồi cứu:
- **F** = nguồn hỗ trợ → PHẢI có baseline ≥1 câu đúng mức ở đợt 2 (skeleton viết theo card),
  giãn chiều sâu đến đích worklist ở đợt 5–10.
- **N** = nguồn không hỗ trợ (0 bằng chứng trong 11 bài — body/refs/appendix) → KHÔNG bịa.
- **X** = card chính ở chương khác — ch5 chỉ tham chiếu ngắn, không lặp attribution.
- KHÔNG dùng K/P (chưa có body để "đã đủ"; ô 7 prompt: quét 11 bài = 0 fenced block, 0
  "system prompt"/"prompt template" — N cho TẤT CẢ hệ, khuôn quyết định #1 Phase 0 giữ
  nguyên; chiến lược prompting-thực-bằng-LLM (tóm tắt đệ quy, sinh đa độ phân giải) nằm
  ở ô 5, không nháng sang ô 7).

Nguyên liệu: 11 bài gốc (body 23.007 từ, 284 lượt trích / 80 nguồn duy nhất-từng-bài —
`c5-r0-dump.mjs` 14/12). Trích dẫn ghi theo số bài gốc: b1–b11[n] (đợt 3 map [97]+;
tái dùng sẵn: TagRAG [10] · STAR-RAG [6] · TruthfulRAG [13] · CommunityKG-RAG [5] ·
mKG-RAG [15] · FRAG [37] · SimGRAG [9] — đều khớp title giữa refs bài và References sách).

## ch5 — 11 HỆ CHÍNH (§5.1–§5.11)

| hệ (§ nhà) | 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15 | nguồn chính |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| RAPTOR (§5.2) | F|F|F|F|F|F*|N|N|F|F|F|F|F|N|N | b8 full (10 lượt) + forward ch0 §1.8 |
| HippoRAG 1 (§5.3) | F|F|F|F|F|F|N|F|F|F|F|F|F|F*|N | b2 full + b10[1,4] + b9[1] + b7[2] |
| HippoRAG 2 (§5.9) | F|F|F|F|F|F|N|N|F|F|F|F|F|F*|F* | b10 full (21 lượt) |
| GraphRAG (§5.4) | F|F|F|F|F|F*|N|N|F|F|F|F|F|N|N | b4 full — CARD CHÍNH (ch0 §1.5 giữ brief) |
| LightRAG (§5.5) | F|F|F|F|F|F*|N|N|F|F|F|F|F|N|N | b6 full (25 lượt) |
| LazyGraphRAG (§5.6) | F|F|F|F|F|F|N|F|F|F|F|F|F|N|N | b5 full (24 lượt) — NÂNG từ mức 1 (W10 Phase 1 bỏ vì 0 evidence; nay có bài gốc riêng) |
| SiReRAG (§5.7) | F|F|F|F|F|F|N|F|F|F|F|F|F|F|F | b11 full (25 lượt) — card đầy nhất chương (14 F) |
| GNN-subgraph (§5.8: KAPING/GNN-RAG/SubgraphRAG so sánh) | F|F|F|F|F|F|N|F|F|F|F|F|F|N|F* | b9 full (21 lượt) |
| MemGPT/Letta (§5.10) | F|F|F|F|F|N|N|N|F|F|F|F|F|N|N | b7 full — card chính đầu tiên của bộ 3 hệ memory |
| Mem0 (§5.10) | F|F|F|F|F|N|N|N|F|F|F|F|F|N|N | b7 (mô tả trong họ hierarchical — đúng mức nguồn) |
| Zep/Graphiti (§5.10) | F|F|F|F|F|N|N|N|N|F|F|F|F|N|N | b7 — 9 ô N vì b7 chỉ cho Zep đặc trưng temporal anchoring |

Đếm ô: 127 F (trong đó 8 F* = mô tả văn xuôi, không công thức/số) · 38 N · 0 X trong 11 hệ.
Suy ra band skeleton đợt 2: 127 ô baseline × ~30–45 từ + 12 mục kết nối + phụ hệ tầng đoạn
→ khớp band 5.500–6.500 từ của kế hoạch.

## ch5 — HỆ PHỤ TẦNG ĐOẠN (có nguồn trong body 11 bài — đủ mục nguồn hỗ trợ)

| hệ | bằng chứng | vị trí xử lý | mức |
|---|---|---|---|
| RAG-Fus | b11 × 9 nhắc (đối chứng non-tree) | §5.7 khối so sánh | 1 đoạn: fusion đa chiến lược · không giữ quan hệ · thắng query đơn giản · thua 23% factual trên query quan hệ |
| KAPING | b9 × 3 nhắc | §5.8 | 2–3 câu: triples+query chung không gian nhúng · chọn top-triples theo tương đồng · training-free · alignment gap |
| GNN-RAG | b9 × 3 nhắc | §5.8 | 2–3 câu: Mavromatis & Karypis 2024 · GNN huấn luyện chấm node bằng cặp QA · LLM rút path từ vùng điểm cao · phải huấn luyện lại khi KG đổi |
| SubgraphRAG | b9 × 3 nhắc | §5.8 | 2 câu: graph attention cân theo kết nối cấu trúc + tương đồng ngữ nghĩa |
| FRAG | b9 × 1 nhắc | §5.8 | 1 câu: hybrid GNN nhận diện → PPR tinh chỉnh, modular — TÁI DÙNG [37] |
| PPR / PageRank / Leiden / community detection / random walk(-s surfer) | khái niệm xuyên suốt (PPR 16 · PageRank 40 · community detection 9 · Leiden 5) | §5.3 · §5.4 · §5.8 · §5.9 | khái niệm trục — KHÔNG phải hệ, viết trong mạch cơ chế |

## ch5 — X CROSS-CHAPTER (card chính chương cũ — ch5 chỉ tham chiếu ngắn)

| hệ | quy tắc ch5 |
|---|---|
| TagRAG | §5.1/§5.5(đối chứng b5)/§5.2(đối chứng b8) 1–2 câu cơ chế đúng bối cảnh — tái dùng [10]; attribution giữ ch2 §3.6 |
| STAR-RAG | §5.1/§5.3/§5.6 tham chiếu cơ chế structure-aware — tái dùng [6]; **CHỐNG LẶP SỐ: b2[3] có 34% irrelevant-reduction + 28% multi-hop accuracy — 28% ĐÃ là số card chính ch2 §3.2 (28%/22%) → ch5 KHÔNG dùng 28%, tối đa 34% kèm trích riêng, hoặc chỉ voice tham chiếu "of the kind Chapter 3 treats in full"** |
| TruthfulRAG | §5.6 1 câu (tích hợp conflict resolution với LazyGraphRAG — b5[6]) — tái dùng [13] |
| CommunityKG-RAG | §5.2 1 câu (b8[3]) — tái dùng [5] |
| mKG-RAG | §5.2 1 câu hướng multimodal (b8[8]) — tái dùng [15] |
| HiVe-Mem | §5.3 khối future 1 câu (interleave mở rộng ngang/gộp dọc — b2[7]) — giữ chú giải sẵn của sách |
| SimGRAG | CHỈ nằm trong refs b9[3] (đã là [9] sách) — giữ trích thuần, KHÔNG name-drop mới (khuôn Talk2Doc #5 Phase 0) |

## ch5 — N 0 BẰNG CHỨNG (sửa giả định kế hoạch v1/v2 — kết quả rà đợt 1)

| tên | kết quả rà | quyết định |
|---|---|---|
| RAG-Star | **0 nhắc** trong toàn bộ 11 bài (body + refs + appendix, case-insensitive) | N hợp lệ — KHÔNG vào body. Kế hoạch v1/v2 ghi "3 pipeline SiReRAG" là giả định sai từ đếm mật độ; đối chứng non-tree thực tế của b11 là **RAG-Fus** (9 nhắc) |
| O1Replicant | 0 nhắc | N hợp lệ — như trên |
| KARP | 0 nhắc | N hợp lệ — như trên |
| "GRAG" | 0 nhắc thực; 15 lần trong đếm mật độ = **dương tính giả** (regex case-insensitive khớp substring "gRAG" của Ta**gRAG**) | Không tồn tại như hệ trong nguyên liệu — bỏ khỏi diện card; TagRAG xử lý như hàng X ở trên |
| 7H hệ (KG-Anchored · Talk2Doc · TriRAG · SkinMind · MemFolder · PseudoAct · InfraRSI) | 0 nhắc trong 11 bài | không đụng — card chính giữ chương nhà (ch1–ch3, PseudoAct ch6) |

## ch5 — CHÚ THÍCH Ô NẮNG (số liệu + vị trí bài — verify đợt 4/8 đối chiếu từng con)

- **RAPTOR**: GMM soft clustering threshold + tree depth + minimum cluster size [b8, §Mechanism];
  quá nông mất quan hệ bậc/ quá sâu tốn và dư [b8]; phụ thuộc chất lượng LLM nền [b8].
  NER/factual/latency: b8 không có số → ô 8/14/15 N đúng mức.
- **HippoRAG 1**: tripartite concepts/relations/instances [b2 §Architecture]; PPR random surfer
  + starting distribution cá nhân hoá [b2 §PPR]; đồ thị worst-case quadratic vs vector tuyến
  tính [b2 §Costs]; lưu trữ 2–3× vector [b2[14]]; **42%** giảm memory-induced degradation
  [b2[6]]; **35%** tốt hơn itinerary đa ràng buộc [b2[5]]; milliseconds-PPR vs GNN [b9[1]];
  tỷ tỷ node khó [b2[4]]; maintenance index [b7[2]]. Cẩn trọng 34%/28% STAR-RAG — xem X hàng.
- **HippoRAG 2**: kép PageRank + model understanding [b10 §Mechanism]; 2 điều kiện structural
  importance + semantic relevance [b10[4]]; sửa unintended degradation của KG-RAG trên factual
  [b10[1]]; đo lường bằng alignment giữa hiểu mô hình và importance metrics [b10 §Mechanism/§Advantages];
  overhead tăng theo kích thước KG [b10 §Trade-offs]; phụ thuộc chất lượng KG [b10[8]]; yếu temporal
  narratives [b10[3]]; novel/out-of-domain khó [b10[4]].
- **GraphRAG**: Microsoft + enterprise bottleneck [b4 Abstract]; extraction → Leiden (modularity)
  → community summaries → local/global [b4 §Multi-Stage]; multi-hop market-decline trace [b4
  §Performance]; dual grounding giảm hallucination [b4[5]]; cost non-linear/quadratic [b4[7]];
  simpler-partitioning + granularity + barrier debates [b4 §Controversies]; selective/incremental
  tối ưu [b4[7]]; không số latency/metric → ô 8/14/15 N đúng mức.
- **LightRAG**: local workhorse + global tối thiểu [b6 §Two-Tier]; hybrid cấu trúc+ngữ nghĩa [b6
  §Hybrid]; sweet spot 10.000–100.000 tài liệu [b6[4]]; <10K khác biệt nhỏ nhưng update linh hoạt
  [b6[2]]; >100K vẫn vượt GraphRAG full [b6[1]]; **80–90% chất lượng với 30–40% tài nguyên** [b6[2]];
  manufacturing/finance [b6[4,7]]; yếu cross-domain + long-range [b6[1,2]].
- **LazyGraphRAG**: defer đến query-time [b5[5]]; truyến nhẹ + few hops [b5[4]]; cache [b5[8]];
  relevance scoring = structural proximity + semantic similarity + historical patterns [b5[2]];
  early termination [b5[5]]; **giảm 60–70% chi phí, giữ 85–90% hiệu quả** [b5[3]]; hụt khi
  interconnected không cache [b5[7]]; time-sensitive cần cache ngắn [b5[6]]; dense graph ≈ pre-compute
  [b5[1]]; broad-context query hụt [b5[8]]; vs TagRAG/STAR-RAG/TruthfulRAG [b5 §Comparative].
- **SiReRAG**: summarization bottleneck; Zhang et al. 2023 mất **27%** trung bình / **45%** quan
  hệ phức tạp [b11[9]]; collapsing → semantic triples + parallel indexing [b11 §Architecture];
  3–5 resolution levels · lọc triple rỗng/thừa · 50–100 triple/chunk [b11 §Implementation];
  **RPI 0.81 vs 0.58** [b11[9]]; **Vague Accuracy 0.79 vs 0.61/0.68** [b11 §Vague]; Table 1:
  factual 0.83 / 2.4s / completeness 0.89 / RP 0.81 (baselines 0.62/1.8/0.65/0.58 · 0.68/2.1/0.71/0.62
  · 0.71/1.5/0.68/0.55) [b11 §Comparative]; giảm factual-level conflicts **34%** [b11[4,5]];
  cross-domain Table 2 historical 0.83 / financial 0.79 / scientific 0.85 / legal 0.78 (5.000/8.000/7.000
  tài liệu) [b11 §Cross-Domain]; multi-source **+41%** [b11 §Multi-Source]; indexing **2.5×** ·
  memory **3×** · query 2.4s vs 1.8s [b11 §Computational]; vs RAG-Fus **+23%** query quan hệ
  (thua query đơn giản) [b11 §Non-Tree]; collapsing đắt ở KG cực lớn [b11[6,10]]; golden: Historical
  Text KG 10.000 tài liệu + A100 40GB + 50K token [b11 §Comparative] — card 15/15 đầy nhất chương.
- **GNN-subgraph**: needle-in-haystack Wikidata 100M+ / BioKG [b9[4]]; message passing + node
  embeddings relational context [b9[3,6]]; KAPING alignment gap [b9[1]]; GNN-RAG retraining khi
  KG đổi [b9]; ngưỡng **1–5 triệu node** không tối ưu [b9[4]]; memory quadratic theo neighborhood
  [b9[7]]; milliseconds → PPR thực dụng hơn [b9[1]]; transparent boundaries audit được [b9[1]];
  FRAG + sampling + transfer/distillation [b9[4,7]].
- **MemGPT/Letta · Mem0 · Zep/Graphiti**: b7 xử lý 3 hệ gần chung họ hierarchical timestamped —
  card đúng mức nguồn, KHÔNG phóng tay chi tiết riêng không có: layers short/long/working [b7[3,7]];
  compression + selective retention [b7[4,8]]; consolidation thresholds + recall layers [b7[4,8]];
  timestamping → temporal tracking [b7[3]]; GPU memory tuyến tính + compute quadratic hệ sớm [b7[4,5]];
  editorial-workflow temporal precision [b7[3]; Letta sophisticated [b7[4]; Mem0 minimal overhead
  [b7[4]; Zep temporal knowledge anchoring [b7[3]]; single-user + predictable production [b7[3,4,8]];
  personalization cần cấu hình nhiều [b7[3,6]].

## ch5 — QUYẾT ĐỊNH CROSS-CHAPTER (chốt đợt 1, rà lại đợt 8/11)

1. GraphRAG card CHÍNH = ch5 §5.4 — ch0 §1.5 giữ brief "card sâu ch5" đã ghi (không đụng).
2. RAPTOR/HippoRAG/LazyGraphRAG forward-ref ch0 §1.8 → card chính ch5 (§5.2, §5.3/§5.9, §5.6).
3. STAR-RAG 28% KHÔNG lặp (ch2 §3.2 sở hữu); 34% của b2[3] được dùng tối đa 1 lần kèm trích.
4. Hệ X (TagRAG/TruthfulRAG/CommunityKG/mKG-RAG/HiVe-Mem/SimGRAG): tham chiếu ngắn, giữ số cũ.
5. RAG-Star/O1Replicant/KARP/"GRAG" = N 0 bằng chứng — ai nhắc đến đều vi phạm nguyên tắc TB.
6. Nguồn mới dồn [97]+ MỘT lần đợt 3 (ước 45–60 nguồn sau gộp trùng — cao hơn ước 25–35 của
   kế hoạch vì 11 bài có 80 nguồn duy nhất-từng-bài; đợt 3 sẽ xác bằng khớp title/DOI).

# CHƯƠNG 6 — SELF-REFLECTION & RETRIEVAL ERROR CORRECTION (Round 0 · Đợt 1 · 17/12/2026)

Body ch6 = **0 từ** (chưa viết) — quy ước ô như ch5:
- **F** = nguồn hỗ trợ → PHẢI có baseline ≥1 câu đúng mức ở đợt 2 (skeleton viết theo card),
  giãn chiều sâu đến đích worklist ở đợt 5–10.
- **N** = nguồn không hỗ trợ (0 bằng chứng trong 9 bài — body/refs/appendix) → KHÔNG bịa.
- **X** = card chính ở chương khác — ch6 chỉ tham chiếu ngắn/trích thuần, không lặp attribution.
- KHÔNG dùng K/P (chưa có body). **Khác ch5: ch6 CÓ 2 ô có artifact thật** — b5 ô 6 công thức
  confidence (fenced block trong bài gốc) và b7 ô 7 prompt verbalized ("How confident are
  you in this answer? (0-100%)") — 2 ô này F bằng chứng trực tiếp, không phải F* văn xuôi.

Nguyên liệu: 9 bài gốc (body 23.221 từ, 436 lượt trích / 69 nguồn duy nhất-từng-bài —
`c6-r0-dump.mjs` 17/12). Trích dẫn ghi theo số bài gốc: b1–b9[n]. **BẢNG TÁI DÙNG
[1]–[108] (đối chiếu title/DOI với References sách — dump c6-r0-bookrefs-dump.mjs):**

| nguồn | số sách | nguồn | số sách | nguồn | số sách |
|---|---|---|---|---|---|
| ICEI Survey KG-RAG (b1[8] b5[12] b6[10]) | [1] | Simple Is Effective/KAPING (b7[4]) | [3] | StructuGraphRAG (b2[3]) | [4] |
| CommunityKG-RAG (b3[6] b5[10]) | [5] | STAR-RAG (b5[3] b6[4]) | [6] | enterprise KG-RAG (b2[2] b5[5] b6[7] b8[1] b9[3]) | [8] |
| Stepwise Contrastive (b5[2]) | [11] | Think-on-Graph 2.0 (b2[4] b7[3] b8[3] b9[1]) | [12] | TruthfulRAG (b3[1] b5[1] b6[5,6]) | [13] |
| mKG-RAG (b3[2] b5[4] b7[1]) | [15] | Domain-Specific ICMLA (b4[2]) | [17] | mmRAG (b2[8] b3[5] b5[6] b9[2]) | [18] |
| Read Less Solve More (b1[11] b2[9] b9[4]) | [21] | Historical Text KG-RAG (b1[9]) | [42] | PseudoAct (b1[4]) | [49] |
| ToR-RAG (b6[1]) | [75] | MemFolder (chỉ refs b2[14] — body 0 trích) | [77] | MIRIX-2.0 (chỉ refs — body 0 trích) | [94] |
| Parsed Plausible Wrong (chỉ refs b4[5] — 0 trích) | [99] | TRIO (b7[2]) | [14] | Temporal-Causal (b2[5] b3[8] b9[13]) | [28] |
| FRAG (b2[7] b4[1] b6[3] b8[2] b9[5]) | [37] | ICECET Enhancing (b2[1] b8[4] b9[8]) | [38] | KA-RAG (b5[7]) | [40] |
| KG-Anchored (b9[11]) | [41] | FMEA KG-RAG (b3[7] b5[13]) | [64] | SkinMind (b3[3] b7[5]) | [65] |
| Hybrid Retrieval Gov EN/MR (b9[6]) | [82] | TCM self-reflective (b2[13] refs · b9[7] body) | [85] | CobbleAI (chỉ refs b1[10] — 0 trích) | [22] |
| Document GraphRAG (chỉ refs b5[11] — 0 trích) | [74] |

**NGUỒN MỚI — 17 mục (đợt 3 đánh [109]+ MỘT lần theo thứ tự first-appearance; ước số dưới
chỉ để đếm, KHÔNG phải số chốt):** b1[1] Value of Thinking (zero-or-T) · b1[2]
Uncertainty-Guided CVIDL · b1[3] When Expert Disagreement (prestige) · b1[5] Agentic LLM
Survey · b1[7] Experience-Handoff RL · b1[14] G-CAST · b2[6]=b5[8]=b8[5]=b9[10] Bridging
Legal (4 bài chung 1 số) · b3[4] WebArena-Pro · b3[10] Auditable Financial KG · b5[9]
Telecom KG-RAG ICC · b6[9] police equipment design · b7[6] Test-Time Scaling
Diffusion · b7[7] Fisher Geometry · b7[8] Scaling Laws Behavioral · b7[9] What Must a
Model Tell a Planner · b7[10] Do Multimodal Models Decide · b9[14] FINCOSMOS.
**TRIO = [14] TÁI DÙNG** (b7[2] — verify đợt 1 bắt kịp nguồn đã có từ chương trước;
rà tay đầu đợt 1 tưởng MỚI).

## ch6 — 9 HỆ CHÍNH (§6.1–§6.9)

| hệ (§ nhà) | 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15 | nguồn chính |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Reflection Tokens (§6.1) | F|F|F|F|N|F*|N|F|F|F|F|F|F|F|F | b1 full (10 nguồn body) — trục lớn nhất 3.999 |
| CRAG (§6.2) | F|F|F|F|N|F|N|F|F|F|F|F|F|F|N | b5 full (9 nguồn) — ô 6 CÓ công thức fenced |
| Error-Mitigation Framework (§6.3) | F|F|F|F|N|F*|N|F|F|F|F|F|F|F|N | b2 full (9 nguồn) + b9 bổ sung ownership §6.4 |
| Optimal Sequence (§6.4) | F|F|F|F|N|F*|N|N|F|F|N|F|F|F|F | b9 full (11 nguồn) — cặp taxonomy với §6.3 |
| Speculative RAG (§6.5) | F|F|F|F|N|F*|N|N|F|F|F|F|F|N|N | b6 full (6 nguồn) |
| Confidence Calibration + Abstention (§6.6) | F|F|F|F|N|F|F|N|N|F|F|F|F|F|N | b7 full (9 nguồn) — ô 7 CÓ prompt verbatim |
| Rerank-for-Hallucination (§6.7) | F|F|F|F|N|F*|N|F|F|F|F|F|F|F|N | b8 full (5 nguồn) — góc "quality assessment"; card chính rerank giữ ch2 |
| RAFT (§6.8) | F|F|F|F|F|N|N|N|F|F|F|F|F|N|N | b4 full (2 nguồn: [37]+[17]) |
| TruthfulRAG (§6.9) | F|F|F|F|F|F*|N|F|F|F|F|F|F|F|F | b3 full (8 nguồn) — card đầy nhất chương (14 F); paper = [13] |

Đếm ô: **105 F** (5 F* = mô tả văn xuôi không công thức/số: b1 ô 6 entropy metrics ·
b2/b9 ô 6 confidence thresholds · b6 ô 6 filtering · b8 ô 6 score-combining) · **30 N** ·
0 X trong 9 hệ (b8 gần X nhưng giữ card riêng theo góc — quy tắc chốt mục cross-chapter).
Suy ra band skeleton đợt 2: 105 ô baseline × ~30–45 từ + 10 mục kết nối + phụ hệ tầng
đoạn ≈ 5.100–5.800 (khớp band kế hoạch 5.500–6.500; floor skeleton như khuôn ch5 5.290).

## ch6 — HỆ PHỤ TẦNG ĐOẠN / PAPER CÓ TÊN (đủ mục nguồn hỗ trợ — không bịa)

| hệ/paper | bằng chứng | vị trí xử lý | mức |
|---|---|---|---|
| zero-or-T thinking | b1 ×2 (paradigm) | §6.1 khối mở | 1 đoạn: single decision point think-or-answer, eliminates unnecessary steps, khác adaptive-reasoning-shortening [b1[1] MỚI] |
| Experience-handoff RL | b1 ×2 | §6.1 khối training | 2–3 câu: distill trial experiences → reusable strategies, giảm chi phí huấn luyện reflection [b1[7] MỚI] |
| Sparse reading | b1 ×2 (trích [21] tái dùng) | §6.1 khối efficiency | 2 câu: extract relevant-only; **60% token savings khi ghép reflection** [21] |
| Governed continual self-training | b1 ×1 trích [MỚI b1[14]] | §6.1 khối future | 1–2 câu: update reflection mechanism theo thời gian, nhất quán KB |
| TRIO | b7 ×1 (tên trong body) | §6.6 khối controversies | 2–3 câu: task refinement + individual optimization; tranh retrieval-quality vs generation-focus [b7[2]→[14] tái dùng] |
| Tian et al. verbalized confidence | b7 (tên trong body) | §6.6 khối quantification | 2 câu + prompt verbatim "How confident are you in this answer? (0-100%)"; overconfidence; few-shot calibration [b7[5]→[65]] |
| Kadavath first-token entropy | b7 (tên trong body) | §6.6 khối quantification | 2 câu: entropy token đầu sau retrieved passage tương quan đúng/sai [b7[6] MỚI theo refs bài gốc] |
| Farquhar semantic entropy | b7 (tên trong body) | §6.6 khối quantification | 2 câu: uncertainty qua nhiều continuation thay vì next-token [b7[10] MỚI theo refs] |
| mKG multimodal KG (VQA) | b7 §advances | §6.6 khối controversies | 2 câu: reliability hứa hẹn + tranh cãi overhead-vs-accuracy [b7[1]→[15]] |
| RRF trong rerank-hybrid | b8 §mechanisms | §6.7 khối mechanisms | 2 câu vai trò + trích [37]; CÔNG THỨC RRF giữ ch2 — KHÔNG lặp lại |
| KG-enhanced reranking | b8 (cơ chế) | §6.7 khối mechanisms | 2–3 câu: map entity → KG check; ví dụ "Paris is the capital of Germany" [b8[4]→[38]] |
| LLM-based reranking | b8 | §6.7 khối mechanisms | 2 câu: model riêng đánh giá coherence; rủi ro bias riêng [b8[2]→[37]] |
| Cross-verification | b8 | §6.7 khối mechanisms | 2 câu: nhiều nguồn độc lập → credibility cao hơn [b8[1]→[8]] |
| T5-large evaluator | b5 (component) | §6.2 | nằm trong trace CRAG — không hệ riêng |
| Majority voting / arbitrary prioritization | b3 (anti-pattern) | §6.9 khối mở | 1–2 câu: chiến lược tầm thường hiện trạng [b3[2,4]→[15]+MỚI] |
| Modular RAG adaptive frameworks | b9 §emerging | §6.4 khối emerging | 2 câu: chọn can thiệp theo real-time metrics [b9[3,5]→[8]+[37]] |
| SkinMind | b3 ×1 TÊN + b7 ×1 (graph probing) | §6.9 khối mở · §6.6 khối future | 1–2 câu/điểm đúng nội dung nguồn [65]; card chính ch2 §3.4 — probing loop forward ch7 Routers (kế hoạch 7H) |

## ch6 — X CROSS-CHAPTER (card chính chương khác — ch6 tham chiếu ngắn/trích thuần)

| hệ | quy tắc ch6 |
|---|---|
| Rerank/hybrid (RRF công thức, RankGPT/RankZephyr) | card chính ch2 §3.x — §6.7 CHỈ góc "đánh giá chất lượng nguồn + giảm ảo giác"; RRF 2 câu vai trò trích [37]; KHÔNG chép bảng/công thức ch2; RankGPT họ 0 bằng chứng trong b8 → không nhắc |
| HyDE / hypothetical document | card chính ch1 — §6.7 mở đầu nối "the hypothetical-document strategy of Chapter 2" KHÔNG diễn lại cơ chế; b8[1]→[8] chỉ dùng cho mảng "generated documents carry the model's own hallucinations" |
| STAR-RAG | trích thuần [6] (b5[3] b6[4]); **28%/22% thuộc ch2 §3.2 — ch6 KHÔNG dùng 28% cho STAR-RAG**; cẩn trọng CRAG "28% hallucination reduction" [18] là claim KHÁC — luôn kèm ngữ cảnh "hallucination rates", cấm bare "28%" |
| PseudoAct | trích thuần [49] cho long-horizon efficiency (b1[4]); 0 name trong nguyên liệu — KHÔNG name-drop; card chính ch7 Routers khi biên tập (7H plan 3.6) |
| ToR-RAG | trích thuần [75] cho parallel processing (b6[1]); 0 name — card chính ch7 |
| mmRAG / StructuGraphRAG / KA-RAG / CobbleAI / Document GraphRAG / MIRIX / From-RAG-to-Memory | trích thuần đúng số tái dùng ([18] [4] [40] [22] [74] [94] [87]); 0 name trong body 9 bài — KHÔNG name-drop (khuôn Talk2Doc Phase 0) |
| GNN-subgraph / KAPING (ch5 §5.8) | KHÔNG đụng — b7[4]→[3] chỉ trích thuần cho normalized scoring |
| GraphRAG family / SiReRAG / memory hierarchy (ch5) | KHÔNG đụng — 0 nhắc trong 9 bài (trừ khái niệm "knowledge graph" 49 lần là khái niệm trục, không phải hệ) |

## ch6 — N 0 BẰNG CHỨNG (sửa giả định kế hoạch — kết quả rà đợt 1)

| tên | kết quả rà | quyết định |
|---|---|---|
| Self-RAG | **0 nhắc** (body+refs, case-insensitive, kể cả "SelfRAG") | N hợp lệ — KHÔNG vào body. Kế hoạch liệt kê "Self-RAG" làm ứng viên hệ phụ là giả định sai từ mô tả chương (checklist nhắc "Reflection Tokens của Self-RAG" — b1 viết thuần "reflection tokens", không gán thương hiệu hệ) |
| CoVe / Chain-of-Verification | 0 nhắc ("CoVe=16" trong đếm thô = **dương tính giả** substring "coverage" — tiền lệ "GRAG"⊂TagRAG ch5) | N hợp lệ — KHÔNG vào body |
| FLARE | 0 nhắc (cả "lookahead/active retrieval" biến thể) | N hợp lệ — hệ Reflection của FLARE chưa thuộc phạm vi nguyên liệu |
| DRAGIN | 0 nhắc | N hợp lệ |
| Search-o1 | 0 nhắc | N hợp lệ — pause-reason-search-resume thuộc chương khác |
| GPTCache / semantic cache | 0 nhắc (bài a2 GPTCache theo angle ch7 — không rơi vào ch6) | N hợp lệ |
| Adaptive-RAG / Self-Route | 0 nhắc | N hợp lệ — routing thuộc ch7 |
| Speculative decoding (kỹ thuật) | 0 nhắc (b6 viết "Speculative RAG" là kiến trúc RAG, KHÔNG phải speculative decoding) | N hợp lệ — không lẫn kỹ thuật |
| MemFolder / Inner Monologue / Agent-R^2 / Foundation-Models-2023 / Mobile AI Factory / ITEBIS / DietQA(trừ b9 refs)… | 0 trích body (chỉ refs treo) | không đụng; cấm trích treo khi ghi body |
| 7H hệ còn lại (Talk2Doc/TriRAG/InfraRSI/KG-Anchored-name) | 0 nhắc trừ KG-Anchored trích thuần [41] (b9[11]) | card chính giữ chương nhà |

## ch6 — CHÚ THÍCH Ô NẮNG (số liệu + vị trí bài — verify đợt 4/8 đối chiếu từng con)

- **Reflection Tokens (b1)**: zero-or-T single decision point [b1[1]]; token-level entropy +
  semantic confidence [b1[2]]; không phân biệt correction vs abandonment [b1[3]]; prestige
  bias bỏ đáp án đúng [b1[3]]; think-out-loud phá mục tiêu [b1[3]]; two-pass audit [b1[3]];
  standardized protocols [b1[5]]; **60% token savings với sparse reading** [b1[11]→[21]];
  long-horizon [b1[4]→[49]]; multi-objective training [b1[2]]; curriculum + distillation
  [b1[7]]; continuous learning [b1[14]]; KG middle ground [b1[8]→[1], b1[9]→[42]];
  high-stakes medical/legal/financial [b1[5][8]]; hybrid path [b1[1,8]].
- **CRAG (b5)**: 4 components + T5-large evaluator [b5 §Arch]; **công thức Final Confidence
  = w₁×Semantic Relevance + w₂×Factual Consistency + w₃×Completeness + w₄×Recency (Σw=1)**
  [b5[2]→[11]]; ngưỡng medical 0.85 / general 0.7 [b5[2]]; NER + Expansion/Restructuring/
  Specialization/Temporal Anchoring [b5[3]→[6]][b5[9]→MỚI]; melanoma 2019 vs 2023 FDA
  (+40% survival) [b5[7]→[40]]; 5G→3GPP ví dụ [b5[9]]; **+34% factual · −28% hallucination ·
  +41% faster complex · +56% time-sensitive** [b5[6]→[18]]; chi phí **2.3× time · 1.8×
  memory · 3.2× API calls** [b5[6]]; accuracy theo loại 85–95/70–85/50–75 + medical 92/76 ·
  legal 88/65 · technical 85 [b5[9]]; ngưỡng 0.9+ → 78% rewrites thừa · 0.7–0.8 cân · 0.6−
  lọt [b5[2]]; conflict hierarchy regulatory>peer-review>consensus [b5[1]→[13]].
- **Error-Mitigation Framework (b2)**: 3 lỗi [b2[2]→[8]]; grader +5–10% · rewriting +20–30%
  · web +200–500% processing [b2[9]→[21]][b2[3]→[4]]; memory +1–2/+10–15/+30–50% [b2[9][3]];
  web 3–5× response [b2[9]]; rewriting +15–25% accuracy [b2[4]→[12]]; grader sót 30%
  misaligned [b2[7]→[37]]; KB structure hỏng tới 40% [b2[7]]; web giải 70–85% · rewriting
  10–15% KB-absence [b2[6]→MỚI Bridging]; adaptive thresholds +20–30% [b2[8]→[18]];
  **trình tự: grader-first 40–60% · rewrite-first 25–35% · web-first 50–70%** [b2[9][4][6]];
  10.000 query/ngày → 2–4 GPU-hours [b2[9]]; KG phân deficiency/absence 80–90% vs 60–70%
  vector [b2[3]]; granularity vừa [b2[3]]; parallel −20–40% response [b2[7]]; adaptive
  systems +30–50% [b2[5]→[28]]; temporal KG healthcare/finance/law [b2[5]].
- **Optimal Sequence (b9)**: 3 failure types [b9[1,2]→[12],[18]]; grader early-rejection giảm
  downstream **40–60%** [b9[7]→[85]] (KHÁC b2[9] 40–60% sequence — mỗi mục 1 lần, cấm lặp
  chuỗi); rewriting giảm lỗi **35–50%** cross-lingual [b9[6]→[82]]; web **2–3×** đắt hơn
  [b9[4]→[21]]; grader chi phí vận hành **30–50% thấp hơn** [b9[2]→[18]]; rewriting
  **25–40% tiết kiệm** vs multi-round [b9[2,10]→[18],MỚI Bridging]; web đáng tiền khi gap
  **>20–30%** queries [b9[11]→[41]]; ML dự đoán trình tự **+15–20%** [b9[3,13]→[8],[28]];
  domains: healthcare-grader · legal-rewriting [b9[7,10]] · power systems + TCM stringent
  [b9[7,11]→[85],[41]] · finance open-world-web [b9[14]→MỚI FINCOSMOS].
- **Speculative RAG (b6)**: small-draft/large-verify [b6[9]→MỚI police]; parallel retrieval
  [b6[1]→[75]]; **order of magnitude** cost reduction [b6[9]]; filtering uncertain parts
  [b6[9]]; KG structured evidence giảm overhead sửa ảo giác [b6[3]→[37]]; iterative vs
  linear error-propagation [b6[1]]; convergence metrics [b6[1]]; KG topology dự đoán weakly
  relevant [b6[4]→[6]]; overhead negates simpler queries [b6[10]→[1]]; structure-aware
  single-step alternative [b6[4]]; enterprise [b6[7]→[8]].
- **Confidence Calibration (b7)**: 2 failure modes hallucination/omission [b7[2]→[14] TÁI DÙNG];
  **prompt verbatim "How confident are you in this answer? (0-100%)"** + overconfidence +
  few-shot [b7[5]→[65]]; Kadavath first-token entropy [b7[6]→MỚI]; Farquhar semantic
  entropy [b7[10]→MỚI]; normalized scoring [b7[4]→[3]][b7[10]]; medical threshold cao /
  creative thấp + dynamic [b7[10]]; robotics decision interfaces [b7[9]→MỚI];
  representation-invariant multimodal yếu [b7[10]]; redistribution omissions↔hallucinations
  [b7[2,4]→MỚI,[3]]; medical 90% ví dụ [b7 §Abstain]; KG confidence perturbation chống
  structure deformation [b7[7]→MỚI Fisher]; multi-hop relation probing agentic [b7[5]];
  TRIO debate [b7[2]→[14]]; mKG VQA overhead debate [b7[1]→[15]]; instantaneous vs Fisher
  geometry [b7[6,7]]; decomposition vs distribution [b7[4,10][6]]; graph probing
  dermatology [b7[5]→[65]]; frequency-aware remasking [b7[6]]; scaling laws behavioral
  [b7[8]→MỚI]; confidence interfaces autonomous [b7[9]].
- **Rerank-for-Hallucination (b8)**: hypothetical docs mang hallucination của model [b8[1]→[8]];
  hybrid vector+keyword+KG [b8[2]→[37]]; đa chiều recency/authority/consistency/relevance
  [b8[3]→[12]]; "Paris is the capital of Germany" [b8[4]→[38]]; RRF vai trò [b8[2]→[37]];
  LLM-rerank bias riêng [b8[2]]; cross-verification [b8[1]→[8]]; **quadratic or worse**
  growth [b8[2]]; pre- vs post-generation debate [b8[2]]; selective/approximate reranking
  [b8[2]]; dynamic adaptive [b8[3]]; legal precedents/healthcare guidelines [b8[5]→MỚI
  Bridging][b8[4]]; learning-to-rank [b8[3]]; combine fact-checking + confidence scoring
  [b8[1]]; synthetic metadata [b8[1]].
- **RAFT (b4)**: **40% drop khi mất key documents** [b4[1]→[37]]; ideal-scenario training
  vulnerability [b4[2]→[17]]; format (query, oracle+distractor, reasoning chain) [b4[1]];
  distractor overlapping vocabulary [b4[1]]; mechanisms: filtering/pathways/redundancy/
  attention/implicit-relationships/fact-checking [b4[1]]; over-cautious [b4[1]]; domain
  nuance medical/legal [b4[2]]; ratio **30/70** [b4[1]]; labeling cost [b4[1]]; adaptive
  ratio + self-supervised distractors [b4[1]]; combine multi-hop + KG [b4[1,2]].
- **TruthfulRAG (b3)**: conflicts cross-modality [b3[2,5]→[15],[18]]; majority voting/
  arbitrary priority anti-pattern [b3[2,4]→[15]+MỚI WebArena]; SkinMind [b3[3,10]→[65]+MỚI
  Auditable]; graph traversal + constraint checking [b3[1]→[13]]; **3 tiêu chí source
  credibility / temporal consistency / contextual relevance** [b3[1,8]→[13],[28]]; feedback
  loop [b3[1]]; unified KG [b3[1,5]]; temporal financial [b3[8,10]→[28]+MỚI]; dermatology
  asymmetrical [b3[3]]; explainability [b3[1,5]]; knowledge discovery [b3[1,6]→[13],[5]];
  modal alignment [b3[2,5]]; computational overhead [b3[4,5]→MỚI,[18]]; benchmarks thiếu
  [b3[5]→[18]]; bias propagation [b3[4]→MỚI WebArena]; domain adaptability [b3[1,10]];
  hybrid resolution [b3[1,3]]; human-AI collaboration [b3[3]→[65]].

## ch6 — QUYẾT ĐỊNH CROSS-CHAPTER (chốt đợt 1, rà lại đợt 4/8/11)

1. Rerank/hybrid card chính ch2 — §6.7 card riêng THEO GÓC "quality assessment layer giảm
   ảo giác"; KHÔNG công thức RRF, KHÔNG bảng so sánh reranker ch2; RankGPT họ 0 bằng chứng.
2. HyDE card chính ch1 — §6.7 nối "hypothetical-document strategy of Chapter 2" không
   diễn lại cơ chế sinh tài liệu giả.
3. RAFT card chính ch6 §6.8 (lần đầu vào sách — tầng 3 checklist); TruthfulRAG card chính
   ch6 §6.9 (ch5 §5.6 giữ nguyên 1 câu tích hợp cũ — ch6 viết cơ chế đầy đủ, không lặp
   câu ch5); Confidence Calibration card chính ch6 §6.6 (ch0 brief không đụng).
4. SkinMind [65] card chính ch2 §3.4 — ch6 trích đúng nội dung nguồn (dermatology example
   · graph probing), tối đa 1–2 câu/điểm; probing-loop cross-ref để ch7 Routers (7H 3.4).
5. PseudoAct [49] card chính ch7 Routers — b1[4] trích thuần; 0 name-drop.
6. STAR-RAG 28%/22% ch2 sở hữu — ch6 không dùng; CRAG "−28% hallucination" [18] là claim
   khác nguồn — LUÔN kèm "hallucination rates", cấm bare "28%" (chống lẫn số).
7. **40–60% kép**: b2[9] (grader-first sequence saving, §6.3) và b9[7] (early-rejection
   downstream, §6.4) — 2 claim khác nguồn, mỗi mục đúng 1 lần; cấm chuỗi "reduce … by
   40–60%" xuất hiện 2 lần nguyên văn (đợt 11 shingle nội chương bắt).
8. Ownership cặp taxonomy (kế hoạch mục 2.5): bản đồ 3 lỗi + cơ chế/cost theo LỚP → §6.3
   (b2 nuôi); trình tự tối ưu + cost theo THỨ TỰ + domain + emerging → §6.4 (b9 nuôi);
   mảng trùng trỏ chéo §6.3↔§6.4, KHÔNG diễn lại. Ghi cột "sở hữu" trong worklist.
9. Nguồn mới 17 mục dồn [109]+ MỘT lần đợt 3 (khớp title/DOI; Bridging Legal 4 bài chung
   1 số; TruthfulRAG 2 phiên bản DOI → 1 số [13]; TRIO [14] tái dùng — verify đợt 1 bắt). MIRIX [94]/Parsed [99]/CobbleAI [22]/
   Document GraphRAG [74] đã có số nhưng 0 trích body — KHÔNG trích (cấm trích treo).
10. N-cấm name-drop (0 name trong nguyên liệu): PseudoAct · ToR-RAG · mmRAG ·
    StructuGraphRAG · KA-RAG · MIRIX · MemFolder · CobbleAI · Document GraphRAG ·
    Self-RAG · CoVe · FLARE · DRAGIN · Search-o1 · GPTCache · Adaptive-RAG · Self-Route ·
    Inner Monologue · HiVe-Mem · HybridRAG · GNN-RAG/KAPING/SubgraphRAG. Ai nhắc đến đều
    vi phạm nguyên tắc TB (khuôn Talk2Doc #5 Phase 0).

---

# CHƯƠNG 7 — ROUTERS, ACTIVE RETRIEVAL & AGENTIC RAG (Round 0 · Đợt 1 · 18/12/2026)

Body ch7 = **0 từ** (chưa viết) — quy ước ô như ch5/ch6:
- **F** = nguồn hỗ trợ → PHẢI có baseline ≥1 câu đúng mức ở đợt 2 (skeleton viết theo card),
  giãn chiều sâu đến đích worklist ở đợt 5–10. **F\*** = mô tả văn xuôi (không công thức/số).
- **N** = nguồn không hỗ trợ (0 bằng chứng trong 12 bài — body/refs/appendix) → KHÔNG bịa.
- **X** = card chính ở chương khác — ch7 chỉ tham chiếu ngắn/trích thuần.
- KHÔNG dùng K/P (chưa có body). **Khác ch6: ch7 có 1 ô artifact thật** — Semantic-Caching ô 6
  có công thức cosine nguyên văn trong b12 (dạng plain, không fenced): `similarity = (A · B) /
  (||A|| × ||B||)` — F bằng chứng trực tiếp. Quy tắc Phase 0 ô 7 (prompt nguyên văn): quét 12
  bài = 0 fenced block, 0 "system prompt"/"prompt template" → ô 7 N cho TẤT CẢ hệ.

Nguyên liệu: 12 bài gốc (core **24.364** / toàn bộ **31.520** — dump `c7-r0-dump.mjs` 18/12,
tự đối chiếu ±0 từng bài; trích body 370 lượt / 85 duy nhất-từng-bài; duy nhất toàn bài theo
thước kế hoạch **108** ±0). Trích dẫn ghi theo số bài gốc: b1–b12[n]. Sách đã dùng hết
[1]–[125]; nguồn mới [126]+ chốt đợt 3 MỘT lần (ước 15–25 sau gộp — rà đợt 1 đếm ~21 ứng viên
MỚI, bảng ở mục X dưới). Tái dùng dự kiến (khớp title/DOI với `c7-r0-refs.txt`, đợt 3 xác):
b1[1]→[21] · b1[2]→[12] · b1[3]=b5[9]=b9[3]→[24] · b1[5]=b8[7]→[16] · b2[1]→[14] TRIO ·
b2[2]=b3[4]=b4[1]→[37] FRAG · b2[3]=b6[8]→[18] mmRAG · b2[4]=b10[5]=b11[3]→[8] · b2[5]=b11[9]
→[44] IoT · b2[6]→[3] · b2[9]=b6[4]=b10[1]=b11[10]→[5] · b2[10]=b3[10]→[22] · b2[11]→[97] ·
b2[12]=b4[10]→[65] · b2[14]→[29] · b3[5]→[5] · b3[6,7]→[42] · b4[2,3]→[3] · b4[4]→[12] ·
b4[5]→[15] · b4[6]→[28] · b4[7]→[61] Talk2Doc · b4[8]→[14] · b5[1]→[83] Topology Hub ·
b5[2]→[23] MemOnce · b5[3]→[20] · b5[4]→[121] · b5[5]→[39] ReCAP · b5[6]→[95] · b5[10]→[3] ·
b6[1]→[4] StructuGraphRAG · b6[2]=b11[1]=b12[7]→[6] STAR-RAG · b6[3]→[75] ToR-RAG · b6[5]→[15] ·
b6[6]→[13] TruthfulRAG · b6[7]→[28] · b6[9]→[40] KA-RAG · b6[10]=b11[8]→[115] Telecom ·
b7[1]→[12] · b7[2,3]→[3] · b7[4]=b12[9]→[15] · b7[5]→[13] · b7[6]→[5] · b7[7]→[28] ·
b8[7]→[16] · b10[1]→[5] · b10[2]→[1] ICEI · b10[3]→[15] · b10[8]=b12[2,3]→[23] ·
b11[2]→[81] bandit · b11[6]→[9] SimGRAG · b11[7]→[108] Best Practices · b4[9] SG2 MỚI ·
MegaRAG→[84] tái dùng (ch4 refs, 0 body cũ).

## ch7 — 11 HỆ CHÍNH (§7.1–§7.11) — bảng tóm tắt 15 ô (chi tiết trích nguyên văn ở 11 card dưới)

| hệ (§ nhà) | 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15 | nguồn chính |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Question-Complexity-Router (§7.1) | F|F|N|F|N|F*|N|F|F|F|F|F|F|F|F | b2 full (13 nguồn body) |
| Self-Route (§7.2) | F|F|N|F|N|F|N|F|F|F|F|F|F|F|N | b5 full (6 nguồn body) |
| StructRAG (§7.3) | F|F|F|F|F|F|N|F|F|F|F|F|F|F|F | b6 full (10 nguồn body) — đầy nhất chương 14 F |
| FLARE (§7.4) | F|F|N|F|N|F|N|F|F|F|F|F|F|F|F | b3 full (3 nguồn body) — CARD CHÍNH; token-level confidence + so sánh sâu → §7.5 |
| DRAGIN (§7.5) | F|F|N|F|N|F|N|F|F|F|F|F|F|F|F | b7 full (7 nguồn body) — card chính + MỌI mảng so sánh DRAGIN vs FLARE + FLARE token-level |
| Search-o1 (§7.6) | F|F|N|F|N|F*|N|F|F|F|F|F|F|F|F | b8 full (8 nguồn body) |
| Adaptive-Retrieval-Depth (§7.7) | F|F|N|F|N|F|N|F|F|F|F|F|F|F|F | b11 full (9 nguồn body) |
| Self-Ask-vs-ReAct (§7.8) | F|F|N|F|N|N|N|F|F|F|F|F|F|F|F | b9 full (1 nguồn body [3]=[24] + refs) — card cặp, khuôn GNN-vs-PPR ch5 §5.8 |
| Agentic-Retrieval-Frameworks (§7.9) | F|F|N|F|F|F*|N|N|N|F|F|F|F|N|N | b4 full (8 nguồn body) |
| ReSearch/Sparse-Reading (§7.10) | F|F|N|F|F|F*|N|F|F|F|F|F|F|F|F | b1 full (7 nguồn body) — card chính deep research; QUY TẮC 3 |
| Semantic-Caching (§7.11) | F|F|N|F|F|F|N|F|F|F|F|F|F|F|F | b10+b12 gộp 1 card nuôi từ 2 bài (17 nguồn body) — ô 6 có CÔNG THỨC thật |

Đếm ô: **131 F** (4 F\* văn xuôi: b2 ô 6 power-law · b4 ô 6 weighted representation · b8 ô 6
uncertainty trigger · b1 ô 6 relevance identification; 1 ô artifact thật: b12 ô 6 công thức
cosine) · **34 N** · 0 X trong 11 hệ (X chỉ ở mục hệ phụ/cross-chapter dưới). Suy ra band
skeleton đợt 2: 131 ô baseline × ~30–45 từ + 12 mục kết nối + phụ hệ tầng đoạn ≈ 5.500–6.500
(khớp band kế hoạch; floor worklist 5.480–6.090 — bảng 0 worklist).

## ch7 — CARD CHI TIẾT 11 HỆ (15 ô × trích NGUYÊN VĂN + vị trí bài bN + heading; N = nguồn không hỗ trợ)

#### 1. Question-Complexity-Router (§7.1 — b2)
| ô | F/N | trích nguyên văn (vị trí) |
|---|---|---|
| 1 | F | "Question complexity routing—determining whether a question requires no retrieval, single-hop retrieval, or multi-hop retrieval—presents a promising approach to optimize resource allocation in RAG systems [1,13]" [b2 §Introduction] |
| 2 | F | "Routing questions based on complexity can achieve substantial computational savings by avoiding unnecessary retrieval operations for questions that can be answered directly by the LLM or through simpler information retrieval [1]" [b2 §Computational Savings] |
| 3 | N | nguồn không hỗ trợ (b2 không mô tả pha offline indexing / online query) |
| 4 | F | "routing errors increase non-linearly with question complexity, with multi-hop questions exhibiting error rates 3-5 times higher than single-hop questions when using standard routing mechanisms [1,13]" + "initial misclassification of question complexity leads to progressively more severe accuracy degradation as complexity increases [13]" [b2 §Mechanisms of Routing Error Propagation] |
| 5 | N | nguồn không hỗ trợ |
| 6 | F* | "The relationship between routing accuracy and question complexity follows a power-law distribution, with small increases in complexity leading to disproportionately larger increases in error rates [13,14]" [b2 §Mechanisms of Routing Error Propagation] |
| 7 | N | nguồn không hỗ trợ (0 prompt template — quy tắc Phase 0 giữ nguyên) |
| 8 | F | "no-retrieval routing for simple questions can reduce latency by 40-60% compared to full pipeline execution, while single-hop routing for moderately complex questions still achieves 20-30% savings [1]" [b2 §Computational Savings] |
| 9 | F | "In enterprise knowledge graph applications, routing based on question complexity has been shown to reduce computational costs by up to 35% while maintaining acceptable accuracy levels for the majority of queries [4]" + "savings achievable through intelligent routing—ranging from 20-60% depending on the complexity distribution of queries" [b2 §Conclusion] |
| 10 | F | "Knowledge graph-based RAG systems show improved routing accuracy for multi-hop questions compared to text-based retrieval, but still demonstrate significantly higher error rates than for simpler question types [2,6]" [b2 §Mechanisms] |
| 11 | F | "The size and quality of the underlying knowledge base directly affect routing performance, with larger, well-structured knowledge graphs enabling more accurate routing for complex questions [4,9]" [b2 §Factors Influencing] |
| 12 | F | "the domain of application significantly impacts the efficiency-accuracy trade-off in routing, with technical domains like power systems or IoT security showing more pronounced benefits from complexity-based routing due to their structured knowledge requirements [5,8]" [b2 §Factors Influencing] |
| 13 | F | "Current routing mechanisms struggle with questions that appear simple but require deep domain knowledge, leading to both computational inefficiency and accuracy failures [1,14]" + "Current approaches often treat routing as a binary decision (retrieval vs. no-retrieval) rather than a nuanced continuum [1,2]" [b2 §Limitations] |
| 14 | F | "The evaluation of routing performance remains challenging due to the lack of standardized benchmarks that specifically assess routing accuracy across different complexity levels [3,14]" [b2 §Limitations] |
| 15 | F | "mmRAG benchmark: Modular evaluation metrics for RAG systems across text, tables, and knowledge graphs" + "TRIO framework: Task refinement efficiency metrics comparing full pipeline vs. optimized routing" [b2 §Research Appendix, Dataset and Metrics] |

#### 2. Self-Route (§7.2 — b5)
| ô | F/N | trích nguyên văn (vị trí) |
|---|---|---|
| 1 | F | "the self-route mechanism—a dynamic approach that intelligently decides between retrieval-augmented generation (RAG) and long-context processing. This mechanism optimizes cost-quality trade-offs by reducing computational overhead and mitigating information dilution, with its optimal threshold dependent on task complexity, context relevance, and model architecture" [b5 Abstract/§Introduction] |
| 2 | F | "Static solutions—whether always using long context or always relying on retrieval—fail to account for the varying requirements of different tasks" [b5 §The Cost-Quality Dilemma] |
| 3 | N | nguồn không hỗ trợ (0 pha offline/online) |
| 4 | F | "The decision to retrieve or use long context depends critically on task-specific factors. Multi-step reasoning tasks, for example, may benefit from structured retrieval to avoid context drift—the phenomenon where the original task objective becomes obscured as the context expands [5,9]" [b5 §Mechanisms of Self-Route Optimization] |
| 5 | N | nguồn không hỗ trợ |
| 6 | F | "these mechanisms employ optimal transport (OT) principles to replace the dense L×L attention matrices characteristic of standard transformers with linear operations [1]" [b5 §Mechanisms] |
| 7 | N | nguồn không hỗ trợ |
| 8 | F | "The attention mechanism, which enables LLMs to process relationships between tokens, exhibits quadratic computational complexity relative to context length. This means that doubling the context length quadruples the computational requirements, creating an unsustainable scaling trajectory [1]" [b5 §Cost-Quality Dilemma] |
| 9 | F | "This computational innovation dramatically reduces complexity while preserving the ability to identify and utilize relevant information [1]" [b5 §Mechanisms] |
| 10 | F | "long-context models suffer from information dilution—a phenomenon where the normalization mass of attention scores disperses across an increasingly large context window, degrading performance [1]" + "retrieval accuracy degrades as the pool of potential information sources expands, creating a new bottleneck [1,10]" [b5 §Cost-Quality Dilemma] |
| 11 | F | "Standard Transformers accumulate layer-wise, token-level KV caches, incurring linear GPU memory growth and quadratic computation as context length increases [2]" [b5 §Mechanisms] |
| 12 | F | "In familiar domains where the model possesses substantial parametric knowledge, long-context processing may suffice for most tasks. However, in unfamiliar domains where the model's internal knowledge is sparse or unreliable, tighter coupling between knowledge acquisition and reasoning becomes essential, favoring retrieval approaches [3,9]" [b5 §Threshold Determinants] |
| 13 | F | "Self-route mechanisms that rely heavily on retrieval may inadvertently propagate errors from knowledge bases, creating a false sense of reliability that masks underlying inaccuracies [7,10]" [b5 §Controversies] |
| 14 | F | "Computational complexity (FLOPs), information dilution ratio, context drift probability, retrieval accuracy, reasoning accuracy, memory efficiency (GPU memory usage), task completion rate" [b5 §Research Appendix, Datasets/Metrics] |
| 15 | N | nguồn không hỗ trợ |

#### 3. StructRAG (§7.3 — b6)
| ô | F/N | trích nguyên văn (vị trí) |
|---|---|---|
| 1 | F | "StructRAG employs a dynamic routing mechanism that selects the most appropriate structural representation—tables, graphs, or lists—based on the semantic and structural characteristics of the input question, allowing for more targeted and effective retrieval [1]" [b6 §Structural Routing Mechanisms] |
| 2 | F | "Traditional flat retrieval methods in RAG systems rely solely on vector similarity matching, which fails to leverage the inherent structural information within documents, leading to suboptimal retrieval accuracy for complex queries that require understanding relationships between entities [1]" [b6 §The Limitations of Flat Retrieval] |
| 3 | F | "This router acts as a sophisticated gatekeeper, analyzing both the question and the available documents to determine which structural representation will yield the most relevant and complete information" (query-time) + "Converting documents into multiple structural formats requires additional processing time and memory, and querying these structures can be more complex than flat retrieval" (index-time) [b6 §Mechanisms + §Controversies] |
| 4 | F | "For instance, when faced with a question requiring comparative information, StructRAG might select tabular data; for questions about relationships between entities, it might choose a graph representation" [b6 §Mechanisms] |
| 5 | F | "By representing documents as knowledge graphs, StructRAG can encode complex relationships between entities, allowing it to follow multi-hop paths that would be invisible to flat retrieval systems [2,4]" [b6 §Mechanisms] |
| 6 | F | "structural routing reduces error propagation and incomplete information retrieval by ensuring that the retrieved evidence is both semantically relevant and structurally appropriate for the question type [3,6]" [b6 §Comparative Performance] |
| 7 | N | nguồn không hỗ trợ |
| 8 | F | "A key controversy in structural routing is the computational overhead associated with maintaining and querying multiple structural representations, which may not always justify the performance gains, especially for simple queries [8]" [b6 §Controversies] |
| 9 | F | "For straightforward questions where the answer is contained in a single passage, the overhead of structural routing may not provide sufficient benefit to justify its use [8]" [b6 §Controversies] |
| 10 | F | "StructRAG can answer multi-hop questions with significantly higher accuracy than traditional flat retrieval systems, sometimes by margins of 20-30% on complex benchmarks" [b6 §Comparative Performance] |
| 11 | F | "Future research is focusing on reducing the computational overhead of structural routing through more efficient data structures and query optimization techniques" + "defer the creation of structural representations until they are actually needed, rather than pre-computing all possible structures" [b6 §Future Directions] |
| 12 | F | "StructRAG's structural routing approach has potential applications in specialized domains like telecommunications and education, where structured information retrieval is critical for providing accurate and contextually relevant answers [9,10]" [b6 §Future Directions] |
| 13 | F | "There is ongoing debate about the interpretability of the routing decisions, as the learned mappings between question types and structural representations may not always align with human intuition about which structure should be optimal [1,8]" + "If a domain has unique structural patterns that differ from those in the training data, StructRAG's router may make suboptimal decisions [9]" [b6 §Controversies] |
| 14 | F | "Structural Routing Accuracy: Percentage of questions for which the router selects the optimal structural representation" + "Retrieval Precision@K: Precision metrics evaluated at different cutoff points (K=1,3,5,10) for structured vs. flat retrieval" [b6 §Research Appendix, Datasets and Metrics] |
| 15 | F | "StructRAG Benchmark: A dataset of 10,000+ questions across multiple domains with annotated optimal structural representations" [b6 §Research Appendix, Datasets and Metrics] |

#### 4. FLARE (§7.4 — b3) — **CARD CHÍNH. OWNERSHIP 1 (kế hoạch §2.5): b3 sở hữu card chính FLARE (baseline IRCoT retrieve-at-every-step + cơ chế giảm chi phí + vòng budget control) triển khai §7.4; MỌI mảng so sánh DRAGIN vs FLARE + token-level confidence của FLARE (góc so sánh, triển khai sâu đúng 1 lần) thuộc §7.5 (b7 nuôi); §7.4 chỉ tham chiếu ngắn phần so sánh; số liệu cost FLARE (nguyên liệu b3) ở §7.4 KHÔNG lặp lại §7.5.**
| ô | F/N | trích nguyên văn (vị trí) |
|---|---|---|
| 1 | F | "FLARE (Retrieve After Reasoning) employs a more selective strategy by performing retrieval only after an initial reasoning phase, when the system has identified specific knowledge gaps that need external information [1,4]" [b3 §FLARE: Retrieve After Reasoning Approach] — LƯU Ý: b3 mở rộng FLARE = "Retrieve After Reasoning"; b7 mở rộng = "Forward-Looking Active Retrieval" — 2 bài mở rộng tên khác nhau, giữ đúng nguyên văn mỗi nguồn (đợt 4 numcheck đối chiếu) |
| 2 | F | "This targeted approach represents a fundamental shift from IRCoT's 'retrieve everything' philosophy to a more resource-efficient 'retrieve only when necessary' strategy [4]" [b3 §FLARE] |
| 3 | N | nguồn không hỗ trợ (0 pha offline indexing) |
| 4 | F | "The model generates an initial response to the query, then assesses its own confidence in this response. If the confidence falls below a predetermined threshold, the system initiates a retrieval operation to gather relevant external information, then attempts to revise its reasoning with the newly acquired knowledge [1]" [b3 §FLARE] |
| 5 | N | nguồn không hỗ trợ |
| 6 | F | "the confidence assessment mechanism typically involves analyzing various indicators of model uncertainty, including prediction probability distributions, token-level confidence scores, and consistency checks across multiple reasoning paths [1]" [b3 §Mechanisms of Cost Reduction] — chỉ baseline LIỆT KÊ chỉ báo; triển khai sâu token-level confidence thuộc §7.5 (b7) theo ownership |
| 7 | N | nguồn không hỗ trợ (0 prompt template) |
| 8 | F | "By avoiding retrieval at every reasoning step, FLARE significantly reduces the number of expensive API calls or database operations that would otherwise occur in IRCoT implementations [1,2]" + "each retrieval operation typically involves multiple expensive model calls to vector databases or knowledge graphs, often requiring significant network bandwidth and processing time [2]" [b3 §Mechanisms] |
| 9 | F | "Empirical measurements have shown that FLARE can reduce retrieval operations by 40-60% compared to IRCoT while maintaining comparable output quality on complex multi-step reasoning tasks [1]" + "in a commercial deployment processing 1 million queries per month with an average of 5 reasoning steps per query, IRCoT might require 5 million retrieval operations, while FLARE might require only 2-3 million. If each retrieval operation costs $0.10, this translates to a monthly cost difference of $200,000-$300,000 [1]" [b3 §Mechanisms + §Comparative] |
| 10 | F | "FLARE typically achieves within 2-5% of IRCoT's performance while using 40-60% of the retrieval resources [1]" [b3 §Maintaining Multi-Step Reasoning Quality] |
| 11 | F | "The approach may face challenges in domains with extremely high knowledge density where even minimal information gaps could significantly impact reasoning quality [2]" [b3 §Future Directions] |
| 12 | F | "in domains with well-structured knowledge bases and clear knowledge boundaries—such as technical documentation or standardized knowledge domains—FLARE's confidence assessment mechanism works particularly well [4]" [b3 §Comparative Effectiveness] |
| 13 | F | "the binary confidence threshold approach used by current FLARE implementations may be too crude, potentially missing important retrieval opportunities that fall just above the threshold [2]" + "in domains with fuzzy boundaries or rapidly evolving knowledge, the system may occasionally miss important retrieval opportunities, leading to slightly lower performance than IRCoT in certain edge cases [4]" [b3 §Future + §Comparative] |
| 14 | F | "Performance metrics comparing FLARE and IRCoT across reasoning quality (accuracy, completeness, consistency) and computational efficiency (retrieval operations, API calls, processing time)" [b3 §Research Appendix, Dataset/Metrics] |
| 15 | F | "Multi-step reasoning benchmarks including mathematical problem solving, scientific question answering, and multi-hop logical inference" [b3 §Research Appendix, Dataset/Metrics] |

#### 5. DRAGIN (§7.5 — b7) — **CARD CHÍNH + MỌI mảng so sánh DRAGIN vs FLARE + FLARE token-level confidence (sâu đúng 1 lần tại đây). §7.4 chỉ tham chiếu ngắn về đây; số cost b7 (40-60% DRAGIN gen-time · 20-30% FLARE gen-time) chỉ ở §7.5.**
| ô | F/N | trích nguyên văn (vị trí) |
|---|---|---|
| 1 | F | "DRAGIN (Dynamic Retrieval and Generation with Iterative Navigation) represents a significant departure from traditional retrieval-augmented generation approaches by introducing a mechanism for self-reflection that enables the model to assess its own knowledge state and determine when additional information is needed during text generation [1]" [b7 §DRAGIN: Self-Reflection for Dynamic Retrieval] |
| 2 | F | "Unlike conventional RAG systems that perform retrieval before generation begins, DRAGIN interleaves the generation process with periodic self-assessment and retrieval cycles, creating a dynamic, iterative approach to knowledge integration [1]" [b7 §DRAGIN] |
| 3 | N | nguồn không hỗ trợ (0 pha offline/online) |
| 4 | F | "First, the model generates a preliminary segment of text. Then, it applies a self-assessment process to evaluate the quality, completeness, and confidence of the generated content... the model formulates an internal query based on the specific needs identified during self-reflection, retrieves relevant information from external sources, and then incorporates this information into the ongoing generation process [1]" [b7 §DRAGIN] |
| 5 | N | nguồn không hỗ trợ |
| 6 | F | "FLARE (Forward-Looking Active Retrieval) represents an alternative approach to dynamic retrieval... employing a fundamentally different mechanism... FLARE operates at the token level, evaluating the confidence of individual generated tokens to identify potential retrieval needs [2,5]" + "When the confidence for a particular token falls below a predefined threshold, FLARE interprets this as a potential indication of knowledge deficiency or uncertainty and triggers a retrieval operation [5]" [b7 §FLARE: Token-Level Confidence Assessment] — mảng token-level SỞ HỮU §7.5 (đúng 1 lần) |
| 7 | N | nguồn không hỗ trợ (0 prompt template) |
| 8 | F | "Research has shown that the additional inference required for self-reflection can increase generation time by 40-60% compared to baseline models, depending on the frequency of reflection cycles and the complexity of the assessment process [1]" [b7 §Computational Trade-offs] |
| 9 | F | "Research indicates that FLARE can increase generation time by 20-30% compared to non-dynamic approaches, depending on the confidence threshold and the frequency of retrieval operations [2]" + "The system may be prone to over-retrieval due to conservative self-assessment, potentially increasing latency and resource consumption [4]" [b7 §Computational Trade-offs] |
| 10 | F | "DRAGIN's contextual self-reflection provides a more comprehensive assessment of knowledge needs but at higher computational cost, while FLARE's token-level confidence assessment offers greater efficiency but may miss broader contextual patterns [1,2,5]" [b7 §Comparative Analysis] |
| 11 | F | "The computational burden is particularly pronounced for long-form generation tasks, where multiple self-reflection cycles may be necessary [1]" [b7 §Computational Trade-offs] |
| 12 | F | "DRAGIN's holistic self-reflection is particularly well-suited for identifying conceptual gaps, contextual inconsistencies, or areas where additional background information would enhance the overall quality of the output [1]" [b7 §Comparative Analysis] |
| 13 | F | "The system may be prone to over-retrieval due to conservative self-assessment... While this thoroughness can improve the quality of the output, it can also lead to excessive retrieval operations, significantly increasing latency and computational costs [4]" + "Careful calibration of the self-reflection threshold is essential to balance thoroughness with efficiency, but finding the optimal balance remains a significant challenge [1]" [b7 §Computational Trade-offs] |
| 14 | F | "Computational efficiency metrics including latency, throughput, and resource utilization" + "Fact consistency evaluation datasets with factual accuracy metrics" [b7 §Datasets and Metrics] |
| 15 | F | "Retrieval-augmented generation benchmark datasets for question answering and document summarization" + "Temporal reasoning evaluation datasets with ground truth annotations" [b7 §Datasets and Metrics] |

#### 6. Search-o1 (§7.6 — b8)
| ô | F/N | trích nguyên văn (vị trí) |
|---|---|---|
| 1 | F | "Search-o1 introduces a novel pause-reason-search-resume architecture that interrupts the sequential flow of language model inference at critical reasoning junctures, allowing for targeted information retrieval before resuming the thought process [1]" [b8 §The Architecture of Search-o1] |
| 2 | F | "Unlike traditional agentic search systems that operate primarily at decision boundaries or task transitions, Search-o1's mechanism intervenes during the actual reasoning chain, creating a more tightly integrated loop between internal reasoning and external knowledge retrieval [7]" [b8 §Architecture] |
| 3 | N | nguồn không hỗ trợ (0 pha offline indexing) |
| 4 | F | "the model pauses its current reasoning flow, extracts a search query based on the context of the ongoing reasoning, and retrieves relevant information from an external knowledge base. This retrieved information is then processed—typically through deduplication, truncation, and reranking—before being reintegrated into the reasoning chain at the precise point where it was interrupted [1]" [b8 §Architecture] |
| 5 | N | nguồn không hỗ trợ |
| 6 | F* | "Search-o1's search operations are triggered by genuine uncertainty detection in the reasoning chain, rather than being applied uniformly, indicating a more sophisticated approach to knowledge integration [1]" [b8 §Evidence of Genuine Reasoning Quality Improvement] |
| 7 | N | nguồn không hỗ trợ (0 prompt template) |
| 8 | F | "Each pause-reason-search-resume cycle requires additional processing time and resources, which may limit the system's practical applicability in real-time or resource-constrained environments [3]" [b8 §Controversies] |
| 9 | F | "Critics argue that Search-o1's pause-reason-search-resume mechanism may introduce unnecessary computational overhead, potentially limiting its practical applicability in real-time scenarios compared to more streamlined reasoning approaches [3]" [b8 §Controversies] |
| 10 | F | "Search-o1 demonstrated significantly higher accuracy on complex reasoning tasks that required the integration of factual knowledge with multi-step logical inference [1]" [b8 §Evidence] |
| 11 | F | "Future research could explore more efficient search algorithms, improved caching mechanisms, or selective search strategies that balance computational cost with reasoning quality [4]" [b8 §Future Applications] |
| 12 | F | "Search-o1's advantages are most pronounced in domains where knowledge retrieval can directly address specific reasoning impasses, while offering fewer benefits in more creative or open-ended reasoning tasks [4]" [b8 §Controversies] |
| 13 | F | "The potential for search bias—where the retrieved information disproportionately influences the reasoning trajectory—remains a concern that may undermine the objectivity of the reasoning process in certain applications [8]" + "There is ongoing debate about whether the improved reasoning quality stems from the mechanism itself or from the increased model capacity and training data typically associated with advanced implementations of Search-o1 [7]" [b8 §Controversies] |
| 14 | F | "Key metrics would include reasoning accuracy, error recovery rate, computational efficiency, and the quality of information integration" [b8 §Research Appendix, Dataset/Metric] |
| 15 | F | "The evaluation of Search-o1's pause-reason-search-resume mechanism would benefit from datasets containing complex multi-step reasoning problems across various domains, particularly those requiring factual verification and logical inference" [b8 §Research Appendix, Dataset/Metric] |

#### 7. Adaptive-Retrieval-Depth (§7.7 — b11)
| ô | F/N | trích nguyên văn (vị trí) |
|---|---|---|
| 1 | F | "the question arises—should retrieval depth be fixed, or should it adapt to the inherent complexity of each question?" [b11 §Introduction] |
| 2 | F | "Fixed retrieval depth in RAG systems creates a fundamental tension between comprehensiveness and efficiency. When implemented uniformly across all query types, this approach leads to either insufficient information retrieval for complex questions or excessive computational overhead for simple ones, resulting in suboptimal performance and resource utilization [1,4]" [b11 §The Challenge of Fixed Retrieval Depth] |
| 3 | N | nguồn không hỗ trợ (0 pha offline/online) |
| 4 | F | "Structure-aware retrieval approaches form the foundation of many adaptive depth implementations. These methods employ graph traversal algorithms with early stopping criteria that can identify the optimal retrieval depth by analyzing the semantic relevance of intermediate results [1,4]" + "in a knowledge graph traversal, if several consecutive expansion steps yield no semantically relevant information, the system might terminate further exploration to avoid computational waste [1,4]" [b11 §Adaptive Retrieval Depth: Mechanisms and Benefits] |
| 5 | N | nguồn không hỗ trợ |
| 6 | F | "question complexity can be measured through multiple dimensions including semantic depth (number of conceptual hops required), structural complexity (entity relationships involved), and lexical complexity (vocabulary sophistication and syntactic intricacy) [4,10]" [b11 §Measuring Question Complexity] |
| 7 | N | nguồn không hỗ trợ (0 prompt template) |
| 8 | F | "In systems with very low latency requirements, the time required to analyze question complexity and determine appropriate retrieval depth might offset efficiency gains from adaptive retrieval [2,6]" [b11 §Controversies] |
| 9 | F | "Research has shown that adaptive retrieval can reduce computational overhead by up to 40% while maintaining or improving answer accuracy for certain query types [1]" [b11 §Mechanisms and Benefits] |
| 10 | F | "retrieval of irrelevant or weakly related information can introduce noise that actually degrades answer quality—a phenomenon particularly evident in multi-hop graph expansion where weakly relevant relations can obscure truly relevant information [1]" [b11 §The Challenge of Fixed Retrieval Depth] |
| 11 | F | "Enterprise and specialized domain RAG systems face exacerbated challenges with fixed retrieval depth due to the hierarchical and specialized nature of their knowledge structures [7,8]" + "In such environments, complexity metrics may not correlate uniformly with retrieval requirements, as some areas of the graph might be densely populated with information while others are sparse [3,4]" [b11 §Challenge + §Controversies] |
| 12 | F | "Specialized applications in domains such as telecommunications, IoT security, and enterprise knowledge management stand to benefit significantly from adaptive retrieval depth approaches [7,8,9]" [b11 §Future Directions] |
| 13 | F | "Critics argue that fully automated complexity measurement may overlook nuanced aspects of human cognition, potentially leading to suboptimal retrieval decisions for certain question types [4,10]" [b11 §Controversies] |
| 14 | F | "Knowledge-specific metrics might include graph traversal distance, entity hop count, and community density measurements" + "standard RAG evaluation metrics (answer accuracy, relevance, F1 scores) alongside computational efficiency metrics (retrieval time, resource utilization)" [b11 §Research Appendix, Dataset/Metrics] |
| 15 | F | "Developing comprehensive evaluation frameworks that account for both performance metrics and computational efficiency remains an open challenge in the field [4]" [b11 §Controversies] — mức evaluation-debt, đúng nguồn |

#### 8. Self-Ask-vs-ReAct (§7.8 — b9) — **CARD CẶP (khuôn "GNN vs PPR" ch5 §5.8): 15 ô so sánh song song hai hệ; b9 chỉ trích 1 nguồn body [3]→[24] Survey of Agentic Reasoning (tái dùng), mọi con số thuộc về nghiên cứu được survey — đợt 2/4 đối chiếu đúng attribution.**
| ô | F/N | trích nguyên văn (vị trí) — Self-Ask ‖ ReAct (‖ IRCoT: mảng so sánh 3 hệ chỉ dùng tham chiếu §7.4, không diễn lại) |
|---|---|---|
| 1 | F | Self-Ask: "Self-Ask, introduced by Press et al. (2022), operates by decomposing complex questions into a sequence of simpler sub-questions, creating a hierarchical structure that can lead to more organized but potentially rigid reasoning paths [3]" ‖ ReAct: "ReAct, developed by Yao et al. (2022), takes a fundamentally different approach by interleaving reasoning steps with search actions in a thought-action-observation cycle [3]" [b9 §Context and Problem] |
| 2 | F | "Self-Ask represents a systematic, reductionist strategy that assumes problems can be fully decomposed into independent components. ReAct mirrors scientific methodology, where hypotheses are tested against empirical evidence. IRCoT follows an engineering approach, where solutions are iteratively improved through quality assurance processes [3]" [b9 §Mechanistic Differences] |
| 3 | N | nguồn không hỗ trợ (0 pha offline/online) |
| 4 | F | Self-Ask: "(1) identify the main question, (2) decompose it into sub-questions, (3) answer each sub-question sequentially, and (4) synthesize the answers to address the original question" ‖ ReAct: "(1) reason about the current state, (2) take an action (often information retrieval), (3) observe the results, and (4) continue reasoning based on the new information [3]" [b9 §Mechanistic Differences] |
| 5 | N | nguồn không hỗ trợ |
| 6 | N | nguồn không hỗ trợ (0 hàm chấm điểm; "compositionality gap" là thước hiệu năng — ghi ô 10) |
| 7 | N | nguồn không hỗ trợ (0 prompt template) |
| 8 | F | "this flexibility comes at the cost of increased computational complexity, as each search action requires additional processing time and resources [3]" (ReAct) [b9 §Mechanistic Differences] |
| 9 | F | "In one benchmark test, Self-Ask required 40% fewer computational resources than ReAct to complete complex reasoning tasks, a difference that becomes significant when deployed at scale [3]" [b9 §Comparative Analysis: Vulnerability to Misdirection] |
| 10 | F | "models achieved 95% accuracy on individual sub-questions but only 65% accuracy on the fully integrated problem" (compositionality gap) + "ReAct demonstrated 78% accuracy on complex reasoning tasks, compared to Self-Ask's 65%" + "IRCoT achieved 82% accuracy on complex reasoning tasks, with the majority of errors occurring during the initial reasoning phase rather than the refinement process [3]" [b9 §Comparative Analysis] |
| 11 | F | "IRCoT may become computationally expensive with multiple verification cycles, particularly for complex problems requiring extensive refinement [3]" + "While ReAct may be more robust, its repeated searches can be costly, potentially making Self-Ask more attractive despite its higher error risk in time-sensitive applications [3]" [b9 §Mechanistic Differences + §Comparative Analysis] |
| 12 | F | Self-Ask: "may find particular application in domains requiring systematic breakdown of problems, such as scientific research or legal analysis, where thoroughness is valued over speed [3]" ‖ ReAct: "appears well-suited for rapidly evolving domains like financial analysis or emergency response, where timely access to current information is critical [3]" [b9 §Future Applications] |
| 13 | F | "Self-Ask may propagate errors through its sequential questioning, where an incorrect answer to one sub-question affects all subsequent reasoning. ReAct may struggle with information overload from excessive searches, potentially leading to confusion or irrelevant data integration [3]" + "an early incorrect assumption about a symptom might lead to a cascade of incorrect sub-questions and ultimately a wrong diagnosis, with no mechanism in the Self-Ask process to identify and correct this error until the final integration step [3]" [b9 §Mechanistic Differences + §Comparative Analysis] |
| 14 | F | "Performance metrics include accuracy, computational efficiency, error propagation rates, and robustness to incomplete information" [b9 §Research Appendix, Dataset/Metric] |
| 15 | F | "benchmark datasets from complex reasoning tasks including multi-hop question answering, scientific problem-solving, and decision-making under uncertainty" [b9 §Research Appendix, Dataset/Metric] |

#### 9. Agentic-Retrieval-Frameworks (§7.9 — b4)
| ô | F/N | trích nguyên văn (vị trí) |
|---|---|---|
| 1 | F | "the integration of agentic retrieval frameworks with subgraph retrieval strategies—exemplified by systems like MegaRAG—represents a paradigm shift in how machines access and process information, offering unprecedented precision and reasoning capabilities" [b4 §Introduction — MegaRAG name-evidence; tái dùng [84] đợt 3] |
| 2 | F | "these frameworks enable systematic exploration of knowledge spaces through iterative refinement and task-specific optimization [8]" [b4 §Agentic Retrieval Frameworks: Enhanced Knowledge Navigation] |
| 3 | N | nguồn không hỗ trợ (0 pha offline/online tách bạch) |
| 4 | F | "Multi-agent systems in agentic frameworks can be organized into specialized modules for reasoning and scene-graph understanding, enabling more sophisticated knowledge processing [9]" [b4 §Agentic Retrieval Frameworks] |
| 5 | F | "By encoding temporal-causal relationships directly into the knowledge structure, these approaches can better handle narrative documents with inherent temporal sequences [6]" [b4 §Subgraph Retrieval Strategies] |
| 6 | F* | "subgraph retrieval allows for weighted knowledge representation, improving the relevance of retrieved information in specialized domains [7]" [b4 §Subgraph Retrieval Strategies — Talk2Doc [7]→[61]] |
| 7 | N | nguồn không hỗ trợ (0 prompt template) |
| 8 | N | nguồn không hỗ trợ (b4 không có số liệu latency) |
| 9 | N | nguồn không hỗ trợ (b4 không có số liệu chi phí/token) |
| 10 | F | "this synergy addresses the hallucination problem by grounding LLM outputs in verifiable, structurally connected evidence from knowledge graphs [1,2]" [b4 §Synergistic Advantages] |
| 11 | F | "challenges remain in scaling these approaches to very large knowledge graphs while maintaining retrieval efficiency [1,5]" [b4 §Applications and Future Directions] |
| 12 | F | "The combined agentic and subgraph retrieval approach shows particular promise in specialized domains where evidence is distributed across heterogeneous sources [10]" [b4 §Applications — dermatology example; SkinMind [10]→[65] 1-2 câu tối đa] |
| 13 | F | "Existing knowledge graph (KG)-based RAG approaches have attempted to address some of these issues but face a trade-off between flexibility and structural integrity [1]. While they introduce structure, they often sacrifice the adaptive capabilities needed for diverse query types" [b4 §Limitations of Traditional Retrieval Methods] |
| 14 | N | nguồn không hỗ trợ |
| 15 | N | nguồn không hỗ trợ |

#### 10. ReSearch/Sparse-Reading (§7.10 — b1) — **CARD CHÍNH DEEP RESEARCH. QUY TẮC 3 (kế hoạch §2.5): mọi lần nhắc mảng research-read-synthesis / deep research / sparse reading ở §7.1–§7.9/§7.11 chỉ tham chiếu ngắn về đây, không lặp cơ chế. TÊN HỆ "ReSearch" 0 bằng chứng case-sensitive (xem mục N) — KHÔNG name-drop.**
| ô | F/N | trích nguyên văn (vị trí) |
|---|---|---|
| 1 | F | "the research-read-synthesis cycle—a fundamental process that enables AI systems to navigate, understand, and synthesize information from increasingly complex knowledge domains" [b1 §Introduction] |
| 2 | F | "Deep research systems, designed to tackle complex problems requiring comprehensive information gathering and analysis, must balance competing demands: the need for thorough investigation against the constraints of computational resources and time" [b1 §Introduction] |
| 3 | N | nguồn không hỗ trợ (0 pha offline indexing — chu kỳ 3 pha runtime ghi ở ô 4) |
| 4 | F | "The cycle consists of three primary phases that operate in a continuous loop: 1. Research (Retrieval): Identifying and accessing relevant information sources 2. Reading (Comprehension): Processing and understanding the retrieved information 3. Synthesis: Integrating insights to form coherent responses or solutions" [b1 §The Research-Read-Synthesis Cycle] |
| 5 | F | "the system extracts only the identified relevant sections, often using techniques like semantic similarity scoring, keyword matching, or knowledge graph-based filtering" [b1 §Sparse Reading: Mechanism and Benefits] |
| 6 | F* | "Relevance Identification: Systems first identify which portions of a document or webpage are most likely to contain relevant information based on the current research question and context" [b1 §Sparse Reading] |
| 7 | N | nguồn không hỗ trợ (0 prompt template) |
| 8 | F | "Reduced Latency: By processing less information, systems can retrieve and synthesize insights more quickly, enabling real-time applications" [b1 §Sparse Reading] |
| 9 | F | "the retrieval phase consumes the majority of computational resources in deep research systems, often accounting for 60-70% of processing time and token consumption [1]" + "this approach can reduce token consumption by up to 70% while maintaining or improving evidence quality by preventing dilution of relevant information [1]" + "budget-constrained single-agent systems implementing sparse reading can achieve up to 60% of the performance of more resource-intensive systems in retrieval efficiency metrics [1]" [b1 §Research-Read-Synthesis Cycle + §Sparse Reading + §Performance Evaluation] |
| 10 | F | "Better Evidence Quality: By avoiding the dilution effect of processing large volumes of irrelevant information, sparse reading often results in higher-quality evidence for synthesis" [b1 §Sparse Reading] |
| 11 | F | "Enhanced Scalability: With reduced token consumption per retrieval, systems can handle larger knowledge bases and more complex research questions without proportional increases in computational requirements" [b1 §Sparse Reading] |
| 12 | F | "well-optimized single-agent systems can perform competitively on a wide range of research questions while requiring significantly fewer computational resources [4,7]" [b1 §Single-Agent vs. Multi-Agent Approaches — budget-constrained context] |
| 13 | F | "The over-reading problem becomes particularly pronounced in web-facing AI agents that must process diverse content types including webpages, documents, repositories, and tool responses [1]" + "difficulties in handling highly ambiguous research questions and the challenge of maintaining context across multiple retrieval cycles [3]" [b1 §Introduction + §Future Directions] |
| 14 | F | "1. Token Efficiency: The ratio of relevant information extracted to total tokens processed... 2. Latency Performance... 3. Evidence Quality... 4. Research Depth... 5. Scalability" [b1 §Performance Evaluation of Budget-Constrained Systems] |
| 15 | F | "The development of more sophisticated evaluation metrics specifically designed for agentic research systems is needed to better benchmark progress [5]" [b1 §Performance Evaluation — mức evaluation-debt] |

#### 11. Semantic-Caching (§7.11 — b10+b12 gộp 1 card nuôi từ 2 bài) — **OWNERSHIP 2 (kế hoạch §2.5): hợp nhất 1 mục §7.11; b10 sở hữu phần ĐỊNH LƯỢNG (similarity thresholds, computational savings, quantifying efficiency gains); b12 sở hữu cơ chế MATCHING + precision trade-offs + implementation challenges; 0 shingle giữa 2 phần (đợt 4 audit + đợt 11 shingle). Mỗi ô dưới ghi rõ [b10] hay [b12] nuôi.**
| ô | F/N | trích nguyên văn (vị trí) |
|---|---|---|
| 1 | F | "semantic caching represents a paradigm shift from literal to conceptual matching, potentially offering substantial efficiency gains in LLM deployment scenarios with repetitive query patterns [1]" [b10 §The Computational Challenge] |
| 2 | F | "Traditional caching mechanisms, which rely on exact text matches, miss opportunities to leverage semantic similarity where different phrasings of essentially the same question could reuse cached responses [2]" [b10 §The Computational Challenge] |
| 3 | N | nguồn không hỗ trợ (0 pha offline indexing; luồng store-lookup ghi ô 4) |
| 4 | F | [b12 - matching] "When a new query enters the system, it is converted into a vector embedding that can be compared against previously cached queries. The computation of semantic similarity typically involves cosine similarity or other distance metrics between query embeddings, with higher values indicating greater semantic equivalence [1]" [b12 §Mechanisms of Semantic Similarity Detection] |
| 5 | F | [b10 - định lượng bộ nhớ] "Semantic caching requires storing not just the text of previous responses, but also their semantic representations, which can be memory-intensive [10]" [b10 §Technical Implementation Challenges] |
| 6 | F | [b12 - ARTIFACT CÔNG THỨC THẬT] "The mathematical foundation of semantic similarity typically involves calculating the cosine similarity between query embeddings: similarity = (A · B) / (||A|| × ||B||) — Where A and B are the vector representations of the queries. This metric ranges from -1 to 1, with higher values indicating greater semantic similarity" [b12 §Mechanisms — công thức nguyên văn trong bài, dạng plain] |
| 7 | N | nguồn không hỗ trợ (0 prompt template) |
| 8 | F | [b12] "Semantic caching introduces computational overhead for embedding computation and similarity comparison that must be offset by cache hits to be beneficial [1]" [b12 §Trade-offs and Implementation Challenges] |
| 9 | F | [b10] "Modular benchmarks like mmRAG indicate that semantic caching can reduce computational costs by 40-60% when similarity thresholds are properly calibrated, though these gains diminish as thresholds become too permissive [4]" ‖ [b12] "Quantitative studies have shown that semantic caching can reduce computational costs by up to 40-60% in applications with high query semantic similarity [2]" [b10 §Quantifying + b12 §Quantifying — 2 nguồn khác nhau, mỗi phần đúng 1 lần; xem quy tắc số kép] |
| 10 | F | [b12 - precision trade-offs] "Lower thresholds increase cache hits but risk returning off-topic responses, while higher thresholds maintain precision but reduce the scope of reusable queries [1]" [b12 §Determining Optimal Similarity Thresholds] |
| 11 | F | [b12] "The quantization of KV caches, as explored in systems like BitDecoding-FP4, presents additional challenges when combined with semantic similarity detection [4]" + [b10] "Memory architectures like MemOnce highlight the importance of scalable storage mechanisms for maintaining semantic caches across long-horizon interactions [8]" [b10 §Technical + b12 §Trade-offs] |
| 12 | F | [b12] "In applications where users frequently ask variations of the same question—such as customer support systems or educational platforms—semantic caching can dramatically reduce computational overhead [3]" [b12 §Quantifying Computational Savings] |
| 13 | F | [b12] "A threshold that is too permissive may lead to false positives, where semantically distinct queries are incorrectly matched, potentially resulting in irrelevant or incorrect responses [1]" [b12 §Determining Optimal] + [b10] "the overhead of semantic similarity calculations themselves, which can partially offset the gains from cache retrieval if not efficiently implemented [5]" [b10 §Future Directions] |
| 14 | F | [b10 - sweet spot] "the sweet spot for similarity thresholds typically falls between 0.7 and 0.8 on a normalized scale. Below this range, cache hit rates drop significantly; above it, the risk of retrieving irrelevant responses increases substantially [4]" ‖ [b12 - range] "optimal thresholds typically fall within a range of 0.7 to 0.9 for most applications, though this varies significantly based on the specific use case and embedding model [1]" [b10 §Quantifying + b12 §Thresholds — 2 nguồn 2 dải số, ghi đúng mỗi nguồn, KHÔNG gộp] |
| 15 | F | [b10] "Benchmarking approaches like mmRAG suggest the need for standardized evaluation protocols for semantic caching systems that account for both computational efficiency and response quality across diverse query types [4]" [b10 §Future Directions] |

## ch7 — HỆ PHỤ TẦNG ĐOẠN (7 hệ — mức tối đa nguồn cho phép: 1–5 câu đến 1 đoạn cơ chế đầy đủ, đúng mục chủ đề)

| hệ phụ | bằng chứng trích nguyên văn | vị trí xử lý | mức tối đa nguồn |
|---|---|---|---|
| IRCoT (baseline) | "IRCoT (Retrieve at Every Step) represents a comprehensive retrieval strategy where the system accesses external knowledge sources at each stage of the reasoning process [1,2]" + "For a reasoning task requiring N steps, IRCoT would perform N retrieval operations, each potentially involving multiple API calls to external knowledge sources. This linear scaling of computational cost with reasoning depth makes IRCoT particularly expensive for complex tasks [4]" + "The constant retrieval mechanism in IRCoT provides thorough information coverage but suffers from diminishing returns as redundant or unnecessary information is repeatedly fetched [2,4]" [b3 §IRCoT: Retrieve at Every Step Approach] | §7.4 (baseline của FLARE; trích b3[1,2]→[12],[3]) | 1 đoạn cơ chế đầy đủ; §7.8 chỉ dùng IRCoT trong so sánh 3 hệ theo b9 ("IRCoT incorporates verification mechanisms at each refinement step [3]") — tham chiếu ngắn về §7.4, KHÔNG diễn lại |
| Subgraph retrieval strategies | "subgraph retrieval strategies leverage the structural properties of knowledge graphs to fundamentally transform how information is retrieved and processed. Rather than returning isolated facts, these strategies retrieve contextually relevant information by understanding the relational structure of the knowledge domain [1,4]" [b4 §Subgraph Retrieval Strategies] | §7.9 (trích b4[1,4]→[37],[12]) | 1 đoạn; KHÔNG lặp ch5 §5.8 GNN/KAPING/SubgraphRAG (card chính ch5) — chỉ góc agentic-frameworks |
| Single-agent vs multi-agent orchestration | "Multi-agent systems demonstrate superior capabilities in handling complex problems through collaborative reasoning and specialized role allocation [7]" + "However, multi-agent approaches require more resources and coordination overhead, making them less suitable for budget-constrained implementations [4,7]" [b1 §Single-Agent vs. Multi-Agent Approaches] | §7.10 (trích b1[4,7]→LRPLAN MỚI, Theory-of-Mind MỚI) | 1 đoạn (4+4 lợi thế hai phía + kết luận budget-constrained) |
| Threshold determinants | "Task complexity emerges as a primary determinant, with multi-step reasoning tasks benefiting more from structured retrieval to avoid context drift [5,8]" + "Model architecture significantly influences the optimal threshold for route selection [1,10]" + "Domain familiarity plays a critical role in determining the optimal retrieval-long context balance [3,9]" [b5 §Threshold Determinants for Route Selection] | §7.2 (trích b5[5,8]→[39], Self-Verification MỚI · b5[1,10]→[83],[3] · b5[3,9]→[20],[24]) | 1 đoạn cơ chế đầy đủ (3 yếu tố quyết định ngưỡng) |
| Pause-reason-search-resume pattern | "The pause-reason-search-resume cycle operates at a finer granularity than conventional agentic approaches, allowing for more nuanced and contextually appropriate information integration during complex reasoning tasks [5]" [b8 §Architecture] | §7.6 (trong card Search-o1 — không tách hệ riêng; trích b8[5]→Inner Monologue MỚI) | 1 đoạn (pattern-level: interrupt → query → retrieve → dedup/truncate/rerank → resume) |
| Budget-controlled retrieval | "The system can be configured with maximum retrieval limits, ensuring that even in the worst-case scenario, the total retrieval operations remain within predefined budget constraints [4]" + "in a deployment where each retrieval operation costs $0.10 and the total budget is $1.00, the system can be configured to perform no more than 10 retrieval operations per query [4]" + "a diminishing returns adjustment that further optimizes budget allocation... When the system detects that additional retrieval operations are yielding minimal improvements in confidence or output quality, it automatically reduces the frequency of subsequent retrieval attempts [4]" [b3 §Budget Control Through Active Loops] | §7.4 (trích b3[4]→[37] FRAG) | 1 đoạn cơ chế đầy đủ (ceiling + ví dụ đô-la + diminishing-returns) |
| Similarity-threshold optimization | "Research on concept-to-feature mapping in sparse autoencoders (ESSI) suggests that semantic similarity thresholds should be dynamically adjusted based on query complexity, with more complex queries requiring stricter thresholds to maintain accuracy [6]" [b10 §Optimizing] + "Dynamic threshold adjustment based on query complexity and domain specificity may outperform static thresholds across diverse workloads [5]" [b12 §Determining Optimal] | §7.11 (b10[6]→ESSI MỚI · b12[5]→Evolving-Infra MỚI) | 1 đoạn (dynamic/adaptive threshold; phần b10 thuộc ownership b10, phần b12 thuộc ownership b12) |

## ch7 — X CROSS-CHAPTER (card chính chương khác — ch7 tham chiếu ngắn/trích thuần; chi tiết c7-r0-crosschapter.txt)

| hệ/mảng | quy tắc ch7 |
|---|---|
| Rerank/hybrid (ch2 §3.x card chính) | §7.6 Search-o1 chỉ nêu "deduplication, truncation, and reranking" như BƯỚC quy trình hậu truy xuất [b8[1]→LATS MỚI]; KHÔNG công thức RRF, KHÔNG bảng so sánh reranker, KHÔNG diễn lại cơ chế rerank ch2 |
| Subgraph/GNN/PPR (ch5 §5.8 card chính) | §7.9 chỉ góc "agentic frameworks + structural exploitation" theo b4; KAPING/GNN-RAG/SubgraphRAG/PPR 0 nhắc trong b4 → KHÔNG name-drop, KHÔNG diễn lại |
| GraphRAG/LightRAG/SiReRAG/HippoRAG/RAPTOR/memory-hierarchy (ch4) | 0 nhắc trong 12 bài ch7 (KG chỉ là khái niệm trục) → KHÔNG đụng |
| MemOnce [23] | ch0 §1.6 sở hữu economics "written once and read many times"; §7.2 (b5[2]) + §7.11 (b10[8]/b12[2,3]) chỉ 1–2 câu ngữ cảnh memory-architecture, không diễn lại |
| SkinMind [65] | card chính ch2 §3.4; b2[12] (graph probing → routing granularity) + b4[10] (heterogeneous dermatology evidence) tối đa 1–2 câu/điểm; mảng probing đã thuộc ch6 §6.6 — không lặp |
| STAR-RAG [6] | trích thuần (b6[2] · b11[1] · b12[7]); số 28%/22% thuộc ch2 §3.2 — ch7 KHÔNG dùng 28% |
| ToR-RAG [75] | trích thuần b6[3] (flat-retrieval limitation); 0 name trong body → KHÔNG name-drop |
| PseudoAct [49] | **0 nhắc trong 12 bài ch7** — giữ nguyên mức 2 ch1 §2.3 (đoạn mechanism + FEVER 20.93 đã là chỗ sâu nhất); HỦY ghi chú "card chính ch7" của ch6 đợt 1 (0 bằng chứng nguyên liệu — khuôn Talk2Doc Phase 0) |
| mmRAG [18] / FRAG [37] / CommunityKG-RAG [5] / mKG-RAG [15] / TruthfulRAG [13] / StructuGraphRAG [4] / ToG 2.0 [12] / ICEI [1] / Simple is Effective [3] | trích thuần đúng số tái dùng (bảng đầu phần ch7); 0 name-drop ngoài đúng vị trí trích |
| Temporal-Causal [28] / enterprise KG [8] / CobbleAI [22] / KA-RAG [40] / Telecom [115] / IoT [44] / Tutoring [97] / Beyond-Leaderboard [29] / ReCAP [39] / Topology Hub OT [83] / Incentivizing Self-Learning [20] / Embodied-Harness [95] / What-Must-a-Model-Tell [121] / Agentic-AI-Architectures [16] / Survey-of-Agentic-Reasoning [24] / Historical-Text [42] / Multi-Armed-Bandit [81] / Best-Practices-KG [108] / SimGRAG [9] / Talk2Doc [61] / MegaRAG [84] | trích thuần đúng số; MegaRAG [84] được phép nêu tên 1–2 câu ở §7.9 (2 name-evidence trong b4) |
| GNN-RAG/KAPING/SubgraphRAG · MIRIX · MemFolder · Document GraphRAG · HiVe-Mem [76] (b7 chỉ refs) | 0 trích body → cấm trích treo; HiVe-Mem/CobbleAI/MemOnce trong appendix b7 KHÔNG vào body |

## ch7 — N 0 BẰNG CHỨNG (sửa giả định kế hoạch — kết quả rà đợt 1)

| tên | kết quả rà | quyết định |
|---|---|---|
| ReSearch (tên HỆ) | **0 nhắc case-sensitive** trong toàn 12 bài (body+refs+appendix). Thước kế hoạch "ReSearch 206 lượt (b1: 104)" = đếm case-insensitive từ thường "research" (dump đo 208 toàn văn, b1: 106) — DƯƠNG TÍNH GIẢ (tiền lệ "GRAG"⊂TagRAG ch5, "CoVe"⊂"coverage" ch6) | KHÔNG name-drop hệ "ReSearch" trong body. Quy tắc ownership 3 (kế hoạch §2.5) vẫn áp dụng cho MẢNG deep-research/research-read-synthesis/sparse-reading: card chính §7.10 (b1 nuôi), các mục khác tham chiếu ngắn |
| PseudoAct | 0 nhắc (12 bài ch7) | giữ mức 2 ch1 §2.3; KHÔNG vào body ch7; hủy chú "card chính ch7" của ch6 (0 bằng chứng) |
| GPTCache | 0 nhắc TÊN trong body (chỉ refs b10[4] + appendix); body b10 trích [4] không nêu tên | trích thuần được (đợt 3 map MỚI); KHÔNG name-drop |
| RouteLLM · RAG-Fusion · Reflexion · LangGraph · LangChain · Search-R1 · DeepResearcher · RQ-Refine · UoT · plan-RAG (ứng viên trong list đo kế hoạch) | 0 nhắc trong 12 bài | N hợp lệ — KHÔNG vào body |
| Adaptive-RAG / Self-RAG / CoVe (tên hệ) | 0 nhắc ("adaptive retrieval" 26 lượt là khái niệm, không phải hệ Adaptive-RAG) | N hợp lệ; khái niệm adaptive retrieval vào body theo b11, không gán nhãn hệ |
| Inner Monologue | 0 trích body ch0–ch5; trong ch7 chỉ refs b1[6]=b8[5] (0 name trong body 12 bài... b1[6] cited trong body b1 §Planning "Planning mechanisms help determine what information to retrieve next based on current understanding and research goals, creating a more efficient research process [6]") | trích thuần b1[6]/b8[5] (đợt 3 map MỚI); KHÔNG name-drop |
| HiVe-Mem · CobbleAI · MemOnce trong b7 | chỉ appendix b7 (refs treo), 0 trích body | cấm trích treo; MemOnce tái dùng [23] qua b5/b10/b12 body-trích |
| LRPLAN · Theory-of-Mind · SG2 · IoT... | có trích body thật (b1[4] · b1[7] · b4[9] · b2[5]) — KHÔNG phải N | đợt 3 map MỚI [126]+ |

## ch7 — SỐ LIỆU CHỐT + SỐ KÉP/VA CHẠM (numcheck đợt 4 đối chiếu từng con)

- **b2 (§7.1)**: latency no-retrieval **40-60%** · single-hop **20-30%** [b2[1]→[14]] · enterprise KG **up to 35%** [b2[4]→[8]] · multi-hop error **3-5 lần** single-hop [1,13] · band tổng **20-60%** (Conclusion) · CobbleAI **up to 40%** [b2[10]→[22]] · IoT **35%** [b2[5]→[44]] — 2 con "35%" KHÁC NHAU (enterprise [4] vs IoT [5]): mỗi cái đúng 1 lần kèm trích riêng.
- **b5 (§7.2)**: quadratic → linear (OT) · L×L attention matrices — không số %.
- **b6 (§7.3)**: multi-hop accuracy margins **20-30%** [b6 §Comparative Performance, trích [3,6]→[75],[13]] · StructRAG Benchmark **10,000+ questions** (appendix) · Precision@K **K=1,3,5,10** (appendix).
- **b3 (§7.4)**: retrieval-ops giảm **40-60%** so IRCoT [b3[1]→[12]] · performance within **2-5%** dùng **40-60%** resources [1] · N steps → N ops (IRCoT) · ví dụ **$0.10/1 op · $1.00 budget · ≤10 ops/query** [b3[4]→[37]] · 1M queries/tháng → IRCoT 5M vs FLARE 2-3M ops → chênh **$200,000-$300,000**/tháng [1].
- **b7 (§7.5)**: DRAGIN gen-time **+40-60%** [b7[1]→[12]] · FLARE gen-time **+20-30%** [b7[2]→[3]] · hybrid giảm overhead **up to 30%** vs pure DRAGIN [1] — 3 con số chỉ ở §7.5.
- **b8 (§7.6)**: không số % (mức "statistically significant improvements" [1]); giữ đúng mức.
- **b9 (§7.8)**: compositionality **95% sub-questions vs 65% integrated** · ReAct **78%** · Self-Ask **65%** · IRCoT **82%** · Self-Ask **40% fewer resources** [b9[3]→[24]].
- **b1 (§7.10)**: retrieval phase **60-70%** processing time + tokens [b1[1]→[21]] · token reduction **up to 70%** [1] · single-agent đạt **up to 60%** performance of resource-intensive systems [1] — 3 con số KHÁC nhau cùng nguồn [21]; ch3 §4.3 đã dùng 50-60%/90%/50-70% + ch6 §6.1 đã dùng "60% token savings" → ch7 KHÔNG lặp 2 bộ đó (cờ đợt 11).
- **b11 (§7.7)**: overhead giảm **up to 40%** [b11[1]→[6]].
- **b10+b12 (§7.11)**: cost giảm **40-60%** khi calibrated [b10[4]→[18]] ‖ **up to 40-60%** high-similarity [b12[2]→GPTCache MỚI] — 2 nguồn, mỗi phần 1 lần; sweet spot **0.7-0.8** [b10[4]→[18]] ‖ range **0.7-0.9** [b12[1]→ESSI MỚI] — 2 dải, KHÔNG gộp; embedding dimensionality **768-1536** (appendix b12).
- **SỐ KÉP "40-60%" TOÀN SÁCH (7 claim khác nhau — mỗi mục đúng 1 lần, kèm trích riêng; đợt 11 shingle bắt lặp nguyên văn)**: ch6 §6.3 b2[9] sequence-saving · ch6 §6.4 b9[7] downstream-rejection (ch6 sở hữu, không đụng) ‖ ch7 §7.1 latency no-retrieval [14] · §7.4 retrieval-ops so IRCoT [12] · §7.5 DRAGIN gen-time [12] · §7.11 cost mmRAG [18] · §7.11 cost GPTCache (MỚI).
- **SỐ KÉP "20-30%" (3 claim ch7)**: §7.1 single-hop savings [b2[1]→[14]] · §7.3 multi-hop margins [b6[3,6]→[75],[13]] · §7.5 FLARE gen-time [b7[2]→[3]] — mỗi mục 1 lần.
- **Mở rộng tên FLARE 2 phiên bản**: b3 "Retrieve After Reasoning" (§7.4) vs b7 "Forward-Looking Active Retrieval" (§7.5) — giữ đúng nguyên văn mỗi nguồn, đợt 4 numcheck đối chiếu.

## ch7 — QUYẾT ĐỊNH CROSS-CHAPTER + OWNERSHIP (chốt đợt 1, rà lại đợt 4, shingle đợt 11)

1. **OWNERSHIP 1 — cặp FLARE (b3 ↔ b7)**: b3 sở hữu FLARE card chính (baseline IRCoT retrieve-at-every-step + cơ chế giảm chi phí + vòng budget control) triển khai §7.4; b7 sở hữu DRAGIN card chính + MỌI mảng so sánh DRAGIN vs FLARE + token-level confidence của FLARE (triển khai sâu đúng 1 lần) tại §7.5; §7.4 chỉ tham chiếu ngắn phần so sánh; số liệu cost FLARE (nguyên liệu b3: 40-60% ops · 2-5% · $ ví dụ) ở §7.4 không lặp §7.5; số liệu b7 (+40-60% DRAGIN · +20-30% FLARE · 30% hybrid) chỉ ở §7.5.
2. **OWNERSHIP 2 — cặp semantic caching (b10 ↔ b12)**: hợp nhất 1 mục §7.11; b10 sở hữu phần định lượng (threshold sweet-spot 0.7-0.8 · mmRAG 40-60% calibrated · quantization-memory · benchmark-debt); b12 sở hữu cơ chế matching (vector embedding + cosine + SAE) + precision trade-offs (0.7-0.9 · off-topic/false-positive) + implementation challenges (overhead · KV-quantization conflict); 0 shingle giữa 2 phần; công thức cosine (artifact) thuộc phần b12.
3. **OWNERSHIP 3 — ReSearch xuyên chương**: mảng deep-research/research-read-synthesis/sparse-reading card chính §7.10 (b1 nuôi); §7.1–§7.9/§7.11 chỉ tham chiếu ngắn; tên hệ "ReSearch" 0 bằng chứng → KHÔNG name-drop (dương tính giả 206/104 = từ "research").
4. **Heading-con ownership mapping (khuôn cặp b2/b9 ch6 "LỚP vs THỨ TỰ")**: b2 heading "Mechanisms of Routing Error Propagation" + "Computational Savings" → §7.1 SỞ HỮU; b7 heading "FLARE: Token-Level Confidence Assessment" + "Comparative Analysis: DRAGIN vs. FLARE" + "Computational Trade-offs" → §7.5 SỞ HỮU (b3 không viết lại 3 heading này); b3 heading "IRCoT: Retrieve at Every Step" + "Mechanisms of Cost Reduction" + "Maintaining Multi-Step Reasoning Quality" + "Budget Control Through Active Loops" → §7.4 SỞ HỮU; b10 heading "Quantifying Efficiency Gains Through Semantic Similarity Thresholds" + "Optimizing Similarity Thresholds" → phần b10 §7.11; b12 heading "Mechanisms of Semantic Similarity Detection" + "Determining Optimal Similarity Thresholds" + "Trade-offs and Implementation Challenges" → phần b12 §7.11; b9 heading "Mechanistic Differences" + "Comparative Analysis: Vulnerability" → §7.8 (so sánh Self-Ask/ReAct chỉ ở đây).
5. **Cross-chapter (chi tiết c7-r0-crosschapter.txt)**: card chính 11 hệ nằm ch7; chỗ cũ (StructRAG ch0 §1.5 name-mention · agentic-retrieval ch0 §1.6 spectrum · sparse-reading ch3 §4.3 + ch6 §6.1) GIỮ NGUYÊN tham chiếu ngắn, KHÔNG đụng chương cũ; 0 chỗ cũ có đoạn sâu xung đột — 7 cờ shingle giao đợt 11.
6. **Transition duties**: intro ch7 (đợt 2) đón ch0 §1.8 ("routers, active retrieval, agentic control") + ch6 §6.10 (handoff "from correcting retrieval to deciding retrieval") + ch6 §6.5 (stopping point = routing question) đúng 1 lần mỗi mầm; đợt 4 audit §6.10→ch7 + §7.12→ch8.
7. **[1]–[125] tái dùng 100%** theo bảng đầu phần; nguồn mới ~21 ứng viên MỚI dồn [126]+ MỘT lần đợt 3 (b1[4] LRPLAN · b1[6]=b8[5] Inner Monologue · b1[7] Theory-of-Mind · b2[13] Autonomous-Agents-TCS · b3[8] Time-Varying-Graph · b3[9] Hierarchical-Agentic · b4[9] SG2 · b5[7] Agentic-Workflows-Robotic · b5[8] Self-Verification-Limits · b8[1] LATS · b8[2] RAP-world-model · b8[3] DeepStress · b8[4] Monte-Carlo-Planning · b8[6] NavGPT · b8[8] Memory-Management · b9[6] Evidence-Governed · b10[4] GPTCache · b10[6]=b12[1] ESSI · b10[7] QuantStream3D · b10[10]=b12[4] BitDecoding-FP4 · b12[5] Evolving-Infra — ước 15–25 sau gộp title/DOI, chốt đợt 3).
8. **N-cấm name-drop (0 name trong body nguyên liệu)**: ReSearch (tên hệ) · PseudoAct · GPTCache · ToR-RAG · RouteLLM · Search-R1 · DeepResearcher · Reflexion · LangGraph/LangChain · Self-RAG · CoVe · Adaptive-RAG · MIRIX · MemFolder · HiVe-Mem · Inner Monologue · RAG-Fusion. Tên ĐƯỢC PHÉP nêu (có name-evidence trong body): FLARE · DRAGIN · Search-o1 · Self-Ask · ReAct · IRCoT · StructRAG · Self-Route · SparseRead (b1[1] tên interface "SparseRead" trong refs — trích thuần [21]) · MegaRAG (1-2 câu §7.9, [84]) · TRIO ([14] tái dùng — b2 body có tên "TRIO framework") · mmRAG/FRAG/CommunityKG-RAG/SkinMind/STAR-RAG... theo đúng vị trí trích thuần.
