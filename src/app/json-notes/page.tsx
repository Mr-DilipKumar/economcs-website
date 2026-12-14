import React, { Suspense } from "react";
import { JsonNotesWorkspaceView } from "@/components/jsonNotes/JsonNotesWorkspaceView";

export const metadata = {
  title: "JSON Notes Studio | EconPrep Economics Prep",
  description:
    "Import, parse, organize, and study structured JSON economics notes, LaTeX formula packs, and Q&A flashcards offline in your browser.",
};

export default function JsonNotesPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full px-4 py-12 text-center text-sm text-slate-500 dark:text-slate-400">
          Loading JSON Notes Studio...
        </div>
      }
    >
      <JsonNotesWorkspaceView />
    </Suspense>
  );
}
