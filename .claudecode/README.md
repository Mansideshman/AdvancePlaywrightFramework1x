# Claude Code Configuration Directory

## Overview
This directory contains Claude Code-specific configuration files and project guidelines for the Playwright Testing Framework.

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

## GitHub Workflows

This directory typically contains:
- CI/CD pipeline configurations
- Automated testing workflows
- Build and deployment scripts
- Pull request templates

## Integration with Other Directories

These guidelines are synchronized across:
- `/rules/` - Project rules
- `/.opencode/` - OpenCode configuration
- `/.claudecode/` - Claude Code configuration
- `/.cursor/` - Cursor configuration
- `/.windsurf/` - Windsurf configuration

All files maintain consistency to ensure the same standards are applied regardless of which tool is used.

## Quick Reference

| Task | Reference File |
|------|-----------------|
| Add a new test case | `TEST_CASE_RULE.md` |
| Extend the framework | `AUGMENT_GUIDELINE.md` |
| Understand naming | `AUGMENT_GUIDELINE.md` → Naming Conventions |
| Add documentation | `AUGMENT_GUIDELINE.md` → Documentation Requirements |
| Quality checks | `AUGMENT_GUIDELINE.md` → Quality Checks |

## Last Updated
May 27, 2026
