# Edgeboard PWA

A browser-installable Progressive Web App for sports probability research. This repository is ready to push to GitHub and deploy to GitHub Pages.

## Run locally

Because service workers require localhost or HTTPS, run a local static server rather than opening the HTML as a `file://` URL:

```bash
python -m http.server 8000
```

Open <http://localhost:8000>.

## Deploy to GitHub Pages

1. Create a new GitHub repository named `edgeboard`.
2. Upload/push the contents of this folder to the repository's `main` branch (the `.github` folder must be included).
3. In GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
4. Push to `main`, or run **Actions → Deploy Edgeboard PWA to GitHub Pages → Run workflow**.
5. GitHub will publish the site at `https://YOUR-USERNAME.github.io/edgeboard/`.
6. Open that HTTPS URL on your phone or desktop and choose **Install app** / **Add to Home Screen** from the browser menu.

## Included

- Existing Edgeboard dashboard and local browser persistence
- PWA manifest, app icon and service worker
- Offline app-shell caching (the live internet/data feed is not cached as live)
- GitHub Actions workflow for automatic GitHub Pages deployment

## Data and security status

The current dashboard still contains illustrative demo markets and supports manual entry/import. The PWA packaging does **not** make DraftKings, PrizePicks, StatMuse, RotoWire or SportsGameOdds data live. GitHub Pages is static hosting and cannot safely store or use private API credentials.

For live data, deploy a separate backend (for example, a Vercel serverless API) and store the SportsGameOdds credential in that host's encrypted environment variables. The backend must implement the provider's documented authentication, endpoint parameters, rate limits and licensing terms. The browser should call only your backend, never the provider with a secret key. Do not paste keys into `index.html`, commit them, or put them in GitHub Pages build artifacts. The Claude MCP installation command configures Claude's MCP client; it does not connect this website.

## Current app limitations

- Saved entries live in this browser's local storage; they do not sync across devices.
- No login, shared database, server-side refresh schedule or live feed is included yet.
- Demo/sample records are explicitly not current betting lines.
