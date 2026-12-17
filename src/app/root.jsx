import { Link, Outlet } from 'react-router-dom'

function Root() {
  return (
    <div id="main">
      <div id="menu">
        <nav>
          <Link to="/students">Студенты</Link>
          <Link to="/teachers">Преподаватели</Link>
        </nav>
      </div>
      <div id="main_page">
        <h2>My Students App</h2>
        <hr />
        <Outlet />
      </div>
    </div>
  )
}

export default Root
