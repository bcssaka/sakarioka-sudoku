// Header.tsx
import React from 'react';
import type { Difficulty } from '../utils/sudokuGenerator';
import { formatTime } from '../utils/storage';

interface HeaderProps {
  difficulty: Difficulty;
  elapsed: number;
  isPaused: boolean;
  isComplete: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenStats: () => void;
  onOpenSettings: () => void;
}

const BACK_URL = import.meta.env.VITE_BACK_URL as string | undefined;

export const Header: React.FC<HeaderProps> = ({
  difficulty,
  elapsed,
  isPaused,
  isComplete,
  isDark,
  onToggleTheme,
  onOpenStats,
  onOpenSettings,
}) => {
  const diffClass = `diff-badge diff-${difficulty}`;

  return (
    <header className="header px-4 py-3">
      <div className="max-w-lg mx-auto flex items-center justify-between gap-2">
        {/* Left: Back button or spacer */}
        <div className="flex items-center gap-2 min-w-[40px]">
          {BACK_URL ? (
            <a
              href={BACK_URL}
              id="back-btn"
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border-cell)] hover:border-[var(--accent)] hover:bg-[var(--accent-light)] transition-all text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
              <span className="hidden sm:inline">Back</span>
            </a>
          ) : (
            <div />
          )}
        </div>

        {/* Center: Title + badge */}
        <div className="flex flex-col items-center">
          <h1 className="text-lg font-black tracking-tight text-[var(--text-primary)] leading-none">
            <span className="shimmer-text">Sudoku</span>
          </h1>
          <span className={diffClass} style={{ marginTop: '2px' }}>
            {difficulty}
          </span>
        </div>

        {/* Right: Timer + controls */}
        <div className="flex items-center gap-2">
          <div className="timer-display">
            {isPaused || isComplete ? (
              <span style={{ opacity: 0.5 }}>
                {formatTime(elapsed)}
              </span>
            ) : (
              formatTime(elapsed)
            )}
          </div>

          {/* Stats */}
          <button
            id="stats-btn"
            onClick={onOpenStats}
            title="Statistics"
            className="p-2 rounded-lg border border-[var(--border-cell)] hover:border-[var(--accent)] hover:bg-[var(--accent-light)] transition-all text-[var(--text-secondary)] hover:text-[var(--accent)]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="20" x2="18" y2="10"/>
              <line x1="12" y1="20" x2="12" y2="4"/>
              <line x1="6" y1="20" x2="6" y2="14"/>
            </svg>
          </button>

          {/* Settings */}
          <button
            id="settings-btn"
            onClick={onOpenSettings}
            title="Settings"
            className="p-2 rounded-lg border border-[var(--border-cell)] hover:border-[var(--accent)] hover:bg-[var(--accent-light)] transition-all text-[var(--text-secondary)] hover:text-[var(--accent)]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
          </button>

          {/* Theme toggle */}
          <button
            id="theme-toggle-btn"
            onClick={onToggleTheme}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 rounded-lg border border-[var(--border-cell)] hover:border-[var(--accent)] hover:bg-[var(--accent-light)] transition-all text-[var(--text-secondary)] hover:text-[var(--accent)]"
          >
            {isDark ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
