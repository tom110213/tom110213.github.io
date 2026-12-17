const fine = matchMedia("(pointer: fine)").matches;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Horloge Paris + année
const clock = document.getElementById("clock");
const tick = () => clock.textContent = new Date().toLocaleTimeString("fr-FR", { timeZone: "Europe/Paris", hour: "2-digit", minute: "2-digit" });
tick(); setInterval(tick, 10000);
document.getElementById("year").textContent = new Date().getFullYear();

// HERO : les lettres s'élargissent et s'épaississent près de la souris
const letters = [...document.querySelectorAll("#heroName span")];
const setAxes = (el, wdth, wght) => el.style.fontVariationSettings = `"wdth" ${wdth}, "wght" ${wght}`;
letters.forEach(l => setAxes(l, 62, 100));                 // état de départ (fin, serré)
requestAnimationFrame(() => setTimeout(() => letters.forEach((l, i) =>
  setTimeout(() => setAxes(l, 100, 800), i * 120)), 150)); // intro

// Au doigt : les lettres se resserrent quand on fait défiler la page
if (!fine && !still) {
  const hero = document.querySelector(".hero");
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const t = Math.min(scrollY / hero.offsetHeight, 1);
      letters.forEach((l, i) => setAxes(l, 100 - t * (30 + i * 4), 800 - t * 500));
      ticking = false;
    });
  }, { passive: true });
}

if (fine && !still) {
  const hero = document.querySelector(".hero");
  hero.addEventListener("pointermove", e => {
    letters.forEach(l => {
      const r = l.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2)) / (innerWidth * 0.45);
      const t = 1 - Math.min(d, 1);
      setAxes(l, 72 + t * 53, 250 + t * 650);
    });
  });
  hero.addEventListener("pointerleave", () => letters.forEach(l => setAxes(l, 100, 800)));
}

// TRAVAUX : filtres
const projects = [...document.querySelectorAll(".project")];
document.querySelectorAll(".filters button").forEach(btn => btn.addEventListener("click", () => {
  document.querySelector(".filters .is-on").classList.remove("is-on");
  btn.classList.add("is-on");
  const f = btn.dataset.filter;
  projects.forEach(p => p.classList.toggle("is-hidden", f !== "all" && !p.dataset.cat.split(" ").includes(f)));
}));

// TRAVAUX : aperçu qui suit la souris (couleur + glyphe, ou image si data-img)
const preview = document.getElementById("preview");
const inner = preview.firstElementChild;
const light = hex => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 150; };
// vignette par projet (affichée sur mobile, où il n'y a pas de survol)
projects.forEach(p => {
  const { color, glyph, img } = p.dataset;
  const t = document.createElement("span");
  t.className = "project__thumb"; t.setAttribute("aria-hidden", "true");
  if (img) t.style.backgroundImage = `url(${img})`;
  else { t.style.background = color; t.style.color = light(color) ? "#121212" : "#EEECE5"; t.textContent = glyph; }
  p.querySelector("a").append(t);
});

if (fine) {
  let x = innerWidth / 2, y = innerHeight / 2, px = x, py = y;
  addEventListener("pointermove", e => { x = e.clientX; y = e.clientY; });
  (function loop() {
    px += (x - px) * 0.15; py += (y - py) * 0.15;
    preview.style.left = px + "px"; preview.style.top = py + "px";
    requestAnimationFrame(loop);
  })();
  projects.forEach(p => {
    p.addEventListener("pointerenter", () => {
      const { color, glyph, img } = p.dataset;
      inner.style.background = img ? `url(${img}) center/cover` : color;
      inner.style.color = light(color) ? "#121212" : "#EEECE5";
      inner.textContent = img ? "" : glyph;
      preview.classList.add("is-on");
    });
    p.addEventListener("pointerleave", () => preview.classList.remove("is-on"));
  });
}

// ÉTIQUETTE : bascule en 3D avec la souris
const tag = document.getElementById("tag");
if (fine && !still) {
  tag.parentElement.addEventListener("pointermove", e => {
    const r = tag.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) / r.width;
    const dy = (e.clientY - r.top - r.height / 2) / r.height;
    tag.style.transform = `perspective(800px) rotateY(${dx * 18}deg) rotateX(${-dy * 14}deg) rotate(${-4 + dx * 6}deg)`;
  });
  tag.parentElement.addEventListener("pointerleave", () => tag.style.transform = "");
}

// Menu : la section à l'écran est surlignée
const navLinks = [...document.querySelectorAll(".top__nav a")];
const navIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("is-here", a.hash === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
navLinks.forEach(a => { const sec = document.querySelector(a.hash); if (sec) navIO.observe(sec); });

// Apparition au scroll
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("is-in"), io.unobserve(e.target))), { threshold: 0.15 });
document.querySelectorAll(".section-head, .project, .services__grid article, .about__text, .contact").forEach(el => { el.classList.add("reveal"); io.observe(el); });

// Barre du haut : givrée dès qu'on a quitté le haut de page
const top_ = document.querySelector(".top");
const solid = () => top_.classList.toggle("is-solid", scrollY > 40);
solid(); addEventListener("scroll", solid, { passive: true });
