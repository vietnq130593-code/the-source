# BÁO CÁO PHASE 1 — CH0 "The RAG Evolution Map" (13/12/2026)

TB lệnh "Tiến hành Phase 1 được rồi" · phạm vi worklist cards-worklist-ch0.md (12 mục) ·
quy trình 8 bước khuôn · KHÔNG đụng đánh số [1]-[96] (100% tái dùng) · KHÔNG xuất bản thử
PDF/EPUB (theo chỉ thị TB từ đợt 6 ch3).

## 1. Việc đã làm (8 bước khuôn)

1. **Dump + backup** (cards-r1-dump.mjs): body ch0 6.491 từ · 80 trích · 8 mục §1.1-§1.8 ·
   12/12 anchor worklist match đúng 1 lần trong body (đúng khai §).
2. **Thu nguyên liệu**: bài gốc A1/A2/A4/A5 (cards-ch0-articles.txt) + chú giải Appendix
   [4]/[5]/[6]/[10]/[12]/[13]/[15]/[23] + đối chiếu card nội bộ 15 ô từng hệ — chỉ viết
   trong phạm vi nguồn.
3. **Draft** (cards-r1-draft.md): 11 đoạn chèn tiếng Anh đúng thể đoạn (mẫu câu khuôn:
   2-pha "at index time…/at query time…", trace "Walk one query through them:", sweet spot
   "narrow and specific", failure "symptom and root cause in one").
4. **Finalize** (cards-r1-finalize.mjs, guard idempotent + guard body==backup + anchor 1x):
   ghi DB chỉ body:ch0 → **6.491 → 7.184 từ (+693)** · trích 80 → 111 · 29 nguồn (100%
   tái dùng — nguồn mới đột xuất = 0). Rollback: cards-r1-restore.mjs.
5. **Verify 10/10 ĐẠT** (cards-r1-verify.mjs): refs 96 liên tục · khối ch0 refs [1]-[31] ·
   không trích treo/vượt [96] · tái dùng 100% · 96 chú giải khớp · render marked sạch ·
   0 ký tự Việt/CJK · 8 mục §1.1-§1.8 + **bằng chứng chỉ-chèn: reconstruct(backup + 11
   chèn) === body DB (byte-identical)** — không câu nào bị di chuyển/sửa ngoài 11 chỗ chèn.
6. **Key-map ch0 lập mới** (c0-key-map.md — PHASE 1 + bảng tái dùng 11 nguồn).
7. **Commit + push + backup private + xác minh GitHub API** (xem mục 5).
8. **Báo cáo này** + cards-internal.md cập nhật F→K.

## 2. BẢNG CARD TRƯỚC → SAU (thang 0-3, mục 3 cards-program-plan.md)

| hệ | mức trước | mức sau | ô đã lấp (vị trí) |
|---|---|---|---|
| REALM | 2 | **3** | 3 TwoPhase + 4 Trace + 8 Latency + 9 Cost + 15 Golden (W1 §1.2) |
| RETRO | 2 | **3** | 3 TwoPhase + 5 Chunk (W1+W2 §1.2); ô 13 → **N** (evidence "Degrad" là tên FiD — false positive, bỏ hợp lệ) |
| FiD | 2 | **3** | 3 + 8 + 9 + 15 (W1 §1.2) |
| GraphRAG | 2 | **3** | 3 TwoPhase + 5 Chunk (W3 §1.5 — 2-pha cho ví dụ Leiden; card sâu thuộc chương 5) |
| STAR-RAG | 2 | **3** | 8 Latency + 12 Sweet (W4 §1.3; số 28%/22% không lặp — thuộc card chính ch2 §3.2) |
| CommunityKG-RAG | 1 | **3** | 5 Chunk + 12 Sweet (W5 §1.3) |
| TagRAG | 2 | **3** | 3 TwoPhase + 5 Chunk khía cạnh chi phí-pha (W6 §1.4; cơ chế cascade thuộc card chính ch2 §3.6 — không trùng) |
| Think-on-Graph 2.0 | 1 | **3** | 2 Lineage (W7 §1.4) |
| TruthfulRAG | 2 | **3** | 12 Sweet + 13 Fail (W8 §1.4 — retrieved-vs-parametric conflict) |
| StructuGraphRAG | 1 | **3** | 3 TwoPhase + 5 Chunk + 12 Sweet (W9 §1.4 — provenance) |
| LazyGraphRAG | 1 | **1 (ghi N hợp lệ)** | **W10 BỎ** — xem mục 3 |
| mKG-RAG | 1 | **3** | 5 Chunk + 12 Sweet (W11 §1.5) |
| MemOnce | 1 | **3** | 2 Lineage + 9 Cost + 12 Sweet (W12 §1.6) |

Kết luận card: **12/13 hệ đạt mức 3**; LazyGraphRAG giữ mức đề danh 1 lần nhắc §1.5 với ô
3/8/9 = "nguồn không hỗ trợ" (hợp lệ thang đo — mức 3 cho ô N đúng luật).

## 3. QUYẾT ĐỊNH "BỎ VÌ NGUỒN KHÔNG HỖ TRỢ" (nguyên tắc TB: không bịa)

1. **W10 LazyGraphRAG bỏ hoàn toàn** — quét nguồn Phase 0 cho hàng hỗ trợ rỗng
   (`···············` — 0/15 tiêu chí có evidence); LazyGraphRAG chỉ được nhắc 1 lần trong
   bài gốc A5 ("select structures according to task types"), KHÔNG có chú giải riêng
   (trích [7] dùng chung), 0 lần trong References tiêu đề. Đoạn "hoãn tóm tắt community,
   indexing rẻ — runtime trả nợ" của worklist không có gốc trong nguyên liệu 26 bài ch0 →
   bỏ, ghi N. (Bài gốc sâu về LazyGraphRAG thuộc chương 5 kế tiếp — xử theo quy trình mục 7.)
2. Chi tiết bỏ từng mục (viết đúng mức nguồn còn lại):
   - W1: bỏ "index Wikipedia", "FiD đọc 100 passage", "TriviaQA/NQ", "REALM refresh theo
     step" (0 trong A2) — giữ span-based objective, multiple-passage fusion, inference-time
     retrieval, struggle efficiency, open-domain QA benchmarks + datasets.
   - W2: bỏ "2 nghìn tỷ passage TR-3", "degradation khi corpus lỗi thời" (0 trong A2) —
     giữ đơn vị passage + chi phí liên tục theo lượt viết.
   - W3: bỏ "tóm tắt từng community + chi phí indexing con số" (0 trong A1/A5) — giữ
     2-pha offline/online + "identical structure, different profiles" (đã có body).
   - W4: bỏ "y học/bản thể" (chú giải [6] không nhắc) + không lặp số 28%/22% (thuộc card
     chính ch2 §3.2 — nguyên tắc card viết 1 lần).
   - W8: bỏ góc "đa modal/cross-modality" của worklist (chú giải [13] nói conflict
     retrieved-vs-parametric, không nói modality) — viết đúng chú giải.
   - W11: bỏ "sweet spot y khoa đa modal" (chú giải [15] chỉ nói knowledge-intensive VQA).

## 4. SỐ LIỆU TRƯỚC → SAU

| chỉ số | trước | sau |
|---|---|---|
| body ch0 | 6.491 từ | **7.184 từ (+693)** |
| trích dẫn | 80 | **111 (+31)** |
| nguồn duy nhất | 27 | 29 (100% tái dùng [1][4][5][6][7,8][10][12][13][15][23]) |
| mục § | 8 (§1.1-§1.8) | 8 — nguyên vẹn |
| tổng body 4 chương đã biên tập | 33.790 từ | **34.483 từ** (7.184+5.697+10.139+11.463) |

Lệch band: +693 so band 12 mục 530-610 (điều chỉnh sau bỏ W10: 490-570) — mọi ô F đều lấp
đúng mức nguồn, không cắt xén (nguyên tắc TB: nội dung quyết định độ dài, band hoạch định).

## 5. TƯ LIỆU PHASE 1 (10 file mới + 2 cập nhật)

Mới: cards-r1-dump.mjs · cards-r1-readappx.mjs · cards-r1-body-backup.md ·
cards-r1-draft.md · cards-r1-inserts.json · cards-r1-finalize.mjs · cards-r1-restore.mjs ·
cards-r1-verify.mjs · cards-r1-body-after.md · c0-key-map.md · cards-r1-report.md.
Cập nhật: cards-internal.md (F→K ch0 + LazyGraphRAG N) · cards-program-plan.md (trạng thái §9).

## 6. TRẠNG THÁI

**PHASE 1 HOÀN TẤT** (verify 10/10, card-check 12 hệ, bằng chứng chỉ-chèn byte-identical)
— ch0 xong 1/6 chương of Phase 1-6. **Chờ TB lệnh Phase 2** (ch1 "Query Transformation",
6 mục +545-645 từ, worklist cards-worklist-ch1.md sẵn — 42/42 anchor đã verify 13/12).
