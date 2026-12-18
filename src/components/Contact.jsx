import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { SOCIAL } from '../data/portfolio'

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Web3Forms integration (https://api.web3forms.com/submit).
 * The access key is read from VITE_WEB3FORMS_ACCESS_KEY (.env locally,
 * Environment Variables on Vercel) — never hard-code it here.
 */
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

export default function Contact() {
  const r1 = useReveal(); const r2 = useReveal()
  const r3 = useReveal(); const r4 = useReveal()
  const r5 = useReveal()

  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', text: '' }) // type: 'success' | 'error'
  const [sending, setSending] = useState(false)

  const update = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    // clear a field's error as soon as the user edits it again
    setErrors((errs) => ({ ...errs, [name]: undefined }))
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Please enter your full name.'
    if (!form.email.trim()) errs.email = 'Please enter your email address.'
    else if (!EMAIL_RE.test(form.email.trim())) errs.email = 'Please enter a valid email address.'
    if (!form.subject.trim()) errs.subject = 'Please enter a subject.'
    if (!form.message.trim()) errs.message = 'Please write a message.'
    return errs
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    if (sending) return // guard against duplicate submissions

    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      setStatus({ type: 'error', text: 'Please fix the highlighted fields and try again.' })
      return
    }

    if (!ACCESS_KEY) {
      setStatus({
        type: 'error',
        text: 'The contact form is not configured: VITE_WEB3FORMS_ACCESS_KEY is missing.',
      })
      return
    }

    setErrors({})
    setSending(true)
    setStatus({ type: '', text: '' })

    // Official Web3Forms pattern: FormData + fetch POST
    const formData = new FormData(event.target)
    formData.append('access_key', ACCESS_KEY)
    formData.append('from_name', 'Portfolio Contact Form')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()

      if (data.success) {
        setStatus({ type: 'success', text: "Message sent successfully — I'll get back to you soon!" })
        setForm(EMPTY_FORM) // reset only after a successful submission
        event.target.reset()
      } else {
        setStatus({ type: 'error', text: data.message || 'Your message could not be sent. Please try again.' })
      }
    } catch {
      setStatus({
        type: 'error',
        text: 'Something went wrong while sending your message. Please check your connection and try again.',
      })
    } finally {
      setSending(false)
    }
  }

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

      {/* ---- Contact form (Web3Forms) ---- */}
      <form
        ref={r4}
        onSubmit={onSubmit}
        noValidate
        className="reveal contact-form"
      >
        {/* Web3Forms spam protection (honeypot) — must stay hidden */}
        <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

        <div className="contact-grid">
          <Field label="Full Name" error={errors.name}>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={update}
              placeholder="Your name"
              className="contact-input"
              aria-invalid={errors.name ? 'true' : undefined}
            />
          </Field>
          <Field label="Email Address" error={errors.email}>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={update}
              placeholder="you@example.com"
              className="contact-input"
              aria-invalid={errors.email ? 'true' : undefined}
            />
          </Field>
        </div>
        <Field label="Subject" error={errors.subject}>
          <input
            type="text"
            name="subject"
            value={form.subject}
            onChange={update}
            placeholder="What is this about?"
            className="contact-input"
            aria-invalid={errors.subject ? 'true' : undefined}
          />
        </Field>
        <Field label="Message" error={errors.message}>
          <textarea
            name="message"
            value={form.message}
            onChange={update}
            placeholder="Tell me about it..."
            rows={5}
            className="contact-input"
            style={{ resize: 'vertical' }}
            aria-invalid={errors.message ? 'true' : undefined}
          />
        </Field>

        <div className="text-center">
          <button
            type="submit"
            disabled={sending}
            className="font-mono font-semibold transition-all duration-200"
            style={{
              padding: '0.75rem 1.75rem', borderRadius: 10,
              fontSize: '0.92rem',
              color: sending ? 'var(--text-dim)' : '#fff',
              background: sending ? 'var(--surface)' : 'var(--med-purple)',
              border: '1px solid transparent',
              boxShadow: 'var(--shadow)',
              cursor: sending ? 'not-allowed' : 'pointer',
              opacity: sending ? 0.8 : 1,
            }}
          >
            {sending ? 'Sending...' : 'Send Message'}
          </button>
          {status.text && (
            <p
              role="status"
              aria-live="polite"
              className="contact-status"
              style={{ color: status.type === 'success' ? 'var(--accent)' : 'var(--error)' }}
            >
              {status.text}
            </p>
          )}
        </div>
      </form>

      <div ref={r5} className="reveal flex flex-wrap justify-center gap-3" style={{ marginTop: '2rem' }}>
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

function Field({ label, error, children }) {
  return (
    <label className="contact-field block text-left">
      <span className="contact-label">{label}</span>
      {children}
      {error && <span className="contact-error" role="alert">{error}</span>}
    </label>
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
