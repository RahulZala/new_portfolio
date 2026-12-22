// Runs after `vite build` and the SSR build. It:
//  1. prerenders the React app into dist/index.html (real HTML for Google, Bing and AI crawlers)
//  2. injects <title>, meta, Open Graph, Twitter, JSON-LD from src/config.js
//  3. generates robots.txt, sitemap.xml, llms.txt and 404.html
// Everything is driven by src/config.js, so editing content there updates all of it.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, '.ssr')
const load = (p) => import(pathToFileURL(path.resolve(root, p)).href)

const C = await load('src/config.js')
const { site, seo } = C
const { render } = await load('.ssr/entry-server.js')

const base = (process.env.SITE_URL || site.siteUrl).replace(/\/+$/, '')
const home = `${base}/`
const abs = (p) => (p.startsWith('http') ? p : `${base}${p}`)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

if (seo.title.length > 60) console.warn(`⚠ title is ${seo.title.length} chars (aim for ≤ 60)`)
if (seo.description.length > 160) console.warn(`⚠ description is ${seo.description.length} chars (aim for ≤ 155)`)

// ---------- JSON-LD ----------
const personId = `${home}#person`
const graph = [
  { '@type': 'WebSite', '@id': `${home}#website`, url: home, name: site.name, description: seo.description, inLanguage: 'en', publisher: { '@id': personId } },
  { '@type': 'ProfilePage', '@id': `${home}#profile`, url: home, name: seo.title, dateModified: site.updated, isPartOf: { '@id': `${home}#website` }, mainEntity: { '@id': personId } },
  {
    '@type': 'Person', '@id': personId, name: site.name, url: home, image: abs(site.images.profile),
    jobTitle: ['Co-Founder', 'Technology Lead', 'Cross-Platform App Developer', 'Full-Stack Developer', 'Product Manager'],
    description: 'Ahmedabad-based cross-platform app developer for Android and iOS, full-stack API developer, product manager, and Appora Technologies Co-Founder.',
    address: { '@type': 'PostalAddress', addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', addressCountry: 'IN' },
    sameAs: [site.linkedin, site.github],
    knowsAbout: ['Android development', 'iOS development', 'Flutter', 'Kotlin', 'Kotlin Multiplatform', 'Compose Multiplatform', 'Jetpack Compose', 'Full-stack API development', 'Product management', 'Mobile application development', 'Product engineering'],
    alumniOf: C.education.map((e) => ({ '@type': 'EducationalOrganization', name: e.school })),
  },
  { '@type': 'Organization', '@id': `${home}#appora`, name: 'Appora Technologies', url: C.appora.website, founder: { '@id': personId } },
  { '@type': 'Organization', '@id': `${home}#zepgo`, name: 'ZepGo', url: C.zepgo.ctaUrl, founder: { '@id': personId } },
  { '@type': 'Organization', '@id': `${home}#koli-saptapadi`, name: 'Koli Saptapadi', url: C.koliSaptapadi.website, founder: { '@id': personId } },
]
const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replace(/</g, '\\u003c')

// ---------- <head> block ----------
const headBlock = `<title>${esc(seo.title)}</title>
<meta name="description" content="${esc(seo.description)}" />
<meta name="author" content="${esc(site.name)}" />
<meta name="robots" content="index, follow, max-image-preview:large" />
<link rel="canonical" href="${home}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="${esc(site.name)}" />
<meta property="og:title" content="${esc(seo.title)}" />
<meta property="og:description" content="${esc(seo.ogDescription)}" />
<meta property="og:url" content="${home}" />
<meta property="og:image" content="${abs(site.images.og)}" />
<meta property="og:image:type" content="image/jpeg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="${esc(site.images.profileAlt)}" />
<meta property="og:locale" content="en_IN" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(seo.title)}" />
<meta name="twitter:description" content="${esc(seo.ogDescription)}" />
<meta name="twitter:image" content="${abs(site.images.og)}" />
<meta name="twitter:image:alt" content="${esc(site.images.profileAlt)}" />
<link rel="preload" as="image" href="${site.images.profile}" imagesrcset="${site.images.profileSmall} 480w, ${site.images.profile} 800w" imagesizes="(max-width: 860px) 340px, 400px" fetchpriority="high" />
<noscript><style>.reveal{opacity:1;transform:none}</style></noscript>
<script type="application/ld+json">
${jsonLd}
</script>`

// ---------- prerender into dist/index.html ----------
const indexPath = path.join(dist, 'index.html')
let html = fs.readFileSync(indexPath, 'utf8')
if (!html.includes('<div id="root"></div>')) throw new Error('Could not find <div id="root"></div> in dist/index.html')
if (!/<title>[^<]*<\/title>/.test(html)) throw new Error('Could not find <title> in dist/index.html')
html = html.replace(/<title>[^<]*<\/title>/, () => headBlock)
html = html.replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`)
fs.writeFileSync(indexPath, html)

// ---------- robots.txt ----------
const aiBots = ['OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Claude-SearchBot', 'Claude-User', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended']
fs.writeFileSync(path.join(dist, 'robots.txt'), `# Everyone is welcome. To opt a crawler out, change its "Allow: /" to "Disallow: /".
User-agent: *
Allow: /

${aiBots.map((b) => `User-agent: ${b}\nAllow: /`).join('\n\n')}

Sitemap: ${base}/sitemap.xml
`)

// ---------- sitemap.xml ----------
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${home}</loc>
    <lastmod>${site.updated}</lastmod>
  </url>
</urlset>
`)

// ---------- llms.txt (plain-text summary for AI assistants) ----------
const projectLines = C.projects.map((g) => `- ${g.group}: ${g.items.map((p) => p.name).join(', ')}`).join('\n')
const llms = `# ${site.name}

> ${seo.description}

${site.name} is based in ${site.location}. ${site.intro} ${site.zepgoLine}

## Key facts
- Roles: ${site.roles}
- Location: ${site.location}
- Core skills: Android (Kotlin, Java, Jetpack Compose), Kotlin Multiplatform, Compose Multiplatform, Flutter, PHP and Node.js/Express backends
- Companies: founder of ZepGo, co-founder of Koli Saptapadi
- Experience: 5+ years of professional software development

## Links
- [Portfolio](${home}): projects, case studies and experience
- [LinkedIn](${site.linkedin}): professional profile
- [GitHub](${site.github}): code
- [ZepGo](${C.zepgo.ctaUrl}): electric, inter-city mobility company founded by ${site.name}
- [Koli Saptapadi](${C.koliSaptapadi.website}): matrimonial platform

## Selected work
${projectLines}

## Contact
- Email: ${site.email}
- LinkedIn: ${site.linkedin}
`
fs.writeFileSync(path.join(dist, 'llms.txt'), llms)

// ---------- 404.html ----------
const css = (html.match(/<link rel="stylesheet"[^>]*>/) || [''])[0]
fs.writeFileSync(path.join(dist, '404.html'), `<!doctype html>
<html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Page not found | ${esc(site.name)}</title>
<meta name="robots" content="noindex" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
${css}
</head><body><main><section class="hero"><div class="wrap">
<h1>Page not found</h1>
<p class="lead">That address does not exist on this site. Head back to the portfolio to see Rahul’s work.</p>
<div class="btns"><a class="btn primary" href="/">Back to the portfolio</a></div>
</div></section></main></body></html>
`)

fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`✔ prerendered ${home}  (${(html.length / 1024).toFixed(1)} KB of HTML)`)
console.log('✔ wrote robots.txt, sitemap.xml, llms.txt, 404.html')
