import { useState, useEffect, useRef } from 'react'

export function useTyping(roles) {
  const [displayed, setDisplayed] = useState('')
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const indexRef = useRef(0)
  const timeoutRef = useRef(null)

  useEffect(() => {
    if (reduceMotion) {
      setDisplayed(roles[0])
      return
    }

    let cancelled = false

    function typeRole(role) {
      return new Promise(resolve => {
        let i = 0
        const step = () => {
          if (cancelled) return
          i++
          setDisplayed(role.slice(0, i))
          if (i < role.length) {
            timeoutRef.current = setTimeout(step, 70 + Math.random() * 60)
          } else {
            timeoutRef.current = setTimeout(resolve, 1800)
          }
        }
        step()
      })
    }

    function eraseRole() {
      return new Promise(resolve => {
        let text = roles[indexRef.current]
        const step = () => {
          if (cancelled) return
          text = text.slice(0, -1)
          setDisplayed(text)
          if (text.length) {
            timeoutRef.current = setTimeout(step, 35)
          } else {
            timeoutRef.current = setTimeout(resolve, 350)
          }
        }
        step()
      })
    }

    async function loop() {
      for (;;) {
        if (cancelled) break
        await typeRole(roles[indexRef.current])
        if (cancelled) break
        await eraseRole()
        indexRef.current = (indexRef.current + 1) % roles.length
      }
    }

    loop()

    return () => {
      cancelled = true
      clearTimeout(timeoutRef.current)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return displayed
}
