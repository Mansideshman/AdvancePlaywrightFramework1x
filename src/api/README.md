# API Module

This directory contains API clients and handlers for communicating with backend services.

## Structure

```
api/
├── userApi.ts          # User API endpoints
├── authApi.ts          # Authentication API endpoints
├── index.ts            # Module exports
└── README.md           # This file
```

## Usage

### Creating an API Handler

```typescript
export class UserAPI {
  constructor(private baseUrl: string) {}

  async getUser(userId: string): Promise<any> {
    const response = await fetch(`${this.baseUrl}/users/${userId}`);
    return response.json();
  }

  async createUser(userData: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/users`, {
      method: 'POST',
      body: JSON.stringify(userData),
      headers: { 'Content-Type': 'application/json' }
    });
    return response.json();
  }
}
```

### Using in Tests

```typescript
import { test } from '@playwright/test';
import { UserAPI } from '@api/userApi';

test('create user via API', async ({ page }) => {
  const api = new UserAPI('https://api.example.com');
  const user = await api.createUser({ name: 'John' });
  expect(user.id).toBeTruthy();
});
```

## Best Practices

- Use TypeScript for type safety
- Add JSDoc comments
- Implement error handling
- Use async/await for async operations
- Export all public classes from index.ts

## Examples

See existing API handlers in this directory for implementation examples.
