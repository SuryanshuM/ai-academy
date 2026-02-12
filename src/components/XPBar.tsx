"use client";

import { useProgress } from "@/context/ProgressContext";
import { getLevelInfo, getNextLevel, getXPToNextLevel, LEVELS } from "@/lib/gamification";
import { Progress } from "@/components/ui/progress";
import {
  Sprout,
  Compass,
  Wrench,
  BookOpen,
  Trophy,
} from "lucide-react";

const levelIcons: Record<string, React.ReactNode> = {
  Sprout: <Sprout className="h-5 w-5" />,
  Compass: <Compass className="h-5 w-5" />,
  Wrench: <Wrench className="h-5 w-5" />,
  BookOpen: <BookOpen className="h-5 w-5" />,
  Trophy: <Trophy className="h-5 w-5" />,
};

export default function XPBar() {
  const { progress } = useProgress();
  const levelInfo = getLevelInfo(progress.level);
  const nextLevel = getNextLevel(progress.level);
  const { needed, progress: pct } = getXPToNextLevel(progress.totalXP, progress.level);

  return (
    <div className="flex items-center gap-3 w-full">
      <div className="flex items-center gap-1.5 text-primary">
        {levelIcons[levelInfo.icon] || <Sprout className="h-5 w-5" />}
        <span className="font-semibold text-sm whitespace-nowrap">{levelInfo.name}</span>
      </div>
      <div className="flex-1 min-w-0">
        <Progress value={pct} className="h-2.5" />
      </div>
      <div className="text-xs text-muted-foreground whitespace-nowrap font-medium">
        {progress.totalXP} XP
        {nextLevel && <span className="hidden sm:inline"> · {needed} to {nextLevel.name}</span>}
      </div>
    </div>
  );
}
