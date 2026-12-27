import StudentTable from '../StudentTable.jsx'

export default function Students({ tab }) {
  return (
    <>
      <h1>Students</h1>
      <StudentTable key={tab} initialTab={tab} />
    </>
  )
}
