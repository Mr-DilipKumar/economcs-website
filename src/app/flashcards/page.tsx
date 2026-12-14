import topics from "@/data/flashcards/syllabus.json";
import cards from "@/data/flashcards/seeds.json";
import Flashcards from "./Flashcards";
import "./flashcards.css";

export const metadata = {
  title: "CUET PG Economics Flashcards",
  description: "Revise all 87 topics in the COQP10 Advanced Syllabus, third edition, with 174 starter flashcards and import your own topic decks.",
};

export default function Page() { return <Flashcards topics={topics} seeds={cards}/>; }
