"use client";

import { useParams } from "next/navigation";
import { modules } from "@/content/modules";
import LessonViewer from "@/components/LessonViewer";
import { notFound } from "next/navigation";

export default function LessonPage() {
  const params = useParams();
  const moduleId = params.moduleId as string;
  const lessonId = params.lessonId as string;

  const mod = modules.find((m) => m.id === moduleId);
  if (!mod) return notFound();

  const lesson = mod.lessons.find((l) => l.id === lessonId);
  if (!lesson) return notFound();

  return <LessonViewer module={mod} lesson={lesson} />;
}
