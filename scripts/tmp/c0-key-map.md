# C0 KEY MAP — The RAG Evolution Map (lập 13/12/2026 khi PHASE 1 chương trình System Cards)

Chương "The RAG Evolution Map" (chapterId e34477c1-4c33-474f-83f1-84854b8bf911) · 5 bài gốc
(11.975 từ toàn bộ) · khối refs sách: [1]-[31] ("## Chapter 1 — The RAG Evolution Map").
Body trước Phase 1: 6.491 từ · 80 trích · 27 nguồn duy nhất (biên tập 6 đợt chuẩn xong trước
chương trình cards).

## TÁI DÙNG (nguồn sẵn trong References — Phase 1 không thêm số nào)

| key | số | nguồn |
|---|---|---|
| kg-survey | [1] | A Survey of Knowledge Graph Enhanced RAG — IEEE ICEI (2025) |
| structugraphrag | [4] | StructuGraphRAG — AAAI Symposium Series (2024) |
| communitykg | [5] | CommunityKG-RAG — arXiv (2024) |
| star-rag | [6] | STAR-RAG — Electronics (2026) |
| vectors-to-kg | [7] | From vectors to knowledge graphs — Computer Science Review (2026) |
| enterprise-kg | [8] | KG-RAG on enterprise knowledge graphs — (2026) |
| tagrag | [10] | TagRAG — Findings of ACL (2026) |
| tog-2 | [12] | Think-on-Graph 2.0 — arXiv (2024) |
| truthfulrag | [13] | TruthfulRAG — AAAI (2025) |
| mkg-rag | [15] | mKG-RAG — SIGIR (2025) |
| memonce | [23] | MemOnce — arXiv (2026) |

(Các trích khác của ch0 — [9] [11] [16]-[31] — không đụng ở Phase 1; giữ nguyên.)

## PHASE 1 — card theo hệ (The RAG Evolution Map) — 13/12/2026

- **Việc:** 11 đoạn chèn theo worklist `cards-worklist-ch0.md` (W1-W9, W11, W12) — lấp ô F
  tiêu chí card 15 điểm cho 13 hệ (REALM/RETRO/FiD gộp cụm W1 §1.2; GraphRAG 2-pha ví dụ
  Leiden W3 §1.5; STAR-RAG/CommunityKG-RAG W4/W5 §1.3; TagRAG/ToG 2.0/TruthfulRAG/
  StructuGraphRAG W6-W9 §1.4; mKG-RAG W11 §1.5; MemOnce W12 §1.6).
- **W10 LazyGraphRAG BỎ** — 0 evidence trong 26 bài gốc (quét nguồn rỗng; không chú giải
  riêng) → tiêu chí 3/8/9 = "nguồn không hỗ trợ", không bịa chi phí hoãn lazy.
- **Body: 6.491 → 7.184 từ (+693)** · trích 80 → 111 · 29 nguồn (100% tái dùng, không đụng
  đánh số, không vượt [96]).
- **Tư liệu:** cards-r1-dump.mjs · cards-r1-body-backup.md · cards-r1-draft.md ·
  cards-r1-inserts.json · cards-r1-finalize.mjs (guard idempotent) · cards-r1-restore.mjs
  (rollback) · cards-r1-verify.mjs — **10/10 ĐẠT**, bằng chứng chỉ-chèn:
  reconstruct(backup + 11 chèn) === body DB (byte-identical) — không câu nào bị di
  chuyển/sửa ngoài 11 chỗ chèn.
- **Nguyên tắc lệch band:** +693 so band 490-570 (12 mục trừ W10) — mọi ô F lấp đúng mức
  nguồn, không cắt xén (nguyên tắc TB: nội dung quyết định, band hoạch định).

*Sau Phase 1: Phase 2 = ch1 "Query Transformation" (6 mục, +545-645 từ) theo
cards-worklist-ch1.md.*
