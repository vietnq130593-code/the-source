# CHƯƠNG 5 — SUMMARY TREES & KNOWLEDGE GRAPHS: KẾ HOẠCH CHIA ĐỢT v2 (KHOÁN 18.000–21.000)

Ngày 14/12/2026 · **BẢN v2** thay bản v1 cùng ngày (commit 6089824, địch 12.900–14.200)
sau chỉ thị TB: *"nên review lại — địch 12.900–14.200 rơi rớt hơi nhiều; khoán 18.000–
21.000 toàn chương, cao hơn mức trần cũng được nhưng thấp hơn mức sàn KHÔNG được; có thể
tăng số đợt lên; đảm bảo các hệ đủ số lượng lẫn chiều sâu; chương này có một loạt hệ lớn
nhỏ"*. Chương "Summary Trees & Knowledge Graphs" (chapterId
`39d8dddf-f073-44fd-b44a-804384e22be1`, hiển thị Chapter 5, heading §5.x), body hiện 0 từ.

Số liệu nguyên liệu GIỮ NGUYÊN từ đo thực tế 14/12 (`c5-plan-measure.mjs` +
`c5-plan-extra.mjs`): 11 bài gốc core **21.996** / toàn bộ **30.054** — nguyên liệu nặng
nhất sách; 201 lượt trích (sau gộp ước 25–35 nguồn mới [97]+); 11 hệ chính (nhiều nhất
sách: ch2/ch3 mỗi chương 9). Mọi con số phân bổ dưới đây là tính lại từ đúng các số đo đó.

---

## 1. KẾT LUẬN — 12 ĐỢT (+ ĐỢT 11b BẮT BUỘC NẾU CHẠM CỔNG SÀN)

| đợt | tên | băng đợt (từ) | body sau đợt |
|---|---|---|---|
| 1 | Rà nguyên liệu + **card nội bộ 15 ô × 11 hệ chính** + worklist gắn đích từ từng khối | 0 (chưa ghi DB) | 0 |
| 2 | Biên tập hợp nhất 11 bài → body 12 mục §5.1–§5.12 viết THEO card (baseline mọi ô nguồn hỗ trợ) | 5.500–6.500 | 5.500–6.500 |
| 3 | Chốt đánh số References + Appendix — nguồn mới dồn [97]+, map MỘT lần | ±0 | 5.500–6.500 |
| 4 | Rà biên tập viên toàn văn 11 bài (~60–85 mục) + numcheck + card-check vòng 1 | +0–300 | 5.500–6.800 |
| 5 | **Mở rộng 1 — Cây tóm tắt**: §5.1 (bài 1) + §5.2 RAPTOR (bài 8) — core cụm 3.144 | +2.200–2.600 | 7.700–9.400 |
| 6 | **Mở rộng 2 — Dòng HippoRAG**: §5.3 (bài 2) + §5.9 HippoRAG 2 (bài 10) — core cụm 3.586 | +2.200–2.600 | 9.900–12.000 |
| 7 | **Mở rộng 3 — Họ GraphRAG**: §5.4 (bài 4) + §5.5 LightRAG (bài 6) + §5.6 LazyGraphRAG (bài 5) — core cụm 5.477 | +3.100–3.500 | 13.000–15.500 |
| 8 | **Mở rộng 4 — SiReRAG**: §5.7 (bài 11 + 3 pipeline RAG-Star/O1Replicant/KARP) — core cụm 3.268 | +1.900–2.400 | 14.900–17.900 |
| 9 | **Mở rộng 5 — Chọn cơ chế query-time + bộ nhớ phân cấp**: §5.8 GNN/PPR (bài 9) + §5.10 MemGPT/Mem0/Zep (bài 7) — core cụm 2.790 | +1.700–2.100 | 16.600–20.000 |
| 10 | **Mở rộng 6 — Silent Cascade + chốt chương**: §5.11 (bài 3) + §5.12 — core cụm 3.731 | +2.500–2.900 | **19.100–22.900** |
| 11 | **Cổng sàn** + card-check vòng 2 + gap-scan 11 hệ + rà lặp chéo + probes: ĐO body — <18.000 → **đợt 11b 补 bắt buộc**; 18.000–19.100 → 补 nhẹ về đích thiết kế | +0 (hoặc 补) | **≥ 18.000 (sàn cứng)** |
| 12 | Chốt chương: verify tổng thể, đo tỷ lệ cuối, commit, push, báo cáo TB kèm bảng đích/đạt từng mục + card 11 hệ | ±0 | 19.100–22.900+ |

So v1: vẫn giữ nguyên khung quy trình đã chứng minh (card trước khi viết body · map-một-
lần · rà biên tập viên · mở rộng theo cụm · gap-scan · chốt), thay 3 điểm theo khoán:
**(a)** địch 12.900–14.200 → **18.000–21.000**; **(b)** 3 đợt mở rộng → **6 đợt** (mở
rộng gần gấp đôi: v1 +8.300–9.800 → v2 +13.600–16.100); **(c)** thêm **cổng sàn cứng** ở
đợt 11 — điểm khác biệt quản trị: ch1–4 để "nội dung quyết định" tự do trong band, ch5 sàn
18.000 là ràng buộc tuyệt đối theo chỉ thị TB. KHÔNG đợt xuất bản thử PDF/EPUB (giữ chỉ
thị TB từ đợt 6 ch3).

---

## 2. KHOÁN MỚI ĐỐI CHIẾU SỐ LIỆU THỰC ĐO

### 2.1 Band chương trước — CHỈ CÒN GIÁ TRỊ THAM CHIẾU (đo lại 14/12)

| chương | body (từ) | bài | core (từ) | toàn bộ (từ) | giữ core | giữ toàn bộ |
|---|---|---|---|---|---|---|
| Ch0 The RAG Evolution Map | 7.184 | 5 | 8.377 | 11.975 | 85,8% | 60,0% |
| Ch1 Query Transformation | 6.357 | 7 | 11.794 | 14.875 | 53,9% | 42,7% |
| Ch2 Fusion & Rerank | 11.321 | 11 | 19.583 | 24.070 | 57,8% | 47,0% |
| Ch3 Retrieval Units | 12.346 | 10 | 22.795 | 28.323 | 54,2% | 43,6% |

Band 3 chương chủ đề cũ: 42,7–47,0% thước toàn bộ · 53,9–57,8% thước core — v1 đã chốt
địch theo band này (44–46% toàn bộ = 12.900–14.200). **Khoán 18.000–21.000 chủ đích vượt
band** (theo đúng chỉ thị TB "rơi rớt hơi nhiều"): ch5 triển khai gần trọn khối đặc thù
11 bài thay vì chưng cất như ch1–3. Band giữ lại ở đây chỉ để biết ch5 vượt bao nhiêu và
giải trình cuối chương.

### 2.2 Khoán → tỷ lệ giữ nguyên liệu

| mốc | body (từ) | % core (21.996) | % toàn bộ (30.054) | tính chất |
|---|---|---|---|---|
| **Sàn khoán** | **18.000** | **81,8%** | **59,9%** | CỨNG — không được xuống dưới |
| Trần khoán | 21.000 | 95,5% | 69,9% | mềm — vượt được |
| Đích thiết kế (băng 12 đợt) | 19.100–22.900 | 86,8–104,1% | 63,6–76,2% | sàn dư biên +1.100 |
| Phân bổ 12 mục (mục 2.3) | 20.100–22.500 | 91–102% | 66,9–74,9% | tâm ~21.300 |

Ghi chú tính khả thi: body > core là bình thường ở mức triển khai trọn — văn body gồm
nội dung đặc thù chuyển ngữ + văn kết nối của sách (mở mục, so sánh chéo hệ, transition
Intervention Map), nên mỗi khối nguồn 100 từ thường ra 90–120 từ body. Mức 81,8–95,5%
core tương ứng triển khai ~75–85% khối đặc thù mỗi bài + ~10–15% văn kết nối — **không
cần nguồn mới nào ngoài 11 bài đã có**; độ phủ tăng chứ nguyên liệu không đổi.

### 2.3 Phân bổ đích 12 mục (căn cắt theo core từng bài — đây là đích CHIỀU SÂU từng hệ)

| mục | hệ chủ đạo (bài nuôi) | core | đích cuối (từ) | ~% core |
|---|---|---|---|---|
| §5.1 | Tổng quan hierarchical retrieval (bài 1) | 1.971 | 1.900–2.100 | 96–107% |
| §5.2 | RAPTOR (bài 8) | 1.173 | 1.100–1.300 | 94–111% |
| §5.3 | HippoRAG 1 (bài 2) | 1.858 | 1.650–1.850 | 89–99% |
| §5.4 | GraphRAG (bài 4) | 1.919 | 1.650–1.850 | 86–96% |
| §5.5 | LightRAG (bài 6) | 1.778 | 1.500–1.700 | 84–96% |
| §5.6 | LazyGraphRAG (bài 5) | 1.780 | 1.500–1.700 | 84–96% |
| §5.7 | SiReRAG + RAG-Star/O1Replicant/KARP (bài 11) | 3.268 | 2.900–3.100 | 89–95% |
| §5.8 | GNN vs PPR chọn subgraph (bài 9) | 1.369 | 1.200–1.400 | 88–102% |
| §5.9 | HippoRAG 2 (bài 10) | 1.728 | 1.550–1.750 | 90–101% |
| §5.10 | MemGPT/Letta · Mem0 · Zep/Graphiti (bài 7) | 1.421 | 1.250–1.450 | 88–102% |
| §5.11 | Silent Cascade (bài 3) | 3.731 | 3.400–3.600 | 91–97% |
| §5.12 | Chốt + transition ch6 | — | 500–700 | — |
| | **TỔNG** | **21.996** | **20.100–22.500** | ~91–102% |

Cơ chế đạt độ sâu: mỗi bài gốc có ~8 heading con → mỗi heading có cụm `###` tương ứng
trong body **≥150–250 từ khi nguồn hỗ trợ** (ước ~85–95 khối ### toàn chương), mọi con số
đặc thù + bảng + trace của bài có mặt và đã đối chiếu; các mục §5.7/§5.11 dài nhất chương
vì 2 bài trục (3.268/3.731) phải triển khai gần trọn — đúng yêu cầu "đủ cả số lượng lẫn
chiều sâu" cho hệ lớn, hệ nhỏ có mục/đoạn đúng mức nguồn.

### 2.4 Mật độ hệ + phân tầng xử lý (thước "một loạt hệ lớn nhỏ")

Đếm tên trong 11 bài: GraphRAG 106 · SiReRAG 100 · HippoRAG 57 · RAPTOR 48 · GNN 47 ·
LightRAG 45 · PageRank 40 · LazyGraphRAG 29 · MemGPT/Letta 7+7 · Mem0 7 · Zep/Graphiti
6+6 · PPR 16 · GRAG 15 · community detection 9 · Leiden 5 · Random Walk 3.

| tầng | hệ | mức xử lý ở ch5 |
|---|---|---|
| **Card chính (11 hệ)** | RAPTOR · HippoRAG 1 · HippoRAG 2 · GraphRAG · LightRAG · LazyGraphRAG · SiReRAG · GNN-vs-PPR subgraph · MemGPT/Letta · Mem0 · Zep/Graphiti | mục § riêng + card 15 ô (system-cards-checklist.md) mức **3** hoặc ô N hợp lệ; đích từ theo bảng 2.3 |
| **Tầng đoạn (hệ phụ có nguồn trong 11 bài)** | GRAG (15 nhắc) · RAG-Star · O1Replicant · KARP (3 pipeline SiReRAG) · Leiden/community detection · PPR · Random Walk · Letta · Graphiti | mức tối đa nguồn cho phép theo checklist ("hệ phụ ít nhất đủ các mục nguồn còn hỗ trợ"): 1–5 câu đến 1 đoạn cơ chế đầy đủ, nằm đúng mục chủ đề (GRAG §5.4/§5.6 · pipeline §5.7 · Leiden §5.4–5.6 · PPR/Random Walk §5.8/§5.9 · Letta/Graphiti §5.10) |
| **Tầng tham chiếu (không lặp chương khác)** | STAR-RAG [6] · TriRAG · KG-Anchored · Talk2Doc · ToG 2.0 · Document GraphRAG · HybridRAG · CommunityKG-RAG · mmRAG · GraphRAG-ch0-brief | giữ nguyên tham chiếu ngắn hiện có; card chính nằm chương cũ/ch0 — rà lặp chéo đợt 11 |

---

## 3. VÌ SAO 12 ĐỢT — 4 LUẬN ĐIỂM

1. **Định lượng buộc tách 6 đợt mở rộng.** Khoán đòi mở rộng +13.600–16.100 trên nền
   skeleton ~6.000 (v1 chỉ +8.300–9.800). Công suất 1 đợt đã kiểm chứng: ch3 từng +4.110
   nhưng tái diễn sự cố rollback; ch4 đợt 5/6 chạy +3.700–4.100; kế hoạch an toàn đặt
   trần **≤3.500/đợt**. 13.600 / 3.500 = 3,9 → tối thiểu 4; chốt **6 đợt** (+1.700 đến
   +3.500, trung bình ~2.300–2.700) để mỗi cụm chất liệu gói trọn 1 phiên, có biên thở
   cho verify + đánh số + commit, không đè 3 bài trục vào cùng đợt (rủi ro "quá tải ngữ
   cảnh dẫn thiếu sót" — bài học Phase 0).
2. **6 cụm tách theo cặp bài tự nhiên, không đè chất liệu:** (1) bài 1+8 — cây tổ chức &
   đệ quy; (2) bài 2+10 — dòng HippoRAG v1→v2 (viết 2 mục §5.3/§5.9 chung 1 phiên để so
   sánh 2 thế hệ trọn vẹn); (3) bài 4+6+5 — họ GraphRAG theo trục giá-trị/hoá đơn, 3 bài
   cỡ trung chia đều +1.000–1.200/mục; (4) bài 11 — SiReRAG + 3 pipeline con; (5) bài 9+7
   — hai bài "so sánh chọn cơ chế" (GNN vs PPR · MemGPT vs Mem0 vs Zep) đúng tính chất
   cặp; (6) bài 3 — Silent Cascade, bài lớn nhất chương, viết mục dài nhất kèm §5.12 chốt.
   Tổng 6 cụm = đúng 21.996 core, không bài nào bị xẻ giữa.
3. **Chuẩn card 15 điểm giữ khuôn v1:** card nội bộ TRƯỚC khi viết body (đợt 1 — quy trình
   chương 5+, cards-program-plan mục 7); viết theo card ngay vòng đầu (đợt 2); mở rộng
   theo ô F của từng cụm (đợt 5–10); gap-scan + card-check vòng 2 (đợt 11). Không phát
   minh quy trình mới — mọi bước theo khuôn đã chạy (Phase 0 · c4 đợt 4-6 · Phase 7 · 7H).
4. **Cổng sàn là điểm kiểm soát mới buộc phải có:** vì sàn 18.000 cứng, đợt 11 đo body
   trước khi chốt — thiếu là 衜 (đợt 11b, 1 phiên riêng từ worklist còn lại) chứ không
   để hụt sàn rồi giải trình. Đây là khác biệt quản trị so với ch1–4 ("nội dung quyết
   định" tự do trong band).

**Phương án đã cân nhắc và loại:**
- *9 đợt (v1):* địch 12.900–14.200 < sàn khoán 18.000 → loại trực tiếp theo chỉ thị.
- *10 đợt (mở rộng 5 đợt ~+2.700–3.200):* buộc ghép 2 cụm có bài trục — hoặc họ GraphRAG
  5.477 core + SiReRAG 3.268 core chạm ~8.700 core/phiên, hoặc HippoRAG + Silent Cascade
  ~7.300 — đúng rủi ro quá tải Phase 0 đã cảnh báo.
- *14+ đợt (mở rộng 8 đợt ~+1.700):* mỗi đợt lép, chi phí verify + commit + báo cáo tăng
  không tương xứng; v1 từng loại phương án 11 đợt vì lý do này — v2 khác ở chỗ TỔNG khối
  mở rộng tăng 1,64× nên 6 đợt vẫn đày phiên (trung bình +2.300–2.700 ≈ bằng đợt mở rộng
  của chính v1), số đợt tăng vì khối việc tăng, không phải cắt nhỏ cho có.
- *Nâng skeleton đợt 2 lên 7.500–8.500 để bớt đợt mở rộng:* đợt 1 các chương cũ đã chạy
  ~5.500–6.500 là trần ổn định của 1 phiên viết mới + verify; cố viết dày hơn vòng đầu
  đúng lối "viết mỏi rồi vá" mà chương 5 đang bỏ đi.

---

## 4. CẤU TRÚC 12 MỤC (giữ nguyên v1 — chuẩn giọng heading sách)

Mở "The Structure Problem", khép "The Rest of the Intervention Map"; thứ tự: vấn đề tổ
chức (§5.1) → cây (§5.2) → đồ thị + PPR (§5.3) → họ GraphRAG (§5.4–5.7) → chọn subgraph
(§5.8) → HippoRAG 2 (§5.9) → bộ nhớ phân cấp (§5.10) → giới hạn tự động hoá đồ thị
(§5.11) → chốt mở sang ch6 Self-Reflection (transition ch0 §1.8 đã hứa). Bảng bài→mục,
heading đề xuất và đích từ từng mục: xem bảng 2.3 ở trên (v1 §4 nay gộp vào 2.3).

---

## 5. CHI TIẾT 12 ĐỢT

### ĐỢT 1 — Rà nguyên liệu + card nội bộ + worklist gắn đích (khuôn Phase 0 thu nhỏ)
- Đọc đủ 11 bài gốc (core 21.996 — dump `c5-r0-dump.mjs` khuôn c4-dump-articles.ts, backup
  trước mọi ghi DB).
- Lập **card nội bộ 15 ô × 11 hệ chính** (khuôn cards-internal.md, quy ước F/K/P/N/X):
  RAPTOR · HippoRAG 1 · HippoRAG 2 · GraphRAG · LightRAG · LazyGraphRAG · SiReRAG ·
  GNN-subgraph-selection · MemGPT/Letta · Mem0 · Zep/Graphiti. Mỗi ô: trích nguyên văn +
  vị trí bài, hoặc "nguồn không hỗ trợ" (không bịa).
- Hệ phụ tầng đoạn (mục 2.4): GRAG · RAG-Star · O1Replicant · KARP · Leiden/community
  detection · PPR · Random Walk — ghi mức tối đa nguồn.
- Cross-chapter quyết định trước: GraphRAG card CHÍNH ch5 (ch0 giữ brief); LazyGraphRAG
  nâng từ mức 1 (nay có bài gốc riêng 1.780 từ); RAPTOR/HippoRAG forward-ref ch0 → card
  chính ch5; STAR-RAG/TriRAG/KG-Anchored/Talk2Doc/ToG 2.0/Document GraphRAG giữ card
  chương cũ; RAG-Star/O1Replicant/KARP chỉ trong §5.7.
- Sinh worklist `c5-r0-worklist.md` khuôn c4-r4-restore-candidates.md nhưng **gắn đích từ
  từng khối** (mỗi heading con 11 bài → cụm ### đích + ước từ, tổng khớp bảng 2.3), tách
  sẵn 6 cụm cho đợt 5–10; chừa mục "dự trữ 补" cho đợt 11b (khối đặc thù nguồn còn dư
  sau khi phân bổ — ưu tiên con số/bảng/trace chưa dùng).
- Sản phẩm: cards-internal phần ch5 + worklist. KHÔNG đụng DB body.

### ĐỢT 2 — Biên tập hợp nhất 11 bài → body 12 mục (khuôn ch3/ch4 đợt 1)
- Viết §5.1–§5.12 **theo card**: mọi ô nguồn hỗ trợ có baseline ≥1 câu đúng mức ngay vòng
  đầu; hệ phụ tầng đoạn đạt mức câu cơ chế; 12 mục liền mạch.
- Đích 5.500–6.500 từ. 100% trích từ nguyên liệu 11 bài + tái dùng [1]–[96] khi trùng;
  nguồn mới đánh số tạm `{{ch5-n}}` — chưa chạm [97]+.
- Ghi DB: `c5-r1-finalize.mjs` guard idempotent + backup + rollback (khuôn c3-r5).
  Văn phong mục 6 cards-program-plan; English toàn văn; 0 ký tự Việt/CJK.

### ĐỢT 3 — Chốt đánh số [97]+ map MỘT lần (khuôn ch4 đợt 2 · c3-r5-finalize)
- Gộp trùng 201 lượt trích → 25–35 nguồn mới → đánh [97]+ liên tục, đồng bộ References +
  Appendix + body trong MỘT lần ghi. Verify: đánh số liên tục toàn sách, 0 trích treo,
  chú giải khớp.

### ĐỢT 4 — Rà biên tập viên toàn văn (khuôn ch4 đợt 4)
- Đối chiếu body HOÀN TẤT với TỪNG bài trong 11 bài — nay chuẩn đối chiếu là **đích bảng
  2.3**, không phải band cũ; dự kiến ~60–85 mục (v1: 45–65).
- Rà mọi con số (c3-r4-numcheck.mjs khuôn); card-check vòng 1: ô F nào thiếu → ghi
  worklist đúng cụm mở rộng; soát transition ch4→ch5 và §5.12→ch6.

### ĐỢT 5 — Mở rộng 1: cây tóm tắt (§5.1 + §5.2 · core 3.144)
- Bài 1 → §5.1: cơ chế hierarchical retrieval, tree depth, domain, multi-hop, privacy/
  implementation, future — đủ 8 heading gốc. Bài 8 → §5.2: cây đệ quy RAPTOR, query-
  focused synthesis, so sánh flat, emerging alternatives.
- Đích +2.200–2.600 (§5.1 lên ~1.900–2.100 · §5.2 lên ~1.100–1.300).

### ĐỢT 6 — Mở rộng 2: dòng HippoRAG (§5.3 + §5.9 · core 3.586)
- Bài 2 → §5.3: hippocampal indexing, PPR trong memory, multi-step perf, index
  construction cost, controversies. Bài 10 → §5.9: PageRank + model understanding,
  trade-offs, so HippoRAG 1 (viết chung phiên để so 2 thế hệ trọn), non-parametric
  continual learning, limitations.
- Đích +2.200–2.600 (§5.3 ~1.650–1.850 · §5.9 ~1.550–1.750).

### ĐỢT 7 — Mở rộng 3: họ GraphRAG (§5.4 + §5.5 + §5.6 · core 5.477 — nặng nhất)
- Bài 4 → §5.4: giới hạn flat, multi-stage process, global sensemaking, cost vs
  performance, debates. Bài 6 → §5.5: two-tier, hybrid retrieval, critical thresholds,
  cost-quality. Bài 5 → §5.6: on-demand community summarization, performance
  optimization, failure scenarios, so sánh truyền thống. Kèm GRAG + Leiden/community
  detection mức tầng đoạn đúng vị trí.
- Đích +3.100–3.500 (mỗi mục +1.000–1.200 — 3 bài cỡ trung, không quá trần 3.500).

### ĐỢT 8 — Mở rộng 4: SiReRAG (§5.7 · core 3.268)
- Bài 11 → §5.7: multi-resolution architecture, mechanistic advantages, comparative
  knowledge, so sánh non-tree RAG; 3 pipeline RAG-Star/O1Replicant/KARP mỗi pipeline 1
  đoạn cơ chế (mục 2.4 tầng đoạn).
- Đích +1.900–2.400 (§5.7 lên ~2.900–3.100 — mục dài thứ nhì chương).

### ĐỢT 9 — Mở rộng 5: chọn cơ chế + bộ nhớ phân cấp (§5.8 + §5.10 · core 2.790)
- Bài 9 → §5.8: GNN subgraph selection vs PPR, precision-computational trade-offs, cost
  thresholds, hybrid. Bài 7 → §5.10: evolution LLM memory, hierarchical organization,
  khác nhau MemGPT/Letta · Mem0 · Zep/Graphiti, single-user suitability (bài 7 vốn so
  sánh với HippoRAG — bắt cầu §5.3/§5.9).
- Đích +1.700–2.100 (§5.8 ~1.200–1.400 · §5.10 ~1.250–1.450).

### ĐỢT 10 — Mở rộng 6: Silent Cascade + chốt (§5.11 + §5.12 · core 3.731)
- Bài 3 → §5.11: challenge error propagation, mechanisms, temporal-causal consistency,
  hybrid verification, controversies, future — bài lớn nhất chương, mục dài nhất
  (3.400–3.600). §5.12 → chốt Intervention Map + transition ch6, mở rộng lên 500–700.
- Đích +2.500–2.900. **Sau đợt này body phải ≥ 19.100** (băng kế hoạch; sàn khoán 18.000
  vẫn được cổng đợt 11 bảo hộ).

### ĐỢT 11 — CỔNG SÀN + card-check vòng 2 + rà lặp chéo + probes (khuôn Phase 7 thu nhỏ)
- **Cổng sàn:** đo body — <18.000 → **đợt 11b 补 bắt buộc** (1 phiên riêng, chèn khối dự
  trữ worklist theo đúng quy trình guard + verify, đích đưa về ≥19.000); 18.000–19.100 →
  衜 nhẹ về đích thiết kế. Không đóng chương khi dưới sàn — ràng buộc tuyệt đối.
- Gap-scan 11 hệ (±700 + cấp mục §): mức 3 hoặc N hợp lệ, không hệ tụt sau giãn.
- Rà lặp chéo ch0–ch3 (shingle 10-từ; GraphRAG ch0 giữ brief; STAR-RAG [6] tiền lệ
  Phase 7; TriRAG/KG-Anchored/Talk2Doc tham chiếu không lặp attribution).
- Probes chống tụt: mọi mảnh đợt 2–10 còn đúng 1 lần. Vá lặp nếu có (guard + backup +
  rollback, khuôn cards-r7-patch).

### ĐỢT 12 — Chốt chương
- Verify tổng thể khuôn chốt 8 bước (refs liên tục · 0 trích treo · chú giải khớp ·
  render marked sạch · 0 ký tự Việt/CJK · 12 mục nguyên vẹn · số từ cuối · preface/
  thương hiệu không đụng).
- Đo tỷ lệ cuối: % core/toàn bộ, đối chiếu bảng đích 2.3 từng mục (đạt/hụt/vượt), giải
  trình theo khoán — sàn đạt ở mức nào, trần vượt bao nhiêu.
- KHÔNG xuất bản thử PDF/EPUB. Commit tư liệu toàn chương + push origin + xác minh
  GitHub API + báo cáo TB kèm bảng card 11 hệ trước/sau + bảng đích/đạt 12 mục.

---

## 6. ĐẢM BẢO "ĐỦ 15 CARD MỌI HỆ LỚN NHỎ" (chuẩn system-cards-checklist.md)

1. **Lập trước** (đợt 1): card 15 ô × 11 hệ chính; ô thiếu nguồn ghi "nguồn không hỗ
   trợ" — verify sau không đòi (bài học LazyGraphRAG Phase 0).
2. **Viết theo card** (đợt 2): mọi ô nguồn hỗ trợ có baseline ngay vòng đầu.
3. **Mở rộng theo ô** (đợt 5–10): mỗi cụm triển khai trọn các ô F của các hệ trong cụm
   đến đích bảng 2.3; hệ lớn (SiReRAG, Silent Cascade) có đợt riêng.
4. **Hệ nhỏ — tầng đoạn đúng mức tối đa nguồn** (GRAG, RAG-Star, O1Replicant, KARP,
   Leiden, community detection, PPR, Random Walk, Letta, Graphiti): theo checklist
   "hệ phụ ít nhất đủ các mục nguồn còn hỗ trợ" — không bịa, không điểm danh suông.
5. **Kiểm 3 lớp:** card-check vòng 1 (đợt 4) → mở rộng đối chiếu worklist (đợt 5–10) →
   gap-scan + card-check vòng 2 + cổng sàn (đợt 11).
6. **Cross-chapter không lặp, không đụng đánh số:** mỗi mảng card viết đúng 1 lần ở ch5;
   [1]–[96] tái dùng 100%; nguồn mới chỉ [97]+ một lần (đợt 3).

---

## 7. NGUYÊN TẮC CHỐT (theo chỉ thị TB ch3/ch4 + khoán mới)

1. **Khoán quản độ dài ch5:** sàn 18.000 cứng (cổng đợt 11), trần 21.000 mềm (vượt được);
   băng từng đợt là ước vận hành — điểm rơi cuối do nội dung quyết định NHƯNG không được
   xuống dưới sàn. Khác ch1–4: band chương trước chỉ còn tham chiếu kỹ thuật.
2. Chiều sâu là trọng tâm: mọi heading con bài gốc có cụm ### tương ứng khi nguồn hỗ
   trợ; mọi con số đặc thù có mặt và đã đối chiếu; không điểm danh 1 câu cho hệ chính.
3. Không nhồi nguồn ngoài phạm vi; không bịa ô card thiếu nguồn (ghi N hợp lệ).
4. Mỗi đợt độc lập trọn 1 phiên (dump → draft → finalize guard idempotent → verify →
   key-map → commit → push → báo cáo TB trước khi sang đợt kế) — không gộp đợt.
5. Script ghi DB đều có guard idempotent + backup + rollback (khuôn c3-r5/c4-r5); tư
   liệu + key-map ghi đợt + ngày (`c5-key-map.md`).
6. Mỗi đợt mở rộng đo body ngay trong verify và báo cáo số đạt/băng — phát hiện trượt
   sớm, không dồn về cuối.

---

## 8. CHECKLIST THEO DÕI

- [x] Đợt 1 — rà nguyên liệu + card 11 hệ + worklist gắn đích từ (chưa ghi DB)
- [x] Đợt 2 — body 12 mục theo card, 5.500–6.500 (thực 6.375)
- [x] Đợt 3 — dồn [97]+ một lần (12 nguồn mới [97]–[108] · 37 lượt map), verify đánh số 49 PASS
- [x] Đợt 4 — rà biên tập viên 219 điểm + numcheck 70 số (0 bịa) + vá P1–P6 + card-check vòng 1 126/127
- [x] Đợt 5 — mở rộng 1: cây tóm tắt +2.200–2.600 (thực +2.231 → 8.606)
- [x] Đợt 6 — mở rộng 2: dòng HippoRAG +2.200–2.600 (thực +2.326 → 10.932)
- [x] Đợt 7 — mở rộng 3: họ GraphRAG +3.100–3.500 (thực +2.928 → 13.860)
- [x] Đợt 8 — mở rộng 4: SiReRAG +1.900–2.400 (thực +2.472 → 16.332)
- [x] Đợt 9 — mở rộng 5: GNN/PPR + Mem hierarchies +1.700–2.100 (thực +1.756 → 18.088 — VƯỢT SÀN 18.000 sớm 2 đợt)
- [x] Đợt 10 — mở rộng 6: Silent Cascade + chốt +2.500–2.900 (thực +2.932 → **21.020** — 12/12 mục đạt band bảng 2.3; băng đích 19.100–22.900 ĐẠT; sàn khoán vượt +3.020; trần 21.000 vượt +20 — mềm)
- [x] Đợt 11 — cổng sàn ≥18.000 (ĐẠT SỚM 21.020 — không cần 11b 补) + gap-scan 11 hệ + rà lặp chéo + probes + card-check vòng 2 (15/12: 93 PASS / 0 FAIL — gap-scan 50 ô F flag adjudication đạt + 15 ô N hợp lệ · 0 shingle 10-từ chéo ch0–ch3 · mảnh A–F 312/312 + mảnh dài đúng 1 lần 212/212 · ch0–ch3 nguyên vẹn · 0 vá DB · khoán dự trữ cụm F giữ nguyên)
- [x] Đợt 12 — chốt chương (15/12: c5-r12-final-verify.mjs 50 PASS / 0 FAIL — khuôn chốt 8 bước đủ: refs 108 liên tục · 0 trích treo toàn sách · 108 chú giải khớp · render marked 8 section · 0 Việt/CJK · 12 mục nguyên vẹn · 21.020 từ · preface 929 nguyên vẹn · sạch The Source · khóa hồi quy đợt 11 đủ (CARD 38/38 + N-artifact 8/8 + P1–P6 + 4 deferred + 12 REG + 12 hệ có tên) · tỷ lệ cuối 95,6% core / 69,9% toàn bộ · sàn +3.020 · trần mềm +20 · bảng đích/đạt 12/12 ĐẠT 0 hụt 0 vượt · KHÔNG xuất bản thử PDF/EPUB · commit + push + xác minh GitHub API + báo cáo TB bảng card 11 hệ trước/sau)

*Tiếp theo: TB duyệt kế hoạch v2 → ra lệnh "Tiến hành đợt 1". Khuôn 12 đợt + cổng sàn
nay là mặc định cho 4 chương còn lại (ch6 Self-Reflection 9 bài · ch7 Routers 12 bài ·
ch8 Measuring 6 bài · ch9 Security 3 bài — mỗi chương vẫn đo đạc trước để đặt băng
khoán riêng theo cùng phương pháp `c5-plan-measure.mjs`).*
