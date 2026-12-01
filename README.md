# Week 6 Playwright Tests

Browser tests for the Sauce Demo shop (https://www.saucedemo.com). It uses fictional demo data only.

## How to run

You need Node.js installed.

```bash
npm install
npx playwright install
npx playwright test
```

To see the HTML report after a run:

```bash
npx playwright show-report
```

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

| Run | Result |
|---|---|
| Run 1 | 20 passed (10 Chromium, 10 Firefox) |
| Run 2 | 20 passed (10 Chromium, 10 Firefox) |

The output and HTML reports are in the `evidence` folder.
No failures or blockers were seen.

## Design decisions

1. Login details and the login steps are in one fixture file, so every test uses the same ones and a change is made in one place.
2. Each test starts from a fresh browser and logs in by itself, so tests do not depend on each other.

## Known limitations

- The tests use the live public demo site, so they can fail if the site changes or is slow.
- Only 2 demo users are used (standard and locked out).
- Only one product (Sauce Labs Backpack) is used.
- Only Chromium and Firefox are covered, not Safari.

## Follow up items

- Add the other demo users, such as the problem user.
- Add Safari (WebKit).
- Run the tests automatically on every pull request.

## Mentor review notes

To be filled in by the mentor.

| Area | Score from 1 to 5 | Notes |
|---|---|---|
| Understanding | | |
| Correctness | | |
| Independence | | |
| Quality | | |
