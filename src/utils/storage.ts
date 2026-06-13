// storage.ts — localStorage persistence utilities

import type { Grid, Difficulty } from './sudokuGenerator';

export type Notes = Record<string, Set<number>>;
export type SerializedNotes = Record<string, number[]>;

export interface GameState {
  puzzle: Grid;
  solution: Grid;
  userGrid: Grid;
  notes: SerializedNotes;
  difficulty: Difficulty;
  elapsed: number; // seconds
  isComplete: boolean;
}

export interface StatsEntry {
  gamesWon: number;
  bestTime: number | null; // seconds
}

export type Stats = Record<Difficulty, StatsEntry>;

const GAME_KEY = 'sudoku_game_state';
const STATS_KEY = 'sudoku_stats';

export function saveGame(state: GameState): void {
  try {
    localStorage.setItem(GAME_KEY, JSON.stringify(state));
  } catch {
    // Quota exceeded or private browsing — silently ignore
  }
}

export function loadGame(): GameState | null {
  try {
    const raw = localStorage.getItem(GAME_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as GameState;
  } catch {
    return null;
  }
}

export function clearGame(): void {
  localStorage.removeItem(GAME_KEY);
}

const defaultStats = (): Stats => ({
  easy: { gamesWon: 0, bestTime: null },
  medium: { gamesWon: 0, bestTime: null },
  hard: { gamesWon: 0, bestTime: null },
  expert: { gamesWon: 0, bestTime: null },
});

export function loadStats(): Stats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return defaultStats();
    return { ...defaultStats(), ...JSON.parse(raw) } as Stats;
  } catch {
    return defaultStats();
  }
}

export function saveStats(stats: Stats): void {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch {
    // Quota exceeded or private browsing — silently ignore
  }
}

export function recordWin(difficulty: Difficulty, time: number): Stats {
  const stats = loadStats();
  stats[difficulty].gamesWon += 1;
  if (stats[difficulty].bestTime === null || time < stats[difficulty].bestTime!) {
    stats[difficulty].bestTime = time;
  }
  saveStats(stats);
  return stats;
}

export function serializeNotes(notes: Notes): SerializedNotes {
  const result: SerializedNotes = {};
  for (const [key, set] of Object.entries(notes)) {
    result[key] = Array.from(set);
  }
  return result;
}

export function deserializeNotes(notes: SerializedNotes): Notes {
  const result: Notes = {};
  for (const [key, arr] of Object.entries(notes)) {
    result[key] = new Set(arr);
  }
  return result;
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}
