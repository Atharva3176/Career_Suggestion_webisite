"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useRef, useState } from "react";
import { submitAnswer } from "@/lib/api";
import type { AssessmentSessionDTO } from "@/types/assessment";

interface ChatAssessmentProps {
  sessionId: string;
  initialSession: AssessmentSessionDTO;
}

export function ChatAssessment({ sessionId, initialSession }: ChatAssessmentProps) {
  const router = useRouter();
  const bottomRef = useRef<HTMLDivElement>(null);
  const [session, setSession] = useState(initialSession);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (session.status === "complete") {
      router.replace(`/results/${sessionId}`);
    }
  }, [session.status, sessionId, router]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [session.messages]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!answer.trim() || loading) return;

    setLoading(true);
    setError("");

    try {
      const updated = await submitAnswer(sessionId, answer.trim());
      setSession(updated);
      setAnswer("");

      if (updated.status === "complete") {
        router.push(`/results/${sessionId}`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const progress = Math.min((session.questionCount / 8) * 100, 100);

  return (
    <div className="flex h-full flex-col">
      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between text-sm text-slate-600">
          <span>Question {session.questionCount} of up to 8</span>
          <span>{session.personalData.fullName}</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="min-h-[320px] max-h-[50vh] flex-1 space-y-4 overflow-y-auto rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
        {session.messages.map((msg, i) => (
          <div
            key={`${msg.createdAt}-${i}`}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-slate-800 shadow-sm ring-1 ring-slate-200"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="rounded-2xl bg-white px-4 py-3 text-sm text-slate-500 shadow-sm ring-1 ring-slate-200">
              Thinking...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <textarea
          className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          rows={3}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type your answer here..."
          disabled={loading}
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={loading || !answer.trim()}
          className="w-full rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-50"
        >
          {loading ? "Sending..." : "Submit answer"}
        </button>
      </form>
    </div>
  );
}
