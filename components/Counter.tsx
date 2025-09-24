'use client';

import { useState } from 'react';
import { useTheme } from '../app/components/ThemeProvider';

export function Counter() {
  const [count, setCount] = useState(0);
  const { theme } = useTheme();

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  const borderClass = theme === 'celo' ? 'celo-border' : 'default-border';

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <div className={`${borderClass} p-8 bg-bg`}>
        <h1 className="text-4xl font-bold text-center mb-8 text-fg">
          Counter App
        </h1>
        
        <div className="text-center mb-8">
          <div className="text-8xl font-bold text-accent mb-4">
            {count}
          </div>
          <p className="text-muted text-lg">
            Current count
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={decrement}
            className={`${borderClass} px-6 py-3 bg-bg text-fg hover:bg-accent hover:text-bg transition-all duration-200 font-semibold text-lg min-w-[120px]`}
          >
            - Decrease
          </button>
          
          <button
            onClick={reset}
            className={`${borderClass} px-6 py-3 bg-accent text-bg hover:bg-accent-hover transition-all duration-200 font-semibold text-lg min-w-[120px]`}
          >
            Reset
          </button>
          
          <button
            onClick={increment}
            className={`${borderClass} px-6 py-3 bg-bg text-fg hover:bg-accent hover:text-bg transition-all duration-200 font-semibold text-lg min-w-[120px]`}
          >
            + Increase
          </button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-muted text-sm">
            Built with Base MiniKit & OnchainKit
          </p>
        </div>
      </div>
    </div>
  );
}
