import { useState, type ReactNode } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";

export function QuestionFilters({count, children}: {count: number; children: ReactNode}) {
  const [expanded, setExpanded] = useState(false);
  return <div className="question-filters">
    <button type="button" className="ap-btn" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
      <SlidersHorizontal/>Search &amp; filters
      <span className="ml-auto text-xs font-normal">{count} {count === 1 ? "question" : "questions"}</span>
      <ChevronDown className={expanded ? "rotate-180" : ""}/>
    </button>
    {children}
  </div>;
}
