# Ivana's Personal Website

Portfolio site for Ivana Lau, built with **React** and **Vite**.  
Link: https://snailyivana.github.io/personal-website

## Run it locally

```bash
npm install      # first time only
npm run dev      # starts a local server, usually at http://localhost:5173
```

The page reloads automatically when you save a file.

## Build for production

```bash
npm run build    # outputs the finished site to dist/
npm run preview  # serves dist/ locally to double-check it
```

## Project layout

- `index.html` – the single HTML page React mounts into
- `src/main.jsx` – starts React and the router
- `src/App.jsx` – page routes (`#/portfolio`, `#/qualifications`, ...)
- `src/components/` – shared pieces (nav bar, footer)
- `src/pages/` – one file per page; `SnailDash.jsx` is the canvas game (styled with inline styles)
- `src/styles.css` – site-wide styles
- `public/images/` – images served as-is

## Deploying to GitHub Pages

`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.
One-time setup: in the GitHub repo go to **Settings → Pages** and set **Source** to **GitHub Actions**.
