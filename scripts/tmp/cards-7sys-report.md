# BÁO CÁO ĐỢT NẠP 7 PAPER GỐC — Talk2Doc · TriRAG · SkinMind · MemFolder · PseudoAct · KG-Anchored · InfraRSI (13/12/2026)

Theo chỉ thị TB: "Trước tiên xử lý 7 hệ trước khi triển khai worklist. Tiến hành nạp 7 paper
gốc vào DB đủ thông tin card trước đi đã". Đợt này = bước 1 của đợt riêng 7 hệ: NẠP NGUYÊN LIỆU.
KHÔNG ghi body chương nào; KHÔNG đụng References/Appendix/đánh số [1]-[96].

## 1. Việc đã làm

1. **Khảo sát DB (đọc-only)** — cards-7sys-survey.mjs / -sources.mjs / -template.mjs /
   -bodyrefs.mjs: 7 paper ĐÃ có sẵn tầng Source từ trước (doi/venue/abstract — nạp qua
   s2/crossref/arxiv/hf), CHƯA có tầng Article. Vị trí trích [n] trong body hiện tại:
   ch1: [41] KG-Anchored ×1 + [49] PseudoAct ×1 · ch2: [61] Talk2Doc ×7 + [65] SkinMind ×2 +
   [80] InfraRSI ×1 + [41] ×1 (TriRAG [63] chỉ backmatter) · ch3: [61] ×1 + [77] MemFolder ×1.
2. **Thu thông tin thật từ web** (WebSearch + WebFetch arXiv/MDPI/IEEE/S2, 13/12):
   - SkinMind 2611.08935: full abstract + 14 tác giả (Jing Hao…) · +8.70 (GPT-5.4-mini) /
     +8.89 (Gemini-2.5-Flash) điểm over direct answering · SkinMind-KG 62M token + 423K ảnh,
     1.0M nodes / 2.0M edges · 8 graph-probing tools · 6 VQA benchmark.
   - MemFolder 2611.26427: full abstract + 9 tác giả (…Linfeng Zhang, Honggang Chen) ·
     RecordFolder giữ 99.0% hiệu năng Mem0 với 50% ít record hơn (+1.9pp retention) ·
     LoCoMo/PersonaMem/LongMemEval + M3-Bench-web/robot.
   - PseudoAct 2602.23668: full abstract (Yihan Wen, Xin Chen) · +20.93 điểm tuyệt đối FEVER ·
     SOTA HotpotQA · 4 nguyên thủy control flow (sequencing/conditional/loop/parallel).
   - InfraRSI 2611.11558: full abstract (team Yuchuan Tian…) · 2.75× speedup · MFU
     17.4%→30.0% · 5-stage workflow (init/doctor/run/report/apply) · 4 workload dense+MoE.
   - KG-Anchored (Electronics 15(11):2362, MDPI đầy đủ): skeleton 255 node (top 20%) ·
     K = D-T × T-S (BERTopic) · softmax τ=0.5 · PageRank top-15 · 8 tài liệu/122 chunk ·
     RAGAS F=0.3835 / CP=0.4400 / ROUGE-2=0.0482 / nDCG@5=0.6480 · ablation đầy ·
     6 baseline · Qwen-2.5-32B + DeepSeek-R1-32B · pathologies 2556 node/272 edge/
     87.87% isolated/cosine 0.8062 · hạn chế 4 điểm (medium-scale 8 docs…).
   - Talk2Doc (ICIC 2025 poster vol.IV, Ningbo): full abstract (Asad Khan + đồng tác giả) ·
     weighted KG từ patient questions · subgraph retrieval · NDCG/Recall/MRR + BLEU/METEOR/
     ROUGE · +34% accuracy symptom-related queries (theo chú giải sách) · scalable đa miền.
   - TriRAG (ICSC 2025 + bản mở rộng IJSC 10/2025 — 2 Source): triple-based retrieval ·
     TQA dataset · Gemma/Llama/ChatGPT variants · ablation xác nhận cơ chế retrieval-side.
3. **Soạn 7 bài gốc EN** (cards-7sys-drafts/, 7 file .md, khuôn 26 bài gốc hiện có: H1 +
   cover + H2 section; mỗi bài có đủ 2-pha kiến trúc + query walkthrough + số liệu +
   sweet spot + hạn chế — đúng chiều phủ tiêu chí card):
   KG-Anchored 1.700 · TriRAG 1.433 · InfraRSI 1.462 · MemFolder 1.390 · Talk2Doc 1.327 ·
   PseudoAct 1.322 · SkinMind 1.304 từ — TỔNG 9.938 từ. Trích dẫn [1] (TriRAG [1]+[2]) map
   ArticleSource → Source có sẵn.
4. **Nạp DB** — cards-7sys-ingest.mjs (guard idempotent theo slug, dry-run mặc định,
   --apply mới ghi): 7 Article tạo (tier=quick, lang=en, status=approved — khuôn bài
   "Proposition-Level" nguyên liệu sách) + 8 ArticleSource (citationNo 1..2).
   Gán chương theo vị trí trích: ch1 +KG-Anchored(ord5) +PseudoAct(ord6) · ch2 +Talk2Doc(7)
   +TriRAG(8) +SkinMind(9) +InfraRSI(10) · ch3 +MemFolder(9). projectId=null (không charter
   — nạp trực tiếp nguyên liệu theo chỉ thị).
5. **Cover 7 bài** (scripts/cards-7sys-covers.py, PIL gradient + tên hệ): 7 file
   public/images/articles/<slug>/cover.png 13-18KB — contentMd có dòng ảnh không 404.
6. **Verify ĐẠT** — cards-7sys-verify.mjs (đọc lại DB độc lập): 7/7 bài đúng trường
   (status/tier/lang/wordCount=h2=covers) · 8/8 ArticleSource khớp Source + cites trong
   body ≤ số link · ch1=7 · ch2=11 · ch3=10 bài · tổng DB 163 bài · re-run ingest = toàn
   "ĐÃ CÓ (bỏ qua)" (idempotent) · 0 ký tự ngoài phạm vi an toàn · 0 thương hiệu "The
   Source" (danh từ chung "the source" giữ theo quy tắc Phase 0).

## 2. ĐỦ THÔNG TIN CARD TỚI ĐÂU (15 tiêu chí × 7 hệ — ước lượng cho đợt card kế tiếp)

| hệ | phủ tốt | còn N (nguồn không nêu) |
|---|---|---|
| KG-Anchored | 1,2,3,4,5,6,8*,9*,10,12,13*,14,15 (đầy nhất — có số RAGAS + ablation + hyperparam) | 7 (0 prompt) · 8/9 gián tiếp (chi phí theo cơ chế) |
| Talk2Doc | 1,2,3,4,6 (weighted scoring),10,14,15 | 7,8,9 (abstract không nêu) |
| TriRAG | 1,2,3,4,5 (triple = unit),6 (similarity),10,14,15 (TQA) | 7,8,9 |
| SkinMind | 1,2,3,4 (probing loop),5 (KG schema),10,12,15 | 7,8,9 (đầy ở full paper) |
| MemFolder | 1,2,3,4,5 (folding = unit),9 (write/read-time),10,11 (record scaling),12,14,15 | 7,8 |
| PseudoAct | 1,2,3,4 (plan/executor),9 (token compounding),10,12,13,15 (FEVER/HotpotQA) | 7,8 |
| InfraRSI | 1,2,3 (5-stage),4 (command walkthrough),10,12,13,14 (speedup/MFU) | 7,9 (gián tiếp),15 |

Nguyên tắc giữ nguyên: tiêu chí nào nguồn không nêu → ô N hợp lệ, KHÔNG bịa.

## 3. Bước kế tiếp của đợt 7 hệ (chờ TB duyệt hoặc lệnh tiếp)

1. ~~Lập card nội bộ 15 ô × 7 hệ~~ XONG 13/12 — cards-internal.md phần "ĐỢT 7 HỆ"
   (78 ô F đếm được: KG-Anchored 14 · TriRAG 12 · MemFolder 12 · Talk2Doc 11 ·
   SkinMind 10 · PseudoAct 10 · InfraRSI 9; mọi ô N ghi rõ "nguồn không nêu").
2. ~~Worklist đợt 7 hệ~~ XONG 13/12 — 11 mục [7H] cập nhật thẳng 5 worklist (ch1: 2 ·
   ch2a: 4 · ch2b: 1 · ch3a: 2 · ch3b: 2; ch0: 0 mục — không trích/chủ đề 7 hệ ở ch0).
   Kế hoạch vị trí đầy đủ + phương pháp "đáp nhau đúng chỗ": **cards-7sys-plan.md**.
3. Chờ TB duyệt cards-7sys-plan.md → chạy 7H-1 (ch1, 2 mục) → 7H-2 (ch2, 5 mục) →
   7H-3 (ch3, 4 mục) — khuôn 8 bước + verify card-check 7 hệ; band +915-1.085 từ.
   PseudoAct card chính đầy đủ triển khai ở ch6 khi biên tập chương đó (lệnh TB phân lớp
   13/12); MemFolder/SkinMind/KG-Anchored chỉ 1 câu cross-ref khi ch4/ch6 biên tập.
4. Sau đợt 7H: quay lại Phase 1-6 theo cards-program-plan.md như cũ.

## 4. Tư liệu đợt (13 file mới + 7 cover)

scripts/tmp: cards-7sys-survey.mjs · -sources.mjs · -template.mjs · -bodyrefs.mjs ·
-drafts/ (7 md) · -ingest.mjs · -verify.mjs · -report.md (file này).
scripts/cards-7sys-covers.py + public/images/articles/<7 slug>/cover.png.

## 5. TRẠNG THÁI

NẠP 7 PAPER XONG + VERIFY PASS — DB 163 bài (7 mới: ch1 7 · ch2 11 · ch3 10 bài/chương).
Chờ TB lệnh bước kế tiếp (card nội bộ 7 hệ → worklist → ghi body), sau đó mới quay lại
Phase 1-6 theo cards-program-plan.md.

## 7. THỰC THI 7H-1 CH1 (13/12 — sau lệnh TB "Duyệt, bạn có thể triển khai")

H1 PseudoAct §2.3 (3 câu: cơ chế serialization + 3 triệu chứng + countermeasure 4 nguyên
thủy + 20.93pp FEVER) + H2 KG-Anchored §2.5 (2 câu: tên + SCUT/China Southern Power Grid +
skeleton giữ thuật ngữ / topic nối nguyên lý). Body ch1 5535 → 5697 từ (+162), trích giữ
nguyên 109 (0 [n] mới), mỗi tên đúng 1 lần đầu tiên trong body; verify 25/25 PASS
(cards-7h1-dump/draft-build/finalize/verify/restore.mjs — idempotent + rollback). Còn lại:
7H-2 ch2 (5 mục) → 7H-3 ch3 (4 mục).

## 8. THỰC THI 7H-2 CH2 (13/12 — lệnh TB tiếp diễn "Duyệt, bạn có thể triển khai")

5 mục [7H] của ch2 (4 Fusion + 1 Rerank) ghi DB cùng 1 lượt — khuôn 8 bước 7H-1, chỉ
body:CH3, guard idempotent + rollback (cards-7h2-restore.mjs):

- H1 KG-Anchored card chính §3.2 (195 từ): tên + 2 bệnh có số (dilution 0.8062 · drift
  2,556 node/272 cạnh/87.87% cô lập) + 2 pha (offline skeleton 255 anchor top-20%
  degree×IDF + Knowledge Attachment Matrix document-topic × topic-skeleton qua BERTopic,
  gắn qua topic membership mềm; online softmax temperature 0.5 → coordinate mapping →
  PageRank resonance top-15) + số (F 0.3835 · CP 0.4400 · NDCG@5 0.6480 trên 8 tài liệu/
  122 đơn vị; GraphRAG-Local 0.1209/0.1769; bỏ resonance → 0.1074) + ranh giới. Origin
  (SCUT + lưới) KHÔNG lặp — đã ở ch1 §2.5 đợt 7H-1.
- H2 Talk2Doc card chính §3.3 (187 từ): tên + origin (Asad Khan, ICIC Ningbo 2025) + 2 pha
  (weighted KG trực tiếp từ câu hỏi bệnh nhân: intra-issue + inter-issue + trọng số cạnh;
  online subgraph quanh symptom → structural context → LLM) + trọng số làm routing tại
  retrieval (không router riêng) + metric battery 2 nửa (NDCG/Recall/MRR + BLEU/METEOR/
  ROUGE) + sweet spot symptom + 2 hạn chế. KHÔNG lặp 34%/verifiability/routing sẵn trong ¶.
- H3 TriRAG định danh §3.3 (72 từ): tên + Zhang/Shafiq ICSC 2025 + mở rộng journal + triple
  = đơn vị truy xuất (subject-predicate-object, index như document — vector store over
  facts) + mảnh noise tầng đơn vị. Số/eval để dành card chính ch3 §4.2 (7H-3).
- H4 SkinMind card chính §3.4 (196 từ): tên + origin (Jing Hao, 11/2026) + 2 pha (offline
  SkinMind-KG 62 triệu token + 423K ảnh → 1.0 triệu node/2.0 triệu cạnh + ghi xung đột;
  online orchestrator + policy model qua 8 graph-probing tools, progressive disclosure,
  evidence subgraph) + số (+8.70 GPT-5.4-mini / +8.89 Gemini-2.5-Flash trên 6 VQA benchmark
  so direct answering — gain quy evidence-seeking, giữ qua 2 họ policy model) + ranh giới.
  KHÔNG lặp modality weighting §3.3.
- H1(ch2b) InfraRSI card §3.8 (182 từ): tên + origin (Yuchuan Tian dẫn, 11/2026) + 5-stage
  (init khoá scope + contract chống reward hacking → doctor chuẩn hoá noise → run co-optimise
  + re-verify + experience bank xuyên phần cứng → report/apply audit + commit) + censored
  model fit cả trial OOM + số (2.75× speedup · MFU 17.4% → 30.0% trên 4 workload dense+MoE)
  + ranh giới production fleet.

Kết quả: body ch2 9307 → 10139 từ (+832; band ước 520-610 — 5 card chính 9-14 ô F, mọi số
đối chiếu bài gốc → nội dung quyết định). Trích 204 giữ nguyên (0 [n] mới, 44 nguồn duy
nhất ≤ [96]). 5 tên hệ lần đầu vào body ch2 (SkinMind 2x = tên hệ + SkinMind-KG). Verify
78/78 PASS (cards-7h2-verify.mjs): DB == draft · 9 mục §3.1-3.9 · 5 anchor 1x · phần còn
lại byte-identical backup sau strip 5 đoạn · 0 ký tự Việt/CJK · vị trí đúng mục · 67 mảnh
nội dung bắt buộc có mặt · câu mở không nhãn. Ch0/ch1/ch3 nguyên vẹn (ch1 == draft 7H-1
5697 từ · ch0 6491 · ch3 10984). Còn lại: 7H-3 ch3 (4 mục) → verify chéo đợt 7H.

## 9. 7H-3 ch3 — ĐÃ THỰC THI (13/12 · TB chỉ thị "Tiếp tục 7H-3 ch3")

4 mục [7H] đúng kế hoạch (cards-7sys-plan.md) ghi DB cùng 1 lượt (finalize guard idempotent
cards-7h3-finalize.mjs + backup + rollback cards-7h3-restore.mjs):

- H1 ch3a TriRAG CARD CHÍNH §4.2 (190 từ): chèn cuối cụm proposition fine-end sau câu
  "…the finest commitments the domain makes [15]." — tên + Zhang/Shafiq ICSC 2/2025 + bản
  mở rộng IJSC 10/2025 + "minimal viable shape of graph-RAG" (triple quan hệ nguyên tử
  subject-predicate-object index như document — không community summarization/cây phân tầng)
  + 2 pha (offline trích triple → KG + embed TỪNG triple, vector store over facts; online
  query embed → similarity → top triples serialize làm evidence; bản mở rộng đổi triple
  runtime theo query) + precision tầng đơn vị (chunk 3 khái niệm match cả 3 · triple đúng 1
  quan hệ — evidence tối thiểu) + trace TQA multiple-choice phân biệt 2 khái niệm → triple
  first-class + eval TQA panel Gemma/Llama/ChatGPT giữ qua model family + ablation tách
  retrieval-side + sweet Ayurveda herb-treatment-property + hạn chế (atomicity ≠ coverage ·
  extraction chặn toàn bộ).
- H2 ch3a Talk2Doc tên §4.5 (31 từ): historical issues = inter-issue structure đồ thị có
  trọng số giữ trong index — subgraph (không phải chunk) là đơn vị truy xuất tầng sinh đọc.
- H1 ch3b SkinMind tên §4.8 (34 từ): 2 loại chứng cứ qua MỘT multimodal graph — probing
  loop coi atlas ảnh + guideline text là graph evidence first-class, không tách pipeline
  text/vision.
- H2 ch3b MemFolder CARD CHÍNH §4.9 (160 từ): sau câu "…both storage costs and retrieval
  accuracy are at stake [77]." — tên + Liu/Lu… Linfeng Zhang/Honggang Chen 11/2026 + 2
  component chia sẻ memory groups (RecordFolder: entity grounding + anchor đại diện+bổ
  sung + affinity + temporal chaining → ít unit, giữ sự kiện thứ tự · ContextFolder:
  compact encoding + vòng verify chỉ chấp nhận khi fact chính còn recover được) + kinh tế
  pha write-time/read-time (read-heavy ≠ write-once) + 99.0% Mem0 @ 50% ít record +
  1.9pp baseline mạnh nhất + LoCoMo/PersonaMem/LongMemEval + M3-Bench-web/-robot.

Kết quả: body ch3 10984 → 11463 từ (+479; band ước 285-345 — 2 card chính 12 ô F, mọi số
đối chiếu bài gốc → nội dung quyết định). Trích 331 giữ nguyên (0 [n] mới, 45 nguồn duy
nhất ≤ [96]). 4 tên hệ vào body ch3 (ch0 vẫn 0 name-drop — đúng kế hoạch). Verify ĐẠT
HẾT (cards-7h3-verify.mjs, 10/10 + 9b): 9 mục §4.1-4.9 · 4 mảng 1x + phần còn lại
byte-identical backup · 0 trích treo toàn thư (ch0/ch1/ch2/ch3) · refs 96 liên tục ·
appendix 96 chú giải khớp · render sạch · 0 ký tự Việt/CJK + 0 placeholder · 7/7 hệ đủ tên
đúng chương gán + 29 mảnh sự kiện 4 mảng · chuyển tiếp chương nguyên · 0 thương hiệu.
Ghi chú phiên: có 1 lần rollback bản nháp đầu (đệ TriRAG tham chiếu §4.4 thay vì card chính
§4.2 theo kế hoạch — phát hiện khi fetch remote lộ 3 commit kế hoạch/thực thi 7H-1/7H-2
bản chuẩn) rồi thực thi lại đúng kế hoạch đã duyệt.

ĐỢT 7H HOÀN TẤT 3/3: +162 (ch1) +832 (ch2) +479 (ch3) = +1.473 từ · 0 nguồn mới · 0 marker
trích mới · 7/7 hệ có tên trong body (PseudoAct mức 2 ở ch1, card chính ch6 khi biên tập
chương đó theo kế hoạch). Tiếp theo: Phase 1-6 mục W cũ theo cards-program-plan.md.
