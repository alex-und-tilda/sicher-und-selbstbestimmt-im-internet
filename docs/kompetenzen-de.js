/* KP-4 (D8 / D13): Acht herstellerunabhängige Alltagskompetenzen als gemeinsame
   Orientierung für Lernen, Gemeinsam lernen, Hilfe rund ums Handy und Begleitung.
   Verweist ausschließlich auf vorhandene Themen, Handy-Wege, Postfach-Übungen und
   Workshops – kein zweiter Lernmotor, keine Kontopflicht, keine Speicherung. */
(function (global) {
  "use strict";

  const ALLTAGSKOMPETENZEN = [
    {
      id: "kontakt",
      titel: "Mit anderen in Kontakt bleiben",
      icon: "people",
      wege: ["ge1", "fb2", "fb3"],
      post: ["termin", "einladung"],
      themen: ["whatsapp", "facebook"],
      gemeinsam: ["fb2", "tildas_samstag:2"],
      workshops: [["facebook", 14, 17], ["instagram", 9, 9], ["snapchat", 6, 9]],
      ziel: "Ich entscheide, mit wem ich Kontakt haben möchte. Ich kann auf eine Nachricht antworten.",
      situation: "Eine Person schreibt dir. Du kennst die Person nicht. Später bekommst du eine Einladung von jemandem, den du kennst.",
      verstehen: "Woran erkennst du, ob du die Person kennst? Wann möchtest du antworten? Wann lieber nicht?",
      papier: "Schreibt eine Nachricht von einer bekannten Person und eine von einer fremden Person auf zwei Karten. Legt Antwort-Karten dazu: antworten, nachfragen, nicht antworten. Jede Person entscheidet selbst.",
      transfer: "Wähle eine App, die du schon nutzt. Überlege, wem du antworten möchtest. Du musst keine echte Nachricht senden."
    },
    {
      id: "teilen",
      titel: "Fotos und Videos teilen",
      icon: "photo",
      wege: ["fb1", "ig1", "ig2", "sc1"],
      post: [],
      themen: ["facebook", "instagram", "snapchat"],
      gemeinsam: ["tildas_samstag:3"],
      workshops: [["facebook", 10, 13], ["instagram", 10, 13], ["snapchat", 10, 13], ["tiktok", 10, 13]],
      ziel: "Ich entscheide, welche Bilder ich teilen möchte. Ich frage andere vorher.",
      situation: "Du machst ein Foto mit anderen Menschen. Du möchtest das Foto verschicken.",
      verstehen: "Wer ist auf dem Foto? Sind alle damit einverstanden? Wer soll das Foto sehen?",
      papier: "Zeichnet ein Foto mit mehreren Personen auf Papier. Legt Karten mit mir, vertrauten Menschen und allen daneben. Entscheidet, wer das Bild sehen darf. Verwendet keine echten privaten Fotos.",
      transfer: "Überlege bei einem eigenen Foto, ob du es teilen möchtest. Du darfst das Foto auch für dich behalten."
    },
    {
      id: "information",
      titel: "Informationen finden und verstehen",
      icon: "search",
      wege: ["yt1", "yt2", "tt1", "tt2", "fn1", "fn2", "fn3"],
      post: [],
      themen: ["youtube", "tiktok", "fakes"],
      gemeinsam: [],
      workshops: [["instagram", 21, 21], ["tiktok", 14, 17]],
      ziel: "Ich kann Informationen prüfen und entscheide, ob ich ihnen glaube oder sie weitergebe.",
      situation: "Du siehst ein Video. Darin wird etwas Überraschendes behauptet. Eine Person möchte, dass du das Video teilst.",
      verstehen: "Wer sagt das? Wo kannst du noch nachsehen? Ist es eine Werbung oder eine Information?",
      papier: "Schreibt zwei erfundene Meldungen auf Karten. Bei einer steht eine überprüfbare Quelle. Bei der anderen fehlt sie. Überlegt gemeinsam, was ihr noch wissen müsst. Eine Quelle allein beweist noch nicht, dass etwas stimmt.",
      transfer: "Wähle eine Information aus deinem Alltag. Suche eine weitere vertrauenswürdige Quelle. Du kannst dir Hilfe holen."
    },
    {
      id: "daten",
      titel: "Meine Daten schützen",
      icon: "lock",
      wege: ["ds1", "ds2", "wa3", "sc2"],
      post: [],
      themen: ["datenschutz", "whatsapp", "snapchat"],
      gemeinsam: ["ds1"],
      workshops: [["facebook", 6, 9], ["instagram", 6, 9], ["snapchat", 11, 12], ["tiktok", 6, 9]],
      ziel: "Ich entscheide, welche Daten eine App benutzen darf.",
      situation: "Du möchtest mit einer Foto-App ein Foto bearbeiten. Die App fragt nach deinen Kontakten.",
      verstehen: "Welche Daten braucht die App dafür? Welche Daten möchtest du nicht weitergeben?",
      papier: "Schreibt Fotos, Kontakte und Standort auf einzelne Karten. Überlegt für eine erfundene Foto-App, welche Daten für die gewählte Funktion nötig sind. Benutzt keine echten Kontaktdaten oder Passwörter.",
      transfer: "Wenn du möchtest, schaue dir die Berechtigungen einer App an. Du musst nichts ändern."
    },
    {
      id: "schutz",
      titel: "Probleme erkennen und Hilfe holen",
      icon: "help",
      wege: ["wa2", "sc3", "h1", "h3", "be1", "be2", "be3"],
      post: ["paket", "sicherheit", "anhang"],
      themen: ["hilfe", "betrug", "whatsapp", "snapchat"],
      gemeinsam: ["be_sp1", "begleiten_ueben"],
      workshops: [["facebook", 18, 21], ["instagram", 18, 22], ["snapchat", 14, 21], ["tiktok", 18, 22], ["cybermobbing", 6, 21]],
      ziel: "Ich kann bei einem Problem stoppen, überlegen und passende Hilfe holen.",
      situation: "Du bekommst eine Nachricht. Jemand macht Druck. Du sollst schnell etwas tun, obwohl du unsicher bist.",
      verstehen: "Was macht dir Sorgen? Kannst du erst stoppen? Wen kannst du um Hilfe bitten?",
      papier: "Schreibt eine erfundene Nachricht mit Zeitdruck auf Papier. Legt die Karten Stopp, Prüfen und Hilfe holen dazu. Jede Person kann eine Handlung auswählen. Niemand muss eigene belastende Erlebnisse erzählen.",
      transfer: "Überlege, welche vertraute Person oder Beratungsstelle dir bei einem digitalen Problem helfen kann."
    },
    {
      id: "einkaufen",
      titel: "Im Internet einkaufen",
      icon: "einkaufen",
      wege: ["ek1", "ek2", "ek3"],
      post: ["ek-post1", "service"],
      themen: ["einkaufen"],
      gemeinsam: ["tildas_samstag:1"],
      workshops: [],
      ziel: "Ich prüfe ein Angebot, bevor ich etwas kaufe. Ich kann bei einem Problem Hilfe holen.",
      situation: "Du möchtest im Internet etwas bestellen. Ein Angebot ist besonders billig. Du bist unsicher, ob der Shop echt ist.",
      verstehen: "Wie kannst du den Shop prüfen? Was kostet die Bestellung insgesamt? Möchtest du wirklich kaufen?",
      papier: "Zeichnet zwei erfundene Angebote mit Preis, Versandkosten und Kontaktangaben. Vergleicht sie. Überlegt, wo ihr noch nachfragen müsst. Kein echtes Geld verwenden.",
      transfer: "Vergleiche freiwillig Angebote. Du musst nichts bestellen oder bezahlen."
    },
    {
      id: "ki",
      titel: "Künstliche Intelligenz nutzen",
      icon: "ki",
      wege: ["ki1", "ki2", "ki3"],
      post: [],
      themen: ["ki", "fakes"],
      gemeinsam: [],
      workshops: [],
      ziel: "Ich erkenne, dass ein KI-Programm Fehler machen kann. Ich prüfe wichtige Antworten.",
      situation: "Ein KI-Programm beantwortet eine Frage. Du weißt nicht, ob die Antwort stimmt.",
      verstehen: "Ist das ein Mensch oder ein Programm? Wie kannst du die Antwort prüfen? Welche privaten Daten gehören nicht hinein?",
      papier: "Schreibt eine erfundene KI-Antwort zu einer einfachen Alltagsfrage auf. Prüft sie gemeinsam anhand einer verlässlichen Quelle. Kein KI-Konto und keine echten privaten Daten nötig.",
      transfer: "Wenn du ein KI-Programm nutzen möchtest, prüfe wichtige Antworten und gib keine unnötigen persönlichen Daten ein."
    },
    {
      id: "handy",
      titel: "Mein Handy selbst bedienen",
      icon: "handy",
      wege: ["h2", "yt3", "tt3"],
      post: [],
      themen: ["hilfe", "youtube", "tiktok", "whatsapp"],
      gemeinsam: ["es_handy", "wa_ruhe", "tildas_samstag:4"],
      workshops: [["tiktok", 21, 22]],
      ziel: "Ich kann Einstellungen ausprobieren und selbst entscheiden, wann ich eine Pause brauche.",
      situation: "Du möchtest eine Nachricht hören. Dein Handy bleibt aber still. Oder dein Handy meldet sich zu oft.",
      verstehen: "Welche Einstellung könnte helfen? Wann möchtest du Ruhe haben? Möchtest du etwas ändern?",
      papier: "Zeichnet ein Handy mit einem Lautlos-Schalter auf Papier. Eine Person zeigt, wie sie den Ton ein- oder ausschalten würde. Sprecht darüber, wann das sinnvoll ist.",
      transfer: "Probiere eine Einstellung freiwillig am eigenen Handy aus. Du darfst dir Unterstützung holen."
    }
  ];

  const DIGITALPRAXIS_AUFTRAEGE = {
    kontakt: [
      "Frag nach dem Wunsch. Übt eine Einladung. Die Person wählt die Antwort.",
      "Die Person entscheidet selbst. Du respektierst auch ein Nein."
    ],
    teilen: [
      "Nutzt ein erfundenes Foto. Sprecht über die Menschen auf dem Foto. Die Person entscheidet über das Teilen.",
      "Du fragst nach dem Wunsch. Du versendest kein echtes Foto."
    ],
    information: [
      "Prüft eine erfundene Nachricht. Sucht gemeinsam eine weitere verlässliche Quelle.",
      "Die Person zeigt einen Weg zum Prüfen. Eine Quelle allein ist kein Beweis."
    ],
    daten: [
      "Übt mit einer Foto-App im Übungs-Handy. Zeige auf Wunsch die Berechtigungen.",
      "Die Person entscheidet über den Zugriff. Zeige auf Wunsch den Weg zurück."
    ],
    schutz: [
      "Besprecht ein technisches Problem und eine Nachricht mit Druck. Zeige auf Wunsch eine passende Handlung.",
      "Du erkennst deine Grenzen. Bei Bedarf holt ihr passende Hilfe. Bei akuter Gefahr holt ihr sofort Notfall-Hilfe."
    ],
    einkaufen: [
      "Vergleicht erfundene Angebote. Prüft den Gesamt-Preis. Übt eine Nachricht an den Shop.",
      "Die Person entscheidet selbst. Ihr bestellt nichts. Ihr gebt keine Bank-Daten ein."
    ],
    ki: [
      "Formuliert eine Frage ohne private Daten. Prüft eine erfundene Antwort von einem KI-Programm.",
      "Du zeigst einen Weg zum Prüfen. Du versprichst keine richtige Antwort."
    ],
    handy: [
      "Zeige auf Wunsch eine Einstellung für den Ton. Übt auch den Weg zurück.",
      "Die Person entscheidet über ihre Erreichbarkeit. Du bedienst ihr Handy nur auf ihren Wunsch."
    ]
  };

  global.ALLTAGSKOMPETENZEN = ALLTAGSKOMPETENZEN;
  global.DIGITALPRAXIS_AUFTRAEGE = DIGITALPRAXIS_AUFTRAEGE;
})(typeof globalThis !== "undefined" ? globalThis : window);
