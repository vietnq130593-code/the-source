# BÁO CÁO PHASE 4 — ch2B "Rerank" (§3.6-§3.9) — 13/12/2026

TB lệnh "Triển khai Phase 4 — ch2B Rerank (§3.6-§3.9, 6 mục W1-W6 + H1 InfraRSI đã thực
thi) theo cards-worklist-ch2b.md". Khuôn Phase 1/2 (cards-r1/r2-*). 8 bước chuẩn trọn.

## Kết quả tổng

- Body ch2 Fusion & Rerank: 10.792 → 11.331 từ (+539; band worklist +490-620, lệch −16
  so giữa band — trong band, nội dung quyết định).
- Trích: 206 lượt → 212 (+6 cụm — [71] W1/W2, [3] W3, [10] W4, [79] W5, [78] W6).
  100% TÁI DÙNG: 44 nguồn duy nhất không đổi, KHÔNG đụng đánh số [1]-[96], không vượt
  [96], không nguồn mới đột xuất (verify bước 4 PASS).
- 6/6 mục chèn đúng 1 lần đúng anchor; reconstruct(backup + 6 chèn) === DB body
  BYTE-IDENTICAL — không câu nào di chuyển/sửa ngoài 6 chỗ chèn (verify bước 8 PASS).
- Verify 10/10 ĐẠT: refs 96 liên tục · khối ch2 refs 28 mục [55]-[82] không trùng ·
  0 trích treo · 96 chú giải Appendix khớp References · render marked sạch 3 section
  (body 48 paras / refs 96 / appendix 123) · 0 ký tự Việt/CJK · 9 mục §3.1-§3.9 ·
  CARD-CHECK 6/6 hệ + 6 mảnh đặc thù đúng 1 lần.
- KHÔNG xuất bản thử PDF/EPUB (chỉ thị TB giữ từ đợt 6).

## Bảng card trước/sau (6 hệ worklist + trạng thái toàn ch2B)

| hệ | trước Phase 4 | sau Phase 4 | mảnh lấp |
|---|---|---|---|
| bi-encoder | 2 (ô 3,4 F) | 3 | W1 cascade 2 pha + trace 5 bước [71] |
| cross-encoder | 2 (ô 3,4 F) | 3 | W1 (chung cụm cascade) |
| ColBERT/PLAID | 2 (ô 3,4,15 F) | 3 | W2 2-pha index/query + trace maxsim + chi phí storage bội token + golden MSMARCO/NQ [71] |
| RankGPT | 2 (ô 3,4,15 F) | 3 | W3 query-time thuần + trace permutation văn xuôi + golden chấm cả danh sách [3] |
| RankZephyr/RankLLaMA | 2 (ô 3,4 F) | 3 | W3 (cùng cụm rung listwise) |
| TagRAG | 2 (ô 3 F) | 3 | W4 2-pha tag tree: offline ingestion / online cascade tag-trước [10] |
| schema-matching | 2 (ô 12 F) | 3 | W5 sweet spot "structured stores whose terms disagree" [79] |
| MiniMax-01 | 2 (ô 9 F) | 3 | W6 lightning attention đổi giá trị listwise: nguyên bộ 1 lượt thay vì chia window [78] |
| ToR-RAG | mức chú giải [75] | giữ (worklist: không thêm) | — |
| InfraRSI | 3 (7H-2 xong) | giữ | H1 đã thực thi 13/12 sớm hơn |

Số liệu từng mục: W1 +137 · W2 +156 · W3 +117 · W4 +56 · W5 +28 · W6 +45 từ.

## Quyết định "bỏ vì nguồn không hỗ trợ" (nguyên tắc KHÔNG bịa)

1. W1: bỏ con số minh họa top-100 → top-10 → 100 forward pass (A6/A7 không ghi con số
   shortlist) — trace viết trung tính "top candidates"/"refined top-k" theo ngôn ngữ
   sách; cascade 2 tầng + "a full transformer pass per pair" giữ nguyên ý worklist.
2. W2: bỏ "2 bước filter" (nguồn chỉ nói ANN + quantisation + pipeline pruning — đã có
   sẵn trong body §3.7 đoạn cost; chèn chỉ tham chiếu vai trò production của PLAID,
   không lặp cơ chế).
3. W3: bỏ "sliding window cho danh sách dài" (A7 dùng sliding window cho hạn chế
   cross-encoder, không nói listwise chia window — body §3.8 câu sẵn "rather than
   sliding windows [78]" đã đủ mức) và bỏ "nhạy output format" (không nằm trong A7
   lẫn chú giải [3]/[78]). Giữ trace 3 bước theo query + golden.
4. W5: không dùng chữ "enterprise/kho cấu trúc doanh nghiệp" (nguồn không ghi) — dùng
   "structured stores whose terms disagree across systems" đúng nhiệm vụ schema
   matching của chú giải [79].

## Tình trạng đặc biệt phát hiện trong phiên (không ảnh hưởng kết quả)

- Phase 3 ch2a (Fusion §3.1-§3.5) ĐÃ ĐƯỢC GHI DB ở sandbox cũ (sau commit Phase 2
  8abeb62, trước backup 09:00 979833b — tư liệu script cards-r3-* không còn trong
  worktree do sandbox recycle). Chứng cứ: paragraph-diff cards-r4-diffanalyze.mjs →
  cards-r4-phase3-diff.md — 11 đoạn mới so backup 7H-2 (9.307 từ) đều nằm §3.2-§3.5 +
  1 đoạn §3.8 (chèn InfraRSI 7H-2 nối), nội dung khớp worklist ch2a (RRF trace 3
  retriever + TREC [56] + weighted/patient-QA + cross-modal + hybrid honest half).
  Body xuất phát Phase 4 = 10.792 từ (đã gồm 7H-2 +832 và Phase 3 +653).
- Verify Phase 4 reconstruct từ backup 10.792 (chứa cả 2 lớp trên) — câu bảo đảm
  byte-identical áp cho toàn bộ phần Phase 4 chèn.
- Đề xuất với TB: Phase 7 rà chéo sẽ verify hồi cứu các đoạn Phase 3 (anchors ch2a)
  một lần nữa bằng cards-gap-scan — tư liệu r3 nên được tái lập tối thiểu (script
  dump + verify) khi TB duyệt, hoặc chấp nhận chứng cứ diff hiện có.

## Tư liệu phiên (scripts/tmp, tất cả đã commit)

cards-r4-dump.mjs (B1 dump+backup+anchor 6/6) · cards-r4-readappx.mjs ·
cards-r4-diffanalyze.mjs + cards-r4-phase3-diff.md (chứng cứ Phase 3) ·
cards-r4-inserts.json (6 đoạn) · cards-r4-draft.md (B3) · cards-r4-finalize.mjs (B4,
guard idempotent + body==backup + anchor 1x) · cards-r4-restore.mjs (rollback) ·
cards-r4-verify.mjs (B5, 10 bước + card-check) · cards-r4-body-backup.md /
-body-after.md · c2-key-map.md (B6) · cards-worklist-ch2b.md (đánh dấu ĐÃ THỰC THI) ·
cards-internal.md (ch2B F→K) · cards-program-plan.md §9 (PHASE 4 XONG) · báo cáo này.

Bước kế: chờ TB lệnh Phase 5 (ch3 phần A Retrieval units §4.1-§4.6 theo
cards-worklist-ch3a.md) — hoặc TB yêu cầu tái rà Phase 3 trước.
