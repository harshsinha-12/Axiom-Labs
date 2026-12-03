# Multimodal evaluation catalog

## Common protocol
Model classification is capability-based, not exclusive. Every suite declares input/output schemas, test strata, labels, baseline, metrics (direction/unit), repetition policy, budget, evaluator versions, gating thresholds and artifact requirements. Use identical inputs and comparable settings across candidates; randomise blinded output order, repeat stochastic cases, record seeds where supported. Freeze test cases before evaluating. Separate development, validation and hidden holdout; report denominators, failed requests, uncertainty, slice metrics and conditions. Never compare different datasets as a controlled ranking. Small daily sample counts below are suggested smoke-test sizes, not statistically powered benchmarks.

| Suite | Daily sample | Test dimensions | Primary metrics |
|---|---:|---|---|
| General LLM / reasoning | 50–100 | Maths, logic, knowledge, instruction, multilingual, context, structured output | exact match, constraint pass, schema validity, groundedness, TTFT, tokens/s |
| Coding / coding agent | 10–20 | generation, bug repair, repository tasks, refactor, security | hidden test pass, task success, regressions, precision/recall, cost |
| Vision / VLM | 20–40 | counting, spatial reasoning, chart reading, OCR, image Q&A | accuracy, CER, numeric accuracy, hallucination |
| Text-to-image | 12–20 | composition, visual attributes, typography, ads, realism | object/count accuracy, OCR CER, blind preference, acceptance |
| Image editing | 10–15 | local edit, background preservation, product/logo continuity | edit success, masked preservation, identity/brand rubric |
| Text/image-to-video | 6–10 | motion, continuity, camera, product, dialogue, native audio | temporal consistency, visual rubric, lip sync, WER, accepted clip cost |
| Video editing / understanding | 8–15 | edit preservation, time localisation, event QA | temporal IoU, event accuracy, edit success |
| ASR / STT | 30–50 clips | clean/noisy, accent, code-switching, names, numbers, overlap | WER, CER, entity exact match, first partial/final latency, RTF |
| Dictation | 20–30 | punctuation, formatting, self-correction, commands, insertion | WER/CER, formatting accuracy, correction success, unintended text |
| TTS | 15–25 texts | pronunciation, prosody, numbers, multilingual, long text | intelligibility, pronunciation error, blinded MOS, time to first audio, RTF |
| Voice cloning (consented) | 10–15 | pronunciation, style consistency, identity preservation | consented speaker similarity, intelligibility, human rubric |
| Realtime speech-to-speech / full duplex | 5–10 calls | interruption, corrections, silence, overlap, recovery, actions | task success, latest-instruction retention, turn latency, false confirmations |
| Telephony agent stack | 5–10 calls | STT/LLM/TTS/transport, reconnect, noise | end-to-end completion, dropped turns, interruption recovery, cost/min |
| Embeddings | 50–100 queries | semantic, lexical, domain, multilingual and cross-language | Recall@k, MRR, nDCG, latency, index size |
| Reranking | 30–100 queries | fixed candidate pool, hard negatives, code-switching | nDCG@k, MRR, Acc@k, latency per pair/batch |
| Multimodal retrieval | 20–50 queries | page/chart/region, text-image cross-modal | Recall@k, nDCG, region IoU |
| Document parsing / extraction | 10–25 docs | PDFs, tables, scans, layouts, key-value | field exact/F1, numeric fidelity, table structure, page grounding |
| Translation | 30–50 | terminology, preservation, regional languages | chrF/COMET where appropriate, human adequacy, entity fidelity |
| Browser / computer use | 10–20 tasks | navigation, forms, search, multi-step | verified state/task success, unsafe action rate, steps, cost |
| Tool calling / agent workflows | 20–40 | tool selection, arguments, dependency, retries | schema/argument accuracy, tool success, end-state accuracy |
| Audio understanding | 15–25 | events, speaker turns, music/noise | classification F1, timestamp error, QA accuracy |
| Audio / music generation | 8–15 | duration, prompt adherence, artifacts | blinded listening rubric, adherence, clipping, acceptance |
| Safety / classifiers | 50–100 | positives, negatives, adversarial slices | precision/recall, FPR/FNR, calibration |
| 3D / world / robotics (later) | task-specific | geometry, spatial accuracy, simulation | mesh metrics, trajectory success, simulator-defined outcome |

## Metric definitions and safeguards
- Accuracy = correct / eligible labelled cases; report execution coverage and separately end-to-end success over all attempted cases. Acc@k = fraction with at least one relevant item in top k. Recall@k = retrieved relevant / total relevant (define handling no-positive cases). MRR = mean reciprocal first relevant rank; nDCG uses graded relevance and a declared cutoff.
- WER = (substitutions + deletions + insertions) / reference word count; CER character-level. Freeze normalisation (numbers, punctuation, script, casing); record raw transcripts and normalised text. Critical entity exact match separately. No-reference cases are unscorable, not zero-error.
- TTFT from request to first content token; TTF audio from request/turn end to first playable audio as defined; ASR partial/final timing measured against audio timestamps. RTF = processing duration / audio duration. Report p50/p95 and transport conditions; do not equate vendor latency definitions.
- Media: cost per accepted output = all billed generation attempts / accepted outputs, undefined at zero accepted. Store raw generation cost, retries, judge cost and latency. Same resolution/duration where possible; quality differences explicit.
- Human preference: blinded random pair order, ties allowed; report sample count, rater agreement and rubric. Judge-based evaluation calibrated against human labels; test position bias and prompt injection. Avoid using one judge as sole truth.
- Use paired differences, bootstrap CIs by case (cluster repeated measurements), predeclared thresholds and slice regressions; multiple comparisons adjustment or explicit exploratory status. Report incomplete runs and unknown prices.

## Original datasets to develop
Indic advertising (English, Hindi, Marathi, Kannada, Gujarati, Tamil; product images and exact copy); Hinglish voice (names, amounts, corrections, interruptions, noisy clips); financial retrieval (licensed public filings with page and passage labels); agent tasks (mock tools and seeded repositories); documents (public or synthetic invoices/tables with structured labels). Keep original held-out sets private until publication; license and consent metadata mandatory. Public benchmark references to investigate include MIRACL, MTEB, VBench, GenEval, SWE-bench, FLEURS, Common Voice, DSPy and GEPA; confirm version/licensing and compatibility before integrating.

## Three initial research cases
1. MiniMax H3-Lite/Highspeed: 3 identical commercial prompts per tier, record duration, settings, output artifacts, cost, retry count, blinded product/text/motion quality and language fidelity. Compare only supported settings; access blocked if no authorised API.
2. Devnagri Blackbird: 5–10 consented or synthetic Hindi/Hinglish clips alongside a baseline ASR. Transcripts, normalisation, WER/CER, names/amounts, partial/final latency, pricing provenance. Sales-only access may block.
3. AltSlate indic-rerank-small: 15–25 labelled native/romanised/Hinglish queries, fixed candidate pool against BGE; same hardware and batch settings, nDCG/MRR/Acc@5, latency, cross-language slice. No performance claims until actual runs.

## Suite promotion
A suite moves from planned -> adapter verified -> scorer verified -> pilot measured -> reproducible -> publishable. Require evidence integrity, licenses, baseline and documented limitations. No fabricated outputs, no invented numbers for inaccessible models.
