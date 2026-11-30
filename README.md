# Pritam's Personal Apps

A collection of independent, practical applications and playful experiments built to solve real workflows and demonstrate thoughtful product engineering.

## Portfolio

A responsive product-leadership portfolio and GitHub Pages deployment workflow are included. The site introduces the product leadership focus, explains the working approach, and links to the independent builds. To publish, set **Settings → Pages → Build and deployment → Source → GitHub Actions**. The deployment workflow builds CareerOS and publishes it alongside AgentLab and Pattern.

- [Portfolio landing page source](./site/index.html)
- [Deployment workflow](./.github/workflows/deploy-pages.yml)

## Professional case studies\nAn anonymised overview of selected enterprise product work, platform scale, UX outcomes, AI initiatives and team leadership.\n- [Read the product case studies](./site/experience/index.html)\n\n## Apps

### CareerOS — MVP
A career command centre for managing roles, applications, stages, follow-ups, role-fit assessments and next actions. Runs locally in your browser and supports CSV export.
- [Open CareerOS source](./careeros)
- [Setup and usage guide](./careeros/README.md)

### WealthPilot — MVP\nA private, local-first investment tracker for holdings, asset allocation, monthly contributions, and JSON/CSV backups. Values are entered manually; it does not fetch live prices or provide investment advice.\n- [Open WealthPilot source](./wealthpilot)\n- [Setup and usage guide](./wealthpilot/README.md)\n\n### Ridepack — planning prototype\nA local-first group ride planner for shared route details, rider roster, readiness checklist and ride brief sharing. Live GPS, push-to-talk and remote emergency alerts are explicitly not connected in this prototype.\n- [Open Ridepack source](./ridepack)\n- [Ridepack notes](./ridepack/README.md)\n\n### JARVIS Control Centre — interface prototype\nA room-oriented home dashboard with interactive local device states, scenes and activity. No smart-home devices, microphone or AI backend are connected yet.\n- [Open JARVIS source](./jarvis)\n- [Setup and integration notes](./jarvis/README.md)\n\n### AgentLab — MVP
A provider-neutral AI evaluation workbench for defining repeatable test cases, manually scoring agent outputs, recording failure notes and exporting evaluation history.
- [Open AgentLab source](./agentlab)
- [Setup and usage guide](./agentlab/README.md)

## Games

### Pattern — playable
A calm, mobile-friendly number-sequence puzzle. Eight rounds, four choices per round, instant explanations, streak scoring and a saved personal best.
- [Game source](./games/pattern/index.html)
- [Game notes](./games/pattern/README.md)

## Roadmap

- **WealthPilot** — a personal portfolio and investment tracker.
- **Ridepack Companion** — tools for planning and coordinating group motorcycle rides.
- **JARVIS Control Centre** — a dashboard for a personal, room-aware home assistant.
- **More games** — Checkmate (chess), Nightshift (arcade racer), Last Signal (space survival), Wordcraft (word strategy).

## Principles

- Build useful, working software rather than mock-only interfaces.
- Treat UX, accessibility, responsiveness and interaction quality as core product requirements.
- Keep personal projects separate from employer repositories and code.
- Document assumptions, limitations, and setup steps.
