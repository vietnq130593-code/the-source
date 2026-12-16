# C6 KEY MAP — CHƯƠNG 6 SELF-REFLECTION & RETRIEVAL ERROR CORRECTION
## ĐỢT 1 (17/12/2026) — rà nguyên liệu + card 9 hệ + worklist gắn đích (KHÔNG ghi DB)

Chapter: `996c7448-a809-4365-b4aa-c0bce340a06a` (order 5 · display Chapter 6 · heading §6.x).
Kế hoạch: `c6-rounds-plan.md` (12 đợt, khoán 18.000–21.000, cổng sàn đợt 11).
Khuôn: c5-rounds-plan.md v2 đã chạy trọn 12/12 đợt (body ch5 21.020 từ).

### Sản phẩm đợt 1
| tư liệu | nội dung |
|---|---|
| `c6-r0-dump.mjs` → `c6-r0-bodies.txt` (183KB) · `-refs.txt` (19KB) · `-appendices.txt` (31KB) · `-structure.txt` | dump 9 bài gốc: body 23.221 từ · 436 lượt trích / 69 nguồn duy nhất-từng-bài · 59 heading gốc (8+8+5+5+6+6+6+6+9) |
| `c6-r0-bookrefs-dump.mjs` → `c6-r0-book-refs.txt` | References sách hiện hành 108 mục + appendix (đối chiếu tái dùng — `current-references.md` 13/12 chỉ 45 mục là STALE, không dùng nữa) |
| `cards-internal.md` phần "CHƯƠNG 6" (dòng 406–630) | 9 hệ chính × 15 ô = **105 F + 30 N** (5 F* văn xuôi; 2 ô có artifact thật: b5 ô 6 công thức confidence fenced · b7 ô 7 prompt verbatim "How confident are you in this answer? (0-100%)") · hệ phụ tầng đoạn 17 hàng · X cross-chapter 8 hàng · N 0-bằng-chứng (Self-RAG/CoVe-dương-tính-giả-"coverage"/FLARE/DRAGIN/Search-o1/GPTCache/Adaptive-RAG/Self-Route + 0-name list) · chú thích ô nặng 9 hệ · 10 quyết định cross-chapter |
| `c6-r0-worklist.md` | bảng phân bổ 10 mục (skeleton 5.120–5.720 → đích 19.450–21.350) · 6 cụm A–F · 51 khối ### gắn đích từ từng khối (block sums: §6.1 3.330–3.600 · §6.2 1.520–1.700 · §6.3 2.610–2.890 · §6.4 1.460–1.640 · §6.5 1.130–1.310 · §6.6 2.910–3.200 · §6.7 2.180–2.420 · §6.8 1.190–1.340 · §6.9 2.190–2.430 · §6.10 500–650) · ownership b2/b9 · 衜 dự trữ 6 cụm (~1.000–1.300) |
| `c6-r0-verify.mjs` | verify đợt 1: **86 PASS / 0 FAIL** — DB nguyên vẹn (body:ch6 0 từ · 9 bài · refs 108) + card 9×15 ô + worklist band + 17 nguồn mới xác nhận + 12 tái dùng đối chiếu title |

### Mapping nguồn (chốt cho đợt 2 dùng ngay + đợt 3 map MỘT lần)
- **Tái dùng [1]–[108] (~31 nguồn — bảng đầy đủ trong cards-internal ch6):** [1] ICEI Survey ·
  [3] Simple Is Effective/KAPING · [4] StructuGraphRAG · [5] CommunityKG-RAG · [6] STAR-RAG ·
  [8] enterprise KG · [11] Stepwise Contrastive · [12] ToG 2.0 · [13] TruthfulRAG · [14] TRIO ·
  [15] mKG-RAG · [17] Domain-Specific ICMLA · [18] mmRAG · [21] Read Less Solve More ·
  [22] CobbleAI (refs-only) · [28] Temporal-Causal · [37] FRAG · [38] ICECET · [40] KA-RAG ·
  [41] KG-Anchored · [42] Historical Text KG-RAG · [49] PseudoAct · [64] FMEA · [65] SkinMind ·
  [74] Document GraphRAG (refs-only) · [75] ToR-RAG · [77] MemFolder (refs-only) · [82] Hybrid
  Gov EN/MR · [85] TCM · [87] From RAG to Memory · [94] MIRIX (refs-only) · [99] Parsed
  Plausible (refs-only).
- **MỚI 17 nguồn → [109]+ đợt 3:** b1[1] Value of Thinking · b1[2] CVIDL · b1[3] Prestige ·
  b1[5] Agentic Survey · b1[7] Experience-Handoff · b1[14] G-CAST · b2[6]=b5[8]=b8[5]=b9[10]
  Bridging Legal (4 bài 1 số) · b3[4] WebArena-Pro · b3[10] Auditable Financial · b5[9] Telecom ·
  b6[9] police equipment · b7[6] Test-Time Scaling · b7[7] Fisher · b7[8] Scaling Laws ·
  b7[9] Planner-robot · b7[10] Optical Spectra · b9[14] FINCOSMOS.
  **TRIO = [14] TÁI DÙNG** — verify đợt 1 bắt kịp (rà tay đầu đợt tưởng MỚI); điều chỉnh
  cards + worklist cùng ngày.
- **Quy tắc số đặc biệt:** STAR-RAG 28%/22% cấm (ch2 sở hữu); CRAG "−28% hallucination"
  [18] luôn kèm "hallucination rates"; 40–60% kép (b2[9] §6.3 · b9[7] §6.4) mỗi mục 1 lần;
  CRAG 34%/41%/56% chỉ §6.2.
- **Name-drop cấm (0 name trong nguyên liệu):** PseudoAct · ToR-RAG · mmRAG ·
  StructuGraphRAG · KA-RAG · MemFolder · CobbleAI · Document GraphRAG · MIRIX · Self-RAG ·
  CoVe · FLARE · DRAGIN · Search-o1 · GPTCache · Adaptive-RAG · Self-Route · GNN-RAG/
  KAPING/SubgraphRAG. TÊN ĐƯỢC PHÉP: CRAG · RAFT · TruthfulRAG · Speculative RAG ·
  SkinMind (1–2 câu/điểm, card chính ch2) · TRIO (tầng đoạn §6.6) · zero-or-T (paradigm).

### Đợt kế (2): biên tập hợp nhất 9 bài → body 10 mục §6.1–§6.10 theo card
- Input: `c6-r0-worklist.md` (mỗi khối ### gắn đích từ) + cards-internal ch6 + `c6-r0-bodies.txt`.
- Band: 5.500–6.500 từ (skeleton band 5.120–5.720 theo worklist; nội dung quyết định trong band).
- Nguồn mới đánh tạm `{{ch6-n}}` THEO THỨ TỰ FIRST-APPEARANCE (đợt 3 map [109]+); tái dùng
  [1]–[108] giữ số thật ngay trong body (khuôn ch5 đợt 2).
- Ghi DB: `c6-r1-draft.md` → `c6-r1-finalize.mjs` guard idempotent + backup + rollback (khuôn c5-r1).
- English toàn văn · 0 ký tự Việt/CJK · mở chương nối lời hứa §5.12 ch5 ("mirror self-
  reflection Chapter 1 promised") · §6.10 hứa ch7 ngay vòng đầu.
