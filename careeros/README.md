# CareerOS

A private-by-default career command centre for managing a multi-market job search.

## Run locally

```bash
cd careeros
npm install
npm run dev
```

Create a production build with `npm run build`.

## Current features

- Application pipeline with editable stages: Saved, Applied, Recruiter screen, Interview, Offer, Rejected and Withdrawn.
- Add, edit and delete opportunities with role link, location, compensation, work arrangement, fit score, next action, follow-up date and notes.
- Curated initial global shortlist loaded from `opportunities.json`, including posting date, visa-sponsorship status, recommended CV and role-specific assessment.
- Each opportunity links directly to its application page and recommended CV; detailed fit rationale and eligibility caveats are available in its edit view.
- Dashboard metrics for active opportunities, due follow-ups, advanced applications and average self-assessed fit.
- Search by company, role or location and filter by stage; the pipeline stage counts are interactive filters.
- Open saved job-post links directly from the opportunity list (HTTP/HTTPS only).
- Due and overdue follow-ups are visually flagged in the pipeline.
- Follow-up queue highlights roles whose follow-up date is today or overdue.
- CSV import with required-field validation, safe stage/fit defaults and duplicate detection; CSV export for backup and analysis. CSV includes posting date, visa status, recommended CV and CV URL.
- Local browser persistence using localStorage; no account or server required.

## Data and privacy

Application data is stored in the browser's localStorage on the device where you use the app. Clearing browser data can remove it, so export CSV backups regularly. This MVP does not send application data to a server or an AI provider.

## Roadmap

- Import and validate CSV backups.
- Role-fit scorecard with explicit weighted criteria.
- Interview preparation workspace and recruiter/contact log.
- Optional AI-assisted job-description analysis with user-controlled provider configuration.

## Product note

CareerOS starts with an empty pipeline so no fictional application can be mistaken for your real job-search history. Add your own opportunities or import a CSV backup. Fit scores are manually entered assessments, not automated predictions.