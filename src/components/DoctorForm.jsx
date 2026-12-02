import { useState } from 'react'
import { Alert, Button, Input, Select, Textarea } from './ui'

export const DAYS = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

// Shared by the doctor (own profile) and admin (edit any doctor, with approval status).
export default function DoctorForm({ doctor, onSave, saving, error, success, admin }) {
  const a = doctor.clinicAddress || {}
  const w = doctor.workingSchedule || {}
  const [f, setF] = useState({
    name: doctor.name || '', email: doctor.email || '', phone: doctor.phone || '', image: doctor.image || '',
    speciality: doctor.speciality || '', degree: doctor.degree || '', experience: doctor.experience ?? '',
    about: doctor.about || '', fees: doctor.fees ?? '', available: doctor.available ? 'true' : 'false',
    governorate: a.governorate || '', area: a.area || '', streetDetails: a.streetDetails || '',
    workingDays: w.workingDays || [], startTime: w.startTime || '', endTime: w.endTime || '', slotDuration: w.slotDuration ?? '',
    approvalStatus: doctor.approvalStatus || 'pending',
  })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const toggleDay = (d) => setF({ ...f, workingDays: f.workingDays.includes(d) ? f.workingDays.filter((x) => x !== d) : [...f.workingDays, d] })
  const num = (v) => (v === '' ? undefined : Number(v))

  const submit = (e) => {
    e.preventDefault()
    const body = {
      name: f.name, email: f.email, phone: f.phone, image: f.image || undefined, speciality: f.speciality, degree: f.degree,
      experience: num(f.experience), about: f.about, fees: num(f.fees), available: f.available === 'true',
      clinicAddress: { governorate: f.governorate, area: f.area, streetDetails: f.streetDetails },
      workingSchedule: { workingDays: f.workingDays, startTime: f.startTime, endTime: f.endTime, slotDuration: num(f.slotDuration) },
    }
    if (admin) body.approvalStatus = f.approvalStatus
    onSave(body)
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2"><Alert>{error}</Alert><Alert type="success">{success}</Alert></div>
      <Input label="Full name" value={f.name} onChange={set('name')} required />
      <Input label="Email" type="email" value={f.email} onChange={set('email')} required />
      <Input label="Phone" value={f.phone} onChange={set('phone')} />
      <Input label="Image URL" value={f.image} onChange={set('image')} placeholder="https://…" />
      <Input label="Speciality" value={f.speciality} onChange={set('speciality')} placeholder="Neurology" />
      <Input label="Degree" value={f.degree} onChange={set('degree')} placeholder="MD, Consultant Neurologist" />
      <Input label="Experience (years)" type="number" min="0" value={f.experience} onChange={set('experience')} />
      <Input label="Fees (EGP)" type="number" min="0" value={f.fees} onChange={set('fees')} />
      <Textarea className="sm:col-span-2" label="About" value={f.about} onChange={set('about')} />
      <Select label="Accepting patients" value={f.available} onChange={set('available')} options={[['true', 'Available'], ['false', 'Not available']]} />
      {admin && <Select label="Approval status" value={f.approvalStatus} onChange={set('approvalStatus')}
        options={[['pending', 'Pending'], ['approved', 'Approved'], ['rejected', 'Rejected']]} />}

      <fieldset className="sm:col-span-2 border border-line bg-brand-from/60 rounded-xl p-4 grid gap-3 sm:grid-cols-3">
        <legend className="px-2 text-sm font-bold text-brand-navy">Clinic address</legend>
        <Input label="Governorate" value={f.governorate} onChange={set('governorate')} />
        <Input label="Area" value={f.area} onChange={set('area')} />
        <Input label="Street details" value={f.streetDetails} onChange={set('streetDetails')} />
      </fieldset>

      <fieldset className="sm:col-span-2 border border-line bg-brand-from/60 rounded-xl p-4">
        <legend className="px-2 text-sm font-bold text-brand-navy">Working schedule</legend>
        <div className="flex flex-wrap gap-2 mb-4">
          {DAYS.map((d) => (
            <button type="button" key={d} onClick={() => toggleDay(d)} aria-pressed={f.workingDays.includes(d)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition ${f.workingDays.includes(d) ? 'bg-brand-blue text-white border-brand-blue' : 'bg-white border-line text-ink-soft hover:border-brand-blue/50 hover:text-brand-navy'}`}>{d}</button>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <Input label="Start time" type="time" value={f.startTime} onChange={set('startTime')} />
          <Input label="End time" type="time" value={f.endTime} onChange={set('endTime')} />
          <Input label="Slot duration (min)" type="number" min="5" value={f.slotDuration} onChange={set('slotDuration')} />
        </div>
      </fieldset>
      <div className="sm:col-span-2"><Button type="submit" loading={saving}>Save changes</Button></div>
    </form>
  )
}
