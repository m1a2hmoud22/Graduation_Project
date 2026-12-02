import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { BriefcaseMedical, ClipboardList, KeyRound, LogOut, Stethoscope, UserRound, Users } from 'lucide-react'
import { useAuth, homeFor } from '../lib/auth'
import Logo from './Logo'
import { buttonCls } from './ui'

const links = {
  patient: [['/patient', 'My profile'], ['/doctors', 'Find doctors'], ['/account/password', 'Password']],
  doctor: [['/doctor', 'My profile'], ['/doctor/patients', 'Patient lookup'], ['/doctors', 'Doctors'], ['/account/password', 'Password']],
  admin: [['/admin/patients', 'Patients'], ['/admin/doctors', 'Doctors'], ['/doctors', 'Public list'], ['/account/password', 'Password']],
}

const icons = {
  '/patient': UserRound, '/doctor': UserRound, '/doctors': Stethoscope, '/account/password': KeyRound,
  '/doctor/patients': ClipboardList, '/admin/patients': Users, '/admin/doctors': BriefcaseMedical,
}

export default function Layout() {
  const { user, signOut } = useAuth()
  const nav = useNavigate()
  const items = user ? links[user.role] || [] : [['/doctors', 'Find doctors']]
  const cls = ({ isActive }) => `inline-flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-medium whitespace-nowrap transition ${isActive ? 'bg-brand-blue/10 text-brand-blue' : 'text-ink-soft hover:bg-brand-from hover:text-brand-navy'}`
  return (
    <div className="flex min-h-screen flex-col bg-brand-from">
      <header className="sticky top-0 z-10 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
          <Link to={user ? homeFor(user.role) : '/doctors'} className="mr-2 rounded-lg" aria-label="Shifa home">
            <Logo />
          </Link>
          <nav aria-label="Main" className="order-last flex w-full flex-none gap-1 overflow-x-auto md:order-none md:w-auto md:flex-1">
            {items.map(([to, t]) => {
              const Icon = icons[to]
              return <NavLink key={to} to={to} end className={cls}>{Icon && <Icon className="h-4 w-4" aria-hidden="true" />}{t}</NavLink>
            })}
          </nav>
          {user ? (
            <div className="ml-auto flex items-center gap-3 text-sm">
              <div className="hidden items-center gap-2.5 sm:flex">
                <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-brand-blue/10 font-display font-bold uppercase text-brand-blue">{(user.name || '?')[0]}</span>
                <span className="leading-tight">
                  <span className="block font-semibold text-ink">{user.name}</span>
                  <span className="block text-xs capitalize text-brand-cyan">{user.role}</span>
                </span>
              </div>
              <button onClick={() => { signOut(); nav('/login') }} className={buttonCls('ghost')}>
                <LogOut className="h-4 w-4" aria-hidden="true" />Log out
              </button>
            </div>
          ) : (
            <div className="ml-auto flex items-center gap-2">
              <Link to="/login" className={buttonCls('ghost')}>Log in</Link>
              <Link to="/register" className={buttonCls('primary')}>Sign up</Link>
            </div>
          )}
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:py-10"><Outlet /></main>
      <footer className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-sm text-ink-soft">
          <span className="font-display font-bold text-brand-navy">Shifa</span>
          <span>Healthcare platform for patients and doctors</span>
        </div>
      </footer>
    </div>
  )
}
