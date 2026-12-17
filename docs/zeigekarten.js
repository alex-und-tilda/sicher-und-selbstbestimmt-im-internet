/* O7: Vor Ort zeigen. Die Zustände der Karten liegen nur in ihrem HTML. */
(() => {
  const karten = [
    ["help", "Das war schwer."],
    ["message", "Das kenne ich anders."]
  ];

  function html(bildpfad) {
    return `<details class="zeigekarten">
      <summary>Zeigekarten öffnen</summary>
      ${karten.map(([zeichen, text]) => `<details name="o7-karte">
        <summary>${text}</summary>
        <p class="zeigekarte" data-read-step><img src="${bildpfad}${zeichen}.svg" alt="" aria-hidden="true" width="48" height="48"><strong>${text}</strong></p>
      </details>`).join("")}
    </details>`;
  }

  function schliessen(umgebung) {
    umgebung.querySelectorAll(".zeigekarten [open], .zeigekarten[open]").forEach(karte => { karte.open = false; });
  }

  window.Zeigekarten = { html, schliessen };
})();
