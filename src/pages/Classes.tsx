import { REVIEW_TARGET_HOURS, pendingReviews, students, todaysClasses } from '../data'

const studentOf = (id: string) => students.find((s) => s.id === id)!

function due(submittedAt: Date) {
  const left = Math.round(REVIEW_TARGET_HOURS - (Date.now() - submittedAt.getTime()) / 3600_000)
  return left < 0 ? { text: `${-left} h overdue`, late: true } : { text: `${left} h left`, late: false }
}

export default function Classes() {
  return (
    <>
      <h1>My classes</h1>

      <section>
        <h2>Today's classes</h2>
        <ul className="list">
          {todaysClasses.map((c) => (
            <li key={c.id}>
              <span className="time">{c.time}</span>
              <span>
                <a href={`#/students/${c.studentId}`}>{studentOf(c.studentId).name}</a>
                <small>{c.topic}</small>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Waiting for review</h2>
        <ul className="list">
          {[...pendingReviews].sort((a, b) => a.submittedAt.getTime() - b.submittedAt.getTime()).map((r) => {
            const d = due(r.submittedAt)
            return (
              <li key={r.id}>
                <span className="grow">
                  <a href={`#/students/${r.studentId}`}>{studentOf(r.studentId).name}</a>
                  <small>{r.lesson}</small>
                </span>
                <span className={d.late ? 'badge late' : 'badge'}>{d.text}</span>
                <a href={`#/review/${r.id}`}>Review</a>
              </li>
            )
          })}
        </ul>
      </section>
    </>
  )
}
