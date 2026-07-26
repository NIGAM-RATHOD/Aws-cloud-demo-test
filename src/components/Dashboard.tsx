"use client";

import { motion } from "framer-motion";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import { Bookmark, LayoutGrid, ListChecks, Shuffle, TrendingUp } from "lucide-react";
import { Badge, Button, Divider, Eyebrow, Panel, ProgressRing } from "./ui";
import { UserProgressState } from "@/lib/types";
import { computeDomainStats, overallReadiness, scoreTrend, weakSpots } from "@/lib/analytics";
import { allQuestions } from "@/data/questions";

export default function Dashboard({
  progress,
  onSelectMode,
  onViewAnalytics,
  onViewBookmarks,
}: {
  progress: UserProgressState;
  onSelectMode: (mode: "full" | "topic" | "custom") => void;
  onViewAnalytics: () => void;
  onViewBookmarks: () => void;
}) {
  const readiness = overallReadiness(progress);
  const domainStats = computeDomainStats(progress);
  const weak = weakSpots(progress, 3);
  const trend = scoreTrend(progress);
  const lastScore = trend.length > 0 ? trend[trend.length - 1].scorePercent : null;
  const examsCompleted = progress.history.length;

  const radarData = [
    "Cloud Concepts",
    "Security and Compliance",
    "Technology",
    "Billing and Pricing",
  ].map((d) => {
    const found = domainStats.find((s) => s.domain === d);
    return {
      domain: d.replace(" and ", " & ").replace("Compliance", "Compl."),
      accuracy: found ? found.accuracy : 0,
    };
  });

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
      {/* Hero */}
      <div className="flex flex-col gap-2 mb-10">
        <Eyebrow>CLF-C02 · Mission Control</Eyebrow>
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-display text-3xl md:text-5xl font-semibold tracking-tight"
        >
          Certification <span className="text-amber text-glow-amber">flight deck</span>
        </motion.h1>
        <p className="text-text-secondary max-w-xl mt-1">
          {examsCompleted === 0
            ? "Run your first practice paper to calibrate the console below."
            : `${examsCompleted} session${examsCompleted === 1 ? "" : "s"} logged · last score ${lastScore}% · ${allQuestions.length} questions in the bank.`}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Readiness + Radar */}
        <Panel className="lg:col-span-1 flex flex-col items-center justify-center gap-4 py-8">
          <Eyebrow>Overall readiness</Eyebrow>
          <ProgressRing percent={readiness} sublabel="accuracy" size={148} stroke={12} />
          <Badge tone={readiness >= 80 ? "emerald" : readiness >= 60 ? "amber" : "rose"}>
            {readiness >= 80 ? "Exam ready" : readiness >= 60 ? "Getting there" : "Needs work"}
          </Badge>
        </Panel>

        <Panel className="lg:col-span-2">
          <Eyebrow>Domain readiness radar</Eyebrow>
          <div className="h-64 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} outerRadius="75%">
                <PolarGrid stroke="var(--border-hairline)" />
                <PolarAngleAxis
                  dataKey="domain"
                  tick={{ fill: "var(--text-secondary)", fontSize: 12 }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fill: "var(--text-tertiary)", fontSize: 10 }}
                />
                <Radar
                  dataKey="accuracy"
                  stroke="var(--accent-amber)"
                  fill="var(--accent-amber)"
                  fillOpacity={0.25}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      {/* Mode selection */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
        <ModeCard
          icon={<LayoutGrid className="w-5 h-5" />}
          title="Full-length exam"
          description="50 curated 65-question papers. 45 scored + 15 unscored, real 90-minute timer."
          cta="Choose a paper"
          onClick={() => onSelectMode("full")}
        />
        <ModeCard
          icon={<ListChecks className="w-5 h-5" />}
          title="Topic practice"
          description="Drill a domain or specific service — S3, IAM, VPC, billing tools, and more."
          cta="Pick a topic"
          onClick={() => onSelectMode("topic")}
        />
        <ModeCard
          icon={<Shuffle className="w-5 h-5" />}
          title="Custom / difficulty"
          description="Filter by difficulty and question type, then reshuffle instantly."
          cta="Build a set"
          onClick={() => onSelectMode("custom")}
        />
      </div>

      <Divider className="my-8" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Panel>
          <div className="flex items-center justify-between mb-3">
            <Eyebrow>Weak-spot radar</Eyebrow>
            <TrendingUp className="w-4 h-4 text-text-tertiary" />
          </div>
          {weak.length === 0 ? (
            <p className="text-text-secondary text-sm">
              Complete a few practice sets to surface topics that need attention.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {weak.map((w) => (
                <li key={w.topic} className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">{w.topic}</div>
                    <div className="text-xs text-text-tertiary font-mono">{w.domain}</div>
                  </div>
                  <Badge tone={w.accuracy < 50 ? "rose" : "amber"}>{w.accuracy}%</Badge>
                </li>
              ))}
            </ul>
          )}
          <Button variant="ghost" size="sm" className="mt-4" onClick={onViewAnalytics}>
            View full analytics →
          </Button>
        </Panel>

        <Panel>
          <div className="flex items-center justify-between mb-3">
            <Eyebrow>Bookmarked questions</Eyebrow>
            <Bookmark className="w-4 h-4 text-text-tertiary" />
          </div>
          <p className="text-text-secondary text-sm">
            {progress.bookmarks.length === 0
              ? "Flag tough questions during practice to review them here later."
              : `You have ${progress.bookmarks.length} bookmarked question${
                  progress.bookmarks.length === 1 ? "" : "s"
                } saved for review.`}
          </p>
          <Button variant="ghost" size="sm" className="mt-4" onClick={onViewBookmarks}>
            Review bookmarks →
          </Button>
        </Panel>
      </div>
    </div>
  );
}

function ModeCard({
  icon,
  title,
  description,
  cta,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  cta: string;
  onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      className="panel focus-ring p-5 text-left flex flex-col gap-3 cursor-pointer group"
    >
      <div className="w-9 h-9 rounded-lg bg-amber/10 border border-amber/25 text-amber flex items-center justify-center">
        {icon}
      </div>
      <div className="font-display text-lg font-semibold">{title}</div>
      <p className="text-sm text-text-secondary flex-1">{description}</p>
      <div className="text-sm text-amber font-medium group-hover:translate-x-0.5 transition-transform">
        {cta} →
      </div>
    </motion.button>
  );
}
