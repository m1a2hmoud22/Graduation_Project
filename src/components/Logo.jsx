import { Plus } from 'lucide-react'

export default function Logo({ light = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className={`grid h-9 w-9 place-items-center rounded-xl ${light ? 'bg-white text-brand-navy' : 'bg-brand-blue text-white'}`}>
        <Plus className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
      </span>
      <span className={`font-display text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-brand-navy'}`}>Shifa</span>
    </span>
  )
}
