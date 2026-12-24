import type { ReactNode } from "react";

export const SITE_URL = "https://www.silentra.me";

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Silentra",
  url: SITE_URL,
  description:
    "Desenvolvimento de websites, landing pages, aplicações web, SaaS, automações e software à medida para negócios em qualquer parte do mundo.",
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/silentra-logo.png`,
    width: 500,
    height: 500,
  },
  email: "support@silentra.me",
  telephone: "+351965671355",
  areaServed: "Worldwide",
};

export function JsonLd({ data }: { data: object }) {
  const serialized = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}
