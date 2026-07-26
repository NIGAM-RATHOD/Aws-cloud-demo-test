"use client";

import { Bookmark, ExamResult, ExamSession, UserProgressState } from "./types";

const PROGRESS_KEY = "clf_sim_progress_v1";
const SESSION_KEY = "clf_sim_active_session_v1";

function isBrowser() {
  return typeof window !== "undefined";
}

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadProgress(): UserProgressState {
  if (!isBrowser()) return { history: [], bookmarks: [], questionStats: {} };
  return safeParse<UserProgressState>(localStorage.getItem(PROGRESS_KEY), {
    history: [],
    bookmarks: [],
    questionStats: {},
  });
}

export function saveProgress(state: UserProgressState) {
  if (!isBrowser()) return;
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(state));
}

export function addExamResult(result: ExamResult) {
  const state = loadProgress();
  state.history.push(result);
  saveProgress(state);
}

export function updateQuestionStats(
  results: { questionId: string; correct: boolean }[]
) {
  const state = loadProgress();
  const now = Date.now();
  results.forEach(({ questionId, correct }) => {
    const existing = state.questionStats[questionId] || {
      seen: 0,
      correct: 0,
      lastSeenAt: 0,
    };
    existing.seen += 1;
    if (correct) existing.correct += 1;
    existing.lastSeenAt = now;
    state.questionStats[questionId] = existing;
  });
  saveProgress(state);
}

export function toggleBookmark(questionId: string): boolean {
  const state = loadProgress();
  const idx = state.bookmarks.findIndex((b) => b.questionId === questionId);
  let nowBookmarked: boolean;
  if (idx >= 0) {
    state.bookmarks.splice(idx, 1);
    nowBookmarked = false;
  } else {
    state.bookmarks.push({ questionId, bookmarkedAt: Date.now() });
    nowBookmarked = true;
  }
  saveProgress(state);
  return nowBookmarked;
}

export function isBookmarked(questionId: string): boolean {
  const state = loadProgress();
  return state.bookmarks.some((b) => b.questionId === questionId);
}

export function getBookmarks(): Bookmark[] {
  return loadProgress().bookmarks;
}

export function saveActiveSession(session: ExamSession) {
  if (!isBrowser()) return;
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function loadActiveSession(): ExamSession | null {
  if (!isBrowser()) return null;
  return safeParse<ExamSession | null>(localStorage.getItem(SESSION_KEY), null);
}

export function clearActiveSession() {
  if (!isBrowser()) return;
  localStorage.removeItem(SESSION_KEY);
}

export function resetAllProgress() {
  if (!isBrowser()) return;
  localStorage.removeItem(PROGRESS_KEY);
  localStorage.removeItem(SESSION_KEY);
}
