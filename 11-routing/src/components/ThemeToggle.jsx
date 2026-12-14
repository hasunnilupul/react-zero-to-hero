import { useRef } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useRenderBadge } from '../hooks/useRenderBadge.js';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const ref = useRef(null);
  useRenderBadge(ref);

  return (
    <button ref={ref} type="button" className="theme-toggle" onClick={toggleTheme}>
      {theme === 'light' ? 'Dark mode' : 'Light mode'}
    </button>
  );
}
