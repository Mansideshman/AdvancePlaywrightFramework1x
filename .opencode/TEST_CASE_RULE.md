# Test Case Rule

## Rule: Type Check and Lint Check on Every New Test Case

### Requirement
**Whenever a new test case is added, you MUST run both typecheck and lintcheck before completing the task.**

---

## Commands to Execute

### 1. Type Check
```bash
npm run typecheck
```
or
```bash
npx tsc --noEmit
```

### 2. Lint Check
```bash
npm run lint
```
or
```bash
npx eslint src/tests/**/*.ts
```

---

## Process Flow

1. **Create/Add New Test Case** in `src/tests/` directory
2. **Run Type Check** - Ensure no TypeScript compilation errors
3. **Run Lint Check** - Ensure code follows linting rules
4. **Fix Any Issues** - Address any errors or warnings
5. **Re-run Both Checks** - Verify all issues are resolved
6. **Complete the Task** - Only after both checks pass

---

## Example Workflow

```bash
# Step 1: Create test case
# Add new file: src/tests/my-feature.spec.ts

# Step 2: Run typecheck
npm run typecheck

# Step 3: Run lint check
npm run lint

# Step 4: Fix any errors
# Edit files to resolve issues

# Step 5: Re-run checks
npm run typecheck && npm run lint

# Step 6: If all pass, task is complete!
```

---

## Why This Rule?

- **Prevents Runtime Errors** - Type checking catches errors before execution
- **Maintains Code Quality** - Linting ensures consistent code style
- **Avoids Merge Conflicts** - Ensures code follows project standards
- **Faster CI/CD Pipeline** - Issues caught locally before pushing

---

## Failure Scenarios

If typecheck or lint fails:
1. Review the error messages
2. Fix the reported issues in the test file
3. Re-run both checks
4. Repeat until both pass

**Task is not considered complete until both checks pass.**

---

## Last Updated
May 27, 2026
