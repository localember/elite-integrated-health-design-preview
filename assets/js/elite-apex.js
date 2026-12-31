/* Elite Integrated Health - Apex baseline interactions & animations */
(function () {
  "use strict";

  /* 1. Mobile navigation toggle
     Disabled. assets/js/elite-nav.js owns .menu-btn and #mob-drawer. */

  /* 2. Sticky dark-to-white shrinking header */
  var header = document.querySelector(".site-header");
  function updateStickyHeader() {
    if (!header) return;
    if (window.scrollY > 48) {
      header.classList.add("is-sticky-light");
    } else {
      header.classList.remove("is-sticky-light");
    }
  }
  window.addEventListener("scroll", updateStickyHeader, { passive: true });
  updateStickyHeader();

  /* 3. Progressive-enhancement scroll & load reveals */
  var entranceEls = Array.prototype.slice.call(document.querySelectorAll("[data-entrance]"));
  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReduced && "IntersectionObserver" in window && entranceEls.length) {
    document.body.classList.add("sd-anim-ready");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -24px 0px" });

    entranceEls.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        requestAnimationFrame(function () {
          el.classList.add("is-in");
        });
      } else {
        io.observe(el);
      }
    });
  } else {
    entranceEls.forEach(function (el) { el.classList.add("is-in"); });
  }
})();

/* Doctible chat. Nothing is requested until the first interaction, with an idle fallback. */
(function () {
  var loaded = false;
  function loadChat() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement("script");
    s.src = "https://cdn.doctible.com/website_chat.js";
    s.setAttribute("data-location", "CC6BDD797FE7FD8B");
    s.setAttribute("data-api", "https://chirotouch.patientengagepro.com");
    s.defer = true;
    document.body.appendChild(s);
  }
  ["pointerdown", "scroll", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, loadChat, { once: true, passive: true });
  });
  window.addEventListener("load", function () {
    if ("requestIdleCallback" in window) {
      requestIdleCallback(loadChat, { timeout: 4000 });
    } else {
      setTimeout(loadChat, 4000);
    }
  });
})();
