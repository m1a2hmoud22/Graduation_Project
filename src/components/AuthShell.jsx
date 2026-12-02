import { HeartPulse, ShieldCheck, Stethoscope } from 'lucide-react'
import Logo from './Logo'

const points = [
  [Stethoscope, 'Find the right doctor', 'Search by speciality, area, fees and experience.'],
  [HeartPulse, 'Your health profile in one place', 'Blood type, allergies and chronic conditions, always up to date.'],
  [ShieldCheck, 'Reviewed doctors', 'Every doctor account is approved by an admin before it is listed.'],
]

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <aside className="relative hidden overflow-hidden bg-brand-navy text-white lg:flex lg:flex-col lg:justify-between lg:p-12">
        <img src="/images/auth-clinic.png" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-brand-navy/85" aria-hidden="true" />
        <Logo light className="relative" />
        <div className="relative">
          <h2 className="max-w-md text-4xl font-bold leading-tight text-balance">Care that starts with the right doctor.</h2>
          <ul className="mt-10 flex max-w-md flex-col gap-6">
            {points.map(([Icon, heading, text]) => (
              <li key={heading} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 ring-1 ring-inset ring-white/20">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="font-semibold">{heading}</div>
                  <p className="text-sm leading-relaxed text-white/75">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-sm text-white/60">Shifa healthcare platform</p>
      </aside>

      <main className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <Logo className="mb-10 lg:hidden" />
          <h1 className="text-3xl font-bold text-brand-navy text-balance">{title}</h1>
          <p className="mt-2 mb-8 text-sm leading-relaxed text-ink-soft text-pretty">{subtitle}</p>
          {children}
          <p className="mt-8 border-t border-line pt-6 text-center text-sm text-ink-soft">{footer}</p>
        </div>
      </main>
    </div>
  )
}
