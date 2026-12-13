# KẾ HOẠCH TRIỂN KHAI 7 HỆ — Talk2Doc · TriRAG · SkinMind · MemFolder · PseudoAct · KG-Anchored · InfraRSI (13/12/2026)

Lập theo chỉ thị TB: "7 hệ cần được bổ sung nội dung vào sách (đủ 15 card); việc triển khai
— hệ nào vào chương nào, phần nào — cần kế hoạch rõ ràng đầy đủ; nội dung diễn ra tự nhiên,
các hệ đáp nhau đúng chỗ; cập nhật thẳng vào file worklist phần cần xuất hiện ở 4 chương
đầu, phần còn lại ghi rõ triển khai ở chương sau và ở đâu."

Tiền điều kiện ĐÃ XONG (đợt nạp 13/12 — cards-7sys-report.md): 7 paper gốc nạp DB đủ thông
tin card (163 bài; verify PASS). File này là bước 2-3 của đợt 7 hệ: **CARD NỘI BỘ + KẾ
HOẠCH VỊ TRÍ + CẬP NHẬT WORKLIST** — chưa ghi body chương nào.

## 1. Phương pháp chọn vị trí — "đáp nhau đúng chỗ"

1. **Chủ đề nhà quyết định**, trích hiện có làm điểm neo: mỗi hệ đặt card chính tại mục có
   trích [n] gần nhất NGÒAI body đã mô tả đúng khía cạnh của hệ đó (đúng thể đoạn — không
   cưỡng hệ vào mục không thuộc chủ đề nó).
2. **Tránh lặp nguyên tắc 6.4**: body đã nói sẵn ý nào (34% của Talk2Doc, routing per-query,
   verifiability cao hơn của KG y khoa, modality weighting lesion của SkinMind, linear-GPU
   wall của MemFolder) thì card KHÔNG nhắc lại — chỉ lấp đúng ô còn trống quanh trích.
3. **Phân công không chồng lấn giữa 7 hệ** (cùng họ graph/medical nhưng 3 khía cạnh tách
   bạch): KG-Anchored = precision anchoring (§3.2) · Talk2Doc = weighted fusion + subgraph
   (§3.3) · TriRAG = triple làm retrieval unit (§4.2) · SkinMind = multimodal KG + probing
   (§3.4/§4.8) · MemFolder = memory folding (§4.9) · PseudoAct = plan-first chống nuance
   loss (§2.3 + card chính ch6) · InfraRSI = hạ tầng training tự tối ưu (§3.8).
4. **Không thêm trích [n] mới** (nguyên tắc 2 chương trình): câu chèn nêu TÊN hệ; trích sẵn
   ở câu lân cận làm neo nguồn. Không đụng đánh số [1]-[96].
5. **4 chương đầu vs chương sau**: nội dung cần xuất hiện ngay ở ch1-ch3 (trích đã nằm đó
   — biến trích thuần thành nội dung thật đúng chỗ) → cập nhật THẲNG worklist; card chính
   thuộc chủ đề chương chờ (PseudoAct-ch6) → ghi rõ vị trí triển khai chương sau, thực
   hiện khi biên tập chương đó theo quy trình mục 7 cards-program-plan.md.

## 2. BẢNG PHÂN BỔ TỔNG (7 hệ × 15 tiêu chí)

| hệ | chủ đề nhà | card chính | nâng trích (4 chương đầu) | chương sau |
|---|---|---|---|---|
| KG-Anchored | precision anchoring cho tài liệu chuyên ngành | **ch2 §3.2** (14 ô F) | ch1 §2.5 tên+cơ chế 1 câu | tùy chọn 1 câu cross-ref ch4 |
| Talk2Doc | weighted KG + subgraph retrieval, patient QA | **ch2 §3.3** (11 ô F) | ch3 §4.5 tên 1 câu | — |
| SkinMind | multimodal KG + agentic graph probing | **ch2 §3.4** (10 ô F) | ch3 §4.8 tên 1 câu | 1-2 câu cross-ref ch6 |
| TriRAG | triple = retrieval unit | **ch3 §4.2** (12 ô F) | ch2 §3.3 tên 1 câu | — |
| MemFolder | folding memory theo cấu trúc | **ch3 §4.9** (12 ô F) | — (ch2 §3.7 giữ trích thuần — ý đã đủ) | 1 câu cross-ref ch4 (cạnh Mem0) |
| PseudoAct | plan-first: pseudocode control flow | **ch6** (card chính đầy — chương sau) | ch1 §2.3 tên+chứng cứ 2-3 câu (mức 2) | **ch6** mục planner, khi biên tập |
| InfraRSI | hạ tầng training tự tối ưu có verify | **ch2 §3.8** (9 ô F) | — | — |

Ghi chú ch0: **0 mục** — không hệ nào có trích/chủ đề ở ch0; không tạo name-drop mới.

Đợt 7H chia 3 phiên con theo chương (khuôn 8 bước nguyên vẹn, mỗi phiên 1 chương):
**7H-1 ch1** (2 mục ~110 từ) · **7H-2 ch2** (5 mục ~520-610 từ) · **7H-3 ch3** (4 mục
~285-345 từ) — chạy TRƯỚC Phase 1-6; sau đó Phase 1-6 làm các mục W cũ. Band đợt 7H:
**+915-1.085 từ**. Bổ sung 11 mục [7H] vào 5 worklist (ch0 không đụng).

## 3. KẾ HOẠCH CHI TIẾT TỪNG HỆ

### 3.1 KG-Anchored RAG — card chính ch2 §3.2 (H1 ch2a) + 1 câu ch1 §2.5 (H2 ch1)

- Vị trí chính: §3.2, chèn sau câu "…KG-anchored systems fuse knowledge-graph streams with
  topic-modelled document streams for professional corpora such as power-system
  documentation, where the structured stream carries domain-specific trustworthiness the
  flat one cannot certify [41]." — body đã mô tả đúng "hai stream + trustworthiness"; card
  lấp: tên + sinh ra vì 2 lỗi (semantic dilution: cosine 0.8062 · topological drift: 87.87%
  node cô lập) + 2 pha (offline: skeleton 255 node top-20% theo degree×IDF + attachment
  matrix K = D-T × T-S bằng BERTopic — gắn document vào skeleton qua topic membership thay
  cạnh trực tiếp; online: softmax sharpening τ=0.5 → coordinate mapping → PageRank resonance
  top-15) + số (faithfulness 0.3835 · context precision 0.4400 · nDCG@5 0.6480 trên 8 tài
  liệu/122 đơn vị; GraphRAG-Local chỉ 0.1209/0.1769; bỏ resonance → faithfulness sụp
  0.1074) + sweet spot (tài liệu trộn spec chặt + nguyên lý rộng) + hạn chế (medium-scale).
- Vị trí phụ ch1 §2.5: 1 câu sau "…the useful abstraction is *intermediate* — preserving
  domain terminology while connecting it to the wider principles it instantiates [41]." —
  gọi tên hệ + skeleton giữ thuật ngữ / topic structure nối nguyên lý (khía cạnh
  abstraction — KHÔNG lặp nội dung §3.2).
- Chương sau: tùy chọn 1 câu cross-ref ch4 (cạnh nhóm GraphRAG/STAR-RAG) — chỉ nếu tự
  nhiên khi biên tập, không bắt buộc (card chính đã đạt mức 3 tại §3.2).

### 3.2 Talk2Doc — card chính ch2 §3.3 (H2 ch2a) + 1 câu ch3 §4.5 (H2 ch3a)

- Vị trí chính: §3.3, chèn sau câu "…the clinical knowledge graphs carried information
  with higher verifiability and fewer contradictions than the general medical texts, so the
  weighting was rewarding an actual quality difference, not a stylistic preference [61]."
  (cùng ¶ với khối "gains from weighting… 34%"). Body đã có: 34% · verifiability · routing
  per-query · heterogeneous stack — card KHÔNG lặp 4 ý đó; lấp: tên + origin (Asad Khan và
  đồng sự, ICIC 2025 Ningbo — hệ QA bệnh nhân trên đối thoại/issue-ticket tích lũy) + 2 pha
  (offline dựng weighted KG giữ cấu trúc intra-issue trong ticket + liên kết inter-issue
  giữa ticket, cạnh mang trọng số quan hệ; online lấy subgraph quanh symptom → assembled
  structural context → LLM sinh câu trả lời) + tại sao không cần router riêng (trọng số
  làm routing tại retrieval time) + metric battery (NDCG/Recall multi-cutoff + MRR cho
  retrieval; BLEU/METEOR/ROUGE cho generation — chấm cả 2 nửa để quy công về retrieval qua
  cấu trúc) + sweet spot (symptom-related queries — class hưởng lợi; câu hỏi
  admin/billing không chắc) + hạn chế (abstract không báo latency/token cost; chất lượng
  graph chặn chất lượng câu trả lời).
- Vị trí phụ ch3 §4.5: 1 câu sau "…The same repair runs inside weighted knowledge-graph
  stores for clinical patient question answering, matching historical issues and structured
  records to current inquiries [61], and at document scale in regulatory compliance…" —
  nối tên: historical issues chính là inter-issue structure mà Talk2Doc lưu trong index.
- Chương sau: — (đủ sau đợt 7H).

### 3.3 SkinMind — card chính ch2 §3.4 (H4 ch2a) + 1 câu ch3 §4.8 (H1 ch3b)

- Vị trí chính: §3.4, chèn sau câu "…dermatology AI fusing textual patient histories with
  visual examination results — the two evidence streams a diagnosis actually rests on — is
  the application the harmony research is for [65]." — body đã mô tả đúng ứng dụng; card
  lấp: tên + origin (Jing Hao và đồng sự, 11/2026) + SkinMind-KG 2 pha (offline: 62 triệu
  token guideline/textbook + 423K ảnh → 1.0M node/2.0M edge theo schema bác sĩ da liễu +
  cơ chế ghi xung đột nguồn — mâu thuẫn được ghi lại thay vì lấy trung bình; online:
  orchestrator + policy model điều hành 8 graph-probing tools — identify entities →
  inspect nodes → traverse relations → retrieve text/visual evidence; progressive
  disclosure chọn modality + granularity theo câu hỏi, dựng query-specific evidence
  subgraph) + số (+8.70 điểm GPT-5.4-mini / +8.89 điểm Gemini-2.5-Flash over direct
  answering, 6 VQA benchmark — gain quy về evidence-seeking, không phải generator mạnh
  hơn) + hạn chế (đầu tư offline lớn theo domain; latency profile khác loại — orchestration
  loop thay vì 1 lượt retrieval). KHÔNG lặp modality-weighting (đã sẵn §3.3).
- Vị trí phụ ch3 §4.8: 1 câu sau "…dermatology weighing lesion photographs against
  clinical description — is the argument that the page stays in the unit inventory [65,
  36]." — nối tên: SkinMind lấy 2 loại evidence đó QUA MỘT multimodal graph duy nhất bằng
  probing loop.
- Chương sau: 1-2 câu cross-ref ch6 (Routers/Agentic — probing loop là active retrieval
  trên graph) khi biên tập ch6 — KHÔNG card mới.

### 3.4 TriRAG — card chính ch3 §4.2 (H1 ch3a) + 1-2 câu ch2 §3.3 (H3 ch2a)

- Vị trí chính: §4.2, cuối cụm proposition fine-end (sau câu Dense X/PROPS "…so the
  similarity that ranks units measures the claim rather than the wording [12]." và câu
  Faithfulness-dividend kế tiếp — chốt điểm chèn khi đọc 2 câu trước/sau theo quy tắc 6.1) —
  card lấp: tên + origin (Hongzhi Zhang & M. Omair Shafiq, ICSC 2025; bản mở rộng IJSC
  10/2025) + vị trí trên spectrum (triple = đối trọng graph của proposition — quan hệ nguyên
  tử subject-predicate-object làm đơn vị index được như document) + 2 pha (offline: trích
  triple từ corpus → KG + embed từng triple — vector store over facts; online: query embed
  → similarity với triple vectors → top triples serialize làm evidence; bản mở rộng: đổi
  triple runtime theo query) + vì sao precision (mỗi triple khẳng định đúng 1 quan hệ —
  evidence tối thiểu, model đọc ít hơn) + trace (câu hỏi TQA multiple-choice phân biệt 2
  khái niệm → triple đúng quan hệ được lấy ra first-class thay vì câu chôn trong passage) +
  eval (TQA + panel Gemma/Llama/ChatGPT — cải thiện giữ qua các model family; ablation tách
  retrieval-side) + sweet spot (domain suy luận bằng predicate — Ayurveda: quan hệ
  herb-treatment-property) + hạn chế (câu cần passage dài nằm ngoài sweet spot; chất lượng
  trích xuất chặn toàn bộ).
- Vị trí phụ ch2 §3.3: 1-2 câu sau "…Weighted fusion lets domain-specific triples
  out-prioritise general documents in Ayurvedic medicine, industrial failure analysis and
  IoT security compliance, domains where the reliable source is structured and the noisy
  one is flat [62, 63, 64, 44]." — định danh: triples làm việc đó chính là TriRAG —
  đơn vị truy xuất quan hệ nguyên tử, indexed như document (điểm nối sang §4.2).
- Chương sau: — (đủ sau đợt 7H).

### 3.5 MemFolder — card chính ch3 §4.9 (H2 ch3b); ch2 §3.7 giữ trích thuần

- Vị trí chính: §4.9, chèn sau câu "…long-horizon memory takes folding by structure —
  memory organization adjusting dynamically to interaction patterns, keeping retrieval
  overhead from growing with interaction history, the answer to the agent-system trade-off
  where memory stores grow continuously and both storage costs and retrieval accuracy are
  at stake [77]." — body đã mô tả đúng "folding by structure"; card lấp: tên + origin
  (Xuyang Liu, Chenwen Lu… Linfeng Zhang, Honggang Chen, 11/2026) + 2 component chia sẻ
  memory groups (RecordFolder: định vị entity mention, chọn anchor đại diện+bổ sung, gom
  record tương hợp theo affinity + temporal chaining → ít retrieval unit hơn; ContextFolder:
  nén mỗi group thành compact encoding + vòng verify — chỉ chấp nhận khi fact chính còn
  recover được) + số (giữ 99.0% hiệu năng trung bình Mem0 với 50% record ít hơn — hơn
  baseline mạnh nhất 1.9pp; LoCoMo/PersonaMem/LongMemEval + M3-Bench-web/robot) + kinh tế
  pha (write-time work — read-time savings; hợp read-heavy long-term agent, không hợp
  write-once archive).
- ch2 §3.7 [76,77]: GIỮ TRÍCH THUẦN (câu sẵn "linear-GPU-growth wall" đã đủ ý — không
  name-drop thêm).
- Chương sau: 1 câu cross-ref ch4 (Summary Trees & KG — cạnh Mem0/MemGPT: RecordFolder là
  đối thoại trực tiếp với Mem0 bằng số 99%/50%) khi biên tập ch4 — KHÔNG card mới.

### 3.6 PseudoAct — phần 4 chương đầu: ch1 §2.3 (H1 ch1, mức 2); card chính ch6 (chương sau)

- Vị trí 4 chương đầu: §2.3, chèn sau câu "…get oversimplified in generation: the model
  writes a coherent overview that drops exactly the technical nuance a specialist document
  would have matched on [49]." — 2-3 câu đúng thể đoạn diagnosis: tên + gốc lỗi (reactive
  loop phải serialize nhiệm vụ có nhánh thành 1 luồng điều kiện — chính chỗ serialization
  làm mất nuance; ba triệu chứng: redundant tool usage · unstable reasoning · token
  compounding) + countermeasure (plan pseudocode trước khi hành động — 4 primitive
  sequencing/conditional/loop/parallel giữ branching là branching) + số (+20.93 điểm tuyệt
  đối FEVER — benchmark đúng dạng multi-hop mà lỗi này bị phạt).
- Card chính đầy đủ (plan/executor/history tách bạch · 4 primitive · token không compound
  theo step · HotpotQA SOTA · sweet long-horizon · failure modes triplet) → **ch6 Routers,
  Active Retrieval & Agentic RAG**, mục planner/agent execution (đối trọng trực tiếp ReAct
  — reactive paradigm), thực hiện KHI BIÊN TẬP ch6 theo quy trình mục 7 cards-program-plan
  (nguyên liệu đã trong DB — bài gốc gán ch1 hiện tại, đối chiếu lại khi ch6 biên tập).
- ch2 §3.8 [49,29]: GIỮ TRÍCH THUẦN (câu sẵn "delegating the rerank decision itself…to a
  planner" đã nêu đúng vai trò planner).

### 3.7 InfraRSI — card tại chỗ ch2 §3.8 (H1 ch2b)

- Vị trí: §3.8, chèn sau cụm "…recursive self-improvement squeezing specialist cost down
  toward generalist capability [80], agent frameworks delegating the rerank decision
  itself — when to rerank, how deeply, with which scorer — to a planner [49, 29]." — card
  lấp: tên + origin (team công-nghiệp-học thuật, 11/2026) + 5-stage (init khóa scope +
  contract chống reward hacking → doctor chuẩn hóa noise → run co-optimize knobs + code
  patches + re-verify → report/apply audit + commit) + số (2.75× speedup · MFU 17.4% →
  30.0% trên 4 workload dense + MoE) + 1 mảnh đặc thù (censored model fit cả các trial
  OOM — thất bại được định giá làm tài sản) + ranh giới (chỉ có nghĩa ở production training
  fleet, không phải single-GPU experimentation).
- Chương sau: — (đủ tại chỗ; không có chủ đề nhà tự nhiên ở 5 chương chờ).

## 4. CẬP NHẬT WORKLIST (đã cập nhật thẳng 13/12 — đợi TB duyệt trước khi ghi body)

11 mục [7H] đánh số H1…Hn trong section "ĐỢT 7 HỆ (7H)" của 5 file:

| file | mục mới | hệ · vị trí | ước từ |
|---|---|---|---|
| cards-worklist-ch1.md | H1 | PseudoAct §2.3 (mức 2, card chính ch6) | ~70-80 |
| | H2 | KG-Anchored tên+cơ chế §2.5 | ~40-50 |
| cards-worklist-ch2a.md | H1 | KG-Anchored card chính §3.2 | ~140-160 |
| | H2 | Talk2Doc card chính §3.3 | ~140-160 |
| | H3 | TriRAG định danh §3.3 | ~40-50 |
| | H4 | SkinMind card chính §3.4 | ~120-140 |
| cards-worklist-ch2b.md | H1 | InfraRSI card §3.8 | ~80-100 |
| cards-worklist-ch3a.md | H1 | TriRAG card chính §4.2 | ~115-135 |
| | H2 | Talk2Doc tên §4.5 | ~25-35 |
| cards-worklist-ch3b.md | H1 | SkinMind tên §4.8 | ~25-35 |
| | H2 | MemFolder card chính §4.9 | ~120-140 |
| cards-worklist-ch0.md | — | 0 mục (không trích/chủ đề 7 hệ ở ch0) | 0 |

Card nội bộ 15 ô × 7 hệ: đã thêm vào **cards-internal.md** phần "ĐỢT 7 HỆ" (ô F/N từng
tiêu chí — verify đợt 7H đối chiếu phần này).

## 5. TRÌNH TỰ THỰC THI ĐỢT 7H (sau khi TB duyệt)

1. **7H-1 ch1 — ĐÃ XONG 13/12** (TB duyệt "Duyệt, bạn có thể triển khai"): dump → draft
   (H1 99 + H2 63 từ) → finalize guard → verify 25/25 PASS (cards-7h1-*.mjs; rollback
   sẵn) → commit + push. 2 mục, +162 từ thực tế (band ước 110-130 — nội dung quyết định).
2. **7H-2 ch2 — ĐÃ XONG 13/12** (TB lệnh "Duyệt, bạn có thể triển khai" tiếp diễn từ 7H-1):
   dump → draft → finalize guard → verify 78/78 PASS (cards-7h2-*.mjs; rollback sẵn) →
   commit + push. 5 mục ghi DB: body ch2 9307 → 10139 từ (+832; H1 195 + H2 187 + H3 72 +
   H4 196 + ch2b-H1 182 — band ước 520-610, 5 card chính 9-14 ô F + mọi số đặc thù đối
   chiếu bài gốc → nội dung quyết định), trích giữ nguyên 204 (0 [n] mới), 5 tên hệ lần đầu
   vào body ch2 (SkinMind 2x = tên + SkinMind-KG). Lưu ý: origin KG-Anchored không lặp ở
   ch2 (đã ghi ch1 §2.5 đợt 7H-1 — nguyên tắc 1.2).
3. **7H-3 ch3 — ĐÃ XONG 13/12** (TB chỉ thị "Tiếp tục 7H-3 ch3"): dump → draft →
   finalize guard → verify ĐẠT HẾT (cards-7h3-*.mjs; rollback sẵn — có 1 lần rollback
   vol.yaml bản nháp đầu đệ TriRAG sai chỗ §4.4 rồi thực thi lại đúng kế hoạch) → commit +
   push. 4 mục ghi DB: body ch3 10984 → 11463 từ (+479; H1 ch3a TriRAG card chính §4.2
   190 + H2 ch3a Talk2Doc tên §4.5 31 + H1 ch3b SkinMind tên §4.8 34 + H2 ch3b MemFolder
   card chính §4.9 160 — band ước 285-345, 2 card chính 12 ô F + mọi số đặc thù đối chiếu
   bài gốc → nội dung quyết định), trích giữ nguyên 331 (0 [n] mới), 4 tên hệ vào body ch3
   đúng vị trí kế hoạch.
4. Verify chéo đợt 7H: rerun gap-scan 3 chương — 7 hệ đạt mức 3 trừ PseudoAct (mức 2,
   ghi rõ "card chính ch6 — chương sau"); không câu nào lặp ý đã có; 0 trích [n] mới; 0
   ký tự ngoài phạm vi an toàn; phần không đụng byte-identical.
5. Báo cáo TB: bảng card trước/sau 7 hệ + số từ + mọi ô N hợp lệ (nguồn không nêu).
6. Sau đó mới chạy **Phase 1-6** (các mục W cũ) theo cards-program-plan.md.

## 6. QUY TẮC BẢO TOÀN RIÊNG ĐỢT 7H

- Mọi số liệu/định danh chỉ từ 7 bài gốc đã nạp (cards-7sys-drafts/ + Source trong DB) —
  không thêm chi tiết ngoài nguyên liệu; ô nào nguồn không nêu → N hợp lệ (đã ghi trong
  cards-internal.md).
- Anchor mỗi mục đã dò 1x trong body 13/12 (script cards-7sys-context2.mjs /
  -anchors.mjs); khi thực thi verify lại 1x trước khi chèn (khuôn wlreview).
- Câu chèn không kèm trích [n] mới; tên hệ viết đúng chuẩn tên sách (Talk2Doc · TriRAG ·
  SkinMind · MemFolder · PseudoAct · KG-Anchored RAG · InfraRSI).

## 7. TRẠNG THÁI

- ĐÃ XONG (13/12): nạp 7 paper (đợt trước) · card nội bộ 7 hệ (cards-internal.md) · kế
  hoạch này · 11 mục [7H] cập nhật thẳng 5 worklist · cards-program-plan.md bổ sung đợt
  7H vào lộ trình · system-cards-checklist.md cập nhật "đặc lưu ý".
- TB ĐÃ DUYỆT 13/12 ("Duyệt, bạn có thể triển khai" + "Tiếp tục 7H-3 ch3") — 7H-1 ch1
  ĐÃ CHẠY xong (verify 25/25 PASS) · 7H-2 ch2 ĐÃ CHẠY xong (verify 78/78 PASS, body
  10139 từ) · 7H-3 ch3 ĐÃ CHẠY xong (verify ĐẠT HẾT, body 11463 từ). ĐỢT 7H HOÀN TẤT
  3/3 phiên: 7/7 hệ có tên trong body (PseudoAct mức 2 ch1 — card chính ch6 theo kế
  hoạch), +1.473 từ tổng, 0 nguồn mới, 0 marker trích mới. Tiếp theo: verify chéo đợt
  7H (đã gộp trong verify 7H-3: 7 hệ đủ tên + 29 mảnh sự kiện + 0 trích treo toàn thư)
  → Phase 1-6 như cũ.
