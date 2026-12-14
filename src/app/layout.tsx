import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "katex/dist/katex.min.css";
import "./globals.css";
import "./workspace.css";
import { StudyStoreProvider } from "@/components/providers/StudyStoreProvider";
import { AppNavbar } from "@/components/layout/AppNavbar";

export const metadata: Metadata = {
  title: {
    default: "EconPrep — CUET PG Economics (COQP10) PYQ Arena",
    template: "%s | EconPrep",
  },
  description:
    "Practice all 525 official CUET PG Economics (COQP10) PYQs across 7 NTA shifts (2022–2026) with timed CBT simulation, topic & format drills, custom sprints, and Mistake Notebook.",
  applicationName: "EconPrep",
  keywords: [
    "CUET PG Economics",
    "COQP10",
    "CUET PG PYQ",
    "NTA CBT Mock",
    "DSE MA Economics",
    "JNU Economics",
    "IGIDR",
  ],
  openGraph: {
    title: "EconPrep — CUET PG Economics (COQP10) PYQ Arena",
    description:
      "7 official NTA papers (2022–2026), 525 verified CUET PG Economics PYQs, timed +4/-1 CBT simulation, custom sprints, and Mistake Notebook.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "EconPrep — CUET PG Economics (COQP10) PYQ Arena",
    description:
      "525 official NTA PYQs across 7 papers (2022–2026) with timed CBT mock simulator and Mistake Notebook.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var raw = localStorage.getItem('cuet_pg_coqp10_study_store_v1');
    var theme = null;
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && (parsed.theme === 'dark' || parsed.theme === 'light')) {
        theme = parsed.theme;
      }
    }
    if (!theme && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      theme = 'dark';
    }
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[#FAFAFA] text-slate-900 antialiased dark:bg-[#0F172A] dark:text-slate-50">
        <StudyStoreProvider>
          <AppNavbar>{children}</AppNavbar>
        </StudyStoreProvider>
      </body>
    </html>
  );
}
