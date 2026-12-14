# CHƯƠNG 5 — SUMMARY TREES & KNOWLEDGE GRAPHS: KẾ HOẠCH CHIA ĐỢT TRIỂN KHAI ĐẦY ĐỦ 11 BÀI

Ngày 14/12/2026 · Chương "Summary Trees & Knowledge Graphs" (chapterId
`39d8dddf-f073-44fd-b44a-804384e22be1`, hiển thị Chapter 5, heading §5.x) · Yêu cầu TB:
lên kế hoạch chia đợt triển khai chương tiếp theo — 11 bài gốc, nhiều hệ RAG xuất hiện,
đảm bảo các hệ đủ card 15 tiêu chí theo `system-cards-checklist.md`; dự kiến TB chương
này cần **nhiều đợt hơn các chương trước** để nội dung đủ cả số lượng lẫn chiều sâu.
Toàn bộ con số dưới đây là số đo thực tế từ DB (`c5-plan-measure.mjs` + `c5-plan-extra.mjs`,
chạy 14/12/2026).

---

## 1. KẾT LUẬN — 9 ĐỢT, BẮT ĐẦU TỪ KHÔNG (body hiện 0 từ)

| đợt | tên | sản phẩm chính | ước body sau đợt |
|---|---|---|---|
| 1 | Rà nguyên liệu + **card nội bộ 15 ô × 11 hệ chính** + worklist chèn chi tiết | cards-internal phần ch5 · worklist | 0 (chưa ghi DB) |
| 2 | Biên tập hợp nhất 11 bài → body 12 mục §5.1–§5.12 viết THEO card | body chương 5 + Appendix | ~5.500–6.500 từ |
| 3 | Chốt đánh số References + Appendix (nguồn mới dồn [97]+, map MỘT lần) | refs liên tục toàn sách | giữ nguyên |
| 4 | Rà biên tập viên toàn văn (đối chiếu 11 bài, rà con số, card-check vòng 1) | worklist khôi phục + vá nhỏ | +0–300 |
| 5 | Mở rộng A — summary trees & dòng HippoRAG (bài 1·8·2·10) | body giãn §5.1–§5.3, §5.9 | +2.700–3.200 |
| 6 | Mở rộng B — họ GraphRAG (bài 4·6·5·11) | body giãn §5.4–§5.7 | +3.200–3.700 |
| 7 | Mở rộng C — subgraph selection, memory hierarchies, Silent Cascade (bài 9·7·3) | body giãn §5.8, §5.10, §5.11 | +2.400–2.900 |
| 8 | Card-check 11 hệ + rà lặp chéo chương + probes chống tụt | gap-scan ch5 + đối chiếu card | ±0 (chỉ vá lặp nếu có) |
| 9 | Chốt chương (verify tổng thể, đo tỷ lệ cuối, commit, push, báo cáo TB) | verify 10/10 ĐẠT | **đích 12.900–14.200** |

So sánh: ch#3 (Retrieval Units) 7 đợt; ch#2 (Fusion & Rerank) trước đó trải các vòng
r4–r8. Chương này **9 đợt** — đúng dự đoán TB, vì 3 lý do định lượng + cấu trúc ở mục 3.
KHÔNG có đợt xuất bản thử PDF/EPUB (giữ chỉ thị TB từ đợt 6 ch3).

---

## 2. SỐ LIỆU THỰC ĐO (căn cứ chia đợt)

### 2.1 Band giữ nguyên liệu 4 chương đã biên tập (đo lại 14/12, sau chương trình cards + 7H)

| chương | body (từ) | bài | core (từ) | toàn bộ (từ) | giữ core | giữ toàn bộ |
|---|---|---|---|---|---|---|
| Ch0 The RAG Evolution Map | 7.184 | 5 | 8.377 | 11.975 | 85,8% | 60,0% |
| Ch1 Query Transformation | 6.357 | 7 | 11.794 | 14.875 | 53,9% | 42,7% |
| Ch2 Fusion & Rerank | 11.321 | 11 | 19.583 | 24.070 | 57,8% | 47,0% |
| Ch3 Retrieval Units | 12.346 | 10 | 22.795 | 28.323 | 54,2% | 43,6% |

Band 3 chương chủ đề (bỏ ch0 tổng quan): **42,7–47,0% thước toàn bộ** và **53,9–57,8%
thước core**. Đây là band "đủ cả số lượng lẫn chiều sâu" các chương trước đã đạt.

### 2.2 11 bài gốc ch5 → core/toàn bộ (nguyên liệu nặng NHẤT sách)

| # | bài gốc (tên rút) | core | toàn bộ | cụm mở rộng |
|---|---|---|---|---|
| 1 | Hierarchical Retrieval in RAG Systems (tổng quan tổ chức tri thức) | 1.971 | 2.585 | **A** |
| 2 | Beyond Vector Search: Hippocampal Memory Indexing (HippoRAG 1) | 1.858 | 3.018 | **A** |
| 3 | The Silent Cascade: Error Propagation in KG Construction | **3.731** | 4.831 | **C** |
| 4 | GraphRAG Outperforming Flat Retrieval (hierarchical summarization) | 1.919 | 2.420 | **B** |
| 5 | LazyGraphRAG: On-Demand Community Summarization | 1.780 | 2.481 | **B** |
| 6 | LightRAG: GraphRAG Quality at a Fraction of the Cost | 1.778 | 2.096 | **B** |
| 7 | Hierarchical Memory Systems: MemGPT/Letta, Mem0, Zep/Graphiti | 1.421 | 2.255 | **C** |
| 8 | How RAPTOR's Recursive Summarization Tree Enhances Synthesis | 1.173 | 1.644 | **A** |
| 9 | GNNs vs. Personalized PageRank in KG Retrieval | 1.369 | 2.442 | **C** |
| 10 | HippoRAG 2: PageRank + Model Understanding (continual learning) | 1.728 | 2.144 | **A** |
| 11 | SiReRAG: Multi-Resolution Retrieval | **3.268** | 4.138 | **B** |
| | **TỔNG 11 bài** | **21.996** | **30.054** | A 6.730 · B 8.745 · C 6.521 |

So ch4 (Retrieval Units) lúc lên kế hoạch 11/12 (9 bài, core 21.434/26.933 — c4-plan-
measure): ch5 core hơn +562, toàn bộ hơn +3.121; 2 bài đơn lẻ (Silent Cascade 3.731 ·
SiReRAG 3.268) lớn hơn mọi bài ch4 từng có. Trong 11 bài có
**201 lượt trích** (References từng bài) — sau gộp trùng lặp ước 25–35 nguồn mới ([97]+).

### 2.3 Mốc khôi phục để vào band

- Mốc 44% thước toàn bộ: body ≈ **13.224** từ · mốc 46%: ≈ **13.825**
- Mốc 54% thước core: body ≈ **11.878** · mốc 58%: ≈ **12.758**
- Đích kế hoạch: **12.900–14.200 từ** (band hai thang giao nhau, giải trình lệch theo
  nguyên tắc "nội dung quyết định" như ch4 kết thúc 40,8%).
- So công suất 1 đợt đã kiểm chứng: mở rộng ch3 đợt 5 khôi phục +4.110; ch4 đợt 5/6 mỗi
  đợt +3.700-4.100. Từ body v0 ~6.000 cần mở rộng +7.000–8.300 → **3 đợt mở rộng mỗi
  đợt +2.400–3.700** (nội mỗi đợt ≤ mức đã chạy, dự phòng trượt số không tái diễn sự cố
  rollback ch3).

### 2.4 Mật độ hệ RAG (đếm tên trong 11 bài — thước "nhiều hệ")

GraphRAG 106 · SiReRAG 100 · HippoRAG 57 (bài 10: 32 · bài 7: 14 · bài 9: 11 — bài 2
dùng khái niệm hippocampal memory indexing, không gọi tên hệ) · RAPTOR 48 · GNN 47 ·
LightRAG 45 · PageRank 40 · LazyGraphRAG 29 · MemGPT/Letta 7+7 · Mem0 7 ·
Zep/Graphiti 6+6 · Leiden 5 · community detection 9 · Personalized PageRank 16 ·
GRAG 15 · Random Walk 3. **11 hệ chính** (mỗi hệ gắn 1 bài chủ đề riêng) + hệ phụ/hiện
tượng: GRAG, RAG-Star, O1Replicant, KARP (3 pipeline của SiReRAG), Leiden, Letta,
Graphiti, community detection, PPR. Đây là chương có nhiều hệ chính nhất từ trước đến
nay (ch2 9 hệ · ch3 9 hệ · ch5 11 hệ) — căn cứ trực tiếp cho 9 đợt.

---

## 3. VÌ SAO 9 ĐỢT — 3 LUẬN ĐIỂM

1. **Định lượng:** cần viết mới 12.900–14.200 từ (bắt đầu từ 0). Chia 2 giai đoạn tự
   nhiên: biên tập hợp nhất (đợt 2, ~6.000 từ — công suất đợt 1 của ch3/ch4 đã chạy thực
   tế) + mở rộng +7.000–8.300. Phần mở rộng lớn hơn ch4 (+8.300) đã phải tách 2 đợt → ch5
   tách **3** đợt, mỗi đợt ≤3.700 từ — dưới mức +4.110 đã chứng minh, giữ khối verify +
   đánh số mỗi đợt trong tầm soát.
2. **Cấu trúc chất liệu tách 3 cụm tự nhiên gần độc lập:** cụm A = summary trees + dòng
   HippoRAG (bài 1+8+2+10, core 6.730 — cây tóm tắt · memory indexing · PPR · HippoRAG 2);
   cụm B = họ GraphRAG (bài 4+6+5+11, core 8.745 — community detection · cost-quality ·
   on-demand · multi-resolution); cụm C = chọn subgraph + memory hierarchies + error
   propagation (bài 9+7+3, core 6.521). Ba cụm không đè chất liệu lên nhau; mỗi cụm
   có "bài trục" đủ lớn (B có SiReRAG 3.268; C có Silent Cascade 3.731).
3. **Chuẩn card 15 điểm tăng khối việc có hệ thống:** 11 hệ chính cần card nội bộ 15 ô
   TRƯỚC khi viết body (quy trình chương 5+, cards-program-plan mục 7) — thêm đợt 1
   riêng (khuôn Phase 0: 45 hệ × 26 bài đã mất trọn 1 phiên; ch5 11 hệ × 11 bài vừa
   khớp 1 phiên) và đợt 8 card-check + rà lặp chéo riêng (khuôn Phase 7 thu nhỏ).
   Không phát minh quy trình mới — mọi bước theo khuôn đã chạy (Phase 0 · c4 đợt 4-6 ·
   Phase 7 · 7H).

**Phương án đã cân nhắc và loại:**
- *7 đợt (khuôn ch4, mở rộng 2 đợt ~+4.100 mỗi đợt):* phải ghép 2 trong 3 cụm mỗi đợt
  (ví dụ B 8.745 + A 6.730 chôn chung), mỗi đợt chạm 7–8 hệ card — quá tải ngữ cảnh 1
  phiên, đúng rủi ro TB đã cảnh báo từ Phase 0 ("Phase nào vượt band >1,5 lần → tách tiếp").
- *11 đợt (mở rộng 5 đợt ~+1.700):* mỗi đợt quá nhỏ, chi phí verify trung gian + commit
  + báo cáo tăng không tương xứng; cụm chất liệu không tách được 5.
- *Gộp đợt 4 vào đợt 2 (rà biên tập viên ngay khi viết):* rà phải đối chiếu body HOÀN
  TẤT với nguyên liệu — viết + rà cùng phiên là đúng nguyên nhân gây lối "quá tải ngữ
  cảnh dẫn thiếu sót" TB đã chốt từ Phase 0.

---

## 4. CẤU TRÚC 12 MỤC ĐỀ XUẤT (bài → mục, chuẩn giọng heading sách)

Mọi chương cũ mở bằng mục "The X Problem", khép bằng "The Rest of the Intervention Map";
mục hệ theo khuôn "Tên hệ: phụ đề cơ chế". 11 bài → 12 mục (bài 3 Silent Cascade tách
thành mục riêng trước chốt; §5.12 là mục chốt):

| mục | heading đề xuất | bài nuôi | core |
|---|---|---|---|
| §5.1 | The Structure Problem: When Flat Retrieval Runs Out of Organisation | 1 | 1.971 |
| §5.2 | Summary Trees: RAPTOR and Recursive Abstraction | 8 | 1.173 |
| §5.3 | HippoRAG: Memory Indexing for Multi-Step Queries | 2 | 1.858 |
| §5.4 | GraphRAG: Communities and Global Sensemaking | 4 | 1.919 |
| §5.5 | LightRAG: Graph Quality Without the Indexing Bill | 6 | 1.778 |
| §5.6 | LazyGraphRAG: Community Summarisation on Demand | 5 | 1.780 |
| §5.7 | SiReRAG: Multi-Resolution Retrieval | 11 | 3.268 |
| §5.8 | Choosing the Subgraph: GNNs or Personalized PageRank | 9 | 1.369 |
| §5.9 | HippoRAG 2: PageRank Meets Model Understanding | 10 | 1.728 |
| §5.10 | Memory Hierarchies: MemGPT, Mem0, Zep and the Long Conversation | 7 | 1.421 |
| §5.11 | The Silent Cascade: Error Propagation in Automatic Graph Construction | 3 | 3.731 |
| §5.12 | The Rest of the Intervention Map | (chốt + transition sang ch6) | — |

Thứ tự logic: vấn đề tổ chức (§5.1) → cây (§5.2) → đồ thị + PPR (§5.3) → họ GraphRAG
(§5.4–5.7) → so sánh cơ chế chọn subgraph (§5.8) → nâng cấp HippoRAG 2 (§5.9) → ứng
dụng phân cấp vào bộ nhớ (§5.10) → giới hạn chung của tự động hoá đồ thị (§5.11) →
chốt mở sang ch6 "khi cấu trúc sai, sửa ở đâu" (Self-Reflection & Error Correction —
transition tự nhiên đã được ch0 §1.8 hứa: "Chapter 5 organises knowledge into summary
trees and graphs; Chapter 6 lets the system reflect").

---

## 5. CHI TIẾT 9 ĐỢT

### ĐỢT 1 — Rà nguyên liệu + card nội bộ + worklist (khuôn Phase 0 thu nhỏ)
- Đọc đủ **11 bài gốc** (core 21.996 — dump `c5-r0-dump.mjs` khuôn c4-dump-articles.ts,
  backup trước mọi ghi DB).
- Lập **card nội bộ 15 ô × 11 hệ chính** (khuôn cards-internal.md phần ch5, quy ước
  F/K/P/N/X): RAPTOR · HippoRAG 1 · HippoRAG 2 · GraphRAG · LightRAG · LazyGraphRAG ·
  SiReRAG · GNN-subgraph-selection · MemGPT/Letta · Mem0 · Zep/Graphiti. Mỗi ô: trích
  nguyên văn + vị trí bài, hoặc "nguồn không hỗ trợ" (không bịa — nguyên tắc TB).
- **Hệ phụ/hiện tượng** mức tối đa nguồn: GRAG · RAG-Star · O1Replicant · KARP (3
  pipeline SiReRAG) · Leiden/community detection · Random Walk · PPR.
- **Cross-chapter quyết định trước** (tránh lặp khi viết): GraphRAG card CHÍNH ch5
  (ch0 giữ brief + tham chiếu — đã ghi sẵn trong cards-internal); LazyGraphRAG nâng từ
  mức 1 (W10 Phase 1 bỏ vì 0 evidence — nay CÓ bài gốc riêng 1.780 từ: 29 nhắc); RAPTOR/
  HippoRAG forward-ref ch0 → card chính ch5; STAR-RAG · ToG 2.0 · CommunityKG-RAG ·
  HybridRAG · Document GraphRAG · KG-Anchored · Talk2Doc · TriRAG chỉ tham chiếu ngắn
  (card chính chương cũ đã có); SiReRAG-RAG-Star/O1Replicant/KARP chỉ trong §5.7.
- Sinh **worklist chèn chi tiết** (khuôn c4-r4-restore-candidates.md): từng mục — vị
  trí (§ + câu mốc), nội dung bổ sung (tiêu chí card nào), nguồn (bài/refs), ước từ —
  tách sẵn theo 3 cụm A/B/C cho đợt 5/6/7.
- Sản phẩm: `cards-internal.md` phần ch5 + `c5-r0-worklist.md` + band chốt từng đợt.
  KHÔNG đụng DB body.

### ĐỢT 2 — Biên tập hợp nhất 11 bài → body 12 mục (khuôn ch3/ch4 đợt 1)
- Viết body §5.1–§5.12 **theo card** (khác ch3/ch4: viết mỏi rồi mở rộng — ch5 viết đủ
  mọi tiêu chí nguồn hỗ trợ NGAY vòng đầu, hệ phụ tối thiểu 1–2 câu cơ chế).
- 100% trích từ nguyên liệu 11 bài + tái dùng nguồn sẵn [1]–[96] khi trùng (RAPTOR
  [kèm ref sẵn], GraphRAG forward-ref ch0, STAR-RAG [6]…); nguồn mới đánh số tạm
  `{{ch5-n}}` — **chưa** chạm [97]+ (tránh xung đột, map một lần đợt 3).
- Ghi DB: `c5-r1-finalize.mjs` guard idempotent + backup + rollback (khuôn ch3-r5).
- Văn phong: khuôn mục 6 cards-program-plan (đọc 2 câu trước/sau, câu mở nối ngữ nghĩa,
  không mở bằng nhãn, English toàn văn, 0 ký tự Việt/CJK).
- Đích: body ~5.500–6.500 từ · 12 mục liền mạch · Appendix ch5 dựng chú giải nguồn mới.

### ĐỢT 3 — Chốt đánh số References + Appendix (khuôn ch4 đợt 2)
- Gộp trùng 201 lượt trích → ước 25–35 nguồn mới → đánh **[97]+ liên tục**, đồng bộ
  References + chú giải Appendix + body trong MỘT lần ghi (khuôn map-một-lần
  `c3-r5-finalize.ts` — bài học rollback ch3).
- Verify: đánh số liên tục toàn sách không trùng thiếu · 0 trích treo · mọi chú giải
  khớp mục (khuôn cards-r7-verify A mở rộng số lượng).

### ĐỢT 4 — Rà biên tập viên toàn văn (khuôn ch4 đợt 4)
- Đối chiếu body với TỪNG bài trong 11 bài (worklist theo bài, ưu tiên C/V/T — content
  đặc thù / con số / table); dự kiến **~45–65 mục** (ch4: 42 mục/9 bài).
- Rà mọi con số (khuôn c3-r4-numcheck.mjs) — có lỗi số học → vá DB kèm guard.
- Card-check vòng 1: 11 hệ chính — ô F của card đợt 1 nào thiếu trong body → ghi vào
  worklist mở rộng đúng cụm.
- Soát chuyển tiếp ch4→ch5 (đã có "…from RAPTOR's recursive abstraction upward") và
  ch5→ch6 trong §5.12.

### ĐỢT 5 — Mở rộng A: summary trees & dòng HippoRAG (cụm core 6.730)
- Bài 1 (1.971) → giãn §5.1: cơ chế hierarchical retrieval, tree depth, domain, multi-
  hop, privacy/implementation, future · bài 8 (1.173) → §5.2: cây đệ quy RAPTOR,
  query-focused synthesis, so sánh flat, emerging alternatives · bài 2 (1.858) → §5.3:
  hippocampal indexing, PPR trong memory, multi-step perf, index construction cost,
  controversies · bài 10 (1.728) → §5.9: cơ chế PageRank + model understanding,
  trade-offs, so HippoRAG 1, non-parametric continual learning, limitations.
- Kèm các cụm ### con theo heading bài gốc (bài 1 có 8 heading, bài 2 có 8…).
- Đích: +2.700–3.200 từ (cụm A = 30,6% core).

### ĐỢT 6 — Mở rộng B: họ GraphRAG (cụm core 8.745 — nặng nhất)
- Bài 4 (1.919) → §5.4: giới hạn flat, multi-stage process, global sensemaking, cost vs
  performance, debates · bài 6 (1.778) → §5.5: two-tier (low/high level), hybrid
  retrieval, critical thresholds, cost-quality · bài 5 (1.780) → §5.6: on-demand
  community summarization, performance optimization, failure scenarios, so sánh truyền
  thống · bài 11 (3.268) → §5.7: multi-resolution architecture, mechanistic advantages,
  comparative knowledge, so sánh non-tree RAG (kèm RAG-Star/O1Replicant/KARP mức nguồn).
- Đích: +3.200–3.700 từ (cụm B = 39,8% core — 2 bài trục lớn).

### ĐỢT 7 — Mở rộng C: subgraph, memory, Silent Cascade (cụm core 6.521)
- Bài 9 (1.369) → §5.8: GNN subgraph selection, ưu thế so PPR, cost thresholds, hybrid ·
  bài 7 (1.421) → §5.10: evolution LLM memory, hierarchical organization, khác nhau
  MemGPT/Letta · Mem0 · Zep/Graphiti, single-user suitability · bài 3 (3.731) → §5.11:
  challenge error propagation, mechanisms, temporal-causal consistency, hybrid
  verification, controversies, future — bài lớn nhất chương, mục §5.11 sẽ dài nhất.
- Đích: +2.400–2.900 từ (cụm C = 29,6% core).

### ĐỢT 8 — Card-check + rà lặp chéo + probes chống tụt (khuôn Phase 7 thu nhỏ)
- Rerun gap-scan ch5 (±700 + cấp mục §): 11 hệ chính mức **3** hoặc ô N hợp lệ — không
  hệ nào tụt sau giãn; đối chiếu trước/sau card nội bộ (khuôn cards-r7-gapdiff).
- Rà lặp chéo: shingle 10-từ ch5 × ch0–ch3 (GraphRAG xuất hiện cả ch0 — ch0 giữ brief,
  cụm nguyên văn chỉ 1 lần ở card chính ch5; STAR-RAG 28%/22% tiền lệ Phase 7; TriRAG/
  KG-Anchored/Talk2Doc tham chiếu không lặp attribution).
- Probes chống tụt: mọi mảnh chèn đợt 2–7 còn đúng 1 lần (khuôn cards-r7-verify C).
- Vá lặp nếu có (guard idempotent + backup + rollback, khuôn cards-r7-patch).

### ĐỢT 9 — Chốt chương
- Verify tổng thể khuôn chốt 8 bước (refs liên tục · 0 trích treo toàn chương · chú
  giải khớp · render marked sạch · 0 ký tự Việt/CJK · 12 mục §5.1–5.12 nguyên vẹn · số
  từ cuối · preface/thương hiệu không đụng).
- Đo lại tỷ lệ giữ nguyên liệu (đích 43–47% toàn bộ; lệch → giải trình theo nguyên tắc
  "nội dung quyết định" như ch4).
- KHÔNG xuất bản thử PDF/EPUB (giữ chỉ thị TB). Commit tư liệu toàn chương + push
  origin + xác minh GitHub API + báo cáo TB kèm bảng card 11 hệ trước/sau.

---

## 6. CÁCH ĐẢM BẢO "ĐỦ 15 CARD MỌI HỆ" (chuẩn system-cards-checklist.md)

1. **Lập trước**: đợt 1 dựng card nội bộ 15 ô × 11 hệ chính từ nguyên liệu 11 bài — ô
   rỗng vì nguồn → ghi "nguồn không hỗ trợ" để verify sau không đòi (bài học Phase 0:
   LazyGraphRAG bị bỏ W10 vì 0 evidence ở 26 bài CŨ — nay có bài gốc riêng nên chính
   thức vào diện card chính).
2. **Viết theo card**: đợt 2 mọi tiêu chí nguồn còn hỗ trợ có nội dung tương xứng tại
   mục chủ đề ngay vòng đầu (mục 7 quy trình chương 5+ — ch5 là chương đầu áp dụng đầy
   đủ "viết theo card từ đầu" thay vì "viết mỏi rồi vá card" như ch0–3).
3. **Kiểm 3 lớp**: card-check vòng 1 (đợt 4) → đối chiếu worklist 3 cụm khi mở rộng
   (đợt 5–7) → gap-scan chốt + phân loại ô N (đợt 8). Mức đích: 11 hệ chính mức 3;
   hệ phụ (GRAG, RAG-Star, O1Replicant, KARP, Leiden, Letta, Graphiti) mức 1–2 câu
   cơ chế đúng mức nguồn.
4. **Cross-chapter không lặp**: mỗi mảng card viết đúng 1 lần tại mục chủ đề ch5; mọi
   lần nhắc ở chương khác giữ nguyên tham chiếu ngắn hiện có (GraphRAG ch0 brief —
   đã ghi "card sâu ch5"; STAR-RAG, TriRAG, KG-Anchored, Talk2Doc, ToG 2.0, Document
   GraphRAG giữ card chính chương cũ).
5. **Không đụng đánh số cũ**: 100% tái dùng [1]–[96]; nguồn mới chỉ vào khi nguyên
   liệu 11 bài thực sự cần → dồn [97]+ một lần duy nhất (đợt 3).

---

## 7. NGUYÊN TẮC CHỐT (theo chỉ thị TB ch3/ch4)

1. Không chẩn độ dài theo chương khác — mốc 43–47% là tham chiếu kỹ thuật band
   chương trước, độ dài cuối do nội dung quyết định.
2. Chiều sâu khai thác là trọng tâm: khối đặc thù mỗi bài (cơ chế / chi phí / domain /
   tranh cãi / hướng tương lai) triển khai thật, không điểm danh 1 câu; mọi con số đặc
   thù có mặt và đã đối chiếu nguồn.
3. Không nhồi nguồn ngoài phạm vi; không bịa ô card thiếu nguồn (ghi N hợp lệ).
4. Mỗi đợt độc lập trọn 1 phiên (dump → draft → finalize guard idempotent → verify →
   key-map → commit → push → báo cáo TB trước khi sang đợt kế) — không gộp đợt.
5. Script ghi DB đều có guard idempotent + backup + rollback (khuôn c3-r5/c4-r5);
  tư liệu + key-map ghi đợt + ngày; key-map ch5 lập `c5-key-map.md`.

---

## 8. CHECKLIST THEO DÕI

- [ ] Đợt 1 — rà nguyên liệu + card nội bộ 11 hệ + worklist 3 cụm (chưa ghi DB)
- [ ] Đợt 2 — body 12 mục §5.1–§5.12 theo card, ~5.500–6.500 từ
- [ ] Đợt 3 — dồn số [97]+ một lần, verify đánh số
- [ ] Đợt 4 — rà biên tập viên ~45–65 mục + numcheck + card-check vòng 1
- [ ] Đợt 5 — mở rộng A +2.700–3.200 (summary trees & HippoRAG)
- [ ] Đợt 6 — mở rộng B +3.200–3.700 (họ GraphRAG)
- [ ] Đợt 7 — mở rộng C +2.400–2.900 (subgraph, memory, Silent Cascade)
- [ ] Đợt 8 — gap-scan 11 hệ + rà lặp chéo + probes chống tụt
- [ ] Đợt 9 — verify tổng thể 10/10 · đo tỷ lệ cuối · commit · push · báo cáo TB

*Tiếp theo: TB duyệt kế hoạch → ra lệnh "Tiến hành đợt 1". Khuôn 9 đợt này cũng là
mặc định cho 4 chương còn lại (ch6 Self-Reflection 9 bài · ch7 Routers 12 bài · ch8
Measuring 6 bài · ch9 Security 3 bài — chỉ tách/ghép mở rộng theo đo đạc thực tế
tương tự `c5-plan-measure.mjs`).*
