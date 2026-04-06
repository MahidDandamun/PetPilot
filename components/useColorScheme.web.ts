import { useThemeStore } from '@/stores/useThemeStore';

export function useColorScheme(): 'light' | 'dark' {
  const resolved = useThemeStore((s) => s.resolved);
  return resolved;
}
