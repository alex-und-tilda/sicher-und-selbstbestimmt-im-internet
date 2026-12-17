/* =============================================================
   DEINE KARTE – die Regeln unter allen Themen (12, seit 28.09.2026: 13)
   -------------------------------------------------------------
   Stand 04.09.2026.

   WOZU
   Die Plattform hat 152 Merksätze in 12 Themen. Inhaltlich sind
   das immer wieder dieselben Regeln in anderen Worten: "Stress ist
   ein Warnzeichen" steht in 10 Themen, "Hilfe holen" in 10.
   Diese Datei macht die gemeinsame Ebene sichtbar – als etwas,
   das man sammelt.

   WIE MAN EINE REGEL SAMMELT
   - GEFUNDEN: Die Regel wird zum ersten Mal richtig angewendet.
     Nicht durch Lesen. Durch Tun (Übung, Quiz, Übungs-Handy).
   - SITZT:    Dieselbe Regel wird in einem ZWEITEN Thema
     wiedergefunden. Das ist der Transfer – der eigentliche Sinn.

   Am Ende druckt man EINE Karte mit den eigenen Regeln.
   Ohne Lernstand-Einwilligung lebt die Sammlung nur in dieser
   Sitzung (KDG, §14 CLAUDE.md). Deshalb ist das Drucken kein
   Extra, sondern der Kern: Gedrucktes bleibt.

   ZUORDNUNG (seit 25.09.2026 zweistufig)
   1. Feste Tabelle REGEL_SAETZE unten: jeder vorhandene Merksatz steht
      dort bei genau einer Regel – oder bei `keine`, wenn er Wissen ist
      und kein Verhalten (z. B. „14 Tage zurückgeben“). Grund: Die reine
      Stichwort-Suche lag bei rund jedem fünften Satz daneben („eile“
      traf „teilen“, „antworte“ traf „Antworten“, „Bild“ traf
      „Bilder können gefälscht sein“). Eine falsche Regel wäre später
      auch ein falscher Hinweis „Diese Regel kennst du schon aus …“.
   2. Nur was NICHT in der Tabelle steht (neue Sätze, Quizfragen), läuft
      über `muster`. Dort zählt die Reihenfolge: das erste Muster gewinnt.
   Gutgeschrieben wird immer der Satz in Leichter Sprache (Basistext),
   egal in welcher Sprachstufe gelernt wird – die Tabelle braucht also
   keine Fassungen je Stufe.
   Neuer Merksatz? In die Tabelle eintragen. pruefeRegelZuordnung()
   meldet Sätze ohne Tabellen-Eintrag.
   Geprüft am 04.09.2026: alle Sätze zugeordnet, und jede Regel ist
   in mindestens 2 Themen DURCH ÜBEN erreichbar (sonst könnte sie
   nie "sitzen" – ein Platz, der nie umklappt, wäre nur Frust).
   Deshalb gibt es keine eigene KI-Regel: "KI kann sich irren" war
   nur im Thema KI erreichbar. Die Botschaft steckt jetzt in
   "Nicht alles ist wahr. Auch KI irrt sich."
   Neue Merksätze greifen automatisch, wenn sie zu einem Muster
   passen. Prüfen mit: pruefeRegelZuordnung() in der Konsole.
   ============================================================= */

/* Paket C (26.09.2026, Entscheidung B): Jede Regel hat einen eigenen
   Merksatz und eine eigene Erklärung je Sprachstufe. kurz/was = Leichte
   Sprache (Basis), einfach/standard daneben. Vorher gab es nur die
   Leicht-Fassung, auch für Einfach und Alltag. Grundlage: Codex-Entwurf
   „Paket 1“ (25.09.2026), angepasst und freigegeben von der nutzenden
   Person (Regel-Namen_Vergleich_2026-09-26.md, außerhalb des Repos).
   Gespeichert wird weiter nur die id – gesammelte Regeln bleiben. */
const REGELN = [
  { id: "codes",     pikto: "pikto-key",
    kurz: "Ich gebe keine Passwörter oder geheimen Codes weiter.",
    was:  "Mit einem Passwort oder Code kommt jemand in dein Konto. Oder an dein Geld. Sag es niemandem. Schreib es auch nicht in eine Nachricht.",
    einfach:  { kurz: "Passwörter und geheime Codes gebe ich niemandem – auch nicht am Telefon.",
                was:  "Mit Passwörtern und Codes kommt man in dein Konto oder an dein Geld. Gib sie keiner anderen Person, auch wenn sie sagt: Ich bin von der Bank." },
    standard: { kurz: "Passwörter und Sicherheitscodes gebe ich nie weiter – egal, wer fragt.",
                was:  "Halte Anmelde- und Freigabecodes geheim. Teile sie weder in Nachrichten noch am Telefon – auch wenn die Anfrage scheinbar von einer vertrauten Person oder deiner Bank kommt." },
    muster: /code|pin\b|passwort|tan\b|geheim|doppelt sicher|bank fragt nie|anmeldung/i },

  { id: "links",     pikto: "pikto-link",
    kurz: "Ich tippe nicht auf fremde Links.",
    was:  "Ein Link führt zu einer Internet-Seite. Manche Links sind gefährlich. Auch Freunde können so einen Link schicken. Du bist unsicher? Dann tippe nicht drauf. Das gilt auch für QR-Codes.",
    einfach:  { kurz: "Auf Links in fremden Nachrichten tippe ich nicht.",
                was:  "Ein Link in einer fremden Nachricht kann auf eine gefälschte Seite führen. Auch Nachrichten von Freunden können so einen Link enthalten. Wenn du unsicher bist, tippe nicht darauf und frag lieber nach." },
    standard: { kurz: "Links in fremden oder verdächtigen Nachrichten tippe ich nicht an.",
                was:  "Ein vertrauter Absender macht einen Link nicht automatisch sicher. Prüfe eine unerwartete Aufforderung lieber über die App oder Seite, die du selbst aufrufst – oder hol dir Unterstützung. Das gilt auch für QR-Codes." },
    muster: /link|klick|antipp|scann|qr/i },

  { id: "selbst",    pikto: "pikto-phone",
    kurz: "Ich öffne die App selbst. Oder ich rufe eine bekannte Nummer an.",
    was:  "Eine Nachricht will etwas von dir. Öffne die App über das Zeichen auf deinem Handy. Oder nimm eine Nummer aus deinen eigenen Kontakten. Nimm keine Nummer aus der Nachricht.",
    einfach:  { kurz: "Ich öffne die App selbst oder rufe eine schon bekannte Nummer an.",
                was:  "Prüfe eine unerwartete Nachricht über einen Weg, den du selbst auswählst. Öffne zum Beispiel deine Bank-App oder ruf die Nummer auf deiner Bankkarte an." },
    standard: { kurz: "Ich öffne die App selbst oder rufe eine Nummer an, die ich schon kenne – nicht die aus der Nachricht.",
                was:  "Nutze weder den Link noch die Rückrufnummer aus der fraglichen Nachricht. Öffne die bereits eingerichtete App oder wähle eine Nummer, die du kennst oder selbst nachgeschlagen hast." },
    muster: /selbst öffn|eigene nummer|nummer.*(schon|karte)|app selbst|alte nummer|selbst zurück|lege ich auf|lege auf|rufe[^.]*selbst|bekannte nummer|neue nummer/i },

  { id: "geld",      pikto: "pikto-money",
    kurz: "Erst prüfen. Dann bezahlen.",
    was:  "Wofür sollst du bezahlen? Wer bekommt das Geld? Wie viel kostet alles zusammen? Kläre das zuerst. Für einen Gewinn zahlst du nie. Du kannst dir helfen lassen.",
    einfach:  { kurz: "Ich prüfe zuerst, wofür ich bezahle.",
                was:  "Kläre vor einer Zahlung den Grund, den Empfänger und alle Kosten. Für einen echten Gewinn musst du nichts bezahlen. Wenn etwas unklar ist, zahle noch nicht und hol dir Unterstützung." },
    standard: { kurz: "Bevor ich bezahle, prüfe ich: wofür, an wen und wie viel.",
                was:  "Prüfe, ob die Zahlung zu deinem Vorhaben passt und welche einmaligen oder laufenden Kosten entstehen. Echte Gewinne kosten nichts. Ist etwas unklar, gib die Zahlung noch nicht frei." },
    muster: /geld|zahl|gewinn|gebühr|bezahl|kauf|euro|vorkasse|rechnung|bestellt|kostenlos|impressum|zurückgeben|abo/i },

  { id: "druck",     pikto: "pikto-clock",
    kurz: "Druck oder Angst? Dann mache ich erst Stopp.",
    was:  "Eine Nachricht drängt dich. Oder sie macht dir Angst. Dann machst du erst Stopp. Du antwortest nicht sofort. Du sendest nichts. Du zahlst nichts. Du bestätigst nichts. Du darfst dir Zeit nehmen.",
    einfach:  { kurz: "Bei Druck oder Angst mache ich erst Stopp.",
                was:  "Wenn dich eine Nachricht drängt oder dir Angst macht, nimmst du dir Zeit. Du antwortest, sendest, zahlst oder bestätigst noch nichts. Erst prüfst du in Ruhe, was los ist." },
    standard: { kurz: "Bei Druck oder Angst halte ich an und prüfe in Ruhe.",
                was:  "Wenn eine Nachricht dich unter Druck setzt oder dir Angst macht, unterbrichst du erst einmal. Antworte, sende, zahle oder bestätige nichts vorschnell. Prüfe in Ruhe, was los ist, und hol dir bei Bedarf Hilfe." },
    muster: /stress|druck|draeng|dräng|\beile\b|sofort|hetzen|zeit-druck|zeitdruck|langsam|nachdenk|denke.*nach|komisch/i },

  { id: "bilder",    pikto: "pikto-photo",
    kurz: "Ich prüfe mein Foto oder meine Nachricht vor dem Senden.",
    was:  "Was ist zu sehen? Wer bekommt das? Ist eine andere Person auf dem Foto? Dann frag diese Person zuerst. Sie sagt Nein? Dann sende das Foto nicht.",
    einfach:  { kurz: "Vor dem Senden prüfe ich den Inhalt und die Empfänger.",
                was:  "Schau nach, was dein Foto oder deine Nachricht zeigt und wer sie bekommt. Frag andere Personen auf einem Foto, ob du es teilen darfst, und halte dich an ihre Antwort." },
    standard: { kurz: "Vor dem Teilen prüfe ich Inhalt und Empfänger – und frage alle, die zu sehen sind.",
                was:  "Achte auf private Angaben und darauf, wer den Inhalt bekommt. Teile Fotos anderer nur mit deren Zustimmung – ein Nein gilt auch in einer kleinen Gruppe. Was verschickt ist, lässt sich kaum zurückholen." },
    muster: /foto|bild(er)?\b|stor(y|ies)|senden|posten|poste\b|respektvoll/i },

  { id: "wersieht",  pikto: "pikto-lock",
    kurz: "Ich wähle aus: Wer sieht meine Daten?",
    was:  "Deine Daten sind zum Beispiel deine Adresse, deine Fotos und dein Standort. Der Standort ist dein Ort gerade jetzt. Prüfe: Wer sieht diese Daten? Das kannst du oft einstellen.",
    einfach:  { kurz: "Ich entscheide selbst, wer meine Daten, Fotos und meinen Standort sieht.",
                was:  "Prüfe, welche Personen oder Apps deine Angaben, Fotos und deinen Standort sehen. Stell die Freigabe so ein, dass sie zu dem passt, was du willst." },
    standard: { kurz: "Wer meine Daten, Beiträge und meinen Standort sieht, lege ich selbst fest.",
                was:  "Prüfe, wer Profil, Beiträge und Standort sehen kann, und begrenze Sichtbarkeit und App-Berechtigungen auf das, was du wirklich teilen willst. Ganz kontrollieren lässt sich die Weitergabe trotzdem nicht." },
    muster: /privat|wer sieht|wer.*sehen|öffentlich|profil|einstellung|gruppe|daten (gebe|weiter)|adresse|telefon-nummer|zeige nicht alles|standort/i },

  { id: "echt",      pikto: "pikto-stranger",
    kurz: "Ich prüfe: Wer schreibt mir?",
    was:  "Eine Nachricht nennt einen bekannten Namen. Trotzdem kann sie von jemand anderem sein. Frag die Person selbst. Nutze dafür eine schon bekannte Nummer.",
    einfach:  { kurz: "Ich prüfe, ob die Nachricht wirklich von dieser Person kommt.",
                was:  "Ein bekannter Name oder ein Foto beweist noch nicht, wer dir schreibt. Frag bei einer unerwarteten Bitte über einen Kontakt nach, den du schon kennst." },
    standard: { kurz: "Ein bekannter Name reicht mir nicht: Ich prüfe, wer wirklich schreibt.",
                was:  "Verlass dich bei unerwarteten Anfragen nicht allein auf Namen, Profilfoto oder Stimme. Klär über einen dir bekannten Weg, ob wirklich diese Person Kontakt aufnimmt." },
    muster: /wirklich|echte? person|person.*echt|kenne ich|fremde|unbekannt|anfrage|kontakt|wer mir schreibt|antworte\b/i },

  { id: "wahr",      pikto: "pikto-search",
    kurz: "Stimmt das? Ich prüfe es nach.",
    was:  "Nicht alles im Internet ist wahr. Bilder, Videos und Stimmen können gefälscht sein. Auch KI macht Fehler. Prüfe es an einer anderen Stelle. Du kannst dir helfen lassen.",
    einfach:  { kurz: "Wichtige Nachrichten prüfe ich an einer anderen Stelle nach – auch Antworten von KI.",
                was:  "Schau nach, woher eine Aussage kommt und ob sie noch aktuell ist. Auch Bilder, Videos und eine überzeugende Antwort von einer KI können falsch sein." },
    standard: { kurz: "Wichtige Aussagen prüfe ich an einer verlässlichen Quelle nach – auch Bilder, Videos und KI-Antworten.",
                was:  "Prüfe Herkunft, Aktualität und Zusammenhang einer Information, möglichst bei der ursprünglichen Stelle. Mehrere Kopien derselben Behauptung sind keine unabhängige Bestätigung." },
    muster: /wahr|gefälscht|fake|stimmt|quelle|prüfe|nicht alles|aufregung|aufregend|glauben|video|stimme|anzeige|werbung|\bki\b|chatbot|künstlich/i },

  { id: "mitmachen", pikto: "pikto-no",
    kurz: "Ich muss nicht mitmachen.",
    was:  "Andere machen etwas vor. Du darfst Nein sagen. Du musst nichts Gefährliches nachmachen. Du musst auch kein privates Foto schicken.",
    einfach:  { kurz: "Ich entscheide selbst, ob ich mitmache.",
                was:  "Du darfst eine Aktion ablehnen, auch wenn andere mitmachen. Du musst weder eine gefährliche Mutprobe nachmachen noch ein privates Bild schicken." },
    standard: { kurz: "Ob ich mitmache, entscheide ich selbst – auch wenn alle anderen mitmachen.",
                was:  "Gruppendruck verpflichtet dich zu nichts. Du darfst Trends, Mutproben oder Aufforderungen zu privaten Bildern ablehnen und bei weiterem Druck Unterstützung holen." },
    muster: /nachmach|nicht nach|trend|gefährlich|mutprobe|reagieren|vergleich/i },

  { id: "aufhoeren", pikto: "pikto-pause",
    kurz: "Ich darf eine Pause machen. Ich darf aufhören.",
    was:  "Du kannst ein Video stoppen. Du kannst einen Chat beenden. Du kannst das Handy weglegen. Auch mittendrin darfst du aufhören.",
    einfach:  { kurz: "Ich darf jederzeit eine Pause machen oder aufhören.",
                was:  "Du kannst beim Videoschauen, in einem Chat oder bei einem Kauf eine Pause machen oder aufhören – auch wenn du schon angefangen hast." },
    standard: { kurz: "Ich darf jederzeit pausieren oder aufhören – auch mittendrin.",
                was:  "Du bestimmst, ob du ein Video, ein Gespräch oder einen Kauf fortsetzt. Unterbrechen oder abbrechen ist jederzeit möglich." },
    muster: /pause|aufhör|weglegen|stopp|abbrech|zeit für|genug|darf.*stopp/i },

  { id: "hilfe",     pikto: "pikto-help",
    kurz: "Ich darf selbst handeln. Ich darf Hilfe holen.",
    was:  "Du kannst vieles selbst tun. Du darfst dir auch helfen lassen. Frag eine Person. Sie kennt sich damit aus. Oder sprich mit einer Person. Du vertraust ihr. Die erste Person kann nicht helfen? Dann frag eine andere.",
    einfach:  { kurz: "Ich kann selbst handeln und darf passende Hilfe holen.",
                was:  "Du kannst selbst etwas ausprobieren oder eine Person um Hilfe bitten. Bei einer Handy-Frage hilft jemand, der sich damit auskennt. Bei Sorgen kannst du mit einer vertrauten Person oder einer Beratungsstelle sprechen. Wenn die erste Person nicht helfen kann, fragst du eine andere." },
    standard: { kurz: "Ich darf selbst handeln und mir Hilfe holen, die zu meinem Problem passt.",
                was:  "Du entscheidest, was du sicher selbst versuchen willst und wo du Hilfe brauchst. Bei technischen Fragen passt jemand mit Erfahrung, bei Sorgen eine vertraute Person oder Beratungsstelle. Kann die erste Person nicht helfen, darfst du eine andere fragen. Hilfe ist auch möglich, wenn du schon reagiert hast." },
    muster: /hilfe|hilft|unterstützung|vertrau|jemand|melde|blockier|allein|erzähl|zeige die nachricht|gefühle|sprechen|plan|helfen/i },

  /* 13. Regel – Datenminimierung (28.09.2026). `kurz`/`was` sind eine
     ARBEITSFASSUNG in Leichter Sprache; Einfach und Alltag kommen in
     Paket 5 (bis dahin greift die Rückfall-Ebene von regelText()).
     Fachliche Arbeitsfassung: „Ich gebe nur Daten weiter, die dafür nötig
     sind.“ Ob die Leicht-Fassung verstanden wird: Nutzertest.
     `muster` trifft absichtlich nie: nur feste Zuordnungen über
     REGEL_SAETZE, damit die Regel keine Sätze anderer Themen anzieht. */
  { id: "noetig",    pikto: "pikto-data",
    kurz: "Ich gebe nur nötige Daten weiter.",
    was:  "Eine App will Daten von dir. Oder ein Formular. Du prüfst: Wofür braucht sie die Daten? Dann gibst du nur die nötigen Daten.",
    einfach: {
      kurz: "Ich gebe nur die Daten weiter, die nötig sind.",
      was: "Wenn eine App oder ein Formular Daten von dir will, prüfst du: Wofür braucht sie die Daten? Dann gibst du nur die Daten, die dafür nötig sind."
    },
    standard: {
      kurz: "Ich gebe nur die Daten weiter, die für den Zweck nötig sind.",
      was: "Will eine App oder ein Formular Daten von dir, prüfst du den Zweck – und gibst nur die Daten weiter, die dafür nötig sind."
    },
    muster: /(?!)/ }
];

/* Feste Zuordnung Merksatz -> Regel (Stand 25.09.2026, 244 Sätze; gleichartige
   Sätze über Themen hinweg bei derselben Regel – Gesamtprüfung Z3).
   Hinter jedem Satz steht, in welchem Thema er vorkommt. `keine` heißt:
   bewusst ohne Regel, weil der Satz Wissen ist und kein Verhalten. */
const REGEL_SAETZE = {
  codes: [
    "Mein Passwort bleibt geheim.", // datenschutz
    "Ich gebe keinen Anmelde-Code weiter.", // whatsapp
    "Mein Anmelde-Code bleibt geheim.", // whatsapp
    "Deinen Anmelde-Code niemals weitergeben.", // whatsapp
    "Meinen Code gebe ich nie weiter.", // whatsapp, betrug (Bericht 84)
    "Ich gebe nie Codes oder Bank-Daten weiter.", // betrug
    "Meine Bank fragt nie per E-Mail nach meinen Daten.", // betrug
    "Ich gebe nie einen Code weiter.", // betrug
    "PIN und TAN bleiben geheim.", // einkaufen
    "Ich gebe keinen Code weiter.", // whatsapp
    "Meinen Code sage ich niemandem. Auch nicht am Telefon.", // betrug
    "Meine Codes sage ich niemandem. Auch nicht am Telefon." // betrug
  ],
  links: [
    "Ich öffne fremde Links nicht. Ich prüfe die Nachricht ohne den Link.", // whatsapp
    "Ich öffne fremde Links nicht. Ich prüfe die Nachricht ohne den Link. Bei einer Paket-Nachricht öffne ich die Paket-App selbst.", // whatsapp
    "Fremde Links nicht antippen.", // whatsapp
    "Fremde Links tippe ich nicht an.", // whatsapp
    "Komische Nachrichten tippe ich nicht an.", // facebook
    "Werbung nicht antippen.", // youtube
    "Ich tippe nicht auf fremde Links.", // betrug
    "Bei einem Aufkleber scanne ich den Code nicht.", // betrug
    "Ich tippe nicht auf Links in Nachrichten. Ich öffne die App selbst.", // betrug
    "Angst und ein Link zusammen: ich mache nichts." // betrug
  ],
  selbst: [
    "Bei Geld-Bitten rufe ich selbst an.", // whatsapp
    "Bei Geld-Anrufen rufe ich selbst zurück.", // fakes
    "Bei Geld-Anrufen lege ich auf und rufe selbst zurück.", // fakes
    "Bei Geld-Forderungen rufe ich selbst zurück.", // betrug
    "Bei Geld-Nachrichten rufe ich die bekannte Nummer an.", // betrug
    "Bei Angst-Anrufen lege ich auf. Ich rufe selbst zurück.", // betrug
    "Ich lege auf. Ich rufe selbst an.", // betrug
    "Ich rufe die alte Nummer an.", // whatsapp
    "Ich rufe nur Nummern an, die ich schon habe.", // betrug
    "Ich muss den Trick nicht erkennen. Ich öffne die App selbst.", // betrug
    "Neue Nummer? Ich rufe zuerst die alte an." // betrug
  ],
  geld: [
    "Ich schicke kein Geld an fremde Nummern.", // whatsapp
    "Ich kaufe nichts sofort aus einem Video.", // youtube
    "Ich kaufe nichts wegen Werbung.", // youtube
    "Echte Gewinne kosten kein Geld.", // betrug
    "Die echte Polizei fordert nie Geld.", // betrug
    "Paket-SMS mit Geld-Forderung sind Betrug.", // betrug
    "Ich schicke kein Geld an fremde Menschen aus dem Internet.", // betrug
    "Kostenlos kann teuer werden. Ich lese genau.", // betrug
    "Ich zahle nie sofort. Ich frage erst.", // betrug
    "Kein Geld senden. Keine Daten eingeben.", // betrug
    "Ich kaufe bei bekannten Shops.", // einkaufen
    "Sehr billig und nur Vorkasse: Warnzeichen.", // einkaufen
    "Rechnung ist sicherer als Vorkasse.", // einkaufen
    "Ich kaufe bei bekannten Shops. Oder ich prüfe den Shop vorher.", // einkaufen
    "Ich kaufe bei Shops, die ich geprüft habe.", // einkaufen
    "Sehr billig und nur Vorkasse: Da kaufe ich nicht.", // einkaufen
    "Erst prüfen. Dann kaufen.", // einkaufen
    "Auch kleine Käufe kosten echtes Geld.", // einkaufen
    "Nur bei sicheren Shops einkaufen.", // einkaufen
    "Ich kaufe bei sicheren Shops.", // einkaufen
    "Ich prüfe die Bezahl-Art vor dem Kauf.", // einkaufen
    "Ich frage mich: Habe ich das wirklich bestellt?", // betrug, einkaufen
    "Sehr billig und kein Impressum: Warnzeichen." // einkaufen
  ],
  druck: [
    "Ich mache Pause bei Stress.", // whatsapp
    "Etwas stresst mich? Dann mache ich Pause.", // whatsapp
    "Ich mache Stopp. Dann prüfe ich.", // whatsapp
    "Ich sage Nein bei Stress.", // snapchat
    "Ich schicke keine privaten Bilder unter Stress.", // snapchat
    "Stress ist ein Warnzeichen.", // snapchat, hilfe
    "Kein Bild unter Stress. Ich sage Nein.", // snapchat
    "Private Daten sende ich nie unter Stress.", // tiktok
    "Stress und Drohung sind Warnzeichen.", // betrug
    "Ich lasse mich nicht drängen.", // betrug
    "Stress und Gewinn: Stopp machen.", // betrug
    "Aufregung ist ein Warnzeichen. Ich mache Stopp.", // fakes (Kurz, Paket C)
    "Ich lasse mich nicht hetzen.", // einkaufen
    "Ich lasse mich beim Einkaufen nicht hetzen.", // einkaufen
    "Ich prüfe in Ruhe. Ich lasse mich nicht hetzen.", // einkaufen
    "Stress und die Frage nach Bank-Daten: immer ein Trick.", // betrug
    "Stress und Geld sind ein Warnzeichen.", // whatsapp
    "Ich mache Stopp.", // hilfe
    "Ich mache Stopp. Ich antworte nicht sofort.", // instagram (E4, Bericht 110: vorher „Ich zeige es jemandem.“)
    "Bei Stress mache ich Stopp. Ich antworte nicht sofort.", // instagram (Phase 4, Bericht 110: vorher Regel hilfe mit „zeige … einer Person“)
    /* Hilfe, Paket H2 (30.09.2026): Stopp nur bei Druck oder Angst – nicht bei
       jedem Problem (K2, neue Situation). */
    "Druck oder Angst? Dann mache ich erst Stopp." // hilfe
  ],
  bilder: [
    "Ich prüfe Fotos vor dem Senden.", // datenschutz, whatsapp
    "Ich poste nicht alles öffentlich.", // facebook
    "Ich schreibe respektvoll.", // facebook
    "Ich frage andere, bevor ich ihr Foto poste.", // facebook
    "Ich prüfe Fotos vor dem Posten.", // instagram
    "Ich schicke fremden Personen keine privaten Fotos.", // instagram
    "Ich prüfe, was auf dem Foto zu sehen ist.", // instagram
    "Ich frage andere, bevor ich ihr Bild poste.", // instagram
    "Auch Stories prüfe ich vor dem Posten.", // instagram
    "Fotos von anderen: erst fragen.", // instagram, datenschutz (Paket 3)
    "Bilder können gespeichert werden.", // snapchat
    "Ich sende nur Bilder, die sicher sind.", // snapchat
    "Ich denke vor dem Senden nach.", // snapchat
    "Bilder verschwinden nicht wirklich.", // snapchat
    "Ich prüfe Videos vor dem Posten." // tiktok
  ],
  wersieht: [
    "Private Daten gehören zu mir.", // datenschutz
    "Ich prüfe: Wer bekommt meine Daten?", // datenschutz (Paket 2)
    "Ich wähle aus: Wer sieht meine Daten?", // datenschutz (Paket 2)
    "Was dürfen alle in der Gruppe sehen? Ich schreibe nur das.", // whatsapp
    "Der KI schreibe ich nichts Privates.", // whatsapp
    "Ich zeige nicht alles in meinem Profil.", // facebook
    "Ich prüfe, wer meinen Beitrag sehen kann.", // facebook
    "Ich prüfe meine Einstellungen.", // facebook
    "Private Angaben zeige ich nur Freunden.", // facebook (Beta 2: Übung zu privaten Angaben)
    "Ich schütze meinen Standort.", // instagram, snapchat
    "Ich teile meinen Standort nicht einfach.", // instagram, snapchat, datenschutz
    "Konto auf privat stellen.", // instagram
    "Mein Konto ist privat.", // instagram
    "Standort ausschalten.", // snapchat
    "Ich schalte den Standort aus.", // snapchat
    "Ich schütze private Daten.", // tiktok
    "Ich schütze meine privaten Daten.", // tiktok
    "Ich gebe der KI keine privaten Daten.", // ki
    "Mein Geburts-Datum bleibt privat." // datenschutz
  ],
  echt: [
    /* Datenschutz, Paket 2: Brücke Betrug – bei einer unerwarteten Nachricht
       zuerst prüfen, wer die Daten will (dieselbe Regel wie in WhatsApp/Betrug). */
    "Ich prüfe erst: Wer will meine Daten?", // datenschutz
    "Ich prüfe fremde Nummern.", // whatsapp
    "Ich entscheide, wem ich antworte.", // whatsapp
    "Ich antworte fremden Nummern nicht sofort.", // whatsapp
    "Ich prüfe Freundschafts-Anfragen.", // facebook
    "Ich nehme unbekannte Anfragen nicht sofort an.", // facebook
    "Unbekannte Anfragen ablehnen.", // facebook
    "Unbekannte Anfragen lehne ich ab.", // facebook
    "Ich prüfe Kontakte.", // snapchat
    "Ich prüfe, wer mir schreibt.", // snapchat
    "Nicht jeder im Internet ist ehrlich.", // betrug
    "Kein Geld und kein Stress von einer Person, die ich kenne: das ist normal.", // whatsapp
    "Kein Geld, kein Link, kein Stress: meistens echt.", // betrug
    "Kein Link und kein Stress: das ist ein gutes Zeichen.", // betrug
    "Ein guter Shop zeigt Name und Adresse.", // einkaufen
    "Fremde Nummer? Ich prüfe erst. Dann entscheide ich." // whatsapp (Bericht 62)
  ],
  wahr: [
    "Hinter dem KI-Chat steckt ein Programm.", // whatsapp
    "Ich glaube nicht alles sofort.", // youtube
    "Auch Videos können gefälscht sein.", // youtube, tiktok, fakes
    "Prüfe das Video: Stimmt es?", // youtube
    "Ich prüfe: Stimmt das Video?", // youtube
    "Nicht jedes Video ist echt.", // tiktok
    "Auch Videos und Stimmen können gefälscht sein.", // tiktok
    "Die App zeigt dir eine Auswahl.", // tiktok
    "KI ist ein Programm. Kein Mensch.", // ki
    "KI kann Fehler machen.", // ki
    "Ich prüfe wichtige Antworten.", // ki
    "Bei Gesundheit und Geld frage ich Menschen.", // ki
    "KI ist ein Programm. KI ist kein Mensch.", // ki
    "Ein Chatbot ist kein Mensch.", // ki
    "KI kann Fehler machen. Ich prüfe wichtige Antworten.", // ki
    "Ich stelle 3 Fragen. Dann weiß ich mehr.", // ki
    "Stimmen können gefälscht sein.", // ki, fakes
    "Ich prüfe. Ich frage einen Menschen.", // ki
    "Bei Gesundheit und Geld frage ich einen Menschen.", // ki
    "Ich nutze KI mit Verstand.", // ki
    "KI-Antworten immer prüfen.", // ki
    "KI-Antworten prüfe ich.", // ki
    "Nicht alles glauben. Erst prüfen.", // ki
    "Nicht alles im Internet ist wahr.", // fakes
    "Bilder und Videos können gefälscht sein.", // fakes
    "Stimmen am Telefon können gefälscht sein.", // fakes
    "Aufregende Nachrichten prüfe ich erst.", // fakes
    "Erst prüfen. Dann teilen.", // fakes
    "Nicht jede Nachricht im Internet ist wahr.", // fakes
    "Fake News haben ein Ziel. Sie wollen mein Denken verändern.", // fakes
    "Fake News haben ein Ziel.", // fakes
    "Ein Foto kann gefälscht sein.", // fakes
    "Ich prüfe Nachrichten bei bekannten Seiten.", // fakes
    "Bei Aufregung prüfe ich erst.", // fakes
    "Im Zweifel teile ich nicht.", // fakes
    "Ich glaube nicht alles sofort. Ich prüfe.", // fakes
    "Bei starken Gefühlen prüfe ich zuerst.", // fakes
    "Erst prüfen. Dann glauben.", // fakes
    "Fake-Nachrichten sind Lügen.", // fakes
    "Fakes nicht weiterleiten.", // fakes
    "Fakes leite ich nicht weiter.", // fakes
    "Ich prüfe: Will die Nachricht etwas von mir?", // whatsapp
    "Ich achte auf das Wort Anzeige.", // youtube
    "Bilder können gefälscht sein." // fakes
  ],
  mitmachen: [
    "Ich muss mich nicht mit Bildern vergleichen.", // instagram
    "Ich mache gefährliche Dinge nicht nach.", // youtube
    "Ich muss nicht auf Kommentare reagieren.", // youtube
    "Ich mache gefährliche Videos nicht nach.", // youtube
    "Du darfst nein sagen.", // snapchat
    "Ich darf nein sagen.", // snapchat
    "Ich mache gefährliche Trends nicht nach.", // tiktok
    "Ich muss nicht bei jedem Trend mitmachen.", // tiktok
    "Ich muss bei keinem Trend mitmachen." // tiktok
  ],
  aufhoeren: [
    "Ich darf Videos stoppen.", // youtube
    "Ich entscheide, wann ich Pause mache. Ein Timer kann mir helfen.", // youtube
    "Ich entscheide: Jetzt ist Pause.", // youtube
    "Ich mache Pausen.", // tiktok
    "Etwas tut mir nicht gut? Dann mache ich Pause.", // tiktok
    "Ich darf die Video-App schließen.", // tiktok
    "Ich mache Pause. Ich hole Unterstützung.", // tiktok
    "Ich entscheide, wann ich aufhöre. Ein Timer kann mir helfen.", // tiktok
    "Ein Timer kann mir helfen. Ich entscheide, wann ich aufhöre.", // tiktok
    "Ich darf jederzeit aufhören.", // whatsapp
    "Ich darf jeden Kauf abbrechen." // einkaufen
  ],
  hilfe: [
    "Ich darf mir Unterstützung holen.", // datenschutz, ki, fakes, einkaufen
    "Ich hole Unterstützung bei Beleidigungen.", // facebook
    "Gemeinheit ist nicht meine Schuld. Ich hole Hilfe.", // facebook
    "Ich blockiere. Ich melde. Ich hole Hilfe.", // facebook
    "Ich hole Unterstützung bei verletzenden Kommentaren.", // instagram, tiktok
    "Fremdes Profil? Ich entscheide selbst. Ich darf Hilfe holen.", // instagram, tiktok
    "Fremden Profilen muss ich nicht antworten.", // instagram, tiktok
    "Ich bin mit meiner Angst nicht allein.", // youtube
    "Bei Angst stoppe ich das Video. Ich hole Hilfe.", // youtube
    "Ich schicke kein Bild. Ich darf Hilfe holen.", // snapchat (31.10.2026, Bericht 110: vorher „Ich sage Nein. Ich zeige es jemandem.“)
    "Ich lösche nicht sofort.", // hilfe
    "Ich zeige die Nachricht.", // hilfe
    "Meine Gefühle sind wichtig. Ich darf darüber sprechen.", // hilfe
    "Betrug ist nicht meine Schuld. Ich hole mir Hilfe.", // betrug
    "Betrug ist nicht meine Schuld. Ich hole Hilfe.", // betrug
    "Bei Beleidigungen hole ich Unterstützung.", // facebook
    /* Datenschutz, Paket 2: Rückfall-Regel – Unterstützung als Rückfall,
       nicht als erster Schritt. „Erst fragen. Dann entscheiden.“ ist geparkt. */
    "Unsicher? Noch nichts freigeben.", // datenschutz
    "Unsicher? Noch nichts freigeben. Erst prüfen oder Unterstützung holen.", // datenschutz (Merk-Karte)
    /* Hilfe bei Problemen, Paket H1 (30.09.2026): Notfall-Grenze auf der
       Merk-Karte (Arbeitsfassung). Die alten Hilfe-Sätze, die nirgends mehr
       vorkommen, liegen in geparkt/hilfe-umbau-2026-09-30.js. */
    "Jemand ist in Gefahr? Dann ruf sofort 110 oder 112.", // hilfe (Merk-Karte, Wortlaut seit H2)
    /* Hilfe, Paket H2: passende Hilfe wählen (K3, M4, neue Situation). */
    "Ich hole mir passende Hilfe.", // hilfe
    /* Hilfe, Paket H3 (30.09.2026): Hilfe wirklich holen (Übung in M5).
       Keine neue Regel – das ist Regel hilfe. */
    "Ich zeige das Problem. Und ich sage: Das habe ich schon probiert." // hilfe
  ],
  /* Datenminimierung (28.09.2026, Datenschutz-Umbau). Vorerst nur in
     Datenschutz geübt – bewusst keine künstliche Zuordnung in anderen
     Themen (Entscheidung der nutzenden Person: die Lernlogik bestimmt die
     Zuordnung, nicht die Karten-Logik). Die Regel kann deshalb vorerst
     „gefunden“, aber noch nicht „in 2 Themen erkannt“ werden. */
  noetig: [
    "Bank-Daten gebe ich nicht für ein Gewinnspiel.", // datenschutz
    "Ich gebe nur nötige Daten weiter.", // datenschutz (Paket 2)
    "Was braucht die App? Ich erlaube nur das.", // datenschutz (Paket 2)
    "Ich teile meinen Standort nur so lange wie nötig.", // datenschutz (Paket 2)
    "Erst prüfen. Dann entscheide ich.", // datenschutz (Paket 2, Merksatz des Plans)
    "Fremden Nummern sage ich nichts über mich." // whatsapp (Bericht 62)
  ],
  keine: [
    "Ich nehme ein langes Passwort.", // datenschutz
    "Doppelt sichern schützt mein Konto.", // datenschutz
    "Mit Passkey brauche ich kein Passwort.", // datenschutz
    "KI ist in vielen Apps. Ich sehe die KI oft nicht.", // ki
    "KI ist in vielen Apps.", // ki
    "Online-Käufe kann ich oft 14 Tage zurückgeben.", // einkaufen
    /* Datenschutz, Paket 2: die 5 Schritte des Plans auf der Merk-Karte.
       Es sind Plan-Schritte, keine eigenen Regeln der Karte. */
    "Stopp. Ich prüfe zuerst.", // datenschutz
    "Wer bekommt es? Wer kann es sehen?", // datenschutz
    "Was genau soll ich geben?", // datenschutz
    "Wofür? Wie viel davon ist nötig?", // datenschutz
    "Ich entscheide.", // datenschutz
    /* Hilfe bei Problemen, Paket H1 (30.09.2026): die 3 Fragen des
       Hilfe-Checks auf der Merk-Karte – Plan-Schritte, keine eigenen Regeln
       (wie beim Datenschutz-Plan). Arbeitsfassung. */
    "Was ist los?", // hilfe
    "Was kann ich selbst tun?", // hilfe (Wortlaut seit H2)
    "Welche Hilfe passt?", // hilfe (Wortlaut seit H2)
    /* Hilfe, Paket H2 (30.09.2026): Merksatz zu „selbst handeln“ (M3). Bewusst
       ohne Regel der Karte (Entscheidung 30.09.2026: keine eigene Regel
       „selbst handeln“ – Selbstständigkeit ist Grundprinzip des Themas). */
    "Vieles kann ich selbst lösen." // hilfe (M3)
  ]
};

const REGEL_ZUORDNUNG = {};
Object.keys(REGEL_SAETZE).forEach(function (id) {
  REGEL_SAETZE[id].forEach(function (satz) {
    REGEL_ZUORDNUNG[satz] = (id === "keine") ? null : id;
  });
});

/* Welche Regel gehört zu diesem Merksatz? Erst die feste Tabelle, dann
   die Muster (erstes passendes gewinnt). Kein Treffer -> null, dann
   passiert einfach nichts (nie ein Fehler). */
function regelZuSatz(satz) {
  if (!satz || typeof satz !== "string") return null;
  const text = satz.trim();
  if (Object.prototype.hasOwnProperty.call(REGEL_ZUORDNUNG, text)) return REGEL_ZUORDNUNG[text];
  for (let i = 0; i < REGELN.length; i++) {
    if (REGELN[i].muster.test(text)) return REGELN[i].id;
  }
  return null;
}

/* Quizfragen mit festem Merksatz oder fester Zuordnung behalten ihre Regel.
   Ohne diese Angabe wird hier STRENG zugeordnet: nur wenn die Frage UND die
   Erklaerung der richtigen Antwort zur selben Regel fuehren.

   Warum so streng? Gemessen am 06.09.2026:
     nur ueber die Frage      111 Treffer, ~1 von 4 falsch
                              ("Am Automaten klebt ein QR-Code" -> Codes
                               statt Links, weil das Wort Code gewinnt)
     nur ueber die Erklaerung  90 Treffer, immer noch ~1 von 4 falsch
                              ("Die anderen duerfen mitbestimmen" -> Nicht
                               alles ist wahr, weil in mitbestimmen das
                               Wort stimmt steckt)
     beide muessen einig sein  46 Treffer, in der Stichprobe sauber
   Lieber 46 verlaessliche als 90, von denen jede vierte die falsche
   Regel gutschreibt. Die uebrigen Fragen zahlen einfach nicht ein. */
/* Feste Zuordnung für einzelne Quizfragen, bei denen die Muster sich
   einig sind, aber trotzdem falsch liegen (Frage-Text -> Regel oder null).
   Gefunden beim Abgleich am 25.09.2026. */
const REGEL_QUIZ = {
  /* „jemand“ + „hilft“ ergaben Hilfe holen – gemeint ist freundlich schreiben. */
  "Jemand schreibt etwas. Du findest es dumm. Wie antwortest du?": "bilder",
  /* Kernquiz (05.10.2026): feste Leicht-Zuordnung, einschließlich null.
     Der Gedächtnisschlüssel hält diese Entscheidung beim Sprachwechsel.
     Die reine Werbeerkennung bekommt keine Link-Regel: Der bisherige
     Muster-Treffer maß keine sichere Entscheidung über das Öffnen. */
  "Eine unbekannte Nummer schickt dir ein Foto. Was machst du?": null,
  "In einer Gruppe steht ein Link. Es soll einen Gutschein geben. Was machst du?": "links",
  "Eine Freundin schreibt: Ich habe dir aus Versehen einen Code geschickt. Schick ihn zurück. Was machst du?": "codes",
  /* WhatsApp-Fassungen (05.10.2026): dieselbe bisherige Leicht-Zuordnung
     für die übrigen sieben Quizfragen, unabhängig vom übersetzten Text. */
  "Auf einem Foto von einer Feier sind mehrere Personen. Du willst es senden. Was machst du?": null,
  "Jemand schreibt dir 10 Nachrichten hintereinander. Du sollst sofort antworten. Was machst du?": null,
  "Was kannst du mit einer stressigen Gruppe machen?": null,
  "Was ist bei Sprach-Nachrichten wichtig?": null,
  "Eine Nachricht sagt: sofort bezahlen. Was ist besser?": "geld",
  "Was gehört nicht in eine Gruppe?": "wersieht",
  "Was ist eine gute WhatsApp-Regel?": null,
  /* Facebook-Fassungen (05.10.2026): dieselbe bisherige Leicht-Zuordnung
     für die übrigen neun Quizfragen, unabhängig vom übersetzten Text. */
  "Du willst ein Foto von deiner neuen Wohnung posten. Woran denkst du zuerst?": null,
  "Eine Anfrage kommt von einem Profil ohne Foto. Was machst du?": null,
  "Was kann privat sein?": "wersieht",
  "Eine Person beleidigt dich immer wieder unter deinen Beiträgen. Was machst du?": null,
  "Bei einem Beitrag steht: öffentlich. Was heißt das?": "wersieht",
  "Du hast ein Foto von einer Kollegin. Du willst es posten. Was machst du?": null,
  "Warum sind alte Beiträge wichtig?": null,
  "Was ist gut im Profil?": null,
  "Was ist eine gute Regel für Facebook?": null,
  /* Instagram-Fassungen (05.10.2026): dieselbe bisherige Leicht-Zuordnung
     für die übrigen neun Quizfragen, unabhängig vom übersetzten Text. */
  "Du machst ein Selfie in deiner Wohnung. Worauf achtest du?": null,
  "Du markierst in einer Story den Ort. Wer sieht den Ort?": null,
  "Deine Story ist nach 24 Stunden weg. Ist sie dann wirklich weg?": "bilder",
  "Mehrere Personen schreiben Gemeines unter dein Foto. Was machst du?": null,
  "Auf einem Foto sieht eine Person perfekt aus. Was kann sein?": "bilder",
  "Was ist eine gute Regel für Instagram?": null,
  "Wer darf private Fotos bekommen?": "bilder",
  "Was hilft bei komischen Nachrichten?": null,
  "Wie schützt du bei Instagram deinen Standort?": "wersieht",
  /* YouTube-Fassungen (05.10.2026): dieselbe bisherige Leicht-Zuordnung
     für die übrigen sieben Quizfragen, unabhängig vom übersetzten Text. */
  "Ein Video verspricht: Dieses Mittel macht dich reich. Was ist besser?": null,
  "Freunde sagen: Alle machen diese Mutprobe. Was machst du?": null,
  "Nach einem Video kannst du nicht einschlafen. Was hilft dir?": null,
  "Was macht Werbung oft?": null,
  "Warum sind Pausen wichtig?": "aufhoeren",
  "Was machst du bei verletzenden Kommentaren?": null,
  "Was ist eine gute YouTube-Regel?": null,
  /* Snapchat-Fassungen (05.10.2026): dieselbe bisherige Leicht-Zuordnung
     für die übrigen sieben Quizfragen, unabhängig vom übersetzten Text. */
  "Eine Person schickt dir viele Snaps. Du kennst sie nicht. Was machst du?": null,
  "Eine Nachricht sagt: Schick ein Bild, aber sag es niemandem. Was ist das?": null,
  "Snapchat zeigt deinen Ort auf einer Karte. Was ist sicherer?": null,
  "Was darfst du bei Stress sagen?": null,
  "Du machst ein Bild vom Bildschirm. Was hast du dann?": "bilder",
  "Was machst du bei komischen Kontakten?": null,
  "Was ist eine gute Snapchat-Regel?": null,
  /* TikTok-Fassungen (05.10.2026): dieselbe bisherige Leicht-Zuordnung
     für die übrigen sieben Quizfragen, unabhängig vom übersetzten Text. */
  "In deinem Video sieht man das Straßen-Schild. Was machst du?": null,
  "Unter deinem Video macht sich jemand über dich lustig. Was tust du?": null,
  "Was macht TikTok mit ähnlichen Videos?": null,
  "Was schützt dich bei Trends?": null,
  "Was schützt private Daten?": null,
  "Was darfst du bei TikTok machen?": null,
  "Was ist eine gute TikTok-Regel?": null,
  /* KI-Fassungen (05.10.2026): dieselbe bisherige Leicht-Zuordnung
     für die übrigen acht Quizfragen, unabhängig vom übersetzten Text. */
  "Was ist KI?": "wahr",
  "Hat ein Chatbot Gefühle?": "wahr",
  "Kann KI Fehler machen?": "wahr",
  "Ein Chatbot fragt nach deinem Passwort. Was ist besser?": "codes",
  "Du bist krank. Was ist besser?": null,
  "Kann KI Bilder fälschen?": "bilder",
  "Wo steckt überall KI drin?": "wahr",
  "Darfst du der KI deine Adresse oder ein Geheimnis schreiben?": null,
  /* Fake News-Fassungen (05.10.2026): dieselbe bisherige Leicht-Zuordnung
     für die übrigen sieben Quizfragen, unabhängig vom übersetzten Text. */
  "Kann KI Fotos fälschen?": "bilder",
  "Was ist ein Deepfake?": "wahr",
  "Ein Anruf will sofort Geld. Die Stimme klingt bekannt. Was ist besser?": null,
  "Wie kannst du eine Nachricht prüfen?": null,
  "Ein Promi verspricht im Video schnelles Geld. Was ist das oft?": null,
  "Bevor du eine Nachricht teilst: Was machst du?": null,
  "Ist alles im Internet wahr?": "wahr",
  /* Betrug-Fassungen (05.10.2026): dieselbe bisherige Leicht-Zuordnung
     für die übrigen zehn Quizfragen, unabhängig vom übersetzten Text. */
  "Was ist Phishing?": null,
  "Eine SMS: Zahlen Sie Gebühr für Ihr Paket. Was machst du?": null,
  "Hallo Mama, neue Nummer, brauche Geld. Was machst du?": "selbst",
  "Fordert die echte Polizei Geld am Telefon?": "geld",
  "Jemand fragt nach deinem SMS-Code. Was machst du?": "codes",
  "Am Automaten klebt ein QR-Code-Aufkleber. Was ist besser?": null,
  "Du bist auf einen Betrug hereingefallen. Was ist richtig?": null,
  "Welche Nummer sperrt deine Bank-Karte?": null,
  "Eine SMS hat einen Link von einer fremden Nummer. Was machst du?": "links",
  "Jemand aus dem Internet schreibt dir liebe Worte. Die Person bittet um Geld. Ihr habt euch nie getroffen. Was ist richtig?": "geld",
  /* Einkaufen-Fassungen (05.10.2026): dieselbe bisherige Leicht-Zuordnung
     für die übrigen acht Quizfragen, unabhängig vom übersetzten Text. */
  "Was ist ein Fake-Shop?": null,
  "Ein Shop will das Geld vorher. Du kennst den Shop nicht. Was ist besser?": "geld",
  "Deine Bank schreibt eine E-Mail und will deine PIN. Was stimmt?": "codes",
  "Ein Angebot sagt: Nur noch heute! Was machst du?": null,
  "Was prüfst du vor dem Kaufen?": null,
  "Du hast etwas Falsches bestellt. Was kannst du oft tun?": "geld",
  "Kosten kleine Käufe in Spielen echtes Geld?": "geld",
  "Bleiben deine PIN und TAN geheim?": "codes",
  "Eine fremde Person bietet dir Geld für ein privates Foto. Was machst du?": null,
  "Ein Video sagt etwas Überraschendes. Was machst du?": "wahr",
  "Eine YouTuberin lobt ein Produkt. Darunter steht ein Link zum Kaufen. Was ist das?": null,
  "Du wolltest 1 Video sehen. Jetzt ist 1 Stunde vorbei. Was machst du?": null,
  "Dein Snap ist nach 10 Sekunden weg. Ist er aus der Welt?": null,
  "Auf der Karte sehen alle Freunde dein Zuhause. Was machst du?": null,
  "Jemand sagt: Wenn du mich magst, schick mir das Bild. Was machst du?": null,
  "Bei einer Challenge sollst du die Luft anhalten. Was machst du?": null,
  "Jemand will dir ein Geschenk schicken. Die Person fragt nach deiner Adresse. Was machst du?": null,
  "Es ist spät. Das nächste Video startet von allein. Was machst du?": null,
  "Ein Chatbot schreibt sehr nett. Was stimmt?": null,
  "Die KI gibt eine wichtige Antwort. Was machst du?": null,
  "Eine Nachricht klingt unglaublich. Sie stimmt nicht. Wie nennt man das?": "wahr",
  "Eine Nachricht macht dich sehr wütend. Was bedeutet das?": null,
  "Stimmt eine Nachricht? Du bist unsicher. Was machst du?": null,
  "Du sollst für einen Gewinn erst Geld zahlen. Was stimmt?": "geld",
  "Eine E-Mail drängt: Sofort klicken! Was bedeutet das?": null,
  "Ein Shop ist extrem billig und will nur Vorkasse. Was ist das?": null,
  "Ein Shop hat keine Adresse und keine Telefon-Nummer. Was heißt das?": null
};

function regelAusQuizfrage(q) {
  if (!q) return null;
  const schluessel = String(q.schluessel || q.question || "").trim();
  if (Object.prototype.hasOwnProperty.call(REGEL_QUIZ, schluessel)) return REGEL_QUIZ[schluessel];
  if (q.remember) return regelZuSatz(q.remember);
  const ausFrage = regelZuSatz(q.question);
  const ausErklaerung = regelZuSatz(q.feedbackCorrect);
  if (ausFrage && ausErklaerung && ausFrage === ausErklaerung) return ausFrage;
  return null;
}

function regelById(id) {
  return REGELN.filter(function (r) { return r.id === id; })[0] || null;
}

/* „Eine Sache für heute“ (topic.transfer) → die Regel, zu der der
   Handlungs-Schritt gehört (Lernweg E5, Test-Befund C-2, 27.09.2026).
   Jede Regel hier wird im langen Weg des Themas auch geübt (geprüft).
   Betrug fehlt bewusst: „Erzähle einer Person von einem Trick“ passt
   zu keiner der 12 Regeln. Dort bleibt der Kasten ohne Regel. */
const TRANSFER_REGEL = {
  datenschutz: "noetig",
  whatsapp:    "echt",
  facebook:    "wersieht",
  instagram:   "wersieht",
  youtube:     "wahr",
  snapchat:    "wersieht",
  tiktok:      "aufhoeren",
  hilfe:       "hilfe",
  ki:          "wahr",
  fakes:       "wahr",
  einkaufen:   "geld"
};

/* Selbstprüfung für die Entwicklung: in der Browser-Konsole aufrufen.
   Meldet Merksätze ohne Regel und Regeln, die in weniger als zwei
   Themen vorkommen (die könnten nie "sitzen"). */
function pruefeRegelZuordnung() {
  const saetze = {};
  const add = function (s, thema) {
    if (!s || !String(s).trim()) return;
    const k = String(s).trim();
    saetze[k] = saetze[k] || {};
    saetze[k][thema] = true;
  };
  if (typeof topics !== "undefined") {
    topics.forEach(function (x) {
      /* Themenfelder sind Anzeigetexte je Stufe. Die feste Zuordnung
         prüft ihre Leicht-Basis, genau wie die Gutschrift einer Aufgabe. */
      const basis = typeof leichtFassung !== "undefined" && leichtFassung.has(x)
        ? leichtFassung.get(x) : x;
      (basis.memoryRules || []).forEach(function (s) { add(s, x.id); });
      /* Auch der Kurz-Weg (einfachLessons): dort wird ebenfalls gutgeschrieben. */
      (x.lessons || []).concat(x.einfachLessons || []).forEach(function (l) {
        add(l.remember, x.id);
        if (l.practice) add(l.practice.remember, x.id);
      });
    });
  }
  /* Weiterlern-Bereiche (weiterlernen-de.js): ihre Sätze sind in Gebrauch,
     zählen aber NICHT als Thema (kein „in 2 Themen erkannt“ dadurch). */
  if (typeof WEITERLERNEN !== "undefined") {
    Object.keys(WEITERLERNEN).forEach(function (tid) {
      (WEITERLERNEN[tid].lektionen || []).forEach(function (l) {
        add(l.remember, "weiterlernen:" + tid);
        if (l.practice) add(l.practice.remember, "weiterlernen:" + tid);
      });
    });
  }
  if (typeof SCENARIOS !== "undefined") {
    Object.keys(SCENARIOS).forEach(function (id) {
      (SCENARIOS[id].szenen || []).forEach(function (z) {
        if (z.frage) add(z.frage.remember, id);
      });
    });
  }
  /* Die ausgeblendeten Original-Handys bleiben als Archiv erhalten. Ihre
     festen Merksatz-Schlüssel sind deshalb nicht verwaist. Sie machen eine
     Regel aber nicht in einem aktiven zweiten Thema verfügbar. */
  if (typeof UEBUNGSHANDY_ARCHIV !== "undefined") {
    Object.keys(UEBUNGSHANDY_ARCHIV).forEach(function (id) {
      (UEBUNGSHANDY_ARCHIV[id].szenen || []).forEach(function (z) {
        if (z.frage) add(z.frage.remember, "archiv:" + id);
      });
    });
  }
  const proRegel = {};
  REGELN.forEach(function (r) { proRegel[r.id] = { saetze: 0, themen: {} }; });
  const ohne = [];
  Object.keys(saetze).forEach(function (s) {
    const id = regelZuSatz(s);
    if (!id) {
      /* Bewusst ohne Regel (Tabelle `keine`) ist kein Befund. */
      if (!Object.prototype.hasOwnProperty.call(REGEL_ZUORDNUNG, s)) ohne.push(s);
      return;
    }
    proRegel[id].saetze++;
    Object.keys(saetze[s]).forEach(function (t) { if (t.indexOf("weiterlernen:") !== 0 && t.indexOf("archiv:") !== 0) proRegel[id].themen[t] = true; });
  });
  const schwach = REGELN.filter(function (r) { return Object.keys(proRegel[r.id].themen).length < 2; });
  /* Neue Sätze ohne festen Eintrag (laufen über die Muster) und Einträge,
     deren Satz es im Inhalt nicht mehr gibt (Tabelle nachziehen). */
  const ohneTabelle = Object.keys(saetze).filter(function (s) {
    return !Object.prototype.hasOwnProperty.call(REGEL_ZUORDNUNG, s);
  });
  const verwaist = Object.keys(REGEL_ZUORDNUNG).filter(function (s) { return !saetze[s]; });
  return {
    saetzeGesamt: Object.keys(saetze).length,
    ohneTabelle: ohneTabelle,
    verwaist: verwaist,
    ohneRegel: ohne,
    schwach: schwach.map(function (r) { return r.id; }),
    proRegel: REGELN.map(function (r) {
      return r.id + ": " + proRegel[r.id].saetze + " Sätze, " + Object.keys(proRegel[r.id].themen).length + " Themen";
    })
  };
}

/* Merksatz und Erklärung einer Regel in der gewählten Sprachstufe.
   Fehlt eine Stufe, gilt die nächst einfachere (wie resolveLessonContent). */
function regelText(r, stufe) {
  if (!r) return { kurz: "", was: "" };
  const lvl = stufe || (typeof languageLevel !== "undefined" ? languageLevel : "leicht");
  const v = lvl === "standard" ? (r.standard || r.einfach) : (lvl === "einfach" ? r.einfach : null);
  return { kurz: (v && v.kurz) || r.kurz, was: (v && v.was) || r.was };
}
