/* Weiterleitung zur gemeinsamen Startseite (REST-3, 29.11.2026).
   Adresszusätze bleiben erhalten. Das Ziel ist fest, nur das frühere #intro wird übersetzt.
   replace() lässt die Zurück-Taste nicht an dieser Seite hängen. */
(function () {
  "use strict";
  var ziel = location.hash === "#intro" ? "#start:intro" : "#start";
  location.replace("index.html" + location.search + ziel);
})();
