# Alessandro Pace’s portfolio

Visitors can get to know Alessandro and explore his projects through an interactive iPhone home screen or the app catalog.

## How it works

Edit the introduction, app descriptions, and destinations in `index.html`. The catalog works as plain HTML. `home-screen.js` uses each catalog entry with a `data-preview` attribute to build the interactive launcher. Only feature iOS apps with a current public App Store listing. Verify the app ID, developer, and availability with Apple when changing the catalog. Each phone preview links directly to the App Store. MoneyDuo has its own web project feature and public demo. The clock uses Madrid local time. Layout lives in `styles.css` and optimized artwork in `assets/portfolio/`.

## Deploying changes

Preview `index.html` in a browser and check the narrow and wide layouts. Open an app preview, follow its project link, and check that Home screen and Escape return to the launcher. Push the reviewed change to `main`. GitHub Pages publishes the repository root automatically. Check the Pages build and visit https://ap-94.github.io/ to confirm the update.

## Hotfixes and operations

For a hotfix, make a focused correction on the latest `main` or revert the faulty commit. Use the same publish and verification steps. Keep `/app-ads.txt`, `/signature-gen/privacy.html`, and `/signature-gen/terms.html` available at their existing paths because external services and apps link to them.
