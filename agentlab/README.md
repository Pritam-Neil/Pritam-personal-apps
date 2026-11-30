# AgentLab

A local-first workbench for building repeatable tests for AI agents and manually evaluating their behavior.

## Use it

Open `index.html` in a modern browser. No build step, account, server or API key is required.

## Features

- Create, edit, search and delete test cases.
- Define category, input prompt, expected behavior and observable evaluation criteria.
- Paste actual model/agent output and record pass, partial or fail.
- Assign a 1–5 score and capture evaluator notes.
- Review run history with readable local date/time and see aggregate pass rate and average score.
- Responsive layouts, keyboard-visible focus states and reduced-motion support.
- Import an exported test suite from JSON, keeping existing cases intact.\n- Export the test suite or evaluation report as JSON.
- Persist work in browser localStorage.

## Important limitations

This is an evaluation workbench, not an automated benchmark runner. It does not call a model, execute tools, or judge outputs automatically. The evaluator records the result after reviewing the output. This keeps the initial workflow provider-neutral and makes the evaluation criteria explicit. Data remains in the current browser profile; export backups before clearing site data.

## Suggested workflow

1. Write a realistic user input.
2. Describe the expected behavior in observable terms.
3. Add criteria that can be checked consistently.
4. Run the same case against each model or agent version.
5. Save output, result, score and failure notes.
6. Compare history to identify regressions and recurring failure modes.

## Next

Provider adapters, batch runs, blinded side-by-side comparisons, rubric-weighted scoring and regression thresholds.