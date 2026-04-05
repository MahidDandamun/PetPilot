<div align="center">
  <img src="https://via.placeholder.com/1200x400/A78BFA/FFFFFF?text=PetPilot+-+Smart+Feeder+Companion" alt="PetPilot Hero Banner" width="100%" />

  <h1>🐾 PetPilot</h1>
  <p><strong>A Local-First, Bluetooth Low Energy (BLE) Companion App for Smart Pet Feeders</strong></p>
  
  <p>
    <a href="https://reactnative.dev/"><img src="https://img.shields.io/badge/React_Native-0.74-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" /></a>
    <a href="https://expo.dev/"><img src="https://img.shields.io/badge/Expo-55-000020?style=for-the-badge&logo=expo&logoColor=white" /></a>
    <a href="https://www.sqlite.org/"><img src="https://img.shields.io/badge/SQLite-Local_First-003B57?style=for-the-badge&logo=sqlite&logoColor=white" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white" /></a>
  </p>
</div>

---

## 📖 Overview

**PetPilot** is a production-ready mobile application designed to interface directly with an ESP32-based Smart Pet Feeder via **Bluetooth Low Energy (BLE)**.

Built entirely as a secure, **local-first** application, PetPilot guarantees that your pet's feeding schedules, history, and device configurations are stored securely on your device, without relying on external cloud servers or Wi-Fi networks.

## ✨ Key Features

- **📶 Direct BLE Communication:** Connects, calibrates, and sends commands directly to ESP32 hardware using `react-native-ble-plx`.
- **💾 Local-First Architecture:** Utlizes `expo-sqlite` for lighting-fast, offline data persistence.
- **⏰ Smart Scheduling:** Create, edit, and delete recurring feeding times with background local notification reminders.
- **📊 History & Analytics:** View feeding logs on beautifully animated timelines and interactive charts using `react-native-gifted-charts`.
- **🎨 Responsive UI/UX:** Built with a custom design system, fully responsive dark/light modes, and fluid layout animations powered by `react-native-reanimated`.
- **♿ Fully Accessible:** Strict adherence to screen-reader (VoiceOver/TalkBack) accessibility standards with custom labels, roles, and hints.

---

## 🏗️ Architecture & Engineering Highlights

PetPilot is built to scale and be tested effortlessly.

### The "Mock Adapter" Pattern (Hardware-Agnostic UI Development)
Developing mobile apps that rely on physical hardware is notoriously painful. PetPilot solves this by implementing an interface-driven architecture (`IBleService`). 

By toggling a single boolean, the app swaps the real Bluetooth adapter for a **`MockBleService`**. This allows developers to:
1. Build, test, and render the entire UI without the physical ESP32 feeder.
2. Export the app as a **Web Simulation** (`npx expo export -p web`) so recruiters and teammates can click through the React Native app directly in the browser!

### State Management
The project utilizes **Zustand** across cleanly separated domain stores (`useDeviceStore`, `useHistoryStore`, `useScheduleStore`). Complex asynchronous logic and SQLite interactions are abstracted away into dedicated Service layers, keeping the UI components thin, declarative, and highly performant.

### Tech Stack Details:
- **Framework:** React Native + Expo SDK 55
- **Routing:** Expo Router (File-based navigation)
- **State Management:** Zustand
- **Database:** `expo-sqlite`
- **Connectivity:** `react-native-ble-plx`
- **Animations:** `react-native-reanimated`
- **Icons:** `lucide-react-native`

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Expo CLI
- iOS Simulator or Android Studio (for native BLE testing)
- *Optional:* Physical ESP32 flashed with PetPilot firmware.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/PetPilot.git
   cd PetPilot
   ```

2. **Install dependencies:**
   *(Note: Always use `npx expo install` to ensure package compatibility with the Expo SDK)*
   ```bash
   npx expo install
   ```

3. **Run the Application (Mock Mode / Web):**
   To view the UI simulation in your browser without hardware:
   ```bash
   npx expo start --web
   ```

4. **Run the Application (Native Mobile):**
   ```bash
   npx expo start
   ```
   *Press `i` for iOS Simulator or `a` for Android Emulator.*

---

## 📸 Showcase

> *(Tip for Portfolio: Embed your iOS/Android screen recording GIFs here showing the timeline animations, BLE connection modal, and the custom Toast error handling!)*

<div align="center">
  <img src="https://via.placeholder.com/250x500/F3F4F6/2D3142?text=App+GIF+1" width="30%" />
  <img src="https://via.placeholder.com/250x500/F3F4F6/2D3142?text=App+GIF+2" width="30%" />
  <img src="https://via.placeholder.com/250x500/F3F4F6/2D3142?text=App+GIF+3" width="30%" />
</div>

---

## 📄 License & Contact
Created by **Norline Dandamun** as a showcase of Advanced Mobile + IoT Engineering.
Feel free to browse the source code to explore the Zustand/SQLite/BLE patterns implemented!
