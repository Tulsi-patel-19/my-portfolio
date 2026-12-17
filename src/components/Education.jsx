import { useReveal } from '../hooks/useReveal'
import { EDUCATION } from '../data/portfolio'

export default function Education() {
  const r1 = useReveal(); const r2 = useReveal(); const r3 = useReveal()
  return (
    <section id="education" className="section-wrap">
      <p ref={r1} className="reveal section-path">~/education</p>
      <h2 ref={r2} className="reveal section-title">
        Edu<span style={{ color: 'var(--accent)' }}>cation</span>
      </h2>
      <ol ref={r3} className="reveal timeline">
        {EDUCATION.map(({ when, degree, where, detail }) => (
          <li key={when} className="relative pb-9 last:pb-0">
            <span className="timeline-dot" aria-hidden="true" />
            <div>
              <p className="font-mono" style={{ color: 'var(--accent)', fontSize: '0.8rem', letterSpacing: '0.05em' }}>
                {when}
              </p>
              <h3 className="font-head" style={{ fontSize: '1.15rem', marginTop: '0.3rem' }}>{degree}</h3>
              {where && <p style={{ color: 'var(--text-dim)', marginTop: '0.15rem' }}>{where}</p>}
              <p className="font-mono" style={{ color: 'var(--text)', fontSize: '0.9rem', marginTop: '0.4rem' }}>
                {detail}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
