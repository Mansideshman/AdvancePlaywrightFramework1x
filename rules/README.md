# Rules Directory

## Overview
This directory contains project-wide rules and guidelines that must be followed when working on the Playwright Testing Framework.

## Files in This Directory

### 1. TEST_CASE_RULE.md
**Purpose**: Defines requirements for adding new test cases

**Key Points**:
- Mandatory type checking on every new test case
- Mandatory lint checking on every new test case
- Both checks must pass before task completion

**When to Use**: Reference this when adding or modifying any test file in `src/tests/`

### 2. AUGMENT_GUIDELINE.md
**Purpose**: Best practices for extending and augmenting the framework

**Key Topics Covered**:
- How to add new utilities
- How to add new page objects
- How to add new test cases
- How to add new API handlers
- Code structure and naming conventions
- Documentation requirements
- Quality check procedures

**When to Use**: Reference this when adding ANY new code to the project

## Quick Links

- **Adding a Test?** → See `TEST_CASE_RULE.md`
- **Extending the Framework?** → See `AUGMENT_GUIDELINE.md`
- **Need Help with Structure?** → See `AUGMENT_GUIDELINE.md` → Code Structure Rules
- **Need Help with Naming?** → See `AUGMENT_GUIDELINE.md` → Naming Conventions

## Enforcing Rules

These rules are enforced in all AI tools/editors that work on this project:
- OpenCode
- Claude Code
- Cursor
- Windsurf
- GitHub

See corresponding rule files in:
- `/.opencode/`
- `/.claudecode/`
- `/.cursor/`
- `/.windsurf/`
- `/.github/`

## Getting Started

1. Read `AUGMENT_GUIDELINE.md` first for general understanding
2. Review `TEST_CASE_RULE.md` before writing tests
3. Check the project structure in `src/` directory
4. Follow the established patterns in existing code
5. Always run quality checks before completing work

## Summary of Rules

| Rule | File | Impact |
|------|------|--------|
| Type check on new tests | `TEST_CASE_RULE.md` | Required for all test additions |
| Lint check on new tests | `TEST_CASE_RULE.md` | Required for all test additions |
| Follow naming conventions | `AUGMENT_GUIDELINE.md` | Required for all code |
| Add JSDoc comments | `AUGMENT_GUIDELINE.md` | Required for public methods |
| Use path aliases | `AUGMENT_GUIDELINE.md` | Required for all imports |
| Type annotations | `AUGMENT_GUIDELINE.md` | Required for all functions |

## Last Updated
May 27, 2026
