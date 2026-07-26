"use client";

import { ArrowLeft, BookmarkCheck } from "lucide-react";
import { Eyebrow, Panel } from "./ui";
import QuestionCard from "./QuestionCard";
import { Bookmark } from "@/lib/types";
import { getQuestionsByIds } from "@/lib/examBank";
import { toggleBookmark } from "@/lib/storage";
import { useState } from "react";

export default function BookmarksView({
  bookmarks,
  onBack,
  onChanged,
}: {
  bookmarks: Bookmark[];
  onBack: () => void;
  onChanged: () => void;
}) {
  const [selected, setSelected] = useState<Record<string, string[]>>({});
  const questions = getQuestionsByIds(bookmarks.map((b) => b.questionId));

  return (
    <div className="mx-auto max-w-4xl px-6 py-10 md:py-14">
      <button
        onClick={onBack}
        className="focus-ring inline-flex items-center gap-2 text-text-secondary hover:text-text-primary text-sm mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Back to console
      </button>

      <Eyebrow>Saved for review</Eyebrow>
      <h1 className="font-display text-2xl md:text-3xl font-semibold mt-1 mb-8">
        Bookmarked questions
      </h1>

      {questions.length === 0 ? (
        <Panel>
          <div className="flex items-center gap-2 text-text-secondary text-sm">
            <BookmarkCheck className="w-4 h-4" /> No bookmarks yet — tap the bookmark icon during
            practice to save tough questions here.
          </div>
        </Panel>
      ) : (
        <div className="flex flex-col gap-5">
          {questions.map((q, i) => (
            <QuestionCard
              key={q.id}
              question={q}
              index={i}
              total={questions.length}
              selected={selected[q.id] || []}
              onSelect={(ids) => setSelected((prev) => ({ ...prev, [q.id]: ids }))}
              flagged={false}
              onToggleFlag={() => {}}
              bookmarked={true}
              onToggleBookmark={() => {
                toggleBookmark(q.id);
                onChanged();
              }}
              showFeedback={(selected[q.id]?.length ?? 0) > 0}
              reviewMode={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}
