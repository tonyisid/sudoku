export interface User {
  id: string;
  email: string;
  username: string;
  createdAt: Date;
  stats: UserStats;
}

export interface UserStats {
  gamesPlayed: number;
  gamesWon: number;
  bestTime: BestTimeMap;
  currentStreak: number;
  totalMistakes: number;
}

export type BestTimeMap = Record<string, number>; // key: "classic_easy", etc.

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  username: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}
