import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Users } from 'lucide-react'
import { Alert, Avatar, Badge, Button, Card, ConfirmButton, EmptyState, PageHeader, Pagination, Spinner, buttonCls, idOf, pick } from '../../components/ui'
import { deletePatient, listPatients, togglePatientActive } from '../../lib/api'
import useFetch from '../../lib/useFetch'

const LIMIT = 10

export default function AdminPatients() {
  const [page, setPage] = useState(1)
  const { data, error, loading, reload } = useFetch(() => listPatients({ page, limit: LIMIT }), [page])
  const [actionError, setActionError] = useState('')
  const patients = pick(data, 'patients', 'patient')

  const run = (fn) => async () => { setActionError(''); try { await fn(); reload() } catch (err) { setActionError(err.message) } }

  return (
    <div className="space-y-5">
      <PageHeader title="Patients" description="Manage patient accounts and their status." />
      <Alert>{error || actionError}</Alert>
      <Card className="!p-0 overflow-hidden">
        {loading ? <Spinner /> : patients.length === 0 ? <EmptyState icon={Users}>No patients found.</EmptyState> : (
          <div className="w-full max-w-full overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[760px] text-sm">
              <thead><tr className="text-left text-xs font-semibold uppercase tracking-wide text-ink-soft bg-brand-from border-b border-line">
                <th className="py-3 pl-5 pr-3 font-semibold">Name</th><th className="pr-3 font-semibold">Email</th><th className="pr-3 font-semibold">Status</th><th className="whitespace-nowrap pr-5 text-right font-semibold">Actions</th></tr></thead>
              <tbody>{patients.map((p) => (
                <tr key={idOf(p)} className="border-b border-line last:border-0 align-middle transition hover:bg-brand-from/60">
                  <td className="py-3.5 pl-5 pr-3"><div className="flex items-center gap-3"><Avatar name={p.name} size="sm" /><span className="font-semibold text-ink">{p.name}</span></div></td>
                  <td className="pr-3 text-ink-soft">{p.email}</td>
                  <td className="pr-3"><Badge tone={p.isActive === false ? 'red' : 'green'}>{p.isActive === false ? 'Inactive' : 'Active'}</Badge></td>
                  <td className="whitespace-nowrap pr-5 text-right"><div className="inline-flex flex-nowrap items-center gap-2 justify-end">
                    <Button size="sm" variant="secondary" onClick={run(() => togglePatientActive(idOf(p)))}>{p.isActive === false ? 'Activate' : 'Deactivate'}</Button>
                    <Link to={`/admin/patients/${idOf(p)}`} state={{ patient: p }} className={buttonCls('ghost', 'sm')}>Edit</Link>
                    <ConfirmButton size="sm" onConfirm={run(() => deletePatient(idOf(p)))} confirmText="Delete forever?">Delete</ConfirmButton>
                  </div></td>
                </tr>))}</tbody>
            </table>
          </div>)}
      </Card>
      <Pagination page={page} onPage={setPage} hasNext={patients.length === LIMIT} />
    </div>
  )
}
