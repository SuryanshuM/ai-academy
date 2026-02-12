"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { Module, QuizQuestion, QuizScore } from "@/types";
import { useProgress } from "@/context/ProgressContext";
import { useBadgeToast, useLevelUpEffect, fireCompletionConfetti } from "@/components/GamificationEffects";
import { QUIZ_PASS_THRESHOLD } from "@/lib/gamification";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Trophy,
  Home,
  BookOpen,
} from "lucide-react";

interface QuizViewProps {
  module: Module;
}

type QuizState = "intro" | "active" | "review" | "results";

export default function QuizView({ module }: QuizViewProps) {
  const { submitQuiz, progress } = useProgress();
  const showBadge = useBadgeToast();
  useLevelUpEffect();

  const [state, setState] = useState<QuizState>("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(module.quiz.length).fill(null));
  const [showFeedback, setShowFeedback] = useState(false);

  const question = module.quiz[currentQ];
  const selectedAnswer = answers[currentQ];
  const isCorrect = selectedAnswer === question?.correctAnswer;

  const handleSelect = (optionIndex: number) => {
    if (showFeedback) return;
    const newAnswers = [...answers];
    newAnswers[currentQ] = optionIndex;
    setAnswers(newAnswers);
    setShowFeedback(true);
  };

  const handleNext = () => {
    setShowFeedback(false);
    if (currentQ < module.quiz.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      // Calculate results
      const correctCount = answers.filter((a, i) => a === module.quiz[i].correctAnswer).length;
      const score = Math.round((correctCount / module.quiz.length) * 100);

      const quizScore: QuizScore = {
        moduleId: module.id,
        score,
        totalQuestions: module.quiz.length,
        correctAnswers: correctCount,
        completedAt: new Date().toISOString(),
      };

      const newBadges = submitQuiz(quizScore);
      newBadges.forEach(showBadge);

      if (score >= QUIZ_PASS_THRESHOLD) {
        setTimeout(() => fireCompletionConfetti(), 300);
      }

      setState("results");
    }
  };

  const handleRetry = () => {
    setAnswers(new Array(module.quiz.length).fill(null));
    setCurrentQ(0);
    setShowFeedback(false);
    setState("active");
  };

  const correctCount = answers.filter((a, i) => a === module.quiz[i].correctAnswer).length;
  const score = Math.round((correctCount / module.quiz.length) * 100);
  const passed = score >= QUIZ_PASS_THRESHOLD;
  const previousBest = progress.quizScores[module.id]?.score;

  if (state === "intro") {
    return (
      <div className="max-w-2xl mx-auto">
        <Link href="/">
          <Button variant="ghost" size="sm" className="gap-2 mb-6">
            <ArrowLeft className="h-4 w-4" /> Dashboard
          </Button>
        </Link>
        <Card>
          <CardHeader className="text-center">
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${module.color} text-white flex items-center justify-center mx-auto mb-4`}>
              <BookOpen className="h-8 w-8" />
            </div>
            <CardTitle className="text-2xl">{module.title} Quiz</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-muted-foreground">
              Test your knowledge with {module.quiz.length} questions. You need {QUIZ_PASS_THRESHOLD}% to pass.
            </p>
            {previousBest !== undefined && (
              <p className="text-sm text-muted-foreground">
                Your best score: <span className="font-semibold text-foreground">{previousBest}%</span>
              </p>
            )}
            <div className="flex gap-3 justify-center pt-2">
              <Button onClick={() => setState("active")} className="gap-2">
                Start Quiz <ArrowRight className="h-4 w-4" />
              </Button>
              <Link href={`/learn/${module.id}/${module.lessons[0].id}`}>
                <Button variant="outline">Review Lessons</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (state === "results") {
    return (
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader className="text-center">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
              passed ? "bg-green-100 dark:bg-green-900" : "bg-red-100 dark:bg-red-900"
            }`}>
              {passed ? (
                <Trophy className="h-10 w-10 text-green-600 dark:text-green-400" />
              ) : (
                <XCircle className="h-10 w-10 text-red-600 dark:text-red-400" />
              )}
            </div>
            <CardTitle className="text-2xl">
              {passed ? "🎉 Quiz Passed!" : "Keep Learning!"}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div>
              <p className="text-5xl font-bold text-primary">{score}%</p>
              <p className="text-muted-foreground mt-1">
                {correctCount} out of {module.quiz.length} correct
              </p>
            </div>

            {passed ? (
              <p className="text-green-600 dark:text-green-400 font-medium">
                +25 XP earned! Great job understanding {module.title}!
              </p>
            ) : (
              <p className="text-muted-foreground">
                You need {QUIZ_PASS_THRESHOLD}% to pass. Review the lessons and try again!
              </p>
            )}

            {/* Question Review */}
            <div className="text-left space-y-3 mt-6">
              <h3 className="font-semibold text-lg">Review Answers</h3>
              {module.quiz.map((q, i) => {
                const userAnswer = answers[i];
                const correct = userAnswer === q.correctAnswer;
                return (
                  <div
                    key={q.id}
                    className={`p-4 rounded-lg border ${
                      correct
                        ? "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950"
                        : "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {correct ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className="font-medium text-sm">{q.question}</p>
                        {!correct && (
                          <p className="text-xs text-muted-foreground mt-1">
                            Your answer: {q.options[userAnswer!]} · Correct: {q.options[q.correctAnswer]}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground mt-1">{q.explanation}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3 justify-center pt-4">
              <Button onClick={handleRetry} variant="outline" className="gap-2">
                <RotateCcw className="h-4 w-4" /> Try Again
              </Button>
              <Link href="/">
                <Button className="gap-2">
                  <Home className="h-4 w-4" /> Dashboard
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Active quiz
  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress bar */}
      <div className="mb-6 space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Question {currentQ + 1} of {module.quiz.length}</span>
          <span>{module.title} Quiz</span>
        </div>
        <Progress value={((currentQ + 1) / module.quiz.length) * 100} className="h-2" />
      </div>

      <Card>
        <CardContent className="pt-8 pb-6 px-6 sm:px-8">
          <h2 className="text-xl font-semibold mb-6">{question.question}</h2>

          <div className="space-y-3">
            {question.options.map((option, i) => {
              let variant: "outline" | "default" | "secondary" | "destructive" = "outline";
              let icon = null;
              let extraClass = "";

              if (showFeedback) {
                if (i === question.correctAnswer) {
                  extraClass = "border-green-500 bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300";
                  icon = <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" />;
                } else if (i === selectedAnswer && !isCorrect) {
                  extraClass = "border-red-500 bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300";
                  icon = <XCircle className="h-5 w-5 text-red-600 shrink-0" />;
                }
              } else if (i === selectedAnswer) {
                extraClass = "border-primary bg-primary/5";
              }

              return (
                <button
                  key={i}
                  onClick={() => handleSelect(i)}
                  disabled={showFeedback}
                  className={`w-full flex items-center gap-3 p-4 rounded-lg border text-left text-sm transition-all hover:bg-accent/50 disabled:cursor-default ${extraClass}`}
                >
                  <span className="w-8 h-8 rounded-full border flex items-center justify-center text-xs font-semibold shrink-0">
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="flex-1">{option}</span>
                  {icon}
                </button>
              );
            })}
          </div>

          {/* Feedback */}
          {showFeedback && (
            <div className={`mt-6 p-4 rounded-lg ${
              isCorrect
                ? "bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800"
                : "bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800"
            }`}>
              <p className="font-medium text-sm mb-1">
                {isCorrect ? "✅ Correct!" : "❌ Not quite."}
              </p>
              <p className="text-sm text-muted-foreground">{question.explanation}</p>
            </div>
          )}

          {/* Next button */}
          {showFeedback && (
            <div className="mt-6 flex justify-end">
              <Button onClick={handleNext} className="gap-2">
                {currentQ < module.quiz.length - 1 ? (
                  <>Next <ArrowRight className="h-4 w-4" /></>
                ) : (
                  "See Results"
                )}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
