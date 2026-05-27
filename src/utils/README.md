# Utils Module

This directory contains utility functions and helpers used throughout the framework.

## Structure

```
utils/
├── logger.ts           # Winston logger configuration
├── fileParser.ts       # CSV and Excel file parsing
├── config.ts           # Environment configuration
├── helpers.ts          # Common test helper functions
├── dataLoader.ts       # Test data loading utilities
├── index.ts            # Module exports
└── README.md           # This file
```

## Available Utilities

### Logger (logger.ts)

Centralized logging with Winston.

```typescript
import { logger } from '@utils/logger';

logger.info('Test started');
logger.warn('Warning message');
logger.error('Error occurred', error);
logger.debug('Debug information');
```

**Features:**
- Console output in development
- File logging in production
- Structured logging
- Error stack traces

### Config (config.ts)

Environment configuration management.

```typescript
import { config } from '@utils/config';

const baseUrl = config.baseUrl;
const timeout = config.timeout;
const env = config.env;
```

**Available Config:**
- `env` - Environment (test, dev, stage, prod)
- `baseUrl` - Application base URL
- `browser` - Default browser (chromium, firefox, webkit)
- `headless` - Run headless mode
- `timeout` - Test timeout in milliseconds
- `logLevel` - Logging level

### File Parser (fileParser.ts)

Parse CSV and Excel files.

```typescript
import { FileParser } from '@utils/fileParser';

// Parse CSV
const csvData = FileParser.parseCSV('users.csv');

// Parse Excel
const excelData = FileParser.parseExcel('data.xlsx', 'Sheet1');

// Get sheet names
const sheets = FileParser.getExcelSheetNames('data.xlsx');
```

**Methods:**
- `parseCSV(filePath)` - Parse CSV file
- `parseExcel(filePath, sheetName)` - Parse Excel file
- `getExcelSheetNames(filePath)` - Get sheet names

### Data Loader (dataLoader.ts)

Load test data from various file formats.

```typescript
import { DataLoader } from '@utils/dataLoader';

// Load CSV data
const users = DataLoader.loadCSVData('users.csv');

// Load Excel data
const products = DataLoader.loadExcelData('products.xlsx');

// Load JSON data
const config = DataLoader.loadJSONData('config.json');
```

**Methods:**
- `loadCSVData(fileName)` - Load CSV file
- `loadExcelData(fileName, sheetName)` - Load Excel file
- `loadJSONData(fileName)` - Load JSON file
- `getExcelSheets(fileName)` - Get sheet names

### Helpers (helpers.ts)

Common test helper functions.

```typescript
import { TestHelper } from '@utils/helpers';

// Wait for element
await TestHelper.waitForElement(page, '#button');

// Take screenshot
await TestHelper.takeScreenshot(page, 'login-page');

// Get element text
const text = await TestHelper.getText(page, 'h1');

// Check visibility
const visible = await TestHelper.isElementVisible(page, '#popup');

// Retry async operation
const result = await TestHelper.retryAsync(
  () => fetchData(),
  3,  // max retries
  1000 // delay in ms
);
```

**Methods:**
- `waitForElement(page, selector, timeout)` - Wait for element visibility
- `clickAndWait(page, selector)` - Click and wait for navigation
- `fillInput(page, selector, value)` - Fill input field
- `getText(page, selector)` - Get element text
- `isElementVisible(page, selector)` - Check visibility
- `retryAsync(fn, maxRetries, delay)` - Retry async function
- `takeScreenshot(page, name)` - Capture screenshot

## Using Utilities in Tests

```typescript
import { test } from '@playwright/test';
import { logger, config, DataLoader, TestHelper } from '@utils/index';

test('load data and test', async ({ page }) => {
  logger.info('Test started');
  
  // Navigate to app
  await page.goto(config.baseUrl);
  logger.info(`Navigated to ${config.baseUrl}`);
  
  // Load test data
  const users = DataLoader.loadCSVData('users.csv');
  logger.info(`Loaded ${users.length} users`);
  
  // Use helper
  await TestHelper.fillInput(page, '#email', users[0].email);
  
  // Take screenshot
  await TestHelper.takeScreenshot(page, 'test-result');
  
  logger.info('Test completed');
});
```

## Creating New Utilities

### Step 1: Create Utility File
```typescript
// src/utils/myUtility.ts

export class MyUtility {
  /**
   * Description of what this does
   * @param param - Parameter description
   * @returns Result description
   */
  static myMethod(param: string): string {
    return result;
  }
}

export default MyUtility;
```

### Step 2: Export from Index
```typescript
// Add to src/utils/index.ts
export { MyUtility } from './myUtility';
```

### Step 3: Use in Tests
```typescript
import { MyUtility } from '@utils/index';

MyUtility.myMethod('value');
```

## Best Practices

- ✅ Use static methods for utility classes
- ✅ Add JSDoc comments to all methods
- ✅ Type all parameters and return values
- ✅ Handle errors appropriately
- ✅ Keep utilities focused and reusable
- ✅ Export from index.ts for easy importing
- ✅ Use path aliases (@utils)
- ❌ Don't create overly complex utilities
- ❌ Don't mix concerns in one utility

## Import Path Aliases

All utilities should be imported using path aliases:

```typescript
// ✅ Good
import { logger, config } from '@utils/index';

// ❌ Avoid
import { logger } from '../utils/logger';
```

## Examples

See existing utility files in this directory for more examples.
