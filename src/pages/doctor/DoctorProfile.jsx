import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DoctorForm from '../../components/DoctorForm'
import { Alert, Badge, Card, ConfirmButton, Spinner } from '../../components/ui'
import { deleteMyDoctor, getMyDoctor, updateMyDoctor } from '../../lib/api'
import { useAuth } from '../../lib/auth'
import useFetch from '../../lib/useFetch'

export default function DoctorProfile() {
  const { signOut, updateUser } = useAuth()
  const nav = useNavigate()
  const { data, error, loading } = useFetch(getMyDoctor)
  const [state, setState] = useState({ saving: false, error: '', success: '' })
  const [delError, setDelError] = useState('')
  const me = data?.data?.user

  async function save(body) {
    setState({ saving: true, error: '', success: '' })
    try {
      const res = await updateMyDoctor(body)
      // Tolerate data.user or data.doctor - the API is not consistent here.
      updateUser(res.data?.user || res.data?.doctor || { name: body.name })
      setState({ saving: false, error: '', success: 'Profile saved.' })
    } catch (err) { setState({ saving: false, error: err.message, success: '' }) }
  }
  async function remove() {
    setDelError('')
    try { await deleteMyDoctor(); signOut(); nav('/login') } catch (err) { setDelError(err.message) }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold text-brand-navy">My doctor profile</h1>
        {me?.approvalStatus && <Badge tone={me.approvalStatus === 'approved' ? 'green' : 'amber'}>{me.approvalStatus}</Badge>}
      </div>
      <Alert>{error}</Alert>
      {loading && <Spinner />}
      {me && <Card title="Profile, clinic and schedule"><DoctorForm doctor={me} onSave={save} {...state} /></Card>}
      <Card title="Deactivate account">
        <p className="text-sm text-ink-soft mb-3">Your profile is hidden from patients and you will be logged out.</p>
        <Alert>{delError}</Alert>
        <ConfirmButton onConfirm={remove} confirmText="Deactivate your account?">Deactivate my account</ConfirmButton>
      </Card>
    </div>
  )
}
