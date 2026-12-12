# Monolith — standalone static archive

A plain HTML / CSS / JavaScript version of the archive shell. No build step, no
dependencies, no framework: open `index.html` or push the folder to GitHub Pages.

```
standalone/
├── index.html              the shell (top bar, viewer, Files panel, status bar)
├── .nojekyll               tells GitHub Pages to serve the folder as-is
├── README.md
├── css/
│   ├── tokens.css          palette, type, motion — change the look here
│   ├── base.css            reset and page ground
│   ├── shell.css           frame, top bar, stage, status bar
│   ├── menu.css            the right-hand Files panel
│   └── viewer.css          the embedded page frame
├── js/
│   ├── config.js           site name, tagline, default page, panel width
│   ├── manifest.js         the page list — order = order in the menu
│   ├── menu.js             renders the list, opens/closes the panel
│   ├── viewer.js           loads a page, keeps path + #hash in sync
│   └── app.js              boots everything
└── pages/
    ├── 01-index.html
    ├── 02-design-system.html
    └── 03-field-notes.html
```

## Add a page

1. Drop a self-contained `.html` file into `pages/` — give it a `<title>`.
2. Add one line to `js/manifest.js`:

```js
{ file: "04-something.html", title: "Something" },
```

That's it: it appears in the right-hand Files panel, in the order you list it,
and opens embedded in the frame.

## Configure

| What                              | Where                          |
| --------------------------------- | ------------------------------ |
| Site name and tagline             | `js/config.js`                 |
| Default page on load              | `js/config.js` → `defaultPage` |
| Start with the panel open         | `js/config.js` → `menuOpenOnDesktop` |
| Panel width (desktop)             | `js/config.js` → `panelWidth`  |
| Palette, fonts, easing            | `css/tokens.css`               |
| Page order and titles             | `js/manifest.js`               |

## Publish on GitHub Pages

1. Create a repository and push the **contents of this folder** to the root of
   `main` (so `index.html` sits at the top level, next to `css/`, `js/`, `pages/`).
2. Repository **Settings → Pages**.
3. Source: **Deploy from a branch** · Branch: **main** · Folder: **/ (root)** · Save.
4. Your site appears at `https://<username>.github.io/<repo>/` within a minute or two.

Keep the `.nojekyll` file — it stops Jekyll from processing the folder.

## Deep links

Selecting a page writes `#02-design-system` to the address bar, so any page can be
shared directly: `https://<username>.github.io/<repo>/#02-design-system`.

## Preview locally

Double-click `index.html`. Because the pages are loaded from the `pages/` folder by
relative path, everything works straight off the filesystem.
