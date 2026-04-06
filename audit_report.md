# PetPilot — Code Audit Report

This report summarizes violations and maintenance debt found in the PetPilot codebase as of Phase 5 completion. 

> [!IMPORTANT]
> Several architectural and code standard rules are being violated across multiple files. Fixing these is critical to ensuring long-term maintainability and accessibility.

## Summary table

| Severity | Category | Violations Found | Impact |
| :--- | :--- | :--- | :--- |
| 🔴 **Error** | Architecture | Side-effects in stores (Haptics) | Store predictability |
| 🔴 **Error** | Standards | Missing `try/catch` in async database queries | App stability/crashes |
| 🔴 **Error** | Standards | Use of `: any` (types) | Type safety |
| 🔴 **Error** | Standards | Named exports for components/screens | Routing & consistency |
| 🔴 **Error** | Standards | Inline Styles (`style={{`) | Design system drift |
| 🔴 **Error** | Accessibility | Missing `accessibilityLabel` | Screen reader compatibility |
| 🟡 **Warning** | Hygiene | `console.log` & `console.error` clutter | Debugging noise |

---

## Detailed Violations

### 1. 🔴 Architecture: Side-Effects in Stores
The project rules state that stores hold state and actions, while side-effects belong in hooks.
- **File:** [useScheduleStore.ts](file:///c:/WEB%20DEVELOPMENT/projects/PetPilot/stores/useScheduleStore.ts)
- **Line:** 78
- **Violation:** `Haptics.impactAsync` called directly inside `toggleSchedule` action.
- **Fix:** Move the haptic trigger to the component calling the store action or use a separate hook.

### 2. 🔴 Standards: Missing `try/catch` in Async Functions
Every async function must use `try/catch` to prevent unhandled promise rejections.
- **Files:**
  - [feedQueries.ts](file:///c:/WEB%20DEVELOPMENT/projects/PetPilot/services/database/feedQueries.ts) (L17, L28, L50, L83)
  - [scheduleQueries.ts](file:///c:/WEB%20DEVELOPMENT/projects/PetPilot/services/database/scheduleQueries.ts) (L8, L22, L33, L44, L53, L70)
- **Violation:** Database operations are awaited but not wrapped in try/catch.
- **Fix:** Wrap with `try { ... } catch (err) { console.error(...); throw err; }`.

### 3. 🔴 Standards: Use of `: any`
Typescript should be strict. Use `unknown` and narrowing for errors or define precise types.
- **Files:**
  - [useBLE.ts](file:///c:/WEB%20DEVELOPMENT/projects/PetPilot/hooks/useBLE.ts) (L88, L113) - `err: any`
  - [Avatar.tsx](file:///c:/WEB%20DEVELOPMENT/projects/PetPilot/components/ui/Avatar.tsx) (L11) - `source: any`
  - [PetStoryBar.tsx](file:///c:/WEB%20DEVELOPMENT/projects/PetPilot/components/dashboard/PetStoryBar.tsx) (L12) - `photo: any`
- **Fix:** Change `any` to `unknown` or `ImageSourcePropType`.

### 4. 🔴 Standards: Export Patterns
Components and Screens should use default exports.
- **Files:**
  - [Button.tsx](file:///c:/WEB%20DEVELOPMENT/projects/PetPilot/components/ui/Button.tsx)
  - [Badge.tsx](file:///c:/WEB%20DEVELOPMENT/projects/PetPilot/components/ui/Badge.tsx)
  - [Avatar.tsx](file:///c:/WEB%20DEVELOPMENT/projects/PetPilot/components/ui/Avatar.tsx)
- **Violation:** Using named exports (`export function ...`) instead of `export default`.
- **Fix:** Switch to default export for these files.

### 5. 🔴 Standards: Inline Styles
"No inline styles — use `StyleSheet.create`".
- **Files:**
  - [Avatar.tsx](file:///c:/WEB%20DEVELOPMENT/projects/PetPilot/components/ui/Avatar.tsx) (L53)
  - [ScheduleFormModal.tsx](file:///c:/WEB%20DEVELOPMENT/projects/PetPilot/components/schedule/ScheduleFormModal.tsx) (L114)
  - [DeviceConfigCard.tsx](file:///c:/WEB%20DEVELOPMENT/projects/PetPilot/components/schedule/DeviceConfigCard.tsx) (L36, L44)
  - [connect.tsx](file:///c:/WEB%20DEVELOPMENT/projects/PetPilot/app/device/connect.tsx) (L118, L149)
  - [calibrate.tsx](file:///c:/WEB%20DEVELOPMENT/projects/PetPilot/app/device/calibrate.tsx) (L71, L86, L101, L114)
  - [schedule.tsx](file:///c:/WEB%20DEVELOPMENT/projects/PetPilot/app/(tabs)/schedule.tsx) (L68)
- **Fix:** Move objects to `StyleSheet.create` and reference them.

### 6. 🔴 Accessibility: Missing Labels
"Add `accessibilityLabel` to all interactive elements".
- **Components:** `Button`, `Pressable`, `TouchableOpacity` usages across the app.
- **Example:** [Button.tsx](file:///c:/WEB%20DEVELOPMENT/projects/PetPilot/components/ui/Button.tsx)'s internal `Pressable` lacks an `accessibilityLabel` prop.
- **Fix:** Add `accessibilityLabel={title}` to `Button`'s Pressable, and labels to all icons or buttons in screens.

### 7. 🟡 Hygiene: Console Clutter
- **Files:** `BleService.ts`, `MockBleService.ts`, `index.tsx` (Dashboard), `migrations.ts`.
- **Violation:** `console.log` left in production-intended code path.
- **Fix:** Remove logs or move to a developer-only logging utility/conditional.

---

## Proposed Remediation Plan

If approved, I can auto-fix these violations in the following order:
1.  **Architecture & Security**: Wrap DB queries and fix side-effects in stores.
2.  **Standards**: Convert component exports to defaults and replace `any` with `unknown`.
3.  **UI/UX**: Move all inline styles to `StyleSheet.create`.
4.  **Accessibility**: Audit and inject missing `accessibilityLabel` props.
5.  **Clean up**: Strip console logs from all files.

Would you like me to proceed with the remediation?
