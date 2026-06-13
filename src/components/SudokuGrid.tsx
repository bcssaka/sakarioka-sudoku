// SudokuGrid.tsx
import React from 'react';
import type { Grid } from '../utils/sudokuGenerator';
import type { Notes } from '../utils/storage';

interface SudokuGridProps {
  puzzle: Grid;
  userGrid: Grid;
  notes: Notes;
  selected: [number, number] | null;
  conflictCells: Set<string>;
  isPaused: boolean;
  isComplete: boolean;
  onSelect: (row: number, col: number) => void;
}

function getCellClasses(
  row: number,
  col: number,
  selected: [number, number] | null,
  userGrid: Grid,
  conflictCells: Set<string>,
  isGiven: boolean
): string {
  const classes: string[] = ['sudoku-cell'];

  // Box borders (right)
  if (col === 2 || col === 5) classes.push('border-right-box');
  // Box borders (bottom)
  if (row === 2 || row === 5) classes.push('border-bottom-box');

  // Alternating 3x3 subgrids
  const blockRow = Math.floor(row / 3);
  const blockCol = Math.floor(col / 3);
  const isEvenBlock = (blockRow + blockCol) % 2 === 0;
  classes.push(isEvenBlock ? 'block-even' : 'block-odd');

  if (isGiven) {
    classes.push('given-cell');
  }

  const key = `${row}-${col}`;

  if (selected) {
    const [sr, sc] = selected;
    if (sr === row && sc === col) {
      classes.push('selected');
    } else if (sr === row || sc === col) {
      classes.push('highlighted');
    } else if (Math.floor(sr / 3) === Math.floor(row / 3) && Math.floor(sc / 3) === Math.floor(col / 3)) {
      classes.push('highlighted');
    } else if (
      userGrid[sr]?.[sc] !== null &&
      userGrid[sr]?.[sc] === userGrid[row]?.[col]
    ) {
      classes.push('match-highlight');
    }
  }

  if (conflictCells.has(key)) {
    classes.push('conflict');
  }

  return classes.join(' ');
}

const Cell: React.FC<{
  row: number;
  col: number;
  puzzle: Grid;
  userGrid: Grid;
  notes: Notes;
  selected: [number, number] | null;
  conflictCells: Set<string>;
  onSelect: (r: number, c: number) => void;
}> = React.memo(({ row, col, puzzle, userGrid, notes, selected, conflictCells, onSelect }) => {
  const given = puzzle[row]?.[col] !== null;
  const value = userGrid[row]?.[col];
  const key = `${row}-${col}`;
  const noteSet = notes[key];
  const isConflict = conflictCells.has(key);

  const cellClass = getCellClasses(row, col, selected, userGrid, conflictCells, given);

  let numberClass = 'cell-number';
  if (given) numberClass += ' given';
  else if (isConflict) numberClass += ' conflict-text';
  else numberClass += ' user-input';

  return (
    <div
      className={cellClass}
      onClick={() => onSelect(row, col)}
      id={`cell-${row}-${col}`}
      role="gridcell"
      aria-label={`Row ${row + 1}, Column ${col + 1}${value ? `, value ${value}` : ''}`}
    >
      {value !== null ? (
        <span className={numberClass}>{value}</span>
      ) : noteSet && noteSet.size > 0 ? (
        <div className="notes-grid">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <div key={n} className="note-number">
              {noteSet.has(n) ? n : ''}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
});

Cell.displayName = 'Cell';

export const SudokuGrid: React.FC<SudokuGridProps> = ({
  puzzle,
  userGrid,
  notes,
  selected,
  conflictCells,
  isPaused,
  isComplete,
  onSelect,
}) => {
  return (
    <div className="relative w-full" style={{ maxWidth: '500px', margin: '0 auto' }}>
      <div className="sudoku-grid" role="grid" aria-label="Sudoku puzzle">
        {Array.from({ length: 9 }, (_, row) => (
          <div key={row} className="sudoku-row">
            {Array.from({ length: 9 }, (_, col) => (
              <Cell
                key={col}
                row={row}
                col={col}
                puzzle={puzzle}
                userGrid={userGrid}
                notes={notes}
                selected={selected}
                conflictCells={conflictCells}
                onSelect={onSelect}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Pause overlay */}
      {isPaused && !isComplete && (
        <div className="pause-overlay">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="10" opacity="0.3"/>
            <line x1="10" y1="15" x2="10" y2="9"/>
            <line x1="14" y1="15" x2="14" y2="9"/>
          </svg>
          <p style={{ color: 'var(--text-secondary)', fontWeight: 600, fontSize: '1rem', margin: 0 }}>
            Game Paused
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', margin: 0, opacity: 0.6 }}>
            Click Resume to continue
          </p>
        </div>
      )}
    </div>
  );
};
