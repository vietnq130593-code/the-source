# BÁO CÁO PHASE 5 — ch3A "Retrieval Units" (§4.1-§4.6) — 13/12/2026

TB lệnh "Thôi tôi nghĩ triển khai luôn Phase 5 theo cards-worklist-ch3a.md luôn đi".
Khuôn Phase 1/2/4 (cards-r1/r2/r4-*). 8 bước chuẩn trọn. Đợt 7H Units (2 mục ch3a:
TriRAG + Talk2Doc) đã thực thi trước đó trong phiên 7H-3 — Phase 5 chỉ còn 5 mục W1-W5.

## Kết quả tổng

- Body ch3 Retrieval Units & Contextual Embeddings: 11.463 → 11.954 từ (+491; band
  worklist +405-465, lệch +56 so giữa band — nội dung quyết định, tiền lệ 7H-3 +35%
  band; mọi ô F worklist lấp, không cắt xén).
- Trích: 331 → 337 lượt dẫn (+6 cụm — [12] W1, [84] W2, [74] W3, [88] W4, [79, 90] W5;
  nhóm trích 240 → 245). 100% TÁI DỤNG: không nguồn mới đột xuất, KHÔNG đụng đánh số
  [1]-[96], không vượt [96] (verify bước 4 PASS).
- 5/5 mục chèn đúng 1 lần đúng anchor (đã dò lại 1x trong body 13/12 sau 7H-3 như
  worklist dặn); reconstruct(backup + 5 chèn) === DB body BYTE-IDENTICAL — không câu
  nào di chuyển/sửa ngoài 5 chỗ chèn (verify bước 8 PASS).
- Verify 10/10 ĐẠT: refs 96 liên tục · khối ch3 refs 14 mục [83]-[96] không trùng ·
  0 trích treo · 96 chú giải Appendix khớp References · render marked sạch 3 section
  (body 60 paras / refs 96 / appendix 123) · 0 ký tự Việt/CJK · 9 mục §4.1-§4.9 ·
  CARD-CHECK 5/5 hệ + 7 mảnh đặc thù đúng 1 lần + 7H-3 chống đè 4/4 (TriRAG/Talk2Doc/
  SkinMind/MemFolder vẫn 1 lần).
- KHÔNG xuất bản thử PDF/EPUB (giữ chỉ thị TB từ đợt 6).

## Bảng card trước/sau (5 hệ worklist + trạng thái toàn ch3A)

| hệ | trước Phase 5 | sau Phase 5 | mảnh lấp |
|---|---|---|---|
| Dense X/PROPS | 2 (ô 3,4,9,15 F) | full ô đích | W1 2-pha propositional hoá (offline LLM toàn kho 1 fact/đơn vị, đắt 1 lần; online query embed khớp proposition store, multi-hop mỗi hop trúng 1 claim) + sổ chi phí 2 phía (indexing đắt nhất spectrum — query sau rẻ+chính xác nhất, "embeddings meeting embeddings") + golden tách multi-hop + chấm từng bước ("which hop the retrieval lost") [12] |
| Document-level | 2 (ô 3,4 F) | 3 | W2 offline KHÔNG cắt (embed/keyword toàn tài liệu, "flattest index") / online khớp tài liệu nguyên + reading tier chọn chỗ đọc (nối kinh tế §4.3 không lặp số) + trace lookup đích danh → tài liệu trúng → sinh trích đích danh [84] |
| Late chunking | 2 (ô 3,4 F) | 3 | W3 token-vector tính dưới ngữ cảnh toàn văn — boundary sau chỉ group "vectors born already knowing the document" + online query embed thường + trace "fragments never lived outside their document" [74] |
| Contextual retrieval | 2 (ô 3,4 F) | 3 | W4 ingestion-time 1 model call/chunk (offline trước traffic) / query thường — không gì đổi cho người hỏi + trace "third-quarter results" khớp chunk mang vị trí, chunk trần = unanchored fragment [88] |
| Context-augmented | 1 (ô 4 F) | ô 4 lấp | W5 trace 2025 annual plan: vector mang toạ độ domain/fiscal year/venue — bản 2024 re-issue "lands elsewhere in the space" kể cả khi từ trùng [79, 90]; ô 3 giữ F (§4.6 đã có 2 phía index/query: re-embed premium + query-time recovery [38][92], chưa dán nhãn pha — Phase 7 đối chiếu) |
| TriRAG / MemFolder | 7H-3 xong | giữ | W1 cùng cụm fine-end §4.2 với card TriRAG nhưng KHÁC vị trí câu (sau [12] cleanest-expression, TRƯỚC cụm [15] của TriRAG) — verify TriRAG vẫn 1 lần, KHÔNG đè |

Số liệu từng mục: W1 +159 · W2 +89 · W3 +80 · W4 +119 · W5 +44 từ.

## Quyết định "bỏ vì nguồn không hỗ trợ" (nguyên tắc KHÔNG BỊA)

1. W1: bỏ cụm "(PROPS +15-20% đúng nguồn đã ghi)" — rà toàn văn A7 (bài gốc Dense
   X/PROPS) KHÔNG có con số phần trăm nào; các "+15-20%" đã ghi trong body đều thuộc
   document-level [84] (multi-hop + emerging domains, 2 lần) và routing [21] — gán cho
   PROPS là bịa. Golden W1 viết theo nguyên tắc nguồn hỗ trợ: tách câu hỏi multi-hop +
   chấm từng bước trích xuất riêng (A7: "Evaluation of proposition-level retrieval
   remains challenging due to the lack of standardized benchmarks. Most existing
   evaluation metrics focus on document or chunk-level performance").
2. W1: bỏ mảnh "gom proposition về tài liệu gốc khi cần ngữ cảnh" — A7 không nhắc cơ
   chế link-back (chỉ có "complete thought directly incorporated" — đã có sẵn body
   câu "The density deserves its full weight", không lặp). Bỏ "batch" (A7 không ghi —
   dùng "paid once, at index time").
3. W4: trace KHÔNG lặp quote sẵn "This section continues the discussion from section
   3.2" (đã có 2 câu trước anchor trong body) — dùng minh hoạ "third-quarter results"
   đúng ý worklist ("mục thứ 3 trong báo cáo"), mô tả văn xuôi không đóng nháy mới.
4. W3: KHÔNG lặp +40%/−60% (đợt 6 đã có "The payoff is measured twice") và không lặp
   cơ chế implementation đoạn 2 §4.4 ("jina-embeddings-v3 class") — W3 chỉ thêm phần
   thiếu: token-vector mang ngữ cảnh toàn văn + pha online + trace.
5. W2: KHÔNG lặp kinh tế đọc §4.3 ("process once, reuse many" [21] đã có) — chỉ nối
   bằng "digests or sparsely reads" không số liệu.
6. W5: KHÔNG lặp +30-50% re-embed (§4.6 đã có "The bill arrives first and once").

## Tình trạng phiên

- 5/5 anchor dò lại đúng 1 lần trong body 13/12 (sau 7H-3 +479 từ — worklist dặn
  "verify lại 1x khi thực thi"). W1 chèn sau câu "…the paradigm's cleanest expression
  [12]" — cụm fine-end mà 7H-3 đã đặt card TriRAG ở ĐOẠN sau (sau [15]) — 2 mảng cùng
  khối, khác vị trí câu, verify TriRAG vẫn 1 lần: KHÔNG đè (đúng chú ý worklist).
- Bước 9 verify sửa 1 lỗi hiển thị (so nhóm trích cũ với trích lượt mới) — chỉ câu
  chữ, chạy lại PASS toàn bộ, không đụng DB.
- Không phát hiện đặc biệt nào khác (không rollback, không lệch guard).

## Tư liệu phiên (scripts/tmp, tất cả commit)

cards-r5-dump.mjs (B1 dump+backup+anchor 5/5+ngữ cảnh) · cards-r5-readappx.mjs (B2
appendix+refs khối Chapter 4) · cards-r5-inserts.json (5 đoạn) · cards-r5-draft.md
(B3 + mục "bỏ vì nguồn") · cards-r5-finalize.mjs (B4, guard idempotent + body==backup
+ anchor 1x) · cards-r5-restore.mjs (rollback) · cards-r5-verify.mjs (B5 — ĐẠT HẾT
10/10) · cards-r5-body-backup.md / -body-after.md · c4-key-map.md (mục PHASE 5) ·
cards-worklist-ch3a.md (đánh dấu ĐÃ THỰC THI) · cards-internal.md (ch3A F→K) ·
cards-program-plan.md (PHASE 5 XONG) · báo cáo này.

Bước kế: chờ TB lệnh Phase 6 (ch3 phần B Long units & Multimodal §4.7-§4.9 theo
cards-worklist-ch3b.md — 6 mục, đợt 7H-3 đã thực thi sẵn 2 mục SkinMind/MemFolder)
hoặc Phase 7 rà chéo toàn chương (kể cả tái rà hồi cứu Phase 3 ch2a như đề xuất
trong cards-r4-report.md).
