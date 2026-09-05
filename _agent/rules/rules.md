---
trigger: always_on
---

# PetPilot — Agent Rules

## Stack

| Layer         | Technology                                        |
| ------------- | ------------------------------------------------- |
| Framework     | React Native + Expo SDK 55                        |
| Language      | TypeScript (strict)                               |
| Navigation    | Expo Router (file-based)                          |
| State         | Zustand                                           |
| Database      | expo-sqlite (local-first, NO cloud)               |
| BLE           | MockBleService (no native BLE package dependency) |
| UI            | TBD — awaiting design reference                   |
| Charts        | TBD — decide in Phase 3                           |
| Auth          | None — local-only app                             |
| Notifications | expo-notifications (Phase 5+)                     |

---

## Architecture

```
app/
  (tabs)/           → index, history, schedule, settings, _layout
  device/           → connect, calibrate
  _layout.tsx
components/
  ui/               → buttons, cards, inputs, modals
  dashboard/        → dashboard-specific components
  shared/           → cross-feature components
hooks/              → one hook per responsibility
stores/             → one Zustand store per domain
services/
  ble/              → scan, connect, commands, status
  database/         → SQLite migrations + queries
types/              → TypeScript interfaces
utils/              → pure functions, no side effects
constants/          → colors, spacing, BLE UUIDs
assets/             → images, fonts, icons
docs/               → specs
```

---

## Code Standards

1. No `any` types — use `unknown` and narrow it
2. Functional components only
3. Default exports for screens/components; named exports for everything else
4. Use `@/` alias for all internal imports
5. No inline styles — use `StyleSheet.create` or UI library classes
6. No magic numbers — define in `constants/`
7. Every async function must have try/catch
8. Screens are thin — no BLE or SQLite calls directly in screen components
9. Add `accessibilityLabel` to all interactive elements

---

## Key Rules by Domain

### SQLite

- Always `await` every DB operation — no fire-and-forget
- Use numbered migrations for every schema change
- All SQL lives in `services/database/` — never inline in components or hooks

### BLE

- Always check connection state before sending commands
- All BLE UUIDs go in `constants/ble.constants.ts`
- BLE services must have mock adapters for testing
- Wrap every BLE call in try/catch; surface errors via `useDeviceStore`

### State (Zustand)

- Stores expose state + actions only
- Side effects (DB writes, BLE commands) go in hooks — not in stores

### Navigation

- File name = route. Dynamic: `app/device/[id].tsx`
- Use `router.push/replace/back()` from `expo-router`

### Theming

- All colors in `constants/colors.ts` with `light`/`dark` variants
- Never hardcode color values in components
- Use `useColorScheme()` for dark mode

---

## Beginner Reminders

- No `<div>` or `<p>` — use `<View>`, `<Text>`, `<ScrollView>`
- Use `npx expo install <pkg>` not `npm install` — pins compatible versions
- Shake device to open Expo dev menu; `npx expo start --clear` clears cache
- Android requires runtime BLE permission (`ACCESS_FINE_LOCATION`) — always handle denied case
- `StyleSheet` doesn't support all CSS — check RN Style docs
- Never use `window` or `document` — they don't exist in React Native

---

## Feature Development Flow

1. Define types → `types/`
2. Add DB migration if needed → `services/database/`
3. Create/extend Zustand store → `stores/`
4. Implement service logic → `services/`
5. Write hook wiring service + store → `hooks/`
6. Build UI components → `components/`
7. Compose screen → `app/`
8. Write tests
9. Test on iOS + Android

---

## Testing

- **Unit**: hooks, services, stores, utils — Jest
- **Integration**: component rendering with mocked services — RNTL
- **E2E**: full flows — Maestro
- File naming: `[feature].test.ts(x)` colocated or in `__tests__/`
- BLE and SQLite must have mock adapters — never hit real hardware in tests
- Cover: happy path + top 2–3 error cases per feature

---

## Git & Commit Policy

- Branch: `phase/N-<description>` → merge to `main` only when phase is complete
- Pre-commit checklist:
    - [ ] `npx expo lint` — zero errors
    - [ ] `npx expo export --platform web` — builds clean
    - [ ] `npm test` — all tests pass
    - [ ] Tested on iOS + Android
    - [ ] No `console.log` left in code
- Commit format: `feat(phase-N): <short description>`

---

## Phases

| #   | Name           | Key Deliverables                                               |
| --- | -------------- | -------------------------------------------------------------- |
| 0   | Skeleton       | Expo init, folder structure, git setup                         |
| 1   | Core Shell     | Tab nav, theming, SQLite setup, placeholder screens            |
| 2   | BLE            | Scan, pair, commands, status listener, device settings         |
| 3   | Data & Charts  | SQLite history, timeline view, charts (TBD lib), CSV export    |
| 4   | Schedules      | Schedule CRUD, portion config, auto-feed, calibration wizard   |
| 5   | Polish         | Local notifications, animations, accessibility, error handling |
| 6   | Cloud (future) | Auth, cloud sync, remote feeding, multi-device                 |

---

## Context7 MCP

- Query before writing any non-trivial code using a new or unfamiliar library
- Always `resolve-library-id` then `query-docs`
- Follow the returned pattern faithfully — don't rely on stale knowledge

---

## Common Pitfalls

- `expo-sqlite` sync API exists but don't use it — async only
- Expo Router screens must have default exports
- Never commit partial/broken features — branch until complete
- BLE on Android: location permission required even if not using GPS
- Images need `require('./img.png')` or `{ uri: '...' }` — not plain strings
