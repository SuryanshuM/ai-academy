"use client";

import { modules } from "@/content/modules";
import { useProgress } from "@/context/ProgressContext";
import { getLevelInfo, getNextLevel, getXPToNextLevel } from "@/lib/gamification";
import { useLevelUpEffect } from "@/components/GamificationEffects";
import ModuleCard from "@/components/ModuleCard";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  BookOpen,
  Trophy,
  Flame,
  ArrowRight,
  GraduationCap,
  Sparkles,
} from "lucide-react";

export default function Home() {
  const { progress, getModuleProgress } = useProgress();
  useLevelUpEffect();

  const levelInfo = getLevelInfo(progress.level);
  const nextLevel = getNextLevel(progress.level);
  const { needed, progress: xpPct } = getXPToNextLevel(progress.totalXP, progress.level);

  const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedLessons = progress.completedLessons.length;
  const overallProgress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  // Find next lesson
  let nextModuleToStudy: typeof modules[0] | null = null;
  let nextLessonToStudy: typeof modules[0]["lessons"][0] | null = null;
  for (const mod of modules) {
    const next = mod.lessons.find((l) => !progress.completedLessons.includes(l.id));
    if (next) {
      nextModuleToStudy = mod;
      nextLessonToStudy = next;
      break;
    }
  }

  return (
    <div className="space-y-8">
      {/* Hero section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white p-8 sm:p-10">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-5 w-5" />
            <span className="text-sm font-medium opacity-90">Welcome to</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">AI Academy</h1>
          <p className="text-lg opacity-90 max-w-xl mb-6">
            Learn the fundamentals of Artificial Intelligence through interactive lessons, quizzes, and hands-on exercises. No coding required.
          </p>

          {nextLessonToStudy && nextModuleToStudy ? (
            <Link href={`/learn/${nextModuleToStudy.id}/${nextLessonToStudy.id}`}>
              <Button size="lg" variant="secondary" className="gap-2 font-semibold">
                {completedLessons > 0 ? "Continue Learning" : "Start Learning"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          ) : (
            <div className="flex items-center gap-2 text-lg font-semibold">
              <GraduationCap className="h-6 w-6" />
              Course Complete! 🎉
            </div>
          )}
        </div>

        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/3 -translate-x-1/4" />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="flex items-center gap-3 pt-6">
            <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900">
              <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{completedLessons}/{totalLessons}</p>
              <p className="text-xs text-muted-foreground">Lessons</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-6">
            <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900">
              <Flame className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{progress.totalXP}</p>
              <p className="text-xs text-muted-foreground">Total XP</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-6">
            <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900">
              <Trophy className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{progress.earnedBadges.length}</p>
              <p className="text-xs text-muted-foreground">Badges</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-6">
            <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900">
              <GraduationCap className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">Lv.{progress.level}</p>
              <p className="text-xs text-muted-foreground">{levelInfo.name}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Overall progress */}
      <Card>
        <CardContent className="pt-6 space-y-2">
          <div className="flex justify-between items-center">
            <p className="font-semibold">Overall Progress</p>
            <p className="text-sm text-muted-foreground">{overallProgress}%</p>
          </div>
          <Progress value={overallProgress} className="h-3" />
        </CardContent>
      </Card>

      {/* Modules grid */}
      <div>
        <h2 className="text-xl font-bold mb-4">Learning Modules</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((mod) => (
            <ModuleCard key={mod.id} module={mod} />
          ))}
        </div>
      </div>
    </div>
  );
}
