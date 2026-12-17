import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.css'
import App from './App'
import store from './app/store'
import { worker } from './api/server'
import { fetchTeachers } from './parts/teachers/teachersSlice'
import { fetchStudents } from './parts/students/studentsSlice'

async function start() {
  await worker.start({ onUnhandledRequest: 'bypass' })
  store.dispatch(fetchTeachers())
  store.dispatch(fetchStudents())

  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <Provider store={store}>
        <App />
      </Provider>
    </React.StrictMode>
  )
}

start()
