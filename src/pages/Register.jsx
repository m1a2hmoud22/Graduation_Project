import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from '../components/AuthShell'
import RoleTabs from '../components/RoleTabs'
import { Check } from 'lucide-react'
import Field from '../components/Field'
import { Alert } from '../components/ui'
import { signup } from '../lib/api'
import { useAuth, homeFor } from '../lib/auth'

export default function Register() {
  const nav = useNavigate()
  const { signIn } = useAuth()
  const [role, setRole] = useState('patient')
  const [form, setForm] = useState({ name: '', email: '', password: '', passwordConfirm: '' })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [pending, setPending] = useState(false)
  const [loading, setLoading] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Full name is required.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email address.'
    if (form.password.length < 8) errs.password = 'Password must be at least 8 characters.'
    if (form.password !== form.passwordConfirm) errs.passwordConfirm = 'Passwords do not match.'
    setErrors(errs); setServerError('')
    if (Object.keys(errs).length) return
    setLoading(true)
    try {
      const data = await signup(role, form)
      if (role === 'doctor') setPending(true)   // doctor accounts start as approvalStatus "pending"
      else { signIn(data); nav('/patient') }
    } catch (err) { setServerError(err.message) } finally { setLoading(false) }
  }

  if (pending) return (
    <AuthShell title="Request received" subtitle="Your doctor account is pending approval by an admin. You can log in right away, but your profile stays hidden from patients until it is approved."
      footer={<Link to="/login" className="font-semibold text-brand-blue">Back to log in</Link>}>
      <div className="flex items-center gap-3 rounded-xl border border-line bg-brand-from p-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-blue/10 text-brand-blue"><Check className="h-5 w-5" aria-hidden="true" /></span>
        <span className="text-sm font-medium text-ink">Awaiting admin approval</span>
      </div>
    </AuthShell>
  )

  return (
    <AuthShell title="Create your account" subtitle="Join Shifa in less than a minute."
      footer={<>Already have an account? <Link to="/login" className="font-semibold text-brand-blue">Log in</Link></>}>
      <RoleTabs role={role} onChange={setRole} />
      <form onSubmit={submit} noValidate>
        <Alert>{serverError}</Alert>
        <Field label="Full name" placeholder="Your full name" value={form.name} onChange={set('name')} error={errors.name} autoComplete="name" />
        <Field label="Email" type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} error={errors.email} autoComplete="email" />
        <Field label="Password" type="password" placeholder="At least 8 characters" value={form.password} onChange={set('password')} error={errors.password} autoComplete="new-password" />
        <Field label="Confirm password" type="password" placeholder="Repeat your password" value={form.passwordConfirm} onChange={set('passwordConfirm')} error={errors.passwordConfirm} autoComplete="new-password" />
        {role === 'doctor' && <p className="text-xs text-ink-soft mb-4">Doctor accounts need admin approval before you can log in.</p>}
        <button disabled={loading} className="h-11 w-full rounded-lg bg-brand-navy font-semibold text-white transition hover:bg-brand-blue disabled:cursor-not-allowed disabled:opacity-60">
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>
    </AuthShell>
  )
}
