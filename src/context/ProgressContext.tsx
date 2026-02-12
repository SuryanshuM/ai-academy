"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { UserProgress, QuizScore } from "@/types";
import { getProgress, saveProgress, defaultProgress, resetProgress as resetStorage } from "@/lib/storage";
import {
  calculateLevel,
  checkNewBadges,
  XP_PER_LESSON,
  XP_PER_QUIZ_PASS,
  QUIZ_PASS_THRESHOLD,
} from "@/lib/gamification";
import { getModuleLessonCounts, modules } from "@/content/modules";

interface ProgressContextType {
  progress: UserProgress;
  completeLesson: (lessonId: string) => string[]; // returns new badge IDs
  submitQuiz: (quizScore: QuizScore) => string[]; // returns new badge IDs
  isLessonCompleted: (lessonId: string) => boolean;
  getModuleProgress: (moduleId: string) => { completed: number; total: number; percentage: number };
  resetProgress: () => void;
  leveledUp: boolean;
  setLeveledUp: (v: boolean) => void;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);
  const [loaded, setLoaded] = useState(false);
  const [leveledUp, setLeveledUp] = useState(false);

  useEffect(() => {
    setProgress(getProgress());
    setLoaded(true);
  }, []);

  const persist = useCallback((updated: UserProgress) => {
    setProgress(updated);
    saveProgress(updated);
  }, []);

  const completeLesson = useCallback(
    (lessonId: string): string[] => {
      if (progress.completedLessons.includes(lessonId)) return [];

      const oldLevel = progress.level;
      const updated = { ...progress };
      updated.completedLessons = [...updated.completedLessons, lessonId];
      updated.totalXP += XP_PER_LESSON;
      updated.level = calculateLevel(updated.totalXP);

      const newBadges = checkNewBadges(updated, modules.length, getModuleLessonCounts());
      updated.earnedBadges = [...updated.earnedBadges, ...newBadges];

      if (updated.level > oldLevel) {
        setLeveledUp(true);
      }

      persist(updated);
      return newBadges;
    },
    [progress, persist]
  );

  const submitQuiz = useCallback(
    (quizScore: QuizScore): string[] => {
      const oldLevel = progress.level;
      const updated = { ...progress };
      updated.quizScores = { ...updated.quizScores, [quizScore.moduleId]: quizScore };

      if (quizScore.score >= QUIZ_PASS_THRESHOLD) {
        const existingScore = progress.quizScores[quizScore.moduleId];
        if (!existingScore || existingScore.score < QUIZ_PASS_THRESHOLD) {
          updated.totalXP += XP_PER_QUIZ_PASS;
        }
      }

      updated.level = calculateLevel(updated.totalXP);

      const newBadges = checkNewBadges(updated, modules.length, getModuleLessonCounts());
      const trulyNew = newBadges.filter((b) => !updated.earnedBadges.includes(b));
      updated.earnedBadges = [...updated.earnedBadges, ...trulyNew];

      if (updated.level > oldLevel) {
        setLeveledUp(true);
      }

      persist(updated);
      return trulyNew;
    },
    [progress, persist]
  );

  const isLessonCompleted = useCallback(
    (lessonId: string) => progress.completedLessons.includes(lessonId),
    [progress]
  );

  const getModuleProgress = useCallback(
    (moduleId: string) => {
      const mod = modules.find((m) => m.id === moduleId);
      if (!mod) return { completed: 0, total: 0, percentage: 0 };
      const total = mod.lessons.length;
      const completed = mod.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
      return { completed, total, percentage: total > 0 ? Math.round((completed / total) * 100) : 0 };
    },
    [progress]
  );

  const handleReset = useCallback(() => {
    resetStorage();
    setProgress({ ...defaultProgress });
  }, []);

  if (!loaded) return null;

  return (
    <ProgressContext.Provider
      value={{
        progress,
        completeLesson,
        submitQuiz,
        isLessonCompleted,
        getModuleProgress,
        resetProgress: handleReset,
        leveledUp,
        setLeveledUp,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextType {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress must be used within a ProgressProvider");
  }
  return context;
}
