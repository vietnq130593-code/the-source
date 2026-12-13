# BÁO CÁO PHASE 2 — CH1 "Query Transformation" (13/12/2026)

TB lệnh "Tiến hành Phase 2 đi" (kèm yêu cầu khởi động app cho Preview Panel — dev server đã
lên port 3000, preview-check ready HTTP 200) · phạm vi worklist cards-worklist-ch1.md (6 mục
W1-W6, phần 7H-1 đã xong phiên trước) · quy trình 8 bước khuôn · KHÔNG đụng đánh số [1]-[96]
(100% tái dùng) · KHÔNG xuất bản thử PDF/EPUB (theo chỉ thị TB từ đợt 6 ch3).

## 1. Việc đã làm (8 bước khuôn)

1. **Dump + backup** (cards-r2-dump.mjs): body ch1 5.697 từ · 105 trích (gộp nhóm) · 9 mục
   §2.1-§2.9 · 6/6 anchor worklist match đúng 1 lần trong body (đúng khai §).
2. **Thu nguyên liệu**: bài gốc A1-A5 (cards-ch1-articles.txt, dump Phase 0) + chú giải
   Appendix [13]/[22]/[32]/[37]/[39]/[40]/[41]/[43] + đối chiếu card nội bộ 15 ô từng hệ
   (cards-internal.md ch1) + đọc 2 câu trước/sau từng anchor — chỉ viết trong phạm vi nguồn.
3. **Draft** (cards-r2-draft.md): 6 đoạn chèn tiếng Anh đúng thể đoạn (mẫu câu khuôn: 2-pha
   đúng bản chất "query-time thuần, kho không đụng" — ghi chú đặc thù worklist; trace "Walk
   one question through it:"; cost "The cost side is equally concrete:" / "The bill
   multiplies accordingly"; sweet "The sweet spot it was built for…"; golden "The evaluation
   question/requirement follows…").
4. **Finalize** (cards-r2-finalize.mjs, guard idempotent + guard body==backup + anchor 1x
   từng mục): ghi DB chỉ body:ch1 → **5.697 → 6.357 từ (+660)** · trích 105 → 123 (gộp
   nhóm) · 34 nguồn (100% tái dùng — nguồn mới đột xuất = 0). Rollback: cards-r2-restore.mjs.
5. **Verify 10/10 ĐẠT** (cards-r2-verify.mjs): refs 96 liên tục · khối ch1 refs [32]-[96] ·
   không trích treo/vượt [96] · tái dùng 100% · 96 chú giải khớp · render marked sạch ·
   0 ký tự Việt/CJK · 9 mục §2.1-§2.9 + **bằng chứng chỉ-chèn: reconstruct(backup + 6 chèn)
   === body DB (byte-identical)** — không câu nào bị di chuyển/sửa ngoài 6 chỗ chèn.
   (Điều chỉnh 1 lỗi checker, KHÔNG phải nội dung: cửa sổ card-check W1 tính quanh VÙNG chèn
   2 phía — §2.2 nêu tên HyDE ở câu kế sau chèn, khác giả định "tên trước chèn" của khuôn
   r1; 6/6 hệ đều đạt sau khi đúng hóa semantics.)
6. **Key-map ch1 lập mới** (c1-key-map.md — ĐỢT 7H-1 + PHASE 2 + bảng tái dùng 13 nguồn).
7. **Commit + push + backup private + xác minh GitHub API** (xem mục 5).
8. **Báo cáo này** + cards-internal.md cập nhật F→K + worklist ch1 đánh dấu ĐÃ THỰC THI.

## 2. BẢNG CARD TRƯỚC → SAU (thang 0-3, mục 3 cards-program-plan.md)

| hệ | mức trước | mức sau | ô đã lấp (vị trí) |
|---|---|---|---|
| HyDE | 2 | **3** | 3 TwoPhase (query-side thuần) + 4 Trace + 7P prompt (trả lời trực tiếp dạng document như thể tài liệu tồn tại) + 8 Latency (1 lần sinh LLM trước retrieval) + 9 Cost (tuyến theo độ dài tài liệu giả, không theo kho) + 15 Golden (đo mức đại diện: precision + embedding distance generated↔actual) (W1 §2.2) |
| KG-rewriting | 2 | **3** | 2 Lineage + 3 TwoPhase (graph offline 1 lần — rewrite online rẻ) + 4 Trace (thuật ngữ bản thể) + 15 Golden (bộ test chứa query lệch thuật ngữ) (W2 §2.4) |
| Step-back | 2 | **3** | 3 TwoPhase (query-time, không build offline) + 4 Trace + 7P (nêu câu hỏi khái niệm tổng quát đằng sau) + 8 Latency (1 abstraction call + 1 retrieval pass) + 9 Cost + 15 Golden (precision/recall/F1 + latency/resource; power-system → educational QA) (W3 §2.5) |
| Decomposition | 2 | **3** | 3 TwoPhase + 4 Trace (tách theo bộ phận cấu thành → mỗi sub 1 retrieval → hợp sub-answer → synthesis) + 7P (phân tích cú pháp+ngữ nghĩa lấy bộ phận) + 8/9 chi phí nhân N (N retrieval + N intermediate generation — tuyến tính theo độ phức tạp query, hệ duy nhất trong chương) + 15 Golden (multi-hop) (W4 §2.6) |
| HybridRAG | 1 | **3** | 12 Sweet (tài chính ICAIF — earnings-call/báo cáo: thuật ngữ chính xác + quan hệ thực thể cùng cần) (W5 §2.6) |
| CobbleAI | 1 | **3** | 2 Lineage (budget + data-residency → local LLM + KG khóa học tự dựng; syllabus = cấu trúc sẵn) + 12 Sweet (tutoring thích ứng quy mô lớn) (W6 §2.6) |

Kết luận card: **6/6 hệ đạt mức 3** — toàn bộ ô F của card nội bộ ch1 đã lấp (PseudoAct/
KG-Anchored ch1 đã thuộc 7H-1, mức 2/3 theo kế hoạch 7 hệ).

## 3. QUYẾT ĐỊNH "VIẾT ĐÚNG MỨC NGUỒN" (nguyên tắc TB: không bịa)

1. **W1 golden KHÔNG nêu tên dataset riêng** — A1/A2 không ghi benchmark cụ thể (chỉ "various
   QA benchmarks across domains including technical support, academic literature" + phép đo
   precision/semantic similarity/embedding distance) → câu golden viết đúng mức đó (đo mức
   đại diện thật-vs-giả qua miền + phép đo), không bịa tên.
2. **W3 golden rút gọn 2 miền đại diện** (power-system documentation → educational QA pairs,
   cite [40, 41]) — A4 liệt "including" 4 nhóm dataset (có historical/multimodal) nhưng quy
   ước trích thân sách tối đa 2 số (tiền lệ [14, 18]/[50, 52]/[51, 53]) → nêu 2 đầu mút,
   "domains from … to …".
3. **W3 overhead viết dạng tối thiểu** (1 abstraction call + 1 retrieval pass) — đúng câu
   pipeline A4/body §2.5 ¶2; không đổi câu "multiple retrieval stages" sẵn có của body ¶4
   (khuôn không đụng câu có sẵn).
4. **W5 sweet tài chính** theo venue nguồn [43] ICAIF (earnings-call/báo cáo) + A5 (câu hỏi
   trộn văn bản + bảng tài chính + quan hệ KG) — không thêm con số ngoài nguồn.
5. **W6 tutoring quy mô lớn** viết gắn constraints (budget/data-residency) — chú giải [22]
   nêu constraints, cặp lineage+sweet viết liền để mỗi mảnh bám nguồn.
6. Không mục nào bị bỏ cả (6/6 chèn) — khác Phase 1 (W10 LazyGraphRAG bỏ vì 0 evidence).

## 4. SỐ LIỆU TRƯỚC → SAU

| chỉ số | trước | sau |
|---|---|---|
| body ch1 | 5.697 từ | **6.357 từ (+660)** |
| trích (gộp nhóm) | 105 | **123 (+18)** |
| nguồn duy nhất | 34 | 34 (100% tái dùng [3][10][13][14][22][28][32][37][39][40][41][43]) |
| mục § | 9 (§2.1-§2.9) | 9 — nguyên vẹn |
| tổng body 4 chương đã biên tập | 34.483 từ | **35.143 từ** (7.184+6.357+10.139+11.463) |

Lệch band: +660 so band 6 mục 545-645 (+15 ~ 2% đầu trên) — mọi ô F đều lấp đúng mức
nguồn, không cắt xén (nguyên tắc TB: nội dung quyết định độ dài, band hoạch định; tiền lệ
7H-2 +35% band).

## 5. TƯ LIỆU PHASE 2 (11 file mới + 3 cập nhật + 2 sửa hạ tầng)

Mới: cards-r2-dump.mjs · cards-r2-body-backup.md · cards-r2-draft.md · cards-r2-inserts.json
· cards-r2-finalize.mjs · cards-r2-restore.mjs · cards-r2-verify.mjs · cards-r2-body-after.md
· c1-key-map.md · cards-r2-report.md (file này) · (draft đối chiếu python in-line B2).
Cập nhật: cards-internal.md (F→K ch1, 8 hệ) · cards-program-plan.md (trạng thái §9) ·
cards-worklist-ch1.md (ĐÃ THỰC THI PHASE 2).
Hạ tầng preview: scripts/ts-dev-start.sh + scripts/ts-env-restore.sh sửa cwd stale
(/home/z/my-project → /home/z/my-project/the-source — app đã chuyển vào thư mục con sau
khi script viết).

## 6. TRẠNG THÁI

**PHASE 2 HOÀN TẤT** (verify 10/10, card-check 6 hệ, bằng chứng chỉ-chèn byte-identical) —
2/6 chương của Phase 1-6 (ch0 +693 · ch1 +660). App chạy trên port 3000, Preview Panel
ready. **Chờ TB lệnh Phase 3** (ch2 phần A "Fusion" §3.1-§3.5, worklist
cards-worklist-ch2a.md — theo cards-program-plan.md mục Phase 3: RRF trace 1-query-qua-
3-retriever + weighted RRF + dynamic fusion + cross-modal RRF + hybrid determinants +
STAR-RAG + bandit-RAG + De-TarDis + mmRAG, ước +1.500-3.000 từ).
