import { useState } from 'react'
import DoctorCard from '../components/DoctorCard'
import DoctorFilters, { buildDoctorQuery, emptyFilters } from '../components/DoctorFilters'
import { SearchX } from 'lucide-react'
import { Alert, Card, EmptyState, PageHeader, Pagination, Spinner, idOf, pick } from '../components/ui'
import { listDoctors } from '../lib/api'
import useFetch from '../lib/useFetch'

const LIMIT = 6

export default function DoctorsList() {
  const [filters, setFilters] = useState(emptyFilters)
  const [page, setPage] = useState(1)
  const { data, error, loading } = useFetch(() => listDoctors(buildDoctorQuery(filters, page, LIMIT)), [filters, page])
  const doctors = pick(data, 'doctors', 'doctor')
  return (
    <div className="space-y-6">
      <PageHeader title="Find a doctor" description="Search by speciality, location, fees and experience." />
      <Card>
        <DoctorFilters initial={filters} onApply={(f) => { setPage(1); setFilters(f) }} />
      </Card>
      <Alert>{error}</Alert>
      {loading ? <Spinner /> : doctors.length === 0 && !error
        ? <EmptyState icon={SearchX}>No doctors match these filters.</EmptyState>
        : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{doctors.map((d) => <DoctorCard key={idOf(d)} doctor={d} />)}</div>}
      <Pagination page={page} onPage={setPage} hasNext={doctors.length === LIMIT} />
    </div>
  )
}
