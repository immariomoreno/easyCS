import { Moon, Sun } from 'lucide-react';

interface HeaderProps {
  dark: boolean;
  onToggleDark: () => void;
}

export function Header({ dark, onToggleDark }: HeaderProps) {
  return (
    <header className="flex items-center justify-between py-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          Easy<span className="text-indigo-600 dark:text-indigo-400">CS</span>
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Color System Generator
        </p>
      </div>
      <button
        onClick={onToggleDark}
        className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
        title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </header>
  );
}
