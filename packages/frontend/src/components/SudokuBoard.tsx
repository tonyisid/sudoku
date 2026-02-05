// Local types
type CellValue = number | null;
type Grid = CellValue[][];

interface SudokuBoardProps {
  initialBoard: Grid;
  currentBoard: Grid;
  solution: Grid;
  selectedCell: [number, number] | null;
  onCellClick: (row: number, col: number) => void;
}

// Utility functions
function getRelatedCells(row: number, col: number): [number, number][] {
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

function getSameNumberCells(grid: Grid, num: number): [number, number][] {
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

export default function SudokuBoard({
  initialBoard,
  currentBoard,
  solution,
  selectedCell,
  onCellClick,
}: SudokuBoardProps) {
  const getCellClassName = (row: number, col: number) => {
    const isSelected = selectedCell && selectedCell[0] === row && selectedCell[1] === col;
    const isInitial = initialBoard[row][col] !== null;
    const currentValue = currentBoard[row][col];
    const isWrong = currentValue !== null && currentValue !== solution[row][col];

    // Get related cells for highlighting
    const relatedCells = selectedCell ? getRelatedCells(selectedCell[0], selectedCell[1]) : [];
    const isRelated = relatedCells.some(([r, c]) => r === row && c === col);

    // Get same number cells
    const sameNumberCells = currentValue !== null
      ? getSameNumberCells(currentBoard, currentValue)
      : [];
    const isSameNumber = sameNumberCells.some(([r, c]) => r === row && c === col);

    let classes = 'aspect-square flex items-center justify-center text-xl font-semibold cursor-pointer transition-all ';

    // Border styling for 3x3 boxes
    if (col % 3 === 0 && col !== 0) classes += 'border-l-2 ';
    if (row % 3 === 0 && row !== 0) classes += 'border-t-2 ';
    classes += 'border-gray-300 ';

    // Background colors
    if (isSelected) {
      classes += 'bg-blue-500 text-white ';
    } else if (isWrong) {
      classes += 'bg-red-100 text-red-600 ';
    } else if (isInitial) {
      classes += 'bg-gray-100 text-gray-900 ';
    } else if (isSameNumber) {
      classes += 'bg-blue-100 ';
    } else if (isRelated) {
      classes += 'bg-blue-50 ';
    } else {
      classes += 'bg-white hover:bg-gray-50 ';
    }

    return classes;
  };

  return (
    <div className="inline-block border-2 border-gray-800">
      <div className="grid grid-cols-9 gap-0 w-full max-w-lg">
        {currentBoard.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              className={getCellClassName(rowIndex, colIndex)}
              onClick={() => onCellClick(rowIndex, colIndex)}
            >
              {cell !== null ? cell : ''}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
