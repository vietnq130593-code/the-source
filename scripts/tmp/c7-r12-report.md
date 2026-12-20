# ĐỢT 12 CH7 — BÁO CÁO CHỐT CHƯƠNG (20/12/2026 · TB lệnh "Tiến hành đợt 12 của chương 7 rồi pushcode")

Khuôn `c7-r12-final-verify.mjs` (khuôn c6-r12-final-verify.mjs viết lại cho ch7 + khóa hồi quy
đợt 11): **115 PASS / 0 FAIL** (`c7-r12-verify-output.txt`). KHÔNG xuất bản thử PDF/EPUB.
Chạy trong restriction 402 egress: toàn bộ verify **đọc dump cục bộ đợt 11** (byte-verify
DB↔dump), DB chỉ còn drift probe length() 10 section (~1KB, SQL-qua-MGMT-API) + snapshot
cross-check Phương án C (0 egress) — đợt 11/12 KHÔNG ghi DB.

## 1. TỶ LỆ CUỐI + GIẢI TRÌNH THEO KHOÁN

| thước | giá trị | kết luận |
|---|---|---|
| body ch7 | **24.139 từ** (160.780 chars — byte-khớp đợt 10 close + đợt 11 gate, 0 drift) | — |
| % thước core (24.364 — 12 bài) | **99,1%** | sàn khoán yêu cầu ≥90,3% — ĐẠT xa |
| % thước toàn bộ (31.520) | **76,6%** | band khoán 73,9–78,9% — ĐẠT giữa băng |
| Sàn cứng 22.000 (CAO NHẤT sách) | vượt **+2.139** | ĐẠT — không cần đợt 11b 衜, khoán dự trữ GIỮ NGUYÊN |
| Đích thiết kế 23.300–24.900 | **ĐẠT** (lệch +39 so tâm 24.100) | rơi đúng tâm băng 12 đợt |
| Trần mềm 25.000 | **KHÔNG vượt** (còn biên 861) | khoán giữ trọn vẹn |

## 2. BẢNG ĐÍCH/ĐẠT 12 MỤC (đo lại độc lập — bảng 2.3 kế hoạch)

| mục | hệ chủ đạo (bài nuôi) | đích bảng 2.3 | thực | kết luận | ~% core |
|---|---|---|---|---|---|
| §7.1 | Question-complexity routing (b2) | 1.800–1.900 | **1.833** | ĐẠT | ~97% |
| §7.2 | Self-Route (b5) | 1.100–1.200 | **1.120** | ĐẠT | ~93% |
| §7.3 | StructRAG (b6) | 1.400–1.500 | **1.418** | ĐẠT | ~95% |
| §7.4 | FLARE (b3) | 2.200–2.350 | **2.318** | ĐẠT | ~97% |
| §7.5 | DRAGIN vs FLARE (b7 — lớn nhất) | 3.100–3.300 | **3.284** | ĐẠT | ~97% |
| §7.6 | Search-o1 (b8) | 1.900–2.000 | **1.951** | ĐẠT | ~96% |
| §7.7 | Adaptive retrieval depth (b11) | 1.800–1.900 | **1.843** | ĐẠT | ~97% |
| §7.8 | Self-Ask vs ReAct (b9) | 2.000–2.100 | **2.056** | ĐẠT | ~96% |
| §7.9 | Agentic frameworks + subgraph (b4) | 1.450–1.550 | **1.537** | ĐẠT | ~99% |
| §7.10 | Deep research & sparse reading (b1) | 3.050–3.250 | **3.139** | ĐẠT | ~94% |
| §7.11 | Semantic caching (b10+b12 hợp nhất) | 2.700–2.900 | **2.796** | ĐẠT | ~93% |
| §7.12 | Chốt + transition ch8 Measuring | 550–650 | **570** | ĐẠT | chốt/transition |
| intro | "The One-Size-Fits-All Problem" | ~280 | **274** | ĐẠT | — |
| | **TỔNG** | 23.050–24.600 | **24.139** | **12/12 ĐẠT — 0 hụt · 0 vượt** | 99,1% core |

Phân bổ trích 12 mục: §7.1:84 · §7.2:63 · §7.3:63 · §7.4:92 · §7.5:153 · §7.6:63 · §7.7:96 ·
§7.8:57 · §7.9:61 · §7.10:118 · §7.11:115 · §7.12:0 · intro:0 — **965 lượt / 53 nguồn** toàn
body (khớp đợt 10–11).

## 3. BẢNG CARD 11 HỆ TRƯỚC/SAU

"Trước" = đợt 1 cross-chapter scan (`c7-r0-crosschapter.txt`, ch0–ch5 đã chốt). "Sau" = body
chốt đợt 12 — mức 3 @mục nhà (gap-scan đợt 11 adjudicated) + card-check v2 154/154.

| # | hệ (mục nhà) | TRƯỚC ch7 | SAU chốt đợt 12 |
|---|---|---|---|
| 1 | Question-Complexity Router (§7.1) | 0 tên hệ — chỉ khái niệm routing rải (routing 29 · router 7 lượt ch0–ch5) | card chính §7.1 · 1.833 từ · 13/13 ô/khối |
| 2 | Self-Route (§7.2) | 0 hit toàn 6 chương | card chính §7.2 · 1.120 từ · 12/12 |
| 3 | StructRAG (§7.3) | 1 câu name-mention lướt ch0 §1.5 (0 cơ chế) | card chính §7.3 · 1.418 từ · 14/14 — ch0 §1.5 giữ tham chiếu ngắn |
| 4 | FLARE (§7.4) | 0 hit | card chính §7.4 · 2.318 từ · 15/15 — token-level confidence đúng @§7.5 (ownership 1a) |
| 5 | DRAGIN (§7.5) | 0 hit | card chính §7.5 · 3.284 từ · 14/14 — sở hữu mọi mảng so sánh DRAGIN vs FLARE |
| 6 | Search-o1 (§7.6) | 0 hit | card chính §7.6 · 1.951 từ · 14/14 |
| 7 | Adaptive-Retrieval-Depth (§7.7) | 1 câu góc unit-tier ch3 §4.3 (khác khung — b11 viết KG-traversal-depth riêng) | card chính §7.7 · 1.843 từ · 14/14 — ch3 §4.3 nguyên vẹn, 0 shingle |
| 8 | Self-Ask-vs-ReAct (§7.8 — card cặp khuôn GNN-vs-PPR ch5 §5.8) | 0 hit cả hai tên | card cặp chính §7.8 · 2.056 từ · 13/13 |
| 9 | Agentic-Retrieval-Frameworks (§7.9) | chỉ khái niệm "agentic" vị trí spectrum ch0 (không phải card hệ cụ thể) | card chính §7.9 · 1.537 từ · 11/11 |
| 10 | ReSearch/Sparse-Reading (§7.10) | "sparse reading" 5 lượt ch0/ch3/ch6 (góc unit-reading — không card) · ReSearch/deep research 0 | card chính §7.10 · 3.139 từ · 16/16 — 'deep research' 9/11 @mục nhà + 2 tham chiếu ngắn (intro + §7.12) · 'sparse reading' 7/7 @§7.10 |
| 11 | Semantic-Caching (§7.11 — b10 định lượng ‖ b12 matching+precision, tách anchor J2.1) | 0 hit | card chính §7.11 · 2.796 từ · 18/18 — 0 shingle J1×J2 |

Card-check v2 per-system: §7.1 13/13 · §7.2 12/12 · §7.3 14/14 · §7.4 15/15 · §7.5 14/14 ·
§7.6 14/14 · §7.7 14/14 · §7.8 13/13 · §7.9 11/11 · §7.10 16/16 · §7.11 18/18 = **154/154**.
Gap-scan đợt 11: 131/131 ô F mức 3 sau adjudication + 34/34 ô N hợp lệ (0 bịa).

## 4. VERIFY KHUÔN CHỐT 8 BƯỚC (nhóm 1–10 — 43 PASS)

1. **Refs**: 143 mục liên tục [1]–[143] · refs + appendix BYTE-IDENTICAL cấu trúc đợt 3.
2. **0 trích treo** toàn sách: 7 body (111 · 123 · 212 · 342 · 494 · 728 · 965 lượt) + preface +
   appendix — 143 nguồn dùng, 18 nguồn mới [126]–[143] đủ.
3. **Chú giải**: appendix 143 chú giải khớp References 0 lệch · 18 chú giải mới nguyên vẹn đúng
   thứ tự · 6 đoạn datasets ch7 nguyên bản đợt 3.
4. **Render marked sạch** 10 section.
5. **0 ký tự Việt/CJK** (preface chỉ 3 chữ ký tác giả).
6. **12 mục nguyên vẹn**: 12 heading nguyên tên + 0 ### + outline toàn sách 7 chương
   (§1.1–1.8 · §x.1–x.9 · §5.1–5.12 · §6.1–6.10 · §7.1–7.12).
7. **Số từ cuối**: 24.139 + 12 mục khớp từng con + intro 274 + ch0–ch6 nguyên vẹn từ + byte
   (50036 · 42782 · 73682 · 82425 · 143222 · 138387 · 160780).
8. **Preface/thương hiệu**: 929 từ nguyên vẹn · sạch "The Source" mọi phần.
9. **0 placeholder/TODO** + 241 nhóm gộp trích [n, n] đúng format (0 sai).
10. **Chuyển tiếp**: ch0 §1.8 hứa đủ → ch6 §6.10 trao đúng 3 trục → ch7 intro ĐÓN đúng thứ tự
    tên chương → §7.12 transition ch8 Measuring ("measuring RAG" + work order + khép vòng
    intervention map + preview golden sets/judges/regression).

## 5. KHÓA HỒI QUY ĐỢT 11 (nhóm 11 — 66 PASS)

Cổng sàn re-measure (24.139 ≥ 22.000, đích thiết kế, trần) · body == dump đợt 11 byte ·
card-check v2 154/154 re-run · skeleton đợt-2 207 câu + vùng mới 48 câu + 19 anchor nguyên
văn đúng thứ tự · claims-một-lần (40-60% ×6 · 20-30% ×3 · 95/65×2/78/82 @§7.8 · 60-70/up-to-70×2/
up-to-60×2 @§7.10 · 0.7-0.8/0.7-0.9 ×1 @§7.11 · $0.10/$1.00/$200-300K @§7.4 · STAR-RAG 28/22=0
· 50-60%/90%/50-70%/token-savings=0) · numcheck §7.7→b11 + §7.11→b10+b12 (mọi số nguyên văn
bài nuôi) · name-drop 0/33 + giữ mức (FLARE 16 · DRAGIN 12 · Search-o1 5 · IRCoT 15 ·
Self-Ask 20 · ReAct 18 · StructRAG 3 · MemOnce 2 · TRIO/FRAG/CobbleAI/MegaRAG/Talk2Doc/
scene-graph ×1 · ESSI 2 · BitDecoding-FP4 1) · 衜 4 probe giữ (multimodal ×2 · cross-modal ×1 ·
agent-adaptive ×1 · communit ×3) · first-appearance [126]→[143] monotonic + [129]–[135] @§7.6
+ [136] @§7.9 + [137]<[138] @§7.10 + [139]–[143] @§7.11 · pools §7.7 96 lượt/9 nguồn + §7.11
115 lượt/12 nguồn + §7.12/intro 0 trích · 3 ownership (FLARE b3/b7 · caching b10/b12 · ReSearch
xuyên — 'deep research' 9/11 @§7.10 + 2 tham chiếu ngắn, 'sparse reading' 7/7 @§7.10) · 7 cờ
watchlist · shingle cross 0 thật + 1 REFRAIN hợp lệ (motif handoff ch0→ch6→ch7 intro) · nội
chương 13 phần 0 · self-scan 0 · drift probe DB 10/10 khớp dump (~1KB) · **snapshot Phương án C
byte-khớp cả 10 section** (DB state = dump = snapshot — 0 egress).

## 6. TOÀN SÁCH SAU CHỐT CH7

7 chương đã biên tập: 7.184 + 6.357 + 11.321 + 12.346 + 21.020 + 20.443 + **24.139** =
**102.810 từ body** · + preface 929 + refs 2.884 + appendix 10.638 = **117.261 từ toàn bản thảo**
· refs [1]–[143] + appendix 7 khối chương · ch8 Measuring (order 8) + ch9 Security (order 9)
chờ biên tập — khuôn 12 đợt + cổng sàn mặc định, đo trước đặt băng khoán riêng
(`c7-plan-measure.mjs`).

## 7. TƯ LIỆU ĐỢT 12

`c7-r12-final-verify.mjs` → `c7-r12-verify-output.txt` (115 PASS / 0 FAIL) + báo cáo này
`c7-r12-report.md` + key-map +ĐỢT 12 + plan checklist [x] Đợt 12. Commit + push origin +
xác minh GitHub API.
