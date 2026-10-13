import type { RootState } from '@/store'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router'

export const ListUnitsPage = () => {
  const { institutionId } = useParams<{ institutionId: string }>()
  const selectedFaculty = useSelector((state: RootState) => state.faculty)
  const faculty = selectedFaculty?.institutionId === institutionId ? selectedFaculty : null
  const facultyId = faculty?.id

  if (!faculty) return <p>Select a faculty to view its units.</p>

  return (
    <div>
      <h1>{faculty.name}</h1>
      {institutionId} {facultyId}
    </div>
  )
}
