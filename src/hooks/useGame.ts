// useGame.ts — Core game state hook

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { generatePuzzle, cloneGrid, getConflictCells, isBoardSolved } from '../utils/sudokuGenerator';
import type { Grid, Difficulty } from '../utils/sudokuGenerator';
import {
  saveGame,
  loadGame,
  clearGame,
  serializeNotes,
  deserializeNotes,
  recordWin,
} from '../utils/storage';
import type { Notes } from '../utils/storage';

export interface HistoryEntry {
  userGrid: Grid;
  notes: Notes;
}

interface SavedGameState {
  puzzle: Grid;
  solution: Grid;
  userGrid: Grid;
  notes: Notes;
  difficulty: Difficulty;
  elapsed: number;
  isComplete: boolean;
}

/** Build initial state: resume saved game or generate a fresh one. */
function buildInitialState(): SavedGameState {
  const saved = loadGame();
  if (saved) {
    return {
      ...saved,
      notes: deserializeNotes(saved.notes as Record<string, number[]>),
    };
  }
  const { puzzle, solution } = generatePuzzle('medium');
  return {
    puzzle,
    solution,
    userGrid: cloneGrid(puzzle),
    notes: {},
    difficulty: 'medium',
    elapsed: 0,
    isComplete: false,
  };
}

export function useGame(options?: { onWin?: () => void }) {
  // Lazy initializer — runs once, no useEffect needed for mount
  const [puzzle, setPuzzle] = useState<Grid>(() => buildInitialState().puzzle);
  const [solution, setSolution] = useState<Grid>(() => buildInitialState().solution);
  const [userGrid, setUserGrid] = useState<Grid>(() => buildInitialState().userGrid);
  const [notes, setNotes] = useState<Notes>(() => buildInitialState().notes);
  const [difficulty, setDifficulty] = useState<Difficulty>(() => buildInitialState().difficulty);
  const [selected, setSelected] = useState<[number, number] | null>(null);
  const [elapsed, setElapsed] = useState(() => buildInitialState().elapsed);
  const [isPaused, setIsPaused] = useState(false);
  const [isComplete, setIsComplete] = useState(() => buildInitialState().isComplete);
  const [notesMode, setNotesMode] = useState(false);
  const [showErrors, setShowErrors] = useState(true);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const elapsedRef = useRef(elapsed);

  const onWinRef = useRef(options?.onWin);
  useEffect(() => {
    onWinRef.current = options?.onWin;
  }, [options?.onWin]);

  // --- Timer ---
  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      elapsedRef.current += 1;
      setElapsed(elapsedRef.current);
    }, 1000);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Start timer on mount if game is not already complete
  useEffect(() => {
    const init = buildInitialState();
    if (!init.isComplete) startTimer();
    return stopTimer;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Pause on window blur
  useEffect(() => {
    const onBlur = () => { if (!isComplete) setIsPaused(true); };
    const onFocus = () => { if (!isComplete) setIsPaused(false); };
    window.addEventListener('blur', onBlur);
    window.addEventListener('focus', onFocus);
    return () => {
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('focus', onFocus);
    };
  }, [isComplete]);

  useEffect(() => {
    if (isPaused || isComplete) {
      stopTimer();
    } else if (puzzle.length > 0) {
      startTimer();
    }
    return stopTimer;
  }, [isPaused, isComplete, puzzle, startTimer, stopTimer]);

  // --- Conflict detection (pure derived value, no setState) ---
  const conflictCells = useMemo(() => {
    if (showErrors && userGrid.length > 0) {
      return getConflictCells(userGrid);
    }
    return new Set<string>();
  }, [userGrid, showErrors]);

  // --- Load or start game ---
  const startNewGame = useCallback(
    (diff: Difficulty) => {
      stopTimer();
      const { puzzle: p, solution: s } = generatePuzzle(diff);
      const initial = cloneGrid(p);

      setPuzzle(p);
      setSolution(s);
      setUserGrid(initial);
      setNotes({});
      setDifficulty(diff);
      setElapsed(0);
      elapsedRef.current = 0;
      setIsComplete(false);
      setIsPaused(false);
      setSelected(null);
      setHistory([]);

      saveGame({
        puzzle: p,
        solution: s,
        userGrid: initial,
        notes: {},
        difficulty: diff,
        elapsed: 0,
        isComplete: false,
      });
      startTimer();
    },
    [startTimer, stopTimer]
  );

  const restoreGame = useCallback(
    (state: SavedGameState) => {
      stopTimer();
      setPuzzle(state.puzzle);
      setSolution(state.solution);
      setUserGrid(state.userGrid);
      setNotes(state.notes);
      setDifficulty(state.difficulty);
      setElapsed(state.elapsed);
      elapsedRef.current = state.elapsed;
      setIsComplete(state.isComplete);
      setIsPaused(false);
      setSelected(null);
      setHistory([]);
      if (!state.isComplete) startTimer();
    },
    [startTimer, stopTimer]
  );

  // --- Restart (clear progress, keep puzzle) ---
  const restartGame = useCallback(() => {
    stopTimer();
    const initial = cloneGrid(puzzle);
    setUserGrid(initial);
    setNotes({});
    setElapsed(0);
    elapsedRef.current = 0;
    setIsComplete(false);
    setIsPaused(false);
    setSelected(null);
    setHistory([]);
    startTimer();
    saveGame({
      puzzle,
      solution,
      userGrid: initial,
      notes: {},
      difficulty,
      elapsed: 0,
      isComplete: false,
    });
  }, [puzzle, solution, difficulty, startTimer, stopTimer]);

  // --- Input ---
  const pushHistory = useCallback(
    (grid: Grid, n: Notes) => {
      setHistory((prev) => {
        const entry: HistoryEntry = {
          userGrid: cloneGrid(grid),
          notes: Object.fromEntries(
            Object.entries(n).map(([k, v]) => [k, new Set(v)])
          ),
        };
        return [...prev.slice(-20), entry];
      });
    },
    []
  );

  const inputNumber = useCallback(
    (num: number) => {
      if (!selected || isComplete || isPaused) return;
      const [row, col] = selected;
      if (puzzle[row]?.[col] !== null) return; // given cell

      pushHistory(userGrid, notes);
      const key = `${row}-${col}`;

      if (notesMode) {
        let nextGrid = userGrid;
        if (userGrid[row][col] !== null) {
          nextGrid = cloneGrid(userGrid);
          nextGrid[row][col] = null;
          setUserGrid(nextGrid);
        }

        setNotes((prev) => {
          const set = new Set(prev[key] ?? []);
          if (set.has(num)) set.delete(num);
          else set.add(num);
          const next = { ...prev, [key]: set };
          saveGame({
            puzzle,
            solution,
            userGrid: nextGrid,
            notes: serializeNotes(next),
            difficulty,
            elapsed: elapsedRef.current,
            isComplete,
          });
          return next;
        });
      } else {
        const newGrid = cloneGrid(userGrid);
        newGrid[row][col] = newGrid[row][col] === num ? null : num;
        setUserGrid(newGrid);
        // Clear notes for this cell
        const newNotes = { ...notes };
        delete newNotes[key];
        setNotes(newNotes);

        // Check win
        const won = isBoardSolved(newGrid, solution);
        if (won) {
          setIsComplete(true);
          stopTimer();
          recordWin(difficulty, elapsedRef.current);
          onWinRef.current?.();
        }

        saveGame({
          puzzle,
          solution,
          userGrid: newGrid,
          notes: serializeNotes(newNotes),
          difficulty,
          elapsed: elapsedRef.current,
          isComplete: won,
        });
      }
    },
    [
      selected,
      isComplete,
      isPaused,
      puzzle,
      userGrid,
      notes,
      notesMode,
      solution,
      difficulty,
      pushHistory,
      stopTimer,
    ]
  );

  const eraseCell = useCallback(() => {
    if (!selected || isComplete || isPaused) return;
    const [row, col] = selected;
    if (puzzle[row]?.[col] !== null) return;

    pushHistory(userGrid, notes);
    const key = `${row}-${col}`;
    const newGrid = cloneGrid(userGrid);
    newGrid[row][col] = null;
    const newNotes = { ...notes };
    delete newNotes[key];
    setUserGrid(newGrid);
    setNotes(newNotes);
    saveGame({
      puzzle,
      solution,
      userGrid: newGrid,
      notes: serializeNotes(newNotes),
      difficulty,
      elapsed: elapsedRef.current,
      isComplete: false,
    });
  }, [selected, isComplete, isPaused, puzzle, userGrid, notes, solution, difficulty, pushHistory]);

  const undo = useCallback(() => {
    setHistory((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      setUserGrid(last.userGrid);
      setNotes(last.notes);
      saveGame({
        puzzle,
        solution,
        userGrid: last.userGrid,
        notes: serializeNotes(last.notes),
        difficulty,
        elapsed: elapsedRef.current,
        isComplete: false,
      });
      return prev.slice(0, -1);
    });
  }, [puzzle, solution, difficulty]);

  // --- Keyboard ---
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (isPaused || isComplete) return;
      if (e.key >= '1' && e.key <= '9') {
        inputNumber(parseInt(e.key));
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        eraseCell();
      } else if (selected) {
        const [r, c] = selected;
        if (e.key === 'ArrowUp') setSelected([Math.max(0, r - 1), c]);
        else if (e.key === 'ArrowDown') setSelected([Math.min(8, r + 1), c]);
        else if (e.key === 'ArrowLeft') setSelected([r, Math.max(0, c - 1)]);
        else if (e.key === 'ArrowRight') setSelected([r, Math.min(8, c + 1)]);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isPaused, isComplete, inputNumber, eraseCell, selected]);

  const togglePause = useCallback(() => {
    if (isComplete) return;
    setIsPaused((p) => !p);
  }, [isComplete]);

  return {
    puzzle,
    solution,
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
    restoreGame,
    inputNumber,
    eraseCell,
    undo,
    togglePause,
    clearGame,
  };
}
