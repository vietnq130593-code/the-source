# Talk2Doc: Weighted Knowledge Graphs for Patient Question Answering in Medical RAG

![Conceptual illustration of a weighted knowledge graph connecting patient questions to clinical issues for precise retrieval](/images/articles/talk2doc-weighted-knowledge-graphs-for-patient-question-answering-systems/cover.png)


## Context and Problem: Structured Patient Dialogues Treated as Flat Text

Effective retrieval in patient question-answering systems is essential for addressing complex medical and healthcare inquiries. The systems that handle such inquiries typically route them through retrieval-augmented generation over large language models, but the raw material these systems retrieve from is not ordinary prose: it is historical dialogues and issue-tracking tickets accumulated over long service histories [1]. Talk2Doc, a patient question-answering system introduced by Asad Khan and colleagues at the Twenty-First International Conference on Intelligent Computing held in Ningbo in July 2025, begins from the observation that traditional RAG methods treat this material as unstructured text, overlooking critical intra-issue structures and inter-issue relationships [1].

The distinction matters clinically. Within a single ticket, the exchange between patient and agent has an internal structure: a symptom report, a clarification, a resolution. Across tickets, patients' issues relate to each other, the same underlying condition surfacing in different phrasings at different times. Flattening these structures into isolated text chunks fragments exactly the context that determines whether an answer is medically coherent [1]. The result, the authors note, is reduced contextual relevance and accuracy of generated responses.

## From Patient Questions to a Weighted Knowledge Graph

Talk2Doc constructs a weighted knowledge graph directly from patient questions, and the weighting is the design decision that carries the system [1]. The graph preserves both the intra-issue structures inside each interaction and the inter-issue relationships across interactions, and it assigns edge weights that record how strongly pieces of evidence relate to each other rather than treating all connections as equal [1].

This gives the retrieval layer a graded map of the corpus. A query about a symptom can pull the subgraph around that symptom, the issue nodes most strongly connected to it, and their attendant dialogue fragments, rather than a bag of separately similar chunks. Retrieval through this structured clinical source achieved 34 percent higher accuracy than general text retrieval on symptom-related queries [1]. The routing behaviour is the clinically important part: per-query weight adjustment means the same fusion interface serves the question that needs the structured stream more heavily, which is precisely the regime where uniform fusion under-serves the query.

## Subgraph Retrieval and Generation

The online pipeline follows the graph it built. For each incoming question, Talk2Doc retrieves the relevant subgraphs from the weighted knowledge graph, assembles the retrieved structural context, and generates the answer with an LLM over that context [1]. Because the subgraph carries explicit relationships between the entities in play, the generation stage receives contextually aware evidence instead of loosely ranked fragments, which is how the system mitigates the drawbacks of fragmented text representations [1].

By prioritizing semantic relationships among medical entities, the system refines retrieval performance and sustains high-quality responses [1]. The authors also position Talk2Doc as scalable across diverse medical domains and languages, so the design is not pinned to one specialty's ontology [1].

## Evaluation: Retrieval Metrics and Generation Metrics Together

The evaluation is notable for measuring both halves of the pipeline with the metrics native to each half [1]. Retrieval quality is scored with the standard ranked-retrieval metrics, NDCG at multiple cutoffs, Recall at multiple cutoffs, and mean reciprocal rank, which together test whether the right evidence lands early, whether it is present at all, and whether the top position is reliable. Generation quality is scored with BLEU, METEOR, and ROUGE, the text-generation family that tests whether the produced answers preserve the content of the reference answers [1].

Across this battery, the authors report that Talk2Doc significantly outperforms existing approaches, improving answer accuracy while maintaining the structural integrity of patient dialogue information [1]. The structural-integrity claim is the one that separates this system from ordinary medical RAG: the evaluation is designed so that a system that discards the graph structure cannot fully succeed on it, because the reference answers depend on relationships that flat retrieval tends to lose.

## Why Weighting, Specifically, Is the Contribution

The weighted-fusion argument generalizes well beyond healthcare. Uniform fusion methods, whether rank-based or score-based, implicitly assert that all sources or all evidence relations deserve equal standing. Talk2Doc is a concrete, measured counterexample in a domain where the stakes are clinical: when one source of evidence, the structured clinical knowledge graph, is demonstrably more reliable for a class of queries, symptom-related questions above all, giving it uniform weight wastes exactly the queries where structure decides correctness [1]. The 34 percent accuracy gap between structured and general text retrieval on symptom-related queries is the empirical anchor for that position.

The design also anticipates the multi-source setting that later fusion systems face. Because the graph encodes graded relationship strengths, per-query weight adjustment is a property of the representation rather than an add-on router, and the retrieval stage can shift emphasis without a separate routing model.

## The Two Phases: Building the Graph, Then Probing It

The system's division of labor is clean and worth naming. At index time, Talk2Doc constructs the weighted knowledge graph from the corpus of patient questions and their resolution histories, preserving intra-issue structures within each exchange and inter-issue relationships across them, and encoding graded edge weights that record how strongly pieces of evidence relate [1]. This is the expensive structural pass, and it runs once per corpus revision. At query time, the pipeline is comparatively light: the incoming patient question is matched against the graph, the relevant subgraphs are retrieved, and the assembled structural context is handed to the LLM for generation [1]. The graph's weights do the per-query routing work at retrieval time, so no separate routing model needs to be trained or consulted [1].

## What the Metric Battery Actually Tests

The evaluation's dual design deserves unpacking, because each metric family tests a different failure mode. NDCG at multiple cutoffs tests whether the truly relevant subgraph elements rank early, which is where a weighted graph earns its keep against flat similarity. Recall at multiple cutoffs tests whether the right evidence is present at all, which the inter-issue relationships serve by pulling in the records that a flat search would leave behind as too dissimilar in wording. Mean reciprocal rank tests whether the top position is reliable, the property that matters when a clinical answer depends on the single best-matched prior issue [1]. On the generation side, BLEU, METEOR, and ROUGE test whether the produced answers preserve the reference answers' content, which is the structural-integrity claim in measurable form: a system that fragments dialogue structure can still retrieve well, but its generated answers drift from the references in ways these metrics surface [1]. Scoring both halves is what allows the authors to attribute the improvement to retrieval through structure rather than to generation fluency [1].

## Limitations and Boundary Conditions

The reported evidence has boundaries that a deployed system should respect. The evaluation metrics are retrieval and generation metrics on the system's question corpus, with the 34 percent figure specifically on symptom-related queries, so questions outside that class, administrative or billing inquiries for instance, do not necessarily enjoy the same structured advantage. The published abstract does not report latency, token cost, or knowledge-graph construction time, so the operational budget of building and maintaining the weighted graph at institutional scale remains unquantified in the source [1]. And as with any graph-first medical system, the graph's quality bounds the answer quality, an issue the paper flags as the structural integrity being maintained only while the underlying graph is well-formed [1].

For retrieval system design, Talk2Doc is the weighted-fusion anchor case: it demonstrates, with clinical measurements, that retrieval through a structure-aware weighted source outperforms general text retrieval precisely on the query class that structure serves, and that the right fix for fragmented domain context is to build the structure in at indexing time rather than to hope flat retrieval recovers it at query time.
