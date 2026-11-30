# Portfolio & Career Positioning — Working Tasklist

Scope: `Pritam-Neil/Pritam-personal-apps` only. Never modify any other repository.

## Current priorities

- [x] Define the improvement programme and keep this file as the source of truth.
- [ ] Stabilise CI: fix Nightshift's incorrect suspect mapping; expand meaningful gameplay tests for all five games; confirm all browser jobs pass on the latest commit.
- [ ] Confirm the latest GitHub Pages deployment and inspect the live CV, homepage and app pages.
- [x] Audit the screenshot pipeline: deployment captures real app screenshots for six featured builds, and the homepage references those image assets.
- [x] Refresh the CV with current leadership scope, accurate product outcomes and working links to the portfolio, case studies, GitHub and selected live demos.
- [x] Add a polished, responsive, print-ready CV page with a Save as PDF action and links to selected live builds.
- [ ] Improve the visual distinction and UX of each app; avoid a shared-template look.
- [x] Add automated checks for CV destinations, screenshot references, mobile overflow and key journeys. Deployment capture script independently verifies all six generated screenshots.
- [ ] Re-run full QA, verify deployment and update this checklist.

## Quality gates

- No unverified claims, inflated ownership, invented metrics or fabricated product capabilities.
- Clearly distinguish live integrations from local prototypes and simulations.
- Screenshots must be captured from the actual running applications.
- Every public link must resolve; every page must work on mobile.
- Only the repository named in the scope above may be changed.

## Latest QA findings (30 Nov 2026)

- CareerOS browser suite passes.
- Portfolio page and responsive-layout suite passes.
- AgentLab, Ridepack, JARVIS and WealthPilot core workflow checks pass.
- Wordcraft's complete COLD → CORD → CARD → WARD → WARM path passed in the latest browser run; the suite then advanced to Nightshift.
- Nightshift had a real logic defect: selecting Idris incorrectly triggered the reveal that named Mara as the culprit. Fixed the suspect mapping in commit `f1793e1`; the full suite is rerunning.
- Latest successful Pages deployment before the Nightshift fix: `5492b32`. The Nightshift fix is committed but its new deployment and QA are pending.

## Notes

- The current CV source is the July 2026 final PDF in the user's Library. It will be revised against the latest confirmed career context, not blindly copied.
- CV link targets: portfolio home, detailed experience/case studies, GitHub repository, CareerOS, AgentLab, WealthPilot, Ridepack, JARVIS and Playroom.
