# 🐾 PetPilot — Gemini Context

This project is a React Native + Expo mobile application designed to control and monitor an ESP32-based automatic pet feeder via Bluetooth Low Energy (BLE).

---

## 🏗️ Project Overview

- **Name:** PetPilot (Pet Feeder Companion)
- **Current Phase:** 5 (Polish)
- **Primary Tech Stack:**
    - **Framework:** React Native + Expo SDK 55
    - **Language:** TypeScript (Strict)
    - **Navigation:** Expo Router (File-based)
    - **State Management:** Zustand
    - **Storage:** `expo-sqlite` (Local-first, no cloud yet)
    - **Connectivity:** Mock BLE adapter (`MockBleService`) (BLE for ESP32 emulation)
    - **UI/UX:** Custom components, `lucide-react-native`, `react-native-reanimated`, `react-native-gifted-charts`

---

## 📂 Architecture

```text
app/             → Expo Router screens (Tabs: Dashboard, History, Schedule, Settings)
components/      → UI components (ui/, dashboard/, history/, schedule/, shared/)
services/        → Core logic (ble/, database/)
stores/          → Zustand state management (one store per domain)
hooks/           → Custom hooks (e.g., useBLE)
constants/       → Design tokens (Colors.ts, Typography.ts), BLE UUIDs
types/           → TypeScript definitions
utils/           → Pure utility functions
_agent/          → Specialized AI agent rules and workflows
```

---

## 🚀 Building & Running

```bash
# Install dependencies
npx expo install

# Start dev server
npx expo start

# Run on specific platform
npx expo start --android
npx expo start --ios
npx expo start --web

# Quality Checks
npm run lint
```

---

## 🛠️ Development Conventions

### General Rules

- **Imports:** Always use the `@/` alias for internal imports.
- **Exports:** Default exports for screens and components; named exports for everything else.
- **Styles:** Use `StyleSheet.create`; no inline styles.
- **Colors:** Use tokens from `constants/Colors.ts` with light/dark support.
- **Async Ops:** Always use `try/catch` and `await` for database and BLE operations.
- **Accessibility:** Add `accessibilityLabel` to all interactive elements.

### Domain-Specific Patterns

- **SQLite:** All SQL logic stays in `services/database/`. Use numbered migrations for schema changes.
- **BLE:** Check connection state before commands. Use mock adapters (`MockBleService.ts`) for testing.
- **State:** Stores (Zustand) hold state and simple actions. Complex side effects belong in hooks.
- **Navigation:** Screens should be thin, delegating logic to hooks and stores.

### Feature Development Flow

1. Define types in `types/`.
2. Add DB migration if needed in `services/database/`.
3. Create/extend Zustand store in `stores/`.
4. Implement service logic in `services/`.
5. Write hook wiring service + store in `hooks/`.
6. Build UI components in `components/`.
7. Compose screen in `app/`.

---

## 📝 Current Status & Progress

- **Completed (Phases 0-4):** Skeleton, Core Shell (Navigation, Theming, SQLite), BLE Integration, Data & Charts (Timeline, Gifted Charts), Schedule CRUD, Calibration Wizard.
- **Active (Phase 5):** Notifications, animations, accessibility polish, and refined error handling.
- **Future (Phase 6):** Cloud sync and multi-device support.

---

## 🤖 Agent Instructions (Priority)

When working on this project, prioritize the rules in `_agent/rules/rules.md`. These include:

- Use `npx expo install` for packages to ensure version compatibility.
- Never use `window` or `document`.
- Branching strategy: `phase/N-<description>` merged to `main` only upon phase completion.
- Commit format: `feat(phase-N): <short description>`.
