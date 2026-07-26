"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bookmark, BookmarkCheck, Flag, Lightbulb, CheckCircle2, XCircle, ExternalLink } from "lucide-react";
import { Badge } from "./ui";
import { Question } from "@/lib/types";
import clsx from "clsx";

const DOMAIN_TONE: Record<string, "cyan" | "rose" | "amber" | "violet"> = {
  "Cloud Concepts": "cyan",
  "Security and Compliance": "rose",
  Technology: "amber",
  "Billing and Pricing": "violet",
};

export default function QuestionCard({
  question,
  index,
  total,
  selected,
  onSelect,
  flagged,
  onToggleFlag,
  bookmarked,
  onToggleBookmark,
  showFeedback,
  onSubmitAnswer,
  reviewMode = false,
}: {
  question: Question;
  index: number;
  total: number;
  selected: string[];
  onSelect: (ids: string[]) => void;
  flagged: boolean;
  onToggleFlag: () => void;
  bookmarked: boolean;
  onToggleBookmark: () => void;
  showFeedback: boolean;
  onSubmitAnswer?: () => void;
  reviewMode?: boolean;
}) {
  const [hintOpen, setHintOpen] = useState(false);
  const isMulti = question.correctAnswers.length > 1;
  const isCorrect =
    showFeedback &&
    selected.length === question.correctAnswers.length &&
    [...selected].sort().every((v, i) => v === [...question.correctAnswers].sort()[i]);

  function toggleOption(optId: string) {
    if (showFeedback && !reviewMode) return;
    if (isMulti) {
      if (selected.includes(optId)) {
        onSelect(selected.filter((id) => id !== optId));
      } else {
        onSelect([...selected, optId]);
      }
    } else {
      onSelect([optId]);
    }
  }

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
      className="panel p-6 md:p-8"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-text-tertiary">
            Q{index + 1} / {total}
          </span>
          <Badge tone={DOMAIN_TONE[question.domain] ?? "neutral"}>{question.domain}</Badge>
          <Badge tone="neutral">{question.topic}</Badge>
          <Badge
            tone={
              question.difficulty === "Hard"
                ? "rose"
                : question.difficulty === "Medium"
                ? "amber"
                : "emerald"
            }
          >
            {question.difficulty}
          </Badge>
          {question.type === "scenario" && <Badge tone="violet">Scenario</Badge>}
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={onToggleBookmark}
            className="focus-ring p-2 rounded-lg text-text-tertiary hover:text-amber hover:bg-white/5 cursor-pointer"
            aria-label="Bookmark question"
            title="Bookmark for later review"
          >
            {bookmarked ? <BookmarkCheck className="w-4 h-4 text-amber" /> : <Bookmark className="w-4 h-4" />}
          </button>
          {!reviewMode && (
            <button
              onClick={onToggleFlag}
              className={clsx(
                "focus-ring p-2 rounded-lg cursor-pointer",
                flagged ? "text-rose bg-rose/10" : "text-text-tertiary hover:text-rose hover:bg-white/5"
              )}
              aria-label="Flag for review"
              title="Flag for review"
            >
              <Flag className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <p className="font-display text-lg md:text-xl leading-snug mb-2">{question.question}</p>
      {isMulti && (
        <p className="text-xs text-text-tertiary font-mono mb-5">
          Select {question.correctAnswers.length} options
        </p>
      )}
      {!isMulti && <div className="mb-5" />}

      <div className="flex flex-col gap-2.5">
        {question.options.map((opt) => {
          const isSelected = selected.includes(opt.id);
          const isRightAnswer = question.correctAnswers.includes(opt.id);
          let stateClasses =
            "border-hairline-soft bg-white/[0.02] hover:bg-white/[0.05] hover:border-hairline";
          if (isSelected && !showFeedback) {
            stateClasses = "border-amber/50 bg-amber/10";
          }
          if (showFeedback) {
            if (isRightAnswer) {
              stateClasses = "border-emerald/50 bg-emerald/10";
            } else if (isSelected && !isRightAnswer) {
              stateClasses = "border-rose/50 bg-rose/10";
            } else {
              stateClasses = "border-hairline-soft bg-white/[0.02] opacity-60";
            }
          }

          return (
            <button
              key={opt.id}
              onClick={() => toggleOption(opt.id)}
              disabled={showFeedback && !reviewMode}
              className={clsx(
                "focus-ring flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors cursor-pointer disabled:cursor-default",
                stateClasses
              )}
            >
              <span
                className={clsx(
                  "shrink-0 flex items-center justify-center w-6 h-6 text-xs font-mono border",
                  isMulti ? "rounded-md" : "rounded-full",
                  isSelected ? "border-amber text-amber" : "border-hairline text-text-tertiary"
                )}
              >
                {opt.id}
              </span>
              <span className="flex-1">{opt.text}</span>
              {showFeedback && isRightAnswer && <CheckCircle2 className="w-4 h-4 text-emerald shrink-0" />}
              {showFeedback && isSelected && !isRightAnswer && (
                <XCircle className="w-4 h-4 text-rose shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {question.difficulty === "Hard" && !showFeedback && (
        <div className="mt-5">
          <button
            onClick={() => setHintOpen((v) => !v)}
            className="focus-ring inline-flex items-center gap-1.5 text-xs font-medium text-amber/90 hover:text-amber cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5" /> {hintOpen ? "Hide hint" : "Show hint"}
          </button>
          <AnimatePresence>
            {hintOpen && question.hint && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-2 text-sm text-text-secondary bg-amber/5 border border-amber/20 rounded-lg px-3 py-2">
                  {question.hint}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {showFeedback && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-6 pt-5 border-t border-hairline-soft">
              <div className="flex items-center gap-2 mb-2">
                {isCorrect ? (
                  <Badge tone="emerald">Correct</Badge>
                ) : (
                  <Badge tone="rose">Incorrect</Badge>
                )}
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{question.explanation}</p>
              <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-cyan font-mono">
                <ExternalLink className="w-3.5 h-3.5" /> {question.recommendedStudy}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {onSubmitAnswer && !showFeedback && (
        <button
          onClick={onSubmitAnswer}
          disabled={selected.length === 0}
          className="focus-ring mt-6 w-full rounded-lg bg-amber text-[#1a1300] py-2.5 font-medium disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer hover:brightness-110"
        >
          Check answer
        </button>
      )}
    </motion.div>
  );
}
