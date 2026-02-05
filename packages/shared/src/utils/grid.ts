import { Grid, CellValue } from '../types/game';

export function createEmptyGrid(): Grid {
  return Array(9).fill(null).map(() => Array(9).fill(null));
}

export function cloneGrid(grid: Grid): Grid {
  return grid.map(row => [...row]);
}

export function gridToJson(grid: Grid): number[][] {
  return grid.map(row => row.map(cell => cell === null ? 0 : cell));
}

export function jsonToGrid(json: number[][]): Grid {
  return json.map(row => row.map(cell => cell === 0 ? null : cell));
}

export function isValidPlacement(grid: Grid, row: number, col: number, num: number): boolean {
  // Check row
  for (let x = 0; x < 9; x++) {
    if (grid[row][x] === num) return false;
  }

  // Check column
  for (let x = 0; x < 9; x++) {
    if (grid[x][col] === num) return false;
  }

  // Check 3x3 box
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (grid[boxRow + i][boxCol + j] === num) return false;
    }
  }

  return true;
}

export function isValidSudoku(grid: Grid): boolean {
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      const value = grid[i][j];
      if (value !== null) {
        grid[i][j] = null;
        if (!isValidPlacement(grid, i, j, value)) {
          grid[i][j] = value;
          return false;
        }
        grid[i][j] = value;
      }
    }
  }
  return true;
}

export function isComplete(grid: Grid): boolean {
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      if (grid[i][j] === null) return false;
    }
  }
  return true;
}

export function findEmptyCell(grid: Grid): [number, number] | null {
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      if (grid[i][j] === null) return [i, j];
    }
  }
  return null;
}

export function getRelatedCells(row: number, col: number): [number, number][] {
  const cells: [number, number][] = [];
  const seen = new Set<string>();

  // Add row cells
  for (let x = 0; x < 9; x++) {
    const key = `${row},${x}`;
    if (!seen.has(key) && x !== col) {
      seen.add(key);
      cells.push([row, x]);
    }
  }

  // Add column cells
  for (let x = 0; x < 9; x++) {
    const key = `${x},${col}`;
    if (!seen.has(key) && x !== row) {
      seen.add(key);
      cells.push([x, col]);
    }
  }

  // Add box cells
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const r = boxRow + i;
      const c = boxCol + j;
      const key = `${r},${c}`;
      if (!seen.has(key) && (r !== row || c !== col)) {
        seen.add(key);
        cells.push([r, c]);
      }
    }
  }

  return cells;
}

export function getSameNumberCells(grid: Grid, num: number): [number, number][] {
  const cells: [number, number][] = [];
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      if (grid[i][j] === num) {
        cells.push([i, j]);
      }
    }
  }
  return cells;
}

export function countEmptyCells(grid: Grid): number {
  let count = 0;
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      if (grid[i][j] === null) count++;
    }
  }
  return count;
}
