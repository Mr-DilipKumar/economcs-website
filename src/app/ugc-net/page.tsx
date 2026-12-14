import React, { Suspense } from "react";
import { UGCNETView } from "@/components/ugc/UGCNETView";

export const metadata = {
  title: "UGC NET Economics PYQs (COQP10-Aligned)",
  description:
    "Practice all 1,267 COQP10-aligned UGC NET Economics Paper 2 PYQs across 14 papers (2019–2026) and 73 syllabus subtopics.",
};

export default function UGCNETPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full px-4 py-12 text-center text-sm text-slate-500">
          Loading UGC NET Economics COQP10 Question Bank...
        </div>
      }
    >
      <UGCNETView />
    </Suspense>
  );
}
