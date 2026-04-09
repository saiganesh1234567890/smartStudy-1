import { z } from "zod";

import { estimateDifficulty } from "@/lib/ai/difficulty";
import { sectionSubsections } from "@/lib/constants";
import { DifficultyBand, GeneratedQuestionPayload } from "@/lib/types";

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
  diagram: z
    .object({
      alt: z.string().min(3),
      svg: z.string().min(20)
    })
    .nullable()
    .optional(),
  choices: z.array(choiceSchema).length(4),
  correctAnswer: z.enum(["A", "B", "C", "D"]),
  explanation: z.string().min(12),
  tags: z.array(z.string()).min(1)
});

export interface ValidationResult {
  valid: boolean;
  reasons: string[];
  estimatedDifficulty?: DifficultyBand;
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

  if (question.explanation.trim().split(/\s+/).length < 6) {
    reasons.push("Explanation should be substantial enough to support the answer.");
  }

  if (question.section === "math") {
    if (!/[0-9x=+\-/*^]/i.test(question.questionText) && !question.tags.some((tag) => /geometry|trigonometry|circle|triangle|angle/i.test(tag))) {
      reasons.push("Math questions should contain verifiable mathematical content.");
    }

    if (question.questionText.split(/\s+/).length < 10) {
      reasons.push("SAT math prompts should be fully formed and not overly short.");
    }
  }

  if (question.diagram?.svg && !question.diagram.svg.includes("<svg")) {
    reasons.push("Diagram SVG must contain a valid svg root.");
  }

  const estimatedDifficulty = estimateDifficulty(question);

  return {
    valid: reasons.length === 0,
    reasons,
    estimatedDifficulty
  };
}
