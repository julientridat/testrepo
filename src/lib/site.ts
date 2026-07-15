export const SITE = {
  url: "https://marketingjoy.fr",
  name: "MarketingJoy",
  title: "Direction marketing externalisée en abonnement — MarketingJoy",
  description:
    "Direction marketing senior + production augmentée par l'IA, en abonnement à prix fixe. Vous demandez, c'est livré en 48–72 h. Sans engagement, pause à tout moment.",
} as const;

/** Adresse de contact affichée sur le site. */
export const CONTACT_EMAIL = "contact@marketingjoy.fr";

/** Google Calendar — appel découverte de 30 minutes. */
export const SCHEDULER_URL = "https://calendar.app.google/zSC4G63S5SvC2tYw8";

/** Prix unique de l'abonnement (affichage + JSON-LD). */
export const PRICE = "2 500";
export const PRICE_NUMERIC = 2500;

/** JSON-LD ProfessionalService — injecté sur toutes les pages (SEO/AEO). */
export const SERVICE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE.url}/#marketingjoy`,
  name: "MarketingJoy",
  description:
    "Direction marketing externalisée en abonnement : stratégie senior et production augmentée par l'IA pour PME, livrée en 48–72 h.",
  url: SITE.url,
  email: CONTACT_EMAIL,
  areaServed: "FR",
  founder: {
    "@type": "Person",
    name: "Julien Tridat",
    jobTitle: "Directeur marketing externalisé",
    url: "https://julientridat.com",
  },
  sameAs: ["https://julientridat.com"],
  makesOffer: {
    "@type": "Offer",
    name: "Direction marketing externalisée",
    description:
      "Abonnement mensuel : demandes illimitées (une active à la fois), livraison 48–72 h, pause ou annulation à tout moment. Starter Pack offert la première semaine.",
    price: PRICE_NUMERIC,
    priceCurrency: "EUR",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: PRICE_NUMERIC,
      priceCurrency: "EUR",
      unitText: "mois (HT)",
    },
  },
} as const;
