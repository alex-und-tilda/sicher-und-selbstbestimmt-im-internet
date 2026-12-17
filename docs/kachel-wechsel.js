/* Kachelwechsel: regulär 240 ms, Selbstlern-App ↔ Themen 1.650 ms. */
(function () {
  "use strict";

  const angebote = [
    ".start-portal-tile",
    ".themenkachel-haupt",
    ".angebotskachel",
    ".auswahlzeile",
    ".ws-einstiege a",
    ".practice-section .action-card"
  ].join(", ");

  const rueckkehrAusloeser = [
    ".seitenkopf-rueckweg a",
    ".seitenkopf-rueckweg button",
    ".seiten-rueckwege a",
    ".plain-back-button",
    "button[data-back]",
    "#tabStart",
    '.at-nav-link[data-nav-id="start"]',
    '.at-nav-link[data-nav-id="themen"]'
  ].join(", ");

  const koepfe = [
    ".seitenkopf-zeile",
    ".ws-kopf .header-text",
    ".topic-intro-line:not(.is-duplicate)",
    "#appTitle",
    "main h1",
    "main h2"
  ];

  const ruhe = matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  const STANDARD_DAUER = 240;
  const STANDARD_LERNEN_DAUER = 1650;
  const BEWEGUNG_TEMPOS = {
    ruhig: 0,
    schneller: 1800,
    sanft: 3000,
    langsam: 4400,
    "sehr-langsam": 5800,
    normal: 5800
  };
  const ERLAUBTE_DAUERN = new Set([0, 240, 450, 700, 1200, 1800, 2000, 2800, 3000, 3800, 4400, 5000, 5800]);
  const EASING = "cubic-bezier(0.42, 0, 0.58, 1)";

  const RUECKWEG_TEXT = {
    leicht: "Du kommst zurück zur Auswahl.",
    einfach: "Du gehst zurück zur vorherigen Auswahl.",
    alltag: "Rückkehr zur vorherigen Auswahlansicht."
  };

  /* Flüchtiger Rückkehrspeicher nur im Arbeitsspeicher (kein localStorage/sessionStorage). */
  const rueckkehrSpeicher = new Map();
  let lokal = [];
  let dokumentZiel = null;
  let gedrueckteKachel = null;
  let gedruecktTimer = null;
  let ankunftsKachel = null;
  let ankunftTimer = null;
  let anstehend = null;
  let anstehendRueckkehr = null;

  function bewegt() {
    return !ruhe.matches && !root.classList.contains("no-motion") && root.dataset.motion !== "ruhig";
  }

  function uebergangsDauer(istLernwechsel = false) {
    if (!bewegt()) {
      root.style.setProperty("--kachel-wechsel-dauer", "0ms");
      return 0;
    }
    const rawDataset = root.dataset.kachelDauer;
    let wert = rawDataset !== undefined && rawDataset !== "" ? Number(rawDataset) : NaN;
    if (!ERLAUBTE_DAUERN.has(wert)) {
      try {
        const raw = new URLSearchParams(location.search).get("uebergang");
        if (raw !== null && raw !== "") {
          const param = Number(raw);
          if (ERLAUBTE_DAUERN.has(param)) wert = param;
        }
      } catch { /* nichts */ }
    }
    const tempo = root.dataset.motion;
    let dauer = istLernwechsel ? STANDARD_LERNEN_DAUER : STANDARD_DAUER;
    if (eigenesBewegungstempo() && Object.hasOwn(BEWEGUNG_TEMPOS, tempo)) {
      dauer = BEWEGUNG_TEMPOS[tempo];
    } else if (ERLAUBTE_DAUERN.has(wert)) {
      dauer = wert;
    }
    root.style.setProperty("--kachel-wechsel-dauer", `${dauer}ms`);
    return dauer;
  }

  function eigenesBewegungstempo() {
    return (typeof sliNutzerFeld === "function" && sliNutzerFeld("bewegung")) ||
      window.SoLerneIch?.getState?.()?.nutzerFelder?.bewegung ||
      (typeof pGet === "function" && pGet(MOTION_KEY) !== null);
  }

  function lernschritt() {
    return document.body.classList.contains("lesson-view") ||
      !!document.querySelector("main :is(.lern-leiste, .lh-geraet, .uebungs-seite, .ws-durchfuehrung)");
  }

  function sichtbar(element) {
    if (!element || !element.isConnected) return false;
    const rect = element.getBoundingClientRect();
    return rect.height > 2 && rect.width > 2 && rect.bottom > 0 && rect.top < innerHeight;
  }

  function sichtbarerKopf() {
    for (const selector of koepfe) {
      for (const kopf of document.querySelectorAll(selector)) {
        const titel = kopf.matches("h1, h2") ? kopf : kopf.querySelector("h1, h2");
        if (titel && sichtbar(titel)) return kopf;
      }
    }
    return null;
  }

  function kachelFlaechenfarbe(el) {
    const flaeche = el.matches(".themenkachel-haupt") ? (el.closest(".themenkachel") || el) : el;
    return getComputedStyle(flaeche).backgroundColor;
  }

  function kachelZeichen(el) {
    if (!el) return null;
    const selector = el.matches(".themenkachel-haupt")
      ? ".themenkachel-bild--platzhalter img"
      : ".bereichskachel-symbol img, .angebotskachel-symbol img, .auswahlzeile-symbol img, .topic-icon img, img.start-portal-ico, img.app-pictogram, img[src*='/pictograms/']";
    return [...el.querySelectorAll(selector)].find(sichtbar) || null;
  }

  function kachelTitel(el) {
    return el?.querySelector(".bereichskachel-titel, .start-portal-title, .topic-title, .angebotskachel-titel, .auswahlzeile-titel, .kachel-titel, h2, h3, strong") || null;
  }

  function bildDateiGleich(a, b) {
    if (!a || !b) return false;
    try { return new URL(a, document.baseURI).href === new URL(b, document.baseURI).href; }
    catch { return false; }
  }

  function kopfZeichen(kopf) {
    if (!kopf) return null;
    const anker = kopf.id === "appTitle" ? document.getElementById("titelAnker")
      : kopf.closest(".seitenkopf-zeile, .ws-kopf")?.querySelector(".seitenkopf-symbol");
    return anker && !anker.hidden && sichtbar(anker) ? anker : null;
  }

  function ermittleTitelText(el) {
    if (!el) return "";
    const t = el.querySelector(".start-portal-title, .bereichskachel-titel, .topic-title, .kachel-titel, h1, h2, h3, strong") || el;
    return String(t.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60);
  }

  function ermittleOrientierungsText(el) {
    if (!el) return "";
    const explizit = el.getAttribute("data-orientierung-text");
    if (explizit) return explizit.trim();
    const desc = el.querySelector(".bereichskachel-text, .topic-desc, .kachel-text");
    return desc ? String(desc.textContent || "").replace(/\s+/g, " ").trim() : "";
  }

  function aktuelleRueckwegMeldung() {
    const sprache = (window.SoLerneIch && window.SoLerneIch.getState && window.SoLerneIch.getState().sprache) || "leicht";
    return RUECKWEG_TEXT[sprache] || RUECKWEG_TEXT.leicht;
  }

  function kopfSchnappschuss() {
    const kopf = sichtbarerKopf();
    if (!kopf) return null;
    const zeichen = kopfZeichen(kopf);
    const kRect = kopf.getBoundingClientRect();
    const zRect = zeichen?.getBoundingClientRect();
    const left = Math.min(kRect.left, zRect?.left ?? kRect.left);
    const top = Math.min(kRect.top, zRect?.top ?? kRect.top);
    const right = Math.max(kRect.right, zRect?.right ?? kRect.right);
    const bottom = Math.max(kRect.bottom, zRect?.bottom ?? kRect.bottom);
    const imgEl = zeichen?.querySelector("img") || kopf.querySelector("img");
    const titelEl = kopf.matches("h1, h2") ? kopf : kopf.querySelector("h1, h2");
    const imgSrc = imgEl?.getAttribute("src") || "";
    const farbe = getComputedStyle(kopf).getPropertyValue("--titel-farbe").trim()
      || getComputedStyle(kopf.parentElement || kopf).getPropertyValue("--titel-farbe").trim()
      || "var(--surface-soft, #E7F0EE)";
    return {
      rect: { left, top, width: Math.max(40, right - left), height: Math.max(36, bottom - top) },
      farbe,
      rand: farbe,
      radius: "14px",
      imgSrc,
      iconRect: imgEl?.getBoundingClientRect() || null,
      titleRect: titelEl?.getBoundingClientRect() || null,
      titleFontSize: titelEl ? parseFloat(getComputedStyle(titelEl).fontSize) : 0,
      titel: ermittleTitelText(kopf)
    };
  }

  function erstelleAltKlon(mainEl, verbergenEl) {
    if (!mainEl) return null;
    const rect = mainEl.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return null;
    const klon = document.createElement("div");
    klon.className = "kachel-alt-ebene";
    klon.setAttribute("aria-hidden", "true");
    klon.style.left = `${rect.left}px`;
    klon.style.top = `${Math.max(0, rect.top)}px`;
    klon.style.width = `${rect.width}px`;
    klon.style.height = `${Math.min(innerHeight - Math.max(0, rect.top), rect.height)}px`;
    const copy = mainEl.cloneNode(true);
    copy.removeAttribute("id");
    if (verbergenEl) {
      const kennung = kachelKennung(verbergenEl);
      if (kennung) {
        for (const k of copy.querySelectorAll(angebote)) {
          if (kachelKennung(k) === kennung) {
            (k.closest(".themenkachel") || k).style.visibility = "hidden";
            break;
          }
        }
      }
    }
    copy.querySelectorAll("[id], [tabindex], [autofocus], [aria-live]").forEach(n => {
      n.removeAttribute("id");
      n.removeAttribute("tabindex");
      n.removeAttribute("autofocus");
      n.removeAttribute("aria-live");
    });
    copy.style.margin = "0";
    copy.style.width = "100%";
    klon.appendChild(copy);
    return klon;
  }

  function druckEntfernen() {
    clearTimeout(gedruecktTimer);
    gedruecktTimer = null;
    if (gedrueckteKachel) {
      gedrueckteKachel.classList.remove("kachel-gewaehlt");
      gedrueckteKachel = null;
    }
  }

  function druckSetzen(el) {
    if (!el || el.matches(":disabled, [aria-disabled=true]")) return;
    if (gedrueckteKachel && gedrueckteKachel !== el) {
      gedrueckteKachel.classList.remove("kachel-gewaehlt");
    }
    gedrueckteKachel = el;
    el.classList.add("kachel-gewaehlt");
    clearTimeout(gedruecktTimer);
    gedruecktTimer = setTimeout(druckEntfernen, 180);
  }

  function ankunftEntfernen() {
    clearTimeout(ankunftTimer);
    ankunftTimer = null;
    if (ankunftsKachel) {
      ankunftsKachel.classList.remove("kachel-rueckkehr-ankunft");
      ankunftsKachel = null;
    }
  }

  function ankunftMarkieren(el) {
    ankunftEntfernen();
    if (!el || !el.isConnected) return;
    ankunftsKachel = el;
    el.classList.add("kachel-rueckkehr-ankunft");
    ankunftTimer = setTimeout(ankunftEntfernen, 1200);
  }

  function stoppeOeffnung() {
    lokal.forEach(animation => {
      try { animation.cancel(); } catch { /* nichts */ }
    });
    lokal = [];
    document.querySelectorAll(".kopfbereich--fliegt").forEach(el => el.classList.remove("kopfbereich--fliegt"));
    document.querySelectorAll(
      ".kachel-alt-ebene, .kachel-tuer-flaeche, .kachel-tuer-anker, .kachel-tuer-zeichen, .kachel-fokus-schleier, .kachel-uebergang-spur"
    ).forEach(n => n.remove());
  }

  function berechneGrossRect(kopfTop) {
    const app = document.querySelector(".app") || document.querySelector("main") || document.body;
    const appRect = app.getBoundingClientRect();
    const padX = innerWidth <= 640 ? 12 : 20;
    const width = Math.max(300, Math.min(innerWidth - padX * 2, appRect.width || innerWidth - padX * 2));
    const left = Math.max(padX, (innerWidth - width) / 2);
    const top = Math.max(16, Math.min(kopfTop, 110));
    const height = Math.max(340, Math.round((innerHeight - top) * 0.78));
    return { left, top, width, height };
  }

  function spieleEntfaltung({ altKlon, vonRect, nachRect, grossRect, farbe, rand, vonRadius, nachRadius, imgSrc, titel, orientierung, dauer, istRueckweg }) {
    if (!Element.prototype.animate || dauer <= 0) return;

    /* Ebene 1: Bisherige Ansicht tritt weich zurück (0–28 %) */
    if (altKlon) {
      document.body.appendChild(altKlon);
      const altAnim = altKlon.animate([
        { opacity: 1, transform: "scale(1)" },
        { offset: 0.28, opacity: 0, transform: "scale(0.985)" },
        { opacity: 0, transform: "scale(0.985)" }
      ], { duration: dauer, easing: EASING, fill: "forwards" });
      altAnim.id = "kachel-alt-ebene";
      const wegAlt = () => { if (altKlon.isConnected) altKlon.remove(); };
      altAnim.addEventListener("finish", wegAlt, { once: true });
      altAnim.addEventListener("cancel", wegAlt, { once: true });
      lokal.push(altAnim);
    }

    /* Ebene 2: Entfalten (0–31 %), vollständiger Stillstand (31–69 %), Zusammenführen (69–100 %) */
    const flaeche = document.createElement("div");
    flaeche.className = "kachel-tuer-flaeche kachel-uebergang-spur";
    flaeche.setAttribute("aria-hidden", "true");
    flaeche.style.left = `${grossRect.left}px`;
    flaeche.style.top = `${grossRect.top}px`;
    flaeche.style.width = `${grossRect.width}px`;
    flaeche.style.height = `${grossRect.height}px`;
    flaeche.style.backgroundColor = farbe || "var(--surface-soft, #E7F0EE)";
    flaeche.style.borderColor = rand || "var(--accent, #195B5D)";
    document.body.appendChild(flaeche);

    const zuTransform = (ziel) => {
      const sx = Math.max(0.08, ziel.width / Math.max(1, grossRect.width));
      const sy = Math.max(0.06, ziel.height / Math.max(1, grossRect.height));
      const dx = (ziel.left + ziel.width / 2) - (grossRect.left + grossRect.width / 2);
      const dy = (ziel.top + ziel.height / 2) - (grossRect.top + grossRect.height / 2);
      return `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
    };

    const vonT = zuTransform(vonRect);
    const nachT = zuTransform(nachRect);
    const flaechenAnim = flaeche.animate([
      { transform: vonT, opacity: 0.98, borderRadius: vonRadius || "16px", easing: EASING },
      { offset: 0.310, transform: "translate(0px, 0px) scale(1, 1)", opacity: 0.99, borderRadius: "20px", easing: "linear" },
      { offset: 0.690, transform: "translate(0px, 0px) scale(1, 1)", opacity: 0.99, borderRadius: "20px", easing: EASING },
      { offset: 0.890, transform: nachT, opacity: 0.92, borderRadius: nachRadius || "14px", easing: EASING },
      { transform: nachT, opacity: 0, borderRadius: nachRadius || "14px" }
    ], { duration: dauer, fill: "forwards" });
    flaechenAnim.id = istRueckweg ? "kachel-rueckweg-flaeche" : "kachel-tuer-flaeche";
    const wegFlaeche = () => { if (flaeche.isConnected) flaeche.remove(); };
    flaechenAnim.addEventListener("finish", wegFlaeche, { once: true });
    flaechenAnim.addEventListener("cancel", wegFlaeche, { once: true });
    lokal.push(flaechenAnim);

    /* Ebene 3: Unverzerrtes 1:1-Piktogramm + Bezeichnung + behutsamer Orientierungstext */
    if (imgSrc || titel || orientierung) {
      const anker = document.createElement("div");
      anker.className = "kachel-tuer-anker";
      anker.setAttribute("aria-hidden", "true");

      const kopfZeile = document.createElement("div");
      kopfZeile.className = "kachel-tuer-anker-kopf";
      if (imgSrc) {
        const img = document.createElement("img");
        img.src = imgSrc;
        img.alt = "";
        kopfZeile.appendChild(img);
      }
      if (titel) {
        const span = document.createElement("span");
        span.textContent = titel;
        kopfZeile.appendChild(span);
      }
      anker.appendChild(kopfZeile);

      let textEl = null;
      if (orientierung) {
        textEl = document.createElement("p");
        textEl.className = "kachel-tuer-text";
        textEl.textContent = orientierung;
        anker.appendChild(textEl);
      }

      document.body.appendChild(anker);
      const aRect = anker.getBoundingClientRect();
      const baseLeft = grossRect.left + Math.max(16, (grossRect.width - aRect.width) / 2);
      const baseTop = grossRect.top + Math.max(24, (grossRect.height - aRect.height) / 2);
      anker.style.left = `${baseLeft}px`;
      anker.style.top = `${baseTop}px`;

      const vonPunkt = (r) => {
        const tx = (r.left + Math.min(20 + aRect.width / 2, r.width / 2)) - (baseLeft + aRect.width / 2);
        const ty = (r.top + Math.min(28 + aRect.height / 2, r.height / 2)) - (baseTop + aRect.height / 2);
        return `translate(${tx}px, ${ty}px) scale(1)`;
      };
      const zielPunkt = (r) => {
        const tx = (r.left + Math.min(aRect.width / 2, r.width / 2)) - (baseLeft + aRect.width / 2);
        const ty = (r.top + r.height / 2) - (baseTop + aRect.height / 2);
        return `translate(${tx}px, ${ty}px) scale(1)`;
      };

      const ankerStart = istRueckweg ? zielPunkt(vonRect) : vonPunkt(vonRect);
      const ankerEnde = istRueckweg ? vonPunkt(nachRect) : zielPunkt(nachRect);
      const ankerAnim = anker.animate([
        { transform: ankerStart, opacity: 1, easing: EASING },
        { offset: 0.310, transform: "translate(0px, 0px) scale(1)", opacity: 1, easing: "linear" },
        { offset: 0.690, transform: "translate(0px, 0px) scale(1)", opacity: 1, easing: EASING },
        { offset: 0.870, transform: ankerEnde, opacity: 1, easing: EASING },
        { offset: 0.950, transform: ankerEnde, opacity: 0 },
        { transform: ankerEnde, opacity: 0 }
      ], { duration: dauer, fill: "forwards" });
      ankerAnim.id = "kachel-tuer-anker";
      const wegAnker = () => { if (anker.isConnected) anker.remove(); };
      ankerAnim.addEventListener("finish", wegAnker, { once: true });
      ankerAnim.addEventListener("cancel", wegAnker, { once: true });
      lokal.push(ankerAnim);

      /* Orientierungstext erscheint behutsam in 1.800–2.400 ms (31–41,4 %), steht bis 69 % still */
      if (textEl) {
        const textAnim = textEl.animate([
          { opacity: 0 },
          { offset: 0.310, opacity: 0, easing: EASING },
          { offset: 0.414, opacity: 1, easing: "linear" },
          { offset: 0.690, opacity: 1, easing: EASING },
          { offset: 0.770, opacity: 0 },
          { opacity: 0 }
        ], { duration: dauer, fill: "forwards" });
        textAnim.id = "kachel-tuer-text";
        lokal.push(textAnim);
      }
    }
  }

  function spieleDirektUebergang(kachel, kopf, altKlon, dauer) {
    if (!Element.prototype.animate || dauer <= 0) {
      altKlon?.remove();
      return;
    }

    const appKopf = kopf.id === "appTitle";
    const kopfbereich = appKopf ? document.querySelector(".kopfbereich") : kopf.closest(".seitenkopf, .ws-kopf");
    const appHeader = appKopf ? document.querySelector(".kopfbereich > .app-header") : kopfbereich;
    const zeichen = kopfZeichen(kopf);
    const dstImg = zeichen?.querySelector("img") || zeichen;
    const dstImgRect = dstImg ? dstImg.getBoundingClientRect() : null;
    const dstTitleRect = kopf.getBoundingClientRect();
    const dstFontSize = parseFloat(getComputedStyle(kopf).fontSize) || 28;
    const titleGroup = kopf.closest(".header-title-group");
    const standort = document.getElementById("standortKopf");
    const kopfOrient = document.getElementById("kopfOrientierung");
    const unterzeile = document.getElementById("kopfUnterzeile");
    const inhalt = document.querySelector("main > :first-child");
    const headerRect = (appHeader || kopf).getBoundingClientRect();
    const dstHeaderRect = {
      left: Math.max(8, headerRect.left - 10),
      top: Math.max(8, headerRect.top - 8),
      width: headerRect.width + 20,
      height: headerRect.height + 16
    };

    stoppeOeffnung();
    kopfbereich?.classList.add("kopfbereich--fliegt");
    const FLUG_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

    /* Phase 1 (0–20 %): Startinhalt frühzeitig und ruhig ausblenden */
    if (altKlon) {
      altKlon.classList.add("kachel-alt-ebene--direkt");
      document.body.appendChild(altKlon);
      const altAnim = altKlon.animate([
        { opacity: 1, transform: "scale(1)" },
        { offset: 0.20, opacity: 0, transform: "scale(0.99)" },
        { opacity: 0, transform: "scale(0.99)" }
      ], { duration: dauer, easing: EASING, fill: "forwards" });
      altAnim.id = "kachel-alt-ebene";
      const wegAlt = () => { if (altKlon.isConnected) altKlon.remove(); };
      altAnim.addEventListener("finish", wegAlt, { once: true });
      altAnim.addEventListener("cancel", wegAlt, { once: true });
      lokal.push(altAnim);
    }

    /* Phase 2 (0–62 %): Bereichsfarbe formt sich kompakt ins Ziel-Kopfband */
    const flaeche = document.createElement("div");
    flaeche.className = "kachel-tuer-flaeche kachel-tuer-flaeche--direkt kachel-uebergang-spur";
    flaeche.setAttribute("aria-hidden", "true");
    flaeche.style.left = `${dstHeaderRect.left}px`;
    flaeche.style.top = `${dstHeaderRect.top}px`;
    flaeche.style.width = `${dstHeaderRect.width}px`;
    flaeche.style.height = `${dstHeaderRect.height}px`;
    flaeche.style.backgroundColor = kachel.farbe || "var(--area-1-soft, #C0D7D4)";
    flaeche.style.borderColor = kachel.rand || "var(--area-1, #285E5B)";
    document.body.appendChild(flaeche);

    const sx = Math.max(0.08, kachel.rect.width / Math.max(1, dstHeaderRect.width));
    const sy = Math.max(0.08, kachel.rect.height / Math.max(1, dstHeaderRect.height));
    const dx = (kachel.rect.left + kachel.rect.width / 2) - (dstHeaderRect.left + dstHeaderRect.width / 2);
    const dy = (kachel.rect.top + kachel.rect.height / 2) - (dstHeaderRect.top + dstHeaderRect.height / 2);
    const flaechenAnim = flaeche.animate([
      { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, opacity: 1, borderRadius: kachel.radius || "10px", easing: FLUG_EASE },
      { offset: 0.54, transform: "translate(0px, 0px) scale(1, 1)", opacity: 1, borderRadius: "12px", easing: "linear" },
      { offset: 0.62, transform: "translate(0px, 0px) scale(1, 1)", opacity: 1, borderRadius: "12px", easing: EASING },
      { offset: 0.78, transform: "translate(0px, 0px) scale(1, 1)", opacity: 0, borderRadius: "12px" },
      { transform: "translate(0px, 0px) scale(1, 1)", opacity: 0, borderRadius: "12px" }
    ], { duration: dauer, fill: "forwards" });
    flaechenAnim.id = "kachel-tuer-flaeche";
    const wegFlaeche = () => {
      if (flaeche.isConnected) flaeche.remove();
      kopfbereich?.classList.remove("kopfbereich--fliegt");
    };
    flaechenAnim.addEventListener("finish", wegFlaeche, { once: true });
    flaechenAnim.addEventListener("cancel", wegFlaeche, { once: true });
    lokal.push(flaechenAnim);

    /* Das Piktogramm bewegt sich von der Kachel an seine Position im Zielseitenkopf. */
    if (zeichen && kachel.iconRect && dstImgRect && dstImgRect.width > 0) {
      const ix = kachel.iconRect.left - dstImgRect.left;
      const iy = kachel.iconRect.top - dstImgRect.top;
      const isx = kachel.iconRect.width / dstImgRect.width;
      const isy = kachel.iconRect.height / Math.max(1, dstImgRect.height);
      const zAnim = zeichen.animate([
        { transformOrigin: "0 0", transform: `translate(${ix}px, ${iy}px) scale(${isx}, ${isy})`, opacity: 1, easing: FLUG_EASE },
        { offset: 0.60, transformOrigin: "0 0", transform: "translate(0px, 0px) scale(1, 1)", opacity: 1 },
        { transformOrigin: "0 0", transform: "translate(0px, 0px) scale(1, 1)", opacity: 1 }
      ], { duration: dauer });
      zAnim.id = "kachel-zeichen-ankunft";
      lokal.push(zAnim);
    }

    /* Der Titel bewegt sich mit dem Piktogramm in den echten Seitenkopf. */
    if (kachel.titleRect && dstTitleRect.width > 0) {
      const tx = kachel.titleRect.left - dstTitleRect.left;
      const ty = kachel.titleRect.top - dstTitleRect.top;
      const ts = Math.min(1.08, Math.max(0.72, kachel.titleFontSize / dstFontSize));
      const tAnim = kopf.animate([
        { transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${ts})`, opacity: 1, easing: FLUG_EASE },
        { offset: 0.60, transformOrigin: "0 0", transform: "translate(0px, 0px) scale(1)", opacity: 1 },
        { transformOrigin: "0 0", transform: "translate(0px, 0px) scale(1)", opacity: 1 }
      ], { duration: dauer });
      tAnim.id = "kachel-kopf-ankunft";
      lokal.push(tAnim);
    }

    /* Phase 3 (54–100 %): „Du bist hier“, Orientierungssatz, Farbbalken & untergeordnete Elemente landen ruhig */
    if (titleGroup) {
      const endFarbe = getComputedStyle(titleGroup).borderInlineStartColor;
      const borderAnim = titleGroup.animate([
        { borderInlineStartColor: "transparent" },
        { offset: 0.54, borderInlineStartColor: "transparent", easing: EASING },
        { offset: 0.74, borderInlineStartColor: endFarbe },
        { borderInlineStartColor: endFarbe }
      ], { duration: dauer });
      borderAnim.id = "kachel-balken-ankunft";
      lokal.push(borderAnim);
    }

    [standort, kopfOrient].forEach((el, idx) => {
      if (!el || el.hidden) return;
      const anim = el.animate([
        { opacity: 0 },
        { offset: 0.54, opacity: 0, easing: EASING },
        { offset: 0.76, opacity: 1 },
        { opacity: 1 }
      ], { duration: dauer });
      anim.id = idx === 0 ? "kachel-standort-ankunft" : "kachel-orient-ankunft";
      lokal.push(anim);
    });

    [unterzeile, inhalt].forEach((el, idx) => {
      if (!el) return;
      const anim = el.animate([
        { opacity: 0, transform: "translateY(6px)" },
        { offset: 0.66, opacity: 0, transform: "translateY(6px)", easing: EASING },
        { offset: 0.96, opacity: 1, transform: "none" },
        { opacity: 1, transform: "none" }
      ], { duration: dauer });
      anim.id = idx === 0 ? "kachel-unterzeile-ankunft" : "kachel-inhalt-ankunft";
      lokal.push(anim);
    });
  }

  function zielOeffnen(kachel, kopf, altKlon) {
    if (!Element.prototype.animate || !kachel?.rect || !kopf) {
      altKlon?.remove();
      return;
    }
    const dauer = uebergangsDauer(kachel.von === "#selbstlern-app" && location.hash === "#themen");
    if (dauer <= 0) {
      altKlon?.remove();
      return;
    }

    const zeichen = kopfZeichen(kopf);
    const titel = kopf.matches("h1, h2") ? kopf : kopf.querySelector("h1, h2");
    /* V154h: Nur bei einem echten, sichtbaren gleichen Piktogramm direkt zum
       Ziel. Bei anderer Bedeutung oder fehlendem Zielzeichen bleibt der
       vorhandene Übergang erhalten – kein erfundenes Orientierungsbild. */
    if (titel && kachel.iconRect && kachel.titleRect && bildDateiGleich(kachel.imgSrc, zeichen?.querySelector("img")?.src)) {
      spieleDirektUebergang(kachel, titel, altKlon, dauer);
      return;
    }
    const kRect = kopf.getBoundingClientRect();
    const zRect = zeichen?.getBoundingClientRect();
    const zielRect = {
      left: Math.min(kRect.left, zRect?.left ?? kRect.left),
      top: Math.min(kRect.top, zRect?.top ?? kRect.top),
      width: Math.max(40, Math.max(kRect.right, zRect?.right ?? kRect.right) - Math.min(kRect.left, zRect?.left ?? kRect.left)),
      height: Math.max(36, Math.max(kRect.bottom, zRect?.bottom ?? kRect.bottom) - Math.min(kRect.top, zRect?.top ?? kRect.top))
    };

    stoppeOeffnung();
    spieleEntfaltung({
      altKlon,
      vonRect: kachel.rect,
      nachRect: zielRect,
      grossRect: berechneGrossRect(zielRect.top),
      farbe: kachel.farbe,
      rand: kachel.rand,
      vonRadius: kachel.radius,
      nachRadius: "14px",
      imgSrc: kachel.imgSrc,
      titel: kachel.titel || ermittleTitelText(kopf),
      orientierung: kachel.orientierung,
      dauer,
      istRueckweg: false
    });

    /* Echter Seitenkopf übernimmt sauber ohne Duplikat */
    const kopfAnim = kopf.animate([
      { opacity: 0 },
      { offset: 0.85, opacity: 0, easing: EASING },
      { offset: 0.96, opacity: 1 },
      { opacity: 1 }
    ], { duration: dauer });
    kopfAnim.id = "kachel-kopf-ankunft";
    lokal.push(kopfAnim);

    if (zeichen) {
      const zeichenAnim = zeichen.animate([
        { opacity: 0 },
        { offset: 0.85, opacity: 0, easing: EASING },
        { offset: 0.96, opacity: 1 },
        { opacity: 1 }
      ], { duration: dauer });
      zeichenAnim.id = "kachel-zeichen-ankunft";
      lokal.push(zeichenAnim);
    }

    const standort = kopf.id === "appTitle" ? document.getElementById("standortKopf") : null;
    if (standort && !standort.hidden) {
      const standortAnim = standort.animate([
        { opacity: 0 },
        { offset: 0.85, opacity: 0, easing: EASING },
        { offset: 0.96, opacity: 1 },
        { opacity: 1 }
      ], { duration: dauer });
      standortAnim.id = "kachel-standort-ankunft";
      lokal.push(standortAnim);
    }

    /* Phase 5 (74–100 %): Zielinhalte erscheinen behutsam (Bedienung bleibt frei) */
    const inhalt = document.querySelector("main > :first-child");
    if (inhalt) {
      const hub = innerWidth <= 640 ? 6 : 10;
      const inhaltAnim = inhalt.animate([
        { opacity: 0, transform: `translateY(${hub}px)` },
        { offset: 0.74, opacity: 0, transform: `translateY(${hub}px)`, easing: EASING },
        { opacity: 1, transform: "none" }
      ], { duration: dauer });
      inhaltAnim.id = "kachel-inhalt-ankunft";
      lokal.push(inhaltAnim);
    }
  }

  function routenSchluessel(urlObj) {
    const u = urlObj || location;
    return `${u.pathname}${u.hash || "#start"}`;
  }

  function kachelKennung(el) {
    if (!el) return "";
    if (el.id) return `#${el.id}`;
    const href = el.getAttribute("href");
    if (href) return `href:${href}`;
    const topicId = el.getAttribute("data-topic-id") || el.closest("[data-topic-id]")?.getAttribute("data-topic-id");
    if (topicId) return `topic:${topicId}`;
    const route = el.getAttribute("data-route") || el.getAttribute("data-target");
    if (route) return `route:${route}`;
    const onclick = el.getAttribute("onclick");
    if (onclick) return `onclick:${onclick}`;
    return `text:${ermittleTitelText(el)}`;
  }

  function kachelWiederfinden(kennung) {
    if (!kennung) return null;
    const alle = document.querySelectorAll(angebote);
    for (const el of alle) {
      if (kachelKennung(el) === kennung) return el;
    }
    return null;
  }

  function speichereAusgang(quelle, element) {
    const schluessel = routenSchluessel();
    const kennung = kachelKennung(element) || kachelKennung(quelle);
    if (!kennung) return;
    if (rueckkehrSpeicher.size >= 12) {
      const erster = rueckkehrSpeicher.keys().next().value;
      if (erster !== undefined) rueckkehrSpeicher.delete(erster);
    }
    rueckkehrSpeicher.delete(schluessel);
    const eintrag = { scrollY: window.scrollY || 0, kennung, zeit: Date.now() };
    rueckkehrSpeicher.set(schluessel, eintrag);
    return eintrag;
  }

  function gleicheSeite(url) {
    return url.pathname === location.pathname && url.search === location.search;
  }

  function decodeURIComponentSicher(text) {
    try { return decodeURIComponent(text); } catch { return text; }
  }

  function navigationsziel(link) {
    if (link.hasAttribute("download") || (link.target && link.target !== "_self")) return null;
    const url = new URL(link.href);
    if (url.origin !== location.origin || url.href === location.href) return null;
    if (gleicheSeite(url)) {
      if (!url.hash || document.getElementById(decodeURIComponentSicher(url.hash.slice(1)))) return null;
    } else if (!/\.html$/.test(url.pathname) ||
      /\/(?:lernkreis|lernhandy|schulung)\/|\/druckvorlage\.html$/.test(url.pathname) ||
      (url.pathname.endsWith("/index.html") && url.hash !== "#postfach:schreiben" &&
        /^#(?:postfach|mail-schreiben|handy):/.test(url.hash))) {
      return null;
    }
    return url;
  }

  function beobachtungBeenden() {
    anstehend?.disconnect();
    anstehend = null;
    delete root.dataset.kachelWechsel;
  }

  function rueckkehrBeenden() {
    anstehendRueckkehr?.disconnect();
    anstehendRueckkehr = null;
    delete root.dataset.kachelRueckkehr;
  }

  function spieleDirekteRueckkehr(kopf, kachel, bild, titel, altKlon, dauer) {
    const ziel = kachel.getBoundingClientRect();
    const stil = getComputedStyle(kachel);
    function spur(el, rect, quelle, id, einheitlicheSkalierung = null) {
      el.setAttribute("aria-hidden", "true");
      Object.assign(el.style, { left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px`, maxWidth: "none" });
      document.body.appendChild(el);
      const sx = einheitlicheSkalierung ?? quelle.width / Math.max(1, rect.width), sy = einheitlicheSkalierung ?? quelle.height / Math.max(1, rect.height);
      const dx = quelle.left - rect.left, dy = quelle.top - rect.top;
      const anim = el.animate([
        { transformOrigin: "0 0", transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, opacity: 1, easing: EASING },
        { offset: 0.62, transformOrigin: "0 0", transform: "none", opacity: 1, easing: EASING },
        { offset: 0.88, transformOrigin: "0 0", transform: "none", opacity: 0 },
        { opacity: 0 }
      ], { duration: dauer, fill: "forwards" });
      anim.id = id;
      const entfernen = () => el.remove();
      anim.addEventListener("finish", entfernen, { once: true });
      anim.addEventListener("cancel", entfernen, { once: true });
      lokal.push(anim);
    }
    if (altKlon) {
      document.body.appendChild(altKlon);
      const anim = altKlon.animate([{ opacity: 1 }, { offset: 0.20, opacity: 0 }, { opacity: 0 }], { duration: dauer, easing: EASING, fill: "forwards" });
      anim.id = "kachel-alt-ebene";
      const entfernen = () => altKlon.remove();
      anim.addEventListener("finish", entfernen, { once: true });
      anim.addEventListener("cancel", entfernen, { once: true });
      lokal.push(anim);
    }
    const flaeche = document.createElement("div");
    flaeche.className = "kachel-tuer-flaeche kachel-uebergang-spur";
    Object.assign(flaeche.style, { backgroundColor: kachelFlaechenfarbe(kachel), borderColor: kachel.matches(".themenkachel-haupt") ? stil.borderBlockStartColor : stil.borderColor, borderRadius: stil.borderRadius });
    spur(flaeche, ziel, kopf.rect, "kachel-rueckweg-flaeche");
    const zeichen = document.createElement("span");
    zeichen.className = "kachel-tuer-zeichen";
    const img = document.createElement("img");
    img.src = bild.src; img.alt = "";
    const bildStil = getComputedStyle(bild);
    Object.assign(img.style, { width: "100%", height: "100%", flex: "none", filter: bildStil.filter, backgroundColor: bildStil.backgroundColor, borderRadius: bildStil.borderRadius });
    zeichen.appendChild(img);
    spur(zeichen, bild.getBoundingClientRect(), kopf.iconRect, "kachel-rueckweg-zeichen");
    if (kopf.titel === titel.textContent.trim()) {
      const text = document.createElement("span");
      text.className = "kachel-tuer-zeichen";
      text.textContent = titel.textContent.trim();
      const tStil = getComputedStyle(titel);
      Object.assign(text.style, { display: "block", color: tStil.color, fontSize: tStil.fontSize, fontWeight: tStil.fontWeight, lineHeight: tStil.lineHeight, textAlign: tStil.textAlign, overflowWrap: "anywhere" });
      const faktor = Math.min(1.5, Math.max(0.6, (kopf.titleFontSize || 24) / (parseFloat(tStil.fontSize) || 24)));
      spur(text, titel.getBoundingClientRect(), kopf.titleRect, "kachel-rueckweg-titel", faktor);
    }
    const anim = kachel.animate([{ opacity: 0 }, { offset: 0.62, opacity: 0, easing: EASING }, { offset: 0.88, opacity: 1 }, { opacity: 1 }], { duration: dauer });
    anim.id = "kachel-rueckkehr-ankunft";
    lokal.push(anim);
  }

  function rueckkehrAusfuehren(routeKey, kopfVorher, altKlon, vonThemen) {
    const eintrag = rueckkehrSpeicher.get(routeKey);
    if (!eintrag) {
      altKlon?.remove();
      return;
    }
    rueckkehrSpeicher.delete(routeKey);
    window.scrollTo({ top: eintrag.scrollY, behavior: "auto" });
    const kachelEl = kachelWiederfinden(eintrag.kennung);
    if (!kachelEl) {
      altKlon?.remove();
      return;
    }

    if (typeof kachelEl.focus === "function") {
      try { kachelEl.focus({ preventScroll: true }); } catch { kachelEl.focus(); }
    }
    ankunftMarkieren(kachelEl);

    const dauer = uebergangsDauer(vonThemen && location.hash === "#selbstlern-app");
    if (dauer > 0 && kopfVorher && sichtbar(kachelEl) && Element.prototype.animate) {
      const stil = getComputedStyle(kachelEl);
      const zielRect = kachelEl.getBoundingClientRect();
      const bildEl = kachelZeichen(kachelEl);
      const titelEl = kachelTitel(kachelEl);
      stoppeOeffnung();
      if (bildEl && titelEl && kopfVorher.iconRect && kopfVorher.titleRect &&
          bildDateiGleich(kopfVorher.imgSrc, bildEl.src) &&
          (kopfVorher.titel === titelEl.textContent.trim() || kopfVorher.titel === eintrag.zielTitel)) {
        spieleDirekteRueckkehr(kopfVorher, kachelEl, bildEl, titelEl, altKlon, dauer);
        return;
      }
      spieleEntfaltung({
        altKlon,
        vonRect: kopfVorher.rect,
        nachRect: zielRect,
        grossRect: berechneGrossRect(kopfVorher.rect.top),
        farbe: kachelFlaechenfarbe(kachelEl),
        rand: stil.borderColor,
        vonRadius: "14px",
        nachRadius: stil.borderRadius || "16px",
        imgSrc: kopfVorher.imgSrc || (bildEl ? bildEl.getAttribute("src") : ""),
        titel: kopfVorher.titel || ermittleTitelText(kachelEl),
        orientierung: aktuelleRueckwegMeldung(),
        dauer,
        istRueckweg: true
      });
      const kachelAnim = kachelEl.animate([
        { opacity: 0 },
        { offset: 0.85, opacity: 0, easing: EASING },
        { offset: 0.96, opacity: 1 },
        { opacity: 1 }
      ], { duration: dauer });
      kachelAnim.id = "kachel-rueckkehr-ankunft";
      lokal.push(kachelAnim);

      const inhalt = document.querySelector("main > :first-child");
      if (inhalt) {
        const anim = inhalt.animate([
          { opacity: 0 },
          { offset: 0.74, opacity: 0, easing: EASING },
          { opacity: 1 }
        ], { duration: dauer });
        anim.id = "kachel-rueckkehr-inhalt";
        lokal.push(anim);
      }
    } else {
      altKlon?.remove();
    }
  }

  function starteRueckkehrBeobachtung(erwarteteRoute) {
    const main = document.querySelector("main");
    if (!main || lernschritt()) return;
    rueckkehrBeenden();
    const vorher = main.firstElementChild;
    const vonThemen = vorher?.matches(".start-page--themen");
    const kopfVorher = kopfSchnappschuss();
    const altKlon = uebergangsDauer() > 0 ? erstelleAltKlon(main, null) : null;
    root.dataset.kachelRueckkehr = "anstehend";
    anstehendRueckkehr = new MutationObserver(() => {
      if (main.firstElementChild === vorher) return;
      rueckkehrBeenden();
      if (lernschritt()) {
        altKlon?.remove();
        return;
      }
      const aktuelleRoute = routenSchluessel();
      if (erwarteteRoute && aktuelleRoute !== erwarteteRoute && !rueckkehrSpeicher.has(aktuelleRoute)) {
        altKlon?.remove();
        return;
      }
      rueckkehrAusfuehren(aktuelleRoute, kopfVorher, altKlon, vonThemen);
    });
    anstehendRueckkehr.observe(main, { childList: true });
    const ref = anstehendRueckkehr;
    setTimeout(() => {
      if (anstehendRueckkehr === ref) {
        rueckkehrBeenden();
        altKlon?.remove();
      }
    }, 600);
  }

  /* Ein ankommender Zeigertipp darf nicht das neu erschienene Angebot auslösen.
     Die Frist gehört zum Wechsel. Abgefangene Tipps verlängern sie nicht.
     Ist der auslösende Tipp bekannt, schützt nur seine unmittelbare Umgebung.
     Eine laufende Kachelbewegung im Dokument sperrt keine Eingaben. Klicks ohne Zeiger und
     aufeinanderfolgende Lernschritte behalten ihre direkte Bedienung. */
  const TIPP_SCHUTZ_MS = 600;
  const TIPP_FOLGE_MS = 1000;
  const MEHRFACHTIPP_ABSTAND = 32;
  const menueAuswahl = ".main-tabbar, .at-nav";
  let tippSchutz = null;
  let letzterTipp = null;
  let tippAbgefangen = null;
  let aktiverDokumentWechsel = null;

  function starteTippSchutz(quelle = null) {
    tippSchutz = { bis: performance.now() + TIPP_SCHUTZ_MS, quelle };
  }

  function brauchteTippSchutz(event, jetzt) {
    if (tippSchutz && jetzt < tippSchutz.bis) {
      const quelle = tippSchutz.quelle;
      // Nach dem Dokumentwechsel aus Tildas Geschichte startet der
      // Ankunftsschutz ohne Tippkoordinaten. Ein neuer Zeigerdruck auf
      // „Beenden“ ist bereits eine eigene, ausdrückliche Rückkehrhandlung.
      if (!quelle && !bewegungLaeuft() && event.target instanceof Element &&
          event.target.closest("button[data-geschichte-beenden]")) return false;
      return !quelle ||
        Math.hypot(event.clientX - quelle.x, event.clientY - quelle.y) <= MEHRFACHTIPP_ABSTAND;
    }
    return !!aktiverDokumentWechsel &&
      !(event.target instanceof Element && event.target.closest(menueAuswahl));
  }

  function bewegungLaeuft() {
    return !!aktiverDokumentWechsel || lokal.some(animation => animation.playState === "running");
  }

  function bewegungUeberspringen() {
    beobachtungBeenden();
    rueckkehrBeenden();
    dokumentZiel = null;
    stoppeOeffnung();
    try { aktiverDokumentWechsel?.skipTransition(); } catch { /* nichts */ }
  }

  function dokumentWechselMerken(wechsel) {
    aktiverDokumentWechsel = wechsel;
    const ende = () => { if (aktiverDokumentWechsel === wechsel) aktiverDokumentWechsel = null; };
    wechsel.finished.then(ende, ende);
  }

  window.addEventListener("pointerdown", event => {
    if (!event.isTrusted || !event.isPrimary || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const jetzt = performance.now();
    const abfangen = brauchteTippSchutz(event, jetzt);
    tippAbgefangen = abfangen ? { zeit: jetzt, id: event.pointerId } : null;
    if (abfangen) event.stopImmediatePropagation();
  }, true);

  window.addEventListener("pointercancel", event => {
    if (tippAbgefangen?.id === event.pointerId) tippAbgefangen = null;
  }, true);

  window.addEventListener("mousedown", event => {
    if (!tippAbgefangen || !event.isTrusted || event.button !== 0) return;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);

  window.addEventListener("click", event => {
    if (!event.isTrusted || event.detail === 0 || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const jetzt = performance.now();
    const tipp = { zeit: jetzt, x: event.clientX, y: event.clientY, lernschritt: lernschritt() };
    const abgefangen = tippAbgefangen;
    tippAbgefangen = null;
    if (abgefangen && jetzt - abgefangen.zeit < 2000 &&
        (event.pointerId === undefined || event.pointerId === abgefangen.id)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (bewegungLaeuft()) {
        bewegungUeberspringen();
        // Das Überspringen kann erst nach Ablauf der Ankunftsfrist erfolgen.
        if (!tippSchutz || jetzt >= tippSchutz.bis) starteTippSchutz(tipp);
      }
      return;
    }
    tippSchutz = null;
    letzterTipp = tipp;
  }, true);

  window.addEventListener("keydown", event => {
    letzterTipp = null;
    if (event.key === "Enter" || event.key === " ") tippSchutz = null;
  }, true);

  const hauptbereich = document.querySelector("main");
  if (hauptbereich) {
    new MutationObserver(() => {
      const tipp = letzterTipp;
      letzterTipp = null;
      if (!tipp || performance.now() - tipp.zeit > TIPP_FOLGE_MS) return;
      if (tipp.lernschritt && lernschritt()) {
        tippSchutz = null;
        return;
      }
      starteTippSchutz(tipp);
    }).observe(hauptbereich, { childList: true });
  }

  // Einen frisch aufgerufenen Einstieg sofort bedienen lassen. Nur bei einem
  // Wechsel aus einem eigenen Dokument kann ein vorheriger Tipp nachlaufen.
  const navigation = performance.getEntriesByType("navigation")[0];
  if (document.referrer && navigation?.type !== "reload") {
    const herkunft = new URL(document.referrer);
    if (herkunft.origin === location.origin && herkunft.pathname !== location.pathname) starteTippSchutz();
  }
  window.addEventListener("pageshow", event => { if (event.persisted) starteTippSchutz(); });

  /* Auswahlbestätigung + Escape-Abbruch */
  document.addEventListener("pointerdown", event => {
    if (event.button !== 0 || event.target.closest("dialog, [role=dialog]")) return;
    if (lernschritt()) return;
    const element = event.target.closest(angebote);
    if (!element || element.matches(":disabled, [aria-disabled=true]")) return;
    if (event.target.closest(".card-read-button")) return;
    const quelle = element.closest(".themenkachel .topic-card") || element;
    druckSetzen(quelle);
  }, true);

  document.addEventListener("pointerup", druckEntfernen, true);
  document.addEventListener("pointercancel", druckEntfernen, true);

  document.addEventListener("keydown", event => {
    ankunftEntfernen();
    if (event.key === "Escape" && lokal.length > 0) {
      stoppeOeffnung();
      return;
    }
    if (event.key !== "Enter" && event.key !== " ") return;
    if (event.target.closest("dialog, [role=dialog]") || lernschritt()) return;
    const element = event.target.closest(angebote);
    if (!element || element.matches(":disabled, [aria-disabled=true]")) return;
    if (event.target.closest(".card-read-button")) return;
    const quelle = element.closest(".themenkachel .topic-card") || element;
    druckSetzen(quelle);
  }, true);

  document.addEventListener("keyup", druckEntfernen, true);
  document.addEventListener("blur", event => {
    if (event.target === gedrueckteKachel) druckEntfernen();
    if (event.target === ankunftsKachel) ankunftEntfernen();
  }, true);

  document.addEventListener("click", event => {
    ankunftEntfernen();
    if (!event.isTrusted || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    beobachtungBeenden();
    rueckkehrBeenden();
    dokumentZiel = null;
    stoppeOeffnung();

    if (event.target.closest("dialog, [role=dialog]")) return;
    if (event.target.closest(".card-read-button")) return;

    const rueckTrigger = event.target.closest(rueckkehrAusloeser);
    if (rueckTrigger && !event.target.closest(angebote)) {
      const link = rueckTrigger.closest("a[href]");
      const zielUrl = link ? (() => { try { return new URL(link.href); } catch { return null; } })() : null;
      const zielRoute = zielUrl && gleicheSeite(zielUrl) ? routenSchluessel(zielUrl) : null;
      if (!zielRoute || rueckkehrSpeicher.has(zielRoute)) {
        starteRueckkehrBeobachtung(zielRoute);
      }
      return;
    }

    if (lernschritt()) return;
    const element = event.target.closest(angebote);
    if (!element || element.matches(":disabled, [aria-pressed], [aria-disabled=true], [aria-current=page], [aria-haspopup]")) return;

    const link = element.closest("a[href]");
    const ziel = link && navigationsziel(link);
    if (link && !ziel) return;

    const quelle = element.closest(".themenkachel") || element;
    const ausgang = speichereAusgang(quelle, element);

    const dauer = uebergangsDauer();
    if (ziel && !gleicheSeite(ziel)) {
      if (dauer > 0) dokumentZiel = { element, href: ziel.href };
      return;
    }

    if (dauer <= 0 || !Element.prototype.animate) return;
    const main = document.querySelector("main");
    if (!main) return;
    const vorher = main.firstElementChild;
    const istThemenkachel = element.matches(".themenkachel-haupt");
    const stil = getComputedStyle(element);
    const bild = kachelZeichen(element);
    const titelEl = kachelTitel(element);
    const kachel = {
      rect: element.getBoundingClientRect(),
      farbe: kachelFlaechenfarbe(element),
      rand: istThemenkachel ? stil.borderBlockStartColor : stil.borderColor,
      radius: stil.borderRadius,
      imgSrc: bild ? bild.getAttribute("src") : "",
      titel: ermittleTitelText(quelle),
      orientierung: ermittleOrientierungsText(quelle),
      von: location.hash,
      iconRect: bild ? bild.getBoundingClientRect() : null,
      titleRect: titelEl ? titelEl.getBoundingClientRect() : null,
      titleFontSize: titelEl ? (parseFloat(getComputedStyle(titelEl).fontSize) || 22) : 22
    };
    const altKlon = erstelleAltKlon(main, element);

    root.dataset.kachelWechsel = "anstehend";
    anstehend = new MutationObserver(() => {
      if (main.firstElementChild === vorher || main.querySelector(":scope > .card > p[role=status]")) return;
      beobachtungBeenden();
      if (!bewegt() || lernschritt()) {
        altKlon?.remove();
        return;
      }
      const kopf = sichtbarerKopf();
      if (kopf) {
        if (ausgang && bildDateiGleich(kachel.imgSrc, kopfZeichen(kopf)?.querySelector("img")?.src)) {
          ausgang.zielTitel = ermittleTitelText(kopf);
        }
        zielOeffnen(kachel, kopf, altKlon);
      } else altKlon?.remove();
    });
    anstehend.observe(main, { childList: true });
    const beobachten = anstehend;
    setTimeout(() => {
      if (anstehend === beobachten) {
        beobachtungBeenden();
        altKlon?.remove();
      }
    }, 600);
  }, true);

  /* Browser-Zurück & Browser-Vorwärts */
  window.addEventListener("popstate", () => {
    stoppeOeffnung();
    druckEntfernen();
    const zielRoute = routenSchluessel();
    if (rueckkehrSpeicher.has(zielRoute) && !root.dataset.kachelWechsel) {
      starteRueckkehrBeobachtung(zielRoute);
    }
  });

  window.addEventListener("hashchange", () => {
    stoppeOeffnung();
    druckEntfernen();
  });

  window.addEventListener("pagehide", () => {
    stoppeOeffnung();
    druckEntfernen();
    beobachtungBeenden();
    rueckkehrBeenden();
  });

  ruhe.addEventListener?.("change", () => { uebergangsDauer(); if (!bewegt()) stoppeOeffnung(); });
  new MutationObserver(() => { uebergangsDauer(); if (!bewegt()) stoppeOeffnung(); })
    .observe(root, { attributes: true, attributeFilter: ["class", "data-motion"] });

  uebergangsDauer();

  // V154i: Bei den erprobten dokumentübergreifenden Einstiegen bleibt
  // die Orientierung statisch. Native Snapshot-Bewegungen waren nicht
  // zuverlässig unterbrechbar und zeigten doppelte Zeichen/Texte.
  // Andere Übergänge, insbesondere innerhalb der Lern-App, bleiben bestehen.
  function dokumentDirektAnkommen(url) {
    const p = url.pathname, h = url.hash;
    return (p.endsWith("/workshop.html") && !h) ||
      (p.endsWith("/gruppenworkshop.html") && !h) ||
      (p.endsWith("/praxis/index.html") && !h) ||
      (p.endsWith("/material/index.html") && ["", "#material-workshops", "#arbeitsmaterial"].includes(h)) ||
      (p.endsWith("/testfassung.html") && h === "#digital-begleiter");
  }

  function markiere(wechsel, element) {
    element.style.viewTransitionName = "kachel-ziel";
    const entfernen = () => element.style.removeProperty("view-transition-name");
    wechsel.finished.then(entfernen, entfernen);
  }

  window.addEventListener("pageswap", event => {
    const wechsel = event.viewTransition;
    if (!wechsel) return;
    wechsel.ready.catch(() => {});
    const ziel = dokumentZiel;
    dokumentZiel = null;
    const dauer = uebergangsDauer();
    if (dauer <= 0 || !ziel?.element.isConnected || event.activation?.entry?.url !== ziel.href || dokumentDirektAnkommen(new URL(ziel.href))) {
      wechsel.skipTransition();
      return;
    }
    markiere(wechsel, ziel.element);
  });

  window.addEventListener("pagereveal", event => {
    const wechsel = event.viewTransition;
    if (!wechsel) return;
    wechsel.ready.catch(() => {});
    const dauer = uebergangsDauer();
    const kopf = sichtbarerKopf();
    if (dauer <= 0 || lernschritt() || !kopf || dokumentDirektAnkommen(new URL(location.href))) {
      wechsel.skipTransition();
      return;
    }
    markiere(wechsel, kopf);
    dokumentWechselMerken(wechsel);
  });
})();
