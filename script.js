(function () {
  var root = document.documentElement;
  var btn = document.getElementById("themeBtn");
  if (btn) {
    btn.addEventListener("click", function () {
      var cur = root.getAttribute("data-theme");
      var dark = cur === "dark" || (!cur && matchMedia("(prefers-color-scheme:dark)").matches);
      var next = dark ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }
  document.querySelectorAll(".drawer a").forEach(function (a) {
    a.addEventListener("click", function () {
      var c = document.getElementById("offNav");
      if (c) c.checked = false;
    });
  });
})();
