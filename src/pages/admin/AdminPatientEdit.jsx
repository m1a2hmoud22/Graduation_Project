import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import PatientForm from '../../components/PatientForm'
import { Alert, Card, Spinner } from '../../components/ui'
import { getPatient, updatePatient } from '../../lib/api'
import useFetch from '../../lib/useFetch'

export default function AdminPatientEdit() {
  const { id } = useParams()
  const { state: nav } = useLocation()
  const { data, error, loading } = useFetch(() => getPatient(id), [id])
  const [state, setState] = useState({ saving: false, error: '', success: '' })
  const patient = data?.data?.patient || nav?.patient

  async function save(body) {
    setState({ saving: true, error: '', success: '' })
    try { await updatePatient(id, body); setState({ saving: false, error: '', success: 'Patient saved.' }) }
    catch (err) { setState({ saving: false, error: err.message, success: '' }) }
  }
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <Link to="/admin/patients" className="text-sm font-semibold text-brand-blue">← Patients</Link>
      <Alert>{error}</Alert>
      {loading && !patient && <Spinner />}
      {patient && <Card title={`Edit ${patient.name}`}><PatientForm patient={patient} onSave={save} {...state} /></Card>}
    </div>
  )
}
