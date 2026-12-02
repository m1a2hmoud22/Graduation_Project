import { useState } from 'react'
export default function Field({ label, error, type = 'text', ...props }) {
  const [show, setShow] = useState(false)
  const isPw = type === 'password'
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium mb-1.5">{label}</label>
      <div className="relative">
        <input {...props} type={isPw && show ? 'text' : type}
          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue ${
            error ? 'border-danger' : 'border-slate-300'} ${isPw ? 'pr-16' : ''}`} />
        {isPw && (
          <button type="button" onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-brand-blue">
            {show ? 'Hide' : 'Show'}
          </button>
        )}
      </div>
      {error && <p className="text-danger text-xs mt-1">{error}</p>}
    </div>
  )
}
