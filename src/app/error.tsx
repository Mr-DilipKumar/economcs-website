"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Home, RotateCcw, Trash2 } from "lucide-react";
import { STORAGE_KEY } from "@/lib/storage";

export default function GlobalErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("EconPrep runtime boundary caught error:", error);
  }, [error]);

  const handleResetStorageAndReload = () => {
    try {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage access errors in restricted modes
    }
    window.location.href = "/";
  };

  return (
    <div className="mx-auto flex min-h-[65vh] w-full max-w-2xl items-center justify-center px-4 py-12">
      <div className="w-full rounded-2xl border border-rose-200 bg-white p-6 shadow-sm sm:p-8 dark:border-rose-900/70 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300">
            <AlertTriangle className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Something went wrong in PYQ Arena
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              An unexpected error interrupted rendering. You can retry immediately, reload fresh assets, or reset local progress if cached browser data is stale.
            </p>
          </div>
        </div>

        {error?.message && (
          <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-xs break-words text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
            {error.message}
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Try Again
          </button>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Reload Page
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-zinc-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Home className="h-3.5 w-3.5" />
            PYQ Arena Home
          </Link>
          <button
            type="button"
            onClick={handleResetStorageAndReload}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:bg-rose-950/70"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Reset Browser Data
          </button>
        </div>
      </div>
    </div>
  );
}
