import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    // Check for saved theme preference, default to dark
    const savedTheme = localStorage.getItem('portfolio-theme') as 'light' | 'dark' | null;
    const initialTheme = savedTheme || 'dark';
    setTheme(initialTheme);
    document.documentElement.setAttribute('data-theme', initialTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('portfolio-theme', nextTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 rounded-full border border-glass glass-panel glass-panel-hover flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      style={{
        width: '42px',
        height: '42px',
        padding: '0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-glass)',
        cursor: 'pointer'
      }}
    >
      {theme === 'dark' ? (
        <Sun size={20} className="text-amber-400" style={{ color: '#fbbf24' }} />
      ) : (
        <Moon size={20} className="text-indigo-600" style={{ color: '#4f46e5' }} />
      )}
    </button>
  );
}
