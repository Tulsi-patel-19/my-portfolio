import { useState } from 'react'
import { NAV_LINKS } from '../data/portfolio'

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  return (
    <header
      className="sticky top-0 z-50 flex items-center justify-between gap-4"
      style={{
        height: 'var(--nav-h)',
        padding: '0 clamp(1.25rem, 5vw, 3.5rem)',
        background: 'var(--nav-bg)',
        backdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      {/* Logo */}
      <a
        href="#hero"
        aria-label="Tulsi Patel — home"
        className="flex items-center gap-2 font-head font-extrabold text-xl no-underline"
        style={{ color: 'var(--text)', letterSpacing: '0.01em' }}
      >
        <span
          className="font-mono"
          style={{
            color: 'var(--accent)',
            border: '1px solid var(--border-strong)',
            borderRadius: 8,
            padding: '0.1rem 0.45rem',
            background: 'var(--surface)',
          }}
        >
          &lt;/&gt;
        </span>
        Tulsi
      </a>

      {/* Desktop nav */}
      <nav
        id="navLinks"
        aria-label="Primary"
        className={`items-center gap-8 ${open ? 'mobile-nav-open' : 'hidden md:flex'}`}
        style={
          open
            ? {
                position: 'absolute',
                top: 'var(--nav-h)',
                left: 0,
                right: 0,
                flexDirection: 'column',
                alignItems: 'flex-start',
                padding: 'clamp(1.25rem,5vw,3.5rem)',
                paddingTop: '1.2rem',
                paddingBottom: '1.5rem',
                background: 'var(--nav-bg)',
                backdropFilter: 'blur(14px)',
                borderBottom: '1px solid var(--border)',
                gap: '0.9rem',
              }
            : {}
        }
      >
        {NAV_LINKS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            onClick={close}
            className="font-mono text-sm no-underline transition-colors duration-200"
            style={{ color: 'var(--text-dim)', paddingBottom: '2px', borderBottom: '2px solid transparent' }}
            onMouseEnter={e => {
              e.currentTarget.style.color = 'var(--text)'
              e.currentTarget.style.borderBottomColor = 'var(--accent)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = 'var(--text-dim)'
              e.currentTarget.style.borderBottomColor = 'transparent'
            }}
          >
            <span style={{ color: 'var(--accent)' }}>_</span>{label}
          </a>
        ))}
      </nav>

      {/* Actions */}
      <div className="flex items-center gap-3">
        {/* Theme toggle */}
        <button
          onClick={onToggleTheme}
          aria-label="Toggle light and dark theme"
          title="Toggle theme"
          className="grid place-items-center cursor-pointer transition-transform duration-200 hover:-translate-y-px"
          style={{
            width: 38, height: 38,
            borderRadius: 10,
            border: '1px solid var(--border)',
            background: 'var(--surface)',
            color: 'var(--text)',
            fontSize: '1rem',
          }}
        >
          ◐
        </button>

        {/* Hamburger */}
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="navLinks"
          onClick={() => setOpen(o => !o)}
          className={`md:hidden flex flex-col gap-[5px] bg-transparent border-0 cursor-pointer p-1 ${open ? 'ham-open' : ''}`}
        >
          {[0,1,2].map(i => (
            <span
              key={i}
              className="block transition-all duration-200"
              style={{ width: 22, height: 2, borderRadius: 2, background: 'var(--text)' }}
            />
          ))}
        </button>
      </div>
    </header>
  )
}
