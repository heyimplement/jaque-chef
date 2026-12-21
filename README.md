# Jaque's Private Chef · site

Site da chef privada Jaquelina N'vula (Algarve): <https://jaques-privatechef.com>.
Português de Portugal (`/pt/…`) e inglês (`/…`), com a identidade visual de dezembro de 2026 (Jessica Martins).

- Estático, sem framework: `site/build.mjs` gera o HTML de todas as páginas para `dist/`.
- Alojado num **Cloudflare Worker com static assets** (`wrangler.jsonc`). O Worker (`src/worker.js`) só trata do formulário em `/api/request`.
- SEO e IAs: `hreflang` PT/EN, canonical, JSON-LD (LocalBusiness, Person, Service, FAQPage, BreadcrumbList), `sitemap.xml`, `robots.txt` aberto a motores de busca e assistentes de IA, `llms.txt` e `llms-full.txt`.
- Os URLs são os mesmos do site antigo, para não perder posições no Google. A versão alemã (`/de/…`) redireciona (301) para a inglesa.

## Onde mexer

| O quê | Ficheiro |
| --- | --- |
| Textos das páginas (PT e EN lado a lado) | `site/pages.mjs` |
| Serviços, menus, pratos, avaliações, galeria, FAQ | `site/content.mjs` |
| Contactos, cabeçalho, rodapé | `site/lib.mjs` |
| Dados estruturados (schema.org) | `site/schema.mjs` |
| Estilo (cores e fontes da marca) | `public/css/site.css` |
| Fotografias (`nome.webp` + `nome-700.webp`) | `public/img/` e `site/images.json` |

## Comandos

```sh
npm install
npm run build     # gera dist/
npm run dev       # build + wrangler dev em http://localhost:8787
npm run deploy    # publica no Cloudflare
```

## Cloudflare

1. Workers & Pages → Create → Import a repository → `heyimplement/jaque-chef`.
2. Build command: `npm run build` · Deploy command: `npx wrangler deploy` (o nome do Worker é `jaque-chef`).
3. Domínio: em Settings → Domains & Routes, adicionar `jaques-privatechef.com` (e `www`), com o domínio na conta Cloudflare.

### Email do formulário

O formulário envia os pedidos por email através do Cloudflare Email Service. Até isso estar ativo, o pedido abre o WhatsApp já escrito, para nenhum pedido se perder.

1. Compute & AI → Email Service → Onboard Domain → `jaques-privatechef.com` (adiciona os registos SPF/DKIM).
2. Confirmar `jaquelinanvula@gmail.com` como endereço de destino verificado.
3. Em `wrangler.jsonc`, descomentar a linha `send_email` e fazer deploy.
