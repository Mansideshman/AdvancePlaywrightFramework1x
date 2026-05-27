# Config Module

This directory contains configuration files and settings for the application.

## Structure

```
config/
├── appConfig.ts        # Application configuration
├── testConfig.ts       # Test-specific configuration
├── index.ts            # Module exports
└── README.md           # This file
```

## Usage

### Creating a Configuration File

```typescript
export const appConfig = {
  baseUrl: process.env.BASE_URL || 'http://localhost:3000',
  apiUrl: process.env.API_URL || 'http://localhost:3001',
  timeout: parseInt(process.env.TIMEOUT || '30000'),
  environment: process.env.NODE_ENV || 'test',
};

export default appConfig;
```

### Using in Tests

```typescript
import { test } from '@playwright/test';
import config from '@config/appConfig';

test('navigate to app', async ({ page }) => {
  await page.goto(config.baseUrl);
});
```

## Best Practices

- Use environment variables for sensitive data
- Provide sensible defaults
- Export config as default
- Use TypeScript for type safety
- Keep configs simple and focused

## Configuration Files

- `appConfig.ts` - General application configuration
- `testConfig.ts` - Test-specific settings (timeouts, retries, etc.)

## Examples

See existing configuration files in this directory for implementation examples.
