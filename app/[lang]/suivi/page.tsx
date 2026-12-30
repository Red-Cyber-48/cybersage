import type { Metadata } from "next";
import { FollowUpHome } from "@/components/follow-up/FollowUpHome";
import { toLang } from "@/lib/i18n";

const texts = { fr: "Mon espace de suivi", en: "My follow-up space" };

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/suivi">): Promise<Metadata> {
  // A private space has nothing to show to search engines.
  return { title: texts[toLang((await params).lang)], robots: { index: false } };
}

export default async function FollowUpPage({ params }: PageProps<"/[lang]/suivi">) {
  return (
    <div className="container page-main">
      <FollowUpHome lang={toLang((await params).lang)} />
    </div>
  );
}
