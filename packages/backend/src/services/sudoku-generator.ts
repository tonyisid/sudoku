import { Grid, Difficulty } from '@sudoku/shared';

export class SudokuGenerator {
  private readonly GRID_SIZE = 9;
  private readonly BOX_SIZE = 3;

  /**
   * Generate a new Sudoku puzzle based on difficulty
   */
  generate(difficulty: Difficulty): { puzzle: Grid; solution: Grid } {
    // 1. Create a complete valid grid
    const solution = this.generateCompleteGrid();

    // 2. Remove cells based on difficulty
    const puzzle = this.removeCells(solution, difficulty);

    return { puzzle, solution };
  }

  /**
   * Generate a complete valid 9x9 Sudoku grid
   */
  private generateCompleteGrid(): Grid {
    const grid: Grid = Array(9).fill(null).map(() => Array(9).fill(null));

    // Fill diagonal 3x3 boxes first (they are independent of each other)
    for (let i = 0; i < 9; i += 3) {
      this.fillBox(grid, i, i);
    }

    // Solve the rest using backtracking
    this.solveGrid(grid);
    return grid;
  }

  /**
   * Fill a 3x3 box with random numbers 1-9
   */
  private fillBox(grid: Grid, row: number, col: number): void {
    const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    this.shuffleArray(nums);

    let idx = 0;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        grid[row + i][col + j] = nums[idx++];
      }
    }
  }

  /**
   * Solve the grid using backtracking algorithm
   */
  private solveGrid(grid: Grid): boolean {
    const empty = this.findEmpty(grid);
    if (!empty) return true;

    const [row, col] = empty;

    // Try numbers 1-9
    for (let num = 1; num <= 9; num++) {
      if (this.isValidPlacement(grid, row, col, num)) {
        grid[row][col] = num;
        if (this.solveGrid(grid)) return true;
        grid[row][col] = null; // Backtrack
      }
    }

    return false;
  }

  /**
   * Check if placing a number at a position is valid
   */
  private isValidPlacement(grid: Grid, row: number, col: number, num: number): boolean {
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

  /**
   * Find an empty cell in the grid
   */
  private findEmpty(grid: Grid): [number, number] | null {
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        if (grid[i][j] === null) return [i, j];
      }
    }
    return null;
  }

  /**
   * Remove cells from the solved grid based on difficulty
   */
  private removeCells(grid: Grid, difficulty: Difficulty): Grid {
    const puzzle = grid.map(row => [...row]);
    const attempts = this.getRemoveCount(difficulty);

    // Get all cell positions
    const cells: [number, number][] = [];
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        cells.push([i, j]);
      }
    }
    this.shuffleArray(cells);

    // Remove cells symmetrically for better aesthetics
    let removed = 0;
    for (const [row, col] of cells) {
      if (removed >= attempts) break;

      const backup = puzzle[row][col];
      puzzle[row][col] = null;

      // Ensure unique solution
      const tempGrid = puzzle.map(r => [...r]);
      if (this.countSolutions(tempGrid) === 1) {
        removed++;
        // Also remove symmetric cell for better aesthetics
        const symRow = 8 - row;
        const symCol = 8 - col;
        if (puzzle[symRow][symCol] !== null) {
          puzzle[symRow][symCol] = null;
          const symTempGrid = puzzle.map(r => [...r]);
          if (this.countSolutions(symTempGrid) !== 1) {
            puzzle[symRow][symCol] = backup; // Revert if no unique solution
          } else {
            removed++;
          }
        }
      } else {
        puzzle[row][col] = backup; // Revert if no unique solution
      }
    }

    return puzzle;
  }

  /**
   * Get number of cells to remove based on difficulty
   */
  private getRemoveCount(difficulty: Difficulty): number {
    const counts = {
      easy: 35,      // 45-50 given
      medium: 45,    // 35-40 given
      hard: 50,      // 32-35 given
      expert: 54,    // 28-31 given
      master: 57,    // 25-28 given
      extreme: 60,   // 22-25 given
    };
    return counts[difficulty];
  }

  /**
   * Count number of solutions (limit to 2 for efficiency)
   */
  private countSolutions(grid: Grid, limit: number = 2): number {
    const empty = this.findEmpty(grid);
    if (!empty) return 1;

    const [row, col] = empty;
    let count = 0;

    for (let num = 1; num <= 9; num++) {
      if (this.isValidPlacement(grid, row, col, num)) {
        grid[row][col] = num;
        count += this.countSolutions(grid, limit - count);
        grid[row][col] = null;
        if (count >= limit) return count;
      }
    }

    return count;
  }

  /**
   * Shuffle array in place
   */
  private shuffleArray<T>(array: T[]): void {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }
}
