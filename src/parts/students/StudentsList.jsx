import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { selectAllStudents, fetchStudents } from './studentsSlice'

export const StudentsList = () => {
  const dispatch = useDispatch()
  const students = useSelector(selectAllStudents)
  const status = useSelector((state) => state.students.status)

  useEffect(() => {
    if (status === 'idle') dispatch(fetchStudents())
  }, [status, dispatch])

  return (
    <div>
      <h2>Студенты</h2>
      <ul>
        {students.map((s) => (
          <li key={s.id}><Link to={'/students/' + s.id}>{s.name}</Link></li>
        ))}
      </ul>
    </div>
  )
}
