export type SessionStatus = "questioning" | "complete";

export interface PersonalData {
  fullName: string;
  age: number;
  education: string;
  currentStatus: string;
  interests: string;
  skills: string;
  location?: string;
  workPreference?: string;
}

export interface ChatMessage {
  role: "assistant" | "user";
  content: string;
  createdAt: string;
}

export interface CareerRecommendation {
  primaryCareer: string;
  matchScore: number;
  summary: string;
  alternativeCareers: string[];
  strengths: string[];
  skillGaps: string[];
  nextSteps: string[];
  educationPath: string;
}

export interface GeminiQuestionResponse {
  type: "question";
  message: string;
}

export interface GeminiCompleteResponse {
  type: "complete";
  recommendation: CareerRecommendation;
}

export type GeminiResponse = GeminiQuestionResponse | GeminiCompleteResponse;

export interface AssessmentSessionDTO {
  id: string;
  personalData: PersonalData;
  messages: ChatMessage[];
  status: SessionStatus;
  questionCount: number;
  recommendation?: CareerRecommendation;
  createdAt: string;
}
