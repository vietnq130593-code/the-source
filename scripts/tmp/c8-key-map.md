# C8 KEY MAP — CHƯƠNG 8 MEASURING RAG

## Header chốt (đo đạc 20/12/2026 — c8-plan-measure.mjs → c8-plan-measure.txt)

Chapter: `8ebe17e3-843d-40f1-8103-d0a15a8a2774` (order 8 · display **Chapter 8** ·
heading §8.x; từ ch8 display khớp order vì order 7 bỏ trống).
Kế hoạch: `c8-rounds-plan.md` (**9 đợt co giãn** theo chỉ thị TB 20/12 — sàn 11.000).
Khuôn: ch5/ch6/ch7 quy trình v2 — chức năng giữ nguyên (card trước → skeleton → đánh
số 1 lần → rà biên tập viên → mở rộng → cổng sàn → chốt), số đợt mở rộng co 6→3 theo
khối chất liệu.

**6 bài gốc (core / toàn bộ — đo từ SNAPSHOT CỤC BỘ `db/book-snapshot.json` pull
19/12 09:43 đã byte-verify đợt 11/12 ch7 · 0 egress · restriction 402):**

| bài | tiêu đề | core | toàn bộ | heading ## nội dung | trích duy nhất |
|---|---|---|---|---|---|
| b1 | Beyond the Golden Set: Systematic Biases in LLM-as-Judge Evaluation and the Gap with Human Perception | 4.202 | 5.035 | 8 | 14 |
| b2 | The Evaluation Chasm: Why RAG Systems Score Differently on LLM Judges vs. Human Evaluation in Context-Intensive Tasks | 2.801 | 3.531 | 5 | 8 |
| b3 | Beyond Holistic Judgments: How Specialized RAG Metrics Reveal What General LLM-as-Judge Approaches Miss | 1.659 | 2.171 | 7 | 10 |
| b4 | DSPy's Compilation Mechanism: Holistic Pipeline Optimization vs. Discrete Component Tuning | 1.368 | 2.269 | 5 | 10 |
| b5 | Regression Testing for Retrieval Pipelines: Detecting Silent Quality Degradation Before Users Do | 2.113 | 2.647 | 7 | 10 |
| b6 | The Golden Set Dilemma: Balancing Coverage, Representativeness, and Cost in RAG Evaluation | 1.124 | 1.712 | 6 | 9 |
| | **TỔNG** | **13.267** | **17.365** | **38** | **61** |

Nguyên liệu đặc thù ch8: gần như KHÔNG có heading `###` (2 toàn chương) — đơn vị
chiều sâu là cụm theo heading `##` (38 cụm, ước 38–44 khối ### body). RAGAS chỉ 1
lượt · ARES 1 · TruLens 1 — card ghi đúng mức nguồn. §7.12 ch7 đã hứa: *"golden sets
and their costs, judges and their biases, regression run as a habit rather than an
event"* — intro ch8 đón đúng thứ tự. Cross-chapter hiện có: golden set @ch2/ch3/ch6
(tham chiếu ngắn) · faithfulness 2 + context precision 1 @ch2 · benchmark rải
(ch6 17 lượt).

## KẾ HOẠCH 9 ĐỢT (20/12 — TB chỉ thị số đợt co giãn, chờ TB duyệt)

TB 20/12: *"Mỗi chương có cấu trúc số lượng bài khác nhau, số từ khác nhau nên số
đợt cần triển khai chương có thể sẽ nên khác nhau. Chương 8 chỉ cần không dưới
11.000 từ là được"* → đo trước (0 egress) → `c8-plan-measure.mjs` chạy từ snapshot:
core 13.267 / toàn bộ 17.365 / 61 trích chưa gộp / sàn 11.000 = 82,9% core (63,3%
toàn bộ) · đích thiết kế 11.300–12.400 (85,2–93,4% core) · phân bổ 7 mục 11.080–12.480
(83,6–94,0%) · trần mềm 12.500. Bảng đích 7 mục: §8.1 golden set (b6) 1.000–1.150 ·
§8.2 specialized metrics (b3) 1.400–1.600 · §8.3 DSPy (b4) 1.150–1.350 · §8.4 judge
biases (b1 trục) 2.900–3.200 · §8.5 chasm (b2) 2.100–2.300 · §8.6 regression (b5)
1.800–2.050 · §8.7 chốt + transition ch9 450–550 · intro ~280. 9 đợt: 4 nền (card/skeleton/đánh số [144]+/rà biên tập
viên) + 3 mở rộng (đ5 instrument stack b6+b3+b4 +2.200–2.900 · đ6 b1 trục
+2.400–2.900 · đ7 chasm+regression b2+b5 +3.000–3.500) + đ8 cổng sàn (hụt → 8b 衜) +
đ9 chốt. Ownership: cặp judges b1/b2 + golden set 3 ngã b6/b4/b1. Egress: mỗi đợt
dump 1 lần explicit columns → scan cục bộ; SQL-mgmt API ghi DB. Tư liệu:
c8-plan-measure.mjs + c8-plan-measure.txt + c8-rounds-plan.md.

## ĐỢT 1 — RÀ NGUYÊN LIỆU + CARD 15 Ô × 6 HỆ + WORKLIST + OWNERSHIP + CROSS-CHAPTER (20/12/2026)

TB lệnh "Tiến hành đợt 1" (sau khi duyệt 9 đợt — plan commit 7aa8c43). KHÔNG ghi DB.
Kỷ luật egress giữ nguyên restriction 402: dump đọc SNAPSHOT CỤC BỘ db/book-snapshot.json
(pull 19/12 09:43 byte-verify đợt 11/12 — đợt 11/12 không ghi DB nên còn hiện hành) +
drift probe MGMT-API duy nhất length(contentMd) 6 bài **6/6 PASS** (37551/27354/16333/
17530/20002/13601 chars == snapshot; updatedAt 29/11–08/12) — egress cả đợt ~0,3KB.

Tư liệu đợt 1: c8-r0-dump.mjs (khuôn c7-r10-dump.mjs đổi nguồn snapshot; **vá regex
trích** bắt cả "[2,3]" không space — regex cũ `, ` bỏ sót) → c8-r0-dumps/b1–b6.md +
references.md + meta.json · c8-r0-refs.txt (References section từng bài) ·
c8-r0-crosschapter.txt · cards-internal.md phần ch8 (bảng tóm tắt + 6 card chi tiết +
18 phụ hệ tầng đoạn + X + N + ô nặng + quyết định) · c8-r0-worklist.md (40 đơn vị: 38
khối heading + §8.7 2 khối + intro; đích 11.080–12.379 + intro ~280).

Kết quả đối chiếu số đo: 6/6 bài core/toàn khớp c8-plan-measure ±0 (4202/5035 · 2801/3531
· 1659/2171 · 1368/2269 · 2113/2647 · 1124/1712 = 13.267/17.365) · 38 heading nội dung ✓ ·
body-cited unique: b1 5 (+4 appendix) · b2 7 · b3 9 (+1) · b4 2 · b5 9 (+1) · b6 9.

CARD 6 HỆ (cards-internal.md): **69 F (7 F\* văn xuôi) + 21 N** — Golden-Set-Construction
(§8.1, b6, 12 F/3 N) · Specialized-RAG-Metrics (§8.2, b3, 10 F/5 N — RAGAS/ARES/TruLens
đề danh đúng 1 lượt intro) · DSPy-Compilation (§8.3, b4, 12 F/3 N — body chỉ trích [1,2]→
[8],[3], framework knowledge từ appendix, KHÔNG bịa trích paper DSPy) · LLM-as-Judge (§8.4,
b1 trục, 13 F/2 N) · Evaluation-Chasm (§8.5, b2, 10 F/5 N — thuần tái dùng) ·
Regression-Testing (§8.6, b5, 12 F/3 N — PSI 0.1-0.2 artifact số). Band skeleton suy ra
2.900–3.500 ✓ khớp kế hoạch.

N 0 BẰNG CHỨNG quan trọng (sửa giả định kế hoạch): **position/verbosity/self-preference/
length bias 0 lượt — CẤM bịa** (bias taxonomy b1 = privilege separation · syntactic ·
edge-case · recency/popularity 1 lượt · process-blindness · tone-blindness ·
surface-similarity) · **pairwise/pointwise 0** (chỉ rubric 6 lượt) · **Cohen/Krippendorff/
inter-rater 0 — 0 số liệu agreement** (narrative mức "markedly different results" b2, không
định lượng) · 8 nguồn chỉ-refs/appendix-treo không dùng (b1[7,9,13] · b3[10] · b4[4,5,8,10] ·
b5[7,10] refs/appendix — kể cả [31],[34],[68],[127] đã có số sách nhưng 0 body-trích).

TÁI DÙNG 16 nguồn xác nhận: [3] KAPING · [5] CommunityKG · [8] enterprise-KG · [12] ToG-2.0 ·
[13] TruthfulRAG · [15] mKG-RAG · [17] ICMLA-Tensor · [18] mmRAG · [28] Temporal-Causal ·
[37] FRAG · [44] IoT-Compliance · [61] Talk2Doc · [65] SkinMind · [79] Schema-Matching ·
[86] Decision-Columns · [125] Auditable-Financial. **MỚI 12 ứng viên body-cited** (đúng băng
kế hoạch 10–20): WhoGrades · DualTier · Leaderboard · CARTBench · LuthorSQL · ClinPharm ·
SWE-CoWork · EvidenceGoverned · Behavioral-Trajectories · ViRA · OmniEEG · ATE-Causal —
đợt 3 đánh [144]+ theo first-appearance. §8.5 THUẦN tái dùng (0 nguồn mới).

CROSS-CHAPTER (c8-r0-crosschapter.txt): RAGAS/DSPy/MIPRO/LLM-as-judge/regression-test/
specialized-metric/evaluation-chasm **0 hit ch0–ch7+preface** — card chính ch8 hoàn toàn
mới. Chỗ cũ GIỮ tham chiếu ngắn: golden set 4 (ch2 §3.3 · ch3 §4.2+§4.8 · ch7 §7.12 = lời
hứa transition) · faithfulness 3 (ch2 §3.2 ×2 · ch3 §4.2) · context precision 1 (ch2
§3.2) · human evaluation 1 (ch2 §3.4). Benchmark 60 lượt rải (ch7 17) = từ nền — numcheck
+ shingle đợt 8.

OWNERSHIP chốt (cards-internal ch8 mục QUYẾT ĐỊNH): cặp judges b1/b2 (bias taxonomy @§8.4
vs cơ chế lệch @§8.5; 4 điểm methodology b1 ≠ 4 điểm b2; hybrid b1 sở hữu — b2/b3 tham
chiếu ngắn; training-data bias 2 góc tách câu từ) + golden set 3 ngã (b6 xây dựng @§8.1 ·
b4 chất liệu compile @§8.3 · b1 chuyển tiếp 1–2 câu) + 7 cờ shingle đợt 8 (§8.4↔§8.5 ·
golden 3 ngã · benchmark-ch7 · hybrid 3 chỗ · training-bias 2 góc · §8.6 vs ch5 §5.11 ·
surface-level b1×b2). Transition: intro đón §7.12 đúng 3 nhạc thứ tự golden→judges→
regression; §8.7 hứa ch9 Security.

Numcheck khoán 3 số đặc thù: **143,209/125 @§8.1 A1.3** · **0.1-0.2 @§8.6 F1.2** · **80
@§8.3 C1.3** — mỗi con đúng 1 khối nhà; "hundreds-or-thousands" 1 lần @C1.3 (b4+b6 chung
2 nguồn [8],[3]).

TỰ ĐỐI CHIẾU TRÍCH (c8-r0-quotecheck.mjs — khuôn "tự đối chiếu ±0" đợt 1 ch7): 161
chuỗi kép trong card ch8 → sau lọc văn Việt/bảng: **131 mảnh trích PASS / 0 FAIL** —
mọi trích nguyên văn VERBATIM với dump đúng bài nhà (chuẩn hoá nháy '"/“” + marker trích
[n] gắn cuối; 7 chỗ card sửa lại cho đúng verbatim trước khi PASS: b6 ô12 dermatology
full-sentence · b3 ô6 Context hoa · b1 ô8 thêm "..." giữa 2 câu (source chen câu
"increasingly important") · b2 ô14 CAS/SRI/MRS full form · b5 ô12 "precision at 10 (P@10)"
· b5 ô14 tách 4 dòng danh sách appendix · b5 ô15 "For retrieval pipelines, this might").

Tiếp theo: đợt 2 — biên tập hợp nhất 6 bài → body 7 mục §8.1–§8.7 THEO card + intro ~280
đón 3 nhạc, đích 2.900–3.500, nguồn mới đánh tạm {{ch8-n}}, ghi DB c8-r1-finalize.mjs
(guard idempotent + backup + rollback, SQL-mgmt API).

## ĐỢT 2 — BIÊN TẬP HỢP NHẤT 6 BÀI → BODY 7 MỤC §8.1–§8.7 THEO CARD (21/12/2026)

TB lệnh "Tiến hành đợt 2". Ghi DB section `body:8ebe17e3-843d-40f1-8103-d0a15a8a2774` MỚI
(đo đợt 1: 0 từ — chưa từng có body; INSERT id `439cf59b…`, rollback = xoá — c8-r1-rollback.md).
Kỷ luật egress restriction 402: KHÔNG Prisma/TCP — SQL-qua-MGMT-API (c8-sql-db.mjs khuôn
c7-r8-sql-db.mjs + nâng cấp hashRows probe md5/length + insertSection ON CONFLICT +
deleteSection); đọc lớn 0 lần — đối chiếu references bằng **md5 DB == md5 snapshot byte-identical**
(24.103 chars — snapshot pull 19/12 còn hiện hành), body:ch8 xác nhận chưa tồn tại trước ghi.
Egress đợt: 3 probe md5 (~100B mỗi) + 1 INSERT draft 24.515 chars (~23,9KB — chi phí ghi
bắt buộc) ≈ 24,2KB.

Tư liệu đợt 2: c8-r1-draft.md (body hoàn chỉnh) · c8-sql-db.mjs · c8-r1-finalize.mjs
(guard idempotent + backup + verify md5 sau ghi) · c8-r1-verify.mjs → c8-r1-verify-output.txt
(**65 PASS / 0 FAIL**) · c8-r1-body-backup.md (rỗng — trạng thái gốc) · c8-r1-rollback.md.

KẾT QUẢ SỐ TỪ (md5 sau ghi byte-khớp draft): **3.408 từ** trong băng đợt 2.900–3.500 ✓ —
intro 263 (thiết kế ~280) · §8.1 332 (250–290) · §8.2 423 (350–395) · §8.3 372 (290–330)
· §8.4 732 (730–815 ✓) · §8.5 589 (520–580) · §8.6 537 (450–505) · §8.7 160 (110–125).
5 mục viết giàu hơn ước worklist +10–30% (skeleton giàu — mọi ô F đều đủ baseline sớm);
tổng vẫn trong băng cứng, đích cuối bảng 2.3 không bị đe (đợt 5–7 giãn từ nền cao hơn →
delta cụm nhỏ hơn băng ước nhưng đích CHIỀU SÂU từng mục là chuẩn đối chiếu — khuôn đợt 10
ch7 "đích CỨNG ưu tiên").

NỘI DUNG ĐÃ GHI: intro đón đúng 3 nhạc hứa §7.12 NGUYÊN VĂN đúng thứ tự
golden-sets→judges→regression (1 lần duy nhất toàn body, không lặp §8.x) + map 7 mục;
§8.1–§8.7 liền mạch trục dựng→đo→compile→judge→chasm→canh→chốt; §8.7 hứa ch9 Security đúng
mức (Adversarial prompts, poisoned knowledge, unauthorized access — 2 câu, 0 triển khai).

CARD CHECK: **68/68 ô F theo bảng tóm tắt card có baseline** (b6 11/11 · b3 10/10 · b4 12/12
· b1 13/13 · b2 10/10 · b5 12/12 — note: đợt 1 tally "69 F" do ô b6.8 đếm lệch, bảng tóm tắt
b6.8 = N nên thực 68 F/22 N) + 18/18 phụ hệ tầng đoạn đúng mức nguồn (RAGAS/ARES/TruLens
đề danh đúng 1 lượt @§8.2 intro · MIPRO @§8.3 có trích [8,3] · Dual-Tier card @§8.4 + góc
monitoring @§8.6 · CARTBench rubric @§8.4 + nuance 1 câu @§8.6 · LuthorSQL attribution 1 câu
KHÔNG name-drop · Leaderboard trích KHÔNG name-drop · SWE-CoWork 2 câu @§8.6 · OmniEEG/ViRA/
ATE/Behavioral @§8.1 · ClinPharm @§8.2 · Evidence-Governed @§8.6 · Decision-Columns [86] +
Auditable-Financial [125] tái dùng góc monitoring).

OWNERSHIP verify PASS: (1) cặp judges — 0 shingle 10-từ §8.4↔§8.5; training-bias 2 góc tách
câu từ (§8.4 style-loop "overrepresented styles rated higher" ≠ §8.5 insufficient-context
"thin on nuanced contextual assessment"); hybrid — §8.4 SỞ HỮU taxonomy, §8.5 chỉ "automated
screening with human final validation" tham chiếu, §8.2 chỉ "Section 8.4 owns that taxonomy"
1 câu. (2) Golden set 3 ngã — §8.1 nhà xây dựng; §8.3 tham chiếu ngắn "The golden set built in
Section 8.1" đúng 1 câu; §8.4 chuyển tiếp "Beyond the golden set" 1-2 câu; 0 shingle
§8.1+§8.3↔§8.4. (3) 3 số đặc thù đúng mục nhà: 143,209/125 @§8.1 · 0.1-0.2 @§8.6 · 80 examples
@§8.3; "hundreds or thousands" 1 lần @§8.3. Thêm: 0 shingle §8.5↔§8.6 (cặp kề cụm 3).

TRÍCH DẪN: tái dùng **16 nguồn** đúng 134 lượt ([3,5,8,12,13,15,17,18,28,37,44,61,65,79,86,125]
— 0 treo, 0 vượt [143], refs DB nguyên vẹn 143 mục md5 không đổi); nguồn mới **12 ứng viên**
đánh tạm {{ch8-1..12}} 51 lượt, first-appearance 1→12 liên tục: ViRA · Behavioral-Trajectories
· OmniEEG-Bench · ATE-Causal · ClinPharm · WhoGrades · CARTBench · LuthorSQL ·
Beyond-the-Leaderboard · Dual-Tier · Evidence-Governed · SWE-CoWork (đợt 3 map [144]+ theo
đúng thứ tự này). §8.5 THUẦN tái dùng (0 nguồn mới) như kế hoạch. CẤM giữ nguyên: 0 position/
verbosity/self-preference bias · 0 pairwise/pointwise · 0 số liệu agreement (narrative
"markedly different" đúng 1 lần) · 0/19 name-drop hệ cũ + 8 nguồn chỉ-refs-treo · mmRAG chỉ
1 lượt tên benchmark dataset @§8.5.

Tiếp theo: đợt 3 — chốt đánh số [144]+ map MỘT lần theo first-appearance (References +
Appendix + body syncing trong MỘT lần ghi, khuôn c3-r5-finalize/c7-r2; ước [144]–[155]).

## ĐỢT 3 — CHỐT ĐÁNH SỐ [144]+ MAP MỘT LẦN + REFERENCES + APPENDIX (21/12/2026)

TB lệnh "Ok, tiến hành đợt 3. Sau đó push code để nhỡ sandbox reset thì khỏi mất dữ liệu".
GHI MỘT LẦN 3 section: body:ch8 (map placeholder) + references (143→154 mục) + appendix (7→8 khối).

**PHÁT HIỆN DUPE-GATE (sửa khoán đợt 1 "12 ứng viên MỚI" → 11 MỚI + 1 TÁI DÙNG):**
{{ch8-9}} Beyond-the-Leaderboard (b1[3]/b1[4] — DOI 10.48550/arXiv.2607.05775) ĐÃ CÓ SỐ
SÁCH **[29]** — khối Chapter 1 của References, đã body-cited 10 lượt (ch0 ×1 · ch2 ×1 ·
ch3 ×1 · ch6 ×7) và annotate tại appendix khối Chapter 1. Đợt 1 chỉ đối chiếu title/DOI
ứng viên với [126]-[143] (khoảng trống scan — ứng viên ch7 0 dùng ≠ chưa có số sách). Đợt 3
khởi động bằng DUPE-GATE MÁY: mọi ứng viên check title+DOI case-insensitive TOÀN refs
[1]-[143] → {{ch8-9}} → [29] theo quy tắc plan §6.6 "[1]-[143] tái dùng 100%"; nguồn MỚI
chỉ còn 11 mục [144]-[154] (vẫn trong băng kế hoạch 10-20), first-appearance monotonic
giữ nguyên vì [29] tái dùng đứng ngoài hàng [144]+. Map: [144] ViRA · [145] Behavioral-
Trajectories · [146] OmniEEG-Bench · [147] ATE-Causal (§8.1 — b6) · [148] ClinPharm
(§8.2 — b3) · [149] WhoGrades · [150] CARTBench · [151] LuthorSQL · [152] Dual-Tier
(§8.4 — b1; 152 thêm góc §8.6) · [153] Evidence-Governed · [154] SWE-CoWork (§8.6 — b5).

GHI MỘT LẦN (kỷ luật egress restriction 402 — SQL-qua-MGMT-API toàn trình, 0 Prisma/TCP,
0 đọc lớn; c8-sql-db.mjs nâng cấp 2 method):
- **body:ch8**: chuỗi 15 replace() lồng NGUYÊN PHIÊN BÊN SERVER (replaceMapSection): 51
  placeholder (43 solo + [125,{11}]×2 + [37,{10}]×2 + pair[{10},{11}]×2, bare 0) → số;
  an toàn 2 LỚP: map-B (15 cặp replace chính tác) == map-A general — chứng minh md5
  byte-identical TRƯỚC khi ghi; RETURNING md5/len đối chiếu SAU ghi. Body 24.187 chars
  không qua mạng (egress ~0,7KB thay vì tái ghi 24,5KB — rẻ hơn khuôn c7-r2 full-write).
- **references**: append server-side "contentMd" || suffix (24.103 → 25.663 chars; egress
  chỉ 1.560B — không tái ghi 25KB) — 143 → 154 mục.
- **appendix**: append server-side (83.177 → 94.175 chars; egress chỉ 10.998B) — 7 → 8 khối.
- Guard: idempotent TRƯỚC drift-check (lần 2 chạy thoát 'ĐÃ GHI'); drift-check tiền trạng
  thái body == draft đợt 2 · refs/appendix == snapshot 19/12 (byte-verify md5 probe).
- Egress cả đợt: 2 probe md5 (~300B) + 3 lệnh ghi ~13,2KB ≈ **13,5KB** — 0 đọc lớn (đợt 2
  tốn 24,2KB chỉ ghi 1 section; đợt 3 chạm 3 section mà rẻ hơn).

KẾT QUẢ (c8-r2-verify.mjs → c8-r2-verify-output.txt — **100 PASS / 0 FAIL**):
- refs 154 mục liên tục [1]-[154] mỗi số 1 lần · 8 khối chương đúng thứ tự · phần cũ
  [1]-[143] prefix nguyên vẹn · DOI toàn sách 104 distinct không trùng (101 cũ + 3 mới
  [146,147,148]) · 6 entry "Hugging Face Papers (2026)" + 2 entry "arXiv (2026)" trần ·
  [29] nguyên vẹn ở khối Chapter 1.
- appendix 8 khối; khối ch8: 11 chú giải [144]-[154] title khớp ĐÚNG chuỗi refs 11/11 +
  6 đoạn datasets (Golden-set · Specialized-metric · Compilation · Judge-benchmark ·
  Chasm · Regression instruments) + KHÔNG annotate lại [29] (tái dùng — annotated ở
  Chapter 1) + 0 trích treo + 0 Việt/CJK.
- body:ch8 ±0 từ (3.408) · 0 placeholder · trích 185 lượt/28 nguồn = 17 tái dùng 141 lượt
  (16 nguồn 134 lượt đợt 2 + [29] 7 lượt) + 11 mới 44 lượt · lượt/nguồn mới khớp precheck
  {144:1, 145:2, 146:1, 147:1, 148:3, 149:8, 150:12, 151:1, 152:7, 153:7, 154:1} ·
  first-appearance [144]→[154] monotonic · 12/12 spot-check vị trí nhà (144-147 @§8.1 ·
  148 @§8.2 · 149/150/151/29/152 @§8.4 · 153/154 @§8.6).
- diff body 51/51 chỗ đổi = đúng 51 placeholder → đúng số MAP (kể cả {{ch8-9}}→29), 0 chỗ lạ.
- toàn sách: 0 trích treo (7 body cũ + preface + body:ch8 vs refs 154) · 0 chương cũ cite
  số mới [144]+ · số từ 7 chương cũ (7.184/6.357/11.321/12.346/21.020/20.443/24.139) +
  preface 929 không đổi · claims-một-lần giữ nguyên qua map (RAGAS/ARES/TruLens 1 lượt ·
  143,209/125 configs · PSI 0.1-0.2 · 80 examples · hundreds-or-thousands · markedly
  different · mmRAG 1 · 0 position/verbosity/self-preference/pairwise/agreement-stat).
- idempotent: finalize lần 2 thoát 'ĐÃ GHI', 3 md5 không đổi.

Tư liệu đợt 3: c8-r2-refs-block.md (11 mục) · c8-r2-appendix-block.md (11 chú giải +
6 datasets) · c8-sql-db.mjs (+appendSection/replaceMapSection) · c8-r2-finalize.mjs
(dupe-gate + map-A==map-B + guard idempotent-before-drift) · c8-r2-verify.mjs →
c8-r2-verify-output.txt · c8-r2-backups/ (body-before-map.md + references-143.md +
appendix-7chuong.md) · c8-r2-rollback.md (insertSection-upsert khôi phục 3 section).

Tiếp theo: đợt 4 — rà biên tập viên toàn văn body vs 6 bài (~35-50 mục, chuẩn đối chiếu
bảng 2.3) + numcheck + card-check vòng 1 + audit ownership cặp judges + golden-set 3 ngã
+ soát transition §7.12→intro ch8 + §8.7→ch9 Security.
