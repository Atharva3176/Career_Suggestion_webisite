import Link from "next/link";
import type { AssessmentSessionDTO } from "@/types/assessment";

interface CareerResultsProps {
  session: AssessmentSessionDTO;
}

export function CareerResults({ session }: CareerResultsProps) {
  const rec = session.recommendation;
  if (!rec) {
    return (
      <p className="text-center text-slate-600">
        No recommendation found for this session.
      </p>
    );
  }

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 p-8 text-white shadow-xl">
        <p className="text-sm font-medium text-indigo-100">Best match for you</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{rec.primaryCareer}</h1>
        <div className="mt-4 flex items-center gap-3">
          <div className="text-4xl font-bold">{rec.matchScore}%</div>
          <span className="text-indigo-100">compatibility score</span>
        </div>
        <p className="mt-4 max-w-2xl text-indigo-50 leading-relaxed">{rec.summary}</p>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <ResultCard title="Alternative careers">
          <ul className="space-y-2">
            {rec.alternativeCareers.map((career) => (
              <li key={career} className="flex items-center gap-2 text-slate-700">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                {career}
              </li>
            ))}
          </ul>
        </ResultCard>

        <ResultCard title="Your strengths">
          <TagList items={rec.strengths} variant="success" />
        </ResultCard>

        <ResultCard title="Skills to develop">
          <TagList items={rec.skillGaps} variant="warning" />
        </ResultCard>

        <ResultCard title="Education path">
          <p className="text-slate-700 leading-relaxed">{rec.educationPath}</p>
        </ResultCard>
      </div>

      <ResultCard title="Next steps">
        <ol className="space-y-3">
          {rec.nextSteps.map((step, i) => (
            <li key={step} className="flex gap-3 text-slate-700">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                {i + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </ResultCard>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link
          href="/"
          className="rounded-xl bg-indigo-600 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-indigo-500"
        >
          Start new assessment
        </Link>
      </div>
    </div>
  );
}

function ResultCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-slate-900">{title}</h2>
      {children}
    </section>
  );
}

function TagList({
  items,
  variant,
}: {
  items: string[];
  variant: "success" | "warning";
}) {
  const colors =
    variant === "success"
      ? "bg-emerald-50 text-emerald-800 ring-emerald-200"
      : "bg-amber-50 text-amber-800 ring-amber-200";

  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className={`rounded-full px-3 py-1 text-sm ring-1 ${colors}`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}


