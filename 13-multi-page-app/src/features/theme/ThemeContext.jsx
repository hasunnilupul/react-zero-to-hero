import { createContext, use, useCallback, useEffect, useMemo } from 'react';
import { useLocalStorage } from '../../shared/hooks/useLocalStorage.js';

const ThemeContext = createContext(null);
const isTheme = (value) => value === 'light' || value === 'dark';

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('showshelf-theme', 'light', isTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(
    () => setTheme((current) => (current === 'light' ? 'dark' : 'light')),
    [setTheme],
  );
  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext value={value}>{children}</ThemeContext>;
}

export function useTheme() {
  const context = use(ThemeContext);
  if (context === null) throw new Error('useTheme must be used inside a <ThemeProvider>.');
  return context;
}
