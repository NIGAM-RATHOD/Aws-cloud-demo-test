"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Clock, Flag, X } from "lucide-react";
import clsx from "clsx";
import { Badge, Button, Divider } from "./ui";
import QuestionCard from "./QuestionCard";
import { ExamSession, Question } from "@/lib/types";
import { getQuestionsByIds } from "@/lib/examBank";
import { isBookmarked, toggleBookmark } from "@/lib/storage";

function formatTime(totalSeconds: number) {
  const s = Math.max(0, totalSeconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`
    : `${m}:${String(sec).padStart(2, "0")}`;
}

export default function ExamRunner({
  session,
  onUpdateSession,
  onSubmit,
  onExit,
  instantFeedback,
}: {
  session: ExamSession;
  onUpdateSession: (session: ExamSession) => void;
  onSubmit: () => void;
  onExit: () => void;
  instantFeedback: boolean;
}) {
  const questions = useMemo(() => getQuestionsByIds(session.questionIds), [session.questionIds]);
  const currentQuestion: Question = questions[session.currentIndex];

  const [remaining, setRemaining] = useState(() => {
    const elapsedAtLoad = Math.round((Date.now() - session.startedAt) / 1000);
    return session.timeLimitSeconds - elapsedAtLoad;
  });
  const [showReview, setShowReview] = useState(false);
  const [checkedAnswer, setCheckedAnswer] = useState(false);
  const [exitConfirm, setExitConfirm] = useState(false);
  const [submitConfirm, setSubmitConfirm] = useState(false);

  useEffect(() => {
    if (session.submitted) return;
    const t = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(t);
          onSubmit();
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // Reset the "checked" state when navigating to a different question.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCheckedAnswer(false);
  }, [session.currentIndex]);

  const updateAnswer = useCallback(
    (selected: string[]) => {
      const ans = session.answers[currentQuestion.id];
      const updated: ExamSession = {
        ...session,
        answers: {
          ...session.answers,
          [currentQuestion.id]: { ...ans, selected, visited: true },
        },
      };
      onUpdateSession(updated);
    },
    [session, currentQuestion, onUpdateSession]
  );

  const toggleFlag = useCallback(() => {
    const ans = session.answers[currentQuestion.id];
    const updated: ExamSession = {
      ...session,
      answers: {
        ...session.answers,
        [currentQuestion.id]: { ...ans, flagged: !ans.flagged },
      },
    };
    onUpdateSession(updated);
  }, [session, currentQuestion, onUpdateSession]);

  function goTo(index: number) {
    if (index < 0 || index >= questions.length) return;
    const ans = session.answers[currentQuestion.id];
    onUpdateSession({
      ...session,
      currentIndex: index,
      answers: { ...session.answers, [currentQuestion.id]: { ...ans, visited: true } },
    });
    setShowReview(false);
  }

  const answeredCount = Object.values(session.answers).filter((a) => a.selected.length > 0).length;
  const flaggedCount = Object.values(session.answers).filter((a) => a.flagged).length;

  const lowTime = remaining <= 300;

  if (!currentQuestion) return null;

  return (
    <div className="mx-auto max-w-4xl px-4 md:px-6 py-6">
      {/* HUD header */}
      <div className="panel-flat flex items-center justify-between px-4 py-3 mb-6 sticky top-3 z-10 backdrop-blur">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setExitConfirm(true)}
            className="focus-ring p-1.5 rounded-lg text-text-tertiary hover:text-text-primary hover:bg-white/5 cursor-pointer"
            aria-label="Exit"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="text-sm font-medium hidden sm:block">{session.config.title}</div>
        </div>

        <div
          className={clsx(
            "flex items-center gap-2 font-mono text-lg font-semibold px-3 py-1 rounded-lg",
            lowTime ? "text-rose bg-rose/10 animate-pulse" : "text-amber"
          )}
        >
          <Clock className="w-4 h-4" /> {formatTime(remaining)}
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-text-secondary">
          <span>{answeredCount}/{questions.length} answered</span>
          {flaggedCount > 0 && (
            <Badge tone="rose">
              <Flag className="w-3 h-3" /> {flaggedCount}
            </Badge>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-6">
        <div>
          <QuestionCard
            question={currentQuestion}
            index={session.currentIndex}
            total={questions.length}
            selected={session.answers[currentQuestion.id]?.selected || []}
            onSelect={updateAnswer}
            flagged={session.answers[currentQuestion.id]?.flagged || false}
            onToggleFlag={toggleFlag}
            bookmarked={isBookmarked(currentQuestion.id)}
            onToggleBookmark={() => toggleBookmark(currentQuestion.id)}
            showFeedback={instantFeedback && checkedAnswer}
            onSubmitAnswer={instantFeedback ? () => setCheckedAnswer(true) : undefined}
          />

          <div className="flex items-center justify-between mt-5 gap-3">
            <Button variant="secondary" onClick={() => goTo(session.currentIndex - 1)} disabled={session.currentIndex === 0}>
              ← Previous
            </Button>
            <Button variant="ghost" onClick={() => setShowReview(true)}>
              Question grid
            </Button>
            {session.currentIndex === questions.length - 1 ? (
              <Button onClick={() => setSubmitConfirm(true)}>Submit exam</Button>
            ) : (
              <Button onClick={() => goTo(session.currentIndex + 1)}>Next →</Button>
            )}
          </div>
        </div>

        {/* Side nav grid (desktop) */}
        <div className="hidden lg:block">
          <div className="panel p-4 sticky top-24">
            <div className="text-xs font-mono uppercase tracking-wider text-text-tertiary mb-3">
              Navigator
            </div>
            <div className="grid grid-cols-5 gap-1.5 max-h-[420px] overflow-y-auto pr-1">
              {questions.map((q, i) => {
                const ans = session.answers[q.id];
                return (
                  <button
                    key={q.id}
                    onClick={() => goTo(i)}
                    className={clsx(
                      "focus-ring aspect-square rounded-md text-[11px] font-mono flex items-center justify-center border cursor-pointer relative",
                      i === session.currentIndex
                        ? "border-amber text-amber bg-amber/10"
                        : ans.selected.length > 0
                        ? "border-emerald/40 bg-emerald/10 text-emerald"
                        : "border-hairline-soft text-text-tertiary hover:border-hairline"
                    )}
                  >
                    {i + 1}
                    {ans.flagged && (
                      <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-rose" />
                    )}
                  </button>
                );
              })}
            </div>
            <Divider className="my-3" />
            <div className="text-xs text-text-secondary space-y-1 font-mono">
              <div className="flex justify-between"><span>Answered</span><span>{answeredCount}</span></div>
              <div className="flex justify-between"><span>Flagged</span><span>{flaggedCount}</span></div>
              <div className="flex justify-between"><span>Remaining</span><span>{questions.length - answeredCount}</span></div>
            </div>
            <Button className="w-full mt-4" onClick={() => setSubmitConfirm(true)}>
              Submit exam
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile review modal */}
      {showReview && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-30 bg-black/70 backdrop-blur-sm flex items-end lg:hidden"
          onClick={() => setShowReview(false)}
        >
          <div
            className="panel w-full max-h-[70vh] overflow-y-auto p-5 rounded-b-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-sm font-medium mb-3">Jump to question</div>
            <div className="grid grid-cols-6 gap-2 mb-4">
              {questions.map((q, i) => {
                const ans = session.answers[q.id];
                return (
                  <button
                    key={q.id}
                    onClick={() => goTo(i)}
                    className={clsx(
                      "aspect-square rounded-md text-xs font-mono flex items-center justify-center border relative",
                      i === session.currentIndex
                        ? "border-amber text-amber bg-amber/10"
                        : ans.selected.length > 0
                        ? "border-emerald/40 bg-emerald/10 text-emerald"
                        : "border-hairline-soft text-text-tertiary"
                    )}
                  >
                    {i + 1}
                    {ans.flagged && <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-rose" />}
                  </button>
                );
              })}
            </div>
            <Button className="w-full" onClick={() => setSubmitConfirm(true)}>
              Submit exam
            </Button>
          </div>
        </motion.div>
      )}

      {exitConfirm && (
        <ConfirmDialog
          icon={<AlertTriangle className="w-5 h-5 text-rose" />}
          title="Exit this session?"
          description="Your progress in this attempt will not be saved to history."
          confirmLabel="Exit"
          onConfirm={onExit}
          onCancel={() => setExitConfirm(false)}
        />
      )}

      {submitConfirm && (
        <ConfirmDialog
          icon={<Flag className="w-5 h-5 text-amber" />}
          title={`Submit with ${questions.length - answeredCount} unanswered?`}
          description={
            questions.length - answeredCount > 0
              ? "Unanswered questions will be marked incorrect. You can still go back and finish them."
              : "You've answered every question. Ready to see your results?"
          }
          confirmLabel="Submit now"
          onConfirm={onSubmit}
          onCancel={() => setSubmitConfirm(false)}
        />
      )}
    </div>
  );
}

function ConfirmDialog({
  icon,
  title,
  description,
  confirmLabel,
  onConfirm,
  onCancel,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="panel p-6 max-w-sm w-full"
      >
        <div className="flex items-center gap-2 mb-2">{icon}<div className="font-display text-lg font-semibold">{title}</div></div>
        <p className="text-sm text-text-secondary mb-5">{description}</p>
        <div className="flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={onCancel}>Cancel</Button>
          <Button className="flex-1" onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
