# Portfolio Design Direction & Implementation Plan

**Project:** Pritam Bhattacharjee — personal portfolio  
**Repository:** `Pritam-Neil/Pritam-personal-apps`  
**Status:** User redirected scope to a focused live-homepage refinement; implementation committed, verification pending  
**Last updated:** 2026-12-03

> This document is the source of truth for the portfolio redesign. Update the checkboxes and decision log as work progresses. Do not mark a task complete until it has been implemented and verified.

## 1. Approved creative direction

### Design concept: Precision × Flux

Combine the clarity, structure and restraint of **Precision** with the expressive teal/mint visual language of **Flux**. The result should feel like a premium, modern AI/product leader's portfolio: confident, intelligent, human and memorable — not a generic dark SaaS landing page.

### Approved decisions

- [x] Blend Precision's layout discipline with Flux's colour identity.
- [x] Support both light and dark themes with a visible theme toggle.
- [x] Use a bold visual approach: immersive project storytelling, strong imagery, purposeful motion and interactive diagrams.
- [x] Use Flux teal as the primary signature accent in both themes.
- [x] Remove lime/acid-green accents completely from the portfolio identity.
- [x] Keep the portfolio's content and claims accurate; distinguish production work, prototypes and concepts.
- [x] Review and approve the initial Precision × Flux visual direction and homepage/case-study concept.
- [x] Request a lighter, less text-heavy homepage with fewer, stronger sections.
- [x] Refine the homepage information architecture to four sections: Hero, Selected Work, Career Snapshot and Beyond Work / Builds.
- [x] Produce a detailed interactive visual mockup for the four-section homepage and chapter-based case-study template (`site/design-preview/index.html`).
- [x] User rejected the separate redesign mockup and requested a focused refinement of the existing live portfolio.
- [x] Remove the “EARLIER CAREER · ENTREPRENEURSHIP ·” block from the homepage.
- [x] Remove the Product philosophy section from the homepage.
- [x] Replace lime/acid-green homepage accents with teal while retaining the existing layout and visual personality.
- [ ] Verify live homepage rendering and responsive behaviour after deployment.

## 2. Brand and visual system

### 2.1 Colour tokens

| Role | Light theme | Dark theme | Usage |
|---|---|---|---|
| Page background | `#F7F8F5` | `#0B1214` | Main canvas |
| Primary surface | `#FFFFFF` | `#14201F` | Cards and navigation |
| Elevated surface | `#E9E8DF` | `#1B2B28` | Secondary panels |
| Primary text | `#142A26` | `#F1F5F2` | Headlines and body |
| Secondary text | `#53645D` | `#A4B5B0` | Supporting copy |
| Signature teal | `#2EA896` | `#55C7AE` | Primary actions, links, active states |
| Soft mint | `#A8D7CA` | `#8BDCCB` | Subtle highlights and visualisations |
| Border | `#DCE3DD` | `#293B38` | Dividers and card edges |

**Colour rules**
- No lime, acid green or yellow-green accent in the portfolio UI.
- Teal is the primary accent, not a decorative colour applied everywhere.
- Mint is secondary and should support teal, not compete with it.
- Gradients may blend teal and mint, used selectively for hero art and key project visuals.
- Preserve accessible contrast for all text, controls, focus indicators and hover states.
- Do not recolour independent apps or games unless they are explicitly part of a separate app-branding task.

### 2.2 Typography

- Headlines and prominent UI: **Manrope**.
- Body copy and long-form case studies: **Inter**.
- Technical labels, metadata and compact metrics: **DM Mono**.
- Use a deliberate type scale, responsive sizing and comfortable reading widths.
- Avoid oversized text that causes awkward wrapping on mobile.

### 2.3 Shape, layout and visual language

- Strong editorial grid, generous whitespace and deliberate asymmetry.
- Rounded corners used consistently; avoid excessive pill-shaped cards.
- Fine grid lines, connected-node motifs and workflow-inspired visual elements.
- Layered surfaces and restrained depth rather than heavy glassmorphism.
- High-quality real product screenshots and diagrams should take precedence over generic stock imagery.
- Use photography to add humanity and individuality, especially in personal and outdoors content.

## 3. Experience principles

1. **Show product judgement, not just job titles.** Lead with problems solved, decisions made and outcomes.
2. **Make the work explorable.** Project cards should invite interaction and lead into substantial case studies.
3. **Tell a coherent career story.** Economics → entrepreneurship → product building → enterprise scale → AI-first product leadership.
4. **Demonstrate hands-on capability.** Surface real apps, experiments, prototypes and games without confusing them with commercial production work.
5. **Be credible.** Label metrics, ownership, production status and contributions precisely.
6. **Respect the reader's time.** Strong hierarchy, scannable summaries, chapter navigation and clear calls to action.
7. **Be excellent on mobile.** No hover-only information, horizontal overflow or tiny controls.
8. **Make motion purposeful.** Motion should explain, guide or delight — never obstruct reading or accessibility.

## 4. Site-wide information architecture

- [x] Homepage design prototype — concise hero, selected work, one career snapshot, compact builds strip and footer navigation. Live homepage implementation remains pending approval.
- [ ] Experience / Case studies — detailed product stories with consistent chapter structure.
- [ ] AI product stories — Prism AI, Sentinel and other verified AI work, with production status clearly stated.
- [ ] CV hub — tailored CV paths and downloadable files, with consistent visual identity and print-friendly layouts.
- [ ] Playroom — retain its playful, independent identity while aligning shared navigation and accessibility patterns where appropriate.
- [ ] Life Outside Work — retain the photography-led, outdoors character while sharing typography, navigation and theme behaviour.
- [ ] Review all internal links, navigation labels and cross-page journeys.

## 5. Homepage plan

### 5.0 Homepage simplification — approved direction

The homepage must feel like a visual introduction and navigation hub, not a compressed CV or a long-form biography. Reduce the number of standalone sections and move supporting detail into the relevant case studies, Experience page, CV and Life Outside Work page.

**Target structure: four primary content sections plus the header/footer:**

1. **Hero** — one strong positioning statement, a short supporting line, two clear actions and a compact proof strip. Keep the abstract system visual as the visual anchor.
2. **Selected work** — three high-impact featured project cards (Enterprise platforms, AI products, Platform foundations). Each card gets one strong visual, a concise outcome-led sentence and a clear path to its case study.
3. **Career snapshot** — the single career timeline on the homepage, showing Economics → Entrepreneurship → Product / Enterprise → AI. Include only a few milestone labels and concise context. This is the one place for the career timeline; do not repeat it in the case-study showcase or individual case-study pages. Integrate leadership proof into this section rather than creating a separate leadership section.
4. **Beyond work / builds** — a compact visual strip featuring selected personal builds and a single route to Playroom and Life Outside Work. Keep this optional/short if the strongest assets are not ready.

**Footer:** contact, CV and professional links. The footer is navigation, not another content section.

**Content limits and editorial rules**
- [ ] Avoid separate homepage sections for leadership, product principles, skills/tool lists, long career history and detailed biography.
- [ ] Move detailed leadership examples and team structure to Experience / relevant case studies.
- [ ] Keep the homepage as the single home for the visual career timeline; detailed role descriptions and employment history belong in the CV / Experience content without recreating a second timeline.
- [ ] Move product principles and methodology into case studies where demonstrated by real decisions.
- [ ] Keep homepage copy concise: headline, one supporting paragraph, short card descriptions and minimal labels.
- [ ] Prefer visual proof (product imagery, diagrams, selected outcomes) over explanatory paragraphs.
- [ ] Avoid repeating the same metrics in multiple sections.
- [ ] Use progressive disclosure: visitors can click through for detail rather than seeing every detail on the homepage.
- [ ] Keep the page visually rich through composition, imagery and whitespace, not by adding more sections.

**Homepage success test:** a first-time visitor should understand who Pritam is, what kind of products he builds, the scale/context of his work and where to explore more within the first screen and one short scroll.

### 5.1 Header and navigation
- [ ] Create a clean responsive header with name/wordmark.
- [ ] Keep primary navigation concise: Work, Experience, Life Outside Work (and other destinations where appropriate).
- [ ] Add an accessible light/dark toggle with clear state.
- [ ] Persist the user's theme preference and respect system preference on first visit.
- [ ] Ensure keyboard navigation, focus visibility and mobile menu behaviour.

### 5.2 Hero
- [ ] Establish the positioning: AI product leader building intelligent systems and scalable platforms.
- [ ] Use a bold headline and concise supporting statement.
- [ ] Provide primary action to explore work and secondary action to view CV.
- [ ] Pair the copy with an original abstract system visual or carefully selected personal visual — not generic AI stock art.
- [ ] Use verified proof points only.
- [ ] Treat 10+ years and team leadership as supported career proof.
- [ ] If showing 100+ YMS and 200+ WMS sites together, label as combined reported scale and avoid implying unique deployments unless verified.

### 5.3 Selected work
- [ ] Build a visually rich, editorial project showcase rather than a uniform list of cards.
- [ ] Feature enterprise platforms (YMS/WMS), AI products (Prism AI) and platform foundations (Sentinel).
- [ ] Give each project a distinct, relevant product visual.
- [ ] Add concise problem/outcome summaries, role/ownership and verified impact.
- [ ] Make the full card or a clearly indicated action navigable and keyboard accessible.

### 5.4 Career evolution
- [ ] Create one compact, interactive career timeline on the homepage only.
- [ ] Do not add a career timeline to the Selected Work / case-studies section or repeat it on individual case-study pages.
- [ ] Keep case studies focused on the lifecycle of each product/project, not the user's overall career chronology.
- [ ] Show the progression from Economics to entrepreneurship to technology/product leadership.
- [ ] Include Sharent, QCI/STINCT, IRCTC and Skill India work, Epiphany Labs / StickMe Notes and Stackbox, with dates and claims checked against the CV.
- [ ] Explain transitions and learning, not just employer names.
- [ ] Provide a useful static fallback when motion or JavaScript is unavailable.

### 5.5 Leadership and product craft
- [ ] Explain leadership of a 17-person team (5 APMs and 12 QAs) accurately on the Experience page / relevant case study; show only a concise proof point on the homepage.
- [ ] Highlight mentoring and growing QAs into APM roles where appropriate.
- [ ] Show product operating principles and examples of cross-functional execution.
- [ ] Avoid unsupported claims about revenue, savings or business impact.

### 5.6 Independent builds and Playroom
- [ ] Showcase selected personal apps and experiments with real screenshots.
- [ ] Include games as a deliberate portfolio section, not duplicated cards.
- [ ] Distinguish shipped projects, experiments and works in progress.
- [ ] Link to the Playroom and individual projects with accurate destinations.

### 5.7 Footer
- [ ] Clear contact and professional links.
- [ ] CV access.
- [ ] Consistent theme and navigation behaviour.

## 6. Case-study template

Every substantial case study should use a consistent narrative while allowing project-specific visuals.

- [ ] **Hero:** project name, one-line outcome, role, timeframe and status.
- [ ] **At a glance:** verified metrics, scale, team/context and scope of ownership.
- [ ] **The problem:** users, workflow, business context and constraints.
- [ ] **The opportunity / vision:** what needed to change and why.
- [ ] **Product strategy:** goals, prioritisation, trade-offs and success measures.
- [ ] **Experience / system design:** product screenshots, user journeys, architecture or workflow diagrams.
- [ ] **Key decisions:** 3–4 concrete decisions with alternatives and rationale.
- [ ] **Execution:** collaboration, delivery approach, rollout and iteration.
- [ ] **Outcomes:** verified results with metric definitions and attribution caveats.
- [ ] **Reflection:** what was learned, what changed and what would be done next.
- [ ] **Related work / next case study:** useful onward navigation.

### Initial case-study priorities

- [ ] YMS — built from scratch; 100+ live sites. Validate exact timeframe, scope, customer examples and outcomes.
- [ ] WMS — 200+ sites; clarify the user's role as one of three lead PMs and distinguish inherited product scope from direct ownership.
- [ ] WMS portal/mobile UX overhaul — substantiate the reported 15%+ warehouse-worker productivity improvement and explain measurement.
- [ ] Prism AI — clearly identify production capabilities, actual user workflows and current deployment scope.
- [ ] Sentinel — explain access-management problem, capabilities, adoption and user's contribution.
- [ ] Earlier work — IRCTC revamp, Skill India portals, StickMe Notes and Sharent; validate historical details and available evidence before writing.

## 7. Theme behaviour and accessibility

- [ ] Implement theme tokens as CSS custom properties; avoid hard-coded theme colours in component styles.
- [ ] Provide light and dark modes on all portfolio pages.
- [ ] Add a visible toggle with accessible name, state and keyboard support.
- [ ] Persist preference locally; use system preference when no preference has been saved.
- [ ] Prevent theme flash on initial load where feasible.
- [ ] Check contrast for text, muted labels, badges, borders, controls and focus rings in both themes.
- [ ] Ensure charts, diagrams, screenshots and illustrations remain legible in both themes.
- [ ] Respect reduced-motion preferences.
- [ ] Keep print/CV output readable and avoid printing dark page backgrounds unnecessarily.

## 8. Motion and interaction plan

- [ ] Hero system visual: subtle connected-node or workflow animation.
- [ ] Project cards: restrained image/visual reveal on hover and focus.
- [ ] Metrics: optional count-up, only when it does not impair comprehension.
- [ ] Homepage career timeline: progressive reveal with a static fallback; do not repeat this interaction in case studies.
- [ ] Case-study chapter navigation: sticky on desktop, compact accessible navigation on mobile.
- [ ] Diagrams: optional user-controlled exploration/highlighting.
- [ ] Theme change: smooth transition without excessive flashing.
- [ ] All interactions must work by keyboard and touch; no essential hover-only content.

## 9. Responsive design

- [ ] Establish breakpoints for mobile, tablet and desktop based on content needs.
- [ ] Design mobile layouts intentionally rather than shrinking desktop compositions.
- [ ] Stack hero content cleanly and keep primary actions visible.
- [ ] Rework project showcases for narrow screens.
- [ ] Ensure diagrams have readable mobile alternatives.
- [ ] Avoid horizontal overflow at common viewport widths.
- [ ] Maintain sensible line lengths and touch target sizes.
- [ ] Test portrait and landscape layouts where relevant.

## 10. Content, evidence and asset checklist

- [ ] Audit current portfolio copy and existing CV for factual consistency.
- [ ] Verify dates, titles, project ownership and deployment numbers.
- [ ] Distinguish personal contribution from team/company outcomes.
- [ ] Do not publish illustrative mockup metrics as factual results.
- [ ] Gather real screenshots for YMS, WMS, Prism AI, Sentinel and personal builds where permitted.
- [ ] Remove or anonymise customer, employee and operational information that should not be public.
- [ ] Use original diagrams where screenshots are unavailable or confidential.
- [ ] Optimise images and provide meaningful alt text.
- [ ] Ensure all assets have appropriate rights and do not expose sensitive data.

## 11. Implementation phases and acceptance gates

### Phase 0 — Design definition (current)
- [x] Approve Precision × Flux direction.
- [x] Approve teal/mint signature accent; remove lime.
- [x] Approve light + dark modes.
- [x] Approve bold visual treatment.
- [ ] Produce detailed homepage and case-study visual mockups.
- [ ] Review and approve the visual mockups before implementation.

**Gate:** no live-site redesign until the user approves the detailed mockups. A standalone preview/mockup may be prepared for review; it must not replace or alter the live homepage.

### Phase 1 — Audit and foundation
- [ ] Audit existing HTML/CSS/JS, routes, assets and shared patterns.
- [ ] Record existing content and working interactions that must be preserved.
- [ ] Define design tokens, typography, spacing, layout, buttons, cards and navigation.
- [ ] Define theme persistence and system-preference behaviour.
- [ ] Confirm asset strategy and any missing source material.

### Phase 2 — Homepage implementation
- [ ] Implement responsive header and theme toggle.
- [ ] Implement hero and visual system artwork.
- [ ] Implement selected work showcase.
- [ ] Implement the single compact career snapshot on the homepage only.
- [ ] Implement the compact Beyond Work / Builds strip and footer navigation; do not add a standalone leadership section.
- [ ] Validate content accuracy and links.

### Phase 3 — Case-study system
- [ ] Create reusable case-study visual and content patterns.
- [ ] Implement priority case studies without inventing metrics.
- [ ] Add diagrams, screenshots, chapter navigation and related-work links.
- [ ] Validate desktop/mobile reading experience.

### Phase 4 — Supporting pages
- [ ] Align CV pages while preserving print/download usability.
- [ ] Align Life Outside Work while retaining its photography-led identity.
- [ ] Review Playroom integration without unnecessarily changing independent game/app identities.
- [ ] Audit all cross-site navigation and links.

### Phase 5 — QA and polish
- [ ] Run automated/browser checks on all changed pages.
- [ ] Test light and dark modes on every relevant route.
- [ ] Test mobile widths and check for horizontal overflow.
- [ ] Test keyboard navigation, focus states and touch interactions.
- [ ] Test reduced motion and image loading/fallbacks.
- [ ] Check console errors, broken links, missing assets and accessibility basics.
- [ ] Review typography, contrast, spacing and visual consistency.
- [ ] Fix all high-priority defects and rerun checks.

### Phase 6 — Release
- [ ] Review final diff to ensure only intended files changed.
- [ ] Commit changes with clear messages.
- [ ] Verify GitHub Actions workflows.
- [ ] Verify deployed pages and theme behaviour after deployment.
- [ ] Record release commit, workflow status and known limitations here.

## 12. QA acceptance criteria

The redesign is not complete until:

- [ ] The site looks intentional and polished at desktop, tablet and mobile widths.
- [ ] Light and dark themes both have complete, consistent styling.
- [ ] Teal is the signature accent and no lime/acid-green remains in the portfolio UI.
- [ ] All core pages share a coherent design system without losing their individual character.
- [ ] Case studies communicate problem, decisions, execution and verified impact.
- [ ] No fabricated or unverified metrics appear.
- [ ] Navigation, links, theme toggle and interactive elements work.
- [ ] No material mobile overflow, broken layouts or console errors remain.
- [ ] Automated checks pass and the deployed version is verified.

## 13. Scope and repository safety

- All work in this plan is restricted to **`Pritam-Neil/Pritam-personal-apps`**.
- Do not access, edit, commit to or otherwise modify Stackbox repositories or any other repository.
- Preserve existing working apps and games unless a task explicitly calls for a change.
- Avoid broad rewrites where targeted, testable improvements are safer.
- Do not claim browser, device or deployment QA unless it has actually been run and its result checked.

## 14. Progress log

| Date | Update |
|---|---|
| 2026-12-03 | Approved Precision × Flux; teal/mint replaces lime; light and dark modes; bold visual direction. Plan created before implementation. |
| 2026-12-03 | Approved initial visual direction. Requested a leaner homepage: four primary sections (Hero, Selected Work, Career Snapshot, Beyond Work/Builds), with detailed leadership and product principles moved to deeper pages. |
| 2026-12-03 | Clarified that the career timeline belongs only in the homepage Career Snapshot; do not duplicate it in the Selected Work/case-study section or individual case-study pages. |

## 15. Decision log

| Decision | Status |
|---|---|
| Overall direction | Approved — Precision × Flux |
| Primary accent | Approved — Flux teal |
| Secondary accent | Approved — mint |
| Lime / acid green | Rejected — do not use |
| Theme modes | Approved — light and dark toggle |
| Visual intensity | Approved — bold |
| Homepage content density | Approved — lean, visual-first, fewer sections |
| Homepage structure | Proposed — Hero, Selected Work, Career Snapshot (single career timeline), Beyond Work/Builds, Footer |
| Career timeline placement | Approved — homepage only; no duplicate in case studies |
| Implementation | Pending refined homepage and case-study mockup review |


### 2026-12-03 — Work started
- [x] Re-audited the current homepage, Experience page, Life Outside Work page and repository structure in the approved repository only.
- [x] Confirmed the current homepage still uses the previous lime/acid-green palette and the existing pages do not yet share the approved Precision × Flux system.
- [x] Corrected the remaining homepage information-architecture and Phase 2 wording so the single career snapshot and compact builds strip are explicit; no separate leadership section is planned.
- [ ] Prepare reviewable homepage and case-study mockups before live-site implementation.


### 2026-12-03 — First interactive design prototype
- Created `site/design-preview/index.html` with switchable homepage and YMS case-study views, light/dark theme toggle, responsive layouts and illustrative product/system visuals.
- The preview is separate from the live homepage. No live portfolio page has been changed.
- The YMS case-study content is explicitly a narrative/layout prototype; production screenshots, detailed capabilities, dates, ownership and impact evidence remain to be verified.
- Next checkpoint: user review of the preview. Do not implement the live redesign until approved.


### 2026-12-04 — User-directed homepage refinement
- User preferred refining the existing live portfolio rather than adopting the new standalone redesign concept.
- Removed the “EARLIER CAREER · ENTREPRENEURSHIP ·” content block and Product philosophy section from the homepage.
- Replaced lime/acid-green accent colours with teal in the homepage palette and accent treatments; retained the existing warm-paper layout, typography, imagery and section structure.
- Live homepage change committed in `site/index.html` as `2accef5559ce43d2c5fb0542d3cfb988bdfd681c`.
- Deployment and browser verification pending. The design-preview page remains a separate review artefact and is not the live homepage.
