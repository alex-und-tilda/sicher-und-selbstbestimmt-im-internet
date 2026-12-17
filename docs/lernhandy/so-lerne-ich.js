(function () {
  const VOREINSTELLUNGEN = {
    gefuehrt: {
      id: "gefuehrt",
      titel: "Zeig mir jeden Schritt.",
      knopf: "Zeig mir jeden Schritt.",
      beschreibung: "Eine Figur macht es vor. Dann machst du es selbst.",
      werte: { menge: "wenig", vorbild: "immer", tippSichtbar: true }
    },
    unterstuetzt: {
      id: "unterstuetzt",
      titel: "Gib mir Hilfen dazu.",
      knopf: "Gib mir Hilfen dazu.",
      beschreibung: "Alex oder Tilda fragt dich. Hilfen kannst du öffnen.",
      werte: { menge: "mehr", vorbild: "wunsch", tippSichtbar: false }
    },
    frei: {
      id: "frei",
      titel: "Ich probiere selbst.",
      knopf: "Ich probiere selbst.",
      beschreibung: "Nur die Aufgabe im Handy. Hilfen holst du selbst.",
      werte: { menge: "mehr", vorbild: "aus", tippSichtbar: false }
    }
  };

  const BEWEGUNG_DAUER = {
    standard: 240,
    ruhig: 0,
    schneller: 1800,
    sanft: 3000,
    langsam: 4400,
    "sehr-langsam": 5800
  };

  function normBewegung(wert) {
    if (wert === "ruhig" || wert === "off") return "ruhig";
    if (wert === "normal" || wert === "on") return "sehr-langsam";
    return Object.prototype.hasOwnProperty.call(BEWEGUNG_DAUER, wert) ? wert : "standard";
  }

  /* V205-S (V204S-01): Grundwerte an einer Stelle. Sie gelten beim Laden und
     immer dann, wenn der Tab an eine andere Person gebunden oder gesperrt wird. */
  function grundzustand() {
    return {
    voreinstellung: "unterstuetzt",
    sprache: "leicht",       // leicht | einfach | alltag
    zugang: "beides",        // lesen | hoeren | beides (Vorlesen bereit, ohne Auto-Start)
    schrift: "normal",       // normal | gross | sehr-gross
    menge: "mehr",           // wenig | mehr
    lernform: "allein",      // allein | gemeinsam | unterstuetzung
    bewegung: "standard", // standard | ruhig | schneller | sanft | langsam | sehr-langsam
    thema: (typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light", // light | dark
    vorbild: "wunsch",       // immer | wunsch | aus
    tippSichtbar: false,
    screenreader: false,
    zweiTap: false,
    satzProSeite: false,     // Lern-Handy-Wege mit einem Satz pro Seite zeigen (Darstellung, kein Lernstand)
    startfrageOffen: false,
    selbstEinstellen: false,
    zweiTapWahl: null,
    startFokus: "",
    meinLernweg: { companion: "beide", goals: [], checked: {}, custom: [], ausprobiert: [] },
    nutzerFelder: {}
    };
  }
  const state = grundzustand();

  const listeners = new Set();
  let dialogEl = null;
  let lastTrigger = null;
  let lastTriggerSelector = "";
  let dialogStep = 0;
  let dialogShowAll = false;
  let beispielAntwortText = "";

  const DS1_BEISPIEL = {
    text: {
      leicht: "Eine App will deine Fotos und dein Adress-Buch sehen. Was tippst du?",
      einfach: "Die App „Foto-Zauber“ fragt nach deinen Fotos und deinem Adressbuch.",
      alltag: "Eine Foto-App bittet beim ersten Start um Zugriff auf Fotos und Kontakte."
    },
    antworten: [
      { id: "beides_erlauben", label: "Beides erlauben" },
      { id: "abbrechen", label: "Erstmal abbrechen" },
      { id: "nur_fotos", label: "Nur Fotos erlauben" }
    ],
    lernformHinweis: {
      allein: "",
      gemeinsam: "Lest zuerst zusammen. Sprecht kurz darüber. Dann tippt eine Person.",
      unterstuetzung: "Du entscheidest. Die andere Person hilft dir dabei."
    }
  };

  const DEFAULTS = {
    sprache: "leicht",
    zugang: "beides",
    schrift: "normal",
    menge: "mehr",
    lernform: "allein",
    bewegung: "standard"
  };

  function applyRootAttributes() {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.setAttribute("data-theme", state.thema);
    root.setAttribute("data-learn-env", state.voreinstellung);
    root.setAttribute("data-learn-mode", state.lernform);
    root.setAttribute("data-access-audio", state.zugang);
    root.setAttribute("data-font-scale", state.schrift);
    if (state.schrift === "sehr-gross") root.setAttribute("data-text-size", "xl");
    else if (state.schrift === "gross") root.setAttribute("data-text-size", "lg");
    else root.removeAttribute("data-text-size");
    root.setAttribute("data-amount", state.menge);
    root.setAttribute("data-motion", state.bewegung);
    const reduziert = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hatUrlUebergang = typeof window !== "undefined" && window.location && /(?:^\?|&)uebergang=\d+/.test(window.location.search || "");
    if (!hatUrlUebergang) {
      const ms = reduziert ? 0 : (BEWEGUNG_DAUER[state.bewegung] ?? 240);
      root.style.setProperty("--kachel-wechsel-dauer", ms + "ms");
    }
    root.setAttribute("data-screenreader", String(state.screenreader));
  }

  const PERSIST_KEYS = [
    "voreinstellung", "sprache", "zugang", "schrift", "menge",
    "lernform", "bewegung", "thema", "vorbild", "tippSichtbar", "screenreader", "zweiTap", "satzProSeite", "startFokus", "meinLernweg", "nutzerFelder"
  ];

  /* PS1: Profil und Sperre kommen ausschließlich aus dem Profil-Kern
     (profil-kern.js). Ohne Kern gilt bei vorhandenen Profilen „gesperrt“:
     lieber nichts Persönliches zeigen als das falsche Profil. */
  function ermittleProfilKontextFuerSli() {
    if (typeof window === "undefined") return { status: "einzeln", token: "__einzeln__", widerrufTs: 0 };
    try {
      const pk = (typeof window.PK !== "undefined" && window.PK && window.PK.VERSION === 2) ? window.PK : null;
      if (!pk) return { status: "gesperrt", token: null, widerrufTs: 0 };
      const z = pk.pruefe("sli");
      if (z.status === "ohneProfil") return { status: "einzeln", token: "__einzeln__", widerrufTs: pk.widerrufSeit(null) };
      if (z.status !== "ok") return { status: "gesperrt", token: null, widerrufTs: 0 };
      const prof = pk.profil(z.id);
      if (!prof) return { status: "gesperrt", token: null, widerrufTs: 0 };
      const resetTs = (typeof prof.resetTs === "number" && Number.isFinite(prof.resetTs)) ? prof.resetTs : 0;
      /* Auch ein Widerruf, dessen Liste noch nicht geschrieben ist (P1-B). */
      const widerrufTs = typeof pk.widerrufSeit === "function" ? pk.widerrufSeit(prof.id)
        : ((typeof prof.widerrufTs === "number" && Number.isFinite(prof.widerrufTs)) ? prof.widerrufTs : 0);
      return { status: "profil", token: prof.id + ":" + resetTs, widerrufTs };
    } catch (e) {
      return { status: "gesperrt", token: null, widerrufTs: 0 };
    }
  }

  function filtereAusprobiertNachWiderruf(liste, widerrufTs) {
    if (!Array.isArray(liste)) return [];
    const sauber = liste.filter((a) => a && typeof a.id === "string" && typeof a.titel === "string");
    if (!widerrufTs || widerrufTs <= 0) return sauber.slice(0, 20);
    return sauber.filter((a) => typeof a.ts === "number" && Number.isFinite(a.ts) && a.ts > widerrufTs).slice(0, 20);
  }

  function leeresMeinLernweg(token) {
    return {
      profilToken: token || null,
      companion: "beide",
      goals: [],
      checked: {},
      custom: [],
      ausprobiert: []
    };
  }

  function saveTabState() {
    if (typeof window === "undefined") return;
    const patch = {};
    PERSIST_KEYS.forEach(k => { patch[k] = state[k]; });
    window.PK?.tabSchreiben?.(patch);
  }

  function loadTabState() {
    if (typeof window === "undefined") return;
    try {
      const parsed = window.PK?.tabLesen?.();
      if (!parsed || typeof parsed !== "object") return;
      if (parsed.voreinstellung && (VOREINSTELLUNGEN[parsed.voreinstellung] || parsed.voreinstellung === "eigene")) {
        state.voreinstellung = parsed.voreinstellung;
      }
      if (["leicht", "einfach", "alltag"].includes(parsed.sprache)) state.sprache = parsed.sprache;
      if (["lesen", "hoeren", "beides"].includes(parsed.zugang)) state.zugang = parsed.zugang;
      if (["normal", "gross", "sehr-gross"].includes(parsed.schrift)) state.schrift = parsed.schrift;
      if (["wenig", "mehr"].includes(parsed.menge)) state.menge = parsed.menge;
      if (["allein", "gemeinsam", "unterstuetzung"].includes(parsed.lernform)) state.lernform = parsed.lernform;
      if (["standard", "ruhig", "normal", "schneller", "sanft", "langsam", "sehr-langsam", "off", "on"].includes(parsed.bewegung)) {
        state.bewegung = normBewegung(parsed.bewegung);
      }
      if (["light", "dark"].includes(parsed.thema)) state.thema = parsed.thema;
      if (["immer", "wunsch", "aus"].includes(parsed.vorbild)) state.vorbild = parsed.vorbild;
      if (typeof parsed.tippSichtbar === "boolean") state.tippSichtbar = parsed.tippSichtbar;
      if (typeof parsed.screenreader === "boolean") state.screenreader = parsed.screenreader;
      if (typeof parsed.zweiTap === "boolean") state.zweiTap = parsed.zweiTap;
      if (typeof parsed.satzProSeite === "boolean") state.satzProSeite = parsed.satzProSeite;
      if (typeof parsed.startFokus === "string" && /^[a-z0-9_-]{1,40}$/i.test(parsed.startFokus)) state.startFokus = parsed.startFokus;
      /* Vor „meinLernweg“ lesen: dort kann der Tab neu geschrieben werden (V205-S). */
      if (parsed.nutzerFelder && typeof parsed.nutzerFelder === "object" && !Array.isArray(parsed.nutzerFelder)) {
        const nf = {};
        Object.keys(parsed.nutzerFelder).forEach((k) => {
          if (parsed.nutzerFelder[k] === true) nf[k] = true;
        });
        state.nutzerFelder = nf;
      }
      if (parsed.meinLernweg && typeof parsed.meinLernweg === "object") {
        const ml = parsed.meinLernweg;
        const kontext = ermittleProfilKontextFuerSli();
        const mlToken = (typeof ml.profilToken === "string" && ml.profilToken) ? ml.profilToken : null;
        if (kontext.status === "gesperrt") {
          state.meinLernweg = {
            profilToken: mlToken,
            companion: ["beide", "alex", "tilda"].includes(ml.companion) ? ml.companion : "beide",
            goals: Array.isArray(ml.goals) ? ml.goals.filter((g) => typeof g === "string").slice(0, 3) : [],
            checked: (ml.checked && typeof ml.checked === "object" && !Array.isArray(ml.checked)) ? ml.checked : {},
            custom: Array.isArray(ml.custom) ? ml.custom.filter((c) => typeof c === "string").slice(0, 12) : [],
            ausprobiert: filtereAusprobiertNachWiderruf(ml.ausprobiert, 0)
          };
        } else if (kontext.status === "unklar" || !mlToken || mlToken !== kontext.token) {
          state.meinLernweg = leeresMeinLernweg(kontext.token);
          saveTabState();
        } else {
          const gefiltert = filtereAusprobiertNachWiderruf(ml.ausprobiert, kontext.widerrufTs);
          state.meinLernweg = {
            profilToken: kontext.token,
            companion: ["beide", "alex", "tilda"].includes(ml.companion) ? ml.companion : "beide",
            goals: Array.isArray(ml.goals) ? ml.goals.filter((g) => typeof g === "string").slice(0, 3) : [],
            checked: (ml.checked && typeof ml.checked === "object" && !Array.isArray(ml.checked)) ? ml.checked : {},
            custom: Array.isArray(ml.custom) ? ml.custom.filter((c) => typeof c === "string").slice(0, 12) : [],
            ausprobiert: gefiltert
          };
          if (Array.isArray(ml.ausprobiert) && gefiltert.length !== ml.ausprobiert.length) {
            saveTabState();
          }
        }
      }
    } catch (e) {}
  }

  /* V205-S (V204S-01): Ein einmal geladener Dialog darf keine Werte einer
     früheren Person in den Tab zurückschreiben. Ändert sich die Bindung des
     Tabs (andere Person, neue Anmeldung oder Sperre), liest er seinen Zustand
     vor jeder weiteren Verwendung neu aus dem Tab. */
  function bindungsKennung() {
    try {
      const b = window.PK?.tabLesen?.()?.pk;
      return b && typeof b === "object" ? [b.id ?? "", b.sitzung ?? "", b.z === "gesperrt" ? "gesperrt" : ""].join("|") : "";
    } catch (e) { return ""; }
  }
  let geladenFuer = "";
  function zustandAusTab() {
    const kennung = bindungsKennung();
    Object.assign(state, grundzustand());
    if (kennung.endsWith("|gesperrt")) {
      /* V207-S (V206S-01): Gesperrter Tab, auch auf Seiten ohne app.js.
         Persönliche Einstellungen und eigene Sätze im Tab auf Grundwerte,
         offenen Dialog schließen. Die Bindung (pk) bleibt unverändert. */
      state.meinLernweg = leeresMeinLernweg(null);
      saveTabState();
      if (dialogEl && dialogEl.open) dialogEl.close();
    } else {
      loadTabState();
    }
    geladenFuer = kennung;
    applyRootAttributes();
    if (dialogEl && dialogEl.open) renderDialog();
  }
  function profilPruefen() {
    if (bindungsKennung() !== geladenFuer) zustandAusTab();
  }

  function notify(geaenderteFelder = []) {
    applyRootAttributes();
    saveTabState();
    listeners.forEach((fn) => {
      try { fn(getState(), geaenderteFelder); } catch (e) {}
    });
  }

  function getState() {
    profilPruefen();
    return Object.assign({}, state, {
      zweiTapAktiv: !state.screenreader && (state.zugang === "hoeren" || state.zweiTap)
    });
  }

  function setField(key, value, keepPreset, { eigeneWahl = true } = {}) {
    profilPruefen();
    if (!(key in state)) return;
    state[key] = key === "bewegung" ? normBewegung(value) : value;
    if (eigeneWahl) state.nutzerFelder = Object.assign({}, state.nutzerFelder, { [key]: true });
    if (key === "schrift" && typeof document !== "undefined" && document.documentElement.style.fontSize) {
      document.documentElement.style.fontSize = "";
    }
    if (!keepPreset && ["vorbild", "tippSichtbar"].includes(key)) {
      state.voreinstellung = "eigene";
    }
    state.zweiTapWahl = null;
    notify([key]);
    if (dialogEl && dialogEl.open) renderDialog();
  }

  function applyPreset(presetId) {
    profilPruefen();
    const p = VOREINSTELLUNGEN[presetId];
    if (!p) return;
    state.voreinstellung = p.id;
    if (!selbstGewaehlt("menge")) state.menge = p.werte.menge;
    state.vorbild = p.werte.vorbild;
    state.tippSichtbar = p.werte.tippSichtbar;
    state.nutzerFelder = Object.assign({}, state.nutzerFelder, { voreinstellung: true });
    state.startfrageOffen = false;
    state.zweiTapWahl = null;
    notify();
    if (dialogEl && dialogEl.open) renderDialog();
  }

  function announce(msg) {
    const live = document.getElementById("a11y-live") || document.getElementById("sli-live");
    if (live) {
      live.textContent = "";
      requestAnimationFrame(() => { live.textContent = msg; });
    }
  }

  let vorlesenAbschliessen = null;

  function stoppVorlesen() {
    if (vorlesenAbschliessen) vorlesenAbschliessen("stopp");
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }

  function findeLokaleDeutscheStimme() {
    if (typeof window === "undefined" || !window.speechSynthesis || typeof window.speechSynthesis.getVoices !== "function") return null;
    const stimmen = window.speechSynthesis.getVoices() || [];
    const lokal = stimmen.filter((v) => v && v.localService === true && /^de([-_]|$)/i.test(v.lang || ""));
    if (!lokal.length) return null;
    return lokal.find((v) => v.default) || lokal[0];
  }

  function zeigVorleseHinweis(msg) {
    if (!dialogEl) return;
    let box = dialogEl.querySelector("#sli-vorlese-hinweis");
    if (!msg) {
      if (box) {
        box.textContent = "";
        box.hidden = true;
      }
      return;
    }
    if (!box) {
      box = document.createElement("p");
      box.id = "sli-vorlese-hinweis";
      box.setAttribute("role", "status");
      box.setAttribute("aria-live", "polite");
      box.style.cssText = "margin:10px 0;padding:10px 14px;border-radius:10px;border-left:4px solid var(--at-accent, #195B5D);background:var(--at-surface-soft, #E7F0EE);font-weight:700;";
      const head = dialogEl.querySelector(".sli-dialog-head");
      if (head && head.parentNode === dialogEl) head.insertAdjacentElement("afterend", box);
      else dialogEl.prepend(box);
    }
    box.textContent = msg;
    box.hidden = false;
  }

  function vorlesen(text, opts) {
    if (!text) return false;
    if (state.screenreader && !(opts && opts.force)) {
      announce(text);
      return false;
    }
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") {
      const meldung = "Vorlesen ist in diesem Browser nicht verfügbar.";
      announce(meldung + " " + text);
      zeigVorleseHinweis(meldung);
      opts?.onUnavailable?.(meldung);
      return false;
    }
    stoppVorlesen();
    const stimme = findeLokaleDeutscheStimme();
    if (!stimme) {
      const hinweis = "Vorlesen nutzt aus Datenschutzgründen nur eine deutsche Gerätestimme. Auf diesem Gerät wurde keine lokale deutsche Stimme gefunden.";
      announce(hinweis);
      zeigVorleseHinweis(hinweis);
      opts?.onUnavailable?.(hinweis);
      return false;
    }
    zeigVorleseHinweis("");
    const u = new SpeechSynthesisUtterance(text);
    u.voice = stimme;
    u.lang = stimme.lang || "de-DE";
    u.rate = opts?.rate ?? 0.94;
    const abschliessen = (grund) => {
      if (vorlesenAbschliessen !== abschliessen) return;
      vorlesenAbschliessen = null;
      opts?.onEnd?.(grund);
    };
    vorlesenAbschliessen = abschliessen;
    u.onstart = () => {
      if (vorlesenAbschliessen !== abschliessen) return;
      opts?.onStart?.();
    };
    u.onend = () => abschliessen("ende");
    u.onerror = () => abschliessen("fehler");
    try {
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) {
      abschliessen("fehler");
      return false;
    }
  }

  function pruefeZweiTap(key, labelText) {
    const aktiv = !state.screenreader && (state.zugang === "hoeren" || state.zweiTap);
    if (!aktiv) {
      state.zweiTapWahl = null;
      return true;
    }
    if (state.zweiTapWahl === key) {
      state.zweiTapWahl = null;
      return true;
    }
    state.zweiTapWahl = key;
    const msg = labelText + ". Tippe noch einmal. Dann nimmst du die Antwort.";
    vorlesen(msg);
    announce(msg);
    return false;
  }

  function ensureDialog() {
    if (dialogEl) return dialogEl;
    if (!document.getElementById("sli-live")) {
      const live = document.createElement("div");
      live.id = "sli-live";
      live.className = "sr-only";
      live.setAttribute("aria-live", "polite");
      document.body.appendChild(live);
    }
    dialogEl = document.createElement("dialog");
    dialogEl.className = "sli-dialog";
    dialogEl.setAttribute("aria-labelledby", "sli-dialog-title");
    dialogEl.addEventListener("close", () => {
      let ziel = lastTrigger?.isConnected ? lastTrigger : (lastTrigger?.id ? document.getElementById(lastTrigger.id) : null);
      if (!ziel && lastTriggerSelector) ziel = document.querySelector(lastTriggerSelector);
      ziel?.focus();
    });
    dialogEl.addEventListener("click", (e) => {
      const presetBtn = e.target.closest("[data-sli-preset]");
      if (presetBtn) { applyPreset(presetBtn.dataset.sliPreset); return; }
      const customStepBtn = e.target.closest("[data-sli-next-custom]");
      if (customStepBtn) { dialogStep = 1; renderDialog(); return; }
      const setBtn = e.target.closest("[data-sli-set]");
      if (setBtn) {
        const k = setBtn.dataset.sliKey;
        const v = setBtn.dataset.sliSet;
        setField(k, v);
        if (k === "zugang" && (v === "hoeren" || v === "beides")) {
          vorlesen(DS1_BEISPIEL.text[state.sprache] || DS1_BEISPIEL.text.leicht);
        }
        return;
      }
      const stepResetBtn = e.target.closest("[data-sli-step-reset]");
      if (stepResetBtn) {
        const k = stepResetBtn.dataset.sliStepReset;
        if (k && k in DEFAULTS) setField(k, DEFAULTS[k]);
        return;
      }
      const navBtn = e.target.closest("[data-sli-nav]");
      if (navBtn) {
        if (navBtn.dataset.sliNav === "prev" && dialogStep > 0) dialogStep -= 1;
        if (navBtn.dataset.sliNav === "next" && dialogStep < DIALOG_STEPS.length - 1) dialogStep += 1;
        beispielAntwortText = "";
        renderDialog();
        dialogEl.querySelector(".sli-group-title")?.focus();
        return;
      }
      const gotoBtn = e.target.closest("[data-sli-goto]");
      if (gotoBtn) {
        const idx = Number(gotoBtn.dataset.sliGoto);
        if (Number.isInteger(idx) && idx >= 0 && idx < DIALOG_STEPS.length) {
          dialogStep = idx;
          dialogShowAll = false;
          beispielAntwortText = "";
          renderDialog();
          dialogEl.querySelector(".sli-group-title")?.focus();
        }
        return;
      }
      const viewToggleBtn = e.target.closest("[data-sli-view-toggle]");
      if (viewToggleBtn) {
        dialogShowAll = !dialogShowAll;
        beispielAntwortText = "";
        renderDialog();
        dialogEl.querySelector(".sli-group-title")?.focus();
        return;
      }
      const exChip = e.target.closest("[data-sli-example-choice]");
      if (exChip) {
        const label = exChip.textContent.trim();
        const key = "ex:" + exChip.dataset.sliExampleChoice;
        if (!pruefeZweiTap(key, label)) {
          beispielAntwortText = "Vorgemerkt: „" + label + "“. Tippe noch einmal zum Auswählen.";
          renderDialog();
          return;
        }
        beispielAntwortText = "Im Beispiel gewählt: „" + label + "“. Das ist nur eine Vorschau.";
        announce(beispielAntwortText);
        renderDialog();
        return;
      }
      const exReadBtn = e.target.closest("[data-sli-example-read]");
      if (exReadBtn) {
        vorlesen(DS1_BEISPIEL.text[state.sprache] || DS1_BEISPIEL.text.leicht, { force: true });
        return;
      }
      const motionPreviewBtn = e.target.closest("[data-sli-motion-preview]");
      if (motionPreviewBtn) {
        spieleBewegungsVorschau(motionPreviewBtn);
        return;
      }
      const resetAllBtn = e.target.closest("[data-sli-reset-all]");
      if (resetAllBtn && window.SoLerneIch) {
        window.SoLerneIch.reset();
        return;
      }
      const closeBtn = e.target.closest("[data-sli-close]");
      if (closeBtn) { dialogEl.close(); return; }
      const settingsLink = e.target.closest("[data-sli-settings-link]");
      if (settingsLink) {
        const details = document.getElementById("weitere-einstellungen");
        if (details) details.open = true;
        dialogEl.close();
        return;
      }
      const readBtn = e.target.closest("[data-sli-read]");
      if (readBtn) {
        const steps = dialogShowAll ? DIALOG_STEPS : [DIALOG_STEPS[dialogStep]];
        const auswahl = dialogEl.querySelector(".sli-umgebung");
        const hilfen = auswahl.open
          ? ["Wie möchtest du üben?", ...Object.values(VOREINSTELLUNGEN).map(p => p.knopf + " " + p.beschreibung)]
          : [auswahl.querySelector("summary").textContent.trim()];
        const text = steps.map(({ titel, optionen }) => [titel, ...optionen.map(([, label]) => label)].join(" "));
        vorlesen([...hilfen, ...text].join(" "), { force: true });
      }
    });
    dialogEl.addEventListener("change", (e) => {
      if (e.target.matches("[data-sli-check]")) {
        setField(e.target.dataset.sliCheck, e.target.checked, true);
      }
    });
    document.body.appendChild(dialogEl);
    return dialogEl;
  }

  /* D6/K5 (v72): Ein Wert, den die Person hier noch nicht selbst gewählt hat,
     trägt unter seiner Gruppe die Zeile „Voreinstellung: …“. Der Knopf verweist
     mit aria-describedby darauf, sein Name bleibt sein sichtbarer Text. Gelesen
     wird nur state.nutzerFelder; es wird nichts zusätzlich gespeichert. */
  function voreinstellungZeile(id, label) {
    return `<p class="sli-voreinstellung" id="${id}">Voreinstellung: ${label}</p>`;
  }

  function selbstGewaehlt(key) {
    return Boolean(state.nutzerFelder && state.nutzerFelder[key] === true);
  }

  function umgebungVoreinstellung(ort) {
    const p = VOREINSTELLUNGEN[state.voreinstellung];
    if (!p || selbstGewaehlt("voreinstellung")) return null;
    return { id: `sli-vor-${ort}-voreinstellung`, label: p.knopf };
  }

  function btnRow(key, options, ort) {
    const aktiv = options.find((o) => state[key] === o.val);
    const vorId = `sli-vor-${ort || "dialog"}-${key}`;
    const istVor = Boolean(aktiv) && !selbstGewaehlt(key);
    return `<div class="sli-btn-row" role="group">${options.map((o) =>
      `<button type="button" class="sli-btn-inline" data-sli-key="${key}" data-sli-set="${o.val}" aria-pressed="${state[key] === o.val}"${istVor && o === aktiv ? ` aria-describedby="${vorId}"` : ""}>${o.label}</button>`
    ).join("")}</div>${istVor ? voreinstellungZeile(vorId, aktiv.label) : ""}`;
  }

  const BEWEGUNG_TITEL = {
    leicht: "Wie soll sich die Seite bewegen?",
    einfach: "Wie schnell sollen sich Übergänge bewegen?",
    alltag: "Übergangsgeschwindigkeit wählen"
  };

  const BEWEGUNG_VORSCHAU_TEXT = {
    leicht: {
      probieren: "Probiere es aus.",
      zurueck: "Zurück zur Kachel",
      offen: "Kachel öffnet sich",
      zu: "Zurück auf der Kachel",
      ruhig: "Direkter Wechsel ohne Bewegung.",
      orientHin: "Du kannst Themen entdecken und Dinge ausprobieren.",
      orientRueck: "Du kommst zurück zur Auswahl."
    },
    einfach: {
      probieren: "Probiere es aus.",
      zurueck: "Zurück zur Kachel",
      offen: "Bereich geöffnet",
      zu: "Zurück zur Kachel",
      ruhig: "Wechsel ohne Bewegung.",
      orientHin: "Entdecke Themen rund um Handy und Internet und probiere Übungen aus.",
      orientRueck: "Du gehst zurück zur vorherigen Auswahl."
    },
    alltag: {
      probieren: "Probiere es aus.",
      zurueck: "Zurück zur Kachel",
      offen: "Zielbereich geöffnet",
      zu: "Ausgangskachel wiederhergestellt",
      ruhig: "Direkter Wechsel (0 ms).",
      orientHin: "Themen rund um Smartphone und Internet entdecken und direkt ausprobieren.",
      orientRueck: "Rückkehr zur vorherigen Auswahlansicht."
    }
  };

  let vorschauOffen = false;
  let vorschauAnims = [];

  function stoppeVorschauAnims(box) {
    vorschauAnims.forEach(a => { try { a.cancel(); } catch {} });
    vorschauAnims = [];
    box?.querySelectorAll(".sli-motion-expand").forEach(n => n.remove());
  }

  function spieleBewegungsVorschau(btn) {
    const box = btn?.closest(".sli-motion-preview");
    if (!box) return;
    const buehne = box.querySelector(".sli-motion-stage");
    const umgebung = box.querySelector(".sli-motion-tiles");
    const kachel = box.querySelector(".sli-motion-tile");
    const ziel = box.querySelector(".sli-motion-target");
    const zielKopf = box.querySelector(".sli-motion-target-head");
    const zielInhalt = box.querySelector(".sli-motion-target-body");
    const status = box.querySelector(".sli-motion-status");
    const txt = BEWEGUNG_VORSCHAU_TEXT[state.sprache] || BEWEGUNG_VORSCHAU_TEXT.leicht;
    const reduziert = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dauer = reduziert ? 0 : (BEWEGUNG_DAUER[state.bewegung] ?? 240);
    const easing = "cubic-bezier(0.42, 0, 0.58, 1)";

    stoppeVorschauAnims(box);

    const kachelRect = kachel ? kachel.getBoundingClientRect() : null;
    const buehneRect = buehne ? buehne.getBoundingClientRect() : null;

    vorschauOffen = !vorschauOffen;
    buehne.classList.toggle("is-open", vorschauOffen);
    btn.textContent = vorschauOffen ? txt.zurueck : txt.probieren;
    if (status) {
      status.textContent = dauer === 0
        ? txt.ruhig
        : `${vorschauOffen ? txt.offen : txt.zu} (${(dauer / 1000).toLocaleString("de-DE")} Sekunden)`;
    }

    if (dauer <= 0 || !buehne || !buehneRect || !kachelRect || typeof buehne.animate !== "function") return;

    const zielRect = zielKopf ? zielKopf.getBoundingClientRect() : ziel.getBoundingClientRect();
    const backRect = kachel ? kachel.getBoundingClientRect() : kachelRect;
    const vonR = vorschauOffen ? kachelRect : zielRect;
    const nachR = vorschauOffen ? zielRect : backRect;

    /* 0–31 % Entfalten, 31–69 % vollständiger Stillstand + Orientierungstext, 69–100 % Zusammenführen */
    const expand = document.createElement("div");
    expand.className = "sli-motion-expand";
    expand.setAttribute("aria-hidden", "true");
    const imgSrc = kachel?.querySelector("img")?.getAttribute("src") || "";
    const orientText = vorschauOffen ? txt.orientHin : txt.orientRueck;
    expand.innerHTML = `<span class="sli-motion-expand-kopf">${imgSrc ? `<img src="${imgSrc}" alt="" width="28" height="28">` : ""}<span>Themen</span></span><span class="sli-motion-expand-text">${orientText}</span>`;
    buehne.appendChild(expand);

    const zuT = (r) => {
      const sx = Math.max(0.25, r.width / Math.max(1, buehneRect.width));
      const sy = Math.max(0.22, r.height / Math.max(1, buehneRect.height));
      const dx = (r.left + r.width / 2) - (buehneRect.left + buehneRect.width / 2);
      const dy = (r.top + r.height / 2) - (buehneRect.top + buehneRect.height / 2);
      return `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
    };

    const expandAnim = expand.animate([
      { transform: zuT(vonR), opacity: 0.96, borderRadius: "14px", easing },
      { offset: 0.310, transform: "translate(0px, 0px) scale(1, 1)", opacity: 0.99, borderRadius: "16px", easing: "linear" },
      { offset: 0.690, transform: "translate(0px, 0px) scale(1, 1)", opacity: 0.99, borderRadius: "16px", easing },
      { offset: 0.890, transform: zuT(nachR), opacity: 0.92, borderRadius: "12px", easing },
      { transform: zuT(nachR), opacity: 0, borderRadius: "12px" }
    ], { duration: dauer, fill: "forwards" });
    expandAnim.addEventListener("finish", () => { if (expand.isConnected) expand.remove(); }, { once: true });
    expandAnim.addEventListener("cancel", () => { if (expand.isConnected) expand.remove(); }, { once: true });
    vorschauAnims.push(expandAnim);

    const expText = expand.querySelector(".sli-motion-expand-text");
    if (expText) {
      vorschauAnims.push(expText.animate([
        { opacity: 0 },
        { offset: 0.310, opacity: 0, easing },
        { offset: 0.414, opacity: 1, easing: "linear" },
        { offset: 0.690, opacity: 1, easing },
        { offset: 0.770, opacity: 0 },
        { opacity: 0 }
      ], { duration: dauer, fill: "forwards" }));
    }

    if (vorschauOffen && zielKopf && zielInhalt) {
      vorschauAnims.push(zielKopf.animate([
        { opacity: 0 }, { offset: 0.85, opacity: 0, easing }, { offset: 0.96, opacity: 1 }, { opacity: 1 }
      ], { duration: dauer }));
      vorschauAnims.push(zielInhalt.animate([
        { opacity: 0, transform: "translateY(8px)" },
        { offset: 0.74, opacity: 0, transform: "translateY(8px)", easing },
        { opacity: 1, transform: "none" }
      ], { duration: dauer }));
    } else if (!vorschauOffen && umgebung) {
      vorschauAnims.push(umgebung.animate([
        { opacity: 0 }, { offset: 0.76, opacity: 0, easing }, { opacity: 1 }
      ], { duration: dauer }));
    }
  }

  function renderBewegungsVorschau(basis) {
    vorschauOffen = false;
    const txt = BEWEGUNG_VORSCHAU_TEXT[state.sprache] || BEWEGUNG_VORSCHAU_TEXT.leicht;
    const dauer = BEWEGUNG_DAUER[state.bewegung] ?? 240;
    const sek = dauer === 0 ? "0 Sekunden" : `${(dauer / 1000).toLocaleString("de-DE")} Sekunden`;
    return `
      <div class="sli-motion-preview" data-motion-preview="${state.bewegung}">
        <div class="sli-motion-stage" aria-live="polite">
          <div class="sli-motion-tiles">
            <div class="sli-motion-tile">
              <img src="${basis}assets/pictograms/themen.svg" alt="" width="28" height="28" aria-hidden="true">
              <span>Themen</span>
            </div>
            <div class="sli-motion-tile-muted" aria-hidden="true">
              <span>Hilfe</span>
            </div>
          </div>
          <div class="sli-motion-target">
            <div class="sli-motion-target-head">
              <img src="${basis}assets/pictograms/themen.svg" alt="" width="24" height="24" aria-hidden="true">
              <strong>Themen – Zielbereich</strong>
            </div>
            <p class="sli-motion-target-body">Hier lernst du Schritt für Schritt.</p>
          </div>
        </div>
        <div class="sli-motion-actions">
          <button type="button" class="sli-btn-inline" data-sli-motion-preview="1">${txt.probieren}</button>
          <span class="sli-motion-status" role="status">${sek}</span>
        </div>
      </div>`;
  }

  const DIALOG_STEPS = [
    { kurz: "1. Sprache", titel: "Welche Sprache willst du?", feld: "sprache",
      optionen: [["leicht", "Leichte Sprache"], ["einfach", "Einfache Sprache"], ["alltag", "Alltagssprache"]] },
    { kurz: "2. Lesen und Hören", titel: "Wie willst du lernen?", feld: "zugang",
      optionen: [["lesen", "Ich lese."], ["hoeren", "Ich höre zu."], ["beides", "Ich lese und höre."]] },
    { kurz: "3. Schrift", titel: "Wie groß soll die Schrift sein?", feld: "schrift",
      optionen: [["normal", "Normal"], ["gross", "Groß"], ["sehr-gross", "Sehr groß"]] },
    { kurz: "4. Antworten", titel: "Wie viele Antworten willst du sehen?", feld: "menge",
      optionen: [["wenig", "Weniger."], ["mehr", "Alle."]] },
    { kurz: "5. Mit wem", titel: "Mit wem lernst du heute?", feld: "lernform",
      optionen: [["allein", "Allein."], ["gemeinsam", "Gemeinsam lernen."], ["unterstuetzung", "Mit Unterstützung."]] },
    { kurz: "6. Bewegung", titel: "Wie soll sich die Seite bewegen?", feld: "bewegung",
      optionen: [
        ["standard", "Standard"],
        ["ruhig", "Ohne Bewegung"],
        ["schneller", "Etwas schneller"],
        ["sanft", "Sanft"],
        ["langsam", "Langsam"],
        ["sehr-langsam", "Sehr langsam"]
      ] }
  ];

  function renderSingleStep(idx, basis = "") {
    const step = DIALOG_STEPS[idx];
    const titel = step.feld === "bewegung" ? (BEWEGUNG_TITEL[state.sprache] || step.titel) : step.titel;
    return `
      <section class="sli-group">
        <h3 class="sli-group-title" tabindex="-1">${titel}</h3>
        ${btnRow(step.feld, step.optionen.map(([val, label]) => ({ val, label })))}
        ${step.feld === "bewegung" ? renderBewegungsVorschau(basis) : ""}
      </section>`;
  }

  function renderLernumgebung(offen) {
    const vorUmgebung = umgebungVoreinstellung("dialog");
    const aktuell = VOREINSTELLUNGEN[state.voreinstellung]?.knopf;
    return `<details class="sli-umgebung"${offen ? " open" : ""}>
      <summary>Hilfen beim Üben${aktuell ? `: ${aktuell}` : ""}</summary>
      <div class="sli-more-body">
        <div class="sli-preset-grid">
          ${Object.values(VOREINSTELLUNGEN).map((p) => `
            <button type="button" class="sli-btn" data-sli-preset="${p.id}" aria-pressed="${state.voreinstellung === p.id}"${vorUmgebung && state.voreinstellung === p.id ? ` aria-describedby="${vorUmgebung.id}"` : ""}>
              <span><strong>${p.knopf}</strong></span>
              <span style="font-size:0.9rem;font-weight:400;">${p.beschreibung}</span>
            </button>
          `).join("")}
        </div>
        ${vorUmgebung ? voreinstellungZeile(vorUmgebung.id, vorUmgebung.label) : ""}
      </div>
    </details>`;
  }

  function renderWeitereEinstellungen(offen, basis) {
    return `<details class="sli-more-details"${offen ? " open" : ""}>
      <summary>Mehr Einstellungen</summary>
      <div class="sli-more-body">
        <nav class="sli-step-bar" aria-label="Schritte in So lerne ich">${DIALOG_STEPS.map((s, i) =>
          `<button type="button" class="sli-step-pill" data-sli-goto="${i}"${!dialogShowAll && dialogStep === i ? ' aria-current="step"' : ""}>${s.kurz}</button>`
        ).join("")}</nav>
        <button type="button" class="sli-btn-inline" data-sli-view-toggle="1">${dialogShowAll ? "Schritt für Schritt" : "Alle Punkte zeigen"}</button>
        <a class="sli-btn-inline" data-sli-settings-link href="${basis}index.html#einstellungen">Alle Einstellungen</a>
        <h3 class="sli-group-title">Hell oder Dunkel?</h3>
        ${btnRow("thema", [
          { val: "light", label: "Hell" },
          { val: "dark", label: "Dunkel" }
        ])}
          <div class="sli-mehr" style="margin-top:12px;">
            <div class="sli-check-wrap">
              <label class="sli-check">
                <input type="checkbox" data-sli-check="zweiTap" ${state.zweiTap || state.zugang === "hoeren" ? "checked" : ""}>
                <span>Erst hören. Dann wählen.</span>
              </label>
              <p class="sli-check-desc">Du tippst einmal: Du hörst die Antwort. Du tippst noch einmal: Du nimmst die Antwort.</p>
            </div>
            <div class="sli-check-wrap">
              <label class="sli-check">
                <input type="checkbox" data-sli-check="screenreader" ${state.screenreader ? "checked" : ""}>
                <span>Ich nutze ein Vorlese-Programm.</span>
              </label>
              <p class="sli-check-desc">Dann liest die App nicht zusätzlich vor.</p>
            </div>
            <div class="sli-check-wrap">
              <label class="sli-check">
                <input type="checkbox" data-sli-check="satzProSeite" ${state.satzProSeite ? "checked" : ""}>
                <span>Ein Satz pro Seite.</span>
              </label>
              <p class="sli-check-desc">Im Handy steht auf jeder Seite ein Satz.</p>
            </div>
          </div>
        <button type="button" class="sli-btn-inline" data-sli-reset-all="1">Alles wieder wie am Anfang</button>
      </div>
    </details>`;
  }

  function renderStepNavigation() {
    return `
      <div class="sli-dialog-foot">
        <button type="button" class="sli-btn-inline" data-sli-nav="prev" ${dialogStep === 0 ? "disabled" : ""}>← Zurück</button>
        ${dialogStep < DIALOG_STEPS.length - 1
          ? `<button type="button" class="sli-btn-inline" data-sli-nav="next">Weiter →</button>`
          : `<button type="button" class="sli-close" data-sli-close="1">Fertig</button>`}
        <span class="sli-step-meta">Schritt ${dialogStep + 1} von ${DIALOG_STEPS.length}</span>
      </div>`;
  }

  function renderBeispiel() {
    const text = DS1_BEISPIEL.text[state.sprache] || DS1_BEISPIEL.text.leicht;
    const hinweis = DS1_BEISPIEL.lernformHinweis[state.lernform] || "";
    const antworten = state.menge === "wenig"
      ? [DS1_BEISPIEL.antworten[0], DS1_BEISPIEL.antworten[2]]
      : DS1_BEISPIEL.antworten;
    const audioAktiv = state.zugang === "hoeren" || state.zugang === "beides";
    return `
      <section class="sli-example" data-example-scale="${state.schrift}" aria-label="So sieht es dann aus">
        <div class="sli-example-head">
          <p class="sli-example-title">Beispiel</p>
          <button type="button" class="sli-btn-inline" data-sli-example-read="1">${audioAktiv ? "Beispiel anhören" : "Beispiel vorlesen"}</button>
        </div>
        <p style="margin:0 0 6px;"><strong>${text}</strong></p>
        ${hinweis ? `<p style="margin:0;color:var(--at-ink-soft, #2C4345);">${hinweis}</p>` : ""}
        <div class="sli-example-choices" role="group" aria-label="Antworten im Beispiel">
          ${antworten.map((a) => `<button type="button" class="sli-example-chip${state.zweiTapWahl === "ex:" + a.id ? " sli-two-tap-pending" : ""}" data-sli-example-choice="${a.id}">${a.label}</button>`).join("")}
        </div>
        ${beispielAntwortText ? `<p class="sli-example-caption" role="status">${beispielAntwortText}</p>` : `<p class="sli-example-caption">So sieht es dann aus.</p>`}
      </section>
    `;
  }

  function renderDialog() {
    const dlg = ensureDialog();
    const detailsOffen = dlg.open && dlg.querySelector(".sli-more-details")?.open;
    const umgebungOffen = dlg.open ? dlg.querySelector(".sli-umgebung")?.open : lastTrigger?.dataset.sliUmgebung === "true";
    const akt = dlg.open && dlg.contains(document.activeElement) ? document.activeElement : null;
    let focusSel = "";
    if (akt && akt.dataset) {
      if (akt.dataset.sliPreset) focusSel = `[data-sli-preset="${akt.dataset.sliPreset}"]`;
      else if (akt.dataset.sliKey && akt.dataset.sliSet) focusSel = `[data-sli-key="${akt.dataset.sliKey}"][data-sli-set="${akt.dataset.sliSet}"]`;
      else if (akt.dataset.sliCheck) focusSel = `[data-sli-check="${akt.dataset.sliCheck}"]`;
      else if (akt.dataset.sliResetAll) focusSel = `[data-sli-reset-all]`;
      else if (akt.dataset.sliGoto) focusSel = `[data-sli-goto="${akt.dataset.sliGoto}"]`;
      else if (akt.dataset.sliViewToggle) focusSel = `[data-sli-view-toggle]`;
      else if (akt.dataset.sliExampleChoice) focusSel = `[data-sli-example-choice="${akt.dataset.sliExampleChoice}"]`;
    }
    const basis = (typeof window !== "undefined" && (window.location.pathname.includes("/lernhandy/") || window.location.pathname.includes("/lernkreis/") || window.location.pathname.includes("/praxis/") || window.location.pathname.includes("/material/"))) ? "../" : "";
    dlg.innerHTML = `
      <div class="sli-dialog-head">
        <h2 id="sli-dialog-title" style="margin:0;">So lerne ich</h2>
        <div class="sli-dialog-actions">
          <button type="button" class="sli-btn-inline" data-sli-read="1">Vorlesen</button>
          <button type="button" class="sli-close" data-sli-close="1">Schließen</button>
        </div>
      </div>

      ${renderLernumgebung(umgebungOffen)}
      ${dialogShowAll ? DIALOG_STEPS.map((_, i) => renderSingleStep(i, basis)).join("") : renderSingleStep(dialogStep, basis)}
      ${renderBeispiel()}
      ${dialogShowAll ? "" : renderStepNavigation()}
      ${renderWeitereEinstellungen(detailsOffen, basis)}
    `;
    if (focusSel) {
      const target = dlg.querySelector(focusSel);
      if (target && typeof target.focus === "function") target.focus({ preventScroll: true });
    }
  }

  function merkeAusloeserSelektor(el) {
    if (!el || typeof el !== "object") return "";
    if (el.id) return "#" + (typeof CSS !== "undefined" && typeof CSS.escape === "function" ? CSS.escape(el.id) : el.id);
    if (el.classList?.contains("at-werkzeug--sli")) return "#content .tool-row .at-werkzeug--sli, .tool-row .at-werkzeug--sli";
    if (el.classList?.contains("thema-lernumgebung")) return "#content .thema-lernumgebung";
    if (el.dataset?.sliOpen) return "[data-sli-open]";
    return "";
  }

  function oeffnen(triggerEl) {
    profilPruefen();
    lastTrigger = triggerEl || document.activeElement;
    lastTriggerSelector = merkeAusloeserSelektor(lastTrigger);
    dialogStep = 0;
    dialogShowAll = false;
    beispielAntwortText = "";
    renderDialog();
    if (!dialogEl.open) dialogEl.showModal();
    if (triggerEl?.dataset.sliUmgebung === "true") dialogEl.querySelector(".sli-umgebung summary")?.focus();
    if (triggerEl?.dataset.sliSprache === "true") dialogEl.querySelector('[data-sli-key="sprache"][aria-pressed="true"]')?.focus();
  }

  function renderStartfrageHtml() {
    if (!state.startfrageOffen) return "";
    const vorUmgebung = umgebungVoreinstellung("start");
    return `
      <section class="sli-start-banner" aria-label="Startfrage">
        <div class="sli-start-head">
          <h2 class="sli-start-title">Wie willst du anfangen?</h2>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="sli-btn-inline" data-sli-start-read="1">Vorlesen</button>
            <button type="button" class="sli-btn-inline" data-sli-skip="1">Überspringen</button>
          </div>
        </div>
        <div class="sli-preset-grid">
          ${Object.values(VOREINSTELLUNGEN).map((p) => `
            <button type="button" class="sli-btn" data-sli-start-preset="${p.id}" aria-pressed="${state.voreinstellung === p.id}"${vorUmgebung && state.voreinstellung === p.id ? ` aria-describedby="${vorUmgebung.id}"` : ""}>
              <span><strong>${p.knopf}</strong></span>
            </button>
          `).join("")}
          <button type="button" class="sli-btn" data-sli-self="1" aria-pressed="${state.selbstEinstellen}">
            <span><strong>Ich stelle selbst ein.</strong></span>
          </button>
        </div>
        ${vorUmgebung ? voreinstellungZeile(vorUmgebung.id, vorUmgebung.label) : ""}
        ${state.selbstEinstellen ? `
          <div class="sli-group">
            <p class="sli-group-title">Wie willst du lernen?</p>
            ${btnRow("zugang", [
              { val: "lesen", label: "Ich lese." },
              { val: "hoeren", label: "Ich höre zu." },
              { val: "beides", label: "Ich lese und höre." }
            ], "start")}
            <p class="sli-group-title" style="margin-top:10px;">Wie viele Antworten willst du sehen?</p>
            ${btnRow("menge", [
              { val: "wenig", label: "Weniger." },
              { val: "mehr", label: "Alle." }
            ], "start")}
            <p class="sli-group-title" style="margin-top:10px;">Mit wem lernst du heute?</p>
            ${btnRow("lernform", [
              { val: "allein", label: "Allein." },
              { val: "gemeinsam", label: "Gemeinsam lernen." },
              { val: "unterstuetzung", label: "Mit Unterstützung." }
            ], "start")}
          </div>
        ` : ""}
        <p style="margin:8px 0 0;">Du kannst das immer ändern.</p>
      </section>
    `;
  }

  // Flüchtigen Tab-Zustand aus dem Profil-Kern übernehmen
  loadTabState();
  geladenFuer = bindungsKennung();
  /* V207-S (V206S-01): Ein schon gesperrter Tab startet neutral. Sperren aus
     anderen Tabs und die Rückkehr aus dem Seitenspeicher wirken sofort, ohne
     dass die Seite selbst nachfragen muss. */
  if (geladenFuer.endsWith("|gesperrt")) zustandAusTab();
  if (typeof window !== "undefined") {
    try { window.PK?.beiAenderung?.(() => profilPruefen()); } catch (e) { /* ohne Kern nichts zu tun */ }
    window.addEventListener("pageshow", () => profilPruefen());
  }

  // Explizite URL-Parameter lesen (optional, z. B. für direkte Bereichs-Links)
  const params = (typeof URLSearchParams === "function" && window.location)
    ? new URLSearchParams(window.location.search || "")
    : null;
  if (params) {
    if (params.get("env") && VOREINSTELLUNGEN[params.get("env")]) applyPreset(params.get("env"));
    if (params.get("mode") && ["allein", "gemeinsam", "unterstuetzung"].includes(params.get("mode"))) state.lernform = params.get("mode");
    const rawLang = params.get("lang") || params.get("stufe");
    const normLang = rawLang === "standard" ? "alltag" : rawLang;
    if (normLang && ["leicht", "einfach", "alltag"].includes(normLang)) {
      state.sprache = normLang;
      state.nutzerFelder = Object.assign({}, state.nutzerFelder, { sprache: true });
    }
    if (params.get("theme") && ["light", "dark"].includes(params.get("theme"))) {
      state.thema = params.get("theme");
      state.nutzerFelder = Object.assign({}, state.nutzerFelder, { thema: true });
    }
    if (params.get("zugang") && ["lesen", "hoeren", "beides"].includes(params.get("zugang"))) state.zugang = params.get("zugang");
    if (params.get("schrift") && ["normal", "gross", "sehr-gross"].includes(params.get("schrift"))) {
      state.schrift = params.get("schrift");
      state.nutzerFelder = Object.assign({}, state.nutzerFelder, { schrift: true });
    }
    if (params.get("menge") && ["wenig", "mehr"].includes(params.get("menge"))) state.menge = params.get("menge");
    if (params.get("bewegung") && ["standard", "ruhig", "normal", "schneller", "sanft", "langsam", "sehr-langsam", "off", "on"].includes(params.get("bewegung"))) {
      state.bewegung = normBewegung(params.get("bewegung"));
      state.nutzerFelder = Object.assign({}, state.nutzerFelder, { bewegung: true });
    }
    if (params.get("sr") === "1") state.screenreader = true;
    if (params.get("startfrage") === "1") state.startfrageOffen = true;
  }
  applyRootAttributes();
  saveTabState();

  window.SoLerneIch = {
    VOREINSTELLUNGEN,
    BEWEGUNG_DAUER,
    getState,
    setField,
    applyPreset,
    oeffnen,
    vorlesen,
    stoppVorlesen,
    pruefeZweiTap,
    renderStartfrageHtml,
    setStartFokus: function (id) {
      profilPruefen();
      state.startFokus = (typeof id === "string" && /^[a-z0-9_-]{1,40}$/i.test(id)) ? id : "";
      saveTabState();
    },
    consumeStartFokus: function () {
      profilPruefen();
      const id = state.startFokus || "";
      if (id) {
        state.startFokus = "";
        saveTabState();
      }
      return id;
    },
    leereMeinLernweg: function () {
      profilPruefen();
      state.meinLernweg = leeresMeinLernweg(null);
      saveTabState();
    },
    getMeinLernweg: function () {
      profilPruefen();
      const kontext = ermittleProfilKontextFuerSli();
      if (kontext.status === "gesperrt") {
        return leeresMeinLernweg(null);
      }
      if (kontext.status === "unklar" || !state.meinLernweg || state.meinLernweg.profilToken !== kontext.token) {
        state.meinLernweg = leeresMeinLernweg(kontext.token);
        saveTabState();
      } else if (kontext.widerrufTs > 0 && Array.isArray(state.meinLernweg.ausprobiert)) {
        const vorher = state.meinLernweg.ausprobiert.length;
        const gefiltert = filtereAusprobiertNachWiderruf(state.meinLernweg.ausprobiert, kontext.widerrufTs);
        if (gefiltert.length !== vorher) {
          state.meinLernweg = Object.assign({}, state.meinLernweg, { ausprobiert: gefiltert });
          saveTabState();
        }
      }
      const ml = state.meinLernweg;
      return {
        profilToken: ml.profilToken || null,
        companion: ml.companion || "beide",
        goals: Array.isArray(ml.goals) ? ml.goals.slice() : [],
        checked: Object.assign({}, ml.checked || {}),
        custom: Array.isArray(ml.custom) ? ml.custom.slice() : [],
        ausprobiert: Array.isArray(ml.ausprobiert) ? ml.ausprobiert.map((a) => Object.assign({}, a)) : []
      };
    },
    setMeinLernweg: function (patch) {
      profilPruefen();
      if (!patch || typeof patch !== "object") return;
      const kontext = ermittleProfilKontextFuerSli();
      if (kontext.status === "gesperrt") {
        return;
      }
      if (kontext.status === "unklar") {
        state.meinLernweg = leeresMeinLernweg(null);
        saveTabState();
        return;
      }
      const basis = (state.meinLernweg && state.meinLernweg.profilToken === kontext.token)
        ? state.meinLernweg
        : leeresMeinLernweg(kontext.token);
      const next = Object.assign({}, basis, patch, { profilToken: kontext.token });
      next.ausprobiert = filtereAusprobiertNachWiderruf(next.ausprobiert, kontext.widerrufTs);
      state.meinLernweg = next;
      saveTabState();
    },
    markAusprobiert: function (id, titel, href) {
      profilPruefen();
      if (!id || !titel) return;
      const kontext = ermittleProfilKontextFuerSli();
      if (kontext.status === "gesperrt") {
        return;
      }
      if (kontext.status === "unklar") {
        state.meinLernweg = leeresMeinLernweg(null);
        saveTabState();
        return;
      }
      const basis = (state.meinLernweg && state.meinLernweg.profilToken === kontext.token)
        ? state.meinLernweg
        : leeresMeinLernweg(kontext.token);
      const list = filtereAusprobiertNachWiderruf(basis.ausprobiert, kontext.widerrufTs);
      const cleanHref = typeof href === "string" ? href : "";
      const idx = list.findIndex((item) => item.id === id);
      const entry = { id: String(id), titel: String(titel), href: cleanHref, ts: Date.now() };
      if (idx >= 0) list[idx] = entry;
      else list.unshift(entry);
      state.meinLernweg = Object.assign({}, basis, { profilToken: kontext.token, ausprobiert: list.slice(0, 20) });
      saveTabState();
    },
    reset: function () {
      profilPruefen();
      state.voreinstellung = "unterstuetzt";
      state.sprache = "leicht";
      state.zugang = "beides";
      state.schrift = "normal";
      state.menge = "mehr";
      state.lernform = "allein";
      state.bewegung = "sehr-langsam";
      state.thema = (typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
      state.vorbild = "wunsch";
      state.tippSichtbar = false;
      state.screenreader = false;
      state.zweiTap = false;
      state.satzProSeite = false;
      state.zweiTapWahl = null;
      state.startFokus = "";
      state.meinLernweg = { companion: "beide", goals: [], checked: {}, custom: [], ausprobiert: [] };
      state.nutzerFelder = {};
      if (typeof document !== "undefined" && document.documentElement.style.fontSize) {
        document.documentElement.style.fontSize = "";
      }
      notify(PERSIST_KEYS);
      if (dialogEl && dialogEl.open) renderDialog();
    },
    /* V205-S: Zustand nach Profilwechsel oder Sperre aus dem Tab übernehmen,
       ohne Rückmeldung an die App (kein Zurückschreiben). Ein offener Dialog
       wird mit `schliessen` geschlossen. */
    uebernehmeTab: function ({ schliessen = false } = {}) {
      zustandAusTab();
      if (schliessen && dialogEl && dialogEl.open) dialogEl.close();
    },
    onChange: function (fn) {
      listeners.add(fn);
      return function () { listeners.delete(fn); };
    }
  };
})();
