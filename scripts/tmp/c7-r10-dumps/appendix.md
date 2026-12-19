## Chapter 1 — The RAG Evolution Map

This chapter synthesised five research threads into one continuous narrative of how retrieval-augmented generation outgrew its earliest pipeline form. This appendix preserves the research foundation beneath that narrative: an annotated guide to the chapter's sources, keyed to the numbered entries in the References section of this book, followed by the datasets, metrics, and implementation parameters that the underlying studies used.

### Annotated sources

**[1] A Survey of Knowledge Graph Enhanced Retrieval-Augmented Generation.** The survey that anchors the chapter's opening. It establishes the foundational problem of RAG — the static nature of LLM knowledge and hallucination in high-stakes applications — and provides a thorough analysis of the evolution from basic text retrieval to sophisticated knowledge-graph integration, identifying the field's key challenges and opportunities.

**[2] Graph RAG: Enhancing Retrieval-Augmented Generation with Knowledge Graphs.** A journal-length examination of how knowledge graphs enhance retrieval-augmented generation, with practical implementations and performance metrics across application domains — evidence that graph structure was a measurable improvement rather than a niche refinement.

**[3] Simple Is Effective: The Roles of Graphs and Large Language Models in Knowledge-Graph-Based Retrieval-Augmented Generation.** The chapter's counterpoint on complexity: it demonstrates the complementary roles of graphs and large language models in knowledge-graph-based RAG, showing that even simple graph structures can significantly improve retrieval effectiveness when properly integrated with LLM capabilities.

**[4] StructuGraphRAG: Structured Document-Informed Knowledge Graphs for Retrieval-Augmented Generation.** Constructs structured document-informed knowledge graphs for more effective retrieval-augmented generation, aimed at complex reasoning tasks that require both structured and unstructured knowledge.

**[5] CommunityKG-RAG: Leveraging Community Structures in Knowledge Graphs for Advanced Retrieval-Augmented Generation in Fact-Checking.** A zero-shot framework that overcomes early RAG's habit of ignoring entity relationships by integrating community structures from knowledge graphs — producing context-rich fact-checking that identifies and verifies claims across multiple sources.

**[6] STAR-RAG: Structure-Aware Graph Retrieval for Retrieval-Augmented Generation on Knowledge Graphs.** Addresses the noisy multi-hop retrieval of early KG-RAG systems with a structure-aware framework that coordinates semantic and topological information for candidate scoring. It identifies weakly relevant relations in multi-hop graph expansions; the reported evaluation measures a 28% improvement in answer accuracy while reducing computational overhead by 22%.

**[7] From vectors to knowledge graphs: A comprehensive analysis of modern retrieval-augmented generation architectures.** The comprehensive review of the field's architectural evolution from vector-based systems to knowledge-graph implementations, with detailed analysis of how structural choices affect system performance across domains — the map on which this book's early chapters are drawn.

**[8] Knowledge graph-based retrieval-augmented generation on enterprise knowledge graphs.** The reality check on transfer: early KG-RAG methods evaluated on open-domain knowledge graphs fail in dense enterprise settings because search expansion goes uncontrolled, and the study argues for industrial-specific adaptations.

**[9] SimGRAG: Leveraging Similar Subgraphs for Knowledge Graphs Driven Retrieval-Augmented Generation.** Improves retrieval precision by considering structural similarity — matching similar subgraphs rather than individual entities.

**[10] TagRAG: Tag-guided Hierarchical Knowledge Graph Retrieval-Augmented Generation.** A tag-guided hierarchical system that addresses the fragment-level retrieval limits of traditional approaches through hierarchical knowledge organisation.

**[11] Stepwise Contrastive Reasoning for Retrieval-Augmented Generation over Knowledge Graphs.** Presents a multi-stage reasoning process that iteratively refines understanding through contrastive analysis, improving the depth and completeness of retrieved information — while critiquing early KG-RAG's reliance on costly fine-tuning and offering a lightweight stepwise framework for navigating deep graph structures in multi-hop reasoning.

**[12] Think-on-Graph 2.0: Deep and Faithful Large Language Model Reasoning with Knowledge-guided Retrieval Augmented Generation.** Ensures both depth and faithfulness in LLM reasoning through structured guidance along knowledge-graph relationships, addressing limitations in the depth and completeness of retrieved information for complex reasoning tasks.

**[13] TruthfulRAG: Resolving Factual-level Conflicts in Retrieval-Augmented Generation with Knowledge Graphs.** Identifies a critical limitation of early RAG — the inability to resolve conflicts between retrieved external knowledge and an LLM's internal parametric knowledge — and resolves them with knowledge-graph-based verification. The reported evaluation measures a 34% reduction in hallucinations while maintaining response relevance.

**[14] TRIO: Task Refinement with Individual Optimization for Retrieval-Augmented Generation.** Addresses inadequate retrieval performance across diverse tasks through task refinement with individual optimization — task-specific strategy selection rather than one pipeline for every query.

**[15] mKG-RAG: Leveraging Multimodal Knowledge Graphs in Retrieval-Augmented Generation for Knowledge-intensive VQA.** Extends the chapter's argument to multimodal territory: it overcomes the reliance of early RAG-VQA on unstructured documents by integrating multimodal knowledge graphs that preserve structural relations, demonstrating significant improvements in answer accuracy on knowledge-intensive visual question answering.

**[16] Agentic Artificial Intelligence (AI): Architectures, Taxonomies, and Evaluation of Large Language Model Agents.** The taxonomy of agentic AI systems behind the chapter's closing thread, with detailed analysis of how control mechanisms interact with the intervention points of complex RAG architectures.

**[17] Domain-Specific Retrieval-Augmented Generation Using Vector Stores, Knowledge Graphs, and Tensor Factorization.** Tackles domain-specific hallucination by combining an ontology, vector stores, and tensor factorization. The comparative study provides empirical evidence that intervention-point selection correlates strongly with domain requirements, with the reported evaluation measuring a 25% retrieval-accuracy improvement in specialised domains over single-modality approaches.

**[18] mmRAG: A Modular Benchmark for Retrieval-Augmented Generation over Text, Tables, and Knowledge Graphs.** The benchmark that evaluates RAG systems across knowledge modalities and intervention points, providing standardised metrics for comparing architectural approaches.

**[19] Exploring Large Language Model-Based Intelligent Agents: Definitions, Methods, and Prospects.** A systematic review of intelligent-agent architectures, with particular attention to how intervention points in the pipeline affect system behaviour and performance.

**[20] Incentivizing Self-Learning in Large Language Models via Reinforcement Learning.** Explores problem-solving in unfamiliar domains that requires tightly coupled knowledge acquisition and reasoning — beyond simple factual retrieval.

**[21] Read Less, Solve More: Token-Efficient Sparse Reading of External Content for AI Agents.** Introduces SparseRead, which reduces token consumption by reading only the necessary evidence — making retrieval more cost-effective for certain applications.

**[22] CobbleAI: course-grounded adaptive learning with local LLM inference, retrieval-augmented generation and automatically constructed knowledge graphs.** A system built around budget constraints and data-residency requirements: local LLM inference with retrieval-augmented generation and automatically constructed knowledge graphs.

**[23] MemOnce: A Scalable Memory Architecture for Large Language Models.** Presents a memory architecture that maintains reusable memory states for future inference in long-horizon interactions.

**[24] A Survey of Agentic Reasoning for Large Language Models: Towards Recursively Self-Improving and Collective Agents.** Charts the paradigm shift toward treating LLMs as reasoning agents capable of recursively self-improving in open-ended environments.

**[25] PilotRL: Training Language Model Agents via Global Planning-Guided Progressive Reinforcement Learning.** Trains LLM agents via global planning-guided progressive reinforcement learning. Its trajectory argument — that optimal architectures may evolve over time, starting simple and incorporating more complex strategies — mirrors the chapter's own evolutionary arc.

**[26] Perceptual Generalization and Context in a Network Memory Inspired Long-Term Memory for Artificial Cognition.** The foundational long-term-memory work behind the chapter's discussion of context handling: memory structures that accommodate progressive acquisition of experience-based decision capabilities.

**[27] Modular RAG: Transforming RAG Systems into LEGO-like Reconfigurable Frameworks.** The compositional framing the chapter leans on when it describes reconfigurable pipelines: RAG systems as LEGO-like frameworks whose components can be recombined.

**[28] Respecting Temporal-Causal Consistency: Entity-Event Knowledge Graphs for Retrieval-Augmented Generation.** Maintains temporal consistency in RAG through entity-event knowledge graphs; the reported evaluation measures a 31% improvement on narrative documents with temporal structures.

**[29] Beyond the Leaderboard: A Synthesis of Tool-Use, Planning, and Reasoning Failures in Large Language Model Agents.** The failure-mode synthesis behind the newsroom thread: common failure patterns in multi-step planning and tool use, directly relevant to designing complex RAG pipelines for news applications.

**[30] Knowledge graph-extended retrieval augmented generation for question answering.** A training-free RAG-KG integration that pairs the LLM's natural-language interaction with the knowledge graph's coverage, overcoming both the LLM's knowledge gaps and the KG's interaction limits while remaining adaptable across different knowledge graphs.

**[31] Large Language Model Agents in Dynamic Mine Planning: Challenges, Opportunities, and Future Directions.** Outside the news domain but directly relevant to it: the challenges of implementing LLM agents in complex, dynamic environments, and of maintaining consistency across heterogeneous data sources — the same challenge news RAG pipelines face.

### Datasets and evaluation metrics

**Open-domain QA benchmarks.** The foundational generation was evaluated on the open-domain question-answering benchmarks of its era — the datasets behind Lewis's RAG, REALM, and FiD — and on knowledge-intensive tasks. Later studies added the still-standard trio of Natural Questions, TriviaQA, and HotpotQA, with performance measured by retrieval precision, recall, F1-score, and factuality accuracy (through human evaluation and automated verification systems).

**KG-RAG evaluation.** KG-RAG variants were additionally measured on multi-hop reasoning success, entity-linking accuracy, and the structural relevance of retrieved information, evaluated across both general and domain-specific QA to assess factual accuracy.

**Modality-spanning benchmarks.** The mmRAG benchmark covers text, tables, and knowledge graphs with standardised metrics for retrieval accuracy, generation quality, and latency. TruthfulRAG contributes factual-consistency benchmarks for KG-based interventions at different pipeline stages, while enterprise knowledge-graph repositories and multimodal VQA datasets complete the set for domain-specific and multimodal evaluation.

**Editorial metrics (newsroom thread).** The news production analysis used a journalistic factuality dataset of 10,000 verified claims, plus purpose-built measures: temporal consistency across story updates, source-attribution accuracy, retrieval relevance on a 1–10 scale, and an operational cost index comparing five-year total cost of ownership between custom and framework-based approaches.

**Spectrum decision metrics.** The retrieval-spectrum thread compared RAG, fine-tuning, long-context, and agentic retrieval on query complexity, token efficiency, knowledge-freshness requirements, source-tracing capability, and computational cost, to locate the transition thresholds between architectures.

**Implementation parameters.** Across the studies, the decisive parameters were the retriever (dense vector retrieval for kNN-LM; sparse or dense for open-domain QA), the external memory (parametric vs non-parametric; static document stores vs dynamic knowledge graphs), and the generator architecture (standard LLMs vs specialised multi-document fusion architectures such as FiD).

## Chapter 2 — Query Transformation — Fixing the Input

This chapter followed the first intervention point in the pipeline — the query itself — through four moves: hypothetical-document generation, knowledge-graph rewriting, step-back abstraction, and decomposition. This appendix preserves the research foundation beneath that narrative: an annotated guide to the sources this chapter introduced into the book's bibliography, keyed to the numbered entries in the References section, followed by the datasets, metrics, and implementation parameters the underlying studies used. Sources this chapter shares with Chapter 1 are annotated there.

### Annotated sources

**[32] Retrieval-Augmented Generation with Knowledge Graphs for Customer Service Question Answering.** The customer-service study that anchors the chapter's semantic-gap argument. It shows how structured representations improve retrieval over flat text in technical-support corpora — the canonical case of users who do not speak the document collection's terminology — and provides the evidence that generated documents act as translators between the user's register and the corpus's.

**[33] Document Knowledge Graph to Enhance Question Answering with Retrieval Augmented Generation.** The document-side complement to the query-side argument: organising the corpus itself into document knowledge graphs improves question answering by representing the semantic relationships between queries and technical documents more faithfully than flat stores — and its expansion behaviour is also the evidence for the specificity-dilution breaking point, where generation widens a narrow question past the documents that would have matched it.

**[34] From chat to act: large language model agents and agentic AI as the next frontier of AI in rheumatology.** The temporal-failure citation of the chapter: a domain where clinical guidance shifts on schedule, static model knowledge demonstrably cannot serve questions whose answers change, and the literature says so plainly. It is the standing warning that generated documents describe the world as it was at the training cutoff.

**[35] Large Language Model Agents for Biomedicine: A Comprehensive Review of Methods, Evaluations, Challenges, and Future Directions.** The biomedical agents review behind two breaking points: multi-step temporal reasoning (where embeddings lose the chronological structure that time-organised documents carry) and tool/external-data boundaries (where the model's internal representation does not contain the answer at all).

**[36] A Survey of Large Language Model Agents for Question Answering.** The survey that frames the agent-side context: capabilities and limitations of LLM agents in question answering, the meta-knowledge boundary (content yes, corpus statistics no), and the conversational-context failures that one-shot expansion cannot serve. It also supplies the ambiguity argument — generated documents commit to one interpretation of an ambiguous question.

**[37] FRAG: A Flexible Modular Framework for Retrieval-Augmented Generation based on Knowledge Graphs.** The framework cited across three of the chapter's moves — graph traversal in rewriting, precision gains with coverage caveats, and the diminishing-returns curve for step-back depth — FRAG's modular design is the working evidence that graph-based query transformation is a composable, tunable component rather than a monolithic commitment.

**[38] Enhancing Retrieval Augmented Generation Systems with Knowledge Graphs.** The knowledge-graph-quality citation: enrichment techniques for domain-specific graphs improve rewriting in well-curated fields, while sparsely formalised domains fail — including the quieter risk that a biased graph rewrites with the bias intact, the standing caveat on structure-dependent transformation.

**[39] ReCAP: Recursive Context-Aware Reasoning and Planning for Large Language Model Agents.** The context-drift citation: sequential retrieval dilutes the original goal through successive attempts, the drift persists regardless of model size (marking it structural, not a capacity problem), and recursive re-planning is the repair. The chapter's step-back section is built on this finding.

**[40] KA-RAG: Integrating Knowledge Graphs and Agentic Retrieval-Augmented Generation for an Intelligent Educational Question-Answering Model.** The educational deployment behind the hallucination-suppression claim: grounding retrieval in conceptual relationships and established pedagogical frameworks — with conceptual consistency checked before integration — measurably raises answer accuracy. Step-back as quality control, not just context widening.

**[41] KG-Anchored RAG: Retrieval-Augmented Generation for Power System Professional Documents Integrating Topic Modeling and Knowledge Graphs.** The power-systems study that calibrates step-back depth by domain specificity: documents mixing tight technical specification with broad operational principle profit from intermediate abstraction — terminology preserved, wider principles connected — rather than maximal generality.

**[42] Research on Graph-Retrieval Augmented Generation Based on Historical Text Knowledge Graphs.** The historical-text study making the same demand in the temporal dimension: navigating time-structured knowledge requires retrieval depth that respects the chronology the question implies — the chapter's evidence that abstraction level is not one parameter but several, one per structure of the material.

**[43] HybridRAG: Integrating Knowledge Graphs and Vector Retrieval Augmented Generation for Efficient Information Extraction.** The cost-discipline citation of the decomposition section: combining knowledge-graph and vector retrieval so each sub-query runs against the store it suits, executing only the sub-queries that promise value — the working template for the routing that keeps multi-query pipelines affordable.

**[44] Integrating Knowledge Graphs with Retrieval-Augmented Generation to Automate IoT Device Security Compliance.** The production pattern for decomposition outside the benchmark world: regulatory compliance decomposes long standards documents into checkable obligations and walks each against device evidence — monolithic retrieval fails not on accuracy but on tractability.

**[45] Dialogue Benchmark Generation from Knowledge Graphs with Cost-Effective Retrieval-Augmented LLMs.** The budget-decision citation: decomposition treated as an allocation problem, balancing retrieval spend against benchmark quality, with the cost-effectiveness frontier measured rather than assumed — the discipline the chapter argues every transformation pipeline needs.

**[46] Memory poisoning attacks on retrieval-augmented Large Language Model agents via deceptive semantic reasoning.** The security citation behind the chapter's plausibility warning: retrieval-augmented agents are vulnerable to deceptive semantic reasoning that poisons the very store they trust — the reason a generated document must be treated as a probe, never as evidence.

**[47] Large Language Model Based Multi-agents: A Survey of Progress and Challenges.** The multi-agent survey behind the frontier's representation proposal: specialised agents handling different aspects of a complex query — temporal reasoning, conceptual relationships, domain-specific knowledge — with their contributions combined into a composite representation no single expansion could produce.

**[48] SteerDistill: Quantizing LLM Agents via Closed-Loop Teacher Steering.** Cited for the long-horizon boundary: task requirements and environmental conditions evolve, and static document embeddings cannot represent information needs that change through interaction.

**[49] PseudoAct: Leveraging Pseudocode Synthesis for Flexible Planning and Action Control in Large Language Model Agents.** The long-horizon planning and action-control citation behind the multi-step reasoning breaking point — why complex reasoning queries oversimplify in generation and lose the nuance specialist documents match on.

**[50] Can Large Language Models Transform Computational Social Science?** Cited for how large models handle semantic representation of complex concepts — context for embedding techniques that could preserve query-specific nuances without full document expansion.

**[51] Personal Large Language Model Agents: A Case Study on Tailored Travel Planning.** The case study behind the personalisation breaking point: context-specific, user-dependent information that generic document generation cannot represent — the generated text describes the topic, not the person asking.

**[52] The Surprising Effectiveness of Deleting Weights in LLM Post-Training.** Post-training research cited alongside [50]: understanding how knowledge is represented in model weights may inform embedding strategies that better preserve the semantic essence of compressed queries.

**[53] LCM-Promo: An LLM-Based Uplift Model for Promotion Allocation.** The domain-specific fine-tuning citation for user-targeted retrieval: specialised models improving semantic representation for particular domains — the promotion-targeting case for queries that depend on who is asking.

**[54] Explicit Style Extraction for Personalized Long-Form Text Generation.** The style-preservation citation for step-back: extracting and holding the user's stylistic voice so abstraction does not buy accuracy at the price of tone.


### Datasets and evaluation metrics

**Alignment measures (query rewriting).** The instrument panel for any transformation this book covers: semantic-similarity scores between original and rewritten queries, entity-preservation rates (which key concepts survived the rewrite), and relationship-accuracy metrics (whether the connections between entities were kept) — alongside precision@k over the retrieved results and multi-hop retrieval accuracy for compound questions.

**Query-type taxonomies.** The embedding-alignment studies classified queries by type — temporal, conceptual, ambiguous, highly specific — and measured per type: retrieval precision, recall, and F1; embedding-distance measures between query, generated document, and corpus documents; and multi-step reasoning task success rates. The classification is the design tool: it is how a routing layer decides which transformation a query deserves.

**Domain-specific corpora.** The step-back line evaluated on power-system professional documents, historical-text knowledge graphs, multimodal knowledge graphs, and educational question–answer pairs — with latency and resource-consumption metrics counted alongside accuracy, because abstraction that cannot meet its latency budget is not deployed.

**Decomposition cost accounting.** The decomposition studies measured the cost-benefit ratio directly: sub-query count against corpus size, latency and resource utilisation per strategy, temporal-causal consistency of retrieved material, and post-retrieval processing load — the ledger that shows total cost falling on complex questions even as the retrieval line rises.

**Implementation parameters.** Across the studies the decisive parameters were the abstraction depth chosen per query (non-linear in complexity, diminishing past roughly two levels), the graph-coverage of the domain (which bounds rewriting quality), the routing threshold between direct, transformed, and decomposed retrieval, and the representation strategy hybrid — direct query embeddings for temporal and meta queries, generated documents for conceptual and terminology-gap queries, both fused where the query type is mixed.

**Proximity and behavioural measures (embedding-alignment studies).** The embedding-alignment line measured semantic proximity directly — cosine similarity and Euclidean distance between query, generated document, and corpus documents — alongside document-embedding quality metrics (coherence, specificity, coverage), retrieval precision, recall, and F1, and multi-step reasoning success rates, with queries classified by type (temporal, conceptual, ambiguous, specific) so per-type results could be compared. The rewriting line added behavioural evidence: A/B tests across thousands of real queries, measured on click-through rate and answer relevance, plus knowledge-graph coverage metrics (the proportion of domain entities and relationships the graph actually represents), entity-preservation scores, relationship-accuracy metrics, and precision@K — with purpose-built query-alignment benchmarks pairing original queries with their ideal rewrites, and temporal-causal and multimodal query datasets for the structures this chapter keeps insisting on.

## Chapter 3 — Fusion & Rerank — Merging Retrieval Streams

This chapter followed the second intervention point of the pipeline — the merge. Fusion took the streams that refuse to share a scale and combined them by rank; reranking took the survivors and looked again, from the paradox of refinement that hurts, through multi-vector matching, to listwise judgement and its crossover point. This appendix preserves the research foundation beneath that narrative: an annotated guide to the sources this chapter introduced into the book's bibliography, keyed to the numbered entries in the References section, followed by the datasets, metrics, and implementation parameters the underlying studies used. Sources this chapter shares with earlier chapters are annotated there.

### Annotated sources

**[55] МОДИФІКАЦІЯ МЕТОДУ RECIPROCAL RANK FUSION ДЛЯ ПОЛІПШЕННЯ РЕЗУЛЬТАТІВ ГІБРИДНОГО ПОШУКУ У ІНФОРМАЦІЙНИХ СИСТЕМАХ З ВЕКТОРНИМИ БАЗАМИ ДАНИХ.** The chapter's opening anchor for both the problem and the operator: this study of hybrid search systems that combine vector databases with traditional lexical retrieval shows why standard fusion underperforms — score distributions and relevance relationships that refuse to line up — and modifies the standard RRF algorithm accordingly, with measured precision and recall gains. It supplies the fusion-problem section's core claims and the mathematical-foundation section's discussion of the smoothing constant and the non-linear treatment of rank differences.

**[56] A rank fusion approach based on score distributions for prioritizing relevance assessments in information retrieval evaluation.** The foundational fusion paper behind the chapter's normalisation critique: it introduces rank-fusion methods grounded in score distributions and demonstrates, on TREC evaluations, their advantages over linear combination. It is the source for the argument that normalisation is a per-distribution repair that silently presumes the distributions mean the same thing — and that even compatible-looking scales can rank-reversely disagree, so any fusion keyed to raw numbers inherits the disagreement instead of resolving it.

**[57] Sparse-Dense Fusion with Reciprocal Rank Fusion for Hallucination-Mitigated Clinical Knowledge Retrieval.** The clinical anchor of the chapter: a hybrid RAG framework fusing sparse lexical matching with dense semantic retrieval through RRF, measurably reducing hallucination in medical question answering by grounding responses in retrieved evidence. It supplies the stakes of the fusion problem — correlated single-method failures that a system which must not hallucinate cannot fall back on — the consensus-weighting and depth-robustness properties in the mathematics section, and the evidence that the union of sparse and dense top ranks is harder for a model to bluff past.

**[58] Abstract A022: Agentic AI–Driven Knowledge Graph Centrality with Reciprocal Rank Fusion for Interactive Discovery of Cancer Driver Genes and Pathways.** The genomics exhibit in the chapter's survey of RRF's empirical range: agentic AI combining knowledge-graph centrality measures with reciprocal rank fusion to integrate heterogeneous biological evidence for identifying cancer driver genes and actionable pathways — a fusion of ranked evidence lists that no shared score scale could have joined.

**[59] De-TarDis: Decoy-Target Discovery Database Integrating Off-Targets, Promiscuity, Adverse/Side-Effects, and Screening Panels via Reciprocal Rank Fusion for Safety Assessment.** The drug-safety exhibit: a discovery database fusing off-target, promiscuity, adverse-effect and screening panels through reciprocal fusion to prioritise safety assessments — evidence for the chapter's claim that RRF behaves as a general voting rule for ranked evidence wherever heterogeneous judges must be combined.

**[60] Rank Fusion-Based Crime Scene Shoeprint Image Retrieval.** The farthest-flung citation in the chapter: rank-based fusion of multiple visual feature matchers for forensic shoeprint retrieval, improving matching accuracy over any individual method — a domain about as far from text search as retrieval gets, and the closing evidence that reciprocal fusion is a combination rule for ranked evidence generally.

**[61] Talk2Doc: A Patient Q&A system using Retrieval-Augmented Generation with Weighted Knowledge Graphs and LLMs.** The weighted-fusion anchor: a patient question-answering system built on weighted knowledge graphs, in which retrieval through the structured clinical source achieved 34% higher accuracy than general text retrieval on symptom-related queries. It supplies the chapter's core weighted-RRF argument — uniform fusion under-serves exactly the queries where one source is demonstrably more reliable — and the routing behaviour of per-query weight adjustment.

**[62] Retrieval-Augmented Generation and Knowledge Graphs for Intelligent Ayurvedic Chatbots.** A domain exhibit for weighting: chatbots in a field where the reliable source is structured and the knowledge traditionally fragmented across texts, where knowledge-graph grounding lets domain-specific structure out-prioritise flat general documents inside the fused sum.

**[63] Extending TriRAG for Advancing Retrieval-Augmented Generation Method with Triple-based Knowledge Graphs for Improved Question Answering.** The triple-based complement: this extension of TriRAG shows that triple-based knowledge graphs significantly improve domain-specific question answering where structured relationships between concepts carry the answer — one of the chapter's cases for trusting the structured stream more than the noisy flat one.

**[64] Knowledge graph enhanced retrieval-augmented generation for failure mode and effects analysis.** The industrial exhibit: KG-enhanced RAG for failure mode and effects analysis, where the complex relationships between failure modes, causes and effects are precisely what flat retrieval loses and structured weighting preserves.

**[65] SkinMind: Equipping Agentic RAG with Human-Inspired Graph Probing for Reliable Dermatology AI.** The routing exhibit: an agentic dermatology system that probes a knowledge graph with human-inspired methods and weighs visual against textual evidence per query — the chapter's working example of dynamic reweighting driven by query features, where the atlas stream rises for lesion questions and the clinical-text stream for symptom questions.

**[66] A Study of the Impact of the Weighted Reciprocal Rank Fusion Method on the Quality of Recommender Systems.** The honest ledger of the weighting line: weighted RRF variants in recommender systems measurably improve recommendation quality when sources demonstrably differ in reliability — while fitted weights inherit the bias risk of any learned model, the feedback loop in which a historically trusted source collects more weight, more apparent success, and crowds out its rivals. The chapter's closing summary of when weighting pays is this study's.

**[67] Research on an intelligent tutoring system based on automatic construction of multimodal knowledge graphs and retrieval-augmented generation.** The multimodal-structure exhibit: a tutoring platform that automatically constructs its multimodal knowledge graph and retrieves coherently across textbook prose and diagrams — the chapter's example of the graph supplying the identity that raw scores cannot when streams disagree about a referent.

**[68] Integrating graphs, large language models, and agents: Reasoning and retrieval.** The architecture-side citation for cross-modal fusion: how graph structures, language models and agents integrate for reasoning and retrieval. It grounds the chapter's discussion of gating and cross-attention mechanisms that weigh each modality's contribution per query, and of the early-versus-late-fusion controversy — deep interactions against modular robustness.

**[69] Probing the "Conscious" Mind: Selective Access and Global Workspace in Vision-Language Models.** The cognitive-science borrowing: this study applies global-workspace theory to vision-language models — parallel modality streams with selective access to a shared representation space. The chapter cites it as the field's most ambitious architectural justification for cross-modal harmony: an explicit imitation of how human perception integrates parallel senses into one experience of one world.

**[70] Evaluasi Hybrid Retrieval Berbasis Reciprocal Rank Fusion untuk Pencarian Informasi pada Dokumen Peraturan Daerah.** The chapter's core empirical study: hybrid RRF against dense and BM25 retrieval on a corpus of regional regulation documents. It supplies the determinants gradient — 12–28% improvement over the best single method across query types, up to 35% on multi-faceted queries — the corpus-characteristic crossovers between sparse-flattering and dense-flattering documents, the implementation-tuning plateau beyond which effort is better spent on the retrievers themselves, and the honest conditions under which hybrid does not win.

**[71] Comparing BM25, Multilingual-E5, and Reciprocal Rank Fusion for Retrieval-Augmented Generation.** The comparison benchmark behind two sections. On the fusion side: the RRF fusion recovering the union of what either method caught alone, with hybrid advantage largest on terminologically dense corpora. On the reranking side: the paradox numbers — a medical reranker lifting relevant-document share from 30% to 85% on a rare-condition query while dropping 70% to 55% on a general wellness query — the roughly-30% first-stage error threshold beyond which reranking typically fails to improve the result at all, and the latency-relevance trades: 0.385 MRR at ~450 ms for cross-encoders against 0.352 at ~85 ms for late interaction on MSMARCO, and 0.682-to-0.742 NDCG@10 at 120-to-380 ms on Natural Questions.

**[72] Bias and Unfairness in Machine Learning Models: A Systematic Review on Datasets, Tools, Fairness Metrics, and Identification and Mitigation Methods.** The fairness determinant: this systematic review of bias and unfairness in machine-learning models — datasets, tools, fairness metrics, identification and mitigation — is the chapter's evidence that hybrid systems inherit and can amplify the biases of both streams, and that high-stakes deployment demands the audit instruments this review catalogues.

**[73] AI governance: a systematic literature review.** The governance determinant: this systematic review of AI governance frameworks and their ethical and regulatory requirements supplies the chapter's closing condition — deploying fused high-stakes retrieval without bias audit converts a retrieval gain into an equity liability.

**[74] Document GraphRAG: Knowledge Graph Enhanced Retrieval Augmented Generation for Document Question Answering Within the Manufacturing Domain.** The domain-specific reranking exhibit: knowledge-graph-enhanced reranking in manufacturing question answering outperforming generic rerankers, because the domain's conceptual relationships follow field logic rather than general language logic. The chapter's evidence that reranker quality is a property of the domain structure the reranker can see.

**[75] ToR-RAG: A Tree-of-Retrieval-based Retrieval-Augmented Generation for Complex Question Processing.** The structure-guided exhibit: a tree-of-retrieval architecture addressing the limitations of linear RAG pipelines on complex multi-hop questions — the chapter's example of tag- and tree-structured hierarchies guiding rerankers through dependencies flat scorers misorder, and of the adaptive synthesis on which the section closes: rerank deeply where complexity, structure and latency budget agree.

**[76] HiVe-Mem: Interleaving Horizontal Memory Expansion and Vertical Evidence Composition for Multimodal Agents.** The memory-scaling citation of the multi-vector section: interleaving horizontal memory expansion with vertical evidence composition for multimodal agents — the long-horizon designs whose most ambitious configurations still face the linear-GPU-growth wall that no clever indexing fully removes.

**[77] MemFolder: Structure-Guided Memory Folding for Efficient Agent Memory Management.** The memory-cost citation: structure-guided memory folding that reduces computational overhead while maintaining retrieval quality — the engineering counterweight to multi-vector storage multiplying index size by token count in the ColBERT section.

**[78] MiniMax-01: Scaling Foundation Models with Lightning Attention.** The architecture citation of the listwise section: the MiniMax-01 series scaling foundation models with lightning attention — MiniMax-Text-01 reaching 128K-token contexts — behind the chapter's claim that all three crossover thresholds (context length, multi-hop structure, batch scale) are moving at once, making "too long to rerank" an increasingly empty phrase.

**[79] Knowledge Graph-based Retrieval-Augmented Generation for Schema Matching.** The KG-grounding citation: knowledge graph-based RAG for schema matching, resolving the semantic ambiguities that similarity-based methods cannot — the chapter's example of anchoring listwise LLM judgement in checkable structure, so that a reranker which invents relevance is wrong in a discoverable place.

**[80] InfraRSI: Harnessing Recursive Self-Improvement for Training Infrastructure.** The frontier citation: recursive self-improvement applied to training infrastructure — the chapter's closing image of the rerank ladder's top rung, where the improvement process itself is recruited to squeeze specialist cost down toward generalist capability.

**[81] Adapting to Non-Stationary Environments: Multi-Armed Bandit Enhanced RAG on Knowledge Graphs.** The non-stationarity citation of the chapter: RAG over knowledge graphs framed as a multi-armed bandit problem, adapting which sources to draw evidence from as their reliability shifts over time. It supplies the honest limitation the fusion section concedes — the reciprocal-rank operator is static in a world where retrieval performance varies — and the research direction the weighting section converges on: source selection as exploration-exploitation, the problem statement that unifies dynamic fusion weighting with reinforcement learning.

**[82] Hybrid Retrieval for Government Scheme Search in English and Marathi.** The bilingual demonstration of weighted hybrid retrieval: government scheme search across English and Marathi, in which weighting the lexical stream more heavily for exact-match queries and the semantic stream for conceptual queries outperformed the standard operator. The chapter cites it twice from two angles — as the cleanest working evidence that adaptive weighting beats uniform fusion on the operator's own terms, and as the multilingual frontier's proof that language-specific tokenization, cross-lingual semantic equivalence and multilingual embeddings can ride one hybrid stack. Chapter 4 cites it again from the unit side, as BM25-plus-contextual-scoring bridging the register gap between citizens' language and administrative drafting.

### Datasets and evaluation metrics

**Rank-fusion instruments.** The fusion studies share the standard retrieval panel — mean reciprocal rank (MRR), normalised discounted cumulative gain (nDCG), precision@k, mean average precision (MAP), and recall@k — with the foundational score-distribution work evaluated on TREC runs, where rank fusion's advantages over linear combination were first measured.

**Domain corpora.** The empirical breadth of the fusion record runs on deliberately varied ground: clinical question-answering benchmarks for the sparse-dense hallucination study, cancer driver-gene datasets and drug-target screening panels for the two bioinformatics exhibits, a forensic shoeprint image database, recommender-system interaction data for the weighting study, and the regional-regulation corpus behind the hybrid-determinants study — with query types stratified from simple keyword to multi-faceted domain-specific questions.

**Reranking benchmarks.** The reranking studies ran on MSMARCO and Natural Questions — the source of the latency-relevance frontier quoted in the text — alongside TechQA and manufacturing-domain question answering for the domain-specific exhibits. Metrics were recall@k, nDCG, MRR and F1, with latency in milliseconds per query and computational cost (FLOPs) counted where scaling claims were made.

**Multimodal instruments.** The cross-modal section's specialised instruments: cross-modal retrieval accuracy (CMRA), measuring retrieval of relevant content across modalities, and the modality harmony index (MHI), quantifying how well modalities complement each other in fusion — the concrete form of the chapter's argument that the evaluation gap for fused multimodal retrieval is real and unresolved.

**Deployment accounting.** The determinants studies counted what production counts: the latency and compute of parallel retrieval plus fusion as a standing tax, the interpretability of fused rankings as a compliance feature in legal and medical settings, and — from the two systematic reviews — the bias audits and fairness metrics that precondition deploying hybrid retrieval in high-stakes domains.

## Chapter 4 — Retrieval Units & Contextual Embeddings

This chapter followed the stream one step further back than the earlier chapters did: to the pieces it is made of. Retrieval units were walked across their whole spectrum — documents, digests, chunks, propositions — and then repaired in place, with late chunking, contextual embeddings and context augmentation, before widening to long-context lecture units, prompt-based memory, and the page itself as multimodal evidence. This appendix preserves the research foundation beneath that narrative: an annotated guide to the sources this chapter introduced into the book's bibliography, keyed to the numbered entries in the References section, followed by the datasets, metrics, and implementation parameters the underlying studies used. Sources this chapter shares with earlier chapters are annotated there.

### Annotated sources

**[83] Topology Hub Optimal Transport: Eliminating Long Context Dilution at Flash Speed.** The dilution anchor of the chapter: this work replaces dense attention matrices with hub-and-spoke linear computation via optimal transport, attacking the long-context-dilution failure directly — the named failure mode of document-scale retrieval, and the infrastructure the segmentation ledger assigns to extreme length.

**[84] MegaRAG: Multimodal Knowledge Graph-Based Retrieval Augmented Generation.** The hybrid-unit citation at the coarse end of the spectrum: multimodal knowledge-graph retrieval that combines document-level context with structured representation — the source for the document side's multi-hop and emerging-domain advantages, and for the two-sidedness of the hallucination evidence between structured and contextual grounding.

**[85] Improving TCM question answering through tree-organized self-reflective retrieval with LLMs.** The hierarchical-domain exhibit: Traditional Chinese Medicine, where taxonomic knowledge rewards graph units by roughly 30% over document retrieval — the chapter's cleanest case that unit choice is a property of the domain's knowledge structure, not a universal ranking.

**[86] Decision Columns as an Index: Interpretable Embeddings for Explainable Entity Matching and Search.** The explainability dividend of fine-grained units: interpretable embeddings that make the retrieved unit's relationship to the query inspectable — the audit surface the proposition section argues chunk retrieval never offered.

**[87] From RAG to Memory: Non-Parametric Continual Learning for Large Language Models.** The re-embedding-bottleneck citation of the late-chunking section: the non-parametric continual-learning line that keeps knowledge outside weights, and the source for the cost of re-embedding whole collections as repositories update — the exact bottleneck late chunking removes.

**[88] RAPTOR: Recursive Abstractive Processing for Tree-Organized Retrieval.** The ancestry of contextual retrieval: recursively built abstractive summaries at several granularities, so retrieval sees an explicit picture of the whole a chunk came from — the technique behind the chapter's headline 49-67% failure-rate reduction, and the bridge Chapter 5 crosses in full.

**[89] MedRAG: Enhancing Retrieval-augmented Generation with Knowledge Graph-Elicited Reasoning for Healthcare Copilot.** The domain axis of context augmentation in medicine: terminology that shifts meaning with clinical scenario, patient history and anatomical location, resolved by ontology-elicited reasoning — the design behind healthcare copilots that retrieve by clinical meaning rather than lexical accident.

**[90] Knowledge Graph-Guided Retrieval Augmented Generation.** The graph-guided companion citation for domain-aware augmentation: retrieval guided by knowledge-graph structure, supplying the contextual signals flat embedding chains miss in specialized domains.

**[91] A Hybrid Semantic Question Answering System for the History of Sumedang Larang: Integrating Retrieval-Augmented Generation, Knowledge Graph, and Ontology.** The temporal-axis exhibit for historical corpora: a fragmented historical record queried across centuries, where temporal context in the embedding chain decides which period's meaning of a concept the retrieval returns.

**[92] Construction of intelligent decision support systems through integration of retrieval-augmented generation and knowledge graphs.** The context-integration citation: decision-support systems built on RAG and knowledge graphs, where contextual awareness is the measured improvement — and the source for the partial cost recovery of context-augmented re-embedding through better query-time selectivity.

**[93] Effective Long-Context Scaling of Foundation Models.** The long-context foundation citation: context-window scaling with diminishing returns — the evidence that the planning-horizon problem is structural, not a capacity problem that will age out — and the source for the LongRAG line's information-loss, multi-step and document-analysis gains.

**[94] MIRIX-2.0: Multi-Agent Memory System.** The memory-as-unit anchor: long-term memory that lets agents stay consistent and reuse what worked — parametric consolidation loses details, keeping every record leaves a growing store to search — the trade MemoRAG-style prompt memory sits on, with the 58% personality-consistency and 70% retention-distillation findings.

**[95] Embodied-Harness: Towards Recursive Self-Improvement for Robotic Manipulation.** The experience-reuse exhibit: dual-agent robotic manipulation with memory organization and self-improvement — the 41% success-rate gain from recognizing and transferring patterns across contexts rather than replaying memorized solutions.

**[96] DyCraft: An Agentic System for Long-Horizon 4D Scene Generation.** The long-horizon synthesis exhibit: coherent animation sequences maintaining physical consistency across extended horizons — the generative-side evidence that lecture-plus-memory hybrid units pay 38% on tasks combining precision with long-horizon planning.

### Datasets and evaluation metrics

**Unit-comparison benchmarks.** The spectrum studies ran on multi-hop and factoid suites — HotpotQA, 2WikiMultihopQA, FEVER — with medical and technical domain sets for the clinical and manufacturing claims, measuring exact match, F1, token consumption, response time, and context-window utilization alongside answer accuracy, so the cost claims and accuracy claims ride the same experiments.

**Context-preservation instruments.** The late-chunking and segmentation studies introduced cross-chunk semantic-relationship preservation (contextual coherence scores) as a primary metric — the quantity the field still lacks standard benchmarks for, with context-preservation and proposition-alignment scores named but not yet standardized.

**Failure-rate methodology.** The contextual-retrieval headline (49-67%) was measured on before/after benchmarks with failure defined operationally — the system's inability to retrieve at least one relevant chunk for a query — a definition that makes the number about recall floor, not ranking quality.

**Multimodal retrieval instruments.** The page-as-evidence studies evaluated on paired document-image and query benchmarks, with layout-preservation indices (how much of the page's structure the representation keeps), error-propagation rates (cascade failures per OCR pipeline), and knowledge-graph-integration scores (retrieval improvement with structured augmentation).

**Long-horizon accounting.** The long-unit studies measured consistency and reuse — personality-consistency rates across sessions, experience-reuse efficiency, failure-attribution accuracy (63% for sophisticated architectures against 89% for baselines) — alongside compute, with both families degrading past 100K tokens and lecture hierarchies diminishing past roughly 50K.

**Cost metrics throughout.** Token consumption per query, API cost, storage (including the doubled storage of dual-level embeddings), re-embedding premiums (30-50% for context augmentation), data-transfer reduction (up to 80% for structured units), and operational cost (40-60% for digest-based operation on repeated queries) — the ledger the chapter keeps insisting unit choice is inseparable from.

## Chapter 5 — Summary Trees & Knowledge Graphs

This chapter climbed above the flat index: retrieval organized into recursive summary trees, knowledge graphs and community hierarchies, a multi-resolution index, learned subgraph selection, and layered agent memory — before closing on the silent cascade that automated graph construction lets in through the door. This appendix preserves the research foundation beneath that narrative: an annotated guide to the sources this chapter introduced into the book's bibliography, keyed to the numbered entries in the References section, followed by the datasets, metrics, and implementation parameters the underlying studies used. Sources this chapter shares with earlier chapters are annotated there.

### Annotated sources

**[97] AI-Driven Intelligent Tutoring System Using Multi-LLM Orchestration, Retrieval-Augmented Generation, and Knowledge Graphs.** The interactive-deployment citation of the opening survey: the tutoring-system exhibit for hierarchically organized knowledge sparing the model internal search through unstructured dumps — an efficiency that compounds as models grow — and the source for the latency ledger that structure overhead must respect in real-time interactive settings.

**[98] Unsupervised Multi-Document Abstractive Summarization Using Recursive Neural Network with Attention Mechanism.** The maintenance citation of the same survey: the update machinery behind deep hierarchies in fast-moving domains — the ongoing commitment that keeps a pre-built structure current rather than a one-time build, from the abstractive-summarization line the chapter's trees descend from.

**[99] Parsed, Plausible, Wrong: Output Format Controls Silent Errors in Small-Model Semantic Parsing.** The pre-defined-structure bias citation: small-model parsing errors that pass silently because their output format looks plausible — the evidence behind the chapter's quiet epistemic risk that structures hard-code one contested view of the domain, and the multimodal open end where cross-modal organization remains unsolved.

**[100] FlyHash for LLM Agent Memory: An Empirical Validation and a New Application.** The vector-memory failure citation of the hippocampal survey: embeddings carrying semantic similarity but no explicit representation of structural relationships, with approximate nearest-neighbor scans growing as histories grow — and the fly-inspired sparse-hashing validation of what an alternative memory substrate can encode.

**[101] Don't Just Trust Your Memory: Evidence-Linked Memory Reduces Memory-Induced Degradation in LLM Agents.** The degradation citation of the same survey: the Eiffel Tower multi-hop exhibit and the 42% reduction in memory-induced degradation that evidence-linked memory measures — the failure the hippocampal index was built against, quantified.

**[102] HippoRAG: Neurobiologically Inspired Long-Term Memory for Large Language Models.** The neurobiological anchor of the whole chapter: the hippocampus-inspired tripartite index retrieved by Personalized PageRank — the reference point the early sections build on, the breadth-first walker the subgraph-selection section holds against learned alternatives, and the implicit semantic index the memory section weighs against timestamped hierarchical storage.

**[103] A Tiki-Taka-Inspired SOT-MRAM In-Memory Computing Architecture for Long-Term Edge Learning.** The storage-bill citation of the hippocampal survey: in-memory computing research behind the 2–3 times storage overhead of graph-based memory against its vector equivalent — the hardware line the chapter's cost ledger draws on.

**[104] MemInStream: Memorizing or Merely Recognizing? Rethinking Streaming Video Memory Evaluation.** The streaming-memory citation of the same survey: memory evaluation for continuous information — the healthcare and research application axis where graph memory surfaces unexpected connections between findings.

**[105] A semantically enhanced text retrieval framework with abstractive summarization.** The summarization-loss measurement of the SiReRAG study: Zhang et al. (2023) measuring an average 27% loss of relational information when documents fold into multi-level summaries, rising to 45% for complex interconnections — the indictment the multi-resolution design answers, and the hierarchical-summarization baseline it beats on preservation.

**[106] SiReRAG: Indexing Similar and Related Information for Multihop Reasoning.** The chapter's multi-resolution centerpiece: collapsing multi-hop relationships into semantic triples at three to five retained resolutions — the Relationship Preservation Index at 0.81, Vague Accuracy at 0.79, the 41% multi-source gain, the Table 1 and Table 2 cross-domain ledger, and the 2.5-times indexing bill with collapsing as the majority of the cost.

**[107] MeMAT: Multi-agent transformer with deep long-term memory, short-term memory, and persistent memory.** The layered-memory citation of the memory survey: the transformer architecture splitting storage into short-term, long-term and working layers, each with its own retrieval priority and update frequency — the design the hierarchical family's storage split descends from.

**[108] Best Practices for Constructing Knowledge Graphs in Retrieval-Augmented Generation (RAG) Systems.** The construction-practices citation of the Silent Cascade study: relation-extraction floors, confidence metrics, provenance tracking and iterative refinement — the source for verification targeting, confidence-aware retrieval, multi-dimensional confidence scales, and the human-AI residue the closing section assigns.

### Datasets and evaluation metrics

**Synthesis and tree benchmarks.** The summary-tree studies evaluated on synthesis question suites — HotpotQA, MultiRC, NarrativeQA — with GMM soft-clustering thresholds typically 0.7–0.9, tree depths of 3–5 levels, and minimum cluster sizes of 5–10 chunks as the implementation parameters behind the recursion, measuring answer accuracy, F1, context coverage, hallucination rate, and response coherence.

**Multi-resolution instruments.** The SiReRAG experiments ran on a 10,000-document Historical Text Knowledge Graph with documents up to 50K tokens on A100 hardware, plus cross-domain sets of 5,000 financial filings, 8,000 scientific papers, and 7,000 legal cases. Two bespoke metrics grade the design: the Relationship Preservation Index (importance- and complexity-weighted, 0.81 against 0.58 for hierarchical summarization) and Vague Accuracy (ambiguity recognition, disambiguation quality, and answer usefulness — 0.79 against 0.61 for traditional RAG and 0.68 for hierarchical approaches), with factual accuracy, response time, completeness and preservation as the Table 1 ledger and a 41% multi-source response-quality gain.

**Subgraph-selection accounting.** The selection studies used Wikidata (over 100 million entities), DBpedia, BioKG and domain graphs, measuring precision, recall and F1 of retrieved subgraphs alongside downstream question-answering and fact verification. The ceilings are explicit: GNN selection impractical past roughly one to five million nodes, inference memory growing quadratically with neighborhood size, GraphRAG indexing cost measured in GPU-hours, community-detection modularity as the hierarchy-quality metric, and local-versus-global latency separating the two query classes.

**Memory-system metrics.** The memory comparisons measured retrieval latency, information retention rates, and contextual accuracy across interaction lengths, with storage at 2–3 times the vector equivalent, configurable consolidation thresholds and recall layers, temporal precision as the timestamping family's signature advantage, and evidence-linked memory counting a 42% reduction in memory-induced degradation.

**Construction-quality instruments.** The Silent Cascade study measured entity recognition at 85–90% on well-structured documents against 60–75% on complex domain texts, relation extraction at 70–80% on standard benchmarks, and introduced the Temporal-Causal Knowledge Graph dataset (TCKG) and the Financial Knowledge Graph (FKG) with Knowledge Graph Accuracy (KGA), Error Propagation Factor (EPF), and Temporal Consistency Score (TCS) as named instruments — alongside the 300–500% construction-time bill that hybrid verification adds.

**Cost metrics throughout.** Indexing at 2.5 times traditional RAG with collapsing as the majority of the cost, memory at about 3 times, query time marginally higher at 2.4 against 1.8 seconds for the multi-resolution index; 30–40% of the resource budget holding 80–90% of quality for the light graph family; 60–70% cost reduction at query time for the lazy family keeping 85–90% quality — the ledger the chapter keeps insisting structure choice is inseparable from.

## Chapter 6 — Self-Reflection & Retrieval Error Correction

This chapter turned the pipeline on itself: models that grade their own reasoning before trusting it, loops that detect and correct retrieval failure, an error map that prices every repair, confidence calibration that knows when to refuse, prevention at both retrieval and training time, and cross-modality conflicts a text-only pipeline never meets — closing on the intervention ledger that decides which correction is worth its cost. This appendix preserves the research foundation beneath that narrative: an annotated guide to the sources this chapter introduced into the book's bibliography, keyed to the numbered entries in the References section, followed by the datasets, metrics, and implementation parameters the underlying studies used. Sources this chapter shares with earlier chapters are annotated there.

### Annotated sources

**[109] The Value of Thinking: Learning When to Reason in Hybrid Decision Models.** The zero-or-T citation of the reflection-token study: the hybrid decision model learning when to reason internally and when to answer directly, the compressed single decision point that eliminates unnecessary reasoning rather than shortening it, the internal-consistency checks that catch logical, mathematical and formatting errors before anything leaves the model, and the recurring hybrid recommendation — internal reflection plus selective external verification — the opening and closing sections both return to.

**[110] Reliable and Efficient Decision-Making for Large Language Model Agents Through Uncertainty-Guided Adaptive Reasoning.** The uncertainty-guided citation: the active reasoning trigger reading token-level entropy and semantic confidence jointly rather than a binary score, the task-specific metrics that sharpen self-assessment, the multi-objective training problem that makes reflection-capable models harder to train than standard language modelling, and the bound on the whole design — reflection is only as good as the model's estimate of its own uncertainty.

**[111] Experience-Handoff Reinforcement Learning for Recursive Self-Improvement.** The training-feasibility citation: experience-handoff reinforcement learning distilling trial experience into reusable strategies so models acquire reflection without exhaustive trial-and-error — the machinery behind the training-time bill, the curriculum and distillation routes that carry it into smaller models, and the architectural-complexity qualifier on the efficiency ledger.

**[112] Agentic Large Language Models, a Survey.** The agentic-survey citation: the traceability high-stakes domains — medical diagnosis, legal analysis, financial planning — demand from otherwise capable systems, and the standardised evaluation protocols the field still lacks.

**[113] G-CAST: Governed Continual Self-Training for E-Commerce Agents under Evolving Demands.** The governed-continual citation: self-training techniques that keep reflection mechanisms current as domains evolve while staying consistent with established knowledge bases — the reason the reflection investment recurs rather than clears.

**[114] When Expert Disagreement Hurts: Prestige and Selectivity in LLM Decision Revision.** The auditability citation: reflection happening in latent space and leaving no record of the reasoning behind an answer, the two-pass audit technique that distinguishes correction of genuine errors from abandonment of correct answers, the prestige bias toward authoritative-sounding pathways, the systematic abandonment that compromises self-reflection from inside, and the evaluation datasets and bias research the traceability gap calls for.

**[115] Enhancing Large Language Models (LLMs) for Telecommunications using Knowledge Graphs and Retrieval-Augmented Generation.** The telecommunications citation of the corrective study: static knowledge bases lagging telecom standards, the accuracy stratification the corrective loop measures — 85–95% on fact-based queries, 70–85% on complex reasoning, 50–75% on ambiguous or novel ones, medicine at 92% on treatment protocols against 76% on emerging research — the threshold-tuning warning, and the evolving-standards application where currency and depth must coexist.

**[116] Bridging Legal Knowledge and AI: Retrieval-Augmented Generation with Vector Stores, Knowledge Graphs, and Hierarchical Non-negative Matrix Factorization.** The shared legal citation of the error-map and sequence studies: the four-step external verification pipeline — source evaluation against domain authority and freshness, information extraction, conflict resolution, knowledge base update — legal deployments verifying against current government databases, web search resolving 70–85% of genuine absence cases, the knowledge graph filtering and structuring what comes back, rewriting preserving conversational context, and the domain-specific frameworks on legal ontologies the closing sections draw on.

**[117] FINCOSMOS: An Open-World Evaluation Paradigm for Agents in Finance.** The open-world finance citation: dynamic, real-time financial data keeping fallback web search prominent regardless of cost — the domain where the expensive tool stays economical.

**[118] Facilitating police equipment design via retrieval-augmented generation with knowledge graphs and small language models.** The small-draft economics citation: the police-equipment case study proving the two-tier speculative design in production — small models drafting while retrieval runs in parallel, an order-of-magnitude computational reduction at comparable output quality when filtering routes only the uncertain or critical parts to the large model.

**[119] Test-Time Scaling for Diffusion Language Models with Frequency-Aware Remasking.** The test-time-scaling citation: the first-token entropy that correlates with whether the final answer will be correct after a retrieved passage, the local-signal caveat in complex reasoning, and frequency-aware remasking imported from diffusion language models for iterative confidence assessment.

**[120] Do Multimodal Models Decide Consistently on Equivalent Optical Spectra?.** The representation-invariance citation: semantic entropy measuring uncertainty across multiple plausible continuations rather than the next token, abstention as a capability with per-domain threshold lines, multimodal models disagreeing with themselves across formats of identical content, and the competing representations of confidence — scalar, decomposition, distribution.

**[121] What Must a Model Tell a Planner? Outcome Interfaces for Risk-Aware Planning After Robot Damage.** The decision-interface citation: robotics stacks reading not just the confidence score but which information drove it, richer uncertainty interfaces carrying sources and missing-information lists, and the risk-aware planning that follows — the instrument that pushes abstention beyond a threshold rule.

**[122] Structured Confidence Perturbation via Fisher Geometry for Adversarial Training.** The Fisher-geometry citation: structured confidence perturbation modelling the confidence structure holistically rather than through instantaneous signals, and the knowledge-graph consistency adjustment that defends against the confidence-structure deformation preceding hallucination.

**[123] Scaling Laws for Behavioral Foundation Models over User Event Sequences.** The behavioral-scaling citation: scaling laws for models trained on user event sequences, and the promise that confidence discrimination improves predictably with scale.

**[124] WebArena-Pro: A Heterogeneous, Multimodal, Reproducible Benchmark for Web Agents.** The web-agents benchmark citation: heterogeneous multimodal workflows where current systems resolve conflicts crudely by majority voting or arbitrary prioritisation, the bias propagation that entrenches training-material biases, the latency bill of graph construction plus conflict resolution in real-time applications, and the ground-truthed conflict benchmarks the field still lacks.

**[125] Auditable Financial Knowledge Graphs: Schema-Driven Construction and Intrinsic Quality Evaluation.** The financial-audit citation: schema-driven construction reconciling narrative disclosures, accounting metrics and visual representations in one framework — the financial case where unresolved conflicts become wrong recommendations and compliance violations, and the per-domain criteria weighting that leads with tabular data in finance while medicine leads with visual evidence.

### Datasets and evaluation metrics

**Reflection accounting.** The reflection-token study measured five named instruments: Token Efficiency Ratio (token reduction of reflection against traditional reasoning), Accuracy-Reflection Trade-off (reflection depth against output accuracy across domains), Auditability Score (transparency and verifiability of self-reflective decisions), Uncertainty Quantification Accuracy (precision of confidence metrics guiding reflection), and the Prestige Bias Index (preference for authoritative-sounding but incorrect answers over simple correct ones).

**Error-map datasets and cost instruments.** The error-mitigation studies ran on an ICECET evaluation dataset of 10,000 queries across domains with annotated error types and retrieval outcomes, an enterprise knowledge-graph benchmark of 5,000+ entity relationships, a temporal consistency test set for time-sensitive queries, a legal domain query corpus of 3,000 queries, and domain sets including TCM knowledge bases, power system professional documents and financial information corpora. Cost measurement is a first-class citizen: token usage, latency and GPU requirements per mitigation strategy, intervention cost in computational resources, response accuracy, knowledge coverage and temporal relevance — with adaptive switching improving cost-effectiveness 20–30% over fixed rules.

**Corrective-loop measurements.** The corrective study scored retrieval confidence on four dimensions — semantic relevance, factual consistency, completeness, recency — against domain-calibrated thresholds, and measured query rewrite success rate, factual accuracy against standard RAG, and computational overhead in processing time, memory usage and API calls. Retrieval evaluators are graded on precision and recall, source credibility has its own assessment metrics, and conflict resolution effectiveness plus domain-specific performance benchmarks close the loop.

**Calibration and abstention instruments.** The calibration study named five: Confidence Accuracy (correct abstention decisions below threshold), Hallucination Rate (outputs not supported by retrieved documents), Omission Rate (relevant information withheld despite being available), Calibration Error (predicted confidence against actual accuracy across bins), and Abstention Utility (the composite balance between information provision and refusal quality).

**Reranking evaluation.** The reranking study evaluated on Natural Questions, TriviaQA and HotpotQA with precision@k, recall@k, mean reciprocal rank, NDCG and hallucination rate as the standard battery — plus source credibility scores, factual consistency scores and cross-verification rates as the specialised instruments for hallucination reduction.

**Training-robustness instruments.** The distractor-tuning study used the RAFT dataset — query-document pairs with oracle documents, distractor documents and reasoning chains spanning healthcare, legal and scientific literature — measuring F1, precision, recall and BLEU alongside bespoke robustness metrics for performance degradation under document loss and for extracting signal from noisy retrieval sets.

**Multimodal conflict instruments.** The multimodal study proposed aligned text-image-table triples with conflict annotations for training and evaluation, a cross-modality conflict resolution benchmark with ground-truthed resolutions, temporal consistency metrics for time-sensitive coherence, a source credibility evaluation protocol for weighting schemes, and an explainability assessment framework for the quality of conflict resolutions shown to human users.

## Chapter 7 — Routers, Active Retrieval & Agentic RAG

This chapter made retrieval a decision instead of a reflex: routers that send each question where its complexity, its cost line and its structure belong; active retrieval that interrupts the reasoning chain only when confidence breaks; agentic systems that decompose questions and orchestrate subgraphs; and the caching layer that keeps the whole apparatus affordable — closing on the handoff to measurement. This appendix preserves the research foundation beneath that narrative: an annotated guide to the sources this chapter introduced into the book's bibliography, keyed to the numbered entries in the References section, followed by the datasets, metrics and cost instruments the underlying studies used. Sources this chapter shares with earlier chapters are annotated there.

### Annotated sources

**[126] Autonomous Agents Based on Large Language Models: Reasoning Strategies and Multi-Agent Interaction.** The error-propagation citation of the complexity-routing study: routing errors growing non-linearly with question complexity — multi-hop misroutes running three to five times the error rate of single-hop ones — the cascading spread of an early misclassification along a power-law relationship, and the self-improving routing that learns from its own mistakes.

**[127] On the Self-Verification Limitations of Large Language Models on Reasoning and Planning Tasks.** The drift citation of the Self-Route study: reasoning steps lengthening the probability of context drift, the self-verification limits of models on reasoning and planning tasks, and the open-ended-domain generalizability question that shadows every controlled evaluation.

**[128] Agentic Workflows for Improving Large Language Model Reasoning in Robotic Object-Centered Planning.** The false-reliability citation: knowledge-base errors propagating into confident wrong answers in medical and legal deployments, and the limits of recursive self-improvement — memory organization and failure attribution — that keep error propagation from fixing itself.

**[129] Language Agent Tree Search Unifies Reasoning Acting and Planning in Language Models.** The unifying-architecture citation of the mid-chain study: language agent tree search bringing reasoning, acting and planning under one framework, with statistically significant improvements over fixed pipelines — the baseline against which Search-o1's pause-reason-search-resume evidence is read.

**[130] Inner Monologue: Embodied Reasoning through Planning with Language Models.** The embodied-planning citation shared by the mid-chain and deep-research sections: planning with language models at a finer reasoning granularity than answer-at-every-step designs, and the single-agent planning integration the budget-constrained deep-research evaluation builds on.

**[131] DeepStress: Stress-Testing Deep Search Agents.** The stress-testing citation of the mid-chain study: deep search agents pushed past their comfort zones, mid-chain recovery behaviour and its overhead, and the robustness lens that mid-chain intervention owes its evidence to.

**[132] Reasoning with Language Model is Planning with World Model.** The planning-with-world-model citation: reframing reasoning as planning against an explicit world model, with benchmarks spanning mathematical problem solving and planning tasks — the evidence that mid-chain search inherits rather than re-derives.

**[133] Monte Carlo Planning with Large Language Model for Text-Based Game Agents.** The game-agent planning citation: Monte Carlo planning with large language models for text-based game agents, the generalizability and efficiency direction the mid-chain search record points toward.

**[134] Research on Memory Management and Dynamic Reasoning Methods for Intelligent Agents Based on Large Language Models.** The memory-bias citation: memory management and dynamic reasoning for agent architectures, and the search bias that accumulated memory induces in mid-chain retrieval decisions.

**[135] NavGPT: Explicit Reasoning in Vision-and-Language Navigation with Large Language Models.** The multimodal-navigation citation: explicit reasoning in vision-and-language navigation, the multimodal horizon that mid-chain search is expected to cross.

**[136] Schema-Guided Scene-Graph Reasoning Based on Multi-Agent Large Language Model System.** The scene-graph citation of the agentic-frameworks study: schema-guided scene-graph reasoning inside a multi-agent LLM system — the multi-agent module case the subgraph strategies of Section 7.9 draw their structure from.

**[137] LRPLAN: A Multi-Agent Collaboration of Large Language and Reasoning Models for Planning with Implicit & Explicit Constraints.** The constrained-planning citation of the deep-research study: language and reasoning models collaborating under implicit and explicit constraints — the planning discipline behind the budget-constrained single-agent evaluation of Section 7.10.

**[138] Theory of Mind for Multi-Agent Collaboration via Large Language Models.** The role-allocation citation: theory of mind enabling multi-agent collaboration — the evidence behind the orchestration debate over who does what in multi-agent retrieval.

**[139] BitDecoding-FP4: Native FP4 KV Cache Decoding via Algorithm-System Co-Design.** The KV-quantization citation of the caching pair: native FP4 key-value cache decoding through algorithm-system co-design — the memory-level companion of semantic caching's efficiency case.

**[140] QuantStream3D: Geometry-Aligned Low-Bit KV Cache Quantization for Streaming Visual Geometry Transformers.** The geometry-aligned quantization citation: low-bit KV-cache quantization for streaming visual geometry transformers — the quantization frontier the caching layer inherits.

**[141] ESSI: Computationally Efficient Semantic Search for Sparse Autoencoder Concepts.** The efficient-matching citation of the caching pair: computationally efficient semantic search over sparse-autoencoder concepts — the machinery behind dynamic threshold adjustment and the matching layer of Section 7.11.

**[142] GPTCache: An Open-Source Semantic Cache for LLM Applications Enabling Faster Answers and Safer Inference.** The semantic-cache citation: the open-source semantic cache whose premise — exact text matching fails to capture the semantic equivalence of differently phrased questions — opens the caching section, and whose quantitative record of up to 40-60% savings in high query-similarity scenarios anchors it.

**[143] Evolving Infra: Agent-Adaptive LLM Serving at Scale.** The agent-adaptive serving citation: infrastructure that adapts to agent workloads at scale — the dynamic-adjustment and deployment direction the caching section closes on.

### Datasets and evaluation metrics

**Routing benchmarks.** The complexity-routing study evaluated through the mmRAG modular benchmark (efficiency gains surfacing when routing is optimized per question complexity across text, tables and knowledge graphs), the TRIO framework's task-refinement efficiency metrics comparing full pipelines against optimized routing, CommunityKG-RAG fact-checking accuracy across complexity levels, enterprise knowledge-graph cost-and-accuracy maintenance, IoT resource-utilization trade-offs, and educational metrics for learning-outcome preservation — while flagging the field's lack of standardized benchmarks that assess routing accuracy across complexity levels. The structural-routing study added the StructRAG Benchmark (10,000+ questions across multiple domains with annotated optimal structural representations), a multi-hop question-answering dataset requiring cross-document integration, structural routing accuracy (the share of questions for which the router selects the optimal structure), retrieval Precision@K at K=1,3,5,10 for structured versus flat retrieval, factual consistency and temporal consistency scores, and community-detection quality metrics for knowledge graphs.

**Active-retrieval cost instruments.** The selective-retrieval study priced its savings operationally: retrieval operations reduced 40-60% against retrieve-at-every-step baselines with quality losses held to 2-5%, per-operation dollar costs — a deployment where $0.10 operations against a $1.00 budget cap retrieval at ten operations per query — million-token monthly volumes, and the six-figure infrastructure bill the budget-control loop exists to cap. The self-reflection study priced the same territory honestly: self-reflection inference raising generation time 40-60% over baseline models, FLARE adding 20-30% through continuous monitoring and frequent operations, and early hybrid configurations cutting computational overhead by up to 30% against pure DRAGIN at comparable quality.

**Mid-chain search evaluation.** The mid-chain study read Search-o1's evidence against language-agent-tree-search baselines with statistically significant improvements, citing performance benchmarks across mathematical problem solving, planning tasks and complex question answering as the record of genuine reasoning improvement rather than pipeline arithmetic.

**Decomposition benchmarks.** The decomposition study's numbers quantify the integration gap and the trade: models reaching 95% accuracy on individual sub-questions but 65% on the fully integrated problem; ReAct demonstrating 78% accuracy on complex reasoning against Self-Ask's 65%, with the difference attributed to course correction; IRCoT achieving 82% with errors concentrated in the initial reasoning phase; and Self-Ask requiring 40% fewer computational resources than ReAct — the efficiency-versus-robustness trade the vulnerability analysis turns on.

**Deep-research efficiency instruments.** The deep-research study measured the retrieval phase consuming 60-70% of processing time and token consumption, and sparse, targeted reading reducing token consumption by up to 70% while maintaining or improving evidence quality — evaluated under budget-constrained single-agent conditions against more resource-intensive multi-agent alternatives.

**Depth and caching instruments.** The adaptive-depth study measured computational overhead reduced by up to 40% while maintaining or improving answer accuracy for certain query types. The caching pair measured similarity thresholds on a normalized scale — the 0.7-0.8 sweet spot where hit rates and relevance risk balance, the 0.7-0.9 band of the precision trade-off, up to 40-60% reduction in high query-similarity scenarios, and query embedding dimensionality typically ranging 768-1536 — the instruments that make a caching claim falsifiable.
