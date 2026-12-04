import { useId, useState, type ReactNode } from 'react'
export default function Accordion({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  return (
    <div className="acc">
      <h2><button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>{title}<span aria-hidden="true">{open ? '−' : '+'}</span></button></h2>
      <div id={id} role="region" aria-label={title} hidden={!open} className="acc-body">{children}</div>
    </div>
  )
}
