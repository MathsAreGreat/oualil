(function () {
  var LABELS = {
    "definition-box": "📌 Définition",
    "theorem-box": "📌 Théorème",
    "proof-box": "📌 Démonstration",
    "property-box": "📌 Propriété",
    "remark-box": "📌 Remarque",
    "example-box": "📌 Exemple",
    "exercise-box": "📌 Exercice",
    "correction-box": "📌 Correction"
  };
  document.querySelectorAll(".content-box").forEach(function (box) {
    if (box.querySelector(".box-label")) return;
    for (var cls in LABELS) {
      if (box.classList.contains(cls)) {
        var label = document.createElement("span");
        label.className = "box-label";
        label.textContent = LABELS[cls];
        box.insertBefore(label, box.firstChild);
        break;
      }
    }
  });

  var bar = document.querySelector(".scroll-progress");
  function progress() {
    if (!bar) return;
    var el = document.documentElement;
    var height = el.scrollHeight - el.clientHeight;
    bar.style.width = (height > 0 ? (el.scrollTop / height) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", progress, { passive: true });
  window.addEventListener("resize", progress);

  var toggle = document.querySelector(".mobile-toggle");
  var mobileNav = document.querySelector(".mobile-nav");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.querySelector("i").className = open ? "bi bi-x-lg" : "bi bi-list";
    });
  }

  function renderMath() {
    if (!window.renderMathInElement) return;
    document.querySelectorAll(".lesson-body").forEach(function (root) {
      window.renderMathInElement(root, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false,
        macros: window.KATEX_MACROS || {}
      });
    });
    progress();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderMath);
  } else {
    renderMath();
  }
})();
