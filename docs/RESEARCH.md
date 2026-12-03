# Daily research and evidence-backed reviews

The internal research loop dogfoods the same experiment engine as private customer evaluations. Its output is a model registry entry, evidence packet and draft review, not an automatic publication.

## Scheduled workflow
Discover new releases from official provider announcements, Hugging Face, GitHub and verified sources. Record publication date versus actual release date, model revision, access status, modalities, prices and source URLs. Deduplicate by provider/revision/capability and previous reviews; rank novelty, usefulness, testability and budget. Human can approve paid runs or configure explicit caps. Build a plan from registered suites, choose a baseline, freeze cases, record access and safety checks, execute real calls, score and collect evidence. Block unavailable models or quota-limited runs; never manufacture a test result.

## Evidence packet
Run manifest contains case ID, model revision, adapter version, timestamps, input hash and artifact references, output, provider response/job ID, settings, usage, billing estimate/actual, retry history, evaluator version and scores, failure classification, environment/hardware, benchmark license, labels and approval. Redact sensitive inputs and secrets before export. Preserve raw output plus processed metrics and hashes. Distinguish measured observations from derived math and vendor claims.

| Claim class | Requirement |
|---|---|
| Measured firsthand | Run IDs and raw evidence or explicitly supplied user observation; no invented results |
| Derived | Formula and cited inputs; not presented as independent testing |
| External | Source URL, published date, dataset, model version and limitations |
| Hypothesis | Clearly labelled future work, never represented as result |
| Unknown/blocked | Explain missing access, failed run or unavailable metric |

## Editorial format
Title -> blog (practical question, actual setup, real prompts or consented samples, baseline, measured results, own findings, failure examples, external context, limitations, verdict, references) -> comma-separated tags. Include relevant tables and media. Avoid unnecessary internal employer/project identifiers. Prior unrelated hands-on experiments can provide context, but cannot substitute for testing the reviewed model. Never attribute third-party tests to the author. No article presented as a hands-on model review if the specific model was not run. An untested candidate becomes a research note, not a review submission.

## Claim validation
Generate review from structured evidence only; check every quantitative claim against source or formula, sample count, units and metric direction. Check links, model identity, dates, permissions and media redaction. Require real reviewed-model evidence and human approval before export as publishable. Separate private workspace runs from public registry data; only explicit approved artifacts are copied into public reports. Negative findings and limitations stay visible. No auto-submit to publications.

## Loop and distribution
New release -> new adapter/suite -> reproducible experiment -> evidence packet -> approved public review -> public model intelligence -> developer discovery -> optional private workspace. Track time to evidence, experiments completed, blocked candidates, evidence completeness, correction rate and recurring use. Publications are independent; no guaranteed acceptance or commercial arrangement.
