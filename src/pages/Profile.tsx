import { useState, type FormEvent } from 'react'
import { profile } from '../store'

const FIELDS = [['name', 'Name', 'text'], ['email', 'Email', 'email'], ['phone', 'Phone', 'tel'], ['sruti', 'My sruti', 'text'], ['hours', 'Class hours', 'text']] as const

export default function Profile() {
  const [form, setForm] = useState({ ...profile })
  const [done, setDone] = useState(false)
  function save(e: FormEvent) {
    e.preventDefault()
    Object.assign(profile, form)
    setDone(true)
  }
  return (
    <>
      <h1>Profile</h1>
      <form className="form" onSubmit={save} onChange={() => setDone(false)}>
        {FIELDS.map(([key, label, type]) => (
          <label key={key}>
            <span>{label}</span>
            <input type={type} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
          </label>
        ))}
        <button type="submit" className="primary">Save profile</button>
        <p role="status">{done ? 'Profile saved for this visit only.' : ''}</p>
      </form>
    </>
  )
}
