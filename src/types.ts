export interface ChildProfile {
  id: string;
  name: string;
  age: number;
  avatar: string;
  color: string;
  starPoints: number;
  streakCount: number;
  sleepMinutes: number;
  completedDays: string[]; // dates of completion e.g., "2026-06-17"
  constellationStars: Array<{ x: number; y: number; id: string }>;
}

export interface BedtimeStory {
  id: string;
  title: string;
  pacingSeconds: number;
  text: string;
  guardian: string;
  wish: string;
  createdAt: string;
  isFavorite?: boolean;
}
