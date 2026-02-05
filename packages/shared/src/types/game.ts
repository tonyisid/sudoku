export type CellValue = number | null;
export type Grid = CellValue[][];

export type GameMode = 'classic' | 'killer' | 'postcards';

export type Difficulty =
  | 'easy'
  | 'medium'
  | 'hard'
  | 'expert'
  | 'master'
  | 'extreme';

export type GameStatus = 'in-progress' | 'completed' | 'abandoned';

export interface GameState {
  id: string;
  userId?: string;
  mode: GameMode;
  difficulty: Difficulty;
  initialBoard: Grid; // Given numbers (immutable)
  currentBoard: Grid;  // Current state
  solution: Grid;      // Complete solution
  notes: NoteGrid;     // Pencil marks for each cell
  selectedCell?: [number, number]; // [row, col]
  mistakes: number;    // Count of mistakes
  timer: number;       // Seconds elapsed
  status: GameStatus;
  createdAt: Date;
  updatedAt: Date;
}

export type NoteGrid = Set<number>[][];

export interface KillerCage {
  cells: [number, number][]; // Array of [row, col] positions
  sum: number;               // Required sum
}

export interface KillerGameState extends GameState {
  mode: 'killer';
  cages: KillerCage[];
}

export interface GameMove {
  cell: [number, number];
  oldValue: CellValue;
  newValue: CellValue;
  timestamp: Date;
}

export interface GameConfig {
  mode: GameMode;
  difficulty: Difficulty;
}
