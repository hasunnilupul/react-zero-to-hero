import { createContext, use, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

// 1. Create the context. `null` means "no provider above me".
const ThemeContext = createContext(null);

const isTheme = (value) => value === 'light' || value === 'dark';

// 2. The provider owns the state and shares it with everything inside.
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('theme', 'light', isTheme);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  }, [setTheme]);

  // A new object on every render would make every consumer re-render whenever
  // this provider does. useMemo keeps the same object until `theme` changes.
  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return (
    <ThemeContext value={value}>
      <div className="theme-root" data-theme={theme}>
        {children}
      </div>
    </ThemeContext>
  );
}

// 3. A custom hook is the public way in. It also catches a missing provider early.
export function useTheme() {
  const context = use(ThemeContext);
  if (context === null) {
    throw new Error('useTheme must be used inside a <ThemeProvider>.');
  }
  return context;
}
