import { useState } from 'react'
import { students } from '../data.js'

export default function Students() {
  const [query, setQuery] = useState('')
  const shown = students.filter((s) =>
    `${s.name} ${s.course} ${s.level}`.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <>
      <h1>Students</h1>
      <input
        type="search"
        aria-label="Search students"
        placeholder="Search by name, course or level"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {shown.length === 0 && <p>No students match.</p>}
      <ul className="list">
        {shown.map((s) => (
          <li key={s.id}>
            <span>
              <a href={`#/students/${s.id}`}>{s.name}</a>
              <small>{s.course} · {s.level}</small>
            </span>
            <span className="badge">{s.done}/{s.total} classes</span>
          </li>
        ))}
      </ul>
    </>
  )
}
