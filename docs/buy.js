// The order (license x users = total) opens Paddle's payment window; paid, it
// goes to thanks.html. The companies' request opens an e-mail filled in.
(() => {
  const L = {
    en: { fmt: "en-US", us: "US$", year: " a year", hi: "Hello,", users: "Users", locale: "en",
      wait: "Opening the payment window…", fail: "The payment window did not open. Check your connection or a blocker in the browser and try again, or write to {mail}.",
      firm: "XTerminator Pro for companies", ask: "I would like a proposal of XTerminator Pro for my team.", mail: "E-mail for the answer", company: "Company",
      done: "Your e-mail program opened with the request ready: press Send, and we get in touch within 5 minutes. Nothing opened? Write to {mail}." },
    pt: { fmt: "pt-BR", us: "US$ ", year: " por ano", hi: "Olá,", users: "Usuários", locale: "pt-BR",
      wait: "Abrindo a janela de pagamento…", fail: "A janela de pagamento não abriu. Confira a conexão ou um bloqueador no navegador e tente de novo, ou escreva para {mail}.",
      firm: "XTerminator Pro para empresas", ask: "Quero uma proposta do XTerminator Pro para a minha equipe.", mail: "E-mail para resposta", company: "Empresa",
      done: "Seu programa de e-mail abriu com o pedido pronto: clique em Enviar e entraremos em contato em até 5 minutos. Não abriu nada? Escreva para {mail}." },
    es: { fmt: "es-ES", us: "US$ ", year: " al año", hi: "Hola:", users: "Usuarios", locale: "es",
      wait: "Abriendo la ventana de pago…", fail: "La ventana de pago no se abrió. Revise la conexión o un bloqueador del navegador e inténtelo de nuevo, o escriba a {mail}.",
      firm: "XTerminator Pro para empresas", ask: "Quiero una propuesta de XTerminator Pro para mi equipo.", mail: "Correo para la respuesta", company: "Empresa",
      done: "Su programa de correo se abrió con la solicitud lista: pulse Enviar y nos pondremos en contacto en 5 minutos como máximo. ¿No se abrió nada? Escriba a {mail}." },
  }[document.documentElement.lang.slice(0, 2)];
  const f = document.getElementById("order"), qty = document.getElementById("qty"), send = document.getElementById("send"), note = document.getElementById("pay-note");
  const mail = document.querySelector(".foot a[href^='mailto:']").href, info = note.textContent;
  const brl = document.documentElement.dataset.currency === "BRL"; // set by currency.js
  const sign = brl ? L.us.replace("US$", "R$") : L.us;
  const letter = (subject, lines) => `${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent([L.hi, "", ...lines, ""].join("\r\n"))}`;
  function update() {
    const p = f.querySelector("[name=plan]:checked"), n = Math.min(999, Math.max(1, Math.floor(+qty.value) || 1));
    const total = sign + (Math.round((brl ? p.dataset.brl : p.dataset.price) * 100) * n / 100).toLocaleString(L.fmt, { minimumFractionDigits: 2 }) + (p.value === "annual" ? L.year : "");
    document.getElementById("total").textContent = total;
    return { priceId: p.dataset.id, quantity: n };
  }
  if (new URLSearchParams(location.search).get("plan") === "annual") f.querySelector("[value=annual]").checked = true;
  f.addEventListener("input", update);
  // Paddle's program is loaded only when somebody buys.
  let ready, open = false;
  const paddle = () => ready ??= new Promise((ok, no) => {
    if (window.Paddle) return ok();
    const s = document.createElement("script");
    s.src = "https://cdn.paddle.com/paddle/v2/paddle.js"; s.onload = ok; s.onerror = no;
    document.head.append(s);
  }).then(() => {
    if (f.dataset.pay === "sandbox") Paddle.Environment.set("sandbox");
    Paddle.Initialize({ token: f.dataset.token, eventCallback: (e) => {
      if (e.name === "checkout.completed") location.href = "thanks.html#" + e.data.transaction_id;
      else if (e.name === "checkout.loaded") { open = true; say(info); }
      else if (e.name === "checkout.closed") open = false;
      else if (e.name === "checkout.error" && !open) say(L.fail); // open, it says its own errors
    } });
  }).catch((e) => { ready = null; throw e; });
  const say = (t) => { note.textContent = t.replace("{mail}", mail.replace("mailto:", "")); };
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    const item = update();
    send.disabled = true; say(L.wait);
    try {
      await paddle();
      Paddle.Checkout.open({ items: [item], customData: { lang: L.locale }, settings: { locale: L.locale } });
    } catch (_) { say(L.fail); }
    send.disabled = false;
  });
  update();

  const firm = document.getElementById("firm");
  firm.addEventListener("submit", (e) => { // the browser has checked the e-mail
    e.preventDefault();
    const size = firm.querySelector("[name=size]:checked").value, from = document.getElementById("firm-mail").value.trim(), name = document.getElementById("firm-name").value.trim();
    location.href = letter(`${L.firm}: ${size}`, [L.ask, "", `${L.users}: ${size}`, `${L.mail}: ${from}`, `${L.company}: ${name}`]);
    document.getElementById("firm-note").textContent = L.done.replace("{mail}", mail.replace("mailto:", ""));
  });
})();
