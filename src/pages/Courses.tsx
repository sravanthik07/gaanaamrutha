import { ABOUT, COURSES, SYLLABUS, YEARS } from '../curriculum'

export default function Courses() {
  return (
    <>
      <h1>Courses</h1>
      <ul className="tags">{COURSES.map((c) => <li key={c}>{c}</li>)}</ul>
      {ABOUT.map((p) => <p key={p}>{p}</p>)}

      <h2>Years</h2>
      <ol className="tags">{YEARS.map((y) => <li key={y}>{y}</li>)}</ol>

      <h2>Carnatic Classical Music</h2>
      {SYLLABUS.map((s) => (
        <section key={s.name}>
          <h3>{s.name}</h3>
          <div className="papers">
            {s.sections.map((sec) => (
              <div key={sec.title}>
                <h4>{sec.title}</h4>
                <ul className="list">
                  {sec.items.map(([name, count]) => <li key={name}><span>{name}</span><small>{count}</small></li>)}
                </ul>
              </div>
            ))}
          </div>
          <p>{s.theory}.</p>
        </section>
      ))}
    </>
  )
}
