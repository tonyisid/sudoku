import { GameMode, Difficulty } from './game';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface NewGameRequest {
  mode: GameMode;
  difficulty: Difficulty;
}

export interface NewGameResponse {
  gameId: string;
  mode: GameMode;
  difficulty: Difficulty;
  initialBoard: number[][];
  currentBoard: number[][];
  solution: number[][];
  notes?: number[][][];
}

export interface SaveGameRequest {
  gameId: string;
  currentBoard: number[][];
  notes?: number[][][];
  mistakes: number;
  timer: number;
  status: string;
}

export interface LoadGameResponse {
  gameId: string;
  mode: GameMode;
  difficulty: Difficulty;
  initialBoard: number[][];
  currentBoard: number[][];
  solution: number[][];
  notes: number[][][];
  mistakes: number;
  timer: number;
  status: string;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  time: number;
  mistakes: number;
  date: string;
}

export interface DailyChallengeResponse {
  date: string;
  puzzle: NewGameResponse;
  completions: number;
}

export interface Tournament {
  id: string;
  startDate: string;
  endDate: string;
  puzzles: NewGameResponse[];
  participantCount: number;
}

export interface Achievement {
  id: string;
  type: string;
  title: string;
  description: string;
  unlockedAt?: string;
}
