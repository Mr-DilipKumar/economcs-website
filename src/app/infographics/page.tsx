import React, { Suspense } from "react";
import { InfographicsView } from "@/components/infographics/InfographicsView";

export const metadata = {
  title: "Infographics & Visual Notes",
  description:
    "Upload custom economics infographics, paste revision screenshots (Ctrl+V), attach Markdown/LaTeX study notes, and explore built-in high-yield COQP10 & UGC NET visual blueprints.",
};

export default function InfographicsPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full px-4 py-12 text-center text-sm text-slate-500 dark:text-slate-400">
          Loading Economics Infographics &amp; Visual Notes...
        </div>
      }
    >
      <InfographicsView />
    </Suspense>
  );
}
