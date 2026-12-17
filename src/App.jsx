import { useTheme } from './hooks/useTheme'
import Navbar      from './components/Navbar'
import Hero        from './components/Hero'
import About       from './components/About'
import Skills      from './components/Skills'
import Career      from './components/Career'
import Education   from './components/Education'
import Projects    from './components/Projects'
import Achievements from './components/Achievements'
import Contact     from './components/Contact'
import Footer      from './components/Footer'

export default function App() {
  const { theme, toggle } = useTheme()

  return (
    <>
      <a className="skip-link" href="#about">Skip to content</a>
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Career />
        <Education />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
