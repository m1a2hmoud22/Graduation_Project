import { useParams } from 'react-router-dom'
import { Award, Banknote, Star } from 'lucide-react'
import { placeLine } from '../components/DoctorCard'
import { Alert, Avatar, BackLink, Badge, Card, DataRow, Spinner, money } from '../components/ui'
import { getDoctor } from '../lib/api'
import useFetch from '../lib/useFetch'

export default function DoctorDetails() {
  const { id } = useParams()
  const { data, error, loading } = useFetch(() => getDoctor(id), [id])
  const d = data?.data?.doctor
  const stats = d ? [
    ['Experience', d.experience !== undefined && `${d.experience} years`, Award],
    ['Fees', d.fees !== undefined && money(d.fees), Banknote],
    ['Rating', d.averageRating, Star],
  ].filter(([, v]) => v) : []
  const days = d?.workingSchedule?.workingDays
  const clinic = d ? [['Clinic', placeLine(d)], ['Street', d.clinicAddress?.streetDetails]] : []
  const schedule = d ? [
    ['Hours', d.workingSchedule?.startTime && `${d.workingSchedule.startTime} - ${d.workingSchedule.endTime}`],
    ['Slot duration', d.workingSchedule?.slotDuration && `${d.workingSchedule.slotDuration} min`],
  ] : []
  const any = (rows) => rows.some(([, v]) => v)
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5">
      <div><BackLink to="/doctors">All doctors</BackLink></div>
      <Alert>{error}</Alert>
      {loading && <Spinner />}
      {d && (
        <>
          <Card>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <Avatar src={d.image} name={d.name} size="lg" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-2xl font-bold text-brand-navy text-balance sm:text-3xl">{d.name}</h1>
                  <Badge tone={d.available ? 'green' : 'gray'}>{d.available ? 'Available' : 'Unavailable'}</Badge>
                </div>
                <div className="mt-1 font-medium text-brand-cyan">{d.speciality}</div>
                {d.degree && <div className="mt-1 text-sm text-ink-soft">{d.degree}</div>}
              </div>
            </div>
            {stats.length > 0 && (
              <dl className="mt-6 grid gap-3 sm:grid-cols-3">
                {stats.map(([k, v, Icon]) => (
                  <div key={k} className="flex items-center gap-3 rounded-xl border border-line bg-brand-from px-4 py-3">
                    <Icon className="h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="text-xs font-medium text-ink-soft">{k}</dt>
                      <dd className="truncate font-display text-base font-bold text-brand-navy">{v}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            )}
            {d.about && <p className="mt-6 border-t border-line pt-5 text-sm leading-relaxed text-ink text-pretty">{d.about}</p>}
          </Card>

          {any(clinic) && <Card title="Clinic"><dl>{clinic.map(([k, v]) => <DataRow key={k} k={k} v={v} />)}</dl></Card>}

          {(days?.length > 0 || any(schedule)) && (
            <Card title="Working schedule">
              {days?.length > 0 && (
                <ul className="mb-2 flex flex-wrap gap-2" aria-label="Working days">
                  {days.map((day) => <li key={day} className="rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-semibold text-brand-blue">{day}</li>)}
                </ul>
              )}
              <dl>{schedule.map(([k, v]) => <DataRow key={k} k={k} v={v} />)}</dl>
            </Card>
          )}
        </>
      )}
    </div>
  )
}
