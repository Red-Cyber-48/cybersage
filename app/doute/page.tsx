import type { Metadata } from "next";
import { DoubtTool } from "@/components/DoubtTool";

export const metadata: Metadata = {
  title: "J’ai un doute, là, maintenant",
  description:
    "Vous avez un message sous les yeux ou vous venez de recevoir un appel ? Cochez ce qu’on vous demande et voyez quoi faire.",
};

export default function DoubtPage() {
  return (
    <div className="container page-main">
      <h1>Vous avez un doute ? Vérifions ensemble.</h1>
      <p className="lead prose">
        Si quelqu’un est au téléphone, raccrochez d’abord. Vous pourrez toujours rappeler.
      </p>
      <DoubtTool />
      <p className="prose" style={{ marginTop: "2rem" }}>
        Vos réponses restent sur votre appareil. Rien n’est enregistré ni envoyé.
      </p>
    </div>
  );
}
