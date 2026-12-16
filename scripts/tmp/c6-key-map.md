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

---

## ĐỢT 2 (17/12/2026) — body 10 mục §6.1–§6.10 ghi DB (c6-r1-finalize.mjs · verify 98 PASS / 0 FAIL)

Body:ch6 = **6.490 từ** (band đợt 2 5.500–6.500 · floor worklist 5.120–5.720 vượt vì baseline đủ
sâu — nội dung quyết định trong band; đích cuối vẫn bảng 2.3, đợt 5–10 mở rộng từ actual).
Chapter #5 nguyên vẹn; References/Appendix KHÔNG đụng (refs vẫn 108).

### Sản phẩm đợt 2
| tư liệu | nội dung |
|---|---|
| `c6-r1-part1..4.md` → `c6-r1-draft.md` (42KB) | body 10 mục viết THEO card: mở chương nối §5.12 ch5 (mirror + "Chapter 1 promised self-reflection") · §6.1–§6.10 · 2 artifact thật (b5 ô 6 công thức fenced `Final Confidence = w₁×…+ w₄×Recency` · b7 ô 7 prompt verbatim "How confident are you in this answer? (0-100%)") · English toàn văn · 0 ký tự Việt/CJK · 0 heading ### |
| `c6-r1-finalize.mjs` (khuôn c5-r1) | guard idempotent (§6.10 marker) + backup `c6-r1-body-backup.md` (0 từ) + upsert MỘT section body:ch6 + verify nhanh sau ghi (byte-khớp-draft ĐÚNG) |
| `c6-r1-verify.mjs` | **98 PASS / 0 FAIL**: cấu trúc (6.490 từ band · 10 heading đúng thứ tự) + trích (176 lượt tái dùng / 25 nguồn ≤108 · placeholder 88 lượt / 17 nguồn đúng first-appearance) + probes 9 hệ 160/160 câu chốt + phụ hệ tầng đoạn 13 kiểm tra + chống lặp (28% 1 lần kèm hallucination rates · 22% = 0 · 40–60% §6.3 + "40 to 60%" §6.4 mỗi mục 1 lần · 34 name-drop 0 nhắc · trích treo [77][94][22][74][99] = 0) |
| Phân bố actual từng mục (từ · lượt trích) | §6.1 902/44 · §6.2 678/24 · §6.3 778/38 · §6.4 513/21 · §6.5 437/20 · §6.6 786/34 · §6.7 631/26 · §6.8 373/12 · §6.9 655/29 · §6.10 449/0 (chốt tổng hợp) + intro 278 |

### MAPPING {{ch6-n}} → nguồn gốc (đợt 3 map [109]+ MỘT lần THEO ĐÚNG THỨ TỰ NÀY)
| placeholder | nguồn gốc bài | ghi chú |
|---|---|---|
| {{ch6-1}} | b1[1] Value of Thinking | zero-or-T paradigm + hybrid decision |
| {{ch6-2}} | b1[2] Uncertainty-Guided (CVIDL) | entropy/semantic confidence + multi-objective |
| {{ch6-3}} | b1[7] Experience-Handoff RL | training feasible + curriculum + distill |
| {{ch6-4}} | b1[5] Agentic LLM Survey | high-stakes + standardized protocols |
| {{ch6-5}} | b1[14] G-CAST | governed continual self-training |
| {{ch6-6}} | b1[3] Expert Disagreement (Prestige) | audit + prestige bias + two-pass |
| {{ch6-7}} | b5[9] Telecom KG-RAG ICC | telecom + accuracy-by-type/domains |
| {{ch6-8}} | b2[6]=b5[8]=b8[5]=b9[10] Bridging Legal | **4 bài chung 1 số** |
| {{ch6-9}} | b9[14] FINCOSMOS | finance open-world web |
| {{ch6-10}} | b6[9] police equipment design | small-draft economics |
| {{ch6-11}} | b7[6] Test-Time Scaling | Kadavath first-token entropy + remasking |
| {{ch6-12}} | b7[10] Optical Spectra (Do Multimodal Models Decide) | Farquhar semantic entropy + abstention thresholds + representation invariance |
| {{ch6-13}} | b7[9] What Must a Model Tell a Planner | robotics decision interfaces |
| {{ch6-14}} | b7[7] Fisher Geometry | confidence perturbation |
| {{ch6-15}} | b7[8] Scaling Laws Behavioral | scaling laws |
| {{ch6-16}} | b3[4] WebArena-Pro | majority-vote + bias propagation |
| {{ch6-17}} | b3[10] Auditable Financial KG | financial conflicts + criteria weighting |

Lưu ý: thứ tự first-appearance trong body khác danh sách key-map đợt 1 ở nhóm b7 (b7[9] Planner-robot
xuất hiện ở khối abstention TRƯỚC b7[7] Fisher ở khối redistribution) — map đợt 3 dùng bảng này,
không dùng thứ tự liệt kê đợt 1. 25 nguồn tái dùng đã có số thật: [1][3][4][5][6][8][11][12][13][14][15]
[17][18][21][28][37][38][40][41][42][49][65][75][82][85].

### Đợt kế (3): dồn 17 placeholder → [109]+ MỘT lần
- Input: bảng mapping trên + `c6-r0-book-refs.txt` (gộp trùng title/DOI; Bridging Legal 4 bài 1 số;
  khớp first-appearance → đánh [109]…[125] liên tục) — khuôn ch5 đợt 3 `c5-r2-finalize.mjs`.
- Đồng bộ References + Appendix ch6 + body trong MỘT lần ghi; verify đánh số liên tục toàn sách
  [1]–[125], 0 trích treo, chú giải khớp, first-appearance đúng.
- Sau đợt 3: đợt 4 rà biên tập viên (chuẩn đối chiếu = đích bảng 2.3 từng mục) + numcheck + card-check vòng 1 + rà ownership b2/b9.
