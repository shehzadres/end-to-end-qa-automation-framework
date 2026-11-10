# Contributing

This repository is a learning and portfolio project for end-to-end QA automation.

## Local setup

1. Install Node.js 20 or newer.
2. Run `npm ci`.
3. Install browser binaries with `npx playwright install`.
4. Run `npm run typecheck`.
5. Run `npm test`.

## Test conventions

- Keep each test independent and safe to run in parallel.
- Prefer user-visible role/label locators over brittle implementation selectors.
- Keep page-specific selectors and reusable interactions in the Page Object Model.
- Use fictional test data and public training accounts only.
- Assert observable outcomes, not merely that an action completed.
- Keep test names descriptive and tag scenarios with `@smoke` or `@regression` when appropriate.

## Pull request checklist

- [ ] TypeScript validation passes.
- [ ] Relevant Playwright tests pass.
- [ ] New scenarios have clear expected results.
- [ ] No personal data, credentials, tokens or payment details are included.
- [ ] Documentation and QA evidence are updated when behavior or coverage changes.
- [ ] Generated reports, browser caches and dependencies are not committed.
