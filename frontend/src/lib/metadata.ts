import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://anonimi.cloud").replace(/\/$/, "");
export const SITE_NAME = "anonimi";
export const SITE_TAGLINE = "Say anything. Reveal nothing.";
export const SITE_TITLE = `${SITE_NAME}: Private messaging without a phone number`;
export const SITE_DESCRIPTION =
  "anonimi is a free, end-to-end encrypted messenger. Sign up with just an email, get an AID instead of sharing your phone number, and chat privately with Stealth messages, groups and message requests.";
export const CONTACT_EMAIL = "anonimi.main@gmail.com";
export const THEME_COLOR = "#101214";

const KEYWORDS = [
  "private messenger",
  "anonymous messaging app",
  "end-to-end encrypted chat",
  "messaging without phone number",
  "secure messaging",
  "encrypted group chat",
  "disappearing messages",
  "temporary chat",
  "privacy-first messaging",
  "anonimi",
  "AID",
];

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  keywords: KEYWORDS,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "communication",
  referrer: "strict-origin-when-cross-origin",
  formatDetection: { telephone: false, email: false, address: false },
  // Icons come from the file conventions in src/app (favicon.ico, icon.svg, apple-icon.png),
  // and the share image from src/app/opengraph-image.tsx, so no paths are hard-coded here.
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: "/",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  alternates: { canonical: "/" },
};

/** The generated share card (src/app/opengraph-image.tsx). Pages that set their own openGraph replace the
 *  parent's object wholesale, so the image must be attached explicitly or it disappears. */
const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "anonimi: Say anything. Reveal nothing.",
};

/** Per-page metadata with a matching canonical URL, social card text and share image. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...baseMetadata.openGraph, url: path, title: `${title} | ${SITE_NAME}`, description, images: [SHARE_IMAGE] },
    twitter: { ...baseMetadata.twitter, title: `${title} | ${SITE_NAME}`, description, images: [SHARE_IMAGE.url] },
  };
}

/** Pages that should never appear in search results (signed-in app, auth flows, admin). */
export const noIndexMetadata: Metadata = {
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};
