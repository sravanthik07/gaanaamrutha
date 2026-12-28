import { assignments, students } from '../data'

export default function Assignments() {
  return (
    <>
      <h1>Assignments</h1>
      <p>Each class comes with a PDF notation, an audio recording and a video from the teacher.</p>
      <ul className="list">
        {assignments.map((a) => {
          const s = students.find((x) => x.id === a.studentId)!
          return (
            <li key={a.id}>
              <span><a href={`#/students/${s.id}`}>{s.name}</a><small>{a.composition}</small></span>
              <span className="files">
                {(['PDF notation', 'Audio', 'Video'] as const).map((kind) => (
                  <span key={kind} className={a.shared.includes(kind) ? 'badge' : 'badge late'}>
                    {kind} {a.shared.includes(kind) ? 'shared' : 'pending'}
                  </span>
                ))}
              </span>
            </li>
          )
        })}
      </ul>
    </>
  )
}
