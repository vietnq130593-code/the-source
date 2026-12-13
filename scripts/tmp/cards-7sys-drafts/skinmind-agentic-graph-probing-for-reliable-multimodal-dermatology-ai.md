# SkinMind: Agentic Graph Probing for Reliable Multimodal Dermatology AI

![Conceptual illustration of an orchestrator agent probing a multimodal dermatology knowledge graph across text and visual evidence](/images/articles/skinmind-agentic-graph-probing-for-reliable-multimodal-dermatology-ai/cover.png)


## Context and Problem: One-Shot Retrieval Cannot Serve Clinical Evidence

Reliable dermatology AI requires access to verifiable evidence distributed across heterogeneous textual and visual sources: clinical guidelines, textbook chapters, and image atlases that never live in one corpus [1]. Conventional retrieval-augmented generation, however, typically relies on one-shot retrieval from flat corpora, retrieving once, ranking once, and generating once. SkinMind, a multimodal agentic RAG framework introduced by Jing Hao and colleagues in November 2026, begins from the three limitations that follow: one-shot flat retrieval cannot adapt retrieval granularity to the question, cannot explore multi-hop relations across evidence, and cannot integrate multimodal clinical evidence into a single verified context [1].

The clinical stakes make these limitations concrete. A lesion question may need the atlas stream, a symptom question the clinical-text stream, and a management question both, with the path from finding to guideline running through several relational hops. A pipeline that retrieves a fixed number of flat chunks per query, regardless of what the query needs, will under-serve exactly the questions where evidence selection is the diagnosis.

## Retrieval as Iterative Interaction Between an Orchestrator and a Graph

SkinMind's organizing decision is to make retrieval an iterative interaction between an orchestrator, a policy model, and a graph environment [1]. The orchestrator does not call a single search function; it acts on the graph through eight hierarchical graph-probing tools [1]. Progressively, the orchestrator identifies relevant entities, inspects node-level information, traverses relations and paths, and retrieves source-text and visual evidence [1].

This is a progressive-disclosure design: each tool call reveals a little more of the graph's structure around the current focus, and the next call is chosen in light of what was just seen [1]. The design lets the model adaptively determine the retrieval modality, whether the next useful evidence is textual or visual, the exploration direction, and the evidence granularity, coarse to fine, while constructing a query-specific evidence subgraph as the trace of its own exploration [1]. The final answer is generated over that assembled subgraph, so the evidence supporting it is inspectable rather than implicit in a ranked list.

## SkinMind-KG: The Graph Environment

The graph environment is SkinMind-KG, constructed from a 62-million-token corpus of dermatology guidelines and textbooks together with 423,000 images, guided by a dermatologist-informed schema and a conflict-resolution mechanism [1]. The resulting graph contains over 1.0 million nodes and 2.0 million edges, unifying textual, relational, and visual evidence for retrieval in a single traversable structure [1].

The schema decision matters for the probing tools to be usable: an LLM orchestrator can only call meaningful tools if the graph's node and relation types reflect how dermatological reasoning actually moves, from finding to location to differential to guideline. The conflict-resolution mechanism addresses a subtler requirement of clinical corpora: when sources disagree, the graph must record the disagreement rather than silently averaging it, because a downstream answer that cannot see the conflict cannot be reliable evidence-based reasoning [1].

## Evidence: Six Benchmarks, Two Policy Models

The evaluation covers six dermatology visual question answering benchmarks and two policy-model settings [1]. Across them, SkinMind improves the average score over direct answering, answering without retrieval, by 8.70 points with GPT-5.4-mini as the policy model and 8.89 points with Gemini-2.5-Flash, while consistently outperforming competing RAG methods [1].

Two aspects of the evaluation deserve emphasis. The improvement is measured over direct answering, so the gain is attributable to evidence seeking itself, not to a stronger generator; and it is shown across two different policy models from different families, so the agentic probing procedure is not an artifact of one model's tool-use habits [1]. The consistent outperformance of competing RAG methods across the six benchmarks indicates the adaptive multi-hop retrieval is earning its overhead relative to one-shot pipelines on questions whose evidence is genuinely distributed.

The paper is a 35-page preprint, listed in November 2026 with code and a project page associated with the submission [1]. Per-benchmark breakdowns, latency per probe cycle, and token costs are reported at full-paper depth rather than in the abstract, so the operational budget of an eight-tool probing loop is quantified in the source document rather than in this digest [1].

## The Routing Exhibit: Weighting Visual Against Textual Evidence Per Query

For retrieval system design, SkinMind is the working example of dynamic reweighting driven by query features taken to its logical endpoint. Where weighted fusion assigns static or slowly adapted weights to evidence streams, the agentic loop makes the weighting per-query and per-step: the atlas stream rises when the question is a lesion question, the clinical-text stream when it is a symptom question, and the orchestrator revisits the balance as evidence accumulates [1].

The progressive-disclosure design is also the answer to the cost objection such a loop invites. A probing loop that could not bound its own exploration would be unaffordable; hierarchical tools that move from entity identification to node inspection to relation traversal mean the loop naturally walks from cheap broad calls to a few expensive targeted ones, and the query-specific subgraph it leaves behind is exactly the compressed evidence record that a later query on the same topic could reuse [1].

## The Probing Loop in Practice

Walk a lesion question through the framework to see the loop earn its structure. The policy model receives the question and the tool interface, and its first calls identify the relevant entities in the graph, the finding the question names and its anatomical location [1]. Node-level inspection follows, revealing what the dermatologist-informed schema attaches to those entities: guideline text at the node, related findings, image regions where visual evidence lives [1]. Because the question is visual in character, the orchestrator routes the next call toward retrieval of source-text and visual evidence, pulling the atlas material through the graph's unified index rather than through a separate vision pipeline [1]. If the initial evidence underdetermines the answer, relation and path traversal extends the subgraph toward differentials or management guidance, the multi-hop moves that one-shot retrieval cannot make at all [1]. The loop terminates when the orchestrator judges the assembled query-specific evidence subgraph sufficient, and the answer is generated over it, with every claim traceable to nodes the model itself selected [1].

Contrast this with the same question served by one-shot flat retrieval: a fixed number of chunks is pulled by similarity, whatever their modality or completeness, and the model must compensate with generation-side reasoning for whatever the single retrieval pass missed. The +8.70 and +8.89 point improvements over direct answering measure exactly this difference, between evidence sought adaptively and evidence not sought at all, across six benchmarks and two policy models [1].

## Limitations and Boundary Conditions

The framework's boundary conditions follow from its architecture. It presumes a domain where a dermatologist-informed schema and a multimodal knowledge graph of this scale can be built, which is a substantial offline investment before any query is served, and the reported graph is dermatology-specific [1]. Its online cost is an orchestration loop of LLM tool calls rather than a single retrieval call, so the latency profile differs in kind from one-shot RAG, a trade the evaluation scores justify only on question distributions where evidence is genuinely distributed and multimodal [1]. And the reliability claim is anchored in verifiable evidence trails, so the system's trustworthiness depends on the SkinMind-KG conflict-resolution mechanism keeping the graph's clinical content honest, a dependency the authors address in construction but which any deployed variant must maintain [1].

For domains with heterogeneous textual and visual evidence and questions that hop between them, SkinMind is the evidence that retrieval itself can be an agent, and that the graph, not the ranked list, is the right environment for such an agent to act on.
