import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronLeft, ChevronRight, CircleAlert, CircleCheck, LoaderCircle } from 'lucide-react'

export const Spinner = ({ label = 'Loading…' }) => (
  <div role="status" className="flex items-center justify-center gap-2.5 py-12 text-sm text-ink-soft">
    <LoaderCircle className="h-5 w-5 animate-spin text-brand-blue" aria-hidden="true" />{label}
  </div>
)

export const Alert = ({ type = 'error', children }) => {
  if (!children) return null
  const success = type === 'success'
  const Icon = success ? CircleCheck : CircleAlert
  const styles = success
    ? 'bg-emerald-50 border-success/25 text-success'
    : 'bg-red-50 border-danger/25 text-danger'
  return (
    <div role="alert" className={`mb-4 flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-sm font-medium ${styles}`}>
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="min-w-0">{children}</span>
    </div>
  )
}

export const Card = ({ title, action, children, className = '' }) => (
  <section className={`rounded-2xl border border-line bg-white p-5 shadow-card sm:p-6 ${className}`}>
    {(title || action) && (
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-brand-navy">{title}</h2>{action}
      </div>
    )}
    {children}
  </section>
)

export const PageHeader = ({ title, description, children }) => (
  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
    <div className="min-w-0">
      <h1 className="text-2xl font-bold text-brand-navy text-balance sm:text-3xl">{title}</h1>
      {description && <p className="mt-1 text-sm text-ink-soft text-pretty">{description}</p>}
    </div>
    {children}
  </div>
)

export const BackLink = ({ to, children }) => (
  <Link to={to} className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-brand-blue transition hover:text-brand-navy">
    <ArrowLeft className="h-4 w-4" aria-hidden="true" />{children}
  </Link>
)

export const EmptyState = ({ icon: Icon, children }) => (
  <div className="flex flex-col items-center gap-3 py-12 text-center text-sm text-ink-soft">
    {Icon && <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-from text-brand-blue"><Icon className="h-5 w-5" aria-hidden="true" /></span>}
    <p>{children}</p>
  </div>
)

const avatarSizes = { sm: 'h-9 w-9 text-sm rounded-lg', md: 'h-14 w-14 text-lg rounded-xl', lg: 'h-24 w-24 text-3xl rounded-2xl' }
export function Avatar({ src, name, size = 'md' }) {
  const [failedSrc, setFailedSrc] = useState(null)
  return src && failedSrc !== src
    ? <img src={src} alt="" onError={() => setFailedSrc(src)} className={`shrink-0 bg-brand-from object-cover ring-1 ring-line ${avatarSizes[size]}`} />
    : <div aria-hidden="true" className={`grid shrink-0 place-items-center bg-brand-blue/10 font-display font-bold uppercase text-brand-blue ${avatarSizes[size]}`}>{((name || '').replace(/^dr\.?\s+/i, '') || '?')[0]}</div>
}

export const DataRow = ({ k, v }) => v ? (
  <div className="flex justify-between gap-4 border-b border-line py-3 text-sm last:border-0">
    <dt className="text-ink-soft">{k}</dt><dd className="text-right font-medium text-ink">{v}</dd>
  </div>
) : null

const variants = {
  primary: 'bg-brand-navy text-white hover:bg-brand-blue',
  secondary: 'bg-brand-from text-brand-navy ring-1 ring-inset ring-line hover:bg-brand-to',
  danger: 'bg-danger text-white hover:bg-danger/90',
  ghost: 'bg-white text-ink ring-1 ring-inset ring-line hover:bg-brand-from',
}
const sizes = { md: 'h-10 px-4 text-sm', sm: 'h-8 px-3 text-xs' }
export const buttonCls = (variant = 'primary', size = 'md') =>
  `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${sizes[size]} ${variants[variant]}`

export const Button = ({ variant = 'primary', size = 'md', loading, className = '', children, ...props }) => (
  <button {...props} disabled={props.disabled || loading} className={`${buttonCls(variant, size)} ${className}`}>
    {loading ? <><LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />Please wait…</> : children}
  </button>
)

export const Badge = ({ tone = 'gray', children }) => {
  const t = { gray: 'bg-slate-100 text-slate-600 ring-slate-500/15', green: 'bg-emerald-50 text-success ring-success/20', red: 'bg-red-50 text-danger ring-danger/20',
    cyan: 'bg-brand-blue/10 text-brand-cyan ring-brand-blue/20', amber: 'bg-amber-50 text-amber-700 ring-amber-600/20' }[tone]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ring-1 ring-inset ${t}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />{children}
    </span>
  )
}

const labelCls = 'mb-1.5 block text-sm font-medium text-ink'
const inputCls = 'w-full rounded-lg border border-line bg-white px-3 text-sm text-ink outline-none transition placeholder:text-ink-soft/60 hover:border-ink-soft/40 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15'
export const Input = ({ label, className = '', ...props }) => (
  <label className={`block ${className}`}>
    {label && <span className={labelCls}>{label}</span>}
    <input {...props} className={`${inputCls} h-10`} />
  </label>
)
export const Select = ({ label, options, className = '', ...props }) => (
  <label className={`block ${className}`}>
    {label && <span className={labelCls}>{label}</span>}
    <select {...props} className={`${inputCls} h-10`}>
      {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
    </select>
  </label>
)
export const Textarea = ({ label, className = '', ...props }) => (
  <label className={`block ${className}`}>
    {label && <span className={labelCls}>{label}</span>}
    <textarea rows={3} {...props} className={`${inputCls} py-2.5 leading-relaxed`} />
  </label>
)

export function Pagination({ page, onPage, hasNext }) {
  return (
    <nav aria-label="Pagination" className="mt-5 flex items-center justify-center gap-3">
      <Button variant="ghost" disabled={page <= 1} onClick={() => onPage(page - 1)}><ChevronLeft className="h-4 w-4" aria-hidden="true" />Previous</Button>
      <span className="rounded-lg bg-white px-3 py-2 text-sm font-medium tabular-nums text-ink-soft ring-1 ring-inset ring-line">Page {page}</span>
      <Button variant="ghost" disabled={!hasNext} onClick={() => onPage(page + 1)}>Next<ChevronRight className="h-4 w-4" aria-hidden="true" /></Button>
    </nav>
  )
}

// Two-step confirmation for destructive actions.
export function ConfirmButton({ children, confirmText = 'Are you sure?', onConfirm, loading, variant = 'danger', size }) {
  const [ask, setAsk] = useState(false)
  if (!ask) return <Button variant={variant} size={size} onClick={() => setAsk(true)}>{children}</Button>
  return (
    <span className="inline-flex items-center gap-2">
      <span className="text-sm text-danger font-medium">{confirmText}</span>
      <Button variant="danger" size={size} loading={loading} onClick={() => { setAsk(false); onConfirm() }}>Yes</Button>
      <Button variant="ghost" size={size} onClick={() => setAsk(false)}>No</Button>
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
