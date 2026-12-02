import { useState } from 'react'
import { Button, Input, Select } from './ui'

export const SORTS = [['', 'Default order'], ['fees', 'Fees: low to high'], ['-fees', 'Fees: high to low'],
  ['-averageRating', 'Top rated'], ['-experience', 'Most experienced'], ['name', 'Name A-Z']]

// Builds the query object the API expects from the filter form values.
export function buildDoctorQuery(f, page, limit) {
  return {
    search: f.search, speciality: f.speciality, governorate: f.governorate, area: f.area,
    available: f.available, approvalStatus: f.approvalStatus, isActive: f.isActive,
    fees: { gte: f.feesMin, lte: f.feesMax }, experience: { gte: f.expMin },
    sort: f.sort, page, limit,
  }
}

export const emptyFilters = { search: '', speciality: '', governorate: '', area: '', available: '', approvalStatus: '', isActive: '', feesMin: '', feesMax: '', expMin: '', sort: '' }

export default function DoctorFilters({ initial, onApply, admin }) {
  const [f, setF] = useState(initial)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const yesNo = [['', 'Any'], ['true', 'Yes'], ['false', 'No']]
  return (
    <form onSubmit={(e) => { e.preventDefault(); onApply(f) }} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 items-end">
      <Input label="Search" placeholder="Name, speciality, area…" value={f.search} onChange={set('search')} />
      <Input label="Speciality" placeholder="Neurology" value={f.speciality} onChange={set('speciality')} />
      <Input label="Governorate" placeholder="Cairo" value={f.governorate} onChange={set('governorate')} />
      <Input label="Area" placeholder="Maadi" value={f.area} onChange={set('area')} />
      <Input label="Min fees" type="number" min="0" value={f.feesMin} onChange={set('feesMin')} />
      <Input label="Max fees" type="number" min="0" value={f.feesMax} onChange={set('feesMax')} />
      <Input label="Min experience (years)" type="number" min="0" value={f.expMin} onChange={set('expMin')} />
      <Select label="Available" options={yesNo} value={f.available} onChange={set('available')} />
      {admin && <Select label="Approval" value={f.approvalStatus} onChange={set('approvalStatus')}
        options={[['', 'Any'], ['pending', 'Pending'], ['approved', 'Approved'], ['rejected', 'Rejected']]} />}
      {admin && <Select label="Active" options={yesNo} value={f.isActive} onChange={set('isActive')} />}
      <Select label="Sort by" options={SORTS} value={f.sort} onChange={set('sort')} />
      <div className="flex gap-2">
        <Button type="submit">Apply</Button>
        <Button type="button" variant="ghost" onClick={() => { setF(emptyFilters); onApply(emptyFilters) }}>Reset</Button>
      </div>
    </form>
  )
}
