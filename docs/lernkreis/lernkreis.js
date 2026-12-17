(function () {
  const DATA = window.LERNKREIS_DATEN;
  const GRAD_LABEL = {
    klar: "Eine klare Lage.",
    ueberlegen: "Eine Lage zum Überlegen.",
    knifflig: "Eine knifflige Lage."
  };
  /* Bedientexte der Lernumgebungen und des Endes (F5 §5 und §8); für die Prüfgruppe vorgemerkt (§13) */
  const LK_TEXT = {
    zeigtEsDir: (figur) => `${figur} zeigt es dir. Dann machst du es selbst.`,
    brauchtRat: (figur) => `${figur} braucht deinen Rat.`,
    allein: "Jetzt machst du es allein.",
    gleichUeben: "Jetzt probiere ich es aus",
    nochmal: "Nochmal versuchen",
    nochmalUeben: "Nochmal üben",
    aufhoeren: "Für heute aufhören"
  };
  let waAktivitaetGemeldet = false;
  const storyErlebt = new Set();
  let storyProfilToken = null;
  let state = {
    exerciseId: "ds1",
    lang: "leicht",
    mode: "allein",
    theme: "light",
    step: "decide", // story-auswahl | wa-vorbild | prediction | decide | redecide | second | result | stopped
    predictionAnswer: null,
    fb2Lage: null,
    samstagFolge: 1,
    kniffligDeclined: false,
    firstChoice: null,
    secondChoice: null,
    whatIfChoice: null,
    showVorbild: null,
    showHelp: null,
    waStep: "list", // list | chat | duration | muted
    waDuration: null,
    waWhatIf: null,
    history: []
  };

  function initialStepForExercise(id) {
    const ex = DATA.exercises[id];
    if (id === "tildas_samstag") return "story-auswahl";
    if (id === "wa_ruhe") {
      const env = getEnv(getSli());
      return env === "gefuehrt" ? "wa-vorbild" : env === "frei" ? "decide" : "prediction";
    }
    if (ex && ex.prediction && getEnv(getSli()) !== "gefuehrt") return "prediction";
    return "decide";
  }

  function getSli() {
    return window.SoLerneIch
      ? window.SoLerneIch.getState()
      : { voreinstellung: "unterstuetzt", menge: "mehr", vorbild: "wunsch", tippSichtbar: false, zweiTapWahl: null };
  }

  function getEnv(sli) {
    const v = sli && sli.voreinstellung;
    if (v === "gefuehrt" || v === "frei") return v;
    return "unterstuetzt";
  }

  function activeFb2Key(ex, env) {
    if (!ex || ex.id !== "fb2" || !ex.lagen) return null;
    if (state.fb2Lage && Object.hasOwn(ex.lagen, state.fb2Lage)) {
      return state.fb2Lage;
    }
    return env === "frei" ? "luca" : "jonas";
  }

  function resolveExercise(ex, env) {
    if (ex && ex.id === "tildas_samstag" && Array.isArray(ex.episoden)) {
      const idx = Math.max(0, Math.min(ex.episoden.length - 1, (state.samstagFolge || 1) - 1));
      const ep = ex.episoden[idx];
      return Object.assign({}, ex, ep, {
        id: ex.id,
        folge: ep.folge,
        totalFolgen: ex.episoden.length,
        wenigChoices: ep.wenig
      });
    }
    const key = activeFb2Key(ex, env);
    if (!key) return ex;
    const l = ex.lagen[key];
    return l && l.choices
      ? Object.assign({}, ex, l, { lageId: key, id: ex.id })
      : Object.assign({}, ex, { lageId: key, grad: (l && l.grad) || ex.grad });
  }

  function gradBadgeHtml(grad) {
    return grad && GRAD_LABEL[grad] ? `<span class="lk-grad-tag">${GRAD_LABEL[grad]}</span>` : "";
  }

  let isReading = false;
  let readTimer = null;
  let hoerRevision = 0;
  let letzterHoerText = "";
  let lastFocused = null;
  let profilBereit = false;
  let profilGesperrt = true;
  let profilPausiert = false;
  let kontofreiModus = false;
  let herkunftTyp = "";
  let herkunftOrt = null; /* Ausgangsbereich der Workshopseite, feste Werte aus rueckweg.js */

  function ermittleHerkunftAusReferrer() {
    try {
      if (!document.referrer) return "";
      const ref = new URL(document.referrer);
      if (ref.origin !== window.location.origin) return "";
      herkunftOrt = window.AtRueckweg?.ausAdresse(ref.href) || null;
      const kreisOrt = window.AtRueckweg?.kreisHerkunft?.() || null;
      if (kreisOrt?.von === "alltagssituationen") return "praxis";
      if (ref.pathname.endsWith("/mein-lernweg.html")) return "mein-lernweg";
      if (ref.pathname.endsWith("/workshop.html")) return "workshop";
      if (ref.pathname.endsWith("/gruppenworkshop.html")) return "gruppenworkshop";
    } catch (e) {}
    return "";
  }

  function profilErlaubt() {
    if (!profilBereit || profilPausiert || !window.PK) return false;
    return ["ok", "ohneProfil", "gast"].includes(window.PK.pruefe().status);
  }

  function ansichtErlaubt() {
    if (profilErlaubt()) return true;
    return Boolean(
      kontofreiModus &&
      profilBereit &&
      !profilPausiert &&
      window.PK &&
      window.PK.gebundeneId() === null
    );
  }

  function darfPersoenlichMerken() {
    return profilErlaubt() && !kontofreiModus && state.mode !== "gemeinsam";
  }

  function ermittleRueckweg() {
    if (herkunftTyp === "mein-lernweg" && darfPersoenlichMerken()) {
      return {
        exitHref: "../mein-lernweg.html",
        weiterHref: "../index.html#themen",
        weiterText: "Weitere Themen & Übungen",
        auswahlHref: "../index.html#lernweg"
      };
    }
    if (herkunftTyp === "workshop") {
      return {
        exitHref: "../workshop.html" + (herkunftOrt ? "?von=" + encodeURIComponent(herkunftOrt.von) : ""),
        weiterHref: herkunftOrt ? "../index.html" + herkunftOrt.hash.replace(/(situationen):.+$/, "$1") : "../index.html#gemeinsam",
        weiterText: herkunftOrt ? herkunftOrt.text : "Zurück zu Gemeinsam lernen",
        auswahlHref: "../index.html#profilwahl:gemeinsam"
      };
    }
    if (herkunftTyp === "gruppenworkshop") {
      return {
        exitHref: "../gruppenworkshop.html" + (herkunftOrt ? "?von=" + encodeURIComponent(herkunftOrt.von) : ""),
        weiterHref: herkunftOrt ? "../index.html" + herkunftOrt.hash.replace(/(situationen):.+$/, "$1") : "../index.html#gemeinsam",
        weiterText: herkunftOrt ? herkunftOrt.text : "Zurück zu Gemeinsam lernen",
        auswahlHref: "../index.html#profilwahl:gemeinsam"
      };
    }
    /* Die Lernform „Gemeinsam“ gehört immer zu Gemeinsam lernen, auch bei „Begleiten üben“. */
    if (state.mode === "gemeinsam") {
      return {
        exitHref: "../index.html#gemeinsam",
        weiterHref: "../index.html#gemeinsam",
        weiterText: "Zurück zu Gemeinsam lernen",
        auswahlHref: "../index.html#profilwahl:gemeinsam"
      };
    }
    if (state.exerciseId === "begleiten_ueben") {
      return {
        exitHref: "../index.html#anderen-helfen",
        weiterHref: "../index.html#anderen-helfen",
        weiterText: "Zurück zu Ich möchte anderen am Handy helfen",
        auswahlHref: "../index.html#profilwahl:anderen-helfen"
      };
    }
    /* „Schon passiert“ ist ein Angebot der Hilfe am Handy. */
    if (state.exerciseId === "be_sp1" || (state.exerciseId === "es_handy" && state.mode === "unterstuetzung")) {
      return {
        exitHref: "../index.html#hilfe-bekommen",
        weiterHref: "../index.html#hilfe-bekommen",
        weiterText: "Zurück zu Ich brauche Hilfe am Handy",
        auswahlHref: "../index.html#profilwahl:hilfe-bekommen"
      };
    }
    if (herkunftTyp === "praxis" && ["es_handy", "tildas_samstag"].includes(state.exerciseId)) {
      return {
        exitHref: "../index.html#alltagssituationen",
        weiterHref: "../index.html#alltagssituationen",
        weiterText: "Zurück zu Praktisch üben",
        auswahlHref: "../index.html#lernweg"
      };
    }
    return {
      exitHref: "../index.html#themen",
      weiterHref: "../index.html#themen",
      weiterText: "Weitere Themen & Übungen",
      auswahlHref: "../index.html#lernweg"
    };
  }

  function aktualisiereRueckwegLinks() {
    const r = ermittleRueckweg();
    const exitEl = document.getElementById("lk-exit-link") || document.querySelector(".lab-exit-btn");
    if (exitEl) exitEl.setAttribute("href", r.exitHref);
    const weiterEl = document.getElementById("bridge-weiter-link");
    if (weiterEl) {
      weiterEl.setAttribute("href", r.weiterHref);
      weiterEl.querySelector(".auswahlzeile-titel").textContent = r.weiterText;
    }
    const lernwegEl = document.getElementById("bridge-lernweg-link");
    if (lernwegEl) {
      lernwegEl.hidden = !darfPersoenlichMerken();
    }
    const auswahlEl = document.getElementById("lk-sperre-auswahl");
    if (auswahlEl) auswahlEl.setAttribute("href", r.auswahlHref);
  }

  function bereinigeTabLernwegReste(komplettLeeren) {
    try {
      if (state.mode !== "gemeinsam" && !kontofreiModus && window.SoLerneIch && typeof window.SoLerneIch.getMeinLernweg === "function") {
        window.SoLerneIch.getMeinLernweg();
      }
      if (komplettLeeren) {
        window.SoLerneIch?.leereMeinLernweg?.();
        window.PK?.tabSchreiben?.({ startFokus: undefined });
      }
    } catch (e) {}
  }

  function zuruecksetzenUebungsZustand() {
    state.step = initialStepForExercise(state.exerciseId);
    state.predictionAnswer = null;
    state.fb2Lage = null;
    state.kniffligDeclined = false;
    state.firstChoice = null;
    state.secondChoice = null;
    state.whatIfChoice = null;
    state.showVorbild = null;
    state.showHelp = null;
    state.waStep = "list";
    state.waDuration = null;
    state.waWhatIf = null;
    state.history = [];
    waAktivitaetGemeldet = false;
  }

  function schutzAnsicht(gesperrt, fokus) {
    const main = document.getElementById("main-content");
    const subbar = document.querySelector(".lab-subbar");
    const nav = document.getElementById("at-plattform-nav");
    const lock = document.getElementById("lk-profil-sperre");
    if (!main || !lock) return;
    aktualisiereRueckwegLinks();
    main.hidden = gesperrt;
    main.inert = gesperrt;
    if (subbar) subbar.hidden = gesperrt;
    if (nav) nav.hidden = gesperrt;
    lock.hidden = !gesperrt || profilPausiert || !profilBereit;
    if (gesperrt) {
      stopReading();
      if (window.SoLerneIch && typeof window.SoLerneIch.stoppVorlesen === "function") {
        window.SoLerneIch.stoppVorlesen();
      }
      storyErlebt.clear();
      storyProfilToken = null;
      waAktivitaetGemeldet = false;
      zuruecksetzenUebungsZustand();
      const grund = window.PK ? window.PK.zustand().grund : "";
      bereinigeTabLernwegReste(grund === "geloescht" || grund === "wechsel" || grund === "unklarerStart");
      ["stage-left", "phone-body", "startfrage-slot", "lab-step-title", "phone-title", "lab-modal-text", "lab-modal-title"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.textContent = "";
      });
      const bridgeEl = document.getElementById("bridge-section");
      if (bridgeEl) bridgeEl.hidden = true;
      const modalEl = document.getElementById("lab-modal");
      if (modalEl) modalEl.hidden = true;
      document.querySelectorAll("dialog[open]").forEach((d) => d.close());
      if (fokus && !lock.hidden) {
        const h1 = document.getElementById("lk-sperre-titel");
        if (h1) h1.focus();
      }
    }
  }

  function profilAbgleichen(info) {
    const ereignis = info || {};
    if (!ansichtErlaubt()) {
      const warFrei = !profilGesperrt;
      profilGesperrt = true;
      kontofreiModus = false;
      schutzAnsicht(true, warFrei);
      return false;
    }
    if (
      profilGesperrt ||
      ereignis.widerruf ||
      ereignis.neubeginn ||
      ereignis.stempelWechsel ||
      ereignis.generationGewechselt ||
      ereignis.speicherFehler
    ) {
      profilGesperrt = false;
      closeModal();
      ["lab-modal-title", "lab-modal-text"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = "";
      });
      storyErlebt.clear();
      storyProfilToken = null;
      waAktivitaetGemeldet = false;
      bereinigeTabLernwegReste(Boolean(ereignis.widerruf || ereignis.neubeginn || ereignis.stempelWechsel || ereignis.speicherFehler));
      selectExercise(state.exerciseId);
      return false;
    }
    return true;
  }

  function announce(msg) {
    const live = document.getElementById("a11y-live");
    if (live) {
      live.textContent = "";
      requestAnimationFrame(() => { live.textContent = msg; });
    }
  }

  function pushStep(nextStep) {
    state.history.push({
      step: state.step,
      firstChoice: state.firstChoice,
      secondChoice: state.secondChoice,
      waStep: state.waStep,
      waDuration: state.waDuration
    });
    state.step = nextStep;
  }

  function goBack() {
    if (!state.history.length) return;
    const prev = state.history.pop();
    state.step = prev.step;
    state.firstChoice = prev.firstChoice;
    state.secondChoice = prev.secondChoice;
    state.waStep = prev.waStep;
    state.waDuration = prev.waDuration;
    state.whatIfChoice = null;
    state.waWhatIf = null;
    render();
  }

  function selectExercise(id) {
    stopReading();
    state.exerciseId = id;
    state.step = initialStepForExercise(id);
    state.predictionAnswer = null;
    state.fb2Lage = null;
    state.samstagFolge = 1;
    state.firstChoice = null;
    state.secondChoice = null;
    state.whatIfChoice = null;
    state.showVorbild = null;
    state.showHelp = null;
    state.waStep = "list";
    state.waDuration = null;
    state.waWhatIf = null;
    state.history = [];
    waAktivitaetGemeldet = false;
    render();
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.querySelector("[data-action='toggle-theme']");
    if (btn) {
      btn.setAttribute("aria-pressed", String(theme === "dark"));
      btn.querySelector("[data-theme-label]").textContent = theme === "dark" ? "Hell" : "Dunkel";
    }
  }

  function stopReading() {
    isReading = false;
    clearTimeout(readTimer);
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    document.querySelectorAll(".is-reading").forEach((el) => el.classList.remove("is-reading"));
    const btn = document.querySelector("[data-action='toggle-read']");
    if (btn) {
      btn.setAttribute("aria-pressed", "false");
      btn.querySelector("[data-read-label]").textContent = "Vorlesen";
    }
  }

  function findeLokaleDeutscheStimme() {
    if (!window.speechSynthesis || typeof window.speechSynthesis.getVoices !== "function") return null;
    const stimmen = window.speechSynthesis.getVoices() || [];
    const lokal = stimmen.filter((v) => v && v.localService === true && /^de([-_]|$)/i.test(v.lang || ""));
    if (!lokal.length) return null;
    return lokal.find((v) => v.default) || lokal.find((v) => /^de[-_]DE$/i.test(v.lang || "")) || lokal[0];
  }

  function startReading() {
    if (!ansichtErlaubt()) return;
    stopReading();
    const sli = getSli();
    if (sli && sli.screenreader) {
      announce("Dein Vorlese-Programm übernimmt das Vorlesen.");
      return;
    }
    const lokaleStimme = findeLokaleDeutscheStimme();
    if (!lokaleStimme || typeof SpeechSynthesisUtterance === "undefined") {
      const msg = "Vorlesen braucht eine deutsche Stimme auf diesem Gerät.";
      announce(msg);
      const b = document.querySelector("[data-action='toggle-read']");
      let status = document.getElementById("v7-voice-status");
      if (!status && b) {
        status = document.createElement("p");
        status.id = "v7-voice-status";
        status.setAttribute("role", "status");
        b.after(status);
      }
      if (status) status.textContent = msg;
      return;
    }
    const oldStatus = document.getElementById("v7-voice-status");
    if (oldStatus) oldStatus.remove();
    const sicht = (el) => el.getClientRects().length > 0 && !el.closest("[hidden]") &&
      (!el.closest("details:not([open])") || el.matches("details:not([open]) > summary"));
    const roots = ["#stage-left", "#phone-title", "#phone-body"].map((sel) => document.querySelector(sel)).filter(Boolean);
    const selector = "h1,h2,h3,p,li,summary,button,a,[data-read-step],.phone-msg-bubble,.phone-card";
    const steps = roots.flatMap((root) => root.id === "phone-title"
      ? [root]
      : Array.from(root.querySelectorAll(selector)).filter((el) => sicht(el) && !el.matches(":disabled,[aria-disabled='true']") && !Array.from(el.querySelectorAll(selector)).some(sicht)));
    if (!steps.length) return;
    isReading = true;
    const btn = document.querySelector("[data-action='toggle-read']");
    if (btn) {
      btn.setAttribute("aria-pressed", "true");
      btn.querySelector("[data-read-label]").textContent = "Vorlesen stoppen";
    }
    let idx = 0;
    function next() {
      if (!isReading || !ansichtErlaubt() || idx >= steps.length) { stopReading(); return; }
      document.querySelectorAll(".is-reading").forEach((el) => el.classList.remove("is-reading"));
      const el = steps[idx++];
      if (!el || !el.isConnected) { stopReading(); return; }
      const text = (el.getAttribute("aria-label") || el.innerText || el.textContent || "").replace(/\s+/g, " ").trim();
      if (!text) { next(); return; }
      el.classList.add("is-reading");
      const stimmeJetzt = findeLokaleDeutscheStimme() || lokaleStimme;
      const utt = new SpeechSynthesisUtterance(text);
      utt.voice = stimmeJetzt;
      utt.lang = stimmeJetzt.lang || "de-DE";
      utt.rate = 0.85;
      utt.onend = () => { if (isReading) next(); };
      utt.onerror = () => { stopReading(); announce("Vorlesen ist gerade nicht verfügbar."); };
      window.speechSynthesis.speak(utt);
    }
    next();
  }

  function openModal(title, text) {
    if (!ansichtErlaubt()) return;
    const backdrop = document.getElementById("lab-modal");
    if (!backdrop) return;
    lastFocused = document.activeElement;
    document.getElementById("lab-modal-title").textContent = title;
    document.getElementById("lab-modal-text").textContent = text;
    backdrop.hidden = false;
    backdrop.querySelector(".modal-close").focus();
  }

  function closeModal() {
    const backdrop = document.getElementById("lab-modal");
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  const COMPANION_KEY_MAP = {
    ds1: "datenschutz",
    fb2: "facebook",
    wa_ruhe: "whatsapp",
    es_handy: "hilfe",
    be_sp1: "betrug",
    tildas_samstag: "einkaufen"
  };

  function renderCompanionHint() {
    const compMap = typeof COMPANION !== "undefined" ? COMPANION : window.COMPANION;
    const compHilfe = typeof COMPANION_HILFE !== "undefined" ? COMPANION_HILFE : window.COMPANION_HILFE;
    if (state.mode !== "unterstuetzung" || !compMap) return "";
    const topicKey = COMPANION_KEY_MAP[state.exerciseId] || "hilfe";
    const entry = compMap[topicKey] || compMap.hilfe;
    const tipp = Array.isArray(compHilfe) ? compHilfe[0] : "";
    const frage = entry && entry.praxis && Array.isArray(entry.praxis.fragen) ? entry.praxis.fragen[0] : "";
    const hilfe = entry && entry.praxis && Array.isArray(entry.praxis.helfen) ? entry.praxis.helfen[0] : "";
    if (!frage && !hilfe && !tipp) return "";
    const situLink = state.exerciseId === "begleiten_ueben"
      ? "../index.html#anderen-helfen:situationen"
      : "../index.html#situationen";
    return `
      <details class="support-companion-card">
        <summary>Für die Begleitung</summary>
        <div class="support-companion-body">
          ${frage ? `<p><strong>Mögliche Frage:</strong> ${frage}</p>` : ""}
          ${hilfe ? `<p><strong>So begleiten:</strong> ${hilfe}</p>` : ""}
          ${tipp ? `<p>${tipp}</p>` : ""}
          <p>Fragen statt vorsagen. Die Entscheidung und das Handy bleiben bei der lernenden Person. Genutzte Hilfe ist kein Fehler.</p>
          <a class="support-companion-link" href="${situLink}">Alle Begleitkarten ansehen</a>
        </div>
      </details>`;
  }

  function renderModeHint() {
    const modeInfo = DATA.modes[state.mode];
    const modeLabel = state.mode === "gemeinsam"
      ? "Gemeinsam lernen"
      : state.mode === "unterstuetzung"
        ? "Mit Unterstützung"
        : "Hinweis zur Lernform";
    const modeBox = (modeInfo && modeInfo.hint)
      ? `<details class="support-companion-card lk-mode-details"><summary>${modeLabel}</summary><div class="${state.mode === "gemeinsam" ? "group-box" : "support-box"}" data-read-step>${modeInfo.hint[state.lang]}</div></details>`
      : "";
    return modeBox + renderCompanionHint();
  }

  function feedbackKopf(outcome, isWhatIf) {
    if (isWhatIf) return "Den anderen Weg ansehen";
    if (!outcome || outcome.wert === "eigene" || outcome.erfolg?.feedbackAlsTun) return "";
    if (outcome.kopf) return outcome.kopf;
    const map = {
      guterWeg: "Das ist ein guter Weg.",
      gut: "Das ist ein guter Weg.",
      hilftNochNicht: "Das hilft hier noch nicht.",
      fehltEtwas: "Hier fehlt noch etwas.",
      zuViel: "Das ist mehr als nötig."
    };
    return map[outcome.wert] || "";
  }

  function renderErfolgBlock(outcome, lang, env) {
    if (!outcome) return "";
    if (outcome.erfolg) {
      const tun = outcome.erfolg.feedbackAlsTun ? outcome.feedback : outcome.erfolg.tun;
      const tunText = tun && (tun[lang] || tun.einfach || tun.leicht);
      const zeigtReaktion = env !== "frei" && outcome.wert !== "eigene";
      /* F5 §1.1: Geschichte = Dank für den Rat; nach dem Zusehen = eigener Satz der Figur, die es vorgemacht hat */
      const rohReaktion = (env === "gefuehrt"
        ? outcome.erfolg.reaktionSonst || outcome.erfolg.reaktionGeschichte
        : outcome.erfolg.reaktionGeschichte || outcome.erfolg.reaktionSonst) || "";
      const reaktionText = typeof rohReaktion === "object"
        ? (rohReaktion[lang] || rohReaktion.einfach || rohReaktion.leicht || "")
        : rohReaktion;
      return `<div class="lk-erfolg-block" aria-live="polite">${tunText ? `<p class="panel-text" data-read-step>${tunText}</p>` : ""}${zeigtReaktion && reaktionText ? `<p class="panel-text lk-erfolg-reaktion" data-read-step>${reaktionText}</p>` : ""}</div>`;
    }
    const text = outcome.feedback && (outcome.feedback[lang] || outcome.feedback.einfach || outcome.feedback.leicht);
    return text ? `<div class="lk-erfolg-block" aria-live="polite"><p class="panel-text" data-read-step>${text}</p></div>` : "";
  }

  function renderStopped() {
    const r = ermittleRueckweg();
    return {
      left: `
        <h1 data-read-step>Du hast aufgehört. Alles ist in Ordnung.</h1>
        <p class="panel-text" data-read-step>Es wird nichts gespeichert und nichts abgezogen. Du kannst jederzeit neu starten oder eine andere Übung ansehen.</p>
        <div class="action-row">
          <button type="button" class="primary-btn" data-action="restart">Nochmal üben</button>
          <a class="secondary-btn" style="text-decoration:none;display:inline-flex;align-items:center;" href="${r.weiterHref}">${r.weiterText}</a>
        </div>
      `,
      phoneTitle: "Übungs-Handy",
      phoneBody: `<div class="phone-card"><h3>Bereit</h3><p>Du kannst jederzeit wieder einsteigen.</p></div>`
    };
  }

  function renderLageBar(exRaw, activeKey) {
    if (!exRaw || exRaw.id !== "fb2" || !exRaw.lagen) return "";
    return `<details class="lk-ondemand"><summary>Weitere Lagen ansehen</summary>
      <div class="lk-lage-bar" role="group" aria-label="Lage wählen">
      ${Object.entries(exRaw.lagen).map(([k, info]) => {
        const gLabel = (info.grad && GRAD_LABEL[info.grad]) || "";
        return `<button type="button" class="lk-lage-btn" data-fb2-lage="${k}" aria-pressed="${String(activeKey === k)}">${info.name}${gLabel ? `<span>${gLabel}</span>` : ""}</button>`;
      }).join("")}
      </div></details>`;
  }

  function renderKniffligEinladung(exRaw, ex, env) {
    if (!exRaw || exRaw.id !== "fb2" || env === "frei" || ex.lageId === "petra" || state.kniffligDeclined || state.whatIfChoice) {
      return "";
    }
    return `
      <div class="lk-knifflig-einladung" data-fable-slot="F4-knifflige-lage">
        <p class="panel-text"><strong>Willst du eine knifflige Lage probieren?</strong></p>
        <div class="action-row">
          <button type="button" class="secondary-btn" data-knifflig-reply="ja">Ja, zeig sie mir.</button>
          <button type="button" class="secondary-btn" data-knifflig-reply="nein">Nein, für heute reicht es.</button>
        </div>
      </div>`;
  }

  function renderInteractivePhoneUi(ex, isRedecide, outcome, choicesToShow, sli) {
    const mkBtn = (c, extraClass, customHtml) => {
      const key = "first:" + c.id;
      const pending = sli && sli.zweiTapWahl === key;
      const hint = pending ? '<span class="sli-two-tap-hint">Tippe noch einmal. Dann nimmst du die Antwort.</span>' : "";
      return `<button type="button" class="${extraClass}${pending ? " sli-two-tap-pending" : ""}" data-first-choice="${c.id}" data-choice-label="${c.label}">${customHtml || `<span>${c.label}${hint}</span>`}</button>`;
    };
    const choiceBtns = (choicesToShow || []).map((c) => mkBtn(c, "phone-action phone-sim-btn")).join("");

    if (isRedecide && outcome) {
      return `
        <div class="phone-card phone-sim-alert">
          <span class="phone-app-chip">${ex.phonePromptTitle}</span>
          <h3>${outcome.phoneTitle}</h3>
          <p>${outcome.phoneText}</p>
        </div>
        <div class="phone-btn-row">${choiceBtns}</div>
      `;
    }

    if (ex.id === "ds1") {
      return `
        <div class="phone-card phone-sim-dialog">
          <span class="phone-app-chip">App-Anfrage</span>
          <h3>${ex.phonePromptTitle}</h3>
          <p>${ex.phonePromptText}</p>
        </div>
        <div class="phone-btn-row">${choiceBtns}</div>
      `;
    }

    if (ex.id === "fb2") {
      return `
        <div class="phone-card phone-sim-social">
          <span class="phone-app-chip">${ex.phonePromptTitle}</span>
          <div class="phone-profile-row">
            <span class="phone-avatar-dot" aria-hidden="true">?</span>
            <div>
              <p>${ex.phonePromptText}</p>
            </div>
          </div>
        </div>
        <div class="phone-btn-row">${choiceBtns}</div>
      `;
    }

    if (ex.id === "be_sp1") {
      return `
        <div class="phone-card phone-sim-sms">
          <span class="phone-app-chip">${ex.phonePromptTitle}</span>
          <div class="phone-msg-bubble">
            <p>${ex.phonePromptText}</p>
          </div>
        </div>
        <div class="phone-btn-row">${choiceBtns}</div>
      `;
    }

    if (ex.id === "tildas_samstag") {
      const appTitel = state.mode === "gemeinsam" ? `<span class="phone-app-chip">${ex.phonePromptTitle}</span>` : "";
      if (ex.folge === 1) {
        const billig = (choicesToShow || []).find((c) => c.id === "billigShop");
        const kultur = (choicesToShow || []).find((c) => c.id === "kulturHaus");
        const rest = (choicesToShow || []).filter((c) => c.id !== "billigShop" && c.id !== "kulturHaus");
        return `
          <div class="phone-card phone-sim-browser">
            ${appTitel}
            <div class="phone-shop-list">
              ${kultur ? mkBtn(kultur, "phone-shop-item phone-shop-btn", `<strong>Kultur-Haus Stadtmitte</strong><span>28 € · mit Adresse</span>`) : ""}
              ${billig ? mkBtn(billig, "phone-shop-item phone-shop-btn", `<strong>Schnäppchen-Ticket</strong><span>9 € · „Nur noch 1 Minute!“</span>`) : ""}
            </div>
          </div>
          ${rest.length ? `<div class="phone-btn-row">${rest.map((c) => mkBtn(c, "phone-action phone-sim-btn")).join("")}</div>` : ""}
        `;
      }
      if (ex.folge === 2) {
        return `
          <div class="phone-card phone-sim-chat">
            ${appTitel}
            <div class="phone-msg-bubble">
              <p>${ex.phonePromptText}</p>
            </div>
          </div>
          <div class="phone-btn-row">${choiceBtns}</div>
        `;
      }
      return `
        <div class="phone-card phone-sim-camera">
          ${appTitel}
          <p>${ex.phonePromptText}</p>
        </div>
        <div class="phone-btn-row">${choiceBtns}</div>
      `;
    }

    return `
      <div class="phone-card">
        <span class="phone-app-chip">${ex.phonePromptTitle}</span>
        <p>${ex.phonePromptText}</p>
      </div>
      <div class="phone-btn-row">${choiceBtns}</div>
    `;
  }

  function storyProfilAbgleichen() {
    storyErlebt.clear();
    storyProfilToken = null;
    if (!darfPersoenlichMerken() || !window.SoLerneIch || typeof window.SoLerneIch.getMeinLernweg !== "function") return;
    const ml = window.SoLerneIch.getMeinLernweg();
    storyProfilToken = (ml && ml.profilToken) || null;
    if (storyProfilToken && Array.isArray(ml.ausprobiert)) {
      for (const entry of ml.ausprobiert) {
        const m = /^tildas_samstag-([1-4])$/.exec(entry && entry.id);
        if (m) storyErlebt.add(Number(m[1]));
      }
    }
  }

  function storyAktionMelden(ex) {
    if (!darfPersoenlichMerken() || !ex || !ex.folge) return;
    storyProfilAbgleichen();
    if (storyErlebt.has(ex.folge)) return;
    if (window.SoLerneIch && typeof window.SoLerneIch.markAusprobiert === "function") {
      window.SoLerneIch.markAusprobiert(
        ex.id + "-" + ex.folge,
        ex.title,
        "lernkreis/index.html?ex=tildas_samstag&folge=" + ex.folge
      );
    }
    storyProfilAbgleichen();
  }

  const SAMSTAG_SYMBOLE = { 1: "einkaufen", 2: "anruf", 3: "photo", 4: "pause" };
  function storyAuswahl(ex) {
    storyProfilAbgleichen();
    const r = ermittleRueckweg();
    const persoenlich = darfPersoenlichMerken() && herkunftTyp !== "praxis";
    const rueckHref = persoenlich ? "../index.html#lernweg" : r.weiterHref;
    const rueckLabel = persoenlich ? "Mein Lernweg" : r.weiterText;
    const label = state.lang === "einfach"
      ? "Welche Folge möchtest du ausprobieren?"
      : "Welche Folge möchtest du erleben?";
    return {
      left: `
        <h1 data-read-step>Tildas Samstag</h1>
        ${renderModeHint()}
        <p class="panel-text" data-read-step>${label}</p>
        <div class="story-episodes">
          ${ex.episoden.map((e) => `<button type="button" class="angebotskachel" data-story-folge="${e.folge}"><span class="angebotskachel-symbol" aria-hidden="true"><img src="../assets/pictograms/${SAMSTAG_SYMBOLE[e.folge] || "lesen"}.svg" alt=""></span><span class="angebotskachel-text-block"><strong class="angebotskachel-titel">${e.title.split(": ").pop()}</strong>${storyErlebt.has(e.folge) ? `<span class="angebotskachel-text">Ausprobiert</span>` : ""}</span></button>`).join("")}
        </div>
        <p class="panel-text" data-read-step>Du kannst jede Folge wählen. Du musst nicht alle Folgen ausprobieren.</p>
        <div class="bridge-links">
          <a class="auswahlzeile auswahlzeile--ohne-symbol" href="${rueckHref}"><span class="auswahlzeile-titel">${rueckLabel}</span><span class="auswahlzeile-pfeil" aria-hidden="true">›</span></a>
        </div>
      `,
      phoneTitle: "Tildas Samstag",
      phoneBody: `<div class="phone-card"><h3>Ein Samstag mit Tilda</h3><p>Wähle eine Situation.</p></div>`
    };
  }

  function storyBegin(n) {
    state.samstagFolge = n;
    state.step = "decide";
    state.firstChoice = null;
    state.secondChoice = null;
    state.whatIfChoice = null;
    state.history = [];
    state.showVorbild = null;
    state.showHelp = null;
    render();
  }

  function storyPraxisLink(ex) {
    if (ex.id !== "tildas_samstag" || !darfPersoenlichMerken() || state.whatIfChoice) return "";
    const praxis = window.AtRueckweg?.samstagPraxis(ex.folge);
    if (!praxis) return "";
    const bezeichnung = {
      1: "Einen Anbieter im Übungs-Handy prüfen",
      2: "Eine fremde Nummer im Übungs-Handy prüfen",
      3: "Teilen eines Gruppenfotos im Übungs-Handy üben",
      4: "Eine Pause im Übungs-Handy einstellen"
    };
    return `<p><a class="secondary-btn lk-link-knopf" href="../index.html${praxis.uebungsHash}">${bezeichnung[ex.folge]}</a></p>`;
  }

  function fokusAufUeberschrift() {
    const h1 = document.querySelector("#stage-left h1");
    if (!h1) return;
    h1.tabIndex = -1;
    h1.focus();
  }

  function renderDS1orFB2(exRaw) {
    if (exRaw.id === "tildas_samstag" && state.step === "story-auswahl") return storyAuswahl(exRaw);
    const isDS1 = exRaw.id === "ds1";
    const lang = state.lang;
    const sli = getSli();
    const env = getEnv(sli);
    const ex = resolveExercise(exRaw, env);
    const gradBadge = gradBadgeHtml(ex.grad);
    const lageBar = renderLageBar(exRaw, ex.lageId);
    const selbstlernGeschichte = ex.id === "tildas_samstag" && state.mode !== "gemeinsam";
    const episodeBar = (ex.id === "tildas_samstag" && ex.folge && ex.totalFolgen)
      ? `<div ${selbstlernGeschichte ? 'class="action-row"' : `class="lk-episode-bar" aria-label="Folge ${ex.folge} von ${ex.totalFolgen}"`}>
           ${selbstlernGeschichte ? "" : `<span class="lk-episode-text">Tildas Samstag · Folge ${ex.folge} von ${ex.totalFolgen}</span>`}
           <button type="button" class="secondary-btn" data-action="story-auswahl">Folgen ansehen</button>
         </div>`
      : "";

    const fragtFigur = ex.fragt || (isDS1 ? "Alex" : "Tilda");
    const fragendeFigur = window.AlexTildaBildSlots.hole(
      fragtFigur === "Alex" ? "alex_schaut_auf_handy" : "tilda_fragend", "../assets/"
    );
    let motiv;
    if (ex.id === "be_sp1") motiv = ["betrug-danach-ruhig-entwurf-v1", "Alex hält eine Bankkarte und überlegt. Sein Handy liegt umgedreht auf dem Tisch."];
    if (ex.id === "tildas_samstag" && Number(ex.folge) === 1) motiv = ["ba-36-v216", "Tilda schaut auf ihr Handy. Alex schaut mit. Groß daneben: ein Such-Feld und zwei Konzerte mit Preis-Schild."];
    if (ex.id === "tildas_samstag" && Number(ex.folge) === 3) motiv = ["ba-38-v216", "Tilda, Alex und eine Frau sitzen am Tisch. Tilda hält ihr Handy und fragt. Groß daneben: ein Foto von allen drei Personen."];
    if (ex.id === "tildas_samstag" && Number(ex.folge) === 2) motiv = ["alex-tilda-unbekannt-innehalten-entwurf-v2", "Tilda sieht eine Nachricht von einer unbekannten Person und überlegt. Alex schaut mit."];
    if (ex.id === "tildas_samstag" && Number(ex.folge) === 4) motiv = ["lernhandy-tt3-pause-v2", "Alex und Tilda machen eine Pause. Auf dem Tisch liegt ein Handy. Daneben steht ein Pause-Zeichen."];
    const szenenbild = motiv && window.BildMedien
      ? window.BildMedien.bild({ src: `../assets/scenes/${motiv[0]}.webp`, alt: motiv[1] })
      : "";

    if (state.step === "prediction") {
      const pred = ex.prediction[lang];
      const situationText = (isDS1 || ex.id === "be_sp1" || ex.id === "tildas_samstag")
        ? ex.situation[lang] : `<strong>${fragtFigur} fragt:</strong> ${ex.tildaSpeech}`;
      const speechHtml = `<div class="speech-row" data-read-step>${szenenbild ? "" : `<img class="speech-avatar" src="${fragendeFigur.src}" alt="${fragendeFigur.alt}">`}<p class="speech-bubble">${situationText}</p></div>`;

      return {
        left: `
          ${gradBadge}
          <h1 data-read-step>${ex.title}</h1>
          ${renderModeHint()}
          ${szenenbild}
          ${speechHtml}
          <p class="panel-text" data-read-step><strong>${pred.question}</strong></p>
          <div class="choice-list">
            ${pred.options.map((opt) => `<button type="button" class="choice-btn" data-pred-opt="${opt}">${opt}</button>`).join("")}
          </div>
        `,
        phoneTitle: ex.phonePromptTitle,
        phoneBody: `<div class="phone-card"><h3>${ex.phonePromptTitle}</h3><p>${ex.phonePromptText}</p></div>`
      };
    }

    if (state.step === "decide" || state.step === "redecide") {
      const isGefuehrt = env === "gefuehrt";
      const isFrei = env === "frei";
      const isRedecide = state.step === "redecide";
      const outcome = isRedecide ? ex.outcomes[state.firstChoice] : null;
      let choicesToShow = isRedecide
        ? ex.choices.filter((c) => c.id !== "wofuer")
        : ex.choices;
      if (!isRedecide && sli.menge === "wenig" && Array.isArray(ex.wenigChoices)) {
        choicesToShow = choicesToShow.filter((c) => ex.wenigChoices.includes(c.id));
      }

      const vorbildFigur = ex.machtVor || (isDS1 ? "Tilda" : "Alex");
      const hatVorbild = Boolean(ex.vorbild && ex.vorbild[lang]);
      const vorbildBild = vorbildFigur === "Alex"
        ? "../assets/figures/vormachen-alex.webp"
        : "../assets/figures/vormachen-tilda.webp";
      const vorbildInner = hatVorbild
        ? `<div class="support-box vorbild-box" data-read-step>
             <div class="vorbild-row">
               <img class="vorbild-img" src="${vorbildBild}" alt="${vorbildFigur} zeigt den Schritt">
               <div><strong>So macht es ${vorbildFigur}:</strong> ${ex.vorbild[lang]}</div>
             </div>
           </div>`
        : "";
      const tippInner = ex.helpText
        ? `<div class="support-box" data-read-step><strong>Tipp:</strong> ${ex.helpText[lang]}</div>`
        : "";
      const helpOpen = isGefuehrt || Boolean(sli.tippSichtbar) || sli.vorbild === "immer";
      const onDemandHtml = (vorbildInner || tippInner)
        ? `<details class="lk-ondemand"${helpOpen ? " open" : ""}>
             <summary>Hilfe zur Aufgabe</summary>
             <div class="lk-ondemand-body">${vorbildInner}${tippInner}</div>
           </details>`
        : "";

      const uebergangBox = (ex.uebergang && ex.uebergang[lang])
        ? `<p class="panel-text" data-read-step>${selbstlernGeschichte ? "" : `<strong>${ex.title}:</strong> `}${ex.uebergang[lang]}</p>`
        : "";
      const einstiegText = (ex.einstiegNachLernumgebung && ex.einstiegNachLernumgebung[env] && ex.einstiegNachLernumgebung[env][lang]) || "";
      const speechText = (isDS1 || ex.id === "be_sp1" || ex.id === "tildas_samstag" || !ex.tildaSpeech)
        ? (einstiegText || (ex.situation && ex.situation[lang]) || "")
        : `<strong>${fragtFigur}:</strong> ${ex.tildaSpeech}`;
      const speechBlock = isFrei
        ? `<p class="panel-text lk-frei-lead" data-read-step>${speechText}</p>`
        : `<div class="speech-row" data-read-step>${szenenbild ? "" : `<img class="speech-avatar" src="${fragendeFigur.src}" alt="${fragendeFigur.alt}">`}<p class="speech-bubble">${speechText}</p></div>`;
      const extraSitBlock = (!isDS1 && ex.id !== "tildas_samstag" && ((ex.lageId && ex.lageId !== "jonas") || einstiegText) && ex.situation && ex.situation[lang])
        ? `<p class="panel-text" data-read-step>${ex.situation[lang]}</p>`
        : "";

      const umgebungsSatz = isRedecide || !["ds1", "fb2", "be_sp1"].includes(ex.id) ? ""
        : isGefuehrt ? (ex.vorbild ? LK_TEXT.zeigtEsDir(ex.machtVor || "Alex") : "")
        : isFrei ? "" : LK_TEXT.brauchtRat(ex.fragt || "Tilda");
      const umgebungsHtml = umgebungsSatz ? `<p class="lk-env-cue" data-read-step>${umgebungsSatz}</p>` : "";

      const phoneCue = isGefuehrt ? `<p class="lk-env-cue" data-read-step>Tippe auf deinen Weg im Übungs-Handy.</p>` : "";
      const phoneHtml = phoneCue + renderInteractivePhoneUi(ex, isRedecide, outcome, choicesToShow, sli);

      const backBtn = state.history.length
        ? `<div class="action-row"><button type="button" class="secondary-btn" data-action="back">Zurück</button></div>`
        : "";

      return {
        left: `
          ${selbstlernGeschichte ? "" : episodeBar}
          ${gradBadge}
          <h1 data-read-step>${selbstlernGeschichte ? ex.title.split(": ").pop() : ex.id === "tildas_samstag" && isFrei ? ex.title : ex.task[lang]}</h1>
          ${renderModeHint()}
          ${umgebungsHtml}
          ${isRedecide ? `<div class="support-box" data-read-step>${outcome.feedback[lang]}</div>` : ""}
          ${uebergangBox}
          ${!isRedecide ? szenenbild : ""}
          ${speechBlock}
          ${extraSitBlock}
          ${selbstlernGeschichte ? `<p class="panel-text" data-read-step><strong>${ex.task[lang]}</strong></p>` : ""}
          ${onDemandHtml}
          ${storyPraxisLink(ex)}
          <p class="panel-text lk-phone-cue" data-read-step>${ex.id === "tildas_samstag"
            ? "Du kannst auch hier in der Geschichte antworten."
            : "<strong>Wähle direkt im Übungs-Handy:</strong> Tippe dort auf deine Antwort."}</p>
          ${isRedecide ? "" : lageBar}
          ${selbstlernGeschichte ? episodeBar : ""}
          ${backBtn}
        `,
        phoneTitle: isRedecide ? outcome.phoneTitle : ex.phonePromptTitle,
        phoneBody: phoneHtml
      };
    }

    if (state.step === "second") {
      const firstOut = ex.outcomes[state.firstChoice];
      const sec = ex.secondDecision;
      return {
        left: `
          ${gradBadge}
          <h1 data-read-step>${sec.task[lang]}</h1>
          ${renderModeHint()}
          <div class="support-box" data-read-step>${firstOut.feedback[lang]}</div>
          <div class="choice-list">
            ${sec.choices.map((c) => `<button type="button" class="choice-btn" data-second-choice="${c.id}">${c.label}</button>`).join("")}
          </div>
          <div class="action-row">
            <button type="button" class="secondary-btn" data-action="back">Zurück</button>
          </div>
        `,
        phoneTitle: sec.phoneTitle,
        phoneBody: `
          <div class="phone-card"><h3>${firstOut.phoneTitle}</h3><p>${firstOut.phoneText}</p></div>
          <div class="phone-card"><span class="toggle-pill">${sec.phoneSwitchLabel}</span></div>
        `
      };
    }

    // result
    storyProfilAbgleichen();
    const activeId = state.whatIfChoice || state.firstChoice;
    const activeOutcome = state.whatIfChoice
      ? ex.outcomes[state.whatIfChoice]
      : (state.secondChoice ? ex.secondDecision.outcomes[state.secondChoice] : ex.outcomes[state.firstChoice]);

    const activeChoiceObj = ex.choices.find((c) => c.id === activeId);
    const gleichwertigeAndere = activeChoiceObj && activeChoiceObj.gleichwertig
      ? ex.choices.filter((c) => c.gleichwertig && c.id !== activeId)
      : [];
    const gleichwertigBox = gleichwertigeAndere.length
      ? `<div class="support-box" data-read-step><strong>Noch ein guter Weg:</strong> ${gleichwertigeAndere.map((c) => c.label).join(" · ")}</div>`
      : "";
    const kopfText = feedbackKopf(activeOutcome, Boolean(state.whatIfChoice));
    const erfolgHtml = renderErfolgBlock(activeOutcome, lang, env);
    const nachDemGutenHtml = (!state.whatIfChoice && activeOutcome && activeOutcome.wert !== "eigene" && ex.nachDemGutenWeg)
      ? `<div class="support-box" data-read-step>${ex.nachDemGutenWeg[lang]}</div>`
      : "";
    const nachherListe = (ex.naechsteSchritteNachher && (ex.naechsteSchritteNachher[lang] || ex.naechsteSchritteNachher.leicht)) || null;
    const nachherBox = (!state.whatIfChoice && Array.isArray(nachherListe) && nachherListe.length)
      ? `<div class="support-box" data-read-step><strong>Was kommt danach? (Schritt für Schritt)</strong><ul style="margin:8px 0 0;padding-left:20px;">${nachherListe.map((s) => `<li>${s}</li>`).join("")}</ul></div>`
      : "";
    const folgeNextBtn = (ex.id === "tildas_samstag" && ex.folge && ex.totalFolgen && ex.folge < ex.totalFolgen)
      ? `<button type="button" class="primary-btn" data-action="next-folge">Die nächste Folge (${ex.folge + 1} von ${ex.totalFolgen})</button>`
      : "";
    const folgeEndeHinweis = (ex.id === "tildas_samstag" && !state.whatIfChoice && ex.totalFolgen && (ex.folge >= ex.totalFolgen || storyErlebt.size === ex.totalFolgen))
      ? `<div class="support-box" data-read-step><strong>Das war Tildas Samstag.</strong> ${storyErlebt.size === ex.totalFolgen ? "Du hast alle 4 Situationen ausprobiert." : "Du kannst weitere Folgen ausprobieren."}</div>`
      : "";
    const kniffligHtml = renderKniffligEinladung(exRaw, ex, env);
    const ruleStr = ex.rule && typeof ex.rule === "object" ? (ex.rule[lang] || ex.rule.leicht || "") : (ex.rule || "");
    const rueckweg = ermittleRueckweg();
    const storyAufhoerenHref = darfPersoenlichMerken() && herkunftTyp !== "praxis" ? "../index.html#lernweg" : rueckweg.weiterHref;

    const passtNochNicht = !state.secondChoice && ex.outcomes[state.firstChoice] && ex.outcomes[state.firstChoice].wert === "hilftNochNicht";
    const aufhoerenLink = (href, art) => `<a class="${art} lk-link-knopf" href="${href}">${LK_TEXT.aufhoeren}</a>`;
    const nochmalVersuchen = `<button type="button" class="primary-btn" data-action="retry">${LK_TEXT.nochmal}</button>`;
    const storyEnde = !folgeNextBtn && !passtNochNicht;
    const endeKnoepfe = state.whatIfChoice ? ""
      : ex.id === "tildas_samstag"
        ? `<button type="button" class="secondary-btn" data-action="story-auswahl">Andere Folge wählen</button>` +
          (passtNochNicht ? folgeNextBtn.replace("primary-btn", "secondary-btn") : `<button type="button" class="secondary-btn" data-story-folge="${ex.folge}">Diese Folge nochmal üben</button>`) +
          aufhoerenLink(storyAufhoerenHref, storyEnde ? "primary-btn" : "secondary-btn") +
          (passtNochNicht ? nochmalVersuchen : folgeNextBtn)
        : passtNochNicht
          ? aufhoerenLink(rueckweg.exitHref, "secondary-btn") + nochmalVersuchen
          : `<button type="button" class="secondary-btn" data-action="retry">${LK_TEXT.nochmalUeben}</button>` + aufhoerenLink(rueckweg.exitHref, "primary-btn");

    const phoneOutcomeHtml = `<div class="phone-card">${selbstlernGeschichte ? "" : `<h3>${activeOutcome.phoneTitle}</h3>`}<p>${activeOutcome.phoneText}</p></div>`;
    const resultPhoneBody = state.whatIfChoice
      ? `<div class="lk-phone-whatif">
           <div class="lk-phone-whatif-banner">Das ist nur ein Blick. Es zählt nicht.</div>
           ${phoneOutcomeHtml}
           <button type="button" class="phone-action lk-phone-whatif-back" data-action="clear-whatif">Zurück zur Übung</button>
         </div>`
      : phoneOutcomeHtml;

    return {
      left: `
        ${gradBadge}
        <h1 data-read-step>${kopfText || ruleStr}</h1>
        ${renderModeHint()}
        ${erfolgHtml}
        ${nachDemGutenHtml}
        ${nachherBox}
        ${storyPraxisLink(ex)}
        ${gleichwertigBox}
        <div class="support-box" data-read-step><strong>Das merke ich mir:</strong> ${ruleStr.replace(/^Regel:\s*/i, "")}</div>
        ${ex.apply && ex.apply[lang] ? `<div class="support-box lk-transfer-box" data-read-step><strong>Mein Handy daneben (freiwillig):</strong> ${ex.apply[lang]}</div>` : ""}
        <details class="lk-ondemand"${state.whatIfChoice ? " open" : ""}>
          <summary>Den anderen Weg ansehen</summary>
          <div class="lk-ondemand-body">
            <div class="whatif-box">
              <p class="whatif-sub">Das ist nur ein Blick. Es zählt nicht.</p>
              <div class="whatif-pills">
                ${ex.choices.filter((c) => c.id !== state.firstChoice).map((c) => `<button type="button" class="whatif-btn" data-whatif="${c.id}" aria-pressed="${String(state.whatIfChoice === c.id)}">${c.label}</button>`).join("")}
              </div>
            </div>
          </div>
        </details>
        ${lageBar}
        ${kniffligHtml}
        ${folgeEndeHinweis}
        <div class="action-row">
          <button type="button" class="secondary-btn" data-action="back">Zurück</button>
          ${endeKnoepfe}
        </div>
      `,
      phoneTitle: activeOutcome.phoneTitle,
      phoneBody: resultPhoneBody
    };
  }

  function renderWaRuhe(ex) {
    const lang = state.lang;
    const waImg = window.AlexTildaBildSlots
      ? window.AlexTildaBildSlots.hole("auf_augenhoehe", "../assets/")
      : { src: "../assets/figures/alex-tilda-themen.webp", alt: "Alex und Tilda schauen gemeinsam auf das Handy" };
    if (state.step === "wa-vorbild") {
      return {
        left: `
          ${gradBadgeHtml(ex.grad)}
          <h1 data-read-step>${ex.title}</h1>
          ${renderModeHint()}
          <p class="lk-env-cue" data-read-step>${LK_TEXT.zeigtEsDir(ex.machtVor || "Alex")}</p>
          <p class="panel-text" data-read-step>${ex.discover[lang]}</p>
          <div class="speech-row" data-read-step><img class="speech-avatar" src="../assets/figures/vormachen-alex.webp" alt="Alex zeigt den Schritt"><p class="speech-bubble">${ex.vorbild[lang]}</p></div>
          <div class="action-row"><button type="button" class="primary-btn" data-action="wa-selbst">${LK_TEXT.gleichUeben}</button></div>
        `,
        phoneTitle: "Chat · Übungs-Handy",
        phoneBody: `<div class="phone-card"><h3>Freizeit-Gruppe</h3><p>Stumm (8 Stunden) · Kein Ton</p><p>Neue Nachrichten kommen weiter an.</p></div>`
      };
    }
    if (state.step === "prediction") {
      const pred = ex.prediction[lang];
      return {
        left: `
          ${gradBadgeHtml(ex.grad)}
          <h1 data-read-step>${ex.title}</h1>
          ${renderModeHint()}
          <div class="speech-row" data-read-step><img class="speech-avatar" src="${waImg.src}" alt="${waImg.alt}"><p class="speech-bubble">${ex.discover[lang]}</p></div>
          <p class="panel-text" data-read-step><strong>${pred.question}</strong></p>
          <div class="choice-list">
            ${pred.options.map((opt) => `<button type="button" class="choice-btn" data-pred-opt="${opt}">${opt}</button>`).join("")}
          </div>
        `,
        phoneTitle: "Chats",
        phoneBody: `<div class="phone-card"><h3>Freizeit-Gruppe (14 neue Nachrichten)</h3><p>„Wann treffen wir uns?“ · „Ich bringe Kuchen mit!“</p></div>`
      };
    }

    if (state.step === "decide") {
      const sli = getSli();
      const env = getEnv(sli);
      const isGefuehrt = env === "gefuehrt";
      const isFrei = env === "frei";
      const vorbildFigur = ex.machtVor || "Alex";
      const helpOpen = isGefuehrt || Boolean(sli.tippSichtbar);
      const onDemandHtml = ex.helpText
        ? `<details class="lk-ondemand"${helpOpen ? " open" : ""}><summary>${isFrei ? `Soll ${vorbildFigur} es dir zeigen?` : "Hilfe zur Aufgabe"}</summary><div class="lk-ondemand-body"><div class="support-box" data-read-step><strong>Tipp:</strong> ${ex.helpText[lang]}</div>${ex.vorbild && ex.vorbild[lang] ? `<p class="panel-text" data-read-step>${ex.vorbild[lang]}</p>` : ""}</div></details>`
        : "";

      let phoneBody = "";
      let stepHint = "";
      if (state.waStep === "list") {
        stepHint = "Tippe im Übungs-Handy auf die „Freizeit-Gruppe“.";
        phoneBody = `
          <div class="phone-card">
            <h3>Freizeit-Gruppe</h3>
            <p>14 neue Nachrichten · Ton ist an</p>
            <div class="phone-btn-row"><button type="button" class="phone-action" data-wa="open-group">Freizeit-Gruppe antippen</button></div>
          </div>`;
      } else if (state.waStep === "chat") {
        stepHint = "Wähle im Übungs-Handy „Stumm“ aus.";
        phoneBody = `
          <div class="phone-card">
            <h3>Freizeit-Gruppe · Einstellungen</h3>
            <p>Du bist Mitglied der Gruppe.</p>
            <div class="phone-btn-row"><button type="button" class="phone-action" data-wa="choose-mute">Stumm wählen</button></div>
          </div>`;
      } else if (state.waStep === "duration") {
        stepHint = "Wähle eine Dauer für die Stummschaltung.";
        phoneBody = `
          <div class="phone-card">
            <h3>Wie lange stummschalten?</h3>
            <div class="phone-btn-row">
              <button type="button" class="phone-action" data-wa-dur="8 Stunden">8 Stunden</button>
              <button type="button" class="phone-action" data-wa-dur="1 Woche">1 Woche</button>
              <button type="button" class="phone-action" data-wa-dur="Immer">Immer</button>
            </div>
          </div>`;
      }

      if (isGefuehrt) {
        phoneBody = `<p class="lk-env-cue" data-read-step>${LK_TEXT.allein}</p><p class="lk-env-cue" data-read-step>Gleich passiert etwas im Handy.</p>` + phoneBody;
      }

      const introRow = state.waStep === "list" && !isFrei
        ? `<div class="speech-row" data-read-step><img class="speech-avatar" src="${waImg.src}" alt="${waImg.alt}"><p class="speech-bubble">${ex.discover[lang]}</p></div>`
        : "";
      const backBtn = state.history.length
        ? `<div class="action-row"><button type="button" class="secondary-btn" data-action="back">Zurück</button></div>`
        : "";

      return {
        left: `
          ${gradBadgeHtml(ex.grad)}
          <h1 data-read-step>${ex.title}</h1>
          ${renderModeHint()}
          ${introRow}
          ${isFrei && state.waStep === "list" ? `<p class="panel-text" data-read-step>${ex.discover[lang]}</p>` : ""}
          ${isFrei ? "" : `<p class="panel-text" data-read-step>${stepHint}</p>`}
          ${onDemandHtml}
          ${backBtn}
        `,
        phoneTitle: "Chat · Übungs-Handy",
        phoneBody
      };
    }

    // result
    const whatIfLeave = state.waWhatIf === "verlassen";
    const whatIfActive = state.waWhatIf !== null;
    const basePhoneHtml = whatIfLeave
      ? `<div class="phone-card"><h3>Du hast die Gruppe verlassen</h3><p>Du siehst neue Nachrichten nicht mehr.</p></div>`
      : `<div class="phone-card"><span class="toggle-pill">Stumm (${state.waDuration || "8 Stunden"}) · Kein Ton</span><h3>Neue Nachricht angekommen</h3><p>„Morgen treffen wir uns um 15 Uhr!“ (Dein Handy blieb leise.)</p></div>`;
    const resultPhoneBody = whatIfActive
      ? `<div class="lk-phone-whatif">
           <div class="lk-phone-whatif-banner">Das ist nur ein Blick. Es zählt nicht.</div>
           ${basePhoneHtml}
           <button type="button" class="phone-action lk-phone-whatif-back" data-action="clear-whatif">Zurück zur Übung</button>
         </div>`
      : basePhoneHtml;

    const erfolgWaHtml = (!whatIfLeave && ex.erfolg && ex.erfolg.stumm)
      ? renderErfolgBlock({ erfolg: ex.erfolg.stumm }, lang, getEnv(getSli()))
      : "";
    const predAuswertung = (!whatIfLeave && state.predictionAnswer && ex.prediction && ex.prediction[lang] && ex.prediction[lang].aufloesung)
      ? `<div class="support-box" data-read-step>${
          state.predictionAnswer && state.predictionAnswer !== "Ich probiere es aus."
            ? `<p style="margin:0 0 4px;">Du hast gedacht: „${state.predictionAnswer}“</p><p style="margin:0;">${ex.prediction[lang].aufloesung}</p>`
            : ex.prediction[lang].aufloesung
        }</div>`
      : "";
    const verlassenText = (ex.verlassenGrund && ex.verlassenGrund[lang])
      || "Wenn du die Gruppe verlässt, bekommst du gar keine Nachrichten mehr mit. Mit „Stumm“ bleibst du dabei und hast trotzdem Ruhe.";
    const merksatzWa = (ex.rule && typeof ex.rule === "object" ? (ex.rule[lang] || ex.rule.leicht) : ex.rule) || "";

    return {
      left: `
        ${gradBadgeHtml(ex.grad)}
        <h1 data-read-step>${whatIfLeave ? "Den anderen Weg ansehen" : "Ruhe – und weiter dabei!"}</h1>
        ${renderModeHint()}
        ${erfolgWaHtml}
        ${predAuswertung}
        <p class="panel-text" data-read-step>${whatIfLeave ? verlassenText : ex.understand[lang]}</p>
        <div class="support-box" data-read-step><strong>Das merke ich mir:</strong> ${merksatzWa ? merksatzWa.replace(/^Regel:\s*/i, "") + " " : ""}${ex.apply[lang]}</div>
        <details class="lk-ondemand"${whatIfActive ? " open" : ""}>
          <summary>Den anderen Weg ansehen</summary>
          <div class="lk-ondemand-body">
            <div class="whatif-box">
              <div class="whatif-pills">
                <button type="button" class="whatif-btn" data-wa-whatif="stumm" aria-pressed="${String(whatIfActive ? !whatIfLeave : true)}">Gruppe stumm (${state.waDuration || "8 Stunden"})</button>
                <button type="button" class="whatif-btn" data-wa-whatif="verlassen" aria-pressed="${String(whatIfLeave)}">Gruppe verlassen</button>
              </div>
            </div>
          </div>
        </details>
        <div class="action-row">
          <button type="button" class="secondary-btn" data-action="back">Zurück</button>
          <button type="button" class="secondary-btn" data-action="restart">${LK_TEXT.nochmalUeben}</button>
          <a class="primary-btn lk-link-knopf" href="${ermittleRueckweg().exitHref}">${LK_TEXT.aufhoeren}</a>
        </div>
      `,
      phoneTitle: "Chat · Freizeit-Gruppe",
      phoneBody: resultPhoneBody
    };
  }

  function renderEsHandy(ex) {
    const lang = state.lang;
    const esImg = window.AlexTildaBildSlots
      ? window.AlexTildaBildSlots.hole("ruhiger_alltag", "../assets/")
      : { src: "../assets/figures/alex-tilda-ruhig.webp", alt: "Ruhige Alltagsszene mit Alex und Tilda" };
    if (state.step === "prediction") {
      const pred = ex.prediction[lang];
      return {
        left: `
          ${gradBadgeHtml(ex.grad)}
          <h1 data-read-step>${ex.title}</h1>
          ${renderModeHint()}
          <div class="speech-row" data-read-step><img class="speech-avatar" src="${esImg.src}" alt="${esImg.alt}"><p class="speech-bubble">${ex.discover[lang]}</p></div>
          <p class="panel-text" data-read-step><strong>${pred.question}</strong></p>
          <div class="choice-list">
            ${pred.options.map((opt) => `<button type="button" class="choice-btn" data-pred-opt="${opt}">${opt}</button>`).join("")}
          </div>
        `,
        phoneTitle: "Übungs-Handy · Start",
        phoneBody: `<div class="phone-card"><h3>Ton: Mittel</h3><p>Hier kannst du Tasten in Ruhe ausprobieren.</p></div>`
      };
    }
    if (state.step === "decide") {
      const istLeiser = state.waStep === "leiser";
      return {
        left: `
          <h1 data-read-step>${istLeiser ? "Jetzt tippe im Übungs-Handy auf „Zurück“." : "Tippe im Übungs-Handy zuerst auf „Ton leiser“."}</h1>
          ${renderModeHint()}
          <details class="support-companion-card lk-mode-details"><summary>Hilfe zur Aufgabe</summary><div class="support-box" data-read-step>${ex.helpText[lang]}</div></details>
          <div class="action-row">
            <button type="button" class="secondary-btn" data-action="back">Zurück</button>
          </div>
        `,
        phoneTitle: istLeiser ? "Übungs-Handy · Ton leiser" : "Übungs-Handy · Tasten",
        phoneBody: istLeiser
          ? `<div class="phone-card"><h3>Ton ist jetzt leiser</h3><p>Du hörst keinen lauten Signalton mehr.</p><button type="button" class="phone-btn" data-es="zurueck">Zurück</button></div>`
          : `<div class="phone-card"><h3>Lautstärke</h3><p>Probiere die Tasten ruhig aus.</p><button type="button" class="phone-btn" data-es="leiser">Ton leiser</button><button type="button" class="phone-btn" style="margin-top:8px;" data-es="lauter">Ton lauter</button></div>`
      };
    }
    const merksatzEs = (ex.rule && typeof ex.rule === "object" ? (ex.rule[lang] || ex.rule.leicht) : ex.rule) || "";
    return {
      left: `
        <h1 data-read-step>${merksatzEs}</h1>
        ${renderModeHint()}
        <p class="panel-text" data-read-step>${ex.understand[lang]}</p>
        <div class="support-box" data-read-step><strong>Das merke ich mir:</strong> ${ex.apply[lang]}</div>
        <div class="action-row">
          <button type="button" class="secondary-btn" data-action="back">Zurück</button>
          <button type="button" class="secondary-btn" data-action="restart">${LK_TEXT.nochmalUeben}</button>
          <a class="primary-btn lk-link-knopf" href="${ermittleRueckweg().exitHref}">${LK_TEXT.aufhoeren}</a>
        </div>
      `,
      phoneTitle: "Übungs-Handy · Start",
      phoneBody: `<div class="phone-card"><h3>Wieder auf der Startseite</h3><p>Ton: Leiser · Alles ist heil geblieben.</p></div>`
    };
  }

  function render() {
    if (!ansichtErlaubt()) {
      profilGesperrt = true;
      schutzAnsicht(true);
      return;
    }
    schutzAnsicht(false);
    stopReading();
    hoerRevision++;
    document.documentElement.setAttribute("data-learn-mode", state.mode);
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));
    document.querySelectorAll("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === state.mode)));
    document.querySelectorAll("[data-ex-tab]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.exTab === state.exerciseId)));

    const startSlot = document.getElementById("startfrage-slot");
    if (startSlot && window.SoLerneIch) {
      startSlot.innerHTML = window.SoLerneIch.renderStartfrageHtml();
    }

    const ex = DATA.exercises[state.exerciseId];
    const selbstlernGeschichte = state.exerciseId === "tildas_samstag" && state.mode !== "gemeinsam";
    const folgenwahl = selbstlernGeschichte && state.step === "story-auswahl";
    document.body.classList.toggle("lk-selbstlern-geschichte", selbstlernGeschichte);
    document.body.classList.toggle("lk-folgenwahl", folgenwahl);
    const leiste = document.querySelector(".lab-subbar-inner");
    leiste.classList.toggle("lern-leiste", selbstlernGeschichte);
    leiste.classList.toggle("lern-leiste--kompakt", selbstlernGeschichte);
    leiste.querySelectorAll(".ctrl-btn").forEach(knopf => knopf.classList.toggle("lern-knopf", selbstlernGeschichte));
    let view;
    if (state.step === "stopped") view = renderStopped();
    else if (state.exerciseId === "wa_ruhe") view = renderWaRuhe(ex);
    else if (state.exerciseId === "es_handy") view = renderEsHandy(ex);
    else view = renderDS1orFB2(ex);

    document.getElementById("stage-left").innerHTML = view.left;
    document.getElementById("phone-title").textContent = view.phoneTitle;
    document.getElementById("phone-body").innerHTML = view.phoneBody;

    const sliAudio = getSli();
    if (sliAudio && sliAudio.zugang === "hoeren" && !sliAudio.screenreader) {
      const key = state.exerciseId + ":" + state.lang + ":" + state.step + ":" + view.left + view.phoneBody;
      if (key !== letzterHoerText) {
        letzterHoerText = key;
        readTimer = setTimeout(() => {
          const modalEl = document.getElementById("lab-modal");
          if ((!modalEl || modalEl.hidden) && !document.querySelector("dialog[open]")) startReading();
        }, 250);
      }
    }

    const stepTitleEl = document.getElementById("lab-step-title");
    if (stepTitleEl && ex) {
      let stepLabel = "";
      if (state.step === "story-auswahl") stepLabel = "Folgen";
      else if (state.step === "wa-vorbild") stepLabel = "Vorbild";
      else if (state.step === "prediction") stepLabel = "Vermutung";
      else if (state.step === "decide" && ex.id === "tildas_samstag") stepLabel = `Folge ${state.samstagFolge || 1} von 4`;
      else if (state.step === "decide" || state.step === "second") stepLabel = "Ausprobieren";
      else if (state.step === "result") stepLabel = "Rückmeldung";
      const progress = document.getElementById("lab-step-progress");
      const bar = document.getElementById("lab-step-bar");
      const folge = selbstlernGeschichte && !folgenwahl ? resolveExercise(ex, getEnv(getSli())) : null;
      progress.hidden = !folge;
      bar.hidden = !folge;
      if (folge) {
        progress.textContent = `Folge ${folge.folge} von ${folge.totalFolgen}`;
        bar.firstElementChild.style.width = `${folge.folge / folge.totalFolgen * 100}%`;
      }
      stepTitleEl.textContent = selbstlernGeschichte
        ? (folgenwahl ? "" : state.step === "decide" ? ex.title : folge.title.split(": ").pop())
        : stepLabel ? `${ex.title} · ${stepLabel}` : ex.title;
    }
    aktualisiereRueckwegLinks();
    const bridgeEl = document.getElementById("bridge-section");
    if (bridgeEl) bridgeEl.hidden = state.step !== "result";

    const stageGrid = document.querySelector(".stage-grid");
    if (stageGrid) {
      const sliNow = getSli();
      const envNow = getEnv(sliNow);
      const phoneFirst = ((state.exerciseId === "wa_ruhe" || state.exerciseId === "es_handy") && state.step === "decide")
        || (envNow === "frei" && state.step === "decide")
        || Boolean(state.whatIfChoice || state.waWhatIf);
      if (phoneFirst) stageGrid.setAttribute("data-phone-first", "true");
      else stageGrid.removeAttribute("data-phone-first");
    }

    if (
      state.step === "result" &&
      ex &&
      darfPersoenlichMerken() &&
      !state.whatIfChoice &&
      state.waWhatIf === null &&
      window.SoLerneIch &&
      typeof window.SoLerneIch.markAusprobiert === "function"
    ) {
      if (ex.id === "tildas_samstag") return;
      if (ex.id === "wa_ruhe" && (waAktivitaetGemeldet || !state.waDuration)) return;
      if (ex.id === "wa_ruhe") waAktivitaetGemeldet = true;
      const resolved = resolveExercise(ex, getEnv(getSli()));
      window.SoLerneIch.markAusprobiert(
        ex.id,
        (resolved && resolved.title) || ex.title || ex.id,
        "lernkreis/index.html?ex=" + encodeURIComponent(ex.id)
      );
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const sliInit = window.SoLerneIch ? window.SoLerneIch.getState() : null;
    if (params.get("theme") === "dark") {
      applyTheme("dark");
      if (window.SoLerneIch) window.SoLerneIch.setField("thema", "dark", true);
    } else if (sliInit) {
      applyTheme(sliInit.thema || "light");
    }
    if (params.get("lang") && ["leicht", "einfach", "alltag"].includes(params.get("lang"))) {
      state.lang = params.get("lang");
    } else if (sliInit && ["leicht", "einfach", "alltag"].includes(sliInit.sprache)) {
      state.lang = sliInit.sprache;
    }
    if (Object.hasOwn(DATA.exercises, params.get("ex"))) {
      state.exerciseId = params.get("ex");
      document.body.setAttribute("data-explicit-ex", "true");
    }
    const folgeParam = Number(params.get("folge"));
    if (folgeParam >= 1 && folgeParam <= 4) state.samstagFolge = folgeParam;
    if (params.get("mode") && DATA.modes[params.get("mode")]) {
      state.mode = params.get("mode");
    } else if (sliInit && DATA.modes[sliInit.lernform]) {
      state.mode = sliInit.lernform;
    }
    state.step = initialStepForExercise(state.exerciseId);
    if (state.exerciseId === "tildas_samstag" && folgeParam >= 1 && folgeParam <= 4) {
      state.step = "decide";
    }

    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        if (window.SoLerneIch) window.SoLerneIch.setField("sprache", state.lang, true);
        announce(`Sprachstufe: ${btn.textContent}`);
        render();
      });
    });

    document.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        if (window.SoLerneIch) window.SoLerneIch.setField("lernform", state.mode, true);
        announce(`Lernweg: ${DATA.modes[state.mode].label}`);
        render();
      });
    });

    if (window.SoLerneIch) {
      window.SoLerneIch.onChange((sli) => {
        state.lang = sli.sprache;
        state.mode = sli.lernform;
        if (sli.thema && sli.thema !== state.theme) applyTheme(sli.thema);
        const envNow = getEnv(sli);
        if (state.exerciseId === "wa_ruhe") {
          if (envNow === "gefuehrt" && state.step === "prediction") state.step = "wa-vorbild";
          else if (envNow !== "gefuehrt" && state.step === "wa-vorbild") state.step = envNow === "frei" ? "decide" : "prediction";
          else if (envNow === "frei" && state.step === "prediction") state.step = "decide";
        } else if (envNow === "gefuehrt" && state.step === "prediction") {
          state.step = "decide";
        }
        state.showVorbild = null;
        state.showHelp = null;
        render();
      });
    }

    const sliBtn = document.querySelector("[data-action='open-sli']");
    if (sliBtn && window.SoLerneIch) {
      sliBtn.addEventListener("click", () => window.SoLerneIch.oeffnen(sliBtn));
    }
    const sfBtn = document.querySelector("[data-action='open-startfrage']");
    if (sfBtn && window.SoLerneIch) {
      sfBtn.addEventListener("click", () => window.SoLerneIch.setField("startfrageOffen", true, true));
    }

    document.querySelectorAll("[data-ex-tab]").forEach((btn) => {
      btn.addEventListener("click", () => selectExercise(btn.dataset.exTab));
    });

    const themeBtn = document.querySelector("[data-action='toggle-theme']");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = state.theme === "dark" ? "light" : "dark";
        applyTheme(next);
        if (window.SoLerneIch) window.SoLerneIch.setField("thema", next, true);
      });
    }

    document.querySelector("[data-action='toggle-read']").addEventListener("click", () => {
      if (isReading) stopReading();
      else startReading();
    });

    document.querySelector("[data-action='open-help']").addEventListener("click", () => {
      const ex = resolveExercise(DATA.exercises[state.exerciseId], getEnv(getSli()));
      openModal("Hilfe zur Aufgabe", (ex && ex.helpText && ex.helpText[state.lang]) || "Wähle eine Folge. Du kannst Hilfe bei der Aufgabe öffnen.");
    });

    function hoerWahlBestaetigt(t, key) {
      if (!window.SoLerneIch || getSli().screenreader) return true;
      stopReading();
      const label = (t.dataset.choiceLabel || t.innerText || t.textContent || "").trim();
      if (window.SoLerneIch.pruefeZweiTap(hoerRevision + ":" + state.exerciseId + ":" + state.step + ":" + key, label)) {
        return true;
      }
      document.querySelectorAll(".sli-two-tap-pending").forEach((el) => {
        el.classList.remove("sli-two-tap-pending");
        el.removeAttribute("aria-describedby");
      });
      const oldHint = document.getElementById("v7-lk-hoer-hinweis");
      if (oldHint) oldHint.remove();
      t.classList.add("sli-two-tap-pending");
      const hint = document.createElement("p");
      hint.id = "v7-lk-hoer-hinweis";
      hint.className = "v7-lk-hoer-hinweis";
      hint.setAttribute("aria-live", "polite");
      t.after(hint);
      t.setAttribute("aria-describedby", hint.id);
      const local = Boolean(findeLokaleDeutscheStimme());
      hint.textContent = label + ". Tippe noch einmal." + (local ? "" : " Vorlesen braucht eine deutsche Stimme auf diesem Gerät.");
      return false;
    }

    document.body.addEventListener("click", (e) => {
      if (!ansichtErlaubt()) return;
      const t = e.target.closest("button");
      if (!t) return;
      const sliNow = getSli();
      const ex = resolveExercise(DATA.exercises[state.exerciseId], getEnv(sliNow));

      if (t.dataset.storyFolge && state.exerciseId === "tildas_samstag") {
        if (!hoerWahlBestaetigt(t, "storyFolge:" + t.dataset.storyFolge)) return;
        const n = Number(t.dataset.storyFolge);
        if (n >= 1 && n <= 4) storyBegin(n);
      } else if (t.dataset.action === "story-auswahl" && state.exerciseId === "tildas_samstag") {
        state.step = "story-auswahl";
        state.whatIfChoice = null;
        render();
      } else if (t.dataset.fb2Lage) {
        const lagen = DATA.exercises[state.exerciseId]?.lagen;
        if (!lagen || !Object.hasOwn(lagen, t.dataset.fb2Lage) || ex.lageId === t.dataset.fb2Lage) return;
        if (!hoerWahlBestaetigt(t, "fb2Lage:" + t.dataset.fb2Lage)) return;
        state.fb2Lage = t.dataset.fb2Lage;
        state.step = "decide";
        state.firstChoice = null;
        state.secondChoice = null;
        state.whatIfChoice = null;
        state.history = [];
        render();
        const title = document.querySelector("#stage-left h1");
        if (title) {
          title.tabIndex = -1;
          title.focus();
        }
      } else if (t.dataset.kniffligReply) {
        if (t.dataset.kniffligReply === "ja") {
          state.fb2Lage = "petra";
          state.step = "decide";
          state.firstChoice = null;
          state.secondChoice = null;
          state.whatIfChoice = null;
          state.history = [];
        } else {
          state.kniffligDeclined = true;
          announce("Alles klar. Für heute reicht es.");
        }
        render();
      } else if (t.dataset.sliSkip) {
        if (window.SoLerneIch) window.SoLerneIch.setField("startfrageOffen", false, true);
      } else if (t.dataset.sliStartPreset) {
        if (window.SoLerneIch) window.SoLerneIch.applyPreset(t.dataset.sliStartPreset);
      } else if (t.dataset.sliSelf) {
        if (window.SoLerneIch) window.SoLerneIch.setField("selbstEinstellen", !window.SoLerneIch.getState().selbstEinstellen, true);
      } else if (t.dataset.sliSet) {
        if (window.SoLerneIch) window.SoLerneIch.setField(t.dataset.sliKey, t.dataset.sliSet);
      } else if (t.dataset.sliStartRead) {
        if (window.SoLerneIch) window.SoLerneIch.vorlesen("Wie willst du anfangen? Zeig mir jeden Schritt. Gib mir Hilfen dazu. Ich probiere selbst. Oder: Ich stelle selbst ein. Du kannst das immer ändern.", { force: true });
      } else if (t.dataset.predOpt) {
        if (!hoerWahlBestaetigt(t, "predOpt:" + t.dataset.predOpt)) return;
        state.predictionAnswer = t.dataset.predOpt;
        pushStep("decide");
        render();
      } else if (t.dataset.firstChoice) {
        if (!hoerWahlBestaetigt(t, "first:" + t.dataset.firstChoice)) return;
        if (ex.id === "fb2" && !state.fb2Lage) state.fb2Lage = ex.lageId || "jonas";
        state.firstChoice = t.dataset.firstChoice;
        const out = ex.outcomes[state.firstChoice];
        if (out.nextStep === "redecide") pushStep("redecide");
        else if (out.nextStep === "second") pushStep("second");
        else {
          pushStep("result");
          if (ex.id === "tildas_samstag") storyAktionMelden(ex);
        }
        render();
      } else if (t.dataset.secondChoice) {
        if (!hoerWahlBestaetigt(t, "secondChoice:" + t.dataset.secondChoice)) return;
        state.secondChoice = t.dataset.secondChoice;
        pushStep("result");
        render();
      } else if (t.dataset.whatif) {
        state.whatIfChoice = t.dataset.whatif;
        render();
      } else if (t.dataset.action === "wa-selbst") {
        pushStep("decide");
        render();
      } else if (t.dataset.wa === "open-group") {
        if (!hoerWahlBestaetigt(t, "wa:open-group")) return;
        pushStep("decide");
        state.waStep = "chat";
        render();
      } else if (t.dataset.wa === "choose-mute") {
        if (!hoerWahlBestaetigt(t, "wa:choose-mute")) return;
        pushStep("decide");
        state.waStep = "duration";
        render();
      } else if (t.dataset.waDur) {
        if (!hoerWahlBestaetigt(t, "waDur:" + t.dataset.waDur)) return;
        state.waDuration = t.dataset.waDur;
        pushStep("result");
        render();
      } else if (t.dataset.waWhatif) {
        state.waWhatIf = t.dataset.waWhatif;
        render();
      } else if (t.dataset.es === "leiser") {
        if (!hoerWahlBestaetigt(t, "es:leiser")) return;
        pushStep("decide");
        state.waStep = "leiser";
        render();
      } else if (t.dataset.es === "lauter") {
        if (!hoerWahlBestaetigt(t, "es:lauter")) return;
        announce("Ton lauter angetippt. Probiere jetzt Ton leiser.");
      } else if (t.dataset.es === "zurueck") {
        if (!hoerWahlBestaetigt(t, "es:zurueck")) return;
        pushStep("result");
        render();
      } else if (t.dataset.action === "toggle-vorbild") {
        const sliNow = getSli();
        const envNow = getEnv(sliNow);
        const vorbildDefaultNow = sliNow.vorbild === "immer" || envNow === "gefuehrt";
        const currentlyShown = state.showVorbild === null ? vorbildDefaultNow : state.showVorbild;
        state.showVorbild = !currentlyShown;
        render();
      } else if (t.dataset.action === "toggle-ex-help") {
        const sliNow = getSli();
        const envNow = getEnv(sliNow);
        const helpDefaultNow = envNow === "gefuehrt" || Boolean(sliNow.tippSichtbar);
        const currentlyHelpShown = state.showHelp === null ? helpDefaultNow : state.showHelp;
        state.showHelp = !currentlyHelpShown;
        render();
      } else if (t.dataset.action === "clear-whatif") {
        state.whatIfChoice = null;
        state.waWhatIf = null;
        announce("Zurück zur Übung.");
        render();
      } else if (t.dataset.action === "retry") {
        state.step = "decide";
        state.firstChoice = null;
        state.secondChoice = null;
        state.whatIfChoice = null;
        state.history = [];
        render();
        fokusAufUeberschrift();
      } else if (t.dataset.action === "back") {
        goBack();
      } else if (t.dataset.action === "stop-ex") {
        pushStep("stopped");
        render();
      } else if (t.dataset.action === "next-folge") {
        state.samstagFolge = Math.min(4, (state.samstagFolge || 1) + 1);
        state.step = "decide";
        state.firstChoice = null;
        state.secondChoice = null;
        state.whatIfChoice = null;
        state.showVorbild = null;
        state.showHelp = null;
        state.history = [];
        render();
      } else if (t.dataset.action === "restart") {
        selectExercise(state.exerciseId);
      } else if (t.dataset.action === "open-sli-from-help") {
        closeModal();
        if (window.SoLerneIch && typeof window.SoLerneIch.oeffnen === "function") {
          window.SoLerneIch.oeffnen(document.querySelector("[data-action='open-help']") || t);
        }
      } else if (t.classList.contains("modal-close")) {
        closeModal();
      }
    });

    document.getElementById("lab-modal").addEventListener("click", (e) => {
      if (e.target.id === "lab-modal") closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    herkunftTyp = ermittleHerkunftAusReferrer();
    /* Bewusst ohne „folge“: mehrteilige Geschichten (tildas_samstag) sind keine
       kontofreie Gruppen-Einstiegsansicht; die 6 Übergabeparameter prüft profil-kern.js. */
    const istGruppenStartOhneProfil = params.get("mode") === "gemeinsam" &&
      [...params.keys()].every((k) => ["ex", "mode", "env", "theme", "lang"].includes(k));

    document.getElementById("lk-sperre-kontofrei")?.addEventListener("click", () => {
      if (window.PK && typeof window.PK.bindungAufheben === "function") {
        window.PK.bindungAufheben();
      }
      bereinigeTabLernwegReste(true);
      kontofreiModus = true;
      profilGesperrt = false;
      zuruecksetzenUebungsZustand();
      render();
      const ziel = document.querySelector("#stage-left h1, #stage-left button, #phone-body button");
      if (ziel && typeof ziel.focus === "function") ziel.focus();
    });

    document.addEventListener("click", (e) => {
      if (e.target.closest("#lk-profil-sperre")) return;
      if (!ansichtErlaubt()) {
        e.preventDefault();
        e.stopImmediatePropagation();
        profilAbgleichen();
      }
    }, true);

    document.addEventListener("click", async (e) => {
      const link = e.target.closest?.("a[href]");
      if (!link || link.closest("#lk-profil-sperre") || e.defaultPrevented || e.button !== 0 ||
          e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || (link.target && link.target !== "_self")) return;
      if (!window.PK || typeof window.PK.istErlaubterUebergang !== "function" || !window.PK.istErlaubterUebergang(link.href)) return;
      if (!profilErlaubt() || kontofreiModus) return;
      const zielHref = link.href;
      e.preventDefault();
      if (await window.PK.navigationVorbereiten(zielHref)) {
        window.location.assign(zielHref);
      } else {
        window.location.assign(new URL("../index.html#lernweg", window.location.href).href);
      }
    });

    if (window.PK && typeof window.PK.beiAenderung === "function") {
      window.PK.beiAenderung((info) => {
        if (!profilBereit || profilPausiert) return;
        const wartetAufRevision = info.grund === "aktualisierung";
        const main = document.getElementById("main-content");
        if (main) main.style.visibility = wartetAufRevision ? "hidden" : "";
        if (wartetAufRevision) {
          stopReading();
          closeModal();
          return;
        }
        profilAbgleichen(info);
      });
    }

    window.addEventListener("pagehide", () => {
      profilPausiert = true;
      schutzAnsicht(true);
    });

    window.addEventListener("pageshow", async (e) => {
      if (!e.persisted) return;
      if (window.PK && typeof window.PK.aktualisieren === "function") {
        await window.PK.aktualisieren();
      }
      profilPausiert = false;
      if (istGruppenStartOhneProfil && window.PK && window.PK.gebundeneId() === null && !profilErlaubt()) {
        kontofreiModus = true;
      }
      if (profilAbgleichen()) render();
    });

    Promise.resolve(window.PK ? window.PK.bereit : false).then(() => {
      profilBereit = true;
      if (istGruppenStartOhneProfil && window.PK && window.PK.gebundeneId() === null && !profilErlaubt()) {
        bereinigeTabLernwegReste(true);
        kontofreiModus = true;
      }
      profilGesperrt = !ansichtErlaubt();
      if (profilAbgleichen()) render();
    });
  });
})();
