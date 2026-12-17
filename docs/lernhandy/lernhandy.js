/* Lern-Handy – gemeinsamer Baustein
   Phase A (09.11.2026): Entwurf 5 als Baustein. Phase B (09.11.2026): gemeinsames Datenformat „lernhandy-1“.
   Gestaltung und Bedienung unverändert aus Entwurf 5 (berichte/lernhandy-2026-11-09/,
   GESTALTUNGSSYSTEM.md). Kein Framework, ein Browser-Global: LernHandy.

   Drei Teile:
   1. LernHandy.bausteine(ctx) – die Inhalte im Handy: Anruf, SMS, E-Mail, Chat, App-Seite,
      Merkzettel, Kontakt, Entscheidung, Rückmeldung; außen „Am Telefon hörst du:“.
   2. LernHandy.lernweg(opt)   – führt einen Lernweg im Format „lernhandy-1“ durch (FORMAT.md):
      Lernleiste, Lernbereich, Handy, Leiste unten, Hilfe, Vorlesen, zwei Darstellungen des Handys.
   3. LernHandy.pruefen(lw)    – prüft einen Lernweg auf das Format, bevor er gezeigt wird.

   Lerninhalt kommt immer über t() in der gewählten Sprachstufe (Text oder {leicht, einfach, standard}).
   Bedientext steht in T und ist in allen drei Stufen gleich (§2 A). NEU = für die Prüfgruppe (§13). */
(function (global) {
  "use strict";

  const FORMAT = "lernhandy-1";
  const STUFEN = ["leicht", "einfach", "standard"];
  function pkDa() { return global.PK?.VERSION === 2; }
  function lernstandHolen() {
    if (!pkDa()) return null;
    const z = global.PK.pruefe();
    if (z.status !== "ok" && z.status !== "ohneProfil") return null;
    return { id: z.id, ls: global.PK.lernstandLesen(z.id) };
  }
  function aktivLernstandSchluessel() {
    const h = lernstandHolen();
    return h ? (h.id ? "lernstand::" + h.id : "lernstand") : null;
  }
  const T = {
    eingehend: "Eingehender Anruf", ausgehend: "Ausgehender Anruf", sms: "SMS", email: "E-Mail",
    gut: "Das ist eine gute Entscheidung.", guterWeg: "Das ist ein guter Weg.", problem: "Diese Entscheidung kann ein Problem verursachen.",
    vorsichtig: "Du bist vorsichtig.", auch: "Das geht auch", hilftNochNicht: "Das hilft hier noch nicht.",
    fehltNochEtwas: "Hier fehlt noch etwas.", mehrAlsNoetig: "Das ist mehr als nötig.",
    mehrereWege: "Hier gibt es mehrere gute Wege.", nochEinWeg: "Noch ein guter Weg:",
    vorbild: { tilda: "So macht es Tilda:", alex: "So macht es Alex:" }, selbst: "Du übst selbst:", meinung: "Deine Meinung", keinRichtig: "Hier gibt es kein Richtig und kein Falsch.",
    nehmen: "Das nehme ich", nochmal: "Nochmal versuchen", nochmalUeben: "Nochmal üben", zumHandy: "Zurück zum Handy", nachfragen: "Selbst nachfragen", zusehen: { tilda: "Tilda zusehen", alex: "Alex zusehen" },
    deineRegel: "Deine Regel:", merksatzAnsehen: "Den Merksatz noch einmal ansehen", istPassiert: "Ist es schon passiert?", fertig: "Zur Startseite",
    weiter: "Weiter", zurueck: "Zurück", beenden: "Beenden", vorlesen: "Vorlesen", hilfe: "Hilfe", hilfeZurAufgabe: "Hilfe zur Aufgabe", schliessen: "Schließen", schritt: "Schritt",
    handyName: "Übungs-Handy", lernen: "Lernen", knoepfe: "Knöpfe im Handy", leisteUnten: "Weiter und zurück",
    /* NEU: */ amTelefon: "Am Telefon hörst du:", etwasSagen: "Etwas sagen", deineAntwort: "Deine Antwort:", warum: "Warum?",
    anrufBeendet: "Anruf beendet", merkzettel: "Merkzettel", neuerKontakt: "Neuer Kontakt", kontaktName: "Name", kontaktNummer: "Nummer",
    situation: "Situation nochmal ansehen", blockieren: "Nummer blockieren", nichtAntworten: "Nicht antworten", pruefen: "Kontakt prüfen", zumChat: "Zurück zum Chat",
    schalterAn: "An", schalterAus: "Aus", erlauben: "Erlauben", nichtErlauben: "Nicht erlauben", melden: "Melden", blockierenUndMelden: "Blockieren und Melden",
    appOeffnen: "App selbst öffnen", linkPruefen: "Link prüfen", perspektiveEigen: "Meine Ansicht", perspektiveFremd: "Was Fremde sehen",
    auftrag: "Eine Sache für heute:", mailFakeBanner: "Übungs-Postfach · Nicht echt · Keine echten E-Mails",
    dasMerkeIchMir: "Das merke ich mir", fuerHeuteAufhoeren: "Für heute aufhören", nochEineLage: "Noch eine Lage",
    nochEineLageAusprobieren: "Noch eine Lage ausprobieren",
    /* F5 §3 und §5: Lernumgebungen und „Den anderen Weg ansehen“ (für die Prüfgruppe vorgemerkt, §13) */
    zeigtEsDir: "{figur} zeigt es dir. Dann machst du es selbst.",
    brauchtRat: "{figur} braucht deinen Rat.",
    allein: "Jetzt machst du es allein.",
    andererWeg: "Den anderen Weg ansehen",
    andereWege: "Andere Wege ansehen",
    duUebst: "Du übst:",
    nurEinBlick: "Das ist nur ein Blick. Es zählt nicht.",
    zurueckZurUebung: "Zurück zur Übung",
    hilfeUndSchritte: "Hilfe und weitere Schritte",
    hilfeBeiAufgabe: "Hilfe bei dieser Aufgabe",
    zurueckZumSchritt: "Zurück zum Schritt",
    tippZurAufgabe: "Tipp zur Aufgabe"
  };

  /* E65-Schrittzuordnung für das Referenzthema WhatsApp (V170, 07.12.2026).
     Eine gemeinsame Datenquelle für Standardansicht, „Ein Satz pro Seite.“ und Strukturprüfung.
     Status der konkreten Schrittzuordnung je Lernweg: Arbeitsfassung bis zur persönlichen
     Abnahme und Prüfgruppen-Erprobung (§13). Alle übrigen 31 Lernwege bleiben unberührt. */
  const E65_KATEGORIE_TITEL = {
    vorbild: "Vormachen",
    erklaerung: "Erklärung und Regel",
    wiederholung: "Wiederholung",
    anwendung: "Weitere Anwendung",
    alltag: "Für deinen Alltag"
  };
  const E65_WECHSEL_HINWEIS = {
    leicht: "Du lernst jetzt auf eine andere Art. Es geht beim nächsten passenden Schritt weiter.",
    einfach: "Deine Lern-Einstellung hat gewechselt. Es geht beim nächsten passenden Schritt weiter.",
    standard: "Die Lernumgebung wurde gewechselt. Du machst beim nächsten passenden Schritt weiter."
  };
  const E65_LERNWEG_PLAENE = {
    ge1: {
      status: "Arbeitsfassung",
      gefuehrt: {
        pflicht: ["s0-einstieg", "s3-vormachen", "s1-erleben", "s4-ausprobieren", "s2-verstehen", "s5-anna", "s6-instagram"],
        freiwillig: {
          anwendung: ["s7-tiktok"],
          wiederholung: ["s8-wiederholen"],
          alltag: ["s9-transfer"]
        },
        tippOffen: true,
        hinweisEingeklappt: false
      },
      unterstuetzt: {
        pflicht: ["s1-erleben", "s4-ausprobieren", "s2-verstehen", "s5-anna", "s6-instagram"],
        freiwillig: {
          vorbild: ["s3-vormachen"],
          erklaerung: ["s0-einstieg"],
          anwendung: ["s7-tiktok"],
          wiederholung: ["s8-wiederholen"],
          alltag: ["s9-transfer"]
        },
        tippOffen: false,
        hinweisEingeklappt: false
      },
      frei: {
        pflicht: ["s4-ausprobieren", "s5-anna", "s6-instagram"],
        freiwillig: {
          vorbild: ["s3-vormachen"],
          erklaerung: ["s0-einstieg", "s2-verstehen", "s1-erleben"],
          anwendung: ["s7-tiktok"],
          wiederholung: ["s8-wiederholen"],
          alltag: ["s9-transfer"]
        },
        tippOffen: false,
        hinweisEingeklappt: true
      }
    },
    wa2: {
      status: "Arbeitsfassung",
      sicherheitsHinweisSchritt: "s9-transfer",
      sicherheitsZielSchritt: "s7-neu",
      gefuehrt: {
        pflicht: ["s2-verstehen", "s3-vorbild", "s1-erleben", "s4-merksatz", "s5-1", "s5-2", "s5-3", "s6-uebung", "s7-neu"],
        freiwillig: {
          wiederholung: ["s8-erinnern"],
          alltag: ["s9-transfer"]
        },
        tippOffen: true,
        hinweisEingeklappt: false
      },
      unterstuetzt: {
        pflicht: ["s1-erleben", "s5-1", "s5-2", "s5-3", "s6-uebung", "s4-merksatz", "s7-neu"],
        freiwillig: {
          vorbild: ["s3-vorbild"],
          erklaerung: ["s2-verstehen"],
          wiederholung: ["s8-erinnern"],
          alltag: ["s9-transfer"]
        },
        tippOffen: false,
        hinweisEingeklappt: false
      },
      frei: {
        pflicht: ["s6-uebung", "s5-2", "s5-3", "s7-neu"],
        freiwillig: {
          vorbild: ["s3-vorbild"],
          erklaerung: ["s2-verstehen", "s4-merksatz", "s1-erleben"],
          anwendung: ["s5-1"],
          wiederholung: ["s8-erinnern"],
          alltag: ["s9-transfer"]
        },
        tippOffen: false,
        hinweisEingeklappt: true
      }
    },
    wa3: {
      status: "Arbeitsfassung",
      gefuehrt: {
        pflicht: ["s1", "s2", "s3b-mitmachen", "s4", "s3", "s5"],
        freiwillig: {
          alltag: ["auftrag"]
        },
        tippOffen: true,
        hinweisEingeklappt: false
      },
      unterstuetzt: {
        pflicht: ["s1", "s4", "s3", "s5"],
        freiwillig: {
          vorbild: ["s2"],
          anwendung: ["s3b-mitmachen"],
          alltag: ["auftrag"]
        },
        tippOffen: false,
        hinweisEingeklappt: false
      },
      frei: {
        pflicht: ["s4", "s5"],
        freiwillig: {
          vorbild: ["s2"],
          erklaerung: ["s1", "s3"],
          anwendung: ["s3b-mitmachen"],
          alltag: ["auftrag"]
        },
        tippOffen: false,
        hinweisEingeklappt: true
      }
    }
  };

  /* Die drei Referenzen behalten ihre redaktionell festgelegte Reihenfolge.
     Die anderen regulären Wege verwenden dieselben Lernphasen und stabile Schritt-IDs. */
  function e65PlanFuer(weg) {
    if (Object.hasOwn(E65_LERNWEG_PLAENE, weg.id)) return E65_LERNWEG_PLAENE[weg.id];
    if (!global.KURZWEGE || !Object.hasOwn(global.KURZWEGE, weg.id)) return null;
    const nachArt = (...arten) => weg.schritte.filter(s => arten.includes(s.art)).map(s => s.id);
    const lage = nachArt("situation");
    const vorbild = nachArt("vorbild");
    const regel = nachArt("merksatz");
    const handlung = nachArt("uebung");
    const alltag = nachArt("transfer");
    const entscheidungen = nachArt("entscheidung");
    const ersteUebung = weg.schritte.findIndex(s => s.art === "uebung");
    const davor = weg.schritte.slice(0, ersteUebung).filter(s => s.art === "entscheidung").map(s => s.id);
    const anwendung = entscheidungen.filter(id => !davor.includes(id));
    const gruppen = { vorbild, erklaerung: [...lage, ...regel], wiederholung: nachArt("erinnern"), anwendung: entscheidungen, alltag };
    const plan = (pflicht, tippOffen, hinweisEingeklappt) => ({
      pflicht, tippOffen, hinweisEingeklappt,
      freiwillig: Object.fromEntries(Object.entries(gruppen).map(([kat, ids]) => [kat, ids.filter(id => !pflicht.includes(id))]))
    });
    return {
      gefuehrt: plan([...lage, ...vorbild, ...regel, ...davor, ...handlung, ...anwendung, ...alltag], true, false),
      unterstuetzt: plan([...lage, ...handlung, ...regel, ...anwendung, ...alltag], false, false),
      frei: plan([...handlung, ...anwendung, ...alltag], false, true)
    };
  }

  function e65MerkstandUebernehmen(schritte, folge, zielId, erledigt) {
    const pos = folge.findIndex(i => schritte[i]?.id === zielId);
    for (const i of folge.slice(0, Math.max(0, pos))) {
      const id = schritte[i].id;
      if (id !== "anwendung" && id !== "s0-lage") erledigt.add(id);
    }
  }

  function e65WechselSchritt(alleSchritte, folgeIndices, zielSchrittId, erledigtSet, vorherPflichtIds) {
    if (!Array.isArray(folgeIndices) || !folgeIndices.length) return { index: 0, gewechselt: false };
    if (!zielSchrittId) return { index: folgeIndices[0], gewechselt: false };
    const direkter = folgeIndices.find((idx) => alleSchritte[idx] && alleSchritte[idx].id === zielSchrittId);
    if (direkter !== undefined) return { index: direkter, gewechselt: false };

    const erledigt = erledigtSet instanceof Set ? erledigtSet : new Set(Array.isArray(erledigtSet) ? erledigtSet : []);
    const zielAllePos = alleSchritte.findIndex((s) => s && s.id === zielSchrittId);
    const vorherListe = Array.isArray(vorherPflichtIds) ? vorherPflichtIds : [];
    const zielVorherPos = vorherListe.indexOf(zielSchrittId);

    if (zielVorherPos >= 0) {
      for (let p = zielVorherPos + 1; p < vorherListe.length; p++) {
        const kandidatId = vorherListe[p];
        const kandidatIdx = folgeIndices.find((idx) => alleSchritte[idx] && alleSchritte[idx].id === kandidatId);
        if (kandidatIdx !== undefined && !erledigt.has(kandidatId)) {
          return { index: kandidatIdx, gewechselt: true };
        }
      }
    }
    if (zielAllePos >= 0) {
      const nachher = folgeIndices.find((idx) => idx > zielAllePos && alleSchritte[idx] && !erledigt.has(alleSchritte[idx].id));
      if (nachher !== undefined) return { index: nachher, gewechselt: true };
    }
    const ersterOffener = folgeIndices.find((idx) => alleSchritte[idx] && !erledigt.has(alleSchritte[idx].id));
    if (ersterOffener !== undefined) return { index: ersterOffener, gewechselt: true };
    return { index: folgeIndices[folgeIndices.length - 1], gewechselt: true };
  }
  /* Überschriften zum Aufklappen im Lernbereich (Bedientext, Schlüssel im Datenformat) */
  const AUFKLAPPEN = { istPassiert: T.istPassiert };
  /* Anruf-Knöpfe: weiches Trennzeichen nur an der Silbengrenze; Name für Vorleseprogramme ohne Zeichen */
  const KNOPF = { auflegen: "Auflegen", lautsprecher: "Laut­sprecher", tastatur: "Tastatur", stumm: "Stumm" };
  const KNOPF_NAME = { auflegen: "Auflegen", lautsprecher: "Lautsprecher", tastatur: "Tastatur", stumm: "Stumm" };
  const UMSCHALTER = ["lautsprecher", "stumm"];

  /* Freigegebene Szenen aus dem Bibliothekskatalog; Entwürfe bleiben im privaten Bauordner. */
  const SCENE_ALT = {
    "lernhandy-yt2-v216": "Alex schaut ein Video und überlegt. Groß daneben: das Video mit einer Werbung für Kopfhörer.",
    "lernhandy-h2-v216": "Alex schaut verwundert auf sein Handy. Tilda schaut zu ihm. Groß daneben: drei neue Nachrichten.",
    "lernhandy-fn2-v216": "Tilda liest eine Nachricht und überlegt. Groß daneben: die Nachricht.",
    "lernhandy-sc3-v216": "Tilda liest eine Nachricht und überlegt. Groß daneben: ein Kontakt und eine Nachricht mit einer Kamera.",
    "lernhandy-fb3-v216": "Tilda liest eine Nachricht und überlegt. Groß daneben: ein Euro-Zeichen und ein Link.",
    "lernhandy-fn1-v216": "Tilda liest eine Nachricht und überlegt. Groß daneben: eine Nachricht mit Geld.",
    "lernhandy-be1-v216": "Alex überlegt vor seinem Handy. Groß daneben: ein Anruf ohne Namen mit einem grünen und einem roten Hörer.",
    "anruf-selbst-v201": "Tilda telefoniert ruhig. Alex sitzt neben ihr. Groß daneben ist ein Telefon-Hörer.",
    "anruf-druck-v201": "Tilda telefoniert und schaut besorgt. Alex ist bei ihr. Groß daneben ist ein Anruf mit Ton-Wellen.",
    "wer-darf-sehen-v201": "Alex stellt ein, wer sein Foto sehen darf. Groß daneben sind drei Möglichkeiten.",
    "anmelde-code-v201": "Tilda hat einen Code auf ihrem Handy. Eine fremde Person schreibt ihr. Alex schaut mit.",
    "nachricht-link-v201": "Alex liest eine Nachricht über ein Paket. Darin ist ein Link. Er überlegt.",
    "unbekannte-nachricht-v201": "Tilda sieht eine Nachricht von einer unbekannten Person und überlegt. Alex schaut mit.",
    "bezahlwege-v201": "Tilda sieht auf dem Handy drei Wege zum Bezahlen. Sie hält eine Karte. Alex schaut mit.",
    "video-ansehen-v201": "Alex und Tilda sehen zusammen ein Video. Sie sehen genau hin.",
    "trend-video-v201": "Alex zeigt Tilda ein Tanz-Video. Tilda überlegt.",
    "chat-nachricht-v201": "Tilda zeigt Alex eine Nachricht aus einem Chat. Alex überlegt.",
    "standort-frage-v201": "Tilda wird gefragt, ob sie ihren Standort teilt. Alex schaut mit.",
    "foto-mit-brief-v201": "Tilda will ein Foto senden. Auf dem Foto liegt hinten ein Brief.",
    "online-einkauf-lieferung-entwurf-v1": "Alex sieht auf dem Handy Schuhe und ein Paket.",
    "alex-tilda-unbekannt-innehalten-entwurf-v2": "Tilda sieht eine Nachricht von einer unbekannten Person und überlegt. Alex schaut mit.",
    "tt1-entwurf-v1": "Alex hält ein Handy mit drei Videos und überlegt.",
    "be3-v2": "Tilda liest an einem Tisch mit Büchern eine Nachricht auf dem Handy.",
    "ig1-v2": "Tilda ändert Einstellungen in ihrem Handy.",
    "ds2-v2": "Alex tippt auf Einstellungen in seinem Handy.",
    "facebook-anfragen-entwurf-v1": "Tilda sieht eine Freundschafts-Anfrage auf dem Handy und überlegt. Alex schaut mit.",
    "lernhandy-be2-geldgewinn-v2": "Tilda liest auf dem Handy eine E-Mail. Die Lupenansicht zeigt einen Briefumschlag und Geldscheine.",
    "lernhandy-h1-nachricht-haengt-v1": "Alex schaut auf sein Handy. Die Lupe zeigt eine Nachricht und eine Uhr.",
    "lernhandy-ig2-vor-dem-teilen-fragen-v1": "Tilda hält Alex das Handy mit ihrem gemeinsamen Foto hin und fragt ihn etwas.",
    "lernhandy-ek1-shop-ansehen-v1": "Tilda schaut auf ein Schuhangebot auf ihrem Handy.",
    "lernhandy-be1-anruf-v3": "Alex betrachtet sein klingelndes Handy.",
    "lernhandy-tt3-pause-v2": "Tildas Handy liegt auf dem Tisch. Daneben ist ein Pause-Zeichen zu sehen.",
    "betrug-abo": "Tilda schaut auf ihr Handy. Daneben sind Puzzle-Teile und ein Achtung-Zeichen.",
    "betrug-gewinn": "Eine Nachricht verspricht Tilda einen Gewinn.",
    "betrug-grundwissen": "Tilda bekommt eine falsche E-Mail. Daneben ein Warnzeichen.",
    "betrug-hallo-mama": "Eine fremde Nummer bittet Tilda um Geld und sagt: Ich bin dein Kind.",
    "betrug-hilfe": "Tilda ruft bei der Bank an. Alex ist bei ihr.",
    "betrug-liebe": "Eine Person im Internet verspricht Tilda Liebe und fragt nach Geld.",
    "betrug-paket": "Tilda bekommt eine falsche Nachricht zu einem Paket.",
    "betrug-schockanruf": "Ein Anruf macht Tilda Angst. Alex hilft ihr, ruhig zu bleiben.",
    "betrug-schutz": "Tilda und Alex schützen das Handy. Daneben ein Schild mit Schloss.",
    "betrug-tricks": "Tilda soll Geld für ein Paket zahlen. Sie macht Stopp.",
    "datenschutz-daten-anfrage": "Eine Nachricht fragt nach Tildas privaten Daten.",
    "datenschutz-passwort": "Tilda schützt ihr Handy. Daneben ein Schloss.",
    "datenschutz-private-daten": "Alex und Tilda sehen sich eine Karte mit persönlichen Daten an. Daneben ist ein Schloss.",
    "einkaufen-achtung": "Ein Angebot drängt: nur heute. Tilda bleibt ruhig.",
    "einkaufen-bezahlen": "Tilda bezahlt sicher. Daneben ein Schloss.",
    "einkaufen-hilfe": "Alex und Tilda schicken ein Paket zurück.",
    "einkaufen-shop": "Tilda prüft einen Online-Shop.",
    "facebook-anfragen": "Eine fremde Person will Freund werden. Alex und Tilda prüfen das.",
    "facebook-beitrag": "Alex prüft vor dem Veröffentlichen eines Beitrags, wer ihn sehen kann.",
    "facebook-einstellungen": "Tilda stellt ein, wer ihre Sachen sehen darf.",
    "facebook-profil": "Tilda schaut ihr eigenes Profil an.",
    "fakes-bilder": "Tilda prüft ein Bild mit der Lupe.",
    "fakes-pruefen": "Alex und Tilda prüfen eine Nachricht auf zwei Geräten.",
    "fakes-stimmen": "Alex und Tilda halten ein Handy. Tilda schaut besorgt.",
    "hilfe-beweise": "Alex und Tilda machen ein Bild vom Bildschirm.",
    "hilfe-handlungsplan": "Alex und Tilda zeigen auf einen Plan mit drei Schritten.",
    "hilfe-stress": "Tilda hält ihr Handy mit einem Pause-Zeichen und denkt nach. Alex steht ruhig neben ihr.",
    "hilfe-unterstuetzung": "Alex hört Tilda zu. Er hilft ihr.",
    "instagram-bearbeitet": "Tilda und Alex vergleichen zwei Fotos. Eines ist bearbeitet.",
    "instagram-story": "Tilda filmt eine kurze Story.",
    "ki-antwort-pruefen": "Alex und Tilda prüfen eine Antwort von der KI nach.",
    "ki-chatbot": "Tilda schreibt mit einem Chatbot.",
    "ki-fehler": "Alex prüft eine Antwort vom Chatbot nach.",
    "snapchat-bilder": "Ein Bild soll verschwinden. Aber man kann ein Bildschirmfoto machen.",
    "snapchat-private-bilder": "Tilda sagt ruhig Nein zu einer Bild-Anfrage.",
    "szene-fotos": "Tilda tippt auf ihr Handy. Daneben ist ein Foto mit einem Pfeil zum Senden.",
    "szene-gefuehle": "Tilda ist traurig. Alex hört zu. Er legt die Hand auf ihre Schulter.",
    "szene-grundwissen": "Alex erklärt Tilda etwas am Tablet.",
    "szene-handlungsplan": "Alex und Tilda sitzen am Tisch. Die Handys liegen weg. Sie machen einen Plan.",
    "szene-hilfe-holen": "Tilda zeigt Alex eine Nachricht. Sie fragt nach Hilfe.",
    "szene-ki-echt": "Alex und Tilda halten ein Tablet. Daneben sind ein Video, ein Roboter und ein Frage-Zeichen.",
    "szene-kommentare": "Tilda sieht auf ihr Handy. Alex zeigt darauf.",
    "szene-merken": "Alex und Tilda halten eine Karte mit einer Glühbirne hoch.",
    "szene-private-nachrichten": "Eine fremde Person schreibt Tilda. Alex hebt die Hand: Erst warten.",
    "szene-standort": "Tilda schaltet auf dem Handy den Standort aus.",
    "szene-stress": "Tilda bekommt eine Nachricht. Sie ist angespannt. Alex steht ruhig neben ihr.",
    "tiktok-aehnliche-videos": "Alex zeigt: Die App zeigt immer ähnliche Videos.",
    "tiktok-trends": "Alex hält ein Handy. Tilda überlegt. Daneben sind ein Video und ein Achtung-Zeichen.",
    "tiktok-video-posten": "Tilda prüft ein Video, bevor sie es in der Video-App teilt.",
    "whatsapp-code": "Alex hält ein Handy und hebt die Hand. Tilda zeigt auf das Handy. Daneben sind ein Zahlen-Feld und ein Schloss.",
    "whatsapp-fremde-nummer": "Eine fremde Nummer schreibt Tilda. Sie überlegt.",
    "whatsapp-gruppen": "Viele Nachrichten in einer Gruppe. Tilda verlässt die Gruppe.",
    "whatsapp-links": "In einer Nachricht ist ein Link. Alex hebt warnend die Hand.",
    "youtube-mutproben": "Ein Video zeigt eine gefährliche Mutprobe. Alex und Tilda sagen Nein.",
    "youtube-pausen": "Tilda schaltet das automatische Weiterspielen aus. Daneben eine Uhr.",
    "youtube-werbung": "Alex zeigt auf Werbung in einem Video."
};

  /* Die Ersatzszenen tragen keine zusätzlichen Bewertungszeichen. */

  /* Themen-Piktogramme und Namen für Orientierung und neutrale Platzhalter */
  const THEMA_PIKTO = {
    datenschutz: "lock", whatsapp: "message", facebook: "people",
    instagram: "photo", youtube: "video", snapchat: "message",
    tiktok: "video", hilfe: "help", ki: "ki",
    fakes: "fake", betrug: "betrug", einkaufen: "einkaufen"
  };

  const THEMEN_NAMEN = {
    datenschutz: "Meine Daten schützen", whatsapp: "Nachrichten und Chats", facebook: "Soziale Netzwerke",
    instagram: "Fotos und Beiträge teilen", youtube: "Videos suchen und ansehen", snapchat: "Private Bilder und Nachrichten",
    tiktok: "Kurze Videos und Empfehlungen", hilfe: "Probleme lösen und Hilfe finden", ki: "Künstliche Intelligenz nutzen",
    fakes: "Fake News & Fakes", betrug: "Betrug erkennen und vermeiden", einkaufen: "Sicher einkaufen und bezahlen"
  };

  /* Zuordnung der Einstiegsszenen nach PROJEKTREGELN §11.
     Einheiten ohne passendes Motiv zeigen einen neutralen Platzhalter. */
  const SZENEN_MAP = {
    ds1: "datenschutz-private-daten",
    ds2: "wer-darf-sehen-v201",
    ge1: "unbekannte-nachricht-v201",
    wa2: "nachricht-link-v201",
    wa3: "anmelde-code-v201",
    fb1: "wer-darf-sehen-v201",
    fb2: "facebook-anfragen-entwurf-v1",
    fb3: "lernhandy-fb3-v216",
    ig1: "ig1-v2",
    ig2: "lernhandy-ig2-vor-dem-teilen-fragen-v1",
    yt1: "video-ansehen-v201",
    yt2: "lernhandy-yt2-v216",
    yt3: "lernhandy-tt3-pause-v2",
    sc1: "foto-mit-brief-v201",
    sc2: "standort-frage-v201",
    sc3: "lernhandy-sc3-v216",
    tt1: "tt1-entwurf-v1",
    tt2: "trend-video-v201",
    tt3: "lernhandy-tt3-pause-v2",
    h1: "lernhandy-h1-nachricht-haengt-v1",
    h2: "lernhandy-h2-v216",
    h3: "anruf-selbst-v201",
    ki1: "chat-nachricht-v201",
    ki2: "ki-chatbot",
    ki3: "anruf-druck-v201",
    fn1: "lernhandy-fn1-v216",
    fn2: "lernhandy-fn2-v216",
    fn3: null, /* Platzhalter: Thema Fake News */
    be1: "lernhandy-be1-v216",
    be2: "lernhandy-be2-geldgewinn-v2",
    be3: "be3-v2",
    ek1: "lernhandy-ek1-shop-ansehen-v1",
    ek2: "bezahlwege-v201",
    ek3: "online-einkauf-lieferung-entwurf-v1",
    "ek-post1": "online-einkauf-lieferung-entwurf-v1",
  };

  /* Bestätigte Einstiegsmotive. Ausschnitte beziehen sich auf das 1254-px-Original. */
  const SZENEN_AUSSCHNITTE = {
    "lernhandy-be2-geldgewinn-v2": [63, 48, 1158],
    "lernhandy-h1-nachricht-haengt-v1": [245, 43, 800],
    "lernhandy-ig2-vor-dem-teilen-fragen-v1": [250, 50, 750],
    "lernhandy-ek1-shop-ansehen-v1": [235, 52, 800],
    "lernhandy-tt3-pause-v2": [75, 136, 1110],
    "lernhandy-be1-anruf-v3": [0, 0, 1254]
  };

  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function postfachOhneBild(weg) {
    return weg.id !== "ek-post1" && weg.quelle === "docs/lernhandy/postfach-daten.js";
  }

  function szeneVon(weg, schritt) {
    return schritt?.szene || weg.szene || (Object.hasOwn(SZENEN_MAP, weg.id) ? SZENEN_MAP[weg.id] : null);
  }

  function einstiegsbild(weg, basis, optionen = {}) {
    if (postfachOhneBild(weg)) return "";
    const szene = Object.hasOwn(optionen, "szene") ? optionen.szene : szeneVon(weg);
    const alt = SCENE_ALT[szene];
    if (!alt) return "";
    const src = `${basis}scenes/${szene}.webp`;
    if (!global.BildMedien) return `<img class="lh-szene-bild" src="${esc(src)}" alt="${esc(alt)}" width="104" height="104">`;
    const art = optionen.kompakt ? "lernmedium--kompakt" : "lernmedium--handy";
    const ausschnitt = weg.id === "ki2" && szene === SZENEN_MAP.ki2
      ? [15, 5, 1215] : SZENEN_AUSSCHNITTE[szene];
    const bildAlt = weg.id === "ki2" && szene === SZENEN_MAP.ki2
      ? "Alex und Tilda schauen auf ein Handy. In der Lupenansicht erscheint ein Chatbot." : alt;
    if (!ausschnitt) return global.BildMedien.bild({ src, alt: bildAlt, art });
    const [x, y, seite] = ausschnitt;
    const stil = `--bild-breite:${125400 / seite}%;--bild-links:${-100 * x / seite}%;--bild-oben:${-100 * y / seite}%`;
    const inhalt = `<span class="lernmedium-ausschnitt" style="${stil}"><img src="${esc(src)}" alt="${esc(bildAlt)}"></span>`;
    return global.BildMedien.bild({ src, alt: bildAlt, art, inhalt });
  }

  /* ================= 1. Bausteine im Handy =================
     ctx = { stufe: "leicht"|"einfach"|"standard", piktogramme: "Pfad/zu/pictograms/" } */
  function bausteine(ctx) {
    const t = (x) => x == null ? "" : typeof x === "string" || Array.isArray(x) ? x : (x[ctx.stufe] ?? x.leicht ?? "");
    const tx = (x) => esc(t(x));
    const pikto = (k) => `<img class="pikto" src="${ctx.piktogramme}${k}.svg" alt="" aria-hidden="true">`;
    const knopf = (tun, text, cls = "zweit") => `<button type="button" class="${cls}" data-tun="${tun}">${esc(text)}</button>`;
    const appKachel = (tunId, iconKey, label, badge, untertitel = "", aria = "") => `<button type="button" class="lh-chatnav-app" data-tun="${tunId}"${aria ? ` aria-label="${esc(aria)}"` : ""}>${pikto(iconKey)}<span>${esc(label)}</span>${untertitel ? `<span class="lh-sim-untertitel">${esc(untertitel)}</span>` : ""}${badge ? `<span class="lh-chatnav-neu">${esc(badge)}</span>` : ""}</button>`;
    const istWenig = () => {
      try {
        const einstellungen = typeof ctx.lernEinstellungen === "function" ? ctx.lernEinstellungen() : null;
        if (einstellungen && ["wenig", "mehr"].includes(einstellungen.menge)) return einstellungen.menge === "wenig";
        return !!(global.SoLerneIch && typeof global.SoLerneIch.getState === "function" && global.SoLerneIch.getState().menge === "wenig");
      } catch (e) { return false; }
    };
    const knoepfeFuer = (el, opt = {}) => {
      const alle = opt.knoepfe ?? el.knoepfe ?? [];
      if (!opt.aktiv || !istWenig() || !Array.isArray(el.wenig) || !el.wenig.length) return alle;
      const gef = alle.filter((k) => {
        const id = typeof k === "string" ? k : k.id;
        return id === "sagen" || el.wenig.includes(id);
      });
      return gef.length ? gef : alle;
    };
    const knoepfeHtml = (el, opt = {}, cfg = {}) => {
      const kn = knoepfeFuer(el, opt);
      if (!kn.length) return "";
      const extraCls = cfg.extraCls ? ` ${cfg.extraCls}` : "";
      const rotIds = cfg.rotIds || [];
      return `<div class="chat-knoepfe">` + kn.map((k) => {
        const id = typeof k === "string" ? k : k.id;
        const text = typeof k === "string" ? (T[id] || id) : t(k.text);
        const antwort = opt.aktiv && opt.antworten && Object.prototype.hasOwnProperty.call(opt.antworten, id);
        const stil = antwort ? "" : ((typeof k === "object" && k.stil) ? k.stil : (rotIds.includes(id) ? "rot" : ""));
        const getippt = (opt.an && opt.an[id]) || (el.getippt === id) ? " ist-getippt" : "";
        const symbol = !antwort && cfg.symbol ? cfg.symbol(id) : "";
        return opt.aktiv
          ? `<button type="button" class="chat-knopf${extraCls} ${stil}${getippt}" data-tun="${id}">${symbol}${esc(text)}</button>`
          : `<button type="button" class="chat-knopf${extraCls} ${stil}${getippt}" disabled>${symbol}${esc(text)}</button>`;
      }).join("") + `</div>`;
    };
    const symStandard = (id) => id === "blockieren" ? pikto("block") : id === "melden" ? pikto("report") : "";
    const symProfil = (id) => id === "blockieren" ? pikto("block") : id === "melden" ? pikto("report") : (id === "bestaetigen" || id === "annehmen") ? pikto("check") : (id === "ablehnen" || id === "entfernen") ? pikto("no") : "";

    /* Anruf: Hörer, Art des Anrufs, Name, Nummer; Knöpfe ausgegraut (Szene) oder bedienbar (opt.aktiv) */
    function anruf(el, opt = {}) {
      const art = opt.beendet ? T.anrufBeendet : el.richtung === "ausgehend" ? T.ausgehend : T.eingehend;
      const nr = el.piktogramm ? `<p class="nummer">${pikto(el.piktogramm.key)}<span>${tx(el.piktogramm.beschriftung)}</span></p>` : el.nummer ? `<p class="nummer">${tx(el.nummer)}</p>` : "";
      let h = `<div class="anruf-kopf${opt.kompakt ? " kompakt" : ""}"><span class="rund" aria-hidden="true">${pikto("anruf")}</span><p class="art">${esc(art)}</p><p class="name">${tx(el.von)}</p>${opt.kompakt ? "" : nr}</div>`;
      const kn = knoepfeFuer(el, opt);
      if (kn.length && !opt.beendet) {
        h += `<div class="anruf-knoepfe" role="group" aria-label="${esc(T.knoepfe)}">${kn.map((k) => {
          if (k === "sagen") return `<button type="button" class="anruf-knopf breit" data-tun="sagen">${esc(T.etwasSagen)}</button>`;
          const rot = k === "auflegen" ? " rot" : "";
          const inhalt = k === "auflegen" ? `${pikto("no")}<span>${KNOPF[k]}</span>` : KNOPF[k];
          if (opt.aktiv) return `<button type="button" class="anruf-knopf${rot}" data-tun="${k}" aria-label="${KNOPF_NAME[k]}"${UMSCHALTER.includes(k) ? ` aria-pressed="${!!(opt.an && opt.an[k])}"` : ""}>${inhalt}</button>`;
          return `<button type="button" class="anruf-knopf${rot}${el.getippt === k ? " ist-getippt" : ""}" disabled aria-label="${KNOPF_NAME[k]}">${inhalt}</button>`;
        }).join("")}</div>`;
      }
      return h;
    }
    /* SMS und E-Mail: Mitteilung mit Symbol, steht immer oben. Chat: Blase mit Absender */
    const istMitteilung = (el) => el.typ === "sms" || el.typ === "email";
    /* Schaltflächen wie im Chat, damit Übungen mit SMS oder E-Mail abschließbar sind (BE2, BE3; 12.11.2026).
       Ohne Farbe aus dem Baustein: Die Farbe darf die Lösung nicht verraten (§4a Punkt 3). */
    const knoepfeUnten = (el, opt = {}) => knoepfeHtml(el, opt, {});
    const mitteilung = (el, opt = {}) => `<div class="mitteilung"><p class="von">${pikto(el.typ === "email" ? "mail" : "message")}<span>${esc(el.typ === "email" ? T.email : T.sms)}</span></p><p>${tx(el.text)}</p>${knoepfeUnten(el, opt)}</div>`;
    /* Navigierbare Smartphone-Simulation: gemeinsame Engine für GE1, WA2 und WA3.
       Die Navigation verändert nur den sichtbaren Übungszustand im RAM (keine Bewertung,
       keine Speicherung, kein Zugriff auf echte Kontakte oder Nachrichten). */
    const chatNavigationModus = (el) => (el && typeof el.navigierbar === "string") ? el.navigierbar : (el && el.navigierbar ? "ge1" : "");
    const chatNavigationStartAnsicht = (el) => (el && el.startAnsicht) || (!el || chatNavigationModus(el) === "ge1" ? "start" : "chat");
    const chatNavigationAnsicht = (an, el) => {
      const aktuelleAnsicht = an?.chatAnsicht;
      return aktuelleAnsicht && (!el?.appAnsichten || Object.hasOwn(el.appAnsichten, aktuelleAnsicht))
        ? aktuelleAnsicht
        : chatNavigationStartAnsicht(el);
    };
    const CHATNAV_WEGE = {
      ge1: {
        start: { "chatnav-app": "liste", "chatnav-kontakte": "kontakte", "chatnav-telefon": "telefon", "chatnav-einstellungen": "einstellungen" },
        kontakte: { "chatnav-start": "start" },
        telefon: { "chatnav-start": "start" },
        einstellungen: { "chatnav-start": "start" },
        liste: { "chatnav-start": "start", "chatnav-chat": "chat", "chatnav-anna": "anna" },
        anna: { "chatnav-liste": "liste" },
        chat: { "chatnav-liste": "liste", "chatnav-profil": "profil" },
        profil: { "chatnav-chat": "chat", "chatnav-block": "bestaetigen" },
        bestaetigen: { "chatnav-profil": "profil" }
      },
      wa2: {
        chat: { "chatnav-start": "start", "chatnav-link": "linkinfo" },
        linkinfo: { "chatnav-chat": "chat" },
        start: { "chatnav-chat": "chat", "chatnav-kontakte": "kontakte" },
        kontakte: { "chatnav-start": "start" }
      },
      wa3: {
        chat: { "chatnav-start": "start", "chatnav-profil": "profil", "chatnav-sms": "sms", "chatnav-senden": "senden" },
        sms: { "chatnav-chat": "chat", "chatnav-start": "start" },
        start: { "chatnav-chat": "chat", "chatnav-sms": "sms", "chatnav-telefon": "telefon", "chatnav-profil": "profil" },
        profil: { "chatnav-chat": "chat", "chatnav-start": "start", "chatnav-telefon": "telefon" },
        telefon: { "chatnav-profil": "profil", "chatnav-start": "start" },
        senden: { "chatnav-chat": "chat" }
      }
    };
    const CHATNAV_KONSEQUENZ = {
      ge1: {
        blockieren: { voraus: "bestaetigen", ziel: "blockiert" },
        nichtAntworten: { ziel: "nichtgeantwortet" },
        antwortenName: { ziel: "geantwortet" },
        pruefen: { voraus: "profil", ziel: "profilgeprueft" }
      },
      wa2: {
        appOeffnen: { voraus: "start", ziel: "paketgeprueft" },
        linkNichtTippen: { ziel: "geschuetzt" },
        linkTippen: { voraus: "linkinfo", ziel: "warnseite" },
        linkPruefen: { voraus: "linkinfo", ziel: "linkgeprueft" }
      },
      wa3: {
        codeBehalten: { ziel: "geschuetzt" },
        freundAnrufen: { voraus: "telefon", ziel: "angerufen" },
        codeSenden: { voraus: "senden", ziel: "gesendet" }
      }
    };
    const CHATNAV_FOLGE_ANSICHTEN = new Set(["blockiert", "nichtgeantwortet", "geantwortet", "profilgeprueft", "paketgeprueft", "geschuetzt", "warnseite", "linkgeprueft", "angerufen", "gesendet"]);
    const hatNavKonsequenz = (el, an) => {
      if (!el?.navigierbar || !an) return false;
      const ansicht = chatNavigationAnsicht(an, el);
      return el.appAnsichten ? Boolean(el.appAnsichten[ansicht]?.folge) : CHATNAV_FOLGE_ANSICHTEN.has(ansicht);
    };
    const chatNavigationAktion = (el, an, k) => {
      const modus = chatNavigationModus(el);
      if (!modus || !an) return false;
      const ansicht = chatNavigationAnsicht(an, el);
      const wege = el.appAnsichten ? el.appAnsichten[ansicht]?.wege : CHATNAV_WEGE[modus]?.[ansicht];
      const ziel = wege?.[k];
      if (!ziel) return false;
      an.chatAnsicht = ziel;
      return true;
    };
    const chatNavigationKonsequenz = (el, an, k) => {
      const modus = chatNavigationModus(el);
      if (!modus || !an) return true;
      const ansicht = chatNavigationAnsicht(an, el);
      if (el.appAnsichten) {
        /* Ein eingebettetes Bedienfeld bringt seine eigenen Schalter oder Knöpfe mit. */
        if (el.appAnsichten[ansicht]?.bedienung) return true;
        const ziel = el.appAnsichten[ansicht]?.handlungen?.[k];
        if (!ziel) return false;
        an.chatAnsicht = ziel;
        return true;
      }
      const regel = (CHATNAV_KONSEQUENZ[modus] || {})[k];
      if (!regel) return true;
      if (regel.voraus && chatNavigationAnsicht(an, el) !== regel.voraus) return false;
      an.chatAnsicht = regel.ziel;
      return true;
    };
    const chatNavigationZurueck = (el, an, letzte) => {
      if (!el || !el.navigierbar || !an) return;
      const modus = chatNavigationModus(el);
      if (modus === "ge1") an.chatAnsicht = letzte === "blockieren" ? chatNavigationStartAnsicht(el) : "chat";
      else an.chatAnsicht = chatNavigationStartAnsicht(el);
    };
    function navigierbarerChat(el, opt) {
      const an = opt.an || {}, modus = chatNavigationModus(el), ansicht = chatNavigationAnsicht(an, el);
      const titel = (x, iconKey) => `<p class="lh-chatnav-titel" id="lh-chatnav-kopf" tabindex="-1">${iconKey ? pikto(iconKey) : ""}<span>${esc(x)}</span></p>`;
      const nav = (id, label, cls = "", aria = "") => `<button type="button" class="lh-chatnav-knopf ${cls}" data-tun="${id}"${aria ? ` aria-label="${esc(aria)}"` : ""}>${esc(label)}</button>`;
      const zurueck = (id, label) => nav(id, "← " + label, "lh-chatnav-zurueck");
      const aktion = (id, labelOverride) => {
        const k = (el.knoepfe || []).find((x) => (typeof x === "string" ? x : x.id) === id);
        if (!k && !labelOverride) return "";
        const label = labelOverride || (typeof k === "string" ? (T[k] || k) : t(k.text));
        return nav(id, label);
      };
      const kopf = (x, back, label, iconKey) => `<div class="lh-chatnav-kopf">${back ? zurueck(back, label) : ""}${titel(x, iconKey)}</div>`;
      const statusBox = (iconKey, text, cls = "") => `<p class="lh-chatnav-blockiert ${cls}" role="status">${pikto(iconKey)}<span>${esc(text)}</span></p>`;
      const chatsKachel = (aktionId) => appKachel(aktionId, "message", "Chats", "1");
      const startFuss = `<p class="lh-sim-fuss">Tippe auf eine App.</p>`;
      const nachricht = `<div class="lh-chatnav-nachricht"><p>${tx(el.text)}</p><span class="lh-sim-zeit">14:12</span></div>`;
      let innen = "";

      if (modus === "ge1") {
        if (ansicht === "start") {
          innen = kopf("Übungs-Handy") + `<div class="lh-sim-grid">${chatsKachel("chatnav-app")}${appKachel("chatnav-kontakte", "friend", "Kontakte")}${appKachel("chatnav-telefon", "anruf", "Telefon")}${appKachel("chatnav-einstellungen", "einstellungen", "Einstellungen")}</div>${startFuss}`;
        } else if (ansicht === "kontakte") {
          innen = kopf("Kontakte", "chatnav-start", "Start", "friend") + `<div class="lh-sim-karte"><p class="lh-sim-zeile-name">Anna · Ben · Tilda</p><p class="chat-hinweis">Die fremde Nummer steht nicht in deinen Kontakten.</p></div>`;
        } else if (ansicht === "telefon") {
          innen = kopf("Telefon", "chatnav-start", "Start", "anruf") + `<div class="lh-sim-karte"><p class="lh-sim-zeile-name">Letzte Anrufe</p><p class="chat-hinweis">Anna (Gestern) · Keine Anrufe von dieser Nummer.</p></div>`;
        } else if (ansicht === "einstellungen") {
          innen = kopf("Einstellungen", "chatnav-start", "Start", "einstellungen") + `<div class="lh-sim-karte"><p class="lh-sim-zeile-name">Datenschutz und Sicherheit</p><p class="chat-hinweis">Unbekannte Nummern kannst du im Chat prüfen oder blockieren.</p></div>`;
        } else if (ansicht === "liste") {
          innen = kopf("Chats", "chatnav-start", "Start", "message") +
            `<button type="button" class="lh-chatnav-zeile" data-tun="chatnav-chat">${pikto("stranger")}<span><strong>${tx(el.von)}</strong><span>${tx(el.text)}</span></span><span class="lh-chatnav-neu">Neu</span></button>` +
            `<button type="button" class="lh-chatnav-zeile" data-tun="chatnav-anna">${pikto("friend")}<span><strong>Anna</strong><span>Bis Samstag zum Kaffee!</span></span></button>`;
        } else if (ansicht === "anna") {
          innen = kopf("Anna", "chatnav-liste", "Chats", "friend") +
            `<div class="lh-chatnav-nachricht"><p>Bis Samstag zum Kaffee!</p><span class="lh-sim-zeit">Gestern</span></div><p class="chat-hinweis">In deinen Kontakten gespeichert.</p>`;
        } else if (ansicht === "chat" || ansicht === "blockiert" || ansicht === "nichtgeantwortet" || ansicht === "geantwortet") {
          const istOffen = ansicht === "chat";
          innen = kopf("Chat", istOffen ? "chatnav-liste" : "", "Chats", "message") +
            (istOffen ? `<button type="button" class="lh-chatnav-zeile" data-tun="chatnav-profil">${pikto("stranger")}<span><strong>${tx(el.von)}</strong><span>Kontakt ansehen</span></span></button>` : `<p class="lh-chatnav-nummer">${tx(el.von)}</p>`) +
            nachricht;
          if (ansicht === "blockiert") innen += statusBox("block", "Nummer blockiert.");
          else if (ansicht === "nichtgeantwortet") innen += statusBox("check", "Keine Antwort gesendet.");
          else if (ansicht === "geantwortet") innen += `<div class="lh-sim-blase-eigen"><p>Ich heiße nicht Kim. Wer ist da?</p></div><div class="lh-chatnav-nachricht"><p>Oh, falsche Nummer, tut mir leid! Wie heißt du denn?</p></div>`;
          else innen += `<p class="chat-hinweis">${tx(el.hinweis)}</p><div class="chat-knoepfe">${aktion("nichtAntworten")}</div>`;
        } else if (ansicht === "profil" || ansicht === "profilgeprueft") {
          const offen = ansicht === "profil";
          innen = kopf("Kontakt", offen ? "chatnav-chat" : "", "Chat", "friend") +
            `<div class="lh-chatnav-profil">${pikto("stranger")}<strong>${tx(el.von)}</strong><p>${tx(el.hinweis)}</p><p class="chat-hinweis">Kein Profilbild · Keine gemeinsamen Gruppen</p></div>` +
            (offen ? `<div class="chat-knoepfe">${aktion("pruefen")}${nav("chatnav-block", "Nummer blockieren")}</div>` : statusBox("search", "Kein Foto, kein Name. Nur die Nummer."));
        } else if (ansicht === "bestaetigen") {
          innen = kopf("Blockieren?", "chatnav-profil", "Kontakt", "block") +
            `<div class="lh-chatnav-dialog"><p><strong>${tx(el.von)}</strong></p><p>Diese Nummer kann dir dann hier keine direkten Nachrichten mehr schicken.</p><div class="chat-knoepfe">${nav("chatnav-profil", "Abbrechen")}${aktion("blockieren")}</div></div>`;
        }
      } else if (modus === "wa2") {
        if (ansicht === "start") {
          innen = kopf("Übungs-Handy") + `<div class="lh-sim-grid">${chatsKachel("chatnav-chat")}${appKachel("appOeffnen", "paket", "Paket-App", "", "Selbst öffnen", "Paket-App selbst öffnen")}${appKachel("chatnav-kontakte", "friend", "Kontakte")}</div>${startFuss}`;
        } else if (ansicht === "kontakte") {
          innen = kopf("Kontakte", "chatnav-start", "Start", "friend") + `<div class="lh-sim-karte"><p class="lh-sim-zeile-name">Anna · Ben · Tilda</p><p class="chat-hinweis">Dieser Absender steht nicht in deinen Kontakten.</p></div>`;
        } else if (ansicht === "chat" || ansicht === "geschuetzt") {
          const offen = ansicht === "chat";
          innen = kopf("Chat", offen ? "chatnav-start" : "", "Start", "message") +
            `<p class="lh-chatnav-nummer">${pikto("paket")} <strong>${tx(el.von)}</strong></p>` +
            nachricht +
            (offen
              ? `<button type="button" class="lh-chatnav-zeile lh-sim-linkkarte" data-tun="chatnav-link">${pikto("link")}<span><strong>paket-24.xyz</strong><span>Link ansehen oder prüfen</span></span><span aria-hidden="true">›</span></button><div class="chat-knoepfe">${aktion("linkNichtTippen")}</div>`
              : statusBox("check", "Link bleibt geschlossen."));
        } else if (ansicht === "linkinfo" || ansicht === "linkgeprueft") {
          const offen = ansicht === "linkinfo";
          innen = kopf("Link-Vorschau", offen ? "chatnav-chat" : "", "Chat", "link") +
            `<div class="lh-sim-karte"><p class="lh-sim-zeile-name">${pikto("link")} <span>paket-24.xyz</span></p><p class="chat-hinweis">Unbekannte Web-Adresse in einer unerwarteten Nachricht.</p></div>` +
            (offen ? `<div class="chat-knoepfe">${aktion("linkPruefen")}${aktion("linkTippen")}</div>` : statusBox("search", "Keine bekannte Paket-Adresse."));
        } else if (ansicht === "paketgeprueft") {
          innen = kopf("Paket-App", "", "", "paket") +
            `<div class="lh-sim-karte"><p class="lh-sim-zeile-name">${pikto("paket")} <span>Meine Sendungen</span></p><p class="chat-hinweis">Aktuell ist kein Paket für dich angekündigt.</p></div>` +
            statusBox("check", "Paket-App selbst geöffnet.");
        } else if (ansicht === "warnseite") {
          innen = kopf("Web-Browser", "", "", "warning") + `<div class="lh-browser-leiste" role="region" aria-label="Web-Adresse"><span class="lh-browser-schloss" aria-hidden="true">${pikto("warning")}</span><span class="lh-browser-url">paket-24.xyz</span></div><div class="lh-sim-karte"><p class="lh-sim-zeile-name">Adresse und Bank-Daten</p><p class="chat-hinweis">Übungs-Ansicht: Nachgemachte Seite.</p></div>`;
        }
      } else if (modus === "wa3") {
        if (ansicht === "start") {
          innen = kopf("Übungs-Handy") + `<div class="lh-sim-grid">${chatsKachel("chatnav-chat")}${appKachel("chatnav-sms", "handy", "SMS", "1")}${appKachel("chatnav-telefon", "anruf", "Telefon")}${appKachel("chatnav-profil", "friend", "Kontakte")}</div>${startFuss}`;
        } else if (ansicht === "chat" || ansicht === "geschuetzt" || ansicht === "gesendet") {
          const offen = ansicht === "chat";
          innen = kopf("Chat", offen ? "chatnav-start" : "", "Start", "message") +
            (offen ? `<button type="button" class="lh-chatnav-zeile" data-tun="chatnav-profil">${pikto("friend")}<span><strong>${tx(el.von)}</strong><span>Kontakt ansehen</span></span></button>` : `<p class="lh-chatnav-nummer">${tx(el.von)}</p>`) +
            nachricht;
          if (ansicht === "geschuetzt") innen += statusBox("check", "Kein Code gesendet.");
          else if (ansicht === "gesendet") innen += `<div class="lh-sim-blase-eigen"><p>Hier ist der Code: 481-920</p></div>` + statusBox("warning", "Übungs-Handy: Konto in Gefahr.");
          else innen += `<div class="chat-knoepfe">${nav("chatnav-sms", "SMS mit Code ansehen")}${aktion("codeBehalten")}${nav("chatnav-senden", "Code antworten")}</div>`;
        } else if (ansicht === "sms") {
          innen = kopf("SMS", "chatnav-chat", "Chat", "handy") +
            `<div class="mitteilung"><p class="von">${pikto("handy")}<span>${esc(T.sms)}</span></p><p>Dein Anmelde-Code lautet: 481-920. Gib ihn an niemanden weiter.</p></div>` +
            `<div class="chat-knoepfe">${zurueck("chatnav-start", "Startbildschirm")}</div>`;
        } else if (ansicht === "profil") {
          innen = kopf("Kontakt", "chatnav-chat", "Chat", "friend") +
            `<div class="lh-chatnav-profil">${pikto("friend")}<strong>${tx(el.von)}</strong><p>+49 170 5550192</p><p class="chat-hinweis">Gespeicherter Kontakt</p></div>` +
            `<div class="chat-knoepfe">${nav("chatnav-telefon", "Über bekannte Nummer anrufen")}${zurueck("chatnav-start", "Startbildschirm")}</div>`;
        } else if (ansicht === "telefon" || ansicht === "angerufen") {
          const offen = ansicht === "telefon";
          innen = kopf("Telefon", offen ? "chatnav-profil" : "", "Kontakt", "anruf") +
            `<div class="lh-sim-karte"><p class="lh-sim-zeile-name">${pikto("anruf")} <span>${tx(el.von)} · +49 170 5550192</span></p><p class="chat-hinweis">Bekannte Nummer aus deinen Kontakten.</p></div>` +
            (offen ? `<div class="chat-knoepfe">${aktion("freundAnrufen")}${zurueck("chatnav-start", "Startbildschirm")}</div>` : statusBox("anruf", "Anruf an Ben · Code bleibt bei dir."));
        } else if (ansicht === "senden") {
          innen = kopf("Code senden?", "chatnav-chat", "Chat", "message") +
            `<div class="lh-chatnav-dialog"><p>Empfänger: <strong>${tx(el.von)}</strong></p><p>Nachricht: „Hier ist der Code: 481-920“</p><div class="chat-knoepfe">${nav("chatnav-chat", "Abbrechen")}${aktion("codeSenden")}</div></div>`;
        }
      }
      return `<div class="lh-chatnav" data-chat-modus="${esc(modus)}" data-chat-ansicht="${esc(ansicht)}">${innen}<p class="lh-sim-hinweis">Nur zum Üben</p></div>`;
    }
    const chat = (el, opt = {}) => {
      if (el.navigierbar && (opt.aktiv || (opt.konsequenz && hatNavKonsequenz(el, opt.an)))) return navigierbarerChat(el, opt);
      let h = `<div class="chat"><p class="von">${el.piktogramm ? pikto(el.piktogramm) : ""}${tx(el.von)}</p><p>${tx(el.text)}</p>`;
      if (el.hinweis) h += `<p class="chat-hinweis">${tx(el.hinweis)}</p>`;
      h += knoepfeHtml(el, opt, { rotIds: ["blockieren"], symbol: symStandard });
      h += `</div>`;
      return h;
    };
    /* App-Seite: Felder oder Web-Inhalte mit simulierter Adressleiste */
    const appSeite = (el, opt = {}) => {
      let h = `<div class="app-seite">`;
      if (el.url) {
        const sicher = el.sicher !== false;
        const schloss = sicher ? pikto("lock") : pikto("warning");
        h += `<div class="lh-browser-leiste" role="region" aria-label="Web-Adresse">
          <span class="lh-browser-schloss" aria-hidden="true">${schloss}</span>
          <span class="lh-browser-url">${tx(el.url)}</span>
        </div>`;
      }
      h += `<p class="titel">${tx(el.titel)}</p>`;
      if (el.inhalt) h += `<div class="lh-web-inhalt"><p>${tx(el.inhalt)}</p></div>`;
      if (el.felder && el.felder.length) {
        h += el.felder.map((f) => `<p>${tx(f)}</p><div class="lh-feld" aria-hidden="true">_ _ _ _ _ _</div>`).join("");
      }
      if (el.hinweis) h += `<p class="chat-hinweis">${tx(el.hinweis)}</p>`;
      h += knoepfeHtml(el, opt, { rotIds: ["blockieren"], symbol: symStandard });
      h += `</div>`;
      return h;
    };
    /* Berechtigung: System-Dialog für Kamera, Mikrofon, Kontakte, Standort */
    const berechtigung = (el, opt = {}) => {
      let h = `<div class="lh-system-karte">`;
      const rechtPikto = el.piktogramm ? pikto(el.piktogramm) : pikto("lock");
      h += `<div class="lh-system-kopf">${rechtPikto}<p class="lh-system-app">${tx(el.app)}</p></div>`;
      h += `<p class="lh-system-frage">${tx(el.titel || el.recht || el.frage)}</p>`;
      if (el.beschreibung) h += `<p class="lh-system-desc">${tx(el.beschreibung)}</p>`;
      if (el.hinweis) h += `<p class="chat-hinweis">${tx(el.hinweis)}</p>`;
      h += knoepfeHtml(el, opt, {
        rotIds: ["ablehnen", "nichtErlauben"],
        symbol: (id) => (id === "ablehnen" || id === "nichtErlauben") ? pikto("no") : id === "erlauben" ? pikto("check") : ""
      });
      h += `</div>`;
      return h;
    };
    /* Perspektive: Wechsel zwischen eigener Ansicht und was Fremde/Öffentlichkeit sehen */
    const perspektive = (el, opt = {}) => {
      const ansichtFremd = !!(opt.an && opt.an["fremdSicht"]);
      let h = `<div class="lh-perspektive-karte">`;
      h += `<div class="lh-perspektive-leiste" role="group" aria-label="Perspektive wechseln">
        <button type="button" class="lh-perspektive-tab${!ansichtFremd ? " aktiv" : ""}" data-tun="perspektiveEigen" aria-pressed="${!ansichtFremd}">${esc(T.perspektiveEigen)}</button>
        <button type="button" class="lh-perspektive-tab${ansichtFremd ? " aktiv" : ""}" data-tun="perspektiveFremd" aria-pressed="${ansichtFremd}">${esc(T.perspektiveFremd)}</button>
      </div>`;
      if (ansichtFremd) {
        h += `<div class="lh-perspektive-inhalt fremd">
          <p class="lh-perspektive-status">👁️ <strong>Öffentliche Ansicht</strong></p>
          <p>${tx(el.fremdSicht || el.text || "Dieses Konto oder dieser Beitrag ist für Fremde nicht öffentlich sichtbar.")}</p>
        </div>`;
      } else {
        h += `<div class="lh-perspektive-inhalt eigen">
          <p class="lh-perspektive-status">👤 <strong>Deine private Ansicht</strong></p>
          <p>${tx(el.eigenSicht || el.text || el.titel)}</p>
        </div>`;
      }
      if (el.hinweis) h += `<p class="chat-hinweis">${tx(el.hinweis)}</p>`;
      h += knoepfeHtml(el, opt, { extraCls: "lh-profil-knopf", rotIds: ["blockieren", "ablehnen"], symbol: symProfil });
      h += `</div>`;
      return h;
    };
    /* Merkzettel: Merksatz groß, darunter optional weitere Sätze */
    const notiz = (el) => `<div class="notiz"><p class="etikett">${pikto("key")}<span>${esc(T.merkzettel)}</span></p><p class="satz">${tx(el.satz)}</p>${(el.texte || []).map((s) => `<p>${tx(s)}</p>`).join("")}</div>`;
    /* Neuer Kontakt */
    const kontakt = (el, opt = {}) => {
      const pk = el.piktogramm === "phone" ? "anruf" : el.piktogramm;
      let h = `<div class="app-seite"><p class="titel">${esc(T.neuerKontakt)}</p><p>${esc(T.kontaktName)}</p><div class="lh-feld">${tx(el.name)}</div><p>${esc(T.kontaktNummer)}</p><div class="lh-feld">${pk ? pikto(pk) : ""}<span>${tx(el.nummer)}</span></div>`;
      if (el.hinweis) h += `<p class="chat-hinweis">${tx(el.hinweis)}</p>`;
      h += knoepfeHtml(el, opt, { rotIds: ["blockieren", "ablehnen"], symbol: symProfil });
      h += `</div>`;
      return h;
    };

    /* Schalter (Einstellungen & Privatsphäre): z. B. Konto privat, Standort teilen, Pausen-Timer */
    const schalter = (el, opt = {}) => {
      const btnId = el.id || "schalter";
      const an = (opt.an && opt.an[btnId] != null) ? opt.an[btnId] : !!el.an;
      const statusText = an ? (T.schalterAn || "An") : (T.schalterAus || "Aus");
      const statusKlasse = an ? " an" : " aus";
      let h = `<div class="lh-schalter-karte">`;
      if (el.app) {
        const appPikto = el.piktogramm ? pikto(el.piktogramm) : pikto("einstellungen");
        h += `<p class="lh-schalter-app">${appPikto}<span>${tx(el.app)}</span></p>`;
      }
      h += `<div class="lh-schalter-zeile"><div class="lh-schalter-info"><p class="lh-schalter-titel">${tx(el.titel)}</p>`;
      if (el.beschreibung) h += `<p class="lh-schalter-desc">${tx(el.beschreibung)}</p>`;
      h += `</div>`;
      if (opt.aktiv) {
        h += `<button type="button" class="lh-schalter-knopf${statusKlasse}" data-tun="${esc(btnId)}" role="switch" aria-label="${tx(el.titel)}" aria-checked="${an}"><span class="lh-schalter-regler"></span><span class="lh-schalter-beschriftung">${esc(statusText)}</span></button>`;
      } else {
        h += `<div class="lh-schalter-knopf${statusKlasse}" aria-hidden="true"><span class="lh-schalter-regler"></span><span class="lh-schalter-beschriftung">${esc(statusText)}</span></div>`;
      }
      h += `</div>`;
      if (el.hinweis) h += `<p class="chat-hinweis">${tx(el.hinweis)}</p>`;
      h += knoepfeHtml({ ...el, knoepfe: (el.knoepfe || []).filter(k => (k.id || k) !== btnId) }, opt,
        { extraCls: "lh-profil-knopf", rotIds: ["blockieren", "ablehnen"], symbol: symProfil });
      h += `</div>`;
      return h;
    };

    /* App-Ansichten teilen den flüchtigen Navigationszustand mit dem Chat.
       Erst eine fachliche Handlung schließt die Übung ab. */
    const appUebung = (el, opt) => {
      const id = chatNavigationAnsicht(opt.an, el);
      const ansicht = el.appAnsichten[id];
      if (!ansicht) return "";
      const istRueckweg = (aktion, andere) => !ansicht.startbildschirm && (
        aktion === "chatnav-start" || aktion === "chatnav-uebersicht" ||
        /^(?:Zurück|Zum Startbildschirm)\b/.test(andere.zugang || "")
      );
      let zurueckKnopf = "";
      const knoepfe = [];
      for (const [aktion, ziel] of Object.entries(ansicht.wege || {})) {
        const andere = el.appAnsichten[ziel];
        if (!andere) continue;
        const rueckText = ansicht.rueckwege && ansicht.rueckwege[aktion];
        if (!zurueckKnopf && (rueckText || istRueckweg(aktion, andere))) {
          zurueckKnopf = knopf(aktion, "← " + (rueckText || andere.zugang), "lh-chatnav-knopf lh-chatnav-zurueck");
        } else if (ansicht.startbildschirm) {
          knoepfe.push(appKachel(aktion, andere.icon || el.icon, andere.appName || andere.zugang));
        } else {
          knoepfe.push(knopf(aktion, andere.zugang, "lh-chatnav-knopf"));
        }
      }
      const vorhandene = (el.knoepfe || []).filter(k => Object.hasOwn(ansicht.handlungen || {}, k.id));
      const browserLeiste = ansicht.url
        ? `<p class="lh-browser-leiste">${pikto("globe")}<span>${esc(ansicht.url)}</span></p>`
        : "";
      const hinweis = ansicht.zeilen?.length
        ? `<div class="lh-sim-karte">${ansicht.zeilen.map(zeile => `<p>${tx(zeile)}</p>`).join("")}</div>`
        : "";
      const fotoSrc = ansicht.foto && `${ctx.bilder}scenes/${ansicht.foto.datei}`;
      const foto = fotoSrc
        ? global.BildMedien?.bild({ src: fotoSrc, alt: t(ansicht.foto.alt), art: "lernmedium--prueffoto", herkunft: false })
          || `<img class="lh-prueffoto" src="${esc(fotoSrc)}" alt="${tx(ansicht.foto.alt)}">`
        : "";
      const quelle = ansicht.fotoquelle;
      const bildnachweis = quelle
        ? `<p>${tx(quelle.text)} <a href="${esc(quelle.url)}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${esc(quelle.lizenz)}" target="_blank" rel="noopener noreferrer">CC BY 2.0</a></p>${global.BildMedien?.kennzeichen(`${ctx.bilder}scenes/fn2-polizeiauto.webp`) || ""}`
        : "";
      const kopfIcon = ansicht.startbildschirm ? (ansicht.icon || "handy") : (ansicht.icon || el.icon || "video");
      return `<div class="lh-chatnav" data-app-ansicht="${esc(id)}">
        <div class="lh-chatnav-kopf"${ansicht.folge ? ' role="status"' : ""}>${zurueckKnopf}<p class="lh-chatnav-titel" id="lh-chatnav-kopf" tabindex="-1">${pikto(kopfIcon)}<span>${tx(ansicht.titel)}</span></p></div>
        ${quelle ? "" : browserLeiste}
        ${foto}
        ${hinweis}
        ${bildnachweis}
        ${quelle ? browserLeiste : ""}
        ${ansicht.bedienung && INHALT[el.typ] ? INHALT[el.typ]({ ...el, navigierbar: false }, opt) : ""}
        ${knoepfe.length ? `<div class="${ansicht.startbildschirm ? "lh-sim-grid" : "chat-knoepfe"}">${knoepfe.join("")}</div>` : ""}
        ${knoepfeHtml({ ...el, knoepfe: vorhandene }, opt, { extraCls: "lh-chatnav-knopf" })}
        ${ansicht.startbildschirm ? `<p class="lh-sim-fuss">Tippe auf eine App.</p>` : ""}
        <p class="lh-sim-hinweis">Nur zum Üben</p>
      </div>`;
    };

    /* Video: Videoplayer, Werbung erkennen, Trends, Pausen */
    const video = (el, opt = {}) => {
      let h = `<div class="lh-video-karte">`;
      h += `<div class="lh-video-player"><span class="lh-video-play" aria-hidden="true">▶</span>`;
      if (el.dauer) h += `<span class="lh-video-dauer">${tx(el.dauer)}</span>`;
      h += `</div>`;
      h += `<div class="lh-video-info">`;
      if (el.abzeichen) h += `<span class="lh-video-abzeichen">${tx(el.abzeichen)}</span>`;
      h += `<p class="lh-video-titel">${tx(el.titel)}</p>`;
      if (el.kanal) h += `<p class="lh-video-kanal">${pikto("video")}<span>${tx(el.kanal)}</span></p>`;
      if (el.hinweis) h += `<p class="chat-hinweis">${tx(el.hinweis)}</p>`;
      h += `</div>`;
      h += knoepfeHtml(el, opt, { extraCls: "lh-profil-knopf", rotIds: ["blockieren", "ablehnen"], symbol: symProfil });
      h += `</div>`;
      return h;
    };

    /* Shop: Online-Shop, Bezahlart, Siegel prüfen */
    const shop = (el, opt = {}) => {
      let h = `<div class="lh-shop-karte">`;
      h += `<div class="lh-shop-kopf">${pikto("einkaufen")}<span class="lh-shop-name">${tx(el.name || el.titel)}</span></div>`;
      const produkt = el.produkt || el.artikel;
      if (produkt || el.preis) {
        h += `<div class="lh-shop-produkt">`;
        if (produkt) h += `<p class="lh-shop-pname">${tx(produkt)}</p>`;
        if (el.preis) h += `<p class="lh-shop-preis">${tx(el.preis)}</p>`;
        h += `</div>`;
      }
      if (Array.isArray(el.kasse) && el.kasse.length) {
        h += `<p class="chat-hinweis">Bezahlarten: ${el.kasse.map((k) => tx(k)).join(" · ")}</p>`;
      }
      if (el.siegel) h += `<div class="lh-shop-siegel">${pikto("check")}<span>${tx(el.siegel)}</span></div>`;
      if (el.hinweis) h += `<p class="chat-hinweis">${tx(el.hinweis)}</p>`;
      h += knoepfeHtml(el, opt, { extraCls: "lh-profil-knopf", rotIds: ["blockieren", "ablehnen"], symbol: symProfil });
      h += `</div>`;
      return h;
    };

    /* Profil (Freundschaftsanfrage / Social Media Profil) */
    const profil = (el, opt = {}) => {
      let h = `<div class="lh-profil-karte">`;
      h += `<div class="lh-profil-kopf"><span class="lh-profil-avatar">${el.piktogramm ? pikto(el.piktogramm) : pikto("person")}</span><div><p class="lh-profil-name">${tx(el.name)}</p>`;
      if (el.status) h += `<p class="lh-profil-status">${tx(el.status)}</p>`;
      h += `</div></div>`;
      if (el.info) h += `<p class="lh-profil-info">${tx(el.info)}</p>`;
      if (el.hinweis) h += `<p class="chat-hinweis">${tx(el.hinweis)}</p>`;
      h += knoepfeHtml(el, opt, { extraCls: "lh-profil-knopf", rotIds: ["blockieren", "ablehnen"], symbol: symProfil });
      h += `</div>`;
      return h;
    };

    /* E-Mail-Postfach: Posteingang, Detailansicht, Schreibmaske, Absender- und Link-Prüfung, Reflexion */
    function mailbox(el, opt = {}) {
      const szId = (opt.ueState && opt.ueState.mb && opt.ueState.mb.szenarioId) || el.szenarioId || (typeof L !== "undefined" && (L.szenarioId || L.id)) || "ek-post1";
      const szenarienListe = typeof MAILBOX_SZENARIEN !== "undefined" ? MAILBOX_SZENARIEN : null;
      const szObj = (szenarienListe && szenarienListe[szId]) || null;
      const data = opt.mbDaten || el.mailbox || (szObj && szObj.mailbox) || (typeof EK3_MAILBOX_PROTOTYP !== "undefined" ? EK3_MAILBOX_PROTOTYP : null);
      if (!data) return `<div class="lh-mailbox"><p>Keine E-Mail-Daten vorhanden.</p></div>`;

      const s = (opt.ueState && opt.ueState.mb) || opt.mbState || {
        szenarioId: szId,
        ordner: "inbox",
        mailId: el.mailId || (data.ordner.inbox[0] ? data.ordner.inbox[0].id : null),
        modus: el.modus === "inbox-vorschau" ? "liste" : el.modus === "vorbild-lesen" ? "detail" : "liste",
        tab: "bausteine",
        starter: { a: "a1", b: "b1", c: "c1" },
        freitext: "",
        r: null,
        absenderOffen: false,
        linkOffen: false,
        anhangOffen: false,
        schreibTyp: "antwort"
      };

      let h = `<div class="lh-mailbox">`;

      // 0. Szenarien-Wahl (falls auf Standalone-Seite oder opt.szenarienAuswahl)
      if (opt.szenarienAuswahl && szenarienListe) {
        h += `<div class="lh-mail-szenario-leiste" role="region" aria-label="Szenario wählen">`;
        Object.keys(szenarienListe).forEach((k) => {
          const item = szenarienListe[k];
          const aktiv = (s.szenarioId || szId) === k;
          h += `<button type="button" class="lh-mail-sz-pill${aktiv ? ' aktiv' : ''}" data-tun="mb-wechsel-${k}">${item.icon || '✉️'} <span>${esc(item.titel[ctx.stufe] || item.titel.leicht || k)}</span></button>`;
        });
        h += `</div>`;
      }

      h += `<div class="lh-mail-fake-banner">${pikto("warning")}<span>${esc(T.mailFakeBanner || "Übungs-Postfach · Nicht echt · Keine echten E-Mails")}</span></div>`;

      // 1. Ordner-Tabs
      const count = (k) => (data.ordner[k] || []).length;
      h += `<div class="lh-mail-ordner-tabs" role="tablist" aria-label="E-Mail Ordner">`;
      h += `<button type="button" class="lh-mail-ordner-tab${s.ordner === 'inbox' ? ' aktiv' : ''}" data-tun="mb-ordner-inbox" role="tab" aria-selected="${s.ordner === 'inbox'}">${pikto("mail")}<span>Eingang (${count("inbox")})</span></button>`;
      h += `<button type="button" class="lh-mail-ordner-tab${s.ordner === 'sent' ? ' aktiv' : ''}" data-tun="mb-ordner-sent" role="tab" aria-selected="${s.ordner === 'sent'}">${pikto("check")}<span>Gesendet (${count("sent")})</span></button>`;
      h += `<button type="button" class="lh-mail-ordner-tab${s.ordner === 'trash' ? ' aktiv' : ''}" data-tun="mb-ordner-trash" role="tab" aria-selected="${s.ordner === 'trash'}">${pikto("no")}<span>Papierkorb (${count("trash")})</span></button>`;
      h += `</div>`;

      // 2. Ansichten
      if (s.modus === "liste") {
        if (opt.aktiv && data.antwort) {
          h += `<div class="lh-mail-liste-toolbar">`;
          h += `  <button type="button" class="chat-knopf lh-mail-neu-btn" data-tun="mb-neu">✏️ <span>Neue E-Mail</span></button>`;
          h += `</div>`;
        }
        const mails = data.ordner[s.ordner] || [];
        if (!mails.length) {
          h += `<div class="lh-mail-liste">`;
          h += `<p class="lh-mail-leer">Keine E-Mails in diesem Ordner.</p>`;
          h += `</div>`;
        } else {
          h += `<div class="lh-mail-liste" role="list">`;
          mails.forEach((m) => {
            const betr = tx(m.betreff);
            const body = tx(m.text).slice(0, 48);
            const warnIcon = m.istSpam ? "⚠️ " : "";
            h += `<div role="listitem" class="lh-mail-eintrag">`;
            h += `<button type="button" class="lh-mail-zeile${!m.gelesen ? ' ungelesen' : ''}" data-tun="mb-mail-${m.id}" aria-label="E-Mail von ${esc(m.von.name)}: ${betr}">`;
            h += `  <div class="lh-mail-zeile-kopf"><span class="lh-mail-von">${warnIcon}${esc(m.von.name)}</span><span class="lh-mail-datum">${esc(m.datum)}</span></div>`;
            h += `  <div class="lh-mail-betreff">${betr}</div>`;
            h += `  <div class="lh-mail-vorschau">${body}...</div>`;
            h += `</button>`;
            h += `</div>`;
          });
          h += `</div>`;
        }
      } else if (s.modus === "detail") {
        const mail = (data.ordner[s.ordner] || []).find((m) => m.id === s.mailId) || (data.ordner.inbox || [])[0];
        if (!mail) {
          h += `<div class="lh-mail-detail"><p class="lh-mail-leer">E-Mail nicht gefunden.</p><button type="button" class="chat-knopf" data-tun="mb-zurueck-liste">&larr; Zurück</button></div>`;
        } else {
          mail.gelesen = true;
          h += `<div class="lh-mail-detail">`;
          h += `  <div class="lh-mail-detail-nav">`;
          h += `    <button type="button" class="lh-mail-zurueck" data-tun="mb-zurueck-liste">&larr; Zurück zur Liste</button>`;
          h += `    <button type="button" class="chat-knopf lh-mail-vorlesen-btn" data-tun="mb-vorlesen-detail">${pikto("vorlesen")}<span>Vorlesen</span></button>`;
          h += `  </div>`;
          h += `  <div class="lh-mail-detail-kopf">`;
          h += `    <div class="lh-mail-absender-zeile">`;
          h += `      <p class="lh-mail-absender"><strong>Von:</strong> ${esc(mail.von.name)} <span class="lh-mail-adresse">&lt;${esc(mail.von.adresse)}&gt;</span></p>`;
          h += `      <button type="button" class="lh-mail-absender-btn${s.absenderOffen ? ' aktiv' : ''}" data-tun="mb-pruefe-absender">🔍 Absender prüfen</button>`;
          h += `    </div>`;
          if (s.absenderOffen) {
            const echt = mail.von.istEcht !== false;
            const checkTxt = tx(mail.von.geprueft || (echt ? "Adresse ist bekannt und verifiziert." : "Vorsicht: Adresse ist gefälscht oder verdächtig."));
            h += `  <div class="lh-mail-absender-kasten ${echt ? 'echt' : 'gefahr'}">`;
            h += `    <p class="lh-mail-absender-titel">${echt ? '✓ Echte Adresse' : '⚠️ Warnung: Verdächtige Adresse'}</p>`;
            h += `    <p class="lh-mail-absender-info">${checkTxt}</p>`;
            h += `  </div>`;
          }
          h += `    <p class="lh-mail-an"><strong>An:</strong> ${esc(mail.an)}</p>`;
          h += `    <p class="lh-mail-datum-detail">${esc(mail.datum)}</p>`;
          h += `    <h2 class="lh-mail-detail-betreff">${tx(mail.betreff)}</h2>`;
          h += `  </div>`;
          h += `  <div class="lh-mail-detail-body">${tx(mail.text).replace(/\n/g, "<br>")}</div>`;

          if (mail.link) {
            h += `  <div class="lh-mail-link-kasten">`;
            h += `    <p class="lh-mail-link-vorsicht">🔗 Enthaltene Verlinkung:</p>`;
            h += `    <button type="button" class="lh-mail-link-knopf${s.linkOffen ? ' aktiv' : ''}" data-tun="mb-link-pruefen">🔍 Link mit Lupe prüfen: ${esc(mail.link.ziel || mail.link.url)}</button>`;
            if (s.linkOffen) {
              h += `    <div class="lh-mail-link-details gefahr">`;
              h += `      <p><strong>Ziel-Adresse:</strong> <code>${esc(mail.link.url)}</code></p>`;
              h += `      <p class="lh-mail-link-warnung">${tx(mail.link.warnung)}</p>`;
              h += `      <button type="button" class="chat-knopf rot" data-tun="mb-link-klick">Gefahr: Link anklicken (Simulation)</button>`;
              h += `    </div>`;
            }
            h += `  </div>`;
          }

          if (mail.anhang) {
            h += `  <div class="lh-mail-anhang-kasten">`;
            h += `    <p class="lh-mail-anhang-vorsicht">📎 Dateianhang:</p>`;
            h += `    <button type="button" class="lh-mail-anhang-knopf${s.anhangOffen ? ' aktiv' : ''}" data-tun="mb-anhang-pruefen">🔍 Anhang mit Lupe prüfen: ${esc(mail.anhang.dateiname)} (${esc(mail.anhang.groesse || '')})</button>`;
            if (s.anhangOffen) {
              h += `    <div class="lh-mail-anhang-details gefahr">`;
              h += `      <p><strong>Dateiname:</strong> <code>${esc(mail.anhang.dateiname)}</code> (${esc(mail.anhang.groesse || '')})</p>`;
              h += `      <p class="lh-mail-anhang-warnung">${tx(mail.anhang.warnung)}</p>`;
              h += `      <button type="button" class="chat-knopf rot" data-tun="mb-anhang-klick">Gefahr: Anhang öffnen (Simulation)</button>`;
              h += `    </div>`;
            }
            h += `  </div>`;
          }

          if (opt.aktiv && s.ordner === "inbox") {
            h += `  <div class="lh-mail-detail-actions">`;
            if (mail.istSpam) {
              h += `    <button type="button" class="chat-knopf" data-tun="mb-gefahr-melden">${pikto("report")}<span>Als Betrug melden</span></button>`;
              h += `    <button type="button" class="chat-knopf rot" data-tun="mb-gefahr-loeschen">${pikto("no")}<span>In Papierkorb</span></button>`;
              h += `    <button type="button" class="chat-knopf zweit" data-tun="mb-gefahr-antworten"><span>Antworten</span></button>`;
            } else {
              h += `    <button type="button" class="chat-knopf" data-tun="mb-antworten">${pikto("mail")}<span>Antworten</span></button>`;
              h += `    <button type="button" class="chat-knopf rot" data-tun="mb-loeschen">${pikto("loeschen-entwurf-v1")}<span>Löschen</span></button>`;
            }
            h += `  </div>`;
          }
          h += `</div>`;
        }
      } else if (s.modus === "schreiben") {
        const mail = (data.ordner.inbox || []).find((m) => m.id === s.mailId) || data.ordner.inbox[0];
        const istNeu = s.schreibTyp === "neu" || !mail;
        const empf = istNeu ? (data.neuEmpfaenger || "service@lernplattform-post.de") : (mail ? mail.von.adresse : '');
        const betr = istNeu ? (data.neuBetreff ? tx(data.neuBetreff) : "Neue Nachricht") : `Re: ${mail ? tx(mail.betreff) : ''}`;

        h += `<div class="lh-mail-composer">`;
        h += `  <div class="lh-mail-detail-nav"><button type="button" class="lh-mail-zurueck" data-tun="mb-zurueck-liste">&larr; Zurück zur Liste</button></div>`;
        h += `  <div class="lh-mail-composer-kopf">`;
        h += `    <p><strong>${istNeu ? 'Empfänger:' : 'Antwort an:'}</strong> ${esc(empf)}</p>`;
        h += `    <p><strong>Betreff:</strong> ${esc(betr)}</p>`;
        h += `  </div>`;
        h += `  <div class="lh-mail-schreib-tabs" role="tablist" aria-label="Schreibmöglichkeiten">`;
        h += `    <button type="button" class="lh-mail-schreib-tab${s.tab === 'bausteine' ? ' aktiv' : ''}" data-tun="mb-tab-bausteine" role="tab" aria-selected="${s.tab === 'bausteine'}">1. Fertige Sätze</button>`;
        h += `    <button type="button" class="lh-mail-schreib-tab${s.tab === 'satzstarter' ? ' aktiv' : ''}" data-tun="mb-tab-satzstarter" role="tab" aria-selected="${s.tab === 'satzstarter'}">2. Satz-Starter</button>`;
        h += `    <button type="button" class="lh-mail-schreib-tab${s.tab === 'freitext' ? ' aktiv' : ''}" data-tun="mb-tab-freitext" role="tab" aria-selected="${s.tab === 'freitext'}">3. Selbst schreiben</button>`;
        h += `  </div>`;

        if (s.v7Preview && Array.isArray(data.antwort.bausteine) && data.antwort.bausteine.some((b) => b.id === s.v7Preview)) {
          const b = data.antwort.bausteine.find((x) => x.id === s.v7Preview);
          h += `<div class="lh-mail-tab-inhalt"><p><strong>Deine E-Mail:</strong></p><p>${tx(b.text)}</p>` +
            `<button type="button" class="chat-knopf breit" data-tun="mb-v7-send">Diese E-Mail senden</button>` +
            `<button type="button" class="chat-knopf zweit" data-tun="mb-v7-cancel">Andere Antwort wählen</button><p>Das ist eine Übung. Es wird keine echte E-Mail gesendet.</p></div>`;
        } else if (s.tab === "bausteine") {
          const alleB = data.antwort.bausteine || [];
          const gefB = (istWenig() && Array.isArray(data.antwort.wenig) && data.antwort.wenig.length)
            ? alleB.filter((b) => data.antwort.wenig.includes(b.id))
            : alleB;
          const zeigeB = gefB.length ? gefB : alleB;
          h += `  <div class="lh-mail-tab-inhalt">`;
          h += `    <p class="lh-mail-tab-anleitung">Wähle eine fertige Antwort aus:</p>`;
          zeigeB.forEach((b) => {
            h += `    <button type="button" class="lh-mail-baustein-knopf" data-tun="mb-baustein-${b.id}">${tx(b.text)}</button>`;
          });
          h += `  </div>`;
        } else if (s.tab === "satzstarter") {
          const starter = data.antwort.satzstarter;
          s.starter = s.starter || { a: "a1", b: "b1", c: "c1" };
          const selA = starter.anrede.find(x => x.id === s.starter.a) || starter.anrede[0];
          const selB = starter.anliegen.find(x => x.id === s.starter.b) || starter.anliegen[0];
          const selC = starter.abschluss.find(x => x.id === s.starter.c) || starter.abschluss[0];
          h += `  <div class="lh-mail-tab-inhalt">`;
          h += `    <p class="lh-mail-tab-anleitung">Wähle die Teile deiner Nachricht:</p>`;
          h += `    <div class="lh-starter-gruppe"><label id="lh-lbl-a">1. Begrüßung:</label>`;
          starter.anrede.forEach(x => { h += `<button type="button" class="lh-starter-opt${s.starter.a === x.id ? ' aktiv' : ''}" data-tun="mb-starter-a-${x.id}">${tx(x.text)}</button>`; });
          h += `    </div>`;
          h += `    <div class="lh-starter-gruppe"><label id="lh-lbl-b">2. Anliegen / Thema:</label>`;
          starter.anliegen.forEach(x => { h += `<button type="button" class="lh-starter-opt${s.starter.b === x.id ? ' aktiv' : ''}" data-tun="mb-starter-b-${x.id}">${tx(x.text)}</button>`; });
          h += `    </div>`;
          h += `    <div class="lh-starter-gruppe"><label id="lh-lbl-c">3. Gruß:</label>`;
          starter.abschluss.forEach(x => { h += `<button type="button" class="lh-starter-opt${s.starter.c === x.id ? ' aktiv' : ''}" data-tun="mb-starter-c-${x.id}">${tx(x.text)}</button>`; });
          h += `    </div>`;
          h += `    <div class="lh-starter-vorschau"><p class="lh-starter-vorschau-titel">Deine E-Mail:</p><p>${tx(selA.text)} ${tx(selB.text)} ${tx(selC.text)}</p></div>`;
          h += `    <button type="button" class="chat-knopf breit" data-tun="mb-starter-senden">${pikto("check")}<span>Diese E-Mail senden</span></button>`;
          h += `  </div>`;
        } else if (s.tab === "freitext") {
          h += `  <div class="lh-mail-tab-inhalt">`;
          h += `    <p class="lh-mail-tab-anleitung">Schreibe deine Nachricht selbst:</p>`;
          h += `    <textarea class="lh-mail-textarea" id="lhMailFreitext" placeholder="Guten Tag..." aria-label="E-Mail Text">${esc(s.freitext || "")}</textarea>`;
          h += `    <div class="lh-freitext-actions">`;
          h += `      <button type="button" class="chat-knopf" data-tun="mb-vorlesen-freitext">${pikto("vorlesen")}<span>Vorlesen</span></button>`;
          h += `      <button type="button" class="chat-knopf" data-tun="mb-freitext-senden">${pikto("check")}<span>Absenden</span></button>`;
          h += `    </div>`;
          h += `  </div>`;
        }
        h += `</div>`;
      } else if (s.modus === "reflexion") {
        const checkliste = data.reflexionCheckliste || [
          { id: "k1", text: { leicht: "Nummer oder Thema: Hast du dein Anliegen klar genannt?", einfach: "Anliegen: Hast du das Thema oder eine wichtige Nummer genannt?", standard: "Präzision: Wurde das Anliegen sachlich und mit notwendigen Angaben formuliert?" } },
          { id: "k2", text: { leicht: "Geheimhaltung: Hast du Passwörter und Bank-PIN geheim gehalten?", einfach: "Sicherheit: Wurden vertrauliche Daten wie PINs oder Passwörter geheim gehalten?", standard: "Datensicherheit: Wurde auf die Übermittlung von Zugangsdaten und PINs verzichtet?" } },
          { id: "k3", text: { leicht: "Freundlich: Hast du höflich und sachlich geschrieben?", einfach: "Umgangston: Ist die Nachricht sachlich und lösungsorientiert?", standard: "Tonalität: Entspricht der Tonfall den Konventionen einer sachlichen Korrespondenz?" } }
        ];

        h += `<div class="lh-mail-reflexion">`;
        h += `  <h2 class="lh-mail-reflexion-titel">Deine Selbst-Kontrolle</h2>`;
        h += `  <p class="lh-mail-reflexion-deine"><strong>Deine Nachricht:</strong><br>„${esc(s.freitext || "")}“</p>`;
        h += `  <div class="lh-mail-check-kasten">`;
        checkliste.forEach((c) => {
          h += `    <p class="lh-check-punkt">✓ ${tx(c.text || c)}</p>`;
        });
        h += `  </div>`;
        const vbText = data.antwort && (data.antwort.vorbild || data.antwort.alexVorbild);
        if (vbText) {
          const vbTitel = (data.antwort && data.antwort.vorbildTitel) || "So hat es Alex geschrieben:";
          h += `  <div class="lh-mail-vorbild-kasten">`;
          h += `    <p class="lh-mail-vorbild-titel">${esc(vbTitel)}</p>`;
          h += `    <p class="lh-mail-vorbild-text">${tx(vbText)}</p>`;
          h += `  </div>`;
        }
        h += `  <div class="lh-mail-reflexion-actions">`;
        h += `    <button type="button" class="chat-knopf" data-tun="mb-reflexion-fertig">${pikto("check")}<span>Meine E-Mail passt so</span></button>`;
        h += `    <button type="button" class="chat-knopf zweit" data-tun="mb-bearbeiten">E-Mail noch einmal bearbeiten</button>`;
        h += `  </div>`;
        h += `</div>`;
      }

      h += `</div>`;
      return h;
    }

    const INHALT = { anruf, sms: mitteilung, email: mitteilung, chat, webseite: appSeite, notiz, kontakt, schalter, video, shop, profil, berechtigung, perspektive, mailbox };

    /* Eine Szene: SMS und E-Mail stehen oben wie eine Benachrichtigung */
    function szene(liste, opt = {}) {
      const sortiert = [...(liste || [])].sort((a, b) => (istMitteilung(a) ? -1 : 0) - (istMitteilung(b) ? -1 : 0));
      return sortiert.map((el) => {
        if (el.appAnsichten && (opt.aktiv || (opt.konsequenz && hatNavKonsequenz(el, opt.an)))) return appUebung(el, opt);
        return INHALT[el.typ] ? INHALT[el.typ](el, opt) : "";
      }).join("");
    }
    const szeneTyp = (liste) => (liste || []).some((e) => e.typ === "anruf") ? "anruf" : "handy";
    /* Was man HÖRT, steht außerhalb des Handys */
    const gehoert = (text) => text ? `<div class="gehoert"><p class="wer">${pikto("anruf")}<span>${esc(T.amTelefon)}</span></p><p>${tx(text)}</p></div>` : "";
    /* Entscheidung: Frage als Überschrift der Gruppe, native Einzelauswahl, „Das nehme ich“ */
    /* „Weniger auf einmal“ (E41): höchstens zwei Antworten. Die Rolle der Antwort entscheidet, nicht ihre Stelle (L13, 28.11.2026).
       Meinungsfragen und Fragen ohne bewertete Antwort bleiben vollständig. Eine passende oder gleichwertige Antwort bleibt immer.
       Gibt es mehrere gleichwertige Wege, bleiben zwei davon (keine Festlegung auf einen Weg). Sonst bleibt die passende Antwort
       mit einem Gegenbeispiel; „Das geht auch“ entfällt zuerst. Die Reihenfolge der Aufgabe bleibt erhalten. */
    function aufZweiReduzieren(liste) {
      const gut = (item) => item.a.wertung === "passend" || item.a.wertung === "gleichwertig";
      if (liste.length <= 2 || liste.every((item) => item.a.wertung === "meinung" || item.a.wertung === "neutral")) return liste;
      const gute = liste.filter(gut);
      if (!gute.length) return liste;
      let behalten;
      if (gute.length >= 2) behalten = gute.slice(0, 2);
      else {
        const rest = liste.filter((item) => !gut(item));
        behalten = gute.concat([rest.find((item) => item.a.wertung !== "auchMoeglich") || rest[0]]);
      }
      return liste.filter((item) => behalten.includes(item));
    }
    function entscheidung(frage, antworten, opt = {}) {
      let liste = antworten.map((a, n) => ({ a, n }));
      if (istWenig() && liste.length > 2 && !opt.meinung) liste = aufZweiReduzieren(liste);
      return `${opt.meinung ? `<p class="meinung">💬 ${esc(T.meinung)} · ${esc(T.keinRichtig)}</p>` : ""}${opt.mehrereWege ? `<p class="meinung">${esc(T.mehrereWege)}</p>` : ""}
    <fieldset class="antworten"><legend class="lh-frage" id="lh-frage" tabindex="-1">${tx(frage)}</legend>${liste.map(({ a, n }) => `<label class="antwort"><input type="radio" name="lh-wahl" value="${n}"${opt.markiert === n ? " checked" : ""}><span>${tx(a.text)}</span></label>`).join("")}</fieldset>
    <button type="button" class="haupt" id="lh-nehmen"${opt.markiert == null ? " disabled" : ""}>${esc(T.nehmen)}</button>`;
    }
    /* Folge im Handy: sichtbare Reaktion nach einer Entscheidung/Handlung (optional) */
    function folge(f, von) {
      if (!f) return "";
      let h = `<div class="lh-folge">`;
      if (f.du) h += `<div class="chat ich"><p class="von">Du</p><p>${esc(f.du)}</p></div>`;
      if (f.sie) h += `<div class="chat"><p class="von">${esc(f.sieVon || von || "")}</p><p>${esc(f.sie)}</p></div>`;
      if (f.system) h += `<p class="lr-system" role="status">${esc(f.system)}</p>`;
      h += `</div>`;
      return h;
    }
    /* Rückmeldung: wertung passend | gleichwertig | auchMoeglich | unpassend (vorsichtig) | eigene | meinung | neutral */
    const artVon = (w, vors) => (w === "passend" || w === "gleichwertig" || w === "auchMoeglich") ? "gut" : w === "unpassend" ? (vors ? "vorsicht" : "problem") : "info";
    function rueckmeldung(wertung, opt = {}) {
      const art = artVon(wertung, opt.vorsichtig);
      const customKopf = opt.kopf ? t(opt.kopf) : "";
      const kopf = wertung === "eigene"
        ? ""
        : (customKopf || (wertung === "passend" ? T.gut : wertung === "gleichwertig" ? T.guterWeg : wertung === "auchMoeglich" ? T.auch : wertung === "unpassend" ? (opt.vorsichtig ? T.vorsichtig : T.problem) : T.keinRichtig));
      const zeichen = art === "gut" ? "✓" : art === "info" ? "i" : "!";
      const figurBild = art === "gut" ? "alex-tilda-erfolg.webp" : "alex-tilda-hilfe.webp";
      const sliEnv = ctx.lernumgebung || (typeof ctx.lernEinstellungen === "function" && ctx.lernEinstellungen() && ctx.lernEinstellungen().voreinstellung) ||
        ((global.SoLerneIch && typeof global.SoLerneIch.getState === "function")
          ? (global.SoLerneIch.getState().voreinstellung || "unterstuetzt")
          : "unterstuetzt");
      const erfolgObj = opt.erfolg || null;
      const erfolgTun = opt.erfolgTun ? t(opt.erfolgTun) : (erfolgObj && erfolgObj.tun ? t(erfolgObj.tun) : "");
      let erfolgReaktion = "";
      if (wertung !== "eigene" && sliEnv !== "frei") {
        if (opt.erfolgReaktion) erfolgReaktion = t(opt.erfolgReaktion);
        else if (erfolgObj) erfolgReaktion = sliEnv === "unterstuetzt" ? t(erfolgObj.reaktionGeschichte || erfolgObj.reaktionSonst) : t(erfolgObj.reaktionSonst || erfolgObj.reaktionGeschichte);
      }
      const kopfHtml = kopf
        ? `<div class="lh-erfolg-folge"><p class="rkopf ${art}" id="lh-rkopf" tabindex="-1"><span class="symbol" aria-hidden="true">${zeichen}</span><span>${esc(kopf)}</span></p></div>`
        : `<div class="lh-erfolg-folge" id="lh-rkopf" tabindex="-1"></div>`;
      const grundText = opt.text ? tx(opt.text) : "";
      const avatarHtml = sliEnv === "frei"
        ? ""
        : `<img class="lh-erfolg-avatar" src="${ctx.bilder}figures/${figurBild}" alt="" width="34" height="34" aria-hidden="true" onerror="this.hidden=true">`;
      const erfolgBlock = (erfolgTun || erfolgReaktion)
        ? `<div class="lh-erfolg-reaktion" aria-live="polite">${avatarHtml}<p>${erfolgTun ? `<strong>${esc(erfolgTun)}</strong>` : ""}${erfolgTun && erfolgReaktion ? " " : ""}${erfolgReaktion ? esc(erfolgReaktion) : ""}</p></div>`
        : (grundText ? `<div class="lh-erfolg-reaktion">${avatarHtml}<p><span class="warum">${esc(T.warum)}</span> ${grundText}</p></div>` : "");
      const grundUnten = (erfolgTun || erfolgReaktion) && grundText ? `<p>${grundText}</p>` : "";
      const uebungHinweisHtml = opt.uebungHinweis ? `<p class="lr-uebung"><strong>${tx(opt.uebungHinweis)}</strong></p>` : "";
      const trostHtml = opt.trost ? `<p class="lr-trost">${tx(opt.trost)}</p>` : "";
      const nochEinWegHtml = opt.nochEinWeg ? `<p class="deine"><strong>${esc(T.nochEinWeg)}</strong> ${tx(opt.nochEinWeg)}</p>` : "";
      const brueckeHtml = opt.bruecke ? `<p class="lr-bruecke">${tx(opt.bruecke)}</p>` : "";
      return {
        art,
        html: `${opt.folgeHtml || ""}${kopfHtml}
    ${opt.deine ? `<p class="deine">${esc(T.deineAntwort)} ${tx(opt.deine)}</p>` : ""}
    ${uebungHinweisHtml}${erfolgBlock}${grundUnten}${trostHtml}${nochEinWegHtml}${brueckeHtml}${opt.knoepfe || ""}`
      };
    }
    return { t, tx, pikto, knopf, istWenig, anruf, mitteilung, chat, chatNavigationModus, chatNavigationStartAnsicht, chatNavigationAnsicht, chatNavigationAktion, chatNavigationKonsequenz, chatNavigationZurueck, hatNavKonsequenz, appSeite, notiz, kontakt, schalter, video, shop, profil, berechtigung, perspektive, mailbox, szene, szeneTyp, gehoert, entscheidung, folge, rueckmeldung, istMitteilung };
  }

  /* ================= 2. Lernweg im Lern-Handy =================
     opt = {
       wurzel: Element (bekommt die Klasse .lh),
       lernweg: Lernweg im Format „lernhandy-1“ (FORMAT.md),
       regeln: REGELN aus regeln-de.js (für „Deine Regel:“), optional,
       stufe: "leicht" | "einfach" | "standard",
       piktogramme: Pfad zum Ordner der Piktogramme (mit / am Ende),
       nachZeichnen(info): wird nach jedem Zeichnen gerufen (für die Vorschau-Leiste),
       beenden(): was „Beenden“ tut (ohne Angabe: zurück zu Schritt 1)

       Eingebettete Betriebsart (Stufe 1 der Integration, 13.11.2026) – der Baustein ist ein Übungsteil in einer
       anderen Seite (später: Lern-App). Ohne eigene Leiste, ohne eigene Navigation unten, ohne Speicherung.
       eingebettet: true,
       nur: ["uebung"]              Arten oder ids der Schritte, die gezeigt werden (Vorgabe: nur die Übungen),
       ueberschrift: 2              Ebene der unsichtbaren Überschrift (2–6), damit die Seite ihre eine h1 behält,
       platz(): { hoehe, breite }   freier Platz in Pixeln (Vorgabe: Fensterhöhe und Breite der Wurzel),
       farben: "seite"              Farben der Lern-App übernehmen (--accent, --ink, --surface …; siehe lernhandy.css),
       beiZustand(info)             nach jedem Zeichnen: { schritt, art, i, anzahl, ansicht, ansichten, gesperrt, letzte, erledigt, kannZurueck, stufe, lese },
       beiHandlung(info)            nach jeder Handlung im Handy: { schritt, handlung, wertung, beendet, regel },
       beiAbschluss(info)           einmal, wenn eine Übung abgeschlossen ist: { schritt, handlung, wertung, regel },
       beiEnde()                    wenn weiter() hinter dem letzten gezeigten Schritt gerufen wird.
       Die Seite steuert über die Rückgabe: stufe(s), neuAufbauen() (nach Schriftwechsel), weiter(), zurueck(),
       vorleseText(), hilfe() und entfernen(). Schnittstelle: pilot/lernhandy/EINGEBETTET.md
     } */
  function lernweg(opt) {
    const L = opt.lernweg;
    const fehler = pruefen(L, opt.regeln).filter((m) => m.stufe === "fehler");
    if (fehler.length) console.warn("Lern-Handy: Lernweg hat Fehler im Format", fehler);
    /* Eingebettet: nur die gewählten Schritte zeigen. ALLE bleibt für Verweise (Vorbild nach Fehler, Rückblick). */
    const EIN = !!opt.eingebettet;
    const ALLE = L.schritte;
    const NUR_ALLE = opt.nur === "alle" || (Array.isArray(opt.nur) && opt.nur.includes("alle"));
    const NUR = NUR_ALLE ? ARTEN : (Array.isArray(opt.nur) && opt.nur.length ? opt.nur : ["uebung"]);
    const gewaehlt = (EIN && !NUR_ALLE) ? ALLE.filter((s) => NUR.includes(s.art) || NUR.includes(s.id)) : ALLE;
    if (EIN && !gewaehlt.length) console.warn("Lern-Handy: eingebettet ohne passenden Schritt, es werden alle gezeigt", L.id, NUR);
    const SEITEN = gewaehlt.length ? gewaehlt : ALLE;
    const ds1 = EIN && L.id === "ds1" ? opt.themenDs1 : null;
    const voll = SEITEN.map((_, i) => i);
    const startKanonisch = Math.max(0, Math.min(Number.isInteger(opt.schritt) ? opt.schritt : 0, SEITEN.length - 1));
    const signature = SEITEN.filter(b => b.id !== "anwendung" && b.id !== "s0-lage").map(b => b.id).join(",");
    const signaturen = {
      ds1: "s1,s2,s3,s4,auftrag",
      h2: "s1,s2,s3,s4,auftrag",
      "ek-post1": "s1,s2,s3,s4,s5",
      fb2: "s1,s2,s3,s4,s5,s6,auftrag",
      be1: "s1,s2-1,s2-2,s2-3,s2-4,s3,s4-1,s4-2,s4-3,s4-4,s5,s6-1,s6-2,s7,s8"
    };
    const pilot = EIN && NUR_ALLE && opt.lernformTexte && signature === signaturen[L.id] && ["gefuehrt", "unterstuetzt", "frei"].includes(opt.lernumgebung);
    /* Die vorhandene Darstellung der Muster bleibt verfügbar. Die aktiven Lernwege verwenden dieselbe Reihenfolge. */
    const e65Config = ["gefuehrt", "unterstuetzt", "frei"].includes(opt.lernumgebung) ? e65PlanFuer(L) : null;
    const e65Plan = e65Config ? e65Config[opt.lernumgebung] : null;
    const e65Aktiv = Boolean(EIN && e65Plan);
    const e65VollerWeg = Boolean(e65Aktiv && NUR_ALLE);
    /* Für andere Übungstypen gilt die Wahl weiterhin an Hilfe und Tipps. */
    const allgemein = EIN && !pilot && !e65Aktiv && ["gefuehrt", "unterstuetzt", "frei"].includes(opt.lernumgebung);
    const modus = (pilot || e65Aktiv || allgemein) ? opt.lernumgebung : null;
    const bePilot = pilot && L.id === "be1";
    const fbPilot = pilot && L.id === "fb2";
    const kurzPilot = pilot && !bePilot;
    const e65Folge = e65VollerWeg
      ? e65Plan.pflicht.map((id) => SEITEN.findIndex((s) => s.id === id)).filter((i) => i >= 0)
      : null;
    const gewuenscht = e65Folge && e65Folge.length
      ? e65Folge
      : !pilot
      ? voll
      : bePilot
        ? voll.filter((i) => modus === "gefuehrt" || (SEITEN[i].art !== "vorbild" && (modus !== "frei" || SEITEN[i].art !== "merksatz")))
        : fbPilot
          ? (modus === "frei" ? [3, 6] : modus === "unterstuetzt" ? [0, 3, 6] : [0, 1, 2, 3, 6])
          : (modus === "frei" ? [3, 4] : modus === "unterstuetzt" ? [0, 3, 4] : voll);
    /* FB2 (27.11.2026): Jede Lernform behält ihre eigene kürzere Folge. Wer auf einem Schritt gestoppt hat,
       den die eigene Folge nicht zeigt (frühere Schritte 5 und 6 oder ein Schritt einer anderen Lernform),
       kommt in der eigenen Lernform zur Jonas-Übung (Schritt 4) zurück. */
    const alterFb = fbPilot && [4, 5].includes(startKanonisch);
    const fbErsatz = fbPilot && !gewuenscht.includes(startKanonisch);
    const folge = e65Folge && e65Folge.length
      ? e65Folge
      : fbPilot
      ? gewuenscht
      : (startKanonisch > 0 && !gewuenscht.includes(startKanonisch) ? voll : gewuenscht);
    const reduziert = (pilot || e65VollerWeg) && folge !== voll;
    const folgeIndex = (i) => folge.indexOf(i);

    const EBENE = EIN ? Math.max(2, Math.min(6, Number(opt.ueberschrift) || 2)) : 1;
    let entfernt = false;   /* nach entfernen() tut der Baustein nichts mehr (auch keine späten Rückrufe) */
    const ctx = {
      stufe: opt.stufe || "leicht",
      lernumgebung: modus,
      lernEinstellungen: opt.lernEinstellungen,
      piktogramme: opt.piktogramme || "../assets/pictograms/",
      bilder: opt.bilder || (opt.piktogramme ? opt.piktogramme.replace(/pictograms\/$/, "") : "../assets/")
    };
    const BS = bausteine(ctx);
    const { t, tx, pikto, knopf } = BS;
    const W = opt.wurzel;
    W.classList.add("lh");
    W.classList.toggle("eingebettet", EIN);
    W.classList.toggle("farben-seite", EIN && opt.farben === "seite");   /* Farben der Seite übernehmen (lernhandy.css) */
    if (pilot || e65Aktiv || allgemein) W.dataset.learnEnv = modus;
    if (e65Aktiv) W.dataset.learnAdapter = "e65-referenz";
    else if (allgemein) W.dataset.learnAdapter = "vollstaendig";
    W.innerHTML = `
<header class="lernleiste" data-lh="leiste"${EIN ? " hidden" : ""}>
  <button type="button" class="leisten-knopf" data-lh="beenden">${pikto("no")}${esc(T.beenden)}</button>
  <div class="ort"><p class="titel" data-lh="titel"></p><p class="schritt" data-lh="schritt"></p><div class="balken" aria-hidden="true"><span data-lh="balken"></span></div></div>
  <button type="button" class="leisten-knopf" data-lh="vorlesen" aria-pressed="false">${pikto("vorlesen")}${esc(T.vorlesen)}</button>
  <button type="button" class="leisten-knopf" data-lh="hilfe">${pikto("help")}${esc(T.hilfe)}</button>
</header>
<${EIN ? "div" : "main"} class="buehne">
  <h${EBENE} class="sr-only" data-lh="h1" id="lh-h1" tabindex="-1"></h${EBENE}>
  <section class="lernbereich" data-lh="lern" aria-label="${esc(T.lernen)}"></section>
  <div class="handy" data-lh="handy" role="group" aria-label="${esc(T.handyName)}">
    <div class="handy-kopf" aria-hidden="true"><span>9:41</span><span class="kamera"></span><span>80 %</span></div>
    <div class="display" data-lh="display"></div>
    <div class="home-strich" aria-hidden="true"></div>
  </div>
</${EIN ? "div" : "main"}>
<nav class="unten" data-lh="unten" aria-label="${esc(T.leisteUnten)}"${EIN ? " hidden" : ""}><div>
  <button type="button" class="zurueck" data-lh="zurueck">${esc(T.zurueck)}</button>
  <button type="button" class="weiter" data-lh="weiter">${esc(T.weiter)}</button>
</div></nav>
<dialog data-lh="dialog"><div class="innen"><h2 data-lh="dtitel">${esc(T.hilfe)}</h2><div data-lh="dtext"></div><button type="button" class="haupt" data-lh="dzu">${esc(T.schliessen)}</button></div></dialog>`;
    const $ = (k) => W.querySelector(`[data-lh="${k}"]`);
    const q = (s) => W.querySelector(s);
    const D = { leiste: $("leiste"), lern: $("lern"), handy: $("handy"), display: $("display"), unten: $("unten"), h1: $("h1"), weiter: $("weiter"), zurueck: $("zurueck"), vorlesen: $("vorlesen"), dialog: $("dialog"), beenden: $("beenden") };

    /* Die eigenständige Ansicht wartet vor dem ersten Speichern auf den Kern. */
    let speicherBereit = false;
    let speichernBeimZeichnen = true;
    let zuletztGemerkt = null;
    let profilStand = null;
    const speicherMeldung = document.createElement("p");
    speicherMeldung.setAttribute("role", "status");
    speicherMeldung.setAttribute("aria-live", "polite");
    speicherMeldung.setAttribute("aria-atomic", "true");
    speicherMeldung.className = "lh-speicherstatus";
    if (!EIN) W.after(speicherMeldung);
    /* Zustand: Schritt i, Ansicht v im Schritt (Situation → Entscheidung → Rückmeldung).
       zeichnen() begrenzt v auf die nach dem Öffnen verfügbaren Ansichten. */
    const e65Vorher = e65Aktiv && opt.e65Zustand && typeof opt.e65Zustand === "object" ? opt.e65Zustand : null;
    const erledigtIds = new Set(Array.isArray(e65Vorher && e65Vorher.erledigtIds) ? e65Vorher.erledigtIds : []);
    const ueProSchritt = e65Vorher && e65Vorher.ueProSchritt && typeof e65Vorher.ueProSchritt === "object"
      ? JSON.parse(JSON.stringify(e65Vorher.ueProSchritt))
      : {};
    let uebergangsHinweis = false;
    let startSchritt = fbErsatz ? 3 : (reduziert && startKanonisch === 0 ? folge[0] : startKanonisch);
    let startAnsicht = startSchritt === startKanonisch && Number.isInteger(opt.ansicht) ? opt.ansicht : 0;
    if (e65VollerWeg) {
      const zielId = (e65Vorher && e65Vorher.schrittId)
        || (!opt.neustart && Number.isInteger(opt.schritt) && SEITEN[opt.schritt] ? SEITEN[opt.schritt].id : null);
      if (!e65Vorher) e65MerkstandUebernehmen(SEITEN, folge, zielId, erledigtIds);
      const wechsel = e65WechselSchritt(SEITEN, folge, zielId, erledigtIds, e65Vorher && e65Vorher.vorherPflichtIds);
      startSchritt = wechsel.index;
      uebergangsHinweis = wechsel.gewechselt;
      startAnsicht = !wechsel.gewechselt && Number.isInteger(opt.ansicht) ? opt.ansicht : 0;
    }
    const startId = SEITEN[startSchritt] ? SEITEN[startSchritt].id : null;
    const startUe = startId && ueProSchritt[startId] ? JSON.parse(JSON.stringify(ueProSchritt[startId])) : {};
    const z = {
      lage: null,
      i: startSchritt,
      v: startAnsicht,
      markiert: null,
      wahl: e65Vorher && e65Vorher.wahl && typeof e65Vorher.wahl === "object" ? { ...e65Vorher.wahl } : {},
      ue: startUe,
      alltag: e65Vorher && e65Vorher.alltag && typeof e65Vorher.alltag === "object" ? { ...e65Vorher.alltag } : {},
      lese: false
    };
    /* FB2: Die freiwillige weitere Lage (Meryem) ist eine Ansicht innerhalb von Schritt 4: kein eigener Schritt,
       keine Gutschrift, kein zweiter Abschluss. z.lage = { seite, ue } hält den Jonas-Stand für „Zurück“. */
    const seite = () => (z.lage ? z.lage.seite : SEITEN[z.i]);
    const fbLage = fbPilot && SEITEN[3] && SEITEN[3].lageAngebot && SEITEN[3].lageAngebot.schritt && SEITEN[3].lageAngebot.schritt.uebung
      ? SEITEN[3].lageAngebot : null;
    const schritt = (id) => ALLE.find((x) => x.id === id);
    const schrift = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 18;
    let handySchrift = 18;
    const zuKlein = () => handySchrift < 0.9 * schrift();

    /* In einer Übung bleibt der Auftrag im Haupttext. Nur vollständige
       Wiederholungen im Hinweis entfallen; zusätzliche Schritte bleiben. */
    function uebungsHinweisOhneDoppelung(hinweis, haupttext) {
      const saetze = (text) => {
        if (typeof Intl.Segmenter === "function") {
          return [...new Intl.Segmenter("de", { granularity: "sentence" }).segment(text)].map(x => x.segment);
        }
        return text.match(/[^.!?]+[.!?]+[”"»]?\s*|[^.!?]+$/g) || [text];
      };
      const normal = (text) => text.trim().replace(/\s+/g, " ");
      const schonDa = new Set((Array.isArray(haupttext) ? haupttext : [haupttext])
        .filter(x => typeof x === "string").flatMap(saetze).map(normal));
      return saetze(hinweis).filter(x => !schonDa.has(normal(x))).join("").trim();
    }

    /* ---------- Lernbereich: immer dieselbe Reihenfolge ----------
       Szene · Rollenvorbild / Transfer / Etikett · Text (groß) · weitere Texte · Hinweis · Regel · „Am Telefon hörst du:“ · Aufklappen */
    function lernbereich(lb = {}, textErsatz, szeneKey, bArt, extra) {
      const planHtml = extra?.plan && extra.plan !== opt.planImKopf
        ? `<p class="lr-ueben"><span>${esc(T.duUebst)}</span> ${esc(extra.plan)}</p>` : "";
      let alltagHtml = "";
      if (extra && extra.alltagswahl) {
        const aw = extra.alltagswahl;
        const aktivId = z.alltag[extra.id] || null;
        alltagHtml = `<div class="lr-sache-gruppe" role="group" aria-label="${esc(aw.titel)}">`
          + `<p class="lr-sache-titel"><strong>${esc(aw.titel)}</strong></p>`
          + `<p>${tx(aw.einleitung)}</p>`
          + `<div class="lr-sache-optionen">${(aw.optionen || []).map((o) =>
            `<button type="button" class="lr-sache-btn" data-tun="alltagswahl" data-schritt-id="${esc(extra.id)}" data-wahl-id="${esc(o.id)}" aria-pressed="${aktivId === o.id ? "true" : "false"}"><strong>${esc(o.titel)}</strong><span>${tx(o.text)}</span></button>`
          ).join("")}</div>`
          + (aktivId ? `<p class="lr-sache-ok" role="status">${tx(aw.gewaehlt)}</p>` : "")
          + `</div>`;
      }
      /* D7: lernbereich.regel ist true (Regel des Lernwegs) oder die id einer Regel (GE1: WhatsApp „echt“, Instagram „hilfe“) */
      const r = lb.regel ? (opt.regeln || []).find((x) => x.id === (typeof lb.regel === "string" ? lb.regel : L.regel)) : null;
      const regel = r ? (ctx.stufe === "leicht" ? r.kurz : r[ctx.stufe]?.kurz ?? r.kurz) : "";
      const werFigur = (lb.etikett === "tilda" || lb.etikett === "alex") ? lb.etikett : null;
      const istTransfer = lb.etikett === "transfer" || bArt === "transfer";
      const et = lb.etikett === "uebung" ? [pikto("exercise"), T.selbst] : (!werFigur && T.vorbild[lb.etikett]) ? [pikto("example"), T.vorbild[lb.etikett]] : null;
      const text = textErsatz != null ? textErsatz : t(lb.text);
      const liste = t(lb.aufklappen && lb.aufklappen.liste);
      const hinweis = t(lb.hinweis);
      const sichtbarerHinweis = bArt === "uebung" && hinweis
        ? uebungsHinweisOhneDoppelung(hinweis, [text, ...(lb.texte || []).map(x => t(x))].flat())
        : hinweis;
      /* Phase C: Ein Text kann je Stufe eine Liste von Absätzen sein (WA3: Leicht 5 Sätze, Einfach 3, Alltag 1).
         Jeder Absatz wird ein eigenes <p>. Eine Zeichenkette ergibt genau dasselbe wie vorher. */
      const absaetze = (x, cls) => (Array.isArray(x) ? x : [x]).filter((s) => s !== "").map((s) => `<p${cls}>${esc(s)}</p>`).join("");   /* D7: "" = in dieser Stufe bewusst kein Text */

      const istSituation = (szeneKey !== undefined);
      const themaPikto = THEMA_PIKTO[L.thema] || "themen";
      const themaTitel = THEMEN_NAMEN[L.thema] || "Thema";

      const szeneHtml = einstiegsbild(L, ctx.bilder, { szene: szeneKey }) || (istSituation && !postfachOhneBild(L)
        ? `<div class="lh-szene lh-szene-platzhalter" role="img" aria-label="Thema ${esc(themaTitel)}: Bildszene in Vorbereitung"><img class="lh-platzhalter-pikto" src="${ctx.piktogramme}${themaPikto}.svg" alt="" width="36" height="36" aria-hidden="true"><span class="lh-platzhalter-text">${esc(themaTitel)}</span></div>`
        : "");

      const kopfHtml = werFigur
        ? `<div class="lh-vorbild-kopf"><img class="lh-vorbild-figur" src="${ctx.bilder}figures/vormachen-${werFigur}.webp" alt="${werFigur === 'tilda' ? 'Tilda' : 'Alex'} macht es vor" width="54" height="54" onerror="this.src='${ctx.bilder}figures/vormachen-${werFigur}.webp'"><p class="etikett"><span>${esc(T.vorbild[werFigur])}</span></p></div>`
        : istTransfer
        ? `<div class="lh-transfer-kopf"><img class="lh-transfer-figur" src="${ctx.bilder}figures/alex-tilda-erfolg.webp" alt="Alex und Tilda freuen sich über deinen Lernerfolg" width="54" height="54" onerror="this.src='${ctx.bilder}figures/alex-tilda-erfolg.webp'"><p class="etikett">${pikto("check")}<span>${esc(T.auftrag)}</span></p></div>`
        : et
        ? `<p class="etikett">${et[0]}<span>${esc(et[1])}</span></p>`
        : "";

      return szeneHtml
        + planHtml
        + kopfHtml
        + (text ? absaetze(text, ` class="gross"`) : "")
        + (lb.texte || []).map((s) => absaetze(t(s), "")).join("")
        + (sichtbarerHinweis ? `<p class="hinweis">${esc(sichtbarerHinweis)}</p>` : "")
        + (regel ? `<p class="etikett">${pikto("remember")}<span>${esc(T.deineRegel)}</span></p><p class="gross">${esc(regel)}</p>` : "")
        + BS.gehoert(lb.gehoert)
        + alltagHtml
        + (lb.aufklappen ? `<details><summary>${esc(AUFKLAPPEN[lb.aufklappen.titel] || lb.aufklappen.titel)}</summary><ul>${(Array.isArray(liste) ? liste : []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul></details>` : "");
    }

    /* „Den anderen Weg ansehen“ (E59): Die Folge erscheint im Handy. Nur Anzeige – ändert weder
       Antwort noch Wertung, Versuch oder Lernstand und wird nicht gespeichert. */
    function andereWege(b) {
      if (!kurzPilot || b.id !== "s4" || b.lage || !z.ue.beendet || !b.uebung) return [];
      const letzte = z.ue.letzte || "";
      if (fbPilot) {
        const gewaehlt = letzte.startsWith("fb2_") ? "annehmen" : letzte;
        const alleKnoepfe = (b.handy || []).flatMap((el) => Array.isArray(el.knoepfe) ? el.knoepfe : []);
        return Object.entries(b.uebung.handlungen)
          .filter(([k]) => !k.startsWith("fb2_") && k !== gewaehlt)
          .map(([k, h]) => ({ label: (alleKnoepfe.find((x) => x.id === k) || {}).text, folge: h.text }))
          .filter((x) => x.label);
      }
      const liste = opt.lernformTexte.wasWaereWenn;
      if (!Array.isArray(liste)) return [];
      if (L.id === "ds1") {
        const label = letzte === "kontakteNein" ? "Erlauben" : "Nicht erlauben";
        return liste.filter((x) => x.label === label);
      }
      if (L.id === "ek-post1") return liste.filter((x) => x.label !== "Mit Bestell-Nummer antworten");
      return liste.filter((x) => x.label !== (letzte === "tonAnSelbst" ? "Einstellungen ansehen" : letzte === "tonAnHilfe" ? "Eine Person fragen" : ""));
    }
    const blickOffen = (b) => (z.blick && z.blick.id === b.id && z.blick.letzte === (z.ue.letzte || "") ? andereWege(b)[z.blick.n] : null);
    const andereWegeHtml = (liste, offen) => `<details class="v7-anderer-weg"${offen ? " open" : ""}><summary>${esc(T.andererWeg)}</summary>${offen ? "" : `<p>${esc(T.nurEinBlick)}</p>`}` +
      liste.map((x, n) => `<button type="button" class="zweit breit" data-tun="v7Blick" data-blick="${n}" aria-pressed="${offen === x}">${tx(x.label)}</button>`).join("") + `</details>`;

    /* ---------- Ansichten je Schritt: { handy: {typ, html, rand}, aussen, sperrt, ue } ---------- */
    function ansichten(b) {
      const v = [];
      const szene = { typ: BS.szeneTyp(b.handy), html: BS.szene(b.handy, { an: z.ue.an }) };
      const unitSzene = szeneVon(L, b);
      const zeigeSzene = (b.art === "situation" || b.id === "s1" || b.id === "s1-erleben") ? unitSzene : undefined;

      if (b.art === "entscheidung") {
        const kontext = lernbereich(b.lernbereich, null, zeigeSzene, b.art, b), a = b.aufgabe;
        const hatGleichwertig = (a.antworten || []).filter((x) => x.wertung === "passend" || x.wertung === "gleichwertig").length > 1;
        v.push({ handy: szene, aussen: kontext });
        const nochmal = `<details><summary>${esc(T.situation)}</summary>${kontext}</details>`;
        v.push({ handy: { typ: "lern", html: BS.entscheidung(a.frage, a.antworten, { meinung: !!a.meinung, mehrereWege: hatGleichwertig && !a.meinung, markiert: z.markiert }) }, aussen: nochmal, sperrt: true });
        const w = z.wahl[b.id];
        if (w != null) {
          const x = a.antworten[w];
          const gutWahl = x.wertung === "passend" || x.wertung === "gleichwertig";
          const andererGuter = gutWahl
            ? (a.antworten || []).find((cand, idx) => idx !== w && (cand.wertung === "passend" || cand.wertung === "gleichwertig" || cand.wertung === "auchMoeglich"))
            : x.wertung === "auchMoeglich"
              ? (a.antworten || []).find((cand, idx) => idx !== w && (cand.wertung === "passend" || cand.wertung === "gleichwertig"))
              : null;
          const anderText = x.nochEinWeg || (andererGuter ? andererGuter.text : "");
          const knoepfe = x.wertung === "unpassend"
            ? knopf("nochmal", T.nochmal) + (b.nachFehler ? knopf("vorbild", vorbildVon(b.nachFehler.vorbild).zusehen) : "")
            : ((x.folge || anderText) ? knopf("nochmal", T.andereWege) : "");
          const absender = ((b.handy || []).find((el) => el.von) || {}).von || "";
          const folgeHtml = x.folge ? BS.folge(x.folge, absender) : "";
          const r = BS.rueckmeldung(x.wertung, {
            vorsichtig: !!x.vorsichtig, kopf: x.kopf, text: x.rueckmeldung,
            erfolg: x.erfolg, erfolgTun: x.erfolgTun, erfolgReaktion: x.erfolgReaktion,
            nochEinWeg: anderText,
            folgeHtml, uebungHinweis: x.uebungHinweis !== undefined ? x.uebungHinweis : x.wertung === "unpassend", trost: x.trost, bruecke: x.bruecke,
            deine: x.text, knoepfe
          });
          v.push({ handy: { typ: "lern", html: r.html, rand: r.art }, aussen: nochmal });
        }
      } else if (b.art === "uebung") {
        v.push(uebung(b, zeigeSzene));
      } else if (b.art === "erinnern") {
        /* Rückblick auf eine frühere Meinungs-Frage: „{antwort}“ wird durch die gewählte Antwort ersetzt */
        const rb = b.rueckblick, ein = schritt(rb.schritt), w = ein ? z.wahl[ein.id] : null;
        const gewaehlt = w != null && !ein.aufgabe.antworten[w].unsicher;
        v.push({ handy: szene, aussen: lernbereich(b.lernbereich, gewaehlt ? t(rb.gewaehlt).replace("{antwort}", t(ein.aufgabe.antworten[w].text)) : t(rb.unsicher), zeigeSzene, b.art, b) });
      } else {
        /* situation, vorbild, merksatz, transfer: eine Ansicht – Szene im Handy, Lernbereich daneben */
        v.push({ handy: szene, aussen: lernbereich(b.lernbereich, null, zeigeSzene, b.art, b) });
      }

      if (ds1) {
        const an = v[0];
        const aufgabe = schritt("s4");
        const vorbild = schritt("s2");
        const merksatz = schritt("s3").lernbereich;
        const regel = lernbereich({ regel: merksatz.regel }) || lernbereich(merksatz);
        const beispiel = `<details class="v7-lern-hilfe"><summary>Tilda macht es vor</summary>
          ${lernbereich(vorbild.lernbereich)}${BS.szene(vorbild.handy)}</details>`;
        const tipp = `<p class="hinweis">${tx(aufgabe.lernbereich.hinweis)}</p>`;
        const nochmal = knopf("ds1Nochmal", T.nochmalUeben);
        if (b.id === "s1") {
          an.aussen += tipp + beispiel;
        } else if (b.id === "auftrag") {
          an.aussen = regel + an.aussen + nochmal;
        } else if (ds1ZeigtFolge()) {
          an.aussen = ds1 === "unterstuetzt" ? ""
            : regel + `<details><summary>Das kannst du im Alltag tun</summary>${lernbereich(schritt("auftrag").lernbereich)}</details>`;
          if (z.ue.beendet && ds1 !== "unterstuetzt") an.aussen += nochmal;
        } else {
          const lb = { ...b.lernbereich };
          if (ds1 !== "gefuehrt") delete lb.hinweis;
          an.aussen = lernbereich(lb, null, undefined, b.art)
            + `<details class="v7-lern-hilfe"><summary>${esc(T.hilfeZurAufgabe)}</summary>${ds1 === "gefuehrt" ? "" : tipp}${beispiel}</details>`;
        }
      }

      if (kurzPilot && reduziert && b.id === "s1" && modus === "unterstuetzt") {
        v[0].aussen = `<p class="gross"><strong>${opt.lernformTexte.fragt === "tilda" ? "Tilda:" : "Alex:"}</strong> ${esc(opt.lernformTexte.frage)}</p>` +
          `<details><summary>${esc(T.situation)}</summary>${v[0].aussen}</details>`;
      }
      if (b.e65Freiwillig) {
        const zurueckBtn = `<p class="v7-lage-kopf"><strong>${esc(b.e65KategorieTitel || E65_KATEGORIE_TITEL.anwendung)}</strong> · Freiwillige Übung</p>` +
          `<p>${knopf("e65FreiwilligZu", T.zurueckZumSchritt)}</p>`;
        for (const a of v) {
          a.aussen = zurueckBtn + a.aussen;
          a.sperrt = false;
        }
        return v;
      }
      if (b.lage) {
        const la = b.lage;
        for (const a of v) {
          a.aussen = `<p class="v7-lage-kopf"><strong>${esc(la.name)}</strong> · ${esc(la.gradText || "")}</p>` +
            lernbereich({ text: la.situation }) + a.aussen;
          a.sperrt = false;   /* freiwillig: „Weiter“ führt jederzeit zum Auftrag */
        }
        return v;
      }
      if (kurzPilot && reduziert && b.id === "s4" && modus !== "gefuehrt") {
        const vb = ALLE.find((x) => x.id === "s2");
        const ms = ALLE.find((x) => x.id === "s3");
        const sit = ALLE.find((x) => x.id === "s1");
        const hilfe = `<details class="v7-lern-hilfe"><summary>${esc(T.hilfeZurAufgabe)}</summary>${vb ? lernbereich(vb.lernbereich) : ""}${ms ? lernbereich(ms.lernbereich) : ""}</details>`;
        const lb = Object.assign({}, b.lernbereich);
        if (modus === "frei") {
          lb.text = opt.lernformTexte.werkstattAuftrag;
          delete lb.etikett;
        }
        const hinweis = lb.hinweis;
        delete lb.hinweis;
        for (const a of v) {
          a.aussen = lernbereich(lb, null, modus === "frei" ? szeneVon(L, sit) : undefined, b.art) +
            (hinweis ? `<details><summary>Tipp</summary><p>${tx(hinweis)}</p></details>` : "") +
            hilfe + (sit ? `<details><summary>${esc(T.situation)}</summary>${lernbereich(sit.lernbereich)}</details>` : "");
        }
      }
      if (e65Aktiv) {
        const schrittTipp = (b.hilfe && b.hilfe.tipp) || (b.lernbereich && b.lernbereich.hinweis);
        if (e65Plan.tippOffen && schrittTipp && !(b.lernbereich && b.lernbereich.hinweis)) {
          for (const a of v) {
            a.aussen = `<p class="v7-umgebung"><strong>Tipp:</strong> ${tx(schrittTipp)}</p>` + a.aussen;
          }
        }
        if (e65Plan.hinweisEingeklappt && b.lernbereich && b.lernbereich.hinweis) {
          const ohne = { ...b.lernbereich };
          delete ohne.hinweis;
          const original = lernbereich(b.lernbereich, null, zeigeSzene, b.art, b);
          const ersatz = lernbereich(ohne, null, zeigeSzene, b.art, b) + `<details class="v7-tipp-details"><summary>${esc(T.tippZurAufgabe)}</summary><p>${tx(b.lernbereich.hinweis)}</p></details>`;
          for (const a of v) {
            a.aussen = a.aussen.replace(original, ersatz);
          }
        }
        /* Verbindliche Sicherheitsinformationen (z. B. WA2: 116 116, Passwort sofort ändern, nicht deine Schuld)
           bleiben in allen drei Lernumgebungen verpflichtend sichtbar – ohne Textdoppelung. */
        if (e65Config.sicherheitsHinweisSchritt) {
          const sicherheitsSchritt = schritt(e65Config.sicherheitsHinweisSchritt);
          const zeigeSicherheit = !e65VollerWeg || (b.id === e65Config.sicherheitsZielSchritt && !e65Plan.pflicht.includes(e65Config.sicherheitsHinweisSchritt));
          const auf = sicherheitsSchritt && sicherheitsSchritt.lernbereich && sicherheitsSchritt.lernbereich.aufklappen;
          if (zeigeSicherheit && auf) {
            const aufListe = t(auf.liste);
            const aufTitel = AUFKLAPPEN[auf.titel] || auf.titel;
            const sichHtml = `<section class="lh-sicherheit" aria-label="${esc(aufTitel)}"><p class="lh-sicherheit-titel"><strong>${esc(aufTitel)}</strong></p><ul>${(Array.isArray(aufListe) ? aufListe : []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul></section>`;
            for (const a of v) a.aussen += sichHtml;
          }
        }
        /* Freiwillige Schritte sauber nach fachlicher Funktion getrennt (V170 §6) in einer ruhigen Klappbox. */
        const teile = [];
        if (!e65Plan.tippOffen && b.hilfe && b.hilfe.tipp) {
          teile.push(`<details class="v7-hilfe-gruppe"><summary>${esc(T.hilfeBeiAufgabe)}</summary><p>${tx(b.hilfe.tipp)}</p></details>`);
        }
        const freiwilligQuelle = e65VollerWeg
          ? (e65Plan.freiwillig || {})
          : {
              vorbild: ALLE.filter((x) => x.art === "vorbild").map((x) => x.id),
              erklaerung: ALLE.filter((x) => x.art === "merksatz").map((x) => x.id)
            };
        for (const kat of ["vorbild", "erklaerung", "wiederholung", "anwendung", "alltag"]) {
          const ids = Array.isArray(freiwilligQuelle[kat]) ? freiwilligQuelle[kat] : [];
          if (!ids.length) continue;
          const bloecke = ids.map((sid) => {
            const st = schritt(sid);
            if (!st) return "";
            if (st.art === "entscheidung" && kat === "anwendung") {
              const kurzTitel = st.plan || (st.teil ? t(st.teil) : "Weitere Übung ausprobieren");
              return `<div class="v7-freiwillig-aktion"><p>${esc(kurzTitel)}</p><button type="button" class="zweit breit" data-tun="e65Freiwillig" data-schritt-id="${esc(st.id)}" data-kat="${esc(kat)}">Freiwillig ausprobieren</button></div>`;
            }
            if (st.art === "erinnern") {
              const rb = st.rueckblick || {}, ein = rb.schritt ? schritt(rb.schritt) : null, w = ein ? z.wahl[ein.id] : null;
              const gewaehlt = w != null && ein && ein.aufgabe && ein.aufgabe.antworten[w] && !ein.aufgabe.antworten[w].unsicher;
              const txt = gewaehlt ? t(rb.gewaehlt).replace("{antwort}", t(ein.aufgabe.antworten[w].text)) : (rb.unsicher ? t(rb.unsicher) : null);
              return lernbereich(st.lernbereich, txt, undefined, st.art, st) + (st.handy && st.handy.length ? BS.szene(st.handy) : "");
            }
            if (st.art === "vorbild") {
              return lernbereich(st.lernbereich, null, undefined, st.art, st) + (st.handy && st.handy.length ? BS.szene(st.handy) : "");
            }
            return lernbereich(st.lernbereich, null, undefined, st.art, st);
          }).filter(Boolean).join("");
          if (bloecke) {
            teile.push(`<details class="v7-hilfe-gruppe" data-e65-kat="${esc(kat)}"><summary>${esc(E65_KATEGORIE_TITEL[kat] || kat)}</summary>${bloecke}</details>`);
          }
        }
        if (teile.length) {
          const offen = !e65VollerWeg && modus === "gefuehrt";
          const sammelHtml = `<details class="v7-lern-hilfe"${offen ? " open" : ""}><summary>${esc(T.hilfeUndSchritte)}</summary>${teile.join("")}</details>`;
          for (const a of v) a.aussen += sammelHtml;
        }
        if (uebergangsHinweis) {
          v[0].aussen = `<p class="v7-umgebung lh-wechsel-hinweis" role="status">${esc(t(E65_WECHSEL_HINWEIS))}</p>` + v[0].aussen;
        }
      }
      if (allgemein && ["uebung", "entscheidung"].includes(b.art)) {
        const modelle = ALLE.filter((x) => x.art === "vorbild");
        const merksatz = ALLE.find((x) => x.art === "merksatz");
        const schrittTipp = (b.hilfe && b.hilfe.tipp) || (b.lernbereich && b.lernbereich.hinweis);
        const hilfe = modelle.map((x) => lernbereich(x.lernbereich)).join("") + (merksatz ? lernbereich(merksatz.lernbereich) : "");
        if (modus === "gefuehrt" && schrittTipp && !(b.lernbereich && b.lernbereich.hinweis)) {
          for (const a of v) {
            a.aussen = `<p class="v7-umgebung"><strong>Tipp:</strong> ${tx(schrittTipp)}</p>` + a.aussen;
          }
        }
        if (hilfe) {
          for (const a of v) {
            a.aussen += `<details class="v7-lern-hilfe"${modus === "gefuehrt" ? " open" : ""}><summary>${esc(T.hilfeZurAufgabe)}</summary>${hilfe}</details>`;
          }
        }
        if (modus === "frei" && b.lernbereich && b.lernbereich.hinweis) {
          const ohne = { ...b.lernbereich };
          delete ohne.hinweis;
          const original = lernbereich(b.lernbereich, null, zeigeSzene, b.art);
          for (const a of v) {
            a.aussen = a.aussen.replace(original, lernbereich(ohne, null, zeigeSzene, b.art) + `<details><summary>Tipp</summary><p>${tx(b.lernbereich.hinweis)}</p></details>`);
          }
        }
      }
      if (bePilot && modus !== "gefuehrt" && !["vorbild", "merksatz"].includes(b.art)) {
        const models = ALLE.filter((x) => x.art === "vorbild");
        const ms = ALLE.find((x) => x.art === "merksatz");
        const html = `<details class="v7-lern-hilfe"><summary>${esc(T.hilfeZurAufgabe)}</summary>${models.map((m) => lernbereich(m.lernbereich)).join("")}${ms ? lernbereich(ms.lernbereich) : ""}</details>`;
        for (const a of v) a.aussen += html;
        if (b.id === "s5" && modus === "frei") {
          for (const a of v) a.aussen = `<p class="gross">${tx(opt.lernformTexte.werkstattAuftrag)}</p>` + a.aussen;
        }
      }
      if (fbPilot && b.id === "s4" && z.ue.beendet && fbLage) {
        for (const a of v) {
          a.aussen += `<div class="v7-lage-angebot"><button type="button" class="zweit breit" data-tun="v7Lage">${esc(T.nochEineLageAusprobieren)}` +
            `<span class="v7-lage-unterzeile">${esc(fbLage.name)} · ${esc(fbLage.gradText || "")}</span></button></div>`;
        }
      }
      if (fbPilot && b.id === "s4" && z.ue.beendet) {
        const wege = andereWege(b), offen = blickOffen(b);
        for (const a of v) {
          a.aussen += (wege.length ? andereWegeHtml(wege, offen) : "") + (modus === "frei" ? knopf("v7Nochmal", "Nochmal üben") : "");
        }
      }
      if (alterFb && b.id === "s4") {
        for (const a of v) a.aussen = `<p>Diese Übung wurde überarbeitet. Du kannst sie hier neu ausprobieren.</p>` + a.aussen;
      }
      if (kurzPilot && !fbPilot && b.id === "s4" && z.ue.beendet && Array.isArray(opt.lernformTexte.wasWaereWenn)) {
        const wege = andereWege(b), offen = blickOffen(b);
        if (wege.length) for (const a of v) a.aussen += andereWegeHtml(wege, offen);
        if (modus === "frei") {
          for (const a of v) a.aussen += knopf("v7Nochmal", "Nochmal üben");
        }
      }
      const blick = blickOffen(b);
      if (blick) {
        for (const a of v) {
          a.handy = { typ: "lern", html: `<p class="deine" id="lh-blick" tabindex="-1"><strong>${esc(T.nurEinBlick)}</strong></p><p class="gross">${tx(blick.label)}</p><p>${tx(blick.folge)}</p>${knopf("v7BlickZu", T.zurueckZurUebung)}` };
        }
      }
      if (pilot && !b.lage) {
        const figur = (wer) => (wer === "tilda" ? "Tilda" : "Alex");
        const satz = modus === "gefuehrt"
          ? (b.id === "s1" ? T.zeigtEsDir.replace("{figur}", figur(opt.lernformTexte.machtVor))
            : b.id === (bePilot ? "s5" : "s4") && !z.ue.beendet ? T.allein : "")
          : (kurzPilot && modus === "unterstuetzt" && b.id === "s1" ? T.brauchtRat.replace("{figur}", figur(opt.lernformTexte.fragt)) : "");
        if (satz) v[0].aussen = `<p class="v7-umgebung"><strong>${esc(satz)}</strong></p>` + v[0].aussen;
      }
      return v;
    }
    function vorbildVon(id) {
      const vb = schritt(id) || {};
      const wer = (vb.lernbereich && vb.lernbereich.etikett) || "tilda";
      return { seite: vb, wer, titel: T.vorbild[wer] || T.vorbild.tilda, zusehen: T.zusehen[wer] || T.zusehen.tilda };
    }

    function holeMbDaten(szId, el) {
      const speicher = (z.ue.mbDaten = z.ue.mbDaten || {});
      const key = String(szId || (el && el.szenarioId) || L.id || "ek-post1");
      if (!speicher[key]) {
        const szenarienListe = typeof MAILBOX_SZENARIEN !== "undefined" ? MAILBOX_SZENARIEN : null;
        const curSz = (szenarienListe && szenarienListe[szId]) || null;
        const roh = (el && el.mailbox) || (curSz && curSz.mailbox) || (typeof EK3_MAILBOX_PROTOTYP !== "undefined" ? EK3_MAILBOX_PROTOTYP : null);
        speicher[key] = roh ? JSON.parse(JSON.stringify(roh)) : null;
      }
      return speicher[key];
    }

    /* Übung im Handy: Anruf oder Chat mit bedienbaren Knöpfen; „Etwas sagen“ und jede Rückmeldung im Handy */
    function uebung(b, zeigeSzene) {
      const U = b.uebung, s = z.ue;
      const mbEl = b.handy && b.handy.find((e) => e.typ === "mailbox");
      if (mbEl) {
        s.mb = s.mb || { szenarioId: mbEl.szenarioId || L.szenarioId || L.id || "ek-post1", ordner: "inbox", mailId: null, modus: "liste", tab: "bausteine", starter: { a: "a1", b: "b1", c: "c1" }, freitext: "", r: null, gesendet: false, absenderOffen: false, linkOffen: false, anhangOffen: false, schreibTyp: "antwort" };
        if (s.mb.r) {
          const kn = knopf("zurueckMailbox", s.mb.r.wertung === "unpassend" ? T.nochmal : T.zumHandy) + (s.mb.r.wertung === "unpassend" && b.nachFehler ? knopf("vorbild", vorbildVon(b.nachFehler.vorbild).zusehen) : "");
          const r = BS.rueckmeldung(s.mb.r.wertung, { kopf: s.mb.r.kopf, text: t(s.mb.r.text), erfolg: s.mb.r.erfolg, erfolgTun: s.mb.r.erfolgTun, erfolgReaktion: s.mb.r.erfolgReaktion, deine: s.mb.r.deine ? t(s.mb.r.deine) : "", knoepfe: kn });
          return { handy: { typ: "lern", html: r.html, rand: r.art }, aussen: lernbereich(b.lernbereich, null, zeigeSzene, b.art), sperrt: !s.beendet, ue: true };
        }
        const mbDaten = holeMbDaten(s.mb.szenarioId, mbEl);
        const mbHtml = BS.mailbox(mbEl, { aktiv: true, ueState: s, stufe: ctx.stufe, mbDaten });
        return { handy: { typ: "handy", html: mbHtml }, aussen: lernbereich(b.lernbereich, null, zeigeSzene, b.art), sperrt: !s.beendet, ue: true };
      }
      const saetzeListe = U.saetze
        ? ((BS.istWenig() && Array.isArray(U.saetze.wenig) && U.saetze.wenig.length)
          ? U.saetze.antworten.filter((k) => U.saetze.wenig.includes(k.id))
          : U.saetze.antworten)
        : [];
      const anruf = b.handy.find((e) => e.typ === "anruf");
      if (anruf) {
        const oben = b.handy.filter((e) => e.typ !== "anruf");
        const saetze = U.saetze ? `<p class="lh-frage" id="lh-sagen" tabindex="-1">${tx(U.saetze.titel)}</p>${(saetzeListe.length ? saetzeListe : U.saetze.antworten).map((k) => knopf(k.id, t(k.text), "anruf-knopf breit")).join("")}` : "";
        const anrufAktiv = { typ: "anruf", html: BS.szene(oben) + BS.anruf(anruf, { aktiv: true, kompakt: oben.length > 0, an: s.an || {}, knoepfe: [...(anruf.knoepfe || []), ...(U.saetze ? ["sagen"] : [])] }) };
        let r = null;
        if (s.letzte) {
          const h = U.handlungen[s.letzte];
          const satz = U.saetze && U.saetze.antworten.find((k) => k.id === s.letzte);
          let kn = "";
          if (s.beendet) { if (s.letzte === U.ende && U.danach && !s.danach) kn = knopf(U.danach.handlung, T[U.danach.knopf] || U.danach.knopf); }
          else if (Array.isArray(h.folgeknoepfe) && h.folgeknoepfe.length) { kn = h.folgeknoepfe.map((fk) => knopf(fk.id, t(fk.text), "anruf-knopf breit")).join(""); }
          else kn = knopf("zurueckAnruf", h.wertung === "unpassend" ? T.nochmal : T.zumHandy) + (h.wertung === "unpassend" && b.nachFehler ? knopf("vorbild", vorbildVon(b.nachFehler.vorbild).zusehen) : "");
          /* textDavor: Rückmeldung einer anderen Handlung steht davor (z. B. erst „Auflegen“, dann „Selbst nachfragen“) */
          const text = h.textDavor && U.handlungen[h.textDavor] ? `${t(U.handlungen[h.textDavor].text)} ${t(h.text)}` : h.text;
          r = BS.rueckmeldung(h.wertung, { kopf: h.kopf, text, erfolg: h.erfolg, erfolgTun: h.erfolgTun, erfolgReaktion: h.erfolgReaktion, nochEinWeg: h.nochEinWeg, deine: satz ? satz.text : "", knoepfe: kn });
        }
        const handy = r ? { typ: "lern", html: r.html, rand: r.art } : s.sagenOffen ? { typ: "anruf", html: saetze + knopf("sagenZu", T.zumHandy) } : anrufAktiv;
        return { handy, aussen: lernbereich(b.lernbereich, null, zeigeSzene, b.art), sperrt: !s.beendet, ue: true };
      }
      const oben = b.handy;
      const navChat = oben.find(el => el.navigierbar);
      const saetze = U.saetze && (!navChat || BS.chatNavigationAnsicht(s.an, navChat) === "chat") ? `<div class="uebung-saetze"><p class="lh-frage" id="lh-sagen" tabindex="-1">${tx(U.saetze.titel)}</p>${(saetzeListe.length ? saetzeListe : U.saetze.antworten).map((k) => knopf(k.id, t(k.text), "chat-knopf breit")).join("")}</div>` : "";
      let r = null;
      if (s.letzte) {
        const h = U.handlungen[s.letzte];
        const satz = U.saetze && U.saetze.antworten.find((k) => k.id === s.letzte);
        let kn = "";
        const gutWahl = h.wertung === "passend" || h.wertung === "gleichwertig";
        const andererGuterEntry = gutWahl
          ? Object.entries(U.handlungen || {}).find(([hk, hv]) => hk !== s.letzte && hv && !(hv.folgeknoepfe && hv.folgeknoepfe.length) && (hv.wertung === "passend" || hv.wertung === "gleichwertig" || hv.wertung === "auchMoeglich"))
          : h.wertung === "auchMoeglich"
            ? Object.entries(U.handlungen || {}).find(([hk, hv]) => hk !== s.letzte && hv && !(hv.folgeknoepfe && hv.folgeknoepfe.length) && (hv.wertung === "passend" || hv.wertung === "gleichwertig"))
            : null;
        let andererLabel = h.nochEinWeg || "";
        if (!andererLabel && andererGuterEntry) {
          const ak = andererGuterEntry[0];
          const gefSatz = U.saetze && U.saetze.antworten.find((k) => k.id === ak);
          if (gefSatz) andererLabel = gefSatz.text;
          else {
            for (const el of (b.handy || [])) {
              const foundK = (el.knoepfe || []).find((kk) => (typeof kk === "string" ? kk : kk.id) === ak);
              if (foundK) { andererLabel = typeof foundK === "string" ? (T[foundK] || foundK) : foundK.text; break; }
            }
          }
        }
        if (s.beendet) {
          if (s.letzte === U.ende && U.danach && !s.danach) kn = knopf(U.danach.handlung, T[U.danach.knopf] || U.danach.knopf);
          if (h.folge || andererLabel) {
            kn += knopf("zurueckUebung", h.wertung === "unpassend" ? T.nochmal : T.andereWege)
              + (h.wertung === "unpassend" && b.nachFehler ? knopf("vorbild", vorbildVon(b.nachFehler.vorbild).zusehen) : "");
          }
        } else if (Array.isArray(h.folgeknoepfe) && h.folgeknoepfe.length) {
          kn = h.folgeknoepfe.map((fk) => knopf(fk.id, t(fk.text), "chat-knopf breit")).join("");
        } else {
          kn = knopf("zurueckUebung", h.wertung === "unpassend" ? T.nochmal : (T.zumChat || T.zumHandy)) + (h.wertung === "unpassend" && b.nachFehler ? knopf("vorbild", vorbildVon(b.nachFehler.vorbild).zusehen) : "");
        }
        const text = h.textDavor && U.handlungen[h.textDavor] ? `${t(U.handlungen[h.textDavor].text)} ${t(h.text)}` : h.text;
        const absender = ((b.handy || []).find((el) => el.von) || {}).von || "";
        const istNavKonsequenz = navChat && BS.hatNavKonsequenz(navChat, s.an);
        const folgeHtml = istNavKonsequenz
          ? BS.szene(oben, { an: s.an, konsequenz: true }) : h.folge ? BS.folge(h.folge, absender) : "";
        // GE1: Die Rückmeldung gehört in den sichtbaren Lernbereich.
        // Im Handy bleibt der blockierte Chat als sichtbare Folge stehen.
        const blockiert = istNavKonsequenz && BS.chatNavigationModus(navChat) === "ge1" &&
          BS.chatNavigationAnsicht(s.an, navChat) === "blockiert";
        r = BS.rueckmeldung(h.wertung, { kopf: h.kopf, text, erfolg: h.erfolg, erfolgTun: h.erfolgTun, erfolgReaktion: h.erfolgReaktion, nochEinWeg: andererLabel, folgeHtml: blockiert ? "" : folgeHtml, uebungHinweis: h.uebungHinweis !== undefined ? h.uebungHinweis : h.wertung === "unpassend", trost: h.trost, bruecke: h.bruecke, deine: satz ? satz.text : "", knoepfe: kn });
        if (blockiert) {
          return {
            handy: { typ: "handy", html: folgeHtml, rand: r.art },
            aussen: `<div class="lh-blockier-rueckmeldung">${r.html}</div>`,
            sperrt: !s.beendet,
            ue: true
          };
        }
      }
      const aktivHtml = BS.szene(oben, { aktiv: true, an: s.an || {}, antworten: U.handlungen }) + saetze;
      const handy = r ? { typ: "lern", html: r.html, rand: r.art } : { typ: "handy", html: aktivHtml };
      return { handy, aussen: lernbereich(b.lernbereich, null, zeigeSzene, b.art, b), sperrt: !s.beendet, ue: true };
    }

    /* ---------- Passt alles ins Handy im festen Format? Geprüft für alle Stufen, Schritte, Antworten ---------- */
    function passtAlles() {
      const d = D.display, merk = { ...z, wahl: { ...z.wahl }, ue: { ...z.ue } }, stufe = ctx.stufe;
      let ok = true;
      const pruefe = (h) => { d.className = `display typ-${h.typ}`; d.innerHTML = h.html; if (d.scrollHeight > d.clientHeight + 1) ok = false; };
      for (const st of STUFEN) for (const b of SEITEN) {
        ctx.stufe = st; z.i = SEITEN.indexOf(b);
        if (b.art === "uebung") {
          const U = b.uebung;
          if (!U || !U.handlungen) {
            ansichten(b).forEach((a) => pruefe(a.handy));
            continue;
          }
          for (const ue of [{}, { sagenOffen: true }, ...Object.keys(U.handlungen).map((k) => ({ letzte: k, beendet: k === U.ende || ["passend", "gleichwertig", "auchMoeglich", "eigene"].includes(U.handlungen[k].wertung) || (U.danach && k === U.danach.handlung) }))]) { z.ue = ue; ansichten(b).forEach((a) => pruefe(a.handy)); }
          continue;
        }
        const n = b.aufgabe ? b.aufgabe.antworten.length : 0;
        if (!n) { ansichten(b).forEach((a) => pruefe(a.handy)); continue; }
        for (let w = 0; w < n; w++) { z.wahl[b.id] = w; ansichten(b).forEach((a) => pruefe(a.handy)); }
      }
      Object.assign(z, merk); ctx.stufe = stufe;
      return ok;
    }

    /* ---------- Zeichnen ---------- */
    let aktuell = null;
    let hoerWahl = null;
    const lernSettings = () => (typeof opt.lernEinstellungen === "function" ? opt.lernEinstellungen() : (global.SoLerneIch && typeof global.SoLerneIch.getState === "function" ? global.SoLerneIch.getState() : null)) || {};
    function zeichnen(fokus) {
      hoerWahl = null;
      if (entfernt) return;
      const b = seite(), liste = ansichten(b);
      z.v = Math.max(0, Math.min(z.v, liste.length - 1));
      const an = liste[z.v];
      W.dataset.art = b.art;
      W.dataset.ansicht = String(z.v);
      D.display.className = `display typ-${an.handy.typ}${an.handy.rand ? " rand-" + an.handy.rand : ""}`;
      D.display.innerHTML = an.handy.html;
      D.lern.innerHTML = an.aussen;
      aktuell = { liste, an };
      /* D7: Ein Schritt kann zu einem Teil gehören (GE1: WhatsApp, Instagram, TikTok); der Teil steht im Kopf hinter dem Titel */
      const titel = t(L.titel), n = SEITEN.length;
      const anzeigeI = Math.max(0, folgeIndex(z.i)), anzeigeN = folge.length;
      $("titel").textContent = titel;
      D.h1.textContent = EIN ? `${titel} – ${T.handyName}` : `${titel}, ${T.schritt} ${anzeigeI + 1} von ${anzeigeN}`;
      $("schritt").textContent = `${b.teil ? t(b.teil) + " · " : ""}${T.schritt} ${anzeigeI + 1} von ${anzeigeN}`;
      $("balken").style.width = `${((anzeigeI + 1) / anzeigeN) * 100}%`;
      const letzte = z.v === liste.length - 1;
      const istLetzterSchritt = istWegEnde();
      D.weiter.hidden = !!an.sperrt && (an.ue || letzte);
      D.weiter.textContent = letzte && istLetzterSchritt ? T.fertig : T.weiter;
      D.zurueck.disabled = !z.lage && folgeIndex(z.i) <= 0 && z.v === 0;
      vorlesenStopp();
      if (fokus) {
        let el = q(fokus);
        if (ds1 && fokus === "#lh-rkopf" && !el?.textContent.trim()) {
          el = q(".lh-erfolg-reaktion p");
          if (el) el.tabIndex = -1;
        }
        el = el || D.h1;
        el.focus?.({ preventScroll: true });
        if (EIN) el.scrollIntoView?.({ block: "nearest" });   /* eingebettet: die Seite nicht an den Anfang rollen */
        else if (el === D.h1) window.scrollTo(0, 0);
        else el.scrollIntoView({ block: W.classList.contains("breit") ? "nearest" : "start" });
      }
      if (!EIN && global.SoLerneIch && typeof global.SoLerneIch.getState === "function") {
        const sliAuto = global.SoLerneIch.getState();
        const mbMod = (z.ue && z.ue.mb && z.ue.mb.modus) || "";
        const schrittKey = `${z.i}:${z.v}:${(z.ue && z.ue.letzte) || ""}:${mbMod}:${(z.ue && z.ue.an && z.ue.an.chatAnsicht) || ""}`;
        if (sliAuto.zugang === "hoeren" && z.i > 0 && !sliAuto.screenreader && schrittKey !== letzterAutoLeseKey) {
          letzterAutoLeseKey = schrittKey;
          clearTimeout(autoLeseTimer);
          autoLeseTimer = setTimeout(() => {
            if (entfernt || !W.isConnected) return;
            if (!global.speechSynthesis || typeof global.SpeechSynthesisUtterance !== "function") return;
            const stimme = stimmeDesGeraets();
            if (!stimme) {
              if (!stimmeFehltGemeldet && D.lern && !D.lern.querySelector(".lh-audio-hinweis")) {
                stimmeFehltGemeldet = true;
                const p = document.createElement("p");
                p.className = "hinweis lh-audio-hinweis";
                p.textContent = VORLESE_HINWEIS.fehlend;
                D.lern.appendChild(p);
              }
              return;
            }
            vorlesenStart(vorleseText());
          }, 140);
        }
      }
      if (D.display.scrollHeight > D.display.clientHeight + 1) console.warn("Lern-Handy: Display zu voll", b.id, z.v);
      speichereFortschritt({ i: z.i, v: z.v, n, id: b.id });
      opt.nachZeichnen && opt.nachZeichnen({ i: z.i, v: z.v, id: b.id, art: b.art, ...(b.grad ? { grad: b.grad } : {}), lese: z.lese, anzahl: n, stufe: ctx.stufe });
      melden("beiZustand", zustandFuerSeite());
    }
    /* Rückrufe an die Seite: Ein Fehler dort darf den Baustein nicht anhalten */
    function melden(name, info) {
      if (entfernt || typeof opt[name] !== "function") return;
      if (EIN && !W.isConnected) return;   /* Wurzel gerade nicht im Dokument (z. B. Sprachwahl der Seite): nichts melden */
      try { opt[name](info); } catch (e) { console.warn("Lern-Handy: Fehler im Rückruf " + name, e); }
    }
    /* Was die Seite für ihre eigenen Knöpfe braucht – dieselbe Logik wie „Weiter“ und „Zurück“ der eigenen Leiste */
    function ds1ZeigtFolge() {
      return !!z.ue.letzte && z.ue.letzte !== "wofuer";
    }

    function istWegEnde() {
      return folgeIndex(z.i) === folge.length - 1 && (!e65VollerWeg ||
        folge.every(i => i === z.i || erledigtIds.has(SEITEN[i].id)));
    }

    function zustandFuerSeite() {
      const b = seite(), an = aktuell ? aktuell.an : null, liste = aktuell ? aktuell.liste : [];
      const antwortZurueck = !!(an && an.ue && !z.ue.beendet && (z.ue.letzte || z.ue.sagenOffen || (z.ue.mb && z.ue.mb.r)));
      const abschnitt = ds1 === "gefuehrt" ? (b.id === "s1" ? 1 : ds1ZeigtFolge() ? 3 : 2)
        : b.id === "auftrag" ? 3 : ds1ZeigtFolge() ? 2 : 1;
      return {
        ...(ds1 ? { abschnitt } : {}),
        schritt: b.id, art: b.art, ...(b.grad ? { grad: b.grad } : {}), i: z.i, anzahl: SEITEN.length,
        anzeigeI: Math.max(0, folgeIndex(z.i)), anzeigeAnzahl: folge.length, ansicht: z.v, ansichten: liste.length,
        gesperrt: !!D.weiter.hidden,
        letzte: !z.lage && istWegEnde() && z.v === liste.length - 1,
        erledigt: b.art === "uebung" ? !!z.ue.beendet : b.aufgabe ? z.wahl[b.id] != null : null,
        kannZurueck: !D.zurueck.disabled || antwortZurueck || !!(ds1 && z.ue.letzte), stufe: ctx.stufe, lese: z.lese
      };
    }

    function speichereFortschritt(info, istFertig = false) {
      if (EIN || !speicherBereit || !speichernBeimZeichnen || !L.id) return;
      const h = lernstandHolen();
      if (!h?.ls?.enabled || global.PK.stempel(h.id) !== profilStand) return;
      const eintrag = { i: info.i, v: info.v, abgeschlossen: istFertig };
      const signatur = JSON.stringify(eintrag);
      if (zuletztGemerkt === signatur) return;
      zuletztGemerkt = signatur;
      const abschluss = istFertig ? { themaId: L.thema || (typeof KURZWEGE !== "undefined" ? KURZWEGE[L.id]?.thema : null) || null,
        regel: L.regel || null } : null;
      global.PK.handySchreiben(h.id, L.id, eintrag, abschluss).then(ok => {
        if (!ok && zuletztGemerkt === signatur) zuletztGemerkt = null;
      });
    }

    function speichereFertig() {
      speichereFortschritt({ i: z.i, v: z.v }, true);
    }

    function zeigeAbschluss() {
      const titel = typeof L.titel === "string" ? L.titel : (L.titel[ctx.stufe] || L.titel.leicht || L.id);
      const ms = SEITEN.find((x) => x.art === "merksatz");
      const msText = ms && ms.lernbereich ? tx(ms.lernbereich.text) : "";
      $("dtitel").textContent = T.dasMerkeIchMir;
      $("dtext").innerHTML = `
        <div class="lh-dialog-figur"><img src="${ctx.bilder}figures/alex-tilda-erfolg.webp" alt="Alex und Tilda" width="72" height="72" onerror="this.src='${ctx.bilder}figures/alex-tilda-erfolg.webp'"></div>
        ${msText ? `<p class="gross" style="margin-bottom:0.5em;text-align:center;"><strong>${msText}</strong></p>` : ""}
        <p style="text-align:center;">Du hast „${esc(titel)}“ geübt.</p>
        <div style="display:grid;gap:8px;margin-top:1em;">
          <a href="index.html" class="haupt" style="display:flex;align-items:center;justify-content:center;text-decoration:none;min-height:48px;">${esc(T.fuerHeuteAufhoeren)}</a>
          <a href="index.html#referenz-lernwege" class="zweit" style="display:flex;align-items:center;justify-content:center;text-decoration:none;min-height:48px;">${esc(T.nochEineLage)}</a>
          <button type="button" class="zweit" id="lh-nochmal-btn" style="min-height:48px;">${esc(T.nochmalUeben)}</button>
        </div>
      `;
      $("dzu").style.display = "none";
      D.dialog.showModal();
      const nochmalBtn = W.querySelector("#lh-nochmal-btn");
      if (nochmalBtn) {
        nochmalBtn.onclick = () => {
          $("dzu").style.display = "";
          D.dialog.close();
          z.i = 0; z.v = 0; z.ue = {}; z.markiert = null;
          zeichnen("#lh-h1");
          window.scrollTo(0, 0);
        };
      }
    }

    /* ---------- Größe: einmal für den ganzen Lernweg ----------
       1. Festes Format 9 : 19,5 – darf mit der Schrift wachsen, aber nie höher als der freie Platz.
       2. Ist die Schrift im Handy dann kleiner als gewählt oder passt nicht alles: Handy in Lesegröße. */
    let platzBreite = window.innerWidth;
    function masse() {
      const h = D.handy, st = W.style;
      h.classList.remove("lese");
      st.setProperty("--hw", "100%"); h.style.display = "none";   /* zum Messen: kein altes, breites Handy bläht die Breite auf */
      void W.offsetWidth;
      const rem = schrift();
      /* Eingebettet zählt der Platz, den die Seite lässt: opt.platz() oder die Breite der Wurzel */
      const frei = EIN && typeof opt.platz === "function" ? (opt.platz() || {}) : {};
      const fensterH = frei.hoehe > 0 ? frei.hoehe : window.innerHeight;
      platzBreite = frei.breite > 0 ? frei.breite : (EIN && W.clientWidth > 0 ? W.clientWidth + 24 : window.innerWidth);
      const raum = Math.max(fensterH - D.leiste.offsetHeight - D.unten.offsetHeight - 32, 12 * rem);
      const breite = platzBreite - 24, hoch = raum * 9 / 19.5;
      const basis = Math.floor(Math.max(Math.min((fensterH - 150) * 9 / 19.5, breite, 430), Math.min(250, breite)));
      const w = Math.floor(Math.max(basis, Math.min(basis * rem / 18, hoch, breite)));
      h.style.display = "";
      return { rem, raum, breite, basis, w };
    }
    function setzen(w, hf) {
      const st = W.style;
      handySchrift = hf;
      st.setProperty("--hf", hf.toFixed(2) + "px");
      st.setProperty("--hw", w + "px");
      st.setProperty("--hh", Math.round(w * 19.5 / 9) + "px");
      W.classList.toggle("breit", platzBreite >= w + 16 * schrift() + 80);
    }
    function neuAufbauen() {
      if (entfernt) return;
      const m = masse();
      if (ds1) {
        /* Die eingebettete Aufgabe wächst mit ihrem Inhalt. Es scrollt die Seite. */
        setzen(Math.floor(Math.min(m.breite, 392)), m.rem);
        z.lese = true;
        W.style.setProperty("--hmin", "0px");
        D.handy.classList.add("lese");
      } else {
        setzen(m.w, 18 * m.w / m.basis);
        z.lese = zuKlein() || !passtAlles();
      }
      if (z.lese && !ds1) {
        const w = Math.floor(Math.min(m.breite, 17 * m.rem));
        setzen(w, m.rem);
        W.style.setProperty("--hmin", Math.round(Math.min(w * 19.5 / 9, m.raum)) + "px");
        D.handy.classList.add("lese");
      }
      if (!EIN) document.documentElement.style.scrollPaddingBottom = (D.unten.offsetHeight + 8) + "px";
      zeichnen();
    }
    let warte = 0;
    const beiGroesse = () => {
      if (EIN && !W.isConnected) return;   /* nicht ins Leere zeichnen; wieder eingehängt zeichnet neuAufbauen() oder stufe() */
      cancelAnimationFrame(warte); warte = requestAnimationFrame(neuAufbauen);
    };
    window.addEventListener("resize", beiGroesse);

    /* ---------- Bedienung ---------- */
    const v7Abgeschlossene = new Set(Array.isArray(e65Vorher && e65Vorher.abgeschlosseneIds) ? e65Vorher.abgeschlosseneIds : []);
    function merkeSchrittStand() {
      const akt = seite();
      if (!akt || akt.e65Freiwillig) return;
      if (akt.art === "uebung") {
        ueProSchritt[akt.id] = JSON.parse(JSON.stringify(z.ue || {}));
        if (z.ue && z.ue.beendet) erledigtIds.add(akt.id);
      } else if (akt.aufgabe) {
        if (z.wahl[akt.id] != null) erledigtIds.add(akt.id);
      } else {
        erledigtIds.add(akt.id);
      }
    }
    function ladeSchrittUe(id) {
      return id && ueProSchritt[id] ? JSON.parse(JSON.stringify(ueProSchritt[id])) : {};
    }
    function weiter() {
      if (entfernt || D.weiter.hidden || !aktuell) return;
      const { liste } = aktuell;
      z.blick = null;
      uebergangsHinweis = false;
      if (z.lage && z.lage.seite && z.lage.seite.e65Freiwillig) {
        if (z.v < liste.length - 1) { z.v++; return zeichnen(liste[z.v]?.sperrt ? "#lh-frage" : "#lh-h1"); }
        z.ue = z.lage.ue; z.v = z.lage.v || 0; z.lage = null; z.markiert = null;
        return zeichnen("#lh-h1");
      }
      if (z.v < liste.length - 1) { z.v++; return zeichnen(liste[z.v]?.sperrt ? "#lh-frage" : "#lh-h1"); }
      merkeSchrittStand();
      const naechster = folge[folgeIndex(z.i) + 1]
        ?? (e65VollerWeg ? folge.find(i => !erledigtIds.has(SEITEN[i].id)) : undefined);
      if (naechster !== undefined) {
        z.i = naechster; z.v = 0; z.markiert = null; z.lage = null;
        if (!ds1 || seite().id !== "auftrag") z.ue = e65Aktiv ? ladeSchrittUe(seite().id) : {};
        zeichnen("#lh-h1");
        if (!EIN) window.scrollTo(0, 0);
      } else if (EIN) {
        melden("beiEnde");   /* eingebettet: kein eigener Abschluss-Dialog, nichts speichern */
      } else {
        speichereFertig();
        if (typeof opt.beenden === "function") opt.beenden();
        else zeigeAbschluss();
      }
    }
    function mbMelden(handlung, wertung, warBeendet) {
      const info = { schritt: seite().id, handlung, wertung, regel: L.regel || null };
      melden("beiHandlung", { ...info, beendet: !!z.ue.beendet });
      if (!warBeendet && z.ue.beendet && (!pilot || !v7Abgeschlossene.has(seite().id))) {
        if (pilot) v7Abgeschlossene.add(seite().id);
        melden("beiAbschluss", info);
      }
    }
    function zurueck() {
      if (ds1 && seite().id === "s4" && z.ue.letzte) {
        z.ue = {};
        return zeichnen("#lh-h1");
      }
      if (blickOffen(seite())) { z.blick = null; return zeichnen(".v7-anderer-weg summary"); }
      z.blick = null;
      if (aktuell.an.ue && !z.ue.beendet && z.ue.mb && z.ue.mb.r) {
        const smb = z.ue.mb;
        smb.r = null;
        smb.modus = smb.vorherModus || (smb.mailId ? "detail" : "liste");
        return zeichnen();
      }
      if (aktuell.an.ue && !z.ue.beendet && (z.ue.letzte || z.ue.sagenOffen)) {
        // Rückkehr aus einer Rückmeldung: dieselbe Navigation wie bei „Nochmal versuchen“.
        const navChat = (seite().handy || []).find(el => el.navigierbar);
        if (navChat) BS.chatNavigationZurueck(navChat, z.ue.an, z.ue.letzte);
        z.ue.letzte = null; z.ue.sagenOffen = false;
        return zeichnen();
      }
      if (z.lage) {
        const warE65 = !!(z.lage.seite && z.lage.seite.e65Freiwillig);
        const vorV = z.lage.v || 0;
        z.ue = z.lage.ue; z.lage = null; z.v = warE65 ? vorV : 0; z.markiert = null;
        return zeichnen(warE65 ? "#lh-h1" : "[data-tun='v7Lage']");
      }
      uebergangsHinweis = false;
      if (z.v > 0) { z.v--; return zeichnen("#lh-h1"); }
      if (folgeIndex(z.i) > 0) {
        merkeSchrittStand();
        const vomAuftrag = ds1 && seite().id === "auftrag";
        z.i = folge[folgeIndex(z.i) - 1]; z.v = 99;
        if (!vomAuftrag) z.ue = e65Aktiv ? ladeSchrittUe(seite().id) : {};
        zeichnen("#lh-h1");
      }
    }
    function ueTun(k) {
      const s = z.ue; s.an = s.an || {};
      const navChat = (seite().handy || []).find(el => el.navigierbar);
      if (k.startsWith("chatnav-")) {
        if (BS.chatNavigationAktion(navChat, s.an, k)) {
          if (e65Aktiv && !seite().e65Freiwillig) ueProSchritt[seite().id] = JSON.parse(JSON.stringify(s));
          zeichnen("#lh-chatnav-kopf");
        }
        return;
      }
      if (k.startsWith("mb-") || k === "zurueckMailbox") {
        const b = seite();
        const szId = (z.ue.mb && z.ue.mb.szenarioId) || (b.handy && b.handy.find(e => e.szenarioId)?.szenarioId) || (typeof L !== "undefined" && (L.szenarioId || L.id)) || "ek-post1";
        const smb = z.ue.mb = z.ue.mb || { szenarioId: szId, ordner: "inbox", mailId: null, modus: "liste", tab: "bausteine", starter: { a: "a1", b: "b1", c: "c1" }, freitext: "", r: null, gesendet: false, absenderOffen: false, linkOffen: false, anhangOffen: false, schreibTyp: "antwort" };
        const mbEl = b.handy && b.handy.find((e) => e.typ === "mailbox");
        const data = holeMbDaten(smb.szenarioId || szId, mbEl);
        const warBeendet = !!z.ue.beendet;

        const activeMail = (data && data.ordner && data.ordner.inbox || []).find((m) => m.id === smb.mailId) || (data && data.ordner && data.ordner.inbox && data.ordner.inbox[0]);
        const dynEmpfaenger = activeMail ? activeMail.von.adresse : (data && data.neuEmpfaenger || "service@lernplattform-post.de");
        const dynBetreff = activeMail ? {
          leicht: `Re: ${typeof activeMail.betreff === "object" ? activeMail.betreff.leicht : activeMail.betreff}`,
          einfach: `Re: ${typeof activeMail.betreff === "object" ? activeMail.betreff.einfach : activeMail.betreff}`,
          standard: `Re: ${typeof activeMail.betreff === "object" ? activeMail.betreff.standard : activeMail.betreff}`
        } : { leicht: "Re: Nachricht", einfach: "Re: Nachricht", standard: "Re: Nachricht" };

        const planeAutoAntwort = (customReply) => {
          const reply = customReply || (data && data.antwort && data.antwort.automatischeAntwort);
          if (!reply) return;
          setTimeout(() => {
            if (!W.isConnected || z.ue.mb !== smb) return;
            data.ordner.inbox = (data.ordner.inbox || []).filter((m) => m.id !== reply.id && !m._autoReply);
            const copy = JSON.parse(JSON.stringify(reply));
            copy._autoReply = true;
            data.ordner.inbox.unshift(copy);
            if (!smb.r && smb.modus === "liste" && smb.ordner === "inbox") zeichnen();
          }, 1500);
        };

        if (k.startsWith("mb-wechsel-")) {
          const zielSz = k.replace("mb-wechsel-", "");
          smb.szenarioId = zielSz;
          smb.ordner = "inbox";
          smb.modus = "liste";
          smb.mailId = null;
          smb.r = null;
          smb.v7Preview = null;
          smb.absenderOffen = false;
          smb.linkOffen = false;
          smb.anhangOffen = false;
          return zeichnen();
        }

        if (k === "mb-ordner-inbox") { smb.ordner = "inbox"; smb.modus = "liste"; smb.mailId = null; smb.v7Preview = null; return zeichnen(); }
        if (k === "mb-ordner-sent") { smb.ordner = "sent"; smb.modus = "liste"; smb.mailId = null; smb.v7Preview = null; return zeichnen(); }
        if (k === "mb-ordner-trash") { smb.ordner = "trash"; smb.modus = "liste"; smb.mailId = null; smb.v7Preview = null; return zeichnen(); }
        if (k.startsWith("mb-mail-")) { smb.mailId = k.replace("mb-mail-", ""); smb.modus = "detail"; smb.absenderOffen = false; smb.linkOffen = false; smb.anhangOffen = false; return zeichnen(); }
        if (k === "mb-zurueck-liste") { smb.modus = "liste"; smb.mailId = null; smb.absenderOffen = false; smb.linkOffen = false; smb.anhangOffen = false; return zeichnen(); }
        if (k === "mb-pruefe-absender") { smb.absenderOffen = !smb.absenderOffen; return zeichnen(); }
        if (k === "mb-link-pruefen") { smb.linkOffen = !smb.linkOffen; return zeichnen(); }
        if (k === "mb-anhang-pruefen") { smb.anhangOffen = !smb.anhangOffen; return zeichnen(); }

        if (k === "mb-neu") {
          smb.modus = "schreiben";
          smb.schreibTyp = "neu";
          smb.mailId = null;
          smb.tab = smb.tab || "bausteine";
          return zeichnen();
        }

        if (k === "mb-vorlesen-detail" && data) {
          const curMail = (data.ordner[smb.ordner] || []).find((m) => m.id === smb.mailId) || (data.ordner.inbox || [])[0];
          /* gemeinsamer Vorlese-Ablauf: nur Gerätestimme, sonst Hinweis (§14) */
          if (curMail) vorlesenStart(`Von ${curMail.von.name}. Betreff: ${t(curMail.betreff)}. Nachricht: ${t(curMail.text)}`);
          return;
        }

        if (k === "mb-gefahr-melden" && data) {
          const mIdx = (data.ordner[smb.ordner] || []).findIndex(m => m.id === smb.mailId);
          if (mIdx !== -1) {
            const m = data.ordner[smb.ordner].splice(mIdx, 1)[0];
            data.ordner.trash = data.ordner.trash || [];
            data.ordner.trash.push(m);
          }
          z.ue.beendet = true;
          smb.mailId = null;
          smb.modus = "liste";
          const meldung = data.gefahrAktionen && data.gefahrAktionen.melden;
          const w = (meldung && meldung.wertung) || "passend";
          if (meldung) {
            smb.r = { wertung: w, text: meldung.rueckmeldung };
            zeichnen("#lh-rkopf");
          } else {
            zeichnen();
          }
          mbMelden(k, w, warBeendet);
          return;
        }

        if (k === "mb-gefahr-loeschen" && data) {
          const mIdx = (data.ordner[smb.ordner] || []).findIndex(m => m.id === smb.mailId);
          if (mIdx !== -1) {
            const m = data.ordner[smb.ordner].splice(mIdx, 1)[0];
            data.ordner.trash = data.ordner.trash || [];
            data.ordner.trash.push(m);
          }
          z.ue.beendet = true;
          smb.mailId = null;
          smb.modus = "liste";
          const loesch = data.gefahrAktionen && data.gefahrAktionen.loeschen;
          const w = (loesch && loesch.wertung) || "passend";
          if (loesch) {
            smb.r = { wertung: w, text: loesch.rueckmeldung };
            zeichnen("#lh-rkopf");
          } else {
            zeichnen();
          }
          mbMelden(k, w, warBeendet);
          return;
        }

        if (k === "mb-gefahr-antworten" && data) {
          if (data.gefahrAktionen && data.gefahrAktionen.antworten) {
            const w = data.gefahrAktionen.antworten.wertung || "unpassend";
            smb.vorherModus = smb.modus;
            smb.r = { wertung: w, text: data.gefahrAktionen.antworten.rueckmeldung };
            zeichnen("#lh-rkopf");
            mbMelden(k, w, warBeendet);
            return;
          }
        }

        if (k === "mb-link-klick" && data) {
          if (data.gefahrAktionen && data.gefahrAktionen.linkKlick) {
            const w = data.gefahrAktionen.linkKlick.wertung || "unpassend";
            smb.vorherModus = smb.modus;
            smb.r = { wertung: w, text: data.gefahrAktionen.linkKlick.rueckmeldung };
            zeichnen("#lh-rkopf");
            mbMelden(k, w, warBeendet);
            return;
          }
        }

        if (k === "mb-anhang-klick" && data) {
          if (data.gefahrAktionen && data.gefahrAktionen.anhangKlick) {
            const w = data.gefahrAktionen.anhangKlick.wertung || "unpassend";
            smb.vorherModus = smb.modus;
            smb.r = { wertung: w, text: data.gefahrAktionen.anhangKlick.rueckmeldung };
            zeichnen("#lh-rkopf");
            mbMelden(k, w, warBeendet);
            return;
          }
        }

        if (k === "mb-antworten") { smb.modus = "schreiben"; smb.schreibTyp = "antwort"; smb.tab = smb.tab || "bausteine"; return zeichnen(); }
        if (k === "mb-loeschen" && smb.mailId && data) {
          const mIdx = (data.ordner[smb.ordner] || []).findIndex(m => m.id === smb.mailId);
          if (mIdx !== -1) {
            const m = data.ordner[smb.ordner].splice(mIdx, 1)[0];
            data.ordner.trash = data.ordner.trash || [];
            data.ordner.trash.push(m);
          }
          smb.mailId = null; smb.modus = "liste"; return zeichnen();
        }
        if (k === "mb-tab-bausteine") { smb.tab = "bausteine"; smb.v7Preview = null; return zeichnen(); }
        if (k === "mb-tab-satzstarter") { smb.tab = "satzstarter"; smb.v7Preview = null; return zeichnen(); }
        if (k === "mb-tab-freitext") { smb.tab = "freitext"; smb.v7Preview = null; return zeichnen(); }
        if (k.startsWith("mb-starter-a-")) { smb.starter.a = k.replace("mb-starter-a-", ""); return zeichnen(); }
        if (k.startsWith("mb-starter-b-")) { smb.starter.b = k.replace("mb-starter-b-", ""); return zeichnen(); }
        if (k.startsWith("mb-starter-c-")) { smb.starter.c = k.replace("mb-starter-c-", ""); return zeichnen(); }

        if (pilot && L.id === "ek-post1" && k === "mb-v7-cancel") {
          smb.v7Preview = null;
          return zeichnen();
        }
        if (pilot && L.id === "ek-post1" && k === "mb-v7-send") {
          if (!smb.v7Preview) return;
          const id = smb.v7Preview;
          smb.v7Preview = null;
          smb.v7Confirmed = true;
          return ueTun("mb-baustein-" + id);
        }
        if (k.startsWith("mb-baustein-") && data) {
          const bId = k.replace("mb-baustein-", "");
          const bObj = data.antwort.bausteine.find(x => x.id === bId);
          if (bObj) {
            if (pilot && L.id === "ek-post1" && !smb.v7Confirmed) {
              smb.v7Preview = bId;
              return zeichnen();
            }
            smb.v7Confirmed = false;
            if (bObj.wertung === "passend" || bObj.wertung === "gleichwertig" || bObj.wertung === "auchMoeglich" || bObj.wertung === "eigene") {
              z.ue.beendet = true;
              data.ordner.sent.push({ id: "mail-alex-gesendet-" + Date.now(), von: { name: "Alex", adresse: "alex@meine-mail.de" }, an: dynEmpfaenger, datum: "Gerade eben", gelesen: true, betreff: dynBetreff, text: bObj.text });
              planeAutoAntwort(bObj.automatischeAntwort);
            }
            smb.vorherModus = smb.modus;
            smb.r = { wertung: bObj.wertung, kopf: bObj.kopf, text: bObj.rueckmeldung, erfolg: bObj.erfolg, erfolgTun: bObj.erfolgTun, erfolgReaktion: bObj.erfolgReaktion, deine: bObj.text };
            zeichnen("#lh-rkopf");
            mbMelden(k, bObj.wertung, warBeendet);
            return;
          }
        }

        if (k === "mb-starter-senden" && data && data.antwort && data.antwort.satzstarter) {
          const starter = data.antwort.satzstarter;
          const stB = starter.anliegen.find((x) => x.id === smb.starter.b) || starter.anliegen[0];
          const selA = starter.anrede.find((x) => x.id === smb.starter.a) || starter.anrede[0];
          const selB = stB;
          const selC = starter.abschluss.find((x) => x.id === smb.starter.c) || starter.abschluss[0];
          const ganz = { leicht: `${selA.text.leicht} ${selB.text.leicht} ${selC.text.leicht}`, einfach: `${selA.text.einfach} ${selB.text.einfach} ${selC.text.einfach}`, standard: `${selA.text.standard} ${selB.text.standard} ${selC.text.standard}` };
          const w = (stB && (stB.wertung || (stB.hatNummer ? "passend" : "unpassend"))) || "unpassend";
          const passendB = (data.antwort.bausteine || []).find((x) => x.wertung === "passend") || data.antwort.bausteine[0];
          const unpassendB = (data.antwort.bausteine || []).find((x) => x.wertung === "unpassend") || data.antwort.bausteine[1] || data.antwort.bausteine[0];
          const fbText = (stB && stB.rueckmeldung) || (w === "unpassend" ? unpassendB.rueckmeldung : passendB.rueckmeldung);
          const fbKopf = (stB && stB.kopf) || (w === "unpassend" ? unpassendB.kopf : passendB.kopf);
          const fbErfolg = (stB && stB.erfolg) || (w !== "unpassend" ? passendB.erfolg : null);
          if (w === "passend" || w === "gleichwertig" || w === "auchMoeglich" || w === "eigene") {
            z.ue.beendet = true;
            data.ordner.sent.push({ id: "mail-alex-gesendet-" + Date.now(), von: { name: "Alex", adresse: "alex@meine-mail.de" }, an: dynEmpfaenger, datum: "Gerade eben", gelesen: true, betreff: dynBetreff, text: ganz });
            planeAutoAntwort(stB && stB.automatischeAntwort);
          } else {
            smb.vorherModus = smb.modus;
          }
          smb.r = { wertung: w, kopf: fbKopf, text: fbText, erfolg: fbErfolg, deine: ganz };
          zeichnen("#lh-rkopf");
          mbMelden(k, w, warBeendet);
          return;
        }

        if (k === "mb-freitext-senden") {
          const ta = document.getElementById("lhMailFreitext");
          smb.freitext = ta ? ta.value.trim() : (smb.freitext || "");
          smb.modus = "reflexion";
          return zeichnen();
        }

        if (k === "mb-vorlesen-freitext") {
          const ta = document.getElementById("lhMailFreitext");
          const txt = ta ? ta.value.trim() : (smb.freitext || "");
          /* gemeinsamer Vorlese-Ablauf: der selbst geschriebene Text geht nur an die Gerätestimme (§14) */
          vorlesenStart(txt);
          return;
        }

        if (k === "mb-bearbeiten") {
          smb.modus = "schreiben";
          return zeichnen();
        }

        if (k === "mb-reflexion-fertig") {
          z.ue.beendet = true;
          if (data) {
            data.ordner.sent.push({ id: "mail-alex-gesendet-" + Date.now(), von: { name: "Alex", adresse: "alex@meine-mail.de" }, an: dynEmpfaenger, datum: "Gerade eben", gelesen: true, betreff: dynBetreff, text: smb.freitext });
            planeAutoAntwort();
          }
          const reflFb = (data.reflexionRueckmeldung) || {
            leicht: "Du hast deine E-Mail geprüft. Du hast dein Anliegen sachlich erklärt.",
            einfach: "Du hast deine E-Mail anhand der Kriterien geprüft. Deine sachliche Formulierung ist der richtige Weg.",
            standard: "Du hast deine Nachricht anhand der Checkliste reflektiert. Die sachliche Klärung wahrt deine Interessen und Rechte."
          };
          smb.r = { wertung: "passend", text: reflFb, deine: smb.freitext };
          zeichnen("#lh-rkopf");
          mbMelden(k, "passend", warBeendet);
          return;
        }

        if (k === "zurueckMailbox") {
          smb.r = null;
          smb.modus = z.ue.beendet ? "liste" : (smb.vorherModus || (smb.mailId ? "detail" : "liste"));
          return zeichnen();
        }
      }
      if (k === "perspektiveFremd") { s.an["fremdSicht"] = true; return zeichnen("[data-tun='perspektiveFremd']"); }
      if (k === "perspektiveEigen") { s.an["fremdSicht"] = false; return zeichnen("[data-tun='perspektiveEigen']"); }
      const U = seite().uebung;
      if (!U) return;
      if (k === "sagen") { s.sagenOffen = true; return zeichnen("#lh-sagen"); }
      if (k === "sagenZu" || k === "zurueckAnruf" || k === "zurueckUebung") {
        if (navChat) BS.chatNavigationZurueck(navChat, s.an, s.letzte);
        s.letzte = null; s.sagenOffen = false;
        return zeichnen(navChat ? "#lh-chatnav-kopf" : ".chat-knoepfe button, .anruf-knoepfe button, .lh-schalter-knopf, .lh-video-knopf, .lh-shop-knopf, .lh-profil-knopf");
      }
      if (!U.handlungen || !U.handlungen[k]) return;
      if (navChat && !BS.chatNavigationKonsequenz(navChat, s.an, k)) return;
      const warBeendet = !!s.beendet;
      if (UMSCHALTER.includes(k) || k.startsWith("schalter") || k === "pauseTimer" || k === "kontoPrivat" || k === "geistermodus") {
        const sichtbar = q(`[role="switch"][data-tun="${k}"]`)?.getAttribute("aria-checked");
        s.an[k] = sichtbar == null ? !s.an[k] : sichtbar !== "true";
      }
      if (!(U.handlungen[k].folgeknoepfe && U.handlungen[k].folgeknoepfe.length) && (k === U.ende || U.handlungen[k].wertung === "passend" || U.handlungen[k].wertung === "gleichwertig" || U.handlungen[k].wertung === "auchMoeglich" || U.handlungen[k].wertung === "eigene")) {
        s.beendet = true;
      }
      if (U.danach && k === U.danach.handlung) s.danach = true;
      s.sagenOffen = false; s.letzte = k;
      zeichnen("#lh-rkopf");
      if (z.lage) return;   /* freiwillige weitere Lage: nichts melden, nichts gutschreiben */
      const info = { schritt: seite().id, handlung: k, wertung: U.handlungen[k].wertung, regel: L.regel || null };
      if (e65Aktiv && !seite().e65Freiwillig) {
        ueProSchritt[seite().id] = JSON.parse(JSON.stringify(z.ue || {}));
        if (s.beendet) erledigtIds.add(seite().id);
      }
      melden("beiHandlung", { ...info, beendet: !!s.beendet });
      if (!warBeendet && s.beendet && (!pilot && !e65Aktiv || !v7Abgeschlossene.has(seite().id))) {
        if (pilot || e65Aktiv) v7Abgeschlossene.add(seite().id);
        melden("beiAbschluss", info);
      }
    }
    function hoerBestaetigen(key, el) {
      const sli = lernSettings();
      const aktiv = !sli.screenreader && (sli.zugang === "hoeren" || sli.zweiTap === true || sli.zweiTapAktiv === true);
      if (!aktiv) {
        hoerWahl = null;
        return true;
      }
      if (hoerWahl === key) {
        hoerWahl = null;
        return true;
      }
      hoerWahl = key;
      if (typeof opt.vorlesenStoppen === "function") opt.vorlesenStoppen();
      W.querySelectorAll(".sli-two-tap-pending").forEach((n) => {
        n.classList.remove("sli-two-tap-pending");
        n.removeAttribute("aria-describedby");
      });
      el.classList.add("sli-two-tap-pending");
      el.setAttribute("aria-describedby", "v7-hoer-hinweis");
      let live = W.querySelector("#v7-hoer-hinweis");
      if (!live) {
        live = document.createElement("p");
        live.id = "v7-hoer-hinweis";
        live.className = "v7-hoer-hinweis";
        live.setAttribute("aria-live", "polite");
        D.lern.prepend(live);
      }
      const label = (el.getAttribute("aria-label") || el.innerText || "").trim();
      live.textContent = label + ". Tippe noch einmal. Dann nimmst du die Antwort.";
      if (stimmeDesGeraets()) vorlesenStart(live.textContent);
      else live.textContent += " Vorlesen braucht eine deutsche Stimme auf diesem Gerät.";
      return false;
    }
    W.addEventListener("click", (e) => {
      if (e.target.closest("#lh-nehmen") && z.markiert != null) {
        z.wahl[seite().id] = z.markiert;
        if (e65Aktiv && !seite().e65Freiwillig) erledigtIds.add(seite().id);
        z.markiert = null; z.v++; return zeichnen("#lh-rkopf");
      }
      const tun = e.target.closest("[data-tun]");
      if (!tun) return;
      const k = tun.dataset.tun, b = seite();
      if (k === "e65Freiwillig" && e65Aktiv && !z.lage) {
        const zielId = tun.dataset.schrittId;
        const ziel = schritt(zielId);
        if (!ziel) return;
        const kat = tun.dataset.kat || "anwendung";
        z.lage = {
          seite: Object.assign({}, ziel, { e65Freiwillig: true, e65KategorieTitel: E65_KATEGORIE_TITEL[kat] || E65_KATEGORIE_TITEL.anwendung }),
          ue: z.ue,
          v: z.v
        };
        z.ue = {}; z.markiert = null; z.v = 0;
        return zeichnen("#lh-h1");
      }
      if (k === "e65FreiwilligZu" && z.lage && z.lage.seite && z.lage.seite.e65Freiwillig) {
        const vorV = z.lage.v || 0;
        z.ue = z.lage.ue; z.lage = null; z.v = vorV; z.markiert = null;
        return zeichnen("#lh-h1");
      }
      if (ds1 && k === "ds1Nochmal") {
        z.i = folge[0]; z.v = 0; z.ue = {};
        return zeichnen("#lh-h1");
      }
      if (k === "v7Blick") {
        const n = Number(tun.dataset.blick);
        if (!andereWege(b)[n]) return;
        z.blick = { id: b.id, letzte: z.ue.letzte || "", n };
        return zeichnen("#lh-blick");
      }
      if (k === "v7BlickZu") { z.blick = null; return zeichnen(".v7-anderer-weg summary"); }
      if (k === "v7Nochmal" && pilot && modus === "frei" && b.art === "uebung" && z.ue.beendet) { z.ue = {}; return zeichnen("#lh-h1"); }
      if (k === "v7Lage" && fbLage && !z.lage && b.id === "s4" && z.ue.beendet) {
        z.lage = { seite: Object.assign({}, fbLage.schritt, { id: "s4", lage: fbLage }), ue: z.ue };
        z.ue = {}; z.markiert = null; z.v = 0;
        return zeichnen("#lh-h1");
      }
      if (k === "alltagswahl") {
        const wid = tun.dataset.wahlId;
        const sid = tun.dataset.schrittId || b.id;
        const warInHilfe = !!tun.closest(".v7-lern-hilfe");
        if (wid) {
          z.alltag[sid] = z.alltag[sid] === wid ? null : wid;
          zeichnen(`[data-wahl-id="${wid}"][data-schritt-id="${sid}"]`);
          if (warInHilfe) {
            const hBox = W.querySelector(".v7-lern-hilfe");
            const aBox = W.querySelector('.v7-hilfe-gruppe[data-e65-kat="alltag"]');
            if (hBox) hBox.open = true;
            if (aBox) aBox.open = true;
            const zielBtn = W.querySelector(`[data-wahl-id="${wid}"][data-schritt-id="${sid}"]`);
            if (zielBtn && typeof zielBtn.focus === "function") zielBtn.focus();
          }
        }
        return;
      }
      if (k === "nochmal") { delete z.wahl[b.id]; z.markiert = null; z.v--; return zeichnen("#lh-frage"); }
      if (k === "vorbild") { const vb = vorbildVon(b.nachFehler.vorbild); return dialogZeigen(vb.titel, `<div class="lh-dialog-figur"><img src="${ctx.bilder}figures/vormachen-${vb.wer}.webp" alt="${vb.wer === 'tilda' ? 'Tilda' : 'Alex'} macht es vor" width="72" height="72" onerror="this.src='${ctx.bilder}figures/vormachen-${vb.wer}.webp'"></div><p>${tx(vb.seite.lernbereich && vb.seite.lernbereich.text)}</p>`); }
      const istUebungHandlung = Boolean(b.uebung && ((b.uebung.handlungen && b.uebung.handlungen[k]) || (k.startsWith("mb-") && /^(mb-mail-|mb-baustein-|mb-v7-send|mb-send|mb-starter|mb-freitext|mb-gefahr-)/.test(k))));
      if (istUebungHandlung && !hoerBestaetigen(b.id + ":" + z.v + ":" + k, tun)) return;
      hoerWahl = null;
      ueTun(k);
    });
    W.addEventListener("input", (e) => {
      if ((pilot || allgemein) && e.target && e.target.id === "lhMailFreitext" && z.ue && z.ue.mb) {
        z.ue.mb.freitext = e.target.value;
      }
    });
    W.addEventListener("change", (e) => {
      if (e.target.name !== "lh-wahl") return;
      z.markiert = Number(e.target.value);
      q("#lh-nehmen").disabled = false;   /* kein Neuzeichnen: Auswahl und Tastaturfokus bleiben */
      const sli = lernSettings();
      const b = seite();
      const ant = b && b.aufgabe && b.aufgabe.antworten && b.aufgabe.antworten[z.markiert];
      if (ant && sli && (sli.zugang === "hoeren" || sli.zugang === "beides" || sli.zweiTap || sli.zweiTapAktiv) && !sli.screenreader) {
        if (stimmeDesGeraets()) vorlesenStart(tx(ant.text));
      }
    });
    D.weiter.addEventListener("click", weiter);
    D.zurueck.addEventListener("click", zurueck);
    $("beenden").addEventListener("click", () => {
      $("dtitel").textContent = "Lernweg beenden?";
      $("dtext").innerHTML = `
        <p>Du kannst später jederzeit weitermachen oder neu starten.</p>
        <div style="display:grid;gap:8px;margin-top:1em;">
          <a href="index.html" class="haupt" style="display:flex;align-items:center;justify-content:center;text-decoration:none;min-height:48px;">Zur Themen-Übersicht</a>
          <a href="../index.html#start" class="zweit" style="display:flex;align-items:center;justify-content:center;text-decoration:none;min-height:48px;">Zur Startseite</a>
          <button type="button" class="zweit" id="lh-weiterlernen-btn" style="min-height:48px;">Hier weitermachen</button>
        </div>
      `;
      $("dzu").style.display = "none";
      D.dialog.showModal();
      const weiterBtn = W.querySelector("#lh-weiterlernen-btn");
      if (weiterBtn) {
        weiterBtn.onclick = () => {
          $("dzu").style.display = "";
          D.dialog.close();
        };
      }
    });
    /* Dialog zeigen: „Schließen“ ist immer sichtbar (der Beenden-Dialog blendet es aus). Ein offener Dialog wird
       nur neu gefüllt. Beim Schließen geht der Fokus zurück an die Stelle, von der der Dialog kam. */
    let dialogRueck = null;
    function dialogZeigen(titel, html) {
      $("dtitel").textContent = titel;
      $("dtext").innerHTML = html;
      $("dzu").style.display = "";
      if (D.dialog.open) return;
      dialogRueck = document.activeElement;
      try {
        if (typeof D.dialog.showModal === "function") D.dialog.showModal();
        else D.dialog.setAttribute("open", "");
      } catch (e) { D.dialog.setAttribute("open", ""); }
    }
    D.dialog.addEventListener("close", () => {
      $("dzu").style.display = "";   /* auch nach Escape: der nächste Dialog hat wieder „Schließen“ */
      const ziel = dialogRueck;
      dialogRueck = null;
      if (ziel && ziel.isConnected && typeof ziel.focus === "function") ziel.focus();
    });
    $("hilfe").addEventListener("click", () => {
      const h = seite().hilfe || {}, ms = SEITEN.find((x) => x.art === "merksatz");
      dialogZeigen(T.hilfe, `<div class="lh-dialog-figur"><img src="${ctx.bilder}figures/alex-tilda-hilfe.webp" alt="Alex und Tilda helfen dir weiter" width="72" height="72" onerror="this.src='${ctx.bilder}figures/alex-tilda-hilfe.webp'"></div>` + (h.tipp ? `<p>${tx(h.tipp)}</p>` : "") + (ms ? `<p><strong>${esc(T.merksatzAnsehen)}:</strong> ${tx(ms.lernbereich.text)}</p>` : "") + `<button type="button" class="zweit" data-einst="oeffnen">${esc(EINST.titel)}</button>`);
      $("dzu").focus();   /* wie bisher: Der Fokus liegt beim Öffnen der Hilfe auf „Schließen“ */
    });

    /* Einstellungen im Lernweg (12.11.2026): Sprache und Schriftgröße sind über „Hilfe“ erreichbar, wie im
       Lernmodus der Lern-App (§9). Bedienwörter wie dort. Nichts wird gespeichert: Die Wahl gilt, solange
       die Seite offen ist. Vorher gab es beides nur in der Entwickler-Leiste der Vorschau. */
    const EINST = {
      titel: "Einstellungen", sprache: "Sprache", schrift: "Schriftgröße", kleiner: "A– kleiner", groesser: "A+ größer",
      stufen: { leicht: "Leichte Sprache", einfach: "Einfache Sprache", standard: "Alltagssprache" }
    };
    const SCHRIFT_STUFEN = [18, 21, 24];   /* px; die Grundschrift der Seite ist 18px */
    const SLI_SCHRIFT_NAMEN = ["normal", "gross", "sehr-gross"];
    function schriftStufe() {
      if (!document.documentElement.style.fontSize && global.SoLerneIch && typeof global.SoLerneIch.getState === "function") {
        const sIdx = SLI_SCHRIFT_NAMEN.indexOf(global.SoLerneIch.getState().schrift);
        if (sIdx >= 0) return sIdx;
      }
      const px = parseFloat(global.getComputedStyle(document.documentElement).fontSize) || SCHRIFT_STUFEN[0];
      let n = 0;
      SCHRIFT_STUFEN.forEach((s, i) => { if (px >= s - 0.5) n = i; });
      return n;
    }
    function einstellungenZeigen(fokus) {
      const n = schriftStufe(), max = SCHRIFT_STUFEN.length - 1;
      dialogZeigen(EINST.titel, `<div class="lh-einst">
        <h3>${esc(EINST.sprache)}</h3>
        <div class="lh-einst-gruppe" role="group" aria-label="${esc(EINST.sprache)}">${STUFEN.map((s) => `<button type="button" class="zweit" data-einst="stufe-${s}" aria-pressed="${ctx.stufe === s}">${ctx.stufe === s ? `<span aria-hidden="true">✓ </span>` : ""}${esc(EINST.stufen[s])}</button>`).join("")}</div>
        <h3>${esc(EINST.schrift)}</h3>
        <div class="lh-einst-gruppe lh-einst-reihe" role="group" aria-label="${esc(EINST.schrift)}"><button type="button" class="zweit" data-einst="kleiner"${n === 0 ? " disabled" : ""}>${esc(EINST.kleiner)}</button><button type="button" class="zweit" data-einst="groesser"${n === max ? " disabled" : ""}>${esc(EINST.groesser)}</button></div>
        <div class="lh-einst-gruppe" style="margin-top:12px;"><button type="button" class="zweit" data-sli-open="1" style="min-height:44px;">Weitere Lern-Einstellungen (So lerne ich)</button></div>
      </div>`);
      /* Fokus bleibt auf dem gewählten Knopf; ist er jetzt gesperrt, auf dem anderen Schrift-Knopf */
      const ziel = D.dialog.querySelector(`[data-einst="${fokus}"]:not([disabled])`) || D.dialog.querySelector(`.lh-einst-reihe [data-einst]:not([disabled])`) || $("dzu");
      if (ziel && typeof ziel.focus === "function") ziel.focus();
    }
    D.dialog.addEventListener("click", (e) => {
      const sliBtn = e.target && e.target.closest ? e.target.closest("[data-sli-open]") : null;
      if (sliBtn && global.SoLerneIch && typeof global.SoLerneIch.oeffnen === "function") {
        $("dzu").style.display = "";
        if (typeof D.dialog.close === "function") D.dialog.close();
        else D.dialog.removeAttribute("open");
        global.SoLerneIch.oeffnen($("hilfe"));
        return;
      }
      const k = e.target && e.target.closest ? e.target.closest("[data-einst]") : null;
      if (!k || k.disabled) return;
      const a = k.dataset.einst;
      if (a === "oeffnen") return einstellungenZeigen("stufe-" + ctx.stufe);
      if (a.startsWith("stufe-")) {
        const s = a.slice(6);
        if (STUFEN.includes(s) && s !== ctx.stufe) { ctx.stufe = s; neuAufbauen(); }
        if (global.SoLerneIch && typeof global.SoLerneIch.setField === "function") {
          global.SoLerneIch.setField("sprache", s === "standard" ? "alltag" : s, true);
        }
        return einstellungenZeigen(a);
      }
      const n = Math.max(0, Math.min(SCHRIFT_STUFEN.length - 1, schriftStufe() + (a === "groesser" ? 1 : -1)));
      if (global.SoLerneIch && typeof global.SoLerneIch.setField === "function") {
        global.SoLerneIch.setField("schrift", SLI_SCHRIFT_NAMEN[n] || "normal", true);
      } else {
        document.documentElement.style.fontSize = SCHRIFT_STUFEN[n] + "px";
      }
      neuAufbauen();
      einstellungenZeigen(a);
    });
    $("dzu").addEventListener("click", () => {
      $("dzu").style.display = "";
      if (typeof D.dialog.close === "function") D.dialog.close();
      else D.dialog.removeAttribute("open");
    });

    /* Vorlesen (§14): nur mit einer deutschen Stimme des Geräts, wie lokaleStimme() in app.js. Ohne sie wird
       nichts vorgelesen und ein Hinweis erscheint. Kein automatischer Neustart. Ein Ablauf für alle
       Vorlese-Knöpfe: Der Knopf oben zeigt, dass vorgelesen wird, und stoppt.
       Reihenfolge: erst Lernbereich, dann Handy; zugeklappte Teile nicht */
    const VORLESE_HINWEIS = {   /* wortgleich mit VORLESE_HINWEIS in app.js */
      fehlend: "Vorlesen braucht eine deutsche Stimme auf diesem Gerät. Du kannst sie in den Geräte-Einstellungen hinzufügen.",
      wartend: "Vorlesen ist gerade nicht verfügbar. Tippe später noch einmal auf Vorlesen.",
      nichtUnterstuetzt: "Vorlesen geht auf diesem Gerät nicht."
    };
    function stimmenListe() { try { return Array.from(global.speechSynthesis.getVoices() || []); } catch (e) { return []; } }
    function stimmeDesGeraets() {
      const lokal = stimmenListe().filter((v) => v && /^de([-_]|$)/i.test(v.lang || "") && v.localService === true);
      return lokal.find((v) => v.default) || lokal.find((v) => /^de[-_]DE$/i.test(v.lang)) || lokal[0] || null;
    }
    function vorleseHinweis(text) { dialogZeigen(T.vorlesen, `<p>${esc(text)}</p>`); }
    /* Stimmen vorladen */
    if (global.speechSynthesis) stimmenListe();
    let liest = false, leseNr = 0;   /* leseNr macht Ereignisse eines alten Vorlese-Ablaufs ungültig */
    let autoLeseTimer = 0, letzterAutoLeseKey = "", stimmeFehltGemeldet = false;
    function vorlesenStopp() {
      leseNr++;
      /* Eingebettet liest die Seite vor: Der Baustein bricht dann nur sein eigenes Vorlesen ab, nie das der Seite */
      if (global.speechSynthesis && (!EIN || liest)) { try { global.speechSynthesis.cancel(); } catch (e) { /* nicht verfügbar */ } }
      liest = false;
      D.vorlesen.setAttribute("aria-pressed", "false");
    }
    function vorlesenStart(text) {
      vorlesenStopp();
      if (lernSettings().screenreader) return false;
      const inhalt = String(text || "").trim();
      if (!inhalt) return false;
      if (!global.speechSynthesis || typeof global.speechSynthesis.speak !== "function" || typeof global.SpeechSynthesisUtterance !== "function") {
        vorleseHinweis(VORLESE_HINWEIS.nichtUnterstuetzt);
        return false;
      }
      const stimme = stimmeDesGeraets();
      if (!stimme) { vorleseHinweis(stimmenListe().length ? VORLESE_HINWEIS.fehlend : VORLESE_HINWEIS.wartend); return false; }
      const nr = leseNr;
      try {
        const u = new global.SpeechSynthesisUtterance(inhalt);
        u.voice = stimme;
        u.lang = "de-DE";
        u.onend = () => { if (nr === leseNr) vorlesenStopp(); };
        u.onerror = (e) => {
          if (nr !== leseNr) return;
          vorlesenStopp();
          if (!e || (e.error !== "canceled" && e.error !== "interrupted")) vorleseHinweis(VORLESE_HINWEIS.wartend);
        };
        liest = true;
        D.vorlesen.setAttribute("aria-pressed", "true");
        global.speechSynthesis.speak(u);
      } catch (e) {
        vorlesenStopp();
        vorleseHinweis(VORLESE_HINWEIS.wartend);
        return false;
      }
      return true;
    }
    D.vorlesen.addEventListener("click", () => { if (liest) return vorlesenStopp(); vorlesenStart(vorleseText()); });
    function vorleseText() {
      let lern = D.lern.innerText;
      D.lern.querySelectorAll("details:not([open]) > summary").forEach((s) => { lern = lern.replace(s.innerText, ""); });
      return `${lern.trim()}\n${D.display.innerText}`;
    }

    /* Aufräumen, wenn die Seite den Baustein verlässt: Vorlesen stoppen, Lauscher lösen, Wurzel leeren.
       Nimmt die Seite die Wurzel nur kurz aus dem Dokument, bleibt der Stand erhalten (kein Aufräumen von selbst). */
    const pkAbmelden = !EIN && pkDa() ? global.PK.beiAenderung(info => {
      if (entfernt) return;
      if (info.speicherStatus) speicherMeldung.textContent = global.PK.TEXTE[info.speicherStatus];
      if (info.speicherFehler) speicherMeldung.textContent = global.PK.TEXTE.gast;
      if (!speicherBereit) return;
      const h = lernstandHolen();
      const aktuellProfil = h ? global.PK.stempel(h.id) : null;
      if (profilStand === aktuellProfil && !info.widerruf && !info.generationGewechselt && !info.loeschfehler) return;
      profilStand = aktuellProfil;
      zuletztGemerkt = null;
      speichernBeimZeichnen = false;
      vorlesenStopp();
      if (D.dialog.open && typeof D.dialog.close === "function") D.dialog.close();
      Object.assign(z, { i: 0, v: 0, markiert: null, wahl: {}, ue: {} });
      zeichnen();
      speichernBeimZeichnen = true;
    }) : null;

    function entfernen() {
      if (entfernt) return;
      if (pkAbmelden) pkAbmelden();
      speicherMeldung.remove();
      clearTimeout(autoLeseTimer);
      vorlesenStopp();
      entfernt = true;
      cancelAnimationFrame(warte);
      window.removeEventListener("resize", beiGroesse);
      if (D.dialog.open && typeof D.dialog.close === "function") D.dialog.close();
      W.innerHTML = "";
      delete W.dataset.art;
      delete W.dataset.ansicht;
      W.classList.remove("lh", "eingebettet", "farben-seite", "breit");
    }

    neuAufbauen();
    if (!EIN && pkDa()) global.PK.bereit.then(() => {
      if (entfernt) return;
      const h = lernstandHolen();
      profilStand = h ? global.PK.stempel(h.id) : null;
      if (global.PK.zustand().status === "gast") speicherMeldung.textContent = global.PK.TEXTE.gast;
      const eintrag = h && typeof opt.schritt !== "number" && !opt.neustart ? global.PK.handyLesen(h.id, L.id) : null;
      if (eintrag && !eintrag.abgeschlossen && eintrag.i > 0 && eintrag.i < SEITEN.length) {
        z.i = eintrag.i;
        zeichnen();
      }
      speicherBereit = true;
    });
    document.fonts && document.fonts.ready.then(neuAufbauen);

    return {
      schritte: SEITEN.map((b) => ({ id: b.id, art: b.art })),
      sichtbareSchritte: () => folge.map((i) => ({ i, id: SEITEN[i].id, art: SEITEN[i].art })),
      stufe(s) { if (!STUFEN.includes(s)) return; ctx.stufe = s; neuAufbauen(); },
      neuAufbauen,
      springen(i) { if (reduziert && !folge.includes(i)) return; Object.assign(z, { i, v: 0, markiert: null, ue: {}, lage: null }); zeichnen("#lh-h1"); },
      zustand: () => ({ i: z.i, v: z.v, lese: z.lese, stufe: ctx.stufe, umgebung: modus, ...(ds1 ? { kannZurueck: zustandFuerSeite().kannZurueck } : {}) }),
      sicherungsZustand: () => {
        if (e65Aktiv && seite() && !seite().e65Freiwillig && seite().art === "uebung") {
          ueProSchritt[seite().id] = JSON.parse(JSON.stringify(z.ue || {}));
        }
        return {
          schrittId: SEITEN[z.i] ? SEITEN[z.i].id : null,
          vorherUmgebung: modus,
          vorherPflichtIds: e65Plan ? e65Plan.pflicht.slice() : null,
          ansicht: z.v,
          wahl: { ...z.wahl },
          ueProSchritt: JSON.parse(JSON.stringify(ueProSchritt)),
          alltag: { ...z.alltag },
          erledigtIds: Array.from(erledigtIds),
          abgeschlosseneIds: Array.from(v7Abgeschlossene)
        };
      },
      vorleseText,
      /* Für die eingebettete Betriebsart: Die Seite hat die Knöpfe, der Baustein die Funktionen */
      weiter, zurueck, vorlesenStopp,
      /* Hilfe als Text in der aktuellen Sprachstufe, damit die Seite sie in ihrer eigenen Hilfe zeigt */
      hilfe() {
        const alsText = (x) => { const v = t(x); return Array.isArray(v) ? v.filter(Boolean).join(" ") : (v || ""); };
        const h = seite().hilfe || {}, ms = ALLE.find((x) => x.art === "merksatz");
        return { tipp: alsText(h.tipp || (ds1 && schritt("s4").lernbereich.hinweis)), merksatz: ms && ms.lernbereich ? alsText(ms.lernbereich.text) : "" };
      },
      entfernen
    };
  }

  /* ================= 3. Prüfen eines Lernwegs =================
     Gibt eine Liste { stufe: "fehler" | "hinweis", schritt, meldung } zurück.
     Fehler: der Lernweg läuft so nicht. Hinweis: läuft, aber eine Sprachstufe fehlt o. Ä. */
  const ARTEN = ["situation", "vorbild", "entscheidung", "merksatz", "uebung", "erinnern", "transfer"];
  const INHALTE = {
    anruf: ["von"],
    sms: ["text"],
    email: ["text"],
    chat: ["von", "text"],
    webseite: ["titel"],
    notiz: ["satz"],
    kontakt: ["name", "nummer"],
    schalter: ["titel"],
    video: ["titel"],
    shop: ["name"],
    profil: ["name"],
    berechtigung: ["app"],
    perspektive: ["titel"],
    mailbox: []
  };
  const WERTUNGEN = ["passend", "gleichwertig", "auchMoeglich", "unpassend", "eigene", "meinung"];
  const ANRUF_KNOEPFE = ["auflegen", "lautsprecher", "tastatur", "stumm"];
  function pruefen(lw, regeln) {
    const m = [];
    const f = (schritt, meldung) => m.push({ stufe: "fehler", schritt, meldung });
    const h = (schritt, meldung) => m.push({ stufe: "hinweis", schritt, meldung });
    /* Lerninhalt: Text in drei Stufen. Eine einfache Zeichenkette gilt für alle Stufen (z. B. gezeigte Namen und Nachrichten) */
    const text = (x, id, wo, pflicht = true) => {
      if (x == null || x === "") { if (pflicht) f(id, `${wo} fehlt`); return; }
      if (typeof x === "string") return;
      if (typeof x !== "object" || Array.isArray(x)) return f(id, `${wo}: kein Text`);
      /* D7: "" heißt „in dieser Stufe bewusst kein Text“ (z. B. keine Lage, weil die Frage in Leichter Sprache nur ein Satz ist); fehlt nur, wenn alle Stufen leer sind */
      const leer = STUFEN.every((s) => x[s] == null || x[s] === "");
      const fehlt = STUFEN.filter((s) => x[s] == null || (leer && x[s] === "") || (Array.isArray(x[s]) && !x[s].length));
      if (fehlt.includes("leicht")) f(id, `${wo}: Leichte Sprache fehlt`);
      else if (fehlt.length) h(id, `${wo}: ${fehlt.join(", ")} fehlt – es wird Leichte Sprache gezeigt`);
    };
    if (!lw || lw.format !== FORMAT) { f("–", `format muss "${FORMAT}" sein`); return m; }
    if (!lw.id) f("–", "id fehlt");
    text(lw.titel, "–", "titel");
    if (lw.regel && regeln && !regeln.some((r) => r.id === lw.regel)) f("–", `Regel "${lw.regel}" gibt es nicht in regeln-de.js`);
    if (!Array.isArray(lw.schritte) || !lw.schritte.length) { f("–", "schritte fehlen"); return m; }
    const ids = new Set();
    for (const s of lw.schritte) {
      const id = s.id || "?";
      if (!s.id) f(id, "id fehlt"); else if (ids.has(s.id)) f(id, "id doppelt"); else ids.add(s.id);
      if (!ARTEN.includes(s.art)) { f(id, `art "${s.art}" unbekannt (erlaubt: ${ARTEN.join(", ")})`); continue; }
      const lb = s.lernbereich || {};
      if (lb.text != null) text(lb.text, id, "lernbereich.text");
      (lb.texte || []).forEach((x, n) => text(x, id, `lernbereich.texte[${n}]`));
      if (lb.hinweis != null) text(lb.hinweis, id, "lernbereich.hinweis");
      if (lb.gehoert != null) text(lb.gehoert, id, "lernbereich.gehoert");
      if (lb.etikett && !["tilda", "alex", "uebung"].includes(lb.etikett)) f(id, `etikett "${lb.etikett}" unbekannt`);
      if (lb.regel === true && !lw.regel) f(id, "lernbereich.regel braucht lernweg.regel");
      if (typeof lb.regel === "string" && regeln && !regeln.some((r) => r.id === lb.regel)) f(id, `Regel "${lb.regel}" gibt es nicht in regeln-de.js`);
      if (s.teil != null) text(s.teil, id, "teil");
      if (lb.aufklappen) { if (!AUFKLAPPEN[lb.aufklappen.titel]) h(id, `aufklappen.titel "${lb.aufklappen.titel}" ist kein bekannter Bedientext`); text(lb.aufklappen.liste, id, "aufklappen.liste"); }
      if (!Array.isArray(s.handy) || !s.handy.length) f(id, "handy: mindestens ein Inhalt nötig");
      (s.handy || []).forEach((el, n) => {
        if (!INHALTE[el.typ]) return f(id, `handy[${n}]: typ "${el.typ}" unbekannt (erlaubt: ${Object.keys(INHALTE).join(", ")})`);
        INHALTE[el.typ].forEach((k) => text(el[k], id, `handy[${n}].${k}`));
        (el.knoepfe || []).forEach((k) => {
          const kid = typeof k === "string" ? k : k.id;
          if (el.typ === "anruf" && !ANRUF_KNOEPFE.includes(kid)) f(id, `handy[${n}]: Knopf "${kid}" unbekannt`);
        });
      });
      if (s.art === "vorbild" && !["tilda", "alex"].includes(lb.etikett)) f(id, "vorbild braucht lernbereich.etikett tilda oder alex");
      if (s.art === "merksatz" && !lb.text) f(id, "merksatz braucht lernbereich.text (den Merksatz)");
      if (s.art === "entscheidung") {
        const a = s.aufgabe;
        if (!a) { f(id, "aufgabe fehlt"); continue; }
        text(a.frage, id, "aufgabe.frage");
        /* Darstellungsregel 2 (DARSTELLUNG.md): Im Handy steht nur die eigentliche Frage, die Lage steht daneben */
        const fr = a.frage && typeof a.frage === "object" ? STUFEN.map((s) => a.frage[s]) : [a.frage];
        if (fr.some((x) => typeof x === "string" && (x.match(/[.!?:](\s|$)/g) || []).length > 1)) h(id, "aufgabe.frage hat mehr als einen Satz – die Lage gehört in lernbereich.text, ins Handy nur die Frage");
        if (!Array.isArray(a.antworten) || a.antworten.length < 2) f(id, "aufgabe.antworten: mindestens 2 nötig");
        (a.antworten || []).forEach((x, n) => {
          text(x.text, id, `antworten[${n}].text`);
          if (!WERTUNGEN.includes(x.wertung)) f(id, `antworten[${n}].wertung "${x.wertung}" unbekannt`);
          if (a.meinung && x.wertung !== "meinung") f(id, `antworten[${n}]: bei einer Meinungs-Frage ist die Wertung "meinung"`);
          if (!a.meinung && x.wertung === "meinung") f(id, `antworten[${n}]: "meinung" nur bei aufgabe.meinung`);
          if (["passend", "auchMoeglich", "unpassend"].includes(x.wertung)) text(x.rueckmeldung, id, `antworten[${n}].rueckmeldung`);
        });
        if (!a.meinung && !(a.antworten || []).some((x) => x.wertung === "passend")) f(id, "keine passende Antwort");
      }
      if (s.nachFehler) { const vb = lw.schritte.find((x) => x.id === s.nachFehler.vorbild); if (!vb || vb.art !== "vorbild") f(id, `nachFehler.vorbild "${s.nachFehler.vorbild}" ist kein Vorbild-Schritt`); }
      if (s.art === "uebung") {
        const U = s.uebung;
        if (s.handy && s.handy.some((e) => e.typ === "mailbox")) continue;
        if (!U || !U.handlungen) { f(id, "uebung.handlungen fehlen"); continue; }
        const anruf = (s.handy || []).find((e) => e.typ === "anruf");
        const hatKnoepfe = (s.handy || []).some((e) => (e.knoepfe || []).length > 0) || (U.saetze && U.saetze.antworten.length > 0);
        if (!anruf && !hatKnoepfe) f(id, "uebung braucht einen Anruf oder interaktive Knöpfe im Handy");
        if (!U.ende || !U.handlungen[U.ende]) f(id, "uebung.ende muss eine Handlung sein (z. B. auflegen oder blockieren)");
        if (U.danach && !U.handlungen[U.danach.handlung]) f(id, "uebung.danach.handlung fehlt in handlungen");
        /* Bei Handlungen im Übungs-Handy gibt es zusätzlich „neutral“ (z. B. Lautsprecher: weder gut noch schlecht) */
        Object.entries(U.handlungen).forEach(([k, x]) => { if (x.textDavor && !U.handlungen[x.textDavor]) f(id, `handlung ${k}: textDavor "${x.textDavor}" fehlt`); });
        Object.entries(U.handlungen).forEach(([k, x]) => { if (![...WERTUNGEN, "neutral"].includes(x.wertung)) f(id, `handlung ${k}: wertung "${x.wertung}" unbekannt`); text(x.text, id, `handlung ${k}.text`); });
        (s.handy || []).forEach((el) => {
          (el.knoepfe || []).forEach((k) => {
            const kid = typeof k === "string" ? k : k.id;
            if (!U.handlungen[kid]) f(id, `Knopf "${kid}" hat keine Handlung`);
          });
        });
        if (U.saetze) { text(U.saetze.titel, id, "saetze.titel"); U.saetze.antworten.forEach((x) => { text(x.text, id, `satz ${x.id}`); if (!U.handlungen[x.id]) f(id, `Satz "${x.id}" hat keine Handlung`); }); }
      }
      if (s.art === "erinnern") {
        const rb = s.rueckblick, ziel = rb && lw.schritte.find((x) => x.id === rb.schritt);
        if (!rb) f(id, "rueckblick fehlt");
        else {
          if (!ziel || ziel.art !== "entscheidung") f(id, `rueckblick.schritt "${rb.schritt}" ist keine Entscheidung`);
          text(rb.gewaehlt, id, "rueckblick.gewaehlt"); text(rb.unsicher, id, "rueckblick.unsicher");
        }
      }
    }
    return m;
  }

  global.E65_LERNWEG_PLAENE = E65_LERNWEG_PLAENE;
  global.LernHandy = {
    FORMAT, T, bausteine, lernweg, pruefen, aktivLernstandSchluessel, einstiegsbild,
    e65Plaene: E65_LERNWEG_PLAENE,
    e65PlanFuer,
    e65MerkstandUebernehmen,
    e65KategorieTitel: E65_KATEGORIE_TITEL,
    e65WechselHinweis: E65_WECHSEL_HINWEIS,
    e65WechselSchritt
  };
})(window);
