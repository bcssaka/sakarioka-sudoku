// NewGameModal.tsx
import React, { useState } from 'react';
import type { Difficulty } from '../utils/sudokuGenerator';

interface NewGameModalProps {
  currentDifficulty: Difficulty;
  onStart: (difficulty: Difficulty) => void;
  onClose: () => void;
}

const DIFFICULTIES: { key: Difficulty; label: string; clues: number; description: string; color: string }[] = [
  { key: 'easy', label: 'Easy', clues: 45, description: '45 clues — Perfect for beginners', color: '#22c55e' },
  { key: 'medium', label: 'Medium', clues: 35, description: '35 clues — A balanced challenge', color: '#f59e0b' },
  { key: 'hard', label: 'Hard', clues: 25, description: '25 clues — Requires deep logic', color: '#ef4444' },
  { key: 'expert', label: 'Expert', clues: 20, description: '20 clues — Masters only!', color: '#a855f7' },
];

export const NewGameModal: React.FC<NewGameModalProps> = ({
  currentDifficulty,
  onStart,
  onClose,
}) => {
  const [selected, setSelected] = useState<Difficulty>(currentDifficulty);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 800 }}>
            New Puzzle
          </h2>
          <button
            onClick={onClose}
            id="new-game-close-btn"
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              padding: '4px',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: 0, marginBottom: '20px' }}>
          Choose a difficulty level to start a fresh puzzle.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
          {DIFFICULTIES.map((diff) => (
            <button
              key={diff.key}
              id={`new-game-${diff.key}`}
              onClick={() => setSelected(diff.key)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 16px',
                borderRadius: '12px',
                border: `2px solid ${selected === diff.key ? diff.color : 'var(--border-cell)'}`,
                background: selected === diff.key ? `${diff.color}18` : 'var(--bg-secondary)',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                textAlign: 'left',
                width: '100%',
              }}
              onMouseEnter={(e) => {
                if (selected !== diff.key) e.currentTarget.style.borderColor = diff.color;
              }}
              onMouseLeave={(e) => {
                if (selected !== diff.key) e.currentTarget.style.borderColor = 'var(--border-cell)';
              }}
            >
              <div>
                <div style={{ fontWeight: 800, color: diff.color, fontSize: '15px', textTransform: 'capitalize', marginBottom: '2px' }}>
                  {diff.label}
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>
                  {diff.description}
                </div>
              </div>
              {selected === diff.key && (
                <div style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  background: diff.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
              )}
            </button>
          ))}
        </div>

        <button
          id="new-game-start-btn"
          onClick={() => onStart(selected)}
          style={{
            width: '100%',
            padding: '14px',
            borderRadius: '12px',
            background: 'var(--accent)',
            color: 'white',
            border: 'none',
            fontWeight: 700,
            fontSize: '16px',
            cursor: 'pointer',
            transition: 'background 0.15s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--accent-hover)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--accent)')}
        >
          Start Puzzle
        </button>
      </div>
    </div>
  );
};
