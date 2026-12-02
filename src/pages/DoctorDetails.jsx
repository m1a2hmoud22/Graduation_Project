import { Link, useParams } from 'react-router-dom'
import { placeLine } from '../components/DoctorCard'
import { Alert, Badge, Card, Spinner, money } from '../components/ui'
import { getDoctor } from '../lib/api'
import useFetch from '../lib/useFetch'

const Row = ({ k, v }) => v ? <div className="flex justify-between gap-4 py-2 border-b border-slate-100 text-sm"><span className="text-ink-soft">{k}</span><span className="font-medium text-right">{v}</span></div> : null

export default function DoctorDetails() {
  const { id } = useParams()
  const { data, error, loading } = useFetch(() => getDoctor(id), [id])
  const d = data?.data?.doctor
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <Link to="/doctors" className="text-sm font-semibold text-brand-blue">← All doctors</Link>
      <Alert>{error}</Alert>
      {loading && <Spinner />}
      {d && (
        <Card>
          <div className="flex items-center gap-4 mb-4">
            {d.image ? <img src={d.image} alt="" className="h-20 w-20 rounded-full object-cover" />
              : <div className="h-20 w-20 rounded-full bg-brand-from text-brand-navy grid place-items-center text-2xl font-bold">{d.name?.[0]}</div>}
            <div>
              <h1 className="text-2xl font-bold text-brand-navy">{d.name}</h1>
              <div className="text-brand-cyan font-medium">{d.speciality}</div>
              <div className="mt-1"><Badge tone={d.available ? 'green' : 'gray'}>{d.available ? 'Available' : 'Unavailable'}</Badge></div>
            </div>
          </div>
          {d.about && <p className="text-sm text-ink mb-4">{d.about}</p>}
          <Row k="Degree" v={d.degree} />
          <Row k="Experience" v={d.experience !== undefined && `${d.experience} years`} />
          <Row k="Fees" v={d.fees !== undefined && money(d.fees)} />
          <Row k="Rating" v={d.averageRating} />
          <Row k="Clinic" v={placeLine(d)} />
          <Row k="Street" v={d.clinicAddress?.streetDetails} />
          <Row k="Working days" v={d.workingSchedule?.workingDays?.join(', ')} />
          <Row k="Hours" v={d.workingSchedule?.startTime && `${d.workingSchedule.startTime} - ${d.workingSchedule.endTime}`} />
          <Row k="Slot duration" v={d.workingSchedule?.slotDuration && `${d.workingSchedule.slotDuration} min`} />
        </Card>
      )}
    </div>
  )
}
