/* Elite Integrated Health - Site-Wide Navigation Controller (zero dependencies) */
(function () {
  var nav = document.getElementById("site-nav");
  var backdrop = document.getElementById("nav-backdrop");
  var menuBtn = document.querySelector(".menu-btn");
  var drawer = document.getElementById("mob-drawer");
  var drawerClose = document.getElementById("mob-drawer-close");
  var closeTimer = null;

  /* Desktop Mega Menu: hover with short intent delay + click + keyboard */
  var items = nav ? Array.prototype.slice.call(nav.querySelectorAll(".nav__item--mega")) : [];

  function closeAllDesktop(returnFocus) {
    items.forEach(function (item) {
      item.classList.remove("is-open");
      var btn = item.querySelector(".nav__trigger");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
    if (backdrop) backdrop.classList.remove("is-open");
    if (returnFocus && returnFocus.focus) returnFocus.focus();
  }

  function openDesktopItem(item) {
    clearTimeout(closeTimer);
    items.forEach(function (other) {
      if (other !== item) {
        other.classList.remove("is-open");
        var b = other.querySelector(".nav__trigger");
        if (b) b.setAttribute("aria-expanded", "false");
      }
    });
    item.classList.add("is-open");
    var btn = item.querySelector(".nav__trigger");
    if (btn) btn.setAttribute("aria-expanded", "true");
    if (backdrop) backdrop.classList.add("is-open");
  }

  var isDesktop = function () { return window.innerWidth > 1120; };

  items.forEach(function (item) {
    var btn = item.querySelector(".nav__trigger");
    if (!btn) return;

    item.addEventListener("mouseenter", function () {
      if (!isDesktop()) return;
      openDesktopItem(item);
    });
    item.addEventListener("mouseleave", function () {
      if (!isDesktop()) return;
      closeTimer = setTimeout(function () {
        item.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
        var anyOpen = items.some(function (it) { return it.classList.contains("is-open"); });
        if (!anyOpen && backdrop) backdrop.classList.remove("is-open");
      }, 140);
    });

    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var wasOpen = item.classList.contains("is-open");
      if (wasOpen) {
        closeAllDesktop();
      } else {
        openDesktopItem(item);
      }
    });

    btn.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        openDesktopItem(item);
        var firstLink = item.querySelector(".mega a");
        if (firstLink) firstLink.focus();
      }
    });
  });

  if (backdrop) {
    backdrop.addEventListener("click", function () { closeAllDesktop(); });
  }

  document.addEventListener("click", function (e) {
    if (nav && !nav.contains(e.target)) closeAllDesktop();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var openItem = items.find(function (it) { return it.classList.contains("is-open"); });
      if (openItem) {
        var trigger = openItem.querySelector(".nav__trigger");
        closeAllDesktop(trigger);
      }
      if (drawer && drawer.classList.contains("is-open")) {
        closeMobileDrawer(true);
      }
    }
  });

  /* Mobile Full-Screen Accordion Drawer */
  function openMobileDrawer() {
    if (!drawer || !menuBtn) return;
    drawer.classList.add("is-open");
    document.body.classList.add("nav-open");
    drawer.setAttribute("aria-hidden", "false");
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    if (drawerClose) drawerClose.focus();
  }

  function closeMobileDrawer(focusBtn) {
    if (!drawer || !menuBtn) return;
    drawer.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    drawer.setAttribute("aria-hidden", "true");
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (focusBtn) menuBtn.focus();
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      if (drawer.classList.contains("is-open")) {
        closeMobileDrawer(false);
      } else {
        openMobileDrawer();
      }
    });
  }
  if (drawerClose) {
    drawerClose.addEventListener("click", function () { closeMobileDrawer(true); });
  }

  var accBtns = drawer ? Array.prototype.slice.call(drawer.querySelectorAll(".mob-acc__btn")) : [];
  accBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var panelId = btn.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;
      var willOpen = btn.getAttribute("aria-expanded") !== "true";
      /* Close siblings for clean single-open accordion */
      accBtns.forEach(function (other) {
        if (other !== btn) {
          other.setAttribute("aria-expanded", "false");
          var oid = other.getAttribute("aria-controls");
          var op = oid ? document.getElementById(oid) : null;
          if (op) op.classList.remove("is-open");
        }
      });
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      panel.classList.toggle("is-open", willOpen);
    });
  });

  /* Allow query param ?open=services|conditions|exercises|locations|about or ?mob=conditions for deterministic QA/preview */
  var params = new URLSearchParams(window.location.search);
  var openPanel = params.get("open");
  if (openPanel && isDesktop()) {
    var target = nav && nav.querySelector('.nav__item--mega[data-menu="' + openPanel + '"]');
    if (target) openDesktopItem(target);
  }
  var mobPanel = params.get("mob");
  if (mobPanel && !isDesktop()) {
    openMobileDrawer();
    if (mobPanel !== "open") {
      var mBtn = drawer && drawer.querySelector('.mob-acc__btn[data-menu="' + mobPanel + '"]');
      if (mBtn) mBtn.click();
    }
  }
})();
