# PetPilot Smart Feeder - Complete Design System & Documentation

## Table of Contents
1. [Design Tokens](#design-tokens)
2. [Typography System](#typography-system)
3. [Border Radii & Shadows](#border-radii--shadows)
4. [Component Anatomy](#component-anatomy)
5. [Screen Layouts](#screen-layouts)
6. [Animation & Transitions](#animation--transitions)

---

## Design Tokens

### Color Palette

#### Primary Colors
```
Primary (Purple):
  - Hex: #A78BFA
  - RGB: rgb(167, 139, 250)
  - Usage: Primary actions, active states, gradient accents

Primary Foreground (Text on Primary):
  - Hex: #FFFFFF
  - RGB: rgb(255, 255, 255)

Secondary (Orange):
  - Hex: #FDB891
  - RGB: rgb(253, 184, 145)
  - Usage: Secondary actions, warm accents

Secondary Foreground:
  - Hex: #2D3142
  - RGB: rgb(45, 49, 66)
```

#### Accent Colors
```
Accent Green (Success):
  - Hex: #A7F3D0
  - RGB: rgb(167, 243, 208)
  - Usage: Success states, active badges, connect buttons
  - Foreground: #2D3142

Accent Red (Error/Missed):
  - Hex: #FCA5A5
  - RGB: rgb(252, 165, 165)
  - Usage: Error states, missed feeds, destructive actions
  - Foreground: #2D3142

Accent Blue (Info):
  - Hex: #BAE6FD
  - RGB: rgb(186, 230, 253)
  - Usage: Info states, scheduled items, neutral highlights
  - Foreground: #2D3142
```

#### Base Colors
```
Background (Pure White):
  - Hex: #FFFFFF
  - RGB: rgb(255, 255, 255)

Foreground (Dark Text):
  - Hex: #2D3142
  - RGB: rgb(45, 49, 66)

Card Background:
  - Hex: #FFFFFF
  - RGB: rgb(255, 255, 255)

Card Foreground:
  - Hex: #2D3142
  - RGB: rgb(45, 49, 66)
```

#### Neutral Colors
```
Muted Background:
  - Hex: #F3F4F6
  - RGB: rgb(243, 244, 246)
  - Usage: Disabled states, inactive backgrounds

Muted Foreground (Secondary Text):
  - Hex: #6B7280
  - RGB: rgb(107, 114, 128)
  - Usage: Secondary text, captions, timestamps

Border:
  - Hex: rgba(0, 0, 0, 0.08)
  - RGB: rgba(0, 0, 0, 0.08)
  - Usage: Dividers, card borders, separators
```

#### Semantic Colors
```
Destructive (Same as Accent Red):
  - Hex: #FCA5A5
  - RGB: rgb(252, 165, 165)

Ring (Focus State):
  - Hex: #A78BFA
  - RGB: rgb(167, 139, 250)
  - Opacity: 50%
```

#### Status Badge Colors
```
Success Badge:
  - Background: #A7F3D0 (Accent Green)
  - Text: #047857 (Green-700)
  - RGB Text: rgb(4, 120, 87)

Error Badge:
  - Background: #FCA5A5 (Accent Red)
  - Text: #991B1B (Red-700)
  - RGB Text: rgb(153, 27, 27)

Warning Badge:
  - Background: rgba(253, 184, 145, 0.5) (Secondary 50%)
  - Text: #C2410C (Orange-700)
  - RGB Text: rgb(194, 65, 12)

Info Badge:
  - Background: #BAE6FD (Accent Blue)
  - Text: #1D4ED8 (Blue-700)
  - RGB Text: rgb(29, 78, 216)
```

---

## Typography System

### Font Family
```
Primary Font: 'Poppins', sans-serif
Fallback: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
```

### Font Weights
```
Normal: 400
Medium: 500
Semibold: 600
Bold: 700
```

### Font Sizes & Line Heights

#### Headings
```
H1 (Page Titles):
  - Font Size: 30px (1.875rem)
  - Font Weight: 700 (Bold)
  - Line Height: 1.3 (39px)
  - Usage: Main screen titles

H2 (Section Titles):
  - Font Size: 24px (1.5rem)
  - Font Weight: 700 (Bold)
  - Line Height: 1.4 (33.6px)
  - Usage: Card titles, section headers

H3 (Subsection Titles):
  - Font Size: 20px (1.25rem)
  - Font Weight: 600 (Semibold)
  - Line Height: 1.4 (28px)
  - Usage: Card subsections, modal headers

H4 (Component Titles):
  - Font Size: 16px (1rem)
  - Font Weight: 600 (Semibold)
  - Line Height: 1.5 (24px)
  - Usage: Small component headers
```

#### Body Text
```
Body (Default):
  - Font Size: 16px (1rem)
  - Font Weight: 400 (Normal)
  - Line Height: 1.5 (24px)
  - Usage: Default paragraph text

Body Small:
  - Font Size: 14px (0.875rem)
  - Font Weight: 400 (Normal)
  - Line Height: 1.5 (21px)
  - Usage: Secondary information, captions

Body Tiny:
  - Font Size: 12px (0.75rem)
  - Font Weight: 400 (Normal)
  - Line Height: 1.5 (18px)
  - Usage: Badges, labels, micro-text
```

#### Interactive Elements
```
Button Text:
  - Font Size: 16px (1rem)
  - Font Weight: 600 (Semibold)
  - Line Height: 1.5 (24px)

Label Text:
  - Font Size: 14px (0.875rem)
  - Font Weight: 500 (Medium)
  - Line Height: 1.5 (21px)

Input Text:
  - Font Size: 16px (1rem)
  - Font Weight: 400 (Normal)
  - Line Height: 1.5 (24px)
```

---

## Border Radii & Shadows

### Border Radius Values

#### Card Radii
```
Extra Large Cards (Pet Cards, Status Cards):
  - Border Radius: 24px (1.5rem)
  - Class: rounded-3xl

Large Cards (Feed Logs):
  - Border Radius: 24px (1.5rem)
  - Class: rounded-3xl

Medium Cards (Stats, Quick Actions):
  - Border Radius: 16px (1rem)
  - Class: rounded-2xl

Small Cards (Badges, Tags):
  - Border Radius: 12px (0.75rem)
  - Class: rounded-xl
```

#### Button Radii
```
Pill Buttons (Primary, Secondary):
  - Border Radius: 9999px (Full Round)
  - Class: rounded-full

Icon Buttons:
  - Border Radius: 9999px (Full Round)
  - Class: rounded-full
```

#### Avatar & Image Radii
```
Circular Avatars (Pet Photos):
  - Border Radius: 9999px (Full Round)
  - Class: rounded-full

Rounded Square Icons:
  - Border Radius: 16px (1rem)
  - Class: rounded-2xl
```

#### Navigation Elements
```
Bottom Nav Bar Container:
  - Border Radius: 32px (2rem)
  - Class: rounded-[2rem]

Segmented Control Container:
  - Border Radius: 9999px (Full Round)
  - Class: rounded-full

Segmented Control Segments:
  - Border Radius: 9999px (Full Round)
  - Class: rounded-full
```

### Shadow Values

#### Elevation Levels
```
Soft Shadow (Cards, Default):
  - box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)
  - Class: shadow-sm

Medium Shadow (Elevated Cards, Buttons):
  - box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)
  - Class: shadow-md

Large Shadow (Floating Elements, Bottom Nav):
  - box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)
  - Class: shadow-lg

Extra Large Shadow (Modals, Overlays):
  - box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)
  - Class: shadow-xl
```

#### Inner Shadows
```
Segmented Control Container:
  - box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)
  - Class: shadow-inner
```

---

## Component Anatomy

### 1. Primary Pill Button

#### Structure
```
Container: <button>
  - Display: Inline-Flex
  - Align Items: Center
  - Justify Content: Center
  - Width: 100% (Full width) or Auto
  - Padding: 16px 32px (Vertical: 16px, Horizontal: 32px)
  - Border Radius: 9999px (Full Round)
  - Background: #A78BFA (Primary)
  - Color: #FFFFFF (White Text)
  - Font Weight: 600 (Semibold)
  - Font Size: 16px
  - Box Shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
  - Transition: All 200ms ease
```

#### States
```
Default:
  - Background: #A78BFA
  - Opacity: 100%
  - Scale: 1

Hover:
  - Opacity: 90%

Active (Pressed):
  - Scale: 0.98
  - Transition: All 100ms ease

Disabled:
  - Background: #F3F4F6
  - Color: #6B7280
  - Cursor: Not-Allowed
  - Opacity: 60%
```

#### Variants
```
Green Connect Button:
  - Background: #A7F3D0 (Accent Green)
  - Color: #047857 (Green-800)
  - Same padding, radius, shadows

Secondary Button:
  - Background: #FDB891 (Secondary)
  - Color: #2D3142 (Foreground)
```

---

### 2. Pet Status Card

#### Structure
```
Container: <div>
  - Display: Flex
  - Flex Direction: Column
  - Width: 100%
  - Padding: 24px (1.5rem)
  - Border Radius: 24px (rounded-3xl)
  - Background: #FFFFFF
  - Box Shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
  - Gap: 24px (Between sections)

Layout Breakdown:
  1. Top Section (Flex Row):
     - Display: Flex
     - Flex Direction: Row
     - Align Items: Start
     - Gap: 16px
     - Margin Bottom: 24px

     a. Pet Photo Container:
        - Width: 80px (20rem = size-20)
        - Height: 80px
        - Border Radius: 9999px (Full Round)
        - Background: Linear Gradient (from-primary to-purple-300)
        - Padding: 4px (For gradient border effect)
        - Box Shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1)
        - Flex Shrink: 0

        Inner Image:
          - Width: 100%
          - Height: 100%
          - Border Radius: 9999px
          - Object Fit: Cover

     b. Pet Info Container:
        - Display: Flex
        - Flex Direction: Column
        - Flex: 1
        - Padding Top: 4px
        - Gap: 4px

        Pet Name (H2):
          - Font Size: 24px
          - Font Weight: 700
          - Margin Bottom: 4px

        Status Row:
          - Display: Flex
          - Align Items: Center
          - Gap: 8px
          - Font Size: 14px
          - Color: #6B7280

          Clock Icon:
            - Width: 16px
            - Height: 16px

  2. Button Section:
     - Width: 100%
     - Padding: 16px (Vertical)
     - Border Radius: 9999px
     - Background: #A78BFA (Primary)
     - Color: #FFFFFF
     - Font Weight: 600
     - Text Align: Center
     - Box Shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
```

#### Spacing
```
Outer Padding: 24px all sides
Gap between photo and info: 16px
Gap between sections: 24px
Button padding: 16px vertical, auto horizontal (full width)
```

---

### 3. Bottom Navigation Bar (Floating)

#### Structure
```
Container: <div>
  - Position: Fixed
  - Bottom: 16px
  - Left: 50%
  - Transform: translateX(-50%)
  - Width: calc(100% - 48px) [Max-width: 382px for 430px screen]
  - Padding: 12px 16px
  - Border Radius: 32px (2rem)
  - Background: #FFFFFF
  - Box Shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
  - Z-Index: 50

Layout:
  - Display: Flex
  - Flex Direction: Row
  - Align Items: Center
  - Justify Content: Space-Between
  - Gap: 8px

Navigation Items (4 regular + 1 FAB):
  - Display: Grid
  - Grid Template Columns: 1fr 1fr auto 1fr 1fr
  - Align Items: Center
  - Width: 100%
```

#### Nav Item (Regular)
```
Container: <button>
  - Display: Flex
  - Flex Direction: Column
  - Align Items: Center
  - Justify Content: Center
  - Gap: 4px
  - Padding: 8px 12px
  - Border Radius: 16px
  - Background: Transparent (Default), #F3F4F6 (Active)
  - Transition: All 200ms ease

Icon:
  - Width: 20px
  - Height: 20px
  - Color: #6B7280 (Default), #A78BFA (Active)

Label:
  - Font Size: 12px
  - Font Weight: 500
  - Color: #6B7280 (Default), #A78BFA (Active)
```

#### Floating Action Button (Center)
```
Container: <button>
  - Position: Relative
  - Width: 64px
  - Height: 64px
  - Border Radius: 9999px (Full Round)
  - Background: Linear Gradient (from #A78BFA to #9333EA)
  - Box Shadow: 0 10px 15px -3px rgba(167, 139, 250, 0.4)
  - Transform: translateY(-8px) [Elevated above nav bar]
  - Border: 4px solid #FFFFFF
  - Transition: All 200ms ease

Icon:
  - Width: 28px
  - Height: 28px
  - Color: #FFFFFF

States:
  - Hover: Scale 1.05
  - Active: Scale 0.95
```

#### Spacing
```
Container Padding: 12px vertical, 16px horizontal
Gap between items: 8px
Item Padding: 8px vertical, 12px horizontal
FAB Elevation: -8px (translateY)
FAB Border: 4px white
Bottom offset from screen: 16px
Side margins: 24px (48px total)
```

---

### 4. Pet Story Bar (Horizontal Scroll)

#### Structure
```
Container: <div>
  - Padding: 16px 24px (Vertical: 16px, Horizontal: 24px)

Inner Scroll Container:
  - Display: Flex
  - Flex Direction: Row
  - Gap: 16px
  - Overflow-X: Auto
  - Scrollbar: Hidden
  - Scroll Behavior: Smooth
```

#### Story Item
```
Container: <button>
  - Display: Flex
  - Flex Direction: Column
  - Align Items: Center
  - Gap: 8px
  - Flex Shrink: 0
  - Transition: Transform 200ms ease

Avatar Container:
  - Position: Relative
  - Width: 80px
  - Height: 80px
  - Border Radius: 9999px
  - Background: Linear Gradient (Varies per pet)
  - Padding: 4px (Gradient border)
  - Box Shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
  - Transition: Transform 200ms ease

  Active State:
    - Transform: Scale(1.05)
    - Ring: 4px solid rgba(167, 139, 250, 0.3)

  Image:
    - Width: 100%
    - Height: 100%
    - Border Radius: 9999px
    - Object Fit: Cover
    - Background: #FFFFFF

Active Indicator (Bottom Right):
  - Position: Absolute
  - Bottom: -4px
  - Right: -4px
  - Width: 24px
  - Height: 24px
  - Border Radius: 9999px
  - Background: #A78BFA (Primary)
  - Border: 2px solid #FFFFFF
  - Box Shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1)
  
  Inner Dot:
    - Width: 10px
    - Height: 10px
    - Border Radius: 9999px
    - Background: #FFFFFF

Name Label:
  - Font Size: 12px
  - Font Weight: 600 (Active), 400 (Inactive)
  - Color: #2D3142 (Active), #6B7280 (Inactive)
```

---

### 5. Feed Log Card (History)

#### Structure
```
Container: <div>
  - Display: Flex
  - Flex Direction: Column
  - Width: 100%
  - Padding: 20px (1.25rem)
  - Border Radius: 24px (rounded-3xl)
  - Background: #FFFFFF
  - Box Shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1)
  - Transition: Box-Shadow 200ms ease
  - Hover: Shadow-md

Layout Breakdown:
  1. Top Section (Flex Row):
     - Display: Flex
     - Justify Content: Space-Between
     - Align Items: Start
     - Margin Bottom: 16px
     - Gap: 16px

     Left Side (Info):
       - Display: Flex
       - Flex Direction: Column
       - Gap: 8px

       Date Row:
         - Display: Flex
         - Align Items: Center
         - Gap: 8px
         - Font Size: 14px

         Icon Container:
           - Width: 36px
           - Height: 36px
           - Border Radius: 9999px
           - Background: rgba(167, 139, 250, 0.1)
           - Display: Flex
           - Align Items: Center
           - Justify Content: Center

           Icon:
             - Width: 16px
             - Height: 16px
             - Color: #A78BFA

         Text:
           - Font Weight: 500

       Time Row:
         - Same structure as Date Row
         - Icon Background: rgba(186, 230, 253, 0.2)
         - Icon Color: #1D4ED8 (Blue-600)
         - Text Color: #6B7280

     Right Side (Status Badge):
       - Padding: 6px 16px
       - Border Radius: 9999px
       - Background: Varies by status
       - Flex Shrink: 0

       Text:
         - Font Size: 12px
         - Font Weight: 500

  2. Bottom Section (Divider + Info):
     - Padding Top: 12px
     - Border Top: 1px solid rgba(0, 0, 0, 0.08)
     - Display: Flex
     - Justify Content: Space-Between
     - Align Items: Center

     Portion Info:
       - Display: Flex
       - Align Items: Center
       - Gap: 8px

       Icon:
         - Width: 16px
         - Height: 16px
         - Color: #6B7280

       Text:
         - Font Size: 14px
         - Font Weight: 500

     Pet Name:
       - Font Size: 12px
       - Color: #6B7280
```

---

### 6. Segmented Control Toggle

#### Structure
```
Container: <div>
  - Display: Inline-Flex
  - Padding: 6px
  - Border Radius: 9999px
  - Background: #F3F4F6 (Muted)
  - Box Shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)
  - Gap: 4px

Segment Button:
  - Padding: 12px 32px (Vertical: 12px, Horizontal: 32px)
  - Border Radius: 9999px
  - Transition: All 300ms ease
  - Font Size: 16px

  Active State:
    - Background: #FFFFFF
    - Box Shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
    - Color: #2D3142 (Foreground)
    - Font Weight: 600
    - Transform: Scale(1.02)

  Inactive State:
    - Background: Transparent
    - Color: #6B7280 (Muted Foreground)
    - Font Weight: 400
```

---

### 7. Scanning Animation (Bluetooth)

#### Structure
```
Container: <div>
  - Position: Relative
  - Display: Flex
  - Align Items: Center
  - Justify Content: Center
  - Width: 256px (16rem)
  - Height: 256px (16rem)

Radiating Rings (3 layers):
  - Position: Absolute
  - Inset: 0
  - Display: Flex
  - Align Items: Center
  - Justify Content: Center

  Ring 1 (Outer):
    - Width: 192px (12rem)
    - Height: 192px
    - Border Radius: 9999px
    - Background: rgba(167, 139, 250, 0.1)
    - Animation: ping-slow 3s infinite
    - Animation Delay: 0s

  Ring 2 (Middle):
    - Width: 160px (10rem)
    - Height: 160px
    - Border Radius: 9999px
    - Background: rgba(167, 139, 250, 0.15)
    - Animation: ping-slow 3s infinite
    - Animation Delay: 0.5s

  Ring 3 (Inner):
    - Width: 128px (8rem)
    - Height: 128px
    - Border Radius: 9999px
    - Background: rgba(167, 139, 250, 0.2)
    - Animation: ping-slow 3s infinite
    - Animation Delay: 1s

Central Icon:
  - Position: Relative
  - Z-Index: 10
  - Width: 128px (8rem)
  - Height: 128px
  - Border Radius: 9999px
  - Background: Linear Gradient (from #A78BFA to #FDB891)
  - Box Shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
  - Display: Flex
  - Align Items: Center
  - Justify Content: Center

  SVG Icon:
    - Width: 64px (4rem)
    - Height: 64px
    - Color: #FFFFFF

Center Pulse:
  - Position: Absolute
  - Width: 128px
  - Height: 128px
  - Border Radius: 9999px
  - Background: rgba(255, 255, 255, 0.4)
  - Animation: pulse 2s infinite
```

---

### 8. Device Found Card (Bluetooth)

#### Structure
```
Container: <div>
  - Width: 100%
  - Max Width: 384px (24rem)
  - Padding: 24px (1.5rem)
  - Border Radius: 32px (2rem)
  - Background: #FFFFFF
  - Box Shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
  - Animation: fade-in + slide-in-from-bottom 500ms

Layout:
  1. Top Section:
     - Display: Flex
     - Align Items: Center
     - Gap: 16px
     - Margin Bottom: 24px

     Device Icon:
       - Width: 64px
       - Height: 64px
       - Border Radius: 16px (rounded-2xl)
       - Background: Linear Gradient (from accent-blue/30 to primary/20)
       - Box Shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1)
       - Display: Flex
       - Align Items: Center
       - Justify Content: Center
       - Flex Shrink: 0

       SVG:
         - Width: 32px
         - Height: 32px
         - Color: #A78BFA

     Device Info:
       - Flex: 1

       Name (H3):
         - Font Size: 20px
         - Font Weight: 600
         - Margin Bottom: 2px

       Type:
         - Font Size: 14px
         - Color: #6B7280

     Signal Indicator:
       - Width: 40px
       - Height: 40px
       - Border Radius: 9999px
       - Background: rgba(167, 243, 208, 0.3)
       - Display: Flex
       - Align Items: Center
       - Justify Content: Center
       - Flex Shrink: 0

       Icon:
         - Width: 20px
         - Height: 20px
         - Color: #047857 (Green-700)

  2. Connect Button:
     - Width: 100%
     - Padding: 16px (Vertical)
     - Border Radius: 9999px
     - Background: #A7F3D0 (Accent Green)
     - Color: #047857 (Green-800)
     - Font Weight: 600
     - Box Shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
     - Transition: All 200ms ease

     Connecting State:
       - Background: #F3F4F6
       - Color: #6B7280
       - Cursor: Not-Allowed
       
       Spinner:
         - Width: 16px
         - Height: 16px
         - Border: 2px solid #6B7280
         - Border-Top: Transparent
         - Border Radius: 9999px
         - Animation: spin 1s linear infinite
```

---

### 9. Quick Stats Grid (3-Column)

#### Structure
```
Container: <div>
  - Padding: 0 24px (Horizontal only)
  - Margin Top: 16px

Grid:
  - Display: Grid
  - Grid Template Columns: repeat(3, 1fr)
  - Gap: 12px

Stat Card:
  - Background: #FFFFFF
  - Border Radius: 16px (rounded-2xl)
  - Padding: 12px
  - Box Shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1)
  - Text Align: Center

  Icon Container:
    - Width: 40px
    - Height: 40px
    - Border Radius: 9999px
    - Background: Varies by stat (e.g., accent-blue/20)
    - Display: Flex
    - Align Items: Center
    - Justify Content: Center
    - Margin: 0 auto 8px auto

    Icon:
      - Width: 16px
      - Height: 16px
      - Color: Varies by stat

  Value:
    - Font Size: 14px
    - Font Weight: 600
    - Margin Bottom: 2px

  Label:
    - Font Size: 12px
    - Color: #6B7280
```

---

## Screen Layouts

### Screen 1: Home Screen

#### Structure Overview
```
Root Container:
  - Width: 100% (Max: 430px)
  - Height: 100vh
  - Background: #FFFFFF
  - Display: Flex
  - Flex Direction: Column
  - Position: Relative
  - Overflow: Hidden
```

#### Layout Breakdown
```
1. Status Bar (Fixed Top)
   - Height: 44px
   - Padding: 12px 24px
   - Background: Transparent
   - Display: Flex
   - Justify Content: Space-Between
   - Align Items: Center

2. Main Content Area (Scrollable)
   - Flex: 1
   - Overflow-Y: Auto
   - Padding-Bottom: 128px (Space for nav)

   a. Header Section
      - Padding: 24px 24px 16px 24px

      Flex Container (Space-Between):
        - Display: Flex
        - Justify Content: Space-Between
        - Align Items: Center
        - Margin-Bottom: 4px

        Left Side:
          - Greeting Text: 14px, color: #6B7280
          - Title (H1): 30px, font-weight: 700, margin-top: 2px

        Right Side:
          - Avatar: 56px circle, gradient background

   b. Quick Stats Section
      - Padding: 0 24px
      - Margin-Top: 16px
      - Grid: 3 columns, gap 12px

   c. My Pets Section
      - Padding: 0 24px
      - Margin-Top: 32px

      Section Header:
        - Display: Flex
        - Justify Content: Space-Between
        - Margin-Bottom: 16px

        H2: 24px, font-weight: 700
        "View All" button: 14px, color: primary

      Pet Cards List:
        - Display: Flex
        - Flex Direction: Column
        - Gap: 16px

   d. Today's Schedule Section
      - Padding: 0 24px
      - Margin-Top: 32px
      - Margin-Bottom: 24px

      Section Header:
        - Display: Flex
        - Justify Content: Space-Between
        - Margin-Bottom: 16px

      Schedule Items:
        - Vertical list with gap

3. Floating Bottom Navigation
   - Position: Fixed
   - Bottom: 16px
   - Width: calc(100% - 48px)
   - Max-Width: 382px
   - Z-Index: 50
```

---

### Screen 2: Dashboard Screen

#### Structure Overview
```
Root Container:
  - Width: 100% (Max: 430px)
  - Height: 100vh
  - Background: #FFFFFF
  - Display: Flex
  - Flex Direction: Column
  - Position: Relative
  - Overflow: Hidden
```

#### Layout Breakdown
```
1. Status Bar
   - Same as Home Screen

2. Main Content Area (Scrollable)
   - Flex: 1
   - Overflow-Y: Auto
   - Padding-Bottom: 128px

   a. Header Section
      - Padding: 24px 24px 8px 24px

      H1: "Dashboard"
        - Font-Size: 30px
        - Font-Weight: 700

      Subtitle:
        - Font-Size: 14px
        - Color: #6B7280
        - Margin-Top: 4px

   b. Pet Story Bar
      - Padding: 16px 24px
      - Horizontal scroll

      Scroll Container:
        - Display: Flex
        - Gap: 16px
        - Overflow-X: Auto
        - Scrollbar: Hidden

   c. Pet Status Card
      - Margin-Top: 16px
      - Padding: 0 24px

      Card with animation on pet switch

   d. Pet Info Stats Grid
      - Padding: 0 24px
      - Margin-Top: 16px
      - Grid: 3 columns, gap 12px

   e. Next Scheduled Feed Section
      - Padding: 0 24px
      - Margin-Top: 32px
      - Margin-Bottom: 24px

      Section Title (H3):
        - Font-Size: 20px
        - Font-Weight: 600
        - Margin-Bottom: 16px

      Feed List:
        - Display: Flex
        - Flex Direction: Column
        - Gap: 12px

3. Floating Bottom Navigation
   - Same as Home Screen
```

---

### Screen 3: Feed History Screen

#### Structure Overview
```
Root Container:
  - Width: 100% (Max: 430px)
  - Height: 100vh
  - Background: #FFFFFF
  - Display: Flex
  - Flex Direction: Column
  - Position: Relative
  - Overflow: Hidden
```

#### Layout Breakdown
```
1. Status Bar
   - Same as previous screens

2. Main Content Area (Scrollable)
   - Flex: 1
   - Overflow-Y: Auto
   - Padding-Bottom: 128px

   a. Header Section
      - Padding: 24px 24px 16px 24px

      H1: "Feed Schedule"
        - Font-Size: 30px
        - Font-Weight: 700

      Subtitle:
        - Font-Size: 14px
        - Color: #6B7280
        - Margin-Top: 4px
        - Dynamic text based on active tab

   b. Segmented Control Section
      - Padding: 0 24px
      - Padding-Bottom: 24px
      - Display: Flex
      - Justify Content: Center

      Control:
        - Inline-Flex
        - 2 segments: "Upcoming" | "History"

   c. Stats Summary (History Tab Only)
      - Padding: 0 24px
      - Padding-Bottom: 16px

      Gradient Card:
        - Background: Linear gradient from primary/10 to secondary/10
        - Border Radius: 24px
        - Padding: 20px

        Success Rate (Center):
          - Text-Align: Center
          - Margin-Bottom: 16px
          - Font-Size: 36px (percentage)
          - Font-Weight: 700
          - Color: Primary

        Stats Grid:
          - Grid: 3 columns
          - Gap: 12px
          - Text-Align: Center per cell

   d. Feed Logs/Upcoming Feeds List
      - Padding: 0 24px
      - Space-Y: 12px (Vertical gap)
      - Padding-Bottom: 24px

      Cards render based on active tab

   e. Empty State (If no data)
      - Padding: 64px 24px
      - Text-Align: Center

      Icon Circle:
        - Width: 80px
        - Height: 80px
        - Border-Radius: 9999px
        - Background: #F3F4F6
        - Margin: 0 auto 16px

      H3: Dynamic message
      Paragraph: 14px, color: #6B7280

3. Floating Bottom Navigation
   - Same as other screens
```

---

### Screen 4: Bluetooth Pairing Screen

#### Structure Overview
```
Root Container:
  - Width: 100% (Max: 430px)
  - Height: 100vh
  - Background: #FFFFFF
  - Display: Flex
  - Flex Direction: Column
  - Position: Relative
  - Overflow: Hidden
```

#### Layout Breakdown
```
1. Status Bar
   - Same as other screens

2. Main Content Area (Non-scrolling)
   - Flex: 1
   - Display: Flex
   - Flex Direction: Column

   a. Header Section
      - Padding: 16px 24px 24px 24px
      - Display: Flex
      - Align Items: Center
      - Gap: 16px

      Back Button:
        - Width: 40px
        - Height: 40px
        - Border-Radius: 9999px
        - Background: #F3F4F6

      Title Block:
        - Flex: 1

        H2: "Connect Device"
          - Font-Size: 24px
          - Font-Weight: 700

        Subtitle:
          - Font-Size: 14px
          - Color: #6B7280
          - Margin-Top: 2px
          - Dynamic based on state

   b. Centered Content Area
      - Flex: 1
      - Display: Flex
      - Flex Direction: Column
      - Align Items: Center
      - Justify Content: Center
      - Padding: 0 24px 80px 24px

      STATE 1 - Scanning:
        1. Scanning Animation
           - Margin-Bottom: 48px
           - Width: 256px, Height: 256px

        2. Status Text (Center)
           - Text-Align: Center
           - Margin-Bottom: 32px

           H3: "Scanning for devices"
           Paragraph: Help text

      STATE 2 - Device Found:
        1. Scanning Animation
           - Margin-Bottom: 48px

        2. Device Found Card
           - Width: 100%
           - Max-Width: 384px

        3. Rescan Link (Below card)
           - Text-Align: Center
           - Margin-Top: 24px
           - Font-Size: 14px
           - Color: #6B7280

      STATE 3 - Connected (Success):
        1. Success Icon Circle
           - Width: 128px
           - Height: 128px
           - Border-Radius: 9999px
           - Background: rgba(167, 243, 208, 0.3)
           - Margin: 0 auto 24px

        2. H1: "Connected!"
           - Text-Align: Center
           - Margin-Bottom: 12px

        3. Paragraph: Success message
           - Text-Align: Center
           - Color: #6B7280
           - Margin-Bottom: 32px

        4. Continue Button
           - Padding: 16px 32px
           - Border-Radius: 9999px
           - Background: Primary

3. No Bottom Navigation (This is a setup flow)
```

---

## Animation & Transitions

### Transition Timing
```
Fast Transitions (100ms):
  - Button active states
  - Touch feedback
  - Micro-interactions

Standard Transitions (200ms):
  - Hover states
  - Color changes
  - Opacity changes
  - Most UI interactions

Slow Transitions (300ms):
  - Segmented control switches
  - Tab changes
  - Layout shifts

Entrance Animations (500ms):
  - Card reveals
  - Screen transitions
  - Modal appearances
```

### Easing Functions
```
Default: ease
Smooth: cubic-bezier(0.4, 0, 0.6, 1)
Bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55)
```

### Keyframe Animations

#### Ping (Slow)
```css
@keyframes ping-slow {
  0% {
    transform: scale(1);
    opacity: 0.3;
  }
  50% {
    opacity: 0.1;
  }
  100% {
    transform: scale(1.5);
    opacity: 0;
  }
}

Animation: ping-slow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
```

#### Pulse
```css
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

Animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
```

#### Spin (Loading)
```css
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

Animation: spin 1s linear infinite;
```

#### Fade In
```css
@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

Animation: fade-in 300ms ease;
```

#### Slide In From Bottom
```css
@keyframes slide-in-from-bottom {
  from {
    transform: translateY(16px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

Animation: slide-in-from-bottom 500ms ease;
```

#### Zoom In
```css
@keyframes zoom-in {
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

Animation: zoom-in 500ms ease;
```

### Interactive States

#### Scale on Active
```css
Button/Card Active State:
  transform: scale(0.98);
  transition: transform 100ms ease;
```

#### Scale on Hover (FAB)
```css
FAB Hover State:
  transform: translateY(-8px) scale(1.05);
  transition: transform 200ms ease;
```

#### Opacity on Hover
```css
Button Hover State:
  opacity: 0.9;
  transition: opacity 200ms ease;
```

---

## Spacing System

### Base Unit: 4px

```
Spacing Scale (Pixels):
  0: 0px
  1: 4px (0.25rem)
  2: 8px (0.5rem)
  3: 12px (0.75rem)
  4: 16px (1rem)
  5: 20px (1.25rem)
  6: 24px (1.5rem)
  7: 28px (1.75rem)
  8: 32px (2rem)
  10: 40px (2.5rem)
  12: 48px (3rem)
  16: 64px (4rem)
  20: 80px (5rem)
  24: 96px (6rem)
  32: 128px (8rem)
```

### Common Usage
```
Screen Padding (Horizontal): 24px
Section Vertical Gap: 32px
Card Padding: 20-24px
Button Padding (Vertical): 12-16px
Button Padding (Horizontal): 32px
Icon Button Size: 40-48px
Gap between cards: 12-16px
Bottom nav offset: 16px
Pet story item gap: 16px
```

---

## Gradient Definitions

```
Primary Gradient (Purple):
  from: #A78BFA
  to: #9333EA (Purple-600)
  Direction: to bottom right (diagonal)

Secondary Gradient (Orange):
  from: #FDB891
  to: #FB923C (Orange-400)
  Direction: to bottom right

Pet Gradients:
  Luna (Purple): from-primary to-purple-300 (#D8B4FE)
  Max (Orange): from-secondary to-orange-300 (#FDBA74)
  Snowball (Blue): from-accent-blue to-blue-300 (#93C5FD)

Bluetooth Scanning Gradient:
  from: #A78BFA (Primary)
  to: #FDB891 (Secondary)
  Direction: to bottom right

Stats Card Gradient:
  from: rgba(167, 139, 250, 0.1) [Primary 10%]
  to: rgba(253, 184, 145, 0.1) [Secondary 10%]
  Direction: to bottom right
```

---

## Icon Sizes

```
Tiny Icons (Badges, inline): 12px (size-3)
Small Icons (List items): 16px (size-4)
Medium Icons (Cards): 20px (size-5)
Large Icons (Feature): 24px (size-6)
Extra Large Icons (Primary): 28px (size-7)
Hero Icons (Bluetooth scan): 64px (size-16)
```

---

## Z-Index Scale

```
Base Layer: 0
Card Layer: 1
Dropdown Layer: 10
Sticky Header: 20
Modal Backdrop: 40
Modal Content: 50
Floating Nav Bar: 50
Toast/Notification: 100
Tooltip: 200
```

---

## Accessibility Notes

### Touch Targets
```
Minimum Touch Target: 44px x 44px
Recommended Button Height: 48px
FAB Size: 64px x 64px
Icon Button: 40px x 40px (within 44px touch area)
```

### Contrast Ratios
```
Primary Text on White: 13.8:1 (AAA)
Muted Text on White: 4.6:1 (AA)
White Text on Primary: 3.1:1 (AA Large)
Green Text on Green Badge: 7.2:1 (AAA)
```

### Focus States
```
Focus Ring:
  - Outline: 2px solid #A78BFA
  - Outline Offset: 2px
  - Border Radius: Matches element
```

---

## React Native Conversion Notes

### Key Differences for React Native

1. **No CSS Classes**: Use inline styles or StyleSheet.create()

2. **Box Model**: No box-shadow, use elevation (Android) or shadow props (iOS)
   ```javascript
   // iOS Shadows
   shadowColor: '#000',
   shadowOffset: { width: 0, height: 4 },
   shadowOpacity: 0.1,
   shadowRadius: 6,
   
   // Android
   elevation: 4,
   ```

3. **Flexbox**: Default flex-direction is 'column' (not 'row')

4. **Border Radius**: Set individually or use borderRadius for all corners

5. **Fonts**: Must import and link Poppins font family
   ```javascript
   fontFamily: 'Poppins-Regular',
   fontFamily: 'Poppins-Medium',
   fontFamily: 'Poppins-SemiBold',
   fontFamily: 'Poppins-Bold',
   ```

6. **ScrollView**: Replace overflow-y-auto with <ScrollView>

7. **Gradients**: Use expo-linear-gradient or react-native-linear-gradient
   ```javascript
   <LinearGradient
     colors={['#A78BFA', '#9333EA']}
     start={{ x: 0, y: 0 }}
     end={{ x: 1, y: 1 }}
   />
   ```

8. **Animations**: Use Animated API or React Native Reanimated
   ```javascript
   import { Animated } from 'react-native';
   ```

---

## Implementation Checklist

### Phase 1: Foundation
- [ ] Set up color tokens
- [ ] Configure Poppins font family
- [ ] Create base spacing system
- [ ] Define border radius scale
- [ ] Set up shadow/elevation utilities

### Phase 2: Core Components
- [ ] Primary Pill Button
- [ ] Status Bar
- [ ] Bottom Navigation Bar
- [ ] Pet Card component
- [ ] Segmented Control

### Phase 3: Feature Components
- [ ] Pet Story Bar (Horizontal scroll)
- [ ] Pet Status Card
- [ ] Feed Log Card
- [ ] Device Found Card
- [ ] Scanning Animation
- [ ] Quick Stats Grid

### Phase 4: Screens
- [ ] Home Screen
- [ ] Dashboard Screen
- [ ] Feed History Screen
- [ ] Bluetooth Pairing Screen

### Phase 5: Polish
- [ ] Animations and transitions
- [ ] Loading states
- [ ] Empty states
- [ ] Error states
- [ ] Accessibility improvements

---

## Support & Questions

This design system is optimized for a **430px mobile viewport** (iPhone 14 Pro Max size) but should adapt responsively. All measurements are provided in pixels with rem equivalents where applicable.

For gradient implementations in React Native, remember to install:
```bash
expo install expo-linear-gradient
```

For animations in React Native, consider:
```bash
npm install react-native-reanimated
```

---

**End of Design System Documentation**

Last Updated: March 11, 2026
Version: 1.0.0
