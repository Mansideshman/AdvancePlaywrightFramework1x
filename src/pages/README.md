# Pages Module

This directory contains Page Object Models (POM) for application pages.

## Structure

```
pages/
├── basePage.ts         # Base page class with common functionality
├── loginPage.ts        # Login page object
├── dashboardPage.ts    # Dashboard page object
├── index.ts            # Module exports
└── README.md           # This file
```

## Page Object Model Pattern

The Page Object Model is a design pattern that represents web pages as classes.

### Benefits
- ✅ Maintainability - Changes in UI only require updates in POM
- ✅ Readability - Tests read like business logic
- ✅ Reusability - Page methods can be reused across tests
- ✅ Abstraction - Hide implementation details from tests

## Creating a Page Object

```typescript
import { Page } from '@playwright/test';
import { BasePage } from './basePage';

export class LoginPage extends BasePage {
  // Define selectors as private properties
  private usernameInput = '#username';
  private passwordInput = '#password';
  private loginButton = 'button[type="submit"]';
  private errorMessage = '.error-message';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Fill username field
   * @param username - User email or username
   */
  async fillUsername(username: string): Promise<void> {
    await this.fill(this.usernameInput, username);
  }

  /**
   * Fill password field
   * @param password - User password
   */
  async fillPassword(password: string): Promise<void> {
    await this.fill(this.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLogin(): Promise<void> {
    await this.click(this.loginButton);
  }

  /**
   * Complete login flow
   * @param username - User email
   * @param password - User password
   */
  async login(username: string, password: string): Promise<void> {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLogin();
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    return await this.getText(this.errorMessage);
  }

  /**
   * Check if error message is displayed
   */
  async isErrorDisplayed(): Promise<boolean> {
    return await this.isVisible(this.errorMessage);
  }
}
```

## Using Page Objects in Tests

```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '@pages/loginPage';

test.describe('Login Page', () => {
  test('should login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('https://example.com/login');
    
    await loginPage.login('user@example.com', 'password');
    
    expect(page).toHaveURL('**/dashboard');
  });

  test('should display error for invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('https://example.com/login');
    
    await loginPage.login('user@example.com', 'wrong');
    
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Invalid password');
  });
});
```

## Best Practices

- ✅ Use private selectors - Hide CSS selectors from tests
- ✅ Use public methods - Expose business logic operations
- ✅ Add JSDoc comments - Document all public methods
- ✅ Extend BasePage - Use common functionality
- ✅ One POM per page - Keep classes focused
- ✅ Use meaningful names - Method names should describe actions
- ❌ Don't use assertions - Keep POMs assertion-free
- ❌ Don't hardcode values - Use parameters

## BasePage Methods

The `BasePage` class provides common functionality:
- `goto(url)` - Navigate to URL
- `click(selector)` - Click element
- `fill(selector, value)` - Fill input field
- `getText(selector)` - Get element text
- `isVisible(selector)` - Check visibility
- `waitForElement(selector)` - Wait for element
- `takeScreenshot(name)` - Capture screenshot

## Examples

See existing page objects in this directory for implementation examples.
