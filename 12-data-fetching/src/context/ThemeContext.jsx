import { createContext, use, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

const ThemeContext = createContext(null);

const isTheme = (value) => value === 'light' || value === 'dark';

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('theme', 'light', isTheme);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  }, [setTheme]);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return (
    <ThemeContext value={value}>
      <div className="theme-root" data-theme={theme}>
        {children}
      </div>
    </ThemeContext>
  );
}

export function useTheme() {
  const context = use(ThemeContext);
  if (context === null) {
    throw new Error('useTheme must be used inside a <ThemeProvider>.');
  }
  return context;
}
