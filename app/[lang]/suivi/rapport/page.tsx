import type { Metadata } from "next";
import { MonthlyReport } from "@/components/follow-up/MonthlyReport";
import { toLang } from "@/lib/i18n";

const texts = { fr: "Le rapport du mois", en: "The monthly report" };

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/suivi/rapport">): Promise<Metadata> {
  // A private space has nothing to show to search engines.
  return { title: texts[toLang((await params).lang)], robots: { index: false } };
}

export default async function ReportPage({ params }: PageProps<"/[lang]/suivi/rapport">) {
  return (
    <div className="container page-main">
      <MonthlyReport lang={toLang((await params).lang)} />
    </div>
  );
}
