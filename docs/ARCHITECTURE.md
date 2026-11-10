# Architecture and Design

## Overview

The framework uses Playwright Test as its execution engine and the Page Object Model (POM) to separate test intent from page-specific selectors and interactions.

## Execution flow

1. A developer or GitHub Actions starts Playwright.
2. The configuration validates BASE_URL and selects the target environment.
3. Playwright creates an isolated browser context for each test.
4. A test calls page-object methods to perform user actions.
5. Page objects interact with the training application and assert visible outcomes.
6. Playwright writes HTML/JUnit reports and retains failure diagnostics.

## Component responsibilities

| Component | Responsibility |
|---|---|
| playwright.config.ts | Test discovery, browser projects, timeouts, retries and reporters |
| src/config/environment.ts | Validates BASE_URL as an absolute HTTP/HTTPS URL |
| tests/*.spec.ts | Business scenarios and expected outcomes |
| src/pages/LoginPage.ts | Login form interactions and authentication errors |
| src/pages/InventoryPage.ts | Product listing, sorting, cart navigation and logout |
| src/pages/CartPage.ts | Cart assertions and checkout navigation |
| src/pages/CheckoutPage.ts | Checkout form, validation and order completion |
| src/test-data/users.ts | Public demo accounts, fictional checkout identity and product names |
| .github/workflows/playwright.yml | Reproducible CI execution and artifact upload |

## Architecture diagram

```mermaid
flowchart TD
    A[Local CLI / GitHub Actions] --> B[Validated Environment Config]
    B --> C[Playwright Test Runner]
    C --> D[Authentication Tests]
    C --> E[Cart Tests]
    C --> F[Checkout Tests]
    D --> G[Page Object Model]
    E --> G
    F --> G
    G --> H[LoginPage]
    G --> I[InventoryPage]
    G --> J[CartPage]
    G --> K[CheckoutPage]
    H --> L[SauceDemo Training Application]
    I --> L
    J --> L
    K --> L
    C --> M[HTML Report]
    C --> N[JUnit XML]
    C --> O[Failure Artifacts]
```

## Design decisions

- **Page Object Model:** centralizes selectors and common interactions, reducing duplication in test specifications.
- **Accessible locators:** role and label-based selectors are preferred where the target application exposes reliable accessible names.
- **Independent tests:** each test receives a fresh Playwright page/context; tests do not rely on execution order.
- **Explicit assertions:** tests verify URLs, visible content, item counts and validation messages rather than only checking that clicks completed.
- **Cross-browser projects:** the same scenarios run against Chromium, Firefox and WebKit.
- **Validated configuration:** BASE_URL must be an absolute HTTP or HTTPS URL; malformed values fail early with a clear error.
- **Failure diagnostics:** screenshots, videos and traces are retained on failure to support triage.

## Test data and safety

The target is the public SauceDemo training storefront. Its published demo credentials are used for training only. Checkout identity details are fictional. Do not add personal data, real customer records, payment details or private credentials to the repository.

## Known limitations

- The public target is outside the repository's control and may change or become unavailable.
- Browser behavior can vary with browser and operating-system versions.
- The current project focuses on desktop functional E2E coverage.
- No claim is made that this suite provides complete application, API, accessibility, security or performance coverage.
