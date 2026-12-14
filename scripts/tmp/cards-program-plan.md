# KẾ HOẠCH CHƯƠNG TRÌNH SYSTEM CARDS 15 ĐIỂM — RÀ VÀ BỔ SUNG CHƯƠNG 1-4

Ngày 12/12/2026 · lập theo chỉ thị TB sau khi phê chuẩn bộ tiêu chí (system-cards-checklist.md)
· sách "A Map of Modern RAG Systems" (9 chương; 4 đã biên tập: #0 Evolution Map 6.491 từ ·
#1 Query Transformation 5.535 · #2 Fusion & Rerank 9.307 · #3 Retrieval Units & Contextual
Embeddings 10.984 · 5 chương #4/#5/#6/#8/#9 đang chờ body).

Mục tiêu: mọi hệ RAG xuất hiện trong 4 chương đầu — hệ chính lẫn hệ phụ — được cung cấp
thông tin đầy đủ nhất MỨC NGUỒN cho phép theo 15 tiêu chí card (Nguồn gốc & bối cảnh ·
Phân loại & độ phức tạp · Kiến trúc 2 pha offline/online · Execution trace theo query mẫu ·
Chiến lược chunking/indexing · Toán & hàm tính điểm · Prompt templates nguyên văn · Latency ·
Chi phí token & hạ tầng · Precision/Recall/Faithfulness · Scaling bottleneck · Sweet spot ·
Anti-patterns & production failure modes · Metrics · Golden dataset). Nguồn thiếu mục nào
thì bỏ mục đó — KHÔNG bịa, không độn.

Công việc chia **8 Phase (0-7)**, mỗi Phase đúng 1 phiên làm việc trọn vẹn — tránh quá tải
ngữ cảnh dẫn thiếu sót (yêu cầu TB). Từ chương 5 trở đi, chuẩn card được đối chiếu NGAY
trong quy trình biên tập chương mới (mục 7 dưới) — 4 chương đầu là chương trình hồi cứu
riêng này.

## 1. CĂN CỨ ĐÃ CÓ SẴN (không phải làm lại)

- **system-cards-checklist.md** — 15 tiêu chí + 2 nguyên tắc chỉ đạo (bỏ thương hiệu The
  Source; mức nguồn quyết định) + trạng thái quét 9 chương (tầng 1 có mục riêng / tầng 2
  đề danh / tầng 3 chưa vào sách).
- **sys-scan-report.txt** — số lần nhắc từng hệ trong body 4 chương + danh mục bài gốc gán
  5 chương chờ.
- **cards-gap-preliminary.md** (script cards-gap-scan.mjs, quét marker ±700 ký tự quanh mỗi
  lần nhắc) — bảng gap SƠ BỘ 15 tiêu chí × ~45 hệ. Kết luận định hướng:
  - Tiêu chí sách đã mạnh: **5 chunking/indexing · 6 scoring/loss · 10 precision/recall ·
    14 metrics** (sách giàu con số, công thức RRF có sẵn, NDCG/MRR có sẵn).
  - Tiêu chí thiếu CÓ HỆ THỐNG (trọng tâm bổ sung): **3 kiến trúc 2 pha offline/online ·
    4 execution trace theo query mẫu · 7 prompt nguyên văn (ô 7 dương nhiều là dương tính
    giả — từ "prompting"; prompt trích nguyên văn gần như chưa có) · 8 latency định lượng ·
    9 chi phí token/cần theo pha · 13 failure modes dạng triệu chứng→gốc→vá**.
  - Tiêu chí rải rác tùy hệ: 1 origin (thường có 1 mảnh, thiếu cặp "paper + năm +
    bottleneck"), 2 lineage (naive/advanced/modular/agentic — chỉ nói ngầm), 11 scaling,
    12 sweet spot (nói ngầm), 15 golden dataset (chỉ chương có bài eval).
- Dump bài gốc: c3-bodies.txt (7 bài chương #2 Fusion) · c4-bodies.txt (9 bài chương #3
  Units) có sẵn; chương #0 và #1 dump lại theo khuôn c1-dump-articles.ts / c2-dump-articles.ts
  (a*p_* hiện có chỉ là dump PHẦN ĐUÔI bài phục vụ đợt 6 ch#3 — không dùng làm nguyên liệu
  card). Phase 0 xác minh đủ 26 bài trước khi rà.

## 2. NGUYÊN TẮC XUYÊN SUỐT (mọi Phase)

1. **Mức nguồn quyết định** — nguyên liệu = bài gốc trong DB + References [1]-[96] + chú
   giải Appendix. Thiếu → bỏ mục, ghi "nguồn không hỗ trợ" trong card nội bộ. Không bịa.
2. **Không đụng đánh số** [1]-[96] — 100% tái dùng nguồn sẵn (như đợt 8). Phase nào thấy
   bắt buộc nguồn mới → DỪNG, báo TB duyệt riêng (khuôn đợt 5 thêm [81]/[82]).
3. **Không tái cấu trúc** — giãn/chèn tại chỗ trong mục hiện có; không di chuyển câu có
   sẵn; không đổi heading; không tạo bảng/rô mới trong body — thông tin card viết dưới
   dạng văn xuôi hợp nhất đúng văn phong sách.
4. **Không chẩn độ dài theo chương khác** — band số chỉ ước hoạch; nội dung quyết định.
5. **1 Phase = 1 phiên trọn** (dump → draft → finalize → verify → key-map → commit → push
   → báo cáo TB kèm bảng card trước/sau) — không gộp Phase để tránh quá tải ngữ cảnh.
6. **KHÔNG xuất bản thử PDF/EPUB** khi TB chưa ra lệnh (giữ chỉ thị từ đợt 6).
7. Mỗi Phase giữ bộ script khuôn đợt 5-8: dump + backup · finalize guard idempotent +
   rollback · verify (khuôn 10-11 bước + bước card-check mới) — đặt tên cards-r<n>-*.

## 3. THANG ĐO MỨC CARD (verify dùng thang này)

| Mức | Định nghĩa |
|---|---|
| 0 | Tên chưa xuất hiện trong body |
| 1 | Name-drop 1-2 câu (đề danh) — hiện trạng tầng 2 |
| 2 | Có nội dung thật nhưng chưa theo khung card (thiếu ≥1 tiêu chí mà nguồn còn hỗ trợ) |
| 3 | Đạt — mọi tiêu chí NGUỒN CÒN HỖ TRỢ đều có nội dung tương xứng trong body |

"Nguồn còn hỗ trợ" = trong bài gốc/refs/appendix tồn tại nguyên liệu cho tiêu chí đó (ví dụ
bài gốc trích prompt nguyên văn → tiêu chí 7 bắt buộc; bài chỉ nói "prompting" không trích
→ tiêu chí 7 ghi "nguồn không hỗ trợ", bỏ hợp lệ). Chữ ký quyết định do Phase 0 lập card
nội bộ 15 ô cho từng hệ — ô nào rỗng vì nguồn thì ghi rõ để verify không đòi.

## 4. LỘ TRÌNH 8 PHASE

Ước từ là band hoạch định (khuôn công suất 1 đợt 1.200-3.700 từ đã kiểm chứng đợt 5-8);
Phase 0 sẽ chốt lại chính xác sau khi rà nguyên liệu — sai lệch lớn thì báo TB trước Phase 1.

### ĐỢT 7H (CHẠY TRƯỚC PHASE 1 — bổ sung 13/12 theo lệnh TB)

7 hệ References-có-tên-chưa-vào-body (Talk2Doc · TriRAG · SkinMind · MemFolder ·
PseudoAct · KG-Anchored · InfraRSI): nạp 7 paper gốc vào DB XONG 13/12 (đợt nạp —
cards-7sys-report.md; DB 163 bài, verify PASS). Kế hoạch vị trí đầy đủ:
**cards-7sys-plan.md**; card nội bộ 15 ô × 7 hệ: cards-internal.md phần "ĐỢT 7 HỆ"; 11
mục [7H] cập nhật thẳng 5 worklist (ch0: 0 mục — không trích/chủ đề 7 hệ ở ch0). Phân bổ:
card chính KG-Anchored/Talk2Doc/SkinMind/InfraRSI ở ch2 · TriRAG/MemFolder ở ch3 ·
PseudoAct mức 2 ở ch1, card chính ch6 (chương sau — khi biên tập). Tách 3 phiên con theo
chương: 7H-1 ch1 (2 mục) · 7H-2 ch2 (5 mục) · 7H-3 ch3 (4 mục), band +915-1.085 từ. Sau đợt
7H: 6 hệ mức 3; PseudoAct mức 2 (ghi rõ card chính ch6). Sau đó Phase 1-6 chạy mục W cũ.

### PHASE 0 — Rà nguyên liệu & worklist chi tiết + vệ sinh thương hiệu (chỉ đọc body chương)
- Đọc đủ 26 bài gốc 4 chương (xác minh dump; thiếu thì dump lại từ DB theo chapterId).
- Với MỖI hệ (tầng 1 + tầng 2, danh mục sys-scan-report): lập **card nội bộ 15 ô** từ nguyên
  liệu nguồn — điền trích nguyên văn + vị trí bài gốc, hoặc "nguồn không hỗ trợ".
- Từ card sinh **worklist chèn chi tiết**: từng mục gồm vị trí (mục § + câu mốc trước/sau),
  nội dung cần bổ sung (tiêu chí nào, câu gì), nguồn (bài gốc nào/refs nào), ước từ. Tách
  6 file đúng phạm vi Phase 1-6: cards-worklist-ch0.md · ch1.md · ch2a.md · ch2b.md ·
  ch3a.md · ch3b.md.
- **Vệ sinh thương hiệu** (việc ghi DB nhỏ, làm ngay trong Phase 0): viết lại 2 câu preface
  nêu "The Source" theo khung kinh nghiệm cá nhân (bỏ tên app) + dọn Book.description
  metadata (bỏ khuôn "hiện thực trong THE SOURCE") — commit riêng, verify preface không
  còn chuỗi "The Source"/"the source" dạng thương hiệu (danh từ chung giữ).
- Chốt band ước từng Phase 1-6 + bảng tóm "hệ × mức hiện tại → mức đích" — báo TB.
- KHÔNG đụng body 4 chương (Phase 1-6 mới ghi).

### PHASE 1 — Chương #0 The RAG Evolution Map (§1.1-§1.8)
Hệ: REALM · RETRO · FiD (§1.2, lịch sử pre-modern — origin/lineage đã có, thiếu trace/2-pha
theo mức nguồn) · GraphRAG · STAR-RAG · CommunityKG-RAG · TagRAG · Think-on-Graph 2.0 ·
TruthfulRAG · StructuGraphRAG · LazyGraphRAG · mKG-RAG · MemOnce (§1.3-§1.6, §1.8 — nâng từ
mức 1-2 lên 3 theo nguyên liệu). Ước **+1.200-2.200 từ**.

### PHASE 2 — Chương #1 Query Transformation (§2.1-§2.9)
Hệ: HyDE (§2.2 — card đầy đủ: 2-pha offline/online, trace 1 query, prompt gốc, latency
"một lần sinh tài liệu giả", sweet spot/hạn chế) · KG-based rewriting (§2.4) · step-back
(§2.5) · decomposition (§2.6) · mmRAG · CommunityKG-RAG · HybridRAG · CobbleAI (§2.6-2.7).
Ước **+1.200-2.500 từ**.

### PHASE 3 — Chương #2 phần A: Fusion (§3.1-§3.5)
Hệ: RRF (§3.2 — có công thức/sweet spot; thiếu 2-pha trace "1 query qua 3 retriever →
gộp", scaling khi corpus lớn, golden dataset theo TREC) · weighted RRF · dynamic fusion
(§3.3) · cross-modal RRF (§3.4) · hybrid determinants (§3.5) · STAR-RAG · bandit-RAG ·
De-TarDis · mmRAG (vị trí ch2). Ước **+1.500-3.000 từ**.

### PHASE 4 — Chương #2 phần B: Rerank (§3.6-§3.9)
Hệ: bi-/cross-encoder (§3.6) · ColBERT/PLAID (§3.7 — late interaction đã sâu; thêm
latency/cost P95 theo mức nguồn) · RankGPT/RankZephyr/RankLLaMA (§3.8 — prompt permutation
nguyên văn nếu bài gốc trích, crossover cost) · TagRAG · ToR-RAG · schema-matching ·
MiniMax-01 (§3.6/§3.8). Ước **+1.500-3.000 từ**.

### PHASE 5 — Chương #3 phần A: Retrieval units (§4.1-§4.6)
Hệ: Dense X/PROPS + document-level (§4.2) · economics digest/sparse reading (§4.3 — đã
sâu về 9; thiếu 2-pha indexing rõ) · late chunking (§4.4) · contextual retrieval /
contextual embeddings / context-augmented (§4.5-§4.6 — trace + cost re-embed). Ước
**+1.500-3.000 từ**.

### PHASE 6 — Chương #3 phần B: Long units & multimodal (§4.7-§4.9)
Hệ: LongRAG · MemoRAG (§4.7) · ColPali/ColQwen (§4.8) · Document GraphRAG · HiVe-Mem ·
Think-on-Graph 2.0 · STAR-RAG · bandit (vị trí ch3) + rà §4.9 rest-of-map. Ước
**+1.500-3.000 từ**.

### PHASE 7 — Rà chéo & chốt chương trình
- Chạy card-check toàn 4 chương (rerun cards-gap-scan trên body mới + đối chiếu tay card
  nội bộ): mọi hệ đạt 3 hoặc "nguồn không hỗ trợ" hợp lệ; không hệ nào tụt sau giãn.
- Rà lặp nội dung chéo chương (hệ xuất hiện nhiều chương — STAR-RAG/mmRAG/bandit — nói sâu
  1 chỗ, chỗ khác tham chiếu không lặp nguyên văn).
- Verify tổng thể khuôn chốt (refs liên tục · không trích treo · 96 chú giải · render ·
  không ký tự Việt/CJK · heading 9 mục mỗi chương · byte-identical phần không đụng).
- Commit tổng tư liệu chương trình + push 2 repo + báo cáo TB (bảng mức 3 trước/sau).

**Band tổng chương trình: +8.000-15.000 từ** cho 4 chương (Phase 0 chốt; nguyên tắc: nội
dung quyết định, band chỉ để TB hình dung quy mô).

## 5. QUY TRÌNH CHUẨN MỖI PHASE 1-6 (khuôn đợt 8 mở rộng, 8 bước)

1. `cards-r<n>-dump.mjs` — dump body chương theo phạm vi + backup trước ghi.
2. Thu nguyên liệu: đọc worklist + trích đoạn bài gốc liên quan (nguyên văn cho 7 prompt,
   con số cho 8/9/14) — KHÔNG viết ngoài nguyên liệu.
3. Soạn `cards-r<n>-draft.md` — giãn theo worklist, chỉ đụng vị trí liệt kê, văn phong mục 6.
4. `cards-r<n>-finalize.mjs` — ghi DB chỉ body chương đó, guard idempotent (body hiện tại ==
   backup) + `cards-r<n>-restore.mjs` rollback.
5. `cards-r<n>-verify.mjs` — khuôn verify 10 bước (refs · trích treo · chú giải · render ·
   ký tự · heading · byte-identical phần không đụng) + **bước card-check**: rerun gap-scan
   phạm vi Phase — mọi hệ cấp 3 hoặc ghi "nguồn không hỗ trợ"; worklist 100% mục hoàn tất.
6. key-map chương ghi "PHASE n — card theo hệ (tên chương)".
7. Commit tư liệu Phase (script + worklist + draft + card nội bộ) + push origin +
   backup-to-private + xác minh GitHub API.
8. Báo cáo TB: bảng card trước/sau (mức từng hệ + số tiêu chí đạt), số từ/trích trước-sau,
   mọi quyết định "bỏ vì nguồn không hỗ trợ".

## 6. QUY TẮC VĂN PHONG (yêu cầu cốt lõi TB — bổ sung khớp ngữ cảnh tự nhiên)

1. **Trước khi viết mỗi chỗ chèn: đọc 2 câu trước + 2 câu sau** trong body — xác định thể
   đoạn (định nghĩa / cơ chế / ứng dụng / số liệu / hạn chế / hướng nghiên cứu) — viết đúng
   thể đó.
2. **Câu mở đầu bổ sung nối ngữ nghĩa với câu đứng trước** (lặp danh từ chủ đề của câu
   trước); câu kết trôi tiếp về câu sau đã có — không đổi câu có sẵn, không mở bằng nhãn
   ("Origin:", "Latency:") — card là văn xuôi hợp nhất, không liệt kê máy.
3. Mẫu câu theo thể đoạn (bám văn phong sách hiện có):
   - 2 pha kiến trúc: "The pipeline splits cleanly in two: at index time …; at query
     time …" — nối vào câu cơ chế đang có.
   - Trace: "Walk one query through it: …" (đúng giọng "Consider…" sách dùng).
   - Số liệu latency/cost: "The cost side is equally concrete: …" / "The latency budget
     is dominated by …".
   - Sweet spot: "The sweet spot is narrow and specific: …".
   - Failure modes: "The production failure modes are consistent across deployments:
     the symptom is …, the root cause …, the fix …" — giọng post-mortem như §3.6 paradox.
   - Golden dataset: "The evaluation debt is the tell: …".
4. Mỗi mảng card chỉ viết đúng 1 lần tại vị trí tự nhiên nhất (mục chủ đề của hệ); các
   lần nhắc hệ ở chương khác chỉ tham chiếu ngắn — Phase 7 rà chống lặp.
5. Tiếng Anh toàn văn; trích dẫn [n] theo quy ước; 0 ký tự Việt/CJK.

## 7. QUY TRÌNH CHƯƠNG 5 TRỞ ĐI (chuẩn mới áp NGAY khi biên tập chương mới)

Trong khuôn biên tập chương mới (như ch1-4 đã làm), thêm 3 bước:
1. **Lập card nội bộ TRƯỚC khi viết body** — cho mọi hệ chính của chương, từ bài gốc
   chương đó: card 15 ô, ô rỗng ghi "nguồn không hỗ trợ".
2. **Viết body theo card** — mọi tiêu chí nguồn còn hỗ trợ có nội dung tương xứng tại mục
   chủ đề; hệ phụ tối thiểu 1-2 câu cơ chế.
3. **Verify thêm bước card-check** (bước khuôn trên) trước khi chốt chương.

Chương đầu áp: #4 Summary Trees & Knowledge Graphs (11 bài gán: RAPTOR · HippoRAG 1/2 ·
GraphRAG · LightRAG · LazyGraphRAG · SiReRAG · MemGPT/Letta · Mem0 · Zep/Graphiti · GNN vs
Personalized PageRank).

## 8. RỦI RO & BIỆN PHÁP

| Rủi ro | Biện pháp |
|---|---|
| Nguồn thiếu mục (đặc biệt 7 prompt nguyên văn, 11 scaling, 15 golden) | Bỏ mục hợp lệ — ghi "nguồn không hỗ trợ" trong card nội bộ; không bịa |
| Nguyên liệu có trong bài gốc nhưng đã bị cắt khi biên tập | Phase 0 rà toàn văn bài gốc, khôi phục đúng mức (khuôn đợt 5 đã làm) |
| Cần nguồn mới cho card | DỪNG Phase — báo TB duyệt biểu số (khuôn đợt 5) |
| Quá tải ngữ cảnh khi 1 Phase quá nặng | Worklist tách file; Phase nào vượt band >1,5 lần → tách tiếp Phase phụ (a/b) như ch2/ch3 đã tách |
| Band ước lệch thực đo | Phase 0 chốt lại; nguyên tắc nội dung quyết định |
| Lặp nội dung chéo chương | Phase 7 rà chéo; nguyên tắc "viết 1 lần tại vị trí tự nhiên nhất" |

## 9. TRÌNH TỰ PHÊ DUYỆT

Kế hoạch được TB phê duyệt 12/12 ("Ok tiến hành Phase 0"). **PHASE 0 ĐÃ HOÀN TẤT 12/12**
(cards-phase0-report.md): 26 bài gốc dump đủ · card nội bộ 45 hệ · 6 worklist 41 mục ·
thương hiệu preface/desc vệ sinh xong · band chốt lại +2.860-3.900 từ (giải trình trong
báo cáo). 13/12 TB ra lệnh đợt riêng 7 hệ: nạp 7 paper gốc XONG (cards-7sys-report.md —
DB 163 bài, verify PASS) · card nội bộ 7 hệ + kế hoạch vị trí (cards-7sys-plan.md) + 11
mục [7H] cập nhật thẳng 5 worklist XONG — CHỜ TB duyệt kế hoạch 7H rồi chạy 7H-1/2/3.
Tiếp theo: đợt 7H → Phase 1-6 theo worklist, mỗi Phase báo TB trước khi sang Phase kế.

Trạng thái: **ĐỢT 7H XONG 3/3 PHIÊN 13/12** (7H-1 ch1 +162 · 7H-2 ch2 +832 · 7H-3 ch3
+479 — kế hoạch cards-7sys-plan.md TB duyệt; 7/7 hệ References-chưa-tên vào body xong)
→ **PHASE 1 XONG 13/12** (TB lệnh "Tiến hành Phase 1 được rồi" — cards-r1-report.md):
ch0 11/12 mục chèn (W10 LazyGraphRAG bỏ — 0 evidence nguồn, ghi N) · body 6.491 → 7.184 từ
(+693, trích 80 → 111, 100% tái dùng không đụng đánh số) · verify 10/10 + card-check đạt
(reconstruct byte-identical) · key-map ch0 lập c0-key-map.md
→ **PHASE 2 XONG 13/12** (TB lệnh "Tiến hành Phase 2 đi" — cards-r2-report.md): ch1 6/6
mục chèn (W1 HyDE card đầy đủ §2.2 · W2 KG-rewriting §2.4 · W3 Step-back §2.5 · W4
Decomposition §2.6 · W5 HybridRAG sweet §2.6 · W6 CobbleAI §2.6) · body 5.697 → 6.357 từ
(+660, trích 105 → 123 gộp nhóm, 100% tái dùng không đụng đánh số) · verify 10/10 ĐẠT
(reconstruct byte-identical) · key-map ch1 lập c1-key-map.md — **chờ TB lệnh Phase 3** (ch2
phần A Fusion §3.1-§3.5, worklist cards-worklist-ch2a.md).
→ **PHASE 3 ch2a Fusion** — ghi DB tại sandbox cũ 13/12 (sau lệnh Phase 2, trước backup
09:00): nội dung khớp worklist ch2a, ~+653 từ (RRF trace + TREC [56] + weighted +
cross-modal + hybrid honest half); TƯ LIỆU script cards-r3-* MẤT sau sandbox recycle —
chứng cứ paragraph-diff cards-r4-phase3-diff.md; đề xuất Phase 7 tái rà anchors ch2a.
→ **PHASE 4 XONG 13/12** (TB lệnh "Triển khai Phase 4 — ch2B Rerank" — cards-r4-report.md):
6/6 mục ch2b chèn (W1 bi-/cross-encoder cascade+trace §3.7 · W2 ColBERT/PLAID 2-pha +
trace + storage-cost + golden MSMARCO/NQ §3.7 · W3 Rank* trace + golden listwise §3.8 ·
W4 TagRAG 2-pha cascade §3.6 · W5 schema-matching sweet spot §3.8 · W6 MiniMax-01
lightning attention listwise §3.8) · body ch2 10.792 → 11.331 từ (+539, band 490-620)
· trích 206 → 212 gộp nhóm, 100% tái dùng [71][3][10][79][78] không đụng đánh số ·
verify 10/10 ĐẠT (reconstruct byte-identical + CARD-CHECK 6/6) · key-map ch2 lập
c2-key-map.md (gộp 7H-2 + Phase 3 + Phase 4) — **chờ TB lệnh Phase 5** (ch3 phần A
Retrieval units §4.1-§4.6 theo cards-worklist-ch3a.md).
→ **PHASE 5 XONG 13/12** (TB lệnh "triển khai luôn Phase 5 theo cards-worklist-ch3a.md" —
cards-r5-report.md): 5/5 mục ch3a chèn (W1 Dense X/PROPS 2-pha propositional hoá + sổ
chi phí 2 phía + golden tách multi-hop/chấm từng bước §4.2 · W2 document-level 2-pha
index-phẳng-nhất + trace lookup đích danh §4.2 · W3 late chunking token-vector sinh-ra-
mang-ngữ-cảnh + online trace §4.4 · W4 contextual retrieval ingestion-time 1 call/chunk
+ trace third-quarter results §4.5 · W5 context-augmented trace 2025 annual plan 3 trục
§4.6) · body ch3 11.463 → 11.954 từ (+491, band 405-465, lệch +56 giữa band — nội dung
quyết định, tiền lệ 7H-3) · trích lượt 331 → 337, 100% tái dùng [12][84][74][88][79][90]
không đụng đánh số · verify 10/10 ĐẠT (reconstruct byte-identical + CARD-CHECK 5/5 hệ +
7 mảnh đặc thù + 7H-3 chống đè 4/4) · key-map ch3 cập nhật c4-key-map.md (gộp 7H-3 +
Phase 5) · cards-internal.md ch3A F→K (Dense X/PROPS 4 ô; Document-level/Late
chunking/Contextual retrieval 2 ô; Context-augmented ô 4 — ô 3 giữ F Phase 7 đối chiếu)
→ **PHASE 6 XONG 13/12** (TB lệnh "Tiếp tục" — cards-r6-report.md): 5/5 mục ch3b chèn
(W1 LongRAG index-time 2 tầng dựng cùng lúc / query-time tuần tự + trace synthesis
question §4.7 · W2 MemoRAG write-side ghi 1 lần cost settled at recording time /
read-side chỉ search + trace đời record §4.7 — viết đúng mức A6 memory-as-records, mô tả
outline/re-read cục bộ của worklist BỎ vì A6 không hỗ trợ · W3 ColPali/ColQwen index-time
embedded once whole không detour qua text + trace diagram question → nguyên trang làm
bằng chứng + golden mixed-content pages §4.8 · W4 Document GraphRAG manufacturing sweet
spot field logic §4.2 · W5 HiVe-Mem lineage memory-centric branch §4.9) · body ch3
11.954 → 12.346 từ (+392, band 330-375, lệch +40 giữa band — nội dung quyết định, tiền
lệ 7H-3 +35%) · trích lượt 337 → 342, 100% tái dùng [93][94][15][74][76] không đụng đánh
số · verify 10/10 ĐẠT (reconstruct byte-identical + CARD-CHECK 5/5 hệ + 8 mảnh đặc thù +
7H-3 chống đè 4/4 + Phase 5 probes 5/5) · key-map ch3 cập nhật c4-key-map.md ·
cards-internal.md ch3B F→K (LongRAG 2 ô · MemoRAG 2 ô · ColPali/ColQwen 3 ô · Document
GraphRAG 1 ô · HiVe-Mem 1 ô)
→ **PHASE 7 XONG 13/12 — CHƯƠNG TRÌNH 15-ĐIỂM CHỐT** (TB lệnh "Tiến hành Phase 7" +
khởi động lại sandbox — cards-r7-report.md): rerun gap-scan toàn 4 chương
(cards-r7-gapscan.mjs → cards-gap-final.md, 52 hệ × 2 thang ±700/cấp-mục) + đối chiếu
trước/sau 73 cặp (cards-r7-gapdiff.mjs — 15 ô marker +→· phân loại 15/15: 7 artifact cửa
sổ, 8 ô N hợp lệ — KHÔNG hệ tụt nội dung thật) · hồi cứu Phase 3 trọn (11/11 đoạn
paragraph-diff xác còn trong body — vá được lỗ hổng tư liệu r3 thất lạc) · 4 ô F hoãn
đối chiếu toàn giải K (ColBERT 8/11 · RankGPT 8/9 · Context-augmented 3 — cards-internal
mục PHASE 7) · rà lặp chéo chương: 0 shingle 10-từ lặp nội dung (2 refrain cấu trúc
sách hợp lệ) — đúng 1 vá lặp TriRAG ch2 §3.3 (−10 từ, attribution về card chính ch3) ·
verify chốt 115 PASS / 0 FAIL (cards-r7-verify.mjs: khuôn chốt 8/8 · hồi cứu 17/17 ·
chống tụt 78 probes mọi đợt 100% đúng 1 lần · rà lặp E toàn đạt · STAR-RAG 28%/22% cụm
nguyên 1 lần) · tổng 4 chương biên tập 37.208 từ (7.184 · 6.357 · 11.321 · 12.346) ·
commit + push + báo cáo TB (cards-r7-report.md). Band chốt: Phase 1-6 +3.428 từ (trong
band Phase 0 +2.860-3.900 ✓) · đợt 7H riêng +1.473 (lệnh TB đợt riêng) · Phase 7 vá −10 ·
tổng chương trình +4.891 so trước chương trình (32.317 → 37.208 từ).
