// Puts the visitor's system first. Nothing leaves the page.
(() => {
  const ua = navigator.userAgent;
  const os = /Android|iPhone|iPad/.test(ua) ? "" : /Windows/.test(ua) ? "windows" : /Mac/.test(ua) ? "mac" : /Linux/.test(ua) ? "linux" : "";
  const li = os && document.querySelector(`[data-os="${os}"]`);
  if (!li) return;
  li.parentNode.prepend(li);
  li.classList.add("yours");
  li.querySelector(".btn").classList.add("blue");
})();
