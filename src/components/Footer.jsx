export default function Footer() {
  return (
    <footer
      className="text-center font-mono"
      style={{
        marginTop: '2rem',
        borderTop: '1px solid var(--border)',
        padding: '1.8rem 1rem',
        color: 'var(--text-faint)',
        fontSize: '0.82rem',
      }}
    >
      © {new Date().getFullYear()} Tulsi · built with React, Vite &amp; Tailwind CSS
    </footer>
  )
}
