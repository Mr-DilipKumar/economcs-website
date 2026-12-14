import { ALL_PYQS, PYQ_PAPERS } from "@/data/pyqs";
import { CUET_UG_PYQS } from "@/data/cuetUgPyqs";
import { UGC_NET_PYQS } from "@/data/ugcNetPyqs";
import { ProgressView } from "./ProgressView";

export const metadata = { title: "My progress", robots: { index: false } };

// Only send the totals and exceptions. The student's answers stay in the browser.
function summarize(questions: Array<{ id: string; correctIndex?: number | null }>) {
  return {
    total: questions.length,
    ungraded: questions.filter(q => typeof q.correctIndex !== "number").map(q => q.id),
  };
}

export default function Progress() {
  return <ProgressView pg={summarize(ALL_PYQS)} ugc={summarize(UGC_NET_PYQS)}
    ug={summarize(CUET_UG_PYQS)}
    papers={PYQ_PAPERS.map(({id, title, maxMarks}) => ({id, title, maxMarks}))}/>;
}
