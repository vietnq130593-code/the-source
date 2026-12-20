# CHƯƠNG 8 — MEASURING RAG, RAGAS, GOLDEN SETS & LLM-AS-JUDGE: KẾ HOẠCH CHIA ĐỢT (SÀN KHÔNG DƯỚI 11.000)

Ngày 20/12/2026 · Theo chỉ thị TB: *"Mỗi chương có cấu trúc số lượng bài khác nhau,
số từ khác nhau nên số đợt cần triển khai chương có thể sẽ nên khác nhau. Chương 8
chỉ cần không dưới 11.000 từ là được"* — **số đợt KHÔNG còn mặc định khuôn 12**: co giãn
theo cấu trúc từng chương; ch8 sàn khoán riêng **11.000 từ** (nửa sàn ch7 22.000).
Khuôn quy trình: **v2 ch5/ch6/ch7** (`c5-rounds-plan.md` + `c6-rounds-plan.md` +
`c7-rounds-plan.md` — đã chạy trọn 3 chương: ch5 12/12 body 21.020 · ch6 12/12 body
20.443 · ch7 12/12 body 24.139 từ); các chức năng quy trình (card trước → skeleton →
đánh số MỘT lần → rà biên tập viên → mở rộng theo cụm → cổng sàn → chốt) GIỮ NGUYÊN,
chỉ SỐ ĐỢT MỞ RỘNG co theo khối chất liệu. Chương "Measuring RAG — RAGAS, Golden Sets
& LLM-as-Judge" (chapterId `8ebe17e3-843d-40f1-8103-d0a15a8a2774`, order 8 — hiển thị
Chapter 8, heading §8.x; từ chương này display khớp order vì order 7 bỏ trống), body
hiện 0 từ.

Số liệu nguyên liệu đo thực tế 20/12 (`c8-plan-measure.mjs` → `c8-plan-measure.txt` —
đọc SNAPSHOT CỤC BỘ `db/book-snapshot.json` pull 19/12 09:43 đã byte-verify đợt 11/12,
**0 egress** giữ kỷ luật restriction 402): 6 bài gốc core **13.267** / toàn bộ
**17.365** — nhẹ nhất sách kể từ ch1 (ch7: 24.364/31.520); **61 lượt trích duy nhất**
chưa gộp (ch7: 108; sau gộp ước **10–20 nguồn mới [144]+** — sách đã dùng hết [1]–[143]);
**38 heading nội dung `##`** (đã loại References/Research Appendix — ch7 có ~85 heading
con `###`, ch8 nguyên liệu gần như KHÔNG dùng `###`: chỉ 2 toàn chương → **đơn vị
chiều sâu của ch8 là cụm theo heading `##`, ước 38–44 cụm**, mỗi cụm `###` tương ứng
trong body ≥150–250 từ khi nguồn hỗ trợ); **6 hệ chính** (mỗi bài đúng 1 hệ — không có
cặp bài trùng chủ đề như b10+b12 ch7) + **1 cặp bài cần quy tắc ownership riêng**
(judges b1/b2 — cùng chủ đề đánh giá bằng judge nhưng góc khác: b1 bias hệ thống của
chính judge, b2 khoảng lệch judge–human trong tác vụ context-heavy; khuôn cặp FLARE
b3/b7 ch7) + **golden set trải 3 ngã** (b6 xây dựng · b4 chất liệu compile · b1 chỉ
chuyển tiếp "Beyond the Golden Set") — 2 điểm rủi ro lặp nội bộ, quy tắc riêng mục 2.5.
Bài trục **b1 4.202 từ = 31,7% chương** (lớn nhất); b2 2.801 kế tiếp. §7.12 đã hứa sẵn
cho ch8: *"golden sets and their costs, judges and their biases, regression run as a
habit rather than an event"* — intro ch8 phải ĐÓN đúng thứ tự đó (khuôn motif handoff
ch0 §1.8 → ch6 §6.10 → ch7 intro). Mọi con số phân bổ dưới đây tính từ đúng các số đo đó.

---

## 1. KẾT LUẬN — 9 ĐỢT (+ ĐỢT 8b 衜 BẮT BUỘC NẾU CHẠM CỔNG SÀN)

| đợt | tên | băng đợt (từ) | body sau đợt |
|---|---|---|---|
| 1 | Rà nguyên liệu + **card nội bộ 15 ô × 6 hệ chính** + worklist gắn đích từ từng khối + ownership cặp judges + golden-set 3 ngã + quét cross-chapter | 0 (chưa ghi DB) | 0 |
| 2 | Biên tập hợp nhất 6 bài → body 7 mục §8.1–§8.7 viết THEO card (baseline mọi ô nguồn hỗ trợ) + intro đón lời hứa §7.12 | 2.900–3.500 | 2.900–3.500 |
| 3 | Chốt đánh số References + Appendix — nguồn mới dồn [144]+, map MỘT lần | ±0 | 2.900–3.500 |
| 4 | Rà biên tập viên toàn văn 6 bài (~35–50 mục) + numcheck + card-check vòng 1 + **audit ownership cặp judges + golden-set 3 ngã** | +0–200 | 2.900–3.700 |
| 5 | **Mở rộng 1 — Cụm instrument stack**: §8.1 golden set (b6) + §8.2 specialized metrics (b3) + §8.3 DSPy compilation (b4) — core cụm 4.151 | +2.200–2.900 | 5.100–6.600 |
| 6 | **Mở rộng 2 — Cụm judge biases** (bài lớn nhất chương): §8.4 (b1) — core 4.202 | +2.400–2.900 | 7.500–9.500 |
| 7 | **Mở rộng 3 — Cụm chasm + regression**: §8.5 (b2) + §8.6 (b5) — core cụm 4.914 | +3.000–3.500 | 10.500–13.000 (đích CỨNG bảng 2.3: 11.080–12.480) |
| 8 | **Cổng sàn** + card-check vòng 2 + gap-scan 6 hệ + rà lặp chéo + probes: ĐO body — <11.000 → **đợt 8b 衜 bắt buộc**; 11.000–11.500 → 衜 nhẹ về đích thiết kế | +0 (hoặc 衜) | **≥ 11.000 (sàn cứng)** |
| 9 | Chốt chương: verify tổng thể, đo tỷ lệ cuối, commit, push, báo cáo TB kèm bảng đích/đạt từng mục + card 6 hệ | ±0 | 11.300–12.400 |

Khuôn chức năng y nguyên ch5/ch6/ch7: 4 đợt nền (nguyên liệu → skeleton → đánh số →
rà biên tập viên) + **3 đợt mở rộng** (ch7 là 6 — co đúng theo 6 bài/2 cụm nặng) +
cổng sàn + chốt. KHÔNG đợt xuất bản thử PDF/EPUB (giữ chỉ thị TB từ đợt 6 ch3).

---

## 2. KHOÁN MỚI ĐỐI CHIẾU SỐ LIỆU THỰC ĐO

### 2.1 Band chương trước (đo lại 20/12 — snapshot byte-verify)

| chương | body (từ) | bài | core (từ) | toàn bộ (từ) | giữ core | giữ toàn bộ |
|---|---|---|---|---|---|---|
| Ch0 The RAG Evolution Map | 7.184 | 5 | 8.377 | 11.975 | 85,8% | 60,0% |
| Ch1 Query Transformation | 6.357 | 7 | 11.794 | 14.875 | 53,9% | 42,7% |
| Ch2 Fusion & Rerank | 11.321 | 11 | 19.583 | 24.070 | 57,8% | 47,0% |
| Ch3 Retrieval Units | 12.346 | 10 | 22.795 | 28.323 | 54,2% | 43,6% |
| Ch4 Summary Trees & KG | 21.020 | 11 | 21.996 | 30.054 | 95,6% | 69,9% |
| Ch5 Self-Reflection | 20.443 | 9 | 22.256 | 29.133 | 91,9% | 70,2% |
| Ch7 Routers (vừa chốt đợt 12) | 24.139 | 12 | 24.364 | 31.520 | 99,1% | 76,6% |

Band chương khoán mới (ch4/ch5/ch7): 91,9–99,1% thước core · 69,9–76,6% thước toàn
bộ — ch8 triển khai cùng lối "triển khai gần trọn khối đặc thù".

### 2.2 Khoán → tỷ lệ giữ nguyên liệu (thước core 13.267 · toàn bộ 17.365)

| mốc | body (từ) | % core | % toàn bộ | tính chất |
|---|---|---|---|---|
| **Sàn khoán** | **11.000** | **82,9%** | **63,3%** | CỨNG — TB chỉ thị 20/12, không được xuống dưới |
| Trần khoán (mềm) | 12.500 | 94,2% | 72,0% | mềm — vượt được |
| Đích thiết kế (băng 9 đợt) | 11.300–12.400 | 85,2–93,4% | 65,0–71,5% | sàn dư biên +300 |
| Phân bổ 7 mục (mục 2.3) | 11.080–12.480 | 83,6–94,0% | 63,8–71,8% | tâm ~11.780 |

Ghi chú tính khả thi: sàn 11.000 = 82,9% core nằm gọn trong band khoán đã 3 lần đạt
(ch4 95,6% · ch5 91,9% · ch7 99,1%); mỗi khối nguồn 100 từ thường ra 90–120 từ body,
82,9–93% core = triển khai ~75–85% khối đặc thù mỗi bài + ~10–15% văn kết nối —
6 bài đều đủ chiều sâu mà KHÔNG cần nguồn mới ngoài 6 bài đã có.

### 2.3 Phân bổ đích 7 mục (căn cắt theo core từng bài — đích CHIỀU SÂU từng hệ)

| mục | hệ chủ đạo (bài nuôi) | core | đích cuối (từ) | ~% core |
|---|---|---|---|---|
| §8.1 | The Golden Set Dilemma — coverage/representativeness/cost (b6) | 1.124 | 1.000–1.150 | 89–102% |
| §8.2 | Specialized RAG metrics — faithfulness/answer relevancy/context precision (b3) | 1.659 | 1.400–1.600 | 84–96% |
| §8.3 | DSPy compilation — pipeline optimization vs component tuning (b4) | 1.368 | 1.150–1.350 | 84–99% |
| §8.4 | LLM-as-Judge — systematic biases, the gap with human perception (b1) | 4.202 | 2.900–3.200 | 69–76% |
| §8.5 | The Evaluation Chasm — judges vs human in context-intensive tasks (b2) | 2.801 | 2.100–2.300 | 75–82% |
| §8.6 | Regression testing — silent degradation before users do (b5) | 2.113 | 1.800–2.050 | 85–97% |
| §8.7 | Chốt + transition ch9 Security | — | 450–550 | — |
| intro | mở chương — đón lời hứa §7.12 (golden sets → judges → regression) | — | ~280 | — |
| | **TỔNG** | **13.267** | **11.080–12.480** | **~84–94%** |

Cơ chế đạt độ sâu: 38 heading nội dung `##` của 6 bài (b1: 8 · b2: 5 · b3: 7 · b4: 5 ·
b5: 7 · b6: 6 — đã loại References/Research Appendix) → mỗi heading có cụm `###`
tương ứng trong body **≥150–250 từ khi nguồn hỗ trợ** (ước 38–44 cụm), mọi con số đặc
thù + trace của bài có mặt và đã đối chiếu; 2 mục dài nhất chương §8.4/§8.5 vì cặp
judges (4.202+2.801 = 6.733 core = 50,7% chương) phải triển khai đủ — đúng yêu cầu
"đủ cả số lượng lẫn chiều sâu". Lưu ý b1 69–76% là đích CỨNG thấp hơn hẳn % các bài
khác: bài trục 4.202 có 8 heading nghĩa là ~360–400 từ/heading — chiều sâu ngang các
mục ch7 (§7.5: 3.284/8 heading = 410), KHÔNG phải triệt tiêu nội dung.

### 2.4 Mật độ hệ + phân tầng xử lý (thước "một loạt hệ lớn nhỏ")

Đếm tên trong 6 bài: evaluation 263 (b1: 135 · b2: 70) · judge 87 · golden set 66
(b6: 33 · b4: 27 · b1: 6) · benchmark 64 (b1: 40) · LLM-as-judge 53 · component 49 ·
human evaluator 29 · compilation 27 · DSPy 23 · monitoring 22 · degradation 21 ·
precision 20 · drift 19 · annotation 18 · human evaluation 15 · holistic 13 ·
faithfulness 12 · context precision 10 · coverage 10 · answer relevancy 9 ·
regression test/testing 9+9 · specialized metric(s) 8+8 · representativeness 8 ·
rubric 6 · recall 6 · RAGAS 1 · ARES 1 · TruLens 1 · MRR 2 · nDCG 1 · F1 1 ·
statistical significance 2.

| tầng | hệ | mức xử lý ở ch8 |
|---|---|---|
| **Card chính (6 hệ)** | Golden-Set-Construction (b6) · Specialized-RAG-Metrics (b3) · DSPy-Compilation (b4) · LLM-as-Judge (b1) · Evaluation-Chasm (b2) · Regression-Testing (b5) | mục § riêng + card 15 ô (system-cards-checklist.md) mức **3** hoặc ô N hợp lệ; đích từ theo bảng 2.3 |
| **Tầng đoạn (hệ phụ có nguồn trong 6 bài)** | RAGAS framework (1 lượt — mức tối đa nguồn cho phép) · ARES/TruLens (1 lượt mỗi cái) · hybrid human-judge protocols (b1) · pairwise/rubric protocols (b1/b3) · sample-size statistics (b6) · annotation cost strategies (b6) · MIPRO/optimizer mechanics (b4) · query distribution drift (b5) · component metric scores (b5) · embedding drift analysis (b5) · KG-integrated evaluation (b2) | mức tối đa nguồn cho phép theo checklist: 1–5 câu đến 1 đoạn cơ chế đầy đủ, nằm đúng mục chủ đề (RAGAS/ARES/TruLens @§8.2 · hybrid @§8.4 · pairwise @§8.4/§8.2 · sample-size + annotation @§8.1 · MIPRO @§8.3 · drift 3 loại @§8.6 · KG-integrated @§8.5) |
| **Tầng tham chiếu cross-chapter (không lặp chương khác)** | golden set (ch2 §3.x 1 lượt · ch3 2 lượt · ch6 1 lượt) · faithfulness (ch2 2 lượt) · context precision (ch2 1 lượt) · benchmark (rải ch0–ch7, ch6 17 lượt) | giữ nguyên tham chiếu ngắn hiện có; card chính nằm ch8; đợt 8 rà lặp chéo |

### 2.5 Ownership cặp judges + golden set 3 ngã (rủi ro lặp riêng ch8)

1. **Cặp judges (b1 ↔ b2)**: b1 sở hữu **bias taxonomy của chính judge** — systematic
   biases trong factual/coding, critical failures trong complex reasoning, subjective
   & contextual evaluation, methodological limitations, emerging hybrid solutions —
   triển khai tại §8.4; b2 sở hữu **cơ chế khoảng lệch judge–human trong tác vụ
   context-heavy** — contextual evaluation discrepancy, mechanisms, KG integration
   evaluation, methodology biases — triển khai tại §8.5; số liệu agreement chỉ định
   lượng đúng 1 lần theo mục nhà; 0 shingle §8.4↔§8.5. Đợt 1 chốt ownership từng
   heading con 2 bài → worklist (khuôn cặp FLARE b3/b7 ch7).
2. **Golden set 3 ngã (b6 · b4 · b1)**: b6 sở hữu **bài toán xây dựng** (coverage,
   representativeness, cost, sample size) tại §8.1; b4 dùng golden set làm **chất liệu
   compilation** tại §8.3 — tham chiếu ngắn, KHÔNG dựng lại bài toán xây dựng; b1 chỉ
   giữ vai trò **chuyển tiếp** "Beyond the Golden Set" mở §8.4 (1–2 câu). 'golden set'
   66 lượt/6 bài phân bổ rõ từng ngã; 0 shingle 3 ngã.
3. **Từ khoá mật độ cao không-phải-hệ** (evaluation 263 · judge 87 · benchmark 64):
   thuộc văn nền chương đo lường — không cấm, nhưng numcheck mọi số + đợt 8 rà shingle
   chéo với ch6 (benchmark 17 lượt) và ch0 §1.8 (intervention map ngôn ngữ đo đạc).

---

## 3. VÌ SAO 9 ĐỢT — 4 LUẬN ĐIỂM (chỉ thị TB: số đợt co giãn theo chương)

1. **Định lượng buộc 3 đợt mở rộng.** Sàn 11.000 = 82,9% core → khối mở rộng đợt 5–7
   **+7.600–9.300** trên nền skeleton 2.900–3.500 → rơi tâm băng thì body đạt đích
   thiết kế 11.300–12.400. Công suất 1 đợt đã kiểm chứng: trần an toàn **≤3.500/đợt**
   (ch5 6 đợt mở rộng +2.231→+2.932 · ch6 +1.607→+3.357 · ch7 +2.373→+3.714; ch3 từng
   +4.110 nhưng tái diễn sự cố rollback). 3 cụm tự nhiên gói trọn: (b6+b3+b4) cụm
   instrument stack 4.151 core — 3 bài 1 đợt có tiền lệ ch5 đợt 7 (+2.928 PASS);
   (b1) bài trục 4.202 đợt riêng (khuôn DRAGIN ch7 đợt 7 / Silent Cascade ch5);
   (b2+b5) cặp "đo lường nói dối: chasm + silent degradation" 4.914 core — delta
   +3.000–3.500 có tiền lệ đợt 10 ch7 (+3.714), splice MỘT VÙNG LIÊN TỤC §8.5+§8.6
   kề nhau. 7.600–9.300 / 3.500 = 2,2–2,7 → tối thiểu 3; chốt **3 đợt**.
2. **4 đợt nền là chức năng quy trình, không co theo số bài:** card nội bộ TRƯỚC khi
   viết body (đợt 1 — quy trình chương 5+, cards-program-plan mục 7); skeleton theo
   card vòng đầu (đợt 2); đánh số [144]+ syncing References+Appendix+body trong MỘT
   lần ghi (đợt 3 — khuôn c3-r5-finalize, rủi ro renumber cao nhất quy trình); rà
   biên tập viên toàn văn + card-check vòng 1 + audit ownership (đợt 4). Gộp bất kỳ
   cặp nào = tăng rủi ro phiên (bài học quá tải Phase 0).
3. **6 cụm bài ch7 → 3 cụm ch8 không xẻ bài, không đè chất liệu:** (1) b6+b3+b4 —
   trục "dựng instruments: golden set → metrics → compile" (§8.1–§8.3 liền kề 1
   vùng splice); (2) b1 — trục "judge và bias của nó" (§8.4); (3) b2+b5 — trục "đo
   lường lệch/trôi: chasm + regression" (§8.5–§8.6 liền kề). Tổng 3 cụm = đúng
   13.267 core, không bài nào bị xẻ giữa; cặp ownership judges tách đúng (b1 cụm 2 ·
   b2 cụm 3 — worklist đợt 1 gán mảng về mục nhà nên 2 cụm không viết lặp nhau);
   golden set 3 ngã tách đúng (b6+b4 cùng cụm 1 nhưng ownership mục 2.5 tách mảng).
4. **Cổng sàn là điểm kiểm soát buộc phải giữ:** sàn 11.000 cứng theo chỉ thị TB —
   đợt 8 đo body trước khi chốt; thiếu là 衜 (đợt 8b, 1 phiên riêng từ worklist dự
   trữ) chứ không để hụt sàn rồi giải trình. Đối chiếu band: skeleton thực tế ch5/ch6
   6.375/6.490 trên 9–12 bài → ch8 ước 2.900–3.500 trên 6 bài (hệ số ~500 từ/bài
   vòng đầu); mở rộng 3 đợt nếu điểm rơi thấp băng thì cổng vẫn bắt được.

**Phương án đã cân nhắc và loại:**
- *12 đợt khuôn mặc định (6 mở rộng 1 bài/đợt):* 6 bài ch8 core chỉ 1.124–4.202 —
  6 đợt mở rộng mỗi đợt lép +1.000–1.600, chi phí dump→verify→commit→báo cáo tăng
  không tương xứng (đúng lý do c5 v1 từng loại 11 đợt); ch7 giữ 12 vì 6 cụm MỚI ĐÀY
  PHIÊN (+2.373–3.714/đợt), ch8 không đủ chất liệu chia 6.
- *7–8 đợt (2 mở rộng ~+4.400 hoặc gộp cổng+chốt):* 2 mở rộng đè {b1} với {b2/b5}
  (6.733–7.003 core/phiên) hoặc vượt trần 3.500 lên ~4.400 — đúng rủi ro rollback ch3;
  gộp cổng sàn + chốt chương vi phạm nguyên tắc 1 phiên 1 chức năng + 2 checkpoint
  rời (ch5/ch6/ch7 đều tách).
- *Nâng skeleton đợt 2 lên 4.500–5.500 để bớt mở rộng xuống 2 đợt:* 2.900–3.500 là
  trần ổn định của phiên viết mới + verify theo hệ số ~500 từ/bài (ch5 9 bài 6.375 ·
  ch6 9 bài 6.490 · ch7 12 bài 6.357 — đợt 2 ch7 thực hiện 6.357); cố viết dày hơn
  vòng đầu đúng lối "viết mỏi rồi vá" mà khuôn ch5–ch7 đang bỏ đi.

---

## 4. CẤU TRÚC 7 MỤC (giữ chuẩn giọng heading sách)

Mở chương đón đúng 3 nhạc hứa §7.12 theo thứ tự **golden sets → judges → regression**
(khuôn motif handoff ch0 §1.8 → ch6 §6.10 → ch7 intro), khép §8.7 transition ch9
Security (khép vòng sách: đo để biết mình đứng đâu — canh để không mất chỗ đứng đó;
khớp Intervention Map ch0 §1.8). Thứ tự mục theo đúng trục dựng→đo→tin-cẩn-trọng→canh:
**§8.1** dựng thứ đo trước tiên (golden set và bài toán chi phí của nó) → **§8.2**
đo bằng metrics đặc thù RAG (faithfulness/answer relevancy/context precision — lối
RAGAS) → **§8.3** tối ưu pipeline theo metrics (DSPy compile thay tune rời) →
**§8.4** lớp judge và bias hệ thống của nó → **§8.5** khoảng lệch judge–human trong
tác vụ context-heavy (chasm) → **§8.6** đo thành thói quen (regression testing) →
**§8.7** chốt mở sang bảo vệ. Bảng bài→mục, heading đề xuất và đích từ từng mục: xem
bảng 2.3 (heading cụ thể chốt khi viết skeleton đợt 2 theo giọng sách đã định hình).

---

## 5. CHI TIẾT 9 ĐỢT

### ĐỢT 1 — Rà nguyên liệu + card nội bộ + worklist + ownership (khuôn Phase 0 thu nhỏ)
- Đọc đủ 6 bài gốc (core 13.267 — dump `c8-r0-dump.mjs` khuôn c7-r10-dump.mjs: MỘT
  LẦN, explicit columns, 0 cột embed, đọc qua SQL-mgmt API vì restriction 402; backup
  trước mọi ghi DB).
- Lập **card nội bộ 15 ô × 6 hệ chính** (khuôn cards-internal.md, quy ước F/K/P/N/X):
  Golden-Set-Construction · Specialized-RAG-Metrics · DSPy-Compilation · LLM-as-Judge
  · Evaluation-Chasm · Regression-Testing. Mỗi ô: trích nguyên văn + vị trí bài, hoặc
  "nguồn không hỗ trợ" (không bịa). Lưu ý trung thực: RAGAS chỉ 1 lượt · ARES/TruLens
  1 lượt trong nguyên liệu — card ghi đúng mức nguồn, KHÔNG gán đặc thù framework
  khi bài không hỗ trợ.
- Hệ phụ tầng đoạn (mục 2.4): RAGAS/ARES/TruLens · hybrid protocols · pairwise/rubric
  · sample-size statistics · annotation cost · MIPRO · query drift/component scores/
  embedding drift · KG-integrated evaluation — ghi mức tối đa nguồn.
- **Quy tắc ownership mục 2.5**: cặp judges b1/b2 + golden set 3 ngã — chốt từng
  heading con về mục nhà, ghi vào card + worklist.
- **Quét cross-chapter**: quét body 7 chương + preface cho 6 hệ chính (golden set
  @ch2/ch3/ch6 · faithfulness/context precision @ch2 · benchmark rải) — hệ nào đã
  có tên ở chương cũ thì ghi mức hiện tại + quyết định "card chính ch8, chỗ cũ tham
  chiếu ngắn" (khuôn StructRAG/sparse reading ch7 đợt 1).
- Sinh worklist `c8-r0-worklist.md` khuôn c7-r0-worklist.md gắn **đích từ từng
  khối** (38 heading nội dung → cụm ### đích + ước từ, tổng khớp bảng 2.3), tách sẵn
  3 cụm cho đợt 5–7; chừa mục "dự trữ 衜" cho đợt 8b (khối đặc thù nguồn còn dư sau
  phân bổ — ưu tiên con số/trace chưa dùng).
- Sản phẩm: cards-internal phần ch8 + worklist. KHÔNG đụng DB body.

### ĐỢT 2 — Biên tập hợp nhất 6 bài → body 7 mục (khuôn ch5/ch6/ch7 đợt 2)
- Viết §8.1–§8.7 **theo card**: mọi ô nguồn hỗ trợ có baseline ≥1 câu đúng mức ngay
  vòng đầu; hệ phụ tầng đoạn đạt mức câu cơ chế; 7 mục liền mạch + intro ~280 từ đón
  đúng 3 nhạc hứa §7.12 theo thứ tự.
- Đích 2.900–3.500 từ. 100% trích từ nguyên liệu 6 bài + tái dùng [1]–[143] khi trùng;
  nguồn mới đánh số tạm `{{ch8-n}}` — chưa chạm [144]+.
- Ghi DB: `c8-r1-finalize.mjs` guard idempotent + backup + rollback (khuôn c7-r1,
  SQL-mgmt API). Văn phong mục 6 cards-program-plan; English toàn văn; 0 ký tự Việt/CJK.

### ĐỢT 3 — Chốt đánh số [144]+ map MỘT lần (khuôn ch7 đợt 3 · c3-r5-finalize)
- Gộp trùng 61 lượt trích → ước 10–20 nguồn mới → đánh [144]+ liên tục, đồng bộ
  References + Appendix + body trong MỘT lần ghi. Verify: đánh số liên tục toàn sách,
  0 trích treo, chú giải khớp, first-appearance monotonic.

### ĐỢT 4 — Rà biên tập viên toàn văn (khuôn ch7 đợt 4)
- Đối chiếu body HOÀN TẤT với TỪNG bài trong 6 bài — chuẩn đối chiếu là **đích bảng
  2.3**; dự kiến ~35–50 mục.
- Rà mọi con số (khuôn c3-r4-numcheck); card-check vòng 1: ô F nào thiếu → ghi
  worklist đúng cụm mở rộng; **audit ownership cặp judges + golden set 3 ngã**; soát
  transition §7.12→ch8 intro (đón đúng 3 nhạc) và §8.7→ch9 Security.

### ĐỢT 5 — Mở rộng 1: cụm instrument stack (§8.1 + §8.2 + §8.3 · core 4.151)
- b6 → §8.1: golden set construction challenge, coverage vs representativeness,
  annotation cost optimization, minimum sample sizes for statistical significance,
  controversies. b3 → §8.2: limitations of general LLM-as-judge, faithfulness
  (groundedness), answer relevancy, context precision, deviations from human
  judgment, implications. b4 → §8.3: fundamental difference optimization approaches,
  mechanisms of golden-set-based compilation (tham chiếu ngắn §8.1 — ownership 3
  ngã), limitations of small golden sets, trade-offs, future directions.
- Đích +2.200–2.900 (3 bài 1 đợt — tiền lệ ch5 đợt 7). Splice MỘT VÒNG LIÊN TỤC
  §8.1–§8.3.

### ĐỢT 6 — Mở rộng 2: cụm judge biases (§8.4 · core 4.202 — bài lớn nhất chương)
- b1 → §8.4: rise of automated evaluation, where judges align with human perception,
  systematic biases factual/coding, critical failures complex reasoning, subjective
  & contextual evaluation challenges, methodological limitations, emerging hybrid
  solutions — đủ 8 heading gốc. Đợt riêng khuôn DRAGIN ch7 đợt 7.
- Đích +2.400–2.900. Ownership: chỉ mảng bias taxonomy của b1, không đụng mảng
  chasm của b2 (cụm đợt 7).

### ĐỢT 7 — Mở rộng 3: cụm chasm + regression (§8.5 + §8.6 · core 4.914)
- b2 → §8.5: contextual evaluation discrepancy, mechanisms behind discrepancy, KG
  integration and evaluation, evaluation methodologies and their biases, implications.
  b5 → §8.6: silent quality degradation challenge, query distribution drift,
  component metric scores as diagnostics, knowledge base embedding analysis,
  integration challenges, practical implementation.
- Đích +3.000–3.500 (cặp nặng — tiền lệ đợt 10 ch7 +3.714; splice MỘT VÒNG LIÊN TỤC
  §8.5+§8.6 kề nhau). **Sau đợt này body kỳ vọng ≥ 11.000** (đích CỨNG bảng 2.3 min
  11.080; băng cộng dồn thấp nhất 10.500 — sàn được cổng đợt 8 bảo hộ).

### ĐỢT 8 — CỔNG SÀN + card-check vòng 2 + rà lặp chéo + probes (khuôn ch7 đợt 11)
- **Cổng sàn:** đo body — <11.000 → **đợt 8b 衜 bắt buộc** (1 phiên riêng, chèn khối
  dự trữ worklist theo đúng quy trình guard + verify, đích đưa về ≥ 11.500);
  11.000–11.500 → 衜 nhẹ về đích thiết kế. Không đóng chương khi dưới sàn.
- Gap-scan 6 hệ (±700 + cấp mục §): mức 3 hoặc N hợp lệ, không hệ tụt sau giãn.
- Rà lặp chéo ch0–ch7 + nội chương (shingle 10-từ; cặp judges + golden set 3 ngã là
  3 điểm rà bắt buộc; hệ đã có ở chương cũ giữ tham chiếu ngắn).
- Probes chống tụt: mọi mảnh đợt 2–7 còn đúng 1 lần. Vá lặp nếu có (guard + backup +
  rollback, khuôn c7-r10-patch).

### ĐỢT 9 — Chốt chương
- Verify tổng thể khuôn chốt 8 bước (refs liên tục [1]–[144+] · 0 trích treo · chú giải
  khớp · render marked sạch · 0 ký tự Việt/CJK · 7 mục nguyên vẹn · số từ cuối ·
  preface/thương hiệu không đụng — khuôn c7-r12-final-verify.mjs).
- Đo tỷ lệ cuối: % core/toàn bộ, đối chiếu bảng đích 2.3 từng mục (đạt/hụt/vượt),
  giải trình theo khoán — sàn đạt ở mức nào, trần vượt bao nhiêu.
- KHÔNG xuất bản thử PDF/EPUB. Commit tư liệu toàn chương + push origin + xác minh
  GitHub API + báo cáo TB kèm bảng card 6 hệ trước/sau + bảng đích/đạt 7 mục.

---

## 6. ĐẢM BẢO "ĐỦ 15 CARD MỌI HỆ LỚN NHỎ" (chuẩn system-cards-checklist.md)

1. **Lập trước** (đợt 1): card 15 ô × 6 hệ chính; ô thiếu nguồn ghi "nguồn không hỗ
   trợ" — verify sau không đòi (bài học LazyGraphRAG Phase 0).
2. **Viết theo card** (đợt 2): mọi ô nguồn hỗ trợ có baseline ngay vòng đầu.
3. **Mở rộng theo ô** (đợt 5–7): mỗi cụm triển khai trọn các ô F của các hệ trong cụm
   đến đích bảng 2.3; bài trục b1 có đợt riêng.
4. **Hệ nhỏ — tầng đoạn đúng mức tối đa nguồn** (RAGAS/ARES/TruLens · hybrid ·
   pairwise/rubric · sample-size · annotation cost · MIPRO · 3 loại drift · KG-
   integrated): theo checklist — không bịa, không điểm danh suông.
5. **Kiểm 3 lớp:** card-check vòng 1 + audit ownership (đợt 4) → mở rộng đối chiếu
   worklist (đợt 5–7) → gap-scan + card-check vòng 2 + cổng sàn (đợt 8).
6. **Cross-chapter không lặp, không đụng đánh số:** mỗi mảng card viết đúng 1 lần ở
   ch8; [1]–[143] tái dùng 100%; nguồn mới chỉ [144]+ một lần (đợt 3).

---

## 7. NGUYÊN TẮC CHỐT (theo chỉ thị TB ch3–ch7 + khoán mới)

1. **Khoán quản độ dài ch8:** sàn 11.000 cứng theo chỉ thị TB 20/12 (cổng đợt 8),
   trần 12.500 mềm (vượt được); băng từng đợt là ước vận hành — điểm rơi cuối do
   nội dung quyết định NHƯNG không được xuống dưới sàn.
2. **Số đợt co giãn theo cấu trúc chương** (chỉ thị TB 20/12): ch8 = 9 đợt vì 6 bài
   + core 13.267 + 3 cụm tự nhiên; ch9 Security (3 bài) kế tiếp sẽ đo trước và khoán
   riêng — KHÔNG mặc định 9 hay 12.
3. Chiều sâu là trọng tâm: mọi heading nội dung ## bài gốc có cụm ### tương ứng khi
   nguồn hỗ trợ (38–44 cụm); mọi con số đặc thù có mặt và đã đối chiếu; không điểm
   danh 1 câu cho hệ chính.
4. Không nhồi nguồn ngoài phạm vi; không bịa ô card thiếu nguồn (ghi N hợp lệ).
5. Mỗi đợt độc lập trọn 1 phiên (dump → draft → finalize guard idempotent → verify →
   key-map → commit → push → báo cáo TB trước khi sang đợt kế) — không gộp đợt.
6. Script ghi DB đều có guard idempotent + backup + rollback (khuôn c7-r1/c7-r5); tư
   liệu + key-map ghi đợt + ngày (`c8-key-map.md` khuôn c7-key-map.md).
7. Mỗi đợt mở rộng đo body ngay trong verify và báo cáo số đạt/băng — phát hiện trượt
   sớm, không dồn về cuối.
8. **Ownership 3 điểm lặp đặc thù ch8** (cặp judges b1/b2 · golden set 3 ngã b6/b4/b1
   · từ khoá mật độ cao evaluation/judge/benchmark): audit đợt 4 + rà shingle đợt 8 —
   0 lặp nguyên văn nội bộ, attribution về card chính đúng 1 lần.
9. **Kỷ luật egress restriction 402 còn hiệu lực:** mọi đợt dump MỘT LẦN explicit
   columns (0 cột embed, 0 SELECT *) → scan/gate/verify đọc dump cục bộ; ghi DB qua
   SQL-mgmt API; ưu tiên snapshot `db/book-snapshot.json` khi chỉ cần đọc.

---

## 8. CHECKLIST THEO DÕI

- [x] Đợt 1 — rà nguyên liệu + card 6 hệ + worklist gắn đích từ + ownership cặp
      judges + golden set 3 ngã + quét cross-chapter (chưa ghi DB) — XONG 20/12:
      69 F/21 N · 16 tái dùng + 12 MỚI · 40 đơn vị worklist · 7 cờ shingle · 3 số
      numcheck (143,209/125 · 0.1-0.2 · 80) · N-cấm position/verbosity bias + số
      agreement (0 bằng chứng) — chi tiết c8-key-map.md mục ĐỢT 1
- [x] Đợt 2 — body 7 mục theo card, 2.900–3.500, intro đón 3 nhạc hứa §7.12 — XONG 21/12:
      3.408 từ (intro 263 + §8.1 332 · §8.2 423 · §8.3 372 · §8.4 732 · §8.5 589 · §8.6 537
      · §8.7 160) · 68/68 ô F baseline + 18 phụ hệ tầng đoạn · 0 shingle §8.4↔§8.5 + 3 ngã
      golden + §8.5↔§8.6 · 16 tái dùng + 12 MỚI {{ch8-1..12}} first-appearance liên tục —
      chi tiết c8-key-map.md mục ĐỢT 2
- [x] Đợt 3 — dồn [144]+ một lần, verify đánh số — XONG 21/12: DUPE-GATE phát hiện
      {{ch8-9}} Beyond-the-Leaderboard = **[29] có sẵn số sách** (khối refs Ch1 · cited
      10 lượt ch0/ch2/ch3/ch6 · annotated appendix Ch1 — đợt 1 chỉ scan [126]-[143]) →
      nguồn MỚI 11 mục [144]-[154] + 1 tái dùng [29] (quy tắc §6.6 "[1]-[143] tái dùng
      100%") · GHI MỘT LẦN 3 section (replace-chain + append server-side, egress 13,5KB,
      0 đọc lớn) · refs 143→154 · appendix 7→8 khối · body ±0 3.408 · trích 185 lượt/28
      nguồn · verify 100 PASS/0 FAIL — chi tiết c8-key-map.md mục ĐỢT 3
- [ ] Đợt 4 — rà biên tập viên + numcheck + card-check vòng 1 + audit ownership
- [ ] Đợt 5 — mở rộng 1: cụm instrument stack +2.200–2.900 (§8.1 + §8.2 + §8.3)
- [ ] Đợt 6 — mở rộng 2: cụm judge biases (bài lớn nhất) +2.400–2.900 (§8.4)
- [ ] Đợt 7 — mở rộng 3: cụm chasm + regression +3.000–3.500 (§8.5 + §8.6)
- [ ] Đợt 8 — cổng sàn 11.000 + card-check vòng 2 + gap-scan 6 hệ + rà lặp chéo +
      probes (hụt sàn → đợt 8b 衜 bắt buộc)
- [ ] Đợt 9 — chốt chương: verify khuôn chốt 8 bước + tỷ lệ cuối + commit + push +
      báo cáo TB bảng card 6 hệ + bảng đích/đạt 7 mục

*Tiếp theo: TB duyệt 9 đợt — ch9 Security (3 bài) đo trước đặt băng khoán riêng sau
khi ch8 chốt (khuôn c8-plan-measure.mjs này tái dùng; số đợt tiếp tục co giãn theo
chỉ thị TB 20/12 — KHÔNG mặc định).*
