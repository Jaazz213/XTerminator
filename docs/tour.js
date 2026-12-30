// The tour: the program's own buttons in the picture change the picture.
// It moves on by itself until the visitor takes over (or prefers no motion).
(() => {
  const stage = document.getElementById("stage"), tabs = document.getElementById("tabs");
  const cap = document.getElementById("cap"), pause = document.getElementById("pause");
  const { text: TEXT, play: PLAY, pause: PAUSE, dark: DARK, light: LIGHT, session: SESSION, tunnels: TUNNELS, sessions: SESSIONS } = {
    en: { play: "Play", pause: "Pause", dark: "Dark theme", light: "Light theme", session: "New session", tunnels: "Tunnels", sessions: "Sessions", text: {
      terminal: "Your servers on the left, each connection in a tab. The buttons in this window work: try MultiExec or Tunnels.",
      sftp: "Log in by SSH and the server's files open beside the terminal.",
      multiexec: "Four servers, one keyboard: every terminal receives what you type.",
      tunnel: "Reach a database behind a firewall. The diagram shows where the traffic goes.",
      session: "SSH, Telnet, RDP, VNC, serial and local shells start in the same window.",
      dark: "The same window in the dark. Switch with one click." } },
    pt: { play: "Continuar", pause: "Pausar", dark: "Tema escuro", light: "Tema claro", session: "Nova sessão", tunnels: "Túneis", sessions: "Sessões", text: {
      terminal: "Seus servidores à esquerda, cada conexão em uma aba. Os botões desta janela funcionam: experimente o MultiExec ou os Tunnels.",
      sftp: "Entre por SSH e os arquivos do servidor abrem ao lado do terminal.",
      multiexec: "Quatro servidores, um teclado: todos os terminais recebem o que você digita.",
      tunnel: "Chegue a um banco de dados atrás de um firewall. O diagrama mostra por onde o tráfego passa.",
      session: "SSH, Telnet, RDP, VNC, serial e terminais locais começam na mesma janela.",
      dark: "A mesma janela no escuro. Troque com um clique." } },
    es: { play: "Continuar", pause: "Pausar", dark: "Tema oscuro", light: "Tema claro", session: "Nueva sesión", tunnels: "Túneles", sessions: "Sesiones", text: {
      terminal: "Sus servidores a la izquierda, cada conexión en una pestaña. Los botones de esta ventana funcionan: pruebe MultiExec o Tunnels.",
      sftp: "Entre por SSH y los archivos del servidor se abren junto al terminal.",
      multiexec: "Cuatro servidores, un teclado: todos los terminales reciben lo que usted escribe.",
      tunnel: "Llegue a una base de datos detrás de un firewall. El diagrama muestra por dónde pasa el tráfico.",
      session: "SSH, Telnet, RDP, VNC, serie y terminales locales empiezan en la misma ventana.",
      dark: "La misma ventana en oscuro. Cambie con un clic." } },
  }[document.documentElement.lang.slice(0, 2)];
  // Buttons of the program inside the picture (1224 x 721): target, x, y, w, h.
  const SPOTS = [["session", 0, 22, 56, 56, SESSION], ["multiexec", 265, 22, 60, 56, "MultiExec"], ["tunnel", 327, 22, 48, 56, TUNNELS]];
  const RAIL = [["terminal", 0, 114, 30, 86, SESSIONS], ["sftp", 0, 362, 30, 56, "Sftp"]];
  const imgs = [...stage.querySelectorAll("img")], keys = imgs.map((i) => i.dataset.k);
  let at = "terminal", timer = 0;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function show(k) {
    at = k;
    imgs.forEach((i) => { i.hidden = i.dataset.k !== k; });
    tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.k === k)));
    cap.textContent = TEXT[k];
    stage.querySelectorAll(".spot").forEach((s) => s.remove());
    const down = k === "multiexec" ? 41 : 0; // its yellow notice pushes the side tabs
    const spots = [...SPOTS, ...RAIL.map(([t, x, y, w, h, n]) => [t, x, y + down, w, h, n]), [k === "dark" ? "terminal" : "dark", 1200, 699, 24, 22, k === "dark" ? LIGHT : DARK]];
    for (const [t, x, y, w, h, name] of spots) {
      if (t === k) continue;
      const s = document.createElement("span"); // the tabs below do the same for the keyboard
      s.className = "spot"; s.title = name; s.dataset.k = t;
      s.style.cssText = `left:${x / 12.24}%;top:${y / 7.21}%;width:${w / 12.24}%;height:${h / 7.21}%`;
      stage.append(s);
    }
  }
  function play(on) {
    clearInterval(timer);
    timer = on ? setInterval(() => show(keys[(keys.indexOf(at) + 1) % keys.length]), 6000) : 0;
    pause.textContent = on ? PAUSE : PLAY;
  }
  const take = (e) => { const b = e.target.closest("[data-k]"); if (b && b.tagName !== "IMG") { play(false); show(b.dataset.k); } };
  stage.addEventListener("click", take);
  tabs.addEventListener("click", take);
  pause.addEventListener("click", () => play(!timer));
  document.addEventListener("visibilitychange", () => { if (document.hidden && timer) { play(false); pause.dataset.back = "1"; } else if (!document.hidden && pause.dataset.back) { delete pause.dataset.back; play(true); } });
  show(at);
  play(!still);
})();
