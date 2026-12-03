// Page slides: a link with data-vt="down|left" remembers the direction, and the
// next page applies it while the browser animates between the two pages.
// Loaded in <head> without async/defer so "pagereveal" is caught in time.
(function () {
  var KEY = "vt";
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-vt]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    try { sessionStorage.setItem(KEY, a.dataset.vt); } catch (err) {}
  });
  window.addEventListener("pagereveal", function (e) {
    var dir = null;
    try { dir = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); } catch (err) {}
    if (!e.viewTransition) return;
    if (dir !== "down" && dir !== "left") { e.viewTransition.skipTransition(); return; }
    var root = document.documentElement;
    root.classList.add("vt-" + dir);
    e.viewTransition.finished.finally(function () { root.classList.remove("vt-" + dir); });
  });
})();
