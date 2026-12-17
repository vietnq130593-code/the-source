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

---

## ĐỢT 3 (18/12/2026) — CHỐT ĐÁNH SỐ [109]-[125] MAP MỘT LẦN (c6-r2-finalize.mjs · verify 64 PASS / 0 FAIL)

Body:ch6 giữ nguyên **6.490 từ (±0)** — map chỉ thay placeholder. References 108 → **125 mục**
(khối "Chapter 6 — Self-Reflection & Retrieval Error Correction" = 17 entry [109]-[125]);
Appendix thêm khối ch6 (đoạn mở + 17 chú giải Annotated sources + 7 đoạn Datasets and evaluation
metrics). Toàn sách: refs liên tục [1]-[125] · 0 trích treo (6 body section + appendix) ·
88 DOI distinct (81 cũ + 7 mới, 0 trùng).

### Sản phẩm đợt 3
| tư liệu | nội dung |
|---|---|
| `c6-r2-precheck.mjs` | đo trước map: 88 lượt/17 nguồn · first-appearance 1→17 thẳng · dạng bracket grpStart 5/grpEnd 12/mid 1/pair 3/bare 0 · phân bổ §6.1:36 §6.2:8 §6.3:6 §6.4:5 §6.5:5 §6.6:20 §6.7:1 §6.8:0 §6.9:7 §6.10:0 · 0 title/DOI trùng refs cũ · body DB == draft byte |
| `c6-r2-refs-block.md` | 17 entry [109]-[125]: 7 DOI ([110][112][115][116][118][123][125]) · 9 Hugging Face Papers · 1 arXiv ([121] không DOI — mức nguồn) |
| `c6-r2-appendix-block.md` | khối ch6: mở (tổng kết chương + dẫn đích appendix) + 17 chú giải theo vai trò citation + 7 đoạn datasets (reflection accounting · error-map · corrective-loop · calibration/abstention · reranking · training-robustness · multimodal conflict) |
| `c6-r2-finalize.mjs` | khuôn c5-r2 group-map (xử lý được mid `[85, {{ch6-8}}, 41]` + pair `[{{ch6-11}}, {{ch6-12}}]`): guard idempotent + backup 3 section `c6-r2-backups/` (body-before-map · references-108 · appendix-5chuong) + GHI MỘT LẦN 3 section + verify nhanh sau ghi (byte-khớp ĐÚNG cả 3) |
| `c6-r2-verify.mjs` | **64 PASS / 0 FAIL**: refs (125 liên tục · 6 khối chương · 17 entry ch6 · 88 DOI distinct) + body (6.490 ±0 · 0 placeholder · 10 heading · byte-khớp re-apply group-map · trích 283 lượt/42 nguồn = 176 tái dùng + 88 mới + 19 số kèm nhóm) + toàn sách 0 trích treo + appendix (17/17 chú giải khớp chuỗi refs · 7 đoạn datasets) + 28 numcheck probes (cụm 3GPP [6, 115] · [85, 116, 41] · 3 pair [119, 120]/[120, 121]/[119, 122] · prompt verbatim (0-100%) · 40–60% mỗi mục 1 lần · CRAG 34%/41%/56% kèm [18]) + phân bổ khớp precheck 100% |

### Bảng map chốt [109]-[125] (lượt đo thực sau ghi)
| số | nguồn | lượt | mục dùng |
|---|---|---|---|
| [109] | b1[1] Value of Thinking | 8 | §6.1 |
| [110] | b1[2] Uncertainty-Guided (CVIDL) | 6 | §6.1 |
| [111] | b1[7] Experience-Handoff RL | 5 | §6.1 |
| [112] | b1[5] Agentic LLM Survey | 5 | §6.1 |
| [113] | b1[14] G-CAST | 2 | §6.1 |
| [114] | b1[3] Expert Disagreement (Prestige) | 10 | §6.1 |
| [115] | b5[9] Telecom KG-RAG ICC | 5 | §6.2 |
| [116] | b2[6]=b5[8]=b8[5]=b9[10] Bridging Legal | 13 | §6.2-§6.4, §6.7 |
| [117] | b9[14] FINCOSMOS | 2 | §6.4 |
| [118] | b6[9] police equipment | 5 | §6.5 |
| [119] | b7[6] Test-Time Scaling | 5 | §6.6 |
| [120] | b7[10] Optical Spectra | 8 | §6.6 |
| [121] | b7[9] Planner-robot | 4 | §6.6 |
| [122] | b7[7] Fisher Geometry | 2 | §6.6 |
| [123] | b7[8] Scaling Laws Behavioral | 1 | §6.6 |
| [124] | b3[4] WebArena-Pro | 4 | §6.9 |
| [125] | b3[10] Auditable Financial KG | 3 | §6.9 |

Lưu ý kỹ thuật đợt 3: (a) map group-based thay 4-pass c5 vì body có dạng mid 3 phần tử + pair
placeholder — 85 nhóm bracket + 0 trần = 88/88; (b) probe DOI phải lấy DOI ĐẦY ĐỦ đến cuối dòng
(regex non-greedy cắt tại "." đầu tạo trùng giả — điều tra `10.48550/arxiv` ×19 là artifact, dữ
liệu thật 88/88 distinct); (c) 1 lần vá khối chèn trước ghi: chú giải [120] thiếu "." sau title
kết thúc "?" — finalize bắt qua check title khớp chuỗi refs (chạy lại sạch).

### Đợt kế (4): rà biên tập viên toàn văn 9 bài
- Chuẩn đối chiếu = đích bảng 2.3 kế hoạch từng mục (~50–75 mục dự kiến) · numcheck toàn bộ con số
  đặc thù · card-check vòng 1 (ô F nào thiếu → ghi worklist đúng cụm mở rộng đợt 5–10) · rà ownership
  b2/b9 (0 mảng viết 2 lần) · soát transition §5.12 ch5 → mở ch6 và §6.10 → ch7.
- Sau đợt 4: đợt 5 mở rộng cụm A §6.1 Reflection Tokens (+2.700–3.000).

---

## ĐỢT 4 (18/12/2026) — RÀ BIÊN TẬP VIÊN TOÀN VĂN + NUMCHECK + CARD-CHECK VÒNG 1 (c6-r3-patch.mjs · verify 110 PASS / 0 FAIL)

Body:ch6 sau vá: **6.495 từ** (6.490 + 5 — băng đợt 4 +0–300) · trích 283 → **290 lượt / 42 nguồn**
(17 bracket mở rộng, 0 nguồn mới, 0 đụng đánh số — refs 125 nguyên vẹn). Appendix: 1 chú giải
[112] đồng bộ. KHÔNG đụng References; ch0–ch5 + preface byte-identical (verify so size + probe).

### Sản phẩm đợt 4
| tư liệu | nội dung |
|---|---|
| `c6-r3-dump.mjs` → `c6-r3-body.md` | dump body trước rà (6.490 từ · 10 mục · 0 placeholder) |
| `c6-r3-review.md` | 226 điểm đối chiếu claim × 9 bài + chốt (bảng A) · numcheck (B) · card-check vòng 1 (C) · transition + ownership (D) · bảng vá P1–P20 (E) · kết luận (G) |
| `c6-r3-numcheck.mjs` → `c6-r3-number-raw.txt` | 69 số dữ liệu · 59 thấy trong kho (10 còn lại = heading artifact 6.1–6.10) → **0 số bịa** · **49/49 probe số card chốt PASS** (đúng bài nuôi) · 28% 1 lượt kèm "hallucination rates" · 22% 0 · 34% 1× §6.2 · 40–60% 1× §6.3 + "40 to 60%" 1× §6.4 |
| `c6-r3-patch.mjs` + `c6-r3-backups/` | **19 vá body (P1–P19) + 1 đồng bộ chú giải appendix [112] (P20)**: 11 vá đổi/bổ sung bracket đúng bài-nguồn ([110, 49] · [112]→[1] ×2 · [18] clause · [40, 116, 115] · [15, 40] · [38, 37] · +[117] · [15]→[14] · +[119] · −[121] · [37]→[8] ×3 · [37, 8] · [38, 12] · +[124]) · 1 bỏ trích sai ([11] components — kiến trúc riêng b5 không trích) · 1 soften (P17 "with full confidence" — b4 không nói confidence) · 1 đảo nghĩa số (P19 "priced at 60%" → "at savings of up to 60%" — 60% là savings b1[11]→[21] không phải bill) · guard idempotent + backup body/appendix + byte-khớp sau ghi |
| `c6-r3-verify.mjs` | **110 PASS / 0 FAIL**: cấu trúc (băng · 10 heading · 0 ###/Việt-CJK/placeholder · công thức + prompt verbatim nguyên) · trích ([1]-[125] · 0 trích treo toàn sách body+appendix · first-appear đúng MỤC) · 19 patch-probes + P20 · 32 probe chốt 9 hệ · numcheck quy tắc đặc biệt · 25 name-drop cấm 0 nhắc · appendix 17 chú giải + 7 datasets · ownership b2/b9 8 probe (§6.3 lớp vs §6.4 trình tự · trỏ chéo tường minh · 0 lặp) · transition 2 đầu verify DB (ch5 §5.12 + ch0 §1.8 hứa ch6/ch7 nguyên văn khớp) · byte-identical ch0–ch5/refs/preface · phân bổ trích từng mục |

### Ghi chú kỹ thuật đợt 4
- **P2/P3 đổi first-appearance [112] dịch sau [113]** (trong §6.1): 2 lượt [112] sai vị trí vá
  về [1] đúng b1[8]; numbering khoá đợt 3 (map MỘT lần) — verify đổi bất biến thành
  "first-appear đúng mục theo key-map đợt 3" + probe độ lệch có chủ đích — PASS.
- **P4**: b5 component list (dòng 450-455) KHÔNG trích — [2]→[11] chỉ neo công thức dòng 467;
  [11] còn 3 lượt hợp lệ (công thức + evaluator tuning + threshold dial).
- Probe numcheck "b9 40 to 60%" cần needle "40-60%" cho bài nuôi (body dạng chữ theo quy tắc 7).
- SkinMind tên 1 lượt §6.9 (b7 viết "dermatology AI" không nêu tên — [65] trích 2 mảng §6.6+§6.9).
- Card-check vòng 1: **105/105 ô F baseline** — 0 ô thiếu → KHÔNG bổ sung worklist; 衜 dự trữ
  6 cụm giữ nguyên cho cổng sàn đợt 11.

### Đợt kế (5): mở rộng cụm A §6.1 Reflection Tokens
- Band +2.700–3.000 (đích mục 3.400–3.600 — trục lớn nhất chương, 8 heading b1, trần 3.500/đợt
  còn biên theo tiền lệ ch5 Silent Cascade 3.731 → +2.932) · worklist cụm A khối A1.1–A1.8 +
  衜 dự trữ (b1[2] probabilistic-UQ · b1[3] two-pass chi tiết · b1[9]→[42] Historical-Text).
- Khuôn: dump → draft → finalize guard idempotent + backup → verify (khuôn 10-11 bước + card-check
  cụm A) → key-map → commit → push → báo cáo TB kèm bảng đích/đạt §6.1.

---

## ĐỢT 5 (18/12/2026) — MỞ RỘNG CỤM A §6.1 REFLECTION TOKENS (c6-r4-finalize.mjs · verify 158 PASS / 0 FAIL)

Body:ch6 sau mở rộng: **9.048 từ** (6.495 + 2.553) · §6.1 **904 → 3.457 từ** (đích bảng 2.3
3.400–3.600 — đạt giữa băng, +57 trên sàn) · trích §6.1 **48 → 126 lượt** (pool 10 nguồn
nguyên vẹn: [109]:22 · [114]:29 · [1]:14 · [49]:14 · [110]:19 · [111]:11 · [112]:7 · [113]:4 ·
[21]:4 · [42]:2) · toàn body 368 lượt/42 nguồn · References 125 nguyên vẹn 0 đụng đánh số ·
Appendix KHÔNG đụng (P20 giữ nguyên) · ch0–ch5 + preface byte-identical · intro + §6.2–§6.10
byte-identical.

### Sản phẩm đợt 5
| tư liệu | nội dung |
|---|---|
| `c6-r4-dump.mjs` → `c6-r4-body-backup.md` + `c6-r4-cur-s61.md` | dump body:ch6 post-đợt-4 (6.495 từ · 10 mục · §6.1 904/48 · FA_SEC [109]–[114] first @§6.1 · first [113]@2757 < [112]@3302 bất biến P2/P3 · mở §6.2 + đuôi intro làm mốc transition) |
| `c6-r4-draft.md` | §6.1 mới 8 khối A1.1–A1.8 đúng worklist (1 khối = 1 đoạn, khuôn c5-r8/r9): 446/435/397/381/449/437/441/462 từ · 26 câu skeleton đợt 2–4 GIỮ NGUYÊN VĂN (probe P1–P3 + 4 probe hệ b1 nằm trong đó) · English toàn văn 0 ký tự Việt/CJK 0 ### ·衜 dự trữ KHÔNG dùng |
| `c6-r4-finalize.mjs` | khuôn c5-r8-finalize: kiểm draft (band 3.400–3.600 · 8 khối 370–480 · pool cứng 10 nguồn đủ + 0 nguồn [115]+ · probe P1–P3 + 4 probe b1 đúng 1 lần · skeleton 26/26 · first [113] < [112]) + guard idempotent (câu A1.1 "holding a working memory of the thought process") + backup `c6-r4-backups/body-before-expand.md` + §6.1 DB == dump trước ghi + splice 1 vùng (head intro 1.747 chars + tail §6.2–§6.10 37.273 chars byte-identical) + FA_SEC + 60% standalone 2 + byte-khớp ĐÚNG sau ghi |
| `c6-r4-verify.mjs` | **158 PASS / 0 FAIL**: toàn bộ khuôn 11 bước đợt 4 tái chạy (P1–P20 · 32 probe hệ · numcheck quy tắc · 25 name-drop 0 nhắc · ownership b2/b9 · transition 5 probe · appendix 17 chú giải + 7 datasets · byte-identical ch0–ch5 + refs + backup) + **bước 12 card-check cụm A mới**: pool §6.1 đúng 10 nguồn + 0 nguồn [115]+ + 8 khối = 8 đoạn biên 370–480 + **36 block probe** nội dung bắt buộc A1.1–A1.8 + guard 1 lần + skeleton 26/26 substring phẳng + [109]≥12/[114]≥20 lượt (2 trục card) |

### Bảng đích/đạt cụm A (worklist → thực đo)
| khối | nội dung bắt buộc (worklist) | trích | ước từ | thực |
|---|---|---|---|---|
| A1.1 rise of reflection tokens | internal self-critique · explicit→implicit · hybrid decision · zero-or-T khác adaptive · experience-handoff | [109][110][49][111] | 420–450 | 446 |
| A1.2 replacing external verification | consistency checks 3 loại · factual currency chặn ở training distribution · high-stakes · hybrid path | [109][1][49] | 420–450 | 435 |
| A1.3 training cost bill | datasets constructed · multi-objective · experience-handoff · curriculum · distill · continuous · ROI | [111][110][113][109] | 420–450 | 397 |
| A1.4 auditability challenges | không record · correction-vs-abandonment · protocols thiếu · think-out-loud phá mục tiêu · 2 dụng cụ mới · traceability · tension | [114][112] | 420–450 | 381 |
| A1.5 uncertainty quantification | entropy + semantic confidence · phân phối outputs (probabilistic UQ) · task-specific · nhạy self-assessment | [110] | 410–450 | 449 |
| A1.6 prestige bias | overvalue authority-sounding · bỏ đáp án đúng · mất disagreement · experiments · huấn luyện simple-correct · hệ quả | [114] | 410–450 | 437 |
| A1.7 efficiency/token optimization | giảm redundant · long-horizon · sparse + 60% · real-time/mobile · simple task overhead · lightweight selective | [49][21][111] | 410–450 | 441 |
| A1.8 future trajectories | hybrid · G-CAST · KG middle ground · eval datasets · multi-mechanism · bias research · UQ · domain · protocols | [109][1][113][42][114][110][112] | 420–450 | 462 |
| **TỔNG §6.1** | | | **3.360–3.600** | **3.457 ✓** |

### Ghi chú kỹ thuật đợt 5
- **Band delta thực +2.553 vs ước worklist +2.700–3.000**: ước tính từ skeleton floor 750–830,
  skeleton thực 904 (đợt 2 vượt floor vì baseline sâu — tiền lệ ghi key-map đợt 2 "mở rộng từ
  actual") — cùng đích bảng 2.3 cho delta nhỏ hơn; đích cứng 3.400–3.600 đạt 3.457. Nguyên tắc
  chốt 1 (nội dung quyết định) + tiền lệ 7H-3/Phase 5 lệch band có giải trình.
- **Khối A1.3 (397) + A1.4 (381) dưới ước 420–450, A1.8 (462) trên**: tổng mục khớp bảng 2.3 là
  ràng buộc cứng; biên vận hành từng khối 370–480 đạt 8/8 — nội dung quyết định, ước chỉ hoạch định.
- **60% đếm thô 4 lượt toàn chương** (giữ nguyên trạng trước mở rộng): 2 standalone (probe §6.1
  "up to 60%" + savings §6.10 "at savings of up to 60% of the tokens") + 2 lọt trong chuỗi
  "40–60%" §6.3 / "40 to 60%" §6.4 (2 claim khác nguồn, phân biệt dạng viết). Probe verify phân
  biệt bằng tiền tố "40 to "/en-dash — bản probe đầu dùng "to " trúng cả "up to 60%" của probe
  (đã vá trong finalize + verify).
- **衜 dự trữ cụm A KHÔNG dùng** (b1[2] probabilistic-UQ chi tiết · b1[3] two-pass chi tiết ·
  b1[9]→[42] Historical-Text chi tiết ~180–240 từ) — giữ cho cổng sàn đợt 11b.
- **Chống tụt 2 lớp**: (a) 26/26 câu §6.1 cũ còn nguyên văn — so substring phẳng (bỏ trích,
  gộp whitespace) trên cả draft lẫn body sau ghi; (b) verify tái chạy toàn bộ probe đợt 2–4
  (P1–P20 + 32 probe hệ + numcheck + FA_SEC + [112]>[113]).
- First-appearance sau mở rộng giữ đúng: [109]<[110]<[111]<[113]<[114]<[112] trong §6.1 (thứ tự
  P2/P3 có chủ đích đợt 4 bất biến); [115]+ first @§6.2+ không xê dịch (tail byte-identical).

### Đợt kế (6): mở rộng cụm B §6.2 CRAG + §6.5 Speculative RAG (viết chung 1 phiên)
- Band +1.650–2.050 theo actual (đích §6.2 1.550–1.750 — actual 681 · §6.5 1.150–1.350 — actual
  438) · worklist khối B1.1–B1.6 (§6.2) + B2.1–B2.6 (§6.5) + 衜 dự trữ cụm B · pool b5/b6 theo
  bảng tái dùng ([13][11][6][15][18][40][115][116] + [75][37][8][118]…) — KHÔNG đụng đánh số.
- Cảnh báo kế thừa: công thức CRAG fenced + 4 components là artifact đợt 2 (probe verify bắt) —
  mở rộng KHÔNG diễn lại cơ chế đã chốt, giãn quanh theo worklist; stopping point §6.5 KHÔNG
  lấn ch7 adaptive depth (kinh tế vòng lặp là mảng ch6; router forward-ref).
- Khuôn: dump → draft → finalize guard → verify (khuôn 12 bước + card-check cụm B) → key-map →
  commit → push → báo cáo TB kèm bảng đích/đạt cụm B.

---

## ĐỢT 6 (18/12/2026) — MỞ RỘNG CỤM B §6.2 CRAG + §6.5 SPECULATIVE RAG (c6-r5-finalize.mjs · verify 175 PASS / 0 FAIL)

Body:ch6 sau mở rộng: **10.706 từ** (9.048 + 1.658 — band worklist +1.650–2.050 theo actual, chạm sàn
band) · §6.2 **681 → 1.584 từ** (đích bảng 2.3 1.550–1.750 — giữa băng) · §6.5 **438 → 1.193 từ**
(đích 1.150–1.350 — giữa băng) · trích §6.2 26 → **49 lượt** pool 8 nguồn ([13]:6 · [11]:5 · [6]:2 ·
[15]:5 · [18]:8 · [40]:7 · [115]:7 · [116]:9) · §6.5 20 → **40 lượt** pool 6 nguồn ([75]:14 ·
[118]:10 · [1]:6 · [6]:4 · [8]:4 · [37]:2) · toàn body **411 lượt/42 nguồn** · References 125
nguyên vẹn 0 đụng đánh số · Appendix KHÔNG đụng (P20 giữ) · ch0–ch5 + preface + intro + §6.1 +
§6.3–§6.4 + §6.6–§6.10 byte-identical.

### Sản phẩm đợt 6
| tư liệu | nội dung |
|---|---|
| `c6-r5-dump.mjs` → `c6-r5-body-backup.md` + `c6-r5-cur-s62.md` + `c6-r5-cur-s65.md` | dump body:ch6 post-đợt-5 (9.048 từ · 10 mục · §6.2 681/26 lượt · §6.5 438/20 lượt · FA_SEC 17 nguồn bất biến · ranh giới splice 2 vùng head/mid/tail) |
| `c6-r5-draft.md` | §6.2 mới 6 khối B1.1–B1.6 (8 đoạn — B1.2 xẻ bởi công thức fenced, artifact đợt 2 KHÔNG diễn lại) + §6.5 mới 6 khối B2.1–B2.6 đúng worklist (1 khối = 1 đoạn, khuôn c5-r8/r9): 242/325/286/269/230/211 + 223/188/196/189/199/190 từ · **34 câu skeleton đợt 2–4 GIỮ NGUYÊN VĂN** (22 §6.2 + 12 §6.5) · English toàn văn 0 ký tự Việt/CJK 0 ### · 衜 dự trữ KHÔNG dùng |
| `c6-r5-finalize.mjs` | khuôn c6-r4 nâng **2 VÙNG splice**: kiểm draft (band đích 1.550–1.750 + 1.150–1.350 · pool cứng 8+6 nguồn đủ + 0 nguồn [109]–[114]/[117]/[119]+ · 12 probe đúng 1 lần · skeleton 34/34 · 28% 1 lượt kèm "hallucination rates" · 34% 1 lượt · 60% 0 lượt vùng mở rộng · công thức fenced byte-identical) + guard idempotent (câu B1.6 "the recognition that retrieval can fail") + backup `c6-r5-backups/body-before-expand.md` + §6.2/§6.5 DB == dump trước ghi + splice head 25.166 + mid 9.015 + tail 20.272 chars byte-identical + FA_SEC + [11]=5 lượt + 60% 4 thô/2 standalone nguyên vẹn + byte-khớp ĐÚNG sau ghi |
| `c6-r5-verify.mjs` | **175 PASS / 0 FAIL**: toàn bộ khuôn 11 bước đợt 5 tái chạy (P1–P20 + [11] cập nhật 5 lượt hợp lệ · 32 probe hệ · numcheck quy tắc · 25 name-drop 0 nhắc · appendix 17 chú giải + 7 datasets · ownership b2/b9 8 probe · transition 2 đầu + probe forward-ref ch7 router · byte-identical ch0–ch5 + head/mid/tail + backup 9.048) + **bước 12 card-check cụm B**: pool 8+6 đúng map · 12 khối biên vận hành · **40 block probe** B1.1–B1.6/B2.1–B2.6 + 衜 2 probe ('educational' 0 · 'police equipment' 1 lượt skeleton) · skeleton 34/34 substring phẳng · trục nguồn [11]=5 · [115]≥6 · [18]≥7 · [75]≥11 · [118]≥8 |

### Bảng đích/đạt cụm B (worklist → thực đo)
| khối | nội dung bắt buộc (worklist) | trích | ước từ | thực |
|---|---|---|---|---|
| B1.1 retrieval challenge | melanoma trace 2019/2023 +40% · knowledge currency · telecom static KB · bottleneck/parametric stale · false sense of reliability | [13][40][115] | 230–260 | 242 |
| B1.2 architecture + rewriting | 4 components + T5-large + công thức fenced + NER/4 strategies + 5G→3GPP 2026 + 0.85/0.7 + labelled datasets | [11][6][115] | 300–330 | 325 |
| B1.3 web verification | hybrid KB depth + web currency · 4 steps unpack · real-time update · legal/medical · conflict hierarchy + FDA case | [15][116][13] | 250–280 | 286 |
| B1.4 performance + costs | +34%/−28% hallucination rates/+41%/+56% · 2.3×/1.8×/3.2× · accuracy by type 85–95/70–85/50–75 · domains 92/76 · 88/65 · 85 · threshold dial 78% | [18][115][11] | 280–310 | 269 |
| B1.5 implementation challenges | overhead mỗi trigger · threshold 2 chiều · KG + web quality dependence · information overload · real-time/proprietary/text-only/ethical | [18][115][116][15] | 230–260 | 230 |
| B1.6 applications + future | healthcare/legal/telecom 2 thứ mua · self-improving + adaptive thresholds · open work multimodal/cross-domain/interactive/personalized/edge | [40][116][115][15] | 230–260 | 211 |
| B2.1 economic logic | small-draft/large-verify · parallel ≠ sequential · multiple retrieval paths · narrow search space · domain-specific integration | [118][75] | 190–220 | 223 |
| B2.2 cost-reduction mechanisms | fewer params/ops · order-of-magnitude · filtering uncertain/critical · KG structured evidence discount · task-appropriate stage-by-stage | [118][37] | 190–220 | 188 |
| B2.3 iterative cycle | linear error propagation · progressive refinement · multi-hop successive iterations · multi-document integration | [75] | 190–220 | 196 |
| B2.4 stopping point | diminishing-returns · art and science · convergence metrics · KG topology theoretical basis · budget + forward-ref ch7 router | [75][6] | 200–230 | 189 |
| B2.5 controversies | overhead negate simple queries · structure-aware single-step · generalist vs specialised · domain variability no-one-size | [1][6][8] | 180–210 | 199 |
| B2.6 future | adaptive criteria scale gracefully · enterprise existing infrastructure · police (skeleton 1 lượt) · model evolution | [75][8][118][1] | 180–210 | 190 |
| **TỔNG §6.2** | | | **1.520–1.600** | **1.584 ✓** |
| **TỔNG §6.5** | | | **1.130–1.310** | **1.193 ✓** |

### Ghi chú kỹ thuật đợt 6
- **Probe P4 là cặp câu liền kề** ("cannot rescue the retrieval." + "The evaluator scores four
  dimensions"): câu unpack kiến trúc phải chèn TRƯỚC danh sách 4 components, KHÔNG xen giữa cặp —
  finalize bắt trong lần chạy đầu, đã vá draft (dời unpack lên trước "Four components") trước ghi.
- **[11] 3 → 5 lượt**: +2 trong B1.2 (mô tả 4 gauge 0-to-1 + "manually labelled datasets") — cùng
  nguồn b5[2]→[11] đã map đợt 3, 0 đụng đánh số; probe verify cập nhật "5 lượt hợp lệ".
- Band delta thực +1.658 chạm sàn band worklist +1.650–2.050 (tính từ actual 681/438); đích cứng
  bảng 2.3 cả 2 mục đạt giữa băng — nội dung quyết định, ước chỉ hoạch định (tiền lệ đợt 5).
- **Cảnh báo kế thừa tuân thủ**: công thức fenced + 4 components KHÔNG diễn lại (artifact đợt 2,
  probe byte); stopping point §6.5 KHÔNG lấn ch7 adaptive depth — chỉ 1 câu forward-ref "a routing
  question — Chapter 7's question" (probe mới trong verify).
- 衜 dự trữ cụm B KHÔNG dùng (b5[9] telecom domain chi tiết · b6[9] police-equipment workflow ·
  b5[7]→[40] educational QA) — giữ cho cổng sàn đợt 11b; verify probe 'educational' 0 lượt + 'police
  equipment' đúng 1 lượt skeleton.
- First-appearance 17 nguồn [109]–[125] bất biến toàn vẹn; [115][116] first @§6.2 · [118] first @§6.5
  giữ đúng qua mở rộng.

### Đợt kế (7): mở rộng cụm C §6.3 + §6.4 cặp taxonomy (b2+b9 · VIẾT CHUNG 1 PHIÊN)
- Band +2.950–3.400 theo actual (đích §6.3 2.700–2.900 — actual 780 · §6.4 1.450–1.650 — actual
  515) · worklist khối C1.1–C1.8 (§6.3, 8 khối) + C2.1–C2.9 (§6.4, 9 khối) + 衜 dự trữ cụm C ·
  pool b2/b9 theo bảng tái dùng ([38][4][21][12][37][28][18] + [8][116][117][85][41][82]…) —
  KHÔNG đụng đánh số.
- **QUY TẮC OWNERSHIP 2.5 bắt buộc**: bản đồ 3 loại lỗi + cơ chế/chi phí theo LỚP + KG-integration
  layer → §6.3 SỞ HỮU (nuôi b2); trình tự tối ưu + chi phí theo THỨ TỰ + domain + emerging → §6.4
  SỞ HỮU (nuôi b9); mảng trùng trỏ chéo tường minh, KHÔNG diễn lại (đợt 11 shingle nội chương bắt).
- **40–60% kép mỗi mục đúng 1 lần**: "40–60%" (b2[9] grader-first sequence, §6.3, en-dash) và
  "40 to 60%" (b9[7] early-rejection downstream, §6.4, dạng chữ) — 2 claim khác nguồn, cấm lẫn.
- Khuôn: dump → draft → finalize guard → verify (khuôn 12 bước + card-check cụm C) → key-map →
  commit → push → báo cáo TB kèm bảng đích/đạt cụm C.

## ĐỢT 7 (18/12/2026) — MỞ RỘNG CỤM C §6.3 + §6.4 CẶP TAXONOMY (verify 206 PASS / 0 FAIL)

TB lệnh "Tiến hành đợt 7 tiếp theo đi". Khuôn c6-r5-* — 2 vùng LIỀN KỀ nên splice 1 mối
(head intro+§6.1+§6.2 + [§6.3+§6.4 mới] + tail §6.5–§6.10). KHÔNG đụng đánh số: refs 125
nguyên vẹn, 0 nguồn mới, trích thẳng pool đã map.

### Sản phẩm đợt 7
| tư liệu | nội dung |
|---|---|
| `c6-r6-dump.mjs` → `c6-r6-body-backup.md` + `-cur-s63.md` + `-cur-s64.md` | body:ch6 post-đợt-6 10.706 từ · §6.3 780 từ/41 lượt/8 nguồn · §6.4 515 từ/32 lượt/11 nguồn · FA_SEC [109]-[125] bất biến ([117] first @§6.4 duy nhất) |
| `c6-r6-b2-body.md` + `c6-r6-b9-body.md` | slice 2 bài nuôi từ c6-r0-bodies.txt (b2 3.407 từ · b9 1.739 từ) — nguyên liệu card cụm C |
| `c6-r6-draft.md` | §6.3 mới 8 khối C1.1–C1.8 + §6.4 mới 9 khối C2.1–C2.9 (1 khối = 1 đoạn) · 39 câu skeleton đợt 2–4 nguyên văn (25 §6.3 + 14 §6.4) · English toàn văn 0 ký tự Việt/CJK 0 heading ### |
| `c6-r6-finalize.mjs` | khuôn c6-r5 nâng splice 1 mối (2 vùng liền kề): kiểm draft (band đích bảng 2.3 2.700–2.900 + 1.450–1.650 · 17 khối biên vận hành · pool cứng 8+11 nguồn + 0 nguồn FA cấm §6.3 [109]–[115]/[117]+ · §6.4 [109]–[115]/[118]+ · 21 probe đúng 1 lần P8/P9 + guard + 12 block probe + 3 skeleton · 衜 3 probe 0 dùng · skeleton 39/39 · 60% thô vùng mở rộng đúng 2 lượt lọt chuỗi · "40–60%"/"40 to 60%" mỗi mục 1 lần cấm lẫn · ownership 7 ràng buộc) + guard idempotent (câu C1.8 "What the framework adds up to is a discipline rather than a toolkit") + backup `c6-r6-backups/body-before-expand.md` + §6.3/§6.4 DB == dump trước ghi + splice head 36.033 + tail 28.384 chars byte-identical + FA_SEC + [11]=5 giữ + 60% 4 thô/2 standalone nguyên vẹn + GHI body:ch6 MỘT section + byte-khớp ĐÚNG sau ghi |
| `c6-r6-verify.mjs` | **206 PASS / 0 FAIL**: khuôn 11 bước đợt 6 tái chạy toàn bộ (băng 13.550–14.100 · P1–P20 · 32 probe hệ · numcheck quy tắc · 25 name-drop 0 nhắc · appendix 17 chú giải + 7 datasets · ownership b2/b9 8 probe MỞ RỘNG trên vùng mới (thêm §6.4 cấm "40–60%", §6.3 cấm "40 to 60%") · transition 2 đầu · byte-identical ch0–ch5 + head/tail + backup 10.706) + **bước 12 card-check cụm C**: pool 8+11 đúng map + 0 nguồn ngoài + 17 khối biên vận hành + **67 block probe** C1.1–C1.8/C2.1–C2.9 + guard 1 lần + 衜 3 probe ('historical analysis' 0 §6.3 · 'new legislation…' 1 baseline · 'assessing information timeliness' 1 baseline) + skeleton 39/39 trên body DB + trục §6.3 [21]:14 [4]:17 [37]:18 [116]:18 [38]:16 [12]:9 [28]:9 [18]:6 · trục §6.4 [18]:17 [85]:9 [116]:8 [8]:7 [41]:7 [117]:7 |

### Bảng đích/đạt 17 khối cụm C (ước worklist → thực đo)
| khối | nội dung bắt buộc chính | trích | ước từ | thực |
|---|---|---|---|---|
| C1.1 source deficiency | phân biệt absent-vs-misindexed + grader gatekeeper confidence score + rewriting semantic-mismatch fence + web 3–5× + chi phí lớp 5–10/20–30/200–500 có cơ chế từng số | [38][4][21] | 370–400 | 393 |
| C1.2 misalignment | KB không hỏng vẫn trượt + rewriting +15–25% + KG synonym edge + grader sót 30% (2 chiều phí) + temporal 2008 + cấu trúc 40% 2 chiều | [12][4][37][28] | 370–410 | 372 |
| C1.3 KB absence | absence ≠ deficiency (kho chứ không retrieval) + web 70–85 vs rewriting 10–15 + hit seductive + hybrid KG filter + adaptive +20–30 có bill + legal/medical gaps re-opening | [116][18] | 370–410 | 417 |
| C1.4 cost sequences | 3 trình tự khớp lỗi + cơ chế từng trình tự + comparative-by-design + 10.000 → 2–4 GPU-hours hoá đơn + memory 1–2/10–15/30–50 unpack | [21][12][116][4] | 360–400 | 357 |
| C1.5 KG layer | cấu trúc nâng 3 lớp + connectivity phân deficiency/absence cơ học + relational rewriting traversal + web filter cấu trúc hoá + temporal healthcare/finance/law + granularity vừa tỉ lệ | [4][12][116][28] | 360–400 | 384 |
| C1.6 controversies | KG-vs-vector triết học + rewriting hoài nghi có nội dung + threshold không winner + metrics không đo sequence + simplicity là lập luận kỹ thuật + tốc độ ngành | [37][18][38] | 300–330 | 327 |
| C1.7 future | 6 hướng unpack: adaptive ML đọc query + temporal-causal narrative + parallel race + domain ontology routing + detection upstream + XAI human-AI + hợp nhất 1 chương trình | [28][37][116][38] | 300–330 | 321 |
| C1.8 chốt b2 | 3 trình tự recap + KG underwrite + cost hierarchy giữ trung thực + production stakes + s26 khép | [38] | 180–210 | 215 |
| C2.1 why order | 3 loại gọi 3 can thiệp (trỏ chéo) + accuracy mandate healthcare/customer-service + static chains fail 2 chiều | [12][18] | 170–190 | 185 |
| C2.2 grader | threshold chặn trước gen + 40-to-60 downstream + lọc retrieval-stage + balance strictness không universal + domain stringency | [12][85] | 170–190 | 188 |
| C2.3 rewriting | in-place modify + resources có sẵn vs vast external + 35–50 cross-lingual headline + giữ thread hội thoại | [116][18][82] | 170–190 | 175 |
| C2.4 web search | reaches beyond + 2–3× composition + filter tồn tại sinh tồn + landscapes nhanh cần nhất | [21][117] | 160–180 | 173 |
| C2.5 comparative | grader 30–50 below prevention dividend + rewriting 25–40 vs competitors + web cross-over ngưỡng kinh tế 20–30 | [18][116][41] | 160–180 | 159 |
| C2.6 domains | reordering theo priorities + healthcare/legal fears + power/TCM physical world + finance standing component | [85][116][41][117] | 170–190 | 180 |
| C2.7 emerging | adaptive monitoring→decision + KG substrate prediction + ML compound learning + configuration→behaviour | [8][37][28] | 170–190 | 168 |
| C2.8 measurement | multi-factor pricing + benchmarks đa error-type chống so sánh mù + temporal timeliness 1 lượt baseline | [21][28][18][41][117] | 160–180 | 172 |
| C2.9 chốt b9 | 3 công cụ earn-place + balance không hội tụ + KG/ML/temporal sharpen + s14 khép | [18] | 130–150 | 137 |

### Ghi chú kỹ thuật đợt 7
- **Splice 1 mối thay 2 mối**: §6.3 + §6.4 liền kề trong body — head (intro+§6.1+§6.2) 36.033
  chars + [§6.3+§6.4 mới] + tail (§6.5–§6.10) 28.384 chars byte-identical; đơn giản hơn đợt 6
  (2 vùng rời) — khuôn c6-r5 vẫn giữ khi các cụm sau rời nhau.
- **FA_SEC lần đầu có nguồn first-tại-vùng-mở-rộng**: [117] FINCOSMOS (b9[14]) first @§6.4 —
  §6.3 cấm trích [117] (đã enforce pool); [116] Bridging tái dùng hợp lệ cả 2 mục (first @§6.2
  giữ nguyên). [115] b5 không lọt pool cụm C (đúng map đợt 3).
- **Ownership verify MỞ RỘNG 2 probe mới**: §6.4 cấm chuỗi "40–60%" (đợt 6 chỉ cấm §6.3 có
  "40 to 60%") + §6.4 tiếp tục cấm 5–10%/200–500%/1–2% grader — 40–60% kép giờ nằm 2 đầu 2
  mục, verify bắt chéo 2 chiều.
- **60% standalone: vùng mở rộng 0 lượt** (finalize đếm thô 2 lọt chuỗi trước ghi; sau ghép
  4 thô/2 standalone nguyên vẹn — 2 standalone giữ ở §6.1/§6.10 không đụng).
- **衜 cụm C 3 probe baseline-hoá**: b2[5] 'historical analysis' 0 lượt (chỉ healthcare/legal
  research) · b2[6] 'new legislation…' đúng 1 lượt · b9[13] 'assessing information timeliness'
  đúng 1 lượt — giữ cho cổng sàn đợt 11b.
- **Restore hạ tầng**: sandbox daemon revert .env (mất DATABASE_URL postgres 03:43 sau commit
  đợt 6) — khôi phục từ snapshot /tmp/my-project/.env của daemon, test kết nối Supabase PASS
  (body:ch6 10.706 từ nguyên vẹn) trước khi chạy đợt 7. Lưu ý cho các đợt sau: nếu dump/finalize
  báo "DATABASE_URL không phải postgresql://" → restore lại từ /tmp/my-project/.env.
- Band delta thực +3.049 giữa band kế hoạch +2.950–3.400 (tính từ actual 780/515); cả 2 mục
  đạt giữa băng bảng 2.3 (2.799/1.545) — 3/6 cụm mở rộng xong, cumulative +5.707 từ (6.495 →
  13.755) trên đường tới sàn 18.000.
- First-appearance 17 nguồn [109]–[125] bất biến toàn vẹn qua mở rộng · trích toàn chương 411
  → 524 lượt · §6.3/§6.4 = 107 lượt/8 nguồn + 79 lượt/11 nguồn.

### Đợt kế (8): mở rộng cụm D §6.6 Calibration + Abstention (b7 · core 3.538 · trục thứ nhì)
- Band +2.300–2.550 theo actual (đích §6.6 3.000–3.200 — actual 787 từ/38 lượt sau đợt 6) ·
  worklist khối D1.1–D1.6 (6 khối) + 衜 dự trữ cụm D (b7[8] scaling-laws · b7[9] robotics
  interface · b7[3] multi-dimensional confidence) · pool b7 theo bảng tái dùng
  ([14][15][12][3][65] + [119]–[123] MỚI b7…) — [119][120][121][122] first @§6.6 · KHÔNG đụng
  đánh số.
- **2 artifact giữ nguyên**: prompt verbatim "How confident are you in this answer? (0-100%)"
  (ô 7 card b7) + chú giải TRIO [14] tái dùng — KHÔNG diễn lại.
- **Góc riêng**: confidence card chính ch6 (ch0 brief giữ nguyên — verify transition bắt);
  abstention KHÔNG lấn §6.2 CRAG evaluator (điểm dừng vòng lặp thuộc §6.5 đã chốt).
- Khuôn: dump → draft → finalize guard (splice 1 vùng §6.6 đơn) → verify (khuôn 12 bước +
  card-check cụm D) → key-map → commit → push → báo cáo TB kèm bảng đích/đạt cụm D.

---

## ĐỢT 8 (18/12/2026) — MỞ RỘNG CỤM D §6.6 CONFIDENCE CALIBRATION + ABSTENTION (verify 189 PASS / 0 FAIL)

TB lệnh "Tiến hành đợt 8". Khuôn c6-r6-* — vùng ĐƠN §6.6 nên splice 1 mối (head
intro+§6.1–§6.5 + [§6.6 mới] + tail §6.7–§6.10). KHÔNG đụng đánh số: refs 125 nguyên
vẹn, 0 nguồn mới, trích thẳng pool đã map (5 tái dùng + 5 MỚI b7 first @§6.6).

### Sản phẩm đợt 8
| tư liệu | nội dung |
|---|---|
| `c6-r7-dump.mjs` → `c6-r7-body-backup.md` + `-cur-s66.md` | body:ch6 post-đợt-7 13.755 từ · §6.6 787 từ/38 lượt/10 nguồn · FA_SEC [109]-[125] bất biến ([119]-[123] first @§6.6 — cơ sở pool cấm [109]–[118]/[124]/[125]) · ranh giới splice (head 73.836 + tail 14.698 chars) |
| `c6-r7-b7-body.md` | slice bài b7 từ c6-r0-bodies.txt (3.801 từ) — nguyên liệu card cụm D |
| `c6-r7-draft.md` | §6.6 mới 6 khối D1.1–D1.6 (1 khối = 1 đoạn) · 25 câu skeleton đợt 2–4 nguyên văn · English toàn văn 0 ký tự Việt/CJK 0 heading ### · prompt verbatim + TRIO [14] artifact KHÔNG diễn lại, giãn quanh |
| `c6-r7-finalize.mjs` | khuôn c6-r6 nâng splice vùng đơn: kiểm draft (band đích bảng 2.3 3.000–3.200 + floor band đợt ≥3.087 từ actual 787 · 6 khối băng worklist 420-460/520-570/500-550/490-540/500-550/480-530 · pool cứng 10 nguồn đủ + 0 nguồn FA cấm · 50 probe đúng 1 lần P10/P11/P12 + guard + 45 block probe · 衜 3 probe 0 dùng · non-lấn 4 artifact probe (§6.2 evaluator/T5-large/Final Confidence + §6.5 diminishing-returns) · TRIO đúng 2 lượt · SkinMind 0 tên · 0 chuỗi 28%/22%/34%/40–60%/40 to 60%/60% · 90% đúng 1 · prompt verbatim đúng 1 · skeleton 25/25) + guard idempotent (câu D1.1 "calibration a pipeline problem rather than a scoring problem") + backup `c6-r7-backups/body-before-expand.md` + §6.6 DB == dump trước ghi + splice head 73.836 + tail 14.698 chars byte-identical + FA_SEC + [11]=5 lượt + 60% 4 thô/2 standalone nguyên vẹn + 90% count giữ nguyên backup + GHI body:ch6 MỘT section + byte-khớp ĐÚNG sau ghi |
| `c6-r7-verify.mjs` | **189 PASS / 0 FAIL**: khuôn 11 bước đợt 7 tái chạy toàn bộ (băng 16.050–16.350 · P1–P20 + [121] cập nhật 5 lượt · 38 probe chốt 9 hệ (thêm 6 probe b7 mở rộng: verbalized overconfidence/Kadavath/Farquhar/epistemic-aleatoric/medical 90%/multi-hop) · numcheck quy tắc · 25 name-drop 0 nhắc · SkinMind 1 lượt §6.9 + 0 tên §6.6 · TRIO 2 lượt đều §6.6 · appendix 17 chú giải + 7 datasets · ownership b2/b9 vùng không đụng + MỚI §6.6 KHÔNG lấn §6.2/§6.5 (2 probe) · transition 2 đầu + ch0 0 từ khoá confidence (negative check) · byte-identical ch0–ch5/refs/backup 13.755 + head/tail) + **bước 12 card-check cụm D**: pool 10 đúng map + 0 nguồn ngoài + 6 khối băng worklist + 45 block probe D1.1–D1.6 + guard 1 lần + 衜 3 probe 0 dùng + skeleton 25/25 trên body DB + trục card b7 10 nguồn ([120]:22 [119]:17 [14]:18 [65]:15 [3]:12 [121]:8 [15]:7 [122]:5 [12]:2 [123]:2) |

### Bảng đích/đạt 6 khối cụm D (ước worklist → thực đo)
| khối | nội dung bắt buộc chính | trích | ước từ | thực |
|---|---|---|---|---|
| D1.1 calibration challenge | 2-mode failure map + costs bất đối xứng theo application + binary treatment bỏ quality/completeness/relevance + 3 chiều confidence cần calibration riêng + interdependencies modelled không assumed + correct-yet-insufficient/partially-relevant | [14][15][12] | 420–460 | 454 |
| D1.2 quantification | verbalised (prompt verbatim + overconfidence + few-shot labels) + entropy token softmax từng bước + Kadavath first-token-sau-passage tương quan đúng/sai + Farquhar semantic entropy nhiều continuations + epistemic/aleatoric chưa tách + normalised scoring common scale cho threshold | [15][65][119][120][3] | 520–570 | 561 |
| D1.3 abstention | calibrated refusal là năng lực + thresholds theo domain medical CAO creative THẤP + dynamic adjustment + decision interfaces robotics proceed/seek clarification + representation invariance multimodal fail + refuse có giải thích why/what-missing | [120][121] | 500–550 | 524 |
| D1.4 error redistribution | đổi omissions lấy hallucinations khi cost sai cao + medical abstain dưới 90% + KG structured confidence perturbation chống structure deformation (Fisher) + multi-hop relation probing agentic abstain đúng điểm + creative vs legal cost structure | [14][3][122][65] | 490–540 | 525 |
| D1.5 advances/controversies | TRIO task refinement debate retrieval-quality vs generation-focus [14 tái dùng] + mKG VQA overhead vs accuracy (text-only có khi comparable) + instantaneous signals vs Fisher geometry (real-time vs holistic) + scalar vs decomposition vs distribution + đồng thuận how-not-whether | [14][15][119][122][3][120] | 500–550 | 530 |
| D1.6 future | graph probing dermatology human-inspired cross-check reasoning chain + frequency-aware remasking từ diffusion LMs iterative + scaling laws behavioural foundation models + confidence interfaces cho autonomous risk-aware + applications healthcare/scientific/legal + transition §6.7 quality gate | [65][119][123][121] | 480–530 | 512 |

### Ghi chú kỹ thuật đợt 8
- **Band delta thực +2.330** (787 → 3.117) — giữa band kế hoạch +2.300–2.550 theo actual,
  mục đạt giữa băng bảng 2.3 3.000–3.200 (mục dài thứ nhì chương — trục b7 xong). Body
  13.755 → 16.085 (band kế hoạch body sau đợt 15.000–17.800 ✓). Cumulative trên skeleton
  6.495: +9.590 từ; 4/6 cụm mở rộng xong; sàn 18.000 còn 1.915 — band cụm E/F đợt 9–10
  (+2.300–2.700 + 1.750–2.150) đủ vượt sàn ngay đợt 9 (cơ chế cổng sàn đợt 11 giữ bảo hộ).
- **Splice 1 mối vùng đơn** (khuôn c6-r5 2 vùng rời / c6-r6 2 vùng liền — đợt 8 về 1 vùng):
  head (intro+§6.1–§6.5) 73.836 chars + [§6.6 mới] + tail (§6.7–§6.10) 14.698 chars
  byte-identical.
- **Artifact 2 ô card giữ trọn**: prompt verbatim "How confident are you in this answer?
  (0-100%)" đúng 1 lượt toàn body (giãn quanh KHÔNG diễn lại) + TRIO [14] tái dùng — TRIO
  2 lượt đều §6.6 (skeleton + 1 câu phát triển debate "The TRIO side works by refinement"),
  verify cập nhật quy tắc từ 1 → 2 lượt kèm điều kiện đều ở §6.6.
- **[121] exact-string 2 → 5 lượt §6.6** (P12 đợt 4 −1 giữ 2; đợt 8 mở rộng D1.3/D1.6 thêm
  3 — robotics interface + autonomous interfaces + routing instruction). FA_SEC [121]
  first @§6.6 giữ nguyên.
- **90% numcheck riêng cho §6.6**: vùng đúng 1 lượt "abstain below 90% confidence" — lưu ý
  '90%' là substring của '80–90%' §6.3 nên probe PHẢI slice s66, không đếm toàn body
  (lần verify đầu viết nhầm body.indexOf → FAIL giả; đã vá + đối chiếu count backup).
- **衜 cụm D 3 probe baseline-hoá**: b7[8] scaling-laws domain examples ('fraud detection')
  0 lượt · b7[9] robotics interface detail ('additional clarification or resources') 0 lượt
  · b7[3] multi-dim model detail ('computational feasibility') 0 lượt — giữ cho cổng sàn
  đợt 11b.
- **KHÔNG lấn chương khác — 2 probe mới**: §6.6 cấm artifact §6.2 CRAG (retrieval evaluator/
  T5-large/Final Confidence) + §6.5 stopping point (diminishing-returns threshold). Bên
  cạnh đó SkinMind 0 tên §6.6 (b7 viết "dermatology AI" — tên 1 lượt giữ §6.9) và ch0 0 từ
  khoá confidence/calibration toàn body (card chính trọn ch6; ch0 chỉ giữ lời hứa §1.8 —
  probe verify đầu viết nhầm positive includes đã sửa thành negative check).
- First-appearance 17 nguồn [109]–[125] bất biến toàn vẹn qua mở rộng · trích toàn chương
  524 → 594 lượt (+70) · §6.6 38 → 108 lượt · trục [120] 22 lượt là nguồn nặng nhất vùng
  (b7[10] multimodal decide — đúng dự đoán card ô 10/12).
- Lỗi kỹ thuật 2 lần chạy đầu finalize: band tổng tính nhầm 16.700–17.100 (quên trừ
  skeleton §6.6 cũ 787 — đúng là 13.755 − 787 + 3.117 = 16.085, đã sửa band 16.050–16.350)
  + standalone60 regex gõ sai 1 lần (không đụng DB — throw trước ghi cả 2 lần, guard
  idempotent + backup an toàn).

### Đợt kế (9): mở rộng cụm E §6.7 Rerank giảm ảo giác (b8) + §6.8 RAFT (b4) — cặp "phòng ngừa hai tầng" VIẾT CHUNG 1 PHIÊN
- Band +2.300–2.700 theo actual (đích §6.7 2.200–2.400 actual 633/30 lượt · §6.8 1.250–1.400
  actual 371/14 lượt) · worklist khối E1.1–E1.6 + E2.1–E2.5 (11 khối) + 衜 dự trữ cụm E
  (b8[5] legal/healthcare KG rerank · b4[1] attention-pattern mechanisms · b8[3] adaptive
  reranking strategies).
- Pool theo bảng tái dùng cards-internal: §6.7 (b8) = [8][37][12][38] + [116] Bridging
  (first @§6.2 hợp lệ) · §6.8 (b4) = [37][17]. KHÔNG đụng đánh số.
- **GÓC RIÊNG §6.7**: rerank card chính giữ ch2 — KHÔNG công thức RRF, KHÔNG bảng so sánh
  reranker, KHÔNG RankGPT; HyDE nối ch1 ("hypothetical-document strategy of Chapter 2")
  không diễn lại cơ chế; 'Paris is the capital of Germany' [38] + quadratic-or-worse [37]
  giữ 1 lượt. **§6.8 RAFT card chính ch6** (ch3 chỉ tham chiếu ngược): 40% drop [37] +
  ratio 30/70 [37] + over-cautious + distractor format — mọi số kèm đúng nguồn.
- Sau đợt 9 body phải ≥ 18.300 (sàn 18.000 vượt sớm — tiền lệ ch5 đạt sàn sớm 2 đợt).
- Khuôn: dump → draft → finalize guard (splice 2 VÙNG rời khuôn c6-r5) → verify (khuôn
  12 bước + card-check cụm E) → key-map → commit → push → báo cáo TB kèm bảng đích/đạt.

## ĐỢT 9 (18/12/2026) — MỞ RỘNG CỤM E §6.7 RERANKING AS A QUALITY GATE (b8) + §6.8 RAFT (b4), CẶP "PHÒNG NGỪA HAI TẦNG" (verify 183 PASS / 0 FAIL)

TB lệnh "Ok tiến hành đợt 9". Khuôn c6-r6-* — 2 vùng LIỀN KỀ §6.7+§6.8 nên splice 1
MỐI (head intro+§6.1–§6.6 + [§6.7 mới + §6.8 mới] + tail §6.9–§6.10). KHÔNG đụng đánh số:
refs 125 nguyên vẹn, 0 nguồn mới, trích thẳng pool đã map (§6.7: 4 tái dùng + [116]
Bridging Legal 4-bài-1-số first @§6.2 hợp lệ; §6.8: 2 tái dùng).

### Sản phẩm đợt 9
| tư liệu | nội dung |
|---|---|
| `c6-r8-dump.mjs` → `c6-r8-body-backup.md` + `-cur-s67.md` + `-cur-s68.md` | body:ch6 post-đợt-8 16.085 từ · §6.7 633 từ/30 lượt/đúng 5 nguồn pool b8 ([8]:12 [12]:7 [37]:6 [38]:4 [116]:1) · §6.8 371 từ/14 lượt/đúng 2 nguồn b4 ([17]:5 [37]:9) · FA_SEC 17 nguồn bất biến ([124]/[125] first @§6.9 — cấm trước đó) · ranh giới splice (head 94.503 + tail 7.652 chars) · artifact kiểm: Paris [38] 1 + quadratic [37] 1 + RRF role 1 + 40% 1 + ratio 30/70 1 + UC Berkeley 1 + Chapter 3 formula-ref 1 |
| `c6-r8-b8-body.md` + `c6-r8-b4-body.md` | slice 2 bài gốc b8 (2.701 từ) + b4 (1.496 từ) từ c6-r0-bodies.txt — nguyên liệu card cụm E |
| `c6-r8-precheck.mjs` | đo draft trước finalize (CHỈ file, không DB): 11 khối từ · pool trích · skeleton 30/30 · chuỗi kiểm soát — 2 vòng chỉnh (E1.1 +62 · E1.2 +24 · E1.6 +75 · E2.3 −41 từ) đưa mọi khối vào băng worklist |
| `c6-r8-draft.md` | §6.7 mới 6 khối E1.1–E1.6 + §6.8 mới 5 khối E2.1–E2.5 (1 khối = 1 đoạn) · 30 câu skeleton đợt 2–4 nguyên văn (19 §6.7 + 11 §6.8, substring phẳng sau strip trích) · English toàn văn 0 ký tự Việt/CJK 0 heading ### · góc riêng giữ trọn: HyDE nối ch1 "hypothetical-document strategy of Chapter 2" KHÔNG diễn lại · RRF đúng 2 câu role trỏ "the balance Chapter 3 details with its formula" (công thức giữ ch2) · 0 RankGPT/ColBERT/PLAID · S20 (exits + open-work preview) mở khối E1.6 làm mối nối trade-offs → future |
| `c6-r8-finalize.mjs` | khuôn c6-r6 splice 1 MỐI 2 vùng liền kề: kiểm draft (band đích bảng 2.3 §6.7 2.200–2.400 + §6.8 1.250–1.400 + floor band cụm ≥+2.300 theo actual · 11 khối băng worklist 350-390/320-360/380-420/400-440/380-420/350-390 + 230-260/250-280/250-280/230-260/230-260 · pool cứng 5+2 nguồn đủ + §6.7 cấm [109]–[115]/[117]+ chỉ [116] hợp lệ + §6.8 cấm toàn bộ [109]+ (FA_SEC) · trục card ngưỡng [8]≥29 [12]≥16 [37]≥18 [38]≥6 [116]≥1 + [37]≥27 [17]≥10 · 85 probe đúng 1 lần (66 block/guard/skeleton + P13–P17) · 衜 3 probe 0 dùng · 29+HyDE name-drop cấm · 0 chuỗi 28%/22%/34%/40–60%/"40 to 60%"/60%/90% · 40% đúng 1 + ratio 30/70 đúng 1 + RRF 1 + Paris 1 + quadratic 1 + UC Berkeley 1 · skeleton 30/30) + guard idempotent (câu E1.1 "The gate exists because the pool will not clean itself") + backup `c6-r8-backups/body-before-expand.md` + §6.7/§6.8 DB == dump trước ghi + splice head 94.503 + tail 7.652 chars byte-identical + band tổng 18.500–19.300 + mốc ≥18.300 + FA_SEC + [11]=5 lượt + 60% 4 thô/2 standalone + 40%/90% count khớp backup + GHI body:ch6 MỘT section + byte-khớp ĐÚNG sau ghi — PASS ngay lần chạy đầu, 0 throw |
| `c6-r8-verify.mjs` | **183 PASS / 0 FAIL**: khuôn 11 bước đợt 8 tái chạy toàn bộ (băng 18.550–19.350 · P1–P19 + P20 appendix · 38 probe chốt 9 hệ (thêm 6 probe b8/b4 mở rộng: LLM-rerank bias riêng/hybrid-trust phức tạp/over-cautious taxes/tightly-coupled pathways + 42 probe b1–b3 giữ) · numcheck quy tắc + MỚI 40% vùng §6.8 đúng 1 (probe đầu đếm toàn body FAIL giả — body vốn 5 lượt '40%' hợp lệ §6.2/§6.3/§6.4, đã vá theo tiền lệ đợt 8 slice vùng + đối chiếu count backup) · 29 name-drop 0 nhắc (+RankGPT họ + HyDE) · SkinMind 1 lượt §6.9 · TRIO 2 lượt đều §6.6 · UC Berkeley 1 lượt §6.8 · appendix 17 chú giải + 7 datasets · ownership b2/b9 + §6.6 không lấn + MỚI §6.7/§6.8 KHÔNG lấn artifact §6.2/§6.5/§6.6 + §6.7 KHÔNG công thức RRF/bảng reranker (0 '1/(' + 0 ColBERT/PLAID) · transition 2 đầu + §6.8 bridge §6.9 (prevention layers → sources disagree) · byte-identical ch0–ch5/refs/backup 16.085 + head/tail) + **bước 12 card-check cụm E**: pool 5+2 đúng map + 0 nguồn [109]+ ngoài [116] + 6+5 khối băng worklist + 18 block probe + guard 1 lần + 衜 3 probe 0 dùng + skeleton 19/19 + 11/11 trên body DB + trục card b8 5 nguồn + b4 2 nguồn |

### Bảng đích/đạt 11 khối cụm E (ước worklist → thực đo)
| khối | nội dung bắt buộc chính | trích | ước từ | thực |
|---|---|---|---|---|
| E1.1 poisoned pool | nối ch1 hypothetical-document (mang hallucination của model) + hybrid search đa dạng → phức tạp trust + tie theo metrics khác nhau + dilemma recall-vs-contamination + guard "pool will not clean itself" | [8][37] | 350–390 | 378 |
| E1.2 scores not enough | pedigree statistical patterns + điều kiện khai hỏa (gaps/ambiguity/OOD) + RAG correction + bend-backward + sophistication khó phân biệt + chuyển retrieving→evaluating | [8] | 320–360 | 330 |
| E1.3 source quality | đa chiều recency/authority/consistency/relevance + trôi chân ngữ cảnh topical-fit + KG check Paris [38] + ledger scoring + balance + credibility reputation/expertise/verifiability | [12][38][8] | 380–420 | 395 |
| E1.4 mechanisms | RRF 2 câu role (công thức ch2) + KG-enhanced ranking-time + LLM-rerank coherence/tone + bias riêng + cross-verification corroboration + criteria per source-type + combination design | [37][38][8] | 400–440 | 420 |
| E1.5 trade-offs | quadratic-or-worse + latency real-time + dimensions không share + pre-/post-generation debate + depth per domain/query-type + reference-knowledge dependency + bias risk novel-valid | [37][12][38][8] | 380–420 | 398 |
| E1.6 future | S20 exits + open-work preview (adaptive/KG domain/learning-to-rank/2 combinations nối §6.6) + 4 thread triển khai (budget-pay/deepest-reach/enterprise-scale/coupling transparency) + metadata provenance | [37][12][116][38][8] | 350–390 | 388 |
| E2.1 document-loss | no-defence + routine failure + 40% drop + medical single-paper + high-stakes healthcare/legal/financial + specification of production | [17][37] | 230–260 | 239 |
| E2.2 RAFT framework | UC Berkeley + paradigm shift small diff + distractor fine-tuning + format triples + curated noise with a purpose + discrimination + robustness trade | [37] | 250–280 | 250 |
| E2.3 noise-tolerance | S6 6 cơ chế (filtering/pathways/redundancy/attention/implicit-relationships/fact-checking) + triển khai từng cái + tightly-coupled vs alternative routes + tolerance side of ledger | [37] | 250–280 | 279 |
| E2.4 controversies | over-cautious quietly taxes good retrieval + domain nuance dismissiveness + ratio 3-distractors-7-relevant debate + labelling scalability ceiling + parameter không loại trừ | [37][17] | 230–260 | 258 |
| E2.5 applications/future | healthcare honest advertisement + adaptive tuning + KG pairing multi-hop + self-supervised distractor loop + bridge §6.9 (prevention layers → sources disagree) | [17][37] | 230–260 | 254 |

### Ghi chú kỹ thuật đợt 9
- **Band delta thực +2.608** (§6.7 633 → 2.322 giữa băng 2.200–2.400 · §6.8 371 → 1.290
  giữa băng 1.250–1.400) — giữa band kế hoạch +2.300–2.700 theo actual. Body 16.085 →
  **18.693 từ**: VƯỢT SÀN KHOÁN 18.000 sớm 2 đợt (còn đợt 10 cụm F +1.750–2.150 · cổng sàn
  đợt 11 bảo hộ như kế hoạch — đúng dự đoán đợt 8 "band cụm E/F đủ vượt sàn ngay đợt 9",
  tiền lệ ch5 đạt sàn sớm 2 đợt). Cumulative trên skeleton 6.495: +12.198 từ; 5/6 cụm mở
  rộng xong đúng đích bảng 2.3.
- **Splice 1 mối 2 vùng liền kề** (§6.7+§6.8 nối nhau — như cụm C đợt 7, khác dự phóng
  "2 vùng rời khuôn c6-r5" trong đợt kế 8): head (intro+§6.1–§6.6) 94.503 chars + tail
  (§6.9–§6.10) 7.652 chars byte-identical.
- **Pool [116] Bridging Legal tái dùng 3 lượt mới §6.7** (first @§6.2 giữ — FA_SEC không
  đổi; 4-bài-1-số nên b8[5] hợp lệ tại E1.6): [116] toàn body 26 → 29 lượt.
- **Trục card đúng dự đoán**: §6.7 [8]:31 (b8[1] poisoned-pool/hallucination mechanism —
  nguồn nặng nhất vùng) · [37]:20 (b8[2] hybrid/mechanisms/trade-offs) · [12]:18 (b8[3]
  quality dimensions/adaptive/LTR) · [38]:8 (b8[4] KG) · [116]:3 (b8[5] legal/clinical);
  §6.8 [37]:29 (b4[1] core) · [17]:12 (b4[2] domain nuance). Toàn chương trích 594 → 671
  lượt (+77) / 42 nguồn.
- **Góc riêng §6.7 giữ trọn — Verify**: 'Reciprocal Rank Fusion' đúng 1 lượt body (2 câu role
  quanh nó dùng "the fusion"); công thức RRF + bảng so sánh reranker giữ ch2 (verify probe
  0 '1/(' + 0 ColBERT/PLAID/RankGPT toàn vùng); HyDE 0 tên — nối bằng "hypothetical-document
  strategy of Chapter 2"; 'Paris is the capital of Germany' [38] + 'quadratically or worse'
  [37] + 'UC Berkeley' + '40%' + '30%-distractor-to-70%-relevant' mỗi chuỗi đúng 1 lần.
- **40% numcheck riêng cho §6.8** (bài học đợt 8 về 90%): body vốn có 5 lượt '40%' hợp lệ
  (§6.2 survival · §6.3 misalignment + 20–40% · §6.4 25–40% · §6.8 RAFT drop) — probe đầu
  viết "toàn body 1 lượt" FAIL giả; đã vá: slice s68 đúng 1 lượt là claim RAFT
  "performance drops by as much as 40%" + toàn body khớp count backup 5/5 (finalize đã
  đúng ngay từ đầu vì dùng n40===b40).
- **衜 cụm E 3 probe baseline-hoá** (giữ cổng sàn đợt 11b): b8[5] legal/healthcare KG
  chi tiết ('evaluate the relevance and accuracy') 0 lượt · b4[1] attention chi tiết
  ('consistently relevant across multiple documents') 0 lượt · b8[3] adaptive chi tiết
  ('adaptive reranking strategies') 0 lượt.
- **S20 phân mảnh có chủ đích**: câu skeleton dài nhất cụm ("Selective and approximate
  reranking are the practical exits… the instrument §6.6 builds") đặt làm CÂU MỞ khối
  E1.6 thay vì cuối E1.5 — exits nối trade-offs → future tự nhiên, E1.5 khép bằng bias;
  4 thread triển khai reword không lặp preview (verify 85 probe đúng 1 lần chốt).
- **Bridge cụm E → §6.9** (mới): khép E2.5 bằng "Both of this chapter's prevention layers
  — the gate of Section 6.7 and this trained tolerance — … into multimodal pools where
  the sources themselves disagree" — đúng mạch "phòng ngừa hai tầng" worklist, không diễn
  lại opener §6.9 (0 shingle).
- First-appearance 17 nguồn [109]–[125] bất biến toàn vẹn qua mở rộng · 0 ký tự Việt/CJK ·
  0 heading ### · finalize PASS ngay lần chạy đầu (khác đợt 8 — 2 throw trước ghi do band
  tổng; đợt 9 dùng band tổng trừ skeleton sẵn từ đầu).

### Đợt kế (10): mở rộng cụm F §6.9 TruthfulRAG (b3) + §6.10 chốt chương — VIẾT CHUNG 1 PHIÊN
- Band +1.750–2.150 (đích §6.9 2.250–2.450 actual 657/41 lượt · §6.10 500–650 chốt +
  transition ch7, atual 451) · worklist khối F1.1–F1.5 + 2 khối chốt (ledger 250–330 +
  transition 250–320) + 衜 dự trữ cụm F (b3[9]→[87] From-RAG-to-Memory chỉ khi đối chiếu
  được · b3[10] MỚI financial KG schema · b3[6]→[5] fact-checking community).
- Pool theo key-map: §6.9 (b3) = [15][18][13][65][28][5] + [124] WebArena-Pro + [125]
  Auditable Financial (MỚI first @§6.9 — chỉ cụm F được dùng) · §6.10 tổng hợp 0 trích mới.
  SkinMind tên 1 lượt giữ nguyên §6.9. KHÔNG đụng đánh số.
- Sau đợt 10 body phải ≥ 19.200 (đích thiết kế tâm 20.400 · sàn 18.000 vượt từ đợt 9 —
  cổng đợt 11 đo chốt). Khuôn: dump → draft → finalize guard (splice 2 VÙNG RỜI §6.9 +
  §6.10 khuôn c6-r5 head+mid+tail) → verify (khuôn 12 bước + card-check cụm F) → key-map →
  commit → push → báo cáo TB kèm bảng đích/đạt.

## ĐỢT 10 (18/12/2026) — MỞ RỘNG CỤM F §6.9 TRUTHFULRAG (b3) + §6.10 CHỐT (verify 185 PASS / 0 FAIL)

TB lệnh "Thực hiện đợt 10 cụm F". Khuôn c6-r8-* — §6.9+§6.10 là 2 MỤC CUỐI body nên
splice 1 MỐI KHÔNG TAIL (head intro+§6.1–§6.8 118.738 chars + [§6.9 mới + §6.10 mới]).
KHÔNG đụng đánh số: refs 125 nguyên vẹn, 0 nguồn mới, trích thẳng pool đã map 8 nguồn b3
{5,13,15,18,28,65,124,125} ([124] WebArena-Pro + [125] Auditable Financial MỚI-chỉ-cụm-F,
first @§6.9) · §6.10 = 0 trích. Dump đối chiếu §6.9+§6.10 KHỚP skeleton TB cho sẵn
NGUYÊN VĂN byte trước khi soạn.

### Sản phẩm đợt 10
| tư liệu | nội dung |
|---|---|
| `c6-r9-dump.mjs` → `c6-r9-body-backup.md` + `-cur-s69.md` + `-cur-s610.md` | body:ch6 post-đợt-9 18.693 từ · §6.9 657 từ/41 lượt/đúng 8 nguồn pool b3 ([13]:10 [18]:9 [15]:5 [124]:5 [65]:4 [5]:3 [28]:2 [125]:3) · §6.10 451 từ/0 trích · FA_SEC 17 nguồn bất biến ([124]/[125] first @§6.9) · §6.9+§6.10 khớp skeleton TB NGUYÊN VĂN byte (embed + so sánh, lệch → exit) · ranh giới splice head 118.738 chars (2 mục cuối — KHÔNG tail) · SkinMind 1 · guard 'routing decision in miniature' 0 · 衜 'From RAG to Memory'/'non-parametric'/'schema-driven' 0 lượt · 'fact-checking' ĐÃ 3 lượt @§6.8 (đợt 9) → probe thay 'community structures' 0 lượt (ghi chú này là quyết định theo hướng TB mục 6) · 9 probe vùng mở đều 0 lượt trong backup |
| `c6-r9-b3-body.md` | slice bài gốc b3 (2.664 từ) từ c6-r0-bodies.txt dòng 295–363 — nguyên liệu card cụm F |
| `c6-r9-precheck.mjs` | đo draft trước finalize (CHỈ file, không DB): 7 khối từ · pool trích + floors · skeleton 21/21 §6.9 + 12/12 §6.10 (hàm sentsOf khuôn r8) · P18/P19/guard + 9 probe mới đúng 1 · chuỗi cấm/kiểm soát · mô phỏng body 18.693 − 657 − 451 + wc(s69new) + wc(s610new) vs band 20.300–20.700 — 1 vòng chỉnh (F1.2 +42 · F1.3 +45: thêm câu 'structural event' + câu 'linking runs at every grain') đưa 7/7 khối vào băng |
| `c6-r9-draft.md` | §6.9 mới 5 khối F1.1–F1.5 (1 khối = 1 đoạn · skeleton 4 đoạn TÁCH: 6 câu bill → F1.4, câu research-agenda chứa P18 → F1.5 giữ nguyên chuỗi [124, 18]×2 + [15, 5] + [13, 65] + [65]) + §6.10 ledger GIỮ NGUYÊN VĂN 100% (P19 'at savings of up to 60% of the tokens' không đụng) + transition mở +100 từ 0 trích: nối mầm worklist 'probing/adaptive-threshold + Speculative stopping point = quyết định routing' với guard 'routing decision in miniature' + 'Section 6.6' quy ước khuôn 'Section 6.7' đợt 9 · 0 con số mới (b3 định tính — 60%/2.3/3.2 của ledger skeleton giữ nguyên đúng lượt) · English toàn văn 0 ký tự Việt/CJK 0 heading ### · câu mở khối nối ngữ nghĩa câu trước (F1.2 khép '…the question that follows' → F1.3 mở 'What integration buys…' · F1.5 khép '…end its account' → §6.10 mở 'The ledger of this chapter…') |
| `c6-r9-finalize.mjs` | khuôn c6-r8 splice 1 MỐI KHÔNG TAIL: kiểm draft (band §6.9 2.250–2.450 + §6.10 500–650 + 7 khối băng worklist 430-470/450-500/440-490/450-500/420-470 + 250-330/250-320 · pool cứng 8 nguồn đủ + floors [13]≥12 [15]≥7 [18]≥9 [65]≥3 [28]≥3 [5]≥3 [124]≥6 [125]≥4 tổng ≥60 (thực 98) · §6.10 0 trích · 12 probe đúng 1 lần (P18/P19 + guard + 9 block) · 衜 5 chuỗi 0 dùng (kể 'fact-checking' giữ vệ sinh dự trữ) · 29 name-drop cấm + SkinMind 1 · 0 chuỗi 28%/22%/34%/40–60%/'40 to 60%'/40%/90% · 60% đúng 1 + 2.3/3.2 đúng 1 mỗi cái (ledger skeleton) · skeleton 21+12) + guard idempotent + backup `c6-r9-backups/body-before-expand.md` + §6.9/§6.10 DB == dump trước ghi + splice head 118.738 chars byte-identical + band tổng 20.300–20.700 + mốc ≥19.200 + FA_SEC + [11]=5 + [121]=5 + [116]≥6 + counts khớp backup (40% 5/5 · 90% 2/2 · 60% thô 4/4 + standalone khớp) + SkinMind 1 + TRIO 2 §6.6 + UC Berkeley 1 + 衜 4 chuỗi 0 sau ghi + GHI body:ch6 MỘT section + byte-khớp ĐÚNG sau ghi — PASS ngay lần chạy đầu, 0 throw |
| `c6-r9-verify.mjs` | **185 PASS / 0 FAIL**: khuôn 11 bước đợt 9 tái chạy toàn bộ (băng 20.300–20.700 + mốc ≥19.200 + sàn 18.000 · P1–P19 + P20 appendix · 40 probe chốt 9 hệ (bổ 'b3 4 probe' giữ) · numcheck quy tắc + MỚI 60% vùng §6.9+§6.10 đúng 1 lượt ledger skeleton + 2.3/3.2 trong s610 đúng 1 mỗi cái + 0 số mới vùng mở rộng + counts khớp backup · 29 name-drop 0 nhắc · SkinMind 1 lượt §6.9 · TRIO 2 §6.6 · UC Berkeley 1 §6.8 · appendix 17 chú giải + 7 datasets · ownership b2/b9 + §6.9/§6.10 KHÔNG lấn artifact §6.2/§6.5/§6.6 (MỚI) · transition 2 đầu + §6.10 transition mới nối mầm + §6.8 bridge §6.9 còn trước '## 6.9 ' · byte-identical ch0–ch5/refs/backup 18.693 + head) + phân bổ từng mục MỚI exact §6.1–§6.8 (3.457/1.584/2.799/1.545/1.193/3.117/2.322/1.290) + §6.9 2.250–2.450 (98 lượt) + §6.10 500–650 0 trích + **bước 12 card-check cụm F**: pool 8 đúng + [124]/[125] chỉ sống §6.9 + 7 khối băng worklist + 11 block probe 1 lần + guard 1 lần + 'Section 6.6' quy Convention + 衜 4 probe 0 lượt ('community structures' thay 'fact-checking' 3 lượt §6.8 + giữ nguyên không tiêu thêm) + skeleton 21/21 + 12/12 trên body DB + trục card 8 nguồn + 0 shingle 10-từ trùng câu TruthfulRAG ch5 §5.6 (probe ch5: 'And TruthfulRAG's conflict-resolution mechanisms can be layered on top…' — 0 trùng §6.9 mới). 1 probe sai chính tả ('the calibration thresholds' viết thường thay 'The') — vá probe theo tiền lệ đợt 8/9 (nội dung có sẵn), KHÔNG đụng DB lần 2 |

### Bảng đích/đạt 7 khối cụm F (ước worklist → thực đo)
| khối | nội dung bắt buộc chính | trích | ước từ | thực | skeleton |
|---|---|---|---|---|---|
| F1.1 cross-modality conflict problem | diverse data types comprehensive/contextually aware nhưng integration = fundamental challenge + khác single-modality (straightforward verification) + medical benign/malignancy → serious errors + undermines reliability đúng lúc cần multi-source verification + thiếu principled approach | [15,18]×2 mới + skeleton giữ | 430–470 | 439 | 4/4 câu |
| F1.2 conflict resolution mechanism | maps facts onto graph examines relationships + explicit dependencies → detect conflicts simpler methods miss + 3 tiêu chí working content (authoritative/frequently verified · fast-evolving fields · user's information needs) + relational (what available + how relate) + feedback loop maintains records refines criteria + adaptive dynamic domains | [13]×6 mới [13,28]×2 mới [13,5]×1 mới | 450–500 | 485 | 5/5 câu |
| F1.3 benefits for multimodal systems | coherent framework meaningful relationships + linking at every grain (image region ↔ description · table value ↔ chart) + financial quarterly metrics/charts chronological + dermatology no-colour-variation domain constraints + explainability traceable → professionals take responsibility + knowledge discovery correlate image patterns accelerate research | [13,18]×2 mới [28,125]×1 mới [65]×1 mới [13,5]×1 mới | 440–490 | 482 | 5/5 câu |
| F1.4 implementation challenges | representational demands 4 kiểu + traditional KG symbolic → storage/processing overhead + query optimisation multimodal + benchmark frameworks ground-truth annotations + construction modality-specific joints (spatial/numerical preservation) + bias demographic groups research area riêng + per-domain tuning caps generalisability | [15,18]×1 mới [124,18]×2 mới [18]×1 mới [124]×1 mới [13,125]×1 mới | 450–500 | 460 | 6/6 câu |
| F1.5 future directions | agenda skeleton nguyên văn (P18) + construction unifying disparate schemes + hybrid no-single-method + benchmark comprehensive assessment 4 tiêu chí + efficiency emergency medicine/algorithmic trading + emerging domains (science/education/environmental satellite imagery) + domain-adaptive ML infer + human-AI collaboration override interfaces feedback | [15,5] [13,65] [124,18]×2 [13,5] [13,125] [65] (mới quanh skeleton) | 420–470 | 429 | 1/1 câu |
| §6.10 ledger | GIỮ NGUYÊN VĂN 100% (P19 'savings of up to 60% of the tokens' + 2.3/3.2 times) — KHÔNG đụng | 0 trích | 250–330 | 264 | 6/6 câu |
| §6.10 transition | 5…7 câu skeleton nguyên văn + nối mầm: stopping point Speculative RAG = routing decision in miniature + calibration thresholds Section 6.6 cùng instrument pointed refuse-not-repair + routing generalises into policy | 0 trích | 250–320 | 277 | 6/6 câu đếm được (7/7 toàn bộ) |

### Ghi chú kỹ thuật đợt 10
- **Band delta thực +1.745** (§6.9 657 → 2.301 giữa băng 2.250–2.450 · §6.10 451 → 552 giữa
  băng 500–650) — band kế hoạch +1.750–2.150 lệch −5 từ (không đáng kể, mọi băng cứng đạt).
  Body 18.693 → **20.438 từ**: SÁT TÂM THIẾT KẾ 20.400 (±38 từ), mốc ≥19.200 vượt, sàn 18.000
  vượt từ đợt 9. Cumulative trên skeleton 6.495: +13.943 từ; **6/6 cụm mở rộng xong — 10/10
  mục đạt đích bảng 2.3**, ch6 hoàn thành cơ cấu (còn đợt 11 cổng sàn + đợt 12 chốt).
- **Splice 1 mối KHÔNG TAIL** (khác dự phóng 'đợt kế 9' là 2 vùng rời khuôn c6-r5 — §6.9+§6.10
  là mục cuối nên head 118.738 chars + draft là toàn bộ phần còn lại): head byte-identical,
  body kết thúc đúng '…quietly building toward.\n' như cũ.
- **衜 'fact-checking' thay probe**: dump cho thấy 'fact-checking' đã 3 lượt trong body
  (§6.8 đợt 9: 'multi-source fact-checking' + 'The fact-checking is the audit' + 1 lượt
  khác) — chuỗi không thể là probe 0-lượt; thay bằng 'community structures' (0 lượt, đúng
  mảng dự trữ b3[6]→[5] fact-checking community structures của worklist). Vùng mới
  KHÔNG dùng cả 2 chuỗi (verify giữ 'fact-checking' nguyên 3 lượt + kiểm §6.9/§6.10 0 lượt
  — không tiêu dự trữ). Còn lại: 'From RAG to Memory' (b3[9]→[87]) + 'non-parametric' +
  'schema-driven' đều 0 lượt giữ cho đợt 11b.
- **Trục card đúng dự đoán**: §6.9 [13]:29 (b3[1] TruthfulRAG — nguồn nặng nhất vùng,
  paper chính) · [18]:23 (b3[5] mmRAG) · [15]:10 (b3[2] mKG-RAG) · [65]:7 (b3[3]) ·
  [5]:7 (b3[6]) · [124]:10 (b3[4] WebArena-Pro) · [28]:6 (b3[8]) · [125]:6 (b3[10]
  Auditable Financial). 41 → 98 lượt (+57). Toàn chương 671 → 728 lượt (+57) / 42 nguồn.
- **Góc riêng cụm F giữ trọn — Verify**: SkinMind tên đúng 1 lượt (skeleton F1.1; câu mới
  dùng 'the dermatology case/fix') · [124]/[125] chỉ sống trong §6.9 (FA first @§6.9) ·
  P18 research-agenda nguyên chuỗi '[124, 18]'×2 + '[15, 5]' + '[13, 65]' + '[65]' ·
  0 con số mới vùng mở rộng (b3 định tính) · 0 lấn artifact §6.2/§6.5/§6.6 ·
  0 shingle 10-từ trùng câu TruthfulRAG ch5 §5.6 · §6.10 transition 'Section 6.6'
  quy ước khuôn 'Section 6.7' đợt 9 · ch5 không lặp (probe thân bài ch5 đọc DB đợt verify).
- **1 FAIL giả đã vá**: probe 'Section 6.6' viết thường 'the calibration thresholds' trong
  khi draft viết hoa 'The' đầu câu — vá probe chuỗi (đúng nghĩa, nội dung có sẵn) theo
  tiền lệ 40% đợt 9; KHÔNG đụng DB lần 2. Kết quả 185 PASS / 0 FAIL.
- First-appearance 17 nguồn [109]–[125] bất biến toàn vẹn qua mở rộng · 0 ký tự Việt/CJK ·
  0 heading ### · finalize PASS ngay lần chạy đầu 0 throw (tiền lệ đợt 9 giữ).

### Đợt kế (11): cổng sàn + card-check vòng 2 + gap-scan (đột 11a) — 衜 giãn chỉ khi <18.000 (11b)
- Cổng sàn đo chốt ≥18.000 (đã vượt sớm: 20.438) + card-check vòng 2 trên toàn 10 mục
  (62 khối + 14 khối chốt) + gap-scan 9 hệ + rà lặp chéo giữa các mục + rà nội chương
  + probes toàn vẹn. 衜 dự trữ 6 cụm ~1.000–1.300 từ ('community structures' · 'From RAG
  to Memory' · 'non-parametric' · 'schema-driven' + 4 cụm A-E giữ) chỉ giãn nếu cổng đo
  <18.000 — đợt 11b. Sau ch6: ch7 Routers 12 bài đo trước đặt băng khoán riêng
  (`c6-plan-measure.mjs`).
## ĐỢT 11 (18/12/2026) — CỔNG SÀN + CARD-CHECK VÒNG 2 + GAP-SCAN 9 HỆ + RÀ LẶP CHÉO + NỘI CHƯƠNG + PROBES (verify 120 PASS / 0 FAIL)

TB lệnh "Ok, tiếp hành tiếp đợt 11 thôi". Khuôn c5-r11 (đợt 11 ch5) + Phase 7 thu nhỏ. KHÔNG
mở rộng — đợt kiểm soát chốt sau 6 cụm. 1 VÁ LẶP duy nhất (intro ch6 echo ch5 §5.12 phát hiện
bằng shingle — khuôn cards-r7-patch TriRAG). Khoán dự trữ 6 cụm GIỮ NGUYÊN không tiêu.

### Sản phẩm đợt 11
| tư liệu | nội dung |
|---|---|
| `c6-r10-dump.mjs` → `c6-r10-body-dump.md` | body:ch6 post-đợt-10 20.438 từ khớp trọn (10 mục exact 3.457/1.584/2.799/1.545/1.193/3.117/2.322/1.290/2.301/552 + intro 278 · 728 lượt/42 nguồn · FA_SEC 17 nguồn bất biến · guard 6 câu đợt 5–10 đúng 1 lần · 衜 5 chuỗi 0 lượt + 'fact-checking' 3 @§6.8 · SkinMind 1 · TRIO 2 · UC Berkeley 1 · công thức CRAG + prompt verbatim nguyên · ch0–ch5 byte nguyên vẹn 50.036/42.782/73.682 (Fusion da3926a2)/82.425 (Retrieval cfbc638f)/143.222) |
| `c6-r10-gate.mjs` | cổng sàn (CHỈ ĐỌC): 20.438 ≥ 18.000 ĐẠT (+2.438) · băng đích thiết kế 19.450–21.350 ĐẠT (lệch tâm 20.400 chỉ +38) · trần mềm 21.000 trong trần · 10/10 mục bảng 2.3 trong band ĐO LẠI ĐỘC LẬP (không tin số đợt 10) → QUYẾT ĐỊNH: CHỈ CHỐT CHỨC NĂNG — KHÔNG cần đợt 11b 衜 |
| `c6-r10-gapscan.mjs` → `c6-r10-gapscan.md` | gap-scan 15 tiêu chí × 9 hệ (±700 + CẤP MỤC § khuôn Phase 7, đối chiếu card nội bộ chuỗi F/N đợt 1 — đếm lại 106 F/29 N, checklist đợt 1 ghi 105/30 chênh 1 do đếm bảng, adjudication từng ô KHÔNG đổi) + tầng đoạn 17 + X/N 11 hàng: flag 27 ô F + 12 ô N artifact → PHẦN D adjudication tay: 29 probe đích nguyên văn (RT ô2/ô3×2 · CRAG ô3 · EMF ô2/ô3/ô4 · OS ô3/ô4/ô12 · SR ô1/ô2/ô4/ô12 · CC ô3/ô12 · RH ô2/ô3/ô12 · RAFT ô2/ô3/ô4 · TR ô1/ô2/ô3×2/ô5/ô11/ô12) đều đúng 1 lần @mục nhà · 12 ô N artifact = dương tính giả regex (mis-indexing = danh từ lỗi · 'prompt work' bị phủ định · Convergence metrics = tín hiệu dừng · 'second' số thứ tự · 'loss/weighting' attention...) 0 bịa → 9/9 hệ mức 3 |
| `c6-r10-patch.mjs` + `c6-r10-restore.mjs` → `c6-r10-backups/body-before-patch.md` | VÁ LẶP DUY NHẤT: shingle pre-scan 9 cụm 10-từ ch6 × ch5 = MỘT đoạn 18 từ "the system examining its own reasoning, grading its own outputs, catching its own failure before the user does" lặp nguyên văn ch5 §5.12 (chương ĐÃ CHỐT — bất biến byte, khóa mọi đợt) ↔ ch6 intro (đợt 2 mirror hook). Nguyên tắc viết-đúng-1-lần-nơi-sở-hữu (cards-program-plan 6.4 + c6-rounds-plan 6.3, tiền lệ TriRAG ch2 Phase 7): vá bản ch6 — mệnh đề lặp → tham chiếu ngắn "the model turns the examination inward, auditing the answer it just produced and catching its own mistakes before the user ever sees them" (+5 từ · 0 trích mới — intro vốn 0 trích · 0 đụng 10 mục/refs/appendix/FA_SEC). Guard idempotent + backup + rollback + 8 post-check trước ghi (2 hook nguyên văn · câu lặp cũ 0 · câu mới 1 · shingle chéo 0) — body 20.438 → 20.443, PASS ngay lần chạy đầu |
| `c6-r10-verify.mjs` | **120 PASS / 0 FAIL** — 9 phần khuôn c5-r11: (1) cổng sàn 20.443 ≥18.000 · băng đạt · KHÔNG 11b; (2) khuôn chốt: refs 125 liên tục + khối [109]/[125] byte-khớp · 0 trích treo toàn sách (6 body + appendix) · appendix 17 chú giải [109]–[125] + 7 datasets + P20 mới/cũ · render marked 3 section · ch0–ch5 nguyên vẹn TỪ (7.184/6.357/11.321/12.346/21.020) + BYTE (50.036/42.782/73.682/82.425/143.222) · 2 artifact nguyên; (3) card-check vòng 2: 29/29 probe đích + 12/12 N-artifact ngữ cảnh; (4) probes chống tụt: P1–P19 19/19 + [11]=5 [121]=5 [116]≥6 (29 exact) · 42 probe hệ 42/42 · baseline r1 159/159 nguyên văn (formula đếm riêng ở phần 2) · mảnh worklist A–F 218/218 đủ (A36+B40+C68+D45+E18+F11) + dài ≥30 ký tự đúng 1 lần 193/193 · skeleton 6 cặp file đợt 5–10: 26+34+39+25+30+33 = 187/187 câu nguyên văn · guard 6/6 · vá hồi quy 4/4 (câu mới 1 @intro · câu lặp cũ 0 · ch5 giữ 1 bản gốc · intro 0 trích) · transition 10/10; (5) numcheck: 0 con số ngoài nguyên liệu toàn body (c6-r0-bodies.txt, strip refs §6.x/Section 6.x) + 17 quy tắc đặc thù (28% kèm hallucination rates · 22% cấm · 34% §6.2 · 40–60% §6.3 · '40 to 60%' §6.4 · 60% thô 4 standalone 2 · 90% 2 (80–90% §6.3 + medical §6.6) · 40% 5 (§6.2:1 §6.3:2 §6.4:1 §6.8:1) · 0 mới vùng F · 2.3/3.2 times 2+ledger 1 · 10,000 queries daily · 30%-distractor 1); (6) chống lặp + N-cấm: 0/29 name-drop · SkinMind 1 §6.9 · [65] 2 mảng (parse nhóm trích) · TRIO 2 §6.6 · UC Berkeley 1 §6.8 · RRF 1 role + 0 công thức toàn body · hypothetical-document 2 @§6.7 (r1 mở + E1.2 pedigree đợt 9) · fact-checking 3 (1 @§6.7 + 2 @§6.8, 0 vùng F — khuôn r9) · 衜 5 chuỗi 0 (From RAG to Memory/non-parametric/schema-driven/community structures/educational) · police equipment 1 · fraud detection 0 · [77][94][22][74][99] treo cấm · ownership b2/b9 8 probe · non-lấn artifact 4 vùng · §6.7 không bảng/công thức reranker ch2; (7) rà lặp chéo: shingle ch6 × ch0–ch5 = 0 SAU VÁ · nội chương 10 mục pairwise = 0 (quy tắc 2.5) · ch0 brief confidence · STAR-RAG 28%/22% cụm nguyên 1 lần toàn sách @ch2 §3.2 · rerank card ch2 (da3926a2) nguyên vẹn; (8) trích/pool: FA_SEC 17 nguồn bất biến · [112] sau [113] · [124]/[125] chỉ §6.9 · §6.10 0 trích · 7 pool đúng nguyên-lượng-lượt §6.1 {1,21,42,49,109,110,111,112,113,114} 126 · §6.2 {6,11,13,15,18,40,115,116} 49 · §6.5 {1,6,8,37,75,118} 40 · §6.6 {3,12,14,15,65,119,120,121,122,123} 108 · §6.7 {8,12,37,38,116} 80 · §6.8 {17,37} 41 · §6.9 {5,13,15,18,28,65,124,125} 98 · floors trục card §6.1 [109]:22 [114]:29 + §6.9 [13]:29 [18]:23 [15]:10 [65]:7 [5]:7 [124]:10 [28]:6 [125]:6 · 728 lượt/42 nguồn; (9) bảng đích/đạt 10/10 + phân bổ từng mục |

### Ghi chú kỹ thuật đợt 11
- **Đếm ô card chênh 1**: bảng card đợt 1 (cards-internal phần ch6) đếm lại = **106 F + 29 N**
  (checklist đợt 1 ghi 105 F + 30 N) — sai lệch do đếm bảng, KHÔNG đổi card, adjudication theo
  chuỗi bảng gốc, ghi chú minh bạch ở gapscan phần D.
- **Vá lặp = tham chiếu ngắn đúng nguyên tắc**: ch5 §5.12 sở hữu câu định nghĩa mirror (đã
  chốt + byte-identical khóa); ch6 intro đợt 2 lặp 18 từ nguyên văn → shingle 9 cụm. Vá +5 từ
  nối mới, 2 hook verify nguyên văn, 10 mục byte-identical, 0 trích mới. Post-check: shingle
  chéo 0 + nội chương 0. Body 20.438 → 20.443 (cumulative trên skeleton 6.495: +13.948).
- **Gap-scan vòng 2 khớp vòng 1**: 27 ô F regex-flag đều có probe đích nguyên văn @mục nhà
  (regex tiêu chí chung Phase 7 hụt từ vựng ch6 — tiền lệ 50 ô ch5); 12 ô N dương tính giả,
  numcheck khóa 0-bịa toàn body.
- **2 probe điều chỉnh ngôn ngữ sau mở rộng** (khuôn ch5 'quiet epistemic'): hypothetical-document
  1 → 2 lượt (đợt 9 E1.2 pedigree thêm, đều @§6.7) · fact-checking 3 lượt = 1 @§6.7 + 2 @§6.8
  (r9 khóa length + không lấn §6.9/§6.10 — giữ đúng).
- **Chuẩn hóa nhãn ch2/ch3**: order 2 = da3926a2 = Fusion & Rerank (11.321 từ · 73.682 chars) ·
  order 3 = cfbc638f = Retrieval Units (12.346 từ · 82.425 chars). Script c6-r4…r9 SIZES gán
  nhãn ch2/ch3 hoán vị nhưng assert theo ID (byte đúng từng ID) — mọi verify cũ đúng bản chất;
  đợt 11 đã chuẩn hóa nhãn + map đúng.
- **Khoán dự trữ 6 cụm GIỮ NGUYÊN** ('community structures' · 'From RAG to Memory' ·
  'non-parametric' · 'schema-driven' + cụm A–E giữ): chỉ giãn nếu cổng sàn <18.000 — đã không
  cần; giữ cho khoán tương lai.

### Đợt kế (12): chốt chương — verify tổng thể khuôn chốt 8 bước (refs liên tục · 0 trích treo ·
chú giải khớp · render · 0 Việt/CJK · 10 mục nguyên vẹn · số từ cuối · preface/thương hiệu không
đụng) + đo tỷ lệ cuối % core (22.256)/toàn bộ (29.133) đối chiếu bảng đích 2.3 + KHÔNG xuất bản
thử PDF/EPUB + commit tư liệu toàn chương + push + xác minh GitHub API + báo cáo TB bảng card
9 hệ trước/sau + bảng đích/đạt 10 mục. Sau ch6: ch7 Routers 12 bài đo trước đặt băng khoán
riêng (`c6-plan-measure.mjs`).

## ĐỢT 12 (18/12/2026) — CHỐT CHƯƠNG: VERIFY TỔNG THỂ KHUÔN CHỐT 8 BƯỚC + ĐO TỶ LỆ CUỐI (verify 126 PASS / 0 FAIL)

Khuôn c5-r12-final-verify.mjs viết lại cho ch6 (10 mục §6.1–§6.10 · refs [1]–[125] · body 20.443)
+ khóa hồi quy đợt 11 (c6-r10-verify.mjs) tái chạy toàn bộ trước khi chốt. **0 ghi DB — đợt 12
thuần kiểm chứng + tư liệu (±0 body)**: body:ch6 giữ nguyên 20.443 từ như đợt 11 sau vá intro.

### Sản phẩm đợt 12
| tư liệu | nội dung |
|---|---|
| `c6-r12-final-verify.mjs` | **126 PASS / 0 FAIL** — 12 phần: (1) refs 125 mục liên tục [1]–[125] + khối [109]/[125] byte-khớp khối đợt 3; (2) 0 trích treo toàn sách 6 body (111·123·212·342·494·728 lượt) + appendix + 2 artifact (công thức CRAG fenced + prompt verbatim đúng 1 lượt @§6.6); (3) appendix 125 chú giải khớp References 0 lệch + 17 chú giải mới [109]–[125] đúng thứ tự + 7 đoạn datasets + P20 mới/cũ; (4) render marked sạch 9 section (6 body + refs + appendix + preface); (5) 0 ký tự Việt/CJK (preface chỉ 3 chữ ký tác giả); (6) 10 heading §6.1–§6.10 liền mạch + 0 ###/trùng + outline chương cũ nguyên vẹn (ch0 §1.1–1.8 · ch1–ch3 §x.1–§x.9 · ch5 §5.1–§5.12); (7) body **20.443 từ** = intro 283 + 10 mục exact (3.457·1.584·2.799·1.545·1.193·3.117·2.322·1.290·2.301·552) + ch0–ch5 nguyên vẹn từ+byte (7.184/6.357/11.321 Fusion/12.346 Retrieval/21.020 · 50.036/42.782/73.682/82.425/143.222 chars); (8) preface nguyên vẹn 929 từ + sạch The Source 7 phần; (9) 0 placeholder/TODO/XXX + 131 nhóm gộp [n, n] đúng format; (10) transition ch5→ch6→ch7 8/8 (mirror intro + §6.10 routers/active/agentic + ch0 §1.8 khớp + §6.5 forward-ref router + §6.8 bridge §6.9); (11) KHÓA HỒI QUY ĐỢT 11 đủ: CARD gap-scan 29/29 + N-artifact 12/12 + P1–P19 19/19 + P20 + [11]=5 [121]=5 [116]≥6 (29 lượt) + 42 probe hệ + baseline r1 159/159 nguyên văn + mảnh worklist A–F 218/218 đủ (A36+B40+C68+D45+E18+F11) + dài ≥30 ký tự đúng 1 lần 193/193 + skeleton 6 cặp file đợt 5–10 26+34+39+25+30+33 = 187/187 câu nguyên văn + guard 6/6 + vá shingle hồi quy 4/4 (câu mới 1 @intro · câu lặp cũ 0 · ch5 giữ bản gốc · intro 0 trích) + numcheck 0 con số ngoài nguyên liệu toàn body + 17 quy tắc đặc thù (28% kèm hallucination rates · 22% cấm · 34% §6.2 · 40–60% §6.3 · '40 to 60%' §6.4 · 60% thô 4 standalone 2 · 90% 2 · 40% 5 · 0 mới vùng F · 2.3/3.2 times 2+ledger 1 · 10,000 queries daily · 30%-distractor 1) + N-cấm 0/29 name-drop + SkinMind 1 §6.9 + [65] 2 mảng (§6.6+§6.9) + TRIO 2 §6.6 + UC Berkeley 1 §6.8 + RRF 1 role 0 công thức toàn body + hypothetical-document 2 §6.7 + fact-checking 3 (0 vùng F) + police equipment 1 + fraud detection 0 §6.6 + [77][94][22][74][99] treo cấm + dự trữ 6 cụm 0 lượt ('From RAG to Memory'/'non-parametric'/'schema-driven'/'community structures'/'educational') + ownership b2/b9 8 probe (§6.3 chi phí LỚP + grader-first 40–60% · §6.4 trình tự + trỏ chéo, không lẫn) + non-lấn artifact 4 vùng + §6.7 không bảng/công thức reranker ch2 + shingle 10-từ chéo ch6×ch0–ch5 = 0 + nội chương 10 mục = 0 + ch0 giữ brief confidence + STAR-RAG 28%/22% 1 lần toàn sách + rerank card ch2 (da3926a2) nguyên vẹn + FA_SEC 17 nguồn bất biến + [112] sau [113] + [124]/[125] chỉ §6.9 + §6.10 0 trích + 7 pool đúng nguyên-lượng-lượt (§6.1 10 nguồn 126 · §6.2 8 nguồn 49 · §6.5 6 nguồn 40 · §6.6 10 nguồn 108 · §6.7 5 nguồn 80 · §6.8 2 nguồn 41 · §6.9 8 nguồn 98) + floors trục card §6.1 [109]:22 [114]:29 + §6.9 8 floors ([13]:29 [18]:23 [15]:10 [65]:7 [5]:7 [124]:10 [28]:6 [125]:6) + 728 lượt/42 nguồn; (12) ĐO TỶ LỆ CUỐI: body 20.443 = **91,9% thước core (22.256) · 70,2% thước toàn bộ (29.133)** · sàn cứng 18.000 đạt +2.443 · trần mềm 21.000 trong trần · băng đích thiết kế 19.450–21.350 đạt (lệch tâm 20.400 chỉ +43) · bảng đích/đạt 10/10 ĐẠT 0 hụt 0 vượt (§6.1 86% · §6.2 86% · §6.3 89% · §6.4 92% · §6.5 88% · §6.6 88% · §6.7 88% · §6.8 90% · §6.9 87% core · §6.10 chốt/transition) · phân bổ trích 10 mục 126·49·107·79·40·108·80·41·98·0 · outline toàn sách: 6/9 chương biên tập xong — body tổng 78.671 từ · toàn bản thảo 91.398 từ (+preface 929 +refs 2.518 +appendix 9.280) |
| `c6-r12-verify-output.txt` | toàn văn bằng chứng chạy **126 PASS / 0 FAIL** (exit 0) — script CHỈ ĐỌC tái chạy được bất cứ lúc nào cho cùng kết quả; kèm khối informational "CARD 9 HỆ TRƯỚC/SAU" in bằng chứng mức trước (đếm tên hệ trong ch0–ch5) |

### Ghi chú kỹ thuật đợt 12
- **DB state unchanged**: 0 ghi DB toàn đợt — body:ch6 20.443 từ nguyên vẹn như đợt 11 sau vá
  intro; đợt 12 chỉ verify + tư liệu + commit + push + xác minh GitHub API + báo cáo TB (đúng
  khuôn c5 đợt 12 "0 ghi DB toàn đợt 12 — thuần kiểm chứng + tư liệu").
- **Đếm mảnh động**: baseline r1 in 159/159 (label lịch sử "160 mảnh" — mảnh công thức CRAG đếm
  riêng ở phần 2, khớp ghi chú đợt 11), mảnh A–F 218/218, skeleton 187/187 — mọi con số đếm
  runtime từ script, không nhắm sẵn.
- **Bảng card 9 hệ trước/sau (báo cáo TB)**: 8 hệ trước mức 0 (chưa có trong sách — body ch6 0 từ
  trước đợt 1, 0 tên ch0–ch5) → sau mức 3; TruthfulRAG trước mức 1 (tên 4 lượt: 3 @ch0 §1.4–§1.5
  brief + 1 @ch5 §5.6 multimodal — chưa có card/mục riêng) → sau mức 3 (card đầy nhất chương
  14 F + 1 N). Card đợt 1: 105 F + 30 N (đếm lại gap-scan 106 F + 29 N — chênh 1 do đếm bảng,
  adjudication không đổi).
- **Push + xác minh GitHub API**: push origin + github (2 remote trỏ cùng repo
  vietnq130593-code/the-source — không có remote private riêng nào cấu hình trong repo này) +
  curl GitHub API xác minh commit HEAD sau push. Hash commit ghi trong báo cáo TB (tự tham chiếu
  bất khả trong chính commit — giữ nguyên tắc 1 commit/đợt như đợt 1–11).
- KHÔNG xuất bản thử PDF/EPUB (giữ chỉ thị TB từ đợt 6 ch3).

### Đợt kế: ch7 Routers, Active Retrieval & Agentic RAG (12 bài) — cùng khuôn 12 đợt + cổng sàn,
đo trước đặt băng khoán riêng theo phương pháp `c6-plan-measure.mjs` (khuôn c6-plan-measure.mjs);
sau đó ch8 Measuring RAG (6 bài) · ch9 RAG Security (3 bài) cùng khuôn.
