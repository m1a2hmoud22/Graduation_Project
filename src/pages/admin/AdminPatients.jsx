import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Badge, Button, Card, ConfirmButton, Pagination, Spinner, idOf, pick } from '../../components/ui'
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
      <h1 className="text-2xl font-bold text-brand-navy">Patients</h1>
      <Alert>{error || actionError}</Alert>
      <Card>
        {loading ? <Spinner /> : patients.length === 0 ? <p className="text-center text-ink-soft py-6">No patients found.</p> : (
          <div className="w-full max-w-full overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[760px] text-sm">
              <thead><tr className="text-left text-ink-soft border-b border-slate-200">
                <th className="py-2 pr-3">Name</th><th className="pr-3">Email</th><th className="pr-3">Status</th><th className="whitespace-nowrap text-right">Actions</th></tr></thead>
              <tbody>{patients.map((p) => (
                <tr key={idOf(p)} className="border-b border-slate-100 align-middle">
                  <td className="py-3 pr-3 font-medium">{p.name}</td>
                  <td className="pr-3 text-ink-soft">{p.email}</td>
                  <td className="pr-3"><Badge tone={p.isActive === false ? 'red' : 'green'}>{p.isActive === false ? 'Inactive' : 'Active'}</Badge></td>
                  <td className="whitespace-nowrap text-right"><div className="inline-flex flex-nowrap gap-2 justify-end">
                    <Button variant="secondary" onClick={run(() => togglePatientActive(idOf(p)))}>{p.isActive === false ? 'Activate' : 'Deactivate'}</Button>
                    <Link to={`/admin/patients/${idOf(p)}`} state={{ patient: p }} className="rounded-xl px-4 py-2 text-sm font-semibold border border-slate-300 hover:bg-slate-50">Edit</Link>
                    <ConfirmButton onConfirm={run(() => deletePatient(idOf(p)))} confirmText="Delete forever?">Delete</ConfirmButton>
                  </div></td>
                </tr>))}</tbody>
            </table>
          </div>)}
      </Card>
      <Pagination page={page} onPage={setPage} hasNext={patients.length === LIMIT} />
    </div>
  )
}
