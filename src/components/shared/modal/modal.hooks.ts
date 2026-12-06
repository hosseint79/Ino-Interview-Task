import { useEffect, useRef, useState } from 'react'

const useModal = (onClose: () => void) => {
  const dialogRef = useRef<HTMLDivElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const [closing, setClosing] = useState(false)

  const close = () => {
    if (timer.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onClose()
      return
    }
    setClosing(true)
    timer.current = setTimeout(onClose, 180)
  }

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    return () => {
      clearTimeout(timer.current)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [])

  return { dialogRef, closing, close }
}
export { useModal }
