# Technical architecture (proposal)

![Runtime architecture](assets/architecture.svg)

## Stack and boundaries
Next.js + TypeScript web; Fastify API; PostgreSQL/Prisma metadata; Redis/BullMQ durable job orchestration (Postgres is source of truth); Python CPU/GPU workers for scoring and local inference; provider-native SDKs and optionally LiteLLM for compatible text endpoints; S3-compatible object storage; OpenTelemetry traces; sandboxed code/browser tasks. Monorepo with pnpm workspaces and Python packages. Choose framework versions and deployment after a working spike.

Control plane owns authorisation, registries, plans, quotas, state transitions and reports. Data plane owns provider execution, scoring, media processing and artifact upload. Workers have scoped short-lived credentials, not broad database/admin access.

```text
apps/{web,api,worker}
packages/{contracts,model-registry,provider-adapters,experiment-engine,prompt-registry,dataset-registry,prompt-optimizer,report-generator,cli}
evaluators/{text,coding,vision,image,video,asr,dictation,tts,realtime-voice,audio,embeddings,reranking,documents,agents}
benchmarks/{public,original}
sdk/{python,typescript}
infra/
```
This is a target layout, not directories implemented in this PR.

## Registry and execution contracts
A model may advertise multiple capabilities. Registry stores provider, immutable revision if exposed, supported modalities, inputs/outputs, streaming, duration/resolution constraints, access method (API/local/custom), pricing and source timestamp. Never equate provider aliases with pinned versions; flag mutable aliases.
Adapters implement validate(config), estimateCost(input, config), execute(input, config, context), normalise(output), cancel(jobId) when supported. Streaming events preserve timestamps and partial output; async media jobs store provider ID. Capability checks reject unsupported settings before dispatch. Custom endpoint adapters require verified network access and auth policies.

Evaluator contract: input, output artifact refs, expected labels, trace, rubric/version -> score(s), pass/fail/abstain, rationale, evidence refs, evaluator timing/cost. Deterministic checks first, calibrated judges second, blinded human review for ambiguous or perceptual cases. A judge is a distinct dependency with versioned prompts; never treat judge scores as objective ground truth.

## Data model
Every customer-owned row has workspace_id and access checks; use composite FK constraints where applicable. IDs UUID; timestamps UTC; costs decimal in currency with price provenance. Artifacts immutable, checksummed and scoped.

| Entity | Key fields / relationships |
|---|---|
| Workspace / Membership | role, quotas, retention policy |
| Application | workspace, task type, approved snapshot pointer |
| ModelRevision / PriceRevision | provider, external ID, capabilities, revision, price units, source |
| CredentialRef | workspace, encrypted secret reference, allowed scope |
| Prompt / PromptVersion | parent, content hash, template, variable schema, author, diff |
| Dataset / DatasetVersion / Case | immutable manifest, split, labels, license, input/output refs |
| EvaluatorVersion | type, metric definition, rubric, judge model/settings, calibration |
| Snapshot | model revision, prompt version, inference settings, tool schema, retrieval/corpus versions, workflow commit, hashes |
| Experiment / Cell | dataset version, evaluator versions, snapshots, repeats, seed, budgets, frozen gate |
| Run / Attempt | case, cell, repetition, idempotency key, status, provider job ID, usage, error category, timestamps |
| Artifact / Score | checksum, MIME, storage ref, metric unit, value, evidence, evaluator version |
| Trace / Span | parent, timing, tool call, redaction status |
| OptimisationSession / Candidate | hypothesis, prompt diff, train/validation runs, decision |
| Release / AuditEvent | approval, gate result, previous version, actor, timestamp |
| Claim / Report | evidence class, source refs, run IDs, derived formula, approval |
| OutboxEvent / BudgetReservation | dispatch state, dedup key, reserved and settled amount |

Snapshot example:
```yaml
application: financial-research-agent
model: {provider: example, revision: pinned-model-id}
prompt: {id: financial-analyst, version: 5}
inference: {temperature: 0, max_output_tokens: 1024}
retrieval: {embedding_version: 2, reranker_version: 3, corpus_version: 12, top_k: 10}
workflow_commit: example-git-sha
evaluation: {dataset_version: 4, evaluator_version: 2, repetitions: 3}
gate: {accuracy_min: 0.90, unsupported_claim_rate_max: 0.02, cost_usd_max: 0.03}
```

## Lifecycle and failure recovery
Plan -> validate capability/access -> estimate and reserve worst-case budget -> freeze inputs -> transactionally create cells/runs/outbox -> dispatch -> execute -> persist raw output -> score -> aggregate -> gate -> report -> approval. Case run state: queued/running/awaiting_provider/succeeded/failed/cancelled/blocked. Quality fail is a score, not an execution state.
- Idempotency key includes workspace, experiment, cell, case, repetition and stage. Retry with exponential backoff/jitter only for transient errors. Persist attempts, provider IDs and billed usage; reconcile uncertain charges before resubmitting non-idempotent generation.
- Workers heartbeat; lease expiry triggers recovery sweep. Poll/callback completion verifies signature, deduplicates and tolerates late delivery. Timeout/cancel stops new work; outstanding provider jobs may still bill and must reconcile.
- Concurrency quotas per tenant/provider; rate-limit, circuit breaker and retry budget. Budget reservations atomic; stop dispatch when insufficient. Record actual billed vs estimated usage, including cache and judge costs; unknown cost stays null.
- Never replace a failed candidate with another model invisibly. Explicit fallback creates a different configuration or records actual route and separates metrics.
- Evidence saved before aggregation; partial runs show missingness, not artificially improved averages.

## APIs (illustrative)
| Endpoint | Behaviour |
|---|---|
| POST /v1/models | Register validated provider/custom model |
| POST /v1/datasets/versions | Validate manifest and create immutable version |
| POST /v1/prompts/:id/versions | Create new version with parent hash |
| POST /v1/snapshots | Freeze complete application configuration |
| POST /v1/experiments | Dry-run estimate or create idempotent experiment |
| GET /v1/experiments/:id | Status, scores, coverage, comparisons |
| GET /v1/runs/:id | Per-case evidence and errors |
| POST /v1/experiments/:id/cancel | Stop dispatch, reconcile in-flight |
| POST /v1/optimisations | Bounded candidate search |
| POST /v1/releases | Gate check and explicit approval |
| GET /v1/reports/:id | Export approved evidence-linked report |

Use cursor pagination, typed errors, signed short-lived media URLs, idempotency headers, request IDs; optional SSE progress, signed webhooks. CLI/SDK wrappers should expose the same contract. CI can run against private runner endpoints without proxying production traffic.

## Security and data governance
Authenticate and authorise every route and object, enforce tenant-scoped query policies and test cross-tenant access. Encrypt secrets at rest, redact from logs, rotate, scope to provider; never store raw keys in prompt/evidence. Default private datasets and runs. Data retention, export, deletion (including artifact objects and derived indexes), audit events and explicit publish consent. Treat datasets, provider output, retrieved text and judge feedback as untrusted; never execute instructions embedded in them. Sandbox code with CPU/memory/time quotas, no host mounts/credentials, default-deny egress. Browser tests use controlled fixtures/test accounts; explicit network allowlists and SSRF protection for custom endpoints and media downloads. No real irreversible actions in evals. Use consented/synthetic voice recordings and licensed assets; avoid biometric identification. Define provider data processing and residency before enterprise use.

## Testing and observability
Contract tests with fake adapters; golden deterministic evaluator fixtures; paired metric math tests; idempotency and crash recovery; partial provider failures; budget race tests; tenant isolation; prompt injection tests; media validation and rendering; end-to-end CI smoke test. Track queue depth, age, error rate, cost reconciliation, coverage, p50/p95 latency and evaluator drift. Synthetic data only in CI by default.
