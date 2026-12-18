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
