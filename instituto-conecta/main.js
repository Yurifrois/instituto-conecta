/* ===== INICIALIZAÇÃO GERAL / SPA BÁSICA ===== */
import { initForm } from "./formHandler.js";
import { hasPreviousSubmission } from "./storage.js";

/* Ano no rodapé */
(function () {
  const el = document.getElementById("ano");
  if (el) el.textContent = new Date().getFullYear();
})();

/* Menu hambúrguer */
(function () {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("menu");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", () => menu.classList.toggle("open"));
})();

/* Dropdown com teclado (acessibilidade) */
(function () {
  const parents = document.querySelectorAll(".menu li");
  parents.forEach((li) => {
    li.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const submenu = li.querySelector(".submenu");
        if (submenu) submenu.style.display = "none";
      }
    });
  });
})();

/* Mensagem de boas-vindas se já enviou cadastro (exemplo simples) */
(function () {
  const el = document.querySelector(".hero-text");
  if (el && hasPreviousSubmission()) {
    const note = document.createElement("p");
    note.style.marginTop = "8px";
    note.style.opacity = ".9";
    note.textContent = "Bem-vinda(o) de volta! Vimos que você já fez um envio recente.";
    el.appendChild(note);
  }
})();

/* SPA básica (opcional, melhora UX)
   - Para usar, adicione data-spa aos links internos das páginas
   - Ex.: <a href="projetos.html" data-spa>Projetos</a>
*/
(function () {
  const main = document.querySelector("main");
  if (!main) return;

  async function loadPage(url) {
    const res = await fetch(url, { headers: { "X-Requested-With": "fetch" } });
    if (!res.ok) return (window.location.href = url);
    const html = await res.text();
    // extrai apenas o conteúdo entre <main>...</main>
    const frag = document.createElement("div");
    frag.innerHTML = html;
    const newMain = frag.querySelector("main");
    if (newMain) {
      main.replaceWith(newMain);
      // reexecuta inicializações necessárias
      initForm("#form-cadastro");
      history.pushState({ url }, "", url);
    } else {
      window.location.href = url;
    }
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-spa]");
    if (!a) return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("mailto:")) return;
    e.preventDefault();
    loadPage(href);
  });

  window.addEventListener("popstate", (ev) => {
    if (ev.state?.url) loadPage(ev.state.url);
  });
})();

/* Inicializações por página */
document.addEventListener("DOMContentLoaded", () => {
  initForm("#form-cadastro"); // só terá efeito na página de cadastro
});