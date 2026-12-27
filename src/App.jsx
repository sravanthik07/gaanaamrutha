import { useEffect, useState } from 'react'
import { teacher } from './data.js'
import Home from './pages/Home.jsx'
import Students from './pages/Students.jsx'
import Student from './pages/Student.jsx'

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
  const inStudents = page === 'students'

  return (
    <>
      <header>
        <a className="brand" href="#/">Gaanaamrutha<small>Sangeethaalaya</small></a>
        <nav>
          <a href="#/" aria-current={inStudents ? undefined : 'page'}>Home</a>
          <a href="#/students" aria-current={inStudents ? 'page' : undefined}>Students</a>
        </nav>
        <span className="who">{teacher.name}</span>
      </header>
      <p className="notice">Preview with sample data. Login is not connected yet.</p>
      <main>
        {inStudents ? (id ? <Student id={id} /> : <Students />) : <Home />}
      </main>
      <footer aria-hidden="true">Sa  Ri  Ga  Ma  Pa  Da  Ni  Sa</footer>
    </>
  )
}
