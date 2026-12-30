import type { Metadata } from "next";
import Link from "next/link";
import { DeadEndSign } from "@/components/signs";
import { mainLinks } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Page introuvable",
};

export default function NotFound() {
  return (
    <div className="container page-main">
      <DeadEndSign className="not-found-sign" />
      <h1>Voie sans issue : cette page n’existe pas</h1>
      <p className="lead prose">
        L’adresse est peut-être incomplète. Vous n’avez rien fait de mal. Choisissez une
        direction :
      </p>
      <ul className="link-list">
        <li>
          <Link href="/">Revenir à l’accueil</Link>
        </li>
        {mainLinks.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
