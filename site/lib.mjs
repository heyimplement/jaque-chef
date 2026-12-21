// Shared helpers, routes and the page layout for the static build.
import { readFileSync } from "node:fs";
import { deDeep } from "./i18n.mjs";

export const SITE = {
  origin: "https://jaques-privatechef.com",
  name: "Jaque's Private Chef",
  chef: "Jaquelina N'vula",
  phone: "+351 932 405 317",
  phoneHref: "tel:+351932405317",
  whatsapp: "https://wa.me/351932405317",
  email: "jaquelinanvula@gmail.com",
  instagram: "https://www.instagram.com/jaques_private/",
  instagramHandle: "@jaques_private",
  google: "https://www.google.com/search?kgmid=/g/11nvbgtpfy",
};

export const LOCALES = ["en", "pt", "de"];
export const HTML_LANG = { en: "en", pt: "pt-PT", de: "de" };
export const OG_LOCALE = { en: "en_GB", pt: "pt_PT", de: "de_DE" };
const PREFIX = { en: "/", pt: "/pt/", de: "/de/" };
export const LANG_LABEL = { en: ["EN", "View in English"], pt: ["PT", "Ver em português"], de: ["DE", "Auf Deutsch ansehen"] };

// Same slugs in both languages, so the current URLs (and their Google rankings) stay as they are.
export const ROUTES = {
  home: "",
  about: "about",
  services: "services",
  gallery: "gallery",
  faq: "faq",
  contact: "contact",
  albufeira: "private-chef-albufeira",
  vilamoura: "private-chef-vilamoura",
  lagoa: "private-chef-lagoa-ferragudo",
  legal: "legal",
  privacy: "privacy",
  thanks: "thanks",
};

export function url(key, L, hash = "") {
  const slug = ROUTES[key];
  const prefix = PREFIX[L];
  return prefix + slug + (hash ? "#" + hash : "");
}

export function outFile(key, L) {
  const slug = ROUTES[key];
  const dir = PREFIX[L].slice(1);
  return dir + (slug ? slug + ".html" : "index.html");
}

export const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Pick the text for the language: Portuguese, English, or German (translated from the English, see i18n.mjs).
export const tr = (L) => (pt, en) => (L === "pt" ? pt : L === "de" ? deDeep(en) : en);

const IMAGES = JSON.parse(readFileSync(new URL("./images.json", import.meta.url), "utf8"));

/** Responsive <img>. Every photo exists at 700 px (name-700.webp) and at full size (name.webp). */
export function img(name, alt, { sizes = "(min-width: 900px) 50vw, 100vw", cls = "", eager = false } = {}) {
  const dim = IMAGES[name];
  if (!dim) throw new Error("Unknown image: " + name);
  const [w, h] = dim;
  const srcset = w > 700 ? `/img/${name}-700.webp 700w, /img/${name}.webp ${w}w` : `/img/${name}.webp ${w}w`;
  return `<img src="/img/${name}.webp" srcset="${srcset}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${
    cls ? ` class="${cls}"` : ""
  } ${eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"'}>`;
}

export const TOWNS = [
  "Lagos", "Portimão", "Ferragudo", "Carvoeiro", "Lagoa", "Albufeira", "Vilamoura",
  "Quarteira", "Almancil", "Vale do Lobo", "Quinta do Lago", "Loulé", "Faro", "Tavira",
];

const TOWN_PAGE = { Albufeira: "albufeira", Vilamoura: "vilamoura", Ferragudo: "lagoa", Lagoa: "lagoa", Carvoeiro: "lagoa" };

export function townList(L) {
  return `<ul class="towns">${TOWNS.map((t) =>
    TOWN_PAGE[t] ? `<li><a href="${url(TOWN_PAGE[t], L)}">${t}</a></li>` : `<li>${t}</li>`
  ).join("")}</ul>`;
}

const ICON = {
  whatsapp: `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>`,
};

export function ctaBand(L, { title, text, dark = false } = {}) {
  const t = tr(L);
  return `<section class="cta-band${dark ? "" : " light"}" aria-labelledby="cta-title">
  <div class="wrap narrow center">
    <img class="cta-symbol" src="/brand/simbolo-${dark ? "cal" : "verde"}.svg" alt="" width="64" height="64" loading="lazy">
    <h2 id="cta-title" class="display-m">${title || t("Diga-me a data e a ocasião", "Tell me the date and the occasion")}</h2>
    <p class="lead">${text || t("Eu respondo com uma proposta de menu e um orçamento claro.", "I will come back to you with a menu proposal and a clear quote.")}</p>
    <div class="actions center">
      <a class="btn" href="${url("contact", L)}">${t("Reservar uma noite", "Request an evening")}</a>
      <a class="btn btn-ghost" href="${SITE.whatsapp}" rel="noopener">${ICON.whatsapp}<span>${t("Enviar mensagem por WhatsApp", "Message on WhatsApp")}</span></a>
    </div>
    <p class="signature" lang="pt-PT">Comer é terapia.</p>
  </div>
</section>`;
}

function nav(L, current) {
  const t = tr(L);
  const items = [
    ["about", t("Sobre", "About")],
    ["services", t("Serviços", "Services")],
    ["gallery", t("Galeria", "Gallery")],
    ["faq", t("Perguntas", "FAQ")],
  ];
  return items
    .map(([k, label]) => `<li><a href="${url(k, L)}"${k === current ? ' aria-current="page"' : ""}>${label}</a></li>`)
    .join("");
}

function header(L, key) {
  const t = tr(L);
  const others = LOCALES.filter((l) => l !== L);
  const target = key === "thanks" ? "home" : key;
  return `<a class="skip" href="#main">${t("Saltar para o conteúdo", "Skip to content")}</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="${url("home", L)}" aria-label="Jaque's Private Chef, ${t("página inicial", "home")}">
      <img src="/brand/logo-h-cal.svg" alt="Jaque's Private Chef" width="190" height="83">
    </a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" data-open="${t("Abrir menu", "Open menu")}" data-close="${t("Fechar menu", "Close menu")}" aria-label="${t("Abrir menu", "Open menu")}"><span></span><span></span></button>
    <nav id="site-nav" class="site-nav" aria-label="${t("Principal", "Main")}">
      <ul>${nav(L, key)}</ul>
      <a class="btn btn-small" href="${url("contact", L)}">${t("Reservar", "Book")}</a>
      <p class="langs">${others.map((o) => `<a class="lang" href="${url(target, o)}" hreflang="${HTML_LANG[o]}" lang="${HTML_LANG[o]}">${LANG_LABEL[o][0]}<span class="sr-only"> ${LANG_LABEL[o][1]}</span></a>`).join("")}</p>
    </nav>
  </div>
</header>`;
}

function footer(L) {
  const t = tr(L);
  const year = new Date().getFullYear();
  return `<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      <img src="/brand/logo-cal.svg" alt="Jaque's Private Chef" width="170" height="150" loading="lazy">
      <p class="signature soft" lang="pt-PT">Comer é terapia.</p>
    </div>
    <div>
      <p class="eyebrow">${t("Contacto", "Contact")}</p>
      <ul class="plain">
        <li><a href="${SITE.whatsapp}" rel="noopener">WhatsApp ${SITE.phone}</a></li>
        <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
        <li><a href="${SITE.instagram}" rel="noopener">Instagram ${SITE.instagramHandle}</a></li>
      </ul>
    </div>
    <div>
      <p class="eyebrow">${t("A casa", "The house")}</p>
      <ul class="plain">
        <li><a href="${url("about", L)}">${t("Sobre a Jaquelina", "About Jaquelina")}</a></li>
        <li><a href="${url("services", L)}">${t("Serviços e menus", "Services and menus")}</a></li>
        <li><a href="${url("gallery", L)}">${t("Galeria", "Gallery")}</a></li>
        <li><a href="${url("faq", L)}">${t("Perguntas frequentes", "Questions and answers")}</a></li>
        <li><a href="${url("contact", L)}">${t("Reservar", "Book")}</a></li>
      </ul>
    </div>
    <div>
      <p class="eyebrow">${t("Onde cozinho", "Where I cook")}</p>
      <ul class="plain">
        <li><a href="${url("albufeira", L)}">${t("Chef privado em Albufeira", "Private chef in Albufeira")}</a></li>
        <li><a href="${url("vilamoura", L)}">${t("Chef privado em Vilamoura", "Private chef in Vilamoura")}</a></li>
        <li><a href="${url("lagoa", L)}">${t("Chef privado em Lagoa & Ferragudo", "Private chef in Lagoa & Ferragudo")}</a></li>
        <li>${t("Todo o Algarve, de Lagos a Tavira", "All of the Algarve, from Lagos to Tavira")}</li>
      </ul>
    </div>
  </div>
  <div class="wrap footer-base">
    <p>© ${year} Jaque's Private Chef · Algarve, Portugal</p>
    <p><a href="${url("legal", L)}">${t("Informação legal", "Legal notice")}</a> · <a href="${url("privacy", L)}">${t("Privacidade", "Privacy")}</a> · <a href="https://www.livroreclamacoes.pt" rel="noopener">${t("Livro de Reclamações", "Complaints book")}</a></p>
  </div>
  <p class="wrap made-by">Made by Implement</p>
</footer>`;
}

/**
 * Full HTML document.
 * page = { key, title, description, body, schema: [], noindex, image }
 */
export function layout(L, page) {
  const { key, title, description, body, schema = [], noindex = false, image = "/img/og-image.jpg" } = page;
  const canonical = SITE.origin + url(key, L);
  const alternates = noindex
    ? ""
    : LOCALES.map((l) => `<link rel="alternate" hreflang="${HTML_LANG[l]}" href="${SITE.origin + url(key, l)}">`).join("\n") +
      `\n<link rel="alternate" hreflang="x-default" href="${SITE.origin + url(key, "en")}">`;
  const ld = schema.length
    ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": schema })}</script>`
    : "";
  return `<!doctype html>
<html lang="${HTML_LANG[L]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<link rel="canonical" href="${canonical}">
${alternates}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Jaque's Private Chef">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.origin + image}">
<meta property="og:locale" content="${OG_LOCALE[L]}">
${LOCALES.filter((l) => l !== L).map((l) => `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}">`).join("\n")}
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0F2A1E">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fonts/cormorant-300.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/josefin-300.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css?v=__BUILD__">
<link rel="alternate" type="text/plain" title="LLM summary" href="/llms.txt">
${ld}
</head>
<body class="page-${key}">
${header(L, key)}
<main id="main">
${body}
</main>
${footer(L)}
<a class="wa-float" href="${SITE.whatsapp}" rel="noopener" aria-label="${tr(L)("Enviar mensagem à Chefe Jaquelina por WhatsApp", "Message Chef Jaquelina on WhatsApp")}">${ICON.whatsapp}</a>
<script src="/js/site.js?v=__BUILD__" defer></script>
</body>
</html>
`;
}
