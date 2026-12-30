import type { Metadata } from "next";
import { Suspense } from "react";
import { StudentDetail } from "@/components/follow-up/StudentDetail";
import { toLang } from "@/lib/i18n";

const texts = { fr: "Fiche de l’élève", en: "Student record" };

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/suivi/eleve">): Promise<Metadata> {
  // A private space has nothing to show to search engines.
  return { title: texts[toLang((await params).lang)], robots: { index: false } };
}

export default async function StudentPage({ params }: PageProps<"/[lang]/suivi/eleve">) {
  return (
    <div className="container page-main">
      {/* The address contains the student's id: it is only known in the browser. */}
      <Suspense>
        <StudentDetail lang={toLang((await params).lang)} />
      </Suspense>
    </div>
  );
}
