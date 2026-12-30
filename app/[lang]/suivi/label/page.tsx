import type { Metadata } from "next";
import { OrganisationLabel } from "@/components/follow-up/OrganisationLabel";
import { toLang } from "@/lib/i18n";

const texts = { fr: "Le label de l'établissement", en: "The label of the organisation" };

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/suivi/label">): Promise<Metadata> {
  // A private space has nothing to show to search engines.
  return { title: texts[toLang((await params).lang)], robots: { index: false } };
}

export default async function LabelPage({ params }: PageProps<"/[lang]/suivi/label">) {
  return (
    <div className="container page-main">
      <OrganisationLabel lang={toLang((await params).lang)} />
    </div>
  );
}
