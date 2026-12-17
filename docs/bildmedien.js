/* Gemeinsame Bilddarstellung der Selbstlern-App. Die Herkunftsdaten kommen aus dem Medienkatalog. */
(function () {
  "use strict";

  /* AI-Kennzeichen (16.12.2026): runder Knopf „AI“, erklärt in einfachen Worten.
     Kamera-Fotos tragen kein Zeichen; ihr Nachweis steht unter „Quellen und Nutzungsrechte“. */
  const AI_ERKLAERUNG = "AI bedeutet künstliche Intelligenz (KI). Dieses Bild wurde mit KI erstellt.";
  const AI_SAMMELSATZ = "AI bedeutet künstliche Intelligenz (KI). Die Bilder auf dieser Seite wurden mit KI erstellt.";
  const AI_ZEICHEN = '<span class="bildquelle-zeichen" aria-hidden="true">AI</span>';
  const texte = {
    ki: ["Was bedeutet AI?", AI_ERKLAERUNG]
  };
  const esc = (wert) => String(wert ?? "").replace(/[&<>"]/g, zeichen => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"
  }[zeichen]));

  function herkunftVon(src) {
    return window.Bildherkunft?.[src.split("/assets/").pop().replace(/^assets\//, "")] || "";
  }

  function kennzeichen(src) {
    if (herkunftVon(src) !== "ki") return "";
    return '<button type="button" class="bildquelle" data-bildquelle="ki" data-no-read="true" aria-label="AI: Dieses Bild wurde mit KI erstellt. Erklärung öffnen"><span aria-hidden="true">AI</span></button>';
  }

  function bild({ src, alt, art = "", inhalt = "", herkunft = true }) {
    return `<div class="lernmedium ${esc(art)}">
      ${inhalt || `<img class="lernmedium-bild" src="${esc(src)}" alt="${esc(alt)}" decoding="async">`}
      <div class="lernmedium-bedienung" data-no-read="true">
        <button type="button" class="bildzoom" data-bild-zoom>Bild größer ansehen</button>
        ${herkunft ? kennzeichen(src) : ""}
      </div>
    </div>`;
  }

  let dialog;
  let ausloeser;
  let vorlesenStoppen;

  function oeffnen(knopf) {
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.className = "bilddialog";
      dialog.setAttribute("aria-labelledby", "bilddialog-titel");
      dialog.addEventListener("close", () => {
        vorlesenStoppen?.();
        vorlesenStoppen = null;
        ausloeser?.focus();
        dialog.replaceChildren();
      });
      document.body.append(dialog);
    }

    ausloeser = knopf;
    const schliessen = '<form method="dialog"><button class="bildzoom" autofocus>Schließen</button></form>';
    const quelle = texte[knopf.dataset.bildquelle];
    if (quelle) {
      dialog.innerHTML = `<h2 id="bilddialog-titel">${quelle[0]}</h2><p>${quelle[1]}</p><button class="bildzoom" type="button" data-bild-dialog-vorlesen>Vorlesen</button>${schliessen}`;
    } else {
      const original = knopf.closest(".lernmedium")?.querySelector("img");
      if (!original || !original.naturalWidth) return;
      dialog.innerHTML = `<h2 id="bilddialog-titel">Bild ansehen</h2><img src="${esc(original.currentSrc || original.src)}" alt="${esc(original.alt)}">${original.alt ? `<p aria-hidden="true">${esc(original.alt)}</p><button class="bildzoom" type="button" data-bild-dialog-vorlesen>Bildbeschreibung vorlesen</button>` : ""}${schliessen}`;
    }
    const vorlesen = dialog.querySelector("[data-bild-dialog-vorlesen]");
    if (vorlesen) {
      const beschreibung = dialog.querySelector("p");
      const status = document.createElement("p");
      status.setAttribute("role", "status");
      status.hidden = true;
      vorlesen.after(status);
      vorlesen.addEventListener("click", () => {
        status.hidden = true;
        if (typeof window.SoLerneIch?.vorlesen === "function") {
          vorlesenStoppen = window.SoLerneIch.stoppVorlesen;
          window.SoLerneIch.vorlesen(beschreibung.textContent, {
            force: true,
            onUnavailable: hinweis => {
              status.textContent = hinweis;
              status.hidden = false;
            }
          });
        } else if (typeof window.readShortText === "function") {
          vorlesenStoppen = window.stopReading;
          window.readShortText(beschreibung.textContent, null);
        }
      });
      if (!window.SoLerneIch?.vorlesen && !window.readShortText) vorlesen.remove();
    }
    dialog.showModal();
  }

  document.addEventListener("click", event => {
    const knopf = event.target.closest("[data-bild-zoom], [data-bildquelle]")
      || (event.target.matches(".lernmedium img") && event.target.closest(".lernmedium").querySelector("[data-bild-zoom]"));
    if (knopf) oeffnen(knopf);
  });

  document.addEventListener("error", event => {
    if (event.target instanceof HTMLImageElement) event.target.closest(".lernmedium")?.remove();
  }, true);

  const praxisHinweis = document.querySelector("[data-bildquelle-praxis]");
  if (praxisHinweis) {
    const motive = [...document.querySelectorAll('img[src*="/assets/praxis/"]')];
    if (motive.length && motive.every(img => herkunftVon(img.src) === "ki")) {
      praxisHinweis.innerHTML = `${AI_ZEICHEN} AI bedeutet künstliche Intelligenz (KI). Die Übungsbilder auf dieser Seite wurden mit KI erstellt.`;
      praxisHinweis.hidden = false;
    }
  }

  window.BildMedien = {
    bild, kennzeichen,
    uebersicht: `<p class="bildquelle-uebersicht">${AI_ZEICHEN} ${AI_SAMMELSATZ}</p>`
  };
})();
