import { useState } from 'react'
import { Alert, Button, Card, Input } from '../components/ui'
import { updatePassword } from '../lib/api'
import { useAuth } from '../lib/auth'

export default function Password() {
  const { user } = useAuth()
  const [f, setF] = useState({ passwordCurrent: '', password: '', passwordConfirm: '' })
  const [state, setState] = useState({ error: '', ok: '', loading: false })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    if (f.password.length < 8) return setState({ error: 'New password must be at least 8 characters.', ok: '', loading: false })
    if (f.password !== f.passwordConfirm) return setState({ error: 'New passwords do not match.', ok: '', loading: false })
    setState({ error: '', ok: '', loading: true })
    try {
      // Doctors use their own endpoint; patients and admins use the patient one.
      const res = await updatePassword(user.role === 'doctor' ? 'doctor' : 'patient', f)
      if (res.token) localStorage.setItem('shifa.token', res.token)   // backend may issue a fresh token
      setF({ passwordCurrent: '', password: '', passwordConfirm: '' })
      setState({ error: '', ok: 'Password updated.', loading: false })
    } catch (err) { setState({ error: err.message, ok: '', loading: false }) }
  }

  return (
    <Card title="Change password" className="max-w-md mx-auto">
      <form onSubmit={submit} className="space-y-4">
        <Alert>{state.error}</Alert><Alert type="success">{state.ok}</Alert>
        <Input label="Current password" type="password" value={f.passwordCurrent} onChange={set('passwordCurrent')} autoComplete="current-password" required />
        <Input label="New password" type="password" value={f.password} onChange={set('password')} autoComplete="new-password" required />
        <Input label="Confirm new password" type="password" value={f.passwordConfirm} onChange={set('passwordConfirm')} autoComplete="new-password" required />
        <Button type="submit" loading={state.loading} className="w-full">Update password</Button>
      </form>
    </Card>
  )
}
