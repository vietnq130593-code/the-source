# ĐỢT 4 — RÀ SOÁT BIÊN TẬP VIÊN TOÀN VĂN, CHƯƠNG 4 (11/12/2026)

Đối chiếu body 3.543→3.547 từ (9 mục 4.1-4.9, 87 trích dẫn, 42 nguồn) với 9 bài gốc
(core 21.434 từ / toàn bộ 26.933 từ). Tệp kèm: c4-r4-body.md (dump body trước vá),
c4-r4-articles.md (dump đủ 9 bài), c4-r4-number-raw.txt (rà con số),
c4-r4-dump.mjs / c4-r4-numcheck.mjs / c4-r4-patch.mjs / c4-plan-measure.mjs (script).

## 1. TỶ LỆ GIỮ NGUYÊN LIỆU (đo bằng 2 thước, script c4-plan-measure.mjs)

| Chương | body | core các bài | giữ (core) | toàn bộ từ liệu | giữ (toàn bộ) |
|---|---|---|---|---|---|
| Ch1 | 6.491 | 8.377 (5 bài) | 77,5% | 11.975 | **54,2%** |
| Ch2 | 5.535 | 8.845 (5 bài) | 62,6% | 11.853 | **46,7%** |
| Ch3 (sau đợt 5) | 8.133 | 14.393 (7 bài) | 56,5% | 18.544 | **43,9%** |
| Ch4 | 3.547 | 21.434 (9 bài) | 16,5% | 26.933 | **13,2%** |

CH4 mỏng nhất sách (13,2% so band 43,9-54,2%). Theo kế hoạch 7 đợt (c4-rounds-plan.md):
mục tiêu đợt 5+6 ≈ 44-46% × 26.933 ≈ 11.900-12.400 từ body → cần khôi phục ~+8.400 từ,
chia 2 đợt mở rộng: A (bài 1+8+6, ~+4.000) → B (bài 0+2+3+4+5+7, ~+4.400), cộng giãn
chiều sâu các khu nén. Nguyên tắc TB: nội dung đầy đủ chiều sâu là trọng tâm, mốc %
là tham chiếu kỹ thuật không phải mốc cứng.

## 2. WORKLIST KHÔI PHỤC (theo 9 bài, ưu tiên C/V/T)

"Vị trí" = mục body ghép; "trích dẫn" = số sách hiện hành ([83]-[96] khối ch4 + tái dùng);
ước từ = chừng. Phần giãn chiều sâu (không liệt kê từng dòng): nén toàn bộ các mục —
trung bình mục body ~390 từ đang gánh 5-9 khối nội dung gốc.

### ĐỢT 5 — CỤM A: phổ đơn vị & kinh tế đọc (bài 1 + bài 8 + bài 6)

**Bài 1 — Retrieval Units: Document vs KG (core 6.846 → §4.1, §4.2)**
| # | Nội dung bị cắt | Vị trí | Trích dẫn | Ước từ | ƯU |
|---|---|---|---|---|---|
| 1.1 | Câu hỏi phân cấp/bậc thang (class hierarchy, taxonomic): document giữ quan niệm nhiều tầng + ví dụ bệnh–triệu chứng–điều trị; KG mất sắc thái khái niệm bậc | §4.2 (đoạn hiệu năng theo loại truy vấn) | [84, 3] | 180 | C |
| 1.2 | Tính nhất quán theo domain: miền quan hệ phức tạp (y, luật, sản xuất kỹ thuật) document đồng đều qua các loại câu hỏi; miền chuẩn hóa gap nhỏ | §4.2 cuối (giãn) | [84, 74] | 120 | V |
| 1.3 | Đánh giá theo thước đo: document mạnh metric hiểu ngữ cảnh, KG mạnh chính xác sự kiện + trích xuất quan hệ → domain chọn ưu tiên thước | §4.9 hoặc §4.2 cuối | [84] | 130 | C |
| 1.4 | Tranh cãi còn mở: kết quả mâu thuẫn giữa nghiên cứu (setup/metric khác); tính khái quát giữa kiến trúc LLM; scalability trái chiều; chiều thời gian ít nghiên cứu; đạo đức (digestion ưu tiên quan hệ thường gặp → bỏ quan hệ hiếm; echo/over-reliance) | §4.2 cuối (khối tranh cãi mở rộng) | [84, 74, 3] | 260 | C |
| 1.5 | Khung lai MegaRAG / Document GraphRAG: graph dẫn đường document retrieval, giữ ngữ cảnh + cấu trúc | §4.2 cuối (đoạn hybrid) | [84, 74] | 170 | C |
| 1.6 | Hệ thích ứng theo truy vấn real-time: factoid→KG, multi-hop→document (giãn sâu clause routing đã có ở §4.3) | §4.2/§4.3 | [21] | 140 | C |
| 1.7 | Chi phí chuyên môn & bảo trì: KG cần chuyên gia graph/NLP, document off-the-shelf; document versioning vs graph re-digest khi update | §4.3 (giãn khối invoice) | [74, 3] | 130 | V |
| 1.9 | Hướng tương lai: đơn vị đa phương thức (text+ảnh+viz trong 1 unit); temporal-aware units; provenance/giải thích được; scalable hybrid (phân tán, cache, selective KG maintenance) | §4.9 (đoạn hướng đi) | [84, 15] | 150 | V |

**Bài 8 — Chunk vs Source-Level (core 3.095 → §4.2, §4.3)**
| # | Nội dung bị cắt | Vị trí | Trích dẫn | Ước từ | ƯU |
|---|---|---|---|---|---|
| 8.1 | **Con số 15-30%** (chunk thắng source+digest ở truy vấn suy luận phức tạp — đang VẮNG trong body) | §4.2 hoặc §4.3 | [39] | 120 | C |
| 8.2 | Phân loại digest: trích-rút (extractive) vs tóm-tắt-tạo (abstractive); mô hình chuyên dụng vs chính LLM; chất digest quyết định chất truy xuất | §4.3 (giãn đoạn digest) | [21] | 150 | C |
| 8.3 | 2 danh mục 4 dòng: câu hỏi chunk mạnh (đối chiếu chéo, tổng hợp đa điểm, chi tiết digest bỏ sót, phụ thuộc cấu trúc) vs source mạnh (xác minh sự kiện, hiểu tổng thể, chủ đề/kết luận, digest đủ dùng) | §4.3 (đoạn hiệu năng theo loại truy vấn) | [21, 39] | 200 | C |
| 8.4 | Sổ tính token làm được: 30K doc → 5-6 chunk × 5K = 25-30K token/truy vấn phức tạp vs 30K một lần → digest 2K tái dùng nhiều truy vấn; khả thi ở biên/edge, vùng API đắt | §4.3 (giãn khối kinh tế) | [21] | 120 | V |
| 8.5 | SparseRead khi nào thắng/thua: tài liệu có cấu trúc rõ → nhắm chuẩn; tài liệu rời rạc/cần toàn cảnh → đọc đầy đủ; kiến trúc lai: sparse trước, fallback comprehensive | §4.3 (giãn đoạn sparse) | [21, 39] | 160 | C |
| 8.6 | Chiến lược nhận biết truy vấn: thử digest trước, fallback chunk khi không đủ; hệ tự học chọn chiến lược theo dữ liệu lịch sử; nghiên cứu phân loại truy vấn | §4.3 cuối / §4.9 | [21, 39] | 170 | C |
| 8.7 | Kiến trúc bộ nhớ MemOnce cho xử lý dài-hạn giảm token (tái dùng nguồn sẵn trong sách) | §4.3 hoặc §4.7 | [23] | 80 | V |
| 8.8 | Ứng dụng domain: y (chẩn đoán đa hồ sơ → chunk; tra cứu phác đồ → digest), luật (phân tích án chéo → chunk; tra tiền lệ → digest) | §4.9 hoặc §4.3 cuối | [21] | 110 | V |

**Bài 6 — Proposition Dense X/PROPS (core 1.491 → §4.2 cuối)**
| # | Nội dung bị cắt | Vị trí | Trích dẫn | Ước từ | ƯU |
|---|---|---|---|---|---|
| 6.1 | Câu nested/overlapping chi tiết: 1 câu chứa nhiều proposition phụ thuộc; 1 proposition trải nhiều câu; tính ngữ cảnh quyết định đơn vị | §4.2 (giãn đoạn boundary) | [3, 37] | 120 | V |
| 6.2 | Tranh cãi: quá mịn cho nhiệm vụ cần ngữ dụng/diễn giải (narrative flow, cấu trúc lập luận); thiếu benchmark chuẩn proposition-level | §4.2 (đoạn honest cost mở rộng) | [3, 37] | 150 | C |
| 6.3 | Grounding/faithfulness: trả lời neo vào tri thức kiểm chứng được giảm ảo giác (TruthfulRAG giải xung đột sự kiện — nguồn sẵn trong sách, refs gốc bài 6) | §4.2 | [13, 3] | 110 | C |
| 6.4 | Tổ chức proposition có cấu trúc: phân cấp/liên kết theo quan hệ ngữ nghĩa → giữ ngữ cảnh xuyên proposition; trích xuất chuyên domain (y, luật) | §4.2 (giãn đoạn cơ chế) | [37, 15] | 100 | V |

Tổng cụm A ≈ +3.000 từ + giãn chiều sâu §4.1-4.3 (~+1.000) → đích đợt 5: body ≈ 7.500-7.900.

### ĐỢT 6 — CỤM B: ngữ cảnh hóa, đơn vị dài, segmentation, đa modal (bài 0+2+3+4+5+7)

**Bài 0 — Context-Augmented Embeddings (core 1.768 → §4.6)**
| # | Nội dung bị cắt | Vị trí | Trích dẫn | Ước từ | ƯU |
|---|---|---|---|---|---|
| 0.1 | Cơ chế kỹ thuật: không gian vectơ mở rộng thành bộ (v, d, t, v) — thành phần domain (duyệt KG), temporal (đặc trưng thời gian), venue (điểm uy tín) | §4.6 (giãn đoạn cơ chế) | [79, 90] | 170 | C |
| 0.2 | Phân tích chi phí theo trục: duyệt đồ thị domain, metadata thời gian, điểm uy tín nguồn; bù lại lần truy vấn xử lý ít tài liệu hơn | §4.6 (giãn đoạn bill) | [38, 92] | 90 | V |
| 0.3 | Ví dụ "cloud" 2005 vs 2025 (giãn ví dụ có sẵn dạng rút) | §4.6 | [91] | 60 | V |
| 0.4 | Hệ quả lệch: temporal marker có thể củng cố góc nhìn cũ/thiếu đại diện; ontology lệch truyền lệch vào mọi ranking | §4.6 (giãn caveat) | [79, 92] | 70 | V |
| 0.5 | Hướng triển khai theo domain: y → ontology lâm sàng; tài chính → temporal + venue; nghiên cứu lịch sử → temporal (mảnh hướng dẫn thực dụng) | §4.6 cuối | [89, 43, 91] | 130 | C |
| 0.6 | Augmentation thích ứng: điều chỉnh mức ngữ cảnh theo độ phức tạp truy vấn; tự sinh ontology/metadata bằng NLP | §4.6 cuối (hướng đi) | [79, 92] | 80 | V |

**Bài 2 — Late Chunking (core 1.188 → §4.4)**
| # | Nội dung bị cắt | Vị trí | Trích dẫn | Ước từ | ƯU |
|---|---|---|---|---|---|
| 2.1 | Cơ chế cài đặt: embed tài liệu bằng mô hình dài-ngữ-cảnh (jina-v3 class) → thuật toán ranh giới tìm ngắt ngữ nghĩa tự nhiên | §4.4 (giãn đoạn đầu) | [74] | 110 | V |
| 2.2 | Hướng tương lai: late chunking + tái nhúng chọn lọc phần cập nhật; biểu diễn đồ thị bổ trợ (DocGraphRAG); mô hình embed chuyên late chunking; thuật toán ranh giới kết hợp ngữ nghĩa+cấu trúc | §4.4 cuối | [74, 1] | 180 | C |
| 2.3 | Nút thắt truyền thống: tái nhúng toàn kho khi update, quy mô terabyte, tần suất gần thời-gian-thực | §4.4 (giãn) | [87] | 70 | V |

**Bài 3 — ColPali/ColQwen (core 1.696 → §4.8)**
| # | Nội dung bị cắt | Vị trí | Trích dẫn | Ước từ | ƯU |
|---|---|---|---|---|---|
| 3.1 | Cơ chế late-interaction chi tiết: giữ biểu diễn riêng visual/text tới truy vấn (chống ép gộp sớm); cross-modal attention so trực tiếp đặc trưng thị giác với truy vấn chữ | §4.8 (giãn đoạn cơ chế) | [15] | 110 | C |
| 3.2 | Lợi chi phí: tránh chi phí OCR; có giá khi xử lý khối lượng lớn/tài nguyên hạn chế | §4.8 | [15] | 60 | V |
| 3.3 | Chạy đường attention nhận biết bố cục (layout-aware) + tích hợp RAG qua KG (hướng đi) | §4.8 cuối | [15, 37] | 110 | V |

**Bài 4 — Contextual Retrieval (core 1.573 → §4.5)**
| # | Nội dung bị cắt | Vị trí | Trích dẫn | Ước từ | ƯU |
|---|---|---|---|---|---|
| 4.1 | Ví dụ context sinh ra ("tiếp nối mục 3.2, trình bày kết quả thực nghiệm…") + phương pháp đo 49-67% (benchmark 20 truy vấn trước/sau, thất bại = không truy được chunk liên quan nào) | §4.5 (giãn đoạn đầu) | [88] | 90 | V |
| 4.2 | Ví dụ cầu thuật ngữ: "housing schemes" ↔ "affordable housing programs" — BM25 bắt chính xác, contextual bắt khái niệm; lọc nhiễu đa tín hiệu | §4.5 (giãn đoạn hybrid) | [82] | 90 | V |
| 4.3 | Cân bằng trọng số BM25/contextual theo loại truy vấn (thuật ngữ đậm → BM25 cao; khái niệm → contextual cao); domain/hướng văn bản ảnh hưởng | §4.5 (giãn đoạn cost) | [82, 88] | 90 | V |
| 4.4 | Hướng đi: đa ngôn ngữ chuyên domain; tích hợp KG cho contextual; ứng dụng tuân thủ y tế (hợp quy quy trình) | §4.5 cuối | [82, 37] | 110 | V |

**Bài 5 — LongRAG/MemoRAG (core 1.948 → §4.7)**
| # | Nội dung bị cắt | Vị trí | Trích dẫn | Ước từ | ƯU |
|---|---|---|---|---|---|
| 5.1 | Cơ chế LongRAG giãn: chunk làm chỉ mục, lecture chứa quan hệ với khái niệm lân cận; chấm điểm động theo mục tiêu/hành động/bối cảnh ("cùng thông tin, lúc khác, lý do khác") | §4.7 (giãn đoạn 1) | [93, 24] | 90 | V |
| 5.2 | Cơ chế MemoRAG giãn: mất mát hợp nhất (consolidation losses) của bộ nhớ tham số; chỉ mục vectơ + metadata thời gian/ngữ cảnh (không gian truy xuất đa chiều) | §4.7 (giãn đoạn 2) | [94] | 90 | V |
| 5.3 | Meta-learning chi tiết: học độ dài lecture theo độ phức tạp nhiệm vụ, chính sách giữ lại theo tốc độ đổi môi trường | §4.7 (giãn câu cuối) | [24, 39] | 70 | V |

**Bài 7 — Segmentation (core 1.829 → §4.9)**
| # | Nội dung bị cắt | Vị trí | Trích dẫn | Ước từ | ƯU |
|---|---|---|---|---|---|
| 7.1 | Cơ chế 5 chiến lược giãn: fixed = chi phí đoán trước nhưng dễ hỏng ở ranh giới giữa-chunk; semantic = cụm tương đồng, tốn tính khi phân đoạn; recursive = cây đa độ phân giải; late = trì hoãn sau truy vấn, tốn bộ nhớ; contextual = thích ứng theo truy vấn | §4.9 (giãn bảng 5 chiến lược) | [83, 77, 76, 6, 32] | 150 | C |
| 7.2 | Hướng mới: MemFolder gấp bộ nhớ theo cấu trúc; HiVe-Mem đan xen mở rộng ngang/dọc cho tác tử đa phương thức; ToG-2 đảm bảo truy đủ sâu; FRAG cần đúng giữa linh hoạt-chính xác; key-phrase + KG cho CS (giữ cập nhật) | §4.9 (đoạn hướng đi) | [77, 76, 12, 37] | 140 | C |
| 7.3 | Bộ dữ liệu đo: tài liệu hỗn hợp 10-100K token; tỷ lệ truy vấn 40% factual đơn giản / 35% multi-hop / 25% phân tích phức tạp; thước accuracy/token/latency/độ nhất quán sự kiện | §4.9 (đoạn ledger) | [21] | 80 | V |

Tổng cụm B ≈ +2.300 từ + giãn chiều sâu §4.4-4.9 (~+2.000) → đích đợt 6: body ≈ 11.900-12.400.

## 3. RÀ CON SỐ (c4-r4-numcheck.mjs — 48 con số)

- **0 lỗi số học** (khác ch3: không có mâu thuẫn nội bộ nguồn nào phát hiện). Mọi số
  liệu đặc thù (18%, 15-20%, 22%, 25%, 30%, 15-30% trong nguồn, 3-5×, 40-60%, 30K→2K,
  70-80%, 2-3×, 50-60%/90%, 50-70%, 15-25%, 80%, 40%/60%, 49-67%, 50-100 token,
  30-50%, 34/29/37%, 58/52/70%, 41%, 50K/100K, 63%/89%, 38%, 2005/2025) đều khớp
  nguồn từng con một.
- **3 điểm diễn đạt đã vá DB** (c4-r4-patch.mjs, body 3.543 → 3.547 từ, 87 trích
  không đổi): §4.2 "reaches about 22%" → "reaches up to 22%"; "the gap reaches 30%" →
  "reaches up to 30%"; "by about 30% [85]" → "by up to 30% [85]" — nguồn ghi "up to"
  cả 3 chỗ, body đã rơi chữ.
- Attribution đã soi chuỗi bài-gốc→số-sách ở mọi điểm nghi: [88] cho 49-67% (bài 4
  tự trích RAPTOR [1], số đo nằm ở Dataset/Metrics 20 truy vấn — hợp lệ theo nguồn);
  [74] cho 40%/60% late chunking (bài 2 trích [1]=Document GraphRAG — khớp);
  [38]/[92] cho 30-50%/selectivity (bài 0 trích [6]=ICECET, [7]=decision-support — khớp).
- Ghi chú: ch4 KHÔNG có con số mâu thuẫn nội bộ như ch3 (2 lỗi số học) — không cần vá số học.

## 4. ỨNG VIÊN NGUỒN CHO ĐỢT 5/6 (đã kiểm References sách)

| ứng viên | số | ghi chú |
|---|---|---|
| bandit-rag | [81] | TÁI DÙNG (khối ch3). Hợp 1.6/8.6 (chọn đơn vị/chiến lược thích ứng theo truy vấn — non-stationary). Chỉ vào khi nội dung khôi phục thực sự chạm |
| truthfulrag | [13] | TÁI DÙNG, có trong refs gốc bài 6 (gợi ý khi khôi phục 6.3 grounding/faithfulness) |
| memonce | [23] | TÁI DỤNG, có trong refs gốc bài 8 (gợi ý khi khôi phục 8.7 bộ nhớ dài-hạn) |
| 8 nguồn đệm | — | KHÔNG vào (ngoài trọng tâm, đã liệt kê c4-key-map) trừ khi nội dung khôi phục chạm |

Nếu thêm nguồn MỚI (không dự kiến): đánh số [97]+, đồng bộ một lần (khuôn map-một-lần c3-r5-finalize.ts).

## 5. CHUYỂN TIẾP & HÀNH VĂN

- ch3→ch4 mở đầu §4.1 ("Chapter 3 closed with the merged stream…") khớp nội dung ch3 sau đợt 5 (fusion/rerank) ✓.
- ch4→ch5 cuối §4.9 nhắc RAPTOR + "summary trees and knowledge graphs" — khớp tiêu đề ch5 thực tế ("Summary Trees & Knowledge Graphs") ✓; khi đợt 5 giãn §4.2 sẽ gặp lại RAPTOR [88] — giữ mối liên kết chéo này.
- Sạch ký tự Việt/CJK, placeholder, render (đã kiểm trong verify đợt 5 ch3 — body ch4 không đổi cấu trúc sau vá).

**KẾT LUẬN ĐỢT 4:** input cho đợt 5/6 đã đủ — worklist 42 mục (cụm A 20: bài 1: 8 · bài 8: 8 · bài 6: 4; cụm B 22: bài 0: 6 · bài 2: 3 · bài 3: 3 · bài 4: 4 · bài 5: 3 · bài 7: 3) + giãn chiều sâu toàn mục; 3 vá diễn đạt đã ghi DB; không lỗi số học; không xung đột đánh số.
