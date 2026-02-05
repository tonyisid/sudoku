import { Grid } from '@sudoku/shared';

export function validateGrid(grid: Grid): boolean {
  // Check if grid is complete and valid
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      const value = grid[i][j];
      if (value === null) return false; // Incomplete

      // Temporarily remove the value to check if placement is valid
      grid[i][j] = null;
      if (!isValidPlacement(grid, i, j, value)) {
        grid[i][j] = value;
        return false; // Invalid
      }
      grid[i][j] = value;
    }
  }
  return true;
}

function isValidPlacement(grid: Grid, row: number, col: number, num: number): boolean {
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

export function checkMistakes(currentBoard: Grid, solution: Grid): [number, number][] {
  const mistakes: [number, number][] = [];

  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      const value = currentBoard[i][j];
      if (value !== null && value !== solution[i][j]) {
        mistakes.push([i, j]);
      }
    }
  }

  return mistakes;
}
