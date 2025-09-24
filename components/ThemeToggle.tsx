'use client';

import { useTheme } from '../app/components/ThemeProvider';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === 'celo' ? 'default' : 'celo');
  };

  const borderClass = theme === 'celo' ? 'celo-border' : 'default-border';

  return (
    <button
      onClick={toggleTheme}
      className={`${borderClass} px-4 py-2 bg-bg text-fg hover:bg-accent hover:text-bg transition-all duration-200 font-medium`}
    >
      {theme === 'celo' ? 'Switch to Default' : 'Switch to CELO'}
    </button>
  );
}
