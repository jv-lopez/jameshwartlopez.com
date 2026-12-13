import { siteConfig } from "@/config/site";

/** schema.org Person for the site owner, linked to ChessNam. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    image: `${siteConfig.url}/images/profile.png`,
    jobTitle: "Full-stack engineer",
    homeLocation: {
      "@type": "Place",
      name: "Danao City, Cebu, Philippines",
    },
    worksFor: {
      "@type": "Organization",
      name: "ChessNam",
      url: siteConfig.chessnam.home,
    },
    sameAs: [
      siteConfig.links.github,
      siteConfig.links.twitter,
      siteConfig.links.meta,
    ],
  };
}
