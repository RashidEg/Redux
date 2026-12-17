import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Root from './app/root'
import { StudentsList } from './parts/students/StudentsList'
import { StudentPage } from './parts/students/StudentPage'
import { TeachersList } from './parts/teachers/TeachersList'
import { TeacherPage } from './parts/teachers/TeacherPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    children: [
      { path: '/students', element: <StudentsList /> },
      { path: '/students/:studentId', element: <StudentPage /> },
      { path: '/teachers', element: <TeachersList /> },
      { path: '/teachers/:teacherId', element: <TeacherPage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
