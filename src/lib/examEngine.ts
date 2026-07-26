import {
  AnsweredQuestion,
  Domain,
  ExamConfig,
  ExamResult,
  ExamSession,
  Question,
} from "./types";
import { getQuestionsByIds, timeLimitForConfig } from "./examBank";

export function createSession(
  config: ExamConfig,
  questions: Question[],
  scoredIds: Set<string>
): ExamSession {
  const answers: Record<string, AnsweredQuestion> = {};
  questions.forEach((q) => {
    answers[q.id] = {
      questionId: q.id,
      selected: [],
      flagged: false,
      visited: false,
      timeSpentSeconds: 0,
      scored: scoredIds.has(q.id),
    };
  });

  return {
    sessionId: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    config,
    questionIds: questions.map((q) => q.id),
    scoredMap: Object.fromEntries(questions.map((q) => [q.id, scoredIds.has(q.id)])),
    answers,
    startedAt: Date.now(),
    timeLimitSeconds: timeLimitForConfig(config, questions.length),
    currentIndex: 0,
    submitted: false,
  };
}

function isCorrect(question: Question, selected: string[]): boolean {
  if (selected.length !== question.correctAnswers.length) return false;
  const a = [...selected].sort();
  const b = [...question.correctAnswers].sort();
  return a.every((v, i) => v === b[i]);
}

export function gradeSession(session: ExamSession): ExamResult {
  const questions = getQuestionsByIds(session.questionIds);
  const qMap = new Map(questions.map((q) => [q.id, q]));

  const domainBreakdown: Record<Domain, { correct: number; total: number }> = {
    "Cloud Concepts": { correct: 0, total: 0 },
    "Security and Compliance": { correct: 0, total: 0 },
    Technology: { correct: 0, total: 0 },
    "Billing and Pricing": { correct: 0, total: 0 },
  };
  const topicBreakdown: Record<string, { correct: number; total: number }> = {};
  const missedQuestionIds: string[] = [];

  let scoredTotal = 0;
  let scoredCorrect = 0;

  session.questionIds.forEach((id) => {
    const q = qMap.get(id);
    if (!q) return;
    const ans = session.answers[id];
    const scored = ans?.scored ?? true;
    const correct = isCorrect(q, ans?.selected || []);

    if (scored) {
      scoredTotal += 1;
      if (correct) scoredCorrect += 1;
      domainBreakdown[q.domain].total += 1;
      if (correct) domainBreakdown[q.domain].correct += 1;

      if (!topicBreakdown[q.topic]) topicBreakdown[q.topic] = { correct: 0, total: 0 };
      topicBreakdown[q.topic].total += 1;
      if (correct) topicBreakdown[q.topic].correct += 1;
    }
    if (!correct) missedQuestionIds.push(id);
  });

  const scorePercent = scoredTotal > 0 ? Math.round((scoredCorrect / scoredTotal) * 100) : 0;
  const durationSeconds = Math.round((Date.now() - session.startedAt) / 1000);

  return {
    sessionId: session.sessionId,
    mode: session.config.mode,
    title: session.config.title,
    completedAt: Date.now(),
    scoredTotal,
    scoredCorrect,
    scorePercent,
    // Real CLF-C02 uses a scaled score, but 70%+ raw is the commonly used practice-mode proxy for "pass"
    passStatus: scoredTotal > 0 ? (scorePercent >= 70 ? "pass" : "fail") : "n/a",
    durationSeconds,
    domainBreakdown,
    topicBreakdown,
    missedQuestionIds,
    paperNumber: session.config.paperNumber,
  };
}

export { isCorrect };
