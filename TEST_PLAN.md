# Test Plan

## 1. Objective

Validate critical customer shopping journeys and authentication behavior of the SauceDemo training application using repeatable, cross-browser end-to-end tests.

## 2. Scope

### In scope
- Valid login and logout
- Locked-account and empty-credential validation
- Inventory page and product listing validation
- Product sorting
- Product addition and removal
- Cart content validation
- Successful checkout
- Checkout required-field validation

### Out of scope
- Real payment processing
- Production security assessment
- Load and stress testing
- Native mobile application testing
- Third-party service integrations

## 3. Test approach

- Risk-based functional coverage
- Positive and negative scenarios
- End-to-end workflow validation
- Independent test execution in isolated browser contexts
- Assertions on visible application outcomes
- Failure diagnostics using trace, screenshot and video artifacts
- Cross-browser execution in Chromium, Firefox and WebKit

## 4. Environment

| Item | Configuration |
|---|---|
| Application | SauceDemo public training site |
| Automation | Playwright Test |
| Language | TypeScript |
| Browser projects | Chromium, Firefox, WebKit |
| Execution | Local and GitHub Actions |
| Reporting | HTML and JUnit |

## 5. Entry criteria

- Application is reachable
- Dependencies are installed with npm ci
- Required Playwright browsers are installed
- Public training credentials are available
- No real personal or payment data is used

## 6. Exit criteria

- All in-scope tests have an execution result
- Every failure has been triaged
- No unresolved critical issue is hidden by retries
- Final execution report is reviewed
- HTML and JUnit reports are generated

## 7. Automated test scenarios

| ID | Scenario | Type | Expected result |
|---|---|---|---|
| AUTH-001 | Standard user login and inventory landing | Positive | Inventory page opens and six products are displayed |
| AUTH-002 | Locked user login | Negative | Access is rejected with a clear message |
| AUTH-003 | Empty login form | Negative | Required-field validation appears |
| AUTH-004 | User logout | Positive | Login page is displayed |
| INV-001 | Sort products Z to A | Functional | Product names appear in descending order |
| CART-001 | Add backpack to cart | Positive | Backpack appears in cart |
| CART-002 | Add and remove an item | Positive | Removed item is absent and cart is empty |
| CHK-001 | Complete checkout | End-to-end | Order confirmation appears |
| CHK-002 | Submit checkout without details | Negative | First-name validation appears |

AUTH-001 also verifies the inventory page and its expected six products. The scenarios above execute in each configured browser project, producing 27 executions per complete three-browser run.

## 8. Risks

- Public demo application availability may vary
- External application changes may invalidate selectors or expected behavior
- Network instability may cause environmental failures
- Browser engine and operating-system updates may affect timing or rendering

## 9. Reporting

Every run produces list output, HTML report and JUnit XML. Failed tests retain trace, screenshot and video artifacts for triage. CI uploads reports and diagnostics as workflow artifacts.
