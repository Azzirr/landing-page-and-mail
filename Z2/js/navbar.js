const toggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

toggle.addEventListener("click", function () {
  this.classList.toggle("open");
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(function (a) {
  a.addEventListener("click", function () {
    toggle.classList.remove("open");
    navLinks.classList.remove("open");
  });
});

document.querySelectorAll('#main-nav a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const top = target.getBoundingClientRect().top + window.pageYOffset - 64;
      window.scrollTo({ top: top, behavior: "smooth" });
    }
  });
});

const sections = [
  { id: "top", href: "#top" },
  { id: "section4", href: "#section4" },
  { id: "section5", href: "#section5" },
  { id: "footer", href: "#footer" },
];

function updateActive() {
  let current = "#top";
  sections.forEach(function (s) {
    const el = document.getElementById(s.id);
    if (el && el.getBoundingClientRect().top <= 80) {
      current = s.href;
    }
  });
  navLinks.querySelectorAll("a").forEach(function (a) {
    a.classList.toggle("active", a.getAttribute("href") === current);
  });
}

window.addEventListener("scroll", updateActive);
updateActive();
