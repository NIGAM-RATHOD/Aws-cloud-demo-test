"use client";

import { ArrowLeft } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import { Badge, Divider, Eyebrow, Panel } from "./ui";
import { UserProgressState } from "@/lib/types";
import { computeDomainStats, computeTopicStats, scoreTrend } from "@/lib/analytics";

const DOMAIN_COLORS: Record<string, string> = {
  "Cloud Concepts": "var(--accent-cyan)",
  "Security and Compliance": "var(--accent-rose)",
  Technology: "var(--accent-amber)",
  "Billing and Pricing": "var(--accent-violet)",
};

export default function AnalyticsView({
  progress,
  onBack,
}: {
  progress: UserProgressState;
  onBack: () => void;
}) {
  const domainStats = computeDomainStats(progress);
  const topicStats = computeTopicStats(progress);
  const trend = scoreTrend(progress).map((r, i) => ({
    attempt: `#${i + 1}`,
    score: r.scorePercent,
    paper: r.paperNumber,
  }));

  return (
    <div className="mx-auto max-w-5xl px-6 py-10 md:py-14">
      <button
        onClick={onBack}
        className="focus-ring inline-flex items-center gap-2 text-text-secondary hover:text-text-primary text-sm mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Back to console
      </button>

      <Eyebrow>Performance analytics</Eyebrow>
      <h1 className="font-display text-2xl md:text-3xl font-semibold mt-1 mb-8">
        Score trends & weak spots
      </h1>

      <Panel className="mb-6">
        <Eyebrow>Full-exam score trend</Eyebrow>
        {trend.length === 0 ? (
          <p className="text-text-secondary text-sm mt-3">
            Complete at least one full-length paper to see your trend line here.
          </p>
        ) : (
          <div className="h-56 mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-hairline)" />
                <XAxis dataKey="attempt" tick={{ fill: "var(--text-tertiary)", fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fill: "var(--text-tertiary)", fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    background: "var(--bg-panel-raised)",
                    border: "1px solid var(--border-hairline)",
                    borderRadius: 8,
                    color: "var(--text-primary)",
                    fontSize: 12,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="var(--accent-amber)"
                  strokeWidth={2}
                  dot={{ fill: "var(--accent-amber)", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </Panel>

      <Panel className="mb-6">
        <Eyebrow>Domain accuracy</Eyebrow>
        {domainStats.length === 0 ? (
          <p className="text-text-secondary text-sm mt-3">No scored attempts yet.</p>
        ) : (
          <div className="h-56 mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={domainStats.map((d) => ({ ...d, domain: d.domain.replace(" and ", " & ") }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-hairline)" vertical={false} />
                <XAxis dataKey="domain" tick={{ fill: "var(--text-tertiary)", fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fill: "var(--text-tertiary)", fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    background: "var(--bg-panel-raised)",
                    border: "1px solid var(--border-hairline)",
                    borderRadius: 8,
                    color: "var(--text-primary)",
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="accuracy" radius={[6, 6, 0, 0]}>
                  {domainStats.map((d, i) => (
                    <Cell key={i} fill={DOMAIN_COLORS[d.domain]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </Panel>

      <Panel>
        <Eyebrow>Topic-level weak spots</Eyebrow>
        {topicStats.length === 0 ? (
          <p className="text-text-secondary text-sm mt-3">
            Practice a few topic-based sets to unlock a per-topic breakdown.
          </p>
        ) : (
          <div className="flex flex-col mt-3">
            {topicStats.map((t, i) => (
              <div key={t.topic}>
                <div className="flex items-center justify-between py-2.5">
                  <div>
                    <div className="text-sm font-medium">{t.topic}</div>
                    <div className="text-xs text-text-tertiary font-mono">
                      {t.domain} · {t.correct}/{t.total} correct
                    </div>
                  </div>
                  <Badge tone={t.accuracy < 50 ? "rose" : t.accuracy < 75 ? "amber" : "emerald"}>
                    {t.accuracy}%
                  </Badge>
                </div>
                {i < topicStats.length - 1 && <Divider />}
              </div>
            ))}
          </div>
        )}
      </Panel>
    </div>
  );
}
