# Pritam's Personal Apps

A collection of independent, practical applications and playful experiments built to solve real workflows and demonstrate thoughtful product engineering.

## Portfolio

A responsive product-leadership portfolio and GitHub Pages deployment workflow are included. The site introduces the product leadership focus, links to anonymised professional case studies, and showcases CareerOS, AgentLab, WealthPilot, Ridepack, JARVIS and the five-game Playroom. To publish, set **Settings → Pages → Build and deployment → Source → GitHub Actions**. The deployment workflow builds CareerOS and publishes all six projects plus the experience page.

- [Portfolio landing page source](./site/index.html)
- [Deployment workflow](./.github/workflows/deploy-pages.yml)

## Professional case studies
An anonymised overview of selected enterprise product work, platform scale, UX outcomes, AI initiatives and team leadership.
- [Read the product case studies](./site/experience/index.html)

## Earlier-career project context
The professional case-study page now includes public context for Sharent (where Pritam was Founding Head of Product, owning the end-to-end product lifecycle and technology for a peer-to-peer rental marketplace built on WordPress and WooCommerce plugins, supported through the Naropa Fellowship/IIT Mandi Catalyst ecosystem), StickMe Notes at Epiphany Labs, and the IRCTC/Skill India digital-platform work associated with the earlier QCI stint. It links to public sources and distinguishes documented product/company facts from individual responsibilities that still require confirmation.

## Apps

### CareerOS — MVP
A career command centre for managing roles, applications, stages, follow-ups, role-fit assessments and next actions. Runs locally in your browser and supports CSV import/export.
- [Open CareerOS source](./careeros)
- [Setup and usage guide](./careeros/README.md)

### WealthPilot — MVP
A private, local-first investment tracker for holdings, asset allocation, monthly contributions, and JSON/CSV backups. Values are entered manually; it does not fetch live prices or provide investment advice.
- [Open WealthPilot source](./wealthpilot)
- [Setup and usage guide](./wealthpilot/README.md)

### Ridepack — planning prototype
A local-first group ride planner for shared route details, rider roster, readiness checklist and ride brief sharing. Live GPS, push-to-talk and remote emergency alerts are explicitly not connected in this prototype.
- [Open Ridepack source](./ridepack)
- [Ridepack notes](./ridepack/README.md)

### JARVIS Control Centre — interface prototype
A room-oriented home dashboard with interactive local device states, scenes and activity. No smart-home devices, microphone or AI backend are connected yet.
- [Open JARVIS source](./jarvis)
- [Setup and integration notes](./jarvis/README.md)

### AgentLab — MVP
A provider-neutral AI evaluation workbench for defining repeatable test cases, manually scoring agent outputs, recording failure notes and exporting evaluation history.
- [Open AgentLab source](./agentlab)
- [Setup and usage guide](./agentlab/README.md)

## Games

### Playroom — five playable games
A local-first collection covering number-sequence logic, word ladders, audio-visual memory, detective deduction and chess tactics.
- [Open the Playroom hub](./games/index.html)
- [Pattern](./games/pattern/index.html) · [Wordcraft](./games/wordcraft/index.html) · [Last Signal](./games/last-signal/index.html) · [Nightshift](./games/nightshift/index.html) · [Checkmate](./games/checkmate/index.html)

## Roadmap

- **Ridepack real-time coordination** — backend-backed live location, push-to-talk, SOS delivery and all-stop acknowledgements.
- **JARVIS integrations** — authenticated home-server APIs, device adapters, room voice endpoints and automation safety.
- **WealthPilot data connections** — optional, user-controlled statement imports and market data, with clear provenance and no automated advice.
- **More games** — new original puzzle and strategy experiences, with clear rules and tested win paths.

## Principles

- Build useful, working software rather than mock-only interfaces.
- Treat UX, accessibility, responsiveness and interaction quality as core product requirements.
- Keep personal projects separate from employer repositories and code.
- Document assumptions, limitations, and setup steps.

## Playroom games

The Playroom is a collection of five standalone, local-first games:
- **Pattern** — number-sequence logic.
- **Wordcraft** — one-letter word ladder.
- **Last Signal** — audio-visual sequence memory.
- **Nightshift** — clue-based detective deduction.
- **Checkmate** — chess tactics and mate-in-one puzzles.

Games hub: `games/index.html`. The deployment workflow publishes all game routes under `site/games/`; browser QA exercises the core win paths at a mobile viewport.

