// Prices in reais for who is in Brazil, in dollars for everybody else. The
// country is known by the computer's time zone, as in lang.js: nothing is sent
// anywhere. The amounts are in the pages: data-brl. Loaded in <head>.
(() => {
  const BR = "Araguaina Bahia Belem Boa_Vista Campo_Grande Cuiaba Eirunepe Fortaleza Maceio Manaus Noronha Porto_Acre Porto_Velho Recife Rio_Branco Santarem Sao_Paulo";
  let zone = "";
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (_) { /* unknown */ }
  const own = (navigator.language || "").toLowerCase();
  const known = zone && !/^(UTC|GMT|Etc\/)/.test(zone);
  const brazil = known ? zone.startsWith("Brazil/") || (/^America\//.test(zone) && BR.split(" ").includes(zone.split("/").pop())) : own === "pt-br";
  if (!brazil) return;
  const html = document.documentElement;
  html.dataset.currency = "BRL";
  document.addEventListener("DOMContentLoaded", () => {
    for (const e of document.querySelectorAll("span[data-brl]")) e.textContent = (html.lang === "en" ? "R$" : "R$\u00a0") + e.dataset.brl;
  });
})();
