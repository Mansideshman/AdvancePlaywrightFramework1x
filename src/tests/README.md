# Tests Module

This directory contains Playwright test specifications and test suites.

## Structure

```
tests/
├── auth/
│   ├── login.spec.ts
│   └── logout.spec.ts
├── dashboard/
│   ├── dashboard.spec.ts
│   └── widgets.spec.ts
├── example.spec.ts
└── README.md
```

## Test File Naming

- Use `.spec.ts` extension for test files
- Use descriptive names: `feature.spec.ts`
- Organize in folders by feature/page

## Writing Tests

### Basic Test Structure

```typescript
import { test, expect } from '@playwright/test';
import { logger } from '@utils/index';
import { LoginPage } from '@pages/loginPage';

test.describe('Login Feature', () => {
  test.beforeEach(async ({ page }) => {
    logger.info('Starting test - navigating to login page');
    await page.goto('https://example.com/login');
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.login('user@example.com', 'password123');
    
    await expect(page).toHaveURL('**/dashboard');
    logger.info('Login successful');
  });

  test('should display error for invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.login('user@example.com', 'wrongpassword');
    
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Invalid password');
    logger.warn('Expected error displayed');
  });

  test.afterEach(async ({ page }) => {
    logger.info('Test completed');
  });
});
```

## Test Naming Convention

✅ Good test names:
- `should login successfully with valid credentials`
- `should display error for invalid email`
- `should navigate to dashboard after login`
- `should remember user credentials when checkbox is checked`

❌ Bad test names:
- `test1`
- `login`
- `works`
- `verify`

## Using Page Objects

```typescript
import { LoginPage } from '@pages/loginPage';

test('login flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login('user@example.com', 'password');
});
```

## Using Test Data

```typescript
import { DataLoader } from '@utils/dataLoader';

test.describe('Login with multiple users', () => {
  const users = DataLoader.loadCSVData('users.csv');

  users.forEach(user => {
    test(`should login as ${user.email}`, async ({ page }) => {
      // Test implementation
    });
  });
});
```

## Using Fixtures

```typescript
import { test, expect } from '@fixtures/auth.fixture';

test('access protected page', async ({ authenticatedPage }) => {
  // authenticatedPage is already authenticated
});
```

## Best Practices

- ✅ Use Page Objects for page interactions
- ✅ Use Fixtures for common setup
- ✅ Use meaningful test names
- ✅ Add logging for debugging
- ✅ One assertion per test (or related assertions)
- ✅ Use data-driven tests with test data files
- ✅ Group related tests with `test.describe()`
- ✅ Use `test.beforeEach()` and `test.afterEach()`
- ✅ Use `expect()` for assertions
- ❌ Don't use sleep() for waiting - use Playwright waits
- ❌ Don't hardcode test data - use files or fixtures
- ❌ Don't create complex logic in tests - move to POMs

## Test Organization

```
tests/
├── auth/
│   ├── login.spec.ts      # Login tests
│   ├── signup.spec.ts     # Signup tests
│   └── password.spec.ts   # Password reset tests
├── dashboard/
│   ├── home.spec.ts       # Dashboard home tests
│   └── profile.spec.ts    # User profile tests
└── checkout/
    ├── cart.spec.ts       # Shopping cart tests
    └── payment.spec.ts    # Payment tests
```

## Running Tests

```bash
# Run all tests
npm test

# Run specific file
npx playwright test src/tests/login.spec.ts

# Run specific test
npx playwright test -g "should login successfully"

# Run in headed mode
npx playwright test --headed

# Run in UI mode
npx playwright test --ui

# Run with specific browser
npx playwright test --project=chromium
```

## Code Quality Checklist

Before committing any test file:

- [ ] Test file is in correct location
- [ ] Test names are descriptive
- [ ] JSDoc comments added
- [ ] Using Page Objects for interactions
- [ ] Using proper assertions
- [ ] Logging added for debugging
- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes
- [ ] Tests pass successfully

## Debugging Tests

### View Test UI
```bash
npx playwright test --ui
```

### Debug Mode
```bash
npx playwright test --debug
```

### Show Browser
```bash
npx playwright test --headed
```

### Trace Viewer
```bash
npx playwright show-trace trace.zip
```

## Common Assertion Examples

```typescript
// URL assertions
await expect(page).toHaveURL('**/dashboard');

// Visibility assertions
await expect(page.locator('#button')).toBeVisible();

// Text assertions
await expect(page.locator('h1')).toContainText('Welcome');

// Count assertions
await expect(page.locator('li')).toHaveCount(5);

// Value assertions
await expect(page.locator('input')).toHaveValue('test');

// Attribute assertions
await expect(page.locator('a')).toHaveAttribute('href', '/page');
```

## Examples

See existing test files in this directory for more examples.
