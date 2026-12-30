// Opens the site in the visitor's language: the browser's, or the one of the
// country (known by the computer's time zone: nothing is sent anywhere).
// The choice made in the menu wins from then on. Loaded in <head>.
(() => {
  const PT = "Araguaina Bahia Belem Boa_Vista Campo_Grande Cuiaba Eirunepe Fortaleza Maceio Manaus Noronha Porto_Acre Porto_Velho Recife Rio_Branco Santarem Sao_Paulo Lisbon Madeira Azores Luanda Maputo";
  const ES = "Madrid Ceuta Canary Buenos_Aires Santiago Punta_Arenas Coyhaique Easter Bogota Lima Caracas La_Paz Guayaquil Galapagos Asuncion Montevideo Mexico_City Cancun Merida Monterrey Matamoros Chihuahua Ciudad_Juarez Ojinaga Hermosillo Mazatlan Bahia_Banderas Tijuana Costa_Rica El_Salvador Guatemala Tegucigalpa Managua Panama Havana Santo_Domingo Puerto_Rico";
  function guess() {
    const own = (navigator.language || "").slice(0, 2).toLowerCase();
    if (own === "pt" || own === "es") return own;
    let zone = "";
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (_) { /* unknown */ }
    const city = zone.split("/").pop();
    return PT.split(" ").includes(city) ? "pt" : zone.startsWith("America/Argentina/") || ES.split(" ").includes(city) ? "es" : "en";
  }
  let saved = "";
  try { saved = localStorage.getItem("lang") || ""; } catch (_) { /* no storage */ }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-lang]"), menu = document.querySelector(".lang");
    if (a) {
      try { localStorage.setItem("lang", a.dataset.lang); } catch (_) { /* no storage */ }
      a.href = a.getAttribute("href").split(/[?#]/)[0] + location.search + location.hash; // the same place of the page
    } else if (menu && !menu.contains(e.target)) menu.open = false;
  });
  document.addEventListener("keydown", (e) => { const m = document.querySelector(".lang[open]"); if (m && e.key === "Escape") { m.open = false; m.firstElementChild.focus(); } });
  if (document.documentElement.lang !== "en") return; // an address of /pt/ or /es/ says its language
  const want = ["en", "pt", "es"].includes(saved) ? saved : guess();
  if (want !== "en") location.replace(want + "/" + location.pathname.split("/").pop() + location.search + location.hash);
})();
