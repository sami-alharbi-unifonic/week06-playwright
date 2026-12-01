# Week 6 Playwright Tests

Browser tests for the Sauce Demo shop (https://www.saucedemo.com). It uses fictional demo data only.

## How to run

You need Node.js installed.

```bash
npm install
npx playwright install
npm test
```

To see the HTML report after a run:

```bash
npm run report
```

To run one browser only:

```bash
npm run test:chromium
npm run test:firefox
```

## Code checks

```bash
npm run lint
npm run format:check
```

ESLint (with the Playwright plugin) fails on hard waits such as `waitForTimeout`. Prettier checks the code style. To fix the style automatically, run `npm run format`.

## What is tested

Login and logout (`tests/auth.spec.ts`), 6 tests:

- Standard user can log in
- Locked out user is rejected
- Wrong password is rejected
- Username is required
- Password is required
- User can log out

Cart and checkout (`tests/checkout.spec.ts`), 4 tests:

- Cart shows the added product and price
- Checkout requires all fields
- Overview shows the correct order
- Purchase completes with a confirmation

## Setup

- Runs on Chromium and Firefox, so 10 tests give 20 results.
- HTML report is on. A trace is recorded when a test is retried (1 retry).
- Login details and the login steps are in `tests/fixtures.ts`.
- No hard waits. Playwright waits automatically and the checks retry.
- Elements are found with the site's `data-test` names.

## Test evidence

The whole suite was run twice. Each run used clean browser contexts.

| Run   | Result                              | Time  |
| ----- | ----------------------------------- | ----- |
| Run 1 | 20 passed (10 Chromium, 10 Firefox) | 42.5s |
| Run 2 | 20 passed (10 Chromium, 10 Firefox) | 38.0s |

The HTML report shows 20 passed, 0 failed, 0 flaky and 0 skipped.
No failures or blockers were seen.

After ESLint and Prettier were added, the suite was run again and 20 passed.

Run 1:

![Run 1](evidence/run1.png)

Run 2:

![Run 2](evidence/run2.png)

Files in the `evidence` folder:

- `run1.txt` and `run2.txt`: the terminal output of each run
- `run1.png` and `run2.png`: screenshots of that output
- `report1` and `report2`: the HTML report of each run
- `report.pdf`: a printout of the HTML report

## Scenario documentation

The `features` folder describes the tests in Gherkin. These files are documentation only and are not run by Cucumber.

## Design decisions

1. Login details and the login steps are in one fixture file, so every test uses the same ones and a change is made in one place.
2. Each test starts from a fresh browser and logs in by itself, so tests do not depend on each other.

## Known limitations

- The tests use the live public demo site, so they can fail if the site changes or is slow.
- Only 2 demo users are used (standard and locked out).
- Only one product (Sauce Labs Backpack) is used.
- Only Chromium and Firefox are covered, not Safari.
- The expected tax and total are typed in by hand for the one product.
- The test order differs between runs because tests run in parallel with 2 workers.

## Follow up items

- Add the other demo users, such as the problem user.
- Add Safari (WebKit).
- Run the tests automatically on every pull request.
