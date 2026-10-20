import { CrmCircularProgress } from '@/components'
import { useRetrieveFacultyQuery } from '@/store/api/faculty/faculty.api'
import { skipToken } from '@reduxjs/toolkit/query'
import { useParams, useSearchParams } from 'react-router'

export const ListUnitsPage = () => {
  const { institutionId } = useParams<{ institutionId: string }>()
  const [searchParams] = useSearchParams()
  const facultyId = searchParams.get('facultyId')
  const {
    currentData: faculty,
    isError,
    refetch,
  } = useRetrieveFacultyQuery(institutionId && facultyId ? { facultyId } : skipToken)
  if (!institutionId || !facultyId) return <p>Select a faculty to view its units.</p>
  if (isError)
    return (
      <div role='alert'>
        Failed to load faculty. <button onClick={() => void refetch()}>Try again</button>
      </div>
    )
  if (!faculty) return <CrmCircularProgress />
  if (faculty.institutionId !== institutionId) return <p role='alert'>Faculty does not belong to this institution.</p>
  return (
    <div>
      <h1>{faculty.name}</h1>
      {institutionId} {facultyId}
    </div>
  )
}
