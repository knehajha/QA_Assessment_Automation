# Bug Report — QA_assessment

Generated: 2026-05-22

This document records failing tests discovered by running the Playwright test runner and provides actionable details for each bug.

## Test Files (inventory)

- Dashboard.spec.js
- Login.spec.js
- Profile.spec.js
- Transaction.spec.js

---

## Runner Summary
- Start Time: 2026-05-22T05:14:46.422Z
- Duration (s): 10.655
- Expected tests: 7
- Unexpected (failed): 1

---

## Reported Bugs

### BUG-0001
- **Test File:** Dashboard.spec.js
- **Test Case / Title:** Recharge with valid integer amount
- **Status:** Failed
- **Severity:** Major
- **Environment:** Windows, Playwright 1.57.0
- **Playwright Runner Info:** project `QA_assessment`, reporter `json`
- **Steps to Reproduce:**
  1. Run `npx playwright test Dashboard.spec.js -g "Recharge with valid integer amount"`
  2. Observe the test assertion failure in the response status check
- **Actual Result:** Response status returned 302
- **Expected Result:** Response status should be 200
- **Error / Stack Trace:**
```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 302
    at D:\playwrightAutomation\QA_assessment\Dashboard.spec.js:65:29
```
- **Test attachment:** D:\playwrightAutomation\test-results\Dashboard-Recharge-with-valid-integer-amount\error-context.md
- **First Seen:** 2026-05-22
- **Notes / Workarounds:** Investigate why the endpoint returns a 302 redirect (authentication/session or incorrect endpoint). Check server logs and request URL.

---

## Next actions
- Run the failing test locally with `--debug` or add console/log statements to the test or server to capture the redirect cause.
- If you want, paste additional test-run output or allow me to automatically open and include the `error-context.md` contents.
