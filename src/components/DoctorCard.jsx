import { Link } from 'react-router-dom'
import { ArrowRight, GraduationCap, MapPin } from 'lucide-react'
import { Avatar, Badge, idOf, money } from './ui'

export const placeLine = (d) => [d.clinicAddress?.area, d.clinicAddress?.governorate].filter(Boolean).join(', ')

export default function DoctorCard({ doctor: d }) {
  return (
    <Link to={`/doctors/${idOf(d)}`} className="group flex flex-col rounded-2xl border border-line bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-brand-blue/40">
      <div className="flex items-center gap-4">
        <Avatar src={d.image} name={d.name} />
        <div className="min-w-0">
          <div className="truncate font-display text-base font-bold text-brand-navy">{d.name}</div>
          <div className="truncate text-sm font-medium text-brand-cyan">{d.speciality || 'General'}</div>
        </div>
      </div>
      <div className="mt-4 flex flex-1 flex-col gap-2 text-sm text-ink-soft">
        {d.degree && <div className="flex items-start gap-2"><GraduationCap className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /><span>{d.degree}</span></div>}
        {placeLine(d) && <div className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /><span>{placeLine(d)}</span></div>}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
        <span className="text-sm font-semibold text-ink">{money(d.fees)}</span>
        <span className="flex items-center gap-2">
          {d.available !== undefined && <Badge tone={d.available ? 'green' : 'gray'}>{d.available ? 'Available' : 'Unavailable'}</Badge>}
          <ArrowRight className="h-4 w-4 text-ink-soft transition group-hover:translate-x-0.5 group-hover:text-brand-blue" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
