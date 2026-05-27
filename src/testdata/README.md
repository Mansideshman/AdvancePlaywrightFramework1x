# Test Data Module

This directory contains test data files (CSV, JSON, Excel) used for data-driven testing.

## Structure

```
testdata/
├── users.csv           # User test data (CSV format)
├── users.json          # User test data (JSON format)
├── testdata.xlsx       # Test data (Excel format)
└── README.md           # This file
```

## Supported Formats

### CSV Format (users.csv)
```csv
id,email,password,role
1,user1@example.com,password123,admin
2,user2@example.com,password456,user
3,user3@example.com,password789,guest
```

### JSON Format (users.json)
```json
{
  "users": [
    {
      "id": 1,
      "email": "user1@example.com",
      "password": "password123",
      "role": "admin"
    },
    {
      "id": 2,
      "email": "user2@example.com",
      "password": "password456",
      "role": "user"
    }
  ]
}
```

### Excel Format (testdata.xlsx)
Create sheets with headers as the first row. Data will be converted to arrays of objects.

## Usage

### Loading CSV Data

```typescript
import { DataLoader } from '@utils/dataLoader';

test('login with multiple users', async ({ page }) => {
  const users = DataLoader.loadCSVData('users.csv');
  
  for (const user of users) {
    await page.goto('https://example.com/login');
    await page.fill('#email', user.email);
    await page.fill('#password', user.password);
    await page.click('button[type="submit"]');
    // Verify login
  }
});
```

### Loading Excel Data

```typescript
import { DataLoader } from '@utils/dataLoader';

test('fill forms with excel data', async ({ page }) => {
  const data = DataLoader.loadExcelData('testdata.xlsx', 'Sheet1');
  
  for (const row of data) {
    await page.fill('#name', row.name);
    await page.fill('#email', row.email);
    await page.click('button[type="submit"]');
  }
});
```

### Loading JSON Data

```typescript
import { DataLoader } from '@utils/dataLoader';

test('use json test data', async ({ page }) => {
  const testData = DataLoader.loadJSONData('users.json');
  
  for (const user of testData.users) {
    // Use user data
  }
});
```

## Best Practices

- ✅ Keep data organized by feature/module
- ✅ Use meaningful file names
- ✅ Include headers in CSV files
- ✅ Use consistent formatting
- ✅ Add comments in JSON files
- ✅ Test data should be realistic
- ✅ Don't include sensitive data (use placeholders)
- ❌ Don't hardcode test data in test files
- ❌ Don't use production data

## File Naming Convention

- `users.csv` - User-related test data
- `products.csv` - Product-related test data
- `orders.xlsx` - Order-related test data
- `loginCases.json` - Login test scenarios

## Creating Test Data Files

### CSV
Use Excel or any text editor:
```
email,password
user1@test.com,pass123
user2@test.com,pass456
```

### JSON
```json
{
  "loginCases": [
    { "email": "user1@test.com", "password": "pass123" },
    { "email": "user2@test.com", "password": "pass456" }
  ]
}
```

### Excel
Use Excel/LibreOffice:
1. Create workbook
2. Add headers as first row
3. Add data rows
4. Save as .xlsx

## Data Loader Methods

From `@utils/dataLoader`:
- `loadCSVData(fileName)` - Load CSV file
- `loadExcelData(fileName, sheetName)` - Load Excel sheet
- `loadJSONData(fileName)` - Load JSON file
- `getExcelSheets(fileName)` - Get sheet names

## Examples

See test data files in this directory for usage examples.
