"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid, Cell } from "recharts";
import { CheckCircle2, RotateCcw, Home } from "lucide-react";
import { Badge, Button, Divider, Eyebrow, Panel, ProgressRing } from "./ui";
import QuestionCard from "./QuestionCard";
import { ExamResult, ExamSession } from "@/lib/types";
import { getQuestionsByIds } from "@/lib/examBank";
import { isBookmarked, toggleBookmark } from "@/lib/storage";

const DOMAIN_COLORS: Record<string, string> = {
  "Cloud Concepts": "var(--accent-cyan)",
  "Security and Compliance": "var(--accent-rose)",
  Technology: "var(--accent-amber)",
  "Billing and Pricing": "var(--accent-violet)",
};

export default function ResultsView({
  result,
  session,
  onRetry,
  onHome,
}: {
  result: ExamResult;
  session: ExamSession;
  onRetry: () => void;
  onHome: () => void;
}) {
  const [reviewFilter, setReviewFilter] = useState<"all" | "missed" | "flagged">("missed");
  const questions = getQuestionsByIds(session.questionIds);

  const chartData = Object.entries(result.domainBreakdown)
    .filter(([, v]) => v.total > 0)
    .map(([domain, v]) => ({
      domain: domain.replace(" and ", " & "),
      accuracy: Math.round((v.correct / v.total) * 100),
      fill: DOMAIN_COLORS[domain],
    }));

  const filteredQuestions = questions.filter((q) => {
    const ans = session.answers[q.id];
    if (reviewFilter === "flagged") return ans?.flagged;
    if (reviewFilter === "missed") return result.missedQuestionIds.includes(q.id);
    return true;
  });

  return (
    <div className="mx-auto max-w-4xl px-6 py-10 md:py-14">
      <Eyebrow>{result.title} · Results</Eyebrow>

      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 items-center mt-4 mb-10">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <ProgressRing
            percent={result.scorePercent}
            size={160}
            stroke={14}
            color={
              result.passStatus === "pass" ? "var(--accent-emerald)" : "var(--accent-rose)"
            }
            sublabel={`${result.scoredCorrect}/${result.scoredTotal} correct`}
          />
        </motion.div>
        <div>
          <div className="flex items-center gap-2 mb-2">
            {result.passStatus === "pass" ? (
              <Badge tone="emerald">Practice pass (≥70%)</Badge>
            ) : result.passStatus === "fail" ? (
              <Badge tone="rose">Below practice threshold</Badge>
            ) : (
              <Badge tone="neutral">Unscored</Badge>
            )}
            {result.paperNumber && <Badge tone="amber">Paper #{result.paperNumber}</Badge>}
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-semibold mb-2">
            {result.scorePercent}% scored accuracy
          </h1>
          <p className="text-text-secondary text-sm">
            Completed in {Math.floor(result.durationSeconds / 60)}m {result.durationSeconds % 60}s.
            The real CLF-C02 exam uses a scaled score (100–1000, passing at 700); 70%+ raw accuracy
            here is a useful practice-mode proxy.
          </p>
        </div>
      </div>

      <Panel className="mb-8">
        <Eyebrow>Domain breakdown</Eyebrow>
        <div className="h-56 mt-3">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ left: 8, right: 24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-hairline)" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} tick={{ fill: "var(--text-tertiary)", fontSize: 11 }} />
              <YAxis
                type="category"
                dataKey="domain"
                width={140}
                tick={{ fill: "var(--text-secondary)", fontSize: 12 }}
              />
              <Bar dataKey="accuracy" radius={[0, 6, 6, 0]} barSize={22}>
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <div className="flex items-center gap-3 mb-6">
        <Button variant="secondary" onClick={onRetry}>
          <span className="inline-flex items-center gap-1.5"><RotateCcw className="w-4 h-4" /> New session</span>
        </Button>
        <Button variant="ghost" onClick={onHome}>
          <span className="inline-flex items-center gap-1.5"><Home className="w-4 h-4" /> Console home</span>
        </Button>
      </div>

      <Divider className="mb-6" />

      <div className="flex items-center justify-between mb-4">
        <Eyebrow>Answer review</Eyebrow>
        <div className="flex gap-2">
          {(["missed", "flagged", "all"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setReviewFilter(f)}
              className={`focus-ring rounded-full border px-3 py-1 text-xs font-mono uppercase tracking-wide cursor-pointer ${
                reviewFilter === f
                  ? "bg-amber/15 border-amber/40 text-amber"
                  : "bg-white/5 border-hairline text-text-secondary"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filteredQuestions.length === 0 ? (
        <Panel>
          <div className="flex items-center gap-2 text-emerald text-sm">
            <CheckCircle2 className="w-4 h-4" /> Nothing to show here — nice work.
          </div>
        </Panel>
      ) : (
        <div className="flex flex-col gap-5">
          {filteredQuestions.map((q) => {
            const ans = session.answers[q.id];
            return (
              <QuestionCard
                key={q.id}
                question={q}
                index={questions.indexOf(q)}
                total={questions.length}
                selected={ans?.selected || []}
                onSelect={() => {}}
                flagged={ans?.flagged || false}
                onToggleFlag={() => {}}
                bookmarked={isBookmarked(q.id)}
                onToggleBookmark={() => toggleBookmark(q.id)}
                showFeedback={true}
                reviewMode={true}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
