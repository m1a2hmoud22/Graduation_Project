import { useState } from 'react'
import { Alert, Button, Card, Input, Spinner, dateOnly } from '../components/ui'
import { getPatient } from '../lib/api'

// Doctors can look up a patient by ID (GET /patients/:id).
export default function PatientView() {
  const [id, setId] = useState('')
  const [state, setState] = useState({ patient: null, error: '', loading: false })
  async function find(e) {
    e.preventDefault()
    setState({ patient: null, error: '', loading: true })
    try { setState({ patient: (await getPatient(id.trim())).data?.patient, error: '', loading: false }) }
    catch (err) { setState({ patient: null, error: err.message, loading: false }) }
  }
  const p = state.patient
  const rows = p && [['Name', p.name], ['Email', p.email], ['Phone', p.phone], ['Date of birth', dateOnly(p.dob)], ['Gender', p.gender],
    ['Blood type', p.bloodType], ['Allergies', p.allergies?.join(', ')], ['Chronic diseases', p.chronicDiseases?.join(', ')]]
  return (
    <div className="max-w-xl mx-auto space-y-5">
      <h1 className="text-2xl font-bold text-brand-navy">Patient lookup</h1>
      <Card>
        <form onSubmit={find} className="flex gap-3 items-end">
          <Input className="flex-1" label="Patient ID" value={id} onChange={(e) => setId(e.target.value)} required />
          <Button type="submit">Find</Button>
        </form>
      </Card>
      <Alert>{state.error}</Alert>
      {state.loading && <Spinner />}
      {p && <Card title="Patient">{rows.map(([k, v]) => v ? (
        <div key={k} className="flex justify-between py-2 border-b border-slate-100 text-sm"><span className="text-ink-soft">{k}</span><span className="font-medium">{v}</span></div>) : null)}</Card>}
    </div>
  )
}
