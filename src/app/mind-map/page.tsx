import React, { Suspense } from "react";
import { MindMapView } from "@/components/mindmap/MindMapView";

export const metadata = {
  title: "Preparation Mind Map",
  description:
    "Interactive 8-subject, 29-topic preparation mind map linking official NTA CUET PG Economics (COQP10) syllabus branches to all 525 PYQs (2022–2026) with recall checks.",
};

export default function MindMapPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full px-4 py-12 text-center text-sm text-slate-500 dark:text-slate-400">
          Loading COQP10 Preparation Mind Map...
        </div>
      }
    >
      <MindMapView />
    </Suspense>
  );
}
