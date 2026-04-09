import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "crypto";

import { validateGeneratedQuestion } from "@/lib/ai/validation";
import { mockQuestions } from "@/lib/mock-data/questions";
import { DifficultyBand, GeneratedQuestionPayload, QuestionRecord, Section, Subsection } from "@/lib/types";

interface GenerationInput {
  section: Section;
  subsection: Subsection;
  difficulty: DifficultyBand;
}

interface BatchGenerationInput extends GenerationInput {
  questionCount: number;
}

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-pro";
const GEMINI_FALLBACK_MODEL = process.env.GEMINI_FALLBACK_MODEL || "gemini-2.5-flash";
const GENERATION_CACHE_TTL_MS = 1000 * 60 * 10;
const GEMINI_RETRY_DELAYS_MS = [600, 1400];
const GEMINI_RATE_LIMIT_COOLDOWN_MS = 1000 * 60 * 2;
const CACHE_DIR = path.join(process.cwd(), ".smartstudy-store");
const CACHE_PATH = path.join(CACHE_DIR, "generation-cache.json");

interface CachedBatch {
  questions: QuestionRecord[];
  expiresAt: number;
}

const generationCache = new Map<string, CachedBatch>();
const rateLimitCooldowns = new Map<string, number>();

function buildDifficultyRubric(difficulty: DifficultyBand) {
  if (difficulty === "easy") {
    return "Easy SAT math questions should feel direct, usually 1 to 2 clean steps, low abstraction, low trap density, and limited translation from words to algebra.";
  }

  if (difficulty === "medium") {
    return "Medium SAT math questions should usually require 2 to 3 reasoning steps, some translation or algebraic manipulation, and plausible distractors based on common student mistakes.";
  }

  return "Hard SAT math questions should require multi-step reasoning, tighter algebraic control, stronger abstraction, or subtler trap answers. Hard questions may involve parameter reasoning, non-obvious setup, or layered geometry/trigonometry relationships.";
}

function buildReadingDifficultyRubric(difficulty: DifficultyBand) {
  if (difficulty === "easy") {
    return "Easy SAT reading questions should be direct, with clearer evidence, shorter passages, and answer choices that are distinguishable without deep inference.";
  }

  if (difficulty === "medium") {
    return "Medium SAT reading questions should involve moderate inference, careful wording, and plausible distractors that partially match the passage but miss the author's meaning.";
  }

  return "Hard SAT reading questions should require deeper inference, stronger attention to wording, more subtle distinctions between answer choices, or more nuanced author-purpose and craft analysis.";
}

function buildMathPrompt(input: BatchGenerationInput) {
  return [
    `Generate ${input.questionCount} original digital-SAT-style math questions in strict JSON array format.`,
    "You are writing polished SAT-style math practice for a high-quality study platform.",
    "Do not copy, paraphrase, remix, or closely imitate copyrighted College Board questions.",
    "Create fully original questions that only match the SAT in structure, pacing, skill profile, and difficulty feel.",
    "Target section: math.",
    `Target subsection: ${input.subsection}.`,
    `Requested difficulty band: ${input.difficulty}.`,
    `Requested score band: ${input.difficulty}. Questions must genuinely fit this band, not merely claim to fit it.`,
    buildDifficultyRubric(input.difficulty),
    "Make the questions feel like strong digital SAT math items: concise wording, careful setup, plausible distractors, and realistic SAT-style reasoning.",
    "Distractors must reflect believable student mistakes such as sign errors, wrong substitution, solving for the wrong quantity, misreading units, or overgeneralizing a pattern.",
    "Do not produce trick questions that are ambiguous or rely on hidden assumptions.",
    "Do not make hard questions hard only because they are verbose. Hard questions should be hard because the reasoning is deeper, the setup is less obvious, or the algebraic control is tighter.",
    "Easy questions should still feel authentic, but should usually require 1 to 2 direct steps.",
    "Medium questions should usually require 2 to 3 meaningful steps with moderate abstraction.",
    "Hard questions should often require multi-step reasoning, parameter thinking, function interpretation, geometry/trigonometry relationships, or a non-obvious setup.",
    "Vary the question forms across the batch. Do not repeat the same template with different numbers.",
    "Vary the correct answer positions. Do not keep placing the correct answer in the same slot.",
    "Exactly 4 answer choices labeled A, B, C, D.",
    "Exactly 1 correct answer.",
    "Every explanation must be accurate, concise, and clearly justify why the correct answer is right.",
    "If a diagram materially improves the problem, include a clean SVG diagram. If not, set diagram to null.",
    "If the subsection is geometry-trigonometry, include a diagram whenever the problem depends on a figure, shape, angle relationship, or geometric configuration. Geometry/trigonometry figure-based questions should not be returned without a diagram.",
    "SVG diagrams must be static, self-contained, and safe: no scripts, no animation, no foreignObject, no external assets.",
    "If you include a diagram, make it clear and SAT-like: simple geometry figures, labels, axes, or measurement marks only.",
    "Return each question with fields: id, section, subsection, difficulty, questionText, passage, diagram, choices, correctAnswer, explanation, tags.",
    "diagram must be either null or an object with alt and svg.",
    "passage should be null for math unless a short context block is truly needed.",
    "tags should be specific and useful, such as algebra, linear equations, quadratic functions, circle geometry, right triangles, systems, percentages, unit conversion, or exponential growth.",
    "Return only the JSON array and nothing else."
  ].join("\n");
}

function buildReadingPrompt(input: BatchGenerationInput) {
  return [
    `Generate ${input.questionCount} original digital-SAT-style reading questions in strict JSON array format.`,
    "You are writing polished SAT-style reading and language practice for a high-quality study platform.",
    "Do not copy, paraphrase, remix, or closely imitate copyrighted College Board questions.",
    "Create fully original questions that match the SAT in structure, pacing, and difficulty feel.",
    "Target section: reading.",
    `Target subsection: ${input.subsection}.`,
    `Requested difficulty band: ${input.difficulty}.`,
    `Requested score band: ${input.difficulty}. Questions must genuinely fit this band, not merely claim to fit it.`,
    buildReadingDifficultyRubric(input.difficulty),
    "Each question should feel like a real SAT reading or writing prompt with concise, credible wording and realistic answer choices.",
    "Use short original passages or sentence-level editing prompts when appropriate for the subsection.",
    "For information-ideas, focus on central idea, supporting detail, inference, or command of evidence.",
    "For craft-structure, focus on word meaning in context, tone, function, or rhetorical purpose.",
    "For expression-of-ideas, focus on transitions, organization, or sentence combination.",
    "For standard-english-conventions, focus on grammar, punctuation, concision, and sentence structure.",
    "Distractors must be plausible and should fail in realistic ways, not obviously.",
    "Exactly 4 answer choices labeled A, B, C, D.",
    "Exactly 1 correct answer.",
    "Every explanation must be accurate, concise, and clearly justify why the correct answer is right.",
    "Do not include diagrams for reading questions. Set diagram to null.",
    "Return each question with fields: id, section, subsection, difficulty, questionText, passage, diagram, choices, correctAnswer, explanation, tags.",
    "passage should usually be non-null for reading questions unless the subsection naturally fits a sentence-editing prompt.",
    "tags should be specific and useful, such as central idea, inference, word in context, transition, revision, punctuation, concision, or sentence structure.",
    "Return only the JSON array and nothing else."
  ].join("\n");
}

function buildPrompt(input: BatchGenerationInput) {
  return input.section === "math" ? buildMathPrompt(input) : buildReadingPrompt(input);
}

function getCacheKey(input: BatchGenerationInput) {
  return [input.section, input.subsection, input.difficulty, input.questionCount].join("::");
}

async function ensureCacheStore() {
  await mkdir(CACHE_DIR, { recursive: true });

  try {
    await readFile(CACHE_PATH, "utf8");
  } catch {
    await writeFile(CACHE_PATH, JSON.stringify({}), "utf8");
  }
}

async function readPersistentCache() {
  await ensureCacheStore();

  try {
    const raw = await readFile(CACHE_PATH, "utf8");
    return JSON.parse(raw) as Record<string, CachedBatch>;
  } catch {
    return {};
  }
}

async function writePersistentCache(cache: Record<string, CachedBatch>) {
  await ensureCacheStore();
  await writeFile(CACHE_PATH, JSON.stringify(cache, null, 2), "utf8");
}

async function getCachedBatch(cacheKey: string) {
  const inMemory = generationCache.get(cacheKey);
  if (inMemory) {
    return inMemory;
  }

  const persistent = await readPersistentCache();
  const cached = persistent[cacheKey];
  if (cached) {
    generationCache.set(cacheKey, cached);
  }

  return cached ?? null;
}

async function setCachedBatch(cacheKey: string, batch: CachedBatch) {
  generationCache.set(cacheKey, batch);
  const persistent = await readPersistentCache();
  persistent[cacheKey] = batch;
  await writePersistentCache(persistent);
}

function extractJsonArray(raw: string) {
  const trimmed = raw.trim();

  if (trimmed.startsWith("```")) {
    const withoutFence = trimmed.replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
    return withoutFence;
  }

  const firstBracket = trimmed.indexOf("[");
  const lastBracket = trimmed.lastIndexOf("]");
  if (firstBracket !== -1 && lastBracket !== -1 && lastBracket > firstBracket) {
    return trimmed.slice(firstBracket, lastBracket + 1);
  }

  return trimmed;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function geminiSchema() {
  return {
    type: "ARRAY",
    items: {
      type: "OBJECT",
      properties: {
        id: { type: "STRING" },
        section: { type: "STRING", enum: ["math", "reading"] },
        subsection: { type: "STRING" },
        difficulty: { type: "STRING", enum: ["easy", "medium", "hard"] },
        questionText: { type: "STRING" },
        passage: { type: "STRING", nullable: true },
        diagram: {
          type: "OBJECT",
          nullable: true,
          properties: {
            alt: { type: "STRING" },
            svg: { type: "STRING" }
          },
          propertyOrdering: ["alt", "svg"]
        },
        choices: {
          type: "ARRAY",
          minItems: 4,
          maxItems: 4,
          items: {
            type: "OBJECT",
            properties: {
              label: { type: "STRING", enum: ["A", "B", "C", "D"] },
              text: { type: "STRING" }
            },
            propertyOrdering: ["label", "text"]
          }
        },
        correctAnswer: { type: "STRING", enum: ["A", "B", "C", "D"] },
        explanation: { type: "STRING" },
        tags: {
          type: "ARRAY",
          items: { type: "STRING" }
        }
      },
      propertyOrdering: [
        "id",
        "section",
        "subsection",
        "difficulty",
        "questionText",
        "passage",
        "diagram",
        "choices",
        "correctAnswer",
        "explanation",
        "tags"
      ]
    }
  };
}

async function requestGemini(
  input: BatchGenerationInput,
  useSchema: boolean,
  model: string
): Promise<{ questions: GeneratedQuestionPayload[] | null; rateLimited?: boolean }> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return { questions: null };
  }

  const cooldownUntil = rateLimitCooldowns.get(model) ?? 0;
  if (cooldownUntil > Date.now()) {
    console.warn(`Skipping Gemini request for ${model} during cooldown window.`);
    return { questions: null, rateLimited: true };
  }

  for (let attempt = 0; attempt <= GEMINI_RETRY_DELAYS_MS.length; attempt += 1) {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: buildPrompt(input) }]
          }
        ],
        generationConfig: {
          temperature: 0.9,
          responseMimeType: "application/json",
          ...(useSchema ? { responseSchema: geminiSchema() } : {})
        }
      })
    });

    if (!response.ok) {
      const shouldRetry = response.status === 503 && attempt < GEMINI_RETRY_DELAYS_MS.length;
      console.error(`Gemini request failed for ${model}`, response.status, response.statusText, shouldRetry ? `(retry ${attempt + 1})` : "");

      if (shouldRetry) {
        await sleep(GEMINI_RETRY_DELAYS_MS[attempt]);
        continue;
      }

      if (response.status === 429) {
        rateLimitCooldowns.set(model, Date.now() + GEMINI_RATE_LIMIT_COOLDOWN_MS);
      }

      return { questions: null, rateLimited: response.status === 429 };
    }

    const payload = await response.json();
    const raw = payload.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || "").join("") || null;
    if (!raw) {
      console.error("Gemini response missing text content", payload);
      return { questions: null };
    }

    try {
      const parsed = JSON.parse(extractJsonArray(raw)) as GeneratedQuestionPayload[];
      return {
        questions: parsed.map((question) => ({
          ...question,
          requestedDifficulty: input.difficulty
        }))
      };
    } catch (error) {
      console.error("Gemini JSON parse failed", error, raw);
      return { questions: null };
    }
  }

  return { questions: null };
}

async function generateWithGemini(input: BatchGenerationInput): Promise<GeneratedQuestionPayload[] | null> {
  const modelsToTry = Array.from(new Set([GEMINI_MODEL, GEMINI_FALLBACK_MODEL].filter(Boolean)));

  for (const model of modelsToTry) {
    const firstAttempt = await requestGemini(input, true, model);
    if (firstAttempt.questions?.length) {
      return firstAttempt.questions;
    }

    if (firstAttempt.rateLimited) {
      continue;
    }

    const secondAttempt = await requestGemini(input, false, model);
    if (secondAttempt.questions?.length) {
      return secondAttempt.questions;
    }
  }

  return null;
}

async function generateWithOpenAI(input: BatchGenerationInput): Promise<GeneratedQuestionPayload[] | null> {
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
          name: "sat_math_question_batch",
          schema: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              properties: {
                id: { type: "string" },
                section: { type: "string", enum: ["math"] },
                subsection: { type: "string" },
                difficulty: { type: "string", enum: ["easy", "medium", "hard"] },
                questionText: { type: "string" },
                passage: { type: ["string", "null"] },
                diagram: {
                  anyOf: [
                    { type: "null" },
                    {
                      type: "object",
                      additionalProperties: false,
                      properties: {
                        alt: { type: "string" },
                        svg: { type: "string" }
                      },
                      required: ["alt", "svg"]
                    }
                  ]
                },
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
                "diagram",
                "choices",
                "correctAnswer",
                "explanation",
                "tags"
              ]
            }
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

  const parsed = JSON.parse(raw) as GeneratedQuestionPayload[];
  return parsed.map((question) => ({
    ...question,
    requestedDifficulty: input.difficulty
  }));
}

function sanitizeDiagramSvg(svg: string) {
  const trimmed = svg.trim();
  if (!trimmed.startsWith("<svg") || !trimmed.endsWith("</svg>")) {
    return null;
  }

  if (/<script|foreignObject|iframe|object|embed/i.test(trimmed)) {
    return null;
  }

  if (/\son[a-z]+\s*=/i.test(trimmed)) {
    return null;
  }

  return trimmed;
}

function normalizeGeneratedQuestion(input: GenerationInput, question: GeneratedQuestionPayload): GeneratedQuestionPayload {
  return {
    ...question,
    id: question.id || randomUUID(),
    section: input.section,
    subsection: input.subsection,
    requestedDifficulty: input.difficulty,
    passage: question.passage ?? null,
    diagram: question.diagram?.svg
      ? {
          alt: question.diagram.alt || "Question diagram",
          svg: sanitizeDiagramSvg(question.diagram.svg) || ""
        }
      : null,
    tags: question.tags?.length ? question.tags : [input.subsection, input.difficulty]
  };
}

function fallbackTemplate(input: GenerationInput, count: number): QuestionRecord[] {
  const filtered = mockQuestions.filter(
    (question) =>
      question.section === input.section &&
      question.subsection === input.subsection &&
      question.difficulty === input.difficulty
  );

  const sectionFallback = mockQuestions.filter((question) => question.section === input.section);
  const pool = [...filtered, ...sectionFallback];

  if (!pool.length) {
    return [];
  }

  return Array.from({ length: count }, (_, index) => {
    const base = pool[index % pool.length];
    return {
      ...base,
      id: `${base.id}-${randomUUID()}`,
      requestedDifficulty: input.difficulty,
      diagram: base.diagram ?? null
    };
  });
}

export async function generateSatQuestion(input: GenerationInput, attempts = 3): Promise<GeneratedQuestionPayload> {
  const batch = await generateSatQuestionBatch({ ...input, questionCount: 1 }, attempts);
  return batch[0];
}

export async function generateSatQuestionBatch(input: BatchGenerationInput, attempts = 3): Promise<QuestionRecord[]> {
  const cacheKey = getCacheKey(input);
  const cachedBatch = await getCachedBatch(cacheKey);
  if (cachedBatch && cachedBatch.expiresAt > Date.now()) {
    return cachedBatch.questions.map((question) => ({
      ...question,
      id: `${question.id}-${randomUUID()}`
    }));
  }

  const accepted: QuestionRecord[] = [];
  const seenFingerprints = new Set<string>();

  for (let attempt = 0; attempt < Math.min(attempts, 1) && accepted.length < input.questionCount; attempt += 1) {
    const neededCount = input.questionCount - accepted.length;
    const generatedBatch =
      (await generateWithGemini({ ...input, questionCount: neededCount })) ||
      (await generateWithOpenAI({ ...input, questionCount: neededCount })) ||
      [];

    for (const candidate of generatedBatch) {
      const normalized = normalizeGeneratedQuestion(input, candidate);
      const validation = validateGeneratedQuestion(normalized);
      const fingerprint = `${normalized.questionText.trim().toLowerCase()}::${normalized.correctAnswer}`;

      if (!validation.valid || seenFingerprints.has(fingerprint)) {
        if (!validation.valid) {
          console.error("Generated SAT math question rejected", validation.reasons, normalized.questionText);
        }
        continue;
      }

      accepted.push({
        ...normalized,
        difficulty: validation.estimatedDifficulty ?? normalized.difficulty,
        diagram: normalized.diagram?.svg ? normalized.diagram : null
      });
      seenFingerprints.add(fingerprint);

      if (accepted.length >= input.questionCount) {
        break;
      }
    }
  }

  if (accepted.length >= input.questionCount) {
    const result = accepted.slice(0, input.questionCount);
    await setCachedBatch(cacheKey, {
      questions: result,
      expiresAt: Date.now() + GENERATION_CACHE_TTL_MS
    });
    return result;
  }

  if (cachedBatch?.questions?.length) {
    return cachedBatch.questions.slice(0, input.questionCount).map((question) => ({
      ...question,
      id: `${question.id}-${randomUUID()}`
    }));
  }

  return [...accepted, ...fallbackTemplate(input, input.questionCount - accepted.length)].slice(0, input.questionCount);
}

export function getGenerationNotes() {
  return {
    provider: process.env.GEMINI_API_KEY ? "Gemini-first batch generation" : process.env.OPENAI_API_KEY ? "OpenAI fallback batch generation" : "Mock fallback only",
    validation: "Questions are validated for structure, difficulty fit, uniqueness, and safe diagram SVG before use.",
    fallback: "If live generation or validation fails, SmartStudy falls back to original in-repo mock questions."
  };
}
