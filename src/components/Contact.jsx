import { useReveal } from '../hooks/useReveal'
import { SOCIAL } from '../data/portfolio'

export default function Contact() {
  const r1 = useReveal(); const r2 = useReveal()
  const r3 = useReveal(); const r4 = useReveal()
  return (
    <section
      id="contact"
      className="section-wrap text-center"
      style={{ paddingBottom: 'clamp(3.5rem,8vw,6rem)' }}
    >
      <p ref={r1} className="reveal section-path" style={{ textAlign: 'center' }}>~/contact-me</p>
      <style>{`.section-path::before { content: "$ "; color: var(--accent); }`}</style>
      <h2 ref={r2} className="reveal section-title" style={{ textAlign: 'center' }}>
        Let's <span style={{ color: 'var(--accent)' }}>Connect</span>
      </h2>
      <p
        ref={r3}
        className="reveal"
        style={{
          color: 'var(--text-dim)',
          maxWidth: 480,
          margin: '-0.8rem auto 2rem',
        }}
      >
        Have a problem worth solving, a project to build, or a backend role to talk about?
        My inbox is open.
      </p>
      <div ref={r4} className="reveal flex flex-wrap justify-center gap-3">
        <a
          href={`mailto:${SOCIAL.email}`}
          className="inline-flex items-center gap-2 font-mono font-semibold no-underline transition-all duration-200 hover:-translate-y-0.5"
          style={{
            padding: '0.75rem 1.5rem', borderRadius: 10,
            fontSize: '0.92rem', color: '#fff',
            background: 'var(--med-purple)',
            border: '1px solid transparent', boxShadow: 'var(--shadow)',
          }}
        >
          {SOCIAL.email}
        </a>
        <SocialBtn href={SOCIAL.github} label="GitHub" />
        <SocialBtn href={SOCIAL.linkedin} label="LinkedIn" />
      </div>
    </section>
  )
}

function SocialBtn({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 font-mono font-semibold no-underline transition-all duration-200 hover:-translate-y-0.5"
      style={{
        padding: '0.75rem 1.5rem', borderRadius: 10,
        fontSize: '0.92rem', color: 'var(--text)',
        background: 'transparent',
        border: '1px solid var(--border-strong)',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface)'; e.currentTarget.style.borderColor = 'var(--accent)' }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'var(--border-strong)' }}
    >
      {label}
    </a>
  )
}
