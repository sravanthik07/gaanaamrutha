import { useState } from 'react'
import { students } from '../data'
import { exams } from '../store'

// The code only identifies the sample certificate; the server will issue real ones.
const codeFor = (id: string, date: string) => `GA-${date.replaceAll('-', '')}-${id.toUpperCase()}`

export default function Exams() {
  const [, redraw] = useState(0)
  const [shown, setShown] = useState('')
  const set = (id: string, change: Partial<{ date: string; passed: boolean }>) => {
    exams[id] = { ...(exams[id] ?? { date: '', passed: false }), ...change }
    redraw((n) => n + 1)
  }
  const student = students.find((s) => s.id === shown)

  return (
    <>
      <h1>Graded exams</h1>
      <p>Set an exam date, record the result, then view the certificate.</p>
      <table>
        <thead><tr><th>Student</th><th>Year</th><th>Exam date</th><th>Result</th><th>Certificate</th></tr></thead>
        <tbody>
          {students.map((s) => {
            const e = exams[s.id]
            return (
              <tr key={s.id}>
                <td data-label="Student"><a href={`#/students/${s.id}`}>{s.name}</a><small>{s.course}</small></td>
                <td data-label="Year">{s.year}</td>
                <td data-label="Exam date"><input type="date" aria-label={`Exam date for ${s.name}`} value={e?.date ?? ''} onChange={(ev) => set(s.id, { date: ev.target.value, passed: false })} /></td>
                <td data-label="Result">
                  <label><input type="checkbox" disabled={!e?.date} checked={e?.passed ?? false} onChange={(ev) => set(s.id, { passed: ev.target.checked })} /> Passed</label>
                </td>
                <td data-label="Certificate">
                  {e?.passed ? <button type="button" className="link" onClick={() => setShown(s.id)}>View</button> : 'After passing'}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {student && exams[student.id]?.passed && (
        <section className="certificate" aria-label="Certificate preview">
          <p>Gaanaamrutha Sangeethaalaya</p>
          <h2>Certificate of completion</h2>
          <p className="who">{student.name}</p>
          <p>{student.course}, {student.year} year</p>
          <p>Examined on {new Date(exams[student.id].date + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
          <small>Sample. Code {codeFor(student.id, exams[student.id].date)}</small>
        </section>
      )}
    </>
  )
}
