#!/usr/bin/env python3
# ĐỢT 7H-2 CH2 — dựng draft body ch2 Fusion & Rerank: 5 chèn theo cards-worklist-ch2a.md
# (H1 KG-Anchored §3.2 · H2 Talk2Doc §3.3 · H3 TriRAG §3.3 · H4 SkinMind §3.4) +
# cards-worklist-ch2b.md (H1 InfraRSI §3.8) + cards-7sys-plan.md §3.1-3.3/§3.7.
# Nguyên tắc: KHÔNG kèm trích [n] mới — trích sẵn câu lân cận làm neo; câu chèn nối
# câu trước, trôi tới câu sau; không lặp ý câu sẵn (2-stream trustworthiness / 34% /
# verifiability / routing device / modality weighting / planner §3.8).
# Lưu ý riêng: origin KG-Anchored (đại học + chương trình lưới) đã ghi ở ch1 §2.5 đợt
# 7H-1 — KHÔNG lặp lại ở ch2 (nguyên tắc 1.2 cards-7sys-plan.md).
import re

SRC = '/home/z/my-project/the-source/scripts/tmp/cards-7h2-body-backup.md'
DST = '/home/z/my-project/the-source/scripts/tmp/cards-7h2-draft.md'

H1 = ("KG-Anchored RAG is that observation turned into a full architecture, and it measures, "
      "rather than asserts, why generic GraphRAG degrades there: semantic dilution — average "
      "pairwise cosine between document embeddings 0.8062 — and topological drift — 2,556 "
      "extracted nodes, 272 edges, 87.87% of nodes isolated, traversal with nothing to follow. "
      "Offline, once per corpus revision, skeleton refinement keeps the top-20% of nodes by "
      "degree and inverse document frequency (255 anchors on the power corpus), and semantic "
      "attachment computes the Knowledge Attachment Matrix — the product of a document-topic and "
      "a topic-skeleton matrix over BERTopic topics — so documents hang on the skeleton through "
      "soft topic membership rather than brittle direct edges. Online, cheaply per query, a "
      "grid-operation clause question is softmax-sharpened at temperature 0.5 to polarise its "
      "domain terms, mapped through the matrix onto candidates, and PageRank structural "
      "resonance reranks the local top-15: faithfulness 0.3835, context precision 0.4400 and "
      "NDCG@5 0.6480 on 8 documents and 122 units, against GraphRAG-Local's 0.1209 and "
      "0.1769 on the first two — remove the resonance and faithfulness collapses to 0.1074: "
      "the precision lives in the resonance, not the matrix. The stated boundaries: "
      "medium-scale validation, hand-designed skeleton statistics, multilingual transfer "
      "untested.")

H2 = ("Talk2Doc is the system behind that measurement, introduced by Asad Khan and colleagues "
      "at the International Conference on Intelligent Computing in Ningbo in 2025. Offline, it "
      "builds the weighted knowledge graph directly from patient questions: the intra-issue "
      "structure of each ticket — symptom report, clarification, resolution — is preserved, "
      "inter-issue relationships link tickets where the same underlying condition surfaces in "
      "different phrasings, and the edges carry graded relationship weights. Online, the "
      "subgraph around the symptom is retrieved and its assembled structural context handed "
      "to the LLM — and because the graded weights are a property of the representation, "
      "emphasis shifts per query with no separate routing model to train or consult. The "
      "evaluation scores both halves of the pipeline with the metrics native to each — NDCG, "
      "Recall at multiple cutoffs and MRR for retrieval; BLEU, METEOR and ROUGE for "
      "generation — improvement attributed to retrieval through structure, not generation "
      "fluency. The benefit class is symptom-related queries — administrative and billing "
      "questions do not necessarily share it; the source is silent on latency and "
      "construction cost, and answer quality is bounded by how well-formed the graph is.")

H3 = ("The triples doing that out-prioritising are retrieval units in their own right in "
      "TriRAG, Hongzhi Zhang and Omair Shafiq's design from the 2025 International Conference "
      "on Semantic Computing, with a journal extension that October: subject-predicate-object "
      "relations extracted offline and indexed like documents, a vector store over atomic "
      "facts — and because each triple asserts exactly one relation, the structured stream is "
      "less noisy than the flat one right from the unit layer.")

H4 = ("SkinMind is that application built and measured, presented by Jing Hao and colleagues "
      "in November 2026. Offline, it constructs SkinMind-KG, its multimodal knowledge graph, "
      "from 62 million tokens of dermatology guidelines and textbooks plus 423,000 images — a "
      "dermatologist-informed schema of over one million nodes and two million edges unifying "
      "text, relations and visual evidence, with conflicts recorded rather than averaged "
      "away. Online, retrieval is an iterative interaction rather than one pass: an "
      "orchestrator, driven by a policy model, probes the graph through eight hierarchical "
      "tools — identify relevant entities, inspect node-level information, traverse "
      "relations and paths, retrieve textual and visual evidence — a progressive-disclosure "
      "loop that adapts modality and granularity to the question and leaves a query-specific "
      "evidence subgraph as its trace. Across six dermatology visual question answering "
      "benchmarks the loop scores 8.70 points above direct answering with GPT-5.4-mini as "
      "policy model and 8.89 with Gemini-2.5-Flash — a gain attributable to evidence-seeking "
      "rather than a stronger generator, holding across both policy families. The "
      "boundaries are architectural: a substantial per-domain offline investment, and "
      "latency different in kind — an orchestration loop rather than a single retrieval pass, "
      "justified only where evidence is genuinely distributed and multimodal.")

H5 = ("InfraRSI, an agentic harness presented in November 2026 by an industry-academic team "
      "led by Yuchuan Tian, turns that frontier stance on the training infrastructure itself "
      "— the launch settings, kernels and communication schedules where a single edit can "
      "hit out-of-memory boundaries, compiler conflicts, measurement jitter or silent "
      "numerical drift. Its five stages are as much guardrail as capability: *init* locks the "
      "editable scope and fixes a task contract against reward hacking; *doctor* calibrates "
      "the cluster's noise baseline; *run* co-optimises launch knobs with code patches, "
      "re-verifies candidates and logs findings to a cross-hardware experience bank; "
      "*report* and *apply* audit and commit. The distinctive statistics price failure as an "
      "asset: censored models are fitted across all trials including the out-of-memory ones, "
      "so a configuration that died at a known memory level bounds the cost of everything it "
      "touched. Across four dense and mixture-of-experts workloads the harness reaches a "
      "2.75 times speedup and lifts mean Model FLOPs Utilisation from 17.4% to 30.0%, "
      "outperforming existing tuners and coding agents — economics that close only on "
      "production training fleets, where failed trials are affordable enough to bank.")

s = open(SRC, encoding='utf-8').read()

a1 = "the flat one cannot certify [41]. And the direction the sources themselves point down"
assert s.count(a1) == 1, f"anchor H1 sai số lần: {s.count(a1)}"
s = s.replace(a1, "the flat one cannot certify [41]. " + H1 + " And the direction the sources themselves point down", 1)

a2 = "not a stylistic preference [61]. Weighted fusion lets domain-specific triples"
assert s.count(a2) == 1, f"anchor H2 sai số lần: {s.count(a2)}"
s = s.replace(a2, "not a stylistic preference [61]. " + H2 + " Weighted fusion lets domain-specific triples", 1)

a3 = "the noisy one is flat [62, 63, 64, 44]. The mechanisms differ by domain"
assert s.count(a3) == 1, f"anchor H3 sai số lần: {s.count(a3)}"
s = s.replace(a3, "the noisy one is flat [62, 63, 64, 44]. " + H3 + " The mechanisms differ by domain", 1)

a4 = "is the application the harmony research is for [65].\n\n## 3.5"
assert s.count(a4) == 1, f"anchor H4 sai số lần: {s.count(a4)}"
s = s.replace(a4, "is the application the harmony research is for [65]. " + H4 + "\n\n## 3.5", 1)

a5 = "to a planner [49, 29]. Domain fine-tuning closes the gap"
assert s.count(a5) == 1, f"anchor H5 sai số lần: {s.count(a5)}"
s = s.replace(a5, "to a planner [49, 29]. " + H5 + " Domain fine-tuning closes the gap", 1)

open(DST, 'w', encoding='utf-8').write(s)

wc = lambda t: len(re.findall(r'\S+', t))
cites = lambda t: sum(len(c.replace('[','').replace(']','').replace(' ','').split(',')) for c in re.findall(r'\[\d+(?:,\s*\d+)*\]', t))
old = open(SRC, encoding='utf-8').read()
print(f"draft: {wc(old)} -> {wc(s)} từ (+{wc(s)-wc(old)})")
print(f"trích: {cites(old)} -> {cites(s)} (phải bằng nhau — không thêm [n])")
for name, ins in [("H1 KG-Anchored", H1), ("H2 Talk2Doc", H2), ("H3 TriRAG", H3), ("H4 SkinMind", H4), ("H1 InfraRSI(ch2b)", H5)]:
    print(f"{name}: {wc(ins)} từ | {s.count(ins.split()[0] + ' ' + ins.split()[1][:8]) and ''}", end='')
    print()
print("tên hệ trong draft:", {n: s.count(n) for n in ['KG-Anchored', 'Talk2Doc', 'TriRAG', 'SkinMind', 'SkinMind-KG', 'InfraRSI', 'PseudoAct', 'MemFolder']})
