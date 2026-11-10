# Project Roadmap

## Project 01: End-to-End QA Automation Framework

### Phase 1: Working automation baseline
Status: Complete

- [x] Initialize Node.js and TypeScript project
- [x] Configure Playwright
- [x] Implement four Page Object Model classes
- [x] Centralize demo users and fictional checkout data
- [x] Automate authentication, inventory, cart and checkout
- [x] Add positive and negative scenarios
- [x] Configure HTML and JUnit reports
- [x] Capture screenshot, video and trace on failure
- [x] Add GitHub Actions workflow
- [x] Add README, test plan, QA report and bug report template
- [x] Run clean dependency installation
- [x] Run TypeScript validation and full Chromium suite

### Phase 2: Cross-browser and framework hardening
Status: Core cross-browser baseline complete

- [x] Install Chromium, Firefox and WebKit
- [x] Add three browser projects to Playwright configuration
- [x] Execute all nine scenarios in each browser
- [x] Verify 27/27 executions passed on 2026-11-10
- [x] Replace personal checkout identity data with fictional data
- [x] Expand Git ignore rules for generated output and environment files
- [x] Add validated environment URL configuration
- [x] Add architecture and design documentation
- [x] Update test plan and dated QA execution report
- [ ] Expand checkout validation and cart boundary scenarios
- [ ] Verify CI workflow on GitHub

### Phase 3: Advanced test engineering
Status: Planned

- [ ] Add API setup and teardown tests
- [ ] Add accessibility checks with axe-core
- [ ] Add network interception and controlled failure scenarios
- [ ] Add test data builders and cleanup strategy
- [ ] Add a quality dashboard from JUnit results
- [ ] Measure and document coverage by business workflow

### Phase 4: Portfolio publication
Status: Local package prepared; GitHub publication pending

- [x] Add architecture diagram
- [x] Add application screenshots and design documentation
- [x] Document design decisions and trade-offs
- [x] Add reproducible setup and execution instructions
- [x] Add contributing guidance and publication checklist
- [ ] Create initial Git commit with a valid author email
- [ ] Publish repository to GitHub
- [ ] Verify remote GitHub Actions execution
- [x] Produce a clean source ZIP archive

## Quality rules

- Never report a test as passed unless it ran successfully.
- Separate application defects from test-code and environment failures.
- Keep tests independent and deterministic.
- Prefer accessible user-facing locators.
- Document the exact browser, environment and run date for results.
- Never commit personal information, real credentials or payment data.
