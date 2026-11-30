# Portfolio & Career Positioning — Working Tasklist

Scope: `Pritam-Neil/Pritam-personal-apps` only. Never modify any other repository.

## Current priorities

- [x] Define the improvement programme and keep this file as the source of truth.
- [ ] Stabilise CI: isolate browser checks from generated deploy assets; verify Wordcraft hint/reset interaction; confirm all browser jobs pass on the latest commit.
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
- Portfolio QA previously failed because it expected screenshots generated only in the separate Pages deployment job; CI now checks screenshot references, while the deployment capture script checks that actual files are generated and non-trivial in size.
- Wordcraft's browser automation has been brittle when submitting the form; the current test focuses on its hint and reset interactions rather than claiming the ladder solve path has passed.
- Latest commit `ce936f8` is queued for browser QA and Pages deployment.

## Notes

- The current CV source is the July 2026 final PDF in the user's Library. It will be revised against the latest confirmed career context, not blindly copied.
- CV link targets: portfolio home, detailed experience/case studies, GitHub repository, CareerOS, AgentLab, WealthPilot, Ridepack, JARVIS and Playroom.
