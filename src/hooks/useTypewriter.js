import { useEffect, useState } from 'react'

/**
 * Cycles through an array of phrases with a typing / deleting effect.
 */
export default function useTypewriter(phrases, { typingMs = 55, pauseMs = 1600, deletingMs = 30 } = {}) {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [text, setText] = useState('')
  const [mode, setMode] = useState('typing') // typing | pausing | deleting

  useEffect(() => {
    const current = phrases[phraseIndex % phrases.length]
    let timeout

    if (mode === 'typing') {
      if (text.length < current.length) {
        timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typingMs)
      } else {
        timeout = setTimeout(() => setMode('pausing'), pauseMs)
      }
    } else if (mode === 'pausing') {
      timeout = setTimeout(() => setMode('deleting'), pauseMs)
    } else if (mode === 'deleting') {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), deletingMs)
      } else {
        setPhraseIndex((i) => (i + 1) % phrases.length)
        setMode('typing')
      }
    }

    return () => clearTimeout(timeout)
  }, [text, mode, phraseIndex, phrases, typingMs, pauseMs, deletingMs])

  return text
}
