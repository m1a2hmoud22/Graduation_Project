import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PatientForm from '../../components/PatientForm'
import { Alert, Card, ConfirmButton, PageHeader, Spinner } from '../../components/ui'
import { deleteMyPatient, getMyPatient, updateMyPatient } from '../../lib/api'
import { useAuth } from '../../lib/auth'
import useFetch from '../../lib/useFetch'

export default function PatientProfile() {
  const { signOut, updateUser } = useAuth()
  const nav = useNavigate()
  const { data, error, loading } = useFetch(getMyPatient)
  const [state, setState] = useState({ saving: false, error: '', success: '' })
  const [delError, setDelError] = useState('')

  async function save(body) {
    setState({ saving: true, error: '', success: '' })
    try {
      const res = await updateMyPatient(body)
      // Real API returns data.patient here (not data.user like the docs say).
      updateUser(res.data?.user || res.data?.patient || {})
      setState({ saving: false, error: '', success: 'Profile saved.' })
    } catch (err) { setState({ saving: false, error: err.message, success: '' }) }
  }
  async function remove() {
    setDelError('')
    try { await deleteMyPatient(); signOut(); nav('/login') } catch (err) { setDelError(err.message) }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <PageHeader title="My profile" description="Keep your contact and health details up to date." />
      <Alert>{error}</Alert>
      {loading && <Spinner />}
      {data?.data?.user && <Card title="Personal and health details">
        <PatientForm patient={data.data.user} onSave={save} {...state} />
      </Card>}
      <Card title="Deactivate account" className="border-danger/25">
        <p className="text-sm text-ink-soft mb-4">Your account is deactivated (not erased) and you will be logged out.</p>
        <Alert>{delError}</Alert>
        <ConfirmButton onConfirm={remove} confirmText="Deactivate your account?">Deactivate my account</ConfirmButton>
      </Card>
    </div>
  )
}
