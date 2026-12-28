import { useState, type FormEvent } from 'react'
import { pendingReviews, students } from '../data'
import { reviews } from '../store'

const SKILLS = [['sruti', 'Sruti'], ['tala', 'Tala'], ['bhava', 'Bhava']] as const

export default function Review({ id }: { id?: string }) {
  const rec = pendingReviews.find((r) => r.id === id)
  const [score, setScore] = useState(rec && reviews[rec.id] ? reviews[rec.id] : { sruti: 7, tala: 7, bhava: 7, note: '' })
  const [done, setDone] = useState(false)
  if (!rec) return <p>Recording not found. <a href="#/classes">Back to my classes</a></p>
  const student = students.find((s) => s.id === rec.studentId)!

  function submit(e: FormEvent) {
    e.preventDefault()
    reviews[rec!.id] = score
    setDone(true)
  }

  return (
    <>
      <a href="#/classes">← My classes</a>
      <h1>{rec.lesson}</h1>
      <p><a href={`#/students/${student.id}`}>{student.name}</a>, {student.course}, {student.year} year</p>
      <p className="empty">The student's recording will play here once uploads are connected.</p>
      <form className="form" onSubmit={submit} onChange={() => setDone(false)}>
        {SKILLS.map(([key, label]) => (
          <label key={key}>
            <span>{label}: {score[key]} of 10</span>
            <input type="range" min="0" max="10" value={score[key]} onChange={(e) => setScore({ ...score, [key]: Number(e.target.value) })} />
          </label>
        ))}
        <label>
          <span>Note to student</span>
          <textarea rows={4} value={score.note} onChange={(e) => setScore({ ...score, note: e.target.value })} />
        </label>
        <button type="submit" className="primary">Save review</button>
        <p role="status">{done ? 'Review saved for this visit only.' : ''}</p>
      </form>
    </>
  )
}
