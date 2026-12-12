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

## ch0 — The RAG Evolution Map (Phase 1 · §1.1-§1.8 · body 6.491 từ)

| hệ | 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15 | nguồn chính |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| REALM | K|K|F|F|K|N|N|F|F|K|N|N|K|K|F | ch0#A2 full |
| RETRO | K|K|F|N|F|N|N|N|N|K|N|N|F|N|N | ch0#A2 win |
| FiD | K|K|F|N|K|N|N|F|F|K|N|N|K|N|F | ch0#A2 full |
| GraphRAG | K|K|F|X|F|N|N|N|N|K|N|N|N|K|X | ch0#A1 + §1.5 ví dụ Leiden (card sâu thuộc chương 5 kế tiếp) |
| STAR-RAG | K|K|N|N|N|K|N|F|K|K|N|F|N|N|N | chú giải [6] (đợt 8 W1) |
| CommunityKG-RAG | K|N|N|N|F|N|N|N|N|K|N|F|N|N|N | chú giải [5] + ch0#A2 |
| TagRAG | K|N|F|N|F|N|N|N|N|K|N|N|N|N|N | chú giải [10] (đợt 8 W18 ở ch2 — đây chỉ 2-pha 1 câu) |
| Think-on-Graph 2.0 | K|F|N|N|N|N|N|N|N|K|N|N|N|N|N | chú giải ToG |
| TruthfulRAG | K|K|N|N|N|N|N|N|N|K|N|F|F|N|N | ch0#A5 + chú giải [13] |
| StructuGraphRAG | K|N|F|N|F|N|N|N|N|K|N|F|N|N|N | ch0#A1 + chú giải |
| LazyGraphRAG | K|N|F|N|N|N|N|F|F|N|N|N|N|N|N | chú giải (1 lần nhắc body §1.5) |
| mKG-RAG | K|N|N|N|F|N|N|N|N|K|N|F|N|N|N | chú giải [15] |
| MemOnce | K|F|N|N|N|N|N|N|F|K|N|F|N|N|N | ch0#A4 + chú giải [23] |
| HyDE/RAPTOR/HippoRAG/LazyGraphRAG §1.8 forward-ref | | | | | | | | | | | | | | | | X — forward-ref, chương 5 xử |

Ghi chú F ch0: REALM/RETRO/FiD gộp 1 cụm chèn cuối §1.2 (~150 từ: 2-pha "retrieve at
inference time" + chi phí inference + benchmark); GraphRAG chỉ 2 câu 2-pha cho ví dụ Leiden
§1.5 (offline community detection → online traversal); các hệ phụ mỗi hệ 1-2 câu đúng mức
chú giải.

## ch1 — Query Transformation (Phase 2 · §2.1-§2.9 · body 5.535 từ)

| hệ | 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15 | nguồn chính |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HyDE | K|K|F|F|N|K|P|F|F|K|N|K|K|K|F | ch1#A1+A2 full |
| KG-rewriting | K|F|F|F|N|K|N|K|K|K|N|K|K|K|F | ch1#A3 full (61 nhắc) |
| Step-back | K|K|F|F|N|K|P|F|F|K|N|K|K|K|F | ch1#A4 full (25 nhắc) |
| Decomposition | K|K|F|F|N|K|P|F|F|K|K|K|K|K|F | ch1#A5 full (54 nhắc) |
| mmRAG | | | | | | | | | | | | | | | | X — card chính ở ch2 §3.3 (đợt 8 W2), không lặp |
| CommunityKG-RAG | | | | | | | | | | | | | | | | X — card chính ở ch2 §3.7 (W16) |
| HybridRAG | K|N|N|N|N|N|N|N|N|N|N|F|N|N|N | chú giải [43] — 1 câu sweet spot finance |
| CobbleAI | K|F|N|N|N|N|N|N|N|K|N|F|N|N|N | chú giải [22] — lineage+sweet spot education |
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
