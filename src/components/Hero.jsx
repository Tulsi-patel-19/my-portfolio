import { useReveal } from '../hooks/useReveal'
import { useTyping } from '../hooks/useTyping'
import { TYPING_ROLES, SOCIAL } from '../data/portfolio'
import profilePhoto from '../assets/profile.jpg'

const GitHubIcon = () => (
  <svg width="1em" height="1em" viewBox="0 0 16 16" aria-hidden="true">
    <path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A7.995 7.995 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/>
  </svg>
)
const LinkedInIcon = () => (
  <svg width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z"/>
  </svg>
)

const DownloadIcon = () => (
  <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
)
const EyeIcon = () => (
  <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

// Resume PDF served from the public folder — place the file at public/Tulsi_Patel_Resume.pdf
const RESUME_URL = '/Tulsi_Patel_Resume.pdf'

const floats = [
  { text: '{ }',   cls: 'float-badge', style: { top: '-8px',  left: '6%',   animationDelay: '0s' } },
  { text: '</>',   cls: 'float-badge', style: { top: '22%',   right: '-14px', animationDelay: '1.4s' } },
  { text: ';',     cls: 'float-badge', style: { bottom: '20%', left: '-14px', animationDelay: '2.6s' } },
  { text: 'npm i', cls: 'float-badge', style: { bottom: '-4px', right: '18%', animationDelay: '0.8s' } },
  { text: '~$',    cls: 'float-badge', style: { top: '46%',   left: '-10px', animationDelay: '2s' } },
]

export default function Hero() {
  const typedText  = useTyping(TYPING_ROLES)
  const r1 = useReveal(); const r2 = useReveal(); const r3 = useReveal()
  const r4 = useReveal(); const r5 = useReveal(); const r6 = useReveal()

  return (
    <section
      id="hero"
      style={{
        minHeight: 'calc(100vh - var(--nav-h))',
        maxWidth: 1160,
        margin: '0 auto',
        padding: 'clamp(2.5rem,6vh,4rem) clamp(1.25rem,5vw,3.5rem) 0',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Split inner */}
      <div className="flex-1 grid items-center gap-8 md:gap-12 hero-inner">
        {/* Left */}
        <div>
          <p ref={r1} className="reveal font-mono mb-3" style={{ color: 'var(--text-faint)', fontSize: '0.9rem' }}>
            // hello world
          </p>

          <h1 ref={r2} className="reveal font-head font-extrabold" style={{ fontSize: 'clamp(2.3rem,6.5vw,4rem)', lineHeight: 1.1, letterSpacing: '-0.02em', color: 'var(--text)' }}>
            <span className="block font-semibold" style={{ fontSize: '0.5em', color: 'var(--text-dim)' }}>Hi, I'm</span>
            Tulsi Patel<span style={{ color: 'var(--accent)' }}>_</span>
          </h1>

          <p ref={r3} className="reveal font-mono font-semibold mt-4" style={{ fontSize: 'clamp(0.9rem,2vw,1.05rem)', color: 'var(--text-dim)' }}>
            <span style={{ color: 'var(--accent)' }}>IT Engineering Student</span> |{' '}
            <span aria-label="Backend Developer">{typedText}</span>
            <span className="caret" aria-hidden="true" />
          </p>

          <p ref={r4} className="reveal mt-5" style={{ maxWidth: 560, color: 'var(--text-dim)', fontSize: '1.02rem' }}>
            I like the part of software nobody sees from the outside — routing logic, REST APIs,
            database schemas, and the quiet satisfaction of a problem that finally gives in.
            I'm studying Information Technology at MBIT, and I build full-stack projects to learn
            how systems actually work.
          </p>

          <div ref={r5} className="reveal flex flex-wrap gap-3 mt-8">
            <BtnPrimary href="#contact">Contact Me</BtnPrimary>
            <BtnPrimary href={RESUME_URL} downloadName="Tulsi_Patel_Resume.pdf">
              <DownloadIcon /> Download Resume
            </BtnPrimary>
            <BtnGhost href={RESUME_URL} external>
              <EyeIcon /> View Resume
            </BtnGhost>
            <BtnGhost href={SOCIAL.github} external>
              <GitHubIcon /> GitHub
            </BtnGhost>
            <BtnGhost href={SOCIAL.linkedin} external>
              <LinkedInIcon /> LinkedIn
            </BtnGhost>
          </div>
        </div>

        {/* Right — avatar */}
        <div ref={r6} className="reveal flex justify-center items-center order-first md:order-last">
          <div className="relative" style={{ width: 'min(320px,70vw)', aspectRatio: '1' }}>
            <div className="avatar-ring" />
            <div
              className="absolute rounded-full overflow-hidden"
              style={{
                inset: 14,
                background: 'var(--bg-raise)',
                border: '1px solid var(--border)',
                boxShadow: 'inset 0 0 40px rgba(104,69,138,0.25)',
              }}
            >
              <img
                src={profilePhoto}
                alt="Tulsi Nayanbhai Patel"
                className="w-full h-full object-cover object-top rounded-full block"
              />
            </div>
            {floats.map((f, i) => (
              <span key={i} className={f.cls} style={f.style}>{f.text}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Tech strip */}
      <TechStrip />

      {/* Responsive grid style injected as a style tag trick via inline */}
      <style>{`
        .hero-inner {
          grid-template-columns: 1.15fr 0.85fr;
        }
        @media (max-width: 940px) {
          .hero-inner {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-inner p { margin-inline: auto; }
          .hero-inner .flex { justify-content: center; }
        }
      `}</style>
    </section>
  )
}

function BtnPrimary({ href, children, downloadName }) {
  return (
    <a
      href={href}
      {...(downloadName ? { download: downloadName } : {})}
      className="inline-flex items-center gap-2 font-mono font-semibold no-underline transition-all duration-200 hover:-translate-y-0.5"
      style={{
        padding: '0.75rem 1.5rem',
        borderRadius: 10,
        fontSize: '0.92rem',
        color: '#fff',
        background: 'var(--med-purple)',
        border: '1px solid transparent',
        boxShadow: 'var(--shadow)',
      }}
      onMouseEnter={e => e.currentTarget.style.background = 'var(--dark-purple)'}
      onMouseLeave={e => e.currentTarget.style.background = 'var(--med-purple)'}
    >
      {children}
    </a>
  )
}

function BtnGhost({ href, children, external }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="inline-flex items-center gap-2 font-mono font-semibold no-underline transition-all duration-200 hover:-translate-y-0.5"
      style={{
        padding: '0.75rem 1.5rem',
        borderRadius: 10,
        fontSize: '0.92rem',
        color: 'var(--text)',
        background: 'transparent',
        border: '1px solid var(--border-strong)',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface)'; e.currentTarget.style.borderColor = 'var(--accent)' }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'var(--border-strong)' }}
    >
      {children}
    </a>
  )
}

import { TECH_STRIP } from '../data/portfolio'

function TechStrip() {
  return (
    <div className="tech-strip" aria-label="Technologies I work with">
      <div className="tech-strip-track">
        {[0, 1].map(copy => (
          <ul key={copy} className="tech-strip-list">
            {TECH_STRIP.map(({ label, badge, ink }) => (
              <li key={label}>
                <span
                  className="font-mono font-semibold inline-block whitespace-nowrap transition-transform duration-200 hover:-translate-y-1"
                  style={{
                    fontSize: '0.92rem',
                    color: ink || 'var(--text)',
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderLeft: `3px solid ${badge}`,
                    borderRadius: 8,
                    padding: '0.45rem 1rem',
                  }}
                >
                  {label}
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
