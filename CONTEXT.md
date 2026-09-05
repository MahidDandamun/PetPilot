# PetPilot — Project Context

> **Last updated:** 2026-04-05
> **Current Phase:** 6 (Cloud) — ready to start
> **Phases 0–5:** Completed (skeleton, core shell, BLE basics, Data & Charts, Schedules & Calibration, Polish)

---

## Tech Stack

| Layer            | Technology                                  | Version |
| ---------------- | ------------------------------------------- | ------- |
| Framework        | React Native + Expo                         | SDK 55  |
| Language         | TypeScript (strict)                         | 5.9     |
| Navigation       | Expo Router (file-based)                    | 55.x    |
| State Management | Zustand                                     | 5.x     |
| Database         | expo-sqlite (local-first)                   | 55.x    |
| BLE              | MockBleService (mock, no native dependency) | -       |
| Charts           | react-native-gifted-charts                  | 1.4     |
| Icons            | lucide-react-native                         | 0.577   |
| Fonts            | @expo-google-fonts/poppins                  | 0.4     |
| Animations       | react-native-reanimated                     | 4.2     |

---

## File Tree

```
PetPilot/
├── _agent/
│   ├── rules/
│   │   ├── rules.md                    # Core project rules (always-on)
│   │   └── token-conservation.md       # Token-saving rules (always-on)
│   └── workflows/
│       ├── plan-feature.md             # /plan-feature workflow
│       ├── implement-feature.md        # /implement-feature workflow
│       ├── debug.md                    # /debug workflow
│       ├── code-audit.md              # /code-audit workflow
│       └── orchestrate.md             # /orchestrate workflow
│
├── app/
│   ├── _layout.tsx                     # Root layout — loads fonts, splash screen, theme
│   ├── +not-found.tsx                  # 404 fallback screen
│   ├── (tabs)/
│   │   ├── _layout.tsx                 # Tab navigator — 4 tabs (Home, History, Schedule, Settings)
│   │   ├── index.tsx                   # Dashboard screen — pet status, quick stats, story bar
│   │   ├── history.tsx                 # Feed history screen — timeline + chart toggle via SegmentedControl
│   │   ├── schedule.tsx                # Schedule screen — Schedule CRUD and config
│   │   └── settings.tsx                # Settings screen — placeholder (Phase 5+)
│   └── device/
│       ├── connect.tsx                 # BLE device scan + connect screen
│       └── calibrate.tsx               # Calibration wizard — handles Tare and Calibration with ESP32
│
├── components/
│   ├── Themed.tsx                      # Theme-aware <Text> and <View> wrappers
│   ├── ExternalLink.tsx                # Opens URLs in browser
│   ├── useClientOnlyValue.ts           # SSR-safe value hook (native)
│   ├── useClientOnlyValue.web.ts       # SSR-safe value hook (web)
│   ├── useColorScheme.ts              # Color scheme hook (native)
│   ├── useColorScheme.web.ts          # Color scheme hook (web)
│   ├── ui/
│   │   ├── Avatar.tsx                  # Circular avatar with initials fallback
│   │   ├── Badge.tsx                   # Status badge (success/warning/error/info)
│   │   ├── Button.tsx                  # Primary/secondary/outline button variants
│   │   ├── Card.tsx                    # Rounded card container with shadow
│   │   └── SegmentedControl.tsx        # iOS-style segmented toggle (Logs/Charts)
│   ├── dashboard/
│   │   ├── PetStatusCard.tsx           # Shows pet name, last fed time, connection status
│   │   ├── PetStoryBar.tsx             # Horizontal scrollable pet avatars
│   │   └── QuickStatsGrid.tsx          # 2x2 grid: today's feeds, avg portion, battery, status
│   ├── history/
│   │   ├── FeedChart.tsx               # Bar chart of daily feed amounts (gifted-charts)
│   │   ├── FeedTimeline.tsx            # Chronological feed log list
│   │   └── FeedStatsSummary.tsx        # Summary cards: total feeds, avg portion, streak
│   ├── schedule/
│   │   ├── DeviceConfigCard.tsx        # Toggle Auto-feeder & set daily limits
│   │   ├── ScheduleFormModal.tsx       # Modal to create/edit feed schedules
│   │   └── ScheduleItem.tsx            # Card displaying schedule time and portion
│   └── shared/
│       └── BottomNavBar.tsx            # Custom bottom tab bar (used by tab layout)
│
├── hooks/
│   └── useBLE.ts                       # BLE scanning + connection hook (wraps BleService + useDeviceStore)
│
├── stores/
│   ├── useDeviceStore.ts               # Device state: scanning, connected device, status, errors
│   └── useHistoryStore.ts              # History state: feed logs, stats, loading, fetch actions
│
├── services/
│   ├── ble/
│   │   ├── index.ts                    # Exports active IBleService (mock only)
│   │   ├── MockBleService.ts          # Mock BLE for testing without hardware
│   │   └── types.ts                    # BLE types: PetPilotDevice, DeviceStatus, ConnectionState
│   └── database/
│       ├── db.ts                       # SQLite singleton — opens DB, runs migrations, enables FK
│       ├── migrations.ts              # Schema versioning (versions 1 & 2)
│       ├── feedQueries.ts             # Feed CRUD
│       └── scheduleQueries.ts         # Schedule and config CRUD
│
├── types/
│   └── schedule.ts                     # Types for ScheduleRecord and DeviceConfig
│
├── constants/
│   ├── Colors.ts                       # Theme colors — light/dark variants, semantic tokens
│   ├── Layout.ts                       # Spacing, border radius, layout constants
│   ├── Typography.ts                   # Font family, sizes, weights (Poppins)
│   └── ble.constants.ts                # BLE UUIDs: service, characteristics (ESP32)
│
├── utils/
│   └── csvExport.ts                    # Export feed history to CSV file + share
│
├── docs/                               # (empty — specs go here)
│
├── design_system.md                    # Full design system reference (colors, typography, spacing)
├── CONTEXT.md                          # ← YOU ARE HERE
├── package.json                        # Dependencies and scripts
├── tsconfig.json                       # TypeScript config with @/ alias
└── app.json                            # Expo app config
```

---

## Key Interfaces

### BLE Types (`services/ble/types.ts`)

```typescript
interface PetPilotDevice {
	id: string;
	name: string;
	rssi: number;
}
interface DeviceStatus {
	batteryLevel: number;
	foodLevel: number;
	isFeeding: boolean;
	lastFeedTime: number;
}
type ConnectionState = "disconnected" | "connecting" | "connected" | "error";
```

### Database (`services/database/`)

```
Table: feeds
  id          TEXT PRIMARY KEY
  timestamp   INTEGER NOT NULL
  portionSize INTEGER NOT NULL
  status      TEXT NOT NULL
Schema version: 1
```

### Zustand Stores

- **useDeviceStore** — `isScanning`, `connectedDevice`, `availableDevices`, `connectionStatus`, `deviceStatus`, `error` + setters
- **useHistoryStore** — `feedLogs`, `stats`, `isLoading`, `error` + `fetchHistory()`, `fetchStats(days)`
- **useScheduleStore** — CRUD operations and limits config for schedules, auto syncs to BLE

---

## Data Flow

ESP32 ←→ active BleService ←→ useBLE hook ←→ useDeviceStore
←→ Dashboard Screen
←→ Device Connect Screen
←→ Calibrate Screen
←→ useScheduleStore

SQLite DB ←→ {feedQueries, scheduleQueries} ←→ Store Hooks (History/Schedule) ←→ Screens

```

---

## Current Status (Phase 5)
...
### ✅ Completed
- Project skeleton and folder structure (Phase 0)
- Tab navigation with custom BottomNavBar (Phase 1)
- Theming system with light/dark support (Phase 1)
- SQLite setup with migrations (Phase 1)
- Dashboard screen with pet status, stats grid, story bar (Phase 1)
- BLE service with scan, connect, mock adapter (Phase 2)
- Device connect screen with scanning UI (Phase 2)
- Feed history queries and store (Phase 3)
- History screen with timeline + chart toggle (Phase 3)
- Polish chart visualization (gifted-charts integration) (Phase 3)
- DB Migrations for Schedules & Config table (Phase 4)
- Added `useScheduleStore.ts` & Schedule CRUD functions (Phase 4)
- UI components `ScheduleItem`, `Switch`, `ScheduleFormModal`, `DeviceConfigCard` (Phase 4)
- Calibrate screen (`tare`, `calibrate`) via BLE commands (Phase 4)
- Haptics added to key schedule interactions (Phase 4)
- `services/ble/index.ts` exported active service for iOS vs Android testing (Phase 4)
- Full TS and Lint checks pass on all apps & components

- Added `expo-notifications` setup and daily feed scheduled alerts (Phase 5)
- Reanimated layout animations and micro-interactions added directly to UI components (Phase 5)
- Accessibility roles and labels heavily polished across forms and actionable items (Phase 5)
- Custom Reanimated global Toast error handling linked via Zustand implemented (Phase 5)

### 🔲 Remaining
- None! Phase 5 is complete.

### 🔲 Future Phases
- Phase 6: Cloud sync (future)

---

## Conventions Quick Reference

| Convention | Details |
|------------|---------|
| Imports | Always use `@/` alias |
| Exports | Default for screens/components, named for everything else |
| Styles | `StyleSheet.create` only, no inline |
| Colors | Always from `constants/Colors.ts`, never hardcoded |
| Async | Always try/catch, always await DB ops |
| Screens | Thin — delegate to hooks |
| BLE | Check connection state before commands |
| Commits | `feat(phase-N): <description>` |
| Branch | `phase/N-description` |
```
