import { Badge, Level, UserProgress } from "@/types";

export const LEVELS: Level[] = [
  { level: 1, name: "Beginner", minXP: 0, icon: "Sprout" },
  { level: 2, name: "Explorer", minXP: 100, icon: "Compass" },
  { level: 3, name: "Practitioner", minXP: 300, icon: "Wrench" },
  { level: 4, name: "AI Literate", minXP: 600, icon: "BookOpen" },
  { level: 5, name: "AI Champion", minXP: 1000, icon: "Trophy" },
];

export const BADGES: Badge[] = [
  {
    id: "first-steps",
    name: "First Steps",
    description: "Complete your first lesson",
    icon: "Footprints",
    unlockCondition: "Complete 1 lesson",
  },
  {
    id: "curious-learner",
    name: "Curious Learner",
    description: "Complete 5 lessons",
    icon: "Lightbulb",
    unlockCondition: "Complete 5 lessons",
  },
  {
    id: "knowledge-seeker",
    name: "Knowledge Seeker",
    description: "Complete 10 lessons",
    icon: "Search",
    unlockCondition: "Complete 10 lessons",
  },
  {
    id: "quiz-taker",
    name: "Quiz Taker",
    description: "Pass your first quiz",
    icon: "ClipboardCheck",
    unlockCondition: "Pass 1 quiz (70%+)",
  },
  {
    id: "quiz-whiz",
    name: "Quiz Whiz",
    description: "Score 100% on any quiz",
    icon: "Star",
    unlockCondition: "Score 100% on any quiz",
  },
  {
    id: "module-master",
    name: "Module Master",
    description: "Complete all lessons in a module",
    icon: "Award",
    unlockCondition: "Complete all lessons in one module",
  },
  {
    id: "halfway-hero",
    name: "Halfway Hero",
    description: "Complete 3 modules",
    icon: "Milestone",
    unlockCondition: "Complete 3 modules",
  },
  {
    id: "ai-graduate",
    name: "AI Graduate",
    description: "Complete all modules and quizzes",
    icon: "GraduationCap",
    unlockCondition: "Complete all 6 modules and pass all quizzes",
  },
  {
    id: "perfectionist",
    name: "Perfectionist",
    description: "Score 100% on all quizzes",
    icon: "Crown",
    unlockCondition: "Score 100% on all 6 quizzes",
  },
  {
    id: "speed-learner",
    name: "Speed Learner",
    description: "Complete 3 lessons in a row",
    icon: "Zap",
    unlockCondition: "Complete 3 lessons",
  },
];

export const XP_PER_LESSON = 10;
export const XP_PER_QUIZ_PASS = 25;
export const QUIZ_PASS_THRESHOLD = 70;

export function calculateLevel(xp: number): number {
  let currentLevel = 1;
  for (const level of LEVELS) {
    if (xp >= level.minXP) {
      currentLevel = level.level;
    }
  }
  return currentLevel;
}

export function getLevelInfo(level: number): Level {
  return LEVELS.find((l) => l.level === level) || LEVELS[0];
}

export function getNextLevel(currentLevel: number): Level | null {
  const next = LEVELS.find((l) => l.level === currentLevel + 1);
  return next || null;
}

export function getXPToNextLevel(currentXP: number, currentLevel: number): { needed: number; progress: number } {
  const next = getNextLevel(currentLevel);
  if (!next) return { needed: 0, progress: 100 };
  const currentLevelInfo = getLevelInfo(currentLevel);
  const range = next.minXP - currentLevelInfo.minXP;
  const progress = ((currentXP - currentLevelInfo.minXP) / range) * 100;
  return { needed: next.minXP - currentXP, progress: Math.min(100, Math.max(0, progress)) };
}

export function checkNewBadges(
  progress: UserProgress,
  totalModules: number,
  moduleLessonCounts: Record<string, number>
): string[] {
  const newBadges: string[] = [];

  const check = (badgeId: string, condition: boolean) => {
    if (condition && !progress.earnedBadges.includes(badgeId)) {
      newBadges.push(badgeId);
    }
  };

  // First Steps
  check("first-steps", progress.completedLessons.length >= 1);

  // Curious Learner
  check("curious-learner", progress.completedLessons.length >= 5);

  // Knowledge Seeker
  check("knowledge-seeker", progress.completedLessons.length >= 10);

  // Speed Learner
  check("speed-learner", progress.completedLessons.length >= 3);

  // Quiz Taker
  const passedQuizzes = Object.values(progress.quizScores).filter(
    (s) => s.score >= QUIZ_PASS_THRESHOLD
  );
  check("quiz-taker", passedQuizzes.length >= 1);

  // Quiz Whiz
  const perfectQuizzes = Object.values(progress.quizScores).filter(
    (s) => s.score === 100
  );
  check("quiz-whiz", perfectQuizzes.length >= 1);

  // Module Master - check if any module has all lessons completed
  for (const [moduleId, count] of Object.entries(moduleLessonCounts)) {
    const completedInModule = progress.completedLessons.filter((id) =>
      id.startsWith(moduleId + "-")
    ).length;
    if (completedInModule >= count) {
      check("module-master", true);
      break;
    }
  }

  // Halfway Hero - 3 modules fully completed
  let fullyCompletedModules = 0;
  for (const [moduleId, count] of Object.entries(moduleLessonCounts)) {
    const completedInModule = progress.completedLessons.filter((id) =>
      id.startsWith(moduleId + "-")
    ).length;
    if (completedInModule >= count) fullyCompletedModules++;
  }
  check("halfway-hero", fullyCompletedModules >= 3);

  // AI Graduate
  check(
    "ai-graduate",
    fullyCompletedModules >= totalModules &&
      passedQuizzes.length >= totalModules
  );

  // Perfectionist
  check(
    "perfectionist",
    perfectQuizzes.length >= totalModules
  );

  return newBadges;
}
