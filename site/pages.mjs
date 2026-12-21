// Every page of the site, in European Portuguese (pt) and English (en).
import { SITE, url, tr, img, esc, townList, ctaBand, TOWNS } from "./lib.mjs";
import { SERVICES, MENUS, SIGNATURES, REVIEWS, GALLERY, FAQ, TRAVESSIA } from "./content.mjs";
import { business, chef, website, services as serviceSchema, webpage } from "./schema.mjs";

const base = (L) => [business(L), chef(L), website()];

// Muted, looping background video, faded over Verde Noite (see .has-video in site.css)
function bgVideo(name) {
  return `<video class="bg-video" autoplay muted loop playsinline preload="metadata" poster="/video/${name}.webp" aria-hidden="true" tabindex="-1">
    <source src="/video/${name}.mp4" type="video/mp4">
  </video>`;
}

function pageHead(L, { eyebrow, title, lead, video }) {
  return `<header class="page-head${video ? " has-video" : ""}">
  ${video ? bgVideo(video) : ""}
  <div class="wrap narrow">
    ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ""}
    <h1 class="display-l">${title}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ""}
  </div>
</header>`;
}

function reviews(L, limit = 4) {
  const t = tr(L);
  return `<section class="section reviews light" aria-labelledby="reviews-title">
  <div class="wrap">
    <div class="section-head center">
      <p class="eyebrow">${t("Avaliações no Google", "Google reviews")}</p>
      <h2 id="reviews-title" class="display-m">${t("O que dizem os convidados", "What guests say")}</h2>
    </div>
    <div class="review-grid">
      ${REVIEWS.slice(0, limit)
        .map(
          (r) => `<figure class="review">
        <p class="stars" role="img" aria-label="${t("5 estrelas", "5 stars")}">★★★★★</p>
        <blockquote lang="en"><p>“${esc(r.quote)}”</p></blockquote>
        <figcaption>${r.name} · ${r[L]}</figcaption>
      </figure>`
        )
        .join("")}
    </div>
    <p class="center small muted">${t("Avaliações de cinco estrelas no Google, citadas na língua original.", "Five-star Google reviews, quoted in their original language.")} <a href="${SITE.google}" rel="noopener">${t("Ler no Google", "Read them on Google")}</a></p>
  </div>
</section>`;
}

function steps(L) {
  const t = tr(L);
  const s = [
    [t("O seu pedido", "Your request"), t("Diga-me a data, o local, quantos convidados são e o que alguém não pode comer.", "Tell me the date, the place, how many guests you are and anything someone cannot eat.")],
    [t("O menu", "The menu"), t("Escrevo um menu para os seus convidados e envio-o com um orçamento claro. Um sinal de 50% garante a data.", "I write a menu for your guests and send it with a clear quote. A 50% deposit secures the date.")],
    [t("A noite", "The evening"), t("Chego com as compras feitas, cozinho e finalizo tudo no local e sirvo como combinámos.", "I arrive with the shopping done, cook and finish everything on site, and serve it the way we agreed.")],
    [t("Depois", "After"), t("A sua cozinha fica limpa e arrumada. Só fica a noite.", "Your kitchen is left clean and organised. All you keep is the evening.")],
  ];
  return `<section class="section steps-section light" aria-labelledby="steps-title">
  <div class="wrap">
    <div class="section-head">
      <p class="eyebrow">${t("Como funciona", "How it works")}</p>
      <h2 id="steps-title" class="display-m">${t("Quatro passos até à sua noite", "Four steps to your evening")}</h2>
    </div>
    <ol class="steps">
      ${s.map(([h, p], i) => `<li><span class="step-n">0${i + 1}</span><h3>${h}</h3><p>${p}</p></li>`).join("")}
    </ol>
  </div>
</section>`;
}

function towns(L) {
  const t = tr(L);
  return `<section class="section towns-section has-video" aria-labelledby="towns-title">
  ${bgVideo("avental-da-jaque")}
  <div class="wrap narrow center">
    <p class="eyebrow">${t("Onde cozinho", "Where I cook")}</p>
    <h2 id="towns-title" class="display-m">${t("Em todo o Algarve", "Across the Algarve")}</h2>
    ${townList(L)}
    <p class="muted">${t("A pedido, em qualquer ponto de Portugal, incluindo Lisboa.", "On request anywhere in Portugal, including Lisbon.")}</p>
  </div>
</section>`;
}

function menuCards(L, { full = false } = {}) {
  return MENUS.map((m) => {
    const c = m[L];
    const media = m.img
      ? `<div class="menu-media">${img(m.img, c.alt, { sizes: "(min-width: 900px) 33vw, 100vw" })}</div>`
      : `<div class="menu-media menu-word" aria-hidden="true"><span>${m.word}</span></div>`;
    return `<article class="menu-card" id="${m.id}">
      ${media}
      <div class="menu-body">
        <p class="eyebrow accent">${m.word}</p>
        <h3>${c.name}</h3>
        <p>${c.text}</p>
        ${full ? `<p class="eyebrow small-gap">${L === "pt" ? "Pratos que já cozinhei" : "Dishes I have cooked"}</p>` : ""}
        <ul class="dish-list">${c.dishes.map((d) => `<li>${d}</li>`).join("")}</ul>
      </div>
    </article>`;
  }).join("") + `<article class="menu-card menu-idea">
      <div class="menu-body">
        <p class="eyebrow accent">MESA</p>
        <h3>${L === "pt" ? "Tem outra ideia?" : "Something else in mind?"}</h3>
        <p>${L === "pt" ? "Os cinco menus são um ponto de partida. Um prato, uma cozinha ou uma receita de família: conte-me e, juntos, levamo-lo até à sua mesa." : "The five menus are a starting point. A dish, a cuisine or a family recipe: tell me about it, and together we will put it on your table."}</p>
        <a class="link-arrow" href="${url("contact", L)}">${L === "pt" ? "Partilhe a sua ideia" : "Tell me your idea"}</a>
      </div>
    </article>`;
}

function travessia(L) {
  const t = tr(L);
  const m = TRAVESSIA[L];
  return `<section class="section light travessia" id="travessia" aria-labelledby="travessia-title">
  <div class="wrap">
    <div class="section-head">
      <p class="eyebrow">${m.eyebrow}</p>
      <h2 id="travessia-title" class="display-m">${m.title}</h2>
      <p class="lead">${m.lead}</p>
    </div>
    <ol class="course-grid">
      ${TRAVESSIA.courses.map((c) => {
        const x = c[L];
        return `<li class="course">
        <figure class="course-media">${img(c.img, x.alt, { sizes: "(min-width: 900px) 30vw, 100vw" })}</figure>
        <p class="eyebrow">${x.course}</p>
        <h3>${x.name}</h3>
        <p class="course-sub">${x.sub}</p>
        <p>${x.text}</p>
      </li>`;
      }).join("")}
    </ol>
    <p class="center"><a class="btn" href="${url("contact", L)}">${t("Quero este jantar em minha casa", "I want this dinner at home")}</a></p>
  </div>
</section>`;
}

function travessiaSchema(L) {
  const m = TRAVESSIA[L];
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": SITE.origin + url("home", L, "travessia"),
    name: m.name,
    description: m.lead,
    inLanguage: L === "pt" ? "pt-PT" : "en",
    provider: { "@id": SITE.origin + "/#business" },
    hasMenuSection: TRAVESSIA.courses.map((c) => ({
      "@type": "MenuSection",
      name: c[L].course,
      hasMenuItem: {
        "@type": "MenuItem",
        name: `${c[L].name}: ${c[L].sub}`,
        description: c[L].text,
        image: SITE.origin + "/img/" + c.img + ".webp",
      },
    })),
  };
}

/* ------------------------------------------------------------------ HOME */
function home(L) {
  const t = tr(L);
  const title = t("Chef Privado no Algarve | Jaque's Private Chef", "Private Chef in the Algarve | Jaque's Private Chef");
  const description = t(
    "Chef privada no Algarve: jantares privados, brunches e estadias em villa, cozinhados e servidos na sua casa pela Chefe Jaquelina. Cozinha mediterrânica com raízes angolanas, de 2 a 20 convidados.",
    "Private chef in the Algarve: private dinners, brunches and villa stays, cooked and served in your home by Chef Jaquelina. Mediterranean cooking with Angolan roots, for 2 to 20 guests."
  );
  const body = `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-text">
      <p class="eyebrow">Jaque's Private Chef · Algarve</p>
      <h1 class="display-xl">${t("Chef privado no Algarve, <em>com raízes em Angola.</em>", "Private chef in the Algarve, <em>with Angolan roots.</em>")}</h1>
      <p class="lead">${t(
        "Jantares privados, brunches e estadias em villa, cozinhados e servidos na sua casa pela Chefe Jaquelina, de Lagos a Tavira.",
        "Private dinners, brunches and villa stays, cooked and served in your home by Chef Jaquelina, from Lagos to Tavira."
      )}</p>
      <div class="actions">
        <a class="btn" href="${url("contact", L)}">${t("Reservar uma noite", "Request an evening")}</a>
        <a class="link-arrow" href="${url("services", L)}">${t("Ver serviços e menus", "See services and menus")}</a>
      </div>
    </div>
    <div class="hero-media">
      ${img("chef-jaquelina", t("A Chefe Jaquelina, de dólmã branca, sorri de braços cruzados", "Chef Jaquelina in a white chef's jacket, smiling with her arms crossed"), { sizes: "(min-width: 900px) 45vw, 100vw", eager: true })}
    </div>
  </div>
</section>

<section class="statement has-video">
  ${bgVideo("maos-da-jaque")}
  <div class="wrap narrow center">
    <p class="display-m">${t(
      "Não é um restaurante. É uma chef que vem até à sua mesa, cozinha na sua cozinha, emprata na sua sala de jantar e não deixa nada para trás a não ser a própria noite.",
      "Not a restaurant. A chef who comes to your table, cooks in your kitchen, plates in your dining room and leaves nothing behind but the evening itself."
    )}</p>
    <p class="muted">${t("De dois até vinte convidados, do pequeno-almoço no terraço a um jantar tardio.", "From two guests up to twenty, from breakfast on the terrace to a late dinner.")}</p>
  </div>
</section>

<section class="facts light" aria-label="${t("Em resumo", "At a glance")}">
  <div class="wrap facts-grid">
    <div><p class="fact-n">7+</p><p>${t("anos em cozinhas profissionais", "years in professional kitchens")}</p></div>
    <div><p class="fact-n">2–20</p><p>${t("convidados por reserva", "guests per booking")}</p></div>
    <div><p class="fact-n stars-n" role="img" aria-label="5/5">★★★★★</p><p>${t("avaliações no Google", "reviews on Google")}</p></div>
    <div><p class="fact-n">PT · EN</p><p>${t("atendimento em português e inglês", "service in Portuguese and English")}</p></div>
  </div>
</section>

<section class="section split" aria-labelledby="about-title">
  <div class="wrap split-grid">
    <div class="split-media">${img("chef-jaquelina-batedor", t("A Chefe Jaquelina, de dólmã branca, com um batedor de varas", "Chef Jaquelina in a white chef's jacket, holding a whisk"), { sizes: "(min-width: 900px) 40vw, 100vw" })}</div>
    <div class="split-text">
      <p class="eyebrow">${t("Sobre", "About")}</p>
      <h2 id="about-title" class="display-m">${t("Nascida em Cabinda, a cozinhar no Algarve", "Born in Cabinda, cooking on the Algarve")}</h2>
      <p>${t(
        "Cresci numa família grande, onde cozinhar significava cuidar dos outros, partilhar e juntar as pessoas à volta da mesa. Foi aí que nasceu a minha paixão, que com o tempo se tornou a minha profissão.",
        "I grew up in a large family, where cooking meant caring for others, sharing and bringing people together around the table. That is where my passion began, and over time it became my profession."
      )}</p>
      <p>${t(
        "Formei-me na Escola de Hotelaria e Turismo do Porto e passei mais de sete anos em cozinhas profissionais, incluindo a cozinha quente do Pine Cliffs Resort, do Ombria e do Anantara, no Algarve. Hoje cozinho só para uma mesa de cada vez.",
        "I trained at the Porto School of Hospitality and Tourism and spent more than seven years in professional kitchens, including the hot kitchen at Pine Cliffs Resort, Ombria and Anantara in the Algarve. Today I cook for one table at a time."
      )}</p>
      <p class="signature" lang="pt-PT">Comer é terapia.</p>
      <a class="link-arrow" href="${url("about", L)}">${t("Mais sobre a Jaquelina", "More about Jaquelina")}</a>
    </div>
  </div>
</section>

<section class="section light" aria-labelledby="services-title">
  <div class="wrap">
    <div class="section-head">
      <p class="eyebrow">${t("Serviços", "Services")}</p>
      <h2 id="services-title" class="display-m">${t("O que cozinho para si", "What I cook for you")}</h2>
      <p class="lead">${t("Cada reserva começa com a sua data, os seus convidados e a sua casa.", "Every booking starts with your date, your guests and your home.")}</p>
    </div>
    <ol class="service-list">
      ${SERVICES.map((s, i) => `<li><a href="${url("services", L, s.id)}"><span class="step-n">0${i + 1}</span><span class="service-name">${s[L][0]}</span><span class="service-arrow" aria-hidden="true">→</span></a></li>`).join("")}
    </ol>
    <p class="muted">${t(
      "Para um jantar a dois, uma mesa de amigos, aniversários, férias em família, celebrações íntimas, jantares de empresa e retiros.",
      "For a dinner for two, a table of friends, birthdays and anniversaries, family holidays, intimate celebrations, company dinners and retreats."
    )}</p>
  </div>
</section>

<section class="section menus-section" aria-labelledby="menus-title">
  <div class="wrap">
    <div class="section-head">
      <p class="eyebrow">${t("Menus", "Menus")}</p>
      <h2 id="menus-title" class="display-m">${t("Cinco cozinhas, uma mesa", "Five kitchens, one table")}</h2>
      <p class="lead">${t(
        "Cada menu é um ponto de partida. O menu final é escrito para os seus convidados depois de conversarmos.",
        "Each menu is a starting point. The final one is written for your guests after we speak."
      )}</p>
    </div>
    <div class="menu-grid">${menuCards(L)}</div>
    <p class="center"><a class="link-arrow" href="${url("services", L, "menus")}">${t("Todos os menus e pratos", "All menus and dishes")}</a></p>
  </div>
</section>

${travessia(L)}

<section class="section symbol-section" aria-labelledby="symbol-title">
  <div class="wrap split-grid">
    <div class="symbol-art"><img src="/brand/simbolo-cal.svg" alt="${t("O símbolo da Jaque's: uma tampa de panela vista de cima com um J", "The Jaque's symbol: a pot lid seen from above with a J")}" width="320" height="320" loading="lazy"></div>
    <div class="split-text">
      <p class="eyebrow">${t("O símbolo", "The symbol")}</p>
      <h2 id="symbol-title" class="display-m">${t("A tampa que fala", "The lid that speaks")}</h2>
      <p>${t(
        "Em Cabinda, entre os Woyo, as panelas eram cobertas com tampas de madeira esculpida, os mabaia manzungu. Cada tampa trazia figuras que correspondiam a provérbios, e a refeição chegava à mesa com uma mensagem.",
        "In Cabinda, among the Woyo, pots were covered with carved wooden lids, the mabaia manzungu. Each lid carried figures that stood for proverbs, so a meal arrived at the table with a message."
      )}</p>
      <p>${t(
        "O símbolo da Jaque's é uma tampa vista de cima, com o J desenhado num só fio: Cabinda e o Algarve. Como esses testos, cada jantar leva uma mensagem. A nossa é esta:",
        "The Jaque's symbol is a lid seen from above, with the J drawn in a single thread: Cabinda and the Algarve. Like those lids, every dinner carries a message. Ours is this one:"
      )}</p>
      <p class="signature" lang="pt-PT">Comer é terapia.</p>
    </div>
  </div>
</section>

${steps(L)}

<section class="section gallery-strip" aria-labelledby="gallery-title">
  <div class="wrap">
    <div class="section-head row">
      <div>
        <p class="eyebrow">${t("Galeria", "Gallery")}</p>
        <h2 id="gallery-title" class="display-m">${t("Pratos e noites", "Plates and evenings")}</h2>
      </div>
      <a class="link-arrow" href="${url("gallery", L)}">${t("Ver a galeria", "See the gallery")}</a>
    </div>
  </div>
  <div class="strip" tabindex="0" aria-label="${t("Fotografias de pratos e mesas", "Photos of dishes and tables")}">
    ${GALLERY.slice(0, 10).map(([n, pt, en]) => `<figure>${img(n, L === "pt" ? pt : en, { sizes: "(min-width: 900px) 28vw, 70vw" })}</figure>`).join("")}
  </div>
</section>

${reviews(L)}
${towns(L)}
${ctaBand(L)}`;
  return {
    key: "home",
    title,
    description,
    body,
    schema: [...base(L), ...serviceSchema(L), travessiaSchema(L), webpage(L, "home", title, description)],
  };
}

/* ----------------------------------------------------------------- ABOUT */
function about(L) {
  const t = tr(L);
  const title = t("Chefe Jaquelina, chef privada no Algarve | Jaque's Private Chef", "About Chef Jaquelina, private chef in the Algarve | Jaque's Private Chef");
  const description = t(
    "Nascida em Cabinda, Angola, formada na Escola de Hotelaria e Turismo do Porto, com mais de sete anos em cozinhas como Pine Cliffs, Ombria e Anantara. Conheça a Chefe Jaquelina.",
    "Born in Cabinda, Angola, trained at the Porto School of Hospitality and Tourism, with more than seven years in kitchens such as Pine Cliffs, Ombria and Anantara. Meet Chef Jaquelina."
  );
  const body = `
${pageHead(L, {
  eyebrow: t("Sobre", "About"),
  video: "avental-da-jaque",
  title: t("Chefe Jaquelina, chef privada", "Chef Jaquelina, private chef"),
  lead: t(
    "Chef privada no Algarve, nascida em Angola e formada no Porto, a cozinhar em casas e villas por toda a região.",
    "Private chef in the Algarve, born in Angola and trained in Porto, cooking in homes and villas across the region."
  ),
})}

<section class="section split light">
  <div class="wrap split-grid">
    <div class="split-media">${img("chef-jaquelina-batedor", t("A Chefe Jaquelina, de dólmã branca, com um batedor de varas", "Chef Jaquelina in a white chef's jacket, holding a whisk"), { sizes: "(min-width: 900px) 45vw, 100vw" })}</div>
    <div class="split-text">
      <p class="eyebrow">${t("A minha história", "My story")}</p>
      <h2 class="display-m">${t("Nascida em Cabinda, a cozinhar no Algarve", "Born in Cabinda, cooking on the Algarve")}</h2>
      <p>${t("Sou a Jaque, chef privada e fundadora da Jaque's Private Chef.", "I'm Jaque, a private chef and the founder of Jaque's Private Chef.")}</p>
      <p>${t(
        "A comida faz parte da minha história desde a infância. Cresci numa família grande, onde cozinhar significava cuidar dos outros, partilhar e juntar as pessoas à volta da mesa. Foi aí que nasceu a minha paixão, que com o tempo se tornou a minha profissão.",
        "Food has been part of my story since childhood. I grew up in a large family, where cooking meant caring for others, sharing and bringing people together around the table. That is where my passion began, and over time it became my profession."
      )}</p>
      <p>${t(
        "Com mais de sete anos de experiência em gastronomia e formação profissional na Escola de Hotelaria e Turismo do Porto, desenvolvi um estilo que junta técnica apurada a calor humano e autenticidade. O private dining é a forma de cozinhar que melhor me representa: pessoal, pensada e feita com atenção ao detalhe.",
        "With more than seven years of experience in gastronomy and professional training at the Porto School of Hospitality and Tourism, I have developed a style that blends refined technique with warmth and authenticity. Private dining is the way of cooking that represents me best: personal, thoughtful and made with attention to detail."
      )}</p>
    </div>
  </div>
</section>

<section class="section facts-list" aria-labelledby="journey-title">
  <div class="wrap">
    <div class="section-head">
      <p class="eyebrow">${t("Percurso", "Journey")}</p>
      <h2 id="journey-title" class="display-m">${t("Formação e experiência", "Training and experience")}</h2>
    </div>
    <dl class="timeline">
      <div><dt>${t("Formação", "Training")}</dt><dd>${t("Escola de Hotelaria e Turismo do Porto: gestão e produção de cozinha.", "Porto School of Hospitality and Tourism: kitchen management and production.")}</dd></div>
      <div><dt>${t("Cozinhas profissionais", "Professional kitchens")}</dt><dd>${t("Mais de sete anos em gastronomia, incluindo a cozinha quente do Pine Cliffs Resort, do Ombria e do Anantara, no Algarve.", "More than seven years in gastronomy, including the hot kitchen at Pine Cliffs Resort, Ombria and Anantara, in the Algarve.")}</dd></div>
      <div><dt>${t("Dezembro de 2025", "December 2025")}</dt><dd>${t("Nasce a Jaque's Private Chef. O primeiro jantar privado, a Jaque's Privé Experience, em Albufeira.", "Jaque's Private Chef begins. The first private dinner, Jaque's Privé Experience, in Albufeira.")}</dd></div>
      <div><dt>${t("Maio de 2026", "May 2026")}</dt><dd>${t("Um brunch premium para 25 convidados vindos de Inglaterra.", "A premium brunch for 25 guests from England.")}</dd></div>
      <div><dt>${t("Outubro de 2026", "October 2026")}</dt><dd>${t("Primeiro retiro de yoga e bem-estar, na Aldeia do Meco: cinco dias, 13 participantes, pequenos-almoços e jantares.", "First yoga and wellness retreat, in Aldeia do Meco: five days, 13 guests, breakfasts and dinners.")}</dd></div>
    </dl>
  </div>
</section>

<section class="section split reverse light">
  <div class="wrap split-grid">
    <div class="split-media">${img("dish-afrofusion", t("Carne estufada sobre um puré cremoso com um molho escuro", "Slow-braised meat on a creamy purée with a dark sauce"), { sizes: "(min-width: 900px) 45vw, 100vw" })}</div>
    <div class="split-text">
      <p class="eyebrow">${t("A minha cozinha", "My cooking")}</p>
      <h2 class="display-m">${t("Angolana no coração, contemporânea na forma", "Angolan at heart, contemporary in form")}</h2>
      <p>${t(
        "A minha cozinha junta influências mediterrânicas e africanas, com sabores e referências angolanas que fazem parte das minhas raízes e da minha identidade. Moamba, dendém, gindungo, mandioca e banana-pão estão lado a lado com o peixe do Algarve, o azeite e os legumes da época.",
        "My cooking brings together Mediterranean and African influences, with Angolan flavours and references that are part of my roots and identity. Moamba, dendém, gindungo, cassava and plantain sit next to Algarve fish, olive oil and seasonal vegetables."
      )}</p>
      <p>${t(
        "Começou muito antes da Jaque's Private Chef. Um dos primeiros capítulos foi o Comer Terapia da Jaquelina, e a ideia por trás dele continua a ser a linha pela qual cozinho. Para mim, a comida não é só sabor. É ambiente, emoção e a criação de memórias que ficam muito depois de a mesa ser levantada.",
        "It began long before Jaque's Private Chef. One of its first chapters was Comer Terapia da Jaquelina, and the idea behind it is still the line I cook by. For me, food is not only about flavour. It is about atmosphere, emotion and creating memories that stay long after the table is cleared."
      )}</p>
      <p class="signature" lang="pt-PT">Comer é terapia.</p>
    </div>
  </div>
</section>

<section class="section signatures" aria-labelledby="sig-title">
  <div class="wrap narrow center">
    <p class="eyebrow">${t("Pratos de assinatura", "Signature dishes")}</p>
    <h2 id="sig-title" class="display-m">${t("Sabores de Angola e do Mediterrâneo", "Flavours of Angola and the Mediterranean")}</h2>
    <ul class="menu-list">${SIGNATURES[L].map((d) => `<li>${d}</li>`).join("")}</ul>
  </div>
</section>

<section class="section split light">
  <div class="wrap split-grid">
    <div class="split-media">${img("chef-jaquelina-vara", t("A Chefe Jaquelina com uma vara de arames", "Chef Jaquelina holding a whisk"), { sizes: "(min-width: 900px) 40vw, 100vw" })}</div>
    <div class="split-text">
      <p class="eyebrow">${t("Como trabalho", "How I work")}</p>
      <h2 class="display-m">${t("Cada serviço liderado por mim", "Every service led by me")}</h2>
      <p>${t(
        "Cada experiência é criada em torno do cliente, da ocasião e do espaço. Lidero pessoalmente cada serviço e, quando a dimensão ou a complexidade de uma reserva o exige, trabalho com assistentes, para que a mesa esteja bem acompanhada enquanto eu cozinho.",
        "Every experience is created around the client, the occasion and the setting. I lead every service myself, and when the size or complexity of a booking needs it, I work with assistants so the table is looked after while I cook."
      )}</p>
      <p>${t(
        "Prefiro levar a minha própria loiça e peças de serviço, porque as conheço bem e me ajudam a manter a apresentação do meu trabalho. Antes de uma reserva numa casa que não conheço, posso pedir algumas fotografias da cozinha.",
        "I prefer to bring my own tableware and service pieces, because I know them well and they help me keep the presentation of my work. Before a booking in an unfamiliar home, I may ask for a few photos of the kitchen."
      )}</p>
      <p class="eyebrow small-gap">${t("Menus adaptados", "Adapted menus")}</p>
      <p>${t(
        "Vegetariano · vegano · sem glúten · sem lactose · halal · alergias e intolerâncias · menus infantis, com aviso prévio e avaliação das condições da cozinha.",
        "Vegetarian · vegan · gluten-free · lactose-free · halal · allergies and intolerances · children's menus, with advance notice and an assessment of the kitchen."
      )}</p>
    </div>
  </div>
</section>

<section class="section symbol-section" aria-labelledby="symbol-title">
  <div class="wrap split-grid">
    <div class="symbol-art"><img src="/brand/simbolo-cal.svg" alt="${t("O símbolo da Jaque's: uma tampa de panela vista de cima com um J", "The Jaque's symbol: a pot lid seen from above with a J")}" width="320" height="320" loading="lazy"></div>
    <div class="split-text">
      <p class="eyebrow">${t("O símbolo", "The symbol")}</p>
      <h2 id="symbol-title" class="display-m">${t("A tampa que fala", "The lid that speaks")}</h2>
      <p>${t(
        "Entre os Woyo de Cabinda, as panelas eram cobertas com testos de madeira esculpida, os mabaia manzungu. Cada tampa trazia, em relevo, figuras que correspondiam a provérbios. No fim da refeição, o marido trocava a tampa da panela que a mulher lhe servira por outra, que falava por ele: esperança, saudade, fidelidade, ou um pedido de paz.",
        "Among the Woyo of Cabinda, pots were covered with carved wooden lids, the mabaia manzungu. Each lid carried figures in relief that stood for proverbs. At the end of a meal, a husband would answer the lid his wife had served with another, which spoke for him: hope, longing, loyalty, or a request for peace."
      )}</p>
      <p>${t(
        "O símbolo da marca é uma tampa vista de cima. No centro, o J em forma de 8, desenhado sem levantar o traço: duas voltas, um só fio, Cabinda e o Algarve. Não copia nenhuma peça antiga; guarda o sentido.",
        "The brand symbol is a lid seen from above. At its centre, a J shaped like an 8, drawn without lifting the pen: two loops, one thread, Cabinda and the Algarve. It copies no historical piece; it keeps the meaning."
      )}</p>
      <p class="small muted">${t("Fontes: Princeton University Art Museum; Miranda e Martins, “Mabaia Manzungu”, Universidade de Coimbra.", "Sources: Princeton University Art Museum; Miranda and Martins, “Mabaia Manzungu”, University of Coimbra.")}</p>
    </div>
  </div>
</section>

${reviews(L)}
${ctaBand(L, {
  dark: true,
  title: t("Algumas das melhores memórias começam à volta de uma mesa", "Some of the best memories begin around a table"),
  text: t("Conte-me como imagina a sua noite e eu escrevo o menu para ela.", "Tell me about your evening, and I will write the menu for it."),
})}`;
  return {
    key: "about",
    title,
    description,
    body,
    image: "/img/chef-jaquelina.webp",
    schema: [...base(L), webpage(L, "about", title, description, [[t("Sobre", "About"), url("about", L)]])],
  };
}

/* -------------------------------------------------------------- SERVICES */
function servicesPage(L) {
  const t = tr(L);
  const title = t("Serviços de Chef Privado no Algarve | Jaque's Private Chef", "Private Chef Services in the Algarve | Jaque's Private Chef");
  const description = t(
    "Jantares privados, brunch, partilha ao estilo familiar, finger food e estadias de vários dias em villa no Algarve, com menus mediterrânicos, portugueses, de grelha, Afro-Fusion e sushi.",
    "Private dinners, brunch, family-style sharing, finger food and multi-day villa stays in the Algarve, with Mediterranean, Portuguese, grill, Afro-Fusion and sushi menus."
  );
  const occasions = t(
    ["Um jantar a dois", "Uma mesa de amigos", "Aniversários", "Férias em família", "Celebrações íntimas", "Jantares de empresa"],
    ["A dinner for two", "A table of friends", "Birthdays and anniversaries", "Family holidays", "Intimate celebrations", "Company dinners"]
  );
  const away = [
    [t("Na praia ao pôr do sol", "On the beach at sunset"), t("Um jantar privado ao ritmo do pôr do sol, num local verificado com antecedência.", "A private dinner timed to the sunset, at a location checked in advance.")],
    [t("Num iate", "On a yacht"), t("Serviços selecionados a bordo, planeados em função da cozinha mais pequena de um barco.", "Selected services on board, planned around the smaller kitchen of a boat.")],
    [t("Retiros", "Retreats"), t("Menus leves e equilibrados para retiros de yoga e bem-estar.", "Light, balanced menus for yoga and wellness retreats.")],
  ];
  const included = t(
    ["Um menu escrito para a sua ocasião e os seus convidados", "Planeamento do menu, compras e seleção de produtos", "Ingredientes, salvo acordo em contrário", "Preparação, confeção e finalização no local", "Restrições alimentares e alergias tidas em conta", "Serviço empratado, pratos para partilhar ou buffet, conforme combinado", "A minha própria loiça e peças de serviço, quando adequado", "Assistentes quando a dimensão da reserva o exige", "A sua cozinha deixada limpa e arrumada"],
    ["A menu written for your occasion and your guests", "Menu planning, shopping and sourcing", "Ingredients, unless we agree otherwise", "Preparation, cooking and finishing on site", "Dietary requirements and allergies taken into account", "Plated service, sharing plates or a buffet, as agreed", "My own tableware and service pieces where suitable", "Assistants when the size of the booking needs them", "Your kitchen left clean and organised"]
  );
  const body = `
${pageHead(L, {
  eyebrow: t("Serviços de chef privado", "Private chef services"),
  title: t("Do pequeno-almoço ao jantar, na sua casa", "From breakfast to dinner, in your home"),
  lead: t(
    "Serviços de chef privado no Algarve, cozinhados e servidos na sua casa ou villa. De dois até vinte convidados, cada experiência com orçamento individual. Três escolhas definem cada noite: o serviço, a ocasião e o menu.",
    "Private chef services in the Algarve, cooked and served in your home or villa. From two guests up to twenty, every experience quoted individually. Three choices shape every evening: the service, the occasion and the menu."
  ),
})}

<nav class="wrap subnav" aria-label="${t("Nesta página", "On this page")}">
  <a href="#service">${t("O serviço", "The service")}</a>
  <a href="#occasion">${t("A ocasião", "The occasion")}</a>
  <a href="#menus">${t("O menu", "The menu")}</a>
  <a href="#included">${t("O que inclui", "What's included")}</a>
</nav>

<section class="section light" id="service" aria-labelledby="service-title">
  <div class="wrap">
    <div class="section-head">
      <p class="eyebrow">${t("O serviço", "The service")}</p>
      <h2 id="service-title" class="display-m">${t("Como cozinho para si", "How I cook for you")}</h2>
      <p class="lead">${t("Do pequeno-almoço no terraço a uma semana de refeições de férias. Escolha o formato e eu planeio tudo à volta dele.", "From breakfast on the terrace to a week of holiday meals. Choose the format, and I plan everything around it.")}</p>
    </div>
    <div class="service-rows">
      ${SERVICES.map((s, i) => `<article class="service-row" id="${s.id}">
        <div class="service-media">${img(s.img, s[L][0], { sizes: "(min-width: 900px) 40vw, 100vw" })}</div>
        <div class="service-copy">
          <span class="step-n">0${i + 1}</span>
          <h3 class="display-s">${s[L][0]}</h3>
          <p>${s[L][1]}</p>
        </div>
      </article>`).join("")}
    </div>
  </div>
</section>

<section class="section" id="occasion" aria-labelledby="occasion-title">
  <div class="wrap">
    <div class="section-head">
      <p class="eyebrow">${t("A ocasião", "The occasion")}</p>
      <h2 id="occasion-title" class="display-m">${t("Para quê e onde", "For what, and where")}</h2>
      <p class="lead">${t("Para clientes particulares e para empresas. Não precisa de um motivo para reservar uma chef: querer comer bem em conjunto é suficiente.", "For private guests and for companies. You do not need a reason to book a chef: wanting to eat well together is enough.")}</p>
    </div>
    <ul class="tags">${occasions.map((o) => `<li>${o}</li>`).join("")}</ul>
    <p class="eyebrow small-gap">${t("Também a pedido, fora de casa", "Also on request, away from home")}</p>
    <div class="three">
      ${away.map(([h, p]) => `<div><h3 class="display-s">${h}</h3><p>${p}</p></div>`).join("")}
    </div>
  </div>
</section>

<section class="section menus-section light" id="menus" aria-labelledby="menus-title">
  <div class="wrap">
    <div class="section-head">
      <p class="eyebrow">${t("O menu", "The menu")}</p>
      <h2 id="menus-title" class="display-m">${t("O que vai comer", "What you eat")}</h2>
      <p class="lead">${t("Influências mediterrânicas e africanas, com sabores angolanos das minhas raízes. Cada menu combina com qualquer serviço, e o menu final é sempre escrito para os seus convidados.", "Mediterranean and African influences, with Angolan flavours from my roots. Every menu works with any service, and the final menu is always written for your guests.")}</p>
    </div>
    <div class="menu-grid">${menuCards(L, { full: true })}</div>
    <div class="top-gap narrow">
      <div>
        <h3 class="display-s">${t("Noites temáticas", "Themed evenings")}</h3>
        <p>${t("Nas estadias de vários dias, cada noite pode ser diferente: uma Noite Portuguesa com petiscos, marisco e piri-piri, uma Noite Mediterrânica de pães, pastas e peixe grelhado para partilhar, ou uma Noite Afro-Fusion.", "On multi-day stays every evening can feel different: a Portuguese Night with petiscos, seafood and piri-piri, a Mediterranean Night of breads, dips and grilled fish to share, or an Afro-Fusion Night.")}</p>
      </div>
    </div>
  </div>
</section>

<section class="section" id="included" aria-labelledby="included-title">
  <div class="wrap narrow">
    <div class="section-head">
      <p class="eyebrow">${t("O que recebe", "What you get")}</p>
      <h2 id="included-title" class="display-m">${t("Incluído em todas as experiências", "Included in every experience")}</h2>
    </div>
    <ul class="check-list">${included.map((i) => `<li>${i}</li>`).join("")}</ul>
    <p class="muted">${t("Deslocação, bebidas e reservas são explicadas nas", "Travel, drinks and booking are explained in the")} <a href="${url("faq", L)}">${t("perguntas frequentes", "questions and answers")}</a>.</p>
  </div>
</section>

${ctaBand(L)}`;
  return {
    key: "services",
    title,
    description,
    body,
    schema: [...base(L), ...serviceSchema(L), webpage(L, "services", title, description, [[t("Serviços", "Services"), url("services", L)]])],
  };
}

/* --------------------------------------------------------------- GALLERY */
function gallery(L) {
  const t = tr(L);
  const title = t("Galeria: pratos e jantares privados no Algarve | Jaque's Private Chef", "Gallery: dishes and private dinners in the Algarve | Jaque's Private Chef");
  const description = t(
    "Pratos, mesas e momentos de jantares privados, brunches e estadias em villa pela Chefe Jaquelina, em casas por todo o Algarve.",
    "Dishes, tables and moments from private dinners, brunches and villa stays by Chef Jaquelina, in homes across the Algarve."
  );
  const body = `
${pageHead(L, {
  eyebrow: t("Galeria", "Gallery"),
  title: t("Pratos e noites", "Plates and evenings"),
  lead: t("Pratos, mesas e momentos de jantares privados, brunches e estadias mais longas, em casas por todo o Algarve.", "Plates, tables and moments from private dinners, brunches and longer stays, in homes across the Algarve."),
})}
<section class="section">
  <div class="wrap">
    <ul class="masonry">
      ${GALLERY.map(([n, pt, en]) => {
        const alt = L === "pt" ? pt : en;
        return `<li><a href="/img/${n}.webp" data-lightbox aria-label="${esc(alt)}">${img(n, alt, { sizes: "(min-width: 1100px) 33vw, (min-width: 640px) 50vw, 100vw" })}</a></li>`;
      }).join("")}
    </ul>
  </div>
</section>
<dialog class="lightbox" aria-label="${t("Fotografia ampliada", "Enlarged photo")}">
  <img src="/img/gallery-01.webp" alt="">
  <p class="lightbox-caption"></p>
  <button type="button" class="lb-prev" aria-label="${t("Anterior", "Previous")}">←</button>
  <button type="button" class="lb-next" aria-label="${t("Seguinte", "Next")}">→</button>
  <button type="button" class="lb-close" aria-label="${t("Fechar", "Close")}">×</button>
</dialog>
${ctaBand(L)}`;
  const gallerySchema = {
    "@type": "ImageGallery",
    "@id": SITE.origin + url("gallery", L) + "#gallery",
    name: t("Galeria Jaque's Private Chef", "Jaque's Private Chef gallery"),
    image: GALLERY.map(([n, pt, en]) => ({ "@type": "ImageObject", contentUrl: SITE.origin + `/img/${n}.webp`, description: L === "pt" ? pt : en })),
  };
  return {
    key: "gallery",
    title,
    description,
    body,
    schema: [...base(L), webpage(L, "gallery", title, description, [[t("Galeria", "Gallery"), url("gallery", L)]]), gallerySchema],
  };
}

/* ------------------------------------------------------------------- FAQ */
function faq(L) {
  const t = tr(L);
  const title = t("Chef privado no Algarve: preços e perguntas frequentes | Jaque's Private Chef", "Private Chef Algarve: Prices & FAQ | Jaque's Private Chef");
  const description = t(
    "Quanto custa um chef privado no Algarve, quantos convidados, deslocação, alergias, sinal e cancelamento: respostas claras da Chefe Jaquelina.",
    "How much a private chef costs in the Algarve, how many guests, travel, allergies, deposit and cancellation: clear answers from Chef Jaquelina."
  );
  const body = `
${pageHead(L, {
  eyebrow: t("Perguntas frequentes", "Questions and answers"),
  title: t("Antes de reservar", "Before you book"),
  lead: t("Preços, convidados, deslocação, alergias e como funciona uma reserva de chef privado no Algarve.", "Prices, guests, travel, allergies and how booking a private chef in the Algarve works."),
})}
<section class="section light">
  <div class="wrap narrow">
    <div class="faq">
      ${FAQ.map((f, i) => `<details${i === 0 ? " open" : ""}><summary><h2>${f[L][0]}</h2></summary><p>${f[L][1]}</p></details>`).join("")}
    </div>
  </div>
</section>
${ctaBand(L, { dark: true, title: t("Outra pergunta?", "Another question?"), text: t("Envie-me uma mensagem e eu respondo pessoalmente.", "Send me a message, and I will answer it personally.") })}`;
  const page = webpage(L, "faq", title, description, [[t("Perguntas frequentes", "FAQ"), url("faq", L)]]);
  page.mainEntity = FAQ.map((f) => ({ "@type": "Question", name: f[L][0], acceptedAnswer: { "@type": "Answer", text: f[L][1] } }));
  return { key: "faq", title, description, body, schema: [...base(L), page] };
}

/* --------------------------------------------------------------- CONTACT */
function contact(L) {
  const t = tr(L);
  const title = t("Reservar um chef privado no Algarve | Jaque's Private Chef", "Book a Private Chef in the Algarve | Jaque's Private Chef");
  const description = t(
    "Peça um chef privado no Algarve. Diga a data, a ocasião e o número de convidados, e receba uma proposta de menu com um orçamento claro.",
    "Request a private chef evening in the Algarve. Send the date, the occasion and the number of guests, and receive a menu proposal with a clear quote."
  );
  const opts = [
    ["Private dinner", t("Jantar privado", "Private dinner")],
    ["Breakfast or brunch", t("Pequeno-almoço ou brunch", "Breakfast or brunch")],
    ["Family-style sharing or buffet", t("Partilha ao estilo familiar ou buffet", "Family-style sharing or buffet")],
    ["Finger food or coffee break", t("Finger food ou coffee break", "Finger food or coffee break")],
    ["Multi-day villa stay", t("Estadia de vários dias em villa", "Multi-day villa stay")],
    ["Something else", t("Outra coisa", "Something else")],
  ];
  const body = `
${pageHead(L, {
  eyebrow: t("Reservar", "Book"),
  title: t("Reservar um chef privado", "Book a private chef"),
  lead: t("Diga-me a data e a ocasião e eu respondo com uma proposta de menu e um orçamento claro.", "Tell me the date and the occasion, and I will come back to you with a menu proposal and a clear quote."),
})}
<section class="section light">
  <div class="wrap contact-grid">
    <form class="form" method="post" action="/api/request" data-request data-lang="${L}" data-thanks="${url("thanks", L)}" novalidate>
      <input type="hidden" name="lang" value="${L}">
      <p class="hp" aria-hidden="true"><label for="f-company">${t("Deixe este campo vazio", "Leave this field empty")}</label><input id="f-company" type="text" name="company" tabindex="-1" autocomplete="off"></p>
      <div class="field"><label for="f-name">${t("Nome", "Name")}</label><input id="f-name" type="text" name="name" autocomplete="name" required maxlength="120"></div>
      <div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" required maxlength="200"></div>
      <div class="field"><label for="f-phone">${t("Telefone ou WhatsApp", "Phone or WhatsApp")} <span class="hint">${t("Opcional", "Optional")}</span></label><input id="f-phone" name="phone" type="tel" autocomplete="tel" maxlength="40"></div>
      <div class="field"><label for="f-service">${t("Serviço", "Service")}</label><select id="f-service" name="service" required><option value="">${t("Escolha uma opção", "Choose one")}</option>${opts.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></div>
      <div class="field-row">
        <div class="field"><label for="f-date">${t("Data pretendida", "Preferred date")}</label><input id="f-date" name="date" type="date" required></div>
        <div class="field"><label for="f-guests">${t("Convidados", "Guests")}</label><input id="f-guests" name="guests" type="number" min="1" max="40" inputmode="numeric" required></div>
      </div>
      <div class="field"><label for="f-where">${t("Onde", "Where")} <span class="hint">${t("Localidade ou villa", "Town or villa")}</span></label><input id="f-where" type="text" name="where" maxlength="160"></div>
      <div class="field"><label for="f-diet">${t("Alergias e restrições alimentares", "Allergies and dietary requirements")}</label><input id="f-diet" type="text" name="diet" maxlength="300"></div>
      <div class="field"><label for="f-message">${t("A sua mensagem", "Your message")}</label><textarea id="f-message" name="message" rows="5" maxlength="3000"></textarea></div>
      <div class="field check"><input id="f-consent" name="consent" type="checkbox" value="yes" required><label for="f-consent">${t("Concordo que os meus dados sejam usados para responder a este pedido, conforme descrito na", "I agree that my details are used to answer this request, as described in the")} <a href="${url("privacy", L)}">${t("política de privacidade", "privacy policy")}</a>.</label></div>
      <button class="btn" type="submit">${t("Enviar pedido", "Send request")}</button>
      <p class="form-status" role="status" aria-live="polite"></p>
    </form>
    <aside class="contact-aside">
      <h2 class="display-s">${t("Ou contacte-me diretamente", "Or reach me directly")}</h2>
      <p class="muted">${t("O WhatsApp é a forma mais rápida.", "WhatsApp is the quickest way.")}</p>
      <dl class="contact-list">
        <div><dt>${t("Telefone e WhatsApp", "Phone and WhatsApp")}</dt><dd><a href="${SITE.whatsapp}" rel="noopener">${SITE.phone}</a></dd></div>
        <div><dt>Email</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></div>
        <div><dt>Instagram</dt><dd><a href="${SITE.instagram}" rel="noopener">${SITE.instagramHandle}</a></dd></div>
        <div><dt>${t("Localização", "Based in")}</dt><dd>${t("Algarve. A pedido, em qualquer ponto de Portugal, incluindo Lisboa.", "The Algarve. On request anywhere in Portugal, including Lisbon.")}</dd></div>
      </dl>
      ${img("chef-jaquelina-sorriso", t("A Chefe Jaquelina sorri e estende um batedor de varas", "Chef Jaquelina smiling and holding out a whisk"), { sizes: "(min-width: 900px) 30vw, 100vw", cls: "aside-img" })}
    </aside>
  </div>
</section>`;
  return {
    key: "contact",
    title,
    description,
    body,
    schema: [...base(L), webpage(L, "contact", title, description, [[t("Reservar", "Book"), url("contact", L)]])],
  };
}

/* ------------------------------------------------------------- LOCATIONS */
const LOC = {
  albufeira: {
    place: "Albufeira",
    img: ["location-albufeira-1", "location-albufeira-2"],
    pt: {
      lead: "Jantares privados, brunches e refeições de férias em família em apartamentos, casas e villas em Albufeira e arredores.",
      body: "Em Albufeira cozinho sobretudo em apartamentos de férias, casas particulares e villas, muitas delas com espaços de refeição interiores e exteriores. Assim é fácil começar com uma bebida no terraço e passar para a mesa para o jantar. Foi também em Albufeira que nasceu a Jaque's Privé Experience, o meu primeiro jantar privado.",
      booked: "Jantares privados, brunches, refeições de férias em família e jantares para grupos maiores.",
      storyTitle: "Um dia em Albufeira",
      story: "Cozinhei para grupos privados hospedados na zona, preparando e servindo as refeições na casa de férias, para que todos pudessem aproveitar a noite sem sair da propriedade.",
      alt: ["Uma mesa de buffet com saladas e travessas numa villa em Albufeira", "Ovos Benedict com molho holandês servidos num brunch em Albufeira"],
    },
    en: {
      lead: "Private dinners, brunches and family holiday meals in apartments, homes and villas in and around Albufeira.",
      body: "In Albufeira I cook mostly in holiday apartments, private homes and villas, many of them with both indoor and outdoor dining areas. That makes it easy to start with drinks on the terrace and move to the table for dinner. Albufeira is also where Jaque's Privé Experience, my first private dinner, took place.",
      booked: "Private dinners, brunches, family holiday meals and dinners for larger groups.",
      storyTitle: "A day in Albufeira",
      story: "I have cooked for private groups staying in the area, preparing and serving their meals in the holiday home, so that everyone could enjoy the evening without leaving the property.",
      alt: ["A buffet table with salads and platters in a villa in Albufeira", "Eggs Benedict with hollandaise served at a brunch in Albufeira"],
    },
  },
  vilamoura: {
    place: "Vilamoura",
    img: ["location-vilamoura-1", "gallery-13"],
    pt: {
      lead: "Jantares descontraídos, noites de grelhados e refeições de férias em casas e villas particulares em Vilamoura.",
      body: "Em Vilamoura cozinho em casas particulares e villas de férias, muitas vezes pensadas para jantares descontraídos, churrascos e receber amigos. Muitas noites aqui giram à volta da grelha e de pratos para partilhar. Perto ficam também Quarteira, Almancil, Vale do Lobo e a Quinta do Lago.",
      booked: "Jantares privados, refeições de férias, menus de partilha e noites de grelhados.",
      storyTitle: "Um dia em Vilamoura",
      story: "Cozinhei jantares privados para hóspedes na zona, adaptando o menu e a organização a cada casa e a cada ocasião.",
      alt: ["Uma mesa de brunch com sumos e pastelaria numa casa em Vilamoura", "Bife fatiado, caudas de lagosta e espargos"],
    },
    en: {
      lead: "Relaxed dinners, grill evenings and holiday dining in private homes and villas in Vilamoura.",
      body: "In Vilamoura I cook in private homes and holiday villas, often made for relaxed dinners, barbecues and entertaining friends. Many evenings here are built around the grill and sharing plates. Quarteira, Almancil, Vale do Lobo and Quinta do Lago are close by.",
      booked: "Private dinners, holiday dining, sharing menus and grill evenings.",
      storyTitle: "A day in Vilamoura",
      story: "I have cooked private dinners for guests in the area, adapting the menu and the setup to each home and to the occasion.",
      alt: ["A brunch table with juices and pastries in a home in Vilamoura", "Sliced steak, lobster tails and asparagus"],
    },
  },
  lagoa: {
    place: "Lagoa & Ferragudo",
    img: ["location-ferragudo-1", "location-ferragudo-2"],
    pt: {
      lead: "Jantares privados e refeições de férias em casas e villas em Ferragudo, Lagoa e no vizinho Carvoeiro.",
      body: "Cozinhei em casas de férias particulares em Ferragudo e na zona de Lagoa, entre a vila ribeirinha de Ferragudo e as villas em redor de Lagoa e Carvoeiro.",
      booked: "Os mesmos serviços que em todo o Algarve: jantares privados, brunches, refeições de partilha e estadias de vários dias em villa.",
      storyTitle: "Uma noite no seu terraço",
      story: "Nas férias aqui, ter uma chef em casa significa um jantar longo no seu próprio terraço em vez de procurar mesa na vila.",
      alt: ["Pão, pastelaria e pequenos pratos numa mesa de brunch em Ferragudo", "Saladas, caprese e hambúrgueres num buffet em Lagoa"],
    },
    en: {
      lead: "Private dinners and holiday meals in homes and villas in Ferragudo, Lagoa and nearby Carvoeiro.",
      body: "I have cooked in private holiday homes in Ferragudo and the Lagoa area, between the riverside village of Ferragudo and the villas around Lagoa and Carvoeiro.",
      booked: "The same services as anywhere in the Algarve: private dinners, brunches, family-style sharing and multi-day villa stays.",
      storyTitle: "An evening on your terrace",
      story: "For a holiday here, a chef at home means a long dinner on your own terrace instead of finding a table in town.",
      alt: ["Bread, pastries and small plates on a brunch table in Ferragudo", "Salads, caprese and sliders on a buffet in Lagoa"],
    },
  },
};

function location(L, key) {
  const t = tr(L);
  const d = LOC[key];
  const c = d[L];
  const title = t(`Chef privado em ${d.place}, Algarve | Jaque's Private Chef`, `Private Chef in ${d.place}, Algarve | Jaque's Private Chef`);
  const description = t(
    `Chef privado para casas e villas em ${d.place}: jantares privados, brunches e refeições de partilha pela Chefe Jaquelina. De dois até vinte convidados.`,
    `Private chef for homes and villas in ${d.place}: private dinners, brunches and family-style sharing by Chef Jaquelina. From two up to twenty guests.`
  );
  const body = `
${pageHead(L, { eyebrow: t("Onde cozinho", "Where I cook"), title: t(`Chef privado em ${d.place}`, `Private chef in ${d.place}`), lead: c.lead })}
<section class="section split light">
  <div class="wrap split-grid">
    <div class="split-media">${img(d.img[0], c.alt[0], { sizes: "(min-width: 900px) 50vw, 100vw" })}</div>
    <div class="split-text">
      <p class="eyebrow">${t(`A cozinhar em ${d.place}`, `Cooking in ${d.place}`)}</p>
      <h2 class="display-m">${t("A sua casa, a sua mesa", "Your home, your table")}</h2>
      <p>${c.body}</p>
      <p class="eyebrow small-gap">${t("O que se reserva aqui", "What people book here")}</p>
      <p>${c.booked}</p>
      <p><a class="link-arrow" href="${url("services", L)}">${t("Todos os serviços", "All services")}</a> &nbsp; <a class="link-arrow" href="${url("services", L, "menus")}">${t("Os menus", "The menus")}</a></p>
    </div>
  </div>
</section>
<section class="section split reverse">
  <div class="wrap split-grid">
    <div class="split-media">${img(d.img[1], c.alt[1], { sizes: "(min-width: 900px) 50vw, 100vw" })}</div>
    <div class="split-text">
      <p class="eyebrow">${t("Uma reserva aqui", "A booking here")}</p>
      <h2 class="display-m">${c.storyTitle}</h2>
      <p>${c.story}</p>
      <a class="link-arrow" href="${url("gallery", L)}">${t("Ver mais na galeria", "See more in the gallery")}</a>
    </div>
  </div>
</section>
${steps(L)}
${towns(L)}
${ctaBand(L, { title: t(`Uma noite em ${d.place}`, `An evening in ${d.place}`) })}`;
  const svc = {
    "@type": "Service",
    "@id": SITE.origin + url(key, L) + "#service",
    name: t(`Chef privado em ${d.place}`, `Private chef in ${d.place}`),
    serviceType: t("Chef privado", "Private chef"),
    provider: { "@id": SITE.origin + "/#business" },
    areaServed: d.place.split(" & ").map((name) => ({ "@type": "City", name })),
    description: c.lead,
  };
  return {
    key,
    title,
    description,
    body,
    schema: [...base(L), svc, webpage(L, key, title, description, [[t(`Chef privado em ${d.place}`, `Private chef in ${d.place}`), url(key, L)]])],
  };
}

/* ------------------------------------------------------------ LEGAL ETC. */
function legal(L) {
  const t = tr(L);
  const title = t("Informação legal | Jaque's Private Chef", "Legal notice | Jaque's Private Chef");
  const description = t("Informações sobre a entidade responsável por este website.", "Information about the operator of this website.");
  const body = `
${pageHead(L, { title: t("Informação legal", "Legal notice"), lead: description })}
<section class="section prose light">
  <div class="wrap narrow">
    <h2>${t("Entidade responsável", "Operator")}</h2>
    <p>${t("Jaquelina Nvula, sob a designação Jaque's Private Chef", "Jaquelina Nvula, trading as Jaque's Private Chef")}<br>Rua da Correeira 85, 3 A<br>8200-353 Albufeira, Portugal</p>
    <p>${t("Número de identificação fiscal (NIF)", "Tax number (NIF)")}: 286119340</p>
    <h2>${t("Contacto", "Contact")}</h2>
    <p>${t("Telefone e WhatsApp", "Phone and WhatsApp")}: ${SITE.phone}<br>Email: <a href="mailto:${SITE.email}">${SITE.email}</a></p>
    <h2>${t("Livro de reclamações", "Complaints book")}</h2>
    <p>${t("Os consumidores podem apresentar reclamação através do Livro de Reclamações Eletrónico em", "Consumers can submit a complaint through the electronic complaints book at")} <a href="https://www.livroreclamacoes.pt" rel="noopener">www.livroreclamacoes.pt</a>.</p>
    <h2>${t("Resolução alternativa de litígios", "Consumer dispute resolution")}</h2>
    <p>${t(
      "Em caso de litígio, o consumidor pode recorrer ao Centro de Informação, Mediação e Arbitragem de Conflitos de Consumo do Algarve (CIMAAL), Ninho de Empresas, Edifício ANJE, Estrada da Penha, 8005-131 Faro,",
      "In case of a dispute, consumers can turn to the Centro de Informação, Mediação e Arbitragem de Conflitos de Consumo do Algarve (CIMAAL), Ninho de Empresas, Edifício ANJE, Estrada da Penha, 8005-131 Faro,"
    )} <a href="https://www.consumoalgarve.pt" rel="noopener">www.consumoalgarve.pt</a>. ${t("Mais informações no Portal do Consumidor em", "More information is available on the Consumer Portal at")} <a href="https://www.consumidor.gov.pt" rel="noopener">www.consumidor.gov.pt</a> (${t("Lei n.º 144/2015", "Law no. 144/2015")}).</p>
    <h2>${t("Direitos de autor", "Copyright")}</h2>
    <p>${t(
      "Todos os textos e fotografias deste website pertencem à Jaque's Private Chef, salvo indicação em contrário. Não podem ser reproduzidos sem autorização escrita. Identidade visual: Jessica Martins.",
      "All texts and photographs on this website belong to Jaque's Private Chef unless stated otherwise. They may not be reproduced without written permission. Visual identity: Jessica Martins."
    )}</p>
  </div>
</section>`;
  return { key: "legal", title, description, body, schema: [webpage(L, "legal", title, description)] };
}

function privacy(L) {
  const t = tr(L);
  const title = t("Política de privacidade | Jaque's Private Chef", "Privacy policy | Jaque's Private Chef");
  const description = t("Como são tratados os seus dados pessoais quando visita este website ou envia um pedido.", "How your personal data is handled when you visit this website or send a request.");
  const body = `
${pageHead(L, { title: t("Política de privacidade", "Privacy policy"), lead: description })}
<section class="section prose light">
  <div class="wrap narrow">
    <h2>${t("Responsável pelo tratamento", "Who is responsible")}</h2>
    <p>${t(
      "O responsável pelo tratamento de dados deste website é Jaquelina Nvula, sob a designação Jaque's Private Chef, Rua da Correeira 85, 3 A, 8200-353 Albufeira, Portugal, NIF 286119340. Os dados completos constam da",
      "The controller for this website is Jaquelina Nvula, trading as Jaque's Private Chef, Rua da Correeira 85, 3 A, 8200-353 Albufeira, Portugal, NIF 286119340. Full details are listed in the"
    )} <a href="${url("legal", L)}">${t("informação legal", "legal notice")}</a>. ${t("Para questões de privacidade, escreva para", "For privacy questions, write to")} <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
    <h2>${t("Dados enviados através do formulário de pedido", "Data you send through the request form")}</h2>
    <p>${t(
      "Quando envia um pedido, são recolhidos os seguintes dados: o seu nome, endereço de email, número de telefone se o indicar, o serviço que lhe interessa, a data pretendida, o número de convidados, o local, as restrições alimentares e a sua mensagem.",
      "When you send a request, the following data is collected: your name, email address, phone number if you give it, the service you are interested in, the preferred date, the number of guests, the location, dietary requirements and your message."
    )}</p>
    <p>${t(
      "Estes dados são usados apenas para responder ao seu pedido e preparar uma proposta de menu e um orçamento. A base legal é a preparação de um contrato a seu pedido (artigo 6.º, n.º 1, alínea b) do RGPD). Não são usados para marketing nem transmitidos a terceiros.",
      "This data is used only to answer your request and to prepare a menu proposal and quote. The legal basis is the preparation of a contract at your request (Article 6(1)(b) GDPR). It is not used for marketing and not passed on to anyone else."
    )}</p>
    <h2>${t("Durante quanto tempo os dados são guardados", "How long data is kept")}</h2>
    <p>${t(
      "Os pedidos que não resultem numa reserva são apagados ao fim de doze meses. Se reservar, os seus dados são guardados durante o período exigido pela legislação fiscal e contabilística portuguesa.",
      "Requests that do not lead to a booking are deleted after twelve months. If you book, your data is kept for as long as Portuguese tax and accounting law requires."
    )}</p>
    <h2>${t("Alojamento", "Hosting")}</h2>
    <p>${t(
      "Este website está alojado na Cloudflare, Inc., que também processa o formulário de pedido e o envia por email em nosso nome. A Cloudflare pode tratar dados fora da União Europeia ao abrigo das Cláusulas Contratuais-Tipo da UE e do Quadro de Privacidade de Dados UE-EUA. Quando visita o website, são registados automaticamente dados técnicos, como o seu endereço IP e a hora da visita, para manter o website seguro.",
      "This website is hosted by Cloudflare, Inc., which also processes the request form and delivers it by email on our behalf. Cloudflare may process data outside the European Union under the EU Standard Contractual Clauses and the EU-US Data Privacy Framework. When you visit the website, technical data such as your IP address and the time of the visit is logged automatically, to keep the website secure."
    )}</p>
    <h2>${t("Tipos de letra, cookies e rastreamento", "Fonts, cookies and tracking")}</h2>
    <p>${t(
      "Os tipos de letra são servidos a partir deste próprio website, pelo que não são enviados dados a fornecedores de tipos de letra. Este website não usa cookies de rastreamento nem ferramentas de estatística.",
      "The fonts are served from this website itself, so no data is sent to font providers. This website does not use tracking cookies and does not use analytics."
    )}</p>
    <h2>${t("Ligações para outros serviços", "Links to other services")}</h2>
    <p>${t(
      "Este website tem ligações para o WhatsApp, o Instagram e o Google. Ao seguir essas ligações, o respetivo fornecedor trata os seus dados de acordo com a sua própria política de privacidade.",
      "This website links to WhatsApp, Instagram and Google. When you follow those links, the respective provider processes your data under its own privacy policy."
    )}</p>
    <h2>${t("Os seus direitos", "Your rights")}</h2>
    <p>${t(
      "Tem o direito de aceder, retificar e apagar os seus dados, de limitar ou se opor ao seu tratamento e à portabilidade dos dados. Pode retirar o seu consentimento a qualquer momento. Pode também apresentar reclamação à autoridade portuguesa de proteção de dados, a Comissão Nacional de Proteção de Dados (CNPD), em",
      "You have the right to access, correct and delete your data, to restrict or object to its processing, and to data portability. You can withdraw your consent at any time. You can also lodge a complaint with the Portuguese data protection authority, the Comissão Nacional de Proteção de Dados (CNPD), at"
    )} <a href="https://www.cnpd.pt" rel="noopener">www.cnpd.pt</a>.</p>
    <p class="muted">${t("Última atualização: dezembro de 2026", "Last updated: December 2026")}</p>
  </div>
</section>`;
  return { key: "privacy", title, description, body, schema: [webpage(L, "privacy", title, description)] };
}

function thanks(L) {
  const t = tr(L);
  const title = t("Obrigada | Jaque's Private Chef", "Thank you | Jaque's Private Chef");
  const description = t("O seu pedido foi enviado.", "Your request has been sent.");
  const body = `
${pageHead(L, {
  eyebrow: t("Pedido enviado", "Request sent"),
  title: t("Obrigada", "Thank you"),
  lead: t(
    "O seu pedido foi enviado. Vou responder com uma proposta de menu e um orçamento claro. Se for urgente, envie-me uma mensagem por WhatsApp.",
    "Your request has been sent. I will come back to you with a menu proposal and a clear quote. If it is urgent, send me a message on WhatsApp."
  ),
})}
<section class="section light">
  <div class="wrap narrow">
    <div class="actions"><a class="btn btn-ghost" href="${SITE.whatsapp}" rel="noopener">WhatsApp ${SITE.phone}</a></div>
    <p class="eyebrow small-gap">${t("Enquanto espera", "While you wait")}</p>
    <ul class="next-links">
      <li><a href="${url("gallery", L)}"><strong>${t("Galeria", "Gallery")}</strong> ${t("Pratos e noites em casas e villas por todo o Algarve.", "Plates and evenings in homes and villas across the Algarve.")}</a></li>
      <li><a href="${url("services", L)}"><strong>${t("Serviços", "Services")}</strong> ${t("Do pequeno-almoço ao jantar, as ocasiões e os cinco menus.", "From breakfast to dinner, the occasions and the five menus.")}</a></li>
      <li><a href="${url("faq", L)}"><strong>${t("Perguntas", "FAQ")}</strong> ${t("Preços, sinal, alergias e como funciona uma reserva.", "Prices, deposit, allergies and how a booking works.")}</a></li>
    </ul>
    <p class="signature" lang="pt-PT">Comer é terapia.</p>
  </div>
</section>`;
  return { key: "thanks", title, description, body, noindex: true, schema: [] };
}

export function notFound() {
  return `
<header class="page-head">
  <div class="wrap narrow">
    <p class="eyebrow">404</p>
    <h1 class="display-l">Esta página não existe <em>· This page does not exist</em></h1>
    <p class="lead">A página que procura mudou de sítio ou nunca existiu. The page you are looking for has moved or never existed.</p>
    <div class="actions"><a class="btn" href="/pt/">Página inicial</a><a class="btn btn-ghost" href="/">Home</a></div>
  </div>
</header>`;
}

export const PAGES = {
  home,
  about,
  services: servicesPage,
  gallery,
  faq,
  contact,
  albufeira: (L) => location(L, "albufeira"),
  vilamoura: (L) => location(L, "vilamoura"),
  lagoa: (L) => location(L, "lagoa"),
  legal,
  privacy,
  thanks,
};

export { TOWNS };
