# Rahul Zala – portfolio

React + Vite, **prerendered at build time** so Google, Bing and AI crawlers receive real HTML (not an empty `<div>`).

## Commands
```bash
npm install
npm run dev       # local development
npm run build     # builds dist/ (client + prerender + SEO files)
npm run preview   # preview dist/ locally
```
Netlify runs `npm run build` and publishes `dist/` (see `netlify.toml`).

## Where to edit
| What | Where |
|---|---|
| All text, projects, SEO title/description, site URL | `src/config.js` |
| Layout / components | `src/App.jsx` |
| Styling | `src/styles.css` |
| Images, icons, `google…html` verification | `public/` |

`npm run build` regenerates from `src/config.js`: `<title>`, meta tags, Open Graph, Twitter, JSON-LD (Person, ProfilePage, WebSite, ZepGo, Koli Saptapadi), `robots.txt`, `sitemap.xml`, `llms.txt` and `404.html`. Do not edit those by hand.

## Moving to a custom domain
Change `siteUrl` in `src/config.js` (or set the `SITE_URL` env var in Netlify), redeploy, then add a 301 redirect from the old netlify.app URL in Netlify's domain settings.

## After every content change
1. Update `updated` in `src/config.js` (sitemap `lastmod`).
2. Keep `seo.title` ≤ 60 characters and `seo.description` ≤ 155 (the build warns).
3. Add width/height to any new `<img>` and use WebP, ideally ≤ 100 KB.

## One-time setup after deploying
- Google Search Console: submit `/sitemap.xml` and request indexing for `/`.
- Bing Webmaster Tools: import from Search Console.
- Check the share preview with LinkedIn Post Inspector and the Facebook Sharing Debugger.
