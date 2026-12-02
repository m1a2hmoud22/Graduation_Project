import { Link } from 'react-router-dom'
import { Badge, idOf, money } from './ui'

export const placeLine = (d) => [d.clinicAddress?.area, d.clinicAddress?.governorate].filter(Boolean).join(', ')

export default function DoctorCard({ doctor: d }) {
  return (
    <Link to={`/doctors/${idOf(d)}`} className="block bg-white rounded-2xl p-5 shadow-lg shadow-brand-navy/5 hover:shadow-xl transition">
      <div className="flex items-center gap-3 mb-3">
        {d.image
          ? <img src={d.image} alt="" className="h-12 w-12 rounded-full object-cover bg-brand-from" />
          : <div className="h-12 w-12 rounded-full bg-brand-from text-brand-navy grid place-items-center font-bold">{(d.name || '?')[0]}</div>}
        <div className="min-w-0">
          <div className="font-bold text-brand-navy truncate">{d.name}</div>
          <div className="text-sm text-brand-cyan">{d.speciality || 'General'}</div>
        </div>
      </div>
      <div className="text-sm text-ink-soft space-y-1">
        {d.degree && <div>{d.degree}</div>}
        {placeLine(d) && <div>{placeLine(d)}</div>}
        <div className="flex items-center justify-between pt-2">
          <span className="font-semibold text-ink">{money(d.fees)}</span>
          {d.available !== undefined && <Badge tone={d.available ? 'green' : 'gray'}>{d.available ? 'Available' : 'Unavailable'}</Badge>}
        </div>
      </div>
    </Link>
  )
}
