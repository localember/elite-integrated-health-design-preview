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
  "use strict";
  var loaded = false;
  var chatEnhanced = false;
  var CTA_SELECTOR = 'a.btn, button.btn, .btn, button[type="submit"], input[type="submit"], a[href^="tel:"][class*="btn"], form button:not([type="button"])';

  function enhanceChatWidget(root) {
    if (chatEnhanced || !root || !root.shadowRoot) return false;
    var sr = root.shadowRoot;
    var fab = sr.querySelector(".dwc-fab");
    var panel = sr.querySelector(".dwc-panel");
    if (!fab || !panel) return false;
    chatEnhanced = true;

    if (!sr.querySelector("style[data-elite-chat-fix]")) {
      var st = document.createElement("style");
      st.setAttribute("data-elite-chat-fix", "1");
      st.textContent =
        "@media (max-width: 600px) {" +
        "  button.dwc-fab {" +
        "    width: 52px;" +
        "    height: 52px;" +
        "    right: 12px;" +
        "    bottom: 12px;" +
        "    transition: opacity 0.12s ease, visibility 0s linear 0s;" +
        "  }" +
        "  button.dwc-fab.is-cta-obscured {" +
        "    opacity: 0;" +
        "    visibility: hidden;" +
        "    pointer-events: none;" +
        "    transition: opacity 0.12s ease, visibility 0s linear 0.12s;" +
        "  }" +
        "  div.dwc-panel {" +
        "    right: 12px;" +
        "    bottom: 76px;" +
        "    max-width: calc(100vw - 24px);" +
        "  }" +
        "}" +
        "@media (max-width: 600px) and (prefers-reduced-motion: reduce) {" +
        "  button.dwc-fab {" +
        "    transition: none;" +
        "  }" +
        "}";
      sr.appendChild(st);
    }

    var rafId = 0;
    var settleTimer = 0;
    var PAD = 4;

    function isPanelOpen() {
      return window.getComputedStyle(panel).display !== "none";
    }

    function setObscured(hide) {
      if (hide) {
        if (!fab.classList.contains("is-cta-obscured")) {
          fab.classList.add("is-cta-obscured");
          fab.setAttribute("aria-hidden", "true");
          fab.setAttribute("tabindex", "-1");
        }
      } else {
        if (fab.classList.contains("is-cta-obscured")) {
          fab.classList.remove("is-cta-obscured");
          fab.removeAttribute("aria-hidden");
          fab.removeAttribute("tabindex");
        }
      }
    }

    function checkOverlap() {
      rafId = 0;
      if (window.innerWidth > 600 || isPanelOpen()) {
        setObscured(false);
        return;
      }
      var fr = fab.getBoundingClientRect();
      if (fr.width <= 0 || fr.height <= 0) {
        setObscured(false);
        return;
      }
      var fLeft = fr.left - PAD;
      var fRight = fr.right + PAD;
      var fTop = fr.top - PAD;
      var fBottom = fr.bottom + PAD;

      var ctas = document.querySelectorAll(CTA_SELECTOR);
      var obscured = false;
      for (var i = 0; i < ctas.length; i++) {
        var el = ctas[i];
        var r = el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) continue;
        if (r.right <= fLeft || r.left >= fRight || r.bottom <= fTop || r.top >= fBottom) continue;
        if (el.closest('[aria-hidden="true"], .mob-drawer:not(.is-open), .mega-panel:not(.is-open)')) continue;
        var cs = window.getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden") continue;
        obscured = true;
        break;
      }
      setObscured(obscured);
    }

    function scheduleCheck() {
      if (rafId) return;
      rafId = window.requestAnimationFrame(checkOverlap);
    }

    function onViewportChange() {
      scheduleCheck();
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(scheduleCheck, 120);
    }

    window.addEventListener("scroll", onViewportChange, { passive: true });
    window.addEventListener("resize", onViewportChange, { passive: true });
    window.addEventListener("orientationchange", onViewportChange);
    document.addEventListener("transitionend", scheduleCheck, { passive: true });

    if ("MutationObserver" in window) {
      var panelMo = new MutationObserver(scheduleCheck);
      panelMo.observe(panel, { attributes: true, attributeFilter: ["style", "class"] });
    }

    checkOverlap();
    setTimeout(scheduleCheck, 150);
    return true;
  }

  function watchForChatRoot() {
    var existing = document.getElementById("doctible-website-chat-root");
    if (existing && enhanceChatWidget(existing)) return;

    var mo = null;
    var pollTimer = 0;
    var tries = 0;

    function stopWatching() {
      if (mo) {
        mo.disconnect();
        mo = null;
      }
      if (pollTimer) {
        clearInterval(pollTimer);
        pollTimer = 0;
      }
    }

    function tryEnhance() {
      var el = document.getElementById("doctible-website-chat-root");
      if (el && enhanceChatWidget(el)) {
        stopWatching();
        return true;
      }
      return false;
    }

    if ("MutationObserver" in window && document.body) {
      mo = new MutationObserver(function () {
        tryEnhance();
      });
      mo.observe(document.body, { childList: true });
    }

    pollTimer = setInterval(function () {
      tries += 1;
      if (tryEnhance() || tries >= 80) {
        stopWatching();
      }
    }, 250);
  }

  function loadChat() {
    if (loaded) return;
    loaded = true;
    watchForChatRoot();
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
