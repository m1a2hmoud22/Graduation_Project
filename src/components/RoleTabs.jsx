import { Stethoscope, UserRound } from 'lucide-react'

const icons = { patient: UserRound, doctor: Stethoscope }

export default function RoleTabs({ role, onChange }) {
  return (
    <div className="mb-6 grid grid-cols-2 gap-1 rounded-xl border border-line bg-brand-from p-1" role="tablist">
      {['patient', 'doctor'].map((r) => {
        const Icon = icons[r]
        return (
          <button key={r} type="button" role="tab" aria-selected={role === r} onClick={() => onChange(r)}
            className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-semibold capitalize transition ${
              role === r ? 'bg-white text-brand-navy shadow-sm ring-1 ring-line' : 'text-ink-soft hover:text-brand-navy'}`}>
            <Icon className="h-4 w-4" aria-hidden="true" />
            {r}
          </button>
        )
      })}
    </div>
  )
}
