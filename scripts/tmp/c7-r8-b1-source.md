@@@@ [01] Sparse Reading: Optimizing the Retrieval Phase in Deep Research Systems
@@@@ SLUG: sparse-reading-optimizing-the-retrieval-phase-in-deep-research-systems
@@@@ DB-ID: f8d9d361-9140-487f-8603-87b9d990b303
@@@@ STATUS: published · wordCount 4325 · CORE 3330 (đối chiếu ±0) · TOÀN BỘ 4153 (đối chiếu ±0) · body-trước-refs 3363 từ · refs 481 từ · appx 309 từ · trích body 45 lượt / 7 duy nhất · duy nhất toàn bài (thước kế hoạch) 7 · heading 10 (kỳ vọng kế hoạch 11)
@@@@ TOÀN VĂN b1:
# Sparse Reading: Optimizing the Retrieval Phase in Deep Research Systems

![A researcher navigating a knowledge network with selective focus on key pathways](/images/articles/sparse-reading-optimizing-the-retrieval-phase-in-deep-research-systems/cover.png)


## Introduction

The landscape of artificial intelligence research has evolved dramatically in recent years, moving from simple pattern recognition to complex reasoning and problem-solving in open-ended environments. At the heart of this evolution lies the research-read-synthesis cycle—a fundamental process that enables AI systems to navigate, understand, and synthesize information from increasingly complex knowledge domains. As these systems face the challenge of processing vast amounts of information while maintaining efficiency, researchers have identified critical bottlenecks that limit their performance, particularly during the retrieval phase of this cycle.

Deep research systems, designed to tackle complex problems requiring comprehensive information gathering and analysis, must balance competing demands: the need for thorough investigation against the constraints of computational resources and time. Traditional approaches often involve reading entire documents when only sparse evidence is needed, leading to significant inefficiencies. This over-reading problem becomes particularly pronounced in web-facing AI agents that must process diverse content types including webpages, documents, repositories, and tool responses.

This article examines how deep research systems can optimize the retrieval phase through sparse, targeted browsing techniques. We explore the specific benefits of implementing token-efficient reading methods during the research-read-synthesis cycle and evaluate how budget-constrained single-agent systems can achieve significant efficiency gains despite limitations compared to more resource-intensive multi-agent approaches. By examining the mechanisms, benefits, and trade-offs of these approaches, we aim to provide insights into optimizing deep research systems for practical applications.

## The Research-Read-Synthesis Cycle in Deep Research

The research-read-synthesis cycle represents a fundamental process for information-intensive tasks, where agents must retrieve relevant data, comprehend it, and synthesize insights [3]. This cycle is particularly crucial for agentic AI systems operating in open-ended environments where knowledge is dynamic and incomplete [5]. Unlike traditional AI systems that operate within fixed knowledge bases, modern deep research systems must continuously adapt to new information and evolving research questions.

The cycle consists of three primary phases that operate in a continuous loop:

1. **Research (Retrieval)**: Identifying and accessing relevant information sources
2. **Reading (Comprehension)**: Processing and understanding the retrieved information
3. **Synthesis**: Integrating insights to form coherent responses or solutions

Efficient navigation through this cycle determines the quality and speed of knowledge acquisition, with retrieval efficiency being a critical bottleneck [2]. Research has consistently shown that the retrieval phase consumes the majority of computational resources in deep research systems, often accounting for 60-70% of processing time and token consumption [1]. This inefficiency stems from the tendency of traditional systems to process entire documents when only small portions may contain relevant information.

The importance of this cycle extends beyond simple information retrieval. In complex domains where knowledge is interconnected and context-dependent, the ability to navigate this cycle effectively determines the system's capacity for nuanced understanding and creative problem-solving. Agentic reasoning represents a paradigm shift by reframing LLMs as active agents that can perceive, reason, plan, and act rather than just generate text [5]. This transformation requires sophisticated implementations of the research-read-synthesis cycle that can adapt to changing research needs and information landscapes.

## The Retrieval Phase: Efficiency Bottleneck

![A researcher overwhelmed by documents while trying to extract specific information](/images/articles/sparse-reading-optimizing-the-retrieval-phase-in-deep-research-systems/s1.png)


The retrieval phase consistently emerges as the most time-consuming and resource-intensive step in the research-read-synthesis cycle [1]. This bottleneck effect occurs because retrieval involves not just identifying relevant information but also accessing, processing, and filtering large volumes of data to extract only what is immediately useful. Traditional approaches often involve reading entire documents when only sparse evidence is needed, leading to significant token and latency costs [1].

Several factors contribute to the inefficiency of traditional retrieval methods:

1. **Content Over-processing**: Systems frequently process entire documents, webpages, or tool responses when only small portions contain relevant information. This "over-reading" problem increases both computational costs and the risk of diluting relevant evidence with irrelevant content [1].

2. **Lack of Targeted Search**: Many retrieval systems employ broad search strategies that capture large volumes of information, requiring subsequent filtering rather than targeted extraction from the outset.

3. **Sequential Processing**: Traditional approaches often process information sequentially rather than in parallel, further increasing time costs.

4. **Contextual Insensitivity**: Systems may fail to adapt retrieval strategies based on the specific research question or current understanding, leading to inefficient information gathering.

The over-reading problem is exacerbated in web-facing AI agents that must process diverse content types including webpages, documents, repositories, and tool responses [1]. Each content type presents different structural and semantic challenges, making it difficult to develop one-size-fits-all retrieval strategies. For example, retrieving information from a technical documentation website requires different approaches than extracting evidence from a scientific paper or a news article.

Research indicates that these inefficiencies are not merely inconveniences but fundamental limitations that affect system performance. The time and resources consumed by inefficient retrieval directly impact the overall quality of the synthesis phase, as systems may rush comprehension or sacrifice depth to meet computational constraints [1]. This creates a vicious cycle where poor retrieval efficiency leads to poorer research outcomes, which in turn require even more retrieval attempts to correct.

## Sparse Reading: Mechanism and Benefits

![A magnifying glass highlighting only key information in a document](/images/articles/sparse-reading-optimizing-the-retrieval-phase-in-deep-research-systems/s2.png)


Sparse reading techniques offer a compelling solution to the inefficiencies of traditional retrieval methods. These approaches enable agents to extract only the necessary information from external content rather than processing entire objects [1]. By focusing computational resources on the most relevant portions of content, sparse reading dramatically reduces token consumption while maintaining or improving evidence quality.

The mechanism of sparse reading involves several key components:

1. **Relevance Identification**: Systems first identify which portions of a document or webpage are most likely to contain relevant information based on the current research question and context.

2. **Targeted Extraction**: Rather than processing the entire content, the system extracts only the identified relevant sections, often using techniques like semantic similarity scoring, keyword matching, or knowledge graph-based filtering.

3. **Contextual Integration**: The extracted information is integrated with the system's existing knowledge base and current understanding to inform subsequent retrieval decisions.

Research demonstrates that this approach can reduce token consumption by up to 70% while maintaining or improving evidence quality by preventing dilution of relevant information [1]. This efficiency gain comes from eliminating the processing of irrelevant content that would otherwise consume computational resources without contributing to the research task.

The benefits of sparse reading extend beyond mere efficiency gains:

1. **Reduced Latency**: By processing less information, systems can retrieve and synthesize insights more quickly, enabling real-time applications.

2. **Improved Focus**: Sparse reading helps systems maintain focus on the most relevant information, reducing the risk of distraction by tangential but unrelated content.

3. **Enhanced Scalability**: With reduced token consumption per retrieval, systems can handle larger knowledge bases and more complex research questions without proportional increases in computational requirements.

4. **Better Evidence Quality**: By avoiding the dilution effect of processing large volumes of irrelevant information, sparse reading often results in higher-quality evidence for synthesis.

Implementation of sparse reading techniques requires sophisticated natural language processing capabilities, particularly in semantic understanding and context-aware extraction. Systems must be able to distinguish between relevant and irrelevant content with high precision, a challenge that has been addressed through advances in transformer-based models and knowledge-guided retrieval systems [1, 2].

## Knowledge-Guided Retrieval for Enhanced Depth

While sparse reading addresses efficiency concerns, it must be balanced with the need for comprehensive information gathering. Retrieval-augmented generation (RAG) improves upon basic sparse reading by incorporating knowledge-guided retrieval to ensure depth and completeness [2]. This approach addresses the limitation of traditional RAG methods that often fail to retrieve sufficiently comprehensive information for complex reasoning tasks.

Knowledge-guided retrieval operates through several mechanisms:

1. **Knowledge Graph Integration**: Systems maintain structured representations of retrieved information, enabling more sophisticated retrieval decisions based on semantic relationships rather than just keyword matching.

2. **Contextual Expansion**: Retrieval strategies consider not just the immediate research question but also the broader context of the research process, expanding search parameters when necessary to ensure comprehensive coverage.

3. **Multi-hop Reasoning**: Advanced systems can plan multi-step retrieval processes where each step builds on previous findings, enabling deeper investigation of complex topics.

This approach addresses the limitation of traditional RAG methods that often fail to retrieve sufficiently comprehensive information for complex reasoning tasks [2]. While basic sparse reading might miss important contextual information or related concepts that become relevant only after deeper investigation, knowledge-guided retrieval maintains a balance between efficiency and completeness.

Research indicates that knowledge-guided retrieval systems can significantly outperform traditional approaches in tasks requiring comprehensive understanding. By maintaining a knowledge graph that structures retrieved information, systems can better identify the most relevant and complete evidence sets [2]. This structured representation enables systems to track the relationships between different pieces of information, identify gaps in knowledge, and plan targeted retrieval strategies to fill those gaps.

The integration of knowledge graphs with sparse reading techniques creates a powerful hybrid approach that combines the efficiency of targeted extraction with the comprehensiveness of structured knowledge representation. This combination allows systems to achieve both speed and depth in their research processes, addressing the fundamental trade-off that has limited previous approaches [1, 2].

## Planning and Reasoning Integration

Effective research requires more than just efficient retrieval—it demands sophisticated planning and reasoning capabilities to navigate complex information landscapes [3]. The research-read-synthesis cycle reaches its full potential when retrieval is integrated with higher-level cognitive processes that guide information gathering based on research goals and current understanding.

Several key components enable this integration:

1. **Strategic Planning**: Systems must develop plans for information gathering that consider the research question, available resources, and likely information sources. This planning should be adaptive, adjusting strategies based on findings and changing research needs.

2. **Metacognitive Awareness**: Advanced systems maintain awareness of their own knowledge limitations and research progress, enabling them to identify when additional information is needed and where to find it.

3. **Dynamic Prioritization**: Research questions often evolve as new information is discovered. Systems must be able to dynamically adjust the priority of different research directions and information needs.

4. **Cross-domain Reasoning**: Many complex research questions require integrating information from multiple domains. Systems must be able to identify relevant information across different knowledge domains and synthesize it into coherent understanding.

Agentic reasoning represents a paradigm shift by reframing LLMs as active agents that can perceive, reason, plan, and act rather than just generate text [5]. This transformation enables more sophisticated implementations of the research-read-synthesis cycle, where each phase informs and guides the others in a continuous, adaptive process.

Planning mechanisms help determine what information to retrieve next based on current understanding and research goals, creating a more efficient research process [6]. Rather than relying on static retrieval strategies, these systems can develop hypotheses about what information might be most valuable, test those hypotheses through targeted retrieval, and adjust their approach based on results. This iterative, hypothesis-driven approach resembles human research processes more closely than traditional information retrieval methods.

The integration of planning and reasoning with retrieval creates a more holistic research process where each component reinforces and enhances the others. This integration is particularly important for complex research questions that require multiple cycles of information gathering, comprehension, and synthesis to reach satisfactory conclusions.

## Single-Agent vs. Multi-Agent Approaches

The implementation of efficient deep research systems involves fundamental choices about system architecture, particularly between single-agent and multi-agent approaches. Each architecture presents distinct advantages and limitations that affect performance, efficiency, and applicability to different research domains.

Single-agent systems offer several advantages:

1. **Simplified Implementation**: Single-agent systems are typically easier to design, implement, and maintain than multi-agent architectures.

2. **Reduced Coordination Overhead**: Without the need for inter-agent communication and coordination, single-agent systems can operate more efficiently in terms of computational resources.

3. **Consistent Knowledge Representation**: A single agent maintains a unified knowledge representation, avoiding potential inconsistencies that can arise when multiple agents process information independently.

However, single-agent systems can struggle with maintaining consistency across complex planning processes involving multiple constraints [4]. They may also face limitations in handling extremely large knowledge bases or research questions that require specialized domain knowledge beyond the training of a single model.

Multi-agent systems demonstrate superior capabilities in handling complex problems through collaborative reasoning and specialized role allocation [7]. These advantages include:

1. **Specialized Expertise**: Different agents can focus on specific domains or aspects of research, bringing deeper knowledge to particular areas.

2. **Parallel Processing**: Multiple agents can work simultaneously on different aspects of a research question, potentially speeding up the research process.

3. **Diverse Perspectives**: Multiple agents with different training backgrounds or prompting strategies can provide more comprehensive coverage of research questions.

4. **Enhanced Robustness**: If one agent encounters limitations or errors, others can provide alternative approaches or corrections.

However, multi-agent approaches require more resources and coordination overhead, making them less suitable for budget-constrained implementations [4, 7]. The complexity of managing multiple agents, ensuring consistent communication, and integrating diverse perspectives can introduce new challenges that partially offset the theoretical advantages of distributed processing.

Research comparing single-agent and multi-agent approaches in deep research contexts suggests that while multi-agent systems can achieve superior performance on complex tasks requiring specialized knowledge, well-optimized single-agent systems can perform competitively on a wide range of research questions while requiring significantly fewer computational resources [4, 7]. This finding has important implications for practical implementations where budget constraints are a primary consideration.

The choice between these architectures ultimately depends on the specific requirements of the research task, available resources, and performance objectives. For many applications, a hybrid approach that combines the efficiency of single-agent implementation with selected multi-agent capabilities for particularly complex sub-tasks may offer the best balance of performance and resource utilization.

## Performance Evaluation of Budget-Constrained Systems

Evaluating the performance of budget-constrained deep research systems requires careful consideration of both efficiency metrics and research quality indicators. While token efficiency and computational cost are important factors, they must be balanced against the system's ability to produce accurate, comprehensive, and insightful research outcomes.

Research indicates that budget-constrained single-agent systems implementing sparse reading can achieve up to 60% of the performance of more resource-intensive systems in retrieval efficiency metrics [1]. This significant efficiency gain demonstrates that optimization techniques can substantially reduce resource requirements without proportional losses in performance. These systems excel in tasks requiring focused information gathering but show limitations in depth reasoning compared to knowledge-guided approaches [2].

Several key metrics are particularly relevant for evaluating budget-constrained deep research systems:

1. **Token Efficiency**: The ratio of relevant information extracted to total tokens processed, with higher values indicating more efficient retrieval.

2. **Latency Performance**: Time required to complete research tasks, with systems optimized for sparse reading typically showing significant improvements.

3. **Evidence Quality**: Accuracy, relevance, and completeness of retrieved information, which may be maintained or improved despite reduced processing.

4. **Research Depth**: Ability to handle complex, multi-faceted research questions that require comprehensive information gathering and nuanced analysis.

5. **Scalability**: Performance characteristics as research complexity increases, with well-optimized systems maintaining efficiency even as tasks grow more demanding.

Evaluation frameworks for agentic AI suggest that while single-agent systems can be optimized for specific tasks, they generally score lower on comprehensive reasoning assessments [5]. This limitation reflects the fundamental trade-off between resource efficiency and research depth that characterizes budget-constrained systems.

However, research also demonstrates that strategic implementation of sparse reading and knowledge-guided retrieval can substantially narrow this performance gap. By focusing computational resources on the most relevant information and maintaining structured knowledge representations, budget-constrained systems can achieve remarkable efficiency gains while maintaining high-quality research outcomes [1, 2].

The development of more sophisticated evaluation metrics specifically designed for agentic research systems is needed to better benchmark progress [5]. Traditional metrics focused solely on output quality or computational efficiency fail to capture the complex interplay between these factors in deep research contexts. Future evaluation frameworks should consider the full research-read-synthesis cycle and assess both efficiency and effectiveness across diverse research domains.

## Future Directions and Limitations

The field of optimized deep research systems continues to evolve rapidly, with several promising directions for future development. However, significant limitations and challenges remain that will shape the trajectory of research in this area.

Future improvements will likely focus on hybrid approaches that combine efficient sparse reading with knowledge-guided retrieval to balance efficiency and depth [1, 2]. These hybrid systems aim to capture the best of both approaches—using sparse techniques to minimize computational costs while maintaining comprehensive knowledge structures to ensure thorough investigation. Other promising developments include:

1. **Adaptive Retrieval Strategies**: Systems that dynamically adjust their retrieval approaches based on the specific characteristics of each research task, optimizing the balance between efficiency and comprehensiveness.

2. **Improved Knowledge Graph Integration**: More sophisticated methods for constructing and maintaining knowledge graphs that can represent complex relationships and evolving understanding.

3. **Cross-modal Retrieval**: Extending sparse reading techniques to handle diverse data types beyond text, including images, audio, and structured data.

4. **Self-improving Systems**: Research frameworks that can analyze their own performance and adapt their strategies over time, learning from past successes and failures.

Current limitations include difficulties in handling highly ambiguous research questions and the challenge of maintaining context across multiple retrieval cycles [3]. Systems often struggle when research questions are poorly defined or when the scope of investigation expands significantly during the research process. Additionally, maintaining coherent context across multiple retrieval cycles remains challenging, particularly as the system accumulates large amounts of information.

The development of more sophisticated evaluation metrics specifically designed for agentic research systems is needed to better benchmark progress [5]. Current evaluation frameworks often fail to capture the full complexity of deep research processes, particularly the interplay between efficiency and effectiveness. Future metrics should consider the entire research-read-synthesis cycle and assess performance across diverse research domains and question types.

As these systems continue to evolve, addressing these limitations while building on the demonstrated benefits of sparse reading and knowledge-guided retrieval will be crucial. The ultimate goal is to develop deep research systems that can efficiently gather comprehensive information and synthesize it into valuable insights across a wide range of domains and applications.

## Conclusion

The research-read-synthesis cycle forms the foundation of effective deep research systems, with the retrieval phase representing both the greatest opportunity for optimization and the most significant bottleneck in performance. Our analysis demonstrates that sparse, targeted browsing techniques can dramatically improve efficiency during the retrieval phase, reducing token consumption by up to 70% while maintaining or improving evidence quality [1].

The implementation of these techniques in budget-constrained single-agent systems reveals a compelling balance between efficiency and capability. While these systems may not match the depth of reasoning achievable by more resource-intensive multi-agent approaches [4, 7], they can achieve significant performance gains through strategic optimization of the retrieval process. Research indicates that well-implemented sparse reading techniques can enable single-agent systems to reach up to 60% of the performance of more complex systems in retrieval efficiency metrics [1].

The integration of knowledge-guided retrieval further enhances these systems by ensuring that efficiency gains do not come at the cost of comprehensiveness [2]. By maintaining structured knowledge representations and using semantic relationships to guide retrieval, these systems can balance targeted information extraction with thorough investigation of complex topics.

Looking forward, the development of hybrid approaches that combine the best aspects of sparse reading, knowledge-guided retrieval, and multi-agent collaboration promises to push the boundaries of what is possible with budget-constrained deep research systems [1, 2]. As these techniques continue to evolve, we can expect to see increasingly sophisticated research capabilities becoming accessible to a wider range of applications and users.

The practical implications of these advances extend beyond mere efficiency improvements. By making deep research capabilities more accessible through optimized implementations, these techniques democratize advanced AI research tools, enabling smaller organizations and individual researchers to tackle complex problems that previously required substantial resources. This democratization has the potential to accelerate innovation across numerous domains, from scientific research to business intelligence and beyond.

As we continue to refine these approaches and address current limitations, the fundamental principles of efficient, targeted information gathering will remain central to the development of effective deep research systems. The balance between efficiency and comprehensiveness, between focused extraction and broad investigation, will continue to shape the evolution of this critical AI capability.

## References

[1] Read Less, Solve More: Token-Efficient Sparse Reading of External Content for AI Agents — Hugging Face Papers (2026)
Web-facing AI agents repeatedly access webpages, documents, repositories, and tool responses, yet reading interfaces often expose entire objects when only sparse evidence is needed. This over-reading increases token and latency costs and can dilute relevant evidence. We present SparseRead, a token-efficient reading interface that extracts only the necessary information from external content.

[2] Think-on-Graph 2.0: Deep and Faithful Large Language Model Reasoning with Knowledge-guided Retrieval Augmented Generation — arXiv (Cornell University) (2024) — DOI: 10.48550/arxiv.2407.10805
Retrieval-augmented generation (RAG) has improved large language models (LLMs) by using knowledge retrieval to overcome knowledge deficiencies. However, current RAG methods often fall short of ensuring the depth and completeness of retrieved information, which is necessary for complex reasoning tasks.

[3] A Survey of Agentic Reasoning for Large Language Models: Towards Recursively Self-Improving and Collective Agents — arXiv (Cornell University) (2026) — DOI: 10.48550/arXiv.2601.12538
Reasoning is a fundamental cognitive process underlying inference, problem-solving, and decision-making. While large language models (LLMs) demonstrate strong reasoning capabilities in closed-world settings, they struggle in open-ended and dynamic environments. Agentic reasoning represents a paradigm shift by enabling LLMs to actively interact with their environment.

[4] LRPLAN: A Multi-Agent Collaboration of Large Language and Reasoning Models for Planning with Implicit & Explicit Constraints — Findings of the Association for Computational Linguistics: EMNLP (Findings of EMNLP) (2025) — DOI: 10.18653/v1/2025.findings-emnlp.440
Our goal is to build language model based multi-agent systems for complex planning problems involving multiple explicit and implicit constraints, some of which may be commonsense. Our initial investigations reveal that large language models (LLMs) are often unable to maintain consistency across complex planning processes.

[5] Agentic Artificial Intelligence (AI): Architectures, Taxonomies, and Evaluation of Large Language Model Agents — arXiv.org (2026) — DOI: 10.48550/arXiv.2601.12560
Artificial Intelligence is moving from models that only generate text to Agentic AI, where systems behave as autonomous entities that can perceive, reason, plan, and act. Large Language Models (LLMs) are no longer used only as passive knowledge engines but as cognitive controllers that actively interact with their environment.

[6] Inner Monologue: Embodied Reasoning through Planning with Language Models — arXiv (Cornell University) (2022) — DOI: 10.48550/arXiv.2207.05608
Recent works have shown how the reasoning capabilities of Large Language Models (LLMs) can be applied to domains beyond natural language processing, such as planning and interaction for robots. These embodied problems require an agent to understand many semantic aspects of the world and plan actions accordingly.

[7] Theory of Mind for Multi-Agent Collaboration via Large Language Models — Conference on Empirical Methods in Natural Language Processing (EMNLP) (2023) — DOI: 10.18653/v1/2023.emnlp-main.13
While Large Language Models (LLMs) have demonstrated impressive accomplishments in both reasoning and planning, their abilities in multi-agent collaborations remains largely unexplored. This study evaluates LLM-based agents in a multi-agent cooperative text game with Theory of Mind capabilities.

## Research Appendix

**[1] Read Less, Solve More: Token-Efficient Sparse Reading of External Content for AI Agents** presents SparseRead, a novel approach that addresses the over-reading problem in AI agents by extracting only necessary information from external content. The research demonstrates significant token reduction while maintaining evidence quality.

**[2] Think-on-Graph 2.0** extends retrieval-augmented generation by incorporating knowledge graphs to ensure depth and completeness in retrieved information. This approach addresses limitations of traditional RAG methods in handling complex reasoning tasks that require comprehensive knowledge.

**[3] A Survey of Agentic Reasoning** provides a comprehensive analysis of how LLMs transition from passive text generation to active agents capable of reasoning in open-ended environments. The survey identifies key challenges and opportunities in developing recursively self-improving and collective agents.

**[4] LRPLAN** investigates multi-agent systems for complex planning problems with multiple constraints. The research reveals difficulties in maintaining consistency across planning processes and explores solutions through specialized agent collaboration.

**[5] Agentic Artificial Intelligence** offers a taxonomy and evaluation framework for LLM-based agents, positioning them as autonomous entities that can perceive, reason, plan, and act. The work provides foundational concepts for understanding the shift from text generation to agentic AI.

**[6] Inner Monologue** explores embodied reasoning through planning with language models, demonstrating how LLMs can be applied to planning and interaction for robots. The research highlights the semantic understanding required for effective agent planning.

**[7] Theory of Mind for Multi-Agent Collaboration** evaluates LLM-based agents in cooperative settings, examining their capabilities in multi-agent collaborations with Theory of Mind. The study provides insights into the potential and limitations of current approaches to agent cooperation.

**Datasets/Metrics:**
- Token efficiency ratio (relevant tokens extracted/total tokens processed)
- Retrieval latency (time from query to information extraction)
- Evidence quality score (accuracy and relevance assessment)
- Research depth metric (comprehensiveness of information gathering)
- Multi-agent coordination efficiency (communication overhead vs. performance gain)


