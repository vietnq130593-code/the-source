# WORKLIST PHASE 6 — ch3 Long units & Multimodal (§4.7-§4.9 · body 10.984 từ)

**ĐÃ THỰC THI PHASE 6 13/12** (TB lệnh "Tiếp tục" — cards-r6-report.md): 5/5 mục W1-W5
chèn đúng anchor 1-lần · body 11.954 → 12.346 từ (+392, band 330-375) · trích +5 cụm tái
dùng [93][94][15][74][76] · verify 10/10 ĐẠT (cards-r6-verify.mjs — reconstruct
byte-identical + chống đè 7H-3 4/4 + Phase 5 probes 5/5). 2 quyết định nguồn chính: W2
viết đúng mức A6 memory-as-records (outline/re-read cục bộ BỎ — A6 không hỗ trợ) · W3 bỏ
"patch"/"maxsim" (A4 không có thuật ngữ), golden không nêu tên dataset. Chi tiết:
cards-r6-draft.md mục "BỎ VÌ NGUỒN" + cards-r6-report.md. Còn nguyên: phần "Không đụng"
(ToG 2.0/STAR-RAG/bandit §4.9 cross-ref — giữ), đợt 7H-3 2 mục đã thực thi trước đó.

Khuôn như Phase 1. Ô F đối chiếu cards-internal.md (ch3B). REVIEW 13/12/2026: 1 vá quan
trọng — W4 khai "§4.2/§4.9 (2 nhắc)" SAI: đo thực Document GraphRAG 2 nhắc ở §4.2 + §4.4
(§4.9 KHÔNG có) — đã sửa vị trí + hoá anchor. W1/W2/W3 hoá anchor 1x. Đặc thù: §4.7 đã rất
sâu (hierarchical 34/29/37, memory 58/52, đỉnh 50K/100K) — chỉ còn thiếu trace + 2-pha;
§4.8 ColPali/ColQwen mới 1 nhắc — card đáng hơn cả.

**W1 · LongRAG trace + 2-pha — §4.7, chèn sau cụm "…small chunks serve as indices into longer 'lecture' units…" (anchor 1x — câu dual-unit hierarchy; 4 nhắc LongRAG), đọc 2 câu kế cận**
- Tiêu chí: 3 TwoPhase · 4 Trace
- Nội dung: 3-4 câu: 2-pha — offline: index ĐA TẦNG theo độ dài (tài liệu nguyên/đoạn/
  tóm tắt — truy xuất chọn tầng theo độ phức query); online — trace: câu hỏi cần tổng
  hợp nguyên văn kiện → retrieval chọn tầng dài → tầng sinh đọc dài (có khi trọn 1 tài
  liệu — "long unit" đúng nghĩa) → câu trả lời; các con số hierarchy đã có — không lặp.
- Nguồn: ch3#A6 full (37 nhắc).
- Ước: ~90 từ.

**W2 · MemoRAG 2-pha + trace — §4.7, chèn sau cụm "…records kept as retrievable prompts rather than consolidated parameters…" (anchor 1x — câu memory-as-the-unit; 4 nhắc MemoRAG), đọc 2 câu kế cận**
- Tiêu chí: 3 TwoPhase · 4 Trace
- Nội dung: 3 câu: 2-pha — offline: đọc tài liệu dài 1 lần, dựng "bản ghi nhớ" nén
  (outline/tóm tắt cấu trúc) làm tấm chỉ dẫn; online — query khớp outline trước → rơi
  đúng chỗ tài liệu gốc cần re-read cục bộ (thay vì quét lại toàn văn); trace 2 câu gọn.
  Con số 58/52 đã có — không lặp.
- Nguồn: ch3#A6 full (29 nhắc).
- Ước: ~70 từ.

**W3 · ColPali/ColQwen 2-pha + trace + golden — §4.8, chèn sau cụm "page-as-evidence" hiện có (anchor 1x; 1 nhắc mỗi tên), đọc 2 câu kế cận**
- Tiêu chí: 3 TwoPhase · 4 Trace · 15 Golden
- Nội dung: (a) 3-4 câu 2-pha + trace: offline — trang PDF render thành ảnh → vision-
  language model đẻ token thị giác (patch) → mỗi patch 1 vector (KHÔNG OCR, KHÔNG parse
  bảng — bảng phức tản lạc theo dòng chữ biến mất, patch giữ nguyên hình bảng); online —
  query embed (cùng không gian) → late-interaction maxsim query-token × patch-token →
  trang trúng → trả NGUYÊN TRANG làm bằng chứng cho tầng sinh; (b) 1-2 câu golden: bộ
  test phải có tài liệu thị giác đậm đặc bảng/biểu đồ (dataset theo mức chú giải Appendix
  ch4 ghi — đối chiếu trước khi nêu tên; không có thì nói đúng mức "document-visual
  benchmarks" như nguồn).
- Nguồn: ch3#A4 full (9 nhắc, TITLE).
- Ước: ~120 từ.

**W4 · Document GraphRAG sweet spot — §4.2, chèn sau câu "…lifted complex technical queries 22% over standard document retrieval [74]…" (anchor 1x — nhắc thứ 2 ở §4.4, §4.9 KHÔNG có Document GraphRAG — review đã vá khai), đọc 2 câu kế cận**
- Tiêu chí: 12 Sweet
- Nội dung: 1 câu: LƯU Ý câu sẵn đã nói "manufacturing results + 22%" — câu chèn phải
  GIẢI THÍCH vì sao manufacturing là sweet spot (tài liệu vận hành liên kết vật lý-tổ
  chức bom/spec — nơi đồ thị nối tài liệu thay vì cắt nhỏ), KHÔNG lặp con số.
- Nguồn: chú giải [74].
- Ước: ~25 từ.

**W5 · HiVe-Mem lineage — §4.9, chèn sau câu "…And HiVe-Mem's interleave, horizontal expansion balanced against…", đọc 2 câu kế cận**
- Tiêu chí: 2 Lineage
- Nội dung: 1 câu: tầng memory-centric đúng nghĩa — mở rộng ngang (thêm nguồn nhớ) cân
  bằng compositions dọc (ghép bằng chứng) — cùng họ với LongRAG/MemoRAG nhưng việc tổ
  chức nhớ là trung tâm.
- Nguồn: chú giải [76].
- Ước: ~25 từ.

Không đụng: ToG 2.0/STAR-RAG/bandit §4.9 (cross-ref — card ch0 Phase 1 owns brief), §4.9
rest-of-map (giữ nguyên forward-ref chương 5+).

---

# ĐỢT 7H — 2 mục ch3 Long units & Multimodal (13/12 · theo cards-7sys-plan.md · TRƯỚC Phase 6)

✓ ĐÃ THỰC THI 7H-3 (13/12, cùng lượt ghi DB với 2 mục ch3a): H1 SkinMind tên §4.8 (34 từ)
+ H2 MemFolder card chính §4.9 (160 từ) — chi tiết trong cards-7h3-report.md mục 1.

Thực hiện trong phiên 7H-3 (cùng chương ch3). Câu chèn KHÔNG kèm trích [n] mới. Anchor đã
dò 1x trong body 13/12 — verify lại 1x khi thực thi.

**H1 · SkinMind tên 1 câu — §4.8, chèn sau câu "…imaging reports searched with their findings, case files navigated across text and visual evidence, textbook diagrams retrieved with their lessons, dermatology weighing lesion photographs against clinical description — is the argument that the page stays in the unit inventory [65, 36]." (anchor 1x "is the argument that the page stays in the unit inventory"; trước heading §4.9)**
- Tiêu chí: 5-mảnh (2 loại evidence qua MỘT multimodal graph — nối tên; card chính
  SkinMind ở ch2 §3.4 — KHÔNG lặp)
- Nội dung: 1 câu: SkinMind lấy hai loại chứng cứ đó qua đúng một multimodal graph duy
  nhất — probing loop của nó coi atlas ảnh và guideline text là graph evidence first-class,
  không tách pipeline text/vision riêng.
- Nguồn: bài gốc SkinMind nạp DB 13/12.
- Ước: ~25-35 từ.

**H2 · MemFolder card chính (12 ô F) — §4.9, chèn sau câu "…long-horizon memory takes folding by structure — memory organization adjusting dynamically to interaction patterns, keeping retrieval overhead from growing with interaction history, the answer to the agent-system trade-off where memory stores grow continuously and both storage costs and retrieval accuracy are at stake [77]." (anchor 1x "keeping retrieval overhead from growing with interaction history"; KHÔNG lặp ý câu sẵn)**
- Tiêu chí: 1 · 2 (memory-centric) · 3 (2 component 2 pha) · 4 Trace · 5 (folding = unit)
  · 9 (write-time/read-time) · 10 · 11 (2 trục record/context) · 12 · 13 · 14 · 15
  (6/7/8 N hợp lệ)
- Nội dung: (a) gọi tên + origin 1 câu: MemFolder (Xuyang Liu, Chenwen Lu, … Linfeng
  Zhang, Honggang Chen, 11/2026) hiện thực hóa đúng phép gấp đó — hai thành phần chia sẻ
  memory groups; (b) 2 pha: RecordFolder — định vị entity mention qua các record, chọn
  anchor đại diện + bổ sung, gom record tương hợp theo affinity + temporal chaining →
  ÍT retrieval unit hơn (giữ sự kiện thứ tự — thứ mà affinity thuần sẽ san phẳng);
  ContextFolder — nén mỗi group thành compact encoding + vòng verify: encoding chỉ được
  chấp nhận khi fact chính còn recover được — chống silent loss mà pruning phải chịu;
  (c) kinh tế pha 1 câu: toàn việc tốn kém dồn về write-time (gấp + nén + verify một lần
  mỗi record) — read-time hưởng: index gọn hơn + context ngắn hơn; hợp read-heavy
  long-term agent, không hợp write-once archive; (d) số 1 câu: giữ 99.0% hiệu năng trung
  bình của Mem0 với 50% record ít hơn — hơn baseline mạnh nhất 1.9pp — trên LoCoMo ·
  PersonaMem · LongMemEval + M3-Bench-web/robot (cả đa modal).
- Nguồn: bài gốc MemFolder nạp DB 13/12 (arXiv 2611.26427).
- Ước: ~120-140 từ.

Ghi chú chương sau: khi biên tập ch4 (Summary Trees & KG — nhóm Mem0/MemGPT/Zep), 1 câu
cross-ref MemFolder cạnh Mem0 (đối thoại trực tiếp bằng số 99%/50%) — KHÔNG card mới.

**TỔNG PHASE 6: 5 mục cũ, +330-375 từ. ĐỢT 7H Long units: 2 mục — ĐÃ THỰC THI 13/12, thực tế +194 từ (MemFolder card 160 + SkinMind 34).**
