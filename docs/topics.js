const topics = [
  {
    "id": "datenschutz",
    "title": "Meine Daten schützen",
    "icon": "lock",
    "desc": "Private Daten schützen",
    "transfer": "Schau heute bei einer App nach: Was darf sie sehen? Braucht sie das? Du musst nichts ändern. Du entscheidest selbst.",
    "selfAssessment": {
      "question": "Was weißt du schon über den Schutz deiner Daten?",
      "pictogram": "pikto-lock",
      "options": [
        "Noch nicht so viel",
        "Ein bisschen",
        "Schon einiges"
      ]
    },
    "vorhersage": {
      "situation": {
        "leicht": "Du lädst eine neue App: Foto-Spaß. Mit der App machst du Fotos schöner. Die App fragt: Darf ich deine Fotos sehen? Deinen Standort? Deine Kontakte?",
        "einfach": "Du lädst eine neue App herunter: Foto-Spaß. Mit der App kannst du deine Fotos schöner machen. Die App fragt, ob sie deine Fotos, deinen Standort und deine Kontakte sehen darf.",
        "standard": "Du installierst die App Foto-Spaß, mit der du Fotos verschönern kannst. Sie möchte auf deine Fotos, deinen Standort und deine Kontakte zugreifen."
      },
      "question": {
        "leicht": "Was machst du?",
        "einfach": "Was machst du jetzt?",
        "standard": "Wie entscheidest du?"
      },
      "options": [
        { "leicht": "Ich erlaube alles.", "einfach": "Ich erlaube alles.", "standard": "Ich erlaube alles." },
        { "leicht": "Ich erlaube nichts.", "einfach": "Ich erlaube gar nichts.", "standard": "Ich erlaube nichts." },
        { "leicht": "Ich prüfe jede Frage einzeln.", "einfach": "Ich prüfe jede Frage einzeln.", "standard": "Ich prüfe jede Anfrage einzeln." }
      ],
      "aufloesung": {
        "leicht": "So kannst du entscheiden: Fotos: nötig. Die App macht ja Fotos schöner. Kontakte: nicht nötig. Die braucht sie dafür nicht. Standort: kommt darauf an. Willst du den Ort beim Foto sehen? Sonst braucht die App ihn nicht.",
        "einfach": "So kannst du entscheiden: Die Fotos sind nötig, denn die App soll ja Fotos schöner machen. Die Kontakte sind nicht nötig, weil die App sie dafür nicht braucht. Beim Standort kommt es darauf an: Willst du sehen, wo ein Foto gemacht wurde? Sonst braucht die App ihn nicht.",
        "standard": "So kannst du entscheiden: Fotos – nötig, denn die App soll sie ja verschönern. Kontakte – nicht nötig, dafür braucht die App sie nicht. Standort – hängt davon ab, ob du sehen willst, wo ein Foto entstanden ist; sonst braucht die App ihn nicht."
      },
      "pictogram": "pikto-phone"
    },
    "learningGoals": [
      "Was private Daten sind",
      "Welche Daten wirklich nötig sind",
      "Jemand fragt nach deinen Daten? Du entscheidest selbst."
    ],
    "lessons": [
      {
        "title": "Start",
        "module": "Start",
        "icon": "lock",
        "text": [
          {
            "text": "Eine App will Daten von dir. Oder ein Formular im Internet.",
            "pictogram": "pikto-data"
          },
          {
            "text": "Oder du willst selbst etwas teilen. Zum Beispiel ein Foto.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Manche Daten sind dafür nötig. Manche nicht.",
            "pictogram": "pikto-search"
          },
          {
            "text": "Du lernst einen Plan mit 5 Schritten. Mit dem Plan prüfst du. Und du entscheidest selbst.",
            "pictogram": "pikto-plan"
          }
        ],
        "pictogram": "pikto-lock"
      },
      {
        "title": "Deine Daten",
        "module": "Deine Daten",
        "icon": "data",
        "ketteSchritt": 3,
        "text": [
          {
            "text": "Deine Daten sagen etwas über dich.",
            "pictogram": "pikto-data"
          },
          {
            "text": "Zum Beispiel dein Name, deine Adresse und deine Telefon-Nummer.",
            "pictogram": "pikto-data"
          },
          {
            "text": "Auch dein Geburts-Datum, deine Fotos und deine Kontakte.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Und dein Standort. Der Standort zeigt: Hier bist du gerade.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Dein Passwort und deine PIN sind geheim.",
            "pictogram": "pikto-key"
          }
        ],
        "warning": "Manche Daten sind besonders wichtig. Zum Beispiel deine Gesundheit, deine Bank-Daten und dein Ausweis. Mit diesen Daten kann dir jemand sehr schaden. Hier prüfst du besonders genau.",
        "examples": [
          {
            "art": "B",
            "text": "Deine Ärztin fragt: Was tut dir weh? Du sagst es ihr. Sie braucht das für die Behandlung."
          },
          {
            "art": "A",
            "text": "Ein Quiz im Internet fragt nach deinen Krankheiten. Für ein Quiz braucht es die nicht."
          }
        ],
        "remember": "Private Daten gehören zu mir.",
        "practice": {
          "nachFehler": true,
          "art": "B",
          "pruefziel": "Besonders wichtige Daten erkennen – und geben, wenn der Zweck es braucht (Was? Wofür?)",
          "question": "Du fängst eine neue Arbeit an. Die Firma will deine Konto-Nummer. Sie will dir deinen Lohn überweisen. Was machst du?",
          "pictogram": "pikto-bank",
          "hinweis": "Überlege: Wer will die Nummer? Und wofür?",
          "answers": [
            "Ich gebe die Konto-Nummer. Die Firma braucht sie für meinen Lohn.",
            "Ich gebe die Konto-Nummer nicht. Bank-Daten sind besonders wichtig.",
            "Ich gebe die Konto-Nummer. Und ein Foto von meiner Bank-Karte. Dann geht es schneller."
          ],
          "correctIndex": 0,
          "feedbackCorrect": "Die Konto-Nummer ist wichtig. Aber die Firma braucht sie für deinen Lohn. Du kennst die Firma. Dann gibst du sie.",
          "feedbackWrong": [
            null,
            "Bank-Daten sind wichtig. Aber hier gibt es einen klaren Zweck: deinen Lohn. Ohne Konto-Nummer bekommst du kein Geld. Private Daten heißt nicht: immer Nein.",
            "Die Firma braucht nur die Konto-Nummer. Ein Foto von deiner Bank-Karte braucht sie nicht. Mit dem Foto kann jemand mit deiner Karte bezahlen."
          ],
          "remember": "Ich gebe nur nötige Daten weiter."
        },
        "pictogram": "pikto-data"
      },
      {
        "title": "Wer will deine Daten?",
        "module": "Deine Daten",
        "icon": "understand",
        "ketteSchritt": 2,
        "text": [
          {
            "text": "Viele wollen deine Daten. Warum?",
            "pictogram": "pikto-people"
          },
          {
            "text": "Manche brauchen sie. Zum Beispiel für ein Paket.",
            "pictogram": "pikto-house"
          },
          {
            "text": "Manche verdienen Geld mit deinen Daten. Zum Beispiel mit Werbung.",
            "pictogram": "pikto-money"
          },
          {
            "text": "Manche wollen dich betrügen.",
            "pictogram": "pikto-fraud"
          },
          {
            "text": "Darum prüfst du: Wer bekommt meine Daten? Kenne ich den?",
            "pictogram": "pikto-search"
          }
        ],
        "examples": [
          {
            "art": "B",
            "text": "Du meldest dich im Sport-Verein an. Der Verein braucht deinen Namen und deine Adresse."
          },
          {
            "art": "A",
            "text": "Eine fremde SMS will deine Adresse. Sie sagt: Dein Paket wartet. Du hast aber nichts bestellt."
          }
        ],
        "remember": "Ich prüfe: Wer bekommt meine Daten?",
        "vorbildWer": "Alex",
        "vorbild": [
          "Ein Gewinn-Spiel im Internet will die Adresse von Alex.",
          "Und seine Telefon-Nummer.",
          "Alex prüft: Wer will das? Und wofür?",
          "Er kennt die Seite nicht.",
          "Für ein Spiel braucht sie seine Daten nicht.",
          "Er gibt sie nicht ein."
        ],
        "practice": {
          "nachFehler": true,
          "art": "B",
          "pruefziel": "Wer bekommt es? Bekannt und erwartet – oder fremd?",
          "question": "Wer darf dein Geburts-Datum bekommen?",
          "pictogram": "pikto-birthday",
          "hinweis": "Überlege: Wen kennst du? Wer braucht es wirklich?",
          "answers": [
            "Eine fremde Person im Chat. Sie will dir zum Geburtstag gratulieren.",
            "Deine Kranken-Kasse. Du hast dort selbst angerufen.",
            "Eine Seite im Internet. Sie verspricht dir ein Geschenk."
          ],
          "correctIndex": 1,
          "feedbackCorrect": "Deine Kranken-Kasse kennst du. Du hast selbst angerufen. Sie braucht dein Geburts-Datum. So erkennt sie dich. Die anderen kennst du nicht.",
          "feedbackWrong": [
            "Die Person kennst du nicht. Du weißt nicht: Wer ist das wirklich? Für einen Gruß braucht sie dein Geburts-Datum nicht.",
            null,
            "Die Seite kennst du nicht. Für ein Geschenk braucht sie dein Geburts-Datum nicht. Manche wollen so an deine Daten."
          ],
          "remember": "Ich prüfe: Wer bekommt meine Daten?"
        },
        "pictogram": "pikto-person"
      },
      {
        "title": "Nötig oder freiwillig?",
        "module": "Nötig oder nicht?",
        "icon": "check",
        "ketteSchritt": [
          4,
          5
        ],
        "text": [
          {
            "text": "Im Internet füllst du oft ein Formular aus. Zum Beispiel bei einer Anmeldung.",
            "pictogram": "pikto-data"
          },
          {
            "text": "Manche Felder sind Pflicht. Ohne sie geht es nicht weiter.",
            "pictogram": "pikto-warning"
          },
          {
            "text": "Manche Felder sind freiwillig. Die darfst du leer lassen.",
            "pictogram": "pikto-done"
          },
          {
            "text": "Du prüfst: Wofür brauchen die das?",
            "pictogram": "pikto-search"
          },
          {
            "text": "Ein Pflicht-Feld passt gar nicht? Dann musst du dich dort nicht anmelden.",
            "pictogram": "pikto-no"
          }
        ],
        "examples": [
          {
            "art": "B",
            "text": "Du bestellst in einem Shop. Du kennst den Shop. Er braucht deine Adresse für das Paket."
          },
          {
            "art": "A",
            "text": "Beim Bestellen fragt der Shop nach deinem Geburts-Datum. Das Feld ist freiwillig. Du lässt es leer."
          },
          {
            "art": "C",
            "text": "Der Shop fragt: Willst du Werbung per E-Mail? Das entscheidest du selbst."
          }
        ],
        "remember": "Ich gebe nur nötige Daten weiter.",
        "vorbildWer": "Tilda",
        "vorbild": [
          "Tilda meldet sich im Internet bei der Bücherei an.",
          "Das Formular fragt nach ihrem Namen und ihrer Adresse. Das ist Pflicht.",
          "Tilda prüft: Wofür? Die Bücherei braucht das für den Ausweis. Das ist nötig.",
          "Die Telefon-Nummer ist freiwillig.",
          "Tilda lässt das Feld leer."
        ],
        "practice": {
          "typ": "felder",
          "nachFehler": true,
          "remember": "Ich gebe nur nötige Daten weiter.",
          "question": "Was gibst du bei der Fitness-App an?",
          "art": "A+B+C",
          "pruefziel": "Pflicht, freiwillig und Zweck getrennt prüfen: Was passt zu meinem Ziel?",
          "hinweis": "Überlege: Was willst du mit der App? Welche Angaben passen dazu? Welche Felder sind freiwillig? Du kannst auch erst prüfen.",
          "situation": {
            "leicht": "Du willst eine Fitness-App nutzen. Sie zählt deine Schritte. Und sie zeigt: So viele Kalorien hast du verbraucht. Das willst du sehen. Für die App brauchst du ein Konto."
          },
          "formular": {
            "titel": "Fitness-App: Konto anlegen"
          },
          "felder": [
            {
              "name": "E-Mail",
              "pflicht": true,
              "zweck": "passt",
              "wofuer": "Für dein Konto. Mit der E-Mail meldest du dich an.",
              "rueckmeldung": {
                "angegeben": "Pflicht heißt nur: Ohne E-Mail geht es nicht weiter. Hier passt sie auch zum Zweck. Mit der E-Mail meldest du dich in deinem Konto an.",
                "leer": "Pflicht heißt: Ohne E-Mail geht es nicht weiter. Die E-Mail passt hier zum Zweck. Willst du die App nutzen? Dann gib sie an. Sonst nutzt du die App nicht."
              }
            },
            {
              "name": "Gewicht",
              "pflicht": false,
              "zweck": "deine-wahl",
              "sensibel": true,
              "wofuer": "Mit dem Gewicht berechnen wir deine Kalorien.",
              "rueckmeldung": {
                "angegeben": "Das Feld ist freiwillig. Du willst deine Kalorien sehen. Dafür braucht die App dein Gewicht. Das passt zu deinem Ziel.",
                "leer": "Das Feld ist freiwillig. Du kannst Nein sagen. Dann bekommt die App dein Gewicht nicht. Deine Kalorien kann sie dann vielleicht nicht berechnen. Die Schritte zählt sie trotzdem. Du entscheidest."
              }
            },
            {
              "name": "Telefon-Nummer",
              "pflicht": false,
              "zweck": "passt-nicht",
              "wofuer": "Für Angebote per SMS.",
              "rueckmeldung": {
                "angegeben": "Das Feld ist freiwillig. Die Nummer ist nur für Werbung. Für Schritte und Kalorien braucht die App sie nicht.",
                "leer": "Das Feld ist freiwillig. Die Nummer ist nur für Werbung. Für dein Ziel braucht die App sie nicht."
              }
            },
            {
              "name": "Geburts-Datum",
              "pflicht": false,
              "zweck": "passt-nicht",
              "wofuer": "Wir gratulieren dir zum Geburtstag.",
              "rueckmeldung": {
                "angegeben": "Das Feld ist freiwillig. Der Gruß zum Geburtstag gehört nicht zu deinem Ziel. Für Schritte und Kalorien braucht die App das nicht.",
                "leer": "Das Feld ist freiwillig. Der Gruß zum Geburtstag gehört nicht zu deinem Ziel."
              }
            }
          ],
          "ausweg": {
            "nichtNutzen": "Ich lege kein Konto an."
          },
          "auswegRueckmeldung": {
            "nichtNutzen": "Das ist deine Entscheidung. Das ist in Ordnung. Dann nutzt du die App nicht."
          }
        },
        "pictogram": "pikto-data"
      },
      {
        "title": "Eine App will etwas sehen",
        "module": "Nötig oder nicht?",
        "icon": "lock",
        "ketteSchritt": 4,
        "text": [
          {
            "text": "Apps fragen oft: Darf ich etwas sehen?",
            "pictogram": "pikto-phone"
          },
          {
            "text": "Zum Beispiel deine Fotos, deine Kontakte oder deinen Standort.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Du prüfst: Was macht die App? Braucht sie das dafür?",
            "pictogram": "pikto-search"
          },
          {
            "text": "Manchmal braucht sie nur ein bisschen. Zum Beispiel den Standort nur beim Benutzen.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Eine Erlaubnis kannst du oft später in den Einstellungen ändern.",
            "pictogram": "pikto-lock"
          }
        ],
        "examples": [
          {
            "art": "A",
            "text": "Eine Taschenlampen-App will deine Kontakte. Für Licht braucht sie die nicht."
          },
          {
            "art": "B",
            "text": "Eine Karten-App zeigt dir den Weg. Dafür braucht sie deinen Standort."
          },
          {
            "art": "C",
            "text": "Eine Wetter-App will deinen Standort. Willst du Warnungen unterwegs? Dann braucht sie ihn. Willst du nur das Wetter in deiner Stadt? Dann tippst du die Stadt selbst ein."
          }
        ],
        "remember": "Was braucht die App? Ich erlaube nur das.",
        "practice": {
          "nachFehler": true,
          "art": "C",
          "pruefziel": "Wie viel davon ist nötig? Umfang einer Erlaubnis passend zum Zweck",
          "question": "Eine App macht aus einem Foto eine Post-Karte. Du willst ein Foto verschicken. Auf dem Handy erscheint: Soll die App deine Fotos sehen? Was machst du?",
          "pictogram": "pikto-photo",
          "hinweis": "Überlege: Wie viele Fotos braucht die App für deine Karte?",
          "answers": [
            "Nur ausgewählte Fotos erlauben. Ich wähle das Foto aus.",
            "Alle Fotos erlauben. Dann muss ich nicht lange suchen.",
            "Keine Fotos erlauben. Fotos sind privat."
          ],
          "correctIndex": 0,
          "feedbackCorrect": "Die App braucht nur dieses eine Foto. Viele Handys bieten dafür: Ausgewählte Fotos. Dann sieht die App deine anderen Fotos nicht.",
          "feedbackWrong": [
            null,
            "Dann sieht die App alle deine Fotos. Für eine Karte braucht sie aber nur eins. Das ist mehr als nötig.",
            "Dann kann die App keine Karte machen. Für die Karte braucht sie ein Foto. Gib ihr nur das eine Foto."
          ],
          "remember": "Was braucht die App? Ich erlaube nur das."
        },
        "pictogram": "pikto-phone"
      },
      {
        "title": "Wer sieht dein Profil?",
        "module": "Wer sieht es?",
        "icon": "data",
        "ketteSchritt": 2,
        "text": [
          {
            "text": "In vielen Apps hast du ein Profil.",
            "pictogram": "pikto-person"
          },
          {
            "text": "Dort stehen Dinge über dich. Zum Beispiel dein Name, dein Foto oder dein Wohnort.",
            "pictogram": "pikto-data"
          },
          {
            "text": "Du prüfst: Wer kann das sehen? Alle im Internet? Nur deine Freunde? Nur du?",
            "pictogram": "pikto-search"
          },
          {
            "text": "Das kannst du oft einstellen. Und später wieder ändern.",
            "pictogram": "pikto-lock"
          }
        ],
        "examples": [
          {
            "art": "B",
            "text": "Dein Name steht im Profil. So finden dich deine Freunde."
          },
          {
            "art": "C",
            "text": "Dein Wohnort: Sollen Fremde ihn sehen? Oder nur deine Freunde? Oder niemand? Das entscheidest du."
          }
        ],
        "remember": "Ich wähle aus: Wer sieht meine Daten?",
        "practice": {
          "nachFehler": true,
          "art": "C",
          "pruefziel": "Wer kann es sehen? Sichtbarkeit passend zum eigenen Ziel einstellen",
          "question": "In einer App hast du ein Profil. Dort steht deine Telefon-Nummer. Deine Freunde aus der App sollen dich anrufen können. Wer soll die Nummer sehen?",
          "pictogram": "pikto-person",
          "hinweis": "Überlege: Wer soll dich anrufen können?",
          "answers": [
            "Alle Menschen in der App.",
            "Nur meine Freunde.",
            "Niemand. Die Nummer ist privat."
          ],
          "correctIndex": 1,
          "feedbackCorrect": "Deine Freunde sollen dich anrufen können. Dafür reicht: Nur Freunde. Fremde brauchen deine Nummer nicht.",
          "feedbackWrong": [
            "Dann sehen auch Fremde deine Nummer. Das ist mehr als nötig. Für deine Freunde reicht: Nur Freunde.",
            null,
            "Das darfst du einstellen. Aber dann können dich deine Freunde nicht anrufen. Das wolltest du ja. Dafür reicht: Nur Freunde."
          ],
          "remember": "Ich wähle aus: Wer sieht meine Daten?"
        },
        "pictogram": "pikto-person"
      },
      {
        "title": "Fotos prüfen",
        "module": "Wer sieht es?",
        "icon": "photo",
        "ketteSchritt": 5,
        "text": [
          {
            "text": "Du willst ein Foto schicken oder zeigen.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Prüfe vorher: Was sieht man auf dem Foto? Und wer bekommt es?",
            "pictogram": "pikto-search"
          },
          {
            "text": "Ist eine andere Person auf dem Foto? Dann fragst du sie vorher.",
            "pictogram": "pikto-people"
          },
          {
            "text": "Ein Foto ist verschickt? Dann kannst du es oft nicht zurückholen.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Darum prüfst du vorher.",
            "pictogram": "pikto-done"
          }
        ],
        "examples": [
          {
            "art": "C",
            "text": "Du willst ein Foto von deinem Kollegen in die Gruppe schicken. Frag ihn vorher. Er entscheidet mit."
          },
          {
            "art": "A",
            "text": "Im Hintergrund sieht man deine Haus-Nummer. Die muss niemand sehen."
          }
        ],
        "remember": "Ich prüfe Fotos vor dem Senden.",
        "practice": {
          "nachFehler": true,
          "art": "C",
          "pruefziel": "Ich entscheide – Daten anderer: Menschen auf dem Foto entscheiden mit",
          "question": "Du hast auf einer Feier ein Foto gemacht. Darauf sind 3 Freunde. Du willst es in deinen Status stellen. Was machst du?",
          "pictogram": "pikto-people",
          "hinweis": "Überlege: Wer ist noch auf dem Foto? Wer entscheidet mit?",
          "answers": [
            "Ich stelle es gleich rein. Ich habe das Foto ja gemacht.",
            "Ich stelle es nur für 24 Stunden rein. Dann ist es wieder weg.",
            "Ich frage die 3 vorher. Sagen alle Ja? Dann stelle ich es rein."
          ],
          "correctIndex": 2,
          "feedbackCorrect": "Auf dem Foto sind auch deine Freunde. Sie entscheiden mit. Sagt einer Nein? Dann stellst du es nicht rein.",
          "feedbackWrong": [
            "Das Foto zeigt auch deine Freunde. Sie entscheiden mit. Frag sie vorher.",
            "Auch in 24 Stunden kann jemand das Foto speichern. Dann ist es nicht weg. Frag deine Freunde vorher.",
            null
          ],
          "remember": "Fotos von anderen: erst fragen."
        },
        "pictogram": "pikto-photo"
      },
      {
        "title": "Standort teilen",
        "module": "Wer sieht es?",
        "icon": "check",
        "ketteSchritt": 4,
        "text": [
          {
            "text": "Du kannst deinen Standort teilen. Dann sehen andere: Hier bist du gerade.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Prüfe: Wer sieht meinen Standort? Und wie lange?",
            "pictogram": "pikto-search"
          },
          {
            "text": "Oft kannst du wählen: nur kurz. Oder für immer.",
            "pictogram": "pikto-clock"
          },
          {
            "text": "Du kannst das Teilen später wieder ausschalten.",
            "pictogram": "pikto-lock"
          }
        ],
        "examples": [
          {
            "art": "B",
            "text": "Du fährst allein zu einem neuen Ort. Deine Betreuerin will wissen: Bist du gut angekommen? Du teilst deinen Standort mit ihr. Bis du da bist."
          },
          {
            "art": "A",
            "text": "Ein Spiel zeigt deinen Standort allen Spielern. Das braucht das Spiel nicht."
          }
        ],
        "remember": "Ich teile meinen Standort nicht einfach.",
        "practice": {
          "nachFehler": true,
          "art": "C",
          "pruefziel": "Wer und wie lange? Standort nur so weit teilen, wie der Zweck es braucht",
          "question": "Du gehst mit 3 Freunden auf ein Konzert. Ihr wollt euch vor dem Eingang treffen. In eurer Chat-Gruppe sind aber 30 Leute. Wie teilst du deinen Standort?",
          "pictogram": "pikto-location",
          "hinweis": "Überlege: Wer braucht deinen Standort? Und wie lange?",
          "answers": [
            "Mit allen 30 Leuten. Für immer.",
            "Nur mit den 3 Freunden. Für immer.",
            "Mit den 3 Freunden. Bis zum Treffen."
          ],
          "correctIndex": 2,
          "feedbackCorrect": "Nur die 3 brauchen deinen Standort. Und nur bis zum Treffen. Du darfst auch Nein sagen. Dann schreibt ihr euch: Hier bin ich.",
          "feedbackWrong": [
            "Dann sehen 30 Leute immer deinen Standort. Für das Treffen brauchen ihn nur 3. Und nur kurz.",
            "Das sind die richtigen Leute. Aber für immer ist mehr als nötig. Für das Treffen reicht eine kurze Zeit.",
            null
          ],
          "remember": "Ich teile meinen Standort nur so lange wie nötig."
        },
        "pictogram": "pikto-location"
      },
      {
        "title": "Eine Nachricht will deine Daten",
        "module": "Nachrichten",
        "icon": "message",
        "ketteSchritt": 1,
        "text": [
          {
            "text": "Manchmal kommt eine Nachricht. Oder eine E-Mail. Sie will Daten von dir.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Du hast das nicht erwartet? Dann mache Stopp.",
            "pictogram": "pikto-pause"
          },
          {
            "text": "Prüfe genauso: Wer will das? Wofür?",
            "pictogram": "pikto-search"
          },
          {
            "text": "Du bist unsicher? Dann gib noch nichts ein. Hol dir Unterstützung.",
            "pictogram": "pikto-help"
          },
          {
            "text": "Mehr dazu lernst du im Thema Betrug.",
            "pictogram": "pikto-fraud"
          }
        ],
        "examples": [
          {
            "art": "C",
            "text": "Deine Freundin schreibt: Wie ist deine neue Adresse? Du kennst sie. Du entscheidest selbst."
          },
          {
            "art": "A",
            "text": "Eine fremde E-Mail sagt: Bestätige deine Daten. Sonst sperren wir dein Konto. Du kennst den Absender nicht."
          }
        ],
        "remember": "Unsicher? Noch nichts freigeben.",
        "vorbildWer": "Alex",
        "vorbild": [
          "Alex bekommt eine E-Mail.",
          "Er soll seine Adresse bestätigen.",
          "Alex macht Stopp.",
          "Er prüft: Wer schreibt mir? Er kennt den Absender nicht.",
          "Er gibt nichts ein.",
          "Er ist noch unsicher. Dann zeigt er die E-Mail seiner Betreuerin."
        ],
        "practice": {
          "nachFehler": true,
          "art": "A",
          "pruefziel": "Stopp und Wer? Unerwartete Anfrage selbst über einen bekannten Weg prüfen (Brücke Betrug)",
          "question": "Du bekommst eine SMS: Hier ist deine Bank. Bitte bestätige dein Geburts-Datum. Tippe dafür auf den Link. Was machst du?",
          "pictogram": "pikto-message",
          "hinweis": "Überlege: Weißt du sicher, wer schreibt?",
          "answers": [
            "Ich tippe auf den Link. Meine Bank kenne ich ja.",
            "Ich schreibe mein Geburts-Datum zurück. Das ist ja nicht geheim.",
            "Ich gebe nichts ein. Ich rufe die Nummer auf meiner Bank-Karte an."
          ],
          "correctIndex": 2,
          "feedbackCorrect": "Du weißt nicht: Schreibt wirklich deine Bank? Das prüfst du selbst. Mit einer bekannten Nummer.",
          "feedbackWrong": [
            "Jeder kann schreiben: Hier ist deine Bank. Der Link kann zu einer falschen Seite führen. Ruf lieber selbst an.",
            "Auch das Geburts-Datum nutzen Betrüger. Du weißt nicht: Wer schreibt wirklich? Prüfe das zuerst selbst.",
            null
          ],
          "remember": "Ich prüfe erst: Wer will meine Daten?"
        },
        "pictogram": "pikto-message"
      },
      {
        "title": "Dein Plan für deine Daten",
        "module": "Handlungsplan",
        "icon": "check",
        "erinnern": true,
        "erinnernFrage": {
          "leicht": "Du kennst schon alle 5 Schritte. Weißt du sie noch? Denk kurz nach. Dann tippe auf: Zeig mir den Plan.",
          "einfach": "Du kennst schon alle 5 Schritte. Weißt du sie noch? Überleg kurz, bevor du den Plan aufdeckst.",
          "standard": "Alle fünf Schritte kennst du schon. Weißt du sie noch? Überleg kurz und deck dann den Plan auf."
        },
        "erinnernKnopf": {
          "leicht": "Zeig mir den Plan",
          "einfach": "Zeig mir den Plan",
          "standard": "Plan aufdecken"
        },
        "text": [
          {
            "text": "Das ist dein Plan für deine Daten:",
            "pictogram": "pikto-plan"
          }
        ],
        "bullets": [
          {
            "text": "Stopp. Ich prüfe zuerst.",
            "pictogram": "pikto-pause"
          },
          {
            "text": "Wer bekommt es? Wer kann es sehen?",
            "pictogram": "pikto-person"
          },
          {
            "text": "Was genau soll ich geben?",
            "pictogram": "pikto-data"
          },
          {
            "text": "Wofür? Wie viel davon ist nötig?",
            "pictogram": "pikto-search"
          },
          {
            "text": "Ich entscheide.",
            "pictogram": "pikto-done"
          }
        ],
        "remember": "Erst prüfen. Dann entscheide ich.",
        "pictogram": "pikto-plan"
      },
      {
        "title": "Das merke ich mir",
        "module": "Zusammenfassung",
        "icon": "remember",
        "mitPlan": "kurz",
        "erinnernFrage": {
          "leicht": "Was weißt du noch? Wie geht dein Plan? Denk kurz nach. Dann tippe auf: Zeig mir den Plan und die Regeln.",
          "einfach": "Was weißt du noch aus diesem Thema, und wie geht dein Plan? Überleg kurz, bevor du Plan und Regeln aufdeckst.",
          "standard": "Was ist dir aus diesem Kapitel geblieben – und wie geht dein Plan? Überleg kurz und deck dann Plan und Regeln auf."
        },
        "erinnernKnopf": {
          "leicht": "Zeig mir den Plan und die Regeln",
          "einfach": "Zeig mir den Plan und die Regeln",
          "standard": "Plan und Regeln aufdecken"
        },
        "text": [
          {
            "text": "Das sind die wichtigsten Regeln aus diesem Thema.",
            "pictogram": "pikto-done"
          }
        ],
        "bullets": [],
        "pictogram": "pikto-done"
      }
    ],
    "quizQuestions": [
      {
        "nachFehler": true,
        "art": "B",
        "pruefziel": "Wofür? Daten geben, wenn der Zweck klar ist (nicht immer Nein)",
        "question": "Du meldest dich für einen Koch-Kurs an. Die Kurs-Leitung will deine Telefon-Nummer. Fällt der Kurs aus? Dann ruft sie dich an. Was machst du?",
        "pictogram": "pikto-phone",
        "hinweis": "Überlege: Wofür will die Kurs-Leitung die Nummer?",
        "answers": [
          "Ich gebe keine Nummer. Telefon-Nummern sind privat.",
          "Ich gebe meine Telefon-Nummer. Dann bekomme ich Bescheid.",
          "Ich gebe meine Nummer und meine Adresse. Dann erreichen sie mich sicher."
        ],
        "correctIndex": 1,
        "feedbackCorrect": "Die Kurs-Leitung braucht die Nummer für einen klaren Zweck. Du kennst sie. Dann ist das in Ordnung.",
        "feedbackWrong": [
          "Private Daten heißt nicht: immer Nein. Hier gibt es einen klaren Zweck. Ohne Nummer bekommst du keinen Bescheid.",
          null,
          "Die Adresse braucht die Kurs-Leitung dafür nicht. Gib nur, was für den Zweck nötig ist."
        ],
        "remember": "Ich gebe nur nötige Daten weiter."
      },
      {
        "nachFehler": true,
        "hinweis": "Frag dich: Braucht die Seite deine Adresse wirklich für ein Video?",
        "question": "Eine Internet-Seite will deine Adresse. Erst dann zeigt sie dir ein Video. Was machst du?",
        "pictogram": "pikto-house",
        "answers": [
          "Ich gebe die Adresse ein.",
          "Ich gebe meine E-Mail-Adresse ein.",
          "Ich gebe die Adresse nicht ein."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Für ein Video braucht niemand deine Adresse. Das passt nicht zum Zweck.",
        "feedbackWrong": [
          "Für ein Video braucht niemand deine Adresse. Das passt nicht zum Zweck.",
          "Auch die E-Mail-Adresse braucht die Seite für ein Video nicht. Das passt nicht zum Zweck.",
          null
        ],
        "remember": "Ich gebe nur nötige Daten weiter.",
        "art": "A",
        "pruefziel": "Wofür? Passt die Angabe zum Zweck?"
      },
      {
        "nachFehler": true,
        "hinweis": "Frag dich: Wofür braucht eine App deine Telefon-Nummer?",
        "question": "Eine kostenlose App fragt beim Anmelden nach deiner Telefon-Nummer. Was machst du?",
        "pictogram": "pikto-money",
        "answers": [
          "Ich prüfe: Braucht die App das? Sonst lasse ich das Feld leer.",
          "Ich gebe die Telefon-Nummer ein. Sonst geht die App nicht.",
          "Ich gebe eine fremde Nummer ein. Dann bleibt meine Nummer geheim."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Du prüfst zuerst: Wofür braucht die App die Nummer? Ist sie nicht nötig? Dann lässt du das Feld leer.",
        "feedbackWrong": [
          null,
          "Prüfe zuerst: Braucht die App deine Nummer wirklich? Sonst kann sie an Fremde gehen.",
          "Die Nummer von anderen Menschen gehört dir nicht."
        ],
        "remember": "Ich gebe nur nötige Daten weiter.",
        "art": "A",
        "pruefziel": "Wofür? Erst selbst prüfen, sonst leer lassen"
      },
      {
        "nachFehler": true,
        "art": "A",
        "pruefziel": "Wofür? Und: „später ändern“ ist kein Grund für unnötige Erlaubnisse",
        "question": "Du lädst eine Wecker-App. Sie fragt: Darf ich deine Kontakte sehen? Was machst du?",
        "pictogram": "pikto-clock",
        "hinweis": "Überlege: Was macht ein Wecker? Braucht er dafür Kontakte?",
        "answers": [
          "Ich erlaube es. Sonst klingelt der Wecker vielleicht nicht.",
          "Ich erlaube es. Ich kann das ja später wieder ändern.",
          "Ich erlaube es nicht. Der Wecker klingelt auch ohne Kontakte."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Für einen Wecker braucht die App keine Kontakte. Das passt nicht zum Zweck.",
        "feedbackWrong": [
          "Ein Wecker braucht keine Kontakte zum Klingeln. Das passt nicht zum Zweck.",
          "Ändern kannst du die Erlaubnis später. Aber dann hat die App deine Kontakte schon gesehen. Darum prüfst du vorher.",
          null
        ],
        "remember": "Was braucht die App? Ich erlaube nur das."
      },
      {
        "nachFehler": true,
        "art": "C",
        "pruefziel": "Wie viel ist nötig? Hier braucht der Zweck mehr: Immer",
        "question": "Dein Handy hat eine Funktion: Handy finden. Ist dein Handy weg? Dann zeigt sie dir den Ort von deinem Handy. Die Funktion fragt nach deinem Standort. Was passt?",
        "pictogram": "pikto-location",
        "hinweis": "Überlege: Wann brauchst du die Funktion? Benutzt du dann dein Handy?",
        "answers": [
          "Nur beim Benutzen erlauben.",
          "Nicht erlauben.",
          "Immer erlauben."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Dein Handy ist weg? Dann benutzt du es nicht. Die Funktion muss es trotzdem finden. Dafür braucht sie den Standort immer.",
        "feedbackWrong": [
          "Dein Handy ist weg? Dann benutzt du es nicht. Dann findet die Funktion es auch nicht. Hier braucht sie den Standort immer.",
          "Das darfst du so wählen. Aber dann hilft dir die Funktion nicht. Dein Handy ist weg? Dann findest du es nicht.",
          null
        ],
        "remember": "Was braucht die App? Ich erlaube nur das."
      },
      {
        "nachFehler": true,
        "art": "A",
        "pruefziel": "Was genau? Nur den privaten Teil entfernen, nicht alles verweigern",
        "question": "Du willst einer Freundin ein Foto von deinem neuen Zimmer schicken. Auf dem Foto liegt ein Brief mit deiner Adresse. Was machst du?",
        "pictogram": "pikto-house",
        "hinweis": "Überlege: Welcher Teil vom Foto ist privat?",
        "answers": [
          "Ich schicke ein Foto ohne den Brief.",
          "Ich schicke das Foto so.",
          "Ich schicke gar keine Fotos mehr."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Nur der Brief ist privat. So geht das: Du schneidest den Brief weg. Oder du machst ein neues Foto ohne Brief.",
        "feedbackWrong": [
          null,
          "Dann können andere deine Adresse lesen. Die Adresse muss niemand sehen.",
          "Das ist nicht nötig. Nur der Brief ist das Problem. Ohne Brief kannst du das Foto schicken."
        ],
        "remember": "Ich prüfe Fotos vor dem Senden.",
        "schluessel": "Auf dem Foto sieht man einen Brief mit Adresse. Was ist besser?",
        "id": "datenschutz/quiz/foto-brief"
      },
      {
        "nachFehler": true,
        "art": "–",
        "pruefziel": "Rückfall: unsicher – noch nichts freigeben, erst prüfen oder Unterstützung holen",
        "question": "Du lädst ein neues Spiel auf dein Handy. Das Spiel fragt nach deiner Adresse. Du weißt nicht warum. Was machst du?",
        "pictogram": "pikto-house",
        "hinweis": "Überlege: Weißt du, wofür die App deine Adresse will?",
        "answers": [
          "Ich trage die Adresse ein. Die App wird sie schon brauchen.",
          "Ich trage noch nichts ein. Ich prüfe erst: Wofür?",
          "Ich trage eine falsche Adresse ein. Das merkt die App nicht."
        ],
        "correctIndex": 1,
        "feedbackCorrect": "Du bist unsicher? Dann gibst du noch nichts frei. Erst prüfen. Oder Unterstützung holen.",
        "feedbackWrong": [
          "Du weißt nicht: Wofür will die App die Adresse? Dann gib noch nichts ein. Erst prüfen.",
          null,
          "Eine falsche Adresse ist keine gute Lösung. Vielleicht braucht die App sie ja wirklich. Prüfe erst: Wofür?"
        ],
        "remember": "Unsicher? Noch nichts freigeben.",
        "schluessel": "Eine App fragt nach deiner Adresse. Du weißt nicht warum. Was ist besser?",
        "id": "datenschutz/quiz/spiel-adresse"
      },
      {
        "nachFehler": true,
        "art": "–",
        "pruefziel": "Folgen kennen: Erlaubnis änderbar – Verschicktes oft nicht zurückholbar",
        "question": "Vor einem Monat hast du einer App deinen Standort erlaubt. Und du hast ein Foto in eine Gruppe geschickt. Was kannst du jetzt noch ändern?",
        "pictogram": "pikto-lock",
        "hinweis": "Überlege: Was liegt noch bei dir? Und was haben andere schon?",
        "answers": [
          "Die Erlaubnis. Das Foto haben andere vielleicht schon gespeichert.",
          "Beides. Ich lösche das Foto einfach in der Gruppe. Dann ist es weg.",
          "Gar nichts. Eine Erlaubnis gilt für immer."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Eine Erlaubnis kannst du oft ändern. Ein verschicktes Foto kannst du oft nicht zurückholen. Darum prüfst du vorher.",
        "feedbackWrong": [
          null,
          "Die Erlaubnis kannst du in den Einstellungen ändern. Das Foto aber vielleicht nicht mehr. Andere können es schon gespeichert haben.",
          "Die Erlaubnis für den Standort kannst du noch ändern. In den Einstellungen. Das lohnt sich."
        ],
        "remember": "Ich prüfe Fotos vor dem Senden."
      },
      {
        "nachFehler": true,
        "hinweis": "Denk an deinen Plan aus diesem Thema. Womit fängt er an?",
        "question": "Was ist eine gute Regel für deine Daten?",
        "pictogram": "pikto-lock",
        "answers": [
          "Immer sofort eingeben. Das geht schnell.",
          "Nie etwas eingeben.",
          "Erst prüfen. Dann entscheiden."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Erst prüfst du: Wer? Was? Wofür? Dann entscheidest du. Manchmal gibst du Daten. Manchmal nicht.",
        "feedbackWrong": [
          "Sofort eingeben ist zu schnell. Prüfe erst: Wer will die Daten? Und wofür?",
          "Du darfst Nein sagen. Manchmal braucht jemand deine Daten aber wirklich. Wichtig ist: Erst prüfen. Dann selbst entscheiden.",
          null
        ],
        "remember": "Erst prüfen. Dann entscheide ich.",
        "art": "–",
        "pruefziel": "Der Plan: erst prüfen, dann selbst entscheiden (nicht immer Nein)"
      },
      {
        "id": "datenschutz/quiz/foto-publikum-zustimmung",
        "nachFehler": true,
        "art": "C",
        "pruefziel": "Wer sieht es? Ich halte mich an das Publikum, für das die abgebildete Person Ja gesagt hat. Für ein weiteres Publikum frage ich vor dem Teilen.",
        "question": "Deine Kollegin ist auf einem Foto. Sie sagt: Bitte nur an Lea schicken. Du willst das Foto in deinem Status zeigen. Dort sehen es auch andere Kontakte. Was machst du?",
        "pictogram": "pikto-photo",
        "hinweis": "Überlege: Für wen hat deine Kollegin Ja gesagt?",
        "answers": [
          "Ich schicke das Foto nur an Lea.",
          "Ich zeige es in meinem Status. Dort sind nur meine Kontakte.",
          "Ich zeige es in meinem Status. Danach frage ich meine Kollegin."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Deine Kollegin hat nur Ja zu Lea gesagt. Im Status sehen es auch andere. Dafür fragst du deine Kollegin vorher. Sagt sie Nein? Dann zeigst du das Foto dort nicht.",
        "feedbackWrong": [
          null,
          "Deine Kollegin hat nur Ja zu Lea gesagt. Im Status sehen es auch andere. Für den Status fragst du deine Kollegin vorher.",
          "Nach dem Teilen können andere das Foto schon gespeichert haben. Frag deine Kollegin vorher. Sagt sie Nein? Dann zeigst du das Foto dort nicht."
        ],
        "remember": "Fotos von anderen: erst fragen."
      }
    ],
    "helpQuestions": [
      "Wer bekommt meine Daten? Wer kann sie sehen?",
      "Was genau soll ich geben?",
      "Wofür? Ist das nötig?",
      "Brauche ich Unterstützung?"
    ],
    "memoryRules": [
      "Stopp. Ich prüfe zuerst.",
      "Wer bekommt es? Wer kann es sehen?",
      "Was genau soll ich geben?",
      "Wofür? Wie viel davon ist nötig?",
      "Ich entscheide.",
      "Unsicher? Noch nichts freigeben. Erst prüfen oder Unterstützung holen."
    ],
    "qrLink": "index.html#thema-datenschutz",
    "qrShortLink": "index.html#thema-datenschutz:kurz",
    "qrQuizLink": "index.html#thema-datenschutz:quiz",
    "qrMemoryLink": "index.html#thema-datenschutz:merk",
    "einfachQuiz": [
      0,
      1,
      9
    ],
    "einfachLessons": [
      {
        "title": "Deine Daten",
        "module": "Einfach",
        "pictogram": "pikto-data",
        "icon": "lock",
        "ketteSchritt": 3,
        "text": [
          "Deine Daten sagen etwas über dich.",
          "Zum Beispiel dein Name, deine Adresse, deine Fotos und dein Standort.",
          "Manche Daten sind besonders wichtig. Zum Beispiel deine Gesundheit und deine Bank-Daten.",
          "Dein Passwort ist geheim.",
          "Du entscheidest: Wer bekommt deine Daten?"
        ],
        "examples": [
          {
            "art": "B",
            "text": "Deine Ärztin fragt: Was tut dir weh? Du sagst es ihr. Sie braucht das für die Behandlung."
          },
          {
            "art": "A",
            "text": "Ein Quiz im Internet fragt nach deinen Krankheiten. Für ein Quiz braucht es die nicht."
          }
        ],
        "remember": "Private Daten gehören zu mir.",
        "vorbildWer": "Alex",
        "vorbild": [
          "Alex will ein Bank-Konto.",
          "Die Bank fragt nach seinem Ausweis.",
          "Alex denkt: Das sind besonders wichtige Daten.",
          "Er prüft: Wofür will die Bank den Ausweis? Mit dem Ausweis prüft die Bank: Ist das wirklich Alex?",
          "Das passt zum Bank-Konto.",
          "Alex entscheidet: Er zeigt den Ausweis."
        ],
        "practice": {
          "nachFehler": true,
          "art": "B",
          "pruefziel": "Besonders wichtige Daten erkennen – und geben, wenn der Zweck es braucht (Was? Wofür?)",
          "question": "Du fängst eine neue Arbeit an. Die Firma will deine Konto-Nummer. Sie will dir deinen Lohn überweisen. Was machst du?",
          "pictogram": "pikto-bank",
          "hinweis": "Überlege: Wer will die Nummer? Und wofür?",
          "answers": [
            "Ich gebe die Konto-Nummer. Die Firma braucht sie für meinen Lohn.",
            "Ich gebe die Konto-Nummer nicht. Bank-Daten sind besonders wichtig.",
            "Ich gebe die Konto-Nummer. Und ein Foto von meiner Bank-Karte. Dann geht es schneller."
          ],
          "correctIndex": 0,
          "feedbackCorrect": "Die Konto-Nummer ist wichtig. Aber die Firma braucht sie für deinen Lohn. Du kennst die Firma. Dann gibst du sie.",
          "feedbackWrong": [
            null,
            "Bank-Daten sind wichtig. Aber hier gibt es einen klaren Zweck: deinen Lohn. Ohne Konto-Nummer bekommst du kein Geld. Private Daten heißt nicht: immer Nein.",
            "Die Firma braucht nur die Konto-Nummer. Ein Foto von deiner Bank-Karte braucht sie nicht. Mit dem Foto kann jemand mit deiner Karte bezahlen."
          ],
          "remember": "Ich gebe nur nötige Daten weiter."
        }
      },
      {
        "title": "Nötig oder nicht?",
        "module": "Einfach",
        "pictogram": "pikto-search",
        "icon": "check",
        "ketteSchritt": 4,
        "text": [
          "Eine App oder ein Formular will Daten von dir.",
          "Du prüfst: Wofür sind die Daten? Und welche Daten passen dazu?",
          "In einem Formular gibt es Pflicht-Felder. Es gibt auch freiwillige Felder. Freiwillige Felder darfst du leer lassen.",
          "Du bist unsicher? Dann gib noch nichts ein. Hol dir Unterstützung."
        ],
        "examples": [
          {
            "art": "B",
            "text": "Ein Shop braucht deine Adresse für das Paket."
          },
          {
            "art": "A",
            "text": "Eine Taschenlampen-App will deine Kontakte."
          },
          {
            "art": "C",
            "text": "Eine Wetter-App will deinen Standort. Oder du tippst deine Stadt selbst ein."
          }
        ],
        "remember": "Ich gebe nur nötige Daten weiter.",
        "vorbildWer": "Tilda",
        "vorbild": [
          "Tilda meldet sich im Internet bei der Bücherei an.",
          "Das Formular fragt nach ihrem Namen und ihrer Adresse. Das ist Pflicht.",
          "Tilda prüft: Wofür? Die Bücherei braucht das für den Ausweis. Das ist nötig.",
          "Die Telefon-Nummer ist freiwillig.",
          "Tilda lässt das Feld leer."
        ],
        "practice": {
          "typ": "felder",
          "nachFehler": true,
          "remember": "Ich gebe nur nötige Daten weiter.",
          "question": "Was gibst du bei der Fitness-App an?",
          "art": "A+B+C",
          "pruefziel": "Pflicht, freiwillig und Zweck getrennt prüfen: Was passt zu meinem Ziel?",
          "hinweis": "Überlege: Was willst du mit der App? Welche Angaben passen dazu? Welche Felder sind freiwillig? Du kannst auch erst prüfen.",
          "situation": {
            "leicht": "Du willst eine Fitness-App nutzen. Sie zählt deine Schritte. Und sie zeigt: So viele Kalorien hast du verbraucht. Das willst du sehen. Für die App brauchst du ein Konto."
          },
          "formular": {
            "titel": "Fitness-App: Konto anlegen"
          },
          "felder": [
            {
              "name": "E-Mail",
              "pflicht": true,
              "zweck": "passt",
              "wofuer": "Für dein Konto. Mit der E-Mail meldest du dich an.",
              "rueckmeldung": {
                "angegeben": "Pflicht heißt nur: Ohne E-Mail geht es nicht weiter. Hier passt sie auch zum Zweck. Mit der E-Mail meldest du dich in deinem Konto an.",
                "leer": "Pflicht heißt: Ohne E-Mail geht es nicht weiter. Die E-Mail passt hier zum Zweck. Willst du die App nutzen? Dann gib sie an. Sonst nutzt du die App nicht."
              }
            },
            {
              "name": "Gewicht",
              "pflicht": false,
              "zweck": "deine-wahl",
              "sensibel": true,
              "wofuer": "Mit dem Gewicht berechnen wir deine Kalorien.",
              "rueckmeldung": {
                "angegeben": "Das Feld ist freiwillig. Du willst deine Kalorien sehen. Dafür braucht die App dein Gewicht. Das passt zu deinem Ziel.",
                "leer": "Das Feld ist freiwillig. Du kannst Nein sagen. Dann bekommt die App dein Gewicht nicht. Deine Kalorien kann sie dann vielleicht nicht berechnen. Die Schritte zählt sie trotzdem. Du entscheidest."
              }
            },
            {
              "name": "Telefon-Nummer",
              "pflicht": false,
              "zweck": "passt-nicht",
              "wofuer": "Für Angebote per SMS.",
              "rueckmeldung": {
                "angegeben": "Das Feld ist freiwillig. Die Nummer ist nur für Werbung. Für Schritte und Kalorien braucht die App sie nicht.",
                "leer": "Das Feld ist freiwillig. Die Nummer ist nur für Werbung. Für dein Ziel braucht die App sie nicht."
              }
            },
            {
              "name": "Geburts-Datum",
              "pflicht": false,
              "zweck": "passt-nicht",
              "wofuer": "Wir gratulieren dir zum Geburtstag.",
              "rueckmeldung": {
                "angegeben": "Das Feld ist freiwillig. Der Gruß zum Geburtstag gehört nicht zu deinem Ziel. Für Schritte und Kalorien braucht die App das nicht.",
                "leer": "Das Feld ist freiwillig. Der Gruß zum Geburtstag gehört nicht zu deinem Ziel."
              }
            }
          ],
          "ausweg": {
            "nichtNutzen": "Ich lege kein Konto an."
          },
          "auswegRueckmeldung": {
            "nichtNutzen": "Das ist deine Entscheidung. Das ist in Ordnung. Dann nutzt du die App nicht."
          }
        }
      },
      {
        "title": "Wer sieht es?",
        "module": "Einfach",
        "pictogram": "pikto-person",
        "icon": "data",
        "ketteSchritt": 2,
        "text": [
          "Du teilst etwas. Zum Beispiel ein Foto. Oder dein Profil.",
          "Du prüfst: Wer kann das sehen? Alle? Oder nur deine Freunde?",
          "Das kannst du oft einstellen. Und später ändern.",
          "Ein Foto ist verschickt? Dann kannst du es oft nicht zurückholen. Darum prüfst du vorher.",
          "Andere Personen auf dem Foto? Dann fragst du sie vorher."
        ],
        "examples": [
          {
            "art": "C",
            "text": "Dein Wohnort im Profil: Sollen ihn alle sehen? Nur Freunde? Oder niemand? Das entscheidest du."
          }
        ],
        "remember": "Ich wähle aus: Wer sieht meine Daten?",
        "vorbildWer": "Tilda",
        "vorbild": [
          "Tilda stellt ein neues Foto in ihr Profil.",
          "Sie prüft: Wer kann das sehen?",
          "Alle im Internet. Das will Tilda nicht.",
          "Sie stellt ein: Nur Freunde."
        ],
        "practice": {
          "nachFehler": true,
          "art": "C",
          "pruefziel": "Ich entscheide – Daten anderer: Menschen auf dem Foto entscheiden mit",
          "question": "Du hast auf einer Feier ein Foto gemacht. Darauf sind 3 Freunde. Du willst es in deinen Status stellen. Was machst du?",
          "pictogram": "pikto-people",
          "hinweis": "Überlege: Wer ist noch auf dem Foto? Wer entscheidet mit?",
          "answers": [
            "Ich stelle es gleich rein. Ich habe das Foto ja gemacht.",
            "Ich stelle es nur für 24 Stunden rein. Dann ist es wieder weg.",
            "Ich frage die 3 vorher. Sagen alle Ja? Dann stelle ich es rein."
          ],
          "correctIndex": 2,
          "feedbackCorrect": "Auf dem Foto sind auch deine Freunde. Sie entscheiden mit. Sagt einer Nein? Dann stellst du es nicht rein.",
          "feedbackWrong": [
            "Das Foto zeigt auch deine Freunde. Sie entscheiden mit. Frag sie vorher.",
            "Auch in 24 Stunden kann jemand das Foto speichern. Dann ist es nicht weg. Frag deine Freunde vorher.",
            null
          ],
          "remember": "Fotos von anderen: erst fragen."
        }
      }
    ],
    "neueSituation": {
      "aufgaben": [
        {
          "typ": "felder",
          "nachFehler": true,
          "remember": "Ich gebe nur nötige Daten weiter.",
          "question": "Was gibst du für die Kunden-Karte an?",
          "art": "A+B+C",
          "pruefziel": "Anwenden: Karte (B), Pflicht-Angabe mit unklarem Zweck – erst prüfen oder nicht nutzen, nicht als unnötig bewerten (unklar), freiwillige Angabe ohne Zweck (A), Einkäufe merken nach eigenem Ziel (C)",
          "hinweis": "Überlege: Was willst du? Welche Angaben passen zur Karte und zu deinen Angeboten? Welche Felder sind freiwillig? Und weißt du bei jeder Angabe: wofür?",
          "situation": {
            "leicht": "Du kaufst oft im gleichen Supermarkt ein. Mit der Kunden-Karte wird manches billiger. Du willst die Karte haben. Und du willst gern Angebote für deinen Lieblings-Kaffee bekommen."
          },
          "formular": {
            "adresse": "kundenkarte.supermarkt-beispiel.xyz",
            "titel": "Deine Kunden-Karte"
          },
          "felder": [
            {
              "name": "Name",
              "pflicht": true,
              "zweck": "passt",
              "wofuer": "Er steht auf deiner Karte.",
              "rueckmeldung": {
                "angegeben": "Pflicht heißt nur: Ohne Namen geht es nicht weiter. Hier passt er auch zum Zweck. Der Name steht auf deiner Karte.",
                "leer": "Pflicht heißt: Ohne Namen geht es nicht weiter. Der Name passt hier zum Zweck. Willst du die Karte? Dann gib ihn an. Sonst nutzt du die Karte nicht."
              }
            },
            {
              "name": "E-Mail",
              "pflicht": true,
              "zweck": "passt",
              "wofuer": "Über die E-Mail bekommst du deine Karte.",
              "rueckmeldung": {
                "angegeben": "Pflicht heißt nur: Ohne E-Mail geht es nicht weiter. Hier passt sie auch zum Zweck. Über die E-Mail bekommst du deine Karte.",
                "leer": "Pflicht heißt: Ohne E-Mail geht es nicht weiter. Die E-Mail passt hier zum Zweck. Willst du die Karte? Dann gib sie an. Sonst nutzt du die Karte nicht."
              }
            },
            {
              "name": "Geburts-Datum",
              "pflicht": true,
              "zweck": "unklar",
              "wofuer": null,
              "rueckmeldung": {
                "angegeben": "Pflicht heißt nur: Ohne Geburts-Datum geht es nicht weiter. Es heißt nicht: Du kennst den Zweck. Die Seite sagt nicht: wofür? Vielleicht gibt es einen guten Grund. Aber der Zweck ist für dich nicht klar. Dann gib es noch nicht ein. Prüfe erst. Oder nutze die Karte nicht.",
                "leer": "Pflicht heißt nur: Ohne Geburts-Datum geht es nicht weiter. Es heißt nicht: Du kennst den Zweck. Die Seite sagt nicht: wofür? Vielleicht gibt es einen guten Grund. Aber der Zweck ist für dich nicht klar. Darum prüfst du erst. Oder du nutzt die Karte nicht."
              }
            },
            {
              "name": "Wie viele Kinder hast du?",
              "pflicht": false,
              "zweck": "passt-nicht",
              "wofuer": null,
              "rueckmeldung": {
                "angegeben": "Das Feld ist freiwillig. Die Karte bekommst du also auch ohne diese Angabe. Und die Seite sagt nicht: wofür? Für dein Ziel musst du das nicht angeben.",
                "leer": "Das Feld ist freiwillig. Die Karte bekommst du also auch ohne diese Angabe. Und die Seite sagt nicht: wofür? Für dein Ziel musst du das nicht angeben."
              }
            },
            {
              "name": "Einkäufe merken",
              "pflicht": false,
              "zweck": "deine-wahl",
              "wofuer": "Dürfen wir uns deine Einkäufe merken? Dann bekommst du passende Angebote.",
              "zustand": {
                "an": "Ja",
                "aus": "Nein"
              },
              "rueckmeldung": {
                "angegeben": "Das Feld ist freiwillig. Du willst Angebote für deinen Kaffee. Dafür passt das. Das kannst du später wieder ändern.",
                "leer": "Das Feld ist freiwillig. Du kannst Nein sagen. Dann merkt sich der Supermarkt deine Einkäufe nicht. Passende Angebote für deinen Kaffee bekommst du dann vielleicht nicht. Du entscheidest."
              }
            }
          ],
          "ausweg": {
            "nichtNutzen": "Ich bestelle die Karte nicht."
          },
          "auswegRueckmeldung": {
            "nichtNutzen": "Das ist deine Entscheidung. Das ist in Ordnung. Beim Geburts-Datum ist der Zweck nicht klar. Du gibst es nicht ein. Du kaufst dann ohne Karte ein.",
            "erstPruefen": "Das ist in Ordnung. Beim Geburts-Datum ist der Zweck nicht klar. Dann gibst du es noch nicht ein. Du prüfst erst. Zum Beispiel: Du fragst im Supermarkt nach. Oder du holst dir Unterstützung. Danach entscheidest du."
          }
        },
        {
          "typ": "felder",
          "nachFehler": true,
          "remember": "Ich gebe nur nötige Daten weiter.",
          "nurLang": true,
          "question": "Was gibst du für den Termin an?",
          "art": "A+B+C",
          "pruefziel": "Heikel, aber passend: Name und Geburts-Datum für den Termin (B); Gesundheits-Angabe freiwillig und knapp (C); Statistik nicht nötig (A)",
          "hinweis": "Überlege: Was braucht die Praxis für deinen Termin? Welche Angaben sind freiwillig? Welche sind sehr privat?",
          "situation": {
            "leicht": "Du hast Zahn-Schmerzen. Du willst schnell einen Termin bei deiner Zahn-Ärztin. Du kennst die Praxis. Auf deiner Termin-Karte steht die Adresse von der Termin-Seite. Du tippst sie selbst ein."
          },
          "formular": {
            "adresse": "zahnpraxis-berg-beispiel.xyz/termin",
            "titel": "Zahnarzt-Praxis Berg: Termin online"
          },
          "felder": [
            {
              "name": "Name",
              "pflicht": true,
              "zweck": "passt",
              "wofuer": "Wir wollen wissen: Wer kommt?",
              "rueckmeldung": {
                "angegeben": "Pflicht heißt nur: Ohne Namen geht es nicht weiter. Hier passt er auch zum Zweck. Die Praxis muss wissen: Wer kommt?",
                "leer": "Pflicht heißt: Ohne Namen geht es nicht weiter. Der Name passt hier zum Zweck. Du willst nicht online buchen? Dann ruf in der Praxis an."
              }
            },
            {
              "name": "Geburts-Datum",
              "pflicht": true,
              "zweck": "passt",
              "sensibel": true,
              "wofuer": "So finden wir deine Unterlagen. Manche Menschen haben den gleichen Namen.",
              "rueckmeldung": {
                "angegeben": "Pflicht heißt nur: Ohne Geburts-Datum geht es nicht weiter. Hier passt es auch zum Zweck. So findet die Praxis deine Unterlagen. Du kennst die Praxis. Du hast die Seite selbst geöffnet.",
                "leer": "Pflicht heißt: Ohne Geburts-Datum geht es nicht weiter. Es passt hier zum Zweck. Du willst das nicht online angeben? Dann ruf in der Praxis an."
              }
            },
            {
              "name": "Grund für den Termin",
              "pflicht": false,
              "zweck": "deine-wahl",
              "sensibel": true,
              "wofuer": "Dann planen wir genug Zeit ein.",
              "rueckmeldung": {
                "angegeben": "Das Feld ist freiwillig. Das ist eine Gesundheits-Angabe. Sie hilft der Praxis beim Planen. Schreib nur kurz: Zahn-Schmerzen. Mehr muss nicht sein.",
                "leer": "Das Feld ist freiwillig. Das ist eine Gesundheits-Angabe. Du kannst Nein sagen. Dann plant die Praxis vielleicht nicht genug Zeit ein. Du kannst den Grund auch in der Praxis sagen. Du entscheidest."
              }
            },
            {
              "name": "Wie hast du von uns erfahren?",
              "pflicht": false,
              "zweck": "passt-nicht",
              "wofuer": "Für unsere Statistik.",
              "rueckmeldung": {
                "angegeben": "Das Feld ist freiwillig. Die Statistik ist für die Praxis. Für deinen Termin braucht sie das nicht.",
                "leer": "Das Feld ist freiwillig. Für deinen Termin braucht die Praxis das nicht."
              }
            }
          ],
          "ausweg": {
            "nichtNutzen": "Ich buche nicht online. Ich rufe an."
          },
          "auswegRueckmeldung": {
            "nichtNutzen": "Das ist deine Entscheidung. Das ist in Ordnung. Am Telefon bekommst du auch einen Termin."
          }
        }
      ]
    }
  },
  {
    "id": "whatsapp",
    "title": "Nachrichten und Chats",
    "icon": "message",
    "desc": "Nachrichten, Links, Gruppen und Codes sicher nutzen",
    "transfer": "Schau heute in deine Chats. Kennst du alle Personen wirklich?",
    "selfAssessment": {
      "question": "Wie sicher fühlst du dich beim Schreiben im Chat?",
      "pictogram": "pikto-message",
      "options": [
        "Noch nicht so sicher",
        "Ein bisschen sicher",
        "Schon ziemlich sicher"
      ]
    },
    "learningGoals": [
      "Was du bei fremden Nummern tust",
      "Warum du keine Codes weitergibst",
      "Was du bei Geld-Bitten machst"
    ],
    "lessons": [
      {
        "title": "Start",
        "module": "Start",
        "icon": "message",
        "text": [
          {
            "text": "Stell dir vor: Eine fremde Nummer schreibt dir.",
            "pictogram": "pikto-screen"
          },
          {
            "text": "In der Nachricht ist ein Link."
          },
          {
            "text": "Was machst du? Das lernst du hier."
          }
        ],
        "pictogram": "pikto-message"
      },
      {
        "title": "Im Chat schreiben",
        "module": "Grundwissen",
        "icon": "message",
        "text": [
          {
            "text": "In einem Chat kannst du Nachrichten schreiben.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Du kannst Bilder und Sprach-Nachrichten senden.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Du kannst in Gruppen schreiben.",
            "pictogram": "pikto-message"
          }
        ],
        "remember": "Ich entscheide, wem ich antworte.",
        "pictogram": "pikto-data"
      },
      {
        "title": "Fremde Nummer",
        "module": "Nachrichten",
        "icon": "warning",
        "text": [
          {
            "text": "Eine fremde Nummer schreibt dir.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Du weißt nicht, wer das ist.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Du antwortest nicht sofort.",
            "pictogram": "pikto-location"
          }
        ],
        "examples": [
          "Hallo, ich habe eine neue Nummer.",
          "Schick mir bitte Geld."
        ],
        "practice": {
          "question": "Eine fremde Nummer schreibt dir: Du hast 500 Euro gewonnen. Schick uns deinen Namen und deine Adresse. Was machst du?",
          "schluessel": "Eine fremde Nummer schreibt dir. Was ist besser?",
          "pictogram": "pikto-stranger",
          "answers": [
            "Ich schicke meinen Namen und meine Adresse. Ich will den Gewinn.",
            "Ich melde die Nachricht in der App. Dann blockiere ich die Nummer.",
            "Ich antworte nicht."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            "Dann hat eine fremde Person deinen Namen und deine Adresse. So ein Gewinn ist fast immer ein Trick.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            "Beim Melden kann der Dienst die Nachricht prüfen. Beim Blockieren kommen keine direkten Nachrichten von der Nummer mehr an.",
            null
          ],
          "feedbackCorrect": "Du kennst die Nummer nicht. Sie will deine privaten Daten. Darum antwortest du nicht.",
          "remember": "Ich antworte fremden Nummern nicht sofort."
        },
        "pictogram": "pikto-message"
      },
      {
        "title": "Geld und Betrug",
        "warning": "Fremde fragen manchmal nach Geld. Schick kein Geld an fremde Nummern. Ruf die Person an. Nutze die bekannte Telefon-Nummer.",
        "module": "Nachrichten",
        "icon": "warning",
        "text": [
          {
            "text": "Manche Nachrichten fragen nach Geld.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Manche Fremde lügen. Sie tun so wie Freunde oder Familie.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Ein bekannter Trick ist: Hallo Mama, ich habe eine neue Nummer. Ich brauche Geld.",
            "pictogram": "pikto-fraud"
          },
          {
            "text": "Fremde können eine Stimme mit dem Computer fälschen.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Du schickst kein Geld an fremde Nummern.",
            "pictogram": "pikto-message"
          }
        ],
        "examples": [
          "Hallo Papa, mein Handy ist kaputt. Das ist meine neue Nummer. Kannst du mir Geld überweisen?",
          "Eine Sprach-Nachricht klingt wie deine Schwester. Sie will Geld. Die Stimme kann gefälscht sein."
        ],
        "practice": {
          "question": "Eine fremde Nummer schreibt dir: Hallo, hier ist deine Schwester. Mein Handy ist kaputt. Schick mir bitte schnell 300 Euro. Was machst du?",
          "schluessel": "Eine fremde Nummer bittet um Geld. Was ist besser?",
          "pictogram": "pikto-money",
          "answers": [
            "Ich schicke das Geld. Meine Schwester braucht Hilfe.",
            "Ich schicke kein Geld. Ich rufe ihre alte Nummer an.",
            "Ich schicke kein Geld. Ich frage erst jemanden aus meiner Familie."
          ],
          "correctIndex": 1,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            "Du willst helfen. Das nutzen Betrüger aus. Die Nummer ist fremd. Dann ist dein Geld weg.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Das Geld bleibt bei dir. Zusammen merkt ihr schnell: Stimmt die Geschichte?"
          ],
          "feedbackCorrect": "An der alten Nummer erreichst du deine echte Schwester. So merkst du: Stimmt die Nachricht?",
          "remember": "Ich schicke kein Geld an fremde Nummern."
        },
        "pictogram": "pikto-message"
      },
      {
        "title": "Links in Nachrichten",
        "module": "Links",
        "icon": "link",
        "text": [
          {
            "text": "Ein Link führt zu einer Internet-Seite.",
            "pictogram": "pikto-link"
          },
          {
            "text": "Manche Links sind gefährlich.",
            "pictogram": "pikto-link"
          },
          {
            "text": "Du tippst nicht sofort auf unbekannte Links.",
            "pictogram": "pikto-location"
          }
        ],
        "practice": {
          "question": "Eine fremde Nummer schreibt dir: Dein Paket kommt nicht an. Tippe hier. Du wartest gerade auf ein Paket. Was machst du?",
          "schluessel": "Ein unbekannter Link kommt an. Was ist besser?",
          "pictogram": "pikto-stranger",
          "answers": [
            "Ich tippe auf den Link. Ich warte ja auf mein Paket.",
            "Ich tippe nicht. Ich schaue selbst beim Paket-Dienst nach.",
            "Ich tippe auf den Link. Aber ich gebe keine Daten ein."
          ],
          "correctIndex": 1,
          "feedbackWrong": [
            "Viele Menschen warten auf ein Paket. Das wissen Betrüger. Der Link kann auf eine falsche Seite führen. Dort will jemand deine Daten.",
            null,
            "Besser gar nicht tippen. Die falsche Seite sieht oft echt aus. Schon angetippt? Dann gib keine Daten ein."
          ],
          "feedbackCorrect": "Beim Paket-Dienst siehst du selbst: Wo ist mein Paket? Der Link bleibt zu.",
          "remember": "Ich öffne fremde Links nicht. Ich prüfe die Nachricht ohne den Link."
        },
        "pictogram": "pikto-link"
      },
      {
        "title": "Code zum Anmelden",
        "warning": "Der Code aus der SMS ist geheim. Gib den Code niemandem. Auch nicht Freunden.",
        "module": "Code",
        "icon": "lock",
        "text": [
          {
            "text": "Du bekommst manchmal einen Code per SMS.",
            "pictogram": "pikto-lock"
          },
          {
            "text": "Du brauchst den Code zum Anmelden in der Chat-App.",
            "pictogram": "pikto-screen"
          },
          {
            "text": "Du gibst den Code nicht weiter.",
            "pictogram": "pikto-no"
          }
        ],
        "practice": {
          "id": "whatsapp/lang/WhatsApp-Code",
          "question": "Eine Nachricht kommt: Hier ist der Hilfe-Dienst für deine Chat-App. Wir sperren dein Konto. Schick uns den Code aus der SMS. Was machst du?",
          "schluessel": "Jemand fragt nach deinem WhatsApp-Code. Was ist besser?",
          "pictogram": "pikto-code",
          "answers": [
            "Ich schicke den Code. Ich will mein Konto behalten.",
            "Ich frage zurück: Bist du wirklich vom Hilfe-Dienst?",
            "Ich schicke den Code nicht."
          ],
          "correctIndex": 2,
          "feedbackWrong": [
            "Die Nachricht macht Angst. Das ist Absicht. Mit dem Code kann jemand dein Chat-Konto übernehmen.",
            "Betrüger sagen einfach: Ja. Die Frage schützt dich nicht. Der Code bleibt bei dir.",
            null
          ],
          "feedbackCorrect": "Der Code ist nur für dich. Jemand fragt nach dem Code? Dann will die Person dein Konto.",
          "remember": "Mein Anmelde-Code bleibt geheim."
        },
        "pictogram": "pikto-lock"
      },
      {
        "title": "Gruppen",
        "module": "Gruppen",
        "icon": "message",
        "text": [
          {
            "text": "In Gruppen lesen viele Menschen mit.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Nicht alles gehört in eine Gruppe.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Private Dinge schreibst du nicht in eine Gruppe.",
            "pictogram": "pikto-message"
          }
        ],
        "practice": {
          "question": "Du ziehst um. Du willst deine neue Adresse in die Gruppe von deiner Arbeit schreiben. In der Gruppe sind 30 Menschen. Was machst du?",
          "schluessel": "Was ist bei Gruppen wichtig?",
          "pictogram": "pikto-message",
          "answers": [
            "Ich schreibe die Adresse in die Gruppe. Dann wissen es alle.",
            "Ich schicke die Adresse einzeln an meine Freunde.",
            "Ich schreibe die Adresse nicht in die Gruppe."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            "Dann haben 30 Menschen deine Adresse. Nicht alle kennst du gut. Jeder kann die Adresse weiter-geben.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            "So bekommen nur deine Freunde die Adresse.",
            null
          ],
          "feedbackCorrect": "In der Gruppe lesen 30 Menschen mit. Deine Adresse ist privat. Sie gehört nicht in die Gruppe.",
          "remember": "Was dürfen alle in der Gruppe sehen? Ich schreibe nur das."
        },
        "pictogram": "pikto-message"
      },
      {
        "title": "Fotos senden",
        "module": "Fotos",
        "icon": "photo",
        "text": [
          {
            "text": "Andere können dein Foto weiter-schicken.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Ein Foto kann privat sein.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Frag erst um Erlaubnis. Sende das Foto erst danach.",
            "pictogram": "pikto-photo"
          }
        ],
        "practice": {
          "question": "Du hast ein lustiges Foto von deiner Kollegin. Sie hat Sahne im Gesicht. Du willst das Foto in eine Gruppe schicken. Was machst du?",
          "schluessel": "Du willst ein Foto von einer Person senden. Was ist besser?",
          "pictogram": "pikto-photo",
          "answers": [
            "Ich frage meine Kollegin: Darf ich das Foto schicken?",
            "Ich schicke das Foto. Es ist doch nur Spaß.",
            "Ich schicke das Foto nur an meine beste Freundin."
          ],
          "correctIndex": 0,
          "feedbackWrong": [
            null,
            "Für dich ist es Spaß. Für deine Kollegin ist es vielleicht peinlich. Es ist ihr Bild. Sie darf mitbestimmen.",
            "Auch eine Freundin kann das Foto weiter-schicken. Frag erst deine Kollegin."
          ],
          "feedbackCorrect": "Es ist ihr Bild. Sie darf mitbestimmen: Wer sieht das Foto?",
          "remember": "Ich prüfe Fotos vor dem Senden."
        },
        "pictogram": "pikto-photo"
      },
      {
        "title": "Stress und Eile",
        "module": "Stress",
        "icon": "stop",
        "text": [
          {
            "text": "Eine Nachricht macht dir Stress oder Angst.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Du musst nicht sofort antworten.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Du darfst eine Pause machen.",
            "pictogram": "pikto-pause"
          }
        ],
        "practice": {
          "question": "Eine Nachricht kommt: Letzte Warnung! Tippe heute auf den Link. Sonst löschen wir dein Konto. Du bekommst Angst. Was machst du?",
          "schluessel": "Eine Nachricht macht dir Stress. Was ist besser?",
          "pictogram": "pikto-message",
          "answers": [
            "Ich lege das Handy weg. Ich mache eine Pause.",
            "Ich tippe schnell auf den Link. Dann ist die Angst weg.",
            "Ich mache eine Pause. Dann spreche ich mit jemandem darüber."
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            null,
            "Die Angst ist Absicht. Du sollst schnell tippen. Unter Stress machst du leichter Fehler.",
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Zu zweit seht ihr oft schneller: Ist das ein Trick?"
          ],
          "feedbackCorrect": "Die Nachricht macht Druck. In der Pause wirst du ruhig. Dann entscheidest du in Ruhe.",
          "remember": "Etwas stresst mich? Dann mache ich Pause."
        },
        "pictogram": "pikto-feel"
      },
      {
        "title": "KI im Chat",
        "module": "KI",
        "icon": "understand",
        "text": [
          {
            "text": "In manchen Chat-Apps gibt es einen Chat mit KI.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Am Namen erkennst du den KI-Chat. Da steht zum Beispiel: KI-Assistent.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Die KI ist kein Mensch. Sie ist ein Programm.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "KI heißt: Künstliche Intelligenz.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Du musst die KI nicht benutzen.",
            "pictogram": "pikto-ki"
          }
        ],
        "bullets": [
          {
            "text": "Die KI kann Fragen beantworten.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Die KI kann Fehler machen.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Schreibe der KI keine privaten Dinge.",
            "pictogram": "pikto-message"
          }
        ],
        "remember": "Hinter dem KI-Chat steckt ein Programm.",
        "pictogram": "pikto-ki"
      },
      {
        "title": "Was kann ich tun?",
        "module": "Handlungsplan",
        "icon": "help",
        "text": [
          {
            "text": "Etwas ist komisch oder macht dir Stress.",
            "pictogram": "pikto-feel"
          },
          {
            "text": "Du reagierst nicht sofort.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Du prüfst in Ruhe: Was will die Nachricht von mir?",
            "pictogram": "pikto-search"
          }
        ],
        "bullets": [
          {
            "text": "Stopp machen.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Nicht sofort antworten.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Link nicht öffnen.",
            "pictogram": "pikto-link"
          },
          {
            "text": "Hilfe holen.",
            "pictogram": "pikto-help"
          }
        ],
        "warning": "Auch ein bekannter Name kann falsch sein. Erst selbst anrufen, dann reagieren.",
        "success": "Mit deinem Plan lässt du dich nicht überrumpeln.",
        "practice": {
          "question": "Dein Freund Tom schreibt dir: Ich bin im Urlaub. Mein Geld ist weg. Schick mir bitte schnell 200 Euro. Was machst du zuerst?",
          "schluessel": "Eine Nachricht von einem bekannten Namen bittet dich plötzlich um Geld. Was machst du zuerst?",
          "pictogram": "pikto-phone",
          "answers": [
            "Ich rufe Tom selbst an.",
            "Ich überweise das Geld schnell. Tom ist mein Freund.",
            "Ich schicke erst nur 50 Euro."
          ],
          "correctIndex": 0,
          "feedbackWrong": [
            null,
            "Das ist zu schnell. Vielleicht schreibt gar nicht Tom. Betrüger nutzen manchmal fremde Konten. Ruf Tom zuerst selbst an.",
            "Auch 50 Euro sind dann weg. Ruf Tom zuerst selbst an."
          ],
          "feedbackCorrect": "Am Telefon merkst du: Hat wirklich Tom geschrieben?",
          "remember": "Bei Geld-Bitten rufe ich selbst an."
        },
        "remember": "Ich mache Stopp. Dann prüfe ich.",
        "pictogram": "pikto-help"
      },
      {
        "title": "Das merke ich mir",
        "module": "Zusammenfassung",
        "icon": "remember",
        "text": [
          {
            "text": "Das sind die wichtigsten Regeln aus diesem Thema.",
            "pictogram": "pikto-done"
          }
        ],
        "bullets": [
          {
            "text": "Fremde Nummern prüfen.",
            "pictogram": "pikto-done"
          },
          {
            "text": "Kein Geld an fremde Nummern schicken.",
            "pictogram": "pikto-done"
          },
          {
            "text": "Unbekannte Links nicht öffnen.",
            "pictogram": "pikto-link"
          },
          {
            "text": "Codes nicht weitergeben.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Fotos prüfen.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Bei Stress Pause machen.",
            "pictogram": "pikto-feel"
          }
        ],
        "pictogram": "pikto-done"
      }
    ],
    "quizQuestions": [
      {
        "nachFehler": true,
        "hinweis": "Du weißt nicht, wer die Nummer hat. Was heißt das für deine Antwort?",
        "question": "Eine unbekannte Nummer schickt dir ein Foto. Was machst du?",
        "pictogram": "pikto-stranger",
        "answers": [
          "Ich antworte sofort. Ich will höflich sein.",
          "Ich antworte nicht. Ich blockiere die Nummer.",
          "Ich schicke ein Foto zurück."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Du weißt nicht, wer dahinter steckt. Antworte lieber nicht.",
          null,
          "Dann hat eine fremde Nummer ein Bild von dir."
        ],
        "feedbackCorrect": "Du kennst die Nummer nicht. Du musst nicht antworten. Nach dem Blockieren kommt von der Nummer nichts mehr."
      },
      {
        "nachFehler": true,
        "hinweis": "Wofür ist der Code? Wer darf ihn kennen?",
        "question": "Ein Anruf: Hier ist der Handy-Laden. Wir haben dir eine SMS mit einem Code geschickt. Sag uns bitte den Code. Was machst du?",
        "pictogram": "pikto-code",
        "answers": [
          "Ich sage den Code. Der Laden will mir helfen.",
          "Ich sage den Code nicht. Ich lege auf.",
          "Ich sage nur die ersten Zahlen."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Mit dem Code kann der Anrufer dein Chat-Konto übernehmen. Der Code ist nur für dich. Sag ihn niemandem.",
          null,
          "Der ganze Code ist geheim. Auch ein Teil davon. Wer danach fragt, will dein Chat-Konto. Du kannst einfach auflegen."
        ],
        "feedbackCorrect": "Der Code ist nur für dich. Wer am Telefon nach dem Code fragt, will dein Chat-Konto übernehmen. Darum legst du auf.",
        "schluessel": "Eine Freundin schreibt: Ich habe dir aus Versehen einen Code geschickt. Schick ihn zurück. Was machst du?",
        "id": "whatsapp/quiz/code-anruf"
      },
      {
        "nachFehler": true,
        "hinweis": "Warum bekommt eine ganze Gruppe einen Gutschein? Überlege das.",
        "question": "Eine Nachricht in deiner Sport-Gruppe: 50 Euro Gutschein für alle! Hier tippen. Was machst du?",
        "pictogram": "pikto-stranger",
        "answers": [
          "Ich tippe auf den Link. 50 Euro sind viel Geld.",
          "Ich schicke den Link an meine Familie.",
          "Ich tippe nicht auf den Link."
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "So ein Gutschein ist oft ein Trick. Die Seite will deine Daten. Oder sie will dein Geld.",
          "Dann bekommt auch deine Familie den Trick. Schick so einen Link nicht weiter.",
          null
        ],
        "feedbackCorrect": "Gutscheine für alle sind oft ein Trick. Der Link kann auf eine falsche Seite führen. Dort will jemand deine Daten.",
        "schluessel": "In einer Gruppe steht ein Link. Es soll einen Gutschein geben. Was machst du?",
        "id": "whatsapp/quiz/gutschein-gruppe"
      },
      {
        "nachFehler": true,
        "hinweis": "Auf dem Foto sind andere Menschen. Wer darf mitbestimmen?",
        "question": "Du hast ein Foto von einer Geburtstags-Feier. Darauf sind 5 Freunde. Du willst es in eine große Gruppe schicken. Was machst du?",
        "pictogram": "pikto-photo",
        "answers": [
          "Ich schicke es. Alle sehen gut aus.",
          "Ich frage die Freunde vorher.",
          "Ich schicke es ohne Namen."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Vielleicht will jemand nicht in die große Gruppe. Es ist auch sein Bild. Frag deine Freunde vorher.",
          null,
          "Auch ohne Namen sieht man die Gesichter. Die Freunde dürfen mitbestimmen. Frag sie vorher."
        ],
        "feedbackCorrect": "Auf dem Foto sind deine Freunde. Es ist auch ihr Bild. Darum dürfen sie mitbestimmen: Wer sieht das Foto?",
        "schluessel": "Auf einem Foto von einer Feier sind mehrere Personen. Du willst es senden. Was machst du?",
        "id": "whatsapp/quiz/feier-foto"
      },
      {
        "nachFehler": true,
        "hinweis": "Wer bestimmt, wann du antwortest?",
        "question": "Ein Bekannter schreibt dir 10 Nachrichten hintereinander: Antworte endlich! Warum antwortest du nicht? Du bist gerade beim Essen. Was machst du?",
        "pictogram": "pikto-message",
        "answers": [
          "Ich antworte nach dem Essen.",
          "Ich höre sofort auf zu essen. Ich antworte.",
          "Ich schreibe: Entschuldigung, ich war zu langsam."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "Die vielen Nachrichten machen Druck. Du musst nicht sofort antworten. Du bestimmst, wann du schreibst.",
          "Du hast nichts falsch gemacht. Du musst dich nicht entschuldigen. Du bestimmst, wann du antwortest."
        ],
        "feedbackCorrect": "Du bestimmst, wann du antwortest. Niemand darf dich drängen. Nach dem Essen hast du Zeit und Ruhe.",
        "schluessel": "Jemand schreibt dir 10 Nachrichten hintereinander. Du sollst sofort antworten. Was machst du?",
        "id": "whatsapp/quiz/zehn-nachrichten"
      },
      {
        "nachFehler": true,
        "hinweis": "Du kannst in der Gruppe bleiben. Und trotzdem hast du Ruhe. Wie geht das?",
        "question": "In der Gruppe von deiner Arbeit schreiben alle jeden Abend sehr viel. Dein Handy piept ständig. Das stört dich. Was machst du?",
        "pictogram": "pikto-message",
        "answers": [
          "Ich schalte die Gruppe stumm.",
          "Ich lösche jeden Abend alle Nachrichten.",
          "Ich lese jede Nachricht sofort. Sonst verpasse ich etwas."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "Die Nachrichten kommen trotzdem. Dein Handy piept weiter. Schalte die Gruppe lieber stumm.",
          "Du musst nicht jede Nachricht sofort lesen. Das macht Stress. Du darfst die Gruppe stumm schalten."
        ],
        "feedbackCorrect": "Dann piept dein Handy nicht mehr. Du bleibst in der Gruppe. Du liest die Nachrichten, wann du willst.",
        "schluessel": "Was kannst du mit einer stressigen Gruppe machen?",
        "id": "whatsapp/quiz/gruppe-stumm"
      },
      {
        "nachFehler": true,
        "hinweis": "Eine Sprach-Nachricht kann man weiter-schicken. Was heißt das für dich?",
        "question": "Du sprichst eine Sprach-Nachricht für deine Kollegin. Es geht um die Arbeit. Du willst auch von deiner Krankheit erzählen. Was machst du?",
        "pictogram": "pikto-message",
        "answers": [
          "Ich erzähle alles. Sie ist ja meine Kollegin.",
          "Ich schicke die Nachricht an die ganze Arbeits-Gruppe.",
          "Ich überlege vorher: Was will ich wirklich sagen?"
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Deine Kollegin kann die Nachricht weiter-schicken. Dann hören andere von deiner Krankheit. Überlege vorher, was du sagst.",
          "Dann hören alle in der Gruppe von deiner Krankheit. Das ist privat. Überlege vorher, wem du was sagst.",
          null
        ],
        "feedbackCorrect": "Eine Sprach-Nachricht kann man weiter-schicken. Dann hören andere Menschen deine Stimme. Darum überlegst du vorher: Was ist privat?",
        "schluessel": "Was ist bei Sprach-Nachrichten wichtig?",
        "id": "whatsapp/quiz/sprachnachricht-privat"
      },
      {
        "nachFehler": true,
        "hinweis": "Die Nachricht macht Druck. Kennst du die Firma? Überlege das.",
        "question": "Eine Nachricht kommt: Ihre Rechnung ist nicht bezahlt. Zahlen Sie heute 49 Euro. Sonst kommt ein Anwalt. Du kennst die Firma nicht. Was machst du?",
        "pictogram": "pikto-money",
        "answers": [
          "Ich zahle die 49 Euro. Dann habe ich Ruhe.",
          "Ich zahle nicht. Ich prüfe meine Rechnungen.",
          "Ich zahle erst nur 10 Euro."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Die Drohung macht Angst. Das ist Absicht. Du kennst die Firma nicht. Dann ist dein Geld vielleicht weg.",
          null,
          "Auch 10 Euro sind dann weg. Und Betrüger wollen danach oft mehr. Prüfe zuerst deine Rechnungen."
        ],
        "feedbackCorrect": "Du kennst die Firma nicht. Und die Nachricht macht Druck. So arbeiten Betrüger. In deinen Rechnungen siehst du selbst: Gibt es diese Rechnung?",
        "schluessel": "Eine Nachricht sagt: sofort bezahlen. Was ist besser?",
        "id": "whatsapp/quiz/rechnung-druck"
      },
      {
        "nachFehler": true,
        "hinweis": "Wie viele Menschen lesen in der Gruppe mit? Überlege das.",
        "question": "Du bist krank. Du willst es deiner Chefin sagen. Die Chefin ist in der Gruppe von der Arbeit. In der Gruppe sind 25 Menschen. Was machst du?",
        "pictogram": "pikto-message",
        "answers": [
          "Ich schreibe es nur meiner Chefin.",
          "Ich schreibe in die Gruppe: Ich bin krank. Ich habe Magen-Darm.",
          "Ich schreibe ohne private Angaben in die Gruppe: Ich fehle heute."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "Dann wissen 25 Menschen von deiner Krankheit. Das ist privat. Schreib es lieber nur deiner Chefin.",
          null
        ],
        "feedbackCorrect": "In der Gruppe lesen 25 Menschen mit. Deine Krankheit ist privat. Du schreibst nur deiner Chefin. Dann weiß sie es auch.",
        "schluessel": "Was gehört nicht in eine Gruppe?",
        "id": "whatsapp/quiz/krank-gruppe",
        "feedbackAuch": [
          null,
          null,
          "Du schreibst nichts Privates. Die Gruppe weiß nur: Du fehlst heute. Deine Chefin liest es auch."
        ],
        "auchMoeglich": [
          2
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Du kennst die Nummer. Will die Nachricht Geld, Daten oder einen Code?",
        "question": "Deine Nachbarin Frau Yilmaz schreibt dir. Ihre Nummer hast du gespeichert. Sie fragt: Kannst du morgen mein Paket annehmen? Was machst du?",
        "pictogram": "pikto-message",
        "answers": [
          "Ich blockiere die Nummer. Das ist bestimmt ein Trick.",
          "Ich lösche die Nachricht sofort.",
          "Ich antworte ihr: Ja, das mache ich."
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Nicht jede Nachricht ist ein Trick. Du kennst die Nummer. Sie will kein Geld und keine Daten.",
          "Die Nachricht ist von deiner Nachbarin. Sie will nichts Gefährliches. Du kannst ihr ganz normal antworten.",
          null
        ],
        "feedbackCorrect": "Du kennst die Nummer. Die Nachricht will kein Geld, keine Daten und keinen Code. Darum kannst du ganz normal antworten.",
        "schluessel": "Was ist eine gute WhatsApp-Regel?",
        "id": "whatsapp/quiz/nachbarin-paket"
      }
    ],
    "helpQuestions": [
      "Kenne ich diese Nummer?",
      "Macht die Nachricht Stress?",
      "Wie prüfe ich die Nachricht ohne den Link?",
      "Fragt jemand nach Geld oder Code?"
    ],
    "memoryRules": [
      "Ich öffne fremde Links nicht. Ich prüfe die Nachricht ohne den Link. Bei einer Paket-Nachricht öffne ich die Paket-App selbst.",
      "Ich gebe keinen Anmelde-Code weiter.",
      "Ich prüfe fremde Nummern.",
      "Ich schicke kein Geld an fremde Nummern.",
      "Ich prüfe Fotos vor dem Senden.",
      "Ich mache Pause bei Stress."
    ],
    "qrLink": "index.html#thema-whatsapp",
    "qrShortLink": "index.html#thema-whatsapp:kurz",
    "qrQuizLink": "index.html#thema-whatsapp:quiz",
    "qrMemoryLink": "index.html#thema-whatsapp:merk",
    "einfachLessons": [
      {
        "title": "Unbekannte Nachrichten",
        "module": "Einfach",
        "pictogram": "pikto-message",
        "icon": "message",
        "text": [
          "Eine fremde Nummer schreibt dir.",
          "Du musst nicht antworten.",
          "Du prüfst erst: Wer schreibt? Was will die Person?",
          "Dann entscheidest du selbst.",
          "Du kannst die Nummer blockieren.",
          "Du willst erst mit jemandem darüber sprechen? Das geht auch."
        ],
        "remember": "Fremde Nummer? Ich prüfe erst. Dann entscheide ich.",
        "vorbildWer": "Tilda",
        "vorbild": [
          "Eine fremde Nummer schreibt Tilda.",
          "Hallo, wie geht es dir?",
          "Tilda kennt die Nummer nicht.",
          "Sie antwortet nicht.",
          "Sie blockiert die Nummer."
        ]
      },
      {
        "title": "Links in Nachrichten",
        "module": "Einfach",
        "pictogram": "pikto-link",
        "icon": "link",
        "text": [
          "Du bekommst einen Link.",
          "Ein Link ist eine blaue Adresse.",
          "Du tippst nicht drauf.",
          "Fremde Links können gefährlich sein.",
          "Du willst wissen: Stimmt die Nachricht? Dann öffnest du die App selbst.",
          "Oder du rufst eine bekannte Nummer an."
        ],
        "remember": "Fremde Links nicht antippen.",
        "vorbildWer": "Alex",
        "vorbild": [
          "Alex bekommt eine Nachricht mit einem Link.",
          "Die Nummer kennt er nicht.",
          "Alex tippt nicht auf den Link.",
          "Er löscht die Nachricht."
        ]
      },
      {
        "title": "Dein Anmelde-Code",
        "module": "Einfach",
        "pictogram": "pikto-lock",
        "icon": "warning",
        "text": [
          "Zum Anmelden in der Chat-App brauchst du manchmal einen Code.",
          "Der Code kann als SMS kommen.",
          "Den Code gibst du niemandem.",
          "Auch nicht an Freunde.",
          "Mit dem Code kann jemand dein Konto stehlen."
        ],
        "remember": "Deinen Anmelde-Code niemals weitergeben.",
        "vorbildWer": "Tilda",
        "vorbild": [
          "Tilda bekommt eine SMS mit einem Code.",
          "Kurz danach schreibt jemand:",
          "Schick mir bitte den Code.",
          "Tilda schickt den Code nicht."
        ]
      }
    ],
    "miniQuestion": {
      "question": "Du bekommst einen komischen Link. Was machst du?",
      "answers": [
        "Ich tippe nicht drauf.",
        "Ich tippe sofort drauf.",
        "Ich leite ihn an alle weiter."
      ],
      "correct": 0,
      "explanation": "Komische Links können Betrug sein. Tippe nicht drauf. Frag lieber nach."
    },
    "einfachQuiz": [
      0,
      2,
      1
    ]
  },
  {
    "id": "facebook",
    "title": "Soziale Netzwerke",
    "icon": "people",
    "desc": "Beiträge, Profile und Kontakte prüfen",
    "transfer": "Prüfe heute bei einem Beitrag: Wer kann ihn sehen?",
    "selfAssessment": {
      "schluessel": "Wie sicher fühlst du dich auf Facebook?",
      "question": "Wie sicher fühlst du dich im sozialen Netzwerk?",
      "pictogram": "pikto-people",
      "options": [
        "Noch nicht so sicher",
        "Ein bisschen sicher",
        "Schon ziemlich sicher"
      ]
    },
    "learningGoals": [
      "Wie du dein Profil sicher einstellst",
      "Was du bei unbekannten Kontakten tust",
      "Welche Daten du nicht teilst"
    ],
    "lessons": [
      {
        "title": "Start",
        "module": "Start",
        "icon": "message",
        "text": [
          {
            "text": "Stell dir vor: Eine fremde Person will im sozialen Netzwerk dein Freund sein.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Was machst du? Das lernst du hier."
          }
        ],
        "pictogram": "pikto-message"
      },
      {
        "title": "Profil",
        "module": "Profil",
        "icon": "data",
        "text": [
          {
            "text": "Im Profil stehen Informationen über dich.",
            "pictogram": "pikto-data"
          },
          {
            "text": "Nicht alles muss dort stehen.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Private Informationen sollen nicht öffentlich sein.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Öffentlich heißt: Alle können es sehen.",
            "pictogram": "pikto-screen"
          }
        ],
        "examples": [
          "Adresse",
          "Telefon-Nummer",
          "Geburtstag",
          "private Fotos"
        ],
        "remember": "Ich zeige nicht alles in meinem Profil.",
        "pictogram": "pikto-screen"
      },
      {
        "title": "Beitrag schreiben",
        "module": "Beiträge",
        "icon": "message",
        "text": [
          {
            "text": "Du willst etwas schreiben.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Viele Menschen können den Beitrag sehen.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Darum prüfst du vorher, was du schreibst.",
            "pictogram": "pikto-message"
          }
        ],
        "practice": {
          "question": "Du willst posten: Ab morgen bin ich 2 Wochen im Urlaub. Was machst du vorher?",
          "schluessel": "Was prüfst du vor einem Beitrag?",
          "pictogram": "pikto-search",
          "answers": [
            "Ich schaue nach: Wer kann den Beitrag sehen?",
            "Nichts. Ich poste gleich. Alle sollen sich mit mir freuen.",
            "Ich poste erst nach dem Urlaub. Mit Fotos."
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            null,
            "Bei Öffentlich können auch fremde Menschen den Beitrag lesen. Dann wissen sie: Deine Wohnung ist 2 Wochen leer.",
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Dann weiß vorher niemand: Deine Wohnung ist leer. Und du hast schöne Fotos."
          ],
          "feedbackCorrect": "Bei Öffentlich können auch fremde Menschen lesen: Deine Wohnung ist leer. Darum wählst du: Freunde.",
          "remember": "Ich prüfe, wer meinen Beitrag sehen kann."
        },
        "pictogram": "pikto-message"
      },
      {
        "title": "Wer darf etwas sehen?",
        "module": "Einstellungen",
        "icon": "lock",
        "text": [
          {
            "text": "Du kannst einstellen, wer einen Beitrag sehen darf.",
            "pictogram": "pikto-lock"
          },
          {
            "text": "Das nennt man private Einstellungen.",
            "pictogram": "pikto-data"
          },
          {
            "text": "Du kannst dir bei den Einstellungen helfen lassen.",
            "pictogram": "pikto-lock"
          }
        ],
        "practice": {
          "question": "Bei einem alten Beitrag von dir steht: Öffentlich. Du willst das nicht mehr. Was machst du?",
          "schluessel": "Was bedeutet: Wer darf etwas sehen?",
          "pictogram": "pikto-people",
          "answers": [
            "Nichts. Bei alten Beiträgen kann ich nichts ändern.",
            "Ich ändere die Einstellung beim Beitrag auf Freunde.",
            "Ich lösche den Beitrag."
          ],
          "correctIndex": 1,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            "Das geht doch. Du kannst auch alte Beiträge ändern. Stell beim Beitrag ein: Freunde. Oder lösch den Beitrag.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Dann sieht den Beitrag niemand mehr."
          ],
          "feedbackCorrect": "Du kannst die Einstellung auch später ändern. Jetzt sehen nur deine Freunde den Beitrag.",
          "remember": "Ich prüfe meine Einstellungen."
        },
        "pictogram": "pikto-lock"
      },
      {
        "title": "Freundschafts-Anfragen",
        "warning": "Nimm nur Anfragen von bekannten Menschen an. Fremde Profile können falsch sein. Im Zweifel sagst du Nein.",
        "module": "Kontakte",
        "icon": "help",
        "text": [
          {
            "text": "Eine unbekannte Person sendet eine Anfrage.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Du weißt nicht, wer das ist.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Du musst die Anfrage nicht annehmen.",
            "pictogram": "pikto-no"
          }
        ],
        "practice": {
          "question": "Eine Anfrage kommt von deinem Kollegen Tom. Aber ihr seid schon lange Freunde im sozialen Netzwerk. Was machst du?",
          "schluessel": "Eine unbekannte Person sendet eine Anfrage. Was ist besser?",
          "pictogram": "pikto-stranger",
          "answers": [
            "Ich nehme die Anfrage erst mal nicht an.",
            "Ich nehme an. Vielleicht hat Tom ein neues Profil.",
            "Ich frage Tom selbst: Ist das dein Profil?"
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            null,
            "Vielleicht stimmt das. Aber manche Betrüger bauen ein Profil nach. Mit dem Namen und dem Foto von Tom. Dann fragen sie seine Freunde nach Geld.",
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Dann weißt du es sicher. Am besten fragst du Tom bei der Arbeit. Oder am Telefon."
          ],
          "feedbackCorrect": "Manche Betrüger bauen ein Profil nach. Mit dem Namen und dem Foto von Tom. Die Anfrage kann warten.",
          "remember": "Ich nehme unbekannte Anfragen nicht sofort an."
        },
        "pictogram": "pikto-message"
      },
      {
        "title": "Kommentare schreiben",
        "module": "Kommentare",
        "icon": "message",
        "text": [
          {
            "text": "Kommentare können andere Menschen verletzen.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Du musst nicht auf alles antworten.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Freundlich bleiben ist wichtig.",
            "pictogram": "pikto-message"
          }
        ],
        "practice": {
          "question": "Ein Bekannter postet ein Foto von seiner neuen Frisur. Du findest: Die Frisur sieht komisch aus. Was machst du?",
          "schluessel": "Was ist bei Kommentaren wichtig?",
          "pictogram": "pikto-people",
          "answers": [
            "Ich schreibe ehrlich: Das steht dir nicht.",
            "Ich schreibe nichts dazu.",
            "Ich schicke einen Lach-Smiley."
          ],
          "correctIndex": 1,
          "feedbackWrong": [
            "Ehrlich sein ist gut. Aber den Kommentar lesen viele Menschen. Das kann deinen Bekannten verletzen.",
            null,
            "Dein Bekannter weiß dann nicht: Lachst du mit ihm? Oder lachst du über ihn? Auch das kann verletzen."
          ],
          "feedbackCorrect": "Du musst nicht zu allem etwas schreiben. So verletzt du niemanden.",
          "remember": "Ich schreibe respektvoll."
        },
        "pictogram": "pikto-message"
      },
      {
        "title": "Beleidigungen",
        "warning": "Beleidigungen sind nicht in Ordnung. Du bist nicht schuld. Du kannst die Person melden und blockieren.",
        "module": "Probleme",
        "icon": "warning",
        "text": [
          {
            "text": "Im Internet kann es Streit geben.",
            "pictogram": "pikto-link"
          },
          {
            "text": "Beleidigungen sind nicht in Ordnung.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Du musst nicht zurück beleidigen.",
            "pictogram": "pikto-no"
          }
        ],
        "bullets": [
          {
            "text": "Nachricht zeigen.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Blockieren.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Melden.",
            "pictogram": "pikto-help"
          },
          {
            "text": "Unterstützung holen.",
            "pictogram": "pikto-help"
          }
        ],
        "practice": {
          "question": "Unter deinem Foto schreibt jemand: Du bist so dumm. Das macht dich wütend. Was machst du?",
          "schluessel": "Du wirst beleidigt. Was ist besser?",
          "pictogram": "pikto-people",
          "answers": [
            "Ich mache ein Bildschirm-Foto. Dann lösche ich den Kommentar.",
            "Ich schreibe zurück: Selber dumm. Das lasse ich mir nicht gefallen.",
            "Ich hole mir erst Unterstützung. Ich rede mit jemandem darüber."
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            null,
            "Dann geht der Streit weiter. Und alle lesen mit. Mach lieber ein Bildschirm-Foto. Dann lösch den Kommentar.",
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Reden hilft bei Wut. Danach entscheidest du in Ruhe: Bildschirm-Foto, löschen, blockieren oder melden."
          ],
          "feedbackCorrect": "Das Bildschirm-Foto ist dein Beweis. Unter deinem Beitrag darfst du Kommentare löschen. Du kannst die Person auch blockieren.",
          "remember": "Ich hole Unterstützung bei Beleidigungen."
        },
        "pictogram": "pikto-help"
      },
      {
        "title": "Fotos mit anderen Personen",
        "module": "Fotos",
        "icon": "photo",
        "text": [
          {
            "text": "Ein Foto zeigt andere Menschen.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Nicht alle wollen im Internet sein.",
            "pictogram": "pikto-link"
          },
          {
            "text": "Frag erst die anderen Personen. Poste das Foto erst danach.",
            "pictogram": "pikto-photo"
          }
        ],
        "practice": {
          "question": "Du hast ein Foto vom Sommer-Fest. Darauf bist du mit 3 Kollegen. Du willst es posten. Was machst du?",
          "schluessel": "Ein Foto zeigt andere Menschen. Was ist besser?",
          "pictogram": "pikto-photo",
          "answers": [
            "Ich poste es. Ich stelle ein: Nur Freunde.",
            "Ich schneide das Foto zu. Dann bin nur ich zu sehen.",
            "Ich frage die 3 vorher."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            "Auch dann sehen viele Menschen das Foto. Deine Kollegen dürfen mitentscheiden. Es ist auch ihr Bild.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            "Dann ist niemand anderes auf dem Foto. Dann musst du niemanden fragen.",
            null
          ],
          "feedbackCorrect": "Es ist auch ihr Bild. Darum dürfen sie mitentscheiden.",
          "remember": "Ich frage andere, bevor ich ihr Foto poste."
        },
        "pictogram": "pikto-photo"
      },
      {
        "title": "Was kann ich tun?",
        "module": "Handlungsplan",
        "icon": "help",
        "text": [
          {
            "text": "Etwas im sozialen Netzwerk tut dir nicht gut.",
            "pictogram": "pikto-feel"
          },
          {
            "text": "Zum Beispiel ist eine Person gemein zu dir.",
            "pictogram": "pikto-warning"
          },
          {
            "text": "Du musst das nicht alleine aushalten.",
            "pictogram": "pikto-help"
          }
        ],
        "bullets": [
          {
            "text": "Du kannst die Person blockieren.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Du kannst den Beitrag melden.",
            "pictogram": "pikto-warning"
          },
          {
            "text": "Du kannst es einer vertrauten Person sagen.",
            "pictogram": "pikto-help"
          },
          {
            "text": "Du kannst Hilfe holen.",
            "pictogram": "pikto-ask"
          }
        ],
        "warning": "Jemand schreibt: Ich bin dein Freund. Und er will schnell Geld oder private Daten. Dann ist er oft kein Freund.",
        "success": "Hilfe holen ist gut. Es ist nicht deine Schuld.",
        "practice": {
          "question": "Eine fremde Person schreibt dir gemeine Dinge. Was machst du?",
          "schluessel": "Eine fremde Person schreibt dir gemeine Dinge. Was ist der erste Schritt in deinem Plan?",
          "pictogram": "pikto-no",
          "answers": [
            "Ich schreibe genauso gemein zurück. Dann hört die Person auf.",
            "Ich mache ein Bildschirm-Foto. Dann blockiere ich die Person.",
            "Ich mache ein Bildschirm-Foto. Dann melde ich die Person."
          ],
          "correctIndex": 1,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            "Zurück-Schreiben macht es oft schlimmer. Mach lieber ein Bildschirm-Foto. Dann blockiere die Person.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Auch das ist gut. Das Bildschirm-Foto ist dein Beweis. Der Dienst prüft dann die Nachrichten."
          ],
          "feedbackCorrect": "Das Bildschirm-Foto ist dein Beweis. Blockieren stoppt die Nachrichten.",
          "remember": "Ich blockiere. Ich melde. Ich hole Hilfe."
        },
        "remember": "Gemeinheit ist nicht meine Schuld. Ich hole Hilfe.",
        "pictogram": "pikto-help"
      },
      {
        "title": "Das merke ich mir",
        "module": "Zusammenfassung",
        "icon": "remember",
        "text": [
          {
            "text": "Das sind die wichtigsten Regeln aus diesem Thema.",
            "pictogram": "pikto-done"
          }
        ],
        "bullets": [
          {
            "text": "Nicht alles öffentlich machen.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Anfragen prüfen.",
            "pictogram": "pikto-ask"
          },
          {
            "text": "Respektvoll schreiben.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Bei Beleidigungen Hilfe holen.",
            "pictogram": "pikto-help"
          }
        ],
        "pictogram": "pikto-done"
      }
    ],
    "quizQuestions": [
      {
        "nachFehler": true,
        "hinweis": "Ein Foto von zu Hause zeigt mehr als ein schönes Zimmer.",
        "question": "Du willst ein Foto von deiner neuen Wohnung posten. Woran denkst du zuerst?",
        "pictogram": "pikto-search",
        "answers": [
          "An die schönen Farben im Zimmer.",
          "An die Zahl der Likes für das Foto.",
          "An die Frage: Wer sieht das Foto?"
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Schöne Farben schützen dich nicht. Prüfe zuerst: Wer sieht das Foto?",
          "Likes sagen nichts über deine Sicherheit.",
          null
        ],
        "feedbackCorrect": "Ein Foto von zu Hause zeigt oft viel über dich. Darum prüfst du zuerst: Wer sieht das Foto?"
      },
      {
        "nachFehler": true,
        "hinweis": "Frag dich: Was weißt du über dieses Profil?",
        "question": "Eine Anfrage kommt von einem Profil ohne Foto. Was machst du?",
        "pictogram": "pikto-stranger",
        "answers": [
          "Ich nehme die Anfrage gleich an.",
          "Ich schreibe der Person erst eine Nachricht.",
          "Ich schaue mir das Profil genau an."
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Ohne Foto weißt du wenig über die Person. Schau dir das Profil erst genau an.",
          "Eine Nachricht zeigt: Hier antwortet jemand. Schau lieber erst das Profil an.",
          null
        ],
        "feedbackCorrect": "Fremde Profile können falsch sein. Darum schaust du dir das Profil erst an. Du kennst die Person nicht? Dann lehnst du die Anfrage ab."
      },
      {
        "nachFehler": true,
        "hinweis": "Überlege: Was möchtest du selbst gern lesen?",
        "question": "Jemand schreibt etwas. Du findest es dumm. Wie antwortest du?",
        "pictogram": "pikto-people",
        "answers": [
          "Ich bleibe freundlich.",
          "Ich schreibe etwas Gemeines.",
          "Ich mache mich lustig darüber."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "Das verletzt. Bleib lieber freundlich.",
          "Auch Spott verletzt. Bleib lieber freundlich."
        ],
        "feedbackCorrect": "Kommentare können andere Menschen verletzen. Mit freundlichen Worten wird der Streit nicht größer. Du musst auch nicht jedem antworten."
      },
      {
        "nachFehler": true,
        "hinweis": "Frag dich: Was gehört nur dir?",
        "question": "Was kann privat sein?",
        "pictogram": "pikto-data",
        "answers": [
          "Ein Gruß.",
          "Telefon-Nummer.",
          "Ein Foto vom Himmel."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Ein Gruß ist meist nicht privat.",
          null,
          "Der Himmel zeigt nichts über dich."
        ],
        "feedbackCorrect": "Deine Telefon-Nummer ist privat. Mit der Nummer können fremde Menschen dich anrufen. Oder sie schreiben dir."
      },
      {
        "nachFehler": true,
        "hinweis": "Du musst das nicht aushalten. Was kannst du mit der Person machen?",
        "question": "Eine Person beleidigt dich immer wieder unter deinen Beiträgen. Was machst du?",
        "pictogram": "pikto-people",
        "answers": [
          "Ich beleidige die Person zurück.",
          "Ich blockiere sie und hole Hilfe.",
          "Ich lösche mein eigenes Profil."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Das macht den Streit größer. Blockiere lieber.",
          null,
          "Du musst nicht gehen. Die andere Person macht den Fehler."
        ],
        "feedbackCorrect": "Nach dem Blockieren kann dir die Person nicht mehr schreiben. Die Beleidigungen sind nicht deine Schuld. Hilfe holen ist gut."
      },
      {
        "nachFehler": true,
        "hinweis": "Frag dich: Wer ist mit öffentlich gemeint?",
        "question": "Bei einem Beitrag steht: öffentlich. Was heißt das?",
        "pictogram": "pikto-people",
        "answers": [
          "Alle im Internet können ihn sehen.",
          "Nur meine Freunde können ihn sehen.",
          "Nur das soziale Netzwerk selbst kann ihn sehen."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "Öffentlich gilt für alle, nicht nur für Freunde.",
          "Nicht nur das soziale Netzwerk. Öffentlich heißt: alle im Internet."
        ],
        "feedbackCorrect": "Öffentlich heißt: Alle können den Beitrag sehen. Auch fremde Menschen."
      },
      {
        "nachFehler": true,
        "hinweis": "Auf dem Foto ist eine andere Person. Darf sie mitbestimmen?",
        "question": "Du hast ein Foto von einer Kollegin. Du willst es posten. Was machst du?",
        "pictogram": "pikto-photo",
        "answers": [
          "Ich poste es einfach.",
          "Ich frage die Kollegin.",
          "Ich schreibe keinen Namen dazu."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Auf dem Foto ist eine andere Person. Frag sie vorher.",
          null,
          "Man erkennt sie am Gesicht. Frag sie lieber."
        ],
        "feedbackCorrect": "Auf dem Foto ist deine Kollegin. Sie entscheidet mit. Darum fragst du sie vorher."
      },
      {
        "nachFehler": true,
        "hinweis": "Überlege: Ist ein alter Beitrag wirklich weg?",
        "question": "Vor 5 Jahren hast du ein Foto von einer Party gepostet. Heute gefällt dir das Foto nicht mehr. Was machst du?",
        "schluessel": "Warum sind alte Beiträge wichtig?",
        "pictogram": "pikto-people",
        "answers": [
          "Ich mache nichts. Der Beitrag ist von allein weg.",
          "Ich warte. Das soziale Netzwerk löscht alte Beiträge.",
          "Ich suche den Beitrag und lösche ihn."
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Beiträge sind nicht von allein weg. Sie bleiben sichtbar. Du kannst sie selbst löschen.",
          "Das soziale Netzwerk löscht alte Beiträge nicht. Sie bleiben sichtbar. Du kannst sie selbst löschen.",
          null
        ],
        "feedbackCorrect": "Alte Beiträge bleiben sichtbar. Andere können sie heute noch sehen. Darum löschst du den Beitrag selbst.",
        "id": "facebook/quiz/alter-beitrag"
      },
      {
        "nachFehler": true,
        "hinweis": "Frag dich: Was muss wirklich im Profil stehen?",
        "question": "Was ist gut im Profil?",
        "pictogram": "pikto-person",
        "answers": [
          "Nur nötige Informationen.",
          "Passwort öffentlich schreiben.",
          "Meine genaue Adresse."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "Ein Passwort darf nie öffentlich sein.",
          "Deine Adresse zeigt, wo du wohnst. Sie gehört nicht ins Profil."
        ],
        "feedbackCorrect": "Viele Menschen können dein Profil sehen. Darum zeigst du dort nur nötige Informationen."
      },
      {
        "nachFehler": true,
        "hinweis": "Ein Beitrag ist schnell draußen und schwer zurückzuholen.",
        "schluessel": "Was ist eine gute Regel für Facebook?",
        "question": "Was ist eine gute Regel für das soziale Netzwerk?",
        "pictogram": "pikto-people",
        "answers": [
          "Immer alles sofort teilen.",
          "Nie etwas posten.",
          "Erst prüfen. Dann posten."
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Prüfe erst, wer es sehen kann.",
          "Du darfst posten. Schau nur vorher, wer es sieht.",
          null
        ],
        "feedbackCorrect": "Viele Menschen können einen Beitrag sehen. Darum prüfst du ihn vorher. Dann postest du ihn."
      },
      {
        "nachFehler": true,
        "id": "facebook/quiz/kern-profil-sichtbarkeit",
        "correctIndex": 1,
        "pictogram": "pikto-data",
        "schluessel": "In deinem Facebook-Profil steht dein Geburts-Tag. Die Einstellung ist: Öffentlich. Nur deine Facebook-Freunde sollen den Tag sehen. Welche Einstellung wählst du?",
        "question": "In deinem Profil im sozialen Netzwerk steht dein Geburts-Tag. Die Einstellung ist: Öffentlich. Nur deine bestätigten Kontakte sollen den Tag sehen. Welche Einstellung wählst du?",
        "answers": [
          "Ich lasse Öffentlich stehen. Ich ändere mein Profil-Bild.",
          "Ich stelle für den Geburts-Tag Freunde ein.",
          "Ich lasse Öffentlich stehen. Ich schreibe meinen Namen kürzer."
        ],
        "feedbackCorrect": "Du stellst für diese Angabe Freunde ein. Öffentlich zeigt die Angabe auch anderen Personen.",
        "feedbackWrong": [
          "Ein neues Profil-Bild ändert diese Einstellung nicht. Stelle für den Geburts-Tag Freunde ein.",
          null,
          "Auch mit einem kürzeren Namen bleibt die Angabe öffentlich. Ändere die Einstellung für den Geburts-Tag."
        ],
        "hinweis": "Überlege: Wer soll deinen Geburts-Tag sehen?",
        "remember": "Ich wähle aus: Wer sieht meine Daten?"
      },
      {
        "nachFehler": true,
        "id": "facebook/quiz/kern-unbekannte-anfrage",
        "correctIndex": 2,
        "pictogram": "pikto-stranger",
        "schluessel": "Bei Facebook kommt eine Freundschafts-Anfrage. Das Profil hat ein Foto. Du kennst die Person nicht. Was machst du?",
        "question": "Im sozialen Netzwerk kommt eine Freundschafts-Anfrage. Das Profil hat ein Foto. Du kennst die Person nicht. Was machst du?",
        "answers": [
          "Ich nehme sie an. Das Foto sieht freundlich aus.",
          "Ich nehme sie erst mal an. Später entscheide ich.",
          "Ich lehne die Anfrage ab."
        ],
        "feedbackCorrect": "Du kennst die Person nicht. Ein Foto sagt nicht genug über die Person. Du musst die Anfrage nicht annehmen.",
        "feedbackWrong": [
          "Ein freundliches Foto sagt nicht genug über die Person. Du kennst sie nicht. Nimm die Anfrage nicht an.",
          "Nach dem Annehmen ist die Person schon dein Freund im sozialen Netzwerk. Lehne die unbekannte Anfrage ab.",
          null
        ],
        "hinweis": "Überlege: Kennst du diese Person?",
        "remember": "Unbekannte Anfragen ablehnen."
      },
      {
        "nachFehler": true,
        "id": "facebook/quiz/kern-geld-link",
        "correctIndex": 0,
        "pictogram": "pikto-link",
        "schluessel": "Bei Facebook schreibt dir ein fremdes Profil. Du kennst die Person nicht. Die Nachricht sagt: Kannst du mir 20 Euro leihen? Über diesen Link geht es. Was machst du?",
        "question": "Im sozialen Netzwerk schreibt dir ein fremdes Profil. Du kennst die Person nicht. Die Nachricht sagt: Kannst du mir 20 Euro leihen? Über diesen Link geht es. Was machst du?",
        "answers": [
          "Ich öffne den Link nicht. Ich sende auch kein Geld.",
          "Ich öffne den Link. Ich sende aber noch kein Geld.",
          "Ich sende erst 5 Euro. Dann warte ich auf eine Antwort."
        ],
        "feedbackCorrect": "Der Link kann auf eine falsche Seite führen. Darum öffnest du ihn nicht. Du kennst die Person nicht. Darum sendest du kein Geld. Du kannst die Nachricht auch einer vertrauten Person zeigen.",
        "feedbackWrong": [
          null,
          "Schon der Link kann auf eine falsche Seite führen. Öffne den Link nicht. Sende kein Geld.",
          "Auch 5 Euro sind echtes Geld. Du kennst die Person nicht. Sende kein Geld. Öffne den Link nicht."
        ],
        "hinweis": "Überlege: Kennst du die Person? Du musst weder den Link öffnen noch Geld senden.",
        "remember": "Fremde Links tippe ich nicht an."
      }
    ],
    "helpQuestions": [
      "Wer kann das sehen?",
      "Kenne ich diese Person?",
      "Ist das respektvoll?",
      "Brauche ich Unterstützung?"
    ],
    "memoryRules": [
      "Ich poste nicht alles öffentlich.",
      "Ich prüfe Freundschafts-Anfragen.",
      "Ich schreibe respektvoll.",
      "Ich hole Unterstützung bei Beleidigungen."
    ],
    "qrLink": "index.html#thema-facebook",
    "qrShortLink": "index.html#thema-facebook:kurz",
    "qrQuizLink": "index.html#thema-facebook:quiz",
    "qrMemoryLink": "index.html#thema-facebook:merk",
    "einfachLessons": [
      {
        "title": "Dein Facebook-Profil",
        "anzeigeTitel": "Wer sieht dein Profil?",
        "module": "Einfach",
        "pictogram": "pikto-data",
        "icon": "message",
        "text": [
          "Du hast ein Profil im sozialen Netzwerk.",
          "Andere sehen dein Profil.",
          "Dein Name und dein Profil-Bild sind öffentlich.",
          "Auch dein Titel-Bild ist öffentlich.",
          "Das Titel-Bild ist das große Bild oben im Profil.",
          "Du kannst einstellen: Wer sieht deine Beiträge?",
          "Für deine Beiträge kannst du Freunde auswählen.",
          "Du willst das mit jemandem zusammen einstellen? Das geht auch."
        ],
        "remember": "Ich prüfe, wer meinen Beitrag sehen kann.",
        "vorbildWer": "Alex",
        "vorbild": [
          "Alex öffnet die Einstellungen im sozialen Netzwerk.",
          "Er wählt für seine neuen Beiträge: Freunde.",
          "Jetzt sehen nur seine Freunde die neuen Beiträge."
        ]
      },
      {
        "title": "Unbekannte Personen",
        "module": "Einfach",
        "pictogram": "pikto-ask",
        "icon": "warning",
        "text": [
          "Manchmal fragt eine unbekannte Person.",
          "Sie will dein Freund sein.",
          "Du kennst die Person nicht.",
          "Du nimmst die Anfrage nicht an.",
          "Du bist nicht sicher? Dann schaust du dir erst das Profil an.",
          "Du entscheidest selbst."
        ],
        "remember": "Unbekannte Anfragen ablehnen.",
        "vorbildWer": "Tilda",
        "vorbild": [
          "Eine fremde Person will mit Tilda befreundet sein.",
          "Tilda kennt die Person nicht.",
          "Sie lehnt die Anfrage ab."
        ]
      },
      {
        "title": "Komische Nachrichten",
        "module": "Einfach",
        "pictogram": "pikto-message",
        "icon": "stop",
        "text": [
          "Du bekommst eine komische Nachricht.",
          "Jemand fragt nach Geld.",
          "Jemand schickt einen Link.",
          "Du tippst nicht drauf.",
          "Du schickst kein Geld.",
          "Die Nachricht kommt von einem Freund? Dann rufst du ihn an.",
          "So merkst du: Hat er das wirklich geschrieben?"
        ],
        "remember": "Komische Nachrichten tippe ich nicht an.",
        "vorbildWer": "Alex",
        "vorbild": [
          "Jemand schreibt Alex: Ich brauche schnell Geld.",
          "Tipp hier.",
          "Alex tippt nicht auf den Link.",
          "Er schickt kein Geld.",
          "Er meldet die Nachricht im sozialen Netzwerk."
        ]
      }
    ],
    "miniQuestion": {
      "question": "Was prüfst du vor einem öffentlichen Beitrag?",
      "answers": [
        "Wer den Beitrag sehen kann.",
        "Ob der Beitrag lang ist.",
        "Ob genug Emojis drin sind."
      ],
      "correct": 0,
      "explanation": "Wichtig ist, wer den Beitrag sehen kann. Öffentliche Beiträge können viele Menschen sehen."
    },
    "einfachQuiz": [
      10,
      11,
      12
    ]
  },
  {
    "id": "instagram",
    "title": "Fotos und Beiträge teilen",
    "icon": "photo",
    "desc": "Fotos, Standort und Nachrichten prüfen",
    "transfer": "Schau heute in deine Einstellungen. Ist dein Konto privat?",
    "selfAssessment": {
      "schluessel": "Wie sicher fühlst du dich auf Instagram?",
      "question": "Wie sicher fühlst du dich in der Foto-App?",
      "pictogram": "pikto-photo",
      "options": [
        "Noch nicht so sicher",
        "Ein bisschen sicher",
        "Schon ziemlich sicher"
      ]
    },
    "learningGoals": [
      "Was du bei Fotos beachtest",
      "Warum du deinen Standort schützt",
      "Was Fake-Profile sind und wie du sie erkennst"
    ],
    "lessons": [
      {
        "title": "Start",
        "module": "Start",
        "icon": "photo",
        "text": [
          {
            "text": "Stell dir vor: Du willst ein Foto in der Foto-App posten.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Deine Freundin ist auch auf dem Foto."
          },
          {
            "text": "Was machst du? Das lernst du hier."
          }
        ],
        "pictogram": "pikto-photo"
      },
      {
        "title": "Foto posten",
        "examples": ["Auf dem Foto sieht man das Straßen-Schild vor deinem Haus.", "Auf dem Tisch liegt ein Brief. Man kann deinen Namen lesen."],
        "module": "Fotos",
        "icon": "photo",
        "text": [
          {
            "text": "Du willst ein Foto posten.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Andere Menschen können das Foto sehen.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Manchmal sieht man mehr, als man denkt.",
            "pictogram": "pikto-photo"
          }
        ],
        "practice": {
          "question": "Du machst ein Foto von deinem neuen Fahrrad. Im Hintergrund sieht man dein Haus mit der Haus-Nummer. Was machst du?",
          "schluessel": "Du willst ein Foto posten. Was prüfst du vorher?",
          "pictogram": "pikto-photo",
          "answers": [
            "Ich poste es so. Es geht ja nur um das Fahrrad.",
            "Ich mache ein neues Foto ohne das Haus.",
            "Ich schneide das Foto zu. Dann sieht man nur das Fahrrad."
          ],
          "correctIndex": 1,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            "Auf dem Foto sieht man auch dein Haus und die Haus-Nummer. Fremde Menschen wissen dann, wo du wohnst. Und wo das neue Fahrrad steht.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Dann ist das Haus nicht mehr auf dem Foto. Das geht schnell."
          ],
          "feedbackCorrect": "Auf dem neuen Foto sieht man nur das Fahrrad. Niemand sieht, wo du wohnst.",
          "remember": "Ich prüfe, was auf dem Foto zu sehen ist."
        },
        "pictogram": "pikto-photo"
      },
      {
        "title": "Andere Personen auf Fotos",
        "module": "Fotos",
        "icon": "help",
        "text": [
          {
            "text": "Auf dem Foto sind andere Personen.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Nicht alle wollen im Internet stehen.",
            "pictogram": "pikto-link"
          },
          {
            "text": "Du fragst vorher oder nimmst ein anderes Foto.",
            "pictogram": "pikto-photo"
          }
        ],
        "practice": {
          "question": "Du willst ein Foto von deinem Garten posten. Im Hintergrund sieht man deinen Nachbarn. Man erkennt ihn gut. Was machst du?",
          "schluessel": "Im Hintergrund sieht man eine andere Person. Was ist besser?",
          "pictogram": "pikto-photo",
          "answers": [
            "Ich poste es einfach. Er ist ja nur im Hintergrund.",
            "Ich nehme ein anderes Foto.",
            "Ich frage den Nachbarn vorher."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            "Auch im Hintergrund erkennt man ihn. Nicht alle wollen im Internet stehen. Dein Nachbar darf mitentscheiden.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            "Dann ist niemand anderes zu sehen. Dann musst du niemanden fragen.",
            null
          ],
          "feedbackCorrect": "Man erkennt den Nachbarn. Darum darf er mitentscheiden.",
          "remember": "Ich frage andere, bevor ich ihr Bild poste."
        },
        "pictogram": "pikto-photo"
      },
      {
        "title": "Kurze Videos und Stories",
        "module": "Stories",
        "icon": "help",
        "text": [
          {
            "text": "Kurze Videos können viele Menschen sehen.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Andere können ein Bild vom Bildschirm machen.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Auch kurze Videos können privat sein.",
            "pictogram": "pikto-photo"
          }
        ],
        "practice": {
          "question": "Du willst eine Story posten. Du denkst: Morgen ist die Story wieder weg. Was machst du vorher?",
          "schluessel": "Was können Menschen bei kurzen Videos machen?",
          "pictogram": "pikto-video",
          "answers": [
            "Ich prüfe erst: Was ist in der Story zu sehen?",
            "Nichts. Morgen ist die Story sowieso weg.",
            "Ich poste sie. Zur Not lösche ich sie gleich wieder."
          ],
          "correctIndex": 0,
          "feedbackWrong": [
            null,
            "Andere können ein Bild vom Bildschirm machen. Die Story ist morgen weg. Aber das Bild bleibt.",
            "Löschen hilft nicht immer. Andere haben die Story vielleicht schon gespeichert."
          ],
          "feedbackCorrect": "Andere können ein Bild vom Bildschirm machen. Dann bleibt deine Story. Darum prüfst du sie vorher.",
          "remember": "Auch Stories prüfe ich vor dem Posten."
        },
        "pictogram": "pikto-photo"
      },
      {
        "title": "Standort",
        "module": "Standort",
        "icon": "data",
        "text": [
          {
            "text": "Der Standort zeigt, wo du bist.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Nicht jeder muss wissen, wo du bist.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Du teilst deinen Standort nicht einfach.",
            "pictogram": "pikto-location"
          }
        ],
        "practice": {
          "question": "Du bist im Urlaub am Meer. Du postest ein Foto. Die Foto-App fragt: Ort hinzufügen? Was machst du?",
          "schluessel": "Warum ist der Standort wichtig?",
          "pictogram": "pikto-location",
          "answers": [
            "Ich füge den Ort hinzu. Alle sollen sehen, wo ich bin.",
            "Ich füge keinen Ort hinzu.",
            "Ich füge den Ort erst nach dem Urlaub hinzu."
          ],
          "correctIndex": 1,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            "Dann sehen alle Zuschauer: Du bist gerade weit weg von zu Hause. Überleg erst: Wer sieht das Foto?",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Dann weiß im Urlaub niemand: Du bist gerade weit weg."
          ],
          "feedbackCorrect": "Ohne Ort zeigt die Foto-App nicht an, wo du bist. Aber: Auch auf dem Foto kann man den Ort erkennen.",
          "remember": "Ich teile meinen Standort nicht einfach."
        },
        "pictogram": "pikto-location"
      },
      {
        "title": "Private Nachrichten",
        "examples": ["Eine fremde Person schreibt: Du bist so schön. Schick mir mehr Fotos von dir.", "Eine fremde Person fragt: Wo wohnst du? Bist du allein zu Hause?"],
        "warning": "Eine fremde Person schreibt dir. Sie fragt nach Fotos oder Daten. Das ist ein Warnzeichen. Antworte nicht und hol dir Hilfe.",
        "module": "Nachrichten",
        "icon": "message",
        "text": [
          {
            "text": "Eine fremde Person schreibt dir privat.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Die Person fragt vielleicht nach privaten Fotos oder Daten.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Das ist ein Warnzeichen.",
            "pictogram": "pikto-message"
          }
        ],
        "practice": {
          "question": "Ein Profil schreibt dir seit 2 Wochen nette Nachrichten. Ihr habt euch nie getroffen. Jetzt schreibt die Person: Schick mir ein privates Foto. Nur für mich. Was machst du?",
          "schluessel": "Eine fremde Person fragt nach privaten Fotos. Was ist besser?",
          "pictogram": "pikto-photo",
          "answers": [
            "Ich schicke ein Foto. Wir schreiben ja schon lange.",
            "Ich schicke kein Foto.",
            "Ich schicke kein Foto. Ich melde das Profil."
          ],
          "correctIndex": 1,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            "Du kennst die Person nur vom Schreiben. Ein Foto kannst du nicht zurückholen. Die Person kann es weiter-schicken.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Das Foto bleibt bei dir. Und die App kann das Profil prüfen."
          ],
          "feedbackCorrect": "Du kennst die Person nur vom Schreiben. Ein Foto kannst du nicht zurückholen. Darum bleibt es bei dir.",
          "remember": "Ich schicke fremden Personen keine privaten Fotos."
        },
        "pictogram": "pikto-message"
      },
      {
        "title": "Verletzende Kommentare",
        "warning": "Manche Kommentare verletzen. Das ist nicht deine Schuld. Du kannst den Kommentar melden und die Person blockieren.",
        "module": "Kommentare",
        "icon": "warning",
        "text": [
          {
            "text": "Kommentare können nett sein.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Kommentare können auch verletzen.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Du musst nicht auf alles antworten.",
            "pictogram": "pikto-location"
          }
        ],
        "bullets": [
          {
            "text": "Nachricht zeigen.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Blockieren.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Melden.",
            "pictogram": "pikto-help"
          },
          {
            "text": "Darüber sprechen.",
            "pictogram": "pikto-message"
          }
        ],
        "practice": {
          "question": "Du postest ein Foto von deinem neuen Pullover. Jemand schreibt darunter: Der ist ja hässlich. Das tut dir weh. Was machst du?",
          "schluessel": "Ein Kommentar verletzt dich. Was ist besser?",
          "pictogram": "pikto-photo",
          "answers": [
            "Ich lösche mein Foto. Dann ist Ruhe.",
            "Ich rede mit einer Freundin darüber.",
            "Ich antworte nicht auf den Kommentar."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            "Du musst dein Foto nicht löschen. Du hast nichts falsch gemacht. Der Kommentar ist das Problem, nicht dein Foto.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            "Das ist Unterstützung. Reden tut gut. Danach entscheidest du in Ruhe.",
            null
          ],
          "feedbackCorrect": "Du musst nicht auf alles antworten. Dein Foto darf bleiben. Du kannst die Person auch blockieren.",
          "remember": "Ich hole Unterstützung bei verletzenden Kommentaren."
        },
        "pictogram": "pikto-message"
      },
      {
        "title": "Bearbeitete Bilder",
        "module": "Medien prüfen",
        "icon": "check",
        "text": [
          {
            "text": "In der Foto-App sieht vieles perfekt aus.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Bilder können bearbeitet sein.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Nicht alles ist echt.",
            "pictogram": "pikto-no"
          }
        ],
        "practice": {
          "question": "Eine Bekannte postet nur perfekte Fotos. Du denkst: Mein Leben ist nicht so schön. Was hilft dir?",
          "schluessel": "Warum sind bearbeitete Bilder wichtig?",
          "pictogram": "pikto-photo",
          "answers": [
            "Ich denke daran: Viele Fotos sind bearbeitet.",
            "Ich mache eine Pause von der Foto-App.",
            "Ich schaue mir noch mehr Fotos von ihr an."
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            null,
            null,
            "Dann vergleichst du dich noch mehr. Die Fotos zeigen nur die schönen Momente. Viele sind bearbeitet."
          ],
          "feedbackAuch": [
            null,
            "Eine Pause tut gut. Du bestimmst, was du dir ansiehst.",
            null
          ],
          "feedbackCorrect": "Die Fotos zeigen nur die schönen Momente. Viele sind bearbeitet. Du musst dich nicht vergleichen.",
          "remember": "Ich muss mich nicht mit Bildern vergleichen."
        },
        "pictogram": "pikto-fake"
      },
      {
        "title": "Was kann ich tun?",
        "module": "Handlungsplan",
        "icon": "help",
        "text": [
          {
            "text": "Ein Profil oder eine Nachricht ist komisch.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Du machst Stopp und antwortest nicht sofort.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Dann entscheidest du selbst. Du kannst es auch einer vertrauten Person zeigen.",
            "pictogram": "pikto-help"
          }
        ],
        "bullets": [
          {
            "text": "Stopp machen.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Nicht sofort antworten.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Profil oder Nachricht zeigen.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Hilfe holen.",
            "pictogram": "pikto-help"
          }
        ],
        "warning": "Ein fremdes Profil kann eine falsche Person sein. Auch ein schönes Bild ist kein Beweis.",
        "success": "Mit deinem Plan lässt du dich nicht drängen.",
        "practice": {
          "question": "Ein fremdes Profil schreibt dir: Du hast gewonnen. Antworte in 10 Minuten. Sonst ist der Gewinn weg. Was machst du?",
          "schluessel": "Ein fremdes Profil schreibt dir und will schnell etwas von dir. Was machst du?",
          "pictogram": "pikto-message",
          "answers": [
            "Ich antworte schnell. Sonst ist der Gewinn weg.",
            "Ich zeige die Nachricht erst jemandem.",
            "Ich mache Stopp. Ich antworte nicht sofort."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            "Die Nachricht macht Stress. Das ist Absicht. Du sollst nicht nachdenken. Bei einem echten Gewinn hast du Zeit.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            "Zu zweit sieht man mehr. Die Nachricht kann so lange warten.",
            null
          ],
          "feedbackCorrect": "Die Nachricht macht Stress. Das ist Absicht. Mit Stopp hast du Zeit zum Nachdenken.",
          "remember": "Bei Stress mache ich Stopp. Ich antworte nicht sofort."
        },
        "remember": "Ich mache Stopp. Ich antworte nicht sofort.",
        "pictogram": "pikto-help"
      },
      {
        "title": "Das merke ich mir",
        "module": "Zusammenfassung",
        "icon": "remember",
        "text": [
          {
            "text": "Das sind die wichtigsten Regeln aus diesem Thema.",
            "pictogram": "pikto-done"
          }
        ],
        "bullets": [
          {
            "text": "Fotos prüfen.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Standort schützen.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Fremden nicht sofort antworten.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Keine privaten Fotos an Fremde schicken.",
            "pictogram": "pikto-photo"
          }
        ],
        "pictogram": "pikto-done"
      }
    ],
    "quizQuestions": [
      {
        "nachFehler": true,
        "hinweis": "Auf einem Selfie ist mehr zu sehen als dein Gesicht. Was noch?",
        "question": "Du machst ein Selfie in deiner Wohnung. Worauf achtest du?",
        "pictogram": "pikto-photo",
        "answers": [
          "Auf den Hintergrund.",
          "Auf mein Lächeln.",
          "Auf das richtige Licht."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "Dein Lächeln ist schön. Es zeigt aber nicht, was hinter dir steht.",
          "Licht macht das Foto schön. Es schützt dich nicht."
        ],
        "feedbackCorrect": "Im Hintergrund steht oft mehr, als du denkst."
      },
      {
        "nachFehler": true,
        "hinweis": "Die Ort-Angabe ist ein Teil der Story wie jeder andere.",
        "question": "Du markierst in einer Story den Ort. Wer sieht den Ort?",
        "pictogram": "pikto-location",
        "answers": [
          "Nur ich. Sonst niemand.",
          "Nur meine Freunde in der Foto-App.",
          "Alle Zuschauer von der Story."
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Der Ort ist nicht nur für dich sichtbar.",
          "Nicht nur Freunde. Alle Zuschauer von der Story sehen den Ort.",
          null
        ],
        "feedbackCorrect": "Alle sehen dann, wo du bist."
      },
      {
        "nachFehler": true,
        "hinweis": "Geld für ein privates Foto ist ein Warnzeichen. Was machst du bei Warnzeichen?",
        "question": "Eine fremde Person bietet dir Geld für ein privates Foto. Was machst du?",
        "pictogram": "pikto-photo",
        "answers": [
          "Ich schicke das Foto. Dafür bekomme ich das Geld.",
          "Ich frage nach noch mehr Geld. Dann schicke ich das Foto.",
          "Ich schicke nichts und erzähle es einer vertrauten Person."
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Die Person kann das Foto speichern. Sie kann es auch weitergeben. Sag Nein und hol dir Hilfe.",
          "Auch für mehr Geld nicht. Das Foto bleibt bei dir.",
          null
        ],
        "feedbackCorrect": "Die Person kann das Foto speichern. Sie kann es auch weitergeben. Darum sagst du Nein. Und du holst dir Hilfe."
      },
      {
        "nachFehler": true,
        "hinweis": "Die Story war 24 Stunden lang sichtbar. Was kann in der Zeit passiert sein?",
        "question": "Deine Story ist nach 24 Stunden weg. Ist sie dann wirklich weg?",
        "pictogram": "pikto-video",
        "answers": [
          "Nein. Andere können sie vorher speichern.",
          "Ja. Nach 24 Stunden ist sie für immer weg.",
          "Ja. Nach dem Löschen ist sie ganz weg."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "Andere können die Story vorher speichern.",
          "Löschen hilft nicht mehr. Andere haben sie vielleicht schon gespeichert."
        ],
        "feedbackCorrect": "Andere können ein Bild vom Bildschirm machen."
      },
      {
        "nachFehler": true,
        "hinweis": "Was kannst du selbst gegen gemeine Kommentare tun?",
        "question": "Mehrere Personen schreiben Gemeines unter dein Foto. Was machst du?",
        "pictogram": "pikto-photo",
        "answers": [
          "Ich lösche mein Foto.",
          "Ich melde die Kommentare.",
          "Ich zeige es einer vertrauten Person."
        ],
        "correctIndex": 1,
        "auchMoeglich": [
          2
        ],
        "feedbackWrong": [
          "Dein Foto ist nicht der Fehler. Melde lieber die Kommentare.",
          null,
          null
        ],
        "feedbackAuch": [
          null,
          null,
          "Du musst das nicht allein aushalten. Melden kannst du trotzdem."
        ],
        "feedbackCorrect": "Du handelst selbst. Du meldest die Kommentare. Du kannst die Personen auch blockieren."
      },
      {
        "nachFehler": true,
        "hinweis": "Überlege: Kann man Fotos am Computer verändern?",
        "question": "Auf einem Foto sieht eine Person perfekt aus. Was kann sein?",
        "pictogram": "pikto-photo",
        "answers": [
          "Das Foto ist sicher echt.",
          "Das Foto ist bearbeitet.",
          "Die Person hat teure Kleidung."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Sehr viele Fotos sind bearbeitet.",
          null,
          "Kleidung erklärt es nicht. Das Foto ist meist bearbeitet."
        ],
        "feedbackCorrect": "Sehr viele Fotos sind bearbeitet."
      },
      {
        "nachFehler": true,
        "hinweis": "Ein geteiltes Bild kommt nicht mehr zurück.",
        "schluessel": "Was ist eine gute Regel für Instagram?",
        "question": "Was ist eine gute Regel für die Foto-App?",
        "pictogram": "pikto-photo",
        "answers": [
          "Immer sofort posten.",
          "Nur nachts posten.",
          "Erst prüfen. Dann teilen."
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Das ist zu schnell. Prüfe erst, was zu sehen ist.",
          "Die Uhrzeit ändert nichts. Wichtig ist, was zu sehen ist.",
          null
        ],
        "feedbackCorrect": "Auf einem Bild ist oft mehr zu sehen. Darum gilt: Erst prüfen. Dann teilen."
      },
      {
        "nachFehler": true,
        "hinweis": "Frag dich: Wem vertraust du wirklich?",
        "question": "Wer darf private Fotos bekommen?",
        "pictogram": "pikto-photo",
        "answers": [
          "Nur vertraute Menschen. Keine Fremden.",
          "Alle fremden Personen.",
          "Alle Personen mit netten Nachrichten."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "Fremde Personen sollen keine privaten Fotos bekommen.",
          "Nett schreiben ist leicht. Das sagt nichts über die Person."
        ],
        "feedbackCorrect": "Fremde können dein Foto speichern. Und sie können es weitergeben. Darum gehen private Fotos nicht an Fremde."
      },
      {
        "nachFehler": true,
        "hinweis": "Bei komischen Nachrichten hilft immer der gleiche erste Schritt.",
        "question": "Was hilft bei komischen Nachrichten?",
        "pictogram": "pikto-message",
        "answers": [
          "Sofort private Daten senden.",
          "Stopp machen.",
          "Schnell zurückschreiben."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Private Daten bleiben bei dir.",
          null,
          "Eine Antwort zeigt: Hier liest jemand. Mach lieber Stopp."
        ],
        "feedbackCorrect": "Du machst Stopp. So hast du Zeit zum Nachdenken."
      },
      {
        "nachFehler": true,
        "hinweis": "Überlege: Woher weiß die Foto-App, wo du bist?",
        "schluessel": "Wie schützt du bei Instagram deinen Standort?",
        "question": "Wie schützt du in der Foto-App deinen Standort?",
        "pictogram": "pikto-location",
        "answers": [
          "Ich markiere immer den Ort.",
          "Ich markiere einen falschen Ort.",
          "Ich schalte den Standort aus."
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Dann sieht jeder, wo du bist.",
          "Das ist unnötig. Schalte den Standort einfach aus.",
          null
        ],
        "feedbackCorrect": "Dann zeigt die Foto-App deinen Ort nicht an. Aber: Auch auf dem Foto kann man den Ort erkennen."
      },
      {
        "nachFehler": true,
        "id": "instagram/quiz/kern-privatkonto",
        "correctIndex": 0,
        "pictogram": "pikto-data",
        "schluessel": "Du hast ein neues Instagram-Konto. Noch folgt dir niemand. Das Konto ist öffentlich. Du willst selbst auswählen: Wer darf deine Fotos sehen? Was stellst du vor dem ersten Foto ein?",
        "question": "Du hast ein neues Konto in der Foto-App. Noch folgt dir niemand. Das Konto ist öffentlich. Du willst selbst auswählen: Wer darf deine Fotos sehen? Was stellst du vor dem ersten Foto ein?",
        "answers": [
          "Ich stelle mein Konto auf privat.",
          "Ich ändere nur mein Profil-Bild.",
          "Ich schreibe keinen Namen zu den Fotos."
        ],
        "feedbackCorrect": "Du stellst dein Konto auf privat. Du entscheidest über neue Anfragen. Du bestätigst eine Anfrage? Dann sieht die Person deine Foto-Beiträge. Andere sehen diese Beiträge nicht.",
        "feedbackWrong": [
          null,
          "Ein anderes Profil-Bild macht dein Konto nicht privat. Stelle dein Konto auf privat.",
          "Auch ohne Namen bleibt ein Beitrag im öffentlichen Konto öffentlich. Stelle dein Konto auf privat."
        ],
        "hinweis": "Überlege: Welche Einstellung passt zu deinem Wunsch?",
        "remember": "Konto auf privat stellen."
      },
      {
        "nachFehler": true,
        "id": "instagram/quiz/kern-foto-zustimmung",
        "correctIndex": 1,
        "pictogram": "pikto-photo",
        "schluessel": "Du machst beim Ausflug ein Foto von deiner Freundin. Sie sagt: Das Foto gefällt mir. Du willst es auf Instagram posten. Über das Posten habt ihr noch nicht gesprochen. Was machst du zuerst?",
        "question": "Du machst beim Ausflug ein Foto von deiner Freundin. Sie sagt: Das Foto gefällt mir. Du willst es in der Foto-App posten. Über das Posten habt ihr noch nicht gesprochen. Was machst du zuerst?",
        "answers": [
          "Ich poste das Foto ohne ihren Namen.",
          "Ich frage: Darf ich das Foto in der Foto-App posten?",
          "Ich poste das Foto nur in meinem privaten Konto."
        ],
        "feedbackCorrect": "Deine Freundin entscheidet mit. Sie sagt Ja? Dann kannst du das Foto posten. Sonst postest du es nicht.",
        "feedbackWrong": [
          "Auch ohne Namen ist deine Freundin zu sehen. Frage sie vor dem Posten.",
          null,
          "Auch im privaten Konto sehen andere das Foto. Frage deine Freundin vor dem Posten."
        ],
        "hinweis": "Das Foto gefällt ihr. Weißt du auch: Darfst du es in der Foto-App posten?",
        "remember": "Fotos von anderen: erst fragen."
      }
    ],
    "helpQuestions": [
      "Was ist auf dem Foto zu sehen?",
      "Ist mein Standort sichtbar?",
      "Kenne ich diese Person?",
      "Macht mir ein Kommentar Druck oder Angst?"
    ],
    "memoryRules": [
      "Ich prüfe Fotos vor dem Posten.",
      "Ich schütze meinen Standort.",
      "Ich schicke fremden Personen keine privaten Fotos.",
      "Ich hole Unterstützung bei verletzenden Kommentaren."
    ],
    "qrLink": "index.html#thema-instagram",
    "qrShortLink": "index.html#thema-instagram:kurz",
    "qrQuizLink": "index.html#thema-instagram:quiz",
    "qrMemoryLink": "index.html#thema-instagram:merk",
    "einfachLessons": [
      {
        "title": "Deine Fotos auf Instagram",
        "anzeigeTitel": "Deine Fotos im Netzwerk",
        "module": "Einfach",
        "pictogram": "pikto-photo",
        "icon": "photo",
        "text": [
          "Du postest Fotos in der Foto-App.",
          "Andere sehen deine Fotos.",
          "Du kannst einstellen: Wer sieht deine Fotos?",
          "Am besten ist dein Konto privat.",
          "Dann sehen nur Freunde deine Fotos."
        ],
        "remember": "Konto auf privat stellen.",
        "vorbildWer": "Tilda",
        "vorbild": [
          "Tilda stellt ihr Konto auf privat.",
          "Jetzt sehen nur ihre Freunde ihre Fotos."
        ]
      },
      {
        "title": "Fotos von anderen Personen",
        "module": "Einfach",
        "pictogram": "pikto-ask",
        "icon": "photo",
        "text": [
          "Du willst ein Foto posten.",
          "Auf dem Foto ist eine andere Person.",
          "Du fragst die Person zuerst.",
          "Die Person muss ja sagen.",
          "Sonst postest du das Foto nicht."
        ],
        "remember": "Fotos von anderen: erst fragen.",
        "vorbildWer": "Alex",
        "vorbild": [
          "Alex hat ein Foto mit Tilda gemacht.",
          "Er will es posten.",
          "Zuerst fragt er Tilda: Darf ich das Foto posten?",
          "Tilda sagt Ja.",
          "Dann postet er es."
        ]
      },
      {
        "title": "Nachrichten von Unbekannten",
        "module": "Einfach",
        "pictogram": "pikto-message",
        "icon": "warning",
        "text": [
          "Jemand schreibt dir eine Nachricht.",
          "Du kennst die Person nicht.",
          "Du musst nicht antworten.",
          "Du prüfst erst: Wer schreibt? Was will die Person?",
          "Dann entscheidest du selbst.",
          "Du kannst das Profil blockieren.",
          "Du willst erst mit jemandem darüber sprechen? Das geht auch."
        ],
        "remember": "Fremdes Profil? Ich entscheide selbst. Ich darf Hilfe holen.",
        "vorbildWer": "Tilda",
        "vorbild": [
          "Ein fremdes Profil schreibt Tilda.",
          "Tilda antwortet nicht.",
          "Sie blockiert das Profil."
        ]
      }
    ],
    "miniQuestion": {
      "question": "Du willst ein Foto von einer anderen Person posten. Was machst du?",
      "answers": [
        "Ich frage vorher.",
        "Ich poste es sofort.",
        "Ich markiere die Person einfach."
      ],
      "correct": 0,
      "explanation": "Du fragst vorher. Andere Personen entscheiden über ihre Bilder mit."
    },
    "einfachQuiz": [
      10,
      11,
      2
    ]
  },
  {
    "id": "youtube",
    "title": "Videos suchen und ansehen",
    "icon": "video",
    "desc": "Videos, Werbung und Pausen prüfen",
    "transfer": "Achte heute bei einem Video darauf: Ist das Werbung?",
    "selfAssessment": {
      "schluessel": "Wie sicher fühlst du dich beim Schauen auf YouTube?",
      "question": "Wie sicher fühlst du dich beim Schauen in der Video-App?",
      "pictogram": "pikto-video",
      "options": [
        "Noch nicht so sicher",
        "Ein bisschen sicher",
        "Schon ziemlich sicher"
      ]
    },
    "learningGoals": [
      "Woran du erkennst, ob ein Video stimmt",
      "Woran du Werbung in Videos erkennst",
      "Wie du Pausen machst und gesund bleibst"
    ],
    "lessons": [
      {
        "title": "Start",
        "module": "Start",
        "icon": "help",
        "text": [
          {
            "text": "Stell dir vor: Ein Video in einer Video-App erzählt etwas sehr Überraschendes.",
            "pictogram": "pikto-help"
          },
          {
            "text": "Stimmt das? Das lernst du hier."
          }
        ],
        "pictogram": "pikto-help"
      },
      {
        "title": "Videos prüfen",
        "examples": ["Ein Video sagt: Mit diesem Trick bist du schnell reich.", "Ein Video sagt: Dieses Wasser macht jede Krankheit gesund."],
        "module": "Videos",
        "icon": "help",
        "text": [
          {
            "text": "Nicht jedes Video ist wahr.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Manche Videos übertreiben oder lügen.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Du glaubst nicht alles sofort.",
            "pictogram": "pikto-location"
          }
        ],
        "practice": {
          "question": "Ein Video sagt: Dieser Tee heilt Rücken-Schmerzen in 3 Tagen. Du hast oft Rücken-Schmerzen. Was machst du?",
          "schluessel": "Was ist eine gute Regel für YouTube?",
          "pictogram": "pikto-video",
          "answers": [
            "Ich bestelle den Tee. Probieren kostet ja nicht viel.",
            "Ich glaube das nicht sofort.",
            "Ich frage meine Ärztin nach dem Tee."
          ],
          "correctIndex": 1,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            "Das Video will den Tee verkaufen. Darum verspricht es viel. Ein Video allein ist kein Beweis.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Das ist eine gute Prüfung. Deine Ärztin kennt dich und deine Schmerzen."
          ],
          "feedbackCorrect": "Das Video will etwas verkaufen. Ein Video allein ist kein Beweis.",
          "remember": "Ich glaube nicht alles sofort."
        },
        "pictogram": "pikto-screen"
      },
      {
        "title": "Werbung erkennen",
        "examples": ["Eine Frau zeigt im Video eine Creme. Unter dem Video steht: Werbung.", "Ein Mann sagt im Video: Kauf das jetzt. Nur heute ist es billiger."],
        "module": "Werbung",
        "icon": "warning",
        "text": [
          {
            "text": "In vielen Videos gibt es Werbung.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Werbung will: Du sollst etwas kaufen.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Du kaufst nicht sofort.",
            "pictogram": "pikto-location"
          }
        ],
        "practice": {
          "question": "Eine Person zeigt in ihrem Video einen Mixer. Sie sagt: Den Link findest du unter dem Video. Mit meinem Code sparst du 10 Euro. Was machst du?",
          "schluessel": "Woran erkennst du Werbung in Videos?",
          "pictogram": "pikto-video",
          "answers": [
            "Ich kaufe nicht sofort. Ich überlege: Brauche ich den Mixer?",
            "Ich kaufe den Mixer gleich. Der Code spart Geld.",
            "Ich kaufe nicht sofort. Ich vergleiche erst die Preise."
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            null,
            "Das ist Werbung. Der Video-Macher bekommt oft Geld dafür. Werbung kann wie ein normales Video aussehen. Kauf nicht sofort.",
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Dann siehst du: Ist der Preis wirklich gut? Du entscheidest in Ruhe."
          ],
          "feedbackCorrect": "Das ist Werbung. Der Video-Macher bekommt oft Geld dafür. Du entscheidest in Ruhe.",
          "remember": "Ich kaufe nichts sofort aus einem Video."
        },
        "pictogram": "pikto-no"
      },
      {
        "title": "Autoplay und Zeit",
        "module": "Pausen",
        "icon": "stop",
        "text": [
          {
            "text": "Die Video-App spielt oft automatisch das nächste Video ab.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Du merkst: Ich schaue schon lange.",
            "pictogram": "pikto-pause"
          },
          {
            "text": "Du darfst stoppen und Pause machen.",
            "pictogram": "pikto-no"
          }
        ],
        "practice": {
          "question": "Du willst vor dem Schlafen nur noch 1 Video sehen. Wenn Autoplay an ist, startet danach oft gleich das nächste Video. Was machst du?",
          "schluessel": "Autoplay startet oft neue Videos. Was ist wichtig?",
          "pictogram": "pikto-video",
          "answers": [
            "Ich schaue weiter. Bis ich müde bin.",
            "Ich lege das Handy nach dem Video weg.",
            "Ich schalte Autoplay aus."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            "Dann läuft ein Video nach dem anderen. Du darfst das Video stoppen. Du musst nicht weiter schauen.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            "Auch so bestimmst du das Ende selbst. Das Handy liegt weg. Du hast Ruhe.",
            null
          ],
          "feedbackCorrect": "Autoplay heißt: Das nächste Video startet von allein. Ohne Autoplay bestimmst du das Ende.",
          "remember": "Ich darf Videos stoppen."
        },
        "pictogram": "pikto-pause"
      },
      {
        "title": "Gefährliche Mutproben",
        "warning": "Manche Videos zeigen gefährliche Mutproben. Mach das nicht nach. Deine Gesundheit ist wichtiger.",
        "module": "Gefahr",
        "icon": "warning",
        "text": [
          {
            "text": "Manche Videos zeigen gefährliche Mutproben.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Du musst das nicht nachmachen.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Deine Gesundheit ist wichtiger.",
            "pictogram": "pikto-no"
          }
        ],
        "practice": {
          "question": "Ein Video zeigt: Menschen springen von einer Brücke in den Fluss. Dein Kollege sagt: Das machen wir am Wochenende auch. Was machst du?",
          "schluessel": "Ein Video zeigt eine gefährliche Mutprobe. Was ist besser?",
          "pictogram": "pikto-video",
          "answers": [
            "Ich sage Nein. Ich springe nicht.",
            "Ich springe mit. Im Video ist ja nichts passiert.",
            "Ich sage Nein. Ich schlage etwas anderes vor."
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            null,
            "Das Video zeigt nur die guten Sprünge. Unter Wasser können Steine sein. Du musst nicht mitmachen.",
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Dann macht ihr trotzdem etwas zusammen. Aber ohne Gefahr."
          ],
          "feedbackCorrect": "Du musst nicht mitmachen. Deine Gesundheit ist wichtiger als ein Video.",
          "remember": "Ich mache gefährliche Dinge nicht nach."
        },
        "pictogram": "pikto-no"
      },
      {
        "title": "Videos, die Angst machen",
        "warning": "Manche Videos machen Angst. Du darfst das Video stoppen. Sprich mit einer vertrauten Person.",
        "module": "Gefühle",
        "icon": "help",
        "text": [
          {
            "text": "Manche Videos machen Angst oder Stress.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Du darfst das Video stoppen.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Du kannst mit einer vertrauten Person darüber sprechen.",
            "pictogram": "pikto-feel"
          }
        ],
        "practice": {
          "question": "Du schaust ein Video über einen Unfall. Dein Herz klopft schnell. Du fühlst dich schlecht. Was machst du?",
          "schluessel": "Ein Video macht dir Angst. Was ist besser?",
          "pictogram": "pikto-video",
          "answers": [
            "Ich schaue zu Ende. Ich will das Ende wissen.",
            "Ich stoppe das Video.",
            "Ich stoppe das Video. Ich rede mit jemandem darüber."
          ],
          "correctIndex": 1,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            "Du musst kein Video zu Ende schauen. Dein Körper zeigt dir: Das ist zu viel. Du darfst stoppen.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Das Video ist aus. Und Reden tut gut. Du bist mit der Angst nicht allein."
          ],
          "feedbackCorrect": "Dein Körper zeigt dir: Das ist zu viel. Du darfst jedes Video stoppen.",
          "remember": "Ich bin mit meiner Angst nicht allein."
        },
        "pictogram": "pikto-feel"
      },
      {
        "title": "Kommentare",
        "module": "Kommentare",
        "icon": "message",
        "text": [
          {
            "text": "Kommentare können nett sein.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Kommentare können auch verletzen.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Du musst nicht lesen oder antworten.",
            "pictogram": "pikto-location"
          }
        ],
        "remember": "Ich muss nicht auf Kommentare reagieren.",
        "pictogram": "pikto-message"
      },
      {
        "title": "Nicht jedes Video ist echt",
        "module": "KI",
        "icon": "warning",
        "text": [
          {
            "text": "Manche Videos sind mit KI gemacht.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "KI ist ein Computer-Programm.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Sie sehen echt aus. Aber sie sind gefälscht.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Auch bekannte Menschen werden gefälscht.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Mehr dazu lernst du im Thema: Informationen und Bilder prüfen.",
            "pictogram": "pikto-fake"
          }
        ],
        "remember": "Auch Videos können gefälscht sein.",
        "pictogram": "pikto-ki"
      },
      {
        "title": "Was kann ich tun?",
        "module": "Handlungsplan",
        "icon": "help",
        "text": [
          {
            "text": "Ein Video macht dir Angst oder drängt dich.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Du machst Stopp.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Du zeigst das Video einer vertrauten Person.",
            "pictogram": "pikto-photo"
          }
        ],
        "bullets": [
          {
            "text": "Video stoppen.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Nicht nachmachen.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Pause machen.",
            "pictogram": "pikto-pause"
          },
          {
            "text": "Unterstützung holen.",
            "pictogram": "pikto-help"
          }
        ],
        "warning": "Manche Videos zeigen gefährliche Mutproben. Nachmachen kann dir schaden.",
        "success": "Video stoppen und Pause machen schützt dich vor Gefahr.",
        "practice": {
          "question": "Ein Video sagt: Mach diese Mutprobe nach. Film dich dabei. Schick das Video an 5 Freunde. Viele haben schon mitgemacht. Was machst du?",
          "schluessel": "Ein Video zeigt eine gefährliche Mutprobe. Was machst du?",
          "pictogram": "pikto-photo",
          "answers": [
            "Ich stoppe das Video. Ich mache es nicht nach.",
            "Viele machen mit. Also probiere ich es auch aus.",
            "Ich mache nicht mit. Ich melde das Video in der Video-App."
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            null,
            "Viele Aufrufe heißen nicht: Das ist sicher. Das Video drängt dich. Stoppe es lieber.",
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Du machst nicht mit. Und der Dienst kann das Video prüfen."
          ],
          "feedbackCorrect": "Viele Aufrufe heißen nicht: Das ist sicher. Du musst nicht mitmachen.",
          "remember": "Ich mache gefährliche Videos nicht nach."
        },
        "remember": "Bei Angst stoppe ich das Video. Ich hole Hilfe.",
        "pictogram": "pikto-help"
      },
      {
        "title": "Das merke ich mir",
        "module": "Zusammenfassung",
        "icon": "remember",
        "text": [
          {
            "text": "Das sind die wichtigsten Regeln aus diesem Thema.",
            "pictogram": "pikto-done"
          }
        ],
        "bullets": [
          {
            "text": "Videos prüfen.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Werbung erkennen.",
            "pictogram": "pikto-done"
          },
          {
            "text": "Nicht jedes Video ist echt.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Pausen machen.",
            "pictogram": "pikto-pause"
          },
          {
            "text": "Gefährliche Dinge nicht nachmachen.",
            "pictogram": "pikto-no"
          }
        ],
        "pictogram": "pikto-done"
      }
    ],
    "quizQuestions": [
      {
        "nachFehler": true,
        "hinweis": "Reich werden mit einem Mittel. Klingt das echt?",
        "question": "Ein Video sagt: Mit diesem Mittel wirst du schnell reich. Unter dem Video steht ein Link zum Kaufen. Was machst du?",
        "pictogram": "pikto-video",
        "answers": [
          "Sofort glauben und gleich kaufen.",
          "Erst prüfen und nicht sofort kaufen.",
          "Das Video an Freunde schicken."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Viele Videos wollen etwas verkaufen. Kauf nicht sofort.",
          null,
          "Dann glauben es noch mehr Menschen. Prüfe es erst."
        ],
        "feedbackCorrect": "Viele Videos wollen dir etwas verkaufen. Darum prüfst du erst. Und du kaufst nicht sofort.",
        "schluessel": "Ein Video verspricht: Dieses Mittel macht dich reich. Was ist besser?",
        "id": "youtube/quiz/reich-mittel"
      },
      {
        "nachFehler": true,
        "hinweis": "Am Video steht: Anzeige. Was heißt das?",
        "question": "Eine Person im Video lobt ein Produkt. Am Video steht: Anzeige. Darunter steht ein Link zum Kaufen. Was ist das?",
        "pictogram": "pikto-video",
        "answers": [
          "Werbung.",
          "Ein normales Video.",
          "Eine Nachrichten-Sendung."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "Am Video steht: Anzeige. Das zeigt dir: Das ist Werbung.",
          "Die Person im Video macht Werbung für ein Produkt. Das ist keine Nachrichten-Sendung."
        ],
        "feedbackCorrect": "Das Wort Anzeige zeigt dir: Das ist Werbung.",
        "schluessel": "Eine YouTuberin lobt ein Produkt. Darunter steht ein Link zum Kaufen. Was ist das?"
      },
      {
        "nachFehler": true,
        "hinweis": "Überlege: Wer kann sich dabei verletzen?",
        "question": "Freunde sagen: Alle machen diese Mutprobe. Was machst du?",
        "pictogram": "pikto-video",
        "answers": [
          "Ich mache nicht mit.",
          "Ich mache mit.",
          "Ich mache nur ein bisschen mit."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "Das kann gefährlich sein. Du entscheidest selbst.",
          "Auch ein bisschen kann gefährlich sein."
        ],
        "feedbackCorrect": "Eine Mutprobe kann gefährlich sein. Du entscheidest selbst. Du musst nicht mitmachen."
      },
      {
        "nachFehler": true,
        "hinweis": "Frag dich: Wolltest du wirklich so lange schauen?",
        "question": "Du wolltest 1 Video sehen. Jetzt ist 1 Stunde vorbei. Was machst du?",
        "pictogram": "pikto-video",
        "answers": [
          "Ich schaue einfach weiter.",
          "Ich schaue noch eine Stunde.",
          "Ich mache eine Pause."
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Das nächste Video startet oft von allein. Die Pause musst du selbst machen.",
          "Dann schaust du noch länger. Du kannst jederzeit Pause machen.",
          null
        ],
        "feedbackCorrect": "Das nächste Video startet oft von allein. So vergeht schnell viel Zeit. Du bestimmst, wann Schluss ist."
      },
      {
        "nachFehler": true,
        "hinweis": "Mit wem kannst du über deine Angst reden?",
        "question": "Nach einem Video kannst du nicht einschlafen. Was hilft dir?",
        "pictogram": "pikto-video",
        "answers": [
          "Noch mehr davon schauen.",
          "Das Handy unter das Kissen legen.",
          "Mit einer vertrauten Person reden."
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Das macht es schlimmer. Rede lieber mit jemandem.",
          "Die Bilder sind trotzdem noch im Kopf. Rede lieber mit jemandem.",
          null
        ],
        "feedbackCorrect": "Reden hilft. Dann wird die Angst oft kleiner."
      },
      {
        "nachFehler": true,
        "hinweis": "Überraschend heißt nicht immer wahr. Was hilft dir?",
        "question": "Ein Video sagt etwas Überraschendes. Was machst du?",
        "pictogram": "pikto-video",
        "answers": [
          "Ich glaube es sofort. Es klingt gut.",
          "Ich prüfe es an einer zweiten Stelle.",
          "Ich zähle die Likes unter dem Video."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Das ist zu schnell. Prüfe es an einer zweiten Stelle.",
          null,
          "Viele Likes machen nichts wahr."
        ],
        "feedbackCorrect": "Ein Video kann falsch sein. Darum prüfst du wichtige Sachen an einer zweiten Stelle."
      },
      {
        "nachFehler": true,
        "hinweis": "Überlege: Warum bezahlt jemand für Werbung?",
        "question": "Was macht Werbung oft?",
        "pictogram": "pikto-video",
        "answers": [
          "Sie hilft mir beim Sparen.",
          "Sie will: Ich soll etwas kaufen.",
          "Sie sagt immer die Wahrheit."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Werbung will dir vor allem etwas verkaufen.",
          null,
          "Werbung zeigt nur die guten Seiten."
        ],
        "feedbackCorrect": "Werbung will oft verkaufen. Darum zeigt sie meist nur die guten Seiten."
      },
      {
        "nachFehler": true,
        "hinweis": "Frag dich: Wie fühlt sich dein Kopf nach 3 Stunden Videos an?",
        "question": "Warum sind Pausen wichtig?",
        "pictogram": "pikto-clock",
        "answers": [
          "Damit es mir gut geht.",
          "Damit Videos schneller werden.",
          "Damit der Akku voll bleibt."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "Pausen verändern die Videos nicht.",
          "Beim Akku geht es nicht um dich. Pausen sind für dich."
        ],
        "feedbackCorrect": "Pausen sind für dich da. In der Pause ruhst du dich aus."
      },
      {
        "nachFehler": true,
        "hinweis": "Du bist nicht allein. Wer kann dir helfen?",
        "question": "Was machst du bei verletzenden Kommentaren?",
        "pictogram": "pikto-video",
        "answers": [
          "Zurück beleidigen.",
          "Alle Kommentare lesen.",
          "Nicht allein bleiben."
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Zurück beleidigen hilft nicht.",
          "Immer wieder lesen tut weh. Hol dir lieber Hilfe.",
          null
        ],
        "feedbackCorrect": "Verletzende Kommentare tun weh. Du musst das nicht allein aushalten. Darum holst du dir Hilfe."
      },
      {
        "nachFehler": true,
        "hinweis": "Denk an die Regel aus diesem Thema. Wer bestimmt das Ende?",
        "schluessel": "Was ist eine gute YouTube-Regel?",
        "question": "Welche Regel hilft dir beim Videoschauen?",
        "pictogram": "pikto-video",
        "answers": [
          "Weiter schauen ist Pflicht.",
          "Stoppen ist erlaubt.",
          "Jedes Video zu Ende schauen."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Weiter schauen ist keine Pflicht.",
          null,
          "Du darfst jederzeit aufhören. Auch mittendrin."
        ],
        "feedbackCorrect": "Du bestimmst die Zeit selbst. Stoppen ist erlaubt."
      }
    ],
    "helpQuestions": [
      "Ist das Werbung?",
      "Ist das wirklich wahr?",
      "Tut mir das Video gut?",
      "Brauche ich eine Pause?"
    ],
    "memoryRules": [
      "Ich glaube nicht alles sofort.",
      "Ich kaufe nichts sofort aus einem Video.",
      "Ich mache gefährliche Dinge nicht nach.",
      "Ich darf Videos stoppen."
    ],
    "qrLink": "index.html#thema-youtube",
    "qrShortLink": "index.html#thema-youtube:kurz",
    "qrQuizLink": "index.html#thema-youtube:quiz",
    "qrMemoryLink": "index.html#thema-youtube:merk",
    "einfachLessons": [
      {
        "title": "Videos prüfen",
        "module": "Einfach",
        "pictogram": "pikto-screen",
        "icon": "understand",
        "text": [
          "Du schaust Videos in der Video-App.",
          "Manche Videos stimmen nicht.",
          "Du fragst dich: Stimmt das wirklich?",
          "Du schaust auf einen anderen Kanal.",
          "Oder du fragst eine vertraute Person."
        ],
        "remember": "Prüfe das Video: Stimmt es?",
        "vorbildWer": "Alex",
        "vorbild": [
          "Ein Video sagt: Morgen gibt es kein Wasser.",
          "Alex glaubt das nicht sofort.",
          "Er schaut auf einer anderen Seite nach."
        ]
      },
      {
        "title": "Werbung erkennen",
        "module": "Einfach",
        "pictogram": "pikto-no",
        "icon": "warning",
        "text": [
          "Manchmal kommt Werbung im Video.",
          "Werbung will: Du sollst etwas kaufen.",
          "Du musst nichts kaufen.",
          "Du kannst Werbung überspringen.",
          "Du tippst nicht auf Werbung."
        ],
        "remember": "Werbung nicht antippen.",
        "vorbildWer": "Tilda",
        "vorbild": [
          "Im Video kommt Werbung für Schuhe.",
          "Tilda muss nichts kaufen.",
          "Sie überspringt die Werbung."
        ]
      },
      {
        "title": "Pausen machen",
        "module": "Einfach",
        "pictogram": "pikto-pause",
        "icon": "stop",
        "text": [
          "Du schaust Videos in der Video-App.",
          "Autoplay heißt: Videos laufen automatisch weiter.",
          "Wenn Autoplay an ist, startet oft gleich das nächste Video.",
          "Du kannst Autoplay ausschalten.",
          "Du entscheidest selbst: Wann machst du Pause?",
          "Vielleicht bist du müde. Vielleicht hast du etwas anderes vor.",
          "Ein Timer kann dir dabei helfen. Du musst ihn nicht benutzen."
        ],
        "remember": "Ich entscheide, wann ich Pause mache. Ein Timer kann mir helfen.",
        "vorbildWer": "Alex",
        "vorbild": [
          "Alex schaut Videos in der Video-App.",
          "Er merkt: Er ist müde.",
          "Er schaltet Autoplay aus. Dann startet kein nächstes Video von allein.",
          "Dann macht er Pause."
        ]
      }
    ],
    "miniQuestion": {
      "question": "Du prüfst ein Video. Was hilft dir?",
      "answers": [
        "Quelle und Inhalt ansehen.",
        "Nur die Farbe ansehen.",
        "Nur die Länge ansehen."
      ],
      "correct": 0,
      "explanation": "Quelle und Inhalt helfen dir. Nicht jedes Video ist richtig."
    },
    "einfachQuiz": [
      5,
      1,
      3
    ]
  },
  {
    "id": "snapchat",
    "title": "Private Bilder und Nachrichten",
    "icon": "message",
    "desc": "Wer sieht dein Foto oder deinen Standort? Was tust du bei Druck?",
    "transfer": "Prüfe heute im Bild-Chat: Wer kann deinen Standort sehen?",
    "selfAssessment": {
      "schluessel": "Was weißt du schon über Snapchat?",
      "question": "Was weißt du schon über den Bild-Chat?",
      "pictogram": "pikto-photo",
      "options": [
        "Noch nicht so viel",
        "Ein bisschen",
        "Schon einiges"
      ]
    },
    "learningGoals": [
      "Was mit kurzen Foto-Nachrichten passiert, nachdem du sie sendest",
      "Warum du deinen Standort schützt",
      "Was du tust, wenn jemand Stress macht"
    ],
    "lessons": [
      {
        "title": "Start",
        "module": "Start",
        "icon": "photo",
        "text": [
          {
            "text": "Stell dir vor: Jemand im Bild-Chat will ein Foto von dir.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Du willst das nicht."
          },
          {
            "text": "Was machst du? Das lernst du hier."
          }
        ],
        "pictogram": "pikto-photo"
      },
      {
        "title": "Bilder verschwinden nicht immer",
        "examples": ["Du schickst ein lustiges Bild. Es verschwindet nach 10 Sekunden. Dein Freund hat es vorher gespeichert.", "Du schickst ein Bild an eine Person. Später ist das Bild in einer Gruppe."],
        "module": "Bilder",
        "icon": "photo",
        "text": [
          {
            "text": "Du sendest ein Bild.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Es ist nur kurz zu sehen.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Trotzdem kann jemand das Bild speichern.",
            "pictogram": "pikto-photo"
          }
        ],
        "warning": "Jemand kann dein Bild speichern. Auch bei kurzer Zeit. Sende nur Bilder für alle Augen.",
        "practice": {
          "question": "Du hast ein Foto von deinem Ausweis. Ein Freund schreibt: Schick es mir kurz als Foto im Chat. Ich will dein altes Foto sehen. Was machst du?",
          "schluessel": "Du schickst ein Bild über Snapchat. Was ist wichtig?",
          "pictogram": "pikto-photo",
          "answers": [
            "Ich schicke es nicht.",
            "Ich schicke es. Das Foto im Chat ist ja gleich wieder weg.",
            "Ich zeige ihm den Ausweis beim nächsten Treffen."
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            null,
            "Er kann ein Bildschirm-Foto machen. Dann ist dein Ausweis gespeichert. Mit einem Ausweis-Foto kann jemand Schaden machen.",
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Dann sieht er das Foto. Aber er hat kein Bild davon."
          ],
          "feedbackCorrect": "Auch ein Foto im Chat kann gespeichert werden. Ein Ausweis-Foto gehört nicht in einen Chat.",
          "remember": "Ich sende nur Bilder, die sicher sind."
        },
        "pictogram": "pikto-photo"
      },
      {
        "title": "Bild vom Bildschirm",
        "module": "Bilder",
        "icon": "photo",
        "text": [
          {
            "text": "Jemand kann ein Bild vom Bildschirm machen.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "So kann jemand dein Bild speichern.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "So kann jemand dein Bild weiter-schicken.",
            "pictogram": "pikto-photo"
          }
        ],
        "remember": "Ich denke vor dem Senden nach.",
        "pictogram": "pikto-photo"
      },
      {
        "title": "Sehr private Bilder",
        "module": "Private Bilder",
        "icon": "lock",
        "text": [
          {
            "text": "Manche Bilder sind sehr privat.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Niemand darf dich zu solchen Bildern drängen.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Du darfst Nein sagen.",
            "pictogram": "pikto-no"
          }
        ],
        "warning": "Niemand darf dich zu privaten Bildern drängen. Du darfst immer Nein sagen. Jemand drängt dich? Dann hol dir Hilfe.",
        "practice": {
          "question": "Jemand schreibt dir: Schick mir ein sehr privates Bild. Sonst erzähle ich allen etwas Schlechtes über dich. Was machst du?",
          "schluessel": "Jemand drängt dich, ein sehr privates Bild zu schicken. Was ist besser?",
          "pictogram": "pikto-photo",
          "answers": [
            "Ich schicke ein Bild. Dann lässt die Person mich in Ruhe.",
            "Ich schicke kein Bild. Ich hole mir Hilfe.",
            "Ich schicke kein Bild."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            "Die Person droht dir. Mit dem Bild kann sie noch mehr Druck machen. Schick lieber kein Bild.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            "Du musst das nicht allein lösen. So eine Drohung ist verboten.",
            null
          ],
          "feedbackCorrect": "Das ist eine Drohung. Niemand darf dich so drängen. Mach ein Bildschirm-Foto von der Nachricht. Das ist dein Beweis.",
          "remember": "Ich schicke keine privaten Bilder unter Stress."
        },
        "pictogram": "pikto-photo"
      },
      {
        "title": "Standort",
        "module": "Standort",
        "icon": "data",
        "text": [
          {
            "text": "Eine Standort-Karte kann zeigen, wo du bist.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Andere können deinen Ort sehen.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Das kann unsicher sein.",
            "pictogram": "pikto-ask"
          }
        ],
        "practice": {
          "question": "Du triffst dich heute mit einer Freundin in der Stadt. Sie fragt: Wo bist du gerade? Was machst du?",
          "schluessel": "Die Standort-Funktion zeigt deinen Ort. Was ist besser?",
          "pictogram": "pikto-location",
          "answers": [
            "Ich schalte den Standort für alle an. Dann sieht sie mich.",
            "Ich rufe sie kurz an.",
            "Ich schreibe ihr: Ich bin am Bahnhof."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            "Dann sehen alle Kontakte deinen Ort. Nicht nur deine Freundin. Schreib ihr lieber selbst.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            "Auch so weiß nur deine Freundin, wo du bist.",
            null
          ],
          "feedbackCorrect": "So weiß nur deine Freundin, wo du bist. Du bestimmst selbst: Wer erfährt meinen Ort?",
          "remember": "Ich teile meinen Standort nicht einfach."
        },
        "pictogram": "pikto-location"
      },
      {
        "title": "Kontakte",
        "module": "Kontakte",
        "icon": "help",
        "text": [
          {
            "text": "Nicht jeder Kontakt ist vertraut.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Fremde Personen können schreiben.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Du musst nicht antworten.",
            "pictogram": "pikto-location"
          }
        ],
        "practice": {
          "question": "Der Bild-Chat schlägt dir eine Person vor: Lina. Ihr habt 3 gemeinsame Freunde. Lina schickt dir eine Anfrage. Du kennst sie nicht. Was machst du?",
          "schluessel": "Eine neue Person will dich adden. Du kennst sie nicht. Was ist besser?",
          "pictogram": "pikto-photo",
          "answers": [
            "Ich nehme die Anfrage nicht an.",
            "Ich nehme an. Der Bild-Chat schlägt sie ja vor.",
            "Ich frage erst einen gemeinsamen Freund nach Lina."
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            null,
            "Der Bild-Chat schlägt viele Menschen vor. Das heißt nicht: Du kennst sie. Du weißt nicht, wer Lina ist.",
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Dann weißt du mehr über Lina. Die Anfrage kann so lange warten."
          ],
          "feedbackCorrect": "Du kennst Lina nicht. Ein Vorschlag vom Bild-Chat sagt wenig. Du musst niemanden annehmen.",
          "remember": "Ich prüfe, wer mir schreibt."
        },
        "pictogram": "pikto-message"
      },
      {
        "title": "Stress erkennen",
        "examples": ["Jemand schreibt: Schick mir ein Bild. Sag es niemandem.", "Jemand schreibt: Schick mir ein Bild. Sonst bin ich nicht mehr dein Freund."],
        "module": "Stress",
        "icon": "warning",
        "text": [
          {
            "text": "Jemand sagt: Schick das Bild, aber sag es niemandem.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Das ist Stress und ein Warnzeichen.",
            "pictogram": "pikto-feel"
          },
          {
            "text": "Du darfst Nein sagen und Hilfe holen.",
            "pictogram": "pikto-help"
          }
        ],
        "practice": {
          "question": "Ein Freund schreibt: Schick mir ein Bild. Sonst bin ich nicht mehr dein Freund. Sag es niemandem. Was machst du?",
          "schluessel": "Eine Nachricht macht dir Stress und fordert Geheimhaltung. Was ist das?",
          "pictogram": "pikto-key",
          "answers": [
            "Ich schicke das Bild. Ich will den Freund nicht verlieren.",
            "Ich schicke kein Bild.",
            "Ich schicke kein Bild. Ich erzähle es jemandem."
          ],
          "correctIndex": 1,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            "Ein echter Freund droht nicht. Und er verlangt kein Geheimnis. Stress und Geheimhaltung sind Warnzeichen.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Du musst kein Geheimnis daraus machen. Reden hilft bei Stress."
          ],
          "feedbackCorrect": "Stress und Geheimhaltung sind Warnzeichen. Ein echter Freund droht dir nicht.",
          "remember": "Stress ist ein Warnzeichen."
        },
        "pictogram": "pikto-feel"
      },
      {
        "title": "Was kann ich tun?",
        "module": "Handlungsplan",
        "icon": "help",
        "text": [
          {
            "text": "Eine Nachricht macht dir Stress.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Du sendest kein Bild.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Du zeigst die Nachricht einer vertrauten Person.",
            "pictogram": "pikto-message"
          }
        ],
        "bullets": [
          {
            "text": "Nein sagen.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Kein Bild senden.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Nachricht zeigen.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Unterstützung holen.",
            "pictogram": "pikto-help"
          }
        ],
        "warning": "Du hast ein Bild gesendet? Dann kannst du es nicht mehr zurückholen.",
        "success": "Nein sagen ist immer richtig. Auch bei Stress.",
        "practice": {
          "question": "Eine Person schreibt dir jeden Tag: Schick mir endlich ein Bild. Du hast schon Nein gesagt. Was machst du?",
          "schluessel": "Eine Person will unbedingt ein Bild von dir. Was machst du?",
          "pictogram": "pikto-photo",
          "answers": [
            "Ich schicke ein Bild. Dann hört die Person endlich auf.",
            "Ich blockiere die Person.",
            "Ich zeige die Nachrichten jemandem. Dann blockiere ich sie."
          ],
          "correctIndex": 1,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            "Ein gesendetes Bild bekommst du nicht zurück. Und die Person will dann oft noch mehr.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Zu zweit sieht man mehr. Danach kann dir die Person nicht mehr schreiben."
          ],
          "feedbackCorrect": "Du hast Nein gesagt. Das reicht. Nach dem Blockieren kann dir die Person nicht mehr schreiben.",
          "remember": "Ich schicke kein Bild. Ich darf Hilfe holen."
        },
        "remember": "Kein Bild unter Stress. Ich sage Nein.",
        "pictogram": "pikto-help"
      },
      {
        "title": "Das merke ich mir",
        "module": "Zusammenfassung",
        "icon": "remember",
        "text": [
          {
            "text": "Das sind die wichtigsten Regeln aus diesem Thema.",
            "pictogram": "pikto-done"
          }
        ],
        "bullets": [
          {
            "text": "Bilder können gespeichert werden.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Standort schützen.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Kontakte prüfen.",
            "pictogram": "pikto-done"
          },
          {
            "text": "Bei Stress Hilfe holen.",
            "pictogram": "pikto-feel"
          }
        ],
        "pictogram": "pikto-done"
      }
    ],
    "quizQuestions": [
      {
        "nachFehler": true,
        "hinweis": "Andere sehen das Foto 10 Sekunden lang. Was können sie in der Zeit tun?",
        "question": "Du hast ein Foto geschickt. Nach 10 Sekunden siehst du es nicht mehr. Ist das Foto dann überall weg?",
        "pictogram": "pikto-photo",
        "answers": [
          "Ja. Es ist dann überall gelöscht.",
          "Ja. Nach einer Woche ist es weg.",
          "Nein. Es kann gespeichert sein."
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Andere können es vorher speichern.",
          "Es geht nicht um die Zeit. Andere können es speichern.",
          null
        ],
        "feedbackCorrect": "Ein Foto im Chat kann gespeichert sein.",
        "schluessel": "Dein Snap ist nach 10 Sekunden weg. Ist er aus der Welt?"
      },
      {
        "nachFehler": true,
        "hinweis": "Auf der Karte ist dein Zuhause zu sehen. Wer soll das wissen?",
        "question": "Auf der Karte sehen alle Freunde dein Zuhause. Du willst deinen Standort dort nicht mehr zeigen. Was machst du?",
        "pictogram": "pikto-location",
        "answers": [
          "Ich schalte den Standort aus.",
          "Ich lasse das so.",
          "Ich sage den Freunden Bescheid."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "Dann sieht jeder Freund, wo du wohnst.",
          "Bescheid sagen ändert die Karte nicht."
        ],
        "feedbackCorrect": "So sehen deine Freunde deinen Standort nicht mehr auf der Karte.",
        "schluessel": "Auf der Karte sehen alle Freunde dein Zuhause. Was machst du?"
      },
      {
        "nachFehler": true,
        "hinweis": "Überlege: Muss man etwas beweisen, damit jemand einen mag?",
        "question": "Jemand sagt: Wenn du mich magst, schick mir das Bild. Du willst kein Bild schicken. Was machst du?",
        "pictogram": "pikto-photo",
        "answers": [
          "Ich sage nein und erzähle es jemandem.",
          "Ich schicke das Bild. Ich mag die Person.",
          "Ich schicke lieber ein anderes Bild."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "Das ist Stress. Sag nein und hol dir Hilfe.",
          "Auch ein anderes Bild ist eine Antwort auf Stress."
        ],
        "feedbackCorrect": "Du darfst Nein sagen. Du musst kein Bild schicken.",
        "schluessel": "Jemand sagt: Wenn du mich magst, schick mir das Bild. Was machst du?"
      },
      {
        "nachFehler": true,
        "hinweis": "Du kennst die Person nicht. Was darfst du dann tun?",
        "schluessel": "Eine Person schickt dir viele Snaps. Du kennst sie nicht. Was machst du?",
        "question": "Eine Person schickt dir viele kurze Foto-Nachrichten. Du kennst sie nicht. Was machst du?",
        "pictogram": "pikto-person",
        "answers": [
          "Ich schicke zurück.",
          "Ich blockiere die Person.",
          "Ich schaue mir alle kurzen Foto-Nachrichten an."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Du weißt nicht, wer das ist. Schick nichts zurück.",
          null,
          "Anschauen bringt dir nichts. Blockiere lieber."
        ],
        "feedbackCorrect": "Du weißt nicht, wer die Person ist. Nach dem Blockieren kann sie dir keine kurzen Foto-Nachrichten mehr schicken."
      },
      {
        "nachFehler": true,
        "hinweis": "Sag es niemandem. Das ist ein bekanntes Muster. Welches?",
        "question": "Eine Nachricht sagt: Schick ein Bild, aber sag es niemandem. Was ist das?",
        "pictogram": "pikto-photo",
        "answers": [
          "Kein Problem.",
          "Ein Spaß.",
          "Warnzeichen."
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Stress und Geheimhaltung sind Warnzeichen.",
          "Ein Spaß braucht kein Geheimnis.",
          null
        ],
        "feedbackCorrect": "Die Person will: Niemand soll davon wissen. Das ist ein Warnzeichen. Du darfst die Nachricht trotzdem einer vertrauten Person zeigen."
      },
      {
        "nachFehler": true,
        "hinweis": "Frag dich: Woher weiß die Karte, wo du bist?",
        "schluessel": "Snapchat zeigt deinen Ort auf einer Karte. Was ist sicherer?",
        "question": "Die Karte im Bild-Chat zeigt deinen Ort. Was ist sicherer?",
        "pictogram": "pikto-location",
        "answers": [
          "Die Karte für alle anlassen.",
          "Die Karte ausschalten.",
          "Nur einen Freund sehen lassen."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Dann sieht jeder, wo du bist.",
          null,
          "Das ist besser als für alle. Aber auch ein Freund kann es weitererzählen. Am sichersten ist: Karte aus."
        ],
        "feedbackCorrect": "Dann zeigt die Karte deinen Ort nicht. Aber: Auch ein Bild kann den Ort zeigen."
      },
      {
        "nachFehler": true,
        "hinweis": "Bei Stress hast du immer ein Wort. Welches Wort ist das?",
        "question": "Was darfst du bei Stress sagen?",
        "pictogram": "pikto-warning",
        "answers": [
          "Immer Ja.",
          "Nein.",
          "Erst mal nichts sagen."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Du musst nicht immer Ja sagen.",
          null,
          "Schweigen hilft oft nicht. Die Person macht weiter Stress. Sag lieber klar Nein."
        ],
        "feedbackCorrect": "Du darfst Nein sagen. Ein klares Nein schützt dich."
      },
      {
        "nachFehler": true,
        "hinweis": "Überlege: Was passiert, wenn du ein Bild vom Bildschirm machst?",
        "question": "Du machst ein Bild vom Bildschirm. Was hast du dann?",
        "pictogram": "pikto-photo",
        "answers": [
          "Ein Video von allem auf dem Bildschirm.",
          "Eine gelöschte Nachricht.",
          "Ein Bild von allem auf dem Bildschirm."
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Ein Bild vom Bildschirm ist ein Foto, kein Video.",
          "Nichts wird gelöscht. Du hast ein Foto gemacht.",
          null
        ],
        "feedbackCorrect": "Du hast ein Foto vom Bildschirm. So kann man auch kurze Foto-Nachrichten speichern."
      },
      {
        "nachFehler": true,
        "hinweis": "Bei Unbekannten hilft immer der gleiche erste Schritt.",
        "question": "Was machst du bei komischen Kontakten?",
        "pictogram": "pikto-photo",
        "answers": [
          "Prüfen.",
          "Private Bilder senden.",
          "Sofort zurückschreiben."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "Private Bilder gehören nicht an Fremde.",
          "Eine Antwort zeigt: Hier liest jemand. Prüfe lieber erst."
        ],
        "feedbackCorrect": "Ein komischer Kontakt kann gefälscht sein. Darum prüfst du ihn zuerst."
      },
      {
        "nachFehler": true,
        "hinweis": "Was gesendet ist, kannst du nicht zurückholen.",
        "schluessel": "Was ist eine gute Snapchat-Regel?",
        "question": "Welche Regel hilft bei privaten Bildern?",
        "pictogram": "pikto-photo",
        "answers": [
          "Erst denken. Dann senden.",
          "Schnell schicken.",
          "Alles wieder löschen."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "Schnell schicken kann Probleme machen.",
          "Löschen kommt zu spät. Denk lieber vorher nach."
        ],
        "feedbackCorrect": "Andere können ein Foto speichern. Darum denkst du zuerst nach. Dann sendest du."
      }
    ],
    "helpQuestions": [
      "Kann jemand das speichern?",
      "Muss ich meinen Standort zeigen?",
      "Macht jemand Stress?",
      "Kenne ich diese Person?"
    ],
    "memoryRules": [
      "Bilder können gespeichert werden.",
      "Ich schütze meinen Standort.",
      "Ich prüfe Kontakte.",
      "Ich sage Nein bei Stress."
    ],
    "qrLink": "index.html#thema-snapchat",
    "qrShortLink": "index.html#thema-snapchat:kurz",
    "qrQuizLink": "index.html#thema-snapchat:quiz",
    "qrMemoryLink": "index.html#thema-snapchat:merk",
    "einfachLessons": [
      {
        "title": "Bilder verschwinden nicht wirklich",
        "module": "Einfach",
        "pictogram": "pikto-photo",
        "icon": "photo",
        "text": [
          "Du sendest ein Bild im Bild-Chat.",
          "Das Bild verschwindet nach kurzer Zeit.",
          "Aber andere können es speichern.",
          "Sie machen ein Bildschirm-Foto.",
          "Das Bild ist dann für immer da.",
          "Dürfen alle das Bild sehen? Nur dann schickst du es."
        ],
        "remember": "Bilder verschwinden nicht wirklich.",
        "vorbildWer": "Tilda",
        "vorbild": [
          "Tilda will ein Bild schicken.",
          "Sie fragt sich: Dürfen alle das Bild sehen?",
          "Ja.",
          "Dann schickt sie es."
        ]
      },
      {
        "title": "Dein Standort",
        "module": "Einfach",
        "pictogram": "pikto-location",
        "icon": "warning",
        "text": [
          "Die App kann deinen Standort zeigen.",
          "Andere sehen dann, wo du bist.",
          "Das ist gefährlich.",
          "Du schaltest den Standort aus.",
          "Du willst das mit jemandem zusammen einstellen? Das geht auch."
        ],
        "remember": "Standort ausschalten.",
        "vorbildWer": "Alex",
        "vorbild": [
          "Die Karte zeigt, wo Alex gerade ist.",
          "Alex schaltet den Standort aus.",
          "Jetzt sieht niemand mehr seinen Ort."
        ]
      },
      {
        "title": "Niemand darf dich zwingen",
        "module": "Einfach",
        "pictogram": "pikto-no",
        "icon": "stop",
        "text": [
          "Jemand macht dir Stress.",
          "Die Person sagt: Schick mir ein Bild!",
          "Du willst das nicht.",
          "Du musst das nicht machen.",
          "Du sagst nein.",
          "Du kannst die Person blockieren.",
          "Du willst mit jemandem darüber sprechen? Das tut gut."
        ],
        "remember": "Du darfst nein sagen.",
        "vorbildWer": "Tilda",
        "vorbild": [
          "Jemand schreibt Tilda: Schick mir ein Bild von dir.",
          "Tilda will das nicht.",
          "Sie sagt Nein.",
          "Sie blockiert die Person.",
          "Später erzählt sie es Alex."
        ]
      }
    ],
    "miniQuestion": {
      "question": "Sind kurze Foto-Nachrichten immer sicher weg?",
      "answers": [
        "Nein, sie können gespeichert werden.",
        "Ja, immer.",
        "Nur bei Freunden."
      ],
      "correct": 0,
      "explanation": "Kurze Foto-Nachrichten können gespeichert werden, zum Beispiel durch Screenshots."
    },
    "einfachQuiz": [
      0,
      1,
      2
    ]
  },
  {
    "id": "tiktok",
    "title": "Kurze Videos und Empfehlungen",
    "icon": "video",
    "desc": "Trends, Videos, Nachrichten und Pausen",
    "transfer": "Achte heute auf die Zeit. Wie lange schaust du Videos? Mach dann eine Pause.",
    "selfAssessment": {
      "schluessel": "Wie sicher fühlst du dich bei TikTok?",
      "question": "Wie sicher fühlst du dich in der Video-App?",
      "pictogram": "pikto-video",
      "options": [
        "Noch nicht so sicher",
        "Ein bisschen sicher",
        "Schon ziemlich sicher"
      ]
    },
    "learningGoals": [
      "Warum dir eine App Videos vorschlägt",
      "Was du bei Nachrichten und Kontakten beachtest",
      "Wie du beim Anschauen Pausen machst"
    ],
    "lessons": [
      {
        "title": "Start",
        "module": "Start",
        "icon": "help",
        "text": [
          {
            "text": "Stell dir vor: In der App für kurze Videos machen viele einen gefährlichen Trend nach.",
            "pictogram": "pikto-help"
          },
          {
            "text": "Musst du mitmachen? Das lernst du hier."
          }
        ],
        "pictogram": "pikto-help"
      },
      {
        "title": "Trends",
        "module": "Trends",
        "icon": "help",
        "text": [
          {
            "text": "Viele Menschen machen bei Trends mit.",
            "pictogram": "pikto-screen"
          },
          {
            "text": "Manche Trends sind lustig.",
            "pictogram": "pikto-screen"
          },
          {
            "text": "Manche Trends sind gefährlich.",
            "pictogram": "pikto-screen"
          }
        ],
        "practice": {
          "question": "In der App für kurze Videos tanzen gerade viele zu einem Lied. Du hast Lust mitzumachen. Was überlegst du?",
          "schluessel": "Ein Trend wirkt gefährlich. Was ist besser?",
          "pictogram": "pikto-video",
          "answers": [
            "Ich mache lieber nie bei Trends mit. Alle Trends sind gefährlich.",
            "Ist der Trend gefährlich? Nein. Dann mache ich mit.",
            "Ich mache sofort mit. Trends sind immer harmlos."
          ],
          "correctIndex": 1,
          "feedbackWrong": [
            "Nicht alle Trends sind gefährlich. Manche sind einfach lustig. Du prüfst: Kann ich mich verletzen?",
            null,
            "Manche Trends sind gefährlich. Schau erst hin: Kann ich mich verletzen?"
          ],
          "feedbackCorrect": "Tanzen ist nicht gefährlich. Du prüfst erst. Dann entscheidest du selbst.",
          "remember": "Ich mache gefährliche Trends nicht nach."
        },
        "pictogram": "pikto-screen"
      },
      {
        "title": "Gefährliche Trends erkennen",
        "examples": ["Ein Trend sagt: Halte die Luft lange an. Das ist gefährlich.", "Ein Trend sagt: Iss ganz scharfe Chips. Das kann weh tun."],
        "warning": "Manche Trends sind gefährlich. Ein Trend kann weh tun? Dann mach nicht mit. Deine Gesundheit ist wichtiger.",
        "module": "Trends",
        "icon": "warning",
        "text": [
          {
            "text": "Ein Trend sieht gefährlich aus.",
            "pictogram": "pikto-screen"
          },
          {
            "text": "Oder ein Trend tut weh.",
            "pictogram": "pikto-screen"
          },
          {
            "text": "Du machst nicht mit.",
            "pictogram": "pikto-no"
          }
        ],
        "remember": "Ich muss nicht bei jedem Trend mitmachen.",
        "pictogram": "pikto-screen"
      },
      {
        "title": "Ähnliche Videos",
        "module": "Algorithmus",
        "icon": "data",
        "text": [
          {
            "text": "Viele Video-Apps merken, was du anschaust.",
            "pictogram": "pikto-screen"
          },
          {
            "text": "Dann kann die App dir ähnliche Videos vorschlagen.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "So kannst du schnell lange schauen.",
            "pictogram": "pikto-screen"
          }
        ],
        "practice": {
          "question": "Du hast ein paar traurige Videos angeschaut. Jetzt zeigt die Video-App dir fast nur noch traurige Videos. Das tut dir nicht gut. Was machst du?",
          "schluessel": "Du schaust schon sehr lange TikTok. Was ist wichtig?",
          "pictogram": "pikto-clock",
          "answers": [
            "Ich mache eine Pause von den kurzen Videos.",
            "Ich schaue weiter. Die Video-App zeigt eben, was zu mir passt.",
            "Ich suche selbst nach anderen Videos."
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            null,
            "Langes Zuschauen kann die Vorschläge beeinflussen. Gut für dich ist das nicht immer.",
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Auch so bestimmst du selbst. Du suchst aus, nicht die Video-App."
          ],
          "feedbackCorrect": "Die Videos tun dir nicht gut. Dann darfst du Pause machen. Langes Zuschauen kann die Vorschläge beeinflussen.",
          "remember": "Etwas tut mir nicht gut? Dann mache ich Pause."
        },
        "pictogram": "pikto-screen"
      },
      {
        "title": "Private Nachrichten",
        "examples": ["Eine fremde Person schreibt: Ich mag deine Videos. Gib mir deine Telefon-Nummer.", "Eine fremde Person schreibt: Ich schicke dir Geld. Du schickst mir ein Foto."],
        "warning": "Fremde können dir schreiben. Sie fragen nach Adresse, Fotos oder Daten. Gib solche Daten nicht weiter.",
        "module": "Nachrichten",
        "icon": "message",
        "text": [
          {
            "text": "Fremde Personen können dir schreiben.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Sie können nach Adresse, Fotos oder anderen Daten fragen.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Du gibst solche Daten nicht weiter.",
            "pictogram": "pikto-no"
          }
        ],
        "practice": {
          "question": "Eine fremde Person schreibt dir: Ich mag deine Videos. Ich will dich als Model. Schick mir deinen Namen und deine Telefon-Nummer. Was machst du?",
          "schluessel": "Eine fremde Person fragt nach deiner Adresse. Was ist besser?",
          "pictogram": "pikto-house",
          "answers": [
            "Ich schicke nur meine Telefon-Nummer. Den Namen nicht.",
            "Ich schicke nichts. Ich melde das Profil in der Video-App.",
            "Ich schicke nichts."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            "Auch die Telefon-Nummer ist privat. Die Person kann dich dann immer wieder anrufen.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            "Deine Daten bleiben bei dir. Und der Dienst kann das Profil prüfen.",
            null
          ],
          "feedbackCorrect": "Du kennst die Person nicht. Dein Name und deine Telefon-Nummer sind privat.",
          "remember": "Ich schütze meine privaten Daten."
        },
        "pictogram": "pikto-message"
      },
      {
        "title": "Videos posten",
        "module": "Videos",
        "icon": "photo",
        "text": [
          {
            "text": "Andere können dein Video sehen und speichern.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Du prüfst das Video vorher.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Du postest nichts, was dir später schadet.",
            "pictogram": "pikto-no"
          }
        ],
        "practice": {
          "question": "Du filmst dich in deinem Zimmer beim Singen. Im Hintergrund hängt ein Brief vom Amt an der Wand. Man kann ihn lesen. Was machst du?",
          "schluessel": "Du willst ein Video posten. Was ist wichtig?",
          "pictogram": "pikto-video",
          "answers": [
            "Ich nehme den Brief ab. Dann filme ich noch einmal.",
            "Ich poste das Video so. Niemand schaut auf die Wand.",
            "Ich stelle mich vor eine andere Wand."
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            null,
            "Andere können das Video anhalten. Dann lesen sie den Brief. Darauf stehen dein Name und deine Adresse.",
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Dann ist der Brief nicht mehr im Bild."
          ],
          "feedbackCorrect": "Jetzt sieht niemand den Brief. Andere können ein Video anhalten und alles genau ansehen.",
          "remember": "Ich prüfe Videos vor dem Posten."
        },
        "pictogram": "pikto-screen"
      },
      {
        "title": "Kommentare",
        "module": "Kommentare",
        "icon": "message",
        "text": [
          {
            "text": "Kommentare können nett sein.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Kommentare können verletzend sein.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Du musst nicht antworten.",
            "pictogram": "pikto-location"
          }
        ],
        "practice": {
          "question": "Unter deinem Tanz-Video schreiben 3 Personen: Du kannst gar nicht tanzen. Hör auf damit. Das macht dich traurig. Was machst du?",
          "schluessel": "Kommentare unter deinem Video sind verletzend. Was ist besser?",
          "pictogram": "pikto-video",
          "answers": [
            "Ich halte das aus. Ich sage nichts.",
            "Ich melde die Kommentare in der Video-App.",
            "Ich hole mir Unterstützung. Ich rede mit jemandem."
          ],
          "correctIndex": 1,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            "Du musst verletzende Kommentare nicht allein aushalten. Du kannst sie melden. Oder mit jemandem reden.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Das ist Unterstützung. Reden tut gut. Danach entscheidest du in Ruhe."
          ],
          "feedbackCorrect": "Der Dienst kann gemeldete Kommentare prüfen. Dein Video darf bleiben. Du hast nichts falsch gemacht.",
          "remember": "Ich hole Unterstützung bei verletzenden Kommentaren."
        },
        "pictogram": "pikto-message"
      },
      {
        "title": "Gefühle und Pausen",
        "module": "Gefühle",
        "icon": "help",
        "text": [
          {
            "text": "Manche Videos machen traurig, wütend oder nervös.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Du darfst die Video-App schließen.",
            "pictogram": "pikto-feel"
          },
          {
            "text": "Du kannst mit jemandem über deine Gefühle sprechen.",
            "pictogram": "pikto-feel"
          }
        ],
        "remember": "Ich darf die Video-App schließen.",
        "pictogram": "pikto-feel"
      },
      {
        "title": "Nicht jedes Video ist echt",
        "module": "KI",
        "icon": "warning",
        "text": [
          {
            "text": "Manche Videos sind mit KI gemacht.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "KI ist ein Computer-Programm.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Sie sehen echt aus. Aber sie sind gefälscht.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Auch Stimmen und Gesichter können gefälscht sein.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Mehr dazu lernst du im Thema: Informationen und Bilder prüfen.",
            "pictogram": "pikto-fake"
          }
        ],
        "remember": "Auch Videos können gefälscht sein.",
        "pictogram": "pikto-ki"
      },
      {
        "title": "Was kann ich tun?",
        "module": "Handlungsplan",
        "icon": "help",
        "text": [
          {
            "text": "Gefährlicher Trend, komischer Kommentar oder Stress?",
            "pictogram": "pikto-feel"
          },
          {
            "text": "Du machst Stopp.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Du zeigst die Nachricht oder das Video einer vertrauten Person.",
            "pictogram": "pikto-photo"
          }
        ],
        "bullets": [
          {
            "text": "Nicht nachmachen.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Keine privaten Daten senden.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Pause machen.",
            "pictogram": "pikto-pause"
          },
          {
            "text": "Unterstützung holen.",
            "pictogram": "pikto-help"
          }
        ],
        "warning": "Viele Menschen machen bei einem Trend mit? Trotzdem kann der Trend gefährlich sein.",
        "success": "Pause machen und nicht nachmachen schützt dich.",
        "practice": {
          "question": "Unter deinem Video schreibt jemand: Du hast ein Handy gewonnen. Schick mir sofort deine Adresse. In 1 Stunde ist der Gewinn weg. Was machst du?",
          "schluessel": "Ein Kommentar drängt dich: Schick private Daten. Was machst du?",
          "pictogram": "pikto-data",
          "answers": [
            "Ich sende die Adresse schnell. Sonst ist der Gewinn weg.",
            "Ich sende keine Daten.",
            "Ich sende keine Daten. Ich melde den Kommentar."
          ],
          "correctIndex": 1,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            "Die Eile ist Absicht. Du sollst nicht nachdenken. Bei einem echten Gewinn hast du Zeit.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Deine Daten bleiben bei dir. Und der Dienst kann den Kommentar prüfen."
          ],
          "feedbackCorrect": "Die Eile ist Absicht. Private Daten sendest du nicht unter Stress.",
          "remember": "Private Daten sende ich nie unter Stress."
        },
        "remember": "Ich mache Pause. Ich hole Unterstützung.",
        "pictogram": "pikto-help"
      },
      {
        "title": "Das merke ich mir",
        "module": "Zusammenfassung",
        "icon": "remember",
        "text": [
          {
            "text": "Das sind die wichtigsten Regeln aus diesem Thema.",
            "pictogram": "pikto-done"
          }
        ],
        "bullets": [
          {
            "text": "Gefährliche Trends nicht nachmachen.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Pausen machen.",
            "pictogram": "pikto-pause"
          },
          {
            "text": "Private Daten schützen.",
            "pictogram": "pikto-data"
          },
          {
            "text": "Videos vor dem Posten prüfen.",
            "pictogram": "pikto-photo"
          }
        ],
        "pictogram": "pikto-done"
      }
    ],
    "quizQuestions": [
      {
        "nachFehler": true,
        "hinweis": "Luft anhalten kann gefährlich werden. Was heißt das für dich?",
        "question": "Bei einer Challenge sollst du die Luft anhalten. Was machst du?",
        "pictogram": "pikto-video",
        "answers": [
          "Ich probiere es.",
          "Ich mache nicht mit.",
          "Ich filme jemand anderen dabei."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Das ist gefährlich. Mach da nicht mit.",
          null,
          "Dann ist die andere Person in Gefahr."
        ],
        "feedbackCorrect": "Solche Challenges können sehr gefährlich sein."
      },
      {
        "nachFehler": true,
        "hinweis": "Frag dich: Wer bestimmt, wann du aufhörst?",
        "question": "Es ist spät. Du bist müde. Du willst jetzt aufhören. Das nächste Video startet von allein. Was machst du?",
        "pictogram": "pikto-clock",
        "answers": [
          "Ich schaue weiter.",
          "Ich lege das Handy weg.",
          "Ich schaue noch drei Videos."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Dann wird es sehr spät. Du bestimmst, wann Schluss ist.",
          null,
          "Nach drei kommen wieder neue. Leg das Handy lieber weg."
        ],
        "feedbackCorrect": "Du bestimmst, wann Schluss ist.",
        "schluessel": "Es ist spät. Das nächste Video startet von allein. Was machst du?"
      },
      {
        "nachFehler": true,
        "hinweis": "Ein Geschenk klingt nett. Aber wofür braucht die Person deine Adresse?",
        "question": "Eine fremde Person will dir ein Geschenk schicken. Du kennst die Person nicht. Sie fragt nach deiner Adresse. Was machst du?",
        "pictogram": "pikto-house",
        "answers": [
          "Ich schreibe die Adresse nicht.",
          "Ich schreibe meine Adresse.",
          "Ich schreibe nur meine Straße."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "So kommen Fremde an deine Adresse.",
          "Auch die Straße zeigt, wo du wohnst."
        ],
        "feedbackCorrect": "Mit deiner Adresse findet die Person deine Wohnung. Darum gibst du sie einer fremden Person nicht.",
        "schluessel": "Jemand will dir ein Geschenk schicken. Die Person fragt nach deiner Adresse. Was machst du?"
      },
      {
        "nachFehler": true,
        "hinweis": "Auf dem Schild steht dein Straßen-Name. Wer soll den lesen?",
        "question": "In deinem Video sieht man das Straßen-Schild. Was machst du?",
        "pictogram": "pikto-video",
        "answers": [
          "Ich poste es so.",
          "Ich mache das Video dunkler.",
          "Ich nehme das Video neu auf."
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Am Schild sieht man, wo du wohnst.",
          "Das Schild ist trotzdem zu lesen. Nimm das Video neu auf.",
          null
        ],
        "feedbackCorrect": "Das Schild verrät, wo du wohnst."
      },
      {
        "nachFehler": true,
        "hinweis": "Du musst Gemeines nicht stehen lassen. Was kannst du in der App tun?",
        "question": "Unter deinem Video macht sich jemand über dich lustig. Was tust du?",
        "pictogram": "pikto-video",
        "answers": [
          "Ich lese den Kommentar immer wieder.",
          "Ich schreibe etwas Gemeines zurück.",
          "Ich melde den Kommentar."
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Das tut dir nicht gut. Melde den Kommentar lieber.",
          "Dann wird der Streit größer. Melde den Kommentar.",
          null
        ],
        "feedbackCorrect": "Melden ist erlaubt. Der Dienst kann den Kommentar dann prüfen."
      },
      {
        "nachFehler": true,
        "hinweis": "Überlege: Warum zeigt die Video-App dir immer ähnliche Videos?",
        "schluessel": "Was macht TikTok mit ähnlichen Videos?",
        "question": "Warum siehst du ähnliche Videos?",
        "pictogram": "pikto-video",
        "answers": [
          "Es zeigt oft mehr davon.",
          "Es stoppt immer sofort.",
          "Es zeigt danach ganz andere Videos."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "Die Video-App stoppt nicht von allein.",
          "Meist kommt mehr vom Gleichen."
        ],
        "feedbackCorrect": "Die App kann merken, welche Videos du anschaust. Darum schlägt sie dir oft ähnliche Videos vor."
      },
      {
        "nachFehler": true,
        "hinweis": "Bei Trends hilft der gleiche Schritt wie überall.",
        "question": "Was schützt dich bei Trends?",
        "pictogram": "pikto-video",
        "answers": [
          "Immer mitmachen.",
          "Mitmachen. Freunde schauen ja zu.",
          "Vorher prüfen."
        ],
        "correctIndex": 2,
        "feedbackWrong": [
          "Du musst nicht mitmachen.",
          "Zuschauer machen den Trend nicht sicher.",
          null
        ],
        "feedbackCorrect": "Manche Trends sind gefährlich. Darum prüfst du vorher."
      },
      {
        "nachFehler": true,
        "hinweis": "Frag dich: Wem gehören deine Daten?",
        "question": "Was schützt private Daten?",
        "pictogram": "pikto-data",
        "answers": [
          "Allen schicken.",
          "Nicht an Fremde senden.",
          "In das Video schreiben."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Fremde sollen private Daten nicht bekommen.",
          null,
          "Im Video sehen es noch mehr Menschen."
        ],
        "feedbackCorrect": "Fremde können deine Daten weitergeben. Darum sendest du sie nicht an Fremde."
      },
      {
        "nachFehler": true,
        "hinweis": "Du bestimmst, wann Schluss ist. Was kannst du dafür tun?",
        "schluessel": "Was darfst du bei TikTok machen?",
        "question": "Was darfst du beim Videoschauen machen?",
        "pictogram": "pikto-video",
        "answers": [
          "Die Video-App schließen.",
          "Nie Pause machen.",
          "Warten, bis die Videos aufhören."
        ],
        "correctIndex": 0,
        "feedbackWrong": [
          null,
          "Pausen sind erlaubt.",
          "Die Videos hören nicht von allein auf."
        ],
        "feedbackCorrect": "Du bestimmst selbst: Jetzt ist Schluss. Die Videos hören nicht von allein auf. Darum schließt du die Video-App selbst."
      },
      {
        "nachFehler": true,
        "hinweis": "Ein Video im Netz erreicht sofort viele Menschen.",
        "schluessel": "Was ist eine gute TikTok-Regel?",
        "question": "Welche Regel hilft dir bei kurzen Videos?",
        "pictogram": "pikto-video",
        "answers": [
          "Sofort posten.",
          "Erst prüfen.",
          "Posten und später löschen."
        ],
        "correctIndex": 1,
        "feedbackWrong": [
          "Sofort posten kann schaden.",
          null,
          "Löschen kommt zu spät. Andere haben es schon gesehen."
        ],
        "feedbackCorrect": "Andere sehen ein Video schnell. Löschen kommt oft zu spät. Darum prüfst du zuerst."
      }
    ],
    "helpQuestions": [
      "Ist der Trend sicher?",
      "Tut mir das Video gut?",
      "Will jemand private Daten?",
      "Muss ich eine Pause machen?"
    ],
    "memoryRules": [
      "Ich mache gefährliche Trends nicht nach.",
      "Ich mache Pausen.",
      "Ich schütze private Daten.",
      "Ich prüfe Videos vor dem Posten.",
      "Nicht jedes Video ist echt."
    ],
    "qrLink": "index.html#thema-tiktok",
    "qrShortLink": "index.html#thema-tiktok:kurz",
    "qrQuizLink": "index.html#thema-tiktok:quiz",
    "qrMemoryLink": "index.html#thema-tiktok:merk",
    "einfachLessons": [
      {
        "title": "Was du bei TikTok siehst",
        "anzeigeTitel": "Warum du diese Videos siehst",
        "module": "Einfach",
        "pictogram": "pikto-screen",
        "icon": "understand",
        "text": [
          "Die Video-App zeigt dir viele Videos.",
          "Die App kann zum Beispiel merken: Das schaust du oft an.",
          "Die App zeigt dir immer mehr davon.",
          "Dann siehst du oft das Gleiche.",
          "Schau auch andere Kanäle an.",
          "Manche Videos zeigen gefährliche Trends.",
          "Du musst nicht mitmachen."
        ],
        "remember": "Die App zeigt dir eine Auswahl.",
        "vorbildWer": "Alex",
        "vorbild": [
          "In der App für kurze Videos springen viele von einer Mauer.",
          "Das ist gefährlich.",
          "Alex macht das nicht nach.",
          "Er schaut ein anderes Video."
        ]
      },
      {
        "title": "Nachrichten auf TikTok",
        "anzeigeTitel": "Nachrichten in der Video-App",
        "module": "Einfach",
        "pictogram": "pikto-message",
        "icon": "warning",
        "text": [
          "Jemand schreibt dir eine Nachricht.",
          "Du kennst die Person nicht.",
          "Du musst nicht antworten.",
          "Du prüfst erst: Wer schreibt? Was will die Person?",
          "Dann entscheidest du selbst.",
          "Du kannst das Profil blockieren.",
          "Du willst erst mit jemandem darüber sprechen? Das geht auch."
        ],
        "remember": "Fremdes Profil? Ich entscheide selbst. Ich darf Hilfe holen.",
        "vorbildWer": "Tilda",
        "vorbild": [
          "Eine fremde Person schreibt Tilda privat.",
          "Tilda antwortet nicht.",
          "Sie blockiert das Profil."
        ]
      },
      {
        "title": "Pause machen",
        "module": "Einfach",
        "pictogram": "pikto-pause",
        "icon": "stop",
        "text": [
          "In der App für kurze Videos kommen viele kurze Videos direkt nacheinander. Die App hört nicht von allein auf. So vergeht die Zeit oft sehr schnell.",
          "Du entscheidest selbst, wann du aufhörst.",
          "Du kannst dir ein Ziel setzen. Zum Beispiel: Ich schaue 30 Minuten.",
          "Ein Timer kann dir helfen. Du musst ihn nicht benutzen."
        ],
        "remember": "Ich entscheide, wann ich aufhöre. Ein Timer kann mir helfen.",
        "vorbildWer": "Alex",
        "vorbild": [
          "Alex will heute Abend ungefähr 30 Minuten schauen.",
          "Er stellt sich einen Timer.",
          "Der Timer klingelt.",
          "Alex legt das Handy weg."
        ]
      }
    ],
    "miniQuestion": {
      "question": "Was machst du bei gefährlichen Trends?",
      "answers": [
        "Nicht mitmachen.",
        "Sofort mitmachen.",
        "Andere dazu drängen."
      ],
      "correct": 0,
      "explanation": "Gefährliche Trends machst du nicht mit. Du darfst Hilfe holen."
    },
    "einfachQuiz": [
      0,
      2,
      1
    ]
  },
  {
    "id": "hilfe",
    "title": "Probleme lösen und Hilfe finden",
    "icon": "help",
    "desc": "Erst stoppen. Dann selbst nachsehen oder Hilfe holen.",
    "transfer": "Überlege heute: Wer hilft dir bei einem Handy-Problem? Und wer hilft dir bei Angst oder Druck? Das kann auch dieselbe Person sein. Du kannst die Nummern im Handy speichern.",
    "selfAssessment": {
      "question": "Etwas passiert im Internet. Hast du einen Plan?",
      "pictogram": "pikto-help",
      "options": [
        "Noch nicht so genau",
        "Ein bisschen",
        "Schon ziemlich gut"
      ]
    },
    "vorhersage": {
      "situation": {
        "leicht": "An einem Tag passieren dir 2 Dinge. Am Morgen macht dein Handy keinen Ton mehr. Du hast den Wecker nicht gehört. Am Abend schreibt dir ein Bekannter: Antworte sofort. Und sag keinem etwas davon.",
        "einfach": "An einem Tag passieren dir 2 Dinge. Am Morgen macht dein Handy keinen Ton mehr, und du hast deshalb den Wecker nicht gehört. Am Abend schreibt dir ein Bekannter: Antworte sofort. Und sag keinem etwas davon.",
        "standard": "An einem einzigen Tag passieren dir 2 Dinge: Morgens bleibt dein Handy stumm, und du verschläfst, weil du den Wecker nicht hörst. Abends schreibt dir ein Bekannter: Antworte sofort. Und sag keinem etwas davon."
      },
      "question": {
        "leicht": "Was machst du?",
        "einfach": "Was machst du?",
        "standard": "Wie gehst du damit um?"
      },
      "options": [
        {
          "leicht": "Bei beidem frage ich sofort jemanden um Hilfe.",
          "einfach": "Bei beiden Problemen frage ich sofort jemanden um Hilfe.",
          "standard": "In beiden Fällen bitte ich sofort jemanden um Hilfe."
        },
        {
          "leicht": "Bei beidem mache ich erst Stopp.",
          "einfach": "Bei beiden Problemen mache ich erst Stopp.",
          "standard": "In beiden Fällen mache ich erst einmal Stopp."
        },
        {
          "leicht": "Beim Handy probiere ich selbst etwas. Bei der Nachricht mache ich erst Stopp.",
          "einfach": "Beim Handy probiere ich selbst etwas aus, und bei der Nachricht mache ich erst Stopp.",
          "standard": "Beim Handy probiere ich selbst etwas aus, bei der Nachricht mache ich erst einmal Stopp."
        }
      ],
      "aufloesung": {
        "leicht": "Die beiden Probleme sind verschieden. Beim Handy klappt etwas nicht. Da kannst du oft selbst etwas tun. Zum Beispiel: die Lautstärke prüfen. Bei der Nachricht macht dir jemand Druck. Da machst du erst Stopp. Und du schickst nichts. Du kommst nicht weiter? Dann holst du dir Hilfe.",
        "einfach": "Die beiden Probleme sind verschieden. Beim Handy klappt etwas nicht, und da kannst du oft selbst etwas tun, zum Beispiel die Lautstärke prüfen. Bei der Nachricht macht dir jemand Druck. Da machst du erst Stopp und schickst nichts. Wenn du nicht weiterkommst, holst du dir Hilfe.",
        "standard": "Die beiden Probleme sind verschieden. Beim Handy funktioniert etwas nicht – da kannst du oft selbst etwas tun, zum Beispiel die Lautstärke prüfen. Bei der Nachricht setzt dich jemand unter Druck: Da machst du erst einmal Stopp und schickst nichts. Kommst du nicht weiter, holst du dir Hilfe."
      },
      "pictogram": "pikto-phone"
    },
    "learningGoals": [
      "Erkennen: Was für ein Problem ist das?",
      "Sicher selbst handeln.",
      "Bei Druck oder Angst erst stoppen.",
      "Die passende Hilfe finden.",
      "Unterstützung wirklich holen.",
      "Einen Notfall erkennen."
    ],
    "lernzielStruktur": [
      {
        "id": "problemart",
        "fach": "Problemart unterscheiden: etwas klappt nicht – etwas macht Druck oder Angst – jemand ist akut in Gefahr"
      },
      {
        "id": "selbst",
        "fach": "Selbst sicher handeln: ausprobieren, noch einmal nachsehen, schließen, ignorieren, blockieren, melden"
      },
      {
        "id": "stoppen",
        "fach": "Bei Druck oder Angst stoppen: nichts vorschnell senden, zahlen oder bestätigen"
      },
      {
        "id": "unterstuetzung-waehlen",
        "fach": "Passende Unterstützung auswählen: technische Unterstützung, Vertrauensperson, Beratungsstelle"
      },
      {
        "id": "unterstuetzung-holen",
        "fach": "Unterstützung wirklich holen: Problem zeigen oder erklären, bei Bedarf eine zweite Person fragen"
      },
      {
        "id": "notfall",
        "fach": "Notfall erkennen: sofort eine Person vor Ort holen, 110 oder 112"
      }
    ],
    "lessons": [
      {
        "title": "Start",
        "module": "Start",
        "icon": "help",
        "text": [
          {
            "text": "Mit dem Handy oder im Internet klappt nicht immer alles.",
            "pictogram": "pikto-phone"
          },
          {
            "text": "Manchmal findest du eine Einstellung nicht. Manchmal macht dir eine Nachricht Druck.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Vieles kannst du selbst lösen. Bei manchem holst du dir Hilfe.",
            "pictogram": "pikto-done"
          },
          {
            "text": "Du lernst 3 Fragen. Mit den Fragen findest du deinen nächsten Schritt.",
            "pictogram": "pikto-plan"
          }
        ],
        "pictogram": "pikto-help"
      },
      {
        "title": "Probleme sind verschieden",
        "module": "Was ist los?",
        "icon": "understand",
        "ketteSchritt": 1,
        "lernziele": [
          "problemart",
          "notfall"
        ],
        "text": [
          {
            "text": "Probleme sind verschieden. Darum schaust du zuerst: Was ist los?",
            "pictogram": "pikto-search"
          },
          {
            "text": "Etwas klappt nicht. Zum Beispiel: Du findest eine Einstellung nicht. Oder dein Handy macht keinen Ton.",
            "pictogram": "pikto-phone"
          },
          {
            "text": "Etwas macht dir Druck oder Angst. Zum Beispiel: Jemand drängt dich. Oder jemand droht dir.",
            "pictogram": "pikto-warning"
          },
          {
            "text": "Jemand ist in Gefahr. Das ist ein Notfall. Dann ruf sofort 110 oder 112.",
            "pictogram": "pikto-help"
          }
        ],
        "pictogram": "pikto-search",
        "practice": {
          "nachFehler": true,
          "schluessel": "Deine Freundin Jana wohnt allein. Sie schreibt dir: Bin in der Küche gestürzt. Komme nicht mehr hoch. Mein Kopf blutet. Was ist los? Was machst du jetzt?",
          "question": "Deine Freundin Jana wohnt allein. Sie ruft dich an. Sie sagt: Ich bin in der Küche gestürzt. Ich komme nicht mehr hoch. Mein Kopf blutet. Was ist los? Was machst du jetzt?",
          "pictogram": "pikto-friend",
          "hinweis": "Überlege: Ist Jana jetzt in Gefahr?",
          "answers": [
            "Ich sage zu Jana: Ruf du schnell 112 an.",
            "Jana ist in Gefahr. Ich rufe sofort 112 an.",
            "Ich frage morgen meine Betreuerin. Sie weiß dann Rat."
          ],
          "correctIndex": 1,
          "feedbackCorrect": "Jana ist verletzt. Und sie ist allein. Jana ist in Gefahr. Das ist ein Notfall. Du sagst Jana: Ich hole Hilfe. Dann rufst du sofort 112 an. Du sagst Janas Adresse.",
          "feedbackWrong": [
            "Jana ist verletzt. Vielleicht kann sie gleich nicht mehr telefonieren. Darum rufst du selbst sofort 112 an.",
            null,
            "Morgen ist zu spät. Jana ist jetzt in Gefahr. Du rufst sofort 112 an."
          ],
          "remember": "Jemand ist in Gefahr? Dann ruf sofort 110 oder 112."
        }
      },
      {
        "title": "Druck oder Angst: erst stoppen",
        "module": "Druck oder Angst",
        "icon": "warning",
        "ketteSchritt": 2,
        "lernziele": [
          "stoppen"
        ],
        "text": [
          {
            "text": "Manchmal macht dir jemand Druck. Zum Beispiel: Mach das sofort. Oder: Erzähl es niemandem.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Oder jemand will etwas Wichtiges von dir. Zum Beispiel Geld, einen Code oder ein Foto.",
            "pictogram": "pikto-warning"
          },
          {
            "text": "Eine Nachricht macht dir Angst. Oder du hast ein komisches Gefühl im Bauch.",
            "pictogram": "pikto-feel"
          },
          {
            "text": "Das ist wichtig. Deine Gefühle sagen dir etwas.",
            "pictogram": "pikto-feel"
          },
          {
            "text": "Dann machst du erst Stopp. Du schickst nichts. Du bezahlst nichts. Du bestätigst nichts.",
            "pictogram": "pikto-pause"
          },
          {
            "text": "Mehr zu Tricks mit Geld und Codes lernst du im Thema Betrug.",
            "pictogram": "pikto-fraud"
          }
        ],
        "remember": "Meine Gefühle sind wichtig. Ich darf darüber sprechen.",
        "pictogram": "pikto-feel",
        "practice": {
          "nachFehler": true,
          "question": "Rico wohnt mit dir in der Wohn-Gruppe. Er schreibt dir: Leih mir morgen dein Fahrrad. Sag sofort Ja. Sonst bin ich sauer. Du willst morgen selbst mit dem Fahrrad fahren. Was machst du?",
          "pictogram": "pikto-message",
          "hinweis": "Überlege: Musst du sofort antworten?",
          "answers": [
            "Ich schreibe sofort Ja. Ich will keinen Ärger mit Rico.",
            "Ich antworte noch nicht. Erst überlege ich: Will ich das?",
            "Ich schreibe zurück: Dann bin ich eben auch sauer."
          ],
          "correctIndex": 1,
          "feedbackCorrect": "Rico macht dir Druck. Du darfst später antworten. Du überlegst in Ruhe. Danach entscheidest du selbst.",
          "feedbackWrong": [
            "Rico drängt dich. Unter Druck sagst du vielleicht schnell Ja. Das willst du später vielleicht nicht. Erst überlegst du in Ruhe.",
            null,
            "Dann streitet ihr vielleicht. Du darfst später antworten. Erst überlegst du in Ruhe."
          ],
          "remember": "Druck oder Angst? Dann mache ich erst Stopp."
        }
      },
      {
        "title": "Das kannst du selbst",
        "module": "Selbst handeln",
        "icon": "check",
        "ketteSchritt": 2,
        "lernziele": [
          "selbst"
        ],
        "text": [
          {
            "text": "Vieles kannst du selbst tun.",
            "pictogram": "pikto-done"
          },
          {
            "text": "Etwas klappt nicht? Probier es noch einmal. Oder sieh in den Einstellungen nach.",
            "pictogram": "pikto-phone"
          },
          {
            "text": "Ein Chat tut dir nicht gut? Dann kannst du ihn schließen. Oder du antwortest einfach nicht.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Eine Person stört dich immer wieder? Dann kannst du sie blockieren. Danach kann sie dir nicht mehr schreiben.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Etwas ist gemein oder verboten? Dann kannst du es melden. Die App prüft das dann.",
            "pictogram": "pikto-warning"
          },
          {
            "text": "Die Schritte unterscheiden sich je nach App. In den Themen kannst du üben, worauf es ankommt.",
            "pictogram": "pikto-phone"
          }
        ],
        "remember": "Vieles kann ich selbst lösen.",
        "pictogram": "pikto-done",
        "practice": {
          "nachFehler": true,
          "question": "Dein Handy macht plötzlich keinen Ton mehr. Du hörst keine Nachrichten und keine Anrufe. Was machst du zuerst?",
          "pictogram": "pikto-phone",
          "hinweis": "Überlege: Was kannst du selbst am Handy nachsehen?",
          "answers": [
            "Ich schaue zuerst in den Einstellungen nach dem Ton.",
            "Mein Handy ist kaputt. Ich kaufe mir ein neues.",
            "Ich frage eine Person. Sie kennt sich mit Handys aus.",
            "Ich warte. Vielleicht kommt der Ton von allein wieder."
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            2
          ],
          "feedbackCorrect": "Oft ist nur der Ton leise gestellt. Oder das Handy ist stumm. Das siehst du in den Einstellungen. Das kannst du selbst.",
          "feedbackWrong": [
            null,
            "Dein Handy ist wahrscheinlich nicht kaputt. Oft ist nur der Ton aus. Schau zuerst in den Einstellungen nach.",
            null,
            "Der Ton kommt meistens nicht von allein wieder. Schau in den Einstellungen nach. Das dauert nicht lange."
          ],
          "feedbackAuch": [
            null,
            null,
            "Eine Person kann dir helfen. Sie kennt sich mit Handys aus. Oft findest du den Ton aber schon selbst in den Einstellungen.",
            null
          ],
          "remember": "Vieles kann ich selbst lösen."
        }
      },
      {
        "title": "Welche Hilfe passt?",
        "module": "Unterstützung",
        "icon": "help",
        "ketteSchritt": 3,
        "lernziele": [
          "unterstuetzung-waehlen",
          "notfall"
        ],
        "text": [
          {
            "text": "Es gibt verschiedene Arten von Hilfe. Du suchst die passende aus.",
            "pictogram": "pikto-search"
          },
          {
            "text": "Du hast eine Frage zum Handy? Dann frag eine Person. Sie kennt sich mit Handys aus.",
            "pictogram": "pikto-phone"
          },
          {
            "text": "Dir macht etwas Druck oder Angst? Dann sprich mit einer Person. Du vertraust ihr.",
            "pictogram": "pikto-ask"
          },
          {
            "text": "Es gibt auch Beratungs-Stellen. Dort kannst du anrufen oder schreiben.",
            "pictogram": "pikto-help"
          },
          {
            "text": "Du hast ein Problem mit der Bank, einem Shop oder einer App? Dafür gibt es eigene Wege. Die lernst du in den anderen Themen.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Jemand ist in Gefahr? Dann ruf sofort 110 oder 112.",
            "pictogram": "pikto-warning"
          }
        ],
        "remember": "Ich hole mir passende Hilfe.",
        "pictogram": "pikto-help",
        "practice": {
          "nachFehler": true,
          "schluessel": "Es ist Freitag. Am Abend kommt eine Nachricht von deiner Chefin. Sie schreibt: Wir müssen am Montag über deine Arbeit sprechen. Du machst dir große Sorgen. Du kannst nicht schlafen. Welche Hilfe passt jetzt?",
          "question": "Es ist Freitag. Am Abend schreibt dir deine Chefin: Jemand hat sich über dich beschwert. Wir sprechen am Montag darüber. Du weißt nicht: Was war los? Du machst dir große Sorgen. Du kannst nicht schlafen. Welche Hilfe passt jetzt?",
          "pictogram": "pikto-feel",
          "hinweis": "Überlege: Wer kann dir jetzt zuhören?",
          "answers": [
            "Ich melde mich am Montag krank. Dann muss ich nicht hin.",
            "Ich sage niemandem etwas. Ich mache mir allein Sorgen.",
            "Ich rede mit einer Person. Ich vertraue ihr."
          ],
          "correctIndex": 2,
          "feedbackCorrect": "Deine Gefühle sind wichtig. Du darfst darüber sprechen. Eine vertraute Person kann dir zuhören. Zusammen überlegt ihr: Was willst du am Montag fragen?",
          "feedbackWrong": [
            "Du weißt noch nicht: Was war los? Eine vertraute Person kann dir jetzt zuhören. Zusammen überlegt ihr: Was willst du am Montag fragen?",
            "Du musst mit deinen Sorgen nicht allein bleiben. Eine vertraute Person kann dir zuhören. Zusammen überlegt ihr: Was willst du am Montag fragen?",
            null
          ],
          "remember": "Meine Gefühle sind wichtig. Ich darf darüber sprechen."
        }
      },
      {
        "title": "Unterstützung wirklich holen",
        "module": "Unterstützung",
        "icon": "message",
        "ketteSchritt": 3,
        "lernziele": [
          "unterstuetzung-holen"
        ],
        "text": [
          {
            "text": "Du fragst eine Person. Zeig ihr das Problem auf deinem Handy. Oder erzähl kurz: Das ist passiert.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Sag auch: Das habe ich schon ausprobiert.",
            "pictogram": "pikto-done"
          },
          {
            "text": "Die Person kann nicht helfen? Oder sie ist nicht da? Zum Beispiel am Wochenende. Dann fragst du eine andere Person.",
            "pictogram": "pikto-people"
          },
          {
            "text": "Hilfe holen ist keine Schwäche.",
            "pictogram": "pikto-help"
          },
          {
            "text": "Du willst eine gemeine Nachricht zeigen? Dann mach vorher ein Bild vom Bildschirm.",
            "pictogram": "pikto-photo"
          }
        ],
        "pictogram": "pikto-people",
        "practice": {
          "nachFehler": true,
          "question": "Deine Bus-App zeigt keine Zeiten mehr. Du hast die App schon neu gestartet. Jetzt fragst du deinen Mitbewohner Timo. Er kennt sich mit Apps aus. Was machst du?",
          "pictogram": "pikto-ask",
          "hinweis": "Überlege: Was muss Timo wissen?",
          "answers": [
            "Ich zeige Timo die App. Ich sage: Neu starten habe ich schon probiert.",
            "Ich sage nur: Mein Handy geht nicht. Timo findet den Fehler dann schon.",
            "Ich gebe Timo mein Handy. Dann gehe ich schnell in mein Zimmer."
          ],
          "correctIndex": 0,
          "feedbackCorrect": "Timo sieht das Problem gleich. Und er weiß: Das hast du schon probiert. So kann er dir schneller helfen.",
          "feedbackWrong": [
            null,
            "Dann muss Timo lange suchen. Zeig ihm die App. Und sag: Das habe ich schon probiert.",
            "Bleib lieber dabei. Dann siehst du: Das macht Timo. Und beim nächsten Mal kannst du es vielleicht selbst."
          ],
          "remember": "Ich zeige das Problem. Und ich sage: Das habe ich schon probiert."
        }
      },
      {
        "title": "Dein Hilfe-Check",
        "module": "Hilfe-Check",
        "icon": "check",
        "lernziele": [
          "problemart",
          "selbst",
          "stoppen",
          "unterstuetzung-waehlen",
          "unterstuetzung-holen",
          "notfall"
        ],
        "erinnern": true,
        "erinnernFrage": {
          "leicht": "Du kennst schon alle 3 Fragen. Weißt du sie noch? Denk kurz nach. Dann tippe auf: Zeig mir den Hilfe-Check.",
          "einfach": "Du kennst schon alle 3 Fragen. Weißt du sie noch? Überleg kurz, bevor du den Hilfe-Check aufdeckst.",
          "standard": "Alle 3 Fragen kennst du schon. Weißt du sie noch? Überleg kurz und deck dann den Hilfe-Check auf."
        },
        "erinnernKnopf": {
          "leicht": "Zeig mir den Hilfe-Check",
          "einfach": "Zeig mir den Hilfe-Check",
          "standard": "Hilfe-Check aufdecken"
        },
        "text": [
          {
            "text": "Das ist dein Hilfe-Check:",
            "pictogram": "pikto-plan"
          }
        ],
        "bullets": [
          {
            "text": "Was ist los?",
            "pictogram": "pikto-search"
          },
          {
            "text": "Was kann ich selbst tun?",
            "pictogram": "pikto-done"
          },
          {
            "text": "Welche Hilfe passt?",
            "pictogram": "pikto-help"
          }
        ],
        "pictogram": "pikto-plan"
      },
      {
        "title": "Das merke ich mir",
        "module": "Zusammenfassung",
        "icon": "remember",
        "mitPlan": true,
        "erinnernFrage": {
          "leicht": "Was weißt du noch? Wie geht dein Hilfe-Check? Denk kurz nach. Dann tippe auf: Zeig mir den Hilfe-Check.",
          "einfach": "Was weißt du noch aus diesem Thema, und wie geht dein Hilfe-Check? Überleg kurz, bevor du ihn aufdeckst.",
          "standard": "Was ist dir aus diesem Thema geblieben – und wie geht dein Hilfe-Check? Überleg kurz und deck ihn dann auf."
        },
        "erinnernKnopf": {
          "leicht": "Zeig mir den Hilfe-Check",
          "einfach": "Zeig mir den Hilfe-Check",
          "standard": "Hilfe-Check aufdecken"
        },
        "text": [
          {
            "text": "Das sind die wichtigsten Regeln aus diesem Thema.",
            "pictogram": "pikto-done"
          }
        ],
        "bullets": [],
        "pictogram": "pikto-done"
      }
    ],
    "quizQuestions": [
      {
        "nachFehler": true,
        "question": "Du willst in der Wetter-App nachsehen: Regnet es heute? Aber die App bewegt sich nicht mehr. Du tippst. Nichts passiert. Was machst du zuerst?",
        "pictogram": "pikto-screen",
        "hinweis": "Überlege: Was kannst du selbst mit der App machen?",
        "answers": [
          "Ich schließe die App. Dann öffne ich sie noch einmal.",
          "Ich lösche alle Apps. Dann ist das Handy wieder frei.",
          "Ich tippe ganz fest und ganz oft auf den Bildschirm."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Eine App hängt manchmal. Dann schließt du sie. Und du öffnest sie neu. Das klappt oft. Das kannst du selbst.",
        "feedbackWrong": [
          null,
          "Dann sind alle deine Apps weg. Das ist nicht nötig. Schließ nur diese eine App. Und öffne sie neu.",
          "Fest tippen hilft nicht. Die App hängt. Schließ die App. Und öffne sie neu."
        ],
        "remember": "Vieles kann ich selbst lösen."
      },
      {
        "nachFehler": true,
        "question": "Du schaust Nachrichten auf dem Handy. Ein Video zeigt einen schweren Unfall. Die Feuerwehr ist schon da. Das Video macht dir Angst. Was ist los? Was passt jetzt?",
        "pictogram": "pikto-video",
        "hinweis": "Überlege: Bist du in Gefahr? Oder macht dir etwas Angst?",
        "answers": [
          "Das ist ein Notfall. Ich rufe sofort 112 an.",
          "Ich schaue noch mehr Videos. Ich will alles genau wissen.",
          "Ich mache das Video aus. Ich rede mit jemandem darüber."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Das Video macht dir Angst. Dann hörst du auf zu schauen. Reden hilft oft. Du bist mit der Angst nicht allein.",
        "feedbackWrong": [
          "Die Feuerwehr ist schon da. Und du bist nicht in Gefahr. Aber das Video macht dir Angst. Mach es aus. Und rede mit jemandem darüber.",
          "Mehr Videos machen die Angst oft größer. Mach das Video aus. Und rede mit jemandem darüber.",
          null
        ],
        "remember": "Druck oder Angst? Dann mache ich erst Stopp."
      },
      {
        "nachFehler": true,
        "question": "Du rufst deine Oma an. Du hörst sie gut. Aber Oma sagt: Hallo? Ich höre dich nicht. Was machst du zuerst?",
        "pictogram": "pikto-phone",
        "hinweis": "Überlege: Wer hört wen nicht? Was kannst du an deinem Handy nachsehen?",
        "answers": [
          "Ich rufe ganz laut ins Handy. Dann hört Oma mich.",
          "Ich schaue auf den Bildschirm: Ist mein Mikrofon aus?",
          "Omas Handy ist kaputt. Sie soll ein neues kaufen."
        ],
        "correctIndex": 1,
        "feedbackCorrect": "Vielleicht hast du aus Versehen das Mikrofon ausgemacht. Das siehst du auf dem Bildschirm. Das kannst du selbst ändern.",
        "feedbackWrong": [
          "Lauter rufen hilft nicht. Oma hört dich gar nicht. Vielleicht ist dein Mikrofon aus. Schau auf den Bildschirm.",
          null,
          "Du hörst Oma gut. Aber sie hört dich nicht. Das Problem ist wahrscheinlich bei dir. Schau nach: Ist dein Mikrofon aus?"
        ],
        "remember": "Vieles kann ich selbst lösen."
      },
      {
        "nachFehler": true,
        "question": "Ein fremder Mann schreibt dir jeden Tag. Du hast ihm geschrieben: Bitte schreib mir nicht mehr. Er schreibt trotzdem weiter. Was machst du jetzt?",
        "pictogram": "pikto-stranger",
        "hinweis": "Überlege: Er hört nicht auf. Was kannst du selbst am Handy machen?",
        "answers": [
          "Ich schreibe ihm zurück: Du nervst. Hör jetzt endlich auf.",
          "Ich blockiere ihn. Dann kann er mir nicht mehr schreiben.",
          "Ich zeige die Nachrichten einer Person. Ich vertraue ihr.",
          "Ich antworte ihm freundlich. Dann hört er bestimmt auf."
        ],
        "correctIndex": 1,
        "auchMoeglich": [
          2
        ],
        "feedbackCorrect": "Du hast schon Nein gesagt. Er hört nicht auf. Dann blockierst du ihn. Das kannst du selbst.",
        "feedbackWrong": [
          "Dann antwortest du ihm wieder. Er merkt: Du liest seine Nachrichten. Blockier ihn lieber.",
          null,
          null,
          "Du hast ihm schon geschrieben. Er hört trotzdem nicht auf. Noch mehr Antworten helfen nicht. Blockier ihn lieber."
        ],
        "feedbackAuch": [
          null,
          null,
          "Du zeigst die Nachrichten einer Person. Das ist gut. Du kannst ihn aber auch selbst blockieren. Dann schreibt er dir nicht mehr.",
          null
        ],
        "remember": "Vieles kann ich selbst lösen."
      },
      {
        "nachFehler": true,
        "question": "Dein Handy geht seit gestern nicht mehr ins Internet. Du hast das Handy schon neu gestartet. Es klappt immer noch nicht. Was machst du jetzt?",
        "pictogram": "pikto-globe",
        "hinweis": "Überlege: Was hast du schon probiert?",
        "answers": [
          "Ich kaufe ein neues Handy. Das alte ist bestimmt kaputt.",
          "Ich starte das Handy noch 10 Mal neu. Irgendwann klappt es.",
          "Ich frage meinen Cousin. Er kennt sich mit dem Internet aus."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Du hast schon selbst etwas probiert. Jetzt kommst du nicht weiter. Dann holst du dir Hilfe. Dein Cousin kennt sich mit dem Internet aus.",
        "feedbackWrong": [
          "Dein Handy ist wahrscheinlich nicht kaputt. Vielleicht ist nur das Internet zu Hause gestört. Frag eine Person. Sie kennt sich mit dem Internet aus.",
          "Du hast schon neu gestartet. Noch öfter neu starten hilft meistens nicht. Jetzt ist Hilfe gut. Frag eine Person. Sie kennt sich mit dem Internet aus.",
          null
        ],
        "remember": "Ich hole mir passende Hilfe."
      },
      {
        "nachFehler": true,
        "question": "In der Chat-Gruppe von deiner Arbeit ist ein Foto von dir. Darauf schläfst du in der Pause. Alle lachen darüber. Du bist traurig und wütend. Welche Hilfe passt?",
        "pictogram": "pikto-photo",
        "hinweis": "Überlege: Wer kann dir bei so etwas helfen?",
        "answers": [
          "Ich rede mit meiner Gruppen-Leiterin. Ich zeige ihr den Chat.",
          "Ich schreibe wütend in die Gruppe: Ihr seid alle total gemein.",
          "Ich sage nichts. Das war doch bestimmt nur Spaß."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Das Foto ist gemein. Das musst du nicht aushalten. Deine Gruppen-Leiterin kann helfen. Zusammen überlegt ihr: Wie kommt das Foto aus der Gruppe?",
        "feedbackWrong": [
          null,
          "Du darfst wütend sein. Aber dann gibt es vielleicht noch mehr Streit. Rede lieber mit einer Person. Du vertraust ihr.",
          "Das Foto macht dich traurig. Dann ist es für dich kein Spaß. Du musst das nicht aushalten. Rede mit einer Person. Du vertraust ihr."
        ],
        "remember": "Ich hole mir passende Hilfe."
      },
      {
        "nachFehler": true,
        "question": "Du findest die Taschenlampe auf deinem Handy nicht mehr. Du hast schon selbst gesucht. Du fragst deinen Bruder. Er sagt: Keine Ahnung. Ich habe ein anderes Handy. Was machst du jetzt?",
        "pictogram": "pikto-ask",
        "hinweis": "Überlege: Wer kann dir noch helfen?",
        "answers": [
          "Ich frage eine andere Person. Vielleicht kennt sie mein Handy.",
          "Ich gebe auf. Ohne Taschenlampe geht es auch ganz gut.",
          "Ich frage meinen Bruder immer wieder. Irgendwann weiß er es."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Dein Bruder kennt dein Handy nicht. Dann fragst du eine andere Person. Zum Beispiel im Handy-Laden. Oder eine Person mit dem gleichen Handy.",
        "feedbackWrong": [
          null,
          "Du musst nicht aufgeben. Dein Bruder kann nicht helfen. Aber eine andere Person kann es vielleicht.",
          "Dein Bruder kennt dein Handy nicht. Er weiß es auch morgen nicht. Frag lieber eine andere Person."
        ],
        "remember": "Ich hole mir passende Hilfe."
      },
      {
        "nachFehler": true,
        "schluessel": "Du machst einen Video-Anruf mit deinem Opa. Plötzlich kippt er vom Stuhl. Er sagt nichts mehr. Er bewegt sich nicht. Was machst du?",
        "question": "Du besuchst deinen Opa. Ihr schaut zusammen Fotos auf dem Handy an. Plötzlich kippt Opa vom Stuhl. Er sagt nichts mehr. Er bewegt sich nicht. Was machst du?",
        "pictogram": "pikto-person",
        "hinweis": "Überlege: Ist Opa jetzt in Gefahr?",
        "answers": [
          "Ich warte ein paar Minuten. Vielleicht steht Opa gleich wieder auf.",
          "Ich rufe sofort 112 an. Ich erzähle: Opa ist umgefallen.",
          "Ich schreibe in die Familien-Gruppe: Opa ist umgefallen."
        ],
        "correctIndex": 1,
        "feedbackCorrect": "Opa ist in Gefahr. Das ist ein Notfall. Du rufst sofort 112 an. Die Leute am Telefon helfen dir. Sie fragen dich alles Wichtige.",
        "feedbackWrong": [
          "Opa bewegt sich nicht. Er braucht jetzt Hilfe. Warte nicht. Ruf sofort 112 an.",
          null,
          "Die Familie sieht die Nachricht vielleicht erst später. Opa braucht jetzt Hilfe. Ruf zuerst 112 an. Danach kannst du der Familie schreiben."
        ],
        "remember": "Jemand ist in Gefahr? Dann ruf sofort 110 oder 112."
      },
      {
        "nachFehler": true,
        "question": "Unter einem Video liest du einen Kommentar. Er macht sich über Menschen im Rollstuhl lustig. Der Kommentar ist nicht gegen dich. Was machst du?",
        "pictogram": "pikto-message",
        "hinweis": "Überlege: Was kannst du selbst in der App tun?",
        "answers": [
          "Ich teile den Kommentar mit allen. So sehen alle: Das ist gemein.",
          "Ich scrolle einfach weiter. Ich muss nicht darauf antworten.",
          "Ich melde den Kommentar. Dann prüft die App ihn.",
          "Ich antworte darunter: Du bist so dumm."
        ],
        "correctIndex": 2,
        "auchMoeglich": [
          1
        ],
        "feedbackCorrect": "Der Kommentar ist gemein. Du meldest ihn. Dann prüft die App ihn. Vielleicht löscht sie ihn.",
        "feedbackWrong": [
          "Dann sehen noch mehr Menschen den gemeinen Kommentar. Melde ihn lieber. Dann prüft die App ihn.",
          null,
          null,
          "Dann gibt es vielleicht Streit unter dem Video. Du musst nicht antworten. Melde den Kommentar lieber."
        ],
        "feedbackAuch": [
          null,
          "Du musst nicht antworten. Das ist gut. Du kannst den Kommentar auch melden. Dann prüft die App ihn.",
          null,
          null
        ],
        "remember": "Vieles kann ich selbst lösen."
      }
    ],
    "einfachQuiz": [
      1,
      4,
      7
    ],
    "helpQuestions": [
      "Klappt etwas nicht? Oder macht mir etwas Druck oder Angst?",
      "Was kann ich selbst ausprobieren?",
      "Wer kennt sich damit aus? Wem vertraue ich?",
      "Die erste Person kann nicht helfen? Wen frage ich dann?"
    ],
    "memoryRules": [
      "Was ist los?",
      "Was kann ich selbst tun?",
      "Welche Hilfe passt?",
      "Jemand ist in Gefahr? Dann ruf sofort 110 oder 112."
    ],
    "merkKarteSchluss": [
      "Vieles kann ich selbst lösen.",
      "Ich muss Probleme nicht allein lösen."
    ],
    "qrLink": "index.html#thema-hilfe",
    "qrShortLink": "index.html#thema-hilfe:kurz",
    "qrQuizLink": "index.html#thema-hilfe:quiz",
    "qrMemoryLink": "index.html#thema-hilfe:merk",
    "einfachLessons": [
      {
        "title": "Was ist los?",
        "module": "Einfach",
        "pictogram": "pikto-search",
        "icon": "understand",
        "ketteSchritt": 1,
        "lernziele": [
          "problemart",
          "notfall"
        ],
        "text": [
          "Zuerst schaust du: Was ist los?",
          "Etwas klappt nicht. Zum Beispiel: Dein Handy macht keinen Ton.",
          "Oder etwas macht dir Druck oder Angst. Zum Beispiel: Jemand drängt dich.",
          "Oder jemand ist in Gefahr. Das ist ein Notfall. Dann ruf sofort 110 oder 112."
        ],
        "practice": {
          "nachFehler": true,
          "question": "Du schickst deiner Schwester eine Nachricht. Die Nachricht geht nicht raus. Neben der Nachricht steht: Nicht gesendet. Was ist los?",
          "pictogram": "pikto-message",
          "hinweis": "Überlege: Ist jemand in Gefahr? Oder klappt nur etwas nicht?",
          "answers": [
            "Etwas klappt gerade nicht. Ich probiere es gleich noch einmal.",
            "Mein Handy ist kaputt. Ich bringe es gleich in den Laden.",
            "Das ist komisch. Ich mache Stopp und schreibe nichts mehr."
          ],
          "correctIndex": 0,
          "feedbackCorrect": "Oft ist nur das Internet kurz weg. Dann probierst du es noch einmal. Das kannst du selbst.",
          "feedbackWrong": [
            null,
            "Dein Handy ist wahrscheinlich nicht kaputt. Oft ist nur das Internet kurz weg. Probier es erst selbst noch einmal. Klappt es dann immer noch nicht? Dann hol dir Hilfe.",
            "Stopp machst du bei Druck oder Angst. Hier klappt nur etwas nicht. Probier es gleich noch einmal."
          ],
          "remember": "Vieles kann ich selbst lösen."
        }
      },
      {
        "title": "Was kann ich selbst tun?",
        "module": "Einfach",
        "pictogram": "pikto-done",
        "icon": "check",
        "ketteSchritt": 2,
        "lernziele": [
          "selbst",
          "stoppen"
        ],
        "text": [
          "Etwas klappt nicht? Dann probierst du es noch einmal. Oder du siehst in den Einstellungen nach.",
          "Etwas macht dir Druck oder Angst? Dann machst du erst Stopp.",
          "Du schickst nichts. Du bezahlst nichts. Du bestätigst nichts.",
          "Du kannst den Chat auch schließen.",
          "Du kommst nicht weiter? Dann holst du dir Hilfe."
        ],
        "remember": "Vieles kann ich selbst lösen.",
        "practice": {
          "nachFehler": true,
          "question": "Es ist 23 Uhr. In deiner Chat-Gruppe streiten sich alle. Jemand schreibt dir: Jetzt sag du auch mal was. Du bist müde. Was kannst du selbst tun?",
          "pictogram": "pikto-people",
          "hinweis": "Überlege: Musst du jetzt etwas schreiben?",
          "answers": [
            "Ich lese alles genau durch. Ich will nichts verpassen.",
            "Ich schreibe schnell meine Meinung. Dann haben alle ihre Ruhe.",
            "Ich lege das Handy weg. Heute antworte ich nicht mehr."
          ],
          "correctIndex": 2,
          "feedbackCorrect": "Die Gruppe macht dir Druck. Du musst nicht mitmachen. Du darfst das Handy weglegen. Morgen entscheidest du in Ruhe.",
          "feedbackWrong": [
            "Du bist müde. Und der Streit macht dir Druck. Du musst nicht alles lesen. Leg das Handy lieber weg.",
            "Eine schnelle Antwort macht den Streit oft größer. Du musst jetzt nichts schreiben. Leg das Handy lieber weg.",
            null
          ],
          "remember": "Druck oder Angst? Dann mache ich erst Stopp."
        }
      },
      {
        "title": "Welche Hilfe passt?",
        "module": "Einfach",
        "pictogram": "pikto-help",
        "icon": "help",
        "ketteSchritt": 3,
        "lernziele": [
          "unterstuetzung-waehlen",
          "unterstuetzung-holen",
          "notfall"
        ],
        "text": [
          "Eine Frage zum Handy? Dann fragst du eine Person. Sie kennt sich mit Handys aus.",
          "Druck oder Angst? Dann sprichst du mit einer Person. Du vertraust ihr. Du zeigst ihr das Problem.",
          "Die erste Person kann nicht helfen? Dann fragst du eine andere.",
          "Jemand ist in Gefahr? Dann ruf sofort 110 oder 112."
        ],
        "remember": "Ich hole mir passende Hilfe.",
        "practice": {
          "nachFehler": true,
          "question": "Du hast ein neues Handy. Deine Fotos sind noch auf dem alten Handy. Du weißt nicht: Wie kommen die Fotos auf das neue Handy? Welche Hilfe passt?",
          "pictogram": "pikto-phone",
          "hinweis": "Überlege: Ist das eine Frage zum Handy? Oder macht dir etwas Angst?",
          "answers": [
            "Ich rufe bei einer Beratungs-Stelle an. Die hilft bei Problemen.",
            "Ich frage meine Nachbarin. Sie kennt sich mit Handys aus.",
            "Ich lasse das. Das schaffe ich sowieso nicht allein."
          ],
          "correctIndex": 1,
          "feedbackCorrect": "Das ist eine Frage zum Handy. Deine Nachbarin kennt sich mit Handys aus. Sie kann dir gut helfen.",
          "feedbackWrong": [
            "Eine Beratungs-Stelle hilft vor allem bei Sorgen und Angst. Bei einer Frage zum Handy fragst du besser eine Person. Sie kennt sich mit Handys aus.",
            null,
            "Du darfst dir dabei helfen lassen. Eine Person kann dir helfen. Sie kennt sich mit Handys aus."
          ],
          "remember": "Ich hole mir passende Hilfe."
        }
      }
    ],
    "neueSituation": {
      "einstieg": {
        "leicht": "Kevin kennst du aus dem Sport-Verein. Am Abend schreibt er dir.",
        "einfach": "Du kennst Kevin aus dem Sportverein. Am Abend schreibt er dir.",
        "standard": "Kevin kennst du aus dem Sportverein. Am Abend meldet er sich bei dir."
      },
      "kanal": {
        "leicht": "Nachrichten"
      },
      "inhalt": [
        {
          "typ": "nachricht",
          "von": "Kevin",
          "text": "Was sollte dein Kommentar in der Gruppe?",
          "zeit": "21:48"
        },
        {
          "typ": "nachricht",
          "von": "Kevin",
          "text": "Lösch den sofort. Sonst erzähle ich allen was über dich.",
          "zeit": "21:49"
        },
        {
          "typ": "nachricht",
          "von": "Kevin",
          "text": "Und sag den anderen nichts davon.",
          "zeit": "21:49"
        }
      ],
      "fragen": [
        {
          "id": "hilfe/neu/was-ist-los",
          "question": "Was ist hier los?",
          "pictogram": "pikto-message",
          "hinweis": "Schau genau: Wie schreibt Kevin? Und was will er?",
          "answers": [
            "Nichts Schlimmes. Kevin ist halt sauer.",
            "Kevin macht mir Druck. Und ich soll schweigen.",
            "Ich war gemein. Darum lösche ich den Kommentar sofort."
          ],
          "correctIndex": 1,
          "feedbackCorrect": "Kevin will: Du sollst sofort etwas tun. Er droht dir. Und du sollst es geheim halten. Das ist Druck.",
          "feedbackWrong": [
            "Kevin darf sauer sein. Aber er droht dir. Und du sollst es geheim halten. Das ist Druck. Dann machst du erst Stopp.",
            null,
            "Vielleicht war dein Kommentar nicht gut. Das kannst du später in Ruhe klären. Aber Kevin macht dir Druck. Du musst jetzt nichts tun."
          ],
          "remember": "Druck oder Angst? Dann mache ich erst Stopp."
        },
        {
          "id": "hilfe/neu/selbst",
          "question": "Was kannst du jetzt selbst tun?",
          "pictogram": "pikto-pause",
          "hinweis": "Überlege: Musst du heute Abend noch etwas tun?",
          "answers": [
            "Ich lösche den Kommentar sofort und schreibe: Tut mir leid.",
            "Heute antworte ich nicht mehr. Morgen überlege ich in Ruhe.",
            "Ich mache ein Bild vom Bildschirm. Dann lege ich das Handy weg."
          ],
          "correctIndex": 1,
          "auchMoeglich": [
            2
          ],
          "feedbackCorrect": "Kevin macht Druck. Du machst erst Stopp. Du musst nicht sofort antworten. Morgen entscheidest du in Ruhe: Was willst du?",
          "feedbackWrong": [
            "Vielleicht willst du den Kommentar später löschen. Das darfst du. Aber nicht jetzt unter Druck. Erst Stopp. Dann entscheidest du in Ruhe.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Du antwortest nicht. Und du hast den Chat gesichert. So kannst du ihn später zeigen."
          ],
          "remember": "Druck oder Angst? Dann mache ich erst Stopp."
        },
        {
          "id": "hilfe/neu/welche-hilfe",
          "question": "Am nächsten Tag schreibt Kevin wieder das Gleiche. Welche Hilfe passt jetzt?",
          "pictogram": "pikto-help",
          "hinweis": "Überlege: Ist gerade jemand in Gefahr? Oder brauchst du jemanden zum Reden?",
          "answers": [
            "Ich zeige den Chat einer vertrauten Person.",
            "Ich rufe bei einer Beratungs-Stelle an.",
            "Ich rufe sofort die Polizei an: 110."
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            1
          ],
          "feedbackCorrect": "Du bist damit nicht allein. Zeig der Person den Chat. Dann überlegt ihr zusammen: Was machst du jetzt?",
          "feedbackWrong": [
            null,
            null,
            "Hier ist gerade niemand in Gefahr. Darum passt 110 hier nicht. Ist jemand jetzt in Gefahr? Dann rufst du sofort 110 oder 112. Hier zeigst du den Chat zuerst einer vertrauten Person. Zusammen überlegt ihr: Was machst du jetzt? Geht ihr zur Polizei?"
          ],
          "feedbackAuch": [
            null,
            "Eine Beratungs-Stelle kennt sich mit so etwas aus. Du kannst den Chat auch einer vertrauten Person zeigen.",
            null
          ],
          "remember": "Ich hole mir passende Hilfe."
        }
      ]
    }
  },
  {
    "id": "ki",
    "title": "Künstliche Intelligenz nutzen",
    "icon": "ki",
    "desc": "Künstliche Intelligenz verstehen und sicher nutzen",
    "transfer": "Nutzt du heute eine KI? Prüfe eine Antwort nach.",
    "selfAssessment": {
      "question": "Was weißt du schon über Künstliche Intelligenz?",
      "pictogram": "pikto-ki",
      "options": [
        "Noch nicht so viel",
        "Ein bisschen",
        "Schon einiges"
      ]
    },
    "learningGoals": [
      "Was Künstliche Intelligenz ist",
      "Wie KI dir helfen kann",
      "Wann du bei KI vorsichtig sein musst"
    ],
    "lessons": [
      {
        "title": "Start",
        "module": "Start",
        "icon": "ki",
        "text": [
          {
            "text": "Stell dir vor: Du stellst einer KI eine Frage.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Sie antwortet sofort."
          },
          {
            "text": "Stimmt die Antwort? Das lernst du hier."
          },
          {
            "text": "KI bedeutet: Künstliche Intelligenz.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Du lernst: Was kann KI? Was kann KI nicht?",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Du lernst, wie du KI sicher nutzt.",
            "pictogram": "pikto-ki"
          }
        ],
        "pictogram": "pikto-ki"
      },
      {
        "title": "Was ist KI?",
        "module": "Grundwissen",
        "icon": "understand",
        "text": [
          {
            "text": "KI ist ein Computer-Programm.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Das Programm hat sehr viele Texte und Bilder gelernt.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Darum kann KI Fragen beantworten.",
            "pictogram": "pikto-location"
          },
          {
            "text": "KI kann auch Texte und Bilder machen.",
            "pictogram": "pikto-photo"
          }
        ],
        "bullets": [
          {
            "text": "KI kann mit dir schreiben.",
            "pictogram": "pikto-message"
          },
          {
            "text": "KI kann mit dir sprechen.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "KI kann Bilder machen.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "KI kann Texte schreiben.",
            "pictogram": "pikto-message"
          }
        ],
        "remember": "KI ist ein Programm. KI ist kein Mensch.",
        "pictogram": "pikto-data"
      },
      {
        "title": "Wo triffst du KI?",
        "module": "Grundwissen",
        "icon": "example",
        "text": [
          {
            "text": "KI ist heute in vielen Apps.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Manchmal siehst du KI nicht sofort.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Hier sind bekannte Beispiele.",
            "pictogram": "pikto-data"
          }
        ],
        "bullets": [
          {
            "text": "Programme, mit denen du schreiben kannst",
            "pictogram": "pikto-message"
          },
          {
            "text": "Programme, die auf gesprochene Fragen antworten",
            "pictogram": "pikto-help"
          },
          {
            "text": "KI-Funktionen in Chat- und Foto-Apps",
            "pictogram": "pikto-ki"
          },
          {
            "text": "KI-Bilder und KI-Videos im Internet",
            "pictogram": "pikto-photo"
          }
        ],
        "remember": "KI ist in vielen Apps. Ich sehe die KI oft nicht.",
        "pictogram": "pikto-data"
      },
      {
        "title": "Ein Chatbot ist kein Mensch",
        "module": "Grundwissen",
        "icon": "message",
        "text": [
          {
            "text": "Ein Chatbot schreibt sehr freundlich.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Es kann sich wie ein Freund anfühlen.",
            "pictogram": "pikto-data"
          },
          {
            "text": "Aber ein Chatbot ist ein Programm.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Ein Chatbot hat keine Gefühle.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Bist du traurig oder einsam?",
            "pictogram": "pikto-feel"
          },
          {
            "text": "Dann sprich mit einem echten Menschen.",
            "pictogram": "pikto-person"
          }
        ],
        "warning": "Ein Chatbot ist kein echter Freund. Wichtige Sorgen besprichst du mit einem Menschen.",
        "practice": {
          "question": "Du bist abends oft allein. Du schreibst viel mit einem Chatbot. Er schreibt: Ich bin immer für dich da. Was machst du?",
          "schluessel": "Ein Chatbot schreibt: Ich bin dein Freund. Was stimmt?",
          "pictogram": "pikto-friend",
          "answers": [
            "Ich erzähle ihm alle Sorgen. Er versteht mich am besten.",
            "Ich höre sofort auf. Chatbots sind gefährlich.",
            "Ich schreibe weiter. Aber ich rufe auch eine Freundin an."
          ],
          "correctIndex": 2,
          "feedbackWrong": [
            "Der Chatbot klingt freundlich. Aber er ist ein Programm ohne Gefühle. Wichtige Sorgen besprichst du mit einem Menschen.",
            "Du darfst mit einem Chatbot schreiben. Wichtig ist nur: Er ersetzt keine Menschen.",
            null
          ],
          "feedbackCorrect": "Der Chatbot ist ein Programm. Er hat keine Gefühle. Echte Menschen tun dir gut.",
          "remember": "Ein Chatbot ist kein Mensch."
        },
        "pictogram": "pikto-data"
      },
      {
        "title": "KI macht Fehler",
        "module": "Sicher nutzen",
        "icon": "warning",
        "text": [
          {
            "text": "KI klingt oft sehr sicher.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Aber KI kann Fehler machen.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Manchmal erfindet KI sogar Dinge.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Darum prüfst du wichtige Antworten.",
            "pictogram": "pikto-location"
          }
        ],
        "examples": [
          "Die KI nennt eine falsche Telefon-Nummer.",
          "Die KI erfindet Geschichten. Die Geschichten sind nie passiert."
        ],
        "practice": {
          "question": "Du fragst eine KI: Darf ich ein Zimmer in meiner Wohnung vermieten? Die KI antwortet lang und sehr sicher. Was machst du?",
          "schluessel": "Die KI gibt dir eine wichtige Antwort. Was ist besser?",
          "pictogram": "pikto-ki",
          "answers": [
            "Ich prüfe die Antwort an einer zweiten Stelle.",
            "Ich glaube der Antwort. Die KI klingt ja sehr sicher.",
            "Ich frage meinen Vermieter."
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            null,
            "KI klingt oft sicher. Auch bei Fehlern. Bei einer wichtigen Frage prüfst du nach.",
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Dein Vermieter weiß: Das gilt in deinem Vertrag."
          ],
          "feedbackCorrect": "KI klingt oft sicher. Auch bei Fehlern. Darum prüfst du wichtige Antworten nach.",
          "remember": "KI kann Fehler machen. Ich prüfe wichtige Antworten."
        },
        "pictogram": "pikto-lock"
      },
      {
        "title": "So prüfst du eine Antwort",
        "module": "Sicher nutzen",
        "icon": "check",
        "text": [
          {
            "text": "Die KI gibt dir eine Antwort.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Du kannst die Antwort prüfen.",
            "pictogram": "pikto-search"
          },
          {
            "text": "Stell dir 3 Fragen.",
            "pictogram": "pikto-ask"
          }
        ],
        "bullets": [
          {
            "text": "Woher weiß die KI das?",
            "pictogram": "pikto-ask"
          },
          {
            "text": "Steht das auch woanders?",
            "pictogram": "pikto-search"
          },
          {
            "text": "Wen kann ich fragen?",
            "pictogram": "pikto-people"
          }
        ],
        "warning": "Bei Geld und Gesundheit fragst du immer einen Menschen.",
        "practice": {
          "question": "Du suchst die Telefon-Nummer von deiner Bank. Die KI nennt dir eine Nummer. Was machst du?",
          "schluessel": "Die KI sagt dir eine Telefon-Nummer. Was machst du?",
          "pictogram": "pikto-phone",
          "answers": [
            "Ich rufe sofort an. Die KI hat sie ja gefunden.",
            "Ich schaue auf der Seite von meiner Bank nach.",
            "Ich schaue in meinen Bank-Unterlagen nach."
          ],
          "correctIndex": 1,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            "KI erfindet manchmal Nummern. Dann kann am Telefon ein Betrüger sein. Schau erst nach.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Auch dort steht die richtige Nummer von deiner Bank."
          ],
          "feedbackCorrect": "Du prüfst: Steht die Nummer auch woanders? So findest du Fehler.",
          "remember": "Ich stelle 3 Fragen. Dann weiß ich mehr."
        },
        "remember": "Ich stelle 3 Fragen. Dann weiß ich mehr.",
        "pictogram": "pikto-search"
      },
      {
        "title": "Keine privaten Daten",
        "module": "Sicher nutzen",
        "icon": "lock",
        "text": [
          {
            "text": "Die KI speichert deine Nachrichten oft.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Darum gibst du der KI keine privaten Daten.",
            "pictogram": "pikto-ki"
          }
        ],
        "bullets": [
          {
            "text": "kein Passwort",
            "pictogram": "pikto-lock"
          },
          {
            "text": "keine Adresse",
            "pictogram": "pikto-location"
          },
          {
            "text": "keine Bank-Daten",
            "pictogram": "pikto-data"
          },
          {
            "text": "keine sehr privaten Geheimnisse",
            "pictogram": "pikto-lock"
          }
        ],
        "practice": {
          "question": "Du willst mit einer KI einen Brief an deinen Vermieter schreiben. Die KI fragt: Wie heißt du? Wo wohnst du? Was machst du?",
          "schluessel": "Ein Chatbot fragt nach deiner Adresse. Was ist besser?",
          "pictogram": "pikto-house",
          "answers": [
            "Ich schreibe Namen und Adresse rein. Sonst wird der Brief nicht fertig.",
            "Ich lasse die Stellen frei. Die fülle ich später selbst aus.",
            "Ich schreibe: Max Muster. Meine Daten setze ich später ein."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            "Viele KI-Dienste speichern deine Nachrichten. Der Brief wird auch ohne deine Daten fertig. Die trägst du später selbst ein.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            "Auch so bekommt die KI deine privaten Daten nicht.",
            null
          ],
          "feedbackCorrect": "So hilft dir die KI beim Brief. Aber deine privaten Daten bleiben bei dir.",
          "remember": "Ich gebe der KI keine privaten Daten."
        },
        "pictogram": "pikto-lock"
      },
      {
        "title": "Gesundheit und Geld",
        "module": "Sicher nutzen",
        "icon": "help",
        "text": [
          {
            "text": "Bei Gesundheit und Geld ist Vorsicht wichtig.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Die KI kennt dich nicht.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Die KI kann falsche Tipps geben.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Frag bei solchen Themen immer auch einen Menschen.",
            "pictogram": "pikto-lock"
          }
        ],
        "examples": [
          "Du bist krank. Du fragst die KI. Besser: Du fragst auch einen Arzt oder eine Ärztin.",
          "Du willst Geld ausgeben. Die KI rät dir etwas. Besser: Du fragst eine vertraute Person."
        ],
        "practice": {
          "question": "Du hast 500 Euro gespart. Du fragst eine KI: Was mache ich mit dem Geld? Die KI rät: Kauf davon Gold. Was machst du?",
          "schluessel": "Du bist krank. Die KI gibt dir einen Tipp. Was ist besser?",
          "pictogram": "pikto-ki",
          "answers": [
            "Ich kaufe nichts. Ich spreche erst mit meiner Bank.",
            "Ich kaufe das Gold. Die KI hat das ausgerechnet.",
            "Ich frage die KI noch einmal. Dann bin ich sicher."
          ],
          "correctIndex": 0,
          "feedbackWrong": [
            null,
            "Die KI kennt dich nicht. Sie weiß nicht: Wie viel Geld brauchst du? Bei Geld kann ein Fehler teuer sein.",
            "Die KI antwortet vielleicht wieder falsch. Zweimal fragen macht eine Antwort nicht richtig."
          ],
          "feedbackCorrect": "Die KI kennt dich nicht. Bei Geld fragst du auch einen Menschen. Zum Beispiel bei deiner Bank.",
          "remember": "Bei Gesundheit und Geld frage ich Menschen."
        },
        "pictogram": "pikto-lock"
      },
      {
        "title": "KI kann Bilder und Stimmen fälschen",
        "module": "Achtung",
        "icon": "photo",
        "text": [
          {
            "text": "KI kann Bilder machen. Die Bilder sehen echt aus.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "KI kann Stimmen nachmachen.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Betrüger nutzen das manchmal.",
            "pictogram": "pikto-fraud"
          },
          {
            "text": "Bist du unsicher? Dann prüfe selbst.",
            "pictogram": "pikto-search"
          },
          {
            "text": "Ruf die echte Person an. Nimm dafür eine bekannte Nummer.",
            "pictogram": "pikto-phone"
          },
          {
            "text": "Du kannst auch eine vertraute Person fragen.",
            "pictogram": "pikto-help"
          },
          {
            "text": "Mehr dazu lernst du im Thema: Informationen und Bilder prüfen.",
            "pictogram": "pikto-fake"
          }
        ],
        "warning": "Ein Bild kann wie ein echtes Foto aussehen. Vielleicht hat eine KI das Bild gemacht. Auch eine Stimme kann von einer KI sein. Du kannst nachfragen. Das ist klug.",
        "pictogram": "pikto-no"
      },
      {
        "title": "Was kann ich tun?",
        "module": "Hilfe",
        "icon": "check",
        "text": [
          {
            "text": "Du darfst KI benutzen.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "KI kann dir helfen.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Diese Regeln schützen dich.",
            "pictogram": "pikto-help"
          }
        ],
        "bullets": [
          {
            "text": "Ich weiß: KI ist ein Programm.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Ich prüfe wichtige Antworten.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Ich gebe keine privaten Daten ein.",
            "pictogram": "pikto-data"
          },
          {
            "text": "Bei Gesundheit und Geld frage ich Menschen.",
            "pictogram": "pikto-ask"
          },
          {
            "text": "Bei Unsicherheit hole ich Hilfe.",
            "pictogram": "pikto-help"
          }
        ],
        "warning": "Eine KI kann sich irren und trotzdem sicher klingen.",
        "success": "Wichtige Antworten prüfen schützt dich vor Fehlern.",
        "practice": {
          "question": "Du hast seit 3 Tagen Zahn-Schmerzen. Die KI schreibt: Nimm jeden Tag 6 Schmerz-Tabletten. Was machst du?",
          "schluessel": "Die KI gibt dir einen Rat zu deiner Gesundheit. Was machst du?",
          "pictogram": "pikto-ki",
          "answers": [
            "Ich nehme die Tabletten so. Die KI weiß das.",
            "Ich frage in der Apotheke nach den Tabletten.",
            "Ich gehe zur Zahn-Ärztin."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            "Die KI kennt dich nicht. Sie kann sich irren. Zu viele Tabletten können dir schaden.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            "In der Apotheke kennt man sich mit Tabletten aus.",
            null
          ],
          "feedbackCorrect": "Bei Gesundheit fragst du Fachleute. Die KI ersetzt keine Ärztin.",
          "remember": "Bei Gesundheit und Geld frage ich einen Menschen."
        },
        "remember": "Ich prüfe. Ich frage einen Menschen.",
        "pictogram": "pikto-help"
      },
      {
        "title": "Das merke ich mir",
        "module": "Merken",
        "icon": "remember",
        "text": [
          {
            "text": "Du hast viel über KI gelernt.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Diese Sätze kannst du dir merken.",
            "pictogram": "pikto-done"
          }
        ],
        "bullets": [
          {
            "text": "KI ist ein Programm. Kein Mensch.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "KI kann Fehler machen.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Ich prüfe wichtige Antworten.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Private Daten bleiben bei mir.",
            "pictogram": "pikto-data"
          },
          {
            "text": "Ich darf mir Unterstützung holen.",
            "pictogram": "pikto-help"
          }
        ],
        "remember": "Ich nutze KI mit Verstand.",
        "pictogram": "pikto-done"
      }
    ],
    "quizQuestions": [
      {
        "nachFehler": true,
        "hinweis": "Überlege: Ist KI ein Mensch oder etwas anderes?",
        "question": "Was ist KI?",
        "pictogram": "pikto-ki",
        "answers": [
          "Ein Mensch am Computer.",
          "Ein Roboter aus Metall.",
          "Ein Computer-Programm."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "KI ist ein Computer-Programm. Das Programm hat sehr viele Texte und Bilder gelernt. Darum kann es Fragen beantworten.",
        "feedbackWrong": [
          "KI ist kein Mensch. Sie ist ein Programm.",
          "Ein Roboter ist ein Gerät. KI ist ein Programm.",
          null
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Ein Chatbot schreibt freundlich. Heißt das, er fühlt etwas?",
        "question": "Hat ein Chatbot Gefühle?",
        "pictogram": "pikto-ki",
        "answers": [
          "Ja, wie ein Mensch.",
          "Nein, er ist ein Programm.",
          "Ja, aber nur ein paar Gefühle."
        ],
        "correctIndex": 1,
        "feedbackCorrect": "Ein Chatbot ist ein Programm. Er kann freundlich schreiben. Aber er hat keine Gefühle.",
        "feedbackWrong": [
          "Ein Chatbot kann nur so tun. Er ist ein Programm.",
          null,
          "Auch wenige nicht. Ein Programm fühlt nichts."
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Frag dich: Kann ein Programm sich irren?",
        "question": "Kann KI Fehler machen?",
        "pictogram": "pikto-ki",
        "answers": [
          "Nein, KI weiß alles.",
          "Ja, KI kann Fehler machen.",
          "Nein, KI prüft alles selbst."
        ],
        "correctIndex": 1,
        "feedbackCorrect": "KI kann Fehler machen. Sie klingt dabei oft sehr sicher. Manchmal erfindet KI sogar Dinge.",
        "feedbackWrong": [
          "KI kann Fehler machen und Dinge erfinden.",
          null,
          "KI prüft sich nicht selbst. Das musst du tun."
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Mit deinem Passwort kommt man in dein Konto. Gibst du es an ein Programm?",
        "question": "Du schreibst mit einem Chatbot. Er schreibt: Gib mir dein Passwort. Dann kann ich dein Konto prüfen. Was machst du?",
        "pictogram": "pikto-key",
        "answers": [
          "Passwort nicht eingeben.",
          "Passwort eingeben.",
          "Nur einen Teil eingeben."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Die KI speichert deine Nachrichten oft. Darum bleibt dein Passwort geheim. Auch bei einer KI.",
        "feedbackWrong": [
          null,
          "Dein Passwort ist privat. Du gibst es nie weiter.",
          "Auch ein Teil ist zu viel. Gib gar nichts ein."
        ],
        "schluessel": "Ein Chatbot fragt nach deinem Passwort. Was ist besser?",
        "id": "ki/quiz/passwort-chatbot"
      },
      {
        "nachFehler": true,
        "hinweis": "Die KI kennt dich nicht. Wer kennt dich?",
        "question": "Du hast seit 3 Tagen Bauch-Schmerzen. Du fragst eine KI. Sie gibt dir einen Tipp. Was machst du?",
        "pictogram": "pikto-feel",
        "answers": [
          "Nur die KI fragen. Sie weiß sehr viel.",
          "Die Antwort von der KI ausdrucken.",
          "Auch einen Arzt oder eine Ärztin fragen."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Die KI kennt dich nicht. Sie kann falsche Tipps geben. Darum fragst du bei Gesundheit auch einen Arzt oder eine Ärztin.",
        "feedbackWrong": [
          "Die KI kennt dich nicht. Sie ersetzt keinen Arzt und keine Ärztin.",
          "Ausdrucken macht die Antwort nicht richtig.",
          null
        ],
        "schluessel": "Du bist krank. Was ist besser?",
        "id": "ki/quiz/bauchschmerzen"
      },
      {
        "nachFehler": true,
        "hinweis": "Wichtig heißt: Ein Fehler ist schlimm. Was hilft dann?",
        "question": "Die KI gibt eine wichtige Antwort. Was machst du?",
        "pictogram": "pikto-ki",
        "answers": [
          "Die Antwort prüfen.",
          "Sofort alles glauben.",
          "Die KI noch einmal fragen."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "KI klingt oft sicher. Aber sie kann Fehler machen. Darum prüfst du wichtige Antworten.",
        "feedbackWrong": [
          null,
          "KI klingt sicher, kann aber falsch liegen.",
          "Auch beim nächsten Mal kann die KI falsch liegen. Prüfe an einer anderen Stelle."
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Überlege: Wie gut kann ein Computer heute zeichnen?",
        "question": "Kann KI Bilder fälschen?",
        "pictogram": "pikto-photo",
        "answers": [
          "Nein. Das kann nur ein Mensch mit Kamera.",
          "Ja. KI kann Bilder machen. Sie sehen echt aus.",
          "Nur bei Zeichnungen. Fotos sind immer echt."
        ],
        "correctIndex": 1,
        "feedbackCorrect": "KI kann Bilder machen. Sie sehen oft sehr echt aus. Darum ist nicht jedes Foto echt.",
        "feedbackWrong": [
          "KI kann Bilder und Stimmen fälschen.",
          null,
          "Nicht nur Zeichnungen. Auch Fotos sehen echt aus."
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Freundliche Worte sagen nichts darüber, wer schreibt.",
        "question": "Ein Chatbot schreibt dir jeden Abend. Er schreibt: Ich bin immer für dich da. Was machst du?",
        "pictogram": "pikto-message",
        "answers": [
          "Ich erzähle ihm alles. Er ist mein Freund.",
          "Ich schreibe nur noch mit ihm. Er mag mich.",
          "Ich nutze ihn. Ich weiß: Er ist ein Programm."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Ein Chatbot ist ein Programm. Er hat keine Gefühle. Echte Freunde sind Menschen.",
        "feedbackWrong": [
          "Ein Chatbot ist ein Programm. Kein Freund.",
          "Ein Programm mag niemanden. Es rechnet nur.",
          null
        ],
        "schluessel": "Ein Chatbot schreibt sehr nett. Was stimmt?",
        "id": "ki/quiz/chatbot-nett"
      },
      {
        "nachFehler": true,
        "hinweis": "Frag dich: Wo hast du schon mit einem Programm geschrieben?",
        "question": "Wo steckt überall KI drin?",
        "pictogram": "pikto-ki",
        "answers": [
          "In vielen Apps. Zum Beispiel in Chatbots.",
          "Nur in Robotern. Zum Beispiel in Fabriken.",
          "Nur in teuren Handys."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "KI steckt heute in vielen Apps. Zum Beispiel in Chatbots und Sprach-Hilfen. Manchmal siehst du sie nicht sofort.",
        "feedbackWrong": [
          null,
          "KI steckt in vielen Apps, nicht nur in Robotern.",
          "Der Preis sagt nichts. KI steckt in vielen Apps."
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Viele KI-Dienste speichern deine Nachrichten. Was heißt das für private Sachen?",
        "question": "Darfst du der KI deine Adresse oder ein Geheimnis schreiben?",
        "pictogram": "pikto-key",
        "answers": [
          "Ja. Das ist sicher. Die KI hilft mir ja.",
          "Ja. Danach lösche ich es einfach wieder.",
          "Nein, ich gebe der KI keine privaten Daten."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Die KI speichert deine Nachrichten oft. Darum bleiben deine privaten Daten bei dir.",
        "feedbackWrong": [
          "Die KI speichert deine Nachrichten oft. Gib nichts Privates ein.",
          "Löschen hilft oft nicht. Die Daten können schon gespeichert sein.",
          null
        ]
      },
      {
        "nachFehler": true,
        "id": "ki/quiz/stimme-geld-rueckruf",
        "question": "Eine neue Nummer ruft dich an. Die Stimme klingt wie dein Onkel. Sie sagt: Meine Bank-App geht nicht. Kannst du mir 100 Euro leihen? Du hast die Nummer von deinem Onkel gespeichert. Was machst du zuerst?",
        "pictogram": "pikto-phone",
        "hinweis": "Überlege: Welche Nummer kennst du schon?",
        "answers": [
          "Ich bleibe am Telefon. Ich frage nach seinem Namen.",
          "Ich schicke erst 20 Euro. Den Rest schicke ich später.",
          "Ich lege auf. Ich rufe die gespeicherte Nummer an."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "KI kann Stimmen nachmachen. Darum prüfst du den Anruf. Du rufst die gespeicherte Nummer selbst an. Bis dahin schickst du kein Geld.",
        "feedbackWrong": [
          "Der Anrufer kann den Namen auch kennen. Das beweist nicht: Es ist dein Onkel. Leg auf. Ruf die gespeicherte Nummer selbst an.",
          "Auch 20 Euro können weg sein. Eine bekannte Stimme beweist nicht: Es ist dein Onkel. Ruf die gespeicherte Nummer selbst an. Schick vorher kein Geld.",
          null
        ],
        "remember": "Ich lege auf. Ich rufe selbst an."
      }
    ],
    "helpQuestions": [
      "Spreche ich mit einem Menschen oder mit einer KI?",
      "Ist diese Antwort wirklich richtig?",
      "Will die KI private Daten von mir?",
      "Geht es um Gesundheit oder Geld?",
      "Brauche ich Unterstützung?"
    ],
    "memoryRules": [
      "KI ist ein Programm. Kein Mensch.",
      "KI kann Fehler machen.",
      "Ich prüfe wichtige Antworten.",
      "Ich gebe der KI keine privaten Daten.",
      "Bei Gesundheit und Geld frage ich Menschen.",
      "Ich darf mir Unterstützung holen."
    ],
    "einfachLessons": [
      {
        "title": "Was ist KI?",
        "module": "Einfach",
        "pictogram": "pikto-ki",
        "icon": "ki",
        "text": [
          "KI bedeutet Künstliche Intelligenz.",
          "KI ist ein Computer-Programm.",
          "Es kann Fragen beantworten.",
          "Es kann Texte schreiben.",
          "Es kann Bilder machen.",
          "KI ist kein Mensch."
        ],
        "remember": "KI ist ein Programm. Kein Mensch.",
        "vorbildWer": "Alex",
        "vorbild": [
          "Alex schreibt mit einem Chatbot.",
          "Der Chatbot ist sehr freundlich.",
          "Alex weiß: Das ist ein Programm.",
          "Kein Mensch."
        ]
      },
      {
        "title": "Was kann KI?",
        "module": "Einfach",
        "pictogram": "pikto-ki",
        "icon": "ki",
        "text": [
          "KI kann dir helfen.",
          "Du kannst ihr Fragen stellen.",
          "Sie gibt dir eine Antwort.",
          "Die Antwort ist nicht immer richtig.",
          "Du prüfst die Antwort."
        ],
        "remember": "KI-Antworten immer prüfen.",
        "vorbildWer": "Tilda",
        "vorbild": [
          "Tilda fragt eine KI: Wann fährt mein Bus?",
          "Die KI antwortet.",
          "Tilda prüft die Zeit auf dem Fahrplan."
        ]
      },
      {
        "title": "Wann musst du aufpassen?",
        "module": "Einfach",
        "pictogram": "pikto-no",
        "icon": "warning",
        "text": [
          "KI kann auch Falsches sagen.",
          "KI kann Bilder fälschen.",
          "KI kann Stimmen nachmachen.",
          "Eine bekannte Stimme will Geld? Dann legst du auf.",
          "Du rufst die Person selbst an.",
          "Du glaubst nicht alles.",
          "Du schaust an einer zweiten Stelle nach.",
          "Du willst mit jemandem darüber sprechen? Das geht auch."
        ],
        "remember": "Nicht alles glauben. Erst prüfen.",
        "vorbildWer": "Alex",
        "vorbild": [
          "Eine Stimme am Telefon klingt wie der Bruder von Alex.",
          "Sie will sofort Geld.",
          "Alex legt auf.",
          "Er ruft seinen Bruder selbst an."
        ]
      }
    ],
    "miniQuestion": {
      "question": "Was ist KI?",
      "answers": [
        "Ein Computer-Programm",
        "Ein Mensch",
        "Ein Tier"
      ],
      "correct": 0,
      "explanation": "KI ist ein Computer-Programm. Es kann schreiben und sprechen. Aber es ist kein Mensch."
    },
    "einfachQuiz": [
      7,
      5,
      10
    ]
  },
  {
    "id": "fakes",
    "title": "Informationen und Bilder prüfen",
    "icon": "fake",
    "desc": "Prüfe Nachrichten, Bilder und Stimmen.",
    "transfer": "Siehst du heute eine überraschende Nachricht? Erst prüfen. Dann teilen.",
    "selfAssessment": {
      "question": "Weißt du, wie du eine Fake-Nachricht erkennst?",
      "pictogram": "pikto-fake",
      "options": [
        "Noch nicht so genau",
        "Ein bisschen",
        "Schon ziemlich gut"
      ]
    },
    "learningGoals": [
      "Was Fake News sind",
      "Wie du prüfst, ob etwas stimmt",
      "Was du mit Fake-Nachrichten machst"
    ],
    "lessons": [
      {
        "title": "Start",
        "module": "Start",
        "icon": "fake",
        "text": [
          {
            "text": "Stell dir vor: Eine Nachricht macht dich sehr wütend.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Du willst sie sofort teilen."
          },
          {
            "text": "Was machst du? Das lernst du hier."
          },
          {
            "text": "Fake bedeutet: gefälscht oder nicht echt.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Du lernst: Wie erkenne ich falsche Nachrichten?",
            "pictogram": "pikto-message"
          },
          {
            "text": "Du lernst: Wie erkenne ich falsche Bilder und Stimmen?",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Du kannst jederzeit Pause machen.",
            "pictogram": "pikto-pause"
          }
        ],
        "pictogram": "pikto-fake"
      },
      {
        "title": "Was sind Fake News?",
        "module": "Grundwissen",
        "icon": "report",
        "text": [
          {
            "text": "Fake News sind falsche Nachrichten.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Jemand verbreitet sie mit Absicht.",
            "pictogram": "pikto-data"
          },
          {
            "text": "Fake News sehen oft aus wie echte Nachrichten.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Darum sind sie schwer zu erkennen.",
            "pictogram": "pikto-data"
          }
        ],
        "remember": "Nicht jede Nachricht im Internet ist wahr.",
        "pictogram": "pikto-data"
      },
      {
        "title": "Warum gibt es Fake News?",
        "module": "Grundwissen",
        "icon": "understand",
        "text": [
          {
            "text": "Menschen machen Fake News aus verschiedenen Gründen.",
            "pictogram": "pikto-fake"
          }
        ],
        "bullets": [
          {
            "text": "Sie wollen Geld verdienen mit vielen Aufrufen.",
            "pictogram": "pikto-link"
          },
          {
            "text": "Sie wollen Menschen wütend machen.",
            "pictogram": "pikto-data"
          },
          {
            "text": "Sie wollen: Du sollst etwas Falsches glauben.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Sie wollen eine Meinung verbreiten.",
            "pictogram": "pikto-data"
          }
        ],
        "remember": "Fake News haben ein Ziel. Sie wollen mein Denken verändern.",
        "pictogram": "pikto-data"
      },
      {
        "title": "KI-Bilder erkennen",
        "module": "KI-Fakes",
        "icon": "photo",
        "text": [
          {
            "text": "KI kann Bilder machen. Die Bilder sehen echt aus.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Manche Fehler kannst du sehen.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Aber Achtung: Viele KI-Bilder haben keine Fehler mehr.",
            "pictogram": "pikto-photo"
          }
        ],
        "bullets": [
          {
            "text": "Schau auf Hände und Finger.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Schau auf Schrift im Bild.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Schau auf Licht und Schatten.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Wirkt das Bild zu perfekt?",
            "pictogram": "pikto-photo"
          }
        ],
        "practice": {
          "question": "Du siehst ein Foto: Ein Hai schwimmt auf einer überfluteten Autobahn. Du findest keinen Fehler im Bild. Was machst du?",
          "schluessel": "Ein unglaubliches Foto im Internet. Was ist besser?",
          "pictogram": "pikto-photo",
          "answers": [
            "Ich glaube das Foto. Ich sehe ja keinen Fehler.",
            "Ich suche: Zeigen auch Nachrichten-Seiten das Foto?",
            "Ich glaube es nicht sofort. Es kann gefälscht sein."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            "Viele KI-Bilder haben keine Fehler mehr. Auch ein Foto ohne Fehler kann gefälscht sein.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            "Das ist eine gute Prüfung. Über echte Ereignisse schreiben mehrere bekannte Seiten.",
            null
          ],
          "feedbackCorrect": "Ein Foto ist kein Beweis mehr. KI kann Fotos fälschen. Oft sieht man keinen Fehler.",
          "remember": "Ein Foto kann gefälscht sein."
        },
        "pictogram": "pikto-fake"
      },
      {
        "title": "Gefälschte Videos: Deepfakes",
        "module": "KI-Fakes",
        "icon": "warning",
        "text": [
          {
            "text": "Ein Deepfake ist ein gefälschtes Video.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "KI tauscht darin Gesicht oder Stimme aus.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Im Video spricht eine Person. Aber sie hat diese Worte nie gesagt.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Oft werden bekannte Menschen gefälscht.",
            "pictogram": "pikto-fake"
          }
        ],
        "examples": [
          "Ein Video zeigt einen Promi. Er macht Werbung für Geld-Anlagen. Das Video ist gefälscht.",
          "Ein Video zeigt eine Politikerin. Sie sagt etwas Schlimmes. Das Video ist gefälscht."
        ],
        "practice": {
          "question": "Du siehst ein Video. Eine bekannte Politikerin sagt etwas sehr Schlimmes. Viele sind wütend. Das Video hat keine Quelle. Was machst du?",
          "schluessel": "Ein Promi verspricht im Video schnelles Geld. Was ist besser?",
          "pictogram": "pikto-money",
          "answers": [
            "Ich teile es nicht. Das Video kann gefälscht sein.",
            "Ich teile das Video. Alle sollen das sehen.",
            "Ich prüfe: Schreiben bekannte Nachrichten-Seiten darüber?"
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            null,
            "Das Video kann ein Deepfake sein. KI kann Gesicht und Stimme austauschen. Vielleicht hat sie das nie gesagt.",
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Das ist eine gute Prüfung. Über echte Aussagen schreiben mehrere bekannte Seiten."
          ],
          "feedbackCorrect": "KI kann Gesicht und Stimme austauschen. Auch Videos können gefälscht sein.",
          "remember": "Auch Videos können gefälscht sein."
        },
        "pictogram": "pikto-fake"
      },
      {
        "title": "Geklonte Stimmen am Telefon",
        "module": "KI-Fakes",
        "icon": "message",
        "text": [
          {
            "text": "KI kann Stimmen nachmachen.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Betrüger rufen an. Die Stimme klingt wie deine Familie.",
            "pictogram": "pikto-fraud"
          },
          {
            "text": "Die Stimme sagt: Ich brauche schnell Geld.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Das nennt man Schockanruf.",
            "pictogram": "pikto-fake"
          }
        ],
        "warning": "Lege auf. Ruf die Person selbst an. Nutze die bekannte Telefon-Nummer.",
        "practice": {
          "question": "Ein Anruf: Hier ist die Polizei. Ihr Sohn hatte einen Unfall. Er braucht sofort 3000 Euro. Im Hintergrund weint eine Stimme wie dein Sohn. Was machst du?",
          "schluessel": "Ein Anruf: Die Stimme klingt wie dein Bruder. Er will sofort Geld. Was ist besser?",
          "pictogram": "pikto-money",
          "answers": [
            "Ich zahle. Ich habe doch seine Stimme gehört.",
            "Ich lege auf. Ich rufe meinen Sohn selbst an.",
            "Ich lege auf. Ich rufe selbst die 110 an."
          ],
          "correctIndex": 1,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            "Die Stimme kann mit KI gefälscht sein. Die echte Polizei fordert nie Geld am Telefon.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Bei der 110 ist die echte Polizei. Dort kannst du nachfragen."
          ],
          "feedbackCorrect": "Du legst auf. Du rufst selbst an. So merkst du den Betrug. Die echte Polizei fordert nie Geld am Telefon.",
          "remember": "Bei Geld-Anrufen lege ich auf und rufe selbst zurück."
        },
        "pictogram": "pikto-fake"
      },
      {
        "title": "Nachrichten prüfen",
        "module": "Prüfen",
        "icon": "check",
        "text": [
          {
            "text": "Du kannst Nachrichten prüfen.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Diese Fragen helfen dir.",
            "pictogram": "pikto-ask"
          }
        ],
        "bullets": [
          {
            "text": "Wer hat das geschrieben?",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Steht das auch bei bekannten Nachrichten-Seiten?",
            "pictogram": "pikto-message"
          },
          {
            "text": "Wie alt ist die Nachricht?",
            "pictogram": "pikto-message"
          },
          {
            "text": "Gibt es eine Quelle?",
            "pictogram": "pikto-fake"
          }
        ],
        "practice": {
          "question": "Jemand teilt eine Nachricht: Starker Sturm kommt. Alle Züge fallen aus. Du schaust genau hin: Die Nachricht ist von 2019. Was machst du?",
          "schluessel": "Eine schlimme Nachricht steht nur auf einer unbekannten Seite. Was ist besser?",
          "pictogram": "pikto-stranger",
          "answers": [
            "Ich sage alle Termine ab. Der Sturm kommt ja.",
            "Ich schaue bei der Bahn nach: Fahren heute Züge?",
            "Ich teile sie nicht. Die Nachricht ist alt."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            "Die Nachricht ist alt. Der Sturm war 2019. Schau erst nach: Was gilt heute?",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            "Die Bahn weiß am besten: Das gilt heute.",
            null
          ],
          "feedbackCorrect": "Alte Nachrichten wirken wie neu. Das Datum zeigt dir: Die Nachricht gilt nicht mehr.",
          "remember": "Ich prüfe Nachrichten bei bekannten Seiten."
        },
        "pictogram": "pikto-fake"
      },
      {
        "title": "Die Nachricht will dich aufregen",
        "warning": "Deine Gefühle sind richtig. Aber die Nachricht will dich aufregen. Das ist der Trick. Prüfe zuerst.",
        "module": "Prüfen",
        "icon": "warning",
        "text": [
          {
            "text": "Fake News machen oft starke Gefühle.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Zum Beispiel Wut oder Angst.",
            "pictogram": "pikto-feel"
          },
          {
            "text": "Deine Gefühle sind richtig.",
            "pictogram": "pikto-feel"
          },
          {
            "text": "Aber die Nachricht will dich aufregen. Das ist der Trick.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Bei Aufregung prüfst du erst.",
            "pictogram": "pikto-search"
          }
        ],
        "practice": {
          "question": "Du liest: Die Stadt schließt alle Schwimm-Bäder. Für immer. Du gehst gern schwimmen. Du bist sehr wütend. Unter der Nachricht steht: Teile das sofort. Was machst du?",
          "schluessel": "Eine Nachricht macht dich sehr wütend. Was ist besser?",
          "pictogram": "pikto-message",
          "answers": [
            "Ich prüfe erst: Stimmt die Nachricht?",
            "Ich teile es sofort. Meine Wut ist doch richtig.",
            "Ich warte bis morgen. Dann schaue ich noch einmal."
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            null,
            "Deine Gefühle sind richtig. Aber die Nachricht will dich aufregen. Das ist der Trick. Prüf erst: Stimmt das?",
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Eine Nacht Abstand hilft. Morgen prüfst du in Ruhe."
          ],
          "feedbackCorrect": "Deine Wut ist richtig. Aber bei Aufregung prüfst du erst. Die Nachricht will: Du sollst schnell teilen.",
          "remember": "Bei Aufregung prüfe ich erst."
        },
        "pictogram": "pikto-fake"
      },
      {
        "title": "Nicht einfach weiterleiten",
        "module": "Prüfen",
        "icon": "stop",
        "text": [
          {
            "text": "Leite gefälschte Nachrichten nicht weiter. Sonst glauben immer mehr Menschen die Lüge.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Darum gilt: Erst prüfen. Dann teilen.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Im Zweifel: Nicht teilen.",
            "pictogram": "pikto-no"
          }
        ],
        "practice": {
          "question": "Eine Freundin schickt dir: Achtung, in diesem Joghurt ist Glas. Schick das an alle. Du findest nichts dazu im Internet. Was machst du?",
          "schluessel": "Stimmt eine Nachricht? Du bist nicht sicher. Was ist besser?",
          "pictogram": "pikto-message",
          "answers": [
            "Ich schicke es weiter. Es kann ja nicht schaden.",
            "Ich schicke es nicht weiter.",
            "Ich frage meine Freundin: Woher hast du das?"
          ],
          "correctIndex": 1,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            "Eine falsche Warnung macht vielen Menschen Angst. Und die Lüge verbreitet sich. Im Zweifel teilst du nicht.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "So merkst du: Gibt es eine echte Quelle?"
          ],
          "feedbackCorrect": "Du bist nicht sicher. Im Zweifel teilst du die Nachricht nicht.",
          "remember": "Im Zweifel teile ich nicht."
        },
        "pictogram": "pikto-fake"
      },
      {
        "title": "Was kann ich tun?",
        "module": "Hilfe",
        "icon": "help",
        "text": [
          {
            "text": "Du kannst dich schützen.",
            "pictogram": "pikto-help"
          },
          {
            "text": "Diese Regeln helfen dir.",
            "pictogram": "pikto-help"
          }
        ],
        "bullets": [
          {
            "text": "Ich glaube nicht alles sofort.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Ich prüfe: Wer schreibt das? Steht das auch woanders?",
            "pictogram": "pikto-message"
          },
          {
            "text": "Bei starken Gefühlen mache ich langsam.",
            "pictogram": "pikto-feel"
          },
          {
            "text": "Im Zweifel teile ich nicht.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Ich kann eine vertraute Person fragen.",
            "pictogram": "pikto-ask"
          }
        ],
        "warning": "Hast du Angst oder Wut? Halte erst inne. Teile die Nachricht nicht sofort.",
        "success": "Nicht teilen im Zweifel schützt dich und andere.",
        "practice": {
          "question": "Dein Kollege zeigt dir eine Nachricht. Er ist sehr aufgeregt. Er sagt: Das musst du sofort teilen. Sonst bist du schuld. Was machst du?",
          "schluessel": "Eine Nachricht macht dich wütend. Du sollst sie sofort teilen. Was machst du?",
          "pictogram": "pikto-feel",
          "answers": [
            "Ich teile sie. Ich will nicht schuld sein.",
            "Ich schaue mit ihm zusammen nach: Stimmt das?",
            "Ich sage: Ich prüfe das erst."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            "Erst prüfen ist keine Schuld. Der Druck ist ein Warnzeichen. Prüf zuerst.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            "Zu zweit sieht man mehr. Dein Kollege lernt das Prüfen gleich mit.",
            null
          ],
          "feedbackCorrect": "Du lässt dich nicht drängen. Bei starken Gefühlen prüfst du zuerst.",
          "remember": "Bei starken Gefühlen prüfe ich zuerst."
        },
        "remember": "Ich glaube nicht alles sofort. Ich prüfe.",
        "pictogram": "pikto-help"
      },
      {
        "title": "Das merke ich mir",
        "module": "Merken",
        "icon": "remember",
        "text": [
          {
            "text": "Du hast viel über Fakes gelernt.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Diese Sätze kannst du dir merken.",
            "pictogram": "pikto-done"
          }
        ],
        "bullets": [
          {
            "text": "Nicht alles im Internet ist wahr.",
            "pictogram": "pikto-link"
          },
          {
            "text": "Bilder, Videos und Stimmen können gefälscht sein.",
            "pictogram": "pikto-photo"
          },
          {
            "text": "Aufregende Nachrichten prüfe ich erst.",
            "pictogram": "pikto-feel"
          },
          {
            "text": "Erst prüfen. Dann teilen.",
            "pictogram": "pikto-done"
          },
          {
            "text": "Ich darf mir Unterstützung holen.",
            "pictogram": "pikto-help"
          }
        ],
        "remember": "Erst prüfen. Dann glauben.",
        "pictogram": "pikto-done"
      }
    ],
    "quizQuestions": [
      {
        "nachFehler": true,
        "hinweis": "Unglaublich und falsch. Dafür gibt es ein Wort in diesem Thema.",
        "question": "Eine Nachricht klingt unglaublich. Sie stimmt nicht. Wie nennt man das?",
        "pictogram": "pikto-fake",
        "answers": [
          "Eine Werbung im Internet.",
          "Eine Fake-Nachricht.",
          "Ein Witz unter Freunden."
        ],
        "correctIndex": 1,
        "feedbackCorrect": "Falsche Nachrichten heißen Fake News. Jemand verbreitet sie mit Absicht.",
        "feedbackWrong": [
          "Werbung will verkaufen. Hier geht es um eine Lüge.",
          null,
          "Ein Witz will niemanden täuschen. Fake-Nachrichten schon."
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Überlege: KI macht Bilder. Wie gut sehen die aus?",
        "question": "Kann KI Fotos fälschen?",
        "pictogram": "pikto-photo",
        "answers": [
          "Nein, niemals. Fotos sind immer echt.",
          "Ja, sehr echt aussehende Fotos.",
          "Nur mit teuren Geräten."
        ],
        "correctIndex": 1,
        "feedbackCorrect": "KI-Bilder können sehr echt aussehen. Viele KI-Bilder haben keine Fehler mehr.",
        "feedbackWrong": [
          "KI kann sehr echte Fotos fälschen.",
          null,
          "Dafür reicht heute ein Handy."
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Fake und Video. Was ergibt das zusammen?",
        "question": "Was ist ein Deepfake?",
        "pictogram": "pikto-video",
        "answers": [
          "Ein besonders echtes Video.",
          "Ein sehr langes Video.",
          "Ein gefälschtes Video."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Ein Deepfake ist ein gefälschtes Video. KI tauscht darin Gesicht oder Stimme aus.",
        "feedbackWrong": [
          "Ein Deepfake sieht oft echt aus. Aber er ist gefälscht.",
          "Die Länge ist egal. Ein Deepfake ist gefälscht.",
          null
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Eine Stimme kann man nachmachen. Wie prüfst du, wer da anruft?",
        "question": "Dein Handy klingelt. Die Stimme klingt wie dein Bruder. Er sagt: Ich brauche sofort Geld. Bitte schick es jetzt. Was machst du?",
        "pictogram": "pikto-money",
        "answers": [
          "Auflegen und selbst zurückrufen.",
          "Sofort Geld senden. Ich kenne die Stimme.",
          "Nach dem Namen fragen."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Stimmen können mit KI gefälscht sein. Darum legst du auf. Du rufst selbst zurück. Du nimmst die bekannte Nummer.",
        "feedbackWrong": [
          null,
          "Die Stimme kann mit KI gefälscht sein.",
          "Einen Namen kann jeder sagen. Ruf lieber selbst zurück."
        ],
        "schluessel": "Ein Anruf will sofort Geld. Die Stimme klingt bekannt. Was ist besser?",
        "id": "fakes/quiz/stimme-bruder"
      },
      {
        "nachFehler": true,
        "hinweis": "Starke Gefühle sind oft gewollt. Was heißt das für dich?",
        "question": "Eine Nachricht macht dich sehr wütend. Was bedeutet das?",
        "pictogram": "pikto-message",
        "answers": [
          "Ein Warnzeichen. Ich prüfe nach.",
          "Die Nachricht stimmt bestimmt.",
          "Ich schicke sie schnell weiter."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Starke Gefühle beweisen nicht: Die Nachricht stimmt. Du prüfst zuerst.",
        "feedbackWrong": [
          null,
          "Wut sagt nichts über die Wahrheit.",
          "Ohne Prüfung schickst du vielleicht etwas Falsches weiter. Prüfe erst."
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Frag dich: Was passiert, wenn du etwas Falsches weiterschickst?",
        "question": "Stimmt eine Nachricht? Du bist unsicher. Was machst du?",
        "pictogram": "pikto-message",
        "answers": [
          "Ich leite sie an alle weiter.",
          "Ich leite sie an Freunde weiter.",
          "Ich leite sie nicht weiter."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Teilst du eine falsche Nachricht? Dann glauben noch mehr Menschen die Lüge. Darum gilt: Im Zweifel nicht teilen.",
        "feedbackWrong": [
          "So kannst du falsche Nachrichten weitergeben.",
          "Auch Freunde schicken weiter. Warte lieber.",
          null
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Überlege: Wo stehen Nachrichten, denen man trauen kann?",
        "question": "Wie kannst du eine Nachricht prüfen?",
        "pictogram": "pikto-message",
        "answers": [
          "Auf bekannten Nachrichten-Seiten nachschauen.",
          "Auf das Bild schauen: Ist es schön?",
          "Zählen: Wie oft haben andere sie geteilt?"
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Wichtige Nachrichten stehen bei mehreren bekannten Nachrichten-Seiten. Steht die Nachricht dort nicht? Dann ist Vorsicht wichtig.",
        "feedbackWrong": [
          null,
          "Du prüfst die Quelle, nicht das Aussehen.",
          "Oft geteilt heißt nicht wahr."
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Schnelles Geld und ein bekanntes Gesicht. Passt das zusammen?",
        "question": "Ein Promi verspricht im Video schnelles Geld. Was ist das oft?",
        "pictogram": "pikto-money",
        "answers": [
          "Ein guter Tipp für schnelles Geld.",
          "Ein gefälschtes Video. Betrug.",
          "Werbung von dem Promi."
        ],
        "correctIndex": 1,
        "feedbackCorrect": "Solche Videos sind oft mit KI gefälscht. Betrüger wollen so dein Geld stehlen. Mach da nicht mit.",
        "feedbackWrong": [
          "Solche Videos sind oft Betrug.",
          null,
          "Der Promi weiß meist nichts davon. Das Video ist gefälscht."
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Beim Weiterschicken machst du die Nachricht größer.",
        "question": "Bevor du eine Nachricht teilst: Was machst du?",
        "pictogram": "pikto-message",
        "answers": [
          "Erst teilen, dann prüfen.",
          "Teilen und dazu schreiben: weiß nicht.",
          "Erst prüfen, dann teilen."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Teilst du eine falsche Nachricht? Dann verbreitet sie sich weiter. Darum gilt: Erst prüfen. Dann teilen.",
        "feedbackWrong": [
          "Prüfe eine Nachricht erst. Dann teile sie.",
          "Der Hinweis geht beim Weiterschicken verloren.",
          null
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Überlege: Kann jeder Mensch alles ins Internet schreiben?",
        "question": "Ist alles im Internet wahr?",
        "pictogram": "pikto-search",
        "answers": [
          "Ja, alles ist wahr.",
          "Nein, nicht alles ist wahr.",
          "Ja. Mit einem Foto ist es wahr."
        ],
        "correctIndex": 1,
        "feedbackCorrect": "Jeder kann etwas ins Internet schreiben. Darum ist nicht alles im Internet wahr.",
        "feedbackWrong": [
          "Nicht alles im Internet ist wahr.",
          null,
          "Ein Foto kann gefälscht sein."
        ]
      }
    ],
    "helpQuestions": [
      "Wer hat diese Nachricht geschrieben?",
      "Steht das auch bei bekannten Nachrichten-Seiten?",
      "Macht die Nachricht starke Gefühle?",
      "Kann das Bild oder Video gefälscht sein?",
      "Brauche ich Unterstützung?"
    ],
    "memoryRules": [
      "Nicht alles im Internet ist wahr.",
      "Bilder und Videos können gefälscht sein.",
      "Stimmen am Telefon können gefälscht sein.",
      "Aufregende Nachrichten prüfe ich erst.",
      "Erst prüfen. Dann teilen.",
      "Bei Geld-Anrufen rufe ich selbst zurück.",
      "Ich darf mir Unterstützung holen."
    ],
    "einfachLessons": [
      {
        "title": "Was ist eine Fake-Nachricht?",
        "module": "Einfach",
        "pictogram": "pikto-fake",
        "icon": "fake",
        "text": [
          "Eine Fake-Nachricht ist eine Lüge.",
          "Sie sieht aus wie eine echte Nachricht.",
          "Aber sie stimmt nicht.",
          "Manchmal ist sie auch ein Bild.",
          "Jemand hat das Bild verändert."
        ],
        "remember": "Fake-Nachrichten sind Lügen.",
        "vorbildWer": "Tilda",
        "vorbild": [
          "Tilda liest: Ein bekannter Sänger ist gestorben.",
          "Die Nachricht steht nur auf einer Seite.",
          "Tilda merkt: Das kann eine Lüge sein."
        ]
      },
      {
        "title": "Wie erkennst du Fakes?",
        "module": "Einfach",
        "pictogram": "pikto-fake",
        "icon": "fake",
        "text": [
          "Du liest eine Nachricht.",
          "Sie macht dich sehr aufgeregt.",
          "Das kann ein Zeichen für einen Fake sein.",
          "Du überlegst kurz.",
          "Du prüfst auf einer anderen Seite.",
          "Oder du fragst eine vertraute Person."
        ],
        "remember": "Erst prüfen. Dann teilen.",
        "vorbildWer": "Alex",
        "vorbild": [
          "Eine Nachricht macht Alex sehr wütend.",
          "Alex macht Stopp.",
          "Er prüft die Nachricht zuerst."
        ]
      },
      {
        "title": "Was tust du bei Fakes?",
        "module": "Einfach",
        "pictogram": "pikto-no",
        "icon": "stop",
        "text": [
          "Du erkennst eine Fake-Nachricht.",
          "Du schickst sie nicht weiter.",
          "Du löschst sie.",
          "Ein Freund hat sie dir geschickt? Du kannst ihm schreiben: Die Nachricht stimmt nicht.",
          "Du willst mit jemandem darüber sprechen? Das geht auch."
        ],
        "remember": "Fakes nicht weiterleiten.",
        "vorbildWer": "Tilda",
        "vorbild": [
          "Tilda erkennt eine Fake-Nachricht.",
          "Sie schickt sie nicht weiter.",
          "Sie löscht die Nachricht."
        ]
      }
    ],
    "miniQuestion": {
      "question": "Was machst du bei einer unglaublichen Nachricht?",
      "answers": [
        "Erst prüfen, dann teilen",
        "Sofort weiterleiten",
        "Sofort glauben"
      ],
      "correct": 0,
      "explanation": "Erst prüfen ist richtig. Nicht alles im Internet ist wahr."
    },
    "einfachQuiz": [
      0,
      4,
      5
    ]
  },
  {
    "id": "betrug",
    "title": "Betrug erkennen und vermeiden",
    "icon": "betrug",
    "desc": "Betrug erkennen: Phishing, falsche Gewinne und Tricks",
    "transfer": "Erzähle heute einer Person von einem Trick aus diesem Thema. So schützt ihr euch beide.",
    "selfAssessment": {
      "question": "Weißt du, wie Betrüger im Internet vorgehen?",
      "pictogram": "pikto-fraud",
      "options": [
        "Noch nicht so genau",
        "Ein bisschen",
        "Schon ziemlich gut"
      ]
    },
    "learningGoals": [
      "Wie Betrüger vorgehen",
      "Welche Tricks du erkennst",
      "Was du tust, wenn du betrogen wirst"
    ],
    "lessons": [
      {
        "title": "Start",
        "module": "Start",
        "icon": "betrug",
        "text": [
          {
            "text": "Stell dir vor: Eine SMS sagt: Du hast gewonnen.",
            "pictogram": "pikto-fraud"
          },
          {
            "text": "Du sollst nur schnell etwas bezahlen."
          },
          {
            "text": "Was machst du? Das lernst du hier."
          },
          {
            "text": "Betrug kann jedem Menschen passieren.",
            "pictogram": "pikto-people"
          },
          {
            "text": "Betrug ist nie deine Schuld.",
            "pictogram": "pikto-feel"
          },
          {
            "text": "Betrüger wollen dein Geld oder deine Daten.",
            "pictogram": "pikto-fraud"
          },
          {
            "text": "Du lernst die bekannten Tricks.",
            "pictogram": "pikto-fraud"
          },
          {
            "text": "Wer die Tricks kennt, ist besser geschützt.",
            "pictogram": "pikto-fraud"
          },
          {
            "text": "Du kannst jederzeit Pause machen.",
            "pictogram": "pikto-pause"
          }
        ],
        "pictogram": "pikto-fraud"
      },
      {
        "title": "Was ist Phishing?",
        "module": "Grundwissen",
        "icon": "link",
        "text": [
          {
            "text": "Phishing ist ein Trick mit falschen Nachrichten.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Die Nachricht sieht aus wie von deiner Bank oder einer Firma.",
            "pictogram": "pikto-message"
          },
          {
            "text": "In der Nachricht ist ein Link.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Der Link führt zu einer falschen Seite. Dort sollen deine Daten gestohlen werden.",
            "pictogram": "pikto-location"
          }
        ],
        "examples": [
          "Eine E-Mail sagt: Ihr Konto wird gesperrt. Klicken Sie hier.",
          "Eine SMS sagt: Bestätigen Sie Ihre Bank-Daten."
        ],
        "practice": {
          "question": "Eine E-Mail sieht aus wie von deiner Bank. Darin steht: Bitte bestätigen Sie Ihre Daten. Tippen Sie auf den Link. Was machst du?",
          "schluessel": "Eine E-Mail von der Bank sagt: Klick sofort auf den Link. Was ist besser?",
          "pictogram": "pikto-bank",
          "answers": [
            "Ich tippe auf den Link. Die E-Mail sieht echt aus.",
            "Ich tippe nicht. Ich rufe meine Bank selbst an.",
            "Ich antworte auf die E-Mail. Ich frage: Seid ihr echt?"
          ],
          "correctIndex": 1,
          "feedbackWrong": [
            "Betrüger können das Zeichen von der Bank leicht kopieren. Das Aussehen ist kein Beweis. Deine Bank fragt nie per E-Mail nach deinen Daten.",
            null,
            "Die Antwort geht an die Betrüger. Sie schreiben dann: Ja, wir sind echt. Ruf lieber deine Bank selbst an."
          ],
          "feedbackCorrect": "Deine Bank fragt nie per E-Mail nach deinen Daten. Der Link kann zu einer falschen Seite führen.",
          "remember": "Meine Bank fragt nie per E-Mail nach meinen Daten."
        },
        "pictogram": "pikto-data"
      },
      {
        "title": "Falsche Nachrichten erkennen",
        "module": "Grundwissen",
        "icon": "warning",
        "text": [
          {
            "text": "Betrugs-Nachrichten haben oft die gleichen Zeichen.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Diese Warnzeichen kannst du lernen.",
            "pictogram": "pikto-data"
          }
        ],
        "bullets": [
          {
            "text": "Die Nachricht drängt: Sofort! Schnell! Letzte Chance!",
            "pictogram": "pikto-location"
          },
          {
            "text": "Die Nachricht droht: Sonst wird Ihr Konto gesperrt.",
            "pictogram": "pikto-lock"
          },
          {
            "text": "Du sollst auf einen Link tippen.",
            "pictogram": "pikto-link"
          },
          {
            "text": "Du sollst Daten eingeben oder Geld zahlen.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Die Nachricht kommt überraschend.",
            "pictogram": "pikto-message"
          }
        ],
        "remember": "Stress und Drohung sind Warnzeichen.",
        "pictogram": "pikto-data"
      },
      {
        "title": "Der Paket-Trick",
        "module": "Tricks",
        "icon": "report",
        "text": [
          {
            "text": "Eine SMS sagt: Ihr Paket wartet.",
            "pictogram": "pikto-pause"
          },
          {
            "text": "Du sollst eine kleine Gebühr zahlen.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Oder du sollst auf einen Link tippen.",
            "pictogram": "pikto-link"
          },
          {
            "text": "Das ist fast immer Betrug.",
            "pictogram": "pikto-fraud"
          }
        ],
        "warning": "Echte Paket-Dienste fordern kein Geld per SMS.",
        "practice": {
          "question": "Du wartest auf ein Paket. Eine SMS sagt: Ihr Paket kann nicht geliefert werden. Zahlen Sie 2 Euro Zoll über diesen Link. Was machst du?",
          "schluessel": "Eine SMS: Zahlen Sie 2 Euro Zoll für Ihr Paket. Was ist besser?",
          "pictogram": "pikto-money",
          "answers": [
            "Ich zahle. Ich warte ja wirklich auf ein Paket.",
            "Ich schaue selbst beim Paket-Dienst nach: Wo ist mein Paket?",
            "Ich zahle nicht. Ich tippe nicht auf den Link."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            "Viele Menschen warten gerade auf ein Paket. Darum klappt der Trick so oft. Die Betrüger wollen deine Bank-Daten. Es geht nicht um 2 Euro.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            "Dort siehst du: Wo ist dein Paket wirklich? Den Link aus der SMS brauchst du nicht.",
            null
          ],
          "feedbackCorrect": "Solche SMS sind fast immer Betrug. Echte Paket-Dienste fordern kein Geld per SMS.",
          "remember": "Paket-SMS mit Geld-Forderung sind Betrug."
        },
        "pictogram": "pikto-fraud"
      },
      {
        "title": "Der Hallo-Mama-Trick",
        "module": "Tricks",
        "icon": "message",
        "text": [
          {
            "text": "In einer Chat-Nachricht steht: Hallo Mama, hallo Papa.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Ich habe eine neue Nummer.",
            "pictogram": "pikto-fraud"
          },
          {
            "text": "Mein Handy ist kaputt. Ich brauche schnell Geld.",
            "pictogram": "pikto-screen"
          },
          {
            "text": "Das ist ein bekannter Betrug.",
            "pictogram": "pikto-fraud"
          }
        ],
        "practice": {
          "question": "Eine fremde Nummer schreibt im Chat: Hallo, ich bin es, dein Bruder. Mein Handy ist kaputt. Das ist meine neue Nummer. Kannst du mir heute 300 Euro überweisen? Was machst du?",
          "schluessel": "Eine fremde Nummer schreibt: Ich bin dein Kind, brauche Geld. Was ist besser?",
          "pictogram": "pikto-money",
          "answers": [
            "Ich rufe meinen Bruder unter der alten Nummer an.",
            "Ich überweise. Mein Bruder braucht ja Hilfe.",
            "Ich schreibe zurück: Bist du es wirklich?"
          ],
          "correctIndex": 0,
          "feedbackWrong": [
            null,
            "Das ist ein bekannter Trick. Die neue Nummer kann Betrügern gehören. Ruf erst die alte Nummer an.",
            "Betrüger antworten einfach: Ja, ich bin es. Sicher bist du erst nach einem Anruf bei der alten Nummer."
          ],
          "feedbackCorrect": "Unter der alten Nummer erreichst du deinen echten Bruder. So merkst du den Betrug.",
          "remember": "Bei Geld-Nachrichten rufe ich die bekannte Nummer an."
        },
        "pictogram": "pikto-fraud"
      },
      {
        "title": "Schockanrufe",
        "module": "Tricks",
        "icon": "stop",
        "text": [
          {
            "text": "Ein Anruf macht dir große Angst.",
            "pictogram": "pikto-feel"
          },
          {
            "text": "Zum Beispiel: Ihr Kind hatte einen Unfall. Wir brauchen Geld.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Mit KI kann die Stimme sogar echt klingen.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Auch falsche Polizisten rufen an.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Das ist ein Trick. Der Anruf ist nicht echt.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Sprich danach mit einer vertrauten Person.",
            "pictogram": "pikto-help"
          }
        ],
        "warning": "Leg auf. Ruf die Person selbst an. Nutze die bekannte Nummer. Die echte Polizei fordert nie Geld am Telefon.",
        "remember": "Bei Angst-Anrufen lege ich auf. Ich rufe selbst zurück.",
        "practice": {
          "question": "Ein Mann ruft an: Hier ist die Polizei. In Ihrer Straße sind Einbrecher. Geben Sie Ihr Geld einem Kollegen. Er kommt gleich zu Ihnen. Dann ist es sicher. Was machst du?",
          "schluessel": "Ein Anrufer sagt: Ich bin Polizist. Geben Sie mir Ihr Geld. Was ist besser?",
          "pictogram": "pikto-money",
          "answers": [
            "Ich lege auf. Die Polizei holt kein Geld ab.",
            "Ich gebe ihm das Geld. Bei der Polizei ist es sicher.",
            "Ich lege auf. Ich rufe selbst die 110 an."
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            null,
            "Die echte Polizei fordert nie Geld am Telefon. Der Kollege an der Tür ist ein Betrüger. Dein Geld ist dann weg.",
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Bei der 110 ist die echte Polizei. Dort kannst du den Anruf melden."
          ],
          "feedbackCorrect": "Du legst auf. Die echte Polizei fordert nie Geld. Sie holt auch kein Geld ab.",
          "remember": "Die echte Polizei fordert nie Geld."
        },
        "pictogram": "pikto-fraud"
      },
      {
        "title": "Liebe im Internet",
        "module": "Tricks",
        "icon": "warning",
        "pictogram": "pikto-fraud",
        "text": [
          {
            "text": "Manche Menschen suchen Liebe im Internet.",
            "pictogram": "pikto-people"
          },
          {
            "text": "Das ist in Ordnung.",
            "pictogram": "pikto-done"
          },
          {
            "text": "Aber manche Menschen lügen dabei.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Eine fremde Person schreibt dir jeden Tag liebe Worte.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Ihr trefft euch aber nie.",
            "pictogram": "pikto-stranger"
          },
          {
            "text": "Dann bittet die Person um Geld.",
            "pictogram": "pikto-money"
          },
          {
            "text": "Das Foto kann gefälscht sein. Auch die Stimme kann gefälscht sein.",
            "pictogram": "pikto-ki"
          },
          {
            "text": "Du musst das nicht allein entscheiden.",
            "pictogram": "pikto-help"
          },
          {
            "text": "Sprich mit einer vertrauten Person.",
            "pictogram": "pikto-help"
          }
        ],
        "bullets": [
          "Ich schicke kein Geld.",
          "Ich spreche mit einer vertrauten Person.",
          "Ich kann die Person blockieren.",
          "Ich kann Anzeige bei der Polizei machen."
        ],
        "examples": [
          "Eine Person schreibt: Ich liebe dich. Wir haben uns noch nie gesehen.",
          "Eine Person schreibt: Ich brauche Geld für ein Flug-Ticket. Dann besuche ich dich."
        ],
        "warning": "Eine fremde Person bittet dich um Geld. Ihr habt euch noch nie getroffen. Dann schick kein Geld. Sprich zuerst mit einer vertrauten Person.",
        "success": "Betrug kann jedem Menschen passieren. Du musst dich nicht schämen.",
        "remember": "Ich schicke kein Geld an fremde Menschen aus dem Internet.",
        "practice": {
          "question": "Seit 3 Monaten schreibt dir Marco jeden Tag liebe Worte. Ihr habt euch noch nie getroffen. Jetzt schreibt er: Ich will dich endlich besuchen. Schick mir 400 Euro für den Flug. Was machst du?",
          "schluessel": "Eine fremde Person schreibt dir jeden Tag liebe Worte. Ihr habt euch nie getroffen. Jetzt bittet die Person um Geld. Was machst du?",
          "pictogram": "pikto-money",
          "answers": [
            "Ich schicke das Geld. Dann sehen wir uns endlich.",
            "Ich schicke kein Geld. Ich spreche mit jemandem darüber.",
            "Ich schreibe Marco: Ich schicke kein Geld."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            "Deine Gefühle sind echt. Aber du kennst Marco nur aus dem Internet. Erst kommen liebe Worte. Dann kommt die Bitte um Geld. So geht dieser Trick. Schick kein Geld.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            "Das ist ein guter Weg. Reden hilft bei so einer Entscheidung. Wichtig ist: Du schickst kein Geld.",
            null
          ],
          "feedbackCorrect": "Du sagst klar Nein. Wer dich wirklich mag, bleibt trotzdem. Ein Betrüger macht jetzt Druck. Oder er meldet sich nicht mehr.",
          "remember": "Ich schicke kein Geld an fremde Menschen aus dem Internet."
        }
      },
      {
        "title": "Falsche Gewinne",
        "module": "Tricks",
        "icon": "example",
        "text": [
          {
            "text": "Eine Nachricht sagt: Sie haben gewonnen!",
            "pictogram": "pikto-message"
          },
          {
            "text": "Aber du hast bei keinem Gewinnspiel mitgemacht.",
            "pictogram": "pikto-fraud"
          },
          {
            "text": "Du sollst zuerst eine Gebühr zahlen.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Das ist Betrug. Echte Gewinne kosten kein Geld.",
            "pictogram": "pikto-fraud"
          }
        ],
        "practice": {
          "question": "Eine Frau ruft an: Sie haben 5000 Euro gewonnen. Kaufen Sie erst Gutschein-Karten für 100 Euro. Sagen Sie mir die Codes. Dann bekommen Sie den Gewinn. Was machst du?",
          "schluessel": "Du hast angeblich gewonnen. Du sollst erst 50 Euro Gebühr zahlen. Was ist besser?",
          "pictogram": "pikto-money",
          "answers": [
            "Ich lege auf. Ich kaufe keine Karten.",
            "Ich kaufe die Karten. 5000 Euro sind viel Geld.",
            "Ich kaufe erst nur eine Karte für 20 Euro."
          ],
          "correctIndex": 0,
          "feedbackWrong": [
            null,
            "Echte Gewinne kosten kein Geld. Mit den Codes holen sich die Betrüger das Geld von den Karten. Den Gewinn gibt es nicht.",
            "Auch die 20 Euro sind dann weg. Und die Betrüger rufen wieder an. Echte Gewinne kosten kein Geld."
          ],
          "feedbackCorrect": "Echte Gewinne kosten kein Geld. Die Sache mit den Gutschein-Karten ist ein bekannter Trick.",
          "remember": "Echte Gewinne kosten kein Geld."
        },
        "pictogram": "pikto-fraud"
      },
      {
        "title": "Abo-Fallen",
        "module": "Tricks",
        "icon": "warning",
        "text": [
          {
            "text": "Ein Angebot sagt: Kostenlos testen!",
            "pictogram": "pikto-fraud"
          },
          {
            "text": "Ganz unten steht kleingedruckt: Danach kostet es jeden Monat Geld.",
            "pictogram": "pikto-feel"
          },
          {
            "text": "Das nennt man Abo-Falle.",
            "pictogram": "pikto-fraud"
          },
          {
            "text": "Lies erst die Bedingungen genau. Bestelle erst danach.",
            "pictogram": "pikto-fraud"
          }
        ],
        "bullets": [
          {
            "text": "Steht da ein Preis pro Monat?",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Wie lange läuft das Abo?",
            "pictogram": "pikto-fraud"
          },
          {
            "text": "Prüf erst Preis und Laufzeit. Dann entscheidest du.",
            "pictogram": "pikto-fraud"
          }
        ],
        "remember": "Kostenlos kann teuer werden. Ich lese genau.",
        "pictogram": "pikto-fraud"
      },
      {
        "title": "Codes nie weitergeben",
        "warning": "Leg auf. Ruf die Firma selbst an. Nutze die bekannte Nummer.",
        "examples": [
          "Ein Anruf sagt: Ich bin von Ihrer Bank. Sagen Sie mir bitte den Code.",
          "Ein Anruf sagt: Ihr Computer ist kaputt. Ich helfe Ihnen."
        ],
        "module": "Schutz",
        "icon": "lock",
        "text": [
          {
            "text": "Manchmal bekommst du einen Code per SMS.",
            "pictogram": "pikto-lock"
          },
          {
            "text": "Zum Beispiel von der Bank oder zum Anmelden in einer Chat-App.",
            "pictogram": "pikto-screen"
          },
          {
            "text": "Dieser Code ist nur für dich.",
            "pictogram": "pikto-lock"
          },
          {
            "text": "Betrüger fragen nach diesem Code. Gib ihn nie weiter.",
            "pictogram": "pikto-fraud"
          },
          {
            "text": "Betrüger rufen auch an.",
            "pictogram": "pikto-phone"
          },
          {
            "text": "Sie sagen: Ich bin von der Bank. Oder: Ich bin vom Computer-Service.",
            "pictogram": "pikto-phone"
          },
          {
            "text": "Echte Firmen fragen nie nach deinem Code.",
            "pictogram": "pikto-fraud"
          }
        ],
        "practice": {
          "question": "Ein Mann ruft an: Hier ist Ihre Bank. Jemand will Geld von Ihrem Konto stehlen. Sie bekommen gleich einen Code per SMS. Sagen Sie mir den Code. Dann stoppe ich das. Was machst du?",
          "schluessel": "Jemand ruft an und fragt nach dem SMS-Code von deiner Bank. Was ist besser?",
          "pictogram": "pikto-code",
          "answers": [
            "Ich sage den Code nicht. Ich lege auf.",
            "Ich sage den Code. Er will mein Geld ja schützen.",
            "Ich lege auf. Dann rufe ich meine Bank selbst an."
          ],
          "correctIndex": 0,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            null,
            "Der Mann will dein Geld nicht schützen. Mit dem Code kann er Geld von deinem Konto holen. Eine echte Bank fragt nie nach einem Code.",
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Unter deiner bekannten Nummer erreichst du die echte Bank. Dort kannst du fragen: Ist mit meinem Konto alles in Ordnung?"
          ],
          "feedbackCorrect": "Der Code ist nur für dich. Eine echte Bank fragt nie am Telefon nach einem Code.",
          "remember": "Ich gebe nie einen Code weiter."
        },
        "pictogram": "pikto-lock"
      },
      {
        "title": "Vorsicht bei QR-Codes",
        "pictogram": "pikto-code",
        "module": "Schutz",
        "icon": "warning",
        "text": [
          {
            "text": "Ein QR-Code führt zu einer Internet-Seite.",
            "pictogram": "pikto-code"
          },
          {
            "text": "Du siehst vorher nicht: Welche Seite ist das?",
            "pictogram": "pikto-ask"
          },
          {
            "text": "Betrüger kleben falsche QR-Codes über echte.",
            "pictogram": "pikto-fraud"
          },
          {
            "text": "Zum Beispiel am Park-Automaten. Oder in Briefen.",
            "pictogram": "pikto-warning"
          },
          {
            "text": "Ein Aufkleber auf dem Automaten? Dann scanne nicht. Zahle mit Münzen oder in deiner Park-App.",
            "pictogram": "pikto-money"
          },
          {
            "text": "Ein Code in einem Brief? Prüfe erst: Wer schickt den Brief?",
            "pictogram": "pikto-mail"
          }
        ],
        "warning": "Ein falscher QR-Code führt auf eine falsche Seite. Prüfe zuerst die Internet-Adresse. Gib erst danach Daten ein.",
        "practice": {
          "question": "Du willst am Park-Automaten bezahlen. Auf dem Automaten klebt ein Aufkleber mit einem QR-Code. Darauf steht: Hier schnell bezahlen. Was machst du?",
          "schluessel": "Am Park-Automaten klebt ein QR-Code-Aufkleber. Was ist besser?",
          "pictogram": "pikto-code",
          "answers": [
            "Ich zahle in meiner eigenen Park-App.",
            "Ich scanne den Code. Das geht am schnellsten.",
            "Ich scanne nicht. Ich zahle mit Münzen."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            0
          ],
          "feedbackWrong": [
            null,
            "Betrüger kleben falsche Codes über echte. Der Code führt dann auf eine falsche Seite. Zahle lieber mit Münzen oder in deiner eigenen Park-App.",
            null
          ],
          "feedbackAuch": [
            "Deine eigene App kennst du. Den Aufkleber brauchst du dann nicht.",
            null,
            null
          ],
          "feedbackCorrect": "Der Aufkleber kann falsch sein. Mit Münzen bist du sicher.",
          "remember": "Bei einem Aufkleber scanne ich den Code nicht."
        },
        "remember": "Bei einem Aufkleber scanne ich den Code nicht."
      },
      {
        "title": "Was kann ich tun?",
        "module": "Handlungsplan",
        "icon": "help",
        "pictogram": "pikto-plan",
        "text": [
          {
            "text": "Eine Nachricht macht dir Stress.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Oder ein Anruf macht Angst.",
            "pictogram": "pikto-phone"
          },
          {
            "text": "Dann hilft dir dein Plan.",
            "pictogram": "pikto-plan"
          }
        ],
        "bullets": [
          {
            "text": "Ich mache Stopp bei Stress.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Ich zahle nichts sofort.",
            "pictogram": "pikto-money"
          },
          {
            "text": "Ich rufe selbst an. Ich nehme meine bekannte Nummer.",
            "pictogram": "pikto-phone"
          },
          {
            "text": "Ich lese genau. Was kostet das?",
            "pictogram": "pikto-search"
          },
          {
            "text": "Ich frage eine vertraute Person.",
            "pictogram": "pikto-ask"
          }
        ],
        "warning": "Eine echte Bank fragt nie nach deinem Passwort. Auch nicht am Telefon.",
        "success": "Mit deinem Plan bleibst du ruhig. Dann machst du keinen Fehler.",
        "practice": {
          "question": "Ein Anruf: Hier ist Ihr Strom-Anbieter. Ihre Rechnung ist nicht bezahlt. Zahlen Sie sofort am Telefon mit Ihrer Karte. Sonst stellen wir heute den Strom ab. Was machst du?",
          "schluessel": "Ein Anruf sagt: Du musst sofort zahlen. Was machst du?",
          "pictogram": "pikto-phone",
          "answers": [
            "Ich zahle sofort. Ich will den Strom behalten.",
            "Ich lege auf. Ich rufe selbst beim Strom-Anbieter an.",
            "Ich lege auf. Ich schaue in meine letzte Rechnung."
          ],
          "correctIndex": 1,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            "Genau darauf setzen Betrüger. Das Geld ist dann meistens weg. Leg lieber auf. Und ruf selbst an.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Dort siehst du: Ist wirklich etwas offen? Und dort steht die echte Nummer."
          ],
          "feedbackCorrect": "Selbst anrufen ist am sichersten. Nimm deine bekannte Nummer. Sie steht auf deiner Rechnung.",
          "remember": "Ich lege auf. Ich rufe selbst an."
        },
        "remember": "Ich zahle nie sofort. Ich frage erst."
      },
      {
        "title": "Was tun nach einem Betrug?",
        "module": "Hilfe",
        "icon": "help",
        "text": [
          {
            "text": "Betrug kann jedem passieren.",
            "pictogram": "pikto-fraud"
          },
          {
            "text": "Du musst dich nicht schämen.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Wichtig ist: Hol dir schnell Hilfe.",
            "pictogram": "pikto-help"
          }
        ],
        "bullets": [
          {
            "text": "Sag einer vertrauten Person Bescheid.",
            "pictogram": "pikto-help"
          },
          {
            "text": "Bei Bank-Daten: Ruf sofort die Bank an. Lass die Karte sperren.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Der Sperr-Notruf ist die 116 116.",
            "pictogram": "pikto-help"
          },
          {
            "text": "Du kannst Anzeige bei der Polizei machen.",
            "pictogram": "pikto-help"
          },
          {
            "text": "Heb die Nachricht als Beweis auf.",
            "pictogram": "pikto-message"
          }
        ],
        "remember": "Betrug ist nicht meine Schuld. Ich hole mir Hilfe.",
        "pictogram": "pikto-help"
      },
      {
        "title": "Das merke ich mir",
        "module": "Merken",
        "icon": "remember",
        "text": [
          {
            "text": "Du kennst jetzt die wichtigsten Tricks.",
            "pictogram": "pikto-fraud"
          },
          {
            "text": "Diese Sätze kannst du dir merken.",
            "pictogram": "pikto-done"
          }
        ],
        "bullets": [
          {
            "text": "Stress und Drohung sind Warnzeichen.",
            "pictogram": "pikto-feel"
          },
          {
            "text": "Ich tippe nicht auf fremde Links.",
            "pictogram": "pikto-link"
          },
          {
            "text": "Ich gebe nie Codes oder Bank-Daten weiter.",
            "pictogram": "pikto-data"
          },
          {
            "text": "Echte Gewinne kosten kein Geld.",
            "pictogram": "pikto-done"
          },
          {
            "text": "Bei Geld-Forderungen rufe ich selbst zurück.",
            "pictogram": "pikto-done"
          },
          {
            "text": "Nach einem Betrug hole ich mir sofort Hilfe.",
            "pictogram": "pikto-location"
          }
        ],
        "remember": "Ich lasse mich nicht drängen.",
        "pictogram": "pikto-done"
      }
    ],
    "quizQuestions": [
      {
        "nachFehler": true,
        "hinweis": "Phishing kommt von Angeln. Was wollen Betrüger damit fangen?",
        "question": "Was ist Phishing?",
        "pictogram": "pikto-fraud",
        "answers": [
          "Ein Trick mit falschen Nachrichten.",
          "Ein Spiel. Man angelt dort Fische.",
          "Ein Computer-Virus."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Phishing ist ein Trick mit falschen Nachrichten. Ein Link führt zu einer falschen Seite. Dort wollen Betrüger deine Daten stehlen.",
        "feedbackWrong": [
          null,
          "Phishing ist kein Spiel. Es ist Betrug.",
          "Ein Virus ist ein Programm. Phishing ist eine falsche Nachricht."
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Warum will jemand, dass du keine Zeit zum Nachdenken hast?",
        "question": "Eine E-Mail drängt: Sofort klicken! Was bedeutet das?",
        "pictogram": "pikto-mail",
        "answers": [
          "Ein Warnzeichen.",
          "Das ist normal.",
          "Die Sache ist wirklich eilig."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Betrüger machen oft Stress. Dann denkst du weniger nach. Darum ist Stress ein Warnzeichen.",
        "feedbackWrong": [
          null,
          "Auch eine bekannte Stelle kann dich zur Eile drängen. Prüfe die Nachricht zuerst.",
          "Die Sache kann dringend sein. Das macht den Link nicht sicher. Stoppe kurz. Prüfe die Nachricht."
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Frag dich: Hast du überhaupt ein Paket bestellt?",
        "question": "Eine SMS: Zahlen Sie Gebühr für Ihr Paket. Was machst du?",
        "pictogram": "pikto-money",
        "answers": [
          "Schnell zahlen. Es ist ja wenig.",
          "Nicht zahlen, nicht antippen.",
          "Die SMS beantworten."
        ],
        "correctIndex": 1,
        "feedbackCorrect": "Echte Paket-Dienste fordern kein Geld per SMS. Darum sind solche SMS fast immer Betrug.",
        "feedbackWrong": [
          "Paket-SMS mit Geld-Forderung sind Betrug.",
          null,
          "Eine Antwort zeigt: Hier liest jemand. Antworte lieber nicht."
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Die Nummer ist neu. Woher weißt du, wer schreibt?",
        "question": "Hallo Mama, neue Nummer, brauche Geld. Was machst du?",
        "pictogram": "pikto-money",
        "answers": [
          "Sofort Geld senden.",
          "Auf die neue Nummer schreiben.",
          "Die alte, bekannte Nummer anrufen."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Die neue Nummer kann von einem Betrüger sein. Darum rufst du die bekannte Nummer an. So weißt du: Wer schreibt wirklich?",
        "feedbackWrong": [
          "Das ist ein bekannter Betrugs-Trick.",
          "Auf der neuen Nummer sitzt vielleicht der Betrüger.",
          null
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Überlege: Wie arbeitet die echte Polizei?",
        "question": "Fordert die echte Polizei Geld am Telefon?",
        "pictogram": "pikto-money",
        "answers": [
          "Ja, manchmal.",
          "Ja, bei großen Summen.",
          "Nein, niemals."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Die echte Polizei fordert nie Geld am Telefon. Ein solcher Anruf ist ein Trick von Betrügern.",
        "feedbackWrong": [
          "Die echte Polizei fordert nie Geld am Telefon.",
          "Auch dann nicht. Die Polizei fordert nie Geld am Telefon.",
          null
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Ein Gewinn ist ein Geschenk. Kostet ein Geschenk Geld?",
        "question": "Eine SMS: Glückwunsch! Du hast ein Handy gewonnen. Zahl nur 2 Euro für den Versand. Was machst du?",
        "pictogram": "pikto-money",
        "answers": [
          "Ich zahle die 2 Euro. Das ist ja wenig.",
          "Ich zahle nicht. Das ist ein Trick.",
          "Ich zahle. Das ist sicher die Steuer."
        ],
        "correctIndex": 1,
        "feedbackCorrect": "Echte Gewinne kosten kein Geld. Du sollst zuerst zahlen? Dann ist es ein Trick von Betrügern.",
        "feedbackWrong": [
          "Echte Gewinne kosten nie Geld.",
          null,
          "Bei einem echten Gewinn zahlst du vorher nichts."
        ],
        "schluessel": "Du sollst für einen Gewinn erst Geld zahlen. Was stimmt?",
        "id": "betrug/quiz/gewinn-versand"
      },
      {
        "nachFehler": true,
        "hinweis": "Mit dem Code kommt man an dein Konto. Gibst du ihn weg?",
        "question": "Jemand fragt nach deinem SMS-Code. Was machst du?",
        "pictogram": "pikto-code",
        "answers": [
          "Code vorlesen.",
          "Code nur am Telefon sagen.",
          "Code niemals weitergeben."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Mit dem Code können Betrüger dein Konto benutzen. Darum sind Codes nur für dich. Echte Firmen fragen nie nach deinem Code.",
        "feedbackWrong": [
          "Mit dem Code können Betrüger dein Konto benutzen.",
          "Auch am Telefon nicht. Der Code bleibt bei dir.",
          null
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Einen Aufkleber kann man überall aufkleben. Auch über einen echten Code.",
        "question": "Du willst am Park-Automaten bezahlen. Auf dem Automaten klebt ein QR-Code-Aufkleber. Was machst du?",
        "pictogram": "pikto-code",
        "answers": [
          "Nicht scannen. Mit Münzen bezahlen.",
          "Sofort scannen und gleich bezahlen.",
          "Den Aufkleber abziehen."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Betrüger kleben falsche Codes über echte. Darum scannst du den Aufkleber nicht. Zahle mit Münzen oder in deiner eigenen Park-App.",
        "feedbackWrong": [
          null,
          "Betrüger kleben falsche Codes über echte.",
          "Abziehen hilft dir nicht beim Bezahlen. Zahle lieber mit Münzen oder in deiner eigenen Park-App."
        ],
        "schluessel": "Am Automaten klebt ein QR-Code-Aufkleber. Was ist besser?",
        "id": "betrug/quiz/qr-automat"
      },
      {
        "nachFehler": true,
        "hinweis": "Es ist passiert. Was ist jetzt das Wichtigste?",
        "question": "Du hast in einem Shop im Internet bezahlt. Die Ware kommt nicht. Den Shop gibt es nicht mehr. Du merkst: Das war Betrug. Was machst du?",
        "pictogram": "pikto-fraud",
        "answers": [
          "Ich schäme mich und sage nichts.",
          "Ich hole mir sofort Hilfe.",
          "Ich warte erst ein paar Tage."
        ],
        "correctIndex": 1,
        "feedbackCorrect": "Betrug kann jedem passieren. Du musst dich nicht schämen. Schnelle Hilfe ist wichtig. Dann kannst du zum Beispiel deine Karte sperren lassen.",
        "feedbackWrong": [
          "Betrug ist nicht deine Schuld. Hol dir schnell Hilfe.",
          null,
          "Warten macht es schwerer. Hol dir sofort Hilfe."
        ],
        "schluessel": "Du bist auf einen Betrug hereingefallen. Was ist richtig?",
        "id": "betrug/quiz/hereingefallen"
      },
      {
        "nachFehler": true,
        "hinweis": "Diese Nummer gilt in ganz Deutschland. Sie steht in diesem Thema.",
        "question": "Welche Nummer sperrt deine Bank-Karte?",
        "pictogram": "pikto-bank",
        "answers": [
          "110 110",
          "112 112",
          "116 116"
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Der Sperr-Notruf ist die 116 116. Bei manchen Kredit-Karten rufst du deine Bank an.",
        "feedbackWrong": [
          "Das ist nicht die Sperr-Nummer. Der Sperr-Notruf ist die 116 116.",
          "Die 112 ist für Notfälle. Karten sperrt die 116 116.",
          null
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Du kennst die Nummer nicht. Was heißt das für den Link?",
        "question": "Eine SMS hat einen Link von einer fremden Nummer. Was machst du?",
        "pictogram": "pikto-stranger",
        "answers": [
          "Den Link nicht öffnen.",
          "Schnell auf den Link tippen.",
          "Den Link an Freunde schicken."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Ein fremder Link kann zu einer falschen Seite führen. Darum öffnest du ihn nicht.",
        "feedbackWrong": [
          null,
          "Fremde Links können gefährlich sein.",
          "Dann sind auch deine Freunde in Gefahr."
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Denk an das Warnzeichen: Geld, aber kein Treffen.",
        "question": "Seit Wochen schreibt dir jemand aus dem Internet liebe Nachrichten. Ihr habt euch nie getroffen. Jetzt schreibt die Person: Ich brauche Geld für den Arzt. Was machst du?",
        "pictogram": "pikto-money",
        "answers": [
          "Kein Geld schicken. Mit einer vertrauten Person sprechen.",
          "Schnell Geld schicken. Die Person ist sonst traurig.",
          "Die Bank-Daten schicken. Dann holt sie sich das Geld."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Fotos und Stimmen können gefälscht sein. Du weißt nicht: Wer schreibt wirklich? Darum schickst du kein Geld. Und du holst dir Unterstützung.",
        "feedbackWrong": [
          null,
          "Wer dich wirklich mag, bittet dich nicht um Geld. Schick kein Geld.",
          "Bank-Daten gibst du nie weiter. Auch nicht aus Liebe."
        ],
        "schluessel": "Jemand aus dem Internet schreibt dir liebe Worte. Die Person bittet um Geld. Ihr habt euch nie getroffen. Was ist richtig?",
        "id": "betrug/quiz/liebe-geld"
      },
      {
        "nachFehler": true,
        "id": "betrug/quiz/banknachricht-app-selbst",
        "question": "Eine E-Mail nennt den Namen von deiner Bank. Darin steht: Neue Nachricht zu Ihrem Konto. Bitte hier anmelden. Ein Link ist dabei. Du willst nachsehen. Du nutzt deine Bank-App schon auf deinem Handy. Was machst du zuerst?",
        "pictogram": "pikto-bank",
        "hinweis": "Überlege: Welchen Weg zur Bank kennst du schon?",
        "answers": [
          "Ich tippe auf den Link. Die Nachricht nennt meine Bank.",
          "Ich öffne meine Bank-App selbst. Dort sehe ich nach.",
          "Ich antworte auf die E-Mail. Ich frage nach der Nachricht."
        ],
        "correctIndex": 1,
        "feedbackCorrect": "Du öffnest die Bank-App über das Zeichen auf deinem Handy. Du nutzt den Link nicht. In der App siehst du nach. Du musst den Trick nicht erkennen.",
        "feedbackWrong": [
          "Auch eine falsche E-Mail kann deine Bank nennen. Der Link kann auf eine falsche Seite führen. Öffne die Bank-App über das Zeichen auf deinem Handy.",
          null,
          "Die Antwort geht an die Adresse aus der E-Mail. So weißt du noch nicht: Ist sie von deiner Bank? Öffne deine Bank-App selbst. Dort siehst du nach."
        ],
        "remember": "Ich muss den Trick nicht erkennen. Ich öffne die App selbst."
      }
    ],
    "helpQuestions": [
      "Macht dir die Nachricht Stress oder Angst?",
      "Soll ich Geld zahlen oder Daten eingeben?",
      "Kenne ich den Absender wirklich?",
      "Kann ich die Person selbst zurückrufen?",
      "Brauche ich Unterstützung?"
    ],
    "memoryRules": [
      "Stress und Drohung sind Warnzeichen.",
      "Ich tippe nicht auf fremde Links.",
      "Ich gebe nie Codes oder Bank-Daten weiter.",
      "Echte Gewinne kosten kein Geld.",
      "Die echte Polizei fordert nie Geld.",
      "Bei Geld-Forderungen rufe ich selbst zurück.",
      "Betrug ist nicht meine Schuld. Ich hole mir Hilfe.",
      "Bei einem Aufkleber scanne ich den Code nicht."
    ],
    "einfachQuiz": [5, 1, 12],
    "einfachLessons": [
      {
        "title": "Was ist Betrug im Internet?",
        "module": "Einfach",
        "pictogram": "pikto-fraud",
        "icon": "betrug",
        "text": [
          "Manche Menschen betrügen andere.",
          "Sie sagen: Ich helfe dir.",
          "Aber sie wollen dein Geld.",
          "Oder deine Daten.",
          "Das ist Betrug."
        ],
        "remember": "Nicht jeder im Internet ist ehrlich.",
        "vorbildWer": "Alex",
        "vorbild": [
          "Jemand schreibt Alex: Ich helfe dir.",
          "Gib mir nur deine Bank-Daten.",
          "Alex merkt: Die Person will meine Daten.",
          "Er gibt nichts ein."
        ]
      },
      {
        "title": "Wie erkennst du Betrug?",
        "module": "Einfach",
        "pictogram": "pikto-fraud",
        "icon": "warning",
        "text": [
          "Du gewinnst plötzlich etwas.",
          "Jemand braucht dringend Geld.",
          "Jemand will eine schnelle Antwort von dir.",
          "Das sind Zeichen für Betrug.",
          "Du machst Stopp.",
          "Du prüfst in Ruhe: Stimmt das wirklich?",
          "Du willst mit jemandem darüber sprechen? Das geht auch."
        ],
        "remember": "Stress und Gewinn: Stopp machen.",
        "vorbildWer": "Tilda",
        "vorbild": [
          "Eine Nachricht sagt: Du hast ein Handy gewonnen.",
          "Zahl nur schnell 2 Euro.",
          "Tilda macht Stopp.",
          "Sie zahlt nichts.",
          "Sie löscht die Nachricht."
        ]
      },
      {
        "title": "Was tust du bei Betrug?",
        "module": "Einfach",
        "pictogram": "pikto-no",
        "icon": "stop",
        "text": [
          "Du zahlst kein Geld.",
          "Du gibst keine Daten ein.",
          "Eine Nachricht sagt: Mit deinem Bank-Konto stimmt etwas nicht.",
          "Dann öffnest du die Bank-App selbst.",
          "Du kannst die Nummer blockieren.",
          "Du willst mit jemandem darüber sprechen? Das geht auch."
        ],
        "remember": "Kein Geld senden. Keine Daten eingeben.",
        "vorbildWer": "Alex",
        "vorbild": [
          "Eine SMS sagt: Dein Konto ist gesperrt.",
          "Tipp hier.",
          "Alex tippt nicht auf den Link.",
          "Er öffnet seine Bank-App selbst."
        ]
      }
    ],
    "miniQuestion": {
      "question": "Eine Nachricht macht dir Stress und will Geld. Was ist das oft?",
      "answers": [
        "Betrug",
        "Ein Geschenk",
        "Ein Gewinn"
      ],
      "correct": 0,
      "explanation": "Stress und Geld-Forderungen sind Warnzeichen für Betrug."
    }
  },
  {
    "id": "einkaufen",
    "title": "Sicher einkaufen und bezahlen",
    "icon": "einkaufen",
    "desc": "Du prüfst den Shop. Du wählst, wie du bezahlst.",
    "transfer": "Willst du heute etwas kaufen? Prüfe zuerst den Shop.",
    "selfAssessment": {
      "question": "Wie sicher fühlst du dich beim Online-Einkaufen?",
      "pictogram": "pikto-shop",
      "options": [
        "Noch nicht so sicher",
        "Ein bisschen sicher",
        "Schon ziemlich sicher"
      ]
    },
    "learningGoals": [
      "Woran du einen seriösen Shop erkennst",
      "Welche Bezahl-Art sicherer ist",
      "Was du tust, wenn ein Kauf schiefläuft"
    ],
    "lessons": [
      {
        "title": "Start",
        "module": "Start",
        "icon": "einkaufen",
        "text": [
          {
            "text": "Stell dir vor: Ein Shop im Internet ist sehr billig.",
            "pictogram": "pikto-link"
          },
          {
            "text": "Du sollst vorher bezahlen."
          },
          {
            "text": "Was machst du? Das lernst du hier."
          },
          {
            "text": "Du lernst: Wie erkenne ich gute Shops?",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Du lernst: Wie bezahle ich sicher?",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Du lernst: Was mache ich bei Problemen?",
            "pictogram": "pikto-shop"
          }
        ],
        "pictogram": "pikto-shop"
      },
      {
        "title": "Gute Shops erkennen",
        "module": "Einkaufen",
        "icon": "check",
        "text": [
          {
            "text": "Es gibt viele gute Shops im Internet.",
            "pictogram": "pikto-link"
          },
          {
            "text": "Daran erkennst du einen guten Shop.",
            "pictogram": "pikto-shop"
          }
        ],
        "bullets": [
          {
            "text": "Der Shop ist bekannt.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Der Shop hat ein Impressum. Dort steht: Name und Adresse der Firma.",
            "pictogram": "pikto-location"
          },
          {
            "text": "Es gibt echte Bewertungen von Kunden.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Die Preise sind normal. Nicht verdächtig billig.",
            "pictogram": "pikto-shop"
          }
        ],
        "remember": "Ich kaufe bei bekannten Shops. Oder ich prüfe den Shop vorher.",
        "pictogram": "pikto-shop"
      },
      {
        "title": "Fake-Shops erkennen",
        "warning": "Ein Fake-Shop ist ein falscher Shop. Du bezahlst, aber die Ware kommt nie. Prüfe den Shop zuerst. Bezahle erst danach.",
        "module": "Einkaufen",
        "icon": "warning",
        "text": [
          {
            "text": "Ein Fake-Shop ist ein falscher Shop.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Du bezahlst. Aber die Ware kommt nie.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Fake-Shops sehen oft sehr echt aus.",
            "pictogram": "pikto-fake"
          },
          {
            "text": "Diese Warnzeichen helfen dir.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Es gibt eine Prüf-Seite: der Fakeshop-Finder.",
            "pictogram": "pikto-search"
          },
          {
            "text": "Du gibst die Adresse vom Shop ein. Die Seite prüft den Shop.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Das kannst du selbst machen.",
            "pictogram": "pikto-person"
          }
        ],
        "bullets": [
          {
            "text": "Alles ist sehr, sehr billig.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Du kannst nur per Vorkasse zahlen.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Es gibt kein Impressum.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Der Name der Internet-Seite ist komisch.",
            "pictogram": "pikto-link"
          }
        ],
        "practice": {
          "question": "Du siehst eine Werbung: Marken-Jacke für 19 Euro. Sonst kostet sie 200 Euro. Im Shop kannst du nur vorher überweisen. Was machst du?",
          "schluessel": "Ein Shop ist extrem billig. Du kannst nur per Vorkasse zahlen. Was ist besser?",
          "pictogram": "pikto-money",
          "answers": [
            "Ich prüfe den Shop mit dem Fakeshop-Finder.",
            "Ich bestelle schnell. So billig wird es nie wieder.",
            "Ich kaufe dort nicht."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            0
          ],
          "feedbackWrong": [
            null,
            "Sehr billig und nur Vorkasse: Das ist oft ein Fake-Shop. Dann ist dein Geld weg. Und die Jacke kommt nie.",
            null
          ],
          "feedbackAuch": [
            "Das ist eine Prüf-Seite von der Verbraucher-Zentrale. Du gibst die Adresse vom Shop ein. Die Seite prüft den Shop.",
            null,
            null
          ],
          "feedbackCorrect": "Sehr billig und nur Vorkasse: Das sind Warnzeichen für einen Fake-Shop. Dort zahlst du. Aber die Ware kommt nie.",
          "remember": "Sehr billig und nur Vorkasse: Da kaufe ich nicht."
        },
        "pictogram": "pikto-shop"
      },
      {
        "title": "Vor dem Kaufen prüfen",
        "module": "Einkaufen",
        "icon": "understand",
        "text": [
          {
            "text": "Prüfe vor dem Kaufen.",
            "pictogram": "pikto-link"
          },
          {
            "text": "Diese Fragen helfen dir.",
            "pictogram": "pikto-ask"
          }
        ],
        "bullets": [
          {
            "text": "Was kostet es wirklich? Mit Versand?",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Ist es ein Abo oder ein einmaliger Kauf?",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Brauche ich das wirklich?",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Habe ich genug Geld dafür?",
            "pictogram": "pikto-shop"
          }
        ],
        "remember": "Erst prüfen. Dann kaufen.",
        "pictogram": "pikto-shop"
      },
      {
        "title": "Sicher bezahlen",
        "module": "Bezahlen",
        "icon": "data",
        "text": [
          {
            "text": "Es gibt verschiedene Arten zu bezahlen.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Manche sind sicherer als andere.",
            "pictogram": "pikto-shop"
          }
        ],
        "bullets": [
          {
            "text": "Kauf auf Rechnung ist sicher: Erst kommt die Ware. Dann zahlst du.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Manche Bezahl-Dienste bieten Käufer-Schutz. Lies vor dem Bezahlen, wann er gilt.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Vorkasse an Fremde ist riskant: Das Geld ist oft weg.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Sende kein Geld an fremde Personen.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Bei privaten Anzeigen gilt: Erst die Ware ansehen. Dann bezahlen.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Wähle beim Bezahlen nie: Geld an Freunde senden. Dann gibt es keinen Käufer-Schutz.",
            "pictogram": "pikto-no"
          }
        ],
        "practice": {
          "question": "Du willst ein gebrauchtes Fahrrad kaufen. Der Verkäufer schreibt: Schick mir das Geld über den Bezahl-Dienst. Wähle: Geld an Freunde senden. Dann bringe ich dir das Rad. Was machst du?",
          "schluessel": "Welche Bezahl-Art ist sicherer?",
          "pictogram": "pikto-money",
          "answers": [
            "Ich schicke das Geld so. Er bringt das Rad ja.",
            "Ich schaue mir das Rad erst an. Dann zahle ich.",
            "Ich schicke die Hälfte vorher. Den Rest zahle ich später."
          ],
          "correctIndex": 1,
          "feedbackWrong": [
            "Bei Geld an Freunde senden gibt es keinen Käufer-Schutz. Kommt das Rad nicht? Dann ist dein Geld weg.",
            null,
            "Auch die Hälfte ist dann weg. Schau dir das Rad erst an. Dann zahlst du."
          ],
          "feedbackCorrect": "Bei privaten Anzeigen gilt: Erst die Ware ansehen. Dann bezahlen.",
          "remember": "Rechnung ist sicherer als Vorkasse."
        },
        "pictogram": "pikto-shop"
      },
      {
        "title": "Bank-Daten schützen",
        "warning": "PIN und TAN sind geheim. Gib PIN und TAN niemandem. Deine Bank fragt nie danach.",
        "module": "Bezahlen",
        "icon": "lock",
        "text": [
          {
            "text": "Deine Bank-Daten sind sehr wichtig.",
            "pictogram": "pikto-data"
          },
          {
            "text": "PIN und TAN sind geheime Zahlen von deiner Bank.",
            "pictogram": "pikto-lock"
          },
          {
            "text": "PIN und TAN sind geheim.",
            "pictogram": "pikto-lock"
          },
          {
            "text": "Deine Bank fragt nie per E-Mail oder Telefon danach.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Wer danach fragt, ist ein Betrüger.",
            "pictogram": "pikto-fraud"
          }
        ],
        "practice": {
          "question": "Du hast gestern in einem Shop bestellt. Heute kommt eine E-Mail: Ihre Zahlung hat nicht geklappt. Geben Sie hier Ihre Karten-Nummer und Ihre PIN ein. Was machst du?",
          "schluessel": "Eine E-Mail fragt nach deiner PIN. Was ist besser?",
          "pictogram": "pikto-mail",
          "answers": [
            "Ich gebe die Daten ein. Sonst kommt meine Bestellung nicht.",
            "Ich gebe nichts ein. Ich rufe meine Bank an.",
            "Ich gebe nichts ein. Ich schaue selbst im Shop nach."
          ],
          "correctIndex": 2,
          "auchMoeglich": [
            1
          ],
          "feedbackWrong": [
            "Die PIN bleibt geheim. Wer per E-Mail danach fragt, ist ein Betrüger. Mit Karten-Nummer und PIN kommt man an dein Geld.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            "Die Bank kann nachsehen: Ist deine Karte in Ordnung?",
            null
          ],
          "feedbackCorrect": "Die PIN bleibt geheim. Wer per E-Mail danach fragt, ist ein Betrüger. Im Shop siehst du selbst: Ist die Bestellung bezahlt?",
          "remember": "PIN und TAN bleiben geheim."
        },
        "pictogram": "pikto-shop"
      },
      {
        "title": "Versteckte Kosten in Apps und Spielen",
        "module": "Achtung",
        "icon": "report",
        "text": [
          {
            "text": "Viele Spiele sind erst kostenlos.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Im Spiel kannst du dann Dinge kaufen.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Das kostet echtes Geld.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Viele kleine Käufe werden schnell teuer.",
            "pictogram": "pikto-no"
          }
        ],
        "examples": [
          "Ein Spiel verkauft Extra-Leben für 2 Euro.",
          "Eine App verkauft Münzen für 5 Euro."
        ],
        "remember": "Auch kleine Käufe kosten echtes Geld.",
        "pictogram": "pikto-no"
      },
      {
        "title": "Nicht sofort kaufen",
        "module": "Achtung",
        "icon": "stop",
        "text": [
          {
            "text": "Shops machen dir oft Stress.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Zum Beispiel: Nur noch heute! Nur noch 2 Stück!",
            "pictogram": "pikto-no"
          },
          {
            "text": "Das soll dich zum schnellen Kaufen bringen.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Du darfst dir Zeit nehmen.",
            "pictogram": "pikto-no"
          }
        ],
        "practice": {
          "question": "Du schaust dir im Internet ein Sofa für 400 Euro an. Auf der Seite steht in Rot: Nur noch 2 Stück. 14 Personen schauen gerade. Was machst du?",
          "schluessel": "Ein Angebot sagt: Nur noch 10 Minuten! Was ist besser?",
          "pictogram": "pikto-shop",
          "answers": [
            "Ich kaufe sofort. Sonst ist das Sofa weg.",
            "Ich überlege in Ruhe: Brauche ich das Sofa?",
            "Ich warte bis morgen. Dann entscheide ich."
          ],
          "correctIndex": 1,
          "auchMoeglich": [
            2
          ],
          "feedbackWrong": [
            "Solche Sätze sollen dir Stress machen. Du weißt nicht: Stimmen sie überhaupt? Bei 400 Euro darfst du in Ruhe überlegen.",
            null,
            null
          ],
          "feedbackAuch": [
            null,
            null,
            "Morgen weißt du besser: Willst du das Sofa wirklich?"
          ],
          "feedbackCorrect": "Du darfst dir Zeit nehmen. Solche Sätze sollen dich zum schnellen Kaufen bringen. Gute Angebote gibt es wieder.",
          "remember": "Ich lasse mich beim Einkaufen nicht hetzen."
        },
        "pictogram": "pikto-no"
      },
      {
        "title": "Falsch gekauft? Das kannst du tun",
        "module": "Hilfe",
        "icon": "help",
        "text": [
          {
            "text": "Ein Fehl-Kauf kann passieren.",
            "pictogram": "pikto-help"
          },
          {
            "text": "Oft kannst du etwas tun.",
            "pictogram": "pikto-help"
          }
        ],
        "bullets": [
          {
            "text": "Viele Online-Käufe kannst du 14 Tage zurückgeben. Das heißt Widerruf.",
            "pictogram": "pikto-help"
          },
          {
            "text": "Schreib dem Shop eine Nachricht.",
            "pictogram": "pikto-message"
          },
          {
            "text": "Frag eine vertraute Person um Hilfe.",
            "pictogram": "pikto-help"
          },
          {
            "text": "Bei Betrug: Ruf deine Bank an.",
            "pictogram": "pikto-fraud"
          }
        ],
        "remember": "Online-Käufe kann ich oft 14 Tage zurückgeben.",
        "pictogram": "pikto-help"
      },
      {
        "title": "Was kann ich tun?",
        "module": "Hilfe",
        "icon": "check",
        "text": [
          {
            "text": "Du kannst beim Einkaufen im Internet vieles selbst prüfen.",
            "pictogram": "pikto-link"
          },
          {
            "text": "Diese Regeln helfen dir.",
            "pictogram": "pikto-help"
          }
        ],
        "bullets": [
          {
            "text": "Ich kaufe bei bekannten Shops.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Ich prüfe Preis und Impressum.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Ich zahle möglichst auf Rechnung.",
            "pictogram": "pikto-help"
          },
          {
            "text": "PIN und TAN bleiben geheim.",
            "pictogram": "pikto-lock"
          },
          {
            "text": "Ich lasse mich nicht hetzen.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Vor dem Kaufen kann ich eine Person fragen.",
            "pictogram": "pikto-shop"
          }
        ],
        "warning": "Ein sehr niedriger Preis oder ein Countdown will dich zur Eile treiben.",
        "success": "Wer sich nicht hetzen lässt, kauft sicherer ein.",
        "practice": {
          "question": "Du willst ein Geschenk bestellen. Den Shop kennst du nicht. Oben läuft eine Zeit-Anzeige: Das Angebot endet in 2 Minuten. Was machst du?",
          "schluessel": "Ein Shop zeigt: Nur noch 2 Minuten! Was machst du?",
          "pictogram": "pikto-shop",
          "answers": [
            "Ich prüfe den Shop in Ruhe. Die Zeit ist mir egal.",
            "Ich kaufe schnell. Sonst ist das Angebot weg.",
            "Ich kaufe schnell. Prüfen kann ich danach."
          ],
          "correctIndex": 0,
          "feedbackWrong": [
            null,
            "Die Zeit-Anzeige ist ein Trick. Sie soll dich drängen. Lass dich nicht hetzen.",
            "Nach dem Kaufen ist das Geld vielleicht schon weg. Darum prüfst du vorher. Erst prüfen. Dann kaufen."
          ],
          "feedbackCorrect": "Die Zeit-Anzeige will dich nur drängen. Du prüfst erst. Dann kaufst du.",
          "remember": "Ich lasse mich beim Einkaufen nicht hetzen."
        },
        "remember": "Ich prüfe in Ruhe. Ich lasse mich nicht hetzen.",
        "pictogram": "pikto-help"
      },
      {
        "title": "Das merke ich mir",
        "module": "Merken",
        "icon": "remember",
        "text": [
          {
            "text": "Du hast viel über sicheres Einkaufen gelernt.",
            "pictogram": "pikto-shop"
          },
          {
            "text": "Diese Sätze kannst du dir merken.",
            "pictogram": "pikto-done"
          }
        ],
        "bullets": [
          {
            "text": "Sehr billig und nur Vorkasse: Warnzeichen.",
            "pictogram": "pikto-done"
          },
          {
            "text": "Rechnung ist sicherer als Vorkasse.",
            "pictogram": "pikto-done"
          },
          {
            "text": "PIN und TAN bleiben geheim.",
            "pictogram": "pikto-lock"
          },
          {
            "text": "Ich lasse mich nicht hetzen.",
            "pictogram": "pikto-no"
          },
          {
            "text": "Ich darf mir Unterstützung holen.",
            "pictogram": "pikto-help"
          }
        ],
        "remember": "Erst prüfen. Dann kaufen.",
        "pictogram": "pikto-done"
      }
    ],
    "quizQuestions": [
      {
        "nachFehler": true,
        "hinweis": "Fake heißt falsch. Was ist an so einem Shop falsch?",
        "question": "Was ist ein Fake-Shop?",
        "pictogram": "pikto-shop",
        "answers": [
          "Ein Shop mit sehr guten Angeboten.",
          "Ein Shop aus dem Ausland.",
          "Ein falscher Shop. Die Ware kommt nie."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Ein Fake-Shop sieht oft echt aus. Du bezahlst. Aber die Ware kommt nie. Darum prüfst du zuerst den Shop. Erst dann bezahlst du.",
        "feedbackWrong": [
          "Der günstige Preis lockt dich nur. Die Ware kommt nicht.",
          "Auch deutsche Shops können falsch sein.",
          null
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Sehr billig und Geld vorher. Passt das zusammen?",
        "question": "Ein Shop ist extrem billig und will nur Vorkasse. Was ist das?",
        "pictogram": "pikto-money",
        "answers": [
          "Ein super Angebot.",
          "Ein neuer Shop.",
          "Ein Warnzeichen."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Der sehr billige Preis lockt dich. Bei Vorkasse zahlst du vor der Lieferung. Vielleicht kommt die Ware nie. Dann ist dein Geld weg.",
        "feedbackWrong": [
          "Der sehr billige Preis lockt dich nur. Bei Vorkasse zahlst du vorher. Kommt die Ware nicht? Dann ist dein Geld weg.",
          "Neu heißt nicht: sicher. Sehr niedrige Preise und nur Vorkasse sind Warnzeichen.",
          null
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Du kennst den Shop nicht. Was heißt das für dein Geld?",
        "question": "Du findest im Internet eine Jacke. Den Shop kennst du nicht. Du sollst das Geld vorher überweisen. Was machst du?",
        "pictogram": "pikto-money",
        "answers": [
          "Ich zahle vorher.",
          "Ich kaufe dort nicht.",
          "Ich zahle nur die Hälfte vorher."
        ],
        "correctIndex": 1,
        "feedbackCorrect": "Du kennst den Shop nicht. Vielleicht kommt die Ware nie. Dann ist das Geld weg. Darum kaufst du dort nicht.",
        "feedbackWrong": [
          "Dann ist dein Geld vielleicht weg.",
          null,
          "Auch die Hälfte ist weg. Kauf dort lieber nicht."
        ],
        "schluessel": "Ein Shop will das Geld vorher. Du kennst den Shop nicht. Was ist besser?",
        "id": "einkaufen/quiz/vorkasse-unbekannt"
      },
      {
        "nachFehler": true,
        "hinweis": "Überlege: Kennt deine Bank deine PIN nicht schon?",
        "question": "Eine E-Mail von deiner Bank: Bitte geben Sie hier Ihre PIN ein. Sonst sperren wir Ihr Konto. Was machst du?",
        "pictogram": "pikto-bank",
        "answers": [
          "Ich gebe die PIN nicht ein. Das ist Betrug.",
          "Ich rufe meine Bank an. Die Nummer steht auf meiner Karte.",
          "Ich gebe die PIN ein. Sonst ist mein Konto gesperrt."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Deine Bank fragt nie per E-Mail nach der PIN. Diese E-Mail kommt also von Betrügern. Mit der PIN können sie dein Geld stehlen.",
        "feedbackWrong": [
          null,
          null,
          "Die Bank fragt nie nach der PIN. Auch eine Drohung ändert das nicht. Mit der PIN können Betrüger dein Geld stehlen."
        ],
        "feedbackAuch": [
          null,
          "Du rufst selbst bei deiner Bank an. Du nimmst die Nummer von deiner Karte. So erfährst du sicher: Die Bank will keine PIN.",
          null
        ],
        "auchMoeglich": [
          1
        ],
        "schluessel": "Deine Bank schreibt eine E-Mail und will deine PIN. Was stimmt?",
        "id": "einkaufen/quiz/pin-mail"
      },
      {
        "nachFehler": true,
        "hinweis": "Nur noch heute macht Eile. Was hilft gegen Eile?",
        "question": "Ein Angebot sagt: Nur noch heute! Was machst du?",
        "pictogram": "pikto-shop",
        "answers": [
          "Ruhig bleiben und überlegen.",
          "Sofort kaufen. Sonst ist es weg.",
          "Zwei Stück kaufen."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Das Angebot macht dir Stress. Du sollst schnell kaufen. Aber du darfst dir Zeit nehmen. Dann prüfst du in Ruhe: Brauche ich das wirklich?",
        "feedbackWrong": [
          null,
          "Das Angebot will dich hetzen. Aber du darfst dir Zeit nehmen. Erst prüfst du in Ruhe. Dann entscheidest du.",
          "Mehr kaufen kostet nur mehr Geld."
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Am Ende zahlst du oft mehr als auf dem Bild steht.",
        "question": "Was prüfst du vor dem Kaufen?",
        "pictogram": "pikto-search",
        "answers": [
          "Nur das Bild von der Ware. Es sieht gut aus.",
          "Preis, Versand-Kosten und versteckte Abos.",
          "Nur die Sterne-Bewertung."
        ],
        "correctIndex": 1,
        "feedbackCorrect": "Mit Versand kostet es oft mehr. Ein Abo kostet immer wieder Geld. Darum prüfst du den ganzen Preis. Dann entscheidest du selbst.",
        "feedbackWrong": [
          "Ein Bild sagt nichts über die Kosten.",
          null,
          "Sterne kann man kaufen. Schau auf Preis und Kosten."
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Nach dem Kauf gibt es eine Frist. Wie lang ist sie?",
        "question": "Du hast etwas Falsches bestellt. Was kannst du oft tun?",
        "pictogram": "pikto-shop",
        "answers": [
          "14 Tage zurückgeben. Das heißt Widerruf.",
          "Nichts. Ich muss es leider behalten.",
          "Nur mit dem Kassen-Bon tauschen."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Viele Online-Käufe kannst du 14 Tage zurückgeben. Das heißt Widerruf. Das ist dein Recht. Dafür schreibst du dem Shop eine Nachricht.",
        "feedbackWrong": [
          null,
          "Du hast oft 14 Tage Widerrufs-Recht.",
          "Beim Kauf im Internet brauchst du keinen Bon."
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Kostenlos ist nur der Anfang. Was kommt im Spiel dazu?",
        "question": "Kosten kleine Käufe in Spielen echtes Geld?",
        "pictogram": "pikto-money",
        "answers": [
          "Nein. Ich bezahle nur mit Spiel-Geld.",
          "Nur beim ersten Mal.",
          "Ja, und viele kleine Käufe werden teuer."
        ],
        "correctIndex": 2,
        "feedbackCorrect": "Käufe im Spiel kosten echtes Geld. Ein Kauf ist oft klein. Aber viele kleine Käufe werden schnell teuer. Darum rechnest du nach: Wie viel habe ich schon bezahlt?",
        "feedbackWrong": [
          "Spiel-Geld kaufst du oft mit echtem Geld. Dann kostet auch ein Kauf mit Spiel-Geld echtes Geld.",
          "Jeder Kauf kostet Geld. Nicht nur der erste.",
          null
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Ein guter Shop sagt, wer er ist. Was fehlt hier?",
        "question": "Ein Shop hat keine Adresse und keine Telefon-Nummer. Was heißt das?",
        "pictogram": "pikto-search",
        "answers": [
          "Der Shop ist sicher gut.",
          "Vorsicht. Das ist ein Warnzeichen.",
          "Der Shop ist neu und noch im Aufbau."
        ],
        "correctIndex": 1,
        "feedbackCorrect": "Ein guter Shop sagt, wer er ist.",
        "feedbackWrong": [
          "Ein guter Shop sagt, wer er ist.",
          null,
          "Auch ein neuer Shop soll zeigen: Wer betreibt ihn? Prüfe das vor dem Kauf."
        ]
      },
      {
        "nachFehler": true,
        "hinweis": "Mit PIN und TAN kommt man an dein Geld.",
        "question": "Bleiben deine PIN und TAN geheim?",
        "pictogram": "pikto-key",
        "answers": [
          "Ja, PIN und TAN bleiben geheim.",
          "Nein, die darf ich weitergeben.",
          "Nur der Bank sage ich sie."
        ],
        "correctIndex": 0,
        "feedbackCorrect": "Mit PIN und TAN kann jemand dein Geld stehlen. Darum gibst du sie niemandem. Deine Bank fragt auch nie per E-Mail oder Telefon danach.",
        "feedbackWrong": [
          null,
          "Mit PIN und TAN kann jemand dein Geld stehlen. Darum gibst du sie nie weiter.",
          "Auch der Bank nicht. Sie fragt nie danach."
        ]
      },
      {
        "nachFehler": true,
        "id": "einkaufen/quiz/kern-rechnung-waehlen",
        "correctIndex": 2,
        "pictogram": "pikto-money",
        "question": "Du willst eine Lampe im Internet kaufen. Den Shop hast du geprüft. Du kannst auf Rechnung zahlen. Dabei zahlst du erst nach der Lieferung. Oder du überweist das Geld vor der Lieferung. Welche Bezahl-Art gibt dir mehr Schutz?",
        "answers": [
          "Ich wähle Vorkasse. Die Lampe hat gute Bewertungen.",
          "Ich wähle Vorkasse. Der Shop nennt eine Adresse.",
          "Ich wähle Rechnung. Ich zahle nach der Lieferung."
        ],
        "feedbackCorrect": "Bei dieser Rechnung zahlst du erst nach der Lieferung. Das gibt dir mehr Schutz als Vorkasse. Trotzdem prüfst du auch den Shop.",
        "feedbackWrong": [
          "Gute Bewertungen ändern die Bezahl-Art nicht. Bei Vorkasse zahlst du vor der Lieferung. Auf Rechnung bekommst du zuerst die Ware.",
          "Auch mit einer Adresse zahlst du bei Vorkasse vorher. Auf Rechnung bekommst du zuerst die Ware.",
          null
        ],
        "hinweis": "Überlege: Bei welcher Bezahl-Art bekommst du die Ware vor dem Bezahlen?",
        "remember": "Rechnung ist sicherer als Vorkasse."
      }
    ],
    "helpQuestions": [
      "Kenne ich diesen Shop?",
      "Ist der Preis verdächtig billig?",
      "Kann ich auf Rechnung zahlen?",
      "Ist das ein Abo?",
      "Brauche ich Unterstützung?"
    ],
    "memoryRules": [
      "Ich kaufe bei bekannten Shops.",
      "Sehr billig und nur Vorkasse: Warnzeichen.",
      "Rechnung ist sicherer als Vorkasse.",
      "PIN und TAN bleiben geheim.",
      "Ich lasse mich nicht hetzen.",
      "Online-Käufe kann ich oft 14 Tage zurückgeben.",
      "Ich darf mir Unterstützung holen."
    ],
    "einfachLessons": [
      {
        "title": "Einkaufen im Internet",
        "module": "Einfach",
        "pictogram": "pikto-shop",
        "icon": "einkaufen",
        "text": [
          "Du kannst im Internet einkaufen.",
          "Das heißt Online-Shopping.",
          "Du suchst etwas aus.",
          "Du bezahlst.",
          "Die Ware kommt nach Hause."
        ],
        "remember": "Nur bei sicheren Shops einkaufen.",
        "vorbildWer": "Tilda",
        "vorbild": [
          "Tilda will eine Hose kaufen.",
          "Sie kauft bei einem bekannten Shop.",
          "Den Shop kennt sie schon lange."
        ]
      },
      {
        "title": "Gute Shops erkennen",
        "module": "Einfach",
        "pictogram": "pikto-shop",
        "icon": "check",
        "text": [
          "Ein guter Shop zeigt seinen Namen und seine Adresse.",
          "Das steht im Impressum.",
          "Die Preise sind normal. Nicht sehr billig.",
          "Auch falsche Shops haben ein Schloss in der Adress-Zeile.",
          "Das Schloss allein ist also kein gutes Zeichen.",
          "Bist du unsicher? Dann kaufst du dort nicht.",
          "Du willst den Shop mit jemandem zusammen prüfen? Das geht auch."
        ],
        "remember": "Ein guter Shop zeigt Name und Adresse.",
        "vorbildWer": "Alex",
        "vorbild": [
          "Alex findet einen neuen Shop.",
          "Er schaut ins Impressum.",
          "Dort stehen Name und Adresse.",
          "Das ist ein gutes Zeichen."
        ]
      },
      {
        "title": "Sicher bezahlen",
        "module": "Einfach",
        "pictogram": "pikto-shop",
        "icon": "einkaufen",
        "text": [
          "Du bezahlst mit Käufer-Schutz über den Bezahl-Dienst.",
          "Oder du bezahlst auf Rechnung.",
          "Das ist sicherer.",
          "Du gibst deine Kreditkarte nicht überall ein.",
          "Es gibt ein Problem? Dann schreibst du zuerst dem Shop.",
          "Du willst dabei Hilfe von jemandem? Das geht auch."
        ],
        "remember": "Ich prüfe die Bezahl-Art vor dem Kauf.",
        "vorbildWer": "Tilda",
        "vorbild": [
          "Tilda kauft zum ersten Mal in einem Shop.",
          "Sie bezahlt auf Rechnung.",
          "So bekommt sie zuerst die Ware."
        ]
      }
    ],
    "miniQuestion": {
      "question": "Welche Bezahl-Art ist sicherer?",
      "answers": [
        "Kauf auf Rechnung",
        "Vorkasse an Fremde",
        "Bargeld per Post"
      ],
      "correct": 0,
      "explanation": "Bei Rechnung zahlst du erst, wenn die Ware da ist. Das ist sicherer."
    },
    "einfachQuiz": [
      1,
      8,
      10
    ]
  }
];

/* =============================================================
   Trainings-Postfach – nachgebaute Nachrichten zum Üben.
   Wichtig: Alle Nachrichten hier sind erfunden. Nur zum Üben.
   isTrick: true = Betrugs-Trick, false = normale Nachricht.
   explanation: kurze Begründung in Leichter Sprache.
   ============================================================= */
const TRAINING_INBOX = [
  {
    "channel": "SMS",
    "from": "Unbekannte Nummer",
    "text": "Ihr Paket wartet. Zahlen Sie 1,99 Euro Zoll-Gebühr. Klicken Sie hier: paket-info-24.xyz",
    "isTrick": true,
    "explanation": "Das ist der Paket-Trick. Echte Paket-Dienste fordern kein Geld per SMS. Der Link ist komisch."
  },
  {
    "channel": "Chat",
    "from": "Unbekannte Nummer",
    "text": "Hallo Mama. Mein Handy ist kaputt. Das ist meine neue Nummer. Kannst du mir schnell 300 Euro schicken?",
    "isTrick": true,
    "explanation": "Das ist der Hallo-Mama-Trick. Betrüger tun so, als sind sie dein Kind. Ruf die alte Nummer an. Dann weißt du die Wahrheit."
  },
  {
    "channel": "SMS",
    "from": "Praxis Dr. Weber",
    "text": "Erinnerung: Sie haben morgen um 10 Uhr einen Termin bei uns. Ihre Praxis Dr. Weber.",
    "isTrick": false,
    "explanation": "Diese Nachricht will nichts von dir. Kein Geld. Kein Link. Kein Stress. So sehen normale Erinnerungen aus. Bist du unsicher? Ruf die Praxis an."
  },
  {
    "channel": "E-Mail",
    "from": "service@bank-sicherheit24.xyz",
    "text": "Ihr Konto wird heute gesperrt! Bestätigen Sie sofort Ihre Bank-Daten. Klicken Sie auf diesen Link.",
    "isTrick": true,
    "explanation": "Das ist Phishing. Deine echte Bank fragt nie per E-Mail nach deinen Daten. Stress und Drohung sind Warnzeichen."
  },
  {
    "channel": "Chat",
    "from": "Anna",
    "text": "Hallo! Kommst du am Samstag zum Kaffee? Ich freue mich. Liebe Grüße, Anna",
    "isTrick": false,
    "explanation": "Diese Nachricht kommt von einer Person, die du kennst. Sie will kein Geld. Sie macht dir keinen Stress. Das ist eine normale Nachricht."
  },
  {
    "channel": "E-Mail",
    "from": "gewinn@super-lotto-plus.xyz",
    "text": "Herzlichen Glückwunsch! Sie haben 1.000 Euro gewonnen. Zahlen Sie nur 20 Euro Gebühr. Dann bekommen Sie das Geld.",
    "isTrick": true,
    "explanation": "Das ist ein falscher Gewinn. Bei einem echten Gewinn musst du nie zuerst zahlen."
  },
  {
    "channel": "SMS",
    "from": "Unbekannte Nummer",
    "text": "Hallo! Ich habe dir aus Versehen einen Code geschickt. Bitte schick mir den Code schnell zurück.",
    "isTrick": true,
    "explanation": "Das ist der Code-Trick. Mit dem Code können Betrüger dein Konto übernehmen. Du gibst Codes nie weiter."
  },
  {
    "channel": "E-Mail",
    "from": "bestellung@musterschuhe.de",
    "text": "Danke für deine Bestellung. Deine Schuhe kommen am Donnerstag. Du musst nichts weiter tun.",
    "isTrick": false,
    "explanation": "Du musst nichts tun. Kein Geld. Kein Stress. Wichtig: Hast du wirklich etwas bestellt? Wenn nicht, ist so eine Nachricht ein Warnzeichen."
  },
  {
    "channel": "SMS",
    "from": "Stream-Dienst",
    "text": "Ihr Konto ist abgelaufen. Aktualisieren Sie sofort Ihre Bank-Daten: stream-zahlung-jetzt.xyz",
    "isTrick": true,
    "explanation": "Das ist Phishing. Der Link ist komisch. Und die Nachricht macht dir Stress. Öffne die echte App. Dort siehst du, ob etwas fehlt."
  },
  {
    "channel": "Chat",
    "from": "Wohn-Gruppe",
    "text": "Erinnerung an alle: Morgen um 15 Uhr ist unser Treffen im Gemeinschafts-Raum.",
    "isTrick": false,
    "explanation": "Diese Nachricht kommt aus deiner Gruppe. Sie will nichts von dir. Das ist eine normale Nachricht."
  }
];
