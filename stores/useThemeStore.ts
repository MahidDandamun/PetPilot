import { create } from 'zustand';

type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeState {
  mode: ThemeMode;
  resolved: 'light' | 'dark';
  setMode: (mode: ThemeMode) => void;
}

const getSystemScheme = (): 'light' | 'dark' => {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { Appearance } = require('react-native');
    const scheme = Appearance?.getColorScheme?.();
    return scheme === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
};

const resolveTheme = (mode: ThemeMode): 'light' | 'dark' => {
  if (mode === 'system') {
    return getSystemScheme();
  }
  return mode;
};

export const useThemeStore = create<ThemeState>((set) => ({
  mode: 'system',
  resolved: getSystemScheme(),
  setMode: (mode) => set({ mode, resolved: resolveTheme(mode) }),
}));
