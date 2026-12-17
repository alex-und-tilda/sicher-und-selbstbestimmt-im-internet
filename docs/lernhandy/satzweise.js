/* Lernweg „Ein Satz pro Seite“ für die App (Arbeitsfassung 06.12.2026, Einbau auf Auftrag der Projektleitung).
   Zeigt einen Lernweg im Format „lernhandy-1“ (docs/lernhandy/kurzweg-lernweg.js) mit einem Gedanken pro Seite:
   jeder Satz eine Seite, das Handy erzählt mit, Entscheidung im Handy, Folge, „Warum?“, nochmal versuchen.
   Dieselbe Schnittstelle wie LernHandy.lernweg (wurzel, lernweg, regeln, stufe, schritt, beiZustand, beiAbschluss, beiEnde,
   vorlesenStoppen) und dieselben Rückgabe-Funktionen (weiter, zurueck, stufe, neuAufbauen, hilfe, entfernen …).
   Alle Lerntexte kommen unverändert aus dem Lernweg. Das Handy zeichnet LernHandy.bausteine. Die Bildkarten bestehen nur aus den
   freigegebenen Piktogrammen (PROJEKTREGELN §11). Speichert nichts selbst: Lernstand und Wiedereinstieg macht die App über die Rückrufe.
   Bedientexte (B) gelten in allen drei Sprachstufen gleich (§2 A1); sie sind für die Prüfgruppe vorgemerkt (§13). Kein Netzaufruf. */
(function (g) {
  "use strict";
  const STUFEN = ["leicht", "einfach", "standard"];
  const d = (leicht, einfach, standard) => ({ leicht, einfach, standard });

  /* ---------- Bedientexte ---------- */
  const B = {
    weiter: "Weiter",
    zurueck: "Zurück",
    beenden: "Beenden",
    hilfe: "Hilfe",
    hilfeZurAufgabe: "Hilfe zur Aufgabe",
    vorlesen: "Vorlesen",
    stopp: "Stopp",
    nehme: "Das nehme ich",
    nochmal: "Nochmal versuchen",
    merke: "Das merke ich mir",
    eineSache: "Eine Sache für heute",
    freiwillig: "Freiwillig",
    ausprobieren: "Ausprobieren",
    tildaZeigt: "Tilda zeigt es",
    anderenWeg: "Den anderen Weg ansehen",
    schonPassiert: "Schon passiert?",
    zurUebersicht: "Zur Übersicht",
    kopfGut: "Das ist eine gute Entscheidung.",
    kopfAuch: "Das geht auch",
    kopfProblem: "Diese Entscheidung kann ein Problem verursachen.",
    kopfHilftNicht: "Das hilft hier noch nicht.",
    keinFalsch: "Hier gibt es kein Richtig und kein Falsch.",
    folgeKeineAntwort: "Keine Antwort gesendet",
    folgeAntwort: "Antwort gesendet",
    folgeBlockiert: "Nummer blockiert",
    nurEinBlick: "Das ist nur ein Blick. Es zählt nicht.",
    situation: "Situation nochmal ansehen",
    duUebst: "Du übst:",
    neueNachricht: "Neue Nachricht",
    tippeImHandy: "Tippe im Handy an, was du tust.",
    waehleAntwort: "Wähle eine Antwort.",
    wasTust: "Was tust du jetzt?",
    zumHandy: "Zurück zum Handy",
    deineRegel: "Deine Regel:", nochEinWeg: "Noch ein guter Weg:",
    keinKnopf: "Diesen Knopf brauchst du hier nicht.",
    seite: "Seite",
    von: "von",
    andereWege: "Andere Wege ansehen",
    blickZu: "Zurück zu meiner Entscheidung",
    weiterGeht: "So geht es weiter:",
    warum: "Warum?",
    deineAntwort: "Deine Antwort:",
    schliessen: "Schließen",
    frageGemacht: "Hast du es gemacht?",
    ja: "Ja", nochNicht: "Noch nicht", lasse: "Das lasse ich"
  };
  /* Erklärende Sätze (Leicht, Einfach, Alltag) */
  const N = {
    hilfeAllgemein: d(
      "Du kannst dir den Text vorlesen lassen. Tippe oben auf: Vorlesen.",
      "Du kannst dir den Text vorlesen lassen. Tippe dafür oben auf „Vorlesen“.",
      "Du kannst dir den Text vorlesen lassen. Tippe dafür oben auf „Vorlesen“."
    )
  };
  const LG = {
    uebungKurz: d(
      "Das ist nur eine Übung. In echt ist nichts passiert.",
      "Das ist nur eine Übung. In Wirklichkeit ist nichts passiert.",
      "Das ist nur eine Übung. In Wirklichkeit ist nichts geschehen."
    ),
    nochmalSatz: d(
      "Du kannst es noch einmal versuchen. So oft du willst.",
      "Du kannst es so oft wiederholen, bis du es verstanden hast.",
      "Du kannst es beliebig oft wiederholen, bis du die Entscheidung verstanden hast."
    )
  };

  /* ---------- Themen: Zeichen und Namen für die Bildkarte „Lage“ ---------- */
  const THEMEN = {
    namen: {
      datenschutz: ["lock", "Meine Daten schützen"], hilfe: ["help", "Probleme lösen und Hilfe finden"], ki: ["ki", "Künstliche Intelligenz nutzen"], einkaufen: ["einkaufen", "Sicher einkaufen und bezahlen"],
      whatsapp: ["message", "Nachrichten und Chats"], facebook: ["people", "Soziale Netzwerke"], instagram: ["photo", "Fotos und Beiträge teilen"], youtube: ["video", "Videos suchen und ansehen"],
      snapchat: ["message", "Private Bilder und Nachrichten"], tiktok: ["video", "Kurze Videos und Empfehlungen"], fakes: ["fake", "Informationen und Bilder prüfen"], betrug: ["betrug", "Betrug erkennen und vermeiden"]
    },
    gruppen: [
      { titel: "Wichtig für alle", ids: ["datenschutz", "hilfe", "ki", "einkaufen"] },
      { titel: "Nachrichten, Fotos und Videos", ids: ["whatsapp", "facebook", "instagram", "youtube", "snapchat", "tiktok"] },
      { titel: "Gefahren und Hilfe", ids: ["fakes", "betrug"] }
    ],
    /* Gegenstand im Handy: Zeichen und kurzer Name je Bausteinart (Bildkarte „Lage“) */
    gegenstand: {
      chat: ["message", "Nachricht"], sms: ["message", "SMS"], email: ["mail", "E-Mail"], anruf: ["anruf", "Anruf"], berechtigung: ["lock", "Frage der App"],
      schalter: ["einstellungen", "Einstellung"], video: ["video", "Video"], shop: ["einkaufen", "Shop"], profil: ["person", "Profil"],
      perspektive: ["understand", "Wer sieht es?"], webseite: ["globe", "Webseite"], kontakt: ["person", "Kontakt"], mailbox: ["mail", "E-Mail"]
    }
  };

  /* ---------- Bildkarten (nur freigegebene Piktogramme, nichts gezeichnet) ---------- */
function bildkarten(PIK) {
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const img = (k) => `<img src="${PIK}${esc(k)}.svg" alt="" aria-hidden="true" width="64" height="64">`;
  const kachel = (k, txt, o) => {
    o = o || {};
    return `<div class="lr-kachel${o.hell ? " hell" : ""}"><span class="rund">${img(k)}${o.badge ? `<span class="lr-badge ${o.art || ""}" aria-hidden="true">${o.badge}</span>` : ""}</span><span class="txt">${esc(txt)}</span></div>`;
  };
  const pfeil = '<span class="lr-pfeil" aria-hidden="true">›</span>';
  const oder = '<span class="lr-oder" aria-hidden="true">oder</span>';
  const karte = (alt, reihe, cap, klasse) =>
    `<div class="lr-bild${klasse ? " " + klasse : ""}" role="img" aria-label="${esc(alt)}"><div class="lr-reihe" aria-hidden="true">${reihe}</div>${cap ? `<p class="lr-cap" aria-hidden="true">${esc(cap)}</p>` : ""}</div>`;
  const ist = (i, n) => i === n;   /* hell, wenn dieser Teil gerade erklärt wird */

  const B = {
    /* Kenne ich / Kenne ich nicht: der Kern von „Wer darf mir schreiben?“ */
    kontakte(o) {
      o = o || {};
      return karte(
        o.hell === "fremd" ? "Die Nachricht kommt von einer Nummer, die du nicht kennst."
          : o.hell === "bekannt" ? "Die Nachricht kommt von einer Person, die du kennst."
          : "Zwei Möglichkeiten: Eine Person, die du kennst. Oder eine Nummer, die du nicht kennst.",
        kachel("friend", "Kenne ich", { badge: "✓", art: "gut", hell: o.hell === "bekannt" }) + oder +
        kachel("stranger", "Kenne ich nicht", { badge: "?", art: "frage", hell: o.hell === "fremd" }),
        o.cap === undefined ? "Du entscheidest, wer dir schreibt." : o.cap
      );
    },
    /* Drei Schritte vor jeder Antwort: Wer? Was will die Person? Was tue ich? */
    pruefen(o) {
      const i = o && o.i != null ? o.i : -1;
      return karte("Drei Schritte: Erst den Absender ansehen. Dann die Bitte ansehen. Dann entscheidest du.",
        kachel("person", "Absender", { hell: ist(i, 0) }) + pfeil + kachel("message", "Bitte", { hell: ist(i, 1) }) + pfeil + kachel("check", "Entscheiden", { hell: ist(i, 2) }),
        o && o.cap);
    },
    /* Blockieren: Nachricht, Knopf, Ruhe */
    blockieren(o) {
      const i = o && o.i != null ? o.i : -1;
      return karte("Eine fremde Nachricht kommt. Tilda tippt auf Blockieren. Danach kommen keine Nachrichten mehr von dieser Nummer.",
        kachel("message", "Nachricht", { hell: ist(i, 0) }) + pfeil + kachel("block", "Blockieren", { hell: ist(i, 1) }) + pfeil + kachel("no", "Keine mehr", { hell: ist(i, 2) }));
    },
    instagram(o) {
      const i = o && o.i != null ? o.i : -1;
      return karte("Ein fremdes Profil schreibt dir und bittet um private Fotos.",
        kachel("photo", "Fremdes Profil", { hell: ist(i, 0) }) + pfeil + kachel("message", "Bitte", { hell: ist(i, 1) }) + pfeil + kachel("photo", "Private Fotos", { badge: "?", art: "frage", hell: ist(i, 2) }),
        "Was will die Person?");
    },
    tiktok(o) {
      const i = o && o.i != null ? o.i : -1;
      return karte("In der App für kurze Videos bietet dir jemand etwas Gratis an und will dafür deine Adresse.",
        kachel("video", "Angebot", { hell: ist(i, 0) }) + pfeil + kachel("geschenk", "Gratis", { hell: ist(i, 1) }) + pfeil + kachel("location", "Deine Adresse", { badge: "?", art: "frage", hell: ist(i, 2) }),
        "Was will die Person?");
    },
    gruppe(o) {
      const i = o && o.i != null ? o.i : -1;
      return karte("Eine Gruppe schreibt viel. Du kannst sie stumm schalten und bleibst trotzdem in der Gruppe.",
        kachel("people", "Gruppe", { hell: ist(i, 0) }) + pfeil + kachel("leise", "Stumm", { hell: ist(i, 1) }),
        "Ruhe, ohne die Gruppe zu verlassen.");
    },
    /* So geht die Übung: Tippen, Folge sehen, Nochmal */
    uebung(o) {
      const i = o && o.i != null ? o.i : -1;
      return karte("So geht die Übung: Du tippst im Handy etwas an. Du siehst, was danach passiert. Du kannst es noch einmal versuchen.",
        kachel("exercise", "Tippen", { hell: ist(i, 0) }) + pfeil + kachel("understand", "Folge sehen", { hell: ist(i, 1) }) + pfeil + kachel("wiederholen", "Nochmal", { hell: ist(i, 2) }));
    },
    echt() {
      return karte("Das Handy ist nur zum Üben. Es wird keine echte Nachricht verschickt.",
        kachel("handy", "Übung", { hell: true }) + oder + kachel("message", "Echte Nachricht", { badge: "✕", art: "nein" }));
    },
    nachrichten() {
      return karte("Du siehst gleich einige Nachrichten im Handy.",
        kachel("handy", "Handy") + pfeil + kachel("message", "Nachrichten", { hell: true }));
    },
    /* Lernweg in fünf Stationen. i = Station (0 Lage, 1 Vormachen, 2 Merken, 3 Üben, 4 Handeln) */
    weg(o) {
      const i = o && o.i != null ? o.i : -1;
      return karte("Der Weg hat fünf Stationen: Lage, Vormachen, Merken, Üben, Handeln.",
        kachel("handy", "Lage", { hell: ist(i, 0) }) + pfeil + kachel("example", "Vormachen", { hell: ist(i, 1) }) + pfeil + kachel("remember", "Merken", { hell: ist(i, 2) }) +
        pfeil + kachel("exercise", "Üben", { hell: ist(i, 3) }) + pfeil + kachel("plan", "Handeln", { hell: ist(i, 4) }), null, "lr-weg");
    },
    /* Lage allgemein: Anwendung und Gegenstand. Aus den Daten des Wegs abgeleitet. */
    lage(o) {
      return karte(`${o.appName}: ${o.objName}.`, kachel(o.app, o.appName) + pfeil + kachel(o.obj, o.objName, { hell: true }), o.cap);
    }
  };
  return B;
}


  /* ================= Lernweg ================= */
  function lernweg(opt) {
    const W = opt.wurzel, LW = opt.lernweg;
    const WEG = opt.weg || { thema: LW.thema, name: LW.titel };
    WEG.name = WEG.name || LW.titel;
    const UMGEBUNG = ["gefuehrt", "unterstuetzt", "frei"].includes(opt.lernumgebung) ? opt.lernumgebung : "unterstuetzt";
    const ALLE_SCHRITTE = LW.schritte || [];
    const NUR_ALLE = !opt.nur || opt.nur === "alle" || (Array.isArray(opt.nur) && opt.nur.includes("alle"));
    const NUR = NUR_ALLE ? null : (Array.isArray(opt.nur) && opt.nur.length ? opt.nur : ["uebung"]);
    const e65Config = window.LernHandy?.e65PlanFuer(LW) || null;
    const e65Plan = e65Config ? e65Config[UMGEBUNG] : null;
    const e65Aktiv = Boolean(e65Plan);
    const e65VollerWeg = Boolean(e65Aktiv && NUR_ALLE);
    const istReferenz = ["ge1", "wa2", "be1"].includes(LW.id);
    const hatUebungDanach = ALLE_SCHRITTE.some((s) => s.art === "uebung" || s.art === "entscheidung");
    /* Dieselbe Schrittzuordnung wie in der Standardansicht. Die Einbettung zeigt die gewählte Einzelübung. */
    const FOLGE_INDICES = !NUR_ALLE
      ? ALLE_SCHRITTE.map((s, i) => (NUR.includes(s.art) || NUR.includes(s.id) ? i : -1)).filter((i) => i >= 0)
      : e65VollerWeg
        ? e65Plan.pflicht.map((id) => ALLE_SCHRITTE.findIndex((s) => s.id === id)).filter((i) => i >= 0)
        : ((UMGEBUNG === "frei" && !istReferenz && hatUebungDanach)
            ? ALLE_SCHRITTE.map((s, i) => (s.art !== "vorbild" ? i : -1)).filter((i) => i >= 0)
            : ALLE_SCHRITTE.map((_, i) => i));
    const SCHRITTE = FOLGE_INDICES.length ? FOLGE_INDICES.map((i) => ALLE_SCHRITTE[i]) : ALLE_SCHRITTE;
    const e65Vorher = e65Aktiv && opt.e65Zustand && typeof opt.e65Zustand === "object" ? opt.e65Zustand : null;
    const erledigtIds = new Set(Array.isArray(e65Vorher && e65Vorher.erledigtIds) ? e65Vorher.erledigtIds : []);
    const abgeschlosseneIds = new Set(Array.isArray(e65Vorher && e65Vorher.abgeschlosseneIds) ? e65Vorher.abgeschlosseneIds : []);
    let uebergangsHinweis = false;
    let freiwillig = null;
    const PIK = opt.piktogramme || "assets/pictograms/";
    const BILD = opt.bilder || PIK.replace(/pictograms\/$/, "");
    const X = bildkarten(PIK);
    let stufe = STUFEN.includes(opt.stufe) ? opt.stufe : "leicht";
    let entfernt = false;
    const $ = (s) => W.querySelector(s);
    const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const arr = (x) => (Array.isArray(x) ? x : x ? [x] : []);
    const t = (o) => (o == null ? "" : typeof o === "string" || Array.isArray(o) ? o : (o[stufe] !== undefined ? o[stufe] : (o.leicht !== undefined ? o.leicht : "")));
    const pikto = (k) => (k ? `<img class="pikto" src="${PIK}${esc(k)}.svg" alt="" aria-hidden="true">` : "");
    let BS;
    const baue = () => { BS = window.LernHandy.bausteine({ stufe, piktogramme: PIK, bilder: BILD }); };
    baue();

  const THEMA = THEMEN.namen, GEGENSTAND = THEMEN.gegenstand;
  const th = THEMA[WEG.thema] || ["handy", "Handy"];
  const ersterTyp = ((SCHRITTE[0] && arr(SCHRITTE[0].handy).find((e) => e.typ !== "notiz")) || (SCHRITTE.find((s) => arr(s.handy).some((e) => e.typ !== "notiz")) || { handy: [] }).handy.find((e) => e.typ !== "notiz") || {}).typ;
  const gg = GEGENSTAND[ersterTyp] || ["handy", "Handy"];
  const lageBild = () => X.lage({ app: th[0], appName: th[1], obj: gg[0], objName: gg[1] });

  const TITEL = { situation: "Die Lage", vorbild: "Vormachen", merksatz: B.merke, uebung: "Du probierst es aus", entscheidung: "Du entscheidest", erinnern: B.merke, transfer: B.eineSache };
  const stationen = { situation: 0, vorbild: 1, merksatz: 2, uebung: 3, entscheidung: 3, erinnern: 2, transfer: 4 };

  /* ---------- Bausteine ---------- */
  const SENT = /(?<=[.?!])\s+/;
  function saetze(x) {
    const out = [];
    arr(x).forEach((par) => String(par).split(SENT).forEach((sn) => {
      if (!sn) return;
      if (out.length && sn.split(/\s+/).length <= 3) out[out.length - 1] += " " + sn; else out.push(sn);
    }));
    return out;
  }
  const satz = (s) => `<p class="gross lr-satz">${esc(s)}</p>`;
  const kopfZeile = (txt, zusatz) => `<p class="lr-ueben"><span>${esc(txt)}</span>${zusatz ? " " + esc(zusatz) : ""}</p>`;
  const ueben = (b) => {
    const plan = b?.plan || WEG.name;
    return plan === opt.planImKopf ? "" : kopfZeile(B.duUebst, plan);
  };
  const absenderVon = (b) => ((arr(b && b.handy).find((el) => el.von)) || {}).von || "";
  function folgeHtml(f, von) {
    if (!f) return "";
    let h = "";
    if (f.du) h += `<div class="chat ich lr-pop"><p class="von">Du</p><p>${esc(f.du)}</p></div>`;
    if (f.sie) h += `<div class="chat lr-pop lr-spaet"><p class="von">${esc(f.sieVon || von || "")}</p><p>${esc(f.sie)}</p></div>`;
    if (f.system) h += `<p class="lr-system lr-pop" role="status">${esc(f.system)}</p>`;
    return h;
  }
  const ohneKnoepfe = (html) => { const d = document.createElement("div"); d.innerHTML = html; d.querySelectorAll(".chat-knoepfe, .anruf-knoepfe").forEach((e) => e.remove()); return d.innerHTML; };
  const leerHandy = () => `<div class="lr-leer" aria-hidden="true">${pikto(th[0])}</div>`;
  const handyAnsicht = (handy, opt) => {
    const h = arr(handy);
    if (!h.length) return leerHandy();
    const html = BS.szene(h, Object.assign({}, opt || {}));
    return opt && opt.mit ? html : ohneKnoepfe(html);
  };
  const warum = (txt) => `<div class="lh-erfolg-reaktion"><p><span class="warum">${esc(B.warum)}</span> ${esc(txt)}</p></div>`;
  const kopfVon = (w, vors, eigen) => eigen && w !== "eigene" ? { kopf: eigen, art: (w === "passend" || w === "gleichwertig" || w === "auchMoeglich") ? "gut" : w === "unpassend" ? (vors ? "vorsicht" : "problem") : "info" } : w === "passend" || w === "gleichwertig" ? { kopf: B.kopfGut, art: "gut" } : w === "auchMoeglich" ? { kopf: B.kopfAuch, art: "gut" }
    : w === "unpassend" ? (vors ? { kopf: B.kopfHilftNicht, art: "vorsicht" } : { kopf: B.kopfProblem, art: "problem" })
    : w === "eigene" ? { kopf: "", art: "info" } : { kopf: B.keinFalsch, art: "info" };
  const verdict = (k, extra) => k.kopf ? `<div class="lh-erfolg-folge lr-ende"><p class="rkopf ${k.art}" id="lr-rkopf" tabindex="-1"><span class="symbol" aria-hidden="true">${k.art === "gut" ? "✓" : k.art === "info" ? "i" : "!"}</span><span>${esc(k.kopf)}</span></p>${extra || ""}</div>` : `<div class="lh-erfolg-folge lr-ende" id="lr-rkopf" tabindex="-1">${extra || ""}</div>`;
  const uebungKurz = () => `<p class="lr-uebung"><strong>${esc(t(LG.uebungKurz))}</strong></p>`;
  const nochmalSatz = () => `<p class="lr-nochmal">${esc(t(LG.nochmalSatz))}</p>`;
  const nochmalKnopf = () => `<button type="button" class="haupt" data-act="nochmal">${esc(B.nochmal)}</button>`;
  const nochmalZweit = () => `<button type="button" class="zweit lr-andere" data-act="nochmal">${esc(B.andereWege)}</button>`;
  const details = (titel, inner) => `<details><summary>${esc(titel)}</summary>${inner}</details>`;
  const hilfeKarte = (tipp) => (((e65Plan ? e65Plan.tippOffen : UMGEBUNG === "gefuehrt") && tipp) ? `<p class="lr-tipp"><strong>Tipp:</strong> ${esc(tipp)}</p>` : "");   /* In „geführt“ steht der Tipp direkt sichtbar; sonst freiwillig in „Hilfe zur Aufgabe“. */
  const tippVon = (b) => t((b.lernbereich && b.lernbereich.hinweis) || (b.hilfe && b.hilfe.tipp) || "");
  const textVon = (lb) => arr(t(lb && lb.text)).concat(arr(lb && lb.texte).flatMap((x) => arr(t(x))));
  const szTyp = (b) => BS.szeneTyp(arr(b.handy)) === "anruf" ? "anruf" : "chat";
  const istAnruf = (b) => szTyp(b) === "anruf";
  const zst = (id) => (st[id] = st[id] || { an: {} });
  const st = {}, wahl = {};
  if (e65Vorher) {
    if (e65Vorher.wahl && typeof e65Vorher.wahl === "object") {
      Object.entries(e65Vorher.wahl).forEach(([sid, val]) => {
        const schr = ALLE_SCHRITTE.find((x) => x.id === sid);
        if (schr && schr.aufgabe && schr.aufgabe.antworten && schr.aufgabe.antworten[val]) {
          zst(sid).auswahl = val;
          wahl[sid] = schr.aufgabe.antworten[val];
        }
      });
    }
    if (e65Vorher.ueProSchritt && typeof e65Vorher.ueProSchritt === "object") {
      Object.entries(e65Vorher.ueProSchritt).forEach(([sid, u]) => {
        if (u && typeof u === "object") Object.assign(zst(sid), JSON.parse(JSON.stringify(u)));
      });
    }
    if (e65Vorher.alltag && typeof e65Vorher.alltag === "object") {
      Object.entries(e65Vorher.alltag).forEach(([sid, aid]) => {
        if (aid) zst(sid).alltag = aid;
      });
    }
  }

  /* ---------- Seiten je Schritt ---------- */
  const R = {};
  R.situation = (b) => saetze(textVon(b.lernbereich)).map((x) => ({ lern: satz(x), display: handyAnsicht(b.handy), typ: szTyp(b), bild: lageBild() }));

  R.vorbild = (b) => {
    const wer = (b.lernbereich.etikett || "tilda").toLowerCase() === "alex" ? "Alex" : "Tilda";
    const sn = saetze(textVon(b.lernbereich));
    return sn.map((x, i) => ({ lern: kopfZeile(`So macht es ${wer}:`) + satz(x), display: handyAnsicht(b.handy, { mit: i === sn.length - 1 }), typ: szTyp(b), bild: X.weg({ i: 1 }) }));
  };

  R.merksatz = (b) => {
    const sn = saetze(textVon(b.lernbereich));
    const pg = sn.map((x) => ({ lern: kopfZeile(B.merke) + satz(x), display: handyAnsicht(b.handy), typ: szTyp(b), bild: X.weg({ i: 2 }) }));
    /* „Deine Regel:“ wie in der App: derselbe Regel-Satz der gewählten Stufe, eine Seite danach */
    const rid = b.lernbereich && b.lernbereich.regel ? (typeof b.lernbereich.regel === "string" ? b.lernbereich.regel : LW.regel) : null;
    const r = rid ? (opt.regeln || []).find((x) => x.id === rid) : null;
    const rs = r ? (stufe === "leicht" ? r.kurz : (r[stufe] && r[stufe].kurz) || r.kurz) : "";
    if (rs) pg.push({ lern: kopfZeile(B.deineRegel) + satz(rs), display: handyAnsicht(b.handy), typ: szTyp(b), bild: X.weg({ i: 2 }) });
    return pg;
  };

  R.transfer = (b) => {
    const sn = saetze(textVon(b.lernbereich));
    const pg = sn.map((x) => ({ lern: kopfZeile(B.eineSache) + satz(x), display: handyAnsicht(b.handy), typ: szTyp(b), bild: X.weg({ i: 4 }) }));
    if (b.alltagswahl) {
      const aw = b.alltagswahl, z = zst(b.id);
      const aktivId = z.alltag || null;
      const optHtml = `<div class="lr-sache-optionen">${(aw.optionen || []).map((o) =>
        `<button type="button" class="lr-sache-btn" data-tun="alltagswahl" data-wahl-id="${esc(o.id)}" aria-pressed="${aktivId === o.id ? "true" : "false"}"><strong>${esc(o.titel)}</strong><span>${esc(t(o.text))}</span></button>`
      ).join("")}</div>`;
      const feedback = aktivId ? `<p class="lr-sache-ok" role="status">${esc(t(aw.gewaehlt))}</p>` : "";
      pg.push({
        lern: kopfZeile(B.freiwillig, B.eineSache) + satz(t(aw.einleitung)) + feedback,
        display: `<p class="lh-frage" id="lr-frage" tabindex="-1">${esc(aw.titel)}</p>${optHtml}`,
        typ: "lern",
        warte: false,
        bild: X.weg({ i: 4 })
      });
    }
    return pg;
  };

  R.erinnern = (b) => {
    const rb = b.rueckblick || {}, w = wahl[rb.schritt];
    let txt = w && !w.unsicher ? String(t(rb.gewaehlt)).replace("{antwort}", t(w.text)) : t(w && w.unsicher ? rb.unsicher : rb.gewaehlt);
    if (!w) txt = String(t(rb.gewaehlt)).replace(/^[^.]*\{antwort\}[^.]*\.\s*/, "");   /* Nur beim Springen im Entwurf ohne frühere Antwort */
    txt = txt.replace(/hast du (Sicherheit|Klarheit) gewonnen/g, "weißt du");
    return saetze(txt).map((x) => ({ lern: kopfZeile(B.merke) + satz(x), display: handyAnsicht(b.handy), typ: szTyp(b), bild: X.weg({ i: 2 }) }));
  };

  /* Entscheidung mit drei Antworten (aufgabe.antworten) */
  R.entscheidung = (b) => {
    const A = b.aufgabe, z = zst(b.id), tipp = tippVon(b);
    const sn = saetze(textVon(b.lernbereich));
    /* Neue Situation: Steht im Bestand erst ein Hinweis und dann die Nachricht, zeigt das Handy die Nachricht
       erst, wenn der Text bei ihr ankommt (in der App stehen alle Texte auf einer Seite, hier Satz für Satz). */
    let zeigeAb = 0;
    const NS = (typeof ANWENDEN_ERGAENZUNGEN !== "undefined" && ANWENDEN_ERGAENZUNGEN[WEG.thema] || {}).neueSituation;
    if (NS && b.lernbereich && b.lernbereich.text === NS.einstieg) {
      zeigeAb = saetze(arr(t(NS.einstieg)).join(" ")).length;
      for (const el of NS.inhalt || []) { if (el.typ === "nachricht") break; if (el.typ === "hinweis") zeigeAb += saetze(arr(t(el.text)).join(" ")).length; }
      if (zeigeAb <= saetze(arr(t(NS.einstieg)).join(" ")).length) zeigeAb = 0;
    }
    const pg = sn.map((x, i) => ({ lern: ueben(b) + satz(x), display: handyAnsicht(i < zeigeAb ? [] : b.handy), typ: szTyp(b), bild: lageBild() }));
    z.qIdx = pg.length;
    /* Wie die Auswahl in der App: erst vorwählen, dann „Das nehme ich“ (so lassen sich Fehltipps vermeiden, §14a/D16) */
    const knoepfe = A.antworten.map((a, n) => `<button type="button" class="chat-knopf breit" data-vor="${n}" aria-pressed="${z.vor === n ? "true" : "false"}">${esc(t(a.text))}</button>`).join("");
    pg.push({
      lern: satz(B.tippeImHandy) + (sn.length ? details(B.situation, sn.map((x) => `<p>${esc(x)}</p>`).join("")) : "") + hilfeKarte(tipp),
      display: handyAnsicht(b.handy) + (A.meinung ? `<p class="meinung">💬 ${esc(B.keinFalsch)}</p>` : "") + `<p class="lh-frage" id="lr-frage" tabindex="-1">${esc(t(A.frage))}</p><div class="lr-wahl">${knoepfe}</div>`,
      typ: szTyp(b), warte: z.auswahl == null, vor: z.vor != null, fokus: z.vor != null ? `[data-vor="${z.vor}"]` : "#lr-frage", bild: X.uebung({ i: 0 })
    });
    if (z.auswahl == null) return pg;
    const a = A.antworten[z.auswahl], k = kopfVon(a.wertung, a.vorsichtig), problem = a.wertung === "unpassend";
    const flg = a.folge ? folgeHtml(a.folge, absenderVon(b)) : "";
    const still = (istAnruf(b) ? "" : handyAnsicht(b.handy)) + flg + verdict(k, problem ? uebungKurz() : "");
    const spaeter = k.art === "info" && !istAnruf(b) && !flg ? handyAnsicht(b.handy) : still;   /* der Hinweis steht nur einmal */
    const seite = (erkl, extra, bi) => Object.assign({ lern: ueben(b), display: extra && extra.neu ? still : spaeter, typ: istAnruf(b) ? "lern" : "chat", rand: k.art, erkl, bild: X.uebung({ i: bi == null ? 1 : bi }) }, extra || {});
    pg.push(seite("", { neu: true, fokus: "#lr-rkopf" }));
    saetze(t(a.rueckmeldung)).forEach((x, i) => pg.push(seite(i === 0 ? warum(x) : `<p>${esc(x)}</p>`)));
    if (problem) {
      if (a.trost && t(a.trost)) pg.push(seite(`<p class="lr-trost">${esc(t(a.trost))}</p>`));
      pg.push(seite(nochmalSatz() + nochmalKnopf(), null, 2));
    } else {
      const anderer = (a.wertung === "passend" || a.wertung === "gleichwertig")
        ? A.antworten.find((c, i) => i !== z.auswahl && (c.wertung === "passend" || c.wertung === "gleichwertig" || c.wertung === "auchMoeglich"))
        : a.wertung === "auchMoeglich"
          ? A.antworten.find((c, i) => i !== z.auswahl && (c.wertung === "passend" || c.wertung === "gleichwertig"))
          : null;
      const anderText = a.nochEinWeg ? t(a.nochEinWeg) : (anderer ? t(anderer.text) : "");
      if (anderText) pg.push(seite(`<p class="deine"><strong>${esc(B.nochEinWeg)}</strong> ${esc(anderText)}</p>`));
      if (b.merken && t(b.merken)) pg.push(seite(`<p class="deine"><strong>${esc(B.merke + ":")}</strong> ${esc(t(b.merken))}</p>`));
      pg.push(seite((a.bruecke && t(a.bruecke) ? `<p class="lr-bruecke">${esc(t(a.bruecke))}</p>` : "") + nochmalZweit(), null, 2));
    }
    /* Verbindliche Sicherheitsinformationen (z. B. WA2: 116 116, Passwort ändern, nicht deine Schuld)
       bleiben auch in „Ein Satz pro Seite.“ im Pflichtfluss sichtbar. */
    if (e65Config && e65Config.sicherheitsHinweisSchritt && b.id === e65Config.sicherheitsZielSchritt && !e65Plan.pflicht.includes(e65Config.sicherheitsHinweisSchritt)) {
      const sSchritt = ALLE_SCHRITTE.find((x) => x.id === e65Config.sicherheitsHinweisSchritt);
      const auf = sSchritt && sSchritt.lernbereich && sSchritt.lernbereich.aufklappen;
      const aufListe = auf ? arr(t(auf.liste)) : [];
      if (aufListe.length) {
        const aufTitel = (window.LernHandy && window.LernHandy.T && window.LernHandy.T[auf.titel]) || auf.titel;
        pg.push({
          lern: kopfZeile(aufTitel) + `<ul class="lh-sicherheit-liste">${aufListe.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`,
          display: handyAnsicht(sSchritt.handy),
          typ: szTyp(sSchritt),
          bild: X.weg({ i: 4 })
        });
      }
    }
    return pg;
  };

  /* Übung im Handy: Knöpfe des Handys, Folgeknöpfe, „Sag etwas“ */
  R.uebung = (b) => {
    const U = b.uebung, z = zst(b.id), H = U.handlungen, tipp = tippVon(b);
    const navChat = arr(b.handy).find(el => el.navigierbar);
    const sn = saetze(textVon(b.lernbereich));   /* mit „Hier gibt es mehrere gute Wege.“ wie in der App */
    const pg = sn.map((x) => ({ lern: ueben(b) + satz(x), display: handyAnsicht(b.handy), typ: szTyp(b), bild: lageBild() }));
    z.qIdx = pg.length;
    const knopfKl = istAnruf(b) ? "anruf-knopf breit" : "chat-knopf breit";
    const lernFrage = satz(B.tippeImHandy) + hilfeKarte(tipp);
    const abfrage = (knoepfeHtml, kopf) => ({ lern: lernFrage, display: kopf + knoepfeHtml, typ: szTyp(b), warte: true, ...(navChat ? { fokus: "#lh-chatnav-kopf", chatNavigation: true } : {}), bild: X.uebung({ i: 0 }) });
    const folge = (list) => `<p class="lh-frage" id="lr-frage" tabindex="-1">${esc(B.wasTust)}</p><div class="lr-wahl">${list.map((f) => `<button type="button" class="${knopfKl}" data-tun="${esc(f.id)}">${esc(t(f.text))}</button>`).join("")}</div>`;
    if (!z.letzte) {
      if (z.sagen && U.saetze) {
        pg.push(abfrage(`<p class="lh-frage" id="lr-frage" tabindex="-1">${esc(t(U.saetze.titel))}</p><div class="lr-wahl">${U.saetze.antworten.map((a) => `<button type="button" class="${knopfKl}" data-tun="${esc(a.id)}">${esc(t(a.text))}</button>`).join("")}<button type="button" class="${knopfKl}" data-tun="sagenZu">${esc(B.zumHandy)}</button></div>`, handyAnsicht(b.handy)));
      } else {
        /* Chat-Übungen mit Antwortsätzen (z. B. „Das kannst du antworten:“): in der App stehen sie unter dem Handy, hier unter dem Handy-Bildschirm.
           Bei Anrufen öffnet der Handy-Knopf „sagen“ dieselbe Liste (wie in der App). */
        const sListe = U.saetze && !istAnruf(b) && (!navChat || BS.chatNavigationAnsicht(z.an, navChat) === "chat")
          ? `<p class="lh-frage" id="lr-frage" tabindex="-1">${esc(t(U.saetze.titel))}</p><div class="lr-wahl">${U.saetze.antworten.map((a) => `<button type="button" class="${knopfKl}" data-tun="${esc(a.id)}">${esc(t(a.text))}</button>`).join("")}</div>`
          : "";
        pg.push(abfrage(sListe, handyAnsicht(b.handy, { aktiv: true, an: z.an, antworten: U.handlungen, mit: true })));
      }
      return pg;
    }
    const k = z.letzte, h = H[k], kv = kopfVon(h.wertung, h.vorsichtig, h.kopf ? t(h.kopf) : ""), problem = h.wertung === "unpassend";
    const vor = h.textDavor && H[h.textDavor] ? t(H[h.textDavor].text) + " " : "";
    const fertig = !(h.folgeknoepfe && h.folgeknoepfe.length);
    const istNavKonsequenz = navChat && BS.hatNavKonsequenz(navChat, z.an);
    const flg = h.folge && !istNavKonsequenz ? folgeHtml(h.folge, absenderVon(b)) : "";
    const still = (istAnruf(b) ? "" : handyAnsicht(b.handy, { an: z.an, konsequenz: istNavKonsequenz })) + flg + verdict(kv, problem ? uebungKurz() : "");
    const spaeter = kv.art === "info" && !istAnruf(b) && !flg ? handyAnsicht(b.handy, { an: z.an, konsequenz: istNavKonsequenz }) : still;   /* der Hinweis steht nur einmal */
    const seite = (erkl, extra, bi) => Object.assign({ lern: ueben(b), display: extra && extra.neu ? still : spaeter, typ: istAnruf(b) ? "lern" : "chat", rand: kv.art, erkl, bild: X.uebung({ i: bi == null ? 1 : bi }) }, extra || {});
    pg.push(seite("", { neu: true, fokus: "#lr-rkopf" }));
    saetze(vor + t(h.text)).forEach((x, i) => pg.push(seite(i === 0 ? warum(x) : `<p>${esc(x)}</p>`)));
    const tun = h.erfolgTun ? t(h.erfolgTun) : (h.erfolg && h.erfolg.tun ? t(h.erfolg.tun) : "");
    const reakt = h.erfolgReaktion ? t(h.erfolgReaktion) : (h.erfolg ? t(h.erfolg.reaktionSonst || h.erfolg.reaktionGeschichte) : "");
    if (tun || reakt) pg.push(seite(`${tun ? `<p class="deine"><strong>${esc(tun)}</strong></p>` : ""}${reakt ? `<p class="lr-reakt">${esc(reakt)}</p>` : ""}`));
    const gut = h.wertung === "passend" || h.wertung === "gleichwertig";
    const andererK = gut
      ? Object.keys(H).find((hk) => hk !== k && H[hk] && !(H[hk].folgeknoepfe && H[hk].folgeknoepfe.length) && (H[hk].wertung === "passend" || H[hk].wertung === "gleichwertig" || H[hk].wertung === "auchMoeglich"))
      : h.wertung === "auchMoeglich"
        ? Object.keys(H).find((hk) => hk !== k && H[hk] && !(H[hk].folgeknoepfe && H[hk].folgeknoepfe.length) && (H[hk].wertung === "passend" || H[hk].wertung === "gleichwertig"))
        : null;
    const labelVon = (id) => { const sz = U.saetze && U.saetze.antworten.find((c) => c.id === id); if (sz) return t(sz.text); for (const el of arr(b.handy)) { const kn = arr(el.knoepfe).find((c) => (typeof c === "string" ? c : c.id) === id); if (kn) return typeof kn === "string" ? ((window.LernHandy.T || {})[kn] || "") : t(kn.text); } return ""; };
    const anderLabel = h.nochEinWeg ? t(h.nochEinWeg) : (andererK ? labelVon(andererK) : "");
    if (anderLabel && fertig) pg.push(seite(`<p class="deine"><strong>${esc(B.nochEinWeg)}</strong> ${esc(anderLabel)}</p>`));
    const danachDa = fertig && U.danach && k === U.ende && !z.danach;
    const danachKnopf = danachDa ? `<button type="button" class="zweit" data-tun="${esc(U.danach.handlung)}">${esc((window.LernHandy.T || {})[U.danach.knopf] || U.danach.knopf)}</button>` : "";
    if (!fertig) pg.push({ lern: lernFrage, display: still + folge(h.folgeknoepfe), typ: istAnruf(b) ? "lern" : "chat", rand: kv.art, warte: true, bild: X.uebung({ i: 0 }) });
    else if (problem) pg.push(seite(nochmalSatz() + nochmalKnopf(), null, 2));
    else pg.push(seite((h.bruecke && t(h.bruecke) ? `<p class="lr-bruecke">${esc(t(h.bruecke))}</p>` : "") + danachKnopf + nochmalZweit(), null, 2));
    if (e65Config && !NUR_ALLE && e65Config.sicherheitsHinweisSchritt) {
      const sSchritt = ALLE_SCHRITTE.find((x) => x.id === e65Config.sicherheitsHinweisSchritt);
      const auf = sSchritt && sSchritt.lernbereich && sSchritt.lernbereich.aufklappen;
      const aufListe = auf ? arr(t(auf.liste)) : [];
      if (aufListe.length) {
        const aufTitel = (window.LernHandy && window.LernHandy.T && window.LernHandy.T[auf.titel]) || auf.titel;
        pg.push({
          lern: kopfZeile(aufTitel) + `<ul class="lh-sicherheit-liste">${aufListe.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`,
          display: handyAnsicht(sSchritt.handy),
          typ: szTyp(sSchritt),
          bild: X.weg({ i: 4 })
        });
      }
    }
    return pg;
  };

    /* ---------- Darstellung ---------- */
    const SCREENS = SCHRITTE.map((s) => ({ id: s.id, art: s.art, titel: TITEL[s.art] || B.merke }));
    let idx = Math.max(0, Math.min(SCREENS.length - 1, Number.isInteger(opt.schritt) ? opt.schritt : 0));
    if (e65VollerWeg && window.LernHandy && typeof window.LernHandy.e65WechselSchritt === "function") {
      const zielId = (e65Vorher && e65Vorher.schrittId)
        || (!opt.neustart && Number.isInteger(opt.schritt) && ALLE_SCHRITTE[opt.schritt] ? ALLE_SCHRITTE[opt.schritt].id : null);
      if (!e65Vorher) window.LernHandy.e65MerkstandUebernehmen(ALLE_SCHRITTE, FOLGE_INDICES, zielId, erledigtIds);
      const wechsel = window.LernHandy.e65WechselSchritt(ALLE_SCHRITTE, FOLGE_INDICES, zielId, erledigtIds, e65Vorher && e65Vorher.vorherPflichtIds);
      const pos = FOLGE_INDICES.indexOf(wechsel.index);
      idx = pos >= 0 ? pos : 0;
      uebergangsHinweis = wechsel.gewechselt;
    }
    const P_ = {};
    if (!uebergangsHinweis && Number.isInteger(opt.ansicht) && opt.ansicht >= 0 && SCREENS[idx]) P_[SCREENS[idx].id] = opt.ansicht;
    let pages = [], cur = 0;
    const EBENE = Math.max(2, Math.min(6, Number(opt.ueberschrift) || 3));
    W.classList.add("lh", "satzweise", "eingebettet");
    W.classList.toggle("farben-seite", opt.farben === "seite");
    W.dataset.learnEnv = UMGEBUNG;
    if (e65Aktiv) W.dataset.learnAdapter = "e65-referenz";
    W.innerHTML = `
<div class="buehne">
  <h${EBENE} class="sr-only" id="lr-h1" tabindex="-1"></h${EBENE}>
  <p class="lr-status" id="lr-status" role="status" aria-live="polite"></p>
  <section class="lernbereich" id="lr-lern" aria-label="Lernen" aria-live="polite" aria-atomic="true"></section>
  <div class="handy lese" id="lr-handy" role="group" aria-label="Übungs-Handy">
    <div class="handy-kopf" aria-hidden="true"><span>9:41</span><span class="kamera"></span><span>80 %</span></div>
    <div class="display" id="lr-display" role="region" aria-label="Bildschirm im Übungs-Handy"></div>
    <div class="home-strich" aria-hidden="true"></div>
  </div>
</div>`;
    const melden = (name, info) => { if (!entfernt && typeof opt[name] === "function") { try { opt[name](info); } catch (e) { console.warn("Ein Satz pro Seite: Rückruf " + name + " ist fehlgeschlagen", e); } } };
    const vstop = () => { if (typeof opt.vorlesenStoppen === "function") { try { opt.vorlesenStoppen(); } catch (e) { /* nichts zu stoppen */ } } };
    const aktiverSchritt = () => (freiwillig ? freiwillig.schritt : SCHRITTE[idx]);
    const aktiverScreen = () => (freiwillig ? { id: freiwillig.schritt.id, art: freiwillig.schritt.art, titel: freiwillig.katTitel || TITEL[freiwillig.schritt.art] || B.merke } : SCREENS[idx]);
    const zustandsInfo = () => {
      const sc = aktiverScreen(), r = pages[cur] || {};
      const letzte = !freiwillig && cur === pages.length - 1 && idx === SCREENS.length - 1 &&
        (!e65VollerWeg || SCREENS.every(s => s.id === sc.id || erledigtIds.has(s.id)));
      const kanonI = e65Aktiv && FOLGE_INDICES[idx] != null ? FOLGE_INDICES[idx] : idx;
      const gesperrt = freiwillig ? false : (!!r.warte && !r.vor);
      const nehme = !!r.warte && !!r.vor;
      return { schritt: sc.id, art: sc.art, i: kanonI, anzahl: e65VollerWeg ? ALLE_SCHRITTE.length : SCREENS.length, anzeigeI: idx, anzeigeAnzahl: SCREENS.length, ansicht: cur, ansichten: pages.length, gesperrt, nehme, letzte, kannZurueck: !!freiwillig || !(idx === 0 && cur === 0), stufe, lese: true };
    };
    /* Größe des Handys in Lesegröße (wie LernHandy.lernweg im Lesemodus): so breit wie der Platz, höchstens 17 Zeilenhöhen */
    function masse() {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 18;
      const frei = typeof opt.platz === "function" ? (opt.platz() || {}) : {};
      const hoch = frei.hoehe > 0 ? frei.hoehe : window.innerHeight;
      const breite = (frei.breite > 0 ? frei.breite : (W.clientWidth > 0 ? W.clientWidth + 24 : window.innerWidth)) - 24;
      const raum = Math.max(hoch - 32, 12 * rem);
      const w = Math.floor(Math.max(Math.min(breite, 17 * rem), 200));
      const st = W.style;
      st.setProperty("--hf", rem.toFixed(2) + "px");
      st.setProperty("--hw", w + "px");
      st.setProperty("--hh", Math.round(w * 19.5 / 9) + "px");
      st.setProperty("--hmin", Math.round(Math.min(w * 19.5 / 9, raum)) + "px");
    }
    let warteGroesse = 0;
    const beiGroesse = () => { cancelAnimationFrame(warteGroesse); warteGroesse = requestAnimationFrame(() => { if (!entfernt && W.isConnected) masse(); }); };
    window.addEventListener("resize", beiGroesse);
    function render(fokus) {
      if (entfernt) return;
      masse();
      const sc = aktiverScreen(), b = aktiverSchritt();
      pages = (R[sc.art] || R.situation)(b);
      cur = Math.max(0, Math.min(P_[sc.id] || 0, pages.length - 1)); P_[sc.id] = cur;
      const r = pages[cur];
      const freiwilligKopf = freiwillig
        ? `<p class="v7-lage-kopf"><strong>${esc(freiwillig.katTitel)}</strong> · Freiwillige Übung</p><p><button type="button" class="zweit" data-act="e65FreiwilligZu">Zurück zum Schritt</button></p>`
        : "";
      const e65HilfeBox = (e65Aktiv && !freiwillig)
        ? (() => {
            const eh = hilfe().extraHtml || "";
            return eh ? `<details class="v7-lern-hilfe"><summary>Hilfe und weitere Schritte</summary>${eh}</details>` : "";
          })()
        : "";
      /* Ein fester Text-Kasten: Auf Rückmeldeseiten steht die Erklärung dort, mit Farbstrich der Art (nie Farbe allein: der Kopf im Handy sagt es auch) */
      const lk = $("#lr-lern"); lk.innerHTML = freiwilligKopf + (sc.art === "situation" ? window.LernHandy.einstiegsbild(LW, BILD, { kompakt: cur > 0 }) : "") + (r.erkl || r.lern || "") + e65HilfeBox; lk.dataset.art = r.erkl ? (r.rand || "") : "";
      const dsp = $("#lr-display");
      dsp.className = `display typ-${r.typ}${r.rand ? " rand-" + r.rand : ""}${r.neu ? "" : " ohne-anim"}`;
      dsp.innerHTML = r.display;
      const scrollbar = () => { if (dsp.scrollHeight > dsp.clientHeight + 2) dsp.setAttribute("tabindex", "0"); else dsp.removeAttribute("tabindex"); };
      const nachUnten = () => { if (r.chatNavigation) dsp.scrollTop = 0; else if (r.rand || r.warte) dsp.scrollTop = dsp.scrollHeight; };   /* Frage und Antworten bleiben im Blick, auch wenn das Handy innen scrollt */
      scrollbar(); nachUnten(); setTimeout(() => { if (!entfernt) { scrollbar(); nachUnten(); } }, 700);
      [dsp, lk].forEach((e) => e.style.setProperty("--lr-d", "0.15s"));
      $("#lr-h1").textContent = freiwillig
        ? `${WEG.name}: ${sc.titel} (freiwillig), Seite ${cur + 1} von ${pages.length}`
        : pages.length > 1
          ? `${WEG.name}: ${sc.titel}, Schritt ${idx + 1} von ${SCREENS.length}, Seite ${cur + 1} von ${pages.length}`
          : `${WEG.name}: ${sc.titel}, Schritt ${idx + 1} von ${SCREENS.length}`;
      $("#lr-status").textContent = uebergangsHinweis && window.LernHandy && window.LernHandy.e65WechselHinweis
        ? t(window.LernHandy.e65WechselHinweis)
        : "";
      if (fokus && r.fokus) { const f = $(r.fokus); if (f) { f.setAttribute("tabindex", "-1"); f.focus(); } }
      melden("beiZustand", zustandsInfo());
    }
    function oeffneFreiwillig(sid, kat) {
      if (entfernt || !e65Aktiv) return false;
      const ziel = ALLE_SCHRITTE.find((x) => x.id === sid);
      if (!ziel) return false;
      const katTitelMap = (window.LernHandy && window.LernHandy.e65KategorieTitel) || {
        vorbild: "Vormachen", erklaerung: "Erklärung und Regel", wiederholung: "Wiederholung", anwendung: "Weitere Anwendung", alltag: "Für deinen Alltag"
      };
      freiwillig = { schritt: ziel, kat: kat || "anwendung", katTitel: katTitelMap[kat] || katTitelMap.anwendung, zurueckIdx: idx, zurueckCur: cur };
      P_[ziel.id] = 0;
      render(true);
      window.scrollTo(0, 0);
      return true;
    }
    function schliesseFreiwillig() {
      if (!freiwillig) return;
      const zIdx = freiwillig.zurueckIdx, zCur = freiwillig.zurueckCur;
      freiwillig = null;
      idx = zIdx;
      P_[SCREENS[idx].id] = zCur;
      render(false);
    }
    function geheZu(n) { idx = Math.max(0, Math.min(SCREENS.length - 1, n)); render(false); window.scrollTo(0, 0); }
    function nochmal() {
      const sc = aktiverScreen(), z = zst(sc.id);
      if (sc.art === "uebung") { z.letzte = null; z.sagen = false; z.an = {}; } else { z.auswahl = null; z.vor = null; }
      P_[sc.id] = z.qIdx; render(true);
    }
    function weiter() {
      if (entfernt) return;
      vstop();
      uebergangsHinweis = false;
      const sc = aktiverScreen(), b = aktiverSchritt();
      if (pages[cur] && pages[cur].warte && pages[cur].vor) {
        /* „Das nehme ich“: die vorgewählte Antwort gilt (der Knopf sitzt unten am Platz des Hauptknopfs) */
        const z = zst(sc.id);
        z.auswahl = z.vor;
        wahl[sc.id] = b.aufgabe.antworten[z.auswahl];
        if (!freiwillig) erledigtIds.add(sc.id);
        P_[sc.id] = z.qIdx + 1; return render(true);
      }
      if (pages[cur] && pages[cur].warte) {
        if (freiwillig) { schliesseFreiwillig(); return; }
        $("#lr-status").textContent = B.waehleAntwort;
        const f = pages[cur].fokus && $(pages[cur].fokus); if (f) f.focus();
        return;
      }
      if (cur < pages.length - 1) { P_[sc.id] = cur + 1; return render(false); }
      if (freiwillig) { schliesseFreiwillig(); return; }
      erledigtIds.add(sc.id);
      const naechster = idx < SCREENS.length - 1 ? idx + 1
        : e65VollerWeg ? SCREENS.findIndex(s => !erledigtIds.has(s.id)) : -1;
      if (naechster < 0) { melden("beiEnde"); return; }
      P_[SCREENS[naechster].id] = 0; geheZu(naechster);
    }
    function zurueck() {
      if (entfernt) return;
      vstop();
      uebergangsHinweis = false;
      const sc = aktiverScreen();
      if (cur > 0) { P_[sc.id] = cur - 1; return render(false); }
      if (freiwillig) { schliesseFreiwillig(); return; }
      if (idx > 0) { P_[SCREENS[idx - 1].id] = 9999; geheZu(idx - 1); }
    }

    /* ---------- Eingaben im Lernbereich und im Handy ---------- */
    const UMSCHALT = /schalter|pauseTimer|kontoPrivat|geistermodus|stumm/i;
    const beendetNach = (U, k) => { const h = U.handlungen[k]; return !(h.folgeknoepfe && h.folgeknoepfe.length) && (k === U.ende || ["passend", "gleichwertig", "auchMoeglich", "eigene"].includes(h.wertung)); };
    function klick(e) {
      const b = e.target.closest("button, a"); if (!b || !W.contains(b)) return;
      if (b.dataset.act === "e65FreiwilligZu") { vstop(); return schliesseFreiwillig(); }
      if (b.dataset.tun === "e65Freiwillig" && e65Aktiv) { vstop(); return oeffneFreiwillig(b.dataset.schrittId, b.dataset.kat); }
      const sc = aktiverScreen(), z = zst(sc.id);
      if (b.dataset.vor != null) { vstop(); z.vor = parseInt(b.dataset.vor, 10); render(true); return; }
      if (b.dataset.act === "nochmal") { vstop(); return nochmal(); }
      const k = b.dataset.tun;
      if (k === "alltagswahl") {
        vstop();
        const wid = b.dataset.wahlId;
        if (wid) { z.alltag = z.alltag === wid ? null : wid; render(false); }
        return;
      }
      if (k && sc.art === "uebung") {
        vstop();
        if (k === "sagen") { z.sagen = true; render(true); return; }
        if (k === "sagenZu" || k === "zurueckUebung" || k === "zurueckAnruf") {
          const navZurueck = arr(aktiverSchritt().handy).find((el) => el.navigierbar);
          if (navZurueck) BS.chatNavigationZurueck(navZurueck, z.an, z.letzte);
          z.letzte = null; z.sagen = false; P_[sc.id] = z.qIdx; render(true); return;
        }   /* wie in der App: zurück zum Handy, Stand der Schalter bleibt */
        if (k === "perspektiveFremd" || k === "perspektiveEigen") { z.an.fremdSicht = k === "perspektiveFremd"; render(true); return; }
        const schritt = aktiverSchritt(), U = schritt.uebung;
        const navChat = arr(schritt.handy).find(el => el.navigierbar);
        if (k.startsWith("chatnav-")) {
          if (BS.chatNavigationAktion(navChat, z.an, k)) render(true);
          return;
        }
        if (!U.handlungen[k]) { $("#lr-status").textContent = B.keinKnopf; return; }   /* wie in der App: Knöpfe ohne Handlung tun hier nichts */
        if (navChat && !BS.chatNavigationKonsequenz(navChat, z.an, k)) return;
        if (b.hasAttribute("aria-pressed") || b.hasAttribute("aria-checked") || UMSCHALT.test(k)) {
          const sichtbar = b.getAttribute("aria-checked");
          z.an[k] = sichtbar == null ? !z.an[k] : sichtbar !== "true";
        }
        if (U.danach && k === U.danach.handlung) z.danach = true;
        const warBeendet = !!z.beendet;
        z.letzte = k; z.sagen = false; P_[sc.id] = z.qIdx + 1;
        if (beendetNach(U, k)) { z.beendet = true; if (!freiwillig) erledigtIds.add(sc.id); }
        render(true);
        if (!freiwillig) {
          const info = { schritt: sc.id, handlung: k, wertung: U.handlungen[k].wertung, regel: LW.regel || null };
          melden("beiHandlung", Object.assign({ beendet: !!z.beendet }, info));
          if (!warBeendet && z.beendet && (!e65Aktiv || !abgeschlosseneIds.has(sc.id))) {
            if (e65Aktiv) abgeschlosseneIds.add(sc.id);
            melden("beiAbschluss", info);
          }
        }
      }
    }
    W.addEventListener("click", klick);

    /* Hilfe als Text in der aktuellen Sprachstufe: Die Seite zeigt sie in ihrem „Hilfe zur Aufgabe“.
       In „Ich probiere selbst.“ (frei) bleibt das übersprungene Vorbild hier freiwillig erreichbar (E65). */
    const alsText = (x) => { const v = t(x); return Array.isArray(v) ? v.filter(Boolean).join(" ") : (v || ""); };
    function hilfe() {
      const ms = ALLE_SCHRITTE.find((x) => x.art === "merksatz");
      const basisTipp = tippVon(aktiverSchritt());
      if (e65Aktiv) {
        const katTitel = (window.LernHandy && window.LernHandy.e65KategorieTitel) || {
          vorbild: "Vormachen", erklaerung: "Erklärung und Regel", wiederholung: "Wiederholung", anwendung: "Weitere Anwendung", alltag: "Für deinen Alltag"
        };
        const fr = e65VollerWeg
          ? (e65Plan.freiwillig || {})
          : {
              vorbild: ALLE_SCHRITTE.filter((x) => x.art === "vorbild").map((x) => x.id),
              erklaerung: ALLE_SCHRITTE.filter((x) => x.art === "merksatz").map((x) => x.id)
            };
        const gruppen = [];
        for (const kat of ["vorbild", "erklaerung", "wiederholung", "anwendung", "alltag"]) {
          const ids = Array.isArray(fr[kat]) ? fr[kat] : [];
          if (!ids.length) continue;
          const abschnitte = ids.map((sid) => {
            const s = ALLE_SCHRITTE.find((x) => x.id === sid);
            if (!s) return "";
            if (s.art === "entscheidung" && kat === "anwendung") {
              const kurzTitel = s.plan || (s.teil ? t(s.teil) : "Weitere Übung ausprobieren");
              return `<div class="v7-freiwillig-aktion"><p>${esc(kurzTitel)}</p><button type="button" class="zweit breit" data-tun="e65Freiwillig" data-schritt-id="${esc(s.id)}" data-kat="${esc(kat)}">Freiwillig ausprobieren</button></div>`;
            }
            if (s.art === "transfer" && s.alltagswahl && kat === "alltag") {
              return `<div class="v7-freiwillig-aktion"><p>${esc(textVon(s.lernbereich).join(" "))}</p><button type="button" class="zweit breit" data-tun="e65Freiwillig" data-schritt-id="${esc(s.id)}" data-kat="${esc(kat)}">Für deinen Alltag wählen</button></div>`;
            }
            const txt = s.art === "erinnern" && s.rueckblick
              ? alsText(s.rueckblick.unsicher || s.rueckblick.gewaehlt)
              : textVon(s.lernbereich).join(" ");
            return txt ? `<p>${esc(txt)}</p>` : "";
          }).filter(Boolean).join("");
          if (abschnitte) {
            gruppen.push(`<details class="v7-hilfe-gruppe" data-e65-kat="${esc(kat)}"><summary>${esc(katTitel[kat] || kat)}</summary>${abschnitte}</details>`);
          }
        }
        return {
          tipp: basisTipp,
          merksatz: ms && ms.lernbereich ? alsText(ms.lernbereich.text) : "",
          extraHtml: gruppen.join("")
        };
      }
      const vb = UMGEBUNG === "frei" ? ALLE_SCHRITTE.find((x) => x.art === "vorbild") : null;
      const vbText = vb && vb.lernbereich ? alsText(vb.lernbereich.text) : "";
      const tipp = [basisTipp, vbText ? "So macht es ein Vorbild: " + vbText : ""].filter(Boolean).join(" ");
      return { tipp, merksatz: ms && ms.lernbereich ? alsText(ms.lernbereich.text) : "" };
    }
    function stufeSetzen(s) {
      if (!STUFEN.includes(s) || s === stufe) return;
      const sc = aktiverScreen(), z = zst(sc.id), alt = z.qIdx, war = cur;
      stufe = s; baue();
      /* Gleiche Stelle nach dem Sprachwechsel: Vor der Frage zählt die Seite, danach der Abstand zur Frage (die Sätze sind je Stufe anders geteilt) */
      pages = (R[sc.art] || R.situation)(aktiverSchritt());
      P_[sc.id] = alt != null && war >= alt && z.qIdx != null ? z.qIdx + (war - alt) : war;
      render(false);
    }
    W.classList.remove("breit");
    render(false);

    return {
      schritte: SCREENS.map((s) => ({ id: s.id, art: s.art })),
      sichtbareSchritte: () => SCREENS.map((s, i) => ({ i, id: s.id, art: s.art })),
      stufe: stufeSetzen,
      neuAufbauen() { if (!entfernt) render(false); },
      springen(i) { if (i >= 0 && i < SCREENS.length) { P_[SCREENS[i].id] = 0; geheZu(i); } },
      zustand: () => {
        const zInfo = zustandsInfo();
        return { i: zInfo.i, v: cur, ansicht: cur, lese: true, stufe, umgebung: UMGEBUNG, kannZurueck: zInfo.kannZurueck, letzte: zInfo.letzte, gesperrt: zInfo.gesperrt };
      },
      oeffneFreiwillig,
      schliesseFreiwillig,
      sicherungsZustand: () => {
        const wahlObj = {};
        const ueObj = {};
        const alltagObj = {};
        Object.entries(st).forEach(([sid, z]) => {
          if (!z) return;
          if (z.auswahl != null) wahlObj[sid] = z.auswahl;
          if (z.letzte || z.beendet || (z.an && Object.keys(z.an).length)) {
            ueObj[sid] = { an: { ...(z.an || {}) }, letzte: z.letzte || null, beendet: !!z.beendet, danach: !!z.danach };
          }
          if (z.alltag) alltagObj[sid] = z.alltag;
        });
        return {
          schrittId: SCREENS[idx] ? SCREENS[idx].id : null,
          vorherUmgebung: UMGEBUNG,
          vorherPflichtIds: e65Plan ? e65Plan.pflicht.slice() : null,
          ansicht: cur,
          wahl: wahlObj,
          ueProSchritt: ueObj,
          alltag: alltagObj,
          erledigtIds: Array.from(erledigtIds),
          abgeschlosseneIds: Array.from(abgeschlosseneIds)
        };
      },
      vorleseText: () => W.innerText.replace(/\s+/g, " "),
      weiter, zurueck,
      vorlesenStopp: vstop,
      hilfe,
      entfernen() {
        entfernt = true;
        W.removeEventListener("click", klick);
        window.removeEventListener("resize", beiGroesse);
        cancelAnimationFrame(warteGroesse);
        W.classList.remove("satzweise", "eingebettet", "farben-seite", "breit");
        W.innerHTML = "";
      }
    };
  }

  g.SatzWeise = { lernweg, TEXTE: B };
})(window);
