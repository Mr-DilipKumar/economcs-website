"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays, Flame, Trophy } from "lucide-react";
import { useStudyStore } from "@/components/providers/StudyStoreProvider";
import { computeStudyStreaks, getLocalDateKey } from "@/lib/storage";

type BankIndex = { total: number; ungraded: string[] };

export function ProgressView({ pg, ugc, ug, papers }: {
  pg: BankIndex;
  ugc: BankIndex;
  ug: BankIndex;
  papers: Array<{ id: string; title: string; maxMarks: number }>;
}) {
  const { state, hydrated } = useStudyStore();
  const streaks = computeStudyStreaks(state.studyActivityDates);
  const remaining = state.targetExamDate ? Math.round((Date.parse(state.targetExamDate) - Date.parse(getLocalDateKey())) / 86400000) : null;
  const banks = [
    { name: "CUET PG", href: "/?tab=drill", questions: pg, answers: state.pyqPracticeAnswers },
    { name: "UGC NET", href: "/ugc-net", questions: ugc, answers: state.ugcPracticeAnswers },
    { name: "CUET UG", href: "/cuet-ug", questions: ug, answers: state.cuetUgPracticeAnswers },
  ];
  return <div className="ap-personal">
    <h1>My progress</h1>
    <p>Track practice, accuracy and mock scores on this device.</p>
    <div className="mt-6 grid gap-4 md:grid-cols-3">
      {[
        {icon: Flame, value: streaks.currentStreak + "-day streak", text: "Longest streak · " + streaks.longestStreak + " days"},
        {icon: CalendarDays, value: remaining === null ? "Exam date" : remaining === 0 ? "Exam today" : remaining < 0 ? "Exam date passed" : remaining + (remaining === 1 ? " day left" : " days left"), text: state.targetExamDate || "Set your date in Settings"},
        {icon: Trophy, value: state.preferredTargetScore + " / 300", text: "CUET PG target score"},
      ].map(({icon: Icon, value, text}) => <div key={text} className="ap-panel">
        <Icon className="mb-3 text-[var(--accent)]"/><h3>{value}</h3><p>{text}</p>
      </div>)}
    </div>
    <h2>Practice by exam</h2>
    <div className="grid gap-4 md:grid-cols-3">
      {banks.map(({name, questions, answers, href}) => {
        const tried = Object.keys(answers);
        const ungraded = new Set(questions.ungraded);
        const keyed = tried.filter(id => !ungraded.has(id));
        const correct = keyed.filter(id => answers[id].isCorrect).length;
        return <Link key={name} href={href} className="ap-panel" prefetch={false}>
          <h3 className="flex items-center justify-between">{name}<ArrowRight size={16}/></h3>
          <progress max={questions.total} value={tried.length} aria-label={name + " coverage"}/>
          <p>{tried.length} of {questions.total} questions practiced</p>
          <p>{keyed.length ? Math.round(correct * 100 / keyed.length) + "% accuracy · " + correct + " correct" : "No graded answers yet"}</p>
        </Link>;
      })}
    </div>
    <h2>CUET PG mock tests</h2>
    <div className="grid gap-3">
      {papers.map(p => {
        const attempt = state.pyqMockAttempts[p.id];
        return <Link className="ap-panel flex flex-wrap items-center justify-between gap-3 !py-4 text-sm" key={p.id} href={"/?paper=" + p.id}>
          <span className="font-semibold">{p.title}</span>
          <span className="flex items-center gap-3 text-[var(--accent)]">{attempt?.submitted ? attempt.score + " / " + p.maxMarks + " · View results" :
            attempt ? Object.keys(attempt.answers).length + " answered · Resume" : "Start mock"}<ArrowRight size={15}/></span>
        </Link>;
      })}
    </div>
    {hydrated && state.sprintHistory.length > 0 && <><h2>Recent CUET PG sprints</h2>
      <div className="ap-panel divide-y divide-[var(--rule)]">
        {state.sprintHistory.map(s => <div className="flex justify-between gap-4 py-3 text-sm" key={s.id}><span>{s.label} · {new Date(s.date).toLocaleDateString()}</span><b>{s.score} / {s.maxScore}</b></div>)}
      </div></>}
  </div>;
}
