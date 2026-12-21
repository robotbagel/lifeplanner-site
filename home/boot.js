// Runs before the first paint, so the page never flashes the wrong theme or the wrong Log in word.
// It reads two keys of this site's storage and nothing else: the theme the visitor chose (shared with the web app at
// /app/, "lifeplanner.theme") and whether a Lifeplanner session exists here ("lifeplanner.session"; only its presence,
// never its value). Signed in: every "Log in" reads "Open Lifeplanner".
(function () {
  var root = document.documentElement;
  var theme = null, signedIn = false;
  try {
    theme = localStorage.getItem("lifeplanner.theme");
    signedIn = !!localStorage.getItem("lifeplanner.session");
  } catch (e) { /* storage blocked: system theme, Log in */ }
  if (theme === "light" || theme === "dark") root.dataset.theme = theme;
  if (signedIn) root.dataset.signedIn = "";
  root.classList.add("js");

  document.addEventListener("DOMContentLoaded", function () {
    if (signedIn) {
      document.querySelectorAll("[data-login-word]").forEach(function (el) { el.textContent = el.getAttribute("data-in"); });
    }
    // The App Store badge exists only in a <template> until html[data-store="live"].
    if (root.dataset.store === "live") {
      var tpl = document.getElementById("store-badge");
      document.querySelectorAll("[data-store-slot]").forEach(function (slot) { slot.appendChild(tpl.content.cloneNode(true)); });
    }
  });
})();
