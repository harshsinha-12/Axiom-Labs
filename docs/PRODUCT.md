# Product specification

## Vision and positioning
Axiom Labs is the continuous experimentation and optimisation layer for AI applications. The platform should answer: which configuration meets our quality requirements at the lowest acceptable cost and latency, and what evidence supports that decision?

The public model intelligence and review pipeline is an internal dogfooding workflow and possible distribution channel. The commercial product is private, reproducible evaluation for customer-specific workloads. Do not assume any publication partnership or customer demand has been validated.

## Personas and jobs
| Persona | Job | Success signal |
|---|---|---|
| AI engineer | Upgrade a model without breaking workflows | Paired regression report and release gate |
| Prompt engineer | Diagnose instruction failures and iterate | Versioned improvements on unseen cases |
| Product manager | Compare quality, speed and spend | Clear tradeoffs and confidence intervals |
| Voice / media engineer | Evaluate entire pipelines, not one provider | Accepted-output cost and end-to-end success |
| Researcher | Publish original repeatable model tests | Evidence packet with reproducible runs |
| Security / platform lead | Safely evaluate proprietary inputs | Tenant isolation, audit and retention controls |

## Product pillars
1. **Model intelligence:** searchable capability registry, provider adapters, price history, public benchmark runs, model comparisons, access status.
2. **Experiments:** private datasets, evaluator registry, run comparison, factorial model/prompt matrix, release thresholds, failure slices, cost and latency.
3. **Prompt intelligence:** prompt playground, immutable versions and diffs, trace-based failure diagnosis, candidate generation, held-out validation, deployment approval.
4. **Guard:** scheduled regression tests, CI checks, production trace sampling (opt-in), alerts, drift monitoring and rollback metadata.

## Core workflow
- Create a workspace and application; choose a task/capability rather than forcing a model into one modality.
- Connect an API key, self-hosted model or customer-owned endpoint. Support offline import of traces/results with provenance.
- Upload a labelled dataset or curate cases from opt-in traces; mark splits and sensitive fields; establish a baseline.
- Create a candidate snapshot by changing a model, prompt, tool schema or retrieval setting. Select paired tests, budget and evaluator thresholds.
- Run experiments asynchronously with durable per-case results. Show errors separately from failed quality checks; never silently drop missing cases.
- Compare aggregate results, confidence intervals, slice metrics, exact inputs/outputs, traces, timing and cost. Inspect regressions and judge rationales.
- Request prompt reasoning: cluster failure symptoms, propose hypotheses and targeted diffs, test candidates, validate independently, show tradeoffs.
- Promote a tested snapshot after approval; CI can block a release. Export JSON/CSV/Markdown with evidence links.

## UX and screens
| Surface | Required components |
|---|---|
| Overview | Quality, latency, cost, reliability KPI cards; recent experiments; release status |
| Model catalog | Search, modality filters, supported inputs/outputs, versions, pricing provenance, access badges |
| Playground | Prompt editor/diff, variables, model/config selectors, side-by-side outputs, media player |
| Experiments | Model × prompt matrix, paired comparison, status, sample counts, filters, error taxonomy |
| Run detail | Per-case traces, expected/actual output, score evidence, retries, cost, latency, artifact viewer |
| Datasets | Import, schema validation, labels, splits, dedupe, version history, private/public controls |
| Prompt studio | Version timeline, candidate diffs, failure clusters, held-out results, approve/reject/rollback |
| Guard | Gate configuration, CI integrations, alert history, baseline drift |
| Research | Candidate queue, execution evidence, review draft, claim audit, human publish approval |
| Settings | Credentials, members, quotas, audit history, retention, export/delete |

Prototype components use synthetic data only. A production dashboard must show actual run ID, timestamps, denominators, evaluator versions, missing data and uncertainty.

## Customer example
A support team runs 200 labelled conversations across current/candidate models and prompts. Compare four cells on the same cases. If improvement is isolated to prompt changes, recommend retaining the existing model where cost/latency is better. If interaction matters, recommend the tested pairing. A finance team may instead evaluate citation entailment, numerical correctness and retrieval metrics; voice teams may swap ASR/TTS and evaluate conversational task completion.

## Competitive positioning
Existing eval, tracing, prompt management and optimisation tools already cover parts of this workflow (Braintrust, Langfuse, LangSmith, Promptfoo, MLflow, DSPy, GEPA). The proposed wedge is multimodal, customer-specific experiments across complete AI stacks, with evidence-linked optimisation and release gates. This is a hypothesis, not a verified feature-gap claim. Validate through interviews and hands-on competitor evaluation.

## Distribution and monetisation hypotheses
- Open benchmark reports and SDK: free, discoverability and trust.
- Private workspaces, versioned datasets, collaboration and regression monitoring: subscription.
- Managed execution and optimisation: usage-based or bring-your-own-key.
- Enterprise deployments: annual contracts after security controls and support exist.
- Public reviews must stay independent of sponsorship; disclose conflicts and never publish private artifacts.

## Product KPIs
Time to first reproducible run; successful runs / submitted runs; evidence completeness; repeat experiment rate; validated improvements / optimisation attempts; customer-approved promotions; cost per useful experiment; retained workspaces. Segment by modality and workload. Define denominators and time windows before dashboards.

## Non-goals for MVP
No universal model score, autonomous production changes, mandatory inference proxy, full observability replacement, unrestricted agent execution, or simultaneous production support for every modality.
