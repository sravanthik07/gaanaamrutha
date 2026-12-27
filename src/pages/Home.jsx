import { pendingReviews, todaysClasses } from '../data.js'
import StudentTable from '../StudentTable.jsx'

export default function Home() {
  return (
    <>
      <div className="hero">
        <h1>Namaskaram</h1>
        <p>
          <a href="#/classes">{todaysClasses.length} classes today, {pendingReviews.length} recordings to review</a>
        </p>
      </div>
      <h2>Students</h2>
      <StudentTable />
    </>
  )
}
