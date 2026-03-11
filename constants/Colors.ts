const Colors = {
  primary: '#A78BFA',
  primaryForeground: '#FFFFFF',
  secondary: '#FDB891',
  secondaryForeground: '#2D3142',
  accentGreen: '#A7F3D0',
  accentRed: '#FCA5A5',
  accentBlue: '#BAE6FD',
  background: '#FFFFFF',
  foreground: '#2D3142',
  muted: '#F3F4F6',
  mutedForeground: '#6B7280',
  inputBackground: '#F9FAFB',
  border: 'rgba(0, 0, 0, 0.08)',
  
  // Status badge specifics
  successText: '#047857',
  errorText: '#991B1B',
  warningBadge: 'rgba(253, 184, 145, 0.5)',
  warningText: '#C2410C',
  infoText: '#1D4ED8',
};

export default {
  light: {
    ...Colors, // Expand raw colors for easy access
    text: Colors.foreground,
    background: Colors.background,
    tint: Colors.primary,
    tabIconDefault: Colors.mutedForeground,
    tabIconSelected: Colors.primary,
    card: '#FFFFFF',
    textMuted: Colors.mutedForeground,
    cardBackground: '#FFFFFF',
    success: '#047857',
    error: '#991B1B',
  },
  dark: {
    text: Colors.background,
    background: '#121212', // Standard dark background
    tint: Colors.primary,
    tabIconDefault: Colors.mutedForeground,
    tabIconSelected: Colors.primary,
    card: '#1E1E1E',
    foreground: '#FFFFFF',
    // Provide sensible dark equivalents or pass-through
    primary: Colors.primary,
    primaryForeground: Colors.primaryForeground,
    secondary: Colors.secondary,
    secondaryForeground: Colors.background,
    accentGreen: '#047857',
    accentRed: '#991B1B',
    accentBlue: '#1D4ED8',
    muted: '#1E1E1E',
    mutedForeground: '#9CA3AF',
    inputBackground: '#1F2937',
    border: 'rgba(255, 255, 255, 0.1)',
    
    successText: Colors.accentGreen,
    errorText: Colors.accentRed,
    warningBadge: 'rgba(194, 65, 12, 0.5)',
    warningText: Colors.secondary,
    infoText: Colors.accentBlue,
    textMuted: '#9CA3AF',
    cardBackground: '#1E1E1E',
    success: Colors.accentGreen,
    error: Colors.accentRed,
  },
};
