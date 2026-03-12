---
description: Plan a new feature end-to-end before writing any code
---

# Plan Feature Workflow

Use this workflow whenever the user asks to plan, design, or scope a new feature.

## Steps

1. **Read project context**
   Read `CONTEXT.md` at the project root to understand the current state, file map, and active phase.

2. **Identify affected layers**
   Based on the feature, determine which layers are impacted:
   - Types (`types/`)
   - Database (`services/database/`)
   - Store (`stores/`)
   - Service (`services/`)
   - Hook (`hooks/`)
   - Components (`components/`)
   - Screen (`app/`)

3. **Define new types**
   Draft any new TypeScript interfaces or type updates needed in `types/`.

4. **Propose DB migration (if needed)**
   If the feature requires new tables or columns, draft the migration SQL that would go into `services/database/migrations.ts`.

5. **Outline store changes**
   Describe new state fields and actions for the relevant Zustand store in `stores/`.

6. **Outline service logic**
   Describe any new service functions (BLE commands, DB queries, etc.).

7. **Outline hook wiring**
   Describe the hook that connects the service to the store.

8. **Outline component & screen changes**
   List new or modified components and which screen(s) will use them.

9. **Write the implementation plan**
   Produce a structured implementation plan artifact with:
   - Goal description
   - Proposed changes grouped by component
   - Verification plan (lint, build, test commands)

10. **Request user review**
    Present the plan to the user for approval before any code is written.

## Rules
- Never write production code during planning — only pseudocode or interface sketches
- Always check `CONTEXT.md` first — do NOT re-read the entire codebase
- Follow the Feature Development Flow from `_agent/rules/rules.md`
- Reference the current phase from `CONTEXT.md` to ensure the feature belongs in scope
