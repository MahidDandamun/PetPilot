---
description: Audit the codebase for rule violations and code quality issues
---

# Code Audit Workflow

Use this workflow to perform a full or targeted code quality audit against the project rules.

## Steps

1. **Read project context**
   Read `CONTEXT.md` to get the complete file map. Do NOT discover files by listing directories.

2. **Read the rules**
   Review `_agent/rules/rules.md` to get the full checklist of standards.

3. **Scan all source files**
   For each source file in `CONTEXT.md`, check for violations:

   ### TypeScript & Code Standards
   - [ ] No `any` types (use `unknown` + narrowing)
   - [ ] No inline styles (must use `StyleSheet.create`)
   - [ ] No magic numbers (must be in `constants/`)
   - [ ] No hardcoded colors (must reference `Colors.ts`)
   - [ ] All async functions have try/catch
   - [ ] `@/` alias used for all internal imports
   - [ ] Default exports for screens/components
   - [ ] Named exports for hooks, stores, utils, services

   ### Accessibility
   - [ ] All interactive elements have `accessibilityLabel`

   ### Architecture
   - [ ] Screens are thin (no direct BLE/SQLite calls)
   - [ ] Side effects in hooks, not stores
   - [ ] All SQL in `services/database/`, not inline
   - [ ] All BLE UUIDs in `constants/ble.constants.ts`
   - [ ] BLE calls check connection state before sending

   ### Code Hygiene
   - [ ] No `console.log` left in code
   - [ ] No `<div>`, `<p>`, or web-only elements
   - [ ] No `window` or `document` usage
   - [ ] No fire-and-forget DB operations (all awaited)

4. **Produce audit report**
   Create a report listing:
   - File path
   - Line number(s)
   - Rule violated
   - Severity (error / warning)
   - Suggested fix

5. **Offer auto-fix**
   Ask the user if they want violations auto-fixed. If yes, apply fixes file-by-file.

6. **Lint & build check**
   // turbo
   Run `npx expo lint` and `npx expo export --platform web` after fixes.

7. **Update CONTEXT.md**
   If any files were added, removed, or significantly changed, update `CONTEXT.md`.

## Rules
- Use `grep_search` for bulk pattern scanning (e.g., searching for `: any`, `console.log`)
- Read files with targeted line ranges, not entire files
- Group violations by severity — errors first, warnings second
- Never auto-fix without user permission
