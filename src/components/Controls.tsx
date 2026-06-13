// Controls.tsx
import React from 'react';

interface ControlsProps {
  isPaused: boolean;
  isComplete: boolean;
  canUndo: boolean;
  onNewGame: () => void;
  onRestart: () => void;
  onUndo: () => void;
  onTogglePause: () => void;
}

const IconNew = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5v14M5 12h14"/>
  </svg>
);

const IconRestart = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="1 4 1 10 7 10"/>
    <path d="M3.51 15a9 9 0 1 0 .49-4.5"/>
  </svg>
);

const IconUndo = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 14 4 9 9 4"/>
    <path d="M20 20v-7a4 4 0 0 0-4-4H4"/>
  </svg>
);

const IconPause = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="4" width="4" height="16"/>
    <rect x="14" y="4" width="4" height="16"/>
  </svg>
);

const IconPlay = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="5 3 19 12 5 21 5 3"/>
  </svg>
);

export const Controls: React.FC<ControlsProps> = ({
  isPaused,
  isComplete,
  canUndo,
  onNewGame,
  onRestart,
  onUndo,
  onTogglePause,
}) => {
  return (
    <div className="w-full flex gap-2 justify-center flex-wrap" style={{ maxWidth: '500px', margin: '0 auto' }}>
      <button
        id="ctrl-new"
        onClick={onNewGame}
        className="ctrl-btn flex-1"
        style={{ minWidth: '70px' }}
        title="New Game"
      >
        <IconNew />
        New
      </button>

      <button
        id="ctrl-restart"
        onClick={onRestart}
        className="ctrl-btn flex-1 danger"
        style={{ minWidth: '70px' }}
        title="Restart"
      >
        <IconRestart />
        Restart
      </button>

      <button
        id="ctrl-undo"
        onClick={onUndo}
        disabled={!canUndo || isComplete}
        className="ctrl-btn flex-1"
        style={{
          minWidth: '70px',
          opacity: !canUndo || isComplete ? 0.4 : 1,
          cursor: !canUndo || isComplete ? 'not-allowed' : 'pointer',
        }}
        title="Undo"
      >
        <IconUndo />
        Undo
      </button>

      <button
        id="ctrl-pause"
        onClick={onTogglePause}
        disabled={isComplete}
        className={`ctrl-btn flex-1${isPaused ? ' active' : ''}`}
        style={{
          minWidth: '70px',
          opacity: isComplete ? 0.4 : 1,
          cursor: isComplete ? 'not-allowed' : 'pointer',
        }}
        title={isPaused ? 'Resume' : 'Pause'}
      >
        {isPaused ? <IconPlay /> : <IconPause />}
        {isPaused ? 'Resume' : 'Pause'}
      </button>
    </div>
  );
};
