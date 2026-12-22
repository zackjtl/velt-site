/* Language toggle (en / zh-TW). No dependencies. Loaded synchronously in <head> to avoid a flash.
   Default: browser language (zh-* -> zh-TW, otherwise en); the choice is remembered in localStorage. */
(function () {
  var KEY = "velt-lang";
  var de = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
  var lang = saved === "en" || saved === "zh-TW" ? saved : /^zh/i.test(nav) ? "zh-TW" : "en";

  function apply(l) {
    lang = l;
    de.lang = l;
    var t = document.querySelector("title");
    if (t) t.textContent = t.getAttribute(l === "en" ? "data-en" : "data-zh") || t.textContent;
    var imgs = document.querySelectorAll("img[data-alt-en]");
    for (var i = 0; i < imgs.length; i++) imgs[i].alt = imgs[i].getAttribute(l === "en" ? "data-alt-en" : "data-alt-zh");
    var shots = document.querySelectorAll("img[data-src-en]");
    for (var j = 0; j < shots.length; j++) {
      var src = shots[j].getAttribute(l === "en" ? "data-src-en" : "data-src-zh");
      if (shots[j].getAttribute("src") !== src) shots[j].setAttribute("src", src);
      var link = shots[j].parentNode;
      if (link && link.tagName === "A") link.setAttribute("href", src);
    }
    var b = document.getElementById("lang-btn");
    if (b) {
      b.textContent = l === "en" ? "繁體中文" : "English";
      b.setAttribute("aria-label", l === "en" ? "切換為繁體中文" : "Switch to English");
    }
  }
  apply(lang);

  document.addEventListener("DOMContentLoaded", function () {
    apply(lang);
    var b = document.getElementById("lang-btn");
    if (!b) return;
    b.addEventListener("click", function () {
      var next = lang === "en" ? "zh-TW" : "en";
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
  });
})();
