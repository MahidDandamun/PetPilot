# 🐾 Pet Feeder Companion (PetPilot)

A React Native + Expo mobile app for controlling and monitoring an ESP32-based automatic pet feeder via Bluetooth Low Energy (BLE).

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native + Expo SDK 55 |
| Language | TypeScript (strict) |
| Navigation | Expo Router (file-based) |
| State | Zustand |
| BLE | react-native-ble-plx |
| Database | expo-sqlite (local-first) |
| UI Library | TBD |

## Features (Planned)

- **Dashboard** — Real-time pet feeder status (food level, bowl weight, connection)
- **Feeding History** — Timeline, daily/weekly charts, CSV export
- **Schedule Management** — CRUD feeding schedules, portion sizes, auto-feed
- **Device Settings** — BLE pairing, WiFi config, firmware info, calibration
- **Notifications** — Low food alerts, missed feeding warnings (future)

## Project Structure

```
app/             → Expo Router screens
  (tabs)/        → Tab navigation (Dashboard, History, Schedule, Settings)
  device/        → Device connection & calibration screens
components/      → Reusable UI components
hooks/           → Custom hooks
stores/          → Zustand stores
services/        → BLE & database services
types/           → TypeScript definitions
utils/           → Utility functions
docs/            → Specs & documentation
```

## Development

```bash
# Install dependencies
npm install

# Start dev server
npx expo start

# Run on specific platform
npx expo start --android
npx expo start --ios
npx expo start --web
```

## Roadmap

| Phase | Description | Status |
|-------|------------|--------|
| 0 | Skeleton setup | ✅ Done |
| 1 | Core app shell (navigation, theming, SQLite) | ⬜ Pending |
| 2 | BLE integration (ESP32 communication) | ⬜ Pending |
| 3 | Data & visualization (charts, history) | ⬜ Pending |
| 4 | Schedule management & calibration | ⬜ Pending |
| 5 | Polish & notifications | ⬜ Pending |
| 6 | Cloud migration (future) | ⬜ Pending |

## License

Private — not for distribution.
