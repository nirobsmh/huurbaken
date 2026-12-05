// Company details shown in the footer, contact and legal pages.
// Huurbaken is fictional: these are placeholder test values, not a real business.

export const company = {
  legalName: "Huurbaken GmbH",
  street: "Lindenallee 24",
  postalCode: "10115",
  city: "Berlin",
  country: { nl: "Duitsland", en: "Germany" },
  // .example is a reserved domain, so this address can never reach a real inbox.
  email: "hallo@huurbaken.example",
  phone: "+49 30 0000 0000",
  phoneHref: "tel:+4930000000000",
  registry: "HRB 000000 B, Amtsgericht Charlottenburg",
  vatId: "DE000000000",
  // Fictional people, used in the imprint and on the about page.
  managingDirectors: ["Katharina Vogel", "Jan de Boer"],
  // Static on purpose: pages are prerendered, and reading the clock would make them dynamic.
  copyrightYear: 2026,
} as const;

/**
 * Fills company placeholders in dictionary texts, so legal pages and the contact page never
 * repeat an address or number that could drift from this file.
 */
export function fillCompany(text: string, locale: "nl" | "en"): string {
  const values: Record<string, string> = {
    company: company.legalName,
    address: `${company.street}, ${company.postalCode} ${company.city}, ${company.country[locale]}`,
    email: company.email,
    phone: company.phone,
    registry: company.registry,
    vatId: company.vatId,
    directors: company.managingDirectors.join(", "),
  };
  return text.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}
