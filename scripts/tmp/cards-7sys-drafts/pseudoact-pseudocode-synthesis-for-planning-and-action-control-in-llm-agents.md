# PseudoAct: Pseudocode Synthesis for Planning and Action Control in LLM Agents

![Conceptual illustration of an LLM agent drafting a pseudocode plan with loops and conditionals before executing tool actions](/images/articles/pseudoact-pseudocode-synthesis-for-planning-and-action-control-in-llm-agents/cover.png)


## Context and Problem: Reactive Agents on Long Horizons

Large language model agents typically rely on reactive decision-making paradigms such as ReAct, selecting each next action conditioned on the execution history accumulated so far [1]. The pattern works well for short tasks: with few steps taken, the history is short, and each choice is made in near-full view of the task. PseudoAct, introduced by Yihan (Logon) Wen and Xin Chen in February 2026, targets the regime where this degrades: complex long-horizon tasks involving branching, iteration, or multi-tool coordination [1].

In that regime, the authors identify three recurring failure symptoms of reactive execution: redundant tool usage, the agent calling a tool whose result it effectively already holds, because nothing in the growing history marks what is already known; unstable reasoning, the decision at step N depending on recency and wording in a long history rather than on task structure; and high token consumption, the history itself being re-processed at every step of a long run [1]. Each symptom has the same root cause, control flow is implicit and emergent rather than explicit and planned, and the remedy the paper proposes follows directly: make the plan first-class.

## The Method: Synthesize the Plan as Pseudocode

PseudoAct leverages the ability of LLMs to express task-solving strategies as code, and synthesizes a structured pseudocode plan before any action runs [1]. The plan decomposes the task into subtasks and explicitly encodes control flow using a small set of logic primitives: sequencing, conditionals, loops, and parallel composition, and combinations of these primitives [1].

The primitives are chosen so that the plan reads as an executable strategy rather than as prose. Sequencing fixes order where order matters; conditionals commit in advance to which branch runs under which observed outcome; loops bound repetition and re-search over sources whose count is not known ahead of time; and parallel composition declares which subtasks are independent and may run concurrently rather than serially [1].

Actions are then executed by following this global plan, rather than by re-deciding from scratch at each step [1]. The decision logic becomes explicit and temporally coherent: the plan states what happens next as a function of what has happened so far, and the executor enforces it. The design directly addresses the failure symptoms it targets, reducing redundant actions, since each tool call's purpose is written into the plan; preventing infinite loops, since loop structure and termination are declared up front; and avoiding uninformative alternative exploration, since branches are taken only when their conditions are met, not whenever the history looks ambiguous [1].

## Evidence: FEVER and HotpotQA

Experiments on benchmark datasets show the method significantly outperforms existing reactive agent approaches [1]. The two headline results are an absolute gain of 20.93 percentage points in success rate on FEVER, the fact-verification benchmark whose tasks are exactly the multi-hop, evidence-gathering shape that stresses reactive agents, and a new state of the art on HotpotQA, the multi-hop question answering benchmark [1].

The benchmark pairing is diagnostic. FEVER and HotpotQA both reward exactly what the reactive pattern loses on long horizons: disciplined evidence gathering, where the plan's loops and conditionals govern how many sources are consulted and when to stop, and where redundant retrieval is the dominant waste. A 20.93-point absolute improvement over reactive baselines on FEVER is the scale of gap that appears when the baseline's failure mode, unstable stepwise reasoning across a long evidence chain, is exactly what the benchmark punishes [1].

The results also carry a message about token economics, which the paper names among the motivations: an explicit plan replaces a long, growing, re-processed execution history as the substrate of decision-making, so the token cost of deciding does not compound with the number of steps already taken [1].

## Where the Long-Horizon Breaking Point Comes From

For retrieval-augmented systems, PseudoAct's significance is its account of why complex reasoning queries break embedding alignment in generation. The multi-step reasoning literature, this work included, documents that complex reasoning queries oversimplify in generation and lose the nuance specialist documents match on [1]. The mechanism is the reactive loop itself: an agent that cannot plan must serialize a branching task into a single conditioning stream, and the serialization is where nuance is lost. The pseudocode plan is the countermeasure, branching stays branching in the plan, loops stay loops, and only execution is serialized [1].

This gives the multi-step reasoning breaking point an engineering form: the tasks that break reactive agents are precisely the tasks whose control flow cannot be flattened into a linear history without loss. A retrieval system serving such tasks needs its agent tier to be plan-capable, because no improvement in the retrieval tier alone can recover the decision structure that the execution tier collapses [1].

## The Plan, the Executor, and the History

The architecture is a deliberate separation of three concerns that reactive execution collapses into one. The plan is the synthesized pseudocode, written before acting, encoding subtask decomposition and control flow as first-class structure [1]. The executor follows the plan, advancing through sequencing, evaluating conditionals against observed outcomes, running loops to their declared bounds, and dispatching parallel branches where the plan declares independence [1]. The history, the traditional substrate of reactive decision-making, is thereby demoted from decision-maker to evidence, the executor consults it to evaluate the plan's conditions rather than to re-derive at every step what to do next [1].

This separation is what pays the three dividends the paper measures. Redundant actions disappear because every tool call's purpose exists in the plan before the call happens [1]. Infinite loops are prevented because a loop's termination is part of its declaration, not an emergent property the agent hopes to notice [1]. Token consumption stops compounding with history length because the conditioning input for each decision is the plan plus the current observation, not the entire accumulated trace [1].

## Why the Primitives Are Exactly These Four

The primitive set, sequencing, conditionals, loops, and parallel composition, is minimal in a precise sense: it is the smallest vocabulary in which the branching, iterative, and concurrent structure of long-horizon tasks can be written down before execution. Branching tasks need conditionals to decide which path runs under which outcome. Iterative tasks, gather evidence until a criterion is met, need loops whose bounds are declared rather than improvised. Multi-tool coordination needs parallel composition to declare which subtasks are independent and may run concurrently [1]. Tasks built from combinations of these primitives, which is what complex long-horizon tasks are, become expressible as one plan rather than as a sequence of improvisations, and the executor's job stops being creative and becomes faithful [1].

## Limitations and Boundary Conditions

The design's boundary conditions follow from its shape. Planning overhead is paid up front on every task, including short ones, so for short tasks the plan is pure cost against a reactive agent that would have finished in fewer decisions; the framework's advantage is specific to the long-horizon regime its evaluation targets [1]. The plan's quality is bounded by the LLM's ability to foresee the task's structure before acting, so tasks whose control flow only becomes visible mid-execution exercise the plan-revision question, and the paper's evidence covers the tasks, FEVER and HotpotQA, whose structure is enumerable ahead of time [1]. The pseudocode layer also assumes a capable code-eliciting model, since the plan is only as good as the model's ability to express strategy in code, which is a different elicitation skill from stepwise tool selection [1].

For agent system design, PseudoAct is the planning-and-action-control citation: the demonstration that synthesizing control flow as pseudocode before execution stabilizes long-horizon decision-making, and the measured reminder that the reactive pattern's costs, redundant calls, unstable reasoning, token compounding, are not inefficiencies to be tuned away but structural consequences of implicit control flow.
