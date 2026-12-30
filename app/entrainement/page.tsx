import type { Metadata } from "next";
import { Quiz } from "@/components/Quiz";

export const metadata: Metadata = {
  title: "M’entraîner",
  description:
    "Dix situations du quotidien, sans limite de temps : arnaque ou message normal ? Chaque réponse est expliquée.",
};

export default function TrainingPage() {
  return (
    <div className="container page-main">
      <h1>Arnaque ou normal ? Entraînez-vous</h1>
      <Quiz />
    </div>
  );
}
