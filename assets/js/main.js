(function markWebflowEnv(window, document) {
  const root = document.documentElement;
  root.className += " w-mod-js";
  if ("ontouchstart" in window || (window.DocumentTouch && document instanceof DocumentTouch)) {
    root.className += " w-mod-touch";
  }
})(window, document);

if (window.WebFont) {
  WebFont.load({
    google: {
      families: [
        "Open Sans:300,300italic,400,400italic,600,600italic,700,700italic,800,800italic",
        "Inter:100,200,300,regular,500,600,700,800,900",
        "Poppins:200,300,regular,500,600,700,800",
      ],
    },
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (window.Lenis) {
    const lenis = new Lenis();
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }

  document.querySelectorAll(".faq-item").forEach((item) => {
    const top = item.querySelector(".faq-top");
    const bottom = item.querySelector(".faq-buttom");
    if (!top || !bottom) return;

    top.addEventListener("click", () => {
      const open = item.classList.toggle("is-open");
      bottom.style.height = open ? "auto" : "0px";
      bottom.style.opacity = open ? "1" : "0";
    });
  });

  document.querySelectorAll('a[href="#"]').forEach((link) => {
    if (link.classList.contains("w-nav-brand")) {
      link.setAttribute("href", "./");
    }
  });
});
