# Augment Guideline

## Framework Extension and Enhancement Guidelines

This guideline provides best practices for extending and augmenting the Playwright testing framework with new features, utilities, and test cases.

---

## Table of Contents
1. [Before You Start](#before-you-start)
2. [Adding New Utilities](#adding-new-utilities)
3. [Adding New Page Objects](#adding-new-page-objects)
4. [Adding New Test Cases](#adding-new-test-cases)
5. [Adding New API Handlers](#adding-new-api-handlers)
6. [Code Structure Rules](#code-structure-rules)
7. [Documentation Requirements](#documentation-requirements)
8. [Quality Checks](#quality-checks)

---

## Before You Start

1. **Understand the Current Structure**
   - Review existing code in relevant folders
   - Follow the established patterns and conventions
   - Check for similar functionality already in place

2. **Plan Your Addition**
   - Document what you're adding and why
   - Identify dependencies and affected areas
   - Consider impact on existing code

3. **Check Dependencies**
   - Verify required npm packages are installed
   - Check if new packages need to be added
   - Update `package.json` if needed

---

## Adding New Utilities

### Location
`src/utils/`

### Structure
```typescript
// Example: src/utils/myUtility.ts
export class MyUtility {
  /**
   * Description of what this utility does
   */
  static myMethod(param: string): string {
    // Implementation
    return result;
  }
}

export default MyUtility;
```

### Steps
1. Create a new `.ts` file in `src/utils/`
2. Export the utility class or function
3. Add JSDoc comments for all public methods
4. Update `src/utils/index.ts` to export new utility
5. Run type check and lint

### Example
```bash
# Create new utility
touch src/utils/dateHelper.ts

# Update index
echo "export { DateHelper } from './dateHelper';" >> src/utils/index.ts

# Check for errors
npm run typecheck && npm run lint
```

---

## Adding New Page Objects

### Location
`src/pages/`

### Structure
```typescript
// Example: src/pages/loginPage.ts
import { BasePage } from './basePage';

export class LoginPage extends BasePage {
  // Selectors
  private usernameInput = '#username';
  private passwordInput = '#password';
  private loginButton = 'button[type="submit"]';

  /**
   * Enter username
   */
  async enterUsername(username: string): Promise<void> {
    await this.fill(this.usernameInput, username);
  }

  /**
   * Login with credentials
   */
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }
}

export default LoginPage;
```

### Steps
1. Extend `BasePage` class
2. Define selectors as private properties
3. Create methods for page interactions
4. Add JSDoc comments
5. Update `src/pages/index.ts` to export
6. Run type check and lint

---

## Adding New Test Cases

### Location
`src/tests/`

### Structure
```typescript
// Example: src/tests/login.spec.ts
import { test, expect } from '@playwright/test';
import { logger } from '@utils/index';

test.describe('Login Feature', () => {
  test.beforeEach(async ({ page }) => {
    logger.info('Starting login test');
    // Setup steps
  });

  test('should successfully login', async ({ page }) => {
    // Test steps
    expect(true).toBe(true);
  });

  test.afterEach(async () => {
    logger.info('Test completed');
  });
});
```

### Steps
1. Create new `.spec.ts` file in `src/tests/`
2. Follow naming convention: `feature.spec.ts`
3. Use test groups with `test.describe()`
4. Add meaningful test names
5. Include logger statements
6. **Run BOTH checks before completing**:
   ```bash
   npm run typecheck && npm run lint
   ```

### Test Naming Convention
- ✅ `should login with valid credentials`
- ✅ `should display error for invalid password`
- ❌ `test1`, `mytest`

---

## Adding New API Handlers

### Location
`src/api/`

### Structure
```typescript
// Example: src/api/userApi.ts
export class UserAPI {
  constructor(private baseUrl: string) {}

  /**
   * Get user by ID
   */
  async getUser(userId: string): Promise<any> {
    // API call implementation
  }

  /**
   * Create new user
   */
  async createUser(userData: any): Promise<any> {
    // API call implementation
  }
}

export default UserAPI;
```

### Steps
1. Create new handler in `src/api/`
2. Implement API methods with proper typing
3. Add error handling
4. Add JSDoc comments
5. Export from `src/api/index.ts`
6. Run type check and lint

---

## Code Structure Rules

### Naming Conventions
| Item | Convention | Example |
|------|-----------|---------|
| Files | camelCase | `loginPage.ts`, `userHelper.ts` |
| Classes | PascalCase | `LoginPage`, `UserHelper` |
| Methods | camelCase | `navigateToLogin()`, `fillInput()` |
| Constants | UPPER_SNAKE_CASE | `DEFAULT_TIMEOUT`, `BASE_URL` |
| Selectors | camelCase with suffix | `submitButton`, `emailInput` |

### File Organization
```
src/
├── api/                 # API clients and handlers
├── config/             # Configuration files
├── fixtures/           # Test fixtures and data
├── pages/              # Page Object Models
├── testdata/           # Test data files (CSV, JSON, Excel)
├── tests/              # Test specifications
└── utils/              # Utility functions and helpers
```

### Import Path Rules
Always use path aliases from `tsconfig.json`:
```typescript
// ✅ Good
import { logger } from '@utils/index';
import { LoginPage } from '@pages/loginPage';

// ❌ Avoid
import { logger } from '../utils/logger';
import { LoginPage } from '../../pages/loginPage';
```

---

## Documentation Requirements

### JSDoc Comments
All public methods must have JSDoc comments:

```typescript
/**
 * Brief description of what this does
 * @param {string} param1 - Description of param1
 * @param {number} param2 - Description of param2
 * @returns {Promise<string>} Description of return value
 * @throws {Error} When something goes wrong
 * @example
 * const result = await myFunction('test', 123);
 */
async myFunction(param1: string, param2: number): Promise<string> {
  // Implementation
}
```

### README in Folders
Each major folder should have a `README.md` explaining:
- What the folder contains
- How to use the code
- Examples

### Type Annotations
All function parameters and return types must be annotated:

```typescript
// ✅ Good
function calculateSum(a: number, b: number): number {
  return a + b;
}

// ❌ Avoid
function calculateSum(a, b) {
  return a + b;
}
```

---

## Quality Checks

### Before Committing

Run these checks in order:

```bash
# 1. Type Check
npm run typecheck

# 2. Lint Check
npm run lint

# 3. Build Check (if applicable)
npm run build

# 4. Run Tests (optional)
npm test
```

### All Must Pass
- ✅ TypeScript compilation with no errors
- ✅ ESLint with no errors
- ✅ Code follows naming conventions
- ✅ JSDoc comments added
- ✅ Proper import paths used

### If Checks Fail
1. Read error messages carefully
2. Fix reported issues
3. Re-run checks
4. Repeat until all pass

---

## Common Patterns

### Pattern: Adding Logging
```typescript
import { logger } from '@utils/index';

logger.info('User logged in successfully');
logger.error('Login failed', error);
logger.warn('Timeout approaching');
logger.debug('Debug information');
```

### Pattern: Error Handling
```typescript
try {
  await action();
} catch (error) {
  logger.error('Action failed', error);
  throw new Error(`Failed to perform action: ${error.message}`);
}
```

### Pattern: Async Operations
```typescript
async function myAsyncFunction(): Promise<string> {
  try {
    const result = await someAsyncOperation();
    return result;
  } catch (error) {
    logger.error('Async operation failed', error);
    throw error;
  }
}
```

---

## Checklist Before Completing

- [ ] Code follows naming conventions
- [ ] All public methods have JSDoc comments
- [ ] Proper type annotations on all functions
- [ ] Using path aliases for imports
- [ ] No console.log() - use logger instead
- [ ] Error handling implemented
- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes
- [ ] No unused variables or imports
- [ ] Tests pass (if applicable)

---

## Questions?

Review similar existing code in the folder you're augmenting and follow the established patterns.

---

## Last Updated
May 27, 2026
