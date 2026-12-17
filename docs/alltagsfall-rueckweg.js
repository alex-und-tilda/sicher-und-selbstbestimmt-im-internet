document.querySelector(".druck-wege").addEventListener("click", async (event) => {
  const link = event.target.closest("a[href]");
  if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey || !window.PK?.istErlaubterUebergang(link.href)) return;
  event.preventDefault();
  try {
    await window.PK.bereit;
    await window.PK.navigationVorbereiten(link.href);
  } finally {
    window.location.assign(link.href);
  }
});
