import { useReveal } from '../hooks/useReveal'

export default function Career() {
  const r1 = useReveal(); const r2 = useReveal(); const r3 = useReveal()
  return (
    <section id="career" className="section-wrap">
      <p ref={r1} className="reveal section-path">~/career</p>
      <h2 ref={r2} className="reveal section-title">
        Developer <span style={{ color: 'var(--accent)' }}>Journey</span>
      </h2>
      <div
        ref={r3}
        className="reveal grid gap-4"
        style={{ maxWidth: 780, color: 'var(--text-dim)', fontSize: '1.02rem' }}
      >
        <p>
          My entry into software came through the languages first: C and C++ taught me to think
          about memory, pointers, and exact behaviour, and that habit still shapes how I write
          JavaScript and Python today.
        </p>
        <p>
          From there I moved toward the web and found my ground on the server side. Node.js and
          Express became my default tools for building REST APIs, backed by MongoDB and SQL. The
          two projects on this page came out of that phase — one to measure and cache API calls,
          one to bring AI-generated practice into a secure authenticated app.
        </p>
        <p>
          Right now the pattern is simple: study the fundamentals in class, then build something
          that uses them. Each project adds a piece I didn't have before — caching, auth, hashing,
          AI integration — and each one raises the bar for the next.
        </p>
      </div>
    </section>
  )
}
