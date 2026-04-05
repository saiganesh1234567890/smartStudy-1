import { mockQuestions } from "@/lib/mock-data/questions";
import { DifficultyBand, MatchSettingsInput, QuestionRecord, Section } from "@/lib/types";

function shuffle<T>(values: T[]) {
  return [...values].sort(() => Math.random() - 0.5);
}

export function getQuestionsByFilters(input: {
  section?: Section;
  subsection?: string;
  difficulty?: DifficultyBand;
}) {
  return mockQuestions.filter((question) => {
    const matchesSection = input.section ? question.section === input.section : true;
    const matchesSubsection = input.subsection && input.subsection !== "all" ? question.subsection === input.subsection : true;
    const matchesDifficulty = input.difficulty ? question.difficulty === input.difficulty : true;

    return matchesSection && matchesSubsection && matchesDifficulty;
  });
}

export function getPracticeQuestionSet(input: MatchSettingsInput): QuestionRecord[] {
  const filtered = getQuestionsByFilters({
    section: input.section,
    subsection: input.subsection,
    difficulty: input.difficulty
  });

  if (filtered.length >= input.questionCount) {
    return shuffle(filtered).slice(0, input.questionCount);
  }

  const fallbackPool = getQuestionsByFilters({ section: input.section });
  return shuffle([...filtered, ...fallbackPool]).slice(0, input.questionCount);
}
