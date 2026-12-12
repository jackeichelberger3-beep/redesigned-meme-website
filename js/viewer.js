/* ------------------------------------------------------------------
   Viewer — loads a page into the frame, keeps the path and the hash
   in sync with whatever is on screen.
------------------------------------------------------------------ */
(function () {
  var A = (window.ARCHIVE = window.ARCHIVE || {});
  var frame = null;
  var pathEl = null;

  function findPage(file) {
    var pages = A.pages || [];
    for (var i = 0; i < pages.length; i++) {
      if (pages[i].file === file) return pages[i];
    }
    return null;
  }

  function slugOf(file) {
    return file.replace(/\.html$/i, "");
  }

  A.openPage = function (file, options) {
    var opts = options || {};
    var page = findPage(file) || (A.pages || [])[0];
    if (!page || !frame) return;

    frame.classList.remove("is-in");
    frame.src = A.config.pagesDir + "/" + page.file;

    if (pathEl) pathEl.textContent = "/" + A.config.pagesDir + "/" + page.file;
    A.setActive(page.file);

    if (!opts.silent) {
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", "#" + slugOf(page.file));
      } else {
        window.location.hash = slugOf(page.file);
      }
    }

    if (window.innerWidth < 1024) A.setMenuOpen(false);
  };

  A.bindViewer = function () {
    frame = document.getElementById("viewer");
    pathEl = document.getElementById("status-path");
    if (!frame) return;

    frame.addEventListener("load", function () {
      frame.classList.add("is-in");
    });

    window.addEventListener("hashchange", function () {
      var slug = window.location.hash.replace(/^#/, "");
      if (!slug) return;
      var page = findPage(slug + ".html");
      if (page) A.openPage(page.file, { silent: true });
    });
  };

  A.initialPage = function () {
    var slug = window.location.hash.replace(/^#/, "");
    var page = slug ? findPage(slug + ".html") : null;
    return page ? page.file : A.config.defaultPage;
  };
})();
