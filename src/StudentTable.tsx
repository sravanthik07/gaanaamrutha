import { useState } from 'react'
import { students, type Student } from './data'

const TABS = ['All', 'Renewals', 'Active', 'Engaged', 'Disengaged', 'Subscription expired'] as const
type Tab = (typeof TABS)[number]

// renewal: 0 = this month, 1 = last month, 2 = two months ago, null = not due
const MONTHS = [2, 1, 0].map((ago) => {
  const d = new Date()
  d.setDate(1)
  d.setMonth(d.getMonth() - ago)
  return { ago, label: d.toLocaleDateString('en-IN', { month: 'long' }) }
})

const inTab = (s: Student, tab: Tab) =>
  tab === 'All' || (tab === 'Renewals' ? s.renewal !== null : s.status === tab)

const reminderLink = (s: Student) =>
  'https://wa.me/?text=' +
  encodeURIComponent(`Namaskaram. ${s.name}'s ${s.course} classes are due for renewal. Gaanaamrutha`)

export default function StudentTable({ initialTab }: { initialTab?: string }) {
  const [tab, setTab] = useState<Tab>(initialTab === 'renewals' ? 'Renewals' : 'All')
  const [query, setQuery] = useState('')
  const [course, setCourse] = useState('')
  const [months, setMonths] = useState([0, 1, 2])

  const courses = [...new Set(students.map((s) => s.course))]
  const shown = students.filter(
    (s) =>
      inTab(s, tab) &&
      (tab !== 'Renewals' || months.includes(s.renewal!)) &&
      (!course || s.course === course) &&
      s.name.toLowerCase().includes(query.trim().toLowerCase()),
  )
  const toggle = (m: number) => setMonths(months.includes(m) ? months.filter((x) => x !== m) : [...months, m])

  return (
    <>
      <div className="filters">
        <input type="search" aria-label="Search by name" placeholder="Search by name" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select aria-label="Course" value={course} onChange={(e) => setCourse(e.target.value)}>
          <option value="">All courses</option>
          {courses.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="chips">
        {TABS.map((t) => (
          <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)}>
            {t} <span>{students.filter((s) => inTab(s, t)).length}</span>
          </button>
        ))}
      </div>

      {tab === 'Renewals' && (
        <div className="months">
          {MONTHS.map((m) => (
            <label key={m.ago}>
              <input type="checkbox" checked={months.includes(m.ago)} onChange={() => toggle(m.ago)} /> {m.label}
            </label>
          ))}
        </div>
      )}

      {shown.length === 0 ? (
        <p>No students match. Change the tab or clear the filters.</p>
      ) : (
        <table>
          <thead>
            <tr><th>Student</th><th>Course</th><th>Classes left</th><th>Next class</th><th>Renewal</th></tr>
          </thead>
          <tbody>
            {shown.map((s) => (
              <tr key={s.id}>
                <td data-label="Student"><a href={`#/students/${s.id}`}>{s.name}</a></td>
                <td data-label="Course">{s.course}<small>{s.year} year</small></td>
                <td data-label="Classes left">{s.total - s.done}</td>
                <td data-label="Next class">{s.next}</td>
                <td data-label="Renewal">
                  {s.renewal === null ? 'Not due' : <a href={reminderLink(s)} target="_blank" rel="noreferrer">Send reminder</a>}
                  {s.note && <small>{s.note}</small>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}
