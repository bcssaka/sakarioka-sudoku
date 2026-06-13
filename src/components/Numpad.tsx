// Numpad.tsx
import React from 'react';
import type { Grid } from '../utils/sudokuGenerator';

interface NumpadProps {
  selected: [number, number] | null;
  userGrid: Grid;
  notesMode: boolean;
  onToggleNotes: () => void;
  onInput: (num: number) => void;
  onErase: () => void;
  isComplete: boolean;
  isPaused: boolean;
}

export const Numpad: React.FC<NumpadProps> = ({
  selected,
  userGrid,
  notesMode,
  onToggleNotes,
  onInput,
  onErase,
  isComplete,
  isPaused,
}) => {
  const selectedValue = selected ? userGrid[selected[0]]?.[selected[1]] : null;
  const disabled = isComplete || isPaused;

  // Count how many times each number appears on the board (to dim completed numbers)
  const counts = Array(10).fill(0);
  for (const row of userGrid) {
    for (const cell of row) {
      if (cell !== null) counts[cell]++;
    }
  }

  return (
    <div className="w-full" style={{ maxWidth: '500px', margin: '0 auto' }}>
      {/* Notes mode toggle */}
      <div className="flex items-center justify-between mb-3 px-1">
        <span style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 600 }}>
          Pencil Marks
        </span>
        <label className="toggle-switch">
          <input
            type="checkbox"
            checked={notesMode}
            onChange={() => onToggleNotes()}
            id="notes-toggle"
          />
          <span className="toggle-slider" />
        </label>
      </div>

      {/* Numpad grid */}
      <div className="numpad">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => {
          const isActive = selectedValue === num;
          const isCompleted = counts[num] >= 9;
          return (
            <button
              key={num}
              id={`numpad-${num}`}
              onClick={() => !disabled && onInput(num)}
              className={`numpad-btn${isActive ? ' active-num' : ''}`}
              style={{
                opacity: disabled ? 0.5 : isCompleted ? 0.35 : 1,
                cursor: disabled ? 'not-allowed' : 'pointer',
              }}
              aria-label={`Enter ${num}`}
            >
              <span>{num}</span>
              {notesMode && (
                <span style={{ fontSize: '9px', color: 'var(--accent)', fontWeight: 600, opacity: 0.7, lineHeight: 1 }}>
                  ✏
                </span>
              )}
            </button>
          );
        })}

        {/* Erase button — spans the last slot */}
        <button
          id="numpad-erase"
          onClick={() => !disabled && onErase()}
          className="numpad-btn erase-btn"
          style={{
            opacity: disabled ? 0.5 : 1,
            cursor: disabled ? 'not-allowed' : 'pointer',
          }}
          aria-label="Erase cell"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
            <path d="M10 11v6M14 11v6"/>
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
          </svg>
          <span style={{ fontSize: '9px' }}>Erase</span>
        </button>
      </div>
    </div>
  );
};
