import { Question } from "@/lib/types";
import { cloudConceptsQuestions } from "./questions-cloud-concepts";
import { securityQuestions } from "./questions-security";
import { technologyQuestions } from "./questions-technology";
import { billingQuestions } from "./questions-billing";

/**
 * Full question bank.
 *
 * SHIPPED SIZE: this bank ships with a curated set of unique, hand-written
 * CLF-C02-style questions across all four exam domains, weighted roughly to
 * match the real exam blueprint (Cloud Concepts ~24%, Security & Compliance
 * ~30%, Cloud Technology ~34%, Billing & Pricing ~12%).
 *
 * SCALING TO 500-1000: the schema, loader, exam-paper generator, and every UI
 * component are all written against `Question[]` with no assumption about
 * bank size. To grow the bank:
 *   1. Add more objects to the four `questions-<domain>.ts` files (or new
 *      files you import here) following the exact `Question` shape.
 *   2. Run `npm run validate-questions` (see scripts/validate-questions.ts)
 *      to check for duplicate IDs, malformed correctAnswers, and missing
 *      fields before shipping.
 *   3. Exam papers (see examBank.ts) are generated algorithmically from
 *      whatever is in `allQuestions`, so 50 unique 65-question papers will
 *      automatically draw from the larger pool once it grows - no other
 *      code changes are required.
 */
export const allQuestions: Question[] = [
  ...cloudConceptsQuestions,
  ...securityQuestions,
  ...technologyQuestions,
  ...billingQuestions,
];

export const TOPICS_BY_DOMAIN: Record<string, string[]> = allQuestions.reduce(
  (acc, q) => {
    if (!acc[q.domain]) acc[q.domain] = [];
    if (!acc[q.domain].includes(q.topic)) acc[q.domain].push(q.topic);
    return acc;
  },
  {} as Record<string, string[]>
);

export const ALL_DOMAINS = [
  "Cloud Concepts",
  "Security and Compliance",
  "Technology",
  "Billing and Pricing",
] as const;
