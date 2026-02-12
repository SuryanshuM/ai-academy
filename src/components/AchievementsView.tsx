"use client";

import { useProgress } from "@/context/ProgressContext";
import { modules } from "@/content/modules";
import { BADGES, getLevelInfo, getNextLevel, getXPToNextLevel, LEVELS } from "@/lib/gamification";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  Trophy,
  Star,
  Award,
  GraduationCap,
  Crown,
  Zap,
  Footprints,
  Lightbulb,
  Search,
  ClipboardCheck,
  Milestone,
  Lock,
  CheckCircle2,
  Sprout,
  Compass,
  Wrench,
  BookOpen,
  RotateCcw,
} from "lucide-react";
import { useLevelUpEffect } from "./GamificationEffects";

const badgeIcons: Record<string, React.ReactNode> = {
  Footprints: <Footprints className="h-8 w-8" />,
  Lightbulb: <Lightbulb className="h-8 w-8" />,
  Search: <Search className="h-8 w-8" />,
  ClipboardCheck: <ClipboardCheck className="h-8 w-8" />,
  Star: <Star className="h-8 w-8" />,
  Award: <Award className="h-8 w-8" />,
  Milestone: <Milestone className="h-8 w-8" />,
  GraduationCap: <GraduationCap className="h-8 w-8" />,
  Crown: <Crown className="h-8 w-8" />,
  Zap: <Zap className="h-8 w-8" />,
};

const levelIcons: Record<string, React.ReactNode> = {
  Sprout: <Sprout className="h-6 w-6" />,
  Compass: <Compass className="h-6 w-6" />,
  Wrench: <Wrench className="h-6 w-6" />,
  BookOpen: <BookOpen className="h-6 w-6" />,
  Trophy: <Trophy className="h-6 w-6" />,
};

export default function AchievementsView() {
  const { progress, resetProgress } = useProgress();
  useLevelUpEffect();

  const levelInfo = getLevelInfo(progress.level);
  const nextLevel = getNextLevel(progress.level);
  const { needed, progress: xpProgress } = getXPToNextLevel(progress.totalXP, progress.level);
  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const totalQuizzes = modules.length;
  const passedQuizzes = Object.values(progress.quizScores).filter((s) => s.score >= 70).length;

  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-primary">{progress.totalXP}</p>
            <p className="text-sm text-muted-foreground">Total XP</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-primary">{progress.completedLessons.length}</p>
            <p className="text-sm text-muted-foreground">of {totalLessons} Lessons</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-primary">{passedQuizzes}</p>
            <p className="text-sm text-muted-foreground">of {totalQuizzes} Quizzes Passed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-3xl font-bold text-primary">{progress.earnedBadges.length}</p>
            <p className="text-sm text-muted-foreground">of {BADGES.length} Badges</p>
          </CardContent>
        </Card>
      </div>

      {/* Level Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {levelIcons[levelInfo.icon]} Level {progress.level}: {levelInfo.name}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {nextLevel ? (
            <>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>{progress.totalXP} XP</span>
                <span>{nextLevel.minXP} XP needed for {nextLevel.name}</span>
              </div>
              <Progress value={xpProgress} className="h-3" />
              <p className="text-sm text-muted-foreground">{needed} XP to next level</p>
            </>
          ) : (
            <p className="text-sm text-green-600 dark:text-green-400 font-medium">
              🎉 Maximum level reached! You're an AI Champion!
            </p>
          )}

          {/* All levels */}
          <div className="flex items-center gap-2 mt-4 flex-wrap">
            {LEVELS.map((l) => (
              <div
                key={l.level}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  progress.level >= l.level
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {levelIcons[l.icon]}
                {l.name}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Badges */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5" /> Badges
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {BADGES.map((badge) => {
              const earned = progress.earnedBadges.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`flex flex-col items-center text-center p-4 rounded-xl border transition-all ${
                    earned
                      ? "bg-primary/5 border-primary/20 shadow-sm"
                      : "bg-muted/30 border-transparent opacity-50"
                  }`}
                >
                  <div className={`mb-2 ${earned ? "text-primary" : "text-muted-foreground"}`}>
                    {earned ? (
                      badgeIcons[badge.icon] || <Star className="h-8 w-8" />
                    ) : (
                      <Lock className="h-8 w-8" />
                    )}
                  </div>
                  <p className="text-sm font-medium">{badge.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {earned ? badge.description : badge.unlockCondition}
                  </p>
                  {earned && (
                    <Badge variant="secondary" className="mt-2 text-[10px]">
                      <CheckCircle2 className="h-3 w-3 mr-1" /> Earned
                    </Badge>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Reset */}
      <div className="flex justify-center pt-4">
        <Button
          variant="outline"
          size="sm"
          className="text-destructive"
          onClick={() => {
            if (confirm("Are you sure you want to reset all progress? This cannot be undone.")) {
              resetProgress();
            }
          }}
        >
          <RotateCcw className="h-4 w-4 mr-2" /> Reset All Progress
        </Button>
      </div>
    </div>
  );
}
