# BÁO CÁO PHASE 0 — rà nguyên liệu + worklist + vệ sinh thương hiệu (12/12/2026)

Kèm theo cards-program-plan.md. Chưa ghi bất kỳ body chương nào (đúng phạm vi Phase 0);
duy nhất 2 ghi DB nhỏ ngoài body: preface (bỏ thương hiệu) + Book.description.

## 1. Việc đã làm

1. **Dump nguyên liệu đủ 26 bài gốc** — ch0 5 bài 11.975 từ (cards-ch0-articles.txt) ·
   ch1 5 bài 11.853 (cards-ch1-articles.txt) · ch2 7 bài 15.007 (c3-bodies.txt cũ) ·
   ch3 9 bài 21.968 (c4-bodies.txt cũ). Script cards-r0-dump-articles.mjs.
2. **Quét nguồn hỗ trợ 15 tiêu chí** từng hệ (cards-source-scan.mjs →
   cards-source-support.md): mỗi hệ — bài nhắc nào (đếm + title-hit), 15 ô marker ±800
   ký tự hoặc toàn bài (title/≥3 nhắc), evidence 60 ký tự từng ô.
3. **Card nội bộ 45 hệ** (cards-internal.md): bản đối chiếu body-gap × nguồn-hỗ trợ ×
   chú giải — mỗi hệ 15 ô F/K/P/N/X + nguồn chính. Đây là "chữ ký" verify Phase 1-6.
4. **6 worklist chèn chi tiết** (45 mục): cards-worklist-ch0.md (12 mục) · ch1 (6) ·
   ch2a (7) · ch2b (6) · ch3a (5) · ch3b (5) — mỗi mục: vị trí § + câu mốc anchor, tiêu
   chí cần bổ sung, nội dung câu sẽ viết, nguồn, ước từ.
5. **Vệ sinh thương hiệu** (cards-r0-brandfix.mjs, guard + backup + verify ĐẠT):
   preface câu 1 "…a working research system called **The Source** —…" → "…a working
   research system of my own —…" · câu 2 "The Source's agent workforce" → "The system's
   agent workforce" · Book.description "hiện thực trong THE SOURCE" → "hiện thực từ kinh
   nghiệm vận hành". Verify: preface 929→929 từ, 0 "The Source", danh từ chung ("cited
   source") nguyên vẹn.

## 2. QUYẾT ĐỊNH CHẶT (đối chiếu khi verify mọi Phase)

1. **Tiêu chí 7 (prompt nguyên văn): N cho TẤT CẢ 45 hệ** — quét 26 bài gốc: 0 fenced
   block, 0 "prompt template"/"system prompt". Hệ có chiến lược prompting mô tả bằng văn
   xuôi nguồn → ô P: đúng 1 câu mô tả chiến lược (HyDE, step-back, decomposition,
   RankGPT), KHÔNG đặt dựng template. Nguyên tắc TB: không bịa.
2. **Band chương trình chốt lại: +2.840-3.375 từ** (cộng dồn 6 band Phase — ước mid
   3.015; chuẩn hoá ngày 13/12 sau khi rà lại số học; kế hoạch ước thô +8.000-15.000).
   Lý do đo được: đợt 5-8 đã lấp sẵn phần lớn cơ chế/số liệu (ô K chiếm đa số); phần
   card còn thiếu đúng vị trí tiêu chí 3 (2-pha offline/online) + 4 (trace theo query
   mẫu) + 15 (golden) + 12 (sweet spot) — vốn là các cụm 2-5 câu mỗi hệ, không phải
   khối lớn. Nguyên tắc giữ nguyên: nội dung quyết định — mọi ô F đều được lấp, không
   cắt xén gì; band chỉ là hoạch định.
3. **Phân tầng ownership cross-chapter** (Phase 7 rà lặp theo bảng này):
   - STAR-RAG: card chính ch2 §3.2 (đợt 8 W1) — ch0 chỉ +2 câu (W4).
   - mmRAG: card chính ch2 §3.3 (W2+W6) — ch1/ch2 chỉ +1 câu golden (ch2a W7).
   - CommunityKG-RAG: card chính ch2 §3.7 (W16) — ch0 chỉ +2 câu (W5).
   - TagRAG: card chính ch2 §3.6 (W18) — ch0 chỉ +1-2 câu 2-pha (W6).
   - ToR-RAG: đạt mức chú giải [75] sau đợt 8 W19 — KHÔNG thêm gì.
   - ToG 2.0/HiVe-Mem/MemOnce/bandit/De-TarDis/MiniMax/schema-matching/Document
     GraphRAG/HybridRAG/CobbleAI: card ở mức chú giải — 1-2 câu đúng nơi duy nhất.
4. **Hệ References-chưa-tên-trong-body** (Talk2Doc, TriRAG, SkinMind, MemFolder,
   PseudoAct, KG-Anchored, InfraRSI): giữ trích thuần — không ép đưa tên vào body
   (tránh name-drop mới); chỉ xử lý khi TB ra lệnh đợt riêng.
5. **Card sâu các hệ trụ cột** (GraphRAG, RAPTOR, HippoRAG, Self-RAG, CRAG, Adaptive-RAG,
   FLARE, RAGAS, LightRAG, MemGPT/Zep…): thuộc các chương 5-9 kế tiếp — quy trình mục 7
   cards-program-plan.md (lập card TRƯỚC khi viết body chương mới); 4 chương đầu chỉ vá
   đúng phần nguyên liệu 26 bài hiện có.

## 3. BẢNG MỨC HIỆN TẠI → MỨC ĐÍCH (thang 0-3 mục 3 cards-program-plan.md)

Mức 3 = mọi ô F đã lấp trong body; ô N hợp lệ (nguồn không hỗ trợ).

| Phase | hệ (mức hiện tại → đích) | việc |
|---|---|---|
| 1 ch0 | REALM/RETRO/FiD 2→3 · GraphRAG 2→3(2-pha) · STAR-RAG 2→3 · CommunityKG 1→3 · TagRAG 2→3 · ToG 2.0 1→3 · TruthfulRAG 2→3 · StructuGraphRAG 1→3 · LazyGraphRAG 1→3 · mKG-RAG 1→3 · MemOnce 1→3 | 12 mục · +530-610 |
| 2 ch1 | HyDE 2→3 · KG-rewriting 2→3 · step-back 2→3 · decomposition 2→3 · HybridRAG 1→3 · CobbleAI 1→3 | 6 mục · +545-645 |
| 3 ch2A | RRF 2→3 · weighted RRF 2→3 · cross-modal RRF 2→3 · hybrid determinants 2→3 · bandit 1→3 · De-TarDis 1→3 · mmRAG 2→3 | 7 mục · +540-660 |
| 4 ch2B | bi-/cross-encoder 2→3 · ColBERT/PLAID 2→3 · RankGPT/Zephyr/LLaMA 2→3 · TagRAG 2→3 · schema-matching 2→3 · MiniMax 1→3 | 6 mục · +490-620 |
| 5 ch3A | Dense X/PROPS 2→3 · document-level 2→3 · late chunking 2→3 · contextual retrieval 2→3 · context-augmented 2→3 | 5 mục · +405-465 |
| 6 ch3B | LongRAG 2→3 · MemoRAG 2→3 · ColPali/ColQwen 2→3 · Document GraphRAG 1→3 · HiVe-Mem 1→3 | 5 mục · +330-375 |
| 7 | rà chéo 4 chương + card-check tổng + chống lặp cross-chapter | verify-only |

**TỔNG: 41 mục · +2.840-3.375 từ (ước mid 3.015 — cộng dồn 6 band) · mọi hệ về mức 3
(đúng mức nguồn hỗ trợ; ô N hợp lệ ghi trong cards-internal.md).**

## 4. Tư liệu Phase 0 (10 file mới)

cards-r0-dump-articles.mjs · cards-ch0-articles.txt · cards-ch1-articles.txt ·
cards-source-scan.mjs · cards-source-support.md · cards-internal.md ·
cards-worklist-ch0/ch1/ch2a/ch2b/ch3a/ch3b.md (6 file) · cards-r0-brandfix.mjs ·
cards-r0-preface-backup.md · cards-r0-desc-backup.txt · cards-phase0-report.md (file này).

## 5. REVIEW WORKLIST 13/12/2026 (TB chỉ thị "review lại worklist trước")

7 script chỉ-đỌC (cards-r0-wlreview.mjs → wlreview7.mjs + cards-r0-wlverify-final.mjs),
kiểm 4 lớp trên body DB + 26 bài gốc dump:

1. **L1 anchor nguyên văn: 21/21 mảnh có sẵn match đúng 1 lần, đúng §** — không lỗi.
2. **Mapping bài gốc 26/26 khớp chủ đề từng W** (title đối chiếu A1-A9 từng chương);
   ch1#A2 mô tả cơ chế HyDE bằng văn xuôi không dùng tên — vẫn hợp lệ nguồn full.
3. **Refs cited 17/17 cặp** ([5]/[6]/[10]/[13]/[15]/[22]/[23]/[43]/[56]/[57]/[59]/[81]/
   [18]/[3]+[78]/[79]/[74]/[76]) đều có thật gần tên hệ trong body.
4. **Ước từ từng Phase cộng mid đều nằm trong band khai.**

Phát hiện + đã vá 6 worklist (tư liệu nội bộ, không đụng sách):

- **Vá 1 — ch2b-W1 khai sai §**: gloss bi-/cross-encoder "one vector per document"
  thực nằm ĐẦU §3.7 (không phải §3.6) — đã sửa khai §3.7.
- **Vá 2 — ch3b-W4 khai sai §**: "§4.2/§4.9 (2 nhắc)" sai đo — Document GraphRAG 2 nhắc
  thực ở §4.2 + §4.4 (§4.9 KHÔNG có) — đã đổi vị trí §4.2 + hoá anchor "lifted complex
  technical queries 22%" + ghi rõ câu sẵn đã có "manufacturing results + 22%" — câu chèn
  phải giải thích vì sao manufacturing là sweet spot, không lặp con số.
- **Vá 3 — trùng lặp TagRAG ch0-W6 ↔ ch2b-W4**: hai mục định chèn nội dung gần trùng
  ("tag tree dựng offline; query khớp tag trước") — ch0-W6 đổi khía cạnh chi phí-pha
  (chỉnh taxonomy = chi phí re-ingestion; query chỉ tag lookup rẻ), ch2b-W4 giữ cơ chế
  cascade (khớp tag trước khi rơi retrieval đắt). Hai câu không còn trùng văn/khía cạnh.
- **Vá 4 — hoá anchor 1x cho 16 mục còn mờ**: ch1 W2/W3/W4 · ch2a W2/W3/W4/W5/W7 ·
  ch2b W2/W3/W4/W5 · ch3a W1-W5 · ch3b W1/W2/W3/W4 — mỗi mục giờ có mảnh câu nguyên
  văn grep 1 lần (verify-final 42/42 anchor duy nhất, 0 lệch §).
- **Vá 5 — sửa 3 con số nhắc sai đo**: ch1 W3 12→10 (step-back) · ch1 W4 23→18
  (decomposition/sub-question) · ch2a W3 10→4 cross-modal +16 modality · ch3a W3 8→5
  (late chunking) · bỏ "BM25 8 nhắc" ch2a-W4 (đo §3.5 chỉ 1 nhắc).
- **Vá 6 — band tổng chuẩn hoá**: report cũ ghi +2.860-3.875 lệch số học — cộng dồn đúng
  6 band = +2.840-3.375 (mid 3.015).

Kết quả chốt: **6 worklist giờ tự bạn đầy đủ — mỗi mục có vị trí § + anchor nguyên văn
(1x) + tiêu chí + nội dung + nguồn + ước từ; Phase 1-6 triển khai không cần dò lại chỗ
chèn.** KHÔNG ghi body chương nào (đúng phạm vi — chỉ tư liệu scripts/tmp).

## 6. TRẠNG THÁI

**PHASE 0 HOÀN TẤT + REVIEW WORKLIST 13/12 XONG** (42/42 anchor verify 1x sau vá) —
sẵn sàng Phase 1 (ch0, 12 mục +530-610 từ) theo quy trình 8 bước khuôn đợt 8 mở rộng
(dump → draft → finalize guard → verify 10 bước + card-check → key-map → commit → push →
báo cáo). Chờ TB lệnh chạy Phase 1.
