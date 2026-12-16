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
