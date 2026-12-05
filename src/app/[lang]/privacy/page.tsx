import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { fillCompany } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: `${dict.pages.privacy} | Huurbaken`, description: dict.privacy.lead };
}

export default async function PrivacyPage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.privacy;

  return (
    <LegalPage
      eyebrow={t.eyebrow}
      title={t.title}
      lead={t.lead}
      updated={t.updated}
      tocLabel={dict.common.onThisPage}
      sections={t.sections}
      fill={(text) => fillCompany(text, locale)}
    />
  );
}
