import { useState } from 'react';
import SudokuBoard from './components/SudokuBoard';
import Controls from './components/Controls';
import NumberPad from './components/NumberPad';
import './App.css';

// Local type definitions
type CellValue = number | null;
type Grid = CellValue[][];
type Difficulty = 'easy' | 'medium' | 'hard' | 'expert' | 'master' | 'extreme';

function App() {
  const [gameState, setGameState] = useState<{
    initialBoard: Grid;
    currentBoard: Grid;
    solution: Grid;
    difficulty: Difficulty;
  } | null>(null);

  const [selectedCell, setSelectedCell] = useState<[number, number] | null>(null);
  const [notesMode, setNotesMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mistakes, setMistakes] = useState(0);

  const startNewGame = async (difficulty: Difficulty = 'easy') => {
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/game/new`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'classic', difficulty }),
      });

      const data = await response.json();
      if (data.success) {
        // Convert JSON back to Grid format
        const jsonToGrid = (json: number[][]) =>
          json.map(row => row.map(cell => cell === 0 ? null : cell));

        setGameState({
          initialBoard: jsonToGrid(data.data.initialBoard),
          currentBoard: jsonToGrid(data.data.currentBoard),
          solution: jsonToGrid(data.data.solution),
          difficulty: data.data.difficulty,
        });
        setMistakes(0);
        setSelectedCell(null);
      }
    } catch (error) {
      console.error('Error starting game:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCellClick = (row: number, col: number) => {
    setSelectedCell([row, col]);
  };

  const handleNumberInput = async (num: number) => {
    if (!gameState || !selectedCell) return;

    const [row, col] = selectedCell;
    const { currentBoard, solution } = gameState;

    // Check if the cell is part of initial board (immutable)
    if (gameState.initialBoard[row][col] !== null) {
      return;
    }

    // Check if correct
    const isCorrect = num === solution[row][col];

    const newBoard = currentBoard.map(r => [...r]);
    newBoard[row][col] = num;

    setGameState({
      ...gameState,
      currentBoard: newBoard,
    });

    if (!isCorrect) {
      setMistakes(m => m + 1);
    }
  };

  const handleErase = () => {
    if (!gameState || !selectedCell) return;

    const [row, col] = selectedCell;

    // Don't erase initial cells
    if (gameState.initialBoard[row][col] !== null) {
      return;
    }

    const newBoard = gameState.currentBoard.map(r => [...r]);
    newBoard[row][col] = null;

    setGameState({
      ...gameState,
      currentBoard: newBoard,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center text-indigo-900 mb-8">
          Sudoku
        </h1>

        {!gameState ? (
          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-semibold mb-6 text-center">Select Difficulty</h2>
              <div className="space-y-3">
                {(['easy', 'medium', 'hard', 'expert', 'master', 'extreme'] as Difficulty[]).map(diff => (
                  <button
                    key={diff}
                    onClick={() => startNewGame(diff)}
                    disabled={loading}
                    className="w-full py-3 px-4 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition disabled:bg-gray-400 capitalize"
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-sm text-gray-600">Difficulty:</span>
                  <span className="ml-2 font-semibold capitalize">{gameState.difficulty}</span>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Mistakes:</span>
                  <span className="ml-2 font-semibold">{mistakes}/3</span>
                </div>
              </div>

              <SudokuBoard
                initialBoard={gameState.initialBoard}
                currentBoard={gameState.currentBoard}
                solution={gameState.solution}
                selectedCell={selectedCell}
                onCellClick={handleCellClick}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Controls
                onNewGame={() => setGameState(null)}
                onErase={handleErase}
                notesMode={notesMode}
                onToggleNotes={() => setNotesMode(!notesMode)}
              />

              <NumberPad onNumberInput={handleNumberInput} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
