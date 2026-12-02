export default function RoleTabs({ role, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-1 p-1 mb-6 rounded-xl bg-brand-from" role="tablist">
      {['patient', 'doctor'].map((r) => (
        <button key={r} type="button" role="tab" aria-selected={role === r} onClick={() => onChange(r)}
          className={`py-2 rounded-lg text-sm font-semibold capitalize transition ${
            role === r ? 'bg-brand-navy text-white shadow' : 'text-ink-soft hover:text-brand-navy'}`}>
          {r}
        </button>
      ))}
    </div>
  )
}
