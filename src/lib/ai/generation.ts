import { randomUUID } from "crypto";

import { validateGeneratedQuestion } from "@/lib/ai/validation";
import { mockQuestions } from "@/lib/mock-data/questions";
import { DifficultyBand, GeneratedQuestionPayload, Section, Subsection } from "@/lib/types";

interface GenerationInput {
  section: Section;
  subsection: Subsection;
  difficulty: DifficultyBand;
}

function buildPrompt(input: GenerationInput) {
  return [
    "Generate one original SAT-style question in JSON.",
    "Avoid copyrighted or scraped material.",
    "Return fields: id, section, subsection, difficulty, questionText, passage, choices, correctAnswer, explanation, tags.",
    "Use exactly four answer choices labeled A-D.",
    "Requested section: " + input.section,
    "Requested subsection: " + input.subsection,
    "Requested difficulty: " + input.difficulty
  ].join("\n");
}

async function generateWithOpenAI(input: GenerationInput): Promise<GeneratedQuestionPayload | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + apiKey
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      input: buildPrompt(input),
      text: {
        format: {
          type: "json_schema",
          name: "sat_question",
          schema: {
            type: "object",
            additionalProperties: false,
            properties: {
              id: { type: "string" },
              section: { type: "string", enum: ["math", "reading"] },
              subsection: { type: "string" },
              difficulty: { type: "string", enum: ["easy", "medium", "hard"] },
              questionText: { type: "string" },
              passage: { type: ["string", "null"] },
              choices: {
                type: "array",
                minItems: 4,
                maxItems: 4,
                items: {
                  type: "object",
                  additionalProperties: false,
                  properties: {
                    label: { type: "string", enum: ["A", "B", "C", "D"] },
                    text: { type: "string" }
                  },
                  required: ["label", "text"]
                }
              },
              correctAnswer: { type: "string", enum: ["A", "B", "C", "D"] },
              explanation: { type: "string" },
              tags: { type: "array", items: { type: "string" } }
            },
            required: [
              "id",
              "section",
              "subsection",
              "difficulty",
              "questionText",
              "passage",
              "choices",
              "correctAnswer",
              "explanation",
              "tags"
            ]
          }
        }
      }
    })
  });

  if (!response.ok) {
    return null;
  }

  const payload = await response.json();
  const raw = payload.output?.[0]?.content?.[0]?.text;
  if (!raw) {
    return null;
  }

  const parsed = JSON.parse(raw) as GeneratedQuestionPayload;
  parsed.requestedDifficulty = input.difficulty;
  return parsed;
}

function fallbackTemplate(input: GenerationInput): GeneratedQuestionPayload {
  const base = mockQuestions.find(
    (question) =>
      question.section === input.section &&
      question.subsection === input.subsection &&
      question.difficulty === input.difficulty
  ) || mockQuestions[0];

  return {
    ...base,
    id: randomUUID(),
    requestedDifficulty: input.difficulty
  };
}

export async function generateSatQuestion(input: GenerationInput, attempts = 3): Promise<GeneratedQuestionPayload> {
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    const candidate = (await generateWithOpenAI(input)) || fallbackTemplate(input);
    const validation = validateGeneratedQuestion(candidate);

    if (validation.valid) {
      return {
        ...candidate,
        difficulty: validation.estimatedDifficulty as DifficultyBand
      };
    }
  }

  return fallbackTemplate(input);
}

export function getGenerationNotes() {
  return {
    prompt: "Original SAT-style question generation plugs in through generateWithOpenAI().",
    validation: "Generated questions are screened by validateGeneratedQuestion() before being used.",
    fallback: "If generation or validation fails, the app falls back to original in-repo mock questions."
  };
}
