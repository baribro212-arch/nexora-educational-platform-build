import { useEffect, useRef, type ReactNode } from 'react'

interface Props {
  open: boolean
  onClose: () => void
  label: string
  className?: string
  children: ReactNode
}

/** A native modal dialog: focus stays inside, and Escape or a press on the backdrop closes it. */
export function Modal({ open, onClose, label, className = '', children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog ref={ref} aria-label={label} onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()} className={`bg-paper ${className}`}>
      {open ? children : null}
    </dialog>
  )
}
