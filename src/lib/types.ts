export type Domain =
  | "Cloud Concepts"
  | "Security and Compliance"
  | "Technology"
  | "Billing and Pricing";

export type Difficulty = "Easy" | "Medium" | "Hard";
export type QuestionType = "standard" | "scenario";

export interface QuestionOption {
  id: string; // "A" | "B" | "C" | "D" | "E"
  text: string;
}

export interface Question {
  id: string;
  domain: Domain;
  topic: string;
  difficulty: Difficulty;
  type: QuestionType;
  question: string;
  options: QuestionOption[];
  correctAnswers: string[]; // one or more option ids
  hint?: string; // only meaningful when difficulty === "Hard"
  explanation: string;
  recommendedStudy: string;
}

export type ExamMode = "full" | "topic" | "custom";

export interface ExamPaperMeta {
  paperNumber: number; // 1-50
  scoredQuestionIds: string[]; // 45
  extraQuestionIds: string[]; // 15
}

export interface ExamConfig {
  mode: ExamMode;
  title: string;
  includeUnscored?: boolean;
  domains?: Domain[];
  topics?: string[];
  difficulties?: Difficulty[];
  types?: QuestionType[];
  questionCount?: number;
  timeLimitSeconds?: number;
  paperNumber?: number;
  instantFeedback?: boolean;
}

export interface AnsweredQuestion {
  questionId: string;
  selected: string[];
  flagged: boolean;
  visited: boolean;
  timeSpentSeconds: number;
  scored: boolean; // false for unscored/extra questions in full exams
}

export interface ExamSession {
  sessionId: string;
  config: ExamConfig;
  questionIds: string[];
  scoredMap: Record<string, boolean>;
  answers: Record<string, AnsweredQuestion>;
  startedAt: number;
  timeLimitSeconds: number;
  currentIndex: number;
  submitted: boolean;
  submittedAt?: number;
}

export interface ExamResult {
  sessionId: string;
  mode: ExamMode;
  title: string;
  completedAt: number;
  scoredTotal: number;
  scoredCorrect: number;
  scorePercent: number;
  passStatus: "pass" | "fail" | "n/a";
  durationSeconds: number;
  domainBreakdown: Record<Domain, { correct: number; total: number }>;
  topicBreakdown: Record<string, { correct: number; total: number }>;
  missedQuestionIds: string[];
  paperNumber?: number;
}

export interface Bookmark {
  questionId: string;
  bookmarkedAt: number;
  note?: string;
}

export interface UserProgressState {
  history: ExamResult[];
  bookmarks: Bookmark[];
  questionStats: Record<
    string,
    { seen: number; correct: number; lastSeenAt: number }
  >;
}
