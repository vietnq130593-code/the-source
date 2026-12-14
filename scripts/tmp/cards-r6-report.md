# BÁO CÁO PHASE 6 — ch3B "Long units & Multimodal" (§4.7-§4.9) — 13/12/2026

TB lệnh "Tiếp tục" (phiên Phase 6 bị ngắt giữa chừng do lớp công cụ đứt kết nối ở bước
khảo sát — phiên hiện tại resume trọn vẹn từ điểm dừng, DB không có trạng thái dở dang:
guard body==backup của finalize chứng minh không ai đụng body giữa 2 phiên).

Khuôn Phase 1/2/4/5 (cards-r1/r2/r4/r5-*). 8 bước chuẩn trọn. Đợt 7H Long units (2 mục
ch3b: SkinMind + MemFolder) đã thực thi trước đó trong phiên 7H-3 — Phase 6 chỉ còn 5 mục
W1-W5 (worklist đã review 13/12: W4 vá vị trí §4.2 nhắc 2 — đo thực khớp).

## Kết quả tổng

- Body ch3 Retrieval Units & Contextual Embeddings: 11.954 → 12.346 từ (+392; band
  worklist +330-375, lệch +40 so giữa band ~ +11% đầu trên — nội dung quyết định, tiền lệ
  7H-3 +35% band; mọi ô F worklist lấp đúng mức nguồn, không cắt xén).
- Trích: 337 → 342 lượt dẫn (+5 cụm — [93] W1 · [94] W2 · [15] W3 · [74] W4 · [76] W5;
  nhóm trích 245 → 250). 100% TÁI DÙNG: không nguồn mới đột xuất, KHÔNG đụng đánh số
  [1]-[96], không vượt [96] (verify bước 4 PASS).
- 5/5 mục chèn đúng 1 lần đúng anchor; reconstruct(backup + 5 chèn) === DB body
  BYTE-IDENTICAL — không câu nào di chuyển/sửa ngoài 5 chỗ chèn (verify bước 8 PASS).
- Verify 10/10 ĐẠT: refs 96 liên tục · khối ch3 refs 14 mục [83]-[96] không trùng ·
  0 trích treo · 96 chú giải Appendix khớp References · render marked sạch 3 section
  (body 60 paras / refs 96 / appendix 123) · 0 ký tự Việt/CJK · 9 mục §4.1-§4.9 ·
  CARD-CHECK 5/5 hệ (từ khóa hệ ≤1200 ký tự quanh vùng chèn) + 8 mảnh đặc thù đúng
  1 lần + chống đè 7H-3 4/4 (TriRAG/Talk2Doc/SkinMind/MemFolder) + chống đè Phase 5
  probes 5/5.
- KHÔNG xuất bản thử PDF/EPUB (giữ chỉ thị TB từ đợt 6).

## Bảng card trước/sau (5 hệ worklist)

| hệ | trước Phase 6 | sau Phase 6 | mảnh lấp |
|---|---|---|---|
| LongRAG | 2 (ô 3,4 F) | 3 | W1 2-pha tường minh: index-time 2 tầng dựng cùng lúc (chunks = pointers, lecture units = substance — "an inventory made once, when the corpus is laid in") / query-time 2 tầng tuần tự + trace synthesis question: cheap pointer tier match trước → lecture units theo sau → generation answers từ long unit [93]. Con số 40/34/29/37 đã có — KHÔNG lặp |
| MemoRAG | 2 (ô 3,4 F) | 3 | W2 đời record chia pha: write-side trải nghiệm ghi 1 lần (kept whole / distilled — "the cost settled at recording time") / read-side query chỉ search ("spending the store's accumulated structure without adding to it") + trace đời record ("what an earlier session deposited returns when a later situation calls for it") [94]. Con số 58/52/41/70 đã có — KHÔNG lặp |
| ColPali/ColQwen | 2 (ô 3,4,15 F) | 3 | W3 2-pha: index-time trang vào dưới dạng ảnh embedded once whole ("the image never detoured through text on its way in" — tables/diagrams in place, không flatten) / query-time question gặp representations trực tiếp + trace diagram question → stored page features → winning page → generation nhận nguyên trang làm bằng chứng (layout, tables, captions intact) + golden "dense with the mixed-content pages — figures, tables, charts — where extraction loses most" đúng mức A4 [15]. Ô 15 lấp KHÔNG nêu tên dataset (A4 không có) |
| Document GraphRAG | 2 (ô 12 F) | 3 | W4 sweet spot manufacturing: "its concepts connect by field logic rather than general language logic — the structure a graph can hold and generic retrieval cannot see" (đúng nguyên văn mức chú giải [74]; KHÔNG lặp 22%) |
| HiVe-Mem | 1 (ô 2 F) | 2 | W5 lineage: "the long-unit family's memory-centric branch" — expansion thêm memory sources ngang / composition ghép evidence dọc — "what the design protects is the organization of memory itself" [76]. KHÔNG lặp "balanced against" câu anchor vừa nói |
| SkinMind / MemFolder | 7H-3 xong | giữ | Phase 6 không đụng — verify cả 2 vẫn 1 lần |

Số liệu từng mục: W1 +103 · W2 +80 · W3 +142 · W4 +36 · W5 +31 từ.

## Quyết định "bỏ vì nguồn không hỗ trợ" (nguyên tắc KHÔNG BỊA)

1. W2: BỎ toàn bộ mô tả "offline đọc tài liệu dài 1 lần, dựng bản ghi nhớ nén
   (outline/tóm tắt cấu trúc) làm tấm chỉ dẫn; online query khớp outline trước → rơi
   đúng chỗ tài liệu gốc cần re-read cục bộ" — mô tả MemoRAG theo paper gốc MoonshotAI,
   nhưng bài gốc A6 (nguyên liệu card duy nhất theo nguyên tắc mức nguồn) KHÔNG chứa
   cơ chế outline/re-read: A6 mô tả MemoRAG là prompt-based memory — records tích luỹ +
   multi-dimensional search (vector + temporal + contextual metadata) + distillation
   70%. W2 viết đúng mức A6 (nhãn pha write/read + đời record).
2. W3: BỎ "patch" và "maxsim" (worklist gợi ý "vision-language model đẻ token thị giác
   (patch) → mỗi patch 1 vector"; "late-interaction maxsim query-token × patch-token")
   — A4 KHÔNG chứa 2 thuật ngữ này; A4 nói mức "separate representations for visual and
   textual features until the final retrieval stage" + "directly compare visual
   features with textual queries". W3 viết đúng mức đó.
3. W3 golden: KHÔNG nêu tên dataset nào (worklist dặn "đối chiếu trước khi nêu tên" —
   A4 không nêu benchmark; chú giải [15] mKG-RAG là miền VQA-khác) — viết đúng mức
   "golden set dense with mixed-content pages where extraction loses most" theo A4
   ("mixed content types... where OCR pipelines struggle most").
4. W4: BỎ "tài liệu vận hành liên kết vật lý-tổ chức bom/spec" (worklist gợi ý) — chú
   giải [74] chỉ ghi "the domain's conceptual relationships follow field logic rather
   than general language logic"; không nhắc BOM/spec. W4 viết đúng mức chú giải.
5. W1: BỎ "truy xuất chọn tầng theo độ phức query" + "3 tầng tài liệu nguyên/đoạn/tóm
   tắt" — A6 chỉ có 2 tầng (chunks → lecture units); dynamic scoring theo task state
   đã có body câu 4. W1 viết đúng 2 tầng A6.
6. W1: KHÔNG dùng "có khi trọn 1 tài liệu" — A6 nói lecture units là đơn vị dài nhưng
   không nói trọn tài liệu nguyên là retrieval unit của LongRAG (document-level là hệ
   khác §4.2 đã có card riêng). Trace dừng ở "answers from the long unit itself".

## Tình trạng phiên

- Phiên bị ngắt 1 lần giữa chừng (lớp công cụ Bash/Read/Grep/TodoRead đứt toàn bộ sau
  khi đọc xong A6, trước khi đọc A4) — phiên sau resume: đọc nốt A4 → dump → soạn → ghi.
  KHÔNG rollback, KHÔNG lệch guard (body==backup xác nhận DB nguyên vẹn giữa 2 phiên).
- Đặc thù kỹ thuật: anchor W1 worklist trích nguyên văn A6 với curly quote 'lecture' —
  body sách dùng straight "lecture" — dump bắt đúng 0 match (4/5 anchor OK); hoá anchor
  theo chuỗi body thật ("...the context that actually gets read.") rồi verify 1x —
  đúng cảnh báo của worklist "đo thực" (W4 review 13/12 đã vá tương tự).
- W2 viết sau khi đối chiếu toàn văn A6: mọi nguyên liệu MemoRAG (consolidation loss,
  content+why, 70%, 58/52, 41) ĐÃ nằm trong body dạng rời — W2 chỉ dán nhãn pha + nối
  đời record, tránh lặp (không dùng lại cặp "content + the why", không lặp số).
- Không phát hiện đặc thù nào khác (không rollback, không đụng câu có sẵn, phần còn lại
  của body byte-identical backup).

## Tư liệu phiên (scripts/tmp, tất cả commit)

cards-r6-dump.mjs (B1 dump+backup+anchor 4/5 phát hiện lệch dấu W1+ngữ cảnh ±450/750) ·
cards-r6-readappx.mjs (B2 appx [15][74][76][93][94] + refs khối Chapter 4) ·
cards-r6-inserts.json (5 đoạn nguyên văn) · cards-r6-draft.md (B3 + mục "BỎ VÌ NGUỒN"
6 quyết định) · cards-r6-finalize.mjs (B4, guard idempotent + body==backup + anchor 1x) ·
cards-r6-restore.mjs (rollback) · cards-r6-verify.mjs (B5 — ĐẠT HẾT 10/10) ·
cards-r6-body-backup.md / -body-after.md · c4-key-map.md (mục PHASE 6 CARDS ch3B) ·
cards-worklist-ch3b.md (đánh dấu ĐÃ THỰC THI) · cards-internal.md (ch3B F→K — LongRAG
2 ô · MemoRAG 2 ô · ColPali/ColQwen 3 ô · Document GraphRAG 1 ô · HiVe-Mem 1 ô) ·
cards-program-plan.md (PHASE 6 XONG) · báo cáo này.

Bước kế: chờ TB lệnh Phase 7 (rà chéo & chốt chương trình — rerun cards-gap-scan toàn
4 chương + đối chiếu card nội bộ 45+7 hệ + tái rà anchors ch2a hồi cứu như đề xuất
cards-r4-report.md + rà lặp chéo chương STAR-RAG/mmRAG/bandit + verify tổng thể khuôn
chốt). Toàn bộ body 4 chương biên tập: ch0 7.184 · ch1 6.357 · ch2 11.331 · ch3 12.346
= 37.218 từ (chưa kể front matter).
