# velt-site

Public website and download host for Velt (a local Markdown knowledge base). GitHub Pages serves `main` / root at
https://zackjtl.github.io/velt-site/ ; installers are GitHub Releases of this repo (created by the private `MDView` repo's release workflow).

- `index.html` — landing page (English / 繁體中文 toggle)
- `privacy.html` — privacy policy, the URL submitted to the Microsoft Store (same toggle)
- `style.css` — shared styles; the palette is a handful of CSS variables at the top (brush blue `#1e63d6`, light blue `#6fa8f5`)
- `lang.js` — language toggle (browser language by default, choice kept in localStorage)
- `icon.png` / `favicon.png` — the app icon, single swappable files (copy of `docs/icon/velt-icon-hero-512.png` / `velt-favicon-32.png` in MDView). Replace them to change the icon site-wide.
- `img/<lang>/feature-*.webp` — crops of the real app (fictional demo vault) used by the landing page's Canvas and dashboard sections; `-m` files are the phone versions.
- `vaults/velt-help-zh-TW.zip` — the downloadable help vault (Traditional Chinese). Built in MDView with `npm run pack:help-vault`; overwrite it in place and update the size in `docs/index.html` and `docs/getting-started.html`. Steps: MDView `docs/help-vault/README.md`.
- Screenshot slots on the landing page are placeholders marked `TODO(screenshot)`.

Download links use `https://github.com/zackjtl/velt-site/releases/latest/download/<stable name>`
(`Velt-Setup-x64.exe`, `Velt-x64.msi`, `Velt-universal.dmg`, `SHA256SUMS.txt`, `latest.json` for the in-app updater), so they always point at the newest release.
`docs/ai.html` describes the optional AI assistant; keep it, `privacy.html` and the help vault page in step.
When releasing, also update the version/size/changelog text in `index.html`.

Plain HTML/CSS/JS, no build step, no external assets, no tracking.
