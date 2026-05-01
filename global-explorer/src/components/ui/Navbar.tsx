import { Globe, Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  darkMode: boolean;
  onToggleTheme: () => void;
}

export const Navbar = ({ darkMode, onToggleTheme }: NavbarProps) => {
  return (
    <nav className="bg-white dark:bg-slate-900 shadow-sm border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Globe className="h-6 w-6 text-blue-600 transition-transform group-hover:rotate-12" />
          <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Global Explorer</h1>
        </Link>
        <button
          onClick={onToggleTheme}
          className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700"
          title="Toggle Theme"
        >
          {darkMode ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5 text-slate-600" />}
        </button>
      </div>
    </nav>
  );
};
