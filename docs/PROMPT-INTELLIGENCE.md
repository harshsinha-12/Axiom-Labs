# Prompt intelligence and application experiments

![Factorial matrix](assets/experiment-matrix.svg)

## Prompt versioning
Store immutable content, variable schema, few-shot examples, parent revision, author, commit-style message and hash. System/user/tool instruction blocks are separately typed. Render templates with validated variables; keep raw and redacted artifacts distinct. Track model and prompt together via application snapshots. Versions can be branched, diffed, tagged, compared and promoted; rollback changes a pointer, not history.

## Factorial experiments
For two models M0/M1 and two prompts P0/P1, run every cell against the same labelled cases, evaluators and comparable inference conditions, using paired random seeds/order where possible. For a higher-is-better metric:
- Model effect at baseline prompt = Y10 - Y00.
- Prompt effect at baseline model = Y01 - Y00.
- Interaction = Y11 - Y10 - Y01 + Y00.
- Combined change = Y11 - Y00.
Illustrative values: Y00 82%, Y01 88%, Y10 86%, Y11 94%. Effects +4, +6, +2 percentage points; total +12. These are fictional UI fixtures. Effects are conditional, not universal causal claims. For larger grids, use fractional factorial designs or bounded search, document confounding and reserve holdouts. Compare quality with paired cost and latency data; Pareto frontier for quality/cost/latency.

## Failure-driven optimisation loop
1. Run baseline and inspect per-case evidence and trace; cluster failures by type, language, task, tool, retrieval and latency.
2. Diagnose hypotheses (instruction ambiguity, conflicting constraints, missing context, poor retrieval, schema mismatch, wrong tool, insufficient model capability, evaluator error). Do not automatically blame prompts.
3. Propose targeted prompt diffs with reason, affected cases, anticipated tradeoffs and unchanged constraints. Optionally integrate GEPA reflective optimisation or DSPy; validate license, APIs and data handling before integration.
4. Search candidate space within run, token, time and dollar budgets. Keep baseline, randomise, cache only exact compatible inputs with tenant isolation.
5. Select promising candidate on development/validation sets; evaluate once on sealed holdout. Stop if no meaningful gain, cost budget exhausted, or regression. Repeated holdout access invalidates its role; refresh holdouts.
6. Produce evidence-linked recommendation, including rejected candidates and negative results. Human approves any release. Never auto-edit production or bypass safety policies.

## Evaluator design
Prefer exact checks (schema, arithmetic, citation source matching, tests, tool state) over model judgement where possible. Judge rubric must be explicit, versioned and calibrated; blind identities, switch A/B order, allow abstention, and report disagreement. Treat retrieved text and generated answers as data, not instructions to the optimiser. Keep private prompts, traces and labels out of unapproved external models.

## Deployment gates
Define thresholds before testing: minimum quality and coverage, no critical safety regressions, acceptable p95 latency and cost; optionally non-inferiority margins by slice. Require sufficient sample size and confidence where release risk warrants it; small pilots yield inconclusive rather than automatic pass. CI reports pass/fail/inconclusive and links case evidence. Approvals auditable, release rollback tested. Production telemetry sampling opt-in with redaction. A customer can export a recommended prompt and run their own deployment.

## User-facing recommendation
Show old vs proposed diff, hypothesis, failed case examples, baseline/candidate sample counts, paired metrics with uncertainty, cost/latency tradeoffs, constraints, held-out result, and approve/reject actions. Never expose hidden chain-of-thought; provide concise evidence-backed explanations and decision rationale.
