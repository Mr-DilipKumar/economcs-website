import Link from "next/link";
import { Award, Compass } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[65vh] w-full max-w-xl items-center justify-center px-4 py-12">
      <div className="w-full rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
          <Compass className="h-5 w-5" />
        </div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
          Page moved to PYQ Arena
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          EconPrep is now streamlined around the PYQ Arena with all 525 official CUET PG COQP10 questions, CBT mocks, step-by-step solutions, and Show Answer controls.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            <Award className="h-4 w-4" />
            Open PYQ Arena
          </Link>
        </div>
      </div>
    </div>
  );
}
