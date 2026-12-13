# BÁO CÁO ĐỢT 7H-3 ch3 "Retrieval Units & Contextual Embeddings" (13/12/2026)

TB chỉ thị: "Tiếp tục 7H-3 ch3". Thực thi đúng 4 mục [7H] của kế hoạch TB đã duyệt
(cards-7sys-plan.md — 2 mục ch3a + 2 mục ch3b), khuôn 8 bước như 7H-1/7H-2.

## 1. Kết quả

**Body ch3: 10.984 → 11.463 từ (+479)** qua 4 chèn thuần tại chỗ (0 marker trích mới —
331 trích lượt giữ nguyên, 0 đụng đánh số [1]-[96], 0 đụng References/Appendix, 0 đổi câu
có sẵn):

| mục | hệ | loại | vị trí | từ | nội dung chính |
|---|---|---|---|---|---|
| H1 ch3a | TriRAG | CARD CHÍNH (12 ô F) | §4.2 cuối cụm proposition fine-end, sau "…the finest commitments the domain makes [15]." | 190 | triple = đối trọng graph của proposition · Zhang/Shafiq ICSC 2/2025 + mở rộng IJSC 10/2025 · "minimal viable shape of graph-RAG" · 2 pha (offline trích triple → KG + embed từng triple, vector store over facts; online query embed → similarity → top triples; bản mở rộng đổi triple runtime theo query) · precision tầng đơn vị (chunk nhắc 3 khái niệm match cả 3; triple khẳng định đúng 1 quan hệ — evidence tối thiểu) · trace TQA multiple-choice → triple first-class thay câu chôn trong passage · eval TQA + panel Gemma/Llama/ChatGPT giữ qua model family + ablation tách retrieval-side · sweet Ayurveda herb-treatment-property · hạn chế atomicity ≠ coverage + extraction chặn toàn bộ |
| H2 ch3a | Talk2Doc | tên 1 câu | §4.5 sau "…walking lengthy standards against device evidence [44]." | 31 | historical issues = inter-issue structure đồ thị có trọng số giữ trong index — subgraph (không phải chunk) là đơn vị truy xuất tầng sinh đọc |
| H1 ch3b | SkinMind | tên 1 câu | §4.8 sau "…the page stays in the unit inventory [65, 36]." | 34 | 2 loại chứng cứ lấy qua MỘT multimodal graph — probing loop coi atlas ảnh + guideline text là graph evidence first-class, không tách pipeline text/vision |
| H2 ch3b | MemFolder | CARD CHÍNH (12 ô F) | §4.9 sau "…both storage costs and retrieval accuracy are at stake [77]." | 160 | Liu/Lu… Linfeng Zhang/Honggang Chen 11/2026 · 2 component chia sẻ memory groups: RecordFolder (entity grounding + anchor đại diện+bổ sung + affinity + temporal chaining → ít unit, giữ sự kiện thứ tự) + ContextFolder (compact encoding + vòng verify chỉ chấp nhận khi fact chính còn recover được) · kinh tế pha write-time/read-time (read-heavy ≠ write-once) · 99.0% Mem0 @ 50% ít record + 1.9pp baseline mạnh nhất + LoCoMo/PersonaMem/LongMemEval + M3-Bench-web/-robot |

Band ước kế hoạch 285-345 → thực tế +479 (2 card chính đầy mảnh + mọi số đặc thù đối
chiếu bài gốc — nội dung quyết định, tiền lệ 7H-2 +35% band).

## 2. Diễn biến phiên (minh bạch)

1. Phiên 7H-2 trước đó bị mất ngữ cảnh (summary rỗng khi chuyển tiếp). Khôi phục bằng
   diff + 3 script quét sót; đo lại DB: ch1 +162, ch2 +816, ch3 chưa đụng (0 tên hệ).
2. Thực thi bản nháp đầu: TriRAG tham chiếu ngắn §4.4 (sau trích [1, 63]) — ghi DB
   (+351 từ, verify 10/10 đạt).
3. Push bị từ chối → fetch remote: lộ 3 commit bản chuẩn của chuỗi 7H (0223cc7 kế hoạch
   cards-7sys-plan.md TB đã duyệt + 15956ce 7H-1 + 09b4b18 7H-2, verify 25/25 + 78/78).
   Đối chiếu: kế hoạch đòi **TriRAG card chính §4.2** (12 ô F), KHÔNG đệ §4.4.
4. **Rollback DB ch3** về 10.984 (cards-7h3-restore.mjs) — verify bước 9b xác nhận bản
   nháp §4.4 đã sạch; thực thi lại đúng 4 mục kế hoạch; đồng bộ local về origin/main.
5. DB ch1/ch2 khớp 100% số liệu commit remote (5.697 · 10.139 từ) — không cần đụng lại.

## 3. Verify ĐẠT HẾT (cards-7h3-verify.mjs — 10/10 + 9b)

9 mục 4.1-4.9 liền mạch · 4 mảng chèn đúng 1 lần + **phần còn lại byte-identical backup** ·
331 trích 0 treo/vượt · refs 96 liên tục · appendix 96 chú giải khớp · render marked sạch
(3 body + refs 96 paras + appendix 123 paras) · 0 ký tự Việt/CJK + 0 placeholder ·
card-check 7/7 hệ đủ tên đúng chương gán (ch1 2 · ch2 5 · ch3 4) + 4 mảng 7H-3 đủ 29 mảnh
sự kiện · chuyển tiếp ch3→ch4→ch5 nguyên · 0 thương hiệu "The Source" · hồi cứu độc lập
ch0/ch1/ch2: 0 trích treo (bút danh "Nguyễn Quốc Việt" ở preface là chữ ký tác giả, hợp
lệ). Verify chéo đợt 7H của kế hoạch (gap-scan 3 chương) gộp trong card-check này.

## 4. ĐỢT 7H HOÀN TẤT 3/3 PHIÊN

| phiên | chương | từ | hệ ghi tên |
|---|---|---|---|
| 7H-1 (remote 15956ce) | ch1 | +162 | PseudoAct (mức 2) + KG-Anchored |
| 7H-2 (remote 09b4b18) | ch2 | +832 | KG-Anchored full · Talk2Doc full · TriRAG định danh · SkinMind full · InfraRSI full |
| 7H-3 (đợt này) | ch3 | +479 | TriRAG card chính · MemFolder card chính · Talk2Doc/SkinMind tên |

Tổng +1.473 từ · 0 nguồn mới · 0 marker trích mới · đánh số [1]-[96] nguyên vẹn.
Mục tiêu "Đặc lưu ý" của system-cards-checklist.md — 7 hệ có References/Appendix nhưng tên
chưa từng trong body — **giải quyết trọn vẹn 7/7**. PseudoAct card chính đầy đủ thực hiện
khi biên tập ch6 (kế hoạch mục 3.6), MemFolder/SkinMind/KG-Anchored cross-ref khi biên tập
ch4/ch6 theo kế hoạch.

## 5. Bước kế tiếp (chờ TB lệnh)

**Phase 1 — ch0 "The RAG Evolution Map"**, 12 mục worklist, ước +530-610 từ (cards-program-
plan.md; Phase 0 xong, worklist đã review 42/42 anchor). KHÔNG xuất bản thử PDF/EPUB khi
TB chưa ra lệnh (giữ chỉ thị).

## 6. Tư liệu đợt (scripts/tmp, 13 file mới + 6 file cập nhật)

Mới: cards-7h3-worklist.md · -patch.mjs · -draft.md · -body-backup.md · -finalize.mjs ·
-restore.mjs · -verify.mjs · -report.md (file này) · -context.mjs · cards-7h-status.mjs ·
cards-7h-ch{0,1,2,3}-body-dump.md. Cập nhật: cards-worklist-ch3a.md · -ch3b.md (ĐÃ THỰC
THI 7H-3) · cards-7sys-plan.md (mục 5.3 + 7) · cards-7sys-report.md (mục 9) · c4-key-map.md
(mục ĐỢT 7H-3).
