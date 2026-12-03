# Axiom Labs

**Every AI change, proven.**

A proposed multimodal evaluation, experimentation and prompt intelligence platform. Axiom Labs helps teams answer whether a new model, prompt, retrieval configuration or agent workflow improves their actual application, and at what cost.

> **Status:** Product blueprint and illustrative UI prototype. No live inference, customer data, benchmark results or production services are included yet.

![Axiom Labs architecture](docs/assets/architecture.svg)

## Product pillars

| Model Intelligence | Experimentation | Prompt Intelligence |
| --- | --- | --- |
| Discover and benchmark models across modalities | Compare application snapshots on customer-owned datasets | Diagnose failures, generate targeted prompt candidates, validate and version improvements |

## A model upgrade is an experiment, not a leap of faith

![Model and prompt factorial comparison](docs/assets/experiment-matrix.svg)

Example: compare the current and candidate models with the current and candidate prompts using identical cases, evaluators and settings. The numbers above are fictional demo data, not measurements.

![Dashboard concept](docs/assets/dashboard.svg)

## Explore the blueprint

| Document | Contents |
| --- | --- |
| [Product specification](docs/PRODUCT.md) | Positioning, personas, workflows, product surfaces, go-to-market |
| [Architecture](docs/ARCHITECTURE.md) | Runtime, API, data model, versioning, queues, security, integration |
| [Evaluation catalog](docs/EVALUATIONS.md) | Text, coding, vision, video, speech, retrieval, documents, agents and emerging modalities |
| [Prompt intelligence](docs/PROMPT-INTELLIGENCE.md) | Factorial experiments, reflective optimisation, holdout gates, rollback |
| [Research and review workflow](docs/RESEARCH.md) | Daily model discovery, genuine testing, evidence and editorial approval |
| [Roadmap](docs/ROADMAP.md) | Sequenced milestones, acceptance criteria, risks and open decisions |
| [Prototype](prototype/README.md) | Local dashboard demo and reusable web components |

## Preview locally

Clone the repo, then run from the repository root:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/prototype/ in a browser. No package installation, credentials or paid API calls are required. The prototype includes a model/prompt comparison matrix, metrics, trend chart, prompt version history and modality catalog.

## Principles

- Real executions before claims. Missing access means blocked, not fabricated.
- Customer-specific outcomes over generic leaderboard scores.
- Immutable application snapshots, datasets, evaluator versions and evidence.
- Quality, latency, reliability and cost reported together.
- Private customer data never enters public reports without explicit approval.
- Human approval before production promotion or public publication.

**Proposed stack:** Next.js / TypeScript, PostgreSQL / Prisma, Redis / BullMQ, Python evaluation workers, S3-compatible storage, OpenTelemetry and isolated execution. The prototype deliberately uses plain web standards; it is not the production implementation.

No affiliation with any model provider or publication is implied.
