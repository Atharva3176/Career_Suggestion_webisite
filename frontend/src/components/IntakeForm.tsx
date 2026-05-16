"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { createSession } from "@/lib/api";
import type { PersonalData } from "@/types/assessment";

const initial: PersonalData = {
  fullName: "",
  age: 18,
  education: "",
  currentStatus: "",
  interests: "",
  skills: "",
  location: "",
  workPreference: "",
};

export function IntakeForm() {
  const router = useRouter();
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function update<K extends keyof PersonalData>(key: K, value: PersonalData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = {
        ...form,
        age: Number(form.age),
        location: form.location?.trim() || undefined,
        workPreference: form.workPreference?.trim() || undefined,
      };

      const session = await createSession(payload);
      router.push(`/assessment/${session.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" required>
          <input
            className={inputClass}
            value={form.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            placeholder="Jane Doe"
            required
          />
        </Field>
        <Field label="Age" required>
          <input
            type="number"
            min={14}
            max={100}
            className={inputClass}
            value={form.age}
            onChange={(e) => update("age", Number(e.target.value))}
            required
          />
        </Field>
      </div>

      <Field label="Highest education" required>
        <input
          className={inputClass}
          value={form.education}
          onChange={(e) => update("education", e.target.value)}
          placeholder="B.Sc. Computer Science, High School, etc."
          required
        />
      </Field>

      <Field label="Current status" required>
        <select
          className={inputClass}
          value={form.currentStatus}
          onChange={(e) => update("currentStatus", e.target.value)}
          required
        >
          <option value="">Select...</option>
          <option value="Student">Student</option>
          <option value="Employed">Employed</option>
          <option value="Unemployed">Unemployed / seeking work</option>
          <option value="Career change">Career change</option>
          <option value="Freelancer">Freelancer</option>
        </select>
      </Field>

      <Field label="Interests & passions" required>
        <textarea
          className={inputClass}
          rows={3}
          value={form.interests}
          onChange={(e) => update("interests", e.target.value)}
          placeholder="Technology, helping people, design, science..."
          required
        />
      </Field>

      <Field label="Skills & experience" required>
        <textarea
          className={inputClass}
          rows={3}
          value={form.skills}
          onChange={(e) => update("skills", e.target.value)}
          placeholder="Programming, communication, leadership..."
          required
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Location (optional)">
          <input
            className={inputClass}
            value={form.location}
            onChange={(e) => update("location", e.target.value)}
            placeholder="City, Country"
          />
        </Field>
        <Field label="Work preference (optional)">
          <select
            className={inputClass}
            value={form.workPreference}
            onChange={(e) => update("workPreference", e.target.value)}
          >
            <option value="">Select...</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
            <option value="Flexible">Flexible</option>
          </select>
        </Field>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:from-indigo-500 hover:to-violet-500 disabled:opacity-60"
      >
        {loading ? "Starting assessment..." : "Start career assessment"}
      </button>
    </form>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-slate-700">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100";
