# BÁO CÁO PHASE 7 — RÀ CHÉO & CHỐT CHƯƠNG TRÌNH 15 ĐIỂM — 13/12/2026

TB lệnh "Tiến hành triển khai Phase 7, ngoài ra Preview Panel đang không hiển thị giao
diện app, tôi cần bạn tiến hành khởi động lại app trong môi trường sandbox". Phiên mở
đầu: khởi động lại dev server bằng khuôn orphan-daemon `scripts/ts-dev-start.sh`
(env-restore gieo lại DATABASE_URL postgres + boot env-guard tự chữa) — Preview Panel
hiển thị lại bình thường, HTTP 200, compile sạch. Phase 7 chạy trọn sau đó.

Phase 7 là phiên CHỈ ĐỌC-ĐẦU-TIÊN: mọi bước verify trước khi quyết định vá — đúng 1 vá
lặp duy nhất phát hiện cần xử lý (E0/E0b), band ±0 của plan giữ nguyên tinh thần.

## Kết quả tổng

- **Verify chốt 115 PASS / 0 FAIL** (cards-r7-verify.mjs — 6 nhóm A/B/C/D/E):
  - A khuôn chốt 8/8 · B hồi cứu Phase 3 17/17 · C chống tụt 78 probes mọi đợt
    (7H-1/2/3 · Phase 1/2/4/5/6) 100% đúng 1 lần · D 4 ô F hoãn giải K · E rà lặp
    chéo chương toàn đạt.
- **Gap-scan chốt**: rerun thang ±700 (khớp bản sơ bộ Phase 0) + bổ sung thang cấp
  mục § (52 hệ nêu tên: ch0 21 · ch1 11 · ch2 30 · ch3 23) → cards-gap-final.md.
- **Đối chiếu trước/sau 73 cặp hệ×chương**: 15 ô marker +→· — phân loại 15/15
  (cards-r7-gapdiff.md): **7 artifact cửa sổ** (nội dung dịch ra khỏi ±700, xác còn
  bằng quét cấp mục + probe verify đợt cũ) · **8 ô N hợp lệ** (dương tính giả của
  marker thô trước chương trình, mất là đúng — card nội bộ ghi N từ Phase 0).
  **KHÔNG hệ nào tụt nội dung thật — 0 ô cần vá nội dung.**
- **Hồi cứu Phase 3 trọn**: 11/11 đoạn paragraph-diff (cards-r4-phase3-diff.md —
  chứng cứ thay tư liệu cards-r3-* thất lạc sau sandbox recycle) xác còn nguyên
  trong body ch2 hiện tại. Lỗ hổng tư liệu r3 được vá bằng hồi cứu — đề xuất của
  cards-r4-report.md thực hiện trọn.
- **4 ô F hoãn đối chiếu → toàn giải K** (chi tiết D1-D4 trong cards-internal.md
  mục PHASE 7): ColBERT ô8 latency (~85ms/~450ms §3.6) · ColBERT ô11 scaling
  (storage bội token + quadratic scan + memory grows §3.7) · RankGPT ô8/9 (§3.8
  Latency and energy + cascade survivors) · Context-augmented ô3 2-pha (§4.6 "bill
  arrives first and once" / "recovered at query time").
- **Rà lặp chéo chương**: 0 shingle 10-từ lặp NỘI DUNG xuyên chương. 2 trùng khớp
  còn lại là refrain cấu trúc có chủ đích của sách (heading "The Rest of the
  Intervention Map" + mở đoạn "The chapter's own ledger" ch1×ch2; công thức mở chương
  "closes the ledger the way every chapter does: what to deploy, at what cost…"
  ch2×ch3 — sách tự loan báo là công thức). STAR-RAG 28%/22% (cụm nguyên) 1 lần ·
  bandit §3.3 chỉ tham chiếu ngắn "the last section's bandit work" · mmRAG golden
  slice 1 lần · Talk2Doc/SkinMind/TriRAG ch3 đúng 1 tên tham chiếu.
- **Đúng 1 vá lặp — TriRAG ch2 §3.3**: shingle phát hiện attribution "Hongzhi Zhang
  and Omair Shafiq's design from the 2025 International Conference on Semantic
  Computing, with a journal extension that October" NGUYÊN VĂN ở cả ch2 (định danh)
  lẫn ch3 §4.2 (card chính 7H-3) — vi phạm "nói sâu 1 chỗ, chỗ khác tham chiếu".
  Vá: ch2 nén về "a 2025 Semantic Computing design Chapter 4 treats in full" (voice
  tham chiếu sẵn của sách: "Chapter 4 treats/questions/takes…"); tác giả + venue +
  extension GIỮ ở card chính ch3. ch2 11.331 → 11.321 từ (−10). Guard idempotent +
  backup riêng + rollback (cards-r7-patch/restore.mjs) + reconstruct byte-identical.
- KHÔNG xuất bản thử PDF/EPUB (giữ chỉ thị TB từ đợt 6).

## Bảng mức trước/sau toàn chương trình (thang plan mục 3: 0 chưa tên · 1 đề danh ·
2 có nội dung chưa khung · 3 đạt mọi ô nguồn hỗ trợ)

Đợt 7H (7 hệ References-có-tên) · Phase 1-6 (45 hệ quét trong 4 chương) — "trước" =
trước đợt 7H/trước Phase tương ứng, "sau" = chốt Phase 7.

| hệ (chủ đề nhà) | trước | sau | lấp chính |
|---|---|---|---|
| KG-Anchored (ch2 §3.2) | 0 (không tên) | 3 | 7H-2 card chính 14 ô |
| Talk2Doc (ch2 §3.3) | 0 | 3 | 7H-2 card chính (11 ô; 8/9 N hợp lệ) |
| SkinMind (ch2 §3.4) | 0 | 3 | 7H-2 card chính (10 ô; 8/9 N — abstract+digest) |
| InfraRSI (ch2 §3.8) | 0 | 3 | 7H-2 card (9 ô; 15 N — 4 workload là eval) |
| TriRAG (ch3 §4.2 chính; ch2 tên) | 0 | 3 | 7H-3 card chính 12 ô; ch2 định danh (Phase 7 vá lặp attribution) |
| MemFolder (ch3 §4.9) | 0 | 3 | 7H-3 card chính 12 ô |
| PseudoAct (ch1 §2.3) | 0 | 2 | 7H-1 (card chính ch6 — chương sau, TB duyệt phân lớp 13/12) |
| REALM · RETRO · FiD (ch0 §1.2) | 2 | 3 | Phase 1 W1-W2 (3/4/8/9/15 theo mức nguồn) |
| GraphRAG (ch0 brief) | 2 | 3 | W3 (card sâu thuộc ch5 — forward-ref đúng kế hoạch) |
| STAR-RAG (ch0 brief; card chính ch2 đợt 8) | 1 | 3 | W4 (8/12 lấp; số 28%/22% giữ card chính) |
| CommunityKG-RAG (ch0) | 1 | 3 | W5 (card chính ch2 §3.7 đợt 8) |
| TagRAG (ch0 chi phí-pha) | 1 | 3 | W6 + Phase 4 W4 (card chính ch2 §3.6) |
| Think-on-Graph 2.0 (ch0) | 1 | 3 | W7 |
| TruthfulRAG (ch0) | 2 | 3 | W8 (12/13 lấp) |
| StructuGraphRAG (ch0) | 1 | 3 | W9 (3/5/12 lấp) |
| LazyGraphRAG (ch0) | 1 | giữ 1 | W10 BỎ — 0 evidence trong 26 bài gốc (3/8/9 → N) |
| mKG-RAG (ch0) | 1 | 3 | W11 (5/12 lấp) |
| MemOnce (ch0) | 2 | 3 | W12 (2/9/12 lấp) |
| HyDE (ch1 §2.2) | 2 | 3 | Phase 2 W1 — card đầy đủ đầu tiên của chương trình |
| KG-rewriting (ch1 §2.4) | 2 | 3 | W2 |
| Step-back (ch1 §2.5) | 2 | 3 | W3 |
| Decomposition (ch1 §2.6) | 2 | 3 | W4 |
| HybridRAG (ch1 §2.6) | 1 | 3 | W5 (sweet ICAIF) |
| CobbleAI (ch1 §2.6) | 1 | 3 | W6 |
| RRF (ch2 §3.2) | 2 | 3 | Phase 3 (trace 3 retriever + TREC [56] golden) |
| Weighted RRF (ch2 §3.3) | 2 | 3 | Phase 3 (2-pha + trace + failure modes) |
| Cross-modal RRF (ch2 §3.4) | 2 | 3 | Phase 3 |
| Hybrid determinants (ch2 §3.5) | 2 | 3 | Phase 3 (honest half — khi hybrid KHÔNG thắng) |
| Bandit-RAG (ch2 §3.2) | 1 | 3 | Phase 3 (ô 8 regret mức nguồn [81] + ô 12 sweet news/compliance) |
| De-TarDis (ch2 §3.2) | 1 | 3 | Phase 3 (ô 12 sweet dược lý) |
| mmRAG (ch2 §3.3 chính) | 2 | 3 | Phase 3 (ô 15 golden slice [18] §3.7) |
| bi-/cross-encoder (ch2 §3.6-3.7) | 2 | 3 | Phase 4 W1 (cascade 2 pha + trace) |
| ColBERT/PLAID (ch2 §3.7) | 2 | 3 | Phase 4 W2 + Phase 7 đối chiếu ô 8/11 → K |
| RankGPT (ch2 §3.8) | 2 | 3 | Phase 4 W3 + Phase 7 đối chiếu ô 8/9 → K |
| RankZephyr/RankLLaMA (ch2 §3.8) | 2 | 3 | Phase 4 W3 (cùng cụm listwise) |
| schema-matching (ch2 §3.8) | 2 | 3 | Phase 4 W5 (sweet structured stores) |
| MiniMax-01 (ch2 §3.8) | 2 | 3 | Phase 4 W6 (listwise nguyên bộ 1 lượt) |
| Dense X/PROPS (ch3 §4.2) | 2 | 3 | Phase 5 W1 (2-pha propositional + sổ chi phí + golden) |
| Document-level (ch3 §4.2) | 2 | 3 | Phase 5 W2 (index phẳng nhất + trace đích danh) |
| Late chunking (ch3 §4.4) | 2 | 3 | Phase 5 W3 |
| Contextual retrieval (ch3 §4.5) | 2 | 3 | Phase 5 W4 (1 call/chunk + trace third-quarter) |
| Context-augmented (ch3 §4.6) | 2 | 3 | Phase 5 W5 + Phase 7 đối chiếu ô 3 → K |
| LongRAG (ch3 §4.7) | 2 | 3 | Phase 6 W1 |
| MemoRAG (ch3 §4.7) | 2 | 3 | Phase 6 W2 (đúng mức A6) |
| ColPali/ColQwen (ch3 §4.8) | 2 | 3 | Phase 6 W3 |
| Document GraphRAG (ch3 §4.2/§4.4) | 2 | 3 | Phase 6 W4 |
| HiVe-Mem (ch3 §4.9) | 1 | 2 | Phase 6 W5 (chú giải [76] 1-câu — mức nguồn cap) |
| ToR-RAG (ch2 §3.6) | mức chú giải | giữ | mức [75] đã đủ sau đợt 8 — TB không đòi thêm |

Ghi chú bảng: 2 hệ cấp độ được TB duyệt phân lớp (PseudoAct mức 2 ch1 chờ card chính
ch6; GraphRAG ch0 là brief, card sâu ch5) · 1 hệ giữ mức 1 hợp lệ (LazyGraphRAG — 0
evidence) · 1 hệ mức 2 hợp lệ (HiVe-Mem — cap mức chú giải 1 câu) · 1 hệ giữ mức chú
giải (ToR-RAG). Còn lại 45 hệ đạt mức 3.

## Số từ / trích trước-sau

| mục | trước chương trình | chốt Phase 7 |
|---|---|---|
| ch0 | 6.491 | 7.184 (+693 Phase 1) |
| ch1 | 5.535 | 6.357 (+162 đợt 7H-1 · +660 Phase 2) |
| ch2 | 9.307 | 11.321 (+832 đợt 7H-2 · +653 Phase 3 · +539 Phase 4 · −10 Phase 7 vá) |
| ch3 | 10.984 | 12.346 (+479 đợt 7H-3 · +491 Phase 5 · +392 Phase 6) |
| **4 chương** | **32.317** | **37.208** (+4.891: Phase 1-6 +3.428 trong band Phase 0 +2.860-3.900 ✓ · đợt 7H riêng +1.473 · vá −10) |
| trích lượt | 80+105+206+331 (đợt 6 ghi nhận) | 111 · 123 · 212 · 342 — 100% tái dùng, 0 trích treo, không đụng đánh số [1]-[96] |

## Quyết định "bỏ vì nguồn không hỗ trợ" (nguyên tắc KHÔNG BỊA — toàn bộ ghi rõ trong
cards-internal.md để verify sau không đòi lại)

1. ColBERT/PLAID/Rank*/Context-augmented 4 ô F hoãn: giải K thay vì chèn thêm — nội
   dung đã có tại vị trí tự nhiên (§3.6/§3.7/§3.8/§4.6); chèn nhãn dư sẽ trùng lặp.
2. Tiêu chí 7 (prompt nguyên văn): N cho TẤT CẢ hệ — giữ nguyên quyết định chết
   Phase 0 (0 template trong 26 bài gốc; hệ có chiến lược prompting ghi P mức câu).
3. Ô N của từng hệ giữ đúng card nội bộ (8 ô "tụt" marker đều tra về N — RETRO 7 ·
   StructuGraphRAG 4/6 · TruthfulRAG 5 · TagRAG-ch0 4 · De-TarDis 14 · ToG-ch3 8 ·
   HiVe-Mem 9 · Talk2Doc 8/9).
4. Vá lặp TriRAG: chọn nén ch2 về tham chiếu + giữ nguyên card chính ch3 (không
   ngược) — ch3 §4.2 là vị trí card chính theo cards-7sys-plan.md TB duyệt.

## Tình trạng phiên

- Sandbox bị recycle trước phiên (Preview Panel chết — dev server không chạy): khởi
  động lại bằng ts-dev-start.sh (orphan daemon, env-restore), server lên HTTP 200,
  log sạch — không ảnh hưởng DB (Supabase postgres ngoài sandbox, guard verify xác
  nhận body nguyên vẹn khớp mọi backup của các Phase trước khi vá).
- 1 vá ghi DB (TriRAG) — guard 3 lớp (DB==dump trước vá · anchor 1 lần · idempotent)
  + backup riêng + rollback ready + reconstruct byte-identical sau ghi.
- Git: recycle revert .git cục bộ về snapshot 06/12 (commit Phase 3-6 mất, remote
  giữ chuỗi đến Phase 2 @ 8abeb62) → reset --mixed github/main + core.fileMode=false
  (mode-change 100755 là artifact recycle) → commit khôi phục theo pha: PHỤ TRỢ →
  Phase 4 (kèm chứng cứ hồi cứu Phase 3 — tư liệu r3 thất lạc không thể commit) →
  Phase 5 → Phase 6 → Phase 7. Push github main + backup-to-private + xác minh GitHub
  API cả 2 repo (the-source @ main, the-source-private @ snapshot) đều đạt.

## Self-verification bằng Agent Browser (buộc sau khi dev server lên lại)

- App render đầy đủ: Dashboard (định hướng 9 màn · Blogger đã kết nối · Cổng 1/2/3 ·
  DOI nguồn) → Dự án (2 sách) → trình biên tập bản thảo — số từ UI khớp DB chốt
  Phase 7: Preface 929 · ch0 7.184 · ch1 6.357 · ch2 11.321 (đã vá −10) · ch3 12.346.
- API end-to-end: GET manuscript?key=body ch2 trả đúng body vá — câu "a 2025 Semantic
  Computing design Chapter 4 treats in full" 1 lần, chuỗi attribution cũ 0 lần.
- Trình đọc theo trang: câu vá render đúng trang 4 sau §3.3; click TOC nhảy đúng trang.
- Console sạch (chỉ HMR info) · footer sát đáy viewport (desktop 1280 + mobile 390 —
  bottom-gap 0) · mobile không tràn ngang (body 390 = viewport 390).
- Lint: 0 lỗi phát sinh từ phiên này (13 lỗi cũ đều ở scripts/tmp legacy của các phiên
  trước: 11 .cjs require + 2 warning 7h-verify — không đụng, giữ nguyên giá trị
  chứng cứ lịch sử của script đợt cũ).
- Phát hiện + vá 1 lỗi UI (commit riêng e36282c): MỤC LỤC CON TRÌNH ĐỌC THIẾU MỤC —
  ChapterPager chỉ nhận heading ở DÒNG ĐẦU khối; §3.3/§3.6 dính sát đoạn trước
  (không dòng trống — ATX hợp lệ CommonMark) → TOC chỉ hiện 7/9 mục. FIX: quét
  heading trên mọi dòng — TOC đủ 9/9 sau verify. Lỗi là của tầng UI (phiên 10/12 fix
  chia trang), không phải bản thảo DB (verify A6 xác 9/9 heading từ đầu).

## Tư liệu phiên (scripts/tmp — tất cả commit)

cards-r7-dump.mjs (B1 dump 4 body + refs/appx/preface) · cards-r7-gapscan.mjs (B2 →
cards-gap-final.md 52 hệ × 2 thang) · cards-r7-gapdiff.mjs (B3 → cards-r7-gapdiff.md
73 cặp + phân loại 15 ô) · cards-r7-verify.mjs (B4 — 115 PASS) · cards-r7-patch.mjs +
cards-r7-restore.mjs (vá lặp + rollback) · cards-r7-body-ch{0..3}.md ·
cards-r7-{references,appendix,preface}.md · cards-r7-ch2-before/after-vaplap.md ·
cards-internal.md (4 ô F→K + mục PHASE 7) · c2-key-map.md (mục PHASE 7) ·
cards-program-plan.md (PHASE 7 XONG) · báo cáo này (cards-r7-report.md).

## Bước kế (chờ TB)

Chương trình 15-điểm hồi cứu 4 chương CHỐT. Bước tự nhiên kế theo plan mục 7: biên
tập chương #4 "Summary Trees & Knowledge Graphs" (11 bài gán sẵn: RAPTOR · HippoRAG
1/2 · GraphRAG · LightRAG · LazyGraphRAG · SiReRAG · MemGPT/Letta · Mem0 · Zep/
Graphiti · GNN vs Personalized PageRank) — khuôn mới: lập card nội bộ TRƯỚC khi viết
body + verify thêm bước card-check ngay trong quy trình biên tập. Theo chỉ thị từ
đợt 6: KHÔNG xuất bản thử PDF/EPUB cho tới khi TB ra lệnh.
