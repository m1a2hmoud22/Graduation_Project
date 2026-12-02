import { useState } from 'react'
import { Link } from 'react-router-dom'
import DoctorFilters, { buildDoctorQuery, emptyFilters } from '../../components/DoctorFilters'
import { Alert, Badge, Button, Card, ConfirmButton, Pagination, Spinner, idOf, pick } from '../../components/ui'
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
      <h1 className="text-2xl font-bold text-brand-navy">Doctors</h1>
      <Card><DoctorFilters admin initial={filters} onApply={(f) => { setPage(1); setFilters(f) }} /></Card>
      <Alert>{error || actionError}</Alert>
      <Card>
        {loading ? <Spinner /> : doctors.length === 0 ? <p className="text-center text-ink-soft py-6">No doctors found.</p> : (
          <div className="w-full max-w-full overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[1120px] text-sm">
              <thead><tr className="text-left text-ink-soft border-b border-slate-200">
                <th className="py-2 pr-3">Doctor</th><th className="pr-3">Speciality</th><th className="pr-3">Approval</th><th className="pr-3">Active</th><th className="whitespace-nowrap text-right">Actions</th></tr></thead>
              <tbody>{doctors.map((d) => (
                <tr key={idOf(d)} className="border-b border-slate-100 align-middle">
                  <td className="py-3 pr-3"><div className="font-medium">{d.name}</div><div className="text-xs text-ink-soft">{d.email}</div></td>
                  <td className="pr-3">{d.speciality || '-'}</td>
                  <td className="pr-3"><Badge tone={tone[d.approvalStatus] || 'gray'}>{d.approvalStatus || 'n/a'}</Badge></td>
                  <td className="pr-3"><Badge tone={d.isActive === false ? 'red' : 'green'}>{d.isActive === false ? 'Inactive' : 'Active'}</Badge></td>
                  <td className="whitespace-nowrap text-right"><div className="inline-flex flex-nowrap gap-1 justify-start">
                    {d.approvalStatus !== 'approved' && <Button onClick={run(() => updateDoctor(idOf(d), { approvalStatus: 'approved' }))}>Approve</Button>}
                    <Button variant="secondary" onClick={run(() => toggleDoctorActive(idOf(d)))}>{d.isActive === false ? 'Activate' : 'Deactivate'}</Button>
                    <Link to={`/admin/doctors/${idOf(d)}`} state={{ doctor: d }} className="rounded-xl px-4 py-2 text-sm font-semibold border border-slate-300 hover:bg-slate-50">Edit</Link>
                    <ConfirmButton onConfirm={run(() => deleteDoctor(idOf(d)))} confirmText="Delete forever?">Delete</ConfirmButton>
                  </div></td>
                </tr>))}</tbody>
            </table>
          </div>)}
      </Card>
      <Pagination page={page} onPage={setPage} hasNext={doctors.length === LIMIT} />
    </div>
  )
}
