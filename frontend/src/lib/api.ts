import type { AssessmentSessionDTO, PersonalData } from "@/types/assessment";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

function apiUrl(path: string): string {
  return `${API_URL}${path}`;
}

async function handleResponse<T>(res: Response): Promise<T> {
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error ?? "Request failed");
  }
  return data as T;
}

export async function createSession(
  personalData: PersonalData
): Promise<AssessmentSessionDTO> {
  const res = await fetch(apiUrl("/api/sessions"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(personalData),
  });
  const data = await handleResponse<{ session: AssessmentSessionDTO }>(res);
  return data.session;
}

export async function getSession(id: string): Promise<AssessmentSessionDTO> {
  const res = await fetch(apiUrl(`/api/sessions/${id}`), {
    cache: "no-store",
  });
  const data = await handleResponse<{ session: AssessmentSessionDTO }>(res);
  return data.session;
}

export async function submitAnswer(
  sessionId: string,
  answer: string
): Promise<AssessmentSessionDTO> {
  const res = await fetch(apiUrl("/api/chat"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId, answer }),
  });
  const data = await handleResponse<{ session: AssessmentSessionDTO }>(res);
  return data.session;
}
