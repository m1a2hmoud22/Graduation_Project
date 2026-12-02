import { useState } from 'react'

export const Spinner = ({ label = 'Loading…' }) => (
  <div className="flex items-center gap-2 text-sm text-ink-soft py-10 justify-center">
    <span className="h-4 w-4 rounded-full border-2 border-brand-blue border-t-transparent animate-spin" />{label}
  </div>
)

export const Alert = ({ type = 'error', children }) => {
  if (!children) return null
  const styles = type === 'success'
    ? 'bg-green-50 border-success/30 text-success'
    : 'bg-red-50 border-danger/30 text-danger'
  return <div role="alert" className={`mb-4 rounded-xl border text-sm px-3.5 py-2.5 ${styles}`}>{children}</div>
}

export const Card = ({ title, action, children, className = '' }) => (
  <section className={`bg-white rounded-2xl shadow-lg shadow-brand-navy/5 p-5 sm:p-6 ${className}`}>
    {(title || action) && (
      <div className="flex items-center justify-between mb-4 gap-3">
        <h2 className="text-lg font-bold text-brand-navy">{title}</h2>{action}
      </div>
    )}
    {children}
  </section>
)

const variants = {
  primary: 'bg-brand-navy text-white hover:bg-brand-navy/90',
  secondary: 'bg-brand-from text-brand-navy hover:bg-brand-to',
  danger: 'bg-danger text-white hover:bg-danger/90',
  ghost: 'border border-slate-300 text-ink hover:bg-slate-50',
}
export const Button = ({ variant = 'primary', loading, className = '', children, ...props }) => (
  <button {...props} disabled={props.disabled || loading}
    className={`rounded-xl px-4 py-2 text-sm font-semibold transition disabled:opacity-60 ${variants[variant]} ${className}`}>
    {loading ? 'Please wait…' : children}
  </button>
)

export const Badge = ({ tone = 'gray', children }) => {
  const t = { gray: 'bg-slate-100 text-ink-soft', green: 'bg-green-100 text-success', red: 'bg-red-100 text-danger',
    cyan: 'bg-cyan-100 text-brand-cyan', amber: 'bg-amber-100 text-amber-700' }[tone]
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${t}`}>{children}</span>
}

const inputCls = 'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue'
export const Input = ({ label, className = '', ...props }) => (
  <label className={`block ${className}`}>
    {label && <span className="block text-sm font-medium mb-1">{label}</span>}
    <input {...props} className={inputCls} />
  </label>
)
export const Select = ({ label, options, className = '', ...props }) => (
  <label className={`block ${className}`}>
    {label && <span className="block text-sm font-medium mb-1">{label}</span>}
    <select {...props} className={inputCls}>
      {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
    </select>
  </label>
)
export const Textarea = ({ label, className = '', ...props }) => (
  <label className={`block ${className}`}>
    {label && <span className="block text-sm font-medium mb-1">{label}</span>}
    <textarea rows={3} {...props} className={inputCls} />
  </label>
)

export function Pagination({ page, onPage, hasNext }) {
  return (
    <div className="flex items-center justify-center gap-3 mt-5">
      <Button variant="ghost" disabled={page <= 1} onClick={() => onPage(page - 1)}>Previous</Button>
      <span className="text-sm text-ink-soft">Page {page}</span>
      <Button variant="ghost" disabled={!hasNext} onClick={() => onPage(page + 1)}>Next</Button>
    </div>
  )
}

// Two-step confirmation for destructive actions.
export function ConfirmButton({ children, confirmText = 'Are you sure?', onConfirm, loading, variant = 'danger' }) {
  const [ask, setAsk] = useState(false)
  if (!ask) return <Button variant={variant} onClick={() => setAsk(true)}>{children}</Button>
  return (
    <span className="inline-flex items-center gap-2">
      <span className="text-sm text-danger font-medium">{confirmText}</span>
      <Button variant="danger" loading={loading} onClick={() => { setAsk(false); onConfirm() }}>Yes</Button>
      <Button variant="ghost" onClick={() => setAsk(false)}>No</Button>
    </span>
  )
}

export const money = (n) => (n === undefined || n === null ? '-' : `${n} EGP`)
export const dateOnly = (d) => (d ? String(d).slice(0, 10) : '')
export const list = (s) => s.split(',').map((x) => x.trim()).filter(Boolean)
export const idOf = (o) => o?._id || o?.id

// Backend list responses: tolerate both singular and plural keys.
export const pick = (res, ...keys) => {
  for (const k of keys) if (Array.isArray(res?.data?.[k])) return res.data[k]
  return []
}
