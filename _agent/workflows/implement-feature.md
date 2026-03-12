---
description: Implement a feature following the approved plan bottom-up
---

# Implement Feature Workflow

Use this workflow after a feature plan has been approved by the user.

## Prerequisites
- An approved implementation plan exists (from `/plan-feature` workflow)
- The current git branch is correct (e.g., `phase/N-description`)

## Steps

1. **Read project context**
   Read `CONTEXT.md` to confirm current state and avoid stale assumptions.

2. **Read the approved plan**
   Review the implementation plan artifact to understand all changes.

3. **Implement bottom-up** (in this exact order):
   - **Types** → Create/update interfaces in `types/`
   - **DB migration** → Add migration in `services/database/migrations.ts`
   - **DB queries** → Add query functions in `services/database/`
   - **Store** → Add state + actions in `stores/`
   - **Service** → Add service logic in `services/`
   - **Hook** → Wire service ↔ store in `hooks/`
   - **Components** → Build UI in `components/`
   - **Screen** → Compose in `app/`

4. **Lint check**
   // turbo
   Run `npx expo lint` and fix any errors.

5. **Build check**
   // turbo
   Run `npx expo export --platform web` to verify clean build.

6. **Update CONTEXT.md**
   Add any new files, interfaces, or stores to the project context file.

7. **Commit**
   Stage all changes and commit with format: `feat(phase-N): <short description>`

## Rules
- Follow `_agent/rules/rules.md` strictly (no `any`, no inline styles, etc.)
- Use `@/` alias for all imports
- Every async function must have try/catch
- Screens are thin — all logic goes through hooks
- Add `accessibilityLabel` to all interactive elements
- No `console.log` in committed code (use proper error surfaces)
- Query Context7 MCP before using any unfamiliar library API
