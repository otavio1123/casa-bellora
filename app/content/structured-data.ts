import { pageMetadata } from "./seo";
import { author, siteContent } from "./site";

export function createStructuredData(siteUrl: string | null) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteContent.name,
    description: pageMetadata.home.description,
    inLanguage: "pt-BR",
    genre: "Projeto de portfólio",
    ...(siteUrl ? { url: `${siteUrl}/` } : {}),
    author: {
      "@type": "Person",
      name: author.name,
      url: author.linkedin,
    },
  };
}
