import { useId, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export default function Field({ label, error, type = 'text', ...props }) {
  const [show, setShow] = useState(false)
  const id = useId()
  const isPw = type === 'password'
  return (
    <div className="mb-4">
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">{label}</label>
      <div className="relative">
        <input {...props} id={id} type={isPw && show ? 'text' : type}
          aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined}
          className={`h-11 w-full rounded-lg border bg-white px-3.5 text-sm text-ink outline-none transition placeholder:text-ink-soft/60 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 ${
            error ? 'border-danger' : 'border-line hover:border-ink-soft/40'} ${isPw ? 'pr-12' : ''}`} />
        {isPw && (
          <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}
            className="absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-md text-ink-soft transition hover:bg-brand-from hover:text-brand-navy">
            {show ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
          </button>
        )}
      </div>
      {error && <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-danger">{error}</p>}
    </div>
  )
}
