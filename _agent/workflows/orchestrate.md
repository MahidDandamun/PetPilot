---
description: Master orchestrator — advance the project phase-by-phase
---

# Orchestrate Workflow

Use this workflow when the user asks to advance the project, work on the next phase, or needs guidance on what to do next.

## Steps

1. **Read project context**
   Read `CONTEXT.md` to determine the current phase and what has been completed.

2. **Identify the active phase**
   Cross-reference the phase table from `_agent/rules/rules.md`:
   | # | Name | Key Deliverables |
   |---|------|-----------------|
   | 0 | Skeleton | Expo init, folder structure, git setup |
   | 1 | Core Shell | Tab nav, theming, SQLite setup, placeholder screens |
   | 2 | BLE | Scan, pair, commands, status listener, device settings |
   | 3 | Data & Charts | SQLite history, timeline view, charts, CSV export |
   | 4 | Schedules | Schedule CRUD, portion config, auto-feed, calibration |
   | 5 | Polish | Notifications, animations, accessibility, error handling |
   | 6 | Cloud (future) | Auth, cloud sync, remote feeding, multi-device |

3. **List pending deliverables**
   For the current phase, identify what is done vs. what remains.

4. **Recommend next action**
   Based on pending deliverables, recommend invoking one of these workflows:
   - `/plan-feature` — if the next deliverable needs planning
   - `/implement-feature` — if a plan is already approved
   - `/debug` — if there are known bugs blocking progress
   - `/code-audit` — if the phase is complete and needs quality review

5. **Present the recommendation**
   Clearly tell the user:
   - Current phase and completion status
   - Next recommended action
   - Which workflow to invoke
   - Estimated scope (small / medium / large)

6. **Execute on approval**
   Once the user approves, invoke the recommended workflow.

## Phase Completion Checklist
Before declaring a phase complete, verify:
- [ ] All deliverables from the phase are implemented
- [ ] `npx expo lint` — zero errors
- [ ] `npx expo export --platform web` — builds clean
- [ ] Code audit passes (invoke `/code-audit`)
- [ ] `CONTEXT.md` is up to date
- [ ] Changes committed with `feat(phase-N): <description>` format
- [ ] Branch merged to `main` (or ready for merge)

## Rules
- Never skip a phase — they must be completed in order
- Always present the current status before recommending actions
- If the user wants to jump ahead, warn about missing prerequisites
- Keep recommendations concrete — "implement the schedule CRUD screen" not "work on Phase 4"
