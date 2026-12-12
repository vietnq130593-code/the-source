# NGUỒN HỖ TRỢ 15 TIÊU CHÍ × HỆ — quét 26 bài gốc 4 chương (cards-source-scan.mjs)
Phạm vi scan: bài TOÀN VĂN nếu tên hệ trong tiêu đề hoặc ≥3 lần nhắc; ngược lại ±800 ký tự quanh lần nhắc.
Ô: `+` marker tiêu chí có trong nguyên liệu quanh hệ · evidence = trích dẫn 60 ký tự đầu khớp.
Chỉ ĐỊNH HƯỚNG cho worklist — câu cụ thể phải re-đọc kỹ bài gốc khi triển khai Phase.
Bài gốc: ch0 5 bài (cards-ch0-articles.txt) · ch1 5 (cards-ch1-articles.txt) · ch2 7 (c3-bodies.txt) · ch3 9 (c4-bodies.txt).

### GraphRAG
- bài nhắc: ch0#A1(4) · ch0#A5(2) · ch1#A3(2) · ch2#A4(1) · ch3#A2(3) · ch3#A3(1)
- scope: ch0#A1(full:4) · ch0#A5(win:2) · ch1#A3(win:2) · ch2#A4(win:1) · ch3#A2(full:3) · ch3#A3(win:1)
- hỗ trợ: ++++++·++++++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "introduced" | 2 Lineage: "Evolution" | 3 TwoPhase: "preprocess" | 4 Trace: "trace" | 5 Chunk/Index: "chunk" | 6 Scoring: "similarity" | 8 Latency: "second" | 9 Cost: "resource" | 10 P/R/Faith: "hallucination" | 11 Scaling: "scal" | 12 SweetSpot: "outperform" | 13 Failure: "limitation" | 14 Metrics: "metric" | 15 Golden: "Dataset"

### HippoRAG: KHÔNG nhắc trong 26 bài gốc (đối chiếu lại refs/appendix khi cần)

### RAPTOR: KHÔNG nhắc trong 26 bài gốc (đối chiếu lại refs/appendix khi cần)

### HyDE
- bài nhắc: ch1#A1(4) · ch1#A5(3)
- scope: ch1#A1(full:4) · ch1#A5(full:3)
- hỗ trợ: ++·+·+·++++++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "introduced" | 2 Lineage: "agentic" | 4 Trace: "First, " | 6 Scoring: "rank" | 8 Latency: "Second" | 9 Cost: "infrastructure" | 10 P/R/Faith: "precision" | 11 Scaling: "scal" | 12 SweetSpot: "Outperform" | 13 Failure: "break" | 14 Metrics: "Evaluat" | 15 Golden: "Dataset"

### REALM
- bài nhắc: ch0#A2(4) · ch3#A2(1)
- scope: ch0#A2(full:4) · ch3#A2(win:1)
- hỗ trợ: ++··++·+++··+++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "2020" | 2 Lineage: "Superseded" | 5 Chunk/Index: "passage" | 6 Scoring: "similarity" | 8 Latency: "inference time" | 9 Cost: "efficien" | 10 P/R/Faith: "accuracy" | 13 Failure: "limitation" | 14 Metrics: "metric" | 15 Golden: "Dataset"

### RETRO
- bài nhắc: ch0#A2(2)
- scope: ch0#A2(win:2)
- hỗ trợ: +···+····+··++·  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "introduced" | 5 Chunk/Index: "passage" | 10 P/R/Faith: "accuracy" | 13 Failure: "Degrad" | 14 Metrics: "metric"

### FiD
- bài nhắc: ch0#A2(5)
- scope: ch0#A2(full:5)
- hỗ trợ: ++··++·+++··+++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "2020" | 2 Lineage: "Superseded" | 5 Chunk/Index: "passage" | 6 Scoring: "similarity" | 8 Latency: "inference time" | 9 Cost: "efficien" | 10 P/R/Faith: "accuracy" | 13 Failure: "limitation" | 14 Metrics: "metric" | 15 Golden: "Dataset"

### StructuGraphRAG
- bài nhắc: ch0#A1(4) · ch1#A3(2)
- scope: ch0#A1(full:4) · ch1#A3(win:2)
- hỗ trợ: ++·+++·+++·++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "introduced" | 2 Lineage: "Evolution" | 4 Trace: "trace" | 5 Chunk/Index: "chunk" | 6 Scoring: "similarity" | 8 Latency: "second" | 9 Cost: "resource" | 10 P/R/Faith: "hallucination" | 12 SweetSpot: "outperform" | 13 Failure: "limitation" | 14 Metrics: "metric" | 15 Golden: "Dataset"

### LazyGraphRAG
- bài nhắc: ch0#A5(1)
- scope: ch0#A5(win:1)
- hỗ trợ: ···············  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 

### TruthfulRAG
- bài nhắc: ch0#A1(4) · ch0#A2(2) · ch0#A3(3) · ch0#A5(5) · ch1#A3(4)
- scope: ch0#A1(full:4) · ch0#A2(win:2) · ch0#A3(full:3) · ch0#A5(full:5) · ch1#A3(full:4)
- hỗ trợ: ++++++·++++++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "introduced" | 2 Lineage: "Evolution" | 3 TwoPhase: "ingestion" | 4 Trace: "trace" | 5 Chunk/Index: "chunk" | 6 Scoring: "similarity" | 8 Latency: "second" | 9 Cost: "resource" | 10 P/R/Faith: "hallucination" | 11 Scaling: "scal" | 12 SweetSpot: "use case" | 13 Failure: "limitation" | 14 Metrics: "metric" | 15 Golden: "Dataset"

### MemOnce
- bài nhắc: ch0#A4(3) · ch3#A9(1)
- scope: ch0#A4(full:3) · ch3#A9(win:1)
- hỗ trợ: ++·++··++++++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "arXiv" | 2 Lineage: "Agentic" | 4 Trace: "trace" | 5 Chunk/Index: "chunk" | 8 Latency: "latency" | 9 Cost: "token" | 10 P/R/Faith: "accuracy" | 11 Scaling: "Scal" | 12 SweetSpot: "use case" | 13 Failure: "limitation" | 14 Metrics: "metric" | 15 Golden: "Dataset"

### Step-back
- bài nhắc: ch1#A4(25,TITLE)
- scope: ch1#A4(full:25,title)
- hỗ trợ: ++···+·++++·+++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "2025" | 2 Lineage: "Agentic" | 6 Scoring: "loss" | 8 Latency: "overhead" | 9 Cost: "cost" | 10 P/R/Faith: "Accuracy" | 11 Scaling: "scal" | 13 Failure: "limitation" | 14 Metrics: "metric" | 15 Golden: "Dataset"

### Decomposition
- bài nhắc: ch1#A5(54,TITLE)
- scope: ch1#A5(full:54,title)
- hỗ trợ: ++·+·+·++++++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "2020" | 2 Lineage: "Modular RAG" | 4 Trace: "Consider a question" | 6 Scoring: "Score" | 8 Latency: "latency" | 9 Cost: "efficien" | 10 P/R/Faith: "precision" | 11 Scaling: "scal" | 12 SweetSpot: "Outperform" | 13 Failure: "break" | 14 Metrics: "Benchmark" | 15 Golden: "Dataset"

### KG-rewriting
- bài nhắc: ch0#A5(1) · ch1#A3(61,TITLE) · ch1#A5(1)
- scope: ch0#A5(win:1) · ch1#A3(full:61,title) · ch1#A5(win:1)
- hỗ trợ: +·++·+·+++·++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "2008" | 3 TwoPhase: "ingestion" | 4 Trace: "Consider a query" | 6 Scoring: "similarity" | 8 Latency: "latency" | 9 Cost: "cost" | 10 P/R/Faith: "accuracy" | 12 SweetSpot: "most effective" | 13 Failure: "limitation" | 14 Metrics: "metric" | 15 Golden: "dataset"

### mmRAG
- bài nhắc: ch0#A5(5) · ch1#A5(3) · ch2#A2(2)
- scope: ch0#A5(full:5) · ch1#A5(full:3) · ch2#A2(win:2)
- hỗ trợ: ++·+++·++++++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "paper" | 2 Lineage: "evolution" | 4 Trace: "Consider a question" | 5 Chunk/Index: "Leiden" | 6 Scoring: "Score" | 8 Latency: "latency" | 9 Cost: "cost" | 10 P/R/Faith: "accuracy" | 11 Scaling: "Large-scale" | 12 SweetSpot: "use case" | 13 Failure: "fail" | 14 Metrics: "evaluat" | 15 Golden: "Dataset"

### CommunityKG-RAG
- bài nhắc: ch0#A2(4) · ch0#A3(1) · ch1#A4(2) · ch1#A5(2) · ch2#A6(1)
- scope: ch0#A2(full:4) · ch0#A3(win:1) · ch1#A4(win:2) · ch1#A5(win:2) · ch2#A6(win:1)
- hỗ trợ: ++··++·++++·+++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "2020" | 2 Lineage: "Superseded" | 5 Chunk/Index: "passage" | 6 Scoring: "similarity" | 8 Latency: "inference time" | 9 Cost: "efficien" | 10 P/R/Faith: "accuracy" | 11 Scaling: "bottleneck" | 13 Failure: "limitation" | 14 Metrics: "metric" | 15 Golden: "Dataset"

### HybridRAG
- bài nhắc: ch1#A5(2) · ch2#A7(1)
- scope: ch1#A5(win:2) · ch2#A7(win:1)
- hỗ trợ: +····+·++++··+·  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "2020" | 6 Scoring: "rank" | 8 Latency: "latency" | 9 Cost: "cost" | 10 P/R/Faith: "accuracy" | 11 Scaling: "scal" | 14 Metrics: "Benchmark"

### CobbleAI
- bài nhắc: ch0#A4(2) · ch1#A5(2) · ch2#A6(1)
- scope: ch0#A4(win:2) · ch1#A5(win:2) · ch2#A6(win:1)
- hỗ trợ: +++·+···+++·++·  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "arXiv" | 2 Lineage: "Agentic" | 3 TwoPhase: "query time" | 5 Chunk/Index: "late interaction" | 9 Cost: "budget" | 10 P/R/Faith: "grounded" | 11 Scaling: "Scal" | 13 Failure: "limitation" | 14 Metrics: "Benchmark"

### RRF
- bài nhắc: ch2#A1(49,TITLE) · ch2#A2(30,TITLE) · ch2#A3(24) · ch2#A4(1) · ch2#A5(9)
- scope: ch2#A1(full:49,title) · ch2#A2(full:30,title) · ch2#A3(full:24) · ch2#A4(win:1) · ch2#A5(full:9)
- hỗ trợ: ++++·+·++++++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "presented" | 2 Lineage: "evolution" | 3 TwoPhase: "Preprocess" | 4 Trace: "then " | 6 Scoring: "Reciprocal" | 8 Latency: "overhead" | 9 Cost: "efficien" | 10 P/R/Faith: "accuracy" | 11 Scaling: "scal" | 12 SweetSpot: "outperform" | 13 Failure: "fail" | 14 Metrics: "metric" | 15 Golden: "dataset"

### WeightedRRF
- bài nhắc: ch2#A1(1) · ch2#A2(13,TITLE)
- scope: ch2#A1(win:1) · ch2#A2(full:13,title)
- hỗ trợ: ++·+·+·+++·+++·  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "presented" | 2 Lineage: "evolution" | 4 Trace: "trace" | 6 Scoring: "reciprocal" | 8 Latency: "overhead" | 9 Cost: "resource" | 10 P/R/Faith: "accuracy" | 12 SweetSpot: "outperform" | 13 Failure: "limitation" | 14 Metrics: "evaluat"

### CrossModalRRF
- bài nhắc: ch1#A4(3) · ch1#A5(1) · ch2#A3(39,TITLE) · ch3#A4(4)
- scope: ch1#A4(full:3) · ch1#A5(win:1) · ch2#A3(full:39,title) · ch3#A4(full:4)
- hỗ trợ: ++·+++·++++++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "2025" | 2 Lineage: "Agentic" | 4 Trace: "then " | 5 Chunk/Index: "late interaction" | 6 Scoring: "loss" | 8 Latency: "overhead" | 9 Cost: "cost" | 10 P/R/Faith: "Accuracy" | 11 Scaling: "scal" | 12 SweetSpot: "outperform" | 13 Failure: "limitation" | 14 Metrics: "metric" | 15 Golden: "Dataset"

### HybridSearch
- bài nhắc: ch0#A2(1) · ch2#A1(24) · ch2#A4(2) · ch2#A5(34,TITLE) · ch2#A6(1) · ch2#A7(2) · ch3#A2(1) · ch3#A5(5) · ch3#A9(2)
- scope: ch0#A2(win:1) · ch2#A1(full:24) · ch2#A4(win:2) · ch2#A5(full:34,title) · ch2#A6(win:1) · ch2#A7(win:2) · ch3#A2(win:1) · ch3#A5(full:5) · ch3#A9(win:2)
- hỗ trợ: ++++++·++++++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "2022" | 2 Lineage: "Pre-Modern" | 3 TwoPhase: "Preprocess" | 4 Trace: "then " | 5 Chunk/Index: "passage" | 6 Scoring: "similarity" | 8 Latency: "overhead" | 9 Cost: "efficien" | 10 P/R/Faith: "accuracy" | 11 Scaling: "scal" | 12 SweetSpot: "outperform" | 13 Failure: "limitation" | 14 Metrics: "metric" | 15 Golden: "evaluate entire result set"

### ColBERT
- bài nhắc: ch2#A4(1) · ch2#A6(20,TITLE) · ch3#A4(10)
- scope: ch2#A4(win:1) · ch2#A6(full:20,title) · ch3#A4(full:10)
- hỗ trợ: ++++++·++++++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "paper" | 2 Lineage: "evolution" | 3 TwoPhase: "query time" | 4 Trace: "then " | 5 Chunk/Index: "Late Interaction" | 6 Scoring: "rank" | 8 Latency: "overhead" | 9 Cost: "cost" | 10 P/R/Faith: "accuracy" | 11 Scaling: "bottleneck" | 12 SweetSpot: "outperform" | 13 Failure: "fail" | 14 Metrics: "MRR" | 15 Golden: "MSMARCO"

### PLAID
- bài nhắc: ch2#A6(12,TITLE)
- scope: ch2#A6(full:12,title)
- hỗ trợ: ·+++++·+++++++·  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 2 Lineage: "evolution" | 3 TwoPhase: "query time" | 4 Trace: "then " | 5 Chunk/Index: "Late Interaction" | 6 Scoring: "similarity" | 8 Latency: "inference time" | 9 Cost: "token" | 10 P/R/Faith: "precision" | 11 Scaling: "scal" | 12 SweetSpot: "outperform" | 13 Failure: "limitation" | 14 Metrics: "evaluat"

### bi-encoder
- bài nhắc: ch2#A6(10)
- scope: ch2#A6(full:10)
- hỗ trợ: ·+++++·+++++++·  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 2 Lineage: "evolution" | 3 TwoPhase: "query time" | 4 Trace: "then " | 5 Chunk/Index: "Late Interaction" | 6 Scoring: "similarity" | 8 Latency: "inference time" | 9 Cost: "token" | 10 P/R/Faith: "precision" | 11 Scaling: "scal" | 12 SweetSpot: "outperform" | 13 Failure: "limitation" | 14 Metrics: "evaluat"

### cross-encoder
- bài nhắc: ch2#A4(2) · ch2#A7(10) · ch3#A5(1)
- scope: ch2#A4(win:2) · ch2#A7(full:10) · ch3#A5(win:1)
- hỗ trợ: ++·+++·++++++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "introduced" | 2 Lineage: "evolution" | 4 Trace: "then " | 5 Chunk/Index: "chunk" | 6 Scoring: "rank" | 8 Latency: "overhead" | 9 Cost: "cost" | 10 P/R/Faith: "accuracy" | 11 Scaling: "bottleneck" | 12 SweetSpot: "Outperform" | 13 Failure: "fail" | 14 Metrics: "MRR" | 15 Golden: "MSMARCO"

### RankGPT
- bài nhắc: ch2#A7(3)
- scope: ch2#A7(full:3)
- hỗ trợ: ++·+·+·++++++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "introduced" | 2 Lineage: "evolution" | 4 Trace: "then " | 6 Scoring: "rank" | 8 Latency: "overhead" | 9 Cost: "compute" | 10 P/R/Faith: "accuracy" | 11 Scaling: "scal" | 12 SweetSpot: "Outperform" | 13 Failure: "limitation" | 14 Metrics: "evaluat" | 15 Golden: "evaluate entire result set"

### RankZephyr
- bài nhắc: ch2#A7(2)
- scope: ch2#A7(win:2)
- hỗ trợ: +··+·+·++++++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "introduced" | 4 Trace: "then " | 6 Scoring: "rank" | 8 Latency: "latency" | 9 Cost: "compute" | 10 P/R/Faith: "accuracy" | 11 Scaling: "scal" | 12 SweetSpot: "outperform" | 13 Failure: "limitation" | 14 Metrics: "evaluat" | 15 Golden: "evaluate entire result set"

### RankLLaMA
- bài nhắc: ch2#A7(2)
- scope: ch2#A7(win:2)
- hỗ trợ: +··+·+·++++++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "introduced" | 4 Trace: "then " | 6 Scoring: "rank" | 8 Latency: "latency" | 9 Cost: "compute" | 10 P/R/Faith: "accuracy" | 11 Scaling: "scal" | 12 SweetSpot: "outperform" | 13 Failure: "limitation" | 14 Metrics: "evaluat" | 15 Golden: "evaluate entire result set"

### STAR-RAG
- bài nhắc: ch0#A2(4) · ch0#A3(3) · ch3#A8(1)
- scope: ch0#A2(full:4) · ch0#A3(full:3) · ch3#A8(win:1)
- hỗ trợ: ++·+++·++++++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "2020" | 2 Lineage: "Superseded" | 4 Trace: "trace" | 5 Chunk/Index: "passage" | 6 Scoring: "similarity" | 8 Latency: "inference time" | 9 Cost: "efficien" | 10 P/R/Faith: "accuracy" | 11 Scaling: "scal" | 12 SweetSpot: "use case" | 13 Failure: "limitation" | 14 Metrics: "metric" | 15 Golden: "Dataset"

### TagRAG
- bài nhắc: ch0#A1(5) · ch1#A3(2) · ch2#A4(1)
- scope: ch0#A1(full:5) · ch1#A3(win:2) · ch2#A4(win:1)
- hỗ trợ: ++·+++·+++··+++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "introduced" | 2 Lineage: "Evolution" | 4 Trace: "trace" | 5 Chunk/Index: "chunk" | 6 Scoring: "similarity" | 8 Latency: "second" | 9 Cost: "resource" | 10 P/R/Faith: "hallucination" | 13 Failure: "limitation" | 14 Metrics: "metric" | 15 Golden: "Dataset"

### ToR-RAG: KHÔNG nhắc trong 26 bài gốc (đối chiếu lại refs/appendix khi cần)

### mKG-RAG
- bài nhắc: ch0#A2(2) · ch0#A3(3) · ch0#A5(5) · ch1#A3(2) · ch1#A4(2)
- scope: ch0#A2(win:2) · ch0#A3(full:3) · ch0#A5(full:5) · ch1#A3(win:2) · ch1#A4(win:2)
- hỗ trợ: ++·+++·++++++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "2026" | 2 Lineage: "Pre-Modern" | 4 Trace: "trace" | 5 Chunk/Index: "Leiden" | 6 Scoring: "weight" | 8 Latency: "overhead" | 9 Cost: "efficien" | 10 P/R/Faith: "hallucination" | 11 Scaling: "scal" | 12 SweetSpot: "use case" | 13 Failure: "limitation" | 14 Metrics: "evaluat" | 15 Golden: "Dataset"

### Think-on-Graph
- bài nhắc: ch0#A1(4) · ch0#A4(2) · ch3#A8(1)
- scope: ch0#A1(full:4) · ch0#A4(win:2) · ch3#A8(win:1)
- hỗ trợ: ++·+++·++++·+++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "introduced" | 2 Lineage: "Evolution" | 4 Trace: "trace" | 5 Chunk/Index: "chunk" | 6 Scoring: "similarity" | 8 Latency: "second" | 9 Cost: "resource" | 10 P/R/Faith: "hallucination" | 11 Scaling: "Scal" | 13 Failure: "limitation" | 14 Metrics: "metric" | 15 Golden: "Dataset"

### De-TarDis: KHÔNG nhắc trong 26 bài gốc (đối chiếu lại refs/appendix khi cần)

### BanditRAG: KHÔNG nhắc trong 26 bài gốc (đối chiếu lại refs/appendix khi cần)

### MiniMax
- bài nhắc: ch2#A7(4)
- scope: ch2#A7(full:4)
- hỗ trợ: ++·+·+·++++++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "introduced" | 2 Lineage: "evolution" | 4 Trace: "then " | 6 Scoring: "rank" | 8 Latency: "overhead" | 9 Cost: "compute" | 10 P/R/Faith: "accuracy" | 11 Scaling: "scal" | 12 SweetSpot: "Outperform" | 13 Failure: "limitation" | 14 Metrics: "evaluat" | 15 Golden: "evaluate entire result set"

### schema-matching: KHÔNG nhắc trong 26 bài gốc (đối chiếu lại refs/appendix khi cần)

### LateChunking
- bài nhắc: ch3#A3(27,TITLE) · ch3#A8(4)
- scope: ch3#A3(full:27,title) · ch3#A8(full:4)
- hỗ trợ: +··+++·++++·++·  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "paper" | 4 Trace: "then " | 5 Chunk/Index: "Chunk" | 6 Scoring: "loss" | 8 Latency: "overhead" | 9 Cost: "Efficien" | 10 P/R/Faith: "precision" | 11 Scaling: "bottleneck" | 13 Failure: "break" | 14 Metrics: "Evaluat"

### ContextualRetr
- bài nhắc: ch2#A4(1) · ch3#A1(26,TITLE) · ch3#A5(23) · ch3#A8(7)
- scope: ch2#A4(win:1) · ch3#A1(full:26,title) · ch3#A5(full:23) · ch3#A8(full:7)
- hỗ trợ: +·+·++·+++++++·  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "2005" | 3 TwoPhase: "query time" | 5 Chunk/Index: "passage" | 6 Scoring: "rank" | 8 Latency: "overhead" | 9 Cost: "compute" | 10 P/R/Faith: "accuracy" | 11 Scaling: "grows" | 12 SweetSpot: "use case" | 13 Failure: "limitation" | 14 Metrics: "evaluat"

### LongRAG
- bài nhắc: ch2#A7(1) · ch3#A6(37,TITLE)
- scope: ch2#A7(win:1) · ch3#A6(full:37,title)
- hỗ trợ: ·+·+++·+++++++·  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 2 Lineage: "evolution" | 4 Trace: "then " | 5 Chunk/Index: "Chunk" | 6 Scoring: "rank" | 8 Latency: "overhead" | 9 Cost: "token" | 10 P/R/Faith: "accuracy" | 11 Scaling: "scal" | 12 SweetSpot: "Outperform" | 13 Failure: "break" | 14 Metrics: "evaluat"

### MemoRAG
- bài nhắc: ch3#A6(29,TITLE)
- scope: ch3#A6(full:29,title)
- hỗ trợ: ·+·+++·+++++++·  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 2 Lineage: "evolution" | 4 Trace: "then " | 5 Chunk/Index: "Chunk" | 6 Scoring: "loss" | 8 Latency: "overhead" | 9 Cost: "token" | 10 P/R/Faith: "accuracy" | 11 Scaling: "scal" | 12 SweetSpot: "Outperform" | 13 Failure: "break" | 14 Metrics: "evaluat"

### ColPali
- bài nhắc: ch3#A4(9,TITLE)
- scope: ch3#A4(full:9,title)
- hỗ trợ: ++··++·++++++·+  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "paper" | 2 Lineage: "evolution" | 5 Chunk/Index: "late interaction" | 6 Scoring: "loss" | 8 Latency: "overhead" | 9 Cost: "efficien" | 10 P/R/Faith: "accuracy" | 11 Scaling: "grows" | 12 SweetSpot: "Outperform" | 13 Failure: "Limitation" | 15 Golden: "dataset"

### ColQwen
- bài nhắc: ch3#A4(9,TITLE)
- scope: ch3#A4(full:9,title)
- hỗ trợ: ++··++·++++++·+  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "paper" | 2 Lineage: "evolution" | 5 Chunk/Index: "late interaction" | 6 Scoring: "loss" | 8 Latency: "overhead" | 9 Cost: "efficien" | 10 P/R/Faith: "accuracy" | 11 Scaling: "grows" | 12 SweetSpot: "Outperform" | 13 Failure: "Limitation" | 15 Golden: "dataset"

### DenseX-PROPS
- bài nhắc: ch3#A7(23,TITLE)
- scope: ch3#A7(full:23,title)
- hỗ trợ: +···++·++++++++  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "presented" | 5 Chunk/Index: "Proposition" | 6 Scoring: "probability" | 8 Latency: "overhead" | 9 Cost: "efficien" | 10 P/R/Faith: "grounded" | 11 Scaling: "grows" | 12 SweetSpot: "Outperform" | 13 Failure: "break" | 14 Metrics: "Evaluat" | 15 Golden: "dataset"

### DocumentGraphRAG
- bài nhắc: ch2#A4(1) · ch3#A2(3) · ch3#A3(1)
- scope: ch2#A4(win:1) · ch3#A2(full:3) · ch3#A3(win:1)
- hỗ trợ: ++++++·+++++++·  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 1 Origin: "presented" | 2 Lineage: "evolution" | 3 TwoPhase: "preprocess" | 4 Trace: "trace" | 5 Chunk/Index: "Retrieval Unit" | 6 Scoring: "rank" | 8 Latency: "overhead" | 9 Cost: "cost" | 10 P/R/Faith: "hallucination" | 11 Scaling: "scal" | 12 SweetSpot: "use case" | 13 Failure: "limitation" | 14 Metrics: "metric"

### HiVe-Mem
- bài nhắc: ch3#A8(1)
- scope: ch3#A8(win:1)
- hỗ trợ: ·······++·+·+··  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)
- evidence: 8 Latency: "overhead" | 9 Cost: "resource" | 11 Scaling: "grows" | 13 Failure: "limitation"
