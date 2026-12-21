/* Docs: mobile sidebar toggle. No dependencies. */
(function () {
  var btn = document.getElementById("docs-menu-btn");
  var side = document.querySelector(".docs-side");
  if (!btn || !side) return;
  btn.addEventListener("click", function () {
    var open = side.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();
