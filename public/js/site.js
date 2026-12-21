/* Jaque's Private Chef · small, dependency-free behaviour */
(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");

  /* Slimmer header once the page is scrolled */
  var onScroll = function () { root.toggleAttribute("data-scrolled", window.scrollY > 40); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile navigation */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? toggle.dataset.close : toggle.dataset.open);
      nav.classList.toggle("is-open", open);
      root.classList.toggle("nav-open", open);
    };
    toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  /* Gentle reveal of sections */
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var targets = document.querySelectorAll(".section-head, .split-grid > *, .menu-card, .steps li, .review, .service-row, .statement .wrap");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    targets.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }

  /* Gallery lightbox */
  var dialog = document.querySelector(".lightbox");
  var links = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
  if (dialog && links.length && dialog.showModal) {
    var big = dialog.querySelector("img");
    var cap = dialog.querySelector(".lightbox-caption");
    var i = 0;
    var show = function (n) {
      i = (n + links.length) % links.length;
      var thumb = links[i].querySelector("img");
      big.src = links[i].href;
      big.alt = thumb.alt;
      cap.textContent = thumb.alt;
    };
    links.forEach(function (a, n) {
      a.addEventListener("click", function (e) { e.preventDefault(); show(n); dialog.showModal(); });
    });
    dialog.querySelector(".lb-close").addEventListener("click", function () { dialog.close(); });
    dialog.querySelector(".lb-prev").addEventListener("click", function () { show(i - 1); });
    dialog.querySelector(".lb-next").addEventListener("click", function () { show(i + 1); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(i - 1);
      if (e.key === "ArrowRight") show(i + 1);
    });
  }

  /* Request form: sent to /api/request; if email delivery is not available, it opens WhatsApp with the request written out. */
  var form = document.querySelector("form[data-request]");
  if (form) {
    var lang = form.dataset.lang;
    var pt = lang === "pt"; // the WhatsApp text for Jaquelina is in Portuguese, or in English for EN and DE visitors
    var status = form.querySelector(".form-status");
    var MSG = {
      pt: { sending: "A enviar…", invalid: "Preencha os campos obrigatórios e aceite a política de privacidade.", fallback: "Não foi possível enviar por email. Vamos abrir o WhatsApp com o seu pedido já escrito." },
      en: { sending: "Sending…", invalid: "Please fill in the required fields and accept the privacy policy.", fallback: "The request could not be sent by email. WhatsApp will open with your request written out." },
      de: { sending: "Wird gesendet…", invalid: "Bitte füllen Sie die Pflichtfelder aus und akzeptieren Sie die Datenschutzerklärung.", fallback: "Die Anfrage konnte nicht per E-Mail gesendet werden. WhatsApp öffnet sich mit Ihrer Anfrage." },
    };
    var msg = MSG[lang] || MSG.en;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.classList.remove("error");
      if (!form.checkValidity()) {
        status.textContent = msg.invalid;
        status.classList.add("error");
        var bad = form.querySelector(":invalid");
        if (bad) bad.focus();
        return;
      }
      var data = new FormData(form);
      var button = form.querySelector("button[type=submit]");
      button.disabled = true;
      status.textContent = msg.sending;
      fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
        .then(function () { window.location.href = form.dataset.thanks; })
        .catch(function () {
          var lines = [
            (pt ? "Olá Jaquelina, gostaria de pedir um chef privado." : "Hello Jaquelina, I would like to request a private chef."),
            (pt ? "Nome: " : "Name: ") + data.get("name"),
            "Email: " + data.get("email"),
            (pt ? "Serviço: " : "Service: ") + form.querySelector("#f-service").selectedOptions[0].text,
            (pt ? "Data: " : "Date: ") + data.get("date"),
            (pt ? "Convidados: " : "Guests: ") + data.get("guests"),
            data.get("where") ? (pt ? "Onde: " : "Where: ") + data.get("where") : "",
            data.get("diet") ? (pt ? "Alergias: " : "Dietary: ") + data.get("diet") : "",
            data.get("message") ? "\n" + data.get("message") : "",
          ].filter(Boolean).join("\n");
          status.textContent = msg.fallback;
          button.disabled = false;
          setTimeout(function () { window.location.href = "https://wa.me/351932405317?text=" + encodeURIComponent(lines); }, 1200);
        });
    });
  }
})();

// Background video: play only while visible; never for reduced motion
(() => {
  const vids = document.querySelectorAll(".bg-video");
  if (!vids.length) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { vids.forEach((v) => { v.pause(); v.removeAttribute("autoplay"); }); return; }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); }));
    vids.forEach((v) => io.observe(v));
  }
})();

/* Discreet cookie notice (only essential cookies; choice kept in localStorage) */
(function () {
    var root = document.documentElement;
    var KEY = "jpc-cookies";
    try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }
    var lang = (root.lang || "en").slice(0, 2);
    var T = {
      pt: ["Apenas cookies essenciais.", "Privacidade", "Aceitar todos", "/pt/privacy"],
      de: ["Nur notwendige Cookies.", "Datenschutz", "Alle akzeptieren", "/de/privacy"],
      en: ["Essential cookies only.", "Privacy", "Accept all", "/privacy"]
    }[lang] || null;
    if (!T) T = ["Essential cookies only.", "Privacy", "Accept all", "/privacy"];
    var box = document.createElement("div");
    box.className = "cookie-note";
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", "Cookies");
    box.innerHTML = '<p>' + T[0] + ' <a href="' + T[3] + '">' + T[1] + '</a></p><button type="button">' + T[2] + '</button>';
    box.querySelector("button").addEventListener("click", function () {
      try { localStorage.setItem(KEY, "all:" + new Date().toISOString().slice(0, 10)); } catch (e) {}
      box.classList.add("is-hidden");
      setTimeout(function () { box.remove(); }, 400);
    });
    document.body.appendChild(box);
    requestAnimationFrame(function () { box.classList.add("is-in"); });
})();
