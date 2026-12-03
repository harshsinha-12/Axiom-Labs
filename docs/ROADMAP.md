# Delivery roadmap

Indicative 12-week sequence for a small team, not a delivery guarantee. Start with a vertical slice and reuse it for daily reviews. Enterprise security foundations begin at the first private-data release rather than being deferred.

| Phase | Scope | Exit criteria |
|---|---|---|
| 0 / Setup | Monorepo, CI, contracts, local compose, threat model | reproducible dev boot; typed interfaces; test harness |
| 1 / Weeks 1–2 | Text adapters, model registry, labelled dataset, queue, evidence | run two real models on same cases; budget/idempotency tests; repeatable evidence |
| 2 / Weeks 3–4 | Prompt registry, immutable snapshots, 2x2 experiments, dashboard | compare four cells, verify metric calculations, drill to case, export |
| 3 / Weeks 5–6 | Retrieval adapters, failure clusters, prompt candidates, holdout | fixed-pool reranking; bounded optimiser; no holdout leakage; approval gate |
| 4 / Weeks 7–8 | Image/ASR first, then TTS/video/realtime pilots as access allows | media artifacts, paired eval, actual cost and retry data; unsupported cases blocked |
| 5 / Weeks 9–10 | SDK/CLI, custom endpoints, CI checks, reports | external app runs tests without proxy; signed webhooks, gate and report |
| 6 / Weeks 11–12+ | Private beta, quota/billing, audits, retention, security | tenant isolation, redaction, deletion, credential rotation, recovery drills, customer validation |

## Initial implementation backlog
- P0: workspace/auth boundaries, schema and migrations; fixture adapter; cost reservations and durable run lifecycle; evidence artifact storage; exact match/schema evaluator; seed dataset; baseline comparison and unit tests.
- P0: immutable prompt and snapshot, factorial effects, paired per-case comparison and uncertainty; dashboard with explicit demo vs measured data state.
- P1: provider adapters and discovery, research queue, review claim validation, retrieval suite, model access tracking, prompt candidate optimisation.
- P1: media upload/player, image/OCR and ASR adapters, voice/telephony fixtures, generated output quality rubrics.
- P2: coding sandbox, controlled browser tasks, more multimodal suites, CI integration, production sampling and enterprise deployment.

## MVP acceptance
A developer connects two authorised model endpoints, uploads a labelled dataset, versions two prompts, runs four matched experiment cells, inspects raw outputs and costs, sees a correct paired regression report, exports evidence and approves or rejects a candidate. Fake adapter tests cover retry, timeout, crash recovery, budget cap, duplicate dispatch, tenant isolation and partial runs. No fake metrics in live views. A daily review must use actual run evidence for its target model.

## Risks and open decisions
Provider access and pricing variability; benchmark leakage; judge bias; media cost; noisy small samples; async billing reconciliation; privacy and licensing; expensive GPU inference; competing products; brand/domain/trademark availability. Decide hosting, supported initial providers, budget caps, data residency, licence, auth vendor and initial buyer through spikes/customer interviews. No domain/trademark clearance or competitor feature audit yet.

## Not implemented by the blueprint
No backend, database, live model calls, CI release gate, auth, real benchmark results or production deployment. The HTML prototype is a functional illustrative UI, not an evaluation runtime.
