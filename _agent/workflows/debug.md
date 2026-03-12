---
description: Systematically debug and fix issues in the PetPilot app
---

# Debug Workflow

Use this workflow when the user reports a bug, error, or unexpected behavior.

## Steps

1. **Read project context**
   Read `CONTEXT.md` to understand the file map and data flow — do NOT read every file.

2. **Gather the error signal**
   Identify the exact error from one or more of:
   - User-provided error message or screenshot
   - Terminal output / stack trace
   - TypeScript compiler errors (`ts_errors.txt` or `npx expo lint`)
   - Runtime crash logs

3. **Locate the fault layer**
   Using the error signal and `CONTEXT.md`, determine which layer is likely at fault:
   | Symptom | Likely Layer |
   |---------|-------------|
   | Type error | `types/` or component props |
   | DB query fails | `services/database/` |
   | BLE timeout/crash | `services/ble/` or `hooks/useBLE.ts` |
   | State not updating | `stores/` or hook wiring |
   | UI not rendering | `components/` or `app/` screen |
   | Navigation broken | `app/` file naming or `_layout.tsx` |

4. **Read only the relevant files**
   Open the suspected file(s) with targeted line ranges. Do NOT read unrelated files.

5. **Identify the root cause**
   Explain the root cause clearly before writing any fix.

6. **Apply the fix**
   Make the minimal change needed. Prefer targeted `replace_file_content` over full rewrites.

7. **Verify the fix**
   // turbo
   Run `npx expo lint` to confirm no new errors.
   If the bug was runtime, ask the user to verify on device.

8. **Update CONTEXT.md (if needed)**
   If the fix changed any interfaces, added files, or altered data flow, update `CONTEXT.md`.

## Rules
- Always explain the root cause before fixing
- Make the smallest fix possible — avoid refactoring during debugging
- Never suppress errors with `as any` or `// @ts-ignore`
- If the bug involves BLE, check connection state handling first
- If the bug involves SQLite, verify the migration version and query parameters
