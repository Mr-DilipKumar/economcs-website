"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Upload, X } from "lucide-react";
import { useStudyStore } from "@/components/providers/StudyStoreProvider";
import { exportProgressJson, getLocalDateKey, parseImportedProgressJson } from "@/lib/storage";

export function StudySettings({close}: { close: () => void }) {
  const { state, setDailyGoalPyqs, setTargetExamDate, setPreferredTargetScore, setDisplayName, importProgress } = useStudyStore();
  const dialog = useRef<HTMLDialogElement>(null);
  const [pending, setPending] = useState("");
  const [error, setError] = useState("");
  const [reading, setReading] = useState(false);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);

  function download() {
    const url = URL.createObjectURL(new Blob([exportProgressJson(state)], {type: "application/json"}));
    const link = document.createElement("a");
    link.href = url;
    link.download = "EconPrep-" + getLocalDateKey() + ".json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  async function readBackup(file: File) {
    setError("");
    setPending("");
    setReading(true);
    try {
      if (file.size > 10 * 1024 * 1024) throw new Error();
      const raw = await file.text();
      if (!parseImportedProgressJson(raw)) throw new Error();
      setPending(raw);
    } catch {
      setError("Choose a valid EconPrep JSON backup under 10 MB.");
    } finally {
      setReading(false);
    }
  }

  return <dialog ref={dialog} aria-labelledby="settings-title" onCancel={close} className="ap-modal"
    onClick={e => { if(e.currentTarget === e.target) close(); }}>
    <div>
      <div className="flex items-center justify-between gap-2">
        <h2 id="settings-title" className="text-xl font-bold">Study settings</h2>
        <button className="ap-icon" onClick={close} aria-label="Close settings"><X/></button>
      </div>
      <form onSubmit={e => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        setDisplayName(String(data.get("name")));
        setDailyGoalPyqs(Number(data.get("goal")));
        setPreferredTargetScore(Number(data.get("score")));
        setTargetExamDate(String(data.get("date")) || null);
        close();
      }}>
        <label>Display name<input name="name" placeholder="Your name" defaultValue={state.displayName} maxLength={40}/></label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label>Daily practice goal<input name="goal" type="number" required min={5} max={75} defaultValue={state.dailyGoalPyqs}/></label>
          <label>CUET PG target out of 300<input name="score" type="number" required min={100} max={300} defaultValue={state.preferredTargetScore}/></label>
        </div>
        <p>Answer 5–75 distinct practice questions per day across any exam bank.</p>
        <label>Exam date (optional)<input type="date" name="date" defaultValue={state.targetExamDate || ""}/></label>
        <button className="ap-btn primary mt-5 w-full" disabled={!!pending || reading}>Save settings</button>
      </form>
      <hr className="my-5 opacity-15"/>
      <h3 className="text-sm font-semibold">Progress backup</h3>
      <p>Progress is stored in this browser. Backups include answers, bookmarks, mock attempts and settings. PDFs and uploaded images are stored separately.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button className="ap-btn" onClick={download}><Download/>Download</button>
        <button disabled={reading} onClick={() => dialog.current?.querySelector<HTMLInputElement>('[type=file]')?.click()} className="ap-btn"><Upload/>Restore</button>
        <input type="file" hidden accept="application/json,.json" onChange={e => {
          const file = e.target.files?.[0];
          if(file) void readBackup(file);
          e.target.value = "";
        }}/>
      </div>
      {error && <div role="alert" className="mt-3 text-sm text-red-600 dark:text-red-300">{error}</div>}
      {pending && <div role="alert" className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-950">
        Restoring replaces your current progress and settings. Download a backup first if you want to keep them.
        <div className="mt-3 flex flex-wrap gap-2"><button className="ap-btn" onClick={() => setPending("")}>Cancel</button>
        <button className="ap-btn primary" onClick={() => {
          if(importProgress(pending)) window.location.reload();
          else setError("Restore failed. Check your file and try again.");
        }}>Replace progress</button></div>
      </div>}
    </div>
  </dialog>;
}
