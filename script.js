const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#navigation");
const links = [...nav.querySelectorAll('a[href^="#"]')];
function closeMenu() {
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Open navigation");
  nav.classList.remove("open");
}
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") !== "true";
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
  nav.classList.toggle("open", open);
});
links.forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    closeMenu();
    toggle.focus();
  }
});
window.matchMedia("(min-width:901px)").addEventListener("change", closeMenu);
const sections = links
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
let requested = false;
function updateActive() {
  const offset = document.querySelector(".header").offsetHeight + 80;
  let current = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= offset) current = section;
  }
  if (
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 50
  )
    current = sections.at(-1);
  links.forEach((link) => {
    const active = link.getAttribute("href") === "#" + current.id;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  requested = false;
}
window.addEventListener(
  "scroll",
  () => {
    if (!requested) {
      requested = true;
      requestAnimationFrame(updateActive);
    }
  },
  { passive: true },
);
window.addEventListener("resize", updateActive);
updateActive();
