const barra = document.getElementById("topo-barra"), burger = barra.querySelector(".burger");
addEventListener("scroll", () => barra.classList.toggle("scrolled", scrollY > 30), { passive: true });
const menu = open => {
  barra.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
};
burger.onclick = () => menu(!barra.classList.contains("open"));
barra.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => menu(false)));
addEventListener("keydown", e => e.key === "Escape" && menu(false));
