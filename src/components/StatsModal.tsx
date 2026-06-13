// StatsModal.tsx
import React from 'react';
import type { Stats } from '../utils/storage';
import { formatTime } from '../utils/storage';
import type { Difficulty } from '../utils/sudokuGenerator';

interface StatsModalProps {
  stats: Stats;
  onClose: () => void;
}

const DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'hard', 'expert'];

const DIFF_COLORS: Record<Difficulty, string> = {
  easy: '#22c55e',
  medium: '#f59e0b',
  hard: '#ef4444',
  expert: '#a855f7',
};

export const StatsModal: React.FC<StatsModalProps> = ({ stats, onClose }) => {
  const totalWins = DIFFICULTIES.reduce((sum, d) => sum + stats[d].gamesWon, 0);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 800 }}>
            📊 Statistics
          </h2>
          <button
            id="stats-close-btn"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              padding: '4px',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Total wins banner */}
        <div style={{
          background: 'var(--accent-light)',
          border: '1px solid var(--accent)',
          borderRadius: '12px',
          padding: '16px',
          textAlign: 'center',
          marginBottom: '20px',
        }}>
          <div style={{ fontSize: '36px', fontWeight: 900, color: 'var(--accent)' }}>{totalWins}</div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Total Puzzles Solved
          </div>
        </div>

        {/* Per-difficulty table */}
        <table className="stats-table">
          <thead>
            <tr>
              <th style={{ textAlign: 'left' }}>Difficulty</th>
              <th>Won</th>
              <th>Best Time</th>
            </tr>
          </thead>
          <tbody>
            {DIFFICULTIES.map((diff) => {
              const { gamesWon, bestTime } = stats[diff];
              return (
                <tr key={diff}>
                  <td>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontWeight: 700,
                      color: DIFF_COLORS[diff],
                      textTransform: 'capitalize',
                    }}>
                      <span style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: DIFF_COLORS[diff],
                        display: 'inline-block',
                        flexShrink: 0,
                      }}/>
                      {diff}
                    </span>
                  </td>
                  <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{gamesWon}</td>
                  <td style={{ fontFamily: 'monospace', fontWeight: 600, color: bestTime !== null ? 'var(--success)' : 'var(--text-secondary)' }}>
                    {bestTime !== null ? formatTime(bestTime) : '—'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <button
          id="stats-ok-btn"
          onClick={onClose}
          style={{
            marginTop: '20px',
            width: '100%',
            padding: '12px',
            borderRadius: '12px',
            background: 'var(--accent)',
            color: 'white',
            border: 'none',
            fontWeight: 700,
            fontSize: '15px',
            cursor: 'pointer',
          }}
        >
          Got it
        </button>
      </div>
    </div>
  );
};
