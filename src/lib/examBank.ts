import { allQuestions } from "@/data/questions";
import { Difficulty, Domain, ExamConfig, Question, QuestionType } from "./types";

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed;
  const random = () => {
    // simple LCG for deterministic shuffles per paper number
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const TOTAL_PAPERS = 50;
export const SCORED_PER_PAPER = 45;
export const EXTRA_PER_PAPER = 15;
export const FULL_EXAM_TIME_SECONDS = 90 * 60; // 90 minutes, real CLF-C02 timing

/**
 * Deterministically builds 50 distinct 65-question papers (45 scored + 15
 * unscored) from the full question bank, weighted proportionally by domain
 * so every paper reflects the real exam blueprint. Deterministic per paper
 * number so the same "Paper #12" is stable across a session/device.
 */
export function buildExamPaper(paperNumber: number): {
  scoredIds: string[];
  extraIds: string[];
} {
  const byDomain: Record<Domain, Question[]> = {
    "Cloud Concepts": [],
    "Security and Compliance": [],
    Technology: [],
    "Billing and Pricing": [],
  };
  allQuestions.forEach((q) => byDomain[q.domain].push(q));

  const domainWeights: Record<Domain, number> = {
    "Cloud Concepts": 0.24,
    "Security and Compliance": 0.3,
    Technology: 0.34,
    "Billing and Pricing": 0.12,
  };

  const needed = SCORED_PER_PAPER + EXTRA_PER_PAPER; // 65
  const picks: Question[] = [];
  (Object.keys(byDomain) as Domain[]).forEach((domain, idx) => {
    const pool = seededShuffle(byDomain[domain], paperNumber * 97 + idx * 13 + 1);
    const count = Math.round(needed * domainWeights[domain]);
    for (let i = 0; i < count; i++) {
      picks.push(pool[i % pool.length]);
    }
  });

  const finalSet = seededShuffle(picks, paperNumber * 7 + 3).slice(0, needed);
  const scored = finalSet.slice(0, SCORED_PER_PAPER);
  const extra = finalSet.slice(SCORED_PER_PAPER, needed);

  return {
    scoredIds: scored.map((q) => q.id),
    extraIds: extra.map((q) => q.id),
  };
}

export function getQuestionsByIds(ids: string[]): Question[] {
  const map = new Map(allQuestions.map((q) => [q.id, q]));
  return ids.map((id) => map.get(id)).filter(Boolean) as Question[];
}

export function buildTopicModeQuestions(
  domains: Domain[],
  topics: string[],
  count: number
): Question[] {
  let pool = allQuestions;
  if (domains.length > 0) {
    pool = pool.filter((q) => domains.includes(q.domain));
  }
  if (topics.length > 0) {
    pool = pool.filter((q) => topics.includes(q.topic));
  }
  return shuffle(pool).slice(0, Math.min(count, pool.length));
}

export function buildCustomModeQuestions(
  difficulties: Difficulty[],
  types: QuestionType[],
  count: number
): Question[] {
  let pool = allQuestions;
  if (difficulties.length > 0) {
    pool = pool.filter((q) => difficulties.includes(q.difficulty));
  }
  if (types.length > 0) {
    pool = pool.filter((q) => types.includes(q.type));
  }
  return shuffle(pool).slice(0, Math.min(count, pool.length));
}

export function timeLimitForConfig(config: ExamConfig, questionCount: number): number {
  if (config.mode === "full") return FULL_EXAM_TIME_SECONDS;
  // ~78 seconds/question mirrors the real exam's 90 min / 65 Q pace
  return Math.round(questionCount * 78);
}
