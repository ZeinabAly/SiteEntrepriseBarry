import { services } from "@/data/services";
import { site } from "@/data/site";

/**
 * Données structurées Schema.org. Aucune adresse postale n'est déclarée tant
 * qu'elle n'a pas été confirmée : ajoutez la propriété "address" ici une fois
 * les informations officielles connues.
 */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "Plumber", "HVACBusiness"],
    "@id": `${site.url}/#entreprise`,
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: "+33765549801",
    email: site.email,
    logo: `${site.url}/brand/logo.png`,
    areaServed: { "@type": "City", name: "Montpellier" },
    slogan: site.signature,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: `${site.url}/services/${s.slug}`, areaServed: "Montpellier" },
      })),
    },
  };
}


/** Données structurées FAQ : uniquement les questions réellement affichées sur la page. */
export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

/** Site web : relie les pages à l'entreprise pour les moteurs de recherche. */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#site`,
    url: site.url,
    name: site.name,
    inLanguage: "fr-FR",
    publisher: { "@id": `${site.url}/#entreprise` },
  };
}

/** Fil d'Ariane (affiché par Google sous l'adresse de la page). */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

/** Une prestation, rattachée à l'entreprise. */
export function serviceSchema(s: { name: string; slug: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.description,
    url: `${site.url}/services/${s.slug}`,
    areaServed: { "@type": "City", name: "Montpellier" },
    provider: { "@id": `${site.url}/#entreprise` },
  };
}
