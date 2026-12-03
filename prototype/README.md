# Interactive product prototype

Serve the repository root with python3 -m http.server 8000 and visit http://localhost:8000/prototype/. Uses native ES modules, custom elements and CSS, no dependencies or API keys.

Components in components.js: metric-card, experiment-matrix (click cells to inspect configurations), trend-chart (SVG), version-history, modality-catalog (filter by search), and workflow-steps. Switch between model/prompt experiments and voice stack comparison. All metrics, names, costs and trends are illustrative fixtures; no live integrations. Use these components as design references for a future Next.js implementation. The SVGs in docs/assets are static GitHub-compatible counterparts. Browser rendering and accessibility audit remain to be performed.
