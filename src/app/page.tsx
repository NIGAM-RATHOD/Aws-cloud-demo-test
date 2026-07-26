"use client";

import { useEffect, useState, useCallback } from "react";
import Dashboard from "@/components/Dashboard";
import ExamSetup from "@/components/ExamSetup";
import ExamRunner from "@/components/ExamRunner";
import ResultsView from "@/components/ResultsView";
import AnalyticsView from "@/components/AnalyticsView";
import BookmarksView from "@/components/BookmarksView";
import {
  ExamConfig,
  ExamMode,
  ExamResult,
  ExamSession,
  UserProgressState,
} from "@/lib/types";
import {
  buildCustomModeQuestions,
  buildExamPaper,
  buildTopicModeQuestions,
  getQuestionsByIds,
} from "@/lib/examBank";
import { createSession, gradeSession } from "@/lib/examEngine";
import {
  addExamResult,
  clearActiveSession,
  loadActiveSession,
  loadProgress,
  saveActiveSession,
  updateQuestionStats,
} from "@/lib/storage";

type View = "home" | "setup" | "exam" | "results" | "analytics" | "bookmarks";

export default function Home() {
  const [view, setView] = useState<View>("home");
  const [setupMode, setSetupMode] = useState<ExamMode>("full");
  const [session, setSession] = useState<ExamSession | null>(null);
  const [lastResult, setLastResult] = useState<ExamResult | null>(null);
  const [progress, setProgress] = useState<UserProgressState>({
    history: [],
    bookmarks: [],
    questionStats: {},
  });
  const [instantFeedback, setInstantFeedback] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // One-time hydration from localStorage after mount (client-only data source)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProgress(loadProgress());
    const active = loadActiveSession();
    if (active && !active.submitted) {
      setSession(active);
      setView("exam");
    }
    setHydrated(true);
  }, []);

  const refreshProgress = useCallback(() => setProgress(loadProgress()), []);

  function handleSelectMode(mode: ExamMode) {
    setSetupMode(mode);
    setView("setup");
  }

  function handleStart(config: ExamConfig) {
    let questionIds: string[] = [];
    let scoredIds = new Set<string>();

    if (config.mode === "full" && config.paperNumber) {
      const paper = buildExamPaper(config.paperNumber);
      const ids = config.includeUnscored
        ? [...paper.scoredIds, ...paper.extraIds]
        : paper.scoredIds;
      questionIds = ids;
      scoredIds = new Set(paper.scoredIds);
    } else if (config.mode === "topic") {
      const qs = buildTopicModeQuestions(
        config.domains || [],
        config.topics || [],
        config.questionCount || 20
      );
      questionIds = qs.map((q) => q.id);
      scoredIds = new Set(questionIds);
    } else if (config.mode === "custom") {
      const qs = buildCustomModeQuestions(
        config.difficulties || [],
        config.types || [],
        config.questionCount || 20
      );
      questionIds = qs.map((q) => q.id);
      scoredIds = new Set(questionIds);
    }

    if (questionIds.length === 0) return;

    const questions = getQuestionsByIds(questionIds);
    const newSession = createSession(config, questions, scoredIds);
    setSession(newSession);
    setInstantFeedback(config.mode !== "full" && !!config.instantFeedback);
    saveActiveSession(newSession);
    setView("exam");
  }

  function handleUpdateSession(updated: ExamSession) {
    setSession(updated);
    saveActiveSession(updated);
  }

  function handleSubmit() {
    if (!session) return;
    const finished: ExamSession = { ...session, submitted: true, submittedAt: Date.now() };
    const result = gradeSession(finished);

    const questions = getQuestionsByIds(finished.questionIds);
    updateQuestionStats(
      questions
        .filter((q) => finished.answers[q.id]?.scored)
        .map((q) => ({
          questionId: q.id,
          correct: !result.missedQuestionIds.includes(q.id),
        }))
    );

    addExamResult(result);
    clearActiveSession();
    setLastResult(result);
    setSession(finished);
    refreshProgress();
    setView("results");
  }

  function handleExitExam() {
    clearActiveSession();
    setSession(null);
    setView("home");
  }

  function handleRetry() {
    setLastResult(null);
    setSession(null);
    setView("home");
  }

  if (!hydrated) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="font-mono text-sm text-text-tertiary animate-pulse">
          Booting console…
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 tick">
      {view === "home" && (
        <Dashboard
          progress={progress}
          onSelectMode={handleSelectMode}
          onViewAnalytics={() => setView("analytics")}
          onViewBookmarks={() => setView("bookmarks")}
        />
      )}

      {view === "setup" && (
        <ExamSetup mode={setupMode} onBack={() => setView("home")} onStart={handleStart} />
      )}

      {view === "exam" && session && (
        <ExamRunner
          session={session}
          onUpdateSession={handleUpdateSession}
          onSubmit={handleSubmit}
          onExit={handleExitExam}
          instantFeedback={instantFeedback}
        />
      )}

      {view === "results" && lastResult && session && (
        <ResultsView
          result={lastResult}
          session={session}
          onRetry={handleRetry}
          onHome={() => setView("home")}
        />
      )}

      {view === "analytics" && (
        <AnalyticsView progress={progress} onBack={() => setView("home")} />
      )}

      {view === "bookmarks" && (
        <BookmarksView
          bookmarks={progress.bookmarks}
          onBack={() => setView("home")}
          onChanged={refreshProgress}
        />
      )}
    </div>
  );
}
