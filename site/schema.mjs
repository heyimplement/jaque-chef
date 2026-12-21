// Structured data (schema.org JSON-LD) shared by every page.
import { SITE, TOWNS, HTML_LANG, url, tr } from "./lib.mjs";
import { deDeep } from "./i18n.mjs";

const O = SITE.origin;

export function business(L) {
  return {
    "@type": "LocalBusiness",
    "@id": O + "/#business",
    additionalType: "https://en.wikipedia.org/wiki/Personal_chef",
    name: "Jaque's Private Chef",
    alternateName: ["Jaque's", "Private Chef Jaquelina", "Chefe Jaquelina"],
    slogan: "Comer é terapia.",
    description: tr(L)("Chef privada no Algarve. Jantares privados, brunches, refeições de partilha e estadias de vários dias em villas e casas, de Lagos a Tavira. Cozinha mediterrânica com raízes angolanas.", "Private chef in the Algarve. Private dinners, brunches, family-style sharing and multi-day villa stays in homes and villas from Lagos to Tavira. Mediterranean cooking with Angolan roots."),
    url: O + "/",
    logo: O + "/brand/logo.png",
    image: [O + "/img/og-image.jpg", O + "/img/chef-jaquelina.webp"],
    telephone: SITE.phone,
    email: SITE.email,
    priceRange: "€€€",
    currenciesAccepted: "EUR",
    address: { "@type": "PostalAddress", addressLocality: "Albufeira", addressRegion: "Faro", postalCode: "8200", addressCountry: "PT" },
    areaServed: [
      ...TOWNS.map((name) => ({ "@type": "City", name })),
      { "@type": "AdministrativeArea", name: "Algarve" },
      { "@type": "Country", name: "Portugal" },
    ],
    knowsLanguage: ["pt", "en", "de"],
    founder: { "@id": O + "/#chef" },
    employee: { "@id": O + "/#chef" },
    sameAs: [SITE.instagram, SITE.google],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "reservations",
      telephone: SITE.phone,
      email: SITE.email,
      availableLanguage: ["Portuguese", "English"],
    },
    makesOffer: services(L).map((s) => ({ "@type": "Offer", itemOffered: { "@id": s["@id"] } })),
  };
}

export function chef(L) {
  return {
    "@type": "Person",
    "@id": O + "/#chef",
    name: "Jaquelina N'vula",
    alternateName: ["Jaque", "Chefe Jaquelina", "Jaquelina Nvula"],
    jobTitle: tr(L)("Chef privada", "Private chef"),
    image: O + "/img/chef-jaquelina.webp",
    birthPlace: { "@type": "Place", name: "Cabinda, Angola" },
    nationality: { "@type": "Country", name: "Angola" },
    alumniOf: { "@type": "EducationalOrganization", name: "Escola de Hotelaria e Turismo do Porto" },
    worksFor: { "@id": O + "/#business" },
    knowsAbout: L === "pt" ? ["Private dining", "Cozinha mediterrânica", "Cozinha portuguesa contemporânea", "Cozinha angolana", "Afro-Fusion", "Brunch", "Grelhados", "Sushi", "Dietas especiais e alergias"] : L === "de" ? deDeep(["Private dining", "Mediterranean cuisine", "Contemporary Portuguese cuisine", "Angolan cuisine", "Afro-Fusion", "Brunch", "Live-fire grilling", "Sushi", "Special diets and allergies"]) : ["Private dining", "Mediterranean cuisine", "Contemporary Portuguese cuisine", "Angolan cuisine", "Afro-Fusion", "Brunch", "Live-fire grilling", "Sushi", "Special diets and allergies"],
    sameAs: [SITE.instagram],
  };
}

export function website() {
  return {
    "@type": "WebSite",
    "@id": O + "/#website",
    url: O + "/",
    name: "Jaque's Private Chef",
    inLanguage: ["pt-PT", "en", "de"],
    publisher: { "@id": O + "/#business" },
  };
}

export function services(L) {
  const list = [
    ["private-dinners", tr(L)("Jantares privados", "Private dinners"), tr(L)("Um menu escrito para os seus convidados, cozinhado e servido na sua casa ou villa, prato a prato ou para partilhar.", "A menu written for your guests, cooked and served in your home or villa, course by course or to share.")],
    ["brunch", tr(L)("Pequeno-almoço e brunch", "Breakfast and brunch"), tr(L)("Pequeno-almoço privado ou brunch generoso com pratos doces e salgados, sumo, água, chá e café.", "A private breakfast or a generous brunch with sweet and savoury dishes, juice, water, tea and coffee.")],
    ["sharing", tr(L)("Partilha ao estilo familiar e buffets", "Family-style sharing and buffets"), tr(L)("Travessas para partilhar à mesa ou buffet, para grupos maiores.", "Platters to share at the table or a buffet, for larger groups.")],
    ["finger-food", tr(L)("Finger food e coffee breaks", "Finger food and coffee breaks"), tr(L)("Pequenos pratos para celebrações e coffee breaks para reuniões e workshops.", "Small plates for celebrations and coffee breaks for meetings and workshops.")],
    ["villa-stays", tr(L)("Estadias de vários dias em villa", "Multi-day villa stays"), tr(L)("Pequeno-almoço, almoço e jantar planeados ao longo das férias, com noites temáticas.", "Breakfast, lunch and dinner planned across the holiday, with themed evenings.")],
  ];
  return list.map(([id, name, description]) => ({
    "@type": "Service",
    "@id": O + "/#service-" + id,
    name,
    description,
    serviceType: tr(L)("Chef privado", "Private chef"),
    provider: { "@id": O + "/#business" },
    areaServed: { "@type": "AdministrativeArea", name: "Algarve" },
  }));
}

export function webpage(L, key, name, description, crumbs = []) {
  const id = O + url(key, L);
  const page = {
    "@type": key === "about" ? "AboutPage" : key === "contact" ? "ContactPage" : key === "faq" ? "FAQPage" : "WebPage",
    "@id": id,
    url: id,
    name,
    description,
    inLanguage: HTML_LANG[L],
    isPartOf: { "@id": O + "/#website" },
    about: { "@id": O + "/#business" },
  };
  if (crumbs.length) {
    page.breadcrumb = {
      "@type": "BreadcrumbList",
      itemListElement: [[tr(L)("Início", "Home"), url("home", L)], ...crumbs].map(([n, u], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: n,
        item: O + u,
      })),
    };
  }
  return page;
}
