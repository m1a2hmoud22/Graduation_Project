import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from '../components/AuthShell'
import RoleTabs from '../components/RoleTabs'
import Field from '../components/Field'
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
      <div className="grid place-items-center py-4"><div className="h-14 w-14 rounded-full bg-brand-cyan/15 text-brand-cyan grid place-items-center text-2xl">✓</div></div>
    </AuthShell>
  )

  return (
    <AuthShell title="Create your account" subtitle="Join Shifa in less than a minute."
      footer={<>Already have an account? <Link to="/login" className="font-semibold text-brand-blue">Log in</Link></>}>
      <RoleTabs role={role} onChange={setRole} />
      <form onSubmit={submit} noValidate>
        {serverError && <div className="mb-4 rounded-xl bg-red-50 border border-danger/30 text-danger text-sm px-3.5 py-2.5">{serverError}</div>}
        <Field label="Full name" placeholder="Your full name" value={form.name} onChange={set('name')} error={errors.name} autoComplete="name" />
        <Field label="Email" type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} error={errors.email} autoComplete="email" />
        <Field label="Password" type="password" placeholder="At least 8 characters" value={form.password} onChange={set('password')} error={errors.password} autoComplete="new-password" />
        <Field label="Confirm password" type="password" placeholder="Repeat your password" value={form.passwordConfirm} onChange={set('passwordConfirm')} error={errors.passwordConfirm} autoComplete="new-password" />
        {role === 'doctor' && <p className="text-xs text-ink-soft mb-4">Doctor accounts need admin approval before you can log in.</p>}
        <button disabled={loading} className="w-full rounded-xl bg-brand-navy text-white font-semibold py-3 hover:bg-brand-navy/90 disabled:opacity-60 transition">
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>
    </AuthShell>
  )
}
