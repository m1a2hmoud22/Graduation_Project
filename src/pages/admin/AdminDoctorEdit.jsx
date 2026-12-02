import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import DoctorForm from '../../components/DoctorForm'
import { Alert, Card } from '../../components/ui'
import { updateDoctor } from '../../lib/api'

// The row from the admin list is passed through router state (public GET /doctors/:id may hide pending doctors).
export default function AdminDoctorEdit() {
  const { id } = useParams()
  const { state: nav } = useLocation()
  const [state, setState] = useState({ saving: false, error: '', success: '' })
  const doctor = nav?.doctor

  async function save(body) {
    setState({ saving: true, error: '', success: '' })
    try { await updateDoctor(id, body); setState({ saving: false, error: '', success: 'Doctor saved.' }) }
    catch (err) { setState({ saving: false, error: err.message, success: '' }) }
  }
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <Link to="/admin/doctors" className="text-sm font-semibold text-brand-blue">← Doctors</Link>
      {doctor
        ? <Card title={`Edit ${doctor.name}`}><DoctorForm admin doctor={doctor} onSave={save} {...state} /></Card>
        : <Alert>Open this page from the doctors list so the doctor's data is loaded.</Alert>}
    </div>
  )
}
