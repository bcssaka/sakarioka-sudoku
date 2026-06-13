// sudokuGenerator.ts — Procedural Sudoku generator using backtracking

export type Grid = (number | null)[][];
export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert';

// Clues remaining per difficulty (81 - clues = cells to remove)
const DIFFICULTY_CLUES: Record<Difficulty, number> = {
  easy: 45,
  medium: 35,
  hard: 25,
  expert: 20,
};

/** Shuffle an array in-place using Fisher-Yates */
function shuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Check whether placing `num` at [row][col] is valid */
function isValid(grid: Grid, row: number, col: number, num: number): boolean {
  // Row check
  if (grid[row].includes(num)) return false;
  // Column check
  for (let r = 0; r < 9; r++) {
    if (grid[r][col] === num) return false;
  }
  // 3x3 box check
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if (grid[r][c] === num) return false;
    }
  }
  return true;
}

/** Fill the grid using backtracking with randomisation */
function fillGrid(grid: Grid): boolean {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (grid[row][col] === null) {
        const nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        for (const num of nums) {
          if (isValid(grid, row, col, num)) {
            grid[row][col] = num;
            if (fillGrid(grid)) return true;
            grid[row][col] = null;
          }
        }
        return false;
      }
    }
  }
  return true;
}

/** Count solutions — stops at 2 (to verify uniqueness efficiently) */
function countSolutions(grid: Grid, limit = 2): number {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (grid[row][col] === null) {
        let count = 0;
        for (let num = 1; num <= 9; num++) {
          if (isValid(grid, row, col, num)) {
            grid[row][col] = num;
            count += countSolutions(grid, limit - count);
            grid[row][col] = null;
            if (count >= limit) return count;
          }
        }
        return count;
      }
    }
  }
  return 1; // Fully filled = one solution
}

/** Deep-clone a Grid */
export function cloneGrid(grid: Grid): Grid {
  return grid.map((row) => [...row]);
}

/**
 * Generate a complete solved Sudoku grid.
 */
export function generateSolvedGrid(): Grid {
  const grid: Grid = Array.from({ length: 9 }, () => Array(9).fill(null));
  fillGrid(grid);
  return grid;
}

/**
 * Remove clues from a solved grid to create a puzzle with a unique solution.
 * Returns { puzzle, solution }.
 */
export function generatePuzzle(difficulty: Difficulty): {
  puzzle: Grid;
  solution: Grid;
} {
  const solution = generateSolvedGrid();
  const puzzle = cloneGrid(solution);

  const cluesToKeep = DIFFICULTY_CLUES[difficulty];
  const cellsToRemove = 81 - cluesToKeep;

  const positions = shuffle(
    Array.from({ length: 81 }, (_, i) => i)
  );

  let removed = 0;
  for (const pos of positions) {
    if (removed >= cellsToRemove) break;
    const row = Math.floor(pos / 9);
    const col = pos % 9;

    const backup = puzzle[row][col];
    puzzle[row][col] = null;

    // Verify uniqueness
    const copy = cloneGrid(puzzle);
    if (countSolutions(copy) !== 1) {
      // Restore if it breaks uniqueness
      puzzle[row][col] = backup;
    } else {
      removed++;
    }
  }

  return { puzzle, solution };
}

/**
 * Check whether the current board has any conflicts for a given cell.
 */
export function getConflictCells(grid: Grid): Set<string> {
  const conflicts = new Set<string>();

  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const val = grid[row][col];
      if (val === null) continue;

      // Row conflicts
      for (let c2 = 0; c2 < 9; c2++) {
        if (c2 !== col && grid[row][c2] === val) {
          conflicts.add(`${row}-${col}`);
          conflicts.add(`${row}-${c2}`);
        }
      }
      // Col conflicts
      for (let r2 = 0; r2 < 9; r2++) {
        if (r2 !== row && grid[r2][col] === val) {
          conflicts.add(`${row}-${col}`);
          conflicts.add(`${r2}-${col}`);
        }
      }
      // Box conflicts
      const boxRow = Math.floor(row / 3) * 3;
      const boxCol = Math.floor(col / 3) * 3;
      for (let r2 = boxRow; r2 < boxRow + 3; r2++) {
        for (let c2 = boxCol; c2 < boxCol + 3; c2++) {
          if ((r2 !== row || c2 !== col) && grid[r2][c2] === val) {
            conflicts.add(`${row}-${col}`);
            conflicts.add(`${r2}-${c2}`);
          }
        }
      }
    }
  }

  return conflicts;
}

/** Check if the board is completely and correctly filled */
export function isBoardSolved(grid: Grid, solution: Grid): boolean {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (grid[r][c] !== solution[r][c]) return false;
    }
  }
  return true;
}
