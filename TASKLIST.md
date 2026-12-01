# Portfolio & Career Positioning — Working Tasklist

Scope: `Pritam-Neil/Pritam-personal-apps` only. Never modify any other repository.

## Current priorities

- [x] Define the improvement programme and keep this file as the source of truth.
- [x] Stabilise CI and confirm all browser jobs pass on the latest commit.
- [x] Confirm the latest GitHub Pages deployment completed successfully.
- [x] Field research visibility and contrast: redesigned the Bru-Reang study feature for the light editorial theme and added desktop/mobile browser assertions; deployment and all four suites passed on `9b8d0008`.
- [x] Homepage hero refined to the single sentence “Hi, I’m Pritam. I build AI-enabled products that make complex work feel simple.”; decorative green highlight remains on “simple.”
- [x] Added a restrained motion system to homepage, case studies and CV: cross-document View Transitions, staggered scroll reveals, a subtle hero entrance and reduced-motion fallbacks; added CI assertions for the homepage motion system.
- [ ] Inspect the deployed CV, homepage and app pages in a live browser, including visual polish, responsive behaviour and cross-page navigation. GitHub Pages deployment is green; direct page inspection through the available web preview is currently inaccessible, so this remains open.
- [x] **Hiring-manager and HR review (India + Europe):** first detailed evidence-led audit completed and documented in `HIRING_AUDIT.md`. Test the first 10–30 seconds, clarity of positioning, credibility, seniority signals, relevance to Senior/Staff/Principal/Group PM and AI/Agentic Product roles, evidence and outcomes, career narrative, differentiation, readability and length. Ask explicitly: “Would I want to speak with this person, and why?” Identify friction, doubts, missing proof and reasons to reject; prioritise changes by impact. Check Indian-market expectations as well as European hiring norms, English-first roles, international readability and relocation/sponsorship context without making unsupported assumptions. Deliver a blunt findings report and then implement the highest-value improvements.
- [x] Audit the screenshot pipeline: deployment captures real app screenshots for six featured builds, and the homepage references those image assets.
- [x] Refresh the CV with current leadership scope, accurate product outcomes and working links to the portfolio, case studies, GitHub and selected live demos.
- [x] Link individual CV achievement bullets directly to the matching case-study section (YMS, WMS, AI, StickMe Notes, Sharent and QCI).
- [x] Reframe the homepage proof strip around career-wide impact rather than only Stackbox delivery metrics.
- [x] Add a polished, responsive, print-ready CV page with a Save as PDF action and links to selected live builds.
- [x] Remove duplicated chronology from the case-studies page; replace it with a concise product thesis and evidence-led case-study navigation.
- [x] Reframe the homepage career timeline as five differentiated product lenses with proof points and links into the relevant work.
- [x] Complete source-level visual identity review: each app retains its own palette, layout and product-specific information architecture. Direct visual inspection remains a separate open item.
- [x] Accessibility and import edge-case pass: add accessible names to AgentLab dialogs, use a single correct ARIA switch state in JARVIS, and handle UTF-8 BOMs in CareerOS CSV imports.
- [x] Verify the accessibility and BOM fixes in the latest browser workflow; add regression coverage for CSV BOM handling.
- [x] Add automated checks for CV destinations, screenshot references, mobile overflow and key journeys. Deployment capture script independently verifies all six generated screenshots.
- [x] Re-run full browser QA across the portfolio, CareerOS, independent apps and all five games.
- [x] Latest portfolio browser checks passed on `7728a95f`; latest Pages deployment also passed. New CV variants and career-wide leadership metric now require a fresh full QA run.
- [x] Confirm GitHub Pages deployment for narrative redesign commit `242d89ff` completed successfully.

## Hiring review — first-pass findings (30 Nov 2026)

- The strongest differentiator is the breadth of operating lenses: economics/systems, public digital delivery, founder-level ownership, consumer growth and enterprise AI/platform leadership. Present these as capabilities, not a repeated employer timeline.
- The homepage is the narrative and conversion layer; the experience page is the evidence layer. Avoid duplicating role chronology between them. The experience-page opening has now been rewritten to lead with six product stories rather than career chronology.
- The CV has strong proof but was over-listing independent builds. Keep only the most role-relevant examples and label prototypes honestly.
- Next review focus: validate two-page print output, sharpen role-specific positioning for AI Product / platform leadership, and test whether each case study makes ownership, decisions, trade-offs and attributable outcomes explicit.

## Quality gates

- No unverified claims, inflated ownership, invented metrics or fabricated product capabilities.
- Clearly distinguish live integrations from local prototypes and simulations.
- Screenshots must be captured from the actual running applications.
- Every public link must resolve; every page must work on mobile.
- Only the repository named in the scope above may be changed.

## Latest QA findings (30 Nov 2026)

- Browser workflow `46483217948` passed all four suites on commit `a19a1f13`: portfolio, CareerOS, independent apps and games.
- Matching GitHub Pages deployment `46483217896` completed successfully for the same commit.
- Wordcraft's JavaScript initialisation issue was corrected, and the five-move-limit test now expects the app's explicit fifth-move message. All four suites pass on the same commit.
- Earlier verified coverage includes Pattern's complete eight-round run; Wordcraft's solution, hint, undo, reset and move-limit handling; Last Signal's sequence, correct input, next round, failure and restart; Nightshift's incorrect and correct deductions; and Checkmate's mate-in-one.
- CareerOS, AgentLab, Ridepack, JARVIS and WealthPilot core workflows and mobile overflow checks have passed in prior full-suite runs.
- Continue to distinguish CI verification from a direct live visual inspection; the latter remains open until an accessible browser preview is available.

## Notes

- The current CV source is the July 2026 final PDF in the user's Library. It will be revised against the latest confirmed career context, not blindly copied.
- CV link targets: portfolio home, detailed experience/case studies, GitHub repository, CareerOS, AgentLab, WealthPilot, Ridepack, JARVIS and Playroom.


## Detailed employability audit (1 Dec 2026)

- [x] Complete first detailed India + Europe hiring-manager / HR audit; findings and prioritised improvements are documented in `HIRING_AUDIT.md`.
- [ ] Add strategic trade-off, customer-discovery and commercial-outcome evidence to relevant case studies where confirmed; this requires specific examples and metrics from the user, so no claims have been invented.
- [ ] Add production AI outcome / evaluation metrics where available; none were supplied or independently evidenced, so this remains open rather than inventing results.
- [x] Create targeted CV variants for AI Product, Platform / Enterprise SaaS and Group PM applications; publish alongside the master CV.
- [x] Verify all new CV variant links, anchors, mobile layouts and A4 print pagination in Chromium CI.
- [x] Confirmed by user: 50+ refers to cumulative career-wide leadership and mentorship. Homepage now distinguishes this from the current 17-person team.


## CV variants (1 Dec 2026)

- [x] Added three role-focused CV versions: AI Product / Agentic, Enterprise Platform / Workflow Automation, and Group Product Management.
- [x] Run automated link, mobile and print checks across the master CV and all three role-focused versions.
- [ ] Review each variant against a specific live job description before submitting; role fit and sponsorship must be checked per vacancy.

- [x] Add a five-stage career timeline showing Economics → public digital delivery → entrepreneurship → consumer product → enterprise SaaS & AI, with direct links into the relevant case studies.


## CV print validation follow-up

- Added real Chromium A4 PDF generation and page-count diagnostics for the master CV and all three role-focused variants. Master CV generated as 2 A4 pages.
- Added a separate single-column ATS-friendly CV at `site/cv/ats/`, linked from the master and role-specific CV pages.
- ATS PDF parser/read-order checks using `pdftotext` are being added; do not mark ATS compatibility complete until the CI extraction test passes.
- Expanded `HIRING_AUDIT.md` into an actionable India + Europe employer/vacancy audit with role-fit scores, evidence gaps, salary where published, location constraints and sponsorship caveats. Revalidate live vacancies before applying.


## ATS and employer audit follow-through (1 Dec 2026)

- [x] Create a single-column ATS-friendly CV edition with conventional sections and plain-text skills, separate from the designed CV.
- [x] Validate ATS PDF extraction, reading order, contact details, employer/date hierarchy, key skills and role keywords using `pdftotext`; latest full browser workflow passed.
- [x] Add ATS CV links from the master and role-focused CV pages.
- [x] Validate links, mobile layout and A4 PDF pagination for the master CV and all three role-focused variants in the full browser workflow.
- [x] Expand India + international employer audit with live roles, fit scores, application priority, work-authorisation/sponsorship caveats and evidence gaps.
- [ ] Recheck employer career pages immediately before each application; salary, WLB and visa support must be verified vacancy by vacancy.


## Portfolio positioning and ATS quality gates (1 Dec 2026)

- [x] Set the homepage hero to the approved single-sentence introduction: “Hi, I’m Pritam. I build AI-enabled products that make complex work feel simple.”
- [x] Simplify the ATS CV typography and layout to a strict linear, single-column document with conventional hierarchy and no decorative columns or skill chips.
- [x] Expand automated ATS validation to check contact details, employer/title/date hierarchy, extracted dates, keywords, and PDF reading order.
- [x] Extend A4 PDF pagination checks to all three role-focused CV variants; keep all versions at 1–3 pages and review extracted content before claiming ATS readiness.
- [ ] Review all generated PDFs and the live homepage visually; CI and deployment are green, but direct live visual inspection remains blocked by unavailable preview access.


## Landing-page refinement (1 Dec 2026)

- [x] Corrected hero copy to the approved one-sentence wording: “Hi, I’m Pritam. I build AI-enabled products that make complex work feel simple.”
- [x] Confirmed hero GitHub link points directly to `Pritam-Neil/Pritam-personal-apps`; LinkedIn is linked beside it.
- [x] Normalised desktop and mobile section spacing, including removing compounded career-journey padding.
- [x] Updated browser regression checks for the approved hero copy, GitHub/LinkedIn destinations and mobile section rhythm.
- [x] Confirm latest full browser QA and Pages deployment are green on `07f468012ab1cc1801ec0744051a4b7a1cb22379`.
- [x] Complete source-level app visual identity review and automated responsive checks; direct live visual inspection remains open because the live preview is inaccessible.


## Career Arc readability pass (1 Dec 2026)

- [x] Replace low-contrast pale green Career Arc styling with a neutral light-grey surface and a consistent navy/blue palette.
- [x] Strengthen body copy, card headings, labels, proof chips and link contrast; increase body-copy size and add visible keyboard-focus treatment.
- [x] Restyle the connecting banner in the same navy/blue family so the entire Career Arc section is visually consistent.
- [x] Confirm all four browser QA suites passed on `833c43697d18373f3c664bc16f8d5b2b21bdb734`.
- [x] Confirm GitHub Pages deployment succeeded for the same commit.


## Independent app visual identities (1 Dec 2026)

- [x] Give AgentLab a distinct violet/plum AI-evaluation workbench palette, including navigation, cards, dialogs, controls and status tags; preserve pass/partial/fail semantics.
- [x] Confirm all four browser QA suites and GitHub Pages deployment passed on `51d13187357a47c6cf62a606fa32f7e9f036e314`.
- [x] Audit CareerOS styling: it already has a separate light editorial workspace with a deep-plum sidebar and violet accents, distinct from AgentLab and the dark specialist tools.
- [x] Complete the targeted app interaction, mobile overflow and reload-persistence checks in Chromium; exhaustive live visual inspection remains separately open.


## Portfolio motion system (1 Dec 2026)

- [x] Add a shared, restrained motion language to the homepage, case studies, master CV and AI Product, Platform and Group Product CV pages.
- [x] Add scroll-triggered section/card reveals with stagger, subtle hover lift and button/brand micro-interactions.
- [x] Add a lightweight reading-progress indicator and respect reduced-motion preferences.
- [x] Keep reveal content visible for print/PDF output; intentionally keep the ATS CV static and parser-friendly.
- [x] Validate the inline JavaScript syntax and confirm the motion system is present on all six animated portfolio pages.
- [x] Confirm the full browser QA suite and Pages deployment after the motion changes (latest full suite and Pages deployment passed on `36b6ee839fde3b8322c9988df97b364cc292f30f`).


## Homepage toolbar navigation (1 Dec 2026)

- [x] Move the primary CV link out of the collapsible navigation menu into a persistent toolbar action beside the mobile menu toggle.
- [x] Keep the CV action visible on mobile while the other section links remain in the menu.
- [x] Verify there is one CV navigation link and it sits outside the collapsible menu.


## Recruiter-first CV and visual system pass (1 Dec 2026)

- [x] Standardise homepage, case-study and designed-CV base colours around warm paper, forest ink, consistent lime, and a restrained navy secondary accent.
- [x] Make case-study links and navigation accents use the navy secondary colour on light surfaces for stronger contrast.
- [x] Rewrite AI Product, Enterprise Platform and Group Product CV summaries, role strengths, technical skills and Stackbox evidence bullets so each version tells a distinct hiring story.
- [x] Reduce the designed CV independent-build section to role-relevant prototypes; clearly label personal MVPs as separate from professional customer-facing products.
- [x] Tighten the ATS CV to seven high-signal Stackbox bullets while retaining conventional single-column structure.
- [x] Run browser, A4 pagination and ATS extraction checks on the master and ATS CVs; automated PDF page-count, text extraction, reading-order and content checks passed on commit `b8dd8c4e`.
- [ ] Do a vacancy-specific tailoring pass for the first applications submitted today; verify each job is still open and confirm location/work-authorisation requirements.


## Personal field-notes page (1 Dec 2026)

- [x] Remove the duplicate homepage About section and keep one personal navigation entry: “Life Outside Work”.
- [x] Redesign the personal page as a distinct editorial field journal, not a second professional landing page.
- [x] Add the confirmed 2019–2020 Naropa Fellowship story in Ladakh, including full scholarship and its connection between QCI and Sharent.
- [x] Add separate Explorer, Rider, Music & Movement chapters; mention guitar, drums and dancing.
- [x] Add the user's original banyan-tree motorcycle photograph to the Rider chapter; verify it loads with descriptive alt text and responsive sizing in Chromium.
- [ ] Complete direct live visual inspection of the personal page on desktop and mobile. Automated tests verify its Explorer/Rider/Music content, original photo loading and mobile overflow; live preview access is blocked in this environment.


## Follow-up fixes (1 Dec 2026)

- [x] Align the Life Outside Work palette with the portfolio: warm paper, forest ink, lime and orange, while retaining its distinct editorial layout.
- [x] Remove the incorrectly sourced Rider image asset rather than leave a broken or misleading thumbnail.
- [x] Replace the empty Rider media frame with a typographic panel until the original motorcycle photograph is re-uploaded.
- [x] Verify the master and ATS CV content and automated PDF checks (A4 page bounds, ATS extraction and reading order).
- [x] Re-run final browser checks and Pages deployment after the Rider photo and palette updates.
- [ ] Perform direct desktop/mobile visual inspection of the live About page and the full portfolio; automated checks are green, but this environment cannot resolve the GitHub Pages host.


## App accessibility and reliability pass (1 Dec 2026)

- [x] CareerOS: add consistent keyboard-visible focus outlines for links, buttons, form controls and custom button roles.
- [x] CareerOS: respect the operating-system reduced-motion preference across transitions and animations.
- [x] AgentLab: delay Blob URL revocation after triggering JSON export to avoid revoking the download URL before the browser has consumed it.
- [x] Confirm browser QA and Pages deployment after the CareerOS and AgentLab changes.
- [x] Complete targeted app interaction, mobile layout and persistence regression checks. A broader manual visual/keyboard review remains open.


## Final continuation pass — 1 Dec 2026

- [x] Restored the approved homepage positioning: “Hi, I’m Pritam. I build AI-enabled products that make complex work feel simple.” The regression test now asserts the exact approved copy and emphasis.
- [x] Kept the professional About section on the homepage and the separate Life Outside Work page; the two are intentionally different in content and layout.
- [x] Added automated checks for the personal page title, Explorer-first introduction, Rider chapter, original banyan-tree motorcycle image loading, image alt text, Music & Movement content, and mobile overflow.
- [x] Added same-origin reload-persistence checks for AgentLab, Ridepack, JARVIS and WealthPilot. The WealthPilot dashboard now rehydrates saved state on the pageshow lifecycle event; its portfolio data survives a reload in Chromium.
- [x] Source-level app identity review: CareerOS remains a light editorial workspace; AgentLab uses a violet/plum evaluation workbench; WealthPilot uses a forest-green finance dashboard; Ridepack uses a charcoal/orange ride-planning interface; JARVIS uses a restrained dark/amber home-control interface. Their information architecture and visual treatments are not a shared template.
- [x] Full browser workflow 46659256933 passed all four suites (portfolio, CareerOS, independent apps, games) on commit 6a0230766a6330f1cd312def4d8a577617223695.
- [x] GitHub Pages deployment 46659256930 completed successfully for the same commit, including capture of all six application preview screenshots.
- [ ] Direct live visual inspection of the deployed site remains blocked: the web preview reports the Pages URL as inaccessible and the runtime cannot resolve the host. Automated Chromium checks and deployment are green, but this is not represented as a hands-on visual review.
- [ ] Add strategic trade-off, discovery and commercial outcome evidence only after the user provides real examples; add AI evaluation/adoption metrics only when measured data is available.

## Continuation pass — 1 December 2026 (follow-up)

- [x] Diagnosed the Rider image issue from the actual GitHub Pages build artifact: `site/assets/rider-field.jpg` was a truncated/corrupted JPEG (the lower image area rendered as a grey block), despite the path existing and basic image-load checks passing.
- [x] Replaced the corrupted image with the user's original banyan-tree motorcycle photograph, preserving the `site/about/index.html` image path and alt text. Retrieved the committed JPEG back from GitHub and visually inspected it; the full photograph now renders.
- [x] Restored malformed Google Fonts `@import` statements in the master designed CV, AI Product CV, Platform CV and ATS CV. The Group Product CV correctly redirects to the Platform CV.
- [x] Improved contrast for case-study metadata, group labels and links on the dark product-work page.
- [x] Re-ran all four browser suites after the Rider asset and CV changes; portfolio, CareerOS, independent apps and games passed on commit `c16d9cf88130c761257f8c373fd8f37506c1772c`.
- [x] GitHub Pages deployment retry for commit `c16d9cf88130c761257f8c373fd8f37506c1772c` was superseded by the final successful deployment of commit `2211580bb4f6781eac54e0ffc6b2b7354e6d2031` (run `46668576279`).
- [x] Rechecked priority vacancies against employer-hosted career pages and updated `HIRING_AUDIT.md`: Solifi Senior PM AI, n8n Senior PM Enterprise, n8n Group PM AI Experience, Duvo Founding PM and Mimica Lead/Staff PM AI Automation.
- [x] Recorded country/work-authorisation constraints and separated product fit from relocation/sponsorship eligibility. No applications were submitted.
- [ ] Add strategic trade-off, customer-discovery and commercial-outcome evidence only when the user supplies specific examples; do not infer these from product scale.
- [ ] Add AI evaluation framework, production monitoring, adoption and quality metrics only when the user can substantiate the methods and results.
- [ ] Complete live visual inspection of the deployed site on the user's browser; local source/artifact review and automated Chromium QA do not substitute for this.
- [x] Confirmed all four browser suites passed on the code-bearing commit `85463ae86b6a98b78249b09e8a065f5c6e2201d3` (run `46668551929`); the final commit `2211580bb4f6781eac54e0ffc6b2b7354e6d2031` only adds audit/tasklist documentation and its Pages deployment succeeded.
