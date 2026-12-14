import type { TopicSection } from "@/types/syllabus";
import { MICROECONOMICS_NOTES } from "@/data/studyNotes/microeconomics";
import { MACROECONOMICS_NOTES } from "@/data/studyNotes/macroeconomics";
import { STATISTICS_NOTES } from "@/data/studyNotes/statistics";
import { MATHEMATICS_NOTES } from "@/data/studyNotes/mathematics";
import { INDIAN_ECONOMY_NOTES } from "@/data/studyNotes/indianEconomy";
import { PUBLIC_ECONOMICS_NOTES } from "@/data/studyNotes/publicEconomics";
import { INTERNATIONAL_ECONOMICS_NOTES } from "@/data/studyNotes/internationalEconomics";

export const STUDY_NOTES: Record<string, TopicSection[]> = {
  ...MICROECONOMICS_NOTES,
  ...MACROECONOMICS_NOTES,
  ...STATISTICS_NOTES,
  ...MATHEMATICS_NOTES,
  ...INDIAN_ECONOMY_NOTES,
  ...PUBLIC_ECONOMICS_NOTES,
  ...INTERNATIONAL_ECONOMICS_NOTES,
};
