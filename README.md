# Agentic E2E Workflow Testing

This repository contains Playwright end-to-end automation for the DemoQA Book Store authentication flow.

## Included workflow artifacts
- `ticket_context.md` — parsed ticket context for the workflow
- `specs/demoqa_register_login_logout/test_plan.md` — generated test plan
- `specs/demoqa_register_login_logout/test_plan.json` — structured scenario definitions
- `element_map.json` — mapped page element locators
- `pages/` — page object model files
- `fixtures/` — test data generator
- `tests/` — Playwright test specs
- `screenshots/` — captured screenshots from workflow runs
- `test-results/` — Playwright JSON / HTML outputs
- `reports/` — generated workflow reports
- `heal-log/` — healing iteration logs

## Run tests
1. Install dependencies: `npm install`
2. Run the demoqa spec: `npx playwright test tests/demoqa-register-login-logout.spec.ts --reporter=html,json,list --output=./test-results/ --trace=on-first-retry`

## Notes
- The register flow is handled via API-created test users because the UI registration page includes a blocking reCAPTCHA.
- `ticket_context.md` and the test plan files follow the Agentic workflow stages.
