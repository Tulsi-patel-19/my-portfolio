import { useReveal } from '../hooks/useReveal'
import { PROJECTS } from '../data/portfolio'

function ProjectCard({ num, title, desc, tags, demo, repo }) {
  const ref = useReveal()
  return (
    <article
      ref={ref}
      className="reveal relative transition-all duration-200"
      style={{
        background: 'var(--bg-raise)',
        border: '1px solid var(--border)',
        borderLeft: '3px solid var(--med-purple)',
        borderRadius: 'var(--radius)',
        padding: 'clamp(1.4rem,4vw,2rem)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)'
        e.currentTarget.style.borderColor = 'var(--accent)'
        e.currentTarget.style.borderLeftColor = 'var(--accent)'
        e.currentTarget.style.boxShadow = 'var(--shadow)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = ''
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.borderLeftColor = 'var(--med-purple)'
        e.currentTarget.style.boxShadow = ''
      }}
    >
      <header className="flex items-baseline gap-4 mb-3">
        <span className="font-mono font-semibold" style={{ color: 'var(--accent)', fontSize: '0.95rem' }}>{num}</span>
        <h3 className="font-head" style={{ fontSize: 'clamp(1.15rem,2.5vw,1.45rem)' }}>{title}</h3>
      </header>
      <p style={{ color: 'var(--text-dim)', maxWidth: 720 }}>{desc}</p>
      <ul className="flex flex-wrap gap-2 mt-4" style={{ listStyle: 'none' }}>
        {tags.map(t => (
          <li
            key={t}
            className="font-mono transition-colors duration-200"
            style={{
              fontSize: '0.8rem', color: 'var(--text)',
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 6, padding: '0.3rem 0.7rem',
            }}
          >{t}</li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2 mt-5">
        {/* <Chip href={demo} label="live_demo ↗" placeholder="Live demo URL" /> */}
        <Chip href={repo} label="source_code ↗" placeholder="GitHub repo URL" />
      </div>
    </article>
  )
}

function Chip({ href, label, placeholder }) {
  return (
    <a
      href={href || '#'}
      {...(href ? { target: '_blank', rel: 'noopener noreferrer' } : { 'data-placeholder': placeholder })}
      className="font-mono no-underline transition-colors duration-200"
      style={{
        display: 'inline-block',
        padding: '0.38rem 0.9rem',
        borderRadius: 8,
        border: '1px solid var(--border)',
        background: 'var(--surface)',
        color: 'var(--text-dim)',
        fontSize: '0.82rem',
      }}
      onMouseEnter={e => { e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.borderColor = 'var(--accent)' }}
      onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-dim)'; e.currentTarget.style.borderColor = 'var(--border)' }}
    >
      {label}
    </a>
  )
}


export default function Projects() {
  const r1 = useReveal(); const r2 = useReveal()
  return (
    <section id="projects" className="section-wrap">
      <p ref={r1} className="reveal section-path">~/projects</p>
      <h2 ref={r2} className="reveal section-title">
        Featured <span style={{ color: 'var(--accent)' }}>Projects</span>
      </h2>
      <div className="grid gap-5">
        {PROJECTS.map(p => <ProjectCard key={p.num} {...p} />)}
      </div>
    </section>
  )
}
