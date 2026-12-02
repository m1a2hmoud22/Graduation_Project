import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from '../components/AuthShell'
import RoleTabs from '../components/RoleTabs'
import Field from '../components/Field'
import { Alert } from '../components/ui'
import { login } from '../lib/api'
import { useAuth, homeFor } from '../lib/auth'

export default function Login() {
  const nav = useNavigate()
  const { signIn } = useAuth()
  const [role, setRole] = useState('patient')
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    const errs = {}
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email address.'
    if (!form.password) errs.password = 'Password is required.'
    setErrors(errs); setServerError('')
    if (Object.keys(errs).length) return
    setLoading(true)
    try {
      const data = await login(role, form)
      signIn(data)
      nav(homeFor(data?.data?.user?.role || role), { replace: true })
    } catch (err) { setServerError(err.message) } finally { setLoading(false) }
  }

  return (
    <AuthShell title="Welcome back" subtitle="Log in to your Shifa account."
      footer={<>New to Shifa? <Link to="/register" className="font-semibold text-brand-blue">Create an account</Link></>}>
      <RoleTabs role={role} onChange={setRole} />
      <form onSubmit={submit} noValidate>
        <Alert>{serverError}</Alert>
        <Field label="Email" type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} error={errors.email} autoComplete="email" />
        <Field label="Password" type="password" placeholder="Your password" value={form.password} onChange={set('password')} error={errors.password} autoComplete="current-password" />
        <button disabled={loading} className="mt-2 h-11 w-full rounded-lg bg-brand-navy font-semibold text-white transition hover:bg-brand-blue disabled:cursor-not-allowed disabled:opacity-60">
          {loading ? 'Logging in…' : 'Log in'}
        </button>
        {role === 'patient' && <p className="text-xs text-ink-soft text-center mt-4">Admins also log in from the Patient tab.</p>}
      </form>
    </AuthShell>
  )
}
