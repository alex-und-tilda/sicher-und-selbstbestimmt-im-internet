(function () {
  "use strict";

  if (typeof document === "undefined") return;

  function ermittleBasis() {
    const skript = document.currentScript || document.querySelector("script[data-at-root]");
    if (skript && skript.getAttribute("data-at-root") !== null) {
      return skript.getAttribute("data-at-root");
    }
    const p = window.location.pathname;
    if (p.includes("/lernhandy/") || p.includes("/lernkreis/") || p.includes("/praxis/") || p.includes("/material/")) return "../";
    return "";
  }

  function istImLernweg() {
    const p = window.location.pathname;
    return p.includes("/lernhandy/kurzweg.html") || p.includes("/lernhandy/postfach.html") || p.includes("/lernkreis/");
  }

  function istAktiv(ziel) {
    const p = window.location.pathname;
    const h = window.location.hash || "";
    /* Diese Leiste steht nur auf eigenständigen Seiten. Die Startseite #start hat das Menü der App. */
    if (ziel === "start") return false;
    if (ziel === "themen") return p.endsWith("/index.html") && (h === "#themen" || h.startsWith("#thema-"));
    if (ziel === "lernweg") {
      return (p.endsWith("/index.html") && h === "#lernweg") || p.includes("/mein-lernweg.html");
    }
    if (ziel === "hilfe") {
      return p.endsWith("/index.html") && h === "#hilfe";
    }
    if (ziel === "einstellungen") return p.endsWith("/index.html") && h === "#einstellungen";
    return false;
  }

  function umgebungsName() {
    if (!window.SoLerneIch) return "";
    const s = window.SoLerneIch.getState();
    const env = window.SoLerneIch.VOREINSTELLUNGEN && window.SoLerneIch.VOREINSTELLUNGEN[s.voreinstellung];
    return env ? (env.knopf || env.titel) : "Ich stelle selbst ein.";
  }

  /* D6/K5 (v72): Eine nicht selbst gewählte Lernumgebung heißt im Namen
     des Knopfs „Voreinstellung: …“. Liest nur den Tab-Zustand. */
  function umgebungIstVoreinstellung(s) {
    const env = window.SoLerneIch && window.SoLerneIch.VOREINSTELLUNGEN && window.SoLerneIch.VOREINSTELLUNGEN[s.voreinstellung];
    return Boolean(env) && !(s.nutzerFelder && s.nutzerFelder.voreinstellung === true);
  }

  const SPRACH_BADGE = { leicht: "Leichte Sprache", einfach: "Einfache Sprache", alltag: "Alltagssprache" };

  const KONTEXT_BEREICH = {
    "1": "Lernen und ausprobieren",
    "2": "Gemeinsam lernen",
    "3": "Hilfe bekommen",
    "4": "Lernen begleiten"
  };

  function standortAktualisieren(kopf) {
    if (!kopf) return;
    const zeile = kopf.querySelector(".standort-kopf");
    const pfadEl = zeile && zeile.querySelector(".standort-pfad");
    if (!zeile || !pfadEl) return;
    const s = window.SoLerneIch ? window.SoLerneIch.getState() : { sprache: "leicht" };
    const stufe = s.sprache || "leicht";
    const h1Text = (kopf.querySelector("h1")?.textContent || "").trim();
    let eltern = "";
    const rueckOrt = window.AtRueckweg && typeof window.AtRueckweg.aktuell === "function"
      ? window.AtRueckweg.aktuell()
      : null;
    if (rueckOrt && rueckOrt.von !== "start" && rueckOrt.text) {
      eltern = rueckOrt.text.replace(/^Zurück\s+(?:zu\s+den\s+|zu\s+|zur\s+|zum\s+|zu:\s*)/i, "").trim();
    }
    if (!eltern) {
      const ctx = document.documentElement.getAttribute("data-mineral-context");
      if (ctx && KONTEXT_BEREICH[ctx]) eltern = KONTEXT_BEREICH[ctx];
    }
    if (eltern === h1Text) eltern = "";
    if (stufe === "einfach") {
      pfadEl.textContent = eltern ? eltern + " ›" : "";
      pfadEl.hidden = !eltern;
    } else if (stufe === "alltag") {
      pfadEl.textContent = eltern ? "Startseite › " + eltern + " ›" : "Startseite ›";
      pfadEl.hidden = false;
    } else {
      pfadEl.textContent = "";
      pfadEl.hidden = true;
    }
  }

  function statusAktualisieren(werkzeuge) {
    const s = window.SoLerneIch ? window.SoLerneIch.getState() : { sprache: "leicht" };
    const sliBtn = werkzeuge.querySelector("#at-nav-sli-btn");
    const badge = werkzeuge.querySelector(".at-nav-lang-badge");
    const sprache = SPRACH_BADGE[s.sprache] || SPRACH_BADGE.leicht;
    const name = umgebungsName();
    const namensTeil = name ? ", " + (umgebungIstVoreinstellung(s) ? "Voreinstellung: " : "") + name : "";
    if (sliBtn) {
      sliBtn.setAttribute("aria-label", `So lerne ich${namensTeil}`);
    }
    if (badge) {
      badge.textContent = sprache;
    }
  }

  function aktivLinkAktualisieren(nav) {
    if (!nav) return;
    nav.querySelectorAll(".at-nav-link[data-nav-id]").forEach((link) => {
      if (istAktiv(link.dataset.navId)) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function einhaengen() {
    if (document.querySelector(".at-nav")) return;
    const imLernweg = istImLernweg();
    if (imLernweg) {
      document.documentElement.classList.add("at-im-lernweg");
      // Im aktiven Lernweg übernimmt die einzige Lernleiste oben die Steuerung (F3 §3 / P1).
      return;
    }

    const basis = ermittleBasis();
    const nav = document.createElement("nav");
    nav.className = "at-nav";
    nav.setAttribute("aria-label", "Hauptnavigation");

    /* Dieselben Piktogramme wie in der App-Leiste (index.html, main-tabbar). */
    const ICON_DATEI = { start: "home", themen: "themen", lernweg: "lernweg", hilfe: "help", einstellungen: "einstellungen" };
    const ICONS = {};
    Object.keys(ICON_DATEI).forEach((id) => {
      ICONS[id] = '<img class="at-nav-ico" src="' + basis + 'assets/pictograms/' + ICON_DATEI[id] + '.svg" alt="" width="28" height="28" aria-hidden="true">';
    });

    // Festes 5-Punkte-Menü nach E74 (Start · Themen · Mein Lernweg · Hilfe · Einstellungen)
    // Alle Ziele führen einheitlich auf dieselben Plattform-Bereiche wie .main-tabbar.
    const punkte = [
      { id: "start", label: "Start", href: basis + "index.html#start" },
      { id: "themen", label: "Themen", href: basis + "index.html#themen" },
      { id: "lernweg", label: "Mein Lern&shy;weg", name: "Mein Lernweg", href: basis + "index.html#lernweg" },
      { id: "hilfe", label: "Hilfe", href: basis + "index.html#hilfe" },
      { id: "einstellungen", label: "Einstel&shy;lungen", name: "Einstellungen", href: basis + "index.html#einstellungen" }
    ];

    nav.innerHTML = `
      <div class="at-nav-inner">
        <div class="at-nav-brand">
          <img class="at-nav-avatar" src="${basis}assets/figures/alex-tilda-themen.webp" alt="">
          <span class="at-nav-name" aria-hidden="true">Alex und Tilda</span>
        </div>
        <div class="at-nav-links">
          ${punkte.map((p) => {
            const aktiv = istAktiv(p.id) ? ' aria-current="page"' : "";
            const name = p.name ? ` aria-label="${p.name}"` : "";
            return `<a class="at-nav-link" data-nav-id="${p.id}" href="${p.href}"${aktiv}${name}><span class="at-bedien-kreis" aria-hidden="true">${ICONS[p.id]}</span><span>${p.label}</span></a>`;
          }).join("")}
        </div>
        <div class="at-nav-actions at-werkzeuge at-werkzeuge--mineral">
          <div class="reading-toolbar">
            <button type="button" class="at-nav-ctrl at-werkzeug" id="at-nav-read-btn" aria-pressed="false" aria-label="Vorlesen"><span class="at-bedien-kreis" aria-hidden="true"><img src="${basis}assets/pictograms/vorlesen.svg" alt="" width="22" height="22"><span class="rb-eq"><i></i><i></i><i></i><i></i></span></span><span class="at-nav-read-caption"><span class="at-nav-ctrl-text">Vorlesen</span><span class="rb-state" aria-hidden="true">Wird vorgelesen</span></span></button>
            <p id="at-nav-read-status" class="reading-status" aria-live="polite"></p>
          </div>
          <button type="button" class="at-nav-ctrl at-werkzeug" id="at-nav-lang-btn" data-sli-sprache="true" aria-haspopup="dialog"><span class="at-bedien-kreis" aria-hidden="true"><img src="${basis}assets/pictograms/lesen.svg" alt="" width="22" height="22"></span><span class="at-nav-ctrl-text">Sprache<small class="at-nav-lang-badge"></small></span></button>
          <button type="button" class="at-nav-ctrl at-werkzeug at-werkzeug--sli" id="at-nav-sli-btn" aria-haspopup="dialog"><span class="at-bedien-kreis" aria-hidden="true"><img src="${basis}assets/pictograms/einstellungen.svg" alt="" width="22" height="22"></span><span class="at-nav-ctrl-text">So lerne ich</span></button>
        </div>
      </div>
    `;

    const ziel = document.getElementById("at-plattform-nav");
    if (ziel) {
      ziel.appendChild(nav);
    } else {
      const skip = document.querySelector(".skip-link");
      if (skip && skip.parentNode === document.body) {
        skip.insertAdjacentElement("afterend", nav);
      } else {
        document.body.insertAdjacentElement("afterbegin", nav);
      }
    }

    const werkzeuge = nav.querySelector(".at-nav-actions");
    const kopf = document.querySelector(".ws-kopf, .info-seite > .seitenkopf--statisch, [data-kopf-werkzeuge]");
    if (kopf) {
      const titel = kopf.querySelector(":scope > .seitenkopf-zeile");
      const rueckweg = kopf.querySelector(":scope > .seiten-rueckwege");
      if (titel && rueckweg) titel.after(rueckweg);
      const symbol = kopf.dataset.kopfSymbol || (kopf.classList.contains("ws-kopf") ? "people" : "lesen");
      const titelzeile = titel || kopf.querySelector(":scope > .header-text");
      if (titelzeile && !titelzeile.querySelector(".seitenkopf-symbol")) {
        const zeichen = document.createElement("span");
        zeichen.className = "seitenkopf-symbol";
        zeichen.setAttribute("aria-hidden", "true");
        const bild = document.createElement("img");
        bild.src = basis + "assets/pictograms/" + symbol + ".svg";
        bild.alt = "";
        zeichen.append(bild);
        titelzeile.prepend(zeichen);
      }
      const h1 = kopf.querySelector("h1");
      if (h1 && !kopf.querySelector(".standort-kopf")) {
        const standort = document.createElement("p");
        standort.className = "standort-kopf";
        standort.innerHTML = '<span class="standort-etikett">Du bist hier:</span> <span class="standort-pfad" hidden></span>';
        h1.before(standort);
      }
      standortAktualisieren(kopf);
      kopf.append(werkzeuge);
    }
    const gruppenInhalt = document.body.hasAttribute("data-gruppenworkshop") && document.querySelector("main");
    if (gruppenInhalt) {
      const verschiebeWerkzeuge = () => {
        const ziel = gruppenInhalt.querySelector(":scope > [data-gruppen-kopf]") || nav.firstElementChild;
        if (werkzeuge.parentElement !== ziel) ziel.append(werkzeuge);
      };
      new MutationObserver(verschiebeWerkzeuge).observe(gruppenInhalt, { childList: true });
      verschiebeWerkzeuge();
    }
    const readBtn = werkzeuge.querySelector("#at-nav-read-btn");
    const readStatus = werkzeuge.querySelector("#at-nav-read-status");
    statusAktualisieren(werkzeuge);
    if (readBtn) {
      let liest = false;

      const setReadStatus = (text, hinweis = false) => {
        if (!readStatus) return;
        readStatus.textContent = text || "";
        readStatus.classList.toggle("reading-status--hinweis", Boolean(hinweis && text));
      };

      const syncRead = (on) => {
        liest = on;
        readBtn.classList.toggle("is-active", on);
        readBtn.setAttribute("aria-pressed", String(on));
        readBtn.setAttribute("aria-label", on ? "Vorlesen stoppen" : "Vorlesen");
        const ico = readBtn.querySelector("img");
        if (ico) ico.src = basis + "assets/pictograms/" + (on ? "stop" : "vorlesen") + ".svg";
        const label = readBtn.querySelector(".at-nav-ctrl-text");
        if (label) label.textContent = on ? "Vorlesen stoppen" : "Vorlesen";
      };
      syncRead(false);

      const stoppeNavVorlesen = () => {
        if (window.SoLerneIch && typeof window.SoLerneIch.stoppVorlesen === "function") {
          window.SoLerneIch.stoppVorlesen();
        } else if (window.speechSynthesis) {
          window.speechSynthesis.cancel();
        }
        syncRead(false);
      };

      readBtn.addEventListener("click", () => {
        if (liest) {
          stoppeNavVorlesen();
          setReadStatus("Vorlesen gestoppt.");
          return;
        }
        const haupt = document.querySelector("main, #main-content, #hauptinhalt") || document.body;
        const inhalt = haupt.contains(werkzeuge)
          ? [...haupt.children].map(element => element.contains(werkzeuge)
              ? [...element.children].filter(teil => teil !== werkzeuge).map(teil => teil.innerText).join(" ")
              : element.innerText).join(" ")
          : haupt.innerText;
        const text = (inhalt || "").replace(/\s+/g, " ").trim();
        if (window.SoLerneIch && typeof window.SoLerneIch.vorlesen === "function") {
          setReadStatus("");
          const gestartet = window.SoLerneIch.vorlesen(text, {
            force: true,
            onStart: () => {
              syncRead(true);
              setReadStatus("Wird vorgelesen.");
            },
            onEnd: (grund) => {
              syncRead(false);
              if (grund === "fehler") {
                setReadStatus("Vorlesen ist gerade nicht möglich. Tippe noch einmal auf Vorlesen.", true);
              } else {
                setReadStatus(grund === "stopp" ? "Vorlesen gestoppt." : "Vorlesen beendet.");
              }
            },
            onUnavailable: (hinweis) => {
              syncRead(false);
              setReadStatus(hinweis || "Vorlesen ist auf diesem Gerät nicht verfügbar.", true);
            }
          });
          if (!gestartet) syncRead(false);
        } else {
          syncRead(false);
          setReadStatus("Vorlesen ist in diesem Browser nicht verfügbar.", true);
        }
      });

      window.addEventListener("pagehide", stoppeNavVorlesen);
      window.addEventListener("hashchange", stoppeNavVorlesen);
    }

    if (window.SoLerneIch && typeof window.SoLerneIch.onChange === "function") {
      window.SoLerneIch.onChange(() => {
        statusAktualisieren(werkzeuge);
        standortAktualisieren(kopf);
      });
    }

    window.addEventListener("hashchange", () => aktivLinkAktualisieren(nav));

    werkzeuge.querySelectorAll("#at-nav-lang-btn, #at-nav-sli-btn").forEach(knopf => {
      knopf.addEventListener("click", () => window.SoLerneIch?.oeffnen(knopf));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", einhaengen);
  } else {
    einhaengen();
  }
})();
