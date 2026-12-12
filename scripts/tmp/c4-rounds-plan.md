# CHƯƠNG 4 — ĐÁNH GIÁ LẠI + KẾ HOẠCH CHIA ĐỢT TRIỂN KHAI ĐẦY ĐỦ 9 BÀI

Ngày 11/12/2026 · Chương "Retrieval Units & Contextual Embeddings" (chapterId
`cfbc638f-4c75-4655-ac7c-aaf5c4bce555`) · Yêu cầu TB: đánh giá lại ch4 — nếu triển khai
đầy đủ nội dung 9 bài của chương thì nên chia thành bao nhiêu đợt để tất cả nội dung
đủ cả **số lượng lẫn chiều sâu**. Toàn bộ con số dưới đây là số đo thực tế từ DB
(script `scripts/tmp/c4-plan-measure.mjs`, chạy ngày 11/12/2026).

---

## 1. KẾT LUẬN — 7 ĐỢT TỔNG, CÒN 4 ĐỢT PHẢI LÀM

| đợt | tên | trạng thái |
|---|---|---|
| 1 | Biên tập hợp nhất 9 bài → body 9 mục 4.1–4.9 | **ĐÃ XONG** (lần triển khai 11/12, body 3.543 từ, 87 trích, 42 nguồn) |
| 2 | Chốt đánh số References + Appendix | **ĐÃ XONG** (15 nguồn mới, nay [83]–[96] sau đợt 5 ch3 dồn số) |
| 3 | Kiểm chứng xuất bản + lưu kho | **ĐÃ XONG** (PDF/EPUB đạt, commit `4b48d3e`) |
| 4 | Rà soát biên tập viên toàn văn (đối chiếu 9 bài, worklist, rà con số) | CÒN |
| 5 | Mở rộng A — phổ đơn vị truy xuất & kinh tế đọc (3 bài lớn nhất) | CÒN |
| 6 | Mở rộng B — ngữ cảnh hóa, đơn vị dài, segmentation, đa modal + ứng viên nguồn | CÒN |
| 7 | Chốt chương (verify tổng thể, commit, push 3 repo) | CÒN |

Ba đợt đầu đã xong nhưng **độ giữ nguyên liệu mới đạt 13,2%** — thấp nhất sách — nên phần
mở rộng là trọng tâm còn lại. Lý do tách phần mở rộng thành **2 đợt (5+6)** thay vì 1:
xem mục 3.

---

## 2. SỐ LIỆU THỰC ĐO (căn cứ chia đợt)

### 2.1 So sánh 4 chương đã biên tập

| chương | body (từ) | bài | core (từ) | toàn bộ (từ) | giữ nguyên liệu (toàn bộ) | (core) |
|---|---|---|---|---|---|---|
| Ch1 The RAG Evolution Map | 6.491 | 5 | 8.377 | 11.975 | **54,2%** | 77,5% |
| Ch2 Query Transformation | 5.535 | 5 | 8.845 | 11.853 | **46,7%** | 62,6% |
| Ch3 Fusion & Rerank (sau đợt 5) | 8.133 | 7 | 14.393 | 18.544 | **43,9%** | 56,5% |
| **Ch4 Retrieval Units (hiện tại)** | **3.543** | **9** | **21.434** | **26.933** | **13,2%** | **16,5%** |

Band 3 chương trước: **43,9–54,2%** thước toàn bộ (56,5–77,5% thước core). Ch4 thấp
hơn band gần 3,3 lần — đây là căn cứ định lượng chính của việc "đánh giá lại".

### 2.2 Chín bài gốc ch4 → mục body hiện tại

| # | bài gốc (tên rút) | core | toàn bộ | mục body hiện |
|---|---|---|---|---|
| 1 | Retrieval Units in RAG Systems: Document-Level vs. KG-Based | **6.846** | 7.473 | §4.1, §4.2 |
| 2 | Chunk-Based vs. Source-Level Retrieval (long-document) | **3.095** | 3.554 | §4.2, §4.3 |
| 3 | LongRAG & MemoRAG vs Short Chunking | 1.948 | 2.937 | §4.7 |
| 4 | Context-Augmented Embeddings (domain/temporal) | 1.768 | 2.277 | §4.6 |
| 5 | ColPali & ColQwen vs OCR pipelines | 1.696 | 2.412 | §4.8 |
| 6 | Optimal Document Segmentation Strategies | 1.829 | 2.393 | §4.2/§4.4 |
| 7 | Contextual Retrieval (49–67% failure cut) | 1.573 | 2.170 | §4.5 |
| 8 | Proposition-Level: Dense X & PROPS | 1.491 | 2.065 | §4.2 |
| 9 | Late Chunking (embed first, cut later) | 1.188 | 1.652 | §4.4 |
| | **TỔNG 9 bài** | **21.434** | **26.933** | body 3.543 từ / 9 mục |

Trung bình mỗi mục body hiện ~394 từ — trong khi mỗi bài gốc có 5–9 khối nội dung
đặc thù (mechanism / cost / domain / controversy / future) đang bị nén còn 1–2 câu.

### 2.3 Khối lượng phải khôi phục để vào band

- Mốc 44% thước toàn bộ: body ≈ **11.851** từ → cần **+8.308**
- Mốc 46% thước toàn bộ: body ≈ **12.389** từ → cần **+8.846**
- So với công suất 1 đợt mở rộng đã chứng minh: đợt 5 ch3 khôi phục **+4.110** từ
  (27 mục worklist + giãn 5 khu, kèm 1 lần rollback do map đánh số sai).

---

## 3. VÌ SAO 7 ĐỢT — 3 LUẬN ĐIỂM

1. **Định lượng:** cần +8.300–8.850 từ = **2,02–2,15×** khối lượng 1 đợt mở rộng đã
   chạy thực tế. Nhồi vào 1 đợt → khối verify/đánh số 1 lần quá lớn (ch3 vừa gặp 1
   sự cố rollback ở 1 nửa khối lượng đó). Tách 2 → mỗi đợt ≈ +4.000–4.700 từ, đúng
   công suất đã kiểm chứng.
2. **Cấu trúc chất liệu tách 2 cụm tự nhiên:** cụm A = 3 bài lớn nhất (bài 1+2+8 ở
   bảng 2.2, core 11.432 = **53%** chất liệu) cùng chủ đề phổ đơn vị & kinh tế đọc;
   cụm B = 6 bài còn lại (core 10.002) về ngữ cảnh hóa / đơn vị dài / segmentation /
   đa modal. Hai cụm gần độc lập → 2 đợt mở rộng không đè chất liệu lên nhau.
3. **Giữ nguyên khuôn nhà 6 đợt cho mọi phần không mở rộng:** rà biên tập viên (đợt 4)
   và chốt chương (đợt 7) đúng khuôn ch2/ch3; chỉ phần mở rộng nhân đôi. Không phát
   minh quy trình mới → rủi ro quy trình tối thiểu.

**Phương án đã cân nhắc và loại:**
- *6 đợt (1 đợt mở rộng +8.300):* rủi ro chất lượng + sự cố đánh số như trên; khó
  soát được toàn bộ trong 1 lượt kiểm chứng.
- *8 đợt (3 đợt mở rộng ~+2.800 mỗi đợt):* mỗi đợt quá nhỏ, chi phí kiểm chứng
  trung gian + commit tăng không tương xứng; cụm chất liệu cũng không tách được 3.

---

## 4. CHI TIẾT 4 ĐỢT CÒN LẠI

### ĐỢT 4 — Rà soát biên tập viên toàn văn (làm trước, tạo đầu vào cho 5+6)

- **Phạm vi:** đọc body 3.543 từ đối chiếu từng bài gốc trong 9 bài (21.434 từ core);
  lập **worklist khôi phục theo bài** (khuôn `c3-r4-restore-candidates.md` — ch3 ra 27
  mục cho 7 bài; ch4 9 bài nhiều chất liệu hơn, dự kiến **~40–55 mục**, ưu tiên
  C/V/T: content đặc thù / con số / table).
- **Rà con số:** đếm mọi con số trong body đối chiếu bài gốc (khuôn
  `c3-r4-numcheck.mjs`; ch3 ra 48 con số, phát hiện 2 lỗi số học kế thừa từ nguồn +
  1 diễn đạt). Có lỗi → vá DB kèm guard (khuôn `c3-r4-patch.mjs`).
- **Soát hành văn + chuyển tiếp** ch3→ch4 (đã đổi từ "81–95" sang "83–96" cần soi lại
  chỗ nhắc số) và ch4→ch5 "Summary Trees & Knowledge Graphs".
- **Ghi nhận baseline:** tỷ lệ 13,2%/16,5% (đo hôm nay) + danh sách ứng viên nguồn
  còn lại: `bandit-rag` [81] (tái dùng, miễn đánh số mới) + 8 mục đệm ngoài trọng
  tâm đã liệt kê trong `c4-key-map.md` (chỉ vào nếu nội dung khôi phục thực sự chạm).
- **Sản phẩm:** `c4-r4-restore-candidates.md` (worklist) + tư liệu đo/kết luận;
  body có thể sửa nhỏ (con số, diễn đạt) — không mở rộng.

### ĐỢT 5 — Mở rộng A: phổ đơn vị truy xuất & kinh tế đọc

- **Khôi phục 3 bài lớn nhất** (core 11.432 — 53% chất liệu):
  - *Retrieval Units: Document vs KG* (6.846) → giãn §4.1, §4.2: hiệu năng theo
    loại truy vấn, cơ chế đằng sau chênh lệch, phân tích chi phí, đặc thù domain,
    tranh cãi & giới hạn, hướng hybrid tương lai.
  - *Chunk vs Source-Level* (3.095) → giãn §4.3 (và bù §4.2): digest, hiệu năng
    theo loại truy vấn, kinh tế token, kiến trúc sparse-reading, hướng hybrid thích ứng.
  - *Proposition Dense X/PROPS* (1.491) → giãn §4.2: đa-hop/y khoa, thách thức định
    nghĩa proposition, cơ chế đằng sau.
- **Cách làm:** giữ khung 9 mục 4.1–4.9, giãn chiều sâu trong khung (khuôn ch3 đợt 5:
  khôi phục theo worklist + giãn chiều sâu các khu nén); trích dẫn tái dùng 42 nguồn
  hiện có, không thêm nguồn mới → **không đụng đánh số** (rủi ro thấp nhất).
- **Đích:** body ≈ **7.900–8.300** từ (29–31% toàn bộ). Tư liệu: bản thảo giãn +
  script ghi DB guard idempotent (khuôn `c3-r5-finalize.ts`) + verify (khuôn
  `c3-r5-verify.mjs`, phần ch4).

### ĐỢT 6 — Mở rộng B: ngữ cảnh hóa, đơn vị dài, segmentation, đa modal

- **Khôi phục 6 bài còn lại** (core 10.002):
  - *Contextual Retrieval 49–67%* (1.573) → §4.5 · *Context-Augmented Embeddings*
    (1.768) → §4.6 · *Late Chunking* (1.188) → §4.4 · *LongRAG/MemoRAG* (1.948) →
    §4.7 · *Optimal Document Segmentation* (1.829) → thêm khối ### "bản đồ segmentation"
    trong §4.2 hoặc §4.4 · *ColPali/ColQwen* (1.696) → §4.8.
- **Ứng viên nguồn:** đánh giá `bandit-rag` [81] (tái dùng — hợp §4.2 chọn đơn vị
  thích ứng nếu nội dung khôi phục chạm) + rà 8 mục đệm trong key-map — **chỉ vào
  nguồn thực sự trong phạm vi**, không nhồi cho đủ số (nguyên tắc TB: nội dung
  quyết định, không padding).
- **Nếu thêm nguồn mới:** đánh số tiếp **[97]** trở đi (chưa chương nào vượt [96]
  → không xung đột), đồng bộ References + Appendix + body trong MỘT lần ghi (khuôn
  map một lần của `c3-r5-finalize.ts` — bài học rollback ch3).
- **Đích:** body ≈ **11.900–12.400** từ = **44–46%** thước toàn bộ (~56–58% core,
  ngang ch3 sau đợt 5). Appendix ch4 cập nhật chú giải nếu có nguồn mới.

### ĐỢT 7 — Chốt chương

- Verify tổng thể 8 bước (khuôn `c3-r5-verify.mjs` mở rộng cho ch4): đánh số liên
  tục toàn sách không trùng thiếu, không trích treo mọi chương, mọi chú giải khớp
  mục, render marked sạch, không ký tự Việt/CJK, 9 mục 4.1–4.9 liền mạch.
- Đo lại tỷ lệ giữ nguyên liệu (đích 44–46%, hoặc giải thích lệch theo nguyên tắc
  "nội dung quyết định độ dài").
- Xuất bản thử PDF/EPUB qua route export — **mặc định bỏ** nếu TB giữ chỉ thị như
  đợt 6 ch3 (kiểm cấu trúc qua DB là đủ); có yêu cầu thì chạy.
- Commit "rà soát chương 4" (gộp tư liệu đợt 4–7) → push public chính + mirror +
  backup private → xác minh GitHub API → báo cáo ch4 hoàn tất 7/7 đợt.

---

## 5. NGUYÊN TẮC CHỐT (theo chỉ thị TB khi phê duyệt ch3)

1. **Không chẩn độ dài theo chương khác** — mốc 44–46% là **tham chiếu kỹ thuật**
   (band 3 chương trước), không phải mốc cứng; độ dài cuối do nội dung quyết định.
2. **Chiều sâu khai thác + nội dung là trọng tâm**: tiêu chí "đủ" của mỗi đợt mở
   rộng = các khối đặc thù của bài gốc (cơ chế / chi phí / domain / tranh cãi /
   hướng tương lai) được triển khai thật, không chỉ điểm danh 1 câu; mọi con số đặc
   thù có mặt và đã đối chiếu nguồn.
3. **Không nhồi nguồn ngoài phạm vi** để tăng số trích; nguồn mới chỉ vào khi nội
   dung khôi phục thực sự cần.
4. **Mỗi đợt độc lập, tư liệu + key-map ghi chú đợt + ngày**; script ghi DB đều có
   guard idempotent + đường rollback (khuôn ch3).

---

## 6. CHECKLIST THEO DÕI

- [x] Đợt 4 (xong 11/12) — worklist 42 mục phủ 9/9 bài (cụm A 20 · cụm B 22) · rà 48 con số: 0 lỗi số học + 3 vá diễn đạt ghi DB · baseline 13,2%
- [x] Đợt 5 (xong 12/12) — body 7.289 (lệch -611 so cột 7.900: cụm A hết chất liệu không lặp; budget chuyển đợt 6) · verify 10/10 · key-map ghi đợt 5
- [x] Đợt 6 (xong 12/12) — body 10.984 = 40,8% toàn bộ / 51,2% core (lệch ~-1.100 so đích hiệu chỉnh 12.100-12.500: cụm B hết chất liệu — độ phủ 55,4% core ≈ mức ch3 56,5%; ch4 gánh 9 bài/26.933 nên tỷ lệ toàn chương thấp hơn band) · KHÔNG nguồn mới, chỉ tái dùng bandit-rag [81] · verify 10/10
- [x] Đợt 7 (xong 12/12) — verify tổng thể cuối ĐẠT 10/10 (không trích treo MỌI chương, 96/96 chú giải khớp, render sạch, chuyển tiếp ch3→ch4→ch5 khớp) · tỷ lệ cuối 40,8%/51,2% (lệch mốc 44-46% — hết chất liệu 42/42 mục, giải trình theo nguyên tắc nội dung quyết định) · KHÔNG xuất bản thử PDF/EPUB theo chỉ thị TB · commit "rà soát chương 4" gộp tư liệu đợt 4-7 · push public + private ·
      báo cáo ch4 7/7 đợt

*Sau ch4: ch5 "Summary Trees & Knowledge Graphs" và 4 chương còn lại theo cùng khuôn
6 đợt chuẩn (chỉ tách mở rộng khi chất liệu yêu cầu — như ch4 lần này).*
