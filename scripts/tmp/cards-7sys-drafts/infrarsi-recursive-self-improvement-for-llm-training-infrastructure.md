# InfraRSI: Recursive Self-Improvement for LLM Training Infrastructure

![Conceptual illustration of an agentic harness optimizing a distributed LLM training cluster through verified recursive self-improvement](/images/articles/infrarsi-recursive-self-improvement-for-llm-training-infrastructure/cover.png)


## Context and Problem: Optimization Meets the OOM Boundary

Recursive self-improvement has accelerated the synthesis of isolated algorithms and kernels, self-contained artifacts whose quality a single objective can score [1]. Distributed LLM training is a different object entirely: it depends on tightly coupled launch settings, operator kernels, and communication schedules, and a single edit to any one of them can hit out-of-memory boundaries, compiler conflicts, measurement jitter, or silent numerical drift [1]. The optimization target is a running cluster, the failure modes are infrastructural rather than algorithmic, and naive edit-and-measure loops on such a target are as likely to degrade the training as to improve it.

InfraRSI, presented in November 2026 by an industry-academic team including Yuchuan Tian, Haocheng Mei, Ye Yuan, Chao Xu, Boxun Li, Guohao Dai, Kai Han, Allen Chen, Yunhe Wang, and Yu Wang, is the agentic harness that turns open-ended human commands into verified training optimizations [1]. Its scope is the training stack itself, and its contribution is the discipline layer that makes automated optimization of that stack trustworthy.

## The Five-Stage Workflow

The harness runs a five-stage workflow, and each stage is a guardrail as much as a capability [1].

Init locks the editable scope and fixes a task contract over workload, loss, and timing invariants to prevent reward hacking, the stage that decides what the optimizer is and is not allowed to touch before any search begins [1]. Doctor profiles baseline phases and calibrates cluster noise, establishing what normal variance looks like so that later improvements are measured against jitter rather than against silence [1]. Run co-optimizes launch knobs and code patches, then re-verifies top candidates against the baseline and logs findings to a cross-hardware experience bank [1]. Report and apply audit source paths, track failed-trial costs, and commit promoted changes, so every accepted optimization arrives with provenance and every rejected trial leaves a costed record [1].

The workflow's shape is the harness's central claim: verification is not a final gate but a continuous property of the loop, and the experience bank makes every trial, successful or failed, a transferable asset rather than a sunk cost [1].

## Diverse Seeds and Censored Models Instead of Greedy Steps

Rather than stepping greedily from a single incumbent, InfraRSI initializes from diverse experience-seeded configurations and fits global execution-time and censored peak-memory models across all trials, including the out-of-memory ones [1]. The censoring point is subtle and important: OOM trials carry real information, a configuration that died at a given memory level bounds the memory cost of everything it touched, and discarding them, which greedy incumbent search effectively does, throws away half the measured landscape [1].

Using these models, the harness prices per-setting memory costs, revises miscalibrated LLM priors from live runs, and pairs memory-hungry optimizations with memory savers and verified code patches [1]. The pairing strategy converts a hard constraint into a portfolio question: an optimization that wants more memory than the node has can be admitted together with a saver that frees it, provided both verify, which is why aggressive configurations become reachable at all [1].

## Evidence: Four Workloads, Speedup, and MFU

Across four single- and multi-node dense and Mixture-of-Experts LLM workloads, InfraRSI achieves a speedup of up to 2.75 times and lifts mean Model FLOPs Utilization from 17.4 percent to 30.0 percent, outperforming existing tuners and coding agents while transferring experience across GPUs [1].

The MFU figure deserves the emphasis it gets. Model FLOPs Utilization is the fraction of the hardware's theoretical arithmetic that training actually consumes, and lifting it from 17.4 to 30.0 percent on real dense and MoE workloads is nearly a doubling of achieved compute per watt and per hour, the difference being produced not by a better model or a bigger cluster but by better launch settings, kernels, and schedules [1]. The speedup ceiling of 2.75 times is consistent with that utilization gain, and the four-workload spread shows the effect is not a single-shape artifact [1].

The outperformance against existing tuners and coding agents is the baseline comparison that matters: the alternatives are, respectively, configuration search without code understanding and code-editing agents without training-native verification, and InfraRSI's advantage is being built to hold both halves at once [1]. Experience transfer across GPUs is the evidence that the experience bank is doing real work, optimizations learned on one device family informing and accelerating search on another [1].

## The Two-Level RSI Loop

The closing framing of the paper names the recursive structure explicitly: as it improves training infrastructure efficiency, InfraRSI forms a two-level recursive self-improvement loop, revising priors online within runs and distilling experience across clusters, to push foundation model scaling [1]. The inner level is online, live runs revising the very priors that guide the search within that run; the outer level is cross-run and cross-cluster, the experience bank accumulating into a distilled prior that makes the next optimization campaign start smarter [1].

This is the frontier citation for the rerank ladder's top rung: the improvement process itself is recruited to squeeze specialist cost down toward generalist capability, and the thing being recursively improved is the infrastructure that trains the models that do the improving. The loop is bounded, contract-locked and verified at every stage, which is what distinguishes disciplined recursive self-improvement from unbounded self-modification [1].

## A Command from Open-Ended to Committed

Walk an open-ended human command through the five stages to see the discipline accrue. A request to reduce the training time of a multi-node MoE workload arrives at init, which locks the editable scope, the launch settings, kernels, and communication schedules that may be touched, and fixes the task contract over workload, loss, and timing invariants, so any candidate that degrades the loss curve or violates timing cannot be promoted regardless of its speed [1]. Doctor profiles the baseline phases of the run and calibrates the cluster's noise floor, because a speedup claim is meaningless until measurement jitter is priced [1]. Run explores, from diverse experience-seeded starting points rather than a single incumbent, co-optimizing launch knobs with code patches, and the global execution-time and censored peak-memory models accumulate over every trial including the ones that died out of memory, whose memory footprint is thereby bounded rather than wasted [1]. Top candidates are re-verified against the baseline, and findings, successful and failed, are logged to the cross-hardware experience bank [1]. Report and apply closes the loop with the audit trail, source paths, failed-trial costs, and the commit of promoted changes [1].

The pairing machinery does its work inside run: a memory-hungry optimization is priced per-setting by the censored model, matched with a memory saver that frees what it needs, and admitted together with a verified code patch only when the combination verifies, which is how aggressive configurations become reachable on nodes that would have rejected either half alone [1].

## What Censoring Buys

The statistical choice to fit models across all trials including OOMs is the quiet technical core of the harness. An out-of-memory trial is not a failure to discard but an observation of the constraint surface, a configuration that died at a known memory level tells the model exactly how expensive that setting neighborhood is [1]. Fitting censored peak-memory models over these observations gives the harness a priced map of the memory landscape before it proposes anything, and the miscalibrated priors the LLM brought in are revised from live runs rather than trusted [1]. The same map powers the per-setting memory pricing and the pairing strategy, so censoring is not bookkeeping but the source of the harness's ability to walk up to the OOM boundary deliberately instead of discovering it by crashing [1].

## Limitations and Boundary Conditions

The boundaries of the harness follow from its commitments. Its guarantees are relative to the task contract fixed at init, so the invariants list is a design decision whose completeness bounds what the verifier can catch; silent numerical drift is caught only insofar as the contract's timing and loss invariants surface it [1]. Its economics assume a cluster where trials are affordable in volume, since the diverse-seed and experience-bank machinery consumes failed trials as an asset, which is the regime of production training fleets rather than of single-GPU experimentation [1]. The reported results are on dense and MoE LLM workloads, and the source is a 22-page preprint with project page and code, dated November 2026, whose full tables carry the per-workload decomposition [1].

For infrastructure system design, InfraRSI is the demonstration that training infrastructure itself can be an optimization target for an agentic verifier-gated harness, and that the honest accounting of failures, censored, priced, and banked, is what turns a search loop into a compounding asset.
