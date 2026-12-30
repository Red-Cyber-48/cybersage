import type { Metadata } from "next";
import { AddStudent } from "@/components/follow-up/AddStudent";
import { toLang } from "@/lib/i18n";

const texts = { fr: "Ajouter un élève", en: "Add a student" };

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/suivi/ajouter">): Promise<Metadata> {
  // A private space has nothing to show to search engines.
  return { title: texts[toLang((await params).lang)], robots: { index: false } };
}

export default async function AddStudentPage({ params }: PageProps<"/[lang]/suivi/ajouter">) {
  return (
    <div className="container page-main">
      <AddStudent lang={toLang((await params).lang)} />
    </div>
  );
}
