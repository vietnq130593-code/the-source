# C1 KEY MAP — Query Transformation (lập 13/12/2026 khi PHASE 2 chương trình System Cards)

Chương "Query Transformation — Fixing the Input" (chapterId
a558759c-d86b-44e0-88d2-3e1d21184537) · 5 bài gốc (A1 HyDE-embeddings · A2 semantic-gap ·
A3 KG-rewriting · A4 Step-back · A5 Decomposition) · khối refs sách: [32]-[96] ("## Chapter 2
— Query Transformation — Fixing the Input"). Body trước đợt 7H-1: 5.535 từ · sau 7H-1:
5.697 từ (PseudoAct §2.3 + KG-Anchored §2.5). Body trước Phase 2: 5.697 từ · 105 trích (gộp
nhóm) · 34 nguồn duy nhất.

## TÁI DỤNG (nguồn sẵn trong References — Phase 2 không thêm số nào)

| key | số | nguồn |
|---|---|---|
| hyde-mechanism | [3] | Simple Is Effective: Roles of Graphs and LLMs in KG-RAG — arXiv (2024) |
| kg-ext | [30] | Knowledge graph-extended RAG for QA — Applied Intelligence (2025) |
| custserv | [32] | RAG with KGs for Customer Service QA — SIGIR (2024) |
| doc-kg | [33] | Document KG to Enhance QA with RAG — IEEE ETFA (2024) |
| truthful | [13] | TruthfulRAG — arXiv (2024) |
| recap | [39] | ReCAP: Recursive Context-Aware Reasoning — arXiv (2025) |
| ka-rag | [40] | KA-RAG educational QA — (2026) |
| kganchored | [41] | KG-Anchored RAG — MDPI Electronics (2026) |
| frag | [37] | FRAG flexible modular KG-RAG (2025) |
| trio | [14] | TRIO task refinement (2025) |
| temporal | [28] | Entity-event KG temporal consistency (2025) |
| hybridrag | [43] | HybridRAG KG+vector — ICAIF (2024) |
| cobbleai | [22] | CobbleAI course-grounded — Academia AI (2026) |

## ĐỢT 7H-1 — 2 mục ch1 (13/12/2026)

Theo cards-7sys-plan.md TB duyệt: H1 PseudoAct §2.3 (mức 2 — diagnosis + countermeasure +
+20.93 FEVER, card chính ch6) + H2 KG-Anchored §2.5 (tên + cơ chế intermediate abstraction).
Body 5.535 → 5.697 từ (+162), trích giữ nguyên 109 lượt, 0 marker mới. Verify 25/25 PASS.

## PHASE 2 — card theo hệ (Query Transformation) — 13/12/2026

- **Việc:** 6 đoạn chèn theo worklist `cards-worklist-ch1.md` (W1-W6) — lấp ô F tiêu chí card
  15 điểm: W1 HyDE card đầy đủ §2.2 (2-pha query-side + trace + 1-LLM-generation cost +
  golden đại diện) · W2 KG-rewriting §2.4 (lineage + offline-graph/online-rewrite + trace
  thuật ngữ + golden mismatch) · W3 Step-back §2.5 (query-time + trace + 1 abstraction call +
  golden A4) · W4 Decomposition §2.6 (query-time + trace + chi phí nhân N + golden multi-hop)
  · W5 HybridRAG sweet spot §2.6 (tài chính ICAIF [43]) · W6 CobbleAI lineage + sweet §2.6
  (budget/data-residency + tutoring quy mô lớn [22]).
- **Body: 5.697 → 6.357 từ (+660)** · trích 105 → 123 (gộp nhóm) · 34 nguồn (100% tái dùng
  [3][10][13][14][22][28][32][37][39][40][41][43] — không đụng đánh số, không vượt [96]).
- **Tư liệu:** cards-r2-dump.mjs · cards-r2-body-backup.md · cards-r2-draft.md ·
  cards-r2-inserts.json · cards-r2-finalize.mjs (guard idempotent) · cards-r2-restore.mjs
  (rollback) · cards-r2-verify.mjs — **10/10 ĐẠT**, bằng chứng chỉ-chèn:
  reconstruct(backup + 6 chèn) === body DB (byte-identical) — không câu nào bị di
  chuyển/sửa ngoài 6 chỗ chèn.
- **Nguyên tắc lệch band:** +660 so band 545-645 (+15 ~ 2% đầu trên — mọi ô F lấp đúng mức
  nguồn, không cắt xén; tiền lệ 7H-2 +35% band).

*Sau Phase 2: Phase 3 = ch2 phần A "Fusion" (§3.1-§3.5, worklist cards-worklist-ch2a.md)
theo cards-program-plan.md.*
