"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Bookmark, BookOpen, ChartNoAxesCombined, Check, ChevronDown, FileText, Flame,
  GraduationCap, Images, Landmark, Layers, Menu, Moon, Network, PanelLeft, Pencil,
  Search, Settings2, Sun, Target, X,
} from "lucide-react";
import { useStudyStore } from "@/components/providers/StudyStoreProvider";
import { computeStudyStreaks, getLocalDateKey } from "@/lib/storage";
import { StudySettings } from "./StudySettings";

const QuickSearchModal = dynamic(() => import("@/components/search/QuickSearchModal")
  .then(m => m.QuickSearchModal), { ssr: false });

const sections = [
  { title: "Exam banks", items: [
    { label: "CUET PG", href: "/", icon: GraduationCap },
    { label: "UGC NET", href: "/ugc-net", icon: Landmark },
    { label: "CUET UG", href: "/cuet-ug", icon: BookOpen },
  ] },
  { title: "Study tools", items: [
    { label: "Flashcards", href: "/flashcards", icon: Layers },
    { label: "Mind maps", href: "/mind-map", icon: Network },
    { label: "Infographics", href: "/infographics", icon: Images },
    { label: "Study Notes", href: "/study-notes", icon: FileText },
  ] },
  { title: "My space", items: [
    { label: "Bookmarks", href: "/bookmarks", icon: Bookmark },
    { label: "My progress", href: "/progress", icon: ChartNoAxesCombined },
  ] },
];

function Brand() {
  return <Link className="ap-brand" href="/" aria-label="EconPrep home">
    <svg width="35" height="35" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M2 9 18 2l16 7-16 7z" fill="#8b78ff"/>
      <path d="m2 13 16 7 16-7v5l-16 7-16-7z" fill="#6a50ee"/>
      <path d="m2 22 16 7 16-7v5l-16 7-16-7z" fill="#5035d1"/>
      <path d="M18 16V2l16 7zM18 25v-5l16-7v5zM18 34v-5l16-7v5z" fill="#4526bf" opacity=".32"/>
    </svg>
    <span>Econ<span>Prep</span></span>
  </Link>;
}

export function AppNavbar({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { state, toggleTheme, saveFailed } = useStudyStore();
  const [search, setSearch] = useState(false);
  const [settings, setSettings] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [today, setToday] = useState("");
  const drawer = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const refreshDate = () => setToday(getLocalDateKey());
    refreshDate();
    const timer = window.setInterval(refreshDate, 30000);
    const shortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (document.querySelector("dialog[open]") && !search) return;
        setSearch(prev => !prev);
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => { clearInterval(timer); window.removeEventListener("keydown", shortcut); };
  }, [search]);

  const answers = [state.pyqPracticeAnswers, state.ugcPracticeAnswers, state.cuetUgPracticeAnswers];
  const done = today ? answers.reduce((count, bank) => count + Object.values(bank)
    .filter(a => getLocalDateKey(new Date(a.updatedAt)) === today).length, 0) : 0;
  const { currentStreak } = computeStudyStreaks(state.studyActivityDates);
  const totalSaved = state.bookmarkedPyqIds.length + state.bookmarkedUgcIds.length + state.bookmarkedCuetUgIds.length;
  const initials = state.displayName.split(/\s+/).slice(0,2).map(part => part[0]).join("").toUpperCase() || "EP";
  const openSettings = () => { drawer.current?.close(); setSettings(true); };

  const sidebar = <>
    <div className="ap-brand-row"><Brand/><button className="ap-icon ap-mobile" onClick={() => drawer.current?.close()} aria-label="Close navigation"><X/></button></div>
    <nav aria-label="Main navigation">
      {sections.map(section => <div key={section.title} className="ap-group">
        <h2>{section.title}</h2>
        {section.items.map(({label, href, icon: Icon}) => {
          const active = pathname === href || (pathname === "/pyq" && href === "/");
          return <Link key={href} href={href} prefetch={false} aria-current={active ? "page" : undefined}
            onClick={() => drawer.current?.close()}>
            <Icon/>{label}
            {href === "/bookmarks" && totalSaved > 0 && <span className="saved-count">{totalSaved}</span>}
          </Link>;
        })}
      </div>)}
    </nav>
    <div className="ap-side-bottom">
      <button className="goal-card" onClick={openSettings} aria-label={"Edit daily goal, " + done + " of " + state.dailyGoalPyqs + " questions today"}>
        <span><Target size={18}/>Daily goal<Pencil size={14}/></span>
        <span className="goal-line"><span style={{width: Math.min(100, done / state.dailyGoalPyqs * 100) + "%"}}/></span>
        <span className="goal-number">{done >= state.dailyGoalPyqs && <Check size={14}/>}<b>{done} / {state.dailyGoalPyqs}</b> questions</span>
      </button>
      <button className="ap-settings" onClick={openSettings}><Settings2/>Settings</button>
    </div>
  </>;

  return <div className={"ap-shell" + (collapsed ? " is-collapsed" : "")}>
    <a href="#study" className="ap-skip">Skip to content</a>
    <aside className="ap-sidebar no-print thin-scrollbar">{sidebar}</aside>
    <dialog className="ap-drawer thin-scrollbar" ref={drawer} onClick={e => {
      if (e.target === e.currentTarget) drawer.current?.close();
    }} aria-label="Navigation"><div className="ap-sidebar">{sidebar}</div></dialog>
    <header className="ap-top no-print">
      <button className="ap-icon ap-desktop" aria-label={collapsed ? "Show sidebar" : "Hide sidebar"} aria-expanded={!collapsed} onClick={() => setCollapsed(!collapsed)}><PanelLeft/></button>
      <button className="ap-icon ap-mobile" aria-label="Open navigation" onClick={() => drawer.current?.showModal()}><Menu/></button>
      <div className="ap-mobile"><Brand/></div>
      <button className="ap-search" aria-label="Search questions" onClick={() => setSearch(true)}>
        <Search size={18}/><span>Search questions, topics, papers…</span><kbd>Ctrl K</kbd>
      </button>
      <Link className="ap-streak" prefetch={false} href="/progress" title="View study streak" aria-label={currentStreak + " day streak, view progress"}>
        <Flame fill="#ff9c45" stroke="#f98328" size={19}/>{currentStreak}<span>day streak</span>
      </Link>
      <button className="ap-icon" onClick={toggleTheme} aria-label={state.theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
        {state.theme === "dark" ? <Sun/> : <Moon/>}
      </button>
      <button className="ap-person" aria-label="Profile and study settings" onClick={openSettings}><span>{initials}</span><ChevronDown size={15}/></button>
    </header>
    <main id="study" tabIndex={-1}>
      {saveFailed && <div role="alert" className="bg-amber-100 p-3 text-center text-sm text-amber-950">Progress couldn’t be saved on this device. <button className="underline" onClick={openSettings}>Download a backup</button></div>}
      {children}
    </main>
    {search && <QuickSearchModal open onClose={() => setSearch(false)}/>}
    {settings && <StudySettings close={() => setSettings(false)}/>}
  </div>;
}

