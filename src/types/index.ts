export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  order: number;
  xpReward: number;
  content: string; // HTML content
}

export interface QuizQuestion {
  id: string;
  moduleId: string;
  question: string;
  options: string[];
  correctAnswer: number; // index into options
  explanation: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  order: number;
  color: string; // Tailwind color class
  lessons: Lesson[];
  quiz: QuizQuestion[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockCondition: string;
}

export interface QuizScore {
  moduleId: string;
  score: number; // percentage 0-100
  totalQuestions: number;
  correctAnswers: number;
  completedAt: string;
}

export interface UserProgress {
  completedLessons: string[]; // lesson IDs
  quizScores: Record<string, QuizScore>; // moduleId -> QuizScore
  totalXP: number;
  level: number;
  earnedBadges: string[]; // badge IDs
  lastActivity: string;
}

export interface Level {
  level: number;
  name: string;
  minXP: number;
  icon: string;
}
