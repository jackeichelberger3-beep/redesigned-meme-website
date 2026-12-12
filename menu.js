/* ------------------------------------------------------------------
   Files panel — renders the page list, opens and closes the panel.
------------------------------------------------------------------ */
(function () {
  var A = (window.ARCHIVE = window.ARCHIVE || {});
  var toggleEl = null;
  var listEl = null;

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function buildItem(page, index) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "item";
    btn.dataset.file = page.file;

    var bar = document.createElement("span");
    bar.className = "item__bar";
    bar.setAttribute("aria-hidden", "true");

    var num = document.createElement("span");
    num.className = "item__num";
    num.textContent = pad(index + 1);

    var text = document.createElement("span");
    text.className = "item__text";

    var title = document.createElement("span");
    title.className = "item__title";
    title.textContent = page.title || page.file;

    var file = document.createElement("span");
    file.className = "item__file";
    file.textContent = page.file;

    text.appendChild(title);
    text.appendChild(file);

    var icon = document.createElement("span");
    icon.className = "item__icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "</>";

    btn.appendChild(bar);
    btn.appendChild(num);
    btn.appendChild(text);
    btn.appendChild(icon);

    btn.addEventListener("click", function () {
      A.openPage(page.file);
    });

    return btn;
  }

  A.renderMenu = function () {
    listEl = document.getElementById("page-list");
    if (!listEl) return;
    listEl.innerHTML = "";
    (A.pages || []).forEach(function (page, index) {
      listEl.appendChild(buildItem(page, index));
    });
  };

  A.setActive = function (file) {
    var items = document.querySelectorAll("#page-list .item");
    Array.prototype.forEach.call(items, function (item) {
      var active = item.dataset.file === file;
      item.classList.toggle("is-active", active);
      if (active) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });
  };

  A.setMenuOpen = function (open) {
    document.body.classList.toggle("menu-open", open);
    if (toggleEl) toggleEl.setAttribute("aria-expanded", open ? "true" : "false");
  };

  A.toggleMenu = function () {
    A.setMenuOpen(!document.body.classList.contains("menu-open"));
  };

  A.bindMenu = function () {
    toggleEl = document.getElementById("menu-toggle");
    var closeEl = document.getElementById("menu-close");
    var scrimEl = document.getElementById("scrim");

    if (toggleEl) toggleEl.addEventListener("click", A.toggleMenu);
    if (closeEl) closeEl.addEventListener("click", function () { A.setMenuOpen(false); });
    if (scrimEl) scrimEl.addEventListener("click", function () { A.setMenuOpen(false); });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") A.setMenuOpen(false);
    });
  };
})();
