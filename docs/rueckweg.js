/* Gemeinsame Rückwege (REST-3, 29.11.2026)
   Eigenständige Seiten wie Workshops, Material oder App-Anleitungen sind aus mehreren Bereichen erreichbar.
   Beim Antippen eines Links dorthin wandert der Ausgangsbereich als ?von=… mit. Gültig sind nur die festen
   Werte unten, alles andere fällt auf den Standard der Seite zurück. Ziel ist immer die eigene App.
   Nichts wird gespeichert. Seiten mit Profilübergabe (Lernprofil, Alltagsfall, gemeinsame Übungen)
   bekommen keinen Zusatz, denn der Profilkern lässt dort keinen zu. */
(function () {
  "use strict";
  if (typeof window === "undefined" || typeof document === "undefined") return;

  /* Wert: [Text des Rückwegs, Bereichsfamilie] */
  const ORTE = {
    start: ["Zur Startseite", ""],
    themen: ["Zurück zu den Themen", "1"],
    "selbstlern-app": ["Zurück zur Selbstlern-App", "1"],
    "postfach-angebote": ["Zurück zum Postfach", "1"],
    "lern-treffs-vorbereiten": ["Zurück zu Vorbereiten und durchführen", "2"],
    lernweg: ["Zurück zu Mein Lernweg", ""],
    hilfe: ["Zurück zur Hilfe", ""],
    einstellungen: ["Zurück zu den Einstellungen", ""],
    gemeinsam: ["Zurück zu den Lern-Treffs", "2"],
    gruppenworkshops: ["Zurück zu Alltagskompetenzen", "2"],
    "gemeinsam-ueben": ["Zurück zu Gemeinsam üben", "2"],
    handyhilfe: ["Zurück zu Hilfe rund ums Handy", "3"],
    "hilfe-bekommen": ["Zurück zu Hilfe bekommen", "3"],
    "anderen-helfen": ["Zurück zu Ich möchte anderen am Handy helfen", "3"],
    "digital-begleiter": ["Zurück zu Digital-Begleiter*innen", "3"],
    "digital-begleiter:was-ist": ["Zurück zu Was ist eine Digital-Begleiter*in?", "3"],
    unterstuetzersystem: ["Zurück zu Unser Unterstützer*innen-System", "3"],
    digitalpraxis: ["Zurück zu Bei einer Alltagssituation helfen", "3"],
    digitalrolle: ["Zurück zu Meine Rolle und meine Grenzen", "3"],
    begleiten: ["Zurück zu Lernen begleiten", "4"],
    "begleit-kompetenzen": ["Zurück zu Begleiten nach Alltagskompetenz", "4"],
    anleitungen: ["Zurück zu Anleitungen für Workshops und Apps", "4"],
    materialien: ["Zurück zu Materialien und Unterlagen", "4"],
    uebersicht: ["Zurück zu Was gibt es hier alles?", "1"],
    alltagssituationen: ["Zurück zu Praktisch üben", "1"],
    nachschlagen: ["Zurück zu Nachschlagen", "1"],
    "nachschlagen:merkkarten": ["Zurück zu den Merk-Karten", "1"],
    "nachschlagen:plaene": ["Zurück zu den Plänen", "1"],
    "lernweg:geuebt": ["Zurück zu: Das habe ich geübt", ""],
    "lernweg:nachweise": ["Zurück zu Erfolgs-Heft und Urkunden", ""],
    "lernweg:speicherung": ["Zurück zu Speicherung und Datenschutz", ""]
  };
  /* Frühere Werte aus Lesezeichen */
  const ALIAS = { begleitung: "digitalpraxis", "lernen-begleiten": "begleit-kompetenzen" };
  const THEMEN = "datenschutz|whatsapp|facebook|instagram|youtube|snapchat|tiktok|hilfe|ki|fakes|betrug|einkaufen";
  const KOMPETENZEN = "kontakt|teilen|information|daten|schutz|einkaufen|ki|handy";
  const SAMSTAG_WEGE = Object.freeze({ 1: "ek1", 2: "ge1", 3: "ig2", 4: "tt3" });
  function samstagPraxis(folge) {
    if (!/^[1-4]$/.test(String(folge))) return null;
    return {
      folge: Number(folge),
      weg: SAMSTAG_WEGE[folge],
      uebungsHash: "#handy:geschichte-" + folge,
      geschichtsPfad: "lernkreis/index.html?ex=tildas_samstag&folge=" + folge
    };
  }
  const MUSTER = [
    [new RegExp("^thema-(?:" + THEMEN + ")$"), "Zurück zum Thema", "1"],
    [new RegExp("^anderen-helfen:situationen(?::(?:" + THEMEN + "))?$"), "Zurück zu Situationen im Alltag", "3"],
    [new RegExp("^situationen(?::(?:" + THEMEN + "))?$"), "Zurück zu Situationen im Alltag", "4"],
    [new RegExp("^digitalpraxis:(?:" + KOMPETENZEN + ")$"), "Zurück zur Alltagssituation", "3"],
    [new RegExp("^kompetenz:(?:" + KOMPETENZEN + "):begleiten$"), "Zurück zur Alltagskompetenz", "4"],
    [new RegExp("^kompetenz:(?:" + KOMPETENZEN + "):gemeinsam$"), "Zurück zur Alltagskompetenz", "2"],
    [new RegExp("^kompetenz:(?:" + KOMPETENZEN + ")$"), "Zurück zur Alltagskompetenz", "1"],
    [/^geschichte:[1-4]$/, "Zurück zu Tildas Geschichte", "1"],
    [/^workshop-weiter:(?:facebook|instagram|snapchat|tiktok|cybermobbing)$/, "Zurück zu: Nach dem Workshop", "2"]
  ];

  function ort(wert) {
    const roh = String(wert || "");
    const von = Object.hasOwn(ALIAS, roh) ? ALIAS[roh] : roh;
    if (Object.hasOwn(ORTE, von)) return { von, text: ORTE[von][0], bereich: ORTE[von][1], hash: "#" + von };
    const treffer = MUSTER.find(([muster]) => muster.test(von));
    return treffer ? { von, text: treffer[1], bereich: treffer[2], hash: "#" + von } : null;
  }

  const skript = document.currentScript;
  const basis = (skript && skript.getAttribute("data-at-root")) || "";
  const istApp = Boolean(skript && skript.hasAttribute("data-at-app"));
  const standard = (skript && skript.getAttribute("data-standard")) || "start";

  function ausAdresse(adresse) {
    try { return ort(new URL(adresse, window.location.href).searchParams.get("von")); } catch (e) { return null; }
  }
  function aktuell() {
    if (istApp) {
      /* Unterseiten wie ein Gruppenablauf (:plan:2) führen zur Kompetenz zurück. */
      const hash = (window.location.hash || "").slice(1).replace(/:plan:[0-5]$/, "").replace(/^hilfe:meinung$/, "hilfe");
      return ort(hash);
    }
    return ausAdresse(window.location.href) || ort(standard) || ort("start");
  }
  function ziel(o) { return basis + "index.html" + (o || aktuell()).hash; }

  const ZIELSEITE = /\/(?:(?:workshop|gruppenworkshop|druckvorlage|testfassung|sprachstufen)\.html|(?:praxis|material)\/(?:[a-z-]+\.html)?)$/;
  const KREISSEITE = /\/lernkreis\/index\.html$/;
  if (istApp) window.PK?.tabSchreiben?.({ rueckwegKreis: undefined });
  function ergaenzen(link, art, event) {
    let url;
    try { url = new URL(link.href, window.location.href); } catch (e) { return; }
    if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
    if (KREISSEITE.test(url.pathname)) {
      if (art === "click" && !event.button && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
        const o = aktuell();
        window.PK?.tabSchreiben?.({ rueckwegKreis: o ? { von: o.von, ziel: url.pathname + url.search } : undefined });
      }
      return;
    }
    if (!ZIELSEITE.test(url.pathname) || url.searchParams.has("von")) return;
    const o = aktuell();
    if (!o) return;
    url.searchParams.set("von", o.von);
    link.href = url.href;
  }
  ["click", "auxclick"].forEach((art) => document.addEventListener(art, (event) => {
    const link = event.target && event.target.closest ? event.target.closest("a[href]") : null;
    if (link && !link.hasAttribute("download")) ergaenzen(link, art, event);
  }, true));

  function kreisHerkunft() {
    const k = window.PK?.tabLesen?.()?.rueckwegKreis;
    if (k && k.ziel === window.location.pathname + window.location.search) {
      const gemerkt = ort(k.von);
      if (gemerkt) return gemerkt;
    }
    try {
      const von = window.navigation?.activation?.from?.url;
      if (von) {
        const u = new URL(von, window.location.href);
        if (u.origin === window.location.origin) return ort(u.hash.slice(1));
      }
    } catch (e) {}
    return null;
  }

  /* Feste Rückweg-Links im HTML: <a data-rueckweg href="Standardziel">Standardtext</a> */
  function anwenden() {
    const o = aktuell();
    if (!o || istApp) return;
    document.querySelectorAll("a[data-rueckweg]").forEach((a) => {
      a.href = ziel(o);
      const text = a.querySelector("[data-rueckweg-text]");
      if (text) text.textContent = o.text;
    });
    if (o.bereich && document.documentElement.hasAttribute("data-mineral-context")) {
      document.documentElement.setAttribute("data-mineral-context", o.bereich);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", anwenden);
  else anwenden();

  window.AtRueckweg = { ort, aktuell, ziel, ausAdresse, kreisHerkunft, samstagPraxis };
})();
