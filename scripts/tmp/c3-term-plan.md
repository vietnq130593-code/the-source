# CHƯƠNG 3 — KIỂM CHỨNG PHẢN HỒI TB + KẾ HOẠCH BỔ SUNG GIẢI THÍCH THUẬT NGỮ (ĐỢT 8)

Ngày 12/12/2026 · Chương "Fusion & Rerank — Merging Retrieval Streams" (chapterId
`da3926a2-b18c-4be0-938e-ad0a3c7010e0`, body 8.133 từ sau 6/6 đợt). TB đọc hết chương,
phản hồi: **25 thuật ngữ được nhắc nhưng không/khó giải thích**. Nhiệm vụ: kiểm chứng lại
từng thuật ngữ; nếu đúng → lập kế hoạch bổ sung.

Kiểm chứng chạy bằng 6 script (`c3-term-check.mjs` + `-b`/`-c`/`-d`/`-e`/`-f`):
đếm lần nhắc trong body ch3 (DB) + trích câu chứa thuật ngữ + đếm đối chiếu trong 7 bài
gốc (`c3-bodies.txt`) + dò các chương khác (STAR-RAG/TagRAG có ở ch1) + định vị mục §
+ rà refs liên quan. Số liệu dưới là đo thực tế.

---

## 1. KẾT LUẬN KIỂM CHỨNG — 25 THUẬT NGỮ CHIA 3 NHÓM

### Nhóm A — ĐÚNG, CẦN BỔ SUNG (16 thuật ngữ: name-drop 1 lần hoặc 1 câu liệt kê)

| # | Thuật ngữ | Vị trí | Hiện trạng (đo thực tế) |
|---|---|---|---|
| 1 | STAR-RAG | §3.2 | 1 câu trong cụm graph; bài gốc ch3: 0 lần (đi từ ch1); ch1 cũng chỉ 1 câu. Cơ chế semantic+topological chưa triển khai |
| 2 | mmRAG | §3.3, §3.7 | 2 câu ngắn ("source-aware benchmark... per modality and per source type"); tính modular của benchmark chưa nói |
| 3 | Temporal weighting | §3.3 | 1 câu liệt kê trong đoạn research directions |
| 4 | Active probing | §3.3 | 1 câu liệt kê |
| 5 | Self-improvement | §3.3 (+1 câu §3.8) | 1 câu liệt kê |
| 6 | Standardised evaluation | §3.3 | 1 câu liệt kê |
| 7 | Attention mechanism | §3.4 (6 lần) | được DÙNG (cross-attention, gating) nhưng **chưa từng được giới thiệu ở bất kỳ chương nào** — ch1/ch2 chỉ dùng trượt 2 lần |
| 8 | TagRAG | §3.6 | 1 lần trong ngoặc đơn; ch1 có 2 câu cơ chế; bài gốc 1 câu |
| 9 | ToR-RAG | §3.6 | 1 lần trong ngoặc; **bài gốc: 0 lần** — chỉ dựa refs [75] |
| 10 | MSMARCO | §3.6 | 2 lần — chỉ là nơi đo con số, chưa giới thiệu là dataset gì |
| 11 | Natural Questions | §3.6 | 2 lần — idem |
| 12 | CommunityKG-RAG | §3.7 | 1 câu (có giải hơn others nhưng mỏng — 1 câu cơ chế) |
| 13 | RankGPT | §3.8 | 3 hệ nêu tên 1 breath; cơ chế listwise là của cả cụm, không phân biệt 3 hệ |
| 14 | RankZephyr | §3.8 | idem |
| 15 | RankLLaMA | §3.8 | idem |
| 16 | schema-matching | §3.8 | 1 lần name-drop; bài gốc: 0 lần |

### Nhóm B — KHÁI NIỆM ĐÃ SÂU NHƯNG THIẾU "MỞ KHÓA" THUẬT NGỮ (6 thuật ngữ)

- **sparse retrieval / sparse stream / exact matching** (§3.1, §3.5): khái niệm lexical vs
  dense được phân tích kỹ qua 3 mục, nhưng sách dùng "lexical" (13 lần) và "sparse" (3 lần)
  thay nhau **chưa từng nói rõ là một** — người đọc gặp "sparse retrieval" §3.5 như từ mới.
- **dense retrieval / dense stream / fusion weights** (§3.1, §3.3, §3.5): §3.3 weighted
  fusion là trọng tâm cả một mục (Talk2Doc 34%, domain routing…), §3.1 giải rescue
  mechanism — đã đủ chiều sâu, thiếu 1 câu mở khóa tên gọi ở lần đầu.

### Nhóm C — ĐÃ CÓ CƠ CHẾ SÂU TẠI CHỖ, CHỈ THIẾU GLOSS SỚM (3 thuật ngữ)

- **bi-encoder / cross-encoder** (lần đầu §3.6): cơ chế giải sâu nằm ở §3.7 (bi-encoder =
  compression, cross-encoder = pay per pair) nhưng từ xuất hiện lần đầu ở §3.6 trước khi
  được giải — cần 1 câu định nghĩa ngắn tại chỗ gặp đầu.
- **hierarchical / cross-document variants** (§3.6, 2-3 câu mỗi biến thể): có giải nhưng
  mỏng so bài gốc (bài gốc có 3-4 câu mỗi biến thể) → giãn nhẹ.

**Kết luận: phản hồi TB ĐÚNG với 16/25 thuật ngữ (nhóm A), đúng một phần với 9/25
(nhóm B+C: khái niệm đã có nhưng thuật ngữ không được mở khóa/giới thiệu tại chỗ).**

Điểm mấu chốt cấu trúc: các câu name-drop đều được sinh ở đợt 5 (mở rộng giãn chiều sâu
theo worklist 27 mục) — giãn theo "khối nội dung đặc thù" thì thuật ngữ hệ thống nhỏ
(TagRAG, ToR-RAG, Rank*, dataset…) chỉ kịp điểm danh 1 clause. Cả 16 thuật ngữ nhóm A
đều **có sẵn nguồn trong References** ([6] STAR-RAG · [10] TagRAG · [75] ToR-RAG ·
[18] mmRAG · [79] schema-matching · [5] CommunityKG-RAG · [80] InfraRSI · [44, 12, 68, 73]
cho 4 hướng research) → giãn được **không cần nguồn mới, không đụng đánh số [1]-[96]**.

---

## 2. KẾ HOẠCH — 1 ĐỢT DUY NHẤT: "ĐỢT 8 CH3 — BỔ SUNG GIẢI THÍCH THUẬT NGỮ"

**Vì sao 1 đợt:** khối lượng ước +1.300–1.800 từ ≈ 1/3 công suất đợt mở rộng đã chạy
(đợt 5 ch3 +4.110); 100% tái dùng nguồn → rủi ro đánh số = 0; phạm vi là giãn/chèn câu
tại chỗ, không tái cấu trúc → 1 lượt verify soát được hết.

### WORKLIST 20 MỤC (vị trí theo đo thực tế ở trên; trích dẫn đều TÁI DÙNG số sẵn)

| # | Thuật ngữ | Vị trí chèn/giãn | Nội dung bổ sung | Trích | Ước từ |
|---|---|---|---|---|---|
| W1 | STAR-RAG | §3.2 cụm graph territory | 2 câu: kết hợp semantic + topological khi chấm answer candidates trong multi-hop; vá noisy multi-hop graph expansion (đúng chú giải [6]) | [6] | 70 |
| W2 | mmRAG | §3.3 câu evaluation debt | 2 câu: benchmark modular chấm retrieval riêng theo nguồn (text/bảng/KG — đúng chú giải [18]); vì sao end-to-end không quy được điểm cho weighting | [18] | 70 |
| W3 | Temporal weighting | §3.3 research directions | 3 câu: time-decay + recency score là gì; domain reliability là hàm thời gian (cyber/med research); hệ quả static weights già đi | [44, 12] | 100 |
| W4 | Active probing | §3.3 | 3 câu: agent chủ động thăm dò nguồn thay chờ query; điều chỉnh chiến lược theo kết quả dò; domain chất lượng nguồn không đồng | [68] | 100 |
| W5 | Self-improvement | §3.3 | 3 câu: thu feedback "nguồn nào dẫn tới câu trả lời đạt" làm dữ liệu; tinh chỉnh trọng số trong deployment; nối [80] InfraRSI ở góc khác §3.8 (tránh lặp) | [18, 80] | 90 |
| W6 | Standardised evaluation | §3.3 | 3 câu: benchmark chấm chính weighting (source prioritisation / computational efficiency / robustness theo loại truy vấn); mmRAG là tiền lệ; khoảng trống còn | [18] | 100 |
| W7 | Attention | §3.4 đoạn "imported from attention" | 4-5 câu: attention là gì (mỗi phần tử trưng ra, chấm độ liên quan động với phần tử khác, trọng số theo ngữ cảnh); cross-attention = 2 luồng biểu diễn trao đổi; gating đã có câu — nối vào | trích vùng hiện hành | 150 |
| W8 | Gloss đồng danh | §3.1/§3.2 lần đầu "lexical" | 1-2 câu: lexical = sparse (tài liệu = vector thưa trọng số thuật ngữ, BM25 điển hình) vs dense (vector nhúng liên tục) — mở khóa 6 thuật ngữ nhóm B | [57] hoặc [55] | 50 |
| W9 | Fusion weights gloss | §3.3 đầu | 1 câu: trọng số = hệ số tin tưởng mỗi stream trước khi gộp; cả mục sau đã sâu | giữ trích vùng | 40 |
| W10 | bi-encoder gloss | §3.6 lần đầu | 1 câu: mỗi tài liệu 1 vector duy nhất, so trước lưu sẵn — rẻ; sâu giữ nguyên §3.7 | [17] | 30 |
| W11 | cross-encoder gloss | §3.6 lần đầu | 1 câu: query + document vào cùng 1 transformer chấm từng cặp — đắt, chính xác | [17] | 30 |
| W12 | Hierarchical variant | §3.6 | 2 câu: liên kết thuật ngữ với ngữ cảnh rộng của query; hiểu quan hệ giữa thuật ngữ chứ không chỉ sự xuất hiện | trích vùng (map bài gốc) | 70 |
| W13 | Cross-document variant | §3.6 | 2 câu: thiết lập quan hệ giữa tài liệu truy xuất; cụm bổ sung nhau; ưu tiên tập trả lời thay cá nhân khớp | idem | 70 |
| W14 | MSMARCO | §3.6 lần đầu | 2 câu: benchmark QA quy mô lớn (truy vấn Bing, passage ranking); truy vấn tổng hợp nhân tạo → flatter rerankers (đúng caveat sẵn trong câu sau) | trích vùng | 70 |
| W15 | Natural Questions | §3.6 | 2 câu: truy vấn thật người dùng + Wikipedia annotation; authentic nhưng annotation bất đồng | trích vùng | 70 |
| W16 | CommunityKG-RAG | §3.7 | 2 câu: community = tầng thực thể liên quan + kết nối; vì sao rộng hơn quan hệ từng cặp; fact-checking | [5] | 70 |
| W17 | RankGPT/Zephyr/LLaMA | §3.8 đầu | 3-4 câu: 3 kiểu listwise — RankGPT (LLM tổng quát xếp qua permutation) vs RankZephyr/RankLLaMA (reranker nhỏ chuyên listwise, chi phí thấp hơn cấp); dừng ở mức nguồn hỗ trợ | [3, 78] | 130 |
| W18 | TagRAG | §3.6 cụm tag/tree | 2-3 câu: tag-guided hierarchy dẫn retrieval qua cấu trúc khái niệm (đối chiếu ch1 + chú giải [10] trước khi viết) | [10] | 80 |
| W19 | ToR-RAG | §3.6 | 2-3 câu: tree-of-retrieval — phân rã truy vấn phức thành cây truy xuất (đối chiếu chú giải [75] Appendix trước khi viết; bài gốc 0 lần → chỉ viết ở mức nguồn nói được) | [75] | 90 |
| W20 | schema-matching | §3.8 | 3 câu: xác lập tương ứng cấu trúc/bản thể giữa truy vấn và kho cấu trúc; vì sao neo listwise judgement vào cấu trúc kiểm chứng được | [79] | 100 |

**Tổng ước: +1.500 từ (band 1.300-1.800)** → body 8.133 → **≈ 9.600-9.900 từ**.
Thước sau bổ sung: ~52% toàn phần (18.544) / ~67% core (14.393) — vượt band ch1 vì đây
là bổ sung theo phản hồi độc giả, không đuổi mốc; nguyên tắc 1 (nội dung quyết định độ dài)
vẫn đứng.

### NGUYÊN TẮC RIÊNG CỦA ĐỢT NÀY (matters)

1. **Chỉ giải ở mức nguồn hỗ trợ** — đặc biệt ToR-RAG (bài gốc 0 lần) và ba hệ Rank*:
   viết đúng trong phạm vi chú giải Appendix + câu bài gốc; nếu nguồn không nói, giữ mức
   khái niệm, KHÔNG bịa chi tiết (nguyên tắc sách: không hư cấu số liệu/tên).
2. **Không nguồn mới** → không đụng References/Appendix/đánh số toàn sách [1]-[96].
3. **Chèn/giãn tại chỗ, giữ khung 9 mục 3.1-3.9** — không tái cấu trúc, không di chuyển
   câu hiện có (trừ chỗ giãn đúng câu đấy).
4. Văn bản tiếng Anh đúng giọng sách; 0 ký tự Việt/CJK.

### CÁCH TRIỂN KHAI (khuôn c3-r5, rủi ro thấp nhất)

1. `c3-r8-dump.mjs` — dump body + backup trước ghi (`c3-r8-body-backup.md`).
2. Soạn `c3-r8-draft.md` — giãn 20 mục worklist tại chỗ (chỉ đụng các vị trí W1-W20).
3. `c3-r8-finalize.mjs` — ghi DB **chỉ body:CH3**, guard idempotent + rollback
   (`c3-r8-restore.mjs`).
4. `c3-r8-verify.mjs` — **11 bước**: 10 bước khuôn c3-r5-verify + bước 11 mới
   "rerun c3-term-check nâng cấp: 16 thuật ngữ nhóm A mỗi cái ≥2 câu cơ chế tại chỗ;
   9 thuật ngữ nhóm B/C mỗi cái có gloss/mở khóa; không trích treo; không vượt [96]".
5. key-map ghi "ĐỢT 8 CH3 — bổ sung thuật ngữ theo phản hồi TB".
6. Commit "bổ sung thuật ngữ ch3 theo phản hồi TB" gộp tư liệu đợt 8 (6 script
   term-check + plan + draft + dump/finalize/verify) → push public + private backup.
7. KHÔNG xuất bản thử PDF/EPUB (giữ chỉ thị TB).
8. Báo cáo TB kết quả đợt 8.

### RỦI RO & GUARD

- Rủi ro chính: viết vượt mức nguồn (ToR-RAG, Rank*) → guard là bước verify 11 + đối chiếu
  chú giải Appendix trước khi soạn.
- Rủi ro đánh số: 0 (không nguồn mới) — verify vẫn chạy bước liên tục [1]-[96].
- Rủi ro lặp nội dung: self-improvement (§3.3 vs §3.8) và mmRAG (§3.3 vs §3.7) đều có 2
  chỗ → giãn 1 chỗ chính, chỗ còn giữ nguyên.

---

## 3. CHECKLIST THEO DÕI

- [x] Kiểm chứng 25 thuật ngữ (6 script, 12/12/2026) — 16 đúng name-drop + 9 thiếu mở khóa
- [x] Đợt 8 (xong 12/12) — giãn 20/20 mục worklist +1.174 từ (body 8.133 → 9.307, dưới band
      ước 1.300-1.800: dừng đúng mức nguồn hỗ trợ, không độn) · verify 11/11 · chỉ body:CH3,
      không đụng đánh số · commit + push · báo cáo

*Tư liệu kiểm chứng: c3-term-check.mjs / -b / -c / -d / -e / -f (scripts/tmp) — chạy
12/12/2026, số liệu trong file này đều lấy trực tiếp từ các lần chạy đó.*
