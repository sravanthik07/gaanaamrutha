import { useEffect, useState } from 'react'
import { teacher } from './data'
import Home from './pages/Home'
import Classes from './pages/Classes'
import Students from './pages/Students'
import Student from './pages/Student'
import Attendance from './pages/Attendance'
import Courses from './pages/Courses'
import Assignments from './pages/Assignments'
import Practice from './pages/Practice'
import Review from './pages/Review'
import Exams from './pages/Exams'
import Messages from './pages/Messages'
import Resources from './pages/Resources'
import Profile from './pages/Profile'

const MENU = [
  ['', 'Home'],
  ['classes', 'My classes'],
  ['students', 'Students'],
  ['attendance', 'Attendance'],
  ['courses', 'Courses'],
  ['exams', 'Graded exams'],
  ['assignments', 'Assignments'],
  ['practice', 'Practice'],
  ['messages', 'Messages'],
  ['resources', 'Resources'],
  ['profile', 'Profile'],
]

// Hash routing keeps the app deployable on any static host.
function useRoute() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash.replace(/^#\/?/, '').split('/')
}

export default function App() {
  const [page, id] = useRoute()
  const [open, setOpen] = useState(false)

  let content
  if (page === '') content = <Home />
  else if (page === 'classes') content = <Classes />
  else if (page === 'students') content = id && id !== 'renewals' ? <Student id={id} /> : <Students tab={id} />
  else if (page === 'attendance') content = <Attendance key={id} id={id} />
  else if (page === 'courses') content = <Courses />
  else if (page === 'assignments') content = <Assignments />
  else if (page === 'practice') content = <Practice />
  else if (page === 'review') content = <Review key={id} id={id} />
  else if (page === 'exams') content = <Exams />
  else if (page === 'messages') content = <Messages key={id} id={id} />
  else if (page === 'resources') content = <Resources />
  else if (page === 'profile') content = <Profile />
  else content = <><h1>Page not found</h1><p>Choose a page from the menu.</p></>

  return (
    <div className="shell">
      <aside className={open ? 'open' : undefined}>
        <a className="brand" href="#/">Gaanaamrutha<small>Sangeethaalaya</small></a>
        <button type="button" className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav onClick={() => setOpen(false)}>
          {MENU.map(([path, label]) => (
            <a key={path} href={`#/${path}`} aria-current={page === path ? 'page' : undefined}>{label}</a>
          ))}
        </nav>
      </aside>

      <div className="page">
        <header>
          <a href="#/students/renewals">Renewals</a>
          <a href="#/attendance">Attendance</a>
          <span>{teacher.name}</span>
        </header>
        <p className="notice">Preview with sample data. Login is not connected yet.</p>
        <main>{content}</main>
        <footer aria-hidden="true">Sa  Ri  Ga  Ma  Pa  Da  Ni  Sa</footer>
      </div>
    </div>
  )
}
