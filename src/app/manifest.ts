import type { MetadataRoute } from "next";
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EconPrep — CUET PG Economics (COQP10) PYQ Arena",
    short_name: "EconPrep PYQ",
    description:
      "CUET PG Economics (COQP10) PYQ & NTA CBT Mock Arena with 525 official questions across 7 shifts (2022–2026).",
    start_url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`,
    scope: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`,
    display: "standalone",
    background_color: "#fafafa",
    theme_color: "#4f46e5",
  };
}
