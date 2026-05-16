import { notFound, redirect } from "next/navigation";
import { Header } from "@/components/Header";
import { ChatAssessment } from "@/components/ChatAssessment";
import { getSession } from "@/lib/api";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AssessmentPage({ params }: PageProps) {
  const { id } = await params;

  let session;
  try {
    session = await getSession(id);
  } catch {
    notFound();
  }

  if (session.status === "complete") {
    redirect(`/results/${id}`);
  }

  return (
    <div className="min-h-full bg-gradient-to-b from-slate-50 to-white">
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Career assessment</h1>
          <p className="mt-1 text-slate-600">
            Answer each question thoughtfully. The AI will stop when it has enough information.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
          <ChatAssessment sessionId={id} initialSession={session} />
        </div>
      </main>
    </div>
  );
}
