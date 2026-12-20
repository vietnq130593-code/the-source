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
