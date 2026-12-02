import { useState } from 'react'
import { Alert, Button, Input, Select, dateOnly, list } from './ui'

const BLOOD = ['unknown', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((b) => [b, b])

// Shared by the patient (own profile) and admin (edit any patient). onSave gets the PATCH body.
export default function PatientForm({ patient, onSave, saving, error, success }) {
  const [f, setF] = useState({
    name: patient.name || '', email: patient.email || '', phone: patient.phone || '',
    dob: dateOnly(patient.dob), gender: patient.gender || '', bloodType: patient.bloodType || 'unknown',
    allergies: (patient.allergies || []).join(', '), chronicDiseases: (patient.chronicDiseases || []).join(', '),
  })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const body = { name: f.name, email: f.email, phone: f.phone, bloodType: f.bloodType,
      allergies: list(f.allergies), chronicDiseases: list(f.chronicDiseases) }
    if (f.dob) body.dob = f.dob
    if (f.gender) body.gender = f.gender
    onSave(body)
  }
  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2"><Alert>{error}</Alert><Alert type="success">{success}</Alert></div>
      <Input label="Full name" value={f.name} onChange={set('name')} required />
      <Input label="Email" type="email" value={f.email} onChange={set('email')} required />
      <Input label="Phone" value={f.phone} onChange={set('phone')} placeholder="01012345678" />
      <Input label="Date of birth" type="date" value={f.dob} onChange={set('dob')} />
      <Select label="Gender" value={f.gender} onChange={set('gender')} options={[['', 'Not set'], ['male', 'Male'], ['female', 'Female']]} />
      <Select label="Blood type" value={f.bloodType} onChange={set('bloodType')} options={BLOOD} />
      <Input label="Allergies (comma separated)" value={f.allergies} onChange={set('allergies')} placeholder="Penicillin, Sulfa Drugs" />
      <Input label="Chronic diseases (comma separated)" value={f.chronicDiseases} onChange={set('chronicDiseases')} />
      <div className="sm:col-span-2"><Button type="submit" loading={saving}>Save changes</Button></div>
    </form>
  )
}
