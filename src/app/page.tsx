import React, { Suspense } from "react";
import { PYQArenaView } from "@/components/pyq/PYQArenaView";

export const metadata = {
  title: "CUET PG Economics · Practice and mock tests",
  description:
    "Practice all 525 official CUET PG Economics (COQP10) PYQs across 7 NTA papers (2022–2026) in timed CBT mode, topic & format drill, custom sprints, and Mistake Notebook.",
};

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="w-full px-4 py-12 text-center text-sm text-slate-500 dark:text-slate-400">
          Loading CUET PG COQP10 PYQ &amp; Mock Arena...
        </div>
      }
    >
      <PYQArenaView />
    </Suspense>
  );
}
