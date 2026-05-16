import type { AssessmentSessionDocument } from "../models/AssessmentSession.js";
import type { AssessmentSessionDTO } from "../types/assessment.js";

export function toSessionDTO(
  doc: AssessmentSessionDocument
): AssessmentSessionDTO {
  return {
    id: doc._id.toString(),
    personalData: doc.personalData,
    messages: doc.messages.map((m) => ({
      role: m.role as "assistant" | "user",
      content: m.content,
      createdAt: new Date(m.createdAt).toISOString(),
    })),
    status: doc.status as "questioning" | "complete",
    questionCount: doc.questionCount,
    recommendation: doc.recommendation ?? undefined,
    createdAt: doc.createdAt.toISOString(),
  };
}
