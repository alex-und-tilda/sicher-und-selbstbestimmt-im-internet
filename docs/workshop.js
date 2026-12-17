/* Entwurf „Workshop beim Thema" – Ansicht für Kursleitungen.
   Liest nur window.WORKSHOP_DATEN (erzeugt aus docs/material). Speichert nichts.
   Adressen: #<thema>[/<bereich>[/<wert>]], z. B. #facebook/folien/26 */
(function () {
  "use strict";

  const DATEN = window.WORKSHOP_DATEN || {};
  const main = document.getElementById("inhalt");
  const reiter = document.getElementById("wsReiter");
  const ansage = document.getElementById("wsAnsage");

  const BEREICHE = [
    ["ueberblick", "Vorbereiten"],
    ["durchfuehren", "Durchführen"],
    ["folien", "Präsentieren"],
    ["leitfaden", "Trainerleitfaden"],
    ["material", "Material ausgeben"],
    ["quiz", "Gemeinsam üben"],
    ["teilnehmende", "Für Teilnehmende"],
  ];

  // Nur vorhandene, zum tatsächlichen Ablauf passende Zeichen. Fehlende
  // Metaphern werden nicht durch Video-, Warn- oder Erfolgszeichen ersetzt.
  const BEREICH_ZEICHEN = {durchfuehren:'plan', leitfaden:'lesen', quiz:'quiz'};
  function bereichZeichen(bereich) {
    const key = BEREICH_ZEICHEN[bereich];
    return key ? `<img class="orientierung-zeichen" src="assets/pictograms/${key}.svg" width="28" height="28" alt="" aria-hidden="true">` : '';
  }

  const WORKSHOP_KACHEL_META = {
    facebook: {
      icon: "facebook",
      kurz: "Beiträge, Freundschaftsanfragen und Sichtbarkeit gemeinsam in der Gruppe besprechen."
    },
    instagram: {
      icon: "instagram",
      kurz: "Privates Konto, Nachrichten, Werbung und Kommentare gemeinsam erproben."
    },
    snapchat: {
      icon: "snapchat",
      kurz: "Fotos sicher teilen, Standort und Geist-Modus in der Gruppe kennenlernen."
    },
    tiktok: {
      icon: "tiktok",
      kurz: "Pausen beim Scrollen, Quellen prüfen und sichere Einstellungen gemeinsam ansehen."
    },
    cybermobbing: {
      icon: "help",
      kurz: "Beleidigungen im Netz erkennen, Beweise sichern und gemeinsam Hilfe holen."
    }
  };

  const WORKSHOP_HANDY_WEGE = {
    facebook: [
      { weg: "fb2", meta: "Gemeinsam beraten und abwägen" },
      { weg: "fb1", meta: "Sichtbarkeit einstellen" }
    ],
    instagram: [
      { weg: "ig1", meta: "Konto-Schutz prüfen" },
      { weg: "ig2", meta: "Über das Teilen eines Fotos entscheiden" }
    ],
    snapchat: [
      { weg: "sc1", meta: "Fotos sicher teilen" },
      { weg: "sc2", meta: "Geist-Modus ausprobieren" }
    ],
    tiktok: [
      { weg: "tt1", meta: "Eine passende Video-Auswahl erkennen" },
      { weg: "tt2", meta: "Über einen Trend entscheiden" }
    ],
    cybermobbing: [
      { weg: "h2", meta: "Ton am Handy prüfen" },
      { weg: "h1", meta: "Auf einen Fehler beim Senden reagieren" },
      { weg: "ge1", meta: "Alle Plattformen vergleichen" }
    ]
  };

  function handyBoxHtml(id) {
    const wege = WORKSHOP_HANDY_WEGE[id] || [];
    if (!wege.length) return "";
    const erster = wege[0];
    return `
      <section class="card ws-block">
        <h2>Jetzt gemeinsam im Übungs-Handy ausprobieren</h2>
        <p class="ws-klein">Passend zu diesem Workshop öffnet sich die Übung direkt im integrierten Übungs-Handy der Lern-App – zum gemeinsamen Ausprobieren und Besprechen in der Gruppe, ohne echtes Konto und ohne Anmeldung.</p>
        <p style="margin:10px 0 12px;"><a class="ws-knopf" href="index.html#handy:${encodeURIComponent(erster.weg)}">Im großen Übungs-Handy öffnen: ${esc(KURZWEGE[erster.weg].name)}</a></p>
        <ul class="ws-einstiege">
          ${wege.map((w) => `<li><a href="index.html#handy:${encodeURIComponent(w.weg)}"><span class="ws-mat-titel">${esc(KURZWEGE[w.weg].name)}</span><span class="ws-mat-meta">${esc(w.meta)}</span></a></li>`).join("")}
        </ul>
      </section>`;
  }

  // ------------------------------------------------------------ Hilfen

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* Verweise auf die Lernplattform in den Notizen anklickbar machen. */
  function verlinkt(text) {
    return esc(text)
      .replace(/(^|[\s(„])(#thema-([a-z]+)(?::[a-z]+)?)/g,
        (m, vor, h, thema) => `${vor}<a href="index.html#thema-${encodeURIComponent(thema)}">Thema öffnen</a>`)
      .replace(/(^|[\s(\/])(praxis\/[a-z]+\.html)/g,
        (m, vor, p) => `${vor}<a href="${p}" target="_blank" rel="noopener">${p}</a>`);
  }

  function groesse(bytes) {
    return bytes >= 1024 * 1024
      ? (bytes / 1024 / 1024).toFixed(1).replace(".", ",") + " MB"
      : Math.round(bytes / 1024) + " KB";
  }

  /* Kleines Markdown für die Anleitung zum Arbeitsmaterial:
     Absätze, Listen, Tabellen, **fett**, `code`. */
  function md(text) {
    const inline = (s) => esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
    const out = [];
    const zeilen = text.split("\n");
    let i = 0;
    while (i < zeilen.length) {
      const z = zeilen[i];
      if (!z.trim()) { i++; continue; }
      if (z.startsWith("|")) {
        const rows = [];
        while (i < zeilen.length && zeilen[i].startsWith("|")) {
          const cells = zeilen[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
          if (!cells.every((c) => /^:?-+:?$/.test(c))) rows.push(cells);
          i++;
        }
        out.push(`<div class="ws-tabelle"><table><thead><tr>${rows[0].map((c) => `<th scope="col">${inline(c)}</th>`).join("")}</tr></thead><tbody>`
          + rows.slice(1).map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")
          + `</tbody></table></div>`);
        continue;
      }
      if (/^(- |\d+\. )/.test(z)) {
        const geordnet = /^\d+\. /.test(z);
        const items = [];
        while (i < zeilen.length && /^(- |\d+\. )/.test(zeilen[i])) {
          items.push(zeilen[i].replace(/^(- |\d+\. )/, ""));
          i++;
        }
        const tag = geordnet ? "ol" : "ul";
        out.push(`<${tag}>${items.map((t) => `<li>${inline(t)}</li>`).join("")}</${tag}>`);
        continue;
      }
      const absatz = [];
      while (i < zeilen.length && zeilen[i].trim() && !/^(\||- |\d+\. )/.test(zeilen[i])) {
        absatz.push(zeilen[i]);
        i++;
      }
      out.push(`<p>${inline(absatz.join(" "))}</p>`);
    }
    return out.join("");
  }

  function readme(d, titel) {
    return d.arbeitsmaterial_readme.abschnitte[titel] || "";
  }

  function weitere(d, titel) {
    const w = d.folien[0].weitere.find((x) => x.titel === titel);
    return w ? w.text : "";
  }


  function dateiLink(info, text, klasse) {
    return `<a class="${klasse || "ws-datei"}" href="${esc(info.pfad)}" download>`
      + `${esc(text)} <span class="ws-datei-meta">${esc(info.pfad.split(".").pop().toUpperCase())} · ${groesse(info.bytes)}</span></a>`;
  }

  function statusChip(text, art) {
    return `<span class="ws-chip ws-chip-${art}">${esc(text)}</span>`;
  }

  // ------------------------------------------------------------ Abschnitte der Präsentation

  /* Abschnitte nach den Folientiteln: Trennfolien „Thema 1–4" sowie
     „Pause", „Praxis", erste Quizfolie und „Das haben wir gelernt". */
  function abschnitte(d) {
    const out = [];
    d.folien.forEach((f) => {
      let name = null;
      if (f.nr === 1) name = "Ankommen";
      else if (f.trenner) name = f.titel;
      else if (f.titel === "Pause") name = "Pause";
      else if (f.titel === "Praxis") name = "Praxis";
      else if (/Frage 1 von/.test(f.titel)) name = "Quiz-Gespräch";
      else if (f.titel === "Das haben wir gelernt") name = "Abschluss";
      if (name) out.push({ name, von: f.nr, folien: [] });
      out[out.length - 1].folien.push(f);
    });
    out.forEach((a) => {
      a.bis = a.folien[a.folien.length - 1].nr;
      a.minuten = a.folien.reduce((s, f) => s + (parseInt((f.notizen.Zeit || "").replace(/\D+/g, ""), 10) || 0), 0);
    });
    return out;
  }

  // ------------------------------------------------------------ Ansichten

  function ansichtUeberblick(id, d) {
    const f1 = d.folien[0];
    const unter = f1.zeilen.find((z) => z.art === "text");
    const ablauf = weitere(d, "Ablauf").replace(/\.$/, "").split(" · ");
    const ziele = weitere(d, "Lernziele des Moduls").split(/\s*\(\d\)\s*/).filter(Boolean);
    const pflicht = d.arbeitsmaterial.filter((a) => a.einsatz.startsWith("Pflicht")).length;
    const karten = [
      ["folien", "lesen", "Präsentation im Browser", `${d.folien.length} Folien mit Notizen zu Lernziel, Methode, Zeit und Material`],
      ["leitfaden", "card", "Trainerleitfaden", `PDF direkt ansehen · ${d.leitfaden.seite.slice(-1)[0] || ""}`],
      ["material", "paket", "Arbeitsmaterial", `${d.arbeitsmaterial.length} Vorlagen, davon ${pflicht} Pflicht · ansehen, drucken, bearbeiten`],
      ["quiz", "quiz", "Quiz-Gespräch", `Karten-Quiz aus den Folien · Kahoot nur nach Freigabe`],
      ["teilnehmende", "people", "Für Teilnehmende", "Klick-Anleitung, QR-Code und Einstiege in die Lernplattform"],
    ];
    return `
      <section class="ws-held card">
        <p class="ws-ueber">Workshop für Gruppen · ${esc(d.praesentation.seite.slice(-1)[0] || "")}</p>
        <h2>${esc(f1.titel)}</h2>
        ${unter ? `<p class="ws-held-unter">${esc(unter.text)}</p>` : ""}
        <div class="ws-held-aktionen">
          <a class="ws-knopf primaer" href="#${id}/durchfuehren/1">Workshop durchführen</a>
          ${dateiLink(d.praesentation, "PowerPoint herunterladen", "ws-knopf ws-knopf-leise")}
        </div>
      </section>

      <ul class="kachel-raster kachel-raster--angebote ws-bereichsraster" aria-label="Bereiche">
        ${karten.map(([b, icon, t, s]) => `<li><a class="angebotskachel" href="#${id}/${b}">
          <span class="angebotskachel-symbol" aria-hidden="true"><img src="assets/pictograms/${icon}.svg" alt=""></span>
          <span class="angebotskachel-text-block"><strong class="angebotskachel-titel">${esc(t)}</strong><span class="angebotskachel-text">${esc(s)}</span></span>
        </a></li>`).join("")}
      </ul>

      ${handyBoxHtml(id, true)}

      <div class="ws-zwei">
        <section class="card ws-block">
          <h3>Ablauf (90 Minuten)</h3>
          <ol class="ws-ablauf">${ablauf.map((s) => {
            const m = s.match(/^(\d+–\d+)\s+(.*)$/);
            return m ? `<li><span class="ws-zeit">${esc(m[1])}</span><span>${esc(m[2])}</span></li>` : `<li><span></span><span>${esc(s)}</span></li>`;
          }).join("")}</ol>
        </section>
        <section class="card ws-block">
          <h3>Lernziele</h3>
          <ol class="ws-ziele">${ziele.map((z) => `<li>${esc(z)}</li>`).join("")}</ol>
        </section>
      </div>

      <section class="card ws-block">
        <h3>Vorbereitung</h3>
        <dl class="ws-dl">
          <dt>Am Vortag</dt><dd>${verlinkt(weitere(d, "Vorbereitung am Vortag"))}</dd>
          <dt>Material gesamt</dt><dd>${verlinkt(weitere(d, "Material gesamt"))}</dd>
        </dl>
      </section>

      <details class="card ws-block ws-aufklapp">
        <summary>Sensible Themen</summary>
        <p>${esc(weitere(d, "Sensible Themen"))}</p>
      </details>
      <details class="card ws-block ws-aufklapp">
        <summary>Was live passiert – und was auf der Lernplattform</summary>
        <p>${verlinkt(weitere(d, "Live oder Lernplattform"))}</p>
      </details>
      <details class="card ws-block ws-aufklapp">
        <summary>Unterschiede zwischen Workshop und Lernplattform</summary>
        <p>${esc(weitere(d, "Bekannte Widersprüche zur Lernplattform"))}</p>
      </details>`;
  }

  function folieBuehne(f) {
    if (f.trenner) {
      const [kopf, titel] = f.titel.split(" · ");
      return `<div class="ws-folie ws-folie-trenner"><p class="ws-folie-klein">${esc(kopf)}</p><p class="ws-folie-gross">${esc(titel || "")}</p></div>`;
    }
    const zeilen = f.zeilen.map((z) => {
      if (z.art === "platzhalter") return `<p class="ws-platzhalter">${esc(z.text)}</p>`;
      if (z.art === "bild") return `<p class="ws-platzhalter ws-platzhalter-qr">${esc(z.text)}</p>`;
      if (z.art === "punkt") return `<p class="ws-punkt"><span class="ws-marke">${esc(z.marke)}</span><span>${esc(z.text)}</span></p>`;
      return `<p>${esc(z.text)}</p>`;
    }).join("");
    return `<div class="ws-folie"><h2 class="ws-folie-titel">${esc(f.titel)}</h2><div class="ws-folie-text">${zeilen}</div></div>`;
  }

  function ansichtFolien(id, d, wert) {
    const n = Math.min(Math.max(parseInt(wert, 10) || 1, 1), d.folien.length);
    const f = d.folien[n - 1];
    const teile = abschnitte(d);
    const akt = teile.find((a) => n >= a.von && n <= a.bis);
    const reihenfolge = ["Lernziel", "Methode", "Sozialform", "Zeit", "Material", "Hinweis", "Bildvorschlag", "Lernplattform"];
    const notizen = reihenfolge.filter((k) => f.notizen[k]).map((k) =>
      `<dt>${esc(k)}</dt><dd>${verlinkt(f.notizen[k])}</dd>`).join("");
    const modul = f.weitere.length
      ? `<details class="ws-aufklapp ws-modul"><summary>Leitfaden zum ganzen Modul (${f.weitere.length} Abschnitte)</summary>${f.weitere.map((w) =>
          `<h3>${esc(w.titel)}</h3><p>${verlinkt(w.text)}</p>`).join("")}</details>`
      : "";
    const antwort = (f.notizen.Hinweis || '').match(/Passende Antwort: ([ABC])/);
    const korrekt = antwort && f.zeilen.find(z => z.art === 'punkt' && z.marke === antwort[1]);
    return `
      ${document.body.classList.contains("ws-nur-folie") ? `<h1 class="sr-only">${esc(d.name)} – Folie ${n}: ${esc(f.titel)}</h1>` : ""}
      <div class="ws-folien">
        <nav class="ws-kapitel" aria-label="Abschnitte der Präsentation">
          ${teile.map((a) => `<a href="#${id}/folien/${a.von}" ${a === akt ? 'aria-current="true"' : ""}><span>${esc(a.name)}</span><span class="ws-kapitel-meta">Folie ${a.von}${a.bis > a.von ? "–" + a.bis : ""} · ${a.minuten} Min</span></a>`).join("")}
        </nav>
        <div class="ws-folien-haupt">
          <div class="ws-folien-leiste">
            <a class="ws-knopf" href="#${id}/folien/${Math.max(1, n - 1)}" ${n === 1 ? 'aria-disabled="true"' : ""} data-taste="ArrowLeft">← Zurück</a>
            <div class="ws-wahl"><label class="sr-only" for="wsFolienWahl">Folie wählen</label>
              <select id="wsFolienWahl">${d.folien.map((x) => `<option value="${x.nr}" ${x.nr === n ? "selected" : ""}>${x.nr}. ${esc(x.titel)}</option>`).join("")}</select>
            </div>
            <a class="ws-knopf" href="#${id}/folien/${Math.min(d.folien.length, n + 1)}" ${n === d.folien.length ? 'aria-disabled="true"' : ""} data-taste="ArrowRight">Weiter →</a>
            <button type="button" class="ws-knopf ws-knopf-leise" id="wsVollbild">Vollbild</button>
          </div>
          <figure class="ws-buehne" id="wsBuehne" aria-label="Folie ${n} von ${d.folien.length}" tabindex="0">
            ${folieBuehne(f)}
            ${korrekt ? `<details class="ws-aufloesung"><summary>Passende Antwort zeigen</summary><p>${esc(korrekt.marke)}: ${esc(korrekt.text)}</p></details>` : ''}
            <figcaption class="ws-folie-nr">${n} / ${d.folien.length}</figcaption>
          </figure>
          <p class="ws-klein">Textansicht der Folie.
            Pfeiltasten blättern. Für den Beamer: ${dateiLink(d.praesentation, "PowerPoint-Datei", "ws-link")}.</p>
        </div>
        <aside class="ws-notizen card" tabindex="0" aria-label="Notizen zu Folie ${n}">
          <h2>Notizen für die Leitung</h2>
          <dl class="ws-dl">${notizen || "<dt>Notiz</dt><dd>keine</dd>"}</dl>
          ${modul}
        </aside>
      </div>`;
  }

  function pdfAnsicht(info, titel) {
    const v=window.PDF_VORSCHAU?.[info.pfad];
    if(v && v.sha256===info.sha256)return `<div class="ws-pdf-seiten" aria-label="${esc(titel)}">
      <p><a class="ws-knopf" href="${esc(v.druck)}" target="_blank" rel="noopener">Druckansicht der Seiten öffnen</a>
      <a class="ws-link" href="${esc(info.pfad)}" target="_blank" rel="noopener">PDF öffnen</a></p>
      ${v.seiten.map((seite,i)=>`<figure><figcaption>Seite ${i+1} von ${v.seiten.length}</figcaption><img src="${esc(seite.bild)}" alt="Seite ${i+1} – ${esc(titel)}" loading="lazy"><details><summary>Text dieser Seite</summary><pre>${esc(seite.text)}</pre></details></figure>`).join('')}
    </div>`;
    return `
      <div class="ws-pdf">
        <iframe src="${esc(info.pfad)}#view=FitH" title="${esc(titel)}" loading="lazy"></iframe>
      </div>
      <p class="ws-klein">Wird die PDF hier nicht angezeigt?
        <a class="ws-link" href="${esc(info.pfad)}" target="_blank" rel="noopener">In neuem Tab öffnen</a>.</p>`;
  }

  function ansichtLeitfaden(id, d) {
    return `
      <section class="card ws-block">
        <div class="ws-block-kopf">
          <div><h2>Trainerleitfaden</h2><p class="ws-klein">${esc(d.leitfaden.seite.slice(1).join(" · "))}</p></div>
          <div class="ws-aktionen">
            <a class="ws-knopf" href="${esc(d.leitfaden.pfad)}" target="_blank" rel="noopener">Drucken / neuer Tab</a>
            ${dateiLink(d.leitfaden, "Herunterladen", "ws-knopf ws-knopf-leise")}
          </div>
        </div>
        <p class="ws-hinweis">Dieselben Notizen stehen in der
          <a href="#${id}/folien/1">Präsentation im Browser</a> neben jeder Folie.</p>
        ${pdfAnsicht(d.leitfaden, "Trainerleitfaden " + id)}
      </section>`;
  }

  function materialWarnung(d, material) {
    return material.datei === 'Hilfe-Karte_Meine_Hilfe'
      ? `<div class="ws-hinweis ws-hinweis-warn"><h4>Vor dem Drucken ausfüllen</h4>${md(readme(d, "2. Was die Einrichtung vor dem Workshop ausfüllt"))}
        <h4>Datenschutz</h4>${md(readme(d, "6. Datenschutz"))}</div>` : '';
  }

  // Dieselben Quellen und dieselbe PDF-Ansicht wie im Materialbereich.
  // Erst auf Wunsch geöffnet, ohne Schrittwechsel oder neuen Speicherzustand.
  function materialVorschau(d, material) {
    return `<div class="ws-direkt-inhalt">
      <p class="ws-aktionen"><a class="ws-knopf" href="${esc(material.pdf.pfad)}" target="_blank" rel="noopener">Drucken / neuer Tab</a>
      ${dateiLink(material.pptx, 'Zum Bearbeiten', 'ws-knopf ws-knopf-leise')}</p>
      ${materialWarnung(d, material)}
      ${pdfAnsicht(material.pdf, material.name)}
    </div>`;
  }

  function ansichtMaterial(id, d, wert) {
    const gewaehlt = d.arbeitsmaterial.find((a) => a.datei === wert) || d.arbeitsmaterial[0];
    const liste = d.arbeitsmaterial.map((a) => {
      const art = a.einsatz.startsWith("Pflicht") ? "pflicht" : "empfohlen";
      return `<li><a href="#${id}/material/${esc(a.datei)}" ${a === gewaehlt ? 'aria-current="true"' : ""}>
        <span class="ws-mat-titel">${esc(a.pdf.seite[1] || a.name)}</span>
        <span class="ws-mat-meta">${statusChip(a.einsatz, art)} ${esc(a.format)} · ${esc(a.seiten)} S.</span></a></li>`;
    }).join("");
    const extra = materialWarnung(d, gewaehlt);
    const folie5 = gewaehlt.einsatz.match(/Folie (\d+)/);
    return `
      <div class="ws-material">
        <nav class="ws-mat-liste card" aria-label="Arbeitsmaterial ${esc(d.name)}">
          <h2>Arbeitsmaterial</h2>
          <ul>${liste}</ul>
          <a class="ws-link" href="#${id}/material/druck">Druck- und Laminier-Hinweise</a>
        </nav>
        <section class="card ws-block ws-mat-detail">
          ${wert === "druck" ? `
            <h2>Drucken, laminieren, mitgeben</h2>
            ${md(readme(d, "3. Drucken"))}
            <h3>Laminieren</h3>${md(readme(d, "4. Was laminiert wird"))}
            <h3>Mitnehmen</h3>${md(readme(d, "5. Was Teilnehmende mitnehmen"))}
          ` : `
            <div class="ws-block-kopf">
              <div>
                <h2>${esc(gewaehlt.pdf.seite[1] || gewaehlt.name)}</h2>
                <p class="ws-klein">${esc(gewaehlt.pdf.seite.slice(2).join(" · "))}${folie5 ? ` · gebraucht auf <a href="#${id}/folien/${folie5[1]}">Folie ${folie5[1]}</a>` : ""}</p>
              </div>
              <div class="ws-aktionen">
                <a class="ws-knopf" href="${esc(gewaehlt.pdf.pfad)}" target="_blank" rel="noopener">Drucken / neuer Tab</a>
                ${dateiLink(gewaehlt.pptx, "Zum Bearbeiten", "ws-knopf ws-knopf-leise")}
              </div>
            </div>
            ${extra}
            ${pdfAnsicht(gewaehlt.pdf, gewaehlt.name)}
          `}
        </section>
      </div>`;
  }

  function ansichtQuiz(id, d) {
    const quiz = d.folien.filter((f) => /^Quiz-Gespräch/.test(f.titel));
    const fragen = quiz.map((f, i) => {
      const frage = f.zeilen.find((z) => z.art === "text");
      const kern = /KERNFRAGE/.test(f.notizen.Hinweis || "");
      const passend = (f.notizen.Hinweis || "").match(/Passende Antwort: ([ABC])/);
      return `<li class="card ws-frage">
        <div class="ws-frage-kopf">${statusChip(kern ? "Kernfrage" : "Reservefrage", kern ? "pflicht" : "empfohlen")}
          <a href="#${id}/folien/${f.nr}">Folie ${f.nr} zeigen</a></div>
        <p class="ws-frage-text">${i + 1}. ${esc(frage ? frage.text : "")}</p>
        <ul class="ws-antworten">${f.zeilen.filter((z) => z.art === "punkt").map((z) =>
          `<li><span class="ws-marke">${esc(z.marke)}</span>${esc(z.text)}</li>`).join("")}</ul>
        ${passend?`<details class="ws-quiz-loesung"><summary>Passende Antwort zeigen</summary><p>${esc(passend[1])}: ${esc(f.zeilen.find(z=>z.art==='punkt'&&z.marke===passend[1])?.text||'')}</p></details>`:''}
      </li>`;
    }).join("");
    const k = d.kahoot;
    const abgleich = d.quiz_abgleich.length
      ? `<h4>Unterschiede zu den Folien</h4><ul>${d.quiz_abgleich.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
      : "";
    return `
      <section class="card ws-block">
        <h2>Quiz-Gespräch mit Antwortkarten A/B/C</h2>
        <p class="ws-hinweis">${esc(weitere(d, "Quiz"))}</p>
        <div class="ws-held-aktionen">
          <a class="ws-knopf primaer" href="#${id}/folien/${quiz[0] ? quiz[0].nr : 1}">Quiz in der Präsentation starten</a>
          <a class="ws-knopf" href="#${id}/material/Antwortkarten_ABC">Antwortkarten ansehen</a>
        </div>
        <p class="ws-klein">Die passende Antwort aus den Notizen erscheint erst auf Wunsch. Erst gemeinsam besprechen, dann aufklappen.</p>
      </section>
      <ol class="ws-fragen">${fragen}</ol>
      <details class="card ws-block ws-aufklapp">
        <summary>Optionale sensible Gesprächsfrage</summary>
        <p>${verlinkt(weitere(d, "Optionale sensible Gesprächsfrage"))}</p>
      </details>
      <section class="card ws-block ws-kahoot">
        <h3>Kahoot – nur nach Freigabe ${statusChip("optional", "offen")}</h3>
        <ul>${k.hinweise.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
        ${abgleich}
        ${dateiLink(d.kahoot_datei, "Kahoot-Vorlage herunterladen", "ws-knopf ws-knopf-leise")}
      </section>`;
  }

  function ansichtTeilnehmende(id, d) {
    const themaHref = `index.html#thema-${encodeURIComponent(d.thema)}`;
    return `
      ${handyBoxHtml(id)}
      <div class="ws-zwei">
        <section class="card ws-block">
          <h2>Einstiege in die Lernplattform</h2>
          <p class="ws-klein">Öffnet das passende Thema direkt in der Übersicht mit allen Lektionen.</p>
          <ul class="ws-einstiege">
            <li><a href="${themaHref}"><span class="ws-mat-titel">Thema in der Lernplattform öffnen</span><span class="ws-mat-meta">In drei Sprachstufen und mit Vorlesen</span></a></li>
            <li><a href="index.html#workshop-weiter:${encodeURIComponent(id)}"><span class="ws-mat-titel">Nach dem Workshop: Weiterlernen &amp; Merk-Karte</span><span class="ws-mat-meta">Passende Angebote für den Alltag</span></a></li>
            <li><a href="druckvorlage.html"><span class="ws-mat-titel">Kommunikations-Tafel &amp; Begleit-Karte</span><span class="ws-mat-meta">Zum Ausdrucken und Mitnehmen</span></a></li>
          </ul>
        </section>
        <section class="card ws-block ws-qr">
          <h2>QR-Code zum Thema</h2>
          <img src="${esc(d.qr)}" alt="QR-Code zum Thema ${esc(id)} der Lernplattform" width="200" height="200">
          <p class="ws-klein">Der Code führt zum Thema in der Lernplattform.</p>
        </section>
      </div>
      ${d.klick_anleitung ? `<section class="card ws-block">
        <div class="ws-block-kopf">
          <div><h2>Klick-Anleitung ${esc(d.name)}</h2><p class="ws-klein">Vorhandene Anleitung für die Praxis am eigenen Handy:</p></div>
          <a class="ws-knopf" href="${esc(d.klick_anleitung)}" target="_blank" rel="noopener">In neuem Tab öffnen</a>
        </div>
        <div class="ws-handy"><iframe src="${esc(d.klick_anleitung)}" title="Klick-Anleitung ${esc(id)}" loading="lazy"></iframe></div>
      </section>` : ""}`;
  }

  const WS_EINSTIEG_TEXT = {
    leicht: {
      titel: "Workshops zu einzelnen Apps",
      lead: "Hier findest du 5 Workshops für Gruppen. Ein Workshop dauert 90 Minuten.",
      lernkreisTitel: "Gemeinsam üben"
    },
    einfach: {
      titel: "Workshops zu einzelnen Apps",
      lead: "Fünf Workshops für Gruppen. Jeder Workshop dauert 90 Minuten.",
      lernkreisTitel: "Gemeinsam üben"
    },
    alltag: {
      titel: "Workshops zu einzelnen Apps",
      lead: "Fünf Workshops mit Folien, Leitfaden und Material. Jeder Workshop dauert 90 Minuten.",
      lernkreisTitel: "Gemeinsam üben"
    }
  };

  function aktuelleWsSprache() {
    const s = window.SoLerneIch ? window.SoLerneIch.getState().sprache : "leicht";
    if (s === "standard") return "alltag";
    return WS_EINSTIEG_TEXT[s] ? s : "leicht";
  }

  /* Breite Auswahlzeile wie in der App (orientierung.css) */
  function zeile(ziel, icon, titel, text) {
    const titelHtml = esc(titel)
      .replaceAll("Gruppenworkshops", "Gruppen&shy;workshops")
      .replaceAll("Alltagskompetenz", "Alltags&shy;kompetenz");
    const textHtml = esc(text || "").replaceAll("Freundschaftsanfragen", "Freundschafts&shy;anfragen");
    return `<li><a class="auswahlzeile" href="${esc(ziel)}">`
      + `<span class="auswahlzeile-symbol" aria-hidden="true"><img src="assets/pictograms/${esc(icon)}.svg" alt=""></span>`
      + `<span><strong class="auswahlzeile-titel">${titelHtml}</strong>${text ? `<span class="auswahlzeile-text">${textHtml}</span>` : ""}</span>`
      + `<span class="auswahlzeile-pfeil" aria-hidden="true">›</span></a></li>`;
  }

  function ansichtAuswahl() {
    const wt = WS_EINSTIEG_TEXT[aktuelleWsSprache()];
    const themen = Object.keys(DATEN);
    const items = themen.map((t) => {
      const d = DATEN[t];
      const m = WORKSHOP_KACHEL_META[t] || { icon: "people", kurz: "Ausgearbeitetes Workshopmodul für Gruppen." };
      /* Folienzahl, Dauer, Leitfaden und Material stehen auf der Seite des Workshops */
      return zeile("#" + t, m.icon, d.folien[0].titel, m.kurz);
    }).join("");
    return `<section class="ws-block ws-auswahl-block">`
      + `<h2 class="sr-only">Workshops</h2>`
      + `<p class="ws-klein" id="ws-auswahl-lead">${esc(wt.lead)}</p>`
      + `<ul class="auswahlliste bereich-auswahl" aria-label="Workshops">${items}</ul>`
      + `<h2 class="ws-zusatz-titel">Mehr für Gruppen</h2>`
      + `<ul class="auswahlliste bereich-auswahl">`
      + zeile("gruppenworkshop.html", "people", "Gruppenworkshops nach Alltagskompetenz")
      + zeile("index.html#gemeinsam-ueben", "handy", wt.lernkreisTitel)
      + zeile("material/index.html", "paket", "Material zum Download")
      + zeile("praxis/index.html", "einstellungen", "Praxis-Anleitungen für Apps")
      + `</ul>`
      + `<p>Alle Inhalte stammen aus dem vorhandenen Materialbestand von Alex &amp; Tilda.</p>`
      + `</section>`;
  }

  // ------------------------------------------------------------ Steuerung

  function zeigen() {
    let route;try{route=decodeURIComponent(location.hash.slice(1));}catch{route='';}
    const [id, angefragt = "ueberblick", wert = ""] = route.split("/");
    const bereich = BEREICHE.some(([b])=>b===angefragt) ? angefragt : "ueberblick";
    const d = Object.prototype.hasOwnProperty.call(DATEN,id) ? DATEN[id] : null;
    const kopf = document.querySelector(".ws-kopf");
    const symbol = d ? (WORKSHOP_KACHEL_META[id]?.icon || "people") : "lesen";
    kopf.dataset.kopfSymbol = symbol;
    const kopfBild = kopf.querySelector(".seitenkopf-symbol img");
    if (kopfBild) kopfBild.src = `assets/pictograms/${symbol}.svg`;
    const zurueckEl = document.getElementById("wsZurueck");
    zurueckEl.hidden = false;
    const ausgang = window.AtRueckweg.aktuell();
    zurueckEl.href = d ? "#" : window.AtRueckweg.ziel(ausgang);
    zurueckEl.querySelector("[data-ws-ruecktext]").textContent = d ? "Alle Workshops" : ausgang.text;
    if (!d) {
      const wt = WS_EINSTIEG_TEXT[aktuelleWsSprache()];
      document.getElementById('wsTitel').textContent = wt.titel;
      document.getElementById('wsUnter').textContent = '';
      document.getElementById('wsDruckTitel').textContent='Workshop-Material';
      reiter.innerHTML = "";
      document.querySelector('.ws-bereichwahl').hidden=true;
      main.innerHTML = ansichtAuswahl();
      return;
    }
    document.querySelector('.ws-bereichwahl').hidden=false;
    document.getElementById('wsBereichWahl').innerHTML=BEREICHE.map(([b,t])=>`<option value="${b}" ${b===bereich?'selected':''}>${esc(t)}</option>`).join('');
    const titel = (BEREICHE.find((b) => b[0] === bereich) || BEREICHE[0])[1];
    document.getElementById("wsTitel").textContent = `Workshop ${d.name}`;
    document.getElementById("wsUnter").textContent = titel;
    document.title = `${titel} · Workshop ${id} · Für Kursleitungen`;
    document.getElementById('wsDruckTitel').textContent=`Workshop ${d.name} · ${titel}`;
    const bereichLink=([b,t])=>`<a href="#${id}/${b}" ${b===bereich?'aria-current="page"':''}>${bereichZeichen(b)}<span>${esc(t)}</span></a>`;
    reiter.innerHTML = BEREICHE.slice(0,3).map(bereichLink).join('')
      + `<details class="ws-weitere-bereiche" ${BEREICHE.slice(3).some(([b])=>b===bereich)?'open':''}><summary>Weitere Bereiche</summary><div>${BEREICHE.slice(3).map(bereichLink).join('')}</div></details>`;
    const ansicht = {
      ueberblick: ansichtUeberblick, durchfuehren:(id,d,wert)=>window.WorkshopDurchfuehrung.html({id,d,wert,esc,verlinkt,quelle,materialVorschau}), folien: ansichtFolien, leitfaden: ansichtLeitfaden,
      material: ansichtMaterial, quiz: ansichtQuiz, teilnehmende: ansichtTeilnehmende,
    }[bereich] || ansichtUeberblick;
    main.innerHTML = ansicht(id, d, wert);
    // Native Auswahl auf kleinen Displays: Bedeutung zusätzlich als Text,
    // das vorhandene Zeichen steht außerhalb des nativen Optionsmenüs.
    const bereichLabel=document.querySelector('label[for="wsBereichWahl"]');
    bereichLabel.innerHTML=bereichZeichen(bereich)+'<span>Workshopbereich</span>';
    ansage.textContent = bereich === "folien" ? `Folie ${wert || 1}` : titel;

    const schritt = document.getElementById('wsSchrittWahl');
    if(schritt)schritt.addEventListener('change',()=>location.hash=`${id}/durchfuehren/${schritt.value}`);
    const wahl = document.getElementById("wsFolienWahl");
    if (wahl) wahl.addEventListener("change", () => { location.hash = `${id}/folien/${wahl.value}`; });
    const voll = document.getElementById("wsVollbild");
    if (voll) {
      voll.addEventListener("click", () => {
        if (document.fullscreenElement) document.exitFullscreen().catch(()=>{});
        else if (document.documentElement.requestFullscreen) {
          document.body.classList.add('ws-praesentieren');
          document.documentElement.requestFullscreen().catch(()=>{document.body.classList.remove('ws-praesentieren');ansage.textContent='Vollbild ist hier nicht verfügbar. Nutze die Vollbildfunktion des Browsers.';});
        } else ansage.textContent='Nutze die Vollbildfunktion des Browsers.';
      });
    }
  }

  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)document.body.classList.remove('ws-praesentieren');});
  document.getElementById('wsBereichWahl').addEventListener('change',e=>{const id=location.hash.slice(1).split('/')[0];location.hash=`${id}/${e.target.value}`;});
  document.querySelector('.skip-link').addEventListener('click',e=>{e.preventDefault();main.focus();});
  document.getElementById('wsDrucken').addEventListener('click',()=>window.print());
  let printDetails=[];
  window.addEventListener('beforeprint',()=>{printDetails=[...main.querySelectorAll('details')].map(e=>[e,e.open]);printDetails.forEach(([e])=>{if(!e.matches('.ws-quiz-loesung,.ws-aufloesung'))e.open=true;});});
  window.addEventListener('afterprint',()=>{printDetails.forEach(([e,open])=>e.open=open);printDetails=[];});
  let letzterBereich = "";
  window.addEventListener("hashchange", () => {
    const bereich = location.hash.split("/")[1] || "";
    const focusKey=document.activeElement?.getAttribute('data-taste');
    const focusId=document.activeElement?.id;
    zeigen();
    if(['folien','durchfuehren'].includes(bereich) && letzterBereich===bereich){
      const target=focusId?document.getElementById(focusId):focusKey?document.querySelector(`[data-taste="${focusKey}"]`):null;
      if(target)target.focus({preventScroll:true});
    }
    // Beim Blättern in den Folien bleibt der Fokus, sonst springt er zum Inhalt
    if (!(["folien","durchfuehren"].includes(bereich) && letzterBereich === bereich)) main.focus({ preventScroll: false });
    letzterBereich = bereich;
  });

  document.addEventListener("keydown", (e) => {
    if (!/\/(folien|durchfuehren)/.test(location.hash) || e.altKey || e.ctrlKey || e.metaKey) return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName)) return;
    const ziel = document.querySelector(`[data-taste="${e.key}"]`);
    if (ziel && !ziel.hasAttribute("aria-disabled")) {
      e.preventDefault();
      location.hash = ziel.getAttribute("href").slice(1);
    }
  });

  if(new URLSearchParams(location.search).get('praesentation')==='1')document.body.classList.add('ws-nur-folie');
  letzterBereich = location.hash.split("/")[1] || "";
  zeigen();
  if (window.SoLerneIch && typeof window.SoLerneIch.onChange === "function") {
    window.SoLerneIch.onChange(() => {
      if (!Object.prototype.hasOwnProperty.call(DATEN, (location.hash.slice(1).split("/")[0] || ""))) {
        zeigen();
      }
    });
  }
})();
