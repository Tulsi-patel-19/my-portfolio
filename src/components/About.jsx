import { useReveal } from '../hooks/useReveal'
import { ABOUT_FOCUS } from '../data/portfolio'

export default function About() {
  const r1 = useReveal(); const r2 = useReveal()
  const r3 = useReveal(); const r4 = useReveal()

  return (
    <section id="about" className="section-wrap">
      <p ref={r1} className="reveal section-path">~/about</p>
      <h2 ref={r2} className="reveal section-title">
        About <span style={{ color: 'var(--accent)' }}>Me</span>
      </h2>

      <div
        ref={r3}
        className="reveal grid gap-6 md:gap-10 items-start"
        style={{ gridTemplateColumns: 'clamp(1fr,1fr,1fr)' }}
      >
        {/* Two-col on md+ */}
        <style>{`.about-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: clamp(1.5rem,4vw,3rem); } @media(max-width:760px){.about-grid{grid-template-columns:1fr;}}`}</style>
        <div className="about-grid">
          <div className="grid gap-4" style={{ color: 'var(--text-dim)', fontSize: '1.02rem' }}>
            <p>
              I'm Tulsi Nayanbhai Patel, a B.Tech Information Technology student at MBIT, CVM
              University (2024–2028). What pulled me into programming was the debugging more than
              the demos — the moment a tangled problem resolves into something small and correct.
            </p>
            <p>
              Most of my energy goes to the backend: designing REST APIs with Node.js and Express,
              wiring them to MongoDB and SQL databases, and getting the application logic right
              before touching a single style. When I build something, I also build the messy,
              useful parts around it — request history, caching layers, authentication.
            </p>
            <p>
              Alongside that, I keep the fundamentals honest: data structures and algorithms,
              DBMS, and operating systems. I learn best by shipping practical applications and
              then taking them apart to see where they bend.
            </p>
          </div>

          <ul
            ref={r4}
            className="reveal font-mono grid"
            style={{
              listStyle: 'none',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              padding: '1.3rem 1.4rem',
              gap: '0.6rem',
              fontSize: '0.9rem',
              color: 'var(--text-dim)',
            }}
          >
            {ABOUT_FOCUS.map(item => (
              <li key={item}>
                <span style={{ color: 'var(--accent)', marginRight: '0.5rem' }}>▸</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
