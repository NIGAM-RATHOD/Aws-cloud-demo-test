import { allQuestions } from "@/data/questions";
import { ExamResult, UserProgressState } from "./types";

export interface DomainStat {
  domain: string;
  correct: number;
  total: number;
  accuracy: number;
}

export interface TopicStat {
  topic: string;
  domain: string;
  correct: number;
  total: number;
  accuracy: number;
}

export function computeDomainStats(state: UserProgressState): DomainStat[] {
  const totals: Record<string, { correct: number; total: number }> = {};
  state.history.forEach((r) => {
    Object.entries(r.domainBreakdown).forEach(([domain, v]) => {
      if (!totals[domain]) totals[domain] = { correct: 0, total: 0 };
      totals[domain].correct += v.correct;
      totals[domain].total += v.total;
    });
  });
  return Object.entries(totals).map(([domain, v]) => ({
    domain,
    correct: v.correct,
    total: v.total,
    accuracy: v.total > 0 ? Math.round((v.correct / v.total) * 100) : 0,
  }));
}

export function computeTopicStats(state: UserProgressState): TopicStat[] {
  const topicToDomain = new Map(allQuestions.map((q) => [q.topic, q.domain]));
  const totals: Record<string, { correct: number; total: number }> = {};
  state.history.forEach((r) => {
    Object.entries(r.topicBreakdown).forEach(([topic, v]) => {
      if (!totals[topic]) totals[topic] = { correct: 0, total: 0 };
      totals[topic].correct += v.correct;
      totals[topic].total += v.total;
    });
  });
  return Object.entries(totals)
    .map(([topic, v]) => ({
      topic,
      domain: topicToDomain.get(topic) || "Unknown",
      correct: v.correct,
      total: v.total,
      accuracy: v.total > 0 ? Math.round((v.correct / v.total) * 100) : 0,
    }))
    .sort((a, b) => a.accuracy - b.accuracy);
}

export function weakSpots(state: UserProgressState, limit = 5): TopicStat[] {
  return computeTopicStats(state)
    .filter((t) => t.total >= 2)
    .slice(0, limit);
}

export function scoreTrend(state: UserProgressState): ExamResult[] {
  return [...state.history]
    .filter((r) => r.mode === "full")
    .sort((a, b) => a.completedAt - b.completedAt);
}

export function overallReadiness(state: UserProgressState): number {
  const domainStats = computeDomainStats(state);
  if (domainStats.length === 0) return 0;
  const totalCorrect = domainStats.reduce((s, d) => s + d.correct, 0);
  const totalQ = domainStats.reduce((s, d) => s + d.total, 0);
  return totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) : 0;
}
