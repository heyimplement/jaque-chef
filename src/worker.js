// Cloudflare Worker: serves the static site (dist/) and handles the booking request form.
//
// The form is emailed through Cloudflare Email Service when the EMAIL binding is configured
// (see README). Without it, /api/request answers 503 and the page falls back to WhatsApp.

const MAX = { name: 120, email: 200, phone: 40, service: 60, date: 20, guests: 4, where: 160, diet: 300, message: 3000, lang: 2 };

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

const clean = (v, max) => String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function handleRequest(request, env) {
  if (request.method !== "POST") return json({ ok: false, error: "method" }, 405);

  // Only accept posts from our own pages.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) return json({ ok: false, error: "origin" }, 403);

  let form;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: "body" }, 400);
  }

  // Honeypot: bots fill the hidden "company" field. Pretend it worked.
  if (clean(form.get("company"), 200)) return json({ ok: true });

  const d = Object.fromEntries(Object.entries(MAX).map(([k, max]) => [k, clean(form.get(k), max)]));
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email);
  if (!d.name || !emailOk || !d.service || !d.date || !d.guests || form.get("consent") !== "yes") {
    return json({ ok: false, error: "invalid" }, 400);
  }

  if (!env.EMAIL || !env.MAIL_TO || !env.MAIL_FROM) return json({ ok: false, error: "email-not-configured" }, 503);

  const rows = [
    ["Nome / Name", d.name],
    ["Email", d.email],
    ["Telefone / Phone", d.phone || "-"],
    ["Serviço / Service", d.service],
    ["Data / Date", d.date],
    ["Convidados / Guests", d.guests],
    ["Onde / Where", d.where || "-"],
    ["Alergias / Dietary", d.diet || "-"],
    ["Idioma / Language", { pt: "Português", de: "Deutsch (German)" }[d.lang] || "English"],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\n${d.message || ""}\n`;
  const html =
    `<table style="font-family:Georgia,serif;font-size:15px;border-collapse:collapse">` +
    rows.map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#555">${k}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`).join("") +
    `</table><p style="font-family:Georgia,serif;font-size:15px;white-space:pre-wrap">${escapeHtml(d.message || "")}</p>`;

  try {
    await env.EMAIL.send({
      from: { email: env.MAIL_FROM, name: "Jaque's Private Chef · site" },
      to: env.MAIL_TO,
      replyTo: { email: d.email, name: d.name },
      subject: `Novo pedido: ${d.service}, ${d.date}, ${d.guests} pax (${d.name})`,
      text,
      html,
    });
  } catch (err) {
    console.error("email send failed", err);
    return json({ ok: false, error: "send-failed" }, 502);
  }
  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/request") return handleRequest(request, env);
    if (url.pathname.startsWith("/api/")) return json({ ok: false, error: "not-found" }, 404);
    return env.ASSETS.fetch(request);
  },
};
