export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-from to-brand-to flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="h-10 w-10 rounded-xl bg-brand-navy text-white grid place-items-center text-xl font-bold">+</div>
          <span className="text-2xl font-bold text-brand-navy">Shifa</span>
        </div>
        <div className="bg-white rounded-2xl shadow-xl shadow-brand-navy/10 p-6 sm:p-8">
          <h1 className="text-2xl font-bold text-brand-navy">{title}</h1>
          <p className="text-ink-soft mt-1 mb-6 text-sm">{subtitle}</p>
          {children}
        </div>
        <p className="text-center text-sm text-ink-soft mt-5">{footer}</p>
      </div>
    </div>
  )
}
