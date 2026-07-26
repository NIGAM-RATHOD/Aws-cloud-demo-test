"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, Clock, Shuffle } from "lucide-react";
import { Badge, Button, Divider, Eyebrow, Panel } from "./ui";
import { ALL_DOMAINS, TOPICS_BY_DOMAIN, allQuestions } from "@/data/questions";
import { Difficulty, Domain, ExamConfig, ExamMode, QuestionType } from "@/lib/types";
import { TOTAL_PAPERS } from "@/lib/examBank";

const DIFFICULTIES: Difficulty[] = ["Easy", "Medium", "Hard"];
const TYPES: { type: QuestionType; label: string }[] = [
  { type: "standard", label: "Standard knowledge check" },
  { type: "scenario", label: "Real-world scenario" },
];

function InstantFeedbackToggle({
  value,
  onChange,
}: {
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-hairline-soft bg-white/[0.02] px-4 py-3">
      <div>
        <div className="text-sm font-medium">Instant feedback</div>
        <div className="text-xs text-text-tertiary">
          Reveal the correct answer and explanation right after each question.
        </div>
      </div>
      <button
        onClick={() => onChange(!value)}
        className={`focus-ring relative h-6 w-11 rounded-full transition-colors cursor-pointer ${
          value ? "bg-amber" : "bg-white/10"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-[#0b0f1a] transition-transform ${
            value ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`focus-ring rounded-full border px-3 py-1.5 text-sm transition-colors cursor-pointer ${
        active
          ? "bg-amber/15 border-amber/40 text-amber"
          : "bg-white/5 border-hairline text-text-secondary hover:text-text-primary"
      }`}
    >
      {children}
    </button>
  );
}

export default function ExamSetup({
  mode,
  onBack,
  onStart,
}: {
  mode: ExamMode;
  onBack: () => void;
  onStart: (config: ExamConfig) => void;
}) {
  const [paperNumber, setPaperNumber] = useState(1);
  const [includeUnscored, setIncludeUnscored] = useState(true);

  const [selectedDomains, setSelectedDomains] = useState<Domain[]>([]);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [topicCount, setTopicCount] = useState(20);
  const [topicInstantFeedback, setTopicInstantFeedback] = useState(true);

  const [selectedDifficulties, setSelectedDifficulties] = useState<Difficulty[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<QuestionType[]>([]);
  const [customCount, setCustomCount] = useState(20);
  const [customInstantFeedback, setCustomInstantFeedback] = useState(true);
  const [reshuffleKey, setReshuffleKey] = useState(0);

  const availableTopics = useMemo(() => {
    if (selectedDomains.length === 0) {
      return Array.from(new Set(allQuestions.map((q) => q.topic))).sort();
    }
    return Array.from(
      new Set(
        selectedDomains.flatMap((d) => TOPICS_BY_DOMAIN[d] || [])
      )
    ).sort();
  }, [selectedDomains]);

  const topicPoolSize = useMemo(() => {
    let pool = allQuestions;
    if (selectedDomains.length > 0) pool = pool.filter((q) => selectedDomains.includes(q.domain));
    if (selectedTopics.length > 0) pool = pool.filter((q) => selectedTopics.includes(q.topic));
    return pool.length;
  }, [selectedDomains, selectedTopics]);

  const customPoolSize = useMemo(() => {
    let pool = allQuestions;
    if (selectedDifficulties.length > 0)
      pool = pool.filter((q) => selectedDifficulties.includes(q.difficulty));
    if (selectedTypes.length > 0) pool = pool.filter((q) => selectedTypes.includes(q.type));
    return pool.length;
  }, [selectedDifficulties, selectedTypes]);

  return (
    <div className="mx-auto max-w-4xl px-6 py-10 md:py-14">
      <button
        onClick={onBack}
        className="focus-ring inline-flex items-center gap-2 text-text-secondary hover:text-text-primary text-sm mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Back to console
      </button>

      {mode === "full" && (
        <Panel>
          <Eyebrow>Full-length exam</Eyebrow>
          <h2 className="font-display text-2xl font-semibold mt-1 mb-1">Choose your paper</h2>
          <p className="text-text-secondary text-sm mb-6">
            50 curated papers, each with 45 scored questions plus 15 unscored questions in the
            official AWS style. Real 90-minute timer, flagging, and full review.
          </p>

          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 mb-6 max-h-64 overflow-y-auto pr-1">
            {Array.from({ length: TOTAL_PAPERS }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                onClick={() => setPaperNumber(n)}
                className={`focus-ring aspect-square rounded-lg border text-sm font-mono cursor-pointer transition-colors ${
                  paperNumber === n
                    ? "bg-amber/15 border-amber/40 text-amber"
                    : "bg-white/5 border-hairline-soft text-text-secondary hover:text-text-primary"
                }`}
              >
                {n}
              </button>
            ))}
          </div>

          <Divider className="mb-5" />

          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-sm font-medium">Include 15 unscored questions</div>
              <div className="text-xs text-text-tertiary">
                Mirrors AWS&apos;s real exam, which secretly includes unscored items for calibration.
              </div>
            </div>
            <button
              onClick={() => setIncludeUnscored((v) => !v)}
              className={`focus-ring relative h-6 w-11 rounded-full transition-colors cursor-pointer ${
                includeUnscored ? "bg-amber" : "bg-white/10"
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-[#0b0f1a] transition-transform ${
                  includeUnscored ? "translate-x-5" : "translate-x-0.5"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center gap-2 text-text-secondary text-sm mb-6 font-mono">
            <Clock className="w-4 h-4" /> 90:00 exam timer · {includeUnscored ? 65 : 45} questions
          </div>

          <Button
            size="lg"
            className="w-full"
            onClick={() =>
              onStart({
                mode: "full",
                title: `Practice Paper #${paperNumber}`,
                includeUnscored,
                paperNumber,
              })
            }
          >
            Start Paper #{paperNumber}
          </Button>
        </Panel>
      )}

      {mode === "topic" && (
        <Panel>
          <Eyebrow>Topic-based practice</Eyebrow>
          <h2 className="font-display text-2xl font-semibold mt-1 mb-1">Pick your focus area</h2>
          <p className="text-text-secondary text-sm mb-6">
            Filter by domain and/or specific service topic, then set how many questions you want.
          </p>

          <div className="mb-5">
            <div className="text-sm font-medium mb-2">Domain</div>
            <div className="flex flex-wrap gap-2">
              {ALL_DOMAINS.map((d) => (
                <Chip
                  key={d}
                  active={selectedDomains.includes(d)}
                  onClick={() =>
                    setSelectedDomains((prev) =>
                      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]
                    )
                  }
                >
                  {d}
                </Chip>
              ))}
            </div>
          </div>

          <div className="mb-5">
            <div className="text-sm font-medium mb-2">Topic / service</div>
            <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto pr-1">
              {availableTopics.map((t) => (
                <Chip
                  key={t}
                  active={selectedTopics.includes(t)}
                  onClick={() =>
                    setSelectedTopics((prev) =>
                      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
                    )
                  }
                >
                  {t}
                </Chip>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <div className="text-sm font-medium mb-2">Number of questions</div>
            <div className="flex gap-2">
              {[10, 20, 30, 50].map((c) => (
                <Chip key={c} active={topicCount === c} onClick={() => setTopicCount(c)}>
                  {c}
                </Chip>
              ))}
            </div>
          </div>

          <Badge tone="cyan" className="mb-4">
            {Math.min(topicCount, topicPoolSize)} of {topicPoolSize} matching questions available
          </Badge>

          <InstantFeedbackToggle value={topicInstantFeedback} onChange={setTopicInstantFeedback} />

          <Button
            size="lg"
            className="w-full mt-6"
            disabled={topicPoolSize === 0}
            onClick={() =>
              onStart({
                mode: "topic",
                title: "Topic Practice",
                domains: selectedDomains,
                topics: selectedTopics,
                questionCount: topicCount,
                instantFeedback: topicInstantFeedback,
              })
            }
          >
            Start topic practice
          </Button>
        </Panel>
      )}

      {mode === "custom" && (
        <Panel>
          <Eyebrow>Custom / difficulty mode</Eyebrow>
          <h2 className="font-display text-2xl font-semibold mt-1 mb-1">Build a custom set</h2>
          <p className="text-text-secondary text-sm mb-6">
            Filter by difficulty and question style, then reshuffle instantly for a fresh set.
          </p>

          <div className="mb-5">
            <div className="text-sm font-medium mb-2">Difficulty</div>
            <div className="flex flex-wrap gap-2">
              {DIFFICULTIES.map((d) => (
                <Chip
                  key={d}
                  active={selectedDifficulties.includes(d)}
                  onClick={() =>
                    setSelectedDifficulties((prev) =>
                      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]
                    )
                  }
                >
                  {d}
                </Chip>
              ))}
            </div>
          </div>

          <div className="mb-5">
            <div className="text-sm font-medium mb-2">Question type</div>
            <div className="flex flex-wrap gap-2">
              {TYPES.map(({ type, label }) => (
                <Chip
                  key={type}
                  active={selectedTypes.includes(type)}
                  onClick={() =>
                    setSelectedTypes((prev) =>
                      prev.includes(type)
                        ? prev.filter((x) => x !== type)
                        : [...prev, type]
                    )
                  }
                >
                  {label}
                </Chip>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <div className="text-sm font-medium mb-2">Number of questions</div>
            <div className="flex gap-2">
              {[10, 20, 30, 50].map((c) => (
                <Chip key={c} active={customCount === c} onClick={() => setCustomCount(c)}>
                  {c}
                </Chip>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <Badge tone="violet">
              {Math.min(customCount, customPoolSize)} of {customPoolSize} matching questions
            </Badge>
            <button
              onClick={() => setReshuffleKey((k) => k + 1)}
              className="focus-ring inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-amber cursor-pointer"
            >
              <Shuffle className="w-4 h-4" /> Reshuffle
            </button>
          </div>

          <InstantFeedbackToggle value={customInstantFeedback} onChange={setCustomInstantFeedback} />

          <Button
            size="lg"
            className="w-full mt-6"
            disabled={customPoolSize === 0}
            onClick={() =>
              onStart({
                mode: "custom",
                title: "Custom Practice Set",
                difficulties: selectedDifficulties,
                types: selectedTypes,
                questionCount: customCount,
                instantFeedback: customInstantFeedback,
              })
            }
            key={reshuffleKey}
          >
            Generate & start ({reshuffleKey > 0 ? "reshuffled" : "new set"})
          </Button>
        </Panel>
      )}
    </div>
  );
}
