import { useEffect, useRef, useState } from 'react'
import * as C from './config.js'
const { site } = C

function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { el && el.classList.add('in'); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.1 })
    io.observe(el); return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}
const Head = ({ kicker, title, sub, className = '' }) => (
  <Reveal className={className}><div className="head"><p className="kicker">{kicker}</p><h2>{title}</h2>{sub && <p className="sub">{sub}</p>}</div></Reveal>
)
const scrollToSection = (event, id) => {
  event.preventDefault()
  if (window.location.hash) window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function App() {
  const [open, setOpen] = useState(false)
  const mail = `mailto:${site.email}`
  useEffect(() => {
    const initialSection = window.location.hash.slice(1)
    if (initialSection) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
      document.getElementById(initialSection)?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])
  return (<>
    <a className="skip" href="#main">Skip to content</a>
    <header className="nav"><div className="wrap navin">
      <a href="#home" className="brand" onClick={event => scrollToSection(event, 'home')}>{site.name}</a>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
      <nav className={open ? 'links open' : 'links'}>
        {C.nav.map(([l, id]) => <a key={id} href={`#${id}`} onClick={event => { setOpen(false); scrollToSection(event, id) }}>{l}</a>)}
      </nav>
    </div></header>

    <main id="main">
      <section id="home" className="hero"><div className="wrap herogrid">
        <div>
          <p className="status">{site.status}</p>
          <h1>{site.headline}</h1>
          <p className="lead">{site.intro}</p>
          <p className="lead small">{site.zepgoLine}</p>
          <div className="btns">
            <a className="btn primary" href="#work" onClick={event => scrollToSection(event, 'work')}>Explore My Work</a>
            <a className="btn" href={site.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a>
            <a className="btn ghost" href={site.github} target="_blank" rel="noopener noreferrer">View GitHub</a>
          </div>
        </div>
        <div className="photo">
          {site.images.profile ? <>
            <img src={site.images.profile} srcSet={`${site.images.profileSmall} 480w, ${site.images.profile} 800w`} sizes="(max-width: 860px) 340px, 400px" width="800" height="1000" alt={site.images.profileAlt} decoding="async" fetchpriority="high" />
            <span className="photo-name">{site.name}</span>
          </> :
            <div className="ph"><strong>{site.name}</strong><span>{site.status}</span><small>Set images.profile in src/config.js</small></div>}
        </div>
      </div></section>

      <section id="about"><div className="wrap">
        <Head kicker="About" title={`About ${site.name}`} />
        <div className="two">
          <Reveal>{C.about.map((p, i) => <p key={i} className="body">{p}</p>)}</Reveal>
          <Reveal><div className="tags">{C.aboutTags.map(t => <span key={t}>{t}</span>)}</div></Reveal>
        </div>
      </div></section>

      <section id="zepgo" className="band"><div className="wrap">
        <Head kicker="Founder" title={C.zepgo.title} sub={C.zepgo.subtitle} />
        <div className="two">
          <Reveal>{C.zepgo.body.map((p, i) => <p key={i} className="body">{p}</p>)}
            <div className="tags">{C.zepgo.focus.map(t => <span key={t}>{t}</span>)}</div>
            <a className="btn primary mt" href={C.zepgo.ctaUrl || '#contact'} onClick={C.zepgo.ctaUrl ? undefined : event => scrollToSection(event, 'contact')} {...(C.zepgo.ctaUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{C.zepgo.ctaLabel}</a>
          </Reveal>
          <Reveal><div className="logo"><img src={site.images.zepgoLogo} alt="ZepGo logo" width="600" height="600" loading="lazy" decoding="async" /></div></Reveal>
        </div>
        <Head className="cofounder-head" kicker="Co-Founder" title="Koli Saptapadi" />
        <div className="two">
          <Reveal>{C.koliSaptapadi.body.map((p, i) => <p key={i} className="body">{p}</p>)}
            <div className="tags">{C.koliSaptapadi.focus.map(t => <span key={t}>{t}</span>)}</div>
            <a className="btn primary mt" href={C.koliSaptapadi.website} target="_blank" rel="noopener noreferrer">{C.koliSaptapadi.ctaLabel}</a>
          </Reveal>
          <Reveal><div className="logo"><img src={site.images.koliLogo} alt="Koli Saptapadi logo" width="353" height="520" loading="lazy" decoding="async" /></div></Reveal>
        </div>
        <Head className="cofounder-head" kicker="Co-Founder" title="Appora Technologies" sub={C.appora.subtitle} />
        <div className="two">
          <Reveal>{C.appora.body.map((p, i) => <p key={i} className="body">{p}</p>)}
            <div className="tags">{C.appora.focus.map(t => <span key={t}>{t}</span>)}</div>
            <a className="btn primary mt" href={C.appora.website} target="_blank" rel="noopener noreferrer">{C.appora.ctaLabel}</a>
          </Reveal>
          <Reveal><div className="logo"><img src={C.appora.logo} alt="Appora Technologies logo" width="768" height="768" loading="lazy" decoding="async" /></div></Reveal>
        </div>
      </div></section>

      <section id="experience"><div className="wrap">
        <Head kicker="Experience" title="Career" sub="5+ years across Android development, Flutter apps for Android and iOS, full-stack APIs, and product delivery." />
        <div className="timeline">{C.experience.map(e => (
          <Reveal key={e.role + e.period} className="tl">
            <div className="when">{e.period}{e.current && <em> · Current</em>}</div>
            <div><h3>{e.role}</h3><p className="org">{e.org}</p><ul>{e.points.map(p => <li key={p}>{p}</li>)}</ul></div>
          </Reveal>))}</div>
      </div></section>

      <section id="work" className="band"><div className="wrap">
        <Head kicker="Selected work" title="Selected Work Across 20+ Products" sub="Applications developed across enterprise, education, healthcare and AI." />
        {C.projects.map(g => (
          <Reveal key={g.group}><div className="group"><h3>{g.group}</h3>
            <div className="plist">{g.items.map(p => (
              <div className="proj" key={p.name}><div className="ptop"><b>{p.name}</b><small>{p.tech}</small></div>
                <p>{p.desc}</p>{p.caps && <p className="caps">{p.caps}</p>}
                {p.links && <div className="project-links">{p.links.map(link => <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>)}</div>}
              </div>))}</div>
          </div></Reveal>))}
        <Head kicker="Case studies" title="Engineering in Practice" sub="Real client projects built for production and used in day-to-day operations—not demo concepts." />
        <div className="cases">{C.caseStudies.map(c => (
          <Reveal key={c.title} className="case"><h3>{c.title}</h3>
            <dl><dt>Problem</dt><dd>{c.problem}</dd><dt>Approach</dt><dd>{c.approach}</dd><dt>Technology</dt><dd>{c.tech}</dd><dt>Outcome</dt><dd>{c.result}</dd></dl>
          </Reveal>))}</div>
      </div></section>

      <section id="expertise"><div className="wrap">
        <Head kicker="Expertise" title="Technical expertise" />
        <div className="skills">{C.skills.map(s => (
          <Reveal key={s.name}><div className="skill"><h3>{s.name}</h3><div className="tags">{s.items.map(i => <span key={i}>{i}</span>)}</div></div></Reveal>))}</div>

        <Head kicker="Approach" title="End-to-End Product Management" sub="I work across the complete product lifecycle — requirements, architecture, Android/Flutter development, backend/API development, database integration, third-party integrations, testing, deployment, production debugging, maintenance, and continuous improvement." />
        <div className="pillars">{C.pillars.map(p => <Reveal key={p.title}><div className="pillar"><h3>{p.title}</h3><p>{p.text}</p></div></Reveal>)}</div>

        <div className="two mt2">
          <Reveal><h3 className="sh">Education</h3>{C.education.map(e => <div className="edu" key={e.degree}><b>{e.degree}</b><p>{e.school}</p><small>{e.meta}</small></div>)}</Reveal>
          <Reveal><h3 className="sh">Certifications</h3><div className="tags">{C.certifications.map(c => <span key={c}>{c}</span>)}</div></Reveal>
        </div>
      </div></section>

      <section id="contact" className="contact"><div className="wrap center">
        <Reveal><h2>Have a product idea or technology challenge?</h2><p className="lead">Let’s build something meaningful.</p>
          <div className="btns c">
            <a className="btn primary" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="btn" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="btn" href={mail}>Email</a>
          </div></Reveal>
      </div></section>
    </main>

    <footer><div className="wrap foot">
      <div><b>{site.name}</b><p>{site.roles}</p><p>ZepGo</p></div>
      <div className="flinks"><a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={mail}>Email</a></div>
      <small>Copyright 2026 Rahul Zala</small>
    </div></footer>
  </>)
}
