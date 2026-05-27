# Fixtures Module

This directory contains Playwright test fixtures and setup/teardown logic.

## Structure

```
fixtures/
├── auth.fixture.ts     # Authentication fixtures
├── database.fixture.ts # Database fixtures
├── index.ts            # Module exports
└── README.md           # This file
```

## Usage

### Creating a Custom Fixture

```typescript
import { test as base } from '@playwright/test';

type TestFixtures = {
  authenticatedPage: void;
};

export const test = base.extend<TestFixtures>({
  authenticatedPage: async ({ page }, use) => {
    // Setup - login before test
    await page.goto('https://example.com/login');
    await page.fill('#username', 'testuser');
    await page.fill('#password', 'password');
    await page.click('button[type="submit"]');
    await page.waitForNavigation();

    // Use the fixture
    await use();

    // Teardown - logout after test
    await page.click('[data-testid="logout"]');
  },
});

export { expect } from '@playwright/test';
```

### Using Custom Fixtures in Tests

```typescript
import { test, expect } from '@fixtures/auth.fixture';

test('user dashboard', async ({ authenticatedPage }) => {
  // authenticatedPage is already logged in
  expect(page).toHaveURL('**/dashboard');
});
```

## Best Practices

- Use fixtures for common setup/teardown logic
- Keep fixtures focused and reusable
- Add JSDoc comments
- Clean up resources in teardown
- Test fixtures independently

## Common Fixtures

- Authentication/Login
- Database connections
- API client initialization
- Browser state management
- File uploads

## Examples

See existing fixtures in this directory for implementation examples.
