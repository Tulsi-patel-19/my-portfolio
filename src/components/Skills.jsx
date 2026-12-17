import { useReveal } from '../hooks/useReveal'
import { SKILLS } from '../data/portfolio'

function SkillCard({ num, label, tags }) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className="reveal transition-all duration-200 cursor-default"
      style={{
        background: 'var(--bg-raise)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '1.3rem 1.4rem',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)'
        e.currentTarget.style.borderColor = 'var(--accent)'
        e.currentTarget.style.boxShadow = 'var(--shadow)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = ''
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.boxShadow = ''
      }}
    >
      <h3
        className="font-mono mb-3"
        style={{ fontSize: '0.85rem', color: 'var(--accent)', letterSpacing: '0.04em' }}
      >
        {num} · {label}
      </h3>
      <ul className="flex flex-wrap gap-2" style={{ listStyle: 'none' }}>
        {tags.map(tag => (
          <li
            key={tag}
            className="font-mono transition-colors duration-200 cursor-default"
            style={{
              fontSize: '0.8rem',
              color: 'var(--text)',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 6,
              padding: '0.3rem 0.7rem',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text)' }}
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Skills() {
  const r1 = useReveal(); const r2 = useReveal()
  return (
    <section id="skills" className="section-wrap">
      <p ref={r1} className="reveal section-path">~/skills</p>
      <h2 ref={r2} className="reveal section-title">
        Tech <span style={{ color: 'var(--accent)' }}>Stack</span>
      </h2>
      <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
        {SKILLS.map(s => <SkillCard key={s.num} {...s} />)}
      </div>
    </section>
  )
}
