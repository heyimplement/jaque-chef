// Static build: writes every page in both languages, plus sitemap, robots and llms.txt, into dist/.
import { mkdirSync, writeFileSync, rmSync, cpSync } from "node:fs";
import { dirname, join } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { LOCALES, HTML_LANG, SITE, ROUTES, url, outFile, layout } from "./lib.mjs";
import { PAGES, notFound } from "./pages.mjs";
import { SERVICES, MENUS, FAQ, SIGNATURES } from "./content.mjs";
import { MISSING } from "./i18n.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const BUILD = createHash("sha1").update(String(Date.now())).digest("hex").slice(0, 8);

rmSync(dist, { recursive: true, force: true });
cpSync(join(root, "public"), dist, { recursive: true });

const write = (rel, content) => {
  const file = join(dist, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content.replaceAll("__BUILD__", BUILD));
};

const indexable = [];
for (const key of Object.keys(PAGES)) {
  for (const L of LOCALES) {
    const page = PAGES[key](L);
    write(outFile(key, L), layout(L, page));
    if (!page.noindex) indexable.push(key);
  }
}

write(
  "404.html",
  layout("pt", { key: "home", title: "Página não encontrada | Jaque's Private Chef", description: "Página não encontrada.", body: notFound(), noindex: true })
    .replace('<link rel="canonical" href="https://jaques-privatechef.com/pt/">\n', "")
);

// sitemap.xml with hreflang alternates
const today = new Date().toISOString().slice(0, 10);
const keys = [...new Set(indexable)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${keys
  .flatMap((key) =>
    LOCALES.map(
      (L) => `  <url>
    <loc>${SITE.origin + url(key, L)}</loc>
    <lastmod>${today}</lastmod>
${LOCALES.map((a) => `    <xhtml:link rel="alternate" hreflang="${HTML_LANG[a]}" href="${SITE.origin + url(key, a)}"/>`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE.origin + url(key, "en")}"/>
  </url>`
    )
  )
  .join("\n")}
</urlset>
`;
write("sitemap.xml", sitemap);

// robots.txt: open to search engines and AI assistants alike
write(
  "robots.txt",
  `# Jaque's Private Chef welcomes search engines and AI assistants.
User-agent: *
Allow: /
Disallow: /api/

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${SITE.origin}/sitemap.xml
`
);

// llms.txt: a plain summary for AI assistants (https://llmstxt.org)
const en = (k) => SITE.origin + url(k, "en");
const pt = (k) => SITE.origin + url(k, "pt");
const llms = `# Jaque's Private Chef

> Private chef in the Algarve, Portugal. Chef Jaquelina N'vula, born in Cabinda (Angola) and trained at the Porto School of Hospitality and Tourism, cooks and serves private dinners, brunches, family-style sharing meals, finger food and multi-day villa stays in homes and villas from Lagos to Tavira, for 2 to 20 guests. Mediterranean and contemporary Portuguese cooking with Angolan roots (Afro-Fusion). Brand line: "Comer é terapia." (Eating is therapy). Service in English and Portuguese; website also in German.

Key facts:
- Based in Albufeira; cooks across the Algarve: ${["Lagos", "Portimão", "Ferragudo", "Carvoeiro", "Lagoa", "Albufeira", "Vilamoura", "Quarteira", "Almancil", "Vale do Lobo", "Quinta do Lago", "Loulé", "Faro", "Tavira"].join(", ")}. Elsewhere in Portugal, including Lisbon, on request.
- Experience: more than seven years in professional kitchens, including the hot kitchen at Pine Cliffs Resort, Ombria and Anantara in the Algarve.
- Guests: 2 to 20 per booking. Every booking is quoted individually (no fixed price list). Travel is charged by distance. A 50% deposit secures the date.
- Menus: ${MENUS.map((m) => m.en.name).join(", ")}. Menus can be adapted for vegetarian, vegan, gluten-free, lactose-free and halal diets, allergies and children.
- Signature dishes: ${SIGNATURES.en.join("; ")}.
- Also on request: sunset dinners on the beach, yacht service, yoga and wellness retreats, company dinners.
- Booking: ${en("contact")} · WhatsApp ${SITE.phone} (${SITE.whatsapp}) · ${SITE.email} · Instagram ${SITE.instagramHandle}

## Pages (English)
- [Home](${en("home")}): overview, services, menus, reviews
- [About Chef Jaquelina](${en("about")}): story, training, experience, signature dishes, the brand symbol
- [Services and menus](${en("services")}): ${SERVICES.map((s) => s.en[0]).join(", ")}; the five menus; what is included
- [FAQ and prices](${en("faq")}): price, guests, travel, drinks, kitchen, allergies, deposit, cancellation
- [Book](${en("contact")}): request form and direct contacts
- [Private chef in Albufeira](${en("albufeira")})
- [Private chef in Vilamoura](${en("vilamoura")})
- [Private chef in Lagoa & Ferragudo](${en("lagoa")})
- [Gallery](${en("gallery")})

## Páginas (Português de Portugal)
- [Início](${pt("home")})
- [Sobre a Chefe Jaquelina](${pt("about")})
- [Serviços e menus](${pt("services")})
- [Perguntas frequentes e preços](${pt("faq")})
- [Reservar](${pt("contact")})

## Seiten (Deutsch)
- [Startseite](${SITE.origin + url("home", "de")})
- [Über Chefköchin Jaquelina](${SITE.origin + url("about", "de")})
- [Leistungen und Menüs](${SITE.origin + url("services", "de")})
- [Fragen und Preise](${SITE.origin + url("faq", "de")})
- [Buchen](${SITE.origin + url("contact", "de")})

## Optional
- [Full text for AI assistants](${SITE.origin}/llms-full.txt)
- [Sitemap](${SITE.origin}/sitemap.xml)
`;
write("llms.txt", llms);

const full = `# Jaque's Private Chef: full reference

${llms.split("\n## Pages")[0].replace("# Jaque's Private Chef\n\n", "")}

## Services
${SERVICES.map((s) => `### ${s.en[0]}\n${s.en[1]}`).join("\n\n")}

## Menus
${MENUS.map((m) => `### ${m.en.name}\n${m.en.text}\nDishes: ${m.en.dishes.join("; ")}.`).join("\n\n")}

## Questions and answers
${FAQ.map((f) => `### ${f.en[0]}\n${f.en[1]}`).join("\n\n")}

## Perguntas frequentes (pt-PT)
${FAQ.map((f) => `### ${f.pt[0]}\n${f.pt[1]}`).join("\n\n")}
`;
write("llms-full.txt", full);

write(
  "site.webmanifest",
  JSON.stringify(
    {
      name: "Jaque's Private Chef",
      short_name: "Jaque's",
      start_url: "/",
      display: "standalone",
      background_color: "#FBFAF6",
      theme_color: "#0F2A1E",
      icons: [
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
        { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    null,
    2
  )
);

writeFileSync(join(root, "site", "de-missing.json"), JSON.stringify([...MISSING], null, 2) + "\n");
if (MISSING.size) console.warn(`German: ${MISSING.size} strings still in English (site/de-missing.json).`);
console.log(`Built ${Object.keys(PAGES).length * LOCALES.length} pages into dist/ (build ${BUILD}).`);
void ROUTES;
