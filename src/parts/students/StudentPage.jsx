import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { selectStudentById } from './studentsSlice'

export const StudentPage = () => {
  const { studentId } = useParams()
  const student = useSelector((state) => selectStudentById(state, studentId))
  if (!student) return <div>Студент не найден</div>
  return (
    <div>
      <h2>{student.name}</h2>
      <p>Возраст: {student.age}</p>
    </div>
  )
}
