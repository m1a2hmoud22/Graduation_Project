import { useState } from 'react'
import DoctorCard from '../components/DoctorCard'
import DoctorFilters, { buildDoctorQuery, emptyFilters } from '../components/DoctorFilters'
import { Alert, Pagination, Spinner, idOf, pick } from '../components/ui'
import { listDoctors } from '../lib/api'
import useFetch from '../lib/useFetch'

const LIMIT = 6

export default function DoctorsList() {
  const [filters, setFilters] = useState(emptyFilters)
  const [page, setPage] = useState(1)
  const { data, error, loading } = useFetch(() => listDoctors(buildDoctorQuery(filters, page, LIMIT)), [filters, page])
  const doctors = pick(data, 'doctors', 'doctor')
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold text-brand-navy">Find a doctor</h1>
      <div className="bg-white rounded-2xl p-5 shadow-lg shadow-brand-navy/5">
        <DoctorFilters initial={filters} onApply={(f) => { setPage(1); setFilters(f) }} />
      </div>
      <Alert>{error}</Alert>
      {loading ? <Spinner /> : doctors.length === 0 && !error
        ? <p className="text-center text-ink-soft py-10">No doctors match these filters.</p>
        : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{doctors.map((d) => <DoctorCard key={idOf(d)} doctor={d} />)}</div>}
      <Pagination page={page} onPage={setPage} hasNext={doctors.length === LIMIT} />
    </div>
  )
}
