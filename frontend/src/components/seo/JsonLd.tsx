import { CONTACT_EMAIL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/metadata";
import type { FaqCategory } from "@/lib/marketing/faq";

type JsonLdData = Record<string, unknown>;

/** Renders schema.org data for search engines. `<` is escaped so content can't break out of the script tag. */
export function JsonLd({ data }: { data: JsonLdData | JsonLdData[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationLd: JsonLdData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icons/icon-512.png`,
  email: CONTACT_EMAIL,
  sameAs: ["https://github.com/mark-ianz/anonimi"],
};

export const websiteLd: JsonLdData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
};

export const appLd: JsonLdData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  applicationCategory: "CommunicationApplication",
  operatingSystem: "Any (web browser)",
  browserRequirements: "Requires JavaScript and a modern browser.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  featureList: [
    "End-to-end encrypted message text",
    "Sign up with email only; no phone number required",
    "AID identity instead of a phone number",
    "Stealth messages that expire",
    "Group chats with roles and join approval",
    "Message requests",
    "24-hour temporary accounts",
  ],
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export function faqLd(categories: FaqCategory[]): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: categories.flatMap((c) =>
      c.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    ),
  };
}

export function breadcrumbLd(name: string, path: string): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}
