import { useState } from 'react'
import { Link } from 'react-router-dom'
import DoctorFilters, { buildDoctorQuery, emptyFilters } from '../../components/DoctorFilters'
import { SearchX } from 'lucide-react'
import { Alert, Avatar, Badge, Button, Card, ConfirmButton, EmptyState, PageHeader, Pagination, Spinner, buttonCls, idOf, pick } from '../../components/ui'
import { deleteDoctor, listAllDoctors, toggleDoctorActive, updateDoctor } from '../../lib/api'
import useFetch from '../../lib/useFetch'

const LIMIT = 10
const tone = { approved: 'green', pending: 'amber', rejected: 'red' }

export default function AdminDoctors() {
  const [filters, setFilters] = useState(emptyFilters)
  const [page, setPage] = useState(1)
  const { data, error, loading, reload } = useFetch(() => listAllDoctors(buildDoctorQuery(filters, page, LIMIT)), [filters, page])
  const [actionError, setActionError] = useState('')
  const doctors = pick(data, 'doctors', 'doctor')
  const run = (fn) => async () => { setActionError(''); try { await fn(); reload() } catch (err) { setActionError(err.message) } }

  return (
    <div className="space-y-5">
      <PageHeader title="Doctors" description="Review, approve and manage doctor accounts." />
      <Card><DoctorFilters admin initial={filters} onApply={(f) => { setPage(1); setFilters(f) }} /></Card>
      <Alert>{error || actionError}</Alert>
      <Card className="!p-0 overflow-hidden">
        {loading ? <Spinner /> : doctors.length === 0 ? <EmptyState icon={SearchX}>No doctors found.</EmptyState> : (
          <div className="w-full max-w-full overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[1120px] text-sm">
              <thead><tr className="text-left text-xs font-semibold uppercase tracking-wide text-ink-soft bg-brand-from border-b border-line">
                <th className="py-3 pl-5 pr-3 font-semibold">Doctor</th><th className="pr-3 font-semibold">Speciality</th><th className="pr-3 font-semibold">Approval</th><th className="pr-3 font-semibold">Active</th><th className="whitespace-nowrap pr-5 text-right font-semibold">Actions</th></tr></thead>
              <tbody>{doctors.map((d) => (
                <tr key={idOf(d)} className="border-b border-line last:border-0 align-middle transition hover:bg-brand-from/60">
                  <td className="py-3.5 pl-5 pr-3"><div className="flex items-center gap-3"><Avatar src={d.image} name={d.name} size="sm" /><div className="min-w-0"><div className="font-semibold text-ink">{d.name}</div><div className="text-xs text-ink-soft">{d.email}</div></div></div></td>
                  <td className="pr-3">{d.speciality || '-'}</td>
                  <td className="pr-3"><Badge tone={tone[d.approvalStatus] || 'gray'}>{d.approvalStatus || 'n/a'}</Badge></td>
                  <td className="pr-3"><Badge tone={d.isActive === false ? 'red' : 'green'}>{d.isActive === false ? 'Inactive' : 'Active'}</Badge></td>
                  <td className="whitespace-nowrap pr-5 text-right"><div className="inline-flex flex-nowrap items-center gap-2 justify-start">
                    {d.approvalStatus !== 'approved' && <Button size="sm" onClick={run(() => updateDoctor(idOf(d), { approvalStatus: 'approved' }))}>Approve</Button>}
                    <Button size="sm" variant="secondary" onClick={run(() => toggleDoctorActive(idOf(d)))}>{d.isActive === false ? 'Activate' : 'Deactivate'}</Button>
                    <Link to={`/admin/doctors/${idOf(d)}`} state={{ doctor: d }} className={buttonCls('ghost', 'sm')}>Edit</Link>
                    <ConfirmButton size="sm" onConfirm={run(() => deleteDoctor(idOf(d)))} confirmText="Delete forever?">Delete</ConfirmButton>
                  </div></td>
                </tr>))}</tbody>
            </table>
          </div>)}
      </Card>
      <Pagination page={page} onPage={setPage} hasNext={doctors.length === LIMIT} />
    </div>
  )
}
