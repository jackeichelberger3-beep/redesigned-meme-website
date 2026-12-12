/* ------------------------------------------------------------------
   Boot — reads config + manifest, paints the shell, opens a page.
------------------------------------------------------------------ */
(function () {
  var A = window.ARCHIVE;
  var cfg = A.config;
  var pages = A.pages || [];

  Array.prototype.forEach.call(document.querySelectorAll("[data-site-name]"), function (el) {
    el.textContent = cfg.siteName;
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-site-tag]"), function (el) {
    el.textContent = cfg.tagline;
  });

  var countEl = document.querySelector("[data-page-count]");
  if (countEl) {
    countEl.textContent = pages.length + (pages.length === 1 ? " page" : " pages");
  }

  document.documentElement.style.setProperty("--panel-w", cfg.panelWidth + "px");
  document.title = cfg.siteName + " — " + cfg.tagline;

  A.renderMenu();
  A.bindMenu();
  A.bindViewer();

  A.setMenuOpen(window.innerWidth >= 1024 ? cfg.menuOpenOnDesktop : false);

  var first = A.initialPage();
  if (first) A.openPage(first, { silent: true });

  var copyBtn = document.getElementById("copy-path");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var pathEl = document.getElementById("status-path");
      var path = pathEl ? pathEl.textContent : "";
      var reset = function () {
        copyBtn.textContent = "copy path";
      };
      var done = function () {
        copyBtn.textContent = "copied";
        window.setTimeout(reset, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(path).then(done, done);
      } else {
        done();
      }
    });
  }
})();
