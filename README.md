# End-to-End QA Automation Framework

A cross-browser end-to-end test automation framework built with **Playwright Test and TypeScript**. It validates critical customer journeys against SauceDemo, a public training storefront.

## Project at a glance

- 9 functional and negative test scenarios
- Chromium, Firefox and WebKit browser projects
- Page Object Model with reusable page classes
- TypeScript strict mode and validated target URL configuration
- HTML and JUnit reports
- Failure screenshots, videos and traces
- GitHub Actions CI workflow

## What is tested

| Area | Coverage |
|---|---|
| Authentication | Successful login, locked account, missing credentials, logout |
| Inventory | Product listing and sorting |
| Shopping cart | Add, remove and cart-content validation |
| Checkout | Successful order and required-field validation |

The suite uses the publicly documented SauceDemo training credentials. Checkout identity data is fictional and must never be replaced with real personal or payment information.

## Application evidence

<details>
<summary>Login screen</summary>

![SauceDemo login screen](docs/assets/saucedemo-login.png)
</details>

<details>
<summary>Authenticated inventory screen</summary>

![SauceDemo inventory screen](docs/assets/saucedemo-inventory.png)
</details>

These screenshots show the public training target and are illustrative UI evidence, not test-run result screenshots.

## Architecture

```mermaid
flowchart TD
    A[Local CLI / GitHub Actions] --> B[Playwright Test Runner]
    B --> C[Authentication Tests]
    B --> D[Cart Tests]
    B --> E[Checkout Tests]
    C --> F[Page Object Model]
    D --> F
    E --> F
    F --> G[LoginPage]
    F --> H[InventoryPage]
    F --> I[CartPage]
    F --> J[CheckoutPage]
    G --> K[SauceDemo Training Application]
    H --> K
    I --> K
    J --> K
    B --> L[HTML Report]
    B --> M[JUnit XML]
    B --> N[Failure Artifacts]
```

For component boundaries and design decisions, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Technology

| Technology | Purpose |
|---|---|
| Playwright Test | Browser automation, fixtures and assertions |
| TypeScript | Strictly typed test implementation |
| Node.js / npm | Runtime and dependency management |
| Page Object Model | Encapsulated page interactions |
| GitHub Actions | Continuous integration |
| HTML / JUnit | Human-readable and CI-compatible reports |

## Requirements

- Node.js 20 or newer (CI uses Node.js 22)
- npm
- Git

## Install

```bash
npm ci
npx playwright install
```

On Linux CI, install browser system dependencies with:

```bash
npx playwright install --with-deps
```

## Run tests

```bash
npm run typecheck
npm test
npm run test:chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
npm run test:smoke
npm run test:regression
npm run report
```

## Configuration

The default target is `https://www.saucedemo.com`. The optional `BASE_URL` environment variable overrides it. The framework validates that the configured value is an absolute HTTP or HTTPS URL before the test run starts.

PowerShell:

```powershell
$env:BASE_URL = "https://www.saucedemo.com"
npm test
```

Bash:

```bash
BASE_URL=https://www.saucedemo.com npm test
```

Do not commit credentials, access tokens, customer information or payment data. The demo credentials in this repository are public training credentials, not private secrets.

## Repository structure

```text
.github/workflows/       GitHub Actions workflow
docs/                    Architecture, design and application screenshots
src/config/              Validated test environment configuration
src/pages/               Page Object Model classes
src/test-data/           Fictional test data and demo accounts
tests/                   Authentication, cart and checkout specs
playwright.config.ts     Browser projects and reporters
TEST_PLAN.md             Scope, scenarios and exit criteria
QA_REPORT.md             Dated execution evidence
BUG_REPORT_TEMPLATE.md   Defect reporting template
ROADMAP.md               Project completion roadmap
```

## Reports and diagnostics

Each execution produces:
- Playwright HTML report in `playwright-report/`
- JUnit XML in `test-results/`
- Screenshots, videos and traces for failed tests

Generated output is ignored by Git to keep the repository reproducible and lightweight. CI uploads reports and diagnostics as workflow artifacts.

## Quality and limitations

- Tests assert user-visible outcomes and use accessible locators where practical.
- Browser contexts are isolated per test.
- Retries are enabled only in CI; investigate flaky tests rather than treating retries as proof of stability.
- SauceDemo is a public training target. Its availability, content and behavior can change.
- Results apply only to the documented scenarios, browser versions and execution environment.
- This is a functional E2E project, not a substitute for dedicated API, accessibility, performance or security assessments.

## Documentation

- [Test plan](TEST_PLAN.md)
- [Latest QA execution report](QA_REPORT.md)
- [Architecture and design decisions](docs/ARCHITECTURE.md)
- [Bug report template](BUG_REPORT_TEMPLATE.md)
- [Roadmap](ROADMAP.md)

## License

MIT. See [LICENSE](LICENSE).

## Contributing and publication

- [Contribution guidelines](CONTRIBUTING.md)
- [GitHub publication checklist](docs/PUBLICATION_CHECKLIST.md)
