import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth, homeFor } from '../lib/auth'

const links = {
  patient: [['/patient', 'My profile'], ['/doctors', 'Find doctors'], ['/account/password', 'Password']],
  doctor: [['/doctor', 'My profile'], ['/doctor/patients', 'Patient lookup'], ['/doctors', 'Doctors'], ['/account/password', 'Password']],
  admin: [['/admin/patients', 'Patients'], ['/admin/doctors', 'Doctors'], ['/doctors', 'Public list'], ['/account/password', 'Password']],
}

export default function Layout() {
  const { user, signOut } = useAuth()
  const nav = useNavigate()
  const items = user ? links[user.role] || [] : [['/doctors', 'Find doctors']]
  const cls = ({ isActive }) => `px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap ${isActive ? 'bg-brand-navy text-white' : 'text-ink-soft hover:text-brand-navy'}`
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-from to-brand-to">
      <header className="bg-white/90 backdrop-blur border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3">
          <Link to={user ? homeFor(user.role) : '/doctors'} className="flex items-center gap-2 mr-4">
            <span className="h-8 w-8 rounded-lg bg-brand-navy text-white grid place-items-center font-bold">+</span>
            <span className="text-xl font-bold text-brand-navy">Shifa</span>
          </Link>
          <nav className="flex gap-1 overflow-x-auto flex-1">
            {items.map(([to, t]) => <NavLink key={to} to={to} end className={cls}>{t}</NavLink>)}
          </nav>
          {user ? (
            <div className="flex items-center gap-3 text-sm">
              <span className="hidden sm:block text-ink-soft">{user.name} <span className="text-brand-cyan capitalize">({user.role})</span></span>
              <button onClick={() => { signOut(); nav('/login') }} className="font-semibold text-brand-blue">Log out</button>
            </div>
          ) : (
            <div className="flex gap-3 text-sm font-semibold text-brand-blue">
              <Link to="/login">Log in</Link><Link to="/register">Sign up</Link>
            </div>
          )}
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-6"><Outlet /></main>
    </div>
  )
}
