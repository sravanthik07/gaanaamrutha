import { YEARS } from '../curriculum'
import { pendingReviews, students } from '../data'

export default function Student({ id }: { id: string }) {
  const student = students.find((s) => s.id === id)
  if (!student) return <p>Student not found. <a href="#/students">Back to students</a></p>
  const takes = pendingReviews.filter((r) => r.studentId === id)

  return (
    <>
      <a href="#/students">← All students</a>
      <h1>{student.name}</h1>
      <p>{student.course}, {student.year} year</p>

      <section>
        <h2>Progress report</h2>
        <ol className="tags">
          {YEARS.map((y) => <li key={y} aria-current={y === student.year ? 'step' : undefined}>{y}</li>)}
        </ol>
        <progress max={student.total} value={student.done} aria-label="Classes completed" />
        <p>{student.done} of {student.total} classes completed. Next class: {student.next}.</p>
        <p><a href={`#/attendance/${student.id}`}>Open attendance sheet</a></p>
      </section>

      <section>
        <h2>Waiting for review</h2>
        {takes.length === 0 ? (
          <p>Nothing waiting.</p>
        ) : (
          <ul className="list">
            {takes.map((r) => <li key={r.id}>{r.lesson}<a href={`#/review/${r.id}`}>Review</a></li>)}
          </ul>
        )}
      </section>
    </>
  )
}
