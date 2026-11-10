# Publication Checklist

## Local repository preparation

- [x] README with setup, execution, scope and limitations
- [x] MIT license
- [x] Dependency lockfile
- [x] Git ignore rules for dependencies, generated reports and environment secrets
- [x] GitHub Actions workflow
- [x] Test plan and dated QA execution report
- [x] Architecture and design documentation
- [x] Application screenshots
- [x] Fictional checkout test data
- [x] Environment URL validation
- [x] Clean install, type-check, cross-browser execution and dependency audit

## Before publishing

- [ ] Set a valid Git author email for the initial commit
- [ ] Create the initial commit
- [ ] Create or select the intended public GitHub repository
- [ ] Add the confirmed GitHub remote
- [ ] Push the main branch
- [ ] Verify the GitHub Actions run
- [ ] Replace any repository-specific links or badges if added
- [ ] Confirm the public repository renders Mermaid and screenshots correctly

## Latest local verification

Date: 2026-11-10

- npm ci: passed
- TypeScript: passed
- Chromium: 9/9 passed
- Firefox: 9/9 passed
- WebKit: 9/9 passed
- Total: 27/27 passed
- npm audit: zero vulnerabilities
- Invalid BASE_URL: rejected as expected

Remote publication and remote CI are not complete until the corresponding GitHub actions are performed and verified.
