# Procedural Verification: Full Project Validation

## Commands to Execute (in order)

1. **Compile TypeScript**
   ```bash
   npm run compile
   ```
   - Checks: Type correctness, no implicit any, strict mode
   - Blocking: YES (stops if errors)
   - Output: Errors/warnings to stdout

2. **Lint Code**
   ```bash
   npm run lint
   ```
   - Checks: ESLint rules, code style
   - Blocking: YES (stops if errors)
   - Rules: Cannot disable with comments (unless approved by Tech Lead)
   - Output: Errors/warnings to stdout

3. **Run Unit Tests**
   ```bash
   npm run test
   ```
   - Checks: Unit tests pass, coverage acceptable
   - Blocking: YES (stops if failures)
   - Includes: Domain, UseCase, Hook tests
   - Excludes: Integration tests (separate run)
   - Output: Test results, coverage report

4. **Run Integration Tests** (if applicable)
   ```bash
   npm run test:integration
   ```
   - Checks: HTTP adapters, real API interactions
   - Blocking: YES (stops if failures)
   - Requires: Dev/sandbox API running
   - Output: Test results

5. **Run E2E Tests** (if applicable)
   ```bash
   npm run test:e2e
   ```
   - Checks: Full UI flows with Playwright
   - Blocking: YES (stops if failures)
   - Requires: Dev server running (npm start)
   - Output: Test results, screenshots

## Success Criteria

All of the following must be true:
- ✅ Compilation succeeds (no errors)
- ✅ Linting passes (no errors)
- ✅ Unit tests pass (100% of tests)
- ✅ Integration tests pass (if applicable)
- ✅ E2E tests pass (if applicable)
- ✅ No console errors or warnings
- ✅ No commented-out code
- ✅ No TODO comments (except test case lists during REASON phase)

## Failure Handling

| Error Type | Action |
|-----------|--------|
| Compilation error | Fix code to satisfy TypeScript |
| Lint error | Option A: Refactor to satisfy rule; Option B: Consult Tech Lead |
| Test failure | Fix implementation to make test pass |
| Integration test failure | Fix adapter or consult Tech Lead |
| E2E test failure | Fix UI or consult Tech Lead |

## Rules

- **NEVER disable linter rules** with comments like `eslint-disable` or `@ts-ignore`
- **NEVER suppress warnings** by adding ignore comments
- If there's no clear fix for a lint warning, **STOP and ask the Tech Lead**
- Present options clearly:
  - Option A: Refactor the code to satisfy the rule
  - Option B: Disable the rule (only if user explicitly approves)
  - Option C: Other approaches the user might suggest

## Shortcut Commands

For quick validation during development:
```bash
npm run validate          # compile + lint + unit tests
npm run validate:full     # compile + lint + all tests
```
