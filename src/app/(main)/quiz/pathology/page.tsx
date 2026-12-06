"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, BookOpen } from "lucide-react";
import { pathologyMidtermQuestions } from "@/data/pathology-midterm";
import { useAppStore } from "@/store";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ResumeQuiz } from "@/components/ui/resume-quiz";

export default function PathologyQuizPage() {
  const router = useRouter();
  const startQuizSession = useAppStore((state) => state.startQuizSession);
  const startMidterm = () => {
    const ids = pathologyMidtermQuestions.map((question) => question.id);
    const saved = useAppStore.getState().currentQuizSession;
    if (!saved || saved.completed || saved.questionIds.length !== ids.length || !saved.questionIds.every((id) => ids.includes(id))) {
      startQuizSession(["病理学（1年生）"], 0, "category", ids);
    }
    router.push("/quiz/session");
  };

  return (
    <div className="min-h-screen">
      <header className="bg-white border-b border-neutral-100">
        <div className="flex items-center justify-between px-4 h-14">
          <Link href="/" aria-label="ホームへ戻る" className="p-2 text-neutral-500"><ChevronLeft className="h-6 w-6" /></Link>
          <h1 className="font-semibold text-neutral-900">病理学</h1>
          <BookOpen className="h-6 w-6 text-primary-500" />
        </div>
      </header>
      <main className="screen-padding py-6 space-y-4">
        <ResumeQuiz />
        <p className="text-sm text-neutral-500">問題集を選んで始めましょう。問題・選択肢はランダムに出題されます。</p>
        <Card className="p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-neutral-900">中間</h2>
            <span className="text-sm text-primary-600">{pathologyMidtermQuestions.length}問</span>
          </div>
          <p className="text-sm text-neutral-500">2024年度 病理学中間試験の全50問。正解は添付の解答用紙に準拠しています。</p>
          <Button fullWidth onClick={startMidterm}><BookOpen className="h-5 w-5 mr-2" />中間を始める</Button>
        </Card>
      </main>
    </div>
  );
}
