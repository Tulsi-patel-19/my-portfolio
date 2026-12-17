import { useReveal } from '../hooks/useReveal'
import { ACHIEVEMENTS } from '../data/portfolio'

export default function Achievements() {
  const r1 = useReveal(); const r2 = useReveal(); const r3 = useReveal()
  return (
    <section id="achievements" className="section-wrap">
      <p ref={r1} className="reveal section-path">~/achievements</p>
      <h2 ref={r2} className="reveal section-title">
        Achieve<span style={{ color: 'var(--accent)' }}>ments</span>
      </h2>
      <div
        ref={r3}
        className="reveal grid gap-4"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}
      >
        {ACHIEVEMENTS.map(({ title, desc }) => (
          <div
            key={title}
            className="grid gap-1 transition-all duration-200 cursor-default"
            style={{
              background: 'var(--bg-raise)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              padding: '1.4rem 1.5rem',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = 'var(--accent)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = 'var(--border)' }}
          >
            <span className="font-mono" style={{ color: 'var(--accent)', fontSize: '1.1rem' }} aria-hidden="true">★</span>
            <h3 className="font-head" style={{ fontSize: '1.02rem', color: 'var(--text)' }}>{title}</h3>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.92rem' }}>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
