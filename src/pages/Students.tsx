import StudentTable from '../StudentTable'

export default function Students({ tab }: { tab?: string }) {
  return (
    <>
      <h1>Students</h1>
      <StudentTable key={tab} initialTab={tab} />
    </>
  )
}
