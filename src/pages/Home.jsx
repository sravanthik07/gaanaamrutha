import { REVIEW_TARGET_HOURS, pendingReviews, students, todaysClasses } from '../data.js'

const studentOf = (id) => students.find((s) => s.id === id)

function due(submittedAt) {
  const left = Math.round(REVIEW_TARGET_HOURS - (Date.now() - submittedAt) / 3600_000)
  return left < 0 ? { text: `${-left} h overdue`, late: true } : { text: `${left} h left`, late: false }
}

export default function Home() {
  return (
    <>
      <div className="hero">
        <h1>Namaskaram</h1>
        <p>{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        <dl className="arches">
          <div><dt>Classes today</dt><dd>{todaysClasses.length}</dd></div>
          <div><dt>To review</dt><dd>{pendingReviews.length}</dd></div>
          <div><dt>Students</dt><dd>{students.length}</dd></div>
        </dl>
      </div>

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
          {[...pendingReviews].sort((a, b) => a.submittedAt - b.submittedAt).map((r) => {
            const d = due(r.submittedAt)
            return (
              <li key={r.id}>
                <span>
                  <a href={`#/students/${r.studentId}`}>{studentOf(r.studentId).name}</a>
                  <small>{r.lesson}</small>
                </span>
                <span className={d.late ? 'badge late' : 'badge'}>{d.text}</span>
              </li>
            )
          })}
        </ul>
      </section>
    </>
  )
}
