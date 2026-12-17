/* =============================================================
   Service Worker – Sicher und selbstbestimmt im Internet
   Vorab gespeicherte App-Dateien aus dem Cache der aktiven Fassung,
   andere HTML-Dokumente und Skripte zuerst aus dem Netz.
   Version: update CACHE_VERSION bei jeder Veröffentlichung
   ============================================================= */

const CACHE_VERSION = "v2026-237-erprobungsfassung";
const CACHE_NAME    = "sicher-im-netz-" + CACHE_VERSION;
/* Altlast: früher lagen die Piktogramme bei static.arasaac.org.
   Heute sind es eigene SVGs in assets/pictograms/. Dieser alte Cache
   wird beim Aktivieren einmalig gelöscht (siehe activate). */
const ALTER_ARASAAC_CACHE = "arasaac-pictograms-v1";

/* Alle Dateien, die sofort beim Installieren gecacht werden */
const PRECACHE_URLS = [
  "./assets/scenes/lernhandy-yt2-v216.webp",
  "./assets/scenes/ba-38-v216.webp",
  "./assets/scenes/ba-36-v216.webp",
  "./assets/scenes/lernhandy-h2-v216.webp",
  "./assets/scenes/lernhandy-fn2-v216.webp",
  "./assets/scenes/lernhandy-sc3-v216.webp",
  "./assets/scenes/ba-31-v216.webp",
  "./assets/scenes/lernhandy-fb3-v216.webp",
  "./assets/scenes/lernhandy-fn1-v216.webp",
  "./assets/scenes/lernhandy-be1-v216.webp",
  "./assets/scenes/anmelde-code-v201.webp",
  "./assets/scenes/anruf-druck-v201.webp",
  "./assets/scenes/anruf-selbst-v201.webp",
  "./assets/scenes/bezahlwege-v201.webp",
  "./assets/scenes/bild-genau-ansehen-v201.webp",
  "./assets/scenes/chat-nachricht-v201.webp",
  "./assets/scenes/foto-mit-brief-v201.webp",
  "./assets/scenes/gruppe-lesen-v201.webp",
  "./assets/scenes/kaufen-warten-v201.webp",
  "./assets/scenes/nachricht-link-v201.webp",
  "./assets/scenes/profil-ansehen-v201.webp",
  "./assets/scenes/shop-ansehen-v201.webp",
  "./assets/scenes/standort-frage-v201.webp",
  "./assets/scenes/trend-video-v201.webp",
  "./assets/scenes/unbekannte-nachricht-v201.webp",
  "./assets/scenes/video-ansehen-v201.webp",
  "./assets/scenes/wer-darf-sehen-v201.webp",
  "./assets/figures/auf-augenhoehe-64px-v201.webp",
  "./assets/scenes/start-selbstlern-app-v1.webp",
  "./assets/scenes/fn2-polizeiauto.webp",
  "./assets/scenes/lernhandy-h1-nachricht-haengt-v1.webp",
  "./assets/scenes/lernhandy-ig2-vor-dem-teilen-fragen-v1.webp",
  "./assets/scenes/lernhandy-ek1-shop-ansehen-v1.webp",
  "./assets/scenes/lernhandy-be1-anruf-v3.webp",
  "./assets/scenes/lernhandy-tt3-pause-v2.webp",
  "./assets/scenes/lernhandy-be2-geldgewinn-v2.webp",
  "./assets/scenes/start-lern-treffs-v1.webp",
  "./assets/scenes/start-digital-begleiter-v1.webp",
  "./assets/scenes/start-hilfe-bekommen-v4.webp",
  "./assets/scenes/start-lernen-begleiten-v3.webp",
  "./assets/scenes/start-gemeinsam-ueben-v2.webp",
  "./assets/scenes/start-materialien-und-unterlagen-v1.webp",
  "./assets/praxis/n1.png",
  "./assets/praxis/n2.png",
  "./assets/praxis/n3.png",
  "./assets/praxis/n4.png",
  "./assets/praxis/n5.png",
  "./assets/praxis/n6.png",
  "./assets/praxis/n7.png",

  "./paket-metadaten.js",
  /* PDF-VORSCHAU-BEGIN */
  "./pdf-vorschau-daten.js",
  "./pdf-vorschau.css",
  "./pdf-vorschau-druck.js",
  "./pdf-vorschau/ad16cb921ed65a1e/seite-01.png",
  "./pdf-vorschau/ad16cb921ed65a1e/seite-02.png",
  "./pdf-vorschau/ad16cb921ed65a1e/seite-03.png",
  "./pdf-vorschau/ad16cb921ed65a1e/seite-04.png",
  "./pdf-vorschau/ad16cb921ed65a1e/seite-05.png",
  "./pdf-vorschau/ad16cb921ed65a1e/seite-06.png",
  "./pdf-vorschau/ad16cb921ed65a1e/seite-07.png",
  "./pdf-vorschau/ad16cb921ed65a1e/seite-08.png",
  "./pdf-vorschau/ad16cb921ed65a1e/seite-09.png",
  "./pdf-vorschau/ad16cb921ed65a1e/seite-10.png",
  "./pdf-vorschau/ad16cb921ed65a1e/seite-11.png",
  "./pdf-vorschau/ad16cb921ed65a1e/seite-12.png",
  "./pdf-vorschau/ad16cb921ed65a1e/seite-13.png",
  "./pdf-vorschau/ad16cb921ed65a1e/seite-14.png",
  "./pdf-vorschau/ad16cb921ed65a1e/index.html",
  "./pdf-vorschau/bbdd2214cc715b30/seite-1.png",
  "./pdf-vorschau/bbdd2214cc715b30/seite-2.png",
  "./pdf-vorschau/bbdd2214cc715b30/seite-3.png",
  "./pdf-vorschau/bbdd2214cc715b30/index.html",
  "./pdf-vorschau/26f028e3976b4b5b/seite-1.png",
  "./pdf-vorschau/26f028e3976b4b5b/seite-2.png",
  "./pdf-vorschau/26f028e3976b4b5b/index.html",
  "./pdf-vorschau/d366114b5d762944/seite-1.png",
  "./pdf-vorschau/d366114b5d762944/seite-2.png",
  "./pdf-vorschau/d366114b5d762944/seite-3.png",
  "./pdf-vorschau/d366114b5d762944/seite-4.png",
  "./pdf-vorschau/d366114b5d762944/seite-5.png",
  "./pdf-vorschau/d366114b5d762944/seite-6.png",
  "./pdf-vorschau/d366114b5d762944/index.html",
  "./pdf-vorschau/d57db0bbd8e71908/seite-1.png",
  "./pdf-vorschau/d57db0bbd8e71908/index.html",
  "./pdf-vorschau/c659a046306ce5c8/seite-1.png",
  "./pdf-vorschau/c659a046306ce5c8/seite-2.png",
  "./pdf-vorschau/c659a046306ce5c8/seite-3.png",
  "./pdf-vorschau/c659a046306ce5c8/seite-4.png",
  "./pdf-vorschau/c659a046306ce5c8/seite-5.png",
  "./pdf-vorschau/c659a046306ce5c8/index.html",
  "./pdf-vorschau/ce4bf93e6fa0c655/seite-01.png",
  "./pdf-vorschau/ce4bf93e6fa0c655/seite-02.png",
  "./pdf-vorschau/ce4bf93e6fa0c655/seite-03.png",
  "./pdf-vorschau/ce4bf93e6fa0c655/seite-04.png",
  "./pdf-vorschau/ce4bf93e6fa0c655/seite-05.png",
  "./pdf-vorschau/ce4bf93e6fa0c655/seite-06.png",
  "./pdf-vorschau/ce4bf93e6fa0c655/seite-07.png",
  "./pdf-vorschau/ce4bf93e6fa0c655/seite-08.png",
  "./pdf-vorschau/ce4bf93e6fa0c655/seite-09.png",
  "./pdf-vorschau/ce4bf93e6fa0c655/seite-10.png",
  "./pdf-vorschau/ce4bf93e6fa0c655/seite-11.png",
  "./pdf-vorschau/ce4bf93e6fa0c655/seite-12.png",
  "./pdf-vorschau/ce4bf93e6fa0c655/seite-13.png",
  "./pdf-vorschau/ce4bf93e6fa0c655/seite-14.png",
  "./pdf-vorschau/ce4bf93e6fa0c655/index.html",
  "./pdf-vorschau/882548db3ee4c005/seite-01.png",
  "./pdf-vorschau/882548db3ee4c005/seite-02.png",
  "./pdf-vorschau/882548db3ee4c005/seite-03.png",
  "./pdf-vorschau/882548db3ee4c005/seite-04.png",
  "./pdf-vorschau/882548db3ee4c005/seite-05.png",
  "./pdf-vorschau/882548db3ee4c005/seite-06.png",
  "./pdf-vorschau/882548db3ee4c005/seite-07.png",
  "./pdf-vorschau/882548db3ee4c005/seite-08.png",
  "./pdf-vorschau/882548db3ee4c005/seite-09.png",
  "./pdf-vorschau/882548db3ee4c005/seite-10.png",
  "./pdf-vorschau/882548db3ee4c005/seite-11.png",
  "./pdf-vorschau/882548db3ee4c005/seite-12.png",
  "./pdf-vorschau/882548db3ee4c005/seite-13.png",
  "./pdf-vorschau/882548db3ee4c005/seite-14.png",
  "./pdf-vorschau/882548db3ee4c005/seite-15.png",
  "./pdf-vorschau/882548db3ee4c005/index.html",
  "./pdf-vorschau/68886d4770b13c2c/seite-01.png",
  "./pdf-vorschau/68886d4770b13c2c/seite-02.png",
  "./pdf-vorschau/68886d4770b13c2c/seite-03.png",
  "./pdf-vorschau/68886d4770b13c2c/seite-04.png",
  "./pdf-vorschau/68886d4770b13c2c/seite-05.png",
  "./pdf-vorschau/68886d4770b13c2c/seite-06.png",
  "./pdf-vorschau/68886d4770b13c2c/seite-07.png",
  "./pdf-vorschau/68886d4770b13c2c/seite-08.png",
  "./pdf-vorschau/68886d4770b13c2c/seite-09.png",
  "./pdf-vorschau/68886d4770b13c2c/seite-10.png",
  "./pdf-vorschau/68886d4770b13c2c/seite-11.png",
  "./pdf-vorschau/68886d4770b13c2c/seite-12.png",
  "./pdf-vorschau/68886d4770b13c2c/seite-13.png",
  "./pdf-vorschau/68886d4770b13c2c/seite-14.png",
  "./pdf-vorschau/68886d4770b13c2c/seite-15.png",
  "./pdf-vorschau/68886d4770b13c2c/index.html",
  "./pdf-vorschau/c275de4f2b3b1b01/seite-1.png",
  "./pdf-vorschau/c275de4f2b3b1b01/seite-2.png",
  "./pdf-vorschau/c275de4f2b3b1b01/seite-3.png",
  "./pdf-vorschau/c275de4f2b3b1b01/index.html",
  "./pdf-vorschau/aceca8ecaf1e40c2/seite-01.png",
  "./pdf-vorschau/aceca8ecaf1e40c2/seite-02.png",
  "./pdf-vorschau/aceca8ecaf1e40c2/seite-03.png",
  "./pdf-vorschau/aceca8ecaf1e40c2/seite-04.png",
  "./pdf-vorschau/aceca8ecaf1e40c2/seite-05.png",
  "./pdf-vorschau/aceca8ecaf1e40c2/seite-06.png",
  "./pdf-vorschau/aceca8ecaf1e40c2/seite-07.png",
  "./pdf-vorschau/aceca8ecaf1e40c2/seite-08.png",
  "./pdf-vorschau/aceca8ecaf1e40c2/seite-09.png",
  "./pdf-vorschau/aceca8ecaf1e40c2/seite-10.png",
  "./pdf-vorschau/aceca8ecaf1e40c2/seite-11.png",
  "./pdf-vorschau/aceca8ecaf1e40c2/seite-12.png",
  "./pdf-vorschau/aceca8ecaf1e40c2/seite-13.png",
  "./pdf-vorschau/aceca8ecaf1e40c2/seite-14.png",
  "./pdf-vorschau/aceca8ecaf1e40c2/seite-15.png",
  "./pdf-vorschau/aceca8ecaf1e40c2/index.html",
  "./pdf-vorschau/09c856ca83a56395/seite-1.png",
  "./pdf-vorschau/09c856ca83a56395/seite-2.png",
  "./pdf-vorschau/09c856ca83a56395/seite-3.png",
  "./pdf-vorschau/09c856ca83a56395/seite-4.png",
  "./pdf-vorschau/09c856ca83a56395/index.html",
  /* PDF-VORSCHAU-END */
  "./bedienung.css","./bildfuehrung.js","./bildfuehrung.css","./design-a.css","./orientierung.css","./kachel-wechsel.js","./zugang.html","./zugang.js","./zugang.css","./portal.css","./material-index.js","./workshop-durchfuehrung.js",
"./workshop.html","./workshop.js","./workshop.css","./workshop-daten.js","./workshop-erweiterung.js","./material/Kahoot_Facebook_Referenzmodul.xlsx","./material/Cybermobbing_Workshop_Referenzmodul.pptx","./material/index.html","./material/Trainerleitfaden_TikTok.pdf","./material/Snapchat_Workshop_Referenzmodul.pptx","./material/Kahoot_TikTok_Referenzmodul.xlsx","./material/TikTok_Workshop_Referenzmodul.pptx","./material/Trainerleitfaden_Facebook.pdf","./material/Trainerleitfaden_Snapchat.pdf","./material/Kahoot_Snapchat_Referenzmodul.xlsx","./material/Trainerleitfaden_Instagram.pdf","./material/Trainerleitfaden_Cybermobbing.pdf","./material/Instagram_Workshop_Referenzmodul.pptx","./material/Kahoot_Instagram_Referenzmodul.xlsx","./material/Facebook_Workshop_Referenzmodul.pptx","./material/Kahoot_Cybermobbing_Referenzmodul.xlsx","./material/arbeitsmaterial/Profil-Karten_Facebook.pptx","./material/arbeitsmaterial/Situationskarten_Cybermobbing.pdf","./material/arbeitsmaterial/Situationskarten_Cybermobbing.pptx","./material/arbeitsmaterial/Regel-Plakat.pdf","./material/arbeitsmaterial/Antwortkarten_ABC.pdf","./material/arbeitsmaterial/Trend-Karten_TikTok.pptx","./material/arbeitsmaterial/Profil-Karten_Facebook.pdf","./material/arbeitsmaterial/README.md","./material/arbeitsmaterial/Antwortkarten_ABC.pptx","./material/arbeitsmaterial/Ablauf-Plakat.pdf","./material/arbeitsmaterial/Regel-Plakat.pptx","./material/arbeitsmaterial/Hilfe-Karte_Meine_Hilfe.pptx","./material/arbeitsmaterial/Hilfe-Karte_Meine_Hilfe.pdf","./material/arbeitsmaterial/Trend-Karten_TikTok.pdf","./material/arbeitsmaterial/Ablauf-Plakat.pptx","./praxis/index.html","./praxis/vorlesen.js","./praxis/facebook.html","./praxis/whatsapp.html","./praxis/youtube.html","./praxis/snapchat.html","./praxis/instagram.html","./praxis/tiktok.html",
"./entwurf.css", "./entwurf.js", "./entwurf-storage.js", "./profil-kern.js",
  /* Kern */
  "./",
  "./index.html",
  "./styles.css",
  "./design.css",
  "./app.js",
  "./lesehilfen.js",
  "./lesehilfen-de.js",
  "./topics.js",
  "./content-de.js",
  "./begleitung-de.js",
  "./szenarien-de.js",
  "./regeln-de.js",
  "./uebungen-de.js",
  "./ketten-de.js",
  "./weiterlernen-de.js",
  "./alltag-de.js",
  "./favicon.svg",
  "./manifest.webmanifest",
  "./404.html",
  "./fortschritt.html",

  /* Statische Seiten */
  "./barrierefreiheit.html",
  "./sprachstufen.html",
  "./ueber-alex-und-tilda.html",
  "./impressum.html",
  "./quellen.html",
  "./datenschutz.html",
  "./barrierearme-lernplattform-einfache-sprache.html",
  "./datenschutz-social-media-lernangebot.html",

  /* Wegzeichen-Figuren (Paket W, statisch, transparent) */
  "./assets/figures/alex-tilda-winken.webp",
  "./assets/brand/alex-tilda-kopf-v4-nah-v1.webp",
  "./assets/figures/alex-tilda-themen.webp",
  "./assets/figures/alex-tilda-lernweg.webp",
  "./assets/figures/alex-tilda-einstellungen.webp",
  "./assets/figures/alex-tilda-ruhig.webp",
  "./assets/figures/alex-tilda-hilfe.webp",
  "./assets/figures/alex-tilda-erfolg.webp",
  "./assets/figures/alex-tilda-nachdenken.webp",
  "./assets/scenes/hilfe-beweise.webp",
  "./assets/scenes/hilfe-stress.webp",
  "./assets/scenes/hilfe-unterstuetzung.webp",
  "./assets/scenes/hilfe-handlungsplan.webp",

  /* Lektions-Bilder */


  /* Eigene Zeichen fuer die sechs App-Themen (F2). Vorher teilten sich je
     zwei Themen dasselbe Symbol: WhatsApp/Facebook, Instagram/Snapchat und
     YouTube/TikTok waren nur an der Hintergrundfarbe zu unterscheiden. */


  /* Freigegebene Bildbibliothek und gemeinsames Piktogramm-Set (D14). */
  "./assets/scenes/betrug-abo.webp",
  "./assets/scenes/betrug-gewinn.webp",
  "./assets/scenes/betrug-grundwissen.webp",
  "./assets/scenes/betrug-hallo-mama.webp",
  "./assets/scenes/betrug-hilfe.webp",
  "./assets/scenes/betrug-liebe.webp",
  "./assets/scenes/betrug-paket.webp",
  "./assets/scenes/betrug-qr-code.webp",
  "./assets/scenes/betrug-schockanruf.webp",
  "./assets/scenes/betrug-schutz.webp",
  "./assets/scenes/betrug-tricks.webp",
  "./assets/scenes/datenschutz-daten-anfrage.webp",
  "./assets/scenes/datenschutz-passwort.webp",
  "./assets/scenes/datenschutz-private-daten.webp",
  "./assets/scenes/einkaufen-achtung.webp",
  "./assets/scenes/einkaufen-bezahlen.webp",
  "./assets/scenes/einkaufen-hilfe.webp",
  "./assets/scenes/einkaufen-shop.webp",
  "./assets/scenes/facebook-anfragen.webp",
  "./assets/scenes/facebook-beitrag.webp",
  "./assets/scenes/facebook-einstellungen.webp",
  "./assets/scenes/facebook-profil.webp",
  "./bildmedien.css","./bildmedien.js","./bildherkunft.js",
  "./assets/scenes/betrug-liebe-entwurf-v1.webp",
  "./assets/scenes/betrug-paket-entwurf-v2.webp",
  "./assets/scenes/betrug-gewinn-lupenansicht-entwurf-v2.webp",
  "./assets/scenes/ki-antwort-pruefen-entwurf-v1.webp",
  "./assets/scenes/betrug-grundwissen-entwurf-v1.webp",
  "./assets/scenes/betrug-tricks-entwurf-v1.webp",
  "./assets/scenes/einkaufen-hilfe-entwurf-v1.webp",
  "./assets/scenes/hilfe-unterstuetzung-entwurf-v1.webp",
  "./assets/scenes/szene-gefuehle-entwurf-v1.webp",
  "./assets/scenes/szene-hilfe-holen-entwurf-v1.webp",
  "./assets/scenes/facebook-anfragen-entwurf-v1.webp",
  "./assets/scenes/instagram-story-entwurf-v1.webp",
  "./assets/scenes/snapchat-bilder-entwurf-v1.webp",
  "./assets/scenes/snapchat-private-bilder-entwurf-v1.webp",
  "./assets/scenes/tiktok-aehnliche-videos-entwurf-v1.webp",
  "./assets/scenes/tiktok-video-posten-entwurf-v1.webp",
  "./assets/scenes/youtube-pausen-entwurf-v1.webp",
  "./assets/scenes/youtube-werbung-entwurf-v1.webp",
  "./assets/scenes/einkaufen-versteckte-kosten-entwurf-v5.webp",
  "./assets/scenes/ds2-v2.webp",
  "./assets/scenes/ig1-v2.webp",
  "./assets/scenes/be3-v2.webp",
  "./assets/scenes/tt1-entwurf-v1.webp",
  "./assets/scenes/whatsapp-nutzen-entwurf-v3.webp",
  "./assets/scenes/alex-tilda-unbekannt-innehalten-entwurf-v2.webp",
  "./assets/scenes/online-einkauf-lieferung-entwurf-v1.webp",
  "./assets/scenes/hilfe-gespraech-entwurf-v1.webp",
  "./assets/figures/fragend-entwurf-v1.webp",
  "./assets/scenes/betrug-danach-ruhig-entwurf-v1.webp",
  "./assets/pictograms/loeschen-entwurf-v1.svg",
  "./assets/scenes/betrug-hallo-mama-entwurf-v6.webp",
  "./assets/scenes/ki-fehler-entwurf-v5.webp",
  "./assets/scenes/instagram-bearbeitet-entwurf-v5.webp",
  "./assets/scenes/fakes-bilder.webp",
  "./assets/scenes/fakes-pruefen.webp",
  "./assets/scenes/fakes-stimmen.webp",
  "./assets/scenes/instagram-bearbeitet.webp",
  "./assets/scenes/instagram-story.webp",
  "./assets/scenes/ki-antwort-pruefen.webp",
  "./assets/scenes/ki-chatbot.webp",
  "./assets/scenes/ki-fehler.webp",
  "./assets/scenes/ki-gesundheit-geld.webp",
  "./assets/scenes/snapchat-bilder.webp",
  "./assets/scenes/snapchat-private-bilder.webp",
  "./assets/scenes/szene-fotos.webp",
  "./assets/scenes/szene-gefuehle.webp",
  "./assets/scenes/szene-grundwissen.webp",
  "./assets/scenes/szene-handlungsplan.webp",
  "./assets/scenes/szene-hilfe-holen.webp",
  "./assets/scenes/szene-ki-echt.webp",
  "./assets/scenes/szene-kommentare.webp",
  "./assets/scenes/szene-merken.webp",
  "./assets/scenes/szene-private-nachrichten.webp",
  "./assets/scenes/szene-standort.webp",
  "./assets/scenes/szene-stress.webp",
  "./assets/scenes/tiktok-aehnliche-videos.webp",
  "./assets/scenes/tiktok-trends.webp",
  "./assets/scenes/tiktok-video-posten.webp",
  "./assets/figures/vormachen-alex.webp",
  "./assets/figures/vormachen-tilda.webp",
  "./assets/scenes/whatsapp-code.webp",
  "./assets/scenes/whatsapp-fremde-nummer.webp",
  "./assets/scenes/whatsapp-gruppen.webp",
  "./assets/scenes/whatsapp-links.webp",
  "./assets/scenes/youtube-mutproben.webp",
  "./assets/scenes/youtube-pausen.webp",
  "./assets/scenes/youtube-werbung.webp",
  /* Master v4 Szenen (neu) */
  "./assets/pictograms/anruf.svg",
  "./assets/pictograms/ask.svg",
  "./assets/pictograms/bank.svg",
  "./assets/pictograms/betrug.svg",
  "./assets/pictograms/birthday.svg",
  "./assets/pictograms/block.svg",
  "./assets/pictograms/card.svg",
  "./assets/pictograms/check.svg",
  "./assets/pictograms/clock.svg",
  "./assets/pictograms/code.svg",
  "./assets/pictograms/data.svg",
  "./assets/pictograms/drucken.svg",
  "./assets/pictograms/einkaufen.svg",
  "./assets/pictograms/einstellungen.svg",
  "./assets/pictograms/erfahren.svg",
  "./assets/pictograms/example.svg",
  "./assets/pictograms/exercise.svg",
  "./assets/pictograms/facebook.svg",
  "./assets/pictograms/fake.svg",
  "./assets/pictograms/feel.svg",
  "./assets/pictograms/friend.svg",
  "./assets/pictograms/geschafft.svg",
  "./assets/pictograms/geschenk.svg",
  "./assets/pictograms/globe.svg",
  "./assets/pictograms/handy.svg",
  "./assets/pictograms/help.svg",
  "./assets/pictograms/home.svg",
  "./assets/pictograms/instagram.svg",
  "./assets/pictograms/key.svg",
  "./assets/pictograms/ki.svg",
  "./assets/pictograms/leise.svg",
  "./assets/pictograms/lernweg.svg",
  "./assets/pictograms/lesen.svg",
  "./assets/pictograms/link.svg",
  "./assets/pictograms/location.svg",
  "./assets/pictograms/lock.svg",
  "./assets/pictograms/mail.svg",
  "./assets/pictograms/message.svg",
  "./assets/pictograms/money.svg",
  "./assets/pictograms/neu.svg",
  "./assets/pictograms/no.svg",
  "./assets/pictograms/offline.svg",
  "./assets/pictograms/paket.svg",
  "./assets/pictograms/pause.svg",
  "./assets/pictograms/people.svg",
  "./assets/pictograms/person.svg",
  "./assets/pictograms/photo.svg",
  "./assets/pictograms/plan.svg",
  "./assets/pictograms/quiz.svg",
  "./assets/pictograms/remember.svg",
  "./assets/pictograms/report.svg",
  "./assets/pictograms/search.svg",
  "./assets/pictograms/snapchat.svg",
  "./assets/pictograms/start.svg",
  "./assets/pictograms/stop.svg",
  "./assets/pictograms/stranger.svg",
  "./assets/pictograms/themen.svg",
  "./assets/pictograms/tiktok.svg",
  "./assets/pictograms/understand.svg",
  "./assets/pictograms/video.svg",
  "./assets/pictograms/vorlesen.svg",
  "./assets/pictograms/warning.svg",
  "./assets/pictograms/whatsapp.svg",
  "./assets/pictograms/wiederholen.svg",
  "./assets/pictograms/youtube.svg",

  /* QR-Karten (Workshops und Begleitung) */
  "./assets/qr/datenschutz.svg",
  "./assets/qr/whatsapp.svg",
  "./assets/qr/facebook.svg",
  "./assets/qr/instagram.svg",
  "./assets/qr/youtube.svg",
  "./assets/qr/snapchat.svg",
  "./assets/qr/tiktok.svg",
  "./assets/qr/hilfe.svg",
  "./assets/qr/ki.svg",
  "./assets/qr/fakes.svg",
  "./assets/qr/betrug.svg",
  "./assets/qr/einkaufen.svg",
  "./assets/qr/startseite.svg",

  /* Schriften — WOFF2 (primär) + TTF (Fallback, optional) */
  "./assets/fonts/atkinson-regular.woff2",
  "./assets/fonts/atkinson-regular-ext.woff2",
  "./assets/fonts/atkinson-bold.woff2",
  "./assets/fonts/atkinson-bold-ext.woff2",
  "./assets/fonts/atkinson-regular.ttf",
  "./assets/fonts/atkinson-bold.ttf",

  /* Interaktives Lern-Handy (34 Lernwege) & Public Beta 4 Oberfläche */
  "./designsystem.css",
  "./plattform-nav.css",
  "./plattform-nav.js",
  "./rueckweg.js",
  "./mein-lernweg.html",
  "./testfassung.html",
  "./druckvorlage.html",
  "./mein-alltagsfall.html",
  "./alltagsfall-rueckweg.js",
  "./zeigekarten.js",
  "./lernhandy/index.html",
  "./lernhandy/kurzweg.html",
  "./lernhandy/lernhandy.css",
  "./lernhandy/lernhandy-skin.css",
  "./lernhandy/satzweise.css",
  "./lernhandy/lernhandy.js",
  "./lernhandy/satzweise.js",
  "./lernhandy/kurzweg-lernweg.js",
  "./lernhandy/be1-lernweg.js",
  "./lernhandy/ge1-lernweg.js",
  "./lernhandy/lerneinheit-be1-de.js",
  "./lernhandy/so-lerne-ich.css",
  "./lernhandy/so-lerne-ich.js",
  "./lernhandy/bild-slots.js",
  "./lernhandy/lernkreis-bausteine.js",
  "./lernhandy/lernkreis-erweiterung.css",
  "./lernhandy/lernkreis-wege-daten.js",
  "./lernhandy/postfach.html",
  "./lernhandy/ek3-postfach.html",
  "./lernhandy/postfach-daten.js",
  "./lernhandy/ek3-postfach-daten.js",
  "./lernhandy/vorschau.css",
  "./lernhandy/vorschau.js",
  "./lernkreis/index.html",
  "./lernkreis/lernkreis.css",
  "./lernkreis/lernkreis.js",
  "./lernkreis/uebungen-daten.js",
  "./kompetenzen-de.js",
  "./gruppenworkshop.html",
  "./gruppenworkshop-daten.js",
];

/* Einfache Offline-Fallback-Seite (wenn Netz und Cache komplett fehlen) */
function offlineFallback() {
  const html = `<!doctype html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Offline – Sicher im Internet</title>
  <style>
    body { font-family: Arial, sans-serif; display: flex; flex-direction: column;
           align-items: center; justify-content: center; min-height: 100svh;
           margin: 0; background: #f1f5fa; color: #16222e; text-align: center; padding: 24px; }
    h1 { font-size: 1.5rem; }
    p  { font-size: 1.1rem; line-height: 1.6; max-width: 360px; }
    a  { color: #00528f; font-weight: bold; }
  </style>
</head>
<body>
  <p style="font-size:3rem">📵</p>
  <h1>Du bist gerade offline.</h1>
  <p>Diese Seite konnte nicht geladen werden.<br>
     Bitte verbinde dich mit dem Internet und lade die Seite neu.</p>
  <p><a href="./">Nochmal versuchen</a></p>
</body>
</html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}

/* ---- Install ---- */
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      /* Schriften sind optional – falls noch nicht vorhanden, weitermachen */
      const required = PRECACHE_URLS.filter(
        (u) => !u.includes("assets/fonts/")
      );
      const optional = PRECACHE_URLS.filter(
        (u) => u.includes("assets/fonts/")
      );

      /* cache: "reload" holt jede Datei frisch vom Server. Ohne das nimmt
         addAll Kopien aus dem HTTP-Zwischenspeicher des Browsers (GitHub
         Pages: bis zu 10 Minuten) – dann liegen im neuen Cache alte Dateien,
         und das Update kommt nie an (§16.6). */
      const frisch = (u) => new Request(u, { cache: "reload" });
      return cache.addAll(required.map(frisch)).then(() => {
        /* Schriften einzeln cachen, Fehler ignorieren */
        return Promise.allSettled(
          optional.map((url) =>
            cache.add(frisch(url)).catch(() => { /* Datei fehlt noch – ok */ })
          )
        );
      });
    }).then(() => self.skipWaiting())
  );
});

/* ---- Activate: alte Caches löschen, Seite benachrichtigen ---- */
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      /* Gab es schon einen eigenen Cache? Dann ist das ein Update.
         Wenn nicht, wird die App gerade zum ERSTEN MAL installiert – dann
         darf keine Meldung „wurde aktualisiert" an die Seite gehen.
         (Die Seite prüft das zusätzlich selbst, siehe index.html.) */
      const warUpdate = keys.some(
        (key) => key.startsWith("sicher-im-netz-") && key !== CACHE_NAME
      );
      return Promise.all(
        keys
          .filter((key) =>
            (key.startsWith("sicher-im-netz-") && key !== CACHE_NAME) ||
            key === ALTER_ARASAAC_CACHE)
          .map((key) => caches.delete(key))
      ).then(() => warUpdate);
    }).then(async (warUpdate) => {
      await self.clients.claim();
      if (!warUpdate) return;
      /* Alle offenen Tabs informieren: neues Update ist aktiv */
      const clients = await self.clients.matchAll({ type: "window" });
      clients.forEach((client) => client.postMessage({ type: "SW_UPDATED" }));
    })
  );
});

/* Vorab gespeicherte Seiten, Skripte und Stylesheets bilden zusammen eine
   Fassung. Netzantworten während eines Updates gehören eventuell schon zur
   nächsten Fassung und dürfen diese Dateien nicht einzeln ersetzen. */
const APP_CACHE_PFADE = new Set(PRECACHE_URLS.map(url =>
  new URL(url, self.registration.scope).pathname
));

/* ---- Fetch-Strategie ---- */
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);


  /* Nur eigene Anfragen abfangen (kein Cross-Origin) */
  if (url.origin !== location.origin || event.request.method !== "GET") return;

  /* Interne Schulung und lokale Verfügbarkeit niemals im Lernapp-Cache speichern. */
  const scopePath = new URL(self.registration.scope).pathname;
  const relativePath = url.pathname.slice(scopePath.length);
  if (relativePath.startsWith("intern/") || relativePath.startsWith("lokal/") || relativePath.startsWith("schulung/") || relativePath === "schulung") return;

  /* HTML, JS und CSS: vorab gespeicherte Fassung oder Netz mit Ersatzseite. */
  const isCodeOrDoc = Boolean(event.request.headers.get("accept")?.includes("text/html"))
    || /\.(?:html|js|css)(?:$|\?)/i.test(url.pathname);
  if (isCodeOrDoc) {
    const navigation = event.request.mode === "navigate";
    const optionen = navigation && typeof AbortSignal.timeout === "function"
      ? { signal: AbortSignal.timeout(4500) }
      : undefined;
    event.respondWith((async () => {
      if (APP_CACHE_PFADE.has(url.pathname)) {
        const cached = await caches.match(event.request, { cacheName: CACHE_NAME, ignoreSearch: true });
        if (cached) return cached;
      }
      return fetch(event.request, optionen)
        .then((response) => {
          /* Aktuelle Version im Cache speichern */
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((c) => c.put(url.pathname, clone));
          }
          return response;
        })
        .catch(async () => {
          /* Erst das Ergebnis abwarten: ein Promise ist auch ohne Treffer
             wahr und würde die weiteren Ersatzseiten überspringen. */
          const treffer = await caches.match(event.request, { cacheName: CACHE_NAME, ignoreSearch: true });
          if (treffer) return treffer;
          /* V205-S (V204S-08b): Eine Ersatzseite nur für Seiten. Ein fehlendes
             Skript oder Stylesheet meldet offline einen Fehler statt HTML mit
             Status 200, damit die Seite den Ausfall erkennt. */
          if (!navigation && /\.(?:js|css)$/i.test(url.pathname)) {
            return new Response("", { status: 503, statusText: "Offline", headers: { "Content-Type": "text/plain; charset=utf-8" } });
          }
          return (await caches.match("./index.html", { cacheName: CACHE_NAME })) ||
            (await caches.match("./404.html", { cacheName: CACHE_NAME })) ||
            offlineFallback();
        });
    })());
    return;
  }

  /* Alles andere: Cache-first (Bilder, CSS, JS, Schriften) */
  event.respondWith(
    caches.match(event.request, { cacheName: CACHE_NAME, ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      /* Nicht im Cache: vom Netz laden und speichern */
      return fetch(event.request).then((response) => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return response;
      });
    })
  );
});
