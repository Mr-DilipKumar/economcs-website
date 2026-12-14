import React, { Suspense } from "react";
import { CUETUGView } from "@/components/cuetUg/CUETUGView";

export const metadata = {
  title: "CUET UG Economics PYQs (COQP10-Aligned)",
  description:
    "Practice COQP10-aligned CUET UG Economics (309) PYQs organized by exam year (2026 live, 2025–2022 ready), paper shift, unit, and subtopic.",
};

export default function CUETUGPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full px-4 py-12 text-center text-sm text-slate-500">
          Loading CUET UG Economics COQP10 Question Bank...
        </div>
      }
    >
      <CUETUGView />
    </Suspense>
  );
}
