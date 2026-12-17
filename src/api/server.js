import { setupWorker } from 'msw/browser'
import { http, HttpResponse, delay } from 'msw'
import { factory, primaryKey } from '@mswjs/data'

const db = factory({
  teacher: {
    id: primaryKey(String),
    name: String,
    subject: String,
  },
  student: {
    id: primaryKey(String),
    name: String,
    age: Number,
    teacher: String,
  },
})

db.teacher.create({ id: 't1', name: 'Иванов Иван Иванович', subject: 'Высшая математика' })
db.teacher.create({ id: 't2', name: 'Петрова Анна Сергеевна', subject: 'Программирование на React' })

db.student.create({ id: 's1', name: 'Алексей Смирнов', age: 20, teacher: 't1' })
db.student.create({ id: 's2', name: 'Мария Кузнецова', age: 19, teacher: 't1' })
db.student.create({ id: 's3', name: 'Дмитрий Попов', age: 21, teacher: 't2' })

const handlers = [
  http.get('/fakeServer/teachers', async () => {
    await delay(300)
    return HttpResponse.json(db.teacher.getAll())
  }),
  http.get('/fakeServer/students', async () => {
    await delay(300)
    return HttpResponse.json(db.student.getAll())
  }),
]

export const worker = setupWorker(...handlers)
