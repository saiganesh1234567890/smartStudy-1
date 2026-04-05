import { z } from "zod";

import { estimateDifficulty } from "@/lib/ai/difficulty";
import { sectionSubsections } from "@/lib/constants";
import { GeneratedQuestionPayload } from "@/lib/types";

const choiceSchema = z.object({
  label: z.enum(["A", "B", "C", "D"]),
  text: z.string().min(1)
});

const questionSchema = z.object({
  id: z.string().min(1),
  section: z.enum(["math", "reading"]),
  subsection: z.string().min(1),
  difficulty: z.enum(["easy", "medium", "hard"]),
  requestedDifficulty: z.enum(["easy", "medium", "hard"]).optional(),
  questionText: z.string().min(10),
  passage: z.string().nullable(),
  choices: z.array(choiceSchema).length(4),
  correctAnswer: z.enum(["A", "B", "C", "D"]),
  explanation: z.string().min(12),
  tags: z.array(z.string()).min(1)
});

export interface ValidationResult {
  valid: boolean;
  reasons: string[];
  estimatedDifficulty?: string;
}

export function validateGeneratedQuestion(input: unknown): ValidationResult {
  const parsed = questionSchema.safeParse(input);
  if (!parsed.success) {
    return {
      valid: false,
      reasons: parsed.error.issues.map((issue) => issue.message)
    };
  }

  const question = parsed.data as GeneratedQuestionPayload;
  const reasons: string[] = [];

  const validSubsections = sectionSubsections[question.section];
  if (!validSubsections.includes(question.subsection)) {
    reasons.push("Subsection does not match the selected section.");
  }

  const choiceTexts = question.choices.map((choice) => choice.text.trim().toLowerCase());
  if (new Set(choiceTexts).size !== 4) {
    reasons.push("Choices must be unique.");
  }

  const matchingCorrect = question.choices.filter((choice) => choice.label === question.correctAnswer);
  if (matchingCorrect.length !== 1) {
    reasons.push("There must be exactly one correct answer.");
  }

  if (!question.explanation.toLowerCase().includes(matchingCorrect[0]?.text.trim().toLowerCase().slice(0, 6) || "")) {
    reasons.push("Explanation should clearly support the correct answer.");
  }

  if (question.section === "math") {
    if (!/[0-9x=+\-/*^]/i.test(question.questionText)) {
      reasons.push("Math questions should contain verifiable mathematical content.");
    }
  }

  const estimatedDifficulty = estimateDifficulty(question);
  if (question.requestedDifficulty && estimatedDifficulty !== question.requestedDifficulty) {
    reasons.push("Estimated difficulty does not match the requested difficulty closely enough.");
  }

  return {
    valid: reasons.length === 0,
    reasons,
    estimatedDifficulty
  };
}
