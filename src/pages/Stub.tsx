import { useEffect } from 'react'
export default function Stub({ title, note }: { title: string; note: string }) {
  useEffect(() => { document.title = `${title} | TISETHOR (concept)` }, [title])
  return (
    <div className="container stub">
      <p className="eyebrow">STEP 2 SHELL</p>
      <h1>{title}</h1>
      <p>{note}</p>
    </div>
  )
}
