// The butterfly that opens the garden: once per visit, only on the front page, never when motion is turned off.
(function () {
  var root = document.documentElement;
  try { if (location.pathname !== new URL(document.querySelector("link[rel=manifest]").href).pathname.replace(/[^/]+$/, "") || sessionStorage.opened || matchMedia("(prefers-reduced-motion: reduce)").matches) return; sessionStorage.opened = "1"; } catch (e) { return; }
  root.classList.add("opens");
  function end() { root.classList.remove("opens"); removeEventListener("keydown", end); }
  addEventListener("keydown", end); setTimeout(end, 3900);
  document.addEventListener("DOMContentLoaded", function () {
    var o = document.querySelector(".opening"); if (!o) return;
    try { if (localStorage.keepsakeName) o.querySelector("b").textContent = localStorage.keepsakeName; } catch (e) {}
    o.addEventListener("click", end);
  });
})();
