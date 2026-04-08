import { DifficultyBand, QuestionRecord } from "@/lib/types";

function splitNotesIntoSentences(notes: string) {
  return notes
    .split(/(?<=[.!?])\s+|\n+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 18);
}

function buildDistractors(answer: string) {
  return [
    `${answer} and one extra unrelated detail`,
    `A broader version of ${answer.toLowerCase()}`,
    `An incorrect restatement of ${answer.toLowerCase()}`,
    answer
  ];
}

export function generateCustomQuestionsFromNotes(input: {
  notes: string;
  difficulty: DifficultyBand;
  questionCount: number;
}): QuestionRecord[] {
  const sentences = splitNotesIntoSentences(input.notes);

  if (!sentences.length) {
    return [];
  }

  return sentences.slice(0, input.questionCount).map((sentence, index) => {
    const tags = sentence
      .replace(/[^\w\s-]/g, "")
      .split(/\s+/)
      .filter((word) => word.length > 4)
      .slice(0, 3)
      .map((word) => word.toLowerCase());

    const promptStem = sentence.length > 96 ? `${sentence.slice(0, 93)}...` : sentence;
    const correctAnswer = "D" as const;
    const choiceTexts = buildDistractors(promptStem);

    return {
      id: `custom-note-${index}-${promptStem.length}`,
      section: "reading",
      subsection: "information-ideas",
      difficulty: input.difficulty,
      requestedDifficulty: input.difficulty,
      passage: sentence,
      questionText: `Based on the notes above, which choice best captures the key idea?`,
      choices: [
        { label: "A", text: choiceTexts[0] },
        { label: "B", text: choiceTexts[1] },
        { label: "C", text: choiceTexts[2] },
        { label: "D", text: choiceTexts[3] }
      ],
      correctAnswer,
      explanation: `The notes directly emphasize: ${promptStem}`,
      tags: tags.length ? tags : ["custom notes", "key idea"]
    };
  });
}
