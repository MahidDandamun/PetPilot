// ──────────────────────────────────────────────
// PetPilot Design Tokens — Light & Dark
// ──────────────────────────────────────────────

const shared = {
  primary: '#A78BFA',
  primaryForeground: '#FFFFFF',
  secondary: '#FDB891',
  secondaryForeground: '#2D3142',
};

export default {
  light: {
    // Core
    primary: shared.primary,
    primaryForeground: shared.primaryForeground,
    secondary: shared.secondary,
    secondaryForeground: shared.secondaryForeground,

    // Backgrounds
    background: '#FFFFFF',
    card: '#FFFFFF',
    cardBackground: '#FFFFFF',
    inputBackground: '#F9FAFB',

    // Text
    text: '#2D3142',
    foreground: '#2D3142',
    mutedForeground: '#6B7280',
    textMuted: '#6B7280',

    // Surface
    muted: '#F3F4F6',
    border: 'rgba(0, 0, 0, 0.08)',

    // Accents
    accentGreen: '#A7F3D0',
    accentRed: '#FCA5A5',
    accentBlue: '#BAE6FD',

    // Navigation
    tint: shared.primary,
    tabIconDefault: '#6B7280',
    tabIconSelected: shared.primary,

    // Status
    success: '#047857',
    error: '#991B1B',
    successText: '#047857',
    errorText: '#991B1B',
    warningBadge: 'rgba(253, 184, 145, 0.5)',
    warningText: '#C2410C',
    infoText: '#1D4ED8',
  },
  dark: {
    // Core
    primary: '#B39DDB',            // Slightly lighter purple for contrast on dark bg
    primaryForeground: '#FFFFFF',
    secondary: '#FFCC80',           // Warmer amber to pop against dark
    secondaryForeground: '#FFFFFF',

    // Backgrounds
    background: '#0F0F14',          // Deep navy-charcoal
    card: '#1A1A24',                // Elevated card surface
    cardBackground: '#1A1A24',
    inputBackground: '#22222E',

    // Text
    text: '#F0F0F5',
    foreground: '#F0F0F5',
    mutedForeground: '#9CA3AF',
    textMuted: '#9CA3AF',

    // Surface
    muted: '#22222E',
    border: 'rgba(255, 255, 255, 0.08)',

    // Accents
    accentGreen: '#6EE7B7',
    accentRed: '#FCA5A5',
    accentBlue: '#93C5FD',

    // Navigation
    tint: '#B39DDB',
    tabIconDefault: '#6B7280',
    tabIconSelected: '#B39DDB',

    // Status
    success: '#6EE7B7',
    error: '#FCA5A5',
    successText: '#6EE7B7',
    errorText: '#FCA5A5',
    warningBadge: 'rgba(255, 204, 128, 0.3)',
    warningText: '#FFCC80',
    infoText: '#93C5FD',
  },
};
