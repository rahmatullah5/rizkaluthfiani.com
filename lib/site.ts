/**
 * SEO constants and structured data shared by every page.
 *
 * @format
 */

import { profile, education, toolkit } from "./content";

/** Canonical origin. www redirects here (see next.config.ts). */
export const SITE_URL = "https://rizkaluthfiani.com";

export const TITLE =
  "Rizka Luthfiani — Product Owner & Project Manager in Jakarta";
export const DESCRIPTION =
  "Rizka Luthfiani Fakhriah is a Product Owner in Jakarta, Indonesia. Backlogs, user stories and sprint delivery, backed by SQL, Python and Power BI.";

/** Bump when lib/content.ts changes; used by the sitemap and structured data.
 *  Keep the time and timezone: Google rejects a bare date for dateModified. */
export const UPDATED = "2026-12-25T09:00:00+07:00";

/** Open Graph block. A child route replaces its parent's whole openGraph
 *  object, so every page builds its own through here. */
export const og = (path: string, title: string, description: string) => ({
  type: "website" as const,
  url: path,
  title,
  description,
  siteName: profile.shortName,
  locale: "en_US",
  images: [
    {
      url: "/og.png",
      width: 1200,
      height: 630,
      alt: `${profile.name}, Product Owner in Jakarta`,
    },
  ],
});

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: profile.shortName,
      alternateName: [profile.name, "rizkaluthfiani.com"],
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: `${SITE_URL}/`,
      name: TITLE,
      dateModified: UPDATED,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: profile.name,
      alternateName: profile.shortName,
      url: `${SITE_URL}/`,
      jobTitle: profile.title,
      description: DESCRIPTION,
      worksFor: { "@type": "Organization", name: "Terus E-Learning" },
      homeLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jakarta",
          addressCountry: "ID",
        },
      },
      alumniOf: { "@type": "CollegeOrUniversity", name: education[0].school },
      knowsLanguage: ["en", "id"],
      knowsAbout: toolkit
        .filter((g) => g.group !== "Tools")
        .flatMap((g) => g.items),
      sameAs: [profile.linkedin, profile.github, profile.medium],
    },
  ],
};
