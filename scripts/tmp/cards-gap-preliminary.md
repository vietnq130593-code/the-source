# GAP SƠ BỘ 15 TIÊU CHÍ × HỆ — body 4 chương biên tập (quét marker ±700 ký tự)
Đo THÔ để lập kế hoạch — Phase 0 sẽ rà kỹ từng vị trí bằng tay (đọc bài gốc).
Ô: `+` có dấu vết tiêu chí quanh lần nhắc · `·` không thấy → ứng viên gap.
Lưu ý: marker đo TRÊN TOÀN đoạn quanh hệ — có thể dương tính giả (đoạn nói thứ khác);
đo âm tính giả hiếm hơn. Chỉ dùng định hướng.

## Chương #0 — The RAG Evolution Map (6491 từ)
| hệ | lần nhắc | mục đầu | 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| GraphRAG | 4 | 1.4 Retri | +|+|·|+|+|+|·|+|+|+|·|·|+|+|· |
| HippoRAG | 1 | 1.8 What | +|+|·|·|+|+|·|·|+|·|·|·|+|·|· |
| RAPTOR | 1 | 1.8 What | +|+|·|·|+|+|·|·|+|·|·|·|+|·|· |
| HyDE | 1 | 1.8 What | +|+|·|·|+|+|·|·|+|+|·|·|·|+|· |
| REALM | 2 | 1.2 The P | +|·|·|·|+|·|+|·|·|·|·|·|·|+|· |
| RETRO | 1 | 1.2 The P | ·|·|·|·|+|·|+|·|·|·|·|·|·|+|· |
| FiD | 2 | 1.2 The P | +|·|·|·|+|·|+|·|·|·|·|·|·|+|· |
| StructuGraphRAG | 1 | 1.4 Retri | ·|·|·|+|·|+|·|·|·|·|·|·|·|·|· |
| LazyGraphRAG | 1 | 1.5 From | ·|+|·|·|·|·|·|+|+|+|·|·|·|·|· |
| TruthfulRAG | 3 | 1.4 Retri | ·|+|·|+|+|·|·|+|+|+|·|·|·|·|· |
| MemOnce | 1 | 1.6 Choos | ·|+|·|·|·|·|·|+|+|+|·|·|·|·|· |
| Step-back prompting | 1 | 1.8 What | +|+|·|·|+|+|·|·|+|+|·|·|·|+|· |
| Query decomposition | 2 | 1.5 From | +|+|·|·|+|+|+|+|+|+|·|·|·|+|· |
| KG-based rewriting | 1 | 1.5 From | ·|·|·|·|·|·|+|+|+|+|·|·|·|·|· |
| CommunityKG-RAG | 1 | 1.3 The G | ·|·|+|·|·|·|·|·|·|+|·|·|+|·|· |
| BM25/hybrid | 1 | 1.2 The P | ·|·|·|·|+|+|·|·|·|·|·|·|+|·|· |
| STAR-RAG | 1 | 1.3 The G | ·|·|·|·|·|·|·|·|+|+|·|·|+|·|· |
| TagRAG | 2 | 1.4 Retri | ·|·|·|+|·|+|·|·|·|+|·|·|·|·|· |
| mKG-RAG | 1 | 1.5 From | ·|·|·|·|·|·|·|+|·|·|·|·|·|·|· |
| Think-on-Graph 2.0 | 1 | 1.4 Retri | ·|·|·|+|·|·|·|·|·|·|·|·|·|·|· |
| Contextual retrieval | 1 | 1.8 What | +|+|·|·|+|+|·|·|+|+|·|·|+|+|· |

## Chương #1 — Query Transformation (5535 từ)
| hệ | lần nhắc | mục đầu | 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HyDE | 3 | 2.2 Hypot | +|·|·|·|·|·|·|+|+|+|·|+|+|·|· |
| Step-back prompting | 12 | 2.5 Step- | +|·|·|·|·|+|+|+|+|+|+|·|+|·|· |
| Query decomposition | 23 | (intro) | +|·|·|·|·|·|+|+|+|+|+|·|+|+|+ |
| KG-based rewriting | 33 | (intro) | +|·|+|·|·|+|+|+|+|+|+|+|+|+|· |
| mmRAG | 1 | 2.6 Decom | +|·|·|·|·|·|·|·|·|+|·|·|·|+|+ |
| CommunityKG-RAG | 1 | 2.6 Decom | +|·|·|·|·|·|·|·|+|+|·|·|·|+|+ |
| HybridRAG | 1 | 2.6 Decom | +|·|·|·|·|·|+|+|+|·|+|·|·|·|· |
| CobbleAI | 1 | 2.6 Decom | ·|·|·|·|·|·|·|·|+|+|·|·|+|+|· |
| Weighted RRF | 1 | 2.9 The R | ·|·|·|·|·|+|·|·|+|·|·|·|·|·|· |

## Chương #2 — Fusion & Rerank (9307 từ)
| hệ | lần nhắc | mục đầu | 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Query decomposition | 2 | (intro) | ·|·|·|·|·|+|·|+|·|·|·|·|+|·|· |
| KG-based rewriting | 1 | (intro) | ·|·|·|·|·|+|·|+|·|·|·|·|+|·|· |
| mmRAG | 3 | 3.3 Weigh | ·|·|·|·|+|+|·|·|+|+|·|+|+|+|· |
| CommunityKG-RAG | 2 | 3.7 Fine- | ·|·|·|·|+|·|·|·|+|+|·|·|+|+|· |
| HybridRAG | 1 | 3.8 Listw | ·|·|·|·|·|+|·|·|+|+|·|·|+|+|· |
| RRF | 17 | 3.2 Recip | +|·|·|·|·|+|·|+|+|+|+|·|+|+|· |
| Weighted RRF | 2 | 3.2 Recip | ·|·|·|·|·|+|·|+|+|+|·|·|+|·|· |
| Cross-modal RRF | 10 | (intro) | +|·|·|·|·|+|·|+|+|+|+|·|+|+|+ |
| BM25/hybrid | 8 | 3.1 The F | +|·|·|·|·|+|·|+|+|+|+|·|+|+|· |
| ColBERT | 2 | 3.7 Fine- | ·|·|·|·|+|+|·|+|+|+|·|·|·|+|· |
| PLAID | 2 | 3.7 Fine- | ·|·|·|·|+|+|·|+|+|+|+|·|+|+|· |
| bi-encoder | 5 | 3.6 The R | ·|·|·|·|+|+|·|+|+|+|+|·|+|·|· |
| cross-encoder | 4 | 3.6 The R | +|·|·|+|+|+|+|+|+|+|+|·|+|+|· |
| RankGPT | 2 | 3.8 Listw | ·|·|·|·|+|+|+|·|·|·|·|·|·|+|· |
| RankZephyr | 2 | 3.8 Listw | ·|·|·|·|+|+|+|+|·|·|·|·|·|+|· |
| RankLLaMA | 2 | 3.8 Listw | ·|·|·|·|+|+|+|+|·|·|·|·|·|+|· |
| STAR-RAG | 1 | 3.2 Recip | ·|·|·|·|·|+|·|+|·|+|·|·|+|+|· |
| TagRAG | 2 | 3.6 The R | ·|·|·|·|·|+|·|·|+|·|·|·|·|+|· |
| ToR-RAG | 2 | 3.6 The R | ·|·|·|·|·|+|·|·|+|·|·|·|+|+|· |
| De-TarDis | 1 | 3.2 Recip | ·|·|·|·|·|+|·|·|·|+|+|·|+|+|· |
| Bandit-RAG | 2 | 3.2 Recip | ·|·|·|·|·|+|·|+|+|·|·|·|+|·|· |
| MiniMax-01 | 1 | 3.8 Listw | +|·|·|+|·|+|·|·|+|+|+|·|+|+|· |
| schema-matching | 1 | 3.8 Listw | ·|·|·|·|·|+|·|·|+|+|·|·|+|+|· |
| Contextual retrieval | 1 | 3.9 The R | ·|·|·|·|+|+|·|+|+|·|·|·|·|·|· |

## Chương #3 — Retrieval Units & Contextual Embeddings (10984 từ)
| hệ | lần nhắc | mục đầu | 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| GraphRAG | 2 | 4.2 The U | ·|·|·|·|+|+|·|+|+|+|·|·|+|+|· |
| RAPTOR | 1 | 4.9 The R | ·|·|·|·|+|+|·|+|+|+|·|·|·|·|· |
| Query decomposition | 1 | 4.2 The U | ·|·|·|·|+|+|·|·|+|·|·|·|+|+|· |
| KG-based rewriting | 2 | (intro) | ·|·|·|·|+|+|·|·|+|+|·|·|·|+|· |
| Cross-modal RRF | 1 | 4.8 Multi | ·|·|·|·|+|+|·|·|+|+|·|·|·|·|· |
| BM25/hybrid | 4 | 4.5 Conte | ·|·|+|·|+|+|·|·|+|·|+|·|·|+|· |
| cross-encoder | 1 | 4.5 Conte | ·|·|+|·|+|+|·|·|+|·|·|·|·|·|· |
| STAR-RAG | 1 | 4.9 The R | +|·|·|·|+|·|·|+|+|+|·|·|+|·|· |
| Think-on-Graph 2.0 | 1 | 4.9 The R | ·|·|·|·|·|·|·|+|+|+|·|·|·|·|· |
| Bandit-RAG | 1 | 4.5 Conte | ·|·|·|·|·|+|·|·|+|+|·|·|·|·|· |
| Late chunking | 8 | (intro) | +|·|·|·|+|+|·|+|+|+|+|·|+|+|· |
| Contextual retrieval | 6 | (intro) | +|·|·|·|+|+|·|+|+|+|·|·|+|+|· |
| LongRAG | 4 | 4.7 Long | +|·|·|·|+|+|+|+|+|+|+|+|+|·|· |
| MemoRAG | 4 | 4.7 Long | +|·|·|·|+|+|+|+|+|+|+|+|+|+|· |
| ColPali | 1 | 4.8 Multi | ·|·|·|·|+|+|·|·|+|+|·|·|+|·|· |
| ColQwen | 1 | 4.8 Multi | ·|·|·|·|+|+|·|·|+|+|·|·|+|·|· |
| Dense X/PROPS | 4 | 4.2 The U | ·|·|·|·|+|+|·|+|+|+|·|+|+|·|· |
| Document GraphRAG | 2 | 4.2 The U | ·|·|·|·|+|+|·|+|+|+|·|·|+|+|· |
| HiVe-Mem | 1 | 4.9 The R | ·|·|·|·|·|+|·|·|+|+|·|·|+|+|· |

## ĐỌC BẢNG (định hướng Phase 0)
- Tiêu chí dễ có sẵn: 5 (chunking), 6 (scoring), 10 (precision/recall), 14 (metrics) — sách đã nhiều con số/đo lường.
- Tiêu chí thiếu có hệ thống (trọng tâm bổ sung): 3 (2-pha offline/online — chỉ ~vài hệ nói rõ), 4 (execution trace theo query mẫu), 7 (prompt nguyên văn — gần như chưa có; ô 7 dương nhiều là dương tính giả do từ "prompting"), 8 (latency định lượng ngoài vài chỗ), 9 (cost token ngoài ch3 §4.3), 13 (failure modes dạng triệu chứng→gốc→vá).
- 1/2 (origin/lineage): có rải nhưng thường 1 mảnh — Phase 0 kiểm đủ cặp "paper + năm + bottleneck".
- 11/12/15: tùy hệ — sweet spot thường chỉ nói ngầm, golden dataset chỉ ở chương có bài eval.