import { HOME_FAQS, SHOW_FORMATS, SITE_CONFIG } from "@/data/site";

export function getGlobalJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.url}/#website`,
        url: SITE_CONFIG.url,
        name: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
        description:
          "Cantor e banda para casamentos, eventos corporativos, aniversários adultos e bodas em todo o Brasil. Clássicos elegantes do receptivo à pista.",
        inLanguage: "pt-BR",
      },
      {
        "@type": ["Person", "MusicGroup"],
        "@id": `${SITE_CONFIG.url}/#artist`,
        name: SITE_CONFIG.name,
        alternateName: SITE_CONFIG.tagline,
        url: SITE_CONFIG.url,
        description:
          "Gabriel Locher, O Novo Crooner Brasileiro. Formado em Música pela USP, apresenta shows de clássicos elegantes que começam leves no receptivo e evoluem até a pista de dança, em quatro formatos musicais para eventos em todo o Brasil.",
        genre: [
          "Crooner",
          "Jazz",
          "Classic Pop",
          "Big Band",
          "MPB Clássica",
          "Música para Eventos",
        ],
        areaServed: {
          "@type": "Country",
          name: "Brasil",
        },
        homeLocation: {
          "@type": "Place",
          name: SITE_CONFIG.baseCity,
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Universidade de São Paulo (USP)",
        },
        sameAs: [
          SITE_CONFIG.social.instagram,
          SITE_CONFIG.social.youtube,
          SITE_CONFIG.social.spotify,
        ],
      },
      {
        "@type": "OfferCatalog",
        "@id": `${SITE_CONFIG.url}/#formats`,
        name: "Formatos Musicais Gabriel Locher",
        itemListElement: SHOW_FORMATS.map((format, index) => ({
          "@type": "Offer",
          position: index + 1,
          itemOffered: {
            "@type": "Service",
            name: `Show ${format.name} — Gabriel Locher`,
            description: `${format.formation}. ${format.summary} Ideal para: ${format.idealFor}.`,
            url: `${SITE_CONFIG.url}/formatos/${format.slug}`,
            areaServed: {
              "@type": "Country",
              name: "Brasil",
            },
          },
        })),
      },
    ],
  };
}

export function getFaqJsonLd(
  faqs: ReadonlyArray<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getHomeFaqJsonLd() {
  return getFaqJsonLd(HOME_FAQS);
}

export function getServiceJsonLd(params: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    description: params.description,
    serviceType: params.serviceType,
    url: `${SITE_CONFIG.url}${params.path}`,
    provider: {
      "@id": `${SITE_CONFIG.url}/#artist`,
    },
    areaServed: {
      "@type": "Country",
      name: "Brasil",
    },
  };
}

export function getBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.path}`,
    })),
  };
}

export function getArticleJsonLd(params: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.title,
    description: params.description,
    url: `${SITE_CONFIG.url}${params.path}`,
    inLanguage: "pt-BR",
    author: {
      "@id": `${SITE_CONFIG.url}/#artist`,
    },
    publisher: {
      "@id": `${SITE_CONFIG.url}/#artist`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.url}${params.path}`,
    },
  };
}
