/**
 * Run with: npx tsx scripts/validate-questions.ts
 * Checks the full question bank for the kinds of mistakes that are easy to
 * introduce when scaling the bank from ~160 toward 500-1000 questions:
 * duplicate IDs, correctAnswers not present in options, hints on non-Hard
 * questions (allowed but flagged), missing hints on Hard questions, empty
 * fields, and option-id collisions.
 */
import { allQuestions } from "../src/data/questions";

let errors = 0;
let warnings = 0;

const seenIds = new Set<string>();

for (const q of allQuestions) {
  const prefix = `[${q.id || "NO_ID"}]`;

  if (!q.id) {
    console.error(`${prefix} Missing id`);
    errors++;
  } else if (seenIds.has(q.id)) {
    console.error(`${prefix} Duplicate id`);
    errors++;
  } else {
    seenIds.add(q.id);
  }

  if (!q.question || q.question.trim().length < 10) {
    console.error(`${prefix} Question text missing or too short`);
    errors++;
  }

  if (!q.options || q.options.length < 2) {
    console.error(`${prefix} Needs at least 2 options`);
    errors++;
  } else {
    const optionIds = q.options.map((o) => o.id);
    const dupOptionIds = optionIds.filter((id, i) => optionIds.indexOf(id) !== i);
    if (dupOptionIds.length > 0) {
      console.error(`${prefix} Duplicate option ids: ${dupOptionIds.join(", ")}`);
      errors++;
    }
  }

  if (!q.correctAnswers || q.correctAnswers.length === 0) {
    console.error(`${prefix} No correctAnswers specified`);
    errors++;
  } else {
    const optionIds = new Set((q.options || []).map((o) => o.id));
    for (const ans of q.correctAnswers) {
      if (!optionIds.has(ans)) {
        console.error(`${prefix} correctAnswers references missing option id "${ans}"`);
        errors++;
      }
    }
  }

  if (!q.explanation || q.explanation.trim().length < 10) {
    console.error(`${prefix} Explanation missing or too short`);
    errors++;
  }

  if (!q.recommendedStudy || q.recommendedStudy.trim().length === 0) {
    console.warn(`${prefix} Missing recommendedStudy`);
    warnings++;
  }

  if (q.difficulty === "Hard" && !q.hint) {
    console.warn(`${prefix} Hard question has no hint (hint is expected for Hard questions)`);
    warnings++;
  }
  if (q.difficulty !== "Hard" && q.hint) {
    console.warn(`${prefix} Non-Hard question has a hint set (hints are intended for Hard only)`);
    warnings++;
  }
}

console.log(`\nChecked ${allQuestions.length} questions.`);
console.log(`${errors} error(s), ${warnings} warning(s).`);

if (errors > 0) {
  process.exit(1);
}
