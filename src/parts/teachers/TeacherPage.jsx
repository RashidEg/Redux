import { useSelector } from 'react-redux'
import { useParams, Link } from 'react-router-dom'
import { selectTeacherById } from './teachersSlice'
import { selectAllStudents } from '../students/studentsSlice'

export const TeacherPage = () => {
  const { teacherId } = useParams()

  const teacher = useSelector((state) => selectTeacherById(state, teacherId))

  const studentsOfTeacher = useSelector((state) => {
    const allStudents = selectAllStudents(state)
    return allStudents.filter((student) => student.teacher === teacherId)
  })

  if (!teacher) {
    return <div>Преподаватель не найден</div>
  }

  const studentNames = studentsOfTeacher.map((student) => (
    <li key={student.id}>
      <Link to={'/students/' + student.id}>{student.name}</Link>
    </li>
  ))

  return (
    <div>
      <h2>Преподаватель: {teacher.name}</h2>
      <h3>Предмет: {teacher.subject}</h3>
      <h4>Студенты преподавателя:</h4>
      <ul>{studentNames}</ul>
    </div>
  )
}
