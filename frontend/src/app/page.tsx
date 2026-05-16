import { Header } from "@/components/Header";
import { IntakeForm } from "@/components/IntakeForm";

export default function Home() {
  return (
    <div className="min-h-full bg-gradient-to-b from-slate-50 via-white to-indigo-50/30">
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-10 text-center">
          <p className="mb-3 inline-flex rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700">
            AI Career Guidance
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Discover the career that fits you
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-600 leading-relaxed">
            Share your background and answer a few personalized questions.
            Our Gemini-powered counselor will recommend the right career path for you.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8">
          <h2 className="mb-6 text-lg font-semibold text-slate-900">
            Tell us about yourself
          </h2>
          <IntakeForm />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { step: "1", title: "Share profile", desc: "Education, skills, and interests" },
            { step: "2", title: "Answer questions", desc: "AI asks until it knows enough" },
            { step: "3", title: "Get results", desc: "Personalized career recommendation" },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-slate-200 bg-white/80 p-4 text-center"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                {item.step}
              </span>
              <h3 className="mt-2 font-medium text-slate-900">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
