import express from 'express';
import { SudokuGenerator } from '../services';
import { GameMode, Difficulty, gridToJson, jsonToGrid } from '@sudoku/shared';

const router = express.Router();
const generator = new SudokuGenerator();

// Generate new game
router.post('/new', (req, res) => {
  try {
    const { mode = 'classic', difficulty = 'easy' }: { mode?: GameMode; difficulty?: Difficulty } = req.body;

    // Validate inputs
    if (!['classic', 'killer', 'postcards'].includes(mode)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid game mode',
      });
    }

    if (!['easy', 'medium', 'hard', 'expert', 'master', 'extreme'].includes(difficulty)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid difficulty level',
      });
    }

    // Generate puzzle
    const { puzzle, solution } = generator.generate(difficulty);

    // Return game data
    res.json({
      success: true,
      data: {
        gameId: `game-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        mode,
        difficulty,
        initialBoard: gridToJson(puzzle),
        currentBoard: gridToJson(puzzle),
        solution: gridToJson(solution),
      },
    });
  } catch (error) {
    console.error('Error generating game:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate game',
    });
  }
});

// Validate solution
router.post('/validate', (req, res) => {
  try {
    const { currentBoard, solution } = req.body;

    if (!currentBoard || !solution) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
      });
    }

    const grid = jsonToGrid(currentBoard);
    const solutionGrid = jsonToGrid(solution);

    // Check if complete
    const isComplete = grid.every((row, i) =>
      row.every((cell, j) => cell !== null && cell === solutionGrid[i][j])
    );

    // Find mistakes
    const mistakes: [number, number][] = [];
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        if (grid[i][j] !== null && grid[i][j] !== solutionGrid[i][j]) {
          mistakes.push([i, j]);
        }
      }
    }

    res.json({
      success: true,
      data: {
        isComplete,
        isCorrect: mistakes.length === 0,
        mistakes,
      },
    });
  } catch (error) {
    console.error('Error validating game:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to validate game',
    });
  }
});

// Get hint
router.post('/hint', (req, res) => {
  try {
    const { currentBoard, solution, row, col } = req.body;

    if (currentBoard === undefined || solution === undefined || row === undefined || col === undefined) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
      });
    }

    const grid = jsonToGrid(currentBoard);
    const solutionGrid = jsonToGrid(solution);

    // Check if cell already filled correctly
    if (grid[row][col] === solutionGrid[row][col]) {
      return res.json({
        success: true,
        data: {
          hint: 'Cell already correct',
          value: solutionGrid[row][col],
        },
      });
    }

    // Provide hint
    res.json({
      success: true,
      data: {
        value: solutionGrid[row][col],
        message: `The correct value for cell [${row}, ${col}] is ${solutionGrid[row][col]}`,
      },
    });
  } catch (error) {
    console.error('Error getting hint:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get hint',
    });
  }
});

export default router;
