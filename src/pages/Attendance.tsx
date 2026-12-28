import { useState } from 'react'
import { BLOCK, day, inZone, sampleSheet, type Mark } from '../attendance'
import { TERMS } from '../curriculum'
import { students } from '../data'

// Edits live here so they survive moving between pages. They are not saved yet.
const edits: Record<string, { mark?: Mark; moved?: string }> = {}

export default function Attendance({ id }: { id?: string }) {
  const student = students.find((s) => s.id === id) ?? students[0]
  const [, redraw] = useState(0)
  const rows = sampleSheet(student)
  const set = (key: string, change: { mark?: Mark; moved?: string }) => {
    edits[key] = { ...edits[key], ...change }
    redraw((n) => n + 1)
  }
  const markOf = (key: string, mark: Mark) => edits[key]?.mark ?? mark
  const blocks = [...new Set(rows.map((r) => r.block))]

  return (
    <>
      <h1>Attendance</h1>
      <div className="filters">
        <select aria-label="Student" value={student.id} onChange={(e) => (window.location.hash = `#/attendance/${e.target.value}`)}>
          {students.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </div>
      <p>
        {student.course}, {student.year} year. ₹{student.fee} per class.{' '}
        {rows.filter((r) => markOf(r.key, r.mark) === 'Present').length} present,{' '}
        {rows.filter((r) => markOf(r.key, r.mark) === 'Absent').length} absent.
      </p>

      {blocks.map((b) => {
        const set8 = rows.filter((r) => r.block === b)
        return (
          <section key={b}>
            <h2>Classes {b * BLOCK + 1} to {b * BLOCK + set8.length}</h2>
            <p className="paid">Advance for {set8.length} classes: {set8.length} × ₹{student.fee} = ₹{(set8.length * student.fee).toLocaleString('en-IN')}, paid {day(set8[0].date)}</p>
            <table>
              <thead>
                <tr><th>No.</th><th>Class date</th><th>Student time</th><th>Teacher time</th><th>Rescheduled to</th><th>Attendance</th></tr>
              </thead>
              <tbody>
                {set8.map((r) => (
                  <tr key={r.key}>
                    <td data-label="No.">{r.no}</td>
                    <td data-label="Class date">{day(r.date)}</td>
                    <td data-label="Student time">{inZone(r.date, student.istHour, student.zone)}</td>
                    <td data-label="Teacher time">{inZone(r.date, student.istHour, 'Asia/Kolkata').replace('GMT+5:30', 'IST')}</td>
                    <td data-label="Rescheduled to">
                      <input type="date" aria-label={`Reschedule class ${r.no}`} value={edits[r.key]?.moved ?? ''} onChange={(e) => set(r.key, { moved: e.target.value })} />
                    </td>
                    <td data-label="Attendance">
                      <select aria-label={`Attendance for class ${r.no}`} className={markOf(r.key, r.mark).toLowerCase()} value={markOf(r.key, r.mark)} onChange={(e) => set(r.key, { mark: e.target.value as Mark })}>
                        <option value="">Not marked</option>
                        <option>Present</option>
                        <option>Absent</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )
      })}

      <section>
        <h2>Terms and conditions</h2>
        <ol>{TERMS.map((t) => <li key={t}>{t}</li>)}</ol>
      </section>
    </>
  )
}
