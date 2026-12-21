// Lifeplanner landing page behaviour. Everything here adds motion or convenience to a page that already reads complete
// without it. No network calls, no storage beyond the theme the visitor picks.
const root = document.documentElement;
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const timelines = CSS.supports("animation-timeline: view()");

// ------------------------------------------------------------------------------------------------ header lifts on scroll
const bar = document.querySelector("[data-bar]");
const onScroll = () => bar.classList.toggle("raised", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ------------------------------------------------------------------------------------------------ light or dark
// The choice is shared with the web app at /app/ (its More tab reads and writes the same key).
const toggle = document.querySelector("[data-theme-toggle]");
const systemDark = matchMedia("(prefers-color-scheme: dark)");
const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : systemDark.matches;
const paintToggle = () => {
  const dark = isDark();
  toggle.classList.toggle("is-dark", dark);
  toggle.setAttribute("aria-label", dark ? "Use light mode" : "Use dark mode");
};
toggle.addEventListener("click", () => {
  const next = isDark() ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("lifeplanner.theme", next); } catch { /* storage blocked: this visit only */ }
  paintToggle();
});
systemDark.addEventListener("change", paintToggle);
paintToggle();

// ------------------------------------------------------------------------------------------------ the statement
const statement = document.querySelector(".statement");
const words = [];
const text = document.querySelector("[data-words]");
if (text) {
  const parts = text.textContent.trim().split(/\s+/);
  text.textContent = "";
  parts.forEach((w, i) => {
    const s = document.createElement("span");
    s.className = "w";
    s.textContent = w;
    s.style.setProperty("--i", i);
    s.style.setProperty("--n", parts.length);
    text.append(s, i < parts.length - 1 ? " " : "");
    words.push(s);
  });
}
// Without scroll timelines (Firefox today) the words light from the scroll position, read once per frame.
if (!timelines && words.length) {
  let queued = false;
  const fill = () => {
    queued = false;
    const r = statement.getBoundingClientRect();
    const span = r.height - innerHeight;
    const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1;
    const lit = Math.round((p - 0.04) / 0.72 * words.length);
    words.forEach((w, i) => w.classList.toggle("lit", i < lit));
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(fill); } }, { passive: true });
  fill();
}

// ------------------------------------------------------------------------------------------------ reveals, once
document.querySelectorAll(".facts").forEach((list) => list.querySelectorAll(".reveal").forEach((el, i) => el.style.setProperty("--d", i)));
document.querySelectorAll(".rating").forEach((r) => r.querySelectorAll("i").forEach((el, i) => el.style.setProperty("--k", i)));
const once = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); once.unobserve(e.target); }
}, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".reveal").forEach((el) => once.observe(el));
if (!timelines) document.querySelectorAll(".rise-in, .fan, .both-art, .wordmark").forEach((el) => once.observe(el));

// ------------------------------------------------------------------------------------------------ talk or type
// Types the sentence the web app was given for the screenshot, then shows the draft it answered with.
const talk = document.querySelector("[data-talk]");
if (talk && !calm.matches) {
  const typed = talk.querySelector("[data-typed]");
  const sentence = typed.textContent;
  typed.textContent = "";
  talk.dataset.ready = "";
  const play = () => {
    talk.classList.add("typing");
    let i = 0;
    const step = () => {
      typed.textContent = sentence.slice(0, ++i);
      if (i < sentence.length) setTimeout(step, 55 + (sentence[i] === " " ? 40 : 0));
      else setTimeout(() => { talk.classList.remove("typing"); talk.classList.add("drafted"); }, 420);
    };
    setTimeout(step, 300);
  };
  const seen = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { seen.disconnect(); play(); }
  }, { threshold: 0.6 });
  seen.observe(talk);
}

// ------------------------------------------------------------------------------------------------ smooth wheel
// A mouse wheel moves the page in steps; with a fine pointer Lenis (MIT, 1.3.30, vendored) eases it between them.
// Touch, keys and anchors stay native. Safari keeps its own scrolling: Lenis would move the page from the main thread
// while Safari scrolls off it, and the two fight (found on the GMW home). Every WebKit browser reports Apple as vendor.
const fine = matchMedia("(hover: hover) and (pointer: fine)");
if (fine.matches && !calm.matches && !navigator.vendor.startsWith("Apple")) {
  const s = document.createElement("script");
  s.src = "/home/vendor/lenis-1.3.30.min.js";
  s.onload = () => new window.Lenis({ autoRaf: true, allowNestedScroll: true, stopInertiaOnNavigate: true });
  document.head.append(s);
}
