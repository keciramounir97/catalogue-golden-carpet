# Golden Carpet

Arabic responsive offline catalogue with 30 photos and prices 2500 / 3000 / 4200 DZD.

## Run

Serve this folder with `python -m http.server 8000`, then open http://localhost:8000. Production must use HTTPS for installation and offline caching. `index.html` is the only entry page.

## Install and offline

Use the phone button beside the logo. Chrome/Edge show a native prompt when eligible; iPhone users receive Safari Share > Add to Home Screen instructions. Browser support and user choice control installation. After the first connected visit, wait for the Arabic ready-offline message. All photos and fonts are then cached, including photos not yet opened. Calls, WhatsApp and Facebook still need their usual device/network services. Device storage clearing or browser eviction removes offline data.

## Updates

The service worker caches the complete version atomically and removes only this brand's obsolete caches after a successful installation. Change the CACHE version in sw.js after asset edits. Cache-first rendering avoids waiting for network requests.

## GitHub Pages

In repository Settings > Pages, select Deploy from a branch, main, / (root). Relative URLs support the repository subpath.

## Tests

Install Python Playwright (`pip install playwright` and `playwright install chromium`), then run `python tests/test_pwa.py`. Tests use a local HTTP server and real offline browser mode.
