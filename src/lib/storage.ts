import { UserProgress } from "@/types";

const STORAGE_KEY = "ai-academy-progress";

export const defaultProgress: UserProgress = {
  completedLessons: [],
  quizScores: {},
  totalXP: 0,
  level: 1,
  earnedBadges: [],
  lastActivity: new Date().toISOString(),
};

export function getProgress(): UserProgress {
  if (typeof window === "undefined") return defaultProgress;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return { ...defaultProgress };
    return { ...defaultProgress, ...JSON.parse(stored) };
  } catch {
    return { ...defaultProgress };
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === "undefined") return;
  try {
    progress.lastActivity = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    console.error("Failed to save progress to localStorage");
  }
}

export function resetProgress(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
