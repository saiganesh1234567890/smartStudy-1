import { DifficultyBand, GeneratedQuestionPayload } from "@/lib/types";

function estimateMathDifficulty(question: GeneratedQuestionPayload): DifficultyBand {
  const text = `${question.questionText} ${question.explanation}`.toLowerCase();
  const tags = question.tags.join(" ").toLowerCase();
  let score = 0;

  const stepSignals = [
    "if",
    "which of the following",
    "system",
    "equivalent",
    "rewrite",
    "determine",
    "for what value",
    "for which value",
    "what is the value"
  ];

  const mediumConceptSignals = [
    "function",
    "percent",
    "ratio",
    "probability",
    "quadratic",
    "exponential",
    "word problem",
    "data analysis",
    "scatterplot"
  ];

  const hardConceptSignals = [
    "parameter",
    "nonlinear",
    "composition",
    "rational",
    "radical",
    "circle",
    "triangle",
    "trigonometry",
    "angle",
    "proof",
    "infinitely many solutions"
  ];

  if (stepSignals.some((signal) => text.includes(signal))) score += 1;
  if (mediumConceptSignals.some((signal) => text.includes(signal) || tags.includes(signal))) score += 1;
  if (hardConceptSignals.some((signal) => text.includes(signal) || tags.includes(signal))) score += 2;
  if (question.questionText.split(/\s+/).length > 26) score += 1;
  if (question.diagram) score += 1;
  if (/constant|parameter|expression|equation.*equation|value of [a-z] in terms of/i.test(question.questionText)) score += 1;

  if (score <= 1) return "easy";
  if (score <= 3) return "medium";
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
