import React, { Suspense } from "react";
import { PYQArenaView } from "@/components/pyq/PYQArenaView";

export const metadata = {
  title: "PYQ & NTA Mock Arena",
  description:
    "Practice all 525 official CUET PG Economics (COQP10) PYQs across 7 papers (2022–2026) in timed NTA CBT mode, topic drill, and Topper's Mistake Notebook.",
};

export default function PYQArenaPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full px-4 py-12 text-center text-sm text-slate-500">
          Loading CUET PG COQP10 PYQ &amp; Mock Arena...
        </div>
      }
    >
      <PYQArenaView />
    </Suspense>
  );
}
