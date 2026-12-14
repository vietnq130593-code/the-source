# KEY-MAP CH2 "Fusion & Rerank" — hợp nhất các đợt ghi body (13/12/2026)

## ĐỢT 7H-2 (13/12 — cards-7h2-*.mjs, +832 từ)
5 đoạn chèn theo cards-7sys-plan.md: KG-Anchored §3.2 (card chính) · Talk2Doc §3.3
(card chính) · TriRAG §3.3 (định danh) · SkinMind §3.4 (card chính) · InfraRSI §3.8
(card, 182 từ — 5-stage + censored + 2.75× speedup / MFU 17.4→30.0%).

## PHASE 3 ch2a Fusion §3.1-§3.5 (ghi DB sandbox cũ — tư liệu r3 mất sau recycle)
Chứng cứ: cards-r4-phase3-diff.md (paragraph-diff so backup 7H-2). ~11 đoạn/1.485 từ
gộp 7H-2 + Phase 3; riêng Phase 3 ~+653 từ: RRF trace 3 retriever + TREC [56] +
weighted/dynamic fusion + patient-QA + cross-modal mKG + hybrid determinants honest
half. Tái rà đề xuất ở Phase 7.

## PHASE 4 ch2B Rerank §3.6-§3.9 (13/12 — cards-r4-*.mjs, +539 từ)
6 đoạn theo anchor 1-lần (backup 10.792 → 11.331 từ):
- W1 §3.7 sau gloss [18, 8]: cascade 2 pha bi/cross-encoder + trace 5 bước [71].
- W2 §3.7 sau "and sum.": 2-pha token-embed + maxsim online + chi phí storage bội
  token + PLAID vai trò production + golden MSMARCO/NQ [71].
- W3 §3.8 sau "[3, 78].": query-time thuần + trace permutation văn xuôi + golden
  nDCG/MRR chấm cả danh sách [3].
- W4 §3.6 sau "[10].": TagRAG 2-pha cascade tag-trước-retrieval-đắt [10].
- W5 §3.8 sau "[79].": sweet spot structured stores disagree [79].
- W6 §3.8 sau "[78].": lightning attention cho listwise — nguyên bộ 1 lượt [78].

## Bảng nguồn tái dùng ch2 (không nguồn mới)
7H-2: [41] [61] [62 63 64 44] [65] [49 29] [80] · Phase 3: [56] [55] [57]-[66] [81]
[82] [6] [18] [44] [12] [43] [5] [75] [74] [10] [28] [22] [15] [68] [69] [70] [71]
[72] [73] · Phase 4: [71] [3] [10] [79] [78]. Khối ch2 trong refs: 28 mục [55]-[82].

## PHASE 7 RÀ CHÉO & VÁ LẶP (13/12 — cards-r7-*.mjs)
Hồi cứu Phase 3: 11/11 đoạn paragraph-diff (cards-r4-phase3-diff.md) xác còn nguyên trong
body — tư liệu r3 thất lạc được thay bằng chứng cứ hồi cứu. Vá lặp duy nhất: TriRAG
attribution ch2 §3.3 nén về "a 2025 Semantic Computing design Chapter 4 treats in full"
(bỏ chuỗi tác giả/venue nguyên văn trùng card chính ch3 §4.2) — ch2 11.331 → 11.321 từ.
Verify 115 PASS: khuôn chốt 8/8 · probes mọi đợt 78/78 · 4 ô F hoãn giải K · 0 shingle
lặp nội dung chéo chương.

## Anchor map còn nguyên cho đợt sau (Phase 7 rà chéo xong)
9 mục §3.1-§3.9 nguyên heading · refs 96 liên tục · 0 trích treo · 96 chú giải khớp.
