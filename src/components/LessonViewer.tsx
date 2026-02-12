"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Module, Lesson } from "@/types";
import { useProgress } from "@/context/ProgressContext";
import { useBadgeToast, useLevelUpEffect } from "@/components/GamificationEffects";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  BookOpen,
  ArrowLeft,
  ClipboardList,
} from "lucide-react";

interface LessonViewerProps {
  module: Module;
  lesson: Lesson;
}

export default function LessonViewer({ module, lesson }: LessonViewerProps) {
  const router = useRouter();
  const { completeLesson, isLessonCompleted, getModuleProgress } = useProgress();
  const showBadge = useBadgeToast();
  useLevelUpEffect();

  const completed = isLessonCompleted(lesson.id);
  const lessonIndex = module.lessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = lessonIndex > 0 ? module.lessons[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < module.lessons.length - 1 ? module.lessons[lessonIndex + 1] : null;
  const isLastLesson = lessonIndex === module.lessons.length - 1;
  const { completed: modCompleted, total: modTotal, percentage } = getModuleProgress(module.id);

  const handleComplete = () => {
    const newBadges = completeLesson(lesson.id);
    newBadges.forEach(showBadge);

    // Auto-navigate after a short delay
    if (nextLesson) {
      setTimeout(() => router.push(`/learn/${module.id}/${nextLesson.id}`), 500);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-6">
        <Link href="/">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Dashboard
          </Button>
        </Link>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <BookOpen className="h-4 w-4" />
          <span>{module.title}</span>
          <span>·</span>
          <span>Lesson {lessonIndex + 1} of {module.lessons.length}</span>
        </div>
      </div>

      {/* Module progress */}
      <div className="mb-6 space-y-1">
        <Progress value={percentage} className="h-1.5" />
        <p className="text-xs text-muted-foreground text-right">{modCompleted}/{modTotal} lessons completed</p>
      </div>

      {/* Lesson navigation sidebar (horizontal on mobile) */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {module.lessons.map((l, i) => {
          const done = isLessonCompleted(l.id);
          const current = l.id === lesson.id;
          return (
            <Link key={l.id} href={`/learn/${module.id}/${l.id}`}>
              <Button
                variant={current ? "default" : done ? "secondary" : "outline"}
                size="sm"
                className={`shrink-0 gap-1.5 ${current ? "" : done ? "text-green-600 dark:text-green-400" : ""}`}
              >
                {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : <span className="text-xs font-mono">{i + 1}</span>}
                <span className="hidden sm:inline max-w-[120px] truncate">{l.title}</span>
              </Button>
            </Link>
          );
        })}
      </div>

      {/* Lesson content */}
      <Card>
        <CardContent className="pt-8 pb-8 px-6 sm:px-8">
          <div className="flex items-center gap-3 mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold">{lesson.title}</h1>
            {completed && (
              <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 shrink-0">
                <CheckCircle2 className="h-3 w-3 mr-1" /> Done
              </Badge>
            )}
          </div>
          <div
            className="lesson-content prose prose-neutral dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: lesson.content }}
          />
        </CardContent>
      </Card>

      {/* Bottom actions */}
      <div className="flex items-center justify-between mt-6 gap-4">
        {prevLesson ? (
          <Link href={`/learn/${module.id}/${prevLesson.id}`}>
            <Button variant="outline" size="sm" className="gap-2">
              <ChevronLeft className="h-4 w-4" /> Previous
            </Button>
          </Link>
        ) : (
          <div />
        )}

        <div className="flex gap-2">
          {!completed && (
            <Button onClick={handleComplete} className="gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Mark Complete (+{lesson.xpReward} XP)
            </Button>
          )}

          {isLastLesson && (
            <Link href={`/quiz/${module.id}`}>
              <Button variant={completed ? "default" : "outline"} className="gap-2">
                <ClipboardList className="h-4 w-4" /> Take Quiz
              </Button>
            </Link>
          )}

          {nextLesson && (
            <Link href={`/learn/${module.id}/${nextLesson.id}`}>
              <Button variant={completed ? "default" : "outline"} size="sm" className="gap-2">
                Next <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
