import type { Metadata } from "next";
import Link from "next/link";
import { Atkinson_Hyperlegible_Next } from "next/font/google";
import { displayScript } from "@/lib/display";
import "./globals.css";

const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-atkinson",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Page introuvable / Page not found | Cyber-Sage",
};

/** The address has no known language here, so this page speaks both. */
export default function GlobalNotFound() {
  return (
    <html lang="fr" className={atkinson.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: displayScript }} />
      </head>
      <body>
        <main className="container page-main">
          <h1>Cette page n&apos;existe pas</h1>
          <p className="lead prose">
            L&apos;adresse est peut-être incomplète. Vous n&apos;avez rien fait de mal.
          </p>
          <p>
            <Link href="/fr" className="button">
              Revenir à l&apos;accueil
            </Link>
          </p>
          <div lang="en">
            <h2>This page does not exist</h2>
            <p className="prose">The address may be incomplete. You have done nothing wrong.</p>
            <p>
              <Link href="/en" className="button button-secondary">
                Back to the home page
              </Link>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
