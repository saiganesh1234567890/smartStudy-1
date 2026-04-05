import { DifficultyBand, GeneratedQuestionPayload } from "@/lib/types";

function estimateMathDifficulty(question: GeneratedQuestionPayload): DifficultyBand {
  const text = question.questionText.toLowerCase();
  const tags = question.tags.join(" ").toLowerCase();
  let score = 0;

  if (text.includes("if") || text.includes("what is the value") || text.includes("system")) score += 1;
  if (text.includes("percent") || text.includes("ratio") || text.includes("function")) score += 1;
  if (text.includes("quadratic") || tags.includes("quadratic") || tags.includes("trigonometry")) score += 1;
  if (text.split(" ").length > 20) score += 1;

  if (score <= 1) return "easy";
  if (score === 2) return "medium";
  return "hard";
}

function estimateReadingDifficulty(question: GeneratedQuestionPayload): DifficultyBand {
  const passageLength = question.passage ? question.passage.split(" ").length : 0;
  const promptLength = question.questionText.split(" ").length;
  const choiceLength = question.choices.reduce((sum, choice) => sum + choice.text.split(" ").length, 0) / 4;

  let score = 0;
  if (passageLength > 28) score += 1;
  if (promptLength > 14) score += 1;
  if (choiceLength > 8) score += 1;
  if (question.tags.some((tag) => ["inference", "subtlety", "author craft"].includes(tag.toLowerCase()))) score += 1;

  if (score <= 1) return "easy";
  if (score === 2) return "medium";
  return "hard";
}

export function estimateDifficulty(question: GeneratedQuestionPayload): DifficultyBand {
  return question.section === "math" ? estimateMathDifficulty(question) : estimateReadingDifficulty(question);
}
