export type LeaderboardEntry = {
  name: string;
  score: number;
};

export interface LeaderboardService {
  get(): LeaderboardEntry[];
  save(entries: LeaderboardEntry[]): void;
}

const STORAGE_KEY = "leaderboard";

export const leaderboardService: LeaderboardService = {
  get() {
    const savedScores = localStorage.getItem(STORAGE_KEY);

    if (!savedScores) return [];

    try {
      return JSON.parse(savedScores) as LeaderboardEntry[];
    } catch {
      return [];
    }
  },

  save(entries) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  },
};
