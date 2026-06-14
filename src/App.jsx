import { useRef, useState, useEffect } from 'react'
import { motion, useInView, animate, useScroll, useTransform } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

/* Scroll-reveal wrapper */
function Reveal({ children, delay = 0, y = 26, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-70px' })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

/* Number that counts up when scrolled into view */
function CountUp({ to, prefix = '', suffix = '', decimals = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, { duration: 1.6, ease: EASE, onUpdate: (v) => setVal(v) })
    return () => controls.stop()
  }, [inView, to])
  return (
    <span ref={ref}>
      {prefix}
      {val.toLocaleString('en-US', { maximumFractionDigits: decimals })}
      {suffix}
    </span>
  )
}

/* Inline vector icons */
const Icon = {
  mail: (p) => (<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>),
  ig: (p) => (<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>),
  phone: (p) => (<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>),
  globe: (p) => (<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18"/></svg>),
  arrow: (p) => (<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>),
  bolt: (p) => (<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" {...p}><path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13z"/></svg>),
}

/* Image tile with graceful fallback */
function Shot({ src, alt, ghost, badge }) {
  const [ok, setOk] = useState(true)
  return (
    <div className="work-visual">
      {ok ? <img src={src} alt={alt} onError={() => setOk(false)} /> : <span className="ghost accent">{ghost}</span>}
      {badge && <span className="badge-wip">{badge}</span>}
    </div>
  )
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="logo">Amen Salem<span>.</span></a>
        <div className="nav-right">
          <span className="avail"><span className="live" />Available · full-time, on-site Tunis</span>
          <a href="#contact" className="nav-cta">Hire me</a>
        </div>
      </div>
    </nav>
  )
}

function Hero() {
  const line1 = ['I', 'write', 'words']
  const line2 = ['that', 'make', 'people']
  return (
    <header className="hero wrap" id="top">
      <Reveal>
        <span className="eyebrow"><span className="dot" />Direct-Response Copywriter · Tunis</span>
      </Reveal>
      <h1 style={{ marginTop: 24 }}>
        {[line1, line2].map((line, li) => (
          <div key={li} style={{ overflow: 'hidden' }}>
            {line.map((w, i) => (
              <motion.span
                key={w + i}
                className="hero-word"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.15 + (li * line.length + i) * 0.06 }}
                style={{ marginRight: '0.22em' }}
              >
                {w}
              </motion.span>
            ))}
          </div>
        ))}
        <div style={{ overflow: 'hidden' }}>
          <motion.span
            className="hero-word accent"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
          >
            buy.
          </motion.span>
        </div>
      </h1>
      <Reveal delay={0.7}>
        <p className="sub">
          Ads, landers, scripts and emails, built on the psychology behind every buying decision.
          My first week running my own store, my copy did <b>3,500 TND</b> in the Tunisian market.
          Now imagine it pointed at your brands.
        </p>
      </Reveal>
      <Reveal delay={0.85}>
        <div className="hero-cta">
          <a href="#work" className="btn btn-primary">See the work <Icon.arrow /></a>
          <a href="#offer" className="btn btn-ghost">Get a free sample</a>
        </div>
      </Reveal>
      <Reveal delay={1}>
        <div className="scrollcue"><span className="line" />Scroll</div>
      </Reveal>
    </header>
  )
}

function Marquee() {
  const items = ['Ads', 'Landing Pages', 'VSL Scripts', 'Email Flows', 'Hooks', 'Offers', 'UGC Scripts', 'Funnels']
  const row = (<span>{items.map((it, i) => (<span key={i}>{it} <em>✦</em> </span>))}</span>)
  return (<div className="marquee"><div className="marquee-track">{row}{row}</div></div>)
}

function Stats() {
  return (
    <section className="wrap" aria-label="Proof">
      <div className="stats">
        <Reveal>
          <div className="stat">
            <div className="num accent"><CountUp to={3500} suffix=" TND" /></div>
            <div className="lbl">Revenue in my <b>first week</b> of e-commerce, from ad copy and creative I wrote and tested myself.</div>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="stat">
            <div className="num"><CountUp to={100} suffix="%" /></div>
            <div className="lbl">Of conversion-event.com (every word and the full design) built solo.</div>
          </div>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="stat">
            <div className="num"><CountUp to={2} /></div>
            <div className="lbl">Languages I write to convert in: English (specialty) and Arabic (proven in-market).</div>
          </div>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="stat">
            <div className="num">0&rarr;1</div>
            <div className="lbl">I build offers and funnels from scratch, not just tweak what already exists.</div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Services() {
  const svc = [
    ['01', 'Ads', 'Scroll-stopping hooks and primary text for Meta and TikTok. The kind that earn the click and the sale, not just the like.'],
    ['02', 'Landing Pages', 'Long-form and VSL landers structured on a real buying argument: problem, mechanism, proof, offer, close.'],
    ['03', 'Scripts', 'VSL, UGC and short-form video scripts that hold attention in the first 3 seconds and move people to act.'],
    ['04', 'Emails', 'Launch sequences, abandoned-cart and retention flows that turn a quiet list into repeatable revenue.'],
  ]
  return (
    <section className="wrap" id="services">
      <Reveal><div className="section-label">What I write</div></Reveal>
      <Reveal delay={0.05}><h2 className="h-big">The exact four things you're hiring for.</h2></Reveal>
      <div className="svc-grid">
        {svc.map(([idx, t, d], i) => (
          <Reveal key={idx} delay={i * 0.07}>
            <div className="svc">
              <div className="idx">{idx}</div>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.1}>
        <div className="ai-band">
          <span className="ico"><Icon.bolt /></span>
          <div>
            <h4>AI-accelerated workflow</h4>
            <p>I pair direct-response fundamentals with an AI-powered process: more angles, more variations and faster turnaround, without losing the buying psychology that makes copy actually convert. You get more tested copy, in less time.</p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

function Work() {
  return (
    <section className="wrap" id="work">
      <Reveal><div className="section-label">Selected work</div></Reveal>
      <Reveal delay={0.05}><h2 className="h-big">Real money. Real funnels. My own skin in the game.</h2></Reveal>
      <div className="work">
        <Reveal>
          <article className="work-card">
            <div>
              <span className="tag">Funnel · Copy + Design · Solo build</span>
              <h3>Conversion Event</h3>
              <p>A pay-on-profit webinar agency. I wrote and designed the entire funnel: the landing page, the VSL script, the email and DM sequences, and the offer itself. Every word, every section, every pixel, me.</p>
              <div className="res">
                <div className="r"><div className="v accent">100%</div><div className="k">written + designed solo</div></div>
                <div className="r"><div className="v">A&rarr;Z</div><div className="k">offer · copy · UX</div></div>
              </div>
              <a className="link" href="https://www.conversion-event.com" target="_blank" rel="noopener noreferrer">Visit conversion-event.com <Icon.arrow /></a>
            </div>
            <Shot src="/conversion-event.png" alt="Conversion Event landing page" ghost="CE" badge="Still under construction" />
          </article>
        </Reveal>
        <Reveal delay={0.08}>
          <article className="work-card">
            <div>
              <span className="tag">E-commerce · Paid ads · Arabic copy</span>
              <h3>3,500 TND in week one</h3>
              <p>I launched my own store selling complément alimentaire, wrote the Arabic ad copy, built the creative, and did 3,500 TND in revenue in the first week on cold local traffic. My own money on the line. Proof I can sell where it's hardest.</p>
              <div className="res">
                <div className="r"><div className="v accent">3,500 TND</div><div className="k">first-week revenue</div></div>
                <div className="r"><div className="v">$0.59</div><div className="k">cost per purchase (best campaign)</div></div>
              </div>
            </div>
            <Shot src="/ad-results.png" alt="Meta ad campaign results: purchases and cost per result" ghost="AD" />
          </article>
        </Reveal>
      </div>
    </section>
  )
}

function Offer() {
  return (
    <section className="wrap offer" id="offer">
      <Reveal><div className="section-label" style={{ justifyContent: 'center' }}>See it on your brand</div></Reveal>
      <Reveal delay={0.05}><h2 className="h-big" style={{ margin: '0 auto' }}>Want to see me write for your brand?</h2></Reveal>
      <Reveal delay={0.1}>
        <p className="lead" style={{ margin: '24px auto 0' }}>
          Give me one product and one problem, and I'll write you a free sample: an ad, an email, or a hook. No strings.
          The fastest way to know if I'm your guy is to watch me do it on your actual brand.
        </p>
      </Reveal>
      <Reveal delay={0.15}>
        <div className="offer-cta">
          <a className="btn btn-primary" href="mailto:amen@conversion-event.com?subject=Free%20copy%20sample%20request">Message me for a free sample <Icon.arrow /></a>
          <a className="btn btn-ghost" href="https://instagram.com/amensalemm" target="_blank" rel="noopener noreferrer">DM me on Instagram</a>
        </div>
      </Reveal>
      <Reveal delay={0.2}><p className="offer-small">Pick any brand. I'll turn it around fast.</p></Reveal>
    </section>
  )
}

function Approach() {
  const items = [
    ['01', 'Start with the human', 'Every sale is a decision made by a nervous system, not a spreadsheet. I write to the fear, the desire and the objection first. Features come last.'],
    ['02', 'Earn every line', "The only job of the first line is to make them read the second. I cut anything that doesn't move the reader one inch closer to buying."],
    ['03', 'Write to be measured', 'Hooks, angles and subject lines are variables to test, not opinions to defend. The data picks the winner, not my ego.'],
  ]
  return (
    <section className="wrap" id="approach">
      <Reveal><div className="section-label">How I think</div></Reveal>
      <Reveal delay={0.05}><h2 className="h-big">Copy isn't decoration. It's <span className="accent">psychology with a deadline.</span></h2></Reveal>
      <div className="appr-grid">
        {items.map(([n, t, d], i) => (
          <Reveal key={n} delay={i * 0.08}>
            <div className="appr"><div className="n">{n}</div><h4>{t}</h4><p>{d}</p></div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Portrait() {
  const [ok, setOk] = useState(true)
  return (
    <div className="about-photo">
      {ok ? <img src="/me.jpg" alt="Amen Salem" onError={() => setOk(false)} /> : <span className="ph-fallback">AS</span>}
    </div>
  )
}

function About() {
  return (
    <section className="wrap" id="about">
      <Reveal><div className="section-label">Who's writing this</div></Reveal>
      <div className="about" style={{ marginTop: 24 }}>
        <Reveal><Portrait /></Reveal>
        <Reveal delay={0.1}>
          <div className="about-text">
            <h2 className="h-big" style={{ marginBottom: 24 }}>Self-taught. Self-funded. Already doing the work.</h2>
            <div className="body">
              <p>I'm <b>Amen Salem</b>, a direct-response copywriter from Tunis. I learned the craft the hard way: studying the principles of buying psychology (through Tyson 4D's training, all in English), then putting my own money on the line to test whether they actually worked.</p>
              <p>They did. I sold supplements on my own store and hit <b>3,500 TND in my first week</b> from Arabic ad copy and creative I made myself. Then I built <b>Conversion Event</b>, a complete webinar-agency funnel, writing and designing every piece of it alone.</p>
              <p>I don't wait for permission to do the work. Point me at a brand and I'm already three drafts deep. What I want now is to do it at a higher level, pushed by a team that's better than me.</p>
            </div>
            <div className="facts" style={{ marginTop: 24 }}>
              <div className="row"><span className="k">Based</span><span className="v">Manar 1, Tunis</span></div>
              <div className="row"><span className="k">Availability</span><span className="v">Full-time, on-site (Lac 1)</span></div>
              <div className="row"><span className="k">Writes in</span><span className="v">English (specialty), Arabic (in-market)</span></div>
              <div className="row"><span className="k">Formats</span><span className="v">Ads, Landers, VSL/UGC, Emails</span></div>
              <div className="row"><span className="k">Process</span><span className="v">AI-accelerated copywriting</span></div>
              <div className="row"><span className="k">Trained by</span><span className="v">Tyson 4D + 3,500 TND of real testing</span></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="wrap contact" id="contact">
      <Reveal><div className="section-label" style={{ justifyContent: 'center' }}>The next move</div></Reveal>
      <Reveal delay={0.05}><h2>Let's make your brands <span className="accent">print.</span></h2></Reveal>
      <Reveal delay={0.1}>
        <p className="lead">I'm in Tunis, ready on-site at Lac 1, and I can turn around a test brief tomorrow. Give me a product and a problem, and I'll give you copy that sells.</p>
      </Reveal>
      <Reveal delay={0.15}>
        <div className="contact-links">
          <a className="cl" href="mailto:amen@conversion-event.com"><span className="ic"><Icon.mail /></span>amen@conversion-event.com</a>
          <a className="cl" href="https://instagram.com/amensalemm" target="_blank" rel="noopener noreferrer"><span className="ic"><Icon.ig /></span>@amensalemm</a>
          <a className="cl" href="tel:+21656069608"><span className="ic"><Icon.phone /></span>+216 56 069 608</a>
          <a className="cl" href="https://www.conversion-event.com" target="_blank" rel="noopener noreferrer"><span className="ic"><Icon.globe /></span>conversion-event.com</a>
        </div>
      </Reveal>
    </section>
  )
}

export default function App() {
  const { scrollYProgress } = useScroll()
  const barW = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <>
      <div className="bg-fx"><span className="orb o1" /><span className="orb o2" /><span className="orb o3" /></div>
      <div className="grain" />
      <motion.div style={{ position: 'fixed', top: 0, left: 0, height: 3, background: 'var(--accent-grad)', width: barW, zIndex: 200 }} />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Services />
        <Work />
        <Offer />
        <Approach />
        <About />
        <Contact />
      </main>
      <footer>
        <div className="wrap">Written and built by <span className="accent">Amen Salem</span> (yes, including this page). © 2026</div>
      </footer>
    </>
  )
}
