"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Module } from "@/types";
import { useProgress } from "@/context/ProgressContext";
import {
  Brain,
  MessageSquare,
  Pencil,
  Scale,
  Home,
  Rocket,
  CheckCircle2,
  ArrowRight,
  Lock,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Brain: <Brain className="h-6 w-6" />,
  MessageSquare: <MessageSquare className="h-6 w-6" />,
  Pencil: <Pencil className="h-6 w-6" />,
  Scale: <Scale className="h-6 w-6" />,
  Home: <Home className="h-6 w-6" />,
  Rocket: <Rocket className="h-6 w-6" />,
};

export default function ModuleCard({ module }: { module: Module }) {
  const { getModuleProgress, progress } = useProgress();
  const { completed, total, percentage } = getModuleProgress(module.id);
  const isComplete = percentage === 100;
  const quizPassed = progress.quizScores[module.id]?.score >= 70;
  const nextLessonIndex = module.lessons.findIndex(
    (l) => !progress.completedLessons.includes(l.id)
  );
  const nextLesson = nextLessonIndex >= 0 ? module.lessons[nextLessonIndex] : module.lessons[0];

  return (
    <Card className={`relative overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 ${isComplete ? "ring-2 ring-green-500/30" : ""}`}>
      {/* Gradient bar at top */}
      <div className={`h-1.5 bg-gradient-to-r ${module.color}`} />

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg bg-gradient-to-br ${module.color} text-white`}>
              {iconMap[module.icon] || <Brain className="h-6 w-6" />}
            </div>
            <div>
              <CardTitle className="text-lg">{module.title}</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">Module {module.order}</p>
            </div>
          </div>
          {isComplete && quizPassed && (
            <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
              <CheckCircle2 className="h-3 w-3 mr-1" /> Complete
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">{module.description}</p>

        {/* Progress */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{completed}/{total} lessons</span>
            <span>{percentage}%</span>
          </div>
          <Progress value={percentage} className="h-2" />
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link href={`/learn/${module.id}/${nextLesson.id}`} className="flex-1">
            <Button className="w-full gap-2" size="sm" variant={isComplete ? "outline" : "default"}>
              {isComplete ? "Review" : completed > 0 ? "Continue" : "Start"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
          {isComplete && (
            <Link href={`/quiz/${module.id}`}>
              <Button size="sm" variant={quizPassed ? "outline" : "default"}>
                {quizPassed ? "Retake Quiz" : "Take Quiz"}
              </Button>
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
