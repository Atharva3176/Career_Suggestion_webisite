import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { CareerResults } from "@/components/CareerResults";
import { getSession } from "@/lib/api";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function ResultsPage({ params }: PageProps) {
  const { id } = await params;

  let session;
  try {
    session = await getSession(id);
  } catch {
    notFound();
  }

  if (session.status !== "complete" || !session.recommendation) {
    return (
      <div className="min-h-full bg-slate-50">
        <Header />
        <main className="mx-auto max-w-lg px-4 py-16 text-center">
          <p className="text-slate-600">This assessment is not complete yet.</p>
          <Link
            href={`/assessment/${id}`}
            className="mt-4 inline-block text-indigo-600 hover:underline"
          >
            Continue assessment
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-gradient-to-b from-slate-50 to-indigo-50/20">
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <p className="mb-2 text-center text-sm text-slate-500">
          Results for {session.personalData.fullName}
        </p>
        <CareerResults session={session} />
      </main>
    </div>
  );
}
