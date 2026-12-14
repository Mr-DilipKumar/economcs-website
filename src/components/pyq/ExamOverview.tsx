"use client";

import { useState } from "react";
import {
  ArrowRight, BookOpen, BookOpenCheck, CalendarDays, ChevronDown, CircleCheck,
  ClipboardCheck, Clock3, FileText, GraduationCap, Info, LayoutGrid, List, NotebookPen,
  Play, RotateCcw, Target, Trophy, Zap,
} from "lucide-react";
import { RichText } from "@/components/math/MathRenderer";
import { useStudyStore } from "@/components/providers/StudyStoreProvider";
import { ALL_PYQS, PYQ_PAPERS, PYQ_BY_ID } from "@/data/pyqs";
import type { PYQPaperId } from "@/types/pyq";

const modes = [
  { id: "mocks", label: "Mock tests", icon: ClipboardCheck },
  { id: "drill", label: "Topic practice", icon: BookOpen },
  { id: "sprint", label: "Custom sprint", icon: Zap },
  { id: "mistakes", label: "Mistake notebook", icon: NotebookPen },
] as const;
export type ArenaTab = typeof modes[number]["id"];

type Actions = {
  launch: (id: PYQPaperId) => void;
  practice: (id?: PYQPaperId) => void;
};

export function ExamOverview({active, change, launch, practice}: Actions & {
  active: ArenaTab;
  change: (id: ArenaTab) => void;
}) {
  const {state} = useStudyStore();
  const attempts = Object.values(state.pyqMockAttempts);
  const resume = attempts.filter(a => !a.submitted && PYQ_PAPERS.some(p => p.id === a.paperId))
    .sort((a,b) => b.updatedAt.localeCompare(a.updatedAt))[0];
  const answers = Object.entries(state.pyqPracticeAnswers).filter(([id]) => typeof PYQ_BY_ID[id]?.correctIndex === "number").map(([,a]) => a);
  const correct = answers.filter(a => a.isCorrect).length;
  const metrics = [
    { label: "Questions practiced", icon: BookOpenCheck, value: Object.keys(state.pyqPracticeAnswers).length, max: ALL_PYQS.length, color: "violet", tab: "drill" },
    { label: "Practice accuracy", icon: Target, value: answers.length ? Math.round(correct / answers.length * 100) + "%" : "—", color: "green", tab: "drill" },
    { label: "Mocks completed", icon: ClipboardCheck, value: attempts.filter(a => a.submitted).length, max: PYQ_PAPERS.length, color: "blue", tab: "mocks" },
    { label: "Open mistakes", icon: NotebookPen, value: Object.values(state.mistakeNotebook).filter(m => !m.resolved).length, color: "orange", tab: "mistakes" },
  ] as const;

  return <>
    {active === "mocks" && <>
      <section className="exam-hero">
        <div className="exam-code"><GraduationCap size={17}/>COQP10 <span/> 2022–2026</div>
        <h1>CUET PG Economics</h1>
        <p>{ALL_PYQS.length} previous year questions across {PYQ_PAPERS.length} official papers</p>
        <div className="hero-actions">
          <button className="ap-btn primary" onClick={() => resume ? launch(resume.paperId) : practice()}>
            {resume ? "Resume mock" : "Start practice"} <ArrowRight/>
          </button>
          <button className="ap-btn" onClick={() => change("sprint")}><Zap/>Quick sprint</button>
        </div>
      </section>
      <section className="exam-metrics" aria-label="CUET PG progress">
        {metrics.map(({icon: Icon, ...metric}) => <button key={metric.label} onClick={() => change(metric.tab)}>
          <span className={"ap-tile " + metric.color}><Icon/></span>
          <span><span className="metric-label">{metric.label}</span>
            <strong>{metric.value}{"max" in metric && <small> / {metric.max}</small>}</strong>
          </span>
        </button>)}
      </section>
    </>}
    {active !== "mocks" && <h1 className="exam-title">CUET PG Economics</h1>}
    <div className="mode-nav" aria-label="Practice modes">
      {modes.map(({id, label, icon: Icon}) => <button key={id} onClick={() => change(id)} aria-pressed={active === id}>
        <Icon/>{label}
      </button>)}
    </div>
  </>;
}

export function PaperLibrary({launch, practice}: Actions) {
  const {state} = useStudyStore();
  const [year, setYear] = useState("all");
  const [status, setStatus] = useState("all");
  const [details, setDetails] = useState<PYQPaperId | null>(null);
  const [list, setList] = useState(false);
  const papers = PYQ_PAPERS.filter(p => {
    const a = state.pyqMockAttempts[p.id];
    const progress = a?.submitted ? "completed" : a ? "started" : "new";
    return (year === "all" || String(p.year) === year) && (status === "all" || status === progress);
  });

  return <section className="paper-library" id="papers" aria-label="Mock tests">
    <div className="paper-toolbar">
      <h2>Previous year papers <span aria-live="polite">{papers.length}</span></h2>
      <div className="paper-filters">
        <label><CalendarDays/><select value={year} onChange={e => setYear(e.target.value)} aria-label="Filter by year">
          <option value="all">All years</option>
          {Array.from(new Set(PYQ_PAPERS.map(p => p.year))).map(y => <option key={y}>{y}</option>)}
        </select><ChevronDown/></label>
        <label><select aria-label="Filter by status" value={status} onChange={e => setStatus(e.target.value)}>
          <option value="all">All statuses</option><option value="new">Not started</option>
          <option value="started">In progress</option><option value="completed">Completed</option>
        </select><ChevronDown/></label>
        <div className="view-switch">
          <button aria-label="Grid view" aria-pressed={!list} onClick={() => setList(false)}><LayoutGrid/></button>
          <button aria-label="List view" aria-pressed={list} onClick={() => setList(true)}><List/></button>
        </div>
      </div>
    </div>
    <div className={list ? "paper-grid rows" : "paper-grid"}>
      {papers.map(p => {
        const a = state.pyqMockAttempts[p.id];
        const finished = a?.submitted;
        const shift = p.id.includes("-s") ? " · " + p.shiftLabel : "";
        return <article className="paper" key={p.id}>
          <div className="paper-top">
            <span className="ap-tile violet"><FileText/></span>
            <span className={"paper-status " + (finished ? "complete" : a ? "started" : "")}>
              {finished ? <CircleCheck size={14}/> : <i/>}
              {finished ? "Completed" : a ? "In progress" : "Not started"}
            </span>
          </div>
          <div className="paper-body">
            <h3 className="flex items-center gap-1">CUET PG {p.year}{shift}
              <button className="paper-about" title="Paper details" aria-label={"Details for " + p.title}
                aria-expanded={details === p.id} onClick={() => setDetails(details === p.id ? null : p.id)}><Info size={15}/></button>
            </h3>
            <div className="paper-info"><span><BookOpen/>{p.totalQuestions} questions</span>
              <span><Clock3/>{p.durationMinutes} min</span><span><Trophy/>{p.maxMarks} marks</span>
            </div>
            {details === p.id && <div className="mt-3 text-xs leading-relaxed text-[var(--copy)]">
              <RichText text={p.highlightNote}/>
              <p>+4 correct · −1 incorrect · {p.droppedCount} dropped</p>
            </div>}
            {a && <p>{finished ? "Score " + a.score + " / " + p.maxMarks : Object.keys(a.answers).length + " of " + p.totalQuestions + " answered"}</p>}
          </div>
          <div className="paper-actions">
            <button className="ap-btn primary" onClick={() => launch(p.id)}>
              {finished ? <CircleCheck/> : a ? <RotateCcw/> : <Play/>}
              {finished ? "View results" : a ? "Resume" : "Start mock"}
            </button>
            <button className="ap-btn" onClick={() => practice(p.id)}>Practice</button>
          </div>
        </article>;
      })}
    </div>
    {papers.length === 0 && <div className="ap-empty"><FileText/><h3>No papers match your filters</h3>
      <button className="ap-btn" onClick={() => {setYear("all");setStatus("all");}}>Clear filters</button></div>}
  </section>;
}
