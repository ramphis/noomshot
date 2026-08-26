(function () {
  document.documentElement.classList.add("w-mod-js");
  if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
    document.documentElement.classList.add("w-mod-touch");
  }

  function initNav() {
    var nav = document.querySelector(".w-nav");
    if (!nav) return;
    var button = nav.querySelector(".w-nav-button");
    var menu = nav.querySelector(".w-nav-menu");
    if (!button || !menu) return;

    function close() {
      button.classList.remove("w--open");
      menu.classList.remove("is-open");
      menu.removeAttribute("data-nav-menu-open");
      button.setAttribute("aria-expanded", "false");
    }

    function toggle() {
      var open = !button.classList.contains("w--open");
      button.classList.toggle("w--open", open);
      menu.classList.toggle("is-open", open);
      if (open) menu.setAttribute("data-nav-menu-open", "");
      else menu.removeAttribute("data-nav-menu-open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    }

    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Menu");
    button.addEventListener("click", function (event) {
      event.preventDefault();
      toggle();
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", close);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 991) close();
    });
  }

  function initLottie() {
    if (typeof lottie === "undefined") return;
    document.querySelectorAll('[data-animation-type="lottie"]').forEach(function (el) {
      var src = el.getAttribute("data-src");
      if (!src) return;
      lottie.loadAnimation({
        container: el,
        renderer: el.getAttribute("data-renderer") || "svg",
        loop: el.getAttribute("data-loop") === "1",
        autoplay: el.getAttribute("data-autoplay") !== "0",
        path: src,
      });
    });
  }

  function initReveal() {
    document.querySelectorAll("[data-w-id]").forEach(function (el) {
      el.classList.add("reveal");
    });
  }

  initNav();
  initReveal();
  initLottie();
})();
