const root = document.documentElement;
document.querySelector(".theme").addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
});

const menu = document.querySelector(".menu");
const nav = document.getElementById("nav");
const setMenu = (open) => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); }
});

const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }));
  items.forEach((el) => io.observe(el));
} else items.forEach((el) => el.classList.add("in"));

// Table of contents for posts with three or more headings
const toc = document.querySelector(".toc");
const heads = document.querySelectorAll(".prose h2");
if (toc && heads.length >= 3) {
  heads.forEach((h, i) => {
    h.id = h.id || "section-" + (i + 1);
    const a = Object.assign(document.createElement("a"), { href: "#" + h.id, textContent: h.textContent });
    toc.querySelector("ol").appendChild(document.createElement("li")).appendChild(a);
  });
  toc.hidden = false;
}
