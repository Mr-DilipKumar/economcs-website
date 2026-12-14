import Link from "next/link";
import React, { Suspense } from "react";
import { NotesWorkspaceView } from "@/components/notes/NotesWorkspaceView";

export const metadata = {
  title: "PDF Notes Studio",
  description:
    "Upload, organize, save, search, highlight, and annotate economics PDF textbooks and revision sheets in an offline-capable 3-pane PDF study workspace.",
};

export default function NotesPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full px-4 py-12 text-center text-sm text-slate-500 dark:text-slate-400">
          Loading PDF Notes Studio...
        </div>
      }
    >
      <div className="px-4 pt-4 sm:px-6 lg:px-8"><Link href="/chapters" className="ap-btn">Open chapter library · Import JSON</Link></div>
      <NotesWorkspaceView />
    </Suspense>
  );
}

