import { useEffect, useRef } from 'react'

const FOCUSABLE = 'a[href], button:not([disabled]), input, textarea, select, video[controls], [tabindex]:not([tabindex="-1"])'

// Open dialogs, oldest first. Only the last one reacts to the keyboard.
const openDialogs = []

// Modal behaviour for a full-screen overlay: takes focus, keeps Tab inside,
// closes on Escape, locks page scroll and returns focus on close. Focus goes back
// to where it was, or to the element `getReturnFocus` gives.
export function useDialog(onClose, getReturnFocus) {
  const ref = useRef(null)
  const latest = useRef({})

  useEffect(() => {
    latest.current = { onClose, getReturnFocus }
  })

  useEffect(() => {
    const node = ref.current
    const previous = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    openDialogs.push(node)
    node?.focus()

    const onKeyDown = (event) => {
      if (openDialogs.at(-1) !== node) return
      if (event.key === 'Escape') latest.current.onClose()
      if (event.key !== 'Tab' || !node) return

      const items = [...node.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null)
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && (document.activeElement === first || document.activeElement === node)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      openDialogs.splice(openDialogs.lastIndexOf(node), 1)
      document.body.style.overflow = previousOverflow
      const target = latest.current.getReturnFocus?.() ?? previous
      target?.focus?.({ preventScroll: true })
    }
  }, [])

  return ref
}
