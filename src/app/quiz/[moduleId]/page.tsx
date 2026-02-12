"use client";

import { useParams } from "next/navigation";
import { modules } from "@/content/modules";
import QuizView from "@/components/QuizView";
import { notFound } from "next/navigation";

export default function QuizPage() {
  const params = useParams();
  const moduleId = params.moduleId as string;

  const mod = modules.find((m) => m.id === moduleId);
  if (!mod) return notFound();

  return <QuizView module={mod} />;
}
