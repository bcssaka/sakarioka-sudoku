// App.tsx — Root application component
import { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { SudokuGrid } from './components/SudokuGrid';
import { Numpad } from './components/Numpad';
import { Controls } from './components/Controls';
import { WinModal } from './components/WinModal';
import { StatsModal } from './components/StatsModal';
import { NewGameModal } from './components/NewGameModal';
import { SettingsModal } from './components/SettingsModal';
import { useGame } from './hooks/useGame';
import { loadStats } from './utils/storage';
import type { Difficulty } from './utils/sudokuGenerator';
import type { Stats } from './utils/storage';

type Modal = 'win' | 'stats' | 'newgame' | 'settings' | null;

function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('sudoku_theme');
    return saved ? saved === 'dark' : true;
  });
  const [activeModal, setActiveModal] = useState<Modal>(null);
  const [stats, setStats] = useState<Stats>(loadStats);

  // Apply theme to document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    localStorage.setItem('sudoku_theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const handleWin = useCallback(() => {
    setActiveModal('win');
    setStats(loadStats());
  }, []);

  const {
    puzzle,
    userGrid,
    notes,
    difficulty,
    selected,
    setSelected,
    elapsed,
    isPaused,
    isComplete,
    notesMode,
    setNotesMode,
    showErrors,
    setShowErrors,
    conflictCells,
    history,
    startNewGame,
    restartGame,
    inputNumber,
    eraseCell,
    undo,
    togglePause,
  } = useGame({ onWin: handleWin });

  const handleToggleTheme = useCallback(() => {
    setIsDark((d) => !d);
  }, []);

  const handleNewGame = useCallback((diff?: Difficulty) => {
    if (diff) {
      startNewGame(diff);
      setActiveModal(null);
    } else {
      setActiveModal('newgame');
    }
  }, [startNewGame]);

  const handleStartNewGame = useCallback((diff: Difficulty) => {
    startNewGame(diff);
    setActiveModal(null);
  }, [startNewGame]);

  const handleWinNewGame = useCallback(() => {
    setActiveModal('newgame');
  }, []);

  const handleOpenStats = useCallback(() => {
    setStats(loadStats());
    setActiveModal('stats');
  }, []);

  const handleOpenSettings = useCallback(() => {
    setActiveModal('settings');
  }, []);

  const closeModal = useCallback(() => setActiveModal(null), []);

  const handleRestart = useCallback(() => {
    restartGame();
  }, [restartGame]);

  return (
    <div
      id="app-root"
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--bg-primary)',
      }}
    >
      <Header
        difficulty={difficulty}
        elapsed={elapsed}
        isPaused={isPaused}
        isComplete={isComplete}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenStats={handleOpenStats}
        onOpenSettings={handleOpenSettings}
      />

      <main
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '12px 12px 24px',
          gap: '16px',
          overflowY: 'auto',
        }}
      >
        {/* Grid */}
        {puzzle.length > 0 && (
          <SudokuGrid
            puzzle={puzzle}
            userGrid={userGrid}
            notes={notes}
            selected={selected}
            conflictCells={conflictCells}
            isPaused={isPaused}
            isComplete={isComplete}
            onSelect={(row, col) => setSelected([row, col])}
          />
        )}

        {/* Controls */}
        <Controls
          isPaused={isPaused}
          isComplete={isComplete}
          canUndo={history.length > 0}
          onNewGame={() => handleNewGame()}
          onRestart={handleRestart}
          onUndo={undo}
          onTogglePause={togglePause}
        />

        {/* Divider */}
        <div style={{ width: '100%', maxWidth: '500px', height: '1px', background: 'var(--border-cell)' }} />

        {/* Numpad */}
        <Numpad
          selected={selected}
          userGrid={userGrid}
          notesMode={notesMode}
          onToggleNotes={() => setNotesMode((m) => !m)}
          onInput={inputNumber}
          onErase={eraseCell}
          isComplete={isComplete}
          isPaused={isPaused}
        />
      </main>

      {/* Modals */}
      {activeModal === 'win' && (
        <WinModal
          elapsed={elapsed}
          difficulty={difficulty}
          onNewGame={handleWinNewGame}
          onClose={closeModal}
        />
      )}

      {activeModal === 'stats' && (
        <StatsModal stats={stats} onClose={closeModal} />
      )}

      {activeModal === 'newgame' && (
        <NewGameModal
          currentDifficulty={difficulty}
          onStart={handleStartNewGame}
          onClose={closeModal}
        />
      )}

      {activeModal === 'settings' && (
        <SettingsModal
          showErrors={showErrors}
          onToggleErrors={setShowErrors}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default App;
