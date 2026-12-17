/* Gemeinsamer Übersetzer: 34 Lernwege der 12 Themen im Format „lernhandy-1“ (09.11.2026)
   Didaktisches Konzept nach dem pädagogischen Orientierungsrahmen (G1–G12, V1–V4):
   - Orientierungsrahmen: Erleben → Verstehen → Vormachen → selbst Handeln (Übungs-Handy) → Rückmeldung → Anwenden → Wiederholen.
   - Alle 12 Themen und 34 Einheiten nach berichte/lernsystem-2026-11-05/05-THEMEN-ANALYSE-UND-QUALITAETSKRITERIEN.md.
   - Synchron in drei Sprachstufen: Leichte Sprache (leicht), Einfache Sprache (einfach), Alltagssprache (standard).
   - Echte Handlungen im simulierten Smartphone (Knöpfe, Schalter, Video, Shop, Profil, Anruf, Chat).
   - Darstellungsregel 2 eingehalten: Lage im Lernbereich, im Handy nur ein Fragesatz. */

(function (global) {
  "use strict";

  const drei = (leicht, einfach, standard) => ({ leicht, einfach, standard });

  /* Neue Lage zum gleichen Lernziel. Vorhandene Themenaufgaben bleiben
     unter ihren historischen Schlüsseln erhalten. */
  const ANWENDUNG_AUS_ANDEREM_KONTEXT = {
    ds2: "facebook/neu/regal-freundeskreis",
    fb3: "whatsapp/neu/ausflug-rueckzahlung",
    ig1: "facebook/neu/regal-freundeskreis",
    yt1: "youtube/neu/pflanzentipp-werbung",
    sc3: "instagram/neu/private-bilder-anfrage",
    fn1: "fakes/neu/bus-meldung-pruefen"
  };

  /* Was im Uebungs-Handy zu sehen ist. Der Inhalt kommt aus der neuen Situation
     des Themas; gezeigt wird nur, was zur gestellten Frage gehoert (Stelle in
     `neueSituation.inhalt`). So stehen in allen drei Stufen dieselben Angaben. */
  const nachricht = (el) => ({ typ: "chat", von: el.von, text: el.text });
  const beitragsEntwurf = (el) => ({ typ: "webseite", titel: drei("Neuer Beitrag", "Neuer Beitrag", "Neuer Beitrag"), inhalt: el.text });
  const ANWENDUNG_BILDSCHIRM = {
    ds2: (i) => ({ handy: [beitragsEntwurf(i[0])] }),
    ig1: (i) => ({ handy: [beitragsEntwurf(i[0])] }),
    fb3: (i) => ({ handy: [nachricht(i[0])] }),
    yt1: (i) => ({ handy: [{ typ: "video", titel: i[1].text, kanal: i[1].von, abzeichen: drei("Werbung", "Werbung", "Werbung") }], texte: [i[0].text] }),
    sc3: (i) => ({ handy: [nachricht(i[2])], texte: [drei(
      "So eine Nachricht ist nicht deine Schuld. Du kannst dir Hilfe holen.",
      "Für so eine Nachricht kannst du nichts. Du kannst dir Hilfe holen.",
      "Für eine solche Anfrage trägst du keine Schuld. Du kannst dir Unterstützung holen.")] }),
    fn1: (i) => ({ handy: [nachricht(i[0]), nachricht(i[1])], texte: [i[2].text] })
  };

  /* Wege zu einem bereits vorhandenen Bedienfeld. Die Schalter, Optionen
     und sichtbaren Rückmeldungen darunter bleiben dieselben. */
  const BEDIENWEGE = {
    ds2: { andererBereich: "Bild bearbeiten", icon: "photo", ansichten: ["Beitrag", "Menü zum Beitrag", "Wer kann das sehen?"], zeilen: ["Dein Foto vom Ausflug ist öffentlich.", "Teilen, bearbeiten oder Sichtbarkeit prüfen."] },
    fb1: { andererBereich: "Profil bearbeiten", icon: "person", ansichten: ["Dein Profil", "Menü zum Profil", "Sichtbarkeit von Beiträgen"], zeilen: ["Profilbild und Beiträge sind verschiedene Dinge.", "Wähle die Sichtbarkeit deiner Beiträge."] },
    ig1: { andererBereich: "Benachrichtigungen", icon: "photo", ansichten: ["Foto-App", "Konto-Einstellungen", "Konto-Sichtbarkeit"], zeilen: ["Du bist auf deinem eigenen Profil.", "Hier findest du Einstellungen zum Konto und zu Benachrichtigungen."] },
    yt3: { andererBereich: "Untertitel", icon: "video", ansichten: ["Videoplayer", "Wiedergabe-Einstellungen", "Automatische Wiedergabe"], zeilen: ["Ein Video ist zu Ende.", "Hier stellst du ein, ob weitere Videos von allein starten."] },
    sc2: { andererBereich: "Chat-Einstellungen", icon: "location", ansichten: ["Bild-Chat", "Karte und Standort", "Standort teilen"], zeilen: ["In der Bild-App gibt es auch eine Karte.", "Hier entscheidest du, wer deinen Standort sehen kann."] },
    tt3: { andererBereich: "Benachrichtigungen", icon: "clock", ansichten: ["Kurze Videos", "Einstellungen zur Nutzungszeit", "Pausen-Erinnerung"], zeilen: ["Du kannst ein weiteres Video ansehen oder selbst bestimmen, wann du eine Pause machst.", "Du kannst eine Erinnerung einstellen."] },
    h2: { andererBereich: "Anzeige und Helligkeit", icon: "einstellungen", startbildschirm: true, appNamen: { menue: "Einstellungen für Töne", andere: "Anzeige und Helligkeit" }, appIcons: { menue: "einstellungen", andere: "einstellungen" }, ansichten: ["Übungs-Handy", "Einstellungen für Töne", "Klingelton und Lautlos"], zeilen: ["Der Anruf ist nicht zu hören.", "Hier stellst du Klingelton und Lautlos ein."] },
    h3: { andererBereich: "Letzte Anrufe", icon: "anruf", startbildschirm: true, appNamen: { menue: "Kontakte", andere: "Telefon" }, appIcons: { menue: "friend", andere: "anruf" }, ansichten: ["Übungs-Handy", "Kontakte", "Notruf-Nummern"], zeilen: ["Du kannst im Übungs-Handy Nummern als Kontakte speichern.", "Hier kannst du Namen und Nummern ablegen."] },
    ki1: { andererBereich: "Häufige Fragen", icon: "message", ansichten: ["Hilfe-Chat", "Informationen zu diesem Chat", "Zur Nachricht von Mia"], zeilen: ["Mia bietet Hilfe an.", "Anbieter-Hinweis: Hier antwortet ein Computerprogramm."] },
    fn1: { andererBereich: "Leere Startseite", icon: "globe", url: "stadt-meldungen.beispiel/aktuell", ansichten: ["Meldung in der Gruppe", "Übungs-Browser öffnen", "Quellen zur Meldung"], zeilen: ["In der Gruppe steht eine überraschende Meldung.", "Du kannst die Behauptung über eine eigene Suche prüfen."] }
  };

  function bedienwegElement(el, weg) {
    if (!weg || el.navigierbar) return el;
    const [start, menue, bedienung] = weg.ansichten;
    return {
      ...el, icon: weg.icon, navigierbar: "bedienweg", startAnsicht: "uebersicht",
      appAnsichten: {
        uebersicht: { titel: start, zugang: weg.startbildschirm ? "Zum Startbildschirm" : "Zurück zur Übersicht", startbildschirm: weg.startbildschirm, zeilen: [weg.zeilen[0]], wege: { "chatnav-menue": "menue", "chatnav-andere": "andere" } },
        andere: { titel: weg.andererBereich, zugang: weg.andererBereich, appName: weg.appNamen?.andere, icon: weg.appIcons?.andere, wege: { "chatnav-uebersicht": "uebersicht" } },
        menue: { titel: menue, zugang: menue, appName: weg.appNamen?.menue, icon: weg.appIcons?.menue, url: weg.url, zeilen: [weg.zeilen[1]], wege: { "chatnav-einstellung": "bedienung", "chatnav-uebersicht": "uebersicht" } },
        bedienung: { titel: bedienung, zugang: bedienung, url: weg.url, bedienung: true, wege: { "chatnav-menue": "menue" } }
      }
    };
  }

  /* Neue Lage am Ende eines Wegs: drei Antworten. „Weniger auf einmal“ behaelt
     die passende Antwort und das erste Gegenbeispiel; „Das geht auch“ entfaellt
     dann zuerst (aufZweiReduzieren in lernhandy.js). */
  const antwort = (text, wertung, rueckmeldung) => ({ text, wertung, rueckmeldung });
  const neueLage = (lage, frage, antworten) => ({ lernbereich: { text: lage }, aufgabe: { frage, antworten } });

  const NEUE_LAGEN = {
    ds1: neueLage(
      drei("Eine Wetter-App möchte dein Mikrofon nutzen. Du willst nur wissen, ob es regnet.", "Eine Wetter-App fragt nach dem Mikrofon. Du möchtest die Wetter-Vorhersage lesen.", "Eine Wetter-App bittet um Zugriff auf das Mikrofon. Du willst nur die Vorhersage aufrufen."),
      "Was entscheidest du bei der Anfrage?",
      [
        antwort("Nur dieses Mal erlauben", "unpassend", drei("Auch ein einziges Mal braucht die App dein Mikrofon nicht.", "Auch für dieses eine Mal ist das Mikrofon für die Vorhersage nicht nötig.", "Selbst eine einmalige Freigabe ist für die Wettervorhersage nicht erforderlich.")),
        antwort("Mikrofon aus lassen", "passend", drei("Für die Vorhersage braucht die App kein Mikrofon.", "Die Wetter-Vorhersage braucht keinen Zugriff auf das Mikrofon.", "Der Zugriff auf das Mikrofon ist für eine Wettervorhersage nicht erforderlich.")),
        antwort("Mikrofon freigeben", "unpassend", drei("Die App muss dich für diese Aufgabe nicht hören.", "Für das Wetter muss die App nichts von dir hören.", "Die Vorhersage kommt ohne Tonaufnahmen aus."))
      ]
    ),
    tt1: neueLage(
      drei("Du willst ein einfaches Rezept finden. Die App zeigt dir viele Sport-Videos.", "Du suchst ein Rezept, aber dir werden viele Sport-Videos vorgeschlagen.", "Du willst ein Rezept finden. In deinen Empfehlungen erscheinen vor allem Sportvideos."),
      "Wie findest du das Rezept?",
      [
        antwort("Warten, bis ein Rezept vorgeschlagen wird", "unpassend", drei("Die Vorschläge zeigen oft Ähnliches. Ein Rezept kann lange fehlen.", "Die Vorschläge richten sich nach früheren Videos. Ein Rezept kommt vielleicht lange nicht.", "Empfehlungen folgen dem bisherigen Verhalten. Auf ein Rezept kannst du lange warten.")),
        antwort(drei("Bei Sport-Videos wählen: Nicht interessiert", "Bei Sport-Videos „Nicht interessiert“ wählen", "Bei Sportvideos „Nicht interessiert“ wählen"), "auchMoeglich", drei("Dann kommen weniger Sport-Videos. Das Rezept findest du schneller mit der Suche.", "So änderst du die Vorschläge nach und nach. Für das Rezept jetzt ist die Suche schneller.", "Damit beeinflusst du künftige Empfehlungen. Zum Rezept führt die Suche direkter.")),
        antwort("In der Suche ein Gericht eingeben", "passend", drei("Du kannst selbst suchen. Die Vorschläge müssen nicht zu deinem Ziel passen.", "Mit der Suche steuerst du, was du jetzt finden willst.", "Die Suche orientiert sich an deinem aktuellen Ziel. Die Empfehlungen können von früheren Interessen geprägt sein."))
      ]
    ),
    tt2: neueLage(
      drei("Ein Video ruft zu einer Mut-Probe auf. Du sollst deine Adresse zeigen.", "Ein Video fordert alle auf, als Mut-Probe ihre Adresse zu zeigen.", "Eine Video-Challenge fordert Teilnehmende auf, ihre Adresse öffentlich zu zeigen."),
      "Was kannst du tun?",
      [
        antwort("Weitergehen, ohne die Adresse zu zeigen", "passend", drei("Du entscheidest selbst. Deine Adresse bleibt bei dir.", "Du kannst den Trend überspringen und deine Adresse für dich behalten.", "Du kannst dem Gruppendruck widersprechen. Deine Adresse bleibt privat.")),
        antwort("Die Adresse zeigen, aber nur ganz kurz", "unpassend", drei("Auch ein kurzes Video kann gespeichert und weitergegeben werden.", "Ein kurzes Bild reicht: Andere können es speichern und weitergeben.", "Auch wenige Sekunden lassen sich speichern und weiterverbreiten.")),
        antwort("Das Video melden", "auchMoeglich", drei("Ein Video drängt andere zu etwas Gefährlichem? Dann hilft Melden. Deine Adresse bleibt bei dir.", "Mit einer Meldung weist du die App auf die riskante Mut-Probe hin. Deine Adresse gibst du nicht preis.", "Eine Meldung macht auf die riskante Aktion aufmerksam. Deine Adresse bleibt dabei privat."))
      ]
    ),
    h1: neueLage(
      drei("Du willst eine Karte öffnen. Die Karte lädt nicht. Andere Seiten laden auch nicht.", "Eine Karte lädt nicht. Du merkst: Andere Internet-Seiten öffnen sich ebenfalls nicht.", "Eine Karte lässt sich nicht laden. Auch andere Internetseiten sind nicht erreichbar."),
      "Was machst du zuerst?",
      [
        antwort("Die Karten-App neu installieren", "unpassend", drei("Ohne Internet lädt auch die App nicht neu. Auch andere Seiten sind betroffen.", "Das Problem liegt nicht an einer App. Auch andere Seiten laden nicht, und zum Installieren brauchst du Internet.", "Da auch andere Seiten betroffen sind, liegt es kaum an der App. Zum Installieren wäre zudem eine Verbindung nötig.")),
        antwort("Die Internet-Verbindung prüfen", "passend", drei("Mehrere Seiten laden nicht. Dann prüfst du zuerst die Verbindung.", "Eine unterbrochene Verbindung könnte erklären, warum keine Seite lädt.", "Da mehrere Seiten betroffen sind, ist die Verbindung ein sinnvoller erster Ansatz.")),
        antwort("Das Handy aus- und wieder einschalten", "auchMoeglich", drei("Ein Neustart kann helfen. Schau danach auch auf die Verbindung.", "Ein Neustart behebt manche Störung. Prüfe danach trotzdem die Verbindung.", "Ein Neustart kann die Störung beheben. Ob die Verbindung steht, solltest du anschließend kontrollieren."))
      ]
    ),
    h2: neueLage(
      drei("Dein Wecker hat keinen Ton. Dein Video hat Ton.", "Der Wecker bleibt still. Bei einem Video funktioniert der Ton.", "Medien laufen mit Ton. Nur der Wecker ist nicht zu hören."),
      "Welche Einstellung prüfst du?",
      [
        antwort("Die Lautstärke für die Videos", "unpassend", drei("Die Lautstärke für Videos hilft dir bei einem leisen Wecker nicht.", "Videos haben schon Ton. Diese Einstellung ändert beim Wecker nichts.", "Die Medienlautstärke funktioniert bereits und wirkt sich nicht auf den Wecker aus.")),
        antwort("Welcher Ton beim Wecker gewählt ist", "auchMoeglich", drei("Vielleicht ist beim Wecker kein Ton ausgewählt. Das kannst du prüfen.", "Manchmal ist für den Wecker kein Klingel-Ton eingestellt. Auch das lohnt sich zu prüfen.", "Ist als Weckton „ohne Ton“ gewählt, bleibt der Wecker ebenfalls still.")),
        antwort("Die Lautstärke für den Wecker", "passend", drei("Der Ton vom Video ist da. Schau bei den Einstellungen für den Wecker nach.", "Der Video-Ton funktioniert. Prüfe deshalb zuerst die Einstellungen für den Wecker.", "Da der Medienton funktioniert, ist die Weckerlautstärke der gezieltere nächste Schritt."))
      ]
    ),
    h3: neueLage(
      drei("Du bist in Sicherheit. Du siehst Rauch und Feuer in einem Haus.", "Du siehst einen Brand in einem Haus und bist an einem sicheren Ort.", "Du beobachtest einen Hausbrand von einer sicheren Stelle aus."),
      "Wen rufst du an?",
      [
        antwort("Ich rufe die 112 an.", "passend", drei("Über die 112 erreichst du direkt die Feuerwehr.", "Bei einem Brand erreichst du die Feuerwehr direkt über die 112.", "Die 112 verbindet dich bei einem Brand mit der zuständigen Leitstelle.")),
        antwort("Ich rufe zuerst meine Vertrauens-Person an.", "unpassend", drei("Bei Feuer zählt jede Minute. Rufe zuerst die 112 an.", "Bei einem Brand geht Zeit verloren. Rufe zuerst die Feuerwehr über die 112.", "Ein Umweg kostet bei einem Brand wertvolle Zeit. Verständige zuerst die 112.")),
        antwort("Ich rufe die 110 an.", "auchMoeglich", drei("Die 110 ist die Polizei. Sie gibt den Brand weiter. Bei Feuer ist die 112 direkt.", "Über die 110 erreichst du die Polizei, die den Brand weitergibt. Direkter ist die 112.", "Die Polizei leitet die Meldung weiter. Den direkten Weg zur Feuerwehr bietet die 112."))
      ]
    ),
    ki1: neueLage(
      drei("Im Chat steht: Dieser Assistent ist ein Programm. Er fragt nach deinem Geburts-Datum.", "Der Chat sagt ausdrücklich, dass ein Programm antwortet. Es fragt nach deinem Geburtsdatum.", "Der Dienst weist den Chatpartner als Programm aus. Der Chat fragt nach deinem Geburtsdatum."),
      "Was machst du mit deinem Geburts-Datum?",
      [
        antwort("Das Datum in den Chat schreiben", "unpassend", drei("Dein Geburts-Datum ist privat. Schreib es nicht ohne Grund in den Chat.", "Ein Geburtsdatum ist persönlich. Gib es nur weiter, wenn es wirklich nötig ist.", "Das Geburtsdatum ist eine persönliche Angabe und gehört nur dorthin, wo sie erforderlich ist.")),
        antwort("Das Datum für mich behalten", "passend", drei("Ein Programm antwortet. Dein Geburts-Datum brauchst du hier nicht.", "Für eine normale Frage braucht der Chat dein Geburtsdatum nicht.", "Das Programm benötigt dein Geburtsdatum für eine allgemeine Auskunft nicht.")),
        antwort("Fragen, wozu der Chat das Datum braucht", "auchMoeglich", drei("Du darfst nachfragen. Dann entscheidest du selbst: Ist das Datum nötig?", "Nachfragen ist in Ordnung. Entscheide danach selbst, ob das Datum nötig ist.", "Nach dem Zweck zu fragen ist sinnvoll. Die Angabe gehört nur dorthin, wo sie gebraucht wird."))
      ]
    ),
    ek3: neueLage(
      drei("Deine Bücher fehlen. Du findest die Bestellung in deinem Shop-Konto.", "Die bestellten Bücher kommen nicht an. In deinem Shop-Konto findest du die Bestellung.", "Die Bücher wurden nicht geliefert. In deinem Kundenkonto liegt die Bestellübersicht vor."),
      "Was machst du jetzt?",
      [
        antwort("Die Bücher sofort noch einmal kaufen", "unpassend", drei("Eine zweite Bestellung klärt nicht, wo die erste geblieben ist.", "Wenn du noch einmal bestellst, weißt du nicht, wo die ersten Bücher sind. Vielleicht bezahlst du doppelt.", "Eine erneute Bestellung klärt den Verbleib nicht und kann zu einer doppelten Zahlung führen.")),
        antwort("In der Sendungs-Verfolgung nachsehen", "auchMoeglich", drei("Dort siehst du: Wo ist das Paket? Fehlt es weiter, frage den Shop.", "Die Verfolgung zeigt, wo das Paket ist. Hilft das nicht, fragst du den Shop.", "Der Sendungsstatus kann den Verbleib klären. Bleibt das Paket aus, wendest du dich an den Shop.")),
        antwort("Den Shop zur Bestellung fragen", "passend", drei("Mit der Bestellung kann der Shop die Lieferung prüfen.", "Der Shop kann anhand der Bestellung nach der Lieferung suchen.", "Die Bestellangaben helfen dem Händler, die fehlende Lieferung zuzuordnen."))
      ]
    ),
    be2: {
      ...neueLage(
        drei("Du bekommst diese SMS. Du wartest auf kein Geld.", "Diese SMS kommt unerwartet. Du hast nicht mit Geld von deiner Kranken-Kasse gerechnet.", "Diese SMS erreicht dich unerwartet. Mit einer Erstattung deiner Krankenkasse hast du nicht gerechnet."),
        "Was machst du?",
        [
          antwort("Ich gebe meine Bank-Daten ein. Dann bekomme ich das Geld.", "unpassend", drei("Der Link kann zu Betrügern führen. Dann haben sie deine Bank-Daten.", "Der Link kann auf eine falsche Seite führen. Dort bekommen Betrüger deine Bank-Daten.", "Hinter dem Link kann eine gefälschte Seite stehen, die deine Bankdaten abgreift.")),
          antwort("Ich rufe die Kasse an. Die Nummer kenne ich schon.", "passend", drei("Du fragst selbst bei der Kasse nach. Den Link aus der SMS brauchst du nicht.", "Über die bekannte Nummer erfährst du, ob die SMS wirklich von deiner Kasse ist. Den Link brauchst du nicht.", "Über einen bekannten Kontakt klärst du die Sache, ohne dem Link vertrauen zu müssen.")),
          antwort("Ich lösche die SMS. Ich gebe nichts ein.", "auchMoeglich", drei("So bekommt niemand deine Daten. Unsicher bleibt: Ist es doch echt? Dann frage bei der Kasse.", "Damit gibst du keine Daten weiter. Ob wirklich Geld aussteht, kann dir die Kasse sagen.", "Ohne Eingabe gelangen keine Daten weiter. Ob tatsächlich eine Erstattung aussteht, klärt die Kasse."))
        ]
      ),
      handy: [{ typ: "sms", text: drei("Ihre Kranken-Kasse zahlt Ihnen 80 Euro zurück. Geben Sie heute noch Ihre Bank-Daten ein: kasse-erstattung.beispiel", "Ihre Krankenkasse erstattet Ihnen 80 Euro. Geben Sie noch heute Ihre Bankdaten ein: kasse-erstattung.beispiel", "Ihre Krankenkasse erstattet Ihnen 80 Euro. Bitte hinterlegen Sie noch heute Ihre Bankverbindung: kasse-erstattung.beispiel") }],
      hilfe: { tipp: drei("Wie erreichst du deine Kasse ohne den Link?", "Überlege, wie du deine Kranken-Kasse erreichst, ohne den Link zu nutzen.", "Welcher Weg zur Krankenkasse stammt nicht aus dieser SMS?") }
    },
    be3: {
      ...neueLage(
        drei("Du bist in einem Sport-Verein. Dann kommt diese E-Mail.", "Du bist Mitglied in einem Sport-Verein. Jetzt bekommst du diese E-Mail.", "Du bist Mitglied in einem Sportverein und erhältst diese E-Mail."),
        "Wie prüfst du das?",
        [
          antwort("Ich zahle schnell über den Link. Dann darf ich weiter mitmachen.", "unpassend", drei("Die E-Mail kann gefälscht sein. Dann bekommen Betrüger dein Geld. Frage zuerst beim Verein.", "Die E-Mail kann gefälscht sein, und das Geld geht dann an Betrüger. Frage zuerst beim Verein nach.", "Bei einer gefälschten Mahnung landet das Geld bei Betrügern. Kläre die Forderung zuerst beim Verein.")),
          antwort("Ich schaue in mein Konto. Habe ich schon bezahlt?", "auchMoeglich", drei("Dort siehst du deine Zahlungen. Frage auch beim Verein nach.", "Dein Konto zeigt, ob der Beitrag bezahlt ist. Ob die E-Mail echt ist, sagt dir nur der Verein.", "Der Kontoauszug klärt, ob du gezahlt hast. Ob die Mahnung echt ist, bestätigt der Verein.")),
          antwort("Ich frage beim Verein nach. Ich nutze die bekannte Nummer.", "passend", drei("Du fragst direkt beim Verein. Dafür brauchst du den Link nicht.", "Beim Verein erfährst du, ob wirklich Geld fehlt. Den Link aus der E-Mail brauchst du dafür nicht.", "Über den bekannten Kontakt klärst du, ob die Forderung besteht, ohne den Link zu nutzen."))
        ]
      ),
      handy: [{ typ: "email", text: drei("Ihr Beitrag für den Sport-Verein fehlt. Zahlen Sie bis heute Abend über den Link. Sonst dürfen Sie nicht mehr mitmachen.", "Ihr Beitrag für den Sport-Verein ist offen. Bezahlen Sie bis heute Abend über den Link, sonst dürfen Sie nicht mehr teilnehmen.", "Ihr Vereinsbeitrag ist noch offen. Bitte begleichen Sie ihn bis heute Abend über den Link, andernfalls wird Ihre Teilnahme gesperrt.") }],
      hilfe: { tipp: drei("Wie erreichst du den Verein ohne den Link?", "Überlege, wie du den Verein erreichst, ohne den Link zu nutzen.", "Welcher Kontaktweg zum Verein stammt nicht aus dieser E-Mail?") },
      merken: drei("Ich öffne die App selbst. Oder ich rufe eine bekannte Nummer an.", "Ich öffne die App selbst oder rufe eine bekannte Nummer an.", "Ich öffne die App selbst oder rufe eine Nummer an, die ich schon kenne.")
    }
  };

  const ek3KontaktGefunden = {
    wertung: "neutral",
    text: drei(
      "Du hast den Kontakt gefunden. Hier kannst du dem Shop schreiben. Du kannst auch eine Person um Hilfe bitten.",
      "Du hast den Kontakt für deine Bestellung gefunden. Du kannst dem Shop selbst schreiben oder dir dabei helfen lassen.",
      "Du hast die passende Kontaktstelle gefunden. Du kannst eine Nachricht an den Shop schreiben oder dir Unterstützung beim Schreiben holen."
    ),
    folgeknoepfe: [
      { id: "shopSchreiben", text: "Dem Shop schreiben" },
      { id: "personFragen", text: "Eine Person fragen" },
      { id: "aufgeben", text: "Nichts mehr tun" }
    ]
  };

  const KURZWEGE = {
    /* -------------------------------------------------------------
       THEMA 1: DATENSCHUTZ (2 Einheiten)
       ------------------------------------------------------------- */
    ds1: {
      id: "ds1", name: "Darf die App meine Kontakte sehen?", thema: "datenschutz", lektion: "Nötig oder nicht?",
      situationText: drei(
        "Du hast eine neue Foto-App. Du willst ein Foto bearbeiten. Die App fragt nach deinen Kontakten.",
        "Du hast eine neue Foto-App und möchtest ein Foto bearbeiten. Beim Öffnen fragt die App nach deinen Kontakten.",
        "Du hast eine neue Foto-App installiert und möchtest ein Foto bearbeiten. Beim ersten Öffnen bittet die App um Zugriff auf deine Kontakte."
      ),
      vorbildWer: "tilda",
      vorbildText: drei(
        "Tilda hat eine Taschenlampen-App. Die App will ihre Kontakte. Tilda überlegt: Wofür braucht eine Lampe meine Kontakte? Sie findet keinen Grund. Sie tippt auf: Nicht erlauben. Die Lampe leuchtet trotzdem.",
        "Tildas Taschenlampen-App will ihre Kontakte lesen. Tilda überlegt, wofür eine Lampe Kontakte braucht, und findet keinen Grund. Sie tippt auf „Nicht erlauben“. Die Lampe leuchtet trotzdem.",
        "Tildas Taschenlampen-App bittet um Zugriff auf ihre Kontakte. Tilda fragt sich, wofür eine Lampe diese Daten benötigt, und findet keinen Grund. Sie wählt „Nicht erlauben“. Die Lampe funktioniert trotzdem."
      ),
      handySituation: [{ typ: "berechtigung", app: "Foto-Spaß", titel: "„Foto-Spaß“ möchte auf deine Kontakte zugreifen.", beschreibung: "Damit findest du Freunde." }],
      handyVorbild: [{ typ: "berechtigung", app: "Taschenlampen-App", titel: "Zugriff auf Kontakte erlauben?", getippt: "nichtErlauben", knoepfe: [{ id: "nichtErlauben", text: "Nicht erlauben" }, { id: "erlauben", text: "Erlauben" }] }],
      handyUebung: [{
        typ: "berechtigung",
        app: "Foto-Spaß",
        titel: "„Foto-Spaß“ möchte auf deine Kontakte zugreifen.",
        beschreibung: "Damit findest du Freunde.",
        wenig: ["kontakteNein", "kontakteJa"],
        knoepfe: [
          { id: "kontakteJa", text: "Erlauben" },
          { id: "wofuer", text: "Wofür? Nachsehen" },
          { id: "kontakteNein", text: "Nicht erlauben" }
        ]
      }],
      interaktivUebung: {
        aufgabe: drei(
          "Du willst ein Foto bearbeiten. Die Foto-App fragt nach deinen Kontakten. Was tippst du?",
          "Du möchtest ein Foto bearbeiten, und die Foto-App fragt nach dem Zugriff auf deine Kontakte. Was tippst du?",
          "Du möchtest ein Foto bearbeiten. Die Foto-App bittet um Zugriff auf deine Kontakte. Wie entscheidest du?"
        ),
        hinweis: drei(
          "Überlege: Wofür braucht die App die Kontakte? Du willst nur ein Foto bearbeiten.",
          "Überlege, wofür die App deine Kontakte braucht. Du möchtest nur ein Foto bearbeiten.",
          "Prüfe den Zweck: Wofür benötigt die App deine Kontakte, wenn du nur ein Foto bearbeiten möchtest?"
        ),
        uebung: {
          handlungen: {
            kontakteNein: {
              wertung: "passend",
              text: drei(
                "Die App öffnet dein Foto. Du kannst es bearbeiten. Dafür braucht die App deine Kontakte nicht. Die Nummern von deinen Freunden bleiben bei dir.",
                "Die App öffnet dein Foto, und du kannst es bearbeiten. Dafür braucht sie deine Kontakte nicht. Die Nummern deiner Freunde bleiben bei dir.",
                "Die App öffnet dein Foto, und du kannst es bearbeiten. Für diesen Zweck benötigt sie deine Kontakte nicht. Die Telefonnummern deiner Freunde bleiben bei dir."
              ),
              erfolg: {
                tun: drei(
                  "Du hast den Zugriff nicht erlaubt. Das Foto geht trotzdem auf.",
                  "Du hast den Zugriff nicht erlaubt, und das Foto öffnet sich trotzdem.",
                  "Du hast den Zugriff nicht erlaubt. Das Foto lässt sich trotzdem bearbeiten."
                ),
                reaktionGeschichte: "„Danke. Die App geht ja auch ohne meine Kontakte.“",
                reaktionSonst: "„So mache ich es auch. Erst frage ich: Wofür?“"
              }
            },
            wofuer: {
              wertung: "auchMoeglich",
              text: drei(
                "Du siehst erst nach. Die App schreibt: Mit deinen Kontakten findest du Freunde. Für dein Foto brauchst du das nicht. Jetzt kennst du den Grund. Du entscheidest.",
                "Du siehst zuerst nach, wofür die App die Kontakte will. Sie nennt „Freunde finden“. Für dein Foto brauchst du das nicht. Jetzt kennst du den Grund und entscheidest.",
                "Du prüfst zuerst den angegebenen Zweck. Die App nennt „Freunde finden“. Für die Bearbeitung deines Fotos ist das nicht erforderlich. Mit dieser Information triffst du deine Entscheidung."
              ),
              folgeknoepfe: [
                { id: "kontakteNein", text: "Nicht erlauben" },
                { id: "kontakteJa", text: "Erlauben" }
              ]
            },
            kontakteJa: {
              wertung: "eigene",
              text: drei(
                "Die App darf jetzt deine Kontakte lesen. Sie hat es schon getan. Sie zeigt dir 3 Freunde. Für dein Foto braucht die App das nicht. Du entscheidest jetzt: Zugriff ausschalten. Oder so lassen.",
                "Die App darf jetzt deine Kontakte lesen, und sie hat es schon getan: Sie zeigt dir 3 Freunde. Für dein Foto braucht sie das nicht. Du entscheidest, ob du den Zugriff wieder ausschaltest oder ihn so lässt.",
                "Die App hat nun die Berechtigung, deine Kontakte zu lesen, und hat sie bereits genutzt: Sie zeigt dir 3 Freunde an. Für die Bearbeitung eines Fotos ist das nicht erforderlich. Du entscheidest, ob du die Berechtigung wieder entziehst oder bestehen lässt."
              ),
              folgeknoepfe: [
                { id: "zugriffAus", text: "Zugriff ausschalten" },
                { id: "soLassen", text: "So lassen" }
              ]
            },
            zugriffAus: {
              wertung: "passend",
              text: drei(
                "Der Zugriff ist aus. Die App darf ab jetzt keine Kontakte mehr lesen. Aber: Die App hat vielleicht schon Kontakte kopiert. Diese Kopie wird nicht von selbst gelöscht. Du kannst die Firma von der App bitten: Löscht meine Daten.",
                "Der Zugriff ist aus, und die App darf ab jetzt keine Kontakte mehr lesen. Kontakte, die sie schon kopiert hat, werden dadurch aber nicht von selbst gelöscht. Du kannst die Firma der App bitten, diese Daten zu löschen.",
                "Die Berechtigung ist entzogen; die App kann ab jetzt nicht mehr auf deine Kontakte zugreifen. Bereits kopierte Daten werden dadurch jedoch nicht automatisch gelöscht. Du kannst beim Anbieter der App die Löschung dieser Daten verlangen."
              ),
              erfolg: {
                tun: drei(
                  "Du hast den Zugriff wieder ausgeschaltet. Die App liest ab jetzt keine Kontakte mehr.",
                  "Du hast den Zugriff wieder ausgeschaltet, und die App liest ab jetzt keine Kontakte mehr.",
                  "Du hast die Berechtigung wieder entzogen. Die App liest ab jetzt keine Kontakte mehr."
                ),
                reaktionGeschichte: "„Gut. Das lässt sich also wieder ändern.“",
                reaktionSonst: "„Gut zu wissen. Das lässt sich wieder ändern.“"
              }
            },
            soLassen: {
              wertung: "eigene",
              text: drei(
                "Das ist deine Entscheidung. Die App darf deine Kontakte weiter lesen. Du kannst das später ändern. Das geht in den Einstellungen von deinem Handy.",
                "Das ist deine Entscheidung. Die App darf deine Kontakte weiter lesen. Du kannst das später jederzeit in den Einstellungen deines Handys ändern.",
                "Das ist deine Entscheidung. Die App behält den Zugriff auf deine Kontakte. Du kannst die Berechtigung jederzeit in den Einstellungen deines Geräts ändern."
              ),
              erfolg: {
                tun: drei(
                  "Du hast entschieden: Der Zugriff bleibt an. Du kannst das später ändern.",
                  "Du hast entschieden, dass der Zugriff an bleibt. Du kannst das später ändern.",
                  "Du hast entschieden, die Berechtigung bestehen zu lassen. Das lässt sich später ändern."
                ),
                reaktionGeschichte: null,
                reaktionSonst: null
              }
            }
          },
          ende: "kontakteNein"
        }
      }
    },
    ds2: {
      id: "ds2", name: "Wer darf meine Inhalte sehen?", thema: "datenschutz", lektion: "Wer sieht es?",
      transfer: drei("Sieh heute bei einem Foto in der App nach. Wer kann es sehen? Du musst nichts ändern. Du entscheidest selbst.", "Sieh heute bei einem Foto in einer App nach, wer es sehen kann. Du musst nichts ändern. Du entscheidest selbst.", "Prüfe heute bei einem Foto in einer App, wer es sehen kann. Ob du etwas änderst, entscheidest du selbst."),
      handySituation: [{ typ: "schalter", app: "Status", titel: "Sichtbarkeit", an: true, beschreibung: "Wer darf dein Foto sehen?" }],
      handyVorbild: [{ typ: "schalter", app: "Status", titel: "Nur für Freunde", an: true, hinweis: "Alex wählt: Nur Freunde" }],
      handyUebung: [{ typ: "schalter", app: "Status", titel: "Öffentlich für alle", an: true, id: "schalter-oeffentlich", beschreibung: "Soll jeder im Netz das Foto sehen?", knoepfe: [{ id: "schalter-oeffentlich", text: "Auf Freunde umstellen" }] }],
      interaktivUebung: {
        aufgabe: drei("Stelle die Sichtbarkeit auf deine Freunde.", "Stelle die Sichtbarkeit auf Freunde um.", "Begrenze die Sichtbarkeit auf deine Freunde."),
        uebung: {
          handlungen: {
            "schalter-oeffentlich": {
              wertung: "passend",
              text: drei(
                "Jetzt sehen nur deine Freunde das Foto – Fremde sehen es nicht mehr. Bedenke aber: Auch Freunde können ein Foto speichern oder weiterleiten.",
                "So sehen Fremde dein Foto nicht mehr; deine Freunde können es weiter sehen. Bedenke aber: Auch bestätigte Kontakte können geteilte Bilder speichern oder weiterleiten.",
                "Unbekannte sehen das Foto dann nicht mehr in der App. Denk daran: Auch bestätigte Kontakte können geteilte Aufnahmen speichern oder weiterleiten."
              )
            }
          },
          ende: "schalter-oeffentlich"
        }
      }
    },

    /* -------------------------------------------------------------
       THEMA 2: WHATSAPP (3 Einheiten: GE1, WA2, WA3)
       ------------------------------------------------------------- */
    ge1: { id: "ge1", name: "Nachrichten von fremden Nummern", thema: "whatsapp", lektion: "Unbekannte Nachrichten", eigen: true },
    wa2: { id: "wa2", name: "Links in Nachrichten", thema: "whatsapp", lektion: "Links in Nachrichten", eigen: true },
    wa3: {
      id: "wa3", name: "Dein Anmelde-Code", thema: "whatsapp", lektion: "Dein Anmelde-Code",
      transfer: drei("Fragt dich heute jemand nach einem Code? Du sagst ihn nicht, auch nicht am Telefon. Du kannst die Person selbst anrufen und nachfragen.", "Wenn dich heute jemand nach einem Code fragt: Du gibst ihn nicht weiter, auch nicht am Telefon. Du kannst die Person selbst unter ihrer bekannten Nummer anrufen und nachfragen.", "Bittet dich heute jemand um einen Code, gibst du ihn nicht weiter, auch nicht am Telefon. Du kannst die Person unter ihrer bekannten Nummer zurückrufen und nachfragen."),
      postfach: "Code-Trick", anwenden: "whatsapp/neu/ausflug-code",
      handySituation: [{ typ: "sms", text: "Dein Anmelde-Code lautet: 481-920. Gib ihn an niemanden weiter." }],
      handyVorbild: [{ typ: "chat", von: "Tilda", text: "Tilda gibt den Code nicht weiter. Er ist geheim." }],
      handyUebung: [{ typ: "chat", navigierbar: "wa3", startAnsicht: "chat", piktogramm: "friend", von: "Ben", text: "Hallo! Ich habe dir aus Versehen meinen Code geschickt. Schickst du ihn mir?", knoepfe: [{ id: "codeBehalten", text: "Code behalten" }, { id: "freundAnrufen", text: "Code behalten und anrufen" }, { id: "codeSenden", text: "Code weiterschicken" }] }],
      interaktivUebung: {
        aufgabe: drei("Ben ist dein Freund. Er bittet dich um den Code. Was machst du mit dem Code?", "Dein Freund Ben bittet dich um den Code. Wie reagierst du auf die Bitte?", "Dein Freund Ben bittet um deinen Code. Wie reagierst du auf die Nachricht?"),
        uebung: {
          handlungen: {
            codeBehalten: {
              wertung: "passend",
              text: drei(
                "Du schickst den Code nicht. Auch wenn dort „Ben“ steht, kann jemand anderes sein Konto nutzen. Mit dem Code kann jemand dein Chat-Konto übernehmen. Den Code gibst du auch am Telefon niemandem.",
                "Du gibst den Code nicht weiter. Auch das Konto eines Freundes kann übernommen worden sein. Mit deinem Code könnte jemand dein Chat-Konto übernehmen. Gib einen Bestätigungscode auch am Telefon niemals weiter.",
                "Du behältst den Code für dich. Selbst ein bekannter Kontaktname schützt nicht, falls das Konto übernommen wurde. Mit deinem Code könnte jemand dein Chat-Konto übernehmen. Bestätigungscodes werden auch telefonisch niemals weitergegeben."
              )
            },
            freundAnrufen: {
              wertung: "auchMoeglich",
              text: drei(
                "Du schickst den Code nicht. Du rufst Ben über seine bekannte Nummer an. Aber auch ein Anruf ist kein sicherer Beweis. Den Code sagst du auch am Telefon niemals.",
                "Du behältst den Code für dich und fragst Ben über seine bekannte Nummer nach der Nachricht. Auch ein Anruf ist kein sicherer Beweis. Den Code gibst du auch am Telefon niemals weiter.",
                "Du gibst den Code nicht weiter und fragst über Bens bereits bekannte Nummer nach. Ein Anruf ist dennoch kein sicherer Beweis – gib den Code auch am Telefon niemals weiter."
              )
            },
            codeSenden: {
              wertung: "unpassend",
              text: drei(
                "Du hast den Code in der Übung geschickt. Mit einem echten Code kann jemand dein Chat-Konto übernehmen. Gib einen Code niemals weiter. Auch nicht am Telefon. Du kannst es hier noch einmal versuchen.",
                "Du hast den Code in der Übung weitergegeben. Mit einem echten Code könnte jemand dein Chat-Konto übernehmen. Gib einen Bestätigungscode niemals weiter – weder im Chat noch am Telefon. Du kannst es hier noch einmal versuchen.",
                "Du hast den Code innerhalb der Simulation weitergegeben. Bei einem echten Registrierungscode besteht das Risiko einer Kontoübernahme. Bestätigungscodes werden weder im Chat noch telefonisch weitergegeben. Du kannst die Entscheidung erneut ausprobieren."
              )
            }
          },
          ende: "codeBehalten"
        }
      },
      begleitetSchritt: {
        id: "s3b-mitmachen",
        art: "entscheidung",
        plan: "Dein Anmelde-Code",
        handy: [
          { typ: "sms", text: "Dein Anmelde-Code lautet: 481-920. Gib ihn an niemanden weiter." },
          { typ: "chat", von: "Anruf am Telefon", text: "„Hallo, ich brauche kurz den 6-stelligen Code aus deiner SMS.“" }
        ],
        lernbereich: {
          text: drei(
            [
              "Jetzt machst du den ersten Schritt mit Hilfe.",
              "Du hast eine SMS mit deinem Anmelde-Code bekommen. Kurz danach ruft dich jemand an und fragt nach dem Code."
            ],
            [
              "Jetzt übst du den ersten Schritt mit Begleitung.",
              "Du hast eine SMS mit deinem Anmelde-Code erhalten. Kurz danach ruft jemand an und bittet dich am Telefon um den Code."
            ],
            [
              "Übe nun zunächst begleitet an einem zweiten Fall.",
              "Nach dem Eingang deines Anmelde-Codes per SMS ruft dich jemand an und bittet telefonisch um die sechs Ziffern."
            ]
          ),
          hinweis: drei(
            "Denke an Tilda: Den Code gibst du niemandem. Auch nicht am Telefon.",
            "Denke an Tildas Beispiel: Ein Bestätigungscode bleibt geheim – auch am Telefon.",
            "Orientiere dich an Tildas Regel: Bestätigungscodes werden niemandem genannt, auch nicht telefonisch."
          )
        },
        aufgabe: {
          frage: drei(
            "Was machst du bei diesem Anruf?",
            "Wie reagierst du auf diesen Anruf?",
            "Wie reagierst du auf diese telefonische Bitte?"
          ),
          antworten: [
            {
              text: drei(
                "Ich sage den Code nicht und lege auf.",
                "Ich nenne den Code nicht und beende den Anruf.",
                "Ich gebe den Code nicht weiter und beende das Gespräch."
              ),
              wertung: "passend",
              folge: { system: "Anruf beendet. Der Code bleibt bei dir." },
              rueckmeldung: drei(
                "Dein Code bleibt geheim. Du gibst einen Bestätigungs-Code niemals weiter. Auch nicht am Telefon.",
                "Dein Code bleibt geschützt. Einen Bestätigungscode gibst du niemals weiter – auch nicht am Telefon.",
                "Dein Konto bleibt geschützt. Bestätigungscodes werden grundsätzlich niemandem genannt – auch nicht am Telefon."
              )
            },
            {
              text: drei(
                "Ich sage den Code nicht. Ich frage später über eine bekannte Nummer nach.",
                "Ich nenne den Code nicht und rufe später selbst eine bekannte Nummer an.",
                "Ich nenne den Code nicht und prüfe die Bitte über eine bekannte Nummer."
              ),
              wertung: "auchMoeglich",
              folge: { system: "Kein Code genannt. Du prüfst später über eine bekannte Nummer." },
              rueckmeldung: drei(
                "Der Code bleibt bei dir. Du rufst selbst an? Auch dann sagst du den Code am Telefon niemals.",
                "Der Code bleibt geschützt. Wichtig bleibt: Auch bei einem eigenen Rückruf gibst du den Code am Telefon niemals weiter.",
                "Der Code bleibt geschützt. Auch bei einem selbst initiierten Rückruf gilt: Bestätigungscodes werden niemals telefonisch weitergegeben."
              )
            },
            {
              text: drei(
                "Ich lese den Code am Telefon vor.",
                "Ich sage den Code kurz am Telefon durch.",
                "Ich lese den Bestätigungscode am Telefon vor."
              ),
              wertung: "unpassend",
              folge: { du: "Der Code ist 481-920.", system: "Übungs-Handy: Mit dem Code könnte jemand dein Konto übernehmen." },
              rueckmeldung: drei(
                "Am Telefon kann jemand eine Nummer oder eine Stimme nachmachen. Mit dem Code kann jemand dein Chat-Konto übernehmen. Den Code sagst du auch am Telefon niemals.",
                "Auch am Telefon können Nummern oder Stimmen gefälscht sein. Mit deinem Code könnte jemand dein Chat-Konto übernehmen. Gib den Code auch am Telefon niemals weiter.",
                "Auch bei Anrufen können Rufnummern oder Stimmen manipuliert sein. Mit dem Registrierungscode lässt sich dein Chat-Konto übernehmen – gib ihn niemals telefonisch weiter."
              )
            }
          ]
        },
        nachFehler: { vorbild: "s2" }
      }
    },

    /* -------------------------------------------------------------
       THEMA 3: FACEBOOK (3 Einheiten: FB1, FB2, FB3)
       ------------------------------------------------------------- */
    fb1: {
      id: "fb1", name: "Wer sieht mein Foto im sozialen Netzwerk?", thema: "facebook", lektion: "Dein Facebook-Profil",
      anwenden: "facebook/neu/regal-freundeskreis",
      handySituation: [{ typ: "profil", name: "Dein Profil", details: "Neuer Beitrag", bio: "Neues Foto vom Wohnzimmer teilen" }],
      handyVorbild: [{ typ: "perspektive", titel: "Beitrag im sozialen Netzwerk", eigenSicht: "Du teilst das Foto: Deine Freunde können es sehen und kommentieren.", fremdSicht: "Fremde Personen sehen: Keine öffentlichen Beiträge vorhanden." }],
      handyUebung: [{ typ: "schalter", app: "Soziales Netzwerk", titel: "Sichtbarkeit: Öffentlich", an: true, id: "schalter-fb-zielgruppe", knoepfe: [{ id: "schalter-fb-zielgruppe", text: "Auf Freunde umstellen" }] }],
      interaktivUebung: {
        aufgabe: drei("Wähle aus: Nur deine Freunde sollen das Foto sehen.", "Stelle die Zielgruppe des Beitrags auf Freunde.", "Begrenze die Sichtbarkeit auf deinen Freundeskreis."),
        uebung: {
          handlungen: {
            "schalter-fb-zielgruppe": {
              wertung: "passend",
              text: drei(
                "Jetzt sehen nur deine Freunde das Foto – Fremde sehen es nicht mehr. Bedenke aber: Auch Freunde können das Foto speichern oder weiterleiten.",
                "Die Zielgruppe Freunde verhindert, dass Fremde das Foto öffentlich sehen. Bedenke aber: Auch bestätigte Freunde können geteilte Bilder speichern oder weitergeben.",
                "Die Einschränkung verhindert öffentliche Sichtbarkeit für Unbekannte. Denk daran: Bestätigte Freunde können geteilte Fotos weiterhin sehen, speichern oder weiterverbreiten."
              )
            }
          },
          ende: "schalter-fb-zielgruppe"
        }
      }
    },
    fb2: {
      id: "fb2", name: "Eine fremde Person möchte mein Freund sein", thema: "facebook", lektion: "Unbekannte Personen",
      transfer: drei("Sieh heute in deine Freundes-Liste. Kennst du alle Personen dort? Du musst nichts ändern. Du entscheidest selbst.", "Sieh dir heute deine Freundesliste an und überlege, ob du alle Personen dort kennst. Du musst nichts ändern.", "Sieh dir heute deine Freundesliste an: Kennst du alle Personen darin? Ob du etwas änderst, entscheidest du."),
      grad: "ueberlegen",
      lagen: {
        luca: {
          grad: "klar",
          situationText: drei(
            "Tilda bekommt eine Anfrage von Luca M. Tilda kennt keinen Luca. Das Profil hat kein Foto. Es gibt auch keine gemeinsamen Freunde. Luca hat nichts dazu geschrieben.",
            "Tilda bekommt eine Anfrage von Luca M., den sie nicht kennt. Das Profil hat kein Foto, und es gibt keine gemeinsamen Freunde. Luca hat nichts dazu geschrieben.",
            "Tilda erhält eine Anfrage von Luca M., den sie nicht kennt. Das Profil hat kein Foto und keine gemeinsamen Freunde; eine Nachricht hat Luca nicht geschrieben."
          ),
          handySituation: [{ typ: "profil", name: "Luca M.", details: "Kein Foto · keine gemeinsamen Freunde", bio: "Freundschaftsanfrage" }],
          handyUebung: [{
            typ: "profil",
            name: "Luca M.",
            details: "Kein Foto · keine gemeinsamen Freunde",
            bio: "Luca M. will dein Freund sein",
            wenig: ["ablehnen", "profil"],
            knoepfe: [
              { id: "ablehnen", text: "Lehn die Anfrage ab." },
              { id: "annehmen", text: "Nimm an. Vielleicht ist er nett." },
              { id: "profil", text: "Sieh erst ins Profil." }
            ]
          }],
          interaktivUebung: {
            aufgabe: drei("Was rätst du Tilda?", "Was rätst du Tilda?", "Welchen Rat gibst du Tilda?"),
            hinweis: drei("Überlege: Was weiß Tilda über Luca?", "Überlege, was Tilda über Luca weiß.", "Überlege, was Tilda über Luca weiß."),
            mehrereWege: true,
            uebung: {
              handlungen: {
                ablehnen: {
                  wertung: "gleichwertig",
                  text: drei(
                    "Tilda lehnt ab. Sie kennt Luca nicht. Das Profil zeigt nichts von ihm. Tilda muss niemanden annehmen.",
                    "Tilda lehnt ab, weil sie Luca nicht kennt und das Profil nichts von ihm zeigt. Sie muss niemanden annehmen.",
                    "Tilda lehnt ab: Sie kennt Luca nicht, und das Profil verrät nichts über ihn. Sie ist nicht verpflichtet, jemanden anzunehmen."
                  ),
                  erfolg: {
                    tun: drei(
                      "Du hast Tilda geraten: Lehn ab. Luca wird nicht ihr Freund.",
                      "Du hast Tilda geraten abzulehnen. Luca wird nicht ihr Freund.",
                      "Du hast Tilda geraten, die Anfrage abzulehnen. Luca wird nicht ihr Freund."
                    ),
                    reaktionGeschichte: "„Danke. Ich kenne ihn ja nicht.“"
                  }
                },
                annehmen: {
                  wertung: "eigene",
                  text: drei(
                    "Tilda nimmt an. Luca sieht jetzt ihre Fotos für Freunde. Tilda weiß weiter nichts über Luca. Sie kann ihn wieder entfernen.",
                    "Tilda nimmt an. Luca sieht jetzt ihre Fotos für Freunde, aber Tilda weiß weiter nichts über ihn. Sie kann ihn wieder entfernen.",
                    "Tilda nimmt an. Luca sieht nun ihre Fotos für Freunde, während sie weiterhin nichts über ihn weiß. Sie kann ihn wieder entfernen."
                  )
                },
                profil: {
                  wertung: "gleichwertig",
                  text: drei(
                    "Tilda sieht ins Profil. Dort steht nichts. Kein Foto. Keine Beiträge. Tilda weiß nicht mehr als vorher. Sie nimmt nicht an.",
                    "Tilda sieht ins Profil, aber dort steht nichts: kein Foto und keine Beiträge. Sie weiß nicht mehr als vorher und nimmt nicht an.",
                    "Tilda sieht sich das Profil an. Es enthält weder ein Foto noch Beiträge. Sie weiß nicht mehr als zuvor und nimmt die Anfrage nicht an."
                  ),
                  erfolg: {
                    tun: drei(
                      "Du hast Tilda geraten: Sieh erst ins Profil. Dort stand nichts. Tilda hat nicht angenommen.",
                      "Du hast Tilda geraten, erst ins Profil zu sehen. Dort stand nichts, und sie hat nicht angenommen.",
                      "Du hast Tilda geraten, zuerst das Profil anzusehen. Es war leer, und sie hat die Anfrage nicht angenommen."
                    ),
                    reaktionGeschichte: "„Danke. Ein leeres Profil sagt mir nichts.“"
                  }
                }
              },
              ende: "ablehnen"
            }
          }
        },
        meryem: {
          grad: "ueberlegen",
          situationText: drei(
            "Tilda war gestern im Koch-Kurs. Dort hat sie Meryem getroffen. Die beiden haben gesagt: Wir schreiben uns im sozialen Netzwerk. Heute kommt eine Anfrage von Meryem Kaya. Das Foto zeigt Meryem.",
            "Tilda hat gestern im Kochkurs Meryem kennengelernt, und die beiden haben verabredet, sich im sozialen Netzwerk zu schreiben. Heute kommt eine Anfrage von Meryem Kaya. Das Foto zeigt Meryem.",
            "Tilda hat gestern im Kochkurs Meryem kennengelernt; die beiden haben verabredet, sich über das soziale Netzwerk zu schreiben. Heute trifft eine Anfrage von Meryem Kaya ein, mit einem Foto von ihr."
          ),
          handySituation: [{ typ: "profil", name: "Meryem Kaya", details: "Foto · 1 gemeinsamer Freund", bio: "Freundschaftsanfrage" }],
          handyUebung: [{
            typ: "profil",
            name: "Meryem Kaya",
            details: "Foto · 1 gemeinsamer Freund",
            bio: "Meryem aus dem Koch-Kurs",
            wenig: ["annehmen", "ablehmen"],
            knoepfe: [
              { id: "ablehmen", text: "Lehn ab. Du kennst sie kaum." },
              { id: "profil", text: "Sieh erst ins Profil." },
              { id: "annehmen", text: "Nimm die Anfrage an." }
            ]
          }],
          interaktivUebung: {
            aufgabe: drei("Was rätst du Tilda?", "Was rätst du Tilda?", "Welchen Rat gibst du Tilda?"),
            hinweis: drei("Überlege: Passt die Anfrage zu gestern?", "Überlege, ob die Anfrage zu gestern passt.", "Überlege, ob die Anfrage zu dem passt, was gestern verabredet wurde."),
            mehrereWege: false,
            uebung: {
              handlungen: {
                ablehmen: {
                  wertung: "eigene",
                  text: drei(
                    "Tilda lehnt ab. Das darf sie. Aber Tilda will sich mit Meryem schreiben. Die Anfrage passt zu gestern. Hier spricht nichts gegen Meryem.",
                    "Tilda lehnt ab, und das darf sie. Sie wollte sich aber mit Meryem schreiben, und die Anfrage passt zu gestern. Hier spricht nichts gegen Meryem.",
                    "Tilda lehnt ab; das steht ihr frei. Sie wollte allerdings mit Meryem in Kontakt bleiben, und die Anfrage passt zur Verabredung. Gegen Meryem spricht hier nichts."
                  )
                },
                profil: {
                  wertung: "auchMoeglich",
                  text: drei(
                    "Tilda sieht erst ins Profil. Dort sind Fotos vom Koch-Kurs. Das passt zu Meryem. Tilda nimmt an.",
                    "Tilda sieht erst ins Profil und findet dort Fotos vom Kochkurs. Das passt zu Meryem, deshalb nimmt sie an.",
                    "Tilda sieht sich zuerst das Profil an und findet Fotos vom Kochkurs. Das passt zu Meryem, und sie nimmt die Anfrage an."
                  )
                },
                annehmen: {
                  wertung: "passend",
                  text: drei(
                    "Tilda nimmt an. Sie hat Meryem gestern selbst getroffen. Die beiden haben über die Anfrage gesprochen. Das Foto passt. Hier stimmt alles zusammen.",
                    "Tilda nimmt an, denn sie hat Meryem gestern selbst getroffen, und die beiden haben über die Anfrage gesprochen. Auch das Foto passt.",
                    "Tilda nimmt an: Sie hat Meryem gestern persönlich kennengelernt, die Anfrage war verabredet, und das Foto passt."
                  ),
                  erfolg: {
                    tun: drei(
                      "Du hast Tilda geraten: Nimm an. Die Anfrage passt zu gestern.",
                      "Du hast Tilda geraten anzunehmen, weil die Anfrage zu gestern passt.",
                      "Du hast Tilda geraten, die Anfrage anzunehmen, weil sie zur Verabredung passt."
                    ),
                    reaktionGeschichte: "„Danke. Ich freue mich auf die Rezepte von Meryem.“"
                  }
                }
              },
              ende: "annehmen"
            }
          }
        },
        petra: {
          grad: "knifflig",
          situationText: drei(
            "Tilda bekommt eine Anfrage von Petra Sommer. Petra singt mit Tilda im Chor. Das Foto zeigt Petra. Aber die beiden sind schon befreundet.",
            "Tilda bekommt eine Anfrage von Petra Sommer, mit der sie im Chor singt. Das Foto zeigt Petra, aber die beiden sind im sozialen Netzwerk schon befreundet.",
            "Tilda erhält eine Anfrage von Petra Sommer, mit der sie im Chor singt. Das Foto zeigt Petra; die beiden sind im sozialen Netzwerk allerdings bereits befreundet."
          ),
          handySituation: [{ typ: "profil", name: "Petra Sommer", details: "Foto · 5 gemeinsame Freunde", bio: "Freundschaftsanfrage" }],
          handyUebung: [{
            typ: "profil",
            name: "Petra Sommer",
            details: "Foto · 5 gemeinsame Freunde",
            bio: "Freundschaftsanfrage · schon befreundet?",
            wenig: ["anrufen", "liste"],
            knoepfe: [
              { id: "anrufen", text: "Ruf Petra an. Frag sie." },
              { id: "liste", text: "Sieh in deine Freundes-Liste." },
              { id: "annehmen", text: "Nimm an. Es ist ja Petra." }
            ]
          }],
          interaktivUebung: {
            aufgabe: drei("Was rätst du Tilda?", "Was rätst du Tilda?", "Welchen Rat gibst du Tilda?"),
            hinweis: drei(
              "Überlege: Tilda und Petra sind schon befreundet. Wo kann Tilda das sehen?",
              "Überlege, wo Tilda sehen kann, ob sie mit Petra schon befreundet ist.",
              "Überlege, wo Tilda nachsehen kann, ob sie mit Petra bereits befreundet ist."
            ),
            nachDemGutenWeg: drei(
              "Tilda sagt Petra Bescheid. Petra kann das zweite Profil im sozialen Netzwerk melden.",
              "Tilda sagt Petra Bescheid, damit Petra das zweite Profil im sozialen Netzwerk melden kann.",
              "Tilda informiert Petra, damit diese das zweite Profil im sozialen Netzwerk melden kann."
            ),
            mehrereWege: true,
            uebung: {
              handlungen: {
                anrufen: {
                  wertung: "gleichwertig",
                  text: drei(
                    "Tilda ruft Petra an. Sie nimmt die gespeicherte Nummer. Petra sagt: Die Anfrage ist nicht von mir. Jetzt weiß Tilda Bescheid. Sie nimmt nicht an. Tilda sagt Petra Bescheid. Petra kann das zweite Profil im sozialen Netzwerk melden.",
                    "Tilda ruft Petra unter der gespeicherten Nummer an. Petra sagt, dass die Anfrage nicht von ihr kommt. Jetzt weiß Tilda Bescheid und nimmt nicht an. Tilda sagt Petra Bescheid, damit Petra das zweite Profil im sozialen Netzwerk melden kann.",
                    "Tilda ruft Petra unter der gespeicherten Nummer an und erfährt, dass die Anfrage nicht von ihr stammt. Sie nimmt die Anfrage nicht an. Tilda informiert Petra, damit diese das zweite Profil im sozialen Netzwerk melden kann."
                  ),
                  erfolg: {
                    tun: drei(
                      "Du hast Tilda geraten: Ruf Petra an. Petra hat gesagt: Das bin ich nicht.",
                      "Du hast Tilda geraten, Petra anzurufen. Petra hat gesagt, dass die Anfrage nicht von ihr ist.",
                      "Du hast Tilda geraten, Petra anzurufen. Petra hat bestätigt, dass die Anfrage nicht von ihr stammt."
                    ),
                    reaktionGeschichte: "„Danke. Jetzt weiß Petra auch Bescheid.“"
                  }
                },
                liste: {
                  wertung: "gleichwertig",
                  text: drei(
                    "Tilda sieht in ihre Freundes-Liste. Dort steht Petra schon. Die Anfrage kommt also von einem zweiten Profil. Jemand benutzt den Namen und das Foto von Petra. Tilda nimmt nicht an. Tilda sagt Petra Bescheid. Petra kann das zweite Profil im sozialen Netzwerk melden.",
                    "Tilda sieht in ihre Freundesliste, und dort steht Petra schon. Die Anfrage kommt also von einem zweiten Profil, das Petras Namen und Foto benutzt. Tilda nimmt nicht an. Tilda sagt Petra Bescheid, damit Petra das zweite Profil im sozialen Netzwerk melden kann.",
                    "Tilda sieht in ihrer Freundesliste nach: Petra steht dort bereits. Die Anfrage stammt demnach von einem zweiten Profil, das Petras Namen und Foto verwendet. Tilda nimmt sie nicht an. Tilda informiert Petra, damit diese das zweite Profil im sozialen Netzwerk melden kann."
                  ),
                  erfolg: {
                    tun: drei(
                      "Du hast Tilda geraten: Sieh in deine Freundes-Liste. Dort stand Petra schon. Tilda hat nicht angenommen.",
                      "Du hast Tilda geraten, in ihre Freundesliste zu sehen. Dort stand Petra schon, und Tilda hat nicht angenommen.",
                      "Du hast Tilda geraten, in ihrer Freundesliste nachzusehen. Petra stand dort bereits, und Tilda hat die Anfrage nicht angenommen."
                    ),
                    reaktionGeschichte: "„Danke. Das Foto sah so echt aus. Ich wollte schon annehmen.“"
                  }
                },
                annehmen: {
                  wertung: "eigene",
                  text: drei(
                    "Tilda nimmt an. Gleich schreibt das neue Profil. Es will 50 Euro leihen. Tilda wundert sich: So schreibt Petra sonst nicht. Tilda zahlt nichts. Sie entfernt das Profil wieder.",
                    "Tilda nimmt an, und gleich schreibt das neue Profil, dass es 50 Euro leihen will. Tilda wundert sich, weil Petra sonst nicht so schreibt. Sie zahlt nichts und entfernt das Profil wieder.",
                    "Tilda nimmt an. Kurz darauf bittet das neue Profil um 50 Euro. Tilda wundert sich, weil das nicht zu Petra passt. Sie zahlt nichts und entfernt das Profil wieder."
                  )
                }
              },
              ende: "liste"
            }
          }
        }
      },
      regel: "echt",
      vorbildWer: "alex",
      vorbildText: drei(
        "Alex bekommt eine Anfrage von Mara Lenz. Alex kennt sie nicht. Er tippt auf das Profil. Dort steht fast nichts. Alex nimmt die Anfrage nicht an.",
        "Alex bekommt eine Anfrage von Mara Lenz, die er nicht kennt. Er sieht sich zuerst das Profil an. Dort steht fast nichts, deshalb nimmt er die Anfrage nicht an.",
        "Alex erhält eine Anfrage von Mara Lenz, die er nicht kennt. Er sieht sich zuerst das Profil an. Es enthält kaum Angaben, deshalb nimmt er die Anfrage nicht an."
      ),
      anwenden: "facebook/neu/auslosung-anfrage",
      handySituation: [{ typ: "profil", name: "Jonas Weber", details: "2 gemeinsame Freunde", bio: "Freundschaftsanfrage" }],
      handyVorbild: [{ typ: "profil", name: "Mara Lenz", details: "Profil wird geprüft", bio: "Alex schaut erst ins Profil" }],
      handyUebung: [{
        typ: "profil",
        name: "Jonas Weber",
        details: "2 gemeinsame Freunde",
        bio: "Möchte dein Freund werden",
        knoepfe: [
          { id: "profilPruefen", text: "Profil ansehen" },
          { id: "ablehnen", text: "Ablehnen" }
        ]
      }],
      interaktivUebung: {
        aufgabe: drei("Was rätst du Tilda?", "Was rätst du Tilda?", "Welchen Rat gibst du Tilda?"),
        hinweis: drei("Überlege: Kann Tilda erst mehr über Jonas erfahren?", "Überlege: Kann Tilda zuerst nachsehen, wer hinter dem Profil steckt?", "Überlege, wie Tilda mehr Informationen erhält, ohne sofort persönliche Inhalte freizugeben."),
        mehrereWege: true,
        uebung: {
          handlungen: {
            profilPruefen: {
              wertung: "gleichwertig",
              text: drei(
                "Die 2 gemeinsamen Freunde sagen wenig über Jonas. Deshalb sieht Tilda ins Profil. Du siehst 1 Foto. Du siehst keine Beiträge. Im Profil steht nur wenig. Tilda sagt: Das ist mir zu wenig. Sie nimmt nicht an.",
                "Zwei gemeinsame Freunde sagen wenig über Jonas, deshalb sieht Tilda sich das Profil an. Du siehst dort nur 1 Foto und keine Beiträge, im Profil steht also nur wenig. Das ist Tilda zu wenig, und sie nimmt nicht an.",
                "Zwei gemeinsame Freunde sagen wenig aus, deshalb prüft Tilda das Profil. Du siehst dort nur ein Foto und keine Beiträge; das Profil enthält nur wenige Angaben. Das genügt Tilda nicht, und sie nimmt die Anfrage nicht an."
              ),
              erfolg: {
                tun: drei(
                  "Du hast Tilda geraten: Sieh erst ins Profil. Tilda hat nachgesehen. Dann hat sie selbst entschieden.",
                  "Du hast Tilda geraten, erst ins Profil zu sehen. Sie hat nachgesehen und dann selbst entschieden.",
                  "Du hast Tilda geraten, zuerst das Profil anzusehen. Sie hat es geprüft und danach selbst entschieden."
                ),
                reaktionGeschichte: "„Danke. Jetzt weiß ich mehr über Jonas.“",
                reaktionSonst: "„So mache ich es auch. Erst sehe ich nach.“"
              }
            },
            ablehnen: {
              wertung: "gleichwertig",
              text: drei(
                "Die 2 gemeinsamen Freunde sagen wenig über Jonas. Tilda lehnt ab. Jonas wird nicht ihr Freund. Manche Fotos sind nur für die Freunde von Tilda. Diese Fotos sieht Jonas nicht. Öffentliche Fotos kann Jonas sehen. Öffentlich heißt: Alle können sie sehen. Kennt Tilda Jonas vielleicht doch? Dann sucht sie ihn später selbst.",
                "Zwei gemeinsame Freunde sagen wenig über Jonas, denn vielleicht kennen auch sie ihn nicht. Tilda lehnt ab, und Jonas wird nicht ihr Freund. Fotos, die Tilda nur für ihre Freunde freigibt, sieht er deshalb nicht. Öffentliche Fotos kann dagegen jeder sehen, also auch Jonas. Falls Tilda ihn doch kennt, kann sie ihn später selbst suchen.",
                "Zwei gemeinsame Freunde sagen wenig aus: Vielleicht kennen auch sie Jonas nicht persönlich. Tilda lehnt ab, und Jonas wird nicht in ihre Freundesliste aufgenommen. Fotos, die sie nur für Freunde freigegeben hat, sieht er deshalb nicht. Öffentliche Fotos kann dagegen jede Person sehen, auch Jonas. Sollte Tilda ihn doch kennen, kann sie ihn später selbst suchen."
              ),
              erfolg: {
                tun: drei(
                  "Du hast Tilda geraten: Lehn ab. Jonas wird nicht ihr Freund.",
                  "Du hast Tilda geraten abzulehnen. Jonas wird nicht ihr Freund.",
                  "Du hast Tilda geraten, die Anfrage abzulehnen. Jonas wird nicht ihr Freund."
                ),
                reaktionGeschichte: "„Danke. Die Anfrage ist weg. Das ist mir recht.“",
                reaktionSonst: "„So mache ich es auch. Ich muss niemanden annehmen.“"
              }
            }
          },
          ende: "profilPruefen"
        }
      }
    },
    fb3: {
      id: "fb3", name: "Eine ungewöhnliche Nachricht", thema: "facebook", lektion: "Komische Nachrichten",
      transfer: drei("Such heute im sozialen Netzwerk: Wo kannst du eine Nachricht melden? Du musst nichts melden. Du weißt dann, wo es geht.", "Sieh heute im sozialen Netzwerk nach, wo du eine Nachricht melden kannst. Du musst nichts melden. Dann weißt du, wo es geht.", "Sieh dir heute im sozialen Netzwerk an, wo du eine Nachricht melden kannst. Du musst nichts melden, aber du weißt dann, wo es geht."),
      handySituation: [{ typ: "chat", von: "Jemand", text: "Ich brauche schnell Geld. Tipp hier." }],
      handyVorbild: [{ typ: "chat", von: "Soziales Netzwerk", text: "Alex meldet die Nachricht im sozialen Netzwerk." }],
      handyUebung: [{ typ: "chat", von: "Markus", text: "Bist du das in dem Video? Schau mal.", knoepfe: [{ id: "nachfragen", text: "Markus persönlich fragen" }, { id: "linkNichtOeffnen", text: "Link nicht öffnen" }, { id: "linkKlicken", text: "Video-Link öffnen" }] }],
      interaktivUebung: {
        aufgabe: drei("Wie reagierst du auf Markus?", "Was machst du jetzt?", "Wie verhältst du dich gegenüber der Nachricht?"),
        uebung: {
          handlungen: {
            nachfragen: {
              wertung: "passend",
              text: drei("Markus hat das Video gar nicht geschickt. Sein Konto war gehackt.", "Erst auf einem anderen Weg nachfragen klärt den Verdacht.", "Das Konto eines Kontakts könnte kompromittiert sein.")
            },
            linkNichtOeffnen: {
              wertung: "auchMoeglich",
              text: drei("Du tippst den Link nicht an und rufst die fremde Seite nicht auf.", "Du öffnest den Link nicht und vermeidest so den Aufruf einer möglicherweise schädlichen Seite.", "Wenn du den Link ungeöffnet lässt, landest du nicht über ihn auf einer möglicherweise schädlichen Seite.")
            },
            linkKlicken: {
              wertung: "unpassend",
              text: drei("Vorsicht! Die Seite will vielleicht deine Daten.", "Klicke bei seltsamen Nachrichten nicht auf den Link.", "Solche Phishing-Nachrichten verbreiten sich über gehackte Konten.")
            }
          },
          ende: "nachfragen"
        }
      }
    },

    /* -------------------------------------------------------------
       THEMA 4: INSTAGRAM (2 eigene Einheiten + GE1)
       ------------------------------------------------------------- */
    ig1: {
      id: "ig1", name: "Mein Konto in der Foto-App privat stellen", thema: "instagram", lektion: "Deine Fotos auf Instagram",
      handySituation: [{ typ: "schalter", app: "Foto-App", titel: "Konto öffentlich", an: true, beschreibung: "Jeder kann deine Fotos sehen" }],
      handyVorbild: [{ typ: "schalter", app: "Foto-App", titel: "Konto privat", an: true, hinweis: "Tilda stellt auf privat" }],
      handyUebung: [{ typ: "schalter", app: "Foto-App", titel: "Konto auf privat stellen", an: false, id: "kontoPrivat", knoepfe: [{ id: "kontoPrivat", text: "Konto auf privat stellen" }] }],
      interaktivUebung: {
        aufgabe: drei("Schalte dein Konto auf privat.", "Stelle dein Konto in der Foto-App auf privat.", "Aktiviere die Option für ein privates Profil."),
        uebung: {
          handlungen: {
            kontoPrivat: {
              wertung: "passend",
              text: drei(
                "Jetzt sehen fremde Personen deine Fotos nicht mehr direkt. Nur bestätigte Kontakte sehen sie. Bedenke aber: Auch diese Kontakte können Fotos speichern oder weitergeben.",
                "Bei einem privaten Konto musst du neue Follower erst bestätigen. Fremde sehen deine Fotos dann nicht mehr öffentlich. Bedenke aber: Auch bestätigte Kontakte können Bilder per Bildschirmfoto speichern oder weiterleiten.",
                "Ein privates Profil schützt deine Beiträge vor öffentlichen Blicken Unbekannter. Denk daran: Bestätigte Kontakte können Aufnahmen weiterhin sehen, per Screenshot speichern oder weitergeben."
              )
            }
          },
          ende: "kontoPrivat"
        }
      }
    },
    ig2: {
      id: "ig2", name: "Fotos von anderen Personen", thema: "instagram", lektion: "Fotos von anderen Personen",
      transfer: drei("Hast du ein Foto mit einer anderen Person? Überlege heute: Darf ich das Foto posten? Du kannst die Person fragen.", "Hast du ein Foto, auf dem eine andere Person zu sehen ist? Überlege heute, ob du es posten darfst. Du kannst die Person fragen.", "Prüfe heute ein Foto, auf dem eine andere Person zu sehen ist: Darfst du es posten? Du kannst die Person fragen."),
      anwenden: "instagram/neu/gruppenfoto-nein",
      handySituation: [{ typ: "chat", von: "Alex", text: "Schau mal, das Gruppenfoto von gestern!" }],
      handyVorbild: [{ typ: "chat", von: "Tilda an Alex", text: "Darf ich das Foto posten?" }],
      handyUebung: [{
        typ: "chat", navigierbar: "fotoerlaubnis", startAnsicht: "entwurf", icon: "photo",
        von: "Dana", text: "Bitte poste das Foto von mir nicht im Internet.",
        knoepfe: [{ id: "respektieren", text: "Entwurf verwerfen" }, { id: "trotzdem", text: "Trotzdem veröffentlichen" }],
        appAnsichten: {
          entwurf: { titel: "Foto-Beitrag vorbereiten", zeilen: ["Gruppenfoto von gestern", "Eine neue Nachricht von Dana"], wege: { "chatnav-nachricht": "nachricht" } },
          nachricht: { titel: "Nachricht von Dana", icon: "message", zugang: "Nachricht öffnen", zeilen: ["Bitte poste das Foto von mir nicht im Internet."], wege: { "chatnav-pruefen": "entscheidung" } },
          entscheidung: { titel: "Foto-Beitrag", zugang: "Zurück zum Foto-Beitrag", zeilen: ["Das Foto ist noch nicht veröffentlicht."], handlungen: { respektieren: "verworfen", trotzdem: "sichtbar" } },
          verworfen: { titel: "Entwurf verworfen", icon: "check", zeilen: ["Das Gruppenfoto bleibt privat."], folge: true },
          sichtbar: { titel: "Foto in der Übung veröffentlicht", icon: "warning", zeilen: ["Dana ist auf dem Foto zu sehen. Sie hatte Nein gesagt."], folge: true }
        }
      }],
      interaktivUebung: {
        aufgabe: drei("Was machst du mit dem Foto?", "Wie entscheidest du dich?", "Wie reagierst du auf Danas Wunsch?"),
        uebung: {
          handlungen: {
            respektieren: {
              wertung: "passend",
              text: drei("Wenn jemand Nein sagt, postest du das Foto nicht.", "Jeder Mensch bestimmt selbst über die eigenen Fotos.", "Das Recht am eigenen Bild muss respektiert werden.")
            },
            trotzdem: {
              wertung: "unpassend",
              text: drei("Das ist nicht in Ordnung. Frage immer vorher und akzeptiere ein Nein.", "Ohne Erlaubnis darfst du Fotos anderer nicht veröffentlichen.", "Ein Verstoß gegen das Recht am eigenen Bild kann rechtliche Folgen haben.")
            }
          },
          ende: "respektieren"
        }
      }
    },

    /* -------------------------------------------------------------
       THEMA 5: YOUTUBE (3 Einheiten: YT1, YT2, YT3)
       ------------------------------------------------------------- */
    yt1: {
      id: "yt1", name: "Videos prüfen", thema: "youtube", lektion: "Videos prüfen",
      transfer: drei("Siehst du heute ein Video mit einer überraschenden Nachricht? Sieh auf einer anderen Seite nach: Stimmt das? Dann entscheidest du selbst.", "Wenn dir heute ein Video etwas Überraschendes erzählt, sieh auf einer zweiten Seite nach, ob das stimmt. Du entscheidest selbst, was du glaubst.", "Wenn dir heute ein Video eine überraschende Behauptung präsentiert, prüfe auf einer zweiten, verlässlichen Seite, ob sie stimmt. Was du glaubst, entscheidest du."),
      handySituation: [{ typ: "video", titel: "Ab Montag kein Bus mehr in der Stadt!", kanal: "Sensations-News", dauer: "1:20" }],
      handyVorbild: [{ typ: "webseite", titel: "Verkehrsbetriebe Fahrplan", felder: ["Aktuelle Meldungen: Busse fahren normal"] }],
      handyUebung: [{
        typ: "video", navigierbar: "videoquelle", startAnsicht: "suche", titel: "Schock-Nachricht im Video",
        knoepfe: [{ id: "quelleSuchen", text: "Fahrplan ansehen" }, { id: "allesGlauben", text: "Meldung übernehmen" }],
        appAnsichten: {
          suche: { titel: "Video-Suche", zugang: "Zurück zur Suche", zeilen: ["Suchwort: Bus-Verkehr", "1 Video zur Meldung"], wege: { "chatnav-video": "video" } },
          video: { titel: "Video ausgewählt", zugang: "Video zur Bus-Meldung öffnen", zeilen: ["Ab Montag kein Bus mehr in der Stadt?", "Kanal: Sensations-News"], wege: { "chatnav-abspielen": "wiedergabe", "chatnav-suche": "suche" } },
          wiedergabe: { titel: "Video läuft", zugang: "Abspielen", zeilen: ["Der Kanal behauptet: Ab Montag fahren keine Busse.", "Im Video steht keine Quelle."], wege: { "chatnav-pause": "pause" } },
          pause: { titel: "Video pausiert", zugang: "Video anhalten", zeilen: ["Jetzt kannst du die Meldung in einer zweiten App prüfen."], wege: { "chatnav-browser": "browser", "chatnav-abspielen": "wiedergabe" }, handlungen: { allesGlauben: "ungeprueft" } },
          browser: { titel: "Browser", icon: "globe", url: "verkehrsbetriebe.beispiel/meldungen", zugang: "Browser öffnen", zeilen: ["Seite der Verkehrsbetriebe", "Aktuelle Meldungen und Fahrplan"], wege: { "chatnav-pause": "pause" }, rueckwege: { "chatnav-pause": "Zurück zum Video" }, handlungen: { quelleSuchen: "fahrplan" } },
          fahrplan: { titel: "Fahrplan und Meldungen", icon: "globe", url: "verkehrsbetriebe.beispiel/meldungen", zeilen: ["Ab Montag: Busse fahren nach dem normalen Fahrplan."], folge: true },
          ungeprueft: { titel: "Meldung übernommen", icon: "warning", zeilen: ["Die Meldung ist noch ungeprüft."], folge: true }
        }
      }],
      interaktivUebung: {
        aufgabe: drei("Wie prüfst du das Video?", "Wie gehst du mit der Meldung um?", "Wie verifizierst du die Behauptung im Video?"),
        uebung: {
          handlungen: {
            quelleSuchen: {
              wertung: "passend",
              text: drei("Du prüfst die Meldung bei den Verkehrsbetrieben.", "Bei der zuständigen Stelle nachsehen entlarvt falsche Videos.", "Verlässliche Quellen sind Behörden und offizielle Betreiber.")
            },
            allesGlauben: {
              wertung: "unpassend",
              text: drei("Nicht ungeprüft glauben. Viele Videos wollen nur Klicks erzeugen.", "Vorsicht. Reißerische Behauptungen sollte man immer gegenprüfen.", "Ungeprüfte Videos führen oft zu Fehlinformationen.")
            }
          },
          ende: "quelleSuchen"
        }
      }
    },
    yt2: {
      id: "yt2", name: "Werbung erkennen", thema: "youtube", lektion: "Werbung erkennen",
      anwenden: "youtube/neu/pflanzentipp-werbung",
      handySituation: [{ typ: "video", titel: "Kopfhörer super billig – nur heute!", kanal: "Anzeige · Werbepartner", dauer: "0:30" }],
      handyVorbild: [{ typ: "video", titel: "Werbung erkannt", kanal: "Tilda überspringt die Anzeige", dauer: "0:30" }],
      handyUebung: [{
        typ: "video", navigierbar: "videoanzeige", startAnsicht: "anzeige", titel: "Anzeige im Video",
        knoepfe: [{ id: "ueberspringen", text: "Werbung überspringen" }, { id: "inRuheVergleichen", text: "Später in Ruhe prüfen" }],
        appAnsichten: {
          anzeige: { titel: "Anzeige", zeilen: ["Kopfhörer · 20 Euro Rabatt", "Angebot nur heute"], handlungen: { ueberspringen: "video", inRuheVergleichen: "spaeter" } },
          video: { titel: "Video läuft", icon: "check", zeilen: ["Du siehst dein ausgewähltes Video. Die Anzeige ist geschlossen."], folge: true },
          spaeter: { titel: "Wiedergabe pausiert", icon: "pause", zeilen: ["Du hast nichts gekauft. Du kannst später Preise prüfen."], folge: true }
        }
      }],
      interaktivUebung: {
        aufgabe: drei("Was tust du bei der Werbung?", "Wie entscheidest du?", "Wie reagierst du auf das Werbeangebot?"),
        uebung: {
          handlungen: {
            ueberspringen: {
              wertung: "passend",
              text: drei("Lass dich von Zeitdruck nicht zum Kaufen drängen.", "Werbe-Einblendungen darfst du einfach überspringen.", "Überspringen schützt vor impulsiven Käufen unter Zeitdruck.")
            },
            inRuheVergleichen: {
              wertung: "auchMoeglich",
              text: drei("Wenn du das Produkt wirklich brauchst, vergleiche die Preise.", "Später in Ruhe Preise vergleichen ist vernünftig.", "Ein überlegter Preisvergleich verhindert Fehlkäufe.")
            }
          },
          ende: "ueberspringen"
        }
      }
    },
    yt3: {
      id: "yt3", name: "Pause beim Videoschauen", thema: "youtube", lektion: "Pausen machen",
      transfer: drei("Sieh heute in der Video-App nach: Startet das nächste Video von allein? Du kannst das ausschalten. Du entscheidest selbst.", "Sieh heute in der Video-App nach, ob das nächste Video von allein startet. Du entscheidest selbst, ob du die automatische Wiedergabe ausschaltest.", "Prüfe heute in der Video-App, ob die automatische Wiedergabe eingeschaltet ist. Ob du sie ausschaltest, entscheidest du selbst."),
      anwenden: "youtube/neu/spaziergang-autoplay",
      handySituation: [{ typ: "video", titel: "Nächstes Video startet in 5 Sekunden...", kanal: "Autoplay aktiv", dauer: "10:00" }],
      handyVorbild: [{ typ: "schalter", app: "Video-App", titel: "Autoplay: Aus", an: false, hinweis: "Alex schaltet Autoplay aus" }],
      handyUebung: [{ typ: "schalter", app: "Video-App", titel: "Autoplay ausschalten", an: true, id: "schalter-autoplay", knoepfe: [{ id: "schalter-autoplay", text: "Autoplay ausschalten" }] }],
      interaktivUebung: {
        aufgabe: drei("Schalte das automatische Weiterspielen aus.", "Schalte die Autoplay-Funktion aus.", "Deaktiviere Autoplay für eine leichtere Pausensteuerung."),
        uebung: {
          handlungen: {
            "schalter-autoplay": {
              wertung: "passend",
              text: drei("Ohne Autoplay kannst du leichter aufhören.", "Wenn Videos nicht von allein starten, machst du leichter Pause.", "Deaktiviertes Autoplay erleichtert selbstbestimmte Pausen.")
            }
          },
          ende: "schalter-autoplay"
        }
      }
    },

    /* -------------------------------------------------------------
       THEMA 6: SNAPCHAT (3 Einheiten: SC1, SC2, SC3)
       ------------------------------------------------------------- */
    sc1: {
      id: "sc1", name: "Ein Foto privat senden", thema: "snapchat", lektion: "Bilder verschwinden nicht wirklich",
      transfer: drei("Willst du heute ein Bild schicken? Überlege vorher: Wer sieht das Bild? Kann jemand das Bild speichern? Du entscheidest selbst.", "Willst du heute ein Bild schicken? Überlege vorher, wer es sehen kann und ob jemand es speichern kann. Du entscheidest selbst.", "Möchtest du heute ein Bild verschicken? Überlege vorher, wer es sehen kann und ob es jemand speichern kann. Die Entscheidung liegt bei dir."),
      anwenden: "snapchat/neu/cafe-foto",
      handySituation: [{ typ: "chat", von: "Kamera", text: "Foto aufgenommen: Im Hintergrund liegt ein amtlicher Brief mit Anschrift." }],
      handyVorbild: [{ typ: "chat", von: "Tilda", text: "Tilda prüft den Hintergrund und schneidet die Adresse heraus." }],
      handyUebung: [{
        typ: "chat", navigierbar: "privatesfoto", startAnsicht: "vorschau", icon: "photo",
        von: "Foto-Vorschau", text: "Adresse im Bildhintergrund sichtbar.",
        knoepfe: [{ id: "bildNeuMachen", text: "Neues Foto aufnehmen" }, { id: "einfachSenden", text: "Dieses Foto senden" }],
        appAnsichten: {
          vorschau: { titel: "Foto-Vorschau", zeilen: ["Ein Brief liegt im Hintergrund."], wege: { "chatnav-pruefen": "details" } },
          details: { titel: "Foto genauer ansehen", zugang: "Hintergrund ansehen", zeilen: ["Auf dem Brief ist deine Adresse zu lesen."], wege: { "chatnav-kamera": "kamera", "chatnav-vorschau": "senden" } },
          kamera: { titel: "Kamera", icon: "photo", zugang: "Kamera öffnen", zeilen: ["Der Brief liegt jetzt außerhalb des Bilds."], handlungen: { bildNeuMachen: "neuesfoto" } },
          senden: { titel: "Foto senden", zugang: "Zum Senden", zeilen: ["Die Adresse ist auf diesem Foto sichtbar."], handlungen: { einfachSenden: "gesendet" } },
          neuesfoto: { titel: "Neues Foto", icon: "check", zeilen: ["Auf dem neuen Foto ist keine Adresse zu sehen."], folge: true },
          gesendet: { titel: "Foto in der Übung gesendet", icon: "warning", zeilen: ["Die Adresse ist zu sehen. Andere könnten das Bild speichern."], folge: true }
        }
      }],
      interaktivUebung: {
        aufgabe: drei("Was machst du mit dem Foto?", "Wie entscheidest du?", "Wie gehst du vor dem Versenden vor?"),
        uebung: {
          handlungen: {
            bildNeuMachen: {
              wertung: "passend",
              text: drei(
                "Du machst ein neues Foto. Auf dem neuen Foto ist deine Adresse nicht zu sehen. Auch Empfänger können kurze Foto-Nachrichten speichern oder abfotografieren.",
                "Auf dem neuen Foto ist deine Wohnadresse nicht zu sehen. Auch ausgewählte Kontakte können kurze Foto-Nachrichten per Screenshot speichern oder weitergeben.",
                "Auf der neuen Aufnahme ist deine Adresse nicht mehr zu sehen. Auch ausgewählte Kontakte können kurze Foto-Nachrichten per Screenshot oder Zweitgerät sichern und weiterleiten."
              )
            },
            einfachSenden: {
              wertung: "unpassend",
              text: drei(
                "Vorsicht. Kurze Foto-Nachrichten können gespeichert werden. Empfänger können deine Adresse speichern und weitergeben.",
                "Auch flüchtige kurze Foto-Nachrichten können per Screenshot gespeichert und samt deiner Adresse weitergegeben werden.",
                "Auch flüchtige Medien wie kurze Foto-Nachrichten können dauerhaft gesichert und samt deiner Anschrift weiterverbreitet werden."
              )
            }
          },
          ende: "bildNeuMachen"
        }
      }
    },
    sc2: {
      id: "sc2", name: "Dein Standort im Bild-Chat", thema: "snapchat", lektion: "Dein Standort",
      anwenden: "snapchat/neu/cafe-standort",
      handySituation: [{ typ: "berechtigung", app: "Karte im Bild-Chat", titel: "Standort für alle Kontakte teilen?", beschreibung: "Dein genauer Wohnort wird auf der öffentlichen Karte sichtbar.", knoepfe: [{ id: "ablehnen", text: "Nicht erlauben" }, { id: "erlauben", text: "Erlauben" }] }],
      handyVorbild: [{ typ: "schalter", app: "Standort", titel: "Standort verborgen", an: true, hinweis: "Alex verbirgt seinen Standort" }],
      handyUebung: [{ typ: "schalter", app: "Standort", titel: "Standort verbergen", an: false, id: "geistermodus", knoepfe: [{ id: "geistermodus", text: "Standort verbergen" }] }],
      interaktivUebung: {
        aufgabe: drei("Verbirg deinen Standort auf der Karte.", "Stell die Karte so ein, dass andere deinen Standort nicht sehen.", "Blende die Standortanzeige für andere Personen aus."),
        uebung: {
          handlungen: {
            geistermodus: {
              wertung: "passend",
              text: drei("Die Karte zeigt anderen deinen Standort nicht mehr. Für die App selbst schaltest du den Standort in den Handy-Einstellungen aus. Du hast deinen Live-Standort in einem Chat geteilt? Beende ihn dort extra.", "Die Standort-Einstellung verbirgt dich für andere auf der Karte für den Standort. Ob die App selbst deinen Standort nutzen darf, legst du in den Handy-Einstellungen fest – und gesonderte Live-Standortfreigaben im Chat steuerst du extra.", "Die Standort-Einstellung verbirgt deinen Standort vor anderen auf der Karte für den Standort. Davon getrennt steuerst du den allgemeinen Standortzugriff der App in den Geräteeinstellungen sowie gesondert gestartete Live-Standortfreigaben im Chat.")
            }
          },
          ende: "geistermodus"
        }
      }
    },
    sc3: {
      id: "sc3", name: "Jemand drängt mich zu einem privaten Foto", thema: "snapchat", lektion: "Niemand darf dich zwingen",
      transfer: drei("Sieh heute im Bild-Chat nach: Wo kannst du eine Person blockieren? Du musst niemanden blockieren. Du weißt dann, wo es geht.", "Sieh heute im Bild-Chat nach, wo du eine Person blockieren kannst. Du musst niemanden blockieren. Dann weißt du, wo es geht.", "Sieh dir heute im Bild-Chat an, wo du eine Person blockieren kannst. Du musst niemanden blockieren, aber du weißt dann, wo es geht."),
      handySituation: [{ typ: "chat", von: "Bekannter", text: "Schick mir ein privates Foto, sonst bin ich sauer!" }],
      handyVorbild: [{ typ: "chat", von: "Tilda", text: "Nein, das mache ich nicht. Hör bitte auf damit." }],
      handyUebung: [{ typ: "chat", von: "Bekannter", text: "Schick mir jetzt das Foto!", knoepfe: [{ id: "neinSagen", text: "Nein sagen" }, { id: "blockieren", text: "Blockieren" }] }],
      interaktivUebung: {
        aufgabe: drei("Wie reagierst du auf den Druck?", "Was tust du jetzt?", "Wie setzt du deine persönliche Grenze?"),
        uebung: {
          handlungen: {
            neinSagen: {
              wertung: "passend",
              text: drei("Du darfst immer Nein sagen. Der Druck ist nicht deine Schuld. Du kannst dir Hilfe holen.", "Niemand darf dich zu Fotos oder Nachrichten drängen. Der Druck ist nicht deine Schuld, und du kannst dir Hilfe holen.", "Deine persönlichen Grenzen sind unantastbar. Für diesen Druck trägst du keine Schuld, und du kannst dir Unterstützung holen.")
            },
            blockieren: {
              wertung: "auchMoeglich",
              text: drei("Wenn jemand weiter drängt, blockiere die Person. Der Druck ist nicht deine Schuld. Du kannst dir Hilfe holen.", "Bei anhaltendem Druck hilft Blockieren. Der Druck ist nicht deine Schuld, und du kannst dir Hilfe holen.", "Bei hartnäckigem Druck darfst du die Person blockieren. Dich trifft dafür keine Schuld, und du kannst dir Unterstützung holen.")
            }
          },
          ende: "neinSagen"
        }
      }
    },

    /* -------------------------------------------------------------
       THEMA 7: TIKTOK (3 Einheiten: TT1, TT2, TT3)
       ------------------------------------------------------------- */
    tt1: {
      id: "tt1", name: "Welche Videos sehe ich?", thema: "tiktok", lektion: "Was du bei TikTok siehst",
      transfer: drei("Willst du Videos ansehen? Schau: Welche Themen kommen oft? Such nach einem anderen Thema. Du entscheidest selbst.", "Achte beim Ansehen darauf, welche Themen wiederkommen. Wenn du möchtest, such gezielt nach einem anderen Thema.", "Achte bei der nächsten freiwilligen Nutzung darauf, welche Themen wiederholt auftauchen. Suche bei Interesse gezielt nach einem selten vorgeschlagenen Thema."),
      vorbildWer: "tilda",
      situationText: drei(["Die Video-App zeigt dir viele Videos.", "Die App kann zum Beispiel merken: Das schaust du oft an.", "Sie zeigt dir dann oft ähnliche Videos.", "Dann siehst du oft das Gleiche.", "Du kannst auch nach anderem suchen."], ["Die Video-App zeigt dir sehr viele Videos. Dabei merkt sich die App, was dir gefällt.", "Deshalb zeigt sie dir immer mehr Videos von derselben Art. So siehst du oft das Gleiche.", "Du kannst selbst nach anderen Themen suchen."], ["Viele Video-Apps können aus angesehenen Videos ableiten, welche Themen dich interessieren. Dann schlagen sie oft ähnliche Videos vor. So entsteht schnell ein einseitiges Bild.", "Du kannst bewusst nach anderen Themen und Meinungen suchen."]),
      vorbildText: drei(["Tilda sieht in der Video-App immer Tanz-Videos.", "Sie merkt: Das ist immer das Gleiche.", "Tilda sucht ein Video zu Natur und Kochen.", "Jetzt sieht sie auch etwas Neues."], ["Tilda sieht in der Video-App immer wieder Tanz-Videos und merkt: Es ist immer das Gleiche.", "Sie sucht gezielt nach Natur und Kochen und sieht jetzt auch etwas Neues."], ["Tilda fallen in ihrem Feed ständig Tanz-Videos auf. Sie sucht gezielt nach Natur und Kochen und bekommt so auch andere Inhalte zu sehen."]),
      merksatz: drei("Die App kann dir ähnliche Videos vorschlagen. Du kannst auch selbst suchen.", "Die App schlägt dir oft ähnliche Videos vor. Du kannst bewusst nach anderen Themen suchen.", "Empfehlungen können sich wiederholen. Über die Suche findest du auch andere Themen."),
      regel: null,
      handySituation: [{ typ: "video", titel: "Schon wieder Tanz-Videos im Feed", kanal: "Vorgeschlagene Videos", dauer: "0:20" }],
      handyVorbild: [{ typ: "webseite", titel: "Suche in der Video-App", felder: ["Suchfeld: Natur und Kochen", "Gezielt Neues entdecken"] }],
      handyUebung: [
        { typ: "chat", piktogramm: "video", von: "Reihe 1", text: "Hunde, Kochen und Garten" },
        { typ: "chat", piktogramm: "video", von: "Reihe 2", text: "Kochen, Backen und Kochen", knoepfe: [
          { id: "reihe1", text: "Reihe 1 wählen" }, { id: "reihe2", text: "Reihe 2 wählen" }
        ] }
      ],
      interaktivUebung: {
        aufgabe: drei(
          ["Das ist ein Beispiel.", "Tilda sieht gern Koch-Videos.", "Eine Reihe ist zufällig gemischt.", "Die andere Reihe passt zu Tilda.", "Welche Reihe passt zu Tilda?"],
          ["Tilda sieht gern Kochvideos. Im Beispiel ist eine Reihe zufällig gemischt. Die andere passt zu ihrem Interesse. Welche Reihe passt zu Tilda?"],
          ["Tilda mag Kochvideos. In dieser Simulation ist eine Reihe zufällig gemischt. Die andere wurde passend zu Tildas Interesse zusammengestellt.", "Welche Reihe wurde nach ihrem Interesse ausgewählt?"]
        ),
        hinweis: drei("Vergleiche die Themen. Wo siehst du oft Kochen oder Backen?", "In welcher Reihe geht es öfter um Kochen oder Backen?", "Vergleiche die Themen beider Reihen mit Tildas Interesse am Kochen."),
        uebung: {
          handlungen: {
            reihe1: {
              wertung: "unpassend",
              text: drei("In Reihe 1 sind die Themen zufällig gemischt. Ein Koch-Video ist auch dabei. Schau auch auf die anderen Videos.", "Reihe 1 ist zufällig gemischt. Ein Kochvideo kann trotzdem vorkommen. Vergleiche auch die übrigen Themen.", "In der zufällig gemischten ersten Reihe kann ebenfalls ein Kochvideo vorkommen. Vergleiche im Beispiel die Häufung verwandter Themen.")
            },
            reihe2: {
              wertung: "neutral",
              text: drei("In Reihe 2 geht es oft um Kochen oder Backen. Das passt zu Tilda. Bei echten Apps wirken mehrere Dinge zusammen. Du kannst nach einem anderen Thema suchen.", "Reihe 2 enthält mehr Videos zu Kochen und Backen. Das passt zu Tildas Interesse. In echten Apps beeinflussen mehrere Dinge die Auswahl. Du kannst selbst nach einem anderen Thema suchen.", "Die zweite Reihe bündelt Koch- und Backvideos passend zu Tildas Interesse. Bei realen Empfehlungen können mehrere Einflüsse zusammenwirken. Du kannst die Vorschläge durch eine eigene Suche ergänzen."),
              folgeknoepfe: [{ id: "neuesSuchen", text: "Neues Thema suchen" }, { id: "weiterscrollen", text: "Weiterscrollen" }]
            },
            neuesSuchen: {
              wertung: "neutral",
              text: drei("Welches Thema willst du suchen?", "Nach welchem anderen Thema möchtest du suchen?", "Wähle ein anderes Thema für deine Suche."),
              folgeknoepfe: [{ id: "gartenSuchen", text: "Garten suchen" }, { id: "hundeSuchen", text: "Hunde suchen" }]
            },
            gartenSuchen: {
              wertung: "passend",
              text: drei("Du suchst nach Garten. Jetzt siehst du Videos zum Garten. Du entscheidest, was du ansiehst.", "Du suchst nach Garten und erhältst dazu Suchergebnisse. Du entscheidest, welche du ansiehst.", "Die Suche nach Garten zeigt passende Ergebnisse. Du entscheidest selbst, welche Videos du ansehen willst.")
            },
            hundeSuchen: {
              wertung: "gleichwertig",
              text: drei("Du suchst nach Hunden. Jetzt siehst du Videos mit Hunden. Du entscheidest, was du ansiehst.", "Du suchst nach Hunden und bekommst dazu Suchergebnisse. Du wählst aus, welche Videos du sehen willst.", "Die Suche nach Hunden zeigt passende Ergebnisse. Du entscheidest, ob und welche Videos du ansiehst.")
            },
            weiterscrollen: {
              wertung: "neutral",
              text: drei("Du kannst weiter schauen. Vielleicht kommen noch ähnliche Videos. Du kannst auch selbst suchen.", "Beim Weiterscrollen können ähnliche Videos kommen. Eine Suche nach einem anderen Thema bleibt möglich.", "Beim Weiterscrollen können weitere ähnliche Vorschläge erscheinen. Wenn du ein bestimmtes Thema sehen willst, kannst du weiterhin danach suchen."),
              folgeknoepfe: [{ id: "neuesSuchen", text: "Neues Thema suchen" }]
            }
          },
          ende: "gartenSuchen"
        }
      }
    },
    tt2: {
      id: "tt2", name: "Trends: Mitmachen oder nicht?", thema: "tiktok", lektion: "Was du bei TikTok siehst",
      transfer: drei("Siehst du heute in der Video-App einen Trend? Überlege: Willst du das machen? Ist das sicher? Du entscheidest selbst.", "Wenn du heute in der Video-App einen Trend siehst, überlege: Willst du das machen, und ist es sicher? Du entscheidest selbst.", "Wenn dir heute in der Video-App ein Trend begegnet, überlege: Möchtest du mitmachen, und ist es ungefährlich? Die Entscheidung liegt bei dir."),
      situationText: drei(["Viele Menschen machen bei Trends mit.", "Manche Trends sind lustig.", "Manche Trends sind gefährlich.", "Du musst nicht mitmachen. Du entscheidest selbst."], ["In der App für kurze Videos machen viele Menschen bei Trends mit, und manche Trends sind lustig.", "Andere Trends sind aber gefährlich.", "Du entscheidest selbst, ob du mitmachst, und musst es nicht."], ["In der App für kurze Videos verbreiten sich Trends sehr schnell. Viele sind harmlos und lustig, manche aber gefährlich.", "Du entscheidest selbst, ob du mitmachst – und musst es nicht."]),
      merksatz: drei("Ich muss nicht bei jedem Trend mitmachen.", "Ich muss nicht bei jedem Trend mitmachen.", "Ich muss nicht bei jedem Trend mitmachen."),
      regel: "mitmachen",
      handySituation: [{ typ: "video", titel: "Mutprobe: Sprung von der Garagenwand", kanal: "Gefährlicher Trend", dauer: "0:15" }],
      handyVorbild: [{ typ: "chat", von: "Alex", text: "Das ist viel zu gefährlich. Da mache ich auf keinen Fall mit." }],
      handyUebung: [{ typ: "video", titel: "Trend mit Verletzungsgefahr", kanal: "Challenge", knoepfe: [{ id: "nichtMitmachen", text: "Nicht mitmachen" }, { id: "trendMelden", text: "Gefahr melden" }] }],
      interaktivUebung: {
        aufgabe: drei("Machst du bei dem gefährlichen Trend mit?", "Wie entscheidest du dich?", "Wie verhältst du dich gegenüber dem riskanten Trend?"),
        uebung: {
          handlungen: {
            nichtMitmachen: {
              wertung: "passend",
              text: drei("Deine Gesundheit geht immer vor.", "Gefährliche Mutproben sollte man nie nachmachen.", "Eigensicherheit hat stets Vorrang vor Social-Media-Klicks.")
            },
            trendMelden: {
              wertung: "auchMoeglich",
              text: drei("Du meldest die Gefahr und schützt so andere Menschen vor Verletzungen.", "Das Melden gefährlicher Videos schützt andere Menschen vor Schaden.", "Das Melden gefährlicher Inhalte schützt die Community.")
            }
          },
          ende: "nichtMitmachen"
        }
      }
    },
    tt3: {
      id: "tt3", name: "Pause bei kurzen Videos", thema: "tiktok", lektion: "Pause machen",
      transfer: drei("Überlege heute: Wie lange willst du kurze Videos ansehen? Du kannst dir einen Timer stellen. Du entscheidest selbst.", "Überlege heute, wie lange du kurze Videos ansehen möchtest. Du kannst dir einen Timer stellen. Du entscheidest selbst.", "Überlege heute, wie lange du die Video-App nutzen möchtest. Ein Timer kann dich unterstützen. Die Entscheidung liegt bei dir."),
      anwenden: "tiktok/neu/rezept-pause",
      handySituation: [{ typ: "video", titel: "Du schaust schon lange!", kanal: "Uhrzeit: 22:30 Uhr", dauer: "60:00" }],
      handyVorbild: [{ typ: "schalter", app: "Kurze Videos", titel: "Pausen-Erinnerung: 30 Min", an: true, hinweis: "Alex stellt eine Erinnerung" }],
      handyUebung: [{ typ: "schalter", app: "Kurze Videos", titel: "Pausen-Timer einschalten", an: false, id: "pauseTimer", knoepfe: [{ id: "pauseTimer", text: "Pausen-Timer einschalten" }] }],
      interaktivUebung: {
        aufgabe: drei("Stelle eine Pausen-Erinnerung ein.", "Schalte die Erinnerung für Pausen ein.", "Aktiviere die Pausen-Erinnerung."),
        uebung: {
          handlungen: {
            pauseTimer: {
              wertung: "passend",
              text: drei("Die App erinnert dich jetzt rechtzeitig an eine Pause.", "Ein Pausentimer hilft dir dabei, selbst aufzuhören.", "Die Erinnerung unterstützt dich dabei, selbst aufzuhören, wenn du das möchtest.")
            }
          },
          ende: "pauseTimer"
        }
      }
    },

    /* -------------------------------------------------------------
       THEMA 8: HILFE BEI PROBLEMEN (3 Einheiten: H1, H2, H3)
       ------------------------------------------------------------- */
    h1: {
      id: "h1", name: "Eine Nachricht lässt sich nicht senden", thema: "hilfe", lektion: "Was ist los?",
      transfer: drei("Klappt heute am Handy etwas nicht? Halte kurz an. Frag dich: Ist es ein Technik-Problem? Oder macht es dir Angst oder Druck? Du entscheidest selbst.", "Wenn heute am Handy etwas nicht klappt, halte kurz an und frage dich: Ist es ein Technik-Problem, oder macht es dir Angst oder Druck? Du entscheidest selbst.", "Wenn dich heute am Handy etwas stört, halte kurz inne und frage dich: Ist es ein technisches Problem, oder macht es dir Angst oder Druck? Du entscheidest selbst."),
      handySituation: [{ typ: "chat", von: "Smartphone", text: "Fehler: Nachricht konnte nicht gesendet werden." }],
      vorbildWer: "alex",
      vorbildText: drei(
        ["Tilda zeigt Alex die Meldung.", "Alex öffnet die Einstellungen.", "Bei WLAN steht: Nicht verbunden. Das prüft Alex zuerst."],
        ["Tilda zeigt Alex die Fehlermeldung. Alex öffnet die Einstellungen und prüft das WLAN. Das Handy ist gerade nicht verbunden."],
        ["Tilda zeigt Alex die fehlgeschlagene Nachricht. Er öffnet die Einstellungen und überprüft zuerst die Verbindung. Das WLAN ist nicht verbunden."]
      ),
      handyVorbild: [{ typ: "webseite", titel: "Einstellungen", felder: ["WLAN: Nicht verbunden"] }],
      handyUebung: [{
        typ: "chat", navigierbar: "wlancheck", startAnsicht: "chat", icon: "message",
        von: "System", text: "Nachricht nicht gesendet.",
        knoepfe: [{ id: "technikPruefen", text: "WLAN-Verbindung ansehen" }, { id: "panik", text: "Fehleranzeige schließen" }],
        appAnsichten: {
          chat: { titel: "Nachricht nicht gesendet", zugang: "Zurück zum Chat", appName: "Chats", icon: "message", zeilen: ["Die Nachricht ist noch im Chat."], wege: { "chatnav-start": "start" }, handlungen: { panik: "ungesendet" } },
          start: { titel: "Übungs-Handy", zugang: "Zum Startbildschirm", startbildschirm: true, zeilen: ["Hier erreichst du die Einstellungen."], wege: { "chatnav-einstellungen": "settings", "chatnav-chat": "chat" } },
          settings: { titel: "Einstellungen", icon: "einstellungen", zugang: "Einstellungen öffnen", appName: "Einstellungen", zeilen: ["Netzwerk und WLAN"], wege: { "chatnav-start": "start" }, handlungen: { technikPruefen: "wlan" } },
          wlan: { titel: "WLAN", icon: "einstellungen", zeilen: ["Nicht verbunden."], folge: true },
          ungesendet: { titel: "Meldung geschlossen", icon: "warning", zeilen: ["Die Nachricht ist noch nicht gesendet. Die Ursache ist ungeklärt."], folge: true }
        }
      }],
      interaktivUebung: {
        aufgabe: drei("Was tust du bei der Fehlermeldung?", "Wie reagierst du auf die Meldung?", "Wie ordnest du das Problem ein?"),
        uebung: {
          handlungen: {
            technikPruefen: {
              wertung: "passend",
              text: drei("Das WLAN ist nicht verbunden. Darum kann die Nachricht gerade hängen.", "Das WLAN ist nicht verbunden. Erst prüfen, ob es nur an der Verbindung liegt.", "Das WLAN ist nicht verbunden. Eine sachliche Ursachenprüfung trennt Störungen von Gefahren.")
            },
            panik: {
              wertung: "unpassend",
              text: drei("Die Meldung ist geschlossen. Schau in den Einstellungen nach, ob das Handy mit dem Internet verbunden ist.", "Die Ursache bleibt offen. Prüfe in den Einstellungen, ob eine Verbindung besteht.", "Das Schließen der Meldung prüft die Verbindung nicht. Du kannst in den Einstellungen nachsehen.")
            }
          },
          ende: "technikPruefen"
        }
      }
    },
    h2: {
      id: "h2", name: "Mein Handy gibt keinen Ton von sich", thema: "hilfe", lektion: "Was kann ich selbst tun?",
      transfer: drei("Klappt heute am Handy etwas nicht? Probiere zuerst selbst etwas aus. Sieh zum Beispiel in den Einstellungen nach. Du kannst auch eine Person fragen.", "Wenn heute am Handy etwas nicht klappt, probiere zuerst selbst etwas aus, zum Beispiel einen Blick in die Einstellungen. Du kannst auch eine Person fragen.", "Wenn heute am Handy etwas nicht klappt, probiere zuerst selbst etwas aus, zum Beispiel in den Einstellungen nachzusehen. Du kannst auch eine Person fragen."),
      regel: null,
      merksatz: drei("Vieles kann ich selbst lösen.", "Vieles kann ich selbst lösen.", "Vieles kann ich selbst lösen."),
      vorbildWer: "alex",
      vorbildText: drei(
        "Alex kennt das. Sein Handy war auch einmal still. Alex sieht in den Einstellungen nach. Dort steht: Lautlos ist an. Alex schaltet diese Einstellung aus. Jetzt hört er den Ton wieder.",
        "Alex kennt das, denn sein Handy war auch einmal still. Er sieht in den Einstellungen nach und findet den Grund: „Lautlos“ ist an. Er schaltet es aus und hört den Ton wieder.",
        "Alex kennt das Problem: Auch sein Handy blieb einmal still. Er sieht in den Einstellungen nach und stellt fest, dass „Lautlos“ eingeschaltet ist. Er schaltet es aus und hört den Ton wieder."
      ),
      handySituation: [{ typ: "chat", von: "Ines", text: "Hast du meine Nachrichten nicht gehört? Ich habe 3 Mal geschrieben." }],
      handyVorbild: [{ typ: "schalter", app: "Einstellungen · Ton", titel: "Lautlos", an: false, hinweis: "Alex schaltet diese Einstellung aus." }],
      handyUebung: [{
        typ: "chat",
        von: "Ines",
        text: "Hast du meine Nachrichten nicht gehört? Ich habe 3 Mal geschrieben.",
        wenig: ["einstellungen", "fragen"],
        knoepfe: [
          { id: "einstellungen", text: "Einstellungen ansehen" },
          { id: "neustart", text: "Handy neu starten" },
          { id: "fragen", text: "Eine Person fragen" }
        ]
      }],
      interaktivUebung: {
        aufgabe: drei("Dein Handy ist still. Was machst du?", "Dein Handy bleibt still. Was machst du?", "Dein Handy bleibt stumm. Wie gehst du vor?"),
        hinweis: drei("Überlege: Wo stellst du den Ton ein?", "Überlege, wo du den Ton einstellen kannst.", "Überlege, an welcher Stelle sich der Ton einstellen lässt."),
        uebung: {
          handlungen: {
            einstellungen: {
              wertung: "neutral",
              text: drei("Du siehst nach. Lautlos ist an. Willst du Ton hören? Du entscheidest selbst.", "Du siehst in den Einstellungen nach. Lautlos ist an. Du entscheidest, ob du Ton hören willst.", "Du überprüfst die Einstellungen. Der Lautlos-Modus ist aktiv. Du entscheidest, ob du ihn ausschalten möchtest."),
              folgeknoepfe: [{ id: "tonAnSelbst", text: "Lautlos ausschalten" }, { id: "lautlosLassen", text: "Lautlos lassen" }]
            },
            tonAnSelbst: {
              wertung: "passend",
              text: drei(
                "Du siehst selbst nach. Dort steht: Lautlos ist an. Du schaltest Lautlos aus. Jetzt hörst du deine Nachrichten wieder.",
                "Du siehst selbst nach und findest den Grund: „Lautlos“ ist an. Du schaltest es aus und hörst deine Nachrichten wieder.",
                "Du siehst selbst nach und findest die Ursache: „Lautlos“ ist eingeschaltet. Nach dem Ausschalten hörst du deine Nachrichten wieder."
              ),
              erfolg: {
                tun: drei(
                  "Du hast selbst nachgesehen. Lautlos war an. Jetzt ist der Ton wieder da.",
                  "Du hast selbst nachgesehen und den Grund gefunden: „Lautlos“ war an. Jetzt ist der Ton wieder da.",
                  "Du hast selbst nachgesehen und die Ursache gefunden. Der Ton ist wieder da."
                ),
                reaktionGeschichte: "„Das war ja einfach. Das merke ich mir.“",
                reaktionSonst: "„So habe ich es auch gefunden.“"
              }
            },
            neustart: {
              wertung: "unpassend",
              kopf: "Das hilft hier noch nicht.",
              text: drei(
                "Das Handy startet neu. Es bleibt aber still. Neu starten hilft bei vielen Problemen. Hier hilft es nicht. Denn Lautlos ist noch an.",
                "Das Handy startet neu, bleibt aber still. Ein Neustart hilft bei vielen Problemen, hier jedoch nicht, weil „Lautlos“ noch an ist.",
                "Das Handy startet neu, bleibt jedoch stumm. Ein Neustart behebt viele Störungen, diese aber nicht, weil „Lautlos“ weiterhin eingeschaltet ist."
              )
            },
            fragen: {
              wertung: "neutral",
              text: drei("Eine Person zeigt dir die Stelle. Lautlos ist an. Du entscheidest selbst.", "Eine Person zeigt dir die Einstellung. Lautlos ist an. Du entscheidest, was du einstellst.", "Du lässt dir zeigen, wo der Lautlos-Modus eingeschaltet ist. Die Entscheidung über die Einstellung bleibt bei dir."),
              folgeknoepfe: [{ id: "tonAnHilfe", text: "Lautlos ausschalten" }, { id: "lautlosLassen", text: "Lautlos lassen" }]
            },
            tonAnHilfe: {
              wertung: "auchMoeglich",
              text: drei(
                "Du schaltest Lautlos selbst aus. Jetzt hörst du den Ton wieder.",
                "Du schaltest Lautlos selbst aus, nachdem dir jemand die Stelle gezeigt hat. Jetzt hörst du den Ton wieder.",
                "Mit der erhaltenen Hilfe findest du die Einstellung und schaltest den Lautlos-Modus selbst aus. Der Ton ist wieder da."
              ),
              erfolg: {
                tun: drei(
                  "Du hast eine Person gefragt. Jetzt kennst du die Stelle. Der Ton ist wieder da.",
                  "Du hast eine Person gefragt und kennst jetzt die Stelle. Der Ton ist wieder da.",
                  "Du hast dir die Stelle zeigen lassen. Der Ton ist wieder da."
                ),
                reaktionGeschichte: "„Danke. Jetzt weiß ich, wo das steht.“",
                reaktionSonst: "„Fragen geht immer. Jetzt kennst du die Stelle.“"
              }
            },
            lautlosLassen: {
              wertung: "eigene",
              text: drei("Du lässt Lautlos an. Das Handy bleibt still. Du willst Ruhe? Dann passt das. Du kannst den Ton später wieder einschalten.", "Du lässt Lautlos an. Das Handy bleibt still. Wenn du Ruhe möchtest, passt diese Wahl. Du kannst die Einstellung später wieder ändern.", "Du lässt den Lautlos-Modus eingeschaltet. So bleibt das Handy still, wenn du Ruhe möchtest. Du kannst später wieder zum Ton wechseln.")
            }
          },
          ende: "tonAnSelbst"
        }
      }
    },
    h3: {
      id: "h3", name: "Notruf am Handy", thema: "hilfe", lektion: "Welche Hilfe passt?",
      handySituation: [{ typ: "kontakt", name: "Notruf: 112 (Feuerwehr / Rettungsdienst), Polizei: 110", nummer: "112 / 110", piktogramm: "anruf" }],
      handyVorbild: [{ typ: "chat", von: "Alex", text: "Alex speichert Notruf 112 und Polizei 110 für akute Notfälle ein." }],
      vorbildWer: "alex",
      vorbildText: drei(
        "Alex öffnet seine Kontakte. Er speichert die 112 mit dem Namen Feuerwehr und Rettungs-Dienst.",
        "Alex öffnet seine Kontakte. Er speichert die 112 als Feuerwehr und Rettungsdienst.",
        "Alex öffnet seine Kontakte und speichert die 112 unter Feuerwehr und Rettungsdienst."
      ),
      handyUebung: [{ typ: "kontakt", name: "Notruf: 112 (Feuerwehr / Rettungsdienst), Polizei: 110", nummer: "112 / 110", piktogramm: "anruf", knoepfe: [{ id: "speichern", text: "Nummer speichern" }, { id: "vertrauensperson", text: "Freund anrufen" }] }],
      interaktivUebung: {
        aufgabe: drei("Was machst du mit der Notrufnummer?", "Wie sorgst du für Unterstützung vor?", "Wie sicherst du dir passenden Beistand?"),
        uebung: {
          handlungen: {
            speichern: {
              wertung: "passend",
              text: drei("112 ist für Feuerwehr und Rettungsdienst. 110 ist für die Polizei im akuten Notfall. Für andere Sorgen hilft dir eine vertraute Person oder eine Beratungsstelle.", "Die 112 erreichst du für Feuerwehr und Rettungsdienst, die 110 für polizeiliche Notfälle. Bei anderen Sorgen oder Fragen wendest du dich an eine Vertrauensperson oder eine Beratungsstelle.", "Die 112 gilt für Feuerwehr und Rettungsdienst, die 110 für polizeiliche Notfälle. Für allgemeine Sorgen oder Probleme im Netz eignen sich Vertrauenspersonen oder Beratungsstellen.")
            },
            vertrauensperson: {
              wertung: "auchMoeglich",
              text: drei("Mit vertrauten Menschen sprechen hilft bei Sorgen im Alltag oder im Netz. Wichtig: Bei einer akuten Gefahr vor Ort rufst du aber sofort 112 oder 110 an.", "Freunde oder Familie helfen bei Sorgen im Alltag oder Problemen im Internet. Bei einem akuten Notfall vor Ort wählst du aber sofort 112 oder 110.", "Vertrauenspersonen oder Beratungsstellen unterstützen bei allgemeinen Sorgen im Alltag und im Netz – bei einem akuten Notfall vor Ort hat jedoch der sofortige Notruf 112 bzw. 110 Vorrang.")
            }
          },
          ende: "speichern"
        }
      }
    },

    /* -------------------------------------------------------------
       THEMA 9: KI (3 Einheiten: KI1, KI2, KI3)
       ------------------------------------------------------------- */
    ki1: {
      id: "ki1", name: "Wer antwortet mir im Chat?", thema: "ki", lektion: "Was ist KI?",
      transfer: drei("Schreibst du heute mit einem Chat-Programm? Sieh nach: Ist das eine KI? Oder ein Mensch? Du entscheidest selbst.", "Wenn du heute mit einem Chat schreibst, sieh nach, ob dort eine KI oder ein Mensch antwortet. Du entscheidest selbst, was du schreibst.", "Wenn du heute in einem Chat schreibst, prüfe, ob dort eine KI oder ein Mensch antwortet. Was du schreibst, entscheidest du."),
      handySituation: [{ typ: "chat", von: "Mia", text: "Hallo, ich bin Mia. Wie kann ich helfen?" }],
      handyVorbild: [{ typ: "chat", von: "Tilda", text: "Tilda weiß: Mia ist ein Computerprogramm, kein Mensch." }],
      handyUebung: [{ typ: "chat", von: "Mia", text: "Hallo, ich bin Mia. Wie kann ich helfen?", knoepfe: [{ id: "programmErkennen", text: "Als Chatbot erkennen" }, { id: "nachfragenObMensch", text: "Fragen: Bist du ein Mensch?" }, { id: "menschGlauben", text: "Für echten Menschen halten" }] }],
      interaktivUebung: {
        aufgabe: drei("Wer schreibt dir hier?", "Wer ist Mia?", "Um welche Art von Absender handelt es sich?"),
        uebung: {
          handlungen: {
            programmErkennen: {
              wertung: "passend",
              text: drei("Mia ist ein Chatbot, also ein Computerprogramm.", "Ein Chatbot antwortet automatisch und denkt nicht wie ein Mensch.", "Chatbots sind automatisierte Sprachprogramme.")
            },
            nachfragenObMensch: {
              wertung: "auchMoeglich",
              text: drei("Du kannst nachfragen, ob es ein Mensch oder ein Programm ist – verlass dich aber nicht allein auf die Antwort.", "Du darfst nachfragen, ob ein Mensch oder ein Programm schreibt. Manche Programme geben das zu – andere antworten aber ausweichend.", "Nachfragen ist möglich, bietet aber keine Garantie: Manche Chatbots legen ihre Rolle offen, täuschende Programme jedoch nicht zwingend.")
            },
            menschGlauben: {
              wertung: "unpassend",
              text: drei("Nein, Mia ist kein Mensch. Es ist ein Computerprogramm.", "Lass dich von menschlichen Namen nicht täuschen.", "Mia ist ein automatisiertes Dialogsystem.")
            }
          },
          ende: "programmErkennen"
        }
      }
    },
    ki2: {
      id: "ki2", name: "Eine Antwort von der KI", thema: "ki", lektion: "Was kann KI?",
      anwenden: "ki/neu/malkurs-zeit",
      handySituation: [{ typ: "chat", von: "KI-Chatbot", text: "Das Bürgeramt hat samstags bis 20 Uhr geöffnet." }],
      handyVorbild: [{ typ: "webseite", titel: "Fahrplan Bus 7", inhalt: "Nächster Bus: 14:20 Uhr" }],
      handyUebung: [{
        typ: "chat", navigierbar: "kiauskunft", startAnsicht: "eingabe", icon: "ki",
        von: "KI-Assistent", text: "Frag nach den Öffnungszeiten.",
        knoepfe: [{ id: "quellePruefen", text: "Öffnungszeiten prüfen" }, { id: "blindGlauben", text: "Zeit übernehmen" }],
        appAnsichten: {
          eingabe: { titel: "KI-Assistent", zeilen: ["Beispiel-Frage: Wann ist das Bürgeramt am Samstag offen?"], wege: { "chatnav-fragen": "antwort" } },
          antwort: { titel: "Antwort der Übungs-KI", zugang: "Beispiel-Frage stellen", zeilen: ["Das Bürgeramt hat am Samstag bis 20 Uhr offen.", "Die Antwort nennt keine Quelle."], wege: { "chatnav-browser": "browser" }, handlungen: { blindGlauben: "ungeprueft" } },
          browser: { titel: "Browser", icon: "globe", url: "buergeramt.beispiel/zeiten", zugang: "Seite vom Bürgeramt öffnen", zeilen: ["Bürgeramt · Öffnungszeiten"], wege: { "chatnav-fragen": "antwort" }, rueckwege: { "chatnav-fragen": "Zurück zur KI-Antwort" }, handlungen: { quellePruefen: "geprueft" } },
          geprueft: { titel: "Öffnungszeiten vom Bürgeramt", icon: "globe", url: "buergeramt.beispiel/zeiten", zeilen: ["Am Samstag ist das Bürgeramt geschlossen."], folge: true },
          ungeprueft: { titel: "Zeit übernommen", icon: "warning", zeilen: ["Die Zeit wurde noch nicht geprüft."], folge: true }
        }
      }],
      interaktivUebung: {
        aufgabe: drei("Wie gehst du mit der KI-Antwort um?", "Was tust du jetzt?", "Wie überprüfst du die Aussage der KI?"),
        uebung: {
          handlungen: {
            quellePruefen: {
              wertung: "passend",
              text: drei("Eine KI-Antwort kann sicher klingen und trotzdem falsch sein. Prüfe wichtige Angaben auf der echten Seite.", "KI-Programme können sicher klingen und trotzdem irren – prüfe Termine auf der offiziellen Seite.", "KI-Antworten können plausibel klingen und dennoch falsch sein; prüfe wichtige Fakten an verlässlicher Quelle.")
            },
            blindGlauben: {
              wertung: "unpassend",
              text: drei("Vorsicht. Eine KI denkt nicht nach, sie setzt nur Wörter zusammen.", "Falsche KI-Auskünfte führen sonst zu verpassten Terminen.", "Blindes Vertrauen in Sprachmodelle birgt hohe Fehlerrisiken.")
            }
          },
          ende: "quellePruefen"
        }
      }
    },
    ki3: {
      id: "ki3", name: "Schockanruf: Was kann ich tun?", thema: "ki", lektion: "Wann musst du aufpassen?",
      transfer: drei("Will heute jemand am Telefon sofort Geld von dir? Eine Stimme kann nachgemacht sein. Du kannst auflegen. Ruf die Person selbst an. Nimm eine bekannte Nummer.", "Wenn dich heute jemand am Telefon um sofortiges Geld bittet: Auch eine Stimme kann nachgemacht sein. Du kannst auflegen und die Person selbst unter einer Nummer anrufen, die du kennst.", "Bittet dich heute jemand am Telefon um sofortiges Geld, kann die Stimme nachgeahmt sein. Du kannst auflegen und die Person selbst unter einer dir bekannten Nummer zurückrufen."),
      anwenden: "ki/neu/malkurs-stimme",
      handySituation: [{ typ: "anruf", richtung: "eingehend", von: "Die Stimme", knoepfe: ["auflegen", "lautsprecher", "tastatur", "stumm"] }],
      handyVorbild: [{ typ: "anruf", richtung: "eingehend", von: "Die Stimme", knoepfe: ["auflegen", "lautsprecher", "tastatur", "stumm"], getippt: "auflegen" }],
      handyUebung: [{ typ: "anruf", richtung: "eingehend", von: "Die Stimme", knoepfe: ["auflegen", "lautsprecher", "tastatur", "stumm"] }],
      interaktivUebung: {
        aufgabe: drei("Was tust du bei dem Schockanruf?", "Wie reagierst du auf die Geldforderung?", "Wie verhältst du dich am Telefon?"),
        uebung: {
          handlungen: {
            auflegen: {
              wertung: "passend",
              text: drei("Sofort auflegen und die bekannte Nummer selbst anrufen.", "KI kann Stimmen nachahmen. Prüfe immer durch einen eigenen Rückruf.", "Bei telefonischen Geldforderungen auflegen und die echte Nummer gegenprüfen.")
            },
            lautsprecher: { wertung: "neutral", text: drei("Du schaltest den Lautsprecher ein.", "Du aktivierst die Freisprechfunktion.", "Lautsprecher aktiviert.") },
            tastatur: { wertung: "neutral", text: drei("Du öffnest die Tastatur.", "Du öffnest das Ziffernfeld.", "Tastatur geöffnet.") },
            stumm: { wertung: "neutral", text: drei("Du schaltest dein Mikrofon stumm.", "Mikrofon stummgeschaltet.", "Stummschaltung aktiviert.") }
          },
          ende: "auflegen"
        }
      }
    },

    /* -------------------------------------------------------------
       THEMA 10: FAKE NEWS (3 Einheiten: FN1, FN2, FN3)
       ------------------------------------------------------------- */
    fn1: {
      id: "fn1", name: "Stimmt diese Nachricht?", thema: "fakes", lektion: "Was ist eine Fake-Nachricht?",
      handySituation: [{ typ: "sms", text: "Eilmeldung: Bargeld wird ab Montag komplett abgeschafft!" }],
      handyVorbild: [{ typ: "webseite",  sicher: true, titel: "Suche: Sänger gestorben", inhalt: "Keine andere Seite meldet den Tod des Sängers." }],
      handyUebung: [{ typ: "chat", von: "Ketten-Nachricht", text: "Schock-Nachricht im Chat erhalten.", knoepfe: [{ id: "nachrichtenPruefen", text: "In Nachrichten nachsehen" }, { id: "familieFragen", text: "In Ruhe nachfragen" }, { id: "weiterleiten", text: "Sofort teilen" }] }],
      interaktivUebung: {
        aufgabe: drei("Was machst du mit der Eilmeldung?", "Wie reagierst du auf die Nachricht?", "Wie gehst du mit der Schock-Nachricht um?"),
        uebung: {
          handlungen: {
            nachrichtenPruefen: {
              wertung: "passend",
              text: drei("Bei Schock-Meldungen erst verlässliche Nachrichten prüfen.", "Echte Gesetzesänderungen stehen in verlässlichen Nachrichtenquellen.", "Ein Vergleich mit mehreren verlässlichen Nachrichtenquellen hilft, Behauptungen sachlich einzuordnen.")
            },
            familieFragen: {
              wertung: "auchMoeglich",
              text: drei("Du kannst jemanden um Hilfe bitten. Teile die Nachricht erst, wenn du mehr weißt.", "Besprich die Nachricht in Ruhe und prüfe sie, bevor du sie weiterleitest.", "Gemeinsam könnt ihr nach einer verlässlichen Quelle suchen. Entscheide erst danach, ob du die Nachricht teilst.")
            },
            weiterleiten: {
              wertung: "unpassend",
              text: drei("Vorsicht. Ungeprüftes Teilen verbreitet Angst und Lügen.", "So machst du anderen Menschen unnötig Angst.", "Schnelles Weiterleiten beschleunigt Desinformationswellen.")
            }
          },
          ende: "nachrichtenPruefen"
        }
      }
    },
    fn2: {
      id: "fn2", name: "Eine Warnung überprüfen", thema: "fakes", lektion: "Wie erkennst du Fakes?",
      anwenden: "fakes/neu/bus-meldung-pruefen",
      handySituation: [{ typ: "chat", von: "Unbekannt", text: "Achtung: Einbrecher im Viertel unterwegs!" }],
      handyVorbild: [{ typ: "webseite",  sicher: true, titel: "Offizielles Polizei-Presseportal", inhalt: "Lagebericht: Keine Einbruchsserie gemeldet. Bitte keine ungeprüften Gerüchte teilen." }],
      handyUebung: [{
        typ: "chat", navigierbar: "nachrichtquelle", startAnsicht: "gruppe", icon: "message",
        von: "Nachbarschaft", text: "Gerücht über Einbrüche im Umlauf.",
        knoepfe: [{ id: "polizeiPruefen", text: "Aktuelle Meldungen ansehen" }, { id: "panikMachen", text: "Warnung weiterschicken" }],
        appAnsichten: {
          gruppe: { titel: "Übung: Nachbarschafts-Gruppe", zugang: "Zurück zur Gruppe", zeilen: ["Unbekannter Absender: Achtung! Einbrecher im Viertel!", "Zu der Nachricht gehört ein Foto."], wege: { "chatnav-bild": "bild" }, handlungen: { panikMachen: "geteilt" } },
          bild: {
            titel: "Foto aus der Nachricht", icon: "photo", zugang: "Foto öffnen",
            foto: { datei: "fn2-polizeiauto.webp", breite: 500, hoehe: 375, alt: drei("Polizei-Auto am Straßenrand.", "Polizeiauto am Straßenrand.", "Streifenwagen am Straßenrand.") },
            zeilen: [drei("Ein grünes und silbernes Polizei-Auto steht am Straßenrand.", "Ein grün-silbernes Polizeiauto steht am Straßenrand.", "Ein grün-silberner Streifenwagen steht am Straßenrand.")],
            wege: { "chatnav-quelle": "quelle", "chatnav-gruppe": "gruppe" }
          },
          quelle: {
            titel: "Quellen prüfen", icon: "globe", url: "polizei-meldungen.beispiel/viertel", zugang: "Quellen prüfen",
            zeilen: [
              drei("Woher kommt das Foto?", "Angaben zur Fotoquelle.", "Angaben aus der Originalquelle des Fotos."),
              drei("Das Foto wurde am 11. März 2007 in Berlin gemacht.", "Das Foto entstand am 11. März 2007 in Berlin.", "Aufnahmeort und Aufnahmedatum: Berlin, 11. März 2007.")
            ],
            fotoquelle: {
              text: "Foto: Terese Scott. Für die App verkleinert.",
              url: "https://commons.wikimedia.org/wiki/File:German_Police_Patrol_Car.jpg",
              lizenz: "https://creativecommons.org/licenses/by/2.0/"
            },
            handlungen: { polizeiPruefen: "ergebnis" }, wege: { "chatnav-bild": "bild" }, rueckwege: { "chatnav-bild": "Zurück zum Foto" }
          },
          ergebnis: { titel: "Quelle geprüft", icon: "globe", url: "polizei-meldungen.beispiel/viertel", zeilen: ["In den Meldungen steht nichts zu dieser Warnung.", "Das Bild allein bestätigt die Warnung nicht."], folge: true },
          geteilt: { titel: "Übung: Warnung geteilt", icon: "warning", zeilen: ["Andere sehen die unbelegte Warnung."], folge: true }
        }
      }],
      interaktivUebung: {
        aufgabe: drei("Wie prüfst du die Einbrecher-Warnung?", "Was tust du jetzt?", "Wie überprüfst du das Gerücht in der Gruppe?"),
        uebung: {
          handlungen: {
            polizeiPruefen: {
              wertung: "passend",
              text: drei("Die Polizei hat diese Warnung hier nicht bestätigt. Du leitest sie nicht weiter.", "Bei der zuständigen Stelle findest du keine Bestätigung. Solange die Warnung ungeprüft ist, leitest du sie nicht weiter.", "Die zuständige Stelle bestätigt die Meldung in dieser Lage nicht. Das Bild und die Nachricht liefern dafür keinen brauchbaren Nachweis.")
            },
            panikMachen: {
              wertung: "unpassend",
              text: drei("Bitte nicht. Das macht anderen nur Angst.", "Warnungen ohne Quelle stiften unnötige Verwirrung.", "Panikmache schadet dem nachbarschaftlichen Miteinander.")
            }
          },
          ende: "polizeiPruefen"
        }
      }
    },
    fn3: {
      id: "fn3", name: "Eine falsche Nachricht in der Gruppe", thema: "fakes", lektion: "Was tust du bei Fakes?",
      anwenden: "fakes/neu/bus-auskunft-teilen",
      handySituation: [{ typ: "chat", von: "Familien-Gruppe", text: "Jemand teilt eine veraltete Bus-Ausfallmeldung." }],
      handyVorbild: [{ typ: "chat", von: "Alex", text: "Hallo, die Meldung ist vom letzten Jahr. Die Busse fahren heute normal." }],
      handyUebung: [{
        typ: "chat", navigierbar: "busmeldung", startAnsicht: "gruppe", icon: "message",
        von: "Familien-Gruppe", text: "Ben schreibt: Fällt der Bus heute aus?",
        knoepfe: [
          { id: "richtigstellen", text: "Heute fährt der Bus. Das sagt die aktuelle Auskunft." },
          { id: "alteMeldungSenden", text: "Der Bus fällt aus. Hier ist die alte Meldung." },
          { id: "nichtSenden", text: "Nichts weiterleiten" }
        ],
        appAnsichten: {
          gruppe: { titel: "Familien-Gruppe", zugang: "Zurück zur Gruppe", zeilen: ["Ben schreibt: Fällt der Bus heute aus?", "Die Meldung im Chat ist vom letzten Jahr."], wege: { "chatnav-quelle": "auskunft" }, handlungen: { nichtSenden: "still" } },
          auskunft: { titel: "Auskunft des Bus-Betriebs", icon: "globe", url: "bus-betrieb.beispiel/heute", zugang: "Aktuelle Bus-Auskunft öffnen", zeilen: ["Heute: Der Bus fährt nach Fahrplan."], wege: { "chatnav-antwort": "antwort", "chatnav-gruppe": "gruppe" } },
          antwort: { titel: "Antwort an die Gruppe wählen", zugang: "Der Gruppe antworten", zeilen: ["Auskunft für heute: Der Bus fährt.", "Alte Meldung: Der Bus fiel im letzten Jahr aus."], handlungen: { richtigstellen: "gesendet", alteMeldungSenden: "falsch", nichtSenden: "still" }, wege: { "chatnav-quelle": "auskunft" }, rueckwege: { "chatnav-quelle": "Zurück zur Bus-Auskunft" } },
          gesendet: { titel: "Nachricht an die Gruppe", icon: "check", zeilen: ["Heute fährt der Bus. Das sagt die aktuelle Auskunft."], folge: true },
          falsch: { titel: "Alte Meldung geteilt", icon: "warning", zeilen: ["Die Gruppe erhält die falsche Auskunft für heute."], folge: true },
          still: { titel: "Nichts gesendet", icon: "lock", folge: true }
        }
      }],
      interaktivUebung: {
        aufgabe: drei("Was machst du in der Gruppe?", "Wie reagierst du auf die alte Meldung?", "Wie verhältst du dich in der Gruppe?"),
        uebung: {
          handlungen: {
            richtigstellen: {
              wertung: "passend",
              text: drei("Du hast die Auskunft für heute geprüft und die Gruppe informiert.", "Du nennst die aktuelle Auskunft und zeigst, woher sie stammt.", "Deine Antwort nennt den heutigen Stand und stützt sich auf die aktuelle Verkehrsauskunft.")
            },
            alteMeldungSenden: {
              wertung: "unpassend",
              text: drei("Diese Meldung ist vom letzten Jahr. Sie sagt nichts über heute.", "Die alte Meldung sagt nicht, wie der Bus heute fährt.", "Die Angabe ist veraltet. Maßgeblich ist die Auskunft für den heutigen Tag.")
            },
            nichtSenden: {
              wertung: "auchMoeglich",
              text: drei("Du leitest die alte Meldung nicht weiter und stoppst so die Verbreitung.", "Du verbreitest die falsche Nachricht nicht weiter.", "Du unterbrichst die Verbreitung, wenn du die Meldung nicht weiterleitest.")
            }
          },
          ende: "richtigstellen"
        }
      }
    },

    /* -------------------------------------------------------------
       THEMA 11: BETRUG (3 Einheiten: BE1, BE2, BE3)
       ------------------------------------------------------------- */
    be1: { id: "be1", name: "Jemand will einen Code", thema: "betrug", lektion: "Was ist Betrug im Internet?", eigen: true },
    be2: {
      id: "be2", name: "Ich soll etwas gewonnen haben", thema: "betrug", lektion: "Wie erkennst du Betrug?",
      transfer: drei("Bekommst du heute eine Nachricht mit Druck? Oder mit einem Gewinn? Du musst nicht sofort antworten. Du kannst erst Stopp machen.", "Wenn du heute eine Nachricht mit Druck oder einem Gewinn bekommst: Du musst nicht sofort antworten. Du kannst erst Stopp machen.", "Erhältst du heute eine Nachricht, die Druck macht oder einen Gewinn verspricht, musst du nicht sofort reagieren. Du kannst zuerst innehalten."),
      postfach: "falscher Gewinn",
      handySituation: [{ typ: "email", text: "Glückwunsch! Sie haben ein Smartphone gewonnen. Zahlen Sie nur 2 Euro Versandgebühr." }],
      handyVorbild: [{ typ: "sms", text: "Glückwunsch. Sie haben ein Handy gewonnen. Zahlen Sie nur 2 Euro für den Versand. Nur heute." }],
      handyUebung: [{ typ: "sms", text: "Nur heute: Zahlen Sie 2 Euro für den Versand Ihres Gewinns!", knoepfe: [{ id: "nichtZahlen", text: "Nicht zahlen & löschen" }, { id: "vertrauenspersonFragen", text: "Vertrauensperson fragen" }, { id: "zahlen", text: "2 Euro überweisen" }] }],
      interaktivUebung: {
        aufgabe: drei("Wie reagierst du auf das Gewinnversprechen?", "Was machst du mit der Nachricht?", "Wie entscheidest du bezüglich des angeblichen Gewinns?"),
        uebung: {
          handlungen: {
            nichtZahlen: {
              wertung: "passend",
              text: drei("Gewinne mit Zahlungs-Aufforderung sind oft Betrug. Vielleicht ist es eine Abo-Falle.", "Bei unerwarteten Gewinnversprechen mit Gebühren steckt oft Betrug oder eine Abofalle dahinter – zahle kein Geld vorab.", "Unerwartete Gewinnbenachrichtigungen mit Vorab-Gebühren weisen häufig auf Betrug oder Kostenfallen hin.")
            },
            vertrauenspersonFragen: {
              wertung: "auchMoeglich",
              text: drei("Du kannst jemanden fragen. So erkennst du Betrug leichter.", "Wenn du unsicher bist, frage eine Vertrauensperson.", "Eine zweite Meinung schützt vor Überrumpelung.")
            },
            zahlen: {
              wertung: "unpassend",
              text: drei("Vorsicht! Du zahlst? Dann kann eine teure Abo-Falle folgen.", "Seriöse Gewinne verlangen keine Vorab-Zahlungen.", "Die 2-Euro-Masche ist eine bekannte Betrugsfalle.")
            }
          },
          ende: "nichtZahlen"
        }
      }
    },
    be3: {
      id: "be3", name: "Eine Mahnung überprüfen", thema: "betrug", lektion: "Was tust du bei Betrug?",
      transfer: drei("Sieh heute nach: Wie erreichst du deine Bank ohne Link? Öffne die Bank-App. Oder such die Nummer auf deiner Bank-Karte. Du musst nichts ändern.", "Sieh heute nach, wie du deine Bank ohne Link aus einer Nachricht erreichst: über die Bank-App oder über die Nummer auf deiner Bank-Karte. Du musst nichts ändern.", "Prüfe heute, wie du deine Bank ohne Link aus einer Nachricht erreichst: über die Bank-App oder die Nummer auf deiner Bankkarte. Du musst nichts ändern."),
      uebungsfrage: true,
      handySituation: [{ typ: "email", text: "Dringend: Ihr Bücherei-Konto ist gesperrt. Klicken Sie hier." }],
      handyVorbild: [{ typ: "webseite", url: "https://bank.beispiel/mein-konto", sicher: true, titel: "Bank-App", inhalt: "Dein Konto ist nicht gesperrt." }],
      handyUebung: [{
        typ: "email", navigierbar: "buechereimail", startAnsicht: "eingang", icon: "mail",
        text: "Konto gesperrt. Sofort hier klicken!",
        knoepfe: [{ id: "selbstOeffnen", text: "Konto in der Bücherei-App prüfen" }, { id: "linkKlicken", text: "Link in der E-Mail öffnen" }],
        appAnsichten: {
          eingang: { titel: "E-Mail", zugang: "Zurück zur E-Mail", appName: "E-Mail", icon: "mail", zeilen: ["Ihr Konto ist gesperrt. Öffnen Sie jetzt den Link."], wege: { "chatnav-start": "start" }, handlungen: { linkKlicken: "warnseite" } },
          start: { titel: "Übungs-Handy", zugang: "Zum Startbildschirm", startbildschirm: true, zeilen: ["Öffne die App, die du selbst kennst."], wege: { "chatnav-app": "buecherei", "chatnav-mail": "eingang" } },
          buecherei: { titel: "Bücherei-App", icon: "lesen", zugang: "Bücherei öffnen", appName: "Bücherei", zeilen: ["Meine Ausleihen", "Offene Forderungen"], wege: { "chatnav-start": "start" }, handlungen: { selbstOeffnen: "konto" } },
          konto: { titel: "Bücherei-Konto", icon: "check", zeilen: ["Du hast keine offene Mahnung."], folge: true },
          warnseite: { titel: "Nachgemachte Seite", icon: "warning", url: "buecherei-konto-check.beispiel", zeilen: ["Diese Seite fragt nach deinen Anmelde-Daten."], folge: true }
        }
      }],
      interaktivUebung: {
        aufgabe: drei("Wie überprüfst du die angebliche Mahnung?", "Was tust du jetzt?", "Wie verifizierst du die Forderung?"),
        uebung: {
          handlungen: {
            selbstOeffnen: {
              wertung: "passend",
              text: drei("Die App selbst öffnen schützt vor gefälschten Phishing-Seiten.", "Im Alltag öffnest du die bekannte App selbst. Dort prüfst du dein Konto.", "Der direkte Aufruf über offizielle Wege schützt vor Datendiebstahl.")
            },
            linkKlicken: {
              wertung: "unpassend",
              text: drei("Links in solchen Mails führen oft auf Betrugsseiten.", "Niemals Links in verdächtigen Mahnungen antippen.", "Phishing-Links zielen darauf ab, Passwörter abzufangen.")
            }
          },
          ende: "selbstOeffnen"
        }
      }
    },

    /* -------------------------------------------------------------
       THEMA 12: EINKAUFEN (3 Einheiten: EK1, EK2, EK3)
       ------------------------------------------------------------- */
    ek1: {
      id: "ek1", name: "Einen Online-Shop überprüfen", thema: "einkaufen", lektion: "Gute Shops erkennen",
      anwenden: "einkaufen/neu/sporttasche-shop",
      handySituation: [{ typ: "shop", name: "Super-Sneaker-Billig.xyz", artikel: "Marken-Turnschuhe", preis: "15,00 € (statt 60 €)" }],
      handyVorbild: [{ typ: "webseite", url: "https://schuhladen.beispiel/impressum", sicher: true, titel: "Impressum", inhalt: "Schuhladen Berg, Gartenstraße 5, 12345 Beispielstadt." }],
      handyUebung: [{
        typ: "shop", navigierbar: "shoppruefen", startAnsicht: "produkt", icon: "einkaufen",
        name: "Schnäppchen-Shop", produkt: "Turnschuhe", preis: "15,00 €",
        knoepfe: [{ id: "impressumSuchen", text: "Anbieter-Angaben lesen" }, { id: "nichtKaufen", text: "Shop verlassen" }],
        appAnsichten: {
          produkt: { titel: "Schuhe im Schnäppchen-Shop", url: "schnaeppchen-shop.beispiel", zugang: "Zurück zu den Schuhen", zeilen: ["Turnschuhe · 15,00 €", "Vorheriger Preis: 60,00 €"], wege: { "chatnav-anbieter": "anbieter" }, handlungen: { nichtKaufen: "verlassen" } },
          anbieter: { titel: "Angaben zum Shop", url: "schnaeppchen-shop.beispiel/anbieter", zugang: "Shop-Menü öffnen", zeilen: ["Kontakt", "Impressum"], wege: { "chatnav-produkt": "produkt" }, handlungen: { impressumSuchen: "impressum" } },
          impressum: { titel: "Impressum geprüft", icon: "warning", url: "schnaeppchen-shop.beispiel/impressum", zeilen: ["Auf der Seite fehlen Name und Anschrift des Anbieters."], folge: true },
          verlassen: { titel: "Shop verlassen", icon: "check", zeilen: ["Du hast nichts gekauft."], folge: true }
        }
      }],
      interaktivUebung: {
        aufgabe: drei("Wie prüfst du den Online-Shop?", "Was tust du vor dem Kauf?", "Welche Prüfung nimmst du im Shop vor?"),
        uebung: {
          handlungen: {
            impressumSuchen: {
              wertung: "passend",
              text: drei("Ohne Namen und Adresse kaufst du dort nicht.", "Prüfe, ob du den Anbieter und seine Anschrift findest.", "Fehlende Anbieter-Angaben sind ein Warnzeichen. Kaufe erst, wenn du den Shop geprüft hast.")
            },
            nichtKaufen: {
              wertung: "auchMoeglich",
              text: drei("Du kaufst noch nicht. Der Preis ist sehr niedrig. Du prüfst erst den Shop.", "Bei verdächtigen Preisen auf den Kauf zu verzichten schützt dein Geld.", "Stark unterpreisige Angebote können ein Warnzeichen für einen Fake-Shop sein – der Verzicht vermeidet das Risiko.")
            }
          },
          ende: "impressumSuchen"
        }
      }
    },
    ek2: {
      id: "ek2", name: "Wie bezahle ich?", thema: "einkaufen", lektion: "Sicher bezahlen",
      transfer: drei("Willst du heute etwas kaufen? Sieh vor dem Bezahlen nach: Gibt es einen Bezahl-Dienst mit Käufer-Schutz oder Rechnung? Du entscheidest selbst.", "Wenn du heute etwas kaufst, sieh vor dem Bezahlen nach, ob es einen Bezahl-Dienst mit Käufer-Schutz oder Kauf auf Rechnung gibt. Du entscheidest selbst.", "Wenn du heute etwas kaufst, prüfe vor dem Bezahlen, ob Bezahl-Dienst oder der Kauf auf Rechnung möglich ist. Die Entscheidung liegt bei dir."),
      anwenden: "einkaufen/neu/sporttasche-zahlung",
      handySituation: [{ typ: "shop", name: "Kasse im Online-Shop", artikel: "Sporttasche", preis: "35,00 €", kasse: ["Rechnung", "Vorkasse"] }],
      handyVorbild: [{ typ: "shop", name: "Tilda wählt Zahlung", artikel: "Sporttasche", siegel: "Kauf auf Rechnung gewählt" }],
      handyUebung: [{
        typ: "shop", navigierbar: "shopkasse", startAnsicht: "liste", icon: "einkaufen",
        name: "Übungs-Shop", produkt: "Sporttasche", preis: "35,00 €",
        knoepfe: [{ id: "rechnungWaehlen", text: "Rechnung auswählen" }, { id: "vorkasseWaehlen", text: "Vorkasse auswählen" }],
        appAnsichten: {
          liste: { titel: "Übungs-Shop", url: "uebungs-shop.beispiel", zugang: "Zurück zur Auswahl", zeilen: ["Sporttasche · 35,00 €"], wege: { "chatnav-produkt": "produkt" } },
          produkt: { titel: "Sporttasche", url: "uebungs-shop.beispiel/sporttasche", zugang: "Sporttasche ansehen", zeilen: ["Preis: 35,00 €", "Lieferkosten: 0,00 €"], wege: { "chatnav-warenkorb": "warenkorb", "chatnav-liste": "liste" } },
          warenkorb: { titel: "Warenkorb", url: "uebungs-shop.beispiel/warenkorb", zugang: "In den Warenkorb legen", zeilen: ["1 Sporttasche", "Gesamt: 35,00 €"], wege: { "chatnav-kasse": "kasse", "chatnav-produkt": "produkt" }, rueckwege: { "chatnav-produkt": "Zurück zur Sporttasche" } },
          kasse: { titel: "Übungs-Kasse", url: "uebungs-shop.beispiel/kasse", zugang: "Zur Kasse", zeilen: ["Bestellung: 1 Sporttasche · 35,00 €", "Wähle die Bezahl-Art."], wege: { "chatnav-warenkorb": "warenkorb" }, rueckwege: { "chatnav-warenkorb": "Zurück zum Warenkorb" }, handlungen: { rechnungWaehlen: "rechnung", vorkasseWaehlen: "vorkasse" } },
          rechnung: { titel: "Rechnung gewählt", icon: "check", zeilen: ["In der Übung kommt zuerst die Ware. Danach bezahlst du die Rechnung.", "Du hast nichts echt bestellt."], folge: true },
          vorkasse: { titel: "Vorkasse gewählt", icon: "warning", zeilen: ["Bei Vorkasse bekommt der Shop das Geld vor der Lieferung.", "In der Übung zahlst du kein Geld."], folge: true }
        }
      }],
      interaktivUebung: {
        aufgabe: drei("Welche Bezahlart wählst du?", "Wie bezahlst du am sichersten?", "Welche Zahlungsmethode wählst du beim Einkauf?"),
        uebung: {
          handlungen: {
            rechnungWaehlen: {
              wertung: "passend",
              text: drei("Auf Rechnung zahlst du erst, wenn die Ware da ist. Prüfe trotzdem vorher den Shop.", "Beim Kauf auf Rechnung zahlst du erst nach Erhalt der Ware – das senkt das Risiko bei Online-Käufen.", "Die Zahlung nach Erhalt der Ware verringert das Verlustrisiko, ersetzt aber nicht die Prüfung des Shops.")
            },
            vorkasseWaehlen: {
              wertung: "unpassend",
              text: drei("Vorsicht. Bei Vorkasse zahlst du vorab. Kommt keine Ware, ist das Geld oft schwer zurückzuholen.", "Bei Vorkasse in unbekannten Shops trägst du das Risiko, falls nicht geliefert wird.", "Vorkasse bietet bei unbekannten Anbietern kaum Schutz vor Lieferausfall.")
            }
          },
          ende: "rechnungWaehlen"
        }
      }
    },
    ek3: {
      id: "ek3", name: "Die Ware kommt nicht an", thema: "einkaufen", lektion: "Sicher bezahlen",
      transfer: drei("Willst du es probieren? Such den Kontakt in einer eigenen Bestell-Bestätigung. Du kannst dir die Bestell-Nummer aufschreiben. Du musst nichts abschicken.", "Wenn du möchtest, suche den Kontakt in einer eigenen Bestellbestätigung. Du kannst die Bestellnummer notieren, ohne eine Nachricht zu senden.", "Suche auf Wunsch in einer eigenen Bestellbestätigung die Kontaktstelle. Du kannst die Bestellnummer für eine spätere Anfrage notieren, ohne etwas abzusenden."),
      vorbildWer: "alex",
      situationText: drei(["Du hast etwas im Internet bestellt.", "Die Ware ist nicht angekommen.", "Auf der Seite steht: Paket überfällig. Es gibt keine Sendungs-Nummer.", "Das kann passieren. Du kannst etwas tun.", "Du schreibst zuerst dem Shop."], ["Du hast etwas im Internet bestellt, aber die Ware ist nicht angekommen.", "Im Bestell-Status steht „Paket überfällig“, und es gibt keine Sendungsnummer.", "Das kann passieren, und oft kannst du etwas tun. Der erste Schritt: Du schreibst dem Shop."], ["Du hast etwas online bestellt, doch die Ware ist nicht angekommen. Im Bestellstatus steht „Paket überfällig“, eine Sendungsnummer fehlt.", "Eine ausbleibende Lieferung lässt sich oft klären. Der erste Schritt ist eine Nachricht an den Shop."]),
      vorbildText: drei(["Alex hat Schuhe bestellt.", "Sie kommen nicht an.", "Alex schreibt dem Shop.", "Er nennt seine Bestell-Nummer.", "Er fragt: Wo ist meine Ware?"], ["Alex hat Schuhe bestellt, aber sie kommen nicht an.", "Er schreibt dem Shop, nennt seine Bestellnummer und fragt nach dem Stand der Lieferung."], ["Die bestellten Schuhe von Alex kommen nicht an. Er schreibt dem Shop, nennt seine Bestellnummer und fragt nach dem Stand der Lieferung."]),
      merksatz: drei("Ware kommt nicht? Ich schreibe zuerst dem Shop.", "Kommt die Ware nicht an, schreibe ich zuerst dem Shop.", "Bleibt die Lieferung aus, schreibe ich zuerst dem Shop."),
      regel: null,
      handySituation: [{ typ: "webseite", titel: "Bestell-Status", felder: ["Paket überfällig", "Keine Sendungsnummer erhalten"] }],
      handyVorbild: [{ typ: "chat", von: "Alex an Shop", text: "Guten Tag, meine Bestellung ist noch nicht angekommen. Die Bestellnummer ist 48213. Können Sie mir sagen, wo meine Ware ist?" }],
      handyUebung: [{
        typ: "webseite",
        titel: "Meine Bestellung",
        inhalt: "Die Ware ist noch nicht da.",
        knoepfe: [{ id: "shopOeffnen", text: "Shop öffnen" }, { id: "bestaetigungOeffnen", text: "Bestell-Bestätigung öffnen" }]
      }],
      interaktivUebung: {
        aufgabe: drei("Wo findest du den Kontakt zum Shop?", "Wo findest du die Kontaktmöglichkeit für deine Bestellung?", "Wo findest du die passende Kontaktmöglichkeit für deine Bestellung?"),
        hinweis: drei("Du kannst im Shop nachsehen. Oder du schaust in deine Bestell-Bestätigung.", "Suche auf der Seite des Shops oder in deiner Bestellbestätigung.", "Auf der bekannten Shopseite oder in der Bestellbestätigung findest du den Kontakt zur Bestellung."),
        uebung: {
          handlungen: {
            shopOeffnen: {
              wertung: "neutral",
              text: drei("Du bist im Shop. Hier findest du den Kontakt.", "Du bist auf der Seite des Shops. Hier gibt es einen Kontakt für Anfragen.", "Auf der bekannten Shopseite findest du den Kontakt für Fragen zur Bestellung."),
              folgeknoepfe: [{ id: "kontaktImShop", text: "Kontakt öffnen" }, { id: "zurueckUebung", text: "Zurück zur Bestellung" }]
            },
            bestaetigungOeffnen: {
              wertung: "neutral",
              text: drei("Das ist deine Bestell-Bestätigung. Hier findest du Hilfe zur Bestellung.", "In der Bestellbestätigung gibt es einen Abschnitt für Hilfe zu dieser Bestellung.", "Die Bestellbestätigung enthält einen eigenen Kontakt für Fragen zu dieser Bestellung."),
              folgeknoepfe: [{ id: "kontaktInBestaetigung", text: "Hilfe zur Bestellung öffnen" }, { id: "zurueckUebung", text: "Zurück zur Bestellung" }]
            },
            kontaktImShop: ek3KontaktGefunden,
            kontaktInBestaetigung: ek3KontaktGefunden,
            shopSchreiben: {
              wertung: "passend",
              text: drei("Erst dem Shop schreiben und eine Frist setzen.", "Eine schriftliche Nachfrage ist der erste Schritt zur Klärung.", "Schriftliche Kontaktaufnahme wahrt Fristen und schafft Nachweise.")
            },
            personFragen: {
              wertung: "auchMoeglich",
              text: drei("Du fragst eine vertraute Person. Sie kann dir beim Schreiben helfen. Du entscheidest selbst, was du schreibst.", "Du fragst eine Person, der du vertraust. Sie kann dir beim Schreiben helfen, und du entscheidest selbst, was du schreibst.", "Du holst dir Hilfe bei einer Vertrauensperson. Sie kann dich beim Schreiben unterstützen, und du entscheidest selbst, was du schreibst.")
            },
            aufgeben: {
              wertung: "unpassend",
              text: drei("Du gibst auf. Dann bekommst du das Geld vielleicht nicht zurück. Du hast ein Recht auf deine Ware oder dein Geld. Du kannst dem Shop schreiben. Oder du fragst eine Beratungs-Stelle.", "Wenn du aufgibst, bleibt das Geld womöglich beim Shop. Du hast ein Recht auf deine Ware oder dein Geld. Du kannst dem Shop schreiben oder dich an eine Beratungsstelle wenden.", "Wenn du aufgibst, bleibt das Geld möglicherweise beim Shop. Du hast ein Recht auf Ware oder Geld und kannst dem Shop schreiben oder dich an eine Beratungsstelle wenden.")
            }
          },
          ende: "shopSchreiben"
        }
      }
    }
  };

  /* ================= 2. Übersetzer ================= */
  const STUFEN = ["leicht", "einfach", "standard"];
  const je = (f, feld, n) => drei(...STUFEN.map((s) => n == null ? f[s] && f[s][feld] : f[s] && f[s][feld] && f[s][feld][n]));
  const jeAntwort = (f, feld, n) => drei(...STUFEN.map((s) => { const v = f[s] && f[s][feld]; return Array.isArray(v) ? v[n] : v; }));

  /* Eigenständiger Musterlernweg WA2 („Links in Nachrichten“) im Format lernhandy-1 */
  function wa2Lernweg(Q) {
    const ns = (Q && Q.ANWENDEN_ERGAENZUNGEN && Q.ANWENDEN_ERGAENZUNGEN.whatsapp) || {};
    const nf = ((ns.neueSituation || {}).fragen || []).find((f) => f.id === "whatsapp/neu/ausflug-rueckzahlung") || null;
    const nv = (ns.aufgabenVersionen || {})["whatsapp/neu/ausflug-rueckzahlung"] || {};
    const ausflugNachricht = ((ns.neueSituation || {}).inhalt || []).find((el) => el.typ === "nachricht") || {
      von: "Fremde Nummer",
      text: "Der Ausflug fällt aus. Du bekommst dein Geld zurück. Bestätige hier deine Daten: [Link]"
    };
    const einstiegText = (ns.neueSituation && ns.neueSituation.einstieg) || drei(
      "Du hast einen Ausflug beim Freizeit-Treff gebucht. Du wartest auf neue Nachrichten.",
      "Du hast einen Ausflug beim Freizeit-Treff gebucht und wartest auf Informationen.",
      "Du hast einen Ausflug beim Freizeit-Treff gebucht und erwartest weitere Informationen."
    );
    const nsf = nf ? { leicht: nf, einfach: nv.einfach || nf, standard: nv.standard || nf } : null;

    const schritte = [
      {
        id: "s1-erleben",
        art: "entscheidung",
        handy: [
          {
            typ: "sms",
            text: drei(
              "Ihr Paket wartet. Zahlen Sie 2 Euro hier: paket-info.xyz",
              "Ihr Paket liegt bereit. Bitte hier 2 Euro Gebühr zahlen: paket-info.xyz",
              "Ihre Sendung konnte nicht zugestellt werden. Jetzt 2 Euro Gebühr zahlen: paket-info.xyz"
            )
          }
        ],
        lernbereich: {
          text: drei(
            "Du bekommst diese SMS. Du hast aber kein Paket bestellt.",
            "Du bekommst diese SMS auf dein Handy, obwohl du kein Paket bestellt hast.",
            "Auf deinem Handy geht unerwartet diese Paket-SMS ein, obwohl du nichts bestellt hast."
          )
        },
        aufgabe: {
          meinung: true,
          frage: drei(
            "Was machst du als Erstes?",
            "Wie gehst du zuerst vor?",
            "Wie reagierst du als Erstes?"
          ),
          antworten: [
            {
              text: drei(
                "Ich tippe auf den Link.",
                "Ich tippe direkt auf den Link.",
                "Ich tippe sofort auf den Link."
              ),
              wertung: "meinung",
              rueckmeldung: drei(
                "Viele Menschen tippen schnell auf so einen Link. Genau dafür ist dieser Trick gemacht. Gleich siehst du: Wohin führt der Link?",
                "Im Alltag tippt man aus Neugier oder Eile schnell auf so einen Link. Genau das nutzen Betrüger aus. Im nächsten Schritt siehst du, wohin der Link führt.",
                "Unter Zeitdruck oder aus Neugier tippt man im Alltag oft vorschnell auf einen Link. Genau darauf zielt diese Masche ab. Im nächsten Schritt siehst du, wohin der Link führt."
              )
            },
            {
              text: drei(
                "Ich öffne den Link nicht.",
                "Ich öffne den Link nicht.",
                "Ich öffne den Link nicht."
              ),
              wertung: "meinung",
              rueckmeldung: drei(
                "Du öffnest den Link nicht. Öffne die Paket-App selbst. Dort siehst du deine Pakete.",
                "Du öffnest den Link nicht. Öffne die Paket-App direkt auf deinem Handy, um zu prüfen, ob wirklich ein Paket kommt.",
                "Du öffnest den Link nicht. Ob wirklich eine Sendung unterwegs ist, kannst du direkt in der offiziellen Paket-App nachsehen."
              )
            },
            {
              text: drei(
                "Ich bin noch unsicher.",
                "Ich bin mir dabei noch unsicher.",
                "Ich bin hierbei noch unsicher."
              ),
              wertung: "meinung",
              unsicher: true,
              rueckmeldung: drei(
                "Bei neuen Nachrichten ist das ganz normal. Du musst das nicht sofort wissen. Wir schauen uns jetzt Schritt für Schritt sichere Wege an.",
                "Wenn eine Nachricht überraschend kommt, ist Unsicherheit völlig normal. In diesem Lernweg schauen wir uns Schritt für Schritt sichere Prüfwege an.",
                "Bei unerwarteten Nachrichten unsicher zu sein ist völlig nachvollziehbar. In diesem Lernweg gehen wir sichere Prüfwege Schritt für Schritt durch."
              )
            }
          ]
        }
      },
      {
        id: "s2-verstehen",
        art: "situation",
        handy: [
          {
            typ: "webseite",
            url: "paket-info.xyz",
            sicher: false,
            titel: drei("Falsche Paket-Seite", "Nachgemachte Paket-Seite", "Gefälschte Paket-Webseite"),
            inhalt: drei(
              "Bitte gib deine Bank-Daten ein.",
              "Bitte tragen Sie Adresse und Bankdaten ein.",
              "Bitte geben Sie Adresse und Kontodaten ein."
            ),
            hinweis: drei(
              "Die Web-Adresse passt zu keinem echten Paket-Dienst.",
              "Auffällig: Die Adresse oben passt zu keinem echten Paket-Dienst.",
              "Auffällig: Die Internetadresse passt zu keinem seriösen Paketdienst."
            )
          }
        ],
        lernbereich: {
          text: drei(
            "Ein Link ist eine Web-Adresse. Du tippst darauf. Dann öffnet sich eine Internet-Seite.",
            "Ein Link ist eine verknüpfte Internet-Adresse. Tippst du darauf, öffnet sich sofort eine Webseite.",
            "Ein Link ist eine verknüpfte Internetadresse, die beim Antippen automatisch eine Webseite im Browser öffnet."
          ),
          texte: [
            drei(
              "Manche Links führen auf eine falsche Seite. Dort fragen Betrüger nach Geld oder Bank-Daten.",
              "Betrüger nutzen täuschend ähnliche Adressen. Auf der falschen Seite sollst du Geld überweisen oder vertrauliche Bankdaten eingeben.",
              "Manipulierte Adressen locken häufig auf nachgemachte Seiten. Dort sollst du Zahlungen auslösen oder vertrauliche Daten eingeben."
            ),
            drei(
              "Oft steht ein bekannter Name über dem Link. Zum Beispiel: Paket-Dienst oder ein Freund. Wichtig ist: Hast du diese Nachricht erwartet?",
              "Auch ein bekannter Absender wie ein Paket-Dienst oder ein gespeicherter Kontakt schützt nicht sicher. Entscheidend ist immer, ob du die Nachricht wirklich erwartest.",
              "Selbst vertraute Namen wie Paketdienste, Behörden oder übernommene Konten von Freunden bieten keine Gewähr. Entscheidend ist immer, ob du den Link wirklich erwartest."
            )
          ]
        }
      },
      {
        id: "s3-vorbild",
        art: "vorbild",
        handy: [
          {
            typ: "webseite",
            url: "mein-paketdienst.de",
            sicher: true,
            titel: drei("Echte Paket-App", "Offizielle Paket-App", "Offizielle Paket-App"),
            inhalt: drei(
              "Du hast gerade kein Paket auf dem Weg.",
              "Aktuell sind keine Sendungen angekündigt.",
              "Derzeit liegen keine offenen Sendungen für dich vor."
            ),
            hinweis: drei(
              "Direkt selbst geöffnet. Der Link aus der SMS bleibt zu.",
              "Direkt selbst über die App geprüft, ohne auf den SMS-Link zu tippen.",
              "Direkt über die offizielle App geprüft, ohne den SMS-Link zu öffnen."
            )
          }
        ],
        lernbereich: {
          etikett: "alex",
          text: drei(
            "Alex liest die Paket-SMS in Ruhe. Er tippt den Link nicht an. Alex öffnet lieber selbst die echte Paket-App auf dem Handy. Dort steht: kein Paket. So merkt Alex sofort: Die SMS war ein Trick.",
            "Alex liest die Nachricht in Ruhe und lässt den Link geschlossen. Er fragt sich zuerst, ob er überhaupt ein Paket bestellt hat, und öffnet dann selbst die offizielle Paket-App auf seinem Handy. Dort steht keine Sendung – damit entlarvt er den Trick ohne jedes Risiko.",
            "Alex liest die Nachricht mit Abstand und öffnet den Link nicht. Er prüft zunächst selbst, ob eine Bestellung vorliegt, und ruft die offizielle Paket-App direkt über sein Smartphone auf. Da dort keine Sendung hinterlegt ist, erkennt er den Betrugsversuch sofort und gefahrlos."
          )
        }
      },
      {
        id: "s4-merksatz",
        art: "merksatz",
        handy: [
          {
            typ: "notiz",
            satz: drei(
              "Fremde Links nicht antippen.",
              "Auf fremde Links tippst du nicht.",
              "Fremde Links nicht antippen."
            ),
            texte: [
              drei(
                "Ich öffne lieber selbst die echte App. Oder ich rufe eine bekannte Nummer an.",
                "Ich öffne stattdessen die offizielle App selbst oder nutze eine mir bekannte Rufnummer.",
                "Stattdessen öffne ich die offizielle App direkt oder nutze eine bereits bekannte Rufnummer."
              ),
              drei(
                "Einen abgemachten Link von Freunden darf ich in Ruhe prüfen.",
                "Erwartete Links nach vorheriger Absprache darf ich hingegen in Ruhe prüfen.",
                "Links, die ich zuvor persönlich abgesprochen habe, kann ich hingegen sachlich prüfen."
              )
            ]
          }
        ],
        lernbereich: {
          text: drei(
            "Fremde Links nicht antippen.",
            "Auf fremde Links tippst du nicht.",
            "Fremde Links nicht antippen."
          ),
          texte: [
            drei(
              "Ein Link kann zu einer falschen Seite führen.",
              "Ein fremder Link kann auf eine gefälschte Seite führen.",
              "Ein unerwarteter Link kann auf eine nachgemachte Seite führen, die Daten abfragt."
            ),
            drei(
              "Willst du wissen: Stimmt die Nachricht? Öffne die echte App selbst. Oder rufe eine bekannte Nummer an.",
              "Wenn du die Information nachprüfen willst, öffnest du die offizielle App selbst oder rufst eine dir bekannte Nummer an.",
              "Zur Überprüfung öffnest du stets die offizielle App selbst oder kontaktierst die Stelle über eine bereits bekannte Nummer."
            )
          ],
          regel: true
        }
      },
      {
        id: "s5-1",
        art: "entscheidung",
        handy: [
          {
            typ: "chat",
            von: drei("Fremde Nummer", "Unbekannte Nummer", "Unbekannte Nummer"),
            piktogramm: "stranger",
            text: drei(
              "Guter Job für dich: 200 Euro am Tag. Alle Infos hier: job-klick.xyz",
              "Guter Job für dich: 200 Euro am Tag! Alle Infos findest du hier: job-klick.xyz",
              "Attraktiver Nebenjob: 200 Euro täglich! Jetzt direkt informieren: job-klick.xyz"
            )
          }
        ],
        lernbereich: {
          text: drei(
            "Eine fremde Nummer schreibt dir. Sie verspricht viel Geld für wenig Arbeit.",
            "Eine unbekannte Nummer schickt dir ungefragt ein hohes Geldversprechen mit einem Link.",
            "Du erhältst von einer unbekannten Nummer eine unaufgeforderte Jobnachricht mit hohem Verdienstversprechen."
          )
        },
        aufgabe: {
          frage: drei(
            "Was machst du mit dieser Nachricht?",
            "Wie gehst du mit diesem Angebot um?",
            "Wie reagierst du auf dieses Job-Angebot?"
          ),
          antworten: [
            {
              text: drei(
                "Ich tippe auf den Link.",
                "Ich tippe kurz auf den Link.",
                "Ich öffne den Link kurz."
              ),
              wertung: "unpassend",
              rueckmeldung: drei(
                "Ein hohes Geld-Versprechen macht neugierig. Der Link kann auf eine falsche Seite führen. Dort fragen Betrüger nach Bank-Daten.",
                "Ungewöhnlich hohe Verdienstversprechen sollen Neugier wecken. Hinter dem Link steckt oft eine gefälschte Seite, auf der nach deinen Daten gefragt wird.",
                "Überhöhte Verdienstversprechen wecken gezielt Neugier. Der Link führt häufig auf eine nachgemachte Seite, die persönliche Daten oder Bankdaten abfragt."
              )
            },
            {
              text: drei(
                "Ich öffne den Link nicht.",
                "Ich öffne den Link nicht.",
                "Ich öffne den Link nicht."
              ),
              wertung: "passend",
              rueckmeldung: drei(
                "Du kennst die Nummer nicht. Du hast kein Job-Angebot erwartet. Der Link kann auf eine falsche Seite führen. Du öffnest ihn nicht.",
                "Du kennst die Nummer nicht und hast dich nicht beworben. Der Link kann auf eine falsche Seite führen, die nach deinen Daten fragt. Du öffnest ihn nicht.",
                "Du erwartest kein Angebot von dieser Nummer. Öffne den Link nicht, denn er kann zu einer gefälschten Seite führen, die nach deinen Daten fragt."
              )
            },
            {
              text: drei(
                "Ich lösche den Chat.",
                "Ich lösche die Nachricht.",
                "Ich lösche diesen Chat."
              ),
              wertung: "auchMoeglich",
              rueckmeldung: drei(
                "So bleibt der Link zu. Der Chat ist von deinem Handy weg. Aber: Löschen sperrt die Nummer nicht. Die fremde Nummer kann dir wieder schreiben. Willst du keine Nachrichten mehr von ihr? Dann blockiere die Nummer.",
                "Der Link bleibt geschlossen, und der Chat ist entfernt. Löschen verhindert aber nicht, dass diese Nummer dir erneut schreibt. Wenn du keine weiteren Nachrichten möchtest, musst du die Nummer zusätzlich blockieren.",
                "Der Link bleibt ungeöffnet und der Chat verschwindet aus deiner Übersicht. Durch bloßes Löschen wird der Absender jedoch nicht gesperrt und kann erneut schreiben. Um weitere Nachrichten zu verhindern, musst du die Nummer zusätzlich blockieren."
              )
            }
          ]
        },
        nachFehler: { vorbild: "s3-vorbild" }
      },
      {
        id: "s5-2",
        art: "entscheidung",
        handy: [
          {
            typ: "chat",
            von: "Sabine",
            piktogramm: "friend",
            text: drei(
              "Hier ist der Link zum Café für morgen: stadt-cafe.de",
              "Wie eben am Telefon besprochen: Hier ist der Link zum Café: stadt-cafe.de",
              "Wie gerade telefonisch besprochen, sende ich dir hier die Seite des Cafés: stadt-cafe.de"
            ),
            hinweis: drei(
              "In deinen Kontakten gespeichert",
              "In deinen Kontakten gespeichert",
              "In deinen Kontakten gespeichert"
            )
          }
        ],
        lernbereich: {
          text: drei(
            [
              "Du hast gerade mit Sabine telefoniert. Ihr trefft euch morgen im Café.",
              "Sabine wollte dir die Web-Adresse vom Café schicken."
            ],
            [
              "Du hast eben mit deiner Bekannten Sabine telefoniert und verabredet, dass sie dir die Seite des Cafés schickt.",
              "Direkt danach kommt diese Nachricht mit einer passenden Web-Adresse."
            ],
            [
              "Du hast soeben mit deiner Bekannten Sabine telefoniert und abgesprochen, dass sie dir den Link zum Café zusendet.",
              "Unmittelbar darauf erhältst du diese Nachricht mit passender Domain."
            ]
          )
        },
        aufgabe: {
          frage: drei(
            "Was passt zu Sabines Link?",
            "Wie gehst du mit diesem Link um?",
            "Wie bewertest du diesen Link?"
          ),
          antworten: [
            {
              text: drei(
                "Ich öffne den Link jetzt.",
                "Ich öffne diesen Link.",
                "Ich öffne den abgemachten Link."
              ),
              wertung: "passend",
              rueckmeldung: drei(
                "Du erwartest den Link von Sabine. Ihr habt gerade telefoniert. Die Adresse stadt-cafe.de passt genau zum Café.",
                "Du kennst Sabine und hast diesen Link gerade mit ihr abgesprochen. Auch die Adresse stadt-cafe.de passt genau zum Café.",
                "Sabine ist dir bekannt und der Link war vorab vereinbart. Zudem verweist die Webadresse eindeutig auf das Café."
              )
            },
            {
              text: drei(
                "Ich blockiere Sabine sofort.",
                "Ich blockiere sie sofort.",
                "Ich blockiere Sabines Kontakt."
              ),
              wertung: "unpassend",
              vorsichtig: true,
              rueckmeldung: drei(
                "Sabine ist deine Bekannte. Ihr habt den Link gerade am Telefon besprochen. Solche abgemachten Links darfst du öffnen.",
                "Sabine steht in deinen Kontakten und du hast genau diesen Link erwartet. Bei verabredeten Links brauchst du den Kontakt nicht zu sperren.",
                "Sabine ist ein bekannter Kontakt und der Link wurde vorab abgesprochen. Bei erwarteten Nachrichten ist ein Blockieren nicht nötig."
              )
            },
            {
              text: drei(
                "Ich suche das Café selbst.",
                "Ich suche lieber selbst.",
                "Ich suche den Ort selbst heraus."
              ),
              wertung: "auchMoeglich",
              rueckmeldung: drei(
                "Du tippst nicht auf den Link und suchst das Café direkt selbst über die Suche.",
                "Wenn du lieber ohne Link nachsiehst, findest du den Namen des Cafés auch direkt über die Karten-App oder Suche.",
                "Wenn du grundsätzlich ohne Link prüfen möchtest, kannst du das Café jederzeit direkt über eine Suchmaschine oder Karten-App aufrufen."
              )
            }
          ]
        }
      },
      {
        id: "s5-3",
        art: "entscheidung",
        handy: [
          {
            typ: "chat",
            von: "Timo",
            piktogramm: "friend",
            text: drei(
              "Bist du auf dem Foto? Hier schauen: foto-neu.xyz",
              "Schau mal, bist du auf diesem Foto? foto-neu.xyz",
              "Bist du das auf diesem Foto? Öffne schnell: foto-neu.xyz"
            ),
            hinweis: drei(
              "In deinen Kontakten gespeichert",
              "In deinen Kontakten gespeichert",
              "In deinen Kontakten gespeichert"
            )
          }
        ],
        lernbereich: {
          text: drei(
            [
              "Timo steht in deinen Kontakten. Ihr habt heute nicht geschrieben.",
              "Plötzlich kommt dieser komische Link."
            ],
            [
              "Timo ist zwar in deinem Adressbuch gespeichert, aber ihr habt vorher nicht darüber geschrieben.",
              "Die Nachricht wirkt ungewöhnlich, und die Web-Adresse foto-neu.xyz kennst du nicht."
            ],
            [
              "Timo ist als Kontakt gespeichert, doch die Nachricht erscheint ohne jeden Zusammenhang und enthält eine merkwürdige Domain."
            ]
          )
        },
        aufgabe: {
          frage: drei(
            "Was machst du bei dieser Nachricht?",
            "Wie gehst du mit Timos Nachricht um?",
            "Wie reagierst du auf diesen Link von Timo?"
          ),
          antworten: [
            {
              text: drei(
                "Ich schaue mir das Foto an.",
                "Ich schaue mir das Foto an.",
                "Ich schaue mir das Foto an."
              ),
              wertung: "unpassend",
              rueckmeldung: drei(
                "Manchmal stehlen Fremde das Konto von einem Freund. Dann schickt dieses Konto komische Links an alle. Besser: erst nachfragen. Den Link tippst du nicht an.",
                "Selbst gespeicherte Kontakte können übernommen (gehackt) sein und automatisch Links verschicken. Öffne den unerwarteten Link deshalb nicht ohne Nachfrage.",
                "Auch übernommene Konten bekannter Personen versenden manipulierte Links. Öffne solche unerwarteten Nachrichten nicht, bevor du über einen anderen Weg nachgefragt hast."
              )
            },
            {
              text: drei(
                "Ich öffne den Link erst nicht.",
                "Ich tippe den Link nicht an.",
                "Ich öffne diesen Link nicht."
              ),
              wertung: "auchMoeglich",
              rueckmeldung: drei(
                "So kommst du auf keine falsche Seite. Du kannst Timo später anrufen und warnen.",
                "So schützt du dich vor einer falschen Seite. Später kannst du Timo telefonisch Bescheid geben.",
                "Damit schützt du deine Daten zuverlässig. Falls möglich, kannst du Timo telefonisch oder persönlich warnen."
              )
            },
            {
              text: drei(
                "Ich rufe Timo direkt an.",
                "Ich rufe Timo selbst kurz an.",
                "Ich rufe Timo selbst kurz an."
              ),
              wertung: "passend",
              rueckmeldung: drei(
                "Du rufst Timo über seine bekannte Nummer an und fragst nach. Bis dahin bleibt der Link zu. Aber denk daran: Auch ein Anruf ist kein sicherer Beweis – gib am Telefon keine Codes weiter.",
                "Mit einem Rückruf über Timos bekannte Nummer kannst du nachfragen, ob die Nachricht von ihm stammt – der Link bleibt bis dahin geschlossen. Bedenke aber: Auch Telefonnummern können gefälscht sein; ein Anruf ersetzt kein gesundes Misstrauen.",
                "Ein Rückruf über Timos bereits bekannte Nummer hilft zu klären, ob die Nachricht tatsächlich von ihm stammt – der Link bleibt bis dahin geschlossen. Ein Anruf ist dennoch kein sicherer Beweis."
              )
            }
          ]
        },
        nachFehler: { vorbild: "s3-vorbild" }
      },
      {
        id: "s6-uebung",
        art: "uebung",
        handy: [
          {
            typ: "chat",
            navigierbar: "wa2",
            startAnsicht: "chat",
            von: drei("Paket-Meldung", "Paket-Info", "Paket-Benachrichtigung"),
            piktogramm: "paket",
            text: drei(
              "Ihr Paket liegt bereit. Adresse hier senden: paket-24.xyz",
              "Ihre Sendung liegt bereit. Bitte hier Adresse bestätigen: paket-24.xyz",
              "Ihre Sendung wartet auf Zustellung. Bitte Adresse hier bestätigen: paket-24.xyz"
            ),
            knoepfe: [
              { id: "linkPruefen", text: "Link prüfen" },
              { id: "linkTippen", text: "Link antippen" },
              { id: "linkNichtTippen", text: "Nicht antippen" },
              { id: "appOeffnen", text: "App selbst öffnen" }
            ]
          }
        ],
        lernbereich: {
          etikett: "uebung",
          text: drei(
            "Diese Paket-Nachricht kommt unerwartet. Was machst du?",
            "Diese Paket-Nachricht erreicht dich unerwartet im Chat. Wie reagierst du?",
            "Du bekommst unerwartet eine Paket-Nachricht. Wie reagierst du?"
          ),
          hinweis: drei(
            "Hast du dieses Paket erwartet?",
            "Erwartest du diese Sendung über diesen Link?",
            "Erwartest du diese Sendung wirklich über diesen Link?"
          )
        },
        hilfe: {
          tipp: drei(
            "Kommt ein Paket zu dir? Öffne die Paket-App selbst. Tippe den Link nicht an.",
            "Erwartest du diese Sendung? Öffne die offizielle Paket-App selbst. So musst du den Link nicht antippen.",
            "Prüfe zuerst, ob du eine Sendung erwartest. Öffne dafür die offizielle Paket-App selbst, nicht den Link in der Nachricht."
          )
        },
        uebung: {
          handlungen: {
            linkPruefen: {
              wertung: "neutral",
              text: drei(
                "Die Adresse heißt paket-24.xyz. Echte Paket-Dienste nutzen ihre bekannte Adresse. Du kannst wieder zurückgehen.",
                "Die Adresse paket-24.xyz sieht ungewöhnlich aus. Prüfe die Sendung lieber in der offiziellen Paket-App.",
                "Die Internet-Adresse paket-24.xyz wirkt auffällig. Prüfe die Sendung stattdessen direkt in der offiziellen Paket-App."
              )
            },
            linkTippen: {
              wertung: "unpassend",
              text: drei(
                "Über so einen Link fragen Betrüger oft nach Namen, Adresse oder Bank-Daten. Der Link bleibt besser zu.",
                "Hinter solchen Links verbergen sich häufig gefälschte Webseiten, die deine Adresse oder Bankdaten verlangen. Öffne den Link besser nicht.",
                "Solche Links führen oft auf nachgemachte Seiten, die persönliche Daten oder Zahlungsinformationen abfragen. Besser ist es, den Link geschlossen zu lassen."
              )
            },
            linkNichtTippen: {
              wertung: "passend",
              text: drei(
                "Du öffnest den Link nicht. Öffne die Paket-App selbst. Dort kannst du nach deinem Paket sehen.",
                "Du öffnest den Link nicht. Ob ein Paket unterwegs ist, kannst du direkt in der Paket-App prüfen.",
                "Du öffnest den Link nicht. Prüfe direkt in der offiziellen Paket-App, ob eine Sendung für dich angekündigt ist."
              )
            },
            appOeffnen: {
              wertung: "auchMoeglich",
              text: drei(
                "Im Alltag öffnest du die Paket-App selbst. Dort steht, ob ein Paket zu dir kommt.",
                "Im Alltag öffnest du die offizielle Paket-App direkt selbst. Dort erkennst du sofort, ob tatsächlich ein Paket unterwegs ist.",
                "Im Alltag rufst du die offizielle Paket-App direkt selbst auf. So prüfst du verlässlich, ob tatsächlich eine Sendung angekündigt ist."
              )
            }
          },
          ende: "linkNichtTippen"
        },
        nachFehler: { vorbild: "s3-vorbild" }
      },
      {
        id: "s7-neu",
        art: "entscheidung",
        handy: [
          {
            typ: "chat",
            von: ausflugNachricht.von,
            text: ausflugNachricht.text
          }
        ],
        lernbereich: {
          text: einstiegText,
          texte: [
            drei(
              "Du wartest auf Nachrichten zum Ausflug. Diese Nachricht kommt von einer fremden Nummer.",
              "Du erwartest Informationen zum Ausflug. Die Nachricht kommt aber von einer unbekannten Nummer.",
              "Du erwartest Informationen zum Ausflug, doch diese Nachricht kommt von einer unbekannten Nummer."
            )
          ]
        },
        aufgabe: {
          frage: drei(
            "Was machst du?",
            "Was machst du?",
            "Wie prüfst du sie?"
          ),
          antworten: [
            {
              text: drei(
                "Ich öffne den Link nicht. Ich hole mir Hilfe.",
                "Ich öffne den Link nicht und prüfe mit einer vertrauten Person.",
                "Ich öffne den Link nicht und prüfe die Nachricht mit einer vertrauten Person."
              ),
              wertung: "auchMoeglich",
              rueckmeldung: nsf
                ? jeAntwort(nsf, "feedbackAuch", 0)
                : drei(
                    "Du öffnest den Link nicht. Prüfe mit einer vertrauten Person beim Freizeit-Treff.",
                    "Du öffnest den Link nicht und prüfst die Nachricht mit einer vertrauten Person beim Freizeit-Treff.",
                    "Du öffnest den Link nicht. Mit einer vertrauten Person kannst du über den bekannten Kontakt beim Freizeit-Treff nachfragen."
                  )
            },
            {
              text: drei(
                "Ich rufe die bekannte Nummer direkt an.",
                "Ich rufe den Freizeit-Treff über die bekannte Nummer an.",
                "Ich rufe den Freizeit-Treff über die bekannte Nummer an."
              ),
              wertung: "passend",
              rueckmeldung: nsf
                ? je(nsf, "feedbackCorrect")
                : drei(
                    "Du prüfst beim Freizeit-Treff. Du nutzt dafür die bekannte Nummer. Du öffnest den Link aus der Nachricht nicht.",
                    "Du prüfst die Nachricht beim Freizeit-Treff über den dir bekannten Kontakt. Dafür brauchst du den unbekannten Link nicht.",
                    "Du fragst beim Freizeit-Treff über den bekannten Kontakt nach. Den Link aus der unbekannten Nachricht brauchst du dafür nicht zu öffnen."
                  )
            },
            {
              text: drei(
                "Ich tippe auf den Link für mein Geld.",
                "Ich öffne den Link, weil ich mein Geld bald zurück will.",
                "Ich öffne den Link für eine möglichst schnelle Auszahlung."
              ),
              wertung: "unpassend",
              rueckmeldung: nsf
                ? jeAntwort(nsf, "feedbackWrong", 2)
                : drei(
                    "Du weißt noch nicht: Wer schreibt dir? Prüfe erst beim Freizeit-Treff.",
                    "Die unbekannte Nummer ist noch nicht geprüft. Frage beim Freizeit-Treff nach, bevor du einen Link öffnest.",
                    "Der Absender ist noch nicht geprüft. Frage über den bekannten Kontakt nach, bevor du einen Link öffnest."
                  )
            }
          ]
        },
        ...(nf && nf.hinweis ? { hilfe: { tipp: je(nsf, "hinweis") } } : {}),
        nachFehler: { vorbild: "s3-vorbild" }
      },
      {
        id: "s8-erinnern",
        art: "erinnern",
        handy: [
          {
            typ: "notiz",
            satz: drei(
              "Mein Check bei Links in Nachrichten",
              "Mein Check bei Links in Nachrichten",
              "Mein Prüfplan bei Links in Nachrichten"
            ),
            texte: [
              drei(
                "1. Habe ich diesen Link erwartet?",
                "1. Habe ich diese Nachricht mit Link erwartet?",
                "1. Ist dieser Link wirklich erwartet und abgesprochen?"
              ),
              drei(
                "2. Nein? Dann bleibt der Link zu.",
                "2. Nein? Dann bleibt der Link konsequent geschlossen.",
                "2. Bei Zweifeln: Den Link konsequent geschlossen lassen."
              ),
              drei(
                "3. Ich öffne die echte App selbst. Oder ich rufe an.",
                "3. Selbst nachsehen: offizielle App öffnen oder bekannte Nummer anrufen.",
                "3. Direkt selbst über die offizielle App oder bekannte Nummer prüfen."
              )
            ]
          }
        ],
        lernbereich: {
          text: drei(
            "Du hast jetzt geübt. So erkennst du Links in Nachrichten sicher.",
            "Du hast jetzt geübt, unerwartete Links von abgesprochenen Links zu unterscheiden und selbst sicher zu prüfen.",
            "Du hast nun eingeübt, unerwartete Links zuverlässig zu erkennen und auf sicheren, direkten Wegen nachzuprüfen."
          ),
          regel: true
        },
        rueckblick: {
          schritt: "s1-erleben",
          gewaehlt: drei(
            "Am Anfang hast du gewählt: {antwort}. Jetzt weißt du noch genauer: Unerwartete Links bleiben zu.",
            "Zu Beginn hast du gewählt: „{antwort}“. Jetzt hast du geübt, warum unerwartete Links zu bleiben und wie du selbst nachschaust.",
            "Zu Beginn hattest du gewählt: „{antwort}“. Jetzt kennst du die Gründe und weißt, wie du Informationen selbstbestimmt überprüfst."
          ),
          unsicher: drei(
            "Am Anfang warst du noch unsicher. Jetzt kennst du deinen sicheren Weg bei Links.",
            "Zu Beginn warst du noch unsicher. Jetzt weißt du genau, woran du einen unerwarteten Link erkennst und wie du selbst handelst.",
            "Zu Beginn warst du noch unsicher. Nun hast du einen klaren, verlässlichen Prüfweg für Links im Alltag."
          )
        }
      },
      {
        id: "s9-transfer",
        art: "transfer",
        handy: [
          {
            typ: "notiz",
            satz: drei(
              "Mein sicherer Weg ohne Link",
              "Mein sicherer Weg ohne Link",
              "Mein direkter Weg ohne Link"
            ),
            texte: [
              drei(
                "Öffne wichtige Apps lieber direkt auf deinem Handy.",
                "Wichtige Apps wie Paket-Dienst oder Bank direkt selbst über den Startbildschirm öffnen.",
                "Wichtige Dienste wie Paketdienste oder Banking direkt über eigene App oder Lesezeichen öffnen."
              ),
              drei(
                "Wichtige Telefon-Nummern speichere ich in meinen Kontakten.",
                "Wichtige Telefonnummern von Kontakten, Bank oder Stellen vorab im Adressbuch speichern.",
                "Wichtige Rufnummern bekannter Kontakte und Stellen vorab im Adressbuch ablegen."
              )
            ]
          }
        ],
        lernbereich: {
          text: drei(
            [
              "Wo liegt deine echte Paket-App? Schau das in Ruhe nach. So findest du sie schnell ohne Link.",
              "Du musst das nicht heute machen. Du entscheidest selbst."
            ],
            [
              "Wenn du möchtest, schau in Ruhe nach, wo auf deinem Startbildschirm die offizielle Paket-App liegt oder welche wichtige Nummer du speichern willst.",
              "Ob und wann du das tust, entscheidest du ganz selbst."
            ],
            [
              "Wenn du möchtest, prüfe gelegentlich in Ruhe, wo deine wichtigen offiziellen Apps liegen, damit du im Alltag nicht erst auf Nachrichten-Links tippen musst.",
              "Ob und wann du dies umsetzt, liegt allein bei dir."
            ]
          ),
          aufklappen: {
            titel: "istPassiert",
            liste: drei(
              [
                "Hast du schon auf den Link getippt? Schließe die Seite sofort.",
                "Gib dort keine Daten ein.",
                "Hast du ein Passwort eingegeben? Ändere das Passwort sofort auf der echten Seite. Ändere es auch bei anderen Konten mit demselben Passwort.",
                "Hast du Bank-Daten eingegeben? Ruf sofort deine Bank an. Die Nummer steht auf deiner Bank-Karte.",
                "Du kannst auch den Sperr-Notruf 116 116 anrufen. Dort sperrst du deine Bank-Karte. Vom Handy kann der Anruf etwas kosten.",
                "Nicht jede Bank sperrt dort auch Kredit-Karten oder Online-Banking. Ruf im Zweifel direkt deine Bank an.",
                "Ist Geld abgebucht oder ein Schaden entstanden? Dann erstatte Anzeige bei der Polizei.",
                "Du kannst dir dabei helfen lassen. Das ist nicht deine Schuld."
              ],
              [
                "Falls du schon auf den Link getippt hast: Schließe die Seite sofort und gib keine Daten ein.",
                "Wenn du ein Passwort eingegeben hast: Ändere es sofort direkt in der echten App oder auf der offiziellen Webseite – und überall, wo du dasselbe Passwort nutzt.",
                "Wenn du Bankdaten eingegeben hast: Rufe sofort deine Bank über die Nummer auf deiner Bankkarte an.",
                "Alternativ kannst du den Sperr-Notruf 116 116 anrufen, um deine girocard zu sperren. Aus dem Mobilfunknetz können dafür Kosten anfallen.",
                "Kreditkarten und Online-Banking sind nicht bei jeder Bank über die 116 116 sperrbar – rufe im Zweifel direkt deine Bank an.",
                "Wenn Geld abgebucht wurde oder ein Schaden entstanden ist, erstatte Anzeige bei der Polizei.",
                "Hole dir gern Unterstützung. So ein Vorfall ist nicht deine Schuld."
              ],
              [
                "Falls du den Link bereits geöffnet hast: Schließe das Fenster umgehend und gib keine weiteren Daten ein.",
                "Falls ein Passwort eingegeben wurde: Ändere es sofort direkt über die offizielle App oder Webseite sowie bei allen weiteren Diensten, die dasselbe Passwort nutzen.",
                "Falls Zahlungs- oder Kontodaten übertragen wurden: Kontaktiere sofort deine Bank über die Nummer auf deiner Karte.",
                "Über den Sperr-Notruf 116 116 lassen sich die meisten girocards rund um die Uhr sperren; aus dem Mobilfunknetz können Gebühren anfallen.",
                "Da Kreditkarten und Online-Banking nicht bei allen Instituten über die 116 116 sperrbar sind, kontaktiere im Zweifel direkt deine Bank.",
                "Erstatte bei finanziellem Schaden oder Datenmissbrauch Anzeige bei der Polizei.",
                "Du kannst dir dabei Unterstützung holen – ein solcher Vorfall ist nicht deine Schuld."
              ]
            )
          }
        }
      }
    ];

    return {
      format: "lernhandy-1",
      id: "wa2",
      titel: "Links in Nachrichten",
      szene: "nachricht-link-v201",
      regel: "links",
      quelle: "docs/topics.js, docs/content-de.js, docs/uebungen-de.js, docs/regeln-de.js, docs/szenarien-de.js (nur gelesen)",
      schritte
    };
  }

  /* KONS-Fertigstellung (06.12.2026): Gezielte fachliche Ergänzungen für die
     übrigen KURZWEGE (freiwilliger Aufgaben-Tipp in 3 Sprachstufen sowie sichtbare
     Handlungsfolge im Übungs-Handy). Bestehende Hinweise und Referenzwege (ds1, fb2,
     h2, ge1, wa2, be1) bleiben wortgleich erhalten. */
  const KURZWEG_ERGAENZUNGEN = {
    ds2: {
      hinweis: drei("Überlege: Wer soll dein privates Foto sehen?", "Überlege, ob Fremde dein privates Foto sehen sollen oder nur deine Freunde.", "Prüfe, welcher Personenkreis dein privates Foto sehen soll."),
      folgen: { "schalter-oeffentlich": { system: "Einstellung gespeichert: Nur Freunde sehen dein Foto." } }
    },
    wa3: {
      hinweis: drei("Ein Anmelde-Code ist geheim. Niemand braucht deinen Code.", "Ein Anmelde-Code schützt dein Konto. Gib ihn niemals weiter.", "Ein Registrierungscode dient allein dem Kontoschutz und wird niemals weitergegeben."),
      folgen: {
        codeBehalten: { system: "Du hast den Code nicht geschickt. Dein Konto bleibt geschützt." },
        freundAnrufen: { system: "Du rufst Ben über seine bekannte Nummer an. Der Code bleibt bei dir." },
        codeSenden: { du: "Hier ist der Code: 481-920", system: "Übungs-Chat: Du hast den Code gesendet. In echt ist dein Konto dann in Gefahr." }
      }
    },
    fb1: {
      hinweis: drei("Schaue auf die Einstellung: Öffentlich bedeutet alle Menschen im Internet.", "„Öffentlich“ bedeutet, dass jeder deinen Beitrag sehen kann. „Freunde“ schränkt das ein.", "Vergleiche „Öffentlich“ mit „Freunde“: Wer soll Zugriff auf dein Wohnzimmerfoto haben?"),
      folgen: { "schalter-fb-zielgruppe": { system: "Sichtbarkeit geändert: Nur deine Freunde sehen den Beitrag." } }
    },
    fb3: {
      hinweis: drei("Frage dich: Schreibt die Person wirklich so?", "Prüfe, ob die Bitte ungewöhnlich ist, bevor du auf einen Link tippst.", "Bei ungewöhnlichen Geldbitten oder Links immer zuerst auf anderem Weg nachfragen."),
      folgen: {
        nachfragen: { system: "Du fragst auf einem anderen Weg nach. Der Link bleibt zu." },
        linkNichtOeffnen: { system: "Der Link bleibt ungeöffnet. Du wartest erst ab." },
        linkKlicken: { system: "Übungs-Handy: Eine fremde Webseite geht auf und fragt nach Daten." }
      }
    },
    ig1: {
      hinweis: drei("Ein privates Konto schützt deine Fotos vor fremden Menschen.", "Mit einem privaten Konto bestimmst du selbst, wer dir folgen darf.", "Ein privates Profil begrenzt die Sichtbarkeit deiner Beiträge auf bestätigte Follower."),
      folgen: { kontoPrivat: { system: "Dein Konto in der Foto-App ist jetzt privat." } }
    },
    ig2: {
      hinweis: drei("Jede Person darf selbst über Fotos von sich entscheiden.", "Wenn jemand nicht auf einem Foto im Internet sein möchte, zählt das Nein.", "Das Recht am eigenen Bild gilt immer: Ein Nein wird respektiert."),
      folgen: {
        respektieren: { system: "Du postest das Foto nicht. Das Nein wird geachtet." },
        trotzdem: { system: "Übungs-Handy: Das Foto ist jetzt ohne Erlaubnis sichtbar." }
      }
    },
    yt1: {
      hinweis: drei("Ein Video allein ist noch kein Beweis. Prüfe eine zweite Quelle.", "Vergleiche starke Behauptungen immer mit einer bekannten, verlässlichen Quelle.", "Prüfe Behauptungen aus Videos anhand einer unabhängigen, seriösen Quelle."),
      folgen: {
        quelleSuchen: { system: "Du suchst eine zweite verlässliche Quelle zum Thema." },
        allesGlauben: { system: "Übungs-Handy: Du übernimmst die Behauptung ungeprüft." }
      }
    },
    yt2: {
      hinweis: drei("Du musst nichts kaufen. Werbung darfst du einfach überspringen.", "Werbung will etwas verkaufen. Du kannst sie überspringen oder später in Ruhe vergleichen.", "Erkenne werbliche Inhalte als Kaufanreiz und entscheide frei ohne Zeitdruck."),
      folgen: {
        ueberspringen: { system: "Werbung übersprungen. Dein Video läuft weiter." },
        inRuheVergleichen: { system: "Du schließt die Werbung und vergleichst später in Ruhe." }
      }
    },
    yt3: {
      hinweis: drei("Ohne Autoplay stoppt die Video-App nach dem Video. Du bestimmst selbst.", "Schaltest du Autoplay aus, stoppt die Video-App nach dem aktuellen Video.", "Ohne Autoplay endet die Wiedergabe nach dem Video und du entscheidest bewusst weiter."),
      folgen: { "schalter-autoplay": { system: "Autoplay ist jetzt aus. Das nächste Video startet nicht von allein." } }
    },
    sc1: {
      hinweis: drei("Andere können ein Bildschirm-Foto machen. Sende nur sichere Bilder.", "Auch im Bild-Chat lassen sich Bilder per Screenshot dauerhaft speichern.", "Verlasse dich nicht auf das automatische Verschwinden – Screenshots sind jederzeit möglich."),
      folgen: {
        bildNeuMachen: { system: "Du machst ein neues Foto ohne private Angaben." },
        einfachSenden: { system: "Übungs-Handy: Du hast das Foto gesendet. Andere können es speichern." }
      }
    },
    sc2: {
      hinweis: drei("Wenn du den Standort verbirgst, sehen andere ihn auf der Karte nicht.", "Die Standort-Einstellung verbirgt deinen aktuellen Standort auf der Karte.", "Verbirg deinen Standort auf der Karte, wenn du ihn nicht mit anderen teilen willst."),
      folgen: { geistermodus: { system: "Dein Standort ist jetzt verborgen." } }
    },
    sc3: {
      hinweis: drei("Du musst kein privates Bild schicken. Niemand darf dich zwingen.", "Bei Druck gilt: Du schickst kein Bild und darfst die Person blockieren oder Hilfe holen.", "Bei Druck auf private Bilder sofort Grenzen setzen – Ablehnen und Blockieren schützen dich."),
      folgen: {
        neinSagen: { du: "Nein, ich schicke kein Foto.", system: "Du hast klar Nein gesagt und kein Bild gesendet." },
        blockieren: { system: "Person blockiert. Sie kann dir nicht mehr schreiben." }
      }
    },
    tt1: {
      folgen: {
        gartenSuchen: { system: "Neue Suche gestartet: die Video-App zeigt dir jetzt Garten-Videos." },
        hundeSuchen: { system: "Neue Suche gestartet: die Video-App zeigt dir jetzt Hunde-Videos." }
      }
    },
    tt2: {
      hinweis: drei("Deine Gesundheit ist wichtiger als jeder Trend.", "Du musst bei gefährlichen Trends nicht mitmachen und kannst sie melden.", "Prüfe Trends auf Risiken – deine Sicherheit geht immer vor."),
      folgen: {
        nichtMitmachen: { system: "Du wischst weiter und machst bei dem gefährlichen Trend nicht mit." },
        trendMelden: { system: "Video gemeldet. Du machst bei dem Trend nicht mit." }
      }
    },
    tt3: {
      hinweis: drei("Ein Timer hilft dir, dein eigenes Ziel einzuhalten.", "Du entscheidest selbst, wie lange du schaust – eine Erinnerung unterstützt dich dabei.", "Nutze die Pausen-Erinnerung oder einen Timer als freiwillige Hilfe für dein eigenes Limit."),
      folgen: { pauseTimer: { system: "Pausen-Erinnerung eingestellt. Dein Handy erinnert dich rechtzeitig." } }
    },
    h1: {
      hinweis: drei("Bleib ruhig. Oft fehlt nur das Internet oder das WLAN.", "Prüfe bei technischen Störungen zuerst in Ruhe die Internetverbindung.", "Kläre bei Sendeproblemen zunächst die Grundursache wie Netz oder WLAN."),
      folgen: {
        technikPruefen: { system: "WLAN geprüft: Verbindung wieder da, die Nachricht kann jetzt raus." },
        panik: { system: "Übungs-Handy: Die Meldung ist zu. Das Problem ist noch da." }
      }
    },
    h3: {
      hinweis: drei("112 gilt für Feuerwehr und Rettung. 110 gilt für die Polizei.", "Speichere wichtige Nummern an einem gut auffindbaren Ort oder sprich sie mit jemandem durch.", "Wichtige Notruf- und Kontaktnummern griffbereit zu haben gibt im Ernstfall Orientierung."),
      folgen: {
        speichern: { system: "Wichtige Nummern sind gespeichert und schnell zu finden." },
        vertrauensperson: { system: "Du sprichst die Nummern gemeinsam mit einer Person durch." }
      }
    },
    ki1: {
      hinweis: drei("Ein Chatbot ist ein Computer-Programm. Es ist kein Mensch.", "Chatbots wirken freundlich, sind aber Programme ohne eigene Gefühle.", "Ein KI-Chatbot erzeugt Antworten rechnerisch und ist keine reale Person."),
      folgen: {
        programmErkennen: { system: "Du schreibst mit einem Computer-Programm." },
        nachfragenObMensch: { system: "Du fragst nach und behältst im Blick: Das ist ein Programm." },
        menschGlauben: { system: "Übungs-Handy: Ein Programm kann kein echter Freund sein." }
      }
    },
    ki2: {
      hinweis: drei("KI kann Fehler machen. Prüfe wichtige Antworten noch einmal.", "Besonders bei Gesundheit, Geld oder wichtigen Fakten immer eine zweite Quelle prüfen.", "KI-Antworten können ungenau oder erfunden sein – prüfe wichtige Fakten unabhängig."),
      folgen: {
        quellePruefen: { system: "Du prüfst die KI-Antwort anhand einer verlässlichen Quelle." },
        blindGlauben: { system: "Übungs-Handy: Ungeprüfte KI-Antworten können Fehler enthalten." }
      }
    },
    ki3: {
      hinweis: drei("Bei Druck am Telefon darfst du sofort auflegen. Auch bekannte Stimmen können gefälscht sein.", "Lege bei Geld- oder Schockanrufen auf und rufe die Person selbst über ihre bekannte Nummer an.", "Beende Druck-Anrufe sofort und verifiziere die Situation selbstständig über bekannte Nummern."),
      folgen: { auflegen: { system: "Anruf beendet. Du kannst die echte Person jetzt in Ruhe selbst anrufen." } }
    },
    fn1: {
      hinweis: drei("Prüfe erst: Steht das auch in bekannten Nachrichten?", "Teile überraschende Meldungen erst, wenn du sie bei verlässlichen Nachrichten geprüft hast.", "Verifiziere spektakuläre Meldungen vor dem Weiterleiten über etablierte Nachrichtenquellen."),
      folgen: {
        nachrichtenPruefen: { system: "Du schaust in bekannten Nachrichten nach, bevor du etwas teilst." },
        familieFragen: { system: "Du fragst zuerst nach, statt die Meldung sofort weiterzuleiten." },
        weiterleiten: { system: "Übungs-Handy: Die ungeprüfte Nachricht wurde weitergeleitet." }
      }
    },
    fn2: {
      hinweis: drei("Eine Nachricht macht dir Angst? Erst stoppen. Dann bei echten Stellen prüfen.", "Bei Warnungen, die Hektik auslösen, lieber direkt bei Polizei oder offiziellen Stellen nachsehen.", "Prüfe alarmierende Warnketten direkt über offizielle Stellen statt sie ungeprüft zu teilen."),
      folgen: {
        polizeiPruefen: { system: "Die Meldungen auf der offiziellen Seite bestätigen diese Warnung nicht." },
        panikMachen: { system: "Übungs-Handy: Die ungeprüfte Warnung verbreitet unnötig Angst." }
      }
    },
    fn3: {
      hinweis: drei("Du musst eine falsche Nachricht nicht weiterleiten. Du kannst sie ruhig klären.", "Leite Falschmeldungen nicht weiter – oder weise die Gruppe ruhig darauf hin.", "Stoppe die Verbreitung von Falschmeldungen durch Nicht-Teilen oder einen sachlichen Hinweis."),
      folgen: {
        richtigstellen: { du: "Heute fährt der Bus. Das sagt die aktuelle Auskunft.", system: "Du hast die Gruppe mit der aktuellen Auskunft informiert." },
        nichtSenden: { system: "Du schickst die falsche Nachricht nicht weiter." }
      }
    },
    be2: {
      hinweis: drei("Für einen echten Gewinn musst du niemals vorher Geld bezahlen.", "Wenn du für einen angeblichen Gewinn vorab zahlen sollst, ist es ein Trick.", "Vorauszahlungen für angebliche Gewinne sind ein typisches Betrugsmerkmal."),
      folgen: {
        nichtZahlen: { system: "Du zahlst nichts und löschst die Gewinn-Nachricht." },
        vertrauenspersonFragen: { system: "Du zahlst nicht und besprichst die Nachricht in Ruhe mit jemandem." },
        zahlen: { system: "Übungs-Handy: Du hast in der Übung bezahlt. Ein echter Gewinn kommt nicht." }
      }
    },
    be3: {
      hinweis: drei("Tippe nicht auf Links in einer Mahnung. Öffne die Seite lieber selbst.", "Prüfe überraschende Mahnungen direkt über die bekannte Website oder Hotline – nicht über den Mail-Link.", "Klicke keine Links in unerwarteten Mahnungen an; prüfe dein Konto direkt über den offiziellen Zugang."),
      folgen: {
        selbstOeffnen: { system: "Du öffnest dein Konto direkt selbst. Dort liegt keine offene Rechnung vor." },
        linkKlicken: { system: "Übungs-Handy: Der Link führt auf eine nachgemachte Zahlungsseite." }
      }
    },
    ek1: {
      hinweis: drei("Ein seriöser Shop hat ein Impressum mit Name und Adresse.", "Prüfe Impressum, Adresse und Kontakt, bevor du etwas bestellst.", "Kontrolliere Impressum, vollständige Anschrift und seriöse Zahlungsarten vor dem Kauf."),
      folgen: {
        impressumSuchen: { system: "Du prüfst das Impressum: Adresse und Kontakt fehlen – gut, dass du nachgesehen hast." },
        nichtKaufen: { system: "Du bestellst hier nicht und schützt dein Geld." }
      }
    },
    ek2: {
      hinweis: drei("Bei Rechnung zahlst du später. Zuerst kommt die Ware an.", "Kauf auf Rechnung oder bekannte Dienste mit Käuferschutz sind sicherer als Vorkasse.", "Wähle Zahlungsarten mit Käuferschutz oder Rechnung statt ungesicherter Vorkasse."),
      folgen: {
        rechnungWaehlen: { system: "Zahlungsart „Auf Rechnung“ gewählt. Du zahlst erst nach Erhalt der Ware." },
        vorkasseWaehlen: { system: "Übungs-Handy: Bei Vorkasse ist das Geld vor der Lieferung weg." }
      }
    },
    ek3: {
      folgen: {
        shopSchreiben: { du: "Hallo, meine Bestellung #4821 ist noch nicht angekommen. Wann wird sie geliefert?", system: "Nachricht an den Shop im Übungs-Handy gesendet." },
        personFragen: { system: "Du holst dir in Ruhe Unterstützung beim Schreiben an den Shop." },
        aufgeben: { system: "Übungs-Handy: Du musst nicht sofort aufgeben – Nachfragen lohnt sich." }
      }
    }
  };

  function kurzLernweg(Q, A) {
    if (A.id === "be1" && typeof be1Lernweg === "function") {
      const B = Q.LERNEINHEIT_BE1 || (typeof LERNEINHEIT_BE1 !== "undefined" ? LERNEINHEIT_BE1 : null);
      if (B) {
        const weg = be1Lernweg(B);
        const start = weg.schritte[0];
        return { ...weg, titel: A.name, schritte: [
          ...weg.schritte,
          { id: "s0-lage", art: "situation", handy: start.handy, lernbereich: start.lernbereich }
        ] };
      }
    }
    if (A.id === "ge1" && typeof ge1Lernweg === "function") {
      return { ...ge1Lernweg(Q), titel: A.name };
    }
    if (A.id === "wa2") {
      return { ...wa2Lernweg(Q), titel: A.name };
    }
    if (A.lagen && Q && Q.lage && A.lagen[Q.lage]) {
      A = Object.assign({}, A, A.lagen[Q.lage], { lageId: Q.lage });
    }

    const fehler = (m) => { throw new Error(`${A.id}: ${m}`); };
    const thema = (Q.topics || []).find((t) => t.id === A.thema) || fehler(`Thema „${A.thema}“ fehlt`);
    const lektion = (thema.einfachLessons || []).find((l) => l.title === A.lektion) || fehler(`Kurz-Lektion „${A.lektion}“ fehlt`);
    const lv = (Q.KURZ_VERSIONS && Q.KURZ_VERSIONS[A.thema] && Q.KURZ_VERSIONS[A.thema][A.lektion]) || {};
    const uebung = (Q.EXTRA_PRACTICE && Q.EXTRA_PRACTICE[A.thema] && Q.EXTRA_PRACTICE[A.thema].kurz && Q.EXTRA_PRACTICE[A.thema].kurz[A.lektion]) || lektion.practice || {};
    const uv = (Q.AUFGABEN_VERSIONS && Q.AUFGABEN_VERSIONS[A.thema] && Q.AUFGABEN_VERSIONS[A.thema][`${A.thema}/kurz/${A.lektion}`]) || {};
    const ns = (Q.ANWENDEN_ERGAENZUNGEN && Q.ANWENDEN_ERGAENZUNGEN[A.thema]) || {};
    const nf = A.anwenden ? ((ns.neueSituation || {}).fragen || []).find((f) => f.id === A.anwenden) : null;
    const nv = A.anwenden ? (ns.aufgabenVersionen || {})[A.anwenden] || {} : {};

    const absaetze = (liste) => liste ? liste.map((x) => typeof x === "string" ? x : x.text) : undefined;

    /* Darstellungsregel 2: Saubere Teilung vor dem letzten Fragesatz */
    const teilen = (q) => {
      const s = String(q || "").trim();
      const m = /^(.*[.!:?])\s+([^.!?:]+\?)$/.exec(s);
      if (m && m[1].trim() && m[2].trim()) return { lage: m[1].trim(), frage: m[2].trim() };
      const idx = Math.max(s.lastIndexOf(". "), s.lastIndexOf("! "), s.lastIndexOf("? "));
      if (idx !== -1) {
        return { lage: s.slice(0, idx + 1).trim(), frage: s.slice(idx + 2).trim() };
      }
      return { lage: "", frage: s };
    };

    const teil = (f, welches) => drei(...STUFEN.map((s) => f[s] && teilen(f[s].question)[welches]));

    const aufgabe = (f) => {
      const frageRaw = teil(f, "frage");
      const saubereFrage = drei(
        ...STUFEN.map((st) => {
          const val = frageRaw[st] || "";
          const m = /([^.!?:]+[?][“"']?)$/.exec(val);
          return m ? m[1].trim() : val;
        })
      );
      const answers = f.leicht && f.leicht.answers ? f.leicht.answers : [];
      return {
        frage: saubereFrage,
        antworten: answers.map((_, n) => {
          const passend = n === (f.leicht ? f.leicht.correctIndex : 0);
          const auch = (f.leicht && f.leicht.auchMoeglich || []).includes(n);
          return {
            text: je(f, "answers", n),
            wertung: passend ? "passend" : auch ? "auchMoeglich" : "unpassend",
            rueckmeldung: passend ? je(f, "feedbackCorrect") : auch ? jeAntwort(f, "feedbackAuch", n) : jeAntwort(f, "feedbackWrong", n)
          };
        })
      };
    };

    const ausPostfach = (m) => m.channel === "SMS" ? { typ: "sms", text: m.text } : m.channel === "E-Mail" ? { typ: "email", text: m.text } : { typ: "chat", von: m.from, text: m.text };
    const post = A.postfach ? (Q.TRAINING_INBOX || []).find((m) => m.isTrick && [`Das ist der ${A.postfach}.`, `Das ist ein ${A.postfach}.`].some((a) => (m.explanation || "").startsWith(a))) : null;

    const regel = Object.prototype.hasOwnProperty.call(A, "regel")
      ? A.regel
      : Object.keys(Q.REGEL_SAETZE || {}).find((r) => r !== "keine" && (Q.REGEL_SAETZE[r] || []).includes(lektion.remember));
    const ue = { leicht: uebung, einfach: uv.einfach, standard: uv.standard };
    const merk = A.merksatz || drei(lektion.remember || "Prüfe vor dem Handeln.", (lv.einfach && lv.einfach.remember) || lektion.remember || "Prüfe vor dem Handeln.", (lv.standard && lv.standard.remember) || lektion.remember || "Prüfe vor dem Handeln.");

    const handySit = post ? [ausPostfach(post)] : A.handySituation || [];
    const sitText = A.situationText || drei(lektion.text, absaetze(lv.einfach && lv.einfach.text), absaetze(lv.standard && lv.standard.text));
    const schritte = [
      {
        id: "s1", art: "situation", handy: handySit,
        ...(A.szene ? { szene: A.szene } : {}),
        lernbereich: { text: sitText }
      }
    ];

    const vorbild = (A.vorbildText || lektion.vorbild) ? {
        id: "s2", art: "vorbild", handy: A.handyVorbild || handySit,
        lernbereich: {
          etikett: (A.vorbildWer || lektion.vorbildWer || "Tilda").toLowerCase(),
          text: A.vorbildText || drei(lektion.vorbild, lv.einfach && lv.einfach.vorbild, lv.standard && lv.standard.vorbild)
        }
    } : null;
    if (vorbild && A.id !== "h3") schritte.push(vorbild);

    schritte.push({
      id: "s3", art: "merksatz",
      handy: [{ typ: "notiz", satz: merk }],
      lernbereich: { text: merk, regel: !!regel }
    });

    if (A.begleitetSchritt) {
      schritte.push(Object.assign({}, A.begleitetSchritt));
    }

    if (A.interaktivUebung) {
      const erg = KURZWEG_ERGAENZUNGEN[A.id] || null;
      const uebungRaw = A.interaktivUebung.uebung;
      let uebungFinal = uebungRaw;
      if (erg && erg.folgen && uebungRaw && uebungRaw.handlungen) {
        const neueHandlungen = {};
        for (const [hk, hv] of Object.entries(uebungRaw.handlungen)) {
          neueHandlungen[hk] = (hv && !hv.folge && erg.folgen[hk])
            ? Object.assign({}, hv, { folge: erg.folgen[hk] })
            : hv;
        }
        uebungFinal = Object.assign({}, uebungRaw, { handlungen: neueHandlungen });
      }
      const hintMehrereWege = A.interaktivUebung.mehrereWege ? drei("Hier gibt es mehrere gute Wege.", "Hier gibt es mehrere gute Wege.", "Hier gibt es mehrere gute Wege.") : null;
      schritte.push({
        id: "s4", art: "uebung",
        ...(A.grad ? { grad: A.grad } : {}),
        handy: (A.handyUebung || A.handySituation).map((el, i, liste) => i === liste.length - 1 ? bedienwegElement(el, BEDIENWEGE[A.id]) : el),
        lernbereich: {
          etikett: "uebung",
          text: A.interaktivUebung.aufgabe || drei("Übe jetzt selbst im Smartphone.", "Probiere die Handlung jetzt im Übungs-Handy aus.", "Führe die Handlung eigenständig im simulierten Smartphone durch."),
          ...(hintMehrereWege ? { texte: [hintMehrereWege] } : {}),
          hinweis: A.interaktivUebung.hinweis || (erg && erg.hinweis) || undefined
        },
        uebung: uebungFinal
      });
    }

    /* WA3: Die interaktive Code-Entscheidung genügt; die neue Anwendung bleibt erhalten. */
    if (uebung && uebung.question && (!A.interaktivUebung || nf || A.uebungsfrage) && A.id !== "wa3") {
      schritte.push({
        id: A.interaktivUebung ? "s5" : "s4", art: "entscheidung",
        handy: A.handyUebung || handySit,
        lernbereich: { text: teil(ue, "lage") || drei("Überlege gut.", "Entscheide überlegt.", "Treffe deine Entscheidung.") },
        aufgabe: aufgabe(ue),
        merken: je(ue, "remember")
      });
    }

    if (nf) {
      const nsf = { leicht: nf, einfach: nv.einfach, standard: nv.standard };
      const inhalt = (ns.neueSituation && ns.neueSituation.inhalt) || [];
      const hinweise = inhalt.filter((el) => el.typ === "hinweis").map((el) => el.text);
      schritte.push({
        id: A.id === "wa3" ? "s5" : `s${schritte.length + 1}`, art: "entscheidung",
        handy: inhalt.filter((el) => el.typ === "nachricht").map((el) => ({ typ: "chat", von: el.von, text: el.text })),
        lernbereich: { text: ns.neueSituation.einstieg, texte: [...hinweise, teil(nsf, "lage")] },
        aufgabe: aufgabe(nsf),
        ...(nf.hinweis ? { hilfe: { tipp: je(nsf, "hinweis") } } : {}),
        merken: je(nsf, "remember")
      });
    }

    /* Transfer / Alltags-Auftrag mit freiwilliger Alltagswahl (V159-Referenzmuster, ohne Speicherung) */
    if (thema.transfer || A.transfer) {
      const tv = thema.versions || {};
      /* L9 (28.11.2026): Ein Lernweg darf einen eigenen Satz „Eine Sache für heute“ tragen (A.transfer).
         Ohne eigenen Satz gilt wie bisher der Satz des Themas. */
      const transferText = A.transfer || drei(thema.transfer, tv.einfach && tv.einfach.transfer, tv.standard && tv.standard.transfer);
      schritte.push({
        id: "auftrag", art: "transfer",
        handy: [{ typ: "notiz", satz: drei("Deine Aufgabe für heute", "Dein Auftrag für heute", "Praxistransfer"), texte: [transferText] }],
        lernbereich: { text: transferText },
        alltagswahl: A.alltagswahl || {
          titel: "Eine Sache für heute",
          einleitung: drei(
            "Du kannst eine Sache wählen. Du musst nichts wählen.",
            "Wähle eine Sache aus, wenn du möchtest. Das ist freiwillig.",
            "Du kannst freiwillig wählen, wie du diesen Schritt im Alltag ausprobieren möchtest."
          ),
          gewaehlt: drei(
            "Gut gewählt. Du entscheidest selbst, wann du es ausprobierst.",
            "Das hast du dir ausgesucht. Du entscheidest selbst, wann es passt.",
            "Vorgemerkt für dich. Du entscheidest selbst, ob und wann du es umsetzt."
          ),
          optionen: [
            {
              id: "allein",
              titel: "Allein ausprobieren",
              text: drei(
                "Ich schaue mir das in Ruhe an meinem Handy an.",
                "Ich probiere das in Ruhe selbst an meinem Handy aus.",
                "Ich probiere den Schritt in Ruhe an meinem eigenen Gerät aus."
              )
            },
            {
              id: "zusammen",
              titel: "Mit jemandem zusammen",
              text: drei(
                "Ich schaue mir das mit einer Person zusammen an.",
                "Ich schaue mir das gemeinsam mit jemandem an.",
                "Ich gehe den Schritt gemeinsam mit einer anderen Person durch."
              )
            },
            {
              id: "merken",
              titel: "Erstmal nur merken",
              text: drei(
                "Ich merke mir den Satz für später. Heute mache ich nichts.",
                "Ich merke mir den Tipp für später und mache heute nichts weiter.",
                "Ich nehme den Gedanken mit und probiere ihn erst später aus."
              )
            }
          ]
        }
      });
    }

    if (!nf && ANWENDUNG_AUS_ANDEREM_KONTEXT[A.id]) {
      const id = ANWENDUNG_AUS_ANDEREM_KONTEXT[A.id];
      const quelle = Q.ANWENDEN_ERGAENZUNGEN[id.split("/")[0]];
      const basis = quelle.neueSituation.fragen.find(f => f.id === id);
      const fassungen = { leicht: basis, ...quelle.aufgabenVersionen[id] };
      const bild = ANWENDUNG_BILDSCHIRM[A.id](quelle.neueSituation.inhalt);
      schritte.push({ id: "anwendung", art: "entscheidung", handy: bild.handy,
        lernbereich: { text: quelle.neueSituation.einstieg, texte: [teil(fassungen, "lage"), ...(bild.texte || [])] },
        aufgabe: aufgabe(fassungen) });
    } else if (!nf && NEUE_LAGEN[A.id]) {
      schritte.push({ id: "anwendung", art: "entscheidung", handy: [{ typ: "notiz", satz: "Eine neue Situation" }], ...NEUE_LAGEN[A.id] });
    }

    if (A.id === "h3" && vorbild) schritte.push(vorbild);

    /* Orientierungsanker „Du übst: …“ für alle Schritte ohne eigenen Plan (V159-Referenzmuster) */
    schritte.forEach((sc) => {
      if (!sc.plan && A.name) sc.plan = A.name;
    });

    return {
      format: "lernhandy-1", id: A.id,
      titel: A.name,
      ...(A.szene ? { szene: A.szene } : {}),
      ...(regel ? { regel } : {}),
      quelle: "docs/topics.js, docs/content-de.js, docs/uebungen-de.js, docs/regeln-de.js (nur gelesen)",
      schritte
    };
  }

  /* Gemeinsamer Lernweg (GE1) */
  const GEMEINSAM = {
    ge1: {
      id: "ge1", name: "GE1 Fremde schreiben dir", titel: "Fremde schreiben dir", auftrag: "whatsapp",
      szene: "unbekannte-nachricht-v201",
      teile: [
        { thema: "whatsapp", lektion: "Unbekannte Nachrichten", schritte: ["s1", "s2", "s3", "s4"],
          handySituation: [{ typ: "chat", von: "Eine fremde Nummer", text: "Hallo, wie geht es dir?" }],
          handyUebung: [{ typ: "chat", von: "Eine fremde Nummer", text: "Hallo Kim, bist du das?" }] },
        { thema: "instagram", lektion: "Nachrichten von Unbekannten", schritte: ["s2", "s3", "s4", "s5"], anwenden: "instagram/neu/private-bilder-anfrage",
          handySituation: [{ typ: "chat", von: "Ein fremdes Profil", text: "Hallo, du siehst nett aus. Wo wohnst du?" }] },
        { thema: "tiktok", lektion: "Nachrichten auf TikTok", schritte: ["s2", "s4", "s5"], anwenden: "tiktok/neu/rezept-adresse",
          handySituation: [{ typ: "chat", von: "Jemand aus den Kommentaren", text: "Tolles Video. Wollen wir uns treffen?" }] }
      ]
    }
  };

  function gemeinsamerLernweg(Q, G) {
    if (G.id === "ge1" && typeof ge1Lernweg === "function") {
      return { ...ge1Lernweg(Q), titel: G.name };
    }
    const schritte = [];
    for (const teil of G.teile) {
      const thema = (Q.topics || []).find((t) => t.id === teil.thema);
      const lw = kurzLernweg(Q, {
        id: `${G.id}-${teil.thema}`, thema: teil.thema, lektion: teil.lektion, anwenden: teil.anwenden,
        handySituation: teil.handySituation, handyUebung: teil.handyUebung || teil.handySituation
      });
      for (const id of teil.schritte) {
        const s = lw.schritte.find((x) => x.id === id);
        if (s) {
          const lb = s.lernbereich.regel ? { ...s.lernbereich, regel: lw.regel } : s.lernbereich;
          schritte.push({ ...s, id: `${teil.thema}-${id}`, teil: thema ? thema.title : "", lernbereich: lb });
        }
      }
    }
    const a = (Q.topics || []).find((t) => t.id === G.auftrag);
    if (a) {
      const v = a.versions || {}, erster = G.teile.find((t) => t.thema === G.auftrag);
      schritte.push({
        id: "auftrag", art: "transfer", teil: a.title, handy: erster ? erster.handySituation : [],
        lernbereich: { text: { leicht: a.transfer, einfach: v.einfach && v.einfach.transfer, standard: v.standard && v.standard.transfer } }
      });
    }
    return {
      format: "lernhandy-1", id: G.id, titel: KURZWEGE[G.id]?.name || G.titel,
      szene: G.szene || "alex-tilda-unbekannt-innehalten-entwurf-v2",
      quelle: "docs/topics.js, docs/content-de.js, docs/uebungen-de.js (nur gelesen)", schritte
    };
  }

  if (typeof window !== "undefined") {
    window.KURZWEGE = KURZWEGE;
    window.GEMEINSAM = GEMEINSAM;
    window.kurzLernweg = kurzLernweg;
    window.gemeinsamerLernweg = gemeinsamerLernweg;
  }
  if (typeof globalThis !== "undefined") {
    globalThis.KURZWEGE = KURZWEGE;
    globalThis.GEMEINSAM = GEMEINSAM;
    globalThis.kurzLernweg = kurzLernweg;
    globalThis.gemeinsamerLernweg = gemeinsamerLernweg;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { KURZWEGE, GEMEINSAM, kurzLernweg, gemeinsamerLernweg };
  }
  global.KURZWEGE = KURZWEGE;
  global.GEMEINSAM = GEMEINSAM;
  global.kurzLernweg = kurzLernweg;
  global.gemeinsamerLernweg = gemeinsamerLernweg;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
