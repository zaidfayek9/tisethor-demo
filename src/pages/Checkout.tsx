import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { money } from '../data/products'
import { useBag } from '../state/bag'
import { useTotals } from './Bag'

const FIELDS = [
  { id: 'email', label: 'Email', type: 'email', auto: 'email', hint: 'Sample address, for example name@example.com' },
  { id: 'name', label: 'Full name', type: 'text', auto: 'off', hint: 'Sample name' },
  { id: 'address', label: 'Address', type: 'text', auto: 'off', hint: 'Sample street address' },
  { id: 'city', label: 'City', type: 'text', auto: 'off', hint: '' },
  { id: 'postal', label: 'Postal code', type: 'text', auto: 'off', hint: '' },
] as const
type Id = (typeof FIELDS)[number]['id']

function check(id: Id, v: string): string {
  const t = v.trim()
  if (!t) return `Enter ${id === 'email' ? 'an email address' : id === 'name' ? 'a name' : id === 'postal' ? 'a postal code' : id === 'address' ? 'an address' : `a ${id}`}.`
  if (id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t)) return 'Enter an email address in the format name@example.com.'
  if (id === 'postal' && !/^[A-Za-z0-9 -]{3,10}$/.test(t)) return 'Postal code should be 3 to 10 letters or numbers.'
  return ''
}

export default function Checkout() {
  const { lines, placeOrder } = useBag()
  const { items, total } = useTotals()
  const nav = useNavigate()
  const done = useRef(false)
  const summary = useRef<HTMLDivElement>(null)
  const [vals, setVals] = useState<Record<Id, string>>({ email: '', name: '', address: '', city: '', postal: '' })
  const [errs, setErrs] = useState<Partial<Record<Id, string>>>({})
  const [touched, setTouched] = useState<Partial<Record<Id, boolean>>>({})
  const [failed, setFailed] = useState(false)
  useEffect(() => { document.title = 'Checkout (demo) | TISETHOR (concept)' }, [])
  if (lines.length === 0 && !done.current) return <Navigate to="/bag" replace />

  const blur = (id: Id) => { setTouched((t) => ({ ...t, [id]: true })); setErrs((e) => ({ ...e, [id]: check(id, vals[id]) })) }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: Partial<Record<Id, string>> = {}
    FIELDS.forEach((f) => { const m = check(f.id, vals[f.id]); if (m) next[f.id] = m })
    setErrs(next); setTouched({ email: true, name: true, address: true, city: true, postal: true })
    if (Object.keys(next).length) { setFailed(true); window.setTimeout(() => summary.current?.focus(), 0); return }
    done.current = true
    placeOrder()
    nav('/order-confirmation')
  }
  const errorList = FIELDS.filter((f) => errs[f.id])

  return (
    <div className="container page">
      <p className="eyebrow">CHECKOUT</p>
      <h1>Demo checkout.</h1>
      <p className="demo-banner" role="note"><strong>DEMO CHECKOUT — NO PAYMENT WILL BE COLLECTED.</strong> Use sample details only. Do not enter real personal or card information. Nothing is sent or stored.</p>
      <div className="bag-grid">
        <form onSubmit={submit} noValidate aria-label="Demo checkout form">
          {failed && errorList.length > 0 && (
            <div ref={summary} tabIndex={-1} role="alert" className="err-summary">
              <p><strong>Please fix {errorList.length} {errorList.length === 1 ? 'field' : 'fields'}:</strong></p>
              <ul>{errorList.map((f) => <li key={f.id}><a href={`#f-${f.id}`}>{f.label}: {errs[f.id]}</a></li>)}</ul>
            </div>
          )}
          {FIELDS.map((f) => {
            const err = touched[f.id] ? errs[f.id] : ''
            const ok = touched[f.id] && !errs[f.id] && vals[f.id].trim()
            return (
              <div key={f.id} className={`field ${err ? 'invalid' : ''} ${ok ? 'valid' : ''}`}>
                <label htmlFor={`f-${f.id}`}>{f.label} <span className="req">(required)</span></label>
                <input id={`f-${f.id}`} name={f.id} type={f.type} autoComplete={f.auto} value={vals[f.id]} aria-required="true" aria-invalid={!!err} aria-describedby={`d-${f.id}`}
                  onChange={(e) => { setVals({ ...vals, [f.id]: e.target.value }); if (touched[f.id]) setErrs((x) => ({ ...x, [f.id]: check(f.id, e.target.value) })) }} onBlur={() => blur(f.id)} />
                <p id={`d-${f.id}`} className={err ? 'msg-err' : 'hint'}>{err || f.hint}</p>
              </div>
            )
          })}
          <button type="submit" className="btn btn-dark block">PLACE DEMO ORDER</button>
        </form>
        <aside className="summary" aria-label="Order summary">
          <h2 className="card-h">ORDER SUMMARY</h2>
          <ul className="sum-list">{items.map(({ p, qty }) => <li key={p.slug}><span>{p.name} × {qty}</span><span>{money(p.demoPrice * qty)}</span></li>)}</ul>
          <dl><div className="total"><dt>Total (demo)</dt><dd>{money(total)}</dd></div></dl>
          <p className="small muted">Demo values. No payment is taken.</p>
        </aside>
      </div>
    </div>
  )
}
