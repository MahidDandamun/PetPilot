import { useThemeStore } from '@/stores/useThemeStore';

export const useColorScheme = (): 'light' | 'dark' => {
  const resolved = useThemeStore((s) => s.resolved);
  return resolved;
};
