/* Spendigator – Demo-Logik (kein Backend)
   Alles hier läuft nur im Browser. Es werden keine Daten an einen Server gesendet.

   Gespeicherte Daten (für die Datenschutzerklärung):
   - Cookie "spg_consent": speichert die Cookie-Auswahl. Werte: "notwendig" oder "notwendig,statistik".
     Laufzeit: 180 Tage. Technisch notwendig.
   - Cookie "spg_stats": zufällige Kennung für die Demo-Statistik. Nur mit Einwilligung.
     Laufzeit: 365 Tage. Wird beim Widerruf sofort gelöscht.
   - sessionStorage "spg_cart": Inhalt des Warenkorbs. Wird beim Schließen des Browser-Tabs gelöscht.
*/
(function () {
  "use strict";

  var CONSENT_COOKIE = "spg_consent";
  var STATS_COOKIE = "spg_stats";
  var CART_KEY = "spg_cart";
  var DAY = 24 * 60 * 60;

  var PLANS = {
    klein: { name: "Kleinunternehmen", monatlich: 59, jaehrlich: 590 },
    gross: { name: "Großunternehmen", monatlich: 249, jaehrlich: 2490 }
  };
  var BILLING_LABEL = { monatlich: "monatlich", jaehrlich: "jährlich" };
  var VAT = 0.2;

  /* ---------- Hilfsfunktionen ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function euro(n) {
    return n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "\u00a0€";
  }

  function setCookie(name, value, maxAgeSeconds) {
    var secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = name + "=" + encodeURIComponent(value) + "; Max-Age=" + maxAgeSeconds + "; Path=/; SameSite=Lax" + secure;
  }
  function getCookie(name) {
    var parts = document.cookie ? document.cookie.split("; ") : [];
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i].split("=");
      if (p[0] === name) return decodeURIComponent(p.slice(1).join("="));
    }
    return null;
  }
  function deleteCookie(name) { setCookie(name, "", 0); }

  /* ---------- Cookie-Einwilligung ---------- */
  var banner = $("#consent");

  function applyConsent() {
    var c = getCookie(CONSENT_COOKIE);
    var stats = c && c.indexOf("statistik") !== -1;
    if (stats) {
      if (!getCookie(STATS_COOKIE)) {
        var id = Math.random().toString(36).slice(2, 12);
        setCookie(STATS_COOKIE, id, 365 * DAY);
      }
      // Demo-Statistik: Es wird nichts übertragen, nur in der Browser-Konsole protokolliert.
      if (window.console) console.info("[Spendigator Demo-Statistik] Seitenaufruf:", location.pathname, "Kennung:", getCookie(STATS_COOKIE));
    } else {
      deleteCookie(STATS_COOKIE);
    }
  }

  function saveConsent(withStats) {
    setCookie(CONSENT_COOKIE, withStats ? "notwendig,statistik" : "notwendig", 180 * DAY);
    applyConsent();
    if (banner) banner.hidden = true;
    var h1 = $("main h1");
    if (h1) { h1.setAttribute("tabindex", "-1"); h1.focus(); }
  }

  function openConsent() {
    if (!banner) return;
    var c = getCookie(CONSENT_COOKIE);
    var box = $("#consent-stats");
    if (box) box.checked = !!(c && c.indexOf("statistik") !== -1);
    banner.hidden = false;
    var title = $("#consent-title");
    window.scrollTo(0, 0);
    if (title) { title.setAttribute("tabindex", "-1"); title.focus(); }
  }

  if (banner) {
    if (!getCookie(CONSENT_COOKIE)) banner.hidden = false;
    $("#consent-all").addEventListener("click", function () { saveConsent(true); });
    $("#consent-necessary").addEventListener("click", function () { saveConsent(false); });
    $("#consent-save").addEventListener("click", function () { saveConsent($("#consent-stats").checked); });
  }
  $all("[data-open-consent]").forEach(function (b) { b.addEventListener("click", openConsent); });
  applyConsent();

  /* ---------- Warenkorb ---------- */
  function readCart() {
    try { return JSON.parse(sessionStorage.getItem(CART_KEY)) || []; } catch (e) { return []; }
  }
  function writeCart(items) {
    try { sessionStorage.setItem(CART_KEY, JSON.stringify(items)); } catch (e) { /* Speicher nicht verfügbar */ }
    updateCartCount();
  }
  function cartCount(items) {
    return items.reduce(function (s, it) { return s + it.qty; }, 0);
  }
  function updateCartCount() {
    var n = cartCount(readCart());
    $all("[data-cart-count]").forEach(function (el) { el.textContent = n; });
  }
  updateCartCount();

  /* ---------- Preisseite ---------- */
  var pricing = $("[data-pricing]");
  if (pricing) {
    var billing = "monatlich";
    var announce = $("#price-status");
    var renderPrices = function () {
      $all("[data-plan]", pricing).forEach(function (card) {
        var p = PLANS[card.getAttribute("data-plan")];
        $(".price", card).textContent = p[billing].toLocaleString("de-DE") + "\u00a0€";
        $(".price-unit", card).textContent = billing === "monatlich" ? "pro Monat, zzgl. 20 % USt." : "pro Jahr, zzgl. 20 % USt. (2 Monate gratis)";
        $(".add-label", card).textContent = p.name + ", " + BILLING_LABEL[billing];
      });
    };
    $all('input[name="billing"]', pricing).forEach(function (r) {
      r.addEventListener("change", function () {
        billing = r.value;
        renderPrices();
        if (announce) announce.textContent = "Preise werden jetzt " + (billing === "monatlich" ? "monatlich" : "jährlich") + " angezeigt.";
      });
    });
    $all("[data-add]", pricing).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var plan = btn.closest("[data-plan]").getAttribute("data-plan");
        var items = readCart();
        var found = items.filter(function (it) { return it.plan === plan && it.billing === billing; })[0];
        if (found) found.qty += 1; else items.push({ plan: plan, billing: billing, qty: 1 });
        writeCart(items);
        if (announce) announce.textContent = PLANS[plan].name + " (" + BILLING_LABEL[billing] + ") liegt jetzt im Warenkorb. Artikel im Warenkorb: " + cartCount(items) + ".";
      });
    });
    renderPrices();
  }

  /* ---------- Formular-Validierung (Warenkorb und Kontakt) ---------- */
  function validate(form) {
    var errors = [];
    $all("[data-error]", form).forEach(function (el) { el.textContent = ""; });
    $all("[aria-invalid]", form).forEach(function (el) { el.removeAttribute("aria-invalid"); });

    $all("[data-required]", form).forEach(function (field) {
      var label = field.getAttribute("data-label");
      var msg = "";
      if (field.type === "checkbox") {
        if (!field.checked) msg = field.getAttribute("data-msg") || "Bitte bestätigen Sie: " + label + ".";
      } else if (field.type === "radio") {
        return; // Radiogruppen werden separat geprüft
      } else {
        var v = field.value.trim();
        if (!v) msg = "Bitte geben Sie " + label + " ein.";
        else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = "Bitte geben Sie eine E-Mail-Adresse im Format name@firma.at ein.";
        else if (field.getAttribute("data-pattern") && !new RegExp(field.getAttribute("data-pattern")).test(v)) msg = field.getAttribute("data-msg");
      }
      if (msg) errors.push({ field: field, msg: msg });
    });

    $all("[data-radio-required]", form).forEach(function (fs) {
      var checked = $("input:checked", fs);
      if (!checked) errors.push({ field: $("input", fs), msg: fs.getAttribute("data-msg"), group: fs });
    });

    errors.forEach(function (e) {
      var errEl = e.group ? $("[data-error]", e.group) : $("#" + e.field.id + "-error");
      if (errEl) errEl.textContent = e.msg;
      if (!e.group) e.field.setAttribute("aria-invalid", "true");
    });

    var summary = $(".error-summary", form.parentNode);
    if (errors.length) {
      summary.hidden = false;
      $("h2", summary).textContent = errors.length === 1 ? "Bitte korrigieren Sie 1 Angabe" : "Bitte korrigieren Sie " + errors.length + " Angaben";
      var list = $("ul", summary);
      list.innerHTML = "";
      errors.forEach(function (e) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = "#" + e.field.id;
        a.textContent = e.msg;
        a.addEventListener("click", function (ev) { ev.preventDefault(); e.field.focus(); });
        li.appendChild(a);
        list.appendChild(li);
      });
      summary.focus();
    } else if (summary) {
      summary.hidden = true;
    }
    return errors.length === 0;
  }

  /* ---------- Warenkorb-Seite ---------- */
  var cartPage = $("[data-cart-page]");
  if (cartPage) {
    var cartArea = $("#cart-area");
    var checkout = $("#checkout");
    var emptyMsg = $("#cart-empty");

    var renderCart = function () {
      var items = readCart();
      if (!items.length) {
        cartArea.hidden = true; checkout.hidden = true; emptyMsg.hidden = false;
        return;
      }
      emptyMsg.hidden = true; cartArea.hidden = false; checkout.hidden = false;
      var body = $("tbody", cartArea);
      body.innerHTML = "";
      var net = 0;
      items.forEach(function (it, i) {
        var p = PLANS[it.plan];
        var line = p[it.billing] * it.qty;
        net += line;
        var label = p.name + ", " + BILLING_LABEL[it.billing];
        var tr = document.createElement("tr");
        tr.innerHTML =
          '<th scope="row">' + p.name + '</th>' +
          '<td>' + (it.billing === "monatlich" ? "Monatlich" : "Jährlich") + '</td>' +
          '<td><label class="visually-hidden" for="qty-' + i + '">Menge für ' + label + '</label>' +
          '<input class="qty" type="number" inputmode="numeric" min="1" max="99" id="qty-' + i + '" value="' + it.qty + '"></td>' +
          '<td class="num">' + euro(line) + '</td>' +
          '<td><button type="button" class="button button--ghost button--small" data-remove="' + i + '">Entfernen<span class="visually-hidden">: ' + label + '</span></button></td>';
        body.appendChild(tr);
      });
      var vat = Math.round(net * VAT * 100) / 100;
      $("#sum-net").textContent = euro(net);
      $("#sum-vat").textContent = euro(vat);
      $("#sum-gross").textContent = euro(net + vat);

      $all("input.qty", body).forEach(function (inp, i) {
        inp.addEventListener("change", function () {
          var n = parseInt(inp.value, 10);
          if (isNaN(n) || n < 1) n = 1;
          if (n > 99) n = 99;
          var all = readCart(); all[i].qty = n; writeCart(all);
          renderCart();
          $("#cart-status").textContent = "Menge geändert. Neue Gesamtsumme: " + $("#sum-gross").textContent + ".";
          var again = $("#qty-" + i); if (again) again.focus();
        });
      });
      $all("[data-remove]", body).forEach(function (btn) {
        btn.addEventListener("click", function () {
          var all = readCart(); var removed = all.splice(parseInt(btn.getAttribute("data-remove"), 10), 1)[0];
          writeCart(all);
          renderCart();
          $("#cart-status").textContent = PLANS[removed.plan].name + " wurde aus dem Warenkorb entfernt.";
          var h = $("#cart-heading"); if (h) h.focus();
        });
      });
    };
    renderCart();

    var orderForm = $("#order-form");
    orderForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!validate(orderForm)) return;
      var items = readCart();
      var nr = "SG-2026-" + Math.floor(10000 + Math.random() * 89999);
      $("#order-number").textContent = nr;
      $("#order-email").textContent = $("#email").value.trim();
      $("#order-total").textContent = $("#sum-gross").textContent;
      // Demo: Formulardaten werden nicht gespeichert und nicht übertragen.
      orderForm.reset();
      writeCart([]);
      cartArea.hidden = true; checkout.hidden = true; emptyMsg.hidden = true;
      var conf = $("#confirmation");
      conf.hidden = false;
      var h = $("h2", conf); h.setAttribute("tabindex", "-1"); h.focus();
      void items;
    });
  }

  /* ---------- Kontaktformular ---------- */
  var contactForm = $("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!validate(contactForm)) return;
      // Demo: Die Nachricht wird nicht gesendet und nicht gespeichert.
      contactForm.reset();
      contactForm.hidden = true;
      var done = $("#contact-done");
      done.hidden = false;
      var h = $("h2", done); h.setAttribute("tabindex", "-1"); h.focus();
    });
    var again = $("#contact-again");
    if (again) again.addEventListener("click", function () {
      $("#contact-done").hidden = true; contactForm.hidden = false; $("#c-name").focus();
    });
  }
})();
