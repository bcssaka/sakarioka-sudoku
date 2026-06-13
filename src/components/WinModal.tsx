// WinModal.tsx
import React from 'react';
import type { Difficulty } from '../utils/sudokuGenerator';
import { formatTime } from '../utils/storage';

interface WinModalProps {
  elapsed: number;
  difficulty: Difficulty;
  onNewGame: () => void;
  onClose: () => void;
}

const MESSAGES: Record<Difficulty, string> = {
  easy: 'Great start! Keep it up!',
  medium: 'Solid solve! You\'re getting good at this.',
  hard: 'Impressive! That was a tough one.',
  expert: 'Legendary! You\'re a Sudoku master!',
};

const DIFF_COLORS: Record<Difficulty, string> = {
  easy: '#22c55e',
  medium: '#f59e0b',
  hard: '#ef4444',
  expert: '#a855f7',
};

export const WinModal: React.FC<WinModalProps> = ({ elapsed, difficulty, onNewGame, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Trophy icon */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div style={{
            fontSize: '64px',
            lineHeight: 1,
            filter: 'drop-shadow(0 0 20px rgba(255,200,0,0.5))',
            animation: 'slideUp 0.5s ease',
          }}>🏆</div>
        </div>

        <h2 style={{
          textAlign: 'center',
          fontSize: '28px',
          fontWeight: 900,
          margin: '0 0 8px',
          lineHeight: 1.1,
        }}>
          <span className="shimmer-text">Puzzle Solved!</span>
        </h2>

        <p style={{
          textAlign: 'center',
          color: 'var(--text-secondary)',
          fontSize: '14px',
          marginTop: 0,
          marginBottom: '24px',
        }}>
          {MESSAGES[difficulty]}
        </p>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
          marginBottom: '28px',
        }}>
          <div style={{
            background: 'var(--highlight)',
            borderRadius: '12px',
            padding: '16px',
            textAlign: 'center',
            border: '1px solid var(--border-cell)',
          }}>
            <div style={{ color: 'var(--text-secondary)', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
              Time
            </div>
            <div style={{ fontFamily: 'monospace', fontSize: '24px', fontWeight: 700, color: 'var(--text-primary)' }}>
              {formatTime(elapsed)}
            </div>
          </div>

          <div style={{
            background: 'var(--highlight)',
            borderRadius: '12px',
            padding: '16px',
            textAlign: 'center',
            border: '1px solid var(--border-cell)',
          }}>
            <div style={{ color: 'var(--text-secondary)', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
              Difficulty
            </div>
            <div style={{ fontSize: '18px', fontWeight: 800, color: DIFF_COLORS[difficulty], textTransform: 'capitalize' }}>
              {difficulty}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            id="win-new-game-btn"
            onClick={onNewGame}
            style={{
              flex: 1,
              padding: '14px',
              borderRadius: '12px',
              background: 'var(--accent)',
              color: 'white',
              border: 'none',
              fontWeight: 700,
              fontSize: '15px',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--accent-hover)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--accent)')}
          >
            New Puzzle
          </button>

          <button
            id="win-close-btn"
            onClick={onClose}
            style={{
              padding: '14px 20px',
              borderRadius: '12px',
              background: 'transparent',
              color: 'var(--text-secondary)',
              border: '1.5px solid var(--border-cell)',
              fontWeight: 700,
              fontSize: '15px',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            View Board
          </button>
        </div>
      </div>
    </div>
  );
};
