import { useState } from 'react'
import { Search } from 'lucide-react'
import { Alert, Button, Card, DataRow, Input, PageHeader, Spinner, dateOnly } from '../components/ui'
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
      <PageHeader title="Patient lookup" description="Open a patient record using their ID." />
      <Card>
        <form onSubmit={find} className="flex gap-3 items-end">
          <Input className="flex-1" label="Patient ID" value={id} onChange={(e) => setId(e.target.value)} required />
          <Button type="submit"><Search className="h-4 w-4" aria-hidden="true" />Find</Button>
        </form>
      </Card>
      <Alert>{state.error}</Alert>
      {state.loading && <Spinner />}
      {p && <Card title="Patient"><dl>{rows.map(([k, v]) => <DataRow key={k} k={k} v={v} />)}</dl></Card>}
    </div>
  )
}
