import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from "zod";
import type {
  CareerRecommendation,
  ChatMessage,
  GeminiResponse,
  PersonalData,
} from "../types/assessment.js";

const recommendationSchema = z.object({
  primaryCareer: z.string(),
  matchScore: z.number().min(0).max(100),
  summary: z.string(),
  alternativeCareers: z.array(z.string()),
  strengths: z.array(z.string()),
  skillGaps: z.array(z.string()),
  nextSteps: z.array(z.string()),
  educationPath: z.string(),
});

const questionSchema = z.object({
  type: z.literal("question"),
  message: z.string().min(1),
});

const completeSchema = z.object({
  type: z.literal("complete"),
  recommendation: recommendationSchema,
});

const responseSchema = z.discriminatedUnion("type", [
  questionSchema,
  completeSchema,
]);

function getModel() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined in environment variables");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  return genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL ?? "gemini-2.0-flash",
    generationConfig: {
      temperature: 0.7,
      responseMimeType: "application/json",
    },
  });
}

function buildSystemPrompt(questionCount: number): string {
  const mustComplete = questionCount >= 8;

  return `You are an expert career counselor AI. Your job is to help users find the right career path.

RULES:
1. Ask ONE clear, focused follow-up question at a time to learn more about the user.
2. You must ask at least 3 follow-up questions before recommending a career (current count: ${questionCount}).
3. Ask at most 8 follow-up questions total.${mustComplete ? " You have reached the limit — you MUST respond with type \"complete\" now." : ""}
4. Only set type to "complete" when you have enough information for a confident recommendation.
5. Base recommendations on the user's education, skills, interests, personality signals from answers, and practical constraints (location, work preference).
6. Be encouraging, specific, and realistic. Avoid generic advice.

RESPONSE FORMAT — return ONLY valid JSON, no markdown:
- While still gathering info: {"type":"question","message":"Your single question here"}
- When ready to recommend: {"type":"complete","recommendation":{"primaryCareer":"...","matchScore":85,"summary":"2-3 sentences","alternativeCareers":["...","..."],"strengths":["..."],"skillGaps":["..."],"nextSteps":["..."],"educationPath":"..."}}`;
}

function formatConversation(
  personalData: PersonalData,
  messages: ChatMessage[]
): string {
  const profile = `
USER PROFILE:
- Name: ${personalData.fullName}
- Age: ${personalData.age}
- Education: ${personalData.education}
- Current status: ${personalData.currentStatus}
- Interests: ${personalData.interests}
- Skills: ${personalData.skills}
- Location: ${personalData.location ?? "Not specified"}
- Work preference: ${personalData.workPreference ?? "Not specified"}
`;

  const history =
    messages.length === 0
      ? "No follow-up conversation yet. Ask the first targeted question."
      : messages
          .map((m) => `${m.role.toUpperCase()}: ${m.content}`)
          .join("\n");

  return `${profile}\n\nCONVERSATION:\n${history}`;
}

function extractJson(text: string): string {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenced) {
    return fenced[1].trim();
  }
  return trimmed;
}

export async function getCareerGuidance(
  personalData: PersonalData,
  messages: ChatMessage[],
  questionCount: number
): Promise<GeminiResponse> {
  const model = getModel();
  const prompt = `${buildSystemPrompt(questionCount)}\n\n${formatConversation(personalData, messages)}\n\nRespond with JSON only.`;

  const result = await model.generateContent(prompt);
  const raw = result.response.text();
  const parsed = JSON.parse(extractJson(raw));
  const validated = responseSchema.parse(parsed);

  if (validated.type === "complete") {
    return {
      type: "complete",
      recommendation: validated.recommendation as CareerRecommendation,
    };
  }

  return {
    type: "question",
    message: validated.message,
  };
}
