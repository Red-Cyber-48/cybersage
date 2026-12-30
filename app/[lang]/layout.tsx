import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next } from "next/font/google";
import { AppStart } from "@/components/AppStart";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TabBar } from "@/components/TabBar";
import { Toolbar } from "@/components/Toolbar";
import { displayScript } from "@/lib/display";
import { languages, toLang } from "@/lib/i18n";
import { SITE_NAME, SITE_URL, siteDescription, siteTitle } from "@/lib/site";
import "../globals.css";

const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-atkinson",
  display: "swap",
  // Next.js has no size data for this font, so we choose the fallback in globals.css.
  adjustFontFallback: false,
});

// Only /fr and /en exist. Any other address shows app/global-not-found.tsx.
export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: siteTitle[lang], template: `%s | ${SITE_NAME}` },
    description: siteDescription[lang],
    manifest: `/${lang}/manifest.webmanifest`,
    appleWebApp: { capable: true, title: SITE_NAME },
    // Codes that prove to Google and Bing that the site is ours. See docs/HANDOFF.md.
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      other: process.env.BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
        : undefined,
    },
    // Phone numbers are already real links where they should be.
    // Without this, iPhones would also turn the fake numbers into links.
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#0a4da2",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const lang = toLang((await params).lang);
  return (
    // The display script changes <html> before React starts, hence the warning is silenced.
    <html lang={lang} className={atkinson.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: displayScript }} />
      </head>
      <body>
        <a href="#content" className="button skip-link">
          {lang === "fr" ? "Aller au contenu" : "Skip to content"}
        </a>
        <SiteHeader lang={lang} />
        <div className="page">
          <div className="no-print">
            <Toolbar lang={lang} />
          </div>
          <main id="content" tabIndex={-1}>
            {children}
          </main>
        </div>
        <SiteFooter lang={lang} />
        <TabBar lang={lang} />
        <AppStart lang={lang} />
      </body>
    </html>
  );
}
