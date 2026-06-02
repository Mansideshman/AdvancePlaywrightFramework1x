# Advanced Playwright Testing Framework

A comprehensive, enterprise-grade testing framework built with Playwright and TypeScript, designed for modern web application testing with best practices, detailed documentation, and CI/CD integration.

## 🚀 Features

- **Playwright Integration** - Modern E2E testing with Chromium, Firefox, and WebKit
- **TypeScript Support** - Fully typed codebase for better IDE support and type safety
- **Page Object Model** - Clean separation of concerns with page object pattern
- **Environment Configuration** - Flexible environment management with dotenv
- **Comprehensive Logging** - Winston-based logging with file and console output
- **Data-Driven Testing** - Support for CSV and Excel test data loading
- **Multi-Environment Support** - Easy switching between dev, staging, and production
- **Cross-Browser Testing** - Automated testing across multiple browsers
- **CI/CD Ready** - Pre-configured for GitHub Actions and automated pipelines
- **Code Quality** - TypeScript strict mode, ESLint, and comprehensive linting
- **Project Guidelines** - Detailed rules and augmentation guidelines for framework extension

## 📁 Project Structure

```
AdvancePlaywrightFramework/
├── src/
│   ├── api/              # API clients and handlers
│   ├── config/           # Configuration files
│   ├── fixtures/         # Test fixtures and data
│   ├── pages/            # Page Object Models
│   ├── testdata/         # Test data files (CSV, JSON, Excel)
│   ├── tests/            # Test specifications
│   └── utils/            # Utility functions and helpers
├── tests/                # Additional test configurations
├── rules/                # Project rules and guidelines
│   ├── TEST_CASE_RULE.md
│   ├── AUGMENT_GUIDELINE.md
│   └── README.md
├── .github/              # GitHub configuration and workflows
├── .opencode/            # OpenCode AI tool configuration
├── .claudecode/          # Claude Code configuration
├── .cursor/              # Cursor editor configuration
├── .windsurf/            # Windsurf editor configuration
├── playwright.config.ts  # Playwright configuration
├── tsconfig.json         # TypeScript configuration
├── package.json          # Project dependencies
└── README.md             # This file
```

## 🛠️ Tech Stack

- **Playwright** - E2E testing framework
- **TypeScript** - Type-safe JavaScript
- **Node.js** - Runtime environment
- **Winston** - Logging library
- **csv-parse** - CSV file parsing
- **xlsx** - Excel file support
- **dotenv** - Environment variable management

## 📋 Prerequisites

- Node.js 16+ 
- npm or yarn
- Git

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Mansideshman/AdvancePlaywrightFramework1x.git
   cd AdvancePlaywrightFramework
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

4. **Create environment file**
   ```bash
   cp .env.example .env
   ```

5. **Update environment variables**
   Edit `.env` with your configuration:
   ```
   BASE_URL=http://localhost:3000
   HEADLESS=true
   BROWSER=chromium
   LOG_LEVEL=info
   ```

## ▶️ Running Tests

### Run all tests
```bash
npm test
```

### Run specific test file
```bash
npx playwright test src/tests/login.spec.ts
```

### Run tests in headed mode
```bash
npx playwright test --headed
```

### Run tests in specific browser
```bash
npx playwright test --project=chromium
```

### Run tests with UI mode
```bash
npx playwright test --ui
```

## 🔍 Code Quality

### Type Check
```bash
npm run typecheck
```
or
```bash
npx tsc --noEmit
```

### Lint Check
```bash
npm run lint
```

### Both Checks (Required before commit)
```bash
npm run typecheck && npm run lint
```

## 📝 Project Rules & Guidelines

### Important Rules

1. **TEST_CASE_RULE.md** - Every new test case requires:
   - Type checking: `npm run typecheck`
   - Lint checking: `npm run lint`
   - Both must pass before task completion

2. **AUGMENT_GUIDELINE.md** - Framework extension guidelines:
   - Naming conventions
   - File organization
   - Documentation requirements
   - Code structure rules
   - Quality check procedures

### Access Rules

Rules are available in multiple locations:
- `/rules/` - Project rules directory
- `/.github/` - GitHub configuration
- `/.opencode/` - OpenCode AI tool
- `/.claudecode/` - Claude Code configuration
- `/.cursor/` - Cursor editor configuration
- `/.windsurf/` - Windsurf editor configuration

## 📖 Documentation

### Page Object Model Example

```typescript
import { BasePage } from './basePage';

export class LoginPage extends BasePage {
  private usernameInput = '#username';
  private passwordInput = '#password';
  private loginButton = 'button[type="submit"]';

  async login(username: string, password: string): Promise<void> {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }
}
```

### Test Case Example

```typescript
import { test, expect } from '@playwright/test';
import { logger } from '@utils/index';

test.describe('Login Feature', () => {
  test('should login successfully', async ({ page }) => {
    logger.info('Starting login test');
    // Test implementation
  });
});
```

### Using Path Aliases

```typescript
// ✅ Good
import { logger } from '@utils/index';
import { LoginPage } from '@pages/loginPage';

// ❌ Avoid relative paths
import { logger } from '../utils/logger';
```

## 🔧 Configuration

### Environment Variables

Create `.env` file with:
```
NODE_ENV=test
BASE_URL=http://localhost:3000
BROWSER=chromium
HEADLESS=true
LOG_LEVEL=info
TEST_DATA_DIR=src/testdata
RETRIES=0
```

### TypeScript Configuration

Path aliases in `tsconfig.json`:
- `@api/*` - API clients
- `@config/*` - Configuration
- `@fixtures/*` - Test fixtures
- `@pages/*` - Page objects
- `@utils/*` - Utilities
- `@tests/*` - Tests
- `@testdata/*` - Test data

### Playwright Configuration

- Test directory: `./src/tests`
- Output directory: `./test-results`
- Timeout: 60 seconds
- Workers: 4 (CI) or 6 (local)
- Reporters: HTML, JSON, Allure, List

## 📊 Available Reporters

Tests generate reports in multiple formats:
- **HTML** - `playwright-report/`
- **JSON** - `test-results/results.json`
- **Allure** - `allure-results/`
- **List** - Console output

View HTML report:
```bash
npx playwright show-report
```

## 🚀 CI/CD Integration

This project is ready for GitHub Actions. Workflows will:
- Install dependencies
- Run type checks
- Run lint checks
- Execute all tests
- Generate reports
- Upload artifacts

## 📦 Available npm Scripts

```json
{
  "test": "playwright test",
  "typecheck": "tsc --noEmit",
  "lint": "eslint src/**/*.ts"
}
```

## 🤝 Contributing

When contributing to this project:

1. **Before Adding Tests**:
   - Read `/rules/TEST_CASE_RULE.md`
   - Ensure `npm run typecheck` passes
   - Ensure `npm run lint` passes

2. **Before Extending Framework**:
   - Read `/rules/AUGMENT_GUIDELINE.md`
   - Follow naming conventions
   - Add JSDoc comments
   - Use path aliases for imports

3. **Before Committing**:
   - Run all quality checks
   - Update documentation if needed
   - Keep commits focused and descriptive

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find and kill process using port
lsof -i :3000
kill -9 <PID>
```

### TypeScript Compilation Errors
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npm run typecheck
```

### Playwright Browser Issues
```bash
# Reinstall browsers
npx playwright install --with-deps
```

### Tests Timeout
- Increase timeout in `playwright.config.ts`
- Check `navigationTimeout` setting
- Verify network connectivity

## 📚 Resources

- [Playwright Documentation](https://playwright.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Testing Best Practices](https://playwright.dev/docs/best-practices)
- Project Rules: `/rules/README.md`
- Augment Guidelines: `/rules/AUGMENT_GUIDELINE.md`

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 👥 Team

- **Framework Owner** - Mansi Deshman
- **Repository** - https://github.com/Mansideshman/AdvancePlaywrightFramework1x

## 📞 Support

For issues, feature requests, or questions:
1. Check existing documentation in `/rules/`
2. Review project guidelines
3. Create an issue on GitHub
4. Contact the framework owner

## ✅ Checklist for New Contributors

- [ ] Read `TEST_CASE_RULE.md`
- [ ] Read `AUGMENT_GUIDELINE.md`
- [ ] Understand project structure
- [ ] Review existing test examples
- [ ] Set up local environment
- [ ] Run `npm run typecheck`
- [ ] Run `npm run lint`
- [ ] Run `npm test`

## 🔄 Latest Updates

**Version 1.1.0** - June 2, 2026
- Added Page Object Models for SauceDemo application:
  - `BasePage.ts` - Base page with common functionality
  - `LoginPage.ts` - Login page object model
  - `InventoryPage.ts` - Inventory/products listing page
  - `ItemDetailsPage.ts` - Individual item details page
  - `CartPage.ts` - Shopping cart page
  - `CheckoutStepOnePage.ts` - Checkout step 1 (customer info)
  - `CheckoutStepTwoPage.ts` - Checkout step 2 (shipping info)
  - `CheckoutCompletePage.ts` - Order completion page

**Version 1.0.0** - May 27, 2026
- Initial framework setup
- TypeScript configuration
- Playwright configuration
- Project rules and guidelines
- Multi-tool AI support (OpenCode, Claude Code, Cursor, Windsurf)
- GitHub Actions ready
- Comprehensive documentation

---

**Happy Testing! 🎯**
