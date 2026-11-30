# Portfolio & Career Positioning — Working Tasklist

Scope: `Pritam-Neil/Pritam-personal-apps` only. Never modify any other repository.

## Current priorities

- [x] Define the improvement programme and keep this file as the source of truth.
- [x] Stabilise CI and confirm all browser jobs pass on the latest commit.
- [x] Confirm the latest GitHub Pages deployment completed successfully.
- [ ] Inspect the deployed CV, homepage and app pages in a live browser, including visual polish and cross-page navigation. GitHub Pages deployment is green; direct page inspection through the available web preview is currently inaccessible, so this remains open.
- [x] Audit the screenshot pipeline: deployment captures real app screenshots for six featured builds, and the homepage references those image assets.
- [x] Refresh the CV with current leadership scope, accurate product outcomes and working links to the portfolio, case studies, GitHub and selected live demos.
- [x] Add a polished, responsive, print-ready CV page with a Save as PDF action and links to selected live builds.
- [ ] Continue improving the visual distinction and UX of each app; avoid a shared-template look.
- [x] Accessibility and import edge-case pass: add accessible names to AgentLab dialogs, use a single correct ARIA switch state in JARVIS, and handle UTF-8 BOMs in CareerOS CSV imports.
- [x] Verify the accessibility and BOM fixes in the latest browser workflow; add regression coverage for CSV BOM handling.
- [x] Add automated checks for CV destinations, screenshot references, mobile overflow and key journeys. Deployment capture script independently verifies all six generated screenshots.
- [x] Re-run full browser QA across the portfolio, CareerOS, independent apps and all five games.

## Quality gates

- No unverified claims, inflated ownership, invented metrics or fabricated product capabilities.
- Clearly distinguish live integrations from local prototypes and simulations.
- Screenshots must be captured from the actual running applications.
- Every public link must resolve; every page must work on mobile.
- Only the repository named in the scope above may be changed.

## Latest QA findings (30 Nov 2026)

- Latest browser workflow `46478436333` passed all four jobs: portfolio/responsive pages, CareerOS, independent apps and games.
- Latest Pages deployment `46478436386` completed successfully for commit `d2700fac`.
- Games suite now tests Pattern's complete eight-round run; Wordcraft's four-move solution plus hint, undo and reset; Last Signal's sequence, correct input, next round, failure and restart; Nightshift's incorrect and correct deductions; and Checkmate's mate-in-one.
- Fixed Nightshift's suspect mapping: Idris no longer triggers the reveal naming Mara as the culprit.
- Fixed Wordcraft's mismatch between its five-move rule and its path display by supporting four intermediate slots. The shortest solution remains COLD → CORD → CARD → WARD → WARM.
- CareerOS, AgentLab, Ridepack, JARVIS and WealthPilot core workflows and mobile overflow checks all pass.
- Live Pages deployment action was verified successful for `d2700fac`; subsequent UI fixes are being re-tested and redeployed.
- Latest audit fixes are in `careeros/src/App.tsx`, `jarvis/index.html` and `agentlab/index.html`; the latest successful workflow verifies a real UTF-8 BOM import. Added explicit browser assertions for AgentLab dialog accessible names and JARVIS switch semantics; these new assertions are awaiting CI.

## Notes

- The current CV source is the July 2026 final PDF in the user's Library. It will be revised against the latest confirmed career context, not blindly copied.
- CV link targets: portfolio home, detailed experience/case studies, GitHub repository, CareerOS, AgentLab, WealthPilot, Ridepack, JARVIS and Playroom.
